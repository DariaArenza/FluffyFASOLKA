// 24b_podwodna_mapy.js — Podwodna twierdza, dane cz. 2: pięć map (TD_LEVELS), czapki-nagrody (TD_HATS), fale (tdWave, TD_THEMES,
// bossowie tdBossCount/tdCrowdBoss, premia tdWaveBonus) i zapis postępu TDS. Cz. 1 (paleta, wieże, wrogowie) – 24_podwodna_dane.js.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Trasy: punkty [x, y, rodzaj odcinka od poprzedniego punktu]
// "" zwykła droga, "s" schody między piętrami, "b" kolumna bąbelków (szybko), "+" prąd z biegiem (szybciej), "-" prąd pod prąd (wolniej)
const TD_LEVELS = [
  // Podniebne Królestwo – mapa 1 (plan docs/td_podniebne_krolestwo.md, wzór docs/ref_podniebne/mapa_wzor.webp).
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
    diff: 1,
    waves: 20,
    hpMul: 2.0,
    bossMul: 0.6,
    coins: 170,
    lives: 20,
    perWave: 1,
    winBonus: 5,
    mid: [],
    final: ["boss"],
    first: [2, 4, 6, 3, 5, 6, 9, 12, 14, 8],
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
    B: null,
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
        { g: [["r", 100, 122, 250, 58], ["e", 300, 72, 70, 68], ["e", 190, 176, 46, 12]], face: 24, cone: 58 },
        { g: [["r", 404, 128, 196, 48], ["e", 480, 130, 52, 16], ["e", 560, 170, 40, 12]], face: 20, cone: 42, pal: 1 },
        { g: [["r", 652, 110, 220, 70], ["e", 712, 176, 44, 12], ["e", 830, 122, 48, 18]], face: 27, cone: 64 },
        { g: [["r", -60, 258, 236, 62], ["e", 60, 316, 60, 12]], face: 22, cone: 46, pal: 1 },
        { g: [["r", 268, 262, 220, 56], ["e", 330, 314, 50, 12]], face: 22, cone: 48 },
        { g: [["r", 552, 266, 316, 50], ["e", 700, 268, 70, 16], ["e", 800, 312, 52, 12]], face: 19, cone: 52, pal: 1 },
        { g: [["r", 268, 436, 186, 52], ["e", 330, 484, 46, 10]], face: 22, cone: 42, pal: 1 },
        { g: [["r", 496, 438, 250, 48], ["e", 560, 382, 70, 68]], face: 24, cone: 54 },
        { g: [["r", 792, 428, 240, 64], ["e", 905, 430, 60, 18]], face: 27, cone: 46, pal: 1 },
        // wysepki ozdobne bez drogi (krok 3C): D – altana u góry, J – ruiny w lewym dolnym rogu, obok malutka z flagą
        { g: [["e", 602, 78, 48, 13], ["e", 572, 75, 16, 8]], face: 12, cone: 30, pal: 1 },
        { g: [["e", 92, 462, 66, 15], ["e", 140, 466, 20, 9]], face: 14, cone: 36 },
        { g: [["e", 186, 486, 18, 7]], face: 9, cone: 20, pal: 1 },
      ],
      // ozdoby (28e, 28f): t – rodzaj, x, y – punkt na ziemi, s – wariacja wielkości, v – wariant, m – lustro, L: 1 – przed drogą.
      // Sceny wg planu kompozycji (docs/td_podniebne_krolestwo.md, krok 3C). Kolejność = od tyłu do przodu.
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
    algae: [],
    mines: [],
    crys: [],
    jam: null,
    ruins: null,
    seed: 11,
  },
  {
    id: "ruiny",
    name: "Stare ruiny",
    sub: "Średnia · prądy, skróty, boss w połowie",
    diff: 2,
    waves: 25,
    hpMul: 1.8,
    bossMul: 0.7,
    coins: 170,
    lives: 20,
    perWave: 2,
    winBonus: 12,
    mid: [[13, "boss"]],
    final: ["boss"],
    first: [2, 3, 5, 4, 5, 6, 8, 10, 12, 7],
    A: [
      [338, 548],
      [200, 548, ""],
      [60, 548, "+"],
      [60, 438, "s"],
      [300, 438, ""],
      [300, 328, "s"],
      [180, 328, ""],
      [180, 218, "b"],
      [300, 218, ""],
      [300, 118, "s"],
      [214, 118, ""],
    ],
    B: [
      [338, 548],
      [200, 548, ""],
      [60, 548, "+"],
      [60, 438, "s"],
      [300, 438, ""],
      [300, 328, "s"],
      [180, 328, ""],
      [60, 328, "-"],
      [60, 218, "s"],
      [180, 218, ""],
      [300, 218, ""],
      [300, 118, "s"],
      [214, 118, ""],
    ],
    bands: [
      [30, 400, 548],
      [30, 330, 438],
      [30, 330, 328],
      [30, 330, 218],
      [60, 330, 118],
    ],
    gate: [338, 548],
    base: [180, 118],
    mouse: [118, 118],
    pads: [
      [150, 493],
      [250, 493],
      [90, 383],
      [170, 383],
      [110, 273],
      [250, 273],
      [120, 163],
      [220, 163],
      // nowe kręgi (więcej miejsca na wieże)
      [308, 493],
      [40, 383],
      [318, 273],
      [42, 163],
    ],
    algae: [{ x: 180, y: 438, pad: [200, 493] }],
    mines: [
      [240, 438],
      [120, 218],
    ],
    crys: [],
    jam: { x: 250, y: 383 },
    ruins: { x: 120, y: 328, door: 160 },
    vista: "temple", // wielki widok w tle (26k)
    deco: { coral: 0.8, kelp: 0.6, ruin: 1.4, crys: 0.4, misc: 0.9, pebble: 1.2, cbush: 1, pstar: 0.7, props: { amph: 1.1, cap: 0.9, tile: 0.8, tri: 0.5, statue: 0.6 }, gap: 0.5, scale: 1.15, hcap: 18 },
    seed: 23,
  },
  {
    id: "glebina",
    name: "Głębina",
    sub: "Trudna · trzy wysokości, dwa bossy",
    diff: 3,
    waves: 30,
    hpMul: 2.0,
    bossMul: 1,
    coins: 170,
    lives: 20,
    perWave: 3,
    winBonus: 25,
    mid: [[15, "boss"]],
    final: ["boss"],
    first: [2, 3, 4, 3, 4, 5, 7, 9, 10, 6],
    A: [
      [22, 548],
      [180, 548, "+"],
      [180, 438, "b"],
      [300, 438, ""],
      [300, 328, "s"],
      [60, 328, "+"],
      [60, 218, "b"],
      [300, 218, ""],
      [300, 118, "s"],
      [214, 118, ""],
    ],
    B: [
      [22, 548],
      [180, 548, "+"],
      [300, 548, "-"],
      [300, 438, "s"],
      [155, 438, "-"],
      [155, 328, "s"],
      [60, 328, "+"],
      [60, 218, "b"],
      [300, 218, ""],
      [300, 118, "s"],
      [214, 118, ""],
    ],
    bands: [
      [-40, 330, 548],
      [30, 330, 438],
      [30, 330, 328],
      [30, 330, 218],
      [60, 330, 118],
    ],
    gate: [22, 548],
    base: [180, 118],
    mouse: [118, 118],
    pads: [
      [90, 493],
      [245, 493],
      [110, 383],
      [200, 383],
      [130, 273],
      [270, 273],
      [120, 163],
      [220, 163],
      // nowe kręgi (więcej miejsca na wieże)
      [42, 383],
      [318, 273],
    ],
    algae: [
      { x: 240, y: 438, pad: [135, 493] },
      { x: 150, y: 218, pad: [40, 163] },
    ],
    mines: [
      [110, 548],
      [240, 328],
      [190, 218],
    ],
    crys: [],
    jam: { x: 200, y: 273 },
    ruins: { x: 240, y: 548, door: 196 },
    vista: "angler", // wielki widok w tle (26k)
    deco: { coral: 0.9, kelp: 0.9, ruin: 0.7, crys: 1, gcrys: 0.7, misc: 0.9, pebble: 1, cbush: 1, pstar: 0.5, props: { glowm: 1.1, lure: 0.7, geode: 0.9, pods: 0.9, jelly: 0.5 }, gap: 0.5, scale: 1.15, hcap: 18 },
    seed: 37,
  },
  {
    id: "las",
    name: "Las wodorostów",
    sub: "Bardzo trudna · gęste algi, Kraken",
    diff: 4,
    waves: 35,
    hpMul: 2.1,
    hpq: 0.022,
    bossMul: 1,
    coins: 170,
    lives: 20,
    perWave: 3,
    winBonus: 40,
    mid: [
      [12, "boss"],
      [24, "boss"],
    ],
    final: ["kraken"],
    first: [2, 3, 4, 3, 3, 5, 5, 7, 8, 4],
    A: [
      [338, 548],
      [200, 548, ""],
      [60, 548, "+"],
      [60, 438, "s"],
      [180, 438, ""],
      [180, 328, "b"],
      [300, 328, ""],
      [300, 218, "s"],
      [60, 218, "-"],
      [60, 118, "s"],
      [146, 118, ""],
    ],
    B: null,
    bands: [
      [30, 400, 548],
      [30, 330, 438],
      [30, 330, 328],
      [30, 330, 218],
      [30, 300, 118],
    ],
    gate: [338, 548],
    base: [180, 118],
    mouse: [236, 118],
    pads: [
      [130, 493],
      [250, 493],
      [100, 383],
      [250, 383],
      [130, 273],
      [230, 273],
      [110, 163],
      [250, 163],
      // nowe kręgi (więcej miejsca na wieże)
      [308, 493],
      [318, 383],
      [180, 273],
      [318, 163],
    ],
    algae: [
      { x: 200, y: 548, pad: [190, 493] },
      { x: 120, y: 438, pad: [40, 383] },
      { x: 240, y: 218, pad: [180, 163] },
    ],
    mines: [
      [240, 328],
      [130, 218],
    ],
    crys: [],
    jam: { x: 44, y: 273 },
    ruins: null,
    vista: "kelp", // wielki widok w tle (26k)
    deco: { coral: 0.6, kelp: 2, ruin: 0.3, crys: 0.4, misc: 0.9, pebble: 0.9, cbush: 0.9, pstar: 0.7, props: { moss: 0.9, bulb: 0.8, log: 0.8, snail: 0.9, lettuce: 1 }, gap: 0.5, scale: 1.15, hcap: 18 },
    seed: 51,
  },
  {
    id: "row",
    name: "Rów krakena",
    sub: "Mistrzowska · 40 fal, dwa krakeny",
    diff: 5,
    waves: 40,
    hpMul: 2.2,
    hpq: 0.0245,
    bossMul: 1,
    coins: 170,
    lives: 20,
    perWave: 4,
    winBonus: 60,
    mid: [
      [14, "boss"],
      [27, "kraken"],
    ],
    final: ["kraken", "boss"],
    first: [2, 2, 3, 2, 3, 4, 4, 6, 6, 3],
    A: [
      [338, 548],
      [180, 548, ""],
      [180, 438, "b"],
      [60, 438, "+"],
      [60, 328, "s"],
      [300, 328, "-"],
      [300, 218, "s"],
      [120, 218, ""],
      [120, 118, "b"],
      [180, 118, ""],
    ],
    B: null,
    bands: [
      [30, 400, 548],
      [30, 330, 438],
      [30, 330, 328],
      [30, 330, 218],
      [60, 330, 118],
    ],
    gate: [338, 548],
    base: [214, 118],
    mouse: [270, 118],
    pads: [
      [100, 493],
      [260, 493],
      [130, 383],
      [240, 383],
      [110, 273],
      [220, 273],
      [200, 163],
      [280, 163],
      // nowe kręgi (więcej miejsca na wieże)
      [308, 493],
      [185, 383],
      [165, 273],
      [42, 163],
    ],
    algae: [
      { x: 260, y: 548, pad: [40, 493] },
      { x: 180, y: 328, pad: [40, 273] },
    ],
    mines: [
      [240, 548],
      [120, 438],
      [240, 328],
      [230, 218],
    ],
    crys: [],
    jam: { x: 312, y: 383 },
    ruins: null,
    vista: "kraken", // wielki widok w tle (26k)
    deco: { coral: 0.9, kelp: 0.5, ruin: 0.8, crys: 1.2, gcrys: 0.6, misc: 0.9, pebble: 1.1, cbush: 1.1, pstar: 0.4, props: { bone: 0.8, tent: 0.7, eggs: 0.9, spike: 0.8, skull: 0.7 }, gap: 0.5, scale: 1.15, hcap: 18 },
    seed: 67,
  },
  {
    // Zatopiony statek kapitana Prozura: trasa z desek pokładu, wrak w tle, maszt z flagą, skrzynie skarbów (chests)
    id: "wrak",
    name: "Podwodny Skarb Prozura",
    sub: "Trudna · wrak statku i skrzynie skarbów",
    diff: 3,
    req: 2, // odblokowuje ją wygrana na mapie 3 (Głębina), a nie poprzednia na liście
    waves: 30,
    hpMul: 2.0,
    bossMul: 1,
    coins: 170,
    lives: 20,
    perWave: 3,
    winBonus: 30,
    mid: [[15, "boss"]],
    final: ["boss"],
    first: [2, 3, 4, 3, 4, 5, 7, 9, 10, 6],
    A: [
      [326, 548],
      [120, 548, ""],
      [120, 438, "s"],
      [300, 438, "+"],
      [300, 328, "s"],
      [60, 328, ""],
      [60, 218, "s"],
      [240, 218, "-"],
      [240, 118, "b"],
      [150, 118, ""],
    ],
    B: null,
    bands: [
      [30, 400, 548],
      [30, 330, 438],
      [30, 330, 328],
      [30, 330, 218],
      [30, 300, 118],
    ],
    gate: [326, 548], // brama cała na ekranie (przy 338 wystawała za prawą krawędź)
    base: [116, 118],
    mouse: [62, 118],
    pads: [
      [50, 493],
      [190, 493],
      [270, 493],
      [70, 383],
      [160, 383],
      [240, 383],
      [130, 273],
      [230, 273],
      [175, 163],
      [305, 163],
      // dodatkowe kręgi
      [334, 383],
      [45, 163],
      [108, 163],
    ],
    algae: [{ x: 250, y: 328, pad: [310, 273] }],
    mines: [
      [200, 548],
      [150, 218],
    ],
    crys: [],
    // skrzynie kapitana Prozura: [x, y] na podeście obok trasy; otwierane za darmo, w środku TD_CHEST◆ energii
    chests: [
      [80, 548], // przesunięta w prawo, z dala od przycisku z lunetą
      [295, 218],
    ],
    jam: null,
    ruins: null,
    bg: "img/tlo_podwodna_wrak.webp", // obraz z referencji w tle (35% krycia – tdPzBG w 26h)
    look: "pz", // własny wygląd: tło z obrazem, złoty piasek, trasa z desek pokładu, mosiężne wieże, łuk z kryształem (26h)
    flag: [282, 118], // maszt z flagą z muszlą na górnym podeście
    // gęste ozdoby: korale, wodorosty i złote kryściały, pirackie drobiazgi z wraku (wreck – 26g), mało drobiazgów (gap – odstęp, misc – drobne ozdoby, worms – rurkowce, scale – wielkość; pebble/cbush/pstar – 26h)
    deco: { coral: 1.1, kelp: 0.5, ruin: 0, crys: 0, gcrys: 0.9, misc: 0.9, worms: 0, pebble: 1.2, cbush: 1.4, pstar: 1, pcoin: 1.1, wreck: 0.8, gap: 0.5, scale: 1.15, hcap: 18 },
    seed: 83,
  },
];
// Nagrody-czapki: [poziom, warunek] – "win" pierwsza wygrana, "perf" wygrana bez utraty życia
const TD_HATS = [
  { lv: 0, k: "win", id: "rozgwiazda" },
  { lv: 1, k: "win", id: "muszla" },
  { lv: 1, k: "perf", id: "meduzka" },
  { lv: 2, k: "win", id: "nurek" },
  { lv: 2, k: "perf", id: "perla" },
  { lv: 3, k: "win", id: "td_las" },
  { lv: 4, k: "win", id: "td_kraken" },
  { lv: 4, k: "perf", id: "td_atrament" },
  { lv: 5, k: "win", id: "td_prozur" },
  { lv: 5, k: "perf", id: "td_doblon" },
];
// Prosty, powtarzalny generator liczb losowych (dekoracje i kolejność fal są zawsze takie same)
function tdRng(t) {
  let l = t >>> 0 || 1;
  return () => ((l = (1664525 * l + 1013904223) >>> 0), l / 4294967296);
}
// first: [od której fali rozdymki, meduzy, płaszczki, kraby, węgorze, koniki morskie, ośmiornice, żółwie, rekiny, raki pustelniki]
// mid: [[fala, boss]] – bossowie w środku mapy; final: bossowie ostatniej fali.
// Co 5. fala jest specjalna (TD_THEMES): więcej stworów jednego rodzaju.
const TD_THEMES = ["Ławica!", "Pancerna fala!", "Szybka fala!", "Fala atramentu!"];
// Fala n (0..N-1) poziomu L → lista [rodzaj, odstęp w s przed pojawieniem się]; out.theme – nazwa fali specjalnej
// Ilu bossów płynie w fali w (licząc od 1): od TD_BOSS_FROM co TD_BOSS_EVERY fal, za każdym razem o jednego więcej (do TD_BOSS_MAX).
// Na końcu mapy (ostatnie TD_BOSS_END fal przed ostatnią) bossowie płyną w każdej fali: o jednego mniej niż w ostatniej fali z bossami.
// Ostatnia fala ma swoich bossów (final) i dodatkowych słabszych (TD_BOSS_FINAL), więc tu się nie liczy.
const TD_BOSS_FROM = 10,
  TD_BOSS_EVERY = 3,
  TD_BOSS_MAX = 4, // najwyżej tylu bossów naraz
  TD_BOSS_END = 5, // tyle fal przed ostatnią to „finał” – bossowie w każdej fali
  TD_BOSS_FINAL = [1, 2, 2, 3, 3], // dodatkowi (słabsi) bossowie w ostatniej fali każdej mapy
  TD_BOSS_WEAK = 0.55, // dodatkowi bossowie (drugi i kolejni w fali) mają tyle zdrowia co pełny boss
  // od TD_CROWD_FROM fali (bez ostatniej) słabsi bossowie płyną też w tłumie zwykłych stworów:
  // 1 + co TD_CROWD_EVERY fal jeszcze jeden, najwyżej TD_CROWD_MAX, każdy z TD_CROWD_HP zdrowia pełnego bossa
  TD_CROWD_FROM = 20,
  TD_CROWD_EVERY = 6,
  TD_CROWD_MAX = 3,
  TD_CROWD_HP = 0.45;
function tdCrowdBoss(L, w) {
  return w >= TD_CROWD_FROM && w < L.waves ? Math.min(TD_CROWD_MAX, 1 + Math.floor((w - TD_CROWD_FROM) / TD_CROWD_EVERY)) : 0;
}
// Premia za falę: do połowy mapy +6 za każdą falę, potem tylko +2
function tdWaveBonus(L, w) {
  const h = Math.floor(L.waves / 2);
  return 25 + 6 * Math.min(w, h) + 2 * Math.max(0, w - h);
}
function tdBossCount(L, w) {
  if (w < TD_BOSS_FROM || w >= L.waves) return 0;
  const n = Math.floor((w - TD_BOSS_FROM) / TD_BOSS_EVERY) + 1; // bossowie ostatniej (lub tej) fali z bossami
  if ((w - TD_BOSS_FROM) % TD_BOSS_EVERY === 0) return Math.min(TD_BOSS_MAX, n);
  return w >= L.waves - TD_BOSS_END ? Math.max(1, Math.min(TD_BOSS_MAX, n) - 1) : 0;
}
function tdWave(L, n) {
  const w = n + 1,
    li = Math.min(2, L.diff - 1),
    last = w === L.waves,
    groups = [],
    F = L.first,
    // po 12. fali liczba stworów rośnie wolniej (za to mają więcej zdrowia – tdHpMul)
    ew = w <= 12 ? w : 12 + (w - 12) * 0.3,
    cnt = (from, step, extra) => (from && w >= from ? Math.max(1, Math.floor((ew - from) / step) + 1) + extra : 0),
    theme = w % 5 === 0 && !last ? (w / 5 - 1) % TD_THEMES.length : -1,
    fishG = 1 + Math.floor(ew / 2),
    fishN = 5 + (w > 4 ? li + 1 : 0);
  for (let t = 0; t < fishG; t++) groups.push(Array.from({ length: fishN }, (l, e) => ["fish", 0 === e ? 1.3 : 0.3]));
  for (let t = cnt(F[0], 2, w > 5 ? li : 0); t > 0; t--) groups.push([["puff", 1.2]]);
  for (let t = cnt(F[1], 2, li > 1 ? 1 : 0); t > 0; t--) groups.push([["jelly", 1.1], ["jelly", 0.55]]);
  for (let t = cnt(F[2], 3, li > 1 ? 1 : 0); t > 0; t--) groups.push([["ray", 1.7]]);
  for (let t = cnt(F[3], 2, 0); t > 0; t--) groups.push([["crab", 1.4], ["crab", 1]]);
  for (let t = cnt(F[4], 2, 0); t > 0; t--) groups.push(Array.from({ length: 2 + (li > 0 ? 1 : 0) }, (l, e) => ["eel", 0 === e ? 1.2 : 0.4]));
  // konik morski płynie w środku grupy, którą leczy
  for (let t = cnt(F[5], 3, 0); t > 0; t--) groups.push([["puff", 1.2], ["horse", 0.5], ["crab", 0.6]]);
  for (let t = cnt(F[6], 3, 0); t > 0; t--) groups.push([["octo", 1.4]]);
  for (let t = cnt(F[7], 4, 0); t > 0; t--) groups.push([["turtle", 1.6]]);
  for (let t = cnt(F[8], 3, 0); t > 0; t--) groups.push([["shark", 1.4]]);
  for (let t = cnt(F[9], 3, 0); t > 0; t--) groups.push([["hermit", 1.3]]);
  // od 20. fali słabsi bossowie płyną w tłumie (tasowani razem z grupami)
  for (let t = tdCrowdBoss(L, w); t > 0; t--) groups.push([["boss", 1.6, TD_CROWD_HP]]);
  // fala specjalna: dodatkowe grupy jednego rodzaju
  const more = (k, n, f) => {
    for (let t = 0; t < n; t++) groups.push(f());
  };
  if (theme === 0) {
    more("fish", 2 + li, () => Array.from({ length: fishN + 3 }, (l, e) => ["fish", 0 === e ? 1 : 0.22]));
    more("shrimp", 2, () => Array.from({ length: 6 }, (l, e) => ["shrimp", 0 === e ? 1 : 0.25]));
  } else if (theme === 1) {
    more("crab", 1 + li, () => [["crab", 1.2], ["crab", 0.8]]);
    if (F[9] && w >= F[9]) more("hermit", 2, () => [["hermit", 1.1]]);
    if (F[7] && w >= F[7]) more("turtle", 1, () => [["turtle", 1.4]]);
  } else if (theme === 2) {
    more("eel", 2 + li, () => Array.from({ length: 4 }, (l, e) => ["eel", 0 === e ? 1 : 0.35]));
    if (F[8] && w >= F[8]) more("shark", 2, () => [["shark", 1.1]]);
  } else if (theme === 3) {
    more("jelly", 2 + li, () => [["jelly", 0.9], ["jelly", 0.45], ["jelly", 0.45]]);
    if (F[6] && w >= F[6]) more("octo", 2, () => [["octo", 1.2]]);
  }
  const r = tdRng(97 * (n + 1) + L.seed);
  for (let t = groups.length - 1; t > 0; t--) {
    const l = Math.floor(r() * (t + 1));
    [groups[t], groups[l]] = [groups[l], groups[t]];
  }
  const out = [];
  for (const t of groups) out.push(...t.map((e) => e.slice()));
  // boss w środku mapy płynie na końcu swojej fali, z konikiem morskim
  const mid = (L.mid || []).find((m) => m[0] === w);
  if (mid) out.push([mid[1], 2.5], ["horse", 0.6]);
  // od 10. fali co 3 fale (10, 13, 16…) bossowie – za każdym razem o jednego więcej (boss środka mapy się wlicza)
  const bossN = tdBossCount(L, w),
    bossAdd = bossN - (mid ? 1 : 0);
  // pierwszy boss fali jest pełny, każdy kolejny słabszy (TD_BOSS_WEAK zdrowia)
  for (let i = 0; i < bossAdd; i++) out.push(i || mid ? ["boss", 3.2, TD_BOSS_WEAK] : ["boss", 2.5], ["horse", 0.6]);
  if (last) {
    (L.final || ["boss"]).forEach((b, i) => out.push([b, i ? 4 : 2.5], ["horse", 0.6]));
    // finał: dodatkowi, słabsi bossowie płyną jeszcze za głównymi
    for (let i = 0; i < (TD_BOSS_FINAL[L.diff - 1] || 1); i++) out.push(["boss", 3.2, TD_BOSS_WEAK], ["horse", 0.6]);
    if (li > 0) out.push(["ray", 1.5], ["crab", 1], ["puff", 1]);
  }
  // na późnych falach stwory płyną gęściej (fala nie ciągnie się w nieskończoność)
  const tight = Math.max(0.6, 1 - 0.012 * n);
  for (const e of out) e[1] *= tight;
  out.length && (out[0][1] = 0.6);
  const crowd = tdCrowdBoss(L, w);
  out.theme = !bossN && !mid && crowd && theme < 0 ? (crowd > 1 ? `Bossowie w tłumie: ${crowd}!` : "Boss w tłumie!") : bossN > 1 ? `Bossowie: ${bossN + crowd}!` : mid ? "Boss: " + TD_EN[mid[1]].n + "!" : bossN ? "Boss: " + TD_EN.boss.n + "!" : theme >= 0 ? TD_THEMES[theme] : "";
  return out;
}
// Zapis postępu: unl – ile map odblokowanych, best – najwięcej pokonanych fal, won/perf – wygrane / bez straty życia
let TDS = { unl: 1, best: [0, 0, 0, 0, 0, 0], won: [0, 0, 0, 0, 0, 0], perf: [0, 0, 0, 0, 0, 0] };
try {
  const t = JSON.parse(localStorage.getItem("lbd_td") || "null");
  t && t.best && (TDS = Object.assign(TDS, t));
} catch (t) {}
// Wygrana mapa odblokowuje następną – także mapy dodane później (np. Las wodorostów po starej wygranej Głębinie)
TDS.won.forEach((w, i) => w && (TDS.unl = Math.max(TDS.unl, Math.min(TD_LEVELS.length, i + 2))));
// Czy mapa i jest odblokowana: kolejne po wygranej poprzedniej, a mapa z polem req – po wygranej mapy req
function tdLvOpen(i) {
  const L = TD_LEVELS[i];
  return i < TDS.unl || (L.req !== undefined && !!TDS.won[L.req]);
}
// Skrzynia skarbów (mapa wraku): otwierana za darmo, w środku TD_CHEST◆ energii (ponad limit TD_EN_MAX nie wejdzie)
const TD_CHEST = 4;
function tdSave() {
  try {
    localStorage.setItem("lbd_td", JSON.stringify(TDS));
  } catch (t) {}
}
