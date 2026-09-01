# Deploy — Cloudflare Pages

O site é estático puro: HTML, uma folha de estilo e nenhum JavaScript de terceiros.
O diretório **`site/`** já está versionado construído, então **o deploy não exige
etapa de build**.

---

## Estado atual

| Item | Estado |
|---|---|
| Páginas geradas | 11 (Home, Sobre, hub + 4 áreas de atuação, Contato, Aviso Médico, Privacidade, 404) |
| Indexação | **Bloqueada** — `noindex` em todas as páginas e `Disallow: /` no `robots.txt` |
| Aviso de pré-lançamento | Visível no topo de todas as páginas |
| Dados da clínica | Placeholders destacados em amarelo (CRM, RQE, endereço, telefone, horários) |
| Conteúdo clínico | **Pendente de aprovação médica formal** |

> A indexação está deliberadamente bloqueada. Um site médico não deve ser
> indexado antes de ter CRM/RQE reais publicados e o conteúdo clínico aprovado
> pelo médico responsável. Ver `docs/06-compliance-cfm-codame.md`.

---

## Opção 1 — Integração com Git (recomendada)

No painel do Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**.

| Campo | Valor |
|---|---|
| Repositório | `MarkSaintB20/Espa-o-MIND` |
| Branch de produção | `main` (ou a branch desta entrega, para preview) |
| Framework preset | **None** |
| Build command | *(deixar vazio)* |
| Build output directory | `site` |
| Root directory | `/` |

Cada push passa a gerar um deploy automaticamente.

### Se preferir que o Cloudflare rode o build

| Campo | Valor |
|---|---|
| Build command | `python3 build.py` |
| Build output directory | `site` |

Nesse caso, remova `site/` do versionamento e adicione-o ao `.gitignore`.

## Opção 2 — Preview em arquivo único (sem deploy)

Para revisão e aprovação do conteúdo antes de qualquer publicação, `build_preview.py`
empacota as 11 páginas em um HTML único com roteamento por hash:

```bash
python3 build_preview.py   # -> preview/clinica-daniel-lerario.html
```

Reaproveita as mesmas fontes de `build.py`, então o preview nunca diverge do site.
Serve para enviar ao médico responsável e destravar a aprovação clínica, que é o
pré-requisito real do lançamento.

## Opção 3 — CLI

```bash
npx wrangler pages deploy site --project-name=clinica-daniel-lerario
```

Exige `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID` no ambiente.

---

## Domínio próprio

Após o primeiro deploy, em **Custom domains**, aponte o domínio definitivo.
Em seguida, atualize `ORIGIN` no topo de `build.py` e rode `python3 build.py`
novamente — a constante alimenta as URLs canônicas, o `sitemap.xml`, o
`robots.txt` e todos os blocos JSON-LD de uma só vez.

---

## Checklist para tirar do pré-lançamento

1. Preencher o dicionário `DATA` em `build.py` com CRM, RQE, endereço, telefone,
   e-mail, horários e a URL real do WhatsApp.
2. Trocar `ORIGIN` pelo domínio definitivo.
3. Substituir os retratos: `site/assets/dr-daniel-lerario.jpg` e
   `dr-daniel-lerario-consultorio.jpg` (WebP, com `width`/`height` explícitos).
4. Incorporar o mapa na página de contato, com carregamento diferido.
5. Rodar o checklist completo de `docs/06-compliance-cfm-codame.md`.
6. Obter **aprovação médica documentada** do conteúdo clínico.
7. Só então: `INDEXABLE = True` em `build.py`, `python3 build.py`, commit e deploy.
8. Após a publicação, submeter o `sitemap.xml` no Google Search Console e validar
   os dados estruturados no Rich Results Test.

---

## Cabeçalhos e redirecionamentos

`site/_headers` e `site/_redirects` são lidos automaticamente pelo Cloudflare Pages.
Os cabeçalhos aplicam `nosniff`, `X-Frame-Options`, `Referrer-Policy`,
`Permissions-Policy`, HSTS e cache imutável de um ano para `/assets/*`.

---

## Estrutura do repositório

```
build.py                  gerador estático (sem dependências)
src/styles.css            folha de estilo única
src/pages/*.html          corpo de cada página
site/                     saída publicada  ← diretório de deploy
docs/                     planejamento de arquitetura, conteúdo e SEO
```
