// 28zm_niebo_podstawy_rys.js — Little Bean Defense: własne podstawy sześciu wież zamiast jednakowego słupka na płycie (wybór użytkowniczki 26.12.2026).
// TW_BAZA[k](lv, t): lv – poziom rysunku 0–3, t – wierzch podstawy (na nim stoi głowica, wysokość jak u dawnego słupka). Kryształowa i Gromu – 28h, Podmuch – 28j, reszta – wzDol (28zc).
const TW_ZL = ["#FFE48A", "#F4C74F", "#D9A531"]; // złoto: jasne, środek, ciemne
// złoty pas szerokości 2r, prawa część w cieniu
function twZloto(y, r, h) {
  ogR(-r, y, 2 * r, h, h / 2, TW_ZL[1]);
  ogR(r * 0.35, y, r * 0.65, h, h / 2, TW_ZL[2]);
  ogR(-r + 0.8, y + 0.3, r * 0.8, h * 0.35, 0.3, TW_ZL[0]);
}
function twKwiat(x, y, s, c) {
  for (let i = 0; i < 5; i++) ogC(x + 1.9 * s * Math.cos(i * 1.257 - 0.3), y + 1.9 * s * Math.sin(i * 1.257 - 0.3), 1.35 * s, c);
  ogC(x, y, 1.1 * s, TW_ZL[1]);
}
const twLinia = (c, w, ...p) => ogL(c, w, () => p.forEach((q) => ctx.lineTo(q[0], q[1])));
const TW_BAZA = {
  // skała, z której wyrastają kryształy; na 4. poziomie złote żyłki
  kry(lv, t) {
    const h = 1 - t,
      Y = (u) => 1 - u * h,
      [L, S, D, DD] = ["#F7BFA4", "#EB9B7E", "#CF7862", "#A9543F"],
      P = skyEnPoly;
    P(D, [-11, 0, -9.4, Y(0.3), -6.6, Y(0.46), -6, Y(0.8), -3.6, t, 3.6, t + 0.4, 6, Y(0.72), 7.4, Y(0.42), 10.4, Y(0.24), 11, 0, 6, 2.4, -6, 2.4]);
    P(S, [-11, 0, -9.4, Y(0.3), -6.6, Y(0.46), -6, Y(0.8), -3.6, t, 1.4, t + 1.8, 0.6, Y(0.6), 3.2, Y(0.34), 2, 2.4, -6, 2.4]);
    P(L, [-9.4, Y(0.3), -6.6, Y(0.46), -3.4, Y(0.36), -5.4, Y(0.14)]);
    P(L, [-6, Y(0.8), -3.6, t, -1, t + 2.4, -2.6, Y(0.62)]);
    P("#FFDCC9", [-3.6, t, 3.6, t + 0.4, 1.4, t + 1.8, -1, t + 2.4]);
    P(DD, [7.4, Y(0.42), 10.4, Y(0.24), 11, 0, 6, 2.4, 6.4, Y(0.2)]);
    P("#F2AE92", [3.2, Y(0.34), 7.4, Y(0.42), 6.4, Y(0.2), 3.6, Y(0.1)]);
    twLinia(DD, 0.7, [0.6, Y(0.6)], [-1.4, Y(0.42)], [-0.6, Y(0.3)]);
    skyTwShard(-5.4, Y(0.42), 0.62, -0.45);
    if (lv >= 1) skyTwShard(6.4, Y(0.4), 0.7, 0.42);
    if (lv >= 2) (skyTwShard(-3.4, Y(0.1), 0.6, -0.12), skyTwShard(3.6, Y(0.12), 0.75, 0.2));
    if (lv >= 3) {
      twLinia(TW_ZL[1], 1.1, [-5.8, Y(0.74)], [-2.4, Y(0.6)], [-1, Y(0.68)]);
      twLinia(TW_ZL[1], 1.1, [1, Y(0.56)], [3.6, Y(0.44)], [6.2, Y(0.6)]);
    }
  },
  // malinowa budka burzowa z zegarem pogody; wskazówka lekko drga
  grom(lv, t) {
    const [L, S, D, DD] = ["#F3A9C6", "#D9709A", "#B4507A", "#8E3A61"],
      top = t + 3,
      r = [3.4, 4, 5, 5.2][lv],
      cy = lv ? (top + 2.4) / 2 + 0.3 : -6.2;
    ogR(-10, -3, 20, 4.6, 2.2, DD);
    ogR(-10, -3.6, 20, 3.6, 1.8, S);
    ogR(-10, -3.6, 13, 1.5, 0.7, L);
    ctx.save();
    ctx.fillStyle = S;
    ctx.beginPath();
    ctx.moveTo(-8, -3);
    ctx.lineTo(-7.4, top + 6);
    ctx.quadraticCurveTo(-7, top - 1.2, 0, top - 1.6);
    ctx.quadraticCurveTo(7, top - 1.2, 7.4, top + 6);
    ctx.lineTo(8, -3);
    ctx.fill();
    ctx.clip();
    ogR(3.4, t - 2, 8, 5 - t, 0, D);
    ogR(-9, t - 2, 3.4, 5 - t, 0, L);
    ogR(-9, top + 4.4, 20, 1.1, 0, DD);
    ctx.restore();
    twZloto(top - 3, 3.4, 2.4);
    ogC(0.2, cy + 0.5, r + 1, DD);
    ogC(0, cy, r + 0.9, TW_ZL[2]);
    ogC(-0.3, cy - 0.3, r + 0.5, TW_ZL[1]);
    ogC(0, cy, r - 0.4, "#FFF8E6");
    for (let i = 0; i < 5; i++) ogC((r - 1.3) * Math.cos(Math.PI + i * 0.785), cy + (r - 1.3) * Math.sin(Math.PI + i * 0.785), 0.42, "#62679F");
    const a = -0.7 + (CALM ? 0 : 0.25 * Math.sin(2.2 * T));
    twLinia("#E5486F", 0.95, [0, cy + 0.6], [(r - 1.5) * Math.cos(a), cy + (r - 1.5) * Math.sin(a)]);
    ogC(0, cy + 0.6, 0.8, "#474B80");
    if (lv >= 2) twZloto(-4.8, 8.3, 1.7);
    if (lv >= 3) twZloto(top + 4, 7.6, 1.5);
  },
  // miech: szmaragdowe fałdy między deskami; od 3. poziomu drążki, na 4. złote szwy
  pod(lv, t) {
    const W = ["#C98E5A", "#A86F42", "#84532F"],
      n = [3, 4, 5, 5][lv],
      H = (-6.6 - t) / n;
    ogR(-10, -3.4, 20, 5, 2.2, W[2]);
    ogR(-10, -4, 20, 3.8, 1.9, W[1]);
    ogR(-9.6, -4, 13, 1.4, 0.7, W[0]);
    for (let i = 0; i < n; i++) {
      const y = -3.4 - H * i,
        m = y - H / 2,
        u = y - H,
        r = 7.8 - (1.5 * i) / n;
      skyEnPoly("#1F7D55", [-r + 1.6, y, -r, m, -r + 1.6, u, r - 1.6, u, r, m, r - 1.6, y]);
      skyEnPoly("#3DAE77", [-r + 1.6, u, -r, m, r, m, r - 1.6, u]);
      skyEnPoly("#8FE0B4", [-r + 1.6, u, -r, m, -r + 4.4, m, -r + 4.8, u]);
      skyEnPoly("#2A9364", [r - 4, u, r - 3.4, m, r, m, r - 1.6, u]);
      if (lv >= 3 || (lv && !i)) twLinia(TW_ZL[1], 0.8, [-r + 0.3, m], [r - 0.3, m]);
    }
    ogR(-7, t + 0.4, 14, 3.6, 1.6, W[2]);
    ogR(-7, t, 14, 2.8, 1.4, W[1]);
    ogR(-6.8, t, 9, 1.1, 0.5, W[0]);
    for (const x of [-8, 8]) ogC(x, -2.2, 0.9, TW_ZL[1]);
    if (lv >= 2)
      for (const s of [-1, 1]) {
        twLinia(W[s < 0 ? 0 : 2], 1.6, [s * 9.2, -3], [s * 7.4, t + 2]);
        ogC(s * 7.4, t + 1.8, 1.2, TW_ZL[1]);
      }
  },
  // drewniana laweta na kołach, lufa leży w widłach; koła rosną z poziomem, na 4. złote obręcze
  moz(lv, t) {
    const W = ["#D9A26B", "#B87B48", "#8E5A31", "#6C4224"],
      P = skyEnPoly,
      q = t - 3.8 * WZ_G[lv],
      r = [4.6, 5.2, 6, 6.2][lv],
      cy = 1.8 - r;
    P(W[3], [-9, -3, -4, t + 5, 1, t + 3, 8, t + 8, 10, -3]);
    P(W[1], [-10.6, -2.4, -5.4, t + 5.4, -3.4, t + 2, 3, t + 2, 4.6, t + 5.4, 9, -2.4]);
    P(W[0], [-10.6, -2.4, -5.4, t + 5.4, -3.4, t + 2, 3, t + 2, 3.5, t + 3.4, -2.4, t + 3.6, -4, t + 6.4, -8.4, -2.4]);
    P(W[2], [4.6, t + 5.4, 9, -2.4, 5.8, -2.4, 2.6, t + 6]);
    ogR(-11, -3.4, 22, 3, 1.2, W[2]);
    ogR(-11, -3.6, 22, 1.5, 0.7, W[0]);
    for (const [x, al] of [
      [-6.6, 0.2],
      [6.6, 0.5],
    ]) {
      ogC(x + 0.4, cy + 0.6, r, W[3]);
      ogC(x, cy, r, W[2]);
      ogC(x, cy, r - 1.3, W[0]);
      ogC(x, cy, r - 1.9, "#F0C894");
      for (let i = 0; i < 4; i++) {
        const c = (r - 1.6) * Math.cos(al + i * 0.785),
          s = (r - 1.6) * Math.sin(al + i * 0.785);
        twLinia(W[2], 1, [x - c, cy - s], [x + c, cy + s]);
      }
      if (lv >= 3) ogL(TW_ZL[1], 1.1, () => ctx.arc(x, cy, r - 0.6, 0, 6.283));
      ogC(x, cy, 1.6, TW_ZL[2]);
      ogC(x - 0.3, cy - 0.3, 1.1, TW_ZL[0]);
    }
    // widły trzymające lufę
    P(W[3], [1, t + 4, 2.4, q - 1.4, 4.8, q + 0.8, 6, t + 7]);
    P(W[1], [-5.6, t + 6, -4.4, q - 0.4, -2.4, q - 2, 1.4, q - 2, 3.2, q - 0.4, 4.8, t + 6]);
    P(W[0], [-5.6, t + 6, -4.4, q - 0.4, -2.4, q - 2, -0.6, q - 2, -2, q + 0.6, -3, t + 6]);
    if (lv >= 1) ogR(-3.4, t + 3.8, 6.4, 1.5, 0.7, TW_ZL[1]);
  },
  // ogrodowy stolik z doniczkami; od 3. poziomu złote chorągiewki pod blatem
  des(lv, t) {
    const [L, S, D, DD] = ["#9CBFFA", "#4C7FE6", "#3862C0", "#2A4C9B"],
      m = (t - 3) / 2 + 1,
      don = (x, c) => {
        const y = m + 4.4,
          s = 0.85;
        for (const q of [-1, 1]) ogE(x + q * 1.9 * s, y - 4.2 * s, 1.9 * s, s, "#57B26A");
        twKwiat(x, y - 5.8 * s, 0.95 * s, c);
        skyEnPoly("#C8643F", [x - 2 * s, y - 3.2 * s, x + 2 * s, y - 3.2 * s, x + 1.4 * s, y, x - 1.4 * s, y]);
        skyEnPoly("#E58A5E", [x - 2 * s, y - 3.2 * s, x + 0.4 * s, y - 3.2 * s, x + 0.2 * s, y, x - 1.4 * s, y]);
        ogR(x - 2.4 * s, y - 3.9 * s, 4.8 * s, 1.2 * s, 0.4 * s, "#F0A277");
      };
    for (const s of [-1, 1]) skyEnPoly(s < 0 ? S : D, [s * 9.4, 1.4, s * 7.2, 1.4, s * 4.6, t + 3, s * 6.6, t + 3]);
    skyEnPoly(DD, [-1.1, -1, 1.1, -1, 1.1, t + 3, -1.1, t + 3]);
    ogR(-9, m + 4.6, 18, 2.8, 1.1, D);
    ogR(-9, m + 4.2, 18, 1.7, 0.8, L);
    don(-4, "#FFFFFF");
    if (lv >= 1) don(4, "#FF9FC2");
    ogR(-9.4, t + 1.2, 18.8, 2.6, 1.1, D);
    ogR(4, t + 1.2, 5.4, 2.6, 1.1, DD);
    ogR(-9.4, t, 18.8, 2.2, 1.1, L);
    for (const x of [-4.6, 0, 4.6]) ogR(x - 0.25, t + 0.2, 0.5, 1.8, 0.2, S);
    if (lv >= 2) for (let x = -8.4; x < 8; x += 3.2) skyEnPoly(x < 4 ? TW_ZL[1] : TW_ZL[2], [x - 1.4, t + 3.4, x + 1.4, t + 3.4, x, t + 5.4]);
    if (lv >= 3) twZloto(m + 5.6, 9.2, 1.4);
  },
  // waza z uchwytami; od 2. poziomu pas kwiatów, od 3. listki u dołu, na 4. złote obwódki pasa
  roz(lv, t) {
    const [L, S, D] = ["#FFE9AE", "#F2C25A", "#CF9430"],
      h = 1 - t,
      y = t + h * 0.46;
    ogR(-8.6, -1.8, 17.2, 3.6, 1.4, D);
    ogR(-8.6, -2.4, 17.2, 2.2, 1, L);
    for (const s of [-1, 1])
      ogL(s < 0 ? S : D, 1.7, () => {
        ctx.moveTo(s * 5.2, t + 3);
        ctx.bezierCurveTo(s * 11.5, t + 1.6, s * 12, t + 7, s * 8.4, t + h * 0.42);
      });
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-3, -2.4);
    ctx.bezierCurveTo(-4, -5, -9.8, -6 - h * 0.18, -9, t + h * 0.4);
    ctx.bezierCurveTo(-8.4, t + 5, -5.2, t + 4, -6.8, t - 2.4);
    ctx.lineTo(6.8, t - 2.4);
    ctx.bezierCurveTo(5.2, t + 4, 8.4, t + 5, 9, t + h * 0.4);
    ctx.bezierCurveTo(9.8, -6 - h * 0.18, 4, -5, 3, -2.4);
    ctx.fillStyle = S;
    ctx.fill();
    ctx.clip();
    ogE(9, t + h * 0.5, 6.5, h * 0.75, D);
    ogE(-6.4, t + h * 0.4, 1.5, h * 0.17, L);
    if (lv >= 1) {
      ogR(-12, y, 24, 3.6, 0, "#A8405F");
      ogR(-12, y, 24, 2.9, 0, "#C4567F");
      for (let i = -2; i < 3; i++) twKwiat(i * 3.9, y + 1.5, 0.5, "#FFE0EA");
    }
    if (lv >= 2) for (let i = -3; i < 4; i++) skyEnPoly("#4FAE6C", [i * 2.8 - 1.4, -3.4, i * 2.4, -3.6 - h * 0.17, i * 2.8 + 1.4, -3.4]);
    if (lv >= 3) (ogR(-12, y - 1.3, 24, 1.3, 0, TW_ZL[0]), ogR(-12, y + 3.6, 24, 1.3, 0, TW_ZL[0]));
    ctx.restore();
  },
};
