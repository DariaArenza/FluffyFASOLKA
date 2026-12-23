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
