// 28w_niebo_ozdoby5.js — Little Bean Defense, nowa mapa 1: ozdoby pod widok 3/4 (jak 28s: elipsy w podstawach, światło z lewej u góry, barwy z OZ i TS).
// Części ruchome (śmigi, powłoka balonu, błyski kryształów) dopisane do TP_RUCH (28u) – w warstwie stałej ich nie ma.
// kępka pnącza: pięć listków w trzech tonach wokół środka
function ozLisc(x, y, q, k) {
  dmIn(x, y, q / 5, k * 1.3, () => {
    for (let i = 0; i < 5; i++) {
      const a = i * 1.257;
      tpLeaf(a, 8.2, 3.6, TS.fol[0][i % 2], TS.fol[1][1 + (i % 3)], 0);
    }
    ctx.fillStyle = TS.fol[1][3];
    circ(0, 0, 1.3);
  });
}
// kamienny mur na walcu: przesunięte rzędy cegieł, tylko część zaznaczona, żeby ściana nie drgała
function ozCegly(y0, y1, r0, r1, ry) {
  for (let j = 0, y = y0 - 9; y > y1 + 6; y -= 9, j++) {
    const k = (y0 - y) / (y0 - y1),
      r = r0 + (r1 - r0) * k;
    for (let i = 0; i < 6; i++) {
      if ((i * 5 + j * 3) % 4 === 0) continue;
      const a = 0.25 + ((i + (j % 2) * 0.5) / 6) * 2.7,
        b = a + 0.3;
      ozLinia(Math.cos(a) < -0.1 ? OZ.stDD : OZ.stD, 1.5, () => ctx.ellipse(0, y, r - 1, ry * (1 - 0.35 * k), 0, a, b));
    }
  }
}
// okno z łukiem, parapetem i skrzynką kwiatów
function ozOkno(x, y, s) {
  dmIn(x, y, s, 0, () => {
    ctx.fillStyle = OZ.stDD;
    ctx.beginPath();
    ctx.moveTo(-7, 0);
    ctx.lineTo(-7, -9);
    ctx.arc(0, -9, 7, Math.PI, 0);
    ctx.lineTo(7, 0);
    ctx.fill();
    ctx.fillStyle = "#7F8FE0";
    ctx.beginPath();
    ctx.moveTo(-5, 0);
    ctx.lineTo(-5, -9);
    ctx.arc(0, -9, 5, Math.PI, 0);
    ctx.lineTo(5, 0);
    ctx.fill();
    ctx.fillStyle = "#B9C9FA";
    ctx.beginPath();
    ctx.moveTo(-5, -4);
    ctx.lineTo(-5, -9);
    ctx.arc(0, -9, 5, Math.PI, -0.9);
    ctx.fill();
    ozLinia(OZ.stL, 1.3, () => {
      ctx.moveTo(0, -14);
      ctx.lineTo(0, 0);
      ctx.moveTo(-5, -6);
      ctx.lineTo(5, -6);
    });
    ctx.fillStyle = OZ.rfD;
    rr(-8.5, -1, 17, 5, 1.5);
    ctx.fill();
    ctx.fillStyle = OZ.rf;
    rr(-8.5, -1, 17, 2.6, 1.3);
    ctx.fill();
    for (const [a, b, q] of [
      [-6, -2, 2.6],
      [-1.5, -3, 2.9],
      [3, -2, 2.6],
      [6.6, -1.6, 2.1],
    ]) {
      ctx.fillStyle = TS.fol[1][1];
      circ(a, b + 1, q);
      dnBlossom(a, b - 0.4, q * 0.85, TS.fl, DM.core);
    }
  });
}
// Wielki wiatrak: podest, stożkowa wieża z cegieł, drzwi, okna, galeryjka, pnącze, dach-kwiat; śmigi w TP_RUCH
function ozWiatrak() {
  ozWalec(4, 50, 19, 5, OZ.stD, OZ.stDD, OZ.st);
  ozWalec(-1, 42, 15.5, 5, OZ.st, OZ.stD, OZ.stL);
  const g = ctx.createLinearGradient(-32, 0, 32, 0);
  g.addColorStop(0, OZ.stL);
  g.addColorStop(0.45, OZ.st);
  g.addColorStop(1, OZ.stDD);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(0, -7, 32, 11.5, 0, 0, Math.PI);
  ctx.lineTo(-20, -104);
  ctx.ellipse(0, -104, 20, 7, 0, Math.PI, 0);
  ctx.lineTo(32, -7);
  ctx.fill();
  ozCegly(-7, -104, 32, 20, 11.5);
  // drzwi ze schodkami
  ozWalec(8, 15, 5, 3, OZ.stD, OZ.stDD, OZ.stL);
  ctx.fillStyle = OZ.stDD;
  ctx.beginPath();
  ctx.moveTo(-12, 4);
  ctx.lineTo(-12, -17);
  ctx.arc(0, -17, 12, Math.PI, 0);
  ctx.lineTo(12, 4);
  ctx.quadraticCurveTo(0, 7, -12, 4);
  ctx.fill();
  ctx.fillStyle = OZ.stL;
  ctx.beginPath();
  ctx.moveTo(-11, 4);
  ctx.lineTo(-11, -17);
  ctx.arc(0, -17, 11, Math.PI, 0);
  ctx.lineTo(11, 4);
  ctx.quadraticCurveTo(0, 6, -11, 4);
  ctx.fill();
  ctx.fillStyle = OZ.rfD;
  ctx.beginPath();
  ctx.moveTo(-8, 4.4);
  ctx.lineTo(-8, -17);
  ctx.arc(0, -17, 8, Math.PI, 0);
  ctx.lineTo(8, 4.4);
  ctx.quadraticCurveTo(0, 6, -8, 4.4);
  ctx.fill();
  ctx.fillStyle = OZ.rf;
  for (const x of [-7, -2.2, 2.6]) {
    ctx.fillRect(x, -19 + Math.abs(x + 0.2) * 0.4, 3.8, 23);
  }
  ctx.fillStyle = DM.core;
  circ(4.8, -6, 1.4);
  ozOkno(-17, -30, 0.85);
  ozOkno(15, -36, 0.85);
  // galeryjka
  ozWalec(-55, 34, 11.5, 5, OZ.rfD, OZ.rfDD, OZ.rfL);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(0, -60, 26, 8.6, 0, 0, Math.PI);
  ctx.lineTo(-24.6, -72);
  ctx.lineTo(24.6, -72);
  ctx.fill();
  for (let i = 0; i <= 8; i++) {
    const a = 0.05 + (i / 8) * 3.04,
      x = Math.cos(a) * 33,
      y = -60 + Math.sin(a) * 11;
    ozLinia(OZ.stD, 2.4, () => {
      ctx.moveTo(x + 0.6, y);
      ctx.lineTo(x + 0.6, y - 10);
    });
    ozLinia(OZ.stL, 1.7, () => {
      ctx.moveTo(x, y);
      ctx.lineTo(x, y - 10);
    });
  }
  ozLinia(OZ.stD, 3.2, () => ctx.ellipse(0, -69.4, 33, 11, 0, 0, Math.PI));
  ozLinia(OZ.stL, 2.4, () => ctx.ellipse(0, -70.4, 33, 11, 0, 0, Math.PI));
  // pnącze wspina się z lewej, z kwiatkami
  for (const [x, y, q] of [
    [-30, -6, 5],
    [-31, -13, 4.6],
    [-27, -19, 4.4],
    [-29, -26, 4],
    [-25, -33, 4.2],
    [-27, -40, 3.6],
    [-24, -47, 3.4],
    [29, -5, 5],
    [27, -12, 4.2],
    [28, -19, 3.4],
  ])
    ozLisc(x, y, q, x);
  for (const [x, y] of [
    [-31, -10],
    [-26, -24],
    [-27, -37],
    [28, -9],
  ])
    dnBlossom(x, y, 2.8, TS.fl, DM.core);
  ctx.fillStyle = OZ.rfDD;
  ell(0, -103, 25.5, 9.6);
  ctx.save();
  ctx.beginPath();
  ctx.rect(-26.5, -142, 53, 60);
  ctx.clip();
  ozPlatki(-104, 25, 9.5, 32, 14);
  ctx.restore();
  ctx.fillStyle = DM.core;
  circ(0, -139, 3.6);
  ctx.fillStyle = DM.coreL;
  circ(-1, -140, 1.5);
}
// śmigi: cztery ramiona z kratką i płótnem, na końcach zaokrąglone jak płatki
function ozSmigi() {
  for (let i = 0; i < 4; i++)
    dmIn(0, 0, 1, i * 1.5708, () => {
      ctx.fillStyle = "rgba(70,45,120,.22)";
      rr(3, -55, 16, 42, 7);
      ctx.fill();
      ctx.fillStyle = OZ.rfD;
      rr(1, -56, 16, 42, 7);
      ctx.fill();
      ctx.fillStyle = OZ.stL;
      rr(2.4, -54.6, 13.2, 39.2, 6);
      ctx.fill();
      ctx.fillStyle = OZ.rfLL;
      rr(9, -54.6, 6.6, 39.2, 5);
      ctx.fill();
      for (let y = -47; y < -17; y += 9)
        ozLinia(OZ.rf, 1.5, () => {
          ctx.moveTo(1.6, y);
          ctx.lineTo(16, y);
        });
      ozLinia(OZ.rf, 1.5, () => {
        ctx.moveTo(9, -54);
        ctx.lineTo(9, -16);
      });
      ozLinia(TS.bark[2], 4.4, () => {
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -56);
      });
      ozLinia(TS.bark[1], 2, () => {
        ctx.moveTo(-0.8, 0);
        ctx.lineTo(-0.8, -56);
      });
    });
  ctx.fillStyle = OZ.rfDD;
  circ(0, 0, 8);
  ctx.fillStyle = OZ.rfL;
  circ(-0.6, -0.8, 6.6);
  dnBlossom(0, 0, 6, OZ.stL, DM.core);
}
// Balon na uwięzi: drewniany podest z pachołkami i linami; kosz stoi na podeście, powłoka kołysze się (TP_RUCH)
function ozBalon() {
  ozWalec(4, 44, 17, 6, OZ.stD, OZ.stDD, OZ.st);
  ctx.fillStyle = OZ.stL;
  ell(0, -2.4, 37, 13.4);
  ozLinia(OZ.stD, 1.6, () => ctx.ellipse(0, -2, 29, 10, 0, 0, 6.2832));
}
function ozBalonGora() {
  // liny do pachołków, kosz z wikliny, worki z piaskiem
  for (const sd of [-1, 1]) {
    dmIn(sd * 34, 2, 1, 0, () => {
      ozWalec(0, 4.6, 1.9, 9, TS.bark[0], TS.bark[2], TS.bark[1]);
      ozLinia(OZ.rfLL, 1.8, () => ctx.ellipse(0, -4, 4.6, 1.9, 0, 0, Math.PI));
    });
    ozLinia("#E9D5C2", 1.5, () => {
      ctx.moveTo(sd * 33, -3);
      ctx.quadraticCurveTo(sd * 24, -8, sd * 14, -20);
    });
  }
  const w = "#C99474",
    wD = "#A87060",
    wL = "#E3B48F";
  ozWalec(0, 15, 5.6, 19, w, wD, "#8C5C58");
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 6; i++) {
      const a = 0.2 + ((i + (j % 2) * 0.5) / 6) * 2.6;
      ozLinia(j % 2 ? wL : wD, 1.7, () => ctx.ellipse(0, -2 - j * 4.4, 14.6, 5.2, 0, a, a + 0.24));
    }
  ozLinia(wL, 3, () => ctx.ellipse(0, -19, 15, 5.6, 0, 0, 6.2832));
  for (const x of [-11, 11]) {
    ctx.fillStyle = OZ.rfDD;
    ell(x + 0.6, -7, 3.6, 5);
    ctx.fillStyle = OZ.rfL;
    ell(x, -7.6, 3.2, 4.5);
    ozLinia(wL, 1.2, () => {
      ctx.moveTo(x, -12);
      ctx.lineTo(x, -18);
    });
  }
  for (const x of [-13, -5, 5, 13])
    ozLinia("#E9D5C2", 1.3, () => {
      ctx.moveTo(x, -20);
      ctx.lineTo(x * 1.25, -46);
    });
  // powłoka: pasy w dwóch barwach zwężające się ku górze i dołowi
  const Y = -96,
    R = 42,
    top = Y - R - 2,
    bot = -46,
    seg = (u) => (y) => {
      const k = y < Y ? Math.sqrt(Math.max(0, 1 - ((Y - y) / (R + 2)) ** 2)) : 0.3 + 0.7 * Math.cos(((y - Y) / (bot - Y)) * 1.5708);
      return u * R * k;
    },
    pas = (a, b, c) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      const A = seg(a),
        B = seg(b);
      for (let i = 0; i <= 26; i++) {
        const y = top + ((bot - top) * i) / 26;
        ctx.lineTo(A(y), y);
      }
      for (let i = 26; i >= 0; i--) {
        const y = top + ((bot - top) * i) / 26;
        ctx.lineTo(B(y), y);
      }
      ctx.fill();
    },
    U = [-1, -0.8, -0.46, 0, 0.46, 0.8, 1];
  for (let i = 0; i < 6; i++) pas(U[i], U[i + 1] + (i < 5 ? 0.01 : 0), i % 2 ? [OZ.stL, "#F3E6DC", "#D9C5CB"][i >> 1] : [OZ.rfL, OZ.rf, OZ.rfD][i >> 1]);
  ctx.fillStyle = "rgba(255,255,255,.5)";
  ctx.beginPath();
  ctx.moveTo(-31, Y + 2);
  ctx.quadraticCurveTo(-31, Y - 24, -13, Y - 35);
  ctx.quadraticCurveTo(-24, Y - 20, -25, Y + 2);
  ctx.fill();
  // girlanda z chorągiewek i kwiatów na równiku
  ozLinia(OZ.rfDD, 1.4, () => {
    ctx.moveTo(-41, Y + 8);
    ctx.quadraticCurveTo(0, Y + 24, 41, Y + 8);
  });
  for (let i = 0; i < 9; i++) {
    const u = (i + 0.5) / 9,
      x = -41 + 82 * u,
      y = Y + 8 + 32 * u * (1 - u);
    if (i % 2) dnBlossom(x, y + 1.5, 4.2, TS.fl, DM.core);
    else {
      ctx.fillStyle = i % 4 ? OZ.rfD : OZ.rfDD;
      ctx.beginPath();
      ctx.moveTo(x - 4, y - 0.5);
      ctx.lineTo(x + 4, y + 0.5);
      ctx.lineTo(x, y + 9);
      ctx.fill();
    }
  }
  ozWalec(-44, 13.5, 4, 4, OZ.rfD, OZ.rfDD, OZ.rf);
  ctx.fillStyle = OZ.rfDD;
  ell(0, top + 3, 8, 2.6);
  ctx.fillStyle = DM.core;
  circ(0, top, 3.2);
  ctx.fillStyle = DM.coreL;
  circ(-1, top - 1, 1.3);
}
// Kamienny łuk: podest, dwie kolumny z bokiem widzianym z ukosa, kliny łuku, złamana kolumna, wazon i kwitnąca girlanda
function ozLuk() {
  ozWalec(5, 58, 17, 5, OZ.stD, OZ.stDD, OZ.st);
  ctx.fillStyle = OZ.stL;
  ell(0, -0.6, 51, 13.8);
  ozLinia(OZ.stD, 1.4, () => {
    ctx.moveTo(-44, 0);
    ctx.lineTo(44, 0);
    ctx.moveTo(-14, -13);
    ctx.lineTo(-20, 12);
    ctx.moveTo(16, -13);
    ctx.lineTo(22, 12);
  });
  const cy = -42,
    luk = (dx, dy, c) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(dx, cy + dy, 37, Math.PI, 0);
      ctx.lineTo(23 + dx, cy + dy);
      ctx.arc(dx, cy + dy, 23, 0, Math.PI, true);
      ctx.closePath();
      ctx.fill();
    };
  luk(5, -3, OZ.stDD);
  for (const x of [-30, 30]) {
    ctx.fillStyle = OZ.stDD;
    ctx.fillRect(x - 1, cy - 3, 11, 42);
    ctx.fillStyle = OZ.stD;
    ctx.fillRect(x - 6, cy, 12, 42);
    ctx.fillStyle = OZ.st;
    ctx.fillRect(x - 6, cy, 8, 42);
    ctx.fillStyle = OZ.stL;
    ctx.fillRect(x - 5, cy, 2.6, 42);
    for (const [y, w, h] of [
      [-3, 19, 6],
      [-7, 15, 4.5],
      [cy - 3, 19, 5.5],
      [cy + 2, 15, 4],
    ]) {
      ctx.fillStyle = OZ.stDD;
      rr(x - w / 2 + 2, y - 1, w, h, 1.6);
      ctx.fill();
      ctx.fillStyle = OZ.st;
      rr(x - w / 2, y, w, h, 1.6);
      ctx.fill();
      ctx.fillStyle = OZ.stL;
      rr(x - w / 2, y, w, h * 0.45, 1.4);
      ctx.fill();
    }
  }
  luk(0, 0, OZ.stD);
  for (let i = 0; i < 9; i++) {
    const a = Math.PI + (i / 9) * Math.PI + 0.025,
      b = Math.PI + ((i + 1) / 9) * Math.PI - 0.025,
      q = i === 4 ? 40 : 36.4;
    ctx.fillStyle = i === 4 ? OZ.rfL : i % 2 ? OZ.st : OZ.stL;
    ctx.beginPath();
    ctx.arc(0, cy, q, a, b);
    ctx.arc(0, cy, 24, b, a, true);
    ctx.fill();
  }
  // złamana kolumna i wazon
  dmIn(51, 0, 1, 0, () => {
    ozWalec(5, 9, 3.4, 4, OZ.st, OZ.stD, OZ.stL);
    ozWalec(1, 6.4, 2.4, 16, OZ.st, OZ.stDD, OZ.stL);
    ctx.fillStyle = OZ.stD;
    ell(1, -15, 4, 1.4);
    ctx.fillStyle = TS.fol[1][1];
    circ(-5, -13, 3);
    circ(-7, -9, 2.6);
    ctx.fillStyle = TS.fol[1][3];
    circ(-5.6, -13.8, 1.4);
  });
  dmIn(0, 5, 1, 0, () => ozMisa(0, 0, 0.95));
  // girlanda: gęściej z lewej, zwisa na prawą kolumnę
  for (let i = 0; i < 17; i++) {
    const a = Math.PI * (0.98 + i * 0.047),
      q = 33 + 5 * Math.sin(i * 2.1),
      x = Math.cos(a) * q,
      y = cy + Math.sin(a) * q,
      r = 5.8 - i * 0.13 + Math.sin(i * 1.7);
    ozLisc(x, y, r, i);
  }
  for (const [x, y, q] of [
    [-37, -34, 4.6],
    [-38, -23, 4],
    [-35, -12, 3.6],
    [37, -36, 3.8],
    [38, -28, 3],
  ])
    ozLisc(x, y, q, y);
  for (const [x, y, q, c] of [
    [-35, -46, 5, 1],
    [-27, -63, 5.6, 0],
    [-13, -76, 5, 1],
    [3, -79, 4.4, 0],
    [-38, -28, 4, 0],
    [18, -74, 3.8, 1],
    [37, -34, 3.6, 0],
  ])
    dnBlossom(x, y, q, c ? TS.fl : OZ.rfL, DM.core);
}
// Kępa kryształów: pięć brył z trzema ściankami na kamykach
function ozKrysztaly() {
  for (const [x, y, q] of [
    [-20, 1, 6],
    [21, 2, 6.5],
    [-9, 5, 5],
    [9, 6, 5.4],
  ])
    dmPebble(x, y, q, q * 0.75);
  for (const [x, y, h, w, l] of [
    [-7, 0, 34, 6.5, -0.2],
    [9, 0, 40, 7.5, 0.13],
    [-15, 2, 20, 5, -0.42],
    [18, 3, 22, 5.4, 0.42],
    [1, 4, 27, 6.4, -0.03],
  ])
    dmIn(x, y, 1, l, () => {
      dmPoly(
        [
          [-w, 0],
          [-w, -h * 0.7],
          [0, -h],
          [w, -h * 0.66],
          [w, 0],
          [0, 3],
        ],
        "#6FB4EE",
      );
      dmPoly(
        [
          [-w, 0],
          [-w, -h * 0.7],
          [0, -h],
          [-w * 0.15, -h * 0.6],
          [-w * 0.15, 2.5],
        ],
        "#BDE8FC",
      );
      dmPoly(
        [
          [w, 0],
          [w, -h * 0.66],
          [0, -h],
          [w * 0.45, -h * 0.58],
          [w * 0.45, 1.4],
        ],
        "#4E8FDC",
      );
      dmPoly(
        [
          [-w * 0.8, -h * 0.68],
          [0, -h],
          [-w * 0.3, -h * 0.62],
        ],
        "#F1FBFF",
      );
    });
}
// ---------- motyw wiatru: tulipany, wiatraczki, płotek (lbd-0.9.27) ----------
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
