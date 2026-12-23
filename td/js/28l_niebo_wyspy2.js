// 28l_niebo_wyspy2.js — Little Bean Defense, mapa 2: trzy rodzaje wysp (pole st wyspy w sky.isles), z tej samej rodziny co wyspy mapy 1
// (ta sama faktura trawy, płytka skała bez zieleni), ale z innymi barwami, zdobionym pasem i kształtem spodu – z biomów Fasolki:
//   lav – lawendowa: soczysta trawa, granatowa skała, pas w kratkę z kryształkami, zębaty spód
//   wis – wiśniowa: oliwkowa trawa z różowymi płatkami, śliwkowa skała, pas z falami, zębaty spód
//   grz – grzybowa: limonkowa trawa z podwójną falbanką, okrągła fioletowa skała, huby po bokach
// Kształt, spód (G.bot) i fakturę liczy skyIsles (28b); tdSkyIsle oddaje tu rysowanie wysp z polem st.
const SKY_ST = {
  lav: { g: "#93D077", gL: "#ABDF8D", gM: "#82C267", gD: "#6FAE5B", r: "#5E60AE", rL: "#7276C4", rD: "#4C4D97", clod: "rgba(160,166,232,.4)", band: "#6C6DBC", pat: "#908FD6", rim: "#4A4B94", dot: "#C9B6F2" },
  wis: { g: "#B7C776", gL: "#CBD991", gM: "#A6B766", gD: "#8FA25A", r: "#6A5798", rL: "#806CB2", rD: "#574583", clod: "rgba(190,164,220,.4)", band: "#8A77BD", pat: "#B7A5E0", rim: "#58477F", dot: "#F7B9D0" },
  grz: { g: "#A2D85C", gL: "#C3EC7E", gM: "#90C84F", gD: "#75B246", r: "#8069CB", rL: "#A08BE0", rD: "#6853AF", clod: "rgba(206,192,250,.35)", band: "", pat: "", rim: "#5E4AA2", dot: "#FFF3D6" },
};
const SKY_HUB = [["#FFB3DE", "#E588BF", "#FFE0F2"], ["#A8EEFF", "#6FCBE6", "#E4FBFF"]];
// Ścieżka spodu skały: idzie za przednim brzegiem trawy co 2 px (bez „kolców” przy wcięciach brzegu), głębokość między
// wierzchołkami G.bot zębata albo (grz) okrągła; up – o ile podnieść spód (dla ścianek jasnej i ciemnej)
function skyRock2Path(G, up) {
  const B = G.bot,
    x0 = B[0].x,
    x1 = B[B.length - 1].x,
    P = [];
  let i = 1;
  for (let x = x0; x <= x1; x += 2) {
    while (i < B.length - 1 && B[i].x < x) i++;
    const a = B[i - 1],
      b = B[i],
      d = G.st === "grz" ? Math.pow(Math.sin((Math.PI * (x - x0)) / (x1 - x0)), 0.6) * G.depth * 0.85 : a.d + ((b.d - a.d) * (x - a.x)) / (b.x - a.x || 1);
    P.push([x, skyFaceBot(G, x) + Math.max(0, d - up)]);
  }
  ctx.beginPath();
  for (const [x] of P) ctx.lineTo(x, skyBot(G, x) + 1);
  for (let k = P.length - 1; k >= 0; k--) ctx.lineTo(P[k][0], P[k][1]);
  ctx.closePath();
}
// Zdobiony pas biegnący pod trawą wzdłuż przedniego brzegu wyspy: a – odstęp od trawy, h – wysokość
function skyBand2(G, c, a, h) {
  const x0 = G.x0 + 5,
    x1 = G.x1 - 5,
    at = (x) => skyBot(G, Math.max(x0, Math.min(x1, x))),
    strip = (o, hh, col) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      for (let x = x0; x <= x1; x += 2) ctx.lineTo(x, at(x) + o);
      for (let x = x1; x >= x0; x -= 2) ctx.lineTo(x, at(x) + o + hh);
      ctx.closePath();
      ctx.fill();
    };
  strip(a + h - 1, 3, c.rim); // cień pod pasem
  strip(a, h, c.band);
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = c.pat;
  if (G.st === "lav") {
    // ukośna kratka idąca za krzywizną brzegu
    ctx.lineWidth = 1.1;
    for (let q = x0 - h; q < x1 + h; q += 8)
      for (const s of [0, 1]) {
        ctx.beginPath();
        for (let i = 0; i <= 4; i++) ctx.lineTo(q + (h * i) / 4, at(q + (h * i) / 4) + a + (s ? h - (h * i) / 4 : (h * i) / 4));
        ctx.stroke();
      }
  } else {
    // fale: rzędy łusek z trzech łuków, co drugi rząd przesunięty
    for (let row = 2; row >= 0; row--)
      for (let q = x0 - 6 + (row % 2) * 6; q < x1 + 8; q += 12) {
        const y = at(q) + a + h + 5 - row * 5.5;
        ctx.fillStyle = c.band;
        circ(q, y, 6.2);
        ctx.lineWidth = 1;
        for (const r of [5.8, 3.6, 1.5]) {
          ctx.beginPath();
          ctx.arc(q, y, r, Math.PI, 0);
          ctx.stroke();
        }
      }
  }
  ctx.restore();
  if (G.st !== "lav") return;
  // błękitne kryształki co 30 px (na wysepce jeden pośrodku)
  const n = Math.max(1, Math.round((x1 - x0) / 32) - 1);
  for (let i = 1; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / (n + 1),
      y = at(x) + a + h / 2,
      k = G.small ? 3 : 4.4;
    for (const [col, pts] of [["#A9DDF8", [[0, -k], [k * 0.78, 0], [0, k], [-k * 0.78, 0]]], ["#E6F7FF", [[0, -k], [-k * 0.78, 0], [0, 0]]]]) {
      ctx.fillStyle = col;
      ctx.beginPath();
      for (const [px, py] of pts) ctx.lineTo(x + px, y + py);
      ctx.closePath();
      ctx.fill();
    }
  }
}
// Huba przy boku skały: dwa kapelusze jeden nad drugim, ciemniejszy spód, jasny wierzch
function skyHub2(x, y, s, C2) {
  for (const [dx, dy, k] of [[0, 0, 1], [1.5, 6.5, 0.7]]) {
    const r = 8 * s * k;
    ctx.fillStyle = C2[1];
    ell(x + dx, y + dy * s + 1, r, r * 0.3);
    ctx.fillStyle = C2[0];
    ctx.beginPath();
    ctx.ellipse(x + dx, y + dy * s + 0.6, r, r * 0.55, 0, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = C2[2];
    ell(x + dx - r * 0.3, y + dy * s - r * 0.25, r * 0.28, r * 0.12);
  }
}
function tdSkyIsle2(G) {
  const c = SKY_ST[G.st],
    grz = G.st === "grz",
    B = G.bot,
    n = B.length - 1;
  // skała: bryła, jasna lewa ścianka, ciemniejsza prawa
  ctx.fillStyle = c.r;
  skyRock2Path(G, 0);
  ctx.fill();
  const l = Math.max(1, Math.floor(0.3 * n)),
    d = Math.min(n - 1, Math.ceil(0.68 * n));
  ctx.save();
  skyRock2Path(G, 3);
  ctx.clip();
  const bottom = G.front + G.face + G.depth + 8,
    side = (x0, x1, lean, col) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(x0, G.y0);
      ctx.lineTo(x1, G.y0);
      ctx.lineTo(x1 + lean, bottom);
      ctx.lineTo(x0 + lean, bottom);
      ctx.fill();
    };
  side(G.x0 - 20, B[l].x, grz ? 14 : -4, c.rL);
  side(B[d].x, G.x1 + 20, grz ? -16 : 5, c.rD);
  ctx.restore();
  // kamyczki i pas przycięte do bryły skały
  ctx.save();
  skyRock2Path(G, 0);
  ctx.clip();
  ctx.fillStyle = c.clod;
  for (const q of G.clods) {
    const y = skyBot(G, q.x) + (c.band ? 11 : 4);
    if (y > -Infinity && q.y + (c.band ? 11 : 4) < G.face + G.depth * 0.45) ell(q.x, y + q.y, q.rx, q.ry);
  }
  if (c.band) skyBand2(G, c, 5, G.small ? 8 : 11);
  ctx.restore();
  if (!c.band && !G.small)
    for (const [f, k] of [[0.13, 0], [0.85, 1]]) {
      const x = G.x0 + (G.x1 - G.x0) * f;
      skyHub2(x, skyBot(G, x) + 17, 1, SKY_HUB[k]);
    }
  // falbanka trawy: grzybowa – równe, podwójne fale; pozostałe – nierówna jak na mapie 1
  ctx.fillStyle = c.gD;
  skyGroupPath(G, grz ? 4 : 3);
  ctx.fill();
  const fringe = (dy, r, col) => {
    ctx.fillStyle = col;
    for (let x = G.x0 + 5; x < G.x1 - 3; x += 8) circ(x, skyBot(G, x) + dy, r);
  };
  if (grz) fringe(5, 4.4, c.gD);
  else
    for (const p of G.lip) {
      const b = skyBot(G, p.x);
      if (b > -Infinity) circ(p.x, b + 2, p.r);
    }
  ctx.fillStyle = c.g;
  for (const p of G.back) {
    const t = skyTop(G, p.x);
    if (t === Infinity) continue;
    ctx.beginPath();
    ctx.moveTo(p.x - p.w, t + 2);
    ctx.lineTo(p.x + 0.3 * p.w, t - p.h);
    ctx.lineTo(p.x + p.w, t + 2);
    ctx.fill();
  }
  if (grz) fringe(1, 4, c.g);
  skyGroupPath(G, 0);
  ctx.fill();
  // wierzch: plamy, jaśniejszy tylny brzeg, kępki, drobinki w kolorze biomu
  ctx.save();
  skyGroupPath(G, 0);
  ctx.clip();
  for (const p of G.patch) {
    ctx.fillStyle = p.c ? c.gL : c.gM;
    ell(p.x, p.y, p.rx, p.ry);
  }
  for (const t of G.tuft) skyTuft(t.x, t.y, t.s, t.c ? c.gD : c.gM);
  G.dot.forEach((q, i) => {
    ctx.fillStyle = i % 3 ? c.gL : c.dot;
    if (i % 3) circ(q.x, q.y, 0.9);
    else if (G.st === "wis") ell(q.x, q.y, 2.1, 1.2);
    else circ(q.x, q.y, 1.4);
  });
  ctx.restore();
}
// ---------- naturalny brzeg wyspy (mapa z polem sky.blob) ----------
// Elipsy z danych mapy to tylko szkic: skyBlob łączy je w jeden płynny kształt (bez „bąbli” i ostrych wcięć między kołami)
// i lekko go faluje. Wynik ["p", x, y, szer, wys, punkty, spód, góra] – spód i góra: brzeg dla każdego całego x.
function skyBlob(list, small) {
  const mix = small ? 10 : 46, // jak szeroko zlewają się sąsiednie elipsy
    q = small ? 2 : 3, // siatka
    m = 24,
    amp = small ? 0 : 0.3, // spokojny, gładki brzeg (mocniejsze falowanie wyglądało „poszarpanie”)
    x0 = Math.min(...list.map((e) => e[1] - e[3])) - m,
    y0 = Math.min(...list.map((e) => e[2] - e[4])) - m,
    nx = Math.ceil((Math.max(...list.map((e) => e[1] + e[3])) + m - x0) / q),
    ny = Math.ceil((Math.max(...list.map((e) => e[2] + e[4])) + m - y0) / q),
    // odległość od brzegu (ujemna w środku); elipsa trochę „kwadratowa”, żeby boki były spokojniejsze
    field = (x, y) => {
      let d = 1e3;
      for (const [, ex, ey, rx, ry] of list) {
        const k = Math.pow(Math.pow(Math.abs(x - ex) / rx, 2.4) + Math.pow(Math.abs(y - ey) / ry, 2.4), 1 / 2.4),
          a = (k - 1) * Math.min(rx, ry),
          h = Math.max(0, mix - Math.abs(d - a)) / mix;
        d = Math.min(d, a) - (h * h * mix) / 4;
      }
      return d + (small ? 0 : 4) + amp * (3.4 * Math.sin(x * 0.051 + y * 0.037) + 2.2 * Math.sin(x * 0.093 - y * 0.071 + 2) + 1.2 * Math.sin(x * 0.19 + y * 0.16));
    },
    F = [];
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) F.push(field(x0 + i * q, y0 + j * q));
  // obrys: odcinki na oczkach siatki, potem połączone w pętlę (najdłuższa)
  const at = (i, j) => F[j * (nx + 1) + i],
    P = new Map(),
    next = new Map(),
    cut = (i, j, i2, j2) => {
      const a = at(i, j),
        t = a / (a - at(i2, j2)),
        key = [Math.min(i, i2), Math.min(j, j2), i === i2 ? "v" : "h"].join();
      P.set(key, [x0 + (i + (i2 - i) * t) * q, y0 + (j + (j2 - j) * t) * q]);
      return key;
    };
  for (let j = 0; j < ny; j++)
    for (let i = 0; i < nx; i++) {
      const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]],
        outs = [],
        ins = [];
      for (let k = 0; k < 4; k++) {
        const a = c[k],
          b = c[(k + 1) % 4],
          ia = at(...a) < 0,
          ib = at(...b) < 0;
        if (ia && !ib) outs.push(cut(...a, ...b));
        if (!ia && ib) ins.push(cut(...a, ...b));
      }
      outs.forEach((o, k) => next.set(o, ins[k]));
    }
  let best = [];
  while (next.size) {
    const loop = [];
    let k = next.keys().next().value;
    while (next.has(k)) {
      loop.push(P.get(k));
      const n = next.get(k);
      next.delete(k);
      k = n;
    }
    if (loop.length > best.length) best = loop;
  }
  const xs = best.map((p) => p[0]),
    ys = best.map((p) => p[1]),
    bx = Math.min(...xs),
    by = Math.min(...ys),
    bot = {},
    top = {};
  best.forEach((a, i) => {
    const b = best[(i + 1) % best.length],
      [l, r] = a[0] < b[0] ? [a, b] : [b, a];
    for (let x = Math.ceil(l[0]); x <= r[0]; x++) {
      const y = l[1] + ((r[1] - l[1]) * (x - l[0])) / (r[0] - l[0] || 1);
      bot[x] = Math.max(bot[x] == null ? -Infinity : bot[x], y);
      top[x] = Math.min(top[x] == null ? Infinity : top[x], y);
    }
  });
  return ["p", bx, by, Math.max(...xs) - bx, Math.max(...ys) - by, best, bot, top];
}
function skyInPoly(P, x, y) {
  let on = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > y !== P[j][1] > y && x < ((P[j][0] - P[i][0]) * (y - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) on = !on;
  return on;
}
