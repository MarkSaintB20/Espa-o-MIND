# Documento 01 — Mapa do Site e Arquitetura da Informação
## ETAPA 1 do briefing

---

## 1. Árvore de Navegação Completa

```
/ ............................................. HOME
│
├── /sobre ..................................... Sobre o Dr. Daniel Lerario
│
├── /areas-de-atuacao .......................... HUB de Áreas de Atuação (pillar page)
│   ├── /areas-de-atuacao/obesidade ............ Tratamento Clínico da Obesidade
│   │                                            e Acompanhamento Bariátrico
│   ├── /areas-de-atuacao/diabetes ............. Diabetes e Resistência Insulínica
│   ├── /areas-de-atuacao/sindrome-metabolica .. Síndrome Metabólica e Saúde
│   │                                            Cardiovascular Preventiva
│   └── /areas-de-atuacao/check-up-metabolico .. Check-up Metabólico e
│                                                Longevidade Saudável
│
├── /a-consulta ................................ Como é a Consulta (processo clínico)
│
├── /artigos ................................... HUB Educação ao Paciente (blog)
│   ├── /artigos/[slug] ........................ Artigos individuais
│   └── /artigos/categoria/[slug] .............. Obesidade | Diabetes | Metabolismo
│                                                | Prevenção
│
├── /perguntas-frequentes ...................... FAQ consolidado (FAQPage schema)
│
├── /contato ................................... Contato, Localização e Agendamento
│
└── UTILITÁRIAS (rodapé, noindex opcional)
    ├── /politica-de-privacidade ............... LGPD
    ├── /aviso-medico .......................... Disclaimer e limites do conteúdo
    └── /mapa-do-site .......................... HTML sitemap
```

### Menu principal (header) — 6 itens, máximo
`Sobre` · `Áreas de Atuação ▾` · `A Consulta` · `Artigos` · `Contato` · **[Agendar Consulta]** (botão destacado)

> **Racional de UX:** o menu de Áreas de Atuação abre em *mega-menu* com as 4 páginas filhas descritas em uma linha cada. Isso reduz o clique de descoberta e distribui *link equity* do header para as páginas de maior valor comercial.

### Rodapé — 4 colunas
1. **Identidade:** logo, nome, CRM, RQE, especialidade
2. **Navegação:** links principais + áreas de atuação
3. **Contato:** endereço, telefone, WhatsApp, horários, mapa
4. **Institucional:** política de privacidade, aviso médico, redes sociais (`@clinicadaniellerario`)

---

## 2. Matriz de Intenção de Busca e Palavras-Chave

> Todas as palavras-chave abaixo são **hipóteses estratégicas** baseadas no perfil clínico e devem ser validadas em ferramenta de keyword research (Semrush / Ahrefs / Google Keyword Planner) com filtro geográfico São Paulo antes da produção final.

### 2.1 Páginas institucionais

| Página | URL | Intenção dominante | KW primária | KWs secundárias | KWs de cauda longa |
|---|---|---|---|---|---|
| **Home** | `/` | Navegacional + Transacional | `endocrinologista São Paulo` | `endocrinologista e metabologista SP`, `médico endocrinologista particular São Paulo`, `Clínica Daniel Lerario` | `endocrinologista especialista em obesidade em São Paulo`, `melhor clínica de endocrinologia SP` (só como *long tail* de captura — nunca no copy) |
| **Sobre** | `/sobre` | Navegacional (validação de credencial) | `Dr. Daniel Lerario endocrinologista` | `Daniel Lerario UNIFESP`, `Daniel Lerario Einstein`, `Daniel Lerario CRM` | `quem é o Dr. Daniel Lerario`, `endocrinologista com doutorado UNIFESP` |
| **A Consulta** | `/a-consulta` | Informativa + Transacional | `como é a consulta com endocrinologista` | `primeira consulta endocrinologista o que levar`, `duração consulta endocrinologista` | `quais exames levar na primeira consulta de endocrinologia` |
| **Contato** | `/contato` | Navegacional local | `endocrinologista [BAIRRO] São Paulo` | `agendar consulta endocrinologista SP`, `consultório endocrinologista São Paulo` | `endocrinologista perto de mim [BAIRRO]` |
| **FAQ** | `/perguntas-frequentes` | Informativa | `dúvidas endocrinologia` | — | Captura difusa de PAA |
| **Artigos (hub)** | `/artigos` | Informativa | `endocrinologia artigos` | — | Hub de distribuição interna |

### 2.2 Páginas de área de atuação (núcleo comercial)

| Página | URL | Intenção dominante | KW primária | KWs secundárias | KWs informativas (para os H2/H3) |
|---|---|---|---|---|---|
| **Hub de Atuação** | `/areas-de-atuacao` | Navegacional | `áreas de atuação endocrinologista` | `o que trata um endocrinologista` | `endocrinologista trata o quê` |
| **Obesidade** | `/areas-de-atuacao/obesidade` | Comercial + Transacional | `tratamento da obesidade São Paulo` | `endocrinologista para obesidade SP`, `tratamento clínico da obesidade`, `acompanhamento pós-bariátrica` | `obesidade é doença crônica`, `reganho de peso após bariátrica`, `endocrinologista antes da cirurgia bariátrica`, `IMC e classificação da obesidade` |
| **Diabetes** | `/areas-de-atuacao/diabetes` | Comercial | `endocrinologista diabetes São Paulo` | `tratamento diabetes tipo 2`, `resistência à insulina tratamento`, `pré-diabetes` | `sintomas de resistência insulínica`, `hemoglobina glicada valores`, `pré-diabetes pode reverter`, `diferença diabetes tipo 1 e tipo 2` |
| **Síndrome Metabólica** | `/areas-de-atuacao/sindrome-metabolica` | Informativa + Comercial | `síndrome metabólica tratamento` | `síndrome metabólica critérios`, `gordura visceral`, `risco cardiovascular metabólico` | `o que é síndrome metabólica`, `síndrome metabólica sintomas`, `circunferência abdominal valores de referência`, `esteatose hepática e síndrome metabólica` |
| **Check-up Metabólico** | `/areas-de-atuacao/check-up-metabolico` | Transacional | `check-up metabólico São Paulo` | `avaliação metabólica completa`, `check-up hormonal`, `medicina preventiva metabólica` | `quais exames compõem um check-up metabólico`, `com que frequência fazer check-up metabólico`, `check-up executivo o que inclui` |

### 2.3 Racional de mapeamento intenção → formato

| Intenção | Sinal na SERP | Formato de página exigido |
|---|---|---|
| **Transacional** (agendar) | Local Pack, anúncios, perfis de médico | Página curta, CTA acima da dobra, prova de credencial, mapa, NAP |
| **Comercial** (comparar médicos/tratamentos) | Páginas de clínica, listicles | Página média-longa, abordagem clínica detalhada, diferenciais, FAQ |
| **Informativa** (entender a condição) | Featured snippet, PAA, sites de saúde | Conteúdo longo, definição objetiva no primeiro parágrafo, listas, tabelas, referências |
| **Navegacional** (buscar o médico) | Knowledge Panel, redes sociais | Home + `/sobre` densas em entidade e schema `Physician` |

---

## 3. Estratégia de Interlinking (Topic Cluster)

```
                          ┌───────────────────────┐
                          │        HOME  /        │
                          └───────────┬───────────┘
                                      │
              ┌───────────────────────┼───────────────────────┐
              ▼                       ▼                       ▼
     ┌────────────────┐   ┌───────────────────────┐   ┌──────────────┐
     │    /sobre      │◄──┤   /areas-de-atuacao   │──►│  /contato    │
     │ (autoridade)   │   │      (PILLAR)         │   │ (conversão)  │
     └───────┬────────┘   └───────────┬───────────┘   └──────────────┘
             │                        │
             │      ┌─────────────────┼─────────────────┬─────────────────┐
             │      ▼                 ▼                 ▼                 ▼
             │  /obesidade       /diabetes    /sindrome-metabolica  /check-up-
             │      │                 │                 │           metabolico
             │      └────────┬────────┴────────┬────────┴────────┬───────┘
             │               │                 │                 │
             │               ▼                 ▼                 ▼
             └──────────►  /artigos/[cluster editorial por tema]
                              (links contextuais de volta ao serviço-mãe)
```

### Regras de linkagem interna

| Regra | Aplicação |
|---|---|
| **R1 — Toda página de serviço linka para `/sobre`** | Âncora: *"conheça a formação do Dr. Daniel Lerario"*. Reforça E-E-A-T no contexto do tratamento. |
| **R2 — Toda página de serviço linka para `/contato`** | Âncora transacional: *"agendar uma avaliação"*. |
| **R3 — Páginas de serviço se cruzam entre si** | Obesidade ↔ Síndrome Metabólica ↔ Diabetes são clinicamente contíguas; o link contextual espelha essa realidade e distribui relevância. |
| **R4 — Todo artigo linka para exatamente 1 página de serviço-mãe** | Evita diluição semântica; consolida o cluster. |
| **R5 — Âncoras descritivas, nunca "clique aqui"** | Âncora deve conter a KW-alvo da página de destino ou variação semântica. |
| **R6 — Máximo 3 links contextuais por 500 palavras** | Preserva legibilidade e evita padrão de spam. |

---

## 4. Hierarquia de URLs — Convenções

| Regra | Exemplo |
|---|---|
| Minúsculas, sem acentos, hífen como separador | `/areas-de-atuacao/sindrome-metabolica` |
| Sem stop words desnecessárias | `/areas-de-atuacao/obesidade` (não `/tratamento-da-obesidade-clinica`) |
| Profundidade máxima de 3 níveis | `/areas-de-atuacao/obesidade` ✔ |
| Sem extensão de arquivo, com trailing slash consistente | Definir e manter um único padrão no servidor |
| Slug de artigo = KW primária do artigo | `/artigos/reganho-de-peso-apos-cirurgia-bariatrica` |

---

## 5. Roadmap de Publicação em Ondas

| Onda | Escopo | Objetivo |
|---|---|---|
| **1 — Fundação** | Home, `/sobre`, 4 páginas de atuação, `/contato`, utilitárias, Schema, Google Business Profile | Indexação da entidade e captura de busca de marca e local |
| **2 — Profundidade** | `/a-consulta`, `/perguntas-frequentes`, hub `/artigos` + 8 a 12 artigos-semente (2–3 por cluster) | Cobertura de intenção informativa e PAA |
| **3 — Expansão** | Cadência editorial contínua (2 a 4 artigos/mês), páginas de subtema, atualização de conteúdo evergreen | Crescimento de cauda longa e reforço de topical authority |
