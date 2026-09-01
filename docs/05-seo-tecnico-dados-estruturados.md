# Documento 05 — SEO Técnico, Meta Tags e Dados Estruturados
## ETAPA 5 do briefing

---

## 1. Meta Titles e Meta Descriptions

**Regras aplicadas:**
- **Title:** 50–60 caracteres (limite prático de exibição ≈ 580 px no desktop). Padrão: `KW primária | Marca`.
- **Description:** 140–155 caracteres. Não é fator direto de ranqueamento, mas determina o CTR na SERP.
- Toda description contém **um verbo de ação implícito ou explícito** e ao menos **um sinal de autoridade**.
- ❌ Nenhuma promessa de resultado, superlativo ou preço — vale para SERP tanto quanto para a página.

### 1.1 Páginas principais (as 3 exigidas pelo briefing)

| # | Página | Meta Title | Chars | Meta Description | Chars |
|---|---|---|---|---|---|
| 1 | **Home** `/` | `Endocrinologista em São Paulo \| Dr. Daniel Lerario` | 50 | Endocrinologista e metabologista em São Paulo. Dr. Daniel Lerario, Mestre e Doutor pela UNIFESP, atende obesidade, diabetes e síndrome metabólica. | 147 |
| 2 | **Sobre** `/sobre` | `Dr. Daniel Lerario \| Endocrinologista e Metabologista` | 52 | Mestre e Doutor pela UNIFESP e coordenador do Curso de Atualização em Obesidade do Einstein. Conheça a trajetória e a formação do Dr. Daniel Lerario. | 148 |
| 3 | **Obesidade** `/areas-de-atuacao/obesidade` | `Tratamento Clínico da Obesidade em SP \| Dr. Lerario` | 51 | Tratamento clínico da obesidade com investigação das causas e plano individualizado. Acompanhamento pré e pós-cirurgia bariátrica em São Paulo. | 143 |

### 1.2 Demais páginas (complemento)

| Página | Meta Title | Meta Description |
|---|---|---|
| **Diabetes** | `Endocrinologista para Diabetes em SP \| Dr. Lerario` | Tratamento de diabetes, pré-diabetes e resistência à insulina em São Paulo, com metas individualizadas e prevenção de complicações crônicas. |
| **Síndrome Metabólica** | `Síndrome Metabólica: Tratamento em São Paulo` | Diagnóstico e tratamento da síndrome metabólica com avaliação integrada do risco cardiovascular. Consulta com endocrinologista em São Paulo. |
| **Check-up Metabólico** | `Check-up Metabólico em São Paulo \| Dr. Lerario` | Avaliação metabólica estruturada com exames dirigidos ao seu perfil de risco e devolutiva médica detalhada. Medicina preventiva com base em evidência. |
| **Áreas de Atuação** | `Áreas de Atuação \| Dr. Daniel Lerario` | Obesidade, diabetes, resistência à insulina, síndrome metabólica e check-up metabólico. Conheça as áreas de atuação clínica do Dr. Daniel Lerario. |
| **A Consulta** | `Como É a Consulta \| Dr. Daniel Lerario` | Entenda como é conduzida a consulta de endocrinologia: história clínica, exame físico, exames e construção do plano terapêutico individualizado. |
| **Contato** | `Contato e Agendamento \| Dr. Daniel Lerario` | Agende sua consulta com o Dr. Daniel Lerario, endocrinologista em São Paulo. Endereço, horários de atendimento e canais de contato da clínica. |
| **Artigos** | `Educação ao Paciente \| Dr. Daniel Lerario` | Artigos sobre obesidade, diabetes, metabolismo e prevenção, escritos em linguagem acessível e revisados por médico endocrinologista. |

### 1.3 Open Graph e Twitter Card (padrão global)

```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Clínica Daniel Lerario">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="[= meta title da página]">
<meta property="og:description" content="[= meta description da página]">
<meta property="og:url" content="[URL canônica absoluta]">
<meta property="og:image" content="[imagem 1200×630 px, específica da página]">
<meta property="og:image:alt" content="[descrição da imagem]">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="[URL canônica absoluta, autorreferente]">
<html lang="pt-BR">
```

---

## 2. Checklist de SEO Técnico

### 2.1 Indexação e rastreamento

| Item | Especificação |
|---|---|
| `robots.txt` | Liberar rastreamento; declarar `Sitemap:` com URL absoluta |
| `sitemap.xml` | Gerado automaticamente, com `lastmod` real; excluir utilitárias sem valor de busca |
| Canônicas | Autorreferentes em todas as páginas; resolver variações com/sem `www` e com/sem barra final |
| Redirecionamentos | 301 para qualquer URL antiga; zero cadeia de redirecionamento |
| Paginação de `/artigos` | `rel="next"`/`rel="prev"` ou paginação rastreável por links `<a href>` |
| Páginas utilitárias | `noindex, follow` em busca interna, páginas de agradecimento e arquivos de tag vazios |
| Erros 404 | Página 404 personalizada com busca e links para as 4 páginas de atuação |
| HTTPS | Obrigatório em todo o site; HSTS habilitado |

### 2.2 Core Web Vitals — metas

| Métrica | Meta | Ações prioritárias |
|---|---|---|
| **LCP** | < 2,5 s | Retrato do hero em WebP/AVIF com `fetchpriority="high"` e sem lazy-load; CSS crítico inline; preconnect para o domínio de fontes |
| **INP** | < 200 ms | Reduzir JS de terceiros; adiar chat/pixels; evitar tarefas longas na thread principal |
| **CLS** | < 0,1 | `width`/`height` explícitos em todas as imagens; espaço reservado para o mapa e para banners; `font-display: swap` com fonte de fallback métricamente compatível |

### 2.3 SEO local (crítico para consultório)

| Item | Especificação |
|---|---|
| **Google Business Profile** | Perfil verificado, categoria primária **"Endocrinologista"**; categorias secundárias: "Médico", "Clínica médica" |
| **Consistência NAP** | Nome, endereço e telefone **idênticos** no site, no GBP e em todos os diretórios médicos |
| **Schema com `geo`** | `latitude`/`longitude` no nó de negócio, coerentes com o GBP |
| **Fotos do GBP** | Fachada, recepção, consultório, retrato profissional |
| **Avaliações** | ⚠️ **Não solicitar, induzir ou incentivar avaliações de pacientes.** Respostas a avaliações espontâneas devem ser genéricas e **jamais** confirmar ou negar que a pessoa é paciente — o sigilo médico se aplica também a plataformas públicas |
| **Diretórios** | Presença consistente em Doctoralia e similares, com dados idênticos ao GBP |

### 2.4 Acessibilidade (também é sinal de qualidade)

- Contraste mínimo AA (4.5:1 em texto normal, 3:1 em texto grande)
- Navegação completa por teclado, com `:focus-visible` perceptível
- `alt` descritivo em 100% das imagens de conteúdo; `alt=""` em imagens decorativas
- Landmarks semânticos: `<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, `<footer>`
- Um `<h1>` por página, hierarquia de cabeçalhos sem saltos de nível
- `aria-label` em todos os CTAs cujo texto isolado seja ambíguo
- Formulários com `<label>` associado e mensagens de erro descritivas

### 2.5 LGPD e privacidade (obrigatório em saúde)

| Item | Especificação |
|---|---|
| **Banner de consentimento** | Bloqueio de cookies não essenciais **antes** do consentimento (Consent Mode v2 no GA4) |
| **Política de Privacidade** | Base legal do tratamento, finalidade, retenção, direitos do titular, canal do encarregado (DPO) |
| **Formulários** | ❌ **Nunca coletar dados de saúde em formulário web.** Dado de saúde é dado pessoal sensível (art. 11 da LGPD). O formulário deve captar apenas nome, contato e intenção de agendamento |
| **WhatsApp** | Mensagem pré-preenchida **sem** conteúdo clínico |
| **Analytics** | Anonimização de IP; nunca enviar identificadores de paciente ao GA4 |

---

## 3. Mapa de Dados Estruturados por Página

| Página | Tipos de Schema |
|---|---|
| **Home** | `WebSite` + `Physician` + `MedicalClinic` + `FAQPage` |
| **`/sobre`** | `WebPage` + `Physician` (completo) + `BreadcrumbList` |
| **`/areas-de-atuacao/*`** | `MedicalWebPage` + `MedicalCondition` (ou `MedicalProcedure`) + `FAQPage` + `BreadcrumbList` |
| **`/artigos/[slug]`** | `MedicalWebPage` + `Article` com `author` = `Physician` + `reviewedBy` + `BreadcrumbList` |
| **`/contato`** | `MedicalClinic` com `openingHoursSpecification` + `BreadcrumbList` |
| **`/perguntas-frequentes`** | `FAQPage` |

### Regras de implementação

1. **Formato JSON-LD**, injetado em `<script type="application/ld+json">` no `<head>`.
2. **Uma única entidade canônica por conceito**, referenciada por `@id` em todas as páginas — evita entidades duplicadas no grafo do Google.
3. **`FAQPage` só onde as perguntas estão visíveis na página.** Marcar conteúdo oculto viola as diretrizes de dados estruturados.
4. **Texto do schema idêntico ao texto renderizado**, sem exceção.
5. Validar em **Rich Results Test** e **Schema Markup Validator** antes de publicar; recheck após qualquer alteração de conteúdo.
6. ⚠️ Não usar `AggregateRating`, `Review` ou `Offer`/`priceRange` — envolvem avaliação de pacientes e menção a preço, incompatíveis com a publicidade médica.

---

## 4. Blocos JSON-LD

Os arquivos completos e prontos para inserção estão em `docs/schema/`:

| Arquivo | Uso |
|---|---|
| `schema/physician-medicalbusiness.jsonld` | Grafo principal (`WebSite` + `MedicalClinic` + `Physician`) — inserir na **Home** e em `/sobre` |
| `schema/faqpage-home.jsonld` | `FAQPage` da Home — espelha exatamente o FAQ do Documento 02 |
| `schema/medicalwebpage-obesidade.jsonld` | Modelo de `MedicalWebPage` + `MedicalCondition` para páginas de área de atuação |
| `schema/breadcrumb-exemplo.jsonld` | Modelo de `BreadcrumbList` |

### 4.1 Grafo principal — `Physician` + `MedicalBusiness`

> ⚠️ **Antes de publicar:** substituir `https://www.clinicadaniellerario.com.br` pelo domínio real e preencher todos os campos entre `[colchetes]` (CRM, RQE, endereço, telefone, coordenadas, horários). **Nenhum dado foi inventado** — os placeholders precisam ser preenchidos pela clínica.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.clinicadaniellerario.com.br/#website",
      "url": "https://www.clinicadaniellerario.com.br/",
      "name": "Clínica Daniel Lerario",
      "description": "Endocrinologia, Metabologia, Obesidade e Síndrome Metabólica em São Paulo",
      "inLanguage": "pt-BR",
      "publisher": { "@id": "https://www.clinicadaniellerario.com.br/#clinica" }
    },
    {
      "@type": ["MedicalClinic", "MedicalBusiness"],
      "@id": "https://www.clinicadaniellerario.com.br/#clinica",
      "name": "Clínica Daniel Lerario",
      "url": "https://www.clinicadaniellerario.com.br/",
      "description": "Clínica de Endocrinologia e Metabologia em São Paulo, com atuação em obesidade, diabetes, resistência à insulina, síndrome metabólica e avaliação metabólica preventiva.",
      "medicalSpecialty": "https://schema.org/Endocrine",
      "telephone": "[TELEFONE +55 11 0000-0000]",
      "email": "[E-MAIL]",
      "image": "https://www.clinicadaniellerario.com.br/img/clinica-daniel-lerario.jpg",
      "logo": "https://www.clinicadaniellerario.com.br/img/logo-clinica-daniel-lerario.png",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "[LOGRADOURO, NÚMERO, CONJUNTO]",
        "addressLocality": "São Paulo",
        "addressRegion": "SP",
        "postalCode": "[CEP]",
        "addressCountry": "BR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "[LATITUDE]",
        "longitude": "[LONGITUDE]"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "[08:00]",
          "closes": "[18:00]"
        }
      ],
      "areaServed": {
        "@type": "City",
        "name": "São Paulo"
      },
      "availableService": [
        {
          "@type": "MedicalTherapy",
          "name": "Tratamento clínico da obesidade",
          "url": "https://www.clinicadaniellerario.com.br/areas-de-atuacao/obesidade"
        },
        {
          "@type": "MedicalTherapy",
          "name": "Tratamento de diabetes e resistência à insulina",
          "url": "https://www.clinicadaniellerario.com.br/areas-de-atuacao/diabetes"
        },
        {
          "@type": "MedicalTherapy",
          "name": "Tratamento da síndrome metabólica",
          "url": "https://www.clinicadaniellerario.com.br/areas-de-atuacao/sindrome-metabolica"
        },
        {
          "@type": "MedicalProcedure",
          "name": "Check-up metabólico",
          "url": "https://www.clinicadaniellerario.com.br/areas-de-atuacao/check-up-metabolico"
        },
        {
          "@type": "MedicalTherapy",
          "name": "Acompanhamento endocrinológico pré e pós-cirurgia bariátrica",
          "url": "https://www.clinicadaniellerario.com.br/areas-de-atuacao/obesidade"
        }
      ],
      "sameAs": ["https://www.instagram.com/clinicadaniellerario"],
      "founder": { "@id": "https://www.clinicadaniellerario.com.br/#daniel-lerario" },
      "employee": { "@id": "https://www.clinicadaniellerario.com.br/#daniel-lerario" }
    },
    {
      "@type": "Physician",
      "@id": "https://www.clinicadaniellerario.com.br/#daniel-lerario",
      "name": "Dr. Daniel Lerario",
      "givenName": "Daniel",
      "familyName": "Lerario",
      "honorificPrefix": "Dr.",
      "jobTitle": "Médico Endocrinologista e Metabologista",
      "url": "https://www.clinicadaniellerario.com.br/sobre",
      "image": "https://www.clinicadaniellerario.com.br/img/dr-daniel-lerario.jpg",
      "description": "Médico endocrinologista e metabologista com mais de 30 anos de formação e prática clínica. Mestre (1999) e Doutor (2000) pela Escola Paulista de Medicina – UNIFESP, ex-professor de Endocrinologia da Faculdade de Medicina do ABC e coordenador do Curso Anual de Atualização em Obesidade do Hospital Israelita Albert Einstein.",
      "medicalSpecialty": "https://schema.org/Endocrine",
      "gender": "Male",
      "nationality": { "@type": "Country", "name": "Brasil" },
      "worksFor": { "@id": "https://www.clinicadaniellerario.com.br/#clinica" },
      "workLocation": { "@id": "https://www.clinicadaniellerario.com.br/#clinica" },
      "identifier": [
        {
          "@type": "PropertyValue",
          "name": "CRM-SP",
          "value": "[CRM-SP 00000]"
        },
        {
          "@type": "PropertyValue",
          "name": "RQE - Endocrinologia e Metabologia",
          "value": "[RQE 00000]"
        },
        {
          "@type": "PropertyValue",
          "name": "RQE - Clínica Médica",
          "value": "[RQE 00000]"
        }
      ],
      "alumniOf": [
        {
          "@type": "CollegeOrUniversity",
          "name": "Faculdade de Medicina do ABC",
          "description": "Graduação em Medicina (1993)"
        },
        {
          "@type": "CollegeOrUniversity",
          "name": "Escola Paulista de Medicina – Universidade Federal de São Paulo (UNIFESP)",
          "description": "Residência em Clínica Médica (1994), Residência em Endocrinologia e Metabologia (1995–1996), Mestrado (1999) e Doutorado (2000)"
        }
      ],
      "hasCredential": [
        {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "degree",
          "name": "Mestre em Endocrinologia",
          "educationalLevel": "Mestrado",
          "recognizedBy": {
            "@type": "CollegeOrUniversity",
            "name": "Escola Paulista de Medicina – UNIFESP"
          }
        },
        {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "degree",
          "name": "Doutor em Endocrinologia",
          "educationalLevel": "Doutorado",
          "recognizedBy": {
            "@type": "CollegeOrUniversity",
            "name": "Escola Paulista de Medicina – UNIFESP"
          }
        },
        {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "certification",
          "name": "Título de Especialista em Endocrinologia e Metabologia",
          "recognizedBy": {
            "@type": "MedicalOrganization",
            "name": "Sociedade Brasileira de Endocrinologia e Metabologia (SBEM)"
          }
        },
        {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "certification",
          "name": "Título de Especialista em Clínica Médica",
          "recognizedBy": {
            "@type": "MedicalOrganization",
            "name": "Sociedade Brasileira de Clínica Médica (SBCM)"
          }
        }
      ],
      "memberOf": [
        {
          "@type": "MedicalOrganization",
          "name": "Sociedade Brasileira de Endocrinologia e Metabologia (SBEM)"
        },
        {
          "@type": "MedicalOrganization",
          "name": "Sociedade Brasileira de Diabetes (SBD)"
        },
        {
          "@type": "MedicalOrganization",
          "name": "Associação Brasileira para o Estudo da Obesidade e da Síndrome Metabólica (ABESO)"
        }
      ],
      "knowsAbout": [
        "Endocrinologia",
        "Metabologia",
        "Obesidade",
        "Tratamento clínico da obesidade",
        "Acompanhamento pré e pós-cirurgia bariátrica",
        "Diabetes mellitus tipo 2",
        "Pré-diabetes",
        "Resistência à insulina",
        "Síndrome metabólica",
        "Dislipidemia",
        "Prevenção cardiovascular metabólica",
        "Check-up metabólico"
      ],
      "knowsLanguage": [
        { "@type": "Language", "name": "Português", "alternateName": "pt-BR" }
      ],
      "sameAs": ["https://www.instagram.com/clinicadaniellerario"]
    }
  ]
}
```

> **Nota sobre a vivência internacional no schema.** As passagens por Joslin/Harvard, Mayo Clinic, Johns Hopkins, Steno e IDC **não foram declaradas como `alumniOf` nem como `hasCredential`**, porque foram mini-fellowships e visitas observacionais — não titulações. Declará-las como formação seria informação inverídica no grafo de entidades do Google e risco ético perante o CFM. Elas aparecem no **texto** da página `/sobre`, corretamente qualificadas, que é onde pertencem.

### 4.2 Demais blocos

Ver arquivos em `docs/schema/`.

---

## 5. Plano de Mensuração

| Evento GA4 | Gatilho | Classificação |
|---|---|---|
| `click_whatsapp` | Clique em qualquer CTA de WhatsApp | **Conversão principal** |
| `generate_lead` | Envio do formulário de contato | **Conversão principal** |
| `click_phone` | Clique em link `tel:` | Conversão secundária |
| `click_email` | Clique em link `mailto:` | Conversão secundária |
| `view_directions` | Clique em "traçar rota" | Micro-conversão |
| `faq_expand` | Abertura de item do FAQ | Engajamento |
| `scroll_75` | 75% de rolagem da página | Engajamento |
| `article_read` | 60 s + 75% de rolagem em artigo | Engajamento editorial |

**Search Console:** monitorar cobertura de indexação, Core Web Vitals, consultas de marca vs. não-marca, e o relatório de aprimoramentos de dados estruturados.

**Revisão trimestral:** posições das KWs primárias, CTR por página na SERP, conversões por página de entrada e desempenho do Google Business Profile (visualizações, cliques em rota, chamadas).
