// 24b_podwodna_mapy.js — Little Bean Defense: lista map (TD_LEVELS) z ukrytą starą mapą 1 i czapki-nagrody (TD_HATS).
// Mapy w osobnych plikach: 28v (1), 24d (2), 24f (3), 32 (4). Fale – 24h, zapis postępu – 24i.
// Trasy: punkty [x, y, rodzaj odcinka od poprzedniego punktu]
// "" zwykła droga, "s" schody między piętrami, "b" wodospad (szybko), "+" prąd z biegiem (szybciej), "-" prąd pod prąd (wolniej)
const TD_LEVELS = [
  // Podniebne Królestwo – STARA mapa 1, ukryta: widać ją tylko pod td/index.html?stara1, normalnie zastępuje ją „Wietrzna łąka” (28v),
  // która bierze stąd fale, monety i życia – nie kasować (plan docs/td_podniebne_krolestwo.md, wzór docs/ref_podniebne/mapa_wzor.webp).
  // Mapa 960×540 przesuwana palcem, własny wygląd nieba (look: "sky" – pliki 28_niebo_*). Trasa z zaokrąglonymi rogami
  // i dwoma zawijasami (skyPath w 24a): wejście po lewej → schody w górę → górny poziom (zawijas 1) → wodospad w dół →
  // środkowy poziom w lewo (wiatr „+”, chmura „-”) → schody w dół → dolny poziom (zawijas 2) → baza w prawym dolnym rogu.
  {
    id: "niebo1",
    name: "Podniebne wyspy",
    sub: "Łatwa · zawijasy i wodospad, 20 fal",
    w: 960,
    h: 540,
    look: "sky",
    thumb: [0.86, 0.2, 0.42], // wycinek obrazu tła na karcie wyboru (altana, sakura, wodospad) – tdLevelPic w 26e
    diff: 1,
    waves: 20,
    hpMul: 2.0,
    hpq: 0.045, // zdrowie rośnie szybciej po 9. fali (symulacja 22.12.2026)
    bossMul: 0.6,
    coins: 170,
    lives: 20,
    perWave: 1,
    winBonus: 5,
    mid: [],
    final: ["boss"],
    extra: { bal: 7, zaj: 11 }, // nowe stwory (24.12.2026)
    first: [2, 4, 6, 9],
    A: skyPath([
      [30, 290],
      [140, 290, ""],
      [140, 150, "s"],
      [260, 150, ""],
      ["loop", 36, 40, 1, ""], // zawijas 1 (krąg pod wieżę w środku: 300,59)
      [700, 150, ""],
      [700, 128, ""], // zygzak – droga przeskakuje o szerokość płyty
      [820, 128, ""],
      [820, 290, "b"], // wodospad
      [760, 290, ""],
      [560, 290, "+"], // z wiatrem – szybciej
      [480, 290, ""],
      [380, 290, "-"], // gęsta chmura – wolniej
      [300, 290, ""],
      [300, 460, "s"],
      [520, 460, ""],
      ["loop", 36, 40, 1, ""], // zawijas 2 (krąg w środku: 560,369)
      [680, 460, ""],
      [680, 440, ""], // zygzak
      [860, 440, ""],
    ]),
    gate: [30, 290],
    base: [896, 440],
    mouse: [940, 444],
    pads: [
      skyLoopHole([260, 150], [1, 0], 36, 40, 1), // w zawijasie 1
      skyLoopHole([520, 460], [1, 0], 36, 40, 1), // w zawijasie 2
      // wysepki między górnym a środkowym poziomem
      [240, 220],
      [420, 220],
      [580, 220],
      [720, 220],
      [905, 220],
      // wysepki między środkowym a dolnym
      [205, 398],
      [400, 382],
      [705, 382],
      [830, 382],
    ],
    // wyspy (28b): g – kształty wierzchu: ["r", x, y, szer, wys] zaokrąglony prostokąt, ["e", x, y, rx, ry] elipsa;
    // face – wysokość ściany skały, cone – długość skalnych sopli pod spodem. Wysepki pod kręgi poza wyspami dokłada 28b.
    sky: {
      // kilka osobnych wysp różnej wielkości i kształtu (droga przechodzi nad przerwami po kamiennych przęsłach – 28c);
      // pal: 1 – trochę cieplejsza trawa
      isles: [
        {
          g: [
            ["r", 100, 122, 250, 58],
            ["e", 300, 72, 70, 68],
            ["e", 190, 176, 46, 12],
          ],
          face: 24,
          cone: 58,
        },
        {
          g: [
            ["r", 404, 128, 196, 48],
            ["e", 480, 130, 52, 16],
            ["e", 560, 170, 40, 12],
          ],
          face: 20,
          cone: 42,
          pal: 1,
        },
        {
          g: [
            ["r", 652, 110, 220, 70],
            ["e", 712, 176, 44, 12],
            ["e", 830, 122, 48, 18],
          ],
          face: 27,
          cone: 64,
        },
        {
          g: [
            ["r", -60, 258, 236, 62],
            ["e", 60, 316, 60, 12],
          ],
          face: 22,
          cone: 46,
          pal: 1,
        },
        {
          g: [
            ["r", 268, 262, 220, 56],
            ["e", 330, 314, 50, 12],
          ],
          face: 22,
          cone: 48,
        },
        {
          g: [
            ["r", 552, 266, 316, 50],
            ["e", 700, 268, 70, 16],
            ["e", 800, 312, 52, 12],
          ],
          face: 19,
          cone: 52,
          pal: 1,
        },
        {
          g: [
            ["r", 268, 436, 186, 52],
            ["e", 330, 484, 46, 10],
          ],
          face: 22,
          cone: 42,
          pal: 1,
        },
        {
          g: [
            ["r", 496, 438, 250, 48],
            ["e", 560, 382, 70, 68],
          ],
          face: 24,
          cone: 54,
        },
        {
          g: [
            ["r", 792, 428, 240, 64],
            ["e", 905, 430, 60, 18],
          ],
          face: 27,
          cone: 46,
          pal: 1,
        },
        // wysepki ozdobne bez drogi (krok 3C): D – altana u góry, J – ruiny w lewym dolnym rogu, obok malutka z flagą
        {
          g: [
            ["e", 602, 78, 48, 13],
            ["e", 572, 75, 16, 8],
          ],
          face: 12,
          cone: 30,
          pal: 1,
        },
        {
          g: [
            ["e", 92, 462, 66, 15],
            ["e", 140, 466, 20, 9],
          ],
          face: 14,
          cone: 36,
        },
        { g: [["e", 186, 486, 18, 7]], face: 9, cone: 20, pal: 1 },
      ],
      // kostka brukowa na drodze (28c – skySlabs): koła [x, y, promień] – oba zawijasy (droga kręci i krzyżuje się sama ze sobą)
      cobble: [
        [300, 76, 66],
        [560, 386, 66],
      ],
      // ozdoby (28e, 28f): t – rodzaj, x, y – punkt na ziemi, s – wariacja wielkości, v – wariant, m – lustro, L: 1 – przed drogą.
      // Sceny wg planu kompozycji (docs/ref_podniebne/plan_ozdob_3C.png). Kolejność = od tyłu do przodu.
      deco: [
        // A – brama wejścia: krzaki za łukiem, łubiny z lewej, stokrotki z prawej przed bramą
        { t: "bush", x: 16, y: 268, s: 0.8, v: 1 },
        { t: "bush", x: 48, y: 266, s: 0.9 },
        { t: "lupin", x: 6, y: 274, s: 0.9 },
        { t: "bush", x: 96, y: 267, s: 0.6, v: 3 },
        { t: "daisies", x: 72, y: 272, s: 0.8 },
        { t: "daisies", x: 58, y: 316, s: 0.9, L: 1 },
        { t: "daisies", x: 104, y: 313, s: 0.7, v: 1, L: 1 },
        // B – wyspa z zawijasem 1: duża sakura po lewej od pętli, wiatraczek na lewym brzegu, łubiny przy krawędzi.
        // Sakura, krzak i łubiny przy pętli – L: 1 (przed drogą): stoją bliżej niż ukos pętli za nimi, więc korona zasłania drogę
        { t: "bush", x: 172, y: 130, s: 0.7 },
        { t: "bush", x: 244, y: 131, s: 0.75, v: 1, L: 1 },
        { t: "sakura", x: 208, y: 133, s: 1.25, L: 1 },
        { t: "lupin", x: 236, y: 134, s: 0.75, v: 2, L: 1 },
        { t: "pinwheel", x: 110, y: 132, s: 0.9 },
        { t: "lupin", x: 116, y: 170, s: 0.8 },
        { t: "daisies", x: 190, y: 178, s: 0.8, L: 1 },
        // I – baza: kępy kryształów za łukiem (pasują do kryształowej bazy, przysłaniają kopułę z obrazu tła)
        { t: "crystals", x: 878, y: 415, s: 0.8 },
        { t: "crystals", x: 918, y: 413, s: 1, m: 1 },
        // I – baza: krzaki za łukiem, kryształki po bokach, łubiny z prawej, stokrotki z przodu
        { t: "bush", x: 858, y: 421, s: 0.75, v: 3 },
        { t: "bush", x: 938, y: 420, s: 0.8, v: 1 },
        { t: "lupin", x: 954, y: 426, s: 0.85, v: 2 },
        { t: "crystals", x: 838, y: 484, s: 0.5, L: 1 },
        { t: "daisies", x: 870, y: 478, s: 0.9, L: 1 },
        { t: "daisies", x: 912, y: 482, s: 0.8, v: 1, L: 1 },
        { t: "crystals", x: 946, y: 478, s: 0.55, m: 1, L: 1 },
        // C – górna środkowa wyspa: krzaki z tyłu, ruiny dwóch łuków za drogą, stokrotki u stóp
        { t: "bush", x: 440, y: 129, s: 0.7, v: 1 },
        { t: "bush", x: 522, y: 128, s: 0.75, v: 3 },
        { t: "ruin0", x: 482, y: 131 },
        { t: "daisies", x: 452, y: 133, s: 0.7 },
        { t: "daisies", x: 512, y: 134, s: 0.75, v: 1 },
        // F – wyspa z wiatrem: 2 wiatraczki i chorągiewki za drogą (między wysepkami kręgów), kępy trawy pod drogą;
        // wiatraczki kręcą się, chorągiewki powiewają (dyn: 1 – rysowane co klatkę, przy CALM stoją)
        { t: "flag", x: 622, y: 271, s: 0.85, v: 1, dyn: 1 },
        { t: "pinwheel", x: 652, y: 272, s: 0.72, v: 1, dyn: 1 },
        { t: "flag", x: 688, y: 266, s: 0.9, v: 2, dyn: 1 },
        { t: "pinwheel", x: 776, y: 272, s: 0.77, v: 3, dyn: 1 },
        { t: "flag", x: 756, y: 270, s: 0.8, v: 3, dyn: 1 },
        { t: "grass", x: 590, y: 311, s: 1.5, L: 1 },
        { t: "grass", x: 648, y: 314, s: 1.5, v: 1, L: 1 },
        { t: "grass", x: 722, y: 312, s: 1.5, L: 1 },
        { t: "grass", x: 794, y: 318, s: 1.5, v: 1, L: 1 },
        // G – zakręt schodów (dolna lewa wyspa): krzak i łubiny przy pionowej drodze (przed jej wyższą częścią)
        { t: "bush", x: 330, y: 443, s: 0.7, v: 3, L: 1 },
        { t: "lupin", x: 352, y: 444, s: 0.85, L: 1 },
        // H – zawijas 2: mała sakura z lewej strony pętli (przed ukosem za nią), stokrotki pod drogą
        { t: "sakura", x: 506, y: 443, s: 0.75, v: 1, L: 1 },
        { t: "daisies", x: 604, y: 481, s: 0.8, L: 1 },
        { t: "daisies", x: 702, y: 480, s: 0.7, v: 1, L: 1 },
        // D – wysepka ozdobna u góry (bez drogi): altana z kopułą i żółta flaga
        { t: "bush", x: 572, y: 70, s: 0.6, v: 1 },
        { t: "gazebo", x: 600, y: 74, s: 0.62 },
        { t: "flag", x: 632, y: 78, s: 0.7, v: 2 },
        { t: "daisies", x: 582, y: 86, s: 0.6, v: 1 },
        // E – lewy górny róg nieba: balon (kołysze się – dyn)
        { t: "balloon", x: 46, y: 66, s: 0.75, dyn: 1 },
        // J – lewy dolny róg: wysepka z ruinami łuków i krzakiem, obok malutka wysepka z żółtą flagą
        { t: "bush", x: 58, y: 452, s: 0.65, v: 3 },
        { t: "ruin0", x: 92, y: 458, s: 0.7 },
        { t: "bush", x: 128, y: 462, s: 0.55 },
        { t: "daisies", x: 80, y: 470, s: 0.6 },
        { t: "flag", x: 186, y: 484, s: 0.65, v: 1 },
        { t: "bush", x: 38, y: 463, s: 0.5, v: 1 },
        { t: "grass", x: 56, y: 474, s: 1.4 },
        { t: "grass", x: 148, y: 472, s: 1.4, v: 1 },
        { t: "daisies", x: 140, y: 466, s: 0.5, v: 1 },
        // K – prawa górna wyspa (przy wodospadzie): łubiny i krzak za zakrętem drogi, z przodu krzak i stokrotki
        { t: "lupin", x: 662, y: 134, s: 0.75, v: 2 },
        { t: "bush", x: 680, y: 135, s: 0.55, v: 3, L: 1 },
        { t: "bush", x: 856, y: 150, s: 0.6, v: 1 },
        { t: "daisies", x: 734, y: 171, s: 0.7, L: 1 },
        { t: "bush", x: 764, y: 175, s: 0.6, L: 1 },
        { t: "daisies", x: 794, y: 174, s: 0.6, v: 1, L: 1 },
      ],
    },
    seed: 11,
  },
  TD_MAPA2, // mapa 2 (24d, widok 3/4)
];
// Nagrody-czapki: [poziom, warunek] – "win" pierwsza wygrana, "perf" wygrana bez utraty życia
const TD_HATS = [{ lv: 0, k: "win", id: "rozgwiazda" }];
