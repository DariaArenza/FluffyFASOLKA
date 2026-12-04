// 18c_sekretne_jaskinie_ozdoby.js — wygląd sekretnych poziomów, część 3: jaskinie (caveLayer, rockWall), drobne ozdoby (grzybki, monety, butelki, muszle, żaby, gong, wrak), duże dekoracje slBig, ubieranie wysp, ściany, pierwszy plan, motyle, półki (sBottle, sJar, sBooks…)
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
function rEdge(t, l, e) {
  return (
    Math.sin(0.011 * t + l) * e +
    Math.sin(0.027 * t + 2.3 * l) * e * 0.55 +
    Math.sin(0.063 * t + 4.1 * l) * e * 0.22 +
    Math.sin(0.15 * t + 7 * l) * e * 0.07
  );
}
function caveLayer(t, l, e, c, o, i, a) {
  const r = -t.cam.y * l,
    x = -r - 80,
    n = -r + VH + 80;
  for (const t of [0, 1]) {
    ((ctx.fillStyle = o), ctx.beginPath());
    const l = t ? VW : 0;
    ctx.moveTo(l, x + r);
    for (let l = x; l <= n; l += 10) {
      const o = e + rEdge(l, i + 5.3 * t, c) + c;
      ctx.lineTo(t ? VW - o : o, l + r);
    }
    (ctx.lineTo(l, n + r), ctx.closePath(), ctx.fill());
  }
  if (a) {
    ctx.fillStyle = o;
    for (let t = Math.floor(x / 160); t <= n / 160; t++) {
      const l = 160 * t + r,
        o = Math.abs(43758.5453 * Math.sin(12.9898 * t + i)) % 1;
      if (o < 0.35) continue;
      const a = t % 2,
        x = e + rEdge(160 * t, i + 5.3 * a, c) + c,
        n = a ? VW - x : x,
        s = 40 + 70 * o,
        f = 18 + 18 * o,
        y = a ? -1 : 1;
      (ctx.beginPath(),
        ctx.moveTo(n - 2 * y, l - f),
        ctx.quadraticCurveTo(n + y * s * 0.55, l - 0.4 * f, n + y * s, l + 10 * o),
        ctx.quadraticCurveTo(n + y * s * 0.5, l + 0.5 * f, n - 2 * y, l + f),
        ctx.closePath(),
        ctx.fill());
    }
  }
}
function caveBackdrop(t, l) {
  caveLayer(t, 0.12, 0.16 * VW, 26, l[0], 1.7, !0);
  {
    const e = 0.18 * -t.cam.y;
    for (let t = 0; t < 8; t++) {
      const c = 170 * t + 40 + e;
      if (c < -60 || c > VH + 60) continue;
      const o = Math.abs(1e3 * Math.sin(91.7 * t)) % 1,
        i = VW * (0.3 + 0.4 * o),
        a = 36 + 40 * o;
      ((ctx.fillStyle = l[1]),
        ctx.beginPath(),
        ctx.moveTo(i - a / 2, c),
        ctx.lineTo(i + a / 2, c),
        ctx.lineTo(i + 0.2 * a, c + 0.5 * a),
        ctx.lineTo(i - 0.1 * a, c + 0.7 * a),
        ctx.lineTo(i - 0.35 * a, c + 0.35 * a),
        ctx.closePath(),
        ctx.fill());
      for (let t = 0; t < 4; t++)
        ctx.fillRect(i - a / 2 + 4 + (t * (a - 8)) / 3, c - 5 - (t % 2) * 3, 2.4, 6 + (t % 2) * 3);
      ((ctx.globalAlpha = 0.6), (ctx.fillStyle = l[2]), circ(i + 0.3 * a, c - 8, 5), (ctx.globalAlpha = 1));
    }
  }
  {
    const t = ctx.createLinearGradient(0, 0, 0, VH);
    (t.addColorStop(0, "rgba(200,180,255,0)"),
      t.addColorStop(0.5, "rgba(200,180,255,.06)"),
      t.addColorStop(1, "rgba(200,180,255,.12)"),
      (ctx.fillStyle = t),
      ctx.fillRect(0, 0, VW, VH));
  }
  caveLayer(t, 0.28, 0.06 * VW, 22, l[1], 4.2, !0);
  const e = 0.28 * -t.cam.y;
  for (let t = 0; t < 9; t++) {
    const c = 230 * t + 60,
      o = c + e;
    if (o < -40 || o > VH + 40) continue;
    const i = t % 2,
      a = 0.06 * VW + rEdge(c, 4.2 + 5.3 * i, 22) + 22,
      r = i ? VW - a + 10 : a - 10;
    ((ctx.fillStyle = l[2]),
      circ(r, o, 14),
      ctx.save(),
      (ctx.globalAlpha = 0.7),
      drawCrystalShape(r, o + 2, 0.7),
      ctx.restore());
  }
  ((ctx.fillStyle = l[3] || "rgba(120,96,200,.10)"), ctx.fillRect(0, 0, VW, VH));
}
function rockWall(t, l, e, c) {
  const o = -OX - 60,
    i = W + OX + 60,
    a = 10 * Math.floor((t.cam.y - 120) / 10),
    r = t.cam.y + VH + 120;
  if (((ctx.fillStyle = e[0]), ctx.beginPath(), 0 === l)) {
    ctx.moveTo(o, a);
    for (let t = a; t <= r; t += 10) ctx.lineTo(c + rEdge(t, 2.2, 9) + 9, t);
    ctx.lineTo(o, r);
  } else {
    ctx.moveTo(i, a);
    for (let t = a; t <= r; t += 10) ctx.lineTo(W - c - rEdge(t, 7.9, 9) - 9, t);
    ctx.lineTo(i, r);
  }
  if ((ctx.closePath(), ctx.fill(), (ctx.fillStyle = e[1]), ctx.beginPath(), 0 === l)) {
    ctx.moveTo(o, a);
    for (let t = a; t <= r; t += 10)
      ctx.lineTo(c - 6 + rEdge(t, 2.2, 9) + 9 - 6 * Math.max(0, Math.sin(0.05 * t + 1)), t);
    ctx.lineTo(o, r);
  } else {
    ctx.moveTo(i, a);
    for (let t = a; t <= r; t += 10)
      ctx.lineTo(W - c + 6 - rEdge(t, 7.9, 9) - 9 + 6 * Math.max(0, Math.sin(0.05 * t + 3)), t);
    ctx.lineTo(i, r);
  }
  (ctx.closePath(), ctx.fill(), (ctx.fillStyle = e[2]));
  for (let t = 70 * Math.floor(a / 70); t < r; t += 70) {
    const e = c + rEdge(t, l ? 7.9 : 2.2, 9) + 9,
      o = l ? W - e + 4 : e - 4;
    (ctx.beginPath(),
      ctx.moveTo(o, t),
      ctx.lineTo(o + (l ? 14 : -14), t + 10),
      ctx.lineTo(o + (l ? 6 : -6), t + 26),
      ctx.closePath(),
      ctx.fill());
  }
}
function glowShroom(t, l, e, c) {
  const o = 0.5 + 0.5 * Math.sin(2 * T + t);
  ((ctx.fillStyle = `rgba(190,240,255,${0.18 + 0.12 * o})`),
    circ(t, l - 6 * e, 9 * e),
    (ctx.fillStyle = "#E8E0F8"),
    rr(t - 1.5 * e, l - 6 * e, 3 * e, 6 * e, 1.5 * e),
    ctx.fill(),
    (ctx.fillStyle = c || "#7FD8E8"),
    ctx.beginPath(),
    ctx.ellipse(t, l - 6 * e, 5 * e, 3.6 * e, 0, Math.PI, 0),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#E2F5FF"),
    circ(t - 1.6 * e, l - 7.6 * e, 0.9 * e),
    circ(t + 1.8 * e, l - 8 * e, 0.7 * e));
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
function coinPile(t, l, e) {
  ctx.fillStyle = "#E3A52C";
  for (let c = 0; c < e; c++) ell(t - 2 * e + 4 * c, l - 1 - (c % 2), 3.2, 1.6);
  ctx.fillStyle = "#F7C844";
  for (let c = 0; c < e - 1; c++) ell(t - 2 * e + 2 + 4 * c, l - 3 - (c % 2), 3.2, 1.6);
}
function bottleMsg(t, l, e) {
  (ctx.save(),
    ctx.translate(t, l),
    ctx.rotate(e),
    (ctx.fillStyle = "rgba(140,210,190,.7)"),
    rr(-7, -3, 12, 6, 3),
    ctx.fill(),
    rr(4, -1.5, 4, 3, 1),
    ctx.fill(),
    (ctx.fillStyle = "#F2E6CF"),
    rr(-5, -1.5, 7, 3, 1),
    ctx.fill(),
    (ctx.fillStyle = "#8A5A40"),
    rr(7, -1.5, 2, 3, 0.5),
    ctx.fill(),
    ctx.restore());
}
function ropeCoil(t, l) {
  ((ctx.strokeStyle = "#C9A57A"), (ctx.lineWidth = 2));
  for (let e = 7; e > 1; e -= 2)
    (ctx.beginPath(), ctx.ellipse(t, l - 3, e, 0.45 * e, 0, 0, 6.283), ctx.stroke());
}
function shell(t, l, e) {
  ((ctx.fillStyle = e || "#F7B6CF"),
    ctx.beginPath(),
    ctx.moveTo(t - 4, l),
    ctx.quadraticCurveTo(t, l - 8, t + 4, l),
    ctx.closePath(),
    ctx.fill(),
    (ctx.strokeStyle = "rgba(0,0,0,.15)"),
    (ctx.lineWidth = 0.6));
  for (const e of [-2, 0, 2]) (ctx.beginPath(), ctx.moveTo(t, l - 1), ctx.lineTo(t + e, l - 5), ctx.stroke());
}
function starfish(t, l) {
  ((ctx.fillStyle = "#F2A23C"), ctx.beginPath());
  for (let e = 0; e < 10; e++) {
    const c = -Math.PI / 2 + (e * Math.PI) / 5,
      o = e % 2 ? 2 : 5;
    ctx.lineTo(t + Math.cos(c) * o, l - 3 + Math.sin(c) * o);
  }
  (ctx.closePath(), ctx.fill());
}
function frog(t, l) {
  const e = 1.5 * Math.max(0, Math.sin(1.4 * T + t));
  ((ctx.fillStyle = "#7CB85A"),
    ell(t, l - 3 - e, 5, 3.4),
    circ(t - 2.5, l - 6 - e, 2),
    circ(t + 2.5, l - 6 - e, 2),
    (ctx.fillStyle = "#fff"),
    circ(t - 2.5, l - 6.4 - e, 1.1),
    circ(t + 2.5, l - 6.4 - e, 1.1),
    (ctx.fillStyle = "#2E2A36"),
    circ(t - 2.5, l - 6.4 - e, 0.5),
    circ(t + 2.5, l - 6.4 - e, 0.5));
}
function iris(t, l) {
  ((ctx.strokeStyle = "#5F9E48"),
    (ctx.lineWidth = 1.2),
    ctx.beginPath(),
    ctx.moveTo(t, l),
    ctx.lineTo(t, l - 12),
    ctx.stroke(),
    leaf(t, l - 2, 10, 2, -1.3, "#7CB85A"),
    (ctx.fillStyle = "#8E6AD8"),
    ell(t - 2, l - 13, 2, 3.4, -0.5),
    ell(t + 2, l - 13, 2, 3.4, 0.5),
    (ctx.fillStyle = "#B48AE6"),
    ell(t, l - 15, 1.8, 3.4),
    (ctx.fillStyle = "#F7C844"),
    circ(t, l - 12.5, 0.8));
}
function dragonfly(t, l) {
  const e = 0.4 + 0.6 * Math.abs(Math.sin(20 * T + t));
  ((ctx.fillStyle = "#4E7AB8"),
    rr(t - 6, l - 0.8, 12, 1.6, 0.8),
    ctx.fill(),
    (ctx.fillStyle = "rgba(200,236,255,0.7)"),
    ctx.save(),
    ctx.translate(t + 2, l),
    ctx.scale(1, e),
    ell(-2, -3, 4, 1.6, -0.3),
    ell(-2, 3, 4, 1.6, 0.3),
    ell(3, -3, 4, 1.6, 0.3),
    ell(3, 3, 4, 1.6, -0.3),
    ctx.restore());
}
function incense(t, l, e) {
  ((ctx.fillStyle = "#C08A2C"),
    ell(t, l - 3, 6, 3),
    rr(t - 4, l - 6, 8, 4, 2),
    ctx.fill(),
    (ctx.strokeStyle = "rgba(255,255,255,.45)"),
    (ctx.lineWidth = 1.4),
    ctx.beginPath(),
    ctx.moveTo(t, l - 7));
  for (let e = 1; e < 6; e++) ctx.lineTo(t + 3 * Math.sin(1.5 * T + e), l - 7 - 6 * e);
  ctx.stroke();
}
function gong(t, l) {
  ((ctx.fillStyle = "#7A3E28"),
    rr(t - 20, l - 54, 4, 54, 1),
    ctx.fill(),
    rr(t + 16, l - 54, 4, 54, 1),
    ctx.fill(),
    rr(t - 24, l - 58, 48, 6, 2),
    ctx.fill(),
    (ctx.strokeStyle = "#5E3A2A"),
    (ctx.lineWidth = 1),
    ctx.beginPath(),
    ctx.moveTo(t, l - 52),
    ctx.lineTo(t, l - 44),
    ctx.stroke(),
    (ctx.fillStyle = "#C08A2C"),
    circ(t, l - 30, 14),
    (ctx.fillStyle = "#E8B04A"),
    circ(t, l - 30, 11),
    (ctx.fillStyle = "#C08A2C"),
    circ(t, l - 30, 4));
}
function screenByobu(t, l) {
  const e = ["#F6E6D0", "#F2DEC4"];
  for (let c = 0; c < 4; c++)
    ((ctx.fillStyle = "#7A3E28"),
      rr(t + 20 * c, l - 60, 20, 60, 1),
      ctx.fill(),
      (ctx.fillStyle = e[c % 2]),
      rr(t + 20 * c + 2, l - 58, 16, 56, 1),
      ctx.fill());
  ((ctx.strokeStyle = "#7A4A3A"),
    (ctx.lineWidth = 2),
    ctx.beginPath(),
    ctx.moveTo(t + 6, l - 10),
    ctx.quadraticCurveTo(t + 30, l - 40, t + 70, l - 48),
    ctx.stroke());
  for (const [e, c] of [
    [t + 20, l - 26],
    [t + 36, l - 36],
    [t + 52, l - 42],
    [t + 66, l - 46],
    [t + 44, l - 30],
  ])
    blossom(e, c, 3.4);
  ((ctx.fillStyle = "rgba(120,80,100,.25)"),
    ctx.beginPath(),
    ctx.moveTo(t + 4, l - 8),
    ctx.lineTo(t + 20, l - 20),
    ctx.lineTo(t + 30, l - 8),
    ctx.closePath(),
    ctx.fill());
}
function bigVase(t, l) {
  ((ctx.fillStyle = "#F4F1EA"),
    ctx.beginPath(),
    ctx.moveTo(t - 6, l - 34),
    ctx.lineTo(t + 6, l - 34),
    ctx.lineTo(t + 5, l - 28),
    ctx.quadraticCurveTo(t + 16, l - 20, t + 14, l - 8),
    ctx.quadraticCurveTo(t + 12, l, t, l),
    ctx.quadraticCurveTo(t - 12, l, t - 14, l - 8),
    ctx.quadraticCurveTo(t - 16, l - 20, t - 5, l - 28),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#4B6FB8"),
    rr(t - 7, l - 35, 14, 3, 1.5),
    ctx.fill(),
    ctx.fillRect(t - 13, l - 6, 26, 2),
    (ctx.strokeStyle = "#4B6FB8"),
    (ctx.lineWidth = 1.4),
    ctx.beginPath(),
    ctx.moveTo(t - 10, l - 14),
    ctx.quadraticCurveTo(t, l - 24, t + 10, l - 14),
    ctx.stroke(),
    flower(t, l - 16, 2.6, "#4B6FB8", "#F4F1EA"));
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
function slBig(t) {
  if (t.big)
    for (const l of t.big) {
      if (l.y < t.cam.y - 120 || l.y > t.cam.y + VH + 120) continue;
      const e = l.side ? W - l.x : l.x,
        c = l.side ? -1 : 1;
      switch (l.k) {
        case "statue":
          ((ctx.fillStyle = "#4A3A86"),
            rr(e - 12, l.y - 8, 24, 8, 2),
            ctx.fill(),
            (ctx.fillStyle = "#5C4A9E"),
            rr(e - 8, l.y - 46, 16, 38, 4),
            ctx.fill(),
            (ctx.fillStyle = "#6E5CAE"),
            circ(e, l.y - 52, 9),
            (ctx.fillStyle = "#4A3A86"),
            rr(e - 9, l.y - 34, 18, 4, 2),
            ctx.fill(),
            (ctx.fillStyle = "rgba(169,221,248,.35)"),
            circ(e, l.y - 52, 13 + 1.5 * Math.sin(2 * T)),
            drawCrystalShape(e, l.y - 52, 0.55));
          for (let t = 0; t < 3; t++) lavender(e - 10 + 10 * t, l.y - 1, 12, 0.2 * (t - 1));
          break;
        case "shrooms":
          for (const [t, o, i] of [
            [0, 1.4, "#7FD8E8"],
            [10, 1, "#B48AE6"],
            [-9, 0.8, "#7FD8E8"],
            [18, 0.7, "#B48AE6"],
          ])
            glowShroom(e + c * t, l.y, o, i);
          break;
        case "chand":
          ((ctx.strokeStyle = "#7E6A60"),
            (ctx.lineWidth = 1.2),
            ctx.beginPath(),
            ctx.moveTo(e, l.y - 60),
            ctx.lineTo(e, l.y - 14),
            ctx.stroke(),
            (ctx.fillStyle = "#5C4A9E"),
            ell(e, l.y - 12, 16, 4));
          for (const t of [-12, -4, 4, 12])
            ((ctx.fillStyle = "rgba(169,221,248,.3)"),
              circ(e + t, l.y - 4, 7),
              drawCrystalShape(e + t, l.y - 2, 0.45));
          break;
        case "hull":
          shipHull(e - 6 * c, l.y, c);
          break;
        case "cannon":
          ((ctx.fillStyle = "#3A3A4A"),
            rr(e - 4, l.y - 14, 26 * c, 10, 5),
            ctx.fill(),
            (ctx.fillStyle = "#8A5A40"),
            rr(e - 10, l.y - 8, 20, 8, 2),
            ctx.fill(),
            (ctx.fillStyle = "#5E3A2A"),
            circ(e - 5, l.y, 4),
            circ(e + 5, l.y, 4),
            (ctx.fillStyle = "#2A2A36"));
          for (let t = 0; t < 3; t++) circ(e + c * (18 + 6 * t), l.y - 3, 3);
          break;
        case "net":
          ((ctx.strokeStyle = "rgba(201,165,122,.8)"), (ctx.lineWidth = 1));
          for (let t = 0; t < 6; t++)
            (ctx.beginPath(),
              ctx.moveTo(e, l.y - 40 + 8 * t),
              ctx.quadraticCurveTo(e + 24 * c, l.y - 30 + 8 * t, e + 44 * c, l.y - 40 + 8 * t),
              ctx.stroke(),
              ctx.beginPath(),
              ctx.moveTo(e + c * t * 8, l.y - 40),
              ctx.quadraticCurveTo(e + c * (8 * t + 4), l.y - 20, e + c * t * 8, l.y + 4),
              ctx.stroke());
          (starfish(e + 20 * c, l.y - 10),
            shell(e + 30 * c, l.y - 22, "#F2E6CF"),
            shipLantern(e + 36 * c, l.y - 2));
          break;
        case "bamboo":
          for (const [t, o] of [
            [0, 120],
            [10, 96],
            [-8, 110],
            [18, 80],
          ]) {
            const i = e + c * t;
            ((ctx.fillStyle = "#7CB85A"),
              rr(i - 3, l.y - o, 6, o, 2),
              ctx.fill(),
              (ctx.fillStyle = "#5F9E48"));
            for (let t = l.y - o + 18; t < l.y; t += 20) (rr(i - 3.5, t, 7, 2, 1), ctx.fill());
            (leaf(i, l.y - o + 10, 16, 4, -0.8 * c - 1.2, "#7CB85A"),
              leaf(i, l.y - o + 30, 14, 3.4, -0.2 * c - 1.6, "#94CC6E"));
          }
          break;
        case "bigtoro":
          (ctx.save(), ctx.translate(e, l.y), ctx.scale(1.6, 1.6), toro(0, 0), ctx.restore());
          for (let t = 0; t < 3; t++) iris(e + c * (16 + 6 * t), l.y);
          break;
        case "chimes":
          ((ctx.strokeStyle = "#5E4A3A"),
            (ctx.lineWidth = 0.8),
            ctx.beginPath(),
            ctx.moveTo(e, l.y - 40),
            ctx.lineTo(e, l.y - 20),
            ctx.stroke(),
            (ctx.fillStyle = "#C08A2C"),
            ctx.beginPath(),
            ctx.arc(e, l.y - 14, 7, Math.PI, 0),
            ctx.fill(),
            (ctx.strokeStyle = "#5E4A3A"),
            ctx.beginPath(),
            ctx.moveTo(e, l.y - 14),
            ctx.lineTo(e + 2 * Math.sin(2 * T), l.y),
            ctx.stroke(),
            (ctx.fillStyle = "#F7E4EA"),
            rr(e - 3 + 2 * Math.sin(2 * T), l.y, 6, 12, 1),
            ctx.fill());
          break;
        case "gong":
          gong(e, l.y);
          break;
        case "byobu":
          screenByobu(l.side ? e - 80 : e, l.y);
          break;
        case "vase":
          (bigVase(e, l.y), incense(e + 20 * c, l.y));
      }
    }
}
function slMidLayer(t) {
  const l = 0.6 * -t.cam.y,
    e = t.style;
  (ctx.save(), (ctx.globalAlpha = 0.55));
  for (let t = 0; t < 7; t++) {
    const c = 200 * t + 60 + l;
    if (c < -160 || c > VH + 160) continue;
    const o = t % 2,
      i = o ? VW - 18 : 18;
    "heather" === e || "pirate" === e
      ? ((ctx.fillStyle = "pirate" === e ? "#2C2C70" : "#2E2466"),
        ctx.beginPath(),
        ctx.moveTo(o ? VW + 20 : -20, c - 60),
        ctx.quadraticCurveTo(o ? VW - 40 : 40, c, o ? VW + 20 : -20, c + 80),
        ctx.closePath(),
        ctx.fill(),
        (ctx.fillStyle = "pirate" === e ? "rgba(169,221,248,.5)" : "rgba(217,198,250,.5)"),
        drawCrystalShape(o ? VW - 24 : 24, c + 6, 0.9))
      : ((ctx.fillStyle = "pagoda" === e ? "#B898C8" : "#C8A8D0"),
        ctx.beginPath(),
        ctx.moveTo(o ? VW + 20 : -20, c + 80),
        ctx.quadraticCurveTo(i, c + 30, o ? VW - 40 : 40, c - 40),
        ctx.lineTo(o ? VW - 34 : 34, c - 36),
        ctx.quadraticCurveTo(i + (o ? -6 : 6), c + 30, o ? VW + 20 : -20, c + 90),
        ctx.closePath(),
        ctx.fill(),
        sakCanopy(o ? VW - 40 : 40, c - 46, 1.3, ["#D8A8C8", "#E6BCD8", "#CC98BC"]));
  }
  ctx.restore();
}
function bigList(t) {
  const l = t.style,
    e = rng(31 * t.style.length + ("number" == typeof t.d.id ? t.d.id : 5)),
    c = [],
    o = {
      heather: ["statue", "shrooms", "chand", "shrooms"],
      pirate: ["hull", "cannon", "net", "hull"],
      koi: ["bamboo", "bigtoro", "chimes", "bamboo"],
      pagoda: ["gong", "byobu", "vase", "chimes"],
    }[l];
  if (!o) return c;
  let i = 0;
  for (let a = 200; a < t.H - 60; a += 170 + 60 * e())
    (c.push({ k: o[i % o.length], x: "pagoda" === l ? 26 : 14, y: a, side: i % 2 }), i++);
  return c;
}
function dressIsle2(t, l) {
  if (!l.fl || !l.ms) return;
  const e = t.style,
    c = rng(Math.floor(7 * l.x + 3 * l.y) + 11),
    o = l.x - (null == l.bx0 ? l.x : l.bx0);
  (ctx.save(), ctx.translate(o, 0));
  const i = null == l.bx0 ? l.x : l.bx0;
  if (!l.sm) {
    l.sm = [];
    for (let t = i + 10; t < i + l.w - 10; t += 18 + 20 * c()) l.sm.push([t, c()]);
  }
  for (const [t, c] of l.sm)
    "heather" === e
      ? c < 0.35
        ? glowShroom(t, l.y, 0.7)
        : c < 0.55 && shard(t, l.y, 1)
      : "pirate" === e
        ? c < 0.25
          ? coinPile(t, l.y, 3)
          : c < 0.4
            ? bottleMsg(t, l.y - 2, -0.3)
            : c < 0.5
              ? ropeCoil(t, l.y)
              : c < 0.62
                ? shell(t, l.y)
                : c < 0.7 && starfish(t, l.y)
        : "koi" === e && (c < 0.2 ? frog(t, l.y) : c < 0.45 && iris(t, l.y));
  ctx.restore();
}
function slDress(t) {
  const l = rng((977 * t.style.length + 131 * ("number" == typeof t.d.id ? t.d.id : 7)) | 0),
    e = t.style;
  t.wd = [];
  for (let e = -20; e < t.H + 40; e += 54 + 40 * l())
    for (const c of [0, 1])
      l() < 0.25 ||
        t.wd.push({ y: e + 30 * l(), side: c, k: Math.floor(6 * l()), s: 0.8 + 0.5 * l(), ph: 6 * l() });
  t.fg = [];
  for (let e = 0; e < t.H + 200; e += 150 + 90 * l())
    t.fg.push({ y: e, side: l() < 0.5 ? 0 : 1, s: 0.8 + 0.5 * l(), r: l() });
  ((t.big = bigList(t)), (t.amb = []));
  for (let e = 0; e < 26; e++)
    t.amb.push({
      x: 360 * l(),
      y: l() * t.H,
      v: 0.4 + 0.8 * l(),
      ph: 6 * l(),
      k: l() < 0.45 ? "fly" : "petal",
    });
  t.bf =
    "heather" === e || "koi" === e || "pagoda" === e
      ? [0, 1, 2].map((c) => ({
          x: 60 + 240 * l(),
          y: 120 + l() * (t.H - 260),
          ph: 6 * l(),
          c: "heather" === e ? ["#C9A6F3", "#F7B6CF", "#BDE6FB"][c] : ["#F7B6CF", "#FFFFFF", "#F9CDE0"][c],
        }))
      : [];
  for (const l of [...t.pl, ...t.movs]) {
    if (!l.bot || (l.t, 0)) continue;
    const t = rng(Math.floor(31 * l.x + 17 * l.y) + 3);
    l.fl = [];
    for (let e = l.x + 8; e < l.x + l.w - 8; e += 14 + 16 * t()) t() < 0.55 && l.fl.push([e, t()]);
    ((l.ms = t() < 0.45 ? [l.x + 10 + t() * (l.w - 20)] : []),
      (l.fern = t() < 0.6 ? [l.x + l.w * (0.2 + 0.6 * t()), 18 + 16 * t()] : null),
      (l.bl = t() < 0.8),
      (l.br = t() < 0.8));
  }
}
function dressIsle(t, l) {
  if (!l.fl) return;
  const e = t.style,
    c = l.x - (null == l.bx0 ? l.x : l.bx0);
  (ctx.save(), ctx.translate(c, 0));
  const o = null == l.bx0 ? l.x : l.bx0;
  l.fern &&
    ("koi" === e
      ? drawVine({ x: l.fern[0], y: l.y + 8, l: l.fern[1], ph: l.fern[0] }, "#7FA84A", "#A9D07A")
      : fern(l.fern[0], l.y + 10, l.fern[1], Math.PI / 2 + 0.15, "pirate" === e ? "#4E8F6A" : "#5FAA8A"));
  const i = "koi" === e ? ["#7CB85A", "#94CC6E"] : [C.lw1, C.lw2];
  (l.bl && "ground" !== l.t && bush(o + 1, l.y + 1, 0.62, 0.85 * Math.PI, i, 4),
    l.br && bush(o + l.w - 1, l.y + 1, 0.62, 0.15 * Math.PI, i, 4));
  for (const [t, c] of l.fl)
    "koi" === e
      ? c < 0.35
        ? grass(t, l.y - 1, 0.6, "#7FA84A")
        : c < 0.7
          ? (blossom(t, l.y - 5, 3, "#F7B6CF", "#E86E9C"), blossom(t + 4, l.y - 3, 2.4, "#FFFFFF", "#F7C844"))
          : ((ctx.fillStyle = "#8E8589"),
            ell(t, l.y - 2, 4, 2.6),
            (ctx.fillStyle = "#A69DA2"),
            ell(t + 5, l.y - 2, 3, 2))
      : c < 0.3
        ? grass(t, l.y - 1, 0.7, C.grassD || "#5FAA4B")
        : c < 0.65
          ? ((ctx.strokeStyle = "#5FAA4B"),
            (ctx.lineWidth = 1.2),
            ctx.beginPath(),
            ctx.moveTo(t, l.y - 1),
            ctx.lineTo(t, l.y - 8),
            ctx.stroke(),
            flower(t, l.y - 10, 2.5, c < 0.5 ? "#FFFFFF" : "#F7B6CF", C.cheese))
          : ((ctx.fillStyle = "#7A76B8"),
            ell(t, l.y - 2, 4, 2.6),
            (ctx.fillStyle = "#8C88C6"),
            ell(t + 5, l.y - 2, 3, 2));
  for (const t of l.ms)
    "koi" === e ? toro(t, l.y) : (shroomG(t, l.y, 0.8, "#B07FE8"), shroomG(t + 7, l.y, 0.55, "#C9A6F3"));
  ctx.restore();
}
function slWallDeco(t) {
  const l = t.style;
  for (const e of t.wd) {
    if (e.y < t.cam.y - 80 || e.y > t.cam.y + VH + 80) continue;
    const c = ("pirate" === l ? 6 : 4) + rEdge(e.y, e.side ? 7.9 : 2.2, 9) + 9,
      o = e.side ? W - c + 2 : c - 2,
      i = e.side ? -1 : 1;
    if ("heather" === l || "pirate" === l)
      switch (e.k) {
        case 0:
          bush(o, e.y, e.s, e.side ? Math.PI + 0.25 : -0.25, [C.lw3, C.lw1], 6);
          break;
        case 1:
          for (let t = 0; t < 4; t++) wisteria(o + i * (4 + 6 * t), e.y, 22 + 7 * t * e.s, C.lav, "#CBB7F2");
          break;
        case 2:
          ((ctx.fillStyle = "rgba(217,198,250,.22)"),
            circ(o + 8 * i, e.y, 16 * e.s),
            drawCrystalShape(o + 8 * i, e.y, 0.7 * e.s),
            drawCrystalShape(o + 18 * i, e.y + 6, 0.45 * e.s));
          break;
        case 3:
          (fern(o, e.y, 26 * e.s, e.side ? Math.PI - 0.5 : 0.5, "pirate" === l ? "#4E8F6A" : "#5FAA8A"),
            fern(o, e.y + 6, 20 * e.s, e.side ? Math.PI - 0.1 : 0.1, "#3F8F86"));
          break;
        case 4:
          if ("heather" === l) {
            ((ctx.fillStyle = "#4A3A8E"),
              rr(o - (e.side ? 30 : 0), e.y, 30, 8, 4),
              ctx.fill(),
              (ctx.fillStyle = "#B4C84A"),
              rr(o - (e.side ? 30 : 0), e.y - 2, 30, 4, 2),
              ctx.fill());
            for (let t = 0; t < 4; t++)
              lavender(o + i * (6 + 6 * t), e.y - 1, 12 + (t % 2) * 4, 0.2 * (t - 1.5));
          } else
            (drawVine({ x: o + 6 * i, y: e.y, l: 40 * e.s, ph: e.ph }, "#5E8F4E", "#8CBF64"),
              drawVine({ x: o + 14 * i, y: e.y + 4, l: 28 * e.s, ph: e.ph + 1 }, "#5E8F4E", "#8CBF64"));
          break;
        default:
          (drawVine({ x: o + 4 * i, y: e.y, l: 34 * e.s, ph: e.ph }, C.vine, C.vleaf),
            bush(o, e.y + 2, 0.7 * e.s, e.side ? Math.PI + 0.5 : -0.5, [C.lw2, C.lw1], 4));
      }
    else if ("koi" === l || "pagoda" === l) {
      if (e.k < 2) continue;
      switch (e.k) {
        case 2:
          paperL(o + 14 * i, e.y, 0.8);
          break;
        case 3:
          for (let t = 0; t < 3; t++) wisteria(o + i * (6 + 7 * t), e.y, 20 + 8 * t, C.lav, "#CBB7F2");
          break;
        case 4:
          sakCanopy(o + 6 * i, e.y, 0.6, ["#EBA9C9", "#F2C2D8", "#DD94BB"]);
          break;
        default:
          bush(o, e.y, 0.8 * e.s, e.side ? Math.PI + 0.3 : -0.3, ["#7CB85A", "#94CC6E"], 5);
      }
    }
  }
}
function slFG(t) {
  const l = t.style;
  for (const e of t.fg) {
    const c = e.y - 1.15 * t.cam.y;
    if (c < -160 || c > VH + 160) continue;
    const o = 0 === e.side,
      i = o ? -6 : VW + 6,
      a = o ? 1 : -1;
    "koi" === l || "pagoda" === l
      ? (sakCanopy(i, c, 1.25 * e.s, ["#C77AA6", "#D58DB4", "#B86A98"]),
        e.r < 0.45 && paperL(i + 24 * a, c + 36, 0.9))
      : "pirate" === l
        ? (bush(i, c, 1.3 * e.s, o ? -0.1 : Math.PI + 0.1, [C.lw3, C.lw4], 6),
          e.r < 0.5 &&
            ((ctx.fillStyle = "rgba(169,221,248,.25)"),
            circ(i + 16 * a, c + 18, 16),
            drawCrystalShape(i + 16 * a, c + 20, 0.9)))
        : (bush(i, c, 1.4 * e.s, o ? -0.1 : Math.PI + 0.1, [C.lw3, C.lw4], 6),
          e.r < 0.5 &&
            (wisteria(i + 10 * a, c + 6, 36 * e.s, "#8D78C9", "#A28FD8"),
            wisteria(i + 20 * a, c + 4, 26 * e.s, "#A28FD8", "#8D78C9")));
  }
}
function slAmb(t) {
  const l = t.style,
    e = "koi" === l || "pagoda" === l;
  for (const c of t.amb) {
    const o =
        ((((c.y + t.t * c.v * ("fly" === c.k ? 6 : 16) - 0.9 * t.cam.y) % (VH + 40)) + VH + 40) % (VH + 40)) -
        20,
      i = ((((c.x + 14 * Math.sin(0.8 * t.t + c.ph)) % (VW + 20)) + VW + 20) % (VW + 20)) - 10;
    if ("petal" === c.k)
      e
        ? ((ctx.fillStyle = "#F9C6DA"), ell(i, o, 3, 1.8, 1.6 * t.t + c.ph))
        : "pirate" === l
          ? ((ctx.strokeStyle = "rgba(205,238,255,.5)"),
            (ctx.lineWidth = 1),
            ctx.beginPath(),
            ctx.arc(i, o, 2.2, 0, 6.283),
            ctx.stroke())
          : ((ctx.fillStyle = "#E7DBFF"), ell(i, o, 2.4, 1.5, t.t + c.ph));
    else {
      const l = 0.4 + 0.4 * Math.sin(3 * t.t + c.ph);
      ((ctx.fillStyle = `rgba(255,240,170,${0.25 * l})`),
        circ(i, o, 6),
        (ctx.fillStyle = `rgba(255,246,200,${l})`),
        circ(i, o, 1.6));
    }
  }
}
function slBflies(t) {
  if ("koi" === t.style)
    for (let l = 0; l < 2; l++)
      dragonfly(
        120 + 130 * l + 60 * Math.sin(0.5 * t.t + 2 * l),
        t.water - 60 - 240 * l + 20 * Math.sin(0.9 * t.t + l),
      );
  for (const l of t.bf) {
    const e = l.x + 34 * Math.sin(0.6 * t.t + l.ph),
      c = l.y + 16 * Math.sin(1.3 * t.t + 2 * l.ph),
      o = 0.25 + 0.9 * Math.abs(Math.sin(11 * t.t + l.ph));
    (ctx.save(),
      ctx.translate(e, c),
      ctx.scale(0.8, 0.8),
      (ctx.fillStyle = l.c),
      ctx.save(),
      ctx.scale(o, 1),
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
function sBottle(t, l, e, c, o) {
  ((ctx.fillStyle = c),
    rr(t - 0.32 * e, l - 0.62 * e, 0.64 * e, 0.62 * e, 0.18 * e),
    ctx.fill(),
    rr(t - 0.13 * e, l - 0.86 * e, 0.26 * e, 0.28 * e, 2),
    ctx.fill(),
    (ctx.fillStyle = o || "#B07A56"),
    rr(t - 0.15 * e, l - 0.98 * e, 0.3 * e, 0.14 * e, 2),
    ctx.fill(),
    (ctx.fillStyle = "rgba(255,255,255,.45)"),
    rr(t - 0.22 * e, l - 0.54 * e, 0.1 * e, 0.36 * e, 1),
    ctx.fill());
}
function sJar(t, l, e, c, o) {
  ((ctx.fillStyle = "rgba(220,236,255,.55)"),
    rr(t - e / 2, l - 1.1 * e, e, 1.1 * e, 4),
    ctx.fill(),
    (ctx.fillStyle = c),
    rr(t - e / 2 + 2, l - 0.7 * e, e - 4, 0.7 * e - 2, 3),
    ctx.fill(),
    (ctx.fillStyle = o || "#8A5A40"),
    rr(t - e / 2 - 1, l - 1.2 * e, e + 2, 5, 2),
    ctx.fill());
}
function sBooks(t, l, e, c) {
  const o = ["#8E5EC4", "#C2507E", "#4E7AB8", "#E3A52C", "#6E9F5A", "#B48AE6", "#D9734E", "#5E9FB0"];
  let i = t;
  for (let t = 0; t < e; t++) {
    const e = 14 + ((7 * t + c) % 3) * 4,
      a = 5 + ((t + c) % 2) * 2;
    ((ctx.fillStyle = o[(t + c) % o.length]),
      rr(i, l - e, a, e, 1),
      ctx.fill(),
      (ctx.fillStyle = "rgba(255,255,255,.35)"),
      ctx.fillRect(i + 1, l - e + 3, a - 2, 1.4),
      ctx.fillRect(i + 1, l - 5, a - 2, 1),
      (i += a + 1));
  }
  return (
    ctx.save(),
    ctx.translate(i + 5, l),
    ctx.rotate(-0.25),
    (ctx.fillStyle = o[(e + c) % o.length]),
    rr(0, -16, 6, 16, 1),
    ctx.fill(),
    ctx.restore(),
    i + 12
  );
}
function sPot(t, l, e, c) {
  ((ctx.fillStyle = "#C98A5E"),
    ctx.beginPath(),
    ctx.moveTo(t - 8 * e, l - 12 * e),
    ctx.lineTo(t + 8 * e, l - 12 * e),
    ctx.lineTo(t + 6 * e, l),
    ctx.lineTo(t - 6 * e, l),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#B07A56"),
    rr(t - 9 * e, l - 14 * e, 18 * e, 4 * e, 2),
    ctx.fill(),
    bush(t, l - 13 * e, 0.55 * e, -Math.PI / 2, c || ["#5FAA6B", "#7CC27E"], 6));
}
function sCrystal(t, l, e, c, o) {
  (ctx.save(), ctx.translate(t, l), ctx.scale(e, e));
  for (const [t, l, e] of [
    [-5, 14, -0.3],
    [0, 20, 0],
    [5, 12, 0.3],
  ])
    (ctx.save(),
      ctx.translate(t, 0),
      ctx.rotate(e),
      (ctx.fillStyle = c),
      ctx.beginPath(),
      ctx.moveTo(-3, 0),
      ctx.lineTo(-3, 0.7 * -l),
      ctx.lineTo(0, -l),
      ctx.lineTo(3, 0.7 * -l),
      ctx.lineTo(3, 0),
      ctx.closePath(),
      ctx.fill(),
      (ctx.fillStyle = o),
      ctx.beginPath(),
      ctx.moveTo(-3, 0),
      ctx.lineTo(-3, 0.7 * -l),
      ctx.lineTo(0, -l),
      ctx.lineTo(0, 0),
      ctx.closePath(),
      ctx.fill(),
      ctx.restore());
  ctx.restore();
}
const SHK = 0.78;
function sqOrig(t, l, e, c) {
  const o = 1 * Math.sin(3 * T),
    i = 0.08 * Math.sin(1.8 * T);
  (ctx.save(),
    ctx.translate(t, l + o),
    ctx.scale(e, e),
    ctx.save(),
    ctx.rotate(i),
    (ctx.fillStyle = "#C9733C"),
    ctx.beginPath(),
    ctx.moveTo(6, -4),
    ctx.quadraticCurveTo(22, -8, 20, -26),
    ctx.quadraticCurveTo(18, -42, 4, -40),
    ctx.quadraticCurveTo(14, -34, 10, -24),
    ctx.quadraticCurveTo(6, -14, 0, -10),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#E39A5E"),
    ell(16, -28, 4, 8, 0.3),
    ctx.restore(),
    (ctx.fillStyle = "#D98A4E"),
    ell(-2, -10, 9, 11),
    (ctx.fillStyle = "#F2D3AE"),
    ell(-5, -8, 5, 7),
    (ctx.fillStyle = "#D98A4E"),
    circ(-6, -24, 8),
    ctx.beginPath(),
    ctx.moveTo(-10, -30),
    ctx.lineTo(-12, -38),
    ctx.lineTo(-6, -31),
    ctx.fill(),
    ctx.beginPath(),
    ctx.moveTo(-3, -31),
    ctx.lineTo(-2, -39),
    ctx.lineTo(1, -30),
    ctx.fill(),
    (ctx.fillStyle = "#2E2A36"),
    Math.sin(1.7 * T) > 0.97 ? (rr(-11.6, -25.4, 3.2, 0.9, 0.4), ctx.fill()) : circ(-10, -25, 1.6),
    (ctx.fillStyle = "#6E4434"),
    circ(-14, -22, 1.4),
    (ctx.fillStyle = "#9A6648"),
    ell(-9, -13, 3.5, 4),
    (ctx.fillStyle = "#6E4434"),
    rr(-11, -18, 4, 2.5, 1),
    ctx.fill(),
    c &&
      (ctx.save(),
      ctx.translate(-8, -16),
      ctx.rotate(0.45 * Math.sin(9 * T) - 1.9),
      (ctx.fillStyle = "#D98A4E"),
      rr(-2.4, -12, 4.8, 12, 2.4),
      ctx.fill(),
      (ctx.fillStyle = "#F2D3AE"),
      circ(0, -12, 2.8),
      ctx.restore()),
    ctx.restore());
}
