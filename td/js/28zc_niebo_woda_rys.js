// 28zc_niebo_woda_rys.js — Little Bean Defense: rysunki wież wody (24l): des, mus, akw, ban, a na mapie mokry stwór, bańka, fala Muszli i strumień Akwarium.
// Szkice przyjęte 25.12.2026: docs/narzedzia/lbd_szkice_zywiolow.js i lbd_szkice_wiez.js. Wspólne dla wody i ziemi: pędzle WZ, wzWieza, wzDol (też 28zd).
const WZ_PAM = new Map(); // ścieżki SVG liczone raz
const wzP = (d) => WZ_PAM.get(d) || (WZ_PAM.size > 900 && WZ_PAM.clear(), WZ_PAM.set(d, new Path2D(d)), WZ_PAM.get(d));
// R – prostokąt, C – koło, E – elipsa, P – wielokąt, D – ścieżka, L – linia, W – rysuj tylko w środku kształtu
const WZ = {
  R: ogR,
  C: ogC,
  E: ogE,
  P: (c, ...p) => skyEnPoly(c, p.flat()),
  D: (c, d) => ((ctx.fillStyle = c), ctx.fill(wzP(d))),
  L(c, w, d) {
    ctx.strokeStyle = c;
    ctx.lineWidth = w;
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.stroke(typeof d === "string" && !/\.\d{3}/.test(d) ? wzP(d) : new Path2D(d));
    ctx.lineCap = "butt";
    ctx.lineJoin = "miter";
  },
  W(d, f) {
    ctx.save();
    ctx.clip(wzP(d));
    f();
    ctx.restore();
  },
};
const WZ_K = 1.1; // powiększenie jak na przyjętych szkicach
// Wieża ze szkicu: rys(lv, t, an, w) – rysunek, ob(x, y, i) – drobiazg krążący na 4. poziomie, y – wysokość; bez ob nic nie krąży (olbrzym, 28zk)
function wzWieza(rys, y, ob) {
  return (x0, y0, lv, anim, charge, w) => {
    const t = CALM ? 0 : T + (x0 % 7),
      k = WZ_K * [1, 1.05, 1.11, 1.15][lv];
    ctx.save();
    ctx.translate(x0, y0);
    ctx.scale(k, k);
    if (lv >= 3 && ob) ogKraza(y, 19, t, false, ob);
    rys(lv, t, CALM ? 0 : rAn(w, anim), w, charge || 0);
    if (lv >= 3 && ob) ogKraza(y, 19, t, true, ob);
    ctx.restore();
  };
}
// Wieże z własną podstawą (Deszczowa, Różana, Moździerz; TW_BAZA, 28zm): barwy pal, bok(x, y, s) – towarzysz przy podstawie. wzDol oddaje wysokość wierzchu.
const WZ_PAL = {
  kobalt: { sL: "#8FB4F7", s: "#4C7FE6", sD: "#3862C0", sDD: "#2A4C9B", b: "#F4C74F", bD: "#D9A531" },
  miod: { sL: "#FFE08A", s: "#F6BC33", sD: "#D99A1E", sDD: "#B57B12", b: "#FFFFFF", bD: "#F0E3C8" },
  limonka: { sL: "#D3EC85", s: "#A6CE3B", sD: "#82A92A", sDD: "#658620", b: "#F4C74F", bD: "#D9A531" },
};
const WZ_PH = [9, 12, 15, 16],
  WZ_G = [1, 1.12, 1.25, 1.32]; // głowica rośnie z poziomem
function wzDol(k, lv, bok) {
  const top = -6 - WZ_PH[lv];
  if (lv >= 2) bok(4.5, -3, 0.8);
  TW_BAZA[k](lv, top);
  if (lv >= 1) (bok(-9, 0, lv >= 2 ? 1 : 0.8), bok(9, 0, lv >= 2 ? 0.95 : 0.75));
  return top;
}
// rys(lv, t, an) w barwach pal; krążące drobiazgi i skala SKY_TW_K jak u starszych wież
function wzFilar(pal, rys, ob) {
  return (x0, y0, lv, anim, charge, w) => {
    const t = CALM ? 0 : T + (x0 % 7),
      old = SKY_TWC,
      y = -WZ_PH[lv] - 15;
    ctx.save();
    ctx.translate(x0, y0);
    ctx.scale(SKY_TW_K, SKY_TW_K);
    SKY_TWC = WZ_PAL[pal];
    if (lv >= 3) ogKraza(y, 17, t, false, ob);
    rys(lv, t, CALM ? 0 : rAn(w, anim), w);
    if (lv >= 3) ogKraza(y, 17, t, true, ob);
    SKY_TWC = old;
    ctx.restore();
  };
}
function wodKropla(x, y, s, c) {
  ctx.fillStyle = c || "#4FB4EE";
  ctx.beginPath();
  ctx.moveTo(x, y - 3.6 * s);
  ctx.quadraticCurveTo(x + 3 * s, y + 0.4 * s, x, y + 1.8 * s);
  ctx.quadraticCurveTo(x - 3 * s, y + 0.4 * s, x, y - 3.6 * s);
  ctx.fill();
  ogC(x - 0.6 * s, y, 0.55 * s, "#E4F7FF");
}
function wodBanka(x, y, r) {
  if (r < 0.5) return;
  ogC(x, y, r, "rgba(150,222,246,.55)");
  ogC(x - r * 0.12, y - r * 0.12, r * 0.8, "rgba(225,247,255,.6)");
  ogL("#FF9FC6", r * 0.13, () => ctx.arc(x, y, r * 0.88, -0.2, 1.45));
  ogL("#FFD76A", r * 0.11, () => ctx.arc(x, y, r * 0.88, 1.95, 2.95));
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.ellipse(x - r * 0.4, y - r * 0.45, r * 0.32, r * 0.17, -0.7, 0, 6.283);
  ctx.fill();
}
// ---------- Deszczowa: przechylona konewka, z sitka lecą krople; przy podlewaniu przechyla się mocniej ----------
SKY_TW.des = wzFilar(
  "kobalt",
  (lv, t, an, w) => {
    const { R, C, E } = WZ,
      m = ruch(w),
      le = rCios(m, 0, 1, 0.14, 0.62), // jak mocno leje
      top = wzDol("des", lv, (x, y, s) => {
        R(x - 0.5 * s, y - 5 * s, s, 5 * s, 0.3, "#57B26A");
        for (let i = 0; i < 5; i++) C(x + 2 * s * Math.cos(i * 1.257), y - 6 * s + 2 * s * Math.sin(i * 1.257), 1.3 * s, "#FFFFFF");
        C(x, y - 6 * s, 1.2 * s, "#F4C74F");
      }),
      k = WZ_G[lv];
    ctx.save();
    ctx.translate(-2, top - 7.5 * k);
    ctx.scale(k, k);
    ctx.rotate(0.28 + 0.02 * Math.sin(1.3 * t) + rCios(m, -0.2, 0.36, 0.14, 0.62, 1));
    ogL("#D9A531", 1.8, () => ctx.ellipse(-6.5, 0, 4.5, 5, 0, 1.2, 5.1));
    skyEnPoly("#C9DDF5", [4, 3.5, 13, -5, 14.6, -3.2, 4, 7]);
    R(-6, -5.5, 12, 12.5, 2.4, "#DCEBFB");
    R(-6, -5.5, 4.4, 12.5, 2.2, "#FFFFFF");
    R(3, -5.5, 3, 12.5, 1.5, "#B4CDEB");
    R(-6, 3.6, 9, 1.7, 0.2, "#F4C74F");
    R(3, 3.6, 3, 1.7, 0.2, "#D9A531");
    R(-6.8, -6.8, 13.6, 2.2, 1, "#F4C74F");
    ctx.translate(14.4, -4.8);
    ctx.rotate(0.8);
    E(0, 0, 1.6, 3.6, "#D9A531");
    E(0.6, 0, 1.1, 2.9, "#FFE48A");
    ctx.restore();
    for (const [x, y, s] of [
      [13, 2, 1],
      [17, 6, 0.85],
      [12, 10, 0.8],
      [18, 14, 1],
    ])
      wodKropla(x * k * 0.93, top - 7.5 * k + 2 + ((y + 9 * t) % 14), s * 0.9 * (1 + 0.45 * le));
    // przy podlaniu z sitka chlusta gęsta struga
    for (let i = 0; i < 6 && le > 0.05; i++) {
      const q = (i / 6 + 2.6 * t) % 1;
      wodKropla((12.5 + 9 * q + 1.6 * (i % 3)) * k * 0.93, top - 6 * k + 20 * q * q, 1.15 * le);
    }
  },
  (x, y) => wodKropla(x, y, 1.1),
);
// ---------- Muszla: przed falą perła jaśnieje ----------
SKY_TW.mus = wzWieza(
  (lv, t, an, w) => {
    const { R, C, E, D, L, W } = WZ,
      { g: G } = OG,
      m0 = ruch(w),
      swit = Math.max(rE(m0.z), rCios(m0, 0, 1, 0.05, 0.7)) + 0.12 + 0.12 * Math.sin(1.5 * t),
      // muszla oddycha, przed falą się przymyka, a przy fali rozkłada szeroko
      ot = 0.012 * Math.sin(1.5 * t) + rCios(m0, -0.2, 0.13, 0.08, 0.7, 1);
    E(0, -1.4, 13, 4.4, "#D9A56A");
    E(-0.6, -2.4, 12, 3.6, "#F6D79C");
    E(-3, -3, 6, 1.6, "#FFEBC4");
    if (lv >= 1)
      for (const [x, y] of [
        [-6.5, 0.6],
        [0, 1.3],
        [6.5, 0.6],
      ])
        C(x, y, 1.5, G);
    if (lv >= 2) {
      C(-14, -5, 2.6, "#CFE6F2");
      C(-14.3, -5.4, 2.1, "#FFFFFF");
    }
    C(9, -3.6, 1.7, "#FF8FA0");
    C(-10, -3.2, 1.3, "#7ADBD2"); // muszelki w piasku
    ctx.save();
    ctx.translate(0, -5);
    ctx.scale(1 + 1.3 * ot, 1 + ot);
    ctx.translate(0, 5);
    const m = "M0 -5C-9 -5 -17 -14 -15.5 -23C-14.5 -29 -10 -30.5 -7.5 -29C-5.5 -33 -2.5 -34.5 0 -33C2.5 -34.5 5.5 -33 7.5 -29C10 -30.5 14.5 -29 15.5 -23C17 -14 9 -5 0 -5";
    D("#E0607A", m);
    W(m, () => {
      D("#FF8A98", "M0 -5C-9 -5 -17 -14 -15.5 -23L-14 -36L5 -36C6 -24 4 -12 0 -5");
      D("#FFB3B4", "M0 -5C-9 -5 -17 -14 -15.5 -23L-14 -36L-6 -36C-8 -24 -5 -12 0 -5");
      for (const [a, b] of [
        [-11.5, -27],
        [-4, -31],
        [4, -31],
        [11.5, -27],
      ])
        L("rgba(190,60,95,.55)", 1, `M0 -5Q${a * 0.9} ${b * 0.55} ${a} ${b - 3}`);
    });
    ctx.restore();
    R(-5.4, -7.4, 10.8, 4, 1.8, "#E0607A");
    R(-5.4, -7.4, 7, 4, 1.8, "#FF9FA8");
    if (swit > 0) C(0, -15, 5 + 4.4 * swit, `rgba(255,255,255,${0.55 * Math.min(1, swit)})`);
    C(0, -14.5, 5, "#CFE6F2");
    C(-0.5, -15, 4.3, "#F4FBFF");
    C(-1.8, -16.6, 1.5, "#FFFFFF"); // perła
    D("#3B8FDB", "M9 0C13 -1 15 -5 14.5 -9C18.5 -13 25 -10 24 -5C22.6 -7.4 19.6 -7.4 19 -4.6C18.5 -1.6 22 0.6 26 0.4C23 3 12 3.6 9 0");
    D("#7CC4F5", "M11.5 0C15 -1.4 16.4 -5 16 -8.4C19 -11.4 23.6 -9.4 23.4 -6.8C20.8 -8.6 18 -7 17.6 -4.4C17.3 -1.8 19 0.6 21.5 1.2C18 2 14 1.6 11.5 0");
    for (const [x, y, r] of [
      [23.8, -8.4, 1.2],
      [21, -10.8, 1.3],
      [17.4, -10.6, 1.1],
    ])
      C(x, y, r, "#FFFFFF");
  },
  -20,
  (x, y) => (ogC(x, y, 2.4, "#CFE6F2"), ogC(x - 0.4, y - 0.4, 1.9, "#FFFFFF")),
);
// ---------- Akwarium: rybka pływa w kuli, na 4. poziomie są dwie; przed strzałem nabiera wody i pluje nią przez rurkę ----------
const akwRurka = (a) => [9 * Math.cos(a), -37 + 3.4 * Math.sin(a)]; // wylot rurki obróconej w stronę a
SKY_TW.akw = wzWieza(
  (lv, t, an, w) => {
    const { R, C, E, D, L, W } = WZ,
      { g: G, gD: GD } = OG,
      m = ruch(w),
      st = rStr(m),
      nab = rCios(m, 1, -0.5, 0.06, 0.5, 1), // rybka nabiera wody, a potem ją wypluwa
      [rx, ry] = akwRurka(m.kat);
    const ryba = (s, dx, dy) => {
      ctx.save();
      ctx.translate(dx + 1.2 * Math.sin(1.1 * t + dx), dy - 17 + 0.8 * Math.sin(1.7 * t + dx) - 3 * rE(m.z));
      ctx.rotate(-0.5 * rE(m.z) * st);
      ctx.scale(s * st * (1 + 0.1 * nab), s * (1 + 0.32 * nab));
      ctx.translate(0, 17);
      D("#F0672E", "M-4.6 -17L-11 -21.6C-9.4 -18.6 -9.4 -15.6 -11 -12.6Z");
      E(1, -17, 6.8, 4.8, "#F7812F");
      E(0.6, -18, 5.4, 3.1, "#FFB04A");
      D("#F0672E", "M-1 -21.4C0 -25 4 -24.6 4.6 -21Z");
      C(4.3, -18, 1.5, "#FFFFFF");
      C(4.7, -18, 0.85, "#3B3060");
      D("#F0672E", "M-0.6 -16.4C-2.4 -13.6 0.4 -12.6 2 -14.8Z");

      ctx.restore();
    };
    R(-9.5, -4, 19, 5, 2, "#C7642F");
    R(-9.5, -4, 19, 2.2, 1.1, "#F2A05C");
    R(-6.6, -7.4, 13.2, 4, 1.6, "#E58342");
    R(-6.6, -7.4, 5, 4, 1.6, "#F9BA7E");
    const k = "M-6.5 -32.6C-19 -27 -17 -7.6 0 -7.2C17 -7.6 19 -27 6.5 -32.6Z";
    D("#CBEFFA", k);
    W(k, () => {
      R(-18, -25.5, 36, 20, 0, "#4FB9E8");
      D("#2F93D0", "M4 -25.5C12 -20 10 -10 2 -6L18 -6L18 -25.5Z");
      R(-18, -25.6, 36, 1.5, 0, "#A8E4F8");
      E(0, -7.4, 14, 3.4, "#F3D9A0");
      L("#2FA36B", 1.7, "M-8.5 -8C-11 -12 -6 -14 -8.6 -19");
      L("#5CCB8B", 1.5, "M8.6 -8C11 -11 6.6 -13 8.6 -16.5");
    });
    ryba(1, 0, 0);
    if (lv >= 3) ryba(0.55, 5, 5.6);
    E(0, -32.6, 7.6, 2.3, "#FFFFFF");
    E(0, -32.4, 5.8, 1.4, "#7FD0EE");
    D("rgba(255,255,255,.8)", "M-10.6 -26C-13.4 -22.6 -13.6 -18 -12.2 -14.6C-11.8 -19 -11.4 -22.4 -8.8 -26.4Z");
    if (lv >= 1) (R(-9.8, -1.4, 19.6, 1.8, 0.8, G), R(4, -1.4, 5.8, 1.8, 0.8, GD));
    if (lv >= 2) {
      L("#F0628A", 1.7, "M-13 0L-13 -7M-13 -3.4L-15.6 -6M-13 -4.6L-10.8 -7.4");
      L("#F0628A", 1.7, "M13 0L13 -6M13 -2.6L15.4 -5");
      C(-3, -28, 1, "#FFFFFF");
      C(3, -29.6, 0.8, "#FFFFFF");
    }
    // rurka obraca się do stwora; w spoczynku leci z niej łuk wody, przy zamachu woda wraca do rybki
    const lej = m.od < 0.3 ? 0 : (1 - rE(m.z)) * rE((m.od - 0.3) / 0.25),
      od = rCios(m, 0, -2.4, 0.05, 0.3);
    if (lej > 0.02) {
      const a = 14 * st * lej,
        q = (u) => [rx + a * u, ry - 7 * u + (3 + 13 * lej) * u * u];
      ogL("#3B9BE0", 3 * lej, () => [0, 0.25, 0.5, 0.75, 1].forEach((u) => ctx.lineTo(...q(u))));
      ogL("#A8E4F8", 1.2 * lej, () => [0, 0.25, 0.5, 0.75, 1].forEach((u) => ctx.lineTo(...q(u))));
      const [kx, ky] = q(1);
      wodKropla(kx + 1.5 * st, ky + 4 + 3 * Math.sin(2 * t), 1.1 * lej);
    }
    const [dx, dy] = [rx * 0.12 * od, 0.12 * od * (ry + 31)];
    ogL(GD, 3.6, () => (ctx.moveTo(0, -31.6), ctx.quadraticCurveTo(dx, -38, rx + dx, ry + dy)));
    ogL("#FFE48A", 1.5, () => (ctx.moveTo(-0.5, -32.4), ctx.quadraticCurveTo(dx - 0.5, -38.8, rx + dx - 0.4 * st, ry + dy - 0.8)));
    C(rx + dx, ry + dy, 2.5, G);
    C(rx + dx, ry + dy, 1.3, "#3B9BE0");
  },
  -20,
  (x, y) => wodKropla(x, y, 1.2),
);
// ---------- Bańki mydlane: wiaderko z pianą i kółko do baniek ----------
SKY_TW.ban = wzWieza(
  (lv, t, an, w) => {
    const { R, C, E, D, L } = WZ,
      { g: G, gD: GD } = OG,
      m = ruch(w);
    E(0, -1, 11, 3.8, "#1D7F7A");
    D("#2FB3A6", "M-10 -1.6L-8.4 -14L8.4 -14L10 -1.6C6 1.4 -6 1.4 -10 -1.6");
    D("#7FE0CF", "M-10 -1.6L-8.4 -14L-3.6 -14L-4.6 0.5C-7 0.2 -9 -0.6 -10 -1.6");
    D("#1F958C", "M10 -1.6L8.4 -14L4 -14L5 0.4C7.4 0.1 9 -0.6 10 -1.6");
    R(-9.8, -8.6, 13, 2.4, 0.6, "#FFE07A");
    R(3.2, -8.6, 6.2, 2.4, 0.6, GD);
    E(0, -14, 9.4, 3, "#FFFFFF");
    for (const [x, y, r] of [
      [-7, -15, 3],
      [-2.6, -16.6, 3.6],
      [2.8, -16, 3.3],
      [7, -14.8, 2.8],
    ])
      (C(x, y, r, "#DFF3FA"), C(x - 0.5, y - 0.6, r * 0.8, "#FFFFFF"));
    L("#E84C7F", 2, "M4 -15L8.6 -29");
    L("#E84C7F", 2.2, "M8.8 -29.4A5.6 5.6 0 1 1 9 -29.4");
    L("#FF9DBE", 0.8, "M4.6 -15.6L8.4 -27.8");
    if (lv >= 1) (R(-9.4, -13.4, 13, 1.8, 0.8, G), R(3.6, -13.4, 5.8, 1.8, 0.8, GD));
    const f = (q) => 1.3 * Math.sin(1.5 * t + q),
      br = rE(m.z);
    // w kółku rośnie bańka, drży i odrywa się w stronę stwora
    ogC(8.9, -35, 5, "rgba(200,240,255,.35)");
    if (br > 0.02)
      bjO(8.9 + 5 * br * Math.cos(m.kat), -35 + 2 * br * Math.sin(m.kat), 0, 1, () => {
        const d = 0.09 * br * Math.sin(24 * t);
        ctx.scale(1 + d, 1 - d);
        wodBanka(0, 0, 2 + 5 * br);
      });
    wodBanka(-8.5, -29 + f(0), 7.6);
    wodBanka(20, -26 + f(2), 5);
    wodBanka(-17.5, -18.5 + f(4), 3.4);
    wodBanka(1.5, -43 + f(1), 3.6);
    if (lv >= 2) {
      wodBanka(17, -39 + f(3), 3.2);
      wodBanka(-18, -38 + f(5), 2.8);
    }
  },
  -22,
  (x, y) => wodBanka(x, y, 2.8),
);

// ---------- na mapie ----------
const banLift = (e) => 13 * Math.min(1, 5 * e.ban, 5 * (e.banM - e.ban)) + (CALM ? 0 : 1.5 * Math.sin(4 * T + e.ph));
function banStwor(e, x, y, r) {
  wodBanka(x, y, r * 1.55 + 2);
}
function mokStwor(x, y, r, ph) {
  for (let i = 0; i < 2; i++) {
    const p = CALM ? 0.4 : (0.9 * T + ph + i * 0.5) % 1;
    ctx.globalAlpha = 1 - 0.7 * p;
    wodKropla(x + (i ? 0.75 : -0.6) * r, y + r * (0.1 + 0.9 * p), 0.85);
  }
  ctx.globalAlpha = 1;
}
TD_LOT_RYS.ban = (s) => {
  const [x, y] = rchLot(s),
    d = CALM ? 0 : 0.07 * Math.sin(7 * T + s.ph);
  bjO(x, y - 4 + (CALM ? 0 : 1.5 * Math.sin(5 * T + s.ph)), 0, 1, () => {
    ctx.scale(1 + d, 1 - d);
    wodBanka(0, 0, 8.4);
  });
};
// Fala: niebieski grzbiet w poprzek drogi, z pianą; na końcu drogi blednie
function falaRys() {
  for (const f of TD.fale || []) {
    const a = Math.min(1, (f.d - f.kon) / 40 + 0.15),
      b = CALM ? 0 : 1.2 * Math.sin(12 * T);
    ctx.save();
    ctx.translate(f.x, f.y + 4);
    ctx.rotate(f.a);
    ctx.globalAlpha = a;
    WZ.D("rgba(120,196,245,.4)", "M8 -21C-6 -17 -26 -13 -34 0C-26 13 -6 17 8 21Z");
    WZ.D("#3B8FDB", "M4 -23C17 -15 17 15 4 23C-5 14 -5 -14 4 -23Z");
    WZ.D("#7CC4F5", "M4 -20C11 -13 11 13 4 20C-2 12 -2 -12 4 -20Z");
    for (const [x, y, r] of [
      [6, -19, 3],
      [11.6, -12, 3.4],
      [14, -4, 3.8],
      [14, 5, 3.6],
      [11.4, 12.6, 3.3],
      [6, 19, 2.8],
    ])
      ogC(x + b * (r > 3.3 ? 1 : -1), y, r, "#FFFFFF");
    ctx.restore();
  }
}
Object.assign(SKY_RING, {
  // deszcz w zasięgu Deszczowej
  desz(g, p) {
    ctx.globalAlpha = 0.24 * Math.min(1, 6 * p) * (1 - p);
    ogC(g.x, g.y, g.r, "#5FB3F0");
    for (let i = 0; i < 26; i++) {
      const a = i * 2.4,
        r = g.r * Math.sqrt((i + 0.5) / 26),
        q = 1.9 * p - 0.034 * i, // każda kropla spada raz i pluska
        k = (q - 0.62) / 0.38,
        x = g.x + r * Math.cos(a),
        y = g.y + r * Math.sin(a);
      if (q <= 0 || q >= 1) continue;
      if (CALM || k > 0) {
        const z = CALM ? 0.5 : k;
        ctx.globalAlpha = 1 - z;
        ogL("#E3F5FF", 1.7, () => ctx.ellipse(x, y, 2 + 6 * z, 1 + 3 * z, 0, 0, 6.283));
        for (const s of [-1, 0, 1]) ogC(x + 6 * s * z, y - 9 * Math.sin(Math.PI * Math.min(1, z + 0.12)) * (s ? 0.7 : 1), 1.3, "#8FD3F7");
      } else {
        const h = 40 * (1 - q / 0.62);
        ctx.globalAlpha = Math.min(0.95, 8 * q);
        ogL("rgba(190,230,252,.8)", 1.4, () => (ctx.moveTo(x, y - h - 13), ctx.lineTo(x, y - h - 4)));
        wodKropla(x, y - h, 1.25);
      }
    }
    ctx.globalAlpha = 1;
  },
  // strumień Akwarium
  stru(g, p) {
    const q = Math.min(1, p / 0.3),
      a = 1 - Math.max(0, (p - 0.3) / 0.7),
      x = g.x + (g.x2 - g.x) * q,
      y = g.y + (g.y2 - g.y) * q;
    for (const [c, w] of [
      ["59,143,219", 9],
      ["124,196,245", 6],
      ["240,251,255", 2.4],
    ])
      ogL(`rgba(${c},${0.9 * a})`, w * (0.4 + 0.6 * a), () => (ctx.moveTo(g.x, g.y), ctx.lineTo(x, y)));
    ctx.globalAlpha = a;
    for (let i = 0; i < 6; i++) wodKropla(x + (5 + 9 * p) * Math.cos(i * 1.05), y + (4 + 8 * p) * Math.sin(i * 1.05), 1);
    ctx.globalAlpha = 1;
  },
  // pęknięta bańka i mała bańka z „Drobnych baniek”
  pluk(g, p) {
    ogL(`rgba(120,205,240,${1 - p})`, 2.4 * (1 - p) + 0.6, () => ctx.arc(g.x, g.y, g.r * (0.4 + 0.6 * popOut(p)), 0, 6.283));
    ctx.globalAlpha = 1 - p;
    for (let i = 0; i < 7; i++) {
      const a = i * 0.9,
        r = g.r * (0.35 + 0.65 * popOut(p));
      ogC(g.x + r * Math.cos(a), g.y + r * Math.sin(a), 2.4 * (1 - p) + 0.6, i % 2 ? "#FF9FC6" : "#DFF6FF");
    }
    ctx.globalAlpha = 1;
  },
  banl: (g, p) => wodBanka(g.x + (g.x2 - g.x) * p, g.y + (g.y2 - g.y) * p - 8 * Math.sin(Math.PI * p), 4),
});
