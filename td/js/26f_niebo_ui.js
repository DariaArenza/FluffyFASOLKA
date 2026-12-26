// 26f_niebo_ui.js — Little Bean Defense: wspólny wygląd interfejsu – tabliczki (uiPlaska, uiSlab), przyciski (tdBtn), tekst z monetą i diamentem (uiTekst),
// ikony (uiIco, tdIco). Okienka z kamienną ramą – 26fb. Wszystkie okienka i paski korzystają z tych funkcji – wygląd zmieniaj tutaj.
// Styl „prosty fiolet” (wybór użytkowniczki, 25.12.2026): przycisk to jeden płaski kolor, jedna ikona i jeden napis; bez obwódek, połysku i cieni pod literami.
// Turkus = najważniejszy, fiolet = pozostałe, złoto = włączone, jasny liliowy = spokojne w okienkach. Białe tabliczki tylko pokazują.
const UI = {
  face: "#FFFFFF", // wierzch tabliczki
  edge: "#A696CC", // bok pod spodem
  line: "#E6DBF8", // cienka ramka w środku
  soft: "#ECE5F8", // spokojne przyciski i wiersze
  drop: "rgba(60,45,120,.32)", // cień na mapie
};
// Płaska tabliczka z cienkim bokiem pod spodem
function uiPlaska(x, y, w, h, r, c, bok, th) {
  ctx.fillStyle = bok;
  rr(x, y + (th || 2.4), w, h, r);
  ctx.fill();
  ctx.fillStyle = c;
  rr(x, y, w, h, r);
  ctx.fill();
}
// Biała tabliczka: liczniki, dymki, plakietki. o.rama – karta w kamiennej ramie (karta wieży)
function uiSlab(x, y, w, h, r, o) {
  if (o && o.rama) uiRama(x - 4, y - 5, w + 8, h + 9, r + 3, 6, 4);
  else uiPlaska(x, y, w, h, r, UI.face, UI.drop);
}
// Okrągły portret z obwódką postępu q (0–1): biały krążek, środek fill; rysunek dodaje ten, kto woła (pasek bossa, 26g)
function uiMedal(cx, cy, R, q, ring, fill) {
  ctx.fillStyle = UI.drop;
  circ(cx, cy + 2.4, R);
  ctx.fillStyle = "#FFFFFF";
  circ(cx, cy, R);
  ctx.strokeStyle = ring;
  ctx.lineWidth = 0.14 * R;
  ctx.beginPath();
  ctx.arc(cx, cy, 0.84 * R, -1.571, -1.571 + 6.283 * Math.min(1, q));
  ctx.stroke();
  ctx.fillStyle = fill;
  circ(cx, cy, 0.7 * R);
}
// Napis, w którym ¤ to rysowana moneta, a ◆ diament (cena zawsze z walutą). Zwraca szerokość; draw = 0 – tylko mierzy.
// Czcionkę ustaw wcześniej, fs – jej wielkość; x – lewy brzeg, y – środek wiersza
function uiTekst(s, x, y, fs, draw) {
  let w = 0;
  for (const q of s.split(/(¤|◆)/)) {
    if (q === "¤" || q === "◆") {
      if (draw) tdIco(q === "¤" ? "coin" : "en", x + w + 0.76 * fs, y, fs / 15.5);
      w += 1.38 * fs;
    } else if (q) {
      if (draw) ((ctx.textAlign = "left"), (ctx.textBaseline = "middle"), ctx.fillText(q, x + w, y + 0.8), (ctx.textBaseline = "alphabetic"));
      w += ctx.measureText(q).width;
    }
  }
  return w;
}
// Kółko z liczbą na przycisku (ile stworów w fali, ile obłoków)
function uiKropka(x, y, s, c) {
  ctx.fillStyle = c || "#FFD768";
  circ(x, y, 9);
  tdDataText(s, x, y + 4, TDF(900, s.length > 2 ? 9.5 : 11.5), c ? "#fff" : "#5E3F06", "center", 16);
}
// Przycisk. o: primary / violet / soft / on / off – kolor (bez niczego fioletowy); ico – ikona przed napisem (nazwa z UI_ICO); fs – rozmiar napisu;
// q – pasek postępu 0–1 (ładowanie, odliczanie); lewo – odstęp treści od lewej zamiast środka; pole – o ile px z każdej strony powiększyć pole dotyku.
// Przycisk wyższy niż 30 px albo szerszy niż 220 rysuje się mniejszy, na środku swojego miejsca; dotyk działa na całym.
let UI_PRESS = { x: -99, y: -99, t: -9 }; // ostatnie dotknięcie: przycisk na chwilę się wciska
const UI_KOL = {
  off: ["#E4DFEA", "#C9C1D4", "#8F86A3"],
  primary: ["#1F93A8", "#14707F", "#FFFFFF"],
  on: ["#FFD768", "#C9962F", "#5E3F06"],
  violet: ["#6A51B8", "#4C3891", "#FFFFFF"],
  soft: ["#ECE5F8", "#CFC3E8", "#4A3490"],
};
function tdBtn(x, y, w, h, label, fn, o) {
  o = o || {};
  const [bg, bok, col] = UI_KOL[o.off ? "off" : o.primary ? "primary" : o.on ? "on" : o.violet || !o.soft ? "violet" : "soft"],
    p = o.pole || 0,
    held = fn && !o.off && T - UI_PRESS.t < 0.13 && UI_PRESS.x >= x - p && UI_PRESS.x <= x + w + p && UI_PRESS.y >= y - p && UI_PRESS.y <= y + h + p,
    vw = Math.min(w, 220),
    vh = Math.min(h, 30),
    vx = x + (w - vw) / 2,
    vy = y + (h - vh) / 2 + (held ? 1.6 : 0),
    r = Math.min(vh / 2, 10);
  if (TD.L && TD.L.sky && TD.L.sky.jasnaKraw) {
    // Wełniana Dolina: fioletowy przycisk ginął na fioletowej ziemi – cienka jasna krawędź tylko na tej mapie
    ctx.fillStyle = "#F3ECFF";
    rr(vx - 1.2, vy - 1.2, vw + 2.4, vh + 4.8 - (held ? 1.6 : 0), r + 1.2);
    ctx.fill();
  }
  uiPlaska(vx, vy, vw, vh, r, bg, bok, held ? 0.8 : 2.4);
  if (o.q > 0) {
    // postęp: ciemniejsza część od lewej
    ctx.save();
    rr(vx, vy, vw, vh, r);
    ctx.clip();
    ctx.fillStyle = o.primary ? "rgba(0,60,75,.32)" : "rgba(106,81,184,.28)";
    ctx.fillRect(vx, vy, vw * Math.min(1, o.q), vh);
    ctx.restore();
  }
  const cy = vy + vh / 2,
    gap = o.ico && label ? 5 : 0;
  let fs = Math.min(o.fs || 13, 14) + 0.5;
  const is = o.ico ? (label ? fs / 14 : 0.82) : 0,
    iw = 16 * is,
    max = vw - 10 - iw - gap;
  ctx.font = TDF(800, fs);
  let tw = label ? uiTekst(label, 0, 0, fs) : 0;
  while (tw > max && fs > 8) ((fs -= 0.5), (ctx.font = TDF(800, fs)), (tw = uiTekst(label, 0, 0, fs)));
  const x0 = o.lewo ? vx + o.lewo : vx + (vw - tw - iw - gap) / 2;
  if (o.ico) uiIco(o.ico, x0 + iw / 2, cy, is, col);
  ctx.font = TDF(800, fs);
  ctx.fillStyle = col;
  if (label) uiTekst(label, x0 + iw + gap, cy, fs, 1);
  if (!o.off && fn) TDui.push({ x: x - p, y: y - p, w: w + 2 * p, h: h + 2 * p, fn });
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
    // ptaszek: głośność tła mapy
    ctx.beginPath();
    ctx.moveTo(-8, -3.5);
    ctx.quadraticCurveTo(-3, 0, 0.5, -3.2);
    ctx.arc(3.4, -3.4, 3.2, Math.PI, -0.25);
    ctx.lineTo(9, -2.4);
    ctx.lineTo(6.4, -1.4);
    ctx.quadraticCurveTo(5.6, 5.2, -0.6, 5.2);
    ctx.quadraticCurveTo(-6, 4.6, -8, -3.5);
    ctx.fill();
    ctx.lineWidth = 1.4;
    uiLine(
      [
        [0, 5],
        [0, 8],
      ],
      1.4,
    );
    uiLine(
      [
        [2.6, 4.6],
        [2.6, 8],
      ],
      1.4,
    );
  },
  ust() {
    // trzy suwaki: ustawienia
    for (const [y, x] of [
      [-5, 3],
      [0.5, -3.5],
      [6, 2],
    ]) {
      uiLine(
        [
          [-7.5, y],
          [7.5, y],
        ],
        1.8,
      );
      circ(x, y, 2.6);
    }
  },
  wia() {
    // trzy smugi wiatru: głośność szumu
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
if (document.fonts) document.fonts.load('800 19px "Baloo 2"', "Aaąćęłńóśźż").catch(() => {});
