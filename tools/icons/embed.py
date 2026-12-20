"""Put the freshly built icon pack (out/roost-icons-core.js) into dist/roost-cards.js.

Only the icon block is replaced: from "// Roost icons: drawn for Roost." to the line that
defines roostIcon. Everything around it (cards added later included) stays as it is.
"""
import os

here = os.path.dirname(os.path.abspath(__file__))
core = open(os.path.join(here, "out", "roost-icons-core.js")).read()
p = os.path.join(here, "..", "..", "dist", "roost-cards.js")
s = open(p).read()
assert s.count("const ROOST_ICONS =") == 1, "expected one icon block"
a = s.index("// Roost icons: drawn for Roost.")
b = s.index("\n", s.index("const roostIcon = (icon) =>", a)) + 1
open(p, "w").write(s[:a] + core + s[b:])
print("embedded")
