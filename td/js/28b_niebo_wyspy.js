// 28b_niebo_wyspy.js — Little Bean Defense, Podniebne Królestwo: pływające wyspy (widok 3/4, flat-lay jak we wzorze):
// zielony wierzch z fakturą (plamy jaśniejszej i ciemniejszej trawy, kępki źdźbeł, drobinki, nierówny tylny brzeg),
// trawa zwisająca nierówną falką i źdźbłami na ścianę, lawendowa ściana skały z kamyczkami,
// pod spodem zaokrąglone skalne bryły w trzech odcieniach – jasna lewa ścianka, środek, ciemna prawa; zwisające pnącza.
// Kształty z danych mapy (L.sky.isles w 24b): ["r", x, y, szer, wys] zaokrąglony prostokąt, ["e", x, y, rx, ry] elipsa.
// Wyspa złożona z kilku kształtów rysuje się jako jedna. Kręgi pod wieże poza wyspami dostają własną małą wysepkę.

// Dokłada kształt do bieżącej ścieżki (bez beginPath), przesunięty o dy w dół
function skyShapeAdd(sh, dy) {
  if (sh[0] === "e") {
    ctx.moveTo(sh[1] + sh[3], sh[2] + dy);
    ctx.ellipse(sh[1], sh[2] + dy, sh[3], sh[4], 0, 0, 6.283);
    return;
  }
  const [, x, y0, w, h] = sh,
    y = y0 + dy,
    r = Math.min(h / 2, 26);
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
// Cała wyspa jako jedna ścieżka (suma kształtów)
function skyGroupPath(G, dy) {
  ctx.beginPath();
  for (const sh of G.g) skyShapeAdd(sh, dy || 0);
}
// Dolny (albo górny – top) brzeg wierzchu kształtu w danym x; poza kształtem ±Infinity
function skyShapeBot(sh, x, top) {
  if (sh[0] === "e") {
    const k = (x - sh[1]) / sh[3];
    if (Math.abs(k) >= 1) return top ? Infinity : -Infinity;
    return sh[2] + (top ? -1 : 1) * sh[4] * Math.sqrt(1 - k * k);
  }
  const [, x0, y0, w, h] = sh,
    r = Math.min(h / 2, 26);
  if (x < x0 || x > x0 + w) return top ? Infinity : -Infinity;
  const dx = x < x0 + r ? x0 + r - x : x > x0 + w - r ? x - (x0 + w - r) : 0,
    e = r - Math.sqrt(Math.max(0, r * r - dx * dx));
  return top ? y0 + e : y0 + h - e;
}
function skyInShape(sh, x, y) {
  if (sh[0] === "e") return ((x - sh[1]) / sh[3]) ** 2 + ((y - sh[2]) / sh[4]) ** 2 < 1;
  return x > sh[1] + 4 && x < sh[1] + sh[3] - 4 && y > sh[2] + 3 && y < sh[2] + sh[4] - 3;
}
function skyBot(G, x) {
  let b = -Infinity;
  for (const sh of G.g) b = Math.max(b, skyShapeBot(sh, x));
  return b;
}
function skyTop(G, x) {
  let b = Infinity;
  for (const sh of G.g) b = Math.min(b, skyShapeBot(sh, x, 1));
  return b;
}
// Losowy punkt na wierzchu wyspy
function skyPointIn(G, r) {
  for (let i = 0; i < 20; i++) {
    const x = G.x0 + r() * (G.x1 - G.x0),
      y = G.y0 + r() * (G.front - G.y0);
    if (G.g.some((sh) => skyInShape(sh, x, y))) return [x, y];
  }
  return null;
}
// Lista wysp mapy z wyliczonymi bryłami, fakturą i pnączami (raz na mapę, w TD.skyI)
function skyIsles() {
  if (TD.skyI) return TD.skyI;
  const L = TD.L,
    r = tdRng(L.seed + 3),
    list = L.sky.isles.map((G) => Object.assign({}, G)),
    vert = []; // pionowe odcinki trasy (schody, wodospad) – bez pnączy pod nimi
  for (let i = 1; i < L.A.length; i++) if (L.A[i][2] === "s" || L.A[i][2] === "b") vert.push(L.A[i][0]);
  // wysepki pod kręgi: różna wielkość, niektóre z garbem z boku, co druga cieplejsza
  for (const [x, y] of L.pads)
    if (!list.some((G) => G.g.some((sh) => skyInShape(sh, x, y)))) {
      const rx = 24 + 8 * r(),
        g = [["e", x, y + 1, rx, 12.5 + 3 * r()]],
        side = r() < 0.5 ? -1 : 1;
      if (r() < 0.5) g.push(["e", x + side * (rx - 4), y + 3 + 3 * r(), 9 + 5 * r(), 7 + 2 * r()]);
      list.push({ g, face: 9 + 5 * r(), cone: 24 + 14 * r(), small: 1, pal: r() < 0.5 ? 1 : 0 });
    }
  for (const G of list) {
    G.x0 = Math.min(...G.g.map((sh) => (sh[0] === "e" ? sh[1] - sh[3] : sh[1])));
    G.x1 = Math.max(...G.g.map((sh) => (sh[0] === "e" ? sh[1] + sh[3] : sh[1] + sh[3])));
    G.y0 = Math.min(...G.g.map((sh) => (sh[0] === "e" ? sh[2] - sh[4] : sh[2])));
    G.front = Math.max(...G.g.map((sh) => sh[2] + sh[4]));
    const span = G.x1 - G.x0,
      area = span * (G.front - G.y0);
    // skalne bryły pod spodem: najgłębsze pod środkiem wyspy
    if (!G.small && !G.thick) (G.face = Math.round(G.face * 1.45)), (G.thick = 1); // grubsza kamienna ściana, płytsze bryły
    // jedna wspólna skalna bryła pod całą wyspą: spód z kilku „sopli”, najgłębszy blisko środka
    const def = [];
    for (let x = G.x0 + 3; x <= G.x1 - 3; x += 3) if (skyBot(G, x) > -Infinity) def.push(x);
    G.prof = [];
    if (def.length > 2) {
      const xs = def[0],
        xe = def[def.length - 1],
        n = Math.max(2, Math.round((xe - xs) / 62)),
        deep = 1 + Math.floor(r() * (n - 1));
      G.prof.push({ x: xs, d: 0 });
      for (let i = 1; i < n; i++) {
        let x = xs + ((xe - xs) * (i + 0.3 * (r() - 0.5))) / n;
        x = def.reduce((a, b) => (Math.abs(b - x) < Math.abs(a - x) ? b : a));
        const f = Math.sin((Math.PI * i) / n);
        G.prof.push({ x, d: G.cone * (i === deep ? 1 : 0.35 + 0.45 * f * (0.7 + 0.3 * r())) });
      }
      G.prof.push({ x: xe, d: 0 });
    }
    // faktura trawy
    G.patch = [];
    for (let i = 0; i < area / (G.small ? 300 : 1500); i++) {
      const p = skyPointIn(G, r);
      if (p) G.patch.push({ x: p[0], y: p[1], rx: (G.small ? 5 : 10) + (G.small ? 5 : 20) * r(), ry: 3 + 5 * r(), c: r() < 0.55 ? 0 : 1 });
    }
    G.tuft = [];
    for (let i = 0; i < area / (G.small ? 260 : 650); i++) {
      const p = skyPointIn(G, r);
      if (p) G.tuft.push({ x: p[0], y: p[1], s: 0.7 + 0.5 * r(), c: r() < 0.5 ? 0 : 1 });
    }
    G.dot = [];
    for (let i = 0; i < area / 420; i++) {
      const p = skyPointIn(G, r);
      if (p) G.dot.push({ x: p[0], y: p[1] });
    }
    // nierówny brzeg trawy: z przodu zwisające fale i źdźbła, z tyłu sterczące źdźbła
    G.lip = [];
    for (let x = G.x0 + 4; x < G.x1 - 3; x += 5 + 5 * r()) G.lip.push({ x, r: 2.6 + 2.6 * r(), blade: r() < 0.18 ? 4 + 6 * r() : 0 });
    G.back = [];
    for (let x = G.x0 + 8; x < G.x1 - 8; x += 4 + 7 * r()) if (r() < 0.6) G.back.push({ x, h: 2 + 3 * r(), w: 1.6 + 1.4 * r() });
    // kamyczki w ścianie skały
    G.peb = [];
    if (!G.small)
      for (let x = G.x0 + 14; x < G.x1 - 14; x += 18 + 40 * r()) {
        if (r() < 0.6) G.peb.push({ x, dy: 9 + (G.face - 12) * r(), rx: 2.2 + 2.6 * r(), ry: 1.6 + 1.4 * r() });
      }
    // pnącza zwisające ze ściany
    G.vines = [];
    if (!G.small)
      for (let i = 0; i < span / 110; i++) {
        const x = G.x0 + 30 + r() * (span - 60);
        if (x < 6 || x > TD_W - 6 || vert.some((vx) => Math.abs(vx - x) < 30) || skyBot(G, x) === -Infinity) continue;
        G.vines.push({ x, l: 16 + 26 * r(), ph: 6 * r() });
      }
  }
  list.sort((a, b) => a.front - b.front); // od tyłu do przodu
  return (TD.skyI = list);
}
// Dolny brzeg ściany skały w x (spód wyspy, z którego wiszą bryły)
function skyFaceBot(G, x) {
  return skyBot(G, x) + G.face - 1;
}
// Skalna bryła pod wyspą – przerysowana ze skał na obrazie tła (td/img/tlo_niebo.webp): jedna bryła od trawy w dół,
// pionowe słupy-ścianki (jak bazalt), dół zwęża się kanciasto do czubków (wierzchołki G.prof). Ścianka, której spód opada
// w prawo – jasna (lewa strona czubka), wznosi się – ciemna; w jasnych wąski jaśniejszy słup. Rogi lekko stępione.
function skyRockPts(G) {
  const P = G.prof,
    fb = (x) => skyFaceBot(G, x),
    pts = [[P[0].x, fb(P[0].x)]];
  for (let i = 1; i < P.length - 1; i++) {
    const L = P[i - 1],
      c = P[i],
      mx = (L.x + c.x) / 2;
    if (i > 1) pts.push([mx, fb(mx) + 0.4 * Math.min(L.d, c.d)]); // wcięcie między czubkami
    // czubek: krótki płaski spód zamiast igły
    pts.push([c.x - 7, fb(c.x) + c.d * 0.85], [c.x + 5, fb(c.x) + c.d * 0.8]);
  }
  const e = P[P.length - 1];
  pts.push([e.x, fb(e.x)]);
  return pts;
}
// Obrys całej bryły (górą po ścianie, dołem po kanciastych czubkach), przesunięty o ox, oy
function skyRockPath(G, pts, ox, oy) {
  ctx.beginPath();
  let first = true;
  for (let x = pts[0][0]; x <= pts[pts.length - 1][0]; x += 3) {
    const y = skyBot(G, x);
    if (y === -Infinity) continue;
    first ? ctx.moveTo(x + ox, y + 3 + oy) : ctx.lineTo(x + ox, y + 3 + oy);
    first = false;
  }
  for (let i = pts.length - 1; i >= 0; i--) ctx.lineTo(pts[i][0] + ox, pts[i][1] + oy);
  ctx.closePath();
}
function skyRockMass(G) {
  const P = G.prof;
  if (!P || P.length < 3) return;
  const pts = skyRockPts(G);
  ctx.lineJoin = "round";
  ctx.lineWidth = 5; // stępione rogi
  // jednolita bryła: ciemny brzeg od dołu i z prawej, reszta w jednym kolorze (bez pasków)
  ctx.fillStyle = ctx.strokeStyle = SKY.rockD;
  skyRockPath(G, pts, 0, 0);
  ctx.fill();
  ctx.stroke();
  ctx.save();
  skyRockPath(G, pts, 0, 0);
  ctx.clip();
  ctx.fillStyle = ctx.strokeStyle = SKY.rock;
  skyRockPath(G, pts, -5, -8);
  ctx.fill();
  ctx.stroke();
  // wtopione płaskie kamienie: poziome zaokrąglone płytki w rzędach (jak cegiełki, z przesunięciem),
  // ciemniejsze i co któraś jaśniejsza – wzór ze skał od użytkowniczki
  const ymax = Math.max(...pts.map((p) => p[1]));
  for (let row = 0, y = skyBot(G, (G.x0 + G.x1) / 2) + 12; y < ymax - 4; y += 11, row++)
    for (let x = G.x0 + 6 + (row % 2) * 13, k = 0; x < G.x1 - 8; x += 26, k++) {
      const h = (row * 31 + k * 17 + Math.round(G.x0)) % 7;
      if (h > 3) continue;
      const w = 10 + ((h * 5) % 9),
        top = skyBot(G, x + w / 2);
      if (top === -Infinity || y < top + 8) continue;
      ctx.fillStyle = h === 1 ? SKY.rockL : SKY.rockD;
      rr(x, y + (k % 2), w, 4.6, 2.3);
      ctx.fill();
    }
  // kilka rys: od czubka ukośnie w górę (jedna na czubek, nie wszędzie)
  ctx.strokeStyle = SKY.rockD;
  ctx.lineWidth = 1.4;
  ctx.lineCap = "round";
  for (let i = 1; i < P.length - 1; i++) {
    if (i % 2 === 0 || P[i].d < 20) continue;
    const x = P[i].x,
      fb = skyFaceBot(G, x);
    ctx.beginPath();
    ctx.moveTo(x - 4, fb + P[i].d * 0.72);
    ctx.lineTo(x - 7, fb + P[i].d * 0.45);
    ctx.lineTo(x - 4, fb + P[i].d * 0.25);
    ctx.stroke();
  }
  ctx.restore();
}
function tdSkyIsle(G) {
  const face = G.face,
    v = G.pal ? "2" : "", // odcień trawy
    gr = SKY["grass" + v],
    grL = SKY["grassL" + v],
    grM = SKY["grassM" + v],
    grD = SKY["grassD" + v];
  // ściana skały: wyspa „wyciągnięta” w dół, ciemniejszy pas u dołu
  ctx.fillStyle = SKY.rock;
  for (let dy = 2; dy <= face; dy += 2) {
    skyGroupPath(G, dy);
    ctx.fill();
  }
  skyRockMass(G); // słupy skały od trawy w dół
  for (const v of G.vines) skyVine(v.x, skyBot(G, v.x) + face - 4, v.l, v.ph);
  // trawa zwisająca na ścianę: nierówne fale i pojedyncze źdźbła
  ctx.fillStyle = grD;
  skyGroupPath(G, 4);
  ctx.fill();
  for (const p of G.lip) {
    const b = skyBot(G, p.x);
    if (b === -Infinity) continue;
    circ(p.x, b + 3, p.r);
    if (p.blade) {
      ctx.beginPath();
      ctx.moveTo(p.x - 1.8, b + 3);
      ctx.lineTo(p.x + 0.6, b + 3 + p.r + p.blade);
      ctx.lineTo(p.x + 2, b + 3);
      ctx.closePath();
      ctx.fill();
    }
  }
  // sterczące źdźbła na tylnym brzegu
  ctx.fillStyle = gr;
  for (const p of G.back) {
    const t = skyTop(G, p.x);
    if (t === Infinity) continue;
    ctx.beginPath();
    ctx.moveTo(p.x - p.w, t + 2);
    ctx.lineTo(p.x + 0.3 * p.w, t - p.h);
    ctx.lineTo(p.x + p.w, t + 2);
    ctx.closePath();
    ctx.fill();
  }
  // wierzch z fakturą (przycięty do kształtu wyspy)
  skyGroupPath(G, 0);
  ctx.fill();
  ctx.save();
  skyGroupPath(G, 0);
  ctx.clip();
  for (const p of G.patch) {
    ctx.fillStyle = p.c ? grL : grM;
    ell(p.x, p.y, p.rx, p.ry);
  }
  for (const t of G.tuft) skyTuft(t.x, t.y, t.s, t.c ? grD : grM);
  ctx.fillStyle = SKY.grassS;
  for (const d of G.dot) circ(d.x, d.y, 0.9);
  ctx.restore();
}
// Kępka trawy: trzy źdźbła
function skyTuft(x, y, s, col) {
  ctx.fillStyle = col;
  for (const [dx, h, lean] of [
    [-2.4, 4, -1.2],
    [0, 5.6, 0.3],
    [2.4, 3.8, 1.4],
  ]) {
    ctx.beginPath();
    ctx.moveTo(x + (dx - 1) * s, y);
    ctx.lineTo(x + (dx + lean) * s, y - h * s);
    ctx.lineTo(x + (dx + 1) * s, y);
    ctx.closePath();
    ctx.fill();
  }
}
// Pnącze: łodyżka z listkami na przemian
function skyVine(x, y, l, ph) {
  ctx.strokeStyle = SKY.vine;
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + 3 * Math.sin(ph), y + l / 2, x + 2 * Math.sin(ph + 1), y + l);
  ctx.stroke();
  for (let d = 6, i = 0; d < l; d += 6, i++) {
    ctx.fillStyle = i % 2 ? SKY.vine : SKY.vineL;
    ell(x + (i % 2 ? 3.2 : -3.2) + 1.5 * Math.sin(ph + d / l), y + d, 3, 1.8);
  }
}
