// 28s_niebo_ozdoby4.js — Little Bean Defense, mapa 2: ozdoby zaprojektowane pod widok 3/4 (podstawy i dachy to elipsy, światło z lewej u góry).
// Budowle są kremowe jak droga, dachy, piwonie i drzewo różowe – jasny fiolet na ziemi mają tylko kręgi („tu stawiasz wieżę”), żółte są tylko drobne środki. Barwy w OZ, styl planszy w TS (28r).
// Każda funkcja rysuje wokół (0,0) = środek podstawy; wpisane do SKY_DECO, ustawienie w TP.big (28r).
const OZ = {
  st: "#F6EEDF",
  stL: "#FFFAF0",
  stD: "#DFD1BC",
  stDD: "#BFAEB2",
  rf: "#F095AC",
  rfL: "#F9B7C5",
  rfLL: "#FFD9DF",
  rfD: "#D9738F",
  rfDD: "#B5557A",
  gl: "#CFE4FF",
  wa: "#7DBBF2",
  waL: "#B9DEFB",
  waD: "#5597DD",
  puch: ["#DB8FAF", "#F2B3C8", "#FBD3DF", "#FFF1F4"],
  piw: [
    ["#D66C8E", "#EE92AC", "#FAB8C7", "#FFDDE3"],
    ["#D9BFD6", "#F3E1EC", "#FFF5FA", "#FFFFFF"],
  ],
};
const OZ_ROZ = Object.assign({}, OZ); // barwy podstawowe; styl mapy może je podmienić (TS.oz)
// walec widziany z ukosa: ściana o wysokości h i jasny wierzch; y – poziom dolnej krawędzi
function ozWalec(y, rx, ry, h, side, sideD, top) {
  const g = ctx.createLinearGradient(-rx, 0, rx, 0);
  g.addColorStop(0, side);
  g.addColorStop(0.45, side);
  g.addColorStop(1, sideD);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(0, y, rx, ry, 0, 0, Math.PI);
  ctx.lineTo(-rx, y - h);
  ctx.ellipse(0, y - h, rx, ry, 0, Math.PI, 0, true);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = top;
  ell(0, y - h, rx, ry);
}
function ozLinia(c, w, f) {
  ctx.strokeStyle = c;
  ctx.lineWidth = w;
  ctx.lineCap = "round";
  ctx.beginPath();
  f();
  ctx.stroke();
}
// Olbrzymi dmuchawiec w szklarni i krzewy przed nim. Całość jest ruchoma (28u), w rysunku stałym jej nie ma:
// łodyga podzielona na część stałą i ruchomą rozjeżdżała się na wietrze i wyglądała na złamaną (uwaga użytkowniczki, 25.12.2026).
// w – wychylenie, q – wielkość kwiatu (rośnie przed „puchem”, 35), s – skala do obrazków w pamięci
function ozDmuch(w, q, s) {
  const x = -2.1 * w;
  for (const [c, l, d] of [
    [TS.stem[2], 5.5, 0],
    [TS.stem[1], 2.6, -1],
  ])
    ozLinia(c, l, () => {
      ctx.moveTo(1 + d, -5);
      ctx.quadraticCurveTo(3 + d, -24, x + d, -44);
    });
  ctx.save();
  ctx.translate(x, -48);
  ctx.rotate(-0.05 * w);
  ctx.scale(q, q);
  dmSprite("ozDmuchK", s, [-28, -28, 28, 28], () => dmHead(0, 0, 22));
  ctx.restore();
  dmSprite("ozDmuchP", s, [-34, -26, 40, 6], () => {
    ctx.beginPath();
    ctx.rect(-47, -40, 94, 27);
    ctx.ellipse(0, -13, 47, 17, 0, 0, Math.PI);
    ctx.clip(); // cienie krzewów nie wychodzą poza szkło
    dmIn(-6, 0, 0.5, 0, () => tpKrz(2, 3));
    dmIn(12, 1, 0.42, 0, () => tpKrz(2, 7));
  });
}
// przednie żebra i obręcz kopuły
function ozZebra() {
  const R = 47,
    r = 17,
    y0 = -13,
    H = 70;
  for (const k of [0.5, 1.2, 1.94, 2.64])
    for (const [c, w] of [
      [OZ.stDD, 3],
      [OZ.stL, 1.9],
    ])
      ozLinia(c, w, () => {
        const x = R * Math.cos(k),
          y = y0 + r * Math.sin(k);
        ctx.moveTo(x, y);
        ctx.bezierCurveTo(x, y - H * 0.72, x * 0.62, y0 - H - 5, 0, y0 - H - 7);
      });
  ozLinia(OZ.stL, 2.2, () => ctx.ellipse(0, y0 - 38, 42.4, 12, 0, 0.12, Math.PI - 0.12));
  ozLinia(OZ.stL, 3.6, () => ctx.ellipse(0, y0 + 0.4, R, r, 0, 0, Math.PI)); // dolna obręcz przykrywa końce żeber
}
// Szklarnia: kopuła ze szkła, w środku olbrzymi dmuchawiec – bohater mapy
function ozSzklarnia() {
  const R = 47,
    r = 17,
    y0 = -13,
    H = 70;
  ozWalec(0, 58, 21.5, 5, OZ.stD, OZ.stDD, OZ.st);
  ozWalec(-5, 51, 18.5, 8, OZ.st, OZ.stD, OZ.stL);
  ctx.fillStyle = TS.bed[0];
  ell(0, y0, R - 2, r - 1);
  const dome = () => {
      ctx.moveTo(-R, y0);
      ctx.bezierCurveTo(-R, y0 - H * 0.72, -R * 0.62, y0 - H - 5, 0, y0 - H - 7);
      ctx.bezierCurveTo(R * 0.62, y0 - H - 5, R, y0 - H * 0.72, R, y0);
      ctx.ellipse(0, y0, R, r, 0, 0, Math.PI);
    },
    rib = (k, c, w, front) =>
      ozLinia(c, w, () => {
        const x = R * Math.cos(k),
          y = y0 + (front ? 1 : -1) * r * Math.sin(k);
        ctx.moveTo(x, y);
        ctx.bezierCurveTo(x, y - H * 0.72, x * 0.62, y0 - H - 5, 0, y0 - H - 7);
      });
  ctx.fillStyle = "rgba(214,232,255,.72)";
  ctx.beginPath();
  dome();
  ctx.fill();
  for (const k of [0.75, 1.57, 2.39]) rib(k, "rgba(255,255,255,.55)", 1.6, false);
  // wnętrze: niska zieleń z tyłu; dmuchawiec i krzewy przed nim – ozDmuch (28u)
  ctx.save();
  ctx.beginPath();
  dome();
  ctx.clip(); // krzewy i ich cienie nie wychodzą poza szkło
  dmIn(-20, -8, 0.6, 0, () => tpKrz(1, 2));
  dmIn(21, -7, 0.6, 0, () => tpKrz(1, 5));
  ctx.restore();
  // szkło z przodu: błękitny cień z prawej, odblask z lewej, żebra i obręcze
  ctx.save();
  ctx.beginPath();
  dome();
  ctx.clip();
  const g = ctx.createLinearGradient(-R, 0, R, 0);
  g.addColorStop(0, "rgba(255,255,255,.28)");
  g.addColorStop(0.4, "rgba(255,255,255,0)");
  g.addColorStop(1, "rgba(120,140,230,.4)");
  ctx.fillStyle = g;
  ctx.fillRect(-R, y0 - H - 10, 2 * R, H + 40);
  ctx.fillStyle = "rgba(255,255,255,.6)";
  ctx.beginPath();
  ctx.moveTo(-37, -28);
  ctx.quadraticCurveTo(-37, -58, -18, -75);
  ctx.quadraticCurveTo(-29, -55, -30, -27);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ozLinia(OZ.stL, 2.2, () => dome());
  ozZebra();
  ozWalec(y0 - H - 5, 9, 3.4, 5, OZ.rf, OZ.rfD, OZ.rfL);
  ctx.fillStyle = DM.core;
  circ(0, y0 - H - 14, 4);
  ctx.fillStyle = DM.coreL;
  circ(-1.2, y0 - H - 15.2, 1.7);
}
// Dach-kwiat: płatki od czubka do falistego okapu
function ozPlatki(y, rx, ry, h, n) {
  const P = [...Array(n).keys()].map((i) => ((i + 0.5) / n) * 2 * Math.PI).sort((a, b) => Math.sin(a) - Math.sin(b));
  ctx.fillStyle = OZ.rfDD;
  ell(0, y + 2, rx * 0.95, ry * 0.95);
  for (const a of P) {
    const w = Math.PI / n,
      e = (b, k) => [Math.cos(b) * rx * k, y + Math.sin(b) * ry * k],
      A = e(a - w, 0.97),
      B = e(a + w, 0.97),
      M = e(a, 1.13),
      pet = (c, q) => {
        const mix = (p) => [M[0] * (1 - q) * 0.8 + p[0] * q, (y + (M[1] - y) * 0.8) * (1 - q) + p[1] * q],
          a1 = mix(A),
          b1 = mix(B),
          m = mix(M);
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.moveTo(0, y - h);
        ctx.quadraticCurveTo(a1[0] * 0.72, a1[1] - h * 0.62, a1[0], a1[1]);
        const u = [(m[0] - (a1[0] + b1[0]) / 2) * 1.33, (m[1] - (a1[1] + b1[1]) / 2) * 1.33 + 1.5];
        ctx.bezierCurveTo(a1[0] + u[0], a1[1] + u[1], b1[0] + u[0], b1[1] + u[1], b1[0], b1[1]);
        ctx.quadraticCurveTo(b1[0] * 0.72, b1[1] - h * 0.62, 0, y - h);
        ctx.fill();
      },
      lit = -Math.cos(a) * 0.8 + 0.35;
    pet(lit > 0.75 ? OZ.rf : lit > 0 ? OZ.rfD : OZ.rfDD, 1);
    pet(lit > 0.75 ? OZ.rfLL : lit > 0 ? OZ.rfL : OZ.rf, 0.78);
  }
}
// Altanka z dachem-kwiatem: okrągły podest, sześć kolumn, w środku misa z kwiatami
function ozAltanka() {
  ozWalec(3, 56, 21, 5, OZ.stD, OZ.stDD, OZ.st);
  ozWalec(-2, 47, 17, 5, OZ.st, OZ.stD, OZ.stL);
  ctx.fillStyle = OZ.stD;
  ell(0, -7, 40, 13.6);
  ctx.fillStyle = "#CFC0DA";
  ell(3, -7, 34, 11);
  const kol = (x, y, c, cD) => {
    ctx.fillStyle = cD;
    ctx.fillRect(x - 3.6, y - 42, 7.2, 42);
    ctx.fillStyle = c;
    ctx.fillRect(x - 3.6, y - 42, 4.6, 42);
    ctx.fillStyle = c;
    rr(x - 5, y - 3.5, 10, 5, 2);
    ctx.fill();
    rr(x - 5, y - 44, 10, 4.5, 2);
    ctx.fill();
  };
  for (const x of [-24, 0, 24]) kol(x, -16, OZ.stD, OZ.stDD);
  ozMisa(0, -6, 0.8);
  kol(-39, -8, OZ.stL, OZ.stD);
  kol(39, -8, OZ.st, OZ.stDD);
  for (const x of [-20, 20]) kol(x, 2, OZ.stL, OZ.stD);
  // girlanda pod okapem
  ozLinia(TS.fol[1][1], 3.4, () => {
    ctx.moveTo(-39, -46);
    ctx.quadraticCurveTo(-30, -31, -20, -38);
    ctx.quadraticCurveTo(0, -21, 20, -38);
    ctx.quadraticCurveTo(30, -31, 39, -46);
  });
  for (const [x, y] of [
    [-31, -36],
    [-10, -31],
    [0, -29],
    [10, -31],
    [31, -36],
  ])
    dnBlossom(x, y, 3.2, TS.fl, DM.core);
  ozPlatki(-46, 50, 19, 30, 14);
  // puch na czubku kołysze się w 28u
}
function ozMisa(x, y, s) {
  dmIn(x, y, s, 0, () => {
    ctx.fillStyle = OZ.stDD;
    ell(0, 0, 7, 2.8);
    ctx.fillRect(-2.5, -9, 5, 9);
    ctx.fillStyle = OZ.st;
    ctx.beginPath();
    ctx.moveTo(-13, -15);
    ctx.quadraticCurveTo(-9, -5, 0, -5);
    ctx.quadraticCurveTo(9, -5, 13, -15);
    ctx.fill();
    ctx.fillStyle = OZ.stL;
    ell(0, -15, 13, 4.2);
    dmIn(0, -14, 0.38, 0, () => tpKrz(2, 4, 1));
  });
}
// Fontanna-dmuchawiec: z misy tryska kula z wody jak puch
function ozFontanna() {
  ozWalec(2, 42, 16.5, 4, OZ.stD, OZ.stDD, OZ.st);
  ozWalec(-2, 36, 14, 8, OZ.st, OZ.stD, OZ.stL);
  ctx.fillStyle = OZ.waD;
  ell(0, -9.5, 30, 10.8);
  ctx.fillStyle = OZ.wa;
  ell(0, -8.4, 28.5, 9.4);
  ozLinia(OZ.waL, 1.6, () => {
    ctx.ellipse(0, -8.4, 19, 6, 0, 0.3, 2.7);
  });
  ozLinia(OZ.waL, 1.4, () => {
    ctx.ellipse(0, -8.4, 24.5, 8, 0, 3.6, 5.2);
  });
  ctx.fillStyle = OZ.stD;
  ell(0, -8, 8, 3);
  ctx.fillStyle = OZ.st;
  ctx.fillRect(-3, -26, 6, 18);
  ctx.fillStyle = OZ.stDD;
  ctx.fillRect(1, -26, 2, 18);
  ozWalec(-24, 11, 4, 3, OZ.st, OZ.stD, OZ.stL);
  const y = -42;
  ctx.fillStyle = "rgba(200,228,255,.5)";
  circ(0, y, 17);
  for (let i = 0; i < 26; i++) {
    const a = i * 2.39996,
      k = 9 + 10 * Math.sqrt((i + 1) / 26),
      x1 = Math.cos(a) * k,
      y1 = y + Math.sin(a) * k;
    ozLinia(i % 3 ? "#FFFFFF" : OZ.wa, 1.1, () => {
      ctx.moveTo(x1 * 0.25, y + (y1 - y) * 0.25);
      ctx.lineTo(x1, y1);
    });
    ctx.fillStyle = i % 3 ? "#FFFFFF" : OZ.waL;
    circ(x1, y1, i % 3 ? 2 : 1.7);
  }
  ctx.fillStyle = DM.core;
  circ(0, y, 3.8);
  ctx.fillStyle = DM.coreL;
  circ(-1.1, y - 1.1, 1.6);
}
// kula puchu z drobnych płatków: cień z prawej u dołu, jasno z lewej u góry
function ozPuch(x, y, r, C, sd) {
  if (sd === undefined) sd = x;
  ctx.fillStyle = C[0];
  circ(x, y, r);
  for (const [c, k, o, n] of [
    [C[0], 1, 0, 15],
    [C[1], 0.84, 0.08, 13],
    [C[2], 0.6, 0.2, 10],
    [C[3], 0.2, 0.38, 6],
  ]) {
    ctx.fillStyle = c;
    circ(x - r * o, y - r * o, r * k);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283 + sd;
      circ(x - r * o + Math.cos(a) * r * k, y - r * o + Math.sin(a) * r * k, r * 0.15);
    }
  }
}
// Puchate drzewo: rozłożysta korona z kul puchu
const OZ_KORONA = [
  [-20, -76, 17],
  [16, -80, 18],
  [-38, -56, 16],
  [38, -58, 17],
  [0, -62, 20],
  [-20, -46, 13],
  [21, -47, 14],
];
function ozDrzewo() {
  ctx.fillStyle = TS.bark[2];
  ctx.beginPath();
  ctx.moveTo(-13, 3);
  ctx.quadraticCurveTo(-5, -3, -6, -24);
  ctx.lineTo(-22, -46);
  ctx.lineTo(-15, -47);
  ctx.lineTo(0, -31);
  ctx.lineTo(17, -48);
  ctx.lineTo(23, -45);
  ctx.lineTo(7, -22);
  ctx.quadraticCurveTo(6, -3, 15, 3);
  ctx.quadraticCurveTo(0, 7, -13, 3);
  ctx.fill();
  ctx.fillStyle = TS.bark[1];
  ctx.beginPath();
  ctx.moveTo(-13, 3);
  ctx.quadraticCurveTo(-5, -3, -6, -24);
  ctx.lineTo(-22, -46);
  ctx.lineTo(-18, -46);
  ctx.lineTo(-1, -25);
  ctx.quadraticCurveTo(-1, -3, -4, 4.4);
  ctx.closePath();
  ctx.fill();
  // koronę (OZ_KORONA) rysuje warstwa ruchoma, 28u
}
// Piwonie: trzy duże kwiaty na listkach; v – 0 lila, 1 białe
function ozPiwonie(v) {
  ctx.fillStyle = TS.sh;
  ell(4, 3, 22, 6);
  ctx.fillStyle = TS.fol[0][0];
  ell(0, -4, 14, 7);
  for (const a of [-3.3, -2.8, -2.2, -0.95, -0.35, 0.15, 1.1, 2]) dmIn(0, -4, 1, a, () => tpLeafC(a > 0.5 ? 11 : 23, 6, TS.fol[0][0], TS.fol[0][2]));
  for (const [x, y, r] of [
    [-1, -15, 9],
    [-13, -5, 8],
    [12, -4, 9],
  ]) {
    const C = OZ.piw[v || 0];
    for (const [c, k, n] of [
      [C[0], 1, 8],
      [C[1], 0.78, 7],
      [C[2], 0.52, 6],
      [C[3], 0.24, 4],
    ]) {
      ctx.fillStyle = c;
      for (let i = 0; i < n; i++) circ(x + Math.cos((i / n) * 6.283 + k * 5) * r * k * 0.62, y + Math.sin((i / n) * 6.283 + k * 5) * r * k * 0.52 - (1 - k) * 1.5, r * k * 0.46);
      circ(x, y, r * k * 0.6);
    }
    ctx.fillStyle = DM.core;
    circ(x, y - 1.2, r * 0.15);
  }
}
function tpLeafC(l, w, c, cL) {
  tpLeaf(0, l, w, c, cL, 0);
}
// Latarenka: słupek ze szklaną kulą, w środku mały dmuchawiec
function ozLatarnia() {
  ozWalec(1, 8, 3.2, 4, OZ.st, OZ.stD, OZ.stL);
  ctx.fillStyle = OZ.rfDD;
  ctx.fillRect(-1.8, -26, 3.6, 24);
  ctx.fillStyle = OZ.rf;
  ctx.fillRect(-1.8, -26, 1.7, 24);
  ozWalec(-25, 5.5, 2.2, 2, OZ.rf, OZ.rfD, OZ.rfL);
  ctx.fillStyle = "rgba(222,236,255,.85)";
  circ(0, -36, 10);
  dmHead(0, -36, 6.5);
  ctx.fillStyle = "rgba(255,255,255,.85)";
  ell(-5, -41, 2.4, 1.4, -0.8);
  ozWalec(-45, 4.5, 1.8, 2, OZ.rf, OZ.rfD, OZ.rfL);
}
Object.assign(SKY_DECO, { ozSzklarnia, ozAltanka, ozFontanna, ozDrzewo, ozPiwonie, ozLatarnia });
Object.assign(DM_SH, { ozSzklarnia: 50, ozAltanka: 50, ozFontanna: 36, ozDrzewo: 38, ozPiwonie: 1, ozLatarnia: 9 });
