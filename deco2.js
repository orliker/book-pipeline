/* =====================================================================
   EL CREADOR · Motor de marcos arcanos v2 — "Matriz de Ley"
   ---------------------------------------------------------------------
   Iconografía derivada de la novela:
   · Filete doble = las líneas de ley (condiciones que sostienen la página)
   · Nodos en esquinas/aristas = ANCLAS · pequeñas muescas = CONDICIONES
   · Sello del folio = SEIS RADIOS alrededor del número (completo =
     Concordancia · roto con centro vacío = el sello de Orien / Vacío)
   · Columna exterior = glifos del Trazo de Ley unidos por un CANAL
   · Sucesos temáticos: rayos (luz), órbita (gravedad), grieta y gotas
     suspendidas (vacío), trazos discontinuos (memoria), línea doble
     suave (sombra), partículas de Ether (ether)
   Todo confinado a los márgenes: el texto nunca queda cubierto.
   ===================================================================== */
(function () {
  "use strict";

  var W = 612, H = 792;                 // Carta en pt
  var TXT = { top: 66, right: 72, bottom: 80, left: 72 };

  // ---------- PRNG determinista por página ----------
  function rng(seed) {
    var t = seed >>> 0;
    return function () {
      t += 0x6d2b79f5;
      var r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  // ---------- Paletas por energía ----------
  var THEMES = {
    ether:    { base: "#3e5c94", acc: "#7c9cd2", deep: "#26395e" },
    vacio:    { base: "#574784", acc: "#8b6fc0", deep: "#2a2145", crack: 1, broken: 1 },
    luz:      { base: "#9a7a2e", acc: "#cfac5e", deep: "#6b5320", rays: 1 },
    sombra:   { base: "#55507a", acc: "#8781a8", deep: "#34304f", soft: 1 },
    gravedad: { base: "#3d5674", acc: "#7089ab", deep: "#253649", orbit: 1 },
    memoria:  { base: "#6e7a94", acc: "#9facc4", deep: "#47516a", dash: 1 }
  };

  // ---------- glifos del Trazo de Ley (≈12 pt) ----------
  function glyph(id, c, dashed) {
    var da = dashed ? ' stroke-dasharray="2 1.6"' : "";
    switch (id % 8) {
      case 0: // condición triple con ancla
        return '<path d="M-5 -4 H5 M-5 0 H3 M-5 4 H5" stroke="' + c + '" stroke-width=".7"' + da + '/>' +
               '<circle cx="5" cy="0" r="1.3" fill="' + c + '"/>';
      case 1: // rombo con eje (trazo)
        return '<path d="M0 -5 L4 0 L0 5 L-4 0 Z" fill="none" stroke="' + c + '" stroke-width=".7"' + da + '/>' +
               '<path d="M0 -5 V5" stroke="' + c + '" stroke-width=".45"/>';
      case 2: // arco quebrado con nodo (canal)
        return '<path d="M-4 4 A5 5 0 0 1 4 -3" fill="none" stroke="' + c + '" stroke-width=".7"' + da + '/>' +
               '<circle cx="-4" cy="4" r="1" fill="' + c + '"/>';
      case 3: // tres nodos en línea (anclas)
        return '<path d="M-5 0 H5" stroke="' + c + '" stroke-width=".55"' + da + '/>' +
               '<circle cx="-5" cy="0" r="1.05" fill="' + c + '"/><circle cx="0" cy="0" r="1.5" fill="none" stroke="' + c + '" stroke-width=".65"/><circle cx="5" cy="0" r="1.05" fill="' + c + '"/>';
      case 4: // triángulo sellado (cierre)
        return '<path d="M0 -5 L4.3 3 L-4.3 3 Z" fill="none" stroke="' + c + '" stroke-width=".7"' + da + '/>' +
               '<circle cx="0" cy="0.4" r="1.05" fill="' + c + '"/>';
      case 5: // cruz de ley
        return '<path d="M0 -5 V5 M-5 0 H5" stroke="' + c + '" stroke-width=".55"' + da + '/>' +
               '<circle cx="0" cy="0" r="2" fill="none" stroke="' + c + '" stroke-width=".55"/>';
      case 6: // gancho geométrico (retorno)
        return '<path d="M-4 -4 H3 V3 M3 -1 H-1" fill="none" stroke="' + c + '" stroke-width=".7"' + da + '/>' +
               '<circle cx="-4" cy="-4" r="1" fill="' + c + '"/>';
      default: // dos condiciones + chispa (precio)
        return '<path d="M-4 -3 H4 M-4 3 H4" stroke="' + c + '" stroke-width=".7"' + da + '/>' +
               '<path d="M0 -1.5 L1.2 0 L0 1.5 L-1.2 0 Z" fill="' + c + '"/>';
    }
  }

  // ---------- sigilos de esquina (orientados a la sup-izq) ----------
  function cornerSigil(variant, c, acc, dashed) {
    var da = dashed ? ' stroke-dasharray="3 2"' : "";
    var g = "";
    if (variant === 0) {            // matriz en L con ancla
      g += '<path d="M0 24 V5 Q0 0 5 0 H24" fill="none" stroke="' + c + '" stroke-width=".9"' + da + '/>';
      g += '<rect x="6.5" y="6.5" width="6" height="6" fill="none" stroke="' + acc + '" stroke-width=".65"/>';
      g += '<path d="M14 14 L21 21" stroke="' + acc + '" stroke-width=".55"/>';
      g += '<circle cx="21" cy="21" r="1.35" fill="' + acc + '"/>';
    } else if (variant === 1) {     // cuarto de círculo de ley
      g += '<path d="M2 27 A25 25 0 0 1 27 2" fill="none" stroke="' + c + '" stroke-width=".9"' + da + '/>';
      g += '<path d="M9.5 21 l3.4 3.4 M15.5 13.5 l3.4 3.4 M21 9.5 l3.4 3.4" stroke="' + acc + '" stroke-width=".55"/>';
      g += '<circle cx="7" cy="7" r="1.6" fill="none" stroke="' + acc + '" stroke-width=".65"/>';
      g += '<circle cx="7" cy="7" r=".55" fill="' + acc + '"/>';
    } else if (variant === 2) {     // arcos anidados con nodo
      g += '<path d="M0 21 Q0 0 21 0" fill="none" stroke="' + c + '" stroke-width=".9"' + da + '/>';
      g += '<path d="M0 12.5 Q0 0 12.5 0" fill="none" stroke="' + acc + '" stroke-width=".55"/>';
      g += '<circle cx="15.5" cy="15.5" r="1.25" fill="' + acc + '"/>';
      g += '<path d="M15.5 15.5 l4.6 4.6" stroke="' + acc + '" stroke-width=".45"/>';
    } else {                        // sello incompleto (bracket roto)
      g += '<path d="M0 25 V11 M0 6.5 V5 Q0 0 5 0 H10.5 M15 0 H25" fill="none" stroke="' + c + '" stroke-width=".9"' + da + '/>';
      g += '<circle cx="5" cy="5" r="1.25" fill="' + acc + '"/>';
      g += '<circle cx="12.5" cy="12.5" r="2.3" fill="none" stroke="' + acc + '" stroke-width=".55"/>';
    }
    return g;
  }

  // ---------- emblema superior: lente de matriz ----------
  function topEmblem(cx, cy, t) {
    var c = t.base, acc = t.acc;
    var g = '<g opacity="0.66">';
    g += '<path d="M' + (cx - 52) + ' ' + cy + ' H' + (cx - 13) + ' M' + (cx + 13) + ' ' + cy + ' H' + (cx + 52) + '" stroke="' + c + '" stroke-width=".6"/>';
    g += '<circle cx="' + (cx - 52) + '" cy="' + cy + '" r="1" fill="' + c + '"/>';
    g += '<circle cx="' + (cx + 52) + '" cy="' + cy + '" r="1" fill="' + c + '"/>';
    g += '<path d="M' + (cx - 8) + ' ' + cy + ' L' + cx + ' ' + (cy - 5.4) + ' L' + (cx + 8) + ' ' + cy + ' L' + cx + ' ' + (cy + 5.4) + ' Z" fill="none" stroke="' + c + '" stroke-width=".7"/>';
    g += '<circle cx="' + cx + '" cy="' + cy + '" r="1.5" fill="' + acc + '"/>';
    g += '<path d="M' + (cx - 20) + ' ' + (cy - 2.6) + ' V' + (cy + 2.6) + ' M' + (cx + 20) + ' ' + (cy - 2.6) + ' V' + (cy + 2.6) + '" stroke="' + acc + '" stroke-width=".55"/>';
    if (t.rays) g += '<path d="M' + cx + ' ' + (cy - 9) + ' V' + (cy - 12) + ' M' + (cx - 12) + ' ' + (cy - 6.5) + ' l-2 -2 M' + (cx + 12) + ' ' + (cy - 6.5) + ' l2 -2" stroke="' + acc + '" stroke-width=".55"/>';
    g += '</g>';
    return g;
  }

  // ---------- sello del folio: seis radios ----------
  function folioSeal(cx, cy, t, folio) {
    var c = t.base, acc = t.acc;
    var g = '<g>';
    var R = 9.6;                     // anillo del número
    if (t.broken) {                  // anillo abierto (Vacío)
      g += '<path d="M' + (cx - R * 0.94) + ' ' + (cy - R * 0.34) + ' A' + R + " " + R + ' 0 1 0 ' + (cx + R * 0.94) + " " + (cy - R * 0.34) + '" fill="none" stroke="' + c + '" stroke-width=".8"/>';
    } else {
      g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="' + c + '" stroke-width=".8"/>';
    }
    // seis radios: de r=12.4 a r=17 cada 60°
    for (var k = 0; k < 6; k++) {
      var a = -Math.PI / 2 + k * Math.PI / 3;
      var x1 = cx + Math.cos(a) * 12.4, y1 = cy + Math.sin(a) * 12.4;
      var x2 = cx + Math.cos(a) * 17.0, y2 = cy + Math.sin(a) * 17.0;
      if (t.broken && (k % 2 === 1)) {
        // radio roto: dos fragmentos desalineados (el sello de Orien)
        var mx = cx + Math.cos(a) * 14.2, my = cy + Math.sin(a) * 14.2;
        var nx = cx + Math.cos(a) * 15.4, ny = cy + Math.sin(a) * 15.4;
        g += '<path d="M' + x1.toFixed(1) + " " + y1.toFixed(1) + ' L' + mx.toFixed(1) + " " + my.toFixed(1) + '" stroke="' + acc + '" stroke-width=".7"/>';
        g += '<path d="M' + nx.toFixed(1) + " " + ny.toFixed(1) + ' L' + x2.toFixed(1) + " " + y2.toFixed(1) + '" stroke="' + acc + '" stroke-width=".5" opacity=".7"/>';
      } else {
        g += '<path d="M' + x1.toFixed(1) + " " + y1.toFixed(1) + ' L' + x2.toFixed(1) + " " + y2.toFixed(1) + '" stroke="' + acc + '" stroke-width=".7"/>';
        g += '<circle cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r=".7" fill="' + acc + '"/>';
      }
    }
    // filetes laterales
    g += '<path d="M' + (cx - 60) + ' ' + cy + ' H' + (cx - 24) + ' M' + (cx + 24) + ' ' + cy + ' H' + (cx + 60) + '" stroke="' + c + '" stroke-width=".55" opacity=".85"/>';
    g += '<circle cx="' + (cx - 60) + '" cy="' + cy + '" r=".9" fill="' + c + '"/>';
    g += '<circle cx="' + (cx + 60) + '" cy="' + cy + '" r=".9" fill="' + c + '"/>';
    if (folio != null) {
      g += '<text x="' + cx + '" y="' + (cy + 0.4) + '" text-anchor="middle" dominant-baseline="central" font-family="Times New Roman,Georgia,serif" font-size="8.8" fill="' + t.deep + '">' + folio + "</text>";
    } else {
      g += '<circle cx="' + cx + '" cy="' + cy + '" r="1.1" fill="' + acc + '" opacity=".8"/>';
    }
    g += "</g>";
    return g;
  }

  // ---------- filete principal con anclas y condiciones ----------
  function frameRect(L, T, R, B, t, rnd) {
    var c = t.base, acc = t.acc;
    var dash = t.dash ? ' stroke-dasharray="5 3"' : "";
    var s = '<g opacity="0.60">';
    // marco exterior (con hueco para el emblema superior y el sello inferior)
    var cxm = (L + R) / 2;
    s += '<path d="M' + (cxm - 62) + " " + T + " H" + L + " V" + B + " H" + (cxm - 70) +
         " M" + (cxm + 70) + " " + B + " H" + R + " V" + T + " H" + (cxm + 62) +
         '" fill="none" stroke="' + c + '" stroke-width=".9"' + dash + "/>";
    // filete interior fino (con huecos frente al emblema y al sello)
    var iL = L + 4, iR = R - 4, iT = T + 4, iB = B - 4;
    s += '<path d="M' + (cxm - 56) + " " + iT + " H" + iL + " V" + iB + " H" + (cxm - 64) +
         " M" + (cxm + 64) + " " + iB + " H" + iR + " V" + iT + " H" + (cxm + 56) +
         '" fill="none" stroke="' + acc + '" stroke-width=".42" opacity=".62"/>';
    if (t.soft) {
      s += '<rect x="' + (L + 7) + '" y="' + (T + 7) + '" width="' + (R - L - 14) + '" height="' + (B - T - 14) +
           '" fill="none" stroke="' + acc + '" stroke-width=".3" opacity=".38"/>';
    }
    s += "</g>";
    // anclas en las esquinas
    [[L, T], [R, T], [L, B], [R, B]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.5" fill="' + acc + '"/>';
    });
    // condiciones: pares de muescas a lo largo de los lados verticales
    var nT = 2 + Math.floor(rnd() * 2);
    s += '<g opacity="0.55">';
    for (var i = 0; i < nT; i++) {
      var yy = T + 90 + rnd() * (B - T - 180);
      s += '<path d="M' + (L - 2.6) + " " + yy.toFixed(1) + " H" + (L + 2.6) + '" stroke="' + acc + '" stroke-width=".6"/>';
      var yy2 = T + 90 + rnd() * (B - T - 180);
      s += '<path d="M' + (R - 2.6) + " " + yy2.toFixed(1) + " H" + (R + 2.6) + '" stroke="' + acc + '" stroke-width=".6"/>';
    }
    s += "</g>";
    return s;
  }

  // ---------- columna de glifos con canal (margen exterior) ----------
  function glyphColumn(midX, T, B, t, rnd) {
    var acc = t.acc;
    var count = 3 + Math.floor(rnd() * 3);
    var span = 170 + rnd() * 110;
    var y0 = H / 2 - span / 2;
    var s = '<g opacity="0.5">';
    // canal: línea fina que une los glifos
    s += '<path d="M' + midX + " " + (y0 - 14) + " V" + (y0 + span + 14) +
         '" stroke="' + acc + '" stroke-width=".3" opacity=".5"' + (t.dash ? ' stroke-dasharray="1 3"' : ' stroke-dasharray="1 5"') + "/>";
    for (var i = 0; i < count; i++) {
      var gy = y0 + (span / (count - 1)) * i;
      var rot = (rnd() * 10 - 5).toFixed(1);
      var sc = (0.85 + rnd() * 0.4).toFixed(2);
      s += '<g transform="translate(' + midX.toFixed(1) + "," + gy.toFixed(1) + ") rotate(" + rot + ") scale(" + sc + ')">' +
           glyph(Math.floor(rnd() * 8), acc, t.dash) + "</g>";
    }
    // partículas de Ether
    var pn = 2 + Math.floor(rnd() * 3);
    for (var k = 0; k < pn; k++) {
      var py = T + 40 + rnd() * (B - T - 80);
      s += '<circle cx="' + midX.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="' + (0.5 + rnd() * 0.7).toFixed(2) + '" fill="' + acc + '" opacity="' + (0.4 + rnd() * 0.4).toFixed(2) + '"/>';
    }
    s += "</g>";
    return s;
  }

  // ---------- sucesos temáticos ----------
  function themeEvents(L, T, R, B, t, rnd, isRight) {
    var s = "";
    // órbita (gravedad): círculo de ley con satélite, esquina interior inferior
    if (t.orbit && rnd() > 0.4) {
      var ox = isRight ? L + 19 : R - 19, oy = B - 19;
      s += '<g opacity="0.42">';
      s += '<circle cx="' + ox + '" cy="' + oy + '" r="13" fill="none" stroke="' + t.acc + '" stroke-width=".5" stroke-dasharray="19 6"/>';
      s += '<circle cx="' + ox + '" cy="' + oy + '" r="7.5" fill="none" stroke="' + t.base + '" stroke-width=".5"/>';
      var aa = rnd() * Math.PI * 2;
      s += '<circle cx="' + (ox + Math.cos(aa) * 13).toFixed(1) + '" cy="' + (oy + Math.sin(aa) * 13).toFixed(1) + '" r="1.1" fill="' + t.acc + '"/>';
      s += "</g>";
    }
    // grieta del Vacío: fractura corta que nace del filete exterior
    if (t.crack && rnd() > 0.42) {
      var startX = isRight ? R : L, dir = isRight ? -1 : 1;
      var jx = startX, jy = T + 70 + rnd() * (B - T - 190);
      var path = "M" + jx + " " + jy.toFixed(1);
      for (var q = 0; q < 3; q++) {
        jx += dir * (1.2 + rnd() * 2.4);
        jy += 6 + rnd() * 9;
        path += " L" + jx.toFixed(1) + " " + jy.toFixed(1);
      }
      s += '<path d="' + path + '" fill="none" stroke="' + t.deep + '" stroke-width=".6" opacity=".45"/>';
      // gotas suspendidas junto a la grieta (la lluvia que olvidó caer)
      for (var d2 = 0; d2 < 3; d2++) {
        s += '<circle cx="' + (startX + dir * (3 + rnd() * 4)).toFixed(1) + '" cy="' + (jy - 30 - rnd() * 40).toFixed(1) + '" r="' + (0.5 + rnd() * 0.5).toFixed(2) + '" fill="' + t.acc + '" opacity=".5"/>';
      }
    }
    // rayos discretos (luz) en el filete superior
    if (t.rays && rnd() > 0.5) {
      var lx = L + 40 + rnd() * (R - L - 80);
      s += '<g opacity="0.5"><path d="M' + lx + " " + (T - 3) + " V" + (T + 3) + " M" + (lx + 7) + " " + (T - 2) + " V" + (T + 2) + " M" + (lx - 7) + " " + (T - 2) + " V" + (T + 2) + '" stroke="' + t.acc + '" stroke-width=".5"/></g>';
    }
    return s;
  }

  // ---------- círculo ceremonial (tomo / fin) ----------
  function ceremonialSeal(t) {
    var cx = W / 2, cy = H / 2, c = t.base, acc = t.acc;
    var s = '<g opacity="0.115">';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="205" fill="none" stroke="' + c + '" stroke-width="1.1"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="196" fill="none" stroke="' + acc + '" stroke-width=".5"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="150" fill="none" stroke="' + acc + '" stroke-width=".4" stroke-dasharray="2 4"/>';
    // ticks de grado
    for (var i = 0; i < 36; i++) {
      var a = (i / 36) * Math.PI * 2;
      var r1 = 200, r2 = i % 3 === 0 ? 191 : 195;
      s += '<path d="M' + (cx + Math.cos(a) * r1).toFixed(1) + " " + (cy + Math.sin(a) * r1).toFixed(1) +
           " L" + (cx + Math.cos(a) * r2).toFixed(1) + " " + (cy + Math.sin(a) * r2).toFixed(1) +
           '" stroke="' + c + '" stroke-width=".5"/>';
    }
    // seis radios ceremoniales
    for (var k = 0; k < 6; k++) {
      var b = -Math.PI / 2 + (k * Math.PI) / 3;
      s += '<path d="M' + (cx + Math.cos(b) * 150).toFixed(1) + " " + (cy + Math.sin(b) * 150).toFixed(1) +
           " L" + (cx + Math.cos(b) * 196).toFixed(1) + " " + (cy + Math.sin(b) * 196).toFixed(1) +
           '" stroke="' + c + '" stroke-width=".8"/>';
      s += '<g transform="translate(' + (cx + Math.cos(b) * 173).toFixed(1) + "," + (cy + Math.sin(b) * 173).toFixed(1) + ') scale(1.15)">' + glyph(k, acc, t.dash) + "</g>";
    }
    s += "</g>";
    return s;
  }

  // ---------- SVG completo por página ----------
  function buildSVG(o) {
    var t = THEMES[o.theme] || THEMES.ether;
    var rnd = rng(o.seed * 2654435761 + 97531);
    var isRight = o.isRight;

    var top = 28, bot = 34, outer = 24, inner = 32;
    var L = isRight ? inner : outer;
    var R = W - (isRight ? outer : inner);
    var T = top, B = H - bot;

    var s = '<svg class="etherframe" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H +
      '" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0">';

    if (o.ceremonial) s += ceremonialSeal(t);

    s += frameRect(L, T, R, B, t, rnd);

    // sigilos de esquina (misma variante por página, espejados)
    var cv = Math.floor(rnd() * 4), off = 3.5;
    s += '<g opacity="0.62">';
    s += '<g transform="translate(' + (L + off) + "," + (T + off) + ')">' + cornerSigil(cv, t.base, t.acc, t.dash) + "</g>";
    s += '<g transform="translate(' + (R - off) + "," + (T + off) + ') scale(-1,1)">' + cornerSigil(cv, t.base, t.acc, t.dash) + "</g>";
    s += '<g transform="translate(' + (L + off) + "," + (B - off) + ') scale(1,-1)">' + cornerSigil(cv, t.base, t.acc, t.dash) + "</g>";
    s += '<g transform="translate(' + (R - off) + "," + (B - off) + ') scale(-1,-1)">' + cornerSigil(cv, t.base, t.acc, t.dash) + "</g>";
    s += "</g>";

    s += topEmblem((L + R) / 2, T, t);
    s += folioSeal((L + R) / 2, B, t, o.folio);

    if (!o.minimal) {
      var frameOuterX = isRight ? R : L;
      var textOuterX = isRight ? W - TXT.right : TXT.left;
      var midX = (frameOuterX + textOuterX) / 2;
      s += glyphColumn(midX, T, B, t, rnd);
      s += themeEvents(L, T, R, B, t, rnd, isRight);
    }

    s += "</svg>";
    return s;
  }

  // ---------- aplica a cada página física ----------
  function decorate(pageEl, folio) {
    var content = pageEl.querySelector(".pagedjs_page_content");
    if (!content) return;
    if (content.querySelector("section.cover")) return;           // portada: sin marco

    var themed = content.querySelector("[data-theme]");
    var theme = themed ? themed.getAttribute("data-theme") : "ether";
    var isFront = !!content.querySelector("section.front");        // legal · portadilla · índice
    var isTomo = !!content.querySelector("section.tomo");
    var isFin = !!content.querySelector("section.fin");

    var box = pageEl.querySelector(".pagedjs_pagebox") || content.parentNode;
    box.style.position = "relative";

    var svg = buildSVG({
      theme: theme,
      seed: folio,
      isRight: folio % 2 === 1,
      folio: (isFront || isTomo || isFin) ? null : folio,
      minimal: isFront,
      ceremonial: isTomo || isFin
    });

    var wrap = document.createElement("div");
    wrap.className = "etherframe-wrap";
    wrap.style.cssText = "position:absolute;inset:0;z-index:0;pointer-events:none;";
    wrap.innerHTML = svg;
    box.insertBefore(wrap, box.firstChild);
  }

  // ---------- remate de capítulo (cul-de-lampe): sello de cierre ----------
  function tailpiece(t) {
    var w = 170, h = 46, cx = w / 2, cy = h / 2;
    var c = t.base, acc = t.acc;
    var s = '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '" xmlns="http://www.w3.org/2000/svg" style="opacity:.62">';
    // filetes laterales con nodos terminales
    s += '<path d="M6 ' + cy + ' H' + (cx - 26) + ' M' + (cx + 26) + " " + cy + " H" + (w - 6) + '" stroke="' + c + '" stroke-width=".7"/>';
    s += '<circle cx="6" cy="' + cy + '" r="1.1" fill="' + c + '"/><circle cx="' + (w - 6) + '" cy="' + cy + '" r="1.1" fill="' + c + '"/>';
    s += '<path d="M' + (cx - 20) + " " + (cy - 3) + " V" + (cy + 3) + " M" + (cx + 20) + " " + (cy - 3) + " V" + (cy + 3) + '" stroke="' + acc + '" stroke-width=".6"/>';
    // sello central de seis radios
    var R = 7.4;
    if (t.broken) {
      s += '<path d="M' + (cx - R * 0.94) + " " + (cy - R * 0.34) + " A" + R + " " + R + " 0 1 0 " + (cx + R * 0.94) + " " + (cy - R * 0.34) + '" fill="none" stroke="' + c + '" stroke-width=".75"/>';
    } else {
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="' + c + '" stroke-width=".75"/>';
    }
    for (var k = 0; k < 6; k++) {
      var a = -Math.PI / 2 + (k * Math.PI) / 3;
      var x1 = cx + Math.cos(a) * (R + 2.2), y1 = cy + Math.sin(a) * (R + 2.2);
      var x2 = cx + Math.cos(a) * (R + 6.4), y2 = cy + Math.sin(a) * (R + 6.4);
      if (t.broken && k % 2 === 1) {
        var mx = cx + Math.cos(a) * (R + 3.6), my = cy + Math.sin(a) * (R + 3.6);
        s += '<path d="M' + x1.toFixed(1) + " " + y1.toFixed(1) + " L" + mx.toFixed(1) + " " + my.toFixed(1) + '" stroke="' + acc + '" stroke-width=".65"/>';
      } else {
        s += '<path d="M' + x1.toFixed(1) + " " + y1.toFixed(1) + " L" + x2.toFixed(1) + " " + y2.toFixed(1) + '" stroke="' + acc + '" stroke-width=".65"/>';
      }
    }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="1.2" fill="' + acc + '"/>';
    s += "</svg>";
    return s;
  }

  function addTailpieces(pages) {
    var chOf = pages.map(function (p) {
      var s = p.element.querySelector(".pagedjs_page_content section[data-ch]");
      return s ? s.getAttribute("data-ch") : null;
    });
    pages.forEach(function (page, i) {
      var ch = chOf[i];
      if (ch == null) return;
      if (i + 1 < pages.length && chOf[i + 1] === ch) return;   // no es la última página
      var content = page.element.querySelector(".pagedjs_page_content");
      if (!content) return;
      var cr = content.getBoundingClientRect();
      var maxBottom = cr.top;
      content.querySelectorAll("p, h2, .ch-num, .ch-orn").forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.height > 0 && r.bottom > maxBottom) maxBottom = r.bottom;
      });
      var free = cr.bottom - maxBottom;
      if (free < 105) return;                                    // sin sitio: no forzar
      var themed = content.querySelector("[data-theme]");
      var t = THEMES[themed ? themed.getAttribute("data-theme") : "ether"] || THEMES.ether;
      var gap = Math.min(64, Math.max(28, free * 0.30));
      var div = document.createElement("div");
      div.style.cssText = "position:absolute;left:50%;transform:translateX(-50%);top:" +
        ((maxBottom - cr.top) + gap) + "px;z-index:1;pointer-events:none;";
      div.innerHTML = tailpiece(t);
      content.appendChild(div);
    });
  }

  function register() {
    if (!window.Paged || !window.Paged.registerHandlers || !window.Paged.Handler) return false;
    var Deco = class extends window.Paged.Handler {
      constructor(chunker, polisher, caller) { super(chunker, polisher, caller); }
      afterRendered(pages) {
        pages.forEach(function (page, i) {
          try { decorate(page.element, i + 1); } catch (e) { console.error("deco", e); }
        });
        try { addTailpieces(pages); } catch (e) { console.error("tail", e); }
        window.__decoDone = true;
      }
    };
    window.Paged.registerHandlers(Deco);
    return true;
  }

  if (!register()) {
    var tries = 0;
    var iv = setInterval(function () {
      if (register() || ++tries > 300) clearInterval(iv);
    }, 15);
  }
})();
