// 28zk_niebo_olbrzym_rys.js — Little Bean Defense: rysunek Kamiennego olbrzyma olb (24pb) i głazu, który trzyma i zrzuca na stwory (pocisk w 28zi).
// Ma wyglądać jak kamień: osobne głazy z ostrymi ściankami (jasny wierzch, przód, ciemny bok), pęknięcia i kropki, mech tylko na wierzchu. Bez obrysu: bryły oddzielają same ścianki.
const GOLP = { t: "#E3E7E6", m: "#A9B3B5", d: "#76838A", dd: "#4B575F", k: "#8D999D" }; // granit: wierzch, przód, bok, szczeliny, podcięcie dołu
const GOLK = { t: "#F6DFB4", m: "#D6AF78", d: "#A57D50", dd: "#7A5A38", k: "#BF9864" }; // piaskowiec: głaz w rękach, inny kolor niż ciało
const golPts = (a) => "M" + a.map((p) => p.join(" ")).join("L") + "Z";
// głaz: obrys o, wierzch g (jasny), bok b (ciemny); współrzędne -10..10, sx, sy – wielkość
const GOLF = {
  a: {
    o: [
      [-9, -5],
      [-5, -9.5],
      [4, -10],
      [9, -6],
      [10, 3],
      [7, 9],
      [-4, 10],
      [-9.6, 6],
    ],
    g: [
      [-9, -5],
      [-5, -9.5],
      [4, -10],
      [9, -6],
      [4.6, -3.6],
      [-3, -4.6],
    ],
    b: [
      [9, -6],
      [10, 3],
      [7, 9],
      [2.6, 9.6],
      [5, 3],
      [4.6, -3.6],
    ],
  },
  b: {
    o: [
      [-10, -2],
      [-7, -8.6],
      [1, -10],
      [8, -8],
      [10, -1],
      [8.6, 7],
      [2, 10],
      [-7, 9],
    ],
    g: [
      [-10, -2],
      [-7, -8.6],
      [1, -10],
      [8, -8],
      [5, -4],
      [-4, -3],
    ],
    b: [
      [8, -8],
      [10, -1],
      [8.6, 7],
      [2, 10],
      [4, 4],
      [5, -4],
    ],
  },
  c: {
    o: [
      [-8, -8],
      [0, -10],
      [8, -9],
      [10, -2],
      [9, 8],
      [0, 10],
      [-8, 9],
      [-10, 1],
    ],
    g: [
      [-8, -8],
      [0, -10],
      [8, -9],
      [5.4, -5],
      [-5, -4.4],
    ],
    b: [
      [8, -9],
      [10, -2],
      [9, 8],
      [3, 9.6],
      [6, 2],
      [5.4, -5],
    ],
  },
};
function golGlaz(P, f, x, y, sx, sy, r = 0, o = {}) {
  const F = GOLF[f],
    q = (a) => a.map(([i, j]) => [+((i * sx) / 10).toFixed(2), +((j * sy) / 10).toFixed(2)]);
  bjO(x, y, r, 1, () => {
    const d = golPts(q(F.o));
    WZ.D(P.m, d);
    WZ.D(P.t, golPts(q(F.g)));
    WZ.D(P.d, golPts(q(F.b)));
    WZ.W(d, () => {
      const [w, h] = [sx / 10, sy / 10];
      WZ.D(
        P.k,
        golPts([
          [-10 * w, 4 * h],
          [-4 * w, 6.4 * h],
          [3 * w, 4.6 * h],
          [3 * w, 12 * h],
          [-10 * w, 12 * h],
        ]),
      ); // podcięcie dołu
      if (sx > 6 && !o.gl)
        for (const [i, j, k] of [
          [-6, 0, 0.55],
          [-3.4, 3, 0.4],
          [1.4, -1, 0.5],
          [-1, 7.6, 0.4],
          [2.6, 1.6, 0.35],
        ])
          WZ.E(i * w, j * h, k * 1.2, k, P.d);
      if (o.pek) WZ.L(P.dd, 0.9, o.pek);
    });
  });
}
const golMech = (d, l) => {
  WZ.D("#3F8A4C", d);
  WZ.W(d, () => WZ.D("#7CC25C", l));
};
const golRzut = () => {
  golGlaz(GOLK, "a", 0, 0, 10, 9, 0, { pek: "M-6 -2L-3.6 0.6L-5 3.6M-3.6 0.6L-1 1.4" });
  golMech("M-8 -5.6L-4.6 -9L2 -9.2C3.4 -7.6 1.6 -6 0 -6.4C-1.6 -3.8 -3.6 -4.2 -4.4 -5.6C-5.6 -3.6 -7.6 -3.8 -8 -5.6Z", "M-10 -5L-6 -11L2 -11C1 -8 -4 -7.6 -10 -5Z");
};
const golCzapa = () =>
  golMech(
    "M-9.6 -36.4L-9 -39.6L-1 -42L8 -41L9.4 -37.4C8 -35.6 6.6 -36.4 5.4 -38C3.6 -36.4 1.4 -36.4 0 -38C-2 -35.4 -4.6 -35.4 -6 -37C-7 -35.4 -8.8 -35 -9.6 -36.4Z",
    "M-12 -36L-12 -44L4 -44C4 -40 -2 -39 -6 -38.4Z",
  );
const golBark = () => golMech("M-14.6 -20L-13 -25L-8 -26.4C-7 -24.4 -8.6 -23.4 -9.4 -21.6C-10.4 -19 -13 -17.6 -14.6 -20Z", "M-16 -20L-14 -28L-6 -28C-9 -25 -12 -23 -16 -20Z");
// Złoto ma ścianki jak kamień pod nim: jasny brzeg u góry, przód, ciemny bok i cień pod spodem
const GOLZ = { l: "#FFEFB5", g: "#F6C846", d: "#CF9426" };
const golKlejnot = (x, y, s) =>
  bjO(x, y, 0, s, () => {
    WZ.D(GOLZ.d, "M0 -4.6L4 0L0 4.6L-4 0Z");
    WZ.D(GOLZ.l, "M0 -4.6L0 -3.2L-2.8 0L-4 0Z");
    WZ.D("#1F9A8A", "M0 -3.2L2.8 0L0 3.2L-2.8 0Z");
    WZ.D("#5FD6C2", "M0 -3.2L0 3.2L-2.8 0Z");
    WZ.D("#D5FFF5", "M0 -3.2L0 -0.4L-2.8 0Z");
  });
// bransoleta na nadgarstku, kl – z klejnotem
const golBransoleta = (x, y, kl) =>
  bjO(x, y, 0, 1, () => {
    WZ.D("rgba(75,87,95,.45)", "M-4.6 1.4L2.6 2.8L4.8 1.2L4.6 2.6L2.6 4.2L-4.6 2.8Z");
    WZ.D(GOLZ.g, "M-5 -1.8L2.6 -0.6L2.6 3L-4.8 1.8Z");
    WZ.D(GOLZ.d, "M2.6 -0.6L5.2 -2.2L5 1.2L2.6 3Z");
    WZ.D(GOLZ.l, "M-5 -1.8L-2.4 -3.2L4 -3.2L5.2 -2.2L2.6 -0.6Z");
    if (kl) golKlejnot(-1.2, 0.7, 0.55);
  });
// Podnosi głaz nad głowę, odchyla się, rzuca, a potem schyla się po następny
SKY_TW.olb = wzWieza((lv, t, an, w) => {
  const P = GOLP,
    { D, L } = WZ,
    wl = w && w.lv === 4,
    dwie = lv >= 3 && !wl;
  const m = lv >= 3 ? (dwie ? 0.8 : 1.36) : 0.9 + 0.05 * lv,
    r = ruch(w),
    st = rStr(r),
    gora = r.od < 0.1 ? Math.max(rE(r.zS), 0.6) : rE(r.z), // głaz nad głową
    schyl = r.od < 0.95 ? Math.sin(Math.PI * rE((r.od - 0.22) / 0.73)) : 0, // schyla się po następny
    jest = r.od < 0.5 ? 0 : rNowy(r, 0.5, 0.72),
    bok = dwie ? 14 : 9.4 * m + 1.6,
    rzut = r.od < 0.4 ? Math.sin(Math.PI * Math.min(1, r.od / 0.4)) : 0, // ręce lecą za głazem
    dy = -36 * (r.od < 0.1 ? gora * (1 - r.od / 0.1) : gora) * (dwie ? 0.94 : 1) + 7 * schyl - 9 * rzut - 0.5 * Math.sin(1.4 * t),
    dx = 7 * rzut * st - 2.4 * rE(r.z) * st,
    pd = 3.4 * schyl; // tułów i głowa idą w dół
  // odchylenie całego ciała: do tyłu przy zamachu, do przodu przy rzucie
  const chyl = st * (rCios(r, -0.1, 0.16, 0.08, 0.5, 1) + 0.05 * schyl);
  golGlaz(P, "a", -7, -3.6, 6, 5);
  golGlaz(P, "c", 7, -3.6, 6, 5);
  ctx.save();
  ctx.translate(0, -4 + pd);
  ctx.rotate(chyl);
  ctx.translate(0, 4);
  golGlaz(P, "b", 0, -17, 14.4, 11, 0, { pek: "M-9 -1L-6 1.6L-7.4 5M-6 1.6L-3 2.4M8 -1L6 2L7.4 5" });
  golBark();
  // głowa: ciężka brew rzuca cień na wykutą szczelinę z oczami
  ctx.save();
  ctx.translate(0.8 * Math.sin(0.8 * t) * (1 - rE(r.z)) + 1.5 * rzut * st, 2.6 * schyl + 0.4 * Math.sin(1.4 * t));
  golGlaz(P, "c", -0.6, -31, 10.4, 9, 0, { gl: 1 });
  D(P.dd, "M-8.4 -33.6L6 -33.6L5.4 -27.6L-7.6 -27.6Z");
  for (const x of [-4.8, 2.6]) {
    bjR(x - 1.9, -32.4, 3.8, 4, 1.3, "#FFC93C");
    bjR(x - 1.4, -32, 1.5, 1.6, 0.7, "#FFFFFF");
  }
  D(P.t, "M-9.8 -35.8L-1 -34.6L7.6 -36.4L7.2 -33.4L-0.8 -32L-9.2 -32.8Z");
  D(P.m, "M-9.2 -32.8L-9.5 -34.2L-1 -33.2L7.4 -34.9L7.2 -33.4L-0.8 -32Z");
  L(P.dd, 1.1, "M-4.4 -25.4Q-1 -23.6 2.4 -25.4");
  golCzapa();
  bjKwiat(-4.6, -41, 1.15);
  if (lv >= 1) bjKwiat(4.4, -41, 1, "#FFFFFF");
  if (lv >= 2) {
    // złota opaska z klejnotem na czole
    D("rgba(75,87,95,.4)", "M-10 -36L4.6 -33.8L8.8 -36L8.6 -34.6L4.6 -32.6L-9.8 -34.8Z");
    D(GOLZ.g, "M-10.2 -39.2L4.6 -37L4.6 -33.4L-10 -35.6Z");
    D(GOLZ.d, "M4.6 -37L9 -39.4L9 -35.8L4.6 -33.4Z");
    D(GOLZ.l, "M-10.2 -39.2L4.6 -37L9 -39.4L9 -38.6L4.6 -36.1L-10.2 -38.3Z");
    golKlejnot(-2.6, -36.4, 0.95);
  }
  ctx.restore();
  // ręce: barki, głaz przed brzuchem (czwarty poziom: dwa mniejsze albo jeden wielki), dłonie na głazie
  const wys = Math.max(0, -dy - 8) / 28; // jak wysoko są ręce
  for (const s of [-1, 1]) {
    golGlaz(P, "b", 15.4 * s, -20.4 + 0.1 * dy, 4.8, 6, 0.15 * s);
    // przedramię widać, gdy ręka jest w górze
    if (wys > 0.05) golGlaz(P, "c", (15 * s + bok * s + 1.6 * s + dx) / 2 + 1.2 * s, -22 + 0.52 * (dy + 12) - 2, 4.2, 3 + 5.4 * Math.min(1, wys), 0.1 * s);
  }
  if (jest > 0) for (const x of dwie ? [-9.4, 9.4] : [0]) bjO(x + dx, -11.6 + dy + 6 * (1 - Math.min(1, jest)), 0.05 * rE(r.z) * Math.sin(30 * t), m * jest, golRzut);
  for (const s of [-1, 1]) {
    bjO(bok * s + dx, -10 + dy, 0, 1, () => {
      golGlaz(P, "c", 1.6 * s, 0, 4.6, 5.2);
      if (lv >= 1) golBransoleta(1.6 * s, -4.4, lv >= 2);
      for (const y of [-0.6, 2.2, 4.8]) golGlaz(P, "a", -2.6 * s, y, 2.5, 1.7, 0, { gl: 1 });
    });
  }
  ctx.restore();
}, 0);
