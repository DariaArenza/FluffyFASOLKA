// 33e_zapis.js — Little Bean Defense: zapis trwającej gry (decyzja użytkowniczki, 24.12.2026: wyjście w trakcie wyzwania 100 fal kasowało postęp).
// Każda mapa ma jeden zapis: localStorage lbd_gra = {numer mapy: stan przerwy między falami}. Zapisuje się sam w przerwie (tdGraTick, co 0,3 s,
// gdy coś się zmieniło), na początku fali, po wygranej i przy wyjściu. Wyjście w środku fali = powrót do przerwy przed nią. Porażka usuwa zapis.
// Nowa gra nadpisuje stary zapis dopiero po postawieniu pierwszej wieży. Przyciski „Graj dalej” i „Od nowa” – karta mapy (krKarta, 31c).
let TD_GRA = {};
// czytany też przy otwieraniu karty mapy: zapis z zamykanej strony potrafi dotrzeć już po wczytaniu nowej
function tdGraCzyt() {
  try {
    TD_GRA = JSON.parse(localStorage.getItem("lbd_gra") || "{}") || {};
  } catch (err) {}
}
tdGraCzyt();
const TD_GRA_POLA = [
  "wave",
  "lives",
  "coins",
  "en",
  "lost",
  "swapN",
  "inf",
  "infOld",
  "speed",
  "welN",
  "chm",
  "gratis",
  "napiw",
  "karty",
  "kartN",
  "kartS",
  "kartR",
  "obl",
  "ucz",
  "szk",
  "kup",
  "kocD",
  "kocN",
  "bocD",
  "mglaD",
  "drogW",
  "drogZ",
];
let tdGraS = "", // ostatnio zapisany stan, żeby nie pisać tego samego
  tdGraT = 0;
function tdGraPisz() {
  try {
    localStorage.setItem("lbd_gra", JSON.stringify(TD_GRA));
  } catch (err) {}
}
// win: 1 – po wygranej (20. albo setna fala); „Graj dalej” rusza wtedy od razu z następnymi falami
function tdGraSave(win) {
  if (!TD.L || (!win && TD.mode !== "build") || !(TD.wave || TD.towers.length)) return;
  const o = { n: TD.L.name, win: win ? 1 : 0, w: [] };
  for (const k of TD_GRA_POLA) if (TD[k] !== undefined) o[k] = TD[k];
  for (const w of TD.towers) {
    const t = {};
    for (const k in w) if (["number", "string", "boolean"].includes(typeof w[k]) && !["anim", "cd", "stun", "wel", "aim", "krM", "strz", "grzS", "promT", "tl", "tlT", "mrN"].includes(k)) t[k] = w[k];
    o.w.push(t);
  }
  const s = TD.lv + JSON.stringify(o);
  if (s === tdGraS) return;
  tdGraS = s;
  TD_GRA[TD.lv] = o;
  tdGraPisz();
}
function tdGraDel() {
  delete TD_GRA[TD.lv];
  tdGraS = "";
  tdGraPisz();
}
// w przerwie co 0,3 s prawdziwego czasu (czas gry na wolnym telefonie płynie wolniej); po fali tdSim zapisuje od razu
function tdGraTick() {
  const t = performance.now();
  if (t - tdGraT < 300) return;
  tdGraT = t;
  tdGraSave();
}
// zapis mapy lv albo undefined (nazwa pilnuje, że to ta sama mapa)
const tdGra = (lv) => (TD_GRA[lv] && TD_LEVELS[lv] && TD_GRA[lv].n === TD_LEVELS[lv].name ? TD_GRA[lv] : undefined);
function tdGraGo(lv) {
  const o = tdGra(lv);
  if (!o) return tdStart(lv);
  tdStart(lv);
  przejStop(); // wczytana gra: mapa jest znana
  for (const k of TD_GRA_POLA) if (o[k] !== undefined) TD[k] = o[k];
  if (o.kartN === undefined) TD.kartN = Math.max(0, kartNal(TD.wave) - 1); // zapis sprzed kart: od razu jeden wybór
  if (o.chm === undefined && TD.chm && o.w.some((t) => t.x === TD.L.chmura[0] && t.y === TD.L.chmura[1])) TD.chm = 0; // zapis sprzed chmury na kręgu
  if (!TD.chm) TD.skyR = null;
  for (const t of o.w) {
    // krąg zniknął po aktualizacji mapy – monety za wieżę wracają
    if (!TD_TOWERS[t.k] || !TD.L.pads.some(([x, y]) => x === t.x && y === t.y)) TD.coins += t.spent || 0;
    else TD.towers.push(Object.assign({}, t, { cd: 0.2, stun: 0, aim: -1.57, anim: 0 }));
  }
  tdForkTurn();
  if (o.win) return tdInfGo();
  tdMsg(`Gra wczytana. Następna: fala ${TD.wave + 1}`, 3);
}
addEventListener("pagehide", () => tdGraSave());
document.addEventListener("visibilitychange", () => document.hidden && tdGraSave());
