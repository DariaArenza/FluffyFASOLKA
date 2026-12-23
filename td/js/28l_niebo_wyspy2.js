// 28l_niebo_wyspy2.js — Little Bean Defense: style platform kolejnych map (pole st wyspy; jedna mapa = jeden styl) i gładki brzeg wysp
// (skyBlob, pole sky.blob). Kształt i fakturę liczy skyIsles (28b); tdSkyIsle oddaje tu rysowanie wysp z polem st.
//   oblok – mapa 2: różowa trawa z szałwiowymi łączkami pod ozdobami, warstwa ziemi (skyEarth) na grubym, puszystym obłoku (23.12.2026)
// Wysepki pod kręgi (G.small) mają szałwiową trawę, żeby odcinały się od różowych dużych wysp.
const SKY_ST = {
  oblok: {
    big: { g: "#F3ADCB", gL: "#FAC8DC", gM: "#EA9ABD", gD: "#D680AB", dot: "#FFF1F6", m: "#BCD8B6", mL: "#D0E6C6" },
    small: { g: "#B9D6B4", gL: "#CDE4C4", gM: "#A9C9A8", gD: "#8DB294", dot: "#FFF6F9", m: "#E9BFD0", mL: "#F3D3DF" },
    earth: ["#A98AA8", "#C3A3B4", "#D9BDC4", "#8F7296"], // ziemia: podstawa, warstwa, jasny pas pod trawą, cień
    cloud: ["#BDB0E6", "#DDCDF2", "#FFF4F2"], // od tyłu do przodu
  },
};
// Zawijas wiatru: spirala z ogonem (dir – w którą stronę)
function skyCurl2(x, y, r, dir, col, w) {
  ctx.strokeStyle = col;
  ctx.lineWidth = w;
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(x - dir * r * 3.4, y + r);
  ctx.quadraticCurveTo(x - dir * r * 1.6, y + r * 1.25, x, y + r);
  for (let i = 0; i <= 26; i++) {
    const a = Math.PI / 2 - i * 0.2,
      q = r * (1 - 0.0277 * i);
    ctx.lineTo(x + dir * q * Math.cos(a), y + q * Math.sin(a));
  }
  ctx.stroke();
}
// Grubość ziemi pod brzegiem trawy w miejscu x: spokojnie nierówna, najgrubsza pośrodku
function skyEarth(G, x) {
  const w = G.x1 - G.x0, f = Math.max(0, Math.min(1, (x - G.x0) / w)), m = G.small ? 10 : Math.min(24, 16 + w * 0.04);
  return m * Math.pow(Math.sin(Math.PI * f), 0.42) * (0.86 + 0.09 * Math.sin(x * 0.13) + 0.07 * Math.sin(x * 0.29 + 1));
}
// obłoczek: x, y – środek, r – wielkość; trzy odcienie od tyłu do przodu
function skyPuff2(x, y, r, c) {
  [[0.26, 1], [0.06, 0.95], [-0.12, 0.8]].forEach(([o, k], i) => {
    ctx.fillStyle = c[i];
    for (const [a, b, s] of [[-1.85, 0.42, 0.45], [-1.05, 0.2, 0.72], [0, 0, 1], [1.1, 0.16, 0.76], [1.9, 0.42, 0.42]]) circ(x + a * r, y + (b + o) * r, s * k * r);
  });
}
// Obłok, na którym leży wyspa: trzy zlane warstwy kłębów różnej wielkości (duże co jakiś czas, między nimi małe), najgrubszy pośrodku.
// Każda warstwa ma wspólny jaśniejszy wierzch, więc kłęby łączą się w jedną chmurę. i – 0 tył (przed ziemią), 1 środek, 2 przód
function skyClouds2(G, c, i) {
  const w = G.x1 - G.x0,
    z = G.small ? 0.55 : Math.min(1.1, 0.68 + w / 420),
    [r0, dy, ph] = [[19, 17, 0], [16.5, 13, 1], [12.5, 8, 2]][i],
    r = r0 * z,
    P = [];
  for (let x = G.x0 + r * (0.6 + 0.3 * ph), n = ph * 2; x <= G.x1 - r * 0.55; n++) {
    const k = 0.42 + 0.58 * Math.pow(Math.sin((Math.PI * (x - G.x0)) / w), 0.8),
      v = [1, 0.35, 0.7, 0.1, 0.85, 0.45][n % 6], // duże i małe kłęby na przemian
      q = r * k * (0.66 + 0.46 * v);
    P.push([x, skyBot(G, x) + skyEarth(G, x) + z * k * (dy - 2 + 3 * v), q]);
    x += Math.max(4, q * 1.12);
  }
  ctx.fillStyle = ["#AFA2DD", "#CDBDEA", "#E6DAF4"][i];
  for (const [x, y, q] of P) circ(x, y, q);
  ctx.fillStyle = c.cloud[i];
  for (const [x, y, q] of P) circ(x - q * 0.05, y - Math.max(1.6, q * 0.17), q * 0.95);
}
function skyEarthPath(G, k) {
  ctx.beginPath();
  const a = Math.ceil(G.x0) + 1, b = Math.floor(G.x1) - 1;
  for (let x = a; x <= b; x += 2) ctx.lineTo(x, skyBot(G, x) - 4);
  for (let x = b; x >= a; x -= 2) ctx.lineTo(x, skyBot(G, x) + skyEarth(G, x) * k);
  ctx.closePath();
}
function tdSkyIsle2(G) {
  const st = SKY_ST[G.st],
    c = G.small ? st.small : st.big,
    E = st.earth;
  skyClouds2(G, st, 0);
  // ziemia: cień u dołu, podstawa, jaśniejsze warstwy pod trawą, kamyki
  for (const [k, col] of [[1, E[3]], [0.82, E[0]], [0.52, E[1]], [0.3, E[2]]]) {
    ctx.fillStyle = col;
    skyEarthPath(G, k);
    ctx.fill();
  }
  for (let x = G.x0 + (G.small ? 12 : 20), i = 0; x < G.x1 - 12; x += (G.small ? 15 : 23) + 6 * Math.sin(i * 2.3), i++) {
    const d = skyEarth(G, x), y = skyBot(G, x) + d * (0.5 + 0.13 * Math.sin(i * 1.9)), s = G.small ? 0.7 : 1;
    ctx.fillStyle = E[2];
    ell(x, y, 3.4 * s, 2.1 * s);
    ell(x + 5 * s, y + 1.4 * s, 2 * s, 1.4 * s);
    ctx.fillStyle = E[3];
    ell(x + 9 * s, y - 3 * s, 1.6 * s, 1 * s);
  }
  skyClouds2(G, st, 1);
  skyClouds2(G, st, 2);
  // trawa: gładki brzeg z miękką falbanką z przodu
  ctx.fillStyle = c.gD;
  skyGroupPath(G, 3);
  ctx.fill();
  for (let x = G.x0 + 7; x < G.x1 - 5; x += 9) circ(x, skyBot(G, x) + 1.6, 3.6 + 1.1 * Math.sin(x * 0.7));
  ctx.fillStyle = c.g;
  skyGroupPath(G, 0);
  ctx.fill();
  ctx.save();
  skyGroupPath(G, 0);
  ctx.clip();
  for (const p of G.patch) {
    ctx.fillStyle = p.c ? c.gL : c.gM;
    ell(p.x, p.y, p.rx * 1.1, p.ry);
  }
  // łączki: każda scena ozdób rośnie na własnej plamie (pole meadow mapy: dodatkowe [x, y, rx, ry])
  const M = [...(TD.L.sky.deco || []).filter((d) => DM_SH[d.t]).map((d) => { const q = DM_SH[d.t] * d.s; return [d.x, d.y - 2, 14 + q * 1.7, 7 + q * 0.5]; }), ...(TD.L.sky.meadow || [])];
  for (const [col, k] of [[c.m, 1], [c.mL, 0.62]]) {
    ctx.fillStyle = col;
    for (const [x, y, rx, ry] of M) {
      ell(x, y, rx * k, ry * k);
      ell(x - rx * 0.5 * k, y + ry * 0.35 * k, rx * 0.6 * k, ry * 0.75 * k);
      ell(x + rx * 0.55 * k, y - ry * 0.3 * k, rx * 0.55 * k, ry * 0.7 * k);
    }
  }
  const onM = (x, y) => M.some(([a, b, rx, ry]) => ((x - a) / rx) ** 2 + ((y - b) / ry) ** 2 < 1);
  G.tuft.forEach((t, i) => i % 2 || skyTuft(t.x, t.y, t.s, onM(t.x, t.y) ? "#93BC97" : t.c ? c.gD : c.gM));
  ctx.fillStyle = c.dot;
  for (const q of G.dot) circ(q.x, q.y, 1);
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
