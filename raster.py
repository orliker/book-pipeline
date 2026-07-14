# -*- coding: utf-8 -*-
"""Rasteriza páginas del PDF a PNG para QA visual. Uso: python raster.py pdf p1 p2 ..."""
import sys
import fitz

pdf = sys.argv[1]
pages = [int(x) for x in sys.argv[2:]]
d = fitz.open(pdf)
for p in pages:
    pg = d[p - 1]
    pix = pg.get_pixmap(dpi=110)
    out = f"qa_p{p:03d}.png"
    pix.save(out)
    print(out)
