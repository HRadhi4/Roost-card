import re, json
core=open('out/roost-icons-core.js').read()
d=json.load(open('/tmp/icv/roost-icons.json'))
mp=re.search(r'const ROOST_ICON_MAP = (\{.*?\});\n', core).group(1)
p='/home/claude/athom_for_dummies/custom_components/athom_hub/panel/roost-icons.js'; s=open(p).read()
thin=json.dumps({k:[v["t"],"","",v["k"]] for k,v in d.items()},separators=(",",":"))
s=re.sub(r'const ROOST_ICONS = \{.*?\};\n', lambda m: 'const ROOST_ICONS = '+thin+';\n', s, count=1, flags=re.S)
s=re.sub(r'const ROOST_ICON_MAP = \{.*?\};\n', lambda m: 'const ROOST_ICON_MAP = '+mp+';\n', s, count=1, flags=re.S)
open(p,'w').write(s)
p='/home/claude/roost-card/dist/roost-cards.js'; s=open(p).read()
a=s.index("// ------------------------------------------------------------------ Roost icons"); b=s.index("const CARDS = [")
s=s[:a]+"// ------------------------------------------------------------------ Roost icons\n"+core+"\n"+s[b:]
open(p,'w').write(s); print("embedded")
