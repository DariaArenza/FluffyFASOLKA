// 26h_niebo_wejscie_mapy.js — Little Bean Defense: wejście na mapę. Przygotowanie rysunków, póki otwarta jest karta mapy w krainie (przygTick),
// i przejazd kamery od bramy do bazy na początku gry (przejStart, przejTick, przejStop).

// ---------- rysunki przygotowane wcześniej ----------
// Nieruchoma część mapy i chmury dookoła rysują się 0,3–0,9 s; bez tego gra zacinałaby się po dotknięciu „Graj”. Tu powstają, gdy karta mapy
// już się pokazała. Najdłuższa praca (pole przyg w sky mapy: góry Burzowej przełęczy) idzie po parę milisekund na klatkę, gdy gracz ogląda krainę.
// Woła loop (99_start).
const PRZYG = { lv: -1, krok: 0, cv: document.createElement("canvas") };
function przygTick() {
  if (TD.L) return void (PRZYG.lv = -1);
  if (KR.karta < 0) {
    PRZYG.lv = -1;
    const L = TD_LEVELS.find((q, i) => q.sky && q.sky.przyg && tdLvOpen(i));
    return void (L && L.sky.przyg(5));
  }
  const lv = krKartaLv(),
    L = TD_LEVELS[lv];
  if (!L || !tdLvOpen(lv) || !L.sky || !L.sky.top) return;
  if (PRZYG.lv !== lv) return void Object.assign(PRZYG, { lv, krok: -3 }); // najpierw niech karta się pokaże
  if (PRZYG.krok > 1) return;
  const i = PRZYG.krok++;
  if (i >= 0) przygMapa(lv, i ? krRamkaMapy : () => (tdStaticRys(), ctx.drawImage(TDST.cv, 0, 0, 1, 1)));
}
// Wykonuje f tak, jakby mapa lv była otwarta, a potem przywraca ekran krainy
function przygMapa(lv, f) {
  const L = TD_LEVELS[lv],
    sav = [TD, TD_W, TD_H, TS, TP, ctx],
    gra = tdGra(lv, KR.tru);
  TD_W = L.w || 360;
  TD_H = L.h || 640;
  tdPal(lv);
  skyPal(L);
  TD = { mode: "build", lv, L, towers: [], enemies: [], chm: gra && gra.chm !== undefined ? gra.chm : L.chmura ? 1 : 0, routeA: tdBuildRoute(L.A), routeB: tdBuildRoute(L.B), sw: 0 };
  TD.forkD = TD.routeB ? tdForkDist(TD.routeA, TD.routeB) : 0;
  for (const r of [TD.routeA, TD.routeB]) if (r) r.kubD = tdKubD(L, r);
  ctx = PRZYG.cv.getContext("2d"); // rysunek na ekran nie trafia; małe płótno wymusza dokończenie rysowania w pamięci
  try {
    f();
    ctx.getImageData(0, 0, 1, 1);
  } finally {
    [TD, TD_W, TD_H, TS, TP, ctx] = sav;
    skyPal(null);
    DM_SPR.clear(); // obrazki ozdób mają barwy tej mapy
  }
}

// ---------- przejazd kamery ----------
// Na starcie nowej gry widok jedzie wzdłuż mapy od bramy do bazy i wraca: gracz widzi, czego broni. Raz na mapę, póki gra jest otwarta.
// Każde dotknięcie, klawisz albo okienko go przerywa; przy CALM i gdy baza jest od razu widoczna, nie ma go wcale.
const PRZEJ_T = [0.7, 1.5, 0.9, 1.1], // postój przy bramie, jazda, postój przy bazie, powrót
  PRZEJ_BYL = new Set();
let PRZEJ = null; // { t, a, b } – czas i dwa położenia kamery
function przejStart() {
  PRZEJ = null;
  const L = TD.L,
    [bx, by] = L.base;
  if (CALM || PRZEJ_BYL.has(TD.lv)) return;
  const a = [TDcam.x, TDcam.y];
  if (bx > a[0] + 60 && bx < a[0] + VW - 60 && by > a[1] + 70 && by < a[1] + VH - 60) return;
  tdCamTo(bx, by);
  const b = [TDcam.x, TDcam.y];
  [TDcam.x, TDcam.y] = a;
  if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 60) return;
  PRZEJ_BYL.add(TD.lv);
  PRZEJ = { t: 0, a, b };
}
function przejStop() {
  PRZEJ = null;
}
function przejTick(dt) {
  if (!PRZEJ) return;
  if (TD.menu || TD.mode !== "build") return przejStop();
  const { a, b } = PRZEJ,
    [p, q, r, s] = PRZEJ_T,
    t = (PRZEJ.t += dt),
    u = t < p + q ? (t - p) / q : 1 - (t - p - q - r) / s,
    v = Math.max(0, Math.min(1, u)),
    e = v * v * (3 - 2 * v);
  TDcam.x = a[0] + (b[0] - a[0]) * e;
  TDcam.y = a[1] + (b[1] - a[1]) * e;
  if (t >= p + q + r + s) przejStop();
}
