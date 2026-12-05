// 26h_podwodna_prozur.js — Podwodna twierdza, część 8: wygląd mapy „Podwodny Skarb Prozura” (pole look: "pz" w TD_LEVELS).
// Płaska grafika bez cieni, wzorowana na referencji: malowany obraz z wrakiem (35% krycia), animowana poświata z góry
// i miękkie pasma światła (gradienty, bez kresek); fioletowe podesty ze złotym piaskiem, kapiącym brzegiem i wyrytymi spiralami (tdPzIsle),
// złote kręgi pod wieże (tdPzPad), złote kryształy (tdPzCrys), flaga z muszlą (tdPzFlag), łuk z latarniami i złotym kryształem
// zamiast zwykłego serca twierdzy (tdPzBase), piaszczyste dno z koralami (tdPzFloor), gęste ozdoby podestów (tdPzDeco, tdPzFace).
// Wołane z tdBG (26), tdDrawStatic/tdDeco/tdBase (26a) i drawTD (26c), gdy TD.L.look === "pz".
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).

const PZ = {
  far: "#24479C", // dalekie skały
  farL: "#2B55AC",
  mid: "#1B3683", // bliższe skały
  midL: "#22418F",
  // złoto lekko przygaszone (wcześniej zbyt intensywne)
  gold: "#E3B862",
  goldL: "#F3D79C",
  goldDD: "#A27A46",
  goldD: "#C49552",
  top: "#E9C377", // wierzch podestu
  swirl: "#664A94", // wzory wyryte w skale
  // mosiężne okucia i kamień łuku serca (łuk zostaje kamienny, mimo mosiężnych wież)
  arch: "#BEB4A8",
  archL: "#DDD5CA",
  archD: "#958A7E",
  // kryształy (ozdoby i serce twierdzy): ciemna i jasna ściana, środek, blask, poświata (rgb)
  cD: "#C49552",
  c: "#E3B862",
  cM: "#E2B25C",
  cL: "#F3D79C",
  cHi: "#FFF8DC",
  cG: "255,228,140",
  // krąg pod wieżę: cień, brzeg, płyta, wnętrze, romb (ciemny/jasny), poświata (rgb)
  padDD: "#A27A46",
  padD: "#C49552",
  pad: "#E3B862",
  padIn: "#F4E0AE",
  padHi: "#FFF6D2",
  padG: "255,240,180",
  // tło: poświata z góry, pasma światła, rybki, przygaszone boki (rgb), dalsza wydma, wnętrze łuku
  glow: "200,245,255",
  glow2: "140,220,255",
  glowK: 1,
  ray: "185,235,255",
  fish: "#D9B25E",
  fishL: "#F1D592",
  side: "14,24,78",
  far: "#3B4A9A",
  in1: "#2A3784",
  in2: "#3B4FA6",
};
const PZ0 = Object.assign({}, PZ);
function tdPzOn() {
  return !!(TD.L && TD.L.look === "pz");
}
// Bogaty wygląd (podesty ze wzorami, gęste ozdoby, poświata, rybki, łuk z latarniami) – na wszystkich mapach twierdzy;
// Prozur ma do tego swoje pirackie dodatki (deski, chodniki, flaga, monety) – tdPzOn
function tdRich() {
  return !!TD.L;
}
// Kolory bogatego wyglądu dla mapy i (wołane z tdPal w 24): Prozur – złoto (PZ0), inne mapy – z własnej palety TDC
// (wierzch podestu = nalot crust, łuk i kręgi = kamień stone, kryształy = crys) i drobne różnice z TD_LOOK
const TD_LOOK = [
  // Rafa koralowa – różowe rybki
  { fish: "#F59BBE", fishL: "#FFD3E4" },
  // Stare ruiny – złote rybki, ciepła poświata
  { fish: "#E0B45E", fishL: "#F6DCA0", glow: "255,240,205", glow2: "255,215,160", ray: "255,236,200" },
  // Głębina – świecące turkusowe rybki, słabsza poświata
  { fish: "#6FD8EC", fishL: "#C8F6FF", glowK: 0.7, glow: "170,235,255", glow2: "110,190,250" },
  // Las wodorostów – żółtozielone rybki, zielonkawe światło
  { fish: "#C9DE6E", fishL: "#EFF8B4", glow: "215,255,225", glow2: "150,230,190", ray: "205,250,215" },
  // Rów krakena – czerwone rybki, mroczna różowa poświata
  { fish: "#E8869E", fishL: "#FFC6D4", glowK: 0.6, glow: "240,200,255", glow2: "190,150,240", ray: "225,200,255" },
];
function tdLookPal(i) {
  Object.assign(PZ, PZ0);
  if (TD_LEVELS[i] && TD_LEVELS[i].look === "pz") return;
  const m = (a, b, u) => glMixAny(a, b, u),
    rgb = (c) => m(c, c, 0).slice(4, -1);
  Object.assign(PZ, {
    gold: TDC.crust,
    goldL: TDC.crustL,
    goldD: TDC.crustD,
    goldDD: m(TDC.crustD, TDC.rockDD, 0.35),
    top: m(TDC.crust, TDC.crustL, 0.28),
    swirl: TDC.rockD,
    arch: TDC.stone,
    archL: TDC.stoneL,
    archD: TDC.stoneD,
    cD: TDC.crysD,
    c: TDC.crys,
    cM: m(TDC.crys, TDC.crysD, 0.4),
    cL: TDC.crysL,
    cHi: "#F4FDFF",
    cG: rgb(TDC.crys),
    padDD: m(TDC.stoneD, TDC.rockDD, 0.4),
    padD: TDC.stoneD,
    pad: TDC.stone,
    padIn: TDC.stoneL,
    padHi: TDC.crysL,
    padG: rgb(TDC.crysL),
    side: rgb(m(TDC.sky3, "#000000", 0.25)),
    far: TDC.rockD,
    in1: TDC.wall,
    in2: TDC.wallBL,
  }, TD_LOOK[i] || {});
}

// ---------- tło ----------
// Tło tylko malowane: obraz z referencji (TD.L.bg) w 35% krycia, na nim animowana poświata z powierzchni i pasma światła
function tdPzBG() {
  const f = tdTf(),
    g = ctx.createLinearGradient(0, 0, 0, VH);
  g.addColorStop(0, "#2D6FC2");
  g.addColorStop(0.3, "#2153A6");
  g.addColorStop(0.7, "#183B86");
  g.addColorStop(1, "#122A68");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VW, VH);
  tdBgPic(0.35); // malowany obrazek z wrakiem (26) – 35% krycia jak na innych mapach, pod nim gradient wody
  tdPzLight(f);
}
// Poświata, pasma światła, rybki i przygaszone boki – na tle każdej mapy (tdBG w 26)
function tdPzLight(f) {
  tdPzGlow(f);
  ctx.save();
  ctx.translate(f.mx, f.my);
  ctx.scale(f.sc, f.sc);
  tdPzRays(f);
  tdPzFish(f);
  ctx.restore();
  tdPzSides(f);
}
// Przygaszone boki tła (same tło – podesty rysują się później i zostają jasne)
function tdPzSides(f) {
  const w = f.mx + 96 * f.sc;
  for (const left of [true, false]) {
    const g = ctx.createLinearGradient(left ? 0 : VW, 0, left ? w : VW - w, 0);
    g.addColorStop(0, `rgba(${PZ.side},.5)`);
    g.addColorStop(0.55, `rgba(${PZ.side},.18)`);
    g.addColorStop(1, `rgba(${PZ.side},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(left ? 0 : VW - w, 0, w, VH);
  }
}
// Ławica złotych rybek w tle: płynie powoli w poprzek mapy, rybki lekko falują
function tdPzFish(f) {
  const x0 = -f.mx / f.sc - 60,
    span = TD_W + (2 * f.mx) / f.sc + 160;
  for (const [y, sp, ph, dir] of [
    [176, 9, 0, 1],
    [402, 7, 0.55, -1],
  ]) {
    const head = x0 + ((((T * sp) / span + ph) % 1) * span),
      hx = dir > 0 ? head : x0 + span - (head - x0);
    for (let i = 0; i < 9; i++) {
      const fx = hx - dir * (10 * (i % 3) + 15 * Math.floor(i / 3)) + 3 * Math.sin(1.3 * i),
        fy = y + 9 * ((i % 3) - 1) + 3 * Math.sin(0.9 * T + i),
        s = 0.8 + 0.25 * ((i * 7) % 3) / 2;
      ctx.save();
      ctx.translate(fx, fy);
      ctx.scale(dir * s, s);
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = PZ.fish;
      ell(0, 0, 4.5, 2.2);
      ctx.beginPath();
      ctx.moveTo(-3.5, 0);
      ctx.lineTo(-7.5, -2.6 + 0.8 * Math.sin(8 * T + i));
      ctx.lineTo(-7.5, 2.6 + 0.8 * Math.sin(8 * T + i));
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = PZ.fishL;
      ell(0.8, -0.6, 2.6, 0.9);
      ctx.restore();
    }
  }
  ctx.globalAlpha = 1;
}
// Poświata pod powierzchnią („luna” z góry): miękki, oddychający blask i jaśniejsze jądro, lekko wędrujące
function tdPzGlow(f) {
  const m = CALM ? 0 : 1,
    cx = f.mx + f.sc * (190 + m * 14 * Math.sin(0.09 * T)),
    br = 1 + m * 0.12 * Math.sin(0.6 * T) + m * 0.05 * Math.sin(1.7 * T),
    R = f.sc * 330 * br;
  ctx.save();
  ctx.scale(1, 0.62); // spłaszczona – jak światło rozlane pod taflą
  const g = ctx.createRadialGradient(cx, 0, 0, cx, 0, R);
  const k = PZ.glowK;
  g.addColorStop(0, `rgba(${PZ.glow},${0.75 * k})`);
  g.addColorStop(0.18, `rgba(${PZ.glow2},${0.5 * k})`);
  g.addColorStop(0.5, `rgba(${PZ.glow2},${0.18 * k})`);
  g.addColorStop(1, `rgba(${PZ.glow2},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(cx - R, 0, 2 * R, R);
  ctx.restore();
  // drgające jasne plamki tafli
  if (m)
    for (let i = 0; i < 5; i++) {
      const x = cx + f.sc * (-90 + 45 * i + 10 * Math.sin(0.7 * T + 2 * i)),
        a = 0.12 + 0.1 * Math.sin(1.3 * T + 1.7 * i),
        rx = f.sc * (26 + 8 * Math.sin(0.9 * T + i));
      const gg = ctx.createRadialGradient(x, 0, 0, x, 0, rx);
      gg.addColorStop(0, `rgba(235,252,255,${a})`);
      gg.addColorStop(1, "rgba(235,252,255,0)");
      ctx.fillStyle = gg;
      ctx.fillRect(x - rx, 0, 2 * rx, rx);
    }
}
// Pasma światła: szerokie, miękkie klinki z poświaty – gradient do zera, bez ostrych kresek; wolno się kołyszą i oddychają
function tdPzRays(f) {
  const m = CALM ? 0 : 1,
    sx = 190 + m * 14 * Math.sin(0.09 * T),
    sy = -f.my / f.sc - 90,
    H = 520;
  for (let i = 0; i < 7; i++) {
    const ang = -0.48 + 0.16 * i + m * 0.04 * Math.sin(0.17 * T + 1.7 * i),
      wd = 0.045 + 0.03 * ((i * 7) % 3) + m * 0.01 * Math.sin(0.4 * T + i),
      a = 0.12 + 0.04 * ((i * 5) % 3) + m * 0.06 * Math.sin(0.45 * T + 2.3 * i),
      L = (H - sy) / Math.cos(ang),
      g = ctx.createLinearGradient(0, sy, 0, H);
    g.addColorStop(0, `rgba(${PZ.ray},${a * PZ.glowK})`);
    g.addColorStop(0.5, `rgba(${PZ.ray},${a * 0.4 * PZ.glowK})`);
    g.addColorStop(1, `rgba(${PZ.ray},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(sx + Math.sin(ang) * 14, sy);
    ctx.lineTo(sx + Math.sin(ang - wd) * L, H);
    ctx.lineTo(sx + Math.sin(ang + wd) * L, H);
    ctx.closePath();
    ctx.fill();
  }
}
// ---------- podesty ----------
// Wyspa: fioletowa skała z jaśniejszą lewą ścianą i ciemniejszym spodem, złoty piasek na wierzchu z kapiącym brzegiem, spirale na ścianie
function tdPzIsle(t) {
  const n = t.bot.length,
    top = t.top || 0,
    lip = t.y + 5 + top,
    small = t.w < 60;
  ctx.fillStyle = TDC.rock;
  ctx.beginPath();
  ctx.moveTo(t.x + 2, t.y);
  ctx.lineTo(t.x + t.w - 2, t.y);
  for (let i = n - 1; i >= 0; i--) ctx.lineTo(t.bot[i][0], t.bot[i][1]);
  ctx.closePath();
  ctx.fill();
  // ciemniejszy pas przy poszarpanym spodzie
  ctx.fillStyle = TDC.rockD;
  ctx.beginPath();
  for (let i = 0; i < n; i++) ctx.lineTo(t.bot[i][0], t.bot[i][1]);
  for (let i = n - 1; i >= 0; i--) {
    const [bx, by] = t.bot[i];
    ctx.lineTo(bx, Math.max(lip + 6, by - (small ? 4 : 6) - (i % 2) * 2));
  }
  ctx.closePath();
  ctx.fill();
  // jaśniejsza lewa ściana
  const e = Math.max(1, Math.floor(0.22 * n));
  ctx.fillStyle = TDC.rockL;
  ctx.beginPath();
  ctx.moveTo(t.x + 2, lip);
  ctx.lineTo(t.bot[e][0], lip);
  ctx.lineTo(t.bot[e][0] - 4, t.bot[e][1] - 9);
  for (let i = e - 1; i >= 0; i--) ctx.lineTo(t.bot[i][0] + (i ? 0 : 2), t.bot[i][1] - (i ? 7 : 2));
  ctx.closePath();
  ctx.fill();
  // wzory wyryte w skale: spirale różnej wielkości i w obie strony, co któreś miejsce – odcisk muszli albo trzy kropki
  // (miejsca co 74 px – tdScene w 26 omija je przy ozdobach ściany)
  if (!small) {
    ctx.strokeStyle = PZ.swirl;
    ctx.fillStyle = PZ.swirl;
    ctx.lineCap = "round";
    let i = 0;
    for (let x = t.x + 38; x < t.x + t.w - 24; x += 74, i++) {
      if (x < 12 || x > TD_W - 12) continue;
      const h = Math.abs(Math.sin(1.7 * x + 3.1 * t.y)),
        cy = lip + 15 + 3 * h,
        kind = (i + Math.floor(t.y / 50)) % 5;
      if (kind === 2) tdPzFossil(x, cy, 0.8 + 0.3 * h);
      else if (kind === 4) for (let k = 0; k < 3; k++) circ(x - 5 + 5 * k, cy + (k === 1 ? -2 : 1), 1.4 + 0.4 * (k === 1));
      else tdPzSwirl(x, cy, 0.7 + 0.45 * h, i % 2 ? -1 : 1, 6.28 * h);
    }
  }
  // złoty piasek: ciemniejszy spód brzegu, krople, wierzch i jasna krawędź
  const drop = (col, dy) => {
    ctx.fillStyle = col;
    rr(t.x - 4, t.y - 4 + dy, t.w + 8, 9 + top, 7);
    ctx.fill();
    for (let x = t.x - 2, i = 0; x < t.x + t.w; x += 7, i++) circ(x + 3.5, lip + dy, 3.4 + (i % 3 === 0 ? 1.5 : 0));
    for (const [x, h] of t.drips) {
      rr(x, lip + dy - 2, 5.5, 0.55 * h + 4, 2.75);
      ctx.fill();
    }
  };
  drop(PZ.goldD, 2.5);
  drop(PZ.gold, 0);
  // jaśniejszy wierzch (płaszczyzna, po której idzie trasa)
  ctx.fillStyle = PZ.top;
  rr(t.x - 1, t.y - 2, t.w + 2, top + 1, 6);
  ctx.fill();
  ctx.fillStyle = PZ.goldL;
  rr(t.x, t.y - 4, t.w, 3.2, 1.6);
  ctx.fill();
  // ziarenka piasku
  ctx.fillStyle = PZ.goldD;
  for (const [x, h] of t.tufts) circ(x, t.y + 2 + (h * 3) % top, 0.9);
  // kępki mchu zwisające z końców skały
  if (t.ends && t.endL) tdFrondTuft(t.x + 1, t.y + 2, 0.7, -1, 1);
  if (t.ends && t.endR) tdFrondTuft(t.x + t.w - 1, t.y + 2, 0.7, 1, 1);
}
// Spirala wyryta w skale (dir – kierunek skrętu, rot – obrót początku)
function tdPzSwirl(x, y, s, dir, rot) {
  ctx.lineWidth = 1.6 + 0.5 * s;
  ctx.beginPath();
  for (let a = 0; a < 4.2 * Math.PI; a += 0.25) {
    const rad = (0.8 + 0.5 * a) * s;
    ctx.lineTo(x + Math.cos(dir * a + rot) * rad, y + Math.sin(dir * a + rot) * rad * 0.9);
  }
  ctx.stroke();
}
// Odcisk muszli w skale: wachlarz żeberek
function tdPzFossil(x, y, s) {
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x - 7 * s, y + 3 * s);
  ctx.quadraticCurveTo(x, y - 10 * s, x + 7 * s, y + 3 * s);
  ctx.closePath();
  ctx.stroke();
  for (const a of [-0.6, -0.2, 0.2, 0.6]) {
    ctx.beginPath();
    ctx.moveTo(x, y + 4 * s);
    ctx.lineTo(x + Math.sin(a) * 7 * s, y + 3 * s - Math.cos(a) * 7 * s);
    ctx.stroke();
  }
}
// Zejście między piętrami: skalna kolumna pod stopniami (stopnie rysuje trasa w tdDrawStatic)
function tdPzRamp(x, y0, y1) {
  ctx.fillStyle = TDC.rockD;
  rr(x - 20, y0 - 4, 40, y1 - y0 + 34, 10);
  ctx.fill();
  ctx.fillStyle = TDC.rock;
  rr(x - 20, y0 - 4, 32, y1 - y0 + 30, 10);
  ctx.fill();
  ctx.fillStyle = TDC.rockL;
  rr(x - 20, y0 - 4, 7, y1 - y0 + 28, 4);
  ctx.fill();
}
// Krąg pod wieżę: złota płyta z pierścieniem i świecącym rombem
function tdPzPad(x, y) {
  ctx.fillStyle = PZ.padDD;
  ell(x, y + 2, 15.5, 6.8);
  ctx.fillStyle = PZ.padD;
  ell(x, y + 0.6, 15.5, 6.4);
  ctx.fillStyle = PZ.pad;
  ell(x, y - 0.4, 13.5, 5.4);
  ctx.fillStyle = PZ.padD;
  ell(x, y - 0.4, 10, 3.9);
  ctx.fillStyle = PZ.padIn;
  ell(x, y - 0.6, 8.4, 3.2);
  const g = ctx.createRadialGradient(x, y - 0.6, 0, x, y - 0.6, 9);
  g.addColorStop(0, `rgba(${PZ.padG},.9)`);
  g.addColorStop(1, `rgba(${PZ.padG},0)`);
  ctx.fillStyle = g;
  ell(x, y - 0.6, 9, 3.6);
  ctx.fillStyle = PZ.padD;
  ctx.beginPath();
  ctx.moveTo(x, y - 2.8);
  ctx.lineTo(x + 4.5, y - 0.6);
  ctx.lineTo(x, y + 1.6);
  ctx.lineTo(x - 4.5, y - 0.6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PZ.padHi;
  ctx.beginPath();
  ctx.moveTo(x, y - 2);
  ctx.lineTo(x + 2.6, y - 0.6);
  ctx.lineTo(x, y + 0.8);
  ctx.lineTo(x - 2.6, y - 0.6);
  ctx.closePath();
  ctx.fill();
}
// Złoty kryształ z miękką poświatą
function tdPzCrys(x, y, s) {
  const g = ctx.createRadialGradient(x, y - 9 * s, 0, x, y - 9 * s, 20 * s);
  g.addColorStop(0, `rgba(${PZ.cG},.5)`);
  g.addColorStop(1, `rgba(${PZ.cG},0)`);
  ctx.fillStyle = g;
  circ(x, y - 9 * s, 20 * s);
  const shard = (dx, h, w, rot, c1, c2) => {
    ctx.save();
    ctx.translate(x + dx * s, y);
    ctx.rotate(rot);
    ctx.fillStyle = c1;
    ctx.beginPath();
    ctx.moveTo(-w * s, 0);
    ctx.lineTo(-w * s, -h * s * 0.72);
    ctx.lineTo(0, -h * s);
    ctx.lineTo(0, 0);
    ctx.fill();
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -h * s);
    ctx.lineTo(w * s, -h * s * 0.72);
    ctx.lineTo(w * s, 0);
    ctx.fill();
    ctx.restore();
  };
  shard(-5, 10, 3, -0.4, PZ.cD, PZ.c);
  shard(5, 9, 3, 0.42, PZ.cD, PZ.c);
  shard(0, 16, 3.8, 0, PZ.cM, PZ.cL);
  ctx.fillStyle = PZ.cHi;
  ctx.beginPath();
  ctx.moveTo(0.6 * s + x, y - 13 * s);
  ctx.lineTo(2 * s + x, y - 10 * s);
  ctx.lineTo(0.6 * s + x, y - 5 * s);
  ctx.fill();
}

// ---------- flaga z muszlą na maszcie ----------
function tdPzFlag() {
  const L = TD.L;
  if (!L.flag) return;
  const [x, y] = L.flag;
  // liny do podestu
  ctx.strokeStyle = "#7B5A48";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(x, y - 78);
  ctx.lineTo(x - 26, y - 4);
  ctx.moveTo(x, y - 78);
  ctx.lineTo(x + 18, y - 4);
  ctx.stroke();
  // maszt
  ctx.fillStyle = "#6E4632";
  rr(x - 3.5, y - 92, 7, 94, 3);
  ctx.fill();
  ctx.fillStyle = "#8E5E42";
  rr(x - 3.5, y - 92, 3, 94, 1.5);
  ctx.fill();
  ctx.fillStyle = "#5A3828";
  rr(x - 5, y - 96, 10, 6, 2);
  ctx.fill();
  // reja
  ctx.save();
  ctx.translate(x, y - 80);
  ctx.rotate(0.12);
  ctx.fillStyle = "#6E4632";
  rr(-34, -3, 66, 6, 3);
  ctx.fill();
  ctx.fillStyle = "#8E5E42";
  rr(-34, -3, 66, 2.2, 1.1);
  ctx.fill();
  // płócienna flaga z postrzępionym dołem
  const ragged = (dx, dy) => {
    ctx.beginPath();
    ctx.moveTo(-30 + dx, 2 + dy);
    ctx.lineTo(28 + dx, 2 + dy);
    ctx.lineTo(26 + dx, 36 + dy);
    ctx.lineTo(18 + dx, 30 + dy);
    ctx.lineTo(10 + dx, 40 + dy);
    ctx.lineTo(2 + dx, 32 + dy);
    ctx.lineTo(-7 + dx, 42 + dy);
    ctx.lineTo(-16 + dx, 33 + dy);
    ctx.lineTo(-24 + dx, 39 + dy);
    ctx.lineTo(-29 + dx, 30 + dy);
    ctx.closePath();
    ctx.fill();
  };
  ctx.fillStyle = "#D7C49A";
  ragged(1.5, 1.5);
  ctx.fillStyle = "#F2E4C0";
  ragged(0, 0);
  // fałda
  ctx.fillStyle = "#E3D2A8";
  ctx.beginPath();
  ctx.moveTo(12, 2);
  ctx.lineTo(28, 2);
  ctx.lineTo(26, 36);
  ctx.lineTo(18, 30);
  ctx.quadraticCurveTo(16, 14, 12, 2);
  ctx.fill();
  // muszla
  ctx.translate(-2, 19);
  ctx.fillStyle = "#D8A55C";
  ctx.beginPath();
  ctx.moveTo(0, 7);
  ctx.lineTo(-10, -2);
  ctx.quadraticCurveTo(-8, -10, 0, -10);
  ctx.quadraticCurveTo(8, -10, 10, -2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#E9C27E";
  for (const a of [-0.75, -0.25, 0.25, 0.75]) {
    ctx.save();
    ctx.rotate(a);
    rr(-1.4, -9, 2.8, 14, 1.4);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = "#C28E48";
  rr(-3.5, 5, 7, 3.5, 1.5);
  ctx.fill();
  ctx.restore();
  // stopka masztu w piasku
  ctx.fillStyle = PZ.goldD;
  ell(x, y, 9, 3);
}

// ---------- dno: piaszczyste wydmy z koralami ----------
function tdPzFloor(f) {
  const bottom = (VH - f.my) / f.sc + 10,
    x0 = -f.mx / f.sc - 20,
    x1 = TD_W + f.mx / f.sc + 20,
    yAt = (x) => 606 + 7 * Math.sin(0.028 * x + 1) + 4 * Math.sin(0.085 * x);
  // dalsza wydma
  ctx.fillStyle = PZ.far;
  ctx.beginPath();
  ctx.moveTo(x0, bottom);
  for (let x = x0; x <= x1; x += 8) ctx.lineTo(x, yAt(x + 60) - 10);
  ctx.lineTo(x1, bottom);
  ctx.fill();
  tdCoral(36, 608, 1.3, TDC.coral1, 0.31);
  tdPzBush(110, 606, 1.2, 0.2);
  tdPzBush(292, 610, 1.3, 0.6);
  tdSponge(318, 610, 1.1, 2);
  tdCoral(342, 606, 1.1, TDC.coral4, 0.77);
  tdKelp(168, 610, 0.9, 0.4);
  tdPzCrys(206, 610, 1.1);
  tdFan(250, 612, 0.9, TDC.coral2, 0.12);
  // przednia wydma: złoty piasek
  ctx.fillStyle = PZ.goldD;
  ctx.beginPath();
  ctx.moveTo(x0, bottom);
  for (let x = x0; x <= x1; x += 8) ctx.lineTo(x, yAt(x) + 2);
  ctx.lineTo(x1, bottom);
  ctx.fill();
  ctx.fillStyle = PZ.gold;
  ctx.beginPath();
  ctx.moveTo(x0, bottom);
  for (let x = x0; x <= x1; x += 8) ctx.lineTo(x, yAt(x));
  ctx.lineTo(x1, bottom);
  ctx.fill();
  ctx.fillStyle = PZ.goldL;
  ctx.beginPath();
  for (let x = x0; x <= x1; x += 8) ctx.lineTo(x, yAt(x));
  for (let x = x1; x >= x0; x -= 8) ctx.lineTo(x, yAt(x) + 2.5);
  ctx.fill();
  // fałdy piasku
  ctx.fillStyle = PZ.goldD;
  for (let x = x0 + 18; x < x1; x += 42) {
    ell(x, yAt(x) + 12 + (x % 3) * 4, 10 + (x % 4) * 2, 1.6);
  }
}
// ---------- serce twierdzy: kamienny łuk z latarniami i złotym kryształem ----------
function tdPzBase(x, y) {
  const hp = TD.lives / TD.L.lives,
    s = Math.sin(2 * T),
    shake = TD.fear > 0 && TD.fear < 5 ? 2 * Math.sin(50 * T) : 0,
    ok = hp > 0.35,
    ay = y - 38; // środek łuku
  // wnętrze łuku
  const gi = ctx.createLinearGradient(0, ay - 24, 0, y);
  gi.addColorStop(0, PZ.in1);
  gi.addColorStop(1, PZ.in2);
  ctx.fillStyle = gi;
  ctx.beginPath();
  ctx.moveTo(x - 22, y - 4);
  ctx.lineTo(x - 22, ay);
  ctx.arc(x, ay, 22, Math.PI, 0);
  ctx.lineTo(x + 22, y - 4);
  ctx.closePath();
  ctx.fill();
  // poświata kryształu
  const cy = y - 26 + 2 * s;
  const g = ctx.createRadialGradient(x, cy, 0, x, cy, 34);
  g.addColorStop(0, ok ? `rgba(${PZ.cG},${0.6 + 0.12 * s})` : "rgba(200,205,235,.4)");
  g.addColorStop(1, `rgba(${PZ.cG},0)`);
  ctx.fillStyle = g;
  circ(x, cy, 34);
  // kamienny łuk z bloków
  const st = PZ.arch,
    stL = PZ.archL,
    stD = PZ.archD;
  for (const side of [-1, 1]) {
    const px = x + 27 * side;
    ctx.fillStyle = stD;
    rr(px - 6, ay - 2, 12, y - ay - 2, 2);
    ctx.fill();
    for (let yy = ay; yy < y - 8; yy += 10) {
      ctx.fillStyle = st;
      rr(px - 5.5, yy, 11, 8.5, 2);
      ctx.fill();
      ctx.fillStyle = stL;
      rr(px - 5.5, yy, 11, 2.2, 1.1);
      ctx.fill();
    }
  }
  for (let i = 0; i < 7; i++) {
    const a0 = Math.PI + (i * Math.PI) / 7 + 0.02,
      a1 = Math.PI + ((i + 1) * Math.PI) / 7 - 0.02;
    ctx.fillStyle = stD;
    ctx.beginPath();
    ctx.arc(x, ay + 1.5, 33, a0, a1);
    ctx.arc(x, ay + 1.5, 21, a1, a0, true);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = i === 3 ? stL : st;
    ctx.beginPath();
    ctx.arc(x, ay, 33, a0, a1);
    ctx.arc(x, ay, 22, a1, a0, true);
    ctx.closePath();
    ctx.fill();
  }
  // złoty nalot na szczycie łuku
  ctx.fillStyle = PZ.gold;
  ell(x - 10, ay - 31, 7, 2.4, -0.3);
  ell(x + 14, ay - 29, 5, 2, 0.4);
  // latarnie na słupkach po bokach
  for (const side of [-1, 1]) {
    const lx = x + 42 * side,
      ly = y - 30;
    ctx.fillStyle = stD;
    rr(lx - 4, ly + 4, 8, y - ly - 6, 2);
    ctx.fill();
    ctx.fillStyle = st;
    rr(lx - 4, ly + 4, 4, y - ly - 6, 2);
    ctx.fill();
    const gl = ctx.createRadialGradient(lx, ly - 4, 0, lx, ly - 4, 16);
    gl.addColorStop(0, `rgba(255,214,120,${0.55 + 0.1 * s})`);
    gl.addColorStop(1, "rgba(255,214,120,0)");
    ctx.fillStyle = gl;
    circ(lx, ly - 4, 16);
    ctx.fillStyle = "#3A3050";
    rr(lx - 5.5, ly - 13, 11, 3, 1.5);
    ctx.fill();
    rr(lx - 5, ly + 2, 10, 3, 1.5);
    ctx.fill();
    ctx.fillStyle = "#FFD98A";
    rr(lx - 4, ly - 10, 8, 12, 2.5);
    ctx.fill();
    ctx.fillStyle = "#FFF3CC";
    rr(lx - 1.5, ly - 8, 3, 7, 1.5);
    ctx.fill();
    ctx.fillStyle = "#3A3050";
    ctx.beginPath();
    ctx.moveTo(lx - 4, ly - 13);
    ctx.lineTo(lx, ly - 18);
    ctx.lineTo(lx + 4, ly - 13);
    ctx.fill();
  }
  // podstawa
  ctx.fillStyle = stD;
  rr(x - 36, y - 6, 72, 9, 3);
  ctx.fill();
  ctx.fillStyle = st;
  rr(x - 34, y - 8, 68, 6, 3);
  ctx.fill();
  ctx.fillStyle = stL;
  rr(x - 34, y - 8, 68, 2, 1);
  ctx.fill();
  // złoty kryształ (pęka, gdy ubywa żyć)
  ctx.save();
  ctx.translate(x + shake, cy);
  const c1 = ok ? PZ.cD : "#9AA3C8",
    c2 = ok ? PZ.c : "#B8C0DE",
    c3 = ok ? PZ.cL : "#DDE2F2";
  const shard = (dx, dy, h, w, rot, a, b) => {
    ctx.save();
    ctx.translate(dx, dy);
    ctx.rotate(rot);
    ctx.fillStyle = a;
    ctx.beginPath();
    ctx.moveTo(-w, 0);
    ctx.lineTo(-w, -0.7 * h);
    ctx.lineTo(0, -h);
    ctx.lineTo(0, 0);
    ctx.fill();
    ctx.fillStyle = b;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -h);
    ctx.lineTo(w, -0.7 * h);
    ctx.lineTo(w, 0);
    ctx.fill();
    ctx.restore();
  };
  shard(-9, 14, 18, 4.5, -0.45, c1, c2);
  shard(9, 14, 16, 4.5, 0.45, c1, c2);
  shard(0, 15, 32, 7, 0, c1, c3);
  ctx.fillStyle = "rgba(255,255,240,.85)";
  ctx.beginPath();
  ctx.moveTo(1.5, -13);
  ctx.lineTo(4, -8);
  ctx.lineTo(1.5, 6);
  ctx.fill();
  if (hp < 0.5) {
    ctx.strokeStyle = "rgba(90,60,40,.6)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-2, -8);
    ctx.lineTo(2, 0);
    ctx.lineTo(-2, 6);
    ctx.lineTo(2, 12);
    ctx.stroke();
  }
  ctx.restore();
  // iskierki
  if (!CALM && ok)
    for (let i = 0; i < 3; i++) {
      const q = (0.5 * T + i / 3) % 1;
      ctx.fillStyle = `rgba(255,240,180,${Math.sin(Math.PI * q)})`;
      tdStar(x - 12 + 12 * i, cy - 18 - 14 * q, 2);
    }
}

// ---------- gęste ozdoby podestów ----------
// Na tylnym brzegu (z tdGenDeco): kamyki z muszelką, kępa korali, rozgwiazda
function tdPzDeco(d) {
  const { x, y, s, c, v } = d;
  if (d.k === "pebble") return tdPzPebbles(x, y, s, c);
  if (d.k === "cbush") return tdPzBush(x, y, s, v);
  if (d.k === "pcoin") return tdPzCoins(x, y, s, c);
  // rozgwiazda leżąca na piasku i muszelka obok
  ctx.fillStyle = ["#FF9E7A", "#F7A43C", "#E57AB0", "#FFC857"][c];
  tdStar(x, y - 2.5 * s, 4.2 * s);
  ctx.fillStyle = "rgba(255,255,255,.45)";
  circ(x, y - 2.5 * s, 1 * s);
  tdShell(x + 7 * s, y, 0.6 * s, 0);
}
function tdPzPebbles(x, y, s, c) {
  // w Prozurze stałe kolory, na innych mapach – z palety mapy (skała, kamień, nalot)
  const cols = (tdPzOn()
    ? [
        ["#6D60B8", "#8A7ED0"],
        ["#5B6EB8", "#7C8ED4"],
        ["#C98A3A", "#E6AE5A"],
        ["#7E62B0", "#9D84CC"],
      ]
    : [
        [TDC.rockD, TDC.rockL],
        [TDC.stoneD, TDC.stone],
        [TDC.crustD, TDC.crust],
        [TDC.rockDD, TDC.rock],
      ])[c];
  for (const [dx, rx, ry] of [
    [-4, 4.5, 3.4],
    [3, 3.4, 2.6],
    [8, 2.4, 1.9],
  ]) {
    ctx.fillStyle = cols[0];
    ell(x + dx * s, y - ry * s, rx * s, ry * s);
    ctx.fillStyle = cols[1];
    ell(x + (dx - 0.8) * s, y - ry * s * 1.35, rx * 0.55 * s, ry * 0.4 * s);
  }
}
// Kępa korali: kilka gałązek w różnych kolorach i ukwiał z przodu
function tdPzBush(x, y, s, v) {
  const C = [TDC.coral1, TDC.coral2, TDC.coral4, TDC.coral3],
    i = Math.floor(v * 4) % 4;
  tdCoral(x - 6 * s, y, 0.75 * s, C[i], v);
  tdCoral(x + 6 * s, y, 0.65 * s, C[(i + 1) % 4], (v + 0.37) % 1);
  tdFan(x, y, 0.55 * s, C[(i + 2) % 4], (v + 0.61) % 1);
  tdAnemone(x + 1 * s, y + 0.5, 0.55 * s, C[(i + 3) % 4]);
}
// Ściana skały: rozgwiazdy, muszle, pąkle, małe złote kryształy, ukwiały i zwisające kępki – w rzędzie między spiralami
function tdPzFace(d) {
  const { x, y, c, v } = d;
  switch (d.k) {
    case 0:
      ctx.fillStyle = ["#FF9E7A", "#F7A43C", "#E57AB0", "#FFC857"][c];
      tdStar(x, y, 4.2);
      ctx.fillStyle = "rgba(255,255,255,.4)";
      circ(x, y, 1);
      return;
    case 1:
      return tdShell(x, y + 3, 0.75, 0);
    case 2:
      // pąkle
      for (const [dx, dy, r] of [
        [0, 0, 2.6],
        [4.5, 1.5, 2],
        [-3.5, 2.5, 1.8],
      ]) {
        ctx.fillStyle = TDC.rockDD;
        circ(x + dx, y + dy, r);
        ctx.fillStyle = "#E9D9FF";
        circ(x + dx, y + dy - 0.4, r * 0.45);
      }
      return;
    case 3:
      return tdPzCrys(x, y + 5, 0.45);
    case 4:
      // kępka wodorostu zwisająca ze skały
      return tdFrond(x, y - 4, 12 + 6 * v, Math.PI / 2 + (v - 0.5) * 0.6, 2.6, c % 2 ? TDC.kelp : TDC.kelpD, x);
    case 5:
      // świecące kuleczki (perełki) w szczelinie
      ctx.fillStyle = TDC.rockDD;
      rr(x - 6, y - 2, 12, 5, 2.5);
      ctx.fill();
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = ["#FFF1C2", "#E7D6FF", "#BFF2FF"][(c + i) % 3];
        circ(x - 3.5 + 3.5 * i, y + 0.5, 1.5);
      }
      return;
    default:
      return tdAnemone(x, y + 4, 0.5, [TDC.coral1, TDC.coral2, TDC.coral4, TDC.coral3][c]);
  }
}

// ---------- skarby, deski pokładu, refleksy, błysk skrzyń, lot monet ----------
// Rozsypane monety i perły na piasku (ozdoba `pcoin` na tylnym brzegu podestów)
function tdPzCoins(x, y, s, c) {
  const coin = (cx, cy, r) => {
    ctx.fillStyle = PZ.goldDD;
    ell(cx, cy + 0.8 * s, r * s, 0.5 * r * s);
    ctx.fillStyle = PZ.gold;
    ell(cx, cy, r * s, 0.5 * r * s);
    ctx.fillStyle = PZ.goldL;
    ell(cx - 0.6 * s, cy - 0.3 * s, 0.45 * r * s, 0.2 * r * s);
  };
  const pearl = (cx, cy, r) => {
    ctx.fillStyle = "#CFC6E8";
    circ(cx, cy - r * s, r * s);
    ctx.fillStyle = "#FBF7FF";
    circ(cx - 0.4 * r * s, cy - 1.35 * r * s, 0.4 * r * s);
  };
  if (c === 0) {
    // stosik monet
    for (let i = 0; i < 3; i++) coin(x, y - 1.6 * i * s, 3.6);
    coin(x + 6 * s, y + 0.5, 3.2);
    pearl(x - 6 * s, y + 0.6, 1.8);
  } else if (c === 1) {
    coin(x - 4 * s, y, 3.2);
    coin(x + 3 * s, y + 0.8, 3.4);
    pearl(x + 8 * s, y + 0.5, 1.6);
  } else if (c === 2) {
    // otwarta małża z perłą
    ctx.fillStyle = "#B79BD8";
    ell(x, y - 1.2 * s, 6 * s, 2.2 * s);
    ctx.fillStyle = "#D7C4F0";
    ctx.beginPath();
    ctx.moveTo(x - 6 * s, y - 1.6 * s);
    ctx.quadraticCurveTo(x, y - 10 * s, x + 6 * s, y - 1.6 * s);
    ctx.closePath();
    ctx.fill();
    pearl(x, y - 0.4 * s, 2.2);
    coin(x + 9 * s, y + 0.5, 3);
  } else {
    pearl(x - 3 * s, y + 0.5, 1.8);
    pearl(x + 1 * s, y + 1, 1.4);
    coin(x + 7 * s, y + 0.6, 3.4);
  }
}
// Deski pokładu na poziomym odcinku trasy: trzy deski wzdłuż drogi, przesunięte łączenia i gwoździki
function tdPzPlanks(e) {
  const dx = e.b[0] - e.a[0],
    len = Math.abs(dx),
    xa = Math.min(e.a[0], e.b[0]),
    y = e.a[1] - 1.5; // środek wierzchu drogi (szer. 20)
  ctx.fillStyle = TDC.seam;
  ctx.fillRect(xa + 2, y - 3.6, len - 4, 1.1);
  ctx.fillRect(xa + 2, y + 3, len - 4, 1.1);
  for (let b = 0; b < 3; b++) {
    const y0 = y - 10 + b * 6.6,
      y1 = y0 + 6.6;
    for (let d = 14 + b * 13; d < len - 6; d += 39) {
      const x = xa + d;
      ctx.fillStyle = TDC.seam;
      ctx.fillRect(x - 0.6, y0 + 0.6, 1.2, y1 - y0 - 0.6);
      ctx.fillStyle = "rgba(70,44,26,.6)";
      circ(x - 2.6, y0 + 3.3, 0.7);
      circ(x + 2.6, y0 + 3.3, 0.7);
    }
  }
}
// Chodniki na odcinkach z prądem (reszta trasy to deski – tdPzPlanks): „+” bordowy (szybciej), „-” turkusowy (wolniej);
// gładkie, z cienką jasną nitką przy brzegach
function tdPzCarpet(e) {
  const len = Math.abs(e.b[0] - e.a[0]),
    xa = Math.min(e.a[0], e.b[0]),
    y = e.a[1] - 1.5; // środek wierzchu drogi (szer. 20)
  ctx.fillStyle = e.k === "-" ? "rgba(170,240,230,.4)" : "rgba(246,160,170,.4)";
  ctx.fillRect(xa + 12, y - 5.6, len - 24, 0.9); // bez końców – tam zaczynają się schody
  ctx.fillRect(xa + 12, y + 4.7, len - 24, 0.9);
}
// Znaki prądu na chodnikach Prozura (z tdDynamic w 26c), żeby nie myliły się ze strzałkami zwykłej drogi:
// „+” podwójna strzałka (szybciej), „-” falka prądu płynąca pod prąd (wolniej)
function tdPzFlow(x, y, ang, fast) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (fast) {
    ctx.strokeStyle = "rgba(255,240,236,.92)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (const o of [-3.2, 1.8]) {
      ctx.moveTo(o - 2.6, -3.8);
      ctx.lineTo(o + 1.2, 0);
      ctx.lineTo(o - 2.6, 3.8);
    }
    ctx.stroke();
  } else {
    ctx.strokeStyle = "rgba(214,255,248,.85)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (const o of [-2.6, 2.6]) {
      ctx.moveTo(-6, o);
      ctx.bezierCurveTo(-3, o - 2.6, 0, o + 2.6, 3, o);
      ctx.quadraticCurveTo(4.5, o - 1.3, 6, o);
    }
    ctx.stroke();
  }
  ctx.restore();
}
// Refleksy światła na piasku (kaustyka): drgające jasne oczka na wierzchu podestów; przy „Mniej ruchu” nieruchome.
// Na wszystkich mapach twierdzy (tdDynamic w 26c), kolor z palety mapy – TDC.caus
function tdPzCaustics(sc) {
  const t = CALM ? 0 : T;
  ctx.strokeStyle = TDC.caus || "rgba(255,248,222,.28)";
  ctx.lineWidth = 1.1;
  ctx.lineJoin = "round";
  for (const [x0, x1, y] of sc.bands) {
    const a = Math.max(x0, -10),
      b = Math.min(x1, TD_W + 10);
    ctx.save();
    // tylko piasek: wierzch podestu bez desek trasy (evenodd wycina drogę)
    ctx.beginPath();
    ctx.rect(a, y - 22, b - a, 34);
    for (const e of tdEdges())
      if (e.a[1] === y && e.b[1] === y) {
        const ra = Math.min(e.a[0], e.b[0]) - 13;
        ctx.rect(ra, y - 13, Math.abs(e.b[0] - e.a[0]) + 26, 24);
      }
    ctx.clip("evenodd");
    for (let x = a + 8, i = 0; x < b; x += 23, i++) {
      const cx = x + 4 * Math.sin(0.5 * t + i),
        cy = y - 15 + ((i * 7) % 4) * 7 + 2 * Math.sin(0.7 * t + 1.3 * i),
        r = 6 + 2 * Math.sin(0.9 * t + 2.1 * i);
      ctx.beginPath();
      for (let k = 0; k <= 6; k++) {
        const ang = (k / 6) * 6.283,
          rr2 = r * (0.75 + 0.3 * Math.sin(3 * ang + t + i));
        ctx.lineTo(cx + Math.cos(ang) * rr2 * 1.5, cy + Math.sin(ang) * rr2 * 0.55);
      }
      ctx.stroke();
    }
    ctx.restore();
  }
}
// Błysk nad zamkniętą skrzynią: co kilka sekund mała gwiazdka (bez „Mniej ruchu”)
function tdPzGlint(x, y) {
  if (CALM) return;
  const q = (0.45 * T + x * 0.013) % 1;
  if (q > 0.22) return;
  const a = Math.sin((Math.PI * q) / 0.22),
    sx = x + 9 * Math.sin(37 * Math.floor(0.45 * T + x * 0.013)),
    sy = y - 24 - 4 * Math.cos(23 * Math.floor(0.45 * T + x * 0.013));
  ctx.fillStyle = `rgba(255,246,210,${a})`;
  ctx.beginPath();
  for (let k = 0; k < 8; k++) {
    const r = k % 2 ? 1.2 : 5 * a + 1;
    ctx.lineTo(sx + Math.cos((k * Math.PI) / 4) * r, sy + Math.sin((k * Math.PI) / 4) * r);
  }
  ctx.closePath();
  ctx.fill();
}
// Kryształki energii wylatujące łukiem ze skrzyni do licznika ◆ (TD.cfly – dodaje tdOpenChest w 25b; współrzędne ekranu)
function tdPzCoinFly(f) {
  if (!TD.cfly || !TD.cfly.length) return;
  const ex = 176,
    ey = 25;
  TD.cfly = TD.cfly.filter((c) => T - c.t0 < c.d + 0.75);
  for (const c of TD.cfly) {
    const p = (T - c.t0 - c.d) / 0.75;
    if (p < 0) continue;
    const sx = f.mx + c.x * f.sc,
      sy = f.my + c.y * f.sc,
      e = p * p * (3 - 2 * p),
      mx = (sx + ex) / 2 + c.k,
      my = Math.min(sy, ey) - 60,
      x = (1 - e) * (1 - e) * sx + 2 * (1 - e) * e * mx + e * e * ex,
      y = (1 - e) * (1 - e) * sy + 2 * (1 - e) * e * my + e * e * ey,
      r = 6.5 - 2.5 * e;
    for (const [s, col] of [[-1, TDC.crysD], [1, TDC.crys]]) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.lineTo(x + s * 0.7 * r, y - 0.15 * r);
      ctx.lineTo(x, y + r);
      ctx.fill();
    }
  }
}
