// =====================================================================
// fit.js — motor anti-páginas-vacías.
// Itera: build2 → render(medición) → ajusta interlineado/espaciado por
// capítulo hasta que la última página de cada capítulo quede bien llena
// (o el capítulo pierda la página sobrante). Luego imprime el PDF final.
//
// Regla: cada capítulo abre en página nueva; su ÚLTIMA página debe tener
// un llenado >= MIN_FILL. Si el sobrante es pequeño se COMPRIME el
// capítulo (para eliminar la página coja); si no, se RESPIRA (se
// estira el interlineado para que la última página quede poblada).
// =====================================================================
const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const MIN_FILL = 0.30;      // llenado mínimo aceptable de la última página
const TARGET_FILL = 0.42;   // al estirar, apuntar a esto
const SQUEEZE_MAX = 0.955;  // límite de compresión del interlineado (-4.5%)
const STRETCH_MAX = 1.075;  // límite de respiración (+7.5%)
const ROUNDS = Number(process.env.FIT_ROUNDS || 6);

const ADJ = path.join(__dirname, "adjust.json");

function run(cmd, args) {
  const r = spawnSync(cmd, args, { cwd: __dirname, stdio: "inherit", shell: false });
  if (r.status !== 0) { console.error("FALLÓ:", cmd, args.join(" ")); process.exit(1); }
}

function readJSON(p, dflt) {
  try { return JSON.parse(fs.readFileSync(p, "utf8")); } catch (e) { return dflt; }
}

function analyse(metrics) {
  const byCh = new Map();
  for (const m of metrics) {
    if (m.kind !== "ch" || m.ch == null) continue;
    if (!byCh.has(m.ch)) byCh.set(m.ch, []);
    byCh.get(m.ch).push(m);
  }
  const rows = [];
  for (const [ch, pages] of [...byCh.entries()].sort((a, b) => a[0] - b[0])) {
    pages.sort((a, b) => a.page - b.page);
    const last = pages[pages.length - 1];
    rows.push({ ch, pages: pages.length, lastFill: last.fill });
  }
  return rows;
}

let adjust = readJSON(ADJ, {});
let finalRows = null;

for (let round = 1; round <= ROUNDS; round++) {
  console.log(`\n===== RONDA ${round} =====`);
  run("node", ["build2.js"]);
  run("node", ["render.js"]);
  const metrics = readJSON(path.join(__dirname, "metrics.json"), []);
  const rows = analyse(metrics);
  finalRows = rows;

  const bad = rows.filter((r) => r.lastFill < MIN_FILL);
  console.log(`capítulos con página coja (<${MIN_FILL}):`, bad.map((r) => `${r.ch}(${r.lastFill.toFixed(2)}×${r.pages}p)`).join(" ") || "ninguno");
  if (!bad.length) { console.log("✔ todos los capítulos cierran bien"); break; }
  if (round === ROUNDS) break;

  for (const r of bad) {
    const cur = adjust[r.ch] || { lh: 1, ps: 1, hp: 1 };
    const denom = Math.max(0.5, r.pages - 1 + r.lastFill);
    if (r.pages >= 2) {
      const fracToRemove = r.lastFill / denom;          // % de contenido sobrante
      if (fracToRemove <= 0.05 && cur.lh - fracToRemove * 1.12 >= SQUEEZE_MAX) {
        cur.lh = Math.max(SQUEEZE_MAX, cur.lh - fracToRemove * 1.12);
        cur.ps = Math.max(0.5, cur.ps - fracToRemove * 6);
        console.log(`  cap ${r.ch}: COMPRIMIR  lh→${cur.lh.toFixed(3)} ps→${cur.ps.toFixed(2)}`);
      } else {
        const need = (TARGET_FILL - r.lastFill) / denom;
        cur.lh = Math.min(STRETCH_MAX, cur.lh + need);
        cur.ps = Math.min(2.1, cur.ps + need * 5);
        console.log(`  cap ${r.ch}: RESPIRAR   lh→${cur.lh.toFixed(3)} ps→${cur.ps.toFixed(2)}`);
      }
    } else {
      // capítulo de una sola página, corto: bajar cabecera y abrir espacio
      cur.hp = Math.min(2.6, cur.hp + 0.55);
      cur.lh = Math.min(STRETCH_MAX, cur.lh + 0.035);
      cur.ps = Math.min(2.4, cur.ps + 0.35);
      console.log(`  cap ${r.ch}: PÁGINA ÚNICA  hp→${cur.hp.toFixed(2)} lh→${cur.lh.toFixed(3)}`);
    }
    adjust[r.ch] = cur;
  }
  fs.writeFileSync(ADJ, JSON.stringify(adjust, null, 1));
}

// ---------------- resumen final ----------------
console.log("\n===== RESUMEN =====");
if (finalRows) {
  const worst = [...finalRows].sort((a, b) => a.lastFill - b.lastFill).slice(0, 8);
  console.log("peores cierres:", worst.map((r) => `cap${r.ch}:${r.lastFill.toFixed(2)}`).join("  "));
  const total = finalRows.reduce((a, r) => a + r.pages, 0);
  console.log("páginas de capítulos:", total);
}
