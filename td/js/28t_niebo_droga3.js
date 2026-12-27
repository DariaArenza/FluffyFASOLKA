// 28t_niebo_droga3.js — Little Bean Defense, mapy w widoku 3/4: nawierzchnia drogi, która mówi, co się dzieje, i kaskada.
// Zasada: zwykła droga jest kremowa; gdzie coś się dzieje, zmienia się kostka, a początek i koniec zaznacza próg (tpProg).
//   błękitna z zawijasami = wiatr, lila placyk = zwrotnica (jak kręgi: „dotknij”), różowa mozaika = skrzyżowanie i złączenie dróg,
//   lila = brama, lodowa = baza, biała z kłębami = gęsta chmura, chłodny kamień = nad wodospadem i pod nim. Woła tpRoad w 28r.
const TP_KOST = {
  wiatr: { fuga: "#93A9D6", d: "#A9C1E6", c: ["#CFE2F8", "#DCEBFC", "#C3D8F4", "#D5E6FA"] },
  brama: { fuga: "#8E80C4", d: "#A698DA", c: ["#CFC4F4", "#DCD3FA", "#C2B5EE", "#D5CBF7"] },
  baza: { fuga: "#7FAFD0", d: "#97C6E0", c: ["#C4E9F6", "#D6F2FB", "#B5DFF0", "#CCEDF8"] },
  roz: { fuga: "#CB9CA8", d: "#DDB0B8", c: ["#F8DADC", "#FCE6E5", "#F3CCD2", "#F9E0E0"] },
  chmura: { fuga: "#B9B6E2", d: "#CFCDF0", c: ["#F4F3FE", "#FFFFFF", "#EAE9FA", "#F8F7FF"] },
  woda: { fuga: "#8E93BE", d: "#A3A8CF", c: ["#C9CCE8", "#D6D9F0", "#BCC0E0", "#CFD2EC"] },
};
// odcinek drogi w innej kostce
function tpKostka(run, K) {
  if (run.length < 2) return;
  skyStroke(run, TP.w, K.fuga, 0, "butt");
  tpStones(run, K);
}
// próg: rząd czterech kamieni w poprzek drogi
function tpProg(s, K) {
  dmIn(s.x, s.y, 1, s.ang, () => {
    ctx.fillStyle = K.fuga;
    ctx.fillRect(-4.2, -TP.w / 2, 8.4, TP.w);
    for (let i = 0; i < 4; i++) {
      const y = -TP.w / 2 + 1 + i * 10.2;
      ctx.fillStyle = K.d;
      rr(-3.1, y, 6.6, 9.4, 2);
      ctx.fill();
      ctx.fillStyle = K.c[(i * 2 + 1) % 4];
      rr(-3.1, y, 5.6, 8.6, 2);
      ctx.fill();
    }
  });
}
// okrągły placyk: dwa pierścienie klinów; kwiat – mozaika dmuchawca w środku
function tpPlac(x, y, r, K, kwiat) {
  // niski podest: cień na drodze i gruby przedni brzeg w dwóch tonach
  ctx.fillStyle = "rgba(52,36,84,.24)";
  ell(x + 1.5, y + 11, r + 2.5, r * 0.94);
  for (const [c, dy] of [
    ["#7F6A98", 8],
    ["#A78FB6", 4.6],
  ]) {
    ctx.fillStyle = c;
    ell(x, y + dy, r, r * 0.94);
  }
  ctx.fillStyle = K.fuga;
  ell(x, y, r, r * 0.94);
  const ring = (r0, r1, n, ph) => {
    for (let i = 0; i < n; i++) {
      const a = ((i + ph) / n) * 6.2832,
        b = ((i + 1 + ph) / n) * 6.2832,
        g = 1.1 / r1,
        g0 = 1.1 / r0;
      for (const [c, dy, m] of [
        [K.d, 1, 0],
        [K.c[(i * 3) % 4], -0.2, 0.7],
      ]) {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.ellipse(x, y + dy, r1 - m, (r1 - m) * 0.94, 0, a + g, b - g);
        ctx.ellipse(x, y + dy, r0 + m, (r0 + m) * 0.94, 0, b - g0, a + g0, true);
        ctx.closePath();
        ctx.fill();
      }
    }
  };
  ring(r * 0.68, r - 1.6, 16, 0);
  if (!kwiat) return;
  ring(r * 0.4, r * 0.64, 10, 0.5);
  ctx.fillStyle = K.c[1];
  ell(x, y, r * 0.36, r * 0.34);
  // rozeta z nasion dmuchawca
  for (let i = 0; i < 8; i++) {
    const a = i * 0.7854,
      u = Math.cos(a),
      v = Math.sin(a) * 0.94;
    ozLinia(K.fuga, 1.2, () => {
      ctx.moveTo(x + u * 3, y + v * 3);
      ctx.lineTo(x + u * r * 0.25, y + v * r * 0.25);
    });
    ctx.fillStyle = K.fuga;
    circ(x + u * r * 0.28, y + v * r * 0.28, 1.3);
  }
  ctx.fillStyle = K.fuga;
  circ(x, y, 2);
}
// wyryte w płytach zawijasy wiatru
function tpZawijas(s, m) {
  dmIn(s.x, s.y, 0.72, 0, () => {
    for (const [c, dy, w] of [
      ["rgba(255,255,255,.9)", 1.2, 2],
      ["#8FAEDF", 0, 2],
    ])
      ozLinia(c, w, () => {
        ctx.moveTo(15, 5 * m + dy);
        ctx.bezierCurveTo(5, 9 * m + dy, -9, 8 * m + dy, -11, 0 + dy);
        ctx.bezierCurveTo(-12, -7 * m + dy, -3, -9 * m + dy, -1, -4 * m + dy);
        ctx.bezierCurveTo(0, -1 * m + dy, -5, 0 + dy, -6, -3 * m + dy);
        ctx.moveTo(15, -2 * m + dy);
        ctx.quadraticCurveTo(9, 2 * m + dy, 4, 1 * m + dy);
      });
  });
}
// wszystkie wyróżnione miejsca; S – próbki trasy (skyRoad)
function tpDzieje(S) {
  const near = (x, y) => S.reduce((p, s) => (Math.hypot(s.x - x, s.y - y) < Math.hypot(p.x - x, p.y - y) ? s : p)),
    [bx, by] = TD.L.base,
    [gx, gy] = TD.L.gate;
  for (const run of skyRuns(S, (s) => s.k === "+")) {
    tpKostka(run, TP_KOST.wiatr);
    tpProg(run[0], TP_KOST.wiatr);
    tpProg(run[run.length - 1], TP_KOST.wiatr);
    const n = run.length - 1;
    // na przemian w górnym i dolnym rzędzie płyt, środkiem płyną strzałki
    [0.14, 0.38, 0.62, 0.86].forEach((u, i) => {
      const s = run[Math.round(n * u)];
      tpZawijas({ x: s.x, y: s.y + (i % 2 ? 11.5 : -12.5) }, i % 2 ? -1 : 1);
    });
  }
  for (const [x, y, d, K] of [
    [gx, gy, 62, TP_KOST.brama],
    [bx, by, 58, TP_KOST.baza],
  ])
    for (const run of skyRuns(S, (s) => Math.abs(s.y - y) < 4 && Math.abs(s.x - x) < d)) {
      tpKostka(run, K);
      tpProg(
        run.reduce((p, s) => (Math.abs(s.x - x) > Math.abs(p.x - x) ? s : p)),
        K,
      );
    }
  // gęsta chmura: białe, puchate kamienie i kłęby po obu stronach drogi
  for (const run of skyRuns(S, (s) => s.k === "-")) {
    tpKostka(run, TP_KOST.chmura);
    tpProg(run[0], TP_KOST.chmura);
    tpProg(run[run.length - 1], TP_KOST.chmura);
    const n = run.length - 1;
    for (const sd of [-1, 1])
      for (const [c, dy, m] of [
        ["#C9C6EC", 2.5, 1],
        ["#FFFFFF", 0, 1],
        ["#F1EFFC", 2.2, 0.62],
      ]) {
        ctx.fillStyle = c;
        for (let i = 0; i <= 8; i++) {
          const s = run[Math.round((n * (i + 0.2)) / 8.4)];
          const o = sd * (TP.w / 2 + 2 + (i % 2 ? 2 : -1)),
            pion = Math.abs(Math.sin(s.ang)) > 0.7;
          circ(s.x + (pion ? o : 0), s.y + (pion ? 0 : o) + dy, [6, 9, 7, 10.5, 8, 11, 7.5, 9, 5.5][i] * m);
        }
      } // pion – droga w górę lub w dół: kłęby po lewej i prawej
  }
  // skrzyżowania w zawijasach: środek grupy próbek „br”
  for (const run of skyRuns(S, (s) => s.br)) {
    const q = run.length,
      x = run.reduce((a, s) => a + s.x, 0) / q,
      y = run.reduce((a, s) => a + s.y, 0) / q;
    tpPlac(x, y, 27, TP_KOST.roz, 1);
  }
  if (TP.zlacz) {
    const z = near(...TP.zlacz);
    tpPlac(z.x, z.y, 27, TP_KOST.roz, 1);
  }
  if (TD.L.fork) tpPlac(TD.L.fork.at[0], TD.L.fork.at[1], 34, TP_KOST.brama, 0);
}
// Trawa zachodząca miejscami na brzeg kamieni: rzadkie, miękkie języczki, parę źdźbeł i kwiatek; dolny brzeg częściej (rośnie z przodu)
function tpTrawa(S) {
  const special = (s) => s.k || s.br || tpPrzy(s, TD.L.fork && TD.L.fork.at, 46) || tpPrzy(s, TD.L.base, 66) || tpPrzy(s, TD.L.gate, 66) || tpPrzy(s, TP.zlacz, 40),
    done = [];
  S.forEach((s, i) => {
    if (i % 9 !== 4 || special(s)) return;
    const h = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1,
      sd = h < 0.5 ? -1 : 1,
      e = TP.w / 2 + 2.5,
      x = s.x - Math.sin(s.ang) * sd * e,
      y = s.y + Math.cos(s.ang) * sd * e,
      front = Math.cos(s.ang) * sd > 0.5;
    if (!front && (h * 10) % 1 < 0.35) return;
    if (
      done.some(([a, b]) => Math.hypot(a - x, b - y) < 58) ||
      tdPads().some((p) => Math.hypot(p.x - x, p.y - y) < 36) ||
      S.some((q) => q.br && Math.hypot(q.x - x, q.y - y) < 34) ||
      S.some((q) => Math.hypot(q.x - x, q.y - y) < TP.w / 2 - 1)
    )
      return;
    done.push([x, y]);
    const k = 0.75 + 0.45 * ((h * 100) % 1);
    dmIn(x, y + (front ? 3 : 0), k, front ? 0 : s.ang + (sd < 0 ? Math.PI : 0), () => {
      for (const [c, dy, q] of [
        [TS.bed[0], -0.6, 1],
        [TS.near[0], 0.9, 0.98],
      ]) {
        ctx.fillStyle = c;
        for (const [a, b, r] of [
          [-12, 2, 3.4],
          [-6, -0.5, 5],
          [1, -1.5, 5.6],
          [8, 0, 4.6],
          [13, 2.4, 3],
        ])
          circ(a, b + dy, r * q);
      }
      if (front)
        for (const [a, l, u] of [
          [-5, 7, -2],
          [-2, 9, 0],
          [1.5, 8, 2],
          [6, 6, 2.5],
        ]) {
          ctx.fillStyle = a === -2 ? TS.fol[2][1] : TS.bed[0];
          ctx.beginPath();
          ctx.moveTo(a - 1.5, -2);
          ctx.quadraticCurveTo(a - 0.6 + u * 0.3, -2 - l * 0.6, a + u, -3 - l);
          ctx.quadraticCurveTo(a + 1.4 + u * 0.4, -2 - l * 0.5, a + 1.5, -2);
          ctx.fill();
        }
      if ((h * 1000) % 1 < 0.3) dnBlossom(9, -3, 2.6, TS.fl, DM.core);
    });
  });
}
// ---------- kaskada ----------
// Woda schodzi trzema skalnymi stopniami; rozlewisko z liliami po zewnętrznej stronie łuku. u – miejsce stopnia wzdłuż biegu, h – wysokość ścianki
const TP_STOP = [
  [0.03, 13],
  [0.42, 12],
  [0.76, 11],
];
function tpKaskada(S) {
  for (const all of skyRuns(S, (s) => s.k === "b")) {
    const run = all.filter((s) => s.y > TP.kask[0] && s.y < TP.kask[1]),
      n = run.length - 1;
    if (n < 5) continue;
    const [, , px, py] = TP.kask,
      prx = 27,
      pry = 16,
      cx = (i) => run[Math.max(0, Math.min(n, Math.round(i)))],
      wid = (i, sd) => 23.5 + 2 * Math.sin(i * 0.42 + sd * 1.3), // przekrój zawsze poziomy – końce równo stykają się z drogą
      E = (i) => Math.min(1, i / 4, (n - i) / 4), // brzeg zwęża się przy progach
      water = (c, e, dy) => {
        ctx.fillStyle = c;
        ctx.beginPath();
        for (let i = 0; i <= n; i++) ctx.lineTo(run[i].x + wid(i, 1) + e * E(i), run[i].y + dy);
        for (let i = n; i >= 0; i--) ctx.lineTo(run[i].x - wid(i, -1) - e * E(i), run[i].y + dy);
        ctx.fill();
        ell(px, py + dy, prx + e, pry + e * 0.9);
        ell(px + 16, py + 6 + dy, prx * 0.7 + e, pry * 0.8 + e);
      };
    water(TS.near[1], 8, 1);
    water(TS.bed[1], 4, 0);
    water("#4C8BD3", 0, 0);
    water("#6CADEB", -1.5, 2.5);
    water("#7FBDF2", -6, 2.5);
    ozLinia("#B4DBFA", 1.5, () => ctx.ellipse(px, py + 2, prx * 0.62, pry * 0.55, 0, 2.2, 4.3));
    for (const [o, p, q] of [
      [-9, 0.24, 0.4],
      [8, 0.26, 0.38],
      [1, 0.62, 0.74],
      [-11, 0.6, 0.73],
      [11, 0.63, 0.75],
    ])
      skyStroke(skyOffRun(run, o).slice(Math.round(n * p), Math.round(n * q) + 1), 2, "#B4DBFA", 0);
    for (const [u, h] of TP_STOP) {
      const s = cx(n * u),
        W = wid(n * u, 1) - 0.5,
        x = s.x,
        y = s.y;
      // ścianka wody: ciemniejsza u dołu, jasna krawędź, pionowe pasma
      const g = ctx.createLinearGradient(0, y, 0, y + h);
      g.addColorStop(0, "#A9D6FA");
      g.addColorStop(0.45, "#6FAEEA");
      g.addColorStop(1, "#4F8FD8");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(x - W, y);
      ctx.quadraticCurveTo(x, y + 4, x + W, y);
      ctx.lineTo(x + W, y + h);
      ctx.quadraticCurveTo(x, y + h + 5, x - W, y + h);
      ctx.fill();
      for (const [a, l, w, c] of [
        [-17, 0.9, 2.6, "#D9EEFE"],
        [-11, 0.65, 1.8, "#BFE0FB"],
        [-5, 0.85, 2.4, "#EAF6FF"],
        [1, 0.6, 1.8, "#BFE0FB"],
        [6, 0.9, 2.6, "#D9EEFE"],
        [12, 0.7, 1.8, "#BFE0FB"],
        [18, 0.85, 2.2, "#EAF6FF"],
      ])
        ozLinia(c, w, () => {
          ctx.moveTo(x + a, y + 3);
          ctx.lineTo(x + a, y + 3 + h * l);
        });
      ozLinia("#F3FAFF", 2, () => {
        ctx.moveTo(x - W + 1, y + 0.5);
        ctx.quadraticCurveTo(x, y + 4.5, x + W - 1, y + 0.5);
      });
      // piana pod stopniem
      for (const [c, d] of [
        ["#B9D8F6", 2.4],
        ["#FFFFFF", 0],
      ]) {
        ctx.fillStyle = c;
        for (const [a, b, q] of [
          [-20, 0, 3],
          [-14, 1.6, 4.2],
          [-7, 2.6, 3.4],
          [0, 3, 4.6],
          [7, 2.6, 3.6],
          [14, 1.6, 4.4],
          [20, 0, 3.2],
        ])
          circ(x + a, y + h + b + d, q * 0.85);
      }
      // skałki trzymające stopień z obu stron
      for (const sd of [-1, 1])
        for (const [a, b, q] of [
          [W + 3, h * 0.35, 7],
          [W + 8, h * 0.95, 4.6],
        ]) {
          ctx.fillStyle = TS.sh;
          ell(x + sd * a + 1.5, y + b + q * 0.6, q * 1.2, q * 0.7);
          dmPebble(x + sd * a, y + b, q, q * 0.85);
        }
    }
    for (const [x, y, q] of [
      [-30, 0, 5],
      [-25, 9, 3.8],
      [-16, 15, 5.8],
      [-16, -14, 3.8],
    ].map(([a, b, q]) => [px + a, py + b, q])) {
      ctx.fillStyle = TS.sh;
      ell(x + 1, y + q * 0.6, q * 1.15, q * 0.7);
      dmPebble(x, y, q, q * 0.78);
    }
    // lilie
    for (const [x, y, q, an, f] of [
      [-9, -2, 7, 0.5, 1],
      [4, 7, 5.2, 2.4, 0],
      [0, -9, 4.2, 4, 0],
    ].map(([a, b, ...q]) => [px + a, py + b, ...q])) {
      ctx.fillStyle = "rgba(50,95,170,.4)";
      ell(x + 0.8, y + 1.8, q, q * 0.68);
      for (const [c, k] of [
        [TS.fol[1][0], 1],
        [TS.fol[2][1], 0.82],
      ]) {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.ellipse(x, y, q * k, q * 0.68 * k, 0, an, an + 5.6);
        ctx.fill();
      }
      if (f) {
        for (const [c, k, m] of [
          [OZ.piw[0][1], 4, 7],
          [OZ.piw[0][3], 2.5, 5],
        ]) {
          ctx.fillStyle = c;
          for (let i = 0; i < m; i++) ell(x + 1 + Math.cos((i / m) * 6.283) * k * 0.75, y - 2 + Math.sin((i / m) * 6.283) * k * 0.5, k * 0.5, k * 0.42);
        }
        ctx.fillStyle = DM.core;
        circ(x + 1, y - 2.2, 1.2);
      }
    }
    // chłodne progi: droga kończy się nad wodą i zaczyna pod nią
    tpProg({ x: run[0].x, y: run[0].y - 3, ang: Math.PI / 2 }, TP_KOST.woda);
    tpProg({ x: run[n].x, y: run[n].y + 6, ang: Math.PI / 2 }, TP_KOST.woda);
  }
}
