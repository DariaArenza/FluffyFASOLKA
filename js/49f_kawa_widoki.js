// 49f_kawa_widoki.js — Kraina kawy: dodatki, które ożywiają obraz (wszystko wołane z drawKW w 49e):
// wielkie widoki etapu daleko w tle (kwVista – wzgórza z kawowcami i wielka filiżanka, waflowe wieże z kremem, mostki
// nad karmelową rzeką, kominy i zębatki fabryki, księżyc z pianki), promienie światła z góry (kwRays), drobiazgi lecące
// obok statku dla poczucia prędkości (kwDrift), miękkie cienie pod stworkami i statkiem (kwShadows), smuga pary za
// statkiem (kwTrail), błysk trafionego stworka (kwHitGlow) i delikatna winieta w kolorze nieba (kwVignette).
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Przy „Mniej ruchu” (CALM): mniej drobiazgów, nieruchome promienie, bez migotania.

const KWV = { trail: [], tt: 0, last: 0 };

// ---------- wielkie widoki etapu ----------
// Rysowane w kolorach mgły etapu (mieszane z sp.fog), więc nie konkurują z wyspami i pociskami.
// Leżą przy bokach – środek ekranu zostaje spokojny.
function kwVista() {
  const sp = KW_SIDE[KWBG.si],
    st = KW_STAGES[KWBG.si],
    fog = (c, u) => glMixAny(c, sp.fog, u * 0.55); // mgła słabsza – widoki mają być wyraźne
  // daleka warstwa (wolna paralaksa) – w okresie 1300 px dwa widoki, na zmianę z lewej i prawej
  for (let i = 0; i < 2; i++) {
    const [y, n] = kwLay(i * 650, 0.14, 1300, 260);
    if (y < -260 || y > VH + 260) continue;
    const r = rng(4100 + 31 * i + 113 * n);
    r();
    const side = (i + n) % 2 ? 1 : -1,
      x = side < 0 ? VW * (0.1 + 0.08 * r()) : VW * (0.9 - 0.08 * r());
    ctx.save();
    ctx.globalAlpha = 0.9;
    KW_VISTA[st.img] && KW_VISTA[st.img](x, y, side, r, sp, fog);
    ctx.restore();
  }
}
const KW_VISTA = {
  // wzgórze z rzędami kawowców i wielka filiżanka z parą na szczycie
  plantacja(x, y, side, r, sp, fog) {
    const w = 150 + 40 * r();
    ((ctx.fillStyle = fog(sp.rock, 0.55)), ell(x, y + 60, w, 70));
    ((ctx.fillStyle = fog(sp.grass, 0.5)), ell(x, y + 40, w * 0.95, 56));
    ((ctx.fillStyle = fog(sp.grassL, 0.5)), ell(x - side * 20, y + 30, w * 0.6, 30));
    // rzędy krzewów jak paski na zboczu
    ctx.fillStyle = fog(KWC.leafD, 0.5);
    for (let row = 0; row < 3; row++)
      for (let k = -4; k <= 4; k++) {
        const bx = x + k * 18 + row * 9,
          by = y + 26 + row * 16 + Math.abs(k) * 2;
        circ(bx, by, 6 - row);
      }
    // filiżanka-wieża
    const cx = x - side * 26,
      cy = y - 8;
    ((ctx.fillStyle = fog("#F1DFD2", 0.35)), ctx.beginPath(), ctx.moveTo(cx - 30, cy - 40), ctx.lineTo(cx + 30, cy - 40), ctx.quadraticCurveTo(cx + 28, cy + 4, cx, cy + 4), ctx.quadraticCurveTo(cx - 28, cy + 4, cx - 30, cy - 40), ctx.fill());
    ((ctx.strokeStyle = fog("#F1DFD2", 0.35)), (ctx.lineWidth = 6), ctx.beginPath(), ctx.arc(cx + 32, cy - 26, 10, -1.3, 1.5), ctx.stroke());
    ((ctx.fillStyle = fog("#9C6238", 0.4)), ell(cx, cy - 40, 30, 7));
    ((ctx.fillStyle = fog("#FFF1DE", 0.3)), ctx.beginPath(), ctx.moveTo(cx, cy - 35), ctx.bezierCurveTo(cx - 12, cy - 41, cx - 5, cy - 47, cx, cy - 42), ctx.bezierCurveTo(cx + 5, cy - 47, cx + 12, cy - 41, cx, cy - 35), ctx.fill());
    kwVistaSteam(cx, cy - 50, 1.4, sp);
  },
  // waflowe wieże (rożki odwrócone) z różowym kremem i kaskadą
  wafle(x, y, side, r, sp, fog) {
    for (let k = 0; k < 3; k++) {
      const tx = x + (k - 1) * 46 * -side,
        h = 110 + 50 * r() - k * 18,
        w = 26 + 8 * r(),
        ty = y + 70 - h;
      ((ctx.fillStyle = fog("#E8B265", 0.45)), ctx.beginPath(), ctx.moveTo(tx - w, y + 70), ctx.lineTo(tx - w * 0.7, ty), ctx.lineTo(tx + w * 0.7, ty), ctx.lineTo(tx + w, y + 70), ctx.closePath(), ctx.fill());
      // kratka wafla
      ((ctx.strokeStyle = fog("#C98E46", 0.45)), (ctx.lineWidth = 1.6), ctx.beginPath());
      for (let gy = ty + 10; gy < y + 70; gy += 12) (ctx.moveTo(tx - w, gy), ctx.lineTo(tx + w, gy));
      ctx.stroke();
      // czapa kremu z kroplami
      ((ctx.fillStyle = fog(sp.cream, 0.25)), ell(tx, ty, w * 0.95, 11), circ(tx - 6, ty - 10, 10), circ(tx + 7, ty - 14, 8));
      for (let d = -1; d <= 1; d++) (rr(tx + d * w * 0.5 - 3, ty, 6, 10 + 12 * r(), 3), ctx.fill());
      ((ctx.fillStyle = fog(KWC.cherry, 0.35)), circ(tx + 7, ty - 24, 5));
    }
    // różowa kaskada spływająca z wież
    const g = ctx.createLinearGradient(0, y, 0, y + 120);
    (g.addColorStop(0, fog("#F5A9C6", 0.3)), g.addColorStop(1, glA(fog("#F5A9C6", 0.3), 0)));
    ((ctx.fillStyle = g), rr(x - 8, y + 20, 16, 120, 8), ctx.fill());
  },
  // łukowe mostki nad karmelową rzeką
  rzeka(x, y, side, r, sp, fog) {
    const g = ctx.createLinearGradient(0, y - 120, 0, y + 140);
    (g.addColorStop(0, glA(fog(KWC.caramel, 0.45), 0)), g.addColorStop(0.4, fog(KWC.caramel, 0.45)), g.addColorStop(1, glA(fog(KWC.caramel, 0.45), 0)));
    ((ctx.fillStyle = g), ctx.beginPath(), ctx.moveTo(x - 30, y - 120), ctx.bezierCurveTo(x + 40, y - 40, x - 50, y + 40, x + 20, y + 140), ctx.lineTo(x + 70, y + 140), ctx.bezierCurveTo(x, y + 40, x + 90, y - 40, x + 20, y - 120), ctx.closePath(), ctx.fill());
    // jasne smugi na wodzie
    ((ctx.strokeStyle = fog("#FFE2B0", 0.4)), (ctx.lineWidth = 2), ctx.beginPath());
    for (let k = 0; k < 4; k++) {
      const yy = y - 60 + k * 50;
      (ctx.moveTo(x + 4, yy), ctx.quadraticCurveTo(x + 18, yy + 6, x + 32, yy));
    }
    ctx.stroke();
    // dwa mostki
    for (const [by, bw] of [[y - 30, 90], [y + 70, 76]]) {
      ((ctx.strokeStyle = fog("#B4553F", 0.4)), (ctx.lineWidth = 7), ctx.beginPath(), ctx.arc(x + 22, by + bw * 0.55, bw * 0.62, -2.5, -0.64), ctx.stroke());
      ((ctx.strokeStyle = fog("#D2704F", 0.4)), (ctx.lineWidth = 2), ctx.beginPath());
      for (let k = -3; k <= 3; k++) {
        const px = x + 22 + k * bw * 0.13;
        (ctx.moveTo(px, by + bw * 0.55 - Math.sqrt(Math.max(0, (bw * 0.62) ** 2 - (k * bw * 0.13) ** 2))), ctx.lineTo(px, by + 6));
      }
      ctx.stroke();
    }
  },
  // kominy z parą, rury i wielka zębatka
  fabryka(x, y, side, r, sp, fog) {
    const c = fog("#8C6266", 0.45),
      cD = fog("#6F4A4E", 0.45);
    for (let k = 0; k < 3; k++) {
      const cx = x + (k - 1) * 34 * -side,
        h = 90 + 50 * r();
      ((ctx.fillStyle = k % 2 ? cD : c), rr(cx - 11, y + 60 - h, 22, h + 40, 4), ctx.fill());
      ((ctx.fillStyle = fog("#E3B06A", 0.45)), rr(cx - 14, y + 60 - h, 28, 7, 3), ctx.fill(), rr(cx - 12, y + 80 - h * 0.5, 24, 4, 2), ctx.fill());
      kwVistaSteam(cx, y + 50 - h, 1 + 0.3 * r(), sp);
    }
    // rura łącząca
    ((ctx.strokeStyle = cD), (ctx.lineWidth = 8), ctx.beginPath(), ctx.moveTo(x - 60, y + 40), ctx.quadraticCurveTo(x, y + 10, x + 60, y + 40), ctx.stroke());
    // zębatka (obraca się powoli)
    kwVistaGear(x - side * 60, y + 90, 34, CALM ? 0 : T * 0.25 * side, fog("#9C82C8", 0.45), fog("#7A64A8", 0.45));
  },
  // księżyc z pianki z sercem latte i chmurka
  noc(x, y, side, r, sp, fog) {
    const R = 46 + 10 * r(),
      g = CALM ? 0.8 : 0.75 + 0.2 * Math.sin(T * 0.8);
    ((ctx.fillStyle = `rgba(255,244,220,${0.12 * g})`), circ(x, y, R * 1.9), (ctx.fillStyle = `rgba(255,244,220,${0.16 * g})`), circ(x, y, R * 1.35));
    ((ctx.fillStyle = "#F4E7CF"), circ(x, y, R));
    ((ctx.fillStyle = "#E4D0B0"), circ(x + R * 0.3, y + R * 0.15, R * 0.86));
    ((ctx.fillStyle = "#F4E7CF"), circ(x - R * 0.06, y - R * 0.04, R * 0.8));
    // serce z pianki
    ((ctx.fillStyle = "#C79A72"), ctx.beginPath(), ctx.moveTo(x, y + R * 0.4), ctx.bezierCurveTo(x - R * 0.6, y, x - R * 0.28, y - R * 0.5, x, y - R * 0.18), ctx.bezierCurveTo(x + R * 0.28, y - R * 0.5, x + R * 0.6, y, x, y + R * 0.4), ctx.fill());
    ((ctx.fillStyle = "#F4E7CF"), ctx.beginPath(), ctx.moveTo(x, y + R * 0.22), ctx.bezierCurveTo(x - R * 0.34, y, x - R * 0.16, y - R * 0.28, x, y - R * 0.08), ctx.bezierCurveTo(x + R * 0.16, y - R * 0.28, x + R * 0.34, y, x, y + R * 0.22), ctx.fill());
    // chmurka zasłaniająca brzeg
    kwCloud(x - side * R * 0.6, y + R * 0.8, R * 1.4, fog(sp.cream, 0.55), fog(sp.creamD, 0.5));
  },
};
function kwVistaSteam(x, y, s, sp) {
  const t = CALM ? 0 : T;
  ctx.fillStyle = glA(sp.cream, 0.32);
  for (let k = 0; k < 4; k++) {
    const u = (k + ((t * 0.35) % 1)) / 4;
    circ(x + Math.sin(u * 5 + k) * 8 * s, y - u * 60 * s, (6 + 10 * u) * s);
  }
}
function kwVistaGear(x, y, R, a, c, cD) {
  (ctx.save(), ctx.translate(x, y), ctx.rotate(a), (ctx.fillStyle = c));
  for (let i = 0; i < 10; i++) (ctx.save(), ctx.rotate((i * Math.PI) / 5), rr(-5, -R - 7, 10, 12, 2), ctx.fill(), ctx.restore());
  circ(0, 0, R);
  ((ctx.fillStyle = cD), circ(0, 0, R * 0.55));
  ((ctx.fillStyle = c), circ(0, 0, R * 0.22));
  ctx.restore();
}

// ---------- promienie światła z góry (dzień) / poświata księżyca (noc) ----------
function kwRays() {
  const night = "noc" === KW_STAGES[KWBG.si].img,
    c = night ? "200,190,255" : "255,236,200";
  for (let i = 0; i < 4; i++) {
    const sw = CALM ? 0 : 0.06 * Math.sin(T * 0.3 + i * 1.7),
      x0 = VW * (0.12 + 0.26 * i),
      a = (night ? 0.05 : 0.09) * (CALM ? 1 : 0.7 + 0.3 * Math.sin(T * 0.5 + i * 2.1)),
      g = ctx.createLinearGradient(0, 0, 0, VH * 0.85);
    (g.addColorStop(0, `rgba(${c},${a})`), g.addColorStop(1, `rgba(${c},0)`));
    ((ctx.fillStyle = g), ctx.beginPath(), ctx.moveTo(x0 - 14, -10), ctx.lineTo(x0 + 14, -10));
    (ctx.lineTo(x0 + 70 + VW * (0.18 + sw), VH * 0.85), ctx.lineTo(x0 + VW * (0.06 + sw), VH * 0.85), ctx.closePath(), ctx.fill());
  }
}

// ---------- drobiazgi mijane w locie ----------
// Bez stanu (jak warstwy w 49): każdy ma stałe miejsce w okresie, lecą szybciej od wysp, więc czuć prędkość.
// Bez ziaren i serc – żeby nie myliły się z rzeczami do zebrania. Rodzaj zależy od etapu; przy „Mniej ruchu” jest ich mniej.
const KW_DRIFT = { plantacja: ["leaf", "flower", "leaf"], wafle: ["spr", "spr", "puff"], rzeka: ["bub", "leaf", "bub"], fabryka: ["puff", "gear", "puff"], noc: ["star", "fly", "star"] };
function kwDrift() {
  const kinds = KW_DRIFT[KW_STAGES[KWBG.si].img] || KW_DRIFT.plantacja,
    N = CALM ? 7 : 16,
    t = CALM ? 0 : T;
  for (let i = 0; i < N; i++) {
    const [y, n] = kwLay(i * (900 / N), 1.6, 900, 30),
      r = rng(7300 + 19 * i + 211 * n);
    r();
    if (y < -20 || y > VH + 20) continue;
    const k = kinds[Math.floor(r() * kinds.length)],
      x = VW * r() + 14 * Math.sin(t * (0.8 + r()) + i),
      s = 0.6 + 0.6 * r(),
      rot = r() * 6.283 + t * (r() - 0.5) * 2;
    ctx.globalAlpha = 0.4 + 0.25 * r();
    kwDriftOne(k, x, y, s, rot, r);
    ctx.globalAlpha = 1;
  }
}
function kwDriftOne(k, x, y, s, rot, r) {
  switch (k) {
    case "leaf":
      kwLeaf(x, y, 5 * s, rot, r() < 0.5 ? KWC.leaf : KWC.leafD);
      break;
    case "flower":
      kwFlower(x, y, 4 * s);
      break;
    case "spr": {
      const c = ["#FF9FC0", "#8FD9F0", "#FFD45E", "#FFFFFF", "#C4ACF6"][Math.floor(r() * 5)];
      (ctx.save(), ctx.translate(x, y), ctx.rotate(rot), (ctx.fillStyle = c), rr(-4 * s, -1.4 * s, 8 * s, 2.8 * s, 1.4 * s), ctx.fill(), ctx.restore());
      break;
    }
    case "bub":
      ((ctx.strokeStyle = "rgba(255,236,200,.8)"), (ctx.lineWidth = 1.4), ctx.beginPath(), ctx.arc(x, y, 4 * s, 0, 6.283), ctx.stroke());
      ((ctx.fillStyle = "rgba(255,255,255,.7)"), circ(x - 1.4 * s, y - 1.4 * s, 1.1 * s));
      break;
    case "puff":
      ((ctx.fillStyle = "rgba(255,248,240,.5)"), circ(x, y, 7 * s), circ(x + 6 * s, y + 2 * s, 5 * s), circ(x - 5 * s, y + 2 * s, 4.4 * s));
      break;
    case "gear":
      kwVistaGear(x, y, 5 * s, rot, "#C4ACF6", "#9D7EE2");
      break;
    case "star":
      kwSpark(x, y, 4 * s, `rgba(255,246,220,${CALM ? 0.8 : 0.5 + 0.4 * Math.sin(T * 4 + x)})`);
      break;
    case "fly": {
      const g = CALM ? 0.7 : 0.5 + 0.5 * Math.sin(T * 3 + y * 0.05);
      ((ctx.fillStyle = `rgba(190,255,200,${0.25 * g})`), circ(x, y, 7 * s), (ctx.fillStyle = `rgba(230,255,200,${0.9 * g})`), circ(x, y, 1.8 * s));
      break;
    }
  }
}

// ---------- cienie ----------
// Miękka plama przesunięta w dół i w bok: stworki i statek „wiszą” nad światem.
function kwShadows() {
  ctx.fillStyle = "rgba(60,30,50,.16)";
  for (const e of KW.en) {
    if (e.st === "wait" || e.dead) continue;
    const r = KW_EN[e.k].r;
    (ctx.globalAlpha = e.al == null ? 1 : e.al), ell(e.x + r * 0.5, e.y + r * 1.5, r * 0.95, r * 0.42);
  }
  ctx.globalAlpha = 1;
  if (KW.pl.hp > 0 || KW.mode === "win") ell(KW.pl.x + 12, KW.pl.y + 40, 24, 8);
}

// ---------- smuga pary za statkiem ----------
// Własna lista obłoczków (czas liczony z T, więc działa też przy pauzie i przyspieszeniu klatek).
function kwTrail() {
  const p = KW.pl,
    dt = Math.min(0.05, Math.max(0, T - KWV.last));
  KWV.last = T;
  if (KW.mode === "play" && p.hp > 0 && (KWV.tt -= dt) <= 0) {
    KWV.tt = CALM ? 0.12 : 0.05;
    for (const d of [-25, 0, 25]) KWV.trail.push({ x: p.x + d + (Math.random() - 0.5) * 4, y: p.y + (d ? 22 : 34), t: 0, m: d ? 0.5 : 0.7, s: d ? 0.7 : 1 });
  }
  for (const o of KWV.trail) ((o.t += dt), (o.y += dt * 70), (o.x += Math.sin(o.t * 6 + o.y) * dt * 10));
  KWV.trail = KWV.trail.filter((o) => o.t < o.m);
  for (const o of KWV.trail) {
    const u = o.t / o.m;
    ((ctx.fillStyle = `rgba(255,246,236,${0.42 * (1 - u)})`), circ(o.x, o.y, (3 + 9 * u) * o.s));
  }
}
function kwTrailReset() {
  KWV.trail = [];
}

// ---------- błysk trafionego stworka ----------
function kwHitGlow(e) {
  if (!(e.hit > 0) || e.dead) return;
  const r = KW_EN[e.k].r,
    u = e.hit / 0.12;
  ((ctx.fillStyle = `rgba(255,255,255,${0.45 * u})`), circ(e.x, e.y, r * 1.05));
  ((ctx.fillStyle = `rgba(255,240,200,${0.25 * u})`), circ(e.x, e.y, r * 1.5));
}

// ---------- winieta ----------
// Delikatne przyciemnienie rogów w kolorze nieba etapu: skupia wzrok na środku.
function kwVignette() {
  const st = KW_STAGES[KWBG.si],
    g = ctx.createRadialGradient(VW / 2, VH * 0.55, Math.min(VW, VH) * 0.45, VW / 2, VH * 0.55, Math.max(VW, VH) * 0.75);
  (g.addColorStop(0, glA(st.sky[0], 0)), g.addColorStop(1, glA(st.sky[0], 0.32)));
  ((ctx.fillStyle = g), ctx.fillRect(0, 0, VW, VH));
}

// ---------- rozbryzg kremu przy pokonaniu stworka ----------
// Wołane z kwKill (48): plama kremu w kolorach stworka, która rozlewa się i znika, oraz krople rozlatujące się na boki.
// Ruch kropli liczy wspólna pętla KW.fx w updateKW; rysuje kwFx (49d) przez kwSplatDraw / kwDropDraw.
function kwSplat(x, y, P2, r) {
  const n = CALM ? 4 : 8,
    lobes = [];
  for (let i = 0; i < 12; i++) lobes.push(i % 2 ? 0.62 + 0.12 * Math.random() : 1 + 0.45 * Math.random()); // na zmianę wypustki i wcięcia
  KW.fx.push({ x, y, vx: 0, vy: 0, life: 0.55, max: 0.55, c: P2.c, c2: P2.cD, c3: P2.b, r: r * 1.1, k: "splat", lobes, rot: Math.random() * 6.283 });
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283 + Math.random() * 0.5,
      v = 120 + 120 * Math.random();
    KW.fx.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, life: 0.5 + 0.25 * Math.random(), max: 0.75, c: i % 3 ? P2.c : P2.b, r: 2.4 + 2.4 * Math.random(), k: "drop" });
  }
}
function kwSplatDraw(f, u) {
  const R = f.r * (0.55 + 0.6 * (1 - u) ** 0.5),
    a = Math.min(1, 1.8 * u);
  (ctx.save(), ctx.translate(f.x, f.y), ctx.rotate(f.rot), (ctx.globalAlpha = 0.95 * a));
  // gładka plama: punkty na okręgu o różnych promieniach połączone łukami przez środki odcinków
  const blob = (sc) => {
    const pts = f.lobes.map((l, i) => {
      const an = (i / f.lobes.length) * 6.283;
      return [Math.cos(an) * R * sc * l, Math.sin(an) * R * sc * l];
    });
    ctx.beginPath();
    const L = pts.length,
      mid = (i) => [(pts[i % L][0] + pts[(i + 1) % L][0]) / 2, (pts[i % L][1] + pts[(i + 1) % L][1]) / 2];
    ctx.moveTo(...mid(0));
    for (let i = 1; i <= L; i++) ctx.quadraticCurveTo(pts[i % L][0], pts[i % L][1], ...mid(i));
    (ctx.closePath(), ctx.fill());
  };
  ((ctx.fillStyle = f.c3), blob(1.08), (ctx.fillStyle = f.c2), blob(0.9), (ctx.fillStyle = f.c), blob(0.74));
  ((ctx.fillStyle = "rgba(255,255,255,.7)"), ell(-R * 0.28, -R * 0.26, R * 0.2, R * 0.1, -0.6), circ(R * 0.2, -R * 0.36, R * 0.06));
  ctx.restore();
}
function kwDropDraw(f, u) {
  const sp = Math.hypot(f.vx, f.vy),
    st = Math.min(2.4, 1 + sp / 160);
  (ctx.save(), ctx.translate(f.x, f.y), ctx.rotate(Math.atan2(f.vy, f.vx)), (ctx.globalAlpha = Math.min(1, 1.6 * u)));
  ((ctx.fillStyle = f.c), ell(0, 0, f.r * st, f.r * (0.4 + 0.6 * u)));
  ((ctx.fillStyle = "rgba(255,255,255,.6)"), circ(f.r * 0.3, -f.r * 0.25, f.r * 0.3));
  ctx.restore();
}
