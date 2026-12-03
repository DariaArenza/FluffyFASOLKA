// 19_wisnia_rysunki.js — wiśniowy ogród: pasy, wzór seigaiha, wyspy, czerwony most, wiatraczek, klify, boki
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
function lavBand(t) {
  if ("swing" === t.t || "beam" === t.t) return;
  const l = t.x + 4,
    e = t.w - 8,
    c = t.y + 6,
    o = "ground" === t.t ? 15 : 12;
  if (!(e < 20)) {
    ((ctx.fillStyle = "#625EAA"),
      rr(l, c, e, o, 3),
      ctx.fill(),
      ctx.save(),
      ctx.beginPath(),
      ctx.rect(l, c, e, o),
      ctx.clip(),
      (ctx.strokeStyle = "#7C78C2"),
      (ctx.lineWidth = 1.2));
    for (let t = l - o; t < l + e + o; t += 10)
      (ctx.beginPath(),
        ctx.moveTo(t, c),
        ctx.lineTo(t + o, c + o),
        ctx.moveTo(t + o, c),
        ctx.lineTo(t, c + o),
        ctx.stroke());
    ctx.restore();
    for (let t = l + 14; t < l + e - 8; t += 30) {
      const l = c + o / 2,
        e = 0.5 + 0.5 * Math.sin(2 * T + t);
      ((ctx.fillStyle = `rgba(169,221,248,${0.25 * e})`),
        circ(t, l, 6),
        (ctx.fillStyle = "#A9DDF8"),
        ctx.beginPath(),
        ctx.moveTo(t, l - 4),
        ctx.lineTo(t + 3, l),
        ctx.lineTo(t, l + 4),
        ctx.lineTo(t - 3, l),
        ctx.closePath(),
        ctx.fill(),
        (ctx.fillStyle = "#E2F5FF"),
        ctx.beginPath(),
        ctx.moveTo(t, l - 4),
        ctx.lineTo(t - 3, l),
        ctx.lineTo(t, l),
        ctx.closePath(),
        ctx.fill());
    }
    ((ctx.fillStyle = "#4A4690"), rr(l, c + o - 1, e, 2.4, 1.2), ctx.fill());
  }
}
function seigaiha(t, l, e, c, o, i) {
  ((i = i || 7),
    ctx.save(),
    ctx.beginPath(),
    ctx.rect(t, l, e, c),
    ctx.clip(),
    (ctx.strokeStyle = o),
    (ctx.lineWidth = 1.3));
  for (let o = 0; o * i * 0.62 < c + i; o++) {
    const c = l + o * i * 0.62;
    for (let l = t - 2 * i + (o % 2) * i; l < t + e + i; l += 2 * i)
      for (const t of [i, 0.66 * i, 0.33 * i])
        (ctx.beginPath(), ctx.arc(l, c + i, t, Math.PI, 0), ctx.stroke());
  }
  ctx.restore();
}
function drawIsleSak(t) {
  const l = "ground" === t.t;
  ((ctx.fillStyle = "#5E4E8E"), ctx.beginPath(), ctx.moveTo(t.x + 2, t.y), ctx.lineTo(t.x + t.w - 2, t.y));
  for (let e = t.bot.length - 1; e >= 0; e--) ctx.lineTo(t.bot[e][0], t.bot[e][1] + (l ? 0 : 4));
  (ctx.closePath(), ctx.fill());
  const e = t.bot.length,
    c = Math.max(1, Math.floor(0.3 * e));
  ((ctx.fillStyle = "#7363A6"),
    ctx.beginPath(),
    ctx.moveTo(t.x + 2, t.y + 6),
    ctx.lineTo(t.bot[c][0], t.y + 6),
    ctx.lineTo(t.bot[c][0] - 4, t.bot[c][1] - 4));
  for (let l = c - 1; l >= 0; l--) ctx.lineTo(t.bot[l][0] + (l ? 0 : 2), t.bot[l][1] - 2);
  (ctx.closePath(), ctx.fill(), (ctx.fillStyle = "#524280"));
  for (let l = 1; l < e - 1; l += 2)
    (rr(t.bot[l][0] - 3, t.y + 26 + ((5 * l) % 10), 6, Math.max(4, 0.5 * (t.bot[l][1] - t.y - 26)), 3),
      ctx.fill());
  const o = l ? 18 : 16;
  ((ctx.fillStyle = "#8070B6"),
    rr(t.x + 1, t.y + 4, t.w - 2, o, 3),
    ctx.fill(),
    seigaiha(t.x + 3, t.y + 5, t.w - 6, o - 2, "#A796D6", 6),
    (ctx.fillStyle = "#5E4E8E"),
    rr(t.x + 1, t.y + 3 + o, t.w - 2, 3, 1.5),
    ctx.fill());
  for (const l of t.vines) {
    ((ctx.strokeStyle = "#7A9A5A"), (ctx.lineWidth = 1.4));
    const t = 2 * Math.sin(1.3 * T + l.ph);
    (ctx.beginPath(),
      ctx.moveTo(l.x, l.y + 6),
      ctx.quadraticCurveTo(l.x + t, l.y + 0.5 * l.l, l.x + 1.4 * t, l.y + l.l),
      ctx.stroke());
    for (let e = 0.3; e < 1; e += 0.3)
      blossom(l.x + t * e * 1.4, l.y + l.l * e + 3, 2.6, "#F7B6CF", "#E86E9C");
  }
  ((ctx.fillStyle = "#8EA25A"), rr(t.x - 4, t.y - 5, t.w + 8, 11, 5), ctx.fill());
  for (const l of t.drips) (rr(l[0], t.y + 4, 5, l[1] + 1, 2.5), ctx.fill());
  ((ctx.fillStyle = "#AFC06E"),
    rr(t.x - 2, t.y - 5, t.w + 4, 5, 2.5),
    ctx.fill(),
    (ctx.fillStyle = "#C9D68E"),
    rr(t.x + 2, t.y - 5, t.w - 4, 1.8, 1),
    ctx.fill(),
    (ctx.fillStyle = "#7A8E4A"));
  for (const l of t.tufts)
    (ctx.beginPath(),
      ctx.moveTo(l[0] - 3, t.y - 3),
      ctx.lineTo(l[0] - 1, t.y - 6 - l[1]),
      ctx.lineTo(l[0] + 1, t.y - 3),
      ctx.lineTo(l[0] + 3, t.y - 5 - 0.7 * l[1]),
      ctx.lineTo(l[0] + 4, t.y - 3),
      ctx.fill());
  if (!l)
    for (const [l, e] of [
      [t.x + 2, -1],
      [t.x + t.w - 2, 1],
    ])
      ("ledge" === t.t && (("L" === t.side && e < 0) || ("R" === t.side && e > 0))) ||
        ((ctx.fillStyle = "#9A8EB0"),
        ell(l + 2 * e, t.y - 2, 5, 3.4),
        (ctx.fillStyle = "#B2A8C6"),
        ell(l + 1 * e, t.y - 3, 3, 1.8));
  t.sak && drawSakDeco(t);
  for (const l of t.deco) drawDeco(l, t.y - 1);
}
function drawRedBridge(t) {
  const l = t.x,
    e = t.x + t.w,
    c = [];
  for (let e = 0; e <= 16; e++) {
    const o = l + (t.w * e) / 16;
    c.push([o, ropeY(t, o)]);
  }
  for (const c of [l, e])
    ((ctx.fillStyle = "#8A2E2A"),
      rr(c - 4, t.y - 26, 8, 30, 2),
      ctx.fill(),
      (ctx.fillStyle = "#E8B04A"),
      circ(c, t.y - 28, 4));
  ((ctx.fillStyle = "#9A3A34"), ctx.beginPath(), ctx.moveTo(c[0][0], c[0][1]));
  for (const [t, l] of c) ctx.lineTo(t, l);
  for (let t = c.length - 1; t >= 0; t--) ctx.lineTo(c[t][0], c[t][1] + 9);
  (ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#D0503F"),
    ctx.beginPath(),
    ctx.moveTo(c[0][0], c[0][1] - 1));
  for (const [t, l] of c) ctx.lineTo(t, l - 1);
  for (let t = c.length - 1; t >= 0; t--) ctx.lineTo(c[t][0], c[t][1] + 4);
  (ctx.closePath(), ctx.fill(), (ctx.strokeStyle = "#B23A36"), (ctx.lineWidth = 1));
  for (let t = 1; t < 16; t++) {
    const [l, e] = c[t];
    (ctx.beginPath(), ctx.moveTo(l, e - 1), ctx.lineTo(l, e + 4), ctx.stroke());
  }
  ((ctx.strokeStyle = "#C8433E"),
    (ctx.lineWidth = 3),
    ctx.beginPath(),
    c.forEach(([t, l], e) => (e ? ctx.lineTo(t, l - 18) : ctx.moveTo(t, l - 18))),
    ctx.stroke(),
    (ctx.lineWidth = 2),
    ctx.beginPath(),
    c.forEach(([t, l], e) => (e ? ctx.lineTo(t, l - 10) : ctx.moveTo(t, l - 10))),
    ctx.stroke());
  for (let t = 4; t < 16; t += 4) {
    const [l, e] = c[t];
    ((ctx.fillStyle = "#B23A36"),
      rr(l - 2, e - 20, 4, 20, 1.5),
      ctx.fill(),
      (ctx.fillStyle = "#E8B04A"),
      circ(l, e - 21, 2.4));
  }
}
function drawPinwheel(t) {
  const l = t.y;
  for (let e = 0; e < 7; e++) {
    const c = (95 * T + 33 * e) % t.h,
      o = l - 40 - c,
      i = 0.5 * Math.max(0, 1 - c / t.h),
      a = 6 * Math.sin(4 * T + e);
    ((ctx.strokeStyle = `rgba(235,225,255,${i})`),
      (ctx.lineWidth = 2),
      (ctx.lineCap = "round"),
      ctx.beginPath(),
      ctx.moveTo(t.x - 6 + a, o + 8),
      ctx.quadraticCurveTo(t.x + 0.5 * a, o, t.x + 6 + a, o + 6),
      ctx.stroke());
  }
  ((ctx.fillStyle = "#6E4434"),
    rr(t.x - 2, l - 34, 4, 34, 1.5),
    ctx.fill(),
    (ctx.fillStyle = "#9A8EB0"),
    ell(t.x, l - 1, 8, 3),
    ctx.save(),
    ctx.translate(t.x, l - 36),
    ctx.rotate(5 * T));
  const e = ["#F7B6CF", "#B48AE6", "#FFFFFF", "#E86E9C"];
  for (let t = 0; t < 4; t++)
    (ctx.rotate(Math.PI / 2),
      (ctx.fillStyle = e[t]),
      ctx.beginPath(),
      ctx.moveTo(0, 0),
      ctx.lineTo(0, -14),
      ctx.quadraticCurveTo(9, -12, 11, -2),
      ctx.closePath(),
      ctx.fill(),
      (ctx.fillStyle = "rgba(0,0,0,.08)"),
      ctx.beginPath(),
      ctx.moveTo(0, 0),
      ctx.lineTo(11, -2),
      ctx.lineTo(5, -5),
      ctx.closePath(),
      ctx.fill());
  ((ctx.fillStyle = "#E8B04A"), circ(0, 0, 2.6), ctx.restore());
}
function sakCliff(t, l, e, c) {
  ((ctx.fillStyle = "#5E4E8E"),
    ctx.beginPath(),
    ctx.moveTo(t - 60 * e, l - 6),
    ctx.lineTo(t + 20 * e * c, l - 6),
    ctx.lineTo(t + 10 * e * c, l + 30 * c),
    ctx.lineTo(t - 10 * e, l + 56 * c),
    ctx.lineTo(t - 60 * e, l + 60 * c),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#8070B6"),
    ctx.fillRect(Math.min(t - 60 * e, t + 18 * e * c), l, Math.abs(78 * c + 0), 14),
    seigaiha(Math.min(t - 60 * e, t + 18 * e * c), l + 1, Math.abs(78 * c), 12, "#A796D6", 6),
    (ctx.fillStyle = "#8EA25A"),
    rr(Math.min(t - 62 * e, t + 22 * e * c), l - 9, 82 * c, 10, 5),
    ctx.fill(),
    (ctx.fillStyle = "#AFC06E"),
    rr(Math.min(t - 62 * e, t + 22 * e * c), l - 9, 82 * c, 4, 2),
    ctx.fill());
}
function drawSakSides2(t, l) {
  for (const e of sideTrees) {
    if (e.y < t - 160 || e.y > l + 160) continue;
    const c = "L" === e.side,
      o = c ? 1 : -1,
      i = c ? 6 : 354,
      a = e.s;
    (sakCliff(i, e.y + 18, o, 1),
      (ctx.fillStyle = "#4E3446"),
      ctx.beginPath(),
      ctx.moveTo(i - 14 * o, e.y + 12),
      ctx.quadraticCurveTo(i + 4 * o, e.y - 20, i + 34 * o * a, e.y - 44 * a),
      ctx.lineTo(i + 40 * o * a, e.y - 38 * a),
      ctx.quadraticCurveTo(i + 14 * o, e.y - 12, i + 6 * o, e.y + 12),
      ctx.closePath(),
      ctx.fill(),
      (ctx.strokeStyle = "#4E3446"),
      (ctx.lineWidth = 3),
      ctx.beginPath(),
      ctx.moveTo(i + 14 * o, e.y - 18),
      ctx.quadraticCurveTo(i + 30 * o, e.y - 30, i + 52 * o * a, e.y - 26 * a),
      ctx.stroke(),
      sakCanopy(i + 36 * o * a, e.y - 52 * a, 1.05 * a, ["#EBA9C9", "#F2C2D8", "#DD94BB"]),
      sakCanopy(i + 56 * o * a, e.y - 30 * a, 0.7 * a, ["#EBA9C9", "#F2C2D8", "#DD94BB"]),
      sakCanopy(i + 6 * o, e.y - 36 * a, 0.8 * a, ["#E39BC0", "#F2C2D8", "#D58BB8"]),
      e.lan ? paperL(i + 30 * o, e.y + 34, 0.9) : stoneL(i + 30 * o, e.y + 9, 0.8));
  }
}
