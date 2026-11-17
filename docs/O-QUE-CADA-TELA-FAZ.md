# O que cada tela faz — material da equipe comercial

> Escrito em 15/09/2026. **Não é manual de uso** — é o mapa de *consequências*:
> o que cada cadastro controla, e o que ele faz acontecer em outra tela.
>
> Toda afirmação aqui foi conferida no código. Onde o sistema não faz algo, está
> escrito que não faz.

---

## A frase que vende o Musa, e por que ela é verdade

**Um atendimento concluído é um único evento que move três módulos de uma vez:
lança a receita no financeiro, baixa os insumos do estoque e credita os pontos
de fidelidade.** Tudo numa transação só — ou as três coisas acontecem, ou
nenhuma acontece.

Isso não é detalhe técnico, é a diferença entre um CRM e uma planilha bonita.
Num sistema comum, a recepcionista conclui o atendimento e depois *lembra* de
lançar a receita, *lembra* de dar baixa no produto, *lembra* de creditar o
ponto. Cada "lembra" é uma chance de não acontecer — e o que não acontece é
sempre o que dá dinheiro.

Três consequências que o vendedor pode afirmar sem medo:

1. **Se faltar insumo, o atendimento não é concluído.** A tela diz qual produto
   falta. Não fica estoque negativo, não fica custo errado.
2. **Concluir duas vezes não credita duas vezes.** Nem receita, nem ponto.
3. **Reverter e concluir de novo é rotina**, não exceção — e o estorno é
   lançamento novo, nunca apagamento. O histórico fica inteiro.

---

## O mapa das ligações

Estas são as ligações que ninguém adivinha olhando a tela, e são o que faz o
sistema valer mais que a soma das partes.

| O que se cadastra | Onde | O que isso faz acontecer |
|---|---|---|
| **Ficha técnica** de um serviço (quais insumos, quanto de cada) | Estoque → Fichas técnicas | a **baixa de estoque acontece sozinha** ao concluir o atendimento, e o **custo do insumo entra na calculadora de preço** |
| **Custos fixos** do mês e horas produtivas | Precificação → Custos fixos | viram o **custo por hora**, que é a base do preço sugerido de todo serviço |
| **Duração** do serviço no catálogo | Cadastros → Tratamentos | a **agenda já sugere o horário de término** ao marcar |
| **Preço** no catálogo | Cadastros / Precificação | é o valor que vira **receita no financeiro** quando o atendimento conclui |
| **Programa de pontos** (quanto vale cada real) | Fidelidade → Programa | os pontos são **creditados sozinhos** no atendimento concluído |
| **Recompensas** (o que o ponto compra) | Fidelidade → Recompensas | aparecem para **resgate na hora de agendar**, e o desconto entra antes da receita |
| **Chave de captação** no site | Funil & Leads | o formulário do site **cria o lead direto no funil** |
| **Instância do WhatsApp** | Integração WhatsApp | liga os **lembretes automáticos de agenda** e faz as conversas caírem em Atendimento |
| **Modelo de documento** | Documentos → Modelos | é o que a clínica emite e a paciente assina; editar cria **versão nova**, nunca altera a assinada |
| **Papel do usuário** | Usuários | decide **o que cada pessoa vê e pode fazer** — e quem barra é o servidor, não a tela |

**A leitura comercial disso:** cada cadastro que a clínica preenche uma vez tira
uma tarefa manual do dia dela para sempre. É esse o argumento — não "temos
módulo de estoque".

---

## As 14 telas

O menu é dividido por **frequência de uso**, não por importância: a recepção
vive em cinco telas o dia inteiro, e abre as outras de vez em quando.

# DIA A DIA

## 1. Visão Geral

O painel de abertura: números do mês, leads, pacientes e atendimentos.

**Para que serve na venda:** é a primeira tela que a cliente vê ao entrar, e a
que ela vai abrir toda manhã. Vale demonstrar por último, quando já houver dados
— painel vazio não impressiona ninguém.

## 2. Agenda

Onde a recepção vive. Abre no dia de hoje; marcar são dois cliques num espaço
vazio. Três visões: **Dia**, **Semana** e **Mês**, com uma coluna por
profissional.

**O que ela puxa de outras telas:**

- a **duração do serviço** (Cadastros) preenche o horário de término;
- o **preço** (Cadastros) vai junto e é o que vira receita ao concluir;
- as **recompensas** (Fidelidade) aparecem para resgate na hora de marcar, e o
  desconto entra **antes** do cálculo da receita e dos pontos;
- os **lembretes** (Integração WhatsApp) saem daqui automaticamente.

**Não existe arrastar-e-soltar, e isso é decisão.** Remarcar é pelo modal, que
preserva o histórico de remarcação — informação que arrastar perderia.

## 3. Pacientes

A ficha completa: cadastro, anamnese, laudo, planos de tratamento, sessões,
documentos e histórico de conversas.

**O que vale mostrar:** o **plano de tratamento** com as sessões — é aqui que a
clínica vê quanto do pacote já foi entregue e quanto falta, que é a conversa
mais comum com a paciente.

**Dado sensível, e a frase exata que o vendedor pode dizer.** Anamnese, foto e
laudo são dado de saúde (LGPD art. 5º, II). Quem tem papel de **vendedor** no
sistema vê **quem** são as pacientes ligadas aos leads dele — nome, telefone,
e-mail —, e **não vê anamnese, foto, laudo, documento clínico, alerta clínico
nem exportação**. As recusas são do servidor, não da tela, e há conferência
automatizada em cima de cada uma.

## 4. Atendimento

Duas visões: o **atendimento pelo CRM** (a conversa com a paciente, com o
histórico do lado) e o **gerenciador do WhatsApp**.

**Como as conversas chegam aqui:** pela instância de WhatsApp da clínica. Toda
mensagem recebida vira uma interação registrada na ficha da paciente.

## 5. Funil & Leads

O quadro de leads por etapa, no estilo kanban, e o **endereço do formulário do
site** — que fica aqui de propósito, porque é aqui que alguém se pergunta "por
que não está entrando lead?".

**A ligação com o site:** o formulário do site da clínica manda o contato com a
chave de captação dela, e o lead nasce direto no funil, na primeira etapa. A
tela mostra o trecho pronto para colar, já com a chave.

**Para o vendedor:** esta é a tela que conecta marketing e clínica. Sem ela, o
lead do site vira e-mail que alguém digita à mão.

# GESTÃO

## 6. Financeiro *(só admin e gerente)*

Três abas: **Resultado**, **Lançamentos** e **Recorrentes**.

**A distinção que a clínica precisa entender, e que quase nenhum concorrente
explica:** o resultado pode ser lido por **competência** (tudo o que aconteceu no
período, pago ou não — é o resultado do negócio) ou por **caixa** (o que entrou e
saiu de fato). A tela deixa trocar entre as duas.

**De onde vem o dinheiro que aparece aqui:** dos atendimentos concluídos,
automaticamente. Também há lançamento manual e despesas recorrentes.

> **Limite honesto, e diga isso ao cliente:** o sistema **registra** dinheiro,
> não **movimenta** dinheiro. Não há gateway de pagamento, boleto ou cartão.
> Prometer isso numa venda cria um problema que a entrega não resolve.

## 7. Precificação *(só admin e gerente)*

Três seções que se explicam em sequência: **Custos fixos** → **Calculadora** →
**Parâmetros**.

**O argumento comercial mais forte do sistema inteiro**, e é o que separa uma
clínica que dá lucro de uma que fatura muito e não sobra nada:

> Margem, comissão, taxa de cartão e imposto incidem sobre o **preço de venda**,
> não sobre o custo. Com custo de R$ 120 e 49,5% de percentuais, a conta certa
> dá **R$ 237,62**. A conta que quase todo mundo faz — custo × 1,30 — daria
> R$ 156,00, e a clínica trabalharia praticamente de graça achando que tem 30%
> de margem.

A calculadora faz a conta certa, puxa o custo de insumo da ficha técnica e o
custo por hora dos custos fixos, e guarda cada simulação no histórico. Salvar
grava o preço no catálogo.

## 8. Estoque

Três abas: **Saldo**, **Movimentações** e **Fichas técnicas**.

**A tela abre pelos alertas, antes da lista** — inversão deliberada: uma tela de
estoque que abre na tabela faz a pessoa procurar o problema; abrindo pelos
alertas, o problema procura ela. Três alertas: vencido com saldo, vencendo em 30
dias, e abaixo do mínimo.

**Dois saldos, e a diferença é o que engana:** total e **utilizável**. A
diferença é lote vencido — que está lá fisicamente mas não pode ser aplicado em
ninguém.

**Controle por lote**, com validade. O estorno devolve **ao mesmo lote**, para a
rastreabilidade continuar valendo.

**A ficha técnica é o cadastro que mais dá retorno:** feita uma vez por serviço,
faz a baixa acontecer sozinha em todo atendimento e alimenta a calculadora de
preço.

## 9. Fidelidade

Quatro abas: **Programa**, **Recompensas**, **Pacientes** e **Relatório**.

**Dois números no relatório que a clínica precisa ver juntos**, e que raramente
aparecem em sistema de fidelidade:

- **o custo real em reais** — quanto os descontos já tiraram do caixa;
- **o passivo em circulação** — quanto valem os saldos existentes se todos forem
  resgatados. Não é dívida contábil, mas é **o tamanho da promessa que a clínica
  já fez**.

Os pontos são creditados sozinhos no atendimento concluído, sobre o preço
efetivamente cobrado (o resgate desconta antes).

## 10. Documentos

Duas abas: os **documentos de cada paciente** e os **modelos**.

A clínica nasce com quatro modelos: **anamnese estética**, **termo de
consentimento** — este já com cláusulas separadas para registro fotográfico
clínico e para uso em divulgação, que são finalidades diferentes e não podem ser
uma caixa só —, **receituário** e **atestado**.

### Receituário e atestado *(16/09)*

Os dois novos não são um módulo à parte: entram no mesmo motor, e por isso já
nascem com congelamento do texto, código de integridade, versão do modelo e
**registro de quem abriu**.

O que muda neles é uma coisa só, e é a que importa: **quem assina é a
profissional**, não a paciente. Três consequências que o vendedor pode dizer com
todas as letras:

- **Sem conselho e número no cadastro, o sistema não emite.** Conselho, número e
  UF ficam na tela de **Usuários**, preenchidos pelo administrador, e vão
  *carimbados* em cada documento — trocar o número amanhã não muda o que a
  receita de hoje diz.
- **O Musa não assina pela profissional.** O papel sai identificado, com linha
  para a assinatura de próprio punho, e com um aviso escrito dizendo isso. Se a
  clínica quiser assinatura digital com validade plena, é certificado ICP-Brasil
  fora do sistema.
- **O CID só entra no atestado com autorização expressa da paciente**
  (Resolução CFM 1.658/2002). O campo do código só aparece depois que a caixa de
  autorização é marcada, e sem ela a linha **some do papel** — o atestado vai
  para a mão do empregador.

O atestado tem os quatro campos que a clínica precisa: **dia e hora do
atendimento**, **período de afastamento em dias** (em branco = atestado de
comparecimento, e aí o papel não afirma afastamento nenhum), **CID** com a
autorização, e **observações livres**. O receituário é o que a dra. pediu: um
espaço para escrever a prescrição, com cabeçalho da clínica, nome da paciente e
data já prontos.

**O que ele não é:** receituário de medicamento controlado. A Portaria 344/98
exige receituário próprio, numerado e retido na farmácia — isso continua fora do
sistema, e dizer isso na demonstração evita um cancelamento depois.

E a página do documento tem um botão **Imprimir / Salvar em PDF**: o PDF sai da
própria caixa de impressão do navegador, idêntico ao que está na tela. O botão
não aparece no papel.

**O que vale explicar ao cliente:** editar um modelo **cria a versão seguinte**,
não altera a atual. Um documento assinado aponta para a versão que foi assinada
— mudar o modelo no lugar faria o histórico exibir perguntas que aquela paciente
nunca viu. Documento gerado é congelado com uma assinatura digital de conteúdo,
e a leitura avisa se algo foi alterado por fora.

### O timbre — o papel se identifica sozinho *(17/09)*

Receita, atestado, anamnese e termo saem com **cabeçalho e rodapé**. Quem recebe
um atestado — o RH, a farmácia, a escola — lê o cabeçalho antes do texto, e
documento sem cabeçalho parece rascunho por mais correto que esteja.

O timbre tem dois donos, e é isso que faz ele funcionar numa clínica com três
profissionais:

| O que | Onde se preenche | De quem é |
|---|---|---|
| Nome e **função** ("Biomédica Esteta") | Usuários → Registro | de cada profissional |
| Conselho, número e UF | Usuários → Registro | de cada profissional |
| Endereço, telefone e site/@ | Cadastros → **Timbre da Clínica** | da clínica, vale para todos |

Preenchido uma vez. Na hora de emitir, o painel **mostra como o cabeçalho vai
sair** antes de a profissional escrever qualquer coisa — e, se o registro dela
não estiver preenchido, avisa ali, e não depois da receita pronta.

O timbre é **carimbado** no documento ao ser congelado: a clínica muda de
endereço, e a receita do ano passado continua dizendo de onde ela saiu.

## 11. Cadastros

Três abas: **Tratamentos** (o catálogo de serviços, com preço e duração),
**Vendedores** (a equipe comercial) e **Timbre da Clínica** (endereço, telefone
e contato que saem no rodapé de todo documento impresso — só admin e gerente
editam).

Simples, e é a tela que mais alimenta as outras: o catálogo é o que a agenda
oferece, o que o atendimento cobra e o que a precificação calcula.

## 12. Integração WhatsApp

Onde a clínica conecta a **instância dela**. Uma clínica, uma instância — o
banco recusa duas clínicas na mesma, para que mensagem de paciente não caia na
clínica errada.

Ligada, ela faz duas coisas: manda os **lembretes de agenda** e traz as
**conversas** para a tela de Atendimento.

**Enquanto não for conectada, os lembretes ficam desligados** para aquela
clínica. É o comportamento certo, não um defeito.

## 13. Usuários *(só admin)*

Quatro papéis, e a diferença entre eles é o argumento de segurança da venda:

| Papel | Alcance |
|---|---|
| **Administrador** | tudo, incluindo usuários e logs |
| **Gerente** | tudo do dia a dia, mais financeiro e precificação |
| **Profissional** | agenda, pacientes, atendimento, estoque, fidelidade e documentos — inclusive **emitir receita e atestado**, se tiver conselho e número preenchidos. Lê o timbre da clínica, mas não o edita |
| **Vendedor** | o que é comercial: leads, conversas, o **contato** das pacientes ligadas aos leads dele, o catálogo, a fidelidade e **criar plano de tratamento** (o pacote que ele vende). **Lê** a agenda, mas **não marca, não remarca, não cancela e não conclui**. Sem anamnese, foto, laudo, documento clínico — **receita e atestado incluídos** —, alerta, estoque, financeiro ou precificação |

**Isto não é a tela escondendo botão: é o servidor recusando a requisição.** Há
teste automatizado travando cada uma dessas recusas.

**O desenho de papéis que vocês vendem, em uma frase:** *o vendedor trabalha o
que é comercial; quem atende cuida da agenda e do prontuário; e dinheiro é de
gestão.* Os três pedaços são verdade no servidor, e não promessa.

**Por que o vendedor não conclui atendimento**, se a pergunta aparecer: concluir
não é marcar um "ok" — é o evento que lança a receita, baixa o insumo e credita
o ponto de uma vez. Quem não aplicou o procedimento não é quem deve declarar que
ele aconteceu. Isso protege o estoque e o caixa da clínica, e é bom argumento.

É também nesta tela que a clínica **libera acesso de suporte para a Mulino**,
com prazo de 1 a 72 horas e motivo escrito. Enquanto a Mulino está dentro, uma
faixa âmbar aparece no topo do CRM da clínica. Revogar tem efeito imediato.

## 14. Logs do Sistema

A trilha de auditoria: quem fez o quê, e quando. Cadastro, edição e exclusão de
paciente; leitura de documento assinado; exportação de dados; concessão e uso do
acesso de suporte.

**Para a venda:** é a resposta à pergunta que só aparece quando já é tarde —
*"quem acessou os dados desta paciente?"*. Cada clínica vê só a trilha dela.

---

## O que o sistema NÃO faz — e por que dizer isso fecha mais venda

Vendedor que promete o que não existe cria um cancelamento em 60 dias. Estas
são as ausências conhecidas, com a resposta pronta:

| A cliente pede | A resposta honesta |
|---|---|
| "recebe pagamento pelo sistema?" | Não. O Musa **registra** o dinheiro — receita, despesa, resultado por competência e por caixa. Movimentar dinheiro é outro sistema. |
| "emite nota fiscal?" | Não. |
| "emite receita e atestado?" | **Sim**, desde 16/09, com o registro profissional de quem emite carimbado no documento. O que ele **não** faz é assinar pela profissional: o papel sai para assinatura de próprio punho, ou para certificado ICP-Brasil fora do sistema. |
| "e receita de controlado?" | Não. A Portaria 344/98 exige receituário próprio, numerado e retido na farmácia. |
| "tem aplicativo para a paciente?" | Não. A paciente interage por WhatsApp. |
| "cada clínica pode ter a cara dela?" | Ainda não — logo e cores próprias por clínica não estão no sistema hoje. |
| "a clínica se cadastra sozinha?" | Não. Quem cadastra é a Mulino, e isso é deliberado enquanto há acompanhamento na entrada. |
| "posso apagar uma paciente e tudo dela?" | A ficha sim, e fica registrado quem apagou e quando. **As conversas de WhatsApp dela ainda não são apagadas junto** — está em correção. Se a cliente perguntar por LGPD, é honesto dizer isso. |

---

## Roteiro de demonstração em 12 minutos

Na ordem que constrói a história, e não na ordem do menu:

1. **Funil & Leads** (1 min) — "o lead do seu site cai aqui sozinho".
2. **Agenda** (2 min) — marcar um horário: o serviço já traz duração e preço.
3. **Pacientes** (2 min) — a ficha, o plano de tratamento e as sessões.
4. **Concluir o atendimento** (2 min) — **o momento da demonstração**. Mostre,
   nesta ordem: a receita que apareceu no Financeiro, o insumo que saiu do
   Estoque, e o ponto que entrou na Fidelidade. Três telas, um clique.
5. **Precificação** (3 min) — a conta do markup divisor. Pergunte como ela
   calcula o preço hoje; se a resposta for "custo mais 30%", você acabou de
   mostrar onde está o dinheiro dela.
6. **Usuários** (1 min) — os quatro papéis e o que o vendedor não vê.
7. **Logs** (1 min) — "quem acessou os dados desta paciente".

O passo 4 é o que fecha. Se o tempo apertar, corte o 1 e o 7, nunca o 4 e o 5.
