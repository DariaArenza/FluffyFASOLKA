// 28zf_niebo_powietrze_grom_rys.js — Little Bean Defense: rysunki nowych wież powietrza (24o: ste, dzw) i gromu (24p: mag, slo, cew), a na mapie sterowiec, woreczek, dźwięk, magnes i łuki.
// Szkice przyjęte 25.12.2026: docs/narzedzia/lbd_szkice_zywiolow.js. Pędzle WZ i wzWieza – 28zc.
const groBlysk = (x, y, s, c) =>
  skyEnPoly(
    c || "#FFD23E",
    [1.5, -6, -3, 0.8, -0.4, 0.8, -1.6, 6, 3, -1.4, 0.3, -1.4].map((v, i) => (i % 2 ? y : x) + v * s),
  );
// Zygzak prądu: biała otoczka i żółty środek
function groLuk(x1, y1, x2, y2, w, a, zi) {
  const n = Math.max(3, Math.round(Math.hypot(x2 - x1, y2 - y1) / 22)),
    d = Math.hypot(x2 - x1, y2 - y1) || 1,
    P = [];
  for (let i = 0; i <= n; i++) {
    const f = i / n,
      o = i % n ? (i % 2 ? 1 : -1) * (3 + 3 * Math.abs(Math.sin(zi + i * 2.7))) : 0;
    P.push([x1 + (x2 - x1) * f - ((y2 - y1) / d) * o, y1 + (y2 - y1) * f + ((x2 - x1) / d) * o - 10 * Math.sin(Math.PI * f)]);
  }
  for (const [c, g] of [
    [`rgba(255,226,110,${0.45 * a})`, 3.6],
    [`rgba(255,255,255,${a})`, 1.9],
    [`rgba(255,201,40,${a})`, 0.95],
  ])
    ogL(c, g * w, () => P.forEach(([x, y]) => ctx.lineTo(x, y)));
}
// Sterowiec bez masztu; środek balonu w (0, -31), kosz do -13
function powStatek(t, worek) {
  const { R, C, E, P, D, L, W } = WZ;
  P("#D9493F", [-15, -31], [-23.6, -39], [-21.4, -31]);
  P("#A83228", [-15, -31], [-23.6, -23], [-21.4, -31]);
  const k = "M-19 -31C-15 -39.6 -4 -42 4 -41C14 -40 20 -35 21 -31C20 -27 14 -22 4 -21C-4 -20 -15 -22.4 -19 -31";
  D("#E9A92A", k);
  W(k, () => {
    E(0, -35, 24, 9.6, "#FFD45A");
    E(-1, -38, 16, 3.8, "#FFF0B4");
    for (const x of [-9, 1.6, 11.6]) D("#E2553F", `M${x - 2.3} -43Q${x + (x > 0 ? 2.6 : -1)} -31 ${x - 2.3} -19L${x + 2.3} -19Q${x + (x > 0 ? 6.6 : 3)} -31 ${x + 2.3} -43Z`);
    D("rgba(150,70,20,.22)", "M-20 -28C-8 -23 12 -23 22 -29L22 -18L-20 -18Z");
  });
  P("#F07A62", [-14, -30.4], [-23, -31.8], [-14.6, -32.6]);
  L("#8C6A3A", 0.8, "M-5 -21L-4 -18M6 -21.4L5 -18");
  D("#8A4F2C", "M-6 -18.4L7 -18.4L5.4 -13.4L-4.4 -13.4Z");
  D("#C98648", "M-6 -18.4L2.6 -18.4L2.2 -13.4L-4.4 -13.4Z");
  R(-6.8, -19.4, 14.6, 1.8, 0.8, "#FFE07A");
  for (const x of [-2.6, 1, 4.4]) C(x, -16, 0.95, "#CFF3FF");
  // śmigło
  const s = CALM ? 2.6 : 3 * Math.abs(Math.sin(9 * t)) + 0.4;
  E(-24.4, -31, 0.8, s, "#FFFFFF");
  if (worek) powWorek(0.5, -10, 0.9);
}
function powWorek(x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  WZ.D("#3D8F7C", "M0 -3C-4.6 -1 -4.4 5 0 5C4.4 5 4.6 -1 1 -3Z");
  WZ.D("#6FCDB4", "M0 -3C-4.6 -1 -4.4 5 -0.4 5C-1.4 2 -1.2 -1 0.4 -3Z");
  WZ.R(-2, -4.6, 4, 1.8, 0.8, OG.gD);
  ctx.restore();
}
// ---------- Sterowiec: na mapie sam maszt (statek lata osobno, steRys), w menu i na kartach ze statkiem ----------
SKY_TW.ste = wzWieza(
  (lv, t, an, w) => {
    const { R, C, P, D, L } = WZ,
      { g: G, gD: GD } = OG,
      lata = naMapie(w);
    R(-8, -3, 16, 4, 1.6, "#A8452C");
    R(-8, -3, 16, 1.8, 0.9, "#F0906C");
    if (lv >= 1) (powWorek(-8.4, -3, 0.75), powWorek(8.6, -2.6, 0.75));
    if (lv >= 2) (powWorek(-11.4, 0, 0.8), powWorek(11.6, 0.2, 0.8));
    P("#C9583A", [-3.4, -3], [-1.8, -13], [1.8, -13], [3.4, -3]);
    P("#F0906C", [-3.4, -3], [-1.8, -13], [-0.4, -13], [-1, -3]);
    if (lata) {
      // wyższy maszt z chorągiewką
      R(-1.5, -30, 3, 18, 0.8, "#C9583A");
      R(-1.5, -30, 1.4, 18, 0.7, "#F0906C");
      const f = 1.6 * Math.sin(3 * t);
      D("#E9A92A", `M1 -30C5 ${-32 + f} 8 ${-28 - f} 13 ${-29 + f}L13 ${-24 + f}C8 ${-23 - f} 5 ${-27 + f} 1 -25Z`.replace(/(\.\d\d)\d+/g, "$1"));
      R(-3.4, -32, 6.8, 2.2, 1, G);
      C(0, -33.4, 2, GD);
      C(-0.4, -33.8, 1.4, "#FFE9A8");
    }
    R(-5, -14.6, 10, 2.4, 1.1, G);
    R(2, -14.6, 3, 2.4, 1.1, GD);
    if (lata) return;
    L("#8C6A3A", 0.9, "M0 -14.6C2 -17 -2 -18 0 -20.6");
    powStatek(t, false);
    powWorek(17, -9, 1.1);
  },
  -20,
  (x, y) => powWorek(x, y, 0.8),
);
// ---------- Dzwonki wietrzne ----------
SKY_TW.dzw = wzWieza(
  (lv, t, an) => {
    const { R, C, E, D, L } = WZ,
      { gD: GD, gL: GL } = OG;
    E(0, -1, 11, 3.8, "#1C5F7A");
    E(-0.6, -2.2, 10.4, 3.2, "#3F9DB8");
    E(-2, -2.8, 6.6, 1.7, "#7CCFE0");
    L("#1C5F7A", 3.4, "M-11 -3C-13 -18 -12 -38 0 -40.6C12 -38 13 -18 11 -3");
    L("#4FB3CC", 1.5, "M-11.7 -4C-13.6 -18 -12.6 -38 -0.6 -41.2C4 -40.2 7 -37.4 9 -33.6");
    C(0, -41.6, 2.7, GD);
    C(-0.4, -42, 2, GL);
    C(-11, -3.2, 2.2, GD);
    C(11, -3.2, 2.2, GD);
    if (lv >= 1) for (const s of [-1, 1]) (C(s * 12.2, -19, 2, GD), C(s * 12.2 - 0.3, -19.4, 1.4, GL));
    if (lv >= 2)
      for (const s of [-1, 1]) {
        D("#D9931E", `M${s * 8} -39.4C${s * 8 - 3.4} -38 ${s * 8 - 3} -34.6 ${s * 8 - 4} -33.4L${s * 8 + 4} -33.4C${s * 8 + 3} -34.6 ${s * 8 + 3.4} -38 ${s * 8} -39.4`);
        D("#FFC23E", `M${s * 8} -39.4C${s * 8 - 3.4} -38 ${s * 8 - 3} -34.6 ${s * 8 - 4} -33.4L${s * 8 + 1} -33.4C${s * 8 + 0.4} -35 ${s * 8 + 0.6} -38 ${s * 8} -39.4`);
      }
    R(-9.4, -34.4, 18.8, 3, 1.4, "#B8642E");
    R(-9.4, -34.4, 12, 3, 1.4, "#F0A35E");
    [
      [-7, 14, "#F2647F", "#FFB0BC", "#C23F60"],
      [-2.4, 18.6, "#FFC23E", "#FFE9A0", "#D9931E"],
      [2.4, 16, "#4CC58A", "#ABF0C8", "#2B935F"],
      [7, 11.4, "#F98A4B", "#FFC9A0", "#CF5F28"],
    ].forEach(([x, h, c, cl, cd], i) => {
      ctx.save();
      ctx.translate(x, -31.6);
      ctx.rotate(0.05 * Math.sin(1.7 * t + i) + 0.26 * an * Math.sin(14 * t + 2 * i));
      L("#8C6A3A", 0.6, "M0 0L0 2.6");
      R(-1.9, 2.2, 3.8, h, 1.6, cd);
      R(-1.9, 2.2, 2.8, h, 1.4, c);
      R(-1.5, 2.8, 1, h - 2, 0.5, cl);
      ctx.restore();
    });
    L("#8C6A3A", 0.6, "M0 -31.6L0 -8");
    D("#2B935F", "M0 -9.4C4 -8 3.6 -3.6 0 -2.6C-3.6 -3.6 -4 -8 0 -9.4");
    D("#6FDBA2", "M0 -9.4C-4 -8 -3.6 -3.6 0 -2.6C-1.4 -5 -1.4 -7 0 -9.4");
    for (const s of [-1, 1])
      for (const [r, a] of [
        [17, 1],
        [21, 0.6],
      ]) {
        ctx.globalAlpha = a * (0.45 + 0.55 * an);
        L("#FFFFFF", 1.5, `M${s * r} -26Q${s * (r + 3)} -21 ${s * r} -16`);
      }
    ctx.globalAlpha = 1;
  },
  -22,
  (x, y) => (ogC(x, y, 2.4, "#D9931E"), ogC(x - 0.3, y - 0.4, 1.8, "#FFE07A"), ogR(x - 0.4, y + 1.2, 0.8, 1.8, 0.4, "#8C6A3A")),
);
// ---------- Magnes: celuje w stronę grupy ----------
SKY_TW.mag = wzWieza(
  (lv, t, an, w, charge) => {
    const { R, C, P, D, L, W } = WZ,
      { g: G, gD: GD } = OG;
    R(-9.6, -4, 19.2, 5, 2, "#2D5F9E");
    R(-9.6, -4, 19.2, 2.2, 1.1, "#8FC0F2");
    P("#4C8AD0", [-6, -4], [-4, -12], [4, -12], [6, -4]);
    P("#8FC0F2", [-6, -4], [-4, -12], [-1.4, -12], [-2.2, -4]);
    P("#2D5F9E", [6, -4], [4, -12], [1.6, -12], [2.4, -4]);
    if (lv >= 1) (R(-9.6, -1.3, 13, 1.6, 0.8, G), R(3.4, -1.3, 6.2, 1.6, 0.8, GD));
    R(-5.6, -14, 11.2, 2.8, 1.3, G);
    R(2, -14, 3.6, 2.8, 1.3, GD);
    ctx.save();
    ctx.translate(0, -13);
    ctx.rotate(0.05 * Math.sin(1.4 * t) + 0.12 * an * Math.sin(18 * t));
    ctx.translate(0, 13);
    const luk = (c, r1, r2) => D(c, `M${-r1} -36L${-r1} -24A${r1} ${r1} 0 0 0 ${r1} -24L${r1} -36L${r2} -36L${r2} -24A${r2} ${r2} 0 0 1 ${-r2} -24L${-r2} -36Z`);
    luk("#A82A35", 12, 5);
    luk("#E8434B", 12, 7.4);
    W("M-13 -37L-3 -37L-3 -10L-13 -10Z", () => luk("#FF8B85", 11.4, 9.4));
    D("#A82A35", "M12 -36L12 -24A12 12 0 0 1 4 -12.8L5 -16A10 10 0 0 0 9.4 -24L9.4 -36Z");
    for (const s of [-1, 1]) {
      R(s * 8.5 - 3.5, -41, 7, 7.4, 0.8, "#B9C6D6");
      R(s * 8.5 - 3.5, -41, 4.4, 7.4, 0.8, "#EDF3F8");
      if (lv >= 2) (R(s * 8.5 - 3.9, -33.8, 7.8, 1.8, 0.6, s < 0 ? G : GD), 0);
    }
    if (charge > 0.6 || an > 0 || CALM || !naMapie(w)) {
      L("#FFFFFF", 2.8, "M-8 -45L-4 -47.4L-2.4 -43.8L2 -48L3.6 -44L8 -45.6");
      L("#FFCB2E", 1.5, "M-8 -45L-4 -47.4L-2.4 -43.8L2 -48L3.6 -44L8 -45.6");
    }
    ctx.restore();
    const f = (q) => 1.4 * Math.sin(1.6 * t + q);
    ctx.save();
    ctx.translate(20, -31 + f(0));
    ctx.rotate(0.4);
    R(-2.6, -2.6, 5.2, 5.2, 1, "#8896A8");
    R(-2.6, -2.6, 3, 5.2, 1, "#CBD6E0");
    C(0, 0, 1.2, "#5F6D80");
    ctx.restore();
    ctx.save();
    ctx.translate(-19, -36 + f(2));
    ctx.rotate(-0.5);
    R(-1, -3.4, 2, 6.8, 0.8, "#CBD6E0");
    R(-2.2, -4, 4.4, 1.8, 0.7, "#8896A8");
    ctx.restore();
  },
  -24,
  (x, y) => (ogC(x, y, 2.4, "#8896A8"), ogC(x - 0.4, y - 0.4, 1.7, "#CBD6E0"), ogC(x, y, 0.8, "#5F6D80")),
);
// ---------- Słoik z piorunem: jaśnieje, im więcej ma ładunku ----------
SKY_TW.slo = wzWieza(
  (lv, t, an, w) => {
    const { R, C, E, D, L, W } = WZ,
      { g: G, gD: GD, gL: GL } = OG,
      p = naMapie(w) ? sloPelny(w) : 1;
    R(-10, -4, 20, 5, 2, "#5E7A1F");
    R(-10, -4, 20, 2.2, 1.1, "#CFE678");
    if (lv >= 1) (R(-10, -1.2, 13.4, 1.5, 0.7, G), R(3.4, -1.2, 6.6, 1.5, 0.7, GD));
    R(-7.6, -7, 15.2, 3.4, 1.4, "#9CBF38");
    R(-7.6, -7, 6, 3.4, 1.4, "#CFE678");
    E(0, -20, 14 + 5 * p, 13 + 5 * p, `rgba(255,236,130,${0.45 * p})`);
    const k = "M-7 -32C-7 -29.6 -11.6 -29.4 -11.6 -24L-11.6 -11C-11.6 -7.4 -9 -6.6 -6 -6.6L6 -6.6C9 -6.6 11.6 -7.4 11.6 -11L11.6 -24C11.6 -29.4 7 -29.6 7 -32Z";
    D("#6E8FB4", k);
    W(k, () => {
      D("#3E5B86", "M-13 -36L13 -36L13 -5L-13 -5Z");
      E(-1, -17, 10, 11, "#5C7FAE");
      // prąd podnosi się w słoiku
      R(-13, -6.6 - 20 * p, 26, 22 * p, 0, "rgba(92,156,236,.75)");
      if (p > 0.05) E(0, -6.6 - 20 * p, 12, 1.8, "#BFE0FF");
      for (const [x, y, r] of [
        [-7, -26.6, 4],
        [-1, -28, 4.6],
        [5.6, -26.8, 4],
      ])
        (C(x, y, r, "#2D3F66"), C(x - 0.8, y - 1, r * 0.7, "#4E6796"));
    });
    const b = 0.55 + 0.45 * p + (p >= 1 && !CALM ? 0.08 * Math.sin(9 * t) : 0);
    groBlysk(0, -16.4, 1.55 * b, "#FFF6C4");
    groBlysk(0, -16.4, 1.25 * b, "#FFC928");
    for (const [x, y] of [
      [-7, -12],
      [7, -18],
      [6, -10.6],
      [-6.6, -19.6],
    ])
      C(x, y + Math.sin(3 * t + x), 0.8, "#FFF0A0");
    D("rgba(255,255,255,.7)", "M-9.8 -24C-9.8 -26.4 -8.4 -27.4 -7.4 -27.6L-7.4 -10C-9 -10 -9.8 -11 -9.8 -12.4Z");
    if (lv >= 2) (R(-8, -32.4, 11, 1.8, 0.8, G), R(3, -32.4, 5, 1.8, 0.8, GD));
    R(-8.8, -36, 17.6, 4.6, 1.5, "#B5652A");
    R(-8.8, -36, 11.4, 4.6, 1.5, "#F0A24E");
    R(-8.8, -36, 4, 4.6, 1.5, "#FFD08E");
    L("#B5652A", 1.5, "M0 -36L0 -40.6");
    C(0, -42, 2.5, GD);
    C(-0.4, -42.4, 1.7, GL);
    if (p >= 1) (L("#FFFFFF", 2.6, "M20 -46L13 -42.6L14.4 -39.6L4.4 -41.2"), L("#FFCB2E", 1.4, "M20 -46L13 -42.6L14.4 -39.6L4.4 -41.2"));
  },
  -20,
  (x, y) => groBlysk(x, y, 0.6),
);
// ---------- Cewki: na mapie jedna cewka na wieżę, w menu i na kartach dwie z łukiem ----------
// ile – jak wysoko doszedł prąd 0…1, bl – błysk talerza 0…1
function groCewka(x, y, s, lv, ile = 0, bl = 0) {
  const { R, E } = WZ,
    { g: G, gD: GD } = OG;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  R(-8, -3.6, 16, 4.6, 1.8, "#1F5C52");
  R(-8, -3.6, 16, 2, 1, "#6FC4AE");
  if (lv >= 1) (R(-8, -1.1, 11, 1.4, 0.7, G), R(3, -1.1, 5, 1.4, 0.7, GD));
  R(-5, -21, 10, 18, 1, "#1F5C52");
  for (let i = 0; i < 5; i++) {
    const w = 6.6 - i * 0.55,
      yy = -6.6 - i * 3.3,
      zl = lv >= 2 && i % 2;
    R(-w, yy, 2 * w, 2.7, 1.3, zl ? GD : "#A9521F");
    R(-w, yy, 1.35 * w, 2.7, 1.3, zl ? G : "#EE8A44");
    R(-w, yy, 0.6 * w, 1.4, 0.7, zl ? "#FFE9A8" : "#FFC596");
    const sw = Math.max(rE(5.5 * ile - i), bl); // zwoje rozświetlają się od dołu
    if (sw > 0.02) (R(-w - 1.4, yy - 1, 2 * w + 2.8, 4.7, 2.2, `rgba(255,214,80,${0.4 * sw})`), R(-w, yy, 2 * w, 2.7, 1.3, `rgba(255,248,205,${0.85 * sw})`));
  }
  R(-1.6, -25.6, 3.2, 5, 0.6, "#1F5C52");
  E(0, -27.6, 8, 3.9, "#8C99A8");
  E(-0.8, -28.4, 6.6, 2.9, "#D5DEE6");
  E(-2.4, -29.4, 3, 1.1, "#FFFFFF");
  if (bl > 0.02) (E(0, -28, 8 + 6 * bl, 3.9 + 4 * bl, `rgba(255,226,110,${0.45 * bl})`), E(0, -28.2, 7.4, 3.4, `rgba(255,252,225,${0.9 * bl})`));
  ctx.restore();
}
SKY_TW.cew = wzWieza(
  (lv, t, an, w) => {
    if (naMapie(w)) {
      const m = ruch(w),
        bl = m.stoi ? 0 : Math.max(0, 1 - m.od / 0.35),
        d = CALM ? 0 : 1; // w spoczynku iskra co chwilę wspina się po zwojach
      groCewka(0, 0, 1.25, lv, Math.max(rE(m.z), d && m.z === 0 && m.od > 0.4 ? 0.3 * Math.sin(1.7 * t) : 0), bl);
      groBlysk(-13 + 0.6 * d * Math.sin(9 * t), -36, 0.5 + 0.06 * Math.sin(5 * t) + 0.3 * bl);
      groBlysk(13 + 0.6 * d * Math.sin(8 * t + 2), -33, 0.42 + 0.06 * Math.sin(4 * t + 1) + 0.3 * bl);
      return;
    }
    groCewka(-5, 0, 1.12, lv);
    groCewka(20, 4, 0.72, lv);
    groLuk(1, -33, 18, -17.6, 1.4, 1, 1);
    groBlysk(-16, -34, 0.62);
  },
  -20,
  (x, y) => groBlysk(x, y, 0.6),
);

// ---------- na mapie ----------
// Sterowce nad wszystkim: cień na ziemi i statek
function steRys() {
  for (const w of TD.towers) {
    if (w.k !== "ste" || !w.lot) continue;
    const lv = Math.min(3, w.lv),
      k = tdTopK() * [0.92, 0.98, 1.04, 1.1][lv] * (w.lv === 3 || w.rk === 3 ? 1.12 : 1),
      gotow = w.cd < 0.4;
    w.lot.forEach((s, i) => {
      const b = CALM ? 0 : 2 * Math.sin(1.5 * T + 2 * i + w.x);
      if (TD.mode === "wave") ogE(s.x, s.y + 4, 15 * k, 5 * k, "rgba(30,26,90,.18)");
      ctx.save();
      ctx.translate(s.x, s.y - STE_WYS + 31 * k - 12 + b);
      ctx.scale(k * (s.dir < 0 ? -1 : 1), k);
      powStatek(T + i, gotow || TD.mode !== "wave");
      ctx.restore();
    });
  }
}
TD_LOT_RYS.wor = (s) => {
  const p = Math.min(1, s.t / WOR_LOT);
  ogE(0, 4, 4 + 3 * p, 2.2, "rgba(30,26,90,.22)");
  powWorek(0, -(STE_WYS - 8) * (1 - p * p), 1.15);
};
Object.assign(SKY_RING, {
  // woreczek pęka: chmura piasku
  piach(g, p) {
    const a = 1 - p,
      r = g.r * (0.45 + 0.55 * popOut(p));
    ogC(g.x, g.y, r, `rgba(246,214,140,${0.5 * a})`);
    ogC(g.x, g.y, r * 0.55, `rgba(255,243,205,${0.7 * a})`);
    for (let i = 0; i < 12; i++) {
      const b = i * 0.5236;
      ogC(g.x + r * (0.7 + 0.25 * (i % 2)) * Math.cos(b), g.y + r * 0.75 * Math.sin(b), 3.4 * a + 1, `rgba(${i % 3 ? "233,186,96" : "255,240,196"},${a})`);
    }
  },
  // dźwięk: kolorowe kręgi z nutkami
  dzwk(g, p) {
    const K = ["242,100,127", "255,194,62", "76,197,138"];
    for (let i = 0; i < 3; i++) {
      const q = p * 1.25 - 0.12 * i;
      if (q > 0 && q < 1) ogL(`rgba(${K[i]},${0.6 * (1 - q)})`, (g.b ? 4.5 : 2.6) * (1 - 0.5 * q), () => ctx.arc(g.x, g.y, g.r * popOut(q), 0, 6.283));
    }
    ctx.globalAlpha = 1 - p;
    for (let i = 0; i < 5; i++) {
      const a = i * 1.257 + 0.5,
        r = g.r * (0.25 + 0.6 * popOut(p)),
        x = g.x + r * Math.cos(a),
        y = g.y + r * 0.85 * Math.sin(a);
      ogC(x, y, 2.8, "#FFFFFF");
      ogR(x + 1.7, y - 9, 1.3, 9, 0.5, "#FFFFFF");
      ogR(x + 1.7, y - 9, 5, 2, 0.8, "#FFFFFF");
    }
    ctx.globalAlpha = 1;
  },
  // magnes: kręgi zbiegają się w miejscu, do którego ściąga, i iskry od wieży
  magn(g, p) {
    const a = 1 - p;
    for (let i = 0; i < 2; i++) {
      const q = Math.min(1, p * 1.3 + 0.25 * i);
      ogL(`rgba(232,67,75,${0.7 * (1 - q)})`, 3, () => ctx.ellipse(g.x2, g.y2, g.r * (1 - q) + 4, 0.8 * g.r * (1 - q) + 3, 0, 0, 6.283));
    }
    for (let i = 0; i < 8; i++) {
      const b = i * 0.785,
        r = g.r * (1 - popOut(p));
      ogC(g.x2 + r * Math.cos(b), g.y2 + 0.8 * r * Math.sin(b), 2.4, `rgba(237,243,248,${a})`);
    }
    if (p < 0.5) groLuk(g.x, g.y, g.x2, g.y2, 0.8, 1 - 2 * p, CALM ? 0 : g.x2);
  },
  // iskra ładuje słoik
  ladu: (g, p) => (
    ogC(g.x + (g.x2 - g.x) * p, g.y + (g.y2 - g.y) * p - 12 * Math.sin(Math.PI * p), 3.2, "rgba(255,246,196,.8)"),
    ogC(g.x + (g.x2 - g.x) * p, g.y + (g.y2 - g.y) * p - 12 * Math.sin(Math.PI * p), 1.9, "#FFC928")
  ),
  // łuk między cewkami i iskierka na stworze
  luk: (g, p) => groLuk(g.x, g.y, g.x2, g.y2, g.g ? 2.6 : 1.7, 1 - p * p, CALM ? 1 : g.x + Math.floor(6 * p)),
  spad: (g, p) => groBlysk(g.x, g.y, 1 - 0.5 * p, `rgba(255,212,60,${1 - p})`),
});
// Połączone cewki: cienki łuk widać cały czas, żeby było wiadomo, gdzie jest
function cewRys() {
  const C = TD.towers.filter((w) => w.k === "cew");
  if (C.length < 2) return;
  const y = (w) => w.y - 34 * tdTopK();
  for (const w of C)
    for (const o of cewPary(w)) {
      if (cewPary(o).includes(w) && C.indexOf(o) < C.indexOf(w)) continue; // wspólny łuk raz
      groLuk(w.x, y(w), o.x, y(o), 0.75, CALM ? 0.5 : 0.45 + 0.15 * Math.sin(5 * T), CALM ? 1 : Math.floor(7 * T));
    }
}
