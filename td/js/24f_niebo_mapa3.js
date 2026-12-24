// 24f_niebo_mapa3.js — Little Bean Defense, mapa 3 „Wełniana Dolina” (widok 3/4, lawenda, owieczki i włóczka): trasa, układ ozdób (TP_M3), kręgi.
// Tu zmieniaj, co gdzie stoi. W budowie: mapa jest ukryta, widać ją tylko pod td/index.html?mapa3 (otwarta od razu). Fale i monety na razie z mapy 1 – balans w kroku 6 planu.
// Rysunki: 30 (owce), 30b (domek), 30f (owczarnia), 30e (ozdoby), 30c (ziemia, woda, droga), 30d (ruch). Opis pól układu – w 24d (TP_M2); tu dochodzą: laki, sen, dywan.
const TP_M3 = {
  rim: [[-70, 330], [-70, 200], [-20, 92], [10, 40], [56, 16], [150, 14], [290, 4], [430, 10], [580, 6], [720, 16], [830, 8], [930, 16], [986, 40], [1012, 100], [1032, 210], [1026, 330], [1010, 400], [1014, 470], [966, 530], [840, 538], [690, 532], [540, 542], [400, 536], [240, 546], [100, 542], [-70, 552]],
  kask: [203, 272, 146, 262],
  kryte: [0, 100, 960, 505],
  w: 42,
  sen: [412, 548, 150], // senne kafelki: droga między x1 a x2, powyżej y
  dywan: [262, 402, 304], // dywanik z włóczki: od x1 do x2 na wysokości y; na końcu (x2) stwór dostaje kubraczek (tdKubD, 25)
  zycie: [["motyl", 640, 252, 16, 8, 0], ["motyl", 446, 34, 18, 8, 2]],
  bed: [
    [[0, 30, 84], [60, 10, 62], [130, 0, 40], [-4, 120, 74], [40, 180, 50]],
    [[968, 30, 84], [900, 10, 60], [840, 10, 36], [980, 130, 66], [950, 186, 38]],
    [[-10, 510, 60], [70, 535, 50], [156, 545, 26]],
    [[985, 520, 96], [900, 530, 80], [815, 535, 64]],
  ],
  // ciemniejsze łączki: każda pod jedną sceną, żeby jej części trzymały się razem
  laki: [
    [[40, 172, 76], [104, 172, 58], [0, 120, 80]], // domek
    [[236, 44, 46], [186, 56, 34], [284, 56, 28]], // owczarnia
    [[764, 52, 46], [806, 40, 40], [722, 50, 28]], // kremowe drzewko
    [[900, 150, 72], [950, 110, 70], [846, 170, 44], [960, 190, 50], [806, 196, 26]], // owce przy oczku
    [[950, 314, 36], [920, 320, 20]], // krzewy przy prawym brzegu
    [[890, 500, 92], [960, 440, 80], [810, 490, 52], [960, 372, 40]], // wielka owca
    [[24, 342, 42], [70, 356, 30], [0, 370, 40]], // wodopój
    [[238, 394, 24], [264, 399, 17], [214, 399, 16]], // śpiąca owieczka
    [[20, 520, 60], [80, 530, 46], [140, 536, 30]], // lewy dolny róg
    [[300, 520, 46], [366, 524, 40], [430, 530, 30], [244, 530, 32]], // kwiaty za płotkiem
    [[620, 524, 40], [566, 530, 34], [676, 528, 32]], // grzybki
  ],
  // [rodzaj, x, y, skala, wariant, , "r" = rysuje warstwa ruchoma]; w scenie od tyłu do przodu
  big: [
    // 1. lewa góra: Domek z wełny
    ["krz", 0, 60, 1.6, 0], ["krz", 60, 36, 1.3, 0], ["krz", 0, 130, 1.4, 0], ["krzL", 124, 32, 0.9, 0], ["krz", 16, 160, 1.1, 1], ["chata", 90, 180, 1.06], ["krzL", 2, 200, 0.72, 1], ["pomp", 24, 208, 0.95, 0], ["dzwonki", 152, 192, 0.8],
    // 2. góra, po obu stronach środkowego garbu drogi: owczarnia i kremowe drzewko
    ["krzL", 178, 48, 0.72, 2], ["krz", 292, 38, 0.8, 1], ["owczarnia", 238, 78, 0.84], ["dzwonki", 298, 82, 0.62],
    ["krz", 812, 38, 1, 1], ["drzewkoB", 762, 80, 0.98], ["krzJ", 722, 66, 0.66, 1], ["dzwonki", 796, 82, 0.75],
    // 3. prawa góra: trzy owce przy dużym oczku wodnym, za nimi płotek pastwiska
    ["krz", 958, 50, 1.7, 0], ["krz", 896, 30, 1.2, 0], ["krz", 972, 128, 1.4, 0], ["plotW", 880, 86, 0.9, 4],
    ["oczko", 880, 180, 1.6], ["owA", 838, 138, 1.12], ["owC", 922, 146, 1.32], ["owB", 918, 228, 1.05],
    ["pomp", 820, 217, 0.82, 1, , "r"], ["krzL", 958, 237, 0.7, 1, , "r"],
    // 4. prawa strona: spokojnie – tylko krzewy przy brzegu, żeby oczko i wielka owca miały wokół siebie miejsce
    ["krz", 976, 312, 1.1, 0], ["krzL", 944, 322, 0.62, 1], ["dzwonki", 918, 324, 0.7],
    // 5. prawy dół: wielka śpiąca owca – bohaterka mapy
    ["krz", 966, 392, 1.4, 0], ["krz", 962, 460, 1.5, 1], ["owca", 866, 506, 1.08], ["dzwonki", 748, 530, 0.7, 0, , "r"], ["krzL", 780, 536, 0.7, 2, , "r"], ["pomp", 926, 533, 1.1, 2, , "r"],
    // 6. lewa strona: wodopój z kładką
    ["kladka", 42, 302, 0.9], ["krz", 2, 350, 0.8, 1], ["owPas", 48, 356, 0.92], ["dzwonki", 14, 378, 0.85],
    // 7. środek: jedna śpiąca owieczka, echo bohaterki
    ["owD", 236, 400, 0.95], ["dzwonki", 268, 403, 0.6],
    // 8. dolny brzeg: niska rama – róg, kwiaty za płotkiem, grzybki
    ["krz", 4, 520, 1.3, 0], ["latarnia", 92, 518, 0.98], ["krzJ", 54, 534, 1, 2], ["pomp", 112, 537, 1, 0], ["krzL", 160, 539, 0.6, 0],
    ["krz", 244, 520, 0.75, 1], ["pomp", 290, 520, 0.95, 1], ["dzwonki", 324, 522, 0.95], ["pomp", 357, 521, 0.85, 2], ["plotW", 322, 538, 0.9, 15, , "r"], ["krzL", 412, 537, 0.66, 1],
    ["krzJ", 566, 532, 0.75, 3], ["grzybki", 614, 530, 0.92], ["krzL", 668, 537, 0.66, 2],
    // latarnie: para przy bramie (druga stoi w lewym dolnym rogu, pod drogą) i para po bokach bazy z myszką
    ["latarnia", 92, 410, 0.98], ["latarnia", 430, 278, 0.9], ["latarnia", 578, 281, 0.9],
  ],
  small: [[446, 44, 9, 1], [640, 262, 7, 1], [506, 404, 7, 1], [474, 520, 9, 1], [818, 352, 9, 1], [318, 262, 7, 1]],
  stones: [[214, 512, 0.8]],
};
// Trasa: brama z lewej na dole → wiatr „+” → zawijas → pionowo w górę przez gęstą chmurę „-” → trzy garby jak obłok → kaskada → dywanik → baza w środku mapy
function tpTrasa3() {
  const A = skyPath([[30, 445], [320, 445, ""], [470, 445, "+"], [584, 445, ""], ["loop", 44, 42, 1, ""], [755, 445, ""], [755, 385, ""], [755, 275, "-"], [755, 230, ""]]);
  A.push(...skyLuki([755, 230], [[755, 118, 655, 122, 634, 168], [616, 207, 582, 202, 574, 164], [552, 60, 408, 60, 386, 164], [378, 202, 344, 207, 326, 168], [305, 122, 200, 118, 200, 206]]));
  for (let i = 1; i <= 14; i++) {
    const u = i / 14;
    A.push([Math.round(10 * (200 - 7 * Math.sin(2 * Math.PI * u) * Math.sin(Math.PI * u))) / 10, Math.round(10 * (206 + 64 * u)) / 10, "b"]);
  }
  A.push(...skyLuki([200, 270], [[200, 292.7, 212, 304, 236, 304]]), [236, 304, ""], [494, 304, ""]);
  return A;
}
const TD_MAPA3 = Object.assign({}, TD_LEVELS[0], {
  id: "welna3",
  name: "Wełniana Dolina",
  sub: "W budowie · owieczki i kaskada",
  thumb: [866, 440, 230], // wycinek mapy na karcie wyboru: wielka śpiąca owca
  A: tpTrasa3(),
  gate: [30, 445],
  base: [494, 304],
  mouse: [540, 308],
  pads: [[480, 158], [688, 232], [276, 226], [626, 84], [334, 84], [394, 246], [330, 374], [450, 374], skyLoopHole([584, 445], [1, 0], 44, 42, 1), [826, 262], [140, 374]],
  senne: [[480, 158], [334, 84], [626, 84]], // kręgi przy sennych kafelkach: wieże strzelają o TD_SEN wolniej (każdy musi być też w pads)
  sky: { top: 1, deco: [], tp: TP_M3, styl: "hala", pal: {}, isles: [], small: [] },
  test: 1, // otwarta bez wygrywania poprzednich – usunąć przy dodawaniu do gry (krok 7)
});
if (/[?&]mapa3\b/.test(location.search)) TD_LEVELS.push(TD_MAPA3);
