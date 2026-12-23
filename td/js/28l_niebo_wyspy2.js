// 28l_niebo_wyspy2.js — Little Bean Defense: style platform kolejnych map (pole st wyspy; jedna mapa = jeden styl) i gładki brzeg wysp
// (skyBlob, pole sky.blob). Kształt i fakturę liczy skyIsles (28b); tdSkyIsle oddaje tu rysowanie wysp z polem st.
//   oblok – mapa 2: różowa trawa, wyspa leży na puszystym obłoku zamiast na skale (23.12.2026)
// Wysepki pod kręgi (G.small) mają odrobinę ciemniejszą trawę, żeby odcinały się od dużych wysp.
const SKY_ST = {
  oblok: {
    big: { g: "#F3ADCB", gL: "#FAC8DC", gM: "#EA9ABD", gD: "#D680AB", dot: "#FFF1F6" },
    small: { g: "#EC9FC1", gL: "#F6BDD5", gM: "#E08CB2", gD: "#C9729F", dot: "#FFF1F6" },
    cloud: ["#BDB0E6", "#DDCDF2", "#FFF4F2"], // od tyłu do przodu
    curl: "#C9B9EA",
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
// Obłok pod wyspą: trzy rzędy kłębów wzdłuż przedniego brzegu, najgrubszy pośrodku; na jasnym rzędzie zawijasy wiatru
function skyCloud2(G, c) {
  const w = G.x1 - G.x0,
    z = G.small ? 0.55 : Math.min(1, 0.6 + w / 400);
  [[15, 16, 21, 1], [17, 15, 16, 3], [18, 13, 10, 5]].forEach(([step, r0, dy, ph], i) => {
    ctx.fillStyle = c.cloud[i];
    const r = r0 * z;
    for (let x = G.x0 + r * 0.7; x <= G.x1 - r * 0.6; x += step * z) {
      const k = 0.62 + 0.38 * Math.sin((Math.PI * (x - G.x0)) / w);
      circ(x, skyBot(G, x) + dy * z * k, r * k * (0.86 + 0.16 * Math.sin(x * 0.9 + ph)));
    }
  });
  if (G.small || w < 90) return;
  for (const [f, d] of w > 170 ? [[0.3, 1], [0.7, -1]] : [[0.55, 1]]) {
    const x = G.x0 + w * f;
    skyCurl2(x, skyBot(G, x) + 14 * z, 4.6 * z, d, c.curl, 1.8);
  }
}
function tdSkyIsle2(G) {
  const st = SKY_ST[G.st],
    c = G.small ? st.small : st.big;
  skyCloud2(G, st);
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
  G.tuft.forEach((t, i) => i % 2 || skyTuft(t.x, t.y, t.s, t.c ? c.gD : c.gM));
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
