import fitz, sys
d = fitz.open("El_Creador_ArcoI.pdf")
# argumentos: lista de "buscar" -> renderiza la 1a página que lo contiene
# o números de página directos (1-based)
args = sys.argv[1:]
def render(pno, tag):
    pg = d[pno]
    pix = pg.get_pixmap(matrix=fitz.Matrix(2.1, 2.1))
    fn = f"pdf_{tag}.png"
    pix.save(fn)
    print("saved", fn, "page", pno+1)
for a in args:
    if a.isdigit():
        render(int(a)-1, a.zfill(2))
    else:
        for i in range(d.page_count):
            if a.lower() in d[i].get_text().lower():
                render(i, a[:10].replace(" ", "_"))
                break
        else:
            print("not found:", a)
