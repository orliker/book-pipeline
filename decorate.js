/* =====================================================================
   Motor de decoración mágica de "El Creador".
   Se ejecuta dentro de Paged.js (vía --additional-script).
   Dibuja, por CADA página física, un marco arcano distinto,
   confinado a los márgenes. El texto nunca queda tapado.
   ===================================================================== */
(function () {
  "use strict";

  // Página 432 x 648 pt (6 x 9 in)
  var W = 432, H = 648;

  // -------- PRNG determinista por página (mulberry32) --------
  function rng(seed) {
    var t = seed >>> 0;
    return function () {
      t += 0x6d2b79f5;
      var r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }
  var pick = function (rnd, arr) { return arr[Math.floor(rnd() * arr.length)]; };

  // -------- Paletas por tipo de energía --------
  // base: líneas del marco · acc: acentos/nodos · deep: sombras/grietas
  var THEMES = {
    ether:    { base: "#43679f", acc: "#6f9fd0", deep: "#2c3f66", dash: 0, gap: 0 },
    vacio:    { base: "#5a4a86", acc: "#8163b4", deep: "#241d38", dash: 0, gap: 1, crack: 1 },
    luz:      { base: "#a8802f", acc: "#d8b262", deep: "#6e531c", dash: 0, gap: 0, rays: 1 },
    sombra:   { base: "#5b5680", acc: "#837da6", deep: "#332f4d", dash: 0, gap: 0, soft: 1 },
    gravedad: { base: "#3f5578", acc: "#6e88ac", deep: "#25344c", dash: 0, gap: 0, orbit: 1 },
    memoria:  { base: "#77839c", acc: "#a6b1c7", deep: "#4b5468", dash: 1, gap: 1 }
  };

  // ---------- glifos de "Trazo de Ley" (mini-matrices) ----------
  // Cada uno se dibuja alrededor del origen local, tamaño ~ 12 pt.
  function glyph(id, c, mem) {
    var da = mem ? ' stroke-dasharray="2 1.6"' : "";
    switch (id) {
      case 0: // triple línea + nodo
        return '<path d="M-5 -4 H5 M-5 0 H3 M-5 4 H5" stroke="' + c + '" stroke-width=".7"' + da + '/>' +
               '<circle cx="5" cy="0" r="1.3" fill="' + c + '"/>';
      case 1: // rombo con eje
        return '<path d="M0 -5 L4 0 L0 5 L-4 0 Z" fill="none" stroke="' + c + '" stroke-width=".7"' + da + '/>' +
               '<path d="M0 -5 V5" stroke="' + c + '" stroke-width=".5"/>';
      case 2: // arco quebrado + punto
        return '<path d="M-4 4 A5 5 0 0 1 4 -3" fill="none" stroke="' + c + '" stroke-width=".7"' + da + '/>' +
               '<circle cx="-4" cy="4" r="1" fill="' + c + '"/>';
      case 3: // trío de nodos en línea
        return '<path d="M-5 0 H5" stroke="' + c + '" stroke-width=".6"' + da + '/>' +
               '<circle cx="-5" cy="0" r="1.1" fill="' + c + '"/><circle cx="0" cy="0" r="1.5" fill="none" stroke="' + c + '" stroke-width=".7"/><circle cx="5" cy="0" r="1.1" fill="' + c + '"/>';
      case 4: // triángulo con punto interior
        return '<path d="M0 -5 L4.3 3 L-4.3 3 Z" fill="none" stroke="' + c + '" stroke-width=".7"' + da + '/>' +
               '<circle cx="0" cy="0.4" r="1.1" fill="' + c + '"/>';
      case 5: // cruz de ley
        return '<path d="M0 -5 V5 M-5 0 H5" stroke="' + c + '" stroke-width=".6"' + da + '/>' +
               '<circle cx="0" cy="0" r="2" fill="none" stroke="' + c + '" stroke-width=".6"/>';
      case 6: // gancho geométrico
        return '<path d="M-4 -4 H3 V3 M3 -1 H-1" fill="none" stroke="' + c + '" stroke-width=".7"' + da + '/>' +
               '<circle cx="-4" cy="-4" r="1" fill="' + c + '"/>';
      default: // 7 · dos barras + chispa
        return '<path d="M-4 -3 H4 M-4 3 H4" stroke="' + c + '" stroke-width=".7"' + da + '/>' +
               '<path d="M0 -1.5 L1.2 0 L0 1.5 L-1.2 0 Z" fill="' + c + '"/>';
    }
  }

  // ---------- sigilo de esquina (orientado a esquina sup-izq) ----------
  // variant 0..3 · se coloca con translate+scale para cada esquina
  function corner(variant, c, acc, t) {
    var g = '';
    var da = THEMES_dash(t);
    if (variant === 0) {            // matriz en L
      g += '<path d="M0 22 V4 Q0 0 4 0 H22" fill="none" stroke="' + c + '" stroke-width=".9"' + da + '/>';
      g += '<rect x="6" y="6" width="5.5" height="5.5" fill="none" stroke="' + acc + '" stroke-width=".7"/>';
      g += '<path d="M13 13 L20 20" stroke="' + acc + '" stroke-width=".6"/>';
      g += '<circle cx="20" cy="20" r="1.3" fill="' + acc + '"/>';
    } else if (variant === 1) {     // cuarto círculo de ley
      g += '<path d="M2 26 A24 24 0 0 1 26 2" fill="none" stroke="' + c + '" stroke-width=".9"' + da + '/>';
      g += '<path d="M9 20 l3.5 3.5 M15 13 l3.5 3.5 M20 9 l3.5 3.5" stroke="' + acc + '" stroke-width=".6"/>';
      g += '<circle cx="6.5" cy="6.5" r="1.5" fill="none" stroke="' + acc + '" stroke-width=".7"/>';
    } else if (variant === 2) {     // arcos anidados
      g += '<path d="M0 20 Q0 0 20 0" fill="none" stroke="' + c + '" stroke-width=".9"' + da + '/>';
      g += '<path d="M0 12 Q0 0 12 0" fill="none" stroke="' + acc + '" stroke-width=".6"/>';
      g += '<circle cx="15" cy="15" r="1.2" fill="' + acc + '"/>';
    } else {                        // sello incompleto (bracket roto)
      g += '<path d="M0 24 V10 M0 6 V4 Q0 0 4 0 H10 M14 0 H24" fill="none" stroke="' + c + '" stroke-width=".9"' + da + '/>';
      g += '<circle cx="4.5" cy="4.5" r="1.2" fill="' + acc + '"/>';
      g += '<circle cx="12" cy="12" r="2.2" fill="none" stroke="' + acc + '" stroke-width=".6"/>';
    }
    return g;
  }
  function THEMES_dash(t){ return t.dash ? ' stroke-dasharray="3 2"' : ''; }

  // ---------- emblema superior ----------
  function topEmblem(cx, cy, c, acc, t) {
    var g = '<g opacity="0.7">';
    g += '<circle cx="' + cx + '" cy="' + cy + '" r="6.5" fill="none" stroke="' + c + '" stroke-width=".8"/>';
    g += '<path d="M' + cx + ' ' + (cy - 6.5) + ' V' + (cy + 6.5) + '" stroke="' + acc + '" stroke-width=".6"/>';
    g += '<path d="M' + (cx - 4.6) + ' ' + (cy + 2.6) + ' L' + cx + ' ' + (cy - 5) + ' L' + (cx + 4.6) + ' ' + (cy + 2.6) + '" fill="none" stroke="' + acc + '" stroke-width=".6"/>';
    g += '<circle cx="' + cx + '" cy="' + cy + '" r="1.4" fill="' + acc + '"/>';
    g += '<path d="M' + (cx - 40) + ' ' + cy + ' H' + (cx - 12) + ' M' + (cx + 12) + ' ' + cy + ' H' + (cx + 40) + '" stroke="' + c + '" stroke-width=".6"/>';
    if (t.rays) g += '<path d="M' + cx + ' ' + (cy - 10) + ' V' + (cy - 8) + ' M' + (cx + 7) + ' ' + (cy - 7) + ' l1.4 -1.4 M' + (cx - 7) + ' ' + (cy - 7) + ' l-1.4 -1.4" stroke="' + acc + '" stroke-width=".6"/>';
    g += '</g>';
    return g;
  }

  // ---------- medallón inferior con número de folio ----------
  function bottomMedal(cx, cy, c, acc, t, folio) {
    var g = '<g>';
    if (t.gap) { // anillo roto (Vacío / Memoria)
      g += '<path d="M' + (cx - 8.5) + ' ' + cy + ' A8.5 8.5 0 1 1 ' + (cx + 8.5) + ' ' + cy + '" fill="none" stroke="' + c + '" stroke-width=".8"/>';
    } else {
      g += '<circle cx="' + cx + '" cy="' + cy + '" r="8.5" fill="none" stroke="' + c + '" stroke-width=".8"/>';
    }
    g += '<circle cx="' + cx + '" cy="' + cy + '" r="11.5" fill="none" stroke="' + acc + '" stroke-width=".4" opacity=".7"/>';
    g += '<path d="M' + (cx - 46) + ' ' + cy + ' H' + (cx - 16) + ' M' + (cx + 16) + ' ' + cy + ' H' + (cx + 46) + '" stroke="' + c + '" stroke-width=".55"/>';
    if (folio != null)
      g += '<text x="' + cx + '" y="' + (cy + 0.3) + '" text-anchor="middle" dominant-baseline="central" font-family="Constantia,Georgia,serif" font-size="8.6" fill="' + c + '">' + folio + '</text>';
    g += '</g>';
    return g;
  }

  // ---------- construye el SVG completo de una página ----------
  function buildSVG(opts) {
    var t = THEMES[opts.theme] || THEMES.ether;
    var rnd = rng(opts.seed * 2654435761 + 12345);
    var isRight = opts.isRight;
    var c = t.base, acc = t.acc, deep = t.deep;

    // insets del marco (espejo por encuadernación)
    var top = 26, bot = 30, outer = 22, inner = 30;
    var xL = isRight ? inner : outer;
    var xR = isRight ? outer : inner;
    var L = xL, R = W - xR, T = top, B = H - bot;

    var s = '<svg class="etherframe" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0">';

    // filete principal + interno
    var dash = t.dash ? ' stroke-dasharray="5 3"' : '';
    s += '<g opacity="0.62">';
    s += '<rect x="' + L + '" y="' + T + '" width="' + (R - L) + '" height="' + (B - T) + '" fill="none" stroke="' + c + '" stroke-width=".9"' + dash + '/>';
    s += '<rect x="' + (L + 4) + '" y="' + (T + 4) + '" width="' + (R - L - 8) + '" height="' + (B - T - 8) + '" fill="none" stroke="' + acc + '" stroke-width=".45" opacity=".7"/>';
    s += '</g>';

    // nodos en las esquinas del filete
    [[L, T], [R, T], [L, B], [R, B]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.5" fill="' + acc + '"/>';
    });

    // sigilos de esquina (variante seleccionada por semilla)
    var cv = Math.floor(rnd() * 4);
    var off = 3.5;
    s += '<g opacity="0.66">';
    s += '<g transform="translate(' + (L + off) + ',' + (T + off) + ')">' + corner(cv, c, acc, t) + '</g>';
    s += '<g transform="translate(' + (R - off) + ',' + (T + off) + ') scale(-1,1)">' + corner(cv, c, acc, t) + '</g>';
    s += '<g transform="translate(' + (L + off) + ',' + (B - off) + ') scale(1,-1)">' + corner(cv, c, acc, t) + '</g>';
    s += '<g transform="translate(' + (R - off) + ',' + (B - off) + ') scale(-1,-1)">' + corner(cv, c, acc, t) + '</g>';
    s += '</g>';

    // emblema superior e inferior (con folio)
    s += topEmblem((L + R) / 2, T, c, acc, t);
    s += bottomMedal((L + R) / 2, B, c, acc, t, opts.folio);

    // columna de runas en el margen EXTERIOR (banda entre el texto y el filete)
    if (!opts.minimal) {
      var OUTER_TEXT = 50; // margen de texto exterior (pt), ver style.css
      var frameOuterX = isRight ? R : L;
      var textOuterX = isRight ? (W - OUTER_TEXT) : OUTER_TEXT;
      var midX = (frameOuterX + textOuterX) / 2; // centro de la banda exterior
      var count = 3 + Math.floor(rnd() * 3);          // 3..5 glifos
      var span = 150 + rnd() * 90;
      var cy0 = H / 2 - span / 2;
      s += '<g opacity="0.5">';
      for (var i = 0; i < count; i++) {
        var gy = cy0 + (span / (count - 1)) * i;
        var gid = Math.floor(rnd() * 8);
        var rot = (rnd() * 10 - 5).toFixed(1);
        var sc = (0.85 + rnd() * 0.4).toFixed(2);
        s += '<g transform="translate(' + midX.toFixed(1) + ',' + gy.toFixed(1) + ') rotate(' + rot + ') scale(' + sc + ')">' + glyph(gid, acc, t.dash) + '</g>';
      }
      // pequeños nodos-partícula de Ether entre glifos
      var pn = 2 + Math.floor(rnd() * 3);
      for (var k = 0; k < pn; k++) {
        var py = T + 30 + rnd() * (B - T - 60);
        s += '<circle cx="' + midX.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="' + (0.5 + rnd() * 0.7).toFixed(2) + '" fill="' + acc + '" opacity="' + (0.4 + rnd() * 0.4).toFixed(2) + '"/>';
      }
      s += '</g>';
    }

    // círculo de ley incompleto ocasional (gravedad / vacío) en esquina interior-inferior
    if ((t.orbit || t.gap) && rnd() > 0.45 && !opts.minimal) {
      var ox = isRight ? L + 20 : R - 20, oy = B - 20;
      s += '<g opacity="0.4">';
      s += '<circle cx="' + ox + '" cy="' + oy + '" r="14" fill="none" stroke="' + acc + '" stroke-width=".5" stroke-dasharray="' + (t.orbit ? '20 6' : '3 3') + '"/>';
      if (t.orbit) s += '<circle cx="' + ox + '" cy="' + oy + '" r="8" fill="none" stroke="' + c + '" stroke-width=".5"/>';
      s += '</g>';
    }

    // grieta del Vacío: fractura MUY corta que nace del filete exterior y
    // se apaga dentro de la banda de margen (nunca invade el texto).
    if (t.crack && rnd() > 0.5 && !opts.minimal) {
      var startX = isRight ? R : L, dir = isRight ? -1 : 1;
      var jx = startX, jy = T + 60 + rnd() * (B - T - 160), path = 'M' + jx + ' ' + jy.toFixed(1);
      for (var q = 0; q < 3; q++) {
        jx += dir * (1.2 + rnd() * 2.2);
        jy += 6 + rnd() * 8;
        path += ' L' + jx.toFixed(1) + ' ' + jy.toFixed(1);
      }
      s += '<path d="' + path + '" fill="none" stroke="' + deep + '" stroke-width=".6" opacity=".45"/>';
    }

    s += '</svg>';
    return s;
  }

  // ---------- aplica decoración a una página física ----------
  function decorate(pageEl, folio) {
    var content = pageEl.querySelector(".pagedjs_page_content");
    if (!content) return;

    // tipo de página y tema
    var isTitle = !!pageEl.querySelector(".title-page");
    var isPart = !!pageEl.querySelector(".part-inner");
    var themed = pageEl.querySelector("[data-theme]");
    var theme = themed ? themed.getAttribute("data-theme") : "ether";

    // paridad recto/verso (folio impar = recto)
    var isRight = (folio % 2 === 1);

    var box = pageEl.querySelector(".pagedjs_pagebox") || content.parentNode;
    box.style.position = "relative";

    var svg = buildSVG({
      theme: theme,
      seed: folio,
      isRight: isRight,
      folio: isTitle ? null : folio,
      minimal: isTitle
    });

    var wrap = document.createElement("div");
    wrap.className = "etherframe-wrap";
    wrap.style.cssText = "position:absolute;inset:0;z-index:0;pointer-events:none;";
    wrap.innerHTML = svg;
    box.insertBefore(wrap, box.firstChild);
  }

  // ---------- registro del handler de Paged.js ----------
  function register() {
    if (!window.Paged || !window.Paged.registerHandlers || !window.Paged.Handler) return false;
    var Deco = class extends window.Paged.Handler {
      constructor(chunker, polisher, caller) { super(chunker, polisher, caller); }
      afterRendered(pages) {
        pages.forEach(function (page, i) {
          try { decorate(page.element, i + 1); } catch (e) { console.error("deco", e); }
        });
      }
    };
    window.Paged.registerHandlers(Deco);
    return true;
  }

  if (!register()) {
    // por si el script corre antes de que Paged exista
    var tries = 0;
    var iv = setInterval(function () {
      if (register() || ++tries > 200) clearInterval(iv);
    }, 15);
  }
})();
