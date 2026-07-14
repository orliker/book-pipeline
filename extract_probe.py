# -*- coding: utf-8 -*-
"""Sondeo: fuentes, colores y tamaños usados en el PDF final."""
import sys, io, json, collections
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")
import fitz

d = fitz.open(r"C:\Users\orlai\Downloads\El_Creador_Arco_1_Edicion_Final_Publicacion.pdf")
stats = collections.Counter()
samples = {}
for pno in range(2, len(d)):
    page = d[pno]
    for blk in page.get_text("dict")["blocks"]:
        if blk.get("type") != 0:
            continue
        for line in blk["lines"]:
            for sp in line["spans"]:
                key = (sp["font"], round(sp["size"], 1), sp["color"])
                stats[key] += len(sp["text"])
                if key not in samples and sp["text"].strip():
                    samples[key] = (pno + 1, sp["text"].strip()[:60])
for key, n in stats.most_common(25):
    print(n, key, "->", samples.get(key))
