// 34b_karty.js — Little Bean Defense: karty nagród (lbd-0.9.88). Po co 3. fali gracz wybiera jedną z trzech losowych kart, po 20. fali co 5.
// Karta działa do końca tej gry, więc każda gra jest inna. Zapis (33e): TD.karty – lista id, TD.kartN – ile razy wybrano, TD.kartS – ziarno losowania
// (po wczytaniu gry wypadają te same karty), TD.kartR – ile razy dolosowano. Stałe ulepszenia za gwiazdki to coś innego (33d).
// Karta: [rodzaj, nazwa, opis, warunek]. Rodzaje: a – atak, m – monety, o – obrona, r – ryzyko, n – od razu (może wypaść znowu). Ikonki – 34c, znaki na mapie i na karcie wieży – 34e.
const TD_KART = {
  ogien: ["a", "Płonące pioruny", "Pioruny podpalają: przez 3 s stwór dostaje jeszcze połowę obrażeń.", () => kartMa("grom")],
  szron: ["a", "Lodowe kryształy", "Trafienie Kryształowej spowalnia stwora o 25% na sekundę.", () => kartMa("kry")],
  para: ["a", "Dobre sąsiadki", "Wieże, które mają sąsiadkę na pobliskim kręgu, strzelają o 20% szybciej.", () => !kar("sam")],
  sam: ["a", "Samotniczki", "Wieże bez sąsiadki na pobliskim kręgu zadają o 50% więcej obrażeń.", () => !kar("para")],
  wiel: ["a", "Pierwsze uderzenie", "Stwory, które mają ponad 70% zdrowia, dostają o 35% więcej obrażeń."],
  dob: ["a", "Zamiatanie", "Stwór, któremu zostało mniej niż 12% zdrowia, znika od razu (oprócz bossa)."],
  wyb: ["a", "Wybuchowy koniec", "Pokonany stwór wybucha i rani sąsiadów za jedną piątą swojego zdrowia."],
  panc: ["a", "Rdza", "Pancerz stworów chroni o połowę słabiej."],
  podw: ["a", "Podwójny strzał", "Co 4. strzał wieża od razu strzela drugi raz."],
  gwiaz: ["a", "Gwiazda drużyny", "Wieża, która pokonała najwięcej stworów, strzela dwa razy szybciej."],
  rozp: ["a", "Rozpęd", "Wieże strzelają coraz szybciej, aż do 40% po 25 s fali."],
  kolek: ["a", "Kolekcja", "Za każdy inny rodzaj wieży na mapie wszystkie zadają o 6% więcej obrażeń."],
  lat: ["a", "Latarenki", "Wszystkie wieże widzą o 12% dalej."],
  zloty: ["m", "Złoty stwór", "W każdej fali jeden stwór jest złoty. Za pokonanie dostaniesz 30 monet więcej."],
  ods: ["m", "Świnka skarbonka", "Po każdej fali dostajesz 10% monet, które masz, najwyżej 60."],
  handl: ["m", "Uczciwy handel", "Sprzedaż wieży oddaje wszystkie monety, więc możesz się przebudować."],
  wcz: ["m", "Odważna myszka", "Wezwanie fali przed czasem daje dwa razy więcej monet, a wieże przez 10 s strzelają o połowę szybciej."],
  mleko: ["o", "Ciepłe mleko", "Po fali bez strat odzyskujesz 1 życie."],
  powr: ["o", "Zła droga", "W każdej fali pierwszy stwór, który dojdzie do bazy, wraca na początek drogi (oprócz bossa)."],
  miod: ["o", "Miodowa droga", "Ostatnia ćwiartka drogi jest lepka: stwory idą po niej o 30% wolniej."],
  wiatr: ["o", "Raz, dwa, trzy", "Co 10 s wszystkie stwory zatrzymują się na sekundę, a bossowie zwalniają."],
  prysz: ["o", "Zimny prysznic", "Pierwsze 8 stworów każdej fali wychodzi z połową zdrowia."],
  serce: ["o", "Miękki obłok", "Pierwszy celny obłok w każdej fali przywraca 1 życie.", () => TD.lives < TD.L.lives],
  umowa: ["r", "Umowa z burzą", "Stwory mają o 20% więcej zdrowia, ale dają o połowę więcej monet."],
  krucha: ["r", "Wszystko na atak", "Wieże zadają o 40% więcej obrażeń, ale każda strata żyć jest podwójna."],
  sakwa: ["n", "Skrzynia monet", ""],
  diam: ["n", "Garść diamentów", "Od razu dostajesz 5◆.", () => TD.en <= TD_EN_MAX - 5],
  zycia: ["n", "Zapasowe serca", "Od razu dostajesz 4 życia."],
};
const KART_ROD = {
  a: ["Atak", "#E5668E", "#FCE3EB"],
  m: ["Monety", "#DE8F2C", "#FDEED6"],
  o: ["Obrona", "#2FA68C", "#DCF4EE"],
  r: ["Ryzyko", "#8465D0", "#EAE3FA"],
  n: ["Od razu", "#3FA9DC", "#DDF1FB"],
};
let KART_SASIAD = 145; // do tylu px krąg jest „pobliski”: każdy krąg ma 1–2 takie. Przy 85 na trzech mapach nie miał żadnego i „Dobre sąsiadki” nic nie dawały
const kar = (id) => !!TD.karty && TD.karty.includes(id);
const kartMa = (k) => TD.towers.some((w) => drzRod(w, k));
const kartSakwa = () => 80 + 12 * TD.wave;
const kartOpis = (id) => (id === "sakwa" ? `Od razu dostajesz ${kartSakwa()} monet.` : TD_KART[id][2]);
// Ile wyborów należy się po w przetrwanych falach
const kartNal = (w) => {
  const [a, b] = tdTru() ? TRU.karty : [3, 5]; // trudny poziom (24i)
  return Math.floor(Math.min(w, 20) / a) + Math.max(0, Math.floor((w - 20) / b));
};
const kartCzeka = () => !!TD.L && (TD.mode === "build" || TD.mode === "wave") && kartNal(TD.mode === "wave" ? TD.wave - 1 : TD.wave) > (TD.kartN || 0);
const TD_KARW = { t: 0, n: -1, peek: false, open: false, sel: 0 };
// Trzy karty do wyboru; najwyżej jedna „od razu”
function kartOferta() {
  const key = `${TD.kartS}|${TD.kartN}|${TD.kartR || 0}`;
  if (TD.kartO && TD.kartO.key === key) return TD.kartO.l;
  const r = tdRng((TD.kartS || 1) + 977 * (TD.kartN || 0) + 131 * (TD.kartR || 0)),
    ok = Object.keys(TD_KART).filter((id) => !kar(id) && (!TD_KART[id][3] || TD_KART[id][3]())),
    los = (l) => l.splice(Math.floor(r() * l.length), 1)[0],
    st = ok.filter((id) => TD_KART[id][0] !== "n"),
    od = ok.filter((id) => TD_KART[id][0] === "n"),
    l = [];
  while (l.length < 3 && (st.length || od.length)) l.push(!st.length || (od.length && !l.some((id) => TD_KART[id][0] === "n") && r() < 0.16) ? los(od) : los(st));
  TD.kartO = { key, l };
  return l;
}
function kartBierz(id) {
  if (!kartCzeka()) return;
  TD.kartN = (TD.kartN || 0) + 1;
  TD.kartR = 0;
  if (id === "sakwa") TD.coins += kartSakwa();
  else if (id === "diam") tdAddEn(5);
  else if (id === "zycia") TD.lives += 4;
  else TD.karty = (TD.karty || []).concat(id);
  TD_KARW.peek = false;
  if (TD.mode === "build") tdGraSave();
  tdMsg("Masz kartę: " + TD_KART[id][1], 2);
  tdSfx("master");
}
// Inne karty za 1◆
function kartInne() {
  if (TD.en < 1) return void tdSfx("nope");
  TD.en -= 1;
  TD.kartR = (TD.kartR || 0) + 1;
  TD_KARW.t = T;
  tdSfx("ready");
}

// ---------- działanie ----------
// Trafienie wieżą src: mnożnik obrażeń (tdHit, 25c)
function kartTraf(e, src, dmg) {
  if (TD_WTOR || !src || !TD.karty) return 1;
  if (kar("ogien") && drzRod(src, "grom")) ((e.ogn = 3), (e.ognD = Math.max(e.ognD || 0, dmg / 12)), (e.ognW = src));
  if (kar("szron") && drzRod(src, "kry")) tdSlow(e, 0.75, 1);
  return kar("wiel") && e.hp > 0.7 * e.max ? 1.35 : 1;
}
let KART_WYB = 0;
function kartPop(e) {
  if (!kar("wyb") || KART_WYB) return;
  KART_WYB = 1; // wybuch nie wywołuje następnych wybuchów
  tdFx(e.x, e.y, "#FFC46B", 7);
  for (const o of tdNear(e.x, e.y, 48)) if (o !== e) tdWtor(o, 0.2 * e.max, null);
  KART_WYB = 0;
}
const kartZloto = (n) => (kar("umowa") ? Math.round(1.5 * n) : n);
function kartSpawn(e) {
  TD.spN = (TD.spN || 0) + 1;
  if (!TD.karty || TD_EN[e.t].boss) return;
  if (kar("umowa")) e.hp = e.max = Math.round(1.2 * e.max);
  if (kar("prysz") && TD.spN <= 8) ((e.hp = Math.ceil(e.hp / 2)), tdFx(TD.L.gate[0], TD.L.gate[1] - 10, "#8FD0F7", 6, true));
  if (kar("zloty") && TD.spN >= 4 && !TD.zlF) ((TD.zlF = 1), (e.zl = 1), (e.gold = TD_EN[e.t].gold + 30));
}
// Początek fali (tdStartWave, 25)
function kartFala() {
  TD.spN = TD.zlF = TD.pusta = TD.odw = TD.serF = 0;
  TD.powr = kar("powr") ? 1 : 0;
  TD.zyF = TD.lives;
}
// Koniec fali: ile monet dają karty
function kartPoFali() {
  if (kar("mleko") && TD.lives >= TD.zyF && TD.lives < TD.L.lives) TD.lives += 1;
  return kar("ods") ? Math.min(60, Math.round(0.1 * TD.coins)) : 0;
}
// Stwór doszedł do bazy: true – wraca na początek
function kartBaza(e) {
  if (!TD.powr || TD_EN[e.t].boss) return false;
  TD.powr = 0;
  tdFx(e.x, e.y, "#CDBBF5", 12, true);
  e.d = e.seg = 0;
  tdPosAt(e);
  tdFx(e.x, e.y, "#CDBBF5", 12, true);
  tdMsg("Zła droga! Stwór zaczyna od nowa.", 1.8);
  tdSfx("twin");
  return true;
}
function kartTick(dt) {
  if (!TD.queue.length) TD.pusta = (TD.pusta || 0) + dt; // „ostatnie się spieszą” (34)
  if (TD.odw > 0) TD.odw -= dt;
  if (!TD.karty) return;
  const co = (s) => Math.floor(TD.falT / s) > Math.floor((TD.falT - dt) / s);
  if (kar("ogien") && co(0.5))
    for (const e of TD.enemies)
      if (e.hp > 0 && e.ogn > 0) {
        e.ogn -= 0.5;
        tdFx(e.x, e.y - 4, "#FF9A4D", 2, true);
        tdWtor(e, e.ognD, e.ognW, true);
        if (e.ogn <= 0) e.ognD = 0;
      }
  if (kar("zloty") && co(0.2)) for (const e of TD.enemies) if (e.zl && e.hp > 0) tdFx(e.x + 16 * Math.random() - 8, e.y - 6, "#FFD25E", 2, true);
  if (kar("wiatr") && co(10)) {
    for (const e of TD.enemies) if (e.hp > 0) tdStop(e, 1);
    tdMsg("Raz, dwa, trzy!", 1);
  }
}
// Wzmocnienia wież z kart (koniec tdAuras, 25b)
function kartAuras() {
  // mnoży pole wieży i zgłasza premię na jej kartę (37); „k:” – źródłem jest karta, kartWiezyTxt (34e) zbiera je w jeden akapit
  const daj = (w, id, co, v) => ((w[co === "c" ? "bC" : co === "d" ? "bD" : "bR"] *= v), prDodaj(w, "k:" + TD_KART[id][1], co, v));
  if (TD.odw > 0) for (const w of TD.towers) daj(w, "wcz", "c", 0.67);
  if (!TD.karty) return;
  const W = TD.towers,
    rodz = new Set(W.map((w) => w.k)).size,
    best = kar("gwiaz") ? W.reduce((a, w) => ((w.kills || 0) > ((a && a.kills) || 0) ? w : a), null) : null,
    walka = TD.mode === "wave";
  for (const w of W) {
    w.gwi = w === best; // gwiazda na mapie (34e)
    const s = (kar("para") || kar("sam")) && W.some((o) => o !== w && Math.hypot(o.x - w.x, o.y - w.y) <= KART_SASIAD);
    if (s && kar("para")) daj(w, "para", "c", 0.8);
    if (!s && kar("sam")) daj(w, "sam", "d", 1.5);
    if (w === best) daj(w, "gwiaz", "c", 0.5);
    if (walka && kar("rozp")) daj(w, "rozp", "c", 1 / (1 + Math.min(0.4, 0.016 * TD.falT)));
    if (kar("kolek")) daj(w, "kolek", "d", 1 + 0.06 * rodz);
    if (kar("krucha")) daj(w, "krucha", "d", 1.4);
    if (kar("lat") && !TD_TOWERS[w.k].aura) daj(w, "lat", "r", 1.12);
  }
}

// ---------- okienka ----------
// Jedna karta: obrazek na kolorowym polu, nazwa, opis
function kartRys(id, x, y, w, h) {
  const [rod, n] = TD_KART[id],
    [rn, c, cl] = KART_ROD[rod],
    ph = 84,
    cx = x + w / 2;
  uiSlab(x, y, w, h, 18);
  ctx.fillStyle = cl;
  rr(x + 7, y + 7, w - 14, ph, 13);
  ctx.fill();
  ctx.save();
  rr(x + 7, y + 7, w - 14, ph, 13);
  ctx.clip();
  // miękkie wzgórza i gwiazdki w kolorze rodzaju
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = c;
  circ(x + 28, y + ph + 26, 44);
  circ(x + w - 26, y + ph + 32, 58);
  ctx.globalAlpha = 0.5;
  for (const [a, b, r] of [
    [24, 26, 4],
    [w - 26, 22, 5],
    [w - 40, 60, 3.2],
    [36, 62, 3],
  ])
    tdStar(x + a, y + b, r);
  ctx.restore();
  ctx.fillStyle = "rgba(70,50,120,.14)";
  circ(cx, y + 7 + ph / 2 + 3, 32);
  ctx.fillStyle = "#FFFFFF";
  circ(cx, y + 7 + ph / 2, 32);
  ctx.fillStyle = c;
  circ(cx, y + 7 + ph / 2, 28);
  drzIko("k_" + id, cx, y + 7 + ph / 2, 1.65, "#FFFFFF", c);
  ctx.font = TDF(800, 9.5);
  const rw = ctx.measureText(rn).width + 14;
  ctx.fillStyle = c;
  rr(cx - rw / 2, y + ph, rw, 14, 7);
  ctx.fill();
  tdDataText(rn, cx, y + ph + 10.4, TDF(800, 9.5), "#FFFFFF", "center");
  tdDataText(tdFitLine(n, w - 18, 14.5, 10, 900), cx, y + ph + 33, ctx.font, TDUI.title, "center");
  ctx.font = TDF(600, 11.5);
  const L = tdWrap(kartOpis(id), w - 24);
  L.forEach((l, i) => tdDataText(l, cx, y + ph + 50 + 14 * i, TDF(600, 11.5), TDUI.text, "center"));
}
function kartDraw() {
  if (TD_ALBUM.open || TD_PAUSE.open || !kartCzeka()) return void (TD_KARW.n = -1);
  const K = TD_KARW;
  if (K.n !== TD.kartN) ((K.n = TD.kartN), (K.t = T), (K.peek = false), (TD.menu = TD.merge = null), tdSfx("ready"));
  if (K.peek && TD.menu) return; // menu budowy i karta wieży mają pierwszeństwo; przycisk wraca po ich zamknięciu
  if (K.peek) return void tdBtn(VW / 2 - 80, VH - 88, 160, 34, "Wybierz kartę", () => ((K.peek = false), (TD.menu = null), tdSfx("tap")), { primary: 1, fs: 14 });
  TDui = []; // pod kartami nic nie reaguje
  ctx.fillStyle = "rgba(46,42,85,.55)";
  ctx.fillRect(0, 0, VW, VH);
  TDui.push({ x: 0, y: 0, w: VW, h: VH, fn: null });
  const l = kartOferta(),
    w = 172,
    h = 236,
    g = 16,
    x0 = VW / 2 - (l.length * w + (l.length - 1) * g) / 2,
    y0 = 62;
  ctx.font = TDF(900, 18);
  uiRibbon(VW / 2, 12, ctx.measureText("Wybierz kartę").width + 40, 33, "Wybierz kartę", "");
  l.forEach((id, i) => {
    const u = CALM ? 1 : Math.max(0, Math.min(1, (T - K.t - 0.09 * i) / 0.28)),
      s = 1 - (1 - u) * (1 - u);
    ctx.save();
    ctx.globalAlpha = s;
    ctx.translate(0, 26 * (1 - s));
    const x = x0 + (w + g) * i;
    kartRys(id, x, y0, w, h);
    tdBtn(x + 14, y0 + h - 38, w - 28, 28, "Biorę", null, { primary: 1, fs: 13 });
    ctx.restore();
    if (u === 1) TDui.push({ x, y: y0, w, h, fn: () => kartBierz(id) });
  });
  const by = VH - 46;
  tdBtn(VW / 2 - 158, by, 150, 32, "Pokaż mapę", () => ((K.peek = true), tdSfx("tap")), { soft: 1, fs: 13 });
  tdBtn(VW / 2 + 8, by, 150, 32, "Inne karty · 1◆", kartInne, TD.en > 0 ? { soft: 1, fs: 13 } : { off: 1, fs: 13 });
}
// Przycisk z liczbą kart pod licznikami i okienko „Twoje karty”
function kartBtn() {
  const n = (TD.karty || []).length;
  if (n && (TD.mode === "build" || TD.mode === "wave"))
    uiRzadBtn("karty", "Karty", () => ((TD_KARW.open = true), (TD_KARW.sel = n - 1), (TD.menu = null), tdSfx("tap")), n);
}
function kartTwojeDraw() {
  if (!TD_KARW.open) return;
  if (!TD.L || !TD.karty) return void (TD_KARW.open = false);
  TDui = [];
  const L = TD.karty,
    close = () => ((TD_KARW.open = false), tdSfx("tap")),
    rz = Math.ceil(L.length / 9),
    w = 470,
    h = 128 + 48 * rz,
    x = (VW - w) / 2,
    y = (VH - h) / 2 + 6,
    sel = L[Math.min(TD_KARW.sel, L.length - 1)];
  ctx.fillStyle = "rgba(46,42,85,.45)";
  ctx.fillRect(0, 0, VW, VH);
  TDui.push({ x: 0, y: 0, w: VW, h: VH, fn: close }, { x, y, w, h, fn: null });
  uiWindow(x, y, w, h, "Twoje karty", "", close);
  L.forEach((id, i) => {
    const wr = Math.min(9, L.length - 9 * Math.floor(i / 9)),
      cx = x + w / 2 + ((i % 9) - (wr - 1) / 2) * 47,
      cy = y + 66 + 48 * Math.floor(i / 9),
      c = KART_ROD[TD_KART[id][0]][1];
    if (id === sel) ((ctx.fillStyle = "#F0B341"), circ(cx, cy, 22));
    ctx.fillStyle = "#FFFFFF";
    circ(cx, cy, 20);
    ctx.fillStyle = c;
    circ(cx, cy, 18);
    drzIko("k_" + id, cx, cy, 1.05, "#FFFFFF", c);
    TDui.push({ x: cx - 23, y: cy - 23, w: 46, h: 46, fn: () => ((TD_KARW.sel = i), tdSfx("tap")) });
  });
  const ty = y + 66 + 48 * rz;
  tdDataText(TD_KART[sel][1], x + w / 2, ty - 6, TDF(900, 14), TDUI.title, "center");
  ctx.font = TDF(600, 12);
  tdWrap(kartOpis(sel), w - 50).forEach((l, i) => tdDataText(l, x + w / 2, ty + 12 + 15 * i, TDF(600, 12), TDUI.text, "center"));
}
// Klawisze 1–3; true – okienko kart zabiera klawisz
function kartKey(k) {
  if (TD_KARW.open) return (/^(Escape|KeyP|Enter|Space)$/.test(k) && (TD_KARW.open = false), true);
  if (!kartCzeka() || TD_ALBUM.open || TD_PAUSE.open) return false;
  const i = +k.replace(/Digit|Numpad/, "") - 1,
    id = kartOferta()[i];
  if (id) kartBierz(id);
  else if (TD_KARW.peek || k === "Escape") TD_KARW.peek = !TD_KARW.peek;
  return true;
}
