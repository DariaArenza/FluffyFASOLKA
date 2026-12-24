// 30c_welna_droga.js — Little Bean Defense, mapa 3 „Wełniana Dolina”: ziemia ze strumykiem i źródełkiem oraz nowe odcinki drogi (senne kafelki, dywanik z włóczki).
// Podłączone przez TP_WLASNE.hala (28q): ziemia, droga, źródełko (w miejscu „kaskada”), woda (ruch wody – 30d).
TP_ST.hala = TP_ST.lawenda; // barwy ziemi, roślin i kręgów: lawenda z 28q
const weLaka = (L, k, c) => {
  ctx.fillStyle = c;
  for (const [x, y, q] of L) {
    circ(x, y, q * k);
    const n = Math.max(12, Math.round(q / 3.2));
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283;
      circ(x + Math.cos(a) * q * k * 0.95, y + Math.sin(a) * q * k * 0.95, q * 0.09 + 2.6);
    }
  }
};
// strumyk: warstwy [szerokość, barwa, przesunięcie w dół] – brzeg, ciemna krawędź wody, woda, jasny nurt
const WE_STRUMYK = [
  [31, "#907DCF", 1],
  [25, "#3C95CC", 0],
  [21, "#69C6EA", 1.5],
  [9, "#A2E1F5", 2.5],
];
function weStrumyk(w, c, o) {
  ctx.strokeStyle = c;
  ctx.lineWidth = w;
  ctx.lineCap = "butt";
  ctx.beginPath();
  ctx.moveTo(146, 266 + o);
  ctx.bezierCurveTo(100, 262 + o, 96, 300 + o, 56, 298 + o);
  ctx.bezierCurveTo(20, 296 + o, 10, 316 + o, -90, 312 + o);
  ctx.stroke();
}
// ziemia: blade zawijasy, ciemniejsze łączki pod scenami i strumyk (po tpGround, 28r)
function weZiemia() {
  ctx.save();
  tpRim(0, 0);
  ctx.clip();
  // wielkie, blade zawijasy na lawendzie
  ctx.lineCap = "round";
  for (const [x, y, r, d] of [
    [395, 372, 20, 1],
    [520, 40, 22, 1],
  ]) {
    ctx.strokeStyle = "rgba(236,228,255,.5)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const u = i / 40,
        a = d * u * 7.6,
        q = r * (0.12 + 0.88 * u);
      ctx.lineTo(x + Math.cos(a) * q * 1.25, y + Math.sin(a) * q * 0.8);
    }
    ctx.stroke();
  }
  for (const L of TP.laki) weLaka(L, 1, "#B3A2E4");
  ctx.strokeStyle = TS.rim; // łączki przy brzegu zakryły jasną krawędź
  ctx.lineWidth = 5;
  tpRim(0, 0);
  ctx.stroke();
  ctx.lineCap = "butt";
  // strumyk ze źródełka do brzegu
  for (const q of WE_STRUMYK) weStrumyk(...q);
  for (const [x, y, w, h] of [
    [64, 315, 7, 4.6],
    [40, 283, 7, 4.6],
    [22, 316, 5, 3.4],
    [52, 281, 4, 3],
  ])
    dmPebble(x, y, w, h);
  ctx.restore();
}
// Źródełko przy drodze: okrągłe oczko, z którego wypływa strumyk (dawniej była tu kaskada; usunięta 24.12.2026, bo wodospad mają już mapy 1 i 2).
// Oczko i początek strumyka rysowane razem, barwa po barwie – dzięki temu brzeg jednego nie przecina wody drugiego.
const WE_ZRODLO = [132, 262];
function weZrodlo() {
  const [px, py] = WE_ZRODLO;
  [
    [31, 21.5, 1],
    [25, 16, 0],
    [23, 13.6, 1.6],
  ].forEach(([rx, ry, o], i) => {
    ctx.fillStyle = WE_STRUMYK[i][1];
    ell(px, py + o, rx, ry);
    ctx.save();
    ctx.beginPath();
    ctx.rect(70, 200, 100, 150); // tylko okolica połączenia; dalszy strumyk jest w weZiemia
    ctx.clip();
    weStrumyk(...WE_STRUMYK[i]);
    ctx.restore();
  });
  // jasny nurt: zaczyna się zaokrągloną plamą w oczku i wpływa w strumyk
  ctx.save();
  ctx.beginPath();
  ctx.rect(70, 200, 66, 150);
  ctx.clip();
  weStrumyk(...WE_STRUMYK[3]);
  ctx.restore();
  ctx.fillStyle = WE_STRUMYK[3][1];
  ell(px + 4, py + 6.1, 11, 4.6);
  // kamyki na brzegu, z jednej strony większe
  for (const [a, b, q] of [
    [-20, -16, 5],
    [-7, -19, 4.2],
    [27, -7, 5.4],
    [30, 4, 4],
    [20, 16, 6],
    [-28, 18, 6],
    [-42, 4, 5],
  ])
    dmPebble(px + a, py + b, q, q * 0.78);
  // liście wodne, jeden z kwiatkiem
  for (const [x, y, q, k] of [
    [px + 10, py - 5, 6, 1],
    [px - 6, py - 6, 4.2, 0],
  ]) {
    ctx.fillStyle = "#6A5CB8";
    ell(x, y + 1, q, q * 0.62);
    ctx.fillStyle = "#9A8ADB";
    ell(x, y, q * 0.9, q * 0.55);
    if (k) weKwiat(x + 1, y - 2, 3.2);
  }
}
const WE_SEN = { fuga: "#5A5BB0", d: "#6C6DC2", c: ["#8F92DE", "#9DA1E8", "#8388D4", "#979AE3"] };
const weGwiazdka = (x, y, r, c) => {
  ctx.fillStyle = c;
  ctx.beginPath();
  for (let k = 0; k < 10; k++) {
    const a = k * 0.6283 - 1.571,
      q = k % 2 ? r * 0.48 : r;
    ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q);
  }
  ctx.closePath();
  ctx.fill();
};
const weKsiezyc = (x, y, r) => {
  for (const [c, o] of [
    ["#4F50A2", 1.4],
    ["#FFF0C4", 0],
  ]) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x, y + o, r, 0.75, 5.0);
    ctx.quadraticCurveTo(x - r * 0.62, y + o - r * 0.05, x + r * Math.cos(0.75), y + o + r * Math.sin(0.75));
    ctx.fill();
  }
  ctx.fillStyle = "#FFFBEB";
  ell(x - r * 0.62, y - r * 0.1, r * 0.13, r * 0.4, 0.15);
};
// nowe odcinki drogi (po tpDzieje, 28t); sam wygląd; działanie – 25 (tdSen, tdKubGive), „z z z” i kubraczek – 30g
function weDroga(S) {
  const { sen, dywan } = TP;
  // 1. senne kafelki: granatowe płytki z księżycami i gwiazdkami
  for (const run of skyRuns(S, (q) => !q.k && q.x > sen[0] && q.x < sen[1] && q.y < sen[2])) {
    tpKostka(run, WE_SEN);
    tpProg(run[0], WE_SEN);
    tpProg(run[run.length - 1], WE_SEN);
    const n = run.length - 1,
      at = (u, o) => {
        const q = run[Math.round(n * u)];
        return [q.x - Math.sin(q.ang) * o, q.y + Math.cos(q.ang) * o];
      };
    for (const [u, o, r] of [
      [0.17, 2, 8],
      [0.5, -1, 10],
      [0.83, 2, 8],
    ])
      weKsiezyc(...at(u, o), r);
    for (const [u, o, r] of [
      [0.09, -11, 3],
      [0.3, -10, 3.8],
      [0.33, 10, 3],
      [0.4, 12, 2.2],
      [0.63, 11, 3.4],
      [0.68, -9, 3.4],
      [0.75, -13, 2.2],
      [0.92, -10, 3],
    ]) {
      const [x, y] = at(u, o);
      weGwiazdka(x, y + 1, r, "#4F50A2");
      weGwiazdka(x, y, r, "#FFE9A8");
    }
  }
  // 2. dywanik z włóczki: oczka na drutach w paski, frędzle na końcach
  for (const run of skyRuns(S, (q) => !q.k && Math.abs(q.y - dywan[2]) < 3 && q.x > dywan[0] && q.x < dywan[1])) {
    const n = run.length - 1,
      a = run[0].x,
      b = run[n].x,
      y = dywan[2],
      h = TP.w / 2;
    ctx.fillStyle = "#A98AB4";
    rr(a - 1, y - h + 2, b - a + 2, 2 * h + 3, 5);
    ctx.fill();
    for (const [X, m] of [
      [a, -1],
      [b, 1],
    ])
      for (let j = 0; j < 8; j++) {
        const Y = y - h + 3 + j * 5.1;
        ozLinia("#C98A80", 3.4, () => {
          ctx.moveTo(X, Y + 1);
          ctx.quadraticCurveTo(X + m * 5, Y + 2.4, X + m * 9, Y + (j % 2 ? 0.4 : 2));
        });
        ozLinia(j % 2 ? "#FFF6E8" : "#F8BC9C", 2.4, () => {
          ctx.moveTo(X, Y);
          ctx.quadraticCurveTo(X + m * 5, Y + 1.4, X + m * 9, Y + (j % 2 ? -0.6 : 1));
        });
      }
    const PAS = [
      ["#D9BFA8", "#FFF6E8"],
      ["#D9BFA8", "#FFF6E8"],
      ["#CE7F6E", "#F5AE8E"],
      ["#CE7F6E", "#F5AE8E"],
      ["#CE7F6E", "#F5AE8E"],
      ["#D9BFA8", "#FFF6E8"],
      ["#6F9FD6", "#A9D2F6"],
      ["#6F9FD6", "#A9D2F6"],
      ["#D9BFA8", "#FFF6E8"],
    ];
    ctx.save();
    rr(a, y - h, b - a, 2 * h, 5);
    ctx.clip();
    ctx.fillStyle = "#E8D3BE";
    ctx.fillRect(a, y - h, b - a, 2 * h);
    let r = 0;
    for (let x = a - 2; x < b + 5; x += 5.6, r++) {
      const [D, C] = PAS[r % 9];
      ctx.fillStyle = D;
      ctx.fillRect(x - 0.2, y - h, 5.8, 2 * h);
      for (let j = 0; j < 6; j++) {
        const Y = y - h + 3.5 + j * 7;
        for (const m of [-1, 1]) {
          ctx.save();
          ctx.translate(x + 3, Y + m * 1.75);
          ctx.rotate(m * 0.52);
          ctx.fillStyle = C;
          ell(0, 0, 3.5, 1.55);
          ctx.fillStyle = "rgba(255,255,255,.4)";
          ell(-0.4, -0.5, 2, 0.5);
          ctx.restore();
        }
      }
    }
    ctx.restore();
    ctx.strokeStyle = "#E59A80";
    ctx.lineWidth = 2.6;
    rr(a + 0.6, y - h + 0.6, b - a - 1.2, 2 * h - 1.2, 5);
    ctx.stroke();
    ctx.strokeStyle = "#FFE3CF";
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 2.6]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}
