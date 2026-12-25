// 32f_burza_ozdoby2.js — Little Bean Defense, mapa „Burzowa przełęcz”: ozdoby cz. 2 – parasol z chmurką, drzewo wygięte przez wiatr, rozłupany pień,
// słój z błyskawicą, rękaw wiatrowy, schodki – i wpisanie wszystkich ozdób tej mapy do SKY_DECO. Cz. 1 – 32c.
// 4. Parasol wywinięty przez wiatr, pod nim skulona chmurka. Kształt kielicha (ulubiony użytkowniczki), ale miękki jak dach latarni:
// pulchne kliny, falbanka, światło z lewej – bez ciemnych drutów i kantów (te były „jakby z innej beczki”)
function buParasolP() {
  const trzon = () => {
    ctx.moveTo(8, 0);
    ctx.quadraticCurveTo(7, -26, 14, -50);
  };
  ozLinia("#6C4C68", 5, trzon);
  ctx.save();
  ctx.translate(-1, 0);
  ozLinia("#A9839B", 2, trzon);
  ctx.restore();
  ctx.save();
  ctx.translate(14, -48);
  ctx.rotate(0.3);
  const n = 6,
    S = -36,
    R = (k, t) => {
      const a = Math.PI * (1 - k / n);
      return [47 * Math.cos(a), S + t * 11 * Math.sin(a) - 3 * Math.abs(Math.cos(a))];
    },
    C = [
      ["#FFB394", "#F7845F"],
      ["#FFFDF6", "#EFE3D3"],
      ["#FF9C78", "#EC7352"],
      ["#FFF8EC", "#E6D6C6"],
      ["#F98C68", "#D9634B"],
      ["#EFE0D2", "#CDB9BC"],
    ],
    I = ["#C85A50", "#DCC6C2", "#B94F4C", "#D2BABB", "#A8484A", "#C2A9B0"];
  // wnętrze kielicha: tylne kliny w cieniu
  // najpierw pełne tło wnętrza aż do falbanki – bez niego przy bokach prześwitywała trawa
  for (const [k0, c] of [
    [0, I[0]],
    [n / 2, I[n - 1]],
  ]) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(0, -22);
    ctx.lineTo(...R(k0, 1));
    for (let k = k0; k < k0 + n / 2; k++) {
      const a = R(k, 1),
        b = R(k + 1, 1);
      ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 6.5, ...b);
    }
    ctx.closePath();
    ctx.fill();
  }
  for (let k = 0; k < n; k++) {
    const a = R(k, -1),
      b = R(k + 1, -1);
    ctx.fillStyle = I[k];
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(...a);
    ctx.quadraticCurveTo(((a[0] + b[0]) / 2) * 1.04, (a[1] + b[1]) / 2 - 5, ...b);
    ctx.closePath();
    ctx.fill();
    ozLinia(I[k], 0.6, () => {
      ctx.moveTo(0, -14);
      ctx.lineTo(...b);
    });
  }
  // przednie kliny: brzuszek przy trzonku, brzeg odgięty na zewnątrz
  const bok = ([x, y], w) => (w ? ctx.bezierCurveTo(x * 0.7, -20 + (y - S) * 0.6, x * 0.74, 0, 0, 2) : ctx.bezierCurveTo(x * 0.74, 0, x * 0.7, -20 + (y - S) * 0.6, x, y));
  const obrys = () => {
    ctx.moveTo(0, 2);
    bok(R(0, 1));
    for (let k = 0; k < n; k++) {
      const a = R(k, 1),
        b = R(k + 1, 1);
      ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 6.5, ...b);
    }
    bok(R(n, 1), 1);
  };
  for (let k = 0; k < n; k++) {
    const a = R(k, 1),
      b = R(k + 1, 1),
      g = ctx.createLinearGradient(0, S, 0, 4);
    g.addColorStop(0, C[k][0]);
    g.addColorStop(1, C[k][1]);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, 2);
    bok(a);
    ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 6.5, ...b);
    bok(b, 1);
    ctx.fill();
  }
  for (let k = 1; k < n; k++)
    ozLinia("rgba(150,60,80,.22)", 1.2, () => {
      ctx.moveTo(0, 2);
      bok(R(k, 1));
    });
  ctx.save();
  ctx.beginPath();
  obrys();
  ctx.clip();
  const g = ctx.createLinearGradient(0, -20, 44, -6);
  g.addColorStop(0, "rgba(120,50,96,0)");
  g.addColorStop(1, "rgba(120,50,96,.32)");
  ctx.fillStyle = g;
  ctx.fillRect(0, -60, 52, 70);
  ctx.fillStyle = "rgba(255,255,255,.5)";
  ell(-28, -19, 3.2, 8.4, -0.42);
  ell(-20, -7, 2.1, 3.4, -0.8);
  ctx.restore();
  // jasna falbanka na brzegu i miękkie zakończenia klinów
  ozLinia("rgba(255,250,240,.85)", 1.8, () => {
    ctx.moveTo(...R(0, 1));
    for (let k = 0; k < n; k++) {
      const a = R(k, 1),
        b = R(k + 1, 1);
      ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 6.5, ...b);
    }
  });
  for (let k = 0; k <= n; k++) {
    const [x, y] = R(k, 1);
    ctx.fillStyle = BU_Z.d;
    circ(x + 0.3, y - 0.2, 2.5);
    ctx.fillStyle = BU_Z.c;
    circ(x, y - 0.6, 2.2);
    ctx.fillStyle = BU_Z.l;
    circ(x - 0.7, y - 1.3, 0.8);
  }
  ozWalec(1, 5.4, 2.2, 4.4, "#F7845F", "#B94F4C", "#FFB394");
  ctx.restore();
}
// chmurka tuli się do trzonka
function buParasolCh() {
  krChmura(-14, -9, 21, KR_BTON);
  for (const m of [-1, 1]) {
    ozLinia("#3E427E", 1.8, () => ctx.arc(m * 7 - 14, -13, 3, 0.25, Math.PI - 0.25));
    ctx.fillStyle = "#F2A9C4";
    ell(m * 12.4 - 14, -8, 3.2, 2);
  }
  ozLinia("#3E427E", 1.5, () => ctx.arc(-14, -7.6, 2.1, Math.PI + 0.3, -0.3));
}
// 5. Wielkie drzewo wygięte przez wiatr: korona ułożona w pasma jak chorągiew
// Ruch na wietrze: BU_R.t – czas, BU_R.s – siła (0 = stoi, także przy CALM). Pętla co 4,2 s: pień ugina się, przez koronę biegnie fala, liście odlatują
const BU_R = { t: 0, s: 0 },
  BU_OB = 6.2832 / 4.2,
  buFala = (n, f) => BU_R.s * Math.sin(n * BU_OB * BU_R.t + f);
const buPasmo = (x, y, l, h, c, sd) => {
  for (const [k, m, d] of [
    [0, 1, 0],
    [1, 0.84, -2],
    [2, 0.56, -4.4],
    [3, 0.24, -6.4],
  ]) {
    ctx.fillStyle = c[k];
    for (let i = 0; i < 9; i++) {
      const u = i / 8,
        q = h * (0.62 + 0.5 * Math.sin(Math.PI * Math.min(1, u * 1.25 + 0.12))) * (1 - 0.55 * u) * m,
        X = x + l * u + 2.6 * u * buFala(1, sd),
        Y = y - 7 * Math.sin(u * 2.6) + d + 1.8 * Math.sin(i * 2.3 + sd) + 4.2 * u * buFala(2, sd - 3.4 * u);
      ell(X, Y, q * 1.25, q * 0.82, -0.1);
      if (k < 3)
        for (const a of [-0.55, 0.15, 0.7]) {
          ctx.save();
          ctx.translate(X + q * 0.9, Y + a * q * 0.8);
          ctx.rotate(a * 0.35 + 0.2 * u * buFala(3, sd - 4 * u + a));
          ctx.beginPath();
          ctx.moveTo(-4, -2.4);
          ctx.quadraticCurveTo(5, -2.4, 10 * m + 3, 0.4);
          ctx.quadraticCurveTo(4, 2.8, -4, 2.4);
          ctx.fill();
          ctx.restore();
        }
    }
  }
};
const BU_DRZ_K = ["#2B6447", "#478A5C", "#74B27A", "#B9DDA6"];
// pień i korona w chwili BU_R.t
function buDrzewoKor() {
  const K = BU_DRZ_K,
    D = ["#1B4838", "#347050", "#559867", "#86BF86"];
  buPasmo(-2, -57, 62, 14, D, 1);
  buPasmo(14, -36, 44, 9, D, 4);
  // pień i korzenie
  for (const [c, o, w] of [
    [TS.bark[2], 0, 1],
    [TS.bark[0], -1.6, 0.68],
    [TS.bark[1], -3, 0.3],
  ]) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(-8 * w + o - (w > 0.9 ? 9 : 0), 3);
    ctx.bezierCurveTo(-8 * w + o, -4, -13 * w + o, -16, -11 * w + o, -28);
    ctx.bezierCurveTo(-9 * w + o, -44, 2, -52, 15, -62);
    ctx.lineTo(18, -57);
    ctx.bezierCurveTo(8 * w, -47, 3 * w + o, -38, 4 * w + o, -26);
    ctx.bezierCurveTo(5 * w + o, -12, 8 * w + o, -4, 10 * w + o + (w > 0.9 ? 10 : 0), 4);
    ctx.quadraticCurveTo(0, 7, -8 * w + o, 3);
    ctx.fill();
  }
  for (const P of [
    [0, -36, 14, -36, 30, -38],
    [-6, -30, -12, -46, -4, -60],
    [6, -49, 22, -55, 36, -58],
  ]) {
    dmLine(P, TS.bark[2], 4.4);
    dmLine(
      P.map((v, i) => (i % 2 ? v - 0.8 : v - 0.5)),
      TS.bark[1],
      1.5,
    );
  }
  ctx.fillStyle = "#4C3650";
  ell(-3, -21, 2.6, 4.2);
  buPasmo(-8, -73, 58, 15, K, 2);
  buPasmo(8, -52, 46, 9, K, 6);
}
// Koronę rysujemy do pamięci w 42 klatkach pętli (każdą raz, po kolei), bo kilkaset listków w każdej klatce to za dużo dla telefonu; pochylenie i lecące liście są płynne
const BU_DRZ = { k: "", kl: [] },
  BU_DRZ_N = 42,
  BU_DRZ_P = [-36, -106, 128, 12];
function buDrzewoKlatka(sk) {
  const k = Math.round(S * dpr * sk * 100) / 100,
    [x0, y0, x1, y1] = BU_DRZ_P,
    n = BU_R.s ? Math.floor((BU_R.t / 4.2) * BU_DRZ_N) % BU_DRZ_N : BU_DRZ_N;
  if (BU_DRZ.k !== k) ((BU_DRZ.k = k), (BU_DRZ.kl = []));
  let c = BU_DRZ.kl[n];
  if (!c) {
    c = BU_DRZ.kl[n] = document.createElement("canvas");
    c.width = Math.ceil((x1 - x0) * k);
    c.height = Math.ceil((y1 - y0) * k);
    const main = ctx,
      t = BU_R.t;
    ctx = c.getContext("2d");
    ctx.setTransform(k, 0, 0, k, -x0 * k, -y0 * k);
    BU_R.t = (4.2 * n) / BU_DRZ_N;
    try {
      buDrzewoKor();
    } finally {
      ctx = main;
      BU_R.t = t;
    }
  }
  ctx.drawImage(c, x0, y0, c.width / k, c.height / k);
}
function buDrzewo(v, sk = 1.3) {
  const K = BU_DRZ_K;
  ctx.save();
  ctx.transform(1, 0, -0.045 * (buFala(1, 0) + 0.35 * buFala(2, 1)), 1, 0, 0);
  buDrzewoKlatka(sk);
  for (const [x, y, a] of [
    [84, -72, 0.3],
    [96, -58, -0.2],
    [78, -46, 0.5],
    [106, -74, 0.1],
    [92, -40, -0.3],
  ]) {
    if (!BU_R.s) {
      ctx.fillStyle = K[2];
      ell(x, y, 3.6, 1.6, a);
      continue;
    }
    const f = ((BU_R.t / 4.2) * 2 + x * 0.137 + y * 0.071 + 9) % 1;
    ctx.save();
    ctx.globalAlpha = Math.min(1, 6 * f, 3 * (1 - f));
    ctx.fillStyle = K[2];
    ell(x - 22 + 62 * f, y + 5 * Math.sin(6.2832 * f + x) + 10 * f, 3.6, 1.6, a + 4 * f);
    ctx.restore(); // liść leci z wiatrem
  }
  ctx.restore();
}
// 5b. Pień rozłupany piorunem, w szczelinie jeszcze żar
function buPien() {
  buSwiatlo(1, -22, 34, 0.7);
  const pol = (m) => {
    ctx.moveTo(m * 1.5, 2);
    ctx.bezierCurveTo(m * 4, -14, m * 3, -22, m * 8, -34);
    ctx.lineTo(m * 11, -52 - (m > 0 ? 7 : 0));
    ctx.lineTo(m * 15, -44);
    ctx.lineTo(m * 19, -50);
    ctx.lineTo(m * 20, -34);
    ctx.bezierCurveTo(m * 17, -20, m * 15, -10, m * 25, 3);
    ctx.quadraticCurveTo(m * 12, 8, m * 1.5, 5);
    ctx.closePath();
  };
  dmPoly(
    [
      [-9, -36],
      [9, -36],
      [6, 5],
      [-6, 5],
    ],
    "#4C3650",
  );
  dmPoly(
    [
      [-6, -33],
      [0, -24],
      [6, -35],
      [3.4, -8],
      [3, 4],
      [-3, 4],
      [-3, -10],
    ],
    BU_Z.d,
  );
  dmPoly(
    [
      [-3.6, -28],
      [0, -20],
      [3.8, -29],
      [1.8, -8],
      [1, 2],
      [-1.6, 2],
      [-1.6, -10],
    ],
    BU_Z.l,
  );
  for (const m of [-1, 1]) {
    ctx.fillStyle = m < 0 ? "#A9839B" : "#7A5874";
    ctx.beginPath();
    pol(m);
    ctx.fill();
    ctx.save();
    ctx.clip();
    for (const [a, c] of [
      [m < 0 ? -21 : 17, m < 0 ? "#C9A9BC" : "#5C4058"],
      [m < 0 ? -7 : 5, m < 0 ? "#8A6480" : "#94708C"],
    ])
      ozLinia(c, 4.4, () => {
        ctx.moveTo(a - m * 0, -54);
        ctx.quadraticCurveTo(a - m * 4, -20, a + m * 2, 8);
      });
    for (const [a, b] of [
      [12, -36],
      [10, -22],
      [13, -9],
    ])
      ozLinia("rgba(60,38,66,.5)", 1.1, () => {
        ctx.moveTo(m * a, b);
        ctx.quadraticCurveTo(m * (a + 2), b + 5, m * (a - 1), b + 10);
      });
    ctx.restore();
  }
  for (const [x, y, q] of [
    [4, -66, 3.4],
    [9, -74, 4.4],
    [17, -80, 3.6],
  ]) {
    ctx.fillStyle = "rgba(214,218,240,.7)";
    circ(x, y, q);
  }
  for (const [x, y] of [
    [-3, -44],
    [7, -54],
    [-8, -56],
    [3, -39],
  ]) {
    ctx.fillStyle = BU_Z.c;
    circ(x, y, 1.2);
  }
  dmPoly(
    [
      [26, 4],
      [47, -3],
      [49, 1],
      [30, 8],
    ],
    "#6C4C68",
  );
  dmPoly(
    [
      [26, 4],
      [47, -3],
      [47.6, -1],
      [28, 6],
    ],
    "#A9839B",
  ); // odłamek
}
// 6. Słój z błyskawicą – latarnia
function buSloik() {
  buSwiatlo(0, -39, 27, 0.75);
  ozWalec(1, 8, 3.2, 4, OZ.st, OZ.stD, OZ.stL);
  ctx.fillStyle = "#6C4C68";
  ctx.fillRect(-1.9, -26, 3.8, 24);
  ctx.fillStyle = "#A9839B";
  ctx.fillRect(-1.9, -26, 1.6, 24);
  ozWalec(-25, 7, 2.6, 2.4, "#A9839B", "#6C4C68", "#CDB0BE");
  ctx.fillStyle = "rgba(226,240,255,.88)";
  rr(-8.4, -46, 16.8, 19, 6);
  ctx.fill();
  ctx.fillStyle = "rgba(255,236,166,.85)";
  rr(-6.6, -44, 13.2, 15.4, 5);
  ctx.fill();
  buBlysk(0, -36.4, 0.56, 0);
  ctx.fillStyle = "rgba(255,255,255,.9)";
  rr(-6.6, -43.6, 2.2, 10, 1.1);
  ctx.fill();
  ozWalec(-45, 6.6, 2.4, 3.6, "#E8B48C", "#B97F6C", "#FBD6B4");
  ozLinia("#A9839B", 1.5, () => ctx.arc(0, -50, 4.6, Math.PI, 0));
}
// 7. Rękaw wiatrowy przy płytach wiatru: pokazuje kierunek
function buRekaw(t = 0) {
  ozWalec(1, 7, 2.8, 3.6, OZ.st, OZ.stD, OZ.stL);
  ozLinia("#6C4C68", 3.2, () => {
    ctx.moveTo(0, -2);
    ctx.lineTo(0, -50);
  });
  ozLinia("#A9839B", 1.3, () => {
    ctx.moveTo(-0.7, -2);
    ctx.lineTo(-0.7, -50);
  });
  ctx.save();
  ctx.translate(0, -46);
  ctx.scale(BU_W, 1);
  ctx.rotate(0.9 * (1 - Math.abs(BU_W)));
  for (let i = 0; i < 5; i++) {
    const a = 7.4 - i * 0.95,
      b = 7.4 - (i + 1) * 0.95,
      q = 1 + i * 8,
      w = 1.7 * Math.sin(i * 1.1 - 5 * t),
      w2 = 1.7 * Math.sin((i + 1) * 1.1 - 5 * t);
    dmPoly(
      [
        [q, w - a],
        [q + 8.4, w2 - b],
        [q + 8.4, w2 + b],
        [q, w + a],
      ],
      i % 2 ? "#E6D6D2" : "#D9634B",
    );
    dmPoly(
      [
        [q, w - a],
        [q + 8.4, w2 - b],
        [q + 8.4, w2 + b * 0.3],
        [q, w + a * 0.3],
      ],
      i % 2 ? "#FFF8EE" : "#F98F6B",
    );
  }
  ctx.fillStyle = "#B96C68";
  ell(1.4, 0, 2.3, 7.4);
  ctx.restore();
  ctx.fillStyle = DM.core;
  circ(0, -53, 3);
  ctx.fillStyle = DM.coreL;
  circ(-0.9, -54, 1.2);
}
// schody na urwisko
function buSchodki() {
  krSchody(884, 250, 212, 36, 29, 5);
  krSlupki(884, 250, 212, 36, 29);
}
const buParasol = () => {
  buParasolP();
  buParasolCh();
};
Object.assign(SKY_DECO, { buLatarnia, buOkno, buLapacz, buParasol, buDrzewo, buPien, buSloik, buRekaw, buSchodki });
Object.assign(DM_SH, { buLatarnia: 52, buOkno: 44, buLapacz: 52, buParasol: 34, buDrzewo: 20, buPien: 20, buSchodki: 0.01, buSloik: 8, buRekaw: 8 });
