// 26f_niebo_ui.js — Little Bean Defense: wspólny wygląd interfejsu – tabliczki (uiSlab), okienka z nagłówkiem (uiWindow),
// przyciski (tdBtn), ikony (uiIco, tdIco). Wszystkie okienka i paski korzystają z tych funkcji – wygląd zmieniaj tutaj.
// Styl: kremowa tabliczka z grubą liliową krawędzią, fioletowy nagłówek z dmuchawcami, jeden mocny kolor na ekran (turkus = główny przycisk).
const UI = {
  face: "#FFFDF8", // wierzch tabliczki
  edge: "#B9A4E3", // gruba krawędź pod spodem
  line: "#E6DBF8", // cienka ramka w środku
  soft: "#EDE5FA", // spokojne przyciski i wiersze
  drop: "rgba(58,46,110,.2)", // cień na mapie
};
// Tabliczka: cień, krawędź (th – grubość), wierzch i cienka ramka w środku
function uiSlab(x, y, w, h, r, o) {
  o = o || {};
  const th = o.th === undefined ? 3 : o.th;
  ctx.fillStyle = UI.drop;
  rr(x - 1, y + th + 1, w + 2, h + 1.5, r + 1);
  ctx.fill();
  ctx.fillStyle = o.edge || UI.edge;
  rr(x, y + th, w, h, r);
  ctx.fill();
  ctx.fillStyle = o.fill || UI.face;
  rr(x, y, w, h, r);
  ctx.fill();
  if (o.line === 0) return;
  ctx.strokeStyle = o.line || UI.line;
  ctx.lineWidth = 1.2;
  rr(x + 2.6, y + 2.6, w - 5.2, h - 5.2, Math.max(2, r - 2.6));
  ctx.stroke();
}
// Mały dmuchawiec – ozdoba nagłówków (promień r, kolor c)
function uiPuff(x, y, r, c) {
  ctx.strokeStyle = ctx.fillStyle = c;
  ctx.lineWidth = Math.max(0.7, r * 0.07);
  ctx.lineCap = "round";
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6,
      k = i % 2 ? 0.78 : 1,
      px = x + Math.cos(a) * r * k,
      py = y + Math.sin(a) * r * k;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(px, py);
    ctx.stroke();
    circ(px, py, r * 0.12);
  }
  circ(x, y, r * 0.2);
}
// Okienko: tabliczka z kolorowym nagłówkiem (hh – wysokość nagłówka); close – co robi krzyżyk
function uiWindow(x, y, w, h, hh, title, sub, close, o) {
  o = o || {};
  const head = o.head || TDUI.violet,
    deep = o.deep || TDUI.violetD;
  uiSlab(x, y, w, h, 22, { th: 5 });
  ctx.save();
  rr(x, y, w, h, 22);
  ctx.clip();
  ctx.fillStyle = head;
  ctx.fillRect(x, y, w, hh);
  ctx.beginPath();
  ctx.rect(x, y, w, hh);
  ctx.clip();
  // dmuchawiec w rogu i lecące nasionka, ciemniejszym tonem nagłówka
  const cw = close ? 62 : -22;
  uiPuff(x + w - cw - 34, y + hh * 0.62, 22, deep);
  for (const [dx, dy, r] of [[72, 0.34, 5], [92, 0.7, 4], [112, 0.28, 3]]) uiPuff(x + w - cw - dx, y + hh * dy, r, deep);
  ctx.fillStyle = deep;
  ctx.fillRect(x, y + hh - 2.5, w, 2.5);
  ctx.restore();
  ctx.textAlign = "left";
  if (title) {
    ctx.fillStyle = "#fff";
    ctx.font = TDF(900, 19);
    ctx.textBaseline = "middle";
    ctx.fillText(title, x + 20, y + hh / 2);
    const tw = ctx.measureText(title).width;
    if (sub) {
      ctx.fillStyle = "#EFE6FF";
      ctx.font = TDF(700, 11.5);
      ctx.fillText(sub, x + 30 + tw, y + hh / 2 + 2, w - tw - 50 - cw);
    }
    ctx.textBaseline = "alphabetic";
  }
  if (close) tdBtn(x + w - 45, y + hh / 2 - 16, 33, 29, "", close, { ico: "close" });
}
// Przycisk. o: primary / violet / soft / on / off – kolor; ico – ikona przed napisem (nazwa z UI_ICO); fs – rozmiar napisu
let UI_PRESS = { x: -99, y: -99, t: -9 }; // ostatnie dotknięcie: przycisk na chwilę się wciska
function tdBtn(x, y, w, h, label, fn, o) {
  o = o || {};
  const rad = Math.min(h / 2, 14),
    fill = o.off ? "#E9E3F4" : o.primary ? TDUI.acc : o.violet ? TDUI.violet : o.on ? "#FFF1C2" : o.soft ? UI.soft : UI.face,
    edge = o.off ? "#D3C9E6" : o.primary ? "#26798A" : o.violet ? "#5F45A6" : o.on ? "#E0BE6A" : UI.edge,
    col = o.off ? TDUI.sub : o.primary || o.violet ? "#fff" : TDUI.text,
    held = fn && !o.off && T - UI_PRESS.t < 0.13 && UI_PRESS.x >= x && UI_PRESS.x <= x + w && UI_PRESS.y >= y && UI_PRESS.y <= y + h,
    dy = held ? 2 : 0;
  ctx.fillStyle = edge;
  rr(x, y + 3, w, h, rad);
  ctx.fill();
  ctx.fillStyle = fill;
  rr(x, y + dy, w, h, rad);
  ctx.fill();
  // jaśniejszy pasek u góry – tabliczka wygląda na wypukłą
  if (!o.off) {
    ctx.fillStyle = o.primary || o.violet ? "rgba(255,255,255,.2)" : "rgba(255,255,255,.75)";
    rr(x + 5, y + dy + 2.5, w - 10, Math.min(5, h * 0.16), 2.5);
    ctx.fill();
  }
  const cy = y + dy + h / 2 + 0.5,
    fs = o.fs || 13,
    is = o.ico ? fs / 13 : 0,
    gap = o.ico && label ? 6 : 0;
  ctx.font = TDF(800, fs);
  ctx.textBaseline = "middle";
  const iw = o.ico ? 16 * is : 0,
    tw = label ? Math.min(ctx.measureText(label).width, w - 12 - iw - gap) : 0,
    x0 = x + (w - tw - iw - gap) / 2;
  if (o.ico) uiIco(o.ico, x0 + iw / 2, cy, is, col);
  ctx.fillStyle = col;
  ctx.textAlign = "left";
  if (label) ctx.fillText(label, x0 + iw + gap, cy + 0.5, tw + 0.5);
  ctx.textBaseline = "alphabetic";
  if (!o.off && fn) TDui.push({ x, y, w, h: h + 3, fn });
}
// ---------- ikony przycisków: rysowane wokół (0, 0), pole 16×16, jeden kolor ----------
const UI_ICO = {
  play() {
    uiPoly([[-5, -7], [7, 0], [-5, 7]]);
  },
  back() {
    uiPoly([[5, -7], [-7, 0], [5, 7]]);
  },
  close() {
    uiLine([[-5, -5], [5, 5]], 3);
    uiLine([[5, -5], [-5, 5]], 3);
  },
  menu() {
    for (const y of [-5.5, 0, 5.5]) uiLine([[-6.5, y], [6.5, y]], 2.8);
  },
  again() {
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(0, 0.5, 5.8, -0.5, 4.3);
    ctx.stroke();
    uiPoly([[1.5, -8], [8, -3.6], [1.2, -0.6]]);
  },
  book() {
    // otwarta książka
    uiPoly([[-8, -5.5], [-1, -4], [-1, 6.5], [-8, 5]]);
    uiPoly([[8, -5.5], [1, -4], [1, 6.5], [8, 5]]);
  },
  chart() {
    for (const [x, h] of [[-7, 6], [-2, 13], [3, 9]]) {
      rr(x, 6.5 - h, 4, h, 1.4);
      ctx.fill();
    }
  },
  map() {
    // złożona mapa
    uiPoly([[-8, -5], [-3.4, -7], [-3.4, 5], [-8, 7]]);
    uiPoly([[-2.4, -7], [2.4, -5], [2.4, 7], [-2.4, 5]]);
    uiPoly([[3.4, -5], [8, -7], [8, 5], [3.4, 7]]);
  },
  home() {
    uiPoly([[-8.5, 0], [0, -8], [8.5, 0], [5.8, 0], [5.8, 7], [2, 7], [2, 2], [-2, 2], [-2, 7], [-5.8, 7], [-5.8, 0]]);
  },
  mus() {
    ell(-4.3, 5, 3.4, 2.6, -0.3);
    ell(4.7, 3.2, 3.4, 2.6, -0.3);
    uiLine([[-1.8, 4.6], [-1.8, -5.6], [7.2, -7.2], [7.2, 2.8]], 2);
  },
  sfx() {
    uiPoly([[-8, -3], [-4.6, -3], [0, -7], [0, 7], [-4.6, 3], [-8, 3]]);
    ctx.lineWidth = 2;
    for (const r of [4, 7.6]) {
      ctx.beginPath();
      ctx.arc(1, 0, r, -0.8, 0.8);
      ctx.stroke();
    }
  },
  auto() {
    // dwie strzałki goniące się w kółko
    ctx.lineWidth = 2.3;
    for (const a of [0.35, 0.35 + Math.PI]) {
      ctx.beginPath();
      ctx.arc(0, 0, 6, a, a + 2.1);
      ctx.stroke();
      ctx.save();
      ctx.rotate(a + 2.1);
      uiPoly([[2.6, -0.6], [9.4, -0.6], [6, 4.6]]);
      ctx.restore();
    }
  },
  spy() {
    // luneta na nóżkach
    ctx.save();
    ctx.translate(0, -1.5);
    ctx.rotate(-0.42);
    rr(-9, -2.4, 6, 4.8, 1.6);
    ctx.fill();
    rr(-3.6, -3.4, 6, 6.8, 1.6);
    ctx.fill();
    rr(1.8, -4.6, 7, 9.2, 2);
    ctx.fill();
    ctx.restore();
    uiLine([[-0.5, 2.5], [-4, 8]], 2);
    uiLine([[-0.5, 2.5], [3, 8]], 2);
  },
  cloud() {
    circ(-3.4, 1.4, 4);
    circ(1.4, -1.6, 5);
    circ(5, 2, 3.4);
    rr(-7.4, 1, 15.8, 4.6, 2.3);
    ctx.fill();
  },
};
function uiPoly(p) {
  ctx.beginPath();
  p.forEach(([x, y]) => ctx.lineTo(x, y));
  ctx.closePath();
  ctx.lineWidth = 1.6;
  ctx.fill();
  ctx.stroke(); // zaokrągla rogi
}
function uiLine(p, w) {
  ctx.lineWidth = w;
  ctx.beginPath();
  p.forEach(([x, y]) => ctx.lineTo(x, y));
  ctx.stroke();
}
function uiIco(kind, x, y, s, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = ctx.strokeStyle = color;
  ctx.lineCap = ctx.lineJoin = "round";
  UI_ICO[kind]();
  ctx.restore();
}
// ---------- kolorowe ikonki liczników ----------
function tdIco(kind, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  if (kind === "heart") {
    const heart = (c, dy) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.moveTo(0, 7.5 + dy);
      ctx.bezierCurveTo(-12, -0.5 + dy, -7, -9.5 + dy, 0, -4 + dy);
      ctx.bezierCurveTo(7, -9.5 + dy, 12, -0.5 + dy, 0, 7.5 + dy);
      ctx.fill();
    };
    heart("#D9608A", 1.2);
    heart("#FF8FB0", 0);
    ctx.fillStyle = "#FFD3E0";
    ell(-3.6, -2.6, 2, 1.4, -0.6);
  } else if (kind === "coin") {
    ctx.fillStyle = "#C98722";
    circ(0, 1.2, 7.6);
    ctx.fillStyle = "#F7C04A";
    circ(0, 0, 7.6);
    ctx.fillStyle = "#FFE08A";
    circ(0, 0, 5.3);
    ctx.fillStyle = "#E3A52C";
    stStar(0, 0.3, 3.9);
  } else if (kind === "en") {
    // kryształ z czterech ścianek
    for (const [c, p] of [["#8FE0F5", [[0, -9], [-6, -2], [0, -1]]], ["#CFF4FF", [[0, -9], [6, -2], [0, -1]]], ["#3FA6D9", [[-6, -2], [0, -1], [0, 9]]], ["#66C4EC", [[6, -2], [0, -1], [0, 9]]]]) {
      ctx.fillStyle = c;
      ctx.beginPath();
      p.forEach(([a, b]) => ctx.lineTo(a, b));
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();
}
// Zaokrąglona czcionka z plików td/font (licencja OFL); do czasu wczytania gra używa systemowej
if (document.fonts) for (const w of [600, 800, 900]) document.fonts.load(w + " 14px Nunito", "Aaąćęłńóśźż").catch(() => {});
