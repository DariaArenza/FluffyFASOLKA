// 26a_podwodna_dekoracje.js — Little Bean Defense: nieruchoma część mapy (tdStatic), brama i baza (tdGate, tdBase), myszka przy bazie (tdGuard).
// Nieruchoma część mapy – rysowana raz do pamięci podręcznej
function tdDrawStatic(f) {
  tdSkyStatic(f); // Podniebne Królestwo (28c)
}
// Nieruchoma część mapy rysowana raz do pamięci (cała mapa z zapasem TD_ST_M dookoła), potem tylko kopiowana z przesunięciem kamery.
// Na czas rysowania VW/VH udają rozmiar tej pamięci, a f – mapę przesuniętą o zapas, więc „brzegi ekranu” to brzegi zapasu.
const TD_ST_M = 120;
function tdStatic(f) {
  const M = TD_ST_M,
    cw = TD_W + 2 * M,
    ch = TD_H + 2 * M,
    k = Math.min(S * dpr, 2.2, 4096 / cw, 4096 / ch),
    W2 = Math.round(cw * k),
    H2 = Math.round(ch * k),
    key = [W2, H2, TD.lv, TD.chm].join("|");
  if (TDST.k !== key) {
    TDST.cv = TDST.cv || document.createElement("canvas");
    TDST.cv.width = W2;
    TDST.cv.height = H2;
    // Na chwilę podmieniamy globalny ctx, żeby wszystkie funkcje rysowały do pamięci podręcznej.
    const main = ctx,
      vw = VW,
      vh = VH,
      f0 = { sc: 1, mx: M, my: M };
    ctx = TDST.cv.getContext("2d");
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.translate(M, M);
    VW = cw;
    VH = ch;
    try {
      tdDrawStatic(f0);
    } catch (err) {
      console.error(err);
    }
    VW = vw;
    VH = vh;
    ctx = main;
    TDST.k = key;
  }
  // kopiowanie z przesunięciem kamery, wyrównane do pikseli ekranu
  const px = Math.round((f.mx - M) * S * dpr) / dpr,
    py = Math.round((f.my - M) * S * dpr) / dpr;
  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, GX * dpr, 0);
  ctx.drawImage(TDST.cv, px, py, cw * S, ch * S);
  ctx.restore();
}

// ---------- elementy ruchome ----------
function tdGate(x, y) {
  buKraina() ? buBrama(x, y) : tdSkyGate(x, y); // Kraina Wiatru – 32e, inne – 28d
}
// Kryształ-serce twierdzy; pęka, gdy ubywa żyć
function tdBase(x, y) {
  buKraina() ? buBaza(x, y, buOkruchy()) : tdSkyBase(x, y); // okruch serca (32e) albo łuk z kryształem (28d)
}
// Myszka-strażniczka: rysowana tą samą funkcją co w platformówce (drawMouse), z chwilowo podmienionym stanem P.
function tdGuard() {
  const [x, y] = TD.L.mouse,
    saved = { x: P.x, y: P.y, face: P.face, onG: P.onG, vx: P.vx, sq: P.sq, joy: P.joy, vy: P.vy, climb: P.climb, dead: P.dead, inv: P.inv, glide: P.glide, shield: P.shield },
    savedWon = won,
    savedMenu = menuOpen,
    scared = TD.fear > 0 && TD.mode !== "win";
  Object.assign(P, { x: -12, y: -22, face: TD.L.base[0] > x ? 1 : -1, onG: true, vx: 0, vy: 0, climb: null, dead: 0, inv: 0, glide: false, shield: false, sq: 0, joy: 0 });
  won = TD.mode === "win";
  menuOpen = false;
  if (TD.joy > 0 && !won) P.joy = 0.45 * ((1.6 * T) % 1);
  if (scared) {
    P.sq = 0.25 + 0.1 * Math.sin(30 * T);
    P.face = Math.sin(9 * T) > 0 ? 1 : -1;
  }
  // gotowa moc: pulsujący krąg i obłoczek nad głową
  if (TD.mode === "wave" && TD.power) {
    const p = 0.5 + 0.5 * Math.sin(4 * T);
    ctx.fillStyle = `rgba(170,240,255,${0.16 + 0.12 * p})`;
    circ(x, y - 10, 20 + 2 * p);
    ctx.strokeStyle = `rgba(220,250,255,${0.5 + 0.4 * p})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(x, y - 10, 20 + 2 * p, 0, 6.283);
    ctx.stroke();
    const by = y - 38 - 2 * p;
    skyEnPuff(x, by, 7, "#FFFFFF", "#D9E6FF"); // 28k
  }
  ctx.save();
  ctx.translate(x + (scared ? 1.5 * Math.sin(40 * T) : 0), y + 2);
  P.scared = scared;
  try {
    drawMouse();
  } catch (err) {}
  P.scared = false;
  ctx.restore();
  Object.assign(P, saved);
  won = savedWon;
  menuOpen = savedMenu;
}
