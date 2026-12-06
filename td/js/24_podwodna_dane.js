// 24_podwodna_dane.js — Podwodna twierdza (BI=2, tower defense), dane cz. 1: paleta, wieże (15 poziomów: 1–8 w tabelach, 9–15 dopisuje tdExtend), nowe wieże (Rozgwiazda, Muszla syreny, Zatopiony skarbiec), łączenie, wrogowie, miny; mapy i fale – 24b_podwodna_mapy.js
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Wymiar bieżącej mapy: pole w/h w TD_LEVELS (nowe mapy 960×540, stare z Fasolki 360×640) – ustawia tdStart.
// Mapa w skali 1:1, widok przesuwany palcem (kamera TDcam, tdTf w 26_podwodna_wyglad.js).
let TD_W = 960,
  TD_H = 540;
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
  caus: "rgba(255,240,250,.22)", // refleksy światła na podestach (kaustyka – tdPzCaustics w 26h)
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
    pathP: "#E4EEDD", pathM: "#E3D2B2", caus: "rgba(255,244,210,.26)", seam: "rgba(160,130,80,.3)", roadSh: "rgba(110,80,40,.3)" },
  // Głębina – ciemny granat i świecący turkusowy nalot
  { rock: "#3A3F8C", rockL: "#4D53A6", rockD: "#2E3274", rockDD: "#22265A", crust: "#58BCCF", crustL: "#9FE0EA", crustD: "#3B96AA",
    path: "#C8CCF0", pathL: "#E0E2FA", pathE: "#999FD4", arrow: "rgba(90,130,200,.55)", stone: "#8C9CC8", stoneL: "#B2C0E4", stoneD: "#6A79A6",
    wall: "#232A5C", wallB: "#2C346C", wallBL: "#3B4584", sky1: "#2E6FB4", sky2: "#1D3F86", sky3: "#0F1D50", tint: "rgba(8,14,60,.38)",
    pathP: "#C4E4F4", pathM: "#BBBDE6", caus: "rgba(170,240,255,.22)", seam: "rgba(90,100,180,.32)", roadSh: "rgba(20,30,90,.4)" },
  // Las wodorostów – zielony mech i zielonkawa woda
  { rock: "#4F7A6E", rockL: "#65957F", rockD: "#3F6358", rockDD: "#304E46", crust: "#8CC870", crustL: "#C4E8A0", crustD: "#62A452",
    path: "#EDE6CC", pathL: "#F8F3E2", pathE: "#C9BE98", arrow: "rgba(150,130,80,.55)", stone: "#A3BE9A", stoneL: "#C6DABC", stoneD: "#7F9C78",
    wall: "#2F4A44", wallB: "#3A5A52", wallBL: "#4C7266", sky1: "#7FD9C0", sky2: "#2F9A8C", sky3: "#1B4E5E", tint: "rgba(60,170,110,.14)",
    pathP: "#E2EFD4", pathM: "#E0D6B6", caus: "rgba(228,255,205,.22)", seam: "rgba(130,120,80,.3)", roadSh: "rgba(40,70,50,.35)" },
  // Rów krakena – fioletowa skała, czerwone korale, mroczna woda
  { rock: "#5A3A78", rockL: "#70499A", rockD: "#472E62", rockDD: "#36224C", crust: "#E2829A", crustL: "#F3B6C4", crustD: "#B85A76",
    path: "#E2CDE6", pathL: "#F0E3F2", pathE: "#BB9AC4", arrow: "rgba(150,100,170,.55)", stone: "#AE90BE", stoneL: "#CDB5DA", stoneD: "#866A99",
    wall: "#2E1F48", wallB: "#3A2858", wallBL: "#4E3870", sky1: "#8E6FD0", sky2: "#4A3496", sky3: "#20164E", tint: "rgba(50,10,70,.36)",
    pathP: "#D8D6F0", pathM: "#D8BCD8", caus: "rgba(255,214,236,.2)", seam: "rgba(140,90,150,.32)", roadSh: "rgba(70,20,70,.38)" },
  // Podwodny Skarb Prozura – jaśniejsza lila skała (odcina się od granatowego tła), przygaszone złoto piasku (rysowany w 26h),
  // trasa z desek pokładu (path*), odcinek z prądem „+” to bordowy chodnik (pathP, brzeg pathPE, jasny tylny brzeg pathPL), a „-” – turkusowy (pathM, pathME, pathML), mosiężne okucia wież, bramy i kolumny bąbelków (stone*), granatowa głębia
  { rock: "#8466BE", rockL: "#9D82D4", rockD: "#694DA2", rockDD: "#513984", crust: "#E3BC6E", crustL: "#F2D9A2", crustD: "#C29452",
    path: "#B4835C", pathL: "#D2A57A", pathE: "#7A5238", arrow: "rgba(255,236,196,.85)", stone: "#C39D68", stoneL: "#E2C690", stoneD: "#8F6D48",
    wall: "#1A2E74", wallB: "#223B88", wallBL: "#2D4A9C", sky1: "#2D6FC2", sky2: "#1C428F", sky3: "#122A68", tint: "rgba(0,0,0,0)",
    pathP: "#9E2C45", pathPE: "#4E1626", pathPL: "#B8455E", pathM: "#2E8A8C", pathME: "#16474F", pathML: "#55B5AE", caus: "rgba(255,248,222,.28)", seam: "rgba(84,50,28,.5)", roadSh: "rgba(40,26,90,.5)",
    coral1: "#EFA24A", coral2: "#B48AEA", coral3: "#45C4B4", coral4: "#F0C468", kelp: "#3BB89C", kelpD: "#2A8E86" },
];
function tdPal(i) {
  Object.assign(TDC, TDC0, TD_PALS[i] || {});
  if (typeof tdLookPal === "function") tdLookPal(i); // kolory bogatego wyglądu (26h)
}
// Wieże: cost – cena w monetach, up – ulepszenia [monety, energia], wartości dla poziomów 1–8 (9–15 dopisuje tdExtend niżej).
// multi – ile celów naraz, kslow – spowolnienie od kolców, bspl – zasięg pękającej bańki, weak – premia do obrażeń na stwory w bańce,
// pierce – przebija pancerz, crit – co który strzał podwójny; lv3/lv5/lv8 – opis umiejętności odblokowanej na tym poziomie
// (lv8 – mistrzowska, sprawdzana przez tdMaster).
// fa – farma kryształków (nie strzela, w czasie fali daje energię co gen s). mut: 1 – wieża z mutacji (łączenie dwóch wież).
// Zasięg „cała mapa” (Strażnica i mutacje ze Strażnicy: Diamentowa iglica, Latarnia, Wulkan, Gejzer)
const TD_ALL = 999;
const TD_TOWERS = {
  // Każda wieża ma swoją rolę i trzy progi: na 3., 5. i 8. poziomie dostaje nową umiejętność (opis: lv3, lv5, lv8).
  // Kryształowa – szybkostrzelna, w jeden cel. Celuje w stwora najbliżej kryształu i trzyma się go aż do końca:
  // od 3. poziomu „skupienie” – każde kolejne trafienie w ten sam cel mocniejsze o foc (najwyżej fmax), zmiana celu zeruje.
  kr: {
    n: "Kryształowa",
    d: "Szybkie strzały w jednego stwora – tego najbliżej kryształu. Im dłużej strzela w ten sam cel, tym mocniej bije.",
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
    dmg: [8, 12, 21, 31, 47, 63, 84, 112],
    rng: [82, 86, 90, 94, 98, 102, 106, 112],
    rate: [0.5, 0.45, 0.4, 0.36, 0.32, 0.29, 0.26, 0.23],
    foc: [0, 0, 0.1, 0.1, 0.1, 0.1, 0.1, 0.2],
    fmax: [0, 0, 0.5, 0.5, 0.5, 0.5, 0.5, 1],
    pierce: [0, 0, 0, 0, 1, 1, 1, 1],
    lv3: "skupienie: każde kolejne trafienie w ten sam cel +10% obrażeń (najwyżej +50%)",
    lv5: "przebija pancerz krabów",
    lv8: "skupienie +20% za trafienie, najwyżej +100%",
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
// ---------- nowe wieże do budowy (Muszla syreny i Skarbiec nie łączą się w mutacje – nomix; Rozgwiazda tak) ----------
// Rozgwiazda – bumerang: rzuca wirującą rozgwiazdę, która leci prosto aż do końca zasięgu i wraca,
// raniąc po drodze wszystko, przez co przeleci (w obie strony). Kruszy pancerz (shred – o tyle mniej pancerza na stałe).
TD_TOWERS.rg = {
  n: "Rozgwiazda",
  d: "Bumerang: rzuca wirującą rozgwiazdę, która leci do końca zasięgu i wraca – rani każdego stwora po drodze, tam i z powrotem. Świetna na długich prostych odcinkach trasy.",
  cost: 55,
  up: [
    [40, 1],
    [65, 2],
    [100, 3],
    [145, 4],
    [195, 5],
    [260, 6],
    [340, 7],
  ],
  dmg: [9, 12, 16, 22, 28, 36, 46, 58],
  rng: [92, 96, 100, 104, 108, 112, 116, 122],
  rate: [1.3, 1.23, 1.16, 1.1, 1.04, 0.98, 0.93, 0.87],
  multi: [1, 1, 1, 1, 2, 2, 2, 3],
  shred: [0, 0, 1, 1, 1, 1, 1, 2],
  lv3: "kruszy pancerz – trafienie zdziera 1 pancerza",
  lv5: "rzuca dwie rozgwiazdy naraz",
  lv8: "trzy rozgwiazdy, każda zdziera 2 pancerza",
};
// Muszla syreny – wsparcie: sama nie strzela, ale jej pieśń przyspiesza strzały wież w zasięgu (aura, nie sumuje się z drugą syreną).
TD_TOWERS.sy = {
  n: "Muszla syreny",
  d: "Wsparcie: sama nie strzela, ale śpiewa – wieże w jej zasięgu strzelają szybciej. Postaw ją między kilkoma wieżami. Dwie syreny się nie sumują (działa silniejsza).",
  cost: 70,
  nomix: 1,
  aura: 1,
  up: [
    [50, 1],
    [80, 2],
    [120, 3],
    [165, 4],
    [215, 5],
    [280, 6],
    [360, 7],
  ],
  dmg: [0, 0, 0, 0, 0, 0, 0, 0],
  rng: [108, 112, 116, 120, 124, 128, 132, 138],
  rate: [1, 1, 1, 1, 1, 1, 1, 1],
  haste: [0.12, 0.14, 0.16, 0.18, 0.2, 0.22, 0.24, 0.27],
  srng: [0, 0, 0.1, 0.1, 0.12, 0.12, 0.14, 0.15],
  amp: [0, 0, 0, 0, 0.1, 0.12, 0.14, 0.16],
  lv3: "wieże w zasięgu sięgają o 10% dalej",
  lv5: "wieże w zasięgu zadają +10% obrażeń",
  lv8: "wieże w zasięgu przebijają pancerz",
};
// Zatopiony skarbiec – złoto: nie strzela, po każdej fali wypłaca monety; od 3. poziomu stwory pokonane w zasięgu
// dają dodatkowe monety (złoty pył), od 5. – odsetki od zaoszczędzonych monet. Najwyżej TD_SK_MAX skarbców na mapie.
TD_TOWERS.sk = {
  n: "Zatopiony skarbiec",
  d: "Złoto: nie strzela, ale po każdej fali wypłaca monety. Później dokłada złoty pył za stwory pokonane obok i odsetki od oszczędności – przyda się na drogie ulepszenia. Najwyżej 2 na mapie.",
  cost: 70,
  nomix: 1,
  bank: 1,
  up: [
    [50, 0],
    [75, 0],
    [105, 0],
    [140, 1],
    [180, 2],
    [235, 3],
    [300, 4],
  ],
  dmg: [0, 0, 0, 0, 0, 0, 0, 0],
  rng: [78, 81, 84, 87, 90, 93, 96, 100],
  rate: [1, 1, 1, 1, 1, 1, 1, 1],
  pay: [6, 9, 12, 16, 21, 27, 34, 42],
  dust: [0, 0, 1, 1, 1, 1, 1, 2],
  int: [0, 0, 0, 0, 0.02, 0.025, 0.03, 0.04],
  imax: [0, 0, 0, 0, 25, 30, 36, 45],
  lv3: "złoty pył: +1 moneta za stwora w zasięgu",
  lv5: "odsetki: po fali +2% monet (najwyżej 25)",
  lv8: "złoty pył +2, odsetki 4% (najwyżej 45)",
};
// ---------- mutacje Rozgwiazdy (rg + każda wieża, która strzela – razem z dawnymi 15 par) ----------
const TD_UP_MUT = [
  [90, 2],
  [140, 3],
  [200, 4],
  [270, 5],
  [350, 6],
  [440, 7],
  [560, 8],
];
// Korona cierniowa (rg+rg): pięć rozgwiazd naraz gwiazdą we wszystkie strony (jedna prosto w cel), każda zdziera pancerz
TD_TOWERS.kc = {
  n: "Korona cierniowa",
  d: "Mutacja: kolczasta rozgwiazda rzuca naraz pięć bumerangów we wszystkie strony – świetna w środku zakrętów, gdzie trasa jest dookoła. Każde trafienie zdziera pancerz.",
  mut: 1,
  up: TD_UP_MUT.map((u) => u.slice()),
  dmg: [13, 18, 24, 32, 42, 54, 69, 88],
  rng: [96, 100, 104, 108, 113, 118, 123, 130],
  rate: [1.35, 1.28, 1.21, 1.14, 1.08, 1.02, 0.96, 0.9],
  multi: [5, 5, 5, 5, 5, 5, 5, 5],
  shred: [1, 1, 1, 1, 1, 1, 1, 2],
  lv8: "każda rozgwiazda zdziera 2 pancerza",
};
// Kryształowa gwiazdka (kr+rg): gwiazdka odbija się od stwora do stwora (każde odbicie trochę słabsze), potem znika
TD_TOWERS.kg = {
  n: "Kryształowa gwiazdka",
  d: "Mutacja: ostra kryształowa gwiazdka odbija się od stwora do stwora – trafia kilka po kolei, zaczynając od tego najbliżej kryształu.",
  mut: 1,
  up: TD_UP_MUT.map((u) => u.slice()),
  dmg: [16, 22, 29, 38, 50, 64, 82, 104],
  rng: [102, 106, 110, 114, 119, 124, 129, 136],
  rate: [1, 0.95, 0.9, 0.86, 0.82, 0.78, 0.74, 0.7],
  chain: [3, 3, 4, 4, 5, 5, 6, 7],
  shred: [0, 0, 0, 0, 0, 0, 0, 1],
  lv8: "odbicia nie słabną, a każde trafienie zdziera 1 pancerza",
};
// Rafowa gwiazda (ko+rg): bumerang leci do największej grupy, tam wybucha koralowym pyłem (spowalnia) i wraca
TD_TOWERS.rf = {
  n: "Rafowa gwiazda",
  d: "Mutacja: koralowa rozgwiazda leci do największej grupy stworów, rani wszystko po drodze, nad grupą wybucha koralowym pyłem (spowalnia) i wraca.",
  mut: 1,
  up: TD_UP_MUT.map((u) => u.slice()),
  dmg: [12, 17, 23, 30, 40, 51, 66, 84],
  rng: [94, 98, 102, 106, 111, 116, 121, 128],
  rate: [1.45, 1.38, 1.31, 1.24, 1.17, 1.1, 1.04, 0.98],
  spl: [30, 33, 36, 39, 42, 45, 48, 52],
  kslow: [0.7, 0.67, 0.64, 0.61, 0.58, 0.55, 0.52, 0.48],
  multi: [1, 1, 1, 1, 1, 1, 1, 2],
  lv8: "rzuca dwie rozgwiazdy w dwie różne grupy",
};
// Pienista gwiazda (ba+rg): bumerang z piany – każdy trafiony stwór zwalnia i dostaje więcej obrażeń od wszystkich wież
TD_TOWERS.pn = {
  n: "Pienista gwiazda",
  d: "Mutacja: rozgwiazda z piany – bumerang, który prawie nie rani, ale każdy trafiony stwór (tam i z powrotem) zwalnia i dostaje więcej obrażeń od wszystkich wież.",
  mut: 1,
  up: TD_UP_MUT.map((u) => u.slice()),
  dmg: [7, 10, 13, 17, 22, 28, 36, 46],
  rng: [96, 100, 104, 108, 113, 118, 123, 130],
  rate: [1.25, 1.19, 1.13, 1.07, 1.02, 0.97, 0.92, 0.87],
  slow: [0.65, 0.62, 0.59, 0.56, 0.53, 0.5, 0.47, 0.44],
  sd: [1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.1],
  weak: [0.15, 0.16, 0.17, 0.18, 0.2, 0.22, 0.24, 0.26],
  multi: [1, 1, 1, 1, 1, 1, 1, 2],
  lv8: "rzuca dwie pieniste rozgwiazdy naraz",
};
// Spadająca gwiazda (rg+st): na całej mapie gwiazda spada z góry na najsilniejszego stwora – wybuch i mocne kruszenie pancerza
TD_TOWERS.sg = {
  n: "Spadająca gwiazda",
  d: "Mutacja: na całej mapie z góry spada gwiazda na najsilniejszego stwora – wybuch rani też stwory obok, a trafiony traci dużo pancerza (na stałe, więc inne wieże też go łatwiej ranią).",
  mut: 1,
  up: TD_UP_MUT.map((u) => u.slice()),
  dmg: [44, 62, 84, 110, 145, 186, 238, 305],
  rng: [TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL, TD_ALL],
  rate: [2.3, 2.2, 2.1, 2, 1.9, 1.8, 1.7, 1.6],
  blast: [24, 26, 28, 30, 33, 36, 39, 42],
  shred: [2, 2, 2, 3, 3, 3, 3, 4],
  lv8: "wybuch zdziera pancerz także stworom obok",
};
// Wieże do zbudowania na pustym kręgu (mutacje powstają tylko z łączenia).
// Pierwsze cztery to wewnętrzny łuk menu budowy, reszta – zewnętrzny (tdArc w 27).
const TD_TORD = ["kr", "ko", "ba", "st", "rg", "fa", "sy", "sk"];
// Poziomy: 1–8 jak dawniej (monety + energia, 8. = mistrz z umiejętnością lv8), 9–15 – drogie, tylko za monety.
// 15. poziom to Legenda (TD_LEG_*): wieże wokół zadają więcej obrażeń, a strzały legendy przebijają pancerz.
const TD_LVMAX = 15,
  TD_LVM = 8, // poziom mistrza (umiejętność lv8)
  TD_LEG_R = 120, // zasięg aury legendy (sąsiednie kręgi są ok. 100–120 od siebie)
  TD_LEG_D = 0.15, // +15% obrażeń dla wież w aurze legendy
  TD_SHRED_MAX = 4, // Rozgwiazda zdziera najwyżej tyle pancerza
  TD_SK_MAX = 2, // najwyżej tyle skarbców na mapie
  // Ceny poziomów 9–15 (monety, bez energii) – mnożone przez „wielkość” wieży (tdLateMul)
  TD_LATE = [500, 700, 950, 1250, 1600, 2000, 2500];
// Czy wieża jest mistrzem (od 8. poziomu) – wtedy działa umiejętność lv8
function tdMaster(w) {
  return w.lv >= TD_LVM - 1;
}
// Czy wieża jest legendą (15. poziom)
function tdLegend(w) {
  return w.lv >= TD_LVMAX - 1;
}
// Wieże, które nie strzelają (perłopław, syrena, skarbiec)
function tdPassive(k) {
  const t = TD_TOWERS[k];
  return !!(t.farm || t.aura || t.bank);
}
// Dopisuje poziomy 9–15 do tabel wież: obrażenia +13% na poziom, strzały o 3% szybsze, zasięg +3,
// wybuchy +1,5, co kilka poziomów jeden cel więcej; ceny z TD_LATE (droższe dla droższych wież).
function tdLateMul(t) {
  return Math.max(0.9, Math.min(1.3, t.up[6][0] / 330));
}
function tdExtend(t) {
  const N = TD_LVMAX,
    r2 = (v) => Math.round(v * 100) / 100,
    grow = {
      dmg: (v, i) => Math.round(v * Math.pow(1.13, i)),
      rng: (v, i) => (v >= TD_ALL || !v ? v : v + 3 * i),
      rate: (v, i) => (t.farm || t.aura || t.bank ? v : r2(v * Math.pow(0.97, i))),
      spl: (v, i) => Math.round(v + 1.5 * i),
      blast: (v, i) => Math.round(v + 1.5 * i),
      bspl: (v, i) => Math.round(v + 1.5 * i),
      multi: (v, i, lv) => v + (lv >= 12 ? 1 : 0) + (lv >= 15 ? 1 : 0),
      chain: (v, i, lv) => v + (lv >= 11 ? 1 : 0) + (lv >= 13 ? 1 : 0) + (lv >= 15 ? 1 : 0),
      slow: (v, i) => Math.max(0.15, r2(v * Math.pow(0.985, i))),
      kslow: (v, i) => (v ? Math.max(0.15, r2(v * Math.pow(0.985, i))) : 0),
      sd: (v, i) => r2(v + 0.1 * i),
      weak: (v, i) => r2(v + 0.02 * i),
      gen: (v, i) => r2(v * Math.pow(0.96, i)),
      poi: (v, i) => Math.round(v * Math.pow(1.13, i)),
      frz: (v, i) => r2(v + 0.06 * i),
      kb: (v, i) => v + 3 * i,
      haste: (v, i) => r2(v + 0.01 * i),
      srng: (v, i) => r2(v + 0.01 * i),
      amp: (v, i) => r2(v + 0.01 * i),
      pay: (v, i) => Math.round(v * Math.pow(1.12, i)),
      int: (v, i) => r2(v + 0.003 * i),
      imax: (v, i) => v + 8 * i,
    };
  for (const key in t) {
    const a = t[key];
    if (key === "up" || !Array.isArray(a) || a.length !== TD_LVM) continue;
    const last = a[TD_LVM - 1],
      f = grow[key] || ((v) => v);
    for (let i = 1; a.length < N; i++) a.push(f(last, i, TD_LVM + i));
  }
  const m = tdLateMul(t);
  if (t.up.length === TD_LVM - 1) for (const g of TD_LATE) t.up.push([Math.round((g * m) / 10) * 10, 0]);
  // 15. poziom – Legenda: aura dla wież obok (i przebijanie pancerza dla wież, które strzelają)
  if (!t.lv15) t.lv15 = `Legenda: +${Math.round(100 * TD_LEG_D)}% obrażeń dla wież obok` + (t.farm || t.aura || t.bank ? "" : ", przebija pancerz");
}
for (const k in TD_TOWERS) tdExtend(TD_TOWERS[k]);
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
// Wymiana monet na energię (dotknięcie licznika ◆): 1◆ za TD_SWAP monet, każda kolejna w tej grze o TD_SWAP_UP droższa (TD.swapN)
const TD_SWAP = 150,
  TD_SWAP_UP = 50;
const tdSwapCost = () => TD_SWAP + TD_SWAP_UP * (TD.swapN || 0);
const TD_MERGE = 8,
  TD_MERGE_D = 150,
  // Każda para daje inną mutację (5 wież, które strzelają → 15 par). Mutacje z zasięgiem na całą mapę (dia, lm, wul, gej, sg) wymagają Strażnicy.
  TD_MIX = {
    "kr+kr": "jez", "kr+st": "dia", "ko+ko": "uk", "ko+kr": "grad", "ba+ba": "wir", "ba+ko": "gab", "st+st": "lm", "ko+st": "wul", "ba+kr": "lod", "ba+st": "gej",
    "rg+rg": "kc", "kr+rg": "kg", "ko+rg": "rf", "ba+rg": "pn", "rg+st": "sg",
  };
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
