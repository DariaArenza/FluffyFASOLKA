// 01_ksztalty_rosliny.js — pomocnicze kształty (rr, circ, ell) i drobne rośliny: lawenda, kwiatki, paprocie, wisteria, trawa
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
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
function leaf(t, l, e, c, o, i) {
  (ctx.save(),
    ctx.translate(t, l),
    ctx.rotate(o),
    (ctx.fillStyle = i),
    ctx.beginPath(),
    ctx.moveTo(0, 0),
    ctx.quadraticCurveTo(0.45 * e, -c, e, 0),
    ctx.quadraticCurveTo(0.45 * e, c, 0, 0),
    ctx.fill(),
    (ctx.strokeStyle = "rgba(255,255,255,.14)"),
    (ctx.lineWidth = 1),
    ctx.beginPath(),
    ctx.moveTo(0.1 * e, 0),
    ctx.lineTo(0.85 * e, 0),
    ctx.stroke(),
    ctx.restore());
}
function lavender(t, l, e, c, o, i) {
  (ctx.save(),
    ctx.translate(t, l),
    ctx.rotate(c),
    (ctx.strokeStyle = i || C.stem),
    (ctx.lineWidth = 1.6),
    ctx.beginPath(),
    ctx.moveTo(0, 0),
    ctx.lineTo(0, -e),
    ctx.stroke(),
    (ctx.fillStyle = o || C.lav));
  for (let t = 0; t < 6; t++) ell(t % 2 ? 2 : -2, 0.45 * -e - t * e * 0.1, 2.4, 3.2, t % 2 ? 0.5 : -0.5);
  (ell(0, -e - 1, 2, 3), ctx.restore());
}
function flower(t, l, e, c, o) {
  ctx.fillStyle = c || "#fff";
  for (let c = 0; c < 5; c++) {
    const o = 1.2566 * c - 1.57;
    circ(t + Math.cos(o) * e, l + Math.sin(o) * e, 0.75 * e);
  }
  ((ctx.fillStyle = o || C.cheese), circ(t, l, 0.55 * e));
}
function archPath(t, l, e, c) {
  (ctx.beginPath(),
    ctx.moveTo(t - e, l),
    ctx.lineTo(t - e, l - c),
    ctx.arc(t, l - c, e, Math.PI, 0),
    ctx.lineTo(t + e, l),
    ctx.closePath());
}
function archWall(t, l, e, c, o) {
  (ctx.beginPath(), ctx.rect(t, l, e, c));
  const i = e / o,
    a = 0.6 * i;
  for (let e = 0; e < o; e++) {
    const o = t + e * i + (i - a) / 2,
      r = l + 0.25 * c + a / 2;
    (ctx.moveTo(o, l + c),
      ctx.lineTo(o, r),
      ctx.arc(o + a / 2, r, a / 2, Math.PI, 0),
      ctx.lineTo(o + a, l + c),
      ctx.closePath());
  }
  (ctx.fill("evenodd"), rr(t - 5, l - 7, e + 10, 10, 4), ctx.fill());
}
function tleaf(t, l, e, c, o, i, a) {
  (ctx.save(),
    ctx.translate(t, l),
    ctx.rotate(o),
    (ctx.fillStyle = i),
    ctx.beginPath(),
    ctx.moveTo(0, 0),
    ctx.quadraticCurveTo(0.38 * e, 1.15 * -c, e, 0),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = a),
    ctx.beginPath(),
    ctx.moveTo(0, 0),
    ctx.quadraticCurveTo(0.38 * e, 1.15 * c, e, 0),
    ctx.closePath(),
    ctx.fill(),
    ctx.restore());
}
function bush(t, l, e, c, o, i) {
  i = i || 5;
  const a = 0.05 * Math.sin(1.3 * T + 0.07 * t);
  for (let r = 0; r < i; r++)
    tleaf(t, l, (18 + (r % 2) * 7) * e, 6 * e, c + 0.42 * (r - (i - 1) / 2) + a, o[0], o[1]);
}
function fern(t, l, e, c, o) {
  (ctx.save(),
    ctx.translate(t, l),
    ctx.rotate(c + 0.04 * Math.sin(1.1 * T + t)),
    (ctx.strokeStyle = o),
    (ctx.lineWidth = 1.4),
    ctx.beginPath(),
    ctx.moveTo(0, 0),
    ctx.quadraticCurveTo(0.5 * e, 0.22 * -e, e, 0),
    ctx.stroke(),
    (ctx.fillStyle = o));
  for (let t = 0.12; t < 0.97; t += 0.085) {
    const l = e * t,
      c = 0.44 * -e * t * (1 - t),
      o = 5.5 * (1 - t) + 1.6;
    (ell(l, c - 0.5 * o, o, 1.5, -0.9), ell(l, c + 0.5 * o, o, 1.5, 0.9));
  }
  ctx.restore();
}
function wisteria(t, l, e, c, o) {
  const i = 2 * Math.sin(1.2 * T + 0.1 * t);
  ((ctx.strokeStyle = "#6E8F7A"),
    (ctx.lineWidth = 1.2),
    ctx.beginPath(),
    ctx.moveTo(t, l),
    ctx.lineTo(t + i, l + 0.3 * e),
    ctx.stroke());
  for (let a = 0; a < 9; a++) {
    const r = a / 8,
      x = 3.4 * (1 - 0.65 * r);
    ((ctx.fillStyle = a % 2 ? c : o), circ(t + i * r + (a % 2 ? 1.6 : -1.6) * (1 - r), l + 3 + r * e, x));
  }
}
function grass(t, l, e, c) {
  ((ctx.fillStyle = c), ctx.beginPath());
  for (let c = -2; c <= 2; c++) {
    const o = (7 + ((37 * (c + 5)) % 5)) * e;
    (ctx.moveTo(t + 2.4 * c - 1.6, l),
      ctx.lineTo(t + 3.2 * c + 0.8 * Math.sin(1.5 * T + t), l - o),
      ctx.lineTo(t + 2.4 * c + 1.6, l));
  }
  ctx.fill();
}
function shroomG(t, l, e, c) {
  ((ctx.fillStyle = "#EDE5D6"),
    rr(t - 2 * e, l - 8 * e, 4 * e, 8 * e, 1.5 * e),
    ctx.fill(),
    (ctx.fillStyle = c || C.shroom),
    ctx.beginPath(),
    ctx.ellipse(t, l - 8 * e, 7 * e, 5.5 * e, 0, Math.PI, 6.283),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#fff"),
    circ(t - 2 * e, l - 10.5 * e, 1.3 * e),
    circ(t + 2.5 * e, l - 9.5 * e, 1 * e));
}
function pebble(t, l, e) {
  ((ctx.fillStyle = e), ell(t, l - 2, 4, 2.6));
}
