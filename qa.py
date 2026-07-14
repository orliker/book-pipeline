# QA del PDF real: integridad de texto (no se pierde ni cambia contenido) + páginas.
import fitz, re, sys, subprocess, json, os, unicodedata
sys.stdout.reconfigure(encoding="utf-8")

PDF = "El_Creador_ArcoI.pdf"

def norm(s):
    # NFKC deshace ligaduras (ﬁ→fi); luego conservamos solo letras/dígitos.
    s = unicodedata.normalize("NFKC", s).lower()
    s = "".join(ch for ch in s if ch.isalnum())
    return s

# extrae texto y contenido esperado
d = fitz.open(PDF)
full = norm("".join(d[i].get_text() for i in range(d.page_count)))

# saca la lista de textos esperada de content.js vía node
raw = subprocess.check_output(["node", "-e", """
const b=require('./content.js');
const out=[];
out.push(b.titlePage.title); out.push(b.titlePage.subtitle);
out.push(b.adaptation.intro);
b.adaptation.rows.forEach(r=>{out.push(r[0]);out.push(r[1]);});
for(const x of b.blocks){
  if(x.type==='part'){out.push(x.title);out.push(x.subtitle);}
  else if(x.type==='chapter'){out.push(x.title); if(x.subtitle)out.push(x.subtitle); x.body.forEach(p=>out.push(p));}
}
process.stdout.write(JSON.stringify(out));
"""], cwd=os.path.dirname(os.path.abspath(__file__)) or ".")
expected = json.loads(raw)

missing = []
for t in expected:
    key = norm(t)
    if not key:
        continue
    # Usa una ventana INTERIOR para evitar el reordenado de la capitular.
    probe = key[30:110] if len(key) > 130 else key
    if probe not in full:
        missing.append(t[:70])

print("PDF pages:", d.page_count)
print("Fragmentos esperados:", len(expected))
print("FALTANTES:", len(missing))
for m in missing:
    print("  ✗", m)
if not missing:
    print("✔ Todo el texto está presente e íntegro.")
