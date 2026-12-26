// 24_podwodna_dane.js — Little Bean Defense, dane cz. 1: barwy pyłu (TDC), energia ◆, wrogowie (stwory); wieże – 24c_niebo_wieze.js, mapy – 24b_podwodna_mapy.js, fale – 24h_niebo_fale.js
// Wymiar bieżącej mapy: pole w/h w TD_LEVELS (nowe mapy 960×540, stare z Fasolki 360×640) – ustawia tdStart.
// Mapa w skali 1:1, widok przesuwany palcem (kamera TDcam, tdTf w 26_podwodna_wyglad.js).
let TD_W = 960,
  TD_H = 540;
// Barwy pyłu i iskierek przy budowie, ulepszaniu i trafieniach (tdFx w 25, 25b, 26c). Kolory map – 28 i 28q.
const TDC = { stoneL: "#C9C4EA", crys: "#A9E6FA", crysL: "#E6F9FF" };
// Pył przy budowie na kolejnych mapach (indeks = numer mapy w TD_LEVELS)
const TD_PYL = ["#C9C4EA", "#E2D4AE", "#B2C0E4", "#A9B4DE"];
function tdPal(i) {
  TDC.stoneL = TD_PYL[i] || TD_PYL[0];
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
// stun – [co ile s, zasięg, czas ogłuszenia wież], weln – [co ile s, zasięg, na ile s] kłębek oplątuje jedną wieżę (dotknięcie ją rozplątuje), boss – wielki stwór (pasek zdrowia u góry, zdrowie liczone od długości mapy)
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
  kot: { n: "Kot Kłębuś", hp: 640, sp: 16, gold: 90, r: 24, lives: 10, armor: 2, top: 42, weln: [7, 130, 6], boss: 1 },
};
// Kolejność w zapowiedzi fali
const TD_EORD = ["lat", "chm", "kpt", "por", "bal", "zaj", "par", "duch", "sli", "isk", "pus", "boss", "kro", "kot"];
// Mnożnik zdrowia stwora t w fali o indeksie n: rośnie z falami (na długich mapach coraz szybciej).
// Boss: liczony od długości mapy, a w połowie mapy (boss środka) słabszy.
// TD_HPQ – wzrost zdrowia po 9. fali; mapa może mieć własny (pole hpq w TD_LEVELS – długie mapy rosną szybciej)
let TD_HPQ = 0.06;
// Moce wież (24g) przychodzą z ulepszeniami, więc pierwsze fale mają zdrowie jak dawniej, a pełne hpMul działa od 9. fali
let TD_MOC_OD = [0.4, 12]; // [część zdrowia w 1. fali, od której fali pełne]
const TD_MOC_HP = (n) => TD_MOC_OD[0] + (1 - TD_MOC_OD[0]) * Math.min(1, n / TD_MOC_OD[1]);
function tdHpMul(L, t, n) {
  // po ostatniej fali mapy: zdrowie z niej razy tdInfHp (33)
  const inf = tdInfHp(L, n) * tdTruHp(n); // trudny poziom (24i)
  n = Math.min(n, L.waves - 1);
  if (TD_EN[t].boss) return inf * L.bossMul * L.hpMul * (1 + 0.06 * L.waves) * (0.35 + (0.65 * (n + 1)) / L.waves);
  const late = Math.max(0, n - 8);
  return inf * L.hpMul * TD_MOC_HP(n) * (1 + 0.17 * n + (L.hpq || TD_HPQ) * late * late);
}
