// 15_pokoje_drzwi.js — wchodzenie do pokoi, drzwi, szyldy, dekoracje pokoi (koi, lotos, latarnie)
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
let room = null,
  trans = null;
const RF = 230,
  RSH = [
    { x: 40, y: 158, w: 78 },
    { x: 242, y: 150, w: 78 },
  ];
function enterRoom(t) {
  if (!trans)
    if ("shop" !== t.kind) {
      if ("cave" !== t.kind)
        return "rare" === t.kind
          ? hasKey()
            ? void slGo(() => enterSL(buildChamber(1 === BI ? "S" : "L", t)))
            : (tip("rarelock", "Te drzwi otwiera tylko złoty klucz z poziomu specjalnego na szczycie mapy."),
              ftx.push({ x: P.x + 12, y: P.y - 12, t: 0, s: "Potrzebny klucz!" }),
              void (t.cool = 1.6))
          : void (t.vault
              ? slGo(() => enterSL(buildPagoda(t)))
              : slGo(() => enterSL(1 === BI ? buildKoi(t) : buildHeather(t))));
      slGo(() => enterSL(buildPirate(t)));
    } else slGo(() => enterSL(buildShop(t)));
}
function goldCloud(t, l, e) {
  ((ctx.fillStyle = "#E8B04A"),
    circ(t - 10 * e, l, 7 * e),
    circ(t, l - 4 * e, 9 * e),
    circ(t + 11 * e, l, 7 * e),
    rr(t - 17 * e, l, 34 * e, 6 * e, 3 * e),
    ctx.fill(),
    (ctx.fillStyle = "#C98A2E"),
    circ(t, l - 4 * e, 3.5 * e),
    (ctx.strokeStyle = "#C98A2E"),
    (ctx.lineWidth = 1.4 * e),
    ctx.beginPath(),
    ctx.arc(t - 10 * e, l, 3.5 * e, 0, 4),
    ctx.stroke(),
    ctx.beginPath(),
    ctx.arc(t + 11 * e, l, 3.5 * e, 3, 7),
    ctx.stroke());
}
function meander(t, l, e, c) {
  ((ctx.fillStyle = "#7A3E28"),
    rr(t, l, e, c, 3),
    ctx.fill(),
    (ctx.strokeStyle = "#E8B04A"),
    (ctx.lineWidth = 1.6));
  for (let o = t + 6; o < t + e - 10; o += Math.max(18, (e - 12) / 3))
    (ctx.beginPath(),
      ctx.moveTo(o, l + c - 3),
      ctx.lineTo(o, l + 3),
      ctx.lineTo(o + 10, l + 3),
      ctx.lineTo(o + 10, l + c - 5),
      ctx.lineTo(o + 4, l + c - 5),
      ctx.lineTo(o + 4, l + 7),
      ctx.stroke());
}
function lattice(t, l, e, c) {
  ((ctx.fillStyle = "#F6E6CC"),
    ctx.fillRect(t, l, e, c),
    (ctx.strokeStyle = "#C08A58"),
    (ctx.lineWidth = 2),
    ctx.strokeRect(t + 2, l + 2, e - 4, c - 4));
  for (let o = 0; o < Math.floor(e / 26); o++)
    for (let e = 0; e < Math.floor(c / 26); e++) {
      const c = t + 6 + 26 * o,
        i = l + 6 + 26 * e;
      (ctx.strokeRect(c, i, 20, 20),
        ctx.beginPath(),
        ctx.moveTo(c + 10, i),
        ctx.lineTo(c + 10, i + 6),
        ctx.moveTo(c + 10, i + 20),
        ctx.lineTo(c + 10, i + 14),
        ctx.moveTo(c, i + 10),
        ctx.lineTo(c + 6, i + 10),
        ctx.moveTo(c + 20, i + 10),
        ctx.lineTo(c + 14, i + 10),
        ctx.stroke(),
        ctx.strokeRect(c + 6, i + 6, 8, 8));
    }
}
function bigLantern(t, l, e) {
  ((ctx.strokeStyle = "#7A3E28"),
    (ctx.lineWidth = 1.6),
    ctx.beginPath(),
    ctx.moveTo(t, -40),
    ctx.lineTo(t, l - 14 * e),
    ctx.stroke(),
    (ctx.fillStyle = "rgba(255,214,140,.28)"),
    circ(t, l, 28 * e),
    (ctx.fillStyle = "#7A3E28"),
    rr(t - 10 * e, l - 16 * e, 20 * e, 4 * e, 2),
    ctx.fill(),
    rr(t - 10 * e, l + 12 * e, 20 * e, 4 * e, 2),
    ctx.fill(),
    (ctx.fillStyle = "#FFF0CF"),
    rr(t - 14 * e, l - 13 * e, 28 * e, 26 * e, 9 * e),
    ctx.fill(),
    (ctx.strokeStyle = "#E8C08A"),
    (ctx.lineWidth = 1));
  for (let c = -1; c <= 1; c++)
    (ctx.beginPath(),
      ctx.moveTo(t + 8 * c * e, l - 12 * e),
      ctx.lineTo(t + 8 * c * e, l + 12 * e),
      ctx.stroke());
  (blossom(t, l, 5 * e, "#F0805A", "#E8B04A"),
    (ctx.strokeStyle = "#E8B04A"),
    (ctx.lineWidth = 2),
    ctx.beginPath(),
    ctx.moveTo(t, l + 16 * e),
    ctx.lineTo(t, l + 26 * e),
    ctx.stroke());
}
function koi(t, l, e, c) {
  (ctx.save(),
    ctx.translate(t, l),
    ctx.scale(e, 1),
    (ctx.fillStyle = c),
    ell(0, 0, 9, 3.6),
    ctx.beginPath(),
    ctx.moveTo(-8, 0),
    ctx.lineTo(-14, -4),
    ctx.lineTo(-14, 4),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#fff"),
    ell(2, 0, 3, 2),
    (ctx.fillStyle = "#2E2A36"),
    circ(6, -1, 0.9),
    ctx.restore());
}
function lotus(t, l, e) {
  ((ctx.fillStyle = "#7CC862"), ell(t, l + 2, 11 * e, 3.5 * e), (ctx.fillStyle = "#F7B6CF"));
  for (const [c, o] of [
    [-5, -0.6],
    [0, 0],
    [5, 0.6],
  ])
    (ctx.save(), ctx.translate(t + c * e, l), ctx.rotate(o), ell(0, -4 * e, 3 * e, 6 * e), ctx.restore());
  ((ctx.fillStyle = "#F9D3E3"), ell(t, l - 3 * e, 2.4 * e, 5 * e));
}
function drawKey(t, l, e) {
  (e && ((ctx.fillStyle = "rgba(255,226,120,.35)"), circ(t, l, 16 + 2 * Math.sin(3 * T))),
    ctx.save(),
    ctx.translate(t, l),
    ctx.rotate(-0.6),
    (ctx.strokeStyle = "#E8B04A"),
    (ctx.lineWidth = 3.4),
    ctx.beginPath(),
    ctx.arc(-7, 0, 5, 0, 6.283),
    ctx.stroke(),
    (ctx.lineCap = "round"),
    ctx.beginPath(),
    ctx.moveTo(-2, 0),
    ctx.lineTo(12, 0),
    ctx.moveTo(8, 0),
    ctx.lineTo(8, 4),
    ctx.moveTo(12, 0),
    ctx.lineTo(12, 5),
    ctx.stroke(),
    ctx.restore(),
    e &&
      ((ctx.fillStyle = "rgba(255,246,200,.9)"),
      circ(t + 12 + 3 * Math.sin(2 * T), l - 10, 1.4),
      circ(t - 12, l + 8 + 3 * Math.cos(2 * T), 1.2)));
}
function drawDoor(t) {
  if ("rare" === t.kind) return void drawRareDoor(t);
  if ("shop" === t.kind) return void drawShopSign(t);
  const l =
      Math.hypot(
        P.x + P.w / 2 - ("C" === t.side ? t.x : "L" === t.side ? 10 : 350),
        P.y + P.h / 2 - (t.y - 14),
      ) < 44,
    e = chestsOpen.includes(t.id);
  if ("C" === t.side)
    ((ctx.fillStyle = "#8E88B8"),
      rr(t.x - 22, t.y - 48, 44, 48, 6),
      ctx.fill(),
      (ctx.fillStyle = "#A39DCB"),
      rr(t.x - 24, t.y - 52, 48, 7, 3),
      ctx.fill(),
      (ctx.fillStyle = "#2A2040"),
      ctx.beginPath(),
      ctx.arc(t.x, t.y - 22, 15, 0, 6.283),
      ctx.fill(),
      ctx.fillRect(t.x - 15, t.y - 22, 30, 22),
      (ctx.fillStyle = "rgba(255,214,140,.22)"),
      circ(t.x, t.y - 16, 12));
  else {
    const l = "L" === t.side ? 10 : 350;
    ((ctx.fillStyle = C.stone),
      archPath(l, t.y, 19, 20),
      ctx.fill(),
      (ctx.fillStyle = "#241F45"),
      archPath(l, t.y, 13, 19),
      ctx.fill(),
      (ctx.fillStyle = "rgba(255,214,140,.2)"),
      circ(l, t.y - 12, 11));
  }
  (t.t > 0 &&
    ((ctx.strokeStyle = "#fff"),
    (ctx.lineWidth = 3),
    ctx.beginPath(),
    ctx.arc(P.x + P.w / 2, P.y - 14, 8, -1.57, 6.283 * Math.min(1, t.t / 0.5) - 1.57),
    ctx.stroke()),
    (t.near = l),
    (t.op = e));
}
function drawShopSign(t) {
  const l = t.y;
  ((t.near = !1),
    (t.op = !1),
    (ctx.fillStyle = "#7A4C36"),
    rr(30, l - 48, 5, 48, 2),
    ctx.fill(),
    (ctx.fillStyle = "#9A6648"),
    ctx.beginPath(),
    ctx.moveTo(56, l - 46),
    ctx.lineTo(16, l - 46),
    ctx.lineTo(6, l - 36),
    ctx.lineTo(16, l - 26),
    ctx.lineTo(56, l - 26),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#B07A56"),
    rr(16, l - 46, 40, 3, 1.5),
    ctx.fill(),
    ctx.save(),
    ctx.translate(36, l - 30),
    ctx.scale(0.26, 0.26),
    hatShape("cz_sliw"),
    ctx.restore(),
    (ctx.fillStyle = "#fff"),
    (ctx.font = "800 8px Roboto,Arial,sans-serif"),
    (ctx.textAlign = "center"),
    ctx.fillText("SKLEP", 36, l - 52),
    (ctx.textAlign = "left"),
    t.t > 0 &&
      ((ctx.strokeStyle = "#fff"),
      (ctx.lineWidth = 3),
      ctx.beginPath(),
      ctx.arc(P.x + P.w / 2, P.y - 14, 8, -1.57, 6.283 * Math.min(1, t.t / 0.5) - 1.57),
      ctx.stroke()));
}
function drawRareDoor(t) {
  const l = "C" === t.side ? t.x : "L" === t.side ? 10 : 350,
    e = t.y,
    c = hasKey();
  ((t.near = Math.hypot(P.x + P.w / 2 - l, P.y + P.h / 2 - (e - 14)) < 44),
    (t.op = chestsOpen.includes(t.id)),
    (ctx.fillStyle = "#E8B04A"),
    archPath(l, e, 17, 20),
    ctx.fill(),
    (ctx.fillStyle = "#8E3A5E"),
    archPath(l, e, 13, 19),
    ctx.fill(),
    (ctx.fillStyle = "#E8B04A"),
    circ(l, e - 16, 3.2),
    rr(l - 1.5, e - 15, 3, 7, 1),
    ctx.fill(),
    c && ((ctx.fillStyle = "rgba(255,226,120,.25)"), circ(l, e - 14, 16 + 2 * Math.sin(3 * T))),
    t.t > 0 &&
      ((ctx.strokeStyle = "#fff"),
      (ctx.lineWidth = 3),
      ctx.beginPath(),
      ctx.arc(P.x + P.w / 2, P.y - 14, 8, -1.57, 6.283 * Math.min(1, t.t / 0.5) - 1.57),
      ctx.stroke()));
}
function drawDoorCover(t) {
  const l = t.near,
    e = "C" === t.side ? t.x : "L" === t.side ? 10 : 350;
  if ((ctx.save(), (ctx.globalAlpha = l ? 0.25 : 1), "C" === t.side || 1 === BI))
    sakCanopy(e + ("L" === t.side ? 6 : "R" === t.side ? -6 : 0), t.y - 22, 1.25, [
      "#EBA9C9",
      "#F2C2D8",
      "#DD94BB",
    ]);
  else {
    for (let l = 0; l < 5; l++)
      tleaf(
        e - 12 + 6 * l,
        t.y - 38,
        32 - (l % 2) * 6,
        5,
        Math.PI / 2 + 0.06 * Math.sin(1.4 * T + l),
        l % 2 ? C.lw1 : C.lw2,
        l % 2 ? C.lw3 : C.lw1,
      );
    (wisteria(e - 8, t.y - 40, 22, C.lav, "#CBB7F2"), wisteria(e + 8, t.y - 40, 16, "#CBB7F2", C.lav));
  }
  ctx.restore();
  const c = up("comp") ? 2.4 : 1;
  !l &&
    !t.op &&
    ("rare" !== t.kind || hasKey()) &&
    Math.sin(2.2 * T + t.y) > 0.4 - 0.3 * c &&
    ((ctx.fillStyle = "rgba(255,246,200,.95)"),
    circ(e + ("R" === t.side ? -16 : 16), t.y - 20 + 4 * Math.sin(3 * T), 1.5 * c));
}
