# book-pipeline — automated print-ready typesetting

Takes a raw PDF manuscript and produces a **print-ready book**: text extraction, programmatic layout,
per-chapter ornamentation, and an iterative fitting algorithm that eliminates half-empty pages.

Output on the manuscript it was built for: **211 pages, US Letter, 4,322 / 4,322 text fragments verified.**

> The manuscript itself is not included — it's an unpublished novel. This repository is the pipeline.

---

## The interesting problem

Automated typesetting is easy to do badly. The classic failure is the **runt page**: a chapter ends three
lines into a fresh page, leaving 95% of it blank. It looks amateur, it wastes paper, and no amount of
CSS tells you it's happening — you only find out after you render.

So `fit.js` closes the loop:

1. Build the book and render it.
2. **Measure** how full the last page of every chapter is.
3. For any chapter whose final page falls below **30% fill**, adjust that chapter's leading —
   compress up to −4.5%, or stretch up to +7.5%.
4. Re-render. Repeat until it converges.

On the target manuscript it converged in **4 rounds**. The adjustments are per-chapter and small enough
that no reader would notice; the alternative is a human nudging line-heights by hand for an afternoon.

## The pipeline

| Stage | What it does |
|---|---|
| `extract.py` | PDF → `content.json`. Regroups lines into paragraphs by vertical gap (~20pt), de-hyphenates U+2010, rejoins paragraphs split across pages when terminal punctuation is missing. |
| `build2.js` | Emits the book as HTML: cover, front matter, table of contents with **real page numbers** (`target-counter`), chapters tagged by theme. |
| `deco2.js` | Procedural ornamentation per chapter — corner sigils, glyph columns, adaptive chapter endings (a *cul-de-lampe* when the last page runs short). |
| `fit.js` | The anti-runt-page loop described above. |
| `render.js` | Paged.js + Puppeteer → PDF. |
| `qa2.py` | **Integrity check**: every text fragment from the source must survive to the output. 4,322/4,322. |
| `raster.py` | Renders pages to images for visual QA. |

## Why the QA step exists

A transformation pipeline that silently drops a paragraph is worse than one that crashes. `qa2.py` exists
so that "the PDF built successfully" and "the PDF contains the whole book" are two different claims, and
both get checked. I don't ship pipelines I can't verify.

## Stack

Python · PyMuPDF · Node.js · Paged.js · Puppeteer

## Running it

```bash
pip install pymupdf
npm install
python extract.py manuscript.pdf     # → content.json
node fit.js                          # build → render → measure → adjust → repeat
node render.js --pdf
python qa2.py                        # integrity check
```

---

**Alexander Ruiz** — Porto, Portugal · orlaikerpo@gmail.com
