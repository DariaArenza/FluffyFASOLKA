// 26e_podwodna_ekrany.js — Little Bean Defense: ekran wyboru mapy (tdLevelPic, tdDrawSelect) i ekran końca gry (tdDrawEnd). Woła je drawTD (26c).
// ---------- ekran wyboru mapy ----------
// Znaczek mapy na karcie wyboru: prawdziwy wycinek mapy, narysowany raz do pamięci (TD_MINI).
// Pole thumb: mapa 3/4 – [środek x, środek y, bok] w pikselach mapy; stara mapa 1 – ułamki obrazu tła SKY_BGI (28).
const TD_MINI = {};
function tdMini(L, w, h) {
  const px = Math.min(900, Math.round(w * S * dpr)), py = Math.round((px * h) / w), key = L.id + "|" + px + "|" + py;
  if (TD_MINI[key]) return TD_MINI[key];
  const sz = L.thumb[2], k = Math.max(py / sz, px / L.w), c = document.createElement("canvas"), sav = { ctx, TD, S, dpr, CALM },
    // wycinek wokół środka thumb, ale nie dalej niż do brzegu mapy
    cx = Math.max(px / k / 2, Math.min(L.w - px / k / 2, L.thumb[0])), cy = Math.max(py / k / 2, Math.min(L.h - py / k / 2, L.thumb[1]));
  c.width = px;
  c.height = py;
  // na chwilę udajemy, że ta mapa jest otwarta, żeby narysowały ją zwykłe funkcje mapy
  try {
    ctx = c.getContext("2d");
    S = k;
    dpr = 1;
    CALM = 1;
    TD = { mode: "select", L, routeA: tdBuildRoute(L.A), routeB: tdBuildRoute(L.B), towers: [], enemies: [] };
    skyPal(L);
    ctx.fillStyle = SKY.sky2;
    ctx.fillRect(0, 0, px, py);
    ctx.setTransform(k, 0, 0, k, px / 2 - cx * k, py / 2 - cy * k);
    tdSkyStatic();
    skyTopDyn();
  } finally {
    ({ ctx, TD, S, dpr, CALM } = sav);
    skyPal(TD.L);
    DM_SPR.clear();
  }
  return (TD_MINI[key] = c);
}
// obrazek mapy i w prostokącie x, y, w, h (kartę przycina stCard / stCardV)
function tdLevelPic(i, x, y, w, h) {
  const L = TD_LEVELS[i];
  if (L.sky.top) return void ctx.drawImage(tdMini(L, w, h), x, y, w, h);
  const im = skyBgImg();
  ctx.fillStyle = SKY.sky2;
  ctx.fillRect(x, y, w, h);
  if (!im) return;
  const [cx, cy, sz] = L.thumb, H = im.naturalHeight, W = im.naturalWidth, sh = sz * H, sw = Math.min(W, (sh * w) / h);
  ctx.drawImage(im, Math.max(0, Math.min(W - sw, cx * W - sw / 2)), Math.max(0, cy * H - sh / 2), sw, sh, x, y, w, h);
}
function tdDrawSelect() {
  // wygląd kart wspólny z Krainą kawy: 02_karty.js: w poziomie stCardV (duży obrazek u góry), w pionie stCard
  const n = TD_LEVELS.length,
    done = TD_LEVELS.filter((_, i) => TDS.won[i]).length,
    nextI = TD_LEVELS.findIndex((_, i) => tdLvOpen(i) && !TDS.won[i]);
  stHeader("Podniebne Królestwo", `wygrane mapy ${done}/${n} · gwiazdki ${TDS.stars.reduce((a, b) => a + b, 0)}/${3 * n}`, ST_TD, TDF);
  tdBtn(8, 9, 98, 34, "Fasolka", () => openMenu("start"), { ico: "back", fs: 14 }); // wyjście do menu Fasolki
  tdBtn(8, 50, 98, 32, "Album", tdAlbumOpen, { ico: "book", fs: 13, soft: 1 }); // album stworów (29e)
  ctx.fillStyle = TDUI.sub;
  ctx.font = TDF(600, 10);
  ctx.textAlign = "center";
  ctx.fillText("beta · " + GAME_VERSION, VW / 2, VH - 8); // numer do zgłoszeń od testerów
  const Ly = stLayout(n);
  TD_LEVELS.forEach((L, i) => {
    const [x, y] = Ly.pos(i),
      open = tdLvOpen(i);
    (Ly.v ? stCardV : stCard)({
      x, y, w: Ly.w, h: Ly.h, i, th: ST_TD, F: TDF,
      name: L.name, sub: L.sub, diff: L.cardDiff || L.diff, best: TDS.best[i] || 0, total: L.waves,
      lock: !open, won: !!TDS.won[i], perf: !!TDS.perf[i], next: i === nextI, stars: TDS.stars[i] || 0, inf: TDS.inf[i] || 0,
      cheese: 0, // ser Fasolki – nie w tej grze
      hats: [], // czapki Fasolki – nie w tej grze
      lockTxt: L.req !== undefined ? `Wygraj mapę ${TD_LEVELS[L.req].name}` : "Wygraj poprzednią mapę",
      pic: (px, py, pw, ph) => tdLevelPic(i, px, py, pw, ph),
      emblem: (ex, ey, er) => tdLevelPic(i, ex - er, ey - er, 2 * er, 2 * er),
    });
    if (open)
      TDui.push({
        x,
        y,
        w: Ly.w,
        h: Ly.h,
        fn: () => {
          tdStart(i);
          tdSfx("build");
        },
      });
  });
}
// ---------- ekran końca ----------
// Dwa kafelki po wygranej: pokonany boss mapy i wieża, która pokonała najwięcej stworów
function tdEndTiles(x, y, w) {
  const b = TD.L.boss || "boss",
    top = TD.towers.reduce((a, t) => ((t.kills || 0) > (a ? a.kills : 0) ? t : a), null),
    L = [["pokonany boss", TD_EN[b].n, (cx, cy) => tdFoeIcon(b, cx, cy, 0.5)]];
  if (top) L.push([`najlepsza · pokonała ${top.kills}`, TD_TOWERS[top.k].n, (cx, cy) => {
    ctx.save();
    ctx.translate(cx, cy + 8);
    ctx.scale(0.62, 0.62);
    tdTower({ k: top.k, x: 0, y: 14, lv: Math.min(2, top.lv), anim: 0, cd: 1, stun: 0 });
    ctx.restore();
  }]);
  const bw = (w - 8 * (L.length - 1)) / L.length;
  L.forEach(([a, n, ico], i) => {
    const bx = x + i * (bw + 8);
    ctx.fillStyle = i ? "#EFE8FA" : "#FFE9C7";
    rr(bx, y, bw, 54, 13);
    ctx.fill();
    ico(bx + 25, y + 27);
    // nazwa w jednej albo dwóch liniach
    ctx.font = TDF(800, 11);
    const l = tdWrap(n, bw - 56).slice(0, 2);
    ctx.textAlign = "left";
    ctx.fillStyle = TDUI.title;
    l.forEach((s, j) => ctx.fillText(s, bx + 50, y + (l.length > 1 ? 18 : 25) + 12 * j, bw - 54));
    ctx.fillStyle = TDUI.sub;
    ctx.fillText(tdFitLine(a, bw - 56, 9.5, 7.5, 700), bx + 50, y + (l.length > 1 ? 44 : 38));
  });
  ctx.textAlign = "center";
}
function tdDrawEnd() {
  const R = TD.res;
  if (!R) return;
  ctx.fillStyle = `rgba(30,36,96,${0.4 * Math.min(1, R.t / 0.6)})`;
  ctx.fillRect(0, 0, VW, VH);
  if (R.t < 0.6) return;
  const w = Math.min(VW - 32, 300),
    h = R.win ? 270 : 232,
    x = (VW - w) / 2,
    y = Math.max(60, (VH - h) / 2 - 20);
  uiWindow(x, y, w, h, R.win ? "Kryształ obroniony!" : R.inf ? "Gra bez końca" : "Kryształ pękł…", "", null, R.win || R.inf ? {} : { head: "#C9668A", deep: "#A84A70", fold: "#7E3252" });
  ctx.textAlign = "center";
  let ly = y + 100;
  const line = (s, yy, c, f) => ((ctx.fillStyle = c), (ctx.font = f), (ctx.textAlign = "center"), ctx.fillText(s, VW / 2, yy, w - 24));
  if (R.win) {
    // gwiazdki wskakują po kolei
    for (let i = 0; i < 3; i++) {
      const on = i < R.stars,
        p = CALM ? 1 : Math.max(0, Math.min(1, (R.t - 0.8 - 0.3 * i) / 0.25)),
        sx = VW / 2 + 42 * (i - 1),
        sy = y + 58 - (i === 1 ? 5 : 0);
      ctx.fillStyle = "#E2DCF2";
      tdStar(sx, sy, 18);
      if (on && p) {
        ctx.fillStyle = "#E3A52C";
        tdStar(sx, sy + 1.5, 18 * (1.5 - 0.5 * p));
        ctx.fillStyle = "#FFD45E";
        tdStar(sx, sy, 17 * (1.5 - 0.5 * p));
      }
    }
    line(R.stars === 3 ? "Bez straty życia!" : R.stars === 2 ? "Druga gwiazdka! Trzecia jest za brak strat." : `Druga gwiazdka: strać najwyżej ${TD_STAR2} żyć.`, y + 92, TDUI.text, TDF(700, 12));
    ly = y + 108;
    if (!R.hats.length) tdEndTiles(x + 12, y + 104, w - 24);
  } else {
    line(R.inf ? `Fala ${R.cleared}` + (R.rec ? " – nowy rekord!" : "") : `${TD.L.name} · fale: ${R.cleared}/${TD.L.waves}`, y + 62, R.rec ? "#C98518" : TDUI.text, TDF(R.inf ? 900 : 700, R.inf ? 17 : 13));
    if (R.inf) line(`${TD.L.name} · rekord: fala ${TDS.inf[TD.lv] || 0}`, y + 84, TDUI.text, TDF(700, 12));
  }
  if (R.hats.length) {
    ctx.fillStyle = TDUI.violetD;
    ctx.font = TDF(800, 12);
    ctx.fillText("Nowa czapka: " + R.hats.map((t) => HD[t.id].n).join(", "), VW / 2, ly, w - 20);
  }
  if (!R.win && !R.inf) {
    // rada: co innego po każdej przegranej (wg liczby pokonanych fal)
    const tips = [
      "Rada: wieża gromu najlepiej radzi sobie ze stadem latawców.",
      "Rada: Kryształowa na 4. poziomie przebija pancerz ptaków i wieloryba.",
      "Rada: pokonaj Porywacza najpierw – przyspiesza całą grupę.",
      "Rada: Ducha chmur bij, gdy opadnie jego mgła.",
      "Rada: parasol Parasolnika zużyje się najszybciej od wieży gromu.",
      "Rada: dwie sąsiednie wieże na tym samym poziomie można połączyć.",
    ],
      tip = tips[TD.wave % tips.length];
    ctx.fillStyle = TDUI.text;
    ctx.font = TDF(700, 11);
    ctx.fillText(tip, VW / 2, ly + 4, w - 20);
  }
  const by = y + h - 98,
    next = R.win && TD.lv + 1 < TD_LEVELS.length,
    n = next ? 3 : 2,
    bw = (w - 24 - 8 * (n - 1)) / n;
  let bx = x + 12;
  tdBtn(bx, by, bw, 38, "Jeszcze raz", () => tdStart(TD.lv), { violet: 1, ico: next ? "" : "again", fs: 12 });
  bx += bw + 8;
  tdBtn(bx, by, bw, 38, "Mapy", tdToSelect, { soft: 1, ico: "map", fs: 12 });
  bx += bw + 8;
  if (next) tdBtn(bx, by, bw, 38, "Dalej", () => tdStart(TD.lv + 1), { primary: 1, ico: "play", fs: 12 });
  // powrót do menu Fasolki
  const half = R.win ? (w - 32) / 2 : w - 24;
  if (R.win) tdBtn(x + 12, by + 46, half, 36, "Bez końca", tdInfGo, { violet: 1, ico: "auto", fs: 13 }); // dalsze fale z tymi samymi wieżami (25b)
  tdBtn(x + w - 12 - half, by + 46, half, 36, R.win ? "Do Fasolki" : "Wróć do Fasolki", () => openMenu("start"), { soft: 1, ico: "home", fs: 13 });
}
