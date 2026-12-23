// The languages of Roost Cards: English, Arabic, French, Spanish, Russian and Chinese. It runs with every `npm test`.
//  1. Every word that has Arabic has the other four as well, with the same numbers in it.
//  2. Phrases with a number or a name inside read right, plurals included.
//  3. A text is translated from its English, never from its own translation, and English comes back when it is chosen.
import fs from "fs";
import { JSDOM } from "jsdom";

const src = fs.readFileSync("dist/roost-cards.js", "utf8");
let fails = 0, checks = 0;
const check = (ok, msg) => { checks++; if (!ok) { fails++; console.error(`FAIL languages: ${msg}`); } };
const w = new JSDOM(`<!doctype html><body></body>`, { runScripts: "outside-only", pretendToBeVisual: true }).window;
w.customElements.define("ha-icon", class extends w.HTMLElement {});
w.eval(`${src}\n;window.__l = { AR_WORDS, AR_ED, L4_WORDS, L4_PATTERNS };`);
const { AR_WORDS, AR_ED, L4_WORDS, L4_PATTERNS } = w.__l, L = w.RoostLang;

// 1
const lost = [...new Set([...Object.keys(AR_WORDS), ...Object.keys(AR_ED)])].filter((k) => !Object.hasOwn(L4_WORDS, k));
check(!lost.length, `${lost.length} words have Arabic but not French, Spanish, Russian and Chinese (L4_WORDS): ${lost.slice(0, 20).join(" | ")}`);
const nums = (x) => /:(do|lamp|view)$/.test(x) ? "" : (x.replace(/3D/g, "").match(/\d+/g) || []).join();
for (const [k, v] of Object.entries(L4_WORDS)) {
  const p = v.split("¦");
  check(p.length === 4 && p.every((x) => x.trim()), `"${k}" needs four translations`);
  for (const x of p.slice(0, 3)) check(nums(x) === nums(k), `numbers differ: "${k}" and "${x}"`);
}
for (const [re, to] of L4_PATTERNS) { const p = to.split("¦"); check(p.length === 4 && p.every(Boolean), `${re} needs four translations`); }

// 2
const want = {
  "See all": ["Tout voir", "Ver todo", "Все", "查看全部"],
  "1 light on": ["1 lumière allumée", "1 luz encendida", "1 светильник горит", "1 盏灯开着"],
  "3 lights on": ["3 lumières allumées", "3 luces encendidas", "3 светильника горят", "3 盏灯开着"],
  "11 lights are on": ["11 lumières allumées", "11 luces encendidas", "11 светильников горят", "11 盏灯开着"],
  "Good morning, Layla": ["Bonjour, Layla", "Buenos días, Layla", "Доброе утро, Layla", "早上好，Layla"],
  "Curtain open · 40% open": ["Rideau ouvert · ouvert à 40 %", "Cortina: abierto · abierto al 40 %", "Шторы: открыто · открыто на 40 %", "窗帘已打开 · 打开 40%"],
  "Monday 16 November": ["lundi 16 novembre", "lunes, 16 de noviembre", "понедельник, 16 ноября", "11月16日星期一"],
  "Wed, Nov 18": ["mer. 18 nov.", "mié, 18 nov", "ср, 18 нояб.", "11月18日周三"],
  "Since 2 h ago": ["Depuis 2 h", "Desde hace 2 h", "Уже 2 ч", "已 2 小时"],
  "Saeed is home": null, "21.5°C": null, "Netflix": null,
};
["fr", "es", "ru", "zh"].forEach((lang, i) => { for (const [en, t] of Object.entries(want)) { const got = L.line(en, lang), right = t ? t[i] : en; check(got === right, `${lang}: "${en}" gives "${got}", not "${right}"`); } });
check(L.line("See all", "en") === "See all", "English stays English");
check(L.pick({ locale: { language: "fr-CA" } }) === "fr" && L.pick({ locale: { language: "zh-Hans" } }) === "zh" && L.pick({ locale: { language: "de" } }) === "en", "the language of Home Assistant is followed");
check(L.loc({ locale: { language: "en-GB" } }) === "en-GB" && L.loc({ locale: { language: "en" } }, { language: "ru" }) === "ru", "dates are written in the language shown");

// 3
{
  const el = w.document.createElement("div"); el.attachShadow({ mode: "open" }).innerHTML = `<b>Fan</b><button aria-label="Close">Bedroom</button><i data-as="do">Open</i>`;
  el._hass = { locale: { language: "fr" } };
  const now = () => `${el.shadowRoot.textContent}/${el.shadowRoot.querySelector("button").getAttribute("aria-label")}`;
  L.apply(el); const one = now(); L.apply(el);
  check(one === "VentilateurChambreOuvrir/Fermer" && now() === one, `French twice gives ${now()}`);
  el._hass = { locale: { language: "es" } }; L.apply(el); check(now() === "VentiladorDormitorioAbrir/Cerrar", `then Spanish gives ${now()}`);
  el._hass = { locale: { language: "en" } }; L.apply(el); check(now() === "FanBedroomOpen/Close", `then English gives ${now()}`);
  check(el.style.direction !== "rtl", "only Arabic turns the card right to left");
}
console.log(fails ? `languages: ${fails} failed` : `languages: all ${checks} passed (${Object.keys(L4_WORDS).length} words in six languages)`);
process.exit(fails ? 1 : 0);
