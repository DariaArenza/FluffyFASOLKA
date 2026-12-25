// 29e_niebo_album.js — Little Bean Defense: okienka „Nowy stwór!” i „Nowe na drodze!” (zatrzymują grę) oraz lista stworów w Poradniku (tdAlbumAll, woła 28i):
// poznane w kolorze, reszta jako cienie. Zapis: lbd_album = {rodzaj: 1}.
// TD_ALBUM: open – "" / "foe" / "droga", foe – pokazywany stwór, q – kolejka (rodzaj stwora albo "droga" – nowe odcinki trasy, 29h).
const TD_ALBUM = { open: "", foe: "", q: [], seen: {} };
try {
  const s = JSON.parse(localStorage.getItem("lbd_album") || "null");
  if (s) TD_ALBUM.seen = s;
  else {
    // kto już grał przed albumem, zna stwory z fal, które przeszedł
    const b = Math.max(...TDS.best);
    for (const [k, w] of [
      ["lat", 1],
      ["chm", 3],
      ["kpt", 5],
      ["por", 8],
      ["boss", 10],
      ["duch", 11],
    ])
      if (b >= w) TD_ALBUM.seen[k] = 1;
  }
} catch (err) {}
// Stwory bez mocy: zamiast okienka krótki komunikat, żeby pierwsza gra nie stawała co chwilę
const TD_PROSTE = { lat: "szybki, ale słaby. Bij go gromem albo ziemią", chm: "powolny, ale wytrzymały. Bij go wieżami powietrza" };
function tdAlbumMeet(t) {
  const A = TD_ALBUM;
  if (A.seen[t]) return;
  A.seen[t] = 1;
  if (TD_TIPS) TD_PROSTE[t] ? tdMsg(`Nowy stwór: ${TD_EN[t].n} – ${TD_PROSTE[t]}`, 4) : A.q.push(t);
  try {
    localStorage.setItem("lbd_album", JSON.stringify(A.seen));
  } catch (err) {}
}
// Woła updateTD: otwiera kartę nowego stwora, gdy nic innego nie jest na ekranie (boss najpierw robi swoje wejście)
function tdAlbumTick() {
  const A = TD_ALBUM;
  tdDrogaPo(); // 29h
  if (A.open || !A.q.length || TD.bossIn || TD.menu || TD.merge) return;
  A.foe = A.q.shift();
  A.open = A.foe === "droga" ? "droga" : "foe";
  tdSfx("crys");
}
function tdAlbumClose() {
  if (TD_ALBUM.open === "droga") tdDrogaOk(); // odcinki poznane (29h)
  TD_ALBUM.open = "";
  tdSfx("tap");
}
// „Nie pokazuj więcej” na karcie nowego stwora = wyłączenie podpowiedzi (z powrotem: Menu)
function tdAlbumMute() {
  tdAlbumClose();
  if (TD_TIPS) tdTipsSet();
  tdMsg("Podpowiedzi wyłączone. Włączysz je w Ustawieniach", 3);
}
// „Co robić” na zielonej ramce; zwraca wysokość
function tdRada(s, x, y, w) {
  ctx.font = TDF(700, 11.5);
  const L = tdWrap("Co robić: " + s, w - 16),
    h = 10 + 14 * L.length;
  ctx.fillStyle = "#E3F5E1";
  rr(x, y, w, h, 9);
  ctx.fill();
  L.forEach((l, i) => tdDataText(l, x + 8, y + 15.5 + 14 * i, TDF(700, 11.5), "#1F7650"));
  return h;
}
// Stwór jako obrazek w punkcie x, y; s – skala
function tdFoeIcon(t, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  tdEnemy({ t, x: 0, y: 0, off: 0, dir: 1, ph: 0, k: "", hp: 1, max: 1, slow: 0, hit: 0, icon: 1 });
  ctx.restore();
}
// Sam cień stwora (album, wejście bossa): obrazek w pamięci, 80×80 jednostek, środek stwora w punkcie (40, 46)
const TD_SIL = {};
function tdSil(t, col) {
  const key = t + col;
  if (TD_SIL[key]) return TD_SIL[key];
  const c = document.createElement("canvas"),
    sav = { ctx, CALM };
  c.width = c.height = 480;
  try {
    ctx = c.getContext("2d");
    CALM = 1;
    t === "smo" ? ctx.setTransform(4.3, 0, 0, 4.3, 262, 300) : ctx.setTransform(6, 0, 0, 6, 240, 276);
    SKY_EN[t]({ t, ph: 0, icon: 1, k: "" }, 0);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = "source-in";
    ctx.fillStyle = col;
    ctx.fillRect(0, 0, 480, 480);
  } finally {
    ({ ctx, CALM } = sav);
  }
  return (TD_SIL[key] = c);
}
function tdAlbumDraw() {
  const A = TD_ALBUM;
  if (!A.open) return;
  TDui = []; // pod okienkiem nic nie reaguje
  ctx.fillStyle = "rgba(46,42,85,.45)";
  ctx.fillRect(0, 0, VW, VH);
  (A.open === "droga" ? tdDrogaNowe : tdAlbumFoe)(A);
}
// Strony (A.pg): zwykłe stwory, mroczne i nowe z fal 21–100 (33), a na końcu tabela wrażliwości na żywioły (zyTabelaStw, 28za)
const TD_ALB_PG = [
  ["Fale 1–20", (t) => !tdFarFoe(t)],
  ["Mroczne", (t) => !!TD_EN[t].base],
  ["Nowe z późnych fal", (t) => tdFarFoe(t) && !TD_EN[t].base],
];
const TD_ALB_ZYW = 3;
function tdAlbumAll(x, y, w, bot) {
  const A = TD_ALBUM,
    zyw = A.pg === TD_ALB_ZYW,
    all = TD_EORD.filter(TD_ALB_PG[zyw ? 0 : A.pg || 0][1]),
    n = all.length,
    cols = Math.min(7, n),
    cw = Math.min(100, w / cols),
    top = y + 28,
    ch = Math.min(130, (bot - top) / Math.ceil(n / cols));
  let bx = x;
  [...TD_ALB_PG, ["Na co wrażliwe"]].forEach(([s], i) => {
    const bw = [80, 72, 132, 112][i];
    tdBtn(bx, y - 3, bw, 23, s, () => ((A.pg = i), tdSfx("tap")), { violet: (A.pg || 0) === i, soft: 1, fs: 11 });
    bx += bw + 6;
  });
  if (zyw) {
    zyTabelaStw(x, y + 26, w);
    return void tdRulesHint("Każdy stwór ma stały żywioł, mroczny taki sam jak zwykły. Dotknij stwora, aby poznać szczegóły.", x, bot - 20, w);
  }
  tdDataText(`Poznane: ${TD_EORD.filter((t) => A.seen[t]).length}/${TD_EORD.length}`, x + w, y + 12, TDF(700, 11.5), TDUI.sub, "right", w - (bx - x) - 6);
  all.forEach((t, i) => {
    const row = Math.floor(i / cols),
      inRow = Math.min(cols, n - row * cols), // ostatni, niepełny rząd stoi na środku
      cx = x + w / 2 + ((i % cols) - (inRow - 1) / 2) * cw,
      cy = top + ch * row,
      b = TD_EN[t].boss,
      ok = A.seen[t];
    ctx.fillStyle = ok ? (b ? "#FFE9C7" : "#EFE8FA") : "#EDEAF3";
    rr(cx - cw / 2 + 2.5, cy, cw - 5, ch - 7, 13);
    ctx.fill();
    const my = cy + (ch - 7 - ZY_DOM - 24) / 2 + 3;
    if (ok) tdFoeIcon(t, cx, my + ({ kro: 7, par: 3, bal: 3, smo: 12 }[tdRodz(t)] || 0), t === "smo" ? 0.68 : tdRodz(t) === "kro" ? 0.62 : b ? 0.74 : tdRodz(t) === "par" ? 1.25 : 1.4);
    else {
      const k = b ? 64 : 120;
      ctx.drawImage(tdSil(t, "#C9C1DB"), cx - k / 2, my - k * 0.575 + ({ kro: 7, smo: 12 }[tdRodz(t)] || 0), k, k);
    }
    ctx.fillStyle = ok ? TDUI.title : TDUI.sub;
    ctx.font = TDF(800, 10.5);
    ctx.textAlign = "center";
    const L = tdWrap(ok ? TD_EN[t].n : "?", cw - 10);
    L.forEach((l, j) => ctx.fillText(l, cx, cy + ch - ZY_DOM - 17 - 11 * (L.length - 1 - j), cw - 8));
    if (ok) zyDomena(t, cx - cw / 2 + 6, cy + ch - ZY_DOM - 11, cw - 12);
    if (ok) TDui.push({ x: cx - cw / 2, y: cy, w: cw, h: ch - 6, fn: () => tdRulesCard(t) });
  });
}
function tdAlbumFoe(A) {
  const t = A.foe,
    d = TD_EN[t],
    w = 392,
    h = 244,
    x = (VW - w) / 2,
    y = (VH - h) / 2 + 4,
    tx = x + 150,
    tw = w - 168;
  TDui.push({ x: 0, y: 0, w: VW, h: VH, fn: null }, { x, y, w, h, fn: null });
  uiWindow(x, y, w, h, d.boss ? "Nowy boss!" : d.base ? "Mroczny stwór!" : "Nowy stwór!", "");
  // obrazek na jasnym kółku
  ctx.fillStyle = d.boss ? "#FFE9C7" : "#E4DAF7";
  circ(x + 80, y + 98, 54);
  ctx.fillStyle = "rgba(255,255,255,.6)";
  circ(x + 74, y + 90, 40);
  tdFoeIcon(t, x + 80, y + 100 + ({ kro: 10, par: 8, smo: 16 }[tdRodz(t)] || 3), t === "smo" ? 1.15 : d.boss ? 1.45 : tdFarFoe(t) && !d.base ? 2.4 : 3);
  zyWrazlTxt(t, x + 16, y + 170, 132); // pod obrazkiem
  ctx.textAlign = "left";
  ctx.fillStyle = TDUI.title;
  ctx.font = TDF(900, 18);
  ctx.fillText(d.n, tx, y + 56, tw);
  ctx.fillStyle = TDUI.accD;
  ctx.font = TDF(800, 11);
  ctx.fillText(`zabiera ${d.lives} ❤ · daje ${d.gold} monet`, tx, y + 73, tw);
  ctx.fillStyle = TDUI.text;
  ctx.font = TDF(600, 12);
  const L = tdWrap(TD_FOE_TXT[t], tw);
  L.forEach((l, i) => ctx.fillText(l, tx, y + 93 + 15 * i));
  tdRada(TD_FOE_RADA[t], tx, y + 98 + 15 * L.length, tw);
  tdBtn(x + 18, y + h - 46, 164, 34, "Nie pokazuj więcej", tdAlbumMute, { soft: 1, fs: 13 });
  tdBtn(x + w - 182, y + h - 46, 164, 34, "Rozumiem", tdAlbumClose, { primary: 1, fs: 14 });
}
