#!/usr/bin/env python3
"""
Gerador estático do site da Clínica Daniel Lerario.

Sem dependências. Executa com `python3 build.py` e escreve em `site/`,
que é o diretório de saída publicado no Cloudflare Pages.

O conteúdo de cada página vive em `src/pages/<slug>.html` (apenas o corpo).
Este arquivo monta o invólucro comum: <head>, cabeçalho, rodapé e JSON-LD.
"""

import json
import re
import shutil
from datetime import date
from pathlib import Path

ROOT = Path(__file__).parent
SRC = ROOT / "src"
OUT = ROOT / "site"

# --------------------------------------------------------------------------
# Configuração
# --------------------------------------------------------------------------

# Domínio de produção. Trocar quando o domínio definitivo for apontado.
ORIGIN = "https://clinicadaniellerario.pages.dev"

# Enquanto False, todas as páginas saem com noindex e o aviso de pré-lançamento
# aparece no topo. Virar para True somente após (a) preencher os dados pendentes
# e (b) aprovação médica documentada do conteúdo clínico. Ver docs/06.
INDEXABLE = False

BUILD_DATE = date.today().isoformat()

# Dados ainda não fornecidos pela clínica. Preencher aqui — os valores são
# injetados em todas as páginas de uma só vez. Enquanto começarem com "[",
# são renderizados com destaque visual de pendência.
DATA = {
    "CRM": "[CRM-SP 00000]",
    "RQE_ENDO": "[RQE 00000]",
    "RQE_CLIN": "[RQE 00000]",
    "ENDERECO": "[Endereço completo]",
    "BAIRRO": "[Bairro]",
    "CEP": "[CEP]",
    "TELEFONE": "[(11) 0000-0000]",
    "WHATSAPP_URL": "#agendamento",
    "EMAIL": "[contato@dominio.com.br]",
    "HORARIO": "[Segunda a sexta, 00h às 00h]",
    "INSTAGRAM": "https://www.instagram.com/clinicadaniellerario",
}

NAV = [
    ("/sobre/", "Sobre"),
    ("/areas-de-atuacao/", "Áreas de Atuação"),
    ("/contato/", "Contato"),
]

AREAS = [
    ("/areas-de-atuacao/obesidade/", "Obesidade e Acompanhamento Bariátrico"),
    ("/areas-de-atuacao/diabetes/", "Diabetes e Resistência à Insulina"),
    ("/areas-de-atuacao/sindrome-metabolica/", "Síndrome Metabólica"),
    ("/areas-de-atuacao/check-up-metabolico/", "Check-up Metabólico"),
]

# --------------------------------------------------------------------------
# Páginas
# --------------------------------------------------------------------------
# slug: caminho de saída ("" = raiz). Cada entrada aponta para
# src/pages/<file>.html e define <title>, meta description e migalhas.

PAGES = [
    {
        "file": "index", "path": "",
        "title": "Endocrinologista em São Paulo | Dr. Daniel Lerario",
        "desc": "Endocrinologista e metabologista em São Paulo. Dr. Daniel Lerario, "
                "Mestre e Doutor pela UNIFESP, atende obesidade, diabetes e síndrome metabólica.",
        "schema": ["graph", "faq-home"], "crumbs": [], "prio": "1.0",
    },
    {
        "file": "sobre", "path": "sobre",
        "title": "Dr. Daniel Lerario | Endocrinologista e Metabologista",
        "desc": "Mestre e Doutor pela UNIFESP e coordenador do Curso de Atualização em "
                "Obesidade do Einstein. Conheça a trajetória e a formação do Dr. Daniel Lerario.",
        "schema": ["graph"], "crumbs": [("Sobre", None)], "prio": "0.9",
    },
    {
        "file": "areas-de-atuacao", "path": "areas-de-atuacao",
        "title": "Áreas de Atuação | Dr. Daniel Lerario",
        "desc": "Obesidade, diabetes, resistência à insulina, síndrome metabólica e check-up "
                "metabólico. Conheça as áreas de atuação clínica do Dr. Daniel Lerario.",
        "schema": [], "crumbs": [("Áreas de Atuação", None)], "prio": "0.8",
    },
    {
        "file": "obesidade", "path": "areas-de-atuacao/obesidade",
        "title": "Tratamento Clínico da Obesidade em SP | Dr. Lerario",
        "desc": "Tratamento clínico da obesidade com investigação das causas e plano "
                "individualizado. Acompanhamento pré e pós-cirurgia bariátrica em São Paulo.",
        "schema": ["obesidade"],
        "crumbs": [("Áreas de Atuação", "/areas-de-atuacao/"), ("Obesidade", None)], "prio": "0.9",
    },
    {
        "file": "diabetes", "path": "areas-de-atuacao/diabetes",
        "title": "Endocrinologista para Diabetes em SP | Dr. Lerario",
        "desc": "Tratamento de diabetes, pré-diabetes e resistência à insulina em São Paulo, "
                "com metas individualizadas e prevenção de complicações crônicas.",
        "schema": [],
        "crumbs": [("Áreas de Atuação", "/areas-de-atuacao/"), ("Diabetes", None)], "prio": "0.9",
    },
    {
        "file": "sindrome-metabolica", "path": "areas-de-atuacao/sindrome-metabolica",
        "title": "Síndrome Metabólica: Tratamento em São Paulo",
        "desc": "Diagnóstico e tratamento da síndrome metabólica com avaliação integrada do "
                "risco cardiovascular. Consulta com endocrinologista em São Paulo.",
        "schema": [],
        "crumbs": [("Áreas de Atuação", "/areas-de-atuacao/"), ("Síndrome Metabólica", None)],
        "prio": "0.9",
    },
    {
        "file": "check-up-metabolico", "path": "areas-de-atuacao/check-up-metabolico",
        "title": "Check-up Metabólico em São Paulo | Dr. Lerario",
        "desc": "Avaliação metabólica estruturada com exames dirigidos ao seu perfil de risco "
                "e devolutiva médica detalhada. Medicina preventiva com base em evidência.",
        "schema": [],
        "crumbs": [("Áreas de Atuação", "/areas-de-atuacao/"), ("Check-up Metabólico", None)],
        "prio": "0.9",
    },
    {
        "file": "contato", "path": "contato",
        "title": "Contato e Agendamento | Dr. Daniel Lerario",
        "desc": "Agende sua consulta com o Dr. Daniel Lerario, endocrinologista em São Paulo. "
                "Endereço, horários de atendimento e canais de contato da clínica.",
        "schema": ["graph"], "crumbs": [("Contato", None)], "prio": "0.8",
    },
    {
        "file": "aviso-medico", "path": "aviso-medico",
        "title": "Aviso Médico | Dr. Daniel Lerario",
        "desc": "Escopo, limites e finalidade do conteúdo publicado neste site.",
        "schema": [], "crumbs": [("Aviso Médico", None)], "prio": "0.3",
    },
    {
        "file": "politica-de-privacidade", "path": "politica-de-privacidade",
        "title": "Política de Privacidade | Dr. Daniel Lerario",
        "desc": "Como os dados pessoais são tratados neste site, conforme a Lei Geral de "
                "Proteção de Dados (LGPD).",
        "schema": [], "crumbs": [("Política de Privacidade", None)], "prio": "0.3",
    },
    {
        "file": "404", "path": "404", "standalone_404": True,
        "title": "Página não encontrada | Dr. Daniel Lerario",
        "desc": "A página buscada não foi encontrada.",
        "schema": [], "crumbs": [], "prio": None,
    },
]

# --------------------------------------------------------------------------
# Invólucro
# --------------------------------------------------------------------------

CHECK = ('<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">'
         '<path d="M2 7.5 5.5 11 12 3.5" stroke="currentColor" stroke-width="1.8" '
         'stroke-linecap="round" stroke-linejoin="round"/></svg>')

ARROW = ('<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">'
         '<path d="M3 7h8m0 0L7.5 3.5M11 7l-3.5 3.5" stroke="currentColor" '
         'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>')

PRE_BANNER = """<div class="pre"><div class="wrap">
<b>Versão de pré-lançamento.</b> Os campos destacados aguardam os dados da clínica e o
conteúdo clínico aguarda aprovação médica formal. Esta versão não é indexada por buscadores.
</div></div>"""

LAYOUT = """<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{canonical}">
{robots}
<meta name="author" content="Dr. Daniel Lerario">
<meta property="og:type" content="{og_type}">
<meta property="og:site_name" content="Clínica Daniel Lerario">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{canonical}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1e2427">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lora:wght@500;600&display=swap">
<link rel="stylesheet" href="/assets/styles.css?v={ver}">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
{schema}
</head>
<body>
<a class="skip" href="#main">Ir para o conteúdo</a>
{pre}
<header class="hdr">
  <div class="wrap hdr__in">
    <a class="brand" href="/">
      <span class="brand__k">Clínica</span>
      <span class="brand__n">Daniel Lerario</span>
    </a>
    <button class="burger" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav class="nav" id="nav" aria-label="Navegação principal">
      {nav}
      <a class="btn btn--pri btn--sm nav__cta" href="{wa}">Agendar consulta</a>
    </nav>
  </div>
</header>
{crumbs}
<main id="main">
{body}
</main>
<footer class="ft">
  <div class="wrap">
    <div class="ft__grid">
      <div class="ft__brand">
        <h2 class="sr-only">Identificação profissional</h2>
        <span class="brand__k">Clínica</span><br>
        <span class="brand__n">Daniel Lerario</span>
        <p class="ft__id">
          Dr. Daniel Lerario<br>
          Médico Endocrinologista e Metabologista<br>
          {CRM}<br>
          Endocrinologia e Metabologia: {RQE_ENDO}<br>
          Clínica Médica: {RQE_CLIN}
        </p>
      </div>
      <div>
        <h3>Navegação</h3>
        <ul>
          <li><a href="/">Início</a></li>
          <li><a href="/sobre/">Sobre o Dr. Daniel</a></li>
          <li><a href="/areas-de-atuacao/">Áreas de Atuação</a></li>
          <li><a href="/contato/">Contato</a></li>
        </ul>
      </div>
      <div>
        <h3>Áreas de Atuação</h3>
        <ul>{areas}</ul>
      </div>
      <div>
        <h3>Contato</h3>
        <ul>
          <li>{ENDERECO}<br>{BAIRRO}, São Paulo – SP<br>{CEP}</li>
          <li>{TELEFONE}</li>
          <li>{EMAIL}</li>
          <li>{HORARIO}</li>
          <li><a href="{INSTAGRAM}" rel="noopener">@clinicadaniellerario</a></li>
        </ul>
      </div>
    </div>
    <div class="ft__bar">
      <span>© {year} Clínica Daniel Lerario. Todos os direitos reservados.</span>
      <span>Diretor Técnico Médico: Dr. Daniel Lerario — {CRM}</span>
      <span>
        <a href="/politica-de-privacidade/">Política de Privacidade</a> ·
        <a href="/aviso-medico/">Aviso Médico</a>
      </span>
    </div>
  </div>
  <div class="ft__disc"><div class="wrap">
    O conteúdo deste site tem finalidade exclusivamente informativa e educativa e não
    substitui a consulta, o diagnóstico ou o tratamento médico individualizado. Resultados
    de tratamento variam conforme as características clínicas de cada paciente. Em caso de
    dúvida sobre sua saúde, procure atendimento médico.
  </div></div>
</footer>
<div class="dock"><a class="btn btn--pri" href="{wa}">Agendar consulta pelo WhatsApp</a></div>
<script>
(function(){{
  var b=document.querySelector('.burger'),n=document.getElementById('nav');
  if(!b||!n)return;
  var mq=window.matchMedia('(max-width:1000px)');
  function sync(){{ n.hidden=mq.matches; b.setAttribute('aria-expanded','false'); }}
  sync(); mq.addEventListener('change',sync);
  b.addEventListener('click',function(){{
    var open=n.hidden; n.hidden=!open; b.setAttribute('aria-expanded',String(open));
  }});
}})();
</script>
</body>
</html>
"""


def placeholders(html: str) -> str:
    """Substitui [[TOKEN]] pelo dado real, destacando o que ainda está pendente."""
    def sub(m):
        key = m.group(1)
        val = DATA.get(key, "")
        if key in ("WHATSAPP_URL", "INSTAGRAM"):
            return val
        if val.startswith("["):
            return f'<span class="ph-data" title="Dado pendente de preenchimento">{val}</span>'
        return val
    return re.sub(r"\[\[([A-Z_]+)\]\]", sub, html)


def build_nav(current: str) -> str:
    out = []
    for href, label in NAV:
        cur = ' aria-current="page"' if current.startswith(href.strip("/")) and href != "/" else ""
        out.append(f'<a href="{href}"{cur}>{label}</a>')
    return "\n      ".join(out)


def build_crumbs(crumbs) -> str:
    if not crumbs:
        return ""
    items = ['<li><a href="/">Início</a></li>']
    for label, href in crumbs:
        items.append(f'<li><a href="{href}">{label}</a></li>' if href else f"<li>{label}</li>")
    return ('<div class="bc"><div class="wrap"><nav aria-label="Trilha de navegação">'
            f'<ol>{"".join(items)}</ol></nav></div></div>')


def crumb_schema(page) -> dict | None:
    if not page["crumbs"]:
        return None
    items = [{"@type": "ListItem", "position": 1, "name": "Início", "item": ORIGIN + "/"}]
    for i, (label, href) in enumerate(page["crumbs"], start=2):
        entry = {"@type": "ListItem", "position": i, "name": label}
        if href:
            entry["item"] = ORIGIN + href
        items.append(entry)
    return {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": items}


def load_schema(name: str) -> dict:
    mapping = {
        "graph": "docs/schema/physician-medicalbusiness.jsonld",
        "faq-home": "docs/schema/faqpage-home.jsonld",
        "obesidade": "docs/schema/medicalwebpage-obesidade.jsonld",
    }
    raw = (ROOT / mapping[name]).read_text(encoding="utf-8")
    # O domínio real substitui o placeholder usado na documentação.
    raw = raw.replace("https://www.clinicadaniellerario.com.br", ORIGIN)
    return json.loads(raw)


def main() -> None:
    if OUT.exists():
        shutil.rmtree(OUT)
    (OUT / "assets").mkdir(parents=True)

    shutil.copy(SRC / "styles.css", OUT / "assets" / "styles.css")
    (OUT / "assets" / "favicon.svg").write_text(FAVICON, encoding="utf-8")
    ver = str(abs(hash((SRC / "styles.css").read_text(encoding="utf-8"))))[:8]

    urls = []
    for page in PAGES:
        body = (SRC / "pages" / f"{page['file']}.html").read_text(encoding="utf-8")
        path = page["path"]
        canonical = f"{ORIGIN}/" if not path else f"{ORIGIN}/{path}/"

        blocks = [load_schema(s) for s in page["schema"]]
        cs = crumb_schema(page)
        if cs:
            blocks.append(cs)
        schema_html = "\n".join(
            '<script type="application/ld+json">'
            + json.dumps(b, ensure_ascii=False, separators=(",", ":"))
            + "</script>"
            for b in blocks
        )

        html = LAYOUT.format(
            title=page["title"], desc=page["desc"], canonical=canonical, ver=ver,
            robots="" if INDEXABLE else '<meta name="robots" content="noindex, nofollow">',
            og_type="website" if not path else "article",
            schema=schema_html,
            pre="" if INDEXABLE else PRE_BANNER,
            nav=build_nav(path), crumbs=build_crumbs(page["crumbs"]), body=body,
            areas="".join(f'<li><a href="{h}">{l}</a></li>' for h, l in AREAS),
            year=date.today().year,
            wa=DATA["WHATSAPP_URL"], CRM=DATA["CRM"],
            RQE_ENDO=DATA["RQE_ENDO"], RQE_CLIN=DATA["RQE_CLIN"],
            ENDERECO=DATA["ENDERECO"], BAIRRO=DATA["BAIRRO"], CEP=DATA["CEP"],
            TELEFONE=DATA["TELEFONE"], EMAIL=DATA["EMAIL"], HORARIO=DATA["HORARIO"],
            INSTAGRAM=DATA["INSTAGRAM"],
        )
        html = placeholders(html)

        if page.get("standalone_404"):
            dest = OUT / "404.html"
        else:
            dest = OUT / path / "index.html" if path else OUT / "index.html"
            dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(html, encoding="utf-8")

        if page["prio"]:
            urls.append((canonical, page["prio"]))
        print(f"  {dest.relative_to(ROOT)}  ({len(html):,} bytes)")

    entries = "\n".join(
        f"  <url><loc>{u}</loc><lastmod>{BUILD_DATE}</lastmod>"
        f"<priority>{p}</priority></url>" for u, p in urls
    )
    (OUT / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        f"{entries}\n</urlset>\n", encoding="utf-8")

    (OUT / "robots.txt").write_text(
        ("User-agent: *\nAllow: /\n" if INDEXABLE else "User-agent: *\nDisallow: /\n")
        + f"\nSitemap: {ORIGIN}/sitemap.xml\n", encoding="utf-8")

    (OUT / "_headers").write_text(HEADERS, encoding="utf-8")
    (OUT / "_redirects").write_text(REDIRECTS, encoding="utf-8")

    print(f"\n{len(PAGES)} páginas · sitemap com {len(urls)} URLs · "
          f"indexável: {INDEXABLE}")


FAVICON = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
<rect width="32" height="32" rx="4" fill="#1e2427"/>
<text x="16" y="22" font-family="Georgia,serif" font-size="17" font-weight="600"
      fill="#c9b26b" text-anchor="middle">L</text>
</svg>
"""

HEADERS = """/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), microphone=(), camera=(), interest-cohort=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains

/assets/*
  Cache-Control: public, max-age=31536000, immutable
"""

REDIRECTS = """# Variações sem barra final e caminhos antigos.
/areas-de-atuacao/obesidade.html   /areas-de-atuacao/obesidade/   301
/index.html                        /                              301
/home                              /                              301
/sobre.html                        /sobre/                        301
"""

if __name__ == "__main__":
    main()
