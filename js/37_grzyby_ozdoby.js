// 37_grzyby_ozdoby.js — Grzybna nieskończoność (BI=3): bogatsze wyspy (5 wariantów ozdób na brzegach i pod skałą: glIsleTop/glIsleUnder),
// polana-przystanek z grzybowym domkiem (glGlade), zarodniki/złoty grzyb/gwiazdka (glPickDraw), ślimak i ćma (glCrit),
// zarodniki w powietrzu (glDrift), ptaki w dzień (glBirds), pierwszy plan przy krawędziach ekranu (glFore).
// Ozdoby stoją tylko przy brzegach wysp i są rysowane za myszką – ścieżka zostaje czysta.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Styl: płasko, ostro, bez konturów – poświaty to półprzezroczyste koła.

// ---------- drobne rośliny i grzyby ----------
function glMoss(x, y, sc) {
  ((ctx.fillStyle = GLC.grassD), circ(x - 5 * sc, y, 4.5 * sc), circ(x + 5 * sc, y, 4 * sc));
  ((ctx.fillStyle = GLC.grass), circ(x, y - 2.5 * sc, 5.5 * sc), circ(x - 6 * sc, y - 1, 3.6 * sc), circ(x + 6 * sc, y - 1, 3.4 * sc));
  ((ctx.fillStyle = GLC.grassL), circ(x - 1.5 * sc, y - 5 * sc, 2.2 * sc));
}
function glKania(x, y, h, c, sw) {
  const b = Math.sin(1.3 * T + x * 0.07) * sw;
  ((ctx.strokeStyle = GLC.stem), (ctx.lineWidth = 2.6), (ctx.lineCap = "round"), ctx.beginPath(), ctx.moveTo(x, y), ctx.quadraticCurveTo(x - 1, y - h * 0.5, x + b, y - h), ctx.stroke(), (ctx.lineCap = "butt"));
  ((ctx.fillStyle = GLC.stemD), ell(x + b * 0.6, y - h * 0.55, 3.2, 1.2));
  const cx = x + b,
    cy = y - h;
  ((ctx.fillStyle = c), ctx.beginPath(), ctx.moveTo(cx - 9, cy + 1), ctx.quadraticCurveTo(cx - 6, cy - 7, cx, cy - 8), ctx.quadraticCurveTo(cx + 6, cy - 7, cx + 9, cy + 1), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "rgba(255,255,255,.8)"), circ(cx - 3, cy - 4, 1.1), circ(cx + 3, cy - 3, 0.9), circ(cx, cy - 6.5, 1));
  ((ctx.fillStyle = "rgba(60,30,90,.22)"), rr(cx - 8, cy, 16, 1.6, 0.8), ctx.fill());
}
function glPuff(x, y, r) {
  ((ctx.fillStyle = "#EDE3F6"), ell(x, y - r * 0.8, r, r * 0.85));
  ((ctx.fillStyle = "#FFFFFF"), ell(x - r * 0.3, y - r * 1.05, r * 0.45, r * 0.35));
  ((ctx.fillStyle = "#C9B8E0"), circ(x + r * 0.35, y - r * 0.6, 0.9), circ(x - r * 0.1, y - r * 0.35, 0.8), circ(x + r * 0.1, y - r * 1.2, 0.8));
}
function glBell(x, y, h, c, g, d) {
  const sw = 1.5 * Math.sin(1.6 * T + x * 0.1),
    tx = x + 7 * d + sw,
    ty = y - h;
  ((ctx.strokeStyle = GLC.vine), (ctx.lineWidth = 1.4), ctx.beginPath(), ctx.moveTo(x, y), ctx.quadraticCurveTo(x, ty - 4, tx, ty), ctx.stroke());
  leaf(x, y - 3, 7, 2.6, -1.9 + 0.3 * d, GLC.leaf);
  for (const [k, o] of [[0, 0], [1, -0.45]]) {
    const bx = x + (tx - x) * (1 - o),
      by = ty + 3 + 5 * k;
    g > 0.05 && ((ctx.fillStyle = glA(c, 0.25 * g)), circ(bx, by + 3, 6));
    ((ctx.fillStyle = c), ctx.beginPath(), ctx.moveTo(bx - 3.6, by + 5), ctx.quadraticCurveTo(bx - 3.4, by - 1, bx, by - 1.5), ctx.quadraticCurveTo(bx + 3.4, by - 1, bx + 3.6, by + 5));
    (ctx.lineTo(bx + 2, by + 4), ctx.lineTo(bx, by + 5.5), ctx.lineTo(bx - 2, by + 4), ctx.closePath(), ctx.fill());
    ((ctx.fillStyle = "rgba(255,255,255,.7)"), circ(bx - 1.2, by + 0.8, 0.9));
  }
}
function glPebble(x, y, w, c) {
  ((ctx.fillStyle = c), ell(x, y - 1.8, w, 2.8), (ctx.fillStyle = "rgba(255,255,255,.35)"), ell(x - w * 0.3, y - 3, w * 0.35, 0.9));
}

// ---------- wyspy: 5 wariantów ozdób ----------
const GL_KC = ["#F59AD0", "#B98BF0", "#FFB3DE", "#9FE3F7"];
// wierzch: brzegi trawy (środek zostaje pusty – tam się biega)
function glIsleTop(p) {
  const x = p.x,
    y = p.y,
    w = p.w,
    r = rng(p.sd + 41),
    v = p.sd % 5,
    g = glSkyNow().glow,
    fl = r() < 0.5,
    L = fl ? x + w - 12 : x + 12, // „pierwszy” brzeg
    R = fl ? x + 12 : x + w - 12,
    dL = fl ? -1 : 1,
    k1 = GLC.kc[Math.floor(r() * 4)],
    k2 = GLC.kc[Math.floor(r() * 4)];
  // kępki trawy w kolorze wyspy
  (grass(L - 6 * dL, y - 1, 0.7, GLC.grassD), grass(R + 5 * dL, y - 1, 0.6, GLC.grassD));
  if (0 === v) (glMoss(L, y - 1, 1), fern(L - 3 * dL, y - 2, 15, -Math.PI / 2 - 0.5 * dL, GLC.vine), glTiny(R, y - 2, k1, 1), glMoss(R + 7 * dL, y - 1, 0.6));
  else if (1 === v) (glKania(L, y - 1, 20, k1, 1.2), glKania(L + 8 * dL, y - 1, 13, k2, 0.8), glTiny(R, y - 2, k2, 0.8));
  else if (2 === v) (glPuff(L, y - 1, 5), glPuff(L + 8 * dL, y - 1, 3.4), glPebble(L - 6 * dL, y, 4, GLC.rockL), w > 90 && glCrystal(R, y - 1, 0.42, g), glTiny(R - 9 * dL, y - 2, k1, 0.7));
  else if (3 === v) (glBell(L, y - 1, 17, "#A8EEFF", g, dL), glBell(L + 7 * dL, y - 1, 12, "#FFB3DE", g, dL), fern(R, y - 2, 13, -Math.PI / 2 + 0.5 * dL, GLC.vine), glTiny(R - 7 * dL, y - 2, k1, 0.8));
  else (glTiny(L, y - 2, k1, 1.1), glTiny(L + 8 * dL, y - 2, k2, 0.7), glMoss(L - 3 * dL, y, 0.55), w > 90 ? glKania(R, y - 1, 18, k2, 1) : glFlower(R, y - 3));
  // drobne kwiatki/kamyki na szerszych wyspach (nadal przy brzegu)
  w > 130 && (r() < 0.5 ? glFlower(L + 18 * dL, y - 3) : glPebble(L + 18 * dL, y, 2.6, GLC.rockL));
}
// spód skały: stalaktyty albo korzenie, czasem świecące kuleczki zarodników
function glIsleUnder(p, dep) {
  const x = p.x,
    y = p.y,
    w = p.w,
    r = rng(p.sd + 77),
    v = p.sd % 5,
    g = glSkyNow().glow;
  if (v % 2 == 0) {
    const n = 1 + (w > 110 ? 2 : 1);
    for (let k = 0; k < n; k++) {
      const sx = x + w * (0.3 + 0.4 * r()),
        top = y + dep * 0.78,
        len = 8 + 14 * r(),
        hw = 4 + 3 * r();
      ((ctx.fillStyle = GLC.rockD), ctx.beginPath(), ctx.moveTo(sx - hw, top), ctx.lineTo(sx + hw, top), ctx.lineTo(sx + 1, top + len), ctx.closePath(), ctx.fill());
      ((ctx.fillStyle = GLC.rock), ctx.beginPath(), ctx.moveTo(sx - hw, top), ctx.lineTo(sx, top), ctx.lineTo(sx + 0.5, top + len * 0.9), ctx.closePath(), ctx.fill());
    }
  } else {
    ((ctx.strokeStyle = GLC.root), (ctx.lineWidth = 2), (ctx.lineCap = "round"), ctx.beginPath());
    for (let k = 0; k < 2; k++) {
      const sx = x + w * (0.35 + 0.3 * r()),
        top = y + dep * 0.85,
        len = 12 + 12 * r(),
        d = r() < 0.5 ? -1 : 1;
      (ctx.moveTo(sx, top), ctx.bezierCurveTo(sx + 6 * d, top + len * 0.4, sx - 5 * d, top + len * 0.7, sx + 3 * d, top + len));
    }
    (ctx.stroke(), (ctx.lineCap = "butt"));
  }
  // świecąca kuleczka na nitce
  if (r() < 0.6) {
    const bx = x + w * (0.2 + 0.6 * r()),
      by = y + dep * 0.8 + 10 + 10 * r(),
      sw = 1.5 * Math.sin(1.4 * T + bx);
    ((ctx.strokeStyle = "rgba(200,180,240,.6)"), (ctx.lineWidth = 0.8), ctx.beginPath(), ctx.moveTo(bx, y + dep * 0.6), ctx.lineTo(bx + sw, by), ctx.stroke());
    ((ctx.fillStyle = `rgba(168,238,255,${0.12 + 0.25 * g})`), circ(bx + sw, by, 5.5), (ctx.fillStyle = "#C9F6FF"), circ(bx + sw, by, 2.2));
  }
}

// ---------- polana-przystanek (co 100 pięter) ----------
function glGlade(p) {
  const d = p.house,
    y = p.y,
    hx = d < 0 ? p.x + 38 : p.x + p.w - 38,
    bx = d < 0 ? p.x + p.w - 40 : p.x + 40,
    g = glSkyNow().glow;
  // domek-grzyb: ściana z trzonu, drzwi, okno ze światłem, kapelusz w kropki
  ((ctx.fillStyle = GLC.stem), rr(hx - 20, y - 36, 40, 36, 8), ctx.fill(), (ctx.fillStyle = GLC.stemD), rr(hx + 8, y - 34, 10, 34, 5), ctx.fill());
  ((ctx.fillStyle = GLC.woodD), ctx.beginPath(), ctx.moveTo(hx - 6 - 4 * d, y), ctx.lineTo(hx - 6 - 4 * d, y - 14), ctx.arc(hx - 4 * d, y - 14, 6, Math.PI, 0), ctx.lineTo(hx + 6 - 4 * d, y), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "#FFD45E"), circ(hx + 3 - 4 * d, y - 8, 1.1));
  const wx = hx + 10 * d;
  ((ctx.fillStyle = `rgba(255,200,110,${0.15 + 0.25 * g})`), circ(wx, y - 22, 11), (ctx.fillStyle = GLC.woodD), circ(wx, y - 22, 6.2), (ctx.fillStyle = "#FFD27A"), circ(wx, y - 22, 4.6));
  ((ctx.fillStyle = GLC.woodD), ctx.fillRect(wx - 4.6, y - 22.6, 9.2, 1.2), ctx.fillRect(wx - 0.6, y - 26.6, 1.2, 9.2));
  ((ctx.fillStyle = "#E0679F"), ctx.beginPath(), ctx.moveTo(hx - 36, y - 30), ctx.quadraticCurveTo(hx - 34, y - 70, hx, y - 72), ctx.quadraticCurveTo(hx + 34, y - 70, hx + 36, y - 30));
  (ctx.quadraticCurveTo(hx, y - 38, hx - 36, y - 30), ctx.fill());
  ((ctx.fillStyle = "#C44D88"), ctx.beginPath(), ctx.moveTo(hx + 6, y - 71), ctx.quadraticCurveTo(hx + 34, y - 68, hx + 36, y - 30), ctx.quadraticCurveTo(hx + 20, y - 35, hx + 8, y - 36), ctx.quadraticCurveTo(hx + 16, y - 55, hx + 6, y - 71), ctx.fill());
  ((ctx.fillStyle = "#FFF4FA"), circ(hx - 18, y - 50, 4.5), circ(hx + 2, y - 62, 3.6), circ(hx + 20, y - 46, 3.2), circ(hx - 4, y - 44, 2.6), circ(hx - 26, y - 36, 2));
  // komin-grzybek z dymkiem
  ((ctx.fillStyle = GLC.stemD), rr(hx + 14 * d - 2, y - 76, 5, 10, 2), ctx.fill());
  ctx.fillStyle = "rgba(240,230,255,.5)";
  for (let k = 0; k < 3; k++) {
    const u = (T * 0.4 + k / 3) % 1;
    circ(hx + 14 * d + 0.5 + 4 * Math.sin(u * 6 + k), y - 80 - 26 * u, 2 + 3 * u);
  }
  // ławka i latarnia po drugiej stronie, rabatka kwiatów
  ((ctx.fillStyle = GLC.woodD), ctx.fillRect(bx - 12, y - 8, 3, 8), ctx.fillRect(bx + 9, y - 8, 3, 8));
  ((ctx.fillStyle = GLC.wood), rr(bx - 15, y - 11, 30, 4, 2), ctx.fill(), rr(bx - 15, y - 19, 30, 3.5, 1.7), ctx.fill(), (ctx.fillStyle = GLC.woodL), rr(bx - 13, y - 11, 14, 1.5, 0.7), ctx.fill());
  glLanternPost(d < 0 ? bx + 26 : bx - 26, y);
  glSquirrel(p); // wiewiórka-sklepikarka na ławce (31c)
  for (let k = 0; k < 5; k++) glFlower(hx - 30 * d + 7 * k * -d, y - 3 + (k % 2));
  (glTiny(hx + 26 * d, y - 2, "#9FE3F7", 0.9), glMoss(bx - 22 * -d, y, 0.7));
  glVendDraw(p); // Borsuk Bazyli przed domkiem, jeśli przyszedł na tę polanę (57)
}

// ---------- rzeczy do zbierania ----------
function glPickDraw(c) {
  const g = glSkyNow().glow;
  if ("spore" === c.k) {
    const y = c.y + 2 * Math.sin(3 * T + c.ph),
      pu = 0.85 + 0.15 * Math.sin(5 * T + c.ph);
    ((ctx.fillStyle = `rgba(168,238,255,${0.2 + 0.15 * g})`), circ(c.x, y, 8 * pu), (ctx.fillStyle = "#9FE3F7"), circ(c.x, y, 3.6), (ctx.fillStyle = "#FFFFFF"), circ(c.x - 1, y - 1, 1.4));
  } else if ("gold" === c.k) {
    const x = c.p.x + c.ox,
      y = c.p.y - 2,
      b = 1 + 0.05 * Math.sin(4 * T + c.ph);
    ((ctx.fillStyle = "rgba(255,214,94,.22)"), circ(x, y - 10, 15 * b));
    ((ctx.fillStyle = GLC.stem), rr(x - 2.5, y - 10, 5, 10, 2.5), ctx.fill());
    ((ctx.fillStyle = "#F2B33D"), ctx.beginPath(), ctx.ellipse(x, y - 10, 9 * b, 8 * b, 0, Math.PI, 0), ctx.fill());
    ((ctx.fillStyle = "#FFE58A"), circ(x - 3.5, y - 14, 1.8), circ(x + 3, y - 15.5, 1.4), circ(x + 5.5, y - 11.5, 1.1));
    const a = 2 * T + c.ph,
      sx = x + 12 * Math.cos(a),
      sy = y - 14 + 6 * Math.sin(a);
    ((ctx.fillStyle = "#FFF6C8"), ctx.fillRect(sx - 0.6, sy - 3, 1.2, 6), ctx.fillRect(sx - 3, sy - 0.6, 6, 1.2));
  } else {
    const y = c.y + 3 * Math.sin(2 * T),
      rot = 0.6 * T,
      R = 12;
    const star = () => {
      ctx.beginPath();
      for (let k = 0; k < 10; k++) {
        const a = rot - Math.PI / 2 + (Math.PI * k) / 5,
          r = k % 2 ? R * 0.45 : R;
        ctx.lineTo(c.x + r * Math.cos(a), y + r * Math.sin(a));
      }
      ctx.closePath();
    };
    if (c.lit) {
      ((ctx.fillStyle = "rgba(255,226,122,.22)"), circ(c.x, y, 22 + 2 * Math.sin(6 * T)), (ctx.fillStyle = "#FFD45E"), star(), ctx.fill());
      ((ctx.fillStyle = "#FFF1B0"), circ(c.x - 2, y - 2, 3));
    } else ((ctx.strokeStyle = "rgba(230,215,255,.55)"), (ctx.lineWidth = 1.5), ctx.setLineDash([3, 3]), star(), ctx.stroke(), ctx.setLineDash([]));
  }
}

// ---------- mieszkańcy ----------
function glCrit(c) {
  if ("gmoth" === c.k) return glGMoth(c);
  if ("snail" === c.k) {
    const p = c.p,
      x = p.x + c.ox,
      y = p.y - 1,
      d = c.d,
      hid = c.hid > 0,
      cr = hid ? 0 : Math.sin(4 * GL.t + c.ph);
    if (!hid) {
      ((ctx.fillStyle = "#E6D6F0"), rr(x - 9, y - 5, 18 + 1.5 * cr, 5, 2.5), ctx.fill(), ell(x + 8 * d, y - 6, 3.6, 3.2));
      ((ctx.strokeStyle = "#E6D6F0"), (ctx.lineWidth = 1.2), ctx.beginPath(), ctx.moveTo(x + 8 * d, y - 8), ctx.lineTo(x + 10 * d, y - 13), ctx.moveTo(x + 7 * d, y - 8), ctx.lineTo(x + 6 * d, y - 13), ctx.stroke());
      ((ctx.fillStyle = GLC.ink), circ(x + 10 * d, y - 13.5, 1.2), circ(x + 6 * d, y - 13.5, 1.2));
    }
    const sx = x - 2 * d;
    ((ctx.fillStyle = "#C46AAE"), circ(sx, y - 8, 6.4), (ctx.fillStyle = "#E58FCB"), circ(sx - 0.6 * d, y - 8.6, 4.4), (ctx.fillStyle = "#F7BEE3"), circ(sx - 1 * d, y - 9, 2));
  } else {
    const fl = c.fly > 0,
      x = fl ? c.x : c.p.x + c.ox,
      y = fl ? c.y : c.p.y - 4,
      day = glSkyNow().sun > 0.5,
      cols = day ? [["#FFB3DE", "#F06292"], ["#FFE08A", "#F2A93B"], ["#A8EEFF", "#5BB8E0"]] : [["#EFE6FF", "#B98BF0"], ["#E8F6FF", "#7FC3E0"], ["#FFE8F4", "#E07AC8"]],
      [c1, c2] = cols[c.c],
      fa = fl ? Math.abs(Math.sin(18 * T + c.ph)) : 0.15 + 0.1 * Math.sin(2 * T + c.ph);
    day || ((ctx.fillStyle = glA(c1, 0.18)), circ(x, y - 3, 9));
    for (const s of [-1, 1]) {
      const wx = 7 * fa + 1.5;
      ((ctx.fillStyle = c1), ctx.beginPath(), ctx.ellipse(x + s * wx * 0.6, y - 5, wx, 4.6, s * 0.5, 0, 6.283), ctx.fill());
      ((ctx.fillStyle = c2), circ(x + s * wx * 0.8, y - 5.5, 1.2));
      ((ctx.fillStyle = c1), ctx.beginPath(), ctx.ellipse(x + s * wx * 0.45, y - 1.5, wx * 0.65, 3, -s * 0.5, 0, 6.283), ctx.fill());
    }
    ((ctx.fillStyle = GLC.ink), rr(x - 1, y - 8, 2, 8, 1), ctx.fill());
  }
}

// ---------- powietrze ----------
// unoszące się zarodniki między tłem a wyspami (współrzędne ekranu)
function glDrift(s) {
  const r = rng(913),
    n = Math.round(22 * QUAL);
  for (let i = 0; i < n; i++) {
    const sp = 6 + 12 * r(),
      x = r() * VW + 14 * Math.sin(T * (0.3 + 0.4 * r()) + i),
      y = ((((r() * VH * 1.2 - camY * 0.7 - sp * T) % (VH * 1.2)) + VH * 1.2) % (VH * 1.2)) - 20,
      big = r() < 0.25,
      c = r() < 0.5 ? "168,238,255" : "255,179,222",
      a = 0.25 + 0.5 * s.glow;
    ((ctx.fillStyle = `rgba(${c},${0.18 * a})`), circ(x, y, big ? 4.5 : 3), (ctx.fillStyle = `rgba(${c},${0.85 * a})`), circ(x, y, big ? 1.6 : 1));
  }
}
// ptaki za dnia (daleko, przelatują w poprzek)
function glBirds(s) {
  if (s.sun < 0.35) return;
  ((ctx.strokeStyle = glA(s.near, 0.55 * Math.min(1, (s.sun - 0.35) * 3))), (ctx.lineWidth = 1.6), (ctx.lineCap = "round"), ctx.beginPath());
  for (let i = 0; i < 5; i++) {
    const r = rng(1200 + i),
      per = 26 + 14 * r(),
      u = ((T + per * r()) % per) / per,
      d = r() < 0.5 ? 1 : -1,
      x = d > 0 ? -30 + (VW + 60) * u : VW + 30 - (VW + 60) * u,
      y = VH * (0.1 + 0.5 * r()) + 8 * Math.sin(2 * T + i) - ((camY * 0.06) % VH),
      yy = ((y % VH) + VH) % VH,
      f = 3 * Math.sin(9 * T + 3 * i),
      sz = 4 + 3 * r();
    (ctx.moveTo(x - sz, yy - f), ctx.quadraticCurveTo(x - sz * 0.4, yy - 2, x, yy), ctx.quadraticCurveTo(x + sz * 0.4, yy - 2, x + sz, yy - f));
  }
  (ctx.stroke(), (ctx.lineCap = "butt"));
}
// pierwszy plan: ciemne liście i kapelusze zaglądające zza krawędzi ekranu (nie wchodzą na ścieżkę)
function glFore(s) {
  const f = 1.3,
    th = 460,
    off = -camY * f,
    col = s.near,
    m = OX + 8;
  for (const side of [-1, 1])
    for (let i = Math.floor((-off - th) / th); i <= Math.floor((-off + VH + th) / th); i++) {
      const r = rng(7000 + 13 * i + (side > 0 ? 3 : 0)),
        y = off + i * th + th * r(),
        ex = side < 0 ? 0 : VW,
        k = r();
      if (y < -80 || y > VH + 80) continue;
      ctx.fillStyle = col;
      if (k < 0.45) {
        // kępa liści
        const a = side < 0 ? 0 : Math.PI;
        for (let j = 0; j < 4; j++) leaf(ex, y + 10 * j, m + 10 + 6 * (j % 2), 7, a + side * (0.35 * j - 0.5) * -1 + 0.05 * Math.sin(T + j), col);
      } else if (k < 0.8) {
        // kapelusz grzyba wyrastający z krawędzi
        const cw = m + 6;
        ((ctx.fillStyle = col), rr(side < 0 ? 0 : VW - m * 0.6, y, m * 0.6, 60, 4), ctx.fill());
        (ctx.beginPath(), ctx.ellipse(ex, y, cw, 18, 0, Math.PI, 0), ctx.fill());
        ((ctx.fillStyle = glA("#F59AD0", 0.35 * s.glow)), circ(ex + side * -cw * 0.45, y - 9, 2.4), circ(ex + side * -cw * 0.2, y - 14, 1.8));
      } else {
        // zwisające pnącze
        ((ctx.strokeStyle = col), (ctx.lineWidth = 3), ctx.beginPath(), ctx.moveTo(ex - side * 4, y - 60));
        const sx = ex - side * (m - 2) + 3 * Math.sin(T * 0.8 + i);
        (ctx.quadraticCurveTo(ex - side * (m + 6), y - 20, sx, y + 30), ctx.stroke());
        for (let j = 0; j < 4; j++) leaf(ex - side * (m * 0.5 + 2 * j), y - 30 + 16 * j, 10, 4, side < 0 ? 0.6 : 2.5, col);
      }
    }
}
