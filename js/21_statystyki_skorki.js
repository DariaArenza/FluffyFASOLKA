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
    (ctx.save(),
      ctx.clip(BODY),
      (ctx.fillStyle = "#C8344C"),
      ctx.beginPath(),
      ctx.moveTo(60, 112),
      ctx.lineTo(160, 100),
      ctx.lineTo(160, 116),
      ctx.lineTo(60, 128),
      ctx.closePath(),
      ctx.fill(),
      (ctx.fillStyle = "#F2C14E"),
      ctx.beginPath(),
      ctx.moveTo(60, 118),
      ctx.lineTo(160, 106),
      ctx.lineTo(160, 109),
      ctx.lineTo(60, 121),
      ctx.closePath(),
      ctx.fill());
    for (const [t, l] of [
      [78, 94],
      [118, 90],
      [96, 136],
      [132, 130],
      [70, 140],
    ]) {
      ctx.fillStyle = "#F2A6BC";
      for (let e = 0; e < 5; e++) {
        const c = 1.2566 * e;
        circ(t + 3.6 * Math.cos(c), l + 3.6 * Math.sin(c), 2.6);
      }
      ((ctx.fillStyle = "#F2C14E"), circ(t, l, 1.4));
    }
    ctx.restore();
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
