// 99_start.js — Little Bean Defense: start, pętla loop(), dotyk i klawisze (jak js/99 i js/08 Fasolki, tylko tryb TD)
function lbdDraw() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#2E2A55";
  ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.setTransform(S * dpr, 0, 0, S * dpr, GX * dpr, 0);
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, VW, VH);
  ctx.clip();
  drawTD();
  tdTapFx(); // falka w miejscu dotknięcia (28g)
  ctx.restore();
}
let last = performance.now();
function loop(t) {
  (innerWidth === lastIW && innerHeight === lastIH) || resize();
  if (ROT !== obrBylo) lbdObroc();
  const l = Math.max(0, t - last),
    e = Math.min(0.1, l / 1e3);
  last = t;
  const c = Math.max(1, Math.ceil(e / 0.017));
  for (let i = 0; i < c; i++) {
    T += e / c;
    updateTD(e / c);
  }
  lbdDraw();
  przygTick(); // rysunki mapy, której karta jest otwarta (26h)
  tdMusicTick(); // muzyka (29b)
  zjTlo(); // odgłosy otoczenia (35)
  requestAnimationFrame(loop);
}
// Dotyk: krótkie stuknięcie = tdTap (przy puszczeniu palca), przeciągnięcie = przesuwanie mapy (tdCamDrag w 26).
// Przyciski HUD i menu działają od razu przy dotknięciu, jak wcześniej; mapy nie przesuwa się na ekranie wyboru ani końca gry.
const DRAG = { id: null, x: 0, y: 0, moved: false };
function lbdCanDrag() {
  if (!TD.L) return krWolny(); // ekran krainy (31c)
  return TD.mode !== "win" && TD.mode !== "lose";
}
function lbdOnUi(x, y) {
  return TDui.some((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
}
cv.addEventListener("pointerdown", (t) => {
  t.preventDefault();
  const [x, y] = lbdPoint(t);
  tdTapAdd(x, y);
  przejStop(); // dotknięcie przerywa przejazd kamery (26h)
  const palec = (btn) => {
    // ten palec celuje obłokiem (34d); btn – zaczął na przycisku, więc rusza krąg dopiero po przesunięciu
    Object.assign(OBL_P, { id: t.pointerId, btn, x, y });
    try {
      cv.setPointerCapture(t.pointerId);
    } catch (err) {}
  };
  if (TD.cel && !lbdOnUi(x, y)) return void (OBL_P.id === null && (palec(0), oblWskaz(x, y)));
  if (TD.wce && !lbdOnUi(x, y)) {
    // ten palec pokazuje, dokąd ma wiać (35b)
    if (WI_P.id !== null) return;
    WI_P.id = t.pointerId;
    wiOd(x, y);
    try {
      cv.setPointerCapture(t.pointerId);
    } catch (err) {}
    return;
  }
  // karta wieży (26d): palec ją przesuwa, a krótkie dotknięcie rozwija opis
  const karta = kartaHit(x, y);
  if (karta) {
    if (KARTA_P.id !== null) return;
    kartaStart(t.pointerId, x, y, karta);
    try {
      cv.setPointerCapture(t.pointerId);
    } catch (err) {}
    return;
  }
  if (!lbdCanDrag() || TD.menu || lbdOnUi(x, y)) {
    const bylo = TD.cel;
    tdTap(x, y);
    if (TD.cel && !bylo) return palec(1);
    // suwak głośności w Menu (29d): palec ciągnie go dalej, także poza okienkiem
    if (VOL_DRAG.kind) {
      VOL_DRAG.id = t.pointerId;
      try {
        cv.setPointerCapture(t.pointerId);
      } catch (err) {}
    }
    return;
  }
  DRAG.id = t.pointerId;
  DRAG.x = x;
  DRAG.y = y;
  DRAG.sx = x;
  DRAG.sy = y;
  DRAG.moved = false;
  try {
    cv.setPointerCapture(t.pointerId);
  } catch (err) {}
});
cv.addEventListener("pointermove", (t) => {
  if (VOL_DRAG.kind && t.pointerId === VOL_DRAG.id) return void tdVolMove(lbdPoint(t)[0]);
  if (t.pointerId === KARTA_P.id) return void kartaRuch(...lbdPoint(t));
  if (t.pointerId === WI_P.id) return void wiDo(...lbdPoint(t));
  if (TD.cel) {
    const [x, y] = lbdPoint(t);
    if (t.pointerId === OBL_P.id) {
      if (OBL_P.btn && Math.hypot(x - OBL_P.x, y - OBL_P.y) < 14) return;
      OBL_P.btn = 0;
      return void oblWskaz(x, y);
    }
    if (OBL_P.id === null && t.pointerType === "mouse" && !lbdOnUi(x, y)) return void oblWskaz(x, y);
  }
  if (t.pointerId !== DRAG.id) return;
  const [x, y] = lbdPoint(t);
  if (!DRAG.moved && Math.hypot(x - DRAG.sx, y - DRAG.sy) > 8) DRAG.moved = true;
  if (DRAG.moved && lbdCanDrag()) TD.L ? tdCamDrag(x - DRAG.x, y - DRAG.y) : krPrzesun(x - DRAG.x);
  DRAG.x = x;
  DRAG.y = y;
});
function lbdUp(t, cancel) {
  if (VOL_DRAG.kind && t.pointerId === VOL_DRAG.id) return void tdVolUp();
  if (t.pointerId === KARTA_P.id) return void kartaPusc(cancel);
  if (t.pointerId === WI_P.id) {
    WI_P.id = null;
    if (cancel) wiAnuluj();
    else (wiDo(...lbdPoint(t)), wiPusc());
    return;
  }
  if (t.pointerId === OBL_P.id) {
    OBL_P.id = null;
    if (!cancel && !OBL_P.btn) oblPusc(...lbdPoint(t));
    return;
  }
  if (t.pointerId !== DRAG.id) return;
  DRAG.id = null;
  if (!cancel && !DRAG.moved) tdTap(DRAG.sx, DRAG.sy);
}
cv.addEventListener("pointerup", (t) => lbdUp(t, false));
cv.addEventListener("pointercancel", (t) => lbdUp(t, true));
// kółko myszy / gładzik na komputerze też przesuwa mapę
cv.addEventListener(
  "wheel",
  (t) => {
    t.preventDefault();
    if (!TD.L) return void (krWolny() && krPrzesun(-(t.deltaX || t.deltaY) / S));
    if (lbdCanDrag()) tdCamDrag(-(t.shiftKey ? t.deltaY : t.deltaX) / S, -(t.shiftKey ? 0 : t.deltaY) / S);
  },
  { passive: false },
);
addEventListener("keydown", (t) => (przejStop(), tdKey(t)));
requestAnimationFrame(loop);
// Prośba o obrócenie telefonu: na starcie i po każdym powrocie do pionu; znika po 8 s albo od razu po obróceniu
let obrT = 0,
  obrBylo;
function lbdObroc() {
  const e = $("obroc");
  obrBylo = ROT;
  clearTimeout(obrT);
  e.classList.toggle("stoi", !!CALM);
  e.classList.toggle("on", ROT);
  if (ROT) obrT = setTimeout(() => e.classList.remove("on"), 8000);
}
lbdObroc();
