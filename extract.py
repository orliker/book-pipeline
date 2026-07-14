# -*- coding: utf-8 -*-
"""
Extrae la obra completa del PDF final a content.json.
- Bloques del PDF = líneas sueltas → se reagrupan en párrafos por salto vertical.
- Preserva <strong> (negritas de tinta), <em> (cursivas) e inscripciones azules (clase q).
- Une párrafos partidos entre páginas y des-guiona particiones (U+2010).
"""
import sys, io, json, re
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")
import fitz

SRC = r"C:\Users\orlai\Downloads\El_Creador_Arco_1_Edicion_Final_Publicacion.pdf"
OUT = r"C:\Users\orlai\Documents\El_Creador_Libro\content.json"
COVER = r"C:\Users\orlai\Documents\El_Creador_Libro\cover.png"

INK = 1513239
BLUE_Q = 7243720
BLUE_H = 7902428
HYPHEN = "‐"
TERMINAL = tuple('.!?…:”»)')
GAP_NEW_PARA = 20.0   # salto de línea intra-párrafo ≈16.6pt · entre párrafos ≈23.5pt

def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

def tidy(html):
    html = re.sub(r"</strong>(\s*)<strong>", r"\1", html)
    html = re.sub(r"</em>(\s*)<em>", r"\1", html)
    html = re.sub(r"\s+", " ", html).strip()
    html = re.sub(r" ([.,;:!?…»”)])", r"\1", html)
    return html

d = fitz.open(SRC)

# ---------- portada ----------
imgs = d[0].get_images(full=True)
if imgs:
    pix = fitz.Pixmap(d, imgs[0][0])
    if pix.n - pix.alpha >= 4:
        pix = fitz.Pixmap(fitz.csRGB, pix)
    pix.save(COVER)
    print("cover:", pix.width, "x", pix.height)

blocks_out = []
cur_chapter = None
open_para = None   # {'c','html','hyph'} — puede continuar en la página siguiente

def close_para():
    global open_para
    if open_para and open_para["html"].strip():
        cur_chapter["paras"].append({"c": open_para["c"], "h": tidy(open_para["html"])})
    open_para = None

def line_to_html(line):
    """(clase, html, hyph) de UNA línea."""
    all_blue, parts = True, []
    for sp in line["spans"]:
        t = sp["text"]
        if not t.strip():
            parts.append(" ")
            continue
        bold = "Bold" in sp["font"]
        ital = "Italic" in sp["font"] or "Oblique" in sp["font"]
        if sp["color"] != BLUE_Q:
            all_blue = False
        h = esc(t)
        if bold and sp["color"] != BLUE_Q:
            h = "<strong>" + h + "</strong>"
        if ital:
            h = "<em>" + h + "</em>"
        parts.append(h)
    html = "".join(parts).rstrip()
    hyph = html.endswith(HYPHEN)
    if hyph:
        html = html[:-1]
    return ("q" if all_blue else "p"), html, hyph

for pno in range(5, 176):
    page = d[pno]
    rows = []   # (y0, tipo, datos)
    for blk in page.get_text("dict")["blocks"]:
        if blk.get("type") != 0:
            continue
        spans = [sp for ln in blk["lines"] for sp in ln["spans"] if sp["text"].strip()]
        if not spans:
            continue
        fonts = {sp["font"] for sp in spans}
        if all(f.startswith(("DejaVu", "FreeSerif", "Noto")) for f in fonts):
            continue  # ornamentos y folios
        # ¿cabecera de capítulo? (contiene span pequeño azul CAPÍTULO)
        cap_sp = [sp for sp in spans if sp["size"] < 10 and sp["color"] == BLUE_H
                  and sp["text"].replace(" ", "").upper().startswith("CAP")]
        if cap_sp:
            title = " ".join(sp["text"] for sp in spans if sp["size"] > 15).strip()
            m = re.search(r"(\d+)", cap_sp[0]["text"].replace(" ", ""))
            rows.append((blk["bbox"][1], "chapter", (int(m.group(1)), title)))
            continue
        tomo_sp = [sp for sp in spans if 11 <= sp["size"] <= 13 and sp["color"] == BLUE_H
                   and sp["text"].replace(" ", "").upper().startswith("TOMO")]
        if tomo_sp:
            rows.append((blk["bbox"][1], "tomo", tomo_sp[0]["text"].strip()))
            continue
        big = [sp for sp in spans if sp["size"] >= 15]
        if big and all(sp["size"] >= 15 for sp in spans):
            rows.append((blk["bbox"][1], "big", " ".join(sp["text"] for sp in big).strip()))
            continue
        epi = [sp for sp in spans if "Italic" in sp["font"] and sp["size"] >= 11.5]
        if epi and all("Italic" in sp["font"] for sp in spans):
            rows.append((blk["bbox"][1], "epi", " ".join(sp["text"] for sp in spans).strip()))
            continue
        # cuerpo: cada línea del bloque como fila independiente
        for ln in blk["lines"]:
            if not any(sp["text"].strip() for sp in ln["spans"]):
                continue
            rows.append((ln["bbox"][1], "line", line_to_html(ln)))

    rows.sort(key=lambda r: r[0])
    prev_y = None
    first_line_of_page = True
    for y, kind, data in rows:
        if kind == "chapter":
            close_para()
            cur_chapter = {"type": "chapter", "num": data[0], "title": data[1], "paras": []}
            blocks_out.append(cur_chapter)
            prev_y = None
            first_line_of_page = False
            continue
        if kind == "tomo":
            close_para()
            cur_chapter = None
            blocks_out.append({"type": "tomo", "label": data, "title": "", "epigraph": ""})
            prev_y = None
            first_line_of_page = False
            continue
        if kind == "big":
            if blocks_out and blocks_out[-1]["type"] == "tomo" and not blocks_out[-1]["title"]:
                blocks_out[-1]["title"] = data
            elif cur_chapter is not None and not cur_chapter["paras"]:
                cur_chapter["title"] = (cur_chapter["title"] + " " + data).strip()
            first_line_of_page = False
            continue
        if kind == "epi":
            if blocks_out and blocks_out[-1]["type"] == "tomo":
                t = blocks_out[-1]
                t["epigraph"] = (t["epigraph"] + " " + data).strip()
            first_line_of_page = False
            continue
        # ---- línea de cuerpo ----
        if cur_chapter is None:
            continue
        cls, html, hyph = data
        if not html:
            continue
        if open_para is not None:
            same_para = False
            if first_line_of_page:
                plain = re.sub(r"<[^>]+>", "", open_para["html"]).rstrip()
                if open_para["c"] == cls and (open_para["hyph"] or not plain.endswith(TERMINAL)):
                    same_para = True
            elif prev_y is not None and (y - prev_y) < GAP_NEW_PARA and open_para["c"] == cls:
                same_para = True
            if same_para:
                sep = "" if open_para["hyph"] else " "
                open_para["html"] += sep + html
                open_para["hyph"] = hyph
            else:
                close_para()
                open_para = {"c": cls, "html": html, "hyph": hyph}
        else:
            open_para = {"c": cls, "html": html, "hyph": hyph}
        prev_y = y
        first_line_of_page = False

close_para()

# ---------- verificación ----------
chs = [b for b in blocks_out if b["type"] == "chapter"]
toms = [b for b in blocks_out if b["type"] == "tomo"]
print("tomos:", len(toms), "| capítulos:", len(chs))
for t in toms:
    print("  TOMO:", t["label"], "|", t["title"], "|", t["epigraph"][:60])
bad = [c["num"] for c in chs if not c["paras"]]
print("capítulos sin párrafos:", bad)
nums = [c["num"] for c in chs]
print("secuencia 1..60 ok:", nums == list(range(1, len(chs) + 1)))
badt = [c["num"] for c in chs if not c["title"]]
print("capítulos sin título:", badt)
words = sum(len(re.sub(r"<[^>]+>", "", p["h"]).split()) for c in chs for p in c["paras"])
print("palabras totales:", words)
qs = sum(1 for c in chs for p in c["paras"] if p["c"] == "q")
print("inscripciones azules:", qs)
strongs = sum(p["h"].count("<strong>") for c in chs for p in c["paras"])
print("tramos en negrita:", strongs)
hy = sum(1 for c in chs for p in c["paras"] if HYPHEN in p["h"])
print("guiones U+2010 residuales:", hy)

json.dump({"blocks": blocks_out}, open(OUT, "w", encoding="utf-8"),
          ensure_ascii=False, indent=1)
print("escrito:", OUT)
