"""Print the CHANGELOG.md section for one version (used by the release job)."""
import pathlib
import sys

version = sys.argv[1]
text = pathlib.Path("CHANGELOG.md").read_text(encoding="utf-8")
notes = ""
for part in text.split("\n## ")[1:]:
    head, _, body = part.partition("\n")
    if head.split()[0] == version:
        notes = body.strip()
        break
print(notes or f"Roost Cards {version}")
print()
print("**Update:** in HACS open Roost Cards and tap Update. By hand: download the source code below and copy "
      "everything in its `dist` folder (`roost-cards.js` and the `roost-assets` folder) into `config/www`, "
      "then add `/local/roost-cards.js` as a dashboard resource. Then refresh the dashboard (pull down on a phone).")
print()
print("All versions: [CHANGELOG.md](CHANGELOG.md)")
