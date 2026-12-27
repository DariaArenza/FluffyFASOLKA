// 32c_burza_ozdoby.js — Little Bean Defense, mapa „Burzowa przełęcz”: ozdoby cz. 1 – latarnia, skalne okno z dzwonkami, łapacz piorunów, błyskawice. Cz. 2 i wpis do SKY_DECO – 32f.
// Każda rysuje wokół (0,0) = środek podstawy. Ustawienie – TP_BU (32), części ruchome – 32d. BU_W – dokąd wieje wiatr.
const BU_Z = { d: "#E0A040", c: "#FFD766", l: "#FFF3C2" }; // światło błyskawic
const buBlysk = (x, y, s, a) =>
  dmIn(x, y, s, a || 0, () => {
    dmPoly(
      [
        [3.4, -13],
        [-6, 2],
        [-0.6, 2],
        [-3.4, 14],
        [7, -3],
        [1.4, -3],
        [7, -13],
      ],
      BU_Z.d,
    );
    dmPoly(
      [
        [2.4, -13],
        [-6.6, 1.2],
        [-1.2, 1.2],
        [-4, 13],
        [6, -3.6],
        [0.6, -3.6],
        [5.6, -13],
      ],
      BU_Z.c,
    );
    dmPoly(
      [
        [2.4, -13],
        [-6.6, 1.2],
        [-3.6, 1.2],
        [4.2, -13],
      ],
      BU_Z.l,
    );
  });
const buSwiatlo = (x, y, r, a) => {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(255,232,150,${a})`);
  g.addColorStop(1, "rgba(255,232,150,0)");
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
};
// 1. Burzowa latarnia: wieża z ekranu krainy, domek latarnika, schodki, chorągiewka wiatrowa
function buLatarnia() {
  buSwiatlo(0, -112, 74, 0.6);
  // domek latarnika z prawej, za wieżą
  dmIn(47, -6, 1, 0, () => {
    ozWalec(5, 31, 11, 5, OZ.stD, OZ.stDD, OZ.st);
    ozWalec(0, 24, 8.6, 33, OZ.st, "#B5A6C4", OZ.stL);
    ozCegly(-2, -32, 24, 24, 9);
    ctx.fillStyle = OZ.rfDD;
    ell(0, -33, 30, 10.6);
    ozPlatki(-34, 29, 10, 25, 12);
    ozWalec(-56, 4.4, 1.8, 6, OZ.st, OZ.stDD, OZ.stL); // kominek
    for (const [x, y, q] of [
      [3, -67, 3.6],
      [8, -73, 4.6],
      [16, -78, 3.8],
    ]) {
      ctx.fillStyle = "rgba(236,240,255,.8)";
      circ(x, y, q);
    }
    // okrągłe okno ze światłem
    ctx.fillStyle = OZ.stDD;
    circ(6, -13, 8.2);
    ctx.fillStyle = OZ.stL;
    circ(5.4, -13.6, 7.6);
    ctx.fillStyle = BU_Z.d;
    circ(5.6, -13.4, 5.8);
    ctx.fillStyle = BU_Z.c;
    circ(5.2, -13.8, 5.2);
    ctx.fillStyle = BU_Z.l;
    ell(3.4, -15.6, 2.4, 1.7, -0.6);
    ozLinia(OZ.stL, 1.5, () => {
      ctx.moveTo(5.4, -19.4);
      ctx.lineTo(5.4, -7.8);
      ctx.moveTo(-0.4, -13.6);
      ctx.lineTo(11.2, -13.6);
    });
  });
  krWiezaB(0, 0, 1);
  // stopnie przed drzwiami: jasny wierzch, ciemny front
  for (const [y, w] of [
    [5, 13],
    [10, 16.5],
    [15.5, 20],
  ]) {
    ctx.fillStyle = "#A99BC0";
    rr(-w, y + 1.5, 2 * w, 5, 1.6);
    ctx.fill();
    ctx.fillStyle = OZ.stL;
    rr(-w, y - 1, 2 * w, 3.8, 1.6);
    ctx.fill();
  }
  // liny z lampkami od galeryjki do słupka
  ozLinia("#6C4C68", 3, () => {
    ctx.moveTo(-51, 6);
    ctx.lineTo(-51, -30);
  });
  ctx.fillStyle = DM.core;
  circ(-51, -32, 2.8);
  ozLinia("#6C4C68", 1.1, () => {
    ctx.moveTo(-26, -104);
    ctx.quadraticCurveTo(-34, -46, -51, -30);
  });
  for (const u of [0.24, 0.45, 0.65, 0.84]) {
    const v = 1 - u,
      x = v * v * -26 + 2 * v * u * -34 + u * u * -51,
      y = v * v * -104 + 2 * v * u * -46 + u * u * -30;
    ctx.fillStyle = BU_Z.d;
    ell(x + 0.4, y + 4, 2.7, 3.4);
    ctx.fillStyle = BU_Z.c;
    ell(x, y + 3.6, 2.3, 3);
    ctx.fillStyle = BU_Z.l;
    circ(x - 0.6, y + 2.6, 0.9);
  }
}
// strzałka na piorunochronie pokazuje, dokąd wieje
const buStrzalka = () => {
  ctx.save();
  ctx.translate(0, -164);
  ctx.scale(BU_W, 1);
  ozLinia("#8A6480", 2.4, () => {
    ctx.moveTo(-14, 0);
    ctx.lineTo(13, 0);
  });
  dmPoly(
    [
      [21, 0],
      [11, -6],
      [11, 6],
    ],
    DM.core,
  );
  dmPoly(
    [
      [-20, -6],
      [-11, -6],
      [-7, 0],
      [-11, 6],
      [-20, 6],
      [-15, 0],
    ],
    "#F7B48F",
  );
  ctx.restore();
};
// 2. Skalne okno: łuk wyrzeźbiony przez wiatr, warstwy skały, dzwonki wiatrowe w środku
const BU_SK = ["#E6D6C2", "#F9F0E0", "#DCCAB9", "#FFF9EE", "#EEE1CF", "#F4E9D8"];
const buLuk = () => {
  ctx.moveTo(-66, 2);
  ctx.bezierCurveTo(-68, -18, -55, -28, -55, -44);
  ctx.bezierCurveTo(-55, -58, -70, -62, -68, -80);
  ctx.bezierCurveTo(-66, -100, -40, -104, -24, -116);
  ctx.bezierCurveTo(-4, -130, 22, -124, 36, -112);
  ctx.bezierCurveTo(50, -102, 74, -104, 74, -84);
  ctx.bezierCurveTo(74, -68, 55, -64, 54, -48);
  ctx.bezierCurveTo(53, -30, 68, -22, 68, 2);
  ctx.quadraticCurveTo(50, 9, 28, 5);
  ctx.bezierCurveTo(24, -14, 33, -30, 30, -50);
  ctx.bezierCurveTo(27, -72, 10, -82, -4, -80);
  ctx.bezierCurveTo(-24, -78, -32, -58, -30, -42);
  ctx.bezierCurveTo(-28, -26, -22, -16, -26, 5);
  ctx.quadraticCurveTo(-48, 9, -66, 2);
  ctx.closePath();
};
function buOkno() {
  // grubość skały widoczna w otworze
  ctx.save();
  ctx.beginPath();
  ctx.rect(-32, -84, 66, 92);
  ctx.clip();
  ctx.translate(9, -4);
  ctx.fillStyle = "#7C709E";
  ctx.beginPath();
  buLuk();
  ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  buLuk();
  ctx.clip();
  ctx.fillStyle = BU_SK[0];
  ctx.fillRect(-90, -140, 180, 160);
  const H = [15, 9, 13, 7, 14, 10, 8, 12, 9, 14, 8, 12];
  let y = -134;
  H.forEach((h, i) => {
    ctx.fillStyle = BU_SK[(i * 5 + 1) % 6];
    ctx.beginPath();
    const f = (x, o) => o + 3.2 * Math.sin(x * 0.055 + i * 0.9) + 1.6 * Math.sin(x * 0.13 + i);
    for (let x = -80; x <= 80; x += 5) ctx.lineTo(x, f(x, y));
    for (let x = 80; x >= -80; x -= 5) ctx.lineTo(x, f(x, y + h));
    ctx.fill();
    ozLinia("rgba(142,118,150,.5)", 1.3, () => {
      for (let x = -80; x <= 80; x += 5) ctx.lineTo(x, f(x, y + h));
    });
    ozLinia("rgba(255,255,255,.55)", 1.2, () => {
      for (let x = -80; x <= 80; x += 5) ctx.lineTo(x, f(x, y + h) + 1.6);
    });
    y += h;
  });
  // światło z lewej, cień z prawej na każdej nodze i pod sklepieniem
  for (const [x0, x1] of [
    [-68, -24],
    [26, 70],
  ]) {
    const g = ctx.createLinearGradient(x0, 0, x1, 0);
    g.addColorStop(0, "rgba(255,255,255,.42)");
    g.addColorStop(0.4, "rgba(255,255,255,0)");
    g.addColorStop(1, "rgba(84,70,140,.5)");
    ctx.fillStyle = g;
    ctx.fillRect(x0 - 8, -76, x1 - x0 + 16, 90);
  }
  const g = ctx.createLinearGradient(-50, -120, 60, -60);
  g.addColorStop(0, "rgba(255,255,255,.4)");
  g.addColorStop(0.45, "rgba(255,255,255,0)");
  g.addColorStop(1, "rgba(84,70,140,.42)");
  ctx.fillStyle = g;
  ctx.fillRect(-90, -140, 180, 64.5);
  ctx.restore();
  // mech na półkach i porosty
  for (const [x, y, q, t] of [
    [-24, -112, 0.5, 1],
    [2, -119, 0.34, 2],
    [38, -108, 0.38, 1],
    [-58, -88, 0.3, 2],
    [62, -94, 0.3, 2],
  ])
    dmIn(x, y, q, 0, () => {
      const z = TS.sh;
      TS.sh = "rgba(60,52,130,.3)";
      tpKrz(t, x);
      TS.sh = z;
    });
  // głazy u podnóża
  for (const [x, y, q] of [
    [-62, 4, 9],
    [-46, 8, 6.4],
    [62, 5, 10],
    [45, 9, 6],
    [30, 6, 4.6],
  ]) {
    ctx.fillStyle = TS.sh;
    ell(x + 3, y + q * 0.6, q * 1.25, q * 0.5);
    dmPebble(x, y, q, q * 0.74);
  }
}
// dzwonki wiatrowe w oknie: osobno, bo wychylają się z wiatrem (w – kołysanie)
function buDzwonki(w) {
  ctx.save();
  ctx.translate(1, -80);
  ctx.rotate(-0.1 * BU_W + 0.05 * w);
  ozLinia("#5C4A74", 1.6, () => {
    ctx.moveTo(0, -2);
    ctx.lineTo(0, 10);
  });
  ozWalec(13, 14, 4.4, 3.4, "#E8B48C", "#B97F6C", "#FBD6B4");
  [
    [-10, 20],
    [-5, 27],
    [0, 23],
    [5, 29],
    [10, 18],
  ].forEach(([x, l], i) => {
    ozLinia("#7D6A98", 0.9, () => {
      ctx.moveTo(x, 13);
      ctx.lineTo(x, 18);
    });
    ctx.fillStyle = "#C88A4E";
    rr(x - 1.7, 18, 3.9, l, 1.6);
    ctx.fill();
    ctx.fillStyle = i % 2 ? "#FFE3A6" : "#FFD27E";
    rr(x - 1.7, 18, 2.6, l, 1.3);
    ctx.fill();
  });
  ctx.restore();
}
// zygzak błyskawicy z rozgałęzieniami: P – punkty, w – grubość na początku
const buPiorun = (P, w, G = []) => {
  const D = (Q, z, c, k) => {
    for (let i = 1; i < Q.length; i++)
      ozLinia(c, Math.max(0.8, z * k * (1 - (0.6 * i) / Q.length)), () => {
        ctx.moveTo(...Q[i - 1]);
        ctx.lineTo(...Q[i]);
      });
  };
  for (const [c, k] of [
    ["rgba(255,226,130,.35)", 3],
    [BU_Z.d, 1.5],
    [BU_Z.c, 1.15],
    ["#FFFDF0", 0.5],
  ]) {
    ctx.lineJoin = "round";
    D(P, w, c, k);
    G.forEach((g) => D(g, w * 0.55, c, k));
  }
};
// 3. Łapacz piorunów: szklana kula z uwięzioną błyskawicą między dwiema cewkami
function buLapacz() {
  const oz = Object.assign({}, OZ);
  Object.assign(OZ, { rf: "#5F69B8", rfL: "#8F99DC", rfD: "#4B5299", rfDD: "#383D7D" });
  buLapaczR();
  Object.assign(OZ, oz);
}
function buLapaczR() {
  buSwiatlo(0, -62, 78, 0.6);
  ozWalec(5, 52, 18, 6, OZ.stD, OZ.stDD, OZ.st);
  ozWalec(-2, 43, 14.6, 6, OZ.st, OZ.stD, OZ.stL);
  // cewki: słup z miodowym drutem, koralowy talerz, złota gałka
  for (const [x, h] of [
    [-32, 54],
    [32, 54],
  ]) {
    ctx.save();
    ctx.translate(x, -7);
    ozWalec(1, 8.6, 3.3, 6, "#6C4C68", "#4C3650", "#A9839B");
    ozWalec(-4, 5.4, 2.1, h - 14, "#E0A04E", "#A86A3C", "#FFD98A");
    for (let k = 0; k < 9; k++) {
      ozLinia("#9A5C38", 1.3, () => ctx.ellipse(0, -7 - k * 4, 5.6, 2.1, 0, 0.05, 3.09));
      ozLinia("#FFE3A0", 0.9, () => ctx.ellipse(0, -8.2 - k * 4, 5.4, 2, 0, 1.7, 2.9));
    }
    ozWalec(-h + 9, 9.4, 3.6, 3.4, OZ.rf, OZ.rfDD, OZ.rfL);
    ozWalec(-h + 4, 4, 1.6, 4, "#A9839B", "#6C4C68", "#CDB0BE");
    ctx.fillStyle = BU_Z.d;
    circ(0.6, -h - 4, 5.4);
    ctx.fillStyle = BU_Z.c;
    circ(0, -h - 4.6, 5);
    ctx.fillStyle = BU_Z.l;
    circ(-1.5, -h - 6.2, 2.1);
    ctx.restore();
  }
  // turkusowa kolumna z obręczami i oknem wskaźnika
  ozWalec(-8, 17, 6.2, 8, OZ.rf, OZ.rfDD, OZ.rfL);
  ozWalec(-16, 12.5, 4.6, 21, BU_NIEB.c, BU_NIEB.dd, BU_NIEB.l);
  for (const y of [-19, -33]) ozLinia(BU_NIEB.l, 1.8, () => ctx.ellipse(0, y, 12.5, 4.6, 0, 0.1, 3.04));
  ctx.fillStyle = BU_NIEB.dd;
  circ(0, -21.4, 5.6);
  ctx.fillStyle = "#FFFAF0";
  circ(-0.3, -21.8, 4.6);
  ozLinia(OZ.rfD, 1.4, () => {
    ctx.moveTo(-0.3, -21);
    ctx.lineTo(2.2, -24.4);
  });
  ozWalec(-36, 17, 6, 4, OZ.st, OZ.stD, OZ.stL);
  // kula: granat burzy, w środku błyskawica i wir chmur
  const y = -62,
    R = 25,
    g = ctx.createRadialGradient(-5, y - 6, 2, 0, y, R);
  g.addColorStop(0, "#FFF6D2");
  g.addColorStop(0.3, "#B9A9EC");
  g.addColorStop(0.7, "#5F5DB4");
  g.addColorStop(1, "#3B3E8A");
  ctx.fillStyle = g;
  circ(0, y, R);
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, y, R, 0, 7);
  ctx.clip();
  krChmura(-5, y + 21, 12, ["#484B96", "#6268B2", "#8087CC", "#A6ADE6"]);
  krChmura(9, y - 19, 11, ["#363978", "#484B96", "#5C61AE", "#7880C8"]);
  buPiorun(
    [
      [4, y - 15],
      [-4, y - 6],
      [3, y - 2],
      [-6, y + 11],
      [-3, y + 17],
    ],
    3,
    [
      [
        [3, y - 2],
        [11, y + 3],
        [9, y + 9],
      ],
      [
        [-4, y - 6],
        [-13, y - 3],
      ],
    ],
  );
  ctx.restore();
  ozLinia("rgba(255,255,255,.55)", 1.6, () => ctx.arc(0, y, R - 0.6, 0, 6.283));
  ctx.fillStyle = "rgba(255,255,255,.75)";
  ell(-12, y - 13, 7, 3.6, -0.8);
  ctx.fillStyle = "rgba(255,255,255,.4)";
  ell(13, y + 13, 4, 2, -0.8);
  ozWalec(-85, 7, 2.6, 4, OZ.rf, OZ.rfDD, OZ.rfL);
  ozLinia("#6C4C68", 2.6, () => {
    ctx.moveTo(0, -89);
    ctx.lineTo(0, -106);
  });
  ctx.fillStyle = BU_Z.d;
  circ(0.5, -107.4, 4);
  ctx.fillStyle = BU_Z.c;
  circ(0, -108, 3.6);
  // iskry przeskakują z cewek na kulę
  buPiorun(
    [
      [-31, -66],
      [-27, -72],
      [-25, -67],
      [-19, -72],
    ],
    2.2,
  );
  buPiorun(
    [
      [32, -66],
      [27, -60],
      [29, -56],
      [22, -54],
    ],
    2.2,
  );
}
