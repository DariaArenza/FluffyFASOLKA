// 24i_niebo_postep.js — Little Bean Defense: zapis postępu na mapach (TDS, klucz lbd_td) i odblokowywanie map. Zapis trwającej gry – 33e.
// Zapis postępu: unl – ile map odblokowanych, best – najwięcej pokonanych fal, won/perf – wygrane / bez straty życia, stars – gwiazdki (1–3), inf – najdalsza fala po wygranej (21–100 i dalej), w100 – pokonana setna fala, drz – kupione Ulepszenia (33d)
let TDS = { unl: 1, best: [0, 0, 0, 0, 0, 0], won: [0, 0, 0, 0, 0, 0], perf: [0, 0, 0, 0, 0, 0], stars: [0, 0, 0, 0, 0, 0], inf: [0, 0, 0, 0, 0, 0], w100: [0, 0, 0, 0, 0, 0], drz: {} };
try {
  const t = JSON.parse(localStorage.getItem("lbd_td") || "null");
  t && t.best && (TDS = Object.assign(TDS, t));
} catch (t) {}
TDS.won.forEach((w, i) => (TDS.stars[i] = Math.max(TDS.stars[i] || 0, w ? (TDS.perf[i] ? 3 : 1) : 0))); // wygrane sprzed gwiazdek
// Wygrana mapa odblokowuje następną – także mapy dodane później (np. Las wodorostów po starej wygranej Głębinie)
// Mapa dopisana do TD_LEVELS w późniejszym pliku (24f) musi wywołać tdUnlFix() jeszcze raz.
function tdUnlFix() {
  TDS.won.forEach((w, i) => w && (TDS.unl = Math.max(TDS.unl, Math.min(TD_LEVELS.length, i + 2))));
}
tdUnlFix();
// Czy mapa i jest odblokowana: kolejne po wygranej poprzedniej, a mapa z polem req – po wygranej mapy req
function tdLvOpen(i) {
  const L = TD_LEVELS[i];
  return i < TDS.unl || (L.req !== undefined && !!TDS.won[L.req]);
}
function tdSave() {
  try {
    localStorage.setItem("lbd_td", JSON.stringify(TDS));
  } catch (t) {}
}

// ---------- pierwsza gra: wieże dochodzą po kolei ----------
// Dopóki gracz nie wygrał żadnej mapy, na pierwszej ma na start 6 wież (po jednej z żywiołu), a po każdej fali dochodzą następne; po 6. fali są wszystkie.
// Raz odkryte zostają (TDS.best – ile fal przeszedł). Wiersz = po której fali. Nową wieżę dopisz tutaj, inaczej będzie od razu.
const TD_ODK = [
  ["kry", "pie", "grom", "des", "roz", "pod"],
  ["alt", "wia", "gal", "stu"],
  ["lam", "mus", "moz", "kog"],
  ["kul", "slo", "akw", "olb"],
  ["soc", "muc", "dzw"],
  ["jaj", "cew", "blw"],
  ["ban", "kre", "ste", "mag"],
];
const odkOd = (k) => Math.max(0, TD_ODK.findIndex((l) => l.includes(k))); // po której fali dochodzi wieża k
const odkTrwa = () => TD.lv === 0 && !!TD.L && !TDS.won.some(Boolean);
// Ile fal gracz ma za sobą: w tej grze albo w najlepszej
const odkFal = () => Math.max(TDS.best[0] || 0, TD.mode === "wave" ? TD.wave - 1 : TD.wave);
const odkZamk = (k) => odkTrwa() && odkOd(k) > odkFal();
const odkNowa = (k) => odkTrwa() && TD.wave > 0 && odkOd(k) === odkFal() && odkFal() > (TDS.best[0] || 0); // doszła po ostatniej fali
// Po fali: „Nowe wieże: …” (woła updateTD, 25b)
function odkTick() {
  const n = TD.mode === "wave" ? TD.wave - 1 : TD.wave; // także gdy gracz od razu puścił następną falę
  if (TD.odkN === n || TD.msg || !odkTrwa()) return;
  TD.odkN = n;
  const l = TD_TORD.filter(odkNowa).map((k) => TD_TOWERS[k].n);
  if (l.length) tdMsg("Nowe wieże: " + zyLaczZ(l), 5);
}
