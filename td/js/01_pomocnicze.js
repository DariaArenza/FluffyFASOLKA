// 01_pomocnicze.js — funkcje skopiowane z Fasolki (bez zmian), których używa silnik TD
// Źródła: js/01 (rng, rr, circ, ell), js/12 (rope), js/12b (stoneL), js/18c (shard, shipHull, shipLantern), js/23 (barrelShape, mouseSkull, pirateFlag), js/38 (glMixAny), js/30 (glHex)
function rng(t) {
  return (
    (t = (Math.abs(Math.floor(t)) % 2147483646) + 1),
    () => (t = (16807 * t) % 2147483647) / 2147483647
  );
}
function rr(t, l, e, c, o) {
  ((o = Math.max(0, Math.min(o, e / 2, c / 2))),
    ctx.beginPath(),
    ctx.moveTo(t + o, l),
    ctx.arcTo(t + e, l, t + e, l + c, o),
    ctx.arcTo(t + e, l + c, t, l + c, o),
    ctx.arcTo(t, l + c, t, l, o),
    ctx.arcTo(t, l, t + e, l, o),
    ctx.closePath());
}
function circ(t, l, e) {
  (ctx.beginPath(), ctx.arc(t, l, Math.max(0, e), 0, 2 * Math.PI), ctx.fill());
}
function ell(t, l, e, c, o) {
  (ctx.beginPath(), ctx.ellipse(t, l, Math.max(0, e), Math.max(0, c), o || 0, 0, 2 * Math.PI), ctx.fill());
}
function rope(t, l, e, c, o) {
  ((ctx.lineCap = "round"),
    (ctx.strokeStyle = "#A97F58"),
    (ctx.lineWidth = o || 2.8),
    ctx.beginPath(),
    ctx.moveTo(t, l),
    ctx.lineTo(e, c),
    ctx.stroke());
  const i = Math.hypot(e - t, c - l),
    a = (e - t) / i,
    r = (c - l) / i;
  ((ctx.strokeStyle = "#D9B68C"), (ctx.lineWidth = 1.1), ctx.beginPath());
  for (let e = 3; e < i - 2; e += 4.5) {
    const c = t + a * e,
      o = l + r * e;
    (ctx.moveTo(c - 1.3 * r - 1.1 * a, o + 1.3 * a - 1.1 * r),
      ctx.lineTo(c + 1.3 * r + 1.1 * a, o - 1.3 * a + 1.1 * r));
  }
  ctx.stroke();
}
function stoneL(t, l, e) {
  ((ctx.fillStyle = "#8E88B8"),
    rr(t - 7 * e, l - 4 * e, 14 * e, 4 * e, 1),
    ctx.fill(),
    rr(t - 2.5 * e, l - 14 * e, 5 * e, 10 * e, 1),
    ctx.fill(),
    rr(t - 7 * e, l - 17 * e, 14 * e, 3 * e, 1),
    ctx.fill(),
    rr(t - 5 * e, l - 26 * e, 10 * e, 9 * e, 2),
    ctx.fill(),
    (ctx.fillStyle = "rgba(255,224,138,.25)"),
    circ(t, l - 21.5 * e, 10 * e),
    (ctx.fillStyle = "#FFE08A"),
    rr(t - 3 * e, l - 24 * e, 6 * e, 5 * e, 1),
    ctx.fill(),
    (ctx.fillStyle = "#6F6A9A"),
    ctx.beginPath(),
    ctx.moveTo(t - 10 * e, l - 25 * e),
    ctx.lineTo(t, l - 33 * e),
    ctx.lineTo(t + 10 * e, l - 25 * e),
    ctx.closePath(),
    ctx.fill(),
    circ(t, l - 34 * e, 1.8 * e));
}
function shard(t, l, e) {
  ((ctx.fillStyle = "#A9DDF8"),
    ctx.beginPath(),
    ctx.moveTo(t - 2 * e, l),
    ctx.lineTo(t, l - 7 * e),
    ctx.lineTo(t + 2 * e, l),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#E2F5FF"),
    ctx.beginPath(),
    ctx.moveTo(t - 2 * e, l),
    ctx.lineTo(t, l - 7 * e),
    ctx.lineTo(t, l),
    ctx.closePath(),
    ctx.fill());
}
function shipHull(t, l, e) {
  (ctx.save(),
    ctx.translate(t, l),
    ctx.scale(e, 1),
    (ctx.fillStyle = "#5E3A2A"),
    ctx.beginPath(),
    ctx.moveTo(0, -30),
    ctx.lineTo(60, -40),
    ctx.quadraticCurveTo(70, -10, 56, 14),
    ctx.lineTo(0, 20),
    ctx.closePath(),
    ctx.fill(),
    (ctx.strokeStyle = "#7A4C36"),
    (ctx.lineWidth = 2));
  for (let t = -24; t < 16; t += 8)
    (ctx.beginPath(), ctx.moveTo(0, t), ctx.lineTo(60, t - 8 + 0.2 * (t + 24)), ctx.stroke());
  ((ctx.fillStyle = "#2A1E3A"),
    circ(30, -12, 6),
    (ctx.fillStyle = "#C08A2C"),
    (ctx.lineWidth = 1.6),
    (ctx.strokeStyle = "#C08A2C"),
    ctx.beginPath(),
    ctx.arc(30, -12, 7, 0, 6.283),
    ctx.stroke(),
    (ctx.fillStyle = "#3A3A4A"),
    rr(34, -15, 16, 6, 3),
    ctx.fill(),
    ctx.restore());
}
function shipLantern(t, l) {
  ((ctx.strokeStyle = "#7E6A60"),
    (ctx.lineWidth = 1.2),
    ctx.beginPath(),
    ctx.moveTo(t, l - 26),
    ctx.lineTo(t, l - 10),
    ctx.stroke(),
    (ctx.fillStyle = "rgba(255,214,120,.25)"),
    circ(t, l, 16),
    (ctx.fillStyle = "#3E3250"),
    rr(t - 7, l - 10, 14, 3, 1.5),
    ctx.fill(),
    rr(t - 6, l + 9, 12, 3, 1.5),
    ctx.fill(),
    (ctx.fillStyle = "#FFD866"),
    rr(t - 5, l - 7, 10, 16, 3),
    ctx.fill(),
    (ctx.strokeStyle = "#3E3250"),
    (ctx.lineWidth = 1),
    ctx.strokeRect(t - 5, l - 7, 10, 16));
}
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
function glMixAny(a, b, u) {
  const P2 = (c) => ("#" === c[0] ? glHex(c) : c.slice(c.indexOf("(") + 1, -1).split(",").map(Number)),
    x = P2(a),
    y = P2(b);
  return "rgb(" + x.slice(0, 3).map((v, i) => Math.round(v + (y[i] - v) * u)).join(",") + ")";
}
function glHex(c) {
  return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
}
