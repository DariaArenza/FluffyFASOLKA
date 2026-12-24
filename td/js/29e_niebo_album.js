// 29e_niebo_album.js — Little Bean Defense: album stworów (24.12.2026). Pierwsze spotkanie stwora otwiera okienko z jego kartą i zatrzymuje grę,
// a cały album (poznane stwory w kolorze, reszta jako cienie) otwiera się z Menu (29d) i z ekranu map (26e).
// Zapis: lbd_album = {rodzaj: 1}. TD_ALBUM: open – "" / "all" / "foe", foe – pokazywany stwór, back – karta otwarta z albumu, q – kolejka nowych.
const TD_ALBUM = { open: "", foe: "", back: false, q: [], seen: {} };
try {
  const s = JSON.parse(localStorage.getItem("lbd_album") || "null");
  if (s) TD_ALBUM.seen = s;
  else {
    // kto już grał przed albumem, zna stwory z fal, które przeszedł
    const b = Math.max(...TDS.best);
    for (const [k, w] of [["lat", 1], ["chm", 3], ["kpt", 5], ["por", 8], ["boss", 10], ["duch", 11]]) if (b >= w) TD_ALBUM.seen[k] = 1;
  }
} catch (err) {}
function tdAlbumMeet(t) {
  const A = TD_ALBUM;
  if (A.seen[t]) return;
  A.seen[t] = 1;
  if (TD_TIPS) A.q.push(t);
  try {
    localStorage.setItem("lbd_album", JSON.stringify(A.seen));
  } catch (err) {}
}
// Woła updateTD: otwiera kartę nowego stwora, gdy nic innego nie jest na ekranie (boss najpierw robi swoje wejście)
function tdAlbumTick() {
  const A = TD_ALBUM;
  if (A.open || !A.q.length || TD.bossIn || TD.menu || TD.merge) return;
  A.foe = A.q.shift();
  A.open = "foe";
  A.back = false;
  tdSfx("crys");
}
function tdAlbumOpen() {
  TD_ALBUM.open = "all";
  TD_ALBUM.back = false;
  TD.menu = null;
  tdSfx("tap");
}
function tdAlbumClose() {
  TD_ALBUM.open = TD_ALBUM.back ? "all" : "";
  TD_ALBUM.back = false;
  tdSfx("tap");
}
// „Nie pokazuj więcej” na karcie nowego stwora = wyłączenie podpowiedzi (z powrotem: Menu)
function tdAlbumMute() {
  tdAlbumClose();
  if (TD_TIPS) tdTipsSet();
  tdMsg("Podpowiedzi wyłączone. Włączysz je w Menu", 3);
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
    ctx.setTransform(6, 0, 0, 6, 240, 276);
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
  (A.open === "all" ? tdAlbumAll : tdAlbumFoe)(A);
}
function tdAlbumAll(A) {
  const w = Math.min(VW - 24, 520),
    h = Math.min(VH - 20, 326),
    x = (VW - w) / 2,
    y = (VH - h) / 2 + 5,
    n = TD_EORD.length,
    cols = 5,
    cw = (w - 28) / cols,
    ch = (h - 56) / Math.ceil(n / cols),
    got = TD_EORD.filter((t) => A.seen[t]).length;
  TDui.push({ x: 0, y: 0, w: VW, h: VH, fn: tdAlbumClose }, { x, y, w, h, fn: null });
  uiWindow(x, y, w, h, "Album stworów", "", tdAlbumClose);
  ctx.textAlign = "left";
  ctx.fillStyle = TDUI.sub;
  ctx.font = TDF(800, 12);
  ctx.fillText(`poznane: ${got}/${n}`, x + 20, y + 28);
  TD_EORD.forEach((t, i) => {
    const row = Math.floor(i / cols),
      inRow = Math.min(cols, n - row * cols), // ostatni, niepełny rząd stoi na środku
      cx = x + w / 2 + ((i % cols) - (inRow - 1) / 2) * cw,
      cy = y + 44 + ch * row,
      b = TD_EN[t].boss,
      ok = A.seen[t];
    ctx.fillStyle = ok ? (b ? "#FFE9C7" : "#EFE8FA") : "#EDEAF3";
    rr(cx - cw / 2 + 4, cy, cw - 8, ch - 8, 14);
    ctx.fill();
    const my = cy + (ch - 24) / 2 + 3;
    if (ok) tdFoeIcon(t, cx, my + (t === "kro" ? 7 : t === "par" || t === "bal" ? 3 : 0), b ? 0.92 : 1.6);
    else {
      const k = b ? 74 : 128;
      ctx.drawImage(tdSil(t, "#C9C1DB"), cx - k / 2, my - k * 0.575 + (t === "kro" ? 7 : 0), k, k);
    }
    ctx.fillStyle = ok ? TDUI.title : TDUI.sub;
    ctx.font = TDF(800, 10.5);
    ctx.textAlign = "center";
    ctx.fillText(ok ? TD_EN[t].n : "?", cx, cy + ch - 14, cw - 14);
    if (ok) TDui.push({ x: cx - cw / 2, y: cy, w: cw, h: ch - 6, fn: () => ((A.foe = t), (A.open = "foe"), (A.back = true), tdSfx("tap")) });
  });
}
function tdAlbumFoe(A) {
  const t = A.foe,
    d = TD_EN[t],
    w = 392,
    h = 216,
    x = (VW - w) / 2,
    y = (VH - h) / 2 + 4,
    tx = x + 150,
    tw = w - 168;
  TDui.push({ x: 0, y: 0, w: VW, h: VH, fn: A.back ? tdAlbumClose : null }, { x, y, w, h, fn: null });
  uiWindow(x, y, w, h, A.back ? "Album stworów" : d.boss ? "Nowy boss!" : "Nowy stwór!", "", A.back ? tdAlbumClose : null);
  // obrazek na jasnym kółku
  ctx.fillStyle = d.boss ? "#FFE9C7" : "#E4DAF7";
  circ(x + 80, y + 98, 54);
  ctx.fillStyle = "rgba(255,255,255,.6)";
  circ(x + 74, y + 90, 40);
  tdFoeIcon(t, x + 80, y + 100 + (t === "kro" ? 10 : t === "par" ? 8 : 3), d.boss ? 1.45 : 3);
  ctx.textAlign = "left";
  ctx.fillStyle = TDUI.title;
  ctx.font = TDF(900, 18);
  ctx.fillText(d.n, tx, y + 56, tw);
  ctx.fillStyle = TDUI.accD;
  ctx.font = TDF(800, 11);
  ctx.fillText(`zabiera ${d.lives} ❤ · daje ${d.gold} monet`, tx, y + 73, tw);
  ctx.fillStyle = TDUI.text;
  ctx.font = TDF(600, 12);
  tdWrap(TD_FOE_TXT[t], tw).forEach((l, i) => ctx.fillText(l, tx, y + 93 + 15 * i));
  if (A.back) return tdBtn(x + w / 2 - 70, y + h - 46, 140, 34, "Wróć do albumu", tdAlbumClose, { primary: 1, fs: 14 });
  tdBtn(x + 18, y + h - 46, 164, 34, "Nie pokazuj więcej", tdAlbumMute, { soft: 1, fs: 13 });
  tdBtn(x + w - 182, y + h - 46, 164, 34, "Rozumiem", tdAlbumClose, { primary: 1, fs: 14 });
}
