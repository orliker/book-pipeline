# -*- coding: utf-8 -*-
"""Estampa metadatos profesionales en el PDF final."""
import sys
import fitz

src = sys.argv[1]
dst = sys.argv[2] if len(sys.argv) > 2 else src.replace(".pdf", "_meta.pdf")

d = fitz.open(src)
d.set_metadata({
    "title": "El Creador — Arco I · El Niño de Nébira",
    "author": "Alexander Briceño",
    "subject": "Novela de fantasía · Arco I: El Niño de Nébira · Edición definitiva",
    "keywords": "El Creador, Alexander Briceño, fantasía, Nébira, Ether, Vacío",
    "creator": "Edición premium — pipeline Paged.js",
    "producer": "El Creador · Edición de publicación",
})
d.save(dst, garbage=4, deflate=True)
print("metadatos →", dst)
