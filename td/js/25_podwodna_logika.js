// 25_podwodna_logika.js — Little Bean Defense, logika gry: stan (TD), trasy, start mapy i fali, wieże i pociski, przebieg klatki (tdSim).
// Stwory – 25c, działania gracza (budowa, sprzedaż, koniec gry) – 25b.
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
// tru = 1: trudny poziom (24i), tylko na wygranej mapie
function tdStart(levelIndex, tru) {
  const L = TD_LEVELS[levelIndex];
  TD_W = L.w || 360;
  TD_H = L.h || 640;
  if (TDST.lv !== levelIndex) TDST.k = ""; // nowa mapa – przerysuj warstwę stałą (przygotowana przy karcie mapy zostaje, 26h)
  tdPal(levelIndex);
  skyPal(L); // barwy mapy (28)
  TD = {
    mode: "build",
    lv: levelIndex,
    tru: tru && tdTruOtw(levelIndex) ? 1 : 0,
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
    shine: 0, // rozbłysk kryształu po przetrwanej fali (28n)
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
  // nowe odcinki drogi: okienko z opisem (29h); w pierwszej grze dopiero po falach, żeby zacząć od wieży, a nie od czytania
  if (seenTip) tdDrogaMeet(L);
  else ((TD_ALBUM.q = []), (TD.drogaPo = 1));
  tdCamTo(L.gate[0], L.gate[1]); // widok zaczyna się przy wejściu wrogów
  przejStart(); // i jedzie pokazać bazę (26h)
  tdSfx("start");
  rapTd("start");
  tdMsg(seenTip ? L.name + " – postaw wieże i zacznij falę!" : "Dotknij kamiennego kręgu, aby postawić wieżę", seenTip ? 4 : 60);
  TD.msg.dol = 1; // na dole ekranu, żeby nie leżał na kręgach (26g)
  TD.msg.wieza = 1; // znika po postawieniu wieży (tdBuild, 25b)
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
function tdStartWave() {
  if (TD.mode !== "build" || kartCzeka()) return; // najpierw wybór karty (34b)
  tdGraSave(); // wyjście w środku fali wraca do tej przerwy (33e)
  TD.wave += 1;
  TD.autoT = undefined;
  TD.queue = tdScisk(tdWave(TD.L, TD.wave - 1), TD.wave); // krótsza, gęstsza fala (34)
  kartFala();
  kupStart(); // 38
  uczStart(); // 36
  prStart(); // 37
  ognStart(); // 24k
  klebPelno(); // 24m
  TD.queueT = TD.queue.length ? TD.queue[0][1] : 0;
  TD.mode = "wave";
  TD.menu = null;
  TD.falT = 0; // ile trwa fala
  TD.tarcza = tdDrz("mysz3") ? 1 : 0;
  TD.gateFx = 1;
  for (const w of TD.towers) w.fresh = w.freshEn = 0;
  tdFx(TD.L.gate[0], TD.L.gate[1] - 16, "#BDEFFF", 14, true);
  const tip = oblRada(); // o obłoku myszki, do pierwszego uderzenia (34d)
  const th = TD.queue.theme;
  tdMsg(
    tip
      ? oblGotowa()
        ? "Obłok gotowy! Dotknij „Obłok” i wskaż, gdzie ma spaść"
        : "Pokonane stwory ładują Twój obłok (prawy dolny róg)"
      : TD.wave === TD.L.waves
        ? "Ostatnia fala!"
        : th
          ? `Fala ${TD.wave}: ${th}`
          : "Fala " + TD.wave,
    tip ? 3.5 : th ? 2.4 : 1.6,
  );
  tdSfx("wave");
}
// ---------- wieże i pociski ----------
// Strzał wieży – działanie każdej wieży jest w tdSkyFire (24c); zwraca true, gdy wieża zadziałała
function tdFire(w) {
  w.krM = tdKrytTeraz(w) * ((w.strz || 0) % 5 === 4 && drzW(w, "prd3") ? 2 : 1); // „Mocny strzał” (24g), „Podwójny ładunek” (33d)
  const ok = tdSkyFire(w);
  if (ok) ((w.strz = (w.strz || 0) + 1), sloLad(w)); // strzał ładuje słoiki obok (24p)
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
    if (TD_LOT[s.k]) {
      s.done = TD_LOT[s.k](s, dt); // lampion, bańka, bomba, śnieżka, woreczek (24k–24o)
      continue;
    }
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
      if (s.k === "zar") pieTraf(e, s.src); // Piecyk podpala (24j)
      tdFx(e.x, e.y, s.k === "zar" ? "#FF9A4D" : TDC.crysL, 4);
      continue;
    }
    s.x += (dx / dist) * s.sp * dt;
    s.y += (dy / dist) * s.sp * dt;
  }
  TD.shots = TD.shots.filter((s) => !s.done);
}

// ---------- przebieg gry ----------
function tdSim(dt) {
  RCH_T += dt; // zegar ruchu wież (28zn)
  for (const w of TD.towers) w.anim = Math.max(0, w.anim - 3 * dt);
  tdAuras();
  oblSpadTick(dt); // spadający obłok myszki (34d)
  smokTick(dt); // smoczki (24k)
  wodaTick(dt); // fale Muszli, bańki, schnięcie (24l)
  ziemiaTick(dt); // kłębki Różanej, trucizna (24m)
  lodTick(dt); // plamy lodów, śnieg na stworach (24n)
  powTick(dt); // sterowce (24o)
  gromTick(dt); // ładowanie słoików (24p)
  wiryTick(dt); // wiry piasku (24q)
  laczTick(dt); // śnieżki, balony, karuzele (24r)
  zjTick(dt); // zjawisko mapy (35)
  if (TD.mode !== "wave") return;
  if (TD.queue.length && (TD.queueT -= dt) <= 0) {
    const q = TD.queue.shift();
    tdSpawn(q[0], q[2]);
    TD.queueT = TD.queue.length ? TD.queue[0][1] : 0;
  }
  drzTick(dt);
  kartTick(dt); // karty (34b)
  zyTick(dt); // ogień i kruszenie (24j)
  kupBocian(dt); // bocian kupca (38)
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
  if (TD.queue.length || TD.enemies.length || TD.seeds.length || TD.bocL) return;
  if (TD.wave === TD.L.waves && !TD.inf) return void (qEvt("wave", 1), tdEnd(true));
  if (TD.inf && TD.wave === TD_FAR) return void (qEvt("wave", 1), tdFarWin()); // setna fala (33)
  const { zl, en: enGot } = tdPoFali(); // premia za falę (34)
  TD.mode = "build";
  tdForkTurn();
  TD.shots = [];
  TD.fog = [];
  TD.back = [];
  TD.joy = 1;
  TD.shine = 1; // kryształ w bazie rozbłyska (tdSkyBase, 28n)
  TD.welna = [];
  for (const w of TD.towers) w.stun = w.wel = 0;
  tdGraSave(); // zapis trwającej gry (33e)
  tdMsg(`Fala pokonana! +${zl} monet` + ", " + (enGot ? `+${enGot}◆` : `diamenty pełne (${TD_EN_MAX}◆)`) + (TD.routeB ? `. Następna: ${TD.L.fork.names[TD.sw]}` : ""), TD.routeB ? 4 : 2.6);
  tdSfx("clear");
}
