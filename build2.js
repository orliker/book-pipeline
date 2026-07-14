// =====================================================================
// build2.js — genera book2.html (edición premium completa) a partir de
// content.json + adjust.json (ajuste fino de cortes por capítulo).
// =====================================================================
const fs = require("fs");
const path = require("path");

const content = JSON.parse(fs.readFileSync(path.join(__dirname, "content.json"), "utf8"));
let adjust = {};
try { adjust = JSON.parse(fs.readFileSync(path.join(__dirname, "adjust.json"), "utf8")); } catch (e) {}

// ---------- tema de energía por capítulo (lectura de la obra) ----------
const CH_THEME = {
  1:"vacio",  2:"ether",  3:"memoria", 4:"sombra", 5:"ether",  6:"ether",
  7:"luz",    8:"ether",  9:"ether",  10:"ether", 11:"gravedad", 12:"sombra",
 13:"memoria",14:"ether", 15:"vacio", 16:"vacio", 17:"gravedad", 18:"sombra",
 19:"gravedad",20:"luz",  21:"vacio", 22:"memoria",23:"memoria", 24:"ether",
 25:"sombra", 26:"ether", 27:"ether", 28:"luz",   29:"luz",     30:"ether",
 31:"sombra", 32:"memoria",33:"vacio",34:"sombra",35:"vacio",   36:"memoria",
 37:"ether",  38:"gravedad",39:"gravedad",40:"vacio",41:"sombra",42:"vacio",
 43:"memoria",44:"ether", 45:"ether", 46:"luz",   47:"luz",     48:"gravedad",
 49:"sombra", 50:"memoria",51:"vacio",52:"ether", 53:"memoria", 54:"luz",
 55:"memoria",56:"sombra",57:"vacio", 58:"vacio", 59:"gravedad",60:"ether"
};
const TOMO_THEME = { "TOMO I": "ether", "TOMO II": "luz", "TOMO III": "vacio" };

const PAL = {
  ether:    { base: "#3e5c94", acc: "#7c9cd2" },
  vacio:    { base: "#574784", acc: "#8b6fc0" },
  luz:      { base: "#9a7a2e", acc: "#cfac5e" },
  sombra:   { base: "#55507a", acc: "#8781a8" },
  gravedad: { base: "#3d5674", acc: "#7089ab" },
  memoria:  { base: "#6e7a94", acc: "#9facc4" }
};

const esc = (s) => String(s).replace(/&(?!amp;|lt;|gt;)/g, "&amp;");

// ---------- ornamento de capítulo: los cinco pasos del Trazo de Ley ----
// intención ● · comprensión ‖ · trazo ◆ · canal ‖ · precio ○
function chOrnament(theme, big) {
  const p = PAL[theme] || PAL.ether;
  const w = big ? 240 : 200, h = 22, cy = 11, cx = w / 2;
  const lineEnd1 = cx - 34, lineStart2 = cx + 34;
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
<g opacity="0.85">
<path d="M8 ${cy} H${lineEnd1} M${lineStart2} ${cy} H${w - 8}" stroke="${p.base}" stroke-width=".7"/>
<circle cx="8" cy="${cy}" r="1" fill="${p.base}"/><circle cx="${w - 8}" cy="${cy}" r="1" fill="${p.base}"/>
<circle cx="${cx - 26}" cy="${cy}" r="1.5" fill="${p.acc}"/>
<path d="M${cx - 15} ${cy - 3} V${cy + 3}" stroke="${p.acc}" stroke-width=".7"/>
<path d="M${cx} ${cy - 5} L${cx + 5.5} ${cy} L${cx} ${cy + 5} L${cx - 5.5} ${cy} Z" fill="none" stroke="${p.base}" stroke-width=".8"/>
<circle cx="${cx}" cy="${cy}" r="1" fill="${p.acc}"/>
<path d="M${cx + 15} ${cy - 3} V${cy + 3}" stroke="${p.acc}" stroke-width=".7"/>
<circle cx="${cx + 26}" cy="${cy}" r="1.8" fill="none" stroke="${p.acc}" stroke-width=".7"/>
</g></svg>`;
}

// ------------------------------ secciones ------------------------------
const out = [];

// PORTADA
out.push(`<section class="cover" data-theme="ether"><img src="cover.png" alt="El Creador — portada"></section>`);

// LEGAL
out.push(`<section class="legal front t-ether" data-theme="ether">
  <div class="legal-inner">
    <p class="legal-title">EL CREADOR</p>
    <p class="legal-arc t-ether" style="color:#3e5c94">Arco I &middot; El Ni&ntilde;o de N&eacute;bira</p>
    <p class="legal-author">Alexander Brice&ntilde;o</p>
    <div class="legal-sep"></div>
    <p class="strong">&copy; 2026 Alexander Brice&ntilde;o. Todos los derechos reservados.</p>
    <p>Esta obra, incluidos su texto, personajes, nombres, universo, sistema m&aacute;gico, portada y elementos visuales, est&aacute; protegida por las leyes de derecho de autor y propiedad intelectual aplicables.</p>
    <p>Queda prohibida la reproducci&oacute;n, distribuci&oacute;n, comunicaci&oacute;n p&uacute;blica, adaptaci&oacute;n, traducci&oacute;n, almacenamiento o transmisi&oacute;n total o parcial de esta publicaci&oacute;n por cualquier medio, sin la autorizaci&oacute;n previa y por escrito del titular de los derechos.</p>
    <p>La utilizaci&oacute;n no autorizada de esta obra o de cualquiera de sus elementos podr&aacute; dar lugar a acciones legales civiles y/o penales conforme a la legislaci&oacute;n vigente.</p>
    <p class="strong">Primera edici&oacute;n de publicaci&oacute;n.</p>
    <p class="ed">Edici&oacute;n definitiva del Arco I</p>
  </div>
</section>`);

// PORTADILLA
out.push(`<section class="halftitle front t-ether" data-theme="ether">
  <div class="ht-inner">
    <h1 class="ht-title">EL CREADOR</h1>
    <p class="ht-arc" style="color:#3e5c94">Arco I: El Ni&ntilde;o de N&eacute;bira</p>
    <p class="ht-author">Alexander Brice&ntilde;o</p>
    <div class="ht-sep"></div>
    <p class="ht-epi">Un ni&ntilde;o capaz de negar las leyes del mundo debe aprender a controlarse antes de que el sistema que las escribi&oacute; decida controlarlo a &eacute;l.</p>
  </div>
</section>`);

// ÍNDICE (2 páginas · 2 columnas · 15 entradas por columna)
const chapters = content.blocks.filter((b) => b.type === "chapter");
function tocEntries(list) {
  return list.map((c) =>
    `<li><a href="#ch-${c.num}"><span class="toc-num">${c.num}.</span><span class="toc-t">${esc(c.title)}</span><span class="toc-dots"></span></a></li>`
  ).join("\n");
}
function tocPage(title, a, b) {
  return `<section class="toc front t-ether" data-theme="ether">
  <h2>${title}</h2>
  <div class="toc-cols">
    <div class="toc-col"><ul>${tocEntries(a)}</ul></div>
    <div class="toc-col"><ul>${tocEntries(b)}</ul></div>
  </div>
</section>`;
}
out.push(tocPage("CONTENIDO", chapters.slice(0, 15), chapters.slice(15, 30)));
out.push(tocPage("CONTENIDO &middot; CONTINUACI&Oacute;N", chapters.slice(30, 45), chapters.slice(45, 60)));

// TOMOS + CAPÍTULOS
for (const b of content.blocks) {
  if (b.type === "tomo") {
    const th = TOMO_THEME[b.label] || "ether";
    out.push(`<section class="tomo t-${th}" data-theme="${th}">
  <div class="tomo-inner">
    <div class="tomo-label">${esc(b.label)}</div>
    <h1 class="tomo-title">${esc(b.title)}</h1>
    <div class="tomo-orn">${chOrnament(th, true)}</div>
    <p class="tomo-epi">${esc(b.epigraph)}</p>
  </div>
</section>`);
  } else if (b.type === "chapter") {
    const th = CH_THEME[b.num] || "ether";
    const paras = b.paras
      .map((p) => `<p${p.c === "q" ? ' class="q"' : ""}>${p.h}</p>`)
      .join("\n");
    out.push(`<section class="chapter t-${th}" id="ch-${b.num}" data-ch="${b.num}" data-theme="${th}">
  <header class="ch-head">
    <div class="ch-num">Cap&iacute;tulo ${b.num}</div>
    <h2 class="ch-title">${esc(b.title)}</h2>
    <div class="ch-orn">${chOrnament(th, false)}</div>
  </header>
  <div class="body">
${paras}
  </div>
</section>`);
  }
}

// PÁGINA FINAL
out.push(`<section class="fin t-ether" data-theme="ether">
  <div class="fin-inner">
    <div class="fin-label">FIN DEL ARCO I</div>
    <h1 class="fin-title">EL CREADOR</h1>
    <p class="fin-sub">El Ni&ntilde;o de N&eacute;bira</p>
    <div class="fin-orn">${chOrnament("ether", true)}</div>
    <p>Historia creada y escrita por <strong>Alexander Brice&ntilde;o</strong>.</p>
    <p>La historia continuar&aacute;.</p>
    <p class="small">&copy; 2026 Alexander Brice&ntilde;o. Todos los derechos reservados.<br>
    Queda prohibida la reproducci&oacute;n o distribuci&oacute;n no autorizada de esta obra.</p>
  </div>
</section>`);

// ---------- CSS: base + ajustes por capítulo ----------
const css = fs.readFileSync(path.join(__dirname, "style2.css"), "utf8");
const BASE = { lh: 16.6, ps: 0.46, hp: 34 };
let tune = "";
for (const [num, a] of Object.entries(adjust)) {
  const lh = (BASE.lh * (a.lh ?? 1)).toFixed(2);
  const ps = (BASE.ps * (a.ps ?? 1)).toFixed(3);
  const hp = (BASE.hp * (a.hp ?? 1)).toFixed(1);
  tune += `section[data-ch="${num}"]{ --lh:${lh}pt; --ps:${ps}em; --hp:${hp}pt; }\n`;
}

const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>El Creador — Arco I · El Niño de Nébira</title>
<style>
${css}
/* ---- ajuste fino de cortes por capítulo (generado por fit.js) ---- */
${tune}
</style>
<script>
window.PagedConfig = { auto: true, after: function(flow){ window.__pagedDone = flow.total; } };
</script>
<script src="./node_modules/pagedjs/dist/paged.polyfill.js"></script>
<script src="./deco2.js"></script>
</head>
<body>
${out.join("\n\n")}
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, "book2.html"), html, "utf8");
console.log("book2.html:", (html.length / 1024).toFixed(0), "KB ·", chapters.length, "capítulos · ajustes:", Object.keys(adjust).length);
