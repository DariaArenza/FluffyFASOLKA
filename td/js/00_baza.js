// 00_baza.js — Little Bean Defense: płótno, skalowanie i zastępniki rzeczy, których silnik TD (skopiowany z Fasolki) używał z innych plików Fasolki.
// Krok 2 planu (docs/td_podniebne_krolestwo.md): ekran poziomy 640×360, mapa przesuwana palcem (kamera TDcam w 26). Zapis w kluczach "lbd_…" – nigdy "fasolka_…".
const GAME_VERSION = "lbd-0.2.1";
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
  lastIH = 0;
function resize() {
  dpr = Math.max(1, Math.min(2, devicePixelRatio || 1));
  const t = Math.max(200, innerWidth || 640),
    l = Math.max(150, innerHeight || 360);
  lastIW = innerWidth;
  lastIH = innerHeight;
  // telefon trzymany pionowo: gra i tak w poziomie, tylko mniejsza (pełna szerokość 640)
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
function openMenu() {}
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
// myszka-fasolka – tymczasowy prosty rysunek (biała fasolka bez konturu); P.x,P.y = lewy górny róg 24×22
function drawMouse() {
  const x = P.x + 12,
    y = P.y + 13 - 3 * (P.joy || 0),
    f = P.face || 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(f, 1 - (P.sq || 0) * 0.3);
  ctx.fillStyle = "rgba(90,80,140,.18)";
  ell(0, 9, 11, 3);
  ctx.fillStyle = "#F4EEF8";
  ell(-5, -9, 5, 5.5);
  ctx.fillStyle = "#FFFFFF";
  ell(0, 0, 12, 10, -0.15);
  ell(5, -9, 5.5, 6);
  ctx.fillStyle = "#F7B9CC";
  ell(5, -9, 3, 3.5);
  ell(11.5, 0.5, 1.8, 1.5);
  ctx.fillStyle = "#3B3550";
  circ(6.5, -2, 1.6);
  ctx.restore();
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
