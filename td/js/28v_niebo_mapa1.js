// 28v_niebo_mapa1.js — Little Bean Defense, nowa mapa 1 „Wietrzna łąka” (stara nazywała się „Podniebne wyspy”) w widoku 3/4 (jedno duże pole, styl laka – zieleń pierwotnej mapy 1): układ, trasa, kręgi.
// Mapa domyślna od lbd-0.9.29. Stara mapa 1 (24b) jest ukryta, nie skasowana: działa pod adresem td/index.html?stara1.
// Opis pól układu – w 24d (TP_M2); zasady wyglądu – docs/zasady_grafiki_map.md. Fale i monety jak w starej mapie, zdrowie stworów (hpMul) własne.
const TP_M1 = {
  rim: [[-70, 330], [-70, 200], [-20, 92], [10, 40], [56, 16], [150, 14], [290, 4], [430, 16], [580, 6], [720, 16], [830, 8], [930, 16], [986, 40], [1012, 100], [1032, 210], [1026, 330], [1010, 400], [1014, 470], [966, 530], [840, 538], [690, 532], [540, 542], [400, 536], [240, 546], [100, 542], [-70, 552]],
  kask: [106, 203, 796, 146],
  zycie: [["motyl", 262, 398, 26, 14, 0], ["motyl", 500, 146, 24, 9, 2], ["motyl", 866, 296, 18, 9, 1]],
  kryte: [0, 100, 960, 505],
  w: 42,
  bed: [
    [[0, 30, 84], [60, 10, 62], [120, -4, 44], [-4, 120, 74], [50, 170, 60], [-20, 200, 50]],
    [[968, 30, 84], [910, 6, 56], [980, 130, 66], [930, 180, 50], [985, 220, 52]],
    [[-10, 400, 74], [-10, 500, 92], [90, 500, 88], [190, 510, 80], [276, 536, 48], [330, 550, 30]],
    [[985, 540, 88], [900, 540, 70], [810, 536, 72], [736, 548, 44], [690, 556, 26]],
    [[660, 420, 26], [676, 432, 18]],
  ],
  big: [
    // 1. lewy dolny róg: wielki wiatrak – bohater mapy; tulipany rosną za nim, więc wieża, śmigi i krzew mogą je zasłaniać
    ["krz", 4, 388, 1.6, 0], ["krz", 0, 446, 1.7, 0], ["krz", 60, 440, 1.3, 0], ["ozTulipany", 172, 434, 1, 0, 0, "r"], ["krz", 246, 480, 1.05, 0, 0, "r"], ["krz", 112, 468, 1.1, 0, 0, "r"], ["ozWiatrak", 172, 492, 1.28, 0, 0, "r"], ["krz", 40, 500, 1.6, 1, 0, "r"], ["krz", 96, 512, 1.2, 1, 0, "r"], ["krz", 254, 516, 1, 1, 0, "r"], // "r" – warstwa ruchoma, żeby tulipany mogły się kłaść za wieżą
    ["ozPiwonie", 112, 527, 1.4, 1, 0, "r"], ["krz", 62, 533, 0.95, 2, 0, "r"], ["krz", 14, 536, 1.1, 2, 0, "r"], ["ozPiwonie", 230, 531, 1.4, 0, 0, "r"], ["krz", 284, 535, 0.8, 2, 0, "r"], ["krz", 326, 538, 0.5, 2],
    // 2. prawy górny róg: balon na uwięzi
    ["krz", 958, 50, 1.7, 0], ["krz", 896, 30, 1.2, 0], ["krz", 968, 118, 1.5, 0], ["ozBalon", 914, 188, 0.94], ["krz", 968, 204, 1.2, 1], ["krz", 958, 236, 0.9, 2], ["ozPiwonie", 890, 216, 0.95, 1],
    // 3. lewy górny róg: sakura
    ["krz", 0, 60, 1.6, 0], ["krz", 60, 34, 1.3, 0], ["krz", 118, 22, 0.8, 1], ["krz", 0, 130, 1.4, 1], ["ozDrzewo", 40, 176, 1.12], ["krz", 6, 194, 1, 2], ["ozPiwonie", 80, 188, 0.95, 0],
    // 4. prawy dolny róg: kamienny łuk w kwiatach, obok jedna kępa kryształów (z dala od myszki)
    ["krz", 962, 496, 1.3, 0], ["ozLuk", 818, 512, 1.16], ["ozKrysztaly", 926, 514, 1.1], ["krz", 956, 536, 0.95, 2], ["krz", 902, 537, 0.55, 2], ["krz", 728, 528, 0.85, 1], ["ozPiwonie", 766, 533, 1.15, 1], ["krz", 698, 534, 0.55, 2], ["krz", 872, 538, 0.5, 2],
    // górny brzeg: dwa nierówne odcinki płotka z girlandą, krzewy coraz niższe ku środkowi, między nimi polana ze stokrotkami
    ["ozPlotek", 212, 42, 1, 4], ["krz", 284, 42, 1, 1], ["krz", 326, 43, 0.55, 2], ["krz", 146, 42, 0.7, 2],
    ["ozPlotek", 680, 42, 1, 10], ["krz", 540, 43, 0.75, 2], ["krz", 822, 40, 0.85, 1],
    // wiatraczki na obu końcach płyt wiatru
    ["ozWiatraczek", 630, 211, 1], ["ozWiatraczek", 718, 211, 0.86],
    // środek: małe echo kryształów w zakolu drogi, latarenki parami przy bramie i bazie
    ["ozKrysztaly", 662, 424, 0.72],
    ["ozLatarnia", 92, 242, 0.92], ["ozLatarnia", 92, 336, 0.92], ["ozLatarnia", 746, 357, 0.92], ["ozLatarnia", 746, 450, 0.92],
  ],
  small: [[432, 44, 11, 1], [500, 158, 9, -1], [446, 294, 9, 1], [852, 300, 9, 1], [446, 514, 11, 1]], // pięć większych kępek stokrotek
  stones: [[262, 306, 0.9], [560, 518, 0.8]],
};
const TD_MAPA1N = Object.assign({}, TD_LEVELS[0], {
  id: "laka1",
  name: "Wietrzna łąka",
  thumb: [196, 420, 236], // wycinek mapy na karcie wyboru: wiatrak i tulipany [środek x, y, bok]
  hpMul: 3.1, // 2,8 przed kartami i krótszymi falami (0.9.88), 1,9 przed mocami wież (0.9.85), 1,8 przed nowymi kręgami (0.9.78), 1,55 przed większym zasięgiem wież (0.9.45), 1,75 przed Balonikami i Zającami; symulacja 24.12.2026: przeciętny gracz wygrywa każdą obroną z wieżami strzelającymi, początkujący zwykle też
  // Ten sam przebieg co w starej mapie: wejście z lewej, zawijas, wodospad, wiatr, gęsta chmura, drugi zawijas, baza po prawej.
  A: tpWygnij(skyPath([[30, 280], [130, 280, ""], [130, 88, ""], [230, 88, ""], ["loop", 44, 46, -1, ""], [830, 88, ""], [830, 205, "b"], [830, 240, ""], [780, 240, ""], [610, 240, "+"], [560, 240, ""], [450, 240, "-"], [400, 240, ""], [400, 468, ""], [520, 468, ""], ["loop", 44, 46, 1, ""], [700, 468, ""], [700, 392, ""], [880, 392, ""]])),
  gate: [30, 280],
  base: [896, 392],
  mouse: [940, 430],
  pads: [skyLoopHole([230, 88], [1, 0], 44, 46, -1), skyLoopHole([520, 468], [1, 0], 44, 46, 1), [181, 172], [382, 174], [572, 168], [674, 166], [762, 180], [466, 306], [480, 398], [656, 322], [784, 322]],
  zjaw: "podmuch", // zjawisko mapy (35)
  chmura: [466, 306], // krąg pod gęstą chmurą (24g)
  sky: { top: 1, ramka: [[1010, 130, 80, 0.7], [-40, 140, 60, 0.75]], deco: [], tp: TP_M1, styl: "laka", pal: {}, isles: [], small: [] },
});
if (!/[?&]stara1\b/.test(location.search)) TD_LEVELS[0] = TD_MAPA1N;
