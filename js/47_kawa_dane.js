// 47_kawa_dane.js — Kraina kawy (BI=4, kosmiczna strzelanka): palety, etapy, wrogowie, fale, bonusy, czapki, zapis KWS
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Myszka leci statkiem-filiżanką na dole pionowego ekranu, strzela ziarnami kawy, a z góry nadlatują fale słodkich stworków.
// Każdy etap ma 8 fal: 4. to karmelowy deszcz, 6. złote ziarna, 8. boss. Współrzędne to piksele ekranu gry (VW × VH).

// ---------- palety (pięć z dokumentu: kawowa, różowa, fioletowa, miętowa, złota) ----------
// b – korpus, bD – cień, bL – światło, c – krem/lukier, cD – cień kremu, a – akcent (owoce), s – posypka
const KW_PAL = {
  kawa: { b: "#8C5638", bD: "#6A3C27", bL: "#B47E56", c: "#FFF1DE", cD: "#EED3B2", a: "#E8505F", s: "#FFC56B" },
  roz: { b: "#EE8AAF", bD: "#CF6890", bL: "#FFB9D1", c: "#FFF1F6", cD: "#F6CDDD", a: "#E8435E", s: "#8FD9F0" },
  fio: { b: "#9D7EE2", bD: "#7A5DC6", bL: "#C4ACF6", c: "#F5EEFF", cD: "#DECDF6", a: "#5767D6", s: "#FFC2E0" },
  mie: { b: "#5EC5BF", bD: "#3E9DA2", bL: "#97E4DB", c: "#EFFFFB", cD: "#C6EDE7", a: "#4A86DE", s: "#FFB6D2" },
  zlo: { b: "#E1A146", bD: "#BF7D2D", bL: "#F8CB7C", c: "#FFF7E3", cD: "#F1DCAE", a: "#DB5B3D", s: "#FF9FC0" },
};
// stałe kolory biomu (statek, interfejs, oczy stworków, pociski)
const KWC = {
  mask: "#3B2230", // ciemna „maska” wokół oczu stworków
  eye: "#FFE27A",
  eyeG: "255,214,110",
  cream: "#FFF4E6",
  creamD: "#EBD4B8",
  choc: "#6B3F2C",
  chocD: "#4E2C20",
  caramel: "#E9A54C",
  caramelD: "#C77F2E",
  leaf: "#7CC05A",
  leafD: "#5A9A45",
  cherry: "#E8455A",
  cherryL: "#FF8C95",
  flower: "#FFFFFF",
  ink: "#4A3040",
  // interfejs w kawowych odcieniach (przyciski z referencji)
  ui: "rgba(255,248,240,.94)",
  uiSh: "rgba(92,52,52,.22)",
  uiT: "#6B3F3A",
  uiS: "#9C7468",
  ring: "#FFF1E4",
  ringD: "#E9D2C2",
  disc: "#8E5A4A",
  discD: "#6E4236",
};

// ---------- etapy ----------
// img – tło z referencji (img/tlo_kawa_<img>.webp), sky – kolory nieba (góra, środek, dół),
// pal – paleta stworków, mix – druga paleta (co któryś stworek), hp/fire/dive – mnożniki trudności, boss – rodzaj bossa
const KW_STAGES = [
  {
    n: "Plantacja kawy",
    sub: "Krzewy kawowca, młynki i strumienie mleka",
    img: "plantacja",
    sky: ["#7C5C9E", "#B88FB8", "#F1C9C4"],
    pal: "kawa",
    mix: "zlo",
    hp: 1.2,
    fire: 1.2,
    dive: 1.15,
    boss: "mlynek",
    diff: 1,
  },
  {
    n: "Waflowe kaskady",
    sub: "Gofry, pianka i różowe wodospady",
    img: "wafle",
    sky: ["#8A5FA8", "#D49AC2", "#FBD3DA"],
    pal: "roz",
    mix: "kawa",
    hp: 1.4,
    fire: 1.35,
    dive: 1.3,
    boss: "cupcake",
    diff: 2,
  },
  {
    n: "Karmelowa rzeka",
    sub: "Mostki nad rzeką kawy z mlekiem",
    img: "rzeka",
    sky: ["#7A5590", "#C48FAE", "#F6CDB8"],
    pal: "zlo",
    mix: "roz",
    hp: 1.6,
    fire: 1.5,
    dive: 1.45,
    boss: "latte",
    diff: 3,
  },
  {
    n: "Fabryka ekspresów",
    sub: "Rury, zębatki i kłęby pary",
    img: "fabryka",
    sky: ["#5E4C94", "#9C82C8", "#E2C6EC"],
    pal: "fio",
    mix: "mie",
    hp: 1.8,
    fire: 1.65,
    dive: 1.6,
    boss: "ekspres",
    diff: 4,
  },
  {
    n: "Latte nocą",
    sub: "Gwiazdy, księżyc z pianki i świecące kryształy",
    img: "noc",
    sky: ["#231C55", "#4E3C8C", "#9C7CC6"],
    pal: "mie",
    mix: "fio",
    hp: 2,
    fire: 1.8,
    dive: 1.75,
    boss: "krol",
    diff: 5,
  },
];
const KW_WAVES = 8, // fale w etapie (ostatnia to boss)
  KW_RAIN = 4, // fala karmelowego deszczu
  KW_GOLD = 6; // fala złotych ziaren
// karmelowy deszcz: średnio co ile s spada kropla (mniej o 0,03 s na etap), część kropli celuje w statek, ostrzeżenie u góry (s)
const KW_RAIN_EVERY = 0.68,
  KW_RAIN_AIM = 0.2,
  KW_RAIN_WARN = 1.05;

// ---------- wrogowie ----------
// hp – wytrzymałość (× mnożnik etapu), r – promień trafienia, sh – strzela (rodzaj pocisku), fr – średnio co ile s strzela,
// dv – jak chętnie nurkuje (0 = wcale), bean – ile ziaren wypada, mv – ruch w szyku (sway, orbit, sine, fade)
const KW_EN = {
  ziarno: { n: "Skrzydlate ziarno", hp: 1, r: 15, dv: 2.2, bean: 1, mv: "sway" },
  babeczka: { n: "Latająca babeczka", hp: 3, r: 18, sh: "car", fr: 7, dv: 0.6, bean: 2, mv: "sway" },
  filizanka: { n: "Wroga filiżanka", hp: 2, r: 17, sh: "milk", fr: 4.2, dv: 0.3, bean: 1, mv: "sway" },
  slajm: { n: "Kawowy slajm", hp: 3, r: 17, dv: 0.8, bean: 1, mv: "sway", split: "slajmik" },
  slajmik: { n: "Mały slajm", hp: 1, r: 10, dv: 0, bean: 0, mv: "free" },
  paczek: { n: "Pączek", hp: 3, r: 17, sh: "berry", fr: 6.5, dv: 0.7, bean: 2, mv: "orbit" },
  cukier: { n: "Kostka cukru", hp: 2, r: 15, dv: 1, bean: 1, mv: "sway", split: "kostka" },
  kostka: { n: "Okruch cukru", hp: 1, r: 8, dv: 0, bean: 0, mv: "free" },
  motyl: { n: "Kawowy motyl", hp: 2, r: 15, dv: 1.4, bean: 1, mv: "sine" },
  anyz: { n: "Gwiazdka anyżu", hp: 2, r: 14, dv: 0, bean: 1, mv: "free" },
  duch: { n: "Duszek pianki", hp: 3, r: 18, sh: "foam", fr: 5, dv: 0, bean: 2, mv: "fade" },
  // złote ziarno z 6. fali: nie rani, przelatuje bokiem; zestrzelone zostawia złote ziarno = +1 ser
  zlote: { n: "Złote ziarno", hp: 1, r: 14, dv: 0, bean: 0, mv: "free", safe: 1, gold: 1 },
};
// rodzaje pocisków wroga: r – promień, col – kolor środka, glow – poświata. Wszystkie jasne, żeby nie myliły się
// z brązowymi ziarnami gracza (uwaga z planu: czytelność na telefonie).
// rim – ciemniejsza obwódka kropli: pocisk widać także na jasnym niebie (np. dół nieba w Waflowych kaskadach)
const KW_SHOTS = {
  milk: { r: 5.5, col: "#FFFFFF", glow: "255,170,205", rim: "#B8467A", v: 150 },
  car: { r: 6, col: "#FFE7B8", glow: "255,190,120", rim: "#B0601C", v: 135 },
  berry: { r: 5.5, col: "#FFD2E4", glow: "240,90,150", rim: "#A82A62", v: 150 },
  foam: { r: 6.5, col: "#F4ECFF", glow: "180,150,255", rim: "#6A4FC4", v: 125 },
  cherry: { r: 9, col: "#FF7C8C", glow: "232,69,90", rim: "#9E1E38", v: 120 },
  bean: { r: 6, col: "#FFE2C8", glow: "255,150,120", rim: "#B04E34", v: 170 },
  big: { r: 11, col: "#FFFFFF", glow: "255,160,210", rim: "#B8467A", v: 105 },
};

// ---------- fale ----------
// Grupa: [rodzaj, szyk, rzędy, kolumny, wejście, opóźnienie s]. Szyki: grid, v, arc, two, line, ring.
// Wejścia: L/R – z boku po łuku, T – z góry, S – zawijas z rogu. Rodzaj „anyz” leci od razu w dół (bez szyku).
const KW_WDEF = [
  // 1. Plantacja kawy
  [
    [["ziarno", "grid", 2, 4, "L", 0]],
    [["babeczka", "grid", 1, 3, "T", 0], ["ziarno", "line", 1, 5, "R", 1.2]],
    [["filizanka", "arc", 1, 5, "S", 0], ["ziarno", "two", 2, 2, "L", 1.4]],
    [["ziarno", "line", 1, 4, "T", 0]],
    [["slajm", "v", 1, 5, "R", 0], ["filizanka", "line", 1, 3, "L", 1.6]],
    [["babeczka", "line", 1, 3, "T", 0]],
    [["babeczka", "grid", 1, 3, "T", 0], ["ziarno", "grid", 1, 4, "L", 1], ["filizanka", "grid", 1, 3, "R", 2.2]],
  ],
  // 2. Waflowe kaskady
  [
    [["babeczka", "grid", 1, 3, "T", 0], ["ziarno", "grid", 1, 4, "S", 1]],
    [["paczek", "arc", 1, 4, "L", 0], ["cukier", "line", 1, 4, "R", 1.3]],
    [["filizanka", "v", 1, 5, "T", 0], ["ziarno", "two", 2, 2, "S", 1.5]],
    [["cukier", "line", 1, 4, "T", 0]],
    [["slajm", "grid", 2, 3, "L", 0], ["paczek", "line", 1, 3, "R", 1.8]],
    [["ziarno", "line", 1, 4, "T", 0]],
    [["babeczka", "grid", 1, 4, "T", 0], ["paczek", "grid", 1, 3, "S", 1.2], ["filizanka", "two", 2, 2, "L", 2.4]],
  ],
  // 3. Karmelowa rzeka
  [
    [["motyl", "grid", 2, 4, "S", 0]],
    [["filizanka", "arc", 1, 5, "L", 0], ["cukier", "grid", 1, 4, "R", 1.3]],
    [["paczek", "v", 1, 5, "T", 0], ["motyl", "two", 2, 2, "S", 1.5]],
    [["motyl", "line", 1, 4, "T", 0]],
    [["babeczka", "grid", 2, 3, "T", 0], ["slajm", "line", 1, 4, "L", 1.6]],
    [["cukier", "line", 1, 4, "T", 0]],
    [["motyl", "grid", 1, 5, "S", 0], ["filizanka", "grid", 1, 4, "R", 1.2], ["paczek", "two", 2, 2, "L", 2.6]],
  ],
  // 4. Fabryka ekspresów
  [
    [["filizanka", "grid", 2, 4, "T", 0], ["anyz", "line", 1, 3, "T", 2.5]],
    [["cukier", "v", 1, 5, "L", 0], ["motyl", "line", 1, 4, "R", 1.2], ["anyz", "line", 1, 3, "T", 3]],
    [["slajm", "arc", 1, 5, "S", 0], ["babeczka", "two", 2, 2, "T", 1.4]],
    [["paczek", "line", 1, 4, "T", 0]],
    [["paczek", "grid", 2, 3, "R", 0], ["anyz", "line", 1, 4, "T", 2], ["ziarno", "line", 1, 5, "L", 1]],
    [["motyl", "line", 1, 4, "T", 0]],
    [["babeczka", "grid", 1, 4, "T", 0], ["filizanka", "arc", 1, 5, "S", 1], ["anyz", "line", 1, 4, "T", 3], ["cukier", "two", 2, 2, "L", 2.2]],
  ],
  // 5. Latte nocą
  [
    [["duch", "grid", 1, 4, "T", 0], ["motyl", "line", 1, 5, "S", 1]],
    [["paczek", "arc", 1, 5, "L", 0], ["anyz", "line", 1, 4, "T", 2], ["filizanka", "line", 1, 3, "R", 1.4]],
    [["duch", "v", 1, 5, "T", 0], ["cukier", "two", 2, 2, "S", 1.2]],
    [["duch", "line", 1, 3, "T", 0]],
    [["slajm", "grid", 2, 3, "R", 0], ["babeczka", "line", 1, 4, "L", 1.2], ["anyz", "line", 1, 3, "T", 2.4]],
    [["motyl", "line", 1, 4, "T", 0]],
    [["duch", "grid", 1, 4, "T", 0], ["paczek", "grid", 1, 4, "S", 1], ["filizanka", "two", 2, 2, "L", 2], ["anyz", "line", 1, 4, "T", 3.2]],
  ],
];

// ---------- statek, broń i bonusy ----------
const KW_HP = 3, // serca na start
  KW_HPMAX = 5,
  KW_LVMAX = 5, // poziomy broni
  KW_LVNEED = [0, 8, 12, 16, 20], // ziarna potrzebne na kolejny poziom broni (z 1. na 2. – 8 itd.)
  KW_MAXBEANS = 15, // na najwyższym poziomie: tyle ziaren = +1 ser
  KW_FIRE = 0.25, // odstęp strzałów w sekundach
  KW_BSPD = 620, // prędkość ziaren gracza
  KW_SPD = 270, // prędkość statku z klawiatury
  KW_INV = 1.5, // nietykalność po trafieniu (s)
  KW_POW0 = 1, // ładunki „Wybuchu espresso” na start etapu
  KW_POWMAX = 3,
  KW_DROP = 0.045; // szansa na bonus z pokonanego stworka (plus jeden pewny „niosący” stworek w fali)
// Bonusy: t – czas działania (s, 0 = do wykorzystania), w – waga losowania, ico – rysunek ikonki (kwIco w 49e)
const KW_BON = {
  dbl: { n: "Podwójne espresso", sub: "dwa dodatkowe strumienie", t: 10, w: 5 },
  mill: { n: "Młynek", sub: "szybsze strzały", t: 10, w: 5 },
  shield: { n: "Mleczna tarcza", sub: "przyjmie jedno trafienie", t: 0, w: 4 },
  sugar: { n: "Kostka cukru", sub: "nietykalność – taranuj!", t: 5, w: 2 },
  turbo: { n: "Turbo kofeina", sub: "szybszy lot i ostrzał", t: 7, w: 3 },
  gold: { n: "Złote ziarno", sub: "+1 ser", t: 0, w: 3 },
  heart: { n: "Serce", sub: "+1 życie", t: 0, w: 1 },
  power: { n: "Wybuch espresso", sub: "+1 ładunek mocy", t: 0, w: 1 },
};

// ---------- nagrody ----------
// Ser: za każdą odpartą falę + premia za wygraną (win) + złote ziarna i pełne ziarna z najwyższego poziomu broni.
const KW_PERWAVE = 2,
  KW_WIN = [10, 14, 18, 22, 28];
// Czapki za etapy (7. pole w HDB = 1 – nie wypadają ze skrzyń)
// k: "win" – za wygraną, "perf" – za wygraną bez utraty serca, "hard" – za wygraną w trybie Podwójne espresso
const KW_HATS = [
  { id: "kw_filizanka", lv: 0, k: "win" },
  { id: "kw_pianka", lv: 1, k: "win" },
  { id: "kw_smietanka", lv: 2, k: "win" },
  { id: "kw_zebatka", lv: 3, k: "win" },
  { id: "kw_korona", lv: 4, k: "win" },
  { id: "kw_latte", lv: 2, k: "perf" },
  { id: "kw_espresso", lv: 4, k: "hard" },
];
// ---------- tryb „Podwójne espresso” ----------
// Dostępny dla etapu po zwykłej wygranej. Mnożniki trudności (zdrowie stworków, ostrzał, nurkowanie, prędkość pocisków,
// zdrowie bossa) i nagrody w serze. Zapis: KWS.hwon / KWS.hbest, przełącznik na ekranie wyboru: KWS.hm.
// mnożnik zdrowia bossów w zwykłym trybie (tryb trudny mnoży jeszcze przez KW_HARD.boss)
const KW_BOSS_HP = 1.3;
const KW_HARD = { hp: 1.5, fire: 1.35, dive: 1.25, shot: 1.12, boss: 1.35, cheese: 1.5 };
// ---------- muzyka etapów ----------
// tr – przesunięcie tonacji (półtony), st – długość ósemki (s), lead – głos melodii (kwLeadNote w 50:
// gwizdek, marimba, flet, kalimba, wibrafon), bell – dzwoneczki nad akordem
const KW_MUS = [
  { tr: 0, st: 0.25, lead: "gwizdek", bell: 0 },
  { tr: 2, st: 0.235, lead: "marimba", bell: 1 },
  { tr: -2, st: 0.26, lead: "flet", bell: 0 },
  { tr: -3, st: 0.225, lead: "kalimba", bell: 0 },
  { tr: -5, st: 0.3, lead: "wibrafon", bell: 1 },
];

// ---------- zapis ----------
// unl – odblokowane etapy, won/perf/best – wygrane, wygrane bez straty serca, najdalsza fala;
// hwon/hbest – to samo w trybie Podwójne espresso, hm – czy przełącznik trybu jest włączony
let KWS = { unl: 1, won: [], perf: [], best: [], hwon: [], hbest: [], hm: 0 };
try {
  const s = JSON.parse(localStorage.getItem("fasolka_kw") || "null");
  s && s.won && (KWS = Object.assign(KWS, s));
} catch (t) {}
function kwSave() {
  try {
    localStorage.setItem("fasolka_kw", JSON.stringify(KWS));
  } catch (t) {}
}
