// 00_baza.js — Little Bean Defense: płótno, skalowanie i zastępniki rzeczy, których silnik TD (skopiowany z Fasolki) używał z innych plików Fasolki.
// Krok 2 planu (docs/td_podniebne_krolestwo.md): ekran poziomy 640×360, mapa przesuwana palcem (kamera TDcam w 26). Zapis w kluczach "lbd_…" – nigdy "fasolka_…".
const GAME_VERSION = "lbd-0.9.28";
const $ = (id) => document.getElementById(id);
var BI = 2,
  T = 0,
  CALM = 0;
try {
  CALM = +localStorage.getItem("lbd_calm") || 0;
} catch (t) {}
const cv = $("c");
let ctx = cv.getContext("2d");
// Ekran poziomy: przestrzeń logiczna 640×360 (W×H0), dopasowana do okna; nadmiar okna poszerza widok (VW, VH).
const W = 640,
  H0 = 360;
let S = 1,
  VW = 640,
  VH = 360,
  OX = 0,
  dpr = 1,
  GX = 0,
  GW = 640,
  lastIW = 0,
  lastIH = 0,
  ROT = false; // telefon w pionie: obraz i dotyk obrócone o 90° (gracz kładzie telefon bokiem)
function resize() {
  dpr = Math.max(1, Math.min(2, devicePixelRatio || 1));
  const iw = innerWidth || 640,
    ih = innerHeight || 360;
  ROT = ih > iw && ("ontouchstart" in window || navigator.maxTouchPoints > 0);
  const t = Math.max(200, ROT ? ih : iw),
    l = Math.max(150, ROT ? iw : ih);
  lastIW = innerWidth;
  lastIH = innerHeight;
  // wąskie okno na komputerze: gra w poziomie, tylko mniejsza (pełna szerokość 640)
  S = Math.min(t / W, l / H0);
  VW = t / S;
  VH = l / S;
  GX = 0;
  GW = t;
  OX = (VW - W) / 2;
  cv.width = Math.round(t * dpr);
  cv.height = Math.round(l * dpr);
  cv.style.width = t + "px";
  cv.style.height = l + "px";
  document.body.classList.toggle("rot", ROT); // obrót robi CSS w td/index.html
}
// Punkt dotknięcia ekranu → współrzędne logiczne gry (z uwzględnieniem obrotu)
function lbdPoint(e) {
  const x = ROT ? e.clientY : e.clientX,
    y = ROT ? innerWidth - e.clientX : e.clientY;
  return [(x - GX) / S, y / S];
}
addEventListener("resize", resize);
resize();
// kolory z palety C Fasolki (js/00), których używa silnik TD
const C = { wall: "#433F7A", wallB: "#4C4888", wallBL: "#5E5AA3", rockL: "#6662AE", ink: "#2E2A36" };
const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;

// ---- zastępniki Fasolki (menu, zapis, nagrody, dźwięk) ----
let menuOpen = false,
  popupOpen = false,
  won = false,
  AC = null,
  sfxOff = 1,
  musicOn = 0,
  nextNote = 0;
const HS = { disc: {}, cnt: {}, traded: {} },
  HD = {},
  HATN = 0,
  ICO = { hat: "🎩" };
// stan myszki z platformówki – tdGuard podmienia go na chwilę
const P = { x: 0, y: 0, w: 24, h: 22, face: 1, onG: true, vx: 0, vy: 0, sq: 0, joy: 0, climb: null, dead: 0, inv: 0, glide: false, shield: false };
const up = () => 0; // ulepszenia wiewiórki – brak
function giveHat() {}
function addCheese() {}
function showChest() {}
function qEvt() {}
function rapTd() {}
function buzz() {}
// „start” = wyjście do menu Fasolki; pauzy z menu ta gra nie ma
function openMenu(t) {
  if (t === "start") location.href = "../index.html";
}
function menuSecSet() {}
function menuHats() {}
function discCount() {
  return 0;
}
// krótki napis-podpowiedź (w Fasolce okienko DOM)
let tipT = 0;
function tip(t, l) {
  const e = $("tip");
  if (!e) return;
  e.textContent = t;
  e.style.opacity = 1;
  clearTimeout(tipT);
  tipT = setTimeout(() => (e.style.opacity = 0), l || 2600);
}
// ser – prosty klinek (w Fasolce drawCheese z js/12)
function drawCheese(x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s || 1, s || 1);
  ctx.fillStyle = "#F6C94A";
  ctx.beginPath();
  ctx.moveTo(-9, 6);
  ctx.lineTo(9, 6);
  ctx.lineTo(9, -3);
  ctx.lineTo(-9, 1);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#E3A92E";
  circ(-2, 3, 1.6);
  circ(4, 1, 1.2);
  ctx.restore();
}
// Myszka-fasolka – pierwotny wygląd z Fasolki (drawMouse w js/13, BODY z js/06, oko i rumieniec z drawFace w js/28),
// na razie w klasycznej białej skórce (MSKIN – kolory „biala” z js/21). Skórki będą wspólne z Fasolką, więc kształtu nie zmieniamy.
// P.x, P.y = lewy górny róg 24×22.
const BODY = new Path2D("M62 112 C62 84 86 76 104 86 C116 92 126 84 138 92 C156 102 152 134 120 134 L84 134 C70 134 62 126 62 112 Z"),
  MSKIN = { body: "#F4F0E8", ear: "#E9E4DA", inner: "#F2B3C0", tail: "#E89AA9", feet: "#F2B3C0" };
function mouseBlink() {
  const t = Math.floor(T / 3.1),
    l = T - 3.1 * t,
    e = Math.abs((43758.5453 * Math.sin(12.9898 * t + 1)) % 1),
    c = 0.3 + 2.4 * e;
  return (l > c && l < c + 0.11) || (e > 0.68 && l > c + 0.22 && l < c + 0.32);
}
function drawMouse() {
  const t = MSKIN,
    l = P.x + P.w / 2,
    e = P.y + P.h,
    i = won ? Math.abs(Math.sin(7 * T)) : 0,
    a = won ? 0.8 : P.joy > 0 ? Math.sin((P.joy / 0.45) * Math.PI) : 0,
    n = 4 * Math.sin(6 * T);
  ctx.save();
  ctx.translate(l, e - 7 * i);
  ctx.rotate(0.18 * a * P.face);
  ctx.scale(0.34 * P.face * (1 + 0.18 * P.sq), 0.34 * (1 - 0.18 * P.sq));
  ctx.translate(-106, -134);
  // ogonek i łapki
  ctx.strokeStyle = t.tail;
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(66, 118);
  ctx.quadraticCurveTo(34, 130 + n, 30, 108 + 0.5 * n);
  ctx.quadraticCurveTo(28, 94, 42, 90 + n);
  ctx.stroke();
  ctx.fillStyle = t.feet;
  ell(88, 135, 11, 6);
  ell(124, 135, 11, 6);
  const s = -9 * a;
  // uszy i ciałko
  ctx.fillStyle = t.ear;
  circ(126, 70 + s, 19);
  ctx.fillStyle = t.inner;
  circ(126, 70 + s, 12);
  ctx.fillStyle = t.body;
  circ(98, 64 + s, 24);
  ctx.fillStyle = t.inner;
  circ(98, 64 + s, 15);
  ctx.fillStyle = t.body;
  ctx.fill(BODY);
  // oko: radość – łuk, strach – duże oko, mrugnięcie – kreska, zwykle – kropka z błyskiem
  const happy = a > 0.3;
  ctx.fillStyle = ctx.strokeStyle = C.ink;
  ctx.lineCap = "round";
  if (happy) {
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(134, 107, 5.5, Math.PI + 0.35, -0.35);
    ctx.stroke();
  } else if (P.scared) {
    ctx.fillStyle = "#fff";
    circ(134, 103, 7);
    ctx.fillStyle = C.ink;
    circ(135, 103, 3.6);
    ctx.fillStyle = "#fff";
    circ(136.2, 101.6, 1.2);
    ctx.fillStyle = "#4A2E3E";
    ell(146, 124, 2.6, 3.2);
  } else if (mouseBlink()) {
    rr(129, 103, 11, 3, 1.5);
    ctx.fill();
  } else {
    circ(134, 104, 5.5);
    ctx.fillStyle = "#fff";
    circ(135.8, 102.2, 1.8);
  }
  ctx.fillStyle = happy ? "#F4A3B8" : "#F7C6CF";
  circ(128, 117, happy ? 5.5 : 4.5);
  ctx.fillStyle = "#E8798F"; // nosek
  circ(151, 113, 5);
  ctx.restore();
  if (P.shield) {
    ctx.strokeStyle = `rgba(159,227,247,${0.45 + 0.2 * Math.sin(4 * T)})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(l, e - 13, 19, 17, 0, 0, 6.283);
    ctx.stroke();
  }
  if (P.inv > 0 && Math.sin(30 * T) > 0) {
    ctx.fillStyle = "rgba(159,227,247,.35)";
    circ(l, e - 12, 18);
  }
}
// wiewiórka-nurek w menu budowy (w Fasolce sqNew z js/16) – tu myszka
function sqNew(x, y) {
  P.x = x - 18;
  P.y = y - 40;
  drawMouse();
}
// borsuk-nurek (js/56 Fasolki) i okienko stworów (js/45) – nie kopiowane
function tdVendPlan() {
  TD.vdW = -1;
}
function tdVendCome() {}
function tdVendBye() {}
function tdVendUpd() {}
function tdVendDiver() {}
function tdVendUI() {}
function tdVendReady() {
  return false;
}
function tdVendDeal() {}
function tdInfoPaused() {
  return false;
}
function tdInfoClose() {}
function hatShape() {} // czapki Fasolki (js/03) – nieużywane
