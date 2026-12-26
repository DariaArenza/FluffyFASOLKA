// 24d_niebo_mapa2.js — Little Bean Defense, mapa 2 „Ogród dmuchawców” (widok 3/4, mięta, zwrotnica): układ ozdób i brzegu (TP_M2), trasy, kręgi, fale.
// Tu zmieniaj, co gdzie stoi. Ładuje się przed 24b (TD_LEVELS). Otwiera się po wygraniu mapy 1. Rysunek zwrotnicy – 28x.
// Opis pól układu TP_M2 obowiązuje dla wszystkich map 3/4 (mapa 1 – TP_M1 w 28v).
const TP_M2 = {
  // brzeg platformy – punkty wygładzonej krzywej, zgodnie z ruchem wskazówek zegara
  rim: [
    [-70, 330],
    [-70, 215],
    [-24, 100],
    [2, 44],
    [44, 18],
    [130, 10],
    [250, 14],
    [400, 6],
    [540, 20],
    [680, 12],
    [810, 6],
    [916, 14],
    [978, 34],
    [1006, 84],
    [1030, 190],
    [1030, 330],
    [1004, 384],
    [1010, 460],
    [968, 528],
    [850, 534],
    [700, 536],
    [540, 530],
    [390, 542],
    [230, 546],
    [90, 540],
    [-70, 552],
  ],
  kask: [316, 414, 156, 352], // kaskada: wysokość początku i końca wody, środek rozlewiska
  zycie: [["wazka", 146, 336, 20, 8]], // drobne zwierzaki (28y)
  zlacz: [300, 300], // tu łączą się droga górą i dołem
  kryte: [0, 100, 960, 505], // prostokąt [x0, y0, x1, y1] cały pod platformą – pod nim nie rysujemy nieba
  w: 42, // szerokość drogi (widok z boku miał 30)
  // Kompozycja: rama z roślin wzdłuż brzegów, najgęstsza i najwyższa w rogach, coraz niższa ku środkowi; środek planszy jest spokojny.
  // Trzy sceny, każda inna wielkością: 1. olbrzymi dmuchawiec (lewy górny róg, bohater), 2. altana (prawy dolny), 3. drzewo (prawy górny).
  // bed – rabaty [x, y, promień] zlane w ciemniejszą ziemię, z której wyrastają rośliny
  bed: [
    [
      [0, 40, 90],
      [70, 30, 90],
      [150, 20, 70],
      [220, 0, 48],
      [285, -4, 34],
      [30, 150, 95],
      [120, 170, 84],
      [170, 120, 50],
      [-10, 235, 60],
      [50, 235, 44],
      [-16, 290, 36],
    ],
    [
      [960, 40, 95],
      [880, 40, 80],
      [806, 4, 50],
      [752, -4, 32],
      [960, 130, 66],
      [900, 128, 56],
    ],
    [
      [985, 500, 104],
      [900, 524, 82],
      [820, 536, 56],
      [752, 550, 40],
      [700, 556, 26],
      [990, 410, 44],
    ],
    [
      [-10, 566, 66],
      [60, 560, 52],
      [130, 560, 42],
      [190, 562, 28],
    ],
    [
      [318, 106, 34],
      [346, 116, 22],
    ],
    [
      [470, 508, 66],
      [400, 526, 34],
      [540, 526, 34],
      [362, 540, 22],
      [580, 540, 22],
    ],
  ],
  // rośliny od tyłu do przodu: ["krz", x, y, skala, odcień 0–2] – krzew z drobnych liści; budowle, piwonie i latarenki z 28s
  big: [
    // 1. lewy górny róg: szklarnia z olbrzymim dmuchawcem – największa ozdoba
    ["krz", 4, 70, 1.9, 0],
    ["krz", 84, 44, 1.9, 0],
    ["krz", 170, 40, 1.6, 0],
    ["krz", 236, 26, 1.1, 0],
    ["krz", 288, 20, 0.7, 1],
    ["krz", 4, 140, 1.8, 0],
    ["krz", 184, 100, 1.3, 1],
    ["ozSzklarnia", 104, 192, 1.5],
    ["krz", 2, 208, 1.5, 1],
    ["krz", 206, 62, 0.9, 2],
    ["ozPiwonie", 192, 204, 1.4, 1],
    ["krz", 38, 236, 1.1, 2],
    ["ozPiwonie", 88, 246, 1.4, 0],
    ["krz", 0, 264, 1.1, 2],
    // 3. prawy górny róg: puchate drzewo
    ["krz", 950, 66, 1.9, 0],
    ["krz", 880, 38, 1.5, 0],
    ["krz", 814, 28, 1.05, 0],
    ["krz", 762, 20, 0.7, 1],
    ["krz", 958, 130, 1.4, 1],
    ["ozDrzewo", 900, 152, 1.42],
    ["krz", 948, 164, 0.95, 2],
    ["ozPiwonie", 862, 158, 1.1, 0],
    // 2. prawy dolny róg: altanka z dachem-kwiatem
    ["krz", 962, 440, 1.5, 0],
    ["ozAltanka", 896, 500, 1.34],
    ["krz", 966, 522, 1.2, 1],
    ["krz", 800, 524, 1.05, 1],
    ["ozPiwonie", 838, 532, 1.4, 1],
    ["krz", 750, 532, 0.75, 2],
    ["krz", 706, 530, 0.5, 2],
    // lewy dolny brzeg: niska zieleń pod bazą
    ["krz", 6, 534, 1.2, 1],
    ["krz", 62, 537, 0.95, 2],
    ["ozPiwonie", 108, 534, 1.2, 0],
    ["krz", 178, 539, 0.6, 2],
    // środek u góry: dwa dmuchawce na małej rabacie, dalekie echo szklarni
    ["dmOne", 312, 112, 1.05],
    ["dmOne", 342, 122, 0.7],
    ["krz", 322, 122, 0.55, 2, 0, "r"],
    // 4. środek u dołu: fontanna w zatoczce drogi, pod szklarnią, drzewem i altanką zamyka czworokąt
    ["krz", 412, 520, 0.8, 1],
    ["krz", 530, 520, 0.8, 1],
    ["ozFontanna", 470, 506, 1.34],
    ["ozPiwonie", 404, 531, 1.1, 1],
    ["ozPiwonie", 537, 531, 1.1, 0],
    ["krz", 368, 536, 0.5, 2],
    ["krz", 574, 536, 0.5, 2],
    // latarenki parami: przy bramie i przy bazie
    ["ozLatarnia", 841, 240, 0.92],
    ["ozLatarnia", 841, 340, 0.92],
    ["ozLatarnia", 150, 432, 0.92],
    ["ozLatarnia", 150, 531, 0.92],
  ],
  // drobne kwiatki na trawie: [x, y, ile, odbicie]; te, które wypadłyby na drodze albo kręgu, są pomijane
  small: [
    [390, 58, 4, -1],
    [224, 226, 4, 1],
    [262, 150, 4, 1],
    [640, 496, 4, 1],
    [355, 380, 5, 1],
    [740, 400, 5, 1],
    [840, 402, 4, 1],
    [290, 498, 5, 1],
    [92, 318, 4, 1],
    [440, 262, 4, 1],
    [640, 40, 4, 1],
  ],
  stones: [
    [232, 500, 0.9],
    [560, 60, 0.8],
  ],
};
const TD_MAPA2 = (() => {
  // Dwie trasy: A – góra (krótsza, z wiatrem i zawijasem), B – dół (dłuższa, z zawijasem i zakrętami). Wspólny początek do zwrotnicy
  // i wspólny koniec od złączenia. Między ścieżkami mieści się akurat krąg.
  const start = [
      [930, 270],
      [800, 270, ""],
    ],
    end = [
      [190, 300, ""],
      [190, 415, "b"],
      [190, 460, ""],
      [88, 460, ""],
    ];
  return {
    id: "niebo2",
    name: "Ogród dmuchawców",
    sub: "Średnia · zwrotnica i dwie drogi, 20 fal",
    w: 960,
    h: 540,
    look: "sky",
    zjaw: "puch", // zjawisko mapy (35)
    song: 1, // melodia „Taniec dmuchawców” (LBD_SONGS w 29b)
    thumb: [112, 140, 232], // wycinek mapy na karcie wyboru: szklarnia [środek x, y, bok]
    diff: 2,
    waves: 20,
    hpMul: 2.4, // 2,58 przed ptakami w każdej fali, 2,3 przed mocniejszymi wieżami (0.9.131), 2,0 przed wieżami ognia (0.9.105): Jajo i Lampiony same wygrywały prawie zawsze; 1,65 przed kartami (0.9.88), 1,15 przed mocami wież (0.9.85); 1,05 przed nowymi kręgami (0.9.78), 1,18 przed zwrotnicą, która obraca się sama; 1,15 przed większym zasięgiem wież (0.9.45), 1,4 przed nowymi stworami i Królową dmuchawców; symulacja 24.12.2026: przy 1,05 i 310 monetach przeciętny gracz wygrywa, same Kryształowe tylko z wprawą
    hpq: 0.055, // wzrost zdrowia po 9. fali; 26.12.2026: trudniejsza druga połowa mapy („pierwsze 20 fal też było za łatwe”), przedtem 0.035
    bossMul: 0.6,
    coins: 310, // dwie drogi do obsadzenia; przy 200 zdarzały się porażki już w 5. fali
    lives: 20,
    perWave: 1,
    winBonus: 5,
    mid: [],
    boss: "kro", // Królowa dmuchawców
    final: ["kro"],
    extra: { par: 5, bal: 8, zaj: 10 },
    // Żywioł mapy (24h): tu najmocniejsze są wieże ognia, bo przeważają stwory lodu (Kryształowe ptaki). Odrzucone: przewaga stworów powietrza, bo na nie grom bije tak samo jak ziemia i wyszłaby druga Burzowa przełęcz
    zyw: "ogien",
    ile: { lat: 0.6, kpt: 3, bal: 0.5, chm: 0.3, zaj: 0.3, duch: 0.5, sli: 0.5, cma: 2, zuk: 0.5 },
    obok: "kpt",
    first: [4, 2, 6, 9],
    themes: [2, 1, 1, 1], // fala 5 porywisty wiatr (stado samych ptaków kończyło tu gry), 10 (z bossem) i 15 kryształowa
    A: tpWygnij(skyPath([...start, [800, 80, ""], [690, 80, ""], [690, 215, ""], [520, 215, "+"], ["loop", 44, 46, -1, ""], [300, 215, ""], [300, 300, ""], ...end])),
    B: tpWygnij(skyPath([...start, [800, 445, ""], [690, 445, ""], ["loop", 44, 46, -1, ""], [530, 445, ""], [530, 310, ""], [410, 310, ""], [410, 445, ""], [300, 445, ""], [300, 300, ""], ...end])),
    fork: { at: [800, 270], names: ["droga górą", "droga dołem"] },
    gate: [930, 270],
    base: [66, 460],
    mouse: [8, 488],
    pads: [
      [748, 178],
      [740, 264],
      [740, 350],
      [594, 158],
      [470, 250],
      [352, 300],
      [252, 345],
      [250, 418],
      skyLoopHole([520, 215], [-1, 0], 44, 46, -1),
      [470, 390],
      skyLoopHole([690, 445], [-1, 0], 44, 46, -1),
    ],
    sky: {
      top: 1,
      ramka: [
        [1010, 130, 80, 0.62],
        [1010, 420, 100, 0.55],
      ], // chmury Krainy Wiatru dookoła mapy (31d); tu cieńsze: [x, y, promień, ile razy] – drzewo i altanka
      tp: TP_M2,
      styl: "mietaM",
      seeds: 1, // nasionka płynące z wiatrem (dmDrift, 28m)
      pal: {}, // barwy planszy daje styl „mietaM” (28q)
      deco: [],
      isles: [],
    },
    seed: 23,
  };
})();
