// 28q_niebo_uklad3.js — Little Bean Defense, mapa 2 w widoku 3/4: same ustawienia – barwy stylów (TP_ST), układ ozdób i brzegu (TP), trasa i kręgi.
// Rysowanie: 28r (platforma, krzewy), 28s (budowle), 28t (nawierzchnia drogi, kaskada), 28u (ruch). Tu zmieniaj, co gdzie stoi.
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
  kryte: [0, 100, 960, 505], // prostokąt [x0, y0, x1, y1] cały pod platformą – pod nim nie rysujemy nieba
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
    ["dmOne", 312, 112, 1.05], ["dmOne", 342, 122, 0.7], ["krz", 322, 122, 0.55, 2, 0, "r"],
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
