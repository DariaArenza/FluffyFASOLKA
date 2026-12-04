// 24_podwodna_dane.js — Podwodna twierdza (BI=2, tower defense): paleta, wieże (8 poziomów), wrogowie, pięć map, fale (specjalne, bossowie), zapis
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Mapa jest projektowana w przestrzeni 360×640 i skalowana do ekranu (tdTf w 26_podwodna_wyglad.js).
const TD_W = 360,
  TD_H = 640;
const TDC = {
  deep: "#1D2C78",
  deep2: "#2B58AE",
  water: "#3F8FD8",
  rock: "#5A4FA6",
  rockL: "#6F64BE",
  rockD: "#463C8C",
  rockDD: "#352D70",
  // nalot z krasnorostów (różowy „mech” morski) na skałach
  crust: "#D99BCB",
  crustL: "#EFC8E2",
  crustD: "#B97FB0",
  path: "#DCD6F4",
  pathL: "#EDE9FC",
  pathE: "#B6ACE0",
  arrow: "rgba(132,112,200,.55)",
  stone: "#A9A3D3",
  stoneL: "#C9C4EA",
  stoneD: "#847DB8",
  crys: "#A9E6FA",
  crysL: "#E6F9FF",
  crysD: "#6FBCE6",
  coral1: "#F58DB8",
  coral2: "#B98AF0",
  coral3: "#5FD6C8",
  coral4: "#FF9E8A",
  kelp: "#6CCB7E",
  kelpD: "#47A866",
  lamp: "#FFD27A",
  gold: "#F7C844",
  ink: "#2E2A36",
  // ściany po bokach, gradient wody (sky1–3) i przyciemnienie obrazka tła (tint) – podmieniane przez tdPal
  wall: C.wall,
  wallB: C.wallB,
  wallBL: C.wallBL,
  sky1: "#63C2F0",
  sky2: "#3079C9",
  sky3: "#1E3A8C",
  tint: "rgba(0,0,0,0)",
  // droga: odcinek z prądem (pathP), pod prąd (pathM), spoiny płyt (seam), cień pod płytami (roadSh)
  pathP: "#C4EAF6",
  pathM: "#D3CAF3",
  seam: "rgba(132,112,200,.32)",
  roadSh: "rgba(120,70,130,.35)",
};
// Każda mapa ma własne kolory (skała, nalot, droga, ściany, woda), żeby mapy nie wyglądały jednakowo.
// Indeks = numer mapy w TD_LEVELS; puste {} = kolory domyślne z TDC (różowa rafa).
const TDC0 = Object.assign({}, TDC);
const TD_PALS = [
  {},
  // Stare ruiny – łupkowa skała, złoty piasek, ciepła woda
  { rock: "#6B7A9E", rockL: "#8290B4", rockD: "#56638A", rockDD: "#434E70", crust: "#E8C07A", crustL: "#F6DDA6", crustD: "#C99E5C",
    path: "#EFE3C8", pathL: "#FAF3E2", pathE: "#CDB98F", arrow: "rgba(170,140,90,.55)", stone: "#C7B58E", stoneL: "#E2D4AE", stoneD: "#A08E68",
    wall: "#3E4866", wallB: "#4A5578", wallBL: "#5E6A90", sky1: "#7FD3E6", sky2: "#3A8FB8", sky3: "#24507E", tint: "rgba(255,200,120,.10)",
    pathP: "#E4EEDD", pathM: "#E3D2B2", seam: "rgba(160,130,80,.3)", roadSh: "rgba(110,80,40,.3)" },
  // Głębina – ciemny granat i świecący turkusowy nalot
  { rock: "#3A3F8C", rockL: "#4D53A6", rockD: "#2E3274", rockDD: "#22265A", crust: "#58BCCF", crustL: "#9FE0EA", crustD: "#3B96AA",
    path: "#C8CCF0", pathL: "#E0E2FA", pathE: "#999FD4", arrow: "rgba(90,130,200,.55)", stone: "#8C9CC8", stoneL: "#B2C0E4", stoneD: "#6A79A6",
    wall: "#232A5C", wallB: "#2C346C", wallBL: "#3B4584", sky1: "#2E6FB4", sky2: "#1D3F86", sky3: "#0F1D50", tint: "rgba(8,14,60,.38)",
    pathP: "#C4E4F4", pathM: "#BBBDE6", seam: "rgba(90,100,180,.32)", roadSh: "rgba(20,30,90,.4)" },
  // Las wodorostów – zielony mech i zielonkawa woda
  { rock: "#4F7A6E", rockL: "#65957F", rockD: "#3F6358", rockDD: "#304E46", crust: "#8CC870", crustL: "#C4E8A0", crustD: "#62A452",
    path: "#EDE6CC", pathL: "#F8F3E2", pathE: "#C9BE98", arrow: "rgba(150,130,80,.55)", stone: "#A3BE9A", stoneL: "#C6DABC", stoneD: "#7F9C78",
    wall: "#2F4A44", wallB: "#3A5A52", wallBL: "#4C7266", sky1: "#7FD9C0", sky2: "#2F9A8C", sky3: "#1B4E5E", tint: "rgba(60,170,110,.14)",
    pathP: "#E2EFD4", pathM: "#E0D6B6", seam: "rgba(130,120,80,.3)", roadSh: "rgba(40,70,50,.35)" },
  // Rów krakena – fioletowa skała, czerwone korale, mroczna woda
  { rock: "#5A3A78", rockL: "#70499A", rockD: "#472E62", rockDD: "#36224C", crust: "#E2829A", crustL: "#F3B6C4", crustD: "#B85A76",
    path: "#E2CDE6", pathL: "#F0E3F2", pathE: "#BB9AC4", arrow: "rgba(150,100,170,.55)", stone: "#AE90BE", stoneL: "#CDB5DA", stoneD: "#866A99",
    wall: "#2E1F48", wallB: "#3A2858", wallBL: "#4E3870", sky1: "#8E6FD0", sky2: "#4A3496", sky3: "#20164E", tint: "rgba(50,10,70,.36)",
    pathP: "#D8D6F0", pathM: "#D8BCD8", seam: "rgba(140,90,150,.32)", roadSh: "rgba(70,20,70,.38)" },
];
function tdPal(i) {
  Object.assign(TDC, TDC0, TD_PALS[i] || {});
}
// Wieże: cost – cena w monetach, up – ulepszenia [monety, energia], wartości dla poziomów 1–8.
// multi – ile celów naraz, kslow – spowolnienie od kolców, bspl – zasięg pękającej bańki, weak – premia do obrażeń na stwory w bańce,
// pierce – przebija pancerz, crit – co który strzał podwójny; lv3/lv5/lv8 – opis umiejętności odblokowanej na tym poziomie
// (lv8 – mistrzowska, sprawdzana przez tdMaster).
// fa – farma kryształków (nie strzela, w czasie fali daje energię co gen s). mut: 1 – wieża z mutacji (łączenie dwóch wież).
// Zasięg „cała mapa” (Strażnica i mutacje ze Strażnicy: Diamentowa iglica, Latarnia, Wulkan, Gejzer)
const TD_ALL = 999;
const TD_TOWERS = {
  // Każda wieża ma swoją rolę i trzy progi: na 3., 5. i 8. poziomie dostaje nową umiejętność (opis: lv3, lv5, lv8).
  // Kryształowa – szybkostrzelna. Celuje w stwora najbliżej kryształu. Słaba na pancerz (małe trafienia).
  kr: {
    n: "Kryształowa",
    d: "Szybkie strzały w stwory najbliżej kryształu. Świetna na ławice i węgorze, słaba na pancerz krabów.",
    cost: 45,
    up: [
      [35, 1],
      [60, 2],
      [95, 3],
      [140, 4],
      [190, 5],
      [250, 6],
      [330, 7],
    ],
    dmg: [6, 8, 11, 14, 18, 23, 29, 36],
    rng: [82, 86, 90, 94, 98, 102, 106, 112],
    rate: [0.5, 0.45, 0.4, 0.36, 0.32, 0.29, 0.26, 0.23],
    multi: [1, 1, 2, 2, 3, 3, 3, 4],
    lv3: "strzela w 2 stwory naraz",
    lv5: "strzela w 3 stwory naraz",
    lv8: "strzela w 4 stwory naraz i przebija pancerz",
  },
  // Koralowa – moździerz. Celuje tam, gdzie stworów jest najwięcej, wolno, ale mocno w obszarze.
  ko: {
    n: "Koralowa",
    d: "Ciężkie kolczaste nasiona spadają tam, gdzie stworów jest najwięcej, i ranią wszystkie wokół.",
    cost: 60,
    up: [
      [45, 1],
      [75, 2],
      [115, 3],
      [165, 4],
      [220, 5],
      [290, 6],
      [380, 7],
    ],
    dmg: [12, 18, 25, 34, 46, 60, 77, 98],
    rng: [90, 95, 100, 106, 112, 116, 120, 126],
    rate: [1.45, 1.36, 1.27, 1.18, 1.1, 1.03, 0.96, 0.88],
    spl: [32, 35, 40, 43, 50, 53, 56, 62],
    kslow: [0, 0, 0.8, 0.8, 0.7, 0.7, 0.7, 0.6],
    lv3: "kolce spowalniają trafione stwory o 20%",
    lv5: "większy wybuch, kolce spowalniają o 30%",
    lv8: "zrzuca dwa nasiona naraz – w dwie grupy stworów",
  },
  // Bąbelkowa – wsparcie. Wybiera stwory jeszcze niespowolnione.
  ba: {
    n: "Bąbelkowa",
    d: "Zamyka w bańce stwory, które jeszcze nie są spowolnione. Prawie nie rani – pomaga innym wieżom.",
    cost: 40,
    up: [
      [30, 1],
      [55, 2],
      [90, 3],
      [130, 4],
      [175, 5],
      [230, 6],
      [300, 7],
    ],
    dmg: [2, 3, 4, 5, 7, 9, 11, 14],
    rng: [82, 86, 90, 95, 100, 104, 108, 114],
    rate: [1, 0.95, 0.9, 0.85, 0.8, 0.76, 0.72, 0.66],
    slow: [0.6, 0.52, 0.45, 0.4, 0.34, 0.31, 0.28, 0.25],
    sd: [1.5, 1.8, 2.1, 2.4, 2.8, 3.1, 3.4, 3.8],
    bspl: [0, 0, 26, 30, 36, 40, 44, 50],
    weak: [0, 0, 0, 0, 0.25, 0.3, 0.35, 0.4],
    lv3: "bańka pęka i spowalnia też stwory obok",
    lv5: "stwory w bańce dostają o 25% więcej obrażeń od wszystkich wież",
    lv8: "bańka zatrzymuje stwora w miejscu na 0,8 s (bossa tylko spowalnia)",
  },
  // Strażnica – armata. Strzela na całą mapę (TD_ALL), rzadko i bardzo mocno w najsilniejszego stwora; wybuch rani też stwory obok.
  st: {
    n: "Strażnica",
    d: "Armata: strzela na całą mapę w najsilniejszego stwora. Rzadko, ale bardzo mocno – wybuch rani też stwory tuż obok.",
    cost: 85,
    up: [
      [60, 1],
      [95, 2],
      [140, 3],
      [190, 4],
      [250, 5],
      [320, 6],
      [420, 7],
    ],
    dmg: [32, 46, 64, 88, 120, 155, 198, 250],
    rng: [TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL],
    rate: [2.8, 2.7, 2.6, 2.5, 2.4, 2.3, 2.2, 2.05],
    blast: [20, 22, 24, 26, 30, 32, 34, 38],
    pierce: [0, 0, 1, 1, 1, 1, 1, 1],
    crit: [0, 0, 0, 0, 3, 3, 3, 2],
    lv3: "przebija pancerz krabów",
    lv5: "co 3. strzał trafia podwójnie",
    lv8: "co 2. strzał trafia podwójnie",
  },
  fa: {
    n: "Perłopław",
    d: "Farma kryształków: nie strzela, ale w czasie fali wyhodowuje energię ◆ (najwyżej 2◆ na falę; wszystkie perłopławy razem najwyżej 6◆, z mistrzem 8◆).",
    cost: 50,
    farm: 1,
    up: [
      [40, 0],
      [60, 0],
      [90, 0],
      [130, 0],
      [170, 0],
      [220, 0],
      [290, 0],
    ],
    lv8: "wyhodowuje po 2◆ naraz, do 4◆ na falę",
    gen: [24, 17, 13, 10.5, 8.5, 7.5, 6.6, 5.8],
    dmg: [0, 0, 0, 0, 0, 0, 0, 0],
    rng: [0, 0, 0, 0, 0, 0, 0, 0],
    rate: [1, 1, 1, 1, 1, 1, 1, 1],
  },
  // ---------- mutacje (łączenie dwóch sąsiednich wież za TD_MERGE energii) ----------
  dia: {
    n: "Diamentowa iglica",
    d: "Mutacja: super-snajper. Największe obrażenia w grze, strzela na całą mapę, zawsze przebija pancerz, a diament rozpryskuje się na stwory obok.",
    mut: 1,
    up: [
      [90, 2],
      [140, 3],
      [200, 4],
      [270, 5],
      [350, 6],
      [440, 7],
      [560, 8],
    ],
    dmg: [58, 80, 106, 138, 180, 230, 290, 370],
    rng: [TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL],
    rate: [1.8, 1.7, 1.6, 1.5, 1.4, 1.32, 1.24, 1.15],
    lv8: "odłamki ranią stwory obok z pełną siłą",
    blast: [26, 28, 30, 33, 36, 39, 42, 46],
  },
  uk: {
    n: "Parzący ukwiał",
    d: "Mutacja: pociski w obszarze zatruwają stwory – tracą zdrowie jeszcze przez 3 s.",
    mut: 1,
    up: [
      [90, 2],
      [140, 3],
      [200, 4],
      [270, 5],
      [350, 6],
      [440, 7],
      [560, 8],
    ],
    dmg: [14, 20, 27, 36, 48, 62, 80, 102],
    rng: [92, 97, 102, 108, 114, 120, 126, 132],
    rate: [1.3, 1.22, 1.14, 1.06, 1, 0.95, 0.9, 0.84],
    spl: [34, 38, 42, 46, 52, 56, 60, 66],
    lv8: "trucizna działa 5 s zamiast 3",
    poi: [6, 9, 13, 18, 24, 32, 42, 56],
  },
  wir: {
    n: "Wir",
    d: "Mutacja: co chwilę wiruje woda – rani wszystkie stwory w zasięgu (także meduzy) i je spowalnia.",
    mut: 1,
    up: [
      [90, 2],
      [140, 3],
      [200, 4],
      [270, 5],
      [350, 6],
      [440, 7],
      [560, 8],
    ],
    dmg: [5, 7, 10, 13, 17, 22, 28, 36],
    rng: [68, 72, 77, 82, 88, 92, 96, 102],
    rate: [0.85, 0.8, 0.75, 0.7, 0.65, 0.62, 0.58, 0.54],
    slow: [0.55, 0.5, 0.45, 0.4, 0.36, 0.33, 0.3, 0.27],
    lv8: "wir odpycha małe stwory kawałek do tyłu",
    sd: [1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8],
  },
  lm: {
    n: "Latarnia morska",
    d: "Mutacja: promień światła sięga całej mapy i przeskakuje między kilkoma stworami naraz.",
    mut: 1,
    up: [
      [90, 2],
      [140, 3],
      [200, 4],
      [270, 5],
      [350, 6],
      [440, 7],
      [560, 8],
    ],
    dmg: [11, 15, 20, 27, 36, 46, 59, 76],
    rng: [TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL],
    rate: [1.7, 1.6, 1.5, 1.4, 1.3, 1.22, 1.15, 1.06],
    lv8: "promień nie słabnie, gdy przeskakuje",
    chain: [3, 3, 4, 4, 5, 5, 6, 7],
  },
  lod: {
    n: "Lodowy kryształ",
    d: "Mutacja: lodowy odłamek na chwilę zamraża stwora (wielką płaszczkę tylko spowalnia).",
    mut: 1,
    up: [
      [90, 2],
      [140, 3],
      [200, 4],
      [270, 5],
      [350, 6],
      [440, 7],
      [560, 8],
    ],
    dmg: [22, 31, 42, 56, 74, 95, 122, 156],
    rng: [100, 106, 112, 118, 126, 132, 138, 146],
    rate: [1.4, 1.34, 1.28, 1.22, 1.16, 1.1, 1.04, 0.98],
    lv8: "lód zamraża też stwory tuż obok",
    frz: [0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3],
  },
  // ---------- nowe mutacje (każda para wież daje własną mutację) ----------
  jez: {
    n: "Kryształowy jeżowiec",
    d: "Mutacja: jeżowiec z kryształowych kolców – szybko strzela w kilka stworów naraz (najbliżej kryształu).",
    mut: 1,
    up: [
      [90, 2],
      [140, 3],
      [200, 4],
      [270, 5],
      [350, 6],
      [440, 7],
      [560, 8],
    ],
    dmg: [8, 11, 14, 18, 23, 29, 37, 46],
    rng: [88, 92, 96, 100, 105, 110, 115, 122],
    rate: [0.45, 0.42, 0.39, 0.36, 0.33, 0.3, 0.27, 0.24],
    multi: [3, 3, 4, 4, 5, 5, 6, 6],
    lv8: "kolce przebijają pancerz",
  },
  grad: {
    n: "Muszlowy grad",
    d: "Mutacja: wystrzeliwuje naraz kilka twardych muszelek w różne grupy stworów – każda rani stwory wokół.",
    mut: 1,
    up: [
      [90, 2],
      [140, 3],
      [200, 4],
      [270, 5],
      [350, 6],
      [440, 7],
      [560, 8],
    ],
    dmg: [10, 14, 19, 26, 35, 45, 58, 74],
    rng: [96, 100, 105, 110, 115, 120, 126, 132],
    rate: [1.25, 1.18, 1.1, 1.03, 0.96, 0.9, 0.84, 0.78],
    spl: [26, 28, 30, 33, 36, 39, 42, 46],
    multi: [2, 2, 3, 3, 3, 4, 4, 5],
    lv8: "muszelki spowalniają trafione stwory o 30%",
  },
  gab: {
    n: "Lepka gąbka",
    d: "Mutacja: rzuca kulki lepkiego śluzu w największą grupę – stwory w śluzie mocno zwalniają.",
    mut: 1,
    up: [
      [90, 2],
      [140, 3],
      [200, 4],
      [270, 5],
      [350, 6],
      [440, 7],
      [560, 8],
    ],
    dmg: [8, 11, 15, 20, 27, 35, 45, 58],
    rng: [90, 95, 100, 106, 112, 117, 122, 128],
    rate: [1.5, 1.42, 1.34, 1.26, 1.18, 1.1, 1.03, 0.95],
    spl: [36, 39, 42, 46, 50, 53, 56, 62],
    kslow: [0.55, 0.5, 0.46, 0.42, 0.38, 0.35, 0.32, 0.28],
    sd: [1.6, 1.75, 1.9, 2.05, 2.2, 2.35, 2.5, 2.7],
    lv8: "stwory w śluzie dostają o 30% więcej obrażeń od wszystkich wież",
  },
  wul: {
    n: "Podwodny wulkan",
    d: "Mutacja: wyrzuca kule lawy na całą mapę tam, gdzie stworów jest najwięcej – wybuch parzy, a stwory płoną jeszcze przez 3 s.",
    mut: 1,
    up: [
      [90, 2],
      [140, 3],
      [200, 4],
      [270, 5],
      [350, 6],
      [440, 7],
      [560, 8],
    ],
    dmg: [30, 42, 58, 78, 104, 134, 172, 220],
    rng: [TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL],
    rate: [2.6, 2.5, 2.4, 2.3, 2.2, 2.1, 2, 1.9],
    spl: [38, 41, 44, 48, 52, 56, 60, 66],
    poi: [5, 7, 10, 14, 19, 25, 33, 43],
    lv8: "lawa przebija pancerz",
  },
  gej: {
    n: "Gejzer",
    d: "Mutacja: na całej mapie wybija słup wody pod stworem najbliżej kryształu i odrzuca go do tyłu trasy (bossa tylko spowalnia).",
    mut: 1,
    up: [
      [90, 2],
      [140, 3],
      [200, 4],
      [270, 5],
      [350, 6],
      [440, 7],
      [560, 8],
    ],
    dmg: [18, 25, 34, 45, 60, 77, 98, 124],
    rng: [TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL],
    rate: [2.4, 2.3, 2.2, 2.1, 2, 1.9, 1.75, 1.6],
    kb: [20, 24, 28, 32, 36, 40, 44, 50],
    lv8: "gejzer odrzuca też stwory tuż obok",
  },
};
// Wieże do zbudowania na pustym kręgu (mutacje powstają tylko z łączenia)
const TD_TORD = ["kr", "ko", "ba", "st", "fa"];
const TD_LVMAX = 8;
// Czy wieża jest na ostatnim (mistrzowskim) poziomie – wtedy działa umiejętność lv8
function tdMaster(w) {
  return w.lv >= TD_LVMAX - 1;
}
// Łączenie: dwie sąsiednie wieże na tym samym poziomie (do TD_MERGE_D px od siebie) za TD_MERGE energii
// zamieniają się w mutację na tym samym poziomie
// Limit energii ◆ – więcej nie da się uzbierać
const TD_EN_MAX = 20;
// Perłopław daje najwyżej tyle ◆ na falę (mistrz na 8. poziomie – TD_FARM_CAP_M)
const TD_FARM_CAP = 2,
  TD_FARM_CAP_M = 4,
  // wszystkie perłopławy razem: najwyżej TD_FARM_POOL ◆ na falę (TD_FARM_POOL_M, gdy któryś jest mistrzem) – TD.fpool
  TD_FARM_POOL = 6,
  TD_FARM_POOL_M = 8;
const tdFarmCap = (w) => (tdMaster(w) ? TD_FARM_CAP_M : TD_FARM_CAP);
const tdFarmPool = () => (TD.towers.some((w) => TD_TOWERS[w.k].farm && tdMaster(w)) ? TD_FARM_POOL_M : TD_FARM_POOL);
// Dodaje energię do limitu TD_EN_MAX, zwraca ile faktycznie weszło
function tdAddEn(n) {
  const a = Math.max(0, Math.min(n, TD_EN_MAX - TD.en));
  TD.en += a;
  return a;
}
const TD_MERGE = 8,
  TD_MERGE_D = 150,
  // Każda para daje inną mutację. Mutacje z zasięgiem na całą mapę (dia, lm, wul, gej) wymagają Strażnicy.
  TD_MIX = { "kr+kr": "jez", "kr+st": "dia", "ko+ko": "uk", "ko+kr": "grad", "ba+ba": "wir", "ba+ko": "gab", "st+st": "lm", "ko+st": "wul", "ba+kr": "lod", "ba+st": "gej" };
function tdMixOf(a, b) {
  return TD_MIX[[a, b].sort().join("+")] || null;
}
// Wrogowie: hp, sp – prędkość (px/s), gold – nagroda, r – promień, lives – ile żyć zabiera, fly – omija algi i miny,
// stun – [co ile s, zasięg, czas ogłuszenia wież], armor – pancerz (odejmowany od każdego trafienia),
// slowRes – odporność na spowolnienie (0–1), heal – [zasięg, % zdrowia/s] leczy pobliskie stwory,
// boss – wielki stwór (pasek zdrowia u góry, zdrowie liczone od długości mapy),
// ink – [promień, czas, progi zdrowia] chmura atramentu: wieże nie widzą stworów w środku (wir, miny i latarnia działają),
// shell – [co ile s, na ile s, mnożnik obrażeń] chowa się w skorupę (stoi i prawie nie obrywa),
// rush – szał przy połowie zdrowia (mnożnik prędkości), split – [rodzaj, ile] po śmierci wypuszcza mniejsze stwory
const TD_EN = {
  fish: { n: "Ławica", hp: 9, sp: 48, gold: 2, r: 6, lives: 1 },
  shrimp: { n: "Krewetka", hp: 11, sp: 58, gold: 1, r: 5, lives: 1 },
  puff: { n: "Rozdymka", hp: 46, sp: 22, gold: 7, r: 10, lives: 1 },
  jelly: { n: "Meduza", hp: 24, sp: 30, gold: 5, r: 9, lives: 1, fly: 1 },
  eel: { n: "Węgorz", hp: 26, sp: 64, gold: 6, r: 8, lives: 1, slowRes: 0.5 },
  shark: { n: "Rekin", hp: 85, sp: 38, gold: 14, r: 12, lives: 2, rush: 1.8 },
  crab: { n: "Krab pancerny", hp: 50, sp: 19, gold: 10, r: 10, lives: 2, armor: 4 },
  hermit: { n: "Rak pustelnik", hp: 70, sp: 20, gold: 10, r: 10, lives: 2, armor: 3, split: ["shrimp", 3] },
  octo: { n: "Ośmiornica", hp: 64, sp: 26, gold: 12, r: 10, lives: 2, ink: [44, 2.6, [0.5]] },
  turtle: { n: "Żółw", hp: 170, sp: 15, gold: 18, r: 12, lives: 3, shell: [5, 1.6, 0.25] },
  horse: { n: "Konik morski", hp: 40, sp: 24, gold: 10, r: 9, lives: 1, heal: [48, 0.05] },
  ray: { n: "Płaszczka", hp: 95, sp: 25, gold: 14, r: 13, lives: 3, stun: [7, 70, 1.3] },
  boss: { n: "Wielka płaszczka", hp: 620, sp: 16, gold: 90, r: 24, lives: 10, stun: [6, 85, 1.6], armor: 3, boss: 1 },
  kraken: { n: "Kraken", hp: 880, sp: 13, gold: 150, r: 26, lives: 15, stun: [7, 95, 1.6], armor: 5, boss: 1, ink: [62, 3, [0.66, 0.33]] },
};
// Kolejność w zapowiedzi fali
const TD_EORD = ["fish", "shrimp", "eel", "shark", "puff", "jelly", "octo", "crab", "hermit", "turtle", "horse", "ray", "boss", "kraken"];
// Mnożnik zdrowia stwora t w fali o indeksie n: rośnie z falami (na długich mapach coraz szybciej).
// Boss: liczony od długości mapy, a w połowie mapy (boss środka) słabszy.
// TD_HPQ – wzrost zdrowia po 9. fali; mapa może mieć własny (pole hpq w TD_LEVELS – długie mapy rosną szybciej)
let TD_HPQ = 0.02;
function tdHpMul(L, t, n) {
  if (TD_EN[t].boss) return L.bossMul * L.hpMul * (1 + 0.06 * L.waves) * (0.35 + (0.65 * (n + 1)) / L.waves);
  const late = Math.max(0, n - 8);
  return L.hpMul * (1 + 0.17 * n + (L.hpq || TD_HPQ) * late * late);
}
// Miny: dmg rośnie z mapą i falą, trafione stwory są oszołomione (spowolnione) przez stun s
const TD_MINE = { cost: 30, dmg: 150, r: 50, stun: 2 },
  TD_ALG = { cost: 25, slow: 0.55, r: 26 },
  TD_JAM = 3,
  TD_RUIN = 3;
// Trasy: punkty [x, y, rodzaj odcinka od poprzedniego punktu]
// "" zwykła droga, "s" schody między piętrami, "b" kolumna bąbelków (szybko), "+" prąd z biegiem (szybciej), "-" prąd pod prąd (wolniej)
const TD_LEVELS = [
  {
    id: "rafa",
    name: "Rafa koralowa",
    sub: "Łatwa · jedna trasa, 20 fal",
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
    A: [
      [22, 548],
      [300, 548, ""],
      [300, 438, "s"],
      [60, 438, ""],
      [60, 328, "s"],
      [300, 328, ""],
      [300, 218, "s"],
      [60, 218, ""],
      [60, 118, "s"],
      [172, 118, ""],
    ],
    B: null,
    bands: [
      [-40, 400, 548],
      [30, 330, 438],
      [30, 330, 328],
      [30, 330, 218],
      [30, 300, 118],
    ],
    gate: [22, 548],
    base: [206, 118],
    mouse: [262, 118],
    pads: [
      [130, 493],
      [230, 493],
      [150, 383],
      [250, 383],
      [100, 273],
      [240, 273],
      [140, 163],
      [240, 163],
    ],
    algae: [{ x: 180, y: 328, pad: [170, 273] }],
    mines: [],
    crys: [],
    jam: null,
    ruins: null,
    deco: { coral: 1.2, kelp: 1, ruin: 0.4, crys: 0.5 },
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
    ],
    algae: [{ x: 180, y: 438, pad: [200, 493] }],
    mines: [
      [240, 438],
      [120, 218],
    ],
    crys: [],
    jam: { x: 250, y: 383 },
    ruins: { x: 120, y: 328, door: 160 },
    deco: { coral: 0.8, kelp: 0.8, ruin: 1.4, crys: 0.6 },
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
    deco: { coral: 1, kelp: 1.2, ruin: 1, crys: 1.2 },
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
    deco: { coral: 0.6, kelp: 2.2, ruin: 0.3, crys: 0.5 },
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
    deco: { coral: 0.7, kelp: 0.6, ruin: 1, crys: 1.6 },
    seed: 67,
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
let TDS = { unl: 1, best: [0, 0, 0, 0, 0], won: [0, 0, 0, 0, 0], perf: [0, 0, 0, 0, 0] };
try {
  const t = JSON.parse(localStorage.getItem("fasolka_td") || "null");
  t && t.best && (TDS = Object.assign(TDS, t));
} catch (t) {}
// Wygrana mapa odblokowuje następną – także mapy dodane później (np. Las wodorostów po starej wygranej Głębinie)
TDS.won.forEach((w, i) => w && (TDS.unl = Math.max(TDS.unl, Math.min(TD_LEVELS.length, i + 2))));
function tdSave() {
  try {
    localStorage.setItem("fasolka_td", JSON.stringify(TDS));
  } catch (t) {}
}
