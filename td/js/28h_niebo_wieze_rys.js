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
// Rysunki wież lokacji (klucz wieży → funkcja); brak klucza = zastępczy rysunek ze starej wieży (TD_SKY_LOOK w 24c)
const SKY_TW_K = 1.25; // powiększenie wież lokacji
const SKY_TW = { kry: skyTwKry };
