// 05_generowanie_mapy.js — budowanie wiśniowego ogrodu, generowanie mapy, warstwy paralaksy, motyle, ptaki, drzewa i wodospady po bokach
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
function buildSakura() {
  ([
    plats,
    swings,
    spikes,
    bouncers,
    petals,
    hogs,
    winds,
    cheeses,
    crystals,
    climbV,
    niches,
    hatItems,
  ].forEach((t) => (t.length = 0)),
    plats.push({ t: "ground", x: -80, y: 2600, w: 520 }),
    F(50, 2520, 100),
    F(30, 2440, 80),
    ROPE(110, 140, 2440, 12),
    F(250, 2440, 80),
    F(150, 2360, 90),
    LIFT(40, 64, 2290, 2150, 0.9, 0),
    F(150, 2120, 100),
    F(290, 2110, 64),
    F(170, 2030, 90),
    F(60, 1950, 90),
    WHEEL(232, 1852, 52, 0.55, 3),
    F(110, 1740, 90),
    R(290, 1760),
    F(170, 1560, 100),
    F(20, 1480, 64),
    ROPE(84, 150, 1480, 16),
    F(234, 1480, 60),
    F(-6, 1400, 40, { hid: !0 }),
    LIFT(288, 60, 1450, 1300, 0.8, 1.5),
    F(170, 1290, 90),
    F(50, 1210, 80),
    F(178, 1140, 90),
    WHEEL(268, 1040, 52, -0.6, 3),
    F(120, 960, 90),
    F(220, 780, 100),
    F(30, 700, 70),
    ROPE(100, 150, 700, 14),
    F(250, 700, 60),
    LIFT(30, 64, 660, 480, 0.85, 0.7),
    F(140, 470, 90),
    F(260, 420, 80),
    F(120, 340, 100),
    F(200, 280, 90),
    F(80, 210, 200, { top: !0 }),
    L(210, 74),
    bouncers.push(
      { x: 300, y: 2440, sq: 0, spring: 1, v: -880 },
      { x: 140, y: 340, sq: 0, spring: 1, v: -860 },
    ),
    [
      [100, 2500],
      [60, 2420],
      [150, 2425],
      [190, 2432],
      [230, 2425],
      [195, 2340],
      [72, 2230],
      [200, 2100],
      [320, 2090],
      [215, 2010],
      [100, 1930],
      [232, 1784],
      [322, 1740],
      [140, 1680],
      [140, 1625],
      [140, 1570],
      [220, 1540],
      [130, 1465],
      [180, 1472],
      [318, 1380],
      [215, 1270],
      [90, 1190],
      [223, 1120],
      [268, 980],
      [165, 940],
      [190, 880],
      [190, 830],
      [270, 760],
      [150, 686],
      [200, 688],
      [62, 580],
      [185, 450],
      [300, 400],
      [140, 295],
      [140, 255],
      [245, 260],
      [300, 2380],
      [300, 2320],
    ].forEach((t) => cheeses.push({ x: t[0], y: t[1], got: !1 })),
    [
      { x: 170, y: 2120 },
      { x: 250, y: 1560 },
      { x: 300, y: 780 },
    ].forEach((t) => crystals.push({ x: t.x, py: t.y, y: t.y - 30, got: !1 })),
    hatItems.push({ id: "sakura", x: 14, y: 1378, got: !1 }),
    hides.push({ x: 14, y: 1392 }),
    pends.push(
      { ax: 215, ay: 1915, len: 50, amp: 0.9, sp: 1.7, ph: 0, x: 0, y: 0 },
      { ax: 68, ay: 1060, len: 80, amp: 0.45, sp: 1.5, ph: 1, x: 0, y: 0 },
    ),
    blowers.push({ x: 140, y: 1740, h: 215 }, { x: 190, y: 960, h: 215 }),
    pfalls.push({ x: 262, w: 22, y0: 2e3, y1: 2135 }, { x: 142, w: 24, y0: 996, y1: 1235 }),
    doors.push(
      { side: "C", x: 335, y: 2110, id: 0, t: 0, cool: 0 },
      { side: "C", x: 338, y: 1760, id: 1, t: 0, cool: 0 },
      { side: "C", x: 290, y: 700, id: 2, t: 0, cool: 0 },
      { side: "C", x: 328, y: 70, id: 3, t: 0, cool: 0, vault: 1 },
      { side: "C", x: 16, y: 1400, id: "rareS", kind: "rare", t: 0, cool: 0 },
      { side: "L", y: 210, id: "shop", kind: "shop", t: 0, cool: 0 },
    ),
    F(298, 70, 58, { vault: 1 }),
    blowers.push({ x: 92, y: 210, h: 360 }),
    (goal.x = 180),
    (goal.y = 166));
}
function prepPlat(t, l) {
  const e = rng(733 * l + 91);
  if ("swing" === t.t || "beam" === t.t || "lift" === t.t || "wheelp" === t.t || "rope" === t.t) return;
  const c = Math.max(4, Math.round(t.w / 13)),
    o = "ground" === t.t ? 60 : 18 + 0.22 * t.w;
  t.bot = [];
  for (let l = 0; l <= c; l++) {
    const i = l / c,
      a = Math.pow(Math.sin(Math.PI * i), 0.75) * o;
    t.bot.push([t.x + t.w * i, t.y + 12 + a * (l % 2 ? 0.72 + 0.28 * e() : 0.42 + 0.2 * e())]);
  }
  t.cracks = [];
  for (let l = 0; l < t.w / 30; l++)
    t.cracks.push([t.x + 10 + e() * (t.w - 30), t.y + 18 + e() * o * 0.35, 8 + 10 * e()]);
  t.drips = [];
  for (let l = t.x + 4; l < t.x + t.w - 8; l += 11) e() > 0.4 && t.drips.push([l, 3 + 7 * e()]);
  t.tufts = [];
  for (let l = 0; l < t.w / 16; l++) t.tufts.push([t.x + 6 + e() * (t.w - 12), 2 + 4 * e(), e()]);
  t.vines = [];
  const i = "ground" === t.t ? 0 : 1 + Math.floor(2.3 * e());
  for (let l = 0; l < i; l++) {
    const l = 0.15 + 0.7 * e();
    t.vines.push({
      x: t.x + t.w * l,
      y: t.y + 12 + Math.pow(Math.sin(Math.PI * l), 0.75) * o * 0.4,
      l: 14 + 36 * e(),
      ph: 6 * e(),
    });
  }
  if (((t.deco = []), "ground" !== t.t && !t.top)) {
    const l = [t.x + 8 + 14 * e(), t.x + t.w - 8 - 14 * e()],
      c =
        1 === BI
          ? ["bl", "bl", "gc", "fl", "pb", "bl", "bush"]
          : ["fl", "lv", "gc", "ms", "bush", "pb", "fl", "lv"];
    1 === BI &&
      ((t.sak = []),
      t.w >= 95 && e() < 0.55
        ? t.sak.push(["tree", t.x + (e() < 0.5 ? 18 : t.w - 18), 0.7 + 0.25 * e()])
        : e() < 0.5 && t.sak.push(["stoneL", t.x + (e() < 0.5 ? 14 : t.w - 14), 0.8]),
      e() < 0.45 && t.sak.push([e() < 0.5 ? "paperL" : "banner", t.x + t.w * (0.3 + 0.4 * e()), e()]));
    for (const o of l)
      ("ledge" === t.t && (("L" === t.side && o < t.x + 75) || ("R" === t.side && o > t.x + t.w - 75))) ||
        (e() < 0.9 && t.deco.push([c[Math.floor(e() * c.length)], o, e()]),
        e() < 0.55 && t.deco.push(["gc", o + 18 * (e() - 0.5), e()]));
  }
}
(1 === BI
  ? buildSakura()
  : doors.push(
      { side: "R", y: 2360, id: 0, t: 0, cool: 0 },
      { side: "L", y: 2050, id: 1, t: 0, cool: 0 },
      { side: "L", y: 530, id: 2, t: 0, cool: 0 },
      { side: "R", y: 90, id: "cave", kind: "cave", t: 0, cool: 0 },
      { side: "L", y: 770, id: "rareL", kind: "rare", t: 0, cool: 0 },
      { side: "L", y: 210, id: "shop", kind: "shop", t: 0, cool: 0 },
    ),
  plats.forEach(prepPlat));
const LH = 2800;
function gen(t, l, e, c) {
  const o = rng(l),
    i = [];
  for (let l = -500; l < LH * t + 1400; l += e * (0.7 + 0.6 * o()))
    i.push({
      k: c[Math.floor(o() * c.length)],
      x: 520 * o() - 80,
      y: l,
      s: 0.7 + 0.6 * o(),
      r: o(),
      w: 40 + 80 * o(),
    });
  return i;
}
const farL = gen(0.12, 11, 120, ["arch", "tower", "isle", "arch2", "farFall"]),
  midL = gen(0.38, 23, 150, ["isleFall", "pillar", "tree", "ruin", "bigFall", "tree"]),
  nbL = gen(0.68, 37, 190, ["isleLav", "isleTree", "isleLav"]),
  clouds = gen(0.22, 51, 110, ["c"]),
  boulders = { L: [], R: [] };
["L", "R"].forEach((t, l) => {
  const e = rng(97 + 13 * l),
    c = "L" === t ? edgeL : edgeR,
    o = "L" === t ? 1 : -1;
  for (let l = -400; l < 3e3; l += 44 + 38 * e()) {
    const i = 20 + 18 * e();
    boulders[t].push({
      y: l,
      rad: i,
      cx: c(l) - o * i * 0.45,
      k: Math.floor(7 * e()),
      moss: e() < 0.6,
      a: e(),
      s: 0.75 + 0.5 * e(),
    });
  }
});
const wallX = [];
{
  const t = rng(2025);
  let l = 0;
  for (let e = 2440; e > 60; e -= 280 + 150 * t(), l++)
    wallX.push({
      y: e,
      side: l % 2 ? "R" : "L",
      k: ["slab", "ruin", "crevice"][l % 3],
      h: 90 + 60 * t(),
      a: t(),
    });
}
const butterflies = [
  [150, 2470],
  [260, 2080],
  [60, 1760],
  [300, 1440],
  [110, 1110],
  [280, 880],
  [200, 560],
  [150, 240],
  [90, 1990],
  [250, 1330],
  [180, 320],
].map((t, l) => ({ x: t[0], y: t[1], ph: 1.7 * l, c: l % 2 ? "#CDB8F5" : "#B9A0EE" }));
let birds = { t0: 2, y: 180, dir: 1, n: 4 };
const fgL = [];
{
  const t = rng(777);
  for (let l = -200; l < 3704; l += 200 + 140 * t())
    fgL.push({ y: l, side: t() < 0.5 ? "L" : "R", s: 0.8 + 0.5 * t(), r: t() });
}
const sideTrees = [];
{
  const t = rng(5151);
  let l = 0;
  for (let e = -300; e < 3100; e += 150 + 70 * t(), l++)
    sideTrees.push({ y: e, side: l % 2 ? "R" : "L", s: 0.9 + 0.5 * t(), lan: t() < 0.4, r: t() });
}
const sideFalls = [
  { x: 322, y: 1380, h: 330 },
  { x: 28, y: 820, h: 260 },
  { x: 326, y: 420, h: 240 },
  { x: 24, y: 2260, h: 220 },
  { x: 330, y: 1980, h: 280 },
  { x: 26, y: 1560, h: 240 },
  { x: 328, y: 60, h: 260 },
  { x: 30, y: 1120, h: 200 },
];
function edgeL(t) {
  return 1 === BI ? 6 : 20 + 9 * Math.sin(0.011 * t) + 6 * Math.sin(0.031 * t + 1);
}
function edgeR(t) {
  return 1 === BI ? 354 : W - (20 + 9 * Math.sin(0.013 * t + 2) + 6 * Math.sin(0.027 * t));
}
1 === BI &&
  ((farL.length = 0),
  farL.push(...gen(0.12, 61, 110, ["mount", "pagodaF", "mount", "cloudB"])),
  (midL.length = 0),
  midL.push(...gen(0.38, 73, 140, ["isleSak", "pagoda", "toriiB", "isleFall", "isleSak", "bridgeArc"])),
  (nbL.length = 0),
  nbL.push(...gen(0.68, 83, 180, ["isleSak2", "lanternIsle", "isleSak2"])),
  (sideFalls.length = 0),
  (boulders.L.length = 0),
  (boulders.R.length = 0),
  butterflies.forEach((t, l) => (t.c = l % 2 ? "#F7B6CF" : "#F9D3E3")));
