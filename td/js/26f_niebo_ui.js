// 26f_niebo_ui.js — Little Bean Defense: wspólny wygląd interfejsu – tabliczki (uiSlab), okienka ze wstążką (uiWindow),
// przyciski (tdBtn), ikony (uiIco, tdIco). Wszystkie okienka i paski korzystają z tych funkcji – wygląd zmieniaj tutaj.
// Styl: motyw z Fasolki w wersji podniebnej – kremowa tabliczka z przeszyciem, wstążka z tytułem, a przy niej obłoczki i tulipany (uiRibbon, uiSprig); jeden mocny kolor na ekran (turkus = główny przycisk).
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
// Okrągły medalion paska gry: biały krążek, obwódka z postępem q (0–1) i wypełniony środek; ikonę dorysowuje ten, kto woła (26g, 34d)
function uiMedal(cx, cy, R, q, ring, fill, tor) {
  ctx.fillStyle = "rgba(58,46,110,.2)";
  circ(cx, cy + 4.5, R + 0.5);
  ctx.fillStyle = "#6A4FB3";
  circ(cx, cy + 2.5, R);
  ctx.fillStyle = "#FFFDF8";
  circ(cx, cy, R);
  const gr = 0.18 * R,
    luk = (c, a) => {
      ctx.strokeStyle = c;
      ctx.beginPath();
      ctx.arc(cx, cy, R - gr, -1.571, -1.571 + 6.283 * a);
      ctx.stroke();
    };
  ctx.lineWidth = gr;
  ctx.lineCap = "round";
  luk(tor || "#E4DAF7", 1);
  if (q > 0.01) luk(ring, Math.min(1, q));
  ctx.lineCap = "butt";
  ctx.fillStyle = fill;
  circ(cx, cy, R - 1.85 * gr);
}
// Przeszycie: przerywana linia jak szew na materiale (motyw z okienek Fasolki)
function uiStitch(x, y, w, h, r, c) {
  ctx.save();
  ctx.strokeStyle = c;
  ctx.lineWidth = 1.4;
  ctx.lineCap = "butt";
  ctx.setLineDash([5, 3.5]);
  rr(x, y, w, h, r);
  ctx.stroke();
  ctx.restore();
}
// Ozdoba przy końcu wstążki: obłoczek, a z niego dwa tulipany z listkami; d = -1 lewa strona, 1 prawa
function uiSprig(x, y, d, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(d * s, s);
  ctx.lineCap = "round";
  const leaf = (lx, ly, a, l, c) => {
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(a);
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-4.2, -l * 0.5, 0, -l);
    ctx.quadraticCurveTo(4.2, -l * 0.5, 0, 0);
    ctx.fill();
    ctx.restore();
  };
  const tulip = (bx, by, a, l, c1, c2, c3) => {
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(a);
    ctx.strokeStyle = "#5FA878";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -l);
    ctx.stroke();
    ctx.translate(0, -l);
    // boczne płatki, potem środkowy
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.moveTo(0, 1.5);
    ctx.bezierCurveTo(-7, 1, -6.5, -6, -5, -11);
    ctx.quadraticCurveTo(-1.5, -8.5, 0, -5);
    ctx.quadraticCurveTo(1.5, -8.5, 5, -11);
    ctx.bezierCurveTo(6.5, -6, 7, 1, 0, 1.5);
    ctx.fill();
    ctx.fillStyle = c1;
    ctx.beginPath();
    ctx.moveTo(0, 1.5);
    ctx.bezierCurveTo(-5.5, 0, -4, -7.5, 0, -11.5);
    ctx.bezierCurveTo(4, -7.5, 5.5, 0, 0, 1.5);
    ctx.fill();
    ctx.fillStyle = c3;
    ell(-1.3, -5.5, 0.9, 2.6, 0.15);
    ctx.restore();
  };
  leaf(2, 2, 1.05, 18, "#5FA878");
  tulip(5, 2, 0.72, 13, "#FFB59A", "#F2937F", "#FFD9C8");
  leaf(0, 2, 0.05, 19, "#7CC092");
  tulip(1, 2, 0.26, 19, "#F9A3BC", "#E57C9E", "#FFD3E0");
  // obłoczek zakrywa łodyżki
  ctx.fillStyle = "#BFD9F5";
  circ(-5, 5.5, 5.5);
  circ(2.5, 3.5, 7);
  circ(10.5, 6, 5);
  rr(-10.5, 5, 26, 7, 3.5);
  ctx.fill();
  ctx.fillStyle = "#F4FAFF";
  circ(-5, 4, 5);
  circ(2.5, 2, 6.5);
  circ(10.5, 4.6, 4.5);
  rr(-10, 3.6, 25, 5.6, 2.8);
  ctx.fill();
  ctx.restore();
}
// Wstążka z zagiętymi końcami i przeszyciem: cx – środek, y – góra, w×h – przód; sub – mniejszy napis pod spodem
function uiRibbon(cx, y, w, h, title, sub, o) {
  o = o || {};
  const c = o.head || "#7E5FCB",
    tail = o.deep || "#5F45A6",
    fold = o.fold || "#46317F",
    x = cx - w / 2,
    t = 20, // ile końce wystają na boki
    dy = 7;
  for (const d of [-1, 1]) {
    const e = d < 0 ? x : x + w;
    ctx.fillStyle = tail;
    ctx.beginPath();
    ctx.moveTo(e - d * 14, y + dy);
    ctx.lineTo(e + d * t, y + dy);
    ctx.lineTo(e + d * (t - 9), y + dy + h / 2);
    ctx.lineTo(e + d * t, y + dy + h);
    ctx.lineTo(e - d * 14, y + dy + h);
    ctx.fill();
    ctx.fillStyle = fold;
    ctx.beginPath();
    ctx.moveTo(e, y + h - 3);
    ctx.lineTo(e - d * 14, y + h + dy);
    ctx.lineTo(e - d * 14, y + h - 3);
    ctx.fill();
    uiSprig(e + d * (t - 5), y + h * 0.42, d, o.s || 0.9);
  }
  ctx.fillStyle = c;
  rr(x, y, w, h, 7);
  ctx.fill();
  uiStitch(x + 3.5, y + 3.5, w - 7, h - 7, 4.5, "rgba(255,255,255,.5)");
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = TDF(900, o.fs || 18);
  ctx.fillText(title, cx, y + h / 2 + (sub ? -7 : 1), w - 16);
  if (sub) {
    ctx.fillStyle = "#EFE6FF";
    ctx.font = TDF(700, 11.5);
    ctx.fillText(sub, cx, y + h / 2 + 13, w - 16);
  }
  ctx.textBaseline = "alphabetic";
}
// Okienko: kremowa tabliczka z przeszyciem i wstążką z tytułem u góry; sub – mały napis pod wstążką, close – co robi krzyżyk.
// Wstążka wystaje 9 px (ozdoby ok. 25 px) nad okienko; treść zaczyna się od ok. y + 50. Bez tytułu (zakładki w Danych) – bez wstążki.
function uiWindow(x, y, w, h, title, sub, close, o) {
  uiSlab(x, y, w, h, 22, { th: 5, line: 0 });
  uiStitch(x + 6, y + 6, w - 12, h - 12, 16, "#D2C4EE");
  if (title) {
    ctx.font = TDF(900, 18);
    uiRibbon(x + w / 2, y - 9, Math.max(116, ctx.measureText(title).width + 36), 33, title, "", o);
    if (sub) {
      ctx.fillStyle = TDUI.sub;
      ctx.font = TDF(700, 11);
      ctx.fillText(sub, x + w / 2, y + 44, w - 120);
    }
  }
  ctx.textAlign = "left";
  if (close) tdBtn(x + w - 46, y + 10, 32, 28, "", close, { soft: 1, ico: "close" });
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
  // kolorowy przycisk: u góry jaśniejszy, u dołu ciemniejszy
  if (!o.off && (o.primary || o.violet)) {
    const g = ctx.createLinearGradient(0, y + dy, 0, y + dy + h);
    g.addColorStop(0, "rgba(255,255,255,.2)");
    g.addColorStop(0.55, "rgba(255,255,255,0)");
    g.addColorStop(1, "rgba(50,30,110,.16)");
    ctx.fillStyle = g;
    ctx.fill();
  }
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
  tower() {
    uiPoly([
      [-7, -8],
      [-3.5, -8],
      [-3.5, -5.5],
      [-1.7, -5.5],
      [-1.7, -8],
      [1.7, -8],
      [1.7, -5.5],
      [3.5, -5.5],
      [3.5, -8],
      [7, -8],
      [5, -1.5],
      [5, 4.5],
      [7, 7.5],
      [-7, 7.5],
      [-5, 4.5],
      [-5, -1.5],
    ]);
  },
  play() {
    uiPoly([
      [-5, -7],
      [7, 0],
      [-5, 7],
    ]);
  },
  back() {
    uiPoly([
      [5, -7],
      [-7, 0],
      [5, 7],
    ]);
  },
  close() {
    uiLine(
      [
        [-5, -5],
        [5, 5],
      ],
      3,
    );
    uiLine(
      [
        [5, -5],
        [-5, 5],
      ],
      3,
    );
  },
  menu() {
    for (const y of [-5.5, 0, 5.5])
      uiLine(
        [
          [-6.5, y],
          [6.5, y],
        ],
        2.8,
      );
  },
  again() {
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(0, 0.5, 5.8, -0.5, 4.3);
    ctx.stroke();
    uiPoly([
      [1.5, -8],
      [8, -3.6],
      [1.2, -0.6],
    ]);
  },
  star() {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5,
        r = i % 2 ? 3.4 : 7.6;
      ctx.lineTo(r * Math.cos(a), r * Math.sin(a));
    }
    ctx.closePath();
    ctx.fill();
  },
  book() {
    // otwarta książka
    uiPoly([
      [-8, -5.5],
      [-1, -4],
      [-1, 6.5],
      [-8, 5],
    ]);
    uiPoly([
      [8, -5.5],
      [1, -4],
      [1, 6.5],
      [8, 5],
    ]);
  },
  map() {
    // złożona mapa
    uiPoly([
      [-8, -5],
      [-3.4, -7],
      [-3.4, 5],
      [-8, 7],
    ]);
    uiPoly([
      [-2.4, -7],
      [2.4, -5],
      [2.4, 7],
      [-2.4, 5],
    ]);
    uiPoly([
      [3.4, -5],
      [8, -7],
      [8, 5],
      [3.4, 7],
    ]);
  },
  home() {
    uiPoly([
      [-8.5, 0],
      [0, -8],
      [8.5, 0],
      [5.8, 0],
      [5.8, 7],
      [2, 7],
      [2, 2],
      [-2, 2],
      [-2, 7],
      [-5.8, 7],
      [-5.8, 0],
    ]);
  },
  mus() {
    ell(-4.3, 5, 3.4, 2.6, -0.3);
    ell(4.7, 3.2, 3.4, 2.6, -0.3);
    uiLine(
      [
        [-1.8, 4.6],
        [-1.8, -5.6],
        [7.2, -7.2],
        [7.2, 2.8],
      ],
      2,
    );
  },
  sfx() {
    uiPoly([
      [-8, -3],
      [-4.6, -3],
      [0, -7],
      [0, 7],
      [-4.6, 3],
      [-8, 3],
    ]);
    ctx.lineWidth = 2;
    for (const r of [4, 7.6]) {
      ctx.beginPath();
      ctx.arc(1, 0, r, -0.8, 0.8);
      ctx.stroke();
    }
  },
  amb() {
    // trzy smugi wiatru: głośność wiatru i tła mapy
    ctx.lineWidth = 2.1;
    for (const [x, y, x2, r, d] of [
      [-8, -2, 2, 2.9, -1],
      [-6, 1.4, 5, 2.6, 1],
      [-8, 4.8, -1, 1.9, 1],
    ]) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x2, y);
      ctx.arc(x2, y + d * r, r, (-d * Math.PI) / 2, d * Math.PI * 0.75, d < 0);
      ctx.stroke();
    }
  },
  bulb() {
    // żarówka: podpowiedzi
    circ(0, -2.6, 6);
    rr(-3, 1, 6, 4, 1);
    ctx.fill();
    rr(-3, 6.2, 6, 2.6, 1.3);
    ctx.fill();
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
      uiPoly([
        [2.6, -0.6],
        [9.4, -0.6],
        [6, 4.6],
      ]);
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
    uiLine(
      [
        [-0.5, 2.5],
        [-4, 8],
      ],
      2,
    );
    uiLine(
      [
        [-0.5, 2.5],
        [3, 8],
      ],
      2,
    );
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
    for (const [c, p] of [
      [
        "#8FE0F5",
        [
          [0, -9],
          [-6, -2],
          [0, -1],
        ],
      ],
      [
        "#CFF4FF",
        [
          [0, -9],
          [6, -2],
          [0, -1],
        ],
      ],
      [
        "#3FA6D9",
        [
          [-6, -2],
          [0, -1],
          [0, 9],
        ],
      ],
      [
        "#66C4EC",
        [
          [6, -2],
          [0, -1],
          [0, 9],
        ],
      ],
    ]) {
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
