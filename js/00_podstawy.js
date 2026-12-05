// 00_podstawy.js — płótno, skalowanie ekranu, jakość grafiki, biomy (BIOMES), paleta kolorów C
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Wersja gry widoczna w menu – zawsze ta sama co VERSION w sw.js
const GAME_VERSION = "fasolka-2.27.1";
var needFar = !0,
  BI = 0;
try {
  BI = +localStorage.getItem("fasolka_biome") || 0;
} catch (t) {}
(BI >= 0 && BI <= 5) || (BI = 0);
var SK = BI ? "_" + BI : "";
// „Mniej ruchu” (Ustawienia): mniej cząsteczek, bez błysków i pulsowania, skrzynia bez animacji
var CALM = 0;
try {
  CALM = +localStorage.getItem("fasolka_calm") || 0;
} catch (t) {}
const BIOMES = [
    {
      name: "Lawendowa wieża",
      side: "#3E3672",
      menu: "rgba(78,60,150,.58)",
      acc: "#8F73D6",
      accD: "#8266CC",
      rib: "#7A5CC7",
      mist: [232, 222, 255],
      mistDot: "181,151,232",
      mistTxt: "Mgła się podnosi!",
      hz: "mgłą",
    },
    {
      name: "Wiśniowy ogród",
      side: "#5A3A6E",
      menu: "rgba(150,72,135,.52)",
      acc: "#E07AA8",
      accD: "#D0689A",
      rib: "#D9669A",
      mist: [255, 234, 245],
      mistDot: "240,150,190",
      mistTxt: "Chmury się podnoszą!",
      hz: "chmurami",
    },
    {
      name: "Podwodna twierdza",
      side: "#1E3A8C",
      menu: "rgba(40,90,170,.55)",
      acc: "#3FB8C9",
      accD: "#2FA0B4",
      rib: "#4A7FD0",
      mist: [200, 236, 255],
      mistDot: "120,200,235",
      mistTxt: "",
      hz: "",
    },
    {
      name: "Grzybna nieskończoność",
      side: "#1B1745",
      menu: "rgba(58,40,128,.6)",
      acc: "#B27BEA",
      accD: "#9A66D6",
      rib: "#8C5BD0",
      mist: [217, 198, 255],
      mistDot: "200,160,240",
      mistTxt: "Zarodniki tuż-tuż!",
      hz: "zarodnikami",
    },
    {
      name: "Kraina kawy",
      side: "#4A2E48",
      menu: "rgba(120,70,90,.56)",
      acc: "#C98A64",
      accD: "#B4744E",
      rib: "#A8664A",
      mist: [255, 236, 222],
      mistDot: "220,170,140",
      mistTxt: "",
      hz: "",
    },
    {
      name: "Kosmiczna orbita",
      side: "#0E1433",
      menu: "rgba(30,40,100,.62)",
      acc: "#4FA3E0",
      accD: "#3A8AC8",
      rib: "#3E5BC0",
      mist: [200, 214, 255],
      mistDot: "150,170,240",
      mistTxt: "",
      hz: "",
    },
  ],
  BD = BIOMES[BI],
  cv = document.getElementById("c");
let ctx = cv.getContext("2d");
const W = 360;
let S = 1,
  VW = 360,
  VH = 640,
  OX = 0,
  dpr = 1,
  GX = 0,
  GW = 360;
const BIOME = { side: BD.side, menu: BD.menu };
let lastIW = 0,
  lastIH = 0;
function resize() {
  ((needFar = !0), (dpr = Math.max(1, Math.min(2, devicePixelRatio || 1) * QUAL)));
  const t = Math.max(200, innerWidth || document.documentElement.clientWidth || 360),
    l = Math.max(300, innerHeight || document.documentElement.clientHeight || 640);
  ((lastIW = innerWidth),
    (lastIH = innerHeight),
    t / l > 0.62
      ? ((GW = Math.min(t, (9 * l) / 16)), (S = GW / W), (VW = W), (VH = l / S), (GX = (t - GW) / 2))
      : ((S = Math.min(t / W, l / 560)), (VW = t / S), (VH = l / S), (GX = 0), (GW = t)),
    (OX = (VW - W) / 2));
  const e = document.getElementById("pauseBtn");
  e && (e.style.right = GX + 10 + "px");
  const c = document.getElementById("menuBtn");
  const rb = document.getElementById("rstBtn");
  rb && (rb.style.right = GX + 10 + "px");
  const bb = document.getElementById("bestBtn"),
    bp = document.getElementById("bestP");
  bb && (bb.style.right = GX + 10 + "px");
  bp && (bp.style.right = GX + 52 + "px");
  for (const [id, o] of [["kwiBtn", 10], ["kwiP", 52]]) {
    const el = document.getElementById(id);
    el && (el.style.right = GX + o + "px");
  }
  (c && (c.style.right = GX + 10 + "px"),
    (cv.width = Math.round(t * dpr)),
    (cv.height = Math.round(l * dpr)),
    (cv.style.width = t + "px"),
    (cv.style.height = l + "px"));
}
let QUAL = 1;
try {
  // Jednorazowo przywróć pełną jakość (wcześniej raz obniżona zostawała na zawsze)
  "2" !== localStorage.getItem("fasolka_qv") &&
    (localStorage.removeItem("fasolka_q"), localStorage.setItem("fasolka_qv", "2"));
  QUAL = Math.max(0.6, Math.min(1, +localStorage.getItem("fasolka_q") || 1));
} catch (t) {}
let ftE = 16,
  slowT = 0,
  qDropped = 0;
(addEventListener("resize", resize), resize());
const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
isTouch && document.body.classList.add("touch");
const C = {
  sky1: "#6C99E2",
  sky2: "#AFCFF7",
  ray: "rgba(255,255,255,.07)",
  far: "#A3C2F2",
  far2: "#95B7EE",
  cloud: "#C4DBF8",
  mid: "#84A5E3",
  midTop: "#9DC6C0",
  midFall: "#BFE2FA",
  nb: "#6E8FD8",
  nbTop: "#7FB5A8",
  wall: "#433F7A",
  wallL: "#4E4A8D",
  wallB: "#4C4888",
  wallBL: "#5E5AA3",
  wMoss: "#5FA47F",
  rock: "#55519A",
  rockL: "#6662AE",
  rockD: "#48448A",
  grass: "#8ED36B",
  grassL: "#B6E78E",
  grassD: "#6CBB54",
  vine: "#4E9E62",
  vleaf: "#6CC07A",
  lw1: "#3F8F86",
  lw2: "#56A898",
  lw3: "#2E6E74",
  lw4: "#2A5F6A",
  lav: "#B597E8",
  lavD: "#9479D6",
  stem: "#4F8F6E",
  wood: "#9A6648",
  woodD: "#6E4434",
  rope: "#C9A27E",
  cheese: "#F7C844",
  cheeseD: "#E3A52C",
  crys: "#A9DDF8",
  crysL: "#E2F5FF",
  spike: "#B9A4E8",
  spikeD: "#9C88D2",
  shroom: "#B79AE0",
  ink: "#2E2A36",
  stone: "#7D7AA8",
  stoneL: "#9693C0",
};
