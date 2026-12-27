// 28zh_niebo_laczenie3_rys.js — Little Bean Defense: rysunki połączeń nowych wież (24r): law Śnieżna lawina, zim Zimowa altana, bal Gwiezdny balon, krz Grająca karuzela,
// plz Kula plazmowa, ltw Burzowy latawiec, a na mapie śnieżka (lawRys), balon i nitki prądu (balRys). Szkice przyjęte 25.12.2026: docs/narzedzia/lbd_szkice_laczenia3.js.
// Pędzle WZ i wzWieza – 28zc, płatki i śnieg – 28ze, błyski i łuki – 28zf.
const LAC_G = { g: "#F4C74F", d: "#D9A531", l: "#FFE9A8" };
// Schodkowa płyta: barwa jasna, zwykła, ciemna
function lacPlyta(a, b, c, r) {
  const { E, R, W } = WZ;
  E(0, 0.8, r, 4.4, c);
  R(-r, -2.6, 2 * r, 3.4, 0, c);
  W(`M${-r} -3L${r * 0.35} -3L${r * 0.35} 6L${-r} 6Z`.replace(/(\.\d\d)\d+/g, "$1"), () => (E(0, 0.8, r, 4.4, b), R(-r, -2.6, 2 * r, 3.4, 0, b)));
  E(0, -2.6, r, 4.2, b);
  E(-0.8, -3, r - 1.8, 3.2, a);
}
function lacKrysz(x, y, w, h) {
  skyEnPoly("#2F9FD8", [x, y - h, x + w, y - h * 0.3, x, y + h, x - w, y - h * 0.3]);
  skyEnPoly("#8FE0FA", [x, y - h, x, y + h, x - w, y - h * 0.3]);
  skyEnPoly("#E6FAFF", [x, y - h, x - w, y - h * 0.3, x - w * 0.25, y - h * 0.15]);
}
function lacNuta(x, y, s, c) {
  WZ.E(x, y, 2 * s, 1.5 * s, c || "#FFFFFF");
  ogL(c || "#FFFFFF", 1.2 * s, () => (ctx.moveTo(x + 1.6 * s, y), ctx.lineTo(x + 1.6 * s, y - 6 * s), ctx.lineTo(x + 4.4 * s, y - 4.6 * s)));
}
function lacGwiazda(x, y, r, c) {
  ctx.fillStyle = c || LAC_G.g;
  tdStar(x, y, r);
}
// ---------- Śnieżna lawina: szmaragdowy róg Podmuchu osadzony w śnieżnym szczycie; w wylocie rośnie śnieżka, róg przysiada i wystrzeliwuje ją na drogę ----------
// Odrzucone (użytkowniczka, 26.12.2026): tuba obok góry i kula tocząca się po szczycie, bo tuba wisiała w powietrzu
const LAW_Y = -19, // oś rogu, tuż nad szczytem
  LAW_D = 21; // od osi do wylotu
const lawKat = (a) => -1.571 + 0.85 * Math.sin(1.571 * rchOgr(1.7 * Math.cos(a), -1, 1)); // kierunek rogu; wyraźnie w bok nawet do stwora prawie pod wieżą, żeby śnieżka nie spadała na górę
const lawWylot = (w, a) => rchPkt(w, (LAW_D + 3) * Math.cos(lawKat(a)), LAW_Y + (LAW_D + 3) * Math.sin(lawKat(a)));
SKY_TW.law = wzWieza(
  (lv, t, an, w) => {
    const { D, E, C } = WZ,
      k = 0.9 * Math.sin(1.4 * t),
      m = ruch(w),
      r = (8.4 + 0.4 * lv) * rNowy(m, 0.5, 1.5) * (1 + 0.06 * rE(m.z)), // po wystrzale śnieżka rośnie od nowa
      odr = rCios(m, -3, -4.5, 0.05, 0.6, 1); // róg przysiada w śniegu, przy strzale odskakuje
    lacPlyta("#E9F5FC", "#C2DDF0", "#8FB6D6", 15);
    // róg: wąski koniec siedzi w śniegu
    ctx.save();
    ctx.translate(0, LAW_Y);
    ctx.rotate(lawKat(m.kat) + 0.015 * Math.sin(1.4 * t));
    ctx.translate(odr, 0);
    const L = LAW_D;
    D("#178066", `M-5 -4.6L5 -5L${L} -9.4L${L} 9.4L5 5L-5 4.6Z`);
    D("#35B08D", `M-5 -4.6L5 -5L${L} -9.4L${L} 3L5 1.6L-5 1.4Z`);
    D("#8CE3C6", `M-5 -4.6L5 -5L${L} -9.4L${L} -5.6L5 -3L-5 -2.8Z`);
    WZ.R(6.4, -6.3, 2.8, 12.6, 1.2, LAC_G.d);
    WZ.R(6.4, -6.3, 2.8, 7, 1.2, LAC_G.g);
    E(L, 0, 3.8, 10.4, LAC_G.d);
    E(L + 0.3, 0, 3.4, 9.6, LAC_G.g);
    E(L + 0.7, 0, 2.6, 7.9, "#0F5F4C");
    if (r > 0.5) {
      ctx.save();
      ctx.translate(L + 0.42 * r, 0);
      ctx.rotate(-lawKat(m.kat)); // światło na śnieżce zawsze z lewej u góry
      lodKula(0, 0, r);
      ctx.restore();
      // bliższy brzeg wylotu obejmuje śnieżkę
      ogL(LAC_G.d, 2.4, () => ctx.ellipse(L, 0, 3.6, 9.6, 0, 1.45, 4.83));
      ogL(LAC_G.g, 1.5, () => ctx.ellipse(L - 0.2, 0, 3.6, 9.6, 0, 1.6, 4.83));
    }
    if (m.od < 0.55) bjO(L + 4, 0, 1.571, 1, () => rchDym(0, -2, rTrwa(m, 0, 0.55), 1.7));
    ctx.restore();
    // ośnieżona góra z kołnierzem śniegu wokół rogu
    D("#8FB6D6", "M-16 -3C-11 -7 -9 -14 -6.6 -18C-4 -21.4 4 -21.4 6.6 -18C9 -14 11 -7 16 -3C9 1.4 -9 1.4 -16 -3");
    D("#D3E8F6", "M-16 -3C-11 -7 -9 -14 -6.6 -18C-4 -21 1 -21 3 -18.6C3 -12 4 -5 6.4 0.2C-1 0.8 -10 0.4 -16 -3");
    D("#FFFFFF", "M-15 -3.2C-10 -7 -8.4 -14 -6 -18C-4.4 -20 -2 -20.6 0 -19.6C-3 -14 -4 -7 -8 -1.4C-11 -1.8 -13.4 -2.4 -15 -3.2");
    for (const [x, y, q, c] of [
      [6, -17.6, 3.2, "#C6DFF1"],
      [1.6, -16.8, 3.8, "#E4F1FA"],
      [-3.6, -17.4, 4, "#FFFFFF"],
    ])
      C(x, y, q, c);
    const choinka = (x, y, s) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);
      D("#1F8A5C", "M-3 -6L3 -6L0 -18Z M-4 -3L4 -3L0 -12Z");
      D("#4CC58A", "M-4 -3L0 -3L0 -12Z M-3 -8L0 -8L0 -18Z");
      D("#FFFFFF", "M-1.4 -13.6L0 -18L1.4 -13.6C0.6 -12.8 -0.6 -12.8 -1.4 -13.6");
      ctx.restore();
    };
    choinka(12.4, 1, 0.9);
    if (lv >= 1) choinka(6.8, 3, 0.66);
    if (lv >= 2) choinka(-12.6, 1.6, 0.7);
    lodKula(-16.4, -1, 3);
    if (lv >= 1) lodKula(-8, 1.4, 2);
    lodSniezka(-18, -30 + k, 2.4);
    lodSniezka(18, -13 - k, 2);
  },
  -18,
  (x, y) => lodKula(x, y, 2.8),
);
// ---------- Zimowa altana: morelowe kolumny, lodowa kopuła pod śniegiem, sople i płatek zamiast dzwonka ----------
SKY_TW.zim = wzWieza(
  (lv, t) => {
    const { R, C, E, D, W, L } = WZ,
      k = 0.9 * Math.sin(1.3 * t);
    lacPlyta("#FFF3E4", "#F6CFA6", "#CF9560", 15);
    E(-0.6, -3.4, 10, 2.2, "#DDF2FC");
    for (const x of [-4.6, 5]) (R(x - 1.3, -25, 2.6, 20, 0.6, "#C97C45"), R(x - 1.3, -25, 1.3, 20, 0.6, "#E9A56C"));
    for (const x of [-11, 11]) {
      R(x - 2, -26, 4, 23, 0.8, "#D9864A");
      R(x - 2, -26, 2.6, 23, 0.8, "#F7B27A");
      R(x - 1.7, -26, 1, 23, 0.5, "#FFD9B4");
      R(x - 2.8, -5, 5.6, 2.4, 1, "#FFFFFF");
      R(x - 2.8, -26.6, 5.6, 2.2, 1, "#FFFFFF");
      if (lv >= 1) R(x - 2.4, -16.4, 4.8, 1.9, 0.8, LAC_G.g);
    }
    L("#C79A3A", 0.8, "M0 -26L0 -20");
    lodSniezka(0, -16.4, 4.8 + 0.3 * lv, "#2F9FD8", 0.5 * t);
    lodSniezka(0, -16.4, 3.8 + 0.3 * lv, "#D9F6FF", 0.5 * t);
    C(0, -16.4, 1, "#FFFFFF");
    const kop = "M-15 -27C-14 -38 -6 -43 0 -45C6 -43 14 -38 15 -27Z";
    D("#3D9FCB", kop);
    W(kop, () => (D("#7FD0EE", "M-16 -26L-14 -46L3 -46C6 -38 6 -32 5 -26Z"), D("#B9ECFB", "M-16 -26L-14 -46L-3 -46C-7 -38 -8 -32 -8.4 -26Z")));
    E(0, -27, 15.6, 2.8, "#2F86B0");
    E(-0.4, -27.8, 15.2, 2.3, lv >= 2 ? LAC_G.l : "#DDF2FC");
    D("#C3DFF0", "M-10.6 -36.6C-9 -34 -7.6 -36 -6 -33.4C-4 -30.8 -2 -35 0.4 -33.8C3 -32.4 4 -35.4 6 -34.4C8 -33.4 9.4 -35 10.8 -36.4C8 -41.4 4 -44 0 -45.6C-4 -44 -8 -41.4 -10.6 -36.6");
    D("#FFFFFF", "M-10.6 -36.8C-9 -34.8 -7.6 -36.6 -6 -34.4C-4 -32 -2 -36 0.4 -34.8C2 -34 3 -36.4 4.6 -36C5 -40 3 -43.6 0 -45.6C-4 -44 -8 -41.4 -10.6 -36.8");
    for (const [x, h] of [
      [-13, 5],
      [-9, 3.4],
      [-5.4, 4.6],
      [4.6, 3.6],
      [8.6, 5],
      [12.8, 3.6],
    ]) {
      const q = h + 0.5 * lv;
      skyEnPoly("#8FD6F2", [x - 1.2, -26, x + 1.2, -26, x, -26 + q]);
      skyEnPoly("#F2FCFF", [x - 1.2, -26, x, -26, x, -26 + q]);
    }
    C(0, -47.4, 2.6, LAC_G.d);
    C(-0.5, -47.9, 1.8, LAC_G.l);
    lodSniezka(-21, -34 + k, 2.6);
    lodSniezka(21, -38 - k, 2.4);
    lodSniezka(20.4, -17 + k, 1.8);
    lodSniezka(-20, -14 - k, 1.7);
    lodKula(17, -3, 2.8);
    lodKula(20.6, -0.6, 1.8);
    if (lv >= 1) lodKula(-17.4, -2, 2.4);
  },
  -20,
  (x, y, i) => lodSniezka(x, y, 3, "#FFFFFF", i),
);
// ---------- Gwiezdny balon: na mapie sama przystań z gwiazdą (balon lata osobno, balRys), w menu i na kartach z balonem ----------
function lacBalon(t, bly, lv) {
  const { R, D, W, E, L } = WZ,
    k = "M0 -58C-12 -58 -18 -50 -17 -42C-16 -34 -7 -30 -4.6 -26L4.6 -26C7 -30 16 -34 17 -42C18 -50 12 -58 0 -58";
  D("#1E9C9A", k);
  W(k, () => {
    D("#5FD8CB", "M-20 -60L-9 -60Q-17 -44 -5 -26L-20 -26Z");
    D("#FFF6E2", "M-9 -60Q-17 -44 -5 -26L-1.8 -26Q-8 -44 -4 -60Z");
    D("#2FBFB4", "M-4 -60Q-8 -44 -1.8 -26L1.8 -26Q8 -44 4 -60Z");
    D("#F3DDB4", "M4 -60Q8 -44 1.8 -26L5 -26Q17 -44 9 -60Z");
    if (lv >= 2) R(-20, -36.4, 40, 2, 0, LAC_G.g);
    E(-9, -50, 3, 5, "rgba(255,255,255,.55)");
  });
  lacGwiazda(0, -44, 5.4 + 0.3 * lv);
  R(-5.2, -27, 10.4, 1.8, 0.8, LAC_G.g);
  L("#8C6A3A", 0.7, "M-4 -25.4L-3.8 -22M4 -25.4L3.8 -22");
  D("#A8683A", "M-5 -22.4L5 -22.4L4 -17L-4 -17Z");
  D("#D99A5E", "M-5 -22.4L1.6 -22.4L1.2 -17L-4 -17Z");
  R(-5.8, -23.2, 11.6, 1.7, 0.8, "#FFE07A");
  if (bly > 0) ogC(0, -11.6, 8, `rgba(200,244,255,${0.7 * bly})`);
  lacKrysz(0, -11.6 + 0.5 * Math.sin(2 * t), 3.4 + 0.2 * lv, 5.4 + 0.3 * lv);
}
SKY_TW.bal = wzWieza(
  (lv, t, an, w) => {
    const { R, L } = WZ,
      lata = naMapie(w);
    lacPlyta("#FFE2D2", "#F29A74", "#BE5F3E", 12);
    if (lv >= 1) for (const s of [-1, 1]) lacGwiazda(s * 10, 2.4, 2);
    if (lata) {
      // przystań: słupek z gwiazdą i zwinięta lina
      R(-1.6, -20, 3.2, 18, 0.8, "#A8683A");
      R(-1.6, -20, 1.6, 18, 0.7, "#D99A5E");
      if (lv >= 2) R(-2.4, -11, 4.8, 2, 0.9, LAC_G.g);
      L("#8C6A3A", 1.1, "M0 -14C8 -14 8 -6 4 -5C0 -4 2 -1.6 6 -2.4");
      ogC(0, -24, 9.4 + 1.4 * Math.sin(2 * t), "rgba(255,240,170,.35)");
      lacGwiazda(0, -24, 7.6 + 0.5 * lv, LAC_G.d);
      lacGwiazda(-0.4, -24.6, 6.2 + 0.5 * lv, "#FFD95E");
      return;
    }
    L("#8C6A3A", 0.8, "M-7.4 -4C-11 -10 -7 -15 -4.6 -20");
    R(8, -13, 1.8, 11, 0.6, "#A8683A");
    lacGwiazda(9, -14, 4.6);
    lacBalon(t, 0, lv);
  },
  -13,
  (x, y) => lacGwiazda(x, y, 3.2, "#FFE07A"),
);
// ---------- Grająca karuzela: pasiasty dach, złote drążki, koniki; im większy tłum, tym szybciej się kręci ----------
function lacKonik(x, y, s, c, cl, g) {
  const { E, D, L, R, C } = WZ;
  ogL(LAC_G.d, 1.3, () => (ctx.moveTo(x, -28), ctx.lineTo(x, -4)));
  ogL(LAC_G.l, 0.5, () => (ctx.moveTo(x - 0.3, -28), ctx.lineTo(x - 0.3, -4)));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, Math.abs(s));
  L(c, 1.7, "M-3.4 1.6L-5.4 5.2M-1.8 2.4L-2 6M3 2L5.4 4.6M2 2.4L2.2 6");
  E(0, 0, 5.2, 3, c);
  E(-0.4, -0.8, 4.4, 2, cl);
  D(c, "M2 -0.6L4.6 -7.4L8.8 -4.6L8.2 -3L6 -3.6L4.8 1Z");
  D(cl, "M2.4 -1L4.8 -7L8 -5L6 -4.6L4 -0.4Z");
  L(g, 1.5, "M4.2 -7.4Q2 -5 1.8 -1.8");
  L(g, 1.7, "M-5 -0.8Q-8 0 -7.4 3.6");
  R(-2, -3.4, 3.4, 2.4, 0.8, g);
  C(6.4, -5, 0.5, "#3B3060");
  ctx.restore();
}
const KRZ_KON = [
  ["#E3C9A0", "#FFFBF0", "#F2647F"],
  ["#C98648", "#F2B878", "#2FA68C"],
  ["#A9B8D8", "#E6EEFB", "#F2A93B"],
  ["#D98CA6", "#FFD9E4", "#5B8FD9"],
];
SKY_TW.krz = wzWieza(
  (lv, t, an, w) => {
    const { R, C, D, W, L } = WZ,
      tl = naMapie(w) ? w.tl || 0 : 3,
      k = "M0 -47C-4 -41 -12 -36 -19 -33L-19 -28.6L19 -28.6L19 -33C12 -36 4 -41 0 -47";
    if (naMapie(w) && !CALM) w.obrot = ((w.obrot || 0) + (0.6 + 0.35 * tl) * Math.min(0.05, Math.max(0, t - (w.obrT || t)))) % 6.283;
    if (w) w.obrT = t;
    const a0 = CALM ? 0.4 : naMapie(w) ? w.obrot : 0.9 * t;
    lacPlyta("#D6F7EA", "#6FCFB2", "#2F8F78", 17);
    for (let i = -3; i <= 3; i++) C(i * 4.8, 1.8 - 0.14 * i * i, 1, i % 2 ? LAC_G.g : "#FFF6E2");
    // koniki jeżdżą w kółko: tylne przed słupem na liście, więc rysują się pierwsze
    const n = lv >= 2 ? 4 : lv >= 1 ? 3 : 2,
      kon = [];
    for (let i = 0; i < n; i++) {
      const a = a0 + (i * 6.283) / n + 0.35;
      kon.push({ x: 11.6 * Math.cos(a), z: Math.sin(a), i });
    }
    const rys = (q) => lacKonik(q.x, -12.4 + 1.6 * q.z + 1.8 * Math.sin(2 * a0 + 2 * q.i), (q.z > 0 ? -1 : 1) * (0.86 + 0.09 * q.z), ...KRZ_KON[q.i]);
    kon.filter((q) => q.z <= 0).forEach(rys);
    R(-3, -28, 6, 24, 1, "#E8AE66");
    R(-3, -28, 3.6, 24, 1, "#FFF1D2");
    for (const y of [-22, -14]) R(-3, y, 6, 2, 0.4, "#F2647F");
    kon.filter((q) => q.z > 0).forEach(rys);
    D("#D9493F", k);
    W(k, () => {
      D("#F26A5E", "M-20 -28L-20 -48L4 -48L4 -28Z");
      for (const d of [
        "M0 -47.4L-15.6 -32L-15.6 -28L-10.6 -28L-10.6 -32Z",
        "M0 -47.4L-5 -32L-5 -28L0 -28L0 -32Z",
        "M0 -47.4L5.4 -32L5.4 -28L10.4 -28L10.4 -32Z",
        "M0 -47.4L15.4 -32L15.4 -28L19 -28L19 -32Z",
      ])
        D("#FFF6E2", d);
    });
    for (let i = -3; i <= 3; i++) C(i * 5.6, -28.4, 2.8, i % 2 ? "#FFF6E2" : "#E0564B");
    R(-19.4, -31.4, 38.8, 2.4, 1.1, LAC_G.g);
    R(6, -31.4, 13.4, 2.4, 1.1, LAC_G.d);
    // światełka pod dachem świecą po kolei, tym więcej, im większy tłum
    for (let i = 0; i < 7; i++) C(-16.8 + 5.6 * i, -30.2, 0.9, i < 1 + 0.6 * tl ? "#FFFFFF" : "#C98F2A");
    L("#8C6A3A", 0.8, "M0 -46L0 -53");
    D("#2FA68C", "M0.3 -53L8 -51L0.3 -48.6Z");
    C(0, -53.4, 1.4, LAC_G.l);
    for (let i = 0; i < 3; i++) {
      const f = CALM ? 0.4 : (0.25 * t + i / 3) % 1;
      ctx.globalAlpha = Math.sin(Math.PI * f);
      lacNuta([-22, 18.6, 21][i] + 2 * Math.sin(3 * f + i), [-32, -34, -12][i] - 10 * f, 0.9);
    }
    ctx.globalAlpha = 1;
  },
  -17,
  (x, y) => lacNuta(x, y + 2, 0.9, "#FFE07A"),
);
// ---------- Kula plazmowa: szklana kula z kryształem i nitkami prądu ----------
SKY_TW.plz = wzWieza(
  (lv, t, an, w) => {
    const { E, C, D, L } = WZ,
      r = 15.4 + 0.5 * lv,
      cy = -29.6,
      gra = naMapie(w) && w.nici && w.nici.length ? 1 : 0;
    lacPlyta("#FFD6DE", "#F0708C", "#B23F5E", 13);
    if (lv >= 1) for (const s of [-1, 1]) (C(s * 11, -4, 2.4, LAC_G.d), C(s * 11 - 0.4, -4.6, 1.8, LAC_G.l));
    D("#B23F5E", "M-8 -4L-5 -13L5 -13L8 -4Z");
    D("#F0708C", "M-8 -4L-5 -13L1.6 -13L2.6 -3Q-4 -2.4 -8 -4");
    D("#FFB3C2", "M-8 -4L-5 -13L-2.6 -13L-4.4 -3.2Z");
    if (lv >= 2) WZ.R(-6.4, -9, 12.8, 2, 0.8, LAC_G.g);
    E(0, -13.6, 8, 2.6, LAC_G.d);
    E(-0.4, -14.2, 7.4, 2, LAC_G.g);
    if (gra) C(0, cy, r + 3.4, "rgba(150,230,255,.35)");
    C(0, cy, r, "#B9E4F6");
    C(0, cy, r - 1.2, "#1F4F86");
    C(-1.4, cy - 1.4, r - 3.8, "#2C6BAB");
    C(-2, cy - 1.4, r - 8, "#3F8CCB");
    // nitki w środku wiją się powoli
    const m = 5 + lv;
    for (let i = 0; i < m; i++) {
      const a = (i * 6.283) / m + 0.35 * t + 0.4 * Math.sin(1.7 * t + i),
        q = 0.5 * Math.sin(2.3 * t + 2 * i),
        R1 = r - 2,
        f = () => (
          ctx.moveTo(0, cy),
          ctx.bezierCurveTo(0.4 * R1 * Math.cos(a + q), cy + 0.4 * R1 * Math.sin(a + q), 0.7 * R1 * Math.cos(a - q), cy + 0.7 * R1 * Math.sin(a - q), R1 * Math.cos(a), cy + R1 * Math.sin(a))
        );
      ogL(`rgba(150,230,255,${0.4 + 0.2 * gra})`, 3, f);
      ogL("#FFF0A0", 1.1, f);
    }
    lacKrysz(0, cy, 4 + 0.3 * lv, 7 + 0.4 * lv);
    ctx.save();
    ctx.translate(-7.4, cy - 8.8);
    ctx.rotate(-0.75);
    E(0, 0, 4.4, 1.9, "rgba(255,255,255,.85)");
    ctx.restore();
    L("rgba(255,255,255,.6)", 1, "M11.6 -23.4C10 -20 7.4 -17.8 4.6 -16.8");
    if (naMapie(w)) return; // na mapie prawdziwe nitki idą do stworów
    for (const d of ["M14.6 -34L18.4 -36L19.4 -31.4L24.6 -33", "M-14.6 -27L-18 -24.6L-19.4 -28.4L-25 -25", "M9 -42.4L12.6 -44.4L13 -48.4L18 -49.6"]) (L("#FFFFFF", 2.8, d), L("#FFC928", 1.4, d));
    for (const [x, y] of [
      [25, -33],
      [-25.4, -25],
      [18.4, -49.8],
    ])
      C(x, y, 1.7, "#FFF6C4");
  },
  -14,
  (x, y) => groBlysk(x, y, 0.8, "#FFE07A"),
);
// ---------- Burzowy latawiec: kołowrotek, latawiec na sznurku i chmurka z piorunem ----------
SKY_TW.ltw = wzWieza(
  (lv, t, an, w, charge) => {
    const { D, R, C, L } = WZ,
      b = 1.6 * Math.sin(1.7 * t),
      kx = 7 + 1.4 * Math.sin(1.1 * t),
      ky = -46 - b - 2 * lv + 7 * an; // szarpie w dół, gdy ściąga stwory
    lacPlyta("#FFF0B8", "#F2C443", "#B98A1C", 13);
    D("#C98648", "M-9.6 -2.6L-6 -16L-8.6 -16L-12.6 -2.6Z");
    D("#8A4F2C", "M9.6 -2.6L6 -16L8.6 -16L12.6 -2.6Z");
    R(-7.4, -16, 14.8, 9.4, 2, "#1F7A8C");
    R(-7.4, -16, 9.6, 9.4, 2, "#45B5C4");
    for (const x of [-4.6, -1.6, 1.4, 4.4]) R(x, -16, 1.1, 9.4, 0.4, "#D9F6F4");
    R(-9.6, -17, 2.6, 11.4, 1.1, lv >= 1 ? LAC_G.g : "#F7B27A");
    R(7, -17, 2.6, 11.4, 1.1, lv >= 1 ? LAC_G.d : "#C97C45");
    ctx.save();
    ctx.translate(9.6, -11);
    ctx.rotate(6 * an);
    L("#8C6A3A", 1.4, "M0 0L3.8 0L3.8 -3.4");
    C(3.8, -4, 1.5, "#E2483D");
    ctx.restore();
    ogL("#FFFFFF", 0.9, () => (ctx.moveTo(0, -16), ctx.bezierCurveTo(-6, -24, 6, -28, kx - 4, ky + 6)));
    // chmurka
    ctx.save();
    ctx.translate(-13.6, -30 + 0.6 * b);
    ctx.scale(1 + 0.05 * lv, 1 + 0.05 * lv);
    for (const [x, y, r] of [
      [-3.4, 1, 5],
      [4.2, 2, 5],
      [0, -3.4, 5.8],
    ])
      C(x, y + 1.2, r, "#33507F");
    for (const [x, y, r] of [
      [-3.4, 0.4, 4.6],
      [4, 1.4, 4.5],
      [0, -4, 5.4],
    ])
      C(x, y, r, "#6286BC");
    C(-1.8, -6, 3, "#A9C4E6");
    C(-5.2, -1, 2.2, "#A9C4E6");
    const s = 1 + 0.35 * Math.max(an, charge);
    groBlysk(0.6, 11.4, 1.35 * s, "#FFF6C4");
    groBlysk(0.6, 11.4, 1.08 * s, "#FFC928");
    ctx.restore();
    // latawiec z ogonem
    ctx.save();
    ctx.translate(kx, ky);
    ctx.rotate(0.42 + 0.06 * Math.sin(1.7 * t));
    ctx.scale(1 + 0.05 * lv, 1 + 0.05 * lv);
    ogL("#FFFFFF", 0.9, () => (ctx.moveTo(0, 14), ctx.bezierCurveTo(6 + b, 18, -2 + b, 23, 5, 29)));
    for (const [x, y, c] of [
      [3 + 0.4 * b, 17.6, "#45B5C4"],
      [2.6 + 0.6 * b, 22.4, "#FFC93C"],
      [4.6, 27.6, "#FF7F6A"],
    ])
      (skyEnPoly(c, [x, y, x - 3, y - 2, x - 3, y + 2]), skyEnPoly(c, [x, y, x + 3, y - 2, x + 3, y + 2]));
    D("#E2483D", "M0 -14L10 -2L0 14L-10 -2Z");
    D("#FF7F6A", "M0 -14L0 14L-10 -2Z");
    D("#FFC93C", "M0 -14L10 -2L0 -2Z");
    D("#FFE58A", "M0 -14L0 -2L-10 -2Z");
    L("#8A4F2C", 0.8, "M0 -14L0 14M-10 -2L10 -2");
    groBlysk(0, -1.4, 0.95, "#FFFFFF");
    ctx.restore();
  },
  -13,
  (x, y) => groBlysk(x, y, 0.8, "#FFE07A"),
);
// ---------- na mapie ----------
// Śnieżki toczące się po drodze
// nad – te, które jeszcze lecą z tuby, rysowane nad wieżami
function lawRys(nad) {
  for (const f of TD.lawy || []) {
    let r = 11 + 1.5 * Math.min(LAW_MAX, f.n);
    // najpierw leci łukiem z tuby, potem toczy się po drodze
    if (f.rt === undefined) ((f.rt = RCH_T), (f.x0 = f.x), (f.y0 = f.y));
    const p = f.wyl && !CALM ? Math.min(1, (RCH_T - f.rt) / 0.32) : 1;
    if (p < 1 !== !!nad) continue;
    if (nad) {
      // łuk prowadzi najpierw tam, gdzie patrzy róg, więc śnieżka omija wieżę także w drodze do stwora pod nią
      const s = f.wyl[0] < f.w.x ? -1 : 1,
        q = 2 * p * (1 - p),
        x = (1 - p) ** 2 * f.wyl[0] + q * (f.wyl[0] + 62 * s) + p * p * f.x,
        y = (1 - p) ** 2 * f.wyl[1] + q * (f.wyl[1] - 34) + p * p * f.y;
      r *= 0.85 + 0.15 * p;
      ogE(x, f.y + 0.75 * r, r * p, 0.36 * r * p, "rgba(40,50,110,.22)");
      lodKula(x, y - 0.2 * r, r);
      for (let i = 0; i < 3; i++) lodSniezka(x - (f.x - f.wyl[0]) * 0.12 * (i + 1), y + 3 * i, 3 - 0.6 * i, "#FFFFFF", 6 * p + i);
      continue;
    }
    ogE(f.x, f.y + 0.75 * r, r, 0.36 * r, "rgba(40,50,110,.22)");
    for (let i = 0; i < 3; i++) lodKula(f.x + (r + 2) * Math.cos(2.4 * i + f.a), f.y + 0.7 * r - (CALM ? 0 : 2 * Math.abs(Math.sin(2 * f.a + i))), 2.2);
    lodKula(f.x, f.y - 0.2 * r, r);
    // smugi na boku pokazują, że się obraca
    for (let i = 0; i < 3; i++) {
      const a = (CALM ? 0 : f.a) + 2.09 * i;
      ogL("#B9D8EC", 1.3, () => ctx.arc(f.x, f.y - 0.2 * r, 0.62 * r, a, a + 0.9));
    }
  }
}
// Balony, nitki Kuli plazmowej i płatek nad oszronionym stworem
function balRys() {
  const y0 = -30 * WZ_K * tdTopK();
  for (const w of TD.towers) {
    if (w.k === "plz" && w.nici && TD.mode === "wave" && !(w.stun > 0) && !(w.wel > 0))
      for (const q of w.nici) {
        if (q.e.hp <= 0) continue;
        const m = plzSila(w, q);
        groLuk(w.x, w.y + y0, q.e.x, q.e.y - 4, 0.35 + 0.32 * m, 0.9, CALM ? 1 : Math.floor(9 * T) + q.e.x * 0.01);
        ogC(q.e.x, q.e.y - 4, 2 + 1.4 * m, "rgba(255,240,160,.55)");
      }
    if (w.k !== "bal" || !w.bln) continue;
    const s = w.bln,
      lv = Math.min(3, w.lv),
      k = tdTopK() * [0.8, 0.86, 0.92, 0.98][lv],
      b = CALM ? 0 : 2 * Math.sin(1.3 * T + w.x);
    ogE(s.x, s.y + 4, 12 * k, 4.4 * k, "rgba(30,26,90,.18)");
    ctx.save();
    ctx.translate(s.x, s.y - 16 + b);
    ctx.scale(k, k);
    lacBalon(CALM ? 0 : T, s.bly > 0 ? s.bly / 0.3 : 0, lv);
    ctx.restore();
  }
  for (const e of TD.enemies) if (e.szr > 0 && e.hp > 0) lodSniezka(e.x + 8, e.y - TD_EN[e.t].r - 6 - (TD_EN[e.t].fly || 0), 3.4, `rgba(255,255,255,${Math.min(1, 3 * e.szr)})`, CALM ? 0 : 2 * T);
}
Object.assign(SKY_RING, {
  // Zimowa altana: chłodny powiew rozchodzi się po kręgu, na brzegu płatki
  mrozk(g, p) {
    const a = 1 - p,
      r = g.r * popOut(p);
    ogL(`rgba(190,234,252,${0.7 * a})`, 5 * a + 1, () => ctx.arc(g.x, g.y, r, 0, 6.283));
    for (let i = 0; i < 9; i++) lodSniezka(g.x + r * 0.9 * Math.cos(i * 0.698), g.y + r * 0.9 * Math.sin(i * 0.698), 3.6, `rgba(255,255,255,${a})`, 2 * p + i);
  },
  // Burzowy latawiec: smugi wiatru zawijają się do środka gromady
  poryw(g, p) {
    const a = 1 - p,
      r = g.r * (1.1 - 0.75 * popOut(p));
    for (let i = 0; i < 6; i++) {
      const b = i * 1.047 + (CALM ? 0 : 3 * p);
      ogL(`rgba(${i % 2 ? "255,255,255" : "120,205,215"},${0.85 * a})`, 3.4 * a + 0.8, () => ctx.ellipse(g.x, g.y, r * (i % 2 ? 1 : 0.7), 0.75 * r * (i % 2 ? 1 : 0.7), 0, b, b + 0.75));
    }
  },
});
