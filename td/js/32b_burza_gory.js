// 32b_burza_gory.js — Little Bean Defense, mapa „Burzowa przełęcz”: góry ulepione z jednej bryły, dalekie szczyty, potok, kałuże, snop światła, liście, zwisające pędy (SKY_DECO.buGory, buStrumyk).
// Układ mapy – 32, ozdoby – 32c, ruch – 32d. Bryły (buBryla) liczą się raz i zostają w pamięci BU_BRC. Kałuże mają być ledwo widoczne (użytkowniczka, 24.12.2026).
// 5c. Góry ulepione z jednej bryły (słupy „jak z Minecrafta” i płaskie góry „jak tektura” odrzucone 24.12.2026):
// wysokość h(x, z) → rzut 3/4 (ekran y = z − h) → światło z lewej policzone z nachylenia, zagłębienia ciemniejsze, trawa na łagodnych stokach
const buSmax = (a, b, k) => {
  const t = Math.max(0, Math.min(1, 0.5 + (0.5 * (a - b)) / k));
  return b + (a - b) * t + k * t * (1 - t);
};
// kopa: środek, promienie, wysokość, ziarno fałd; f – siła fałd
const buKopa = (x, z, cx, cz, rx, rz, H, sd, f = 1) => {
  const dx = (x - cx) / rx,
    dz = (z - cz) / rz,
    r = Math.sqrt(dx * dx + dz * dz + 0.006);
  if (r > 2.4) return -90;
  const a = Math.atan2(dz, dx) + 0.34 * Math.sin(r * 4.2 + sd),
    m = Math.min(1, r * 2.2),
    p = 1 - r * (1 + f * m * (0.12 * Math.sin(3 * a + sd) + 0.09 * Math.sin(5 * a + sd * 2.3) + 0.055 * Math.sin(9 * a + sd * 1.7)));
  return p <= 0 ? 70 * p : H * (0.45 * p * p * (3 - 2 * p) + 0.55 * Math.pow(p, 1.4));
};
// górski potok: koryto w układzie ziemi (x zależnie od z), wypływa zza przełęczy między szczytami i rozszerza się ku widzowi; zwraca [odległość od środka, pół szerokości]
const buPotok = (x, z) => {
  const t = Math.max(0, Math.min(1, (z - 84) / 88));
  return [x - (70 - 40 * Math.pow(t, 0.9) + 5.4 * Math.sin(t * 9.4) * (0.45 + 0.55 * t)), 1.5 + 4.6 * t];
};
const BU_BRYLY = [
  {
    x0: -42,
    x1: 350,
    z0: 20,
    z1: 222,
    h: (x, z) => {
      // lewa góra: szczyt, ramię w prawo, koryto potoku
      let h = buKopa(x, z, 140, 84, 142, 46, 106, 0.6);
      h = buSmax(h, buKopa(x, z, 6, 112, 100, 58, 66, 2.1), 16);
      const [d, w] = buPotok(x, z);
      const t = Math.max(0, Math.min(1, (z - 84) / 82)),
        T = 50 * Math.pow(1 - t, 1.15),
        m = z < 84 ? 0 : Math.exp(-((d / (w * 1.5 + 5)) ** 2));
      return h + (T - h) * m;
    },
    woda: buPotok,
  },
  {
    x0: 632,
    x1: 1002,
    z0: 16,
    z1: 268,
    h: (x, z) => {
      // prawa góra, z niej wyrasta półka latarni
      let h = buKopa(x, z, 934, 104, 150, 62, 112, 3.3);
      h = buSmax(h, buKopa(x, z, 772, 66, 110, 30, 50, 1.2, 0.7), 14);
      const kr = 246 - 0.0052 * (x - 888) ** 2 + 2.4 * Math.sin(x * 0.09) + 1.4 * Math.sin(x * 0.21),
        b = Math.min(kr - z, (x - 822 - Math.max(0, 176 - z) * 0.9 - 2 * Math.sin(z * 0.12)) * 1.1, z - 84),
        t = Math.max(0, Math.min(1, b / 13)); // odległość od brzegu półki
      return buSmax(h, b < 0 ? 5 * b : 32 * t * t * (3 - 2 * t), 6);
    },
  },
];
const buHex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
// barwa z listy: łagodne pasma (glina), nie ciągły gradient
const buTon = (P, v) => {
  const n = P.length - 1,
    u = Math.max(0, Math.min(0.9999, v)) * n,
    i = Math.floor(u),
    f = u - i,
    w = 0.45 * f + 0.55 * Math.max(0, Math.min(1, (f - 0.3) / 0.4));
  return P[i].map((a, k) => a + (P[i + 1][k] - a) * w);
};
// Jedna bryła liczy się ok. 0,3 s, więc liczenie jest podzielone (yield): w krainie idzie po trochu co klatkę (buGoryKrok, woła przygTick w 26h),
// a gdy bryła jest potrzebna wcześniej, buBryla kończy ją od razu.
const BU_BRC = {},
  BU_TOK = {}; // bryły w trakcie liczenia
function buBryla(n) {
  const key = n + TS.g;
  if (!BU_BRC[key]) while (!buBrylaKrok(n, TS));
  return BU_BRC[key];
}
// następny kawałek bryły n w barwach st; true – gotowa
function buBrylaKrok(n, st) {
  const key = n + st.g;
  if (BU_BRC[key]) return true;
  const r = (BU_TOK[key] = BU_TOK[key] || buBrylaLicz(n, st)).next();
  if (r.done) ((BU_BRC[key] = r.value), delete BU_TOK[key]);
  return r.done;
}
// góry Burzowej przełęczy przez najwyżej ms milisekund; true – wszystkie gotowe
function buGoryKrok(ms) {
  const t = performance.now();
  for (const n of BU_BRYLY.keys()) while (!buBrylaKrok(n, TP_ST.burzaM)) if (performance.now() - t > ms) return false;
  return true;
}
function* buBrylaLicz(n, TS) {
  const B = BU_BRYLY[n],
    G = 2,
    K = 3,
    w = (B.x1 - B.x0) * G + 1,
    d = (B.z1 - B.z0) * G + 1,
    A = new Float32Array(w * d);
  for (let j = 0; j < d; j++) {
    for (let i = 0; i < w; i++) A[j * w + i] = B.h(B.x0 + i / G, B.z0 + j / G);
    if (j % 8 === 7) yield;
  }
  const at = (gx, gz) => {
    gx = Math.max(0, Math.min(w - 1.001, gx));
    gz = Math.max(0, Math.min(d - 1.001, gz));
    const i = gx | 0,
      j = gz | 0,
      u = gx - i,
      v = gz - j,
      o = j * w + i;
    return (A[o] * (1 - u) + A[o + 1] * u) * (1 - v) + (A[o + w] * (1 - u) + A[o + w + 1] * u) * v;
  };
  const Y0 = -40,
    H = (B.z1 - Y0) * K,
    W = (B.x1 - B.x0) * K,
    C = document.createElement("canvas");
  C.width = W;
  C.height = H;
  const cx = C.getContext("2d"),
    I = cx.createImageData(W, H),
    D = I.data,
    R = ["#3F4785", "#525B9C", "#6A74B4", "#8791CC", "#A5AEE0", "#C6CDF2"].map(buHex),
    Z = [TS.edge[0], TS.edge[1], TS.laka, TS.g, TS.near[0]].map(buHex),
    wD = [buHex("#454D92"), buHex(BU_NIEB.d), [255, 255, 255], buHex(BU_NIEB.l), buHex(BU_NIEB.c)];
  for (let px = 0; px < W; px++) {
    if (px % 8 === 7) yield;
    let top = H;
    const gx = (px / K) * G,
      X = B.x0 + px / K;
    for (let q = Math.floor((B.z1 - B.z0) * K * 1.5) - 1; q >= 0; q--) {
      const gz = (q / (K * 1.5)) * G,
        h = at(gx, gz),
        z = B.z0 + gz / G;
      if (h < 0.4) {
        top = Math.min(top, Math.round((z - Y0) * K));
        continue;
      }
      const y = Math.round((z - h - Y0) * K);
      if (y >= top || y < 0) continue;
      const hx = (at(gx + 2, gz) - at(gx - 2, gz)) / 2,
        hz = (at(gx, gz + 2) - at(gx, gz - 2)) / 2,
        l = Math.sqrt(hx * hx + hz * hz + 1),
        nz = 1 / l;
      const ao = (at(gx + 12, gz) + at(gx - 12, gz) + at(gx, gz + 12) + at(gx, gz - 12)) / 4 - h; // > 0 zagłębienie, < 0 grzbiet
      const s = (0.6 * hx - 0.3 * hz + 0.62) / l,
        fa = 2.2 * Math.sin(X * 0.09 + 1) + 1.2 * Math.sin(X * 0.23),
        v = 0.06 + 0.78 * s - 0.05 * Math.max(-3, Math.min(5, ao));
      const tr = hz < 0.3 && (!n || z > 72) && ((n && X > 818 && nz > 0.8 && h < 44) || h + fa < 7),
        c = tr ? buTon(Z, 0.3 + 0.62 * s - 0.03 * Math.max(-2, Math.min(5, ao))) : buTon(R, v);
      if (!n && X < 66 && z < 92 && h < 9) continue; // trawa z tyłu góry nie wychodzi na niebo
      if (B.woda) {
        // woda wtopiona w zbocze: ciemny brzeg, błękit, smugi i piana wzdłuż nurtu
        const [d0, w0] = B.woda(X, z),
          u = d0 / w0;
        if (Math.abs(u) < 1.35 && z > 87) {
          const f = z - h,
            m = Math.sin(u * 6 + 0.7 * Math.sin(f * 0.11)) + 0.7 * Math.sin(f * 0.23 + u * 3),
            k = Math.abs(u) > 1 ? wD[0] : Math.abs(u) > 0.78 ? wD[1] : m > 1.05 ? wD[2] : m > 0.35 ? wD[3] : wD[4];
          for (let q2 = 0; q2 < 3; q2++) c[q2] = k[q2];
        }
      }
      const a = Math.min(1, h / 2.2) * 255,
        dol = y < top - 1 ? top : y + 1;
      for (let Y = y; Y < dol; Y++) {
        const o = (Y * W + px) * 4;
        D[o] = c[0];
        D[o + 1] = c[1];
        D[o + 2] = c[2];
        D[o + 3] = a;
      }
      top = y;
    }
  }
  cx.putImageData(I, 0, 0);
  return { C, x: B.x0, y: Y0, w: B.x1 - B.x0, h: H / K };
}
const buBrylaRys = (n) => {
  const b = buBryla(n);
  ctx.drawImage(b.C, b.x, b.y, b.w, b.h);
};
// zaokrąglony kamień w barwie gór
const buKamien = (x, y, q) => {
  ctx.fillStyle = TS.sh;
  ell(x + q * 0.35, y + q * 0.45, q * 1.25, q * 0.55);
  ctx.fillStyle = "#5D66A6";
  ctx.beginPath();
  ctx.moveTo(x - q, y + q * 0.35);
  ctx.bezierCurveTo(x - q * 1.05, y - q * 0.4, x - q * 0.4, y - q * 0.85, x + q * 0.15, y - q * 0.75);
  ctx.bezierCurveTo(x + q * 0.85, y - q * 0.62, x + q * 1.1, y, x + q * 0.95, y + q * 0.38);
  ctx.quadraticCurveTo(x, y + q * 0.75, x - q, y + q * 0.35);
  ctx.fill();
  ctx.fillStyle = "#838CC6";
  ctx.beginPath();
  ctx.moveTo(x - q * 0.92, y + q * 0.2);
  ctx.bezierCurveTo(x - q * 0.95, y - q * 0.4, x - q * 0.35, y - q * 0.8, x + q * 0.15, y - q * 0.72);
  ctx.quadraticCurveTo(x + q * 0.1, y - q * 0.1, x - q * 0.15, y + q * 0.45);
  ctx.quadraticCurveTo(x - q * 0.6, y + q * 0.45, x - q * 0.92, y + q * 0.2);
  ctx.fill();
  ctx.fillStyle = "#AEB6E2";
  ell(x - q * 0.32, y - q * 0.42, q * 0.34, q * 0.17, -0.4);
};
// dalekie szczyty za horyzontem: im dalej, tym jaśniejsze i niższe, u dołu giną we mgle
function buDal() {
  // widać je tylko nad linią horyzontu
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(165, -60);
  ctx.lineTo(165, 13);
  for (const [x, y] of [
    [300, 7.6],
    [340, 7.2],
    [400, 8.2],
    [460, 10],
    [560, 12],
    [660, 12],
    [760, 11],
    [840, 11],
  ])
    ctx.lineTo(x, y);
  ctx.lineTo(840, -60);
  ctx.clip();
  for (const [c, m, P] of [
    [
      "150,162,224",
      "188,200,244",
      [
        [318, -14, 70],
        [404, -24, 76],
        [206, -20, 84],
        [684, -27, 92],
        [770, -12, 60],
      ],
    ],
    [
      "118,130,200",
      "170,184,236",
      [
        [320, -7, 54],
        [448, -10, 60],
        [630, -9, 62],
        [728, -12, 60],
      ],
    ],
  ])
    for (const [x, y, w] of P) {
      const kszt = (a) => {
        ctx.beginPath();
        ctx.moveTo(x - w, 20);
        ctx.bezierCurveTo(x - w * 0.55, 16, x - w * 0.34, y + 6, x - w * 0.08, y);
        ctx.quadraticCurveTo(x, y - 3, x + w * 0.1, y + 2);
        if (a) {
          ctx.bezierCurveTo(x + w * 0.02, y + 16, x + w * 0.16, y + 20, x + w * 0.02, 20);
        } else {
          ctx.bezierCurveTo(x + w * 0.36, y + 10, x + w * 0.5, 15, x + w, 20);
        }
        ctx.closePath();
      };
      for (const [a, k] of [[0, c]]) {
        const g = ctx.createLinearGradient(0, y, 0, 18);
        g.addColorStop(0, `rgba(${k},${a ? 0.75 : 1})`);
        g.addColorStop(0.55, `rgba(${k},0.9)`);
        g.addColorStop(1, `rgba(${m},0.9)`);
        ctx.fillStyle = g;
        kszt(a);
        ctx.fill();
      }
    }
  ctx.restore();
}
// burzowe światło: chłodny cień chmur od góry i w dolnych rogach, środek zostaje jasny
function buCien() {
  const g = ctx.createLinearGradient(0, 10, 0, 190);
  g.addColorStop(0, "rgba(44,52,132,0)");
  g.addColorStop(0.14, "rgba(44,52,132,.3)");
  g.addColorStop(1, "rgba(44,52,132,0)");
  ctx.fillStyle = g;
  ctx.fillRect(-60, 10, 1080, 180);
  for (const [x, y, q, a] of [
    [0, 540, 250, 0.3],
    [960, 540, 230, 0.3],
    [480, 590, 230, 0.2],
  ]) {
    const k = ctx.createRadialGradient(x, y, 10, x, y, q);
    k.addColorStop(0, `rgba(44,52,132,${a})`);
    k.addColorStop(1, "rgba(44,52,132,0)");
    ctx.fillStyle = k;
    ctx.fillRect(-60, y - q, 1080, 2 * q);
  }
}
// snop światła latarni: szeroki i miękki, w stronę przełęczy
function buSnop() {
  for (const [a, b, al] of [
    [-34, 62, 0.3],
    [-14, 40, 0.34],
  ]) {
    const g = ctx.createLinearGradient(880, 0, 560, 0);
    g.addColorStop(0, `rgba(255,236,170,${al * 1.7})`);
    g.addColorStop(0.45, `rgba(255,236,170,${al * 0.7})`);
    g.addColorStop(1, "rgba(255,236,170,0)");
    dmPoly(
      [
        [876, 74],
        [560, a],
        [560, b],
        [876, 88],
      ],
      g,
    );
  }
}
// liście gnane wiatrem nad trawą (tylko tam, gdzie wolno: poza drogą i kręgami)
function buLiscie() {
  for (const [x, y, a] of [
    [572, 24, 0.2],
    [642, 40, -0.3],
    [536, 160, 0.4],
    [560, 176, -0.2],
    [606, 160, 0.2],
    [668, 178, -0.4],
    [735, 262, 0.3],
    [474, 330, -0.2],
    [500, 346, 0.4],
    [540, 366, 0.1],
    [330, 420, 0.3],
    [352, 402, -0.3],
    [860, 350, 0.3],
    [884, 330, -0.2],
    [640, 372, 0.2],
    [664, 362, -0.3],
    [470, 400, 0.2],
    [520, 384, -0.3],
    [430, 506, 0.3],
    [470, 514, -0.2],
    [640, 512, 0.2],
  ]) {
    if (!tpFree(x, y) || !tpFree(x, y - 9) || !tpFree(x, y + 9)) continue;
    ctx.fillStyle = TS.sh;
    ell(x + 1.5, y + 4, 3.6, 1.3, a);
    ctx.fillStyle = TS.fol[1][1];
    ell(x, y, 4.2, 1.9, a);
    ctx.fillStyle = TS.fol[2][2];
    ell(x - 0.4, y - 0.6, 3.2, 0.9, a);
  }
}
// pędy zwisające z dolnego brzegu mapy przed chmurami
function buZwis() {
  for (const [x, y, l, m] of [
    [-26, -2, 20, -1],
    [-15, 1, 31, 1],
    [-3, 0, 24, -1],
    [9, 1, 36, 1],
    [20, 0, 22, -1],
    [30, -1, 15, 1],
  ]) {
    const X = (u) => x + m * 3.4 * Math.sin(u * 4),
      Y = (u) => y + l * u;
    ozLinia(TS.fol[0][1], 1.6, () => {
      ctx.moveTo(X(0), Y(0));
      for (let u = 0.2; u <= 1.01; u += 0.2) ctx.lineTo(X(u), Y(u));
    });
    for (let i = 0, n = Math.round(l / 4.4); i <= n; i++) {
      const u = i / n,
        k = i % 2 ? 1 : -1,
        q = 3.9 - 1.5 * u;
      ctx.fillStyle = TS.fol[1][i % 3 ? 1 : 2];
      ell(X(u) + k * 2.7, Y(u) + 1, q, q * 0.56, k * 0.6);
      ctx.fillStyle = TS.fol[2][1];
      ell(X(u) + k * 2.9, Y(u) + 0.3, q * 0.6, q * 0.24, k * 0.6);
    }
  }
}
// przezroczyste kałuże: spod wody widać trawę i kamienie, na wierzchu odbicie nieba, ledwo widoczny połysk i kręgi od kropel; n – kształt, d – 1 na drodze (delikatniejsza), zl – odblask pobliskiego światła
function buKaluza(x, y, q, n, d, zl) {
  const obrys = (k, oy) => {
    ctx.beginPath();
    const P = [];
    for (let i = 0; i < 10; i++) {
      const a = i * 0.6283,
        m = q * k * (1 + 0.17 * Math.sin(2 * a + n * 1.9) + 0.1 * Math.sin(3 * a + n * 3.1));
      P.push([x + m * Math.cos(a), y + oy + 0.42 * m * Math.sin(a)]);
    }
    const M = (i) => [(P[i % 10][0] + P[(i + 1) % 10][0]) / 2, (P[i % 10][1] + P[(i + 1) % 10][1]) / 2];
    ctx.moveTo(...M(0));
    for (let i = 1; i <= 10; i++) ctx.quadraticCurveTo(...P[i % 10], ...M(i));
    ctx.closePath();
  };
  const g = ctx.createLinearGradient(0, y - q * 0.45, 0, y + q * 0.45);
  g.addColorStop(0, d ? "rgba(112,136,214,.2)" : "rgba(84,136,232,.2)");
  g.addColorStop(1, d ? "rgba(190,212,250,.24)" : "rgba(196,226,255,.26)");
  ctx.fillStyle = g;
  obrys(1, 0);
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = "rgba(232,240,255,.13)";
  for (const [a, b, k] of [
    [-0.42, 0.1, 0.3],
    [-0.12, 0.02, 0.36],
    [0.2, 0.12, 0.26],
  ])
    ell(x + a * q, y + b * q, k * q, k * q * 0.36); // odbita chmura
  if (zl) {
    ctx.fillStyle = "rgba(255,222,130,.3)";
    ell(x + 0.42 * q, y - 0.08 * q, q * 0.2, q * 0.12);
    ctx.fillStyle = "rgba(255,246,206,.45)";
    ell(x + 0.42 * q, y - 0.08 * q, q * 0.09, q * 0.05);
  }
  ctx.restore();
  for (const [a, b, k] of n % 2
    ? [[0.3, 0.12, 0.26]]
    : [
        [-0.36, -0.06, 0.24],
        [0.38, 0.12, 0.17],
      ])
    for (const z of [1, 0.5]) {
      ctx.strokeStyle = `rgba(255,255,255,${z === 1 ? 0.2 : 0.36})`;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.ellipse(x + a * q, y + b * q, k * q * z, k * q * z * 0.4, 0, 0, 6.284);
      ctx.stroke();
    }
}
const BU_GORY = [
  () => {
    buCien();
    buDal();
    ctx.fillStyle = TS.sh;
    ctx.beginPath();
    ctx.ellipse(136, 124, 80, 8, -0.04, 0, 7);
    ctx.fill();
    buBrylaRys(0);
    for (const a of [
      [196, 128, 7],
      [209, 122, 4.6],
    ])
      buKamien(...a);
  },
  () => {
    ctx.fillStyle = TS.sh;
    ctx.beginPath();
    ctx.ellipse(760, 90, 50, 5, 0.1, 0, 7);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(906, 240, 92, 20, 0.05, 0, 7);
    ctx.fill();
    buBrylaRys(1);
    for (const a of [
      [690, 84, 5],
      [806, 142, 6.4],
      [817, 148, 4.4],
      [832, 236, 6.4],
      [843, 243, 5],
      [946, 246, 6],
    ])
      buKamien(...a);
    buSnop();
    for (const a of [
      [372, 78, 20, 1],
      [120, 240, 27, 2],
      [384, 416, 24, 3, 0, 1],
      [738, 256, 17, 4],
      [504, 512, 36, 5],
      [636, 506, 22, 6],
    ])
      buKaluza(...a); // na trawie
    for (const a of [
      [181, 330, 14, 2, 1],
      [298, 111, 15, 5, 1],
      [388, 459, 18, 4, 1],
      [797, 232, 14, 1, 1],
      [512, 322, 13, 6, 1],
    ])
      buKaluza(...a); // na drodze
    buLiscie();
  },
  () => {
    for (const a of [
      [-30, -10, 13],
      [22, -8, 15],
      [-6, -2, 20],
      [-26, 7, 9],
      [20, 8, 10],
      [42, 4, 7],
    ])
      buKamien(...a);
  }, // głazy na dole
  () => buZwis(),
  () => {
    for (const a of [
      [-9, 0, 9],
      [7, -4, 12],
      [18, 5, 6],
    ])
      buKamien(...a);
  }, // kamienie wchodzące na brzeg drogi
  () => {
    for (const a of [
      [-9, 1, 9],
      [11, 0, 12],
      [2, 6, 7],
      [-20, 7, 5.4],
      [25, 7, 5],
    ])
      buKamien(...a);
  }, // głazy na pierwszym planie, prawy dół
];
function buGory(v) {
  BU_GORY[v]();
}
// strumyk deszczówki: spada ze skał, biegnie przy brzegu i wpada do kałuży – jeden kształt, barwa po barwie
function buStrumyk() {
  const B = () => {
      ctx.moveTo(40, 146);
      ctx.bezierCurveTo(38, 178, 12, 200, 24, 236);
      ctx.bezierCurveTo(31, 262, 44, 270, 38, 296);
      ctx.bezierCurveTo(33, 318, 34, 334, 58, 352);
    },
    P = (k, d) => {
      ell(74, 362 + d, 46 * k, 17 * k);
      ell(104, 368 + d, 32 * k, 12 * k);
      ell(48, 356 + d, 30 * k, 12 * k);
    };
  ctx.save();
  ctx.beginPath();
  ctx.rect(-60, 155, 300, 300);
  ctx.clip();
  for (const [c, w, k, d] of [
    [TS.bed[1], 21, 1.07, 1],
    [BU_NIEB.dd, 16, 1, 0],
    [BU_NIEB.c, 12.5, 0.93, 1.2],
    [BU_NIEB.l, 4.5, 0.62, 2],
  ]) {
    ozLinia(c, w, B);
    ctx.fillStyle = c;
    P(k, d);
  }
  ctx.restore();
  for (const [x, y, w, h] of [
    [39.5, 155, 7.6, 2.8],
    [42, 159, 4.6, 1.9],
    [36, 165, 5, 1.6],
  ]) {
    ctx.fillStyle = "rgba(255,255,255,.8)";
    ell(x, y, w, h);
  } // piana u stóp góry
  for (const [x, y, l] of [
    [25, 202, 9],
    [25, 236, 8],
    [39, 286, 9],
    [37, 322, 8],
  ])
    ozLinia("rgba(255,255,255,.75)", 1.3, () => {
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x - 1.6, y + l / 2, x + 0.6, y + l);
    });
  for (const [x, y, q] of [
    [27, 159, 5.4],
    [51, 161, 4],
    [11, 226, 6],
    [52, 266, 5],
    [22, 300, 5.4],
    [54, 318, 5],
    [22, 340, 7],
    [124, 380, 6.4],
    [116, 354, 5],
    [44, 378, 5.4],
  ]) {
    ctx.fillStyle = TS.sh;
    ell(x + 2, y + 3, q * 1.2, q * 0.6);
    buKamien(x, y, q);
  }
}
Object.assign(SKY_DECO, { buGory, buStrumyk });
Object.assign(DM_SH, { buGory: 0.01, buStrumyk: 0.01 });
