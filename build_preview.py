#!/usr/bin/env python3
"""
Empacota as 11 páginas do site em um único arquivo HTML, com roteamento
client-side por hash, para uso como preview compartilhável.

Reaproveita a mesma fonte de `build.py` — os corpos de página, a folha de
estilo e o dicionário DATA — de modo que o preview nunca divirja do site.

Uso:  python3 build_preview.py   ->  preview/clinica-daniel-lerario.html
"""

import re
from pathlib import Path

import build as B

ROOT = Path(__file__).parent
OUT = ROOT / "preview"


def route_of(path: str) -> str:
    """'' -> '/', 'areas-de-atuacao/obesidade' -> '/areas-de-atuacao/obesidade'"""
    return "/" + path if path else "/"


def to_hash(href: str) -> str:
    """Converte um link interno absoluto no hash equivalente."""
    h = "/" + href.strip("/")
    return "#" + ("/" if h == "/" else h)


def rewrite_links(html: str) -> str:
    known = {route_of(p["path"]) for p in B.PAGES if not p.get("standalone_404")}

    def sub(m):
        href = m.group(1)
        if href.startswith(("http", "#", "mailto:", "tel:")):
            return m.group(0)
        norm = "/" + href.strip("/") if href != "/" else "/"
        if norm in known:
            return f'href="{to_hash(href)}"'
        return m.group(0)

    return re.sub(r'href="([^"]+)"', sub, html)


def crumbs_html(page) -> str:
    if not page["crumbs"]:
        return ""
    items = ['<li><a href="#/">Início</a></li>']
    for label, href in page["crumbs"]:
        items.append(
            f'<li><a href="{to_hash(href)}">{label}</a></li>' if href else f"<li>{label}</li>"
        )
    return ('<div class="bc"><div class="wrap"><nav aria-label="Trilha de navegação">'
            f'<ol>{"".join(items)}</ol></nav></div></div>')


def main() -> None:
    OUT.mkdir(exist_ok=True)
    css = (ROOT / "src" / "styles.css").read_text(encoding="utf-8")

    routes, nav_items = [], []
    for page in B.PAGES:
        if page.get("standalone_404"):
            continue
        body = (ROOT / "src" / "pages" / f"{page['file']}.html").read_text(encoding="utf-8")
        r = route_of(page["path"])
        routes.append(
            f'<section class="route" id="r-{page["path"] or "home"}" '
            f'data-route="{r}" data-title="{page["title"]}" hidden>'
            f'{crumbs_html(page)}{body}</section>'
        )

    for href, label in B.NAV:
        nav_items.append(f'<a href="{to_hash(href)}" data-nav="{"/" + href.strip("/")}">{label}</a>')

    areas = "".join(
        f'<li><a href="{to_hash(h)}">{l}</a></li>' for h, l in B.AREAS
    )

    doc = TEMPLATE.format(
        css=css,
        nav="\n        ".join(nav_items),
        routes="\n".join(routes),
        areas=areas,
        year=2026,
        wa=B.DATA["WHATSAPP_URL"], insta=B.DATA["INSTAGRAM"],
        CRM=B.DATA["CRM"], RQE_ENDO=B.DATA["RQE_ENDO"], RQE_CLIN=B.DATA["RQE_CLIN"],
        ENDERECO=B.DATA["ENDERECO"], BAIRRO=B.DATA["BAIRRO"], CEP=B.DATA["CEP"],
        TELEFONE=B.DATA["TELEFONE"], EMAIL=B.DATA["EMAIL"], HORARIO=B.DATA["HORARIO"],
    )
    doc = rewrite_links(doc)
    doc = B.placeholders(doc)

    dest = OUT / "clinica-daniel-lerario.html"
    dest.write_text(doc, encoding="utf-8")
    print(f"{dest}  ({len(doc):,} bytes, {len(routes)} rotas)")


TEMPLATE = """<title>Clínica Daniel Lerario</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lora:wght@500;600&display=swap">
<style>
{css}

/* ---- Ajustes específicos do preview em arquivo único ---- */
.route[hidden]{{display:none!important}}
.pv{{background:#2f2a18;color:#e9dfba;font-size:.84rem;padding:.75rem 0;line-height:1.55}}
.pv b{{color:#fff}}
@media (max-width:760px){{.pv{{font-size:.76rem}}}}
</style>

<div class="pv"><div class="wrap">
  <b>Preview do site — versão de pré-lançamento.</b>
  As 11 páginas estão reunidas neste arquivo único para facilitar a revisão; no site publicado
  cada uma tem URL própria. Os campos destacados aguardam os dados da clínica e o conteúdo
  clínico aguarda aprovação médica formal.
</div></div>

<header class="hdr">
  <div class="wrap hdr__in">
    <a class="brand" href="#/">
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

<main id="main">
{routes}
</main>

<footer class="ft">
  <div class="wrap">
    <div class="ft__grid">
      <div class="ft__brand">
        <h2 class="sr-only">Identificação profissional</h2>
        <span class="brand__k">Clínica</span><br>
        <span class="brand__n">Daniel Lerario</span>
        <p class="ft__id">
          Dr. Daniel Lerario<br>Médico Endocrinologista e Metabologista<br>
          {CRM}<br>Endocrinologia e Metabologia: {RQE_ENDO}<br>Clínica Médica: {RQE_CLIN}
        </p>
      </div>
      <div><h3>Navegação</h3><ul>
        <li><a href="#/">Início</a></li>
        <li><a href="#/sobre">Sobre o Dr. Daniel</a></li>
        <li><a href="#/areas-de-atuacao">Áreas de Atuação</a></li>
        <li><a href="#/contato">Contato</a></li>
      </ul></div>
      <div><h3>Áreas de Atuação</h3><ul>{areas}</ul></div>
      <div><h3>Contato</h3><ul>
        <li>{ENDERECO}<br>{BAIRRO}, São Paulo – SP<br>{CEP}</li>
        <li>{TELEFONE}</li><li>{EMAIL}</li><li>{HORARIO}</li>
        <li><a href="{insta}" rel="noopener">@clinicadaniellerario</a></li>
      </ul></div>
    </div>
    <div class="ft__bar">
      <span>© {year} Clínica Daniel Lerario. Todos os direitos reservados.</span>
      <span>Diretor Técnico Médico: Dr. Daniel Lerario — {CRM}</span>
      <span><a href="#/politica-de-privacidade">Política de Privacidade</a> ·
            <a href="#/aviso-medico">Aviso Médico</a></span>
    </div>
  </div>
  <div class="ft__disc"><div class="wrap">
    O conteúdo deste site tem finalidade exclusivamente informativa e educativa e não substitui
    a consulta, o diagnóstico ou o tratamento médico individualizado. Resultados de tratamento
    variam conforme as características clínicas de cada paciente. Em caso de dúvida sobre sua
    saúde, procure atendimento médico.
  </div></div>
</footer>

<div class="dock"><a class="btn btn--pri" href="{wa}">Agendar consulta pelo WhatsApp</a></div>

<script>
(function(){{
  var routes=[].slice.call(document.querySelectorAll('.route'));
  var navs=[].slice.call(document.querySelectorAll('[data-nav]'));
  var burger=document.querySelector('.burger'), nav=document.getElementById('nav');

  function show(path){{
    var hit=routes.filter(function(r){{return r.dataset.route===path;}})[0]||routes[0];
    routes.forEach(function(r){{r.hidden=(r!==hit);}});
    document.title=hit.dataset.title;
    navs.forEach(function(a){{
      var on=hit.dataset.route.indexOf(a.dataset.nav)===0;
      if(on){{a.setAttribute('aria-current','page');}} else {{a.removeAttribute('aria-current');}}
    }});
    var h=hit.querySelector('h1'); if(h){{h.setAttribute('tabindex','-1'); h.focus({{preventScroll:true}});}}
    window.scrollTo(0,0);
  }}

  function current(){{
    var h=location.hash.replace(/^#/,'');
    return h && h.charAt(0)==='/' ? h.replace(/\\/$/,'')||'/' : '/';
  }}

  window.addEventListener('hashchange',function(){{show(current());}});

  // Fecha o menu mobile ao navegar.
  document.addEventListener('click',function(e){{
    var a=e.target.closest('a[href^="#/"]'); if(!a) return;
    if(window.matchMedia('(max-width:1000px)').matches && nav){{
      nav.hidden=true; if(burger) burger.setAttribute('aria-expanded','false');
    }}
  }});

  if(burger&&nav){{
    var mq=window.matchMedia('(max-width:1000px)');
    var sync=function(){{nav.hidden=mq.matches; burger.setAttribute('aria-expanded','false');}};
    sync(); mq.addEventListener('change',sync);
    burger.addEventListener('click',function(){{
      var open=nav.hidden; nav.hidden=!open; burger.setAttribute('aria-expanded',String(open));
    }});
  }}

  show(current());
}})();
</script>
"""

if __name__ == "__main__":
    main()
