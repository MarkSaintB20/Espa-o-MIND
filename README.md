# Espaço MIND — Planejamento Digital | Clínica Dr. Daniel Lerario

Arquitetura de informação, estratégia de conteúdo, copywriting e SEO técnico para o
site institucional multipágina do **Dr. Daniel Lerario** — médico endocrinologista
e metabologista.

> **Natureza do conteúdo:** YMYL (*Your Money or Your Life*) — saúde.
> Todo o material segue as normas de publicidade médica do **CFM** e as orientações
> da **CODAME/CREMESP**, e está sujeito a revisão e aprovação médica antes da publicação.

---

## Índice dos Documentos

| Doc | Arquivo | Conteúdo | Etapa |
|---|---|---|---|
| 00 | [Visão Geral e Estratégia](docs/00-visao-geral-estrategia.md) | Posicionamento, personas de busca, E-E-A-T, guardrails de compliance, placeholders | Premissas |
| 01 | [Arquitetura da Informação](docs/01-arquitetura-informacao-sitemap.md) | Sitemap, intenção de busca, matriz de palavras-chave, interlinking, roadmap | **1** |
| 02 | [Home — Wireframe e Copy](docs/02-home-wireframe-copy.md) | 10 seções com hierarquia semântica e copy pronto para produção | **2** |
| 03 | [Sobre o Dr. Daniel Lerario](docs/03-sobre-dr-daniel-lerario.md) | Copywriting integral da página de perfil | **3** |
| 04 | [Páginas de Serviço](docs/04-paginas-servico.md) | Matriz e estrutura das 4 áreas de atuação, com dores, abordagem, FAQ e CTA | **4** |
| 05 | [SEO Técnico e Dados Estruturados](docs/05-seo-tecnico-dados-estruturados.md) | Meta tags, Core Web Vitals, SEO local, LGPD, JSON-LD, mensuração | **5** |
| 06 | [Compliance CFM/CODAME](docs/06-compliance-cfm-codame.md) | Checklist de auditoria ética pré-publicação | Transversal |

## Blocos JSON-LD

| Arquivo | Uso |
|---|---|
| [`physician-medicalbusiness.jsonld`](docs/schema/physician-medicalbusiness.jsonld) | Grafo principal (`WebSite` + `MedicalClinic` + `Physician`) — Home e `/sobre` |
| [`faqpage-home.jsonld`](docs/schema/faqpage-home.jsonld) | `FAQPage` da Home, espelhando o texto visível do Documento 02 |
| [`medicalwebpage-obesidade.jsonld`](docs/schema/medicalwebpage-obesidade.jsonld) | Modelo `MedicalWebPage` + `MedicalCondition` para páginas de atuação |
| [`breadcrumb-exemplo.jsonld`](docs/schema/breadcrumb-exemplo.jsonld) | Modelo de `BreadcrumbList` |

Todos os arquivos `.jsonld` foram validados como JSON bem formado. Antes de publicar,
validar também no **Rich Results Test** e no **Schema Markup Validator**.

---

## O site

O site está implementado e pronto para deploy no Cloudflare Pages —
ver **[DEPLOY.md](DEPLOY.md)**.

| | |
|---|---|
| Gerador | `build.py` — Python puro, sem dependências |
| Fonte | `src/styles.css` + `src/pages/*.html` |
| Saída publicada | `site/` (versionada; deploy sem etapa de build) |
| Páginas | 11 |
| Peso total | 268 KB, sem JavaScript de terceiros |
| Indexação | bloqueada até a aprovação médica (ver DEPLOY.md) |

```bash
python3 build.py                      # regenera site/
python3 build_preview.py              # preview em arquivo único
python3 -m http.server --directory site
```

---

## Estrutura do site planejado

```
/                                          Home
├── /sobre                                 Sobre o Dr. Daniel Lerario
├── /areas-de-atuacao                      Hub (pillar page)
│   ├── /obesidade                         Obesidade e acompanhamento bariátrico
│   ├── /diabetes                          Diabetes e resistência à insulina
│   ├── /sindrome-metabolica               Síndrome metabólica e prevenção CV
│   └── /check-up-metabolico               Check-up metabólico e longevidade
├── /a-consulta                            Como é a consulta
├── /artigos                               Educação ao paciente (blog)
├── /perguntas-frequentes                  FAQ consolidado
├── /contato                               Contato, localização e agendamento
└── /politica-de-privacidade · /aviso-medico · /mapa-do-site
```

---

## Antes de publicar

1. **Preencher os placeholders** listados na Seção 7 do [Documento 00](docs/00-visao-geral-estrategia.md)
   — CRM, RQE, endereço, telefone, horários, coordenadas geográficas e domínio.
   Nenhum desses dados foi inventado.
2. **Validar clinicamente** todos os valores de referência e critérios diagnósticos
   do [Documento 04](docs/04-paginas-servico.md) contra as diretrizes vigentes de
   SBEM, SBD e ABESO.
3. **Rodar o checklist** do [Documento 06](docs/06-compliance-cfm-codame.md) por inteiro.
4. **Obter aprovação documentada** do Dr. Daniel Lerario para todo o conteúdo clínico.
