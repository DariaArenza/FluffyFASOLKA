// 12_rysowanie_mapy.js — rysowanie mapy, część 1: wyspy, dekoracje, pnącza, liny, huśtawki, ściany, kolce, dzwonek-trampolina (drawBell), kielich-platforma (drawPetal), wiatr, mgła, ser (drawCheese), kryształy, start i kapliczka
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
function sideFall(t) {
  ((ctx.fillStyle = "#8FCDF3"), ctx.fillRect(t.x - 9, t.y, 18, t.h), (ctx.fillStyle = "#C9EAFB"));
  for (let l = 0; l < 2; l++)
    for (let e = ((130 * T + 13 * l) % 30) - 30; e < t.h; e += 30) {
      const c = Math.max(0, e),
        o = Math.min(t.h, e + 16);
      o > c && ctx.fillRect(t.x - 5 + 7 * l, t.y + c, 2.5, o - c);
    }
  ctx.fillStyle = "rgba(235,248,255,.8)";
  for (let l = 0; l < 5; l++)
    circ(t.x - 12 + 6 * l, t.y + t.h - 2 + 2 * Math.sin(5 * T + l), 5 + (l % 2) * 3);
  ((ctx.fillStyle = "rgba(235,248,255,.35)"), circ(t.x, t.y + t.h - 6, 18));
}
function drawIsle(t) {
  if (1 === BI && !SL && !cave && t.bot) return void drawIsleSak(t);
  ((ctx.fillStyle = C.rock), ctx.beginPath(), ctx.moveTo(t.x + 2, t.y), ctx.lineTo(t.x + t.w - 2, t.y));
  for (let l = t.bot.length - 1; l >= 0; l--) ctx.lineTo(t.bot[l][0], t.bot[l][1]);
  (ctx.closePath(), ctx.fill());
  const l = t.bot.length,
    e = Math.max(1, Math.floor(0.3 * l));
  ((ctx.fillStyle = C.rockL),
    ctx.beginPath(),
    ctx.moveTo(t.x + 2, t.y + 6),
    ctx.lineTo(t.bot[e][0], t.y + 6),
    ctx.lineTo(t.bot[e][0] - 4, t.bot[e][1] - 6));
  for (let l = e - 1; l >= 0; l--) ctx.lineTo(t.bot[l][0] + (l ? 0 : 2), t.bot[l][1] - (l ? 3 : 0));
  (ctx.closePath(), ctx.fill(), (ctx.fillStyle = C.rockD));
  for (const l of t.cracks) (rr(l[0], l[1], l[2], 5, 2.5), ctx.fill());
  (0 !== BI || SL || lavBand(t),
    (ctx.fillStyle = C.grass),
    rr(t.x - 4, t.y - 4, t.w + 8, 9, 4.5),
    ctx.fill());
  let c = 0;
  for (let l = t.x - 2; l < t.x + t.w; l += 8, c++) circ(l + 4, t.y + 5, 3.6 + (c % 3 == 0 ? 1.4 : 0));
  for (const l of t.drips) (rr(l[0], t.y + 5, 5, l[1] + 3, 2.5), ctx.fill());
  ((ctx.fillStyle = C.grassL), rr(t.x, t.y - 4, t.w, 3, 1.5), ctx.fill(), (ctx.fillStyle = C.grassD));
  for (const l of t.tufts)
    (ctx.beginPath(),
      ctx.moveTo(l[0] - 3, t.y - 2),
      ctx.lineTo(l[0] - 1, t.y - 4 - l[1]),
      ctx.lineTo(l[0] + 1, t.y - 2),
      ctx.lineTo(l[0] + 3, t.y - 3 - 0.7 * l[1]),
      ctx.lineTo(l[0] + 4, t.y - 2),
      ctx.fill());
  if ("ground" !== t.t) {
    const l = ["#7CC862", "#5FAA4B"];
    (("ledge" === t.t && "L" === t.side) || bush(t.x + 1, t.y + 1, 0.72, 0.82 * Math.PI, l, 3),
      ("ledge" === t.t && "R" === t.side) || bush(t.x + t.w - 1, t.y + 1, 0.72, 0.18 * Math.PI, l, 3));
  }
  for (const l of t.vines) drawVine(l, C.vine, C.vleaf);
  t.sak && drawSakDeco(t);
  for (const l of t.deco) drawDeco(l, t.y - 1);
}
function drawDeco(t, l) {
  const e = t[1];
  switch (t[0]) {
    case "fl":
      ((ctx.strokeStyle = C.grassD),
        (ctx.lineWidth = 1.4),
        ctx.beginPath(),
        ctx.moveTo(e, l),
        ctx.lineTo(e, l - 8),
        ctx.moveTo(e + 4, l),
        ctx.lineTo(e + 5, l - 5),
        ctx.stroke(),
        flower(e, l - 10, 2.7),
        flower(e + 5, l - 7, 2, "#EADCFF"));
      break;
    case "lv":
      for (let t = 0; t < 3; t++) lavender(e - 4 + 4 * t, l, 10 + (t % 2) * 4, 0.18 * (t - 1));
      break;
    case "gc":
      grass(e, l, 0.9, C.grassD);
      break;
    case "bl":
      (grass(e, l, 0.7, C.grassD),
        blossom(e - 3, l - 6, 3.4),
        blossom(e + 4, l - 4, 2.8, "#FFFFFF"),
        blossom(e + 1, l - 10, 2.4, "#F9CDE0"));
      break;
    case "ms":
      (shroomG(e, l, 0.8), shroomG(e + 6, l, 0.55));
      break;
    case "bush":
      bush(e, l, 0.62, -Math.PI / 2, ["#6DBB55", "#58A247"], 5);
      break;
    default:
      (pebble(e, l, "#7A76B8"), pebble(e + 6, l, "#8C88C6"));
  }
}
function drawVine(t, l, e) {
  const c = 2.5 * Math.sin(1.4 * T + t.ph);
  ((ctx.strokeStyle = l),
    (ctx.lineWidth = 2),
    (ctx.lineCap = "round"),
    ctx.beginPath(),
    ctx.moveTo(t.x, t.y),
    ctx.quadraticCurveTo(t.x + c, t.y + t.l / 2, t.x + 1.4 * c, t.y + t.l),
    ctx.stroke(),
    (ctx.fillStyle = e));
  let o = 0;
  for (let l = 5; l < t.l; l += 7, o++) {
    const e = l / t.l,
      i = o % 2 ? 1 : -1;
    ell(t.x + 1.3 * c * e + 3.6 * i, t.y + l, 4, 2.3, 0.6 * i);
  }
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
function drawSwing(t) {
  const l = t.y0 - 78,
    e = t.x0 - 12,
    c = t.w + 24,
    o = t.x0 + 10,
    i = t.x0 + t.w - 10;
  for (const t of [e + 8, e + c - 8]) {
    const e = ctx.createLinearGradient(0, l - 80, 0, l);
    (e.addColorStop(0, "rgba(169,127,88,0)"),
      e.addColorStop(1, "rgba(169,127,88,1)"),
      (ctx.strokeStyle = e),
      (ctx.lineWidth = 2.2),
      ctx.beginPath(),
      ctx.moveTo(t, l - 80),
      ctx.lineTo(t, l - 4),
      ctx.stroke());
  }
  ((ctx.fillStyle = "#7E5038"),
    rr(e, l - 7, c, 13, 6.5),
    ctx.fill(),
    (ctx.fillStyle = "#9A6648"),
    rr(e + 2, l - 7, c - 4, 8, 4),
    ctx.fill(),
    (ctx.fillStyle = "#B07A56"),
    rr(e + 8, l - 5.5, c - 16, 2.4, 1.2),
    ctx.fill(),
    (ctx.strokeStyle = "#6E4434"),
    (ctx.lineWidth = 1),
    ctx.beginPath(),
    ctx.moveTo(e + 18, l + 1),
    ctx.lineTo(e + 30, l + 1),
    ctx.moveTo(e + c - 34, l - 2),
    ctx.lineTo(e + c - 22, l - 2),
    ctx.stroke());
  for (const t of [e, e + c])
    ((ctx.fillStyle = "#D9AE80"),
      ell(t, l - 0.5, 4.2, 6.5),
      (ctx.strokeStyle = "#A9714F"),
      (ctx.lineWidth = 1),
      ctx.beginPath(),
      ctx.ellipse(t, l - 0.5, 2.2, 3.6, 0, 0, 6.283),
      ctx.stroke());
  for (const t of [e + 8, e + c - 8, o, i]) {
    ((ctx.fillStyle = "#C9A27E"),
      rr(t - 3, l - 8, 6, 15, 2),
      ctx.fill(),
      (ctx.strokeStyle = "#A97F58"),
      (ctx.lineWidth = 0.9),
      ctx.beginPath());
    for (let e = 0; e < 3; e++) (ctx.moveTo(t - 3, l - 5 + 4 * e), ctx.lineTo(t + 3, l - 3 + 4 * e));
    ctx.stroke();
  }
  for (let t = 0; t < 5; t++)
    tleaf(e + 16 + 9 * t, l - 5 + (t % 2) * 8, 8, 3, t % 2 ? 0.6 : -0.6, "#8ED36B", "#6CBB54");
  (wisteria(e + c - 24, l + 6, 18, C.lav, "#CBB7F2"),
    rope(o, l + 6, t.x + 10, t.y + 2),
    rope(i, l + 6, t.x + t.w - 10, t.y + 2),
    tleaf((o + t.x + 10) / 2, (l + t.y) / 2, 8, 3, -0.4, "#8ED36B", "#6CBB54"),
    tleaf((o + t.x + 10) / 2 + 1, (l + t.y) / 2 + 8, 7, 2.6, Math.PI + 0.4, "#8ED36B", "#6CBB54"),
    (ctx.fillStyle = "#7A4C36"),
    rr(t.x, t.y + 1, t.w, 13, 6.5),
    ctx.fill(),
    (ctx.fillStyle = "#9A6648"),
    rr(t.x, t.y, t.w, 10, 5),
    ctx.fill(),
    (ctx.fillStyle = "#B98058"),
    rr(t.x + 5, t.y + 1.5, t.w - 10, 2.6, 1.3),
    ctx.fill(),
    (ctx.strokeStyle = "#86563E"),
    (ctx.lineWidth = 1),
    ctx.beginPath(),
    ctx.moveTo(t.x + 16, t.y + 6),
    ctx.lineTo(t.x + 26, t.y + 6),
    ctx.moveTo(t.x + t.w - 30, t.y + 7),
    ctx.lineTo(t.x + t.w - 18, t.y + 7),
    ctx.stroke());
  for (const l of [t.x + 10, t.x + t.w - 10])
    ((ctx.strokeStyle = "#D8CFC4"),
      (ctx.lineWidth = 1.6),
      ctx.beginPath(),
      ctx.arc(l, t.y + 4.5, 3, 0, 6.283),
      ctx.stroke(),
      (ctx.fillStyle = "#A97F58"),
      circ(l, t.y + 1, 2.6));
  const a = t.x + t.w / 2;
  ((ctx.strokeStyle = "#F2DFC8"),
    (ctx.lineWidth = 1.8),
    (ctx.lineCap = "round"),
    ctx.beginPath(),
    ctx.moveTo(a - 4, t.y + 2.5),
    ctx.lineTo(a, t.y + 5),
    ctx.lineTo(a + 4, t.y + 2.5),
    ctx.moveTo(a - 4, t.y + 6),
    ctx.lineTo(a, t.y + 8.5),
    ctx.lineTo(a + 4, t.y + 6),
    ctx.stroke());
  for (let l = 0; l < 2; l++)
    lavender(t.x + t.w - 6 + 4 * l, t.y + 12, -(9 + 3 * l), Math.PI + (l ? 0.25 : -0.1));
}
function drawWalls(t, l) {
  for (const e of ["L", "R"]) {
    const c = "L" === e ? edgeL : edgeR,
      o = "L" === e ? -OX - 20 : W + OX + 20,
      i = "L" === e ? 1 : -1,
      a = boulders[e];
    ((ctx.fillStyle = C.wall), ctx.beginPath(), ctx.moveTo(o, t));
    for (let e = t; e <= l; e += 8) ctx.lineTo(c(e) - 6 * i, e);
    (ctx.lineTo(o, l), ctx.fill());
    for (const e of a) {
      if (e.y < t - 80 || e.y > l + 80) continue;
      const c = e.y - 0.75 * e.rad;
      if (
        ((ctx.fillStyle = C.wallB),
        rr(e.cx - e.rad, c, 2 * e.rad, 1.55 * e.rad, 0.7 * e.rad),
        ctx.fill(),
        (ctx.fillStyle = C.wallBL),
        rr(e.cx - 0.75 * e.rad, c + 3, 1.5 * e.rad, 0.42 * e.rad, 0.21 * e.rad),
        ctx.fill(),
        (ctx.fillStyle = C.wall),
        rr(e.cx - 0.3 * e.rad + i * e.rad * 0.2, e.y + 0.2 * e.rad, 0.55 * e.rad, 5, 2.5),
        ctx.fill(),
        e.moss)
      ) {
        ((ctx.fillStyle = C.wMoss), rr(e.cx - 0.8 * e.rad, c - 2, 1.6 * e.rad, 7, 3.5), ctx.fill());
        for (let t = 0; t < 4; t++) circ(e.cx - 0.7 * e.rad + t * e.rad * 0.47, c + 4, 2.8 + (t % 2));
      }
    }
    for (const e of a) {
      if (e.y < t - 110 || e.y > l + 110) continue;
      const c = e.y - 0.75 * e.rad + 1,
        o = e.cx + i * e.rad * 0.25,
        a = e.s;
      switch (e.k) {
        case 0:
          bush(o, c, a, -Math.PI / 2 + 0.35 * i, [C.lw2, C.lw1], 5);
          break;
        case 1:
          for (let t = 0; t < 5; t++)
            lavender(o - 8 + 4 * t, c, 14 * a + (t % 2) * 5, 0.14 * (t - 2) + 0.15 * i, C.lav);
          grass(o - 10, c, 0.9, C.lw1);
          break;
        case 2:
          (fern(o, c, 30 * a, -Math.PI / 2 + 0.7 * i, C.lw2),
            fern(o - 4 * i, c, 24 * a, -Math.PI / 2 + 0.2 * i, C.lw1));
          break;
        case 3:
          (grass(o, c, 1, C.lw1), (ctx.strokeStyle = C.lw1), (ctx.lineWidth = 1.4));
          for (const [t, l] of [
            [-5, 10],
            [2, 14],
            [8, 9],
          ])
            (ctx.beginPath(),
              ctx.moveTo(o + t, c),
              ctx.lineTo(o + t, c - l),
              ctx.stroke(),
              flower(o + t, c - l - 2, 2.8));
          break;
        case 4:
          (shroomG(o - 5, c, 1.1 * a), shroomG(o + 5, c, 0.8 * a), grass(o + 11, c, 0.8, C.lw1));
          break;
        case 5:
          (wisteria(e.cx + i * e.rad * 0.4, e.y + 0.72 * e.rad, 24 + 22 * e.a, C.lav, "#CBB7F2"),
            wisteria(e.cx + i * e.rad * 0.05, e.y + 0.76 * e.rad, 16 + 14 * e.a, "#CBB7F2", C.lav),
            grass(o, c, 0.8, C.lw1));
          break;
        default:
          (bush(o, c, 1.25 * a, -Math.PI / 2 + 0.25 * i, [C.lw1, C.lw3], 7), flower(o + 6 * i, c - 13, 3.2));
      }
      e.moss &&
        e.a < 0.5 &&
        drawVine(
          { x: e.cx + i * e.rad * 0.6, y: e.y + 0.6 * e.rad, l: 22 + 50 * e.a, ph: e.y },
          C.vine,
          C.lw2,
        );
    }
  }
}
function drawButterflies() {
  for (const t of butterflies) {
    const l = t.x + 34 * Math.sin(0.6 * T + t.ph),
      e = t.y + 16 * Math.sin(1.3 * T + 2 * t.ph),
      c = 0.25 + 0.9 * Math.abs(Math.sin(11 * T + t.ph));
    (ctx.save(),
      ctx.translate(l, e),
      ctx.scale(0.8, 0.8),
      (ctx.fillStyle = t.c),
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
}
function drawSpikes(t) {
  if (1 !== BI) {
    ((ctx.fillStyle = "#4A2550"), rr(t.x - 1, t.y - 3, t.w + 2, 4, 2), ctx.fill());
    for (let l = t.x; l < t.x + t.w - 1; l += 12)
      ((ctx.fillStyle = "#5E2E63"),
        ctx.beginPath(),
        ctx.moveTo(l, t.y),
        ctx.lineTo(l + 6, t.y - 15),
        ctx.lineTo(l + 12, t.y),
        ctx.fill(),
        (ctx.fillStyle = "#7C4482"),
        ctx.beginPath(),
        ctx.moveTo(l, t.y),
        ctx.lineTo(l + 6, t.y - 15),
        ctx.lineTo(l + 6, t.y),
        ctx.fill(),
        (ctx.fillStyle = "#F38DB5"),
        ctx.beginPath(),
        ctx.moveTo(l + 3.6, t.y - 9),
        ctx.lineTo(l + 6, t.y - 15),
        ctx.lineTo(l + 8.4, t.y - 9),
        ctx.fill());
  } else drawCrysSpikes(t);
}
function drawBell(t) {
  ((ctx.strokeStyle = "#5FAA4B"),
    (ctx.lineWidth = 2.6),
    (ctx.lineCap = "round"),
    ctx.beginPath(),
    ctx.moveTo(t.x, t.y),
    ctx.quadraticCurveTo(t.x - 4, t.y - 10, t.x + 1, t.y - 17),
    ctx.stroke(),
    tleaf(t.x, t.y - 2, 12, 4, -2.4, "#7CC862", "#5FAA4B"),
    tleaf(t.x, t.y - 4, 11, 3.5, -0.7, "#7CC862", "#5FAA4B"),
    ctx.save(),
    ctx.translate(t.x + 1, t.y - 17),
    ctx.scale(1 + 0.25 * t.sq, 1 - 0.35 * t.sq),
    (ctx.fillStyle = "#A985E6"),
    ctx.beginPath(),
    ctx.moveTo(-14, -13),
    ctx.quadraticCurveTo(-13, 4, 0, 4),
    ctx.quadraticCurveTo(13, 4, 14, -13),
    ctx.lineTo(9, -9),
    ctx.lineTo(5, -14),
    ctx.lineTo(0, -9),
    ctx.lineTo(-5, -14),
    ctx.lineTo(-9, -9),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#C9B2F3"),
    ctx.beginPath(),
    ctx.moveTo(-14, -13),
    ctx.quadraticCurveTo(-13, 4, 0, 4),
    ctx.lineTo(0, -9),
    ctx.lineTo(-5, -14),
    ctx.lineTo(-9, -9),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#FFE58A"),
    circ(-3, -8, 1.6),
    circ(3, -8, 1.6),
    circ(0, -11, 1.6),
    ctx.restore());
}
function drawPetal(t) {
  const l = "fall" === t.st ? Math.max(0, Math.min(1, t.tm / 1.6)) : 1 - (t.rise || 0);
  if (l <= 0) return;
  const e = "shake" === t.st ? 1.6 * Math.sin(70 * T) : 0,
    c = "fall" === t.st ? t.fy : 0,
    o = t.w;
  (ctx.save(),
    (ctx.globalAlpha = l),
    ctx.translate(t.x + o / 2 + e, t.y + c),
    ctx.rotate("fall" === t.st ? 0.004 * t.fy : 0.02 * Math.sin(1.3 * T + t.x)));
  if (1 !== BI && CUPIMG.complete && CUPIMG.naturalWidth) {
    const l = 1.1 * o,
      e = (l * CUPIMG.naturalHeight) / CUPIMG.naturalWidth;
    return (
      (ctx.imageSmoothingEnabled = !0),
      (ctx.imageSmoothingQuality = "high"),
      ctx.drawImage(CUPIMG, -l / 2, -0.15 * e, l, e),
      "ok" === t.st &&
        ((ctx.fillStyle = "rgba(255,255,255,.8)"), circ(0.3 * -o + 2 * Math.sin(2 * T + t.y), -1, 1.2)),
      void ctx.restore()
    );
  }
  ((ctx.fillStyle = "#D9B8F2"),
    ctx.beginPath(),
    ctx.moveTo(-o / 2, 0),
    ctx.quadraticCurveTo(0, -8, o / 2, 0),
    ctx.quadraticCurveTo(0.32 * o, 18, 0, 21),
    ctx.quadraticCurveTo(0.32 * -o, 18, -o / 2, 0),
    ctx.fill(),
    (ctx.fillStyle = "#F2E4FC"),
    ell(0, -1.5, 0.42 * o, 3.4),
    (ctx.strokeStyle = "#BF9BE3"),
    (ctx.lineWidth = 1.4),
    ctx.beginPath(),
    ctx.moveTo(0, 3),
    ctx.lineTo(0, 17),
    ctx.moveTo(0, 8),
    ctx.lineTo(0.18 * -o, 5),
    ctx.moveTo(0, 8),
    ctx.lineTo(0.18 * o, 5),
    ctx.stroke(),
    (ctx.strokeStyle = "#5FAA4B"),
    (ctx.lineWidth = 2),
    ctx.beginPath(),
    ctx.moveTo(0, 20),
    ctx.quadraticCurveTo(4, 26, 0, 30),
    ctx.stroke(),
    "ok" === t.st &&
      ((ctx.fillStyle = "rgba(255,255,255,.8)"), circ(0.3 * -o + 2 * Math.sin(2 * T + t.y), -4, 1.2)),
    ctx.restore());
}
function drawWind(t) {
  const l = windState(t);
  if (!l) return;
  const e = 2 === l ? 9 : 4,
    c = 2 === l ? 330 : 110,
    o = t.y0 - t.y1;
  for (let i = 0; i < e; i++) {
    const a = t.y1 + ((i + 0.5) / e) * o + 12 * Math.sin(3.1 * i),
      r = ((T * c + 97 * i) % 540) - 90,
      x = t.dir > 0 ? r : W - r;
    ((ctx.fillStyle = `rgba(255,255,255,${2 === l ? 0.5 : 0.2})`),
      rr(x - (t.dir > 0 ? 34 : 0), a, 26 + (i % 3) * 12, 2.2, 1.1),
      ctx.fill(),
      2 === l &&
        i % 2 == 0 &&
        ((ctx.fillStyle = "#D7C6FA"),
        ell(x + 6 * t.dir, a - 4 + 2 * Math.sin(8 * T + i), 2.6, 1.6, 4 * T + i)));
  }
}
function drawMist() {
  if (!mist.on) return;
  const t = mist.y;
  if (t > camY + VH + 80) return;
  const l = ctx.createLinearGradient(0, t - 46, 0, t + 50),
    e = BD.mist.join(",");
  (l.addColorStop(0, `rgba(${e},0)`),
    l.addColorStop(1, `rgba(${e},.96)`),
    (ctx.fillStyle = l),
    ctx.fillRect(-OX - 20, t - 46, VW + 40, 96),
    (ctx.fillStyle = `rgba(${e},.96)`),
    ctx.fillRect(-OX - 20, t + 49, VW + 40, camY + VH - t + 60),
    (ctx.fillStyle = "rgba(246,241,255,.92)"));
  for (let l = -2; l < Math.ceil(VW / 30) + 3; l++)
    circ(30 * l - OX + ((12 * T) % 30), t + 12 + 5 * Math.sin(1.5 * T + l), 15 + (l % 3) * 5);
  ctx.fillStyle = `rgba(${BD.mistDot},.7)`;
  for (let l = 0; l < 10; l++)
    circ(((71 * l + 18 * T) % VW) - OX, t + 34 + ((37 * l) % 50) + 4 * Math.sin(2 * T + l), 1.6);
}
function drawMarker() {
  if (P.onG || P.dead > 0 || won) return;
  const t = P.x + P.w / 2;
  let l = null;
  for (const e of plats) {
    if (e.petal && "ok" !== e.st && "shake" !== e.st) continue;
    if ((e.t, t < e.x || t > e.x + e.w)) continue;
    const c = "rope" === e.t ? ropeY(e, t) : e.y;
    c >= P.y + P.h - 2 && (!l || c < l.sy) && ((l = e), (l.sy = c));
  }
  if (!l) return;
  const e = l.sy,
    c = e - (P.y + P.h),
    o = Math.max(0.3, 1 - c / 320);
  ((ctx.strokeStyle = `rgba(255,255,255,${0.9 * o})`),
    (ctx.lineWidth = 1.5),
    ctx.beginPath(),
    ctx.ellipse(t, e - 3, 6 + Math.min(6, c / 40), 2.2, 0, 0, 6.283),
    ctx.stroke(),
    (ctx.fillStyle = `rgba(255,255,255,${o})`),
    circ(t, e - 3, 1.6));
}
function drawBouncer(t) {
  return t.bell
    ? drawBell(t)
    : t.spring
      ? drawSpring(t)
      : ((ctx.fillStyle = "#F1E9DA"),
        rr(t.x - 6, t.y - 14, 12, 14, 4),
        ctx.fill(),
        ctx.save(),
        ctx.translate(t.x, t.y - 14),
        ctx.scale(1 + 0.25 * t.sq, 1 - 0.3 * t.sq),
        (ctx.fillStyle = C.shroom),
        ctx.beginPath(),
        ctx.ellipse(0, 0, 18, 13, 0, Math.PI, 6.283),
        ctx.closePath(),
        ctx.fill(),
        (ctx.fillStyle = "#fff"),
        circ(-8, -5, 3),
        circ(3, -9, 2.5),
        circ(10, -3, 2.2),
        void ctx.restore());
}
function drawCheese(t, l, e) {
  // klin sera: przód (C.cheese), jasny wierzch, ciemniejsza skórka z prawej, dziurki w środku bryły
  ((e = e || 1),
    ctx.save(),
    ctx.translate(t, l),
    ctx.scale(e, e),
    (ctx.fillStyle = "#FCE08A"),
    ctx.beginPath(),
    ctx.moveTo(-10, -1),
    ctx.lineTo(10, -6),
    ctx.lineTo(7, -1),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = C.cheeseD),
    ctx.beginPath(),
    ctx.moveTo(7, -1),
    ctx.lineTo(10, -6),
    ctx.lineTo(10, 3),
    ctx.lineTo(7, 6),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = C.cheese),
    ctx.beginPath(),
    ctx.moveTo(-10, -1),
    ctx.lineTo(7, -1),
    ctx.lineTo(7, 6),
    ctx.lineTo(-9, 6),
    ctx.quadraticCurveTo(-10, 6, -10, 5),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = C.cheeseD),
    circ(-4.5, 2.8, 1.7),
    circ(2.5, 1.8, 1.3),
    circ(1, 4.4, 0.9),
    (ctx.fillStyle = "#EFC25A"),
    ell(4, -2.6, 1.3, 0.6, -0.24),
    ctx.restore());
}
function drawCrystalShape(t, l, e) {
  (ctx.save(),
    ctx.translate(t, l),
    ctx.scale(e, e),
    (ctx.fillStyle = C.crys),
    ctx.beginPath(),
    ctx.moveTo(0, -14),
    ctx.lineTo(7, -4),
    ctx.lineTo(5, 10),
    ctx.lineTo(-5, 10),
    ctx.lineTo(-7, -4),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = C.crysL),
    ctx.beginPath(),
    ctx.moveTo(0, -14),
    ctx.lineTo(-7, -4),
    ctx.lineTo(-5, 10),
    ctx.lineTo(-1, 10),
    ctx.lineTo(-1, -4),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = C.crys),
    ctx.beginPath(),
    ctx.moveTo(6, 10),
    ctx.lineTo(11, 1),
    ctx.lineTo(13, 10),
    ctx.fill(),
    ctx.beginPath(),
    ctx.moveTo(-6, 10),
    ctx.lineTo(-11, 3),
    ctx.lineTo(-12, 10),
    ctx.fill(),
    ctx.restore());
}
function drawCrystal(t) {
  ((ctx.fillStyle = "#8C83B8"),
    rr(t.x - 12, t.py - 13, 24, 13, 3),
    ctx.fill(),
    (ctx.fillStyle = "#A79ED0"),
    rr(t.x - 15, t.py - 15, 30, 5, 2),
    ctx.fill());
  const l = t.y + 2 * Math.sin(2.4 * T + t.x);
  if (
    ((ctx.fillStyle = t.got ? "rgba(190,230,255,.45)" : "rgba(190,230,255,.28)"),
    circ(t.x, l, 18 + 2 * Math.sin(3 * T)),
    drawCrystalShape(t.x, l, 1),
    !t.got)
  ) {
    ((ctx.strokeStyle = "rgba(255,255,255,.8)"), (ctx.lineWidth = 1.5));
    for (let e = 0; e < 3; e++) {
      const c = 0.7 * e - 2.2,
        o = 22,
        i = 27;
      (ctx.beginPath(),
        ctx.moveTo(t.x + Math.cos(c) * o, l + Math.sin(c) * o),
        ctx.lineTo(t.x + Math.cos(c) * i, l + Math.sin(c) * i),
        ctx.stroke());
    }
  }
}
function drawStartSak() {
  const t = 2600;
  (sakTree(34, t, 1.25),
    torii(180, t, 1.25),
    stoneL(96, t, 1.1),
    stoneL(264, t, 1.1),
    sakTree(330, t, 1.05, "#7B4A5E", ["#F9CDE0", "#FDE3EE", "#F5B5D2"]));
  for (const [l, e] of [
    [126, 1],
    [236, 0.9],
    [300, 1],
  ])
    blossom(l, t - 5, 3.4 * e);
  (grass(150, t, 1, C.grassD), grass(215, t, 1, C.grassD));
}
function drawStart() {
  if (1 === BI) return drawStartSak();
  const t = 180,
    l = 2600;
  ((ctx.fillStyle = C.stone), archPath(t, l, 44, 40), ctx.fill(), (ctx.fillStyle = C.stoneL));
  for (let l = 0; l < 7; l++) {
    const e = Math.PI + (l * Math.PI) / 6;
    (ctx.save(),
      ctx.translate(t + 40 * Math.cos(e), 2560 + 40 * Math.sin(e)),
      ctx.rotate(e + Math.PI / 2),
      rr(-7, -4, 14, 8, 2),
      ctx.fill(),
      ctx.restore());
  }
  ((ctx.fillStyle = "#2B4A88"),
    archPath(t, l, 30, 38),
    ctx.fill(),
    ctx.save(),
    archPath(t, l, 30, 38),
    ctx.clip(),
    (ctx.fillStyle = "#3B6CB4"),
    circ(t, l - 6, 26 + 2 * Math.sin(2 * T)),
    ctx.restore(),
    drawCrystalShape(t, 2586, 1.1));
  for (const t of [70, 290]) {
    ((ctx.fillStyle = C.woodD),
      rr(t - 3, 2538, 6, 62, 2),
      ctx.fill(),
      rr(t - 3, 2538, t < 180 ? 22 : -22, 5, 2),
      ctx.fill());
    const l = t + (t < 180 ? 17 : -17);
    ((ctx.strokeStyle = C.woodD),
      (ctx.lineWidth = 1.5),
      ctx.beginPath(),
      ctx.moveTo(l, 2543),
      ctx.lineTo(l, 2550),
      ctx.stroke(),
      (ctx.fillStyle = "rgba(255,214,120,.2)"),
      circ(l, 2560, 14 + 1 * Math.sin(4 * T + t)),
      (ctx.fillStyle = C.woodD),
      rr(l - 6, 2550, 12, 17, 3),
      ctx.fill(),
      (ctx.fillStyle = "#FFD866"),
      rr(l - 3.5, 2553, 7, 11, 2),
      ctx.fill());
  }
  for (const [t, e] of [
    [118, 1],
    [244, 0.9],
    [30, 1.1],
    [330, 1],
  ])
    flower(t, l - 6, 3 * e);
  for (let t = 0; t < 5; t++) lavender(14 + 5 * t, l, 14 + (t % 2) * 5, 0.12 * (t - 2));
  for (let t = 0; t < 4; t++) lavender(320 + 5 * t, l, 13 + (t % 2) * 5, 0.12 * (t - 1.5));
  (bush(48, l, 1.1, -Math.PI / 2 + 0.2, ["#6DBB55", "#58A247"], 6),
    fern(236, l, 26, -Math.PI / 2 + 0.6, "#5FAA4B"),
    bush(300, l, 0.9, -Math.PI / 2 - 0.2, ["#6DBB55", "#58A247"], 5),
    shroomG(130, l, 0.9),
    shroomG(138, l, 0.6),
    grass(100, l, 1, C.grassD),
    grass(262, l, 1, C.grassD));
}
function drawShrineSak() {
  const t = goal.x,
    l = 210;
  (pagoda(t + 70, l, 1.05, "#8C80C8", "#5E5494", "rgba(246,217,138,.8)"),
    (ctx.fillStyle = C.stone),
    archPath(t, l, 48, 58),
    ctx.fill(),
    (ctx.fillStyle = "#E9A6C8"),
    archPath(t, l, 34, 56),
    ctx.fill(),
    ctx.save(),
    archPath(t, l, 34, 56),
    ctx.clip(),
    (ctx.fillStyle = "rgba(255,226,120,.35)"),
    circ(t, 170, 30 + 3 * Math.sin(2 * T)),
    ctx.restore());
  for (let l = 0; l < 13; l++) {
    const e = Math.PI + (l * Math.PI) / 12;
    blossom(t + 50 * Math.cos(e), 152 + 50 * Math.sin(e), 5.2, l % 3 ? "#F7B6CF" : "#FFFFFF");
  }
  for (const l of [t - 70, t - 52]) ((ctx.fillStyle = C.woodD), rr(l - 1.5, 146, 3, 64, 1), ctx.fill());
  (banner(t - 61, 148, 34),
    (ctx.fillStyle = "#8C83B8"),
    rr(t - 20, 196, 40, 14, 3),
    ctx.fill(),
    won ? drawBloom() : drawCheese(t, goal.y + 2 * Math.sin(2 * T), 1.8));
  {
    const e = t + 70,
      c = l;
    ((ctx.fillStyle = C.woodD),
      rr(e - 17, c - 24, 34, 12, 4),
      ctx.fill(),
      (ctx.fillStyle = "#F2DFC8"),
      (ctx.font = "700 7.5px Roboto,Helvetica,Arial,sans-serif"),
      (ctx.textAlign = "center"),
      (ctx.textBaseline = "middle"),
      ctx.fillText("WKRÓTCE", e, c - 18),
      (ctx.textAlign = "left"));
  }
  const e = t + 98;
  ((ctx.fillStyle = "#2E2F55"), rr(e - 2, 144, 4, 66, 2), ctx.fill());
  for (let t = 0; t < 4; t++)
    for (let l = 0; l < 3; l++)
      ((ctx.fillStyle = (t + l) % 2 ? "#2E2F55" : "#FFFFFF"),
        ctx.fillRect(e + 2 + 6 * t, 146 + 6 * l + 1.6 * Math.sin(5 * T - t) * (t / 3), 6.4, 6.4));
}
function drawShrine() {
  if (1 === BI) return drawShrineSak();
  const t = goal.x,
    l = 210;
  ((ctx.fillStyle = C.stone), archPath(t, l, 52, 62), ctx.fill(), (ctx.fillStyle = C.stoneL));
  for (let l = 0; l < 9; l++) {
    const e = Math.PI + (l * Math.PI) / 8;
    (ctx.save(),
      ctx.translate(t + 47 * Math.cos(e), 148 + 47 * Math.sin(e)),
      ctx.rotate(e + Math.PI / 2),
      rr(-7, -4, 14, 8, 2),
      ctx.fill(),
      ctx.restore());
  }
  (rr(t - 56, 146, 12, 64, 3),
    ctx.fill(),
    rr(t + 44, 146, 12, 64, 3),
    ctx.fill(),
    (ctx.fillStyle = "#4466A8"),
    archPath(t, l, 36, 60),
    ctx.fill(),
    ctx.save(),
    archPath(t, l, 36, 60),
    ctx.clip(),
    (ctx.fillStyle = "rgba(255,226,120,.25)"),
    circ(t, 166, 40 + 3 * Math.sin(2 * T)),
    (ctx.fillStyle = "rgba(255,226,120,.35)"),
    circ(t, 166, 24),
    ctx.restore(),
    (ctx.strokeStyle = "#FFE58A"),
    (ctx.lineWidth = 2.5),
    (ctx.lineCap = "round"));
  for (let l = 0; l < 7; l++) {
    const e = 0.35 - Math.PI + 0.4 * l,
      c = 26 + 2 * Math.sin(3 * T + l);
    (ctx.beginPath(),
      ctx.moveTo(t + Math.cos(e) * c, 166 + Math.sin(e) * c),
      ctx.lineTo(t + Math.cos(e) * (c + 7), 166 + Math.sin(e) * (c + 7)),
      ctx.stroke());
  }
  ((ctx.fillStyle = "#8C83B8"),
    rr(t - 20, 196, 40, 14, 3),
    ctx.fill(),
    won ? drawBloom() : drawCheese(t, goal.y + 2 * Math.sin(2 * T), 1.8));
  for (const l of [t - 62, t + 62]) {
    for (let t = 0; t < 3; t++) leaf(l, 208, 20, 6, -Math.PI / 2 + 0.6 * (t - 1), t % 2 ? C.lw1 : C.lw2);
    flower(l + (l < t ? -6 : 6), 198, 3.2);
  }
  (drawVine({ x: t - 44, y: 110, l: 50, ph: 1 }, C.vine, C.vleaf),
    drawVine({ x: t + 40, y: 114, l: 36, ph: 2 }, C.vine, C.vleaf));
  {
    const e = t - 82,
      c = l;
    ((ctx.fillStyle = C.stone),
      archPath(e, c, 16, 24),
      ctx.fill(),
      (ctx.fillStyle = "#7E5038"),
      archPath(e, c, 11, 23),
      ctx.fill(),
      (ctx.strokeStyle = "#6E4434"),
      (ctx.lineWidth = 1.2),
      ctx.beginPath(),
      ctx.moveTo(e, c),
      ctx.lineTo(e, c - 32),
      ctx.stroke(),
      (ctx.fillStyle = "#D9AE80"),
      circ(e + 5, c - 14, 1.6),
      (ctx.fillStyle = C.woodD),
      rr(e - 17, c - 52, 34, 13, 4),
      ctx.fill(),
      (ctx.fillStyle = "#F2DFC8"),
      (ctx.font = "700 7.5px Roboto,Helvetica,Arial,sans-serif"),
      (ctx.textAlign = "center"),
      (ctx.textBaseline = "middle"),
      ctx.fillText("DALEJ", e, c - 45),
      (ctx.textAlign = "left"),
      drawCrystalShape(e, c - 60, 0.45));
    for (let t = 0; t < 2; t++) leaf(e - 15 + 30 * t, c - 2, 10, 3.4, -Math.PI / 2 + (t ? 0.5 : -0.5), C.lw2);
  }
  const e = t + 90;
  ((ctx.fillStyle = "#2E2F55"), rr(e - 2, 144, 4, 66, 2), ctx.fill());
  for (let t = 0; t < 4; t++)
    for (let l = 0; l < 3; l++)
      ((ctx.fillStyle = (t + l) % 2 ? "#2E2F55" : "#FFFFFF"),
        ctx.fillRect(e + 2 + 6 * t, 146 + 6 * l + 1.6 * Math.sin(5 * T - t) * (t / 3), 6.4, 6.4));
}
