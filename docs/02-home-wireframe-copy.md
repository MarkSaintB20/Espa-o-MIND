# Documento 02 — Home: Wireframe, Hierarquia Semântica e Copy Completo
## ETAPA 2 do briefing

> **Como ler este documento:** cada seção traz (a) a função estratégica, (b) a estrutura visual, (c) a hierarquia semântica de cabeçalhos e (d) o **copy pronto para produção**. Textos entre `[colchetes]` são placeholders de dado ainda não fornecido.

---

## Mapa de Seções da Home

| # | Seção | Função no funil | Tag semântica |
|---|---|---|---|
| 01 | Hero | Captura + proposta de valor + CTA primário | `<h1>` |
| 02 | Barra de Credenciais | Prova de autoridade instantânea | `<h2>` (visualmente oculto) |
| 03 | Pilares de Atuação | Roteamento por dor do paciente | `<h2>` + 4× `<h3>` |
| 04 | Bio / Autoridade Resumida | Humanização + E-E-A-T | `<h2>` |
| 05 | Diferenciais do Atendimento | Quebra de objeção | `<h2>` + 4× `<h3>` |
| 06 | Faixa de Reforço Institucional | Prova social não-mercantil | `<h2>` |
| 07 | Educação ao Paciente (últimos artigos) | Retenção + topical authority | `<h2>` |
| 08 | FAQ Estratégico | Featured Snippet + PAA | `<h2>` + 5× `<h3>` |
| 09 | CTA Final + Localização | Conversão | `<h2>` |
| 10 | Rodapé | Confiabilidade + NAP + compliance | `<footer>` |

> ⚠️ **Regra semântica:** apenas **um `<h1>` por página**. Todos os títulos de seção da Home são `<h2>`; subitens de card são `<h3>`. Nunca pular níveis (H2 → H4).

---

## SEÇÃO 01 — HERO

**Função:** responder em menos de 5 segundos a três perguntas — *quem é, o que trata, por que confiar* — e oferecer o caminho de contato.

**Estrutura visual:**
```
┌──────────────────────────────────────────────────────────────┐
│  [Logo]        Sobre · Áreas de Atuação ▾ · A Consulta ·     │
│                Artigos · Contato        [ Agendar Consulta ] │
├──────────────────────────────────────────────────────────────┤
│                                        │                     │
│  H1                                    │                     │
│  Sub-headline de autoridade            │   [Retrato          │
│  ─────────────────────────             │    profissional     │
│  ✓ selo 1  ✓ selo 2  ✓ selo 3          │    do Dr. Daniel    │
│                                        │    Lerario]         │
│  [ CTA PRIMÁRIO ]  [ CTA secundário ]  │                     │
│                                        │                     │
│  CRM / RQE em texto discreto           │                     │
└──────────────────────────────────────────────────────────────┘
```

### Hierarquia semântica
```html
<h1>Endocrinologista em São Paulo especializado em Obesidade,
    Diabetes e Síndrome Metabólica</h1>
```

### COPY

**H1**
> **Endocrinologista em São Paulo especializado em Obesidade, Diabetes e Síndrome Metabólica**

**Sub-headline (proposta única de valor + autoridade)**
> Há mais de 30 anos, o **Dr. Daniel Lerario** dedica-se ao estudo e ao tratamento das doenças do metabolismo. Mestre e Doutor em Endocrinologia pela Escola Paulista de Medicina (UNIFESP) e coordenador do Curso Anual de Atualização em Obesidade do Hospital Israelita Albert Einstein, ele une rigor científico e escuta individualizada em cada consulta.

**Micro-selos abaixo da sub-headline (3 itens, ícone + texto curto)**
- ✓ Mestre e Doutor pela UNIFESP
- ✓ Coordenador de curso no Hospital Israelita Albert Einstein
- ✓ Títulos de especialista SBEM e SBCM

**CTA primário (botão preenchido)**
> **Agendar consulta pelo WhatsApp**
> `aria-label`: "Falar com o concierge da Clínica Daniel Lerario pelo WhatsApp para agendar consulta"

**CTA secundário (botão outline)**
> **Conhecer a trajetória do Dr. Daniel** → `/sobre`

**Linha de identificação profissional (obrigatória, discreta, sempre visível)**
> Dr. Daniel Lerario — `[CRM-SP: 00000]` · `[RQE Endocrinologia e Metabologia: 00000]`

**`alt` da imagem do hero**
> `Dr. Daniel Lerario, médico endocrinologista e metabologista em São Paulo`

> 💡 **Nota de CRO:** o CTA primário deve permanecer fixo (*sticky*) no rodapé em viewport mobile. Em telas abaixo de 768 px, a imagem do hero vem **depois** do H1 para não empurrar a headline abaixo da dobra.

---

## SEÇÃO 02 — BLOCO DE CREDENCIAIS RÁPIDAS

**Função:** transferir autoridade institucional em varredura visual, sem exigir leitura.

**Estrutura visual:** faixa horizontal de largura total, fundo neutro contrastante, 6 a 8 blocos de texto em grade responsiva (3 colunas no desktop, 2 no mobile).

### Hierarquia semântica
```html
<h2 class="sr-only">Formação, titulação e vínculos institucionais</h2>
```
> O H2 é visualmente oculto (`sr-only`) para preservar acessibilidade e semântica sem poluir o design.

### COPY — 6 blocos

| Bloco | Título curto | Linha de apoio |
|---|---|---|
| 1 | **UNIFESP – Escola Paulista de Medicina** | Mestrado (1999) e Doutorado (2000) em Endocrinologia |
| 2 | **Hospital Israelita Albert Einstein** | Coordenador do Curso Anual de Atualização em Obesidade |
| 3 | **Faculdade de Medicina do ABC** | Graduação (1993) e docência em Endocrinologia (2000–2003) |
| 4 | **Joslin Diabetes Center · Harvard University** | Vivência observacional em diabetes e metabolismo |
| 5 | **Mayo Clinic · Johns Hopkins Medicine** | Programas de atualização em centros de referência |
| 6 | **SBEM · SBD · ABESO** | Títulos de especialista e associações científicas |

> ⚠️ **Compliance obrigatório nesta seção.**
> **(a)** Usar **texto**, não logotipos institucionais — logotipos podem sugerir chancela ou patrocínio inexistente e dependem de autorização de uso de marca.
> **(b)** Os blocos 4 e 5 descrevem **vivência observacional / mini-fellowship**, jamais "formação" ou "residência". A linha de apoio já está redigida para isso e não deve ser encurtada para "Harvard" ou "Mayo Clinic" isolados.
> **(c)** Incluir logo abaixo da faixa, em corpo reduzido: *"Vínculos institucionais e períodos detalhados na página Sobre."* com link para `/sobre`.

---

## SEÇÃO 03 — PILARES DE ATUAÇÃO

**Função:** rotear cada persona para a página de serviço correspondente, usando a **dor** como porta de entrada — não o jargão médico.

**Estrutura visual:** grade de 4 cards (2×2 no desktop, 1 coluna no mobile). Cada card: ícone, `<h3>`, parágrafo de 2 linhas, link.

### Hierarquia semântica
```html
<h2>Áreas de atuação clínica</h2>
  <h3>Obesidade e acompanhamento bariátrico</h3>
  <h3>Diabetes e resistência à insulina</h3>
  <h3>Síndrome metabólica e risco cardiovascular</h3>
  <h3>Check-up metabólico e longevidade saudável</h3>
```

### COPY

**H2**
> **Áreas de atuação clínica**

**Intro (1 parágrafo, opcional em mobile)**
> O metabolismo raramente adoece isoladamente. Peso, glicemia, pressão, colesterol e função hormonal fazem parte de um mesmo sistema — e é assim que são avaliados nesta prática clínica.

---

**Card 1**
**H3:** Obesidade e acompanhamento bariátrico
> A obesidade é uma doença crônica, multifatorial e recidivante — não uma questão de força de vontade. O tratamento envolve investigação das causas, plano terapêutico individualizado e acompanhamento de longo prazo, incluindo o preparo e o seguimento clínico de pacientes submetidos à cirurgia bariátrica.
> **Link:** Conhecer o tratamento clínico da obesidade → `/areas-de-atuacao/obesidade`

**Card 2**
**H3:** Diabetes e resistência à insulina
> Do pré-diabetes ao diabetes já estabelecido, o objetivo é o controle metabólico sustentável e a prevenção de complicações. A conduta considera o perfil clínico, o estilo de vida e as comorbidades de cada paciente.
> **Link:** Conhecer o tratamento do diabetes → `/areas-de-atuacao/diabetes`

**Card 3**
**H3:** Síndrome metabólica e risco cardiovascular
> Gordura abdominal, pressão elevada, alterações na glicemia e no colesterol raramente aparecem sozinhas. Identificar esse conjunto cedo é uma das intervenções mais eficazes na prevenção cardiovascular.
> **Link:** Entender a síndrome metabólica → `/areas-de-atuacao/sindrome-metabolica`

**Card 4**
**H3:** Check-up metabólico e longevidade saudável
> Uma avaliação metabólica e hormonal estruturada, orientada por história clínica, exame físico e exames dirigidos — para mapear riscos antes que se tornem diagnósticos.
> **Link:** Conhecer o check-up metabólico → `/areas-de-atuacao/check-up-metabolico`

---

## SEÇÃO 04 — BIO / AUTORIDADE RESUMIDA

**Função:** humanizar a autoridade. Converter credencial (frio) em confiança (quente).

**Estrutura visual:** duas colunas — retrato em ambiente clínico à esquerda, texto à direita, com bloco de citação destacado.

### Hierarquia semântica
```html
<h2>Dr. Daniel Lerario</h2>
```

### COPY

**H2**
> **Dr. Daniel Lerario**

**Kicker (linha acima do H2, corpo reduzido, cor de destaque)**
> Endocrinologia · Metabologia · Obesidade e Síndrome Metabólica

**Corpo**
> Formado pela Faculdade de Medicina do ABC em 1993, o Dr. Daniel Lerario construiu sua trajetória na Escola Paulista de Medicina – UNIFESP, onde concluiu as residências em Clínica Médica e em Endocrinologia e Metabologia e, na sequência, o Mestrado (1999) e o Doutorado (2000).
>
> Ainda na EPM, **fundou o Ambulatório de Obesidade** do Hospital São Paulo e foi responsável pelo Setor de Endocrinologia do Serviço de Saúde Discente. Foi professor de Endocrinologia da Faculdade de Medicina do ABC entre 2000 e 2003 e, no Hospital Israelita Albert Einstein, respondeu pelo Check-up Executivo da unidade Jardins (2001–2006) e editou o Suplemento de Obesidade da Revista de Obesidade da instituição.
>
> Hoje **coordena o Curso Anual de Atualização em Obesidade do Hospital Israelita Albert Einstein** — atividade que mantém sua prática clínica em contato permanente com a produção científica da área.

**Bloco de citação destacado (voz do médico — humanização)**
> *"Metabolismo não se trata com protocolo pronto. Cada história clínica tem uma causa, um contexto e um tempo próprios — e o meu trabalho começa por entender os três."*
> — Dr. Daniel Lerario

**CTA da seção (link textual com seta)**
> **Ler a trajetória completa** → `/sobre`

---

## SEÇÃO 05 — DIFERENCIAIS DO ATENDIMENTO CLÍNICO

**Função:** neutralizar as três objeções mais comuns do paciente de alto padrão — *"vou ser só mais um número"*, *"vão me empurrar remédio"*, *"não vou ter continuidade"*.

**Estrutura visual:** 4 blocos em lista vertical com numeração ou ícones lineares. Fundo diferenciado da seção anterior.

### Hierarquia semântica
```html
<h2>Como é o cuidado nesta clínica</h2>
  <h3>Consulta com tempo real de escuta</h3>
  <h3>Medicina baseada em evidências</h3>
  <h3>Abordagem integrativa do metabolismo</h3>
  <h3>Acompanhamento de longo prazo</h3>
```

### COPY

**H2**
> **Como é o cuidado nesta clínica**

**H3 — Consulta com tempo real de escuta**
> Boa parte do diagnóstico metabólico está na história do paciente: como o peso variou ao longo da vida, o que já foi tentado, como é o sono, a rotina, o trabalho e a alimentação. A consulta é estruturada para que essa história caiba nela.

**H3 — Medicina baseada em evidências**
> As condutas seguem as diretrizes das principais sociedades científicas — SBEM, SBD, ABESO e referências internacionais — e são revisadas continuamente. A atividade docente e a coordenação de curso de atualização mantêm essa base sempre em movimento.

**H3 — Abordagem integrativa do metabolismo**
> Peso, glicemia, pressão arterial, perfil lipídico, função hepática, sono e equilíbrio hormonal são avaliados como partes de um mesmo sistema. Quando o caso exige, o cuidado é conduzido em conjunto com nutrição, educação física, cardiologia, psicologia e cirurgia bariátrica.

**H3 — Acompanhamento de longo prazo**
> Doenças crônicas exigem seguimento — não um plano único entregue na primeira consulta. O plano terapêutico é revisto a cada retorno, ajustado à resposta clínica e às circunstâncias de vida do paciente.

> ⚠️ **Compliance:** nenhum destes blocos promete resultado, tempo de tratamento ou desfecho. Todos descrevem **processo**, não **promessa**. Manter esse padrão em qualquer reescrita.

---

## SEÇÃO 06 — FAIXA DE REFORÇO INSTITUCIONAL

**Função:** prova social **não-mercantil** — substitui depoimentos de pacientes (evitados por prudência ética) por evidência de reconhecimento acadêmico.

**Estrutura visual:** faixa horizontal com 4 números/fatos em destaque tipográfico.

### Hierarquia semântica
```html
<h2 class="sr-only">Trajetória em números</h2>
```

### COPY

| Destaque | Descrição |
|---|---|
| **+30 anos** | de prática clínica em Endocrinologia e Metabologia |
| **Mestrado e Doutorado** | pela Escola Paulista de Medicina – UNIFESP |
| **Coordenação** | do Curso Anual de Atualização em Obesidade do Hospital Israelita Albert Einstein |
| **5 centros internacionais** | de referência em diabetes e metabolismo visitados em programas de atualização |

> ⚠️ Nenhum número refere-se a quantidade de pacientes, cirurgias ou resultados — o que configuraria comparação e concorrência desleal vedadas pelo CFM.

---

## SEÇÃO 07 — EDUCAÇÃO AO PACIENTE

**Função:** demonstrar produção intelectual contínua (sinal forte de E-E-A-T) e reter o visitante em estágio informativo.

### Hierarquia semântica
```html
<h2>Educação ao paciente</h2>
```

### COPY

**H2**
> **Educação ao paciente**

**Intro**
> Informação clara reduz medo e melhora adesão ao tratamento. Aqui, temas de endocrinologia e metabolismo são explicados em linguagem acessível, sempre com base em evidência científica.

**Componente:** grade com os 3 artigos mais recentes — imagem, categoria, `<h3>` com o título, data da última revisão e tempo estimado de leitura.

**CTA:** **Ver todos os artigos** → `/artigos`

---

## SEÇÃO 08 — FAQ ESTRATÉGICO DA HOME

**Função:** capturar *Featured Snippets* e blocos *People Also Ask*, e resolver dúvidas que travam o agendamento.

**Regras de redação para snippet:**
1. A pergunta é o `<h3>`, redigida **exatamente como o usuário busca**.
2. A resposta abre com uma frase-síntese direta de **40 a 55 palavras** — essa é a faixa que o Google costuma extrair.
3. O detalhamento vem **depois** da frase-síntese.
4. Marcação `FAQPage` em JSON-LD (ver `schema/faqpage-home.jsonld`).
5. O conteúdo do JSON-LD deve ser **idêntico** ao texto visível na página — divergência é violação de diretriz de dados estruturados.

### Hierarquia semântica
```html
<h2>Perguntas frequentes</h2>
  <h3>Quando procurar um endocrinologista?</h3>
  <h3>O que o endocrinologista trata?</h3>
  <h3>Qual a diferença entre endocrinologista e nutrólogo?</h3>
  <h3>Como é a primeira consulta com o Dr. Daniel Lerario?</h3>
  <h3>O endocrinologista acompanha pacientes que fizeram cirurgia bariátrica?</h3>
```

### COPY

**H2**
> **Perguntas frequentes**

---

**H3 — Quando procurar um endocrinologista?**
> Procure um endocrinologista quando houver ganho de peso persistente, dificuldade de emagrecer, exames alterados de glicemia, colesterol ou hormônios, cansaço sem explicação, alterações menstruais, queda de cabelo ou histórico familiar de diabetes, obesidade e doença da tireoide.
>
> Também é indicado quando outro médico identifica alteração metabólica ou hormonal em um exame de rotina e encaminha para investigação especializada. Não é necessário esperar que os sintomas se agravem: quanto mais cedo a causa é identificada, mais amplas são as opções de tratamento.

---

**H3 — O que o endocrinologista trata?**
> O endocrinologista trata doenças das glândulas e do metabolismo: diabetes, obesidade, síndrome metabólica, alterações da tireoide, do colesterol e dos triglicérides, distúrbios hormonais, osteoporose e alterações das glândulas suprarrenal e hipófise.
>
> Na prática do Dr. Daniel Lerario, a atuação concentra-se em **obesidade, diabetes, resistência à insulina, síndrome metabólica e avaliação metabólica preventiva**, com atenção especial ao risco cardiovascular associado a essas condições.

---

**H3 — Qual a diferença entre endocrinologista e nutrólogo?**
> Endocrinologia e Nutrologia são especialidades médicas distintas, ambas reconhecidas pelo Conselho Federal de Medicina. O endocrinologista investiga e trata as doenças das glândulas e do metabolismo — como diabetes e obesidade —, enquanto o nutrólogo concentra-se nas repercussões clínicas da nutrição.
>
> As áreas se aproximam no cuidado do paciente com obesidade e frequentemente se complementam. A escolha depende do quadro clínico e, em muitos casos, o acompanhamento conjunto — incluindo nutricionista e profissional de educação física — é o mais adequado.

---

**H3 — Como é a primeira consulta com o Dr. Daniel Lerario?**
> A primeira consulta é dedicada à história clínica completa: histórico de peso, alimentação, sono, rotina, uso de medicamentos, antecedentes familiares e tratamentos já realizados. Em seguida, são feitos o exame físico e a avaliação dos exames trazidos pelo paciente.
>
> A partir dessa avaliação, define-se a necessidade de exames complementares e constrói-se o plano terapêutico inicial, sempre discutido com o paciente. **Recomenda-se levar exames laboratoriais e de imagem recentes, a lista de medicamentos em uso e relatórios de tratamentos anteriores.**

---

**H3 — O endocrinologista acompanha pacientes que fizeram cirurgia bariátrica?**
> Sim. O acompanhamento endocrinológico é parte do cuidado antes e depois da cirurgia bariátrica: no preparo pré-operatório, com avaliação e compensação das condições metabólicas, e no seguimento pós-operatório, com monitoramento nutricional, hormonal e de peso.
>
> Esse seguimento é especialmente relevante nos casos de **reganho de peso** após a cirurgia e na prevenção de deficiências nutricionais — situações que exigem investigação clínica dirigida, e não apenas ajuste de dieta.

---

## SEÇÃO 09 — CTA FINAL + LOCALIZAÇÃO

**Função:** última conversão da página, com remoção de atrito logístico (onde fica, como chega, quando atende).

### Hierarquia semântica
```html
<h2>Agende sua consulta</h2>
  <h3>Onde fica o consultório</h3>
  <h3>Canais de agendamento</h3>
```

### COPY

**H2**
> **Agende sua consulta**

**Corpo**
> O agendamento é feito diretamente com a equipe da Clínica Daniel Lerario, que orienta sobre disponibilidade de horários, documentos e exames a levar e demais detalhes do atendimento.

**CTA primário**
> **Falar pelo WhatsApp**

**CTA secundário**
> **`[TELEFONE]`** · **`[E-MAIL]`**

**H3 — Onde fica o consultório**
> `[ENDEREÇO COMPLETO]` — `[BAIRRO]`, São Paulo – SP · `[CEP]`
> Componente: mapa incorporado (carregamento diferido / *lazy load*) + link "Traçar rota".

**H3 — Canais de agendamento**
> `[HORÁRIO DE ATENDIMENTO]`
> `[CONVÊNIOS / MODALIDADE DE ATENDIMENTO]`

> 💡 **CRO:** o botão de WhatsApp deve carregar mensagem pré-preenchida — *"Olá! Gostaria de agendar uma consulta com o Dr. Daniel Lerario."* — e disparar evento de conversão no GA4 (`generate_lead`).

---

## SEÇÃO 10 — RODAPÉ

### COPY

**Coluna 1 — Identidade**
> **Clínica Daniel Lerario**
> Dr. Daniel Lerario
> Médico Endocrinologista e Metabologista
> `[CRM-SP: 00000]`
> `[RQE Endocrinologia e Metabologia: 00000]` · `[RQE Clínica Médica: 00000]`

**Coluna 2 — Navegação**
> Home · Sobre o Dr. Daniel · Áreas de Atuação · A Consulta · Artigos · Perguntas Frequentes · Contato

**Coluna 3 — Áreas de Atuação**
> Obesidade e Acompanhamento Bariátrico · Diabetes e Resistência à Insulina · Síndrome Metabólica · Check-up Metabólico

**Coluna 4 — Contato**
> `[ENDEREÇO COMPLETO]`
> `[TELEFONE]` · `[WHATSAPP]` · `[E-MAIL]`
> `[HORÁRIO DE ATENDIMENTO]`
> Instagram: **@clinicadaniellerario**

**Faixa inferior (obrigatória)**
> © `[ANO]` Clínica Daniel Lerario. Todos os direitos reservados.
> **Diretor Técnico Médico:** Dr. Daniel Lerario — `[CRM-SP: 00000]`
> [Política de Privacidade] · [Aviso Médico] · [Mapa do Site]

**Aviso médico do rodapé (texto fixo)**
> *O conteúdo deste site tem finalidade exclusivamente informativa e educativa e não substitui a consulta, o diagnóstico ou o tratamento médico individualizado. Resultados de tratamento variam conforme as características clínicas de cada paciente. Em caso de dúvida sobre sua saúde, procure atendimento médico.*

> ⚠️ **Obrigatório por resolução do CFM:** nome, especialidade, CRM e RQE devem estar visíveis em **todas** as páginas do site — não apenas na Home. Implementar como componente global de rodapé.

---

## Anexo — Especificação Técnica da Home

| Item | Especificação |
|---|---|
| **H1** | Um único, na Seção 01 |
| **Imagens** | Formato WebP/AVIF; `alt` descritivo em 100% das imagens; `width`/`height` explícitos para evitar CLS |
| **LCP** | Elemento LCP = retrato do hero → `fetchpriority="high"`, sem lazy-load |
| **Fontes** | `font-display: swap`; máximo 2 famílias, 3 pesos |
| **Mapa** | Carregamento diferido (iframe só após interação ou entrada no viewport) |
| **Schema na Home** | `Physician` + `MedicalBusiness` + `WebSite` + `FAQPage` (ver Documento 05) |
| **Acessibilidade** | Contraste mínimo AA (4.5:1); navegação completa por teclado; `aria-label` em todos os CTAs |
| **Eventos GA4** | `click_whatsapp`, `click_phone`, `generate_lead`, `scroll_75`, `faq_expand` |
