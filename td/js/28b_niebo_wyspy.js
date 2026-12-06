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
    // skała jak w Lawendowej wieży Fasolki (prepPlat w js/05): spód zębaty – wierzchołki co ~13 px, na przemian głębokie
    // i płytkie, najgłębiej pod środkiem; szczeliny-płytki (cracks) w górnej części
    const def = [];
    for (let x = G.x0 + 2; x <= G.x1 - 2; x += 2) if (skyBot(G, x) > -Infinity) def.push(x);
    G.bot = [];
    G.cracks = [];
    if (def.length > 2) {
      const xs = def[0],
        xe = def[def.length - 1],
        w = xe - xs,
        c = Math.max(4, Math.round(w / 13)),
        o = Math.min(18 + 0.22 * w, G.cone * 1.15);
      G.depth = o;
      for (let i = 0; i <= c; i++) {
        const f = i / c,
          a = Math.pow(Math.sin(Math.PI * f), 0.75) * o,
          x = def.reduce((p, q) => (Math.abs(q - xs - w * f) < Math.abs(p - xs - w * f) ? q : p));
        G.bot.push({ x, d: a * (i % 2 ? 0.72 + 0.28 * r() : 0.42 + 0.2 * r()) });
      }
      for (let i = 0; i < w / 30; i++) G.cracks.push({ x: xs + 10 + r() * (w - 30), dy: 8 + r() * o * 0.35, w: 8 + 10 * r() });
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
      for (let i = 0; i < span / 65; i++) {
        const x = G.x0 + 30 + r() * (span - 60);
        if (x < 6 || x > TD_W - 6 || vert.some((vx) => Math.abs(vx - x) < 30) || skyBot(G, x) === -Infinity) continue;
        G.vines.push({ x, l: 18 + 34 * r(), ph: 6 * r() });
      }
  }
  list.sort((a, b) => a.front - b.front); // od tyłu do przodu
  skyIsleExtras(list, vert);
  return (TD.skyI = list);
}
// Dolny brzeg ściany skały w x (spód wyspy, z którego wiszą bryły)
function skyFaceBot(G, x) {
  return skyBot(G, x) + G.face - 1;
}
// Skalna bryła pod wyspą – styl skopiowany z Lawendowej wieży Fasolki (drawIsle w js/12): jedna bryła od trawy do zębatego
// spodu (G.bot), jasna ścianka po lewej (ok. 30% szerokości), ciemne szczeliny-płytki. Kolory jak C.rock/rockL/rockD Fasolki.
function skyRockMass(G) {
  const B = G.bot;
  if (!B || B.length < 3) return;
  const fb = (x) => skyFaceBot(G, x),
    top = (x) => skyBot(G, x),
    q = G.small ? "T" : ""; // wysepka pod krąg – ciemniejsza paleta
  ctx.fillStyle = SKY["rock" + q];
  ctx.beginPath();
  let first = true;
  for (let x = B[0].x; x <= B[B.length - 1].x; x += 2) {
    const y = top(x);
    if (y === -Infinity) continue;
    first ? ctx.moveTo(x, y + 2) : ctx.lineTo(x, y + 2);
    first = false;
  }
  for (let i = B.length - 1; i >= 0; i--) ctx.lineTo(B[i].x, fb(B[i].x) + B[i].d);
  ctx.closePath();
  ctx.fill();
  // jasna lewa ścianka
  const e = Math.max(1, Math.floor(0.3 * B.length)),
    xe = B[e].x;
  ctx.fillStyle = SKY["rockL" + q];
  ctx.beginPath();
  first = true;
  for (let x = B[0].x + 2; x <= xe; x += 2) {
    const y = top(x);
    if (y === -Infinity) continue;
    first ? ctx.moveTo(x, y + 6) : ctx.lineTo(x, y + 6);
    first = false;
  }
  ctx.lineTo(xe - 4, fb(xe) + B[e].d - 6);
  for (let i = e - 1; i >= 0; i--) ctx.lineTo(B[i].x + (i ? 0 : 2), fb(B[i].x) + B[i].d - (i ? 3 : 0));
  ctx.closePath();
  ctx.fill();
  // szczeliny
  ctx.fillStyle = SKY["rockD" + q];
  for (const c of G.cracks) {
    const y = top(c.x + c.w / 2);
    if (y === -Infinity) continue;
    rr(c.x, y + G.face * 0.5 + c.dy, c.w, 5, 2.5);
    ctx.fill();
  }
}
function tdSkyIsle(G) {
  const face = G.face,
    v = (G.pal ? "2" : "") + (G.small ? "T" : ""), // odcień trawy (T – ciemniejsza wysepka pod krąg)
    gr = SKY["grass" + v],
    grL = SKY["grassL" + v],
    grM = SKY["grassM" + v],
    grD = SKY["grassD" + v];
  // ściana skały: wyspa „wyciągnięta” w dół, ciemniejszy pas u dołu
  ctx.fillStyle = SKY[G.small ? "rockT" : "rock"];
  for (let dy = 2; dy <= face; dy += 2) {
    skyGroupPath(G, dy);
    ctx.fill();
  }
  skyRockMass(G); // słupy skały od trawy w dół
  if (G.moss) {
    skyIsleDripsStatic(G); // strużki wody z czubków
    skyIsleMoss(G); // mech na kamieniach
    skyIsleRoots(G); // korzenie spod trawy (brzeg trawy je przykrywa u góry)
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
// Mech, korzenie i strużki wody na skale dużych wysp (osobne ziarno – reszta wyglądu wysp się nie zmienia)
function skyIsleExtras(list, vert) {
  const r = tdRng(TD.L.seed + 91),
    pads = TD.L.pads;
  for (const G of list) {
    G.moss = [];
    G.roots = [];
    G.drips = [];
    if (G.small || !G.bot || G.bot.length < 3) continue;
    const span = G.x1 - G.x0,
      okX = (x) => x > 8 && x < TD_W - 8 && !vert.some((vx) => Math.abs(vx - x) < 26) && skyBot(G, x) > -Infinity;
    // mech: czapy na wystających płytkach skały i plamy tuż pod trawą
    for (const c of G.cracks) if (r() < 0.55) G.moss.push({ x: c.x + c.w / 2, dy: G.face * 0.5 + c.dy - 1.5, rx: c.w / 2 + 2, k: 0 });
    for (let i = 0; i < span / 90; i++) {
      const x = G.x0 + 20 + r() * (span - 40);
      if (okX(x)) G.moss.push({ x, dy: 5 + 5 * r(), rx: 5 + 5 * r(), k: 1 });
    }
    // korzenie spod trawy
    for (let i = 0; i < span / 120; i++) {
      const x = G.x0 + 24 + r() * (span - 48);
      if (okX(x)) G.roots.push({ x, l: 14 + 14 * r(), b: (r() - 0.5) * 12, br: r() < 0.7 });
    }
    // strużki wody z głębokich czubków (nie nad kręgami poniżej)
    const tips = G.bot.filter((b, i) => i % 2 && b.d > 12 && okX(b.x) && !pads.some(([px, py]) => Math.abs(px - b.x) < 34 && py > skyBot(G, b.x)));
    for (let n = span > 300 ? 2 : 1; n > 0 && tips.length; n--) {
      const b = tips.splice(Math.floor(r() * tips.length), 1)[0];
      G.drips.push({ x: b.x, y: skyFaceBot(G, b.x) + b.d, l: 10 + 8 * r(), ph: r() });
    }
  }
}
function skyIsleMoss(G) {
  for (const m of G.moss) {
    const y = skyBot(G, m.x) + m.dy,
      n = Math.max(3, Math.round(m.rx / 2.2));
    // poduszka z kilku kępek: ciemny spód, kępki, jasne czubki; pod trawą zwisające nitki mchu
    ctx.fillStyle = SKY.mossD;
    for (let i = 0; i < n; i++) circ(m.x - m.rx + (2 * m.rx * (i + 0.5)) / n + 0.5, y + 1.2, 2.2 + (i % 2) * 0.7);
    ctx.fillStyle = SKY.moss;
    for (let i = 0; i < n; i++) circ(m.x - m.rx + (2 * m.rx * (i + 0.5)) / n, y - (i % 2) * 0.8, 2 + (i % 2) * 0.7);
    ctx.fillStyle = SKY.mossL;
    for (let i = 0; i < n; i += 2) circ(m.x - m.rx + (2 * m.rx * (i + 0.5)) / n - 0.6, y - 1 - (i % 2) * 0.8, 0.9);
    if (m.k) {
      ctx.strokeStyle = SKY.mossD;
      ctx.lineWidth = 1.2;
      ctx.lineCap = "round";
      for (let i = 0; i < n; i += 2) {
        const x = m.x - m.rx + (2 * m.rx * (i + 0.5)) / n;
        ctx.beginPath();
        ctx.moveTo(x, y + 2);
        ctx.lineTo(x + 0.6, y + 5 + (i % 3) * 2);
        ctx.stroke();
      }
    }
  }
}
function skyIsleRoots(G) {
  ctx.lineCap = "round";
  for (const o of G.roots) {
    const y = skyBot(G, o.x) + 2;
    ctx.strokeStyle = SKY.root;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(o.x, y);
    ctx.quadraticCurveTo(o.x + o.b, y + o.l * 0.5, o.x + o.b * 0.4, y + o.l);
    ctx.stroke();
    if (o.br) {
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(o.x + o.b * 0.45, y + o.l * 0.45);
      ctx.quadraticCurveTo(o.x + o.b * 0.9 + 4, y + o.l * 0.6, o.x + o.b + 5, y + o.l * 0.85);
      ctx.stroke();
    }
    ctx.strokeStyle = SKY.rootL;
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(o.x - 0.6, y + 1);
    ctx.quadraticCurveTo(o.x + o.b - 0.6, y + o.l * 0.5, o.x + o.b * 0.4 - 0.6, y + o.l - 2);
    ctx.stroke();
  }
}
// strużka: mokry ślad na skale nad czubkiem i cienka woda spływająca z czubka (stała część)
function skyIsleDripsStatic(G) {
  for (const d of G.drips) {
    ctx.fillStyle = SKY.wet;
    ell(d.x, d.y - 9, 3.2, 10);
    ctx.strokeStyle = SKY.drip;
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(d.x, d.y - 3);
    ctx.lineTo(d.x, d.y + d.l);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.8)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(d.x - 0.5, d.y - 1);
    ctx.lineTo(d.x - 0.5, d.y + d.l * 0.6);
    ctx.stroke();
  }
}
// kropelki spadające ze strużek (warstwa ruchoma – tdSkyDyn w 28d); przy CALM jedna kropla wisi na końcu strużki
function skyIsleDripsDyn() {
  const t = skyT();
  for (const G of skyIsles())
    for (const d of G.drips) {
      const y0 = d.y + d.l;
      if (CALM) {
        ctx.fillStyle = SKY.drip;
        ell(d.x, y0 + 1.5, 1.6, 2.2);
        continue;
      }
      for (let k = 0; k < 2; k++) {
        const p = (t * 0.6 + d.ph + k * 0.5) % 1,
          y = y0 + 46 * p * p,
          a = p < 0.8 ? 1 : (1 - p) / 0.2;
        ctx.fillStyle = `rgba(143,211,246,${0.95 * a})`;
        ell(d.x, y, 1.5, 2.1 + 1.2 * p);
        ctx.fillStyle = `rgba(255,255,255,${0.8 * a})`;
        circ(d.x - 0.5, y - 0.6, 0.6);
      }
    }
}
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
