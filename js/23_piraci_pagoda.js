// 23_piraci_pagoda.js — poziomy: piracki i pagoda, stalaktyty, beczki, flaga, brama
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
function mkVert(t, l, e) {
  return Object.assign(
    {
      style: t,
      d: l,
      W: 360,
      H: 800,
      pl: [],
      drops: [],
      movs: [],
      spikes: [],
      shrooms: [],
      falls: [],
      cheese: [],
      cps: [],
      edges: [],
      stal: [],
      water: 780,
      t: 0,
      dead: 0,
      cam: { x: 0, y: 0 },
    },
    e,
  );
}
function buildPirate(t) {
  const l = mkVert("pirate", t, {
      title: "☠ Piracka grota",
      labCol: "rgba(142,58,94,.92)",
      tide: 1,
      chestId: "cave",
      tipK: "cave",
      tip: "Piracka grota! Przypływ się podnosi, deski toną, a stalaktyty spadają. Gdzieś tu leży złoty klucz…",
      key: { x: 66, y: 94, got: chestsOpen.includes("keyL"), id: "keyL" },
      label: (t) => (t.key.got ? "☠ Piracka grota · masz złoty klucz" : "☠ Piracka grota"),
    }),
    e = (t, e, c, o) => {
      const i = { x: t, y: e, w: c, t: o || "isle", pal: "pir" };
      return (l.pl.push(i), "rope" !== o && "stone" !== o && slMkBot(i, "ground" === o ? 80 : 0), i);
    };
  (e(-30, 700, 150, "ground"),
    l.drops.push(DROP(132, 640, 58)),
    e(214, 600, 98),
    l.spikes.push({ x: 256, y: 600, w: 24 }),
    l.pl.push({ x: 40, y: 540, w: 132, t: "rope", sag: 12, dip: 0 }),
    e(214, 470, 84),
    l.stal.push({ x: 256, y: 380, y0: 380, st: "hang", t: 0, vy: 0 }),
    l.drops.push(DROP(104, 410, 56)));
  const c = e(8, 350, 86);
  (l.cps.push({ p: c, x: 20 }),
    l.pl.push({ x: 112, y: 300, w: 122, t: "rope", sag: 10, dip: 0 }),
    l.stal.push({ x: 172, y: 210, y0: 210, st: "hang", t: 0, vy: 0 }),
    e(258, 240, 86),
    l.spikes.push({ x: 290, y: 240, w: 22 }),
    l.drops.push(DROP(156, 180, 56)),
    e(30, 124, 66),
    e(128, 92, 40),
    e(232, 110, 160, "stone"),
    (l.chestX = 306),
    (l.chestY = 110),
    (l.chestOpen = chestsOpen.includes("cave")));
  for (const [t, e] of [
    [160, 618],
    [236, 578],
    [300, 578],
    [90, 516],
    [250, 448],
    [128, 388],
    [40, 328],
    [170, 276],
    [272, 218],
    [184, 158],
    [146, 70],
  ])
    l.cheese.push({ x: t, y: e, got: !1 });
  return (
    (l.cp = { x: 30, y: 700 - P.h }),
    l.edges.push(
      { side: "L", y0: 680, y1: 710, fn: () => slGo(() => slBackDoor(t)) },
      { side: "R", y0: 90, y1: 112, fn: () => slGo(() => slBackDoor(t)) },
    ),
    l
  );
}
function pirateBG(t) {
  const l = ctx.createLinearGradient(0, 0, 0, VH);
  (l.addColorStop(0, "#2C2766"),
    l.addColorStop(0.55, "#3A4396"),
    l.addColorStop(1, "#2F3F8C"),
    (ctx.fillStyle = l),
    ctx.fillRect(0, 0, VW, VH),
    caveBackdrop(t, ["#343A88", "#2C2E74", "rgba(169,221,248,.2)", "rgba(110,140,220,.06)"]));
  const e = 0.35 * -t.cam.y + 40;
  (ctx.save(),
    ctx.translate(VW / 2 - 180, e),
    ctx.save(),
    (ctx.globalAlpha = 0.09),
    (ctx.fillStyle = "#E6E2FF"));
  for (let t = 0; t < 4; t++) {
    const l = 150 + 24 * t;
    (ctx.beginPath(),
      ctx.moveTo(l, -200),
      ctx.lineTo(l + 16, -200),
      ctx.lineTo(l - 40 + 30 * t, 700),
      ctx.lineTo(l - 90 + 30 * t, 700),
      ctx.fill());
  }
  (ctx.restore(),
    (ctx.fillStyle = "#3C3F8E"),
    ctx.beginPath(),
    ctx.moveTo(40, 330),
    ctx.quadraticCurveTo(160, 300, 300, 250),
    ctx.lineTo(310, 280),
    ctx.quadraticCurveTo(200, 360, 60, 380),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#363A86"),
    rr(150, 90, 7, 230, 2),
    ctx.fill(),
    rr(230, 130, 6, 160, 2),
    ctx.fill(),
    rr(110, 150, 90, 5, 2),
    ctx.fill(),
    rr(196, 180, 70, 4, 2),
    ctx.fill(),
    (ctx.fillStyle = "#424A98"),
    ctx.beginPath(),
    ctx.moveTo(158, 104),
    ctx.lineTo(222, 118),
    ctx.lineTo(216, 186),
    ctx.lineTo(188, 176),
    ctx.lineTo(158, 190),
    ctx.closePath(),
    ctx.fill(),
    ctx.beginPath(),
    ctx.moveTo(236, 140),
    ctx.lineTo(280, 150),
    ctx.lineTo(276, 200),
    ctx.lineTo(236, 206),
    ctx.closePath(),
    ctx.fill(),
    (ctx.globalAlpha = 0.5),
    mouseSkull(190, 140, 0.8),
    (ctx.globalAlpha = 1),
    (ctx.fillStyle = "#2E3278"),
    ctx.beginPath(),
    ctx.moveTo(150, 92),
    ctx.lineTo(110, 98),
    ctx.lineTo(150, 108),
    ctx.fill(),
    (ctx.strokeStyle = "#353C88"),
    (ctx.lineWidth = 5),
    ctx.beginPath(),
    ctx.arc(250, 470, 38, 0, 6.283),
    ctx.stroke());
  for (let t = 0; t < 8; t++) {
    const l = 0.785 * t + 0.08 * T;
    (ctx.beginPath(),
      ctx.moveTo(250, 470),
      ctx.lineTo(250 + 50 * Math.cos(l), 470 + 50 * Math.sin(l)),
      ctx.stroke());
  }
  (ctx.restore(), (ctx.fillStyle = "rgba(200,220,255,.55)"));
  for (let t = 0; t < 12; t++)
    circ(
      (67 * t + 5 * T * ((t % 3) + 1)) % VW,
      (((89 * t - 8 * T * ((t % 2) + 1)) % VH) + VH) % VH,
      1 + (t % 3) * 0.4,
    );
}
function pirateBack(t) {
  const l = -OX - 40,
    e = W + OX + 40;
  (rockWall(t, 0, ["#272260", "#3A3280", "#4A3E92"], 6),
    rockWall(t, 1, ["#272260", "#3A3280", "#4A3E92"], 6),
    (ctx.fillStyle = "#272260"),
    ctx.beginPath(),
    ctx.moveTo(l, -400),
    ctx.lineTo(e, -400));
  for (let t = e; t >= l; t -= 10)
    ctx.lineTo(t, -62 + rEdge(t, 5.1, 8) + 14 * Math.max(0, Math.sin(0.09 * t + 1)));
  (ctx.closePath(), ctx.fill());
  for (let t = -20; t < 390; t += 36)
    ((ctx.fillStyle = "#4A3C8E"),
      ctx.beginPath(),
      ctx.moveTo(t, -50),
      ctx.lineTo(t + 9, ((7 * t) % 18) - 20),
      ctx.lineTo(t + 18, -50),
      ctx.fill());
  for (const [t, l, e] of [
    [30, 60, 0],
    [70, 40, 1],
    [120, 70, 2],
    [200, 50, 3],
    [250, 80, 4],
    [330, 55, 5],
  ])
    drawVine({ x: t, y: -52, l: l, ph: e }, "#5E8F4E", "#8CBF64");
  for (const [t, l, e] of [
    [10, 560, 1.2],
    [350, 420, 1.1],
    [8, 250, 1],
    [352, 700, 1.3],
  ])
    ((ctx.fillStyle = "rgba(169,221,248,.16)"), circ(t, l, 16 * e), drawCrystalShape(t, l, e));
  (wallLantern(0, 640, 1), wallLantern(W, 330, -1));
  {
    const t = 320,
      l = 110;
    ((ctx.fillStyle = "#5E3A2A"),
      rr(t + 30, l - 120, 5, 120, 2),
      ctx.fill(),
      pirateFlag(t + 32, l - 118, 0.95, "#B04E7A"));
  }
  ctx.fillStyle = "rgba(94,170,232,.25)";
  for (let l = 0; l < W; l += 60) ell(l + 20, t.water + 40, 30, 6);
}
function pirateFront(t) {
  {
    const l = t.pl[0];
    (barrelShape(16, l.y - 30, 28, !0),
      (ctx.fillStyle = "#8A5A40"),
      rr(50, l.y - 24, 24, 24, 3),
      ctx.fill(),
      rr(56, l.y - 42, 18, 18, 3),
      ctx.fill(),
      (ctx.strokeStyle = "#6E4434"),
      (ctx.lineWidth = 2),
      ctx.beginPath(),
      ctx.moveTo(52, l.y - 22),
      ctx.lineTo(72, l.y - 2),
      ctx.moveTo(72, l.y - 22),
      ctx.lineTo(52, l.y - 2),
      ctx.stroke());
  }
  {
    const l = t.pl[3];
    (ctx.save(),
      ctx.translate(l.x + 64, l.y - 10),
      ctx.rotate(-0.4),
      (ctx.fillStyle = "#C89A5A"),
      rr(-14, -3, 28, 6, 3),
      ctx.fill(),
      (ctx.fillStyle = "#8A6A3A"),
      rr(10, -4, 8, 8, 2),
      ctx.fill(),
      ctx.restore());
  }
  {
    const l = t.pl[4];
    (drawCrystalShape(l.x + 20, l.y - 10, 0.9), drawCrystalShape(l.x + 34, l.y - 8, 0.6));
  }
  {
    const l = t.pl[9];
    ctx.fillStyle = "#F7C844";
    for (let t = 0; t < 6; t++) circ(l.x + 30 + 8 * t, l.y - 4, 4);
    for (let t = 0; t < 3; t++) circ(l.x + 38 + 8 * t, l.y - 10, 4);
    (barrelShape(l.x + 108, l.y - 26, 24, !1),
      (ctx.fillStyle = "#8A5A40"),
      rr(l.x + 132, l.y - 20, 20, 20, 3),
      ctx.fill());
  }
  for (const l of t.stal) {
    if (
      ((ctx.fillStyle = "#4A3C8E"),
      ctx.beginPath(),
      ctx.moveTo(l.x - 20, l.y0 - 20),
      ctx.lineTo(l.x + 20, l.y0 - 20),
      ctx.lineTo(l.x + 12, l.y0 - 10),
      ctx.lineTo(l.x - 12, l.y0 - 8),
      ctx.closePath(),
      ctx.fill(),
      (ctx.fillStyle = "#5A4AA0"),
      rr(l.x - 22, l.y0 - 26, 44, 8, 4),
      ctx.fill(),
      "gone" === l.st)
    )
      continue;
    const t = "shake" === l.st ? 2 * Math.sin(60 * T) : 0;
    ((ctx.fillStyle = "#9A6BE0"),
      ctx.beginPath(),
      ctx.moveTo(l.x - 10 + t, l.y - 14),
      ctx.lineTo(l.x + t, l.y + 12),
      ctx.lineTo(l.x + 10 + t, l.y - 14),
      ctx.fill(),
      (ctx.fillStyle = "#C9B2F3"),
      ctx.beginPath(),
      ctx.moveTo(l.x - 10 + t, l.y - 14),
      ctx.lineTo(l.x + t, l.y + 12),
      ctx.lineTo(l.x - 2 + t, l.y - 14),
      ctx.fill());
  }
  ((ctx.strokeStyle = "#A9A3C8"), (ctx.lineWidth = 5), (ctx.lineCap = "round"));
  const l = 322,
    e = t.H - 6;
  (ctx.beginPath(),
    ctx.moveTo(l, e - 46),
    ctx.lineTo(l, e - 6),
    ctx.moveTo(304, e - 16),
    ctx.quadraticCurveTo(l, e + 6, 340, e - 16),
    ctx.moveTo(313, e - 38),
    ctx.lineTo(331, e - 38),
    ctx.stroke(),
    ctx.beginPath(),
    ctx.arc(l, e - 50, 5, 0, 6.283),
    ctx.stroke(),
    (ctx.fillStyle = "rgba(94,170,232,.8)"),
    ctx.beginPath(),
    ctx.moveTo(-OX - 40, t.H + 300));
  for (let l = -OX - 40; l <= W + OX + 40; l += 8) ctx.lineTo(l, t.water + 2.5 * Math.sin(0.05 * l + 2 * T));
  (ctx.lineTo(W + OX + 40, t.H + 300), ctx.fill(), (ctx.fillStyle = "rgba(205,238,255,.7)"));
  for (let l = -OX; l < W + OX; l += 44)
    (rr(l + ((16 * T) % 44) * 0.4, t.water + 8, 18, 2.4, 1.2), ctx.fill());
  for (const l of [60, 200])
    ((ctx.fillStyle = "rgba(169,221,248,.35)"), circ(l, t.water + 6, 14), drawCrystalShape(l, t.water, 0.8));
  ((ctx.fillStyle = "#fff"),
    (ctx.font = "700 10px Roboto,Arial,sans-serif"),
    (ctx.textAlign = "center"),
    ctx.fillText("wyjście ▶", 324, 72),
    ctx.fillText("◀", 12, 672),
    (ctx.textAlign = "left"));
}
function pirateStone(t) {
  ((ctx.fillStyle = "#5A4398"),
    ctx.beginPath(),
    ctx.moveTo(t.x, t.y + 4),
    ctx.lineTo(t.x + t.w, t.y + 4),
    ctx.lineTo(t.x + 0.7 * t.w, t.y + 60),
    ctx.lineTo(t.x + 0.4 * t.w, t.y + 44),
    ctx.lineTo(t.x + 10, t.y + 30),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#7458B6"),
    ctx.beginPath(),
    ctx.moveTo(t.x + 4, t.y + 6),
    ctx.lineTo(t.x + 0.4 * t.w, t.y + 6),
    ctx.lineTo(t.x + 0.36 * t.w, t.y + 30),
    ctx.lineTo(t.x + 12, t.y + 24),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#B4C84A"),
    rr(t.x - 4, t.y - 4, t.w + 8, 10, 5),
    ctx.fill(),
    (ctx.fillStyle = "#D9E67A"),
    rr(t.x - 1, t.y - 4, t.w + 2, 3.5, 1.7),
    ctx.fill());
  for (let l = t.x + 6; l < t.x + t.w; l += 17) (rr(l, t.y + 3, 5, 4 + ((7 * l) % 8), 2.5), ctx.fill());
}
function buildPagoda(t) {
  const l = mkVert("pagoda", t, {
      title: "✦ Pałac pagody ✦",
      labCol: "rgba(194,80,126,.92)",
      water: 772,
      chestId: "vault",
      tipK: "palace",
      tip: "Pałac pagody! Huśtawki się urywają, a półki jeżdżą. Gdzieś wysoko ukryto złoty klucz…",
      key: { x: 38, y: 58, got: chestsOpen.includes("keyS"), id: "keyS" },
      label: (t) => (t.key.got ? "✦ Pałac pagody · masz złoty klucz ✦" : "✦ Pałac pagody ✦"),
    }),
    e = (t, e, c, o) => {
      const i = { x: t, y: e, w: c, t: o || "shelf" };
      return (l.pl.push(i), i);
    };
  (e(-40, 740, 200, "floor"),
    e(250, 740, 150, "floor"),
    e(196, 680, 70),
    e(272, 612, 92, "cabinet"),
    l.drops.push(DROP(148, 546, 60)),
    e(18, 482, 98),
    l.spikes.push({ x: 58, y: 482, w: 24 }));
  const c = e(150, 412, 84);
  (l.cps.push({ p: c, x: 160 }),
    l.drops.push(DROP(270, 346, 56)),
    e(146, 276, 76),
    l.spikes.push({ x: 178, y: 276, w: 20 }),
    e(26, 210, 84),
    l.movs.push({ x0: 112, x: 112, y: 146, w: 58, ax: 84, sp: 1.4, ph: 0, dx: 0, dy: 0, t: "shelf" }),
    e(10, 80, 58),
    e(232, 110, 160, "dais"),
    (l.chestX = 316),
    (l.chestY = 110),
    (l.chestOpen = chestsOpen.includes("vault")));
  for (const [t, e] of [
    [60, 716],
    [230, 656],
    [316, 588],
    [178, 522],
    [40, 458],
    [100, 458],
    [192, 388],
    [298, 322],
    [160, 252],
    [68, 186],
    [142, 122],
    [36, 108],
  ])
    l.cheese.push({ x: t, y: e, got: !1 });
  return (
    (l.cp = { x: 30, y: 740 - P.h }),
    l.edges.push(
      { side: "L", y0: 720, y1: 745, fn: () => slGo(() => slBackDoor(t)) },
      { side: "R", y0: 90, y1: 112, fn: () => slGo(() => slBackDoor(t)) },
    ),
    (l.propsFn = (t) => {
      (pStandLantern(20, 740),
        pStandLantern(330, 740, 0.9),
        pVase(36, 480, 0.85),
        pBonsai(214, 410),
        pFanTea(276, 610),
        pScrolls(36, 208),
        pStandLantern(244, 110, 0.8),
        (ctx.fillStyle = "#C8433E"),
        rr(262, 107, 116, 4, 1),
        ctx.fill(),
        (ctx.fillStyle = "#E8B04A"),
        rr(262, 107, 116, 1.4, 0.7),
        ctx.fill());
      for (const t of [280, 352])
        ((ctx.fillStyle = "rgba(169,221,248,.3)"), circ(t, 98, 12), drawCrystalShape(t, 98, 0.8));
      for (const [l, e] of [
        [190, 1],
        [236, 0.8],
      ])
        pBigLotus(l, t.water + 4, e);
      for (const [l, e] of [
        [170, 0.8],
        [220, 0.9],
      ])
        pLily(l, t.water + 12, e);
    }),
    l
  );
}
function pagodaBG(t) {
  const l = ctx.createLinearGradient(0, 0, 0, VH);
  (l.addColorStop(0, "#E9D3EE"),
    l.addColorStop(0.6, "#D9C2E6"),
    l.addColorStop(1, "#E8CFE2"),
    (ctx.fillStyle = l),
    ctx.fillRect(0, 0, VW, VH));
  const e = 0.3 * -t.cam.y;
  (ctx.save(), ctx.translate(VW / 2 - 180, e + 60), ctx.save(), (ctx.globalAlpha = 0.55));
  for (const [t, l, e] of [
    [80, 440, 1],
    [270, 410, 2],
    [170, 580, 3],
  ])
    (ctx.save(), ctx.translate(t - 60, l - 60), thicket(60, 60, 91 * e, 1.3), ctx.restore());
  (ctx.restore(), (ctx.fillStyle = "rgba(248,236,246,.75)"));
  for (const [t, l, e] of [
    [40, 500, 120],
    [230, 470, 150],
    [120, 640, 180],
  ])
    ell(t, l, e / 2, 16);
  ctx.fillStyle = "rgba(232,170,200,.55)";
  for (const [t, l] of [
    [30, 300],
    [330, 520],
    [60, 700],
  ])
    sakCanopy(t, l, 1.1, ["#E9B6CF", "#F2CADD", "#DDA0C0"]);
  (ctx.restore(), (ctx.fillStyle = "rgba(255,236,244,.8)"));
  for (let t = 0; t < 12; t++) {
    const l = (53 * t + 12 * T * ((t % 3) + 1)) % VW,
      e = (97 * t + 18 * T * ((t % 2) + 1)) % VH;
    (ctx.save(), ctx.translate(l, e), ctx.rotate(T + t), ell(0, 0, 3, 1.8), ctx.restore());
  }
}
function pagodaBack(t) {
  ((ctx.fillStyle = "rgba(96,64,72,.10)"), ctx.fillRect(-OX - 40, t.cam.y - 40, W + 2 * OX + 80, VH + 80));
  const l = -OX - 40,
    e = W + OX + 40,
    c = "#7A4A2E",
    o = "#5E3620",
    i = "#E8B04A";
  for (const [c, o] of [
    [l, 14],
    [346, e],
  ]) {
    ((ctx.fillStyle = "#F3E4CC"),
      ctx.fillRect(c, -200, o - c, t.H + 400),
      (ctx.strokeStyle = "rgba(185,130,82,.45)"),
      (ctx.lineWidth = 2));
    for (let l = -180; l < t.H + 200; l += 26)
      (ctx.beginPath(), ctx.moveTo(c, l), ctx.lineTo(o, l), ctx.stroke());
    for (let l = c + 13; l < o; l += 13)
      (ctx.beginPath(), ctx.moveTo(l, -200), ctx.lineTo(l, t.H + 200), ctx.stroke());
  }
  for (const l of [8, 352]) {
    ((ctx.fillStyle = c), rr(l - 9, -200, 18, t.H + 400, 2), ctx.fill(), (ctx.fillStyle = i));
    for (let e = 0; e < t.H; e += 180) (rr(l - 11, e, 22, 10, 2), ctx.fill());
  }
  ((ctx.fillStyle = o),
    ctx.fillRect(l, -400, e - l, 350),
    (ctx.fillStyle = c),
    ctx.fillRect(l, -56, e - l, 22),
    (ctx.fillStyle = i),
    ctx.fillRect(l, -36, e - l, 3));
  for (let t = -20; t < 400; t += 90) goldCloud(t + 30, -68, 0.75);
  {
    const t = 180,
      l = 60;
    ((ctx.fillStyle = c),
      circ(t, l, 64),
      (ctx.fillStyle = "#F6E6F0"),
      circ(t, l, 56),
      ctx.save(),
      ctx.beginPath(),
      ctx.arc(t, l, 56, 0, 6.283),
      ctx.clip(),
      (ctx.fillStyle = "#DDC2E2"),
      rr(t - 14, l, 28, 60, 2),
      ctx.fill(),
      ctx.beginPath(),
      ctx.moveTo(t - 26, l + 2),
      ctx.lineTo(t + 26, l + 2),
      ctx.lineTo(t, l - 14),
      ctx.closePath(),
      ctx.fill(),
      rr(t - 9, l - 26, 18, 12, 2),
      ctx.fill(),
      ctx.beginPath(),
      ctx.moveTo(t - 18, l - 24),
      ctx.lineTo(t + 18, l - 24),
      ctx.lineTo(t, l - 38),
      ctx.closePath(),
      ctx.fill(),
      (ctx.strokeStyle = "#7A4A3A"),
      (ctx.lineWidth = 2.4),
      ctx.beginPath(),
      ctx.moveTo(t - 60, l - 30),
      ctx.quadraticCurveTo(t - 30, l - 36, t - 4, l - 10),
      ctx.stroke());
    for (const [e, c] of [
      [t - 48, l - 34],
      [t - 34, l - 30],
      [t - 20, l - 22],
      [t - 8, l - 14],
      [t - 40, l - 24],
    ])
      blossom(e, c, 3.8);
    (ctx.restore(),
      (ctx.strokeStyle = c),
      (ctx.lineWidth = 3),
      ctx.beginPath(),
      ctx.moveTo(t - 56, l),
      ctx.lineTo(t + 56, l),
      ctx.moveTo(t, l - 56),
      ctx.lineTo(t, l + 56),
      ctx.stroke());
  }
  {
    const t = 236,
      l = -10;
    ((ctx.fillStyle = "#6B3A22"),
      rr(t, l, 128, 100, 6),
      ctx.fill(),
      (ctx.strokeStyle = i),
      (ctx.lineWidth = 2.4),
      ctx.strokeRect(t + 5, l + 5, 118, 90),
      goldCloud(t + 28, l + 28, 0.55),
      goldCloud(t + 96, l + 76, 0.6),
      (ctx.lineWidth = 6),
      (ctx.lineCap = "round"),
      ctx.beginPath(),
      ctx.moveTo(t + 18, l + 84),
      ctx.bezierCurveTo(t + 46, l + 30, t + 72, l + 92, t + 92, l + 44),
      ctx.quadraticCurveTo(t + 100, l + 26, t + 110, l + 24),
      ctx.stroke(),
      (ctx.fillStyle = i),
      ell(t + 110, l + 24, 9, 6, -0.3),
      (ctx.fillStyle = "#6B3A22"),
      circ(t + 113, l + 22, 1.4));
  }
  for (const [t, l, e] of [
    [40, 150, 0.8],
    [322, 250, 0.7],
    [60, 380, 0.75],
  ])
    bigLantern(t, l, e);
  for (const t of [110, 250]) pSmallLantern(t, 18);
  for (const [t, l] of [
    [338, 390],
    [24, 620],
  ])
    ((ctx.strokeStyle = i),
      (ctx.lineWidth = 2),
      ctx.beginPath(),
      ctx.moveTo(t - 14, l),
      ctx.lineTo(t + 14, l),
      ctx.stroke(),
      (ctx.fillStyle = "#F7E4EA"),
      ctx.beginPath(),
      ctx.moveTo(t - 12, l + 2),
      ctx.lineTo(t + 12, l + 2),
      ctx.lineTo(t + 12, l + 70),
      ctx.lineTo(t, l + 80),
      ctx.lineTo(t - 12, l + 70),
      ctx.closePath(),
      ctx.fill(),
      blossom(t, l + 28, 5, "#E07A9E", "#F7C844"),
      blossom(t - 4, l + 48, 3, "#F2A8C2"),
      blossom(t + 5, l + 42, 2.6, "#F2A8C2"));
  {
    const t = 316,
      l = 560;
    ((ctx.fillStyle = c), rr(t, l, 40, 80, 3), ctx.fill(), (ctx.fillStyle = o));
    for (let e = 0; e < 3; e++) (rr(t + 3, l + 4 + 25 * e, 34, 20, 2), ctx.fill());
    for (let e = 0; e < 3; e++) pScrolls(t + 5, l + 22 + 25 * e);
  }
  ((ctx.fillStyle = "#4B8FB8"), ctx.fillRect(l, t.water + 30, e - l, 300));
}
function pagodaPlat(t) {
  const l = "#E8B04A";
  if ("floor" !== t.t)
    if ("dais" !== t.t) {
      if ("cabinet" === t.t) {
        ((ctx.fillStyle = "#7A4A2E"), rr(t.x, t.y, t.w, 60, 3), ctx.fill(), (ctx.fillStyle = "#8E5A38"));
        for (let l = 0; l < 3; l++)
          for (let e = 0; e < 2; e++)
            (rr(t.x + 4 + (l * (t.w - 8)) / 3, t.y + 8 + 24 * e, (t.w - 8) / 3 - 3, 20, 2), ctx.fill());
        ((ctx.strokeStyle = l), (ctx.lineWidth = 1.4));
        for (let l = 0; l < 3; l++)
          for (let e = 0; e < 2; e++)
            (ctx.beginPath(),
              ctx.arc(
                t.x + 4 + (l * (t.w - 8)) / 3 + ((t.w - 8) / 3 - 3) / 2,
                t.y + 18 + 24 * e,
                3,
                0,
                6.283,
              ),
              ctx.stroke());
        return (
          (ctx.fillStyle = "#C98A4E"),
          rr(t.x - 4, t.y - 3, t.w + 8, 9, 3),
          ctx.fill(),
          (ctx.fillStyle = "#E0A868"),
          rr(t.x - 4, t.y - 3, t.w + 8, 3, 1.5),
          void ctx.fill()
        );
      }
      ((ctx.fillStyle = "#7A3E28"),
        rr(t.x + 6, t.y + 18, 8, 14, 2),
        ctx.fill(),
        rr(t.x + t.w - 14, t.y + 18, 8, 14, 2),
        ctx.fill(),
        ctx.beginPath(),
        ctx.moveTo(t.x + 4, t.y + 18),
        ctx.quadraticCurveTo(t.x + 10, t.y + 32, t.x + 22, t.y + 18),
        ctx.fill(),
        ctx.beginPath(),
        ctx.moveTo(t.x + t.w - 22, t.y + 18),
        ctx.quadraticCurveTo(t.x + t.w - 10, t.y + 32, t.x + t.w - 4, t.y + 18),
        ctx.fill(),
        meander(t.x, t.y + 6, t.w, 13),
        (ctx.fillStyle = "#C98A4E"),
        rr(t.x - 4, t.y, t.w + 8, 8, 3),
        ctx.fill(),
        (ctx.fillStyle = "#A9C45A"),
        rr(t.x - 4, t.y - 4, t.w + 8, 7, 3.5),
        ctx.fill());
      for (let l = t.x; l < t.x + t.w; l += 13) (rr(l, t.y + 1, 4, 3 + ((7 * l) % 6), 2), ctx.fill());
      ((ctx.fillStyle = "#D2E27E"), rr(t.x - 2, t.y - 4, t.w + 4, 2.6, 1.3), ctx.fill());
      for (let l = t.x + 6; l < t.x + t.w - 6; l += 22) grass(l, t.y - 2, 0.5, "#7FA84A");
    } else {
      ((ctx.fillStyle = "#8A4E2E"),
        ctx.fillRect(t.x, t.y + 6, t.w, 70),
        (ctx.fillStyle = "#C98A4E"),
        rr(t.x, t.y - 2, t.w, 10, 2),
        ctx.fill(),
        (ctx.fillStyle = "#E0A868"),
        rr(t.x, t.y - 2, t.w, 3, 1),
        ctx.fill(),
        meander(t.x + 4, t.y + 12, t.w - 8, 12),
        (ctx.fillStyle = "#C8433E"));
      for (let e = 0; e < 4; e++)
        ((ctx.fillStyle = e % 2 ? "#B23A36" : "#C8433E"),
          ctx.fillRect(t.x + 30 - 6 * e, t.y + 28 + 12 * e, 50 + 12 * e, 12),
          (ctx.fillStyle = l),
          ctx.fillRect(t.x + 30 - 6 * e, t.y + 28 + 12 * e, 50 + 12 * e, 1.5));
    }
  else {
    ((ctx.fillStyle = "#8A4E2E"),
      ctx.fillRect(t.x, t.y + 6, t.w, 60),
      (ctx.fillStyle = "#C98A4E"),
      rr(t.x, t.y - 2, t.w, 10, 2),
      ctx.fill(),
      (ctx.fillStyle = "#E0A868"),
      rr(t.x, t.y - 2, t.w, 3, 1),
      ctx.fill(),
      meander(t.x + 4, t.y + 12, t.w - 8, 12),
      (ctx.fillStyle = "#A0623C"));
    for (let l = t.x + 20; l < t.x + t.w - 6; l += 30) (rr(l, t.y - 20, 5, 20, 1.5), ctx.fill());
    (rr(t.x + 16, t.y - 22, t.w - 26, 4, 2), ctx.fill(), (ctx.fillStyle = l));
    for (let l = t.x + 20; l < t.x + t.w - 6; l += 30) circ(l + 2.5, t.y - 23, 2.4);
  }
}
function pagodaFront(t) {
  ((ctx.fillStyle = "rgba(95,176,216,.88)"), ctx.beginPath(), ctx.moveTo(-OX - 40, t.H + 300));
  for (let l = -OX - 40; l <= W + OX + 40; l += 8) ctx.lineTo(l, t.water + 2 * Math.sin(0.05 * l + 2 * T));
  (ctx.lineTo(W + OX + 40, t.H + 300), ctx.fill(), (ctx.fillStyle = "rgba(220,242,255,.6)"));
  for (let l = -OX; l < W + OX; l += 44)
    (rr(l + ((14 * T) % 44) * 0.5, t.water + 10, 16, 2.2, 1.1), ctx.fill());
  for (let l = 0; l < 4; l++)
    koi(
      ((((22 * T * (l % 2 ? 1 : -1) + 120 * l) % 440) + W + 80) % 440) - 40,
      t.water + 20 + 8 * l,
      l % 2 ? 1 : -1,
      ["#F2A23C", "#F6F0E6", "#E86E5C"][l % 3],
    );
  ((ctx.fillStyle = "#fff"),
    (ctx.font = "700 10px Roboto,Arial,sans-serif"),
    (ctx.textAlign = "center"),
    ctx.fillText("wyjście ▶", 324, 70),
    ctx.fillText("◀", 12, 712),
    (ctx.textAlign = "left"));
}
function updStal(t, l) {
  for (const e of t.stal)
    "hang" === e.st && Math.abs(P.x + P.w / 2 - e.x) < 26 && P.y > e.y && P.y - e.y < 240
      ? ((e.st = "shake"), (e.t = 0.45))
      : "shake" === e.st
        ? ((e.t -= l), e.t <= 0 && ((e.st = "fall"), (e.vy = 0)))
        : "fall" === e.st
          ? ((e.vy += 1300 * l),
            (e.y += e.vy * l),
            Math.abs(P.x + P.w / 2 - e.x) < 13 && P.y < e.y + 4 && P.y + P.h > e.y - 26 && slDie("stal"),
            e.y > t.water && ((e.st = "gone"), (e.t = 3), burst(e.x, t.water, 8, "#BDE6FB", 90, 300, 60)))
          : "gone" === e.st && ((e.t -= l), e.t <= 0 && ((e.st = "hang"), (e.y = e.y0)));
}
let cave = null;
const CW = 1680,
  CH = 560;
function barrelShape(t, l, e, c) {
  ((ctx.fillStyle = "#8A5A40"),
    rr(t, l, e, 0.9 * e, 0.25 * e),
    ctx.fill(),
    (ctx.fillStyle = "#A9714F"),
    rr(t + 3, l + 2, e - 6, 0.9 * e - 4, 0.2 * e),
    ctx.fill(),
    (ctx.fillStyle = "#5E3A2A"),
    rr(t, l + 0.18 * e, e, 4, 2),
    ctx.fill(),
    rr(t, l + 0.62 * e, e, 4, 2),
    ctx.fill(),
    c &&
      ((ctx.fillStyle = "#F2EAD8"),
      circ(t + e / 2, l + 0.42 * e, 5),
      rr(t + e / 2 - 3.5, l + 0.44 * e, 7, 4, 1.5),
      ctx.fill(),
      (ctx.fillStyle = "#5E3A2A"),
      circ(t + e / 2 - 2, l + 0.42 * e, 1.3),
      circ(t + e / 2 + 2, l + 0.42 * e, 1.3)));
}
function mouseSkull(t, l, e) {
  ((ctx.fillStyle = "#F2EAD8"),
    circ(t - 7 * e, l - 7 * e, 5 * e),
    circ(t + 7 * e, l - 7 * e, 5 * e),
    circ(t, l, 8 * e),
    rr(t - 4.5 * e, l + 4 * e, 9 * e, 5 * e, 2 * e),
    ctx.fill(),
    (ctx.fillStyle = "#3E2A40"),
    circ(t - 3 * e, l - 1 * e, 2 * e),
    circ(t + 3 * e, l - 1 * e, 2 * e),
    (ctx.strokeStyle = "#F2EAD8"),
    (ctx.lineWidth = 2.6 * e),
    (ctx.lineCap = "round"),
    ctx.beginPath(),
    ctx.moveTo(t - 12 * e, l + 12 * e),
    ctx.lineTo(t + 12 * e, l + 20 * e),
    ctx.moveTo(t + 12 * e, l + 12 * e),
    ctx.lineTo(t - 12 * e, l + 20 * e),
    ctx.stroke());
}
function pirateFlag(t, l, e, c) {
  ((ctx.fillStyle = "#5E3A2A"),
    rr(t - 1.5 * e, l, 3 * e, 70 * e, 1),
    ctx.fill(),
    (ctx.fillStyle = c || "#8E3A5E"),
    ctx.beginPath(),
    ctx.moveTo(t, l + 3 * e));
  const o = 52 * e,
    i = 34 * e;
  for (let c = 0; c <= 6; c++) ctx.lineTo(t + (o * c) / 6, l + 3 * e + 2 * Math.sin(3 * T + c) * e);
  (ctx.lineTo(t + o, l + 3 * e + i),
    ctx.lineTo(t + 0.8 * o, l + 3 * e + i - 6 * e),
    ctx.lineTo(t + 0.6 * o, l + 3 * e + i),
    ctx.lineTo(t + 0.35 * o, l + 3 * e + i - 5 * e),
    ctx.lineTo(t, l + 3 * e + i),
    ctx.closePath(),
    ctx.fill(),
    mouseSkull(t + 0.5 * o, l + 15 * e, 0.75 * e));
}
function drawPirateDoor(t) {
  const l = t.y;
  ((ctx.fillStyle = "#5E3A2A"),
    rr(326, l - 40, 26, 40, 4),
    ctx.fill(),
    (ctx.fillStyle = "#1E1A3A"),
    archPath(339, l, 12, 18),
    ctx.fill(),
    (ctx.fillStyle = "rgba(255,214,120,.25)"),
    circ(339, l - 14, 10),
    pirateFlag(302, l - 92, 0.8),
    (ctx.strokeStyle = "#7E6A60"),
    (ctx.lineWidth = 1.4),
    ctx.beginPath(),
    ctx.moveTo(330, l - 40),
    ctx.lineTo(330, l - 28),
    ctx.stroke(),
    (ctx.fillStyle = C.woodD),
    rr(324, l - 28, 12, 16, 3),
    ctx.fill(),
    (ctx.fillStyle = "#FFD866"),
    rr(327, l - 25, 6, 10, 2),
    ctx.fill(),
    t.t > 0 &&
      ((ctx.strokeStyle = "#fff"),
      (ctx.lineWidth = 3),
      ctx.beginPath(),
      ctx.arc(P.x + P.w / 2, P.y - 14, 8, -1.57, 6.283 * Math.min(1, t.t / 0.5) - 1.57),
      ctx.stroke()));
}
function drawGateSign(t, l, e) {
  ((ctx.fillStyle = C.woodD),
    rr(t - 2, l - 30, 4, 30, 1.5),
    ctx.fill(),
    (ctx.font = "700 7.5px Roboto,Arial,sans-serif"));
  const c = ctx.measureText(e).width + 12;
  ((ctx.fillStyle = C.wood),
    rr(t - c / 2, l - 44, c, 16, 4),
    ctx.fill(),
    (ctx.fillStyle = "#FFF4E0"),
    (ctx.textAlign = "center"),
    (ctx.textBaseline = "middle"),
    ctx.fillText(e, t, l - 36),
    (ctx.textAlign = "left"));
}
