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
    G.lobes = [];
    if (G.small) G.lobes.push({ xa: G.x0 + 4, xb: G.x1 - 4, xm: (G.x0 + G.x1) / 2 + 4 * (r() - 0.5), d: G.cone * (0.85 + 0.15 * r()) });
    else
      for (let x = G.x0 + 8; x < G.x1 - 30; ) {
        let xb = Math.min(G.x1 - 8, x + 48 + 64 * r());
        if (G.x1 - 8 - xb < 36) xb = G.x1 - 8;
        const mid = (x + xb) / 2,
          f = Math.pow(Math.sin((Math.PI * (mid - G.x0)) / span), 0.7);
        if (skyBot(G, x + 1) > -Infinity && skyBot(G, xb - 1) > -Infinity)
          G.lobes.push({ xa: x + 1, xb: xb - 1, xm: x + (xb - x) * (0.4 + 0.2 * r()), d: G.cone * (0.4 + 0.6 * f) * (0.7 + 0.3 * r()), chip: r() < 0.5 });
        x = xb;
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
// Obrys bryły skalnej z płaskimi ściankami (jak ciosany kamień, bez ostrych kolców): pełny obrys albo ścianka –
// part "L" jasna lewa, "R" ciemna prawa (środek zostaje w tonie podstawowym)
function skyLobePts(G, l) {
  const ya = skyFaceBot(G, l.xa),
    yb = skyFaceBot(G, l.xb),
    tip = Math.max(ya, yb) + l.d * 0.5, // płytsze bryły, płaski spód (jak we wzorze)
    w = l.xb - l.xa,
    d = tip - Math.min(ya, yb);
  return {
    ya, yb, tip, w, d,
    P1: [l.xa + 0.08 * w, ya + 0.7 * (tip - ya)],
    P2: [l.xa + 0.24 * w, tip],
    P3: [l.xb - 0.3 * w, tip - 0.12 * d],
    P4: [l.xb - 0.07 * w, yb + 0.62 * (tip - yb)],
  };
}
function skyLobePath(G, l, part) {
  const q = skyLobePts(G, l),
    pts =
      part === "L"
        ? [[l.xa, q.ya], q.P1, q.P2, [l.xa + 0.4 * q.w, q.tip - 0.04 * q.d], [l.xa + 0.3 * q.w, skyFaceBot(G, l.xa + 0.3 * q.w)]]
        : part === "R"
          ? [[l.xb, q.yb], q.P4, q.P3, [l.xb - 0.36 * q.w, skyFaceBot(G, l.xb - 0.36 * q.w)]]
          : [[l.xa, q.ya], q.P1, q.P2, q.P3, q.P4, [l.xb, q.yb]];
  ctx.beginPath();
  pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  ctx.closePath();
}
// Wypełnienie z lekko stępionymi rogami (obrys 2 px w tym samym kolorze)
function skyLobeFill(G, l, part, col) {
  ctx.fillStyle = ctx.strokeStyle = col;
  ctx.lineWidth = 2;
  ctx.lineJoin = "round";
  skyLobePath(G, l, part);
  ctx.fill();
  ctx.stroke();
}
function tdSkyIsle(G) {
  const face = G.face,
    v = G.pal ? "2" : "", // odcień trawy
    gr = SKY["grass" + v],
    grL = SKY["grassL" + v],
    grM = SKY["grassM" + v],
    grD = SKY["grassD" + v];
  // bryły pod spodem
  for (const l of G.lobes) {
    skyLobeFill(G, l, "", SKY.rockD);
    skyLobeFill(G, l, "L", SKY.rock);
    skyLobeFill(G, l, "R", SKY.rockDD);
    const q = skyLobePts(G, l);
    if (q.d > 16 && q.w > 40 && Math.abs(q.ya - q.yb) < 8) {
      // pęknięcie w jasnej ściance
      ctx.strokeStyle = SKY.rockD;
      ctx.lineWidth = 1.3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(l.xa + 0.2 * (l.xm - l.xa), q.ya + 0.25 * q.d);
      ctx.lineTo(l.xa + 0.38 * (l.xm - l.xa), q.ya + 0.38 * q.d);
      ctx.lineTo(l.xa + 0.34 * (l.xm - l.xa), q.ya + 0.5 * q.d);
      ctx.stroke();
    }
    if (l.chip) {
      // mały odłamek kamienia w bryle
      ctx.fillStyle = SKY.rockL;
      ctx.beginPath();
      const cx = l.xm - 0.22 * (l.xm - l.xa),
        cy = q.tip - 0.55 * q.d;
      ctx.moveTo(cx - 3, cy + 1);
      ctx.lineTo(cx - 1, cy - 2);
      ctx.lineTo(cx + 3, cy - 1);
      ctx.lineTo(cx + 2, cy + 2);
      ctx.closePath();
      ctx.fill();
    }
  }
  // ściana skały: wyspa „wyciągnięta” w dół, ciemniejszy pas u dołu
  ctx.fillStyle = SKY.rock;
  for (let dy = 2; dy <= face; dy += 2) {
    skyGroupPath(G, dy);
    ctx.fill();
  }
  ctx.fillStyle = SKY.rockD;
  ctx.beginPath();
  let first = true;
  for (let x = G.x0; x <= G.x1; x += 3) {
    const b = skyBot(G, x);
    if (b === -Infinity) continue;
    first ? ctx.moveTo(x, b + face * 0.66) : ctx.lineTo(x, b + face * 0.66);
    first = false;
  }
  for (let x = G.x1; x >= G.x0; x -= 3) {
    const b = skyBot(G, x);
    if (b !== -Infinity) ctx.lineTo(x, b + face + 1);
  }
  ctx.closePath();
  ctx.fill();
  // kamyczki
  for (const p of G.peb) {
    const b = skyBot(G, p.x);
    if (b === -Infinity) continue;
    ctx.fillStyle = SKY.rockD;
    ell(p.x, b + p.dy + 0.8, p.rx, p.ry);
    ctx.fillStyle = SKY.rockL;
    ell(p.x - 0.4, b + p.dy, p.rx, p.ry);
  }
  // płaszczyzny ściany: szerokie ukośne ścianki na przemian jasne i ciemne (kamień ciosany, jak we wzorze)
  if (!G.small)
    for (let x = G.x0 + 6, i = 0; x < G.x1 - 24; i++) {
      const wd = 24 + ((i * 17) % 19),
        b1 = skyBot(G, x),
        b2 = skyBot(G, x + wd);
      if (b1 !== -Infinity && b2 !== -Infinity && i % 3 !== 2) {
        ctx.fillStyle = i % 3 ? "#9C94D4" : "#B7B0E6";
        ctx.beginPath();
        ctx.moveTo(x, b1 + 2);
        ctx.lineTo(x + wd, b2 + 2);
        ctx.lineTo(x + wd - 7, b2 + face);
        ctx.lineTo(x - 5, b1 + face);
        ctx.closePath();
        ctx.fill();
      }
      x += wd;
    }
  // spękania ściany: krótkie pionowe szczeliny z jasnym brzegiem (stały układ, bez losowania przy rysowaniu)
  if (!G.small)
    for (let x = G.x0 + 22, i = 0; x < G.x1 - 16; x += 34 + ((i * 23) % 29), i++) {
      const b = skyBot(G, x);
      if (b === -Infinity) continue;
      ctx.lineCap = "round";
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = SKY.rockD;
      ctx.beginPath();
      ctx.moveTo(x, b + face * 0.25);
      ctx.lineTo(x + 2, b + face * 0.5);
      ctx.lineTo(x + 1, b + face * 0.85);
      ctx.stroke();
      ctx.strokeStyle = SKY.rockL;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x - 1.4, b + face * 0.3);
      ctx.lineTo(x + 0.6, b + face * 0.52);
      ctx.stroke();
    }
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
