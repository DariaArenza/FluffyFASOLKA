// 24_podwodna_dane.js — Podwodna twierdza (BI=2, tower defense): paleta, wieże, wrogowie, trzy mapy, fale, zapis
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Mapa jest projektowana w przestrzeni 360×640 i skalowana do ekranu (tdTf w 26_podwodna_wyglad.js).
const TD_W = 360,
  TD_H = 640;
const TDC = {
  deep: "#1D2C78",
  deep2: "#2B58AE",
  water: "#3F8FD8",
  rock: "#5A4FA6",
  rockL: "#6F64BE",
  rockD: "#463C8C",
  rockDD: "#352D70",
  // nalot z krasnorostów (różowy „mech” morski) na skałach
  crust: "#D99BCB",
  crustL: "#EFC8E2",
  crustD: "#B97FB0",
  path: "#DCD6F4",
  pathL: "#EDE9FC",
  pathE: "#B6ACE0",
  arrow: "rgba(132,112,200,.55)",
  stone: "#A9A3D3",
  stoneL: "#C9C4EA",
  stoneD: "#847DB8",
  crys: "#A9E6FA",
  crysL: "#E6F9FF",
  crysD: "#6FBCE6",
  coral1: "#F58DB8",
  coral2: "#B98AF0",
  coral3: "#5FD6C8",
  coral4: "#FF9E8A",
  kelp: "#6CCB7E",
  kelpD: "#47A866",
  lamp: "#FFD27A",
  gold: "#F7C844",
  ink: "#2E2A36",
};
// Wieże: cost – cena w monetach, up – ulepszenia [monety, energia], wartości dla poziomów 1–5.
// multi – ile celów naraz, kslow – spowolnienie od kolców, bspl – zasięg pękającej bańki, weak – premia do obrażeń na stwory w bańce,
// pierce – przebija pancerz, crit – co który strzał podwójny; lv3/lv5 – opis umiejętności odblokowanej na tym poziomie.
// fa – farma kryształków (nie strzela, w czasie fali daje energię co gen s). mut: 1 – wieża z mutacji (łączenie dwóch wież).
// Zasięg „cała mapa” (Strażnica, Diamentowa iglica)
const TD_ALL = 999;
const TD_TOWERS = {
  // Każda wieża ma swoją rolę i dwa progi: na 3. i 5. poziomie dostaje nową umiejętność (opis: lv3, lv5).
  // Kryształowa – szybkostrzelna. Celuje w stwora najbliżej kryształu. Słaba na pancerz (małe trafienia).
  kr: {
    n: "Kryształowa",
    r: "Szybkostrzelna – celuje w stwory najbliżej kryształu.", // krótka rola w chmurce opisu
    d: "Szybkie strzały w stwory najbliżej kryształu. Świetna na ławice i węgorze, słaba na pancerz krabów.",
    cost: 45,
    up: [
      [35, 1],
      [60, 2],
      [95, 3],
      [140, 4],
    ],
    dmg: [6, 8, 11, 14, 18],
    rng: [82, 86, 90, 94, 98],
    rate: [0.5, 0.45, 0.4, 0.36, 0.32],
    multi: [1, 1, 2, 2, 3],
    lv3: "strzela w 2 stwory naraz",
    lv5: "strzela w 3 stwory naraz",
  },
  // Koralowa – moździerz. Celuje tam, gdzie stworów jest najwięcej, wolno, ale mocno w obszarze.
  ko: {
    n: "Koralowa",
    r: "Moździerz – trafia tam, gdzie stworów jest najwięcej.", // krótka rola w chmurce opisu
    d: "Ciężkie kolczaste nasiona spadają tam, gdzie stworów jest najwięcej, i ranią wszystkie wokół.",
    cost: 60,
    up: [
      [45, 1],
      [75, 2],
      [115, 3],
      [165, 4],
    ],
    dmg: [12, 18, 25, 34, 46],
    rng: [90, 95, 100, 106, 112],
    rate: [1.45, 1.36, 1.27, 1.18, 1.1],
    spl: [32, 35, 40, 43, 50],
    kslow: [0, 0, 0.8, 0.8, 0.7],
    lv3: "kolce spowalniają trafione stwory o 20%",
    lv5: "większy wybuch, kolce spowalniają o 30%",
  },
  // Bąbelkowa – wsparcie. Wybiera stwory jeszcze niespowolnione.
  ba: {
    n: "Bąbelkowa",
    r: "Wsparcie – zamyka stwory w bańce i je spowalnia.", // krótka rola w chmurce opisu
    d: "Zamyka w bańce stwory, które jeszcze nie są spowolnione. Prawie nie rani – pomaga innym wieżom.",
    cost: 40,
    up: [
      [30, 1],
      [55, 2],
      [90, 3],
      [130, 4],
    ],
    dmg: [2, 3, 4, 5, 7],
    rng: [82, 86, 90, 95, 100],
    rate: [1, 0.95, 0.9, 0.85, 0.8],
    slow: [0.6, 0.52, 0.45, 0.4, 0.34],
    sd: [1.5, 1.8, 2.1, 2.4, 2.8],
    bspl: [0, 0, 26, 30, 36],
    weak: [0, 0, 0, 0, 0.25],
    lv3: "bańka pęka i spowalnia też stwory obok",
    lv5: "stwory w bańce dostają o 25% więcej obrażeń od wszystkich wież",
  },
  // Strażnica – armata. Strzela na całą mapę (TD_ALL), rzadko i bardzo mocno w najsilniejszego stwora; wybuch rani też stwory obok.
  st: {
    n: "Strażnica",
    r: "Armata – strzela w najsilniejszego stwora na całej mapie.", // krótka rola w chmurce opisu
    d: "Armata: strzela na całą mapę w najsilniejszego stwora. Rzadko, ale bardzo mocno – wybuch rani też stwory tuż obok.",
    cost: 85,
    up: [
      [60, 1],
      [95, 2],
      [140, 3],
      [190, 4],
    ],
    dmg: [32, 46, 64, 88, 120],
    rng: [TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL],
    rate: [2.8, 2.7, 2.6, 2.5, 2.4],
    blast: [20, 22, 24, 26, 30],
    pierce: [0, 0, 1, 1, 1],
    crit: [0, 0, 0, 0, 3],
    lv3: "przebija pancerz krabów",
    lv5: "co 3. strzał trafia podwójnie",
  },
  fa: {
    n: "Perłopław",
    r: "Farma – w czasie fali hoduje energię ◆.", // krótka rola w chmurce opisu
    d: "Farma kryształków: nie strzela, ale w czasie fali wyhodowuje energię ◆.",
    cost: 50,
    farm: 1,
    up: [
      [40, 0],
      [60, 0],
      [90, 0],
      [130, 0],
    ],
    gen: [24, 17, 13, 10.5, 8.5],
    dmg: [0, 0, 0, 0, 0],
    rng: [0, 0, 0, 0, 0],
    rate: [1, 1, 1, 1, 1],
  },
  // ---------- mutacje (łączenie dwóch sąsiednich wież za TD_MERGE energii) ----------
  dia: {
    n: "Diamentowa iglica",
    r: "Mutacja: super-snajper na całą mapę.", // krótka rola w chmurce opisu
    d: "Mutacja: super-snajper. Największe obrażenia w grze, strzela na całą mapę, zawsze przebija pancerz, a diament rozpryskuje się na stwory obok.",
    mut: 1,
    up: [
      [90, 2],
      [140, 3],
      [200, 4],
      [270, 5],
    ],
    dmg: [58, 80, 106, 138, 180],
    rng: [TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL],
    rate: [1.8, 1.7, 1.6, 1.5, 1.4],
    blast: [26, 28, 30, 33, 36],
  },
  uk: {
    n: "Parzący ukwiał",
    r: "Mutacja: pociski zatruwają stwory.", // krótka rola w chmurce opisu
    d: "Mutacja: pociski w obszarze zatruwają stwory – tracą zdrowie jeszcze przez 3 s.",
    mut: 1,
    up: [
      [90, 2],
      [140, 3],
      [200, 4],
      [270, 5],
    ],
    dmg: [14, 20, 27, 36, 48],
    rng: [92, 97, 102, 108, 114],
    rate: [1.3, 1.22, 1.14, 1.06, 1],
    spl: [34, 38, 42, 46, 52],
    poi: [6, 9, 13, 18, 24],
  },
  wir: {
    n: "Wir",
    r: "Mutacja: wir rani i spowalnia wszystko wokół.", // krótka rola w chmurce opisu
    d: "Mutacja: co chwilę wiruje woda – rani wszystkie stwory w zasięgu (także meduzy) i je spowalnia.",
    mut: 1,
    up: [
      [90, 2],
      [140, 3],
      [200, 4],
      [270, 5],
    ],
    dmg: [5, 7, 10, 13, 17],
    rng: [68, 72, 77, 82, 88],
    rate: [0.85, 0.8, 0.75, 0.7, 0.65],
    slow: [0.55, 0.5, 0.45, 0.4, 0.36],
    sd: [1.1, 1.2, 1.3, 1.4, 1.5],
  },
  lm: {
    n: "Latarnia morska",
    r: "Mutacja: promień przeskakuje między stworami.", // krótka rola w chmurce opisu
    d: "Mutacja: promień światła sięga całej mapy i przeskakuje między kilkoma stworami naraz.",
    mut: 1,
    up: [
      [90, 2],
      [140, 3],
      [200, 4],
      [270, 5],
    ],
    dmg: [11, 15, 20, 27, 36],
    rng: [TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL],
    rate: [1.7, 1.6, 1.5, 1.4, 1.3],
    chain: [3, 3, 4, 4, 5],
  },
  lod: {
    n: "Lodowy kryształ",
    r: "Mutacja: odłamek na chwilę zamraża stwora.", // krótka rola w chmurce opisu
    d: "Mutacja: lodowy odłamek na chwilę zamraża stwora (wielką płaszczkę tylko spowalnia).",
    mut: 1,
    up: [
      [90, 2],
      [140, 3],
      [200, 4],
      [270, 5],
    ],
    dmg: [22, 31, 42, 56, 74],
    rng: [100, 106, 112, 118, 126],
    rate: [1.4, 1.34, 1.28, 1.22, 1.16],
    frz: [0.6, 0.7, 0.8, 0.9, 1],
  },
};
// Wieże do zbudowania na pustym kręgu (mutacje powstają tylko z łączenia)
const TD_TORD = ["kr", "ko", "ba", "st", "fa"];
const TD_LVMAX = 5;
// Łączenie: dwie sąsiednie wieże na tym samym poziomie (do TD_MERGE_D px od siebie) za TD_MERGE energii
// zamieniają się w mutację na tym samym poziomie
const TD_MERGE = 10,
  TD_MERGE_D = 125,
  TD_MIX = { "kr+kr": "dia", "kr+st": "dia", "ko+ko": "uk", "ko+kr": "uk", "ba+ba": "wir", "ba+ko": "wir", "st+st": "lm", "ko+st": "lm", "ba+kr": "lod", "ba+st": "lod" };
function tdMixOf(a, b) {
  return TD_MIX[[a, b].sort().join("+")] || null;
}
// Wrogowie: hp, sp – prędkość (px/s), gold – nagroda, r – promień, lives – ile żyć zabiera, fly – omija algi i miny,
// stun – [co ile s, zasięg, czas ogłuszenia wież], armor – pancerz (odejmowany od każdego trafienia),
// slowRes – odporność na spowolnienie (0–1), heal – [zasięg, % zdrowia/s] leczy pobliskie stwory
const TD_EN = {
  fish: { n: "Ławica", hp: 9, sp: 48, gold: 2, r: 6, lives: 1 },
  puff: { n: "Rozdymka", hp: 46, sp: 22, gold: 7, r: 10, lives: 1 },
  jelly: { n: "Meduza", hp: 24, sp: 30, gold: 5, r: 9, lives: 1, fly: 1 },
  eel: { n: "Węgorz", hp: 26, sp: 64, gold: 6, r: 8, lives: 1, slowRes: 0.5 },
  crab: { n: "Krab pancerny", hp: 50, sp: 19, gold: 10, r: 10, lives: 2, armor: 4 },
  horse: { n: "Konik morski", hp: 40, sp: 24, gold: 10, r: 9, lives: 1, heal: [48, 0.05] },
  ray: { n: "Płaszczka", hp: 95, sp: 25, gold: 14, r: 13, lives: 3, stun: [7, 70, 1.3] },
  boss: { n: "Wielka płaszczka", hp: 620, sp: 16, gold: 90, r: 24, lives: 10, stun: [6, 85, 1.6], armor: 3 },
};
// Kolejność w zapowiedzi fali
const TD_EORD = ["fish", "eel", "puff", "jelly", "crab", "horse", "ray", "boss"];
// Miny: dmg rośnie z mapą i falą, trafione stwory są oszołomione (spowolnione) przez stun s
const TD_MINE = { cost: 30, dmg: 150, r: 50, stun: 2 },
  TD_ALG = { cost: 25, slow: 0.55, r: 26 },
  TD_JAM = 3,
  TD_RUIN = 3;
// Trasy: punkty [x, y, rodzaj odcinka od poprzedniego punktu]
// "" zwykła droga, "s" schody między piętrami, "b" kolumna bąbelków (szybko), "+" prąd z biegiem (szybciej), "-" prąd pod prąd (wolniej)
const TD_LEVELS = [
  {
    id: "rafa",
    name: "Rafa koralowa",
    sub: "Łatwa · jedna trasa",
    diff: 1,
    waves: 8,
    hpMul: 2.0,
    bossMul: 0.6,
    coins: 130,
    lives: 20,
    perWave: 1,
    winBonus: 5,
    first: [2, 4, 6, 3, 5, 6],
    A: [
      [22, 548],
      [300, 548, ""],
      [300, 438, "s"],
      [60, 438, ""],
      [60, 328, "s"],
      [300, 328, ""],
      [300, 218, "s"],
      [60, 218, ""],
      [60, 118, "s"],
      [172, 118, ""],
    ],
    B: null,
    bands: [
      [-40, 400, 548],
      [30, 330, 438],
      [30, 330, 328],
      [30, 330, 218],
      [30, 300, 118],
    ],
    gate: [22, 548],
    base: [206, 118],
    mouse: [262, 118],
    pads: [
      [130, 493],
      [230, 493],
      [150, 383],
      [250, 383],
      [100, 273],
      [240, 273],
      [140, 163],
      [240, 163],
    ],
    algae: [{ x: 180, y: 328, pad: [170, 273] }],
    mines: [],
    crys: [],
    jam: null,
    ruins: null,
    deco: { coral: 1.2, kelp: 1, ruin: 0.4, crys: 0.5 },
    seed: 11,
  },
  {
    id: "ruiny",
    name: "Stare ruiny",
    sub: "Średnia · prądy, bąbelki, skróty",
    diff: 2,
    waves: 10,
    hpMul: 1.8,
    bossMul: 0.7,
    coins: 170,
    lives: 20,
    perWave: 2,
    winBonus: 12,
    first: [2, 3, 5, 4, 5, 6],
    A: [
      [338, 548],
      [200, 548, ""],
      [60, 548, "+"],
      [60, 438, "s"],
      [300, 438, ""],
      [300, 328, "s"],
      [180, 328, ""],
      [180, 218, "b"],
      [300, 218, ""],
      [300, 118, "s"],
      [214, 118, ""],
    ],
    B: [
      [338, 548],
      [200, 548, ""],
      [60, 548, "+"],
      [60, 438, "s"],
      [300, 438, ""],
      [300, 328, "s"],
      [180, 328, ""],
      [60, 328, "-"],
      [60, 218, "s"],
      [180, 218, ""],
      [300, 218, ""],
      [300, 118, "s"],
      [214, 118, ""],
    ],
    bands: [
      [30, 400, 548],
      [30, 330, 438],
      [30, 330, 328],
      [30, 330, 218],
      [60, 330, 118],
    ],
    gate: [338, 548],
    base: [180, 118],
    mouse: [118, 118],
    pads: [
      [150, 493],
      [250, 493],
      [90, 383],
      [170, 383],
      [110, 273],
      [250, 273],
      [120, 163],
      [220, 163],
    ],
    algae: [{ x: 180, y: 438, pad: [200, 493] }],
    mines: [
      [240, 438],
      [120, 218],
    ],
    crys: [],
    jam: { x: 250, y: 383 },
    ruins: { x: 120, y: 328, door: 160 },
    deco: { coral: 0.8, kelp: 0.8, ruin: 1.4, crys: 0.6 },
    seed: 23,
  },
  {
    id: "glebina",
    name: "Głębina",
    sub: "Trudna · trzy wysokości, boss",
    diff: 3,
    waves: 12,
    hpMul: 2.0,
    bossMul: 1,
    coins: 220,
    lives: 20,
    perWave: 3,
    winBonus: 25,
    first: [2, 3, 4, 3, 4, 5],
    A: [
      [22, 548],
      [180, 548, "+"],
      [180, 438, "b"],
      [300, 438, ""],
      [300, 328, "s"],
      [60, 328, "+"],
      [60, 218, "b"],
      [300, 218, ""],
      [300, 118, "s"],
      [214, 118, ""],
    ],
    B: [
      [22, 548],
      [180, 548, "+"],
      [300, 548, "-"],
      [300, 438, "s"],
      [155, 438, "-"],
      [155, 328, "s"],
      [60, 328, "+"],
      [60, 218, "b"],
      [300, 218, ""],
      [300, 118, "s"],
      [214, 118, ""],
    ],
    bands: [
      [-40, 330, 548],
      [30, 330, 438],
      [30, 330, 328],
      [30, 330, 218],
      [60, 330, 118],
    ],
    gate: [22, 548],
    base: [180, 118],
    mouse: [118, 118],
    pads: [
      [90, 493],
      [245, 493],
      [110, 383],
      [200, 383],
      [130, 273],
      [270, 273],
      [120, 163],
      [220, 163],
    ],
    algae: [
      { x: 240, y: 438, pad: [135, 493] },
      { x: 150, y: 218, pad: [40, 163] },
    ],
    mines: [
      [110, 548],
      [240, 328],
      [190, 218],
    ],
    crys: [],
    jam: { x: 200, y: 273 },
    ruins: { x: 240, y: 548, door: 196 },
    deco: { coral: 1, kelp: 1.2, ruin: 1, crys: 1.2 },
    seed: 37,
  },
];
// Nagrody-czapki: [poziom, warunek] – "win" pierwsza wygrana, "perf" wygrana bez utraty życia
const TD_HATS = [
  { lv: 0, k: "win", id: "rozgwiazda" },
  { lv: 1, k: "win", id: "muszla" },
  { lv: 1, k: "perf", id: "meduzka" },
  { lv: 2, k: "win", id: "nurek" },
  { lv: 2, k: "perf", id: "perla" },
];
// Prosty, powtarzalny generator liczb losowych (dekoracje i kolejność fal są zawsze takie same)
function tdRng(t) {
  let l = t >>> 0 || 1;
  return () => ((l = (1664525 * l + 1013904223) >>> 0), l / 4294967296);
}
// first: [od której fali rozdymki, meduzy, płaszczki, kraby, węgorze, koniki morskie]
// Fala n (0..N-1) poziomu L → lista [rodzaj, odstęp w s przed pojawieniem się]
function tdWave(L, n) {
  const w = n + 1,
    li = L.diff - 1,
    last = w === L.waves,
    groups = [],
    F = L.first,
    cnt = (from, step, extra) => (w >= from ? Math.floor((w - from) / step) + 1 + extra : 0);
  const fishG = 1 + Math.floor(w / 2),
    fishN = 5 + (w > 4 ? li + 1 : 0);
  for (let t = 0; t < fishG; t++) groups.push(Array.from({ length: fishN }, (l, e) => ["fish", 0 === e ? 1.3 : 0.3]));
  for (let t = cnt(F[0], 2, w > 5 ? li : 0); t > 0; t--) groups.push([["puff", 1.2]]);
  for (let t = cnt(F[1], 2, li > 1 ? 1 : 0); t > 0; t--) groups.push([["jelly", 1.1], ["jelly", 0.55]]);
  for (let t = cnt(F[2], 3, li > 1 ? 1 : 0); t > 0; t--) groups.push([["ray", 1.7]]);
  for (let t = cnt(F[3], 2, 0); t > 0; t--) groups.push([["crab", 1.4], ["crab", 1]]);
  for (let t = cnt(F[4], 2, 0); t > 0; t--) groups.push(Array.from({ length: 2 + (li > 0 ? 1 : 0) }, (l, e) => ["eel", 0 === e ? 1.2 : 0.4]));
  // konik morski płynie w środku grupy, którą leczy
  for (let t = cnt(F[5], 3, 0); t > 0; t--) groups.push([["puff", 1.2], ["horse", 0.5], ["crab", 0.6]]);
  const r = tdRng(97 * (n + 1) + L.seed);
  for (let t = groups.length - 1; t > 0; t--) {
    const l = Math.floor(r() * (t + 1));
    [groups[t], groups[l]] = [groups[l], groups[t]];
  }
  const out = [];
  for (const t of groups) out.push(...t.map((e) => e.slice()));
  last && (out.push(["boss", 2.5], ["horse", 0.6]), li > 0 && out.push(["ray", 1.5], ["crab", 1], ["puff", 1]));
  out.length && (out[0][1] = 0.6);
  return out;
}
// Zapis postępu: unl – ile map odblokowanych, best – najwięcej pokonanych fal, won/perf – wygrane / bez straty życia
let TDS = { unl: 1, best: [0, 0, 0], won: [0, 0, 0], perf: [0, 0, 0] };
try {
  const t = JSON.parse(localStorage.getItem("fasolka_td") || "null");
  t && t.best && (TDS = Object.assign(TDS, t));
} catch (t) {}
function tdSave() {
  try {
    localStorage.setItem("fasolka_td", JSON.stringify(TDS));
  } catch (t) {}
}
