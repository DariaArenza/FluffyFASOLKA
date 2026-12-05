// 59_kosmos_dane.js — Kosmiczna orbita (BI=5): stałe, sektory (KM_SECT – palety i rodzaje przeszkód), czapki KM_HATS, zapis KMS
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Lot w bok bez końca: dotknięcie = podskok w górę, przytrzymanie przy planecie = orbita, puszczenie = proca.
// Wynik = liczba minionych bram (KM.g). Co KM_SECN bram nowy sektor, po ostatnim sektory wracają szybsze.

const KM_HEARTS = 3,
  KM_SECN = 25, // bram na sektor
  KM_R = 10, // promień myszki do zderzeń
  KM_G = 1250, // grawitacja
  KM_JV = -400, // podskok w górę
  KM_VMAX = 560, // najszybsze spadanie
  KM_DUST_CH = 10, // gwiezdny pył: 10 = 1 ser
  KM_ORB_MAX = 3.2, // najdłuższa orbita (s) – potem lina sama się odczepia
  KM_FIELD = 92; // zasięg przyciągania planety ponad jej promień

// Rodzaje odcinków (wagi `k`): gate, move, laser, planet, junk, portal, hole oraz nowe z 64: swarm (rój meteorków za planetą),
// flip (pole odwróconej grawitacji), twin (planeta z dwoma księżycami). Przystanek station (65) wstawia się sam co sektor.
// Sektory (pastelowa lawenda jak w referencji): niebo top/bot, mgławice neb, filary bram rock (jasny, średni, ciemny),
// kryształ w szklanej rurze filaru cry, światła glow, chmury na dole hz (dwa odcienie) i ich różowy brzeg atm,
// kolory planet do orbity pl, wagi rodzajów odcinków k
const KM_SECT = [
  {
    n: "Księżycowa orbita",
    ico: "🌙",
    top: "#1C1F6E",
    bot: "#3E3AA6",
    neb: ["#5A4FC8", "#8E7AE6"],
    rock: ["#ECE6FC", "#C9BCF0", "#9F90D8"],
    cry: "#9FDCF5",
    glow: "#FFD45E",
    hz: ["#9C86E0", "#C6A8F2"],
    atm: "#F2BDEB",
    pl: [["#F7A8D0", "#B98AE6"], ["#A8D8F8", "#8A9AEA"], ["#FFD98A", "#F2A6B8"]],
    k: { gate: 6, planet: 2.5 },
  },
  {
    n: "Pas asteroid",
    ico: "☄️",
    top: "#221A64",
    bot: "#56399E",
    neb: ["#7A4FC0", "#C77AD8"],
    rock: ["#F6E6F2", "#DDBCDF", "#B48DC4"],
    cry: "#FFB4DC",
    glow: "#FFC95E",
    hz: ["#AE86DC", "#E6A8DC"],
    atm: "#FFD2EA",
    pl: [["#A8E8D8", "#7AB0E0"], ["#FFD98A", "#F2A6B8"], ["#D6B0F8", "#A08AE8"]],
    k: { gate: 4, move: 3, planet: 2, swarm: 1.6 },
  },
  {
    n: "Mgławica",
    ico: "🌌",
    top: "#1E1664",
    bot: "#4E2C9E",
    neb: ["#B04FC8", "#5FC8E8"],
    rock: ["#F4E0F8", "#DAB6EE", "#B08AD8"],
    cry: "#F59AD8",
    glow: "#FFE08A",
    hz: ["#A07AE2", "#E0A2EC"],
    atm: "#FFC8F0",
    pl: [["#9FF0EA", "#7AA8E8"], ["#FFB8E0", "#C88AE6"], ["#FFE6A0", "#F2B0C0"]],
    k: { gate: 3, move: 2, planet: 2, portal: 1.6, flip: 1.4, twin: 1.2 },
  },
  {
    n: "Pierścienie olbrzyma",
    ico: "🪐",
    top: "#16226A",
    bot: "#3458B0",
    neb: ["#4A7AD8", "#8ACCF0"],
    rock: ["#EEF8FF", "#C2DEF6", "#90AEDC"],
    cry: "#BFF4FF",
    glow: "#FFE6A0",
    hz: ["#7EA2E8", "#B8D2F8"],
    atm: "#E4F6FF",
    pl: [["#FFE0B0", "#F0A8C0"], ["#C2E8FF", "#94A8F0"], ["#F8B0D0", "#C890E8"]],
    k: { gate: 4, move: 2, planet: 1.6, junk: 1.6, twin: 1.4, flip: 1 },
  },
  {
    n: "Stacja orbitalna",
    ico: "🛰️",
    top: "#1A1E5E",
    bot: "#36469E",
    neb: ["#4A5AC8", "#7A9AE0"],
    rock: ["#F0EEFC", "#CCCAEA", "#A2A0D0"],
    cry: "#7FF0E8",
    glow: "#FFD45E",
    hz: ["#8C8CE2", "#BAB2F2"],
    atm: "#E8C8F8",
    pl: [["#FFC0A0", "#F09AC0"], ["#A8D8F8", "#8A9AEA"], ["#D8F0A0", "#9AD0C0"]],
    k: { laser: 3, gate: 2, junk: 2.4, planet: 1.6, move: 1.4, swarm: 1.2 },
  },
  {
    n: "Horyzont czarnej dziury",
    ico: "🕳️",
    top: "#140F44",
    bot: "#3C2076",
    neb: ["#7A3AA8", "#E08AB0"],
    rock: ["#E4D6F6", "#BCA4E2", "#8E70C2"],
    cry: "#FFB878",
    glow: "#FFB866",
    hz: ["#7C5CCA", "#C08ADA"],
    atm: "#FFCAB4",
    pl: [["#FFC0A0", "#E08AB8"], ["#D6B0F8", "#9A7AE0"], ["#FFE6A0", "#F0A0A8"]],
    k: { hole: 2, gate: 2, move: 2, laser: 1.4, planet: 1.6, portal: 1, flip: 1, swarm: 1, twin: 1 },
  },
];
// sektor (z zapętleniem) dla liczby bram
function kmSec(g) {
  return Math.floor(Math.max(0, g) / KM_SECN) % KM_SECT.length;
}
// paleta nieba dla ułamkowej liczby bram: przejście przez ostatnie 4 bramy sektora
function kmPal(gf) {
  const s = Math.max(0, gf) / KM_SECN,
    L = KM_SECT.length,
    i = Math.floor(s) % L,
    u0 = s - Math.floor(s),
    u = Math.max(0, Math.min(1, (u0 - 0.84) / 0.16)),
    k = u * u * (3 - 2 * u),
    A = KM_SECT[i],
    B = KM_SECT[(i + 1) % L],
    m = (a, b) => (k <= 0 ? a : k >= 1 ? b : glMixC(a, b, k));
  return {
    i: i,
    k: k,
    A: A,
    B: B,
    top: m(A.top, B.top),
    bot: m(A.bot, B.bot),
    neb: [m(A.neb[0], B.neb[0]), m(A.neb[1], B.neb[1])],
    hz: [m(A.hz[0], B.hz[0]), m(A.hz[1], B.hz[1])],
    atm: m(A.atm, B.atm),
    glow: m(A.glow, B.glow),
    cry: m(A.cry, B.cry),
  };
}

// Czapki za rekord bram (7. pole w HDB = 1 – nie wypadają ze skrzyń)
const KM_HATS = [
  { f: 50, id: "km_antenka" },
  { f: 150, id: "km_gogle" },
  { f: 300, id: "km_korona" },
];

// Zapis: rekord bram, najlepsze combo, liczba lotów i proc
const KMS = { best: 0, combo: 0, runs: 0, slings: 0, cats: 0 };
try {
  Object.assign(KMS, JSON.parse(localStorage.getItem("fasolka_km") || "{}"));
} catch (t) {}
function kmSave() {
  try {
    localStorage.setItem("fasolka_km", JSON.stringify(KMS));
  } catch (t) {}
}
