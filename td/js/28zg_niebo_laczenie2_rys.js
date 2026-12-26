// 28zg_niebo_laczenie2_rys.js — Little Bean Defense: rysunki połączeń wody i ziemi (24q): chb Burzowa chmura, fon Lodowa fontanna, pia Piaskowa burza, ogr Zaczarowany ogród,
// a na mapie wir piasku, lodowy strumień i pnącza. Podstawa i barwy jak u starszych połączonych wież (skyMixTw, 28p).
Object.assign(SKY_MIX_P, {
  chb: { sL: "#A9C8F7", s: "#5F93E6", sD: "#4270C2", sDD: "#325799", b: "#F4C74F", bD: "#D9A531", c: "#8FD3F7", cD: "#4FA8E6", cDD: "#2F7FC8", cL: "#F2FDFF" },
  fon: { sL: "#FFFFFF", s: "#E3F3FA", sD: "#B4DCEB", sDD: "#86BDD6", b: "#4FC4DE", bD: "#2D9DBC", c: "#8FDDF9", cD: "#4FA8E6", cDD: "#2F7FC8", cL: "#F2FDFF" },
  pia: { sL: "#FBE3AE", s: "#EDC271", sD: "#CF9A48", sDD: "#A97631", b: "#3DB39A", bD: "#2A8A76", c: "#FFE48A", cD: "#F6B93A", cDD: "#DB9220", cL: "#FFFBE2" },
  ogr: { sL: "#C9EBA0", s: "#8CCB62", sD: "#62A446", sDD: "#477F33", b: "#FF9CB6", bD: "#E0688A", c: "#FFB0C6", cD: "#F2647F", cDD: "#C23F60", cL: "#FFE3EA" },
});
Object.assign(SKY_TW, {
  // miska z wodą, nad nią burzowa chmura z deszczem i dwoma piorunami
  chb: skyMixTw("chb", (y, lv, anim, charge, t, sd) => {
    const { E, R } = WZ,
      b = 0.8 * Math.sin(2 * t + sd),
      s = 1 + 0.07 * lv;
    E(0, y + 0.4, 11, 3.6, "#325799");
    E(0, y - 0.6, 11, 3.4, "#8FB9F2");
    E(0, y - 0.7, 8.8, 2.4, "#4FB4EE");
    E(-2.4, y - 1.1, 3.6, 0.9, "#CDEFFF");
    for (const [x, q] of [
      [-6, 0],
      [-2, 5],
      [2.4, 2],
      [6.4, 7],
    ])
      wodKropla(x * s, y - 15 + ((q + 11 * t) % 13), 0.9);
    ctx.save();
    ctx.translate(0, y - 23 + b);
    ctx.scale(s, s);
    for (const [x, yy, r] of [
      [-9, 2, 6],
      [9, 2.4, 5.6],
      [0, 3, 7],
      [-4, -4, 7],
      [5, -3, 6.4],
    ])
      ogC(x, yy + 1.2, r, "#3F6FA8");
    for (const [x, yy, r] of [
      [-9, 1.4, 5.6],
      [9, 1.8, 5.2],
      [0, 2, 6.4],
      [-4, -4.6, 6.6],
      [5, -3.6, 6],
    ])
      ogC(x, yy, r, "#6C9BD2");
    for (const [x, yy, r] of [
      [-9.8, -0.6, 3.6],
      [-5, -7, 4.2],
      [4.6, -6, 3.4],
    ])
      ogC(x, yy, r, "#C4DDF5");
    const a = 1 + 0.25 * Math.max(anim, charge);
    groBlysk(-6, 9, 1.15 * a, "#FFF6C4");
    groBlysk(-6, 9, 0.95 * a, "#FFC928");
    groBlysk(7, 8.6, 0.95 * a, "#FFF6C4");
    groBlysk(7, 8.6, 0.78 * a, "#FFC928");
    if (lv >= 2) groBlysk(0.6, 11, 0.75 * a, "#FFC928");
    ctx.restore();
    R(-11, y - 0.2, 22, 1.2, 0.6, "rgba(255,255,255,.35)");
  }),
  // fontanna: dwie misy, pióropusz zamarzniętej wody i kryształ
  fon: skyMixTw("fon", (y, lv, anim, charge, t, sd) => {
    const { E, R } = WZ,
      h = 13 + lv + 4 * Math.max(anim, charge);
    E(0, y + 0.6, 12.5, 4, "#86BDD6");
    E(0, y - 0.8, 12.5, 3.8, "#FFFFFF");
    E(0, y - 0.9, 10.2, 2.8, "#4FB9E8");
    E(-3, y - 1.4, 4, 1, "#CBEFFA");
    R(-2, y - 9, 4, 8.4, 1, "#B4DCEB");
    R(-2, y - 9, 2.2, 8.4, 1, "#FFFFFF");
    E(0, y - 8.8, 7, 2.4, "#86BDD6");
    E(0, y - 9.8, 7, 2.2, "#FFFFFF");
    E(0, y - 9.9, 5.4, 1.5, "#7CC4F5");
    const g = y - 10 - h;
    for (const s of [-1, 1]) {
      ogL("#4FB4EE", 2.6, () => (ctx.moveTo(0, g + 4), ctx.quadraticCurveTo(s * 11, g - 3, s * 12, y - 4)));
      ogL("#DDF5FF", 1.1, () => (ctx.moveTo(0, g + 3.4), ctx.quadraticCurveTo(s * 10.4, g - 3, s * 11.4, y - 5)));
      ogL("#7CC4F5", 2, () => (ctx.moveTo(0, g + 5), ctx.quadraticCurveTo(s * 5.6, g + 1, s * 6, y - 10)));
    }
    skyTwGem(0, g + 1, 5 + 0.4 * lv, 14 + lv, Math.max(anim, 0.6 * charge));
    for (let i = 0; i < 3 + lv; i++) {
      const a = i * 1.4 + 0.5 * t;
      lodSniezka(15 * Math.cos(a), y - 14 + 8 * Math.sin(a * 1.3), 2.2, "#FFFFFF", a);
    }
    for (const s of [-1, 1]) wodKropla(s * 12, y - 3 - ((6 * t + (s > 0 ? 3 : 0)) % 6), 0.7);
  }),
  // dzban, z którego wiruje piaskowy lej
  pia: skyMixTw("pia", (y, lv, anim, charge, t, sd) => {
    const { D, E, R } = WZ;
    ctx.save();
    ctx.translate(0, y);
    D("#B4552E", "M-6 -10C-13 -8 -11 2 -5 2L5 2C11 2 13 -8 6 -10Z");
    D("#DE7C46", "M-6 -10C-13 -8 -11 2 -5 2L1.6 2C5 -2 5 -7 2.4 -10Z");
    D("#F4A871", "M-6.4 -9.4C-11 -7 -9.6 0 -6 1C-7 -3 -7 -6 -4 -9.8Z");
    R(-8.6, -5.4, 17.2, 2, 0.4, "#3DB39A");
    for (const x of [-6, -2, 2, 6]) ogC(x, -4.4, 0.8, "#FFE48A");
    E(0, -10.4, 6.8, 2.2, "#8E3F20");
    ctx.restore();
    const n = 6 + (lv >= 2 ? 1 : 0),
      H = 21 + 1.6 * lv;
    for (let i = 0; i < n; i++) {
      const f = i / (n - 1),
        r = 3 + (10 + 0.8 * lv) * f,
        x = 1.8 * Math.sin(5 * t + i * 0.9 + sd) * (1 - 0.3 * f),
        yy = y - 11 - H * f;
      skyEl(i % 2 ? "#C98F3E" : "#DBA553", x, yy + 1.3, r, 2.9);
      skyEl(i % 2 ? "#FBE3AE" : "#F3CB7E", x, yy, r, 2.5);
    }
    for (let i = 0; i < 6; i++) {
      const a = i * 1.05 + 2.4 * t;
      ogC(15 * Math.cos(a), y - 24 + 9 * Math.sin(2.1 * i), 1 + (i % 2), i % 3 ? "#E0AE5C" : "#FFF3CF");
    }
    // listek porwany przez wir
    ctx.save();
    ctx.translate(11 * Math.cos(1.6 * t + 1), y - 27);
    ctx.rotate(1.6 * t);
    D("#3DB39A", "M-4 0C-2 -3.4 2 -3.4 4 0C2 3.4 -2 3.4 -4 0Z");
    ctx.restore();
  }),
  // kwietna altanka: łuk z pnączy, wielki kwiat i huśtawka pnączy po bokach
  ogr: skyMixTw("ogr", (y, lv, anim, charge, t, sd, w) => {
    const { E, D } = WZ,
      m = ruch(w),
      ro = rCios(m, -0.3, 0.75, 0.1, 0.9, 1), // duży kwiat zamyka się i szeroko rozchyla płatki
      k = 1.3 * Math.sin(1.6 * t + sd);
    E(0, y - 0.4, 12, 3.6, "#477F33");
    E(-1, y - 1.4, 11, 3.2, "#9BD66E");
    for (const s of [-1, 1]) {
      ogL("#8A5A3C", 2.4, () => (ctx.moveTo(s * 9, y - 1), ctx.quadraticCurveTo(s * 11, y - 18, 0, y - 25)));
      ogL("#B9774A", 1, () => (ctx.moveTo(s * 9 - 0.5, y - 1), ctx.quadraticCurveTo(s * 11 - 0.5, y - 18, -0.4, y - 25.4)));
    }
    const lisc = (x, yy, a, z, c, cl) => {
      ctx.save();
      ctx.translate(x, yy);
      ctx.rotate(a + 0.12 * Math.sin(1.8 * t + x + yy));
      ctx.scale(z, z);
      D(c, "M0 0C2 -4 7 -4 9 0C7 3.4 2 3.4 0 0Z");
      D(cl, "M0 0C2 -4 7 -4 9 0Z");
      ctx.restore();
    };
    for (const [x, yy, a, z] of [
      [-9.4, -6, 3.6, 0.8],
      [9.4, -7, -0.4, 0.8],
      [-10, -13, 3.9, 0.9],
      [10, -13.6, -0.8, 0.9],
      [-7, -19.4, 4.2, 0.9],
      [7, -20, -1.1, 0.9],
    ])
      lisc(x, y + yy, a, z, "#3F8F4F", "#7CCB5F");
    // o – jak szeroko rozchylone płatki; każdy kwiat kołysze się po swojemu
    const kw = (x0, y0, r, c, cl, sr, o = 0) => {
      const x = x0 + 0.7 * Math.sin(1.5 * t + y0),
        yy = y0 + 0.4 * Math.sin(1.9 * t + x0),
        b = 0.3 + 0.16 * Math.sin(1.2 * t + x0) + 0.5 * o;
      for (let i = 0; i < 5; i++) ogC(x + r * (1 + o) * Math.cos(i * 1.257 + b), yy + r * (1 + o) * Math.sin(i * 1.257 + b), r * (0.78 + 0.12 * o), c);
      for (let i = 0; i < 5; i++) ogC(x + r * (0.85 + o) * Math.cos(i * 1.257 + b) - 0.3, yy + r * (0.85 + o) * Math.sin(i * 1.257 + b) - 0.4, r * 0.48, cl);
      ogC(x, yy, r * (0.62 + 0.25 * Math.max(0, o)), sr);
    };
    // wielki kwiat w środku i małe na łuku
    ogL("#3F8F4F", 2, () => (ctx.moveTo(0, y - 1), ctx.quadraticCurveTo(k * 2, y - 6, k, y - 11)));
    lisc(0.4, y - 4, -0.5, 0.7, "#3F8F4F", "#7CCB5F");
    lisc(-0.4, y - 4, 3.6, 0.7, "#3F8F4F", "#7CCB5F");
    kw(k, y - 12, 4 + 0.3 * lv, "#F2647F", "#FFB0BC", "#FFD45E", ro);
    kw(0, y - 25.6, 3.4, "#FFC23E", "#FFE9A0", "#E2553F");
    kw(-9.6, y - 16.6, 2.3, "#FFFFFF", "#FFFFFF", "#FFC23E");
    kw(9.8, y - 17, 2.3, "#FF9CB6", "#FFE3EA", "#FFC23E");
    if (lv >= 1) kw(-10.4, y - 3.6, 2.2, "#FF9CB6", "#FFE3EA", "#FFC23E");
    if (lv >= 2) (kw(10.6, y - 4, 2.2, "#FFC23E", "#FFE9A0", "#E2553F"), kw(-5, y - 22.8, 2, "#F2647F", "#FFB0BC", "#FFE07A"));
  }),
});
// ---------- na mapie ----------
// Wiry piasku na drodze
function wiryRys() {
  for (const q of TD.wiry || []) {
    const a = Math.min(1, 5 * q.t, 3 * (q.max - q.t)),
      t = CALM ? 0 : T;
    ctx.globalAlpha = 0.4 * a;
    ogE(q.x, q.y + 3, q.r, q.r * 0.62, "#F3CB7E");
    ctx.globalAlpha = 0.8 * a;
    for (let i = 0; i < 5; i++) {
      const f = i / 4,
        r = 7 + 0.5 * q.r * f,
        x = q.x + 3 * Math.sin(5 * t + i),
        y = q.y - 7 * i;
      skyEl(i % 2 ? "#D3993F" : "#E0AE5C", x, y + 1.6, r, r * 0.27);
      skyEl(i % 2 ? "#FBE3AE" : "#F3CB7E", x, y, r, r * 0.24);
    }
    for (let i = 0; i < 9; i++) {
      const b = i * 0.7 + 3 * t;
      ogC(q.x + q.r * (0.5 + 0.05 * (i % 4) * 2) * Math.cos(b), q.y + 0.6 * q.r * (0.6 + 0.05 * (i % 4)) * Math.sin(b), 2 + (i % 3), i % 2 ? "#FFF3CF" : "#E9BA60");
    }
    ctx.globalAlpha = 1;
  }
}
Object.assign(SKY_RING, {
  // łuk lodowatej wody i rozprysk
  tryk(g, p) {
    const q = Math.min(1, p / 0.35),
      a = 1 - Math.max(0, (p - 0.35) / 0.65),
      mx = (g.x0 + g.x) / 2,
      my = Math.min(g.y0, g.y) - 34;
    ctx.globalAlpha = a;
    for (const [c, w] of [
      ["#3B8FDB", 7],
      ["#8FDDF9", 4.6],
      ["#FFFFFF", 1.8],
    ])
      ogL(c, w * a, () => (ctx.moveTo(g.x0, g.y0), ctx.quadraticCurveTo(mx, my, g.x0 + (g.x - g.x0) * q, g.y0 + (g.y - g.y0) * q)));
    if (q >= 1) {
      const r = g.r * popOut((p - 0.35) / 0.65);
      ctx.globalAlpha = 0.5 * a;
      ogC(g.x, g.y, r, "#BFEBFC");
      ctx.globalAlpha = a;
      for (let i = 0; i < 8; i++)
        i % 2 ? wodKropla(g.x + r * Math.cos(i * 0.785), g.y + r * 0.8 * Math.sin(i * 0.785), 1.2) : lodSniezka(g.x + r * Math.cos(i * 0.785), g.y + r * 0.8 * Math.sin(i * 0.785), 4);
    }
    ctx.globalAlpha = 1;
  },
  // pnącza owijają stwora
  pnac(g, p) {
    const k = Math.min(1, 6 * p) * Math.min(1, 5 * (1 - p));
    for (const s of [-1, 1]) {
      ogL("#3F8F4F", 3, () => (ctx.moveTo(g.x + s * 13, g.y + 8), ctx.bezierCurveTo(g.x + s * 17, g.y - 8 * k, g.x - s * 6, g.y - 4 * k, g.x + s * 6, g.y + 6 - 20 * k)));
      ogL("#7CCB5F", 1.2, () => (ctx.moveTo(g.x + s * 13, g.y + 7), ctx.bezierCurveTo(g.x + s * 16, g.y - 8 * k, g.x - s * 6, g.y - 5 * k, g.x + s * 6, g.y + 5 - 20 * k)));
      if (k > 0.6) (ogC(g.x + s * 13, g.y - 1, 2.8, "#F2647F"), ogC(g.x + s * 13 - 0.4, g.y - 1.4, 1.4, "#FFE07A"));
    }
  },
});
