// 31_kraina_rysunek.js — Little Bean Defense: rysunki ekranu Krainy Wiatru, cz. 1: taras (krLad), chmury (krChmura, krOblok), piorun, schody, ścieżka, włóczka, gwiazdki.
// Budowle – 31e, układ krainy – 31b, ruch i dotyk – 31c, ramka krainy na mapach – 31d. Wzór: docs/ref_podniebne/kraina_wiatru_rysunek.js
const KR_TON = ["#A5D3F6", "#C4E3FA", "#E0F1FD", "#FFFFFF"],
  KR_BTON = ["#565C9E", "#6B72B6", "#878ECE", "#A9B0E4"];
const krKrzywa = (P, dy) => {
  const n = P.length;
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const a = P[i],
      b = P[(i + 1) % n],
      z = P[(i + n - 1) % n];
    if (!i) ctx.moveTo((z[0] + a[0]) / 2, (z[1] + a[1]) / 2 + dy);
    ctx.quadraticCurveTo(a[0], a[1] + dy, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + dy);
  }
  ctx.closePath();
};
const krLad = (P, sc, barwy, plamy) => {
  // ściana tarasu: brzeg trawy, trzy warstwy fioletowej skały
  const x0 = Math.min(...P.map((p) => p[0])),
    x1 = Math.max(...P.map((p) => p[0]));
  for (const [c, dy] of [
    ["rgba(80,76,160,.3)", sc + 9],
    ["#6A65B0", sc],
    ["#8480C6", sc * 0.8],
    ["#9C98D8", sc * 0.52],
    [barwy.e0, 8],
    [barwy.e1, 5],
  ]) {
    ctx.fillStyle = c;
    krKrzywa(P, dy);
    ctx.fill();
  }
  ctx.save();
  krKrzywa(P, sc);
  ctx.clip(); // załamania skały i zwisające kępki
  const dol = [],
    m = ctx.getTransform();
  for (let x = x0 + 30, i = 0; x < x1 - 20; x += 34 + 16 * Math.sin(i * 2.3), i++) {
    let y = 0;
    for (let k = 250; k < 540; k += 2) if (ctx.isPointInPath(x * m.a + m.e, k * m.d + m.f)) y = k;
    dol.push([x, y, i]);
  }
  for (const [x, y, i] of dol) {
    const h = sc * (0.5 + 0.22 * Math.sin(i * 1.7)),
      w = 9 + 4 * Math.sin(i * 2.9);
    dmPoly(
      [
        [x - w, y - h],
        [x + w * 0.2, y - h - 3],
        [x + w * 0.1, y + 2],
        [x - w * 0.6, y + 2],
      ],
      "rgba(214,210,246,.34)",
    );
    dmPoly(
      [
        [x + w * 0.2, y - h - 3],
        [x + w, y - h + 2],
        [x + w * 0.7, y + 2],
        [x + w * 0.1, y + 2],
      ],
      "rgba(70,62,150,.24)",
    );
  }
  ctx.restore();
  const g = ctx.createLinearGradient(x0, 0, x1, 0);
  barwy.g.forEach(([k, c]) => g.addColorStop(k, c));
  ctx.fillStyle = g;
  krKrzywa(P, 0);
  ctx.fill();
  ctx.save();
  krKrzywa(P, 0);
  ctx.clip();
  for (const [x, y, r, c] of plamy) {
    const q = ctx.createRadialGradient(x, y, 0, x, y, r);
    q.addColorStop(0, c);
    q.addColorStop(1, c.replace(/[\d.]+\)$/, "0)"));
    ctx.fillStyle = q;
    ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  ctx.strokeStyle = "rgba(255,255,255,.42)";
  ctx.lineWidth = 5;
  krKrzywa(P, 0);
  ctx.stroke();
  ctx.restore();
};
const krRabata = (c, L) => {
  ctx.fillStyle = c;
  for (const [x, y, r] of L) {
    ell(x, y, r, r * 0.55);
    for (let i = 0; i < 14; i++) circ(x + Math.cos(i * 0.449) * r * 0.95, y + Math.sin(i * 0.449) * r * 0.52, r * 0.1 + 2.5);
  }
};
const krDeco = (L) =>
  L.forEach(([t, x, y, s, v], i) => {
    if (TP_ZYWE.has(t)) return; // całe rysuje warstwa ruchoma
    if (t !== "krz") {
      ctx.fillStyle = TS.sh;
      const q = (DM_SH[t] || 26) * s;
      ctx.save();
      ctx.translate(x + q * 0.45, y + q * 0.12);
      ctx.rotate(0.16);
      ell(0, 0, q * 1.35, q * 0.34);
      ctx.restore();
    }
    dmIn(x, y, s, 0, t === "krz" ? () => tpKrz(v, i * 1.3) : () => SKY_DECO[t](v || 0));
  });
// ---- chmury ----
const krChmura = (x, y, r, P, k0 = 0) => {
  for (let k = k0; k < 4; k++) {
    ctx.fillStyle = P[k];
    const q = 1 - (k - k0) * 0.13,
      d = (k - k0) * r * 0.1;
    for (const [a, b, s] of [
      [-1.5, 0.16, 0.42],
      [-0.85, -0.12, 0.62],
      [0, -0.42, 0.82],
      [0.85, -0.1, 0.64],
      [1.5, 0.18, 0.4],
      [0.35, 0.2, 0.6],
      [-0.4, 0.22, 0.58],
    ])
      circ(x + a * r * (0.94 + 0.06 * q) - d * 0.5, y + b * r - d, s * r * q);
  }
};
// zawijas wiatru: znak krainy
const krWiatr = (x, y, s, m = 1, c = "rgba(255,255,255,.9)") => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s * m, s);
  ozLinia(c, 4, () => {
    ctx.moveTo(-60, 6);
    ctx.bezierCurveTo(-25, -4, 10, 12, 32, 2);
    ctx.bezierCurveTo(52, -8, 44, -30, 28, -26);
    ctx.bezierCurveTo(16, -22, 22, -8, 31, -13);
  });
  ozLinia(c, 3, () => {
    ctx.moveTo(-38, 17);
    ctx.bezierCurveTo(-10, 10, 12, 22, 40, 15);
  });
  ctx.restore();
};
// półprzezroczysty obłok: rysowany osobno w całości, dopiero potem nakładany, żeby koła nie robiły ciemniejszych plam
const krZwiewna = (al, f) => {
  const c = document.createElement("canvas"),
    m = ctx;
  c.width = m.canvas.width;
  c.height = m.canvas.height;
  ctx = c.getContext("2d");
  ctx.setTransform(m.getTransform());
  try {
    f();
  } finally {
    ctx = m;
  }
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = al;
  ctx.drawImage(c, 0, 0);
  ctx.restore();
};
const krOblok = (x, y, r) => {
  for (const [a, b, s] of [
    [-2.3, 0.2, 0.34],
    [-1.5, 0.05, 0.56],
    [-0.6, -0.2, 0.78],
    [0.4, -0.3, 0.88],
    [1.3, -0.02, 0.62],
    [2.1, 0.18, 0.38],
  ])
    circ(x + a * r, y + b * r, s * r);
  rr(x - 2.6 * r, y, 5.1 * r, 0.52 * r, 0.26 * r);
  ctx.fill();
};
const krPiorun = (x, y, s, m = 1) =>
  dmIn(x, y, s, 0, () => {
    ctx.scale(m, 1);
    dmPoly(
      [
        [4, 0],
        [-11, 28],
        [-2, 27],
        [-12, 58],
        [13, 20],
        [4, 21],
        [14, 0],
      ],
      "#F0B545",
    );
    dmPoly(
      [
        [5, 1],
        [-7, 25],
        [2, 24],
        [-7, 47],
        [9, 18],
        [0, 19],
        [9, 1],
      ],
      "#FFE79A",
    );
  });
// ---- budowle ----
const krCzapka = (x, y, r, h, wyg) => {
  // spiczasty dach wygięty przez wiatr, z zawiniętym czubkiem (bez kopuł – mają nie przypominać znanych budowli)
  const os = (t) => [x + wyg * t ** 2.1, y - h * (t - 0.16 * t ** 4)],
    sz = (t) => r * ((1 - t) ** 0.86 * 0.93 + 0.07 * (1 - t)),
    P = (u, t) => {
      const [a, b] = os(t);
      return [a + u * sz(t), b + (1 - t) * r * 0.32 * Math.sqrt(Math.max(0, 1 - u * u))];
    },
    n = 30;
  ctx.fillStyle = OZ.rfDD;
  ell(x, y + 2, r, r * 0.34);
  [OZ.rfL, OZ.rfLL, OZ.rfL, OZ.rf, OZ.rfD, OZ.rfDD].forEach((c, i) => {
    const a = -1 + i / 3,
      b = a + 1 / 3 + (i < 5 ? 0.02 : 0);
    ctx.fillStyle = c;
    ctx.beginPath();
    for (let k = 0; k <= n; k++) ctx.lineTo(...P(a, k / n));
    for (let k = n; k >= 0; k--) ctx.lineTo(...P(b, k / n));
    ctx.fill();
  });
  for (const t of [0.2, 0.4, 0.58])
    for (let i = 0; i < 5; i++) {
      const a = -0.86 + i * 0.36,
        m = [a, a + 0.17, a + 0.34];
      ozLinia("rgba(74,96,176,.4)", 1.5, () => {
        ctx.moveTo(...P(m[0], t));
        ctx.quadraticCurveTo(...P(m[1], t - 0.09), ...P(m[2], t));
      });
    }
  const [tx, ty] = os(0.93),
    q = r * 0.3; // zawijas na czubku
  for (const [c, w, d] of [
    [OZ.rfD, q * 0.62, 0],
    [OZ.rfL, q * 0.3, -0.7],
  ])
    ozLinia(c, w, () => {
      ctx.moveTo(tx - q * 0.3, ty + q * 0.4 + d);
      ctx.bezierCurveTo(tx + q * 0.6, ty - q * 0.9 + d, tx + q * 2.7, ty - q * 0.9 + d, tx + q * 2.5, ty + q * 0.6 + d);
      ctx.bezierCurveTo(tx + q * 2.3, ty + q * 1.7 + d, tx + q * 1, ty + q * 1.3 + d, tx + q * 1.4, ty + q * 0.45 + d);
    });
};
const krMur = (x, y, r, h, okna) =>
  dmIn(x, y, 1, 0, () => {
    // okrągła wieża pałacu
    const ry = r * 0.34;
    ozWalec(3, r + 4, ry + 2, 7, OZ.st, OZ.stDD, OZ.stL);
    ozWalec(-3, r, ry, h, OZ.st, OZ.stD, OZ.stL);
    const g = ctx.createLinearGradient(-r, 0, r, 0);
    g.addColorStop(0, "#FFFDF6");
    g.addColorStop(0.4, OZ.st);
    g.addColorStop(1, "#C4B4C6");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, -3, r, ry, 0, 0, Math.PI);
    ctx.lineTo(-r, -h);
    ctx.lineTo(r, -h);
    ctx.fill();
    ozCegly(-3, -h, r, r, ry);
    for (const [ox, oy, s] of okna) ozOkno(ox, oy, s);
    ozWalec(-h + 3, r + 5, ry + 1.6, 7, OZ.rfD, OZ.rfDD, OZ.rfL);
    ozLinia(OZ.stL, 2, () => ctx.ellipse(0, -h - 1, r + 4.4, ry + 1.4, 0, 0.1, 3.04));
  });
const krWstega = (x, y, l, c, d) => {
  ctx.fillStyle = d;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x + l * 0.3, y - 9, x + l * 0.6, y + 9, x + l, y - 3);
  ctx.lineTo(x + l * 0.9, y + 3);
  ctx.lineTo(x + l * 0.98, y + 8);
  ctx.bezierCurveTo(x + l * 0.6, y + 18, x + l * 0.3, y, x, y + 9);
  ctx.fill();
  ctx.fillStyle = c;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x + l * 0.3, y - 9, x + l * 0.6, y + 9, x + l, y - 3);
  ctx.lineTo(x + l * 0.9, y + 3);
  ctx.bezierCurveTo(x + l * 0.6, y + 13, x + l * 0.3, y - 5, x, y + 5);
  ctx.fill();
};
// schody z przodu: szersze u dołu, każdy stopień ma jasny wierzch i ciemny front, po bokach murki ze słupkami
const krSlupki = (x, y0, y1, w0, w1) => {
  for (const m of [-1, 1]) {
    const xa = x + m * (w1 / 2),
      xb = x + m * (w0 / 2),
      b = 7;
    for (const [px, py, k] of [
      [xa + (m * b) / 2, y1 + 1, 0.86],
      [xb + (m * b) / 2, y0 + 5, 1],
    ])
      dmIn(px, py, k, 0, () => {
        ozWalec(0, 6, 2.4, 17, "#F6EEDF", "#B9A8BC", "#FFFAF0");
        ozWalec(-15, 7.4, 2.9, 3.4, "#F1E7D8", "#B9A8BC", "#FFFCF5");
        ctx.fillStyle = "#6556B0";
        circ(0.5, -22, 4.4);
        ctx.fillStyle = "#9A86E2";
        circ(0, -22.6, 4.1);
        ctx.fillStyle = "#DDD5FA";
        circ(-1.3, -24, 1.5);
      });
  }
};
const krSchody = (x, y0, y1, w0, w1, n) => {
  const h = (y0 - y1) / n,
    W = (k) => w1 + (w0 - w1) * k,
    b = 7;
  dmPoly(
    [
      [x + w1 / 2 + b, y1 + 8],
      [x + w1 / 2 + b + 3, y1 + 14],
      [x + w0 / 2 + b + 11, y0 + 8],
      [x - w0 / 2 - b + 6, y0 + 10],
    ],
    "rgba(46,44,110,.28)",
  );
  for (let i = 0; i < n; i++) {
    const y = y1 + i * h,
      a = W(i / n),
      c = W((i + 1) / n),
      t = h * 0.52,
      g = ctx.createLinearGradient(x - c / 2, 0, x + c / 2, 0),
      f = ctx.createLinearGradient(0, y + t, 0, y + h + 1);
    g.addColorStop(0, "#FFFCF5");
    g.addColorStop(0.6, "#F7EFE1");
    g.addColorStop(1, "#E9DDCB");
    f.addColorStop(0, "#A08CAF");
    f.addColorStop(0.35, "#BCA9BC");
    f.addColorStop(1, "#CFBFC4");
    dmPoly(
      [
        [x - c / 2, y + t],
        [x + c / 2, y + t],
        [x + c / 2, y + h + 1],
        [x - c / 2, y + h + 1],
      ],
      f,
    ); // front stopnia, u góry w cieniu krawędzi
    dmPoly(
      [
        [x - a / 2, y],
        [x + a / 2, y],
        [x + c / 2, y + t],
        [x - c / 2, y + t],
      ],
      g,
    ); // wierzch
    dmPoly(
      [
        [x - a / 2, y],
        [x + a / 2, y],
        [x + a / 2, y + 1.5],
        [x - a / 2, y + 1.5],
      ],
      "rgba(120,100,140,.22)",
    );
    ozLinia("#FFFFFF", 1.3, () => {
      ctx.moveTo(x - c / 2 + 1, y + t);
      ctx.lineTo(x + c / 2 - 1, y + t);
    });
    const q = x + c * [-0.18, 0.16, -0.06, 0.24, -0.26][i % 5];
    ozLinia("rgba(150,130,150,.45)", 1, () => {
      ctx.moveTo(q * 0.985 + x * 0.015, y + 1);
      ctx.lineTo(q, y + t - 1);
      ctx.moveTo(q, y + t + 1.5);
      ctx.lineTo(q, y + h);
    });
  }
  for (const m of [-1, 1]) {
    // murki: skośny jasny wierzch, bok i front
    const xa = x + m * (w1 / 2),
      xb = x + m * (w0 / 2),
      z = 9;
    dmPoly(
      [
        [xa, y1 - z + 2],
        [xa + m * b, y1 - z + 2],
        [xb + m * b, y0 - z + 3],
        [xb + m * b, y0 + 4],
        [xb, y0 + 4],
        [xa, y1 + 4],
      ],
      m < 0 ? "#D9CBD0" : "#A896B4",
    );
    dmPoly(
      [
        [xa, y1 - z],
        [xa + m * b, y1 - z],
        [xb + m * b, y0 - z],
        [xb, y0 - z],
      ],
      m < 0 ? "#FFFCF5" : "#F1E7D8",
    );
    if (m < 0)
      dmPoly(
        [
          [xa, y1 - z],
          [xb, y0 - z],
          [xb, y0 + 4],
          [xb + 1.5, y0 + 2],
          [xa + 2, y1 + 3],
        ],
        "#BBA9BE",
      );
  }
};
// ---- ścieżka i włóczka ----
const krLinia = (P) => {
  const Q = [];
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(0, i - 1)],
      p1 = P[i],
      p2 = P[i + 1],
      p3 = P[Math.min(P.length - 1, i + 2)];
    for (let t = 0; t < 1; t += 0.02) {
      const f = (j) => 0.5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t * t * t);
      Q.push([f(0), f(1)]);
    }
  }
  Q.push(P[P.length - 1]);
  return Q;
};
const krSciezka = (P) => {
  const Q = krLinia(P),
    kr = (c, w, dy) => ozLinia(c, w, () => Q.forEach(([x, y]) => ctx.lineTo(x, y + dy)));
  kr("rgba(60,80,110,.13)", 42, 2);
  kr("rgba(60,60,120,.2)", 31, 6);
  kr("#9C88AE", 29, 4);
  kr("#C8B9B3", 29, 0);
  let d = 13,
    nr = 0;
  for (let i = 1; i < Q.length; i++) {
    d += Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]);
    if (d < 12.6) continue;
    d = 0;
    nr++;
    const a = Math.atan2(Q[i][1] - Q[i - 1][1], Q[i][0] - Q[i - 1][0]),
      z = [1, -1.6, 2, -0.6][nr % 4];
    dmIn(Q[i][0], Q[i][1], 1, a, () => {
      for (const [y, h, c] of [
        [-13, 12 + z, 0],
        [z, 12.4 - z, 2],
      ]) {
        ctx.fillStyle = "#DACCB8";
        rr(-5.6, y + 1, 11.2, h, 3);
        ctx.fill();
        ctx.fillStyle = ["#F3EADB", "#F8F1E4", "#EEE4D3", "#F5EDDF"][(nr + c) % 4];
        rr(-5.6, y, 11, h - 0.6, 3);
        ctx.fill();
      }
    });
  }
  return Q;
};
const krWloczka = (Q, i0, i1) => {
  const f = () => {
    for (let i = i0; i < i1; i++) {
      const a = Q[i],
        b = Q[Math.min(Q.length - 1, i + 1)],
        l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
        w = 4.6 * Math.sin(i * 0.17) + 2 * Math.sin(i * 0.41);
      ctx.lineTo(a[0] - ((b[1] - a[1]) / l) * w, a[1] + ((b[0] - a[0]) / l) * w);
    }
  };
  ctx.save();
  ctx.translate(0.8, 2);
  ozLinia("rgba(110,60,70,.35)", 5, f);
  ctx.restore();
  ozLinia("#C95F66", 4.8, f);
  ozLinia("#F08F8A", 3, f);
  ctx.save();
  ctx.setLineDash([2, 5]);
  ozLinia("#FFC9BC", 1.6, f);
  ctx.restore();
};
const krKlebek = (x, y, r) => {
  ctx.fillStyle = "rgba(60,50,110,.28)";
  ell(x + 5, y + r * 0.92, r * 1.1, r * 0.36);
  ctx.save();
  ctx.translate(x, y);
  weMotekNitki(r, { d: "#C95F66", dd: "#A94A58", s: "#F08F8A", l: "#FFC9BC" });
  ctx.restore();
};
// ---- punkty map: gwiazdka (on: 1 – złota, 2 – różowa za trudny poziom) ----
const krGwiazda = (x, y, r, on) => {
  for (const [c, k, dy] of on === 2
    ? [
        ["#A83E68", 1.18, 1.4],
        ["#F0799E", 1, 0],
        ["#FFC2D3", 0.55, -0.8],
      ]
    : on
    ? [
        ["#C98A2C", 1.18, 1.4],
        ["#FFC94A", 1, 0],
        ["#FFE69A", 0.55, -0.8],
      ]
    : [
        ["#8A7FB0", 1.18, 1.4],
        ["#CFC8E6", 1, 0],
      ]) {
    ctx.fillStyle = ctx.strokeStyle = c;
    ctx.lineWidth = 2.4;
    ctx.lineJoin = "round";
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -1.5708 + i * 0.6283,
        q = (i % 2 ? 0.5 : 1) * r * k;
      ctx.lineTo(x + Math.cos(a) * q, y + dy + Math.sin(a) * q);
    }
    ctx.closePath();
    ctx.fill();
    if (k > 0.6) ctx.stroke();
  }
};
