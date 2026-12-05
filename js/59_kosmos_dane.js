// 59_kosmos_dane.js — Kosmiczna orbita (BI=5): stałe, sektory (KM_SECT – palety i rodzaje przeszkód), czapki KM_HATS, zapis KMS
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Lot w bok bez końca: dotknięcie = odrzut plecaka, przytrzymanie przy planecie = orbita, puszczenie = proca.
// Wynik = liczba minionych bram (KM.g). Co KM_SECN bram nowy sektor, po ostatnim sektory wracają szybsze.

const KM_HEARTS = 3,
  KM_SECN = 25, // bram na sektor
  KM_R = 10, // promień myszki do zderzeń
  KM_G = 1250, // grawitacja
  KM_JV = -400, // odrzut plecaka
  KM_VMAX = 560, // najszybsze spadanie
  KM_DUST_CH = 10, // gwiezdny pył: 10 = 1 ser
  KM_ORB_MAX = 3.2, // najdłuższa orbita (s) – potem lina sama się odczepia
  KM_FIELD = 92; // zasięg przyciągania planety ponad jej promień

// Sektory: kolory nieba, mgławic, skał (jasny, średni, ciemny), poświata, olbrzym na dole (hz) i jego atmosfera,
// styl bram (rock/ice/metal/void) i wagi rodzajów odcinków
const KM_SECT = [
  {
    n: "Księżycowa orbita",
    ico: "🌙",
    top: "#0B1030",
    bot: "#24357A",
    neb: ["#3B4FB0", "#7B6BD8"],
    rock: ["#B4B8D2", "#8288A8", "#5B6082"],
    glow: "#FFD45E",
    hz: ["#3E4C9A", "#7F92E6"],
    atm: "#A9C6FF",
    pl: [["#F2C14E", "#D9952E"], ["#9FD8F0", "#5FA8D0"], ["#F59AB8", "#D06A92"]],
    st: "rock",
    k: { gate: 6, planet: 2.5 },
  },
  {
    n: "Pas asteroid",
    ico: "☄️",
    top: "#130E30",
    bot: "#41255A",
    neb: ["#6B3E8E", "#C66A8E"],
    rock: ["#D2AE90", "#A07966", "#6E5048"],
    glow: "#FF9F5A",
    hz: ["#6E3A5E", "#D97A6E"],
    atm: "#FFB590",
    pl: [["#8FD9C2", "#56A890"], ["#F2C14E", "#D9952E"], ["#C9A0F0", "#9A6AD0"]],
    st: "rock",
    k: { gate: 4, move: 3, planet: 2 },
  },
  {
    n: "Mgławica",
    ico: "🌌",
    top: "#100A2E",
    bot: "#46227A",
    neb: ["#C04FB0", "#4FD0E0"],
    rock: ["#C4AEEA", "#8E74C6", "#5E4A96"],
    glow: "#7FF0E8",
    hz: ["#40287E", "#9A6AE0"],
    atm: "#E6A8FF",
    pl: [["#7FF0E8", "#3FB8C0"], ["#FFB3DE", "#E07AB0"], ["#FFE08A", "#E0B040"]],
    st: "rock",
    k: { gate: 3, move: 2, planet: 2.5, portal: 1.6 },
  },
  {
    n: "Pierścienie olbrzyma",
    ico: "🪐",
    top: "#08142E",
    bot: "#1F4C72",
    neb: ["#2E7AA8", "#8AD0E0"],
    rock: ["#EAF8FF", "#AEDCF2", "#6AA6CC"],
    glow: "#BFF4FF",
    hz: ["#C9925A", "#F3D29A"],
    atm: "#FFE2B0",
    pl: [["#F3D29A", "#C9925A"], ["#AEDCF2", "#6AA6CC"], ["#F59AB8", "#C86A90"]],
    st: "ice",
    k: { gate: 4, move: 2, planet: 2, junk: 1.6 },
  },
  {
    n: "Stacja orbitalna",
    ico: "🛰️",
    top: "#0A0F20",
    bot: "#253A56",
    neb: ["#2E5A7A", "#5A8AA0"],
    rock: ["#DCE2EC", "#9EA9BC", "#5E6A80"],
    glow: "#5AF0FF",
    hz: ["#2E6A8E", "#7AC0D8"],
    atm: "#9AF0FF",
    pl: [["#FF9A5A", "#D0663A"], ["#9FD8F0", "#5FA8D0"], ["#C9F06A", "#8FC03A"]],
    st: "metal",
    k: { laser: 3, gate: 2, junk: 2.4, planet: 1.6, move: 1.4 },
  },
  {
    n: "Horyzont czarnej dziury",
    ico: "🕳️",
    top: "#06050F",
    bot: "#2E0F40",
    neb: ["#6A1E6E", "#E0703A"],
    rock: ["#5E4C86", "#3A2E5C", "#221A3A"],
    glow: "#FF8A3A",
    hz: ["#2A1E4A", "#6E3E92"],
    atm: "#FF9A5A",
    pl: [["#FF9A5A", "#C8562E"], ["#C9A0F0", "#8A5AC8"], ["#FFE08A", "#D9A030"]],
    st: "void",
    k: { hole: 2, gate: 2, move: 2, laser: 1.4, planet: 1.6, portal: 1 },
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
  };
}

// Czapki za rekord bram (7. pole w HDB = 1 – nie wypadają ze skrzyń)
const KM_HATS = [
  { f: 50, id: "km_antenka" },
  { f: 150, id: "km_gogle" },
  { f: 300, id: "km_korona" },
];

// Zapis: rekord bram, najlepsze combo, liczba lotów i proc
const KMS = { best: 0, combo: 0, runs: 0, slings: 0 };
try {
  Object.assign(KMS, JSON.parse(localStorage.getItem("fasolka_km") || "{}"));
} catch (t) {}
function kmSave() {
  try {
    localStorage.setItem("fasolka_km", JSON.stringify(KMS));
  } catch (t) {}
}
