// 21_statystyki_skorki.js — licznik serów i podejść, skórki myszki
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
let CHW = 0;
try {
  CHW = +localStorage.getItem("fasolka_cheese") || 0;
} catch (t) {}
function addCheese(t) {
  CHW += t;
  try {
    localStorage.setItem("fasolka_cheese", CHW);
  } catch (t) {}
}
let RUNC = 0;
try {
  RUNC = +localStorage.getItem("fasolka_runc" + SK) || 0;
} catch (t) {}
function addRun(t) {
  RUNC += t;
  try {
    localStorage.setItem("fasolka_runc" + SK, RUNC);
  } catch (t) {}
}
const SKINS = [
  {
    id: "biala",
    n: "Klasyczna biała",
    d: "Zwykłe, mięciutkie futerko Fasolki.",
    p: 0,
    body: "#F4F0E8",
    ear: "#E9E4DA",
    inner: "#F2B3C0",
    tail: "#E89AA9",
    feet: "#F2B3C0",
  },
  {
    id: "laciata",
    n: "Łaciata",
    d: "Czarne łaty jak u krówki z łąki.",
    p: 150,
    body: "#F7F3EC",
    ear: "#E9E4DA",
    inner: "#F2B3C0",
    tail: "#E89AA9",
    feet: "#F2B3C0",
    spots: "#3E3A48",
  },
  {
    id: "ruda",
    n: "Ruda iskierka",
    d: "Ciepłe, rude futro jak jesienne liście.",
    p: 150,
    body: "#EBA772",
    ear: "#D9925C",
    inner: "#F7C0B0",
    tail: "#E59A88",
    feet: "#F2B3A6",
    belly: "#F8D7B4",
  },
  {
    id: "szara",
    n: "Szary pyłek",
    d: "Klasyczna szara myszka z miasta.",
    p: 120,
    body: "#BDB9CC",
    ear: "#A9A4BC",
    inner: "#F2B3C0",
    tail: "#D99AAC",
    feet: "#E8B2C0",
  },
  {
    id: "czeko",
    n: "Czekoladka",
    d: "Futerko w kolorze mlecznej czekolady.",
    p: 200,
    body: "#9A6A4E",
    ear: "#845840",
    inner: "#E8A6A8",
    tail: "#C98A84",
    feet: "#D49C94",
    belly: "#C79A7C",
  },
  {
    id: "nocna",
    n: "Nocna gwiazdka",
    d: "Granatowe futro z błyszczącymi gwiazdkami.",
    p: 300,
    body: "#4E4A78",
    ear: "#433F68",
    inner: "#B48AE6",
    tail: "#9C7FD8",
    feet: "#9C7FD8",
    eye: "#FFF6D6",
    stars: 1,
  },
  {
    id: "lawenda",
    n: "Lawendowy puszek",
    d: "Liliowe futerko z gałązkami lawendy. Tylko w Lawendowej wieży!",
    p: 250,
    bio: 0,
    body: "#DCD0F4",
    ear: "#CBBCEE",
    inner: "#F2B3C0",
    tail: "#B597E8",
    feet: "#E8B2C0",
    lav: 1,
  },
  {
    id: "kimono",
    n: "Wiśniowe kimono",
    d: "Różowe kimono w kwiaty wiśni. Tylko w Wiśniowym ogrodzie!",
    p: 250,
    bio: 1,
    body: "#F8DCE6",
    ear: "#F0C8D6",
    inner: "#F2A6BC",
    tail: "#E89AA9",
    feet: "#F2B3C0",
    kimono: 1,
  },
  {
    id: "mieta",
    n: "Miętowa pianka",
    d: "Chłodne, miętowe futerko jak lody pistacjowe.",
    p: 180,
    body: "#CDEFE0",
    ear: "#B5E3CF",
    inner: "#F2B3C0",
    tail: "#9ED8BE",
    feet: "#F2B3C0",
    belly: "#E9F8F0",
  },
  {
    id: "tygrys",
    n: "Tygrysek",
    d: "Pomarańczowe futro w ciemne paski. Groźna, ale tylko z wyglądu.",
    p: 280,
    body: "#F2A659",
    ear: "#E08E44",
    inner: "#F7C0B0",
    tail: "#E08E44",
    feet: "#F7C0A6",
    belly: "#FBE3C6",
    stripes: "#5A3A2E",
  },
  {
    id: "truskawka",
    n: "Truskaweczka",
    d: "Czerwona jak truskawka, z pestkami i zielonym listkiem.",
    p: 260,
    body: "#F0607A",
    ear: "#E04E69",
    inner: "#FFC2CF",
    tail: "#E04E69",
    feet: "#FFB0C0",
    seeds: "#FFE9A0",
  },
  {
    id: "panda",
    n: "Panda",
    d: "Biało-czarna jak mała panda z bambusowego lasu.",
    p: 320,
    body: "#F7F5F2",
    ear: "#3E3A48",
    inner: "#5A5566",
    tail: "#3E3A48",
    feet: "#3E3A48",
    panda: "#3E3A48",
  },
  {
    id: "zlota",
    n: "Złota legenda",
    d: "Najrzadsza skórka – lśni jak złoty ser!",
    p: 500,
    body: "#F4CC55",
    ear: "#E3B23C",
    inner: "#F7B6CF",
    tail: "#E8A93C",
    feet: "#F2B3A6",
    sparkle: 1,
  },
  {
    id: "rafa",
    n: "Syrenia łuska",
    d: "Turkusowe futerko w perłowe łuski i rozgwiazda na biodrze. Tylko w Podwodnej twierdzy!",
    p: 260,
    bio: 2,
    body: "#A6E2DC",
    ear: "#8CD4CF",
    inner: "#F7B6CF",
    tail: "#5FBFC4",
    feet: "#F2B3C0",
    belly: "#E2F7F2",
    scales: 1,
  },
  {
    id: "latte",
    n: "Latte z serduszkiem",
    d: "Mleczna kawa z sercem z pianki na grzbiecie. Tylko w Krainie kawy!",
    p: 260,
    bio: 4,
    body: "#D6AE86",
    ear: "#C79C74",
    inner: "#F2B3C0",
    tail: "#B88A62",
    feet: "#EFC3B0",
    belly: "#F3E3CC",
    latte: 1,
  },
  {
    id: "espresso",
    n: "Espresso",
    d: "Ciemna jak mocna kawa, w ziarenka. Tylko w Krainie kawy!",
    p: 280,
    bio: 4,
    body: "#6B4430",
    ear: "#5A3826",
    inner: "#E8A6A8",
    tail: "#8C5C42",
    feet: "#D49C94",
    belly: "#B98A64",
    beans: 1,
  },
  {
    id: "cappuccino",
    n: "Cappuccino",
    d: "Puszysta pianka posypana kakao. Tylko w Krainie kawy!",
    p: 300,
    bio: 4,
    body: "#A8714E",
    ear: "#94603F",
    inner: "#F2B3C0",
    tail: "#8E5C3E",
    feet: "#E8B2A6",
    foam: 1,
  },
  {
    id: "arbuz",
    n: "Arbuzik",
    d: "Soczysty miąższ, czarne pestki i zielona skórka na brzuszku.",
    p: 240,
    body: "#FF7186",
    ear: "#F45B73",
    inner: "#FFC2CF",
    tail: "#5DB04E",
    feet: "#FFB0C0",
    melon: 1,
  },
  {
    id: "tecza",
    n: "Tęczowa",
    d: "Biała jak obłok, z tęczą na grzbiecie.",
    p: 300,
    body: "#FBF7FF",
    ear: "#F0E8FA",
    inner: "#F2B3C0",
    tail: "#C9A8F0",
    feet: "#F2B3C0",
    rainbow: 1,
  },
  {
    id: "pszczolka",
    n: "Pszczółka",
    d: "Żółto-czarne paski i przezroczyste skrzydełka. Bzzz!",
    p: 260,
    body: "#FFD54A",
    ear: "#F2C232",
    inner: "#F7B6CF",
    tail: "#3E3A48",
    feet: "#3E3A48",
    bee: 1,
  },
  {
    id: "biedronka",
    n: "Biedroneczka",
    d: "Czerwona w czarne kropki – na szczęście!",
    p: 240,
    body: "#E8463E",
    ear: "#3E3A48",
    inner: "#6A6474",
    tail: "#3E3A48",
    feet: "#3E3A48",
    lady: 1,
  },
  {
    id: "chmurka",
    n: "Obłoczek",
    d: "Błękitne futerko z białymi chmurkami.",
    p: 220,
    body: "#BFE3FA",
    ear: "#A9D6F4",
    inner: "#F7C6D6",
    tail: "#9CCBEE",
    feet: "#F2B3C0",
    clouds: 1,
  },
  {
    id: "piernik",
    n: "Piernikowa",
    d: "Pachnący piernik z lukrem i cukierkowymi guzikami.",
    p: 280,
    body: "#C07A45",
    ear: "#A86636",
    inner: "#F2B3A6",
    tail: "#A86636",
    feet: "#F7E6D2",
    ginger: 1,
  },
  {
    id: "zabka",
    n: "Żabka",
    d: "Zielona w ciemne cętki, z jasnym brzuszkiem. Kum, kum!",
    p: 220,
    body: "#8FD27A",
    ear: "#7CC468",
    inner: "#F7B6CF",
    tail: "#6DB35A",
    feet: "#6DB35A",
    belly: "#E6F6C8",
    frog: 1,
  },
  {
    id: "muchomor",
    n: "Muchomorek",
    d: "Czerwona w białe kropki jak kapelusz muchomora. Tylko w Grzybnej nieskończoności!",
    p: 260,
    bio: 3,
    body: "#EE5A5A",
    ear: "#DC4A4E",
    inner: "#FFD0D6",
    tail: "#F3E6DA",
    feet: "#F7EDE4",
    belly: "#FFF4EC",
    amanita: 1,
  },
  {
    id: "borowik",
    n: "Borowik",
    d: "Lśniący brązowy kapelusz i kremowy trzonek z porami. Tylko w Grzybnej nieskończoności!",
    p: 240,
    bio: 3,
    body: "#F1E2C6",
    ear: "#8A5636",
    inner: "#E8B9A0",
    tail: "#E6D3B0",
    feet: "#E6D3B0",
    bolete: 1,
  },
  {
    id: "mszysta",
    n: "Leśny mech",
    d: "Mszyste futerko, z którego rosną malutkie grzybki. Tylko w Grzybnej nieskończoności!",
    p: 280,
    bio: 3,
    body: "#9CC47A",
    ear: "#86B266",
    inner: "#F2B3C0",
    tail: "#7AA85A",
    feet: "#E8B2C0",
    moss: 1,
  },
  {
    id: "huba",
    n: "Świecąca huba",
    d: "Granatowa, w kropki, które świecą jak huby nocą. Tylko w Grzybnej nieskończoności!",
    p: 320,
    bio: 3,
    body: "#3E3A6E",
    ear: "#34305E",
    inner: "#7FE3F0",
    tail: "#5CC8DA",
    feet: "#5CC8DA",
    eye: "#FFF6D6",
    glow: 1,
  },
  {
    id: "blazenek",
    n: "Błazenek",
    d: "Pomarańczowa w białe pasy jak rybka z ukwiału. Tylko w Podwodnej twierdzy!",
    p: 260,
    bio: 2,
    body: "#FF8A3D",
    ear: "#F07428",
    inner: "#FFC7A8",
    tail: "#F07428",
    feet: "#FFC7A8",
    clown: 1,
  },
  {
    id: "meduza",
    n: "Meduzka",
    d: "Lśniący dzwon z różowymi podkówkami i falującymi czułkami. Tylko w Podwodnej twierdzy!",
    p: 280,
    bio: 2,
    body: "#D9C6FA",
    ear: "#B99AF0",
    inner: "#F7B6E0",
    tail: "#9A78E0",
    feet: "#F2B3E0",
    jelly: 1,
  },
  {
    id: "koral",
    n: "Koralowa",
    d: "Rafa na brzuszku: rurki, czerwony koral, koral mózgowy i wodorost. Tylko w Podwodnej twierdzy!",
    p: 240,
    bio: 2,
    body: "#FFD9CF",
    ear: "#FFC2B5",
    inner: "#FF9E94",
    tail: "#E8504E",
    feet: "#FFB3A8",
    coralb: 1,
  },
];
let SKIN = "biala",
  SKOWN = { biala: 1 };
try {
  ((SKIN = localStorage.getItem("fasolka_skin") || "biala"),
    (SKOWN = JSON.parse(localStorage.getItem("fasolka_skins") || '{"biala":1}')));
} catch (t) {}
function skinObj() {
  return SKINS.find((t) => t.id === SKIN) || SKINS[0];
}
function saveSkins() {
  try {
    (localStorage.setItem("fasolka_skin", SKIN),
      localStorage.setItem("fasolka_skins", JSON.stringify(SKOWN)));
  } catch (t) {}
}
function skinOverlay(t) {
  if (t.lav) {
    (ctx.save(), ctx.clip(BODY));
    for (const [t, l, e] of [
      [80, 96, -0.5],
      [112, 110, 0.3],
      [94, 128, -0.2],
      [136, 98, 0.5],
      [70, 120, 0],
    ]) {
      ((ctx.strokeStyle = "#7CA862"),
        (ctx.lineWidth = 2),
        ctx.beginPath(),
        ctx.moveTo(t, l + 8),
        ctx.lineTo(t + 10 * Math.sin(e), l - 6),
        ctx.stroke(),
        (ctx.fillStyle = "#9479D6"));
      for (let c = 0; c < 4; c++) circ(t + Math.sin(e) * (3 * c), l + 2 - 3.4 * c, 2.4);
    }
    ctx.restore();
  }
  if (t.kimono) {
    // Kimono okrywa tylko tułów (od kołnierza do tyłu), żeby wzór nie wchodził na buzię i oczy
    const KIM = new Path2D("M40 60 L112 70 C104 92 102 114 112 150 L40 150 Z");
    (ctx.save(), ctx.clip(BODY), ctx.clip(KIM), (ctx.fillStyle = "#E9799A"), ctx.fillRect(40, 60, 90, 90));
    // kwiaty wiśni na materiale
    for (const [t, l, e] of [
      [72, 100, 1],
      [92, 90, 0.8],
      [80, 124, 0.9],
      [100, 116, 0.7],
      [66, 120, 0.7],
    ]) {
      ctx.fillStyle = "#FBD3E0";
      for (let c = 0; c < 5; c++) {
        const o = 1.2566 * c - 1.57;
        circ(t + 3.4 * e * Math.cos(o), l + 3.4 * e * Math.sin(o), 2.4 * e);
      }
      ((ctx.fillStyle = "#F2C14E"), circ(t, l, 1.2 * e));
    }
    // obi: szeroki pas w talii z cienkim złotym sznurkiem
    ((ctx.fillStyle = "#B8304A"),
      ctx.fillRect(84, 60, 13, 90),
      (ctx.fillStyle = "#F2C14E"),
      ctx.fillRect(89.5, 60, 2.2, 90),
      ctx.restore());
    // biały kołnierz wzdłuż przodu kimona
    (ctx.save(),
      ctx.clip(BODY),
      (ctx.strokeStyle = "#FFF6F2"),
      (ctx.lineWidth = 5),
      (ctx.lineCap = "round"),
      ctx.beginPath(),
      ctx.moveTo(112, 70),
      ctx.bezierCurveTo(104, 92, 102, 114, 112, 150),
      ctx.stroke(),
      (ctx.strokeStyle = "#B8304A"),
      (ctx.lineWidth = 1.6),
      ctx.beginPath(),
      ctx.moveTo(109, 70),
      ctx.bezierCurveTo(101, 92, 99, 114, 109, 150),
      ctx.stroke(),
      ctx.restore());
  }
  if (t.stripes) {
    // tygrysie paski na grzbiecie
    (ctx.save(), ctx.clip(BODY), (ctx.fillStyle = t.stripes));
    for (const [x, w] of [
      [70, 5],
      [84, 6],
      [99, 6],
      [114, 5],
    ]) {
      ctx.beginPath();
      ctx.moveTo(x - w, 78);
      ctx.quadraticCurveTo(x + 4, 96, x - 2, 112);
      ctx.lineTo(x + 2, 112);
      ctx.quadraticCurveTo(x + 8, 96, x + w, 78);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
  if (t.seeds) {
    // truskawkowe pestki i zielony listek na czubku
    (ctx.save(), ctx.clip(BODY), (ctx.fillStyle = t.seeds));
    for (const [x, y] of [
      [72, 98],
      [86, 92],
      [100, 98],
      [78, 112],
      [94, 110],
      [110, 118],
      [70, 124],
      [86, 126],
      [102, 130],
      [118, 128],
    ])
      ell(x, y, 1.3, 2, 0.3);
    ctx.restore();
    ctx.fillStyle = "#6CBF5A";
    for (const a of [-0.7, 0, 0.7]) ell(84 + 9 * Math.sin(a), 84 - 4 * Math.cos(a), 6, 2.6, a + 1.57);
  }
  if (t.scales) {
    // syrenia łuska: rzędy półkolistych łusek na grzbiecie (z dala od buzi), perłowy połysk i rozgwiazda
    (ctx.save(), ctx.clip(BODY), ctx.beginPath(), ctx.rect(56, 70, 62, 70), ctx.clip());
    for (let r = 0; r < 6; r++)
      for (let c = 0; c < 6; c++) {
        const x = 58 + 11 * c + (r % 2 ? 5.5 : 0),
          y = 82 + 9 * r;
        ((ctx.fillStyle = (r + c) % 3 ? "#7FCFCB" : "#69BFC0"), ctx.beginPath(), ctx.arc(x, y, 6, 0, Math.PI), ctx.closePath(), ctx.fill());
        ((ctx.fillStyle = "rgba(240,255,252,.55)"), ell(x - 1.5, y + 2, 2.2, 1.1));
      }
    ctx.restore();
    // połysk perłowy
    (ctx.save(), ctx.clip(BODY), (ctx.fillStyle = "rgba(255,240,250,.35)"), ell(92, 92, 18, 5, -0.25), ctx.restore());
    // mała różowa rozgwiazda na biodrze
    (ctx.save(), ctx.translate(76, 118), ctx.rotate(0.3), (ctx.fillStyle = "#F48FA6"), ctx.beginPath());
    for (let k = 0; k < 10; k++) {
      const a = (k * Math.PI) / 5 - Math.PI / 2,
        rr0 = k % 2 ? 2.6 : 6.4;
      ctx.lineTo(Math.cos(a) * rr0, Math.sin(a) * rr0);
    }
    (ctx.closePath(), ctx.fill(), (ctx.fillStyle = "#FFD0DC"), circ(0, 0, 1.4), ctx.restore());
  }
  // ---------- nowe skórki (2.19): wzory na grzbiecie, z dala od buzi (x < 118) ----------
  if (t.latte) {
    // serce z pianki z warstwami jak w latte art
    (ctx.save(), ctx.clip(BODY));
    const heart = (x, y, s, c) => {
      ((ctx.fillStyle = c), ctx.beginPath(), ctx.moveTo(x, y + 0.9 * s));
      (ctx.bezierCurveTo(x - 1.3 * s, y + 0.1 * s, x - 0.9 * s, y - 0.9 * s, x, y - 0.35 * s), ctx.bezierCurveTo(x + 0.9 * s, y - 0.9 * s, x + 1.3 * s, y + 0.1 * s, x, y + 0.9 * s));
      (ctx.closePath(), ctx.fill());
    };
    ((ctx.fillStyle = "#B88A62"), ell(88, 106, 24, 17));
    (heart(88, 105, 15, "#FBF3E6"), heart(88, 104, 10, "#D6AE86"), heart(88, 103.5, 6, "#FBF3E6"));
    ctx.restore();
  }
  if (t.beans) {
    // ziarna kawy: ciemny owal z jasną, wygiętą kreską
    (ctx.save(), ctx.clip(BODY));
    for (const [x, y, a] of [
      [74, 98, 0.5],
      [96, 92, -0.4],
      [86, 114, 0.2],
      [108, 110, 0.9],
      [70, 122, -0.6],
    ]) {
      (ctx.save(), ctx.translate(x, y), ctx.rotate(a), (ctx.fillStyle = "#3E2418"), ell(0, 0, 5, 7));
      ((ctx.strokeStyle = "#A8774F"), (ctx.lineWidth = 1.4), ctx.beginPath(), ctx.moveTo(0, -5.5), ctx.bezierCurveTo(2.4, -2, -2.4, 2, 0, 5.5), ctx.stroke(), ctx.restore());
    }
    ctx.restore();
  }
  if (t.foam) {
    // puszysta pianka na górze grzbietu, posypana kakao
    (ctx.save(), ctx.clip(BODY), (ctx.fillStyle = "#FFF8EE"));
    (rr(52, 70, 56, 24, 8), ctx.fill(), [60, 71, 82, 93, 104].forEach((x, i) => circ(x, 94 + (i % 2) * 3, 7)), circ(108, 86, 8));
    ctx.fillStyle = "#7A4A30";
    for (const [x, y] of [
      [70, 86],
      [80, 82],
      [92, 88],
      [102, 84],
      [76, 94],
      [110, 92],
      [88, 96],
      [66, 92],
    ])
      circ(x, y, 1.2);
    ctx.restore();
  }
  if (t.melon) {
    // zielona skórka arbuza na brzuszku i czarne pestki
    (ctx.save(), ctx.clip(BODY), (ctx.fillStyle = "#EAF6D6"), ell(108, 140, 62, 16), (ctx.fillStyle = "#5DB04E"), ell(108, 144, 62, 14));
    ctx.fillStyle = "#3E2A2E";
    for (const [x, y, a] of [
      [74, 100, 0.3],
      [90, 94, -0.2],
      [104, 102, 0.4],
      [80, 116, -0.3],
      [98, 118, 0.2],
      [68, 118, 0.5],
    ])
      ell(x, y, 1.6, 2.8, a);
    ctx.restore();
  }
  if (t.rainbow) {
    // pastelowa tęcza na grzbiecie
    (ctx.save(), ctx.clip(BODY), (ctx.lineWidth = 4.6), (ctx.lineCap = "round"));
    ["#FF9AA8", "#FFC48A", "#FFE88A", "#A8E3A0", "#9CCBF5", "#C4A6F0"].forEach((c, i) => {
      ((ctx.strokeStyle = c), ctx.beginPath(), ctx.arc(86, 130, 28 - 4.6 * i, Math.PI, 2 * Math.PI), ctx.stroke());
    });
    ctx.restore();
  }
  if (t.bee) {
    // szerokie czarne paski i przezroczyste skrzydełka
    (ctx.save(), ctx.clip(BODY), (ctx.fillStyle = "#3E3A48"));
    for (const x of [72, 94]) (ctx.save(), ctx.translate(x, 106), ctx.rotate(0.12), ctx.fillRect(-5, -34, 10, 68), ctx.restore());
    ctx.restore();
    ((ctx.fillStyle = "rgba(225,244,255,.85)"), ell(84, 80, 11, 6.5, -0.7), (ctx.fillStyle = "rgba(205,232,250,.85)"), ell(72, 86, 9, 5.5, -1));
  }
  if (t.lady) {
    // linia skrzydełek i czarne kropki biedronki
    (ctx.save(), ctx.clip(BODY), (ctx.strokeStyle = "#2E2A36"), (ctx.lineWidth = 2.4), ctx.beginPath(), ctx.moveTo(108, 84), ctx.quadraticCurveTo(92, 108, 96, 136), ctx.stroke());
    ctx.fillStyle = "#2E2A36";
    for (const [x, y, r] of [
      [78, 98, 5.5],
      [70, 118, 4.5],
      [86, 122, 5],
      [108, 104, 4.5],
      [112, 124, 4],
    ])
      circ(x, y, r);
    ctx.restore();
  }
  if (t.clouds) {
    // białe chmurki z trzech kółek
    (ctx.save(), ctx.clip(BODY), (ctx.fillStyle = "#FFFFFF"));
    for (const [x, y, s] of [
      [80, 98, 1],
      [104, 120, 0.8],
      [66, 122, 0.7],
    ])
      (circ(x - 6 * s, y + 2 * s, 5 * s), circ(x, y - 2 * s, 7 * s), circ(x + 7 * s, y + 2 * s, 5 * s), rr(x - 10 * s, y + 1 * s, 20 * s, 6 * s, 3 * s), ctx.fill());
    ctx.restore();
  }
  if (t.ginger) {
    // falisty lukier i cukierkowe guziki
    (ctx.save(), ctx.clip(BODY), (ctx.strokeStyle = "#FFF8F0"), (ctx.lineWidth = 2.6), (ctx.lineCap = "round"));
    for (const y of [88, 128]) {
      ctx.beginPath();
      for (let x = 58; x <= 118; x += 2) ctx.lineTo(x, y + 3 * Math.sin((x - 58) / 3.2));
      ctx.stroke();
    }
    [
      [86, 100, "#E8465A"],
      [90, 112, "#6CBF5A"],
      [86, 122, "#F2C14E"],
    ].forEach(([x, y, c]) => ((ctx.fillStyle = c), circ(x, y, 3.6), (ctx.fillStyle = "rgba(255,255,255,.6)"), circ(x - 1, y - 1, 1.1)));
    ctx.restore();
  }
  if (t.frog) {
    // ciemniejsze cętki żabki
    (ctx.save(), ctx.clip(BODY), (ctx.fillStyle = "#5FA94E"));
    for (const [x, y, r] of [
      [76, 96, 5],
      [96, 92, 3.5],
      [88, 110, 4.5],
      [70, 116, 3.5],
      [108, 106, 3],
    ])
      circ(x, y, r);
    ctx.restore();
  }
  // ---------- skórki grzybowe i morskie (2.20) ----------
  if (t.amanita) {
    // białe kropki muchomora
    (ctx.save(), ctx.clip(BODY), (ctx.fillStyle = "#FFF6F2"));
    for (const [x, y, r] of [
      [76, 94, 5],
      [96, 88, 3.6],
      [88, 108, 4.2],
      [68, 114, 3.2],
      [108, 104, 3],
      [78, 126, 2.6],
      [102, 122, 2.4],
    ])
      circ(x, y, r);
    ctx.restore();
  }
  if (t.bolete) {
    // kapelusz borowika na całej górze (z buzią), kremowy trzonek pod spodem, jaśniejszy brzeg i pory
    const CAP = new Path2D("M40 60 L170 60 L170 106 Q140 114 108 116 Q78 117 40 110 Z");
    (ctx.save(), ctx.clip(BODY));
    ((ctx.fillStyle = "#9A6440"), ctx.fill(CAP));
    ((ctx.strokeStyle = "#C08A5E"), (ctx.lineWidth = 3), ctx.beginPath(), ctx.moveTo(40, 109), ctx.quadraticCurveTo(78, 116, 108, 115), ctx.quadraticCurveTo(140, 113, 170, 105), ctx.stroke());
    ((ctx.fillStyle = "rgba(255,230,200,.35)"), ell(96, 90, 22, 6, -0.2), (ctx.fillStyle = "rgba(255,240,220,.5)"), ell(86, 88, 7, 2.6, -0.2));
    ctx.fillStyle = "#D9C29C";
    for (const [x, y] of [
      [70, 121],
      [80, 123],
      [92, 123],
      [104, 122],
      [76, 128],
      [98, 128],
    ])
      circ(x, y, 1.1);
    ctx.restore();
  }
  if (t.moss) {
    // ciemniejsze kępki mchu i trzy malutkie grzybki wyrastające z grzbietu
    (ctx.save(), ctx.clip(BODY), (ctx.fillStyle = "#7FAE5C"));
    for (const [x, y, r] of [
      [72, 104, 6],
      [92, 112, 5],
      [80, 124, 4.5],
      [106, 120, 4],
    ])
      (circ(x, y, r), circ(x + r * 0.8, y + 1, r * 0.7));
    ctx.restore();
    for (const [x, y, c, s] of [
      [76, 86, "#F29A4E", 1],
      [88, 82, "#E86A8E", 0.8],
      [66, 94, "#F2C14E", 0.7],
    ]) {
      ((ctx.fillStyle = "#F7EEDC"), rr(x - 1.4 * s, y - 6 * s, 2.8 * s, 8 * s, 1.2 * s), ctx.fill());
      ((ctx.fillStyle = c), ctx.beginPath(), ctx.arc(x, y - 5 * s, 5 * s, Math.PI, 0), ctx.closePath(), ctx.fill());
      ((ctx.fillStyle = "rgba(255,255,255,.7)"), circ(x - 2 * s, y - 7 * s, 0.9 * s));
    }
  }
  if (t.glow) {
    // świecące kropki huby z poświatą (przy „Mniej ruchu” bez pulsowania)
    (ctx.save(), ctx.clip(BODY));
    [
      [76, 98, 3.2],
      [94, 92, 2.4],
      [88, 112, 2.8],
      [70, 120, 2.2],
      [106, 108, 2],
      [100, 126, 2.4],
    ].forEach(([x, y, r], i) => {
      const g = CALM ? 0.8 : 0.6 + 0.4 * Math.sin(2.2 * T + i);
      ((ctx.fillStyle = `rgba(120,230,245,${0.25 * g})`), circ(x, y, r * 2.4));
      ((ctx.fillStyle = `rgba(170,245,255,${0.7 + 0.3 * g})`), circ(x, y, r));
    });
    ctx.restore();
  }
  if (t.clown) {
    // białe pasy błazenka z ciemnym obrzeżem
    (ctx.save(), ctx.clip(BODY));
    for (const x of [76, 104]) {
      ((ctx.fillStyle = "#3E2A36"), ctx.beginPath(), ctx.ellipse(x, 108, 7.6, 34, 0.08, 0, 6.283), ctx.fill());
      ((ctx.fillStyle = "#FFFFFF"), ctx.beginPath(), ctx.ellipse(x, 108, 5.6, 34, 0.08, 0, 6.283), ctx.fill());
    }
    ctx.restore();
  }
  if (t.jelly) {
    // meduza (chełbia): lśniący dzwon na całej górze z falbanką na brzegu, cztery różowe kółka jak kwiatek i czułki pod spodem
    (ctx.save(), ctx.clip(BODY));
    ((ctx.fillStyle = "#BFA2F2"), ctx.beginPath(), ctx.moveTo(40, 116));
    for (let x = 40; x < 170; x += 10) ctx.quadraticCurveTo(x + 5, 123, x + 10, 116 - (x > 120 ? 2 : 0));
    (ctx.lineTo(170, 60), ctx.lineTo(40, 60), ctx.closePath(), ctx.fill());
    ((ctx.fillStyle = "rgba(255,255,255,.42)"), ell(92, 90, 26, 7, -0.15));
    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) / 2 + Math.PI / 4,
        cx = 86 + 6.5 * Math.cos(a),
        cy = 103 + 5.5 * Math.sin(a);
      ((ctx.fillStyle = "#F06AAE"), circ(cx, cy, 4.2), (ctx.fillStyle = "#FBC4DE"), circ(cx, cy, 1.8));
    }
    ((ctx.strokeStyle = "#9A78E0"), (ctx.lineWidth = 2.2), (ctx.lineCap = "round"));
    for (const x of [60, 72, 84, 96, 108]) {
      const w = CALM ? 0 : 1.6 * Math.sin(3 * T + x);
      (ctx.beginPath(), ctx.moveTo(x, 121), ctx.bezierCurveTo(x - 3 + w, 126, x + 3 + w, 130, x + w, 136), ctx.stroke());
    }
    ctx.restore();
  }
  if (t.coralb) {
    // rafa wzdłuż brzuszka: fioletowe rurki, czerwony koral z okrągłymi końcówkami, koral mózgowy, wodorost; bąbelki na grzbiecie
    (ctx.save(), ctx.clip(BODY), (ctx.lineCap = "round"), (ctx.lineJoin = "round"));
    // rurki
    for (const [x, h] of [
      [72, 24],
      [80, 32],
      [87, 18],
    ]) {
      ((ctx.fillStyle = "#A77BD8"), rr(x - 3.6, 134 - h, 7.2, h + 6, 3.6), ctx.fill());
      ((ctx.fillStyle = "#6E4FA8"), ell(x, 135.5 - h, 2.4, 1.3));
    }
    // czerwony koral
    const C1 = "#E8504E",
      br = (a, b, c, d, w) => ((ctx.strokeStyle = C1), (ctx.lineWidth = w), ctx.beginPath(), ctx.moveTo(a, b), ctx.lineTo(c, d), ctx.stroke());
    (br(96, 138, 96, 108, 5), br(96, 122, 88, 108, 4), br(96, 116, 104, 102, 4), br(89, 110, 86, 100, 3.4));
    ((ctx.fillStyle = C1), circ(96, 106, 3.4), circ(86, 99, 3.2), circ(105, 101, 3.2));
    // koral mózgowy
    ((ctx.fillStyle = "#FF9A4E"), ell(112, 130, 11, 9));
    ((ctx.strokeStyle = "#E9772E"), (ctx.lineWidth = 1.4), ctx.beginPath(), ctx.moveTo(104, 130), ctx.bezierCurveTo(107, 123, 110, 135, 113, 127), ctx.bezierCurveTo(116, 121, 118, 131, 120, 127), ctx.stroke());
    // wodorost
    ((ctx.strokeStyle = "#5DB04E"), (ctx.lineWidth = 2.4), ctx.beginPath(), ctx.moveTo(66, 138), ctx.quadraticCurveTo(61, 126, 67, 116), ctx.quadraticCurveTo(72, 108, 66, 100), ctx.stroke());
    ctx.restore();
    // bąbelki nad rafą
    ((ctx.fillStyle = "rgba(255,255,255,.9)"), circ(76, 92, 2.4), circ(80, 84, 1.6), circ(96, 90, 1.9), circ(68, 98, 1.4));
  }
  if (t.panda) {
    // czarna łatka wokół oka i czarne „siodełko” na plecach
    (ctx.save(), ctx.clip(BODY), (ctx.fillStyle = t.panda), ell(134, 104, 11, 9.5, 0.3), ell(80, 96, 22, 16, -0.2), ctx.restore());
  }
  if (
    (t.spots &&
      (ctx.save(),
      ctx.clip(BODY),
      (ctx.fillStyle = t.spots),
      ell(84, 100, 13, 10, 0.4),
      ell(118, 120, 11, 7, -0.2),
      ell(140, 96, 8, 6, 0.3),
      ell(70, 124, 8, 6),
      ctx.restore()),
    t.belly && (ctx.save(), ctx.clip(BODY), (ctx.fillStyle = t.belly), ell(112, 132, 30, 12), ctx.restore()),
    t.stars)
  ) {
    (ctx.save(), ctx.clip(BODY), (ctx.fillStyle = "#FFE9A0"));
    for (const [t, l, e] of [
      [82, 98, 3],
      [108, 112, 2.4],
      [96, 124, 2],
      [128, 100, 2.2],
      [74, 116, 1.8],
    ]) {
      ((ctx.globalAlpha = 0.6 + 0.4 * Math.sin(3 * T + t)), ctx.beginPath());
      for (let c = 0; c < 8; c++) {
        const o = (c * Math.PI) / 4,
          i = c % 2 ? 0.4 * e : e;
        ctx.lineTo(t + Math.cos(o) * i, l + Math.sin(o) * i);
      }
      (ctx.closePath(), ctx.fill());
    }
    ctx.restore();
  }
  if (t.sparkle) {
    (ctx.save(),
      ctx.clip(BODY),
      (ctx.fillStyle = "rgba(255,255,255,.55)"),
      ell(90, 96, 14, 5, -0.4),
      ctx.restore(),
      (ctx.fillStyle = "rgba(255,250,210,.9)"));
    const t = (1.3 * T) % 1;
    circ(70 + 80 * t, 84 + 6 * Math.sin(2 * T), 2.4 * (1 - t));
  }
}
function drawMouseSkin(t, l, e, c, o) {
  const i = {
      x: P.x,
      y: P.y,
      face: P.face,
      onG: P.onG,
      vx: P.vx,
      sq: P.sq,
      joy: P.joy,
      vy: P.vy,
      climb: P.climb,
      dead: P.dead,
      idle: P.idle,
      inv: P.inv,
    },
    a = wearing,
    r = won,
    x = SKIN,
    n = menuOpen;
  ((P.x = -12),
    (P.y = -22),
    (P.face = 1),
    (P.onG = !0),
    (P.vx = 0),
    (P.sq = 0),
    (P.joy = 0),
    (P.vy = 0),
    (P.climb = null),
    (P.dead = 0),
    (P.idle = 0),
    (P.inv = 0),
    (wearing = o || null),
    (won = !1),
    (SKIN = c),
    (menuOpen = !1),
    ctx.save(),
    ctx.translate(t, l),
    ctx.scale(e, e));
  try {
    drawMouse();
  } catch (t) {}
  (ctx.restore(), Object.assign(P, i), (wearing = a), (won = r), (SKIN = x), (menuOpen = n));
}
