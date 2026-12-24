// 30e_welna_ozdoby.js — Little Bean Defense, mapa 3 „Wełniana Dolina”: mniejsze ozdoby (SKY_DECO): kładka, grzybki, drzewka z loczków, dzwonki,
// latarnia na lasce, płotek z włóczki, kwiaty-pompony, krzewy z loczków i z jagódkami. Każda rysuje wokół (0,0) = środek podstawy. Ustawienie – TP_M3 (24f).
// kładka nad strumykiem
SKY_DECO.kladka = () => {
  ctx.fillStyle = "rgba(58,40,130,.28)";
  ell(5, 3, 14, 22);
  for (let i = 0; i < 9; i++) {
    const y = -21 + i * 5,
      b = -5 * Math.sin(((i + 0.5) / 9) * Math.PI);
    ctx.fillStyle = "#A9786A";
    rr(-13, y + b + 1.6, 26, 5, 1.6);
    ctx.fill();
    ctx.fillStyle = i % 2 ? "#F0C79B" : "#F8D8B4";
    rr(-13, y + b, 26, 4.4, 1.6);
    ctx.fill();
  }
  for (const m of [-1, 1]) {
    for (const [c, w, d] of [
      ["#BFAEB2", 3.4, 1],
      ["#FFFAF0", 2.4, 0],
    ])
      ozLinia(c, w, () => {
        ctx.moveTo(m * 13 + d, -31);
        ctx.quadraticCurveTo(m * 13 + d, -40, m * 13 + d, -24);
        ctx.moveTo(m * 13 + d, -30);
        ctx.quadraticCurveTo(m * 14 + d, -18, m * 13 + d, 9);
      });
    for (const y of [-21, 20]) {
      ctx.fillStyle = "#BFAEB2";
      rr(m * 13 - 1.6, y - 12, 4.6, 14, 2);
      ctx.fill();
      ctx.fillStyle = "#FFFAF0";
      rr(m * 13 - 2.2, y - 12, 3.6, 14, 1.8);
      ctx.fill();
    }
  }
};
const weGrzyb = (x, y, s, C) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = "rgba(58,40,130,.2)";
  ell(4, 1, 15, 4);
  ctx.fillStyle = "#DDC6B8";
  rr(-5, -26, 11, 27, 5);
  ctx.fill();
  ctx.fillStyle = "#FFF6E8";
  rr(-5.4, -26, 7.6, 26.6, 3.8);
  ctx.fill();
  ctx.fillStyle = C[3];
  ell(0, -26, 17, 5.4);
  ctx.fillStyle = "#FFF1E2";
  ell(0, -26.8, 13, 3.4);
  const P = [
    [-14, -32, 7.6],
    [14, -32, 7.6],
    [-7, -38, 10],
    [7, -38, 10],
    [0, -34, 11],
  ];
  for (const [a, b, r] of P) {
    ctx.fillStyle = C[0];
    circ(a + 0.6, b + 1.6, r);
  }
  for (const [a, b, r] of P) {
    ctx.fillStyle = C[1];
    circ(a, b, r);
  }
  for (const [a, b, r] of P) {
    ctx.fillStyle = C[2];
    circ(a - r * 0.2, b - r * 0.26, r * 0.6);
  }
  ctx.fillStyle = "#fff";
  for (const [a, b, r] of [
    [-9, -37, 2.6],
    [3, -42, 3],
    [10, -34, 2.2],
    [-2, -32, 2],
  ])
    ell(a, b, r, r * 0.85);
  ctx.restore();
};
const WE_BRZ = ["#E08F74", "#F7B48F", "#FDD0B0", "#C9786A"],
  WE_BLE = ["#6FA6DE", "#94C4F2", "#BFDEFA", "#5A8CC8"];
SKY_DECO.grzybki = () => {
  weGrzyb(-20, -3, 0.78, WE_BLE);
  weGrzyb(20, -2, 0.66, WE_BRZ);
  weGrzyb(1, 1, 1.25, WE_BRZ);
  weKwiat(-32, 3, 3.2);
  weKwiat(33, 3, 3, "#94C4F2");
  weKwiat(12, 6, 2.8);
};
SKY_DECO.drzewkoB = () => SKY_DECO.drzewko(1);
SKY_DECO.drzewko = (v) => {
  ctx.fillStyle = "#84658F";
  ctx.beginPath();
  ctx.moveTo(-6, 1);
  ctx.quadraticCurveTo(-2, -14, -5, -36);
  ctx.lineTo(6, -36);
  ctx.quadraticCurveTo(3, -14, 8, 1);
  ctx.fill();
  ctx.fillStyle = "#A586AE";
  ctx.beginPath();
  ctx.moveTo(-6, 1);
  ctx.quadraticCurveTo(-2, -14, -5, -36);
  ctx.lineTo(0, -36);
  ctx.quadraticCurveTo(-1, -14, 0, 1);
  ctx.fill();
  [
    [-19, -44, 14],
    [19, -43, 14],
    [0, -42, 15],
    [-12, -60, 15],
    [13, -60, 15],
    [0, -74, 13],
  ].forEach(([x, y, r], i) => weLok(x, y, r, v ? ["#D3B8AC", "#F7E6D2", "#FFF7EA", "#E2C6B2"] : ["#6C9FD8", "#9CC8F3", "#C6E2FB", "#7DB0E4"], i % 2 ? 1 : -1, i * 2));
  for (const [x, y, c] of [
    [-22, -50, "#fff"],
    [8, -68, "#F7B48F"],
    [22, -40, "#fff"],
    [-6, -54, "#F7B48F"],
    [-2, -36, "#fff"],
    [16, -56, "#fff"],
  ])
    weKwiat(x, y, 3.3, c);
};
SKY_DECO.dzwonki = () => {
  for (const [x, h, a] of [
    [-9, 20, -0.22],
    [-3, 27, -0.06],
    [4, 24, 0.1],
    [10, 17, 0.28],
  ])
    dmIn(x, 0, 1, a, () => {
      ctx.strokeStyle = "#6C62B4";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -h);
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        const q = 5 - i * 0.8,
          y = -h * 0.42 - i * h * 0.17,
          m = i % 2 ? 1 : -1;
        ctx.fillStyle = "#6FA6DE";
        ell(m * 2.4 + 0.4, y + 0.7, q * 0.72, q * 0.7);
        ctx.fillStyle = "#A6D0F6";
        ell(m * 2.4, y, q * 0.6, q * 0.6);
      }
    });
  for (const a of [-2.6, -2, -1.1, -0.5]) tpLeaf(a, 13, 3.2, "#6C5FB8", "#988ADA", 0);
};
// latarnia na pasterskiej lasce
SKY_DECO.latarnia = () => {
  ozWalec(1, 8, 3.2, 4, "#F6EEDF", "#DFD1BC", "#FFFAF0");
  for (const [c, w, o] of [
    ["#8A5F6E", 4.6, 0.8],
    ["#D9A67C", 3.2, 0],
    ["#F3CFA4", 1.1, -0.8],
  ])
    ozLinia(c, w, () => {
      ctx.moveTo(-3 + o, -2);
      ctx.lineTo(-4 + o, -44);
      ctx.arc(3 + o, -45, 7, Math.PI, Math.PI * 2.12);
    });
  for (let i = 0; i < 3; i++)
    ozLinia(i % 2 ? "#FFF6E8" : "#EC9A80", 2.2, () => {
      ctx.moveTo(-6, -20 - i * 2.4);
      ctx.lineTo(-1, -21 - i * 2.4);
    });
  weKwiat(-3.4, -25.6, 2.4);
  ctx.fillStyle = "rgba(255,236,176,.32)";
  circ(10, -28, 14);
  ozLinia("#C98A5E", 1.2, () => {
    ctx.moveTo(10, -43);
    ctx.lineTo(10, -38);
  });
  ctx.fillStyle = "#C96F66";
  ctx.beginPath();
  ctx.moveTo(3, -35);
  ctx.quadraticCurveTo(10, -43, 17, -35);
  ctx.fill();
  ctx.fillStyle = "#F8BC9C";
  ctx.beginPath();
  ctx.moveTo(3, -35.4);
  ctx.quadraticCurveTo(8, -42, 12, -38);
  ctx.lineTo(11, -35.4);
  ctx.fill();
  ctx.fillStyle = "#FFF1C2";
  circ(10, -28, 7.6);
  ctx.fillStyle = "#FFFBEA";
  for (const [a, b, r] of [
    [7, -26.6, 2.7],
    [10.6, -28.6, 3.5],
    [13.6, -26.8, 2.4],
  ])
    circ(a, b, r);
  ctx.strokeStyle = "rgba(255,255,255,.9)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(10, -28, 7.6, 2.6, 4.2);
  ctx.stroke();
  ctx.fillStyle = "#C96F66";
  rr(5.4, -21.6, 9.6, 3, 1.4);
  ctx.fill();
  ctx.fillStyle = "#D99A3E";
  circ(10.3, -15.8, 2.6);
  ctx.fillStyle = "#F2C25A";
  circ(10, -16.4, 2.4);
};
// płotek z kołków oplecionych włóczką, z pomponami; v = liczba przęseł, +10 = druga wersja barw
const WE_NIC = [
  ["#C96F66", "#F5AE8E"],
  ["#C9AE9A", "#FFF6E8"],
  ["#5F94D0", "#A9D2F6"],
  ["#8E6FB8", "#CDB9EF"],
];
const wePompon = (x, y, r, C) => {
  ctx.fillStyle = C[0];
  circ(x + 0.5, y + 0.9, r * 1.02);
  const n = Math.round(10 + r);
  for (const [k, c] of [
    [1, C[0]],
    [0.86, C[1]],
    [0.6, C[2]],
    [0.32, C[3]],
  ]) {
    ctx.strokeStyle = c;
    ctx.lineWidth = r * 0.3;
    ctx.lineCap = "round";
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283 + k * 3;
      ctx.beginPath();
      ctx.moveTo(x - r * 0.1 * (1 - k), y - r * 0.2 * (1 - k));
      ctx.lineTo(x - r * 0.16 * (1 - k) + Math.cos(a) * r * k, y - r * 0.25 * (1 - k) + Math.sin(a) * r * k * 0.96);
      ctx.stroke();
    }
  }
};
const WE_POM = { k: ["#D8BFAE", "#F6E6D4", "#FFF6EA", "#FFFFFF"], b: ["#D07C68", "#F0A080", "#FAC5A6", "#FFE6D2"], n: ["#5F94D0", "#8FC0F0", "#BFDEFA", "#EAF5FF"], l: ["#8E6FB8", "#B79BDD", "#D2BFF0", "#F0E8FD"] };
SKY_DECO.plotW = (v) => {
  const n = v % 10,
    u = v > 9,
    W = 26,
    x0 = (-n * W) / 2;
  ctx.fillStyle = "rgba(58,40,130,.24)";
  rr(x0 - 2, -1, n * W + 10, 5.5, 2.5);
  ctx.fill();
  for (let k = 0; k < 4; k++) {
    const C = WE_NIC[u ? [2, 1, 3, 1][k] : [0, 1, 2, 1][k]];
    for (let i = 0; i < n; i++)
      for (const [c, w, o] of [
        [C[0], 4, 0.8],
        [C[1], 2.8, 0],
      ])
        ozLinia(c, w, () => {
          const y = -4.6 - k * 4.1 + o,
            m = (i + k) % 2 ? 1 : -1;
          ctx.moveTo(x0 + i * W, y);
          ctx.bezierCurveTo(x0 + (i + 0.3) * W, y + m * 2.2, x0 + (i + 0.7) * W, y - m * 2.2, x0 + (i + 1) * W, y);
        });
  }
  for (let i = 0; i <= n; i++) {
    const x = x0 + i * W,
      h = [25, 22, 27, 23, 26, 22][i % 6];
    ctx.fillStyle = "#9A6E70";
    rr(x - 2.6, -h, 6.8, h + 2, 2.6);
    ctx.fill();
    ctx.fillStyle = "#E3B58C";
    rr(x - 3.2, -h, 6, h + 1.6, 2.6);
    ctx.fill();
    ctx.fillStyle = "#F8DBB4";
    rr(x - 2.6, -h + 1, 2.2, h - 1, 1);
    ctx.fill();
    const C = WE_NIC[u ? 2 + (i % 2) : i % 3];
    for (let k = 0; k < 4; k++) {
      ozLinia(C[0], 2.6, () => {
        ctx.moveTo(x - 3.4, -8 - k * 2.5);
        ctx.lineTo(x + 3.6, -8.8 - k * 2.5);
      });
      ozLinia(C[1], 1.7, () => {
        ctx.moveTo(x - 3.4, -8.4 - k * 2.5);
        ctx.lineTo(x + 3.2, -9.2 - k * 2.5);
      });
    }
    wePompon(x, -h - 2.4, 4.6, [WE_POM.k, u ? WE_POM.n : WE_POM.b, u ? WE_POM.l : WE_POM.n][i % 3]);
  }
};
// kwiaty-pompony zamiast piwonii
SKY_DECO.pomp = (v) => {
  ctx.fillStyle = "rgba(58,40,130,.24)";
  ell(4, 3, 24, 6);
  const L = v === 1 ? ["k", "n", "k"] : v === 2 ? ["n", "k", "b"] : ["b", "k", "b"];
  for (const [a, l] of [
    [-3.05, 24],
    [-2.6, 20],
    [-0.5, 21],
    [-0.08, 25],
    [0.5, 14],
    [2.6, 14],
  ])
    dmIn(0, -3, 1, a, () => {
      tpLeaf(0, l, 5.6, "#6A5CB8", "#8E7FD2", 0);
    });
  for (const [x, y] of [
    [-13, -13],
    [1, -23],
    [14, -12],
  ])
    ozLinia("#6A5CB8", 2, () => {
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(x * 0.3, y * 0.6, x, y);
    });
  wePompon(1, -23, 9.4, WE_POM[L[1]]);
  wePompon(-13, -11, 8.4, WE_POM[L[0]]);
  wePompon(14, -10, 8.8, WE_POM[L[2]]);
};
// krzew z loczków i krzew z jagódkami (lawendowe, jak ziemia)
SKY_DECO.krzL = (v) => {
  ctx.fillStyle = "rgba(58,40,130,.26)";
  ell(5, 3, 36, 8.5);
  const A = ["#5F55AE", "#7A6DC6", "#9385D8", "#675BB6"],
    B = ["#7164BE", "#9184D6", "#AFA2E8", "#7C6FC8"],
    C = ["#8878D0", "#A99CE6", "#C9BEF5", "#9384D8"];
  const R = [
    [-22, -8, 12, A],
    [22, -7, 12, A],
    [-10, -20, 14, B],
    [10, -19, 14, B],
    [0, -29, 10, C],
    [-14, -6, 10, B],
    [14, -5, 10, B],
    [0, -9, 13, C],
  ];
  for (const [x, y, r] of R) {
    ctx.fillStyle = "#564DA2";
    circ(x + 0.8, y + 2, r + 1);
  }
  R.forEach(([x, y, r, c], i) => weLok(x, y, r, c, i % 2 ? 1 : -1, i * 1.9 + (v || 0)));
};
SKY_DECO.krzJ = (v) => {
  tpKrz(1, 2.1 + (v || 0));
  for (const [x, y] of [
    [-20, -10],
    [-11, -20],
    [-3, -12],
    [6, -23],
    [13, -13],
    [22, -8],
    [1, -4],
    [-12, -5],
  ]) {
    for (const [a, b] of [
      [0, 0],
      [4, 1.6],
      [1, 4.2],
    ]) {
      ctx.fillStyle = "#C9705E";
      circ(x + a + 0.4, y + b + 0.6, 2.3);
      ctx.fillStyle = "#F5A685";
      circ(x + a, y + b, 2.1);
      ctx.fillStyle = "#FFE3D0";
      circ(x + a - 0.6, y + b - 0.7, 0.8);
    }
  }
};
// wielkość dodatkowego cienia (28r); 0.01 = ozdoba ma własny
Object.assign(DM_SH, { chata: 44, kladka: 0.01, grzybki: 0.01, drzewko: 20, drzewkoB: 20, dzwonki: 9, latarnia: 9, plotW: 0.01, pomp: 0.01, krzL: 0.01, krzJ: 0.01 });
Object.assign(DM_SH, { owca: 0.01, owA: 0.01, owB: 0.01, owC: 0.01, owD: 0.01, owE: 0.01, owL: 0.01, owR: 0.01, owPas: 0.01, oczko: 0.01 });
