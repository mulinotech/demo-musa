'use strict';
/** Planos de tratamento e suas sessões (M1.1b, na camada por clínica).
 *
 *  ============================================ O QUE MUDOU NA CONVERSÃO
 *
 *  As duas listas do `GET` são lidas separadas e casadas em memória por
 *  `planId`. As **duas** passaram a filtrar clínica. Filtrar só os planos
 *  bastaria para a resposta sair limpa — as sessões da outra clínica não
 *  encontrariam plano para se juntar — mas seria proteção por acidente: uma
 *  sessão cujo `plan_id` colidisse com um plano desta clínica apareceria.
 *  Colisão de id gerado por `Math.random().toString(36)` com 7 caracteres não
 *  é hipótese teórica quando são 50 clínicas gravando no mesmo banco.
 *
 *  O `POST` ganhou a conferência de dono do paciente, pelo mesmo motivo
 *  descrito em `treatments.js`.
 */
const express = require('express');
const router = express.Router();
// QA de 15/10, BUG-06: dia vai ao banco como texto, nunca como `new Date(...)`.
const { dataPura } = require('../services/data-pura');
const concluido = require('../services/atendimento-concluido');
const registro = require('../services/registro-de-atendimento');
const sinais = require('../services/sinais-de-risco');
const escopo = require('../db/escopo');
const agenda = require('../services/agenda-de-sessoes');
const naAgenda = require('../services/sessoes-na-agenda');
const ag = require('../services/agenda');
const logs = require('../services/logs');

const novoId = (p) => p + '_' + Math.random().toString(36).slice(2, 10);

/** Os compromissos do profissional que podem colidir com esta janela.
 *  Um dia a mais dos dois lados para não perder o que atravessa a meia-noite --
 *  a mesma leitura de `routes/appointments.js`. */
async function agendaDoProfissional(db, professionalId, inicio, fim) {
  const [r] = await db.q(
    `SELECT id, professional_id, title, status,
            DATE_FORMAT(starts_at, '%Y-%m-%d %H:%i:%s') AS starts_at,
            DATE_FORMAT(ends_at, '%Y-%m-%d %H:%i:%s') AS ends_at
       FROM appointments
      WHERE clinica_id = :clinica AND professional_id = ?
        AND status <> 'CANCELADO'
        AND ends_at > DATE_SUB(?, INTERVAL 1 DAY)
        AND starts_at < DATE_ADD(?, INTERVAL 1 DAY)`,
    [professionalId, inicio, fim]);
  return r;
}

router.get('/api/treatment-plans', async function(req, res) {
  const db = escopo(req);
  try {
    const [plans] = await db.q('SELECT id, client_id as clientId, title, clinical_objective as clinicalObjective, total_sessions as totalSessions, periodicity, status, start_date as startDate, estimated_end_date as estimatedEndDate, created_at as createdAt FROM treatment_plans WHERE clinica_id = :clinica ORDER BY created_at DESC');
    const [sessions] = await db.q('SELECT id, plan_id as planId, session_number as sessionNumber, session_type as sessionType, status, equipments_used as equipmentsUsed, supplies_applied as suppliesApplied, professional_in_charge as professionalInCharge, clinical_evolution as clinicalEvolution, media_urls as mediaUrls, session_date as sessionDate, next_session_date as nextSessionDate, price, created_at as createdAt FROM treatment_sessions WHERE clinica_id = :clinica ORDER BY session_number ASC');

    const plansWithSessions = plans.map(plan => ({
      ...plan,
      sessions: sessions.filter(s => s.planId === plan.id).map(s => ({
        ...s,
        price: s.price !== null ? Number(s.price) : null
      }))
    }));
    res.json(plansWithSessions);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar planos de tratamento', details: error.message });
  }
});

// 10.3. Criar Plano de Tratamento

router.post('/api/treatment-plans', async function(req, res) {
  const db = escopo(req);
  const { clientId, title, clinicalObjective, totalSessions, periodicity, status, startDate, estimatedEndDate, sessionPrice, intervaloDias } = req.body;
  if (!clientId || !title || !totalSessions) {
    return res.status(400).json({ error: 'Campos obrigatórios ausentes (clientId, title, totalSessions).' });
  }
  const id = 'p_' + Math.random().toString(36).substring(2, 9);
  try {
    const [dono] = await db.q(
      'SELECT id FROM clients WHERE clinica_id = :clinica AND id = ?', [clientId]);
    if (!dono.length) return res.status(404).json({ error: 'Paciente nao encontrado.' });

    /* QA de 15/10, BUG-17: plano de Ultraformer criado para paciente com
     * "gestante + isotretinoina" anotado na ficha, sem um aviso. Agora o plano
     * PARA e diz o que encontrou; segue so com a confirmacao de quem planeja,
     * e com a justificativa registrada na trilha de auditoria. */
    const [notas] = await db.q('SELECT anamnese FROM clients WHERE clinica_id = :clinica AND id = ?', [clientId]);
    const risco = sinais.sinaisDeRisco(notas[0] && notas[0].anamnese);
    const justificativa = String(req.body.justificativaContraindicacao || '').trim();
    if (risco.length && !justificativa) {
      return res.status(409).json({
        error: 'A ficha desta paciente tem possível contraindicação anotada: ' +
          risco.map(function (r) { return r.rotulo; }).join(', ') + '. Confirme e justifique para criar o plano.',
        contraindicacoes: risco
      });
    }

    const programado = agenda.datasDasSessoes({
      inicio: startDate, periodicidade: periodicity,
      total: Number(totalSessions), intervaloDias: intervaloDias
    });

    // O plano e as sessoes dele numa transacao: plano gravado sem as sessoes
    // deixa um plano de N sessoes com zero sessoes, e a tela nao tem como
    // consertar isso -- ela so sabe criar plano novo.
    await db.transacao(async function (tx) {
      await tx.q('INSERT INTO treatment_plans (id, client_id, title, clinical_objective, total_sessions, periodicity, status, start_date, estimated_end_date, clinica_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, :clinica)', [
        id, clientId, title, clinicalObjective || '', totalSessions, periodicity || '', status || 'ATIVO', dataPura(startDate), dataPura(estimatedEndDate)
      ]);

      /* AS SESSOES JA NASCEM COM DATA PREVISTA (M5.12).
       *
       * Ate aqui elas nasciam com `session_date` vazio -- e o formulario do
       * plano JA perguntava a data de inicio e a periodicidade, gravava as
       * duas, e nao fazia com elas a unica coisa que elas servem para fazer.
       * Plano de 10 sessoes virava dez janelas e dez datas digitadas a mao.
       *
       * Se a programacao nao der (data invalida, periodicidade sem intervalo),
       * as sessoes nascem sem data, exatamente como antes: o plano tem de ser
       * criado de um jeito ou de outro, e a tela mostra o motivo. */
      for (let i = 1; i <= totalSessions; i++) {
        const sessId = 's_sess_' + Math.random().toString(36).substring(2, 9);
        const data = programado.datas[i - 1] || null;
        await tx.q('INSERT INTO treatment_sessions (id, plan_id, session_number, session_type, status, session_date, price, clinica_id) VALUES (?, ?, ?, ?, ?, ?, ?, :clinica)', [
          sessId, id, i, 'SESSAO_TRATAMENTO', 'PENDENTE', data,
          sessionPrice !== undefined && sessionPrice !== null ? sessionPrice : null
        ]);
      }
    });

    if (risco.length) {
      await logs.registrar(db, 'PLANO',
        'Plano "' + title + '" criado APESAR de possivel contraindicacao (' +
        risco.map(function (r) { return r.rotulo; }).join(', ') + '). Justificativa: ' + justificativa.slice(0, 300));
    }

    res.status(201).json({
      id, clientId, title, clinicalObjective, totalSessions, periodicity, status,
      startDate, estimatedEndDate,
      /* A tela precisa saber se as datas entraram, e por que nao entraram
         quando nao entraram -- senao a recepcao descobre abrindo as dez. */
      programacao: {
        programadas: programado.datas.length,
        avisos: programado.avisos,
        erro: programado.erro
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao criar plano de tratamento', details: error.message });
  }
});

// 10.4. Atualizar Plano de Tratamento

router.patch('/api/treatment-plans/:id', async function(req, res) {
  const db = escopo(req);
  const { id } = req.params;
  const { title, clinicalObjective, totalSessions, periodicity, status, startDate, estimatedEndDate } = req.body;
  try {
    const [r] = await db.q(
      'UPDATE treatment_plans SET title = COALESCE(?, title), clinical_objective = COALESCE(?, clinical_objective), total_sessions = COALESCE(?, total_sessions), periodicity = COALESCE(?, periodicity), status = COALESCE(?, status), start_date = COALESCE(?, start_date), estimated_end_date = COALESCE(?, estimated_end_date) WHERE clinica_id = :clinica AND id = ?',
      [title || null, clinicalObjective || null, totalSessions || null, periodicity || null, status || null, dataPura(startDate), dataPura(estimatedEndDate), id]
    );
    /* NENHUMA LINHA ALTERADA = o plano nao e desta clinica (ou nao existe).
     * Responder "atualizado com sucesso" seria mentir para quem chamou e, de
     * quebra, confirmar que aquele id existe em algum lugar. Medido na M4.1. */
    if (!r || r.affectedRows === 0) {
      return res.status(404).json({ error: 'Plano de tratamento nao encontrado.' });
    }
    res.json({ message: 'Plano de tratamento atualizado com sucesso!' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar plano de tratamento', details: error.message });
  }
});

// 10.5. Excluir Plano de Tratamento

router.delete('/api/treatment-plans/:id', async function(req, res) {
  const db = escopo(req);
  const { id } = req.params;
  try {
    // Sem o filtro, um id adivinhado apaga o plano de outra clinica -- e o
    // CASCADE leva as sessoes junto.
    const [r] = await db.q(
      'DELETE FROM treatment_plans WHERE clinica_id = :clinica AND id = ?', [id]);
    if (!r || r.affectedRows === 0) {
      return res.status(404).json({ error: 'Plano de tratamento nao encontrado.' });
    }
    res.json({ message: 'Plano de tratamento excluído com sucesso!' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao excluir plano de tratamento', details: error.message });
  }
});

// 10.6. Atualizar Sessão de Tratamento

/** PROGRAMAR AS DATAS DE UM PLANO QUE JÁ EXISTE (M5.12).
 *
 *  A criação do plano já programa. Esta rota é para os planos que existiam
 *  antes da M5.12 — e para quando o tratamento muda de ritmo no meio ("vamos
 *  espaçar para mensal").
 *
 *  ================================== O QUE ELA NUNCA MEXE, E POR QUE IMPORTA
 *
 *  **Sessão que já aconteceu não é reprogramada.** `REALIZADA`, `FALTOU`,
 *  `CANCELADA` e `REAGENDADA` são fatos sobre o passado: a data ali é a data em
 *  que a paciente esteve (ou não esteve) na clínica. Reescrevê-las ao mudar o
 *  ritmo do que ainda vem seria falsificar prontuário — em silêncio, e com a
 *  tela ficando coerente.
 *
 *  Então só `PENDENTE` e `AGENDADA` recebem data nova, e a resposta diz quantas
 *  foram preservadas. Quem programa fica sabendo o que não mudou, em vez de
 *  supor que mudou tudo.
 *
 *  As datas são calculadas para o plano INTEIRO e cada sessão recebe a da sua
 *  posição: assim a 7ª sessão continua sendo a 7ª data do ritmo, mesmo que as
 *  seis primeiras estejam congeladas. Recomeçar a contagem na primeira pendente
 *  encavalaria o plano por cima do que já foi feito. */
router.post('/api/treatment-plans/:id/programar', async function (req, res) {
  const db = escopo(req);
  const { id } = req.params;
  const { inicio, periodicidade, intervaloDias } = req.body || {};

  const CONGELADAS = ['REALIZADA', 'FALTOU', 'CANCELADA', 'REAGENDADA'];

  try {
    const [plano] = await db.q(
      'SELECT id, total_sessions AS total FROM treatment_plans' +
      ' WHERE clinica_id = :clinica AND id = ?', [id]);
    if (!plano[0]) return res.status(404).json({ error: 'Plano nao encontrado.' });

    const [sessoes] = await db.q(
      'SELECT id, session_number AS n, status FROM treatment_sessions' +
      ' WHERE clinica_id = :clinica AND plan_id = ? ORDER BY session_number', [id]);

    const total = Math.max(Number(plano[0].total) || 0, sessoes.length);
    const r = agenda.datasDasSessoes({
      inicio: inicio, periodicidade: periodicidade, total: total, intervaloDias: intervaloDias
    });
    if (r.erro) return res.status(400).json({ error: r.erro });

    const preservadas = sessoes.filter((s) => CONGELADAS.indexOf(s.status) !== -1);
    const mover = sessoes.filter((s) => CONGELADAS.indexOf(s.status) === -1);

    await db.transacao(async function (tx) {
      for (const s of mover) {
        const data = r.datas[s.n - 1];
        if (!data) continue;
        await tx.q(
          'UPDATE treatment_sessions SET session_date = ?' +
          ' WHERE clinica_id = :clinica AND id = ?', [data, s.id]);
      }
      await tx.q(
        'UPDATE treatment_plans SET start_date = ?, periodicity = ?' +
        ' WHERE clinica_id = :clinica AND id = ?',
        [r.datas[0], String(periodicidade || ''), id]);
    });

    await logs.registrar(db, 'PLANO',
      'Datas do plano programadas: ' + mover.length + ' sessao(oes) a partir de ' +
      r.datas[0] + (preservadas.length
        ? '. ' + preservadas.length + ' sessao(oes) ja realizada(s) nao foram tocadas.'
        : '.'));

    res.json({
      programadas: mover.length,
      preservadas: preservadas.length,
      avisos: r.avisos,
      datas: r.datas
    });
  } catch (error) {
    console.error('[planos]', error && error.message);
    res.status(500).json({ error: 'Erro ao programar as datas do plano.' });
  }
});


/** LEVAR AS SESSÕES PROGRAMADAS PARA A AGENDA (M6.3).
 *
 *  ================================ POR QUE PROGRAMAR NÃO ERA AGENDAR
 *
 *  Desde a M5.12 o plano calcula as datas das dez sessões. Elas ficavam na
 *  ficha da paciente — e a agenda da clínica não sabia de nenhuma. A recepção
 *  remarcava as dez à mão lendo da outra tela, ou não marcava, e o horário
 *  aparecia livre num dia que já tinha dona.
 *
 *  Uma data não é um compromisso: compromisso tem HORA e PROFISSIONAL, e nada
 *  disso o ritmo do tratamento sabe. Os dois são perguntados uma vez e valem
 *  para a série — que é o que a clínica faz de verdade ao vender um protocolo
 *  ("toda terça às 9h, com a Carla").
 *
 *  ============================================ CONFLITO É DITO, NUNCA RESOLVIDO
 *
 *  Quando o horário já está ocupado, aquela sessão **fica sem compromisso** e a
 *  resposta diz a data e o nome do que já estava lá. Empurrar para o dia
 *  seguinte, ou para a hora seguinte, seria o sistema remarcando a paciente por
 *  conta própria — e a clínica talvez preferisse outro profissional, outra
 *  hora, ou mover a própria sessão. O que não pode é escolher e não contar.
 *
 *  As demais entram: uma sessão conflitada não cancela a série inteira. Cada
 *  compromisso é uma gravação independente, e é por isso que **não** há uma
 *  transação em volta de todas: recusar as dez porque a sétima bateu devolveria
 *  a recepção ao trabalho manual justamente no caso em que ela mais ajuda.
 *
 *  ===================================== O VÍNCULO FECHA O CICLO QUE JÁ EXISTIA
 *
 *  `treatment_sessions.appointment_id` já era lido em dois lugares: concluir o
 *  atendimento marca a sessão como REALIZADA, e reabrir a devolve para AGENDADA.
 *  O que faltava era alguém ESCREVER esse vínculo fora da remarcação. Com ele,
 *  a sessão da ficha e o horário da agenda passam a ser a mesma coisa vista de
 *  dois lugares — em vez de dois registros que ninguém garante iguais. */
router.post('/api/treatment-plans/:id/agendar', async function (req, res) {
  const db = escopo(req);
  const { id } = req.params;
  const b = req.body || {};

  try {
    const [plano] = await db.q(
      'SELECT id, client_id, title FROM treatment_plans' +
      ' WHERE clinica_id = :clinica AND id = ?', [id]);
    if (!plano[0]) return res.status(404).json({ error: 'Plano nao encontrado.' });

    /* O PROFISSIONAL É CONFERIDO COM O FILTRO DA CLÍNICA. Sem isso, um id da
       clínica vizinha criaria compromissos DESTA clínica na agenda de gente de
       LÁ -- linha com o `clinica_id` certo e o conteúdo errado, que nenhum
       filtro de leitura acusa. É a mesma conferência de `appointments.js`. */
    const profissionalId = String(b.professionalId || '');
    const [prof] = await db.q(
      'SELECT id, name FROM users WHERE clinica_id = :clinica AND id = ?', [profissionalId]);
    if (!prof[0]) return res.status(404).json({ error: 'Profissional nao encontrado.' });

    /* A DURAÇÃO vem do catálogo quando há serviço escolhido -- é a mesma coluna
       que a M5.14 passou a manter atual (`duration_min`). Sem serviço, vale o
       que a tela informou. Chutar 60 minutos em silêncio marcaria a agenda
       errada para um procedimento de duas horas. */
    let duracao = Number(b.duracaoMin) || 0;
    let catalogId = b.catalogId ? String(b.catalogId) : null;
    /* QA de 15/10, BUG-05/14: a tela nunca manda o servico, e os compromissos
     * nasciam sem catalogo e com preco 0 -- concluir dava "sem valor a faturar"
     * e "compromisso sem servico do catalogo". O servico sai do titulo do plano
     * ("Protocolo Lavien BB Laser" -> "Lavien BB Laser"), e o preco, da sessao. */
    if (!catalogId) {
      const item = await registro.itemDoCatalogo(db, plano[0].title);
      if (item) catalogId = item.id;
    }
    if (catalogId) {
      const [c] = await db.q(
        'SELECT id, name, duration_min FROM treatment_catalog' +
        ' WHERE clinica_id = :clinica AND id = ?', [catalogId]);
      if (!c[0]) return res.status(404).json({ error: 'Servico nao encontrado no catalogo.' });
      if (!duracao) duracao = Number(c[0].duration_min) || 0;
      if (!duracao) {
        return res.status(400).json({
          error: 'O servico "' + c[0].name + '" nao tem duracao entendida no cadastro. ' +
                 'Corrija a duracao dele em Cadastros, ou informe os minutos aqui.'
        });
      }
    }

    const [sessoes] = await db.q(
      'SELECT id, session_number AS n, status, appointment_id AS appointmentId, price,' +
      " DATE_FORMAT(session_date, '%Y-%m-%d') AS sessionDate" +
      ' FROM treatment_sessions WHERE clinica_id = :clinica AND plan_id = ?' +
      ' ORDER BY session_number', [id]);

    /* HOJE vem do relógio deste servidor, e não de `CURDATE()`: a camada recusa
       consulta sem `:clinica`, e com razão -- abrir exceção para ler uma data
       abriria a exceção para tudo. É o mesmo relógio que já escreve `starts_at`
       nas outras rotas da agenda, então as duas pontas concordam. */
    const agora = new Date();
    const hoje = agora.getFullYear() + '-' +
      String(agora.getMonth() + 1).padStart(2, '0') + '-' +
      String(agora.getDate()).padStart(2, '0');
    const plano_ = naAgenda.horariosDasSessoes({
      sessoes: sessoes, hora: b.hora, duracaoMin: duracao, hoje: hoje });
    if (!duracao) {
      return res.status(400).json({
        error: 'Nao achei o servico deste plano no catalogo para saber a duracao. Informe os minutos.'
      });
    }
    if (plano_.erro) return res.status(400).json({ error: plano_.erro });
    const precoDaSessao = {};
    for (const s of sessoes) precoDaSessao[s.id] = s.price;

    const criados = [], conflitos = [];
    for (const m of plano_.marcar) {
      const existentes = await agendaDoProfissional(db, profissionalId, m.inicio, m.fim);
      const titulo = plano[0].title + ' \u2014 sess\u00e3o ' + m.n;
      const problema = ag.validar(
        { professionalId: profissionalId, startsAt: m.inicio, endsAt: m.fim }, existentes);
      if (problema) {
        conflitos.push({ n: m.n, dia: m.dia, porque: problema.error });
        continue;
      }
      const apId = novoId('ap');
      await db.transacao(async function (tx) {
        await tx.q(
          `INSERT INTO appointments
            (id, client_id, professional_id, catalog_id, title, starts_at, ends_at, kind,
             price, notes, created_by, clinica_id)
           VALUES (?,?,?,?,?,?,?, 'ATENDIMENTO', ?, ?, ?, :clinica)`,
          [apId, plano[0].client_id, profissionalId, catalogId, titulo, m.inicio, m.fim,
           precoDaSessao[m.id] !== undefined && precoDaSessao[m.id] !== null ? precoDaSessao[m.id] : null,
           'Sessao ' + m.n + ' do plano "' + plano[0].title + '".',
           (req.usuario && req.usuario.sub) || null]);
        await tx.q(
          "UPDATE treatment_sessions SET appointment_id = ?, status = 'AGENDADA'" +
          ' WHERE clinica_id = :clinica AND id = ?', [apId, m.id]);
      });
      criados.push({ n: m.n, id: apId, inicio: m.inicio });
    }

    await logs.registrar(db, 'AGENDA',
      'Plano "' + plano[0].title + '": ' + criados.length + ' sessao(oes) levada(s) para a ' +
      'agenda de ' + prof[0].name + ' as ' + String(b.hora) + '.' +
      (conflitos.length ? ' ' + conflitos.length + ' nao entrou(entraram) por conflito de horario.' : ''));

    res.json({
      criados: criados.length,
      conflitos: conflitos,
      pulados: plano_.pular,
      profissional: prof[0].name,
      duracaoMin: duracao
    });
  } catch (error) {
    console.error('[planos]', error && error.message);
    res.status(500).json({ error: 'Erro ao levar as sessoes para a agenda.' });
  }
});


router.patch('/api/treatment-sessions/:id', async function(req, res) {
  const db = escopo(req);
  const { id } = req.params;
  const { sessionType, status, equipmentsUsed, suppliesApplied, professionalInCharge, clinicalEvolution, mediaUrls, sessionDate, nextSessionDate, price } = req.body;
  try {
    /* SESSAO REALIZADA E ATENDIMENTO REALIZADO SAO O MESMO FATO (QA de 15/10,
     * BUG-05). Marcar "Realizada" aqui respondia so "Sessao atualizada": nada de
     * receita, de baixa de insumo, de ponto. Agora a passagem para REALIZADA
     * conclui o compromisso da sessao pelo servico unico -- o mesmo do
     * "Realizado" da Agenda. Sem compromisso (a sessao nunca foi levada para a
     * agenda), ele e criado para registrar o atendimento. Os efeitos vem
     * PRIMEIRO: se o estoque recusar, a sessao nao fica "realizada" sem receita. */
    let efeitos = null;
    if (status === 'REALIZADA') {
      const [s] = await db.q(
        'SELECT s.id, s.status, s.session_number AS n, s.price, s.appointment_id AS apId,' +
        " DATE_FORMAT(s.session_date, '%Y-%m-%d') AS dia, s.professional_in_charge AS prof," +
        ' p.title, p.client_id AS clientId' +
        ' FROM treatment_sessions s JOIN treatment_plans p ON p.id = s.plan_id AND p.clinica_id = :clinica' +
        ' WHERE s.clinica_id = :clinica AND s.id = ?', [id]);
      if (!s[0]) return res.status(404).json({ error: 'Sessao nao encontrada.' });
      if (s[0].status !== 'REALIZADA') {
        const dia = dataPura(sessionDate) || s[0].dia;
        const usuarioId = req.usuario && req.usuario.sub;
        if (s[0].apId) {
          const [ap] = await db.q(
            "SELECT id, DATE_FORMAT(starts_at, '%Y-%m-%d') AS dia, completed_at FROM appointments" +
            ' WHERE clinica_id = :clinica AND id = ?', [s[0].apId]);
          if (ap[0] && !ap[0].completed_at) {
            if (registro.ehFuturo(ap[0].dia)) {
              return res.status(409).json({ error: 'A sessao esta agendada para ' +
                ap[0].dia.split('-').reverse().join('/') + ' e so pode ser marcada como realizada no dia ou depois.' });
            }
            const saida = await concluido.concluirAtendimento(db, ap[0].id, { usuarioId: usuarioId });
            if (saida.status) return res.status(saida.status).json({ error: saida.error });
            efeitos = saida.efeitos || {};
          }
        } else {
          const feito = await registro.registrarAtendimentoRealizado(db, {
            clientId: s[0].clientId,
            profissional: professionalInCharge || s[0].prof,
            titulo: s[0].title + ' \u2014 sess\u00e3o ' + s[0].n,
            nomeDoProcedimento: s[0].title,
            dia: dia,
            price: price !== undefined && price !== null && price !== '' ? price : s[0].price,
            notes: 'Sessao ' + s[0].n + ' do plano "' + s[0].title + '", registrada pela ficha.',
            sessaoId: s[0].id
          }, usuarioId);
          if (!feito.ok) return res.status(feito.status).json({ error: feito.error });
          efeitos = feito.efeitos;
        }
      }
    }

    const [r] = await db.q(
      'UPDATE treatment_sessions SET session_type = COALESCE(?, session_type), status = COALESCE(?, status), equipments_used = COALESCE(?, equipments_used), supplies_applied = COALESCE(?, supplies_applied), professional_in_charge = COALESCE(?, professional_in_charge), clinical_evolution = COALESCE(?, clinical_evolution), media_urls = COALESCE(?, media_urls), session_date = COALESCE(?, session_date), next_session_date = COALESCE(?, next_session_date), price = COALESCE(?, price) WHERE clinica_id = :clinica AND id = ?',
      [
        sessionType || null,
        status || null,
        equipmentsUsed || null,
        suppliesApplied || null,
        professionalInCharge || null,
        clinicalEvolution || null,
        mediaUrls || null,
        dataPura(sessionDate),
        dataPura(nextSessionDate),
        price !== undefined ? price : null,
        id
      ]
    );
    if (!r || r.affectedRows === 0) {
      return res.status(404).json({ error: 'Sessao nao encontrada.' });
    }
    res.json({ message: 'Sessão atualizada com sucesso!', efeitos: efeitos });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar sessão', details: error.message });
  }
});

// 11. Listar Interações

module.exports = router;
