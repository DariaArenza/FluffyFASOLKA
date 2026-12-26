// 01_pomocnicze.js — funkcje skopiowane z Fasolki (bez zmian), których używa silnik TD
// Źródła: js/01 (rng, rr, circ, ell), js/12 (rope), js/18c (shard, shipHull, shipLantern), js/23 (barrelShape, mouseSkull, pirateFlag), js/38 (glMixAny), js/30 (glHex)
function rng(t) {
  return ((t = (Math.abs(Math.floor(t)) % 2147483646) + 1), () => (t = (16807 * t) % 2147483647) / 2147483647);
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
