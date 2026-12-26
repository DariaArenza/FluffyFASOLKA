// 28m_niebo_ozdoby2.js — Little Bean Defense, mapa 2 „Ogród dmuchawców”: dmuchawce (paleta DM, funkcje dm…), rodzaje „dm…” w SKY_DECO (28f),
// obrazki zapamiętane raz (dmSprite) i nasionka płynące z wiatrem (dmDrift).
// Jednostka = piksel gry przy s = 1; (0,0) ozdoby = punkt na ziemi. Podgląd zestawu: docs/ref_podniebne/zestaw_ozdob_mapy2.png.
const DM = {
  puff: "#FFF6EA",
  puffL: "#FFFFFF",
  puffM: "#F6E6E6",
  puffD: "#CDB9E6",
  puffDD: "#AF98D6",
  core: "#EDB23F",
  coreL: "#FFD772",
  coreD: "#C98A2C",
  stem: "#6FA088",
  stemL: "#96C2A2",
  stemD: "#4F8070",
  // płatki i okucia: białe z lila cieniem – żółty jest jedynym akcentem (środki kwiatów i zwrotnica), decyzja 23.12.2026
  gold: "#E8DDF6",
  goldL: "#F8F3FE",
  pamD: "#E2CBB4",
  st: "#F5EDDF",
  stL: "#FFFBF2",
  stD: "#DDD0BC",
  stDD: "#C2B2A2",
  pink: "#F3ADCB",
  pinkL: "#FAC8DC",
  pinkD: "#D680AB",
};
const dmIn = (x, y, s, a, f) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a || 0);
  ctx.scale(s, s);
  f();
  ctx.restore();
};
const dmLine = (p, c, w) => {
  ctx.strokeStyle = c;
  ctx.lineWidth = w;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(p[0], p[1]);
  ctx.quadraticCurveTo(p[2], p[3], p[4], p[5]);
  ctx.stroke();
};
const dmPoly = (P, c) => {
  ctx.fillStyle = c;
  ctx.beginPath();
  P.forEach((p) => ctx.lineTo(p[0], p[1]));
  ctx.closePath();
  ctx.fill();
};
// łodyga: krzywa z ciemniejszym bokiem i światłem z lewej
function dmStem(p, w) {
  dmLine(p, DM.stemD, w);
  const q = p.map((v, i) => (i % 2 ? v : v - w * 0.14));
  dmLine(q, DM.stem, w * 0.72);
  dmLine(
    p.map((v, i) => (i % 2 ? v : v - w * 0.26)),
    DM.stemL,
    w * 0.22,
  );
}
// ząbkowany liść mlecza: od nasady (x,y), kąt a, długość l, szerokość w, wygięcie b
function dmLeaf(x, y, a, l, w, b, dark) {
  dmIn(x, y, 1, a, () => {
    const cx = (t) => l * t,
      cy = (t) => b * t * t,
      half = (t) => w * Math.pow(Math.sin(Math.PI * Math.min(1, 0.1 + t * 0.9)), 0.7) * (0.55 + 0.6 * t);
    const side = (s) => {
      const P = [],
        n = 5;
      for (let i = 0; i < n; i++) {
        const t = i / n,
          u = (i + 0.72) / n;
        P.push([cx(t + 0.02), cy(t) + s * half(t) * 0.45], [cx(u - 0.1), cy(u) + s * half(u) * 0.98]);
      }
      P.push([cx(1), cy(1)]);
      return P;
    };
    const A = side(-1),
      B = side(1),
      mid = [0, 0.25, 0.5, 0.75, 1].map((t) => [cx(t), cy(t)]);
    dmPoly([...A, ...mid.slice().reverse()], dark ? DM.stem : DM.stemL);
    dmPoly([...B, ...mid.slice().reverse()], dark ? DM.stemD : DM.stem);
    ctx.strokeStyle = dark ? DM.stemL : "#D3E6D0";
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    mid.forEach((p) => ctx.lineTo(p[0], p[1]));
    ctx.stroke();
  });
}
function dmRosette(x, y, s) {
  dmIn(x, y, s, 0, () => {
    dmLeaf(1, 0, -0.62, 21, 5, -2, 1);
    dmLeaf(-1, 0, Math.PI + 0.62, 21, 5, 2, 1);
    dmLeaf(0, 0, -0.16, 25, 5.2, 3);
    dmLeaf(0, 0, Math.PI + 0.16, 25, 5.2, -3);
    dmLeaf(0, 0, -1.15, 15, 4, -1);
    dmLeaf(0, 0, -2.0, 15, 4, 1);
  });
}
// parasolik nasionka: gwiazdka włosków, spłaszczona przy brzegu kuli (k = 0 z przodu, 1 z boku)
function dmTuft(x, y, a, k, r, c, w) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.strokeStyle = c;
  ctx.lineWidth = w;
  ctx.lineCap = "round";
  ctx.beginPath();
  const sq = 1 - 0.72 * k;
  for (let i = 0; i < 9; i++) {
    const u = (i / 9) * 6.283;
    ctx.moveTo(-r * 0.45 * k, 0);
    ctx.lineTo(Math.cos(u) * r * sq + r * 0.3 * k, Math.sin(u) * r);
  }
  ctx.stroke();
  ctx.restore();
}
// kula dmuchawca; gone(kąt, k) – które nasionka już odleciały, half – tylko górna połowa (kopuła altany)
function dmHead(x, y, r, o) {
  o = o || {};
  const gone = o.gone || (() => false),
    n = o.n || Math.round(46 + r * 1.1),
    S = [];
  for (let i = 0; i < n; i++) {
    const z = 1 - (i + 0.5) / n,
      k = Math.sqrt(1 - z * z),
      a = i * 2.39996;
    if (!(o.half && Math.sin(a) * k > -0.12) && !gone(a, k)) S.push([a, k, z]);
  }
  ctx.save();
  ctx.translate(x, y);
  // puch pod spodem: lila cień z prawej u dołu, kremowe ciało, jasna czapa z lewej u góry
  ctx.save();
  ctx.beginPath();
  if (o.wedge) {
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, r * 1.2, o.wedge[0], o.wedge[1]);
    ctx.closePath();
    ctx.clip();
  }
  if (o.half) {
    ctx.rect(-r * 1.3, -r * 1.3, r * 2.6, r * 1.3);
    ctx.clip();
  }
  ctx.fillStyle = DM.puffD;
  circ(0, 0, r * 0.93);
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.93, 0, 7);
  ctx.clip();
  ctx.fillStyle = DM.puffM;
  circ(-r * 0.12, -r * 0.13, r * 0.9);
  ctx.fillStyle = DM.puff;
  circ(-r * 0.24, -r * 0.25, r * 0.78);
  ctx.restore();
  // nitki od środka
  ctx.strokeStyle = "rgba(176,152,210,.55)";
  ctx.lineWidth = Math.max(0.35, r * 0.014);
  ctx.beginPath();
  for (const [a, k] of S)
    if (k > 0.35) {
      ctx.moveTo(Math.cos(a) * r * 0.16, Math.sin(a) * r * 0.16);
      ctx.lineTo(Math.cos(a) * k * r * 0.88, Math.sin(a) * k * r * 0.88);
    }
  ctx.stroke();
  // złoty środek
  if (!o.half) {
    const c = r * (o.wedge ? 0.2 : 0.17);
    ctx.fillStyle = DM.coreD;
    circ(c * 0.08, c * 0.12, c);
    ctx.fillStyle = DM.core;
    circ(-c * 0.05, -c * 0.05, c * 0.92);
    ctx.fillStyle = DM.coreL;
    circ(-c * 0.28, -c * 0.3, c * 0.5);
    ctx.fillStyle = DM.coreD;
    for (let i = 0; i < 9; i++) circ(Math.cos(i * 2.4) * c * 0.25 * Math.sqrt(i), Math.sin(i * 2.4) * c * 0.25 * Math.sqrt(i), c * 0.075);
  }
  // parasoliki, od brzegu do przodu
  S.sort((p, q) => q[1] - p[1]);
  for (const [a, k] of S) {
    if (k < 0.3 && !o.half) continue;
    const px = Math.cos(a) * k * r * 0.92,
      py = Math.sin(a) * k * r * 0.92,
      l = (px + py) / r;
    dmTuft(px + r * 0.02, py + r * 0.03, a, k, r * 0.2, l > 0.25 ? DM.puffDD : DM.puffD, Math.max(0.4, r * 0.02));
    dmTuft(px, py, a, k, r * 0.2, l > 0.9 ? DM.puff : DM.puffL, Math.max(0.45, r * 0.024));
    ctx.fillStyle = DM.pamD;
    circ(px - Math.cos(a) * r * 0.09 * k, py - Math.sin(a) * r * 0.09 * k, Math.max(0.35, r * 0.016));
  }
  ctx.restore();
}
// nasionko w locie: a – pochylenie
function dmSeed(x, y, s, a) {
  dmIn(x, y, s, a, () => {
    ctx.strokeStyle = DM.puffM;
    ctx.lineWidth = 0.7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 11);
    ctx.stroke();
    ctx.fillStyle = DM.coreD;
    ell(0, 12.8, 1.15, 2.7);
    ctx.fillStyle = DM.core;
    ell(-0.3, 12.5, 0.65, 2.1);
    for (const [c, d] of [
      [DM.puffD, 0.5],
      [DM.puffL, 0],
    ]) {
      ctx.strokeStyle = c;
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      for (let i = -4; i <= 4; i++) {
        const u = i * 0.33;
        ctx.moveTo(d, d);
        ctx.quadraticCurveTo(Math.sin(u) * 4 + d, -Math.cos(u) * 2.5 + d, Math.sin(u) * 8.6 + d, -Math.cos(u) * 6.2 - 0.8 + d);
      }
      ctx.stroke();
      ctx.fillStyle = c;
      for (let i = -4; i <= 4; i++) {
        const u = i * 0.33;
        circ(Math.sin(u) * 8.6 + d, -Math.cos(u) * 6.2 - 0.8 + d, 0.72);
      }
    }
  });
}
function dmPebble(x, y, w, h) {
  ctx.fillStyle = "#9C93CB";
  ell(x + 0.4, y + 0.6, w, h);
  ctx.fillStyle = "#B9B2DE";
  ell(x, y, w * 0.95, h * 0.92);
  ctx.fillStyle = "#D6D0EE";
  ell(x - w * 0.25, y - h * 0.32, w * 0.5, h * 0.38);
}
// rodzaje ozdób do pola sky.deco (t: "dm…")
Object.assign(SKY_DECO, {
  dmOne: () => {
    dmStem([0, 0, 6, -30, -2, -54], 3);
    dmRosette(0, 0, 0.85);
    dmHead(-2, -56, 21);
  }, // pojedynczy
});
// cień na trawie: połowa szerokości podstawy (bez wpisu – bez cienia)
const DM_SH = { dmOne: 17 }; // ozdoby oz… dopisują swoje w 28s i 28w
// Obrazek ozdoby zapamiętany raz (puch ma setki kresek – nie rysujemy ich co klatkę); draw – funkcja rysująca wokół (0,0), box – [x0, y0, x1, y1]
const DM_SPR = new Map();
function dmSprite(key, s, box, draw) {
  const k = Math.round(S * dpr * s * 100) / 100,
    id = (MR_ON ? "mrok" : "") + key + "|" + k;
  let c = DM_SPR.get(id);
  if (!c) {
    if (DM_SPR.size > 140) DM_SPR.clear(); // po zmianach rozmiaru okna
    c = document.createElement("canvas");
    c.width = Math.ceil((box[2] - box[0]) * k);
    c.height = Math.ceil((box[3] - box[1]) * k);
    const main = ctx;
    ctx = c.getContext("2d");
    if (MR_ON) mrCtx(ctx); // mroczny Kłębuś (33b)
    ctx.setTransform(k, 0, 0, k, -box[0] * k, -box[1] * k);
    try {
      draw();
    } finally {
      ctx = main;
    }
    DM_SPR.set(id, c);
  }
  ctx.drawImage(c, box[0], box[1], c.width / k, c.height / k);
}
const dmSeedSpr = (x, y, s, a, al) => {
  ctx.save();
  ctx.globalAlpha = al;
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.scale(s, s);
  dmSprite("seed", s, [-11, -9, 11, 17], () => dmSeed(0, 0, 1, 0));
  ctx.restore();
};
// Dmuchawiec przy zwrotnicy (B): droga górą – stoi prosto i wysoko, dołem – kłania się w dół; nasionka lecą w stronę otwartej drogi
// Pola obrazka ruchomych rodzajów (28u)
const DM_BOX = { dmOne: [-34, -84, 32, 12] };
// Nasionka nad całą mapą, gęściej nad błękitnymi płytami wiatru; płyną w lewo, przy CALM stoją
function dmDrift(t) {
  const span = TD_W + 80;
  for (let i = 0; i < 9; i++) {
    const x = TD_W + 40 - (((CALM ? 0 : t * (9 + (i % 4) * 3)) + i * 137) % span);
    dmSeedSpr(x, 40 + ((i * 97) % 430) + 9 * Math.sin(0.6 * t + i), 0.4 + 0.07 * (i % 3), -0.75 + 0.25 * Math.sin(0.8 * t + i * 2), 0.8);
  }
  for (let i = 0; i < 6; i++) {
    const p = CALM ? i / 6 : (0.16 * t + i / 6) % 1;
    dmSeedSpr(686 - 160 * p, 202 + ((i * 7) % 22) + 4 * Math.sin(2 * t + i * 1.9), 0.38, -1.15, Math.min(1, 6 * p, 5 * (1 - p)));
  }
}
