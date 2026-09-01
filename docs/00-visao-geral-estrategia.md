# Planejamento Estratégico Digital — Clínica Dr. Daniel Lerario
## Documento 00 — Visão Geral, Posicionamento e Premissas

> **Status:** Planejamento de arquitetura, conteúdo e SEO.
> **Vertical:** Saúde / Endocrinologia e Metabologia — conteúdo **YMYL** (*Your Money or Your Life*).
> **Regime regulatório aplicável:** Código de Ética Médica (Res. CFM nº 2.217/2018), Resolução CFM nº 1.974/2011 e alterações posteriores (incl. Res. CFM nº 2.336/2023), Manual de Publicidade Médica do CFM e orientações da **CODAME/CREMESP**.

---

## 1. Objetivo do Projeto

Construir um site institucional multipágina que cumpra três funções, nesta ordem de prioridade:

| Prioridade | Função | Métrica de sucesso |
|---|---|---|
| 1 | **Consolidar autoridade** (E-E-A-T) do Dr. Daniel Lerario como referência nacional em Obesidade, Diabetes e Síndrome Metabólica | Posicionamento orgânico para termos de marca + branded search volume; menções e citações |
| 2 | **Educar e qualificar** o paciente antes do contato | Tempo de leitura, scroll depth, páginas/sessão, taxa de retorno |
| 3 | **Converter** visitantes qualificados em agendamento de consulta particular | Cliques em CTA WhatsApp/Concierge, taxa de conversão por página |

---

## 2. Posicionamento (Proposta Única de Valor)

> **Endocrinologia clínica de alta complexidade metabólica, exercida com rigor acadêmico e escuta individualizada.**

O diferencial competitivo do Dr. Daniel Lerario não é volume nem tecnologia proprietária — é a **combinação rara de três eixos verificáveis**:

1. **Eixo acadêmico-científico:** Mestrado (1999) e Doutorado (2000) pela Escola Paulista de Medicina – UNIFESP; docência em Endocrinologia na FMABC (2000–2003).
2. **Eixo institucional de excelência:** Coordenação vigente do Curso Anual de Atualização em Obesidade do Hospital Israelita Albert Einstein; histórico como responsável pelo Check-up Executivo do Einstein Jardins (2001–2006).
3. **Eixo de vivência internacional:** Atualização em centros de referência mundial em diabetes e metabolismo (Joslin/Harvard, Mayo Clinic, Johns Hopkins, Steno Diabetes Center, International Diabetes Center).

Esses três eixos sustentam a narrativa central do site: **"medicina do metabolismo praticada por quem também a ensina e a estuda"**.

---

## 3. Personas de Busca (Search Personas)

| Persona | Perfil | Dor central | Página de entrada provável | Estágio de funil |
|---|---|---|---|---|
| **P1 — O paciente que já tentou de tudo** | 38–58 anos, obesidade de longa data, ciclos repetidos de dieta e reganho | "Ninguém olhou para a causa, só me mandaram fechar a boca" | `/areas-de-atuacao/obesidade` | MoFu → BoFu |
| **P2 — O recém-diagnosticado** | 40–65 anos, exame alterado (glicemia, HbA1c, insulina) em check-up | Medo, excesso de informação contraditória | `/areas-de-atuacao/diabetes` | ToFu → MoFu |
| **P3 — O executivo preventivo** | 42–60 anos, alta renda, assintomático, orientado a performance e longevidade | "Quero saber meu risco antes que vire doença" | `/areas-de-atuacao/check-up-metabolico` | MoFu → BoFu |
| **P4 — O pré/pós-bariátrico** | 30–55 anos, cirurgia programada ou já realizada | Reganho de peso, deficiências nutricionais, ausência de seguimento clínico | `/areas-de-atuacao/obesidade` | BoFu |
| **P5 — A busca de marca** | Indicação de terceiros, mídia ou rede social | Validar credenciais antes de agendar | `/` e `/sobre` | BoFu (alta conversão) |

> **Insight de CRO:** a P5 tem a maior taxa de conversão e o menor custo. Por isso a **página `/sobre` recebe tratamento de landing page**, não de página secundária — ela precisa ter CTA próprio, prova de credencial densa e caminho direto ao agendamento.

---

## 4. Arquitetura de Autoridade (E-E-A-T aplicado)

| Sinal do Google | Como o site materializa |
|---|---|
| **Experience** (vivência) | Narrativa de mais de 30 anos de prática clínica; fundação do Ambulatório de Obesidade da EPM/Hospital São Paulo; chefia de plantão do PS de Clínica Médica do Hospital São Paulo (1996–1999) |
| **Expertise** (especialidade) | Título de especialista SBEM + SBCM com **RQE exibido**; Mestrado e Doutorado UNIFESP; ex-professor FMABC |
| **Authoritativeness** (autoridade) | Coordenação de curso no Hospital Israelita Albert Einstein; ex-editor do Suplemento de Obesidade da Revista de Obesidade do Einstein; filiação a SBEM, SBD e ABESO |
| **Trustworthiness** (confiabilidade) | CRM/RQE no rodapé de **todas** as páginas; página de aviso médico; política de privacidade (LGPD); autoria e data de revisão em todo conteúdo educativo; ausência total de promessa de resultado |

### Regras editoriais obrigatórias em todo conteúdo do site
1. **Assinatura de autoria** em cada artigo: nome, CRM, RQE, link para `/sobre`.
2. **Data de publicação e data da última revisão médica** visíveis.
3. **Referências bibliográficas** ao final de conteúdos técnicos (diretrizes SBD, SBEM, ABESO, ADA, sociedades internacionais).
4. **Disclaimer padrão**: *"Este conteúdo tem finalidade exclusivamente educativa e não substitui a consulta médica presencial."*

---

## 5. Guardrails de Compliance (não negociáveis)

| ❌ Proibido no site | ✅ Substituição aprovada |
|---|---|
| "Emagreça X kg em Y semanas" | "Tratamento clínico da obesidade com metas individualizadas e acompanhamento contínuo" |
| "Cura do diabetes" | "Controle metabólico e, em casos selecionados, remissão do diabetes tipo 2 — sempre sob avaliação individual" |
| "O melhor endocrinologista de São Paulo" | "Endocrinologista com Mestrado e Doutorado pela UNIFESP" (fato verificável) |
| Fotos "antes e depois" com apelo comercial | Conteúdo educativo sobre o processo clínico, sem exposição de pacientes |
| Preços, promoções, pacotes, descontos | Nenhuma menção a valores no site |
| "Formado por Harvard / Mayo Clinic" | "Atualização e vivência observacional (*mini-fellowship*) no Joslin Diabetes Center — Harvard University" |
| Logotipos de instituições sugerindo vínculo ou chancela | Menção **textual** e precisa do vínculo real e do período |
| Depoimentos de pacientes / avaliações induzidas | Prova social **institucional** (credenciais, docência, publicações) |
| Garantia de resultado, sensacionalismo, autopromoção | Tom sóbrio, condicional e sempre individualizado |

> ⚠️ **Ponto crítico — vivência internacional.** O briefing classifica as passagens por Joslin/Harvard, Mayo Clinic, Johns Hopkins, Steno e IDC como **mini-fellowships e visitas observacionais**. Toda a redação do site deve usar exatamente essa qualificação. Descrevê-las como "formação", "residência" ou "fellowship" configuraria informação inverídica — risco ético e de credibilidade. A redação aprovada consta no Documento 03.

> ⚠️ **Ponto crítico — uso de marcas institucionais.** O uso de logotipos de Einstein, UNIFESP, Harvard, Mayo Clinic etc. depende de autorização das instituições e pode configurar sugestão indevida de chancela. **Recomendação: usar apenas menção textual**, com o vínculo e o período explicitados.

---

## 6. Índice dos Documentos deste Planejamento

| Doc | Conteúdo | Etapa do briefing |
|---|---|---|
| `00-visao-geral-estrategia.md` | Este documento — posicionamento, personas, E-E-A-T, compliance | Premissas |
| `01-arquitetura-informacao-sitemap.md` | Sitemap, intenção de busca, matriz de palavras-chave, interlinking | **Etapa 1** |
| `02-home-wireframe-copy.md` | Wireframe + copy completo da Home, seção a seção | **Etapa 2** |
| `03-sobre-dr-daniel-lerario.md` | Copywriting integral da página institucional de perfil | **Etapa 3** |
| `04-paginas-servico.md` | Matriz e estrutura das 4 páginas de área de atuação | **Etapa 4** |
| `05-seo-tecnico-dados-estruturados.md` | Meta tags, Core Web Vitals, JSON-LD, checklist técnico | **Etapa 5** |
| `06-compliance-cfm-codame.md` | Checklist de auditoria ética pré-publicação | Transversal |
| `schema/*.jsonld` | Blocos JSON-LD prontos para inserção | **Etapa 5** |

---

## 7. Placeholders a Preencher Antes da Publicação

Os itens abaixo **não constam do briefing** e foram deliberadamente deixados como marcadores. **Nenhum dado foi inventado.**

- `[CRM-SP: 00000]` — número do CRM
- `[RQE Endocrinologia e Metabologia: 00000]` — RQE do título SBEM
- `[RQE Clínica Médica: 00000]` — RQE do título SBCM
- `[ENDEREÇO COMPLETO]` — logradouro, número, conjunto, bairro, cidade, CEP
- `[TELEFONE]` / `[WHATSAPP]` — canais de contato do concierge
- `[E-MAIL]`
- `[HORÁRIO DE ATENDIMENTO]`
- `[CONVÊNIOS / MODALIDADE DE ATENDIMENTO]` — definir se há atendimento por reembolso
- `[COORDENADAS GEO]` — latitude/longitude para o JSON-LD
- `[URL DO DOMÍNIO]`
