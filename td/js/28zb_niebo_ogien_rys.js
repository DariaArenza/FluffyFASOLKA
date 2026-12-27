// 28zb_niebo_ogien_rys.js — Little Bean Defense: rysunki trzech wież ognia (24k): Słoneczna soczewka, Lampiony, Smocze jajo (SKY_TW: soc, lam, jaj),
// promień soczewki (socPromien), lampion w locie (lamRys), wybuch (SKY_RING.lamp) i smoczek (smokRys). Szkice przyjęte 25.12.2026: docs/narzedzia/lbd_szkice_ognia.js.
const OG = { g: "#F4C74F", gD: "#D9A531", gL: "#FFE9A8" };
const ogR = (x, y, w, h, r, c) => ((ctx.fillStyle = c), rr(x, y, w, h, r), ctx.fill()),
  ogC = (x, y, r, c) => ((ctx.fillStyle = c), circ(x, y, r)),
  ogE = (x, y, a, b, c) => ((ctx.fillStyle = c), ell(x, y, a, b));
function ogL(c, w, f) {
  ctx.strokeStyle = c;
  ctx.lineWidth = w;
  ctx.lineCap = "round";
  ctx.beginPath();
  f();
  ctx.stroke();
  ctx.lineCap = "butt";
}
// Drobiazgi krążące wokół wieży na 4. poziomie; przod – te przed wieżą (złota obręcz odpadła: zza szerokich wież wystawały tylko „haczyki”)
function ogKraza(y, r, t, przod, rys) {
  for (let i = 0; i < 3; i++) {
    const a = 1.2 * t + (i * 6.283) / 3;
    if (Math.sin(a) >= 0 === przod) rys(r * Math.cos(a), y + r * 0.3 * Math.sin(a), i);
  }
}
// ---------- Słoneczna soczewka ----------
const SOC_H = [0, 2.5, 5, 6], // o ile wyżej stoi szkło
  SOC_K = [1, 1.05, 1.12, 1.16];
const socSrodek = (lv) => SKY_TW_K * (-27 - SOC_H[lv]); // środek szkła nad kręgiem
// Poziomy: 2 – wyższa noga i złota opaska, 3 – większe szkło i dwa lusterka przy płycie, 4 – krążące iskry. Rozgrzewanie: szkło bieleje, a promienie rosną.
SKY_TW.soc = (x0, y0, lv, anim, charge, w) => {
  const t = CALM ? 0 : T + (x0 % 5),
    H = SOC_H[lv],
    k = SOC_K[lv],
    c = w && w.prom && TD.mode === "wave" && TD.falT - w.promT < 0.6 ? socCieplo(w) : 0,
    cy = -27 - H;
  ctx.save();
  ctx.translate(x0, y0);
  ctx.scale(SKY_TW_K, SKY_TW_K);
  ogR(-10, -3, 20, 4, 1.5, "#8E2F2A");
  ogR(-10, -3, 20, 1.8, 1, "#F08C74");
  skyEnPoly("#D9493A", [-6, -3, -3, -13 - H, 3, -13 - H, 6, -3]);
  skyEnPoly("#F08C74", [-6, -3, -3, -13 - H, -1.2, -13 - H, -2.4, -3]);
  skyEnPoly("#B23530", [6, -3, 3, -13 - H, 1.2, -13 - H, 2.4, -3]);
  if (lv >= 1) (ogR(-5.4, -8, 10.8, 2, 1, OG.g), ogR(1.6, -8, 3.8, 2, 1, OG.gD));
  if (lv >= 2)
    for (const s of [-1, 1]) {
      ogL(OG.gD, 1.1, () => (ctx.moveTo(s * 9, -2), ctx.lineTo(s * 11.5, -7)));
      ogC(s * 11.8, -9, 3, OG.gD);
      ogC(s * 11.6, -9.2, 2.3, "#FFD676");
      ogC(s * 11.6 - 0.7, -9.9, 0.9, "#FFFDEB");
    }
  ogR(-4.5, -15 - H, 9, 2.6, 1.2, OG.g);
  ogR(1.5, -15 - H, 3, 2.6, 1.2, OG.gD);
  if (lv >= 3) ogKraza(cy, 18.5, t, false, (x, y) => skyIskra(x, y, 2.4));
  ctx.translate(0, cy);
  ctx.scale(k, k);
  if (c > 0) ogC(0, 0, 17 + 3 * c, `rgba(255,236,150,${0.2 + 0.35 * c})`);
  ogL(OG.gD, 2.4, () => ctx.arc(0, 0, 12.4, 0.35, Math.PI - 0.35)); // widły
  ogC(-11.7, 4, 1.8, OG.g);
  ogC(11.7, 4, 1.8, OG.gD);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6 + 0.25 * t,
      d = 0.17,
      r = (i % 2 ? 13.4 : 15.6) + 2.2 * c;
    skyEnPoly(Math.cos(a) + Math.sin(a) > 0.2 ? OG.gD : OG.g, [10 * Math.cos(a - d), 10 * Math.sin(a - d), r * Math.cos(a), r * Math.sin(a), 10 * Math.cos(a + d), 10 * Math.sin(a + d)]);
  }
  ogC(0, 0, 10.4, OG.gD);
  ogC(-0.4, -0.4, 9.9, OG.g);
  ogC(0, 0, 8.2, c > 0.95 ? "#FF9A3C" : "#FFB648");
  ogC(-0.3, -0.3, 7.4, "#FFD676");
  ogC(-0.9, -1, 5 + 1.6 * c, "#FFEFB4");
  ogC(-1.4, -1.6, 2.6 + 2.4 * c, "#FFFDEB");
  ctx.save();
  ctx.translate(-4, -4);
  ctx.rotate(-0.75);
  ogE(0, 0, 2.6, 1.1, "rgba(255,255,255,.75)");
  ctx.restore();
  ctx.scale(1 / k, 1 / k);
  ctx.translate(0, -cy);
  if (lv >= 3) ogKraza(cy, 18.5, t, true, (x, y) => skyIskra(x, y, 2.4));
  ctx.restore();
};
// Promienie wszystkich soczewek (tdDynamic, 26c): cienki i blady na początku, gruby i jasny po rozgrzaniu
function socPromien() {
  if (TD.mode !== "wave") return;
  for (const w of TD.towers) {
    if (w.k !== "soc" || !w.prom || TD.falT - w.promT > 0.6 || w.stun > 0 || w.wel > 0) continue;
    const c = socCieplo(w),
      y0 = w.y + socSrodek(Math.min(3, w.lv)) * tdTopK();
    w.prom.forEach((e, i) => {
      if (e.hp <= 0) return;
      const x = e.x,
        y = e.y - (TD_EN[e.t].fly || 0),
        q = (2 + 5 * c + (CALM ? 0 : 0.6 * Math.sin(17 * T))) * (i ? 0.55 : 1),
        a = Math.atan2(y - y0, x - w.x),
        nx = Math.sin(a),
        ny = -Math.cos(a);
      for (const [col, m] of [
        [`rgba(255,${Math.round(205 - 60 * c)},80,.5)`, 1.5],
        ["rgba(255,250,215,.92)", 0.6],
      ])
        skyEnPoly(col, [w.x + 5 * nx * m, y0 + 5 * ny * m, w.x - 5 * nx * m, y0 - 5 * ny * m, x - q * nx * m, y - q * ny * m, x + q * nx * m, y + q * ny * m]);
      skyIskra(x, y, (i ? 4 : 5) + 5 * c);
    });
  }
}
// ---------- Lampiony ----------
const LAM_BARWY = [
  ["#FFB04A", "#F9743C", "#D94A30"],
  ["#FFD866", "#FFB035", "#E58A1E"],
  ["#FFB7A8", "#F98A92", "#DE5F74"],
];
// Lampion o środku (x, y); nitka – czy wisi na sznurku
function lamLampion(x, y, s, c, nitka) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  if (nitka) ogL(OG.gD, 0.8, () => (ctx.moveTo(0, -11), ctx.lineTo(0, -7)));
  ogC(0, 0, 11, "rgba(255,226,130,.35)");
  ogE(0, 0, 7.4, 6.6, c[2]);
  ogE(-0.7, 0, 6.5, 6.4, c[1]);
  ogE(-0.7, 0.5, 4.4, 5.6, c[0]);
  ogE(-0.7, 1, 2.1, 4.4, "#FFF3B8");
  ogR(-3.4, -7.6, 6.8, 1.9, 0.8, OG.g);
  ogR(-3, 5.6, 6, 1.7, 0.8, OG.gD);
  ogL("#E8562F", 0.9, () => {
    for (const q of [-1.6, 0, 1.6]) (ctx.moveTo(q, 7.4), ctx.lineTo(q, 10.4));
  });
  ctx.restore();
}
// gdzie unoszą się lampiony z zapasu: [x, y, wielkość]
const LAM_MIEJSCA = [
  [-13, -18, 0.6],
  [19, -35, 0.52],
  [-15, -33, 0.5],
  [17, -10, 0.48],
  [-4, -50, 0.46],
  [11, -51, 0.46],
  [-20, -44, 0.42],
  [24, -47, 0.42],
];
// Poziomy: 2 – trzy złote opaski, 3 – wyższy słup i kwiat na podstawie, 4 – krążące lampioniki. Zapas widać: tyle małych lampionów unosi się obok.
SKY_TW.lam = (x0, y0, lv, anim, charge, w) => {
  const t = CALM ? 0 : T + (x0 % 9),
    k = [1, 1.05, 1.12, 1.15][lv],
    zap = w && w.zap !== undefined && TD.towers && TD.towers.includes(w) ? w.zap : 2;
  ctx.save();
  ctx.translate(x0, y0);
  ctx.scale(SKY_TW_K, SKY_TW_K);
  ogE(0, -1, 9.5 + lv * 0.5, 3.4, "#27325F");
  ogE(0, -2.4, 9.5 + lv * 0.5, 3.2, "#5B70B8");
  ogE(-1, -2.8, 7, 2, "#8395D6");
  if (lv >= 3) ogKraza(-23, 18, t, false, (x, y, i) => lamLampion(x, y, 0.38, LAM_BARWY[i]));
  ctx.save();
  ctx.scale(k, k);
  ogL("#27325F", 3.8, () => {
    ctx.moveTo(-3, -3);
    ctx.bezierCurveTo(-7, -20, -7, -40, 4, -40);
    ctx.bezierCurveTo(10, -40, 11, -34, 7, -33);
  });
  ogL("#4C60AB", 2, () => {
    ctx.moveTo(-3.6, -4);
    ctx.bezierCurveTo(-7.6, -20, -7.6, -40.6, 4, -40.6);
  });
  for (const [x, y] of lv >= 1
    ? [
        [-6.2, -11],
        [-7.6, -19],
        [-7.8, -27],
      ]
    : [
        [-6.2, -11],
        [-7.8, -23],
      ])
    ogR(x, y, 5, 1.8, 0.8, OG.g);
  // duży lampion na haku kołysze się i przygasa po wypuszczeniu
  ctx.save();
  ctx.translate(7, -33);
  ctx.rotate(0.07 * Math.sin(1.7 * t));
  lamLampion(0, 11.5, 1.12 * (1 + rCios(ruch(w), 0.12, -0.14, 0.1, 0.8, 1)), LAM_BARWY[0], 1); // rośnie przed wypuszczeniem, kurczy się i wraca
  ctx.restore();
  ctx.restore();
  if (lv >= 2) (skyPieKwiat(-7, -2.4, 1.3), skyPieKwiat(6.5, -1.6, 1.1));
  LAM_MIEJSCA.slice(0, zap).forEach(([x, y, s], i) => lamLampion(x * (lv >= 3 ? 1.12 : 1), y + 1.4 * Math.sin(1.6 * t + 2 * i), s, LAM_BARWY[(i + 1) % 3]));
  if (lv >= 3) ogKraza(-23, 18, t, true, (x, y, i) => lamLampion(x, y, 0.38, LAM_BARWY[i]));
  ctx.restore();
};
// Lampion w locie (tdDrawShots; ctx stoi już w miejscu lampionu)
function lamRys(s) {
  if (s.wait > 0) return;
  lamLampion(0, -5 + (CALM ? 0 : 1.6 * Math.sin(4 * T + s.ph)), 0.72, LAM_BARWY[Math.floor(s.ph) % 3]);
}
const TD_LOT_RYS = { lam: lamRys }; // rysunki pocisków z własnym lotem (TD_LOT, 24k)
SKY_RING.lamp = (g, p) => {
  const a = 1 - p,
    r = g.r * (0.45 + 0.55 * Math.min(1, 2 * p));
  ogC(g.x, g.y, r, `rgba(255,176,74,${0.45 * a})`);
  ogC(g.x, g.y, r * 0.6, `rgba(255,236,160,${0.6 * a})`);
  if (CALM) return;
  for (let i = 0; i < 7; i++) {
    const b = i * 0.898 + 0.3;
    zyPlomien(g.x + r * 0.8 * Math.cos(b), g.y + 4 + r * 0.6 * Math.sin(b), 9 * a + 1, i % 2 ? `rgba(249,116,60,${a})` : `rgba(255,208,79,${a})`);
  }
};
// ---------- Smocze jajo ----------
// Poziomy: 2 – kamyki ze złotem, 3 – większe jajo i kwiaty w gnieździe, 4 – krążące iskry. Ciepło: pęknięcia świecą i rosną, pod jajem pasek; przed wykluciem jajo się trzęsie.
SKY_TW.jaj = (x0, y0, lv, anim, charge, w) => {
  const t = CALM ? 0 : T + (x0 % 6),
    na = w && TD.towers && TD.towers.includes(w),
    c = na ? jajCieplo(w) : 0.4,
    k = [1, 1.06, 1.14, 1.18][lv],
    m = ruch(w),
    // wyklucie: skorupka unosi się jak czapeczka i po chwili wraca
    ot = m.wyk > 1.5 ? 0 : rBack(m.wyk / 0.22) * (1 - rE((m.wyk - 0.95) / 0.5)),
    Y = -12;
  ctx.save();
  ctx.translate(x0, y0);
  ctx.scale(SKY_TW_K, SKY_TW_K);
  skyEnPoly("#6B4A3A", [-10, 1, -11, -5, -6, -10, 6, -10, 11, -5, 10, 1]);
  skyEnPoly("#A67A5E", [-10, 1, -11, -5, -6, -10, -2, -10, -4, 1]);
  skyEnPoly("#8A6049", [-4, 1, -2, -10, 3, -10, 4, 1]);
  if (lv >= 1)
    for (const [x, y, r] of [
      [-7, -2.4, 1.3],
      [0.4, -4.4, 1.1],
      [7, -3, 1.3],
    ])
      ogC(x, y, r, OG.g);
  if (lv >= 3) ogKraza(Y - 12, 18, t, false, (x, y) => skyIskra(x, y, 2.4));
  ogE(0, Y, 11.5, 4.4, "#7E8F2B");
  for (let i = 0; i < 13; i++) {
    const a = -0.2 + i * 0.27;
    ogL(i % 2 ? "#C9D85A" : "#A3B63C", 1.5, () => (ctx.moveTo(11 * Math.cos(a), Y + 3 * Math.sin(a)), ctx.lineTo(11 * Math.cos(a + 0.75), Y + 1.5 + 3.4 * Math.sin(a + 0.75))));
  }
  ctx.save();
  ctx.translate(0, Y + 1);
  ctx.scale(k, k);
  if (c > 0.75) ctx.rotate(0.07 * Math.sin(16 * t) * (c - 0.75) * 4);
  ctx.translate(0, -1);
  ogE(0, -11, 13 + 3 * c, 15 + 3 * c, `rgba(255,244,190,${0.28 + 0.3 * c + 0.15 * anim})`);
  const jajo = () => {
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.bezierCurveTo(7, -24, 9.6, -11, 9, -6);
    ctx.bezierCurveTo(8, 2.4, -8, 2.4, -9, -6);
    ctx.bezierCurveTo(-9.6, -11, -7, -24, 0, -24);
  };
  // całe jajo albo jego część: gdzie – ścieżka, w której wolno rysować
  const skorupa = () => {
    ctx.fillStyle = "#E0417A";
    jajo();
    ctx.fill();
    ctx.save();
    jajo();
    ctx.clip();
    ogE(-3, -13, 8.4, 13, "#F56D9B");
    ogE(-4.4, -15, 4.6, 8.5, "#FF9DBE");
    for (const [x, y, r] of [
      [-4.6, -5, 1.7],
      [5.8, -4.5, 1.6],
      [6, -14, 1.3],
      [-1, -1.6, 1.4],
      [-5.6, -12.5, 1.2],
    ])
      ogC(x, y, r, OG.g);
    ctx.restore();
    // pęknięcia: im cieplej, tym dłuższe
    const zyg = [
        [-4.5, -20],
        [-1.2, -16],
        [-3.4, -12.6],
        [1, -10],
        [-0.4, -6],
      ].slice(0, 2 + Math.round(3 * c)),
      pek = () => zyg.forEach(([x, y]) => ctx.lineTo(x, y));
    ogL("#FF7A2E", 2 + 0.8 * c, pek);
    ogL("#FFE07A", 0.8 + 0.6 * c, pek);
    if (c > 0.3) ogL("#FF7A2E", 1.3, () => (ctx.moveTo(-1.2, -16), ctx.lineTo(3, -18)));
    if (c > 0.6) ogL("#FF7A2E", 1.3, () => (ctx.moveTo(1, -10), ctx.lineTo(5, -11.6), ctx.lineTo(6.4, -9)));
  };
  if (ot > 0.01) {
    ogE(0, -11.4, 9, 3, "#8E2350");
    ogE(0, -11.6, 7.4, 2.2, `rgba(255,236,150,${0.9 * Math.min(1, ot)})`);
    WZ.W("M-14 6L-14 -12L-6 -9.4L-3 -12.4L0 -9.4L3 -12.4L6 -9.4L14 -12L14 6Z", skorupa);
    ctx.save();
    ctx.translate(-9 * ot, -13 * ot - 11);
    ctx.rotate(-0.55 * ot);
    ctx.translate(0, 11);
    WZ.W("M-14 -30L-14 -12L-6 -9.4L-3 -12.4L0 -9.4L3 -12.4L6 -9.4L14 -12L14 -30Z", skorupa);
    ctx.restore();
  } else skorupa();
  ctx.restore();
  for (const a of [-7, 7]) (ogE(a, Y + 2.4, 5.4, 2, "#A3B63C"), ogE(a - 1, Y + 1.8, 3.6, 1.2, "#C9D85A"));
  if (lv >= 2) (skyPieKwiat(-9, Y + 1.6, 1.3), skyPieKwiat(9.4, Y + 1.4, 1.2));
  if (lv >= 3) ogKraza(Y - 12, 18, t, true, (x, y) => skyIskra(x, y, 2.4));
  else if (!CALM)
    for (let i = 0; i < 2; i++) {
      const p = (0.45 * t + 0.5 * i) % 1;
      ctx.globalAlpha = 1 - p;
      skyIskra((i ? 8 : -8) + 2 * Math.sin(5 * p), Y - 20 - 9 * p, 1.8);
      ctx.globalAlpha = 1;
    }
  // pasek ciepła: ile brakuje do smoczka
  if (na) {
    ogR(-11, 3.2, 22, 3.6, 1.8, "rgba(60,40,80,.55)");
    if (c > 0) ogR(-10.4, 3.8, Math.max(2.4, 20.8 * c), 2.4, 1.2, c >= 1 ? "#FFE07A" : "#FF9A3C");
  }
  ctx.restore();
};
// Smoczek w locie (tdDynamic, 26c): różowy jak jajo, macha skrzydłami i zieje w dół drogi
function smokRys() {
  for (const s of TD.smoki || []) {
    if (s.wait > 0) continue;
    // przez pierwsze pół sekundy wylatuje z jaja i nabiera wysokości, potem jest już nad drogą
    if (s.rt === undefined) ((s.rt = RCH_T), (s.dx = s.w.x - s.x), (s.dy = s.w.y - 14 * tdTopK() - s.y));
    const wz = CALM ? 1 : rE((RCH_T - s.rt) / 0.7),
      lx = s.x + s.dx * (1 - wz),
      ly = s.y + s.dy * (1 - wz) - 46 * Math.sin(Math.PI * wz);
    const f = CALM ? 0.4 : Math.sin(14 * T),
      k = tdTopK() * (s.big ? 1.7 : 1.15) * (0.35 + 0.65 * Math.min(1, 2 * wz));
    ctx.fillStyle = "rgba(30,26,90,.2)";
    ell(lx, s.y + s.dy * (1 - wz) + 5, 13 * k, 4 * k);
    ctx.save();
    ctx.translate(lx, ly - 17 * k + 1.5 * f);
    ctx.scale((wz < 0.8 ? s.dx > 0 : s.dir < 0) ? -k : k, k);
    // ogień na drogę
    ctx.save();
    ctx.translate(12, 3);
    ctx.rotate(2.5);
    zyPlomien(0, 0, 17 + 2 * f, "#FF8F36");
    zyPlomien(0, 0, 10 + 2 * f, "#FFE07A");
    ctx.restore();
    // dalsze skrzydło, ogon, tułów
    skyEnPoly("#C9306A", [-2, -3, -9, -15 - 6 * f, -13, -8 - 3 * f, -8, -2]);
    ogL("#E0417A", 3.4, () => (ctx.moveTo(-6, 1), ctx.quadraticCurveTo(-14, 4, -18, -2)));
    skyEnPoly(OG.g, [-17, -1, -23, -4, -19, -7]);
    ogE(-1, 0, 8.6, 6, "#E0417A");
    ogE(-1.4, -1, 7.8, 4.8, "#F56D9B");
    ogE(0.4, 2.8, 5.6, 2.6, "#FFD9A0");
    for (const [x, y] of [
      [-6, -5],
      [-2, -6.4],
      [2, -6.6],
    ])
      skyEnPoly(OG.g, [x - 1.6, y + 1.6, x, y - 2.2, x + 1.6, y + 1.6]);
    // głowa: rogi, pysk, oko
    skyEnPoly(OG.g, [5.4, -8, 3.6, -14, 8, -9.4]);
    skyEnPoly(OG.gD, [8.6, -9, 8.8, -14.6, 11, -8.6]);
    ogC(8, -4.6, 5.6, "#F56D9B");
    ogE(12, -2.6, 3.8, 3, "#FF9DBE");
    ogC(14, -3.6, 0.6, "#A8285A");
    ogC(9.2, -5.8, 1.9, "#FFFFFF");
    ogC(9.7, -5.7, 1.05, "#3B3550");
    // bliższe skrzydło
    skyEnPoly("#FFB24A", [2, -2, -2, -17 - 7 * f, -8, -12 - 6 * f, -12, -6 - 5 * f, -5, 0]);
    skyEnPoly("#FFD98A", [0.6, -3, -2.2, -14.4 - 6 * f, -5.4, -9 - 5 * f, -4, -1.4]);
    ctx.restore();
  }
}
