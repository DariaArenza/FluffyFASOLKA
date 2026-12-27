// 28zj_niebo_piecyk_rys.js — Little Bean Defense: rysunki Kaflowego piecyka (SKY_TW.pie) i jego połączeń: Smoczy miech (mie) i Gejzer (gej), a na mapie żar, iskra, zionięcie i para. Ładuje się zaraz po 28za.
// ---------- Piecyk ----------
const SKY_PIE_C = { l: "#C9F5E6", s: "#86DDC4", d: "#4FB398", dd: "#36917A", g: "#F4C74F", gD: "#D9A531" };
const SKY_PIE_H = [18, 20, 22, 23], // wysokość pieca
  SKY_PIE_K = [9, 11, 12, 13]; // wysokość komina
const skyPieWylot = (lv) => SKY_TW_K * (-3 - SKY_PIE_H[lv] - 2 - SKY_PIE_K[lv]); // skąd wylatuje żar
function skyPieKwiat(x, y, s) {
  ctx.fillStyle = "#FFFFFF";
  for (const [a, b] of [
    [1.1, 0],
    [-1.1, 0],
    [0, 1.1],
    [0, -1.1],
  ])
    circ(x + a * s, y + b * s, 0.85 * s);
  ctx.fillStyle = "#F4C74F";
  circ(x, y, 0.7 * s);
}
function skyIskra(x, y, s) {
  ctx.fillStyle = "#FFB23E";
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 ? s * 0.38 : s,
      a = (i * Math.PI) / 4;
    ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a));
  }
  ctx.fill();
  ctx.fillStyle = "#FFF6CF";
  circ(x, y, s * 0.3);
}
// Okrągłe drzwiczki z żarem; g – jak mocno się żarzy 0…1, o – jak szeroko otwarte 0…1
function skyPieOkno(x, y, r, g, t, o = 0) {
  const C = SKY_PIE_C;
  ctx.fillStyle = C.gD;
  circ(x, y, r + 1.6);
  ctx.fillStyle = C.g;
  circ(x - 0.3, y - 0.3, r + 1.1);
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 6.283);
  ctx.fillStyle = "#8E2F2A";
  ctx.fill();
  ctx.clip();
  ctx.fillStyle = g > 0.4 ? "#FF7A3E" : "#E8562F";
  circ(x, y + r * 0.15, r * 0.86);
  const f = 0.5 * Math.sin(7 * t);
  zyPlomien(x - r * 0.4, y + r, r * (1.35 + 0.5 * g) + f, "#FF9A3C");
  zyPlomien(x + r * 0.45, y + r, r * (1.2 + 0.5 * g) - f, "#FF9A3C");
  zyPlomien(x, y + r, r * (1.05 + 0.6 * g) + f, "#FFDC66");
  ctx.restore();
  if (o > 0.02) ogC(x, y, r * 0.8, `rgba(255,236,150,${0.75 * Math.min(1, o)})`);
  // krata na zawiasie z lewej
  ctx.save();
  ctx.translate(x - r, y);
  ctx.scale(1 - 1.5 * o, 1 + 0.12 * o);
  if (o > 0.02) ogL(C.g, 1.5, () => ctx.arc(r, 0, r, 0, 6.283));
  ctx.strokeStyle = C.gD;
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(2 * r, 0);
  ctx.moveTo(r, -r);
  ctx.lineTo(r, r);
  ctx.stroke();
  ctx.restore();
}
// Zakręcony komin od (x, y) w górę o h; zwraca [x, y] wylotu
function skyPieKomin(x, y, h, w) {
  const C = SKY_PIE_C,
    x2 = x + 8 * (w / 5);
  ctx.lineCap = "round";
  for (const [c, lw, dx] of [
    [C.dd, w, 0],
    [C.s, w * 0.62, -w * 0.12],
    [C.l, w * 0.22, -w * 0.24],
  ]) {
    ctx.strokeStyle = c;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(x + dx, y);
    ctx.bezierCurveTo(x + dx, y - h * 0.75, x2 + dx, y - h * 0.3, x2 + dx, y - h);
    ctx.stroke();
  }
  ctx.lineCap = "butt";
  ctx.fillStyle = C.g;
  rr(x2 - w * 0.8, y - h - 2.6, w * 1.6, 3, 1.2);
  ctx.fill();
  ctx.fillStyle = C.gD;
  rr(x2 + w * 0.15, y - h - 2.6, w * 0.65, 3, 1.2);
  ctx.fill();
  return [x2, y - h - 2.4];
}
// Piecyk: miętowe kafle w białe kwiatki, żar za okrągłym okienkiem, zakręcony komin pluje iskrami.
// Poziomy: 1 – niski; 2 – wyższy, złota opaska i drewienka; 3 – większe okienko i drugi komin; 4 – krążące iskry. Ładowanie: żar jaśnieje.
SKY_TW.pie = (x0, y0, lv, anim, charge, w) => {
  const C = SKY_PIE_C,
    t = CALM ? 0 : T + (x0 % 7),
    H = SKY_PIE_H[lv],
    m = ruch(w),
    g = m.stoi ? Math.max(anim, charge) : Math.max(rE(m.z), 1 - m.od / 0.5),
    sq = rCios(m, 0.05, -0.09, 0.06, 0.5, 1), // piec wciąga powietrze, a przy strzale podskakuje
    W = 10 + 0.4 * lv;
  ctx.save();
  ctx.translate(x0, y0);
  ctx.scale(SKY_TW_K * (1 + 0.8 * sq), SKY_TW_K * (1 - sq));
  for (const s of [-1, 1]) {
    ctx.fillStyle = s < 0 ? C.g : C.gD;
    rr(s * 6.8 - 1.6, -3, 3.2, 4, 1.2);
    ctx.fill();
  }
  if (lv >= 2) skyPieKomin(-7, -2 - H, SKY_PIE_K[lv] * 0.45, 3);
  const [kx, ky] = skyPieKomin(-2.5, -2 - H, SKY_PIE_K[lv], 5);
  // kafle: ciemny bok, środek, jasny lewy brzeg
  ctx.fillStyle = C.d;
  rr(-W, -2 - H, 2 * W, H, 3.6);
  ctx.fill();
  ctx.fillStyle = C.s;
  rr(-W, -2 - H, 1.45 * W, H, 3.6);
  ctx.fill();
  ctx.fillStyle = C.l;
  rr(-W, -2 - H, 0.42 * W, H, 2.4);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.6)";
  for (const q of [0.33, 0.67]) ctx.fillRect(-W + 0.6, -2 - H * q, 2 * W - 1.2, 0.7);
  for (const s of [-1, 1]) (skyPieKwiat(s * (W - 2.7), -5.2, 1), skyPieKwiat(s * (W - 2.7), -H + 1, 1));
  for (const [q, on] of [
    [-2 - H, 1],
    [-3.6, lv >= 1],
  ]) {
    if (!on) continue;
    ctx.fillStyle = C.g;
    rr(-W - 1.2, q - 1.6, 2 * W + 2.4, 2.8, 1.3);
    ctx.fill();
    ctx.fillStyle = C.gD;
    rr(W * 0.45, q - 1.6, W * 0.55 + 1.2, 2.8, 1.3);
    ctx.fill();
  }
  skyPieOkno(0, -2.5 - H * 0.5, [5, 5.4, 6.4, 6.6][lv], g, t, Math.max(0, rCios(m, 0.85, 1.15, 0.05, 0.42)));
  // drewienka przy piecu
  if (lv >= 1)
    for (const [x, y] of [[-13, 0], [-13, -3.4], ...(lv >= 2 ? [[-13, -6.8]] : [])]) {
      ctx.fillStyle = "#8A5A3C";
      rr(x - 3.4, y - 3, 6.8, 3, 1.4);
      ctx.fill();
      ctx.fillStyle = "#E8C08E";
      ell(x + 2.6, y - 1.5, 1.2, 1.4);
    }
  // ogień z komina i iskry
  zyPlomien(kx, ky + 1, 5 + 0.7 * lv + rCios(m, 2, 6, 0.05, 0.5) + 0.6 * Math.sin(8 * t), "#FF8F36");
  zyPlomien(kx, ky + 1, 3 + rCios(m, 1, 3, 0.05, 0.5), "#FFE07A");
  rchDym(kx, ky - 5, rTrwa(m, 0.02, 0.75), 1.1, "225,216,232");
  const ry = -H - 4,
    isk = (przod) => {
      for (let i = 0; i < 3; i++) {
        const a = 1.4 * t + (i * 6.283) / 3;
        if (Math.sin(a) >= 0 === przod) skyIskra(16 * Math.cos(a), ry + 5 * Math.sin(a), 2.4);
      }
    };
  if (lv >= 3) {
    isk(false);
    for (const [c, a, b] of [
      [C.g, Math.PI * 0.78, Math.PI * 1.02],
      [C.gD, -0.02 * Math.PI, Math.PI * 0.22],
    ]) {
      ctx.strokeStyle = c;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, ry, 16, 5, 0, a, b);
      ctx.stroke();
    }
    isk(true);
  } else if (!CALM)
    for (let i = 0; i < 2; i++) {
      const p = (0.6 * t + i * 0.5) % 1;
      ctx.globalAlpha = 1 - p;
      skyIskra(kx + 5 * Math.sin(3 * p + i * 3), ky - 6 - 10 * p, 1.5);
      ctx.globalAlpha = 1;
    }
  ctx.restore();
};
SKY_MIX_P.mie = { sL: "#FFC2A6", s: "#F58A5E", sD: "#D3653F", sDD: "#A94A2C", b: "#F4C74F", bD: "#D9A531", c: "#FFE48A", cD: "#F6B93A", cDD: "#DB9220", cL: "#FFFBE2" };
SKY_MIX_P.gej = { sL: "#CDEBFA", s: "#6FB7E6", sD: "#4A90C8", sDD: "#356F9F", b: "#FFFFFF", bD: "#DCEBF6", c: "#8FDDF9", cD: "#4FA8E6", cDD: "#2F7FC8", cL: "#F2FDFF" };
// Smoczy miech: skórzany miech z rogiem jak smocza paszcza, z której bucha płomień
const mieKat = (a) => 0.8 * Math.sin(a); // jak smok pochyla głowę do stwora
// pysk na mapie: stąd zieje ogniem
const miePysk = (w, a) => rchMix(w, (Math.cos(a) < 0 ? -1 : 1) * (-2 + 19 * Math.cos(mieKat(a))), -7 + 19 * Math.sin(mieKat(a)));
SKY_TW.mie = skyMixTw("mie", (y, lv, anim, charge, t, sd, w) => {
  const m = ruch(w),
    q = 1 + rCios(m, 0.26, -0.3, 0.09, 0.6, 1) + 0.02 * Math.sin(2 * t + sd); // miech się nadyma, a przy zionięciu ściska
  ctx.save();
  ctx.scale(rStr(m), 1);
  ctx.translate(-2, y - 9);
  const obr = mieKat(m.kat) - rCios(m, 0.16, -0.06, 0.07, 0.5);
  ctx.rotate(obr);
  for (let i = 0; i < 4; i++) skyEl(i % 2 ? "#36917A" : "#86DDC4", 4.2 - 3.4 * (3 - i) * q, 0, 3.2 * q, (8.4 - i * 0.9) * (0.5 + 0.5 * q));
  skyEl("#D9A531", 0.8 - 10.2 * q, 0, 2, 9);
  skyEl("#F4C74F", 0.4 - 10.2 * q, 0, 1.5, 8.6);
  // złoty uchwyt z osią: smok jest przykręcony do filaru, a nie położony na nim (26.12.2026); nie obraca się z miechem
  ctx.save();
  ctx.rotate(-obr);
  skyEnPoly("#D9A531", [-5.4, 9.6, -2.4, -1, 2.4, -1, 5.4, 9.6]);
  skyEnPoly("#F4C74F", [-5.4, 9.6, -2.4, -1, 0.4, -1, 0.8, 9.6]);
  skyEl("#D9A531", 0, 0, 3.4, 3.4);
  skyEl("#FFE796", -0.3, -0.3, 2, 2);
  ctx.restore();
  // głowa smoka: pysk, rogi, oko
  skyEnPoly("#F4C74F", [6, -5, 3, -12, 9, -6.5]);
  skyEnPoly("#D9A531", [9, -5.4, 8, -11.5, 12, -6]);
  ctx.fillStyle = "#4FB398";
  rr(4.6, -6.6, 14, 12.4, 5);
  ctx.fill();
  ctx.fillStyle = "#86DDC4";
  rr(4.6, -6.6, 13, 8, 4);
  ctx.fill();
  ctx.fillStyle = "#8E2F2A";
  const pa = Math.max(0, rCios(m, 0.3, 1, 0.05, 0.5)); // otwarta paszcza
  rr(12.6, 0.2 - 0.8 * pa, 6.6, 3.4 + 2.6 * pa, 1.6);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  circ(10.4, -3, 1.9);
  ctx.fillStyle = "#3B3550";
  circ(10.9, -2.9, 1);
  ctx.translate(18.5, 2.2);
  ctx.rotate(Math.PI / 2);
  const f = (5 + 0.8 * lv) * (1 - 0.6 * rE(m.z)) + Math.max(0, rCios(m, 0, 13, 0.05, 0.5)) + 0.8 * Math.sin(9 * t + sd);
  zyPlomien(0, 0, f, "#FF8F36");
  zyPlomien(0, 0, f * 0.6, "#FFE07A");
  ctx.restore();
});
// Gejzer: kamienna misa z gorącą wodą, słup pary, w środku lodowy kryształ
SKY_TW.gej = skyMixTw("gej", (y, lv, anim, charge, t, sd) => {
  const h = 13 + 1.5 * lv + 9 * anim;
  skyEl("#4A6E8F", 0, y - 0.5, 11, 4.6);
  skyEl("#86A9C6", -0.6, y - 1.6, 10.6, 4.2);
  skyEl("#FF9A4D", 0, y - 1.8, 8.6, 3);
  skyEl("#8FDDF9", 0, y - 2.2, 7.4, 2.4);
  ctx.fillStyle = "rgba(143,221,249,.95)";
  ctx.beginPath();
  ctx.moveTo(-4, y - 2);
  ctx.quadraticCurveTo(-1.6, y - h * 0.6, -3.4, y - h);
  ctx.lineTo(3.4, y - h);
  ctx.quadraticCurveTo(1.6, y - h * 0.6, 4, y - 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.75)";
  rr(-1.4, y - h, 1.6, h - 3, 0.8);
  ctx.fill();
  for (const [dx, dy, r] of [
    [-5.6, 0, 4.2],
    [5.4, 0.6, 4],
    [0, -3, 5.6],
    [-2.6, -7.4, 3.4],
    [3.4, -8, 2.8],
  ])
    skyEl(dy < -5 ? "#FFFFFF" : "#EAF8FF", dx, y - h + dy + (CALM ? 0 : 0.8 * Math.sin(2.4 * t + dx + sd)), r, r * 0.92);
  for (const s of [-1, 1]) (ctx.save(), ctx.translate(s * 9.4, y - 1), ctx.rotate(s * 0.3), (SKY_TWC = SKY_MIX_P.gej), skyTwShard(0, 0, 0.9 + 0.1 * lv, 0), ctx.restore());
});
// Żar w locie (tdDrawShots, 26c)
function skyZar(s) {
  const [x, y] = rchLot(s),
    a = Math.atan2(s.tgt.y - s.y, s.tgt.x - s.x),
    k = CALM ? 0 : 1.6 * Math.sin(26 * T);
  ctx.translate(x, y);
  ctx.rotate(a);
  // ognista kula z ogonem
  WZ.D("rgba(255,143,54,.55)", `M2 -6.4Q-12 ${-6 + k} -25 ${k}Q-12 ${6 + k} 2 6.4Z`);
  WZ.D("rgba(255,208,96,.8)", `M1 -4Q-9 ${-3.4 - k} -17 ${-k}Q-9 ${3.4 - k} 1 4Z`);
  ogC(0, 0, 6.6, "#F9743C");
  ogC(0.8, 0, 4.6, "#FFB23E");
  ogC(1.4, 0, 2.7, "#FFF3B8");
}
// iskra przeskakująca z (x, y) do (x2, y2)
function skyIskraLot(g) {
  const p = g.t / g.max;
  skyIskra(g.x + (g.x2 - g.x) * p, g.y + (g.y2 - g.y) * p - 14 * Math.sin(Math.PI * p), 4.5);
}
// Smoczy miech: jęzor ognia od pyska do celu
function skyZion(g, p) {
  // kłęby ruszają jeden za drugim z pyska i rosną po drodze
  for (let i = 0; i < 9; i++) {
    const f = p * 1.9 - 0.085 * i;
    if (f <= 0) continue;
    const q = Math.min(1, f),
      a = Math.min(1, 2.4 * (1.9 - 0.085 * i - f)) * (f > 1 ? Math.max(0, 1 - 1.5 * (f - 1)) : 1),
      r = 3 + g.r * 0.5 * q * (1 - 0.04 * i),
      b = 2 * Math.sin(3 * i + 9 * p) * q;
    ogC(g.x + (g.x2 - g.x) * q + b, g.y + (g.y2 - g.y) * q - b, r, `rgba(${i % 3 === 0 ? "242,104,52" : i % 3 === 1 ? "255,150,58" : "255,214,104"},${0.62 * a})`);
  }
}
// Gejzer: słup pary i kłęby u góry
function skyPara(g, p) {
  const h = 52 * Math.sin(Math.PI * Math.min(1, p * 1.3)),
    a = 1 - p;
  ctx.fillStyle = `rgba(214,242,255,${0.45 * a})`;
  ell(g.x, g.y + 3, g.r * (0.6 + 0.4 * p), g.r * (0.6 + 0.4 * p) * 0.45);
  ctx.fillStyle = `rgba(143,221,249,${0.75 * a})`;
  ctx.beginPath();
  ctx.moveTo(g.x - 9, g.y + 4);
  ctx.quadraticCurveTo(g.x - 3, g.y - h / 2, g.x - 6, g.y - h);
  ctx.lineTo(g.x + 6, g.y - h);
  ctx.quadraticCurveTo(g.x + 3, g.y - h / 2, g.x + 9, g.y + 4);
  ctx.fill();
  ctx.fillStyle = `rgba(255,255,255,${0.85 * a})`;
  for (const [dx, dy, r] of [
    [-7, 2, 6],
    [7, 1, 6],
    [0, -5, 8],
  ])
    circ(g.x + dx * (1 + 0.5 * p), g.y - h + dy, r);
}
