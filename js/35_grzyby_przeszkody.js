// 35_grzyby_przeszkody.js — Grzybna nieskończoność (BI=3): grzyby-trampoliny, sprężynowe, trujące, kłapiące rośliny, żywe pnącza, wybuchowe grzyby, kolczaste kule, chmury w powietrzu, rój świetlików, mgła zarodników
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Styl: płasko, ostro, bez rozmyć – poświaty to półprzezroczyste koła, nie filtry.
// ---------- grzyby i przeszkody ----------
const GL_TRC = [
  ["#6FCDF2", "#4AA9D8", "#D2F3FF", "rgba(111,205,242,"],
  ["#F38DC8", "#D86AAE", "#FFE0F2", "rgba(243,141,200,"],
  ["#FFCB4A", "#E8A92A", "#FFF4CC", "rgba(255,203,74,"],
];
function glShroom(cx, base, capY, c, sq, glow, rad) {
  rad = rad || 20;
  // poświata
  glow > 0.02 && ((ctx.fillStyle = c[3] + 0.16 * glow + ")"), circ(cx, capY - 4, rad + 12), (ctx.fillStyle = c[3] + 0.12 * glow + ")"), circ(cx, capY - 4, rad + 5));
  ((ctx.fillStyle = GLC.stem), rr(cx - 5, capY, 10, base - capY + 1, 4), ctx.fill(), (ctx.fillStyle = GLC.stemD), rr(cx + 1, capY + 2, 3, base - capY - 2, 1.5), ctx.fill());
  (ctx.save(), ctx.translate(cx, capY), ctx.scale(1 + 0.25 * sq, 1 - 0.32 * sq));
  // blaszki
  ((ctx.fillStyle = c[2]), ell(0, 0, rad - 1, 4.5));
  ((ctx.strokeStyle = c[1]), (ctx.lineWidth = 0.9), ctx.beginPath());
  for (let k = -4; k <= 4; k++) (ctx.moveTo(0, 2.5), ctx.lineTo(k * rad * 0.21, -0.5));
  ctx.stroke();
  // kapelusz
  ((ctx.fillStyle = c[0]), ctx.beginPath(), ctx.ellipse(0, -1, rad, rad * 0.72, 0, Math.PI, 0), ctx.fill());
  ((ctx.fillStyle = c[1]), ctx.beginPath(), ctx.ellipse(0, -1, rad, rad * 0.72, 0, 1.62 * Math.PI, 0), ctx.lineTo(0, -1), ctx.fill());
  ((ctx.fillStyle = "rgba(255,255,255,.9)"), circ(-rad * 0.45, -rad * 0.38, rad * 0.14), circ(rad * 0.05, -rad * 0.58, rad * 0.11), circ(rad * 0.5, -rad * 0.3, rad * 0.09));
  ((ctx.fillStyle = "rgba(255,255,255,.35)"), ell(-rad * 0.3, -rad * 0.55, rad * 0.32, rad * 0.1, -0.4), ctx.restore());
}
function glTramp(o) {
  const cx = o.p.x + o.ox,
    base = o.p.y,
    cy = glCapY(o),
    s = glSkyNow(),
    dull = !o.lit || o.dead,
    arm = !o.lit && o.arm > 0 && P.on === o;
  const c = dull ? (arm && Math.sin(30 * GL.t) > 0 ? GL_TRC[o.str] : ["#9183C0", "#7365A6", "#C4BAE2", "rgba(145,131,192,"]) : GL_TRC[o.str];
  glShroom(cx, base, cy, c, o.sq, dull ? 0 : 0.6 + 0.4 * s.glow, [17, 20, 22][o.str]);
  // strzałki ^^ w pierwszej strefie (nauka)
  if (o.tut && !dull) {
    const a = 0.45 + 0.35 * Math.sin(4 * T);
    ((ctx.strokeStyle = `rgba(255,255,255,${a})`), (ctx.lineWidth = 2.2), (ctx.lineCap = "round"), ctx.beginPath());
    for (let k = 0; k <= o.str; k++) {
      const yy = cy - 30 - 8 * k - 3 * Math.sin(4 * T);
      (ctx.moveTo(cx - 6, yy + 5), ctx.lineTo(cx, yy), ctx.lineTo(cx + 6, yy + 5));
    }
    (ctx.stroke(), (ctx.lineCap = "butt"));
  }
  !o.lit && !o.dead && ((ctx.fillStyle = "rgba(255,255,255,.8)"), (ctx.font = "700 9px Roboto,Arial,sans-serif"), (ctx.textAlign = "center"), ctx.fillText("z", cx + 12, cy - 18 - 3 * Math.sin(2 * T)), (ctx.textAlign = "left"));
}
function glSpring(o) {
  const cx = o.p.x + o.ox,
    base = o.p.y,
    cy = glCapY(o),
    sq = o.sq;
  // sprężyna
  ((ctx.strokeStyle = "#F07ABF"), (ctx.lineWidth = 3), (ctx.lineJoin = "round"), ctx.beginPath(), ctx.moveTo(cx, base));
  const n = 5,
    hh = base - cy - 2;
  for (let k = 1; k <= n; k++) ctx.lineTo(cx + (k % 2 ? -8 : 8), base - (hh * k) / n);
  (ctx.lineTo(cx, cy + 2), ctx.stroke(), (ctx.lineJoin = "miter"));
  ((ctx.fillStyle = "#D85FA6"), rr(cx - 10, base - 3, 20, 4, 2), ctx.fill());
  glShroom(cx, cy + 3, cy, ["#F59AD0", "#DB74B4", "#FFE3F2", "rgba(245,154,208,"], sq, 0.5, 18);
  // licznik naciągu
  if (o.ch > 0.02) {
    const red = o.ov > 0 && Math.sin(30 * GL.t) > 0;
    ((ctx.strokeStyle = "rgba(255,255,255,.35)"), (ctx.lineWidth = 3), ctx.beginPath(), ctx.arc(cx, cy - 6, 26, 0, 6.283), ctx.stroke());
    ((ctx.strokeStyle = red ? "#FF5A7A" : o.ch > 0.5 ? "#FFE27A" : "#FFFFFF"), ctx.beginPath(), ctx.arc(cx, cy - 6, 26, -Math.PI / 2, -Math.PI / 2 + 6.283 * o.ch), ctx.stroke());
  }
}
function glPoison(o) {
  const cx = o.p.x + o.ox,
    y = o.p.y,
    c = (GL.t + o.ph) % 3.4,
    sw = c > 2.05 && c < 2.55 ? (c - 2.05) / 0.5 : 0,
    sh = sw > 0 ? 1.4 * Math.sin(45 * GL.t) : 0,
    s = glSkyNow();
  // czerwono-fioletowa poświata (ostrzeżenie)
  ((ctx.fillStyle = `rgba(214,60,140,${0.12 + 0.1 * sw + 0.05 * s.glow})`), circ(cx, y - 14, 22 + 8 * sw));
  (ctx.save(), ctx.translate(cx + sh, 0));
  glShroom(0, y, y - 14 - 2 * sw, ["#C2307A", "#8E1F64", "#F5B0D6", "rgba(214,60,140,"], -0.2 * sw, 0, 14 + 3 * sw);
  ((ctx.fillStyle = "#FF8FCB"), circ(-5, y - 22 - 2 * sw, 2), circ(5, y - 24 - 2 * sw, 1.6), ctx.restore());
  if (c > 2.55) {
    const u = Math.min(1, (c - 2.55) / 0.3),
      rad = 12 + 34 * u,
      fa = c > 3.1 ? (3.4 - c) / 0.3 : 1;
    ctx.globalAlpha = 0.75 * fa;
    ctx.fillStyle = "#B44AA8";
    for (let k = 0; k < 7; k++) circ(cx + Math.cos(k * 0.9 + GL.t) * rad * 0.55, y - 26 + Math.sin(k * 1.7 + GL.t) * rad * 0.45, rad * 0.42);
    ((ctx.fillStyle = "#D97AC8"), circ(cx - rad * 0.2, y - 30, rad * 0.3), circ(cx + rad * 0.25, y - 24, rad * 0.22));
    ctx.fillStyle = "#6E2A7A";
    for (let k = 0; k < 6; k++) circ(cx + Math.cos(k * 2.4) * rad * 0.6, y - 26 + Math.sin(k * 2.4) * rad * 0.5, 1.8);
    ctx.globalAlpha = 1;
  }
}
function glSnap(o) {
  const cx = o.p.x + o.ox,
    y = o.p.y,
    c = (GL.t + o.ph) % 2.6;
  let h = 12,
    op = 0.1,
    warn = 0;
  c > 1.45 && c < 1.85
    ? ((warn = (c - 1.45) / 0.4), (h = 12 + 14 * warn), (op = 0.1 + 0.45 * warn))
    : c >= 1.85 && c < 2.35
      ? ((h = 38), (op = 0.55 * Math.abs(Math.sin(((c - 1.85) / 0.5) * Math.PI * 2))))
      : c >= 2.35 && ((h = 38 - 26 * ((c - 2.35) / 0.25)), (op = 0.1));
  const hx = cx + 3 * Math.sin(3 * GL.t + o.ph),
    hy = y - h;
  // liście u podstawy
  (leaf(cx - 8, y - 2, 11, 4, 2.8, "#5FB84A"), leaf(cx + 8, y - 2, 11, 4, 0.35, "#6CC04A"));
  ((ctx.strokeStyle = "#4FA43A"), (ctx.lineWidth = 4), (ctx.lineCap = "round"), ctx.beginPath(), ctx.moveTo(cx, y), ctx.quadraticCurveTo(cx - 8, y - h * 0.5, hx, hy + 6), ctx.stroke(), (ctx.lineCap = "butt"));
  warn > 0 && ((ctx.fillStyle = `rgba(255,120,190,${0.25 * warn})`), circ(hx, hy, 20));
  // paszcza
  (ctx.save(), ctx.translate(hx, hy));
  const a = 0.2 + 1.0 * op;
  for (const sg of [-1, 1]) {
    (ctx.save(), ctx.rotate(sg * a));
    ((ctx.fillStyle = "#E0559A"), ctx.beginPath(), ctx.ellipse(0, sg * -1, 12, 8, 0, sg < 0 ? Math.PI : 0, sg < 0 ? 2 * Math.PI : Math.PI), ctx.fill());
    ((ctx.fillStyle = "#FFB3D6"), ctx.beginPath(), ctx.ellipse(0, sg * -1, 9, 4, 0, sg < 0 ? Math.PI : 0, sg < 0 ? 2 * Math.PI : Math.PI), ctx.fill());
    ctx.fillStyle = "#FFFFFF";
    for (let k = -2; k <= 2; k++) (ctx.beginPath(), ctx.moveTo(4 * k - 1.8, sg * -1), ctx.lineTo(4 * k, sg * 3), ctx.lineTo(4 * k + 1.8, sg * -1), ctx.fill());
    ((ctx.fillStyle = "#F9A0CC"), circ(sg * -4, sg * -6, 1.6), ctx.restore());
  }
  ctx.restore();
}
function glVine(o) {
  const p = o.p,
    y = p.y,
    c = (GL.t + o.ph) % 3.6,
    x0 = o.sd < 0 ? p.x - 6 : p.x + p.w + 6;
  // pączek przy krawędzi
  ((ctx.fillStyle = "#8E3FB8"), circ(x0, y + 2, 5), (ctx.fillStyle = "#C77DEB"), circ(x0 - 1, y, 2));
  if (c > 2.2 && c < 2.9) {
    const k = (c - 2.2) / 0.7;
    ((ctx.fillStyle = `rgba(255,140,230,${0.25 + 0.35 * (Math.sin(25 * GL.t) > 0 ? 1 : 0) * k})`), circ(x0, y - 4, 11 + 5 * k));
  }
  if (c > 2.9) {
    const u = Math.min(1, (c - 2.9) / 0.18),
      rt = c > 3.35 ? 1 - (c - 3.35) / 0.25 : 1,
      len = (p.w * 0.85 + 10) * u * rt,
      x1 = x0 - o.sd * len,
      yy = y - 14;
    ((ctx.strokeStyle = "#8E3FB8"), (ctx.lineWidth = 5), (ctx.lineCap = "round"), ctx.beginPath(), ctx.moveTo(x0, y + 2));
    const N = 10;
    for (let i = 1; i <= N; i++) {
      const xx = x0 + (x1 - x0) * (i / N);
      ctx.lineTo(xx, yy + 4 * Math.sin(i * 1.3 + 14 * GL.t) * (i / N) + (1 - i / N) * 12);
    }
    (ctx.stroke(), (ctx.lineCap = "butt"));
    ctx.fillStyle = "#C77DEB";
    for (let i = 1; i < N; i++) {
      const xx = x0 + (x1 - x0) * (i / N),
        y2 = yy + 4 * Math.sin(i * 1.3 + 14 * GL.t) * (i / N) + (1 - i / N) * 12,
        sg = i % 2 ? -1 : 1;
      (ctx.beginPath(), ctx.moveTo(xx - 2.5, y2), ctx.lineTo(xx, y2 + sg * 6), ctx.lineTo(xx + 2.5, y2), ctx.fill());
    }
    ((ctx.fillStyle = "#B05ED8"), circ(x1, yy, 4));
  }
}
function glBoomShroom(o) {
  const cx = o.p.x + o.ox,
    y = o.p.y,
    s = glSkyNow();
  let sc = 1,
    fl = 0;
  "fuse" === o.st ? ((sc = 1 + 0.25 * (1 - o.tm / 0.6)), (fl = Math.sin(40 * GL.t) > 0 ? 1 : 0)) : "cd" === o.st && (sc = 0.45 + 0.55 * Math.max(0, 1 - o.tm / 2.6));
  const c = fl ? ["#FFFFFF", "#FFE3F2", "#FFFFFF", "rgba(255,255,255,"] : ["#F7A8E0", "#E07CC4", "#FFE6F6", "rgba(247,168,224,"];
  (ctx.save(), ctx.translate(cx, y), ctx.scale(sc, sc));
  glShroom(0, 0, -17, c, o.sq, 0.5 + 0.5 * s.glow, 17);
  ((ctx.fillStyle = fl ? "#F7A8E0" : "#FFFFFF"), circ(-8, -26, 3), circ(6, -28, 2.6), circ(11, -21, 2.2), circ(-1, -22, 2));
  ctx.restore();
}
function glBall(b) {
  (ctx.save(), ctx.translate(b.x, b.y), ctx.rotate(b.rot));
  ctx.fillStyle = "#B57BEA";
  for (let k = 0; k < 10; k++) {
    const a = (k * Math.PI) / 5;
    (ctx.beginPath(), ctx.moveTo(Math.cos(a - 0.22) * b.r, Math.sin(a - 0.22) * b.r), ctx.lineTo(Math.cos(a) * (b.r + 7), Math.sin(a) * (b.r + 7)), ctx.lineTo(Math.cos(a + 0.22) * b.r, Math.sin(a + 0.22) * b.r), ctx.fill());
  }
  ((ctx.fillStyle = "#7B3FB5"), circ(0, 0, b.r), (ctx.fillStyle = "#9A5FD0"), circ(-3, -3, b.r * 0.6));
  ((ctx.fillStyle = "#5C2B8E"), circ(4, 3, 2), circ(-4, 5, 1.6), circ(2, -6, 1.5), ctx.restore());
}
function glAir(a) {
  if ("lift" === a.k) {
    const h = a.y0 - a.y1;
    ((ctx.fillStyle = "rgba(140,232,240,.13)"), rr(a.x - a.w / 2, a.y1, a.w, h, a.w / 2), ctx.fill());
    ((ctx.strokeStyle = "rgba(200,250,255,.75)"), (ctx.lineWidth = 2.2), (ctx.lineCap = "round"), ctx.beginPath());
    for (let k = 0; k < 5; k++) {
      const yy = a.y0 - ((((GL.t * 70 + (k * h) / 5) % h) + h) % h),
        al = Math.sin((Math.PI * (a.y0 - yy)) / h);
      if (al < 0.15) continue;
      (ctx.moveTo(a.x - 7, yy + 6), ctx.lineTo(a.x, yy), ctx.lineTo(a.x + 7, yy + 6));
    }
    (ctx.stroke(), (ctx.lineCap = "butt"));
    ((ctx.fillStyle = "#8FE3EE"), circ(a.x - 14, a.y0 - 2, 8), circ(a.x + 12, a.y0 - 1, 9), circ(a.x, a.y0 - 6, 11));
    ((ctx.fillStyle = "#C9F6FA"), circ(a.x - 3, a.y0 - 11, 4.5), rr(a.x - 22, a.y0 - 4, 44, 8, 4), (ctx.fillStyle = "#8FE3EE"), ctx.fill());
  } else if ("haze" === a.k) {
    ctx.fillStyle = "rgba(150,140,184,.42)";
    for (let k = 0; k < 6; k++) circ(a.x + Math.cos(k + 0.6 * GL.t) * a.r * 0.45, a.y + Math.sin(1.3 * k + 0.6 * GL.t) * a.r * 0.4, a.r * 0.55);
    ((ctx.strokeStyle = "rgba(230,225,245,.55)"), (ctx.lineWidth = 1.6), ctx.beginPath());
    for (let i = 0; i < 26; i++) {
      const an = i * 0.45 + GL.t * 1.4,
        rr2 = 3 + i * 0.95;
      i ? ctx.lineTo(a.x + Math.cos(an) * rr2, a.y + Math.sin(an) * rr2) : ctx.moveTo(a.x, a.y);
    }
    ctx.stroke();
  } else if ("swarm" === a.k) {
    ((ctx.fillStyle = "rgba(255,236,140,.14)"), circ(a.x, a.y, 36), (ctx.fillStyle = "rgba(255,236,140,.12)"), circ(a.x, a.y, 22));
    for (let k = 0; k < 10; k++) {
      const an = GL.t * (1.5 + 0.2 * k) + 1.7 * k + a.ph,
        rad = 8 + 2 * (k % 4) + 4 * Math.sin(GL.t * 2 + k);
      const fx = a.x + Math.cos(an) * rad,
        fy = a.y + Math.sin(1.3 * an) * rad * 0.8;
      ((ctx.fillStyle = "rgba(255,240,160,.35)"), circ(fx, fy, 3.4), (ctx.fillStyle = "#FFF2A8"), circ(fx, fy, 1.7));
    }
  }
}
// mgła zarodników od dołu ekranu
function glMist(s) {
  const y0 = mist.y - 18,
    bot = camY + VH + 30;
  for (let L = 0; L < 3; L++) {
    ((ctx.fillStyle = 2 === L ? glA(s.fog, 0.95) : glA(s.fog, 0.35 + 0.2 * L)), ctx.beginPath(), ctx.moveTo(-OX - 10, bot));
    for (let x = -OX - 10; x <= VW - OX + 20; x += 16)
      ctx.lineTo(x, y0 + 14 * L - 22 + 6 * Math.sin(x * 0.045 + GL.t * (1.2 + 0.4 * L) + 2 * L) + 4 * Math.sin(x * 0.11 - 1.7 * GL.t));
    (ctx.lineTo(VW - OX + 20, bot), ctx.closePath(), ctx.fill());
  }
  // zarodniki unoszące się z mgły
  const r = rng(42);
  for (let k = 0; k < 18; k++) {
    const x = r() * W,
      sp = 0.4 + r(),
      yy = y0 - ((GL.t * 26 * sp + 90 * r()) % 90);
    ((ctx.fillStyle = `rgba(255,230,255,${0.6 * (1 - (y0 - yy) / 90)})`), circ(x + 6 * Math.sin(GL.t + k), yy, 1.6 + r()));
  }
}
