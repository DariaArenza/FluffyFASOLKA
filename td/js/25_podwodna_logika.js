// 25_podwodna_logika.js — Little Bean Defense, logika cz. 1: stan gry (TD), trasy, ruch wrogów, wieże i pociski, fale (tdSim). Dalej – 25b_podwodna_akcje.js
// TD.mode: "select" wybór mapy, "build" przerwa między falami, "wave" trwa fala, "win" / "lose" koniec.
let TD = { mode: "select" };

// ---------- trasy ----------
// Zamienia listę punktów [x, y, rodzaj] na trasę z policzoną drogą d od początku.
function tdBuildRoute(points) {
  if (!points) return null;
  const pts = [];
  let dist = 0;
  points.forEach(([x, y, kind], i) => {
    if (i > 0) dist += Math.hypot(x - points[i - 1][0], y - points[i - 1][1]);
    pts.push({ x, y, k: kind || "", d: dist });
  });
  return { pts, len: dist };
}
// Mapa ze zwrotnicą ma dwie trasy: A (routeA) i B (routeB). Do rozwidlenia (TD.forkD) są identyczne, więc stwora można
// przepiąć na drugą bez zmiany e.d. TD.sw – ustawienie zwrotnicy: 0 = trasa A, 1 = trasa B.
function tdCurRoute() {
  return TD.sw && TD.routeB ? TD.routeB : TD.routeA;
}
// Długość wspólnego początku dwóch tras (do ostatniego wspólnego punktu)
function tdForkDist(a, b) {
  let i = 0;
  while (i < a.pts.length && i < b.pts.length && a.pts[i].x === b.pts[i].x && a.pts[i].y === b.pts[i].y) i++;
  return i ? a.pts[i - 1].d : 0;
}
// Zwrotnica obraca się sama po każdej fali (użytkowniczka, 24.12.2026; gracz jej nie przestawia): fale nieparzyste idą trasą A, parzyste trasą B.
// Ustawia się od razu po fali, więc w całej przerwie widać, którędy pójdzie następna.
function tdForkTurn() {
  if (TD.routeB) TD.sw = TD.wave % 2;
}
// Dotknięcie zwrotnicy tylko mówi, co ona robi
function tdForkSay() {
  tdMsg(`Zwrotnica obraca się sama po każdej fali. ${TD.mode === "wave" ? "Teraz" : "Następna fala"}: ${TD.L.fork.names[TD.sw]}`, 3);
  tdSfx("tap");
}
// Dywanik z włóczki (mapa 3, pole dywan układu): droga od początku trasy r do jego końca, tam stwór dostaje kubraczek; bez dywanika – null
function tdKubD(L, r) {
  const w = L.sky && L.sky.tp && L.sky.tp.dywan;
  if (!w || !r) return null;
  for (let i = 1; i < r.pts.length; i++) {
    const a = r.pts[i - 1],
      b = r.pts[i];
    if (Math.abs(a.y - w[2]) < 3 && Math.abs(b.y - w[2]) < 3 && a.x < w[1] && b.x >= w[1]) return a.d + w[1] - a.x;
  }
  return null;
}
// Kubraczek z włóczki: raz na stwora (e.kub), e.kubS – ile obrażeń jeszcze pochłonie, e.kubM – ile na początku
function tdKubGive(e) {
  if (e.kub) return;
  e.kub = 1;
  e.kubS = e.kubM = e.max * (TD_EN[e.t].boss ? TD_KUB_BOSS : TD_KUB);
  tdFx(e.x, e.y, "#FFF6E8", 6);
  tdSfx("tap");
}
// Senny krąg (mapa 3, pole senne): wieża na nim strzela o TD_SEN wolniej. tdSenK – mnożnik przerwy między strzałami.
const tdSen = (x, y) => !!(TD.L && TD.L.senne && TD.L.senne.some((p) => p[0] === x && p[1] === y));
const tdSenK = (sen) => (sen ? 1 / (1 - TD_SEN) : 1);
// Stwory chodzące są tuż nad płytami trasy: środek uniesiony o tyle (latające podnosi rysunek – pole fly).
function tdLift(type) {
  return TD_EN[type].fly ? 0 : Math.round(TD_EN[type].r * 0.4);
}
// Ustawia x, y wroga oraz rodzaj odcinka (k), na którym jest, według przebytej drogi e.d.
function tdPosAt(e) {
  const pts = e.route.pts;
  while (e.seg < pts.length - 2 && e.d > pts[e.seg + 1].d) e.seg++;
  const a = pts[e.seg],
    b = pts[e.seg + 1],
    f = Math.max(0, Math.min(1, (e.d - a.d) / Math.max(1e-4, b.d - a.d)));
  e.x = a.x + (b.x - a.x) * f;
  e.y = a.y + (b.y - a.y) * f - tdLift(e.t);
  e.k = b.k;
  e.dir = Math.sign(b.x - a.x);
}

// ---------- start, pomocnicze ----------
function tdStart(levelIndex) {
  const L = TD_LEVELS[levelIndex];
  TD_W = L.w || 360;
  TD_H = L.h || 640;
  TDST.k = ""; // nowa mapa – przerysuj warstwę stałą
  tdPal(levelIndex);
  skyPal(L); // barwy mapy (28)
  TD = {
    mode: "build",
    lv: levelIndex,
    L,
    wave: 0,
    lives: L.lives,
    coins: L.coins + (tdDrz("mysz1") ? 50 : 0), // drzewko Ulepszeń (33d)
    en: 2 + (tdDrz("mysz1") ? 1 : 0),
    towers: [],
    enemies: [],
    shots: [],
    fx: [],
    txt: [],
    rings: [],
    fog: [], // kłębki mgiełki ślimaka
    seeds: [], // spadające nasionka królowej
    back: [], // pokonane iskierki, które wrócą
    welna: [], // lecące kłębki Kota Kłębusia
    welN: 0, // ile razy w tej grze oplątał wieżę (podpowiedź na początku)
    inf: false, // dalsza gra po wygranej mapie: fale 21–100 i bez końca (tdInfGo, 25b; 33)
    bossIn: null, // wejście bossa: cień i wstążka (29f)
    queue: [],
    queueT: 0,
    speed: 1,
    menu: null,
    merge: null, // wieża wybrana do łączenia (24e)
    msg: null,
    lost: 0,
    swapN: 0, // ile razy wymieniono monety na energię (tdSwapCost)
    joy: 0,
    fear: 0,
    routeA: tdBuildRoute(L.A),
    routeB: tdBuildRoute(L.B), // druga trasa (mapa ze zwrotnicą) albo null
    sw: 0, // zwrotnica: 0 – trasa A, 1 – trasa B
    st: {},
    chm: L.chmura ? 1 : 0, // gęsta chmura na drodze i kręgu (24g)
    res: null,
    kartN: 0, // karty nagród (34b)
    kartS: Math.floor(1e9 * Math.random()),
    obl: 0.5, // moc myszki (34d): 1 = naładowany obłok
    cel: null, // trwa celowanie
    spad: null, // obłok w locie
    gateFx: 0,
    shine: 0, // rozbłysk kryształu po przetrwanej fali (28d)
    hurt: 0, // błysk przy utracie życia (28g)
    flyC: [], // monetki lecące do licznika (28g)
  };
  for (const r of [TD.routeA, TD.routeB]) if (r) r.kubD = tdKubD(L, r); // koniec dywanika na trasie
  TD.forkD = TD.routeB ? tdForkDist(TD.routeA, TD.routeB) : 0;
  let seenTip = false;
  try {
    seenTip = !TD_TIPS || !!localStorage.getItem("lbd_td_tip");
    if (TD_TIPS) localStorage.setItem("lbd_td_tip", "1");
  } catch (err) {}
  tdDrogaMeet(L); // nowe odcinki drogi: okienko z opisem (29h)
  tdCamTo(L.gate[0], L.gate[1]); // widok zaczyna się przy wejściu wrogów
  tdVendPlan(); // borsuk-nurek w jednej z przerw (56)
  tdSfx("start");
  rapTd("start");
  tdMsg(seenTip ? L.name + " – postaw wieże i zacznij falę!" : "Dotknij kamiennego kręgu, aby postawić wieżę", 4);
}
function tdToSelect() {
  TD_ALBUM.q = [];
  tdGraSave(); // zapis trwającej gry (33e)
  if (TD.mode === "build" || TD.mode === "wave") rapTd("quit");
  TD = { mode: "select" };
  skyPal(null);
}
function tdMsg(text, time) {
  TD.msg = { s: text, t: time || 2.5, max: time || 2.5 };
}
// Wszystkie kręgi pod wieże.
function tdPads() {
  return TD.L.pads.map(([x, y]) => ({ x, y }));
}
function tdTowerAt(x, y) {
  return TD.towers.find((w) => w.x === x && w.y === y);
}
function tdStat(w, key) {
  const v = tdLvV(w.k, key, w.lv, w.rk);
  return key === "dmg" && w.krM > 1 ? v * w.krM : v;
}
function tdFx(x, y, color, count, bubble) {
  for (let i = 0; i < (count || 8); i++) {
    const ang = 6.283 * Math.random(),
      sp = 20 + 60 * Math.random();
    TD.fx.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 20, r: 1.5 + 2.5 * Math.random(), c: color, life: 0.5 + 0.4 * Math.random(), max: 0.9, bub: bubble });
  }
}
function tdText(x, y, s, color) {
  TD.txt.push({ x, y, s, c: color || "#FFE79A", t: 0 });
}

// Napis „+monety”: kolejne w pobliżu, w krótkim czasie, dodają się do jednego („+16” zamiast ośmiu „+2”)
function tdGoldText(x, y, n) {
  const o = TD.txt.find((t) => t.gold && t.age < 1.2 && t.t < 0.6 && Math.hypot(t.x - x, t.y - y) < 60);
  if (!o) return void TD.txt.push({ x, y, s: "+" + n, c: "#FFE07A", t: 0, gold: n, age: 0 });
  o.gold += n;
  o.s = "+" + o.gold;
  o.t = 0;
}

// ---------- fale i wrogowie ----------
// mul – mnożnik zdrowia (słabsi dodatkowi bossowie, TD_BOSS_WEAK)
function tdSpawn(type, mul) {
  const e = tdFoeNew(type, mul),
    def = TD_EN[type];
  // iskierki lecą parą: druga dostaje partnerkę
  if (def.twin) {
    const o = TD.enemies.find((q) => q.t === type && q.hp > 0 && !q.tw);
    if (o) (o.tw = e), (e.tw = o), (e.twB = 1);
  }
  TD.enemies.push(e);
  kartSpawn(e); // karty (34b)
  tdAlbumMeet(type); // pierwsze spotkanie – okienko z albumu (29e)
  if (def.boss) {
    // pełny boss wchodzi z cieniem i wstążką (29f), słabsi – tylko z napisem
    if (!e.gm) TD.bossIn = { t: 0, k: type };
    else tdMsg("Nadlatuje " + def.n + "!", 3);
    tdSfx({ boss: "boss", smo: "boss", kot: "boss3" }[tdRodz(type)] || "boss2");
  }
}
// Mały stwór z innego stwora (latawce z balonika, siewki z nasionek, wracająca iskierka): na trasie route w miejscu d
function tdFoeChild(type, route, d, mul, o) {
  const e = tdFoeNew(type, mul);
  e.gm = 0;
  e.route = route;
  e.d = Math.max(0, Math.min(route.len - 1, d));
  Object.assign(e, o);
  tdPosAt(e);
  TD.enemies.push(e);
  return e;
}
// Nowy stwór na początku trasy (jeszcze nie na mapie)
function tdFoeNew(type, mul) {
  const L = TD.L,
    def = TD_EN[type],
    n = TD.wave - 1,
    hp = Math.round(def.hp * tdHpMul(L, type, n) * (mul || 1)),
    e = {
      t: type,
      hp,
      max: hp,
      gm: mul && mul < 1 ? mul : 0,
      sp: def.sp * tdSpMul(L, n),
      d: 0,
      seg: 0,
      route: tdCurRoute(),
      x: 0,
      y: 0,
      k: "",
      dir: 1,
      slow: 0,
      slowF: 1,
      gust: 0, // ile s jeszcze niesie go podmuch Porywacza
      gustF: 1,
      gustCd: def.gust ? def.gust[0] * (0.3 + 0.4 * Math.random()) : 0,
      mist: 0, // ile s jeszcze trwa osłona z mgły
      mistCd: def.mist ? def.mist[0] * (0.3 + 0.4 * Math.random()) : 0,
      stunCd: def.stun ? def.stun[0] * 0.6 : 0,
      ph: 6.28 * Math.random(),
      hit: 0,
      umb: def.umb ? def.umb[0] : 0, // ile ciosów przyjmie jeszcze parasol
      jmpCd: def.jump ? def.jump[0] * (0.4 + 0.4 * Math.random()) : 0,
      jmp: 0, // ile s jeszcze trwa skok
      fogCd: 0,
      seedCd: def.seed ? def.seed[0] * 0.6 : 0,
      welCd: def.weln ? def.weln[0] * 0.6 : 0,
      off: tdRodz(type) === "lat" ? (Math.random() - 0.5) * 10 : 0, // stado nie leci gęsiego
    };
  tdPosAt(e);
  return e;
}
function tdStartWave() {
  if (TD.mode !== "build" || kartCzeka()) return; // najpierw wybór karty (34b)
  tdGraSave(); // wyjście w środku fali wraca do tej przerwy (33e)
  TD.wave += 1;
  TD.autoT = undefined;
  TD.queue = tdScisk(tdWave(TD.L, TD.wave - 1), TD.wave); // krótsza, gęstsza fala (34)
  kartFala();
  TD.queueT = TD.queue.length ? TD.queue[0][1] : 0;
  TD.mode = "wave";
  TD.menu = null;
  TD.falT = 0; // ile trwa fala
  TD.tarcza = tdDrz("mysz3") ? 1 : 0;
  tdVendBye(0); // borsuk odpływa, gdy zaczyna się fala (56)
  TD.gateFx = 1;
  for (const w of TD.towers) w.fresh = w.freshEn = 0;
  tdFx(TD.L.gate[0], TD.L.gate[1] - 16, "#BDEFFF", 14, true);
  const tip = oblRada(); // o obłoku myszki, do pierwszego uderzenia (34d)
  const th = TD.queue.theme;
  tdMsg(
    tip ? oblGotowa() ? "Obłok gotowy! Dotknij myszki i wskaż, gdzie ma spaść" : "Pokonane stwory ładują obłok myszki. Pasek jest pod nią" : TD.wave === TD.L.waves ? "Ostatnia fala!" : th ? `Fala ${TD.wave}: ${th}` : "Fala " + TD.wave,
    tip ? 3.5 : th ? 2.4 : 1.6,
  );
  tdSfx("wave");
}
// Obrażenia po pancerzu stwora t: od trafienia odejmuje się pancerz, ale zostaje co najmniej TD_ARM_MIN ciosu
const TD_ARM_MIN = 0.3;
// krusz – ile pancerza już zdjęto (33d)
function tdArmDmg(t, dmg, pierce, krusz) {
  const arm = Math.max(0, (TD_EN[t].armor || 0) - (krusz || 0));
  return arm && !pierce ? Math.max(TD_ARM_MIN * dmg, dmg - arm) : dmg;
}
// pierce – ignoruje pancerz (Kryształowa-mistrz); quiet – bez białego błysku
// src – wieża, która zadała cios (liczy pokonane stwory w src.kills)
// Wzmocnienie z altany (tdAuras): src.bD – mnożnik obrażeń.
function tdHit(e, dmg, pierce, quiet, src) {
  if (e.hp <= 0) return;
  const lam = tdMocPrzed(e, src), // moce wież (24g)
    p = tdUmbrella(e);
  if (p) {
    p.umb = Math.max(0, p.umb - (!TD_WTOR && src && (lam || tdMoc(src, "zdz")) ? 3 : 1));
    TD.rings.push({ k: "umb", x: p.x, y: p.y - 12, x2: e.x, y2: e.y, t: 0, max: 0.35 });
    tdSfx(p.umb ? "umb" : "umb0");
    return;
  }
  if (src && src.bD) dmg *= src.bD;
  dmg *= kartTraf(e, src, dmg) * drzTraf(e, src); // „Pierwszy błysk”, „Kruszenie” (33d)
  const def = TD_EN[e.t];
  // Meteorowy żuk: poniżej połowy zdrowia pancerz pęka, a żuk przyspiesza
  if (def.pek && !e.pek && e.hp < def.pek[0] * e.max) (e.pek = 1), (e.sp *= def.pek[1]), tdFx(e.x, e.y, "#8C7BB8", 10);
  dmg = tdArmDmg(e.t, dmg, pierce || lam || e.pek, (e.krusz || 0) + (kar("panc") ? 0.5 * (def.armor || 0) : 0));
  if (e.wk > 0) dmg *= 1 + (e.wkF || 0);
  if (e.mist > 0) dmg *= def.mist[2]; // Duch chmur w osłonie z mgły
  if (e.tarS > 0) dmg = tdTarHit(e, dmg); // tarcza Tęczowego żółwia (33)
  // kubraczek z włóczki przyjmuje obrażenia pierwszy
  if (e.kubS > 0) {
    const k = Math.min(e.kubS, dmg);
    e.kubS -= k;
    dmg -= k;
    if (e.kubS <= 0) tdFx(e.x, e.y, "#F5AE8E", 7), tdFx(e.x, e.y, "#FFF6E8", 5); // pruje się na kłaczki
  }
  e.hp -= dmg;
  if (!quiet) e.hit = 0.12;
  if (e.hp > 0 && !def.boss && e.hp < 0.12 * e.max && kar("dob")) e.hp = 0; // „Zamiatanie”
  if (e.hp > 0) tdMocPo(e, src);
  if (e.hp > 0) return;
  // iskierka z pary: gdy druga żyje, ta wróci – monety dopiero za obie (tdUpdMore)
  if (def.twin && e.tw && e.tw.hp > 0) {
    TD.back.push({ k: e.t, t: 0, max: def.twin, tw: e.tw, b: e.twB, mx: e.max, kub: e.kub, kb: e.kbSum || 0 });
    TD.rings.push({ k: "pop", t0: e.t, x: e.x, y: e.y - def.fly, s: tdEnK(e.t), t: 0, max: POP_MAX[e.t] });
    tdSfx("x_" + tdRodz(e.t));
    return;
  }
  tdMocPop(e, src);
  kartPop(e);
  if (def.split) for (let i = 0; i < def.split[1]; i++) tdFoeChild(def.split[0], e.route, e.d - 11 * i, def.split[2], { gold: 1, sm: 0.8, off: 7 * (i - 1) });
  if (src) src.kills = (src.kills || 0) + 1;
  const boss = !!def.boss;
  // słabsi bossowie (mniej zdrowia) dają proporcjonalnie mniej monet
  const gold = kartZloto(boss && e.gm ? Math.round(def.gold * e.gm) : e.gold || def.gold * (def.twin && e.tw ? 2 : 1) + drzNapiwek(e));
  TD.coins += gold;
  tdCoinFly(e.x, e.y, gold);
  qEvt("kill", 1);
  oblLad(e); // moc myszki (34d)
  tdGoldText(e.x, e.y - 14, gold);
  TD.rings.push({ k: "pop", t0: e.t, x: e.x, y: e.y - (def.fly || 0), s: tdEnK(e.t), t: 0, max: POP_MAX[e.t] }); // znika po swojemu (28z)
  tdSfx("x_" + tdRodz(e.t));
  TD.joy = Math.max(TD.joy, boss ? 2.5 : 0.5);
  if (boss) tdMsg(def.n + " pokonany!", 2.5);
}
// Parasolnik osłania stwory idące za nim tą samą drogą (nie innych Parasolników i nie bossów); zwraca tego, który przyjmie cios
function tdUmbrella(e) {
  const d = TD_EN[e.t];
  if (d.umb || d.boss) return null;
  return TD.enemies.find((p) => p.umb > 0 && p.hp > 0 && p.route === e.route && p.d > e.d && p.d - e.d < TD_EN[p.t].umb[1]) || null;
}
function tdEnemySpeed(e) {
  if (e.freeze > 0) return 0;
  if (e.jmp > 0) return TD_EN[e.t].jump[1] / TD_EN[e.t].jump[2]; // w skoku nic go nie spowalnia
  if (e.pch > 0) return ZJ.puch.dal / ZJ.puch.lot; // niesie go puch (35)
  let sp = e.sp * tdSpiesz(e) * zjSpeed(e); // ostatnie się spieszą (34), wielki podmuch (35)
  if (e.d > 0.75 * e.route.len && kar("miod")) sp *= 0.7;
  if (e.slow > 0) sp *= e.slowF;
  const cis = e.cis > 0; // „Pod wiatr” (24g): nic nie przyspiesza
  if (e.gust > 0 && !cis) sp *= e.gustF;
  if (cis && (e.k === "+" || e.k === "w")) return sp;
  if (e.k === "-" && (!TD.chm || TD_EN[e.t].noCloud)) return sp; // Kryształowy ptak przelatuje nad chmurą
  if (e.k === "w") return sp * buWiatrK(e); // zmienny wiatr (32)
  sp *= { "+": 1.6, "-": 0.6, b: 2, s: 0.85 }[e.k] || 1;
  return sp;
}
// Spowolnienie: liczy się najsilniejsze
// sila – moc „Silny ciąg” Wiatraczka działa też na Kometkę (33)
function tdSlow(e, f, time, sila) {
  if (TD_EN[e.t].noSlow && !sila) return;
  e.slow = Math.max(e.slow, time);
  e.slowF = Math.min(e.slowF, f);
}
// Odrzucenie do tyłu trasy (Gejzer, mistrz Wiru): po każdym chwila odporności, a łącznie stwór może się cofnąć
// najwyżej o TD_KB_MAX – inaczej mocny Wir/Gejzer ze spowolnieniem trzymał stwory w miejscu bez końca (fala się nie kończyła)
const TD_KB_MAX = 160;
// w – wieża, która cofa („Oszołomienie”, 33d)
function tdKnock(e, d, w) {
  if (TD_EN[e.t].noKb || e.jmp > 0 || e.kbImm > 0 || (e.kbSum || 0) >= tdKbMax()) return;
  d = Math.min(d, tdKbMax() - (e.kbSum || 0), e.d);
  e.kbSum = (e.kbSum || 0) + d;
  e.d -= d;
  e.seg = 0;
  tdPosAt(e);
  e.kbImm = 1.5;
  if (drzW(w, "pod2")) tdStop(e, 0.5);
}
function tdUpdEnemies(dt) {
  for (const e of TD.enemies) {
    if (e.hp <= 0) continue;
    e.hit = Math.max(0, e.hit - dt);
    if (e.kbImm > 0) e.kbImm -= dt;
    if (e.stopIm > 0) e.stopIm -= dt;
    if (e.ice > 0) e.ice -= dt;
    if (e.slow > 0 && (e.slow -= dt) <= 0) e.slowF = 1;
    if (e.wk > 0) e.wk -= dt;
    if (e.cis > 0) e.cis -= dt;
    if (e.gust > 0) e.gust -= dt;
    if (e.mist > 0) e.mist -= dt;
    if (e.freeze > 0) e.freeze -= dt;
    else if (e.pch > 0) e.pch -= dt;
    const def = TD_EN[e.t];
    if (TD.routeB && e.d < TD.forkD) e.route = tdCurRoute(); // przed rozwidleniem decyduje zwrotnica
    const d0 = e.d;
    e.d += tdEnemySpeed(e) * dt;
    tdPosAt(e);
    if (e.route.kubD && d0 < e.route.kubD && e.d >= e.route.kubD) tdKubGive(e); // zszedł z dywanika
    const awake = !(e.freeze > 0); // w obłoku myszki moce stworów czekają
    if (awake && def.far) tdFarMoce(e, def, dt); // tarcza żółwia, leczenie ćmy, etapy Smoka (33)
    // Zając co kilka sekund robi długi skok (na wodospadzie i tuż przed bazą nie skacze)
    if (e.jmp > 0) e.jmp -= dt * (awake ? 1 : 0);
    else if (def.jump && awake && (e.jmpCd -= dt) <= 0 && e.k !== "b" && e.route.len - e.d > def.jump[1] + 40) {
      e.jmpCd = def.jump[0];
      e.jmp = def.jump[2];
      tdSfx("jump");
    }
    // Ślimak zostawia za sobą kłębki leczącej mgiełki
    if (def.fog && awake && (e.fogCd -= dt) <= 0) {
      e.fogCd = def.fog[0];
      TD.fog.push({ x: e.x, y: e.y + 3, t: 0, max: def.fog[1], r: def.fog[2], h: def.fog[3], ph: e.d });
    }
    // Królowa dmuchawców gubi nasionka, z których wyrastają siewki
    if (def.seed && awake && (e.seedCd -= dt) <= 0) {
      e.seedCd = def.seed[0];
      for (let i = 0; i < def.seed[1]; i++) {
        const q = { route: e.route, d: Math.max(0, e.d - 34 - 26 * i), seg: 0, t: def.seed[2] };
        tdPosAt(q);
        TD.seeds.push({ k: def.seed[2], route: e.route, d: q.d, x0: e.x, y0: e.y - 22, x: q.x, y: q.y, t: -0.15 * i, max: 1.7 });
      }
      tdSfx("seed");
    }
    // Porywacz co kilka sekund podmuchem przyspiesza stwory obok (nie siebie, nie innych Porywaczy i nie bossa)
    if (def.gust && awake && (e.gustCd -= dt) <= 0) {
      e.gustCd = def.gust[0];
      TD.rings.push({ k: "gust", x: e.x, y: e.y, r: def.gust[1], t: 0, max: 0.8 });
      for (const o of TD.enemies)
        if (o.hp > 0 && !TD_EN[o.t].gust && !TD_EN[o.t].boss && Math.hypot(o.x - e.x, o.y - e.y) < def.gust[1]) (o.gust = def.gust[3]), (o.gustF = def.gust[2]);
      tdSfx("gust");
    }
    // Duch chmur co kilka sekund osłania się mgłą
    if (def.mist && awake && (e.mistCd -= dt) <= 0) {
      e.mistCd = def.mist[0];
      e.mist = def.mist[1];
      tdSfx("mist");
    }
    // Kot Kłębuś co kilka sekund rzuca kłębkiem w najcenniejszą wieżę w zasięgu; bez celu czeka z rzutem
    if (def.weln && awake && (e.welCd -= dt) < 1) {
      const w = tdWelCel(e, def.weln[1]);
      if (!w) e.welCd = 1;
      else if (e.welCd <= 0) {
        e.welCd = def.weln[0];
        const [x, y] = weKotLapa(e);
        TD.welna.push({ w, x, y, t: 0, max: 0.7, s: def.weln[2] });
        tdSfx("wel");
      }
    }
    // Burzowy wieloryb co kilka sekund grzmi i ogłusza pobliskie wieże
    if (def.stun && awake && (e.stunCd -= dt) <= 0) {
      e.stunCd = def.stun[0] * (e.faza === 2 ? 0.6 : 1);
      TD.rings.push({ k: "stun", x: e.x, y: e.y, r: def.stun[1], t: 0, max: 0.6 });
      tdSfx("stun");
      for (const w of TD.towers) if (Math.hypot(w.x - e.x, w.y - e.y) < def.stun[1]) (w.stun = w.stunMax = tdOslona(w, def.stun[2]));
    }
    if (e.d >= e.route.len) {
      if (kartBaza(e)) continue; // „Zła droga” (34b)
      e.hp = 0;
      if (TD.tarcza && !def.boss) {
        // „Tarcza kryształu” (33d): pierwszy w fali nic nie zabiera
        TD.tarcza = 0;
        TD.rings.push({ k: "tarcza", x: TD.L.base[0], y: TD.L.base[1] - 24, r: 46, t: 0, max: 0.8 });
        tdMsg("Tarcza kryształu!", 1.6);
        tdSfx("tarcza");
        continue;
      }
      TD.lives = Math.max(0, TD.lives - def.lives * (kar("krucha") ? 2 : 1));
      TD.lost += def.lives;
      rapTd("leak", e.t);
      TD.fear = 1.2;
      TD.hurt = 1;
      TD.rings.push({ k: "base", x: TD.L.base[0], y: TD.L.base[1] - 24, r: 40, t: 0, max: 0.5 });
      tdSfx("hurt");
      buzz(40);
      if (TD.lives <= 0) tdEnd(false);
    }
  }
  tdUpdMore(dt);
  TD.enemies = TD.enemies.filter((e) => e.hp > 0);
}
// ---------- włóczka Kota Kłębusia ----------
// w.wel – ile s wieża jest jeszcze oplątana (nie strzela, altana nie wzmacnia); dotknięcie wieży (27) rozplątuje ją od razu
function tdWelCel(e, r) {
  let best = null;
  for (const w of TD.towers) if (!(w.wel > 0) && !TD.welna.some((q) => q.w === w) && Math.hypot(w.x - e.x, w.y - e.y) < r && (!best || w.spent > best.spent)) best = w;
  return best;
}
function tdUpdWelna(dt) {
  for (const q of TD.welna) {
    if ((q.t += dt) < q.max || !TD.towers.includes(q.w)) continue;
    if (!((q.w.wel = q.w.welMax = tdOslona(q.w, q.s)) > 0)) continue; // „Pełna osłona” altany
    tdSfx("wel1");
    if (TD.welN++ < 2) tdMsg("Dotknij oplątanej wieży, aby ją rozplątać!", 3);
  }
  TD.welna = TD.welna.filter((q) => q.t < q.max && TD.towers.includes(q.w));
}
function tdUntie(w) {
  w.wel = 0;
  w.cd = Math.min(w.cd, 0.1);
  TD.rings.push({ k: "wel", x: w.x, y: w.y - 18 * tdTopK(), t: 0, max: 0.6 });
  tdSfx("wel0");
}
// Mgiełka ślimaka, nasionka królowej, kłębki kota i wracające iskierki
function tdUpdMore(dt) {
  tdUpdWelna(dt);
  for (const f of TD.fog) f.t += dt;
  TD.fog = TD.fog.filter((f) => f.t < f.max);
  if (TD.fog.length)
    for (const e of TD.enemies) {
      e.heal = 0;
      if (e.hp <= 0 || e.hp >= e.max || TD_EN[e.t].fog || TD_EN[e.t].boss) continue;
      const f = TD.fog.find((q) => Math.hypot(q.x - e.x, q.y - e.y) < q.r);
      if (f) (e.hp = Math.min(e.max, e.hp + e.max * f.h * dt)), (e.heal = 1);
    }
  for (const s of TD.seeds) if ((s.t += dt) >= s.max) tdFoeChild(s.k, s.route, s.d), tdAlbumMeet(s.k);
  TD.seeds = TD.seeds.filter((s) => s.t < s.max);
  for (const b of TD.back) {
    if (b.tw.hp <= 0) b.t = 99; // druga też pokonana albo doleciała do bazy – ta już nie wróci
    else if ((b.t += dt) >= b.max) {
      const e = tdFoeChild(b.k, b.tw.route, b.tw.d - 14, 1, { tw: b.tw, twB: b.b, kub: b.kub, max: b.mx, hp: Math.round((TD_EN[b.k].twinHp || 0.6) * b.mx) });
      e.kbSum = Math.max(b.kb, b.tw.kbSum || 0); // limit cofania przechodzi na wracającą – inaczej Podmuch cofał siostry w kółko i fala się nie kończyła
      b.tw.tw = e;
      TD.rings.push({ k: "twin", x: e.x, y: e.y - 6, t: 0, max: 0.5 });
      tdSfx("twin");
    }
  }
  TD.back = TD.back.filter((b) => b.t < b.max);
}

// ---------- wieże i pociski ----------
// Strzał wieży – działanie każdej wieży jest w tdSkyFire (24c); zwraca true, gdy wieża zadziałała
function tdFire(w) {
  w.krM = tdKrytTeraz(w); // „Mocny strzał” (24g)
  const ok = tdSkyFire(w);
  if (ok) w.strz = (w.strz || 0) + 1;
  w.krM = 1;
  if (ok && kar("podw") && w.strz % 4 === 0) w.podw = 1;
  if (ok) drzStrzal(w); // „Kryształowy deszcz” (33d)
  return ok;
}
function tdShot(s) {
  s.tgt.pend = (s.tgt.pend || 0) + s.dmg;
  TD.shots.push(s);
}
// Burzowy kryształ: z trafionego stwora piorun skacze na najbliższe (60% obrażeń)
function tdArcHit(s, e) {
  const near = tdNear(e.x, e.y, tdGromHop()).filter((o) => o !== e);
  near.sort((a, b) => Math.hypot(a.x - e.x, a.y - e.y) - Math.hypot(b.x - e.x, b.y - e.y));
  for (const o of near.slice(0, s.arc - 1)) {
    TD.rings.push({ k: "beam", x: e.x, y: e.y, x2: o.x, y2: o.y, t: 0, max: 0.25, c: "grom" });
    tdHit(o, tdStat(s.src, "dmg") * TD_BUR_ARC, false, false, s.src);
  }
}
function tdUpdShots(dt) {
  // Kryształowe strzały lecą za celem; po trafieniu znikają
  for (const s of TD.shots) {
    const e = s.tgt;
    if (!e || e.hp <= 0) {
      s.done = true;
      continue;
    }
    const dx = e.x - s.x,
      dy = e.y - s.y,
      dist = Math.hypot(dx, dy);
    if (dist < 6 + TD_EN[e.t].r * 0.5) {
      s.done = true;
      e.pend = Math.max(0, (e.pend || 0) - s.dmg);
      tdHit(e, s.dmg, !!s.pc, false, s.src);
      if (s.arc) tdArcHit(s, e);
      tdMocRyk(s, e);
      tdFx(e.x, e.y, TDC.crysL, 4);
      continue;
    }
    s.x += (dx / dist) * s.sp * dt;
    s.y += (dy / dist) * s.sp * dt;
  }
  TD.shots = TD.shots.filter((s) => !s.done);
}

// ---------- przebieg gry ----------
function tdSim(dt) {
  for (const w of TD.towers) w.anim = Math.max(0, w.anim - 3 * dt);
  tdAuras();
  oblSpadTick(dt); // spadający obłok myszki (34d)
  zjTick(dt); // zjawisko mapy (35)
  if (TD.mode !== "wave") return;
  if (TD.queue.length && (TD.queueT -= dt) <= 0) {
    const q = TD.queue.shift();
    tdSpawn(q[0], q[2]);
    TD.queueT = TD.queue.length ? TD.queue[0][1] : 0;
  }
  drzTick(dt);
  kartTick(dt); // karty (34b)
  // „Grom z nieba”, „Huragan” (33d)
  buWiatrUpd(dt); // Burzowa przełęcz (32)
  tdUpdEnemies(dt);
  if (TD.mode !== "wave") return;
  for (const w of TD.towers) {
    if (w.stun > 0) {
      w.stun -= dt;
      continue;
    }
    if (w.wel > 0) {
      w.wel -= dt;
      continue;
    }
    if (TD_TOWERS[w.k].aura) continue; // altana nie strzela
    if ((w.cd -= dt) <= 0) w.cd = tdFire(w) ? tdStat(w, "rate") * (w.bC || 1) * tdSenK(tdSen(w.x, w.y)) * zjSenK(w) * (w.podw ? 0.15 : 1) : 0.05;
    w.podw = 0;
  }
  tdUpdShots(dt);
  if (TD.queue.length || TD.enemies.length || TD.seeds.length) return;
  if (TD.wave === TD.L.waves && !TD.inf) return void (qEvt("wave", 1), tdEnd(true));
  if (TD.inf && TD.wave === TD_FAR) return void (qEvt("wave", 1), tdFarWin()); // setna fala (33)
  const { zl, en: enGot } = tdPoFali(); // premia za falę (34)
  TD.mode = "build";
  tdForkTurn();
  TD.shots = [];
  TD.fog = [];
  TD.back = [];
  TD.joy = 1;
  TD.shine = 1; // kryształ w bazie rozbłyska (tdSkyBase, 28d)
  TD.wave === TD.vdW && tdVendCome(); // w tej przerwie podpływa borsuk (56)
  TD.welna = [];
  for (const w of TD.towers) w.stun = w.wel = 0;
  tdGraSave(); // zapis trwającej gry (33e)
  tdMsg(`Fala pokonana! +${zl} monet` + ", " + (enGot ? `+${enGot}◆` : `energia pełna (${TD_EN_MAX}◆)`) + (TD.routeB ? `. Następna: ${TD.L.fork.names[TD.sw]}` : ""), TD.routeB ? 4 : 2.6);
  tdSfx("clear");
}
