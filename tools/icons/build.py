import json, re, sys
sys.path.insert(0, '.')
from icons import ICONS
from icons2 import ICONS2
from icons3 import ICONS3
from icons4 import ICONS4
from icons5 import ICONS5
from icons6 import ICONS6
from icons7 import ICONS7
from icons8 import ICONS8
ICONS = {**ICONS, **ICONS2, **ICONS3, **{k: (v[0], v[1], '') for k, v in ICONS4.items()}, **ICONS5, **ICONS6, **ICONS7, **ICONS8}
from picosvg.svg import SVG
def paths(inner, stroke, w=1.7):
    if not inner: return ""
    g = f'<g fill="none" stroke="#000" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round">{inner}</g>' if stroke else f'<g fill="#000">{inner}</g>'
    svg = SVG.fromstring(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">{g}</svg>').topicosvg(ndigits=1)
    ds = [p.d for p in svg.shapes()]
    return " ".join(ds)
out = {}
for name, (kw, line, tone) in ICONS.items():
    out[name] = {"p": paths(line, True), "s": paths(tone, False), "k": kw, "t": paths(line, True, 1.2)}
json.dump(out, open('/tmp/icv/roost-icons.json', 'w'))
# preview sheet
cells = []
for i, (n, v) in enumerate(out.items()):
    x, y = (i % 12) * 64, (i // 12) * 78
    cells.append(f'<g transform="translate({x+8},{y+6}) scale(2)"><path d="{v["s"]}" fill="#7C5CFF" opacity=".45"/><path d="{v["p"]}" fill="#2A2350"/></g><text x="{x+32}" y="{y+68}" font-size="9" text-anchor="middle" font-family="sans-serif">{n}</text>')
rows = (len(out) + 11) // 12
open('/tmp/icv/sheet.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="768" height="{rows*78}" style="background:#fff"><rect width="100%" height="100%" fill="#fff"/>{"".join(cells)}</svg>')
print(len(out), sum(len(v["p"])+len(v["s"]) for v in out.values()))
