// 32_burza_mapa.js — Little Bean Defense, mapa 3 Krainy Wiatru „Burzowa przełęcz” (widok 3/4): barwy, układ ozdób (TP_BU), trasa, kręgi, fale i zmienny wiatr.
// Tu zmieniaj, co gdzie stoi. Rysunki: 32b (góry, woda), 32c (ozdoby), 32d (ruch, deszcz, pioruny), brama i baza – 32e. Opis pól układu – 24d (TP_M2).
// Numer w TD_LEVELS to 3 (po Wełnianej Dolinie), bo zapis gracza trzyma wyniki według numerów; kolejność w krainie ustala KR_M (31b).
// Paleta (użytkowniczka, 24.12.2026: ziemia zielona, bo niebieska „zlewa się z tłem”): ciemna leśna zieleń z delikatnym przejściem (miętowa była za podobna do mapy 2) – ziemia, granat – skały i chmury, krem – droga i mury, koral – dachy, rękawy, parasol, złoto – światło.
TP_ST.burzaM = Object.assign({}, TP_ST.mieta, {
  near: ["#3E6E52", "#37664A"],
  g: "#3B6A4D",
  gL: "128,186,122",
  gD: "8,40,44",
  rim: "#7DB687",
  bed: ["#26523A", "#204732"],
  sh: "rgba(5,26,32,.4)",
  laka: "#305D42",
  cien: "12,40,72",
  edge: ["#193D2D", "#26513A"],
  earth: ["#625CA6", "#7C76BE", "#968FD2"],
  road: "#26523A",
  fol: [
    ["#14372D", "#1A4133", "#214D3A", "#295C43"],
    ["#234D37", "#2D5D41", "#3B704C", "#4D835A"],
    ["#366A46", "#467D53", "#5E9564", "#81B17D"],
  ],
  leaf: ["#234D37", "#3B704C", "#5E9564", "#14372D"],
  stem: ["#234D37", "#467D53", "#14372D"],
  bark: ["#77628F", "#9A84AE", "#5C4A74"],
  bell: ["#F7B48F", "#FDD0B0", "#E08F74"],
  fl: "#FFFFFF",
  pal: { sky1: "#444A98", sky2: "#7C89D2", sky3: "#B3C1F2", pad: "#E0588F", padD: "#A33468", padIn: "#F7A9C6", plus: "#D94F8C", plusD: "#9C3468" },
  cl: ["#5D66B2", "#7580C8", "#98A5DF", "#C0CDF4"],
  oz: {
    rf: "#F4825F",
    rfL: "#FBA582",
    rfLL: "#FFD3B8",
    rfD: "#D9634B",
    rfDD: "#A8484A",
    piw: [
      ["#CDBEDC", "#EADFF0", "#FBF6FC", "#FFFFFF"],
      ["#D9CBB8", "#F4E9D8", "#FFF9EE", "#FFFFFF"],
    ],
  },
});
const BU_NIEB = { dd: "#3E68BC", d: "#5284D8", c: "#7DAEF0", l: "#BCD9FC", ll: "#E6F2FF" }, // błękit wody, wiatru i nakryć słupów bazy
  BU_WIATR = { fuga: "#6C93D6", d: "#8FB2EA", c: ["#C6DEFB", "#DAEAFD", "#B6D2F8", "#CFE3FC"] }; // płyty wiatru
// ---------- zmienny wiatr ----------
// Jeden na całą mapę: co L.wiatr sekund fali zmienia kierunek. TD.wiatr = { k – 1 w prawo albo -1 w lewo, t – ile s do zmiany, a – ile s od zmiany, n – ile razy się zmienił }.
// Na płytach „w” stwór idący z wiatrem biegnie jak na „+”, a pod wiatr idzie normalnie (testerzy, 24.12.2026: droga ma przeszkadzać graczowi, a nie pomagać; wcześniej zwalniał ×0,6).
const BU_ZWIATREM = 1.6,
  BU_PODWIATR = 1,
  BU_OBROT = 1.2; // BU_OBROT – tyle s obracają się rękawy i strzałka
let BU_W = 1; // do rysowania: od -1 do 1, płynnie (ustawia buWiatrRys)
const buWiatr = () => TD.wiatr || (TD.wiatr = { k: 1, t: TD.L.wiatr, a: 9, n: 0 });
// woła tdSim (25) tylko w czasie fali
function buWiatrUpd(dt) {
  if (!TD.L.wiatr) return;
  const w = buWiatr();
  w.a += dt;
  if ((w.t -= dt) > 0) return;
  w.k = -w.k;
  w.t = TD.L.wiatr;
  w.a = 0;
  if (w.n++ < 2) (tdMsg("Wiatr się odwrócił!", 1.8), tdSfx("gust"));
}
// mnożnik prędkości stwora na płytach wiatru (tdEnemySpeed, 25c)
const buWiatrK = (e) => (e.dir === buWiatr().k ? BU_ZWIATREM : BU_PODWIATR);
function buWiatrRys() {
  const w = buWiatr(),
    u = CALM ? 1 : Math.min(1, w.a / BU_OBROT);
  BU_W = w.k * (2 * u * u * (3 - 2 * u) - 1);
}
// ---------- układ ----------
const TP_BU = {
  rim: TP_M1.rim,
  kryte: [0, 100, 960, 505],
  w: 42,
  zycie: [],
  bed: [
    [
      [-10, 440, 56],
      [-10, 510, 74],
      [60, 540, 50],
    ],
    [
      [985, 520, 70],
      [920, 545, 40],
    ],
  ],
  laki: [
    [
      [84, 180, 34],
      [126, 182, 32],
      [108, 164, 40],
    ], // skalne okno
    [
      [80, 504, 56],
      [36, 490, 46],
      [130, 516, 40],
      [170, 526, 40],
    ], // łapacz piorunów i pień
    [
      [880, 526, 42],
      [924, 526, 40],
      [838, 532, 24],
    ], // parasol
    [
      [462, 92, 26],
      [490, 90, 18],
      [434, 94, 16],
    ], // drzewo
    [
      [634, 292, 26],
      [660, 294, 18],
      [608, 295, 16],
    ], // kamienie w środku
  ],
  big: [
    // 1. góra: dwie skalne granie, między nimi przełęcz z widokiem na burzę
    ["buGory", 0, 0, 1, 0],
    ["buGory", 0, 0, 1, 1],
    // 2. prawa góra: Burzowa latarnia na urwisku – bohaterka mapy
    ["krz", 960, 172, 0.8, 0],
    ["krz", 838, 186, 0.45, 1],
    ["buLatarnia", 884, 198, 1.1],
    ["krz", 948, 214, 0.62, 1],
    ["ozPiwonie", 926, 219, 0.85, 1],
    ["krz", 842, 211, 0.36, 2],
    ["buSchodki", 0, 0, 1],
    ["krz", 842, 250, 0.5, 1],
    ["krz", 934, 256, 0.66, 0],
    ["krz", 962, 262, 0.7, 2],
    ["krz", 914, 262, 0.36, 2],
    // 3. lewa góra: skalne okno z dzwonkami, z boku strumyk deszczówki spływa do kałuży
    ["buOkno", 109, 180, 0.8],
    ["buStrumyk", 0, 0, 1],
    ["krz", 148, 189, 0.4, 2],
    ["krz", 118, 392, 0.4, 2],
    ["krz", 14, 376, 0.7, 1],
    // 4. lewy dół: łapacz piorunów i rozłupany pień
    ["krz", 0, 434, 1.2, 0],
    ["krz", 0, 486, 1.4, 0],
    ["buLapacz", 78, 506, 1.04],
    ["krz", 22, 524, 1, 1],
    ["krz", 54, 533, 0.55, 2],
    ["buGory", 158, 530, 0.9, 2],
    ["krz", 126, 537, 0.62, 2],
    ["krz", 204, 541, 0.85, 1],
    // 5. prawy dół: parasol z chmurką, głazy i krzewy na pierwszym planie
    ["krz", 974, 506, 1.3, 0],
    ["buGory", 938, 520, 0.9, 2],
    ["buParasol", 880, 538, 0.84],
    ["krz", 962, 548, 1.25, 1, , "r"],
    ["krz", 908, 548, 0.5, 2, , "r"],
    // 6. przełęcz: wielkie drzewo wygięte przez wiatr
    ["krz", 366, 52, 0.55, 0],
    ["krz", 398, 56, 0.4, 1],
    ["buDrzewo", 456, 96, 1.3],
    ["krz", 432, 101, 0.4, 2, , "r"],
    // pień, w który trafia piorun
    ["krz", 638, 74, 0.52, 0],
    ["buPien", 610, 84, 0.74],
    ["krz", 588, 87, 0.34, 1],
    // 7. środek: niskie kamienie; dół: niska zieleń
    ["buGory", 632, 300, 0.95, 5],
    ["krz", 656, 308, 0.4, 2],
    ["krz", 594, 306, 0.34, 1],
    // dół: dwie duże kępy zamiast równego rządka, wystają poza brzeg
    ["krz", 330, 541, 1.3, 0],
    ["krz", 288, 549, 0.9, 1],
    ["krz", 378, 550, 0.95, 2],
    ["buGory", 338, 546, 1, 3],
    ["krz", 772, 542, 1.2, 0],
    ["buGory", 736, 546, 0.9, 4],
    ["krz", 812, 550, 1, 1],
    ["buGory", 782, 547, 1, 3],
    ["buGory", 566, 543, 0.8, 3],
    // rzeczy lekko wchodzące na brzeg drogi
    ["krz", 160, 252, 0.5, 1],
    ["buGory", 176, 402, 0.8, 4],
    ["buGory", 262, 484, 0.72, 4],
    ["krz", 806, 160, 0.52, 1],
    ["buGory", 768, 347, 0.7, 4],
    // rękawy przy płytach wiatru, słoje przy bazie
    ["buRekaw", 706, 84, 0.76],
    ["buRekaw", 556, 318, 0.88],
    ["buRekaw", 690, 538, 1.02],
    ["buSloik", 394, 250, 0.7],
    ["buSloik", 402, 366, 0.86],
  ],
  small: [
    [640, 178, 7, 1],
    [450, 520, 7, 1],
    [330, 410, 7, 1],
  ],
  stones: [],
};
// Tor C „Wstęga” (wybrany przez użytkowniczkę 24.12.2026): lewa pętla, skrzyżowanie, prawa pętla, skrzyżowanie, baza w środku lewej pętli. „w” – płyty wiatru (buWiatrK).
const buTrasa = () => {
  const L = (p, s) => skyLuki(p, s),
    A = [
      [914, 420],
      [850, 420, ""],
    ];
  A.push(...L([850, 420], [[806, 420, 800, 458, 750, 458]]), [690, 458, ""], [460, 458, "w"], [330, 458, ""]);
  A.push(
    ...L(
      [330, 458],
      [
        [232, 458, 180, 390, 180, 285],
        [180, 170, 230, 104, 320, 104],
        [440, 104, 430, 345, 570, 345],
      ],
    ),
    [690, 345, "w"],
  );
  A.push(...L([690, 345], [[830, 345, 830, 112, 690, 112]]), [570, 112, "w"], ...L([570, 112], [[470, 112, 470, 290, 370, 290]]), [330, 290, ""]);
  return A;
};
TD_LEVELS.push(
  Object.assign({}, TD_LEVELS[0], {
    id: "burza3",
    name: "Burzowa przełęcz",
    sub: "Trudna · zmienny wiatr, 20 fal",
    cardDiff: 3,
    diff: 2,
    chmura: null, // bez gęstej chmury (pole nie może przejść z mapy 1: wisiała obok kręgu i brała 25 monet za nic)
    zjaw: null, // zamiast zjawiska z 35 ta mapa ma zmienny wiatr i pioruny (pole nie może przejść z mapy 1)
    req: 1, // otwiera się po wygraniu Ogrodu dmuchawców
    thumb: [866, 130, 230], // wycinek mapy na karcie: Burzowa latarnia
    song: 2, // melodia „Nasionka na wietrze” (LBD_SONGS w 29b)
    boss: "boss", // Burzowy wieloryb
    final: ["boss"],
    wiatr: 14, // co ile s fali wiatr zmienia kierunek
    first: [2, 5, 3, 10],
    // Żywioł mapy (24h): tu najmocniejsze są wieże gromu, bo przeważają stwory wody i powietrza (Parasolniki, Duchy, Latawce, Burzowy wieloryb)
    zyw: "grom",
    ile: { par: 3, duch: 1.6, lat: 0.8, chm: 0.4, zaj: 0.4, kpt: 0.6, isk: 0.6, sli: 2, zol: 2, zuk: 0.5 },
    obok: "lat", // Chmurak jest odporny na grom, więc pod parasolem idą Latawce
    extra: { isk: 6, par: 8, zaj: 12 },
    themes: [2, 3, 0, 3], // fala 5 porywisty wiatr, 10 mgła (z bossem), 15 latawce
    hpq: 0.085, // wzrost zdrowia po 9. fali; 26.12.2026: trudniejsza druga połowa mapy („pierwsze 20 fal też było za łatwe”), przedtem 0.045
    hpMul: 3.7, // 3,3 przed mocniejszymi wieżami (0.9.131), 2,45 przed kartami (0.9.88), 1,7 przed mocami wież (0.9.85), 1,6 przed nowymi kręgami (0.9.78); symulacja 24.12.2026: przy 1,5 wygrywa prawie każdy, przy 1,75 same Kryształowe nigdy; 1,6 – przeciętny gracz wygrywa, początkujący zależnie od obrony
    A: buTrasa(),
    gate: [914, 420],
    base: [330, 290],
    mouse: [226, 254], // tak, żeby nie zasłaniała jej wieża z żadnego kręgu
    pads: [
      [270, 180],
      [358, 212],
      [232, 338],
      [316, 396],
      [446, 340],
      [530, 402],
      [632, 402],
      [734, 396],
      [520, 238],
      [716, 176],
      [720, 262],
    ],
    sky: {
      top: 1,
      ramka: [
        [1010, 160, 110, 0.6],
        [-40, 150, 90, 0.65],
        [-30, 480, 80, 0.7],
      ],
      ramkaPo: () => buChmury(),
      deco: [],
      tp: TP_BU,
      styl: "burzaM",
      przyg: (ms) => buGoryKrok(ms), // góry liczą się najdłużej: po trochu już w krainie (26h)
      pal: {},
      isles: [],
      small: [],
    },
  }),
);
tdUnlFix();
