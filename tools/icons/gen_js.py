import json
d=json.load(open('/tmp/icv/roost-icons.json'))
MAP = {
 "plus":"plus","minus":"minus","minus-thick":"minus","close":"close","undo":"undo","redo":"redo","arrow-up":"arrow-up","arrow-down":"arrow-down","arrow-left":"arrow-left","arrow-right":"arrow-right",
 "chevron-up":"chevron-up","chevron-down":"chevron-down","chevron-left":"chevron-left","chevron-right":"chevron-right","menu":"menu","dots-horizontal":"more","dots-horizontal-circle-outline":"more",
 "pencil":"pencil","content-copy":"copy","magnify":"search","text-search":"search","content-save":"save","download":"download","upload":"upload","file-upload-outline":"upload","file-download-outline":"download",
 "eye-outline":"eye","eye-off-outline":"eye-off","lock":"lock","lock-open-variant":"lock-open","lock-open-variant-outline":"lock-open","grid":"grid","view-grid-outline":"grid","layers-outline":"layers",
 "ruler":"ruler","ruler-square":"ruler","rotate-right":"rotate","rotate-left":"rotate-left","cursor-move":"move","play":"play","play-outline":"play","pause":"pause","stop":"stop","stop-circle-outline":"stop",
 "volume-plus":"volume-up","volume-minus":"volume-down","volume-off":"mute","swap-horizontal":"swap","swap-vertical":"swap","history":"history","star-outline":"star","help-circle-outline":"help",
 "image-outline":"image","image-plus-outline":"image-add","file-image-plus-outline":"image-add","camera-plus-outline":"image-add","image-multiple-outline":"image","camera-image":"image","text":"text","format-title":"title",
 "link-variant":"link","link-variant-off":"link-off","cube-outline":"cube","rotate-3d-variant":"cube","floor-plan":"floor-plan","walk":"walk","camera-iris":"aperture","radio-tower":"rf","remote":"remote",
 "snowflake":"snowflake","fire":"flame","arrow-oscillating":"oscillate","video-input-hdmi":"input","usb-port":"usb","chip":"chip","memory":"chip","monitor-dashboard":"dashboard","view-dashboard-edit-outline":"dashboard",
 "card-outline":"card","card-bulleted-outline":"card","card-bulleted-settings-outline":"card","puzzle-outline":"puzzle","gesture-tap":"tap","gesture-tap-button":"tap","gesture-swipe-horizontal":"swipe",
 "arrow-expand-all":"expand","fit-to-page-outline":"expand","fit-to-screen-outline":"expand","arrow-collapse-all":"collapse","call-split":"split","autorenew":"refresh","update":"refresh","wifi-sync":"refresh",
 "devices":"devices","emoticon-outline":"smile","cursor-default-outline":"select","selection-off":"selection","select-group":"selection","selection-multiple":"selection","vector-square":"selection",
 "home-automation":"smart-home","home-assistant":"smart-home","tape-measure":"tape-measure","timer-outline":"sleep-timer","power-sleep":"sleep","delete-outline":"bin","delete-restore":"undo",
 "check":"check","check-circle-outline":"check","check-decagram-outline":"check","alert-circle-outline":"warning","cog-outline":"settings","tune-variant":"settings","power":"power","home":"home","home-outline":"home","home-import-outline":"home",
 "sofa":"sofa","sofa-outline":"sofa","bed":"bed","bed-king":"bed","stove":"hob","door":"door","door-closed":"door","door-open":"door-open","door-sliding":"door","desk":"desk","coffee-maker":"coffee",
 "television":"tv","tablet":"tablet","cellphone":"phone","cellphone-arrow-down":"phone","monitor":"desktop","watch-variant":"clock","wifi":"wifi","router-wireless":"router","light-switch":"switch",
 "toggle-switch-outline":"switch","weather-sunny":"sun","white-balance-sunny":"sun","weather-night":"moon","weather-partly-cloudy":"weather","movie-open":"movie","exit-run":"away","account-heart":"family","account":"person",
 "stairs":"stairs","stairs-up":"stairs","stairs-box":"stairs","curtains":"curtains","curtains-closed":"curtains","window-closed-variant":"window","lightbulb":"bulb","lightbulb-outline":"bulb","lightbulb-on":"bulb",
 "lightbulb-on-outline":"bulb","lightbulb-group-outline":"bulb","ceiling-light":"ceiling-light","ceiling-light-outline":"ceiling-light","ceiling-light-multiple-outline":"ceiling-light","chandelier":"chandelier",
 "floor-lamp-outline":"lamp-floor","lamp-outline":"table-lamp","desk-lamp":"table-lamp","desk-lamp-on":"table-lamp","spotlight":"spotlight","spotlight-beam":"spotlight","light-flood-down":"spotlight",
 "wall-sconce-flat-variant":"wall-light","wall-sconce-flat-outline":"wall-light","coach-lamp":"garden-light","led-strip-variant":"led-strip","ceiling-fan":"ceiling-fan","fan":"fan","fan-speed-1":"fan","fan-speed-2":"fan","fan-speed-3":"fan","fan-chevron-up":"fan",
 "air-conditioner":"ac","thermometer":"thermometer","thermometer-plus":"temperature-hot","thermometer-minus":"temperature-cold","thermostat-auto":"thermostat","water-percent":"humidity","robot-vacuum":"vacuum",
 "washing-machine":"washer","printer-outline":"printer","speaker":"speaker","power-socket":"plug","flower":"garden","balcony":"balcony","silverware-fork-knife":"dining","shower":"shower","gate-arrow-right":"gate",
 "radar":"presence","shield-check-outline":"alarm","import":"download","arrow-up-bold-circle-outline":"arrow-up","arrow-down-bold-circle-outline":"arrow-down","chevron-up-box-outline":"chevron-up","chevron-down-box-outline":"chevron-down",
 "arrow-expand-horizontal":"expand","arrow-collapse-horizontal":"collapse","arrow-expand-vertical":"expand","arrow-collapse-up":"collapse","view-split-vertical":"split","eye-off":"eye-off",
 "open-in-app":"expand","view-column-outline":"grid","view-agenda-outline":"grid","view-split-vertical":"split","crop-portrait":"phone","pencil-outline":"pencil","phone-rotate-portrait":"rotate","crop-portrait":"phone","crop-landscape":"tablet","download-outline":"download","numeric":"text","chip-outline":"chip",
}
MAP.update(json.load(open(__file__.replace('gen_js.py', 'map5.json'))))  # the fifth set: task bar icons
MAP.update(json.load(open(__file__.replace('gen_js.py', 'map6.json'))))  # the sixth set: files and folders
MAP.update(json.load(open(__file__.replace('gen_js.py', 'map7.json'))))  # the seventh set: places and tools
missing=[v for v in MAP.values() if v not in d]
assert not missing, missing
VER=7
data=json.dumps({k:[v["t"],v["p"],v["s"],v["k"]] for k,v in d.items()},separators=(",",":"))
mp=json.dumps(MAP,separators=(",",":"))
core = f'''// Roost icons: drawn for Roost. "roost:" thin lines; "roost-duo:" bolder line with a soft filled part.
// Shared by Roost Cards, Roost Builder, Roost Atelier and Athom Hub: whichever loads first registers them, a newer copy
// replaces an older one, and nothing is loaded from outside.
const ROOST_ICON_VERSION = {VER};
const ROOST_ICONS = {data};
const ROOST_ICON_MAP = {mp};
function registerRoostIcons() {{
  try {{
    const ci = (window.customIcons = window.customIcons || {{}});
    if (ci.roost && (ci.roost.version || 0) >= ROOST_ICON_VERSION) return;
    const list = async () => Object.entries(ROOST_ICONS).map(([name, i]) => ({{ name, keywords: String(i[3]).split(" ") }}));
    ci.roost = {{ version: ROOST_ICON_VERSION, getIcon: async (name) => ({{ path: ROOST_ICONS[name]?.[0] || "", viewBox: "0 0 24 24" }}), getIconList: list }};
    ci["roost-duo"] = {{ version: ROOST_ICON_VERSION, getIcon: async (name) => {{ const i = ROOST_ICONS[name]; return i ? {{ path: i[1], secondaryPath: i[2], viewBox: "0 0 24 24" }} : {{ path: "" }}; }}, getIconList: list }};
    window.RoostIcons = {{ map: ROOST_ICON_MAP, has: (n) => !!ROOST_ICONS[n] }};
  }} catch (e) {{ /* no window: nothing to register */ }}
}}
registerRoostIcons();
// "mdi:sofa" becomes "roost:sofa" when the pack has a drawing for it; anything else stays as it is.
const roostIcon = (icon) => {{ const m = /^mdi:(.+)$/.exec(String(icon || "")); const r = m && ROOST_ICON_MAP[m[1]]; return r ? `roost:${{r}}` : icon; }};
'''
open('out/roost-icons-core.js','w').write(core)
open('out/roost-icons.js','w').write(core+"\nexport { roostIcon, ROOST_ICON_MAP, registerRoostIcons };\n")
print(len(core), len(MAP))
