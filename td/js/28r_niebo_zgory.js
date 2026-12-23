// 28r_niebo_zgory.js — Little Bean Defense, mapa 2 w widoku 3/4: teren z góry, budowle i rośliny lekko od przodu (próba, 23.12.2026): td/index.html?mapa2&gora.
// Pomysł użytkowniczki na wzór Bloons: jedna duża różowa platforma, duże ozdoby w rogach i przy brzegach, na środku tylko drobne kwiatki,
// w rogach niebo i chmury. Trasa, kręgi i zasady te same co w widoku z boku (schody = zwykła droga, wodospad = strumień).
// Włącza to pole sky.top mapy; dane platformy i ozdób: TP.
// Styl całej planszy: ziemia, rośliny, kręgi i niebo z jednej rodziny barw, jeden akcent. Wybrana mięta (23.12.2026); podgląd innych: &styl=roz | lawenda
const TP_ST = {
  roz: {
    near: ["#EFA6C5", "#E99CBD"], g: "#F0A8C6", gL: "255,214,230", gD: "206,100,154", rim: "#FBD0E1", bed: ["#DE86AF", "#C96C9E"], sh: "rgba(120,36,96,.28)",
    edge: ["#B9527F", "#CF6F9F"], earth: ["#6E4F92", "#8A66AC", "#A07CC0"], road: "#D37AA6",
    fol: [["#9A5189", "#A75B93", "#B5679E", "#C174A8"], ["#B1609A", "#C06DA4", "#CF7FB0", "#DC92BC"], ["#C46A9C", "#D983AE", "#EA9FC2", "#F6BDD5"]],
    leaf: ["#B5578F", "#CC72A4", "#E293BA", "#8E3F78"], stem: ["#A05A92", "#C481AE", "#7E4278"], bark: ["#94628C", "#B283A6", "#7C5078"], bell: ["#8E86E0", "#B5AEF2", "#6E64C4"],
    fl: "#FFFFFF", pal: { sky1: "#8E9BE6", sky2: "#99A4EA", sky3: "#A8AEF0", pad: "#8F7FD8", padD: "#6556B0", padIn: "#B9ACEE" }, cl: ["#8794E0", "#A2AFEB", "#BAC8F4", "#D6E1FB"],
  },
  lawenda: {
    near: ["#B4A3E4", "#AB99DF"], g: "#B7A6E6", gL: "214,202,248", gD: "116,96,190", rim: "#D9CDF7", bed: ["#9A86D6", "#8370C6"], sh: "rgba(58,40,130,.28)",
    edge: ["#6D58B4", "#8672CC"], earth: ["#7A5A86", "#9A7598", "#B78FA8"], road: "#8C78CC",
    fol: [["#4A4594", "#5751A4", "#6661B4", "#7772C4"], ["#6558B4", "#7768C4", "#8C7DD4", "#A294E2"], ["#8570CC", "#9A86DA", "#B3A1E8", "#CBBDF4"]],
    leaf: ["#7563C0", "#8E7DD2", "#AC9DE4", "#564799"], stem: ["#6C62B4", "#938AD2", "#4F4794"], bark: ["#6E5A8E", "#8D78AC", "#524270"], bell: ["#F08FB6", "#FBB9D2", "#D46C98"],
    fl: "#FFFFFF", pal: { sky1: "#F7B7B4", sky2: "#F9C4B8", sky3: "#FBD2BE", pad: "#F29CC0", padD: "#C4688F", padIn: "#FAC8DA" }, cl: ["#F3AFB6", "#F9C7C4", "#FCDAD0", "#FFEDE2"],
  },
  mieta: {
    near: ["#B0DFC8", "#A5D9C1"], g: "#A5DAC3", gL: "208,242,222", gD: "84,164,146", rim: "#CDF0DE", bed: ["#83C6AE", "#6AB39D"], sh: "rgba(24,84,92,.26)",
    edge: ["#4D9A8C", "#68B3A0"], earth: ["#7B6FA8", "#978AC0", "#B0A4D4"], road: "#74BBA4",
    fol: [["#2F7078", "#3B8084", "#49908F", "#5AA09A"], ["#43907F", "#56A48F", "#6FB8A0", "#8BCBB2"], ["#62AF92", "#7CC3A3", "#99D6B6", "#B8E6CB"]],
    leaf: ["#4F9F8C", "#6CB79E", "#92D1B4", "#377C78"], stem: ["#4F9680", "#7DBB9C", "#367668"], bark: ["#8A6F8C", "#A88CA6", "#6C5470"], bell: ["#F08FB6", "#FBB9D2", "#D46C98"],
    fl: "#FFFFFF", pal: { sky1: "#A9B4F0", sky2: "#BBBDF3", sky3: "#CFC6F5", pad: "#A594E4", padD: "#7667BC", padIn: "#C9BEF5" }, cl: ["#A3AEEC", "#BCC6F4", "#D3DBFA", "#EAEFFE"],
  },
};
const TS = TP_ST[(/[?&]styl=(\w+)/.exec(location.search) || [])[1]] || TP_ST.mieta;
const TP = {
  // brzeg platformy – punkty wygładzonej krzywej, zgodnie z ruchem wskazówek zegara
  rim: [[-70, 330], [-70, 215], [-24, 100], [2, 44], [44, 18], [130, 10], [250, 14], [400, 6], [540, 20], [680, 12], [810, 6], [916, 14], [978, 34], [1006, 84], [1030, 190], [1030, 330], [1004, 384], [1010, 460], [968, 528], [850, 534], [700, 536], [540, 530], [390, 542], [230, 546], [90, 540], [-70, 552]],
  zlacz: [300, 300], // tu łączą się droga górą i dołem
  w: 42, // szerokość drogi (widok z boku miał 30)
  // Kompozycja: rama z roślin wzdłuż brzegów, najgęstsza i najwyższa w rogach, coraz niższa ku środkowi; środek planszy jest spokojny.
  // Trzy sceny, każda inna wielkością: 1. olbrzymi dmuchawiec (lewy górny róg, bohater), 2. altana (prawy dolny), 3. drzewo (prawy górny).
  // bed – rabaty [x, y, promień] zlane w ciemniejszą ziemię, z której wyrastają rośliny
  bed: [
    [[0, 40, 90], [70, 30, 90], [150, 20, 70], [220, 0, 48], [285, -4, 34], [30, 150, 95], [120, 170, 84], [170, 120, 50], [-10, 235, 60], [50, 235, 44], [-16, 290, 36]],
    [[960, 40, 95], [880, 40, 80], [806, 4, 50], [752, -4, 32], [960, 130, 66], [900, 128, 56]],
    [[985, 500, 104], [900, 524, 82], [820, 536, 56], [752, 550, 40], [700, 556, 26], [990, 410, 44]],
    [[-10, 566, 66], [60, 560, 52], [130, 560, 42], [190, 562, 28]],
    [[318, 106, 34], [346, 116, 22]],
    [[470, 508, 66], [400, 526, 34], [540, 526, 34], [362, 540, 22], [580, 540, 22]],
  ],
  // rośliny od tyłu do przodu: ["krz", x, y, skala, odcień 0–2] – krzew z drobnych liści; budowle, piwonie i latarenki z 28s
  big: [
    // 1. lewy górny róg: szklarnia z olbrzymim dmuchawcem – największa ozdoba
    ["krz", 4, 70, 1.9, 0], ["krz", 84, 44, 1.9, 0], ["krz", 170, 40, 1.6, 0], ["krz", 236, 26, 1.1, 0], ["krz", 288, 20, 0.7, 1],
    ["krz", 4, 140, 1.8, 0], ["krz", 184, 100, 1.3, 1], ["ozSzklarnia", 104, 192, 1.5], ["krz", 2, 208, 1.5, 1], ["krz", 206, 62, 0.9, 2],
    ["ozPiwonie", 192, 204, 1.4, 1], ["krz", 38, 236, 1.1, 2], ["ozPiwonie", 88, 246, 1.4, 0], ["krz", 0, 264, 1.1, 2],
    // 3. prawy górny róg: puchate drzewo
    ["krz", 950, 66, 1.9, 0], ["krz", 880, 38, 1.5, 0], ["krz", 814, 28, 1.05, 0], ["krz", 762, 20, 0.7, 1], ["krz", 958, 130, 1.4, 1], ["ozDrzewo", 900, 152, 1.42], ["krz", 948, 164, 0.95, 2], ["ozPiwonie", 862, 158, 1.1, 0],
    // 2. prawy dolny róg: altanka z dachem-kwiatem
    ["krz", 962, 440, 1.5, 0], ["ozAltanka", 896, 500, 1.34], ["krz", 966, 522, 1.2, 1], ["krz", 800, 524, 1.05, 1], ["ozPiwonie", 838, 532, 1.4, 1], ["krz", 750, 532, 0.75, 2], ["krz", 706, 530, 0.5, 2],
    // lewy dolny brzeg: niska zieleń pod bazą
    ["krz", 6, 534, 1.2, 1], ["krz", 62, 537, 0.95, 2], ["ozPiwonie", 108, 534, 1.2, 0], ["krz", 178, 539, 0.6, 2],
    // środek u góry: dwa dmuchawce na małej rabacie, dalekie echo szklarni
    ["dmOne", 312, 112, 1.05], ["dmOne", 342, 122, 0.7], ["krz", 322, 122, 0.55, 2],
    // 4. środek u dołu: fontanna w zatoczce drogi, pod szklarnią, drzewem i altanką zamyka czworokąt
    ["krz", 412, 520, 0.8, 1], ["krz", 530, 520, 0.8, 1], ["ozFontanna", 470, 506, 1.34], ["ozPiwonie", 404, 531, 1.1, 1], ["ozPiwonie", 537, 531, 1.1, 0], ["krz", 368, 536, 0.5, 2], ["krz", 574, 536, 0.5, 2],
    // latarenki parami: przy bramie i przy bazie
    ["ozLatarnia", 841, 240, 0.92], ["ozLatarnia", 841, 340, 0.92], ["ozLatarnia", 150, 432, 0.92], ["ozLatarnia", 150, 531, 0.92],
  ],
  // drobne kwiatki na trawie: [x, y, ile, odbicie]; te, które wypadłyby na drodze albo kręgu, są pomijane
  small: [[390, 58, 4, -1], [224, 226, 4, 1], [262, 150, 4, 1], [640, 496, 4, 1], [355, 380, 5, 1], [740, 400, 5, 1], [840, 402, 4, 1], [290, 498, 5, 1], [92, 318, 4, 1], [440, 262, 4, 1], [640, 40, 4, 1]],
  stones: [[232, 500, 0.9], [560, 60, 0.8]],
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
    pads: [[880, 200], [880, 350], [256, 385], [120, 385], [745, 160], [745, 335], [602, 138], [362, 262], skyLoopHole([520, 215], [-1, 0], 44, 46, -1), [470, 390], skyLoopHole([690, 445], [-1, 0], 44, 46, -1)],
  });
  // potok: zamiast prostego odcinka łagodny łuk w lewo i w prawo (prawie ta sama długość)
  for (const k of ["A", "B"]) {
    const P = TD_MAPA2[k], i = P.findIndex((p, n) => n && p[2] === "b" && Math.abs(p[1] - P[n - 1][1]) > 60), [x0, y0] = P[i - 1], y1 = P[i][1], Q = [];
    for (let n = 1; n < 24; n++) { const u = n / 24; Q.push([Math.round(10 * (x0 - 11 * Math.sin(2 * Math.PI * u) * Math.sin(Math.PI * u))) / 10, Math.round(10 * (y0 + (y1 - y0) * u)) / 10, "b"]); }
    P.splice(i, 0, ...Q);
  }
  Object.assign(s, { top: 1, deco: [], seeds: 1 });
  Object.assign(s.pal, TS.pal);
  // rośliny z plików 28m i 28o w barwach stylu (używa ich tylko mapa 2)
  [DN.leaf, DN.leafL, DN.leafLL, DN.leafD] = TS.leaf;
  [DN.bark, DN.barkL, DN.barkD] = TS.bark;
  [DN.bell, DN.bellL, DN.bellD] = TS.bell;
  [DM.stem, DM.stemL, DM.stemD] = TS.stem;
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
    ctx.fillStyle = TS.cl[1];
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
  [[TS.cl[0], 44, 20, 0, 0.62], [TS.cl[1], 38, 15, 1, 0.5], [TS.cl[2], 33, 10, 3, 0.36], [TS.cl[3], 25, 5, 5, 0.2]].forEach(([c, r, dy, ph, out]) => {
    ctx.fillStyle = c;
    L.forEach(([x, y], i) => {
      const m = [1, 0.55, 0.8, 0.42, 1.12, 0.66, 0.9][(i * 2 + ph) % 7], a = Math.atan2(y - 275, (x - 480) * 0.56);
      circ(x + Math.cos(a) * r * out + 9 * Math.sin(i * 1.7 + ph), y + dy + Math.sin(a) * r * out + 5 * Math.cos(i * 2.3 + ph), r * m);
    });
  });
}
function tpGround() {
  tpClouds();
  for (const [c, dy] of [["rgba(92,84,170,.35)", 34], [TS.earth[0], 27], [TS.earth[1], 23], [TS.earth[2], 16], [TS.edge[0], 8.5], [TS.edge[1], 6]]) {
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
  for (const [x, y, a, c] of [[330, 130, 150, TS.gL], [640, 270, 190, TS.gL], [600, 500, 130, TS.gD], [180, 220, 130, TS.gD], [880, 330, 120, TS.gL], [420, 420, 130, TS.gL]]) { const q = ctx.createRadialGradient(x, y, 0, x, y, a); q.addColorStop(0, `rgba(${c},${c === TS.gD ? 0.13 : 0.3})`); q.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = q; ctx.fillRect(x - a, y - a, 2 * a, 2 * a); }
  // rabaty: miękki, falisty brzeg, ciemniejszy środek
  for (const [k, c] of [[1, TS.bed[0]], [0.8, TS.bed[1]]]) {
    ctx.fillStyle = c;
    for (const B of TP.bed) for (const [x, y, q] of B) { circ(x, y, q * k); for (let i = 0; i < 14; i++) circ(x + Math.cos(i * 0.449) * q * k * 0.95, y + Math.sin(i * 0.449) * q * k * 0.95, q * 0.11 + 2.5); }
  }
  ctx.strokeStyle = TS.rim;
  ctx.lineWidth = 5;
  tpRim(0, 0);
  ctx.stroke();
  ctx.restore();
}
// Kamienne bloki jak na brukowanej ścieżce: dwa rzędy na mijankę, każdy blok trochę innej długości, z jasnym wierzchem i cieniem u dołu
function tpStones(run, K) {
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
        draw(K ? K.d : "#D5C7B3", 1.5, 0.76);
        draw((K ? K.c : ["#F3EADB", "#F8F1E4", "#EEE4D3", "#F5EDDF"])[(t * 3 + (lane > 0 ? 1 : 0)) % 4], -0.3, 0.75);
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
  // trawa przy drodze o ton ciemniejsza, ledwo widoczna, z falistym brzegiem
  for (const [q, a] of [[17, 0.4], [9, 0.75]]) {
    ctx.fillStyle = TS.near[a > 0.5 ? 1 : 0];
    for (const run of road) for (let i = 0; i < run.length; i += 3) for (const sd of [-1, 1]) { const s = run[i], o = sd * (TP.w / 2); circ(s.x - Math.sin(s.ang) * o, s.y + Math.cos(s.ang) * o + 3, q * (0.82 + 0.3 * Math.sin(i * 0.31 + sd) * Math.sin(i * 0.13))); }
  }
  for (const run of road) skyStroke(run, TP.w + 7, TS.road, 2);
  // grubość drogi od przodu (widok 3/4): cień na trawie, ciemny bok płyt
  for (const run of road) skyStroke(run, TP.w + 1, TS.sh, 8);
  for (const run of road) skyStroke(run, TP.w, "#9C88AE", 5);
  for (const run of road) skyStroke(run, TP.w, "#C3B4B4", 0);
  for (const run of road) tpStones(run);
  // skrzyżowanie w zawijasie: późniejsza droga na wierzchu, płasko
  for (const run of skyRuns(S, (s) => s.br)) skyStroke(run, TP.w, "#C3B4B4", 0, "butt"), tpStones(run);
  tpDzieje(S); // inna kostka tam, gdzie coś się dzieje (28t)
  let next = 60;
  for (let i = 0; i < S.length - 12; i++) {
    const s = S[i];
    if (s.cut) next = s.d + 60;
    if (s.d < next || s.k || s.br || Math.hypot(s.x - TP.zlacz[0], s.y - TP.zlacz[1]) < 50 || Math.hypot(s.x - TD.L.fork.at[0], s.y - TD.L.fork.at[1]) < 48) continue;
    const e = S[i + 12];
    if (e.k || e.br || Math.abs(e.ang - s.ang) > 0.05) continue;
    skyChevrons(s);
    next = s.d + 330;
  }
  tpKaskada(S);
  tpTrawa(S);
}
function tpPad(x, y) {
  for (const [c, r, dy] of [[TS.sh, 21, 4], [SKY.padD, 19, 2.6], [SKY.pad, 19, 0], [SKY.road, 15.4, 0], [SKY.padIn, 12.6, 0], [SKY.road, 6.4, 0], [SKY.pad, 3.4, 0]]) {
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
const TP_FOL = TS.fol;
// Kępa liści: tylny wachlarz długich, przedni krótszych; długości zmieniają się falą, więc sylwetka jest miękka i nieregularna
function tpFol(tone, tilt, sd) {
  const C = TP_FOL[tone];
  ctx.fillStyle = TS.sh;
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
// Krzew: kilka zlanych kul obłożonych drobnymi listkami, ciemny spód, jasny wierzch z lewej; kilka kwiatków tylko na najjaśniejszych
function tpKrz(tone, sd) {
  const C = TP_FOL[tone], m = Math.sin(sd * 2.7) > 0 ? 1 : -1,
    L = [[-21, -7, 12], [-9, -17, 14], [9, -15, 15], [23, -6, 11], [1, -7, 14]].map(([x, y, q], i) => [x * m, y + 1.6 * Math.sin(sd + i * 2), q * (1 + 0.09 * Math.sin(sd * 1.7 + i))]),
    leaf = (x, y, a, l, c) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-l * 0.4, 0); ctx.quadraticCurveTo(l * 0.1, -l * 0.52, l * 0.75, 0); ctx.quadraticCurveTo(l * 0.1, l * 0.52, -l * 0.4, 0); ctx.fill(); ctx.restore(); };
  ctx.fillStyle = TS.sh;
  ell(7, 3, 36, 9);
  for (const [c, k, dx, dy, l, n] of [[C[0], 1, 0, 0, 8, 13], [C[1], 0.8, -1.2, -2, 7.4, 11], [C[2], 0.52, -2.6, -4.2, 6.6, 8], [C[3], 0.2, -4, -6, 5.6, 5]])
    for (const [x, y, q] of L) {
      ctx.fillStyle = c;
      if (k > 0.5) circ(x + dx, y + dy, q * k * 0.9);
      for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + sd; if (y + Math.sin(a) * q * k > 1) continue; leaf(x + dx + Math.cos(a) * q * k * 0.86, y + dy + Math.sin(a) * q * k * 0.86, a, l, c); }
    }
  if (tone === 2) for (const [x, y, q] of [[-12, -17, 2.9], [4, -21, 3.2], [15, -11, 2.7], [-3, -8, 2.5]]) dnBlossom(x * m, y, q, TS.fl, DM.core);
}
// czy miejsce jest wolne od drogi i kręgów
function tpFree(x, y) {
  return !skyRoad().some((s) => Math.hypot(s.x - x, s.y - y) < TP.w / 2 + 17) && !tdPads().some((p) => Math.hypot(p.x - x, p.y - y) < 32);
}
function tpSmall(x, y, n, m) {
  if (!tpFree(x + 4 * m, y)) return;
  for (const [dx, dy, r] of [[0, 0, 3], [9, -5, 2.4], [-8, 5, 2.4], [5, 8, 2], [16, 2, 1.9]].slice(0, n)) {
    ctx.fillStyle = TS.sh;
    ell(x + dx * m + 0.5, y + dy + 1.4, r * 1.1, r * 0.9);
    dnBlossom(x + dx * m, y + dy, r, TS.fl, DM.core);
  }
}
function skyTopStatic() {
  tpGround();
  tpRoad();
  for (const [x, y, n, m] of TP.small) tpSmall(x, y, n, m);
  for (const [x, y, s] of TP.stones) { if (!tpFree(x, y)) continue; ctx.fillStyle = TS.sh; ell(x + 1, y + 2.5, 8 * s, 5 * s); dmPebble(x, y, 7 * s, 5 * s); dmPebble(x + 8 * s, y + 3 * s, 3.6 * s, 2.7 * s); }
  for (const p of tdPads()) tpPad(p.x, p.y);
  TP.big.forEach(([t, x, y, s, v, tilt], i) => {
    if (t !== "fol" && t !== "krz") { ctx.fillStyle = TS.sh; const q = (DM_SH[t] || 26) * s; ctx.save(); ctx.translate(x + q * 0.45, y + q * 0.12); ctx.rotate(0.16); ell(0, 0, q * 1.35, q * 0.34); ctx.restore(); }
    dmIn(x, y, s, 0, t === "krz" ? () => tpKrz(v, i * 1.3) : t === "fol" ? () => tpFol(v, tilt, i * 1.3) : () => SKY_DECO[t](v || 0));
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
