// 28zi_niebo_bijace_rys.js — Little Bean Defense: rysunki wież bijących stu, kog (24pb; olb – 28zk) i łączeń wul, faj, arm, met (24s), ich pociski „cio” i ślady uderzeń.
// Szkice przyjęte 26.12.2026: docs/narzedzia/lbd_szkice_bijace.js i lbd_szkice_bijace2.js. Pędzle WZ i wzWieza – 28zc, płyta i błysk – 28zf, 28zh.
const { R: bjR, C: bjC, E: bjE, D: bjD, L: bjL, W: bjW } = WZ;
function bjO(x, y, a, s, f) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.scale(s, s);
  f();
  ctx.restore();
}
const bjGlaz = (x, y, a, b, r = 0) =>
  bjO(x, y, r, 1, () => {
    bjD("#7B6656", `M${-a} ${b * 0.3}L${-a * 0.8} ${-b * 0.6}L${-a * 0.2} ${-b}L${a * 0.6} ${-b * 0.85}L${a} ${-b * 0.1}L${a * 0.8} ${b * 0.7}L${a * 0.1} ${b}L${-a * 0.7} ${b * 0.85}Z`);
    bjD("#A38B76", `M${-a} ${b * 0.3}L${-a * 0.8} ${-b * 0.6}L${-a * 0.2} ${-b}L${a * 0.6} ${-b * 0.85}L${a * 0.5} ${b * 0.1}L${-a * 0.1} ${b * 0.7}L${-a * 0.7} ${b * 0.7}Z`);
    bjD("#CDB9A2", `M${-a * 0.9} ${b * 0.05}L${-a * 0.8} ${-b * 0.6}L${-a * 0.2} ${-b}L${a * 0.6} ${-b * 0.85}L${a * 0.1} ${-b * 0.5}L${-a * 0.5} ${-b * 0.25}Z`);
  });
const bjBlysk = (x, y, s, c = "#FFC928") =>
  bjD(c, `M${x + 1.5 * s} ${y - 6 * s}L${x - 3 * s} ${y + 0.8 * s}L${x - 0.4 * s} ${y + 0.8 * s}L${x - 1.6 * s} ${y + 6 * s}L${x + 3 * s} ${y - 1.4 * s}L${x + 0.3 * s} ${y - 1.4 * s}Z`);
const bjKwiat = (x, y, s, c = "#FF9DBE") =>
  bjO(x, y, 0, s, () => {
    for (let i = 0; i < 5; i++) bjC(2 * Math.cos(1.257 * i), 2 * Math.sin(1.257 * i), 1.5, c);
    bjC(0, 0, 1.2, "#FFE07A");
  });
const bjWiadro = (x, y, s, r = 0, zl = 0, woda = 1) =>
  bjO(x, y, r, s, () => {
    bjD("#8A4F2C", "M-5.4 -4.6L5.4 -4.6L4.2 5L-4.2 5Z");
    bjD("#D9985C", "M-5.4 -4.6L2 -4.6L1.6 5L-4.2 5Z");
    bjR(-5.4, -2.6, 10.8, 1.5, 0.4, zl ? OG.g : "#8896A8");
    bjR(-4.8, 1.8, 9.6, 1.5, 0.4, zl ? OG.g : "#8896A8");
    bjE(0, -4.6, 5.4, 1.7, "#5F3620");
    if (woda) bjE(0, -4.8, 4.5, 1.2, "#7CCBF5");
  });
const bjPlyta = (a, b, c, w = 13) => {
  bjE(0, 0.8, w, 4.4, c);
  bjR(-w, -2.6, 2 * w, 3.4, 0, c);
  bjW(`M${-w} -3L${w * 0.35} -3L${w * 0.35} 6L${-w} 6Z`, () => {
    bjE(0, 0.8, w, 4.4, b);
    bjR(-w, -2.6, 2 * w, 3.4, 0, b);
  });
  bjE(0, -2.6, w, 4.2, b);
  bjE(-0.8, -3, w - 1.8, 3.2, a);
};
const bjZyg = (d, w = 1) => (bjL("#FFFFFF", 2.8 * w, d), bjL("#FFC928", 1.4 * w, d));
// ---------- Studnia: wiadro zjeżdża po wodę, wraca pełne, bierze zamach i chlusta w stronę stwora ----------
SKY_TW.stu = wzWieza(
  (lv, t, an, w) => {
    const { R, C, E, D, L, W } = WZ,
      m = ruch(w),
      { g: G, gD: GD, gL: GL } = OG;
    E(0, 0, 14.6, 4.8, "#6E7F96");
    D("#94A5BA", "M-13.6 -12L13.6 -12L14.4 0C8 5.6 -8 5.6 -14.4 0Z");
    D("#C6D3E0", "M-13.6 -12L-3 -12L-3.6 4.2C-8 3.8 -12 2.4 -14.4 0Z");
    D("#6E7F96", "M13.6 -12L7 -12L7.6 3.4C10.6 2.8 13 1.6 14.4 0Z");
    L("rgba(70,85,110,.5)", 0.8, "M-14 -7.2C-8 -3.2 8 -3.2 14 -7.2M-14.4 -3C-8 1 8 1 14.4 -3M-8 -9.6L-8.2 -4.8M1 -8L1 -4M9 -9.4L9.2 -5M-3 -4L-3 0M6 -4.4L6.2 -0.4M-10.8 -5.2L-11 -1.2");
    E(0, -12, 14.6, 4.6, "#7F91A8");
    E(-0.4, -12.7, 14.2, 4.3, "#E1E9F1");
    E(0, -12.4, 11, 3.1, "#1F6FB8");
    E(-0.6, -11.9, 9.6, 2.2, "#4FB4EE");
    E(-3.4, -12.2, 3.6, 0.7, "#C9EEFF");
    for (const s of [-1, 1]) {
      R(s * 11 - 1.6, -34, 3.2, 22, 0.8, s < 0 ? "#C98648" : "#8A4F2C");
      R(s * 11 - 1.6, -34, 1.3, 22, 0.6, s < 0 ? "#EDB37A" : "#A9694B");
    }
    R(-11, -29, 22, 2.4, 1.1, "#8A4F2C");
    R(-11, -29, 22, 1, 0.5, "#C98648");
    for (const x of [-2.2, 0, 2.2]) R(x - 0.9, -29.6, 1.8, 3.6, 0.8, "#F1DDB0");
    D("#B34A22", "M0 -45L17.6 -31.4L15.4 -29.6L0 -40Z");
    D("#D9622F", "M-17.6 -31.4L0 -45L17.6 -31.4L11 -31.4L0 -34.6L-11 -31.4Z");
    D("#F58A55", "M-17.6 -31.4L0 -45L1.6 -34.4L-11 -31.4Z");
    D("#FFB489", "M-17.6 -31.4L0 -45L0 -43L-14.6 -31.6Z");
    L("rgba(150,50,20,.45)", 0.9, "M-11.4 -34.6L0 -38L11.4 -34.6M-6 -38.6L0 -40.4L6 -38.6");
    C(0, -45.4, 1.9, GD);
    C(-0.4, -45.8, 1.1, GL);
    const wl = w && w.lv === 4,
      st = rStr(m),
      // droga wiadra po strzale: 0 – wisi, 1 – w studni
      dol = m.od > 0.24 && m.od < 0.7 ? Math.sin(Math.PI * rE((m.od - 0.24) / 0.46)) : 0,
      zam = rCios(m, -1, 1, 0.07, 0.26), // -1 – odchylone do tyłu, 1 – chluśnięcie
      woda = m.od > 0.02 && m.od < 0.47 ? 0 : 1,
      kor = 5 * Math.sin(8 * t) * dol; // kołowrót się kręci
    for (const x of [-7, 7]) L("rgba(110,60,30,.7)", 0.9, `M${x - 1.6} ${(-27.8 + 0.2 * kor).toFixed(2)}L${x + 1.6} ${(-27.8 - 0.2 * kor).toFixed(2)}`);
    // x, s – miejsce i wielkość, r – pochylenie w spoczynku, k – strona
    const wiad = (x, s, r, k, zl) => {
      const q = Math.max(0, zam),
        px = x * (1 - 0.75 * dol) + k * (9 * q - 6 * Math.max(0, -zam)),
        py = -19.4 + 15 * dol - 4.4 * q - 1.6 * Math.max(0, -zam),
        a = k * r * (1 - dol) * (1 - Math.max(0, -zam)) + k * (zam < 0 ? 0.75 * zam : 1.15 * q) + 0.05 * Math.sin(1.5 * t + x);
      L("#F1DDB0", 1, `M${(0.5 * x).toFixed(2)} -26.4L${(px - 1.6 * k * (1 - dol)).toFixed(2)} ${(py - 3).toFixed(2)}`);
      // w studni wiadro chowa się za przednim brzegiem
      W("M-40 -70L40 -70L40 -12.6L11 -12.6C8 -8.4 -8 -8.4 -11 -12.6L-40 -12.6Z", () => bjWiadro(px, py, s, a, zl, woda));
      if (dol > 0.75) E(px, -11.6, 4 + 9 * (dol - 0.75), 1.2 + 2 * (dol - 0.75), "rgba(230,249,255,.7)");
    };
    if (lv >= 1) (L(G, 1.7, "M-17.4 -31.2L-11 -31.2L0 -34.4L11 -31.2L17.4 -31.2"), bjKwiat(-12.4, -1, 1), bjKwiat(-9, 2, 0.75, "#FFFFFF"));
    if (lv >= 2) {
      L(GD, 1.4, "M-14.2 -8.4C-8 -4.6 8 -4.6 14.2 -8.4");
      bjKwiat(12.6, -0.6, 1);
      L("#8A4F2C", 0.9, "M-14.6 -31L-14.6 -27.4");
      R(-16.6, -27.4, 4, 5, 1.2, GD);
      R(-15.8, -26.6, 2.4, 3.4, 0.8, "#FFF6C9");
    }
    if (lv < 3) wiad(5 * st, 1, 0.95, st);
    else if (wl) wiad(2.4 * st, 1.62, 0.8, st, 1);
    else (wiad(-5.2, 0.95, 0.7, -1, 1), wiad(5, 1.02, 0.95, 1, 1));
  },
  -24,
  (x, y) => wodKropla(x, y, 1.1),
);
// ---------- Kogucik na dachu: kogucik ze strzałą obraca się w stronę celu ----------
SKY_TW.kog = wzWieza(
  (lv, t, an, w) => {
    ctx.scale(0.9, 0.9);
    const { R, C, E, D, L } = WZ,
      O = bjO,
      { g: G, gL: GL } = OG;
    // biała wieżyczka z kopertowym dachem, na szczycie miedziany kogucik na strzałce wiatru
    E(0, 0, 13, 4.2, "#B9A184");
    D("#E8D6B8", "M-10 -17L10 -17L11.6 0C6 4 -6 4 -11.6 0Z");
    D("#FFF6E4", "M-10 -17L-1 -17L-1.4 3C-6 2.8 -9.6 1.6 -11.6 0Z");
    D("#C9B08C", "M10 -17L5 -17L5.8 2.2C8 1.8 10 1.2 11.6 0Z");
    D("#7A4A34", "M-4.6 2.6L-4.6 -5C-4.6 -10.4 3 -10.4 3 -5L3 2.9C0 3.1 -3 3 -4.6 2.6");
    D("#A9694B", "M-4.6 2.6L-4.6 -5C-4.6 -8.6 -2 -9.6 -0.8 -9L-0.8 3Z");
    C(1.6, -2.2, 0.7, GL);
    D("#0F6B66", "M0 -31L15 -16.4L12 -13.6L0 -16Z");
    D("#189A8F", "M-15 -16.4L0 -31L15 -16.4C9 -12.6 -9 -12.6 -15 -16.4");
    D("#5FD3C2", "M-15 -16.4L0 -31L2 -13.6C-5 -13.4 -11 -14 -15 -16.4");
    D("#B5F2E5", "M-15 -16.4L0 -31L-0.6 -28L-12 -15.4Z");
    L("rgba(5,80,76,.4)", 0.8, "M-9.6 -21C-4 -18.6 4 -18.6 9.6 -21M-5.6 -25C-2 -23.6 2 -23.6 5.6 -25");
    if (lv >= 1) (L(G, 1.6, "M-14.6 -16C-9 -12.6 9 -12.6 14.6 -16"), C(-12.4, 0.6, 2.4, "#3F9A5C"), C(-9.8, 1.8, 2, "#6CC77E"));
    if (lv >= 2) {
      D("#F2647F", "M7.4 -10L10.4 -10L11 -4L9 -5.4L7.8 -4Z");
      R(6, -11, 5.4, 1.4, 0.6, G);
      C(12.6, 0.6, 2.4, "#3F9A5C");
      C(9.8, 1.8, 2, "#6CC77E");
    }
    // obraca się jak na wietrze, wystrzeliwuje strzałę, na której stoi, podskakuje i ląduje na następnej
    const m = ruch(w),
      ns = m.od > 0.6 ? 1 : rE((m.od - 0.13) / 0.22), // nowa strzała wsuwa się od tyłu
      sx = rCios(m, -4, 0, 0.02, 0.03) - 16 * (1 - ns),
      hop = 7 * Math.sin(Math.PI * rTrwa(m, 0, 0.36));
    ctx.save();
    ctx.scale(rStr(m), 1);
    ctx.translate(0, -35);
    ctx.rotate(0.05 * Math.sin(1.7 * t) + 0.3 * Math.sin(m.kat) * rE(2 * Math.abs(m.b) - 1));
    ctx.translate(0, 35);
    L("#8C5A24", 1.7, "M0 -30L0 -38");
    ctx.save();
    ctx.translate(sx, 0);
    ctx.globalAlpha = ns;
    L("#8C5A24", 1.6, "M-15 -35L15 -35");
    D("#F2647F", "M21 -35L13.6 -39L15 -35L13.6 -31Z");
    D("#FFA3B4", "M21 -35L13.6 -39L15 -35Z");
    D("#C98A2E", "M-19 -39L-13 -35L-19 -31L-16 -35Z");
    ctx.restore();
    C(0, -35, 1.8, G);
    O(0, -40.6 - hop, -0.02 * hop + rCios(m, -0.1, 0, 0.02, 0.03), 1, () => {
      for (const [d, c, e] of [
        ["M-5 0C-13 1 -18 -4 -17.6 -9C-14 -5.6 -10 -5 -5 -5", "#1B7F78", "#4CC5B6"],
        ["M-5 -1C-13 -3 -17 -9 -14.6 -14.6C-12 -9 -8 -6.6 -4 -6", "#C23F60", "#F2647F"],
        ["M-4 -2C-10 -5 -12.4 -12 -8.6 -17C-7.6 -11 -5 -8 -1 -7", "#D9931E", "#FFCB3D"],
      ])
        (D(c, d), O(0.7, 0.5, 0, 0.93, () => D(e, d)));
      D("#C2562B", "M-4 2C-12 3 -14 -4 -11.4 -10C-9.4 -6 -6 -5 -2 -5.6C1 -6 3 -8.6 3.4 -11.6C7.6 -11.4 8.8 -7 7.4 -3C6 2 2 4.4 -4 2");
      D("#F08A4B", "M-4 1.4C-10 1.6 -12.6 -3 -11.2 -8.6C-9 -4.6 -5.6 -4 -1.6 -4.4C2 -5 3.6 -7.6 4 -10.6C6.8 -10 7 -6.6 5.8 -3.4C4 1 0 2.8 -4 1.4");
      D("#FFC48F", "M-10.8 -7C-9 -3 -5 -2.6 -1 -3.4C-4 -0.6 -9.6 -0.8 -10.8 -7");
      D("#E23B4E", "M2.6 -11C1.6 -14.6 3.6 -15.4 4.4 -13.6C5 -16 7.4 -15.4 7 -13C8.6 -13.6 9 -11.4 7.4 -10.4Z");
      D("#FFD23E", "M7.6 -9.6L11.4 -8.4L7.8 -7Z");
      D("#E23B4E", "M7 -7C8.6 -6 8.6 -3.6 7.2 -3.6C6.2 -4.4 6.2 -6 7 -7");
      C(5.6, -9.6, 0.8, "#3B3060");
    });
    if (lv >= 2) L("#FFFFFF", 1, "M-22 -44C-18 -47 -15 -43 -18 -41M20 -46C24 -48 26 -44 23 -43");
    ctx.translate(sx, 0);
    ctx.globalAlpha = ns;
    if (lv >= 3 && !(w && w.lv === 4)) {
      L("#8C5A24", 1.6, "M-15 -31.6L15 -31.6");
      D("#F2647F", "M21 -31.6L14 -34.8L15 -31.6L14 -28.4Z");
      D("#C98A2E", "M-19 -34.8L-14 -31.6L-19 -28.4L-16 -31.6Z");
    }
    if (w && w.lv === 4) {
      D("#2F9FD8", "M27 -35L16 -41L18 -35L16 -29Z");
      D("#A9EBFF", "M27 -35L16 -41L18 -35Z");
      D("#FFFFFF", "M24 -35.6L17.6 -39.4L18.6 -36.4Z");
    }
    ctx.restore();
  },
  -22,
  (x, y) => lacGwiazda(x, y, 2.6, "#FFFFFF"),
);
// ---------- Łączenia ----------
// Wyższy poziom: złota opaska, potem towarzysze przy płycie
const bjStopien = (lv, r, y, bok) => {
  if (lv >= 1) (bjL(OG.gD, 2.2, `M${-r} ${y}Q0 ${y + 6} ${r} ${y}`), bjL(OG.g, 1.2, `M${-r} ${y - 0.4}Q0 ${y + 5.6} ${r} ${y - 0.4}`));
  if (lv >= 2) (bok(-17, 3), bok(17, 3));
};
SKY_TW.wul = wzWieza(
  (lv, t, an) => {
    const { C, E, D, W } = WZ;
    E(0, 0.4, 19, 5.6, "#4E9147");
    E(-1, -0.6, 17.4, 4.6, "#86CB6C");
    const k = "M-17.6 0C-12 -8 -10 -22 -7.4 -29L7.4 -29C10 -22 12 -8 17.6 0C10 5 -10 5 -17.6 0";
    D("#5F4338", k);
    W(k, () => {
      D("#8A6350", "M-20 4L-7.4 -30L3 -30C5 -18 5 -6 8 5Z");
      D("#B58A70", "M-20 4L-7.4 -30L-3.4 -30C-5 -18 -8 -6 -11 5Z");
    });
    D("#E2412C", "M-7.4 -29C-6 -20 -8 -16 -5 -12C-3.6 -9.6 -1.6 -12 -2 -16C-0.4 -20 1.6 -16 2 -8C2.4 -3.6 5.6 -4 5.4 -9C5 -16 8 -20 7.4 -29Z");
    D("#FF9A3D", "M-5.8 -29C-5 -21 -6 -17 -4.4 -14C-3 -13 -3 -18 -1 -21C2 -20 3 -14 3.6 -8C4.6 -9 3.6 -17 5.8 -29Z");
    E(0, -29, 7.6, 2.6, "#5F4338");
    E(0, -29, 6.4, 1.9, "#FFD65C");
    E(0, -28.6, 4, 1, "#FFF6C4");
    C(-9, -42, 5, "rgba(120,96,110,.55)");
    C(-3.6, -46.4, 5.8, "rgba(120,96,110,.55)");
    C(3.4, -43.6, 4.6, "rgba(150,124,136,.55)");
    ctx.save();
    ctx.translate(0, -29);
    ctx.scale(1, 1 + 0.5 * an + 0.07 * Math.sin(5 * t));
    ctx.translate(0, 29);
    D("#E2412C", "M-4 -29C-5 -35 -2 -37 -2.6 -41C1 -39 1.6 -36 1.4 -34.6C3 -35.6 3.6 -37.4 3.4 -39C6 -35 5 -31 4 -29Z");
    D("#FFC93C", "M-2 -29C-2.6 -32 -0.6 -33.6 -0.6 -36C1.6 -33.6 2.6 -31 2 -29Z");
    ctx.restore();
    bjGlaz(-14.6, 1.4, 4, 3);
    bjGlaz(13.6, 2, 4.6, 3.4, 0.2);
    bjKwiat(-19, -1, 0.8);
    bjStopien(
      lv,
      11,
      -14,
      (x, y) => (
        D("#E2412C", `M${x - 2.6} ${y}Q${x - 3} ${y - 5} ${x} ${y - 8}Q${x + 3} ${y - 5} ${x + 2.6} ${y}Z`),
        D("#FFC93C", `M${x - 1.2} ${y}Q${x - 1.4} ${y - 3} ${x} ${y - 4.6}Q${x + 1.4} ${y - 3} ${x + 1.2} ${y}Z`)
      ),
    );
  },
  -18,
  (x, y) => (bjC(x, y, 2.6, "#E2412C"), bjC(x - 0.4, y - 0.6, 1.5, "#FFC93C")),
);
SKY_TW.faj = wzWieza(
  (lv, t, an, w) => {
    const { R, C, D, L, W } = WZ,
      m = ruch(w),
      pod = rCios(m, 0, 4, 0.05, 0.34) - 0.7 * rE(m.z), // skrzynka przysiada, a przy starcie rakiety podskakuje
      nw = m.od > 0.85 ? 1 : rE((m.od - 0.45) / 0.4), // następna rakieta wysuwa się ze skrzynki
      O = bjO,
      { g: G, gD: GD, gL: GL } = OG;
    bjPlyta("#FFF0D0", "#F2B66A", "#B56F2E", 15);
    ctx.save();
    ctx.translate(0, -pod);
    ctx.translate(0, -8);
    ctx.rotate(0.09 * Math.sin(2 * Math.PI * rTrwa(m, 0, 0.36)) + 0.02 * rE(m.z) * Math.sin(40 * t));
    ctx.translate(0, 8);
    const rak = (x, y, a, s, c, cl, cd) =>
      O(x, y, a, s, () => {
        L("#8A4F2C", 1.4, "M0 0L0 14");
        R(-3.6, -14, 7.2, 14, 1, cd);
        R(-3.6, -14, 4.8, 14, 1, c);
        R(-3.6, -14, 1.8, 14, 0.8, cl);
        R(-3.6, -9, 7.2, 2, 0, "#FFF6E4");
        R(-3.6, -4.6, 7.2, 2, 0, "#FFF6E4");
        D(GD, "M-5 -13.6L0 -22L5 -13.6Z");
        D(GL, "M-5 -13.6L0 -22L0.4 -13.6Z");
      });
    const dr = 0.05 * rCios(m, 0.6, 1, 0.05, 0.5) * Math.sin(38 * t); // boczne drżą
    rak(-7.4, -21, -0.3 + dr, 1, "#3E95E0", "#9AD0FF", "#2467A8");
    rak(7.4, -21, 0.3 - dr, 1, "#3DB37A", "#A8EBC4", "#24784E");
    if (m.od > 0.45)
      W("M-30 -80L30 -80L30 -13L-30 -13Z", () => {
        rak(0, -22.6 + 27 * (1 - nw) - 2 * rE(m.z), 0.1 * Math.cos(m.kat) * rE(m.z), 1.18, "#F0683A", "#FFB489", "#B5421C");
      });
    if (m.od < 0.2) (D(`rgba(255,154,61,${1 - 5 * m.od})`, "M-5 -14L0 -34L5 -14Z"), D(`rgba(255,240,168,${1 - 5 * m.od})`, "M-2.6 -14L0 -27L2.6 -14Z"));
    rchDym(-8, -13, rTrwa(m, 0, 0.6), 1.2);
    rchDym(8, -13, rTrwa(m, 0.04, 0.7), 1.2);
    R(-12, -14, 24, 12, 2, "#8E2B4A");
    R(-12, -14, 16, 12, 2, "#D9436B");
    R(-12, -14, 5, 12, 2, "#F98AA6");
    R(-13, -15.4, 26, 3, 1.3, G);
    R(4, -15.4, 9, 3, 1.3, GD);
    bjBlysk(0, -7.6, 0.72, "#FFE45C");
    // lont: iskra pełga na końcu, a przed strzałem biegnie do skrzynki
    const LO = [
        [23, -9.4],
        [17.6, -6.6],
        [17, -11],
        [12, -8],
      ],
      g = 3 * Math.max(rE(m.z), m.od < 0.12 ? 1 : 0),
      i = Math.min(2, Math.floor(g)),
      [lx, ly] = [0, 1].map((j) => LO[i][j] + (LO[i + 1][j] - LO[i][j]) * (g - i));
    bjZyg("M12 -8L17 -11L17.6 -6.6L22.4 -9");
    C(lx, ly, 1.8, "#FFF6C4");
    if (t)
      for (let q = 0; q < 4; q++) {
        const p = (2.6 * t + 0.25 * q) % 1,
          a = 2.4 * q + 5 * Math.floor(2.6 * t + 0.25 * q);
        C(lx + (2 + 6 * p) * Math.cos(a), ly + (2 + 6 * p) * Math.sin(a), 1.3 * (1 - p), q % 2 ? "#FFC928" : "#FF9A3D");
      }
    ctx.restore();
    bjStopien(lv, 14.6, -0.6, (x, y) => (R(x - 1.6, y - 8, 3.2, 8, 0.8, x < 0 ? "#3DB37A" : "#3E95E0"), D(GL, `M${x - 2.4} ${y - 8}L${x} ${y - 12}L${x + 2.4} ${y - 8}Z`)));
  },
  -20,
  (x, y, i) => lacGwiazda(x, y, 3, ["#F0587A", "#3E95E0", "#3DB37A"][i]),
);
// Lufa celuje wprost w stwora (z drugiej strony odbita); armKat – o ile obrócona od spoczynku, armWylot – skąd bije woda
const armKat = (a) => rchOgr(Math.atan2(Math.sin(a), Math.abs(Math.cos(a))) + 0.5, -0.9, 1.3); // w dół najwyżej skosem: prosto w dół lufa chowała się za kołem i wchodziła na liście
const armWylot = (w, a) => {
  const r = armKat(a) - 0.56;
  return rchPkt(w, (Math.cos(a) < 0 ? -1 : 1) * (-3 + 31 * Math.cos(r)), -16 + 31 * Math.sin(r));
};
SKY_TW.arm = wzWieza(
  (lv, t, an, w) => {
    const m = ruch(w),
      odr = rCios(m, 1.4, -7, 0.05, 0.7); // lufa cofa się i powoli wraca
    ctx.scale(rStr(m), 1);
    ctx.translate(0.3 * Math.min(0, odr), 0);
    const { R, C, E, D, L } = WZ,
      O = bjO,
      { g: G, gD: GD } = OG;
    bjPlyta("#E9F1F8", "#B8CADF", "#7F93AE", 16);
    // obręcz pod lufą: gdy armata celuje w dół, lufa idzie przed nią
    bjStopien(lv, 15.6, -0.6, (x, y) => (E(x, y, 3.4, 1.6, "#3E8BE0"), wodKropla(x, y - 4, 1.2)));
    wodKropla(11.6, -4, 0.9);
    // beczka z wodą, lufa, wiatraczek z tyłu
    for (let i = 0; i < 4; i++)
      O(-15.4, -25, i * 1.571 + 0.4 + (m.stoi ? 1.6 * t : m.obr), 1, () => {
        D(i % 2 ? "#1F9A8A" : "#4CC5B6", "M0 0C-5 -3 -5.6 -9 0 -11.6C2.6 -8 2.4 -3 0 0");
      });
    C(-15.4, -25, 2, G);
    L("#8A4F2C", 2.4, "M-14.6 -23L-10 -17");
    ctx.save();
    ctx.translate(-3, -16);
    ctx.rotate((m.stoi ? 0 : armKat(m.kat)) + 0.012 * Math.sin(1.7 * t));
    ctx.translate(3 + 0.87 * odr, 16 - 0.5 * odr);
    const na = rCios(m, 0.09, -0.05, 0.05, 0.5, 1); // beczka pęcznieje od wody
    ctx.translate(-4, -17);
    ctx.scale(1 + 0.3 * na, 1 + na);
    ctx.translate(4, 17);
    D("#24569E", "M-13 -12C-13 -20 -8 -24 -3 -24L20 -36.4L24.6 -25L4 -11C-1 -7 -12 -5 -13 -12");
    D("#3E8BE0", "M-13 -12C-13 -20 -8 -24 -3 -24L20 -36.4L22.8 -29.6L0 -14C-5 -11 -11 -9 -13 -12");
    D("#A5D4FF", "M-11.6 -15C-11 -20.6 -7 -23 -3 -23L20 -35.6L20.8 -33.6L-2 -20.4C-6 -19.4 -9 -18.4 -11.6 -15");
    O(22.6, -31, -0.5, 1, () => {
      R(-3, -7.4, 5, 14.8, 2, GD);
      R(-3, -7.4, 5, 8, 2, G);
      E(2.4, 0, 1.9, 5.4, "#173C70");
    });
    O(3.4, -20.4, -0.5, 1, () => {
      R(-1.6, -8, 3.4, 16, 1.4, GD);
      R(-1.6, -8, 3.4, 8, 1.4, G);
    });
    // krople z wylotu; po strzale kapie mocniej
    const kap = t ? (0.9 * t) % 1 : 0;
    wodKropla(27 + 1.6 * kap, -28 + 9 * kap, 0.9 * (1 - kap * kap) + 0.7 * rCios(m, 0, 1, 0.05, 0.6));
    ctx.restore();
    C(-1.6, -7, 7.6, "#8A4F2C");
    C(-2, -7.4, 6.6, "#D9985C");
    C(-2, -7.4, 4.6, "#8FA6C0");
    for (let i = 0; i < 4; i++) {
      const a = 0.785 * i;
      L("#D9985C", 1.5, `M${-2 - 5 * Math.cos(a)} ${-7.4 - 5 * Math.sin(a)}L${-2 + 5 * Math.cos(a)} ${-7.4 + 5 * Math.sin(a)}`);
    }
    C(-2, -7.4, 1.8, G);
  },
  -16,
  (x, y) => wodKropla(x, y, 1.1),
);
SKY_TW.met = wzWieza(
  (lv, t, an, w) => {
    const { R, C, E, D, L } = WZ,
      m = ruch(w),
      O = bjO,
      { gD: GD, gL: GL } = OG;
    E(0, 0.6, 18, 5.4, "#5F5148");
    E(-0.8, -0.6, 16.4, 4.4, "#A38B76");
    E(0, -0.8, 11, 2.8, "#6B5A4E");
    bjGlaz(-14, -6, 4, 9, -0.12);
    bjGlaz(14, -6, 4, 9, 0.12);
    bjGlaz(-7.6, -2, 3, 3.4);
    bjGlaz(8, -1.6, 3, 3);
    for (const s of [-1, 1]) {
      R(s * 14 - 3.4, -16.6, 6.8, 2.6, 1, "#A9521F");
      R(s * 14 - 3.4, -16.6, 4, 2.6, 1, "#EE8A44");
      C(s * 14, -18.6, 2.3, GD);
      C(s * 14 - 0.4, -19, 1.4, GL);
    }
    // meteoryt przysiada, odlatuje w górę ze smugą, a nad kręgiem z okruchów zbiera się nowy
    const mu = 1.2 * Math.sin(1.3 * t) + 4 * rE(m.z),
      start = m.od < 0.13 ? m.od / 0.13 : 0,
      mk = m.od < 0.13 ? 1 : rNowy(m, 0.75, 1.1),
      wy = -120 * start * start;
    // poświata i środkowy piorun są tylko tam, gdzie jest meteoryt: nad pustym kręgiem świeciło samo kółko (26.12.2026)
    const sila = m.od < 0.13 ? 1 - start : rE((m.od - 0.3) / 0.7);
    if (sila > 0.02) C(0, -31 + mu, 14.6 * (0.3 + 0.7 * sila), `rgba(255,226,110,${(0.35 + 0.25 * rE(m.z)) * sila})`);
    if (m.od > 0.32 && m.od < 0.95)
      for (let i = 0; i < 7; i++) {
        const q = 1 - rE((m.od - 0.32) / 0.55),
          a = i * 0.9 + 3 * q;
        bjGlaz(30 * q * Math.cos(a), -31 + mu + 22 * q * Math.sin(a), 3.4, 3, 6 * q + i);
        C(30 * q * Math.cos(a) - 1, -32 + mu + 22 * q * Math.sin(a), 0.9, "#FFC928");
      }
    if (start) {
      ctx.globalAlpha = 1 - 0.6 * start;
      D("rgba(255,154,61,.75)", `M-9 ${-31 + wy}L0 ${-31 + wy + 14 + 62 * start}L9 ${-31 + wy}Z`);
      D("rgba(255,226,110,.9)", `M-5.4 ${-31 + wy}L0 ${-31 + wy + 8 + 42 * start}L5.4 ${-31 + wy}Z`);
      ctx.globalAlpha = start > 0.75 ? 4 * (1 - start) : 1;
    }
    if (mk > 0.02)
      O(0, -31 + mu + wy, 0.2 + 1.5 * start, mk * (1 - 0.25 * start), () => {
        D("#3B3358", "M-10 3L-8.6 -6L-2 -10.4L6 -9L10.4 -2L8 7L0.6 10.4L-7 8.6Z");
        D("#6A5F92", "M-10 3L-8.6 -6L-2 -10.4L6 -9L4 0L-3 6L-7 8.6Z");
        D("#A79CCB", "M-9.4 1L-8.6 -6L-2 -10.4L1 -9.8L-3 -3Z");
        L("#FFC928", 1.5, "M-5 -5L-1 -1L-2.6 4M-1 -1L5 -3.6M2.6 4L6 2");
        L("#FFF6C4", 0.6, "M-5 -5L-1 -1L-2.6 4M-1 -1L5 -3.6");
      });
    ctx.globalAlpha = 1;
    bjZyg("M-13 -20L-14.6 -25L-11 -25.6L-10.6 -29");
    bjZyg("M13 -20L15.4 -24.4L11.6 -26L11 -29.6");
    if (sila > 0.5) bjZyg("M-1 -19.6L1.6 -15L-1.4 -12.6L0.6 -7");
    bjStopien(lv, 15, 0.6, (x, y) => (bjGlaz(x, y - 2, 2.6, 4), bjBlysk(x, y - 8, 0.5)));
  },
  -14,
  (x, y) => bjBlysk(x, y, 0.55),
);
// ---------- pociski i ślady uderzeń ----------
const bjGwiazda = (x, y, r, c) => {
  ctx.fillStyle = c;
  ctx.beginPath();
  for (let i = 0; i < 16; i++) ctx.lineTo(x + (i % 2 ? 0.5 * r : r) * Math.cos(i * 0.393), y + (i % 2 ? 0.5 * r : r) * Math.sin(i * 0.393));
  ctx.fill();
};
const BJ_MET = "M-10 3L-8.6 -6L-2 -10.4L6 -9L10.4 -2L8 7L0.6 10.4L-7 8.6Z";
// Układ stoi w miejscu pocisku (s.x, s.y); p – część lotu
const CIO_RYS = {
  // woda leci łukiem: struga z kroplami
  stu(s, p) {
    const h = (q) => -4 * Math.min(34, 0.3 * Math.hypot(s.x1 - s.x0, s.y1 - s.y0)) * q * (1 - q),
      pt = (q) => [s.x0 + (s.x1 - s.x0) * q - s.x, s.y0 + (s.y1 - s.y0) * q - s.y + h(q)],
      a = Math.max(0, p - 0.45),
      m = s.m || 1;
    for (const [c, g] of [
      ["#2F8FDB", 8],
      ["#7CCBF5", 5],
      ["#E6F9FF", 1.8],
    ])
      ogL(c, g * m, () => {
        for (let i = 0; i <= 6; i++) ctx.lineTo(...pt(a + ((p - a) * i) / 6));
      });
    const [x, y] = pt(p);
    for (const [i, j] of [
      [6, -5],
      [-5, -7],
      [8, 3],
    ])
      wodKropla(x + i * m, y + j * m, m);
  },
  kog(s) {
    ctx.rotate(Math.atan2(s.y1 - s.y0, s.x1 - s.x0));
    bjL("rgba(255,255,255,.7)", 1.6, "M-34 -4L-20 -3M-38 3L-22 3");
    bjL("#8C5A24", 2.4, "M-18 0L8 0");
    bjD("#C98A2E", "M-22 -4.6L-14 0L-22 4.6L-18 0Z");
    if (s.gr) (bjD("#2F9FD8", "M19 0L6 -6.6L8.4 0L6 6.6Z"), bjD("#A9EBFF", "M19 0L6 -6.6L8.4 0Z"));
    else (bjD("#F2647F", "M16 0L6 -5.4L8 0L6 5.4Z"), bjD("#FFA3B4", "M16 0L6 -5.4L8 0Z"));
  },
  olb(s, p) {
    // głaz leci łukiem z rąk olbrzyma i obraca się
    const h = 34 + 0.22 * Math.hypot(s.x1 - s.x0, s.y1 - s.y0);
    bjO(0, -4 * h * p * (1 - p) - 12 * p, 3.4 * p * (s.x1 < s.x0 ? -1 : 1), 1.4 * (s.m || 1), golRzut);
  },
  wul(s, p) {
    bjO(0, -200 * p * (1 - p), 0, 1, () => {
      bjC(0, 0, 9, "#B02A1C");
      bjC(-1, -1.4, 7.4, "#F0683A");
      bjC(-2.4, -3, 3.6, "#FFD65C");
    });
  },
  faj(s, p) {
    const dx = s.x1 - s.x0,
      dy = s.y1 - s.y0 - 200 * (1 - 2 * p) * 0.6;
    bjO(0, -120 * p * (1 - p), Math.atan2(dy, dx) + 1.571, 1.55 - 0.35 * p, () => {
      bjD("#FF9A3D", "M-3 8Q0 24 3 8Z");
      bjD("#FFF0A8", "M-1.6 8Q0 16 1.6 8Z");
      bjR(-3.6, -7, 7.2, 15, 1, "#B5421C");
      bjR(-3.6, -7, 4.8, 15, 1, "#F0683A");
      bjR(-3.6, -2, 7.2, 2.4, 0, "#FFF6E4");
      bjD("#FFE9A8", "M-5 -6.6L0 -15L5 -6.6Z");
    });
  },
  met(s, p) {
    // najpierw odlatuje znad kręgu (SKY_TW.met), dopiero potem spada
    if (!CALM && p < 0.36) return;
    const q = CALM ? 1 - p : 1.5625 * (1 - p);
    bjO(70 * q, -300 * q - 6, 0, 1.7, () => {
      bjD("rgba(255,154,61,.75)", "M-9 -4L22 -80L10 2Z");
      bjD("rgba(255,226,110,.9)", "M-6 -4L20 -66L7 0Z");
      bjD("#3B3358", BJ_MET);
      bjD("#6A5F92", "M-10 3L-8.6 -6L-2 -10.4L6 -9L4 0L-3 6L-7 8.6Z");
      bjL("#FFC928", 1.5, "M-5 -5L-1 -1L-2.6 4M-1 -1L5 -3.6");
    });
  },
};
TD_LOT_RYS.cio = (s) => {
  if (s.t >= 0) CIO_RYS[s.r](s, Math.min(1, s.t / s.max));
};
Object.assign(SKY_RING, {
  // chlapnięcie Studni
  chlu(g, p) {
    const q = popOut(p),
      a = 1 - p;
    ctx.globalAlpha = a;
    ogL("#7CCBF5", 4 * a + 0.6, () => ctx.ellipse(g.x, g.y + 6, g.r * (0.35 + 0.65 * q), g.r * (0.35 + 0.65 * q) * 0.5, 0, 0, 6.283));
    if (p < 0.3) (bjGwiazda(g.x, g.y, 0.62 * g.r, "#FFFFFF"), bjGwiazda(g.x, g.y, 0.36 * g.r, "#7CCBF5"));
    for (let i = 0; i < 7; i++) {
      const b = -0.3 - i * 0.42;
      wodKropla(g.x + g.r * q * Math.cos(b), g.y + g.r * q * Math.sin(b) * 0.9 + 16 * p * p, 1.3);
    }
    ctx.globalAlpha = 1;
  },
  groc(g, p) {
    ctx.globalAlpha = 1 - p;
    bjGwiazda(g.x, g.y, 13 * g.m * (0.6 + 0.4 * popOut(p)), g.m > 1 ? "#FFD23E" : "#FFFFFF");
    bjGwiazda(g.x, g.y, 7 * g.m, g.m > 1 ? "#FFFFFF" : "#FFA3B4");
    ctx.globalAlpha = 1;
  },
  // uderzenie głazu albo meteorytu: pęknięcia, kurz i kamyki (m – meteoryt, z iskrami)
  lup(g, p) {
    const q = popOut(p),
      a = 1 - p;
    ctx.globalAlpha = a;
    ogE(g.x, g.y + 3, g.r * (0.5 + 0.5 * q), g.r * (0.5 + 0.5 * q) * 0.6, g.m ? "rgba(255,201,40,.35)" : "rgba(163,139,118,.4)");
    ogL("#7B6656", 2.4 * a + 0.4, () => {
      for (let i = 0; i < 6; i++) {
        const b = i * 1.047 + 0.3,
          c = Math.cos(b) * g.r,
          s = 0.6 * Math.sin(b) * g.r;
        (ctx.moveTo(g.x + 0.2 * c, g.y + 3 + 0.2 * s), ctx.lineTo(g.x + 0.5 * c + 3, g.y + 3 + 0.5 * s - 2), ctx.lineTo(g.x + 0.85 * c, g.y + 3 + 0.85 * s));
      }
    });
    for (let i = 0; i < 6; i++) {
      const b = i * 1.047;
      ogC(g.x + g.r * q * Math.cos(b), g.y + 0.6 * g.r * q * Math.sin(b), 6 * a + 1, "#E9DCC8");
      bjO(g.x + 0.8 * g.r * q * Math.cos(b + 0.5), g.y + 0.5 * g.r * q * Math.sin(b + 0.5) - 60 * p * (1 - p), 5 * p, 1, () => bjGlaz(0, 0, 3, 2.6));
    }
    if (g.m) for (const b of [0.4, 2, 3.6, 5.2]) skyBolt(g.x, g.y, g.x + g.r * Math.cos(b), g.y + 0.7 * g.r * Math.sin(b), 1.6 * a + 0.6, a, b);
    if (p < 0.25) (bjGwiazda(g.x, g.y - 6, 20, "#FFFFFF"), bjGwiazda(g.x, g.y - 6, 12, g.m ? "#FFC928" : "#FFE9A8"));
    ctx.globalAlpha = 1;
  },
  lawa(g, p) {
    const q = popOut(p),
      a = 1 - p;
    ctx.globalAlpha = a;
    ogE(g.x, g.y + 2, g.r * (0.4 + 0.6 * q), 0.7 * g.r * (0.4 + 0.6 * q), "rgba(240,104,58,.6)");
    ogE(g.x, g.y + 2, 0.7 * g.r * q, 0.48 * g.r * q, "rgba(255,201,60,.7)");
    for (let i = 0; i < 8; i++) {
      const b = i * 0.785,
        x = g.x + g.r * q * Math.cos(b),
        y = g.y + 0.65 * g.r * q * Math.sin(b) - 70 * p * (1 - p);
      (ogC(x, y, 5 * a + 1, "#E2412C"), ogC(x - 1, y - 1, 2.6 * a + 0.5, "#FFC93C"));
    }
    if (p < 0.25) (bjGwiazda(g.x, g.y - 4, 22, "#FF9A3D"), bjGwiazda(g.x, g.y - 4, 13, "#FFF0A8"));
    ctx.globalAlpha = 1;
  },
  isky(g, p) {
    const q = popOut(Math.min(1, 2.2 * p)),
      K = ["#F0587A", "#3E95E0", "#3DB37A", "#FFC928"],
      a = 1 - p,
      wzd = (x2, y2, c) => {
        const x = g.x + (x2 - g.x) * q,
          y = g.y + (y2 - g.y) * q - 40 * q * (1 - q);
        ogL(c, 2.6 * a + 0.4, () => (ctx.moveTo(g.x + (x2 - g.x) * q * 0.4, g.y + (y2 - g.y) * q * 0.4 - 12 * (1 - q)), ctx.lineTo(x, y)));
        (bjGwiazda(x, y, 6, c), bjGwiazda(x, y, 3, "#FFFFFF"));
      };
    ctx.globalAlpha = a;
    for (let i = 0; i < 8; i++) wzd(g.x + 34 * Math.cos(i * 0.785 + 0.3), g.y - 6 + 30 * Math.sin(i * 0.785 + 0.3), K[i % 4]);
    g.l.forEach(([x, y], i) => wzd(x, y, K[i % 4]));
    if (p < 0.35) (bjGwiazda(g.x, g.y, 18, "#FFD23E"), bjGwiazda(g.x, g.y, 10, "#FFFFFF"));
    ctx.globalAlpha = 1;
  },
  // strzał Wodnej armaty: gruba struga przez pół mapy
  strz(g, p) {
    const q = Math.min(1, p / 0.25),
      a = 1 - Math.max(0, (p - 0.35) / 0.65),
      x = g.x + (g.x2 - g.x) * q,
      y = g.y + (g.y2 - g.y) * q;
    for (const [c, w] of [
      ["47,143,219", 16],
      ["124,203,245", 10],
      ["230,249,255", 3.6],
    ])
      ogL(`rgba(${c},${0.92 * a})`, w * (0.3 + 0.7 * a), () => (ctx.moveTo(g.x, g.y), ctx.lineTo(x, y)));
    ctx.globalAlpha = a;
    for (let i = 0; i < 9; i++) wodKropla(g.x + (x - g.x) * (0.1 + 0.1 * i) + 4, g.y + (y - g.y) * (0.1 + 0.1 * i) + (i % 2 ? -1 : 1) * (9 + 12 * p), 1.2);
    ctx.globalAlpha = 1;
  },
});
