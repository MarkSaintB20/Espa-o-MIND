# Documento 04 — Páginas de Serviço / Áreas de Atuação
## ETAPA 4 do briefing

> ⚠️ **VALIDAÇÃO CLÍNICA OBRIGATÓRIA.** Este documento propõe estrutura, arquitetura semântica e copy. **Todos os valores de referência, critérios diagnósticos e descrições de conduta terapêutica devem ser revisados e aprovados pelo Dr. Daniel Lerario antes da publicação**, conferidos contra as diretrizes vigentes de SBEM, SBD e ABESO. Diretrizes são atualizadas periodicamente; conteúdo YMYL desatualizado é passivo de credibilidade e de responsabilidade profissional.

---

## Matriz-Resumo das 4 Páginas

| # | Página | URL | Persona | Intenção | KW primária | Extensão-alvo | Schema |
|---|---|---|---|---|---|---|---|
| 1 | Tratamento Clínico da Obesidade e Acompanhamento Bariátrico | `/areas-de-atuacao/obesidade` | P1, P4 | Comercial + Transacional | `tratamento da obesidade São Paulo` | 1.400–1.800 palavras | `MedicalWebPage` + `MedicalCondition` + `FAQPage` |
| 2 | Diabetes e Resistência Insulínica | `/areas-de-atuacao/diabetes` | P2 | Comercial | `endocrinologista diabetes São Paulo` | 1.400–1.800 palavras | `MedicalWebPage` + `MedicalCondition` + `FAQPage` |
| 3 | Síndrome Metabólica e Saúde Cardiovascular Preventiva | `/areas-de-atuacao/sindrome-metabolica` | P3, P1 | Informativa + Comercial | `síndrome metabólica tratamento` | 1.200–1.600 palavras | `MedicalWebPage` + `MedicalCondition` + `FAQPage` |
| 4 | Check-up Metabólico e Longevidade Saudável | `/areas-de-atuacao/check-up-metabolico` | P3 | Transacional | `check-up metabólico São Paulo` | 1.000–1.400 palavras | `MedicalWebPage` + `MedicalProcedure` + `FAQPage` |

### Template estrutural comum a todas as páginas de serviço

```
1. H1 + lide de definição (40–55 palavras → alvo de Featured Snippet)
2. CTA discreto pós-lide
3. H2 "Quando procurar" / Dores do paciente (linguagem do paciente, não jargão)
4. H2 "Como a condição é avaliada" (processo diagnóstico)
5. H2 "Abordagem terapêutica" (processo, nunca promessa)
6. H2 "Diferenciais desta prática clínica" (E-E-A-T contextual)
7. H2 FAQ específico (4–6 perguntas)
8. H2 CTA final + bloco de credencial
9. Links internos: /sobre + páginas de serviço irmãs + artigos do cluster
```

---
---

# PÁGINA 1 — Tratamento Clínico da Obesidade e Acompanhamento Bariátrico

**URL:** `/areas-de-atuacao/obesidade`

## Hierarquia semântica
```html
<h1>Tratamento Clínico da Obesidade em São Paulo</h1>
  <h2>Obesidade é doença crônica — e o tratamento reflete isso</h2>
  <h2>Quando procurar um endocrinologista para tratar a obesidade</h2>
  <h2>Como a obesidade é avaliada na consulta</h2>
    <h3>História clínica e história do peso</h3>
    <h3>Avaliação de causas secundárias e fatores contribuintes</h3>
    <h3>Avaliação de comorbidades metabólicas</h3>
  <h2>Abordagem terapêutica individualizada</h2>
    <h3>Mudança de estilo de vida com suporte clínico</h3>
    <h3>Tratamento medicamentoso, quando indicado</h3>
    <h3>Cuidado compartilhado com equipe multiprofissional</h3>
  <h2>Acompanhamento pré e pós-cirurgia bariátrica</h2>
    <h3>Preparo pré-operatório</h3>
    <h3>Seguimento pós-operatório</h3>
    <h3>Reganho de peso após a cirurgia</h3>
  <h2>Perguntas frequentes sobre o tratamento da obesidade</h2>
  <h2>Agende uma avaliação</h2>
```

## Dores do paciente (base do copy — linguagem real, não clínica)

| Dor declarada | Tradução clínica | Como o copy responde |
|---|---|---|
| *"Já fiz todas as dietas e sempre recupero o peso"* | Reganho ponderal / adaptação metabólica | Explicar que o reganho é fenômeno fisiológico esperado, não falha moral |
| *"Me dizem que é só fechar a boca"* | Estigma do peso | Afirmar explicitamente a obesidade como doença crônica multifatorial |
| *"Ninguém investigou por que engordei"* | Ausência de investigação etiológica | Detalhar o processo diagnóstico da consulta |
| *"Tenho medo de remédio para emagrecer"* | Receio de efeito colateral / dependência | Descrever critério de indicação, riscos e alternativas — sem vender medicamento |
| *"Fiz bariátrica e voltei a engordar"* | Reganho pós-operatório | Seção dedicada, sem culpabilização |
| *"Não sei se meu caso é de cirurgia"* | Dúvida de indicação | Explicar que a indicação é individual e segue critérios técnicos avaliados em consulta |

## COPY — trechos-chave

**H1**
> **Tratamento Clínico da Obesidade em São Paulo**

**Lide (alvo de snippet — 40 a 55 palavras)**
> O tratamento clínico da obesidade investiga as causas do ganho de peso e constrói um plano terapêutico individualizado, que pode envolver mudanças no estilo de vida, tratamento medicamentoso quando indicado e acompanhamento multiprofissional de longo prazo — com metas definidas em conjunto com o paciente.

**H2 — Obesidade é doença crônica — e o tratamento reflete isso**
> A obesidade é reconhecida pela Organização Mundial da Saúde e pelas principais sociedades médicas como uma **doença crônica, multifatorial e recidivante**. Isso significa três coisas na prática:
>
> **Crônica** — não se resolve em um ciclo de tratamento e não tem alta definitiva; exige acompanhamento continuado, como ocorre com hipertensão ou diabetes.
> **Multifatorial** — genética, regulação hormonal do apetite e da saciedade, qualidade do sono, medicamentos em uso, fatores psicológicos, sociais e ambientais participam do quadro.
> **Recidivante** — o reganho de peso após a perda é uma resposta fisiológica documentada do organismo, não um fracasso pessoal.
>
> Compreender isso muda o desenho do tratamento. Não se trata de encontrar a dieta certa, mas de identificar **o que, naquele paciente, mantém o peso elevado** — e agir sobre esses mecanismos com acompanhamento sustentado ao longo do tempo.

**H2 — Quando procurar um endocrinologista para tratar a obesidade**
> A avaliação endocrinológica é indicada quando há:
> - ganho de peso progressivo ou dificuldade persistente de emagrecer, apesar de tentativas consistentes;
> - ciclos repetidos de perda e reganho de peso;
> - obesidade associada a alterações metabólicas — glicemia, colesterol, triglicérides, pressão arterial ou enzimas hepáticas alteradas;
> - suspeita de causa hormonal para o ganho de peso;
> - avaliação pré-operatória para cirurgia bariátrica;
> - reganho de peso após cirurgia bariátrica;
> - obesidade associada a apneia do sono, dor articular, esteatose hepática ou síndrome dos ovários policísticos.

**H2 — Como a obesidade é avaliada na consulta**
> **H3 — História clínica e história do peso**
> A avaliação começa pela reconstrução da trajetória do peso: quando começou o ganho, quais eventos o acompanharam (gestação, mudança de medicação, alteração de rotina, quadro emocional), o que já foi tentado e como o organismo respondeu a cada tentativa.
>
> **H3 — Avaliação de causas secundárias e fatores contribuintes**
> Investiga-se a existência de condições que contribuem para o ganho de peso — entre elas alterações da tireoide, distúrbios do sono, quadros hormonais específicos e o uso de medicamentos com potencial de ganho ponderal (alguns antidepressivos, corticoides, antipsicóticos e outros). Nem todo ganho de peso tem causa secundária, mas essa investigação é parte do método.
>
> **H3 — Avaliação de comorbidades metabólicas**
> Mede-se o impacto atual do peso sobre a saúde: perfil glicêmico e resistência à insulina, perfil lipídico, pressão arterial, função hepática, medidas antropométricas e, quando indicado, avaliação de composição corporal e rastreamento de apneia do sono.

**H2 — Abordagem terapêutica individualizada**
> Não existe tratamento único para a obesidade. O plano é construído a partir do grau de obesidade, das comorbidades presentes, do histórico de tratamentos anteriores, das preferências do paciente e da resposta clínica observada ao longo do seguimento.
>
> **H3 — Mudança de estilo de vida com suporte clínico** — alimentação, atividade física, sono e manejo do estresse permanecem a base de qualquer tratamento. A diferença está no suporte: metas realistas, acompanhamento próximo e ajustes conforme a resposta, em vez de uma prescrição entregue e não revisitada.
>
> **H3 — Tratamento medicamentoso, quando indicado** — existem medicamentos aprovados pela Anvisa para o tratamento da obesidade. A indicação é individual e considera grau de obesidade, comorbidades, contraindicações, interações medicamentosas e perfil de efeitos adversos. Benefícios esperados, riscos e alternativas são discutidos com o paciente antes de qualquer prescrição.
>
> **H3 — Cuidado compartilhado com equipe multiprofissional** — nutrição, educação física, psicologia e outras especialidades médicas são acionadas conforme a necessidade de cada caso.

**H2 — Acompanhamento pré e pós-cirurgia bariátrica**
> A cirurgia bariátrica é uma ferramenta terapêutica com indicação bem definida, estabelecida por critérios técnicos e avaliada individualmente. O papel do endocrinologista existe **antes e depois** do procedimento — e o seguimento pós-operatório é tão determinante para o resultado quanto a cirurgia em si.
>
> **H3 — Preparo pré-operatório** — avaliação e compensação das condições metabólicas, investigação de causas hormonais, revisão de medicamentos, orientação sobre o que esperar do procedimento e sobre as mudanças permanentes que ele exige.
>
> **H3 — Seguimento pós-operatório** — monitoramento nutricional e de deficiências vitamínicas e minerais, ajuste de medicações de doenças crônicas (frequentemente necessário à medida que o quadro metabólico melhora), acompanhamento da curva de peso e do metabolismo ósseo.
>
> **H3 — Reganho de peso após a cirurgia** — o reganho após a bariátrica é uma ocorrência conhecida e **não significa que a cirurgia falhou ou que o paciente falhou**. Exige investigação clínica dirigida: avaliação anatômica e funcional, comportamento alimentar, fatores hormonais, uso de medicamentos e contexto psicológico. A partir dessa investigação, define-se a conduta.

## FAQ específico — Obesidade

**H3 — Obesidade é realmente uma doença?**
> Sim. A obesidade é classificada como doença crônica pela Organização Mundial da Saúde e reconhecida como tal pelas principais sociedades médicas, incluindo a ABESO. Ela tem causas biológicas identificáveis, repercussões clínicas mensuráveis e tratamento médico específico.

**H3 — Por que sempre recupero o peso perdido?**
> O reganho de peso é uma resposta fisiológica do organismo à perda ponderal: ocorrem adaptações hormonais que aumentam a fome, reduzem a saciedade e diminuem o gasto energético. Trata-se de um mecanismo biológico documentado — não de falta de disciplina.
>
> É justamente por isso que o tratamento da obesidade precisa ser contínuo. A fase de manutenção do peso exige tanto acompanhamento quanto a fase de perda.

**H3 — Todo paciente com obesidade precisa de medicamento?**
> Não. O tratamento medicamentoso é uma entre várias ferramentas e sua indicação é individual, considerando grau de obesidade, comorbidades presentes, histórico de tratamentos e resposta às medidas iniciais. Muitos pacientes são tratados sem medicação.

**H3 — Quando a cirurgia bariátrica é indicada?**
> A indicação da cirurgia bariátrica segue critérios técnicos definidos em resoluções do Conselho Federal de Medicina e nas diretrizes das sociedades médicas, que consideram o índice de massa corporal, a presença de doenças associadas e a resposta ao tratamento clínico prévio. A avaliação é sempre individual e envolve equipe multiprofissional.
> *(Validar redação e critérios vigentes com o médico antes da publicação.)*

**H3 — Preciso continuar o acompanhamento depois da cirurgia bariátrica?**
> Sim, por tempo indeterminado. O seguimento pós-operatório monitora deficiências nutricionais, ajusta medicações de doenças crônicas, acompanha a evolução do peso e permite intervir precocemente em caso de reganho. É parte integrante do tratamento, não uma etapa opcional.

**H3 — Quanto tempo leva o tratamento?**
> A obesidade é uma doença crônica e o acompanhamento é contínuo. A frequência das consultas varia conforme a fase do tratamento e a resposta clínica de cada paciente, sendo definida individualmente ao longo do seguimento.
> ⚠️ *Nunca prometer prazo, velocidade ou quantidade de perda de peso.*

## CTA da página
> **Agendar avaliação para tratamento da obesidade** — Fale com a equipe da Clínica Daniel Lerario pelo WhatsApp.
> Bloco de credencial ao lado do CTA: *"Dr. Daniel Lerario — fundador do Ambulatório de Obesidade da EPM/Hospital São Paulo e coordenador do Curso Anual de Atualização em Obesidade do Hospital Israelita Albert Einstein."*

## Cluster editorial de apoio (artigos que linkam para esta página)
1. Por que o corpo resiste à perda de peso: a fisiologia do reganho
2. Reganho de peso após a cirurgia bariátrica: causas e o que investigar
3. Medicamentos para obesidade: como se define a indicação
4. IMC: o que mede, o que não mede e por que sozinho não basta
5. Obesidade e apneia do sono: uma relação de mão dupla
6. Deficiências nutricionais após a bariátrica: o que monitorar

---
---

# PÁGINA 2 — Diabetes e Resistência Insulínica

**URL:** `/areas-de-atuacao/diabetes`

## Hierarquia semântica
```html
<h1>Tratamento de Diabetes e Resistência à Insulina em São Paulo</h1>
  <h2>Do pré-diabetes ao diabetes estabelecido</h2>
    <h3>Resistência à insulina</h3>
    <h3>Pré-diabetes</h3>
    <h3>Diabetes tipo 2</h3>
    <h3>Diabetes tipo 1 e outras formas</h3>
  <h2>Sinais que indicam avaliação</h2>
  <h2>Como o diagnóstico é feito</h2>
  <h2>Abordagem terapêutica</h2>
    <h3>Metas individualizadas de controle glicêmico</h3>
    <h3>Tratamento medicamentoso</h3>
    <h3>Prevenção de complicações crônicas</h3>
    <h3>Educação em diabetes</h3>
  <h2>Diferenciais desta prática clínica</h2>
  <h2>Perguntas frequentes sobre diabetes</h2>
  <h2>Agende uma avaliação</h2>
```

## Dores do paciente

| Dor declarada | Tradução clínica | Resposta no copy |
|---|---|---|
| *"Recebi o diagnóstico e fiquei perdido"* | Ansiedade pós-diagnóstico | Tom acolhedor; explicar que diabetes é condição manejável |
| *"Tenho medo de precisar de insulina"* | Estigma da insulinoterapia | Desmistificar: insulina é tratamento, não punição nem sinal de fracasso |
| *"Meu exame deu pré-diabetes — e agora?"* | Janela de intervenção precoce | Enfatizar que é a fase de maior eficácia da intervenção |
| *"Estou com insulina alta mas glicose normal"* | Resistência insulínica compensada | Explicar o mecanismo em linguagem simples |
| *"Não quero ficar cego / perder o rim / amputar"* | Medo de complicações crônicas | Explicar que o controle metabólico reduz risco — sem garantir desfecho |
| *"Cada médico me fala uma coisa"* | Informação contraditória | Ancorar em diretrizes SBD e sociedades internacionais |

## COPY — trechos-chave

**H1**
> **Tratamento de Diabetes e Resistência à Insulina em São Paulo**

**Lide (alvo de snippet)**
> O tratamento do diabetes tem como objetivo o controle glicêmico sustentável e a prevenção de complicações crônicas. A conduta é individualizada conforme o tipo de diabetes, o tempo de doença, as comorbidades presentes e o contexto de vida de cada paciente — e inclui o cuidado do pré-diabetes e da resistência à insulina.

**H2 — Do pré-diabetes ao diabetes estabelecido**
> **H3 — Resistência à insulina** — o organismo produz insulina, mas as células respondem menos a ela. O pâncreas compensa produzindo mais. Nessa fase, a glicemia ainda pode estar normal, embora o processo já esteja em curso — e é frequentemente aqui que a intervenção tem maior impacto.
>
> **H3 — Pré-diabetes** — a glicemia já está acima do normal, mas ainda abaixo do limiar diagnóstico de diabetes. É uma condição de alto valor clínico: a intervenção nesta fase pode reduzir de forma significativa a progressão para o diabetes tipo 2.
>
> **H3 — Diabetes tipo 2** — corresponde à maioria dos casos. Envolve resistência à insulina associada à redução progressiva da produção pancreática. Está frequentemente relacionado a obesidade, sedentarismo, histórico familiar e outros componentes da síndrome metabólica.
>
> **H3 — Diabetes tipo 1 e outras formas** — o diabetes tipo 1 decorre da destruição autoimune das células produtoras de insulina e exige insulinoterapia desde o diagnóstico. Existem ainda formas específicas, como o diabetes gestacional e formas monogênicas, com abordagem própria.

**H2 — Sinais que indicam avaliação**
> - sede excessiva, aumento da frequência urinária, fome aumentada;
> - perda de peso sem causa aparente;
> - cansaço persistente, visão embaçada, cicatrização lenta, infecções de repetição;
> - manchas escuras e aveludadas no pescoço, axilas ou virilhas (*acanthosis nigricans*), sinal frequentemente associado à resistência à insulina;
> - exames alterados de glicemia de jejum, hemoglobina glicada ou insulina;
> - histórico familiar de diabetes, obesidade abdominal, hipertensão, síndrome dos ovários policísticos ou diabetes gestacional prévio.
>
> Uma observação relevante: **o diabetes tipo 2 pode permanecer assintomático por anos**. Por isso o rastreamento periódico é indicado mesmo na ausência de sintomas, sobretudo em quem tem fatores de risco.

**H2 — Como o diagnóstico é feito**
> O diagnóstico é laboratorial e apoia-se principalmente em glicemia de jejum, hemoglobina glicada (HbA1c) e, quando indicado, teste oral de tolerância à glicose. Os valores de referência que definem normalidade, pré-diabetes e diabetes seguem as diretrizes vigentes da Sociedade Brasileira de Diabetes.
>
> A avaliação vai além do diagnóstico: inclui a investigação de complicações já instaladas e o mapeamento do risco cardiovascular global — porque o cuidado do diabetes é, também, cuidado do coração, dos rins, dos olhos e dos nervos.
> *(Inserir tabela de valores de referência somente após validação médica contra a diretriz SBD vigente. Registrar a data da revisão na página.)*

**H2 — Abordagem terapêutica**
> **H3 — Metas individualizadas de controle glicêmico** — não existe meta única. Ela é definida considerando idade, tempo de doença, presença de complicações, risco de hipoglicemia e contexto de vida do paciente.
>
> **H3 — Tratamento medicamentoso** — as opções terapêuticas para o diabetes tipo 2 evoluíram substancialmente, e algumas classes oferecem benefícios que vão além do controle glicêmico, com impacto cardiovascular e renal documentado. A escolha considera perfil clínico, comorbidades, função renal, risco de hipoglicemia e tolerabilidade.
>
> **H3 — Prevenção de complicações crônicas** — rastreamento periódico de retinopatia, nefropatia e neuropatia, controle da pressão arterial e do perfil lipídico, e avaliação do risco cardiovascular integram o plano de acompanhamento.
>
> **H3 — Educação em diabetes** — compreender a doença é parte do tratamento: saber interpretar a glicemia, reconhecer hipoglicemia, entender a ação de cada medicamento e adaptar o manejo às situações do cotidiano.

## FAQ específico — Diabetes

**H3 — Pré-diabetes pode ser revertido?**
> O pré-diabetes é uma condição potencialmente reversível e representa a janela de maior eficácia da intervenção. Mudanças estruturadas no estilo de vida — e, em casos selecionados, tratamento medicamentoso — podem normalizar a glicemia e reduzir de forma significativa a progressão para o diabetes tipo 2.
>
> O acompanhamento médico regular é necessário mesmo após a normalização dos exames, já que a predisposição permanece.

**H3 — Qual a diferença entre diabetes tipo 1 e tipo 2?**
> No diabetes tipo 1, o sistema imunológico destrói as células do pâncreas que produzem insulina, e o tratamento com insulina é necessário desde o diagnóstico. No diabetes tipo 2, o organismo produz insulina, mas as células respondem menos a ela, e a produção diminui progressivamente ao longo do tempo.
>
> O tipo 1 costuma manifestar-se na infância, adolescência ou início da vida adulta, com sintomas de instalação rápida. O tipo 2 é mais frequente a partir da vida adulta, tem instalação lenta e pode permanecer assintomático por anos.

**H3 — Diabetes tem cura?**
> O diabetes é uma condição crônica e não se fala em cura. Em situações específicas de diabetes tipo 2 — especialmente com perda de peso expressiva, incluindo após cirurgia bariátrica — pode ocorrer **remissão**: a glicemia normaliza-se sem necessidade de medicação.
>
> Remissão não é cura. O acompanhamento médico permanece necessário, pois a condição pode retornar. A avaliação dessa possibilidade é sempre individual.
> ⚠️ *Esta resposta é sensível do ponto de vista ético. Manter a distinção entre remissão e cura em qualquer reescrita.*

**H3 — Usar insulina significa que o caso é grave?**
> Não. A insulina é um tratamento eficaz e, em muitas situações, a opção mais adequada — inclusive de forma temporária, como em internações, cirurgias ou períodos de descompensação. No diabetes tipo 2, a necessidade de insulina reflete a evolução natural da doença, e não falha do paciente ou do tratamento.

**H3 — O que é hemoglobina glicada?**
> A hemoglobina glicada (HbA1c) é um exame de sangue que estima a média da glicemia dos últimos dois a três meses. Diferentemente da glicemia de jejum, que mostra um instante isolado, ela oferece uma visão do controle glicêmico ao longo do tempo — por isso é um dos principais parâmetros de acompanhamento do diabetes.

**H3 — Quem tem resistência à insulina vai desenvolver diabetes?**
> Não necessariamente. A resistência à insulina aumenta o risco, mas a progressão para o diabetes não é inevitável. Identificá-la precocemente e intervir sobre os fatores associados — peso, composição corporal, atividade física, qualidade do sono e alimentação — pode alterar essa trajetória.

## CTA da página
> **Agendar avaliação para diabetes ou resistência à insulina**
> Bloco de credencial: *"Dr. Daniel Lerario — Doutor em Endocrinologia pela UNIFESP, membro da Sociedade Brasileira de Diabetes, com programas de atualização no Joslin Diabetes Center (Harvard University), Steno Diabetes Center e International Diabetes Center."*

## Cluster editorial de apoio
1. Hemoglobina glicada: o que o exame mostra e o que não mostra
2. Pré-diabetes: a fase em que a intervenção tem mais efeito
3. Acanthosis nigricans: o que as manchas escuras no pescoço indicam
4. Diabetes e coração: por que o cuidado é o mesmo
5. Hipoglicemia: como reconhecer e como agir
6. Diabetes gestacional: o que muda depois do parto

---
---

# PÁGINA 3 — Síndrome Metabólica e Saúde Cardiovascular Preventiva

**URL:** `/areas-de-atuacao/sindrome-metabolica`

## Hierarquia semântica
```html
<h1>Síndrome Metabólica: Diagnóstico e Tratamento em São Paulo</h1>
  <h2>O que é síndrome metabólica</h2>
  <h2>Critérios diagnósticos</h2>
  <h2>Por que a síndrome metabólica importa: o risco cardiovascular</h2>
  <h2>Sinais e condições frequentemente associadas</h2>
  <h2>Como a avaliação é conduzida</h2>
  <h2>Abordagem terapêutica</h2>
  <h2>Perguntas frequentes sobre síndrome metabólica</h2>
  <h2>Agende uma avaliação</h2>
```

## Dores do paciente

| Dor declarada | Tradução clínica | Resposta no copy |
|---|---|---|
| *"Meus exames vieram todos 'um pouquinho' alterados"* | Alterações subclínicas múltiplas | Explicar que o conjunto vale mais que cada valor isolado |
| *"Não sinto nada, preciso me preocupar?"* | Condição assintomática | Enfatizar que a ausência de sintoma não significa ausência de risco |
| *"Tenho barriga mas não sou obeso"* | Adiposidade visceral com IMC normal | Explicar gordura visceral e o valor da circunferência abdominal |
| *"Cada médico trata uma parte"* | Cuidado fragmentado | Posicionar a avaliação integrada como diferencial |
| *"Descobri gordura no fígado"* | Esteatose hepática metabólica | Explicar o vínculo com a resistência insulínica |

## COPY — trechos-chave

**H1**
> **Síndrome Metabólica: Diagnóstico e Tratamento em São Paulo**

**Lide (alvo de snippet)**
> A síndrome metabólica é a presença simultânea de um conjunto de alterações — gordura abdominal aumentada, alteração da glicemia, triglicérides elevados, HDL reduzido e pressão arterial elevada — que, combinadas, elevam de forma significativa o risco de diabetes tipo 2 e de doença cardiovascular.

**H2 — O que é síndrome metabólica**
> Síndrome metabólica não é uma doença isolada: é um **agrupamento de alterações** que costumam surgir juntas porque compartilham um mecanismo comum — a resistência à insulina associada ao acúmulo de gordura visceral, aquela que se deposita entre os órgãos abdominais.
>
> Cada uma dessas alterações, isoladamente, pode parecer discreta: uma glicemia levemente acima do normal, um triglicéride um pouco alto, uma pressão no limite. É a **combinação** que caracteriza a síndrome — e o risco do conjunto é maior do que a soma das partes.
>
> A gordura visceral não é apenas reserva energética: é um tecido metabolicamente ativo, que produz substâncias inflamatórias e interfere na ação da insulina, na pressão arterial e no metabolismo das gorduras. É por isso que **a circunferência abdominal informa mais sobre risco metabólico do que o peso isolado na balança**.

**H2 — Critérios diagnósticos**
> O diagnóstico é estabelecido pela presença de um número mínimo de alterações dentro de um conjunto definido, que envolve:
> - **circunferência abdominal** aumentada;
> - **triglicérides** elevados;
> - **HDL-colesterol** reduzido;
> - **pressão arterial** elevada;
> - **glicemia de jejum** alterada.
>
> Os valores de corte variam conforme o critério adotado — existem diferentes conjuntos de critérios internacionais, e os pontos de corte de circunferência abdominal diferem por sexo e por população. Por isso o diagnóstico é feito em consulta, com o critério apropriado ao caso, e não pela leitura isolada de um exame.
> *(Inserir tabela de critérios e valores somente após definição, com o médico, de qual conjunto de critérios será adotado como referência editorial no site — e registrar essa escolha na página.)*

**H2 — Por que a síndrome metabólica importa: o risco cardiovascular**
> A síndrome metabólica é, essencialmente, **um marcador de risco futuro**. Ela indica que processos que levam ao diabetes tipo 2 e à doença cardiovascular já estão em curso — geralmente anos antes de qualquer sintoma.
>
> Esse é também o seu principal valor clínico: identificá-la é identificar uma **janela de intervenção**. Trata-se de uma das situações em que a medicina preventiva tem impacto mais demonstrável, porque as alterações que a compõem são, em grande parte, modificáveis.

**H2 — Sinais e condições frequentemente associadas**
> - aumento da circunferência abdominal, mesmo sem obesidade evidente;
> - esteatose hepática (gordura no fígado);
> - síndrome dos ovários policísticos;
> - apneia obstrutiva do sono;
> - hiperuricemia e gota;
> - *acanthosis nigricans* (manchas escuras em pescoço, axilas e virilhas);
> - histórico familiar de diabetes ou de doença cardiovascular precoce.

**H2 — Como a avaliação é conduzida**
> A avaliação integra medidas antropométricas (peso, altura, circunferência abdominal), aferição da pressão arterial, avaliação laboratorial do perfil glicêmico, lipídico, hepático e renal, estimativa da resistência à insulina e, conforme o caso, exames de imagem e estratificação de risco cardiovascular. A história clínica e familiar orienta a extensão da investigação.

**H2 — Abordagem terapêutica**
> O tratamento atua sobre o mecanismo comum e sobre cada componente alterado:
> - **redução da gordura visceral** — o alvo com maior impacto sobre todos os componentes simultaneamente;
> - **atividade física estruturada** — melhora a sensibilidade à insulina de forma independente da perda de peso;
> - **reorganização alimentar** individualizada;
> - **tratamento específico** de pressão arterial, dislipidemia e glicemia quando indicado;
> - **manejo do sono e do estresse**, frequentemente subestimados no controle metabólico;
> - **acompanhamento periódico** com reavaliação dos parâmetros e da estratificação de risco.

## FAQ específico — Síndrome Metabólica

**H3 — O que é síndrome metabólica?**
> Síndrome metabólica é a presença simultânea de alterações que aumentam o risco cardiovascular e de diabetes tipo 2: gordura abdominal aumentada, triglicérides elevados, HDL-colesterol reduzido, pressão arterial elevada e glicemia de jejum alterada. O diagnóstico exige a presença de um número mínimo desses componentes, conforme o critério adotado.

**H3 — Síndrome metabólica tem cura?**
> A síndrome metabólica é um conjunto de alterações potencialmente reversíveis. Com tratamento adequado, é possível normalizar os componentes alterados e deixar de preencher os critérios diagnósticos. Ainda assim, o acompanhamento permanece necessário, porque a predisposição persiste e as alterações podem retornar.

**H3 — É possível ter síndrome metabólica sem estar acima do peso?**
> Sim. O que mais importa não é o peso total, mas **onde a gordura está distribuída**. Pessoas com índice de massa corporal dentro da faixa de normalidade podem ter acúmulo significativo de gordura visceral e apresentar alterações metabólicas — daí a importância da circunferência abdominal e da avaliação laboratorial na consulta.

**H3 — Qual a relação entre síndrome metabólica e gordura no fígado?**
> A esteatose hepática — acúmulo de gordura no fígado — está estreitamente associada à resistência à insulina e é uma das manifestações mais frequentes da síndrome metabólica. Sua identificação em um exame de imagem é motivo para avaliação metabólica completa, mesmo na ausência de sintomas.

**H3 — Síndrome metabólica causa sintomas?**
> Na maioria dos casos, não. Ela costuma ser identificada em exames de rotina ou por meio da medida da circunferência abdominal. A ausência de sintomas é justamente o que a torna relevante: o risco cardiovascular se acumula silenciosamente durante anos.

## CTA da página
> **Agendar avaliação metabólica e cardiovascular**
> Link cruzado: *"A síndrome metabólica frequentemente se sobrepõe à obesidade e ao pré-diabetes. Conheça também o [tratamento clínico da obesidade](/areas-de-atuacao/obesidade) e o [cuidado do diabetes e da resistência à insulina](/areas-de-atuacao/diabetes)."*

## Cluster editorial de apoio
1. Circunferência abdominal: como medir corretamente e por que importa
2. Gordura visceral: por que ela é diferente da gordura subcutânea
3. Esteatose hepática: o que significa "gordura no fígado" no laudo
4. Triglicérides altos: causas e o que investigar
5. Colesterol HDL baixo: o que fazer

---
---

# PÁGINA 4 — Check-up Metabólico e Longevidade Saudável

**URL:** `/areas-de-atuacao/check-up-metabolico`

## Hierarquia semântica
```html
<h1>Check-up Metabólico e Avaliação Preventiva em São Paulo</h1>
  <h2>O que é um check-up metabólico</h2>
  <h2>Para quem é indicado</h2>
  <h2>Como a avaliação é estruturada</h2>
    <h3>Consulta clínica e história detalhada</h3>
    <h3>Avaliação física e antropométrica</h3>
    <h3>Exames laboratoriais dirigidos</h3>
    <h3>Devolutiva e plano de acompanhamento</h3>
  <h2>O que o check-up metabólico não é</h2>
  <h2>Longevidade saudável: prevenção com base em evidência</h2>
  <h2>Perguntas frequentes sobre o check-up metabólico</h2>
  <h2>Agende sua avaliação</h2>
```

## Dores do paciente

| Dor declarada | Tradução clínica | Resposta no copy |
|---|---|---|
| *"Faço exames todo ano mas ninguém explica"* | Ausência de devolutiva clínica | Posicionar a interpretação médica como o núcleo do serviço |
| *"Quero prevenir, não só tratar"* | Orientação preventiva | Alinhar linguagem à medicina preventiva |
| *"Tenho histórico familiar e me preocupo"* | Risco familiar percebido | Explicar estratificação de risco individual |
| *"Vejo muita coisa sobre longevidade e não sei o que é sério"* | Ruído informacional do mercado *wellness* | Diferenciar prática baseada em evidência de oferta comercial |
| *"Não tenho tempo para uma maratona de exames"* | Restrição de agenda executiva | Enfatizar avaliação dirigida, não bateria genérica |

## COPY — trechos-chave

**H1**
> **Check-up Metabólico e Avaliação Preventiva em São Paulo**

**Lide (alvo de snippet)**
> O check-up metabólico é uma avaliação médica estruturada que investiga o funcionamento do metabolismo e estima o risco de desenvolver diabetes, obesidade e doença cardiovascular. Reúne consulta clínica detalhada, exame físico, medidas antropométricas e exames laboratoriais dirigidos ao perfil de risco de cada pessoa.

**H2 — O que é um check-up metabólico**
> Um check-up metabólico não é uma lista padronizada de exames. É uma **avaliação médica dirigida**: parte da história clínica e familiar, do exame físico e dos fatores de risco individuais para definir o que precisa ser investigado — e, sobretudo, para interpretar o que os resultados significam naquele contexto específico.
>
> A diferença entre receber uma pilha de exames e receber uma avaliação está inteiramente nessa interpretação. Um valor no limite superior da normalidade pode ser irrelevante em uma pessoa e um sinal de alerta em outra, dependendo da idade, da história familiar, da composição corporal e do conjunto dos demais resultados.

**H2 — Para quem é indicado**
> - pessoas com histórico familiar de diabetes, obesidade ou doença cardiovascular precoce;
> - quem tem aumento da circunferência abdominal, ainda que sem obesidade;
> - quem já recebeu resultado alterado em exame de rotina — glicemia, colesterol, triglicérides, enzimas hepáticas ou ácido úrico;
> - profissionais com rotina intensa, sono irregular e alta carga de estresse;
> - pessoas assintomáticas que desejam mapear o próprio risco metabólico de forma estruturada;
> - quem busca orientação preventiva com base em evidência científica, e não em protocolos comerciais padronizados.

**H2 — Como a avaliação é estruturada**
> **H3 — Consulta clínica e história detalhada** — antecedentes pessoais e familiares, história do peso ao longo da vida, padrão alimentar, atividade física, qualidade e duração do sono, uso de medicamentos e suplementos, consumo de álcool e nível de estresse.
>
> **H3 — Avaliação física e antropométrica** — peso, altura, índice de massa corporal, circunferência abdominal, pressão arterial e, conforme a indicação, avaliação de composição corporal.
>
> **H3 — Exames laboratoriais dirigidos** — perfil glicêmico e avaliação de resistência à insulina, perfil lipídico, função hepática, função renal, função tireoidiana, marcadores inflamatórios, ácido úrico e avaliação hormonal, conforme a indicação clínica de cada caso. **A seleção dos exames é individual** — não há bateria padrão aplicada a todos.
>
> **H3 — Devolutiva e plano de acompanhamento** — consulta de retorno dedicada à interpretação integrada dos resultados, à explicação do que cada achado significa e à construção de um plano de acompanhamento com intervalos definidos de reavaliação.

**H2 — O que o check-up metabólico não é**
> - **Não é uma bateria genérica de exames.** Solicitar exames sem indicação clínica gera achados irrelevantes, investigações desnecessárias e ansiedade evitável.
> - **Não é rastreamento oncológico.** Esse rastreamento tem indicações próprias, definidas por idade e fatores de risco, e é conduzido nas especialidades correspondentes.
> - **Não é um pacote de suplementos ou de terapias hormonais.** Qualquer prescrição decorre de indicação clínica individual, com base em evidência.
> - **Não substitui o acompanhamento médico regular.** É um ponto de partida estruturado, não um evento isolado.

**H2 — Longevidade saudável: prevenção com base em evidência**
> "Longevidade" tornou-se um termo comercialmente disputado, frequentemente associado a intervenções sem respaldo científico consistente. A abordagem aqui é outra: **o que sustenta a saúde metabólica ao longo do tempo são fatores bem estabelecidos pela literatura médica** — controle do peso e da gordura visceral, sensibilidade à insulina preservada, pressão arterial e perfil lipídico adequados, atividade física regular, sono de qualidade e ausência de tabagismo.
>
> Não há atalho. Há método, acompanhamento e ajuste ao longo do tempo — que é, precisamente, o que a medicina preventiva bem conduzida oferece.

## FAQ específico — Check-up Metabólico

**H3 — O que inclui um check-up metabólico?**
> Um check-up metabólico inclui consulta clínica detalhada, exame físico com medidas antropométricas e aferição da pressão arterial, exames laboratoriais dirigidos ao perfil de risco individual e uma consulta de devolutiva para interpretação integrada dos resultados e definição do plano de acompanhamento.
>
> Os exames solicitados variam de pessoa para pessoa: são definidos a partir da história clínica, dos antecedentes familiares e dos fatores de risco identificados na consulta.

**H3 — Com que frequência devo fazer um check-up metabólico?**
> O intervalo é individual e depende da idade, dos fatores de risco presentes, dos resultados da avaliação anterior e da existência de condições já diagnosticadas. Pessoas sem alterações e sem fatores de risco relevantes podem ter intervalos mais longos; quem apresenta alterações metabólicas ou histórico familiar significativo costuma necessitar de reavaliações mais frequentes. A definição é feita em consulta.

**H3 — Preciso estar em jejum?**
> A necessidade de jejum depende dos exames solicitados. As orientações de preparo — jejum, suspensão temporária de medicamentos, restrições alimentares ou de atividade física antes da coleta — são fornecidas pela equipe da clínica após a definição dos exames.

**H3 — Qual a diferença entre um check-up metabólico e um check-up geral?**
> O check-up geral costuma abranger múltiplos sistemas de forma ampla. O check-up metabólico aprofunda-se especificamente no funcionamento do metabolismo: regulação da glicose, sensibilidade à insulina, perfil lipídico, composição corporal, função hepática, função tireoidiana e o risco cardiovascular associado a esse conjunto.
>
> As abordagens são complementares, não excludentes.

**H3 — Faz sentido fazer um check-up metabólico sem sintomas?**
> Sim — e é justamente essa a sua principal indicação. As alterações metabólicas evoluem de forma silenciosa por anos antes de produzir sintomas. Identificá-las nessa fase amplia significativamente as opções de intervenção e é onde a prevenção tem maior efeito.

## CTA da página
> **Agendar check-up metabólico**
> Bloco de credencial: *"Dr. Daniel Lerario foi Médico Responsável pelo Check-up Executivo do Hospital Israelita Albert Einstein — unidade Jardins (2001–2006)."*

## Cluster editorial de apoio
1. Quais exames avaliam o metabolismo — e o que cada um mostra
2. Exames de rotina: quando um resultado "no limite" merece atenção
3. Sono e metabolismo: o que a privação de sono provoca
4. Composição corporal: por que a balança não conta a história toda
5. Risco cardiovascular: como é estimado na prática clínica

---

## Padrões Transversais das 4 Páginas

| Elemento | Padrão obrigatório |
|---|---|
| **CTA** | Mínimo 3 por página: pós-lide, meio (após "Abordagem terapêutica") e final |
| **Prova de credencial** | Bloco de credencial contextual junto ao CTA final, específico da área da página |
| **Links internos** | ≥ 1 para `/sobre`, ≥ 2 para páginas de serviço irmãs, ≥ 2 para artigos do cluster |
| **Data de revisão** | *"Conteúdo revisado por Dr. Daniel Lerario — `[CRM]` · `[RQE]` — em `[DATA]`"* ao final |
| **Disclaimer** | Aviso médico padrão antes do rodapé |
| **Linguagem** | Termo técnico sempre seguido de explicação em linguagem comum na primeira ocorrência |
| **Proibições** | Sem prazo de resultado, sem quantidade de perda de peso, sem "cura", sem comparação com outros profissionais, sem preço |
