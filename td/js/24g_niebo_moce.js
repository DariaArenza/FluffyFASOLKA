// 24g_niebo_moce.js — Little Bean Defense: moce wież, czyli co nowego umie wieża po ulepszeniu (uwaga testerów, 24.12.2026: „ulepszenie nic nie zmienia poza statystykami”).
// Wzór z innych gier: w Bloons TD 6 ulepszenie zmienia zachowanie wieży, w Kingdom Rush wysoki poziom daje specjalną umiejętność.
// Zasada: KAŻDY poziom od 2. do 7. daje coś, co widać w walce. Poziom 4 to nadal wybór drogi (way, lv4, lv4b – 24c), a poziom 7 podstawowej wieży łączy obie drogi (tdObie).
// TD_MOCE[wieża][poziom] = [rodzaj, wartość, nazwa, opis]. Rodzaje:
//   kryt [co który strzał, ile razy mocniej], ryk – część obrażeń w drugiego stwora, podw – drugi cel dostaje tyle obrażeń, znak [premia, s] – trafiony dostaje więcej obrażeń,
//   por [co który strzał, s] – zatrzymuje cel, chl [szybkość, s] – spowalnia trafionego, zdz – zrywa osłony, lam – zrywa osłony i przebija pancerz,
//   dob – dobija stwora (nie bossa) poniżej tej części zdrowia, wyb – pokonany stwór wybucha i rani obok (część obrażeń wieży),
//   przel – Podmuch rani też tych, przez których przelatuje cofany stwór; Wiatraczek: cis – nic nie przyspiesza w zasięgu, plat – mocniejsze płatki (obrażenia na sekundę), kol – spowalnia też Kometkę, zam [co ile s, s] – zatrzymuje wszystkich;
//   altana: mon – monety po fali, osl – o tyle krócej trwa ogłuszenie i włóczka.
const mocKryt = (n, m) => ["kryt", [n, m], "Mocny strzał", `Co ${n}. strzał zadaje ${tdNum(m)} razy więcej obrażeń`],
  mocZnak = (f, n) => ["znak", [f, 2.5], n || "Naelektryzowanie", `Trafiony stwór przez 2,5 s dostaje o ${Math.round(100 * f)}% więcej obrażeń od wszystkich wież`],
  mocDob = () => ["dob", 0.1, "Dobicie", "Pokonuje od razu trafionego stwora, któremu zostało mniej niż 10% zdrowia (oprócz bossów)"],
  mocWyb = (n) => ["wyb", 0.5, n || "Wybuch", "Pokonany stwór wybucha i rani stwory obok za połowę obrażeń wieży"],
  mocZdz = () => ["zdz", 1, "Zdarcie osłon", "Trafienie zrywa mgłę, tarczę i kubraczek, a parasol niszczy trzy razy szybciej"],
  mocLam = () => ["lam", 1, "Łamacz osłon", "Przebija pancerz, zrywa mgłę, tarczę i kubraczek, a parasol niszczy trzy razy szybciej"],
  mocChl = (f, n) => ["chl", [f, 1.5], n || "Zadyszka", `Trafiony stwór przez 1,5 s idzie o ${Math.round(100 - 100 * f)}% wolniej`],
  mocObie = () => ["obie", 1, "Obie drogi naraz", "Wieża dostaje też drugą premię z 4. poziomu"];
const tdNum = (x) => String(+(+x).toFixed(2)).replace(".", ",");
const TD_MOCE = {
  kry: {
    2: mocKryt(4, 2.5),
    3: ["ryk", 0.5, "Rykoszet", "Kryształ odbija się od trafionego stwora w następnego, za połowę obrażeń"],
    5: mocDob(),
    6: mocLam(),
    7: mocObie(),
  },
  grom: {
    2: mocZnak(0.1),
    3: ["por", [4, 0.5], "Porażenie", "Co 4. piorun zatrzymuje pierwszego trafionego stwora na 0,5 s"],
    5: mocWyb(),
    6: mocLam(),
    7: mocObie(),
  },
  wia: {
    2: ["cis", 1, "Pod wiatr", "W zasięgu nic nie przyspiesza stworów: ani wiatr na drodze, ani Porywacz"],
    3: ["plat", 8, "Ostre płatki", "Płatki ranią mocniej: 8 obrażeń na sekundę wszystkim w zasięgu"],
    5: ["kol", 1, "Silny ciąg", "Spowalnia nawet Kometkę, której nic innego nie spowolni"],
    6: ["zam", [6, 0.6], "Zamieć", "Co 6 s zatrzymuje wszystkie stwory w zasięgu na 0,6 s"],
    7: mocObie(),
  },
  alt: {
    2: ["mon", 8, "Skarbonka", "Po każdej fali przynosi 8 monet"],
    3: ["osl", 0.5, "Osłona", "Grzmot i włóczka trzymają wieże w jej zasięgu o połowę krócej"],
    5: ["mon", 40, "Skarbiec", "Po każdej fali przynosi 40 monet"],
    6: ["osl", 1, "Pełna osłona", "Grzmot i włóczka nie działają na wieże w jej zasięgu"],
    7: mocObie(),
  },
  pod: {
    2: mocZdz(),
    3: ["przel", 0.6, "Przelot", "Cofany stwór rani wszystkich, przez których przelatuje"],
    5: mocDob(),
    6: mocChl(0.6),
    7: mocObie(),
  },
  pie: {
    2: ["dok", [0.25, 2], "Dokładanie", "Każde kolejne trafienie płonącego stwora podsyca ogień o 25%, najwyżej do podwójnego"],
    3: mocChl(0.8, "Gryzący dym"),
    5: mocWyb("Fajerwerk"),
    6: mocLam(),
    7: mocObie(),
  },
  // połączone wieże
  bur: { 2: mocKryt(4, 2), 3: mocZnak(0.12), 5: mocDob(), 6: mocZdz(), 7: mocWyb() },
  tra: { 2: mocZdz(), 3: mocZnak(0.12), 5: mocDob(), 6: ["cis", 1, "Pod wiatr", "W zasięgu nic nie przyspiesza stworów: ani wiatr na drodze, ani Porywacz"], 7: mocWyb() },
  lod: { 2: mocZnak(0.15, "Kruchy lód"), 3: mocWyb("Odłamki lodu"), 5: mocDob(), 6: mocLam(), 7: mocKryt(3, 3) },
  cyk: { 2: mocZdz(), 3: mocChl(0.65), 5: mocZnak(0.15, "Zawrót głowy"), 6: mocDob(), 7: mocWyb() },
  swi: { 2: mocZnak(0.1, "Oślepienie"), 3: ["podw", 0.6, "Drugi promień", "Świeci też w drugiego stwora, za 60% obrażeń"], 5: mocDob(), 6: mocLam(), 7: mocWyb() },
  mlo: { 2: mocChl(0.7, "Wstrząs"), 3: mocKryt(4, 2), 5: mocDob(), 6: mocLam(), 7: mocWyb() },
  mie: { 2: mocZnak(0.1, "Osmalenie"), 3: mocChl(0.75, "Gryzący dym"), 5: mocWyb("Fajerwerk"), 6: mocLam(), 7: mocKryt(3, 3) },
  gej: { 2: mocZdz(), 3: mocZnak(0.12, "Rozmoczenie"), 5: mocDob(), 6: mocKryt(4, 2.5), 7: mocWyb() },
  dal: { 5: mocDob(), 6: ["podw", 1, "Drugi promień", "Świeci też w drugiego najsilniejszego stwora, z pełną siłą"], 7: mocWyb() },
};
// Moc zdobyta dokładnie na poziomie n (1–7) albo null; wieża połączona z „Dalekim wzrokiem” nie ma mocy 2. i 3. poziomu
const tdMocLv = (k, n) => (TD_MOCE[k] && TD_MOCE[k][n]) || null;
// Wszystkie moce wieży k do poziomu n włącznie; nowsza moc tego samego rodzaju zastępuje starszą
function tdMoceDo(k, n) {
  const out = {};
  for (let i = 2; i <= n; i++) {
    const m = tdMocLv(k, i);
    if (m) out[m[0]] = m;
  }
  return Object.values(out);
}
const TD_MOC_SPIS = {}; // pamięć: wieża i poziom → { rodzaj: wartość }
function tdMoc(w, id) {
  const n = tdRkN(w),
    key = w.k + n;
  const s = TD_MOC_SPIS[key] || (TD_MOC_SPIS[key] = Object.fromEntries(tdMoceDo(w.k, n).map((m) => [m[0], m[1]])));
  return s[id];
}
// Zdanie do kart i Poradnika, np. „Rykoszet: Kryształ odbija się…”
const tdMocTxt = (k, n, lv) => {
  const m = tdMocLv(k, n);
  if (!m) return "";
  const t = TD_TOWERS[k];
  return `${m[2]}: ` + (m[0] === "obie" && lv >= 3 ? (lv === 4 ? t.lv4 : t.lv4b) : m[3]);
};
// Poziom 7 podstawowej wieży łączy obie drogi: lepsza z dwóch wartości (woła tdLvV, 33)
const TD_OBIE = {
  dmg: 1,
  rng: 1,
  chain: 1,
  pierce: 1,
  multi: 1,
  weak: 1,
  amp: 1,
  reach: 1,
  heavy: 1,
  ogp: 1,
  ogs: 1,
  skok: 1,
  naj: 1,
  pam: 1,
  pry: 1,
  prk: 1,
  area: 1,
  zap: 1,
  rob: 1,
  smd: 1,
  smn: 1,
  slow: -1,
};
function tdObie(k, key, a, lv, rk) {
  if (rk !== 3 || lv < 3 || !TD_TOWERS[k].lv4b || !TD_OBIE[key] || a[4] === undefined) return a[lv];
  return TD_OBIE[key] > 0 ? Math.max(a[3], a[4]) : Math.min(a[3], a[4]);
}

// Napis po ulepszeniu: co wieża teraz umie (na 4. poziomie – wybrana droga)
function tdMocMsg(w) {
  const m = tdMocLv(w.k, tdRkN(w)),
    t = TD_TOWERS[w.k];
  if (m) tdMsg(`${t.n}: ${m[2]}!`, 2.4);
  else if (t.way && w.lv >= 3 && !w.rk) tdMsg(`${t.n}: ${t.way[w.lv - 3]}!`, 2.4);
}

// ---------- działanie ----------
let TD_WTOR = 0; // trwa trafienie wtórne (wybuch, płatki, rykoszet od wybuchu) – nie uruchamia kolejnych mocy
function tdWtor(e, dmg, w, quiet) {
  TD_WTOR++;
  tdHit(e, dmg, false, quiet, w);
  TD_WTOR--;
}
// Osłabienie: przez t s stwór dostaje o f więcej obrażeń (liczy się najsilniejsze)
function tdZnak(e, f, t) {
  if (!(e.wk > 0)) e.wkF = 0;
  e.wk = Math.max(e.wk || 0, t);
  e.wkF = Math.max(e.wkF || 0, f);
}
// Zrywa osłony stwora
function tdZdarcie(e) {
  if (!(e.mist > 0 || e.kubS > 0 || e.tarS > 0)) return;
  e.mist = e.kubS = e.tarS = 0;
  tdFx(e.x, e.y, "#FFF6E8", 6);
}
const tdKrytTeraz = (w) => {
  const c = tdMoc(w, "kryt");
  return c && (w.strz || 0) % c[0] === c[0] - 1 ? c[1] : 1;
};
// Przed trafieniem (tdHit, 25c): zwraca, czy cios przebija pancerz
function tdMocPrzed(e, src) {
  if (TD_WTOR || !src) return false;
  const lam = tdMoc(src, "lam");
  if (lam || tdMoc(src, "zdz")) tdZdarcie(e);
  return !!lam;
}
// Po trafieniu, gdy stwór żyje: znak, spowolnienie, dobicie
function tdMocPo(e, src) {
  if (TD_WTOR || !src) return;
  if (src.zim) zimTraf(e, src.zim); // Zimowa altana (24r)
  const zn = tdMoc(src, "znak"),
    ch = tdMoc(src, "chl"),
    db = tdMoc(src, "dob");
  if (zn) tdZnak(e, zn[0], zn[1]);
  if (ch) tdSlow(e, ch[0], ch[1]);
  if (db && !TD_EN[e.t].boss && e.hp < db * e.max) ((e.hp = 0), tdFx(e.x, e.y, "#FFE79A", 6));
}
// Pokonany stwór wybucha
const TD_WYB_R = 40;
function tdMocPop(e, src) {
  const wy = !TD_WTOR && src && tdMoc(src, "wyb");
  if (!wy) return;
  TD.rings.push({ k: "slam", x: e.x, y: e.y, r: TD_WYB_R, t: 0, max: 0.4 });
  for (const o of tdNear(e.x, e.y, TD_WYB_R)) if (o !== e) tdWtor(o, wy * tdStat(src, "dmg"), src);
}
// Rykoszet: nowy kryształ z trafionego stwora leci w najbliższego
function tdMocRyk(s, e) {
  const r = !s.ryk && s.src && tdMoc(s.src, "ryk");
  if (!r) return;
  const o = tdNear(e.x, e.y, 80)
    .filter((q) => q !== e)
    .sort((a, b) => Math.hypot(a.x - e.x, a.y - e.y) - Math.hypot(b.x - e.x, b.y - e.y))[0];
  if (o) tdShot({ k: "kr", ryk: 1, x: e.x, y: e.y, tgt: o, src: s.src, sp: 300, dmg: r * s.dmg, pc: s.pc });
}
// Obrażenia płatków Wiatraczka na sekundę; od 5. poziomu tyle razy mocniej, ile inne wieże (TD_RK.dmg)
const tdPlatki = (k, lv, rk) => Math.round((lv >= 2 ? TD_MOCE[k][3][1] : TD_TOWERS[k].pla[lv]) * TD_RK.dmg[rk || 0]);
// Wiatraczek (woła tdSkyFire co 0,25 s dla stworów w zasięgu)
function tdMocWia(w, list) {
  const zm = tdMoc(w, "zam"),
    n = (w.strz || 0) + 1;
  for (const e of list) if (tdMoc(w, "cis")) e.cis = 0.4;
  if (n % 4 === 0) for (const e of list) tdWtor(e, tdPlatki(w.k, w.lv, w.rk), w, true); // płatki ranią raz na sekundę
  if (zm && n % Math.round(zm[0] / 0.25) === 0) {
    for (const e of list) tdStop(e, zm[1]);
    TD.rings.push({ k: "gust", x: w.x, y: w.y - 12, r: tdStat(w, "rng") * (w.bR || 1), t: 0, max: 0.8 });
  }
}
// Ogłuszenie i włóczka z osłoną altany (w.bO z tdAuras): ile s zostaje
const tdOslona = (w, s) => s * (1 - (w.bO || 0));
// Monety z altan po fali
const tdMocMonety = () => TD.towers.reduce((a, w) => a + (tdMoc(w, "mon") || 0), 0);

// ---------- gęsta chmura (zasada z 24.12.2026: droga ma przeszkadzać, a nie pomagać) ----------
// Jak algi w Podwodnej twierdzy: chmura spowalnia stwory na drodze, ale zasłania krąg. Rozwiana odsłania krąg i znika też z drogi.
// L.chmura = [x, y] zasłoniętego kręgu (musi być w pads); TD.chm: 1 – jest, 0 – rozwiana.
const TD_CHM = 25;
const tdChmPad = (x, y) => !!(TD.chm && TD.L.chmura && TD.L.chmura[0] === x && TD.L.chmura[1] === y);
function tdChmGo() {
  if (!TD.chm || !tdPay(TD_CHM, 0)) return;
  tdChmZniknij();
  const [x, y] = TD.L.chmura;
  tdFx(x, y - 4, "#FFFFFF", 16, true);
  tdMsg("Chmura rozwiana: masz nowy krąg, a stwory idą tu normalnie", 3);
  tdSfx("gust");
}
function tdChmZniknij() {
  TD.chm = 0;
  TD.skyR = null; // droga bez chmury – warstwa stała rysuje się od nowa (klucz w tdStatic, 26a)
}
// Kłęby na zasłoniętym kręgu i plakietka z ceną i monetą (sama liczba nie mówiła, czym się płaci)
function tdDrawChm() {
  if (!TD.chm) return;
  const [x, y] = TD.L.chmura,
    b = CALM ? 0 : 1.2 * Math.sin(1.3 * T);
  skyPuff(x - 7 + b, y + 4, 0.6);
  skyPuff(x + 9 - b, y + 7, 0.52);
  skyPuff(x + b * 0.5, y + 11, 0.5);
  ctx.font = TDF(800, 10);
  const s = "Rozwiej " + TD_CHM,
    w = ctx.measureText(s).width + 26; // 14 px na monetę
  uiSlab(x - w / 2, y + 14, w, 15, 7);
  ctx.fillStyle = TDUI.violetD;
  ctx.textAlign = "left";
  ctx.fillText(s, x - w / 2 + 6, y + 25);
  tdIco("coin", x + w / 2 - 11, y + 21.3, 0.66);
}
