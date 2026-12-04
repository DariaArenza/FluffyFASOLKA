// 12b_rysowanie_obiekty.js — rysowanie mapy, część 2: czapka do zebrania, pnącza do wspinaczki, nisze i zasłony, jeż (drawHog), elementy japońskie (sakura, torii, pagoda, latarnie, banery), liny, koło, winda, łańcuchy, wahadła, dmuchawy, sprężyny, kryjówki
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
function drawHatItem(t) {
  if (t.got) return;
  const l = t.y + 2.5 * Math.sin(2.2 * T + t.x);
  ((ctx.fillStyle = "rgba(255,236,170,.3)"),
    circ(t.x, l, 14 + 1.5 * Math.sin(3 * T)),
    ctx.save(),
    ctx.translate(t.x, l + 3),
    ctx.scale(0.36, 0.36),
    hatShape(t.id),
    ctx.restore(),
    (ctx.fillStyle = "rgba(255,255,255,.9)"));
  const e = 2 * T;
  (circ(t.x + 15 * Math.cos(e), l + 9 * Math.sin(e), 1.4),
    circ(t.x - 15 * Math.cos(e), l - 9 * Math.sin(e), 1.1));
}
function drawClimbVine(t) {
  const l = 2.5 * Math.sin(1.3 * T + t.x),
    e = t.y1 - t.y0;
  ((ctx.strokeStyle = "#5E9A4A"),
    (ctx.lineWidth = 3.4),
    (ctx.lineCap = "round"),
    ctx.beginPath(),
    ctx.moveTo(t.x, t.y0),
    ctx.quadraticCurveTo(t.x + 1.5 * l, t.y0 + 0.5 * e, t.x + l, t.y1),
    ctx.stroke(),
    (ctx.strokeStyle = "#5E9A4A"),
    (ctx.lineWidth = 2),
    ctx.beginPath(),
    ctx.arc(t.x + l + 3, t.y1 + 2, 4, Math.PI, 2.6 * Math.PI),
    ctx.stroke());
  let c = 0;
  for (let o = 6; o < e; o += 9, c++) {
    const i = o / e,
      a = t.x + l * (3 * i * (1 - i) + i * i),
      r = c % 2 ? 1 : -1;
    (tleaf(a, t.y0 + o, 9, 3.2, r > 0 ? 0.5 : Math.PI - 0.5, "#8ED36B", "#6CBB54"),
      c % 3 == 1 && ((ctx.fillStyle = "#D7C6FA"), circ(a - 4 * r, t.y0 + o + 3, 2.2)));
  }
}
function drawNiche(t) {
  const l = "L" === t.side ? 12 : 348;
  ((ctx.fillStyle = C.stone),
    archPath(l, t.y, 20, 18),
    ctx.fill(),
    (ctx.fillStyle = "#2A2552"),
    archPath(l, t.y, 15, 17),
    ctx.fill(),
    ctx.save(),
    archPath(l, t.y, 15, 17),
    ctx.clip(),
    (ctx.fillStyle = "rgba(255,220,150,.14)"),
    circ(l, t.y - 12, 16),
    ctx.restore());
}
function drawCurtain(t) {
  const l = "L" === t.side,
    e = l ? 12 : 348,
    c = Math.hypot(P.x + P.w / 2 - e, P.y + P.h / 2 - (t.y - 12)) < 38;
  (ctx.save(), (ctx.globalAlpha = c ? 0.28 : 1));
  for (let l = 0; l < 5; l++) {
    const c = e - 12 + 6 * l,
      o = 0.06 * Math.sin(1.4 * T + l);
    tleaf(c, t.y - 36, 30 - (l % 2) * 6, 5, Math.PI / 2 + o, l % 2 ? C.lw1 : C.lw2, l % 2 ? C.lw3 : C.lw1);
  }
  (wisteria(e - 8, t.y - 38, 20, C.lav, "#CBB7F2"),
    wisteria(e + 8, t.y - 38, 15, "#CBB7F2", C.lav),
    ctx.restore(),
    !c &&
      Math.sin(2.2 * T + t.y) > 0.6 &&
      ((ctx.fillStyle = "rgba(255,246,200,.9)"),
      circ(e + (l ? 14 : -14), t.y - 18 + 4 * Math.sin(3 * T), 1.5)));
}
function drawBloom() {
  const t = Math.min(1, (T - bloomT) / 1.3),
    l = goal.x,
    e = [];
  for (let t = 0; t < 11; t++) {
    const c = Math.PI + (t * Math.PI) / 10;
    e.push([l + 56 * Math.cos(c), 148 + 56 * Math.sin(c)]);
  }
  (e.push([l - 70, 206], [l - 48, 204], [l + 48, 204], [l + 70, 206], [l - 30, 206], [l + 30, 206]),
    e.forEach((l, e) => {
      const c = Math.max(0, Math.min(1, 1.6 * t - 0.04 * e));
      c <= 0 ||
        (ctx.save(),
        ctx.translate(l[0], l[1]),
        ctx.scale(c, c),
        tleaf(0, 0, 10, 3.5, -2.2, "#7CC862", "#5FAA4B"),
        flower(0, 0, 4, e % 3 ? "#FFFFFF" : "#F7C6CF", e % 2 ? C.cheese : "#E8798F"),
        ctx.restore());
    }));
  for (let e = 0; e < 12; e++) {
    const c = 0.9 * T + 0.52 * e,
      o = 50 + 10 * Math.sin(2 * T + e);
    ((ctx.fillStyle = `rgba(255,240,170,${0.25 * t})`),
      circ(l + Math.cos(c) * o, 160 + Math.sin(c) * o * 0.6, 5),
      (ctx.fillStyle = `rgba(255,246,200,${t})`),
      circ(l + Math.cos(c) * o, 160 + Math.sin(c) * o * 0.6, 1.6));
  }
}
function drawFtx() {
  ((ctx.textAlign = "center"), (ctx.font = "800 12px Roboto,Helvetica,Arial,sans-serif"));
  for (const t of ftx) {
    const l = Math.max(56, Math.min(304, t.x));
    ((ctx.globalAlpha = Math.max(0, 1 - t.t / 1.2)),
      (ctx.fillStyle = "#6B5A8E"),
      rr(l - 52, t.y - 28 * t.t - 10, 104, 20, 10),
      ctx.fill(),
      (ctx.fillStyle = "#fff"),
      ctx.fillText(t.s, l, t.y - 28 * t.t));
  }
  ((ctx.globalAlpha = 1), (ctx.textAlign = "left"));
}
function drawHog(t) {
  const l = t.b.y + 1;
  for (const e of t.leaves) {
    const t = l - 0.5 - e.fall;
    tleaf(e.x - 4, t, 9, 3, e.fall > 0 ? 0.8 * Math.sin(6 * T + e.x) : -0.15, "#8ED36B", "#6CBB54");
  }
  if (
    (ctx.save(),
    ctx.translate(t.x, l),
    "ball" === t.st || ("uncurl" === t.st && t.t < 0.25) || ("alert" === t.st && t.t > 0.35))
  ) {
    (ctx.translate(0, -11), ctx.rotate(t.rot));
    for (let t = 0; t < 14; t++) {
      const l = (t / 14) * 6.283;
      (ctx.save(),
        ctx.rotate(l),
        (ctx.fillStyle = "#5E2E63"),
        ctx.beginPath(),
        ctx.moveTo(-3, -8),
        ctx.lineTo(0, -16),
        ctx.lineTo(3, -8),
        ctx.fill(),
        (ctx.fillStyle = "#F38DB5"),
        ctx.beginPath(),
        ctx.moveTo(-1.2, -13),
        ctx.lineTo(0, -16),
        ctx.lineTo(1.2, -13),
        ctx.fill(),
        ctx.restore());
    }
    return (
      (ctx.fillStyle = "#8A5A44"),
      circ(0, 0, 10),
      (ctx.fillStyle = "#A9714F"),
      ctx.beginPath(),
      ctx.arc(0, 0, 6, 0, 4.2),
      ctx.lineTo(0, 0),
      ctx.fill(),
      (ctx.fillStyle = "#E9D2B4"),
      circ(2, 2, 3),
      void ctx.restore()
    );
  }
  const e = "walk" === t.st && t.pause <= 0 ? 1.2 * Math.abs(Math.sin(9 * T)) : 0,
    c = "alert" === t.st ? 4 * -Math.abs(Math.sin(14 * t.t)) : 0;
  (ctx.translate(0, c - e),
    ctx.scale(t.dir, 1),
    (ctx.fillStyle = "#5A3A2C"),
    ell(-5, -1, 2.6, 1.6),
    ell(4, -1, 2.6, 1.6),
    (ctx.fillStyle = "#7E5038"),
    ctx.beginPath(),
    ctx.moveTo(-12, -2));
  for (let t = 0; t <= 8; t++) {
    const l = Math.PI + (t / 8) * Math.PI * 0.82,
      e = t % 2 ? 13.5 : 10;
    ctx.lineTo(Math.cos(l) * e * 1.05 - 1, Math.sin(l) * e - 2);
  }
  (ctx.lineTo(6, -2), ctx.closePath(), ctx.fill(), (ctx.fillStyle = "#9A6648"), ell(-2, -5, 8, 5));
  for (let l = 0; l < t.back; l++)
    tleaf(4 * l - 8, (l % 2) - 12, 8, 2.6, 0.4 * l - 0.6, "#8ED36B", "#6CBB54");
  ((ctx.fillStyle = "#EBD3B3"),
    ctx.beginPath(),
    ctx.moveTo(3, -2),
    ctx.quadraticCurveTo(4, -11, 10, -6),
    ctx.quadraticCurveTo(13, -3, 15, -3.5),
    ctx.lineTo(14, -1),
    ctx.lineTo(3, -1),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#2E2A36"),
    circ(15, -3, 1.5),
    circ(8.5, -6, 1.3),
    (ctx.fillStyle = "#F7C6CF"),
    circ(7, -3, 1.5),
    ctx.restore(),
    "alert" === t.st &&
      ((ctx.fillStyle = "#FFF8EE"),
      rr(t.x - 6, l - 34, 12, 15, 6),
      ctx.fill(),
      (ctx.fillStyle = "#E0577F"),
      (ctx.font = "900 12px Roboto,Helvetica,Arial,sans-serif"),
      (ctx.textAlign = "center"),
      (ctx.textBaseline = "middle"),
      ctx.fillText("!", t.x, l - 26),
      (ctx.textAlign = "left")));
}
function blossom(t, l, e, c, o) {
  ctx.fillStyle = c || "#F7B6CF";
  for (let c = 0; c < 5; c++) {
    const o = 1.2566 * c - 1.57;
    ell(t + Math.cos(o) * e * 0.75, l + Math.sin(o) * e * 0.75, 0.6 * e, 0.48 * e, o);
  }
  ((ctx.fillStyle = o || "#E86E9C"), circ(t, l, 0.3 * e));
}
function sakCanopy(t, l, e, c) {
  const o = c || ["#F5B5D2", "#F9CDE0", "#EFA0C6"];
  ((ctx.fillStyle = o[2]),
    circ(t - 14 * e, l + 4 * e, 13 * e),
    circ(t + 15 * e, l + 5 * e, 12 * e),
    circ(t, l + 8 * e, 13 * e),
    (ctx.fillStyle = o[0]),
    circ(t - 8 * e, l - 6 * e, 15 * e),
    circ(t + 10 * e, l - 4 * e, 14 * e),
    circ(t + 1 * e, l - 14 * e, 13 * e),
    (ctx.fillStyle = o[1]),
    circ(t - 4 * e, l - 13 * e, 8 * e),
    circ(t + 12 * e, l - 9 * e, 6 * e),
    circ(t - 15 * e, l - 2 * e, 6 * e));
}
function sakTree(t, l, e, c, o) {
  ((ctx.fillStyle = c || "#7B4A5E"),
    ctx.beginPath(),
    ctx.moveTo(t - 3 * e, l),
    ctx.quadraticCurveTo(t - 1 * e, l - 16 * e, t - 9 * e, l - 28 * e),
    ctx.lineTo(t - 5 * e, l - 31 * e),
    ctx.quadraticCurveTo(t + 2 * e, l - 21 * e, t + 6 * e, l - 31 * e),
    ctx.lineTo(t + 9 * e, l - 28 * e),
    ctx.quadraticCurveTo(t + 4 * e, l - 14 * e, t + 4 * e, l),
    ctx.fill(),
    sakCanopy(t - 1 * e, l - 38 * e, e, o));
}
function torii(t, l, e, c, o) {
  ((c = c || "#D9534F"),
    (o = o || "#3E3250"),
    (ctx.fillStyle = c),
    rr(t - 26 * e, l - 50 * e, 6 * e, 50 * e, 1.5 * e),
    ctx.fill(),
    rr(t + 20 * e, l - 50 * e, 6 * e, 50 * e, 1.5 * e),
    ctx.fill(),
    rr(t - 31 * e, l - 41 * e, 62 * e, 5 * e, 1),
    ctx.fill(),
    rr(t - 3 * e, l - 50 * e, 6 * e, 9 * e, 1),
    ctx.fill(),
    (ctx.fillStyle = o),
    ctx.beginPath(),
    ctx.moveTo(t - 42 * e, l - 59 * e),
    ctx.quadraticCurveTo(t, l - 52 * e, t + 42 * e, l - 59 * e),
    ctx.lineTo(t + 38 * e, l - 53 * e),
    ctx.quadraticCurveTo(t, l - 47 * e, t - 38 * e, l - 53 * e),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = c),
    rr(t - 35 * e, l - 53 * e, 70 * e, 5 * e, 1),
    ctx.fill(),
    (ctx.fillStyle = o),
    rr(t - 28 * e, l - 4 * e, 10 * e, 4 * e, 1),
    ctx.fill(),
    rr(t + 18 * e, l - 4 * e, 10 * e, 4 * e, 1),
    ctx.fill());
}
function pagoda(t, l, e, c, o, i) {
  for (let a = 0; a < 3; a++) {
    const r = (44 - 10 * a) * e,
      x = l - 22 * a * e,
      n = 14 * e;
    if (((ctx.fillStyle = c), rr(t - 0.38 * r, x - n, 0.76 * r, n, 1), ctx.fill(), i)) {
      ctx.fillStyle = i;
      for (let l = -1; l <= 1; l++) (rr(t + l * r * 0.2 - 2 * e, x - n + 4 * e, 4 * e, 6 * e, 1), ctx.fill());
    }
    ((ctx.fillStyle = o),
      ctx.beginPath(),
      ctx.moveTo(t - 0.64 * r, x - n + 1 * e),
      ctx.quadraticCurveTo(t - 0.42 * r, x - n - 1 * e, t - 0.3 * r, x - n - 8 * e),
      ctx.lineTo(t + 0.3 * r, x - n - 8 * e),
      ctx.quadraticCurveTo(t + 0.42 * r, x - n - 1 * e, t + 0.64 * r, x - n + 1 * e),
      ctx.closePath(),
      ctx.fill());
  }
  ((ctx.fillStyle = o), rr(t - 1.2 * e, l - 76 * e, 2.4 * e, 12 * e, 1), ctx.fill());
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
function paperL(t, l, e) {
  ((ctx.strokeStyle = "#6E4434"),
    (ctx.lineWidth = 1),
    ctx.beginPath(),
    ctx.moveTo(t, l - 12 * e),
    ctx.lineTo(t, l - 7 * e),
    ctx.stroke(),
    (ctx.fillStyle = "rgba(255,200,120,.22)"),
    circ(t, l, 13 * e),
    (ctx.fillStyle = "#E8735F"),
    ell(t, l, 6.5 * e, 8 * e),
    (ctx.strokeStyle = "#F49A86"),
    (ctx.lineWidth = 0.9));
  for (let c = -1; c <= 1; c++)
    (ctx.beginPath(),
      ctx.ellipse(t, l, Math.max(0.5, 6.5 * e * Math.abs(c) * 0.55), 8 * e, 0, 0, 6.283),
      ctx.stroke());
  ((ctx.fillStyle = "#3E3250"),
    rr(t - 4 * e, l - 9 * e, 8 * e, 2.4 * e, 1),
    ctx.fill(),
    rr(t - 4 * e, l + 7 * e, 8 * e, 2.4 * e, 1),
    ctx.fill(),
    (ctx.strokeStyle = "#F7C844"),
    ctx.beginPath(),
    ctx.moveTo(t, l + 9 * e),
    ctx.lineTo(t, l + 14 * e),
    ctx.stroke());
}
function banner(t, l, e, c) {
  ((ctx.fillStyle = C.woodD),
    rr(t - 11, l, 22, 3, 1.5),
    ctx.fill(),
    (ctx.fillStyle = c || "#E97FA8"),
    ctx.beginPath(),
    ctx.moveTo(t - 8, l + 3),
    ctx.lineTo(t + 8, l + 3),
    ctx.lineTo(t + 8, l + e),
    ctx.lineTo(t, l + e - 6),
    ctx.lineTo(t - 8, l + e),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "rgba(255,255,255,.25)"),
    ctx.fillRect(t - 8, l + 5, 16, 2),
    blossom(t, l + 0.45 * e, 4.2, "#FFF4F8", "#E86E9C"));
}
function drawRope(t) {
  if (1 === BI && !SL) return void drawRedBridge(t);
  const l = t.x,
    e = t.x + t.w;
  for (const c of [l, e])
    ((ctx.fillStyle = "#7E5038"),
      rr(c - 3, t.y - 24, 6, 28, 2),
      ctx.fill(),
      (ctx.fillStyle = "#A9714F"),
      rr(c - 4, t.y - 27, 8, 4, 2),
      ctx.fill());
  ((ctx.strokeStyle = "#B98E66"),
    (ctx.lineWidth = 2),
    ctx.beginPath(),
    ctx.moveTo(l, t.y - 21),
    ctx.quadraticCurveTo((l + e) / 2, t.y - 21 + 2 * (t.sag + t.dip) + 6, e, t.y - 21),
    ctx.stroke(),
    (ctx.lineWidth = 1.2));
  for (let c = l + 16; c < e - 8; c += 18) {
    const e = (c - l) / t.w,
      o = t.y - 21 + 2 * (2 * (t.sag + t.dip) + 6) * e * (1 - e) * 1,
      i = ropeY(t, c);
    (ctx.beginPath(), ctx.moveTo(c, o), ctx.lineTo(c, i), ctx.stroke());
  }
  for (let c = l; c < e - 2; c += 9) {
    const l = ropeY(t, c + 4),
      e = Math.atan2(ropeY(t, c + 8) - ropeY(t, c), 8);
    (ctx.save(),
      ctx.translate(c + 4, l),
      ctx.rotate(e),
      (ctx.fillStyle = ((c / 9) | 0) % 2 ? "#9A6648" : "#8A5A40"),
      rr(-4, -1, 8, 6, 1.5),
      ctx.fill(),
      ctx.restore());
  }
  ((ctx.strokeStyle = "#A97F58"), (ctx.lineWidth = 1.6), ctx.beginPath());
  for (let c = l; c <= e; c += 6) {
    const e = ropeY(t, c) + 5;
    c === l ? ctx.moveTo(c, e) : ctx.lineTo(c, e);
  }
  (ctx.stroke(), blossom(l + 2, t.y - 27, 3.4), blossom(e - 2, t.y - 27, 3.4, "#FFFFFF"));
}
function drawWheelSak(t) {
  ((ctx.strokeStyle = "rgba(255,255,255,.3)"),
    (ctx.lineWidth = 1.5),
    ctx.beginPath(),
    ctx.arc(t.cx, t.cy, t.r + 16, t.a * Math.sign(t.sp) - 0.5, t.a * Math.sign(t.sp) + 0.4),
    ctx.stroke());
  for (const l of t.ps)
    ((ctx.strokeStyle = "#7A2E2A"),
      (ctx.lineWidth = 5),
      (ctx.lineCap = "round"),
      ctx.beginPath(),
      ctx.moveTo(t.cx, t.cy),
      ctx.lineTo(l.x + l.w / 2, l.y + 3),
      ctx.stroke(),
      (ctx.strokeStyle = "#C8433E"),
      (ctx.lineWidth = 2.4),
      ctx.beginPath(),
      ctx.moveTo(t.cx, t.cy),
      ctx.lineTo(l.x + l.w / 2, l.y + 3),
      ctx.stroke());
  (ctx.save(),
    ctx.translate(t.cx, t.cy),
    ctx.rotate(t.a),
    (ctx.strokeStyle = "#9A3A34"),
    (ctx.lineWidth = 6),
    ctx.beginPath(),
    ctx.arc(0, 0, 22, 0, 6.283),
    ctx.stroke(),
    (ctx.strokeStyle = "#C8433E"),
    (ctx.lineWidth = 3),
    ctx.beginPath(),
    ctx.arc(0, 0, 22, 0, 6.283),
    ctx.stroke(),
    (ctx.fillStyle = "#E8B04A"));
  for (let t = 0; t < 8; t++) {
    const l = 0.785 * t;
    circ(22 * Math.cos(l), 22 * Math.sin(l), 2.2);
  }
  ((ctx.strokeStyle = "#7A2E2A"), (ctx.lineWidth = 2.4));
  for (let t = 0; t < 8; t++) {
    const l = 0.785 * t + 0.39;
    (ctx.beginPath(),
      ctx.moveTo(8 * Math.cos(l), 8 * Math.sin(l)),
      ctx.lineTo(19 * Math.cos(l), 19 * Math.sin(l)),
      ctx.stroke());
  }
  ((ctx.fillStyle = "#C08A2C"),
    circ(0, 0, 10),
    (ctx.fillStyle = "#E8B04A"),
    circ(0, 0, 8),
    ctx.restore(),
    blossom(t.cx, t.cy, 6.4, "#F7B6CF", "#E86E9C"));
  for (const l of t.ps)
    ((ctx.fillStyle = "#9A3A34"),
      rr(l.x, l.y + 1, l.w, 10, 4),
      ctx.fill(),
      (ctx.fillStyle = "#D0503F"),
      rr(l.x, l.y, l.w, 7, 3.5),
      ctx.fill(),
      (ctx.fillStyle = "#E8B04A"),
      circ(l.x + 5, l.y + 4, 1.6),
      circ(l.x + l.w - 5, l.y + 4, 1.6),
      (ctx.fillStyle = "#8EA25A"),
      rr(l.x + 4, l.y - 2, l.w - 8, 3, 1.5),
      ctx.fill(),
      blossom(l.x + l.w / 2, l.y - 1, 2.4, "#F9CDE0"));
}
function drawWheel(t) {
  if (1 !== BI) {
    ((ctx.strokeStyle = "rgba(255,255,255,.35)"),
      (ctx.lineWidth = 1.5),
      ctx.beginPath(),
      ctx.arc(t.cx, t.cy, t.r + 16, t.a * Math.sign(t.sp) - 0.5, t.a * Math.sign(t.sp) + 0.4),
      ctx.stroke());
    for (const l of t.ps)
      ((ctx.strokeStyle = "#8A5A40"),
        (ctx.lineWidth = 4),
        (ctx.lineCap = "round"),
        ctx.beginPath(),
        ctx.moveTo(t.cx, t.cy),
        ctx.lineTo(l.x + l.w / 2, l.y + 3),
        ctx.stroke());
    (ctx.save(), ctx.translate(t.cx, t.cy), ctx.rotate(t.a), (ctx.fillStyle = "#6E6596"));
    for (let t = 0; t < 10; t++)
      (ctx.save(), ctx.rotate(0.628 * t), rr(-3.5, -22, 7, 8, 1.5), ctx.fill(), ctx.restore());
    (circ(0, 0, 17),
      (ctx.fillStyle = "#857CB0"),
      circ(0, 0, 13),
      ctx.restore(),
      blossom(t.cx, t.cy, 9, "#F7B6CF", "#E86E9C"));
    for (const l of t.ps)
      ((ctx.fillStyle = "#7E5038"),
        rr(l.x, l.y + 1, l.w, 10, 5),
        ctx.fill(),
        (ctx.fillStyle = "#9A6648"),
        rr(l.x, l.y, l.w, 7, 3.5),
        ctx.fill(),
        (ctx.fillStyle = "#B98058"),
        rr(l.x + 5, l.y + 1.2, l.w - 10, 2, 1),
        ctx.fill(),
        blossom(l.x + l.w / 2, l.y + 5, 2.6, "#F9CDE0"));
  } else drawWheelSak(t);
}
function drawLift(t) {
  ((ctx.fillStyle = "rgba(255,236,200,.28)"),
    ell(t.x + t.w / 2, t.y + 20 + 1.5 * Math.sin(3 * T), 0.38 * t.w, 4));
  for (let l = 0; l < 3; l++)
    ((ctx.fillStyle = `rgba(255,240,210,${0.5 - 0.12 * l})`),
      circ(t.x + t.w * (0.25 + 0.25 * l), t.y + 18 + ((20 * T + 7 * l) % 14), 1.4));
  ((ctx.fillStyle = "#7A4C36"),
    rr(t.x, t.y + 1, t.w, 13, 6),
    ctx.fill(),
    (ctx.fillStyle = "#9A6648"),
    rr(t.x, t.y, t.w, 10, 5),
    ctx.fill(),
    (ctx.fillStyle = "#B98058"),
    rr(t.x + 5, t.y + 1.5, t.w - 10, 2.4, 1.2),
    ctx.fill());
  for (const l of [t.x + 8, t.x + t.w - 8]) ((ctx.fillStyle = "#A97F58"), circ(l, t.y + 1, 2.6));
  const l = t.x + t.w / 2;
  (t.dy,
    (ctx.strokeStyle = "#FFE8A8"),
    (ctx.lineWidth = 1.8),
    (ctx.lineCap = "round"),
    ctx.beginPath(),
    ctx.moveTo(l - 4, t.y + 6.5),
    ctx.lineTo(l, t.y + 3),
    ctx.lineTo(l + 4, t.y + 6.5),
    ctx.moveTo(l - 4, t.y + 4),
    ctx.lineTo(l, t.y + 7.5),
    ctx.lineTo(l + 4, t.y + 4),
    ctx.stroke());
}
function chain(t, l, e, c) {
  const o = Math.hypot(e - t, c - l),
    i = Math.floor(o / 6);
  for (let o = 0; o <= i; o++) {
    const a = o / i,
      r = t + (e - t) * a,
      x = l + (c - l) * a;
    ((ctx.strokeStyle = o % 2 ? "#7E6A60" : "#9C887C"),
      (ctx.lineWidth = 1.6),
      ctx.beginPath(),
      o % 2
        ? ctx.ellipse(r, x, 1.4, 3, Math.atan2(c - l, e - t) + 1.57, 0, 6.283)
        : ctx.ellipse(r, x, 3, 1.6, Math.atan2(c - l, e - t) + 1.57, 0, 6.283),
      ctx.stroke());
  }
}
function drawPend(t) {
  const l = ctx.createLinearGradient(0, t.ay - 70, 0, t.ay);
  (l.addColorStop(0, "rgba(169,127,88,0)"),
    l.addColorStop(1, "rgba(169,127,88,1)"),
    (ctx.strokeStyle = l),
    (ctx.lineWidth = 2),
    ctx.beginPath(),
    ctx.moveTo(t.ax - 20, t.ay - 70),
    ctx.lineTo(t.ax - 20, t.ay),
    ctx.moveTo(t.ax + 20, t.ay - 70),
    ctx.lineTo(t.ax + 20, t.ay),
    ctx.stroke(),
    (ctx.fillStyle = "#7E5038"),
    rr(t.ax - 26, t.ay - 5, 52, 9, 4),
    ctx.fill(),
    (ctx.fillStyle = "#C9C2E0"),
    circ(t.ax - 18, t.ay - 0.5, 2),
    circ(t.ax + 18, t.ay - 0.5, 2),
    chain(t.ax - 18, t.ay + 3, t.x - 18, t.y - 9),
    chain(t.ax + 18, t.ay + 3, t.x + 18, t.y - 9),
    (ctx.strokeStyle = "rgba(255,255,255,.35)"),
    (ctx.lineWidth = 2));
  for (let l = 1; l <= 2; l++)
    (ctx.beginPath(),
      ctx.moveTo(t.x - 10 * t.av * l - 24, t.y - 10 + 5 * l),
      ctx.lineTo(t.x - 10 * t.av * l + 24, t.y - 10 + 5 * l),
      ctx.stroke());
  for (const l of [-18, 0, 18])
    for (const e of [-1, 1])
      ((ctx.fillStyle = BI ? "#9C72E2" : "#5E2E63"),
        ctx.beginPath(),
        ctx.moveTo(t.x + l - 4, t.y + 7 * e),
        ctx.lineTo(t.x + l, t.y + 16 * e),
        ctx.lineTo(t.x + l + 4, t.y + 7 * e),
        ctx.fill(),
        (ctx.fillStyle = BI ? "#E4D6FF" : "#F38DB5"),
        ctx.beginPath(),
        ctx.moveTo(t.x + l - 1.5, t.y + 12.5 * e),
        ctx.lineTo(t.x + l, t.y + 16 * e),
        ctx.lineTo(t.x + l + 1.5, t.y + 12.5 * e),
        ctx.fill());
  for (const l of [-1, 1])
    ((ctx.fillStyle = BI ? "#9C72E2" : "#5E2E63"),
      ctx.beginPath(),
      ctx.moveTo(t.x + 26 * l, t.y - 4),
      ctx.lineTo(t.x + 35 * l, t.y),
      ctx.lineTo(t.x + 26 * l, t.y + 4),
      ctx.fill());
  ((ctx.fillStyle = "#7E5038"),
    rr(t.x - 28, t.y - 8, 56, 16, 8),
    ctx.fill(),
    (ctx.fillStyle = "#9A6648"),
    rr(t.x - 26, t.y - 8, 52, 9, 4.5),
    ctx.fill(),
    (ctx.strokeStyle = "#6E4434"),
    (ctx.lineWidth = 1),
    ctx.beginPath(),
    ctx.moveTo(t.x - 14, t.y + 2),
    ctx.lineTo(t.x - 2, t.y + 2),
    ctx.moveTo(t.x + 6, t.y - 2),
    ctx.lineTo(t.x + 18, t.y - 2),
    ctx.stroke());
  for (const l of [t.x - 28, t.x + 28])
    ((ctx.fillStyle = "#D9AE80"),
      ell(l, t.y, 4, 7.5),
      (ctx.strokeStyle = "#A9714F"),
      ctx.beginPath(),
      ctx.ellipse(l, t.y, 2, 4, 0, 0, 6.283),
      ctx.stroke());
  if (1 === BI) {
    ctx.fillStyle = "#C08A2C";
    for (const l of [-20, 18]) (rr(t.x + l, t.y - 8, 4, 16, 1.5), ctx.fill());
    ctx.fillStyle = "#E8B04A";
    for (const l of [-20, 18]) (rr(t.x + l + 1, t.y - 8, 1.4, 16, 0.7), ctx.fill());
    ctx.fillStyle = "#5E3A2A";
    for (const l of [-1, 1])
      (ell(t.x + 28 * l, t.y, 4, 8),
        (ctx.fillStyle = "#B07A56"),
        ell(t.x + 28 * l, t.y, 2.4, 5),
        (ctx.fillStyle = "#5E3A2A"));
    blossom(t.x, t.y - 9, 3.4, "#F7B6CF", "#E86E9C");
  }
}
function drawBlower(t) {
  if (1 === BI) return void drawPinwheel(t);
  const l = t.y;
  for (let e = 0; e < 7; e++) {
    const c = (95 * T + 33 * e) % t.h,
      o = l - 30 - c,
      i = 0.55 * Math.max(0, 1 - c / t.h),
      a = 6 * Math.sin(4 * T + e);
    ((ctx.strokeStyle = `rgba(200,236,252,${i})`),
      (ctx.lineWidth = 2),
      (ctx.lineCap = "round"),
      ctx.beginPath(),
      ctx.moveTo(t.x - 6 + a, o + 8),
      ctx.quadraticCurveTo(t.x + 0.5 * a, o, t.x + 6 + a, o + 6),
      ctx.stroke(),
      e % 2 == 0 && (ctx.beginPath(), ctx.arc(t.x + a + (e % 4 ? 4 : -4), o - 6, 3.2, 0, 4.5), ctx.stroke()));
  }
  ((ctx.fillStyle = "#6E4434"),
    rr(t.x - 9, l - 6, 18, 6, 2),
    ctx.fill(),
    (ctx.fillStyle = "#B8734F"),
    rr(t.x - 6, l - 27, 12, 22, 3),
    ctx.fill(),
    (ctx.fillStyle = "#D08B62"),
    rr(t.x - 4, l - 25, 3, 18, 1.5),
    ctx.fill(),
    (ctx.fillStyle = "#9A5A3C"),
    rr(t.x - 9, l - 31, 18, 6, 3),
    ctx.fill(),
    rr(t.x - 7, l - 16, 14, 3, 1.5),
    ctx.fill(),
    (ctx.fillStyle = "#3E3250"),
    ell(t.x, l - 30, 6, 1.6));
}
function drawPFall(t) {
  const l = t.y1 - t.y0;
  ((ctx.fillStyle = "#7EC8F2"),
    ctx.fillRect(t.x, t.y0, t.w, l),
    (ctx.fillStyle = "#A8DCF7"),
    ctx.fillRect(t.x, t.y0, 3, l),
    ctx.fillRect(t.x + t.w - 3, t.y0, 3, l),
    (ctx.fillStyle = "#D3EEFC"));
  for (let e = 0; e < 3; e++)
    for (let c = ((210 * T + 21 * e) % 36) - 36; c < l; c += 36) {
      const o = Math.max(0, c),
        i = Math.min(l, c + 20);
      i > o && ctx.fillRect(t.x + 4 + (e * (t.w - 10)) / 2.2, t.y0 + o, 2.4, i - o);
    }
  ((ctx.fillStyle = C.rock),
    rr(t.x - 8, t.y0 - 6, t.w + 16, 10, 5),
    ctx.fill(),
    (ctx.fillStyle = C.grass),
    rr(t.x - 9, t.y0 - 8, t.w + 18, 5, 2.5),
    ctx.fill(),
    (ctx.fillStyle = "rgba(240,250,255,.9)"));
  for (let l = 0; l < 4; l++) circ(t.x + (l * t.w) / 3, t.y0 + 3 + 1.2 * Math.sin(6 * T + l), 3.5);
  ctx.fillStyle = "rgba(235,248,255,.85)";
  for (let l = 0; l < 5; l++)
    circ(t.x - 8 + (l * (t.w + 16)) / 4, t.y1 + 2 * Math.sin(5 * T + l), 5 + (l % 2) * 3);
  ((ctx.fillStyle = "rgba(235,248,255,.35)"), circ(t.x + t.w / 2, t.y1 - 4, t.w));
}
function drawSpring(t) {
  const l = 14 * (1 - 0.55 * t.sq),
    e = t.y - 4 - l;
  ((ctx.fillStyle = "#6E6596"),
    rr(t.x - 14, t.y - 5, 28, 5, 2),
    ctx.fill(),
    (ctx.strokeStyle = "#8F73D6"),
    (ctx.lineWidth = 3),
    (ctx.lineJoin = "round"),
    ctx.beginPath());
  for (let e = 0; e <= 6; e++) {
    const c = t.y - 5 - (l * e) / 6,
      o = t.x + (e % 2 ? -10 : 10);
    e ? ctx.lineTo(o, c) : ctx.moveTo(t.x - 10, c);
  }
  (ctx.stroke(),
    (ctx.fillStyle = "#F38DB5"),
    rr(t.x - 15, e - 7, 30, 8, 4),
    ctx.fill(),
    (ctx.fillStyle = "#F7B6CF"),
    rr(t.x - 12, e - 7, 24, 3, 1.5),
    ctx.fill());
}
function drawHide(t) {
  const l = Math.hypot(P.x + P.w / 2 - t.x, P.y + P.h / 2 - t.y) < 40;
  (ctx.save(),
    (ctx.globalAlpha = l ? 0.3 : 1),
    sakCanopy(t.x + 4, t.y - 4, 1.25, ["#EBA9C9", "#F2C2D8", "#DD94BB"]),
    blossom(t.x + 12, t.y - 12, 3.4, "#fff"),
    ctx.restore(),
    !l &&
      Math.sin(2.2 * T) > 0.6 &&
      ((ctx.fillStyle = "rgba(255,246,200,.9)"), circ(t.x + 24, t.y - 6 + 4 * Math.sin(3 * T), 1.5)));
}
function drawSakDeco(t) {
  for (const l of t.sak)
    "tree" === l[0]
      ? sakTree(l[1], t.y - 1, l[2])
      : "stoneL" === l[0]
        ? stoneL(l[1], t.y - 1, l[2])
        : "paperL" === l[0]
          ? paperL(l[1], t.y + 26 + 8 * l[2], 0.9)
          : banner(l[1], t.y + 12, 26 + 8 * l[2]);
}
