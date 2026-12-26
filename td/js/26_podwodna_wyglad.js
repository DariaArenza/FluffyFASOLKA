// 26_podwodna_wyglad.js — silnik TD (skopiowany z Podwodnej twierdzy Fasolki), wygląd cz. 1: stałe interfejsu (TDUI, TDF, tdTf),
// kamera (TDcam, tdCamClamp/To/Drag, tdView), tło (tdBG → tdSkyBG w 28). Podwodny wygląd usunięty 6.12.2026 (jest w historii gita).
const TDST = { k: "", cv: null }; // nieruchoma część mapy narysowana raz
let TDui = []; // przyciski narysowane w tej klatce: {x, y, w, h, fn}
const TDF = (weight, size) => `${weight} ${size}px Nunito,Roboto,Helvetica,Arial,sans-serif`;
// Kolory interfejsu – te same co w HUD i oknach pozostałych biomów
const TDUI = {
  chip: "rgba(255,253,248,.88)",
  card: "rgba(255,253,248,.95)",
  title: "#4B3F78",
  text: "#5B4A8E",
  sub: "#8A7FB0",
  acc: "#3FB8C9",
  accD: "#2E97A8",
  violet: "#8F73D6",
  violetD: "#7A5CC7",
  warn: "#D0587E",
};
// Kamera: mapa w skali 1:1 (TD_W×TD_H, np. 960×540), ekran pokazuje jej wycinek; przesuwanie palcem (99_start → tdCamDrag).
// TD_CAM_T / TD_CAM_B – zapas nad i pod mapą na górny i dolny pasek HUD, żeby dało się odsłonić skraje mapy.
const TD_CAM_T = 34,
  TD_CAM_B = 50,
  TDcam = { x: 0, y: 0 };
function tdCamClamp() {
  const m = TD.L && TD.L.sky && TD.L.sky.ramka ? KR_RM : 0, // mapa z ramką krainy: po bokach widać trochę więcej (31d)
    x0 = -m,
    x1 = TD_W + m - VW,
    y0 = -TD_CAM_T,
    y1 = TD_H + TD_CAM_B - VH;
  TDcam.x = x1 <= x0 ? (x0 + x1) / 2 : Math.max(x0, Math.min(x1, TDcam.x));
  TDcam.y = y1 <= y0 ? (y0 + y1) / 2 : Math.max(y0, Math.min(y1, TDcam.y));
}
// Ustawia widok tak, żeby punkt mapy (x, y) był na środku ekranu (o ile pozwalają brzegi mapy)
function tdCamTo(x, y) {
  TDcam.x = x - VW / 2;
  TDcam.y = y - VH / 2;
  tdCamClamp();
}
function tdCamDrag(dx, dy) {
  przejStop(); // 26h
  TDcam.x -= dx;
  TDcam.y -= dy;
  tdCamClamp();
}
function tdTf() {
  if (TD.L) tdCamClamp(); // po obrocie telefonu / zmianie okna
  return { sc: 1, mx: -TDcam.x, my: -TDcam.y };
}
// Widoczny prostokąt mapy (współrzędne mapy) – menu przy kręgu mieści się w nim
function tdView() {
  const f = tdTf();
  return { x0: -f.mx / f.sc, y0: -f.my / f.sc, x1: (VW - f.mx) / f.sc, y1: (VH - f.my) / f.sc };
}

// ---------- tło ----------
function tdBG() {
  tdSkyBG(tdTf()); // niebo (28)
}

function tdChevron(x, y, ang, s, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-3 * s, -4 * s);
  ctx.lineTo(1.5 * s, 0);
  ctx.lineTo(-3 * s, 4 * s);
  ctx.lineTo(-1 * s, 4 * s);
  ctx.lineTo(3.5 * s, 0);
  ctx.lineTo(-1 * s, -4 * s);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
