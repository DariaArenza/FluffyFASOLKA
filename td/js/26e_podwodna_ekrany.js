// 26e_podwodna_ekrany.js — Little Bean Defense: obrazek mapy na karcie wyboru (tdMini, tdLevelPic; karta – 31c) i ekran końca gry (tdDrawEnd, woła go drawTD w 26c).
// ---------- obrazek mapy ----------
// Znaczek mapy na karcie wyboru: prawdziwy wycinek mapy, narysowany raz do pamięci (TD_MINI).
// Pole thumb: mapa 3/4 – [środek x, środek y, bok] w pikselach mapy; stara mapa 1 – ułamki obrazu tła SKY_BGI (28).
const TD_MINI = {};
function tdMini(L, w, h) {
  const px = Math.min(900, Math.round(w * S * dpr)),
    py = Math.round((px * h) / w),
    key = L.id + "|" + px + "|" + py;
  if (TD_MINI[key]) return TD_MINI[key];
  const sz = L.thumb[2],
    k = Math.max(py / sz, px / L.w),
    c = document.createElement("canvas"),
    sav = { ctx, TD, S, dpr, CALM },
    // wycinek wokół środka thumb, ale nie dalej niż do brzegu mapy
    cx = Math.max(px / k / 2, Math.min(L.w - px / k / 2, L.thumb[0])),
    cy = Math.max(py / k / 2, Math.min(L.h - py / k / 2, L.thumb[1]));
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
// obrazek mapy i w prostokącie x, y, w, h (kartę przycina krKarta, 31c)
function tdLevelPic(i, x, y, w, h) {
  const L = TD_LEVELS[i];
  if (L.sky.top) return void ctx.drawImage(tdMini(L, w, h), x, y, w, h);
  const im = skyBgImg();
  ctx.fillStyle = SKY.sky2;
  ctx.fillRect(x, y, w, h);
  if (!im) return;
  const [cx, cy, sz] = L.thumb,
    H = im.naturalHeight,
    W = im.naturalWidth,
    sh = sz * H,
    sw = Math.min(W, (sh * w) / h);
  ctx.drawImage(im, Math.max(0, Math.min(W - sw, cx * W - sw / 2)), Math.max(0, cy * H - sh / 2), sw, sh, x, y, w, h);
}
// ---------- ekran końca ----------
// Dwa kafelki po wygranej: pokonany boss mapy i wieża, która pokonała najwięcej stworów
function tdEndTiles(x, y, w) {
  const b = TD.res && TD.res.far ? "smo" : TD.L.boss || "boss",
    top = TD.towers.reduce((a, t) => ((t.kills || 0) > (a ? a.kills : 0) ? t : a), null),
    L = [["pokonany boss", TD_EN[b].n, (cx, cy) => tdFoeIcon(b, cx, cy, 0.5)]];
  if (top)
    L.push([
      `najlepsza · pokonała ${top.kills}`,
      TD_TOWERS[top.k].n,
      (cx, cy) => {
        ctx.save();
        ctx.translate(cx, cy + 8);
        ctx.scale(0.62, 0.62);
        tdTower({ k: top.k, x: 0, y: 14, lv: Math.min(2, top.lv), anim: 0, cd: 1, stun: 0 });
        ctx.restore();
      },
    ]);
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
  const w = Math.min(VW - 32, R.win ? 336 : 300),
    h = R.win ? 270 : 232,
    x = (VW - w) / 2,
    y = Math.max(60, (VH - h) / 2 - 20);
  uiWindow(
    x,
    y,
    w,
    h,
    R.far ? "Setna fala pokonana!" : R.win ? (TD.tru ? "Trudny poziom wygrany!" : "Kryształ obroniony!") : R.inf ? (R.cleared < TD_FAR ? "Wyzwanie 100 fal" : "Gra bez końca") : "Kryształ pękł…",
    "",
    null,
    R.win || R.inf ? {} : { head: "#C9668A", deep: "#A84A70", fold: "#7E3252" },
  );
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
        ctx.fillStyle = TD.tru ? "#A83E68" : "#E3A52C"; // za trudny poziom różowe (24i)
        tdStar(sx, sy + 1.5, 18 * (1.5 - 0.5 * p));
        ctx.fillStyle = TD.tru ? "#F0799E" : "#FFD45E";
        tdStar(sx, sy, 17 * (1.5 - 0.5 * p));
      }
    }
    line(
      R.far
        ? R.first
          ? `+${TD_FAR_STARS} gwiazdki! Wydasz je w „Ulepszeniach”`
          : "Nocny Smok znów śpi spokojnie"
        : R.stars === 3
          ? "Bez straty życia!" + (R.nowy ? " Otwarty trudny poziom." : "")
          : R.stars === 2
            ? "Druga gwiazdka! Trzecia jest za brak strat."
            : `Druga gwiazdka: strać najwyżej ${TD_STAR2} żyć.`,
      y + 92,
      TDUI.text,
      TDF(700, 12),
    );
    ly = y + 108;
    if (!R.hats.length) tdEndTiles(x + 12, y + 104, w - 24);
  } else {
    line(
      R.inf ? `Fala ${R.cleared}` + (R.cleared < TD_FAR ? " ze 100" : "") + (R.rec ? " – nowy rekord!" : "") : `${TD.L.name} · fale: ${R.cleared}/${TD.L.waves}`,
      y + 62,
      R.rec ? "#C98518" : TDUI.text,
      TDF(R.inf ? 900 : 700, R.inf ? 17 : 13),
    );
    if (R.inf) line(`${TD.L.name} · rekord: fala ${tdWyn().inf[TD.lv] || 0}`, y + 84, TDUI.text, TDF(700, 12));
  }
  if (R.hats.length) {
    ctx.fillStyle = TDUI.violetD;
    ctx.font = TDF(800, 12);
    ctx.fillText("Nowa czapka: " + R.hats.map((t) => HD[t.id].n).join(", "), VW / 2, ly, w - 20);
  }
  if (!R.win && !R.inf) {
    // rada: co innego po każdej przegranej (wg liczby pokonanych fal)
    const tips = [
        "Rada: Wieża gromu najlepiej radzi sobie ze stadem latawców.",
        "Rada: na Kryształowe ptaki stawiaj wieże ognia. Są na nie podatne, a ogień omija pancerz.",
        "Rada: pokonaj Porywacza najpierw – przyspiesza całą grupę.",
        "Rada: Ducha chmur bij gromem, gdy opadnie jego mgła.",
        "Rada: Chmuraki są odporne na grom, ogień i ziemię. Skrusz je wieżą powietrza.",
        "Rada: na co stwór jest podatny, sprawdzisz w „Co i jak?” → Stwory.",
        "Rada: parasol Parasolnika zużyje się najszybciej od Wieży gromu.",
        "Rada: dwie wieże na tym samym poziomie, które stoją dość blisko, można połączyć.",
        "Rada: dobieraj karty do wież, które już masz.",
        "Rada: obłok myszki rzucaj tam, gdzie stwory idą w tłoku i blisko wież.",
        "Rada: nie wzywaj fali przed czasem, gdy tracisz życia.",
      ],
      tip = tips[TD.wave % tips.length];
    tdDataText(tip, VW / 2, ly - 12, TDF(700, 11), TDUI.text, "center", w - 20);
    // karty z tej gry (34b): widać, co się wybrało
    const K = (TD.karty || []).slice(0, 8);
    K.forEach((id, i) => {
      const cx = VW / 2 + (i - (K.length - 1) / 2) * 32,
        c = KART_ROD[TD_KART[id][0]][1];
      ctx.fillStyle = c;
      circ(cx, ly + 11, 13.5);
      drzIko("k_" + id, cx, ly + 11, 0.8, "#FFFFFF", c);
    });
  }
  const by = y + h - 98,
    nast = krNast(TD.lv),
    next = R.win && nast !== undefined,
    ul = tdDrzMozna(), // są gwiazdki do wydania: „Ulepszenia” to najlepszy następny krok
    gw = (bx, bw) => krGwiazda(bx + bw - 6, by + 48, 8, 1),
    jeszcze = () => tdStart(TD.lv, TD.tru),
    trudny = () => tdStart(TD.lv, 1), // po wygranej zwykłego poziomu (24i)
    fasolka = () => openMenu("start");
  if (R.win) {
    // dwa duże przyciski mówią, dokąd prowadzą; reszta mniejsza pod spodem
    const bw = next ? (w - 32) / 2 : w - 24;
    if (next) tdBtn(x + 12, by, bw, 38, "Następna mapa", () => tdStart(nast), { primary: 1, ico: "play", fs: 13 });
    tdBtn(x + w - 12 - bw, by, bw, 38, R.far ? "Graj bez końca" : "Graj do 100. fali", tdInfGo, { violet: 1, ico: "auto", fs: 13 }); // dalsze fale z tymi samymi wieżami (25b, 33)
    const l = [TD.tru ? ["Jeszcze raz", jeszcze] : ["Trudniej", trudny], ["Mapy", tdToSelect], ...(ul ? [["Ulepszenia", tdDrzOpen]] : []), ["Do Fasolki", fasolka]],
      mw = (w - 24 - 6 * (l.length - 1)) / l.length;
    l.forEach(([s, fn], i) => {
      tdBtn(x + 12 + (mw + 6) * i, by + 46, mw, 34, s, fn, { soft: 1, fs: 11 });
      if (s === "Ulepszenia") gw(x + 12 + (mw + 6) * i, mw);
    });
    return;
  }
  const bw = (w - 32) / 2;
  tdBtn(x + 12, by, bw, 38, "Jeszcze raz", jeszcze, { violet: 1, ico: "again", fs: 12 });
  tdBtn(x + 20 + bw, by, bw, 38, "Mapy", tdToSelect, { soft: 1, ico: "map", fs: 12 });
  if (ul) (tdBtn(x + 12, by + 46, bw, 36, "Ulepszenia", tdDrzOpen, { soft: 1, ico: "star", fs: 13 }), gw(x + 12, bw));
  tdBtn(ul ? x + 20 + bw : x + 12, by + 46, ul ? bw : w - 24, 36, ul ? "Do Fasolki" : "Wróć do Fasolki", fasolka, { soft: 1, ico: "home", fs: 13 });
}
