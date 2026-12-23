// 28n_niebo_tlo2.js — Little Bean Defense, tło mapy 2 „Ogród dmuchawców” rysowane w kodzie (raz, do pamięci): sky.bg: "ogrod".
// Układ jak w obrazie tła mapy 1: wszystko po bokach, środek pusty (tam leży mapa). Im dalej, tym bardziej za mgiełką koloru nieba.
// skyBgImg(L) – obraz tła mapy (28 i znaczek na karcie w 26c).
const SKY_G = { w: 1000, h: 500, k: 1.8, cv: null };
// wyspa w tle: x, y – środek trawy, w – połowa szerokości, fall – strużka wody [przesunięcie, długość], sd – kształt.
// Nieregularny brzeg, gruba bryła ziemi zwężająca się w dół i puszysty obłok u spodu; bez różu, żeby tło nie zlewało się z mapą.
function gdIsle(x, y, w, fall, fn, sd) {
  const h = w * 0.2, D = w * 0.56, p = sd || x * 0.1,
    edge = (a) => 1 + 0.07 * Math.sin(3 * a + p) + 0.045 * Math.sin(5 * a + p * 2),
    top = (dy, k) => { ctx.beginPath(); for (let i = 0; i < 60; i++) { const a = (i / 60) * 6.283, q = edge(a) * (k || 1); ctx.lineTo(x + Math.cos(a) * w * q, y + dy + Math.sin(a) * h * q); } ctx.closePath(); },
    dep = (q) => D * Math.pow(Math.max(0, 1 - Math.abs(q)), 0.62) * (0.84 + 0.1 * Math.sin(q * 11 + p) + 0.07 * Math.sin(q * 23 + p * 3)),
    earth = (k, c, x0, x1) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x + w * x0, y); for (let q = x0; q <= x1 + 0.001; q += 0.04) ctx.lineTo(x + q * w, y + h * 0.5 * Math.sqrt(Math.max(0, 1 - q * q)) + dep(q) * k); ctx.lineTo(x + w * x1, y); ctx.fill(); };
  const puff = (q, dy, r) => { for (const [c, o, k] of [["#C3B7E8", 0.1, 1], ["#E3DCF6", 0, 0.94], ["#F8F6FA", -0.12, 0.8]]) { ctx.fillStyle = c; for (const [a, b, s] of [[-1.1, 0.25, 0.62], [0, 0, 1], [1.05, 0.2, 0.7], [1.8, 0.45, 0.4]]) circ(x + (q + a * r) * w, y + (dy + b * r + o * r) * w, s * k * r * w); } };
  puff(-0.6, 0.42, 0.17); puff(0.58, 0.44, 0.18); puff(0, 0.7, 0.2);
  earth(1, "#8278AE", -0.96, 0.96);
  earth(0.86, "#968ABD", -0.96, 0.6);
  earth(0.55, "#AC9FCB", -0.96, 0.96);
  earth(0.27, "#C6BBDC", -0.96, 0.96);
  // kamienie i szczeliny
  for (let i = 0; i < 9; i++) { const q = -0.7 + i * 0.17, yy = y + h * 0.5 + dep(q) * (0.42 + 0.22 * Math.sin(i * 2.2)); ctx.fillStyle = "#C3B8DC"; ell(x + q * w, yy, w * 0.035, w * 0.021); ctx.fillStyle = "#8278AE"; ell(x + (q + 0.06) * w, yy + w * 0.03, w * 0.02, w * 0.011); }
  puff(-0.5, 0.52, 0.16); puff(0.46, 0.54, 0.17); puff(-0.04, 0.68, 0.2);
  if (fall) {
    const fx = x + fall[0], g = ctx.createLinearGradient(0, y, 0, y + fall[1]);
    g.addColorStop(0, "rgba(196,226,250,1)");
    g.addColorStop(0.5, "rgba(204,228,250,.8)");
    g.addColorStop(1, "rgba(220,226,250,0)");
    ctx.fillStyle = g;
    ctx.fillRect(fx - 6, y + h * 0.6, 12, fall[1]);
    ctx.fillStyle = "rgba(255,255,255,.55)";
    ctx.fillRect(fx - 3, y + h * 0.8, 1.6, fall[1] * 0.6);
    ctx.fillRect(fx + 2, y + h * 0.9, 1.2, fall[1] * 0.32);
  }
  // trawa zwisająca na ziemię, wierzch i łączka
  ctx.fillStyle = "#8FB59A";
  top(h * 0.22); ctx.fill();
  for (let a = 0.12; a < 3.05; a += 0.16) circ(x + Math.cos(a) * w * 0.97 * edge(a), y + h * 0.26 + Math.sin(a) * h * edge(a), w * (0.034 + 0.016 * Math.sin(a * 13 + p)));
  ctx.fillStyle = "#B4D0B0"; top(0); ctx.fill();
  ctx.save(); top(0); ctx.clip();
  ctx.fillStyle = "#CBE0C2"; ell(x - w * 0.35, y - h * 0.4, w * 0.5, h * 0.4); ell(x + w * 0.5, y + h * 0.35, w * 0.35, h * 0.3);
  ctx.fillStyle = "#DCE9CC"; ell(x + w * 0.35, y - h * 0.35, w * 0.36, h * 0.3); ell(x - w * 0.45, y + h * 0.5, w * 0.4, h * 0.3);
  ctx.restore();
  dmIn(x, y, 1, 0, fn);
}
const gdD = (t, x, y, s, m) => { ctx.save(); ctx.translate(x, y); ctx.scale(m ? -s : s, s); SKY_DECO[t](0); ctx.restore(); };
// mgiełka na tym, co już narysowane (dalsze plany bledną)
function gdHaze(c) {
  ctx.globalCompositeOperation = "source-atop";
  ctx.fillStyle = c;
  ctx.fillRect(0, 0, SKY_G.w, SKY_G.h);
  ctx.globalCompositeOperation = "source-over";
}
// ławica chmur: płaski spód, kłęby u góry
function gdBank(x, y, w, c, cL, a) {
  ctx.globalAlpha = a;
  for (const [col, d] of [[c, 0], [cL, -3]]) {
    ctx.fillStyle = col;
    ctx.beginPath();
    for (const [q, r] of [[-0.75, 0.13], [-0.48, 0.22], [-0.12, 0.32], [0.26, 0.25], [0.56, 0.18], [0.8, 0.1]]) { ctx.moveTo(x + (q + r) * w, y - r * w * 0.35 + d); ctx.arc(x + q * w, y - r * w * 0.35 + d, r * w * (d ? 0.92 : 1), 0, 6.283); }
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function gdSea(y, c, r0, ph, edge) {
  if (edge) { ctx.fillStyle = edge; for (let x = -20, i = 0; x < 1040; x += 34 + 12 * Math.sin(i * 2.1 + ph), i++) circ(x, y - 2.2 + 7 * Math.sin(i * 1.7 + ph), r0 + 8 * Math.sin(i * 2.9 + ph)); }
  ctx.fillStyle = c;
  for (let x = -20, i = 0; x < 1040; x += 34 + 12 * Math.sin(i * 2.1 + ph), i++) circ(x, y + 7 * Math.sin(i * 1.7 + ph), r0 + 8 * Math.sin(i * 2.9 + ph));
  ctx.fillRect(0, y + 8, 1000, 500);
}
function gdDraw() {
  // ciepła łuna nad horyzontem
  const g = ctx.createRadialGradient(500, 430, 20, 500, 430, 420);
  ctx.save();
  ctx.translate(0, 200);
  ctx.scale(1, 0.55);
  g.addColorStop(0, "rgba(255,240,196,.95)");
  g.addColorStop(0.45, "rgba(255,226,184,.5)");
  g.addColorStop(1, "rgba(255,222,190,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, -400, 1000, 1200);
  ctx.restore();
  // dalekie ławice w środku i małe wysepki na horyzoncie
  gdBank(330, 330, 120, "#D9CCEE", "#DCD0EF", 0.42);
  gdBank(640, 300, 150, "#D9CCEE", "#E4D4EA", 0.42);
  gdBank(480, 130, 90, "#CFC6F0", "#E6DDF4", 0.32);
  gdBank(760, 90, 80, "#CFC6F0", "#E6DDF4", 0.32);
}
// boki rysujemy osobno (dwa plany), żeby mgiełka nie barwiła łuny
function gdFar() {
  gdIsle(222, 122, 46, null, () => { gdD("dmTree", 4, 0, 0.72); });
  gdIsle(800, 208, 48, [18, 90], () => { gdD("dmArch", -4, 0, 0.6); });
  gdIsle(262, 338, 38, null, () => { gdD("dmPampas", 0, 0, 0.32); });
  gdIsle(752, 356, 38, null, () => { gdD("dmOne", 0, 0, 0.7); });
  gdHaze("rgba(222,214,247,.76)");
}
function gdNear() {
  gdIsle(74, 146, 82, [48, 130], () => { gdD("dmTree", 42, -2, 0.85); gdD("dmArch", -12, 2, 0.95); gdD("dmPoppy", 24, 10, 0.55); });
  gdIsle(926, 136, 82, [-46, 140], () => { gdD("dmChime", -32, 0, 0.85); gdD("dmTrio", 20, 0, 1, 1); gdD("dmBells", 56, 8, 0.55); });
  gdIsle(106, 342, 108, null, () => { gdD("dmPampas", -62, -4, 0.85); gdD("dmBush", 62, -4, 1.1); gdD("dmGiant", 2, 2, 1.2); gdD("dmBells", 78, 8, 0.7); });
  gdIsle(894, 340, 112, null, () => { gdD("dmTree", 74, -4, 1.15); gdD("dmGazebo", 0, 2, 1.1); gdD("dmTrio", -74, 6, 0.6); gdD("dmPoppy", 58, 14, 0.7); });
  gdHaze("rgba(220,212,246,.62)");
}
function skyGarden() {
  if (SKY_G.cv) return SKY_G.cv;
  const mk = (fn) => {
      const c = document.createElement("canvas"), main = ctx;
      c.width = SKY_G.w * SKY_G.k;
      c.height = SKY_G.h * SKY_G.k;
      ctx = c.getContext("2d");
      ctx.setTransform(SKY_G.k, 0, 0, SKY_G.k, 0, 0);
      try { fn(); } finally { ctx = main; }
      return c;
    },
    far = mk(gdFar),
    near = mk(gdNear);
  SKY_G.cv = mk(() => {
    gdDraw();
    ctx.drawImage(far, 0, 0, SKY_G.w, SKY_G.h);
    gdSea(440, "#DAD2F3", 24, 1);
    ctx.drawImage(near, 0, 0, SKY_G.w, SKY_G.h);
    // smugi wiatru po bokach
    ctx.globalAlpha = 0.6;
    skyCurl2(250, 235, 9, 1, "#FFF4EC", 2);
    skyCurl2(742, 268, 9, -1, "#FFF4EC", 2);
    ctx.globalAlpha = 0.75;
    for (const [x, y, s, a] of [[212, 270, 0.8, -0.6], [178, 238, 0.6, -0.9], [285, 190, 0.6, -0.5], [716, 150, 0.7, -0.7], [690, 215, 0.5, -1], [820, 300, 0.7, -0.5], [150, 90, 0.7, -0.8]]) dmSeed(x, y, s, a);
    ctx.globalAlpha = 1;
    gdSea(466, "#EDE4F5", 24, 3, "#FFF0DA");
    gdSea(488, "#FFF5E8", 22, 5, "#FFFAF0");
  });
  return SKY_G.cv;
}
// obraz tła mapy albo null, gdy jeszcze się nie wczytał
function skyBgImg(L) {
  if (L && L.sky && L.sky.bg === "ogrod") return skyGarden();
  return SKY_BGI.complete && SKY_BGI.naturalWidth ? SKY_BGI : null;
}
