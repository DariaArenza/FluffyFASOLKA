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
// Wieże: cost – cena w monetach, up – ulepszenia [monety, energia], wartości dla poziomów 1–3.
const TD_TOWERS = {
  kr: {
    n: "Kryształowa",
    d: "Silny strzał w jeden cel. Dobra na duże stwory.",
    cost: 50,
    up: [
      [40, 1],
      [70, 2],
    ],
    dmg: [16, 28, 46],
    rng: [95, 105, 115],
    rate: [0.9, 0.8, 0.7],
  },
  ko: {
    n: "Koralowa",
    d: "Kolczaste nasiona trafiają kilka stworzeń naraz.",
    cost: 60,
    up: [
      [45, 1],
      [75, 2],
    ],
    dmg: [7, 11, 17],
    rng: [82, 88, 95],
    rate: [1.25, 1.1, 1],
    spl: [26, 30, 34],
  },
  ba: {
    n: "Bąbelkowa",
    d: "Zamyka wrogów w bańce i mocno ich spowalnia.",
    cost: 40,
    up: [
      [35, 1],
      [60, 2],
    ],
    dmg: [2, 3, 5],
    rng: [85, 92, 100],
    rate: [1.1, 1, 0.9],
    slow: [0.5, 0.42, 0.34],
    sd: [1.6, 2, 2.4],
  },
  st: {
    n: "Strażnica",
    d: "Latarnia z dużym zasięgiem. Świetna przy rozwidleniach.",
    cost: 70,
    up: [
      [50, 1],
      [80, 2],
    ],
    dmg: [9, 15, 24],
    rng: [130, 145, 160],
    rate: [1.5, 1.35, 1.2],
  },
};
const TD_TORD = ["kr", "ko", "ba", "st"];
// Chodnik leży tyle pikseli poniżej linii trasy (stworzenia płyną nad nim)
const TD_WALK = 10;
// Wrogowie: hp, sp – prędkość (px/s), gold – nagroda, r – promień, lives – ile żyć zabiera, fly – omija algi i miny,
// stun – [co ile s, zasięg, czas ogłuszenia wież]
const TD_EN = {
  fish: { n: "Ławica", hp: 9, sp: 48, gold: 2, r: 6, lives: 1 },
  puff: { n: "Rozdymka", hp: 46, sp: 22, gold: 7, r: 10, lives: 1 },
  jelly: { n: "Meduza", hp: 24, sp: 30, gold: 5, r: 9, lives: 1, fly: 1 },
  ray: { n: "Płaszczka", hp: 95, sp: 25, gold: 14, r: 13, lives: 3, stun: [6, 70, 1.6] },
  boss: { n: "Wielka płaszczka", hp: 620, sp: 16, gold: 90, r: 24, lives: 10, stun: [5, 90, 2] },
};
const TD_MINE = { cost: 30, dmg: 55, r: 40 },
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
    hpMul: 1.2,
    bossMul: 0.55,
    coins: 130,
    lives: 20,
    perWave: 1,
    winBonus: 5,
    first: [2, 4, 6],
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
    crys: [
      [336, 383],
      [24, 273],
    ],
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
    hpMul: 2.05,
    bossMul: 0.8,
    coins: 150,
    lives: 20,
    perWave: 2,
    winBonus: 12,
    first: [2, 3, 5],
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
    crys: [
      [336, 273],
      [24, 163],
    ],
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
    hpMul: 1.75,
    bossMul: 1,
    coins: 200,
    lives: 20,
    perWave: 3,
    winBonus: 25,
    first: [2, 3, 4],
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
      [300, 328, "s"],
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
    crys: [
      [336, 383],
      [24, 383],
    ],
    jam: { x: 200, y: 273 },
    ruins: { x: 240, y: 548, door: 196 },
    deco: { coral: 1, kelp: 1.2, ruin: 1, crys: 1.2 },
    seed: 37,
  },
];
// Nagrody-czapki: [poziom, warunek] – "win" pierwsza wygrana, "perf" wygrana bez utraty życia
const TD_HATS = [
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
// first: [od której fali rozdymki, meduzy, płaszczki]
// Fala n (0..N-1) poziomu L → lista [rodzaj, odstęp w s przed pojawieniem się]
function tdWave(L, n) {
  const w = n + 1,
    li = L.diff - 1,
    last = w === L.waves,
    groups = [];
  const fishG = 1 + Math.floor(w / 2),
    fishN = 4 + (w > 4 ? li : 0);
  for (let t = 0; t < fishG; t++) groups.push(Array.from({ length: fishN }, (l, e) => ["fish", 0 === e ? 1.4 : 0.32]));
  const puffs = w >= L.first[0] ? Math.floor((w - L.first[0]) / 2) + 1 + (w > 5 ? li : 0) : 0;
  for (let t = 0; t < puffs; t++) groups.push([["puff", 1.3]]);
  const jel = w >= L.first[1] ? Math.floor((w - L.first[1]) / 2) + 1 + (li > 1 ? 1 : 0) : 0;
  for (let t = 0; t < jel; t++) groups.push([["jelly", 1.1], ["jelly", 0.6]]);
  const rays = w >= L.first[2] ? Math.floor((w - L.first[2]) / 3) + 1 + (li > 1 ? 1 : 0) : 0;
  for (let t = 0; t < rays; t++) groups.push([["ray", 1.8]]);
  const r = tdRng(97 * (n + 1) + L.seed);
  for (let t = groups.length - 1; t > 0; t--) {
    const l = Math.floor(r() * (t + 1));
    [groups[t], groups[l]] = [groups[l], groups[t]];
  }
  const out = [];
  for (const t of groups) out.push(...t);
  last && (out.push(["boss", 2.5]), li > 0 && out.push(["ray", 1.5], ["puff", 1.2]));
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
