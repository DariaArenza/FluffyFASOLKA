// 33_grzyby_tlo.js — Grzybna nieskończoność (BI=3): tło jak w innych biomach – niebo z porą dnia, przygaszony obrazek z referencji, wzgórza z ruinami i wielkimi grzybami, mgiełki, pnie po bokach, świetliki; paleta GLC
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Styl: płasko, ostro, bez rozmyć – poświaty to półprzezroczyste koła, nie filtry.
const GLC = {
  grass: "#8FD448",
  grassD: "#6DB43C",
  grassL: "#C4EE72",
  rock: "#7B62C8",
  rockD: "#5C47A6",
  rockL: "#9A84DC",
  vine: "#5FAE3F",
  leaf: "#7CCB52",
  stem: "#F3E6F2",
  stemD: "#D9C4E2",
  wood: "#B9774E",
  woodD: "#8E5638",
  woodL: "#E0A878",
  rope: "#C79A62",
  ink: "#3B2F6E",
};
let GLSK = { f: -1, s: null };
function glSkyNow() {
  const f = Math.round(4 * GL.skyF) / 4;
  return (GLSK.f !== f && ((GLSK.f = f), (GLSK.s = glSky(f))), GLSK.s);
}
function glA(c, a) {
  // "rgb(r,g,b)" lub "#rrggbb" → rgba z przezroczystością
  if ("#" === c[0]) {
    const h = glHex(c);
    return `rgba(${h[0]},${h[1]},${h[2]},${a})`;
  }
  return c.replace("rgb(", "rgba(").replace(")", "," + a + ")");
}

// ---------- tło ----------
// Tło budowane jak w pozostałych biomach: niebo z gradientu → obrazek z referencji (img/tlo_grzyby.webp)
// przygaszony do GLBG_A i powtarzany w górę z miękkim przejściem → daleka warstwa wzgórz i wielkich grzybów
// → mgiełka → bliższa warstwa → mgiełka → pnie po bokach. Mgiełki spłaszczają tło, żeby platformy były czytelne.
const GLBG = new Image();
GLBG.src = "img/tlo_grzyby.webp";
const GLBGC = { k: "", a: null, b: null },
  GLBG_F = 0.14,
  GLBG_OV = 0.13,
  GLBG_A = 0.3;
function glRefBack() {
  const B = GLBG;
  if (!B.complete || !B.naturalWidth) return !1;
  const k = S * dpr,
    sc = VW / B.naturalWidth,
    Hs = B.naturalHeight * sc,
    W2 = Math.round(VW * k),
    H2 = Math.round(Hs * k),
    key = W2 + "|" + H2;
  if (GLBGC.k !== key) {
    const mk = () => {
      const c = document.createElement("canvas");
      ((c.width = W2), (c.height = H2));
      const g = c.getContext("2d");
      return ((g.imageSmoothingEnabled = !0), (g.imageSmoothingQuality = "high"), g.drawImage(B, 0, 0, W2, H2), c);
    };
    ((GLBGC.a = mk()), (GLBGC.b = mk()));
    const g = GLBGC.b.getContext("2d"),
      ov = H2 * GLBG_OV,
      gr = g.createLinearGradient(0, H2 - ov, 0, H2);
    (gr.addColorStop(0, "rgba(0,0,0,0)"), gr.addColorStop(1, "rgba(0,0,0,1)"), (g.globalCompositeOperation = "destination-out"), (g.fillStyle = gr), g.fillRect(0, H2 - ov, W2, ov));
    GLBGC.k = key;
  }
  const P0 = Hs * (1 - GLBG_OV),
    y0 = VH - Hs + (-(VH - 110) - camY) * GLBG_F,
    j0 = Math.max(0, Math.floor((y0 - VH) / P0)),
    sn = (v) => Math.round(v * k) / k;
  (ctx.save(), (ctx.globalAlpha = GLBG_A), (ctx.imageSmoothingEnabled = !1));
  for (let j = j0; j < j0 + 4; j++) {
    const y = y0 - j * P0;
    if (y > VH) continue;
    if (y + Hs < 0) break;
    ctx.drawImage(j ? GLBGC.b : GLBGC.a, 0, sn(y), W2 / k, H2 / k);
  }
  ctx.restore();
  return !0;
}
// mgiełka w kolorze pory dnia – oddziela warstwy tła od ścieżki gracza
function glHaze(s, a) {
  ((ctx.fillStyle = glA(s.fog, a)), ctx.fillRect(0, 0, VW, VH));
}
function glBack(s) {
  const g = ctx.createLinearGradient(0, 0, 0, VH);
  (g.addColorStop(0, s.top), g.addColorStop(1, s.bot), (ctx.fillStyle = g), ctx.fillRect(0, 0, VW, VH));
  // gwiazdy
  if (s.star > 0.02) {
    const r = rng(77);
    ctx.fillStyle = "#FFFFFF";
    for (let i = 0; i < 50; i++) {
      const x = r() * VW,
        y = (((r() * 1400 - camY * 0.03) % 1400) + 1400) % 1400,
        z = r();
      if (y > VH) continue;
      ((ctx.globalAlpha = s.star * (0.3 + 0.3 * (0.5 + 0.5 * Math.sin(T * (0.6 + z) + 9 * z)))),
        z > 0.9
          ? (ctx.fillRect(x - 0.6, y - 3, 1.2, 6), ctx.fillRect(x - 3, y - 0.6, 6, 1.2))
          : circ(x, y, 0.6 + 0.9 * z));
    }
    ctx.globalAlpha = 1;
  }
  // księżyc zachodzi, słońce wschodzi
  if (s.moon > 0.02) {
    const x = 0.76 * VW,
      y = VH * (0.13 + 0.42 * (1 - s.moon));
    ((ctx.globalAlpha = s.moon),
      (ctx.fillStyle = "rgba(230,224,255,.10)"),
      circ(x, y, 58),
      (ctx.fillStyle = "rgba(230,224,255,.14)"),
      circ(x, y, 44),
      (ctx.fillStyle = "#F3F0FF"),
      circ(x, y, 32),
      (ctx.fillStyle = "#DCD6F6"),
      circ(x - 10, y - 6, 7),
      circ(x + 9, y + 9, 5),
      circ(x + 12, y - 12, 3.5),
      (ctx.globalAlpha = 1));
  }
  if (s.sun > 0.02) {
    const x = 0.26 * VW,
      y = VH * (1.08 - 0.8 * s.sun);
    ((ctx.globalAlpha = Math.min(1, 1.4 * s.sun)),
      (ctx.fillStyle = "rgba(255,226,160,.16)"),
      circ(x, y, 92),
      (ctx.fillStyle = "rgba(255,226,160,.22)"),
      circ(x, y, 66),
      (ctx.fillStyle = "#FFE7A6"),
      circ(x, y, 44),
      (ctx.fillStyle = "#FFF4CF"),
      circ(x - 8, y - 8, 22),
      (ctx.globalAlpha = 1));
  }
  glRefBack();
  glLayer(0.08, 620, s.far, s, 1);
  glHaze(s, 0.16);
  glFogBands(s);
  glLayer(0.22, 520, s.mid, s, 2);
  glHaze(s, 0.2);
  (glSideTrees(s), glFlies(s));
}
// świetliki
function glFlies(s) {
  if (s.fly > 0.03) {
    const r = rng(311);
    for (let i = 0; i < 24; i++) {
      const bx = r() * VW,
        by = r() * VH,
        sp = 0.3 + r(),
        x = bx + 18 * Math.sin(T * sp + i),
        y = (((by - camY * 0.4 - 10 * T * sp) % VH) + VH) % VH,
        a = s.fly * (0.5 + 0.5 * Math.sin(T * 2.3 * sp + 3 * i));
      ((ctx.fillStyle = `rgba(255,214,120,${0.22 * a})`), circ(x, y, 3.6), (ctx.fillStyle = `rgba(255,244,170,${0.95 * a})`), circ(x, y, 1.6));
    }
  }
}
// warstwa wzgórz z ruinami i wielkimi grzybami (powtarza się pionowo, paralaksa f)
function glLayer(f, th, col, s, L) {
  const off = -camY * f,
    i0 = Math.floor((-off - th) / th),
    i1 = Math.floor((-off + VH + th) / th);
  for (let i = i0; i <= i1; i++) {
    const r = rng(1000 * L + (i * 7919 + 13) * (L + 1)),
      by = off + i * th + th * 0.85,
      cx = r() * VW,
      fl = r() < 0.5;
    // wzgórze (dół zanika, żeby nie było twardej poziomej krawędzi)
    const hg = ctx.createLinearGradient(0, by - 40, 0, by + 160);
    (hg.addColorStop(0, col), hg.addColorStop(0.45, col), hg.addColorStop(1, glA(col, 0)));
    ((ctx.fillStyle = hg), ctx.beginPath(), ctx.moveTo(-20, by + 160));
    const hx = fl ? -0.1 * VW : 0.2 * VW,
      hw = (0.9 + 0.3 * r()) * VW;
    (ctx.lineTo(hx - 20, by + 40),
      ctx.quadraticCurveTo(hx + hw * 0.3, by - 60 - 40 * r(), hx + hw * 0.62, by - 10),
      ctx.quadraticCurveTo(hx + hw * 0.85, by + 10, hx + hw + 40, by + 30),
      ctx.lineTo(VW + 20, by + 160),
      ctx.closePath(),
      ctx.fill());
    // ruiny łuków
    const nA = 1 + (r() < 0.5 ? 1 : 0);
    for (let k = 0; k < nA; k++) {
      const ax = hx + hw * (0.25 + 0.4 * r()),
        ay = by - 40 - 20 * r(),
        sc = L > 1 ? 1.25 : 0.85;
      glArchSil(ax, ay, sc, col);
    }
    // wielkie grzyby w tle ze świecącymi blaszkami
    const nM = 1 + Math.floor(2 * r());
    for (let k = 0; k < nM; k++) {
      const mx = ((cx + k * VW * 0.45 + 60) % (VW + 80)) - 40,
        my = by - 30 - 40 * r(),
        h = (L > 1 ? 150 : 100) + 70 * r(),
        cw = (L > 1 ? 120 : 80) + 50 * r();
      glBigShroom(mx, my, h, cw, col, s, L);
    }
  }
}
function glArchSil(x, y, sc, col) {
  (ctx.save(), ctx.translate(x, y), ctx.scale(sc, sc), (ctx.fillStyle = col));
  (ctx.fillRect(-26, -46, 12, 50), ctx.fillRect(14, -46, 12, 50), ctx.beginPath(), ctx.moveTo(-28, -42));
  (ctx.arc(0, -42, 28, Math.PI, 0), ctx.lineTo(16, -42), ctx.arc(0, -42, 16, 0, Math.PI, !0), ctx.closePath(), ctx.fill());
  (ctx.fillRect(-30, -76, 8, 6), ctx.fillRect(-4, -74, 8, 4), ctx.restore());
}
function glBigShroom(x, y, h, cw, col, s, L) {
  ((ctx.fillStyle = col), ctx.beginPath(), ctx.moveTo(x - 9, y), ctx.quadraticCurveTo(x - 4, y - h * 0.5, x - 7, y - h));
  (ctx.lineTo(x + 7, y - h), ctx.quadraticCurveTo(x + 4, y - h * 0.5, x + 11, y), ctx.closePath(), ctx.fill());
  const cy = y - h;
  // kopulasty kapelusz (nie płaski dysk)
  (ctx.beginPath(), ctx.ellipse(x, cy + 2, cw / 2, cw * 0.4, 0, Math.PI, 0), ctx.quadraticCurveTo(x, cy + 10, x - cw / 2, cy + 2), ctx.fill());
  // świecące kropki na kapeluszu i ciepły blask pod spodem
  const a = s.glow * (L > 1 ? 0.5 : 0.3);
  if (a > 0.03) {
    ((ctx.fillStyle = `rgba(246,170,232,${0.35 * a})`), ell(x, cy + 6, cw * 0.32, 4));
    ctx.fillStyle = `rgba(255,200,240,${a})`;
    (circ(x - cw * 0.22, cy - cw * 0.12, cw * 0.04), circ(x + cw * 0.05, cy - cw * 0.28, cw * 0.035), circ(x + cw * 0.25, cy - cw * 0.1, cw * 0.03));
  }
}
function glFogBands(s) {
  const off = -camY * 0.15;
  ctx.fillStyle = glA(s.fog, 0.22);
  for (let i = Math.floor((-off - 400) / 400); i <= Math.floor((-off + VH + 400) / 400); i++) {
    const r = rng(500 + 31 * i),
      y = off + 400 * i + 200 * r(),
      x = r() * VW + 20 * Math.sin(T * 0.2 + i);
    for (let k = 0; k < 4; k++) ell(x - 90 + 60 * k, y + 6 * Math.sin(k + i), 60 + 20 * r(), 16 + 6 * r());
  }
}
// pnie po bokach: kora, gałęzie z liśćmi, latarnie, kryształy (bliska paralaksa, nie wchodzą na ścieżkę)
function glSideTrees(s) {
  const f = 0.55,
    off = -camY * f,
    th = 360,
    lw = OX + 18;
  for (const side of [-1, 1]) {
    const x0 = side < 0 ? 0 : VW - lw;
    ((ctx.fillStyle = s.near), ctx.fillRect(x0, 0, lw, VH));
    // falujący brzeg pnia
    (ctx.beginPath(), ctx.moveTo(side < 0 ? lw : VW - lw, -10));
    for (let y = -10; y <= VH + 20; y += 20) {
      const wx = 6 * Math.sin((y - off) * 0.02 + (side > 0 ? 2 : 0)) + 4 * Math.sin((y - off) * 0.051);
      ctx.lineTo(side < 0 ? lw + wx : VW - lw - wx, y);
    }
    (ctx.lineTo(side < 0 ? 0 : VW, VH + 20), ctx.lineTo(side < 0 ? 0 : VW, -10), ctx.closePath(), ctx.fill());
    // kora
    ((ctx.strokeStyle = glA(s.mid, 0.55)), (ctx.lineWidth = 2), ctx.beginPath());
    for (let k = 0; k < 3; k++) {
      const bx = side < 0 ? lw - 8 - 7 * k : VW - lw + 8 + 7 * k;
      if (bx < 0 || bx > VW) continue;
      for (let y = -20; y <= VH + 20; y += 14) {
        const wx = 3 * Math.sin((y - off) * 0.03 + k);
        y === -20 ? ctx.moveTo(bx + wx, y) : ctx.lineTo(bx + wx, y);
      }
    }
    ctx.stroke();
    // gałęzie, liście, latarnie, kryształy
    for (let i = Math.floor((-off - th) / th); i <= Math.floor((-off + VH + th) / th); i++) {
      const r = rng(9000 + 17 * i + (side > 0 ? 5 : 0)),
        y = off + i * th + th * r(),
        ex = side < 0 ? lw : VW - lw;
      // gałąź z kępą liści
      ((ctx.strokeStyle = s.near), (ctx.lineWidth = 6), (ctx.lineCap = "round"), ctx.beginPath(), ctx.moveTo(ex - 6 * side, y));
      (ctx.quadraticCurveTo(ex + 12 * side, y - 4, ex + 20 * side, y - 14), ctx.stroke());
      for (let k = 0; k < 6; k++) {
        const lx = ex + (14 + 8 * Math.cos(k * 1.3)) * side,
          ly = y - 16 + 7 * Math.sin(k * 2.1);
        leaf(lx, ly, 9, 4, side * (0.4 + 0.5 * k) + 0.1 * Math.sin(T + k), k % 2 ? "#7A5BD0" : "#4DB3B9");
      }
      // latarnia
      if (r() < 0.55) {
        const lx = ex + 8 * side,
          ly = y + 40 + 30 * r();
        ((ctx.strokeStyle = "#2C2154"), (ctx.lineWidth = 1.4), ctx.beginPath(), ctx.moveTo(lx, ly - 24), ctx.lineTo(lx, ly - 9), ctx.stroke());
        const a = 0.25 + 0.75 * s.glow,
          fl = 0.9 + 0.1 * Math.sin(9 * T + i);
        ((ctx.fillStyle = `rgba(255,190,90,${0.16 * a * fl})`), circ(lx, ly, 22), (ctx.fillStyle = `rgba(255,200,110,${0.22 * a})`), circ(lx, ly, 13));
        ((ctx.fillStyle = "#5B3A2E"), rr(lx - 6, ly - 10, 12, 3, 1.5), ctx.fill(), rr(lx - 5, ly + 7, 10, 3, 1.5), ctx.fill());
        ((ctx.fillStyle = "#FFC567"), rr(lx - 4.5, ly - 7, 9, 14, 3), ctx.fill(), (ctx.fillStyle = "#FFF1C2"), rr(lx - 2, ly - 4, 4, 8, 2), ctx.fill());
      }
      // kryształy w pniu
      if (r() < 0.45) {
        const cx = ex - 4 * side,
          cy = y + 120 + 60 * r();
        glCrystal(cx, cy, 0.8, s.glow);
      }
    }
  }
  ctx.lineCap = "butt";
}
function glCrystal(x, y, sc, gl) {
  (ctx.save(), ctx.translate(x, y), ctx.scale(sc, sc));
  ((ctx.fillStyle = `rgba(140,240,250,${0.18 * (0.4 + gl)})`), circ(0, -10, 20));
  const sh = [
    [-9, 0, -12, -16, -4, -24, 0, 0, "#8FE6F2"],
    [-3, 0, -2, -26, 4, -32, 8, 0, "#B9F4FA"],
    [5, 0, 10, -18, 15, -20, 14, 0, "#6CCFE6"],
  ];
  for (const p of sh)
    ((ctx.fillStyle = p[8]), ctx.beginPath(), ctx.moveTo(p[0], p[1]), ctx.lineTo(p[2], p[3]), ctx.lineTo(p[4], p[5]), ctx.lineTo(p[6], p[7]), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "rgba(255,255,255,.75)"), ctx.beginPath(), ctx.moveTo(-1, -4), ctx.lineTo(0, -24), ctx.lineTo(2, -4), ctx.fill(), ctx.restore());
}
