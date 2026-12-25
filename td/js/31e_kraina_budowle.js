// 31e_kraina_budowle.js — Little Bean Defense: budowle ekranu Krainy Wiatru – Pałac Wiatrów (krPalac), wieża burzowa (krWiezaB), latawce, domek i pomost przystani.
// Taras, chmury, schody i ścieżka – 31.
const krPalac = (x, y, s) =>
  dmIn(x, y, s, 0, () => {
    // Pałac Wiatrów: każda wieża inna, dachy wygięte wiatrem, stoi na obłoku
    ctx.fillStyle = "rgba(48,60,120,.22)";
    ell(16, 12, 122, 24);
    krMur(50, -20, 21, 112, [
      [-3, -88, 0.95],
      [5, -56, 0.8],
    ]);
    krCzapka(50, -138, 28, 58, 22);
    // mostek między wieżami
    ctx.fillStyle = OZ.stDD;
    rr(4, -86, 36, 12, 3);
    ctx.fill();
    ctx.fillStyle = OZ.stL;
    rr(4, -88, 36, 9, 3);
    ctx.fill();
    for (const q of [12, 20, 28])
      ozLinia(OZ.stL, 2, () => {
        ctx.moveTo(q, -88);
        ctx.lineTo(q, -97);
      });
    ozLinia(OZ.stL, 2.6, () => {
      ctx.moveTo(6, -98);
      ctx.lineTo(34, -98);
    });
    krMur(-22, -10, 32, 142, [[14, -40, 0.9]]);
    krCzapka(-22, -156, 41, 74, 34);
    krWstega(12, -140, 46, "#FDD0B0", "#F0A080");
    krMur(-82, 0, 21, 60, [[-4, -34, 1]]);
    krCzapka(-82, -64, 29, 46, 18);
    // niska sala z arkadami i falistym daszkiem
    ctx.fillStyle = OZ.st;
    rr(10, -44, 82, 48, 3);
    ctx.fill();
    ctx.fillStyle = "#CFC0CB";
    ctx.fillRect(74, -42, 18, 46);
    ctx.fillStyle = OZ.stL;
    ctx.fillRect(10, -42, 6, 46);
    for (const a of [28, 50, 72]) {
      ctx.fillStyle = OZ.stDD;
      ctx.beginPath();
      ctx.moveTo(a - 8.6, 2);
      ctx.lineTo(a - 8.6, -19);
      ctx.arc(a, -19, 8.6, Math.PI, 0);
      ctx.lineTo(a + 8.6, 2);
      ctx.fill();
      ctx.fillStyle = "#7F9BE6";
      ctx.beginPath();
      ctx.moveTo(a - 6.6, 2);
      ctx.lineTo(a - 6.6, -18);
      ctx.arc(a, -18, 6.6, Math.PI, 0);
      ctx.lineTo(a + 6.6, 2);
      ctx.fill();
      ctx.fillStyle = "#B9CDFA";
      ctx.beginPath();
      ctx.moveTo(a - 6.6, -4);
      ctx.lineTo(a - 6.6, -18);
      ctx.arc(a, -18, 6.6, Math.PI, -0.8);
      ctx.fill();
    }
    ctx.fillStyle = OZ.rfDD;
    rr(4, -47, 94, 9, 3);
    ctx.fill();
    dmPoly(
      [
        [4, -40],
        [20, -64],
        [84, -64],
        [98, -40],
      ],
      OZ.rf,
    );
    dmPoly(
      [
        [4, -40],
        [20, -64],
        [44, -64],
        [34, -40],
      ],
      OZ.rfL,
    );
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i < 3 ? OZ.rfLL : i < 6 ? OZ.rfL : OZ.rf;
      ctx.beginPath();
      ctx.arc(10 + i * 11.7, -41, 5.9, 0, Math.PI);
      ctx.fill();
    }
    krMur(102, 4, 14, 40, [[-2, -20, 0.8]]);
    krCzapka(102, -40, 20, 32, 12);
    // wielki wiatraczek na głównej wieży
    ctx.fillStyle = "rgba(70,60,130,.25)";
    circ(-18, -98, 33);
    // drzwi, nad nimi zawijas wiatru
    dmIn(-22, 4, 1, 0, () => {
      for (const [w, yy] of [
        [30, 12],
        [24, 7],
      ])
        ozWalec(yy, w, w * 0.32, 5, OZ.stD, OZ.stDD, OZ.stL);
      ctx.fillStyle = OZ.stDD;
      ctx.beginPath();
      ctx.moveTo(-17, 3);
      ctx.lineTo(-17, -25);
      ctx.arc(0, -25, 17, Math.PI, 0);
      ctx.lineTo(17, 3);
      ctx.fill();
      ctx.fillStyle = OZ.stL;
      ctx.beginPath();
      ctx.moveTo(-16, 3);
      ctx.lineTo(-16, -25);
      ctx.arc(-0.6, -25, 15.5, Math.PI, 0);
      ctx.lineTo(15, 3);
      ctx.fill();
      ctx.fillStyle = "#E08F74";
      ctx.beginPath();
      ctx.moveTo(-12, 3);
      ctx.lineTo(-12, -25);
      ctx.arc(0, -25, 12, Math.PI, 0);
      ctx.lineTo(12, 3);
      ctx.fill();
      ctx.fillStyle = "#F7B48F";
      ctx.beginPath();
      ctx.moveTo(-10.4, 3);
      ctx.lineTo(-10.4, -25);
      ctx.arc(-0.5, -25, 10, Math.PI, -1.57);
      ctx.lineTo(-0.8, 3);
      ctx.fill();
      ctx.fillRect(1.2, -34, 7, 37);
      ctx.fillStyle = DM.core;
      circ(4, -13, 1.6);
      circ(-3.6, -13, 1.6);
    });
    // obłok u podstawy
    for (const [a, b, q] of [
      [-104, 12, 13],
      [-66, 16, 12],
      [66, 15, 13],
      [112, 14, 13],
    ])
      krChmura(a, b, q, ["#A9CBEE", "#CDE3F8", "#E6F2FD", "#FFFFFF"]);
  });
// wielki wiatraczek na głównej wieży pałacu, wokół (0, 0) – kręci się (31c)
function krWiatraczek() {
  for (let i = 0; i < 8; i++)
    dmIn(0, 0, 1, i * 0.7854, () => {
      ctx.fillStyle = i % 2 ? "#E8D9CC" : "#E08F74";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-4, -14, -2, -30, 6, -37);
      ctx.bezierCurveTo(20, -30, 16, -12, 0, 0);
      ctx.fill();
      ctx.fillStyle = i % 2 ? "#FFFAF0" : "#F7B48F";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-4, -14, -2, -30, 6, -37);
      ctx.bezierCurveTo(8, -24, 6, -12, 0, 0);
      ctx.fill();
    });
  ctx.fillStyle = DM.coreD;
  circ(0.6, 1, 6);
  ctx.fillStyle = DM.core;
  circ(0, 0, 5.4);
  ctx.fillStyle = DM.coreL;
  circ(-1.4, -1.6, 2.2);
}
const krWiezaB = (x, y, s) =>
  dmIn(x, y, s, 0, () => {
    // wieża burzowa: latarnia z piorunochronem
    ctx.fillStyle = "rgba(40,48,110,.28)";
    ell(22, 6, 58, 15);
    ozWalec(5, 48, 17, 7, OZ.stD, OZ.stDD, OZ.st);
    ozWalec(-2, 39, 13.5, 6, OZ.st, OZ.stD, OZ.stL);
    const g = ctx.createLinearGradient(-28, 0, 28, 0);
    g.addColorStop(0, OZ.stL);
    g.addColorStop(0.45, OZ.st);
    g.addColorStop(1, "#B5A6C4");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, -8, 28, 10, 0, 0, Math.PI);
    ctx.lineTo(-18, -98);
    ctx.lineTo(18, -98);
    ctx.lineTo(28, -8);
    ctx.fill();
    for (const [a, b, r0, r1] of [
      [-32, -46, 25.4, 23.9],
      [-70, -82, 21.2, 19.8],
    ]) {
      ctx.fillStyle = OZ.rf;
      ctx.beginPath();
      ctx.ellipse(0, a, r0, 8, 0, Math.PI, 0, true);
      ctx.lineTo(r1, b);
      ctx.ellipse(0, b, r1, 7, 0, 0, Math.PI);
      ctx.fill();
      ctx.fillStyle = "rgba(60,62,140,.25)";
      ctx.beginPath();
      ctx.moveTo(r0 * 0.35, a + 7.5);
      ctx.lineTo(r0, a);
      ctx.lineTo(r1, b);
      ctx.lineTo(r1 * 0.35, b + 6.7);
      ctx.fill();
    }
    ozCegly(-8, -98, 28, 18, 10);
    ctx.fillStyle = OZ.stDD;
    ctx.beginPath();
    ctx.moveTo(-10, 2);
    ctx.lineTo(-10, -14);
    ctx.arc(0, -14, 10, Math.PI, 0);
    ctx.lineTo(10, 2);
    ctx.fill();
    ctx.fillStyle = OZ.rfD;
    ctx.beginPath();
    ctx.moveTo(-8, 2);
    ctx.lineTo(-8, -14);
    ctx.arc(0, -14, 8, Math.PI, 0);
    ctx.lineTo(8, 2);
    ctx.fill();
    ctx.fillStyle = OZ.rf;
    ctx.fillRect(-6, -17, 4, 19);
    ctx.fillRect(0, -19, 4, 21);
    ctx.fillStyle = DM.core;
    circ(5, -7, 1.3);
    ozOkno(-5, -52, 0.85);
    ozWalec(-94, 28, 9.5, 5, OZ.rfD, OZ.rfDD, OZ.rfL); // galeryjka i przeszklona latarnia
    ctx.fillStyle = "#F4C356";
    ctx.fillRect(-14, -124, 28, 24);
    ell(0, -100, 14, 4.8);
    ctx.fillStyle = "#FFE9A6";
    ctx.fillRect(-14, -124, 13, 23);
    for (const q of [-14, -5, 5, 14])
      ozLinia(OZ.stL, 2.4, () => {
        ctx.moveTo(q, -124);
        ctx.lineTo(q, -99 + (Math.abs(q) < 9 ? 3 : 0));
      });
    for (let i = 0; i <= 7; i++) {
      const a = 0.05 + (i / 7) * 3.04,
        q = Math.cos(a) * 27,
        w = -99 + Math.sin(a) * 9;
      ozLinia(OZ.stL, 1.7, () => {
        ctx.moveTo(q, w);
        ctx.lineTo(q, w - 9);
      });
    }
    ozLinia(OZ.stL, 2.3, () => ctx.ellipse(0, -108.5, 27, 9, 0, 0, Math.PI));
    ozPlatki(-125, 18.5, 6.4, 26, 12);
    ozLinia("#8A6FB4", 3, () => {
      ctx.moveTo(0, -150);
      ctx.lineTo(0, -178);
    });
    ctx.fillStyle = DM.coreD;
    circ(0.8, -179, 6);
    ctx.fillStyle = DM.core;
    circ(0, -180, 5.6);
    ctx.fillStyle = DM.coreL;
    circ(-1.6, -182, 2.2);
  });
const krPret = (x, y, s) =>
  dmIn(x, y, s, 0, () => {
    ctx.fillStyle = "rgba(40,48,110,.25)";
    ell(5, 2, 14, 4);
    ozWalec(2, 9, 3.6, 5, OZ.st, OZ.stDD, OZ.stL);
    ozLinia("#6C5AA0", 3.4, () => {
      ctx.moveTo(0, -4);
      ctx.lineTo(0, -42);
    });
    ozLinia("#A08FD0", 1.4, () => {
      ctx.moveTo(-0.7, -4);
      ctx.lineTo(-0.7, -42);
    });
    for (const q of [-16, -25])
      ozLinia(OZ.stL, 3, () => {
        ctx.moveTo(-3, q);
        ctx.lineTo(3, q);
      });
    ctx.fillStyle = DM.core;
    circ(0, -44, 4.4);
    ctx.fillStyle = DM.coreL;
    circ(-1.2, -45.4, 1.7);
  });
const krLatawiec = (x, y, s, a, c, X, Y) => {
  ozLinia("rgba(255,255,255,.85)", 1.3, () => {
    ctx.moveTo(X, Y);
    ctx.quadraticCurveTo((x + X) / 2 + 18, (y + Y) / 2 + 24, x, y);
  });
  dmIn(x, y, s, a, () => {
    ozLinia(c[2], 1.8, () => {
      ctx.moveTo(0, 22);
      ctx.bezierCurveTo(-12, 32, 10, 40, -4, 54);
    });
    for (const [q, w] of [
      [-3, 32],
      [3, 41],
      [-3, 52],
    ]) {
      ctx.fillStyle = c[0];
      ell(q - 3, w, 4, 2.2, 0.5);
      ell(q + 3, w, 4, 2.2, -0.5);
    }
    dmPoly(
      [
        [0, -20],
        [-16, -2],
        [0, 24],
        [16, -2],
      ],
      c[1],
    );
    dmPoly(
      [
        [0, -20],
        [-16, -2],
        [0, -2],
      ],
      c[3],
    );
    dmPoly(
      [
        [0, 24],
        [0, -2],
        [16, -2],
      ],
      c[2],
    );
    dmPoly(
      [
        [0, -20],
        [0, -2],
        [16, -2],
      ],
      c[0],
    );
    ozLinia("#FFFAF0", 1.4, () => {
      ctx.moveTo(0, -20);
      ctx.lineTo(0, 24);
      ctx.moveTo(-16, -2);
      ctx.lineTo(16, -2);
    });
  });
};
const krDomek = (x, y, s) =>
  dmIn(x, y, s, 0, () => {
    // dom kapitana przystani z rękawem wiatru
    ctx.fillStyle = "rgba(48,60,120,.24)";
    ell(16, 4, 50, 13);
    ozWalec(5, 42, 14, 6, OZ.stD, OZ.stDD, OZ.st);
    ozWalec(-2, 31, 11, 40, OZ.st, "#CBBBCB", OZ.stL);
    ozCegly(-2, -42, 31, 31, 11);
    ctx.fillStyle = OZ.stDD;
    ctx.beginPath();
    ctx.moveTo(-10, 8);
    ctx.lineTo(-10, -12);
    ctx.arc(0, -12, 10, Math.PI, 0);
    ctx.lineTo(10, 8);
    ctx.fill();
    ctx.fillStyle = "#E08F74";
    ctx.beginPath();
    ctx.moveTo(-8, 8.4);
    ctx.lineTo(-8, -12);
    ctx.arc(0, -12, 8, Math.PI, 0);
    ctx.lineTo(8, 8.4);
    ctx.fill();
    ctx.fillStyle = "#F7B48F";
    ctx.fillRect(-6, -17, 4.5, 25);
    ctx.fillRect(0, -19, 4.5, 27);
    ctx.fillStyle = DM.core;
    circ(5, -4, 1.4);
    ozOkno(-20, -14, 0.8);
    ozOkno(20, -14, 0.8);
    ctx.fillStyle = OZ.rfDD;
    ell(0, -42, 38, 13.6);
    ozPlatki(-43, 37.5, 13.4, 34, 14);
    ctx.fillStyle = DM.core;
    circ(0, -80, 3.4);
    ctx.fillStyle = DM.coreL;
    circ(-1, -81, 1.3);
    ozLinia(OZ.stDD, 2.6, () => {
      ctx.moveTo(38, 4);
      ctx.lineTo(38, -74);
    }); // rękaw wiatru
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i % 2 ? "#FFF6EA" : ["#F7B48F", "", "#EFA17E", "", "#E08F74"][i];
      const a = 9 - i * 1.1,
        b = 9 - (i + 1) * 1.1,
        q = 38 + i * 9,
        w = -70 + i * 1.5;
      ctx.beginPath();
      ctx.moveTo(q, w - a);
      ctx.lineTo(q + 9.5, w + 1.5 - b);
      ctx.lineTo(q + 9.5, w + 1.5 + b);
      ctx.lineTo(q, w + a);
      ctx.fill();
    }
  });
const krPomost = () => {
  // drewniany pomost wychodzący w chmury; odsunięty od schodów, między nimi zostaje pas ziemi (użytkowniczka, 24.12.2026: „tu jest ciasno”)
  const de = (x, y, w, h, n) => {
    ctx.fillStyle = "#8C5C58";
    rr(x - 2, y + 6, w + 4, h + 4, 3);
    ctx.fill();
    ctx.fillStyle = "#A87060";
    rr(x, y, w, h + 3, 3);
    ctx.fill();
    for (let i = 0; i < n; i++) {
      ctx.fillStyle = ["#DDB08C", "#E8BF9C", "#D3A27E", "#E3B793"][(i * 3) % 4];
      rr(x + 1, y + (i * h) / n + 0.8, w - 2, h / n - 1.8, 1.6);
      ctx.fill();
    }
  };
  for (const [x, y] of [
    [1481, 400],
    [1535, 400],
    [1430, 446],
    [1508, 450],
    [1616, 446],
  ]) {
    ctx.fillStyle = "#7A4F55";
    rr(x - 4, y, 8, 46, 3);
    ctx.fill();
    ctx.fillStyle = "#A87060";
    rr(x - 4, y, 3.4, 46, 2);
    ctx.fill();
  }
  de(1482, 352, 52, 68, 8);
  de(1412, 414, 222, 32, 4);
  for (const [x, y] of [
    [1481, 376],
    [1535, 376],
    [1481, 404],
    [1535, 404],
    [1415, 418],
    [1631, 418],
  ])
    dmIn(x, y, 1, 0, () => {
      ozWalec(2, 4, 1.8, 15, "#C99474", "#8C5C58", "#F0CDA8");
    });
  for (const x of [1481, 1535])
    ozLinia("#FFF1DC", 2, () => {
      ctx.moveTo(x, 366);
      ctx.quadraticCurveTo(x, 388, x, 392);
    });
};
