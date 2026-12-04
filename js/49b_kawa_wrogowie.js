// 49b_kawa_wrogowie.js — Kraina kawy: rysunki stworków (kwEnemy) – skrzydlate ziarno, babeczka, filiżanka, slajm, pączek,
// kostka cukru, motyl, gwiazdka anyżu, duszek pianki, złote ziarno. Kolory z palety etapu (KW_PAL, pole e.v), więc jeden
// rysunek daje kilka wariantów jak na arkuszach. Twarze: ciemna maska ze świecącymi, groźnymi oczami (z referencji).
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).

// oczy: dwa świecące półksiężyce z ukośną „brwią”; mask – ciemna plama pod oczami (szerokość w)
function kwEyes(x, y, s, mask, w) {
  w = w || 13;
  mask && ((ctx.fillStyle = KWC.mask), ell(x, y, w * s, 6.2 * s));
  ((ctx.fillStyle = `rgba(${KWC.eyeG},.35)`), ell(x - 5.2 * s, y, 4.6 * s, 3.6 * s), ell(x + 5.2 * s, y, 4.6 * s, 3.6 * s));
  ctx.fillStyle = KWC.eye;
  for (const d of [-1, 1]) {
    const ex = x + d * 5.2 * s;
    (ctx.beginPath(), ctx.moveTo(ex - 3.6 * s, y - 2.4 * s + (d < 0 ? -1 : 1.2) * s), ctx.lineTo(ex + 3.6 * s, y - 2.4 * s + (d < 0 ? 1.2 : -1) * s));
    (ctx.quadraticCurveTo(ex + 3.4 * s, y + 3.4 * s, ex, y + 3 * s), ctx.quadraticCurveTo(ex - 3.4 * s, y + 3.4 * s, ex - 3.6 * s, y - 2.4 * s + (d < 0 ? -1 : 1.2) * s), ctx.fill());
  }
  ((ctx.fillStyle = "#FFFBE6"), circ(x - 6 * s, y + 0.4 * s, 0.9 * s), circ(x + 4.6 * s, y + 0.4 * s, 0.9 * s));
}
// kremowe skrzydełka z piórkami; f – faza machania
function kwWings(x, y, s, f, c, cD, span) {
  span = span || 1;
  for (const d of [-1, 1]) {
    (ctx.save(), ctx.translate(x + d * 9 * s * span, y), ctx.scale(d, 1), ctx.rotate(-0.25 + 0.35 * f));
    ((ctx.fillStyle = cD), ctx.beginPath(), ctx.moveTo(0, 2 * s), ctx.quadraticCurveTo(10 * s, -12 * s, 22 * s, -8 * s), ctx.quadraticCurveTo(20 * s, -2 * s, 16 * s, 0), ctx.quadraticCurveTo(18 * s, 4 * s, 12 * s, 5 * s), ctx.quadraticCurveTo(10 * s, 9 * s, 4 * s, 7 * s), ctx.closePath(), ctx.fill());
    ((ctx.fillStyle = c), ctx.beginPath(), ctx.moveTo(0, 1 * s), ctx.quadraticCurveTo(10 * s, -12 * s, 21 * s, -8.6 * s), ctx.quadraticCurveTo(18 * s, -3 * s, 13 * s, -1 * s), ctx.quadraticCurveTo(12 * s, 3 * s, 6 * s, 3.5 * s), ctx.closePath(), ctx.fill());
    ctx.restore();
  }
}
function kwEnemy(e) {
  const P2 = KW_PAL[e.v] || KW.pal,
    d = KW_EN[e.k],
    s = (d.r / 16) * (1 + (e.hit > 0 ? 0.12 : 0)),
    f = CALM ? 0.3 : Math.sin(T * 14 + e.ph);
  (ctx.save(), ctx.translate(e.x, e.y), (ctx.globalAlpha = e.al));
  // „niosący bonus” – złota poświata
  if (e.carry) {
    const g = CALM ? 0.7 : 0.6 + 0.4 * Math.sin(T * 5);
    ((ctx.fillStyle = `rgba(255,214,110,${0.22 * g})`), circ(0, 0, d.r * 2), (ctx.fillStyle = `rgba(255,240,190,${0.3 * g})`), circ(0, 0, d.r * 1.4));
  }
  ctx.scale(s, s);
  const F = KW_DRAW[e.k];
  F && F(e, P2, f);
  ctx.restore();
}
const KW_DRAW = {
  ziarno(e, P2, f) {
    kwWings(0, -2, 1, f, "#FFF6EA", "#EBD6C2", 0.8);
    kwBean(0, 2, 1.3, 0.35, P2.b, P2.bD);
    kwEyes(1, 4, 0.9, 1, 11);
  },
  babeczka(e, P2, f) {
    kwWings(0, 2, 1, f, "#FFF6EA", "#EBD6C2", 1.1);
    // papilotka w paski
    ((ctx.fillStyle = P2.bD), ctx.beginPath(), ctx.moveTo(-15, 0), ctx.lineTo(15, 0), ctx.lineTo(11, 18), ctx.lineTo(-11, 18), ctx.closePath(), ctx.fill());
    ctx.fillStyle = P2.b;
    for (let i = 0; i < 5; i++) (ctx.beginPath(), ctx.moveTo(-15 + 6.4 * i, 0), ctx.lineTo(-12 + 6.4 * i, 0), ctx.lineTo(-9.6 + 4.8 * i + 0.2, 18), ctx.lineTo(-11 + 4.8 * i, 18), ctx.closePath(), ctx.fill());
    // krem w trzech zawojach
    ((ctx.fillStyle = P2.cD), ell(0, 0, 18, 6.5));
    ((ctx.fillStyle = P2.c), ell(0, -2, 17, 6), ell(-1, -8, 12.5, 5.4), ell(0, -13, 7.5, 4.2));
    ((ctx.fillStyle = "rgba(255,255,255,.6)"), ell(-6, -4, 5, 1.6), ell(-4, -10, 3.4, 1.2));
    // wisienka
    ((ctx.fillStyle = P2.a), circ(0, -19, 5), (ctx.fillStyle = "rgba(255,255,255,.6)"), circ(-1.6, -20.6, 1.5));
    ((ctx.strokeStyle = KWC.leafD), (ctx.lineWidth = 1.4), ctx.beginPath(), ctx.moveTo(0, -23), ctx.quadraticCurveTo(2, -27, 5, -28), ctx.stroke());
    kwEyes(0, 7, 0.95, 1, 12);
  },
  filizanka(e, P2, f) {
    // spodek, czarka z paskiem w kolorze palety, kawa z sercem, ucho, para
    ((ctx.fillStyle = "#E3CEC2"), ell(0, 15, 20, 4.5), (ctx.fillStyle = "#FFF6EE"), ell(0, 13.6, 18.5, 4));
    ((ctx.fillStyle = "#F0DDD2"), ctx.beginPath(), ctx.moveTo(-16, -6), ctx.lineTo(16, -6), ctx.quadraticCurveTo(15, 13, 0, 13), ctx.quadraticCurveTo(-15, 13, -16, -6), ctx.fill());
    ((ctx.fillStyle = "#FFFAF5"), ctx.beginPath(), ctx.moveTo(-16, -6), ctx.lineTo(4, -6), ctx.quadraticCurveTo(3, 12, -2, 12.6), ctx.quadraticCurveTo(-15, 12, -16, -6), ctx.fill());
    ((ctx.fillStyle = P2.b), ctx.beginPath(), ctx.moveTo(-15.6, 0), ctx.lineTo(15.6, 0), ctx.lineTo(15, 4), ctx.lineTo(-15, 4), ctx.fill());
    ((ctx.strokeStyle = "#F0DDD2"), (ctx.lineWidth = 3.4), ctx.beginPath(), ctx.arc(17, 2, 5, -1.3, 1.5), ctx.stroke());
    ((ctx.fillStyle = "#A8693F"), ell(0, -6, 16, 4));
    ((ctx.fillStyle = "#F7E7D4"), ctx.beginPath(), ctx.moveTo(0, -3.4), ctx.bezierCurveTo(-7, -6, -3, -10, 0, -7.4), ctx.bezierCurveTo(3, -10, 7, -6, 0, -3.4), ctx.fill());
    kwSteam(-4, -12, 0.9);
    kwEyes(0, 6, 0.85, 1, 11);
  },
  slajm(e, P2, f) {
    kwSlime(P2, 1, f);
  },
  slajmik(e, P2, f) {
    kwSlime(P2, 0.6, f);
  },
  paczek(e, P2, f) {
    kwWings(0, 0, 1, f, "#FFF6EA", "#EBD6C2", 1.2);
    ((ctx.fillStyle = "#C98A4E"), ell(0, 2, 18, 14), (ctx.fillStyle = "#E7AE6C"), ell(0, 0, 18, 13.5));
    // lukier z kapiącymi brzegami
    ((ctx.fillStyle = P2.b), ctx.beginPath(), ctx.ellipse(0, -2, 16, 11, 0, 0, 6.283), ctx.fill());
    for (const [dx, h] of [[-12, 6], [-5, 9], [3, 7], [11, 8]]) (rr(dx - 2.4, 2, 4.8, h, 2.4), ctx.fill());
    ((ctx.fillStyle = P2.bL), ell(-5, -6, 6, 2.6));
    // dziurka
    ((ctx.fillStyle = "#C98A4E"), ell(0, -3, 5, 3.4), (ctx.fillStyle = "rgba(60,30,40,.35)"), ell(0, -2.4, 4, 2.4));
    // posypka
    const sc = [P2.s, "#FFFFFF", P2.c, "#FFD45E"];
    for (let i = 0; i < 8; i++) {
      const a = (i * 6.283) / 8 + 0.3;
      ((ctx.fillStyle = sc[i % 4]), (ctx.save(), ctx.translate(Math.cos(a) * 10, -3 + Math.sin(a) * 6.5), ctx.rotate(a * 2), rr(-2, -0.8, 4, 1.6, 0.8), ctx.fill(), ctx.restore()));
    }
    kwEyes(0, 7, 0.8, 1, 10);
  },
  cukier(e, P2) {
    kwCube(P2, 1);
  },
  kostka(e, P2) {
    kwCube(P2, 0.6);
  },
  motyl(e, P2, f) {
    // cztery skrzydła z plamkami, ciało-ziarno, czułki
    const fl = 0.75 + 0.25 * f;
    for (const d of [-1, 1]) {
      (ctx.save(), ctx.scale(d * fl, 1));
      ((ctx.fillStyle = glA(P2.b, 0.9)), ctx.beginPath(), ctx.moveTo(2, -2), ctx.bezierCurveTo(10, -22, 28, -18, 24, -4), ctx.bezierCurveTo(22, 2, 10, 2, 2, 0), ctx.fill());
      ((ctx.fillStyle = glA(P2.bL, 0.9)), ctx.beginPath(), ctx.moveTo(2, 1), ctx.bezierCurveTo(12, 2, 22, 8, 16, 16), ctx.bezierCurveTo(10, 20, 4, 10, 2, 2), ctx.fill());
      ((ctx.fillStyle = P2.c), circ(17, -9, 3.4), circ(11, 9, 2.4), (ctx.fillStyle = P2.bD), circ(20, -12, 1.6));
      ctx.restore();
    }
    kwBean(0, 2, 0.9, 0, "#7A4A30", "#4E2C20");
    ((ctx.strokeStyle = "#4E2C20"), (ctx.lineWidth = 1.4), ctx.beginPath(), ctx.moveTo(-2, -9), ctx.quadraticCurveTo(-5, -16, -8, -17), ctx.moveTo(2, -9), ctx.quadraticCurveTo(5, -16, 8, -17), ctx.stroke());
    ((ctx.fillStyle = P2.c), circ(-8, -17, 1.8), circ(8, -17, 1.8));
    kwEyes(0, 2, 0.6, 0);
  },
  anyz(e, P2) {
    (ctx.save(), ctx.rotate(e.spin));
    for (let i = 0; i < 8; i++) {
      (ctx.save(), ctx.rotate((i * Math.PI) / 4));
      ((ctx.fillStyle = "#8A4E36"), ctx.beginPath(), ctx.moveTo(-5, -3), ctx.quadraticCurveTo(-3, -18, 0, -21), ctx.quadraticCurveTo(3, -18, 5, -3), ctx.fill());
      ((ctx.fillStyle = "#A9663F"), ctx.beginPath(), ctx.moveTo(-1, -4), ctx.quadraticCurveTo(0, -16, 0, -20), ctx.quadraticCurveTo(3, -17, 5, -3), ctx.fill());
      ((ctx.fillStyle = "#E7B37A"), ell(0, -11, 1.8, 3));
      ctx.restore();
    }
    ctx.restore();
    ((ctx.fillStyle = "#6B3F2C"), circ(0, 0, 7));
    kwEyes(0, 0.5, 0.55, 0);
  },
  duch(e, P2, f) {
    // kłąb bitej pianki z zawijasem na czubku i falistym dołem
    const w = CALM ? 0 : 1.6 * Math.sin(T * 4 + e.ph);
    ((ctx.fillStyle = P2.cD), ctx.beginPath(), ctx.moveTo(-17, 4));
    for (let i = 0; i <= 5; i++) ctx.quadraticCurveTo(-17 + 6.8 * i - 3.4, 16 + w * (i % 2 ? 1 : -1), -17 + 6.8 * i, 12);
    (ctx.lineTo(17, 4), ctx.closePath(), ctx.fill());
    ((ctx.fillStyle = P2.c), circ(-9, 0, 10), circ(8, 1, 10), circ(0, -8, 12), rr(-17, -2, 34, 14, 7), ctx.fill());
    ((ctx.fillStyle = P2.bL), circ(-10, 5, 3), circ(11, 6, 2.4));
    ((ctx.strokeStyle = P2.c), (ctx.lineWidth = 5), (ctx.lineCap = "round"), ctx.beginPath(), ctx.arc(2, -20, 5, 2.6, 7), ctx.stroke());
    ((ctx.fillStyle = "rgba(255,255,255,.7)"), ell(-5, -12, 4, 2));
    kwEyes(0, 0, 0.85, 0);
    ((ctx.fillStyle = KWC.mask), ell(0, 7, 3, 2));
  },
  zlote(e, P2, f) {
    const g = CALM ? 0.7 : 0.6 + 0.4 * Math.sin(T * 6 + e.ph);
    ((ctx.fillStyle = `rgba(255,214,110,${0.3 * g})`), circ(0, 0, 26));
    kwWings(0, -2, 0.9, f, "#FFF8E0", "#F2DDA8", 0.8);
    kwBean(0, 2, 1.25, e.spin, "#F2B33C", "#C98A1E");
    ((ctx.fillStyle = "rgba(255,255,255,.75)"), ell(-4, -4, 2.4, 4.4, -0.4));
    kwSpark(12, -12, 5 * g, "rgba(255,255,230,.9)");
  },
};
function kwSlime(P2, s, f) {
  const sq = CALM ? 0 : 0.06 * Math.sin(T * 5 + s * 9);
  (ctx.save(), ctx.scale(s * (1 + sq), s * (1 - sq)));
  ((ctx.fillStyle = P2.bD), ctx.beginPath(), ctx.moveTo(-18, 12), ctx.bezierCurveTo(-20, -14, -8, -20, 0, -20), ctx.bezierCurveTo(8, -20, 20, -14, 18, 12), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = P2.b), ctx.beginPath(), ctx.moveTo(-17, 10), ctx.bezierCurveTo(-19, -13, -8, -19, 0, -19), ctx.bezierCurveTo(8, -19, 16, -13, 14, 8), ctx.closePath(), ctx.fill());
  // krople spływające na dole
  for (const [dx, h] of [[-13, 8], [-4, 12], [6, 7], [14, 10]]) ((ctx.fillStyle = dx > 0 ? P2.bD : P2.b), rr(dx - 3, 6, 6, h, 3), ctx.fill());
  ((ctx.fillStyle = "rgba(255,255,255,.5)"), ell(-7, -11, 5, 3, -0.5), circ(-12, -4, 1.8));
  // lukier i ziarno na czubku
  ((ctx.fillStyle = P2.c), ell(0, -17, 9, 3.4));
  s > 0.8 && kwBean(0, -21, 0.45, 1.2, "#7A4A30", "#4E2C20", 0);
  kwEyes(0, 0, 0.85, 1, 11);
  ctx.restore();
}
function kwCube(P2, s) {
  (ctx.save(), ctx.scale(s, s));
  const c = glMixAny("#FFFFFF", P2.bL, 0.25),
    cD = glMixAny("#E2D8E6", P2.b, 0.3);
  ((ctx.fillStyle = cD), ctx.beginPath(), ctx.moveTo(-13, -8), ctx.lineTo(4, -14), ctx.lineTo(16, -6), ctx.lineTo(16, 12), ctx.lineTo(-1, 17), ctx.lineTo(-13, 9), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = c), ctx.beginPath(), ctx.moveTo(-13, -8), ctx.lineTo(4, -14), ctx.lineTo(16, -6), ctx.lineTo(-1, 0), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = glMixAny(c, cD, 0.4)), ctx.beginPath(), ctx.moveTo(-13, -8), ctx.lineTo(-1, 0), ctx.lineTo(-1, 17), ctx.lineTo(-13, 9), ctx.closePath(), ctx.fill());
  // kryształki cukru
  ctx.fillStyle = "rgba(255,255,255,.8)";
  for (const [x, y] of [[-7, 2], [-4, 10], [7, 4], [11, 9], [3, -8]]) rr(x, y, 2, 2, 0.5), ctx.fill();
  kwEyes(5, 6, 0.6, 1, 10);
  ctx.restore();
}
