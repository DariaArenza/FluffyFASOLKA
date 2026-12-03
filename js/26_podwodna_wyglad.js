// 26_podwodna_wyglad.js — Podwodna twierdza: tło z referencji, skały, ścieżka, kolumny bąbelków, dekoracje, wieże, stworzenia,
// myszka-strażniczka, HUD, menu budowy, ekran wyboru mapy i ekran końca. Główna funkcja: drawTD().
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
const TDBG = new Image();
TDBG.src = "img/tlo_podwodna.webp";
const TDBGC = { k: "", cv: null },
  TDST = { k: "", cv: null };
let TDui = [];
const TDF = (t, l) => `${t} ${l}px Roboto,Helvetica,Arial,sans-serif`;
function tdTf() {
  const t = Math.min(VW / TD_W, VH / TD_H);
  return { sc: t, mx: (VW - TD_W * t) / 2, my: (VH - TD_H * t) / 2 };
}
// ---------- tło ----------
function tdBG() {
  const t = ctx.createLinearGradient(0, 0, 0, VH);
  (t.addColorStop(0, "#63C2F0"),
    t.addColorStop(0.45, "#3079C9"),
    t.addColorStop(1, "#1E3A8C"),
    (ctx.fillStyle = t),
    ctx.fillRect(0, 0, VW, VH));
  if (TDBG.complete && TDBG.naturalWidth) {
    const l = TDBG.naturalWidth,
      e = TDBG.naturalHeight,
      c = Math.max(VW / l, (1.06 * VH) / e),
      o = l * c,
      i = e * c,
      k = S * dpr,
      W2 = Math.round(o * k),
      H2 = Math.round(i * k),
      K2 = W2 + "|" + H2;
    if (TDBGC.k !== K2) {
      (TDBGC.cv || (TDBGC.cv = document.createElement("canvas")), (TDBGC.cv.width = W2), (TDBGC.cv.height = H2));
      const t = TDBGC.cv.getContext("2d");
      ((t.imageSmoothingEnabled = !0), (t.imageSmoothingQuality = "high"), t.drawImage(TDBG, 0, 0, W2, H2), (TDBGC.k = K2));
    }
    const a = (0.5 + 0.5 * Math.sin(0.12 * T)) * (i - VH);
    (ctx.save(),
      (ctx.globalAlpha = 0.45),
      (ctx.imageSmoothingEnabled = !1),
      ctx.drawImage(TDBGC.cv, Math.round(((VW - o) / 2) * k) / k, Math.round(-a * k) / k, W2 / k, H2 / k),
      ctx.restore());
  }
  ctx.save();
  for (let t = 0; t < 4; t++) {
    const l = VW * (0.28 + 0.16 * t) + 14 * Math.sin(0.3 * T + t),
      e = 0.05 + 0.03 * Math.sin(0.7 * T + 2 * t);
    ((ctx.fillStyle = `rgba(225,250,255,${e})`),
      ctx.beginPath(),
      ctx.moveTo(l - 10, 0),
      ctx.lineTo(l + 16, 0),
      ctx.lineTo(l + 70 - 30 * t, 0.75 * VH),
      ctx.lineTo(l + 20 - 30 * t, 0.75 * VH),
      ctx.closePath(),
      ctx.fill());
  }
  ctx.restore();
}
function tdAmbDraw() {
  ctx.fillStyle = "rgba(34,58,140,.28)";
  for (const t of TDamb.fish) {
    const l = Math.sign(t.v);
    (ctx.save(),
      ctx.translate(t.x, t.y),
      ctx.scale(l * t.s, t.s),
      ell(0, 0, 7, 3),
      ctx.beginPath(),
      ctx.moveTo(-6, 0),
      ctx.lineTo(-11, -3.5 + Math.sin(8 * T + t.y)),
      ctx.lineTo(-11, 3.5 + Math.sin(8 * T + t.y)),
      ctx.fill(),
      ctx.restore());
  }
  for (const t of TDamb.bub) {
    const l = t.x + 3 * Math.sin(1.5 * T + t.ph);
    ((ctx.fillStyle = "rgba(225,248,255,.32)"), circ(l, t.y, t.r), (ctx.fillStyle = "rgba(255,255,255,.55)"), circ(l - 0.35 * t.r, t.y - 0.35 * t.r, 0.35 * t.r));
  }
}
// ---------- statyczna mapa (pamięć podręczna) ----------
function tdEdges() {
  const L = TD.L;
  if (TD.edges) return TD.edges;
  const t = new Map(),
    l = (l, e) => {
      if (l)
        for (let c = 1; c < l.length; c++) {
          const o = l[c - 1],
            i = l[c],
            a = o[0] + "," + o[1] + ">" + i[0] + "," + i[1];
          t.has(a) || t.set(a, { a: o, b: i, k: i[2] || "", A: 0, B: 0 });
          t.get(a)[e] = 1;
        }
    };
  return (l(L.A, "A"), l(L.B, "B"), (TD.edges = [...t.values()]));
}
function tdEdgeOn(t) {
  return TD.st.ruins && TD.L.B ? t.B : t.A;
}
function tdBand(x0, x1, y, r) {
  const t = y - 22,
    l = y + 28;
  ((ctx.fillStyle = TDC.rockDD), ctx.beginPath(), ctx.moveTo(x0 + 6, l - 4));
  for (let e = x0 + 10; e < x1 - 8; e += 14 + 10 * r()) ctx.lineTo(e, l + 4 + 10 * r()), ctx.lineTo(e + 7, l - 2);
  (ctx.lineTo(x1 - 6, l - 4), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = TDC.rockD), rr(x0, t, x1 - x0, l - t, 14), ctx.fill());
  ((ctx.fillStyle = TDC.rock), rr(x0, t, x1 - x0, l - t - 12, 13), ctx.fill());
  ((ctx.fillStyle = TDC.rockL), rr(x0 + 6, t + 7, x1 - x0 - 12, 4, 2), ctx.fill());
  ((ctx.fillStyle = TDC.mossD), rr(x0 + 2, t - 3, x1 - x0 - 4, 9, 5), ctx.fill());
  ctx.fillStyle = TDC.moss;
  for (let e = x0 + 8; e < x1 - 6; e += 9 + 8 * r()) ell(e, t - 1, 7 + 5 * r(), 4 + 1.5 * r());
  ctx.fillStyle = TDC.mossD;
  for (let e = x0 + 12; e < x1 - 10; e += 16 + 22 * r()) {
    const l = 4 + 8 * r();
    (rr(e, t + 2, 4, l, 2), ctx.fill(), circ(e + 2, t + 2 + l, 2.4));
  }
  ctx.fillStyle = TDC.mossL;
  for (let e = x0 + 14; e < x1 - 10; e += 18 + 18 * r()) ell(e, t - 3, 4 + 3 * r(), 1.6);
}
function tdIslet(x, y, r, big) {
  const t = big ? 1.2 : 1;
  ((ctx.fillStyle = TDC.rockDD),
    ctx.beginPath(),
    ctx.moveTo(x - 19 * t, y),
    ctx.quadraticCurveTo(x - 14 * t, y + 14 * t, x - 3, y + 22 * t + 3 * r()),
    ctx.lineTo(x + 3, y + 18 * t),
    ctx.quadraticCurveTo(x + 15 * t, y + 12 * t, x + 19 * t, y),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = TDC.rockD),
    ctx.beginPath(),
    ctx.moveTo(x - 19 * t, y),
    ctx.quadraticCurveTo(x - 10 * t, y + 10 * t, x, y + 12 * t),
    ctx.quadraticCurveTo(x + 12 * t, y + 9 * t, x + 19 * t, y),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = TDC.mossD),
    ell(x, y + 1, 20 * t, 6.5),
    (ctx.fillStyle = TDC.moss),
    ell(x, y, 19 * t, 5.5));
  ctx.fillStyle = TDC.mossD;
  for (let e = 0; e < 3; e++) {
    const l = x - 13 * t + e * 11 * t + 3 * r(),
      c = 3 + 6 * r();
    (rr(l, y + 3, 3, c, 1.5), ctx.fill());
  }
}
function tdPadDisk(x, y) {
  ((ctx.fillStyle = TDC.stoneD),
    ell(x, y + 1.5, 15, 6.5),
    (ctx.fillStyle = TDC.stone),
    ell(x, y, 15, 6.2),
    (ctx.fillStyle = TDC.stoneL),
    ell(x, y - 0.5, 10.5, 4.2),
    (ctx.fillStyle = TDC.stoneD),
    ctx.beginPath(),
    ctx.moveTo(x, y - 3),
    ctx.lineTo(x + 5, y - 0.5),
    ctx.lineTo(x, y + 2),
    ctx.lineTo(x - 5, y - 0.5),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = TDC.stoneL),
    ell(x, y - 0.5, 2, 1));
}
function tdRoad(t, l, e) {
  const [c, o] = t.a,
    [i, a] = t.b;
  ((ctx.strokeStyle = l), (ctx.lineWidth = e), ctx.beginPath(), ctx.moveTo(c, o), ctx.lineTo(i, a), ctx.stroke());
}
function tdChevron(x, y, ang, s, col) {
  (ctx.save(),
    ctx.translate(x, y),
    ctx.rotate(ang),
    (ctx.fillStyle = col),
    ctx.beginPath(),
    ctx.moveTo(-3 * s, -4 * s),
    ctx.lineTo(1.5 * s, 0),
    ctx.lineTo(-3 * s, 4 * s),
    ctx.lineTo(-1 * s, 4 * s),
    ctx.lineTo(3.5 * s, 0),
    ctx.lineTo(-1 * s, -4 * s),
    ctx.closePath(),
    ctx.fill(),
    ctx.restore());
}
// Dekoracje: tylko na górnych krawędziach skał i pod nimi, nigdy na ścieżce ani przy kręgach.
function tdGenDeco() {
  const L = TD.L,
    r = tdRng(L.seed),
    out = [],
    E = tdEdges(),
    avoid = [
      ...L.pads,
      ...L.crys,
      ...L.algae.map((t) => t.pad),
      ...(L.jam ? [[L.jam.x, L.jam.y]] : []),
    ],
    big = [L.gate, L.base, L.mouse, ...(L.ruins ? [[L.ruins.x, L.ruins.y]] : [])],
    ok = (x, y, h) => {
      for (const t of E)
        if (t.a[0] === t.b[0]) {
          const l = Math.min(t.a[1], t.b[1]),
            e = Math.max(t.a[1], t.b[1]);
          if (Math.abs(x - t.a[0]) < 30 && y > l - 30 && y - h < e + 30) return !1;
        }
      for (const [t, l] of avoid) if (Math.abs(x - t) < 30 && y - h < l + 22 && y > l - 34) return !1;
      for (const [t, l] of big) if (Math.abs(x - t) < 46 && Math.abs(y - l) < 70) return !1;
      return !0;
    },
    W = L.deco,
    kinds = [
      ["coral", 2.2 * W.coral],
      ["kelp", 1.6 * W.kelp],
      ["col", 0.9 * W.ruin],
      ["crys", 0.8 * W.crys],
      ["shell", 0.9],
    ],
    tot = kinds.reduce((t, l) => t + l[1], 0),
    pick = () => {
      let t = r() * tot;
      for (const l of kinds) if ((t -= l[1]) <= 0) return l[0];
      return "coral";
    };
  for (const [x0, x1, y] of L.bands) {
    const top = y - 22;
    for (let x = Math.max(x0, -6) + 10; x < Math.min(x1, 366) - 8; x += 15 + 20 * r()) {
      const k = pick(),
        h = "kelp" === k ? 30 : "col" === k ? 26 : 20;
      ok(x, top, h) && out.push({ k, x, y: top + 1, s: 0.75 + 0.45 * r(), c: Math.floor(4 * r()), f: r() < 0.5 ? -1 : 1, v: r() });
      r() < 0.5 && ok(x + 7, top, 6) && out.push({ k: "tuft", x: x + 7, y: top, s: 1, c: 0, f: 1, v: r() });
    }
    for (let x = Math.max(x0, 0) + 20; x < Math.min(x1, 360) - 14; x += 26 + 30 * r()) {
      const t = y + 30;
      let l = !0;
      for (const [e, c] of avoid) Math.abs(x - e) < 26 && c > t && c < t + 50 && (l = !1);
      for (const e of E) e.a[0] === e.b[0] && Math.abs(x - e.a[0]) < 30 && (l = !1);
      l && out.push({ k: r() < 0.18 ? "lamp" : "hang", x, y: t - 4, s: 0.8 + 0.5 * r(), c: Math.floor(3 * r()), f: 1, v: r() });
    }
  }
  if (L.ruins) {
    const { x: t, y: l } = L.ruins;
    out.push({ k: "arch", x: t, y: l - 8, s: 1, c: 0, f: 1, v: 0, back: 1 });
  }
  return out.sort((t, l) => t.y - l.y);
}
function tdCoral(x, y, s, col, v) {
  ((ctx.strokeStyle = col), (ctx.fillStyle = col), (ctx.lineCap = "round"));
  const r = tdRng(Math.floor(1e4 * v) + 3),
    br = (x, y, a, len, w, d) => {
      const e = x + Math.cos(a) * len,
        c = y + Math.sin(a) * len;
      ((ctx.lineWidth = w), ctx.beginPath(), ctx.moveTo(x, y), ctx.lineTo(e, c), ctx.stroke());
      if (d > 0) (br(e, c, a - 0.5 - 0.3 * r(), 0.7 * len, 0.75 * w, d - 1), br(e, c, a + 0.45 + 0.3 * r(), 0.65 * len, 0.75 * w, d - 1));
      else circ(e, c, 0.6 * w + 0.6);
    };
  br(x, y, -1.57 + 0.2 * (r() - 0.5), 9 * s, 4.2 * s, 2);
}
function tdKelp(x, y, s, v) {
  const t = 3 + Math.floor(2 * v);
  for (let l = 0; l < t; l++) {
    const e = x + 5 * (l - (t - 1) / 2) * s,
      c = (20 + 12 * ((l * 0.37 + v) % 1)) * s;
    ((ctx.fillStyle = l % 2 ? TDC.kelp : TDC.kelpD), ctx.beginPath(), ctx.moveTo(e - 2.2 * s, y));
    for (let t = 0; t <= 6; t++) {
      const l = y - (c * t) / 6,
        o = 3 * Math.sin(t * 1.1 + v * 6) * s;
      ctx.lineTo(e + o - 2.2 * s * (1 - t / 7), l);
    }
    for (let t = 6; t >= 0; t--) {
      const l = y - (c * t) / 6,
        o = 3 * Math.sin(t * 1.1 + v * 6) * s;
      ctx.lineTo(e + o + 2.4 * s * (1 - t / 7), l);
    }
    (ctx.closePath(), ctx.fill());
  }
}
function tdColumn(x, y, s, v) {
  const t = (18 + 10 * v) * s,
    l = 6 * s;
  ((ctx.fillStyle = TDC.stoneD),
    rr(x - l - 2, y - 4, 2 * l + 4, 4, 1.5),
    ctx.fill(),
    (ctx.fillStyle = TDC.stone),
    ctx.fillRect(x - l, y - t, 2 * l, t - 3),
    (ctx.fillStyle = TDC.stoneL),
    ctx.fillRect(x - l + 2, y - t, 2, t - 3),
    ctx.fillRect(x + 1, y - t, 1.5, t - 3),
    (ctx.fillStyle = TDC.stoneD),
    v < 0.5
      ? (ctx.beginPath(), ctx.moveTo(x - l, y - t), ctx.lineTo(x - l + 4, y - t - 4), ctx.lineTo(x + 2, y - t - 1), ctx.lineTo(x + l, y - t - 5), ctx.lineTo(x + l, y - t), ctx.fill())
      : (rr(x - l - 2, y - t - 4, 2 * l + 4, 5, 1.5), ctx.fill()),
    (ctx.fillStyle = TDC.mossD),
    ell(x - 2, y - t + 2, 4, 2));
}
function tdCrysCluster(x, y, s) {
  const t = (t, l, e, c, o) => {
    (ctx.save(),
      ctx.translate(x + t * s, y),
      ctx.rotate(o),
      (ctx.fillStyle = TDC.crysD),
      ctx.beginPath(),
      ctx.moveTo(-e * s, 0),
      ctx.lineTo(-e * s, -l * s * 0.7),
      ctx.lineTo(0, -l * s),
      ctx.lineTo(0, 0),
      ctx.fill(),
      (ctx.fillStyle = c),
      ctx.beginPath(),
      ctx.moveTo(0, 0),
      ctx.lineTo(0, -l * s),
      ctx.lineTo(e * s, -l * s * 0.7),
      ctx.lineTo(e * s, 0),
      ctx.fill(),
      ctx.restore());
  };
  (t(-5, 10, 3, TDC.crys, -0.35), t(5, 9, 3, TDC.crys, 0.4), t(0, 15, 3.8, TDC.crysL, 0));
}
function tdShell(x, y, s, c) {
  c % 2
    ? ((ctx.fillStyle = "#FFB49A"),
      ctx.save(),
      ctx.translate(x, y - 3 * s),
      ctx.beginPath(),
      [0, 1, 2, 3, 4].forEach((t) => {
        const l = 1.2566 * t - 1.57,
          e = 1.2566 * t - 1.57 + 0.628;
        (ctx.lineTo(Math.cos(l) * 5 * s, Math.sin(l) * 5 * s), ctx.lineTo(Math.cos(e) * 2 * s, Math.sin(e) * 2 * s));
      }),
      ctx.closePath(),
      ctx.fill(),
      ctx.restore())
    : ((ctx.fillStyle = "#F9D3E4"),
      ctx.beginPath(),
      ctx.moveTo(x, y),
      ctx.arc(x, y, 5 * s, Math.PI, 2 * Math.PI),
      ctx.fill(),
      (ctx.fillStyle = "#EBA9C6"),
      [-0.6, 0, 0.6].forEach((t) => (ctx.save(), ctx.translate(x, y), ctx.rotate(t), ctx.fillRect(-0.5, -4.5 * s, 1, 4.5 * s), ctx.restore())));
}
function tdArch(x, y, w, h, back) {
  const t = TDC.stone,
    l = TDC.stoneD;
  ((ctx.fillStyle = back ? l : t), rr(x - w / 2 - 5, y - h, 10, h, 2), ctx.fill(), rr(x + w / 2 - 5, y - h, 10, h, 2), ctx.fill());
  ctx.fillStyle = back ? TDC.stoneD : TDC.stone;
  for (let e = 0; e < 7; e++) {
    const c = Math.PI + (e * Math.PI) / 6,
      o = Math.PI + ((e + 0.85) * Math.PI) / 6;
    (ctx.beginPath(),
      ctx.arc(x, y - h, w / 2 + 5, c, Math.min(o, 2 * Math.PI)),
      ctx.arc(x, y - h, w / 2 - 4, Math.min(o, 2 * Math.PI), c, !0),
      ctx.closePath(),
      ctx.fill());
  }
  ((ctx.fillStyle = TDC.stoneL), ctx.fillRect(x - w / 2 - 3, y - h, 2, h), ctx.fillRect(x + w / 2 - 3, y - h, 2, h), (ctx.fillStyle = TDC.mossD), ell(x - w / 2, y - h - 2, 6, 2.5), ell(x + 6, y - h - w / 2 - 3, 7, 2.5));
}
function tdDeco(d) {
  const { x, y, s, c, v } = d;
  "coral" === d.k
    ? tdCoral(x, y, s, [TDC.coral1, TDC.coral2, TDC.coral3, TDC.coral4][c], v)
    : "kelp" === d.k
      ? tdKelp(x, y, s, v)
      : "col" === d.k
        ? tdColumn(x, y, s, v)
        : "crys" === d.k
          ? tdCrysCluster(x, y, 0.8 * s)
          : "shell" === d.k
            ? tdShell(x, y - 1, 0.8 * s, c)
            : "tuft" === d.k
              ? ((ctx.fillStyle = TDC.mossL), ell(x - 2, y - 2, 1.4, 3.5, -0.3), ell(x + 1, y - 3, 1.4, 4.2, 0.1), ell(x + 3.5, y - 2, 1.3, 3, 0.4))
              : "hang" === d.k
                ? ((ctx.fillStyle = c ? TDC.kelpD : TDC.mossD), rr(x - 1.5, y, 3, 8 + 10 * v, 1.5), ctx.fill(), (ctx.fillStyle = [TDC.coral1, TDC.mossL, TDC.coral2][c]), circ(x, y + 8 + 10 * v, 2.4))
                : "lamp" === d.k
                  ? ((ctx.strokeStyle = TDC.rockDD), (ctx.lineWidth = 1.2), ctx.beginPath(), ctx.moveTo(x, y), ctx.lineTo(x, y + 9), ctx.stroke(), (ctx.fillStyle = "rgba(255,210,122,.22)"), circ(x, y + 15, 10), (ctx.fillStyle = TDC.rockDD), rr(x - 4, y + 9, 8, 3, 1), ctx.fill(), (ctx.fillStyle = TDC.lamp), rr(x - 3.2, y + 12, 6.4, 7, 2), ctx.fill(), (ctx.fillStyle = "#FFF2C8"), rr(x - 1.2, y + 13.5, 2.4, 4, 1), ctx.fill(), (ctx.fillStyle = TDC.rockDD), rr(x - 4, y + 19, 8, 2.4, 1), ctx.fill())
                  : "arch" === d.k && tdArch(x, y, 30, 26, 1);
}
function tdDrawStatic() {
  const L = TD.L,
    E = tdEdges();
  TD.deco || (TD.deco = tdGenDeco());
  const r = tdRng(L.seed + 5);
  for (const t of E)
    if ("s" === t.k) {
      const l = Math.min(t.a[1], t.b[1]),
        e = Math.max(t.a[1], t.b[1]);
      ((ctx.fillStyle = TDC.rockDD), rr(t.a[0] - 24, l, 48, e - l, 10), ctx.fill(), (ctx.fillStyle = TDC.rockD), ctx.fillRect(t.a[0] - 24, l + 8, 8, e - l - 16));
    }
  for (const [t, l, e] of L.bands) tdBand(t, l, e, r);
  for (const t of TD.deco) "hang" !== t.k && "lamp" !== t.k && tdDeco(t);
  for (const t of TD.deco) ("hang" !== t.k && "lamp" !== t.k) || tdDeco(t);
  for (const [t, l] of L.pads) tdIslet(t, l, r);
  for (const t of L.algae) tdIslet(t.pad[0], t.pad[1], r);
  for (const [t, l] of L.crys) tdIslet(t, l, r);
  L.jam && tdIslet(L.jam.x, L.jam.y, r, 1);
  for (const t of tdPads()) tdPadDisk(t.x, t.y);
  ((ctx.lineCap = "round"), (ctx.lineJoin = "round"));
  for (const l of [0, 1]) {
    ctx.globalAlpha = 1;
    for (const t of E) {
      if ("b" === t.k || tdEdgeOn(t) !== (l ? 1 : 0)) continue;
      ((ctx.globalAlpha = l ? 1 : 0.42), tdRoad(t, TDC.pathE, 25));
    }
    for (const t of E) {
      if ("b" === t.k || tdEdgeOn(t) !== (l ? 1 : 0)) continue;
      ((ctx.globalAlpha = l ? 1 : 0.42),
        tdRoad(t, TDC.path, 20),
        "+" === t.k ? tdRoad(t, "rgba(112,214,240,.45)", 20) : "-" === t.k && tdRoad(t, "rgba(150,128,236,.4)", 20));
      if ("s" === t.k) {
        ctx.fillStyle = TDC.pathE;
        const l = Math.min(t.a[1], t.b[1]),
          e = Math.max(t.a[1], t.b[1]);
        for (let c = l + 14; c < e - 10; c += 8) ctx.fillRect(t.a[0] - 9, c, 18, 2);
      } else if ("" === t.k) {
        const l = t.b[0] - t.a[0],
          e = t.b[1] - t.a[1],
          c = Math.hypot(l, e),
          o = Math.atan2(e, l);
        for (let i = 26; i < c - 14; i += 38) tdChevron(t.a[0] + (l * i) / c, t.a[1] + (e * i) / c, o, 1, TDC.arrow);
      }
    }
  }
  ctx.globalAlpha = 1;
  for (const t of E)
    if ("b" === t.k) {
      const l = Math.min(t.a[1], t.b[1]),
        e = Math.max(t.a[1], t.b[1]),
        c = t.a[0],
        o = tdEdgeOn(t) ? 1 : 0.45;
      ((ctx.globalAlpha = o),
        (ctx.fillStyle = "rgba(196,242,255,.3)"),
        rr(c - 13, l, 26, e - l, 12),
        ctx.fill(),
        (ctx.fillStyle = "rgba(255,255,255,.28)"),
        ctx.fillRect(c - 9, l + 8, 3, e - l - 16),
        (ctx.fillStyle = "rgba(120,200,235,.25)"),
        ctx.fillRect(c + 6, l + 8, 3, e - l - 16));
      for (const t of [l, e]) ((ctx.fillStyle = TDC.stoneD), ell(c, t + 2, 17, 6.5), (ctx.fillStyle = TDC.stone), ell(c, t, 17, 6), (ctx.fillStyle = "#8FD8EE"), ell(c, t, 11, 3.6));
      ctx.globalAlpha = 1;
    }
}
function tdStatic() {
  const k = S * dpr,
    f = tdTf(),
    W2 = Math.round(VW * k),
    H2 = Math.round(VH * k),
    key = [W2, H2, TD.lv, TD.st.ruins, TD.st.jam, TD.st.alg.join("")].join("|");
  if (TDST.k !== key || TDcacheKey !== key) {
    (TDST.cv || (TDST.cv = document.createElement("canvas")), (TDST.cv.width = W2), (TDST.cv.height = H2));
    const t = ctx;
    ((ctx = TDST.cv.getContext("2d")), ctx.setTransform(k, 0, 0, k, 0, 0), ctx.translate(f.mx, f.my), ctx.scale(f.sc, f.sc));
    try {
      tdDrawStatic();
    } catch (t) {
      console.error(t);
    }
    ((ctx = t), (TDST.k = key), (TDcacheKey = key));
  }
  (ctx.save(), ctx.setTransform(dpr, 0, 0, dpr, GX * dpr, 0), (ctx.imageSmoothingEnabled = !1), ctx.drawImage(TDST.cv, 0, 0, W2 / dpr, H2 / dpr), ctx.restore());
}
// ---------- elementy ruchome ----------
function tdGate(x, y) {
  const t = 0.5 + 0.5 * Math.sin(3 * T),
    l = ctx.createLinearGradient(0, y - 46, 0, y + 10);
  (l.addColorStop(0, "#1A2468"),
    l.addColorStop(1, "#2D57A8"),
    (ctx.fillStyle = l),
    ctx.beginPath(),
    ctx.moveTo(x - 16, y + 12),
    ctx.lineTo(x - 16, y - 28),
    ctx.arc(x, y - 28, 16, Math.PI, 0),
    ctx.lineTo(x + 16, y + 12),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = `rgba(127,224,245,${0.18 + 0.2 * t})`),
    circ(x, y - 16, 15),
    (ctx.strokeStyle = `rgba(160,238,255,${0.6 + 0.4 * t})`),
    (ctx.lineWidth = 2.2),
    (ctx.lineCap = "round"));
  for (let t = 0; t < 3; t++) {
    const l = y - 30 + 9 * t;
    (ctx.beginPath(), ctx.moveTo(x - 9, l));
    for (let e = 0; e <= 6; e++) ctx.lineTo(x - 9 + 3 * e, l + 2.2 * Math.sin(e * 1.6 + 4 * T));
    ctx.stroke();
  }
  tdArch(x, y + 12, 34, 40, 0);
  ((ctx.fillStyle = TDC.stoneL), rr(x - 6, y - 50, 12, 8, 2), ctx.fill(), (ctx.fillStyle = "#7FE0F5"), circ(x, y - 46, 2.4));
}
function tdBase(x, y) {
  const L = TD.L,
    t = TD.lives / L.lives,
    l = Math.sin(2 * T);
  ((ctx.fillStyle = "rgba(214,196,248,.28)"),
    ctx.beginPath(),
    ctx.ellipse(x, y - 8, 34, 50, 0, Math.PI, 2 * Math.PI),
    ctx.fill(),
    (ctx.fillStyle = "rgba(255,255,255,.18)"),
    ctx.beginPath(),
    ctx.ellipse(x - 12, y - 36, 8, 18, -0.3, 0, 6.283),
    ctx.fill());
  for (const e of [-1, 1]) {
    const c = x + 27 * e;
    ((ctx.fillStyle = TDC.stone),
      ctx.fillRect(c - 5, y - 40, 10, 40),
      (ctx.fillStyle = TDC.stoneL),
      ctx.fillRect(c - 3, y - 40, 2, 40),
      (ctx.fillStyle = TDC.stoneD),
      rr(c - 7, y - 44, 14, 5, 1.5),
      ctx.fill(),
      (ctx.fillStyle = `rgba(255,210,122,${0.25 + 0.1 * l})`),
      circ(c, y - 52, 9),
      (ctx.fillStyle = TDC.rockDD),
      rr(c - 4, y - 59, 8, 3, 1),
      ctx.fill(),
      (ctx.fillStyle = TDC.lamp),
      rr(c - 3.2, y - 56, 6.4, 8, 2),
      ctx.fill(),
      (ctx.fillStyle = "#8E6CCB"),
      ctx.beginPath(),
      ctx.moveTo(c - 4, y - 38),
      ctx.lineTo(c + 4, y - 38),
      ctx.lineTo(c + 4, y - 22),
      ctx.lineTo(c, y - 25),
      ctx.lineTo(c - 4, y - 22),
      ctx.fill());
  }
  ((ctx.fillStyle = TDC.stoneD), rr(x - 36, y - 6, 72, 10, 4), ctx.fill(), (ctx.fillStyle = TDC.stone), rr(x - 30, y - 12, 60, 8, 3), ctx.fill(), (ctx.fillStyle = TDC.stoneL), rr(x - 30, y - 12, 60, 2.5, 1.2), ctx.fill());
  const e = y - 36 + 3 * l,
    c = TD.fear > 0 && TD.fear < 5 ? 2 * Math.sin(50 * T) : 0;
  ((ctx.fillStyle = `rgba(169,230,250,${0.18 + 0.2 * t + 0.08 * l})`), circ(x + c, e, 24));
  (ctx.save(),
    ctx.translate(x + c, e),
    (ctx.fillStyle = t > 0.35 ? TDC.crysD : "#9AA3C8"),
    ctx.beginPath(),
    ctx.moveTo(0, -20),
    ctx.lineTo(-11, -8),
    ctx.lineTo(-11, 8),
    ctx.lineTo(0, 20),
    ctx.fill(),
    (ctx.fillStyle = t > 0.35 ? TDC.crys : "#B8C0DE"),
    ctx.beginPath(),
    ctx.moveTo(0, -20),
    ctx.lineTo(11, -8),
    ctx.lineTo(11, 8),
    ctx.lineTo(0, 20),
    ctx.fill(),
    (ctx.fillStyle = TDC.crysL),
    ctx.beginPath(),
    ctx.moveTo(0, -20),
    ctx.lineTo(5, -8),
    ctx.lineTo(0, 6),
    ctx.lineTo(-4, -8),
    ctx.fill(),
    t < 0.5 &&
      ((ctx.strokeStyle = "rgba(60,60,120,.6)"),
      (ctx.lineWidth = 1.2),
      ctx.beginPath(),
      ctx.moveTo(-3, -12),
      ctx.lineTo(2, -3),
      ctx.lineTo(-2, 4),
      ctx.lineTo(3, 12),
      ctx.stroke()),
    ctx.restore());
}
function tdGuard() {
  const [x, y] = TD.L.mouse,
    t = TD.L.base[0] > x ? 1 : -1,
    l = { x: P.x, y: P.y, face: P.face, onG: P.onG, vx: P.vx, sq: P.sq, joy: P.joy, vy: P.vy, climb: P.climb, dead: P.dead, inv: P.inv, glide: P.glide, shield: P.shield },
    e = won,
    c = menuOpen;
  ((P.x = -12), (P.y = -22), (P.face = t), (P.onG = !0), (P.vx = 0), (P.vy = 0), (P.climb = null), (P.dead = 0), (P.inv = 0), (P.glide = !1), (P.shield = !1), (P.sq = 0), (P.joy = 0), (won = "win" === TD.mode), (menuOpen = !1));
  const o = TD.fear > 0 && "win" !== TD.mode;
  (TD.joy > 0 && !won && (P.joy = 0.45 * ((1.6 * T) % 1)), o && ((P.sq = 0.25 + 0.1 * Math.sin(30 * T)), (P.face = Math.sin(9 * T) > 0 ? 1 : -1)));
  (ctx.save(), ctx.translate(x + (o ? 1.5 * Math.sin(40 * T) : 0), y - 22));
  try {
    drawMouse();
  } catch (t) {}
  (ctx.restore(), Object.assign(P, l), (won = e), (menuOpen = c));
}
function tdTower(w) {
  const { x, y } = w,
    k = w.k,
    lv = w.lv,
    t = w.anim,
    l = "wave" === TD.mode && w.cd < 0.3 && !w.stun ? 1 - w.cd / 0.3 : 0;
  ((ctx.fillStyle = "rgba(40,30,90,.25)"), ell(x, y + 1, 13, 4.5));
  if ("kr" === k) {
    ((ctx.fillStyle = TDC.stoneD), rr(x - 11, y - 9, 22, 10, 3), ctx.fill(), (ctx.fillStyle = TDC.stone), rr(x - 11, y - 11, 22, 7, 3), ctx.fill(), (ctx.fillStyle = TDC.stoneL), rr(x - 9, y - 11, 18, 2, 1), ctx.fill());
    const e = 18 + 4 * lv,
      c = 6 + lv,
      o = y - 13 - e / 2 - 2 * Math.sin(2 * T + x);
    (l > 0 && ((ctx.fillStyle = `rgba(169,230,250,${0.35 * l})`), circ(x, o, 10 + 6 * l)),
      (ctx.fillStyle = TDC.crysD),
      ctx.beginPath(),
      ctx.moveTo(x, o - e / 2),
      ctx.lineTo(x - c, o - e / 5),
      ctx.lineTo(x - c, o + e / 4),
      ctx.lineTo(x, o + e / 2),
      ctx.fill(),
      (ctx.fillStyle = TDC.crys),
      ctx.beginPath(),
      ctx.moveTo(x, o - e / 2),
      ctx.lineTo(x + c, o - e / 5),
      ctx.lineTo(x + c, o + e / 4),
      ctx.lineTo(x, o + e / 2),
      ctx.fill(),
      (ctx.fillStyle = TDC.crysL),
      ctx.beginPath(),
      ctx.moveTo(x, o - e / 2),
      ctx.lineTo(x + 3, o - e / 5),
      ctx.lineTo(x, o + e / 6),
      ctx.fill());
    lv > 0 && ((ctx.fillStyle = TDC.crys), ctx.beginPath(), ctx.moveTo(x - 10, y - 10), ctx.lineTo(x - 13, y - 19), ctx.lineTo(x - 7, y - 11), ctx.fill(), ctx.beginPath(), ctx.moveTo(x + 10, y - 10), ctx.lineTo(x + 13, y - 18), ctx.lineTo(x + 7, y - 11), ctx.fill());
  } else if ("ko" === k) {
    ((ctx.fillStyle = TDC.rockD), ell(x, y - 4, 12, 6), (ctx.fillStyle = TDC.rock), ell(x, y - 6, 11, 5));
    const e = 0.35 + 0.35 * t,
      c = 1 + 0.12 * lv;
    ((ctx.strokeStyle = TDC.coral1), (ctx.lineCap = "round"));
    for (const o of [-1, 0, 1]) {
      const i = -1.57 + o * e,
        a = x + Math.cos(i) * 14 * c,
        r = y - 8 + Math.sin(i) * 14 * c;
      ((ctx.lineWidth = 4.2), ctx.beginPath(), ctx.moveTo(x, y - 8), ctx.quadraticCurveTo(x + 4 * o, y - 14, a, r), ctx.stroke(), (ctx.fillStyle = 0 === o ? "#FFC3DA" : TDC.coral1), circ(a, r, 3.2));
      lv > 1 && ((ctx.lineWidth = 2.6), ctx.beginPath(), ctx.moveTo((x + a) / 2, (y - 8 + r) / 2), ctx.lineTo((x + a) / 2 + 6 * (o || 1), (y - 8 + r) / 2 - 4), ctx.stroke());
    }
    ((ctx.fillStyle = "#E86E9C"), ell(x, y - 10, 5, 4), (ctx.fillStyle = "#FFD6E6"), circ(x - 1.5, y - 11, 1.4), lv > 0 && ((ctx.fillStyle = TDC.coral2), circ(x - 9, y - 7, 2.6), circ(x + 9, y - 7, 2.6)));
  } else if ("ba" === k) {
    ((ctx.fillStyle = TDC.stoneD), rr(x - 8, y - 10, 16, 11, 3), ctx.fill(), (ctx.fillStyle = TDC.stone), rr(x - 9, y - 12, 18, 5, 2.5), ctx.fill());
    const e = 9 + lv + 1.2 * t,
      c = y - 14 - e;
    ((ctx.fillStyle = "rgba(181,151,232,.55)"), circ(x, c, e), (ctx.fillStyle = "rgba(205,238,255,.55)"), circ(x, c, e - 2.5), (ctx.fillStyle = "rgba(255,255,255,.8)"), circ(x - e * 0.4, c - e * 0.4, 2.2));
    for (let t = 0; t < 2 + lv; t++) {
      const l = (T * 0.9 + t / (2 + lv)) % 1;
      ((ctx.fillStyle = `rgba(255,255,255,${0.7 * (1 - l)})`), circ(x + 3 * Math.sin(5 * l + t), c + e * 0.6 - 1.5 * e * l, 1.4));
    }
    "wave" === TD.mode && ((ctx.strokeStyle = `rgba(190,236,255,${0.4 * (1 - ((1.2 * T) % 1))})`), (ctx.lineWidth = 1.2), ctx.beginPath(), ctx.arc(x, c, e + 6 * ((1.2 * T) % 1) + 2, 0, 6.283), ctx.stroke());
  } else {
    const e = 22 + 4 * lv;
    ((ctx.fillStyle = TDC.stoneD), rr(x - 8, y - 6, 16, 7, 2), ctx.fill(), (ctx.fillStyle = TDC.stone), ctx.fillRect(x - 5, y - e, 10, e - 4), (ctx.fillStyle = TDC.stoneL), ctx.fillRect(x - 3.5, y - e, 2, e - 4), (ctx.fillStyle = TDC.stoneD), rr(x - 7, y - e - 3, 14, 4, 1.5), ctx.fill());
    const c = y - e - 10,
      o = Math.max(t, 0.25 + 0.1 * Math.sin(3 * T));
    ((ctx.fillStyle = `rgba(255,214,130,${0.25 + 0.4 * o})`),
      circ(x, c, 9 + 6 * o),
      (ctx.fillStyle = TDC.rockDD),
      rr(x - 6, c - 8, 12, 3.5, 1.5),
      ctx.fill(),
      ctx.beginPath(),
      ctx.moveTo(x - 4, c - 8),
      ctx.lineTo(x, c - 12),
      ctx.lineTo(x + 4, c - 8),
      ctx.fill(),
      (ctx.fillStyle = t > 0.3 ? "#FFF3C6" : TDC.lamp),
      rr(x - 4.5, c - 4.5, 9, 9, 2.5),
      ctx.fill(),
      (ctx.fillStyle = TDC.rockDD),
      rr(x - 6, c + 4.5, 12, 3, 1.2),
      ctx.fill(),
      lv > 0 && ((ctx.fillStyle = "#8E6CCB"), ctx.fillRect(x + 5, y - e + 2, 5, 8)));
  }
  ctx.fillStyle = "#FFE79A";
  for (let t = 0; t < lv; t++) circ(x - 3 * (lv - 1) + 6 * t, y + 5, 1.8);
  if (w.stun > 0) {
    ((ctx.fillStyle = "rgba(70,60,120,.35)"), ell(x, y - 14, 13, 16), (ctx.fillStyle = "#FFE79A"));
    for (let t = 0; t < 3; t++) {
      const l = 4 * T + 2.09 * t;
      tdStar(x + 10 * Math.cos(l), y - 34 + 3 * Math.sin(l), 2.6);
    }
  }
}
function tdStar(x, y, r) {
  ctx.beginPath();
  for (let t = 0; t < 10; t++) {
    const l = -1.57 + (t * Math.PI) / 5,
      e = t % 2 ? 0.45 * r : r;
    ctx.lineTo(x + Math.cos(l) * e, y + Math.sin(l) * e);
  }
  (ctx.closePath(), ctx.fill());
}
function tdEnemy(e) {
  const t = e.t,
    l = e.dx || 1,
    c = Math.sin(6 * T + e.ph);
  let x = e.x,
    y = e.y + e.off;
  ("jelly" === t ? (y -= 10 + 3 * Math.sin(2.5 * T + e.ph)) : "b" === e.k && (x += 3 * Math.sin(7 * T + e.ph)), ctx.save(), ctx.translate(x, y));
  const o = "b" === e.k ? 0 : l;
  if ("fish" === t)
    (ctx.scale(o || 1, 1),
      (ctx.fillStyle = "#F4A949"),
      ctx.beginPath(),
      ctx.moveTo(-5, 0),
      ctx.lineTo(-10, -4 + c),
      ctx.lineTo(-10, 4 + c),
      ctx.fill(),
      (ctx.fillStyle = "#FFC861"),
      ell(0, 0, 7, 4.6),
      (ctx.fillStyle = "#FFE3A6"),
      ell(1, 1.6, 5, 2.2),
      (ctx.fillStyle = "#F4A949"),
      ell(-1, -4, 3, 1.4, -0.2),
      (ctx.fillStyle = TDC.ink),
      circ(3.6, -0.8, 1.2));
  else if ("puff" === t) {
    const t = e.inflated && e.infl > 0 ? 13 : e.inflated ? 11 : 9;
    if (e.inflated) {
      ctx.fillStyle = "#E07C9C";
      for (let l = 0; l < 10; l++) {
        const e = (l * Math.PI) / 5 + 0.3;
        (ctx.beginPath(), ctx.moveTo(Math.cos(e - 0.15) * t, Math.sin(e - 0.15) * t), ctx.lineTo(Math.cos(e) * (t + 4), Math.sin(e) * (t + 4)), ctx.lineTo(Math.cos(e + 0.15) * t, Math.sin(e + 0.15) * t), ctx.fill());
      }
    }
    (ctx.scale(o || 1, 1),
      (ctx.fillStyle = "#F7A1B8"),
      circ(0, 0, t),
      (ctx.fillStyle = "#FBD3DE"),
      ell(1, 0.45 * t, 0.7 * t, 0.4 * t),
      (ctx.fillStyle = "#E88AA6"),
      ell(-t + 1, 0, 3, 5 + c),
      ell(1, -t + 1, 3.5, 2),
      (ctx.fillStyle = "#fff"),
      circ(0.35 * t, -0.25 * t, 3),
      (ctx.fillStyle = TDC.ink),
      circ(0.42 * t, -0.25 * t, 1.7),
      (ctx.fillStyle = "#E86E9C"),
      ell(0.75 * t, 0.25 * t, 1.8, 1.2));
  } else if ("jelly" === t) {
    ((ctx.strokeStyle = "#C7A5EE"), (ctx.lineWidth = 1.6), (ctx.lineCap = "round"));
    for (let t = -3; t <= 3; t += 2) {
      (ctx.beginPath(), ctx.moveTo(1.8 * t, 2));
      for (let l = 1; l <= 4; l++) ctx.lineTo(1.8 * t + 1.6 * Math.sin(4 * T + l + t + e.ph), 2 + 3 * l);
      ctx.stroke();
    }
    ((ctx.fillStyle = "rgba(217,189,245,.92)"),
      ctx.beginPath(),
      ctx.ellipse(0, 2, 9 + 0.8 * c, 9, 0, Math.PI, 2 * Math.PI),
      ctx.fill(),
      (ctx.fillStyle = "#C9A6EE"),
      ell(0, 2, 9 + 0.8 * c, 2),
      (ctx.fillStyle = "rgba(255,255,255,.55)"),
      ell(-3, -3, 3, 2),
      (ctx.fillStyle = TDC.ink),
      circ(-2.4, -1, 1),
      circ(2.4, -1, 1));
  } else {
    const l = "boss" === t ? 1.9 : 1,
      i = "boss" === t ? "#6B4FB3" : "#8E6CCB",
      a = "boss" === t ? "#A58BE8" : "#B49BE6";
    (ctx.scale(l * (o || 1), l),
      (ctx.strokeStyle = i),
      (ctx.lineWidth = 1.6),
      ctx.beginPath(),
      ctx.moveTo(-8, 0),
      ctx.quadraticCurveTo(-16, 2 + 2 * c, -22, -1),
      ctx.stroke(),
      (ctx.fillStyle = i),
      ctx.beginPath(),
      ctx.moveTo(10, 0),
      ctx.quadraticCurveTo(2, -6, -2, -13 - 3 * c),
      ctx.quadraticCurveTo(-6, -4, -10, 0),
      ctx.quadraticCurveTo(-6, 4, -2, 13 + 3 * c),
      ctx.quadraticCurveTo(2, 6, 10, 0),
      ctx.fill(),
      (ctx.fillStyle = a),
      ell(1, 0, 7, 4),
      (ctx.fillStyle = "#fff"),
      circ(6, -2.2, 1.6),
      circ(6, 2.2, 1.6),
      (ctx.fillStyle = TDC.ink),
      circ(6.4, -2.2, 0.9),
      circ(6.4, 2.2, 0.9));
    "boss" === t &&
      ((ctx.fillStyle = "#7FE0F5"), circ(-3, -6, 1.3), circ(-3, 6, 1.3), circ(-6, 0, 1.4), (ctx.fillStyle = TDC.gold), ctx.beginPath(), ctx.moveTo(-1, -3), ctx.lineTo(1, -5), ctx.lineTo(3, -3), ctx.lineTo(3, 3), ctx.lineTo(1, 5), ctx.lineTo(-1, 3), ctx.fill());
  }
  ctx.restore();
  const r = TD_EN[t].r * ("puff" === t && e.inflated ? 1.35 : 1);
  (e.slow > 0 && ((ctx.fillStyle = "rgba(200,240,255,.32)"), circ(x, y, r + 4), (ctx.fillStyle = "rgba(255,255,255,.6)"), circ(x - 0.5 * r, y - 0.6 * r, 1.8)),
    e.hit > 0 && ((ctx.fillStyle = `rgba(255,255,255,${3 * e.hit})`), circ(x, y, r)));
  if (e.hp < e.max) {
    const t = "boss" === e.t ? 40 : 16,
      l = y - r - ("jelly" === e.t ? 6 : 7);
    ((ctx.fillStyle = "rgba(30,30,80,.45)"), rr(x - t / 2, l, t, 3.2, 1.6), ctx.fill(), (ctx.fillStyle = e.hp / e.max > 0.35 ? "#8EE6A8" : "#FF8FA8"), rr(x - t / 2, l, (t * Math.max(0, e.hp)) / e.max, 3.2, 1.6), ctx.fill());
  }
}
function tdAlgae(x, y, s, a) {
  for (let t = 0; t < 7; t++) {
    const l = x + (t - 3) * 6 * s,
      e = (18 + 10 * ((0.37 * t) % 1)) * s,
      c = Math.sin(1.6 * T + t) * 3;
    ((ctx.fillStyle = t % 2 ? `rgba(108,203,126,${a})` : `rgba(71,168,102,${a})`),
      ctx.beginPath(),
      ctx.moveTo(l - 2.6, y + 6),
      ctx.quadraticCurveTo(l - 3 + c, y + 6 - e / 2, l + c * 1.4, y + 6 - e),
      ctx.quadraticCurveTo(l + 3 + c, y + 6 - e / 2, l + 2.6, y + 6),
      ctx.fill());
  }
}
function tdDynamic() {
  const L = TD.L,
    E = tdEdges(),
    st = TD.st;
  for (const t of E) {
    if (!tdEdgeOn(t)) continue;
    if ("b" === t.k) {
      const l = Math.min(t.a[1], t.b[1]),
        e = Math.max(t.a[1], t.b[1]);
      for (let c = 0; c < 9; c++) {
        const o = (0.7 * T + c / 9) % 1,
          i = e - 6 - (e - l - 12) * o;
        ((ctx.fillStyle = `rgba(240,252,255,${0.75 * Math.sin(Math.PI * o)})`), circ(t.a[0] + 5 * Math.sin(3 * o * 6.28 + c), i, 1.6 + (c % 3)));
      }
    } else if ("+" === t.k || "-" === t.k) {
      const l = t.b[0] - t.a[0],
        e = t.b[1] - t.a[1],
        c = Math.hypot(l, e),
        o = Math.atan2(e, l) + ("-" === t.k ? Math.PI : 0),
        i = "+" === t.k ? 1 : -1,
        a = ((T * ("+" === t.k ? 46 : 22)) % 30) * i;
      for (let r = 10; r < c - 6; r += 30) {
        const s = (r + a + c) % c;
        s < 8 || s > c - 8 || tdChevron(t.a[0] + (l * s) / c, t.a[1] + (e * s) / c - 1, o, 1.2, "+" === t.k ? "rgba(235,252,255,.85)" : "rgba(214,205,255,.8)");
      }
    }
  }
  if (L.ruins) {
    const { x: t, y: l, door: e } = L.ruins,
      c = 0.5 + 0.5 * Math.sin(3 * T);
    st.ruins
      ? ((ctx.fillStyle = `rgba(127,224,245,${0.35 + 0.3 * c})`), circ(t, l - 33, 4))
      : ((ctx.fillStyle = TDC.stoneD),
        rr(e - 7, l - 16, 14, 30, 3),
        ctx.fill(),
        (ctx.fillStyle = TDC.stone),
        rr(e - 7, l - 18, 14, 28, 3),
        ctx.fill(),
        (ctx.fillStyle = TDC.stoneL),
        ctx.fillRect(e - 5, l - 16, 2, 24),
        (ctx.fillStyle = TD.en >= TD_RUIN ? `rgba(127,224,245,${0.5 + 0.5 * c})` : "rgba(160,150,210,.8)"),
        ctx.beginPath(),
        ctx.moveTo(e, l - 10),
        ctx.lineTo(e + 4, l - 4),
        ctx.lineTo(e, l + 2),
        ctx.lineTo(e - 4, l - 4),
        ctx.fill());
  }
  if (L.jam && !st.jam) {
    const { x: t, y: l } = L.jam,
      e = [
        [-9, -6, 9, TDC.rockL],
        [8, -5, 8, TDC.rock],
        [0, -13, 8, TDC.rockL],
        [-2, -3, 7, TDC.rockD],
      ];
    for (const [c, o, i, a] of e) ((ctx.fillStyle = a), ell(t + c, l + o, i, 0.8 * i));
    ((ctx.strokeStyle = TDC.rockDD), (ctx.lineWidth = 1), ctx.beginPath(), ctx.moveTo(t - 12, l - 8), ctx.lineTo(t - 7, l - 4), ctx.lineTo(t - 9, l), ctx.stroke());
    TD.en >= TD_JAM && ((ctx.fillStyle = `rgba(127,224,245,${0.5 + 0.4 * Math.sin(4 * T)})`), tdStar(t, l - 26, 4));
  }
  L.algae.forEach((t, l) => {
    st.alg[l] && (tdAlgae(t.x, t.y, 1, 0.92), tdAlgae(t.pad[0], t.pad[1] - 2, 0.8, 0.95));
  });
  tdGate(L.gate[0], L.gate[1]);
  tdBase(L.base[0], L.base[1]);
  L.mines.forEach(([t, l], e) => {
    if (st.mines[e]) {
      const e = 1 + 0.08 * Math.sin(5 * T);
      ctx.fillStyle = "#7E55C4";
      for (let c = 0; c < 8; c++) {
        const o = (c * Math.PI) / 4 + 0.2 * T;
        (ctx.beginPath(), ctx.moveTo(t + Math.cos(o - 0.3) * 6, l - 4 + Math.sin(o - 0.3) * 6), ctx.lineTo(t + Math.cos(o) * 10 * e, l - 4 + Math.sin(o) * 10 * e), ctx.lineTo(t + Math.cos(o + 0.3) * 6, l - 4 + Math.sin(o + 0.3) * 6), ctx.fill());
      }
      ((ctx.fillStyle = "#9C6BD8"), circ(t, l - 4, 6.5), (ctx.fillStyle = "#FF8FB8"), circ(t, l - 4, 2.2 * e));
    } else ((ctx.strokeStyle = "rgba(126,85,196,.5)"), (ctx.lineWidth = 1.4), ctx.setLineDash([3, 3]), ctx.beginPath(), ctx.arc(t, l, 7, 0, 6.283), ctx.stroke(), ctx.setLineDash([]));
  });
  for (const t of TD.crys) {
    const l = t.ch >= 1,
      e = 0.5 + 0.5 * Math.sin(4 * T);
    (l && ((ctx.fillStyle = `rgba(169,230,250,${0.3 + 0.25 * e})`), circ(t.x, t.y - 10, 14 + 3 * e)),
      (ctx.globalAlpha = 0.45 + 0.55 * t.ch),
      tdCrysCluster(t.x, t.y, 1.05),
      (ctx.globalAlpha = 1),
      l || ((ctx.fillStyle = "rgba(30,40,100,.45)"), rr(t.x - 9, t.y + 6, 18, 3, 1.5), ctx.fill(), (ctx.fillStyle = TDC.crys), rr(t.x - 9, t.y + 6, 18 * t.ch, 3, 1.5), ctx.fill()));
  }
  const m = TD.menu;
  if (m && ("pad" === m.kind || "tower" === m.kind)) {
    const t = m.pick >= 0 && m.opts[m.pick],
      l = "tower" === m.kind ? (t && "up" === t.id ? TD_TOWERS[m.ref.k].rng[m.ref.lv + 1] : TD_TOWERS[m.ref.k].rng[m.ref.lv]) : t && TD_TOWERS[t.id] ? TD_TOWERS[t.id].rng[0] : 0;
    l && ((ctx.fillStyle = "rgba(200,240,255,.14)"), circ(m.x, m.y - 12, l), (ctx.strokeStyle = "rgba(220,248,255,.6)"), (ctx.lineWidth = 1.2), ctx.beginPath(), ctx.arc(m.x, m.y - 12, l, 0, 6.283), ctx.stroke());
    ((ctx.strokeStyle = "rgba(255,255,255,.85)"), (ctx.lineWidth = 2), ctx.beginPath(), ctx.ellipse(m.x, m.y, 18, 8, 0, 0, 6.283), ctx.stroke());
  } else if ("build" === TD.mode && !TD.towers.length) {
    const t = 0.5 + 0.5 * Math.sin(5 * T);
    for (const l of tdPads()) ((ctx.strokeStyle = `rgba(255,255,255,${0.35 + 0.45 * t})`), (ctx.lineWidth = 1.6), ctx.beginPath(), ctx.ellipse(l.x, l.y, 17 + 2 * t, 7.5 + t, 0, 0, 6.283), ctx.stroke());
  }
  const all = [...TD.towers.map((t) => ({ y: t.y, f: () => tdTower(t) })), ...TD.enemies.map((t) => ({ y: t.y + 0.5, f: () => tdEnemy(t) })), { y: L.mouse[1] + 0.2, f: tdGuard }];
  all.sort((t, l) => t.y - l.y);
  for (const t of all) t.f();
  for (const t of TD.shots)
    "kr" === t.k
      ? (ctx.save(), ctx.translate(t.x, t.y), ctx.rotate(8 * T), (ctx.fillStyle = TDC.crysL), ctx.beginPath(), ctx.moveTo(0, -4), ctx.lineTo(2.5, 0), ctx.lineTo(0, 4), ctx.lineTo(-2.5, 0), ctx.fill(), ctx.restore())
      : "ko" === t.k
        ? ((ctx.fillStyle = "#E86E9C"), tdStar(t.x, t.y, 4.5), (ctx.fillStyle = "#FFC3DA"), circ(t.x, t.y, 1.6))
        : ((ctx.fillStyle = "rgba(205,240,255,.7)"), circ(t.x, t.y, 4), (ctx.fillStyle = "#fff"), circ(t.x - 1.3, t.y - 1.3, 1.2));
  for (const t of TD.rings) {
    const l = t.t / t.max;
    "beam" === t.k
      ? ((ctx.strokeStyle = `rgba(255,236,170,${1 - l})`), (ctx.lineWidth = 3.5 * (1 - l) + 1), ctx.beginPath(), ctx.moveTo(t.x, t.y), ctx.lineTo(t.x2, t.y2), ctx.stroke(), (ctx.fillStyle = `rgba(255,246,210,${0.8 * (1 - l)})`), circ(t.x2, t.y2, 5))
      : "spl" === t.k
        ? ((ctx.fillStyle = t.c ? `rgba(197,155,242,${0.4 * (1 - l)})` : `rgba(247,168,201,${0.35 * (1 - l)})`), circ(t.x, t.y, t.r * (0.5 + 0.5 * l)))
        : "stun" === t.k
          ? ((ctx.strokeStyle = `rgba(200,170,255,${0.8 * (1 - l)})`), (ctx.lineWidth = 3), ctx.beginPath(), ctx.arc(t.x, t.y, t.r * l, 0, 6.283), ctx.stroke())
          : ((ctx.fillStyle = `rgba(255,140,170,${0.4 * (1 - l)})`), circ(t.x, t.y, t.r * (0.6 + 0.4 * l)));
  }
  for (const t of TD.fx) ((ctx.globalAlpha = Math.max(0, t.life / t.max)), (ctx.fillStyle = t.c), circ(t.x, t.y, t.r), t.bub && ((ctx.fillStyle = "#fff"), circ(t.x - 0.4 * t.r, t.y - 0.4 * t.r, 0.35 * t.r)));
  ((ctx.globalAlpha = 1), (ctx.font = TDF(800, 10)), (ctx.textAlign = "center"));
  for (const t of TD.txt) ((ctx.globalAlpha = 1 - t.t), (ctx.fillStyle = "rgba(30,30,80,.5)"), ctx.fillText(t.s, t.x + 0.8, t.y + 0.8), (ctx.fillStyle = t.c), ctx.fillText(t.s, t.x, t.y));
  ctx.globalAlpha = 1;
}
// ---------- interfejs ----------
function tdBtn(x, y, w, h, label, fn, o) {
  o = o || {};
  const t = o.off;
  ((ctx.fillStyle = t ? "rgba(40,50,110,.45)" : o.col || "rgba(255,255,255,.92)"),
    rr(x, y + 2, w, h, h / 2.6),
    ctx.fill(),
    (ctx.fillStyle = t ? "rgba(60,70,140,.6)" : o.col2 || "#fff"),
    rr(x, y, w, h, h / 2.6),
    ctx.fill(),
    (ctx.fillStyle = t ? "rgba(255,255,255,.55)" : o.txt || "#4E3C96"),
    (ctx.font = TDF(800, o.fs || 13)),
    (ctx.textAlign = "center"),
    (ctx.textBaseline = "middle"),
    ctx.fillText(label, x + w / 2, y + h / 2 + 0.5),
    (ctx.textBaseline = "alphabetic"),
    t || TDui.push({ x, y, w, h, fn }));
}
function tdIco(k, x, y, s) {
  (ctx.save(), ctx.translate(x, y), ctx.scale(s, s));
  "heart" === k
    ? ((ctx.fillStyle = "#FF8FB0"), ctx.beginPath(), ctx.moveTo(0, 6), ctx.bezierCurveTo(-9, -1, -5, -8, 0, -3), ctx.bezierCurveTo(5, -8, 9, -1, 0, 6), ctx.fill())
    : "coin" === k
      ? ((ctx.fillStyle = "#E3A52C"), circ(0, 0.8, 6.5), (ctx.fillStyle = TDC.gold), circ(0, 0, 6.5), (ctx.fillStyle = "#FFE38A"), circ(0, 0, 3.6), (ctx.fillStyle = TDC.gold), ctx.fillRect(-0.8, -2.5, 1.6, 5))
      : "en" === k
        ? ((ctx.fillStyle = TDC.crysD), ctx.beginPath(), ctx.moveTo(0, -7), ctx.lineTo(-5, -1), ctx.lineTo(0, 7), ctx.fill(), (ctx.fillStyle = TDC.crys), ctx.beginPath(), ctx.moveTo(0, -7), ctx.lineTo(5, -1), ctx.lineTo(0, 7), ctx.fill())
        : "wave" === k && ((ctx.strokeStyle = "#9FE6F7"), (ctx.lineWidth = 2), (ctx.lineCap = "round"), [-3, 2].forEach((t) => { ctx.beginPath(); ctx.moveTo(-6, t); ctx.quadraticCurveTo(-3, t - 3, 0, t); ctx.quadraticCurveTo(3, t + 3, 6, t); ctx.stroke(); }));
  ctx.restore();
}
function tdChip(x, y, w, ico, txt) {
  ((ctx.fillStyle = "rgba(26,34,96,.55)"), rr(x, y, w, 26, 13), ctx.fill(), tdIco(ico, x + 14, y + 13, 1), (ctx.fillStyle = "#fff"), (ctx.font = TDF(800, 13)), (ctx.textAlign = "left"), ctx.fillText(txt, x + 26, y + 17.5));
}
function tdHUD() {
  (tdChip(8, 8, 62, "heart", String(TD.lives)), tdChip(74, 8, 74, "coin", String(TD.coins)), tdChip(152, 8, 54, "en", String(TD.en)));
  const t = VH - 48;
  (tdBtn(8, t, 62, 36, TD.back > 0 ? "Na pewno?" : "Mapy", () => (TD.back > 0 ? tdToSelect() : (TD.back = 2.5)), { fs: TD.back > 0 ? 11 : 13 }),
    (ctx.fillStyle = "rgba(26,34,96,.55)"),
    rr(76, t, VW - 76 - 176, 36, 14),
    ctx.fill(),
    tdIco("wave", 92, t + 18, 1),
    (ctx.fillStyle = "#fff"),
    (ctx.font = TDF(800, 13)),
    (ctx.textAlign = "left"),
    ctx.fillText(`Fala ${TD.wave}/${TD.L.waves}`, 104, t + 16),
    (ctx.font = TDF(600, 10)),
    (ctx.fillStyle = "rgba(255,255,255,.75)"),
    ctx.fillText("wave" === TD.mode ? `wrogów: ${TD.enemies.length + TD.q.length}` : "przerwa", 104, t + 29));
  (tdBtn(VW - 166, t, 44, 36, "x" + TD.speed, () => (TD.speed = 1 === TD.speed ? 2 : 1), { col: "#CFC4F2", col2: 2 === TD.speed ? "#FFE79A" : "#fff" }),
    "build" === TD.mode
      ? tdBtn(VW - 116, t - 1 + Math.sin(5 * T), 108, 37, "▶ Fala " + (TD.wave + 1), tdStartWave, { col: "#3FA58E", col2: "#5CCBAA", txt: "#fff" })
      : tdBtn(VW - 116, t, 108, 36, "Trwa fala…", null, { off: 1, fs: 12 }));
  if (TD.msg) {
    const t = Math.min(1, TD.msg.t / 0.3, (TD.msg.max - TD.msg.t) / 0.2 + 0.2);
    ((ctx.globalAlpha = Math.max(0, Math.min(1, t))), (ctx.font = TDF(800, 13)));
    const l = ctx.measureText(TD.msg.s).width + 28,
      e = Math.min(VW - 16, l);
    ((ctx.fillStyle = "rgba(26,34,96,.72)"), rr((VW - e) / 2, 42, e, 28, 14), ctx.fill(), (ctx.fillStyle = "#fff"), (ctx.textAlign = "center"), ctx.fillText(TD.msg.s, VW / 2, 60.5, VW - 30), (ctx.globalAlpha = 1));
  }
}
// Menu budowy wokół kręgu / wieży i panel z opisem nad dolnym paskiem
function tdMenuDraw(f) {
  const m = TD.menu;
  if (!m) return;
  const toS = (t, l) => [f.mx + t * f.sc, f.my + l * f.sc];
  for (let t = 0; t < m.opts.length; t++) {
    const l = m.opts[t];
    if (((l.ok = l.okf ? l.okf() : !0), l.hidden)) continue;
    const [e, c] = toS(l.x, l.y),
      o = t === m.pick;
    ((ctx.fillStyle = "rgba(26,34,96,.35)"),
      circ(e, c + 2, 19),
      (ctx.fillStyle = o ? "#FFE79A" : l.ok ? "#fff" : "#D6D0EA"),
      circ(e, c, 19),
      ctx.save(),
      ctx.translate(e, c),
      (ctx.globalAlpha = l.ok ? 1 : 0.5));
    if (TD_TOWERS[l.id]) (ctx.scale(0.62, 0.62), tdTower({ k: l.id, x: 0, y: 14, lv: 0, anim: 0, cd: 1, stun: 0 }));
    else ((ctx.fillStyle = "#4E3C96"), (ctx.font = TDF(800, 16)), (ctx.textAlign = "center"), ctx.fillText(l.ico, 0, 6));
    (ctx.restore(),
      (ctx.globalAlpha = 1),
      l.cost &&
        ((ctx.font = TDF(800, 10)),
        (ctx.textAlign = "center"),
        (ctx.fillStyle = "rgba(26,34,96,.75)"),
        rr(e - 18, c + 14, 36, 13, 6.5),
        ctx.fill(),
        (ctx.fillStyle = l.ok ? "#FFE79A" : "#FFB0C4"),
        ctx.fillText(l.cost, e, c + 24)),
      TDui.push({ x: e - 21, y: c - 21, w: 42, h: 42, fn: () => tdPick(t) }));
  }
  const t = m.pick >= 0 ? m.opts[m.pick] : null,
    l = VH - 48 - 78,
    e = VW - 16;
  ((ctx.fillStyle = "rgba(255,255,255,.95)"), rr(8, l, e, 70, 14), ctx.fill(), (ctx.textAlign = "left"));
  const c = t ? t.info : m.info;
  ((ctx.fillStyle = "#4E3C96"), (ctx.font = TDF(800, 14)), ctx.fillText(c[0], 20, l + 21), (ctx.fillStyle = "#6E5FA8"), (ctx.font = TDF(600, 11)));
  const o = tdWrap(c[1], e - (t && t.act ? 130 : 30));
  (o.slice(0, 3).forEach((t, e) => ctx.fillText(t, 20, l + 38 + 13 * e)),
    t && t.act
      ? tdBtn(VW - 120, l + 17, 104, 36, t.btn, () => tdDoPick(), { col: "#3FA58E", col2: t.ok ? "#5CCBAA" : "#B7B0D8", txt: "#fff", fs: 12 })
      : TDui.push({ x: 8, y: l, w: e, h: 70, fn: () => {} }));
}
function tdWrap(t, l) {
  const e = t.split(" "),
    c = [];
  let o = "";
  for (const t of e) {
    const e = o ? o + " " + t : t;
    ctx.measureText(e).width > l && o ? (c.push(o), (o = t)) : (o = e);
  }
  return (o && c.push(o), c);
}
// Ekran wyboru mapy
function tdLevelEmblem(i, x, y) {
  ((ctx.fillStyle = ["#7FD6E8", "#A99CE0", "#5A6FD0"][i]), circ(x, y, 30), (ctx.fillStyle = "rgba(255,255,255,.25)"), circ(x - 10, y - 10, 9));
  (ctx.save(), ctx.beginPath(), ctx.arc(x, y, 30, 0, 6.283), ctx.clip());
  0 === i
    ? (tdCoral(x - 8, y + 24, 1.6, TDC.coral1, 0.3), tdCoral(x + 12, y + 24, 1.2, TDC.coral2, 0.7), tdKelp(x + 20, y + 26, 0.9, 0.4))
    : 1 === i
      ? (tdArch(x, y + 22, 24, 22, 0), tdColumn(x - 20, y + 26, 1, 0.3), (ctx.fillStyle = "rgba(196,242,255,.4)"), rr(x + 15, y - 30, 12, 60, 6), ctx.fill())
      : ((ctx.fillStyle = "rgba(20,30,90,.35)"), ctx.fillRect(x - 30, y - 30, 60, 60), tdEnemy({ t: "boss", x, y: y + 4, off: 0, dx: 1, ph: 0, k: "", hp: 1, max: 1, slow: 0, hit: 0 }));
  ctx.restore();
}
function tdDrawSelect() {
  const t = Math.min(VW - 24, 330);
  ((ctx.textAlign = "center"), (ctx.font = TDF(900, 24)), (ctx.fillStyle = "rgba(26,34,96,.5)"), ctx.fillText("Podwodna twierdza", VW / 2 + 1.5, 62), (ctx.fillStyle = "#fff"), ctx.fillText("Podwodna twierdza", VW / 2, 60), (ctx.font = TDF(600, 12)), (ctx.fillStyle = "rgba(255,255,255,.9)"), ctx.fillText("Fasolka strzeże kryształu. Wybierz mapę:", VW / 2, 82));
  const l = 118,
    e = 14,
    c = Math.max(96, (VH - (3 * l + 2 * e)) / 2 + 24);
  TD_LEVELS.forEach((o, i) => {
    const a = (VW - t) / 2,
      r = c + i * (l + e),
      s = i < TDS.unl;
    ((ctx.globalAlpha = s ? 1 : 0.6), (ctx.fillStyle = "rgba(26,34,96,.3)"), rr(a, r + 3, t, l, 18), ctx.fill(), (ctx.fillStyle = "rgba(255,255,255,.94)"), rr(a, r, t, l, 18), ctx.fill(), tdLevelEmblem(i, a + 44, r + 46), (ctx.textAlign = "left"));
    const x = a + 86;
    ((ctx.fillStyle = "#4E3C96"), (ctx.font = TDF(900, 16)), ctx.fillText(o.name, x, r + 26), (ctx.fillStyle = "#8475BE"), (ctx.font = TDF(600, 11)), ctx.fillText(o.sub, x, r + 42), (ctx.fillStyle = "#F7C844"));
    for (let t = 0; t < 3; t++) ((ctx.fillStyle = t < o.diff ? "#F7B84A" : "#E2DCF2"), tdStar(x + 6 + 14 * t, r + 56, 6));
    ((ctx.fillStyle = "#6E5FA8"), (ctx.font = TDF(700, 11)), ctx.fillText(`Fale: ${o.waves} · rekord: ${TDS.best[i] || 0}/${o.waves}`, x + 46, r + 60));
    const n = TD_HATS.filter((t) => t.lv === i);
    let h = `Nagroda: do ${o.waves * o.perWave + o.winBonus} sera`;
    ((ctx.font = TDF(600, 10.5)), (ctx.fillStyle = "#8475BE"), ctx.fillText(h, x, r + 78));
    n.length &&
      ((ctx.fillStyle = "#9A6BE0"),
      ctx.fillText(
        n.map((t) => (HS.disc[t.id] ? "✓ " : "") + (HD[t.id] ? HD[t.id].n : t.id) + ("perf" === t.k ? " (bez strat)" : "")).join(" · "),
        x,
        r + 93,
        t - 96,
      ));
    (TDS.won[i] && ((ctx.fillStyle = "#3FA58E"), (ctx.font = TDF(800, 11)), ctx.fillText(TDS.perf[i] ? "✓ wygrana ★ bez strat" : "✓ wygrana", x, r + 108)),
      s || ((ctx.fillStyle = "#6E5FA8"), (ctx.font = TDF(700, 11)), ctx.fillText("🔒 Wygraj poprzednią mapę", x, r + 108)),
      (ctx.globalAlpha = 1),
      s && TDui.push({ x: a, y: r, w: t, h: l, fn: () => (tdStart(i), tdSfx("build")) }));
  });
}
function tdDrawEnd() {
  const R = TD.res;
  if (!R) return;
  const t = Math.min(1, R.t / 0.6);
  ((ctx.fillStyle = `rgba(20,28,80,${0.4 * t})`), ctx.fillRect(0, 0, VW, VH));
  if (R.t < 0.6) return;
  const l = Math.min(VW - 32, 300),
    e = 236,
    c = (VW - l) / 2,
    o = Math.max(80, (VH - e) / 2 - 20);
  ((ctx.fillStyle = "rgba(26,34,96,.3)"), rr(c, o + 4, l, e, 20), ctx.fill(), (ctx.fillStyle = "rgba(255,255,255,.96)"), rr(c, o, l, e, 20), ctx.fill(), (ctx.textAlign = "center"), (ctx.fillStyle = R.win ? "#3FA58E" : "#C4588A"), (ctx.font = TDF(900, 20)), ctx.fillText(R.win ? "Kryształ obroniony!" : "Kryształ pękł…", VW / 2, o + 36), (ctx.fillStyle = "#6E5FA8"), (ctx.font = TDF(700, 13)), ctx.fillText(`${TD.L.name} · fale: ${R.cleared}/${TD.L.waves}`, VW / 2, o + 60));
  (drawCheese(VW / 2 - 30, o + 86, 1.2), (ctx.fillStyle = "#4E3C96"), (ctx.font = TDF(900, 18)), (ctx.textAlign = "left"), ctx.fillText("+" + R.ch, VW / 2 - 14, o + 93), (ctx.textAlign = "center"), (ctx.font = TDF(600, 11)), (ctx.fillStyle = "#8475BE"), ctx.fillText("sera do plecaka – wydasz je w sklepie", VW / 2, o + 114));
  let i = o + 136;
  (R.perf && ((ctx.fillStyle = "#E3A52C"), (ctx.font = TDF(800, 12)), ctx.fillText("★ Bez utraty życia!", VW / 2, i), (i += 18)),
    R.hats.length && ((ctx.fillStyle = "#9A6BE0"), (ctx.font = TDF(800, 12)), ctx.fillText("Nowa czapka: " + R.hats.map((t) => HD[t.id].n).join(", "), VW / 2, i, l - 20)));
  if (!R.win) {
    const t = [
      "Rada: koralowa wieża świetnie radzi sobie z ławicami.",
      "Rada: otwórz ruiny – wrogowie popłyną pod prąd.",
      "Rada: bąbelkowa wieża przy kolumnie bąbelków hamuje wrogów.",
    ][TD.lv];
    ((ctx.fillStyle = "#6E5FA8"), (ctx.font = TDF(700, 11)), ctx.fillText(t, VW / 2, i + 4, l - 20));
  }
  const a = o + e - 52,
    r = TD.lv + 1 < TD_LEVELS.length && R.win,
    s = r ? 3 : 2,
    n = (l - 24 - 8 * (s - 1)) / s;
  let h = c + 12;
  (tdBtn(h, a, n, 38, "Jeszcze raz", () => tdStart(TD.lv), { col: "#8F73D6", col2: "#A58BE8", txt: "#fff", fs: 12 }),
    (h += n + 8),
    tdBtn(h, a, n, 38, "Mapy", tdToSelect, { col: "#CFC4F2", fs: 12 }),
    (h += n + 8),
    r && tdBtn(h, a, n, 38, "Dalej ▶", () => tdStart(TD.lv + 1), { col: "#3FA58E", col2: "#5CCBAA", txt: "#fff", fs: 12 }));
}
function tdToSelect() {
  ((TD = { mode: "select" }), (TDcacheKey = ""));
}
function drawTD() {
  TDui = [];
  const f = tdTf();
  (tdBG(), ctx.save(), ctx.translate(f.mx, f.my), ctx.scale(f.sc, f.sc), tdAmbDraw(), ctx.restore());
  if (!TD.L) return void tdDrawSelect();
  (tdStatic(), ctx.save(), ctx.translate(f.mx, f.my), ctx.scale(f.sc, f.sc), tdDynamic(), ctx.restore(), tdHUD(), tdMenuDraw(f), ("win" !== TD.mode && "lose" !== TD.mode) || tdDrawEnd());
}
