// Genera book.html a partir de content.js — tipografía editorial premium.
const fs = require("fs");
const book = require("./content.js");

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Permite render de prueba rápido: BUILD_LIMIT=n toma solo n bloques.
const LIMIT = process.env.BUILD_LIMIT ? parseInt(process.env.BUILD_LIMIT, 10) : Infinity;

function chapterHTML(b) {
  const sub = b.subtitle
    ? `<p class="ch-sub">${esc(b.subtitle)}</p>`
    : "";
  const paras = b.body
    .map((p, i) => `<p${i === 0 ? ' class="first"' : ""}>${esc(p)}</p>`)
    .join("\n");
  return `<section class="chapter" data-theme="${b.theme}">
  <header class="ch-head">
    <div class="ch-num">${esc(b.num)}</div>
    <h2 class="ch-title">${esc(b.title)}</h2>
    ${sub}
    <div class="ch-rule" data-orn="1"></div>
  </header>
  <div class="body">
${paras}
  </div>
</section>`;
}

function partHTML(b) {
  return `<section class="part" data-theme="${b.theme}">
  <div class="part-inner">
    <div class="part-label">${esc(b.label)}</div>
    <h1 class="part-title">${esc(b.title)}</h1>
    <div class="part-rule" data-orn="2"></div>
    <p class="part-sub">${esc(b.subtitle)}</p>
  </div>
</section>`;
}

function adaptationHTML(a) {
  const rows = a.rows
    .map(
      (r) =>
        `<tr><td class="blk">${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`
    )
    .join("\n");
  return `<section class="map" data-theme="${a.theme}">
  <header class="ch-head">
    <div class="ch-num">Apéndice</div>
    <h2 class="ch-title">Mapa de adaptación</h2>
    <p class="ch-sub">manga · manhwa</p>
    <div class="ch-rule" data-orn="1"></div>
  </header>
  <div class="body">
    <p class="first">${esc(a.intro)}</p>
    <table class="adapt"><thead><tr><th>Bloque</th><th>Contenido</th></tr></thead>
    <tbody>
${rows}
    </tbody></table>
  </div>
</section>`;
}

function titleHTML(t) {
  return `<section class="title-page" data-theme="${t.theme}">
  <div class="tp-top" data-orn="tp"></div>
  <div class="tp-center">
    <h1 class="tp-title">${esc(t.title)}</h1>
    <div class="tp-arc">${esc(t.arc)}</div>
    <div class="tp-sub">${esc(t.subtitle)}</div>
  </div>
  <div class="tp-bottom" data-orn="tp"></div>
</section>`;
}

const parts = [];
parts.push(titleHTML(book.titlePage));
let n = 0;
for (const b of book.blocks) {
  if (n++ >= LIMIT) break;
  if (b.type === "part") parts.push(partHTML(b));
  else if (b.type === "chapter") parts.push(chapterHTML(b));
}
parts.push(adaptationHTML(book.adaptation));

const css = fs.readFileSync(__dirname + "/style.css", "utf8");

const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>El Creador — Arco I</title>
<style>
${css}
</style>
</head>
<body>
${parts.join("\n\n")}
</body>
</html>`;

fs.writeFileSync(__dirname + "/book.html", html, "utf8");
console.log("book.html escrito:", (html.length / 1024).toFixed(1), "KB");
