// 28h_niebo_wieze_rys.js — Little Bean Defense, Podniebne Królestwo: rysunki wież lokacji (krok 5, część 2).
// Każda wieża: funkcja (x, y – środek kręgu, lv – poziom 0…3, anim – błysk po strzale 1→0, charge – ładowanie 0→1).
// Styl jak ozdoby (28e): płasko, bez konturów, światło z lewej u góry. Kolory – SKY_TWP niżej.
// Woła je tdTower (26b) przez SKY_TW; kropki poziomu, koronka mistrza i ogłuszenie rysuje dalej tdTower.

// Kolory wież – mocniejsze niż mapa, żeby wieża nie znikała na tle (prośba użytkowniczki 7.12.2026: nie biało-fioletowe).
// Trzy warianty do wyboru; SKY_TWC – wariant w użyciu
const SKY_TWP = {
  terakota: { sL: "#F7BFA4", s: "#EB9B7E", sD: "#CF7862", sDD: "#B5604F", b: "#F4C74F", bD: "#D9A531", c: "#6FC3F5", cD: "#3E95E0", cDD: "#2F7BC8", cL: "#E2F6FF" },
  szafir: { sL: "#8C93E8", s: "#6A70D6", sD: "#5257BC", sDD: "#41459F", b: "#F4C74F", bD: "#D9A531", c: "#FF9FD0", cD: "#E76BB0", cDD: "#CC4F96", cL: "#FFE3F2" },
  malina: { sL: "#EC9BBB", s: "#D9709A", sD: "#BB557F", sDD: "#9C436A", b: "#F4C74F", bD: "#D9A531", c: "#6FC3F5", cD: "#3E95E0", cDD: "#2F7BC8", cL: "#E2F6FF" },
};
let SKY_TWC = SKY_TWP.terakota;
// Filar zwężający się ku górze, trzy płaskie ścianki (jasna lewa, środek, ciemna prawa).
// x, y – środek podstawy, rb / rt – pół szerokości u dołu / u góry, h – wysokość
function skyTwPillar(x, y, rb, rt, h) {
  const tp = y - h,
    face = (a0, a1, col) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(x + rb * a0, y);
      ctx.lineTo(x + rt * a0, tp);
      ctx.lineTo(x + rt * a1, tp);
      ctx.lineTo(x + rb * a1, y);
      ctx.closePath();
      ctx.fill();
    };
  face(-1, -0.45, SKY_TWC.sL);
  face(-0.45, 0.45, SKY_TWC.s);
  face(0.45, 1, SKY_TWC.sD);
}
// Płyta (niski prostopadłościan z jasnym wierzchem): x, y – środek dołu, r – pół szerokości, h – wysokość, top – grubość wierzchu
function skyTwSlab(x, y, r, h, top) {
  ctx.fillStyle = SKY_TWC.sD;
  rr(x - r, y - h, 2 * r, h, 1.5);
  ctx.fill();
  ctx.fillStyle = SKY_TWC.sDD;
  ctx.fillRect(x + r * 0.45, y - h + top, r * 0.55, h - top - 0.5);
  ctx.fillStyle = SKY_TWC.sL;
  rr(x - r, y - h, 2 * r, top, 1.5);
  ctx.fill();
}
// Lawendowa opaska na filarze: yb – dół opaski, rb – pół szerokości filara w tym miejscu, th – grubość
function skyTwBand(x, yb, rb, th) {
  ctx.fillStyle = SKY_TWC.b;
  ctx.fillRect(x - rb - 0.5, yb - th, rb * 1.45 + 0.5, th);
  ctx.fillStyle = SKY_TWC.bD;
  ctx.fillRect(x + rb * 0.45, yb - th, rb * 0.55 + 0.5, th);
}
// Kryształ podwójny (szpic u góry i u dołu): x, cy – środek, w – pół szerokości, h – wysokość, fl – błysk 0…1
function skyTwGem(x, cy, w, h, fl) {
  const t = cy - h * 0.5,
    b = cy + h * 0.5,
    m1 = cy - h * 0.18,
    m2 = cy + h * 0.12;
  ctx.fillStyle = SKY_TWC.cD;
  ctx.beginPath();
  ctx.moveTo(x, t);
  ctx.lineTo(x + w, m1);
  ctx.lineTo(x + w * 0.8, m2);
  ctx.lineTo(x, b);
  ctx.lineTo(x - w * 0.8, m2);
  ctx.lineTo(x - w, m1);
  ctx.closePath();
  ctx.fill();
  // jasna lewa ściana i środek
  ctx.fillStyle = SKY_TWC.c;
  ctx.beginPath();
  ctx.moveTo(x, t);
  ctx.lineTo(x - w, m1);
  ctx.lineTo(x - w * 0.8, m2);
  ctx.lineTo(x, b);
  ctx.lineTo(x + w * 0.25, m2);
  ctx.lineTo(x + w * 0.3, m1);
  ctx.closePath();
  ctx.fill();
  // górne ścianki: blask
  ctx.fillStyle = SKY_TWC.cL;
  ctx.beginPath();
  ctx.moveTo(x, t);
  ctx.lineTo(x - w * 0.62, m1 - h * 0.02);
  ctx.lineTo(x - w * 0.15, m1 + h * 0.04);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = SKY_TWC.cDD;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.25, m2);
  ctx.lineTo(x + w * 0.8, m2);
  ctx.lineTo(x, b);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.7)";
  ctx.fillRect(x - w * 0.55, m1 + h * 0.05, w * 0.16, h * 0.22);
  if (fl > 0) {
    ctx.fillStyle = `rgba(255,255,255,${0.6 * fl})`;
    ctx.beginPath();
    ctx.moveTo(x, t);
    ctx.lineTo(x + w, m1);
    ctx.lineTo(x + w * 0.8, m2);
    ctx.lineTo(x, b);
    ctx.lineTo(x - w * 0.8, m2);
    ctx.lineTo(x - w, m1);
    ctx.closePath();
    ctx.fill();
  }
}
// Mały kryształek wyrastający z kamienia (x, y – podstawa, s – skala, a – pochylenie)
function skyTwShard(x, y, s, a) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.fillStyle = SKY_TWC.cD;
  ctx.beginPath();
  ctx.moveTo(0, -8 * s);
  ctx.lineTo(2.6 * s, -5 * s);
  ctx.lineTo(2.2 * s, 0);
  ctx.lineTo(0, 0);
  ctx.fill();
  ctx.fillStyle = SKY_TWC.c;
  ctx.beginPath();
  ctx.moveTo(0, -8 * s);
  ctx.lineTo(-2.6 * s, -5 * s);
  ctx.lineTo(-2.2 * s, 0);
  ctx.lineTo(0, 0);
  ctx.fill();
  ctx.fillStyle = SKY_TWC.cL;
  ctx.beginPath();
  ctx.moveTo(0, -8 * s);
  ctx.lineTo(-1.4 * s, -5.2 * s);
  ctx.lineTo(0, -3.5 * s);
  ctx.fill();
  ctx.restore();
}
// Kryształowa: kremowy filar na płycie, nad nim unosi się błękitny kryształ.
// Poziomy: 1 – niski filar; 2 – wyższy, lawendowa opaska, dwa kryształki przy płycie; 3 – jeszcze wyższy, druga opaska,
// większy kryształ; 4 (mistrz) – złota obręcz wokół kryształu i trzy okruchy krążące dookoła.
function skyTwKry(x0, y0, lv, anim, charge) {
  // cała wieża 25% większa (rysowana wokół środka kręgu)
  ctx.save();
  ctx.translate(x0, y0);
  ctx.scale(SKY_TW_K, SKY_TW_K);
  skyTwKryIn(0, 0, lv, anim, charge, x0);
  ctx.restore();
}
function skyTwKryIn(x, y, lv, anim, charge, seed) {
  const t = CALM ? 0 : T,
    ph = [9, 12, 15, 16][lv], // wysokość filara
    rb = 6.5,
    rt = 4.5,
    base = y - 3, // wierzch płyty
    top = base - ph - 3, // wierzch głowicy
    gh = [18, 20, 23, 26][lv],
    gw = [5.5, 6, 7, 7.5][lv],
    bob = 1.2 * Math.sin(2 * t + seed),
    cy = top - 3.5 - gh / 2 + bob;
  // płyta, filar, głowica (szersza płytka na szczycie)
  skyTwSlab(x, y + 1, 10, 4, 1.8);
  if (lv >= 2) skyTwShard(x + 4.5, y - 3, 0.95, 0.2); // trzeci kryształek za filarem
  skyTwPillar(x, base, rb, rt, ph);
  if (lv >= 1) skyTwBand(x, base - 2, rb - 0.4, 2);
  if (lv >= 2) skyTwBand(x, base - ph + 3, rt + 0.6, 1.6);
  skyTwSlab(x, base - ph + 0.5, 6.5, 3.5, 1.5);
  // kryształki przy płycie: od 2. poziomu dwa małe, od 3. – trzy duże (trzeci z tyłu przy filarze)
  if (lv >= 1) {
    const k = lv >= 2 ? 1.15 : 0.7;
    skyTwShard(x - 8.5, y - 0.5, k, -0.4);
    skyTwShard(x + 8.5, y - 0.5, k * 0.9, 0.4);
  }
  // blask kryształu na głowicy (bliżej – jaśniejszy)
  ctx.fillStyle = `rgba(166,225,250,${0.45 + 0.25 * Math.max(0, -bob / 1.2)})`;
  ell(x, top + 0.8, 4.5, 1.3);
  // ładowanie: poświata wokół kryształu
  const glow = Math.max(charge, anim);
  if (glow > 0) {
    ctx.fillStyle = `rgba(200,240,255,${0.4 * glow})`;
    ell(x, cy, gw + 4 + 4 * glow, gh / 2 + 3 + 3 * glow);
  }
  // mistrz: tylna połowa złotej obręczy (za kryształem)
  const ringR = gw + 6,
    ringY = cy + 2,
    // trzy okruchy krążą po obręczy (przy CALM stoją): z tyłu przed kryształem, z przodu po nim
    shards = (front) => {
      for (let i = 0; i < 3; i++) {
        const a = 1.4 * t + 0.5 + (i * 6.283) / 3;
        if (Math.sin(a) >= 0 === front) skyTwShard(x + ringR * Math.cos(a), ringY + ringR * 0.32 * Math.sin(a) + 2, 0.5, 0);
      }
    };
  if (lv >= 3) {
    ctx.strokeStyle = SKY_TWC.b;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, ringY, ringR, ringR * 0.32, 0, Math.PI, 0);
    ctx.stroke();
    shards(false);
  }
  skyTwGem(x, cy, gw, gh, anim);
  if (lv >= 3) {
    ctx.strokeStyle = SKY_TWC.bD;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, ringY, ringR, ringR * 0.32, 0, 0, Math.PI);
    ctx.stroke();
    ctx.fillStyle = "#FFE9A8";
    circ(x - ringR * 0.55, ringY + ringR * 0.26, 1.1);
    shards(true);
  }
}
// ---------- Wieża gromu ----------
// Kolory burzowej chmurki i pioruna
const SKY_GROM_C = { cl: "#8E93C9", c: "#62679F", cD: "#474B80", cDD: "#34375F", y: "#FFE45C", yD: "#F2B935", yL: "#FFF8C9" };
// Paleta filara Wieży gromu (SKY_TWP)
let SKY_GROM_PAL = "malina";
// Wymiary wg poziomu: wysokość filara, wysokość piorunochronu, pół szerokości chmurki
const SKY_GROM_PH = [9, 12, 15, 16],
  SKY_GROM_RH = [6, 7, 8, 8],
  SKY_GROM_CW = [9, 10, 12, 13];
// Dół chmurki względem środka kręgu (już w skali SKY_TW_K) – stąd wylatuje piorun (tdSkyFire w 24c)
const skyGromTip = (lv) => SKY_TW_K * (-3 - SKY_GROM_PH[lv] - 3 - SKY_GROM_RH[lv] - 2.2 - 3);
// Mały złoty piorunochron (x, y – podstawa, h – wysokość, s – grubość)
function skyTwRod(x, y, h, s) {
  ctx.fillStyle = SKY_TWC.b;
  ctx.fillRect(x - 0.8 * s, y - h, 0.8 * s, h);
  ctx.fillStyle = SKY_TWC.bD;
  ctx.fillRect(x, y - h, 0.8 * s, h);
  ctx.fillStyle = SKY_TWC.bD;
  circ(x, y - h, 1.9 * s);
  ctx.fillStyle = SKY_TWC.b;
  circ(x - 0.35 * s, y - h - 0.35 * s, 1.5 * s);
  ctx.fillStyle = "#FFF3C4";
  circ(x - 0.7 * s, y - h - 0.75 * s, 0.55 * s);
}
// Zygzak pioruna z (x1, y1) do (x2, y2); w – grubość, a – krycie, sd – ziarno kształtu
function skyBolt(x1, y1, x2, y2, w, a, sd) {
  const n = 4,
    dx = x2 - x1,
    dy = y2 - y1,
    L = Math.hypot(dx, dy) || 1,
    nx = -dy / L,
    ny = dx / L,
    pts = [[x1, y1]];
  for (let i = 1; i < n; i++) {
    const o = (i % 2 ? 1 : -1) * (0.6 + 0.4 * Math.abs(Math.sin(sd * 7.1 + i * 3.3))) * Math.min(4, L * 0.12);
    pts.push([x1 + (dx * i) / n + nx * o, y1 + (dy * i) / n + ny * o]);
  }
  pts.push([x2, y2]);
  const line = (col, lw) => {
    ctx.strokeStyle = col;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (const p of pts) ctx.lineTo(p[0], p[1]);
    ctx.stroke();
  };
  ctx.lineJoin = "round";
  line(`rgba(242,185,53,${a})`, w + 1.2);
  line(`rgba(255,228,92,${a})`, w);
  line(`rgba(255,250,225,${a})`, Math.max(0.6, w * 0.35));
  ctx.lineJoin = "miter";
}
// Burzowa chmurka: x, cy – środek, w – pół szerokości, fl – rozbłysk 0…1
function skyStormCloud(x, cy, w, fl) {
  const C = SKY_GROM_C,
    // kępa: trzy kule + spłaszczony spód
    puff = (dy, col) => {
      ctx.fillStyle = col;
      circ(x - 0.45 * w, cy + 0.05 * w + dy, 0.45 * w);
      circ(x + 0.05 * w, cy - 0.22 * w + dy, 0.6 * w);
      circ(x + 0.55 * w, cy + 0.08 * w + dy, 0.4 * w);
      rr(x - 0.88 * w, cy + dy, 1.85 * w, 0.42 * w, 0.2 * w);
      ctx.fill();
    };
  puff(1.6, C.cDD); // ciemny spód (cień)
  puff(0, C.cD);
  // jaśniejszy środek i czapy od lewej-góry
  ctx.fillStyle = C.c;
  circ(x - 0.5 * w, cy - 0.02 * w, 0.36 * w);
  circ(x - 0.02 * w, cy - 0.3 * w, 0.5 * w);
  circ(x + 0.48 * w, cy + 0.02 * w, 0.3 * w);
  ctx.fillStyle = C.cl;
  circ(x - 0.58 * w, cy - 0.1 * w, 0.2 * w);
  circ(x - 0.12 * w, cy - 0.45 * w, 0.28 * w);
  ctx.fillStyle = "rgba(220,225,255,.6)";
  circ(x - 0.2 * w, cy - 0.55 * w, 0.1 * w);
  // błysk w środku chmurki
  if (fl > 0) {
    ctx.fillStyle = `rgba(255,240,150,${0.55 * fl})`;
    circ(x + 0.05 * w, cy - 0.1 * w, 0.55 * w);
    ctx.fillStyle = `rgba(255,255,235,${0.6 * fl})`;
    circ(x + 0.05 * w, cy - 0.1 * w, 0.28 * w);
  }
}
// Gromu: malinowy filar (paleta malina), na szczycie złoty piorunochron z kulą, nad nim unosi się burzowa chmurka.
// Poziomy: 1 – niski filar, mała chmurka; 2 – wyższy, złota opaska, dwa małe piorunochrony przy płycie; 3 – jeszcze wyższy,
// druga opaska, większa chmurka, trzeci piorunochron z tyłu; 4 (mistrz) – złota obręcz z trzema krążącymi iskrami.
// Ładowanie: chmurka jaśnieje, między nią a kulą przeskakuje mały piorun; strzał – rozbłysk chmurki.
function skyTwGrom(x0, y0, lv, anim, charge) {
  const old = SKY_TWC;
  SKY_TWC = SKY_TWP[SKY_GROM_PAL];
  ctx.save();
  ctx.translate(x0, y0);
  ctx.scale(SKY_TW_K, SKY_TW_K);
  skyTwGromIn(0, 0, lv, anim, charge, x0);
  ctx.restore();
  SKY_TWC = old;
}
function skyTwGromIn(x, y, lv, anim, charge, seed) {
  const t = CALM ? 0 : T,
    ph = SKY_GROM_PH[lv],
    rb = 6.5,
    rt = 4.5,
    base = y - 3,
    top = base - ph - 3, // wierzch głowicy
    rh = SKY_GROM_RH[lv],
    tip = top - rh, // kula piorunochronu
    cw = SKY_GROM_CW[lv],
    bob = 1 * Math.sin(1.7 * t + seed),
    cy = tip - 2.2 - 3 - 0.42 * cw + bob, // spód chmurki 3 px nad kulą
    fl = Math.max(anim, 0.6 * charge);
  skyTwSlab(x, y + 1, 10, 4, 1.8);
  if (lv >= 2) skyTwRod(x + 4.5, y - 3, 6, 0.8); // trzeci piorunochron za filarem
  skyTwPillar(x, base, rb, rt, ph);
  if (lv >= 1) skyTwBand(x, base - 2, rb - 0.4, 2);
  if (lv >= 2) skyTwBand(x, base - ph + 3, rt + 0.6, 1.6);
  skyTwSlab(x, base - ph + 0.5, 6.5, 3.5, 1.5);
  // piorunochrony przy płycie
  if (lv >= 1) {
    const k = lv >= 2 ? 1 : 0.75;
    skyTwRod(x - 8.5, y - 0.5, 7 * k, k);
    skyTwRod(x + 8.5, y - 0.5, 6.3 * k, k);
  }
  // główny piorunochron na głowicy
  skyTwRod(x, top, rh, 1.15);
  // ładowanie: mały piorun z chmurki do kuli i żółta poświata
  if (fl > 0) {
    ctx.fillStyle = `rgba(255,236,140,${0.35 * fl})`;
    ell(x, cy, cw + 3 + 3 * fl, 0.75 * cw + 2 + 2 * fl);
  }
  // mistrz: złota obręcz wokół chmurki (tylna połowa) i iskry
  const ringR = cw + 5,
    ringY = cy + 2,
    sparks = (front) => {
      for (let i = 0; i < 3; i++) {
        const a = 1.4 * t + 0.5 + (i * 6.283) / 3;
        if (Math.sin(a) >= 0 !== front) continue;
        const sx = x + ringR * Math.cos(a),
          sy = ringY + ringR * 0.32 * Math.sin(a);
        skyBolt(sx - 1.2, sy - 3, sx + 1.2, sy + 3, 1.2, 1, i);
      }
    };
  if (lv >= 3) {
    ctx.strokeStyle = SKY_TWC.b;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, ringY, ringR, ringR * 0.32, 0, Math.PI, 0);
    ctx.stroke();
    sparks(false);
  }
  if (charge > 0.4 || anim > 0) skyBolt(x + 0.5, cy + 0.42 * cw, x, tip - 2, 1.1, Math.max(anim, charge), seed + Math.floor(4 * t));
  skyStormCloud(x, cy, cw, fl);
  if (lv >= 3) {
    ctx.strokeStyle = SKY_TWC.bD;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, ringY, ringR, ringR * 0.32, 0, 0, Math.PI);
    ctx.stroke();
    ctx.fillStyle = "#FFE9A8";
    circ(x - ringR * 0.55, ringY + ringR * 0.26, 1.1);
    sparks(true);
  }
}
// ---------- Wiatraczek ----------
// Palety filara Wiatraczka (3 warianty do wyboru, jak przy Kryształowej) + kolory łopatek: w1/w2 – dwie barwy łopatek na zmianę
const SKY_WIA_P = {
  mieta: { sL: "#B4EBD3", s: "#7FD3B2", sD: "#5BB896", sDD: "#46997C", b: "#F4C74F", bD: "#D9A531", w1: "#FFD84F", w1D: "#EDB22E", w2: "#FF8F7A", w2D: "#E56A5A" },
  turkus: { sL: "#9EE3EE", s: "#5CC6D6", sD: "#3FA8BC", sDD: "#2F8A9E", b: "#F4C74F", bD: "#D9A531", w1: "#FFD84F", w1D: "#EDB22E", w2: "#FF8FB8", w2D: "#E5689A" },
  miod: { sL: "#FBE3A0", s: "#F2C766", sD: "#DBA646", sDD: "#BF8A34", b: "#FFFFFF", bD: "#E9DCCB", w1: "#7FD3B2", w1D: "#55B591", w2: "#FF8F7A", w2D: "#E56A5A" },
};
let SKY_WIA_PAL = "turkus";
// Wymiary wg poziomu: wysokość filara, wysokość osi, promień łopatek
const SKY_WIA_PH = [9, 12, 15, 16],
  SKY_WIA_RH = [7, 8, 9, 9],
  SKY_WIA_R = [9, 10, 12, 13];
// Kąt obrotu każdego wiatraczka (klucz – miejsce wieży); kręci się powoli, a gdy wieje na stwory – szybko
const SKY_WIA_ROT = {};
function skyWiaAngle(key, act) {
  const r = SKY_WIA_ROT[key] || (SKY_WIA_ROT[key] = { a: key % 6.28, t: T, v: 1.2 });
  if (CALM) return r.a;
  const dt = Math.min(0.1, Math.max(0, T - r.t)),
    v = 1.2 + 7 * Math.min(1, act * 2);
  r.v += (v - r.v) * Math.min(1, 4 * dt); // płynnie przyspiesza i zwalnia
  r.a += r.v * dt;
  r.t = T;
  return r.a;
}
// Łopatki wiatraczka: x, cy – oś, R – promień, a – kąt, n – liczba łopatek (4 lub 6)
function skyWiaBlades(x, cy, R, a, n) {
  const P = SKY_TWC;
  for (let i = 0; i < n; i++) {
    const c = i % 2 ? [P.w2, P.w2D] : [P.w1, P.w1D];
    ctx.save();
    ctx.translate(x, cy);
    ctx.rotate(a + (i * 6.283) / n);
    ctx.scale(R / 14, R / 14);
    // ciemna, zawinięta połowa
    ctx.fillStyle = c[1];
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(14, 0);
    ctx.quadraticCurveTo(9, 5, 2.5, 4);
    ctx.closePath();
    ctx.fill();
    // jasna połowa z wygięciem
    ctx.fillStyle = c[0];
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(14, 0);
    ctx.quadraticCurveTo(13, n > 4 ? -7 : -9, 4, n > 4 ? -9 : -12);
    ctx.quadraticCurveTo(3, -6, 0, 0);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.75)";
    circ(8.5, -4, 1.3);
    ctx.restore();
  }
  // złota piasta
  ctx.fillStyle = "#D9A531";
  circ(x, cy, 0.2 * R + 0.6);
  ctx.fillStyle = "#F4C74F";
  circ(x - 0.3, cy - 0.3, 0.2 * R);
  ctx.fillStyle = "#FFF3C4";
  circ(x - 0.8, cy - 0.8, 0.07 * R + 0.2);
}
// Mały wiatraczek na patyczku przy płycie (x, y – podstawa, s – skala, a – kąt)
function skyWiaMini(x, y, s, a) {
  ctx.fillStyle = SKY_TWC.sDD;
  ctx.fillRect(x - 0.5 * s, y - 8 * s, 1.1 * s, 8 * s);
  skyWiaBlades(x, y - 8 * s, 4.5 * s, a, 4);
}
// Smużka wiatru: łuk wokół (x, cy) o promieniu r, od kąta a, długość len, krycie al
function skyWiaGust(x, cy, r, a, len, al) {
  ctx.strokeStyle = `rgba(255,255,255,${al})`;
  ctx.lineWidth = 1.6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.ellipse(x, cy, r, r * 0.55, 0, a, a + len);
  ctx.stroke();
  ctx.lineCap = "butt";
}
// Listek niesiony wiatrem (mistrz)
function skyWiaLeaf(x, y, a) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.fillStyle = "#6FC08A";
  ell(0, 0, 2.6, 1.3);
  ctx.fillStyle = "#A6E0B4";
  ell(-0.5, -0.4, 1.4, 0.6);
  ctx.restore();
}
// Wiatraczek: turkusowy filar (paleta SKY_WIA_PAL), na złotej osi kolorowy wiatraczek (łopatki żółte i różowe na zmianę).
// Kręci się powoli; gdy w zasięgu są stwory (anim > 0) – szybko, a wokół krążą białe smużki wiatru.
// Poziomy: 1 – niski filar, 4 łopatki; 2 – wyższy, złota opaska, dwa małe wiatraczki przy płycie; 3 – jeszcze wyższy,
// druga opaska, większy wiatraczek z 6 łopatkami, trzeci mały z tyłu; 4 (mistrz) – złota obręcz i trzy krążące listki.
function skyTwWia(x0, y0, lv, anim, charge) {
  const old = SKY_TWC;
  SKY_TWC = SKY_WIA_P[SKY_WIA_PAL];
  ctx.save();
  ctx.translate(x0, y0);
  ctx.scale(SKY_TW_K, SKY_TW_K);
  skyTwWiaIn(0, 0, lv, anim, x0 * 7 + y0);
  ctx.restore();
  SKY_TWC = old;
}
function skyTwWiaIn(x, y, lv, anim, key) {
  const t = CALM ? 0 : T,
    ph = SKY_WIA_PH[lv],
    rb = 6.5,
    rt = 4.5,
    base = y - 3,
    top = base - ph - 3,
    rh = SKY_WIA_RH[lv],
    R = SKY_WIA_R[lv],
    cy = top - rh,
    a = skyWiaAngle(key, anim),
    act = CALM ? 0 : Math.min(1, anim * 2);
  skyTwSlab(x, y + 1, 10, 4, 1.8);
  if (lv >= 2) skyWiaMini(x + 4.5, y - 3, 0.85, -a * 1.3 + 1); // trzeci mały wiatraczek za filarem
  skyTwPillar(x, base, rb, rt, ph);
  if (lv >= 1) skyTwBand(x, base - 2, rb - 0.4, 2);
  if (lv >= 2) skyTwBand(x, base - ph + 3, rt + 0.6, 1.6);
  skyTwSlab(x, base - ph + 0.5, 6.5, 3.5, 1.5);
  if (lv >= 1) {
    const k = lv >= 2 ? 1.1 : 0.8;
    skyWiaMini(x - 8.5, y - 0.5, k, a * 1.3);
    skyWiaMini(x + 8.5, y - 0.5, k * 0.9, a * 1.3 + 0.8);
  }
  // złota oś
  ctx.fillStyle = "#F4C74F";
  ctx.fillRect(x - 1, cy, 1, rh);
  ctx.fillStyle = "#D9A531";
  ctx.fillRect(x, cy, 1, rh);
  // smużki wiatru z tyłu (gdy wieje)
  const gR = R + 5,
    gusts = (front) => {
      if (act <= 0) return;
      for (let i = 0; i < 3; i++) {
        const g = 3 * t + (i * 6.283) / 3;
        if (Math.sin(g + 0.5) >= 0 === front) skyWiaGust(x, cy + 2, gR + (i % 2) * 2, g, 1.1, 0.75 * act);
      }
    };
  gusts(false);
  // mistrz: tylna połowa obręczy i listki
  const ringR = R + 4,
    ringY = cy + 3,
    leaves = (front) => {
      for (let i = 0; i < 3; i++) {
        const b = 1.4 * t + 0.5 + (i * 6.283) / 3;
        if (Math.sin(b) >= 0 === front) skyWiaLeaf(x + ringR * Math.cos(b), ringY + ringR * 0.32 * Math.sin(b), 2 * t + i * 2);
      }
    };
  if (lv >= 3) {
    ctx.strokeStyle = "#F4C74F";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, ringY, ringR, ringR * 0.32, 0, Math.PI, 0);
    ctx.stroke();
    leaves(false);
  }
  skyWiaBlades(x, cy, R, a, lv >= 2 ? 6 : 4);
  gusts(true);
  if (lv >= 3) {
    ctx.strokeStyle = "#D9A531";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, ringY, ringR, ringR * 0.32, 0, 0, Math.PI);
    ctx.stroke();
    ctx.fillStyle = "#FFE9A8";
    circ(x - ringR * 0.55, ringY + ringR * 0.26, 1.1);
    leaves(true);
  }
}
// ---------- Altana ----------
// Palety Altany (6 wariantów do wyboru): s* – kolumny i płyty, b* – opaski, d* – kopuła
const SKY_ALT_P = {
  mieta: { sL: "#B4EBD3", s: "#7FD3B2", sD: "#5BB896", sDD: "#46997C", b: "#F4C74F", bD: "#D9A531", dL: "#FFC2B5", d: "#FF8F7A", dD: "#E56A5A", dDD: "#C9524A" },
  miod: { sL: "#FBE3A0", s: "#F2C766", sD: "#DBA646", sDD: "#BF8A34", b: "#FFFFFF", bD: "#E9DCCB", dL: "#B4EBD3", d: "#7FD3B2", dD: "#5BB896", dDD: "#46997C" },
  koral: { sL: "#FFC6B8", s: "#FF9E8A", sD: "#E57C6B", sDD: "#C66255", b: "#F4C74F", bD: "#D9A531", dL: "#FFFFFF", d: "#FFF4E6", dD: "#EEDCC8", dDD: "#D9C2AA" },
  szmaragd: { sL: "#7FD9A8", s: "#3FB37A", sD: "#2A945F", sDD: "#1F774B", b: "#F4C74F", bD: "#D9A531", dL: "#FFF3C4", d: "#F4C74F", dD: "#D9A531", dDD: "#B88A22" },
  morela: { sL: "#FFD2A1", s: "#FFAE5C", sD: "#EB8F3C", sDD: "#C9722A", b: "#FFFFFF", bD: "#F2E4D4", dL: "#E2F6FF", d: "#8FD0F5", dD: "#5FAEE6", dDD: "#3E8FCC" },
  kobalt: { sL: "#8DB8F5", s: "#4F8FE0", sD: "#3A74C4", sDD: "#2C5CA3", b: "#F4C74F", bD: "#D9A531", dL: "#FFE0D0", d: "#FFB89A", dD: "#F2967A", dDD: "#D9785F" },
};
let SKY_ALT_PAL = "morela";
// Wymiary wg poziomu: wysokość kolumn, promień kopuły
const SKY_ALT_CH = [10, 13, 15, 16],
  SKY_ALT_R = [8, 9, 10, 10.5];
// Latarenka na słupku przy płycie (x, y – podstawa, s – skala, gl – świecenie 0…1)
function skyAltLamp(x, y, s, gl) {
  const P = SKY_TWC,
    hy = y - 8 * s;
  ctx.fillStyle = P.sDD;
  ctx.fillRect(x - 0.5 * s, hy, 1.1 * s, 8 * s);
  if (gl > 0) {
    ctx.fillStyle = `rgba(255,226,120,${0.35 * gl})`;
    circ(x, hy - 2 * s, 4.2 * s);
  }
  ctx.fillStyle = "#D9A531";
  rr(x - 2 * s, hy - 4.2 * s, 4 * s, 4.4 * s, 0.8 * s);
  ctx.fill();
  ctx.fillStyle = gl > 0 ? "#FFF3B0" : "#FFE48A";
  ctx.fillRect(x - 1.2 * s, hy - 3.4 * s, 2.4 * s, 2.8 * s);
  ctx.fillStyle = "#F4C74F";
  ctx.beginPath();
  ctx.moveTo(x - 2.6 * s, hy - 4 * s);
  ctx.lineTo(x, hy - 6.2 * s);
  ctx.lineTo(x + 2.6 * s, hy - 4 * s);
  ctx.closePath();
  ctx.fill();
}
// Złoty dzwonek (x, y – zaczep, s – wielkość, a – wychylenie)
function skyAltBell(x, y, s, a) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.fillStyle = "#D9A531";
  ctx.fillRect(-0.4, 0, 0.8, 2);
  ctx.beginPath();
  ctx.moveTo(-0.9 * s, 2);
  ctx.quadraticCurveTo(-1.2 * s, 2 + 2.6 * s, -1.8 * s, 2 + 3.4 * s);
  ctx.lineTo(1.8 * s, 2 + 3.4 * s);
  ctx.quadraticCurveTo(1.2 * s, 2 + 2.6 * s, 0.9 * s, 2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#F4C74F";
  ctx.beginPath();
  ctx.moveTo(-0.9 * s, 2);
  ctx.quadraticCurveTo(-1.2 * s, 2 + 2.6 * s, -1.8 * s, 2 + 3.4 * s);
  ctx.lineTo(0.2 * s, 2 + 3.4 * s);
  ctx.quadraticCurveTo(0, 2 + 2 * s, 0, 2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#B88A22";
  circ(0, 2 + 3.6 * s, 0.6 * s);
  ctx.restore();
}
// Złota gwiazdka (mistrz)
function skyAltStar(x, y, r, a) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.fillStyle = "#F4C74F";
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rr2 = i % 2 ? 0.38 * r : r,
      b = (i * Math.PI) / 4;
    ctx.lineTo(rr2 * Math.cos(b), rr2 * Math.sin(b));
  }
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#FFF6CF";
  circ(0, 0, 0.3 * r);
  ctx.restore();
}
// Altana: płyta, schodek, cztery kolumny (dwie przednie, dwie tylne w cieniu), fryz, kopuła z kulą; w środku złoty dzwonek.
// W czasie fali dzwonek się kołysze, a od podstawy co chwilę rozchodzi się złoty krąg (przy CALM – nic się nie rusza).
// Poziomy: 1 – niska, gładka kopuła; 2 – wyższa, złota opaska na fryzie, dwie latarenki przy płycie, żebra kopuły;
// 3 – jeszcze wyższa, żebra złote, latarenka na szczycie kopuły, większy dzwonek, trzecia latarenka z tyłu; 4 (mistrz) – złota obręcz i trzy krążące gwiazdki.
function skyTwAlt(x0, y0, lv, anim, charge) {
  const old = SKY_TWC;
  SKY_TWC = SKY_ALT_P[SKY_ALT_PAL];
  ctx.save();
  ctx.translate(x0, y0);
  ctx.scale(SKY_TW_K, SKY_TW_K);
  skyTwAltIn(0, 0, lv, x0 * 3 + y0);
  ctx.restore();
  SKY_TWC = old;
}
function skyTwAltIn(x, y, lv, seed) {
  const P = SKY_TWC,
    wave = !CALM && typeof TD !== "undefined" && TD.mode === "wave",
    t = CALM ? 0 : T,
    ch = SKY_ALT_CH[lv],
    R = SKY_ALT_R[lv],
    fl = y - 5, // podłoga
    fy = fl - ch, // spód fryzu
    ftop = fy - 3.5, // wierzch fryzu
    cx = 6.3, // przednie kolumny
    gl = wave ? 0.6 + 0.4 * Math.sin(3 * t + seed) : 0;
  // złoty krąg od podstawy (w czasie fali)
  if (wave) {
    const p = (0.6 * t + (seed % 1)) % 1;
    ctx.strokeStyle = `rgba(244,199,79,${0.55 * (1 - p)})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(x, y - 1, 11 + 14 * p, (11 + 14 * p) * 0.4, 0, 0, 6.283);
    ctx.stroke();
  }
  skyTwSlab(x, y + 1, 11, 4, 1.8);
  if (lv >= 2) skyAltLamp(x + 5, y - 3, 0.8, gl); // trzecia latarenka za altaną
  skyTwSlab(x, y - 3, 9, 2, 1.1); // schodek
  // wnętrze w cieniu
  ctx.fillStyle = P.sDD;
  ctx.fillRect(x - cx, fy, 2 * cx, ch);
  ctx.fillStyle = "rgba(0,0,0,.12)";
  ctx.fillRect(x - cx, fy, 2 * cx, 2.5);
  // tylne kolumny
  ctx.fillStyle = P.sD;
  for (const d of [-2.8, 2.8]) ctx.fillRect(x + d - 1, fy, 2, ch);
  // dzwonek
  const sw = wave ? 0.35 * Math.sin(4 * t + seed) : 0;
  skyAltBell(x, fy, lv >= 2 ? 1.35 : 1.1, sw);
  // przednie kolumny z głowicą i bazą
  for (const d of [-cx, cx]) {
    ctx.fillStyle = P.s;
    ctx.fillRect(x + d - 1.6, fy, 3.2, ch);
    ctx.fillStyle = P.sL;
    ctx.fillRect(x + d - 1.6, fy, 1.1, ch);
    ctx.fillStyle = P.sD;
    ctx.fillRect(x + d + 0.8, fy, 0.8, ch);
    ctx.fillStyle = P.sDD;
    ctx.fillRect(x + d - 2.2, fl - 1.6, 4.4, 1.6);
    ctx.fillRect(x + d - 2.2, fy, 4.4, 1.4);
  }
  // fryz
  ctx.fillStyle = P.sD;
  rr(x - 9, ftop, 18, 3.5, 1);
  ctx.fill();
  ctx.fillStyle = P.sL;
  rr(x - 9, ftop, 18, 1.4, 0.7);
  ctx.fill();
  ctx.fillStyle = P.sDD;
  for (let xx = -7.5; xx < 7.5; xx += 3) ctx.fillRect(x + xx, ftop + 2.2, 1.4, 1);
  if (lv >= 1) {
    ctx.fillStyle = P.b;
    ctx.fillRect(x - 9, ftop + 1.4, 18, 0.9);
    ctx.fillStyle = P.bD;
    ctx.fillRect(x + 3, ftop + 1.4, 6, 0.9);
  }
  // przednie latarenki przy płycie
  if (lv >= 1) {
    const k = lv >= 2 ? 1.05 : 0.8;
    skyAltLamp(x - 10, y - 0.5, k, gl);
    skyAltLamp(x + 10, y - 0.5, k * 0.9, gl);
  }
  // mistrz: tylna połowa obręczy i gwiazdki
  const ringR = R + 5,
    ringY = ftop - 0.4 * R,
    stars = (front) => {
      for (let i = 0; i < 3; i++) {
        const b = 1.4 * t + 0.5 + (i * 6.283) / 3;
        if (Math.sin(b) >= 0 === front) skyAltStar(x + ringR * Math.cos(b), ringY + ringR * 0.32 * Math.sin(b), 2.4, 2 * t + i);
      }
    };
  if (lv >= 3) {
    ctx.strokeStyle = "#F4C74F";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, ringY, ringR, ringR * 0.32, 0, Math.PI, 0);
    ctx.stroke();
    stars(false);
  }
  // kopuła
  const Ry = 0.85 * R,
    dome = () => {
      ctx.beginPath();
      ctx.ellipse(x, ftop, R, Ry, 0, Math.PI, 0);
      ctx.closePath();
    };
  ctx.fillStyle = P.d;
  dome();
  ctx.fill();
  ctx.save();
  dome();
  ctx.clip();
  ctx.fillStyle = P.dD;
  ctx.beginPath();
  ctx.ellipse(x + 0.45 * R, ftop, 0.75 * R, Ry + 1, 0, 0, 6.283);
  ctx.fill();
  ctx.fillStyle = P.dL;
  ctx.beginPath();
  ctx.ellipse(x - 0.5 * R, ftop - 0.25 * Ry, 0.22 * R, 0.55 * Ry, 0.35, 0, 6.283);
  ctx.fill();
  if (lv >= 1) {
    // żebra
    ctx.strokeStyle = lv >= 2 ? "#F4C74F" : P.dDD;
    ctx.lineWidth = 0.9;
    for (const k of [-0.55, 0, 0.55]) {
      ctx.beginPath();
      ctx.ellipse(x, ftop, Math.abs(k) * R + 0.01, Ry, 0, k < 0 ? Math.PI : 1.5 * Math.PI, k < 0 ? 1.5 * Math.PI : 2 * Math.PI);
      ctx.stroke();
    }
  }
  ctx.restore();
  ctx.fillStyle = P.dDD;
  ctx.fillRect(x - R, ftop - 0.8, 2 * R, 0.8);
  // szczyt: latarenka (od 3. poziomu) i złota kula
  let ty = ftop - Ry;
  if (lv >= 2) {
    ctx.fillStyle = P.sD;
    ctx.fillRect(x - 2.4, ty - 4, 4.8, 4.4);
    ctx.fillStyle = P.sL;
    ctx.fillRect(x - 2.4, ty - 4, 1.4, 4.4);
    ctx.fillStyle = gl > 0 ? "#FFF3B0" : "#FFE48A";
    ctx.fillRect(x - 0.7, ty - 3.2, 1.6, 2.6);
    ctx.fillStyle = P.dD;
    ctx.beginPath();
    ctx.ellipse(x, ty - 4, 3, 2.2, 0, Math.PI, 0);
    ctx.fill();
    ty -= 6;
  }
  ctx.fillStyle = "#D9A531";
  ctx.fillRect(x - 0.4, ty - 2.5, 0.9, 2.5);
  ctx.fillStyle = "#D9A531";
  circ(x, ty - 3.2, 1.6);
  ctx.fillStyle = "#F4C74F";
  circ(x - 0.3, ty - 3.5, 1.2);
  ctx.fillStyle = "#FFF3C4";
  circ(x - 0.7, ty - 3.9, 0.45);
  if (lv >= 3) {
    ctx.strokeStyle = "#D9A531";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, ringY, ringR, ringR * 0.32, 0, 0, Math.PI);
    ctx.stroke();
    ctx.fillStyle = "#FFE9A8";
    circ(x - ringR * 0.55, ringY + ringR * 0.26, 1.1);
    stars(true);
  }
}
// ---------- Podmuch ----------
// Palety Podmuchu (4 warianty do wyboru): s* – filar i płyty, b* – opaski, d* – bęben na głowicy; tuba zawsze złota
const SKY_POD_P = {
  mieta: { sL: "#B4EBD3", s: "#7FD3B2", sD: "#5BB896", sDD: "#46997C", b: "#F4C74F", bD: "#D9A531", dL: "#FFFFFF", d: "#FFF4E6", dD: "#EEDCC8" },
  szmaragd: { sL: "#7FD9A8", s: "#3FB37A", sD: "#2A945F", sDD: "#1F774B", b: "#FFFFFF", bD: "#E2EDE6", dL: "#FFE0D0", d: "#FFB89A", dD: "#F2967A" },
  kobalt: { sL: "#8DB8F5", s: "#4F8FE0", sD: "#3A74C4", sDD: "#2C5CA3", b: "#F4C74F", bD: "#D9A531", dL: "#FFFFFF", d: "#E2F6FF", dD: "#B9DDF2" },
  fuksja: { sL: "#F59AD8", s: "#E45BBE", sD: "#C7409F", sDD: "#A33083", b: "#F4C74F", bD: "#D9A531", dL: "#FFFFFF", d: "#FFF4E6", dD: "#EEDCC8" },
};
let SKY_POD_PAL = "fuksja";
// Wymiary wg poziomu: wysokość filara, długość tuby, pół wysokości wylotu tuby
const SKY_POD_PH = [9, 12, 15, 16],
  SKY_POD_L = [11, 12, 14, 15],
  SKY_POD_B = [4, 4.5, 5.5, 6];
// Puszysty obłoczek (x, y – dół, s – skala)
function skyPodPuff(x, y, s) {
  ctx.fillStyle = "#DCE6FA";
  ell(x + 0.6 * s, y - 2 * s, 4.4 * s, 2.2 * s);
  ctx.fillStyle = "#FFFFFF";
  circ(x - 1.8 * s, y - 2.4 * s, 2 * s);
  circ(x + 0.6 * s, y - 3.4 * s, 2.5 * s);
  circ(x + 2.8 * s, y - 2.2 * s, 1.7 * s);
  ctx.fillStyle = "#DCE6FA";
  ctx.fillRect(x - 3.4 * s, y - 1.2 * s, 7.6 * s, 1.2 * s);
}
// Piórko niesione wiatrem (mistrz)
function skyPodFeather(x, y, a) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.fillStyle = "#FFFFFF";
  ell(0, 0, 3, 1.2);
  ctx.fillStyle = "#C9D8F5";
  ell(0.4, 0.45, 2.4, 0.55);
  ctx.fillStyle = "#D9A531";
  ctx.fillRect(-3.6, -0.25, 3.4, 0.5);
  ctx.restore();
}
// Złota tuba (róg wiatru) wychodząca w prawo z bębna: x, cy – środek bębna, L – długość, hb – pół wysokości wylotu
function skyPodHorn(x, cy, L, hb) {
  const x1 = x + 2,
    x2 = x + L,
    y2 = cy - 1.5;
  ctx.fillStyle = "#D9A531";
  ctx.beginPath();
  ctx.moveTo(x1, cy - 1.7);
  ctx.quadraticCurveTo(x + 0.6 * L, cy - 1.6, x2, y2 - hb);
  ctx.lineTo(x2, y2 + hb);
  ctx.quadraticCurveTo(x + 0.6 * L, cy + 1.6, x1, cy + 1.7);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#F4C74F";
  ctx.beginPath();
  ctx.moveTo(x1, cy - 1.7);
  ctx.quadraticCurveTo(x + 0.6 * L, cy - 1.6, x2, y2 - hb);
  ctx.lineTo(x2, y2 - 0.2 * hb);
  ctx.quadraticCurveTo(x + 0.6 * L, cy - 0.2, x1, cy + 0.2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#FFF3C4";
  ctx.fillRect(x + 0.35 * L, cy - 1.3, 0.3 * L, 0.6);
  // złote okucie i wylot (ciemne wnętrze)
  ctx.fillStyle = "#B88A22";
  ell(x2, y2, 1.9, hb + 0.6);
  ctx.fillStyle = "#6E5418";
  ell(x2 + 0.4, y2, 1.1, hb - 0.6);
}
// Podmuch: fuksjowy filar (paleta SKY_POD_PAL), na głowicy jasny bęben ze złotą tubą zwróconą w stronę ostatniego celu.
// Ładowanie – bęben się nadyma; strzał – tuba odskakuje, z wylotu wylatuje obłoczek i białe łuki wiatru.
// Poziomy: 1 – niski filar, krótka tuba; 2 – wyższy, złota opaska, dwa obłoczki przy płycie; 3 – jeszcze wyższy,
// druga opaska, dłuższa tuba z szerszym wylotem, trzeci obłoczek z tyłu; 4 (mistrz) – złota obręcz i trzy krążące piórka.
function skyTwPod(x0, y0, lv, anim, charge, w) {
  const old = SKY_TWC;
  SKY_TWC = SKY_POD_P[SKY_POD_PAL];
  ctx.save();
  ctx.translate(x0, y0);
  ctx.scale(SKY_TW_K, SKY_TW_K);
  skyTwPodIn(0, 0, lv, anim, charge, w && w.aim != null ? w.aim : 0, x0 * 5 + y0);
  ctx.restore();
  SKY_TWC = old;
}
function skyTwPodIn(x, y, lv, anim, charge, aim, seed) {
  const P = SKY_TWC,
    t = CALM ? 0 : T,
    ph = SKY_POD_PH[lv],
    rb = 6.5,
    rt = 4.5,
    base = y - 3,
    top = base - ph - 3,
    dR = 5.4 * (1 + 0.1 * charge), // bęben nadyma się przy ładowaniu
    cy = top - 5,
    dir = Math.cos(aim) < 0 ? -1 : 1,
    tilt = Math.max(-0.35, Math.min(0.35, Math.sin(aim) * 0.5)),
    L = SKY_POD_L[lv] - 1.5 * anim, // odrzut tuby przy strzale
    hb = SKY_POD_B[lv],
    bob = (i) => (CALM ? 0 : 0.6 * Math.sin(1.5 * t + i * 2 + seed));
  skyTwSlab(x, y + 1, 10, 4, 1.8);
  if (lv >= 2) skyPodPuff(x + 4.5, y - 4 + bob(2), 0.75); // trzeci obłoczek za filarem
  skyTwPillar(x, base, rb, rt, ph);
  if (lv >= 1) skyTwBand(x, base - 2, rb - 0.4, 2);
  if (lv >= 2) skyTwBand(x, base - ph + 3, rt + 0.6, 1.6);
  skyTwSlab(x, base - ph + 0.5, 6.5, 3.5, 1.5);
  if (lv >= 1) {
    const k = lv >= 2 ? 1 : 0.8;
    skyPodPuff(x - 9, y + 0.5 + bob(0), k);
    skyPodPuff(x + 9.5, y + 0.5 + bob(1), k * 0.85);
  }
  // mistrz: tylna połowa obręczy i piórka
  const ringR = 14,
    ringY = cy + 2,
    feathers = (front) => {
      for (let i = 0; i < 3; i++) {
        const b = 1.4 * t + 0.5 + (i * 6.283) / 3;
        if (Math.sin(b) >= 0 === front) skyPodFeather(x + ringR * Math.cos(b), ringY + ringR * 0.32 * Math.sin(b), b + 1.6 + 0.4 * Math.sin(3 * t + i));
      }
    };
  if (lv >= 3) {
    ctx.strokeStyle = "#F4C74F";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, ringY, ringR, ringR * 0.32, 0, Math.PI, 0);
    ctx.stroke();
    feathers(false);
  }
  // złota podpórka bębna
  ctx.fillStyle = "#D9A531";
  ctx.fillRect(x - 2.2, top - 1, 4.4, 2);
  ctx.fillStyle = "#F4C74F";
  ctx.fillRect(x - 2.2, top - 1, 2, 2);
  // tuba i bęben (obrócone w stronę celu)
  ctx.save();
  ctx.translate(x, cy);
  ctx.scale(dir, 1);
  ctx.rotate(dir * tilt);
  skyPodHorn(0, 0, L, hb);
  // wiatr z wylotu po strzale
  if (anim > 0 && !CALM) {
    const p = 1 - anim,
      mx = L + 1.5;
    ctx.strokeStyle = `rgba(255,255,255,${0.9 * anim})`;
    ctx.lineWidth = 1.4;
    ctx.lineCap = "round";
    for (let i = 0; i < 3; i++) {
      const r = hb + 4 * p + 2 * i;
      ctx.beginPath();
      ctx.ellipse(mx + 2.5 * i + 4 * p - 3, -1.5, r * 0.45, r, 0, -1.1, 1.1);
      ctx.stroke();
    }
    ctx.lineCap = "butt";
    ctx.fillStyle = `rgba(255,255,255,${0.85 * anim})`;
    circ(mx + 1 + 5 * p, -1.5, 2 + 1.5 * p);
    circ(mx + 3 + 7 * p, -3.5, 1.4 + 1.2 * p);
  }
  ctx.restore();
  // bęben
  ctx.fillStyle = P.dD;
  circ(x, cy, dR);
  ctx.fillStyle = P.d;
  circ(x - 0.5, cy - 0.5, dR - 0.8);
  ctx.fillStyle = P.dL;
  ell(x - 1.6, cy - 1.7, 1.5, 1);
  // złota obręcz bębna i nit
  ctx.fillStyle = "#D9A531";
  ctx.fillRect(x - dR, cy + 0.6, 2 * dR, 1.1);
  ctx.fillStyle = "#F4C74F";
  ctx.fillRect(x - dR, cy + 0.6, dR, 1.1);
  ctx.fillStyle = "#F4C74F";
  circ(x, cy - dR - 0.6, 1.1);
  // wciągane powietrze przy ładowaniu
  if (charge > 0 && !CALM) {
    ctx.strokeStyle = `rgba(255,255,255,${0.7 * charge})`;
    ctx.lineWidth = 1.1;
    for (let i = 0; i < 2; i++) {
      const r = dR + 5 - 4 * charge + i * 2;
      ctx.beginPath();
      ctx.arc(x, cy, r, 3.6 + i * 1.6, 4.4 + i * 1.6);
      ctx.stroke();
    }
  }
  if (lv >= 3) {
    ctx.strokeStyle = "#D9A531";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, ringY, ringR, ringR * 0.32, 0, 0, Math.PI);
    ctx.stroke();
    ctx.fillStyle = "#FFE9A8";
    circ(x - ringR * 0.55, ringY + ringR * 0.26, 1.1);
    feathers(true);
  }
}
// Rysunki wież lokacji (klucz wieży → funkcja); brak klucza = zastępczy rysunek ze starej wieży (TD_SKY_LOOK w 24c)
const SKY_TW_K = 1.25; // powiększenie wież lokacji
const SKY_TW = { kry: skyTwKry, grom: skyTwGrom, wia: skyTwWia, alt: skyTwAlt, pod: skyTwPod };
