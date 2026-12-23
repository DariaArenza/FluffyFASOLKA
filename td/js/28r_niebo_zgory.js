// 28r_niebo_zgory.js — Little Bean Defense, mapa 2 w widoku 3/4: teren z góry, budowle i rośliny lekko od przodu (próba, 23.12.2026): td/index.html?mapa2&gora.
// Pomysł użytkowniczki na wzór Bloons: jedna duża różowa platforma, duże ozdoby w rogach i przy brzegach, na środku tylko drobne kwiatki,
// w rogach niebo i chmury. Trasa, kręgi i zasady te same co w widoku z boku (schody = zwykła droga, wodospad = strumień).
// Włącza to pole sky.top mapy; dane platformy i ozdób: TP.
const TP = {
  // brzeg platformy – punkty wygładzonej krzywej, zgodnie z ruchem wskazówek zegara
  rim: [[-70, 330], [-70, 215], [-20, 138], [16, 92], [44, 36], [130, 14], [250, 14], [400, 6], [540, 20], [680, 12], [810, 6], [916, 14], [960, 62], [1000, 112], [1030, 190], [1030, 330], [1004, 384], [1010, 460], [968, 528], [850, 534], [700, 536], [540, 530], [390, 542], [230, 546], [90, 540], [-70, 552]],
  w: 42, // szerokość drogi (widok z boku miał 30)
  // Rogi: sceny z gęstej zieleni i kilku dużych ozdób, teren z góry, a rośliny lekko z przodu – jak nasze wieże, portal i myszka.
  // Kolejność = od tyłu do przodu. ["fol", x, y, skala, odcień 0–2, przechył] – kępa liści; reszta to ozdoby z SKY_DECO [rodzaj, x, y, skala, wariant]
  big: [
    // lewy górny róg: olbrzymi dmuchawiec i dwa mniejsze w zieleni
    ["fol", 20, 150, 1.5, 0, 0.3], ["fol", 66, 78, 1.5, 0, 0.2], ["fol", 126, 48, 1.35, 0, 0.1], ["fol", 190, 34, 1.1, 0, 0],
    ["dmOne", 158, 112, 0.78], ["dmGiant", 88, 156, 1.12], ["fol", 40, 176, 1.25, 1, 0.2], ["fol", 122, 164, 1.05, 1, 0.3], ["fol", 78, 184, 1, 2, 0], ["fol", 172, 118, 0.8, 2, 0.2], ["dmBush", 206, 52, 0.95], ["fol", 8, 206, 1, 2, 0.3], ["dmBush", 38, 214, 0.9], ["dmBush", 132, 184, 0.8],
    // prawy górny róg: wielkie drzewo w zieleni
    ["fol", 912, 74, 1.4, 0, -0.2], ["fol", 846, 38, 1.2, 0, -0.1], ["dmTree", 890, 128, 1.22], ["fol", 948, 132, 1.3, 1, -0.3], ["fol", 852, 134, 0.95, 1, -0.2], ["fol", 912, 146, 0.95, 2, 0], ["fol", 966, 168, 0.9, 2, -0.2], ["dmBush", 930, 160, 0.85], ["dmBush", 822, 56, 0.8],
    // prawy dolny róg: altana
    ["fol", 962, 446, 1.2, 0, -0.3], ["dmGazebo", 896, 494, 0.92], ["fol", 948, 478, 1.1, 1, -0.2], ["fol", 846, 512, 1, 1, 0.1], ["fol", 902, 512, 0.8, 2, 0], ["dmBush", 812, 520, 0.95],
    // lewy brzeg: trawy pampasowe
    ["fol", 0, 330, 1.2, 0, 0.3], ["dmPampas", 48, 342, 0.86], ["fol", 14, 356, 1, 1, 0.2], ["fol", 74, 352, 0.7, 2, 0],
    // brzeg u dołu i u góry: niska zieleń bez wysokich ozdób
    ["fol", 398, 530, 0.95, 0, 0], ["fol", 440, 536, 1.1, 1, 0], ["dmOne", 478, 528, 0.6], ["dmBush", 492, 532, 0.9], ["dmBush", 370, 532, 0.7],
    ["fol", 628, 34, 0.9, 0, 0], ["dmBush", 600, 40, 0.85],
  ],
  // drobne kwiatki na trawie: [x, y, ile, odbicie]; te, które wypadłyby na drodze albo kręgu, są pomijane
  small: [[250, 92, 5, 1], [330, 140, 4, -1], [224, 200, 4, 1], [366, 382, 5, -1], [596, 486, 4, 1], [730, 306, 4, -1], [740, 400, 5, 1], [840, 400, 4, 1], [600, 182, 3, -1], [350, 494, 5, 1], [250, 500, 4, -1], [116, 262, 4, 1], [420, 262, 4, 1], [676, 500, 3, 1], [740, 40, 4, 1], [906, 408, 3, -1], [470, 346, 3, 1]],
  stones: [[262, 142, 1], [545, 494, 0.9], [838, 316, 0.8], [350, 420, 0.8], [130, 308, 0.7]],
};
if (/[?&]gora\b/.test(location.search)) {
  const s = TD_MAPA2.sky,
    start = [[930, 270], [800, 270, ""]],
    end = [[190, 300, ""], [190, 415, "b"], [190, 460, ""], [88, 460, ""]];
  // Trasa pod szeroką drogę: ciaśniej niż w widoku z boku, między ścieżkami mieści się akurat krąg. Ten sam schemat: zwrotnica, góra z wiatrem
  // i zawijasem, dół z zawijasem i zakrętami, złączenie po lewej, strumień, baza.
  Object.assign(TD_MAPA2, {
    A: skyPath([...start, [800, 80, ""], [690, 80, ""], [690, 215, ""], [520, 215, "+"], ["loop", 44, 46, -1, ""], [300, 215, ""], [300, 300, ""], ...end]),
    B: skyPath([...start, [800, 445, ""], [690, 445, ""], ["loop", 44, 46, -1, ""], [530, 445, ""], [530, 310, ""], [410, 310, ""], [410, 445, ""], [300, 445, ""], [300, 300, ""], ...end]),
    fork: { at: [800, 270], names: ["droga górą", "droga dołem"] },
    gate: [930, 270],
    base: [66, 460],
    mouse: [24, 464],
    pads: [[880, 200], [880, 350], [245, 385], [120, 385], [745, 160], [745, 335], [602, 138], [362, 262], skyLoopHole([520, 215], [-1, 0], 44, 46, -1), [470, 390], skyLoopHole([690, 445], [-1, 0], 44, 46, -1)],
  });
  Object.assign(s, { top: 1, deco: [], seeds: 1 });
  Object.assign(s.pal, { sky1: "#8796E2", sky2: "#949FE8", sky3: "#A3A9EE", padD: "#7C6CBE" });
}
const skyIsTop = () => !!(TD.L && TD.L.sky && TD.L.sky.top);
function tpRim(dx, dy) {
  const P = TP.rim, n = P.length;
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const [a, b] = P[i], [c, d] = P[(i + 1) % n], mx = (a + c) / 2 + dx, my = (b + d) / 2 + dy;
    if (!i) { const [e, f] = P[n - 1]; ctx.moveTo((e + a) / 2 + dx, (f + b) / 2 + dy); }
    ctx.quadraticCurveTo(a + dx, b + dy, mx, my);
  }
  ctx.closePath();
}
// niebo pod platformą: gładkie, z kilkoma dużymi, bladymi chmurami (płyną wolniej niż mapa)
function skyTopBG(cx, cy) {
  const d = CALM ? 0 : 3 * T;
  for (const [x, y, r] of [[60, 40, 60], [880, 30, 70], [930, 500, 80], [20, 560, 60]]) {
    const px = ((((x + d * 0.6 - 0.6 * cx) % 1100) + 1100) % 1100) - 80, py = y - 0.6 * cy;
    ctx.fillStyle = "rgba(190,204,246,.55)";
    for (const [a, b, q] of [[-1, 0.1, 0.6], [-0.3, -0.3, 0.8], [0.5, -0.1, 0.75], [1.1, 0.2, 0.5], [0.1, 0.35, 0.8]]) circ(px + a * r, py + b * r, q * r);
  }
}
// obłoki, na których leży platforma: kłęby wzdłuż brzegu, duże i małe na przemian, trzy odcienie
function tpClouds() {
  const P = TP.rim, L = [];
  for (let i = 0; i < P.length; i++) {
    const [a, b] = P[i], [c, d] = P[(i + 1) % P.length], n = Math.max(1, Math.round(Math.hypot(c - a, d - b) / 34));
    for (let j = 0; j < n; j++) L.push([a + ((c - a) * j) / n, b + ((d - b) * j) / n]);
  }
  // każda warstwa ma inny krok i przesunięcie, więc kłęby zlewają się w chmurę zamiast w równe kółka
  [["#8593DE", 44, 20, 0, 0.62], ["#9DADE9", 38, 15, 1, 0.5], ["#B5C6F2", 33, 10, 3, 0.36], ["#CFDCF9", 25, 5, 5, 0.2]].forEach(([c, r, dy, ph, out]) => {
    ctx.fillStyle = c;
    L.forEach(([x, y], i) => {
      const m = [1, 0.55, 0.8, 0.42, 1.12, 0.66, 0.9][(i * 2 + ph) % 7], a = Math.atan2(y - 275, (x - 480) * 0.56);
      circ(x + Math.cos(a) * r * out + 9 * Math.sin(i * 1.7 + ph), y + dy + Math.sin(a) * r * out + 5 * Math.cos(i * 2.3 + ph), r * m);
    });
  });
}
function tpGround() {
  tpClouds();
  for (const [c, dy] of [["rgba(92,84,170,.35)", 34], ["#6E5FAE", 27], ["#8876C6", 23], ["#9C8AD4", 16], ["#B9527F", 8.5], ["#CF6F9F", 6]]) {
    ctx.fillStyle = c;
    tpRim(0, dy);
    ctx.fill();
  }
  ctx.fillStyle = "#F0A3C5";
  tpRim(0, 0);
  ctx.fill();
  ctx.save();
  tpRim(0, 0);
  ctx.clip();
  // jaśniejszy środek (tam się gra), spokojniejszy brzeg; bez wzoru
  const g = ctx.createRadialGradient(480, 270, 120, 480, 270, 560);
  g.addColorStop(0, "rgba(250,196,219,.75)");
  g.addColorStop(0.6, "rgba(246,184,211,.4)");
  g.addColorStop(1, "rgba(222,130,175,.35)");
  ctx.fillStyle = g;
  ctx.fillRect(-100, -60, 1200, 680);
  // kilka dużych, miękkich plam światła i cienia – trawa nie jest płaska, ale nic nie odciąga oka
  for (const [x, y, a, c] of [[330, 130, 150, "255,216,232"], [640, 270, 190, "255,216,232"], [600, 500, 130, "222,120,168"], [180, 220, 130, "222,120,168"], [880, 330, 120, "255,216,232"], [420, 420, 130, "255,216,232"]]) { const q = ctx.createRadialGradient(x, y, 0, x, y, a); q.addColorStop(0, `rgba(${c},.34)`); q.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = q; ctx.fillRect(x - a, y - a, 2 * a, 2 * a); }
  ctx.strokeStyle = "rgba(255,222,236,.8)";
  ctx.lineWidth = 5;
  tpRim(0, 0);
  ctx.stroke();
  ctx.restore();
}
// Kamienne bloki jak na brukowanej ścieżce: dwa rzędy na mijankę, każdy blok trochę innej długości, z jasnym wierzchem i cieniem u dołu
function tpStones(run) {
  const hw = TP.w / 2 - 2.5, n = run.length - 1;
  for (const lane of [-1, 1]) {
    let i = lane < 0 ? 0 : 3, t = lane < 0 ? 0 : 3;
    while (i < n) {
      const L = [9, 7, 10, 8, 6][t++ % 5], e = Math.min(n, i + L), split = [1.5, -2, 0.5, 2.5, -1][(t + (lane > 0 ? 2 : 0)) % 5];
      if (e - i > 1) {
        const at = (k, off) => { const s = run[k]; return [s.x - Math.sin(s.ang) * off, s.y + Math.cos(s.ang) * off]; },
          inn = lane * 2 + split, out = lane * hw, A = [], B = [];
        for (let k = i; k <= e; k++) A.push(at(k, inn)), B.unshift(at(k, out));
        // zwężenie bloku, żeby między nimi została spoina
        const P = [...A, ...B], cx = P.reduce((q, p) => q + p[0], 0) / P.length, cy = P.reduce((q, p) => q + p[1], 0) / P.length,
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
        draw("#D5C7B3", 1.5, 0.76);
        draw(["#F3EADB", "#F8F1E4", "#EEE4D3", "#F5EDDF"][(t * 3 + (lane > 0 ? 1 : 0)) % 4], -0.3, 0.75);
      }
      i = e;
    }
  }
}
function tpRoad() {
  const S = skyRoad().map((s) => Object.assign({}, s, { k: s.k === "s" ? "" : s.k })),
    road = skyRuns(S, () => true); // droga także pod strumieniem – woda leży na niej
  // kierunek wygładzony, żeby bloki na zakrętach nie nachodziły na siebie
  for (const run of road) run.forEach((s, i) => { const a = run[Math.max(0, i - 2)], b = run[Math.min(run.length - 1, i + 2)]; s.ang = Math.atan2(b.y - a.y, b.x - a.x); });
  for (const run of road) skyStroke(run, TP.w + 7, "#D982AD", 2);
  // grubość drogi od przodu (widok 3/4): cień na trawie, ciemny bok płyt
  for (const run of road) skyStroke(run, TP.w + 1, "rgba(150,60,115,.3)", 8);
  for (const run of road) skyStroke(run, TP.w, "#9C88AE", 5);
  for (const run of road) skyStroke(run, TP.w, "#C3B4B4", 0);
  for (const run of road) tpStones(run);
  // skrzyżowanie w zawijasie: późniejsza droga na wierzchu, płasko
  for (const run of skyRuns(S, (s) => s.br)) skyStroke(run, TP.w, "#C3B4B4", 0, "butt"), tpStones(run);
  skyWindStatic();
  let next = 60;
  for (let i = 0; i < S.length - 12; i++) {
    const s = S[i];
    if (s.cut) next = s.d + 60;
    if (s.d < next || s.k || s.br) continue;
    const e = S[i + 12];
    if (e.k || e.br || Math.abs(e.ang - s.ang) > 0.05) continue;
    skyChevrons(s);
    next = s.d + 170;
  }
  // strumień zamiast wodospadu
  for (const all of skyRuns(S, (s) => s.k === "b")) {
    const run = all.filter((s) => Math.abs(Math.sin(s.ang)) > 0.9); // sam prosty odcinek, bez łuków na końcach
    const n = run.length - 1, a = run[0], b = run[n];
    skyStroke(run, 50, "#D27AA6", 1.5, "butt");
    skyStroke(run, 44, "#4F8FD8", 0, "butt");
    skyStroke(run, 39, "#72B2EE", 0, "butt");
    for (const [o, p, q, c, w] of [[-12, 0.06, 0.55, "#A5D3F8", 3], [11, 0.3, 0.86, "#A5D3F8", 2.6], [-2, 0.5, 0.95, "#5C9FE3", 2.4], [2.5, 0.08, 0.4, "#5C9FE3", 2.4], [-16, 0.66, 0.92, "#D3EBFD", 1.6], [16, 0.1, 0.3, "#D3EBFD", 1.6]]) skyStroke(skyOffRun(run, o).slice(Math.round(n * p), Math.round(n * q)), w, c, 0);
    // kamienie na obu brzegach, duże i małe na przemian
    for (const sd of [-1, 1]) for (let i = 3 + (sd > 0 ? 2 : 0), m = 0; i < n - 1; m++) {
      const s = run[i], k = [1, 0.6, 0.8, 0.5][m % 4];
      dmPebble(s.x - Math.sin(s.ang) * sd * 23.5, s.y + Math.cos(s.ang) * sd * 23.5, 6.4 * k, 5 * k);
      i += Math.round(1 + 3.4 * k);
    }
    // próg u góry i piana u dołu
    for (const [e, up] of [[a, 1], [b, 0]]) {
      const P = up ? [[-18, 0, 4.5], [-10, 1, 5.2], [-1, 0, 4.8], [8, 1, 5.2], [17, 0, 4.6]] : [[-20, 0, 6], [-11, -3, 7], [0, 1, 7.6], [11, -2, 7], [20, 1, 5.6]];
      for (const [c, d] of [["#C8DEF8", 1.8], ["#FFFFFF", 0]]) { ctx.fillStyle = c; for (const [dx, dy, q] of P) circ(e.x + dx, e.y + dy + d, q); }
    }
  }
}
function tpPad(x, y) {
  for (const [c, r, dy] of [["rgba(150,60,120,.28)", 21, 4], [SKY.padD, 19, 2.6], [SKY.pad, 19, 0], [SKY.road, 15.4, 0], [SKY.padIn, 12.6, 0], [SKY.road, 6.4, 0], [SKY.pad, 3.4, 0]]) {
    ctx.fillStyle = c;
    ell(x, y + dy, r, r * 0.74);
  }
}
// ---------- zieleń w rogach ----------
// szeroki, miękki liść z jaśniejszą połową i nerwem; a – kierunek, l – długość, w – szerokość
function tpLeaf(a, l, w, c, cL, b) {
  dmIn(0, 0, 1, a, () => {
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(l * 0.15, -w * 1.05, l * 0.92, -w * 1.25 + b, l, b); ctx.bezierCurveTo(l * 0.92, w * 1.25 + b, l * 0.15, w * 1.05, 0, 0); ctx.fill();
    ctx.fillStyle = cL;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(l * 0.15, -w * 1.05, l * 0.92, -w * 1.25 + b, l, b); ctx.quadraticCurveTo(l * 0.55, b * 0.35, 0, 0); ctx.fill();
  });
}
// odcienie kęp od tyłu do przodu: [liść w cieniu, liść, jasna połowa, najjaśniejsza]
const TP_FOL = [["#3F7480", "#4B858B", "#5A9796", "#66A39F"], ["#4A8884", "#589A90", "#6FB09F", "#83C0AB"], ["#569688", "#6BAC97", "#8AC6AC", "#A6D9BD"]];
// Kępa liści: tylny wachlarz długich, przedni krótszych; długości zmieniają się falą, więc sylwetka jest miękka i nieregularna
function tpFol(tone, tilt, sd) {
  const C = TP_FOL[tone];
  ctx.fillStyle = "rgba(140,50,110,.25)";
  ell(8, 4, 34, 9.5);
  for (const [n, l, w, c, cL, y, sp] of [[8, 34, 7.6, C[0], C[1], 0, 1.4], [7, 26, 7.4, C[1], C[2], 2, 1.3], [5, 17, 6.4, C[2], C[3], 4, 1.1]]) {
    ctx.save();
    ctx.translate(0, y);
    // od boków do środka, środkowe na wierzchu
    const I = [...Array(n).keys()].sort((p, q) => Math.abs(q - (n - 1) / 2) - Math.abs(p - (n - 1) / 2));
    for (const i of I) {
      const u = (i / (n - 1)) * 2 - 1, k = 0.86 + 0.16 * Math.sin(i * 2.4 + sd) - 0.1 * Math.abs(u);
      tpLeaf(-Math.PI / 2 + u * sp + tilt * 0.5, l * k, w * (0.9 + 0.15 * Math.sin(i * 1.7 + sd)), c, cL, u * 5);
    }
    ctx.restore();
  }
}
// czy miejsce jest wolne od drogi i kręgów
function tpFree(x, y) {
  return !skyRoad().some((s) => Math.hypot(s.x - x, s.y - y) < TP.w / 2 + 17) && !tdPads().some((p) => Math.hypot(p.x - x, p.y - y) < 32);
}
function tpSmall(x, y, n, m) {
  if (!tpFree(x + 4 * m, y)) return;
  for (const [dx, dy, r] of [[0, 0, 3], [9, -5, 2.4], [-8, 5, 2.4], [5, 8, 2], [16, 2, 1.9]].slice(0, n)) {
    ctx.fillStyle = "rgba(190,80,135,.25)";
    ell(x + dx * m + 0.5, y + dy + 1.4, r * 1.1, r * 0.9);
    dnBlossom(x + dx * m, y + dy, r, "#FFFFFF", DM.core);
  }
}
function skyTopStatic() {
  tpGround();
  tpRoad();
  for (const [x, y, n, m] of TP.small) tpSmall(x, y, n, m);
  for (const [x, y, s] of TP.stones) { if (!tpFree(x, y)) continue; ctx.fillStyle = "rgba(190,80,135,.28)"; ell(x + 1, y + 2.5, 8 * s, 5 * s); dmPebble(x, y, 7 * s, 5 * s); dmPebble(x + 8 * s, y + 3 * s, 3.6 * s, 2.7 * s); }
  for (const p of tdPads()) tpPad(p.x, p.y);
  TP.big.forEach(([t, x, y, s, v, tilt], i) => {
    if (t !== "fol") { ctx.fillStyle = "rgba(140,50,110,.25)"; const q = (DM_SH[t] || 26) * s; ctx.save(); ctx.translate(x + q * 0.45, y + q * 0.12); ctx.rotate(0.16); ell(0, 0, q * 1.35, q * 0.34); ctx.restore(); }
    dmIn(x, y, s, 0, t === "fol" ? () => tpFol(v, tilt, i * 1.3) : () => SKY_DECO[t](v || 0));
  });
}
// błyski płynące strumieniem; przy CALM stoją
function skyTopDyn() {
  const t = CALM ? 0 : T;
  ctx.lineCap = "round";
  for (const run of skyKind("b")) for (let i = 0; i < 5; i++) {
    const p = (t * 0.55 + i / 5) % 1, s = run[Math.floor(p * (run.length - 1))], o = [-6, 4, -1, 7, -4][i];
    ctx.strokeStyle = `rgba(255,255,255,${0.85 * Math.sin(Math.PI * p)})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(s.x + o, s.y - 4);
    ctx.lineTo(s.x + o, s.y + 4);
    ctx.stroke();
  }
}
