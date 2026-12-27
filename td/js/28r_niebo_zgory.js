// 28r_niebo_zgory.js — Little Bean Defense, mapy w widoku 3/4 (wspólne dla wszystkich): teren z góry, budowle i rośliny lekko od przodu.
// Pomysł użytkowniczki na wzór Bloons: jedna duża różowa platforma, duże ozdoby w rogach i przy brzegach, na środku tylko drobne kwiatki,
// w rogach niebo i chmury. Trasa, kręgi i zasady te same co w widoku z boku (schody = zwykła droga, wodospad = strumień).
// Włącza to pole sky.top mapy; dane platformy i ozdób: TP.
const skyIsTop = () => !!(TD.L && TD.L.sky && TD.L.sky.top);
function tpRim(dx, dy) {
  const P = TP.rim,
    n = P.length;
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const [a, b] = P[i],
      [c, d] = P[(i + 1) % n],
      mx = (a + c) / 2 + dx,
      my = (b + d) / 2 + dy;
    if (!i) {
      const [e, f] = P[n - 1];
      ctx.moveTo((e + a) / 2 + dx, (f + b) / 2 + dy);
    }
    ctx.quadraticCurveTo(a + dx, b + dy, mx, my);
  }
  ctx.closePath();
}
// niebo pod platformą: gładkie, z kilkoma dużymi, bladymi chmurami (płyną wolniej niż mapa)
function skyTopBG(cx, cy) {
  // wnętrze platformy zasłania niebo, więc malujemy tylko pas wokół niego (mniej pracy dla telefonu)
  const f = tdTf(),
    x0 = f.mx + TP.kryte[0] * f.sc,
    y0 = f.my + TP.kryte[1] * f.sc,
    x1 = f.mx + TP.kryte[2] * f.sc,
    y1 = f.my + TP.kryte[3] * f.sc,
    a = Math.max(0, Math.min(VH, y0)),
    b = Math.max(a, Math.min(VH, y1));
  ctx.save();
  ctx.beginPath();
  for (const [x, y, w, h] of [
    [0, 0, VW, a],
    [0, b, VW, VH - b],
    [0, a, x0, b - a],
    [x1, a, VW - x1, b - a],
  ])
    if (w > 0 && h > 0) ctx.rect(x, y, w, h);
  ctx.clip();
  const g = ctx.createLinearGradient(0, 0, 0, VH);
  g.addColorStop(0, SKY.sky1);
  g.addColorStop(0.55, SKY.sky2);
  g.addColorStop(1, SKY.sky3);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VW, VH);
  const d = CALM ? 0 : 3 * T;
  for (const [x, y, r] of [
    [60, 40, 60],
    [880, 30, 70],
    [930, 500, 80],
    [20, 560, 60],
  ]) {
    const px = ((((x + d * 0.6 - 0.6 * cx) % 1100) + 1100) % 1100) - 80,
      py = y - 0.6 * cy;
    ctx.fillStyle = TS.cl[1];
    for (const [a, b, q] of [
      [-1, 0.1, 0.6],
      [-0.3, -0.3, 0.8],
      [0.5, -0.1, 0.75],
      [1.1, 0.2, 0.5],
      [0.1, 0.35, 0.8],
    ])
      circ(px + a * r, py + b * r, q * r);
  }
  ctx.restore();
}
// obłoki, na których leży platforma: kłęby wzdłuż brzegu, duże i małe na przemian, trzy odcienie
function tpClouds() {
  const P = TP.rim,
    L = [];
  for (let i = 0; i < P.length; i++) {
    const [a, b] = P[i],
      [c, d] = P[(i + 1) % P.length],
      n = Math.max(1, Math.round(Math.hypot(c - a, d - b) / 34));
    for (let j = 0; j < n; j++) L.push([a + ((c - a) * j) / n, b + ((d - b) * j) / n]);
  }
  // każda warstwa ma inny krok i przesunięcie, więc kłęby zlewają się w chmurę zamiast w równe kółka
  [
    [TS.cl[0], 44, 20, 0, 0.62],
    [TS.cl[1], 38, 15, 1, 0.5],
    [TS.cl[2], 33, 10, 3, 0.36],
    [TS.cl[3], 25, 5, 5, 0.2],
  ].forEach(([c, r, dy, ph, out]) => {
    ctx.fillStyle = c;
    L.forEach(([x, y], i) => {
      const m = [1, 0.55, 0.8, 0.42, 1.12, 0.66, 0.9][(i * 2 + ph) % 7],
        a = Math.atan2(y - 275, (x - 480) * 0.56);
      circ(x + Math.cos(a) * r * out + 9 * Math.sin(i * 1.7 + ph), y + dy + Math.sin(a) * r * out + 5 * Math.cos(i * 2.3 + ph), r * m);
    });
  });
}
function tpGround() {
  tpClouds();
  for (const [c, dy] of [
    ["rgba(92,84,170,.35)", 34],
    [TS.earth[0], 27],
    [TS.earth[1], 23],
    [TS.earth[2], 16],
    [TS.edge[0], 8.5],
    [TS.edge[1], 6],
  ]) {
    ctx.fillStyle = c;
    tpRim(0, dy);
    ctx.fill();
  }
  ctx.fillStyle = TS.g;
  tpRim(0, 0);
  ctx.fill();
  ctx.save();
  tpRim(0, 0);
  ctx.clip();
  // jaśniejszy środek (tam się gra), spokojniejszy brzeg; bez wzoru
  const g = ctx.createRadialGradient(480, 270, 120, 480, 270, 560);
  g.addColorStop(0, `rgba(${TS.gL},.5)`);
  g.addColorStop(0.6, `rgba(${TS.gL},.2)`);
  g.addColorStop(1, `rgba(${TS.gD},.22)`);
  ctx.fillStyle = g;
  ctx.fillRect(-100, -60, 1200, 680);
  // kilka dużych, miękkich plam światła i cienia – trawa nie jest płaska, ale nic nie odciąga oka
  for (const [x, y, a, c] of [
    [330, 130, 150, TS.gL],
    [640, 270, 190, TS.gL],
    [600, 500, 130, TS.gD],
    [180, 220, 130, TS.gD],
    [880, 330, 120, TS.gL],
    [420, 420, 130, TS.gL],
  ]) {
    const q = ctx.createRadialGradient(x, y, 0, x, y, a);
    q.addColorStop(0, `rgba(${c},${c === TS.gD ? 0.13 : 0.3})`);
    q.addColorStop(1, `rgba(${c},0)`);
    ctx.fillStyle = q;
    ctx.fillRect(x - a, y - a, 2 * a, 2 * a);
  }
  // rabaty: miękki, falisty brzeg, ciemniejszy środek
  for (const [k, c] of [
    [1, TS.bed[0]],
    [0.8, TS.bed[1]],
  ]) {
    ctx.fillStyle = c;
    for (const B of TP.bed)
      for (const [x, y, q] of B) {
        circ(x, y, q * k);
        for (let i = 0; i < 14; i++) circ(x + Math.cos(i * 0.449) * q * k * 0.95, y + Math.sin(i * 0.449) * q * k * 0.95, q * 0.11 + 2.5);
      }
  }
  ctx.strokeStyle = TS.rim;
  ctx.lineWidth = 5;
  tpRim(0, 0);
  ctx.stroke();
  ctx.restore();
  tpWlasne("ziemia");
}
// Kamienne bloki jak na brukowanej ścieżce: dwa rzędy na mijankę, każdy blok trochę innej długości, z jasnym wierzchem i cieniem u dołu
function tpStones(run, K) {
  K = K || TS.kost || TP_DROGA;
  const hw = TP.w / 2 - 2.5,
    n = run.length - 1;
  for (const lane of [-1, 1]) {
    let i = lane < 0 ? 0 : 3,
      t = lane < 0 ? 0 : 3;
    while (i < n) {
      const L = [9, 7, 10, 8, 6][t++ % 5],
        e = Math.min(n, i + L),
        split = [1.5, -2, 0.5, 2.5, -1][(t + (lane > 0 ? 2 : 0)) % 5];
      if (e - i > 1) {
        const at = (k, off) => {
            const s = run[k];
            return [s.x - Math.sin(s.ang) * off, s.y + Math.cos(s.ang) * off];
          },
          inn = lane * 2 + split,
          out = lane * hw,
          A = [],
          B = [];
        for (let k = i; k <= e; k++) (A.push(at(k, inn)), B.unshift(at(k, out)));
        // zwężenie bloku, żeby między nimi została spoina
        const P = [...A, ...B],
          cx = P.reduce((q, p) => q + p[0], 0) / P.length,
          cy = P.reduce((q, p) => q + p[1], 0) / P.length,
          draw = (c, dy, k) => {
            ctx.fillStyle = ctx.strokeStyle = c;
            ctx.lineWidth = 3.4;
            ctx.lineJoin = "round";
            ctx.beginPath();
            for (const [x, y] of P) ctx.lineTo(cx + (x - cx) * k, cy + (y - cy) * k + dy);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          };
        draw(K.d, 1.5, 0.76);
        draw(K.c[(t * 3 + (lane > 0 ? 1 : 0)) % 4], -0.3, 0.75);
      }
      i = e;
    }
  }
}
// czy próbka drogi leży bliżej niż r od punktu P (P może nie być na danej mapie)
const tpPrzy = (s, P, r) => !!P && Math.hypot(s.x - P[0], s.y - P[1]) < r;
// zwykła droga: bok płyt, spoina, cień i barwy płyt; mapa może mieć własną – pole kost w jej stylu (TP_ST)
const TP_DROGA = { bok: "#9C88AE", fuga: "#C3B4B4", d: "#D5C7B3", c: ["#F3EADB", "#F8F1E4", "#EEE4D3", "#F5EDDF"] };
function tpRoad() {
  const D = TS.kost || TP_DROGA;
  const S = skyRoad().map((s) => Object.assign({}, s, { k: s.k === "s" ? "" : s.k })),
    road = skyRuns(S, () => true); // droga także pod strumieniem – woda leży na niej
  // kierunek wygładzony, żeby bloki na zakrętach nie nachodziły na siebie
  for (const run of road)
    run.forEach((s, i) => {
      const a = run[Math.max(0, i - 2)],
        b = run[Math.min(run.length - 1, i + 2)];
      s.ang = Math.atan2(b.y - a.y, b.x - a.x);
    });
  // trawa przy drodze o ton ciemniejsza, ledwo widoczna, z falistym brzegiem
  for (const [q, a] of [
    [17, 0.4],
    [9, 0.75],
  ]) {
    ctx.fillStyle = TS.near[a > 0.5 ? 1 : 0];
    for (const run of road)
      for (let i = 0; i < run.length; i += 3)
        for (const sd of [-1, 1]) {
          const s = run[i],
            o = sd * (TP.w / 2);
          circ(s.x - Math.sin(s.ang) * o, s.y + Math.cos(s.ang) * o + 3, q * (0.82 + 0.3 * Math.sin(i * 0.31 + sd) * Math.sin(i * 0.13)));
        }
  }
  for (const run of road) skyStroke(run, TP.w + 7, TS.road, 2);
  // grubość drogi od przodu (widok 3/4): cień na trawie, ciemny bok płyt
  for (const run of road) skyStroke(run, TP.w + 1, TS.sh, 8);
  for (const run of road) skyStroke(run, TP.w, D.bok, 5);
  for (const run of road) skyStroke(run, TP.w, D.fuga, 0);
  for (const run of road) tpStones(run);
  // skrzyżowanie w zawijasie: późniejsza droga na wierzchu, płasko
  for (const run of skyRuns(S, (s) => s.br)) (skyStroke(run, TP.w, D.fuga, 0, "butt"), tpStones(run));
  tpDzieje(S); // inna kostka tam, gdzie coś się dzieje (28t)
  tpWlasne("droga", S);
  let next = 60;
  for (let i = 0; i < S.length - 12; i++) {
    const s = S[i];
    if (s.cut) next = s.d + 60;
    if (s.d < next || s.k || s.br || tpPrzy(s, TP.zlacz, 50) || tpPrzy(s, TD.L.fork && TD.L.fork.at, 48)) continue;
    const e = S[i + 12];
    if (e.k || e.br || (S[i - 8] && S[i - 8].k) || Math.abs(e.ang - s.ang) > 0.05) continue;
    skyChevrons(s);
    next = s.d + 330;
  }
  tpWlasne("kaskada", S) || tpKaskada(S);
  tpTrawa(S);
}
function tpPad(x, y) {
  for (const [c, r, dy] of [
    [TS.sh, 21, 4],
    [SKY.padD, 19, 2.6],
    [SKY.pad, 19, 0],
    [SKY.road, 15.4, 0],
    [SKY.padIn, 12.6, 0],
    [SKY.road, 6.4, 0],
    [SKY.pad, 3.4, 0],
  ]) {
    ctx.fillStyle = c;
    ell(x, y + dy, r, r * 0.74);
  }
}
// ---------- zieleń w rogach ----------
// szeroki, miękki liść z jaśniejszą połową i nerwem; a – kierunek, l – długość, w – szerokość
function tpLeaf(a, l, w, c, cL, b) {
  dmIn(0, 0, 1, a, () => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(l * 0.15, -w * 1.05, l * 0.92, -w * 1.25 + b, l, b);
    ctx.bezierCurveTo(l * 0.92, w * 1.25 + b, l * 0.15, w * 1.05, 0, 0);
    ctx.fill();
    ctx.fillStyle = cL;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(l * 0.15, -w * 1.05, l * 0.92, -w * 1.25 + b, l, b);
    ctx.quadraticCurveTo(l * 0.55, b * 0.35, 0, 0);
    ctx.fill();
  });
}
// odcienie kęp od tyłu do przodu: [liść w cieniu, liść, jasna połowa, najjaśniejsza]
// Krzew: kilka zlanych kul obłożonych drobnymi listkami, ciemny spód, jasny wierzch z lewej; kilka kwiatków tylko na najjaśniejszych
// bezCienia – krzew w donicy: cień na trawę wystawałby poza misę
function tpKrz(tone, sd, bezCienia) {
  const C = TS.fol[tone],
    m = Math.sin(sd * 2.7) > 0 ? 1 : -1,
    L = [
      [-21, -7, 12],
      [-9, -17, 14],
      [9, -15, 15],
      [23, -6, 11],
      [1, -7, 14],
    ].map(([x, y, q], i) => [x * m, y + 1.6 * Math.sin(sd + i * 2), q * (1 + 0.09 * Math.sin(sd * 1.7 + i))]),
    leaf = (x, y, a, l, c) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.moveTo(-l * 0.4, 0);
      ctx.quadraticCurveTo(l * 0.1, -l * 0.52, l * 0.75, 0);
      ctx.quadraticCurveTo(l * 0.1, l * 0.52, -l * 0.4, 0);
      ctx.fill();
      ctx.restore();
    };
  ctx.fillStyle = TS.sh;
  if (!bezCienia) ell(7, 3, 36, 9);
  for (const [c, k, dx, dy, l, n] of [
    [C[0], 1, 0, 0, 8, 13],
    [C[1], 0.8, -1.2, -2, 7.4, 11],
    [C[2], 0.52, -2.6, -4.2, 6.6, 8],
    [C[3], 0.2, -4, -6, 5.6, 5],
  ])
    for (const [x, y, q] of L) {
      ctx.fillStyle = c;
      if (k > 0.5) circ(x + dx, y + dy, q * k * 0.9);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.283 + sd;
        if (y + Math.sin(a) * q * k > 1) continue;
        leaf(x + dx + Math.cos(a) * q * k * 0.86, y + dy + Math.sin(a) * q * k * 0.86, a, l, c);
      }
    }
  if (tone === 2)
    for (const [x, y, q] of [
      [-12, -17, 2.9],
      [4, -21, 3.2],
      [15, -11, 2.7],
      [-3, -8, 2.5],
    ])
      dnBlossom(x * m, y, q, TS.fl, DM.core);
}
// czy miejsce jest wolne od drogi i kręgów
function tpFree(x, y) {
  return !skyRoad().some((s) => Math.hypot(s.x - x, s.y - y) < TP.w / 2 + 17) && !tdPads().some((p) => Math.hypot(p.x - x, p.y - y) < 32);
}
function tpSmall(x, y, n, m) {
  if (!tpFree(x + 4 * m, y)) return;
  const k = n > 5 ? 1.25 : 1; // n > 5 = duża kępka (mapa 1)
  for (const [dx, dy, r0] of [
    [0, 0, 3],
    [9, -5, 2.4],
    [-8, 5, 2.4],
    [5, 8, 2],
    [16, 2, 1.9],
    [-15, -3, 3.2],
    [-4, -9, 2.2],
    [20, -8, 2.8],
    [-20, 7, 2],
    [14, 11, 2.7],
    [-10, 14, 2.3],
  ].slice(0, n)) {
    const r = r0 * k;
    ctx.fillStyle = TS.sh;
    ell(x + dx * m + 0.5, y + dy + 1.4, r * 1.1, r * 0.9);
    dnBlossom(x + dx * m, y + dy, r, TS.fl, DM.core);
  }
}
function skyTopStatic() {
  tpGround();
  tpRoad();
  for (const [x, y, n, m] of TP.small) tpSmall(x, y, n, m);
  for (const [x, y, s] of TP.stones) {
    if (!tpFree(x, y)) continue;
    ctx.fillStyle = TS.sh;
    ell(x + 1, y + 2.5, 8 * s, 5 * s);
    dmPebble(x, y, 7 * s, 5 * s);
    dmPebble(x + 8 * s, y + 3 * s, 3.6 * s, 2.7 * s);
  }
  for (const p of tdPads()) tpPad(p.x, p.y);
  TP.big.forEach(([t, x, y, s, v, , ruch], i) => {
    if (t !== "krz") {
      ctx.fillStyle = TS.sh;
      const q = (DM_SH[t] || 26) * s;
      ctx.save();
      ctx.translate(x + q * 0.45, y + q * 0.12);
      ctx.rotate(0.16);
      ell(0, 0, q * 1.35, q * 0.34);
      ctx.restore();
    }
    if (ruch || TP_ZYWE.has(t)) return; // całe rysuje warstwa ruchoma (28u)
    dmIn(x, y, s, 0, t === "krz" ? () => tpKrz(v, i * 1.3) : () => SKY_DECO[t](v || 0));
  });
}
