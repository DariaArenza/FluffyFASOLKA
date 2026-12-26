// 28ze_niebo_lod_rys.js — Little Bean Defense: rysunki nowych wież lodu (24n): kul, gal, blw, a na mapie zamieć, plamy lodów, śnieżki, oblepiony stwór i bryła.
// Szkice przyjęte 25.12.2026: docs/narzedzia/lbd_szkice_zywiolow.js. Pędzle WZ i wzWieza – 28zc.
// Czy to wieża z mapy, a nie obrazek w menu
const naMapie = (w) => !!w && !!TD.towers && TD.towers.includes(w);
function lodSniezka(x, y, s, c, a) {
  for (let i = 0; i < 3; i++) {
    const q = (i * Math.PI) / 3 + 0.5 + (a || 0);
    ogL(c || "#FFFFFF", 0.35 * s, () => (ctx.moveTo(x - s * Math.cos(q), y - s * Math.sin(q)), ctx.lineTo(x + s * Math.cos(q), y + s * Math.sin(q))));
  }
}
// Kula ze śniegu z niebieskim cieniem
function lodKula(x, y, r) {
  ogC(x, y, r, "#A9CDE6");
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 6.3);
  ctx.clip();
  ogC(x - r * 0.2, y - r * 0.18, r, "#E4F1FA");
  ogC(x - r * 0.38, y - r * 0.36, r * 0.78, "#FFFFFF");
  ctx.restore();
}
const LODY = [
  ["#FF9CB6", "#FFD3DD", "#E0688A"], // truskawka
  ["#8FE0C4", "#D2F7E8", "#56B898"], // mięta
  ["#FFD9A0", "#FFF1D2", "#E8AE66"], // wanilia
];
function lodGalka(x, y, r, i) {
  const [c, cl, cd] = LODY[i % 3];
  ogC(x, y, r, cd);
  ogC(x - r * 0.12, y - r * 0.08, r * 0.9, c);
  ogC(x - r * 0.32, y - r * 0.32, r * 0.42, cl);
}
// ---------- Śnieżna kula: w środku domek i choinka; im pełniejsza, tym więcej śniegu wiruje ----------
SKY_TW.kul = wzWieza(
  (lv, t, an, w) => {
    const { R, C, E, P, D, W } = WZ,
      { g: G, gD: GD, gL: GL } = OG,
      charge = TD.mode === "wave" && naMapie(w) ? 1 - Math.min(1, w.cd / (tdStat(w, "rate") * (w.bC || 1))) : 0.4; // ile śniegu już zebrała
    D("#8E3230", "M-12 0L-9.6 -8.5L9.6 -8.5L12 0C6 3 -6 3 -12 0");
    D("#D9493F", "M-12 0L-9.6 -8.5L4.6 -8.5L5.6 1.8C-1 2.6 -8 2 -12 0");
    D("#F58D7C", "M-12 0L-9.6 -8.5L-4 -8.5L-5 1.7C-8 1.4 -10.6 0.8 -12 0");
    if (lv >= 1) (D(G, "M-11.6 -1.2C-6 1.4 1 1.6 5.4 1L5.2 -1.2C1 -0.8 -6 -1.2 -11 -3.4Z"), D(GD, "M5.4 1C8 0.6 10 -0.2 11.6 -1.2L11 -3.4C9.4 -2.4 7.4 -1.6 5.2 -1.2Z"));
    R(-10.6, -10.4, 21.2, 3, 1.4, G);
    R(4.6, -10.4, 6, 3, 1.4, GD);
    C(0, -4.4, 2.4, GL);
    lodSniezka(0, -4.4, 1.6, GD);
    D("#8FD6F2", "M0 -40A15 15 0 1 0 0.01 -40Z");
    W("M0 -40A15 15 0 1 0 0.01 -40Z", () => {
      D("#C6ECFA", "M-15 -25A15 15 0 0 1 6 -40C2 -30 0 -18 -6 -8L-15 -10Z");
      E(0, -10.5, 16, 5.6, "#D3E6F5");
      E(-2, -11.4, 14, 4.6, "#FFFFFF");
      if (lv >= 2) (D("#1F8A5C", "M-12.4 -13L-8 -13L-10.2 -21Z"), D("#46B883", "M-12.4 -13L-10.2 -13L-10.2 -21Z"));
      D("#1F8A5C", "M6.4 -13L11 -13L8.7 -25Z M5.2 -13L12.2 -13L8.7 -20Z");
      D("#46B883", "M5.2 -13L8.7 -13L8.7 -25Z");
      R(-7.6, -21, 9.4, 8, 0.6, "#F2A65A");
      R(-7.6, -21, 5, 8, 0.6, "#FFCB8A");
      P("#D0453F", [-9.4, -20.4], [-2.9, -27.4], [3.6, -20.4]);
      P("#FFFFFF", [-8.8, -21.4], [-2.9, -27.8], [-0.4, -25], [-3.4, -23.4], [-5, -21.6]);
      R(-4.4, -17.4, 3, 4.4, 0.8, "#7A4A34");
      R(-0.6, -18.4, 1.9, 1.9, 0.3, "#FFF3B0");
      const n = 7 + Math.round(9 * charge);
      for (let i = 0; i < n; i++) {
        const a = i * 2.4 + (0.25 + 1.2 * charge) * t,
          r = 3 + 10.5 * ((i * 0.37) % 1);
        C(r * Math.cos(a), -25 + r * 0.9 * Math.sin(a), 0.8 + 0.25 * (i % 3), "#FFFFFF");
      }
    });
    D("rgba(255,255,255,.8)", "M-11 -31C-14 -27 -14 -22 -12.4 -18.6C-12 -23.4 -11.4 -27 -8 -32Z");
    if (an > 0) ogL(`rgba(255,255,255,${an})`, 1.6, () => ctx.arc(0, -25, 15 + 5 * (1 - an), 0, 6.283));
    lodSniezka(-19, -33 + 1.4 * Math.sin(1.4 * t), 2.4, "#FFFFFF", 0.4 * t);
    lodSniezka(19, -36 + 1.4 * Math.sin(1.4 * t + 2), 2.8, "#FFFFFF", -0.4 * t);
    lodSniezka(20, -19 + 1.4 * Math.sin(1.4 * t + 4), 1.8, "#FFFFFF", 0.4 * t);
  },
  -24,
  (x, y) => lodSniezka(x, y, 3),
);
// ---------- Lodziarnia: wielki rożek, przy rzucie górna gałka podskakuje ----------
SKY_TW.gal = wzWieza(
  (lv, t, an, w) => {
    const { R, C, E, D, L, W } = WZ,
      { g: G, gD: GD } = OG,
      m = ruch(w),
      st = rStr(m),
      nw = rNowy(m, 0.3, 0.62); // nowa gałka nakłada się na wierzch
    R(-9, -3, 18, 4, 1.6, "#8A5530");
    R(-9, -3, 18, 1.8, 0.9, "#C98A55");
    if (lv >= 1) (R(-9, -0.9, 13, 1.6, 0.8, G), R(4, -0.9, 5, 1.6, 0.8, GD));
    // cały rożek odchyla się od stwora i wyrzuca górną gałkę
    ctx.save();
    ctx.translate(0, -2);
    ctx.rotate(0.02 * Math.sin(1.5 * t) + st * rCios(m, -0.2, 0.26, 0.07, 0.6, 1));
    ctx.translate(0, 2);
    const k = "M-8.6 -22L0 -1.4L8.6 -22Z";
    D("#D98C3F", k);
    D("#F6B766", "M-8.6 -22L0 -1.4L3 -22Z");
    W(k, () => {
      for (let i = -3; i < 4; i++) (L("rgba(160,90,30,.55)", 0.8, `M${i * 4 - 8} -23L${i * 4 + 6} -1`), L("rgba(160,90,30,.55)", 0.8, `M${i * 4 + 8} -23L${i * 4 - 6} -1`));
    });
    R(-10, -24, 20, 3.6, 1.7, "#F9CB86");
    R(4, -24, 6, 3.6, 1.7, "#D98C3F");
    if (lv >= 2) (L("#F2647F", 2.4, "M-6.4 -28L-10.4 -40L-15 -42.4"), L("#FFB0BC", 1, "M-6.9 -28L-10.9 -39.8L-15 -42")); // rurka wetknięta w gałkę
    lodGalka(-4.8, -27.5, 6.4, 1);
    lodGalka(5.2, -27.5, 6.4, 2);
    R(6.6, -42, 2.6, 12, 1, "#E8A657");
    R(6.6, -42, 1.2, 12, 0.6, "#FFD492");
    if (nw > 0) {
      ctx.save();
      ctx.translate(0, -30 - 16 * (1 - Math.min(1, m.od > 0.62 ? 1 : (m.od - 0.3) / 0.32)) - 1.4 * rE(m.z));
      ctx.scale(nw, nw);
      ctx.translate(0, 30);
      lodGalka(0, -35, 7, (w && w.smak) || 0);
      D("#7A4630", "M-6.4 -37.6C-5.6 -43.6 5.6 -43.6 6.4 -37.6C6.4 -34.4 4 -34.6 3.6 -37C2.6 -34 -0.4 -33.4 -1 -37C-2.4 -35 -6 -34.4 -6.4 -37.6");
      L("#A9694B", 1, "M-4 -39.8C-3 -41.4 -1 -41.8 0.6 -41.6");
      C(0.6, -44.6, 2.6, "#D9323F");
      C(-0.2, -45.4, 0.9, "#FF9C9C");
      L("#3F8F4F", 0.8, "M0.8 -47C1.4 -49 3 -50 4.6 -50");
      ctx.restore();
    }
    ctx.restore();
    E(18, 2, 8, 3, "#E0688A");
    E(17.6, 1.4, 7.2, 2.4, "#FF9CB6");
    lodGalka(18, -1.8, 3.6, 0);
  },
  -27,
  (x, y, i) => lodGalka(x, y, 2.7, i || 0),
);
// ---------- Bałwanek: w cylindrze i szaliku, zamachuje się śnieżką ----------
SKY_TW.blw = wzWieza(
  (lv, t, an, w) => {
    const { R, C, E, P, D, L } = WZ,
      m = ruch(w),
      st = rStr(m),
      kl = rNowy(m, 0.16, 0.5), // lepi następną śnieżkę
      pr = rCios(m, -0.07, 0.12, 0.07, 0.42);
    E(0, -0.6, 13, 4, "#C3DDEF");
    E(-1, -1.4, 11.6, 3.2, "#FFFFFF");
    if (lv >= 1) (lodKula(-11.5, -2.4, 3.2), lodKula(-7.6, -0.4, 2.6));
    if (lv >= 2) (lodKula(11.6, -1.8, 3.2), lodKula(-10, -6.2, 2.7));
    // ręce po stronie stwora: tylna macha dla równowagi, przednia bierze zamach i rzuca
    ctx.save();
    ctx.scale(st, 1);
    ctx.save();
    ctx.translate(-8, -17);
    ctx.rotate(0.06 * Math.sin(1.6 * t) + rCios(m, 0.35, -0.5, 0.07, 0.45));
    L("#7A4C33", 1.7, "M0 0L-7.5 -7M-5.4 -5L-8.8 -4.4");
    ctx.restore();
    ctx.translate(8, -17);
    ctx.rotate(0.05 * Math.sin(1.6 * t + 1) + rCios(m, -0.5, 1.25, 0.07, 0.4));
    L("#7A4C33", 1.7, "M0 0L7 -9M5.4 -7L8.8 -7");
    if (kl > 0) lodKula(9, -13, 3.8 * kl);
    ctx.restore();
    lodKula(0, -8.6, 9.6);
    ctx.save();
    ctx.translate(0, -10);
    ctx.rotate(st * pr);
    ctx.translate(0, 10);
    lodKula(0, -21, 7.4);
    const g = 0.4 * Math.sin(1.6 * t),
      f = 1.4 * st - 1.4; // twarz zwraca się do stwora
    ctx.save();
    ctx.translate(g, 0);
    ctx.translate(0, -26);
    ctx.rotate(0.5 * st * pr);
    ctx.translate(0, 26);
    lodKula(0, -31.4, 6.2);
    D("#1E8E5A", "M-6.6 -27.4C-3 -24.4 3 -24.4 6.6 -27.4L6.8 -24.6C3 -21.6 -3 -21.6 -6.8 -24.6Z M2 -24L6.6 -24.6L7.8 -14.6L4 -14Z");
    D("#4CC58A", "M-6.6 -27.4C-4 -25.2 -1 -25 1 -25L1 -22.6C-2 -22.4 -5 -23.2 -6.8 -24.6Z");
    R(4, -17.6, 3.6, 1.4, 0.4, "#FFE07A");
    const ok = t && t % 3.7 < 0.13 ? 0.2 : 0.95; // mrugnięcie
    E(-2.3 + f, -32.6, 0.95, ok, "#3B3060");
    E(2.5 + f, -32.6, 0.95, ok, "#3B3060");
    P("#F4802E", [-0.6 * st + 0.4 * f, -31.8], [-0.4 * st + 0.4 * f, -30], [5 * st, -30.2]);
    bjO(f, 0, 0, 1, () => L("#3B3060", 0.7, "M-3.4 -29Q-0.4 -26.2 3 -28.4"));
    R(-7.6, -37.4, 15.2, 2.2, 1, "#A83228");
    R(-4.8, -45, 9.6, 8.4, 1.2, "#A83228");
    R(-4.8, -45, 6, 8.4, 1.2, "#DE5143");
    R(-4.8, -45, 2.4, 8.4, 1, "#F58D7C");
    R(-4.8, -39.4, 9.6, 2, 0.2, "#FFE07A");
    ctx.restore();
    C(-0.4 + 0.6 * f, -20, 1.05, "#D9493F");
    ctx.restore();
    for (const y of [-10.6, -5.8]) C(-0.4 + 0.6 * f, y, 1.05, "#D9493F");
  },
  -22,
  (x, y) => lodKula(x, y, 2.5),
);

// ---------- na mapie ----------
// Plamy lodów pod stworami; pod koniec topnieją
function plamyRys() {
  for (const q of TD.plamy || []) {
    const [c, cl, cd] = LODY[q.c];
    if (q.lot > 0) continue; // jeszcze leci (galLot)
    const k = Math.min(1, 6 * q.t) * Math.min(1, (q.max - q.t) / 1.2),
      r = q.r * (0.5 + 0.5 * k);
    ctx.globalAlpha = 0.9 * k;
    for (const [dx, dy, z] of [
      [0, 0, 1],
      [-0.72, 0.16, 0.42],
      [0.7, 0.22, 0.46],
      [0.4, -0.3, 0.5],
    ])
      ogE(q.x + dx * r, q.y + dy * r + 1.5, r * z, r * z * 0.5, cd);
    for (const [dx, dy, z] of [
      [0, 0, 0.96],
      [-0.72, 0.14, 0.38],
      [0.7, 0.2, 0.42],
      [0.4, -0.31, 0.46],
    ])
      ogE(q.x + dx * r, q.y + dy * r, r * z, r * z * 0.48, c);
    ogE(q.x - 0.3 * r, q.y - 0.14 * r, r * 0.34, r * 0.1, cl);
    if (tdMoc(q.w, "pos"))
      for (let i = 0; i < 7; i++) ogR(q.x + r * 0.7 * Math.cos(i * 2.1) - 1.6, q.y + r * 0.3 * Math.sin(i * 3.3), 3.2, 1.4, 0.7, ["#E2483D", "#3E95E0", "#FFC928", "#2FA36B"][i % 4]);
    ctx.globalAlpha = 1;
  }
}
// Gałki w locie, nad wieżami
function galLot() {
  for (const q of TD.plamy || []) {
    if (!(q.lot > 0)) continue;
    const p = 1 - q.lot / GAL_LOT;
    lodGalka(q.x0 + (q.x - q.x0) * p, q.y0 + (q.y - q.y0) * p - 46 * Math.sin(Math.PI * p), 9.5 - 1.5 * p, q.c);
  }
}
// Śnieg na stworze: tyle grudek, ile śnieżek trafiło
function sniStwor(e, x, y, r) {
  for (let i = 0; i < Math.min(4, e.sni); i++) {
    const a = 0.6 + i * 1.7 + e.ph;
    lodKula(x + 0.75 * r * Math.cos(a), y + 0.6 * r * Math.sin(a), 0.26 * r + 1.4);
  }
}
TD_LOT_RYS.snk = (s) => {
  const [x, y] = rchLot(s),
    a = Math.atan2(s.tgt.y - s.y, s.tgt.x - s.x);
  ogL("rgba(255,255,255,.6)", 3.4, () => (ctx.moveTo(x, y), ctx.lineTo(x - 15 * Math.cos(a), y - 15 * Math.sin(a))));
  lodKula(x, y, 5.4);
};
Object.assign(SKY_RING, {
  // zamieć: biały krąg i płatki wirujące wokół wieży
  zamc(g, p) {
    ctx.globalAlpha = 0.45 * (1 - p);
    ogC(g.x, g.y, g.r * (0.35 + 0.65 * popOut(p)), "#E3F6FF");
    ctx.globalAlpha = 1 - p;
    ogL("#FFFFFF", 2.5, () => ctx.arc(g.x, g.y, g.r * popOut(p), 0, 6.283));
    for (let i = 0; i < 20; i++) {
      const a = i * 2.4 + (CALM ? 0 : 2.4 * p),
        r = g.r * Math.sqrt((i + 0.5) / 20) * (0.5 + 0.5 * popOut(p));
      lodSniezka(g.x + r * Math.cos(a), g.y + r * Math.sin(a), 3 + (i % 3) * 1.2, "#FFFFFF", a);
    }
    ctx.globalAlpha = 1;
  },
  // bryła śniegu pęka
  bryl(g, p) {
    const q = popOut(p),
      a = 1 - p;
    ctx.globalAlpha = 0.6 * a;
    ogC(g.x, g.y, g.r * (0.4 + 0.6 * q), "#D6EEFA");
    ctx.globalAlpha = a;
    ogL("#FFFFFF", 2.4, () => ctx.arc(g.x, g.y, g.r * (0.4 + 0.6 * q), 0, 6.283));
    if (p < 0.25) lodKula(g.x, g.y, 15);
    else
      for (let i = 0; i < 8; i++) {
        const b = i * 0.785 + 0.2;
        lodKula(g.x + g.r * 0.8 * q * Math.cos(b), g.y + g.r * 0.65 * q * Math.sin(b), 5.4 - 3 * p);
      }
    ctx.globalAlpha = 1;
  },
  // sopel leci w stwora obok
  sopl(g, p) {
    const a = Math.atan2(g.y2 - g.y, g.x2 - g.x);
    ctx.save();
    ctx.translate(g.x + (g.x2 - g.x) * p, g.y + (g.y2 - g.y) * p);
    ctx.rotate(a);
    WZ.P("#6CC3EA", [-8, -2.6], [9, 0], [-8, 2.6]);
    WZ.P("#DDF5FF", [-8, -2.6], [9, 0], [-8, 0]);
    ctx.restore();
  },
});
