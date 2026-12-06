// 26_podwodna_wyglad.js — Podwodna twierdza, część 1: stałe interfejsu (TDUI, TDF, tdTf), tło z referencji, zwierzęta w tle,
// wyspy w stylu pozostałych biomów (tdMakeIsle/tdIsle), scena (tdScene), ściany, dno, ścieżka. Dekoracje i obiekty są w 26a.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Tło z referencji: wspólne dla map, a mapa z polem bg w TD_LEVELS ma własne (np. wrak statku). Obrazki ładowane raz (TD_BGI).
const TD_BGI = {};
function tdBgImg() {
  const src = (TD.L && TD.L.bg) || "img/tlo_podwodna.webp";
  if (!TD_BGI[src]) (TD_BGI[src] = new Image()).src = src;
  return TD_BGI[src];
}
const TDBG0 = tdBgImg(); // wspólne tło ładuje się od razu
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
// Kamera: mapa w skali 1:1 (TD_W×TD_H, np. 960×540), ekran pokazuje jej wycinek; przesuwanie palcem (99_start → tdCamDrag).
// TD_CAM_T / TD_CAM_B – zapas nad i pod mapą na górny i dolny pasek HUD, żeby dało się odsłonić skraje mapy.
const TD_CAM_T = 34,
  TD_CAM_B = 50,
  TDcam = { x: 0, y: 0 };
function tdCamClamp() {
  const x0 = 0,
    x1 = TD_W - VW,
    y0 = -TD_CAM_T,
    y1 = TD_H + TD_CAM_B - VH;
  TDcam.x = x1 <= x0 ? (x0 + x1) / 2 : Math.max(x0, Math.min(x1, TDcam.x));
  TDcam.y = y1 <= y0 ? (y0 + y1) / 2 : Math.max(y0, Math.min(y1, TDcam.y));
}
// Ustawia widok tak, żeby punkt mapy (x, y) był na środku ekranu (o ile pozwalają brzegi mapy)
function tdCamTo(x, y) {
  TDcam.x = x - VW / 2;
  TDcam.y = y - VH / 2;
  tdCamClamp();
}
function tdCamDrag(dx, dy) {
  TDcam.x -= dx;
  TDcam.y -= dy;
  tdCamClamp();
}
function tdTf() {
  if (TD.L) tdCamClamp(); // po obrocie telefonu / zmianie okna
  return { sc: 1, mx: -TDcam.x, my: -TDcam.y };
}
// Widoczny prostokąt mapy (współrzędne mapy) – menu przy kręgu mieści się w nim
function tdView() {
  const f = tdTf();
  return { x0: -f.mx / f.sc, y0: -f.my / f.sc, x1: (VW - f.mx) / f.sc, y1: (VH - f.my) / f.sc };
}

// ---------- tło ----------
function tdBG() {
  if (!TD.L || TD.L.look === "sky") return tdSkyBG(tdTf()); // Podniebne Królestwo i ekran wyboru map (28)
  if (TD.L && TD.L.look === "pz") return tdPzBG(); // Skarb Prozura – tło rysowane kodem (26h)
  const g = ctx.createLinearGradient(0, 0, 0, VH);
  g.addColorStop(0, TDC.sky1);
  g.addColorStop(0.45, TDC.sky2);
  g.addColorStop(1, TDC.sky3);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VW, VH);
  tdBgPic(0.35); // obraz powoli faluje w górę i w dół (35% krycia, jak ustalono)
  // Odcień wody danej mapy (tdPal) na obrazku tła
  ctx.fillStyle = TDC.tint;
  ctx.fillRect(0, 0, VW, VH);
  tdVista(tdTf()); // wielki widok w tle w temacie mapy (26k)
  // Poświata z góry, miękkie pasma światła, ławice rybek i przygaszone boki – jak w Skarbie Prozura (26h)
  tdPzLight(tdTf());
}
// Obrazek tła z referencji (TD.L.bg albo wspólny), przeskalowany raz do TDBGC, z krycia alpha
function tdBgPic(alpha) {
  const TDBG = tdBgImg();
  if (TDBG.complete && TDBG.naturalWidth) {
    const iw = TDBG.naturalWidth,
      ih = TDBG.naturalHeight,
      fit = Math.max(VW / iw, (1.06 * VH) / ih),
      w = iw * fit,
      h = ih * fit,
      k = S * dpr,
      W2 = Math.round(w * k),
      H2 = Math.round(h * k),
      key = W2 + "|" + H2 + "|" + TDBG.src;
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
    const drift = (0.5 + 0.5 * Math.sin(0.12 * T)) * (h - VH);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(TDBGC.cv, Math.round(((VW - w) / 2) * k) / k, Math.round(-drift * k) / k, W2 / k, H2 / k);
    ctx.restore();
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
    big: [L.gate, L.base, L.mouse, ...(L.flag ? [L.flag] : []), ...(L.ruins ? [[L.ruins.x, L.ruins.y]] : []), ...(L.chests || [])],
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
    const pz = tdRich(); // gęsto obsadzona ściana skały (tdPzFace w 26h) – na wszystkich mapach
    for (let i = 0; i < (pz ? Math.round((x1 - x0) / 9) : 3); i++) {
      const x = x0 + 24 + r() * (x1 - x0 - 48);
      if (x < 14 || x > TD_W - 14 || vert.some((e) => Math.abs(x - e.a[0]) < 28) || K.small.some(([px, py]) => Math.abs(x - px) < (pz ? 24 : 30) && py > y)) continue;
      if (pz && ((((x - x0 - 38) % 74) + 74) % 74 < 10 || (((x - x0 - 38) % 74) + 74) % 74 > 64 || sc.face.some((d) => d.y > y && d.y < y + 50 && Math.abs(d.x - x) < 11))) continue;
      sc.face.push({ x, y: pz ? y + 29 + 6 * r() : y + 22 + 4 * r(), k: pz ? Math.floor(7 * r()) : i % 3, c: Math.floor(4 * r()), v: r() });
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
    L.bands.some(([x0, x1, by]) => (x < TD_W / 2 ? x0 < 4 : x1 > TD_W - 4) && y > by - 70 && y < by + 46);
  for (const side of ["L", "R"]) {
    const ex = side === "L" ? 0 : TD_W;
    for (let y = 30 + 20 * r(); y < TD_H - 20; y += 44 + 34 * r()) {
      const big = !busy(ex, y, 52);
      sc.rocks[side].push({ y, rad: big ? 9 + 7 * r() : 5 + 3 * r(), k: big ? Math.floor(6 * r()) : -1, s: 0.75 + 0.35 * r(), moss: r() < 0.6 });
    }
    // Liście z pierwszego planu przy krawędzi ekranu
    for (let y = 70 + 60 * r(); y < TD_H - 40; y += 110 + 90 * r()) if (!busy(ex, y, 64)) sc.fg.push({ side, y, s: 0.8 + 0.3 * r(), wis: r() < 0.5 });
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
    M = W.misc == null ? 1 : W.misc, // drobne ozdoby (ukwiały, gąbki, kępki, rurkowce)
    ok = (x, y, h) => {
      for (const e of vert) {
        const y0 = Math.min(e.a[1], e.b[1]),
          y1 = Math.max(e.a[1], e.b[1]);
        if (Math.abs(x - e.a[0]) < 30 && y > y0 - 30 && y - h < y1 + 30) return false;
      }
      for (const [px, py] of K.small) if (Math.abs(x - px) < 30 && y - Math.min(h, W.hcap || 99) < py + 22 && y > py - 34) return false; // hcap: wysokie ozdoby mogą chować się za wysepką kręgu
      for (const [px, py] of K.big) if (Math.abs(x - px) < 46 && Math.abs(y - py) < 70) return false;
      return true;
    },
    kinds = [
      ["coral", 2 * W.coral, 20],
      ["fan", 1 * W.coral, 22],
      ["kelp", 1.4 * W.kelp, 30],
      ["anem", 1.2 * M, 12],
      ["sponge", 0.8 * M, 16],
      ["sbush", 1 * M, 18],
      ["shell", 0.6, 6],
      ["gcrys", W.gcrys || 0, 22], // złote kryształy (Skarb Prozura, 26h)
      ["pebble", W.pebble || 0, 8], // kamyki z muszelką (26h)
      ["cbush", W.cbush || 0, 26], // kępa kilku korali (26h)
      ["pstar", W.pstar || 0, 8], // rozgwiazda i muszla na piasku (26h)
      ["pcoin", W.pcoin || 0, 8], // rozsypane monety i perły (26h)
      // mapa wraku: ozdoby z zatopionego statku (rysuje tdWreckDeco w 26g)
      ...Object.keys(W.props || {}).map((k) => [k, W.props[k], TD_PROP_H[k] || 14]), // rekwizyty w temacie mapy (26j)
      ...(W.wreck
        ? [
            ["barrel", 1.3 * W.wreck, 18],
            ["crate", 1 * W.wreck, 18],
            ["coins", 0.8 * W.wreck, 8],
            ["bottle", 0.5 * W.wreck, 14],
            ["anchor", 0.45 * W.wreck, 30],
            ["cannon", 0.45 * W.wreck, 14],
            ["wheel", 0.35 * W.wreck, 24],
            ["post", 0.35 * W.wreck, 30],
          ]
        : []),
    ],
    total = kinds.reduce((s, k) => s + k[1], 0),
    pick = () => {
      let v = r() * total;
      for (const k of kinds) if ((v -= k[1]) <= 0) return k;
      return kinds[0];
    };
  for (const [x0, x1, y] of bands) {
    const top = y - 14; // tylny brzeg podestu, za trasą
    for (let x = Math.max(x0, -6) + 10; x < Math.min(x1, TD_W + 6) - 8; x += (12 + 15 * r()) * (W.gap || 1)) {
      const [k, , h] = pick();
      if (ok(x, top, h)) out.push({ k, x, y: top + 1, s: (0.75 + 0.45 * r()) * (W.scale || 1), c: Math.floor(4 * r()), v: r() });
      if (r() < 0.45 * (W.worms == null ? M : W.worms) && ok(x + 7, top, 10)) out.push({ k: "worms", x: x + 7, y: top, s: 0.7 + 0.3 * r(), c: Math.floor(4 * r()), v: r() });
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
    ctx.fillStyle = TDC.wall;
    ctx.beginPath();
    ctx.moveTo(outer, top);
    for (let y = top; y <= bottom; y += 8) ctx.lineTo(tdWallEdge(side, y) - 4 * dir, y);
    ctx.lineTo(outer, bottom);
    ctx.fill();
    for (const b of sc.rocks[side]) {
      const cx = tdWallEdge(side, b.y) - dir * b.rad * 0.35,
        y = b.y - 0.75 * b.rad;
      ctx.fillStyle = TDC.wallB;
      rr(cx - b.rad, y, 2 * b.rad, 1.55 * b.rad, 0.7 * b.rad);
      ctx.fill();
      ctx.fillStyle = TDC.wallBL;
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
