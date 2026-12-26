// 28zd_niebo_ziemia_rys.js — Little Bean Defense: rysunki wież ziemi (24m): roz, moz, muc, kre, a na mapie kłębki Różanej, bomba, zarodniki, trucizna i wyskakujący kret.
// Szkice przyjęte 25.12.2026: docs/narzedzia/lbd_szkice_zywiolow.js i lbd_szkice_wiez.js. Pędzle WZ i wspólne części wież – 28zc.
function zieKlebek(x, y, s) {
  ctx.fillStyle = "#8A3F5C";
  ctx.beginPath();
  for (let i = 0; i < 18; i++) {
    const a = i * 0.349,
      r = (i % 2 ? 2.8 : 5.2) * s;
    ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a));
  }
  ctx.fill();
  ogC(x, y, 2.9 * s, "#C4567F");
  ogC(x - 0.8 * s, y - 0.9 * s, 1.2 * s, "#EE93B2");
}
function zieBomba(x, y, r) {
  ogC(x, y, r, "#4A4470");
  ogC(x - 0.2 * r, y - 0.2 * r, 0.72 * r, "#6D66A0");
  ogC(x - 0.4 * r, y - 0.45 * r, 0.24 * r, "#C9C6EA");
}
function zieZarodnik(x, y, r) {
  ogC(x, y, r, "rgba(150,200,60,.75)");
  ogC(x - r * 0.3, y - r * 0.3, r * 0.5, "#E3F59A");
}
// Kret bez kopca (wieża i wyskok na drodze)
// t – czas (rusza noskiem i mruga), gl – w którą stronę patrzy
function zieKret(t = 0, gl = 0) {
  const { R, C, E, P, D, L, W } = WZ,
    n = 0.35 * Math.sin(11 * t) * (Math.sin(1.3 * t) > 0 ? 1 : 0),
    g = 0.7 * gl;
  const k = "M-8 -11.6C-9.4 -24 -6 -34 0 -34C6 -34 9.4 -24 8 -11.6C4 -9.6 -4 -9.6 -8 -11.6";
  D("#36404F", k);
  W(k, () => {
    E(-2.4, -22, 8, 14, "#56657B");
    E(-4, -27, 4, 6.6, "#8194AD");
  });
  E(g, -21.6, 5.2, 3.9, "#F3B9A0");
  E(g - 0.7, -22.4, 3.8, 2.6, "#FFDCCB");
  E(1.3 * g + n, -24.4 + 0.5 * n, 2.4, 1.8, "#E8567A");
  C(1.3 * g - 0.7 + n, -25 + 0.5 * n, 0.7, "#FFC0D0");
  R(g - 1.4, -20.2, 2.6, 2.2, 0.5, "#FFFFFF");
  for (const s of [-1, 1]) {
    E(s * 8.6, -13.4, 4, 2.9, "#D98A74");
    E(s * 8.6 - 0.4, -14, 3.2, 2, "#FFC4AE");
    for (const q of [-2, 0, 2]) L("#FFF1E6", 1, `M${s * 8.6 + q} -11.6L${s * 8.6 + q} -10`);
  }
  D("#E09A1E", "M-8.4 -30C-8.4 -40.6 8.4 -40.6 8.4 -30Z");
  D("#FFC93C", "M-8.4 -30C-8.4 -40.6 3 -39.6 3.4 -30Z");
  L("#FFE9A8", 1.3, "M-5.4 -33C-4.6 -35.6 -3 -36.6 -1.4 -37");
  R(-9.8, -31.4, 19.6, 2.6, 1.2, "#F0B02A");
  C(0.6, -33.6, 3, "#6D7788");
  C(0.4, -33.8, 2.2, "#FFF6C9");
  P("rgba(255,246,190,.55)", [2, -35.6], [22, -42], [22, -28], [2, -31.8]);
  const ok = t && t % 3.4 < 0.13 ? 0.25 : 1; // mrugnięcie
  E(-3.4 + g, -27.4, 1, ok, "#1F2630");
  E(3.6 + g, -27.4, 1, ok, "#1F2630");
}
// ---------- Różana: donica z kolczastym krzewem ----------
SKY_TW.roz = wzFilar(
  "miod",
  (lv, t, an, w) => {
    const { C, L } = WZ,
      sk = rCios(ruch(w), -0.13, 0.2, 0.08, 0.6, 1), // krzak kuli się i rozwija z sypnięciem
      lis = (x, y, a, s) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(a);
        ogE(0, 0, 3.6 * s, 1.9 * s, "#3F9A5C");
        ogE(-0.5 * s, -0.5 * s, 2.5 * s, 0.9 * s, "#74C685");
        ctx.restore();
      },
      kw = (x, y, s) => {
        for (let i = 0; i < 5; i++) C(x + 2.1 * s * Math.cos(i * 1.257 - 0.5), y + 1.9 * s * Math.sin(i * 1.257 - 0.5), 1.9 * s, "#D93F74");
        C(x - 0.4 * s, y - 0.4 * s, 2.2 * s, "#F2719B");
        C(x - 0.6 * s, y - 0.7 * s, 1.1 * s, "#FFB3CB");
      },
      top = wzDol("roz", lv, (x, y, s) => zieKlebek(x, y - 3 * s, 0.75 * s)),
      k = WZ_G[lv];
    ctx.save();
    ctx.translate(0, top);
    ctx.scale(k * (1 + 0.7 * sk), k * (1 + sk));
    ctx.rotate(0.03 * Math.sin(1.4 * t) + (sk < 0 && !CALM ? 0.25 * sk * Math.sin(26 * t) : 0));
    L("#2F7F4B", 1.7, "M0 -2Q-7 -4 -9 -9M0 -2Q7 -4 9 -10M0 -2Q-3 -4 0 -16M0 -2Q-6 -4 -5 -14M0 -2Q8 -4 6 -5");
    for (const q of [
      [-6, -5, 0.6, 1.1],
      [6, -4, -0.5, 1.1],
      [-4, -9, 1, 1.1],
      [4, -9, -1, 1.2],
      [0, -7, 0, 1.3],
      [-10, -7, 0.3, 0.8],
      [10, -7, -0.4, 0.8],
      [-2, -13, 1.3, 0.9],
      [3, -14, -0.9, 0.9],
      [0, -3.4, 0, 1.3],
    ])
      lis(...q);
    (kw(-8, -10, 1.05), kw(8, -11, 1), kw(0, -16.5, 1.25), kw(-1, -7.5, 0.85));
    if (lv >= 2) (kw(5, -6.6, 0.8), kw(-5.4, -14.6, 0.85));
    ctx.restore();
    // złoty brzeg wazy
    ogR(-7.2, top - 3.1, 14.4, 1.9, 0.9, "#FFE48A");
  },
  (x, y) => zieKlebek(x, y, 0.7),
);
// ---------- Moździerz: gruba lufa obraca się do celu; przysiada, odskakuje i powoli wraca, a w wylocie pojawia się nowa bomba ----------
const mozKat = (a) => 0.55 * Math.cos(a) + (Math.cos(a) < 0 ? -0.06 : 0);
// wylot lufy na mapie
const mozWylot = (w, a) => {
  const lv = Math.min(3, w.lv),
    k = WZ_G[lv],
    r = mozKat(a);
  return rchPktS(w, -1 + 14 * k * Math.sin(r), -6 - WZ_PH[lv] - 4.5 * k - 14 * k * Math.cos(r));
};
SKY_TW.moz = wzFilar(
  "limonka",
  (lv, t, an, w) => {
    const P = SKY_TWC,
      m = ruch(w),
      top = wzDol("moz", lv, (x) => zieBomba(x * 0.26, 0.2, 2.3)) /* bomby między kołami */,
      k = WZ_G[lv],
      pol = (c, d) => WZ.D(c, d);
    ctx.save();
    ctx.translate(-1, top - 4.5 * k);
    ctx.scale(k, k);
    ctx.rotate(mozKat(m.kat) + 0.015 * Math.sin(1.6 * t) - 0.12 * m.b * rTrwa(m, 0.03, 0.6) * (1 - rTrwa(m, 0.03, 0.6)));
    // zamach: lufa przysiada, strzał: odskakuje w dół i wraca
    const sq = rCios(m, 0.1, -0.1, 0.05, 0.3);
    ctx.translate(0, rCios(m, 1.6, 6, 0.05, 0.75));
    ctx.scale(1 + sq, 1 - sq);
    const bm = rNowy(m, 0.5, 0.8); // następna bomba wysuwa się z lufy
    if (bm > 0) zieBomba(0, -13 + 9 * (1 - Math.min(1, bm)), 4.1);
    pol(P.s, "M-5 3L-6.6 -11L6.6 -11L5 3Q0 8 -5 3");
    pol(P.sL, "M-5 3L-6.6 -11L-3 -11L-2.3 5Z");
    pol(P.sD, "M5 3L6.6 -11L3 -11L2.3 5Z");
    for (const [y, r] of [
      [-11, 7.6],
      [-2, 6.2],
    ])
      (ogR(-r, y - 1.4, 2 * r, 2.8, 1.2, "#F4C74F"), ogR(r * 0.4, y - 1.4, r * 0.6, 2.8, 1.2, "#D9A531"));
    if (m.od < 0.1) bjGwiazda(0, -17, 11 * (1 - 4 * m.od), "#FFD65C");
    rchDym(0, -15, rTrwa(m, 0, 0.7), 1.5);
    ctx.restore();
    ogC(-0.6, top - 3.8 * k, 2.6 * k, "#D9A531");
    ogC(-1, top - 4.2 * k, 1.5 * k, "#FFE48A");
  },
  (x, y) => zieBomba(x, y, 2.6),
);
// ---------- Muchomor ----------
SKY_TW.muc = wzWieza(
  (lv, t, an) => {
    const { R, C, E, D, W } = WZ,
      { g: G, gD: GD } = OG;
    E(0, -0.8, 12, 4, "#3F7F45");
    E(-1, -1.8, 10.8, 3.2, "#7CC46A");
    D("#D9C39C", "M-5 -2C-3.6 -9 -4.6 -15 -4 -20L4.4 -20C4.6 -14 4 -8 6 -2C3 0.4 -2.4 0.4 -5 -2");
    D("#FFF3DA", "M-5 -2C-3.6 -9 -4.6 -15 -4 -20L1.4 -20C1.4 -14 0.8 -7 1.6 -0.3C-1 0 -3.6 -0.6 -5 -2");
    D("#E3CDA6", "M-6.4 -14.6C-3 -12 3.4 -12 6.8 -14.6L5 -18L-4.6 -18Z");
    D("#FFFBEF", "M-6.4 -14.6C-4 -12.8 -1.4 -12.6 0.6 -12.6L0.6 -18L-4.6 -18Z");
    if (lv >= 1) (R(-5.4, -9.4, 10.8, 2, 0.9, G), R(1.4, -9.4, 4, 2, 0.9, GD));
    // kapelusz przysiada, gdy wypuszcza zarodniki
    ctx.save();
    ctx.translate(0, -18);
    ctx.scale(1 + 0.1 * an, 1 - 0.14 * an);
    ctx.translate(0, 18);
    E(0, -20.4, 14.6, 4, "#B98F6A");
    E(0, -20.2, 11, 2.6, "#F3DDB8");
    const k = "M-16 -21C-17 -34 -8 -41 0 -41C8 -41 17 -34 16 -21C9 -17.6 -9 -17.6 -16 -21";
    D("#B52E2C", k);
    W(k, () => {
      E(-3, -29, 15.4, 14, "#E2483D");
      E(-6, -33, 9.6, 8, "#F77F66");
      for (const [x, y, a, b] of [
        [-9, -27, 2.9, 2.6],
        [0, -34, 3.3, 2.6],
        [1.6, -24, 3, 2.3],
        [10, -30, 2.2, 2.6],
        [-6.6, -36.4, 1.6, 1.2],
        [11, -22.6, 1.7, 1.5],
        [-13.6, -22, 1.4, 1.4],
      ])
        (E(x + 0.3, y + 0.3, a, b, "#E9C9B4"), E(x, y, a, b, "#FFF6E4"));
    });
    ctx.restore();
    if (lv >= 2) {
      D("#D9C39C", "M-13.4 1C-12.8 -1.6 -13 -3 -13 -4.4L-10.4 -4.4C-10.4 -3 -10.4 -1.6 -9.6 1Z");
      D("#E2483D", "M-16 -4.4C-15.8 -9.4 -7.6 -9.4 -7.4 -4.4C-10 -3.2 -13.4 -3.2 -16 -4.4");
      C(-12.8, -6.4, 0.8, "#FFF6E4");
    }
    D("#D9C39C", "M8.6 0C9.2 -3 9 -5 9 -7L12 -7C12 -5 12 -3 12.8 0Z");
    D("#E2483D", "M5.4 -7C5.6 -12.6 15.2 -12.6 15.6 -7C12.6 -5.6 8.4 -5.6 5.4 -7");
    C(9, -9, 0.9, "#FFF6E4");
    C(12.4, -8.4, 0.7, "#FFF6E4");
    for (const [x, y, r] of [
      [-20, -24, 3.6],
      [-24, -31, 2.4],
      [-18, -33.5, 1.9],
      [21, -27, 3.2],
      [24.6, -34, 2.2],
      [19.6, -36.4, 1.5],
    ])
      zieZarodnik(x, y + 1.4 * Math.sin(1.3 * t + x), r);
  },
  -24,
  (x, y) => zieZarodnik(x, y, 2.6),
);
// ---------- Kret w kopcu, z kaskiem i latarką ----------
SKY_TW.kre = wzWieza(
  (lv, t, an, w) => {
    const { C, E, P, D, W } = WZ,
      { g: G } = OG,
      m = ruch(w);
    D("#6B4430", "M-16 1C-14 -8 -8 -13 0 -13C8 -13 14 -8 16 1C8 4 -8 4 -16 1");
    D("#96633F", "M-16 1C-14 -8 -8 -13 0 -13C3 -13 5 -12.4 5.6 -12C4 -6 5 0 6 3C-3 3.6 -11 3 -16 1");
    D("#BE8757", "M-14.4 -3C-12 -9 -7 -12.6 -1.6 -13C-6 -9.4 -8.6 -5 -9.6 -0.4Z");
    for (const [x, y, r] of [
      [-6, -2, 1.4],
      [1, 0, 1.1],
      [9.6, -3.4, 1.4],
      [-11, 0, 1],
    ])
      C(x, y, r, "#5A3826");
    E(0, -12.4, 9.6, 3, "#4A2E20");
    if (lv >= 1)
      for (const [x, y] of [
        [-4.4, 1.2],
        [4, 0.6],
        [11.4, -1.4],
      ])
        C(x, y, 1.5, G);
    if (lv >= 2) {
      D("#96633F", "M12 3C13 -3.4 16 -5.4 18.4 -5.4C21 -5.4 23.4 -3 24 3Z");
      D("#BE8757", "M13 1C14 -3 16.4 -5 18 -5.2C16.4 -3 16 -1 15.8 2Z");
      P("#6FC3F5", [17.4, -4.6], [19, -8.4], [20.8, -4.6]);
      P("#E2F6FF", [17.4, -4.6], [19, -8.4], [18.8, -4.6]);
    }
    // przed atakiem nurkuje w kopiec, pod ziemią biegnie do stworów, a potem wygląda i wraca
    const wr = m.od < 0.62 ? 0 : m.od < 0.95 ? 0.45 * rE((m.od - 0.62) / 0.2) : 0.45 + 0.55 * rNowy(m, 0.95, 1.2),
      nur = m.od < 0.62 ? Math.max(rE(m.zS), rE(m.od / 0.08)) : 1 - wr,
      z = rE(m.z),
      dol = 28.6 * Math.max(nur, z * z) - 3 * Math.sin(Math.PI * Math.min(1, 2 * m.z)) + 0.5 * Math.sin(2.2 * t),
      gl = Math.sin(0.9 * t) + 0.5 * Math.sin(2.3 * t); // rozgląda się na boki
    W("M-40 -70L40 -70L40 -13L9.4 -13C8 -8.6 -8 -8.6 -9.4 -13L-40 -13Z", () => {
      ctx.translate(0.9 * gl, dol);
      ctx.rotate(0.035 * gl);
      zieKret(t, gl);
    });
    // ziemia sypie się z kopca
    const sy = m.z > 0.45 ? (m.z - 0.45) / 0.55 : m.od < 0.4 ? 0.5 + 1.25 * m.od : 0;
    if (sy > 0 && sy < 1 && !m.stoi)
      for (let i = 0; i < 9; i++) {
        const b = -0.35 - i * 0.305,
          v = 0.75 + 0.35 * Math.sin(5 * i),
          q = Math.min(1, sy * 1.1);
        ogC(34 * v * q * Math.cos(b), -13 + 74 * v * q * Math.sin(b) + 72 * q * q, 3.2 * (1 - 0.6 * q), i % 2 ? "#6B4430" : "#BE8757");
      }
  },
  -20,
  (x, y) => (ogC(x, y, 2.5, OG.gD), ogC(x - 0.4, y - 0.5, 1.9, "#FFE48A")),
);

// ---------- na mapie ----------
function klebRys() {
  for (const q of TD.klebki || []) {
    if (q.lot > 0) continue; // leci z wieży (klebLot)
    ogE(q.x, q.y + 4, 6, 2.4, "rgba(30,26,90,.2)");
    zieKlebek(q.x, q.y, q.n > 1 ? 1.2 : 1);
  }
}
// Kłębki w locie, nad wieżami
function klebLot() {
  for (const q of TD.klebki || []) {
    if (!(q.lot > 0)) continue;
    const p = 1 - q.lot / 0.35,
      y0 = q.w.y - 42 * tdTopK();
    bjO(q.w.x + (q.x - q.w.x) * p, y0 + (q.y - y0) * p - 26 * Math.sin(Math.PI * p), CALM ? 0 : 9 * p, 0.6 + 0.4 * p, () => zieKlebek(0, 0, 1));
  }
}
function truStwor(x, y, r, ph) {
  for (let i = 0; i < 3; i++) {
    const p = CALM ? 0.4 : (0.7 * T + ph + i / 3) % 1;
    ctx.globalAlpha = 1 - p;
    zieZarodnik(x + r * (0.7 * i - 0.7), y - r * (0.2 + 1.1 * p), 2.4 - p);
  }
  ctx.globalAlpha = 1;
}
TD_LOT_RYS.bom = (s) => {
  if (s.t < 0) return;
  const p = Math.min(1, s.t / MOZ_LOT);
  // cień idzie po ziemi, a nie po lufie
  if (p > 0.25) ogE(0, 4 + (s.src.y - s.y0) * (1 - p), 5 + 3 * p, 2.4, `rgba(30,26,90,${0.22 * Math.min(1, 4 * p - 1)})`);
  zieBomba(0, -95 * 4 * p * (1 - p), 6);
};
Object.assign(SKY_RING, {
  // ukłucie kłębka
  kolc(g, p) {
    ctx.globalAlpha = 1 - p;
    for (let i = 0; i < 8; i++) {
      const a = i * 0.785,
        r = g.r * popOut(p);
      skyEnPoly(i % 2 ? "#C4567F" : "#8A3F5C", [
        g.x + (r + 5) * Math.cos(a),
        g.y + (r + 5) * Math.sin(a),
        g.x + r * Math.cos(a + 0.16),
        g.y + r * Math.sin(a + 0.16),
        g.x + r * Math.cos(a - 0.16),
        g.y + r * Math.sin(a - 0.16),
      ]);
    }
    ctx.globalAlpha = 1;
  },
  // wybuch bomby: krąg, kłęby kurzu i grudki ziemi
  bum(g, p) {
    const a = 1 - p,
      r = g.r * (0.5 + 0.5 * popOut(p));
    ogC(g.x, g.y, r, `rgba(226,186,130,${0.5 * a})`);
    ogC(g.x, g.y, r * 0.55, `rgba(255,240,205,${0.75 * a})`);
    for (let i = 0; i < 9; i++) {
      const b = i * 0.698 + 0.2;
      ogC(g.x + r * 0.85 * Math.cos(b), g.y + r * 0.7 * Math.sin(b), 7 * a + 1.5, `rgba(255,250,238,${0.85 * a})`);
      if (!CALM) ogC(g.x + r * 0.7 * Math.cos(b + 0.4), g.y + r * 0.5 * Math.sin(b + 0.4) - 30 * p * (1 - p) * 2, 2.6, `rgba(138,96,64,${a})`);
    }
  },
  // chmurka zarodników leci z wieży i zostaje przy stworze
  zaro(g, p) {
    const q = Math.min(1, p / 0.4),
      x = g.x0 + (g.x - g.x0) * q,
      y = g.y0 + (g.y - g.y0) * q - 16 * Math.sin(Math.PI * q),
      r = 6 + (g.r - 6) * Math.max(0, (p - 0.4) / 0.6);
    ctx.globalAlpha = 1 - Math.max(0, (p - 0.5) / 0.5);
    for (let i = 0; i < 6; i++) zieZarodnik(x + r * 0.6 * Math.cos(i * 1.05), y + r * 0.5 * Math.sin(i * 1.05), 2.2 + r * 0.16);
    ctx.globalAlpha = 1;
  },
  // kret wyskakuje z kopca
  kret(g, p) {
    const w = CALM ? 1 : Math.sin(Math.PI * Math.min(1, p * 1.15)),
      a = Math.min(1, (1 - p) * 4),
      k = tdTopK() * 0.95;
    ogL(`rgba(160,112,74,${0.8 * (1 - p)})`, 3, () => ctx.ellipse(g.x, g.y, g.r * popOut(p), g.r * 0.75 * popOut(p), 0, 0, 6.283));
    ctx.globalAlpha = a;
    for (let i = 0; i < 8; i++) {
      const b = i * 0.785,
        q = popOut(Math.min(1, p * 1.6));
      ogC(g.x + g.r * 0.8 * q * Math.cos(b), g.y + g.r * 0.45 * q * Math.sin(b) - 26 * q * (1 - q) * 2, 3.2 - 1.6 * q, i % 2 ? "#6B4430" : "#BE8757");
    }
    ctx.save();
    ctx.translate(g.x, g.y + 4);
    ctx.scale(k, k);
    WZ.D("#96633F", "M-15 2C-13 -5 -8 -8 0 -8C8 -8 13 -5 15 2C8 5 -8 5 -15 2");
    WZ.E(0, -6.6, 9.6, 3, "#4A2E20");
    WZ.W("M-40 -80L40 -80L40 -7L9.4 -7C8 -2.8 -8 -2.8 -9.4 -7L-40 -7Z", () => {
      ctx.translate(0, 5.6 + 27 * (1 - w));
      zieKret();
    });
    ctx.restore();
    ctx.globalAlpha = 1;
  },
});
