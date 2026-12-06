// Podniebne Królestwo – ozdoby (krok 3C). Same rysunki; rozstawienie w scenach – pole sky.deco mapy (kolejne kroki).
// Każda funkcja: x, y – punkt na ziemi (środek podstawy), s – skala (1 = rozmiar zwykły), v – drobna wariacja (liczba).
// Styl: płasko, bez konturów, jasna strona z lewej, ciemniejsza z prawej i od dołu.
const SKY4 = {
  shade: "rgba(80,120,50,.22)", // cień na trawie
  bush: "#7DB255",
  bushL: "#96C866",
  bushD: "#649A45",
  pink: "#F3B2DC", // sakura
  pinkL: "#FAD0EC",
  pinkD: "#E393C8",
  trunk: "#7C6672",
  trunkD: "#67525E",
  lup: "#A98DE3", // łubiny
  lupL: "#C8B4F2",
  lupD: "#8D70D0",
  leaf: "#86B85A",
  leafD: "#6E9F48",
  daisy: "#FFFFFF",
  daisyD: "#E6E6F2",
  daisyC: "#F7CB4D",
  yel: "#F7D45C", // wiatraczki, flagi
  yelD: "#E6B53A",
  yelL: "#FBE79A",
  pole: "#EFE6D6",
  poleD: "#CFC1A8",
  dome: "#E9E3F8", // altana
  domeD: "#CBC0EE",
  domeL: "#F8F5FF",
  basket: "#C99A62",
  basketD: "#A77B4A",
};

// ---------- drobne pomocnicze ----------
function skyDecShadow(x, y, w) {
  ctx.fillStyle = SKY4.shade;
  ell(x, y + 1, w, w * 0.22);
}

// ---------- krzak: kępa okrągłych liści (tło scen) ----------
function skyDecBush(x, y, s, v) {
  s = s || 1;
  const r = rng(31 + (v || 0) * 7),
    k = [
      [-9, -7, 8],
      [9, -7, 8],
      [0, -12, 10],
      [-15, -4, 5.5],
      [15, -4, 5.5],
    ];
  skyDecShadow(x, y, 20 * s);
  ctx.fillStyle = SKY4.bushD;
  for (const [dx, dy, rr0] of k) circ(x + dx * s, y + dy * s + 1.5 * s, (rr0 + r() * 1.5) * s);
  ctx.fillStyle = SKY4.bush;
  for (const [dx, dy, rr0] of k) circ(x + dx * s - 1.2 * s, y + dy * s, (rr0 - 0.6) * s);
  ctx.fillStyle = SKY4.bushL;
  for (const [dx, dy, rr0] of k) if (rr0 > 6) ell(x + (dx - rr0 * 0.35) * s, y + (dy - rr0 * 0.4) * s, rr0 * 0.42 * s, rr0 * 0.28 * s, -0.4);
}

// ---------- sakura: pień z rozwidleniem i płaskie różowe obłoki koron ----------
function skyDecSakura(x, y, s, v) {
  s = s || 1;
  const fl = v & 1 ? -1 : 1; // lustrzane odbicie dla wariacji
  skyDecShadow(x, y, 24 * s);
  // pień i gałęzie
  ctx.lineCap = "round";
  ctx.strokeStyle = SKY4.trunk;
  ctx.lineWidth = 5 * s;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + 2 * s * fl, y - 18 * s, x - 2 * s * fl, y - 30 * s);
  ctx.stroke();
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.moveTo(x + 1 * s * fl, y - 16 * s);
  ctx.quadraticCurveTo(x + 10 * s * fl, y - 22 * s, x + 16 * s * fl, y - 32 * s);
  ctx.moveTo(x - 1 * s * fl, y - 24 * s);
  ctx.lineTo(x - 13 * s * fl, y - 34 * s);
  ctx.stroke();
  ctx.strokeStyle = SKY4.trunkD;
  ctx.lineWidth = 1.6 * s;
  ctx.beginPath();
  ctx.moveTo(x + 1.6 * s, y - 1);
  ctx.quadraticCurveTo(x + 3 * s * fl, y - 16 * s, x + 0.5 * s * fl, y - 26 * s);
  ctx.stroke();
  // korona – puszyste kule kwiatów (ciemny spód, jasny wierzch, blask z lewej)
  const cl = [
    [-17, -36, 9],
    [-6, -44, 12],
    [9, -45, 11],
    [19, -37, 9],
    [3, -35, 10],
    [-9, -33, 8],
  ];
  ctx.fillStyle = SKY4.pinkD;
  for (const [dx, dy, r0] of cl) circ(x + dx * s * fl, y + (dy + 2.5) * s, r0 * s);
  ctx.fillStyle = SKY4.pink;
  for (const [dx, dy, r0] of cl) circ(x + (dx * fl - 0.8) * s, y + dy * s, (r0 - 0.5) * s);
  ctx.fillStyle = SKY4.pinkL;
  for (const [dx, dy, r0] of cl) if (dy < -40) ell(x + (dx * fl - r0 * 0.3) * s, y + (dy - r0 * 0.35) * s, r0 * 0.5 * s, r0 * 0.32 * s, -0.3);
  // drobne płatki obok korony
  ctx.fillStyle = SKY4.pinkL;
  for (const [dx, dy] of [[-24, -28], [25, -30], [-20, -50]]) ell(x + dx * s * fl, y + dy * s, 1.8 * s, 1.2 * s, 0.5);
}

// ---------- łubiny: 3 fioletowe kłosy z liśćmi u dołu ----------
function skyDecLupin(x, y, s, v) {
  s = s || 1;
  const r = rng(53 + (v || 0) * 11);
  skyDecShadow(x, y, 11 * s);
  const st = [
    [-6, 24],
    [0, 31],
    [6, 21],
  ];
  for (const [dx, h0] of st) {
    const h = (h0 + r() * 4) * s,
      bx = x + dx * s;
    ctx.fillStyle = SKY4.leafD;
    ctx.fillRect(bx - 0.8 * s, y - h * 0.55, 1.6 * s, h * 0.55);
    // kłos – drobne kwiatki od dołu (ciemniej) do góry (jaśniej)
    for (let i = 0; i < 6; i++) {
      const yy = y - h * 0.45 - i * h * 0.095,
        w = (3.6 - i * 0.42) * s;
      ctx.fillStyle = i < 2 ? SKY4.lupD : i < 4 ? SKY4.lup : SKY4.lupL;
      ell(bx, yy, w, 2.6 * s);
    }
  }
  // liście – palczaste
  ctx.fillStyle = SKY4.leaf;
  for (const [dx, a] of [
    [-6, -0.9],
    [-2, -0.35],
    [3, 0.35],
    [7, 0.9],
  ])
    ell(x + dx * s, y - 3 * s, 5.5 * s, 2 * s, a);
}

// ---------- stokrotki: zielona kępka z białymi kwiatkami ----------
function skyDecDaisies(x, y, s, v) {
  s = s || 1;
  const r = rng(71 + (v || 0) * 13);
  ctx.fillStyle = SKY4.leafD;
  ell(x, y - 2 * s, 13 * s, 4.5 * s);
  ctx.fillStyle = SKY4.leaf;
  ell(x - 1 * s, y - 3 * s, 11 * s, 3.6 * s);
  for (const [dx, dy] of [
    [-8, -5],
    [-1, -8],
    [7, -5],
    [2, -3],
  ]) {
    const cx = x + (dx + r() * 2 - 1) * s,
      cy = y + dy * s;
    ctx.fillStyle = SKY4.daisyD;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.3;
      ell(cx + Math.cos(a) * 2.4 * s, cy + Math.sin(a) * 2 * s + 0.6 * s, 1.9 * s, 1.4 * s, a);
    }
    ctx.fillStyle = SKY4.daisy;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.3;
      ell(cx + Math.cos(a) * 2.4 * s, cy + Math.sin(a) * 2 * s, 1.9 * s, 1.4 * s, a);
    }
    ctx.fillStyle = SKY4.daisyC;
    circ(cx, cy, 1.3 * s);
  }
}

// ---------- wiatraczek: kremowy patyk i 4 żółte łopatki (a – kąt obrotu) ----------
function skyDecPinwheel(x, y, s, a) {
  s = s || 1;
  a = a || 0;
  const h = 34 * s,
    cy = y - h;
  skyDecShadow(x, y, 6 * s);
  ctx.fillStyle = SKY4.poleD;
  ctx.fillRect(x - 1.3 * s, cy, 2.6 * s, h);
  ctx.fillStyle = SKY4.pole;
  ctx.fillRect(x - 1.3 * s, cy, 1.4 * s, h);
  for (let i = 0; i < 4; i++) {
    const an = a + (i * Math.PI) / 2;
    ctx.save();
    ctx.translate(x, cy);
    ctx.rotate(an);
    // łopatka: trójkąt z zawiniętą połówką
    ctx.fillStyle = SKY4.yel;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(13 * s, -1 * s);
    ctx.quadraticCurveTo(12 * s, -8 * s, 4 * s, -10 * s);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = SKY4.yelD;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(13 * s, -1 * s);
    ctx.lineTo(7 * s, 3 * s);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = SKY4.pole;
  circ(x, cy, 2.6 * s);
  ctx.fillStyle = SKY4.poleD;
  circ(x + 0.6 * s, cy + 0.6 * s, 1.2 * s);
}

// ---------- żółta chorągiewka na tyczce (w – falowanie 0…1) ----------
function skyDecFlag(x, y, s, w) {
  s = s || 1;
  w = w || 0;
  const h = 30 * s,
    top = y - h;
  skyDecShadow(x, y, 5 * s);
  ctx.fillStyle = SKY4.poleD;
  ctx.fillRect(x - 1 * s, top, 2 * s, h);
  ctx.fillStyle = SKY4.yelD;
  circ(x, top, 1.8 * s);
  // proporzec z wcięciem, falujący
  const f = Math.sin(w * Math.PI * 2) * 1.5 * s;
  ctx.fillStyle = SKY4.yel;
  ctx.beginPath();
  ctx.moveTo(x + 1 * s, top + 1.5 * s);
  ctx.quadraticCurveTo(x + 9 * s, top + 1 * s + f, x + 17 * s, top + 1.5 * s);
  ctx.lineTo(x + 12 * s, top + 6 * s + f * 0.5);
  ctx.lineTo(x + 17 * s, top + 10.5 * s);
  ctx.quadraticCurveTo(x + 9 * s, top + 10 * s - f, x + 1 * s, top + 10.5 * s);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = SKY4.yelL;
  ctx.fillRect(x + 1 * s, top + 1.5 * s, 7 * s, 2 * s);
}

// ---------- ruiny: kremowe łuki z kolumną; kind 0 – dwa łuki (prawy ułamany), 1 – jeden ułamany łuk ----------
function skyDecRuin(x, y, s, kind) {
  s = s || 1;
  const A = SKY3,
    col = (cx, top, w) => {
      ctx.fillStyle = A.archD;
      ctx.fillRect(cx - w / 2, top, w, y - top);
      ctx.fillStyle = A.arch;
      ctx.fillRect(cx - w / 2, top, w - 2.5 * s, y - top);
      ctx.fillStyle = A.archL;
      ctx.fillRect(cx - w / 2 + 1.2 * s, top + 2 * s, 1.8 * s, y - top - 4 * s);
      // podstawa i głowica
      ctx.fillStyle = A.archDD;
      rr(cx - w / 2 - 2 * s, y - 4 * s, w + 4 * s, 5 * s, 1.5 * s);
      ctx.fill();
      ctx.fillStyle = A.archD;
      rr(cx - w / 2 - 2 * s, top - 2 * s, w + 4 * s, 4 * s, 1.5 * s);
      ctx.fill();
    },
    // łuk między dwiema kolumnami (od xl do xr), sklepienie na wysokości top; cut – ile ułamane z prawej (0…1)
    vault = (xl, xr, top, cut) => {
      const cx = (xl + xr) / 2,
        r = (xr - xl) / 2,
        t = 9 * s,
        a1 = cut ? Math.PI * (2 - cut) : Math.PI * 2;
      ctx.fillStyle = A.archD;
      ctx.beginPath();
      ctx.arc(cx, top + 1.5 * s, r + t, Math.PI, a1);
      ctx.arc(cx, top + 1.5 * s, r, a1, Math.PI, true);
      ctx.fill();
      ctx.fillStyle = A.arch;
      ctx.beginPath();
      ctx.arc(cx, top, r + t, Math.PI, a1);
      ctx.arc(cx, top, r, a1, Math.PI, true);
      ctx.fill();
      ctx.strokeStyle = A.archL;
      ctx.lineWidth = 1.6 * s;
      ctx.beginPath();
      ctx.arc(cx, top, r + t - 1.6 * s, Math.PI + 0.15, Math.PI * 1.45);
      ctx.stroke();
    };
  skyDecShadow(x, y, (kind ? 18 : 30) * s);
  if (kind === 1) {
    const xl = x - 12 * s,
      xr = x + 12 * s,
      top = y - 34 * s;
    col(xl, top, 10 * s);
    vault(xl + 4 * s, xr - 4 * s, top, 0.55);
    col(xr, top + 12 * s, 10 * s); // krótsza, ułamana kolumna
    ctx.fillStyle = A.archD;
    ctx.beginPath();
    ctx.moveTo(xr - 4 * s, top + 10 * s);
    ctx.lineTo(xr - 1 * s, top + 7 * s);
    ctx.lineTo(xr + 4 * s, top + 10 * s);
    ctx.fill();
    // odłamek na ziemi
    ctx.fillStyle = A.archD;
    rr(x + 18 * s, y - 4 * s, 7 * s, 4 * s, 1.2 * s);
    ctx.fill();
    ctx.fillStyle = A.arch;
    rr(x + 18 * s, y - 4.5 * s, 6 * s, 3 * s, 1.2 * s);
    ctx.fill();
    return;
  }
  const c = [x - 26 * s, x, x + 26 * s],
    top = y - 36 * s;
  // belka nad lewym łukiem
  ctx.fillStyle = A.archD;
  rr(c[0] - 6 * s, top - 16 * s, 34 * s, 7 * s, 1.5 * s);
  ctx.fill();
  ctx.fillStyle = A.arch;
  rr(c[0] - 6 * s, top - 16.5 * s, 33 * s, 5 * s, 1.5 * s);
  ctx.fill();
  vault(c[0] + 4 * s, c[1] - 4 * s, top, 0);
  vault(c[1] + 4 * s, c[2] - 4 * s, top, 0.6);
  col(c[0], top, 10 * s);
  col(c[1], top, 10 * s);
  col(c[2], top + 14 * s, 10 * s);
  ctx.fillStyle = A.arch;
  ctx.beginPath();
  ctx.moveTo(c[2] - 4 * s, top + 12 * s);
  ctx.lineTo(c[2] + 1 * s, top + 9 * s);
  ctx.lineTo(c[2] + 4 * s, top + 12 * s);
  ctx.fill();
}

// ---------- altana z kopułą: podest, 4 kolumny, lawendowa kopuła w pasy, iglica z żółtą flagą ----------
function skyDecGazebo(x, y, s, w) {
  s = s || 1;
  const A = SKY3,
    W = 26 * s,
    top = y - 30 * s;
  skyDecShadow(x, y, 30 * s);
  // podest
  ctx.fillStyle = A.archDD;
  rr(x - W - 4 * s, y - 6 * s, 2 * W + 8 * s, 8 * s, 2 * s);
  ctx.fill();
  ctx.fillStyle = A.arch;
  rr(x - W - 4 * s, y - 7 * s, 2 * W + 8 * s, 4 * s, 2 * s);
  ctx.fill();
  // cień wnętrza
  ctx.fillStyle = "rgba(160,150,200,.35)";
  ctx.fillRect(x - W + 4 * s, top + 4 * s, 2 * W - 8 * s, y - top - 11 * s);
  // kolumny
  for (const dx of [-W + 2 * s, -W / 3, W / 3, W - 2 * s]) {
    const cx = x + dx;
    ctx.fillStyle = A.archD;
    ctx.fillRect(cx - 3 * s, top, 6 * s, y - 7 * s - top);
    ctx.fillStyle = A.archL;
    ctx.fillRect(cx - 3 * s, top, 3.5 * s, y - 7 * s - top);
  }
  // gzyms
  ctx.fillStyle = A.archD;
  rr(x - W - 4 * s, top - 3 * s, 2 * W + 8 * s, 6 * s, 2 * s);
  ctx.fill();
  ctx.fillStyle = A.arch;
  rr(x - W - 4 * s, top - 4 * s, 2 * W + 8 * s, 4 * s, 2 * s);
  ctx.fill();
  // kopuła
  const R = W + 1 * s,
    dy = top - 4 * s;
  ctx.fillStyle = SKY4.domeD;
  ctx.beginPath();
  ctx.ellipse(x, dy, R, R * 0.8, 0, Math.PI, 0);
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, dy, R, R * 0.8, 0, Math.PI, 0);
  ctx.clip();
  ctx.fillStyle = SKY4.dome;
  ctx.beginPath();
  ctx.ellipse(x - 2 * s, dy, R - 2 * s, R * 0.8 - 1 * s, 0, Math.PI, 0);
  ctx.fill();
  // pasy kopuły
  ctx.fillStyle = SKY4.domeD;
  for (const k of [-0.62, 0, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(x + k * R * 0.85, dy, 2.6 * s, R * 0.8, 0, Math.PI, 0);
    ctx.fill();
  }
  ctx.fillStyle = SKY4.domeL;
  ell(x - R * 0.5, dy - R * 0.45, R * 0.18, R * 0.1, -0.6);
  ctx.restore();
  // iglica i flaga
  const ty = dy - R * 0.8;
  ctx.fillStyle = A.archD;
  ctx.fillRect(x - 1 * s, ty - 12 * s, 2 * s, 12 * s);
  ctx.fillStyle = SKY4.yelD;
  circ(x, ty - 1 * s, 3 * s);
  skyDecFlag(x, ty - 2 * s, 0.55 * s, w);
}

// ---------- kępa małych kryształów ----------
function skyDecCrystals(x, y, s) {
  s = s || 1;
  skyDecShadow(x, y, 12 * s);
  skyCrystal(x - 7 * s, y, 4 * s, 13 * s, 1);
  skyCrystal(x + 7 * s, y, 4 * s, 11 * s, 1);
  skyCrystal(x, y + 1 * s, 5.5 * s, 21 * s, 1);
}

// ---------- balon w paski lawenda/krem z koszem ----------
function skyDecBalloon(x, y, s) {
  s = s || 1;
  const R = 22 * s,
    cy = y - R; // y – dolny brzeg czaszy
  // liny
  ctx.strokeStyle = SKY4.basketD;
  ctx.lineWidth = 1 * s;
  ctx.beginPath();
  ctx.moveTo(x - 9 * s, y - 2 * s);
  ctx.lineTo(x - 5.5 * s, y + 12 * s);
  ctx.moveTo(x + 9 * s, y - 2 * s);
  ctx.lineTo(x + 5.5 * s, y + 12 * s);
  ctx.stroke();
  // kosz
  ctx.fillStyle = SKY4.basketD;
  rr(x - 7 * s, y + 11 * s, 14 * s, 9 * s, 2 * s);
  ctx.fill();
  ctx.fillStyle = SKY4.basket;
  rr(x - 7 * s, y + 11 * s, 11 * s, 9 * s, 2 * s);
  ctx.fill();
  ctx.fillStyle = SKY4.basketD;
  ctx.fillRect(x - 7 * s, y + 14.5 * s, 14 * s, 1.2 * s);
  // czasza – kształt kropli z pasami
  const env = () => {
    ctx.beginPath();
    ctx.moveTo(x - 9 * s, y);
    ctx.bezierCurveTo(x - R * 1.15, cy + R * 0.3, x - R, cy - R, x, cy - R);
    ctx.bezierCurveTo(x + R, cy - R, x + R * 1.15, cy + R * 0.3, x + 9 * s, y);
    ctx.closePath();
  };
  ctx.fillStyle = SKY4.domeD;
  env();
  ctx.fill();
  ctx.save();
  env();
  ctx.clip();
  ctx.fillStyle = SKY4.lup;
  for (const k of [-0.62, 0.05, 0.72]) {
    ctx.beginPath();
    ctx.ellipse(x + k * R * 0.9, cy, R * 0.2, R * 1.4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = SKY4.dome;
  for (const k of [-0.28, 0.4]) {
    ctx.beginPath();
    ctx.ellipse(x + k * R * 0.9, cy, R * 0.15, R * 1.4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // cień z prawej
  ctx.fillStyle = "rgba(90,70,150,.18)";
  ell(x + R * 0.75, cy, R * 0.45, R * 1.3);
  ctx.fillStyle = "rgba(255,255,255,.45)";
  ell(x - R * 0.5, cy - R * 0.45, R * 0.16, R * 0.28, 0.4);
  ctx.restore();
  // obręcz
  ctx.fillStyle = SKY4.basket;
  rr(x - 9.5 * s, y - 2 * s, 19 * s, 3 * s, 1.5 * s);
  ctx.fill();
}

// ---------- ozdoby i kształty z edytora (td/edytor.html) – pole sky.deco mapy ----------
// Każdy element: t – rodzaj, x, y – punkt na mapie, s – skala, r – obrót (stopnie), m – lustro, L – warstwa (0 za drogą, 1 przed drogą).
// Ozdoby: t = bush, sakura, lupin, daisies, pinwheel, flag, ruin0, ruin1, gazebo, crystals, balloon; v – wariant.
// Kształty: ell (rx, ry), rect (w, h, rad), poly (p – punkty względem x, y), line (p, w – grubość); c – kolor, a – krycie.
const SKY_DECO = {
  bush: (v) => skyDecBush(0, 0, 1, v),
  sakura: (v) => skyDecSakura(0, 0, 1, v),
  lupin: (v) => skyDecLupin(0, 0, 1, v),
  daisies: (v) => skyDecDaisies(0, 0, 1, v),
  pinwheel: (v) => skyDecPinwheel(0, 0, 1, (v || 0) * 0.4),
  flag: (v) => skyDecFlag(0, 0, 1, (v || 0) * 0.25),
  ruin0: () => skyDecRuin(0, 0, 1, 0),
  ruin1: () => skyDecRuin(0, 0, 1, 1),
  gazebo: (v) => skyDecGazebo(0, 0, 1, (v || 0) * 0.25),
  crystals: () => skyDecCrystals(0, 0, 1),
  balloon: () => skyDecBalloon(0, 0, 1),
};
// ścieżka kształtu w układzie lokalnym (bez wypełniania)
function skyShapePath(it) {
  ctx.beginPath();
  if (it.t === "ell") ctx.ellipse(0, 0, Math.max(0.5, it.rx), Math.max(0.5, it.ry), 0, 0, Math.PI * 2);
  else if (it.t === "rect") {
    const w = it.w,
      h = it.h,
      o = Math.max(0, Math.min(it.rad || 0, w / 2, h / 2));
    ctx.moveTo(-w / 2 + o, -h / 2);
    ctx.arcTo(w / 2, -h / 2, w / 2, h / 2, o);
    ctx.arcTo(w / 2, h / 2, -w / 2, h / 2, o);
    ctx.arcTo(-w / 2, h / 2, -w / 2, -h / 2, o);
    ctx.arcTo(-w / 2, -h / 2, w / 2, -h / 2, o);
    ctx.closePath();
  } else if (it.p && it.p.length) {
    ctx.moveTo(it.p[0][0], it.p[0][1]);
    for (let i = 1; i < it.p.length; i++) ctx.lineTo(it.p[i][0], it.p[i][1]);
    if (it.t === "poly") ctx.closePath();
  }
}
function skyDecoItem(it) {
  ctx.save();
  ctx.translate(it.x, it.y);
  if (it.r) ctx.rotate((it.r * Math.PI) / 180);
  const s = it.s || 1;
  ctx.scale(it.m ? -s : s, s);
  const f = SKY_DECO[it.t];
  if (f) f(it.v || 0);
  else {
    ctx.globalAlpha *= it.a == null ? 1 : it.a;
    skyShapePath(it);
    if (it.t === "line") {
      ctx.strokeStyle = it.c;
      ctx.lineWidth = it.w || 3;
      ctx.lineCap = ctx.lineJoin = "round";
      ctx.stroke();
    } else {
      ctx.fillStyle = it.c;
      ctx.fill();
    }
  }
  ctx.restore();
}
function skyDecoLayer(L) {
  const d = TD.L.sky && TD.L.sky.deco;
  if (d) for (const it of d) if ((it.L || 0) === L) skyDecoItem(it);
}
