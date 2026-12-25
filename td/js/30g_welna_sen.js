// 30g_welna_sen.js — Little Bean Defense, mapa 3 „Wełniana Dolina”: rysunki działania nowych odcinków drogi –
// „z z z” przy sennych kręgach (weSenne, woła tdDynamic w 26c; weZzz też na karcie wieży, 26d) i kubraczek z włóczki na stworze (weKubraczek, woła tdEnemy w 26b).
// Zasady działania są w 25 (tdSen, tdKubGive, tdHit), liczby w 24 (TD_SEN, TD_KUB).

// ---------- z z z ----------
// jedna litera „z” o boku q ze środkiem w (x, y)
function weZet(x, y, q, a) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.lineJoin = ctx.lineCap = "round";
  for (const [c, w] of [
    ["#4F50A2", q * 0.34 + 2.2],
    ["#FFF0C4", q * 0.34],
  ]) {
    ctx.strokeStyle = c;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(-q * 0.45, -q * 0.5);
    ctx.lineTo(q * 0.45, -q * 0.5);
    ctx.lineTo(-q * 0.45, q * 0.5);
    ctx.lineTo(q * 0.45, q * 0.5);
    ctx.stroke();
  }
  ctx.restore();
}
// trzy litery coraz większe, w prawo i w górę od (x, y); t – czas (0 = stoi)
function weZzz(x, y, t, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  [
    [0, 0, 5],
    [9, -8, 6.6],
    [20, -18, 8.4],
  ].forEach(([a, b, q], i) => {
    const f = Math.sin(1.6 * t - i * 0.9);
    ctx.globalAlpha = t ? 0.82 + 0.18 * f : 1;
    weZet(a + 0.8 * f, b - 1.4 * f, q, -0.12 + 0.06 * f);
  });
  ctx.restore();
}
// przy każdym sennym kręgu, z prawej strony: obok znaku „+”, a gdy stoi wieża – obok jej czubka
function weSenne() {
  const L = TD.L;
  if (!L.senne) return;
  L.senne.forEach(([x, y], i) => weZzz(x + 19, y - 11, CALM ? 0 : T + i * 1.7 + 0.01, 0.95));
}

// ---------- kubraczek ----------
// Dla każdego stwora: os – "x" idzie bokiem (ściągacze pionowe), "y" stoi przodem (ściągacze poziome);
// [cx, cy, rx, ry] – elipsa tułowia, [a, b] – od którego do którego miejsca na osi sięga kubraczek (pyszczek zostaje odsłonięty);
// bez – kółka, które zasłaniają kubraczek (burzowa chmura na grzbiecie wieloryba)
const WE_KUB = {
  lat: { os: "x", el: [-0.6, 0.3, 8, 5.7], od: [-6, 2] },
  chm: { os: "x", el: [-2.5, -1.4, 12.2, 11], od: [-9.5, 2.6] },
  kpt: { os: "x", el: [-0.2, 0.7, 8.6, 5.7], od: [-6, 2.4] },
  por: { os: "y", el: [0, 0, 6.4, 10], od: [0.2, 6] },
  duch: { os: "y", el: [0, -3, 13.6, 15], od: [2, 8] },
  bal: { os: "y", el: [0, -5, 10.4, 14], od: [1.6, 7.4] },
  par: { os: "y", el: [0, 3, 8, 8.4], od: [0.2, 8.2] },
  zaj: { os: "x", el: [-0.4, 2.8, 9.6, 6.6], od: [-6.6, 3.6] },
  sli: { os: "y", el: [-3.8, -2, 12.4, 14], od: [0.8, 7.6] },
  isk: { os: "y", el: [0, 1, 7.6, 11], od: [3.4, 8.4] },
  pus: { os: "y", el: [0, 0.4, 6, 9.4], od: [2, 6.6] },
  boss: {
    os: "x",
    el: [3, -0.4, 29.6, 17.6],
    od: [-15, 9],
    bez: [
      [-12, -16, 6.5],
      [-5, -21, 8],
      [4, -22, 8.5],
      [12, -17.5, 6],
      [0, -15.5, 8],
    ],
  },
  kro: { os: "y", el: [0, 13, 15, 13], od: [2.4, 13] },
  kot: { os: "x", el: [-7, -27, 21, 15], od: [-20, -8] },
  // stwory późnych fal (33c)
  kom: { os: "y", el: [3.4, 1, 7, 10.4], od: [4.8, 8.4] },
  zol: { os: "x", el: [-1, -1.8, 16, 10.6], od: [-10, -3] },
  cma: { os: "y", el: [-0.6, 4, 5.8, 8], od: [3.4, 7.6] },
  zuk: { os: "x", el: [-7.4, -1.6, 17, 10.4], od: [-15, -6] },
  smo: { os: "y", el: [0, 4.4, 17.4, 14.6], od: [9.6, 14.2] },
};
const WE_KUB_PAS = [
  ["#CE7F6E", "#F5AE8E"],
  ["#D9BFA8", "#FFF6E8"],
  ["#6F9FD6", "#A9D2F6"],
  ["#D9BFA8", "#FFF6E8"],
]; // barwy dywanika
function weKubRys(k) {
  const {
      os,
      el,
      od: [a, b],
      bez,
    } = WE_KUB[k],
    X = os === "x",
    [cu, cv, ru, rv] = X ? el : [el[1], el[0], el[3], el[2]],
    P = (u, v) => (X ? [u, v] : [v, u]), // u – wzdłuż tułowia, v – w poprzek
    pol = (u) => rv * Math.sqrt(Math.max(0, 1 - ((u - cu) / ru) ** 2)),
    big = Math.max(ru, rv) > 14,
    bu = Math.min(rv * 0.16, big ? 3 : 1.5),
    rz = Math.min(big && b - a > 8 ? 3.2 : 1.7, (b - a) * 0.22),
    // linia w poprzek tułowia, wygięta zgodnie z jego krągłością
    pop = (u, m) => {
      const h = pol(u) + m;
      ctx.moveTo(...P(u, cv - h));
      ctx.quadraticCurveTo(...P(u + 2 * bu, cv), ...P(u, cv + h));
    };
  ctx.save();
  if (bez)
    for (const [x, y, r] of bez) {
      ctx.beginPath();
      ctx.rect(-60, -60, 120, 120);
      ctx.arc(x, y, r, 0, 6.283);
      ctx.clip("evenodd");
    }
  // dzianina w paski
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i <= 12; i++) {
    const u = a + ((b - a) * i) / 12;
    ctx.lineTo(...P(u, cv - pol(u)));
  }
  ctx.quadraticCurveTo(...P(b + 2 * bu, cv), ...P(b, cv + pol(b)));
  for (let i = 12; i >= 0; i--) {
    const u = a + ((b - a) * i) / 12;
    ctx.lineTo(...P(u, cv + pol(u)));
  }
  ctx.quadraticCurveTo(...P(a + 2 * bu, cv), ...P(a, cv - pol(a)));
  ctx.closePath();
  ctx.clip();
  const st = big && b - a > 8 ? 3.6 : Math.min(2.1, (b - a) / 3.4);
  let r = 0;
  for (let u = a - st; u < b + st; u += st, r++) {
    const [D, C] = WE_KUB_PAS[(r >> 1) % 4];
    ctx.strokeStyle = D;
    ctx.lineWidth = st + 0.5;
    ctx.beginPath();
    pop(u + st / 2, 2);
    ctx.stroke();
    // oczka: rząd skośnych kropek w parach
    ctx.fillStyle = C;
    const n = Math.round((2 * rv) / st);
    for (let i = 0; i < n; i++) {
      const w = ((i + 0.5) / n) * 2 - 1,
        v = cv + w * rv,
        uu = u + st / 2 + bu * (1 - w * w);
      for (const m of [-1, 1]) {
        const [x, y] = P(uu, v + m * st * 0.25);
        ell(x, y, X ? st * 0.56 : st * 0.25, X ? st * 0.25 : st * 0.56, X ? m * 0.45 : -m * 0.45);
      }
    }
  }
  // cień od spodu
  ctx.fillStyle = "rgba(150,80,90,.13)";
  const [ex, ey] = P(cu, cv);
  ctx.beginPath();
  ctx.rect(ex - 60, ey - 60, 120, 120);
  ctx.ellipse(ex - rv * 0.08, ey - rv * 0.22, X ? ru * 1.1 : rv * 1.02, X ? rv * 1.02 : ru * 1.1, 0, 0, 6.283);
  ctx.fill("evenodd");
  ctx.restore();
  // ściągacze: przy szyi i na dole
  ctx.lineCap = "round";
  for (const u of [a, b]) {
    ctx.strokeStyle = "#C9786A";
    ctx.lineWidth = rz + 0.9;
    ctx.beginPath();
    pop(u, 0.2);
    ctx.stroke();
    ctx.strokeStyle = "#FFE3CF";
    ctx.lineWidth = rz;
    ctx.beginPath();
    pop(u, 0.1);
    ctx.stroke();
    ctx.lineCap = "butt";
    ctx.strokeStyle = "#E59A80";
    ctx.setLineDash([rz * 0.26, rz * 0.5]);
    ctx.beginPath();
    pop(u, 0);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineCap = "round";
  }
  ctx.restore();
}
function weKubraczek(e) {
  const t = tdRodz(e.t), // mroczne stwory noszą kubraczek swojej zwykłej wersji
    o = WE_KUB[t];
  if (!o) return;
  const s = tdEnK(e.t) * (e.sm || 1),
    [cx, cy, rx, ry] = o.el,
    m = 3;
  dmSprite("kub" + t, s, [cx - rx - m, cy - ry - m, cx + rx + m, cy + ry + m], () => weKubRys(t));
  // połowa włóczki zużyta: z dołu zwisa spruta nitka
  if (e.kubS < 0.5 * e.kubM) {
    const X = o.os === "x",
      x = X ? o.od[0] : cx - rx * 0.5,
      y = X ? cy + ry * 0.7 : o.od[1],
      w = CALM ? 0 : Math.sin(6 * T + e.ph),
      l = TD_EN[e.t].boss ? 1.8 : 1;
    ozLinia("#F5AE8E", 1.1 * l, () => {
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(x - 4 * l, y + 1 * l, x - 1 * l, y + 5 * l, x - (6 + w) * l, y + 5.5 * l);
    });
  }
}
