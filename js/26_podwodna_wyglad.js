// 26_podwodna_wyglad.js — Podwodna twierdza, część 1: tło z referencji, ściany i dno, wyspy w stylu pozostałych biomów,
// ścieżka, dekoracje (korale, ukwiały, gorgonie, gąbki, wodorosty), brama wrogów, kryształ-baza, myszka-strażniczka.
// Wieże, stworzenia, HUD, menu i główna funkcja drawTD() są w 26b_podwodna_wieze_hud.js.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
const TDBG = new Image();
TDBG.src = "img/tlo_podwodna.webp";
const TDBGC = { k: "", cv: null }, // tło z referencji przeskalowane raz
  TDST = { k: "", cv: null }; // nieruchoma część mapy narysowana raz
let TDui = []; // przyciski narysowane w tej klatce: {x, y, w, h, fn}
const TDF = (weight, size) => `${weight} ${size}px Roboto,Helvetica,Arial,sans-serif`;
// Kolory interfejsu – te same co w HUD i oknach pozostałych biomów
const TDUI = {
  chip: "rgba(255,253,248,.88)",
  card: "rgba(255,253,248,.95)",
  shadow: "rgba(67,63,122,.22)",
  title: "#4B3F78",
  text: "#5B4A8E",
  sub: "#8A7FB0",
  acc: "#3FB8C9",
  accD: "#2E97A8",
  violet: "#8F73D6",
  violetD: "#7A5CC7",
  warn: "#D0587E",
};
// Mapa ma rozmiar 360×640; tdTf() dopasowuje ją do ekranu.
function tdTf() {
  const sc = Math.min(VW / TD_W, VH / TD_H);
  return { sc, mx: (VW - TD_W * sc) / 2, my: (VH - TD_H * sc) / 2 };
}

// ---------- tło ----------
function tdBG() {
  const g = ctx.createLinearGradient(0, 0, 0, VH);
  g.addColorStop(0, "#63C2F0");
  g.addColorStop(0.45, "#3079C9");
  g.addColorStop(1, "#1E3A8C");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VW, VH);
  if (TDBG.complete && TDBG.naturalWidth) {
    const iw = TDBG.naturalWidth,
      ih = TDBG.naturalHeight,
      fit = Math.max(VW / iw, (1.06 * VH) / ih),
      w = iw * fit,
      h = ih * fit,
      k = S * dpr,
      W2 = Math.round(w * k),
      H2 = Math.round(h * k),
      key = W2 + "|" + H2;
    if (TDBGC.k !== key) {
      TDBGC.cv = TDBGC.cv || document.createElement("canvas");
      TDBGC.cv.width = W2;
      TDBGC.cv.height = H2;
      const c2 = TDBGC.cv.getContext("2d");
      c2.imageSmoothingEnabled = true;
      c2.imageSmoothingQuality = "high";
      c2.drawImage(TDBG, 0, 0, W2, H2);
      TDBGC.k = key;
    }
    // Obraz powoli faluje w górę i w dół (35% krycia, jak ustalono).
    const drift = (0.5 + 0.5 * Math.sin(0.12 * T)) * (h - VH);
    ctx.save();
    ctx.globalAlpha = 0.35;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(TDBGC.cv, Math.round(((VW - w) / 2) * k) / k, Math.round(-drift * k) / k, W2 / k, H2 / k);
    ctx.restore();
  }
  // Smugi światła z powierzchni
  for (let i = 0; i < 4; i++) {
    const x = VW * (0.28 + 0.16 * i) + 14 * Math.sin(0.3 * T + i),
      a = 0.05 + 0.03 * Math.sin(0.7 * T + 2 * i);
    ctx.fillStyle = `rgba(225,250,255,${a})`;
    ctx.beginPath();
    ctx.moveTo(x - 10, 0);
    ctx.lineTo(x + 16, 0);
    ctx.lineTo(x + 70 - 30 * i, 0.75 * VH);
    ctx.lineTo(x + 20 - 30 * i, 0.75 * VH);
    ctx.closePath();
    ctx.fill();
  }
}
// Rybki w oddali, bąbelki i świecący plankton (w przestrzeni mapy)
function tdAmbDraw() {
  const B = TDamb.big;
  if (B) {
    ctx.save();
    ctx.translate(B.x, B.y);
    ctx.scale(Math.sign(B.v) * B.s, B.s);
    ctx.fillStyle = "rgba(30,52,130,.2)";
    if (B.k === "turtle") {
      const fl = Math.sin(1.6 * T) * 0.5;
      ell(-4, -9, 12, 4, -0.5 + fl); // płetwy
      ell(-4, 9, 12, 4, 0.5 - fl);
      ell(-20, -5, 6, 2.5, -0.4);
      ell(-20, 5, 6, 2.5, 0.4);
      ell(0, 0, 20, 13); // skorupa
      ell(22, 0, 7, 5.5); // głowa
      ctx.fillStyle = "rgba(60,90,170,.12)";
      ell(-1, -2, 13, 7.5);
    } else {
      const w = Math.sin(1.4 * T) * 6;
      ctx.beginPath();
      ctx.moveTo(22, 0);
      ctx.quadraticCurveTo(4, -10, -6, -34 - w);
      ctx.quadraticCurveTo(-10, -8, -18, 0);
      ctx.quadraticCurveTo(-10, 8, -6, 34 + w);
      ctx.quadraticCurveTo(4, 10, 22, 0);
      ctx.fill();
      ctx.strokeStyle = "rgba(30,52,130,.2)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-16, 0);
      ctx.quadraticCurveTo(-34, 3, -48, -2);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.fillStyle = "rgba(34,58,140,.28)";
  for (const f of TDamb.fish) {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.scale(Math.sign(f.v) * f.s, f.s);
    ell(0, 0, 7, 3);
    ctx.beginPath();
    ctx.moveTo(-6, 0);
    ctx.lineTo(-11, -3.5 + Math.sin(8 * T + f.y));
    ctx.lineTo(-11, 3.5 + Math.sin(8 * T + f.y));
    ctx.fill();
    ctx.restore();
  }
  for (const b of TDamb.bubbles) {
    const x = b.x + 3 * Math.sin(1.5 * T + b.ph);
    ctx.fillStyle = "rgba(225,248,255,.32)";
    circ(x, b.y, b.r);
    ctx.fillStyle = "rgba(255,255,255,.55)";
    circ(x - 0.35 * b.r, b.y - 0.35 * b.r, 0.35 * b.r);
  }
  for (const m of TDamb.motes) {
    const a = 0.4 + 0.4 * Math.sin(3 * T + m.ph),
      x = m.x + 6 * Math.sin(0.8 * T + m.ph);
    ctx.fillStyle = `rgba(170,240,255,${0.2 * a})`;
    circ(x, m.y, 5);
    ctx.fillStyle = `rgba(230,252,255,${a})`;
    circ(x, m.y, 1.4);
  }
}

// ---------- budowa sceny (raz na mapę) ----------
// Odcinki trasy A i B bez powtórzeń; A/B mówi, do której trasy należy odcinek.
function tdEdges() {
  if (TD.edges) return TD.edges;
  const map = new Map(),
    add = (route, key) => {
      if (!route) return;
      for (let i = 1; i < route.length; i++) {
        const a = route[i - 1],
          b = route[i],
          id = a[0] + "," + a[1] + ">" + b[0] + "," + b[1];
        if (!map.has(id)) map.set(id, { a, b, k: b[2] || "", A: 0, B: 0 });
        map.get(id)[key] = 1;
      }
    };
  add(TD.L.A, "A");
  add(TD.L.B, "B");
  return (TD.edges = [...map.values()]);
}
function tdEdgeOn(edge) {
  return TD.st.ruins && TD.L.B ? edge.B : edge.A;
}
// Wyspa jak w lawendowej wieży: płaska ściana (face) i poszarpany spód (bot), pęknięcia, kapiący mech, kępki.
function tdMakeIsle(x, y, w, face, depth, r, crackTop) {
  const n = Math.max(3, Math.round(w / 13)),
    base = y + face,
    bot = [];
  for (let i = 0; i <= n; i++) {
    const f = i / n,
      d = Math.pow(Math.sin(Math.PI * f), 0.75) * depth;
    bot.push([x + w * f, base + d * (i % 2 ? 0.72 + 0.28 * r() : 0.42 + 0.2 * r())]);
  }
  const top = crackTop || 12,
    cracks = [],
    drips = [],
    tufts = [];
  for (let i = 0; i < w / 34; i++) cracks.push([x + 10 + r() * (w - 30), y + top + r() * Math.max(2, face + 0.3 * depth - top), 8 + 10 * r()]);
  for (let dx = x + 4; dx < x + w - 8; dx += 11) if (r() > 0.4) drips.push([dx, 3 + 7 * r()]);
  for (let i = 0; i < w / 16; i++) tufts.push([x + 6 + r() * (w - 12), 2 + 4 * r()]);
  return { x, y, w, face, bot, cracks, drips, tufts, endL: x > 0, endR: x + w < TD_W };
}
// Miejsca, których dekoracje nie mogą zasłaniać
function tdKeepOut() {
  const L = TD.L;
  return {
    small: [...L.pads, ...L.crys, ...L.algae.map((a) => a.pad), ...(L.jam ? [[L.jam.x, L.jam.y]] : [])],
    big: [L.gate, L.base, L.mouse, ...(L.ruins ? [[L.ruins.x, L.ruins.y]] : [])],
  };
}
function tdScene() {
  if (TD.scene) return TD.scene;
  const L = TD.L,
    r = tdRng(L.seed + 5),
    K = tdKeepOut(),
    E = tdEdges(),
    vert = E.filter((e) => e.a[0] === e.b[0]),
    sc = { bands: [], isles: [], islets: [], vines: [], deco: [], face: [], rocks: { L: [], R: [] }, fg: [], floor: [] };
  // Pasy skał – po ich wierzchu biegnie kamienny chodnik (widok z boku, jak w platformówce)
  for (const band of L.bands) {
    // Podest obejmuje tylko trasę i to, co na nim stoi (z małym zapasem) – zgrabnie, bez pustych końców
    const y = band[2],
      xs = [];
    for (const e of E) if (e.a[1] === y || e.b[1] === y) xs.push(e.a[1] === y ? e.a[0] : e.b[0], e.a[1] === e.b[1] ? e.b[0] : e.a[0]);
    for (const [px, py] of [...K.big, ...L.mines, ...L.algae.map((g) => [g.x, g.y])]) if (Math.abs(py - y) < 4) xs.push(px);
    const x0 = band[0] < 0 ? band[0] : Math.max(band[0], Math.min(...xs) - 24),
      x1 = band[1] > TD_W ? band[1] : Math.min(band[1], Math.max(...xs) + 24);
    sc.bands.push([x0, x1, y]);
    // Podest w widoku 3/4: szeroki wierzch (na nim trasa) i niska ściana skały pod spodem
    const t = tdMakeIsle(x0, y - 18, x1 - x0, 46, 16 + 0.01 * (x1 - x0), r, 36);
    t.top = 28;
    t.ends = 1;
    // Spokojne ozdoby na ścianie skały: rozgwiazdy, muszle i pąkle, z dala od kręgów i schodów
    for (let i = 0; i < 3; i++) {
      const x = x0 + 24 + r() * (x1 - x0 - 48);
      if (x < 14 || x > TD_W - 14 || vert.some((e) => Math.abs(x - e.a[0]) < 28) || K.small.some(([px, py]) => Math.abs(x - px) < 30 && py > y)) continue;
      sc.face.push({ x, y: y + 22 + 4 * r(), k: i % 3, c: Math.floor(4 * r()) });
    }
    sc.isles.push(t);
    // Pnącza-wodorosty pod skałą – nie mogą sięgać kręgów, kryształów ani pionowej ścieżki
    for (let i = 0; i < 4; i++) {
      const f = 0.08 + 0.84 * r(),
        x = x0 + (x1 - x0) * f;
      if (x < 8 || x > TD_W - 8 || vert.some((e) => Math.abs(x - e.a[0]) < 30)) continue;
      const yTop = y + 27 + Math.pow(Math.sin(Math.PI * f), 0.75) * 10;
      let len = 14 + 30 * r();
      for (const [px, py] of K.small) if (Math.abs(x - px) < 28 && py > yTop) len = Math.min(len, py - 22 - yTop);
      if (len >= 10) sc.vines.push({ x, y: yTop, l: len, ph: 6 * r() });
    }
  }
  // Wysepki pod kręgi, kryształy i zator
  for (const [x, y] of [...L.pads, ...L.algae.map((a) => a.pad), ...L.crys]) sc.islets.push(Object.assign(tdMakeIsle(x - 19, y - 6, 38, 22, 14, r, 18), { top: 9 }));
  if (L.jam) sc.islets.push(Object.assign(tdMakeIsle(L.jam.x - 23, L.jam.y - 6, 46, 22, 16, r, 18), { top: 9 }));
  sc.deco = tdGenDeco(r, K, vert, sc.bands);
  // Skalne ściany po bokach (jak w lawendowej wieży) – głazy z roślinami tylko tam, gdzie nic nie zasłonią
  const busy = (x, y, dy) =>
    [...K.small, ...K.big].some(([px, py]) => Math.abs(px - x) < 70 && Math.abs(py - y) < dy) ||
    L.bands.some(([x0, x1, by]) => (x < 180 ? x0 < 4 : x1 > TD_W - 4) && y > by - 70 && y < by + 46);
  for (const side of ["L", "R"]) {
    const ex = side === "L" ? 0 : TD_W;
    for (let y = 30 + 20 * r(); y < 620; y += 44 + 34 * r()) {
      const big = !busy(ex, y, 52);
      sc.rocks[side].push({ y, rad: big ? 9 + 7 * r() : 5 + 3 * r(), k: big ? Math.floor(6 * r()) : -1, s: 0.75 + 0.35 * r(), moss: r() < 0.6 });
    }
    // Liście z pierwszego planu przy krawędzi ekranu
    for (let y = 70 + 60 * r(); y < 600; y += 110 + 90 * r()) if (!busy(ex, y, 64)) sc.fg.push({ side, y, s: 0.8 + 0.3 * r(), wis: r() < 0.5 });
  }
  // Dno: falisty pas skał z koralami na samym dole mapy
  for (let x = -60; x < TD_W + 60; x += 26 + 30 * r()) sc.floor.push({ x, k: Math.floor(5 * r()), s: 0.8 + 0.5 * r(), c: Math.floor(4 * r()), v: r() });
  return (TD.scene = sc);
}
// Dekoracje stoją tylko na górnych krawędziach skał – nigdy na ścieżce ani przy kręgach.
function tdGenDeco(r, K, vert, bands) {
  const L = TD.L,
    out = [],
    W = L.deco,
    ok = (x, y, h) => {
      for (const e of vert) {
        const y0 = Math.min(e.a[1], e.b[1]),
          y1 = Math.max(e.a[1], e.b[1]);
        if (Math.abs(x - e.a[0]) < 30 && y > y0 - 30 && y - h < y1 + 30) return false;
      }
      for (const [px, py] of K.small) if (Math.abs(x - px) < 30 && y - h < py + 22 && y > py - 34) return false;
      for (const [px, py] of K.big) if (Math.abs(x - px) < 46 && Math.abs(y - py) < 70) return false;
      return true;
    },
    kinds = [
      ["coral", 2 * W.coral, 20],
      ["fan", 1 * W.coral, 22],
      ["kelp", 1.4 * W.kelp, 30],
      ["anem", 1.2, 12],
      ["sponge", 0.8, 16],
      ["sbush", 1, 18],
      ["shell", 0.6, 6],
    ],
    total = kinds.reduce((s, k) => s + k[1], 0),
    pick = () => {
      let v = r() * total;
      for (const k of kinds) if ((v -= k[1]) <= 0) return k;
      return kinds[0];
    };
  for (const [x0, x1, y] of bands) {
    const top = y - 14; // tylny brzeg podestu, za trasą
    for (let x = Math.max(x0, -6) + 10; x < Math.min(x1, TD_W + 6) - 8; x += 12 + 15 * r()) {
      const [k, , h] = pick();
      if (ok(x, top, h)) out.push({ k, x, y: top + 1, s: 0.75 + 0.45 * r(), c: Math.floor(4 * r()), v: r() });
      if (r() < 0.45 && ok(x + 7, top, 10)) out.push({ k: "worms", x: x + 7, y: top, s: 0.7 + 0.3 * r(), c: Math.floor(4 * r()), v: r() });
    }
  }
  if (L.ruins) out.push({ k: "arch", x: L.ruins.x, y: L.ruins.y - 14, s: 1, c: 0, v: 0 });
  return out.sort((a, b) => a.y - b.y);
}

// ---------- rysowanie skał i roślin ----------
function tdIsle(t) {
  const n = t.bot.length;
  ctx.fillStyle = TDC.rock;
  ctx.beginPath();
  ctx.moveTo(t.x + 2, t.y);
  ctx.lineTo(t.x + t.w - 2, t.y);
  for (let i = n - 1; i >= 0; i--) ctx.lineTo(t.bot[i][0], t.bot[i][1]);
  ctx.closePath();
  ctx.fill();
  // jaśniejsza lewa ściana
  const e = Math.max(1, Math.floor(0.3 * n));
  ctx.fillStyle = TDC.rockL;
  ctx.beginPath();
  ctx.moveTo(t.x + 2, t.y + 6);
  ctx.lineTo(t.bot[e][0], t.y + 6);
  ctx.lineTo(t.bot[e][0] - 4, t.bot[e][1] - 6);
  for (let i = e - 1; i >= 0; i--) ctx.lineTo(t.bot[i][0] + (i ? 0 : 2), t.bot[i][1] - (i ? 3 : 0));
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = TDC.rockD;
  for (const [x, y, w] of t.cracks) {
    rr(x, y, w, 5, 2.5);
    ctx.fill();
  }
  // różowy podest widziany z góry (top = głębokość wierzchu), falbanka i kapiące krople na przedniej krawędzi
  const top = t.top || 0,
    lip = t.y + 5 + top;
  ctx.fillStyle = TDC.crustD;
  rr(t.x - 4, t.y - 2, t.w + 8, 9 + top, 6);
  ctx.fill();
  for (let x = t.x - 2, i = 0; x < t.x + t.w; x += 8, i++) circ(x + 4, lip + 2, 3.6 + (i % 3 === 0 ? 1.4 : 0));
  ctx.fillStyle = TDC.crust;
  rr(t.x - 4, t.y - 4, t.w + 8, 9 + top, 6);
  ctx.fill();
  for (let x = t.x - 2, i = 0; x < t.x + t.w; x += 8, i++) circ(x + 4, lip, 3.6 + (i % 3 === 0 ? 1.4 : 0));
  for (const [x, h] of t.drips) {
    rr(x, lip, 5, h + 3, 2.5);
    ctx.fill();
  }
  ctx.fillStyle = TDC.crustL;
  rr(t.x, t.y - 4, t.w, 3, 1.5);
  ctx.fill();
  // pąkle i drobne polipy na brzegu
  for (const [x, h] of t.tufts) {
    const r = 1.4 + 0.3 * h;
    ctx.fillStyle = TDC.crustD;
    circ(x, t.y - 2, r);
    ctx.fillStyle = TDC.crustL;
    circ(x, t.y - 2.4, 0.45 * r);
  }
  // wodorosty zwisające z końców skały
  if (t.ends && t.endL) tdFrondTuft(t.x + 1, t.y + 2, 0.7, -1, 1);
  if (t.ends && t.endR) tdFrondTuft(t.x + t.w - 1, t.y + 2, 0.7, 1, 1);
}
// Ściana: zarys krawędzi i głazy z roślinami
function tdWallEdge(side, y) {
  const d = 3 + 2.5 * Math.sin(0.045 * y + TD.L.seed) + 1.5 * Math.sin(0.13 * y);
  return side === "L" ? d : TD_W - d;
}
function tdWalls(f) {
  const sc = tdScene(),
    top = -f.my / f.sc - 10,
    bottom = (VH - f.my) / f.sc + 10;
  for (const side of ["L", "R"]) {
    const outer = side === "L" ? -f.mx / f.sc - 20 : TD_W + f.mx / f.sc + 20,
      dir = side === "L" ? 1 : -1;
    ctx.fillStyle = C.wall;
    ctx.beginPath();
    ctx.moveTo(outer, top);
    for (let y = top; y <= bottom; y += 8) ctx.lineTo(tdWallEdge(side, y) - 4 * dir, y);
    ctx.lineTo(outer, bottom);
    ctx.fill();
    for (const b of sc.rocks[side]) {
      const cx = tdWallEdge(side, b.y) - dir * b.rad * 0.35,
        y = b.y - 0.75 * b.rad;
      ctx.fillStyle = C.wallB;
      rr(cx - b.rad, y, 2 * b.rad, 1.55 * b.rad, 0.7 * b.rad);
      ctx.fill();
      ctx.fillStyle = C.wallBL;
      rr(cx - 0.75 * b.rad, y + 3, 1.5 * b.rad, 0.42 * b.rad, 0.21 * b.rad);
      ctx.fill();
      if (b.moss) {
        ctx.fillStyle = TDC.crustD;
        rr(cx - 0.8 * b.rad, y - 2, 1.6 * b.rad, 6, 3);
        ctx.fill();
        for (let i = 0; i < 4; i++) circ(cx - 0.7 * b.rad + i * b.rad * 0.47, y + 4, 2.4 + (i % 2));
      }
      const px = cx + dir * b.rad * 0.25,
        py = y + 1;
      switch (b.k) {
        case 0:
          tdFrondTuft(px, py, b.s, -dir);
          break;
        case 1:
          tdFan(px, py, 0.9 * b.s, TDC.coral2, (b.y * 0.013) % 1);
          tdWorms(px + 9 * dir, py, 0.8, 1);
          break;
        case 2:
          tdAnemone(px + 6 * dir, py, 0.8 * b.s, TDC.coral1);
          tdShell(px - 3 * dir, py, 0.7, 1);
          break;
        case 3:
          tdKelp(px, py, 0.7 * b.s, b.y % 1);
          break;
        case 4:
          tdCoral(px, py, 0.9 * b.s, TDC.coral2, (b.y * 0.01) % 1);
          tdShell(px + 8 * dir, py, 0.7, 0);
          break;
        case 5:
          tdSponge(px, py, 0.8 * b.s, 1);
          break;
      }
    }
  }
}
// Dno pod najniższą ścieżką
function tdFloor(f) {
  const sc = tdScene(),
    bottom = (VH - f.my) / f.sc + 10,
    x0 = -f.mx / f.sc - 20,
    x1 = TD_W + f.mx / f.sc + 20,
    yAt = (x) => 612 + 6 * Math.sin(0.03 * x + 1) + 4 * Math.sin(0.09 * x);
  for (const d of sc.floor) {
    const y = yAt(d.x) + 2;
    if (d.k === 0) tdCoral(d.x, y, d.s, [TDC.coral1, TDC.coral2, TDC.coral3, TDC.coral4][d.c], d.v);
    else if (d.k === 1) tdKelp(d.x, y, d.s, d.v);
    else if (d.k === 2) tdFan(d.x, y, d.s, [TDC.coral2, TDC.coral1, TDC.coral4, TDC.coral3][d.c], d.v);
    else if (d.k === 3) tdFrondTuft(d.x, y, d.s, 0);
    else tdSponge(d.x, y, d.s, d.c);
  }
  ctx.fillStyle = TDC.rock;
  ctx.beginPath();
  ctx.moveTo(x0, bottom);
  for (let x = x0; x <= x1; x += 8) ctx.lineTo(x, yAt(x));
  ctx.lineTo(x1, bottom);
  ctx.fill();
  ctx.fillStyle = TDC.rockD;
  for (let x = x0 + 20; x < x1; x += 46) {
    rr(x, yAt(x) + 14 + (x % 3) * 5, 10 + (x % 5) * 3, 5, 2.5);
    ctx.fill();
  }
  ctx.fillStyle = TDC.crust;
  ctx.beginPath();
  ctx.moveTo(x0, yAt(x0) + 4);
  for (let x = x0; x <= x1; x += 8) ctx.lineTo(x, yAt(x) - 3);
  for (let x = x1; x >= x0; x -= 8) ctx.lineTo(x, yAt(x) + 4);
  ctx.fill();
  let i = 0;
  for (let x = x0; x < x1; x += 8, i++) circ(x + 4, yAt(x + 4) + 4, 3.4 + (i % 3 === 0 ? 1.3 : 0));
  ctx.fillStyle = TDC.crustL;
  ctx.beginPath();
  for (let x = x0; x <= x1; x += 8) ctx.lineTo(x, yAt(x) - 3);
  for (let x = x1; x >= x0; x -= 8) ctx.lineTo(x, yAt(x) - 1);
  ctx.fill();
}
function tdPadDisk(x, y) {
  ctx.fillStyle = TDC.stoneD;
  ell(x, y + 1.5, 15, 6.5);
  ctx.fillStyle = TDC.stone;
  ell(x, y, 15, 6.2);
  ctx.fillStyle = TDC.stoneL;
  ell(x, y - 0.5, 10.5, 4.2);
  ctx.fillStyle = TDC.stoneD;
  ctx.beginPath();
  ctx.moveTo(x, y - 3);
  ctx.lineTo(x + 5, y - 0.5);
  ctx.lineTo(x, y + 2);
  ctx.lineTo(x - 5, y - 0.5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = TDC.stoneL;
  ell(x, y - 0.5, 2, 1);
}
function tdRoad(edge, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(edge.a[0], edge.a[1]);
  ctx.lineTo(edge.b[0], edge.b[1]);
  ctx.stroke();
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
// Koral rozgałęziony
function tdCoral(x, y, s, color, v) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineCap = "round";
  const r = tdRng(Math.floor(1e4 * v) + 3),
    branch = (bx, by, a, len, w, depth) => {
      const ex = bx + Math.cos(a) * len,
        ey = by + Math.sin(a) * len;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      if (depth > 0) {
        branch(ex, ey, a - 0.5 - 0.3 * r(), 0.7 * len, 0.75 * w, depth - 1);
        branch(ex, ey, a + 0.45 + 0.3 * r(), 0.65 * len, 0.75 * w, depth - 1);
      } else circ(ex, ey, 0.6 * w + 0.6);
    };
  branch(x, y, -1.57 + 0.2 * (r() - 0.5), 9 * s, 4.2 * s, 2);
}
// Gorgonia – płaski wachlarz z siateczką
function tdFan(x, y, s, color, v) {
  const r = tdRng(Math.floor(1e4 * v) + 7),
    h = 20 * s,
    w = 15 * s;
  ctx.save();
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - 1.5, y);
  ctx.quadraticCurveTo(x - w * 1.25, y - h * 0.55, x - w * 0.55, y - h);
  ctx.quadraticCurveTo(x, y - h * 1.18, x + w * 0.55, y - h);
  ctx.quadraticCurveTo(x + w * 1.25, y - h * 0.55, x + 1.5, y);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  for (let i = 0; i < 7; i++) {
    const a = -1.57 + (i - 3) * 0.26 + 0.08 * (r() - 0.5),
      len = h * (0.75 + 0.25 * Math.cos((i - 3) * 0.35));
    ctx.lineWidth = i === 3 ? 2.2 : 1.3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + Math.cos(a) * len * 0.4, y + Math.sin(a) * len * 0.5, x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
  }
  ctx.lineWidth = 1;
  for (let k = 1; k < 4; k++) {
    ctx.beginPath();
    ctx.ellipse(x, y, w * 0.32 * k, h * 0.28 * k, 0, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  }
}
// Ukwiał – krótkie, grube czułki
function tdAnemone(x, y, s, color) {
  ctx.fillStyle = TDC.rockDD;
  ell(x, y - 1, 6 * s, 2.5 * s);
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  ctx.lineWidth = 2.4 * s;
  for (let i = 0; i < 7; i++) {
    const a = -1.57 + (i - 3) * 0.32,
      len = (8 + 3 * ((i * 7) % 3)) * s,
      ex = x + Math.cos(a) * len,
      ey = y - 3 * s + Math.sin(a) * len;
    ctx.beginPath();
    ctx.moveTo(x + (i - 3) * 1.2 * s, y - 3 * s);
    ctx.quadraticCurveTo(x + (i - 3) * 2.2 * s, ey + 2, ex, ey);
    ctx.stroke();
  }
  ctx.fillStyle = "#FFE3EE";
  for (let i = 0; i < 7; i += 2) {
    const a = -1.57 + (i - 3) * 0.32,
      len = (8 + 3 * ((i * 7) % 3)) * s;
    circ(x + Math.cos(a) * len, y - 3 * s + Math.sin(a) * len, 1.1 * s);
  }
  ctx.fillStyle = color;
  ell(x, y - 2.5 * s, 5 * s, 3 * s);
}
// Gąbka rurkowa
function tdSponge(x, y, s, c) {
  const col = [TDC.coral4, "#F2C46B", TDC.coral2, TDC.coral3][c % 4],
    tubes = [
      [-5, 12, 3.6],
      [1, 17, 4],
      [6, 9, 3.2],
    ];
  for (const [dx, h, w] of tubes) {
    const tx = x + dx * s,
      th = h * s,
      tw = w * s;
    ctx.fillStyle = col;
    rr(tx - tw, y - th, 2 * tw, th, tw);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.25)";
    rr(tx - tw + 1, y - th + 2, 1.6 * s, th - 4, 0.8 * s);
    ctx.fill();
    ctx.fillStyle = "rgba(53,45,112,.55)";
    ell(tx, y - th + 1.6 * s, tw * 0.62, 1.5 * s);
  }
}
// Wstęga wodorostu: od (x, y) w kierunku kąta ang, faluje w wodzie
function tdFrond(x, y, len, ang, w, color, ph) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang + Math.PI / 2 + 0.08 * Math.sin(1.3 * T + ph));
  ctx.fillStyle = color;
  ctx.beginPath();
  const pts = [];
  for (let k = 0; k <= 8; k++) {
    const t = k / 8;
    pts.push([Math.sin(4 * t + ph + 1.5 * T) * w * 1.1 * t, -len * t, w * (1 - 0.85 * t) * (0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, t + 0.25)))]);
  }
  for (const [cx, cy, hw] of pts) ctx.lineTo(cx - hw, cy);
  for (let k = pts.length - 1; k >= 0; k--) ctx.lineTo(pts[k][0] + pts[k][2], pts[k][1]);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
// Kępka wodorostów; lean: -1 w lewo, 1 w prawo, 0 prosto
function tdFrondTuft(x, y, s, lean, c) {
  const cols = [
    [TDC.kelpD, TDC.kelp],
    ["#2E8C86", "#4FB3A5"],
    ["#B0548F", "#D77AB2"],
    ["#5B4FB0", "#7C6FD0"],
  ][(c || 0) % 4];
  for (let i = 0; i < 3; i++) tdFrond(x + (i - 1) * 3 * s, y, (16 + 6 * (i % 2)) * s, -Math.PI / 2 + (i - 1) * 0.45 + 0.5 * lean, 4.4 * s, cols[i % 2], x + 2 * i);
}
// Rurkowce: białe rurki z kolorowymi pióropuszami
function tdWorms(x, y, s, c) {
  const col = [TDC.coral1, TDC.coral4, TDC.coral3, TDC.coral2][c % 4];
  for (const [dx, h] of [
    [-3.5, 7],
    [0.5, 10],
    [4, 6],
  ]) {
    const tx = x + dx * s,
      ty = y - h * s;
    ctx.fillStyle = "#EDE3F5";
    rr(tx - 1.1 * s, ty, 2.2 * s, h * s, 1.1 * s);
    ctx.fill();
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.1 * s;
    ctx.lineCap = "round";
    for (let k = -2; k <= 2; k++) {
      const a = -Math.PI / 2 + 0.38 * k;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx + Math.cos(a) * 4 * s, ty + Math.sin(a) * 4 * s);
      ctx.stroke();
    }
  }
}
// Wodorosty (kołyszą się tylko w warstwie ruchomej – w pamięci podręcznej są nieruchome)
function tdKelp(x, y, s, v) {
  const n = 3 + Math.floor(2 * v);
  for (let i = 0; i < n; i++) {
    const bx = x + 5 * (i - (n - 1) / 2) * s,
      h = (20 + 12 * ((i * 0.37 + v) % 1)) * s;
    ctx.fillStyle = i % 2 ? TDC.kelp : TDC.kelpD;
    ctx.beginPath();
    ctx.moveTo(bx - 2.2 * s, y);
    for (let k = 0; k <= 6; k++) ctx.lineTo(bx + 3 * Math.sin(1.1 * k + 6 * v) * s - 2.2 * s * (1 - k / 7), y - (h * k) / 6);
    for (let k = 6; k >= 0; k--) ctx.lineTo(bx + 3 * Math.sin(1.1 * k + 6 * v) * s + 2.4 * s * (1 - k / 7), y - (h * k) / 6);
    ctx.closePath();
    ctx.fill();
  }
}
function tdColumn(x, y, s, v) {
  const h = (18 + 10 * v) * s,
    w = 6 * s;
  ctx.fillStyle = TDC.stoneD;
  rr(x - w - 2, y - 4, 2 * w + 4, 4, 1.5);
  ctx.fill();
  ctx.fillStyle = TDC.stone;
  ctx.fillRect(x - w, y - h, 2 * w, h - 3);
  ctx.fillStyle = TDC.stoneL;
  ctx.fillRect(x - w + 2, y - h, 2, h - 3);
  ctx.fillRect(x + 1, y - h, 1.5, h - 3);
  ctx.fillStyle = TDC.stoneD;
  if (v < 0.5) {
    // złamana kolumna
    ctx.beginPath();
    ctx.moveTo(x - w, y - h);
    ctx.lineTo(x - w + 4, y - h - 4);
    ctx.lineTo(x + 2, y - h - 1);
    ctx.lineTo(x + w, y - h - 5);
    ctx.lineTo(x + w, y - h);
    ctx.fill();
  } else {
    rr(x - w - 2, y - h - 4, 2 * w + 4, 5, 1.5);
    ctx.fill();
  }
  ctx.fillStyle = TDC.crustD;
  ell(x - 2, y - h + 2, 4, 2);
}
function tdCrysCluster(x, y, s) {
  const shard = (dx, h, w, col, rot) => {
    ctx.save();
    ctx.translate(x + dx * s, y);
    ctx.rotate(rot);
    ctx.fillStyle = TDC.crysD;
    ctx.beginPath();
    ctx.moveTo(-w * s, 0);
    ctx.lineTo(-w * s, -h * s * 0.7);
    ctx.lineTo(0, -h * s);
    ctx.lineTo(0, 0);
    ctx.fill();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -h * s);
    ctx.lineTo(w * s, -h * s * 0.7);
    ctx.lineTo(w * s, 0);
    ctx.fill();
    ctx.restore();
  };
  shard(-5, 10, 3, TDC.crys, -0.35);
  shard(5, 9, 3, TDC.crys, 0.4);
  shard(0, 15, 3.8, TDC.crysL, 0);
}
function tdShell(x, y, s, c) {
  if (c % 2) {
    // rozgwiazda
    ctx.fillStyle = "#FFB49A";
    ctx.save();
    ctx.translate(x, y - 3 * s);
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = 1.2566 * i - 1.57,
        b = a + 0.628;
      ctx.lineTo(Math.cos(a) * 5 * s, Math.sin(a) * 5 * s);
      ctx.lineTo(Math.cos(b) * 2 * s, Math.sin(b) * 2 * s);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  } else {
    // muszelka
    ctx.fillStyle = "#F9D3E4";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.arc(x, y, 5 * s, Math.PI, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = "#EBA9C6";
    for (const a of [-0.6, 0, 0.6]) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);
      ctx.fillRect(-0.5, -4.5 * s, 1, 4.5 * s);
      ctx.restore();
    }
  }
}
function tdArch(x, y, w, h, back) {
  ctx.fillStyle = back ? TDC.stoneD : TDC.stone;
  rr(x - w / 2 - 5, y - h, 10, h, 2);
  ctx.fill();
  rr(x + w / 2 - 5, y - h, 10, h, 2);
  ctx.fill();
  for (let i = 0; i < 7; i++) {
    const a0 = Math.PI + (i * Math.PI) / 6,
      a1 = Math.min(2 * Math.PI, Math.PI + ((i + 0.85) * Math.PI) / 6);
    ctx.beginPath();
    ctx.arc(x, y - h, w / 2 + 5, a0, a1);
    ctx.arc(x, y - h, w / 2 - 4, a1, a0, true);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = TDC.stoneL;
  ctx.fillRect(x - w / 2 - 3, y - h, 2, h);
  ctx.fillRect(x + w / 2 - 3, y - h, 2, h);
  ctx.fillStyle = TDC.crustD;
  ell(x - w / 2, y - h - 2, 6, 2.5);
  ell(x + 6, y - h - w / 2 - 3, 7, 2.5);
}
// Ozdoba przyklejona do ściany skały
function tdFaceDeco(d) {
  if (d.k === 0) tdShell(d.x, d.y, 0.9, 1);
  else if (d.k === 1) tdShell(d.x, d.y + 3, 0.8, 0);
  else {
    for (const [dx, dy, r] of [
      [0, 0, 2.6],
      [4.5, 1.5, 2],
      [-3.5, 2.5, 1.8],
    ]) {
      ctx.fillStyle = TDC.rockDD;
      circ(d.x + dx, d.y + dy, r);
      ctx.fillStyle = "#C9BFEA";
      circ(d.x + dx, d.y + dy - 0.4, r * 0.45);
    }
  }
}
const TD_CORALS = () => [TDC.coral1, TDC.coral2, TDC.coral3, TDC.coral4];
function tdDeco(d) {
  const { x, y, s, c, v } = d;
  switch (d.k) {
    case "coral":
      return tdCoral(x, y, s, TD_CORALS()[c], v);
    case "fan":
      return tdFan(x, y, s, [TDC.coral2, TDC.coral1, TDC.coral4, TDC.coral2][c], v);
    case "kelp":
      return tdKelp(x, y, s, v);
    case "col":
      return tdColumn(x, y, s, v);
    case "crys":
      return tdCrysCluster(x, y, 0.8 * s);
    case "anem":
      return tdAnemone(x, y, 0.8 * s, [TDC.coral1, TDC.coral4, TDC.coral2, TDC.coral3][c]);
    case "sponge":
      return tdSponge(x, y, 0.8 * s, c);
    case "sbush":
      return tdFrondTuft(x, y, 0.7 * s, 0, c);
    case "shell":
      return tdShell(x, y - 1, 0.8 * s, c);
    case "worms":
      return tdWorms(x, y, s, c);
    case "arch":
      return tdArch(x, y, 30, 26, 1);
  }
}
// Nieruchoma część mapy – rysowana raz do pamięci podręcznej
function tdDrawStatic(f) {
  const L = TD.L,
    E = tdEdges(),
    sc = tdScene();
  tdWalls(f);
  tdFloor(f);
  for (const t of sc.isles) tdIsle(t);
  // Zejścia między piętrami: różowa rampa opadająca po skale (jak w widoku 3/4 z referencji)
  for (const e of E) {
    if (e.k !== "s") continue;
    const y0 = Math.min(e.a[1], e.b[1]),
      y1 = Math.max(e.a[1], e.b[1]),
      x = e.a[0];
    ctx.fillStyle = TDC.rockD;
    rr(x - 17, y0, 34, y1 - y0 + 24, 8);
    ctx.fill();
    ctx.fillStyle = TDC.rock;
    rr(x - 17, y0, 29, y1 - y0 + 20, 8);
    ctx.fill();
    ctx.fillStyle = TDC.crustD;
    rr(x - 17, y0 - 6, 34, y1 - y0 + 24, 9);
    ctx.fill();
    ctx.fillStyle = TDC.crust;
    rr(x - 17, y0 - 8, 34, y1 - y0 + 23, 9);
    ctx.fill();
  }
  for (const d of sc.deco) tdDeco(d);
  for (const d of sc.face) tdFaceDeco(d);
  for (const t of sc.islets) tdIsle(t);
  for (const p of tdPads()) tdPadDisk(p.x, p.y);
  // Trasa z kamiennych płyt leżąca na podestach; dolny cień daje grubość płyt. Nieaktywna trasa jest przygaszona.
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const active of [0, 1]) {
    const mine = E.filter((e) => e.k !== "b" && (tdEdgeOn(e) ? 1 : 0) === active);
    ctx.globalAlpha = active ? 1 : 0.45;
    ctx.save();
    ctx.translate(0, 3);
    for (const e of mine) tdRoad(e, "rgba(120,70,130,.35)", 24);
    ctx.restore();
    for (const e of mine) tdRoad(e, TDC.pathE, 24);
    for (const e of mine) {
      ctx.save();
      ctx.translate(0, -1.5);
      tdRoad(e, e.k === "+" ? "#C4EAF6" : e.k === "-" ? "#D3CAF3" : TDC.path, 20);
      ctx.restore();
    }
    for (const e of mine) {
      const dx = e.b[0] - e.a[0],
        dy = e.b[1] - e.a[1],
        len = Math.hypot(dx, dy),
        ang = Math.atan2(dy, dx);
      ctx.fillStyle = "rgba(132,112,200,.32)";
      if (dy === 0) {
        // spoiny płyt i jasny tylny brzeg
        for (let d = 12; d < len - 4; d += 24) ctx.fillRect(e.a[0] + Math.sign(dx) * d - 0.8, e.a[1] - 10, 1.6, 17);
        ctx.fillStyle = TDC.pathL;
        ctx.fillRect(Math.min(e.a[0], e.b[0]), e.a[1] - 11.5, Math.abs(dx), 2.5);
      } else {
        // stopnie na zejściu
        const y0 = Math.min(e.a[1], e.b[1]),
          y1 = Math.max(e.a[1], e.b[1]);
        for (let y = y0 + 12; y < y1 - 6; y += 9) {
          ctx.fillStyle = TDC.pathE;
          ctx.fillRect(e.a[0] - 10, y, 20, 2.5);
          ctx.fillStyle = TDC.pathL;
          ctx.fillRect(e.a[0] - 10, y - 1.5, 20, 1.5);
        }
      }
      if (e.k === "") for (let d = 26; d < len - 14; d += 40) tdChevron(e.a[0] + (dx * d) / len, e.a[1] - 1.5 + (dy * d) / len, ang, 0.9, TDC.arrow);
    }
  }
  ctx.globalAlpha = 1;
  // Kolumny bąbelków (szybki skrót w górę)
  for (const e of E) {
    if (e.k !== "b") continue;
    const y0 = Math.min(e.a[1], e.b[1]),
      y1 = Math.max(e.a[1], e.b[1]),
      x = e.a[0];
    ctx.globalAlpha = tdEdgeOn(e) ? 1 : 0.45;
    ctx.fillStyle = "rgba(196,242,255,.3)";
    rr(x - 13, y0, 26, y1 - y0, 12);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.28)";
    ctx.fillRect(x - 9, y0 + 8, 3, y1 - y0 - 16);
    ctx.fillStyle = "rgba(120,200,235,.25)";
    ctx.fillRect(x + 6, y0 + 8, 3, y1 - y0 - 16);
    for (const y of [y0, y1]) {
      ctx.fillStyle = TDC.stoneD;
      ell(x, y + 2, 16, 6);
      ctx.fillStyle = TDC.stone;
      ell(x, y, 16, 5.5);
      ctx.fillStyle = "#8FD8EE";
      ell(x, y, 10, 3.2);
    }
    ctx.globalAlpha = 1;
  }
}
function tdStatic(f) {
  const k = S * dpr,
    W2 = Math.round(VW * k),
    H2 = Math.round(VH * k),
    key = [W2, H2, TD.lv, TD.st.ruins, TD.st.jam, TD.st.alg.join("")].join("|");
  if (TDST.k !== key) {
    TDST.cv = TDST.cv || document.createElement("canvas");
    TDST.cv.width = W2;
    TDST.cv.height = H2;
    // Na chwilę podmieniamy globalny ctx, żeby wszystkie funkcje rysowały do pamięci podręcznej.
    const main = ctx;
    ctx = TDST.cv.getContext("2d");
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.translate(f.mx, f.my);
    ctx.scale(f.sc, f.sc);
    try {
      tdDrawStatic(f);
    } catch (err) {
      console.error(err);
    }
    ctx = main;
    TDST.k = key;
  }
  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, GX * dpr, 0);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(TDST.cv, 0, 0, W2 / dpr, H2 / dpr);
  ctx.restore();
}

// ---------- elementy ruchome ----------
function tdGate(x, y) {
  const pulse = 0.5 + 0.5 * Math.sin(3 * T),
    g = ctx.createLinearGradient(0, y - 46, 0, y + 10);
  g.addColorStop(0, "#1A2468");
  g.addColorStop(1, "#2D57A8");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x - 16, y + 12);
  ctx.lineTo(x - 16, y - 28);
  ctx.arc(x, y - 28, 16, Math.PI, 0);
  ctx.lineTo(x + 16, y + 12);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = `rgba(127,224,245,${0.18 + 0.2 * pulse})`;
  circ(x, y - 16, 15);
  ctx.strokeStyle = `rgba(160,238,255,${0.6 + 0.4 * pulse})`;
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  // Płynne fale: gładkie linie przesuwają się w dół przez portal i znikają przy krawędziach
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - 15, y + 12);
  ctx.lineTo(x - 15, y - 28);
  ctx.arc(x, y - 28, 15, Math.PI, 0);
  ctx.lineTo(x + 15, y + 12);
  ctx.closePath();
  ctx.clip();
  const span = 48,
    top = y - 40;
  for (let i = 0; i < 4; i++) {
    const p = (0.35 * T + i / 4) % 1,
      yy = top + span * p,
      fade = Math.sin(Math.PI * p);
    ctx.strokeStyle = `rgba(170,240,255,${(0.35 + 0.5 * pulse) * fade})`;
    ctx.lineWidth = 1.6 + 1.2 * fade;
    ctx.beginPath();
    for (let k = 0; k <= 24; k++) {
      const px = x - 14 + (28 * k) / 24,
        py = yy + 2.4 * Math.sin(0.55 * k + 2.2 * T + i * 1.3);
      k ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();
  tdArch(x, y + 12, 34, 40, 0);
  if (TD.gateFx > 0) {
    ctx.fillStyle = `rgba(190,245,255,${0.45 * TD.gateFx})`;
    circ(x, y - 16, 18 + 14 * (1 - TD.gateFx));
  }
  ctx.fillStyle = TDC.stoneL;
  rr(x - 6, y - 50, 12, 8, 2);
  ctx.fill();
  ctx.fillStyle = "#7FE0F5";
  circ(x, y - 46, 2.4);
}
// Kryształ-serce twierdzy; pęka, gdy ubywa żyć
function tdBase(x, y) {
  const hp = TD.lives / TD.L.lives,
    s = Math.sin(2 * T);
  ctx.fillStyle = "rgba(214,196,248,.28)";
  ctx.beginPath();
  ctx.ellipse(x, y - 8, 34, 50, 0, Math.PI, 2 * Math.PI);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.18)";
  ctx.beginPath();
  ctx.ellipse(x - 12, y - 36, 8, 18, -0.3, 0, 6.283);
  ctx.fill();
  for (const side of [-1, 1]) {
    const cx = x + 27 * side;
    ctx.fillStyle = TDC.stone;
    ctx.fillRect(cx - 5, y - 40, 10, 40);
    ctx.fillStyle = TDC.stoneL;
    ctx.fillRect(cx - 3, y - 40, 2, 40);
    ctx.fillStyle = TDC.stoneD;
    rr(cx - 7, y - 44, 14, 5, 1.5);
    ctx.fill();
    ctx.fillStyle = `rgba(255,210,122,${0.25 + 0.1 * s})`;
    circ(cx, y - 52, 9);
    ctx.fillStyle = TDC.rockDD;
    rr(cx - 4, y - 59, 8, 3, 1);
    ctx.fill();
    ctx.fillStyle = TDC.lamp;
    rr(cx - 3.2, y - 56, 6.4, 8, 2);
    ctx.fill();
    // proporczyk
    ctx.fillStyle = "#8E6CCB";
    ctx.beginPath();
    ctx.moveTo(cx - 4, y - 38);
    ctx.lineTo(cx + 4, y - 38);
    ctx.lineTo(cx + 4, y - 22);
    ctx.lineTo(cx, y - 25);
    ctx.lineTo(cx - 4, y - 22);
    ctx.fill();
  }
  ctx.fillStyle = TDC.stoneD;
  rr(x - 36, y - 6, 72, 10, 4);
  ctx.fill();
  ctx.fillStyle = TDC.stone;
  rr(x - 30, y - 12, 60, 8, 3);
  ctx.fill();
  ctx.fillStyle = TDC.stoneL;
  rr(x - 30, y - 12, 60, 2.5, 1.2);
  ctx.fill();
  const cy = y - 36 + 3 * s,
    shake = TD.fear > 0 && TD.fear < 5 ? 2 * Math.sin(50 * T) : 0;
  ctx.fillStyle = `rgba(169,230,250,${0.18 + 0.2 * hp + 0.08 * s})`;
  circ(x + shake, cy, 24);
  ctx.save();
  ctx.translate(x + shake, cy);
  ctx.fillStyle = hp > 0.35 ? TDC.crysD : "#9AA3C8";
  ctx.beginPath();
  ctx.moveTo(0, -20);
  ctx.lineTo(-11, -8);
  ctx.lineTo(-11, 8);
  ctx.lineTo(0, 20);
  ctx.fill();
  ctx.fillStyle = hp > 0.35 ? TDC.crys : "#B8C0DE";
  ctx.beginPath();
  ctx.moveTo(0, -20);
  ctx.lineTo(11, -8);
  ctx.lineTo(11, 8);
  ctx.lineTo(0, 20);
  ctx.fill();
  ctx.fillStyle = TDC.crysL;
  ctx.beginPath();
  ctx.moveTo(0, -20);
  ctx.lineTo(5, -8);
  ctx.lineTo(0, 6);
  ctx.lineTo(-4, -8);
  ctx.fill();
  if (hp < 0.5) {
    ctx.strokeStyle = "rgba(60,60,120,.6)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-3, -12);
    ctx.lineTo(2, -3);
    ctx.lineTo(-2, 4);
    ctx.lineTo(3, 12);
    ctx.stroke();
  }
  ctx.restore();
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
  // gotowa moc: pulsujący krąg i bańka nad głową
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
    ctx.fillStyle = "rgba(205,240,255,.75)";
    circ(x, by, 6);
    ctx.fillStyle = "#fff";
    circ(x - 2, by - 2, 1.6);
  }
  ctx.save();
  ctx.translate(x + (scared ? 1.5 * Math.sin(40 * T) : 0), y + 2);
  try {
    drawMouse();
  } catch (err) {}
  ctx.restore();
  Object.assign(P, saved);
  won = savedWon;
  menuOpen = savedMenu;
}
