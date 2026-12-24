// 24_podwodna_dane.js — Little Bean Defense, dane cz. 1: paleta TDC, energia ◆, wrogowie (stwory); wieże – 24c_niebo_wieze.js, mapy i fale – 24b_podwodna_mapy.js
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
  caus: "rgba(255,240,250,.22)",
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
}
// Limit energii ◆ – więcej nie da się uzbierać
const TD_EN_MAX = 20;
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
// Odcinki drogi, które przeszkadzają graczowi (mapa 3): TD_SEN – o tyle wolniej strzela wieża na sennym kręgu (pole senne mapy),
// TD_KUB – kubraczek z dywanika pochłania obrażenia równe tej części zdrowia stwora, TD_KUB_BOSS – u bossa
const TD_SEN = 0.25,
  TD_KUB = 0.15,
  TD_KUB_BOSS = 0.05;
// Stwory nieba: hp, sp – prędkość (px/s), gold – nagroda, r – promień, lives – ile żyć zabiera (3+ = ciężki, Podmuch go nie cofa),
// fly – o ile px leci nad drogą (tylko rysunek), top – o ile px nad stworem jest pasek zdrowia (bez pola: 8), armor – pancerz (odejmowany od każdego trafienia),
// noCloud – gęsta chmura na drodze go nie spowalnia, gust – [co ile s, zasięg, mnożnik prędkości, na ile s] przyspiesza stwory obok
// (nie siebie i nie bossa), mist – [co ile s, na ile s, mnożnik obrażeń] osłona z mgły,
// stun – [co ile s, zasięg, czas ogłuszenia wież], boss – wielki stwór (pasek zdrowia u góry, zdrowie liczone od długości mapy)
const TD_EN = {
  lat: { n: "Latawiec", hp: 10, sp: 50, gold: 2, r: 8, lives: 1, fly: 5 },
  chm: { n: "Chmurak", hp: 60, sp: 21, gold: 8, r: 11, lives: 2 },
  kpt: { n: "Kryształowy ptak", hp: 40, sp: 34, gold: 8, r: 9, lives: 2, armor: 4, fly: 6, top: 13, noCloud: 1 },
  por: { n: "Porywacz", hp: 30, sp: 30, gold: 9, r: 9, lives: 1, fly: 3, top: 12, gust: [5, 56, 1.5, 2] },
  duch: { n: "Duch chmur", hp: 150, sp: 19, gold: 18, r: 13, lives: 4, fly: 5, top: 10, mist: [10, 3, 0.6] },
  // nowe stwory (24.12.2026): split – [rodzaj, ile sztuk, część zdrowia] wysypuje po pęknięciu; umb – [ile ciosów przyjmie parasol, jak daleko za sobą osłania];
  // jump – [co ile s, o ile dalej, na ile s] skok; fog – [co ile s kłębek, ile s zostaje, promień, leczenie na s jako część zdrowia]; twin – po ilu s wraca pokonana z pary;
  // seed – [co ile s, ile nasionek, rodzaj stwora]; child – nie ma go w falach, pojawia się tylko z innego stwora
  bal: { n: "Balonik", hp: 45, sp: 25, gold: 5, r: 11, lives: 2, fly: 8, top: 13, split: ["lat", 3, 0.8] },
  par: { n: "Parasolnik", hp: 65, sp: 23, gold: 10, r: 10, lives: 2, top: 17, umb: [6, 75] },
  zaj: { n: "Zając wietrzny", hp: 38, sp: 27, gold: 8, r: 9, lives: 1, top: 14, jump: [5, 85, 0.75] },
  sli: { n: "Ślimak obłoczny", hp: 170, sp: 13, gold: 16, r: 12, lives: 3, top: 11, fog: [0.8, 5, 22, 0.05] },
  isk: { n: "Bliźniaczka iskierka", hp: 28, sp: 34, gold: 5, r: 8, lives: 1, fly: 6, top: 9, twin: 2.5 },
  pus: { n: "Siewka", hp: 14, sp: 38, gold: 1, r: 7, lives: 1, top: 10, child: 1 },
  boss: { n: "Burzowy wieloryb", hp: 620, sp: 16, gold: 90, r: 24, lives: 10, armor: 3, fly: 6, top: 20, stun: [6, 85, 1.6], boss: 1 },
  kro: { n: "Królowa dmuchawców", hp: 640, sp: 16, gold: 90, r: 24, lives: 10, armor: 2, fly: 4, top: 26, seed: [5, 2, "pus"], boss: 1 },
};
// Kolejność w zapowiedzi fali
const TD_EORD = ["lat", "chm", "kpt", "por", "bal", "zaj", "par", "duch", "sli", "isk", "pus", "boss", "kro"];
// Mnożnik zdrowia stwora t w fali o indeksie n: rośnie z falami (na długich mapach coraz szybciej).
// Boss: liczony od długości mapy, a w połowie mapy (boss środka) słabszy.
// TD_HPQ – wzrost zdrowia po 9. fali; mapa może mieć własny (pole hpq w TD_LEVELS – długie mapy rosną szybciej)
let TD_HPQ = 0.02;
const TD_INF_HP = 0.05;
function tdHpMul(L, t, n) {
  // gra bez końca: zdrowie z ostatniej fali mapy, a każda następna dokłada TD_INF_HP
  const inf = 1 + TD_INF_HP * Math.max(0, n + 1 - L.waves);
  n = Math.min(n, L.waves - 1);
  if (TD_EN[t].boss) return inf * L.bossMul * L.hpMul * (1 + 0.06 * L.waves) * (0.35 + (0.65 * (n + 1)) / L.waves);
  const late = Math.max(0, n - 8);
  return inf * L.hpMul * (1 + 0.17 * n + (L.hpq || TD_HPQ) * late * late);
}

