// 28k_niebo_stwory.js — Little Bean Defense: rysunki stworów nieba (SKY_EN, wołane z tdEnemy w 26b po przesunięciu ctx do środka stwora;
// wszystkie patrzą w prawo) i znaki ich stanu: podmuch, spowolnienie, mgła, obłok myszki, grzmot. Dane stworów – TD_EN w 24.
// Styl jak wieże: płaskie plamy, bez konturu, cień od spodu i jasny odblask u góry.
const SKY_EN_INK = "#3A2F5E";
// wielokąt z listy [x, y, x, y…]
function skyEnPoly(c, p) {
  ctx.fillStyle = c;
  ctx.beginPath();
  for (let i = 0; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]);
  ctx.closePath();
  ctx.fill();
}
// oczko z błyskiem
function skyEnEye(x, y, r) {
  ctx.fillStyle = SKY_EN_INK;
  circ(x, y, r);
  ctx.fillStyle = "#fff";
  circ(x + 0.3 * r, y - 0.35 * r, 0.38 * r);
}
// mały obłoczek: szerokość 2r, c – kolor, s – cień od spodu
function skyEnPuff(x, y, r, c, s) {
  for (const [col, dy] of [
    [s, 0.18 * r],
    [c, 0],
  ]) {
    ctx.fillStyle = col;
    ctx.beginPath();
    for (const [a, b, q] of [
      [-0.55, 0.12, 0.42],
      [0, -0.12, 0.58],
      [0.58, 0.14, 0.4],
    ]) {
      ctx.moveTo(x + a * r + q * r, y + b * r + dy);
      ctx.arc(x + a * r, y + b * r + dy, q * r, 0, 6.283);
    }
    ctx.fill();
  }
}
// Odcienie Latawca (e.od): [ciało, ciało jaśniejsze, pola płótna, jasne pole, ciemne pole, tylne skrzydło]
const LAT_OD = [
  ["#F2A93B", "#FFCB4F", "#FF7F8A", "#FFB3A6", "#E8637A", "#D9566B"],
  ["#EE9A3C", "#FFBE58", "#F56E9A", "#FFABC4", "#DB5586", "#C44877"],
  ["#EDB53C", "#FFDB66", "#FF9166", "#FFC39A", "#EE7450", "#D96244"],
];
const SKY_EN = {
  // Latawiec: żółty ptaszek, skrzydła z koralowego płótna latawca, ogonek z kokardkami
  lat(e, wob) {
    const O = LAT_OD[e.od || 0],
      fl = Math.sin(11 * T + e.ph),
      ty = (d) => 1 + 2.2 * Math.sin(5 * T + e.ph - d * 0.35);
    ctx.strokeStyle = "#F7E3B5";
    ctx.lineWidth = 1.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-6, 1);
    for (let d = 1; d <= 12; d++) ctx.lineTo(-6 - d, ty(d));
    ctx.stroke();
    ["#4FC3C9", "#FF7F8A", "#A98BEA"].forEach((c, i) => {
      const d = 4 + 4 * i,
        x = -6 - d,
        y = ty(d);
      skyEnPoly(c, [x, y, x - 1.8, y - 2.6, x + 1.8, y - 2.6]);
      skyEnPoly(c, [x, y, x - 1.8, y + 2.6, x + 1.8, y + 2.6]);
    });
    // skrzydło z tyłu
    skyEnPoly(O[5], [3, -2, 2, -11 - 2 * fl, -4, -8 - 1.5 * fl, -3, -1]);
    // ciało i głowa
    ctx.fillStyle = O[0];
    ell(-0.5, 1, 7.4, 5);
    ctx.fillStyle = O[1];
    ell(0, 0, 7.4, 4.9);
    circ(5, -2.6, 4.4);
    ctx.fillStyle = "#FFEDB8";
    ell(1.6, 2.2, 4.6, 2.3);
    skyEnPoly(O[0], [3.4, -6.4, 2.4, -9.6, 5.4, -6.8]);
    // skrzydło-latawiec z przodu: romb z czterech pól
    const wy = -10 - 3 * fl,
      a = [2, 0],
      b = [-1, wy],
      c = [-10, wy * 0.55],
      d = [-6, 2],
      m = [-4, wy * 0.35];
    skyEnPoly(O[2], [...a, ...b, ...m]);
    skyEnPoly(O[3], [...b, ...c, ...m]);
    skyEnPoly(O[2], [...c, ...d, ...m]);
    skyEnPoly(O[4], [...d, ...a, ...m]);
    skyEnPoly("#F2873B", [8.8, -3.6, 12.4, -2, 8.8, -0.8]);
    ctx.fillStyle = "#FF9E8F";
    ell(5.4, -0.6, 1.4, 0.9);
    skyEnEye(6.4, -3.2, 1.3);
  },
  // Chmurak: puchata owieczka z chmurki, liliowa buzia, drepcze i podskakuje
  chm(e, wob) {
    const st = Math.sin(8 * T + e.ph),
      up = -Math.abs(st) * 1.2;
    ctx.fillStyle = "#7E6BB5";
    for (const [x, s] of [
      [-6, 1],
      [-2, -1],
      [3, 1],
      [7, -1],
    ]) {
      rr(x - 1.3, 4 - Math.max(0, s * st) * 1.6, 2.6, 5.2, 1.3);
      ctx.fill();
    }
    ctx.translate(0, up);
    const puffs = [
      [-8.5, 0, 5],
      [-5, -5, 5.4],
      [1, -7, 6],
      [6.5, -4, 5],
      [-4, 3, 5],
      [3, 3.4, 5],
      [0, -1, 7],
    ];
    ctx.fillStyle = "#B7A8E3";
    for (const [x, y, r] of puffs) circ(x, y + 1.4, r);
    ctx.fillStyle = "#E3DAFA";
    for (const [x, y, r] of puffs) circ(x, y - 0.4, r - 0.5);
    ctx.fillStyle = "#FFFFFF";
    for (const [x, y, r] of [
      [-5.6, -6.2, 3.8],
      [0.6, -8.2, 4.4],
      [-8.6, -1.6, 3],
      [-1, -3.6, 4.6],
    ])
      circ(x, y, r);
    // buzia
    ctx.fillStyle = "#8F7BC9";
    ell(4.6, -3.4, 2.8, 1.5, -0.5);
    ell(13.4, -3, 2.6, 1.4, 0.5);
    ctx.fillStyle = "#A794DB";
    ell(9, 0, 5, 4.8);
    ctx.fillStyle = "#C3B4EC";
    ell(9.8, 1.9, 3.2, 2.2);
    ctx.fillStyle = "#FFFFFF";
    circ(7.4, -4.4, 2.2);
    circ(10, -4.8, 2);
    skyEnEye(7.4, -0.5, 1.15);
    skyEnEye(11.4, -0.5, 1.15);
    ctx.fillStyle = "#F59BB8";
    ell(6.2, 1.6, 1.2, 0.8);
    ell(12.6, 1.6, 1.1, 0.8);
  },
  // Kryształowy ptak: błękitny korpus, skrzydła i ogon z fasetowanych kryształów, smuga światła
  kpt(e, wob) {
    const fl = Math.sin(8 * T + e.ph);
    ctx.fillStyle = "rgba(190,240,255,.30)";
    ell(-14, 1, 9, 2.4);
    ctx.fillStyle = "rgba(235,252,255,.45)";
    ell(-11, 1, 6, 1.2);
    // ogon: trzy kryształki
    skyEnPoly("#2F8FD6", [-5, 0, -13, -4, -15, -1.5, -6, 3]);
    skyEnPoly("#7FD6F7", [-5, 1, -15, 0, -13, 3.4, -5, 4]);
    // tylne skrzydło
    skyEnPoly("#2F7FC8", [3, -2, 5, -13 - 3 * fl, -1, -9 - 2 * fl, -3, -1]);
    ctx.fillStyle = "#3A9BE0";
    ell(-0.4, 1.4, 7.8, 5);
    ctx.fillStyle = "#5CBDF2";
    ell(0, 0.4, 7.8, 4.8);
    circ(6, -3, 4.3);
    ctx.fillStyle = "#CFF3FF";
    ell(2.4, 2.8, 4.8, 2.1);
    // czubek z kryształków
    skyEnPoly("#A9ECFF", [3, -6, 1.4, -11, 5.4, -7]);
    skyEnPoly("#E4FAFF", [4.6, -6.8, 5.2, -11.6, 7.4, -6.6]);
    // przednie skrzydło: trzy pióra-kryształy z jasną i ciemną ścianką
    const w = -11 - 4 * fl;
    skyEnPoly("#8FDDF9", [3, 0, 0, w, -4, w * 0.72, -2, 1]);
    skyEnPoly("#E9FBFF", [3, 0, 0, w, -1, 0.5]);
    skyEnPoly("#5DB9EE", [0, 1, -5, w * 0.78, -9, w * 0.42, -4, 2.4]);
    skyEnPoly("#C3F0FF", [0, 1, -5, w * 0.78, -4, 1.6]);
    skyEnPoly("#3E9FE2", [-2, 2, -10, w * 0.4, -12, w * 0.05, -4, 3.4]);
    skyEnPoly("#9BE0FA", [-2, 2, -10, w * 0.4, -6, 2]);
    skyEnPoly("#FFC65C", [9.6, -4, 13.4, -2.4, 9.6, -1.2]);
    skyEnEye(7.4, -3.6, 1.3);
  },
  // Porywacz: miętowy duszek z szerokimi skrzydełkami, zamiast nóg wirujący lejek wiatru
  por(e, wob) {
    const t = CALM ? 0 : T,
      fl = Math.sin(9 * T + e.ph);
    // lejek zwęża się ku dołowi
    [
      [10.6, 1.4, "#6CC9AE"],
      [8.2, 2.7, "#C4F5E4"],
      [5.6, 4.1, "#6CC9AE"],
      [3, 5.4, "#8FE0C6"],
    ].forEach(([y, w, c], i) => {
      ctx.fillStyle = c;
      ell(1.2 * Math.sin(9 * t + e.ph + i * 1.3), y, w, 1.7);
    });
    for (const s of [-1, 1]) {
      ctx.save();
      ctx.translate(s * 5, -4);
      ctx.scale(s, 1);
      ctx.rotate(-0.35 - 0.3 * fl);
      ctx.fillStyle = "#3FA98F";
      ell(6, 0.8, 6.6, 3.4);
      ctx.fillStyle = "#C4F5E4";
      ell(6, -0.2, 6.4, 3);
      ctx.fillStyle = "#8FE0C6";
      ell(4.4, 0.4, 4, 1.6);
      ctx.restore();
    }
    ctx.fillStyle = "#3FA98F";
    circ(0, -3.4, 6.6);
    ctx.fillStyle = "#5FCDB0";
    circ(0, -4.2, 6.5);
    ctx.fillStyle = "#D8FAEE";
    ell(0.6, -1.4, 4.2, 2.8);
    // loczek z wiatru na głowie
    ctx.strokeStyle = "#3FA98F";
    ctx.lineWidth = 1.7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-1, -10);
    ctx.quadraticCurveTo(0, -15, 4, -13.6);
    ctx.quadraticCurveTo(5.4, -11.8, 3.2, -11.6);
    ctx.stroke();
    skyEnEye(-1.8, -4.6, 1.3);
    skyEnEye(3.6, -4.6, 1.3);
    ctx.strokeStyle = SKY_EN_INK;
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(0.9, -2.8, 1.4, 0.2, 2.9);
    ctx.stroke();
  },
  // Duch chmur: fioletowy kłąb-meduza ze świecącymi oczami, spod niego kapie deszcz
  duch(e, wob) {
    const t = CALM ? 0 : T;
    // deszcz: strużki i spadające krople
    for (let i = -2; i <= 2; i++) {
      const p = (0.8 * t + 0.37 * (i + 2) + e.ph) % 1;
      ctx.fillStyle = i % 2 ? "#A982EA" : "#8A63D6";
      rr(4.2 * i - 1.4, 2, 2.8, 7 + 1.4 * Math.sin(3 * t + i + e.ph) - Math.abs(i), 1.4);
      ctx.fill();
      ctx.fillStyle = `rgba(150,215,255,${0.95 - 0.8 * p})`;
      ell(4.2 * i, 10 + 6 * p, 1, 1.7);
    }
    const dome = [
      [-9, 0, 5],
      [9, 0, 5],
      [-5.5, -6, 6.4],
      [5, -6.4, 6.6],
      [0, -9, 6.6],
      [0, -2, 8],
    ];
    ctx.fillStyle = "#8A63D6";
    for (const [x, y, r] of dome) circ(x, y + 1.6, r);
    ctx.fillStyle = "#B48EF2";
    for (const [x, y, r] of dome) circ(x, y, r - 0.4);
    ctx.fillStyle = "#D9C0FF";
    circ(-5.5, -8, 3.8);
    circ(0, -11.4, 3.8);
    ctx.fillStyle = "#F0E4FF";
    ell(-4, -10.6, 2.4, 1.5, -0.5);
    // świecące oczy
    for (const x of [-3, 5]) {
      ctx.fillStyle = "rgba(255,240,160,.4)";
      circ(x, -2.6, 3.6);
      ctx.fillStyle = "#FFF3B0";
      ell(x, -2.6, 2, 2.4);
      ctx.fillStyle = SKY_EN_INK;
      ell(x + 0.5, -2.4, 0.9, 1.4);
    }
    ctx.fillStyle = "#F08CC0";
    ell(-5.6, 0.8, 1.6, 0.9);
    ell(7.8, 0.8, 1.6, 0.9);
    ctx.fillStyle = "#6B47B8";
    ell(1, 1.2, 1.3, 1);
  },
  // Boss Burzowy wieloryb: granatowy, jasny brzuch w prążki, na grzbiecie burzowa chmura z piorunami (świeci przed grzmotem)
  boss(e, wob) {
    const sw = Math.sin(2.4 * T + (e.ph || 0)),
      ready = e.stunCd !== undefined && e.stunCd < 1 ? 1 - Math.max(0, e.stunCd) : 0;
    // poświata chmury przed grzmotem (za ciałem)
    if (ready) {
      ctx.fillStyle = `rgba(255,232,120,${0.45 * ready})`;
      circ(0, -19, 20 + (CALM ? 0 : 2 * Math.sin(20 * T)));
    }
    // ogon
    ctx.save();
    ctx.translate(-22, 0);
    ctx.rotate(0.14 * sw);
    ctx.fillStyle = "#2F3A86";
    ctx.beginPath();
    ctx.moveTo(6, -7);
    ctx.quadraticCurveTo(-6, -5, -11, -9);
    ctx.quadraticCurveTo(-20, -17, -23, -11);
    ctx.quadraticCurveTo(-20, -5, -13, -4);
    ctx.quadraticCurveTo(-19, 1, -17, 5);
    ctx.quadraticCurveTo(-10, 5, -7, 0);
    ctx.quadraticCurveTo(-2, 6, 8, 9);
    ctx.fill();
    ctx.restore();
    // tylna płetwa
    ctx.fillStyle = "#26306F";
    ell(8, 13, 4, 8, -0.5);
    // ciało
    const body = () => {
      ctx.beginPath();
      ctx.moveTo(-26, 0);
      ctx.bezierCurveTo(-18, -14, -4, -18, 10, -17);
      ctx.bezierCurveTo(26, -16, 33, -6, 31, 3);
      ctx.bezierCurveTo(29, 13, 14, 17, 2, 16);
      ctx.bezierCurveTo(-10, 15, -20, 9, -26, 0);
    };
    ctx.fillStyle = "#4453AE";
    body();
    ctx.fill();
    ctx.save();
    body();
    ctx.clip();
    ctx.fillStyle = "#5B6CCB";
    ell(8, -13, 24, 7, 0.02);
    ctx.fillStyle = "#C9D4FA";
    ell(16, 14, 24, 9.5, -0.16);
    ctx.strokeStyle = "#9DADE8";
    ctx.lineWidth = 1.3;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(30 - 2 * i, 6.5 + 2.8 * i);
      ctx.quadraticCurveTo(14, 10 + 2.8 * i, 0, 9.5 + 3 * i);
      ctx.stroke();
    }
    ctx.restore();
    // jasne plamki
    ctx.fillStyle = "#8797E6";
    circ(-10, -3, 1.6);
    circ(-14, 1, 1.2);
    circ(-6, 1, 1.1);
    // płetwa z przodu
    ctx.save();
    ctx.translate(4, 9);
    ctx.rotate(0.5 + 0.18 * sw);
    ctx.fillStyle = "#26306F";
    ell(-4, 5, 4.6, 9.4, 0.5);
    ctx.fillStyle = "#3A479C";
    ell(-3.6, 4, 4, 8.4, 0.5);
    ctx.restore();
    // oko, policzek, uśmiech
    ctx.fillStyle = "#DCE4FF";
    circ(20, -2.4, 3.9);
    skyEnEye(20.8, -2.2, 2.6);
    ctx.fillStyle = "#26306F";
    rr(15.4, -8, 8.6, 2.4, 1.2);
    ctx.fill();
    ctx.fillStyle = "#F08CB4";
    ell(15.6, 3, 2.6, 1.5);
    // burzowa chmura na grzbiecie
    const cl = [
      [-12, -16, 6.5],
      [-5, -21, 8],
      [4, -22, 8.5],
      [12, -17.5, 6],
      [0, -15.5, 8],
    ];
    ctx.fillStyle = "#3B3168";
    for (const [x, y, r] of cl) circ(x, y + 1.6, r);
    ctx.fillStyle = "#6A5BA8";
    for (const [x, y, r] of cl) circ(x, y, r - 0.5);
    ctx.fillStyle = "#9485D0";
    circ(-6, -24, 4.4);
    circ(3, -25.4, 4.8);
    // pioruny
    for (const [x, y, s] of [
      [-6, -18, 1],
      [6, -17, 0.8],
    ])
      skyEnPoly(ready ? "#FFF6C0" : "#FFD54F", [
        x + 1 * s,
        y - 4 * s,
        x - 3 * s,
        y + 3 * s,
        x - 0.4 * s,
        y + 2.4 * s,
        x - 2 * s,
        y + 9 * s,
        x + 4 * s,
        y + 0.4 * s,
        x + 1.2 * s,
        y + 0.8 * s,
        x + 3.4 * s,
        y - 4 * s,
      ]);
  },
};
// ---------- znaki stanu ----------
// podmuch Porywacza: białe smużki za przyspieszonym stworem
function skyEnGust(e, x, y, r) {
  const a = Math.min(1, e.gust / 0.4),
    dx = e.dir < 0 ? 1 : -1;
  ctx.strokeStyle = `rgba(255,255,255,${0.85 * a})`;
  ctx.lineWidth = 1.6;
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let i = -1; i <= 1; i++) {
    const s = CALM ? 0 : 3 * Math.sin(12 * T + 2 * i),
      x0 = x + dx * (r + 2),
      yy = y + 0.5 * r * i;
    ctx.moveTo(x0, yy);
    ctx.lineTo(x0 + dx * (8 - 2 * Math.abs(i) + s), yy);
  }
  ctx.stroke();
}
function skyEnGustRing(g, p) {
  // trzy zakręcone smugi rozchodzące się od Porywacza
  ctx.strokeStyle = `rgba(196,245,228,${0.9 * (1 - p)})`;
  ctx.lineWidth = 2.6;
  ctx.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    const a = 2.09 * i + (CALM ? 0 : 3 * p);
    ctx.beginPath();
    ctx.ellipse(g.x, g.y, g.r * (0.3 + 0.7 * p), g.r * (0.3 + 0.7 * p) * 0.8, 0, a, a + 1.3);
    ctx.stroke();
  }
}
// spowolnienie: dwie białe smużki wiatru zawinięte przed stworem
function skyEnSlow(x, y, r, ph) {
  const a = CALM ? 0 : 2.5 * T + ph;
  ctx.strokeStyle = "rgba(255,255,255,.8)";
  ctx.lineWidth = 1.4;
  ctx.lineCap = "round";
  for (let i = 0; i < 2; i++) {
    ctx.beginPath();
    ctx.ellipse(x, y + 0.3 * r, r + 3, 0.45 * r + 1, 0, a + 3.14 * i, a + 3.14 * i + 1.5);
    ctx.stroke();
  }
}
// osłona Ducha chmur: pierścień białych obłoczków, stwór prześwituje
function skyEnMist(e, x, y, r) {
  const t = CALM ? 0 : T,
    a = Math.min(1, e.mist / 0.4) * 0.8;
  ctx.fillStyle = `rgba(240,246,255,${0.35 * a})`;
  circ(x, y - 2, r + 5);
  for (let i = 0; i < 9; i++) {
    const g = 0.7 * i + 0.8 * t;
    ctx.fillStyle = `rgba(255,255,255,${a})`;
    circ(x + (r + 4) * Math.cos(g), y - 2 + (r + 3) * Math.sin(g), 3.4 + (i % 3) * 0.8);
  }
}
// moc myszki „Obłok” (34d): stwór siedzi w puchatym obłoczku
function skyEnFreeze(e, x, y, r) {
  ctx.save();
  ctx.globalAlpha *= 0.92 * Math.min(1, e.freeze / 0.4);
  skyEnPuff(x, y + 0.75 * r, r + 5, "#FFFFFF", "#C6D8F8");
  ctx.fillStyle = "#FFF3B0";
  tdStar(x - r, y - 0.7 * r, 2.2);
  tdStar(x + r, y - 0.9 * r, 1.8);
  ctx.restore();
}
// grzmot Burzowego wieloryba: żółty krąg i zygzaki do brzegu zasięgu
function skyEnThunder(g, p) {
  const a = 1 - p;
  ctx.fillStyle = `rgba(255,236,140,${0.16 * a})`;
  circ(g.x, g.y, g.r * p);
  ctx.strokeStyle = `rgba(255,222,90,${0.95 * a})`;
  ctx.lineWidth = 2.6;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const an = 1.047 * i + 0.4;
    for (let k = 0; k < 4; k++) {
      const d = g.r * p * (0.55 + 0.15 * k),
        b = an + (k % 2 ? 0.1 : -0.1);
      ctx[k ? "lineTo" : "moveTo"](g.x + d * Math.cos(b), g.y + d * Math.sin(b));
    }
  }
  ctx.stroke();
}
