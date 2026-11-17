# LGPD — o Musa como plataforma de 50 clínicas

> Documento técnico. Descreve **o que o software faz**, e é a base sobre a qual o
> contrato se escreve — não o contrário. Finalidade, base legal e prazo de
> retenção são decisão de cada clínica com o jurídico dela; o sistema entrega o
> campo, a separação e a trilha para registrá-las.
>
> Revisão de 31/08/2026: instalação de uma clínica, Mulino controladora.
> **Revisão de 14/09/2026 (M4.3): plataforma multi-inquilino, Mulino operadora.**

---

## 0. O que mudou, e por que muda tudo

Até a M0 o Musa era o sistema de **uma** clínica, hospedado pela Mulino. Nesse
desenho a fronteira era simples: o dado era da clínica, a Mulino cuidava do
servidor.

Com 50 clínicas num banco só, a pergunta deixa de ser técnica e passa a ser de
papel jurídico. E a resposta define tudo o que vem abaixo:

| | Quem é | O que decide |
|---|---|---|
| **Controladora** | **cada clínica**, sobre as pacientes dela | por que trata, com que base legal, por quanto tempo guarda, a quem responde |
| **Operadora** | **a Mulino** | nada. Trata **por conta e ordem** de cada clínica, dentro do que a clínica instruiu |

*(LGPD art. 5º, VI e VII.)*

Três consequências práticas, e o sistema tem de provar cada uma:

1. **Uma clínica não pode ver o dado da outra.** Não por política, por
   construção. É o assunto da seção 2.
2. **A Mulino não pode ver o dado de nenhuma.** O acesso da plataforma existe
   para administrar contratos, não prontuários. Seção 3.
3. **Quando a Mulino precisa entrar para investigar, isso é uma instrução da
   controladora** — com prazo, escopo e registro. Nunca um poder permanente.
   Seção 4. *(art. 39: o operador segue as instruções do controlador.)*

> **O que este documento NÃO resolve:** o contrato entre a Mulino e cada clínica
> (art. 39), que precisa existir por escrito e dizer finalidade, duração,
> obrigações de segurança e o que acontece no fim. O sistema dá a prova técnica;
> o contrato dá a previsão jurídica. Um não substitui o outro.

---

## 1. O que é dado sensível aqui

A Lei 13.709/2018, art. 5º, II, classifica **dado referente à saúde** como dado
pessoal sensível. Numa clínica de estética isso não é detalhe jurídico: é a maior
parte do que o sistema guarda.

| Tabela | Conteúdo | Sensível? |
|---|---|---|
| `clients` | nome, telefone, e-mail, data de nascimento | pessoal |
| `clients.anamnese` | histórico de saúde em texto livre (cadastro antigo) | **sensível** |
| `clients.image_base64` | foto do rosto | **sensível** (biométrico/saúde) |
| `clients.laudo` | análise de pele gerada por IA | **sensível** |
| `client_documents` | anamnese estruturada, termos assinados, assinatura | **sensível** |
| `client_documents` (RECEITA, ATESTADO) | prescrição, período de afastamento, **CID** | **sensível** |
| `client_documents.emitido_por_*` | conselho e número de quem emitiu | pessoal (de profissional) |
| `client_documents.signer_document` | CPF de quem assinou | pessoal |
| `client_documents.signed_ip` | endereço de rede no momento da assinatura | pessoal |
| `treatment_plans`, `treatment_sessions` | procedimentos realizados | **sensível** |
| `appointments` | histórico de horários e procedimentos | **sensível** |
| `interactions` | conversas de WhatsApp com a paciente | pessoal, e **pode conter sensível** |
| `loyalty_transactions` | pontos por atendimento | pessoal |
| `cash_entries` | valores pagos por paciente | pessoal (financeiro) |
| `system_logs` | quem fez o quê, e quando | pessoal (de funcionário) |
| `leads` | quem pediu contato pelo site | pessoal |

**Toda tabela acima carrega `clinica_id`, e nela ele é obrigatório.** A migration
027 tornou a coluna obrigatória em **26 tabelas**; as duas que continuam
aceitando vazio são `system_settings` e `system_logs`, onde vazio significa "é da
instalação inteira" e não "esqueceram". Gravação sem clínica é recusada pelo
banco — vazio falha fechado, e não existe valor padrão que a "conserte" em
silêncio.

### 1.1 Receita e atestado — o CID tem dono *(M5.5, 16/09)*

Receituário e atestado entraram como dois tipos dentro do mesmo motor de
documento, e por isso herdam sem exceção o congelamento do texto, o hash de
integridade e **o registro de cada leitura** — a trilha da seção 6 vale para o
documento emitido exatamente como já valia para o assinado.

Duas decisões merecem estar escritas aqui, e não só no código:

**O código do diagnóstico só sai com autorização expressa da paciente.** A
Resolução CFM 1.658/2002 é clara sobre isso, e a razão é prática: o atestado vai
para a mão do empregador. No sistema, o campo do CID só aparece depois que a
caixa de autorização é marcada, e a linha **desaparece do papel** quando a
autorização não existe — inclusive quando o código chegou a ser digitado e a
caixa foi desmarcada depois. Essa última situação é a que a tela sozinha não
pegaria, e por isso a regra vive no servidor, com conferência automatizada em
cima dela.

**O Musa não assina pela profissional, e o documento diz isso.** O papel sai com
nome, conselho, número e UF de quem emitiu, uma linha para assinatura de próprio
punho e um aviso escrito: o sistema registra o conteúdo, a data e o código de
integridade, e **não** assina. Um documento que se apresentasse como assinado
sem estar seria pior que um documento em branco — e, diante de um
questionamento, indefensável.

O registro profissional é **carimbado** no documento no momento da emissão, e não
lido por junção com o cadastro: trocar o número do conselho amanhã não pode mudar
o que a receita de hoje afirma.

---

## 2. A separação entre clínicas — três barreiras independentes

Filtrar 220 consultas e confiar que ninguém esquecerá a 221ª não é um plano. Por
isso a separação é sustentada em três camadas que falham de formas diferentes:

**1ª — prevenção.** `server/db/escopo.js`. Nenhuma rota fala com o banco direto:
todas passam por um escopo que carrega a clínica **da sessão**, e a clínica nunca
vem de parâmetro de URL, corpo ou cabeçalho. Não passar pela camada é recusado
por teste que varre o disco.

**2ª — detecção.** `scripts/verificar-vazamento.mjs`. Sobe um banco descartável,
aplica as 31 migrations, semeia **duas clínicas com dados parecidos de propósito**
— a A tem "Maria Silva", a B tem "Maria Souza", mesmos serviços e valores — e
tenta, autenticada como a A, alcançar cada linha da B. São **291 conferências**,
e a última execução (14/09) fechou com **0 falhas**.

**3ª — contenção.** Chaves estrangeiras compostas `(clinica_id, id)` em 8
relações: mesmo que uma consulta futura esqueça o filtro, o banco recusa a linha
que cruza clínicas.

**O que a 2ª barreira cobre, em número:** as rotas de leitura de cada módulo; 44
tentativas de escrita cruzada (alterar ou apagar linha da vizinha); a captação
pública de leads; o acesso da plataforma; o acesso de suporte; a suspensão; e o
caminho feliz — a clínica agindo sobre a própria linha, que é o único jeito de
distinguir *código seguro* de *código que não responde a ninguém*.

---

## 3. O acesso da plataforma — o papel mais perigoso, e o que o contém

Quem administra a plataforma pela Mulino tem **identidade própria**, em tabela
separada de `users`, e o token dela **não tem clínica e não tem papel**. Isso é
deliberado: um "admin global" dentro da tabela de usuários herdaria, por omissão,
toda rota que ainda não tivesse regra escrita — inclusive a ficha das pacientes.

**O alcance é uma lista escrita, e não um papel** (`server/middleware/plataforma.js`).
O operador da plataforma alcança exatamente oito rotas:

- ver a si mesmo; listar e cadastrar clínicas;
- a conferência de uma clínica antes de suspender;
- suspender, encerrar e reativar;
- o painel de uso (contagens) e os registros da instalação;
- pedir uma sessão de suporte *numa clínica que já autorizou*.

**Qualquer outra rota responde 403**, e o 403 é proposital: a credencial é boa, o
alcance dela é que não chega ali. Um 401 faria o front tratar como sessão
expirada e mandar a pessoa entrar de novo para receber a mesma recusa.

**O painel de uso mostra números, nunca nomes.** Quantas pacientes, quantos
agendamentos, quanto de armazenamento — nenhuma linha de dado pessoal. A
conferência prova isso registro a registro.

**E a porta tem dois lados.** A primeira versão desta separação tratava só o caso
óbvio (plataforma pedindo dado de clínica). O ensaio de 14/09 encontrou o inverso
aberto: uma administradora de clínica alcançava a rota da plataforma e
**cadastrou uma clínica**, recebendo 201. Corrigido no mesmo dia, e hoje há
conferência nos dois sentidos.

---

## 4. Suporte: a instrução da controladora, com prazo

Quando a Mulino precisa entrar numa clínica para investigar, o art. 39 exige que
isso seja instrução do controlador. No sistema, a instrução é um ato da própria
clínica:

1. **Quem libera é a clínica**, na tela de Usuários — não a Mulino.
2. **Prazo obrigatório**, de no máximo **72 horas**, escolhido por quem libera.
3. **Motivo escrito**, guardado junto.
4. **Somente leitura.** Nenhum método além de `GET` é aceito.
5. **Nunca prontuário.** `/api/clients`, `/api/documents` e
   `/api/document-templates` são negados explicitamente, e vencem qualquer
   prefixo liberado. Há teste cobrando cada um.
6. **A sessão dura 30 minutos**, e a autorização é conferida **no banco a cada
   requisição** — não no token. Por isso revogar tem efeito imediato: conferir só
   na entrada deixaria um token válido por meia hora depois do "não".
7. **Tudo registrado** na trilha da clínica: `SUPORTE_CONCEDIDO`,
   `SUPORTE_ENTROU` (com quem autorizou e até quando), `SUPORTE_REVOGADO`.
8. **A clínica vê que está sendo acessada** — uma faixa âmbar no topo do CRM
   durante a sessão de suporte.

> **Dívida conhecida:** a Mulino não tem tela do próprio histórico de suporte. O
> dado existe em `acessos_de_suporte`; falta a visão. Não é lacuna de privacidade
> — é lacuna de prestação de contas, e o titular do dado é a clínica, que já vê o
> dela.

---

## 5. Encerrar não é apagar

Suspender ou encerrar uma clínica **tranca o acesso e mantém os dados**. Não
existe `DELETE FROM clinicas` em lugar nenhum do código, e há teste varrendo o
disco atrás dele.

O motivo é legal, não técnico: prontuário tem prazo de guarda definido pela
legislação sanitária, e apagar dado clínico antes do prazo é problema maior do
que guardá-lo. A exclusão é ato separado, deliberado, e depende do prazo que a
clínica definir com o jurídico dela.

A trava vale para quem já estava dentro: o status é conferido a cada requisição
(mapa em memória recarregado a cada 15s), então suspender não espera o token
vencer.

> **Dívida conhecida, e ela é de contrato:** quando uma clínica sai, ela tem
> direito de levar o que é dela. Hoje existe exportação **por paciente**, não
> **por clínica**. Uma clínica com 800 pacientes não tem como receber a base
> inteira sem 800 chamadas. Enquanto essa rota não existe, o contrato precisa
> dizer como a Mulino entrega esses dados e em quanto tempo.

---

## 6. A trilha de auditoria

**O log é por clínica** (decisão de 09/09). Cada registro carrega a clínica de
quem agiu, e cada clínica vê só o que aconteceu na dela — do contrário a tela
"Logs do Sistema" mostraria à clínica A que a clínica B excluiu um lead chamado
"Maria", com telefone e tratamento, porque a descrição carrega tudo isso.

Registros **sem clínica** existem e são da instalação (migrations, rotinas
automáticas). Só a Mulino os vê, na tela de Registros da plataforma.

Grava trilha hoje: leitura de documento **assinado**; exportação de dados de
paciente; concessão, uso e revogação de suporte; suspensão e reativação de
clínica; cadastro, edição e exclusão de paciente.

> **⚠ Falha corrigida na M4.3, e o documento anterior afirmava o contrário.**
>
> De 09/09 a 14/09, **cadastrar, editar e excluir paciente não gravaram trilha
> nenhuma.** As três rotas chamavam o registro com uma variável inexistente: a
> gravação no banco acontecia e dava certo, o erro vinha depois e virava um 500
> que o front engolia sem avisar.
>
> O efeito prático: **apagar uma paciente não deixava rastro de quem apagou nem
> quando** — exatamente a pergunta que o art. 18, VI obriga a responder.
> Corrigido em 14/09; o registro de exclusão agora guarda o **nome** da paciente,
> lido antes do `DELETE` porque depois não há de onde tirá-lo.
>
> **Por que 284 conferências não pegaram:** elas mediam *recusa*. Uma rota que
> responde 500 para todo mundo passa em todo teste de vazamento — não entrega
> dado da vizinha porque não entrega dado nenhum. O bloco [Y] da varredura
> passou a exigir que a clínica **alcance a própria linha** e que a trilha
> correspondente exista.

---

## 7. O que o sistema garante, do lado do titular

**Nenhum documento em diretório público.** Não existe arquivo servido
estaticamente; o conteúdo sai por `GET /api/documents/:id/view`, autenticado. Um
PDF de anamnese com URL adivinhável é vazamento, e a forma de não ter esse risco
é não ter o arquivo público.

**Integridade verificável.** Documento gerado é congelado em `rendered_html` com
`content_hash` (SHA-256). A leitura recalcula o hash e avisa na própria página se
o conteúdo não corresponde — sinal de alteração feita por fora do sistema.

**Portabilidade** (art. 18, V). `GET /api/clients/:id/export` devolve em JSON tudo
o que a clínica guarda sobre a paciente. As seis consultas que a compõem filtram
por clínica, e a primeira conferência é o dono: id de outra clínica devolve 404
antes de qualquer leitura acontecer. Esta é a rota mais perigosa do sistema —
despeja o prontuário inteiro a partir de um id na URL, e o pedido é idêntico ao
da portabilidade legítima. A exportação fica registrada.

**Acesso por papel.** O perfil `vendedor` não alcança nenhuma rota de documento
clínico, alerta clínico ou exportação: o time comercial não tem por que ver
histórico de saúde. Há teste travando isso.

> Detalhe que já causou um furo e está corrigido: a tabela de papéis casava por
> prefixo, e `/api/clients/:id/documents` cairia sob `/api/clients`, que não tem
> regra de leitura — deixando a rota aberta a qualquer autenticado. As regras
> desse módulo usam expressão regular por isso. **Rota nova com id no meio do
> caminho precisa de `padrao`.**

**Consentimento com finalidades separadas.** O termo tem campos distintos para
autorização de registro fotográfico clínico e para uso em divulgação — são
finalidades diferentes e não podem ser uma só caixa.

**Captação pela página pública.** O formulário do site cria lead numa clínica
identificada por uma chave pública, e essa chave permite **criar lead naquela
clínica e nada mais**. Não lê, não lista, não alcança outro módulo.

---

## 8. O que continua sendo decisão de cada clínica

Nada aqui é omissão técnica: é matéria de controladora.

- **Prazo de retenção.** Não há expurgo automático, e não deve haver enquanto o
  prazo não estiver definido.
- **Base legal de cada finalidade.** Atendimento é uma; divulgação é outra, com
  consentimento próprio no mesmo termo. Revisar o texto é tarefa jurídica.
- **Exclusão a pedido.** Não existe rota de "apagar tudo", de propósito: em
  registro de saúde o direito de exclusão convive com obrigação legal de guarda,
  e a decisão caso a caso não deve ser automática.
- **Encarregado (DPO) e canal do titular.** De cada clínica.
- **Contrato com suboperadores.** A Evolution API (WhatsApp) e o provedor de IA
  processam dado de paciente. A Mulino os contrata; a relação precisa estar
  prevista no contrato com cada clínica, porque quem responde ao titular é a
  controladora.

---

## 9. Dívidas técnicas com efeito em privacidade

1. **Apagar uma paciente não apaga as conversas dela.** `interactions` nunca teve
   chave estrangeira, e `interactions.content` é texto livre escrito por quem
   atende — onde cabe valor negociado, motivo de desistência, observação clínica.
   Produção tem 3 linhas órfãs medidas em 10/09. **Se houve pedido de exclusão,
   ele foi cumprido pela metade.** A correção é a chave com `ON DELETE CASCADE`,
   e é motivo independente para a M1.9 existir.
2. **`clients.anamnese` ainda existe** com o texto livre antigo, preservada de
   propósito por um ciclo. Hoje o mesmo dado clínico vive em dois lugares;
   quando a clínica confirmar a migração, a coluna deve ser removida.
3. **Fotos em `clients.image_base64`**, dentro do banco: mistura dado biométrico
   com a tabela de cadastro e infla backups.
4. **Não há exportação por clínica** (ver seção 5).
5. **A Mulino não tem tela do próprio histórico de suporte** (ver seção 4).
6. **`salespeople.password`** ainda existe como coluna e deve ser removida.
7. **As duas senhas que já estiveram no bundle** continuam no histórico do git.
   Estão queimadas e não podem ser reutilizadas em nenhum sistema da Mulino.
8. **Credenciais de banco defasadas no `.env`** do servidor, e a rota temporária
   `POST /api/_migrate` que existe por causa disso.

---

## 10. Como responder a um pedido de titular

O pedido chega à **clínica**, não à Mulino — é ela a controladora. A Mulino só
age se a clínica instruir, pelo caminho da seção 4.

1. **Acesso / portabilidade:** `GET /api/clients/:id/export` (admin, gerente ou
   profissional). Fica registrado.
2. **Correção:** editar o cadastro. Documento assinado **não** se corrige —
   emite-se documento novo, e o anterior pode ser cancelado com motivo; os dois
   ficam no histórico.
3. **Saber quem acessou:** filtrar os registros por categoria `LGPD` e pelo nome
   da paciente.
4. **Revogar consentimento de divulgação:** emitir novo termo com a resposta
   alterada. O termo anterior fica, porque houve um período em que a autorização
   valeu — apagá-lo apagaria a prova disso.
5. **Exclusão:** decisão caso a caso, contra o prazo de guarda. Hoje a exclusão
   da paciente deixa registro de quem e quando (desde 14/09), mas **não leva as
   conversas** — ver dívida 1.
