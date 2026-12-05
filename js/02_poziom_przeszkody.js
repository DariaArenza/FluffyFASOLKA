// 02_poziom_przeszkody.js — platformy, huśtawki, kolce, trampoliny, kielichy-platformy (petals), windy, koła, liny, jeże, wiatr, mgła, wyzwanie, sery i kryształy
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
const GROUND = 2600,
  TOP = 210,
  plats = [],
  swings = [];
function F(t, l, e, c) {
  const o = Object.assign({ t: "float", x: t, y: l, w: e }, c || {});
  return (plats.push(o), o);
}
function L(t, l, e) {
  return F(-60, t, l + 60, Object.assign({ t: "ledge", side: "L" }, e || {}));
}
function R(t, l, e) {
  return F(t, l, 420 - t, Object.assign({ t: "ledge", side: "R" }, e || {}));
}
function SW(t, l, e, c, o) {
  const i = { t: "swing", x0: l, y0: t, rg: e, w: c, ph: o, x: l, y: t, dx: 0, dy: 0 };
  (plats.push(i), swings.push(i));
  const a = { t: "beam", x: l - 12, y: t - 85, w: c + 24 };
  (plats.push(a), (i.beam = a));
}
(plats.push({ t: "ground", x: -80, y: 2600, w: 520 }),
  F(40, 2520, 100),
  F(190, 2440, 110),
  R(260, 2360),
  F(100, 2290, 90),
  SW(2210, 60, 45, 70, 0),
  F(170, 2130, 100),
  L(2050, 100),
  F(140, 1970, 80, { petal: !0, st: "ok" }),
  F(240, 1890, 90),
  F(90, 1810, 100),
  F(250, 1730, 80),
  F(70, 1650, 100),
  SW(1570, 155, 50, 70, 1.2),
  R(250, 1490),
  F(120, 1410, 90),
  F(40, 1330, 90, { petal: !0, st: "ok" }),
  F(170, 1250, 100),
  F(230, 1170, 100),
  F(70, 1090, 90),
  SW(1010, 140, 55, 70, 2.1),
  F(230, 930, 100),
  F(100, 850, 100),
  L(770, 90),
  F(150, 690, 100),
  F(200, 610, 90, { petal: !0, st: "ok" }),
  L(530, 140),
  SW(450, 138, 50, 70, 0.6),
  F(230, 370, 100),
  F(90, 290, 100));
const topP = F(80, 210, 200, { top: !0 });
(L(210, 74), R(300, 90));
const spikes = [
    { x: 100, y: 2290, w: 24 },
    { x: 300, y: 1890, w: 30 },
    { x: 155, y: 1410, w: 24 },
    { x: 70, y: 1090, w: 24 },
    { x: 226, y: 690, w: 24 },
  ],
  bouncers = [
    { x: 120, y: 1810, sq: 0 },
    { x: 150, y: 850, sq: 0 },
    { x: 250, y: 2130, sq: 0, bell: 1, v: -900 },
    { x: 305, y: 1170, sq: 0, bell: 1, v: -900 },
    { x: 305, y: 370, sq: 0, bell: 1, v: -860 },
  ],
  petals = plats.filter((t) => t.petal),
  lifts = [],
  wheels = [],
  ropes = [],
  pends = [],
  blowers = [],
  pfalls = [],
  hides = [],
  doors = [];
function LIFT(t, l, e, c, o, i) {
  const a = { t: "lift", x: t, w: l, y0: e, y1: c, sp: o, ph: i, y: e, dx: 0, dy: 0 };
  return (plats.push(a), lifts.push(a), a);
}
function WHEEL(t, l, e, c, o) {
  const i = { cx: t, cy: l, r: e, sp: c, a: 0, ps: [] };
  for (let c = 0; c < o; c++) {
    const a = (6.283 * c) / o,
      r = {
        t: "wheelp",
        w: 42,
        x: t + Math.cos(a) * e - 21,
        y: l + Math.sin(a) * e,
        dx: 0,
        dy: 0,
        wh: i,
        i: c,
      };
    (plats.push(r), i.ps.push(r));
  }
  wheels.push(i);
}
function ROPE(t, l, e, c) {
  const o = { t: "rope", x: t, w: l, y: e, sag: c, dip: 0 };
  return (plats.push(o), ropes.push(o), o);
}
function ropeY(t, l) {
  const e = Math.max(0, Math.min(1, (l - t.x) / t.w));
  return t.y + (t.sag + t.dip) * Math.sin(Math.PI * e);
}
const hogs = swings.map((t, l) => ({
  b: t.beam,
  x: t.beam.x + 0.35 * t.beam.w,
  dir: l % 2 ? -1 : 1,
  st: "walk",
  t: 0,
  cd: 0,
  rot: 0,
  back: 0,
  pause: 0,
  leaves: [t.beam.x + 14, t.beam.x + t.beam.w - 16].map((t) => ({ x: t, y: 0, fall: 0 })),
  lt: 3 + l,
}));
function hogReset() {
  for (const t of hogs) ((t.st = "walk"), (t.t = 0), (t.cd = 0), (t.x = t.b.x + 0.35 * t.b.w));
}
function updateHogs(t) {
  for (const l of hogs) {
    const e = l.b,
      c = e.x + 10,
      o = e.x + e.w - 10;
    l.cd = Math.max(0, l.cd - t);
    for (const e of l.leaves) e.fall > 0 && (e.fall = Math.max(0, e.fall - 60 * t));
    ((l.lt -= t),
      l.lt <= 0 &&
        l.leaves.length < 3 &&
        (l.leaves.push({ x: c + Math.random() * (o - c), fall: 70 }), (l.lt = 5 + 4 * Math.random())));
    const i = P.onG && P.plat === e && P.dead <= 0;
    if ("walk" === l.st) {
      if (i && l.cd <= 0) {
        ((l.st = "alert"),
          (l.t = 0),
          sfx("hog"),
          tip("hog", "Jeżyk zwija się w kolczastą kulkę – przeskocz go!"));
        continue;
      }
      if (l.pause > 0) {
        l.pause -= t;
        continue;
      }
      ((l.x += 14 * l.dir * t),
        l.x < c + 4 && ((l.x = c + 4), (l.dir = 1)),
        l.x > o - 4 && ((l.x = o - 4), (l.dir = -1)));
      for (let t = l.leaves.length - 1; t >= 0; t--) {
        const e = l.leaves[t];
        if (e.fall <= 0 && Math.abs(e.x - l.x) < 3) {
          (l.leaves.splice(t, 1), (l.back = Math.min(3, l.back + 1)), (l.pause = 0.7));
          break;
        }
      }
      Math.random() < 0.15 * t && (l.dir *= -1);
    } else if ("alert" === l.st)
      ((l.t += t),
        l.t > 0.45 && ((l.st = "ball"), (l.t = 0), (l.dir = P.x + P.w / 2 > l.x ? 1 : -1), (l.back = 0)));
    else if ("ball" === l.st) {
      l.t += t;
      const i = 115 * Math.min(1, 3 * l.t);
      if (
        ((l.x += l.dir * i * t),
        (l.rot += (l.dir * i * t) / 10),
        l.x < c && ((l.x = c), (l.dir = 1)),
        l.x > o && ((l.x = o), (l.dir = -1)),
        l.t > 2 && ((l.st = "uncurl"), (l.t = 0)),
        P.dead <= 0)
      ) {
        const t = P.x + P.w / 2 - l.x,
          c = P.y + P.h / 2 - (e.y - 10);
        Math.abs(t) < 19 && Math.abs(c) < 17 && die("spike");
      }
    } else "uncurl" === l.st && ((l.t += t), l.t > 0.5 && ((l.st = "walk"), (l.cd = 1.2)));
  }
}
const winds = [
  { y0: 1990, y1: 1620, dir: 1, off: 0 },
  { y0: 1130, y1: 820, dir: -1, off: 2 },
  { y0: 570, y1: 330, dir: 1, off: 3.5 },
];
function windState(t) {
  const l = (T + t.off) % 5.5;
  return l < 1.1 ? 1 : l < 3.4 ? 2 : 0;
}
const mist = { y: 2820, on: !1 };
let CHAL = !1,
  chalFailing = 0,
  CHALWIN = 0,
  mistEnabled = !0;
try {
  mistEnabled = "0" !== localStorage.getItem("fasolka_mist");
} catch (t) {}
let lead = 0,
  camF = 2578, // poziom, za którym idzie kamera (ostatnie miejsce, gdzie myszka stała)
  startT = null,
  finalT = 0;
const cheeses = [
    [90, 2500],
    [225, 2420],
    [255, 2420],
    [300, 2340],
    [200, 2110],
    [230, 2110],
    [180, 1950],
    [265, 1870],
    [120, 1740],
    [120, 1700],
    [110, 1630],
    [140, 1630],
    [285, 1470],
    [310, 1470],
    [75, 1310],
    [105, 1310],
    [280, 1150],
    [260, 910],
    [290, 910],
    [60, 750],
    [190, 670],
    [245, 590],
    [110, 510],
    [270, 350],
    [300, 350],
    [130, 270],
    [160, 270],
    [300, 1990],
  ].map((t) => ({ x: t[0], y: t[1], got: !1 })),
  crystals = [
    { x: 40, y: 2050 },
    { x: 240, y: 1250 },
    { x: 55, y: 530 },
  ].map((t) => ({ x: t.x, py: t.y, y: t.y - 30, got: !1 })),
  goal = { x: 180, y: 166 },
  climbV = [
    { x: 160, y0: 1662, y1: 1768 },
    { x: 170, y0: 702, y1: 792 },
    { x: 175, y0: 2302, y1: 2400 },
  ],
  niches = [
    { side: "L", y: 770 },
    { side: "R", y: 1490 },
  ],
  RAR = {
    c: { n: "Zwykła", col: "#A7AEC2", bg: "#EEF0F6", val: 1 },
    r: { n: "Rzadka", col: "#5FA8E0", bg: "#E3F1FC", val: 2 },
    e: { n: "Epicka", col: "#9A6BE0", bg: "#EFE6FC", val: 4 },
    l: { n: "Legendarna", col: "#E8A93C", bg: "#FFF2D6", val: 8 },
  },
  HDB = [
    [
      "wianek",
      "Wianek",
      "l",
      "wreath",
      ["#FFFFFF", "#CDB8F5", "#F7C6CF"],
      "Upleciony z kwiatów Lawendowej wieży.",
    ],
    [
      "kokardka",
      "Kokardka",
      "l",
      "bow",
      ["#F28DB2", "#E06A98", "#F7B5CD"],
      "Znaleziona w ścianie wieży. Pachnie lawendą.",
    ],
    [
      "zoladz",
      "Żołędziowa czapka",
      "l",
      "acorn",
      ["#9A6648", "#7E5038", "#B07A56"],
      "Ulubiona czapka wiewiórek. Bardzo ciepła.",
    ],
    [
      "sakura",
      "Kwiat wiśni",
      "l",
      "pin",
      ["#F7B6CF", "#FFFFFF", "#E86E9C"],
      "Spinka spod gałęzi Wiśniowego ogrodu.",
    ],
    [
      "piracki",
      "Piracki kapelusz",
      "l",
      "tricorn",
      ["#2E2A40", "#F7C844", "#F2EAD8"],
      "Z wielkiej skrzyni w Pirackiej grocie.",
    ],
    ["opaska", "Opaska na oko", "l", "patch", ["#2E2A40", "#4A3F5E", ""], "Arrr! Widzi tylko połowę sera."],
    [
      "bandana",
      "Piracka bandana",
      "l",
      "bandana",
      ["#D8344A", "#FFFFFF", "#B8283C"],
      "Pachnie morską bryzą i przygodą.",
    ],
    [
      "kasa",
      "Kapelusz kasa",
      "l",
      "kasa",
      ["#E8D29A", "#C9A86A", "#D9534F"],
      "Ze Skarbca pagody, nad chmurami ogrodu.",
    ],
    [
      "korona",
      "Złota korona",
      "e",
      "crown",
      ["#F7C844", "#E86E9C", "#7EC8F2"],
      "Dla prawdziwej królowej sera.",
    ],
    [
      "aureola",
      "Aureola",
      "e",
      "halo",
      ["#FFE58A", "#FFF6C9", "#FFFFFF"],
      "Świeci, gdy Fasolka jest grzeczna.",
    ],
    [
      "czarodziej",
      "Kapelusz czarodziejki",
      "e",
      "witch",
      ["#6B4FB8", "#F7C844", "#FFE58A"],
      "Zaklina ser w podwójny ser.",
    ],
    [
      "cylinder",
      "Cylinder iluzjonisty",
      "e",
      "top",
      ["#3E3250", "#D9534F", "#FFFFFF"],
      "Wyciąga z niego króliki. Albo myszy.",
    ],
    ["poroze", "Poroże jelonka", "e", "antlers", ["#9A6648", "#B98058", "#7CC862"], "Leśna elegancja."],
    [
      "chmurka",
      "Deszczowa chmurka",
      "e",
      "cloud",
      ["#FFFFFF", "#7EC8F2", "#E3EEF9"],
      "Podlewa kwiatki po drodze.",
    ],
    [
      "gwiazda",
      "Spadająca gwiazda",
      "e",
      "star",
      ["#F7C844", "#FFF6C9", "#E3A52C"],
      "Złapana w locie nad wieżą.",
    ],
    [
      "helm",
      "Hełm rycerski",
      "e",
      "helmet",
      ["#AEB4C8", "#3E3250", "#D9534F"],
      "Chroni przed kolcami. Trochę.",
    ],
    [
      "beret_mal",
      "Beret malarza",
      "r",
      "beret",
      ["#D9534F", "#B8433F", "#F7C844"],
      "Pędzel w zestawie niestety nie.",
    ],
    [
      "beret_lil",
      "Liliowy beret",
      "r",
      "beret",
      ["#B597E8", "#9479D6", "#FFFFFF"],
      "Elegancki jak paryski wieczór.",
    ],
    [
      "muchomor",
      "Muchomor",
      "r",
      "mushroom",
      ["#E0574F", "#FFFFFF", "#F3E9D8"],
      "Ładny, ale nie do jedzenia!",
    ],
    ["truskawka", "Truskawka", "r", "strawberry", ["#E8505B", "#6DBB55", "#FFE58A"], "Pachnie latem."],
    ["wisienki", "Wisienki", "r", "cherry", ["#D8344A", "#5FAA4B", "#7CC862"], "Dwie, bo jedna to za mało."],
    [
      "kucharz",
      "Czapka kucharza",
      "r",
      "chef",
      ["#FFFFFF", "#E3DDEF", "#D9534F"],
      "Do gotowania serowych potraw.",
    ],
    ["mikolaj", "Czapka Mikołaja", "r", "santa", ["#D8344A", "#FFFFFF", "#FFFFFF"], "Ho ho ho!"],
    ["dynia", "Dynia", "r", "pumpkin", ["#F08A3A", "#5FAA4B", "#D96E24"], "Jesienna i okrągła."],
    ["serce", "Serduszko", "r", "heart", ["#F06292", "#FFB3CC", "#FFFFFF"], "Dla kogoś wyjątkowego."],
    ["klon", "Liść klonu", "r", "leaf", ["#F08A3A", "#D96E24", "#9A6648"], "Spadł prosto na głowę."],
    [
      "urodziny",
      "Czapeczka urodzinowa",
      "r",
      "party",
      ["#7EC8F2", "#F7C844", "#F06292"],
      "Sto lat, Fasolko!",
    ],
    [
      "slomkowy",
      "Słomkowy kapelusz",
      "r",
      "straw",
      ["#F2D48A", "#E8735F", "#E3B95E"],
      "Na słoneczne wspinaczki.",
    ],
    ["marynarz", "Czapka marynarza", "r", "sailor", ["#FFFFFF", "#3E4A8C", "#F7C844"], "Ahoj, przygodo!"],
    ["cytryna", "Plasterek cytryny", "r", "lemon", ["#FFE066", "#F7C844", "#FFFBE0"], "Kwaśna mina gratis."],
    ["cz_mieta", "Miętowa czapka", "c", "beanie", ["#8FD9C2", "#6CC0A8", "#FFFFFF"], "Ciepła i świeża."],
    ["cz_roz", "Różowa czapka", "c", "beanie", ["#F7A8C4", "#E888AC", "#FFFFFF"], "Mięciutka jak chmurka."],
    ["cz_sliw", "Śliwkowa czapka", "c", "beanie", ["#8E5FA8", "#73498C", "#F7C6CF"], "Na chłodne wieczory."],
    [
      "cz_slon",
      "Słoneczna czapka",
      "c",
      "beanie",
      ["#F7C844", "#E3A52C", "#FFFFFF"],
      "Rozjaśnia każdy dzień.",
    ],
    ["cz_morze", "Morska czapka", "c", "beanie", ["#5FA8E0", "#3E86C4", "#FFFFFF"], "Pachnie bryzą."],
    ["cz_kakao", "Kakaowa czapka", "c", "beanie", ["#9A6648", "#7E5038", "#F2DFC8"], "Jak kubek kakao."],
    ["d_czerw", "Czerwony daszek", "c", "cap", ["#E0574F", "#B8433F", "#FFFFFF"], "Sportowy styl."],
    ["d_nieb", "Niebieski daszek", "c", "cap", ["#5FA8E0", "#3E86C4", "#FFFFFF"], "Na słońce i wiatr."],
    ["d_ziel", "Zielony daszek", "c", "cap", ["#7CC862", "#5FAA4B", "#FFFFFF"], "Leśny tropiciel."],
    ["d_zolty", "Żółty daszek", "c", "cap", ["#F7C844", "#E3A52C", "#FFFFFF"], "Widać go z daleka."],
    ["d_lawenda", "Lawendowy daszek", "c", "cap", ["#B597E8", "#9479D6", "#FFFFFF"], "W kolorach wieży."],
    ["k_mieta", "Miętowa kokardka", "c", "bow", ["#8FD9C2", "#6CC0A8", "#C2EFE2"], "Subtelna i świeża."],
    ["k_zolta", "Żółta kokardka", "c", "bow", ["#F7C844", "#E3A52C", "#FFE58A"], "Jak promyk słońca."],
    [
      "k_nieb",
      "Błękitna kokardka",
      "c",
      "bow",
      ["#7EC8F2", "#5FA8E0", "#BDE6FB"],
      "Kolor nieba nad ogrodem.",
    ],
    ["k_fiolet", "Fioletowa kokardka", "c", "bow", ["#9A6BE0", "#7A4FC4", "#C9B2F3"], "Królewski fiolet."],
    ["stokrotka", "Stokrotka", "c", "flower", ["#FFFFFF", "#F7C844", "#6DBB55"], "Prosta i urocza."],
    ["bratek", "Bratek", "c", "flower", ["#9A6BE0", "#F7C844", "#6DBB55"], "Ma minkę jak kotek."],
    ["mak", "Mak", "c", "flower", ["#E0574F", "#3E3250", "#6DBB55"], "Z polnej łąki."],
    [
      "niezap",
      "Niezapominajka",
      "c",
      "flower",
      ["#7EC8F2", "#F7C844", "#6DBB55"],
      "Żeby o niej nie zapomnieć.",
    ],
    ["op_tecza", "Tęczowa opaska", "c", "band", ["#F06292", "#F7C844", "#7EC8F2"], "Wszystkie kolory naraz."],
    ["op_roz", "Różowa opaska", "c", "band", ["#F7A8C4", "#FFFFFF", "#F7A8C4"], "Słodka jak lukier."],
    ["op_mieta", "Miętowa opaska", "c", "band", ["#8FD9C2", "#FFFFFF", "#8FD9C2"], "Chłodzi w upał."],
    ["listek", "Listek", "c", "leaf", ["#7CC862", "#5FAA4B", "#4F8F3E"], "Spadł z liany."],
    ["koniczyna", "Koniczynka", "c", "clover", ["#6DBB55", "#4F9A3E", "#4F8F3E"], "Trzy listki szczęścia."],
    // Czapki z Podwodnej twierdzy (7. pole = 1: tylko jako nagroda, nie wypadają ze skrzyń)
    ["rozgwiazda", "Spinka-rozgwiazda", "r", "starfish", ["#FFB58A", "#F58DB8", "#FFF1E4"], "Za obronę Rafy koralowej.", 1],
    ["muszla", "Muszelkowa korona", "e", "shellcrown", ["#FFC2B4", "#F58DB8", "#FFF4EC"], "Za obronę Starych ruin.", 1],
    ["meduzka", "Kapelusz-meduza", "e", "jelly", ["#D9BDF5", "#B98AF0", "#F3E8FF"], "Za Stare ruiny bez utraty życia.", 1],
    ["nurek", "Hełm nurka", "l", "diver", ["#E3A84A", "#A9E6FA", "#B77C2E"], "Za obronę Głębiny.", 1],
    ["perla", "Perłowy diadem", "l", "pearl", ["#FFF4FA", "#F7B6CF", "#A9E6FA"], "Za Głębinę bez utraty życia.", 1],
    ["td_las", "Wodorostowy diadem", "e", "pearl", ["#DFF7D8", "#6CCB7E", "#B8F0E6"], "Za obronę Lasu wodorostów.", 1],
    ["td_kraken", "Korona krakena", "l", "shellcrown", ["#B49BE6", "#6B4FB3", "#F3E8FF"], "Za obronę Rowu krakena.", 1],
    ["td_atrament", "Atramentowa meduza", "l", "jelly", ["#5A4FA6", "#2E2A6E", "#A9E6FA"], "Za Rów krakena bez utraty życia.", 1],
    ["td_prozur", "Kapelusz kapitana Prozura", "l", "tricorn", ["#1F3550", "#F7C844", "#F2EAD8"], "Za obronę Skarbu Prozura.", 1],
    ["td_doblon", "Złota bandana", "e", "bandana", ["#F2C14E", "#FFF6D8", "#C9952E"], "Za Skarb Prozura bez utraty życia.", 1],
    // Czapki z Grzybnej nieskończoności (7. pole = 1: tylko za rekord pięter – GL_HATS w 31b_grzyby_zbiory.js)
    ["gl_kapelusik", "Grzybkowy kapelusik", "r", "mushroom", ["#B98BF0", "#FFF4FA", "#F3E6F2"], "Za 100 pięter w Grzybnej nieskończoności.", 1],
    ["gl_huba", "Świecąca huba", "e", "hub", ["#A8EEFF", "#FFB3DE", "#FFE08A"], "Za 250 pięter w Grzybnej nieskończoności.", 1],
    ["gl_korona", "Korona grzybni", "l", "sporecrown", ["#F59AD0", "#8FE6F2", "#FFD45E"], "Za 500 pięter w Grzybnej nieskończoności.", 1],
    // Czapki z Krainy kawy (7. pole = 1: tylko za ukończone etapy – KW_HATS w 47_kawa_dane.js)
    ["kw_filizanka", "Filiżankowy kapelusik", "r", "cupcap", ["#FFF6EE", "#D2704F", "#A8693F"], "Za Plantację kawy w Krainie kawy.", 1],
    ["kw_pianka", "Różowa pianka", "r", "cream", ["#FFE3EE", "#F5A9C6", "#8FD9F0"], "Za Waflowe kaskady w Krainie kawy.", 1],
    ["kw_smietanka", "Bita śmietanka", "e", "cream", ["#FFF6EC", "#EBD4C4", "#E8455A"], "Za Karmelową rzekę w Krainie kawy.", 1],
    ["kw_zebatka", "Mosiężny kapelusik", "e", "cupcap", ["#C4ACF6", "#E1A146", "#7A5DC6"], "Za Fabrykę ekspresów w Krainie kawy.", 1],
    ["kw_korona", "Korona Króla Cappuccino", "l", "capcrown", ["#FFD45E", "#E3A52C", "#F6EEE4"], "Za Latte nocą w Krainie kawy.", 1],
    ["kw_latte", "Latte z serduszkiem", "e", "cupcap", ["#FFF1DE", "#B47E56", "#E8505F"], "Za Karmelową rzekę bez utraty serca w Krainie kawy.", 1],
    ["kw_espresso", "Korona Podwójnego espresso", "l", "capcrown", ["#6A3C27", "#E1A146", "#FFF1DE"], "Za Latte nocą w trybie Podwójne espresso.", 1],
    // Czapki z Kosmicznej orbity (7. pole = 1: tylko za bramy w jednym locie – KM_HATS w 59_kosmos_dane.js)
    ["km_antenka", "Antenka z kulkami", "r", "antenna", ["#3E5BC0", "#FFD45E", "#5AF0FF"], "Za 50 bram w Kosmicznej orbicie.", 1],
    ["km_gogle", "Czapka pilota z goglami", "e", "goggles", ["#8A5A3E", "#9FE3F7", "#E3A52C"], "Za 150 bram w Kosmicznej orbicie.", 1],
    ["km_korona", "Korona galaktyki", "l", "galaxy", ["#2E3A7A", "#F2C14E", "#C9A0F0"], "Za 300 bram w Kosmicznej orbicie.", 1],
  ],
  HD = {};
HDB.forEach((t) => (HD[t[0]] = { id: t[0], n: t[1], r: t[2], t: t[3], c: t[4], d: t[5], td: t[6] }));
