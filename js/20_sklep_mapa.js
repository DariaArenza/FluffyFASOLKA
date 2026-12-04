// 20_sklep_mapa.js — budynek sklepu na mapie, część 1: buildShop, kamera i bliskość, rośliny, latarnie, szyldy, wyspa pod sklepem i drobne dekoracje (kukułka, klatka, szpulki, manekin)
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
function buildShop(t) {
  const l = {
    style: "shop4",
    d: t,
    W: 540,
    H: 270,
    pl: [{ x: -40, y: 207, w: 620, t: "floor" }],
    drops: [],
    movs: [],
    spikes: [],
    shrooms: [],
    falls: [],
    cheese: [],
    cps: [],
    edges: [],
    water: 9999,
    t: 0,
    dead: 0,
    cam: { x: 0, y: 0 },
    title: "🐿️ Domek wiewiórki",
    labCol: "rgba(140,96,200,.92)",
    inside: !1,
    fade: 0,
    cp: { x: 500, y: 207 - P.h },
    tipK: "shopin",
    tip: "Domek wiewiórki! Podejdź do drzwi i wejdź do środka.",
  };
  return (
    l.edges.push(
      {
        side: "R",
        y0: 190,
        y1: 212,
        need: () => !l.inside,
        fn: () =>
          slGo(() => {
            l.afterWin
              ? ((SL = null), (document.getElementById("ov").style.display = "flex"))
              : slBackDoor(t);
          }),
      },
      {
        side: "L",
        y0: 190,
        y1: 212,
        need: () => l.inside,
        fn: () => {
          slGo(() => {
            ((l.inside = !1),
              (l.fade = 0),
              (l.armed = !1),
              (P.x = 246),
              (P.y = 207 - P.h),
              (P.vx = 0),
              slCam(l, 1, !0));
          });
        },
      },
    ),
    (l.label = (t) => (t.inside ? "🐿️ W sklepie wiewiórki" : "🐿️ Domek wiewiórki")),
    l
  );
}
function shopK() {
  return Math.max(1.05, Math.min(1.6, (0.5 * VH) / 270, VW / 250));
}
function shopCam4(t, l, e) {
  const c = shopK(),
    o = VW / c,
    i = VH / c,
    a = Math.max(-10, Math.min(t.W - o + 10, P.x + P.w / 2 - o / 2)),
    r = 142 - 0.5 * i;
  if (e) return ((t.cam.x = a), void (t.cam.y = r));
  ((t.cam.x += (a - t.cam.x) * Math.min(1, 6 * l)), (t.cam.y = r));
}
function shopNear4(t) {
  if (!P.onG) return null;
  const l = P.x + P.w / 2;
  return !t.inside && Math.abs(l - 270) < 26 ? "in" : t.inside && Math.abs(l - 425) < 44 ? "sq" : null;
}
const SHG = {
  l1: "#7DB858",
  l2: "#A3CF6E",
  l3: "#5F9E48",
  tr: "#7A5448",
  trD: "#5A3A34",
  trL: "#93684F",
  wood: "#8A5A40",
  woodL: "#A9714F",
  woodD: "#6E4434",
  purp: "#8E5EC4",
  purpL: "#B48AE6",
  cream: "#EADCC0",
};
function leafBlob(t, l, e) {
  ((ctx.fillStyle = SHG.l3),
    circ(t, l + 0.15 * e, e),
    (ctx.fillStyle = SHG.l1),
    circ(t - 0.06 * e, l, 0.9 * e),
    (ctx.fillStyle = SHG.l2),
    circ(t - 0.3 * e, l - 0.3 * e, 0.42 * e),
    (ctx.fillStyle = "rgba(255,255,255,.12)"),
    circ(t - 0.42 * e, l - 0.42 * e, 0.15 * e));
}
function grassLedge(t, l, e, c) {
  ((ctx.fillStyle = "#6E5AA8"),
    ctx.beginPath(),
    ctx.moveTo(t, l + 6),
    ctx.lineTo(t + e, l + 6),
    ctx.lineTo(t + e - 0.4 * c, l + c),
    ctx.lineTo(t + 0.55 * e, l + 1.25 * c),
    ctx.lineTo(t + 0.5 * c, l + 0.9 * c),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#5A4892"),
    ctx.beginPath(),
    ctx.moveTo(t + 0.55 * e, l + 6),
    ctx.lineTo(t + e, l + 6),
    ctx.lineTo(t + e - 0.4 * c, l + c),
    ctx.lineTo(t + 0.55 * e, l + 1.25 * c),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#EDE8FF"));
  for (let o = 0; o < Math.floor(e / 60); o++) {
    const e = t + 30 + 60 * o,
      i = l + 0.55 * c + ((13 * o) % 10);
    (ctx.beginPath(),
      ctx.moveTo(e, i + 6),
      ctx.lineTo(e + 4, i - 2),
      ctx.lineTo(e + 8, i + 6),
      ctx.closePath(),
      ctx.fill());
  }
  ((ctx.fillStyle = "#8EC24E"), rr(t - 2, l - 3, e + 4, 10, 4), ctx.fill());
  for (let c = t + 4; c < t + e - 2; c += 11) (rr(c, l + 5, 5, 4 + ((7 * c) % 7), 2.5), ctx.fill());
  ((ctx.fillStyle = "#B6DC72"), rr(t, l - 3, e, 3.5, 1.7), ctx.fill(), (ctx.fillStyle = "#6FA840"));
  for (let c = t + 6; c < t + e; c += 9)
    (ctx.beginPath(),
      ctx.moveTo(c, l - 2),
      ctx.lineTo(c + 2, l - 7 - ((3 * c) % 4)),
      ctx.lineTo(c + 4, l - 2),
      ctx.fill());
}
function daisy(t, l, e) {
  ((e = e || 1),
    (ctx.strokeStyle = "#5F9E48"),
    (ctx.lineWidth = 1.2),
    ctx.beginPath(),
    ctx.moveTo(t, l),
    ctx.lineTo(t, l - 7 * e),
    ctx.stroke(),
    flower(t, l - 8 * e, 2.6 * e, "#FFFFFF", "#F7C844"));
}
function leafyBush(t, l, e) {
  (bush(t, l, e, -Math.PI / 2, [SHG.l3, SHG.l1], 7), bush(t, l, 0.75 * e, -Math.PI / 2, [SHG.l1, SHG.l2], 5));
}
function hangLantern(t, l, e) {
  ((ctx.fillStyle = SHG.woodD),
    rr(t - 2, l - 30, 4, 10, 1),
    ctx.fill(),
    (ctx.strokeStyle = "#3E2A24"),
    (ctx.lineWidth = 1.2),
    ctx.beginPath(),
    ctx.moveTo(t, l - 20),
    ctx.lineTo(t, l - 12),
    ctx.stroke(),
    (ctx.fillStyle = "rgba(255,214,120,.28)"),
    circ(t, l + 2, 15 + 1 * Math.sin(3 * T + t)),
    (ctx.fillStyle = "#3E2A24"),
    rr(t - 8, l - 13, 16, 4, 2),
    ctx.fill(),
    rr(t - 7, l + 13, 14, 4, 2),
    ctx.fill(),
    ctx.beginPath(),
    ctx.moveTo(t - 9, l - 11),
    ctx.lineTo(t + 9, l - 11),
    ctx.lineTo(t + 5, l - 17),
    ctx.lineTo(t - 5, l - 17),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#FFD866"),
    rr(t - 6, l - 9, 12, 22, 3),
    ctx.fill(),
    (ctx.fillStyle = "#FFF2B8"),
    rr(t - 3, l - 6, 6, 15, 2),
    ctx.fill(),
    (ctx.fillStyle = "#3E2A24"),
    rr(t - 0.7, l - 9, 1.4, 22, 0.7),
    ctx.fill());
}
function purpleBanner(t, l, e, c) {
  ((ctx.fillStyle = SHG.woodD),
    rr(t - e / 2 - 4, l - 3, e + 8, 5, 2),
    ctx.fill(),
    (ctx.fillStyle = "#C08A2C"),
    circ(t - e / 2 - 4, l - 0.5, 2.2),
    circ(t + e / 2 + 4, l - 0.5, 2.2),
    (ctx.fillStyle = SHG.purp),
    ctx.beginPath(),
    ctx.moveTo(t - e / 2, l + 2),
    ctx.lineTo(t + e / 2, l + 2),
    ctx.lineTo(t + e / 2, l + c),
    ctx.lineTo(t, l + c - 8),
    ctx.lineTo(t - e / 2, l + c),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#7A4CB4"),
    ctx.fillRect(t + e / 2 - 4, l + 2, 4, c - 4),
    (ctx.strokeStyle = "#D9C4FA"),
    (ctx.lineWidth = 1),
    ctx.beginPath(),
    ctx.moveTo(t - e / 2 + 3, l + 6),
    ctx.lineTo(t + e / 2 - 3, l + 6),
    ctx.stroke(),
    ctx.save(),
    ctx.translate(t, l + 0.52 * c),
    ctx.scale(e / 70, e / 70));
  try {
    hatShape("cz_sliw");
  } catch (t) {}
  ctx.restore();
}
function hatSign(t, l, e) {
  ((ctx.strokeStyle = "#5E4A3A"),
    (ctx.lineWidth = 1.4),
    ctx.beginPath(),
    ctx.moveTo(t, l - 22),
    ctx.lineTo(t - 0.32 * e, l - 2),
    ctx.moveTo(t, l - 22),
    ctx.lineTo(t + 0.32 * e, l - 2),
    ctx.stroke(),
    (ctx.fillStyle = "#C08A2C"),
    circ(t, l - 23, 3),
    (ctx.fillStyle = SHG.woodD),
    ctx.beginPath());
  for (let c = 0; c <= 24; c++) {
    const o = (c / 24) * 6.283,
      i = e / 2 + 2.4 * Math.cos(4 * o),
      a = 0.32 * e + 2 * Math.cos(4 * o);
    c ? ctx.lineTo(t + Math.cos(o) * i, l + 14 + Math.sin(o) * a) : ctx.moveTo(t + i, l + 14);
  }
  (ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#E9D6AE"),
    ell(t, l + 14, e / 2 - 4, 0.32 * e - 4),
    (ctx.fillStyle = "#D9C190"),
    ell(t, l + 16, e / 2 - 8, 0.32 * e - 8),
    ctx.save(),
    ctx.translate(t, l + 20),
    ctx.scale(e / 90, e / 90));
  try {
    hatShape("cz_sliw");
  } catch (t) {}
  ctx.restore();
}
function potPlant(t, l, e, c) {
  if (
    ((e = e || 1),
    (ctx.fillStyle = "#B8734F"),
    ctx.beginPath(),
    ctx.moveTo(t - 8 * e, l - 14 * e),
    ctx.lineTo(t + 8 * e, l - 14 * e),
    ctx.lineTo(t + 6 * e, l),
    ctx.lineTo(t - 6 * e, l),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#D08B62"),
    rr(t - 9 * e, l - 16 * e, 18 * e, 4 * e, 2),
    ctx.fill(),
    "fern" === c)
  )
    for (let c = 0; c < 5; c++)
      fern(t, l - 15 * e, 18 * e, -Math.PI / 2 + 0.45 * (c - 2), c % 2 ? "#5F9E48" : "#7DB858");
  else if ("flower" === c) {
    bush(t, l - 15 * e, 0.5 * e, -Math.PI / 2, [SHG.l3, SHG.l1], 6);
    for (const [c, o, i] of [
      [-5, -26, "#F7B6CF"],
      [4, -30, "#FFFFFF"],
      [0, -22, "#C9A6F3"],
      [7, -22, "#F7B6CF"],
    ])
      flower(t + c * e, l + o * e, 2.6 * e, i, "#F7C844");
  } else if ("trail" === c) {
    bush(t, l - 15 * e, 0.5 * e, -Math.PI / 2, [SHG.l3, SHG.l1], 6);
    for (const c of [-1, 1])
      drawVine({ x: t + 7 * c * e, y: l - 12 * e, l: 26 * e, ph: t + c }, "#4E9E62", "#6CC07A");
  } else
    ((ctx.fillStyle = "#6FA840"),
      rr(t - 3 * e, l - 32 * e, 6 * e, 18 * e, 3 * e),
      ctx.fill(),
      rr(t - 9 * e, l - 26 * e, 5 * e, 8 * e, 2.5 * e),
      ctx.fill(),
      rr(t + 4 * e, l - 28 * e, 5 * e, 9 * e, 2.5 * e),
      ctx.fill(),
      (ctx.fillStyle = "#F7B6CF"),
      circ(t, l - 33 * e, 2.4 * e));
}
function hangBasket(t, l, e) {
  ((ctx.strokeStyle = "#5E4A3A"),
    (ctx.lineWidth = 1),
    ctx.beginPath(),
    ctx.moveTo(t, l - e),
    ctx.lineTo(t - 7, l),
    ctx.moveTo(t, l - e),
    ctx.lineTo(t + 7, l),
    ctx.stroke(),
    (ctx.fillStyle = "#A9714F"),
    ctx.beginPath(),
    ctx.moveTo(t - 10, l),
    ctx.lineTo(t + 10, l),
    ctx.quadraticCurveTo(t + 8, l + 10, t, l + 10),
    ctx.quadraticCurveTo(t - 8, l + 10, t - 10, l),
    ctx.fill(),
    bush(t, l + 1, 0.45, -Math.PI / 2, [SHG.l3, SHG.l1], 6));
  for (const [e, c, o] of [
    [-6, -6, "#F7B6CF"],
    [3, -9, "#FFFFFF"],
    [7, -3, "#C9A6F3"],
    [-2, -3, "#FFFFFF"],
  ])
    flower(t + e, l + c, 2.2, o, "#F7C844");
  for (const e of [-1, 1]) drawVine({ x: t + 8 * e, y: l + 6, l: 20, ph: t + e }, "#4E9E62", "#6CC07A");
}
function lavBush(t, l, e) {
  for (let c = 0; c < 7; c++)
    lavender(
      t - 12 * e + 4 * c * e,
      l,
      (14 + (c % 3) * 5) * e,
      0.15 * (c - 3),
      c % 2 ? "#B48BEA" : "#C9A6F3",
      "#6E8F5A",
    );
}
function shopExtPlants(t) {
  (ivy(150, 20, 132, 170),
    ivy(400, 10, 420, 150),
    potPlant(224, 205, 0.9, "flower"),
    potPlant(316, 205, 0.9, "flower"),
    potPlant(372, 205, 0.8, "fern"),
    lavBush(150, 207, 1),
    lavBush(478, 207, 0.9),
    lavBush(-10, 207, 0.8));
  for (const [t, l] of [
    [84, 0.9],
    [96, 0.6],
    [436, 0.8],
    [520, 0.7],
  ])
    shroomG(t, 207, l, "#B07FE8");
  (fern(130, 207, 28, -Math.PI / 2 - 0.5, "#5F9E48"),
    fern(130, 207, 24, -Math.PI / 2 - 0.1, "#7DB858"),
    fern(510, 207, 26, -Math.PI / 2 + 0.5, "#5F9E48"));
  for (const [t, l] of [
    [166, "#F7B6CF"],
    [176, "#FFFFFF"],
    [456, "#F7B6CF"],
    [530, "#FFFFFF"],
    [2, "#FFFFFF"],
    [340, "#C9A6F3"],
  ])
    flower(t, 203, 2.6, l, "#F7C844");
  for (let t = 0; t < 4; t++) grass(240 + 20 * t, 231, 0.8, "#6FA840");
  for (const t of [196, 214, 330, 348]) daisy(t, 231, 0.8);
}
function shopIntPlants(t) {
  (potPlant(26, 207, 1.1, "fern"),
    potPlant(120, 207, 0.9, "flower"),
    potPlant(352, 207, 0.9, "cactus"),
    potPlant(536, 207, 1, "fern"),
    potPlant(244, 44, 0.7, "trail"),
    potPlant(150, 96, 0.6, "trail"),
    potPlant(440, 154, 0.7, "flower"),
    potPlant(488, 118, 0.6, "trail"),
    hangBasket(210, 30, 26),
    hangBasket(400, 30, 30),
    hangBasket(510, 40, 26),
    ivy(352, 44, 340, 200),
    (ctx.fillStyle = "#EADCF6"),
    rr(100, 110, 10, 14, 3),
    ctx.fill());
  for (const [t, l, e] of [
    [-3, -6, "#F7B6CF"],
    [3, -9, "#FFFFFF"],
    [0, -12, "#C9A6F3"],
  ])
    flower(105 + t, 110 + l, 2.2, e, "#F7C844");
}
function islandBase(t, l, e) {
  const c = l - t;
  ((ctx.fillStyle = "#5A4892"), ctx.beginPath(), ctx.moveTo(t, e));
  const o = [
    [0, 0],
    [0.06, 40],
    [0.14, 58],
    [0.22, 96],
    [0.3, 110],
    [0.38, 150],
    [0.46, 170],
    [0.52, 196],
    [0.58, 170],
    [0.66, 140],
    [0.74, 118],
    [0.82, 84],
    [0.9, 60],
    [0.96, 30],
    [1, 0],
  ];
  for (const [l, i] of o) ctx.lineTo(t + c * l, e + 0.62 * i);
  (ctx.closePath(), ctx.fill(), (ctx.fillStyle = "#6E5AA8"), ctx.beginPath(), ctx.moveTo(t, e));
  for (const [l, i] of o.slice(0, 8)) ctx.lineTo(t + c * l, e + 0.62 * i - 8);
  (ctx.lineTo(t + 0.46 * c, e),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#7E6CBA"),
    ctx.beginPath(),
    ctx.moveTo(t + 0.04 * c, e + 2),
    ctx.lineTo(t + 0.2 * c, e + 2),
    ctx.lineTo(t + 0.12 * c, e + 30),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#4A3A80"));
  for (const [l, o, i] of [
    [0.3, 60, 30],
    [0.5, 80, 40],
    [0.7, 50, 30],
    [0.85, 30, 20],
  ])
    (ctx.beginPath(),
      ctx.moveTo(t + c * l - 6, e + o),
      ctx.lineTo(t + c * l + 6, e + o),
      ctx.lineTo(t + c * l, e + o + i),
      ctx.closePath(),
      ctx.fill());
  ctx.fillStyle = "#EDE8FF";
  for (const [l, o] of [
    [0.1, 14],
    [0.27, 36],
    [0.44, 24],
    [0.6, 54],
    [0.78, 30],
    [0.92, 14],
    [0.36, 72],
    [0.54, 92],
  ]) {
    const i = t + c * l,
      a = e + o;
    (ctx.beginPath(),
      ctx.moveTo(i - 4, a + 5),
      ctx.lineTo(i, a - 3),
      ctx.lineTo(i + 4, a + 5),
      ctx.closePath(),
      ctx.fill());
  }
  for (const [l, o] of [
    [0.08, 40],
    [0.2, 60],
    [0.33, 36],
    [0.62, 54],
    [0.8, 44],
    [0.93, 30],
  ])
    drawVine({ x: t + c * l, y: e + 4, l: o, ph: 10 * l }, "#4E9E62", "#6CC07A");
  ((ctx.strokeStyle = "#5A3A34"), (ctx.lineWidth = 3), (ctx.lineCap = "round"));
  for (const [l, o] of [
    [0.42, 50],
    [0.56, 40],
  ])
    (ctx.beginPath(),
      ctx.moveTo(t + c * l, e + 10),
      ctx.quadraticCurveTo(t + c * l + 10, e + 0.6 * o, t + c * l - 4, e + o),
      ctx.stroke());
  for (const [l, o, i] of [
    [t + 0.18 * c, e + 128, 26],
    [t + 0.72 * c, e + 150, 20],
    [t + 0.9 * c, e + 104, 16],
  ]) {
    const t = o + 3 * Math.sin(1.2 * T + l);
    ((ctx.fillStyle = "#5A4892"),
      ctx.beginPath(),
      ctx.moveTo(l - i / 2, t),
      ctx.lineTo(l + i / 2, t),
      ctx.lineTo(l, t + 0.8 * i),
      ctx.closePath(),
      ctx.fill(),
      (ctx.fillStyle = "#8EC24E"),
      rr(l - i / 2 - 1, t - 3, i + 2, 5, 2.5),
      ctx.fill());
  }
}
function ivy(t, l, e, c) {
  const o = (t + e) / 2 + 10,
    i = (l + c) / 2;
  ((ctx.strokeStyle = "#4E8E56"),
    (ctx.lineWidth = 1.6),
    ctx.beginPath(),
    ctx.moveTo(t, l),
    ctx.quadraticCurveTo(o, i, e, c),
    ctx.stroke());
  for (let a = 0, r = 0.04; r < 0.98; r += 0.07, a++) {
    const x = a % 2 ? 1 : -1;
    leaf(
      (1 - r) * (1 - r) * t + 2 * (1 - r) * r * o + r * r * e,
      (1 - r) * (1 - r) * l + 2 * (1 - r) * r * i + r * r * c,
      6.5,
      2.6,
      Math.PI / 2 + 1.1 * x + 0.08 * Math.sin(1.3 * T + a),
      a % 3 ? "#6CC07A" : "#5FAA6B",
    );
  }
}
function cuckoo(t, l) {
  ((ctx.fillStyle = SHG.woodD),
    ctx.beginPath(),
    ctx.moveTo(t - 16, l - 12),
    ctx.lineTo(t, l - 26),
    ctx.lineTo(t + 16, l - 12),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = SHG.wood),
    rr(t - 12, l - 13, 24, 26, 3),
    ctx.fill(),
    (ctx.fillStyle = "#F4ECD6"),
    circ(t, l - 1, 8),
    (ctx.strokeStyle = "#3E2A24"),
    (ctx.lineWidth = 1.2));
  const e = 0.5 * T;
  (ctx.beginPath(),
    ctx.moveTo(t, l - 1),
    ctx.lineTo(t + 5 * Math.cos(e), l - 1 + 5 * Math.sin(e)),
    ctx.moveTo(t, l - 1),
    ctx.lineTo(t + 3.5 * Math.cos(e / 12), l - 1 + 3.5 * Math.sin(e / 12)),
    ctx.stroke(),
    (ctx.fillStyle = "#3E2418"),
    rr(t - 3, l - 20, 6, 5, 1),
    ctx.fill());
  const c = 0.35 * Math.sin(3 * T);
  ((ctx.strokeStyle = "#C08A2C"),
    (ctx.lineWidth = 1),
    ctx.beginPath(),
    ctx.moveTo(t, l + 13),
    ctx.lineTo(t + 16 * Math.sin(c), l + 13 + 16 * Math.cos(c)),
    ctx.stroke(),
    (ctx.fillStyle = "#E8B04A"),
    circ(t + 16 * Math.sin(c), l + 13 + 16 * Math.cos(c), 3));
  for (const e of [-4, 4])
    ((ctx.strokeStyle = "#5E4A3A"),
      ctx.beginPath(),
      ctx.moveTo(t + e, l + 13),
      ctx.lineTo(t + e, l + 22 + (e > 0 ? 4 : 0)),
      ctx.stroke(),
      (ctx.fillStyle = "#8A5A40"),
      ell(t + e, l + 25 + (e > 0 ? 4 : 0), 2, 3.4));
}
function birdcage(t, l) {
  ((ctx.strokeStyle = "#5E4A3A"),
    (ctx.lineWidth = 1),
    ctx.beginPath(),
    ctx.moveTo(t, l - 34),
    ctx.lineTo(t, l - 20),
    ctx.stroke(),
    (ctx.strokeStyle = "#C08A2C"),
    (ctx.lineWidth = 1.2),
    ctx.beginPath(),
    ctx.arc(t, l - 6, 13, Math.PI, 0),
    ctx.stroke());
  for (let e = -3; e <= 3; e++)
    (ctx.beginPath(),
      ctx.moveTo(t + 4 * e, l - 6 - 0.98 * Math.sqrt(Math.max(0, 169 - e * e * 16))),
      ctx.lineTo(t + 4 * e, l + 12),
      ctx.stroke());
  ((ctx.fillStyle = "#C08A2C"),
    rr(t - 15, l + 11, 30, 3, 1.5),
    ctx.fill(),
    circ(t, l - 20, 2.2),
    (ctx.strokeStyle = "#8A5A40"),
    (ctx.lineWidth = 1.4),
    ctx.beginPath(),
    ctx.moveTo(t - 9, l + 3),
    ctx.lineTo(t + 9, l + 3),
    ctx.stroke());
  const e = 2 * Math.max(0, Math.sin(2.4 * T));
  ((ctx.fillStyle = "#7FC8E8"),
    ell(t, l - 1 - e, 5, 4),
    circ(t + 4, l - 4 - e, 3),
    (ctx.fillStyle = "#F7C844"),
    ctx.beginPath(),
    ctx.moveTo(t + 7, l - 4 - e),
    ctx.lineTo(t + 10, l - 3 - e),
    ctx.lineTo(t + 7, l - 2 - e),
    ctx.fill(),
    (ctx.fillStyle = "#2E2A36"),
    circ(t + 5, l - 5 - e, 0.8),
    (ctx.fillStyle = "#5FA8C8"),
    ell(t - 3, l - e, 3, 2, 0.4));
}
function spools(t, l) {
  for (const [e, c] of [
    [0, "#C2507E"],
    [8, "#7FC8D8"],
    [16, "#E3A52C"],
  ])
    ((ctx.fillStyle = "#C9A57A"),
      rr(t + e - 3, l - 10, 6, 2, 1),
      ctx.fill(),
      rr(t + e - 3, l - 2, 6, 2, 1),
      ctx.fill(),
      (ctx.fillStyle = c),
      rr(t + e - 2.5, l - 8, 5, 6, 1),
      ctx.fill());
}
function fabricRolls(t, l) {
  for (const [e, c, o] of [
    [0, "#9C6CD0", "#B48AE6"],
    [10, "#F2A8C2", "#F9CDE0"],
    [20, "#7FB58C", "#9FD6B0"],
  ])
    ((ctx.fillStyle = c),
      rr(t + e, l - 26, 9, 26, 3),
      ctx.fill(),
      (ctx.fillStyle = o),
      rr(t + e + 2, l - 26, 2, 26, 1),
      ctx.fill(),
      (ctx.fillStyle = "#F4ECD6"),
      ell(t + e + 4.5, l - 26, 4.5, 2));
}
function featherVase(t, l) {
  ((ctx.fillStyle = "#4E7AB8"),
    ctx.beginPath(),
    ctx.moveTo(t - 5, l),
    ctx.lineTo(t + 5, l),
    ctx.lineTo(t + 4, l - 10),
    ctx.lineTo(t + 2, l - 13),
    ctx.lineTo(t - 2, l - 13),
    ctx.lineTo(t - 4, l - 10),
    ctx.closePath(),
    ctx.fill());
  for (const [e, c] of [
    [-0.35, "#F7B6CF"],
    [0, "#B48AE6"],
    [0.32, "#FFFFFF"],
  ])
    (ctx.save(),
      ctx.translate(t, l - 12),
      ctx.rotate(e + 0.04 * Math.sin(1.5 * T + e)),
      (ctx.fillStyle = c),
      ell(0, -12, 3, 10),
      (ctx.strokeStyle = "rgba(0,0,0,.2)"),
      (ctx.lineWidth = 0.6),
      ctx.beginPath(),
      ctx.moveTo(0, 0),
      ctx.lineTo(0, -21),
      ctx.stroke(),
      ctx.restore());
}
function mannequin(t, l) {
  ((ctx.fillStyle = SHG.woodD),
    rr(t - 8, l - 3, 16, 3, 1.5),
    ctx.fill(),
    rr(t - 1.5, l - 18, 3, 15, 1),
    ctx.fill(),
    (ctx.fillStyle = "#F2E6CF"),
    ell(t, l - 24, 7, 8),
    (ctx.fillStyle = "#E4D4B4"),
    ell(t + 2, l - 23, 3, 5),
    ctx.save(),
    ctx.translate(t, l - 29),
    ctx.scale(0.3, 0.3));
  try {
    hatShape("beret_mal");
  } catch (t) {}
  ctx.restore();
}
function jarFireflies(t, l) {
  ((ctx.fillStyle = "rgba(220,236,255,.45)"),
    rr(t - 6, l - 14, 12, 14, 3),
    ctx.fill(),
    (ctx.fillStyle = SHG.woodD),
    rr(t - 6, l - 16, 12, 3, 1.5),
    ctx.fill());
  for (let e = 0; e < 3; e++) {
    const c = 0.5 + 0.5 * Math.sin(3 * T + 2 * e);
    ((ctx.fillStyle = `rgba(255,236,150,${0.4 * c})`),
      circ(t - 3 + 3 * e, l - 6 + 2 * Math.sin(2 * T + e), 3.4),
      (ctx.fillStyle = `rgba(255,246,200,${c})`),
      circ(t - 3 + 3 * e, l - 6 + 2 * Math.sin(2 * T + e), 1.1));
  }
}
function bigButterfly(t, l, e) {
  const c = 0.25 + 0.9 * Math.abs(Math.sin(11 * T + t));
  (ctx.save(),
    ctx.translate(t, l),
    (ctx.fillStyle = e),
    ctx.save(),
    ctx.scale(c, 1),
    ell(-4, -2, 4, 3.4, 0.4),
    ell(4, -2, 4, 3.4, -0.4),
    ell(-3, 2.5, 2.6, 2.2),
    ell(3, 2.5, 2.6, 2.2),
    ctx.restore(),
    (ctx.fillStyle = "#5B4E8A"),
    rr(-0.8, -4, 1.6, 8, 0.8),
    ctx.fill(),
    ctx.restore());
}
function shopIntMore(t) {
  (cuckoo(508, 112),
    birdcage(300, -2),
    spools(70, 124),
    jarFireflies(220, 30),
    featherVase(446, 86),
    mannequin(128, 207),
    fabricRolls(110, 124),
    (ctx.strokeStyle = "#E8C88A"),
    (ctx.lineWidth = 2),
    ctx.beginPath(),
    ctx.moveTo(150, 116),
    ctx.quadraticCurveTo(160, 132, 168, 118),
    ctx.stroke(),
    (ctx.fillStyle = "#3E2418"));
  for (let t = 0; t < 4; t++) (rr(152 + 4 * t, 120 + (1 === t || 2 === t ? 5 : 2), 1, 2, 0.5), ctx.fill());
}
function shopExtMore(t) {
  ((ctx.fillStyle = SHG.woodD),
    rr(32, 170, 5, 38, 2),
    ctx.fill(),
    (ctx.fillStyle = "#8E5EC4"),
    rr(22, 156, 26, 16, 6),
    ctx.fill(),
    (ctx.fillStyle = "#7A4CB4"),
    rr(22, 166, 26, 6, 2),
    ctx.fill(),
    (ctx.fillStyle = "#C2507E"),
    rr(46, 150, 3, 12, 1),
    ctx.fill(),
    rr(46, 150, 8, 5, 1),
    ctx.fill(),
    (ctx.fillStyle = "#F4ECD6"),
    rr(25, 160, 10, 3, 1),
    ctx.fill());
  {
    const t = 178,
      l = 94;
    ((ctx.strokeStyle = "#5E4A3A"),
      (ctx.lineWidth = 0.8),
      ctx.beginPath(),
      ctx.moveTo(t, l),
      ctx.lineTo(t, l + 8),
      ctx.stroke(),
      (ctx.fillStyle = "#C08A2C"),
      rr(t - 7, l + 8, 14, 2, 1),
      ctx.fill());
    for (let e = 0; e < 4; e++) {
      const c = 1.5 * Math.sin(2 * T + e),
        o = t - 6 + 4 * e;
      ((ctx.strokeStyle = "#5E4A3A"),
        ctx.beginPath(),
        ctx.moveTo(o, l + 10),
        ctx.lineTo(o + c, l + 18 + (e % 2) * 3),
        ctx.stroke(),
        (ctx.fillStyle = ["#B48AE6", "#7FC8D8", "#F7B6CF", "#E8B04A"][e]),
        rr(o + c - 1, l + 18 + (e % 2) * 3, 2, 8, 1),
        ctx.fill());
    }
  }
  {
    const t = 290 + 2 * Math.sin(0.3 * T),
      l = 12,
      e = 2 * Math.max(0, Math.sin(2.2 * T));
    ((ctx.fillStyle = "#7FC8E8"),
      ell(t, l - e, 5, 4),
      circ(t + 4, l - 3 - e, 3),
      (ctx.fillStyle = "#F7C844"),
      ctx.beginPath(),
      ctx.moveTo(t + 7, l - 3 - e),
      ctx.lineTo(t + 10, l - 2 - e),
      ctx.lineTo(t + 7, l - 1 - e),
      ctx.fill(),
      (ctx.fillStyle = "#2E2A36"),
      circ(t + 5, l - 4 - e, 0.8),
      (ctx.fillStyle = "#5FA8C8"),
      ell(t - 3, l - e + 1, 3, 2, 0.4));
  }
  ((ctx.fillStyle = SHG.woodD),
    rr(446, 190, 4, 17, 1),
    ctx.fill(),
    rr(482, 190, 4, 17, 1),
    ctx.fill(),
    (ctx.fillStyle = SHG.wood),
    rr(440, 186, 52, 6, 2),
    ctx.fill(),
    (ctx.fillStyle = SHG.woodL),
    rr(440, 186, 52, 2, 1),
    ctx.fill(),
    (ctx.fillStyle = "#F2B6CF"),
    rr(452, 180, 14, 7, 3),
    ctx.fill(),
    bigButterfly(130 + 30 * Math.sin(0.7 * T), 120 + 14 * Math.sin(1.3 * T), "#C9A6F3"),
    bigButterfly(420 + 26 * Math.sin(0.6 * T + 2), 140 + 12 * Math.sin(1.1 * T), "#F7B6CF"));
}
