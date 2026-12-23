// 28n_niebo_tlo2.js — Little Bean Defense, tło mapy 2 „Ogród dmuchawców” rysowane w kodzie (raz, do pamięci): sky.bg: "ogrod".
// Układ jak w obrazie tła mapy 1: wszystko po bokach, środek pusty (tam leży mapa). Im dalej, tym bardziej za mgiełką koloru nieba.
// skyBgImg(L) – obraz tła mapy (28 i znaczek na karcie w 26c).
const SKY_G = { w: 1000, h: 500, k: 1.8, cv: null };
// wyspa na obłoku w tle: x, y – środek trawy, w – połowa szerokości, fall – strużka wody [przesunięcie, długość]
function gdIsle(x, y, w, fall, fn) {
  const h = w * 0.2;
  [["#C3B7E8", 0.17, 0.27, 0.15], ["#DDCFF1", 0.15, 0.19, 0.14], ["#FFF4EC", 0.13, 0.11, 0.12]].forEach(([c, st, dy, r], i) => {
    ctx.fillStyle = c;
    for (let q = -0.92 + i * 0.03; q <= 0.93 - i * 0.03; q += st) {
      const k = Math.sqrt(1 - q * q * 0.86);
      circ(x + q * w, y + h * 0.45 + dy * w * k, r * w * (0.5 + 0.5 * k));
    }
  });
  if (fall) {
    const fx = x + fall[0], g = ctx.createLinearGradient(0, y, 0, y + fall[1]);
    g.addColorStop(0, "rgba(196,226,250,.95)");
    g.addColorStop(1, "rgba(220,226,250,0)");
    ctx.fillStyle = g;
    ctx.fillRect(fx - 6, y + h * 0.6, 12, fall[1]);
    ctx.fillStyle = "rgba(255,255,255,.55)";
    ctx.fillRect(fx - 3, y + h * 0.8, 1.6, fall[1] * 0.6);
    ctx.fillRect(fx + 2, y + h * 0.9, 1.2, fall[1] * 0.45);
  }
  ctx.fillStyle = "#CE90B6";
  ell(x, y + h * 0.2, w, h);
  ctx.fillStyle = "#E3AECB";
  ell(x, y, w, h);
  ctx.fillStyle = "#EDC3D9";
  ell(x - w * 0.3, y - h * 0.32, w * 0.45, h * 0.4);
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
  gdBank(330, 330, 120, "#D9CCEE", "#F6E8E6", 0.5);
  gdBank(640, 300, 150, "#D9CCEE", "#F9EBE2", 0.5);
  gdBank(480, 130, 90, "#CFC6F0", "#E6DDF4", 0.45);
  gdBank(760, 90, 80, "#CFC6F0", "#E6DDF4", 0.45);
}
// boki rysujemy osobno (dwa plany), żeby mgiełka nie barwiła łuny
function gdFar() {
  gdIsle(222, 128, 46, null, () => { gdD("dmTrio", 0, 0, 0.62); });
  gdIsle(800, 210, 50, [18, 90], () => { gdD("dmArch", -4, 0, 0.62); });
  gdIsle(250, 345, 40, null, () => { gdD("dmPampas", 0, 0, 0.45); });
  gdIsle(770, 372, 40, null, () => { gdD("dmOne", 0, 0, 0.7); });
  gdHaze("rgba(214,200,238,.66)");
}
function gdNear() {
  gdIsle(70, 150, 84, [46, 120], () => { gdD("dmPampas", 52, 2, 0.62); gdD("dmArch", -4, 0, 1.05); gdD("dmGold", 34, 9, 0.6); });
  gdIsle(930, 140, 84, [-44, 130], () => { gdD("dmTrio", 14, 0, 1.05, 1); gdD("dmGold", -38, 5, 0.7); gdD("dmBuds", 54, 6, 0.6); });
  gdIsle(112, 338, 112, null, () => { gdD("dmPampas", -62, -4, 0.85); gdD("dmGiant", 8, 2, 1.25); gdD("dmGold", 76, 4, 0.8); });
  gdIsle(890, 336, 116, null, () => { gdD("dmPampas", 78, -2, 0.8); gdD("dmGazebo", 6, 2, 1.1); gdD("dmOne", -76, 4, 0.95); gdD("dmGold", 52, 12, 0.6); });
  gdHaze("rgba(216,202,236,.48)");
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
    gdSea(440, "#D9CBEE", 24, 1);
    ctx.drawImage(near, 0, 0, SKY_G.w, SKY_G.h);
    // smugi wiatru po bokach
    ctx.globalAlpha = 0.6;
    skyCurl2(250, 235, 9, 1, "#FFF4EC", 2);
    skyCurl2(742, 268, 9, -1, "#FFF4EC", 2);
    ctx.globalAlpha = 0.75;
    for (const [x, y, s, a] of [[212, 270, 0.8, -0.6], [178, 238, 0.6, -0.9], [285, 190, 0.6, -0.5], [716, 150, 0.7, -0.7], [690, 215, 0.5, -1], [820, 300, 0.7, -0.5], [150, 90, 0.7, -0.8]]) dmSeed(x, y, s, a);
    ctx.globalAlpha = 1;
    gdSea(466, "#F1DFEA", 24, 3, "#FFE7BE");
    gdSea(488, "#FFF3EA", 22, 5, "#FFE9C6");
  });
  return SKY_G.cv;
}
// obraz tła mapy albo null, gdy jeszcze się nie wczytał
function skyBgImg(L) {
  if (L && L.sky && L.sky.bg === "ogrod") return skyGarden();
  return SKY_BGI.complete && SKY_BGI.naturalWidth ? SKY_BGI : null;
}
