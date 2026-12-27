// 28wb_niebo_ozdoby5b.js — Little Bean Defense, mapa 1, ozdoby cz. 2 (dalszy ciąg 28w): tulipany, wiatraczki, płotek oraz wpis wszystkich ozdób
// z obu części do SKY_DECO, DM_SH (cienie) i TP_RUCH (ruch).
// Tulipan: łodyga, dwa liście, kielich z trzech płatków; c – [cień, środek, jasny, najjaśniejszy]
function ozTulipan(x, y, q, l, c) {
  dmIn(x, y, q, l, () => {
    ctx.fillStyle = TS.sh;
    ell(2.5, 0.6, 5, 1.8);
    ozLinia(TS.stem[2], 1.7, () => {
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(0.8, -6, 0, -13);
    });
    for (const [a, b, d] of [
      [-1, TS.fol[1][1], TS.fol[2][1]],
      [1, TS.fol[0][1], TS.fol[1][1]],
    ]) {
      ctx.fillStyle = b;
      ctx.beginPath();
      ctx.moveTo(0, 0.4);
      ctx.quadraticCurveTo(a * 6.5, -2.5, a * 5.6, -10);
      ctx.quadraticCurveTo(a * 1.6, -6, 0, 0.4);
      ctx.fill();
      ctx.fillStyle = d;
      ctx.beginPath();
      ctx.moveTo(0, 0.4);
      ctx.quadraticCurveTo(a * 4, -3.5, a * 5.6, -10);
      ctx.quadraticCurveTo(a * 1.6, -6, 0, 0.4);
      ctx.fill();
    }
    ctx.fillStyle = c[0];
    ctx.beginPath();
    ctx.moveTo(0, -11.5);
    ctx.bezierCurveTo(6, -12, 6.2, -17, 4.8, -21.5);
    ctx.lineTo(0, -18.5);
    ctx.lineTo(-4.8, -21.5);
    ctx.bezierCurveTo(-6.2, -17, -6, -12, 0, -11.5);
    ctx.fill();
    ctx.fillStyle = c[2];
    ctx.beginPath();
    ctx.moveTo(-0.4, -11.7);
    ctx.bezierCurveTo(-5.8, -12, -6.1, -17, -4.8, -21.5);
    ctx.quadraticCurveTo(-1, -18, -0.4, -11.7);
    ctx.fill();
    ctx.fillStyle = c[1];
    ctx.beginPath();
    ctx.moveTo(0, -11.6);
    ctx.bezierCurveTo(-4.4, -14, -3.2, -19, 0, -22.4);
    ctx.bezierCurveTo(3.2, -19, 4.4, -14, 0, -11.6);
    ctx.fill();
    ctx.fillStyle = c[3];
    ell(-1.3, -17, 0.9, 2.6);
  });
}
// Grządka: cztery łuki tulipanów wokół wiatraka; (0,0) = środek łuków. Rząd: [promień, kąt od, kąt do, ile, barwa]
const OZ_GRZADKA = [
  [76, -1.15, 0.02, 7, 1],
  [97, -0.98, 0.02, 8, 0],
  [118, -0.86, 0, 8, 1],
  [139, -0.7, -0.1, 8, 0],
];
function ozTulipany() {
  const at = (r, a) => [Math.cos(a) * r, Math.sin(a) * r];
  for (const [c, w, d] of [
    [TS.sh, 30, 4],
    [TS.bed[0], 29, 0],
    [TS.bed[1], 11, 0],
  ])
    for (const [r, a, b] of OZ_GRZADKA) {
      ozLinia(c, w, () => {
        for (let i = 0; i <= 12; i++) {
          const [x, y] = at(r, a + ((b - a) * i) / 12);
          ctx.lineTo(x, y + d);
        }
      });
    }
  const L = [];
  OZ_GRZADKA.forEach(([r, a, b, n, v], j) => {
    for (let i = 0; i < n; i++) {
      const [x, y] = at(r + (i % 2 ? 1.5 : -1.5), a + ((b - a) * i) / (n - 1));
      L.push([x, y, 1.2 + 0.12 * Math.sin(i * 2.3 + j), 0.07 * Math.sin(i * 1.9 + j * 2), OZ.piw[v]]);
    }
  });
  L.sort((p, q) => p[1] - q[1]).forEach((p) => ozTulipan(...p));
}
// Wiatraczek na patyku: stoi przy płytach wiatru, skrzydełka w TP_RUCH
function ozWiatraczek() {
  ctx.fillStyle = TS.bed[0];
  ell(0, 0, 9, 3.6);
  ozLinia(OZ.stDD, 3.4, () => {
    ctx.moveTo(0.6, 0);
    ctx.lineTo(0.6, -36);
  });
  ozLinia(OZ.stL, 2, () => {
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -36);
  });
  for (const [x, y, q] of [
    [-5, 0, 3.6],
    [5, 1, 3.8],
    [0, 2.4, 3],
  ])
    ozLisc(x, y, q, x);
  dnBlossom(-3, 1.5, 2.4, TS.fl, DM.core);
}
function ozSkrzydelka() {
  for (let i = 0; i < 6; i++)
    dmIn(0, 0, 1, i * 1.0472, () => {
      ctx.fillStyle = i % 2 ? OZ.stD : OZ.rfD;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(1, -14);
      ctx.quadraticCurveTo(9.5, -13, 9, -5.5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = i % 2 ? OZ.stL : OZ.rfL;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(1, -14);
      ctx.quadraticCurveTo(5.5, -10, 4.6, -3);
      ctx.closePath();
      ctx.fill();
    });
  ctx.fillStyle = OZ.rfDD;
  circ(0, 0, 2.9);
  ctx.fillStyle = DM.core;
  circ(-0.3, -0.4, 2);
}
// Niski płotek z girlandą; n – liczba przęseł po 26, (0,0) = środek dołu
function ozPlotek(n) {
  const W = 26,
    x0 = (-n * W) / 2;
  ctx.fillStyle = TS.sh;
  rr(x0 - 2, -1, n * W + 10, 5, 2.5);
  ctx.fill();
  for (const y of [-15, -7]) {
    ctx.fillStyle = OZ.stDD;
    rr(x0, y + 1, n * W, 3.4, 1.4);
    ctx.fill();
    ctx.fillStyle = OZ.st;
    rr(x0, y, n * W, 3, 1.4);
    ctx.fill();
  }
  for (let i = 0; i < n * 3 + 1; i++) {
    const x = x0 + (i * W) / 3,
      sl = i % 3 === 0,
      h = sl ? 22 : 17,
      w = sl ? 5 : 4;
    ctx.fillStyle = OZ.stDD;
    ctx.beginPath();
    ctx.moveTo(x - w / 2 + 1.2, 1);
    ctx.lineTo(x - w / 2 + 1.2, -h + 2);
    ctx.lineTo(x + 1.2, -h - 1.5);
    ctx.lineTo(x + w / 2 + 1.2, -h + 2);
    ctx.lineTo(x + w / 2 + 1.2, 1);
    ctx.fill();
    ctx.fillStyle = OZ.stL;
    ctx.beginPath();
    ctx.moveTo(x - w / 2, 1);
    ctx.lineTo(x - w / 2, -h + 2);
    ctx.lineTo(x, -h - 1.5);
    ctx.lineTo(x + w / 2, -h + 2);
    ctx.lineTo(x + w / 2, 1);
    ctx.fill();
  }
  for (let i = 0; i < n; i++) {
    const a = x0 + i * W;
    ozLinia(OZ.rfDD, 1.1, () => {
      ctx.moveTo(a, -19);
      ctx.quadraticCurveTo(a + W / 2, -10, a + W, -19);
    });
    for (let j = 1; j < 4; j++) {
      const u = j / 4,
        x = a + W * u,
        y = -19 + 18 * u * (1 - u);
      ctx.fillStyle = j === 2 ? OZ.rfL : OZ.rfD;
      ctx.beginPath();
      ctx.moveTo(x - 3, y);
      ctx.lineTo(x + 3, y);
      ctx.lineTo(x, y + 6.5);
      ctx.fill();
    }
    if (i % 2) dnBlossom(a, -19, 3.4, TS.fl, DM.core);
  }
}
Object.assign(SKY_DECO, { ozWiatrak, ozBalon, ozLuk, ozKrysztaly, ozTulipany, ozWiatraczek, ozPlotek });
Object.assign(DM_SH, { ozWiatrak: 44, ozBalon: 40, ozLuk: 50, ozKrysztaly: 20, ozWiatraczek: 9, ozTulipany: 0.01, ozPlotek: 0.01 }); // grządka i płotek mają własny cień
Object.assign(TP_RUCH, {
  ozWiatraczek: (t, w, it, i) => {
    ctx.translate(0, -36);
    ctx.rotate(0.3 + i + 1.1 * t + 2.2 * zjKat());
    dmSprite("ozSkrzydelka", it[3], [-16, -16, 16, 16], ozSkrzydelka);
  },
  // z "r" w układzie cała wieża i tulipany są w warstwie ruchomej, bo tulipany kładą się w podmuchu za wieżą
  ozTulipany: (t, w, it) => {
    if (it[6]) (ctx.translate(0, 20), tpKolysz(w, 0.035, () => (ctx.translate(0, -20), dmSprite("ozTulipany", it[3], [-10, -140, 175, 30], ozTulipany))));
  },
  ozPiwonie: (t, w, it) => {
    if (it[6]) dmSprite("ozPiw" + it[4], it[3], [-34, -34, 34, 14], () => ozPiwonie(it[4]));
  },
  ozWiatrak: (t, w, it) => {
    if (it[6]) dmSprite("ozWiatrak", it[3], [-60, -150, 60, 32], ozWiatrak);
    ctx.translate(0, -94);
    ctx.rotate(0.42 + 0.32 * t + zjKat());
    dmSprite("ozSmigi", it[3], [-70, -70, 70, 70], ozSmigi);
  },
  ozBalon: (t, w, it) => tpKolysz(w, 0.022, () => dmSprite("ozBalon", it[3], [-46, -148, 46, 10], ozBalonGora)),
  ozKrysztaly: (t, w, it, i) => {
    if (CALM) return;
    for (const [x, y, o] of [
      [-9, -26, 0],
      [8, -34, 1.7],
      [17, -16, 3.1],
    ]) {
      const p = Math.max(0, Math.sin(1.1 * t + o + i)) ** 6,
        q = 4.6 * p;
      if (p < 0.05) continue;
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      for (let k = 0; k < 8; k++) {
        const a = k * 0.7854,
          r = k % 2 ? q * 0.25 : q;
        ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      }
      ctx.fill();
    }
  },
});
