// 20b_sklep_budynek.js — budynek sklepu na mapie, część 2: wygląd z zewnątrz (shopExt), witryna (vitrine), wnętrze (shopInt), główna funkcja drawShop4
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
function shopExt(t) {
  ((ctx.fillStyle = "#C9C3F0"), ctx.fillRect(-200, -300, 940, 900));
  const l = ctx.createLinearGradient(0, -100, 0, 270);
  (l.addColorStop(0, "#B7AEEA"),
    l.addColorStop(1, "#DCD8F7"),
    (ctx.fillStyle = l),
    ctx.fillRect(-200, -100, 940, 400),
    (ctx.fillStyle = "rgba(255,255,255,.75)"));
  for (const [t, l, e] of [
    [40, 120, 70],
    [110, 90, 40],
    [470, 100, 60],
    [520, 60, 40],
    [-20, 60, 50],
  ])
    ell(t, l, e / 2, 9);
  for (const [t, l, e] of [
    [18, 92, 26],
    [500, 68, 30],
    [488, 138, 22],
    [-40, 150, 30],
  ])
    ((ctx.fillStyle = "#A89BDA"),
      ctx.beginPath(),
      ctx.moveTo(t - e / 2, l),
      ctx.lineTo(t + e / 2, l),
      ctx.lineTo(t, l + 0.6 * e),
      ctx.closePath(),
      ctx.fill(),
      (ctx.fillStyle = "#C6BCEC"),
      rr(t - e / 2 - 2, l - 3, e + 4, 4, 2),
      ctx.fill());
  ((ctx.fillStyle = SHG.trD),
    ctx.beginPath(),
    ctx.moveTo(-20, 212),
    ctx.quadraticCurveTo(50, 204, 66, 150),
    ctx.quadraticCurveTo(76, 50, 84, -60),
    ctx.lineTo(456, -60),
    ctx.quadraticCurveTo(464, 50, 474, 150),
    ctx.quadraticCurveTo(490, 204, 560, 212),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = SHG.tr),
    ctx.beginPath(),
    ctx.moveTo(4, 212),
    ctx.quadraticCurveTo(64, 198, 80, 150),
    ctx.quadraticCurveTo(90, 50, 98, -60),
    ctx.lineTo(442, -60),
    ctx.quadraticCurveTo(450, 50, 460, 150),
    ctx.quadraticCurveTo(476, 198, 536, 212),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = SHG.trL),
    ctx.beginPath(),
    ctx.moveTo(92, 196),
    ctx.quadraticCurveTo(102, 100, 110, -40),
    ctx.lineTo(132, -40),
    ctx.quadraticCurveTo(120, 100, 116, 196),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = SHG.trD));
  for (const [t, l, e] of [
    [60, 200, 40],
    [480, 200, 44],
  ])
    (ctx.beginPath(),
      ctx.moveTo(t - e, 212),
      ctx.quadraticCurveTo(t, 190, t + e, 212),
      ctx.closePath(),
      ctx.fill());
  ((ctx.strokeStyle = SHG.trD), (ctx.lineWidth = 2), (ctx.lineCap = "round"));
  for (const [t, l, e] of [
    [115, 30, 60],
    [430, 20, 70],
    [440, 110, 60],
    [100, 110, 50],
    [160, 50, 40],
    [380, 60, 30],
    [150, 140, 40],
  ])
    (ctx.beginPath(), ctx.moveTo(t, l), ctx.quadraticCurveTo(t + 5, l + 0.5 * e, t - 2, l + e), ctx.stroke());
  ((ctx.fillStyle = SHG.trD), ell(380, 50, 6, 9), (ctx.fillStyle = "rgba(0,0,0,.25)"), ell(380, 51, 3, 5));
  for (let t = -80; t < 640; t += 50)
    (leafBlob(t - 10, ((7 * t) % 20) - 215, 52),
      leafBlob(t + 12, ((3 * t) % 20) - 150, 48),
      leafBlob(t, ((5 * t) % 20) - 90, 44),
      leafBlob(t + 25, ((3 * t) % 16) - 52, 40));
  for (let t = -60; t < 620; t += 46) leafBlob(t, ((7 * t) % 14) - 18, 34);
  for (const [t, l, e] of [
    [40, 10, 30],
    [120, 4, 32],
    [220, -4, 36],
    [330, -4, 36],
    [440, 4, 32],
    [520, 12, 30],
    [80, 30, 22],
    [480, 30, 22],
    [0, 40, 24],
    [560, 44, 24],
  ])
    leafBlob(t, l, e);
  for (const [t, l] of [
    [70, 90],
    [110, 60],
    [178, 40],
    [386, 50],
    [440, 80],
    [470, 58],
    [520, 96],
    [30, 70],
  ])
    drawVine({ x: t, y: 30, l: l, ph: t }, "#4E9E62", "#6CC07A");
  (islandBase(-40, 580, 214),
    grassLedge(-60, 207, 660, 30),
    grassLedge(180, 232, 180, 22),
    (ctx.fillStyle = SHG.woodD),
    rr(206, 92, 9, 116, 2),
    ctx.fill(),
    rr(325, 92, 9, 116, 2),
    ctx.fill(),
    (ctx.fillStyle = SHG.wood),
    rr(208, 92, 4, 116, 1),
    ctx.fill(),
    rr(327, 92, 4, 116, 1),
    ctx.fill(),
    (ctx.fillStyle = SHG.woodD),
    rr(178, 84, 184, 10, 3),
    ctx.fill(),
    (ctx.fillStyle = SHG.woodL),
    rr(178, 84, 184, 3, 1.5),
    ctx.fill(),
    (ctx.fillStyle = SHG.woodD),
    rr(186, 78, 168, 6, 2),
    ctx.fill());
  for (const [t, l] of [
    [211, -1],
    [330, 1],
  ])
    ((ctx.fillStyle = SHG.woodD),
      ctx.beginPath(),
      ctx.moveTo(t, 112),
      ctx.lineTo(t + 18 * l, 94),
      ctx.lineTo(t + 14 * l, 94),
      ctx.lineTo(t, 108),
      ctx.closePath(),
      ctx.fill());
  ((ctx.fillStyle = "#5E3A2A"),
    archPath(270, 210, 40, 72),
    ctx.fill(),
    (ctx.fillStyle = SHG.wood),
    archPath(270, 208, 35, 70),
    ctx.fill(),
    (ctx.strokeStyle = SHG.woodD),
    (ctx.lineWidth = 1.6));
  for (const t of [253, 270, 287]) (ctx.beginPath(), ctx.moveTo(t, 108), ctx.lineTo(t, 206), ctx.stroke());
  ((ctx.fillStyle = "#C08A2C"),
    rr(237, 150, 66, 4, 2),
    ctx.fill(),
    rr(237, 186, 66, 4, 2),
    ctx.fill(),
    (ctx.fillStyle = "#E8B04A"));
  for (const t of [242, 298]) for (const l of [152, 188]) circ(t, l, 1.4);
  ((ctx.fillStyle = "#5E3A2A"),
    circ(270, 128, 14),
    (ctx.fillStyle = "#CFC6F4"),
    circ(270, 128, 11),
    (ctx.fillStyle = "rgba(255,255,255,.5)"),
    ell(266, 124, 4, 2.6, -0.6),
    (ctx.strokeStyle = "#5E3A2A"),
    (ctx.lineWidth = 2),
    ctx.beginPath(),
    ctx.moveTo(259, 128),
    ctx.lineTo(281, 128),
    ctx.moveTo(270, 117),
    ctx.lineTo(270, 139),
    ctx.stroke(),
    (ctx.strokeStyle = "#E8B04A"),
    (ctx.lineWidth = 2.4),
    ctx.beginPath(),
    ctx.arc(270, 172, 6, 0, 6.283),
    ctx.stroke(),
    (ctx.fillStyle = "#C08A2C"),
    circ(270, 165, 2.6));
  for (let t = 0; t < 3; t++)
    ((ctx.fillStyle = t % 2 ? SHG.woodD : SHG.wood),
      rr(236 - 6 * t, 206 + 6 * t, 68 + 12 * t, 7, 2),
      ctx.fill(),
      (ctx.fillStyle = SHG.woodL),
      rr(236 - 6 * t, 206 + 6 * t, 68 + 12 * t, 2, 1),
      ctx.fill());
  (hatSign(270, 30, 84),
    purpleBanner(232, 96, 24, 46),
    purpleBanner(308, 96, 24, 46),
    hangLantern(190, 124, -1),
    hangLantern(350, 124, 1),
    leafyBush(110, 207, 1.1),
    leafyBush(200, 207, 0.9),
    leafyBush(350, 207, 0.95),
    leafyBush(470, 207, 0.9),
    leafyBush(20, 186, 0.7));
  for (const [t, l] of [
    [196, 1],
    [210, 0.8],
    [358, 1],
    [372, 0.8],
    [480, 1],
    [492, 0.8],
    [126, 0.8],
    [28, 0.7],
  ])
    daisy(t, 205, l);
  ((ctx.fillStyle = SHG.woodD),
    rr(386, 170, 32, 37, 3),
    ctx.fill(),
    (ctx.fillStyle = SHG.wood),
    rr(388, 172, 28, 33, 2),
    ctx.fill(),
    (ctx.strokeStyle = SHG.woodD),
    (ctx.lineWidth = 1.6),
    ctx.strokeRect(391, 175, 22, 27),
    (ctx.fillStyle = "#E8B04A"),
    rr(398, 180, 8, 4, 1),
    ctx.fill(),
    (ctx.fillStyle = SHG.woodD),
    rr(392, 154, 46, 16, 3),
    ctx.fill(),
    (ctx.fillStyle = SHG.woodL),
    rr(392, 154, 46, 4, 2),
    ctx.fill(),
    (ctx.fillStyle = "#C08A2C"),
    rr(398, 156, 4, 14, 1),
    ctx.fill(),
    rr(428, 156, 4, 14, 1),
    ctx.fill(),
    drawChestSmall(445, 207),
    shopExtPlants(t),
    shopExtMore(t),
    (ctx.fillStyle = SHG.woodD),
    rr(70, 140, 6, 68, 2),
    ctx.fill(),
    (ctx.fillStyle = SHG.wood),
    ctx.beginPath(),
    ctx.moveTo(52, 130),
    ctx.lineTo(96, 130),
    ctx.lineTo(108, 143),
    ctx.lineTo(96, 156),
    ctx.lineTo(52, 156),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = SHG.woodL),
    rr(52, 130, 44, 3, 1.5),
    ctx.fill(),
    (ctx.fillStyle = "#E9D6AE"),
    rr(56, 134, 36, 18, 3),
    ctx.fill(),
    ctx.save(),
    ctx.translate(74, 149),
    ctx.scale(0.36, 0.36));
  try {
    hatShape("cz_sliw");
  } catch (t) {}
  (ctx.restore(),
    (ctx.fillStyle = SHG.woodD),
    ctx.beginPath(),
    ctx.moveTo(96, 139),
    ctx.lineTo(103, 143),
    ctx.lineTo(96, 147),
    ctx.closePath(),
    ctx.fill());
}
function drawChestSmall(t, l) {
  (ctx.save(), ctx.translate(t, l), ctx.scale(0.62, 0.62), drawChest(0, 0, !1, 1), ctx.restore());
}
function vitrine(t, l, e) {
  ((ctx.fillStyle = "rgba(40,20,30,.25)"),
    ell(t, l + 2, 30, 4),
    (ctx.fillStyle = SHG.woodD),
    rr(t - 27, l - 16, 54, 16, 3),
    ctx.fill(),
    (ctx.fillStyle = SHG.wood),
    rr(t - 25, l - 15, 50, 12, 2),
    ctx.fill(),
    (ctx.fillStyle = "#C08A2C"),
    rr(t - 27, l - 18, 54, 4, 2),
    ctx.fill(),
    (ctx.fillStyle = "#E9D6AE"),
    rr(t - 8, l - 12, 16, 7, 2),
    ctx.fill(),
    ctx.save(),
    ctx.translate(t, l - 6),
    ctx.scale(0.16, 0.16));
  try {
    hatShape("cz_sliw");
  } catch (t) {}
  if (
    (ctx.restore(),
    (ctx.fillStyle = "#7A4CB4"),
    rr(t - 16, l - 26, 32, 8, 4),
    ctx.fill(),
    (ctx.fillStyle = "#9C6CD0"),
    rr(t - 14, l - 26, 28, 4, 2),
    ctx.fill(),
    e)
  ) {
    (ctx.save(), ctx.translate(t, l - 26), ctx.scale(0.46, 0.46));
    try {
      hatShape(e);
    } catch (t) {}
    ctx.restore();
  } else
    ((ctx.fillStyle = "rgba(255,255,255,.35)"),
      (ctx.font = "800 16px Roboto,Arial,sans-serif"),
      (ctx.textAlign = "center"),
      (ctx.textBaseline = "middle"),
      ctx.fillText("?", t, l - 40),
      (ctx.textAlign = "left"));
  ((ctx.fillStyle = "rgba(214,236,255,.22)"),
    rr(t - 23, l - 64, 46, 46, 4),
    ctx.fill(),
    (ctx.strokeStyle = "#E8B04A"),
    (ctx.lineWidth = 1.8),
    ctx.strokeRect(t - 23, l - 64, 46, 46),
    (ctx.fillStyle = "#C08A2C"),
    rr(t - 25, l - 67, 50, 5, 2),
    ctx.fill(),
    (ctx.fillStyle = "#E8B04A"),
    circ(t, l - 70, 3),
    ctx.save(),
    (ctx.globalAlpha = 0.55),
    (ctx.fillStyle = "#FFFFFF"),
    ctx.beginPath(),
    ctx.moveTo(t - 18, l - 60),
    ctx.lineTo(t - 12, l - 60),
    ctx.lineTo(t - 20, l - 24),
    ctx.lineTo(t - 22, l - 30),
    ctx.closePath(),
    ctx.fill(),
    ctx.beginPath(),
    ctx.moveTo(t - 6, l - 60),
    ctx.lineTo(t - 4, l - 60),
    ctx.lineTo(t - 12, l - 24),
    ctx.lineTo(t - 14, l - 24),
    ctx.closePath(),
    ctx.fill(),
    ctx.restore());
}
function shopInt(t) {
  const l = -200;
  ((ctx.fillStyle = "#4A3028"),
    ctx.fillRect(l, -300, 940, 1300),
    (ctx.fillStyle = "#8A5A44"),
    ctx.beginPath(),
    ctx.moveTo(0, 210),
    ctx.lineTo(0, 70),
    ctx.quadraticCurveTo(270, -50, 540, 70),
    ctx.lineTo(540, 210),
    ctx.closePath(),
    ctx.fill(),
    ctx.save(),
    ctx.clip(),
    (ctx.strokeStyle = "#7A4C3A"),
    (ctx.lineWidth = 1.4));
  for (let t = 8; t < 540; t += 17) (ctx.beginPath(), ctx.moveTo(t, 210), ctx.lineTo(t, -20), ctx.stroke());
  ((ctx.fillStyle = "rgba(255,220,160,.12)"),
    ell(270, 120, 240, 90),
    ctx.restore(),
    (ctx.fillStyle = "#5E3E72"),
    rr(130, 118, 200, 92, 6),
    ctx.fill(),
    (ctx.fillStyle = "#6E4A86"));
  for (let t = 136; t < 328; t += 14) (rr(t, 118, 7, 92, 3), ctx.fill());
  ((ctx.fillStyle = SHG.woodD),
    rr(126, 112, 208, 8, 3),
    ctx.fill(),
    (ctx.fillStyle = "#C08A2C"),
    circ(126, 116, 3),
    circ(334, 116, 3));
  const e = ctx.createRadialGradient(230, 110, 4, 230, 150, 120);
  (e.addColorStop(0, "rgba(255,236,190,.35)"),
    e.addColorStop(1, "rgba(255,236,190,0)"),
    (ctx.fillStyle = e),
    ctx.fillRect(110, 100, 240, 110),
    hangLantern(40, 98, 1),
    (ctx.fillStyle = SHG.woodD),
    rr(24, 70, 30, 4, 2),
    ctx.fill(),
    rr(36, 70, 4, 14, 1),
    ctx.fill(),
    purpleBanner(86, 58, 26, 52),
    (ctx.fillStyle = SHG.woodD),
    rr(48, 128, 62, 80, 3),
    ctx.fill(),
    (ctx.fillStyle = SHG.wood),
    rr(46, 124, 66, 7, 2),
    ctx.fill(),
    (ctx.fillStyle = SHG.woodL),
    rr(46, 124, 66, 2, 1),
    ctx.fill());
  for (let t = 0; t < 3; t++)
    for (let l = 0; l < 2; l++)
      ((ctx.fillStyle = "#9A6648"),
        rr(52 + 29 * l, 134 + 23 * t, 26, 19, 2),
        ctx.fill(),
        (ctx.fillStyle = "#E8B04A"),
        circ(65 + 29 * l, 143 + 23 * t, 2));
  (sPot(60, 124, 0.8, [SHG.l3, SHG.l1]),
    (ctx.fillStyle = SHG.purp),
    rr(90, 110, 14, 14, 4),
    ctx.fill(),
    rr(93, 106, 8, 5, 2),
    ctx.fill(),
    (ctx.fillStyle = SHG.purpL),
    rr(92, 113, 3, 8, 1),
    ctx.fill(),
    (ctx.strokeStyle = "#C9A57A"),
    (ctx.lineWidth = 0.8),
    ctx.beginPath(),
    ctx.moveTo(128, 40),
    ctx.lineTo(122, 82),
    ctx.moveTo(128, 40),
    ctx.lineTo(134, 82),
    ctx.stroke(),
    (ctx.fillStyle = "#C98A5E"),
    rr(119, 82, 18, 10, 4),
    ctx.fill(),
    bush(128, 82, 0.55, -Math.PI / 2, [SHG.l3, SHG.l1], 7));
  for (const t of [-1, 1]) drawVine({ x: 128 + 7 * t, y: 90, l: 30, ph: t }, "#4E9E62", "#6CC07A");
  ((ctx.fillStyle = SHG.woodD), rr(140, 40, 6, 74, 2), ctx.fill(), rr(246, 40, 6, 74, 2), ctx.fill());
  const c = (t, l, e) => {
    ((ctx.fillStyle = SHG.woodD),
      rr(t, l, e, 6, 2),
      ctx.fill(),
      (ctx.fillStyle = SHG.woodL),
      rr(t, l, e, 2, 1),
      ctx.fill());
  };
  (c(138, 44, 116),
    c(138, 70, 116),
    c(138, 96, 116),
    (ctx.fillStyle = SHG.purp),
    rr(150, 32, 16, 12, 2),
    ctx.fill(),
    (ctx.fillStyle = SHG.purpL),
    rr(152, 28, 12, 5, 2),
    ctx.fill(),
    sBottle(178, 44, 12, "#B07FE8"),
    sBooks(190, 44, 3, 1));
  {
    const t = 236,
      l = 30;
    ((ctx.fillStyle = "#E3A52C"),
      circ(t, l, 8),
      (ctx.fillStyle = "#6E9F5A"),
      ell(t - 3, l - 2, 3, 2.4),
      ell(t + 3, l + 3, 2.4, 2),
      (ctx.strokeStyle = "#C08A2C"),
      (ctx.lineWidth = 1.6),
      ctx.beginPath(),
      ctx.arc(t, l, 10, -2.6, 0.4),
      ctx.stroke(),
      (ctx.fillStyle = "#C08A2C"),
      rr(t - 1, l + 9, 2, 5, 1),
      ctx.fill(),
      rr(t - 5, l + 13, 10, 2, 1),
      ctx.fill());
  }
  (sBooks(144, 70, 4, 3),
    sJar(188, 70, 10, "#B48AE6"),
    sBottle(204, 70, 12, "#6E5CC8"),
    sBooks(214, 70, 3, 5));
  for (let t = 0; t < 3; t++)
    ((ctx.fillStyle = "#E9DCC4"),
      rr(146 + 2 * t, 90 - 5 * t, 24, 5, 2.5),
      ctx.fill(),
      (ctx.fillStyle = "#C9B48E"),
      circ(170 + 2 * t, 92.5 - 5 * t, 2.6));
  ((ctx.fillStyle = "#2E2A36"),
    rr(184, 86, 9, 10, 2),
    ctx.fill(),
    (ctx.strokeStyle = "#F4F1EA"),
    (ctx.lineWidth = 1),
    ctx.beginPath(),
    ctx.moveTo(188, 86),
    ctx.quadraticCurveTo(194, 78, 198, 72),
    ctx.stroke(),
    (ctx.fillStyle = "#F4F1EA"),
    ell(198, 73, 2, 5, 0.6),
    sBooks(206, 96, 4, 2));
  {
    const t = 285,
      l = 66;
    ((ctx.fillStyle = SHG.woodD), circ(t, l, 34), (ctx.fillStyle = SHG.wood), circ(t, l, 31));
    const e = ctx.createLinearGradient(0, l - 28, 0, l + 28);
    (e.addColorStop(0, "#B7AEEA"),
      e.addColorStop(1, "#DCD8F7"),
      (ctx.fillStyle = e),
      circ(t, l, 27),
      ctx.save(),
      ctx.beginPath(),
      ctx.arc(t, l, 27, 0, 6.283),
      ctx.clip(),
      (ctx.fillStyle = "#fff"),
      ell(t - 8, l + 12, 14, 5));
    for (const [e, c, o] of [
      [t - 10, l - 2, 16],
      [t + 12, l + 8, 12],
    ])
      ((ctx.fillStyle = "#A89BDA"),
        ctx.beginPath(),
        ctx.moveTo(e - o / 2, c),
        ctx.lineTo(e + o / 2, c),
        ctx.lineTo(e, c + 0.6 * o),
        ctx.closePath(),
        ctx.fill());
    (ctx.restore(),
      (ctx.strokeStyle = SHG.woodD),
      (ctx.lineWidth = 2),
      ctx.beginPath(),
      ctx.moveTo(t - 27, l),
      ctx.lineTo(t + 27, l),
      ctx.moveTo(t, l - 27),
      ctx.lineTo(t, l + 27),
      ctx.stroke(),
      ctx.beginPath(),
      ctx.arc(t, l, 13, 0, 6.283),
      ctx.stroke(),
      c(258, 100, 54),
      sPot(272, 100, 0.6, [SHG.l3, SHG.l1]),
      daisy(296, 100, 0.8),
      daisy(302, 100, 0.7));
  }
  ((ctx.strokeStyle = SHG.woodL),
    (ctx.lineWidth = 3),
    ctx.beginPath(),
    ctx.moveTo(330, 40),
    ctx.lineTo(318, 207),
    ctx.moveTo(346, 40),
    ctx.lineTo(336, 207),
    ctx.stroke(),
    (ctx.lineWidth = 2));
  for (let t = 0; t < 9; t++) {
    const l = t / 9;
    (ctx.beginPath(),
      ctx.moveTo(329 - 11 * l, 52 + 150 * l),
      ctx.lineTo(345 - 10 * l, 52 + 150 * l),
      ctx.stroke());
  }
  (c(352, 86, 96),
    hangLantern(372, 70, 1),
    (ctx.fillStyle = SHG.woodD),
    rr(364, 40, 18, 4, 2),
    ctx.fill(),
    sJar(398, 86, 10, "#7CC27E"),
    sBooks(408, 86, 3, 4),
    sCrystal(440, 86, 0.75, "#B28AF0", "#E4D6FF"),
    hatSign(470, 30, 70));
  {
    const t = Object.keys(HS.disc)
      .filter((t) => HD[t])
      .sort((t, l) => hatVal(l) - hatVal(t))
      .slice(0, 3);
    for (let l = 0; l < 3; l++) vitrine(172 + 58 * l, 207, t[l] || null);
  }
  ((ctx.fillStyle = SHG.woodD),
    rr(366, 160, 130, 48, 3),
    ctx.fill(),
    (ctx.fillStyle = SHG.wood),
    rr(370, 166, 122, 40, 2),
    ctx.fill(),
    (ctx.strokeStyle = SHG.woodD),
    (ctx.lineWidth = 1.2));
  for (const t of [400, 462]) (ctx.beginPath(), ctx.moveTo(t, 166), ctx.lineTo(t, 206), ctx.stroke());
  (sqNew(424, 156, 1.15, { fit: BI ? 1 : 0, happy: shopNear4(t) === "sq" }),
    (ctx.fillStyle = SHG.woodL),
    rr(360, 154, 142, 9, 3),
    ctx.fill(),
    (ctx.fillStyle = "#C08A62"),
    rr(360, 154, 142, 3, 1.5),
    ctx.fill(),
    (ctx.fillStyle = SHG.purp),
    ctx.beginPath(),
    ctx.moveTo(414, 163),
    ctx.lineTo(446, 163),
    ctx.lineTo(446, 188),
    ctx.lineTo(430, 197),
    ctx.lineTo(414, 188),
    ctx.closePath(),
    ctx.fill(),
    ctx.save(),
    ctx.translate(430, 182),
    ctx.scale(0.26, 0.26));
  try {
    hatShape("cz_sliw");
  } catch (t) {}
  (ctx.restore(),
    (ctx.fillStyle = "#F2E6CF"),
    rr(372, 140, 22, 14, 2),
    ctx.fill(),
    (ctx.strokeStyle = "#8A6A4A"),
    (ctx.lineWidth = 0.8));
  for (let t = 0; t < 3; t++)
    (ctx.beginPath(), ctx.moveTo(375, 144 + 3 * t), ctx.lineTo(391, 144 + 3 * t), ctx.stroke());
  ((ctx.fillStyle = "#E8B04A"),
    ell(404, 152, 5, 2),
    ctx.beginPath(),
    ctx.arc(404, 151, 4, Math.PI, 0),
    ctx.fill(),
    (ctx.fillStyle = SHG.woodD),
    rr(470, 132, 28, 22, 3),
    ctx.fill(),
    (ctx.fillStyle = SHG.wood),
    rr(472, 134, 24, 18, 2),
    ctx.fill(),
    (ctx.fillStyle = SHG.purp),
    rr(476, 118, 18, 14, 3),
    ctx.fill(),
    sPot(512, 207, 0.9, [SHG.l3, SHG.l1]),
    daisy(506, 186, 0.8),
    daisy(518, 184, 0.9),
    (ctx.fillStyle = SHG.woodD),
    rr(-40, 205, 620, 8, 2),
    ctx.fill(),
    (ctx.fillStyle = SHG.wood),
    rr(-40, 205, 620, 3, 1.5),
    ctx.fill(),
    (ctx.fillStyle = "#7A4CB4"),
    rr(176, 207, 170, 8, 3),
    ctx.fill(),
    (ctx.fillStyle = "#9C6CD0"),
    rr(180, 208, 162, 5, 2),
    ctx.fill(),
    grassLedge(-60, 213, 660, 36),
    (ctx.strokeStyle = SHG.trD),
    (ctx.lineWidth = 18),
    ctx.beginPath(),
    ctx.moveTo(-4, 214),
    ctx.lineTo(-4, 66),
    ctx.quadraticCurveTo(270, -64, 544, 66),
    ctx.lineTo(544, 214),
    ctx.stroke(),
    (ctx.strokeStyle = SHG.tr),
    (ctx.lineWidth = 8),
    ctx.beginPath(),
    ctx.moveTo(-14, 214),
    ctx.lineTo(-14, 62),
    ctx.quadraticCurveTo(270, -78, 554, 62),
    ctx.lineTo(554, 214),
    ctx.stroke(),
    (ctx.fillStyle = SHG.tr),
    ctx.fillRect(l, -300, 176, 520),
    ctx.fillRect(564, -300, 176, 520));
  {
    const t = ctx.createLinearGradient(0, 220, 0, 480);
    (t.addColorStop(0, "#C9C3F0"),
      t.addColorStop(1, "#DCD8F7"),
      (ctx.fillStyle = t),
      ctx.fillRect(l, 222, 940, 900),
      (ctx.fillStyle = "rgba(255,255,255,.7)"),
      ell(-60, 330, 80, 12),
      ell(560, 360, 90, 12));
  }
  (islandBase(-40, 580, 220), grassLedge(-60, 213, 660, 30));
  for (let t = -80; t < 640; t += 50)
    (leafBlob(t - 10, ((7 * t) % 20) - 215, 52),
      leafBlob(t + 12, ((3 * t) % 20) - 150, 48),
      leafBlob(t, ((5 * t) % 20) - 90, 44),
      leafBlob(t + 25, ((3 * t) % 16) - 56, 40));
  for (let t = -60; t < 620; t += 40) leafBlob(t, ((7 * t) % 14) - 48, 28);
  for (const [t, l] of [
    [60, 40],
    [130, 26],
    [200, 34],
    [340, 30],
    [420, 44],
    [500, 36],
  ])
    drawVine({ x: t, y: 10, l: l, ph: t }, "#4E9E62", "#6CC07A");
  (leafyBush(8, 207, 1),
    daisy(14, 204, 1),
    daisy(26, 206, 0.8),
    leafyBush(532, 207, 1),
    shopIntPlants(t),
    shopIntMore(t));
}
function drawShop4(t) {
  const l = shopK();
  (ctx.save(),
    ctx.scale(l, l),
    ctx.translate(-t.cam.x, -t.cam.y),
    t.fade < 1 && shopExt(t),
    t.fade > 0 && (ctx.save(), (ctx.globalAlpha = t.fade), shopInt(t), ctx.restore()),
    t.dead <= 0 && drawMouse());
  for (const t of parts)
    ((ctx.globalAlpha = Math.max(0, t.life / t.max)), (ctx.fillStyle = t.c), circ(t.x, t.y, t.r));
  ctx.globalAlpha = 1;
  for (let l = 0; l < 8; l++) {
    const e = ((83 * l + 10 * t.t) % 600) - 30,
      c = 40 + ((41 * l) % 140) + 6 * Math.sin(2 * t.t + l),
      o = 0.4 + 0.4 * Math.sin(3 * t.t + l);
    ((ctx.fillStyle = `rgba(255,240,170,${0.3 * o})`),
      circ(e, c, 5),
      (ctx.fillStyle = `rgba(255,246,200,${o})`),
      circ(e, c, 1.4));
  }
  if (t.inside && "sq" === shopNear4(t)) {
    ctx.font = "700 8px Roboto,Arial,sans-serif";
    const t = "Witaj! Wymienię czapki na ulepszenia!",
      l = ctx.measureText(t).width + 16;
    ((ctx.fillStyle = "rgba(255,253,248,.96)"),
      rr(424 - l / 2, 92, l, 18, 9),
      ctx.fill(),
      (ctx.fillStyle = "#6B5A8E"),
      (ctx.textAlign = "center"),
      (ctx.textBaseline = "middle"),
      ctx.fillText(t, 424, 101),
      (ctx.textAlign = "left"));
  }
  ctx.restore();
  const e = t.label(t);
  ctx.font = "800 11px Roboto,Arial,sans-serif";
  const c = ctx.measureText(e).width + 26;
  ((ctx.fillStyle = t.labCol),
    rr(VW / 2 - c / 2, 50, c, 22, 11),
    ctx.fill(),
    (ctx.fillStyle = "#fff"),
    (ctx.textAlign = "center"),
    (ctx.textBaseline = "middle"),
    ctx.fillText(e, VW / 2, 61),
    (ctx.textAlign = "left"),
    drawTouchPad(),
    drawActUI(),
    drawTipOnly());
}
