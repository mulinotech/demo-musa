# Instalar uma clínica no Musa — roteiro da Mulino

> Do zero ao primeiro login da cliente. Escrito em 15/09/2026, para a instalação
> de `demo-musa.mulinotech.com`.
>
> **Este documento é dividido em duas partes de propósito.** A **Parte A** é o
> que qualquer pessoa da equipe faz sozinha, pela tela. A **Parte B** é o que
> hoje só a Silvia consegue fazer, porque precisa do terminal do servidor — e
> cada item dela é, também, uma dívida a eliminar.

---

## 0. O que existe, antes de qualquer passo

**Uma instalação, um endereço, até 50 clínicas.** Todas as clínicas vivem no
mesmo servidor, no mesmo banco e no mesmo endereço. Instalar uma clínica **não**
envolve:

- comprar ou apontar domínio;
- criar subdomínio;
- emitir certificado;
- subir servidor, banco ou contêiner;
- rodar qualquer comando.

Se alguém disser que um desses passos é necessário, está descrevendo outro
sistema.

**Os três endereços, e de quem é cada um:**

| Endereço | De quem | O que faz |
|---|---|---|
| `/plataforma` | **da Mulino** | cadastrar, suspender, reativar e encerrar clínicas; ver uso e registros |
| `/login` → `/crm` | **da clínica** | o CRM: pacientes, agenda, financeiro, estoque |
| `/` | **do site** | a página pública que capta lead |

Os dois primeiros têm **sessões separadas e independentes**. O acesso da
plataforma é recusado em toda rota de dado de clínica, e o acesso de uma clínica
é recusado na área da plataforma — nos dois sentidos, pelo servidor.

---

## 1. As credenciais, e as regras que não se quebram

| | mínimo | onde nasce |
|---|---|---|
| **Operador da plataforma** (Mulino) | **12** caracteres | comando no servidor — **Parte B** |
| **Administrador de clínica** | **10** caracteres | formulário de `/plataforma` |

O operador exige 12 e não 10 porque ele não abre uma clínica: abre **a lista de
todas elas**.

**Quatro regras, e nenhuma é formalidade:**

1. **Senha nunca se repete entre clínicas.** Uma clínica comprometida não pode
   virar cinquenta.
2. **Senha não passa por canal de texto** — nem WhatsApp, nem e-mail, nem
   ticket, nem chat com fornecedor. Ela é digitada por quem cria e entregue por
   voz, ou trocada pela cliente no primeiro acesso.
3. **Estas duas senhas estão queimadas** e não podem voltar a ser usadas em
   nenhum sistema da Mulino, nunca: `MusaElite2026!Vx7Q` e `MusaEquipe2026!Rb4T`.
   Elas já estiveram no código publicado e continuam no histórico do repositório.
4. **A senha do primeiro acesso aparece UMA vez na tela**, logo depois de criar a
   clínica, para você entregar. Ela não fica guardada em lugar nenhum que possa
   devolvê-la depois — o banco guarda só o hash. Perdeu, cria outra.

---

# PARTE A — o que a equipe faz pela tela

## 2. Cadastrar a clínica (5 minutos)

### Passo 1 — entrar na plataforma

Abra **`https://demo-musa.mulinotech.com/plataforma`** e entre com o acesso de
operador da Mulino.

> Se ainda não existe operador nenhum nesta instalação, isso é a **Parte B,
> item 9.1** — e só acontece uma vez na vida da instalação.

### Passo 2 — preencher os quatro campos

Botão **"Cadastrar clínica"**, aba **Clínicas**:

| Campo | Cuidado |
|---|---|
| **Nome da clínica** | é o que aparece para encerrar depois, e tem de ser digitado **exato**. Escolha o nome definitivo agora. |
| **Quem vai administrar** | nome completo da pessoa, não "Administração". É o que vai assinar os registros de auditoria dela. |
| **E-mail do primeiro acesso** | é o login. **O e-mail é único na instalação inteira** — não pode repetir com nenhum usuário de nenhuma outra clínica. |
| **Senha do primeiro acesso** | ao menos 10 caracteres. |

### Passo 3 — LER a tela de nascimento, não só fechá-la

Isto é o passo que costuma ser pulado, e é o único que diz se deu certo.

A clínica **nasce inteira ou não nasce** — tudo numa transação só. Logo depois,
a tela mostra uma conferência com seis itens:

- ✅ **1 administrador ativo** — sem isso, ninguém entra;
- ✅ **16 categorias financeiras** — sem elas, o atendimento não vira receita;
- ✅ **configuração de preço**;
- ✅ **programa de pontos**;
- ✅ **modelos de documento** — a clínica nasce com 2 (anamnese e termo de
  consentimento);
- ✅ **chave de captação** — sem ela o site não consegue mandar lead.

> **"A clínica nasceu completa."** → siga para o passo 4.
>
> **"A clínica foi criada, MAS está incompleta."** → a tela lista o que faltou.
> **Não coloque ninguém para trabalhar nela.** Avise a Silvia com o texto exato
> da falta. Reconferir depois: a mesma aba tem a conferência de qualquer clínica
> já existente.

A clínica nasce **vazia**: sem paciente, lead, estoque ou agenda de ninguém.
Nada é copiado de outra clínica — inclusive os modelos de documento, que nascem
no texto original e não com as edições clínicas de outra cliente.

### Passo 4 — entregar o acesso

A tela mostra, uma única vez:

- o **id da clínica** (`cl_xxxxxxx`) — anote, é o que identifica ela em qualquer
  conversa de suporte;
- o **e-mail e a senha** do primeiro acesso;
- a **chave de captação** (`cap_...`) — para o site dela.

Entregue e-mail e senha à cliente **por voz**, e peça que ela troque a senha no
primeiro acesso.

### Passo 5 — a cliente entra

Ela acessa **`https://demo-musa.mulinotech.com/login`** com o e-mail e a senha, e
cai direto no CRM dela. Ela não vê, e não tem como ver, nenhum dado de outra
clínica.

---

## 3. O que a clínica ainda precisa configurar (e não nasce pronto)

Estas quatro coisas dependem de informação que só a cliente tem. Passe a lista a
ela no primeiro contato:

1. **A equipe** — tela **Usuários**. Cada pessoa com o próprio acesso; ninguém
   compartilha login, porque a trilha de auditoria registra por pessoa.
2. **O catálogo de serviços e os preços** — telas **Cadastros** e
   **Precificação**.
3. **O estoque e as fichas técnicas** — tela **Estoque**. A ficha técnica de um
   serviço é o que faz a baixa de insumo acontecer sozinha no atendimento; sem
   ela, o estoque nunca se move.
4. **O WhatsApp** — tela **Integração WhatsApp**. Veja o item 4.

## 4. O WhatsApp: uma instância por clínica, sem exceção

Cada clínica conecta a **instância dela** na tela de Integração WhatsApp. **O
banco recusa duas clínicas na mesma instância** — e isso é proposital: instância
compartilhada significaria mensagem de paciente caindo na clínica errada.

Enquanto a clínica não conectar a instância dela, os lembretes automáticos ficam
desligados para ela. Isso é o comportamento certo, não um defeito.

## 5. O site da clínica e a chave de captação

A chave (`cap_...`) é o que diz ao servidor **de quem é o lead**. Três cenários:

### 5.1 A clínica já tem site próprio

Ela (ou quem cuida do site dela) cola um formulário apontando para a nossa API
com a chave dela. **A tela Funil & Leads da própria clínica mostra o trecho
pronto**, já com a chave preenchida — é só copiar. O formato é:

```html
<form method="POST" action="https://demo-musa.mulinotech.com/api/leads?captacao=cap_...">
  <input name="name" placeholder="Nome" required>
  <input name="whatsapp" placeholder="WhatsApp" required>
  <input name="treatment" placeholder="Interesse" required>
  <button type="submit">Enviar</button>
</form>
```

> **A chave não é uma senha e não precisa ser secreta.** Ela vive no código da
> página; qualquer visitante a lê. O que ela permite é **criar um lead naquela
> clínica, e nada mais** — não lê paciente, não lê agenda, não lê nada. A
> proteção contra abuso é o limite de envios por IP, não o sigilo.

### 5.2 A clínica quer o site que a Musa usa

Isso exige **gerar um `dist` próprio com a chave dela** — Parte B, item 9.3.

### 5.3 A clínica não quer site

Nada a fazer. Os leads entram pela tela de Funil & Leads, na mão.

---

## 6. Suporte: como a Mulino entra numa clínica

**A Mulino não entra quando quer.** O caminho é sempre este, e ele existe porque
o dado é da clínica, não nosso:

1. **A clínica libera**, na tela **Usuários** dela: escolhe o prazo (**1 a 72
   horas**) e escreve um motivo. Acesso sem prazo é recusado pelo servidor.
2. **A Mulino entra** pelo botão de suporte na tela `/plataforma`, na linha
   daquela clínica.
3. O que a sessão de suporte alcança: **somente leitura**, e **nunca** ficha de
   paciente, documento clínico ou modelo de documento — recusado pelo servidor,
   não pela tela.
4. A sessão dura **30 minutos**, e a autorização é conferida no banco **a cada
   requisição**: se a clínica revogar, o acesso cai na hora seguinte, não no fim
   dos 30 minutos.
5. **A clínica vê uma faixa âmbar** no topo do CRM enquanto a sessão está ativa.
6. Tudo fica registrado na trilha **da clínica**: `SUPORTE_CONCEDIDO`,
   `SUPORTE_ENTROU` e `SUPORTE_REVOGADO`.

**Nunca peça a senha de ninguém.** Se a pessoa da clínica oferecer, recuse e
explique este caminho — é ele que protege as duas partes.

## 7. Suspender, reativar e encerrar

Tudo pela aba **Clínicas** de `/plataforma`.

| Ação | O que o sistema exige | O que acontece |
|---|---|---|
| **Suspender** | **motivo escrito** (obrigatório) | ninguém da clínica entra, e quem estava dentro cai em até 15 segundos |
| **Reativar** | nada | volta a funcionar; quem tem acesso entra normalmente |
| **Encerrar** | motivo **e** digitar o **nome exato** da clínica | mesmo efeito da suspensão, com outro rótulo |

> **Nenhuma das três apaga coisa alguma.** Paciente, prontuário, financeiro e
> agenda continuam no banco, e reativar devolve tudo. Isso não é conservadorismo:
> prontuário tem prazo legal de guarda, e apagar dado clínico antes do prazo é um
> problema maior do que guardá-lo. **Não existe botão de apagar clínica, e não
> deve existir** — a exclusão é ato separado e deliberado, com o jurídico.

A pessoa da clínica suspensa vê: *"O acesso desta clínica está suspenso. Fale com
a Mulino."*

## 8. O painel de uso — o que olhar toda semana

Aba **Uso**, em `/plataforma`. Ela mostra **contagens, nunca conteúdo**: quantas
pacientes cada clínica tem é informação da plataforma; quem são elas, não.

Dois alertas valem uma ligação no mesmo dia:

- **"não registra nada há N dias"** — a cliente parou de usar. É a conversa de
  retenção antes do cancelamento.
- **"o site recusou N leads"** — há dinheiro escorrendo agora por chave de
  captação errada. Ver item 10.

---

# PARTE B — o que hoje só passa pelo servidor

> Tudo aqui exige o terminal SSH e, hoje, só a Silvia faz. **Cada item é também
> uma dívida:** quanto menos coisas nesta parte, mais a equipe anda sozinha.

## 9.1 Criar o primeiro operador da plataforma

Acontece **uma vez na vida da instalação** — a primeira credencial não tem por
onde nascer pela tela.

**Terminal SSH:**

```bash
cd /srv/demo-musa.2d384ff2.configr.cloud/www
source /srv/demo-musa.2d384ff2.configr.cloud/activate
node scripts/criar-operador.js
```

Ele pergunta nome, e-mail e senha (duas vezes, **sem eco na tela**). A senha não
vai em argumento de comando, não vai em variável de ambiente, não é registrada em
log e não aparece na saída — quem roda o comando é a única pessoa que a conhece.

Para criar operadores **adicionais**, o mesmo comando.

## 9.2 Aplicar uma mudança de estrutura no banco (migration)

Hoje isso passa por uma rota HTTP (`POST /api/_migrate`) com um token de
administrador, e **não** por SQL direto, porque as credenciais de banco no `.env`
do servidor estão defasadas.

> **Isto é dívida técnica conhecida**, e a faxina da M5.4 pode resolvê-la: o
> `.env.bak` que está no servidor pode conter as credenciais que funcionam.
> Enquanto não for resolvido, toda migration depende da Silvia.

## 9.3 Gerar o site da Musa para outra clínica

O front é construído com a chave de captação embutida. Para publicar o mesmo site
para outra clínica, gere o `dist` definindo a chave dela:

```bash
VITE_CHAVE_CAPTACAO=cap_da_clinica npm run build
```

E publique esse `dist` no endereço da clínica. **Não reaproveite o `dist` de uma
clínica para outra**: o lead cairia na clínica errada.

---

## 10. Mensagens de erro, e o que cada uma quer dizer

| A mensagem | O que realmente aconteceu | O que fazer |
|---|---|---|
| *"A senha precisa ter ao menos 10 caracteres."* | senha curta no cadastro da clínica | aumentar a senha |
| *"Informe um e-mail válido para o primeiro acesso."* | e-mail sem `@`, ou vazio | corrigir |
| *"Informe o motivo. Suspensão sem motivo registrado vira discussão sem árbitro."* | tentou suspender sem motivo | escrever o motivo |
| *"Para encerrar, digite o nome exato da clínica: …"* | proteção contra encerrar a clínica errada | copiar o nome exato |
| *"Informe de 1 a 72 horas. Acesso sem prazo não é acesso concedido."* | a clínica tentou liberar suporte sem prazo, ou acima de 72h | escolher um prazo válido |
| *"O acesso desta clínica está suspenso. Fale com a Mulino."* | a clínica está suspensa ou encerrada | reativar em `/plataforma`, se for o caso |
| *"Esta área é da administração da plataforma, e não do CRM da clínica."* | alguém logado como clínica tentou abrir `/plataforma` | é o comportamento correto |
| *"Este acesso é da plataforma e não alcança dados de clínica."* | o operador da Mulino tentou abrir dado de clínica | é o comportamento correto |
| *"A plataforma já tem operador. Esta rota só funciona uma vez, e já foi usada."* | tentativa de repetir o cadastro inicial | usar `scripts/criar-operador.js` |
| **503 no formulário do site** | *"a chave de captação … não pertence a nenhuma clínica ativa"* ou *"N clínicas ativas e o formulário não mandou chave"* | conferir a chave na tela Funil & Leads da clínica e corrigir o site |

## 11. O que NÃO fazer, nunca

- **Não apagar clínica pelo banco.** Encerrar é operação com nome, motivo e
  registro; `DELETE` é perda de prontuário sob guarda legal.
- **Não criar usuário por SQL.** A senha precisa nascer como hash, e o cadastro
  pela tela garante isso. Usuário inserido à mão entra sem trilha e pode entrar
  sem clínica.
- **Não reaproveitar chave de captação** entre clínicas — o lead cai na clínica
  errada, e ninguém percebe até a cliente reclamar que não recebe contato.
- **Não pedir nem aceitar a senha de ninguém da clínica.** Existe o caminho de
  suporte do item 6, e ele existe por isso.
- **Não passar senha por canal de texto.**

---

## 12. Checklist de instalação (imprima e use)

```
CLÍNICA: ______________________________  ID: cl_____________  DATA: ___/___/____

[ ] 1. Cadastrada em /plataforma
[ ] 2. Tela de nascimento diz "nasceu completa"   (se não: NÃO entregar, avisar)
[ ] 3. Id da clínica anotado
[ ] 4. Chave de captação anotada: cap_________________________
[ ] 5. E-mail e senha entregues por voz; cliente orientada a trocar
[ ] 6. Cliente conseguiu entrar em /login
[ ] 7. WhatsApp: instância própria conectada             (ou: sem WhatsApp, ok)
[ ] 8. Site: formulário configurado com a chave dela     (ou: sem site, ok)
[ ] 9. Passada a lista do item 3 (equipe, catálogo, preços, estoque)
[ ] 10. Primeiro lead de teste entrou na clínica CERTA
```

O item 10 é o único que prova que a captação funciona. Faça-o antes de considerar
a instalação terminada.
