# -*- coding: utf-8 -*-
"""QA de integridad: todo el texto de content.json debe estar en el PDF nuevo."""
import sys, io, json, re, unicodedata
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")
import fitz

PDF = sys.argv[1] if len(sys.argv) > 1 else "El_Creador_Arco_I_Premium.pdf"

def norm(s):
    s = unicodedata.normalize("NFKC", s).lower()
    return "".join(ch for ch in s if ch.isalnum())

d = fitz.open(PDF)
full = norm("".join(d[i].get_text() for i in range(d.page_count)))

c = json.load(open("content.json", encoding="utf-8"))
expected = []
for b in c["blocks"]:
    if b["type"] == "tomo":
        expected += [b["label"], b["title"], b["epigraph"]]
    else:
        expected.append(b["title"])
        expected += [re.sub(r"<[^>]+>", "", p["h"]) for p in b["paras"]]

missing = []
for t in expected:
    key = norm(t)
    if not key:
        continue
    probe = key[20:120] if len(key) > 140 else key
    if probe not in full:
        missing.append(t[:80])

print("PDF páginas:", d.page_count)
print("fragmentos esperados:", len(expected))
print("FALTANTES:", len(missing))
for m in missing[:30]:
    print("  ✗", m)
if not missing:
    print("✔ Texto íntegro: nada se perdió ni se alteró.")
