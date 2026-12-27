// 38b_kupiec_rys.js — Little Bean Defense: rysunki wędrownego kupca (działanie – 38). Jeż z kramem na obłoku (przyjęty szkic: docs/ref_podniebne/kupiec.webp),
// jego towary (te same obrazki leżą na kramie i w okienku) i bocian ze stworem w zawiniątku. Wszystko w pełnym kolorze, bez konturów, światło z lewej.
// Pędzle: E – elipsa, C – koło, D – kształt ze ścieżki, L – linia, R – zaokrąglony prostokąt
const KP_P = {}, // gotowe ścieżki (tworzenie Path2D co klatkę kosztuje)
  KP = {
    P: (d) => KP_P[d] || (KP_P[d] = new Path2D(d)),
    E(x, y, a, b, c, r) {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.ellipse(x, y, a, b, r || 0, 0, 6.2832);
      ctx.fill();
    },
    C: (x, y, r, c) => KP.E(x, y, r, r, c),
    D(c, d) {
      ctx.fillStyle = c;
      ctx.fill(KP.P(d));
    },
    L(c, w, d) {
      ctx.strokeStyle = c;
      ctx.lineWidth = w;
      ctx.lineCap = ctx.lineJoin = "round";
      ctx.stroke(KP.P(d));
      ctx.lineCap = "butt";
      ctx.lineJoin = "miter";
    },
    R(x, y, w, h, r, c) {
      ctx.fillStyle = c;
      rr(x, y, w, h, r);
      ctx.fill();
    },
    W(d, f) {
      ctx.save();
      ctx.clip(KP.P(d));
      f();
      ctx.restore();
    },
  };
// ---------- towary (we współrzędnych kramu) ----------
const KUP_RYS = {
  mgla() {
    const { D, E, R } = KP;
    D("#7E62C4", "M-24 -46.4L-24 -43C-28 -41 -27.6 -34 -24 -34L-19 -34C-15.4 -34 -15 -41 -19 -43L-19 -46.4Z");
    D("#B8A0F0", "M-24 -46.4L-24 -43C-28 -41 -27.6 -34 -24 -34L-21.4 -34C-20 -38 -20.4 -42 -21 -46.4Z");
    E(-22.6, -38.4, 2.4, 1.6, "#EDE4FF");
    E(-19.8, -37, 2, 1.3, "#DCCBFF");
    R(-24.4, -49.4, 5.8, 3.4, 1, "#C9854E");
    R(-24.4, -49.4, 3.4, 3.4, 1, "#EDB57C");
  },
  // z – żywioł farby (na kramie trzy kolory)
  far(z) {
    const { D, E, L } = KP,
      a = z ? ZY[z].c : "#F2764A";
    L("#E3A869", 1.5, "M21 -44L23.4 -52.6");
    D(a, "M21.8 -52.4L25 -51.6C26 -54 25.8 -56.4 24.8 -58.4C23 -57 21.6 -55 21.8 -52.4Z");
    D("#D7E9F6", "M16 -44L27 -44L26 -34L17 -34Z");
    D(a, z ? "M16.5 -41L26.6 -41L26 -34L17 -34Z" : "M16.5 -41L26.6 -41L26.3 -38L16.8 -38Z");
    if (!z) (D("#F4C74F", "M16.8 -38L26.3 -38L26.1 -36L17 -36Z"), D("#3FA9DC", "M17 -36L26.1 -36L26 -34L17 -34Z"));
    D("rgba(255,255,255,.45)", "M17.2 -43L19.6 -43L19.6 -35L18 -35Z");
    E(21.5, -44, 5.6, 1.4, "#FFFFFF");
    E(21.7, -43.8, 4.6, 0.9, a);
  },
  drog() {
    const { D, R } = KP;
    R(38.4, -46, 2.8, 40, 0.8, "#A8683A");
    R(38.4, -46, 1.6, 40, 0.8, "#DE9F63");
    D("#5E9E7A", "M33 -45L47 -45L51 -41L47 -37L33 -37Z");
    D("#93D1A6", "M33 -45L46 -45L45 -41L33 -40Z");
    D("#C98A3F", "M48 -34L36 -34L32 -30.6L36 -27.4L48 -27.4Z");
    D("#F1C27A", "M46 -34L36 -34L32 -30.6L45 -31Z");
  },
  pac() {
    const { D, E, C, R } = KP;
    D("#C98A54", "M-35 -12L-19 -12L-19 0L-35 0Z");
    D("#E6B27A", "M-35 -12L-24 -12L-26 0L-35 0Z");
    D("#F6D3A2", "M-35 -12L-32.4 -15.4L-17 -15.4L-19 -12Z");
    D("#A96E40", "M-19 -12L-17 -15.4L-17 -3L-19 0Z");
    R(-28.6, -12, 3.2, 12, 0, "#8465D0");
    D("#B49AF0", "M-28.6 -12L-26.4 -15.4L-23.2 -15.4L-25.4 -12Z");
    E(-28.4, -17, 3.4, 2, "#8465D0", 0.5);
    E(-22.4, -17.2, 3.4, 2, "#6B4CB8", -0.5);
    E(-28.8, -17.4, 2, 1, "#C9B5F8", 0.5);
    C(-25.4, -16.2, 1.5, "#A98CEB");
  },
  koc() {
    const { E, R } = KP;
    R(8, -9.6, 22, 10, 5, "#3F87C4");
    R(8, -9.6, 20, 6.4, 3.2, "#86C3EE");
    R(13, -9.6, 2.4, 10, 0.4, "#FFF6E2");
    R(18, -9.6, 2.4, 10, 0.4, "#F7A3B6");
    E(29, -4.6, 3.8, 5, "#2F6FA8");
    E(28.8, -4.8, 2.7, 3.7, "#A9D8F6");
    E(28.8, -4.8, 1.4, 2, "#3F87C4");
  },
  boc: () => bocRys(0, 0),
};
// Środek i skala obrazka w okienku: towar ma ok. 60 px
const KUP_SR = { mgla: [-21.6, -41.6, 3.7], far: [21.8, -46.2, 2.7], drog: [41.5, -26.5, 1.75], pac: [-26, -9, 3], koc: [20.4, -4.6, 2.9], boc: [1, 2, 1.12] };
// Towar id ze środkiem w punkcie x, y; s – powiększenie względem okienka
function kupTowar(id, x, y, s, z) {
  const [a, b, k] = KUP_SR[id];
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s * k, s * k);
  ctx.translate(-a, -b);
  KUP_RYS[id](z);
  ctx.restore();
}
// Bocian lecący w prawo; sk – wychylenie skrzydeł (−1…1), niesie – funkcja rysująca to, co wisi w zawiniątku
function bocRys(sk, niesie) {
  const { D, E, C, L } = KP;
  // dalsze skrzydło
  ctx.save();
  ctx.translate(-2, -4);
  ctx.scale(1, 1 - 0.55 * (sk + 1) * 0.5);
  D("#4A4463", "M-8 0C-16 -12 -22 -22 -21 -30C-14 -27 -8 -24 -2 -18C3 -13 6 -6 7 0Z");
  D("#D8D6EA", "M-6 0C-11 -8 -14 -15 -14 -22C-8 -20 -3 -17 0 -13C4 -9 6 -4 7 0Z");
  ctx.restore();
  // nogi wyciągnięte do tyłu, ogon
  L("#C9503A", 1.7, "M-13 4L-31 9M-12 6L-29 12");
  L("#EE7A5B", 0.8, "M-13 3.6L-30 8.4");
  D("#3B3654", "M-13 -3C-20 -3 -26 0 -28 3C-22 6 -15 6 -10 4Z");
  // tułów i szyja
  E(-2, 1, 13.5, 7.6, "#CFCDE6", -0.12);
  E(-3, -0.6, 12.4, 6, "#FFFFFF", -0.12);
  D("#DAD8EC", "M7 -3C12 -4 14 -9 14 -14L20 -13C20 -6 16 2 8 5Z");
  D("#FFFFFF", "M5 -4C11 -5 12.4 -9 13 -14.6L18 -14C18 -8 14 -1 6 1Z");
  C(17, -15.6, 5, "#DAD8EC");
  C(16.4, -16.2, 4.5, "#FFFFFF");
  // dziób z zawiniątkiem
  D("#C9503A", "M20 -17.4L36 -12.4L20.6 -13Z");
  D("#F08A62", "M20 -18L36 -12.6L20.4 -15.2Z");
  C(17.8, -16.6, 1.1, "#3B2740");
  C(17.4, -17, 0.4, "#FFFFFF");
  E(15.6, -13.8, 1.5, 0.9, "#F6A9A6");
  // bliższe skrzydło: białe z ciemnymi końcami
  ctx.save();
  ctx.translate(-3, -3);
  ctx.scale(1, 1 - 0.9 * (sk + 1) * 0.5);
  D("#3B3654", "M-9 2C-19 -8 -28 -19 -30 -31C-20 -29 -12 -26 -5 -19C2 -13 6 -5 8 2Z");
  D("#5E587C", "M-9 2C-19 -8 -28 -19 -30 -31C-26 -22 -18 -10 -6 0Z");
  D("#E7E5F4", "M-8 2C-14 -5 -19 -12 -20 -20C-13 -19 -6 -16 -1 -11C4 -7 7 -2 8 2Z");
  D("#FFFFFF", "M-8 2C-14 -5 -19 -12 -20 -20C-14 -14 -6 -7 6 1Z");
  ctx.restore();
  // zawiniątko: supeł na dziobie, w środku stwór
  L("#C76A88", 1, "M31 -13.6L25 -2M31 -13.6L38 -2");
  if (niesie) niesie(31.5, 2);
  D("#D9607F", "M21 0C24 3 39 3 42 0C43 9 38 14 31.5 14C25 14 20 9 21 0Z");
  D("#F79AB2", "M21 0C24 3 32 3.6 36 2.6C34 9 30 12 26 12.4C22 10 20.4 5 21 0Z");
  for (const [x, y] of [
    [26, 6],
    [31, 9.6],
    [36, 6.4],
  ])
    C(x, y, 1.1, "#FFE3EA");
  E(31, -13.4, 2.4, 1.5, "#E5718F", 0.4);
}
// ---------- jeż z kramem ----------
const KUP_KULE = [
  [-40, -4, 11],
  [-27, 2, 14],
  [-9, 5, 15],
  [11, 5, 15],
  [29, 1, 14],
  [42, -5, 10],
  [-30, -10, 13],
  [30, -11, 13],
  [0, -9, 18],
];
const KUP_PYSK = "M0 -53.5C4 -57 12.4 -53 12.4 -45C12.4 -38 7 -34.6 0 -34.6C-7 -34.6 -12.4 -38 -12.4 -45C-12.4 -53 -4 -57 0 -53.5Z",
  KUP_DACH = "M-28 -92C-10 -96 10 -96 28 -92L37 -74L-37 -74Z";
function kupKolce(n, r1, r2, x, y, c, a0, a1) {
  ctx.beginPath();
  for (let i = 0; i <= n * 2; i++) {
    const a = a0 + ((a1 - a0) * i) / (2 * n),
      r = i % 2 ? r2 : r1;
    ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.98);
  }
  ctx.closePath();
  ctx.fillStyle = c;
  ctx.fill();
}
// Stoi w (0, 0) = środek obłoku; t – czas ruchu (0 przy „Mniej ruchu”), kupione – półka na towary pustsza o ten towar
function kupRys(t, kupione) {
  const { E, C, D, L, R, W } = KP;
  for (const [x, y, r] of KUP_KULE) E(x + 1, y + 2.5, r, r * 0.72, "#A99BDD");
  for (const [x, y, r] of KUP_KULE) E(x, y, r, r * 0.72, "#D5CCF6");
  for (const [x, y, r] of KUP_KULE) E(x - r * 0.16, y - r * 0.2, r * 0.82, r * 0.52, "#F6F2FF");
  E(0, 0, 34, 9, "#F6F2FF");
  E(2, -10, 34, 5, "#DDD5F6");
  // tylne słupki, cień wnętrza, półka z zapasami
  D("#6E5596", "M-25 -14L-25 -72L25 -72L25 -14Z");
  D("#836AAE", "M-25 -30L-25 -72L4 -72L-8 -30Z");
  for (const x of [-15, 15]) R(x - 1, -74, 2, 40, 0.5, "#5A4482");
  R(-24, -58, 11, 1.8, 0.4, "#A8683A");
  R(14, -58, 10, 1.8, 0.4, "#8C5330");
  R(-22.6, -63.4, 3.4, 5.4, 1, "#F2A7BE");
  R(-18.4, -62.4, 3.6, 4.4, 1, "#8CE3C6");
  C(17.4, -60.4, 2.4, "#F4C74F");
  R(20.4, -63.6, 2.8, 5.6, 1, "#8FD6F2");
  // jeż
  const kiwa = 0.6 * Math.sin(2 * t);
  ctx.save();
  ctx.translate(0, kiwa);
  kupKolce(17, 14.6, 19, 0.8, -44, "#6B4150", 2.35, 7.08);
  kupKolce(16, 13, 17, -0.2, -44.4, "#94605F", 2.45, 6.98);
  kupKolce(10, 11, 14.6, -1.4, -45, "#BD8872", 2.75, 5.3);
  D("#D9A984", "M-11 -28C-12 -36 -8 -38 0 -38C8 -38 12 -36 11 -28Z");
  D("#F6D9B8", "M-11 -28C-12 -36 -8 -38 0 -38C4 -38 5 -34 4 -28Z");
  C(-9.6, -52.6, 3.6, "#A8705F");
  C(-9.4, -52.2, 2.1, "#F0B0A8");
  C(9.8, -52.6, 3.6, "#7E4C4E");
  C(9.6, -52.2, 2.1, "#D98E90");
  D("#E8BE97", KUP_PYSK);
  W(KUP_PYSK, () => E(-2.2, -45.6, 12, 10.6, "#FCE7CC"));
  E(0, -40.6, 5.4, 4, "#FFF6E8");
  E(-8, -41, 2.4, 1.6, "#F6A9A6");
  E(8, -41, 2.4, 1.6, "#EE9A9C");
  if (t % 4.3 > 4.16)
    L("#3B2740", 0.9, "M-6.6 -45.2L-3.2 -45.2M3.2 -45.2L6.6 -45.2"); // mruga
  else {
    E(-4.9, -45.4, 1.7, 2.2, "#3B2740");
    E(4.9, -45.4, 1.7, 2.2, "#3B2740");
    C(-5.4, -46.2, 0.65, "#FFFFFF");
    C(4.4, -46.2, 0.65, "#FFFFFF");
  }
  E(0, -42.4, 2, 1.5, "#4A2C40");
  E(-0.5, -42.9, 0.7, 0.45, "#A98197");
  L("#7A4A52", 0.7, "M-2.4 -39.4C-1.4 -38.2 -0.2 -38.6 0 -40C0.2 -38.6 1.4 -38.2 2.4 -39.4");
  D("#1F8F86", "M-9.6 -36.4C-4 -32.6 5 -32.6 9.8 -36.4L10 -32.4C5 -29 -5 -29 -9.8 -32.4Z");
  D("#4CC5B5", "M-9.6 -36.4C-5 -33.4 0 -33 3 -33.4L2.6 -30.2C-3 -29.6 -7 -30.6 -9.8 -32.4Z");
  // kapelusz wędrowca z piórkiem
  D("#D95D7C", "M5 -58C9 -62 12 -68 16 -70C17 -65 13 -59 8 -56.6Z");
  D("#F7A3B6", "M5 -58C9 -62 12 -68 16 -70C13 -65 11 -61 6.6 -57.4Z");
  E(0.4, -55.8, 13.6, 3.6, "#4C6E9E");
  E(-0.8, -56.4, 12.6, 2.9, "#7FA6D8");
  D("#5E86BC", "M-7.6 -56.4C-7.6 -64 -4 -67 0 -65.6C4 -67 7.6 -64 7.6 -56.4C4 -54.8 -4 -54.8 -7.6 -56.4Z");
  D("#94BAE6", "M-7.6 -56.4C-7.6 -64 -4 -67 0 -65.6C-1 -62 -0.6 -58 0 -55.2C-3 -55.2 -5.6 -55.6 -7.6 -56.4Z");
  D("#F4C74F", "M-7.7 -58.6C-4 -57 4 -57 7.7 -58.6L7.6 -56.2C4 -54.7 -4 -54.7 -7.6 -56.2Z");
  ctx.restore();
  // lada
  R(-29, -31, 58, 20, 1.5, "#8C5330");
  R(-29, -31, 38, 20, 1.5, "#A8683A");
  D("#2A9D8C", "M-24 -29L24 -29L24 -16C20 -12 16 -12 12 -16C8 -12 4 -12 0 -16C-4 -12 -8 -12 -12 -16C-16 -12 -20 -12 -24 -16Z");
  D("#5CCDB8", "M-24 -29L8 -29L6 -14.4C4 -13 2 -13.6 0 -16C-4 -12 -8 -12 -12 -16C-16 -12 -20 -12 -24 -16Z");
  D("#F4C74F", "M0 -27L1.7 -23.6L5.4 -23.2L2.7 -20.7L3.4 -17L0 -18.9L-3.4 -17L-2.7 -20.7L-5.4 -23.2L-1.7 -23.6Z");
  D("#FFE9A8", "M0 -27L0 -18.9L-3.4 -17L-2.7 -20.7L-5.4 -23.2L-1.7 -23.6Z");
  R(-32, -34.4, 64, 4.6, 1.8, "#B9763F");
  R(-32, -34.4, 50, 3, 1.5, "#E3A869");
  // łapki na ladzie
  const l = kiwa * 0.3;
  E(-8.6, -34.4 + l, 2.9, 2.1, "#E8BE97");
  E(-9, -34.9 + l, 2.3, 1.5, "#FCE7CC");
  E(8.8, -34.4 + l, 2.9, 2.1, "#D9A984");
  E(8.4, -34.9 + l, 2.3, 1.5, "#F3D2AE");
  // towary na ladzie
  if (kupione !== "mgla") (E(-20.6, -34, 6, 1.4, "rgba(90,50,40,.28)"), KUP_RYS.mgla());
  if (kupione !== "far") (E(21.4, -34, 6, 1.4, "rgba(90,50,40,.28)"), KUP_RYS.far());
  // przednie słupki, daszek w pasy
  for (const x of [-30, 30]) {
    R(x - 1.7, -80, 3.4, 68, 1, "#A8683A");
    R(x - 1.7, -80, 1.9, 68, 0.9, "#DE9F63");
  }
  D("#E5668E", KUP_DACH);
  W(KUP_DACH, () => {
    for (let i = 0; i < 7; i++) {
      const a = -28 + i * 8,
        c = -37 + i * 10.57;
      D(i % 2 ? (i < 4 ? "#FFF6E2" : "#F1DFC8") : i < 4 ? "#F48CA9" : "#DD5F86", `M${a} -97L${a + 8} -97L${c + 10.57} -73L${c} -73Z`);
    }
  });
  for (let i = 0; i < 7; i++) {
    const c = -37 + i * 10.57;
    D(i % 2 ? (i < 4 ? "#F3E3CC" : "#DFC9B2") : i < 4 ? "#E06B90" : "#C44A74", `M${c} -74.4L${c + 10.6} -74.4L${c + 10.6} -70.6C${c + 9.6} -65.4 ${c + 1} -65.4 ${c} -70.6Z`);
  }
  L("rgba(255,255,255,.55)", 1.1, "M-27 -91.4C-14 -94.4 -4 -94.8 4 -94.6");
  // chorągiewka powiewa
  const f = 1.4 * Math.sin(3 * t);
  R(-0.8, -104, 1.6, 11, 0.6, "#A8683A");
  ctx.fillStyle = "#F4C74F";
  ctx.beginPath();
  ctx.moveTo(0.8, -104);
  ctx.bezierCurveTo(5, -105 + f, 8, -102 + f, 13, -101.6 + f);
  ctx.bezierCurveTo(9, -99 + f, 5, -98, 0.8, -98);
  ctx.fill();
  C(0, -104.6, 1.5, "#FFE9A8");
  // lampion pod daszkiem
  L("#8C5330", 0.7, "M-36 -71L-36 -66");
  E(-36, -60.6, 8, 8, "rgba(255,226,140,.35)");
  E(-36, -60.6, 4.2, 5, "#F2A83C");
  E(-37, -61, 2.8, 4.2, "#FFE08A");
  R(-38, -66.6, 4, 1.8, 0.6, "#8C5330");
  R(-38, -56.4, 4, 1.4, 0.6, "#8C5330");
  if (kupione !== "drog") KUP_RYS.drog();
  // z przodu: paczka i zwinięty koc
  if (kupione !== "pac") (E(-26, 1, 11, 2.6, "rgba(120,100,180,.3)"), KUP_RYS.pac());
  if (kupione !== "koc") (E(20, 0.8, 13, 2.4, "rgba(120,100,180,.3)"), KUP_RYS.koc());
  // obłoczki zachodzące na podstawę
  for (const [x, y, r] of [
    [-41, 4, 6],
    [2, 7, 8],
    [38, 4, 7],
  ]) {
    E(x, y, r, r * 0.62, "#DCD4F8");
    E(x - 0.8, y - 1, r * 0.8, r * 0.42, "#FFFFFF");
  }
}
const KUP_SK = 0.7; // wielkość na mapie
// Na mapie: przylatuje z prawej, odlatuje w lewo; cień zostaje na ziemi. „Mniej ruchu”: pojawia się i znika na miejscu (tdDynamic, 26c)
function kupMapa() {
  const l = TD.kupL;
  if (!l) return;
  const [x, y] = kupMiejsce(),
    u = Math.min(1, l.t / KUP_LOT),
    s = l.od ? u * u : 1 - (1 - u) * (1 - u) * (1 - u),
    lot = l.od ? s : 1 - s, // 0 – stoi, 1 – poza mapą
    dx = CALM ? 0 : l.od ? -(x + 120) * lot : (TD_W + 120 - x) * lot,
    dy = CALM ? 0 : -14 * Math.min(1, 3 * lot) + 1.2 * Math.sin(1.6 * T);
  ctx.save();
  if (CALM) ctx.globalAlpha = 1 - lot;
  ctx.translate(x + dx, y);
  ctx.scale(KUP_SK, KUP_SK);
  KP.E(5, 17, 44 - 8 * Math.min(1, 3 * lot), 7, "rgba(60,45,110,.22)");
  ctx.translate(0, dy / KUP_SK);
  if (!CALM) ctx.rotate((l.od ? -0.07 : 0.07) * Math.min(1, 4 * lot) * -1);
  kupRys(CALM ? 0 : T, kupKupione() ? TD.kup.b : "");
  ctx.restore();
}
// Bocian ze stworem leci łukiem nad mapą (tdDynamic). „Mniej ruchu”: stoi w miejscu i znika, stwór pojawia się przy portalu
function kupBocRys() {
  const b = TD.bocL;
  if (!b) return;
  const u = Math.min(1, b.t / b.max),
    s = CALM ? 0 : u * u * (3 - 2 * u),
    d = b.x1 < b.x0 ? -1 : 1,
    x = b.x0 + (b.x1 - b.x0) * s,
    y = b.y0 + (b.y1 - b.y0) * s,
    h = CALM ? 24 : 24 + 60 * Math.sin(Math.PI * u);
  ctx.save();
  if (CALM) ctx.globalAlpha = 1 - u;
  else KP.E(x, y + 6, 15, 5, "rgba(60,45,110,.2)");
  ctx.translate(x - 31 * d, y - h);
  ctx.scale(d, 1);
  bocRys(CALM ? 0 : Math.sin(13 * T), (a, c) => b.e.hp > 0 && tdFoeIcon(b.e.t, a, c, 0.62));
  ctx.restore();
}
