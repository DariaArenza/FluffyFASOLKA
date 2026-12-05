// 61_kosmos_tlo.js — Kosmiczna orbita (BI=5): tło w stylu referencji – niebo sektora, obrazek img/tlo_kosmos.webp (KMBG_A, zapętlony
// w poziomie), gwiazdy, wielka pastelowa planeta lub czarna dziura (kmVista), dwie warstwy ozdób (kmDeco: latające wysepki z kryształami,
// asteroidy z kraterami, stacje z kopułą i kiełkiem, UFO, satelity, rakiety, galaktyki, pierścienie stacji), kosmiczny wieloryb,
// chmury na dole ekranu (kmClouds – dotknięcie = utrata serca), efekty wydarzeń (kmEvFx)
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Styl: płasko, pastelowo – poświaty to półprzezroczyste koła, bez filtrów rozmycia.
const KMBG_A = 0.3,
  KMBG_F = 0.06;
const KMBG = new Image();
let KMBG_OK = 0;
5 === BI && ((KMBG.onload = () => (KMBG_OK = 1)), (KMBG.src = "img/tlo_kosmos.webp"));

function kmBack(p) {
  const cam = KM.cam,
    g = ctx.createLinearGradient(0, 0, 0, VH);
  (g.addColorStop(0, p.top), g.addColorStop(1, p.bot), (ctx.fillStyle = g), ctx.fillRect(0, 0, VW, VH));
  // obrazek z referencji – zapętlony w poziomie
  if (KMBG_OK && KMBG.width) {
    const h = VH,
      w = (KMBG.width / KMBG.height) * h,
      x0 = -((cam * KMBG_F) % w);
    ctx.globalAlpha = KMBG_A;
    for (let x = x0; x < VW; x += w) ctx.drawImage(KMBG, x, 0, w + 1, h);
    ctx.globalAlpha = 1;
  }
  kmStars(cam, 0.04, 0, 22, 0.8);
  kmVista(p);
  kmDeco(cam, 0.14, 0.42, 0.5, 11);
  kmWhale();
  kmStars(cam, 0.2, 2, 6, 1.6);
  kmDeco(cam, 0.3, 0.68, 0.82, 29);
}
// gwiazdy w kafelkach 360 px – każdy kafelek ma własne ziarno, więc niebo jest stałe
function kmStars(cam, f, L, n, sz) {
  const off = cam * f,
    t0 = Math.floor(off / 360);
  for (let tI = t0; tI <= t0 + Math.ceil(VW / 360) + 1; tI++) {
    const r = rng(9173 * tI + 311 * L + 7);
    for (let i = 0; i < n; i++) {
      const x = tI * 360 + 360 * r() - off,
        y = VH * r(),
        s = sz * (0.6 + 0.8 * r()),
        tw = CALM ? 1 : 0.6 + 0.4 * Math.sin(T * (1 + 2 * r()) + 9 * r());
      if (x < -6 || x > VW + 6) continue;
      ((ctx.globalAlpha = (0.45 + 0.5 * r()) * tw), (ctx.fillStyle = r() < 0.2 ? "#FFE8B0" : r() < 0.3 ? "#B8D8FF" : "#FFFFFF"));
      s > 1.6 && L === 2 && r() < 0.5
        ? (ctx.beginPath(), ctx.moveTo(x, y - 2.6 * s), ctx.lineTo(x + 0.7 * s, y), ctx.lineTo(x, y + 2.6 * s), ctx.lineTo(x - 0.7 * s, y), ctx.closePath(), ctx.fill(), ctx.fillRect(x - 2.2 * s, y - 0.35 * s, 4.4 * s, 0.7 * s))
        : ctx.fillRect(x - s / 2, y - s / 2, s, s);
    }
  }
  ctx.globalAlpha = 1;
}
// planeta pastelowo: ukośny gradient, delikatne pasy, blask i ewentualny lawendowy pierścień
function kmPlanetShape(x, y, R, c, ring, seed, ringC) {
  const r = rng(seed),
    rc = ringC || "#C9B8F4",
    rw = Math.max(2.5, R * 0.16);
  ring && ((ctx.strokeStyle = rc), (ctx.lineWidth = rw), ctx.beginPath(), ctx.ellipse(x, y, R * 1.7, R * 0.46, -0.3, Math.PI, 2 * Math.PI), ctx.stroke());
  ((ctx.fillStyle = c[0]), (ctx.globalAlpha *= 0.3), circ(x, y, R * 1.12), (ctx.globalAlpha /= 0.3));
  const g = ctx.createLinearGradient(x - R, y - R, x + R, y + R);
  (g.addColorStop(0, c[0]), g.addColorStop(1, c[1]));
  (ctx.save(), (ctx.fillStyle = g), circ(x, y, R), ctx.clip());
  ctx.fillStyle = c[2] || "#FFFFFF";
  const a0 = ctx.globalAlpha;
  ctx.globalAlpha = a0 * 0.28;
  for (let i = 0; i < 4; i++) {
    const yy = y - R + 2 * R * r();
    ell(x, yy, R * 1.2, R * (0.04 + 0.06 * r()), -0.3);
  }
  ((ctx.globalAlpha = a0), (ctx.fillStyle = "rgba(255,255,255,.3)"), ell(x - R * 0.4, y - R * 0.45, R * 0.3, R * 0.17, -0.6));
  ctx.restore();
  ring && ((ctx.strokeStyle = rc), (ctx.lineWidth = rw), ctx.beginPath(), ctx.ellipse(x, y, R * 1.7, R * 0.46, -0.3, 0, Math.PI), ctx.stroke(), (ctx.strokeStyle = "rgba(255,255,255,.45)"), (ctx.lineWidth = 1.2), ctx.beginPath(), ctx.ellipse(x, y, R * 1.7, R * 0.46, -0.3, 0.3, 2.4), ctx.stroke());
}
// kamień: wielokąt o nieregularnym brzegu
function kmRockPath(x, y, s, seed) {
  const r = rng(seed),
    n = 8;
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283,
      d = s * (0.78 + 0.3 * r());
    i ? ctx.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d) : ctx.moveTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
  }
  ctx.closePath();
}

// ---------- wielki widok sektora: pastelowa planeta z pierścieniem albo (ostatni sektor) czarna dziura ----------
const KM_VIS = [
  [["#FFB8DC", "#B98AE6", "#FFE0F0"], 52, 1],
  [["#FFD8A8", "#E89AC0", "#FFF0D8"], 46, 0],
  [["#F7A8D8", "#8E7AE6", "#FFE0F4"], 56, 1],
  [["#FFE6B8", "#C8A0E8", "#FFF6E0"], 74, 1],
  [["#B8E0FF", "#9A8AEA", "#E8F6FF"], 48, 1],
];
function kmVista(p) {
  const k = p.k;
  k < 1 && kmVistaOne(p.i, 1 - k);
  k > 0 && kmVistaOne((p.i + 1) % KM_SECT.length, k);
}
function kmVistaOne(i, a) {
  const x = VW * 0.72 - ((KM.cam * 0.02) % (VW + 300)) * 0.15,
    y = VH * 0.3;
  ctx.save();
  ctx.globalAlpha = a;
  if (0 === i) kmCheeseMoon(x, y + 6, 58);
  else if (i < 5) {
    const [c, R, ring] = KM_VIS[i];
    kmPlanetShape(x, y, R, c, ring, 41 + i);
  } else {
    // czarna dziura w pastelowym dysku
    const rot = CALM ? 0 : 0.3 * T,
      disk = (s0, e0) => {
        for (const [rx, ry, c, w] of [[110, 24, "#C88AE6", 9], [92, 19, "#FFA8C8", 5], [128, 30, "#8E7AE6", 4]]) ((ctx.strokeStyle = c), (ctx.lineWidth = w), ctx.beginPath(), ctx.ellipse(x + 40, y, rx, ry, -0.2, s0, e0), ctx.stroke());
      };
    disk(Math.PI, 2 * Math.PI);
    ((ctx.fillStyle = "rgba(255,200,230,.25)"), circ(x + 40, y, 60), (ctx.fillStyle = "#FFD0E8"), circ(x + 40, y, 48), (ctx.fillStyle = "#140C30"), circ(x + 40, y, 44));
    ((ctx.strokeStyle = "rgba(255,230,245,.6)"), (ctx.lineWidth = 2), ctx.beginPath(), ctx.arc(x + 40, y, 52, rot, rot + 2.4), ctx.stroke());
    disk(0, Math.PI);
  }
  ctx.restore();
}

// ---------- ozdoby tła (jak w referencji) – kafelki z ziarnem, dwie warstwy paralaksy ----------
function kmDeco(cam, f, s0, al, seed) {
  const TW = 260,
    off = cam * f,
    t0 = Math.floor(off / TW);
  for (let tI = t0 - 1; tI <= t0 + Math.ceil(VW / TW) + 1; tI++) {
    const r = rng(seed * 1009 + 7919 * tI);
    if (r() < 0.25) continue;
    const x = tI * TW + TW * r() - off,
      y = VH * (0.12 + 0.68 * r()),
      s = s0 * (0.8 + 0.4 * r()),
      k = Math.floor(r() * 9);
    if (x < -160 || x > VW + 160) continue;
    (ctx.save(), (ctx.globalAlpha = al), ctx.translate(x, y), ctx.scale(s, s));
    [kmDIsle, kmDAst, kmDAst, kmDStation, kmDUfo, kmDSat, kmDRocket, kmDGalaxy, kmDRing][k](r, tI);
    ctx.restore();
  }
}
// wysepka-asteroida z kraterami i kryształami na wierzchu
function kmDIsle(r) {
  const pink = r() < 0.35;
  ((ctx.fillStyle = "#9A86D2"), ctx.beginPath(), ctx.moveTo(-58, -8), ctx.quadraticCurveTo(-62, 30, -20, 52), ctx.quadraticCurveTo(0, 70, 22, 50), ctx.quadraticCurveTo(60, 28, 56, -8), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "#B8A6E6"), ctx.beginPath(), ctx.moveTo(-58, -8), ctx.quadraticCurveTo(-56, 22, -18, 40), ctx.quadraticCurveTo(10, 50, 30, 30), ctx.quadraticCurveTo(52, 14, 56, -8), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "#D2C4F4"), ell(0, -8, 58, 14));
  for (const [cx, cy, cr] of [[-26, 12, 10], [14, 24, 7], [30, 4, 5], [-8, 36, 5]]) ((ctx.fillStyle = "#9A86D2"), circ(cx, cy, cr), (ctx.fillStyle = "#C4B4EE"), circ(cx + 1.5, cy + 1.5, cr * 0.72));
  const c1 = pink ? "#F59AD8" : "#FFD45E",
    c2 = pink ? "#FFC8EC" : "#FFEE9A";
  for (const [dx, h, a] of [[-12, 30, -0.25], [2, 40, 0], [16, 28, 0.25], [-24, 18, -0.5], [27, 16, 0.5]]) {
    (ctx.save(), ctx.translate(dx, -10), ctx.rotate(a), (ctx.fillStyle = c1), ctx.beginPath(), ctx.moveTo(-6, 0), ctx.lineTo(-6, -h * 0.7), ctx.lineTo(0, -h), ctx.lineTo(6, -h * 0.7), ctx.lineTo(6, 0), ctx.closePath(), ctx.fill());
    ((ctx.fillStyle = c2), ctx.beginPath(), ctx.moveTo(-6, 0), ctx.lineTo(-6, -h * 0.7), ctx.lineTo(0, -h), ctx.lineTo(0, 0), ctx.closePath(), ctx.fill(), ctx.restore());
  }
}
// asteroida z kraterami (bez kryształów), lekko obrócona, czasem z małym kamykiem obok
function kmDAst(r) {
  ctx.rotate((r() - 0.5) * 1.2 + (CALM ? 0 : 0.05 * T));
  const n = 9,
    pts = [];
  for (let k = 0; k < n; k++) {
    const a = (k / n) * 6.2832,
      d = 40 * (0.78 + 0.3 * r());
    pts.push([Math.cos(a) * d * 1.25, Math.sin(a) * d]);
  }
  const path = (dx, dy, sc) => {
    ctx.beginPath();
    pts.forEach(([x, y], k) => (k ? ctx.lineTo(dx + x * sc, dy + y * sc) : ctx.moveTo(dx + x * sc, dy + y * sc)));
    ctx.closePath();
  };
  ((ctx.fillStyle = "#8C7ACC"), path(0, 0, 1), ctx.fill());
  ((ctx.fillStyle = "#B8A6E6"), path(-4, -5, 0.86), ctx.fill());
  ((ctx.fillStyle = "#D2C4F4"), ell(-14, -16, 16, 7, -0.4));
  for (const [cx, cy, cr] of [[-18, 4, 9], [12, -8, 7], [16, 14, 5], [-4, 18, 4]]) ((ctx.fillStyle = "#9A86D2"), circ(cx, cy, cr), (ctx.fillStyle = "#C4B4EE"), circ(cx + 1.5, cy + 1.5, cr * 0.7));
  r() < 0.5 && ((ctx.fillStyle = "#A898E0"), circ(62, 22, 9), (ctx.fillStyle = "#C9BCF0"), circ(60, 20, 6));
}
// stacja na wysepce: okienka, kopuła z kiełkiem, latarenki z gwiazdkami, antena
function kmDStation(r) {
  ((ctx.fillStyle = "#9A86D2"), ctx.beginPath(), ctx.moveTo(-56, 10), ctx.lineTo(56, 10), ctx.lineTo(30, 40), ctx.lineTo(0, 54), ctx.lineTo(-34, 36), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "#C9BCF0"), rr(-66, -10, 132, 24, 9), ctx.fill(), (ctx.fillStyle = "#ECE6FC"), rr(-66, -10, 132, 11, 6), ctx.fill());
  ctx.fillStyle = "#FFD45E";
  for (let k = 0; k < 4; k++) (rr(-10 + 13 * k, -3, 10, 10, 2), ctx.fill());
  ((ctx.fillStyle = "rgba(170,225,255,.5)"), ctx.beginPath(), ctx.arc(-30, -10, 20, Math.PI, 0), ctx.fill(), (ctx.strokeStyle = "rgba(230,248,255,.9)"), (ctx.lineWidth = 2), ctx.stroke());
  ((ctx.fillStyle = "#F09090"), ell(-30, -12, 7, 4), (ctx.strokeStyle = "#6CB860"), (ctx.lineWidth = 2), ctx.beginPath(), ctx.moveTo(-30, -14), ctx.lineTo(-30, -21), ctx.stroke(), (ctx.fillStyle = "#8FD07A"), ell(-34, -22, 4, 2.4, -0.4), ell(-26, -22, 4, 2.4, 0.4));
  ((ctx.fillStyle = "rgba(255,255,255,.6)"), ctx.beginPath(), ctx.arc(-30, -10, 15, 3.6, 4.4), ctx.lineTo(-30, -10), ctx.fill());
  for (const lx of [10, 50]) {
    ((ctx.fillStyle = "#9C8CD6"), ctx.fillRect(lx - 1.5, -32, 3, 22));
    ((ctx.fillStyle = "rgba(255,212,94,.35)"), circ(lx, -35, 8));
    kmStar(lx, -35, 6, "#FFD45E");
  }
  ((ctx.fillStyle = "#ECE6FC"), ctx.beginPath(), ctx.ellipse(30, -18, 11, 6, -0.6, 0, Math.PI), ctx.fill(), (ctx.fillStyle = "#9C8CD6"), ctx.fillRect(29, -18, 2, 8));
}
function kmDUfo(r) {
  const b = CALM ? 0 : 3 * Math.sin(2 * T + r() * 6);
  ctx.translate(0, b);
  ((ctx.fillStyle = "rgba(255,212,94,.2)"), ctx.beginPath(), ctx.moveTo(-14, 10), ctx.lineTo(14, 10), ctx.lineTo(26, 46), ctx.lineTo(-26, 46), ctx.fill());
  ((ctx.fillStyle = "rgba(160,225,255,.7)"), ctx.beginPath(), ctx.arc(0, -4, 16, Math.PI, 0), ctx.fill(), (ctx.fillStyle = "#C88AE6"), circ(0, -4, 6));
  ((ctx.fillStyle = "#B8A6E6"), ell(0, 2, 40, 11), (ctx.fillStyle = "#ECE6FC"), ell(0, -1, 40, 7));
  ((ctx.fillStyle = "#FFB866"), ell(0, 9, 22, 4));
  ctx.fillStyle = "#FFD45E";
  for (const lx of [-26, -9, 9, 26]) circ(lx, 3, 2.6);
}
function kmDSat(r) {
  ctx.rotate(0.5 * (r() - 0.5) + (CALM ? 0 : 0.1 * Math.sin(0.6 * T + r())));
  for (const d of [-1, 1]) ((ctx.fillStyle = "#E6DEFA"), rr(d < 0 ? -62 : 16, -12, 46, 24, 3), ctx.fill(), (ctx.fillStyle = "#7A8CE6"), rr(d < 0 ? -60 : 18, -10, 42, 20, 2), ctx.fill(), (ctx.fillStyle = "#AFC0FF"), ctx.fillRect(d < 0 ? -40 : 38, -10, 2, 20));
  ((ctx.fillStyle = "#C9BCF0"), rr(-12, -20, 24, 40, 8), ctx.fill(), (ctx.fillStyle = "#ECE6FC"), rr(-12, -20, 14, 40, 8), ctx.fill());
  ((ctx.fillStyle = "#9FDCF5"), circ(0, -4, 5), (ctx.fillStyle = "#FFD45E"), circ(0, 10, 3), (ctx.fillStyle = "#FFB866"), rr(-3, 20, 6, 6, 2), ctx.fill());
}
function kmDRocket(r) {
  ctx.rotate(-0.35);
  const fl = CALM ? 14 : 12 + 5 * Math.sin(25 * T + r() * 9);
  ((ctx.fillStyle = "#FFB866"), ctx.beginPath(), ctx.moveTo(-26, -7), ctx.lineTo(-26 - fl, 0), ctx.lineTo(-26, 7), ctx.fill(), (ctx.fillStyle = "#FFE89A"), ctx.beginPath(), ctx.moveTo(-26, -4), ctx.lineTo(-26 - fl * 0.6, 0), ctx.lineTo(-26, 4), ctx.fill());
  ((ctx.fillStyle = "#9A7AE0"), ctx.beginPath(), ctx.moveTo(-16, -10), ctx.lineTo(-30, -22), ctx.lineTo(-24, -8), ctx.fill(), ctx.beginPath(), ctx.moveTo(-16, 10), ctx.lineTo(-30, 22), ctx.lineTo(-24, 8), ctx.fill());
  ((ctx.fillStyle = "#F6F2FF"), ctx.beginPath(), ctx.moveTo(-26, -11), ctx.lineTo(14, -11), ctx.quadraticCurveTo(36, -6, 40, 0), ctx.quadraticCurveTo(36, 6, 14, 11), ctx.lineTo(-26, 11), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "#F59AC8"), ctx.beginPath(), ctx.moveTo(24, -9), ctx.quadraticCurveTo(36, -6, 40, 0), ctx.quadraticCurveTo(36, 6, 24, 9), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "#9C8CD6"), circ(4, 0, 7), (ctx.fillStyle = "#9FDCF5"), circ(4, 0, 5), (ctx.fillStyle = "#FFFFFF"), circ(2.6, -1.4, 1.6));
}
function kmDGalaxy(r) {
  const rot = (CALM ? 0 : 0.25 * T) + 6 * r();
  ((ctx.fillStyle = "rgba(120,130,240,.25)"), ell(0, 0, 54, 18, -0.25));
  ctx.lineCap = "round";
  for (let k = 0; k < 2; k++)
    for (let j = 0; j < 3; j++) {
      ((ctx.strokeStyle = ["#7FD8F8", "#B48AF0", "#E6A8F0"][j]), (ctx.lineWidth = 4 - j), ctx.beginPath());
      for (let u = 0; u <= 1.001; u += 0.1) {
        const a = rot + k * Math.PI + u * 3.4,
          d = 6 + 40 * u + 4 * j;
        u ? ctx.lineTo(Math.cos(a) * d, Math.sin(a) * d * 0.36) : ctx.moveTo(Math.cos(a) * d, Math.sin(a) * d * 0.36);
      }
      ctx.stroke();
    }
  ((ctx.fillStyle = "rgba(200,245,255,.5)"), circ(0, 0, 9), (ctx.fillStyle = "#FFFFFF"), circ(0, 0, 4));
}
function kmDRing(r) {
  ((ctx.strokeStyle = "#9F90D8"), (ctx.lineWidth = 22), ctx.beginPath(), ctx.arc(0, 2, 46, 0, 6.2832), ctx.stroke());
  ((ctx.strokeStyle = "#D2C6F4"), (ctx.lineWidth = 16), ctx.beginPath(), ctx.arc(0, 0, 46, 0, 6.2832), ctx.stroke());
  ctx.fillStyle = "#FFD45E";
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * 6.2832 + 0.3;
    (ctx.save(), ctx.translate(Math.cos(a) * 46, Math.sin(a) * 46), ctx.rotate(a + 1.571), rr(-5, -3, 10, 6, 2), ctx.fill(), ctx.restore());
  }
  ((ctx.fillStyle = "#9C8CD6"), ctx.fillRect(-2, 56, 4, 18), (ctx.fillStyle = "#C88AE6"), circ(0, 78, 5));
}

// kosmiczny wieloryb: płaska sylwetka z jaśniejszym brzuchem i świecącymi plamkami
function kmWhale() {
  const w = KM.whale;
  if (!w) return;
  const x = w.x,
    y = w.f * VH + (CALM ? 0 : 6 * Math.sin(0.8 * T)),
    s = w.s,
    tail = CALM ? 0 : 0.25 * Math.sin(1.6 * T);
  (ctx.save(), ctx.translate(x, y), ctx.scale(s, s), (ctx.globalAlpha = 0.55));
  ctx.fillStyle = "#8E7AE6";
  (ctx.beginPath(), ctx.moveTo(-110, 0), ctx.bezierCurveTo(-100, -46, 40, -50, 90, -14), ctx.quadraticCurveTo(120, -2, 140, -14 + 30 * tail), ctx.lineTo(160, -34 + 30 * tail), ctx.lineTo(150, 0 + 20 * tail), ctx.lineTo(166, 22 + 20 * tail), ctx.lineTo(132, 10), ctx.bezierCurveTo(60, 40, -60, 42, -110, 0), ctx.fill());
  ((ctx.fillStyle = "#C9BCF0"), ctx.beginPath(), ctx.moveTo(-104, 8), ctx.bezierCurveTo(-60, 36, 60, 34, 120, 8), ctx.bezierCurveTo(40, 22, -40, 24, -104, 8), ctx.fill());
  ((ctx.fillStyle = "#7A66D2"), ctx.beginPath(), ctx.moveTo(-10, 14), ctx.lineTo(20, 40), ctx.lineTo(30, 16), ctx.fill());
  ((ctx.globalAlpha = 0.9), (ctx.fillStyle = "#FFFFFF"), circ(-78, -6, 3.4), (ctx.fillStyle = "#1A1A3A"), circ(-77, -6, 1.8));
  ctx.fillStyle = "#BFF4FF";
  for (const [dx, dy] of [[-40, -24], [-10, -30], [20, -28], [50, -20], [-20, -16], [10, -18]]) circ(dx, dy, 2);
  ctx.restore();
}

// chmury na dole ekranu (jak w referencji): trzy rzędy kłębów przesuwają się z lotem; ich górny brzeg to granica – dotknięcie zabiera serce
function kmClouds(p) {
  const rows = [
    [0.55, VH - 30, p.hz[0], 40],
    [0.8, VH - 16, p.hz[1], 46],
    [1.1, VH + 2, p.atm, 40],
  ];
  for (const [f, y0, col, R] of rows) {
    const off = KM.cam * f,
      TW = 70,
      t0 = Math.floor(off / TW);
    for (let tI = t0 - 1; tI <= t0 + Math.ceil(VW / TW) + 1; tI++) {
      const r = rng(977 * tI + Math.round(f * 100)),
        x = tI * TW - off + 20 * r(),
        rr0 = R * (0.75 + 0.45 * r()),
        y = y0 + 10 * r();
      ((ctx.fillStyle = col), circ(x, y, rr0));
      ((ctx.fillStyle = "rgba(255,255,255,.22)"), circ(x - rr0 * 0.25, y - rr0 * 0.35, rr0 * 0.5));
    }
  }
  // górna granica: przerywana linia pola
  ((ctx.globalAlpha = 0.25), (ctx.fillStyle = p.atm));
  for (let x = -((KM.cam * 0.8) % 24); x < VW; x += 24) ctx.fillRect(x, 3, 12, 2);
  ctx.globalAlpha = 1;
}

// efekty wydarzeń: burza słoneczna (pomarańczowy odcień i smugi), zaćmienie (ciemno, światło hełmu)
function kmEvFx() {
  const e = KM.ev;
  if (!e) return;
  const u = Math.max(0, Math.min(1, e.t / 1, (e.d - e.t) / 1));
  if ("storm" === e.k) {
    ((ctx.fillStyle = `rgba(255,140,50,${0.2 * u})`), ctx.fillRect(0, 0, VW, VH));
    const fy = kmEvForce(),
      fx = kmEvWindX(),
      dir = Math.sign(fy) || 1,
      L = 18 + 30 * Math.min(1, Math.abs(fy) / 700),
      sx = (fx / 200) * 0.6 * L,
      n = CALM ? 14 : 30;
    ((ctx.strokeStyle = `rgba(255,225,170,${0.55 * u})`), (ctx.lineWidth = 2), ctx.beginPath());
    for (let i = 0; i < n; i++) {
      const x = (((i * 53 + 17 * Math.sin(i) - T * 40 * Math.sign(fx || 1)) % VW) + VW) % VW,
        y = (((T * (420 + Math.abs(fy) * 0.6) * dir + i * 97) % VH) + VH) % VH;
      (ctx.moveTo(x, y), ctx.lineTo(x - sx, y - L * dir));
    }
    ctx.stroke();
  } else if ("dark" === e.k) {
    const m = KM.m,
      x = m.x - KM.cam,
      y = m.y,
      fl = CALM ? 1 : 0.96 + 0.04 * Math.sin(13 * T) * Math.sin(5.3 * T),
      r0 = 38,
      r1 = 105 * fl;
    ctx.save();
    // prawie czarno; tylko mała plama światła hełmu z miękkim brzegiem
    const g = ctx.createRadialGradient(x, y, r0, x, y, r1);
    (g.addColorStop(0, "rgba(2,2,10,0)"), g.addColorStop(0.55, `rgba(2,2,10,${0.55 * u})`), g.addColorStop(1, `rgba(2,2,10,${0.97 * u})`));
    ((ctx.fillStyle = g), ctx.fillRect(0, 0, VW, VH));
    // daleko od myszki ciemność jest pełna
    ((ctx.fillStyle = `rgba(2,2,10,${0.97 * u})`), ctx.beginPath(), ctx.rect(0, 0, VW, VH), ctx.moveTo(x + r1, y), ctx.arc(x, y, r1, 0, 2 * Math.PI), ctx.fill("evenodd"));
    // przez ciemność widać tylko światełka: luki w bramach, lasery, zarysy planet i dziur, satelity
    const cx = KM.cam;
    ctx.fillStyle = KM_SECT[KM.sec].glow;
    for (const o of KM.obj) {
      const ox = o.x - cx;
      if (ox < -90 || ox > VW + 90) continue;
      if ("gate" === o.k) {
        const [a, b] = kmGapY(o);
        (circ(ox + 8, a - 3, 2.8), circ(ox + o.w - 8, a - 3, 2.8), circ(ox + 8, b + 3, 2.8), circ(ox + o.w - 8, b + 3, 2.8));
      } else if ("laser" === o.k) {
        const s = kmLaserSt(o);
        ((ctx.fillStyle = "#FF6AB0"), (ctx.globalAlpha = 2 === s ? 0.85 : 1 === s ? 0.45 : 0.18), ctx.fillRect(ox - 1.5, 30, 3, VH - 80), (ctx.globalAlpha = 1));
        ctx.fillStyle = KM_SECT[KM.sec].glow;
      } else if ("planet" === o.k || "hole" === o.k) {
        ((ctx.strokeStyle = "hole" === o.k ? "rgba(200,140,255,.55)" : "rgba(255,255,255,.4)"), (ctx.lineWidth = 1.5), ctx.setLineDash([4, 6]), ctx.beginPath(), ctx.arc(ox, o.f * VH, o.r, 0, 2 * Math.PI), ctx.stroke(), ctx.setLineDash([]));
      } else if ("junk" === o.k) {
        const [x0, y0, x1, y1] = kmJunkEnds(o);
        ((ctx.fillStyle = "#FFB46A"), circ(x0 - cx, y0, 3), circ(x1 - cx, y1, 3), (ctx.fillStyle = KM_SECT[KM.sec].glow));
      }
    }
    ctx.restore();
  }
}
