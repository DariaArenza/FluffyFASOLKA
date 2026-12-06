// 28b_niebo_wyspy.js — Little Bean Defense, Podniebne Królestwo: pływające wyspy (widok 3/4, flat-lay jak we wzorze):
// zielony wierzch z trawą zachodzącą falką na ścianę, lawendowa ściana skały, skalne sople pod spodem (jaśniejsza lewa ścianka),
// zwisające pnącza. Kształty z danych mapy (L.sky.isles w 24b): ["r", x, y, szer, wys] zaokrąglony prostokąt, ["e", x, y, rx, ry] elipsa.
// Wyspa złożona z kilku kształtów rysuje się jako jedna (najpierw skała wszystkich, potem trawa wszystkich).
// Kręgi pod wieże, które nie leżą na żadnej wyspie, dostają własną małą wysepkę (jak wysepki „+” we wzorze).

// Obrys kształtu przesunięty o dy w dół i zwężony o ins
function skyShape(sh, dy, ins) {
  ins = ins || 0;
  if (sh[0] === "e") {
    ctx.beginPath();
    ctx.ellipse(sh[1], sh[2] + dy, Math.max(1, sh[3] - ins), Math.max(1, sh[4] - ins), 0, 0, 6.283);
  } else {
    const h = sh[4] - 2 * ins;
    rr(sh[1] + ins, sh[2] + ins + dy, sh[3] - 2 * ins, h, Math.min(h / 2, 26 - ins));
  }
}
// Dolny brzeg wierzchu kształtu w danym x (albo -Infinity poza kształtem)
function skyShapeBot(sh, x) {
  if (sh[0] === "e") {
    const k = (x - sh[1]) / sh[3];
    return Math.abs(k) >= 1 ? -Infinity : sh[2] + sh[4] * Math.sqrt(1 - k * k);
  }
  const [, x0, y0, w, h] = sh,
    r = Math.min(h / 2, 26);
  if (x < x0 || x > x0 + w) return -Infinity;
  const dx = x < x0 + r ? x0 + r - x : x > x0 + w - r ? x - (x0 + w - r) : 0;
  return y0 + h - r + Math.sqrt(Math.max(0, r * r - dx * dx));
}
function skyInShape(sh, x, y) {
  if (sh[0] === "e") return ((x - sh[1]) / sh[3]) ** 2 + ((y - sh[2]) / sh[4]) ** 2 < 1;
  return x > sh[1] && x < sh[1] + sh[3] && y > sh[2] && y < sh[2] + sh[4];
}
function skyBot(G, x) {
  let b = -Infinity;
  for (const sh of G.g) b = Math.max(b, skyShapeBot(sh, x));
  return b;
}
// Lista wysp mapy z wyliczonymi soplami i pnączami (raz na mapę, w TD.skyI)
function skyIsles() {
  if (TD.skyI) return TD.skyI;
  const L = TD.L,
    r = tdRng(L.seed + 3),
    list = L.sky.isles.map((G) => Object.assign({}, G)),
    // pionowe odcinki trasy (schody, wodospad) – bez pnączy pod nimi
    vert = [];
  for (let i = 1; i < L.A.length; i++) if (L.A[i][2] === "s" || L.A[i][2] === "b") vert.push(L.A[i][0]);
  for (const [x, y] of L.pads)
    if (!list.some((G) => G.g.some((sh) => skyInShape(sh, x, y)))) list.push({ g: [["e", x, y + 1, 27, 14]], face: 11, cone: 30, small: 1 });
  for (const G of list) {
    G.x0 = Math.min(...G.g.map((sh) => (sh[0] === "e" ? sh[1] - sh[3] : sh[1])));
    G.x1 = Math.max(...G.g.map((sh) => (sh[0] === "e" ? sh[1] + sh[3] : sh[1] + sh[3])));
    G.front = Math.max(...G.g.map((sh) => (sh[0] === "e" ? sh[2] + sh[4] : sh[2] + sh[4])));
    // sople: zachodzące na siebie trójkąty, najdłuższe pod środkiem wyspy
    G.cones = [];
    const span = G.x1 - G.x0;
    for (let x = G.x0 + (G.small ? 6 : 10); x < G.x1 - (G.small ? 10 : 18); ) {
      const w = G.small ? 16 + 8 * r() : 42 + 36 * r(),
        xa = x,
        xb = Math.min(G.x1 - 4, x + w),
        mid = (xa + xb) / 2,
        f = Math.pow(Math.sin((Math.PI * (mid - G.x0)) / span), 0.8);
      if (skyBot(G, xa) > -Infinity && skyBot(G, xb) > -Infinity) G.cones.push({ xa, xb, xm: xa + (xb - xa) * (0.38 + 0.24 * r()), d: G.cone * (0.35 + 0.65 * f) * (0.55 + 0.45 * r()) });
      x += w * (0.72 + 0.12 * r());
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
function tdSkyIsle(G) {
  const face = G.face;
  // ściana skały: kształt „wyciągnięty” w dół
  ctx.fillStyle = SKY.rock;
  for (const sh of G.g)
    for (let dy = 2; dy <= face; dy += 2) {
      skyShape(sh, dy);
      ctx.fill();
    }
  // ciemniejszy pas u dołu ściany
  ctx.fillStyle = SKY.rockD;
  ctx.beginPath();
  let first = true;
  for (let x = G.x0; x <= G.x1; x += 3) {
    const b = skyBot(G, x);
    if (b === -Infinity) continue;
    first ? ctx.moveTo(x, b + face * 0.62) : ctx.lineTo(x, b + face * 0.62);
    first = false;
  }
  for (let x = G.x1; x >= G.x0; x -= 3) {
    const b = skyBot(G, x);
    if (b !== -Infinity) ctx.lineTo(x, b + face + 1);
  }
  ctx.closePath();
  ctx.fill();
  // sople: ciemniejsza prawa ścianka, jaśniejsza lewa
  for (const c of G.cones) {
    const ya = skyBot(G, c.xa) + face - 1,
      yb = skyBot(G, c.xb) + face - 1,
      ym = Math.max(ya, yb),
      tipY = ym + c.d;
    ctx.fillStyle = SKY.rockDD;
    ctx.beginPath();
    ctx.moveTo(c.xa, ya);
    ctx.lineTo(c.xb, yb);
    ctx.lineTo(c.xm, tipY);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = SKY.rockD;
    ctx.beginPath();
    ctx.moveTo(c.xa, ya);
    ctx.lineTo(c.xm + 0.25 * (c.xb - c.xm), Math.min(ya, yb));
    ctx.lineTo(c.xm, tipY);
    ctx.closePath();
    ctx.fill();
  }
  // pnącza
  for (const v of G.vines) skyVine(v.x, skyBot(G, v.x) + face - 4, v.l, v.ph);
  // trawa: ciemniejszy brzeg zachodzący falką na ścianę, potem wierzch i jaśniejszy środek
  ctx.fillStyle = SKY.grassD;
  for (const sh of G.g) {
    skyShape(sh, 5);
    ctx.fill();
  }
  for (let x = G.x0 + 5, i = 0; x < G.x1 - 4; x += 8, i++) {
    const b = skyBot(G, x);
    if (b !== -Infinity) circ(x, b + 4, 3.6 + (i % 3 === 0 ? 1.4 : 0));
  }
  ctx.fillStyle = SKY.grass;
  for (const sh of G.g) {
    skyShape(sh, 0);
    ctx.fill();
  }
  ctx.fillStyle = SKY.grassL;
  for (const sh of G.g) {
    skyShape(sh, -1, G.small ? 6 : 9);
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
