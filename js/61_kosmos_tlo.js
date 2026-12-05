// 61_kosmos_tlo.js — Kosmiczna orbita (BI=5): tło – niebo sektora, obrazek z referencji (img/tlo_kosmos.webp w 30%, jeśli jest),
// gwiazdy w trzech warstwach paralaksy, mgławice, dalekie planety, wielki widok sektora (kmVista), kosmiczny wieloryb,
// olbrzym na dole ekranu z gorącą atmosferą (kmHorizon), drobiazgi na pierwszym planie (kmFore), efekty wydarzeń (kmEvFx)
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Styl: płasko i ostro – poświaty to półprzezroczyste koła, bez filtrów rozmycia.
const KMBG_A = 0.3,
  KMBG_F = 0.06;
const KMBG = new Image();
let KMBG_OK = 0;
5 === BI && ((KMBG.onload = () => (KMBG_OK = 1)), (KMBG.src = "img/tlo_kosmos.webp"));
// kolory dalekich planet (stałe, żeby planety nie zmieniały barwy przy zmianie sektora)
const KM_FARPL = [
  ["#F2C14E", "#C98A2E", "#FFE2A0"],
  ["#8FD9C2", "#4FA08A", "#C8F2E4"],
  ["#F59AB8", "#C8628A", "#FFD0E0"],
  ["#9FB8F0", "#5F78C0", "#D0DEFF"],
  ["#C9A0F0", "#8A5AC8", "#E8D4FF"],
  ["#FF9A5A", "#C8562E", "#FFD0A8"],
];

function kmBack(p) {
  const cam = KM.cam,
    g = ctx.createLinearGradient(0, 0, 0, VH);
  (g.addColorStop(0, p.top), g.addColorStop(1, p.bot), (ctx.fillStyle = g), ctx.fillRect(0, 0, VW, VH));
  // obrazek z referencji – zapętlony w poziomie
  if (KMBG_OK && KMBG.width) {
    const h = VH,
      w = (KMBG.width / KMBG.height) * h,
      x0 = -((cam * KMBG_F) % w);
    ctx.globalAlpha = KMBG_A;
    for (let x = x0; x < VW; x += w) ctx.drawImage(KMBG, x, 0, w + 1, h);
    ctx.globalAlpha = 1;
  }
  kmStars(cam, 0.03, 0, 30, 0.5);
  kmNebula(cam, p);
  kmVista(p);
  kmStars(cam, 0.1, 1, 16, 1);
  kmFarPlanets(cam);
  kmWhale();
  kmStars(cam, 0.22, 2, 7, 1.5);
  kmFarRocks(cam, p);
}
// gwiazdy w kafelkach 360 px – każdy kafelek ma własne ziarno, więc niebo jest stałe
function kmStars(cam, f, L, n, sz) {
  const off = cam * f,
    t0 = Math.floor(off / 360);
  for (let tI = t0; tI <= t0 + Math.ceil(VW / 360) + 1; tI++) {
    const r = rng(9173 * tI + 311 * L + 7);
    for (let i = 0; i < n; i++) {
      const x = tI * 360 + 360 * r() - off,
        y = VH * r(),
        s = sz * (0.6 + 0.8 * r()),
        tw = CALM ? 1 : 0.6 + 0.4 * Math.sin(T * (1 + 2 * r()) + 9 * r());
      if (x < -6 || x > VW + 6) continue;
      ((ctx.globalAlpha = (0.45 + 0.5 * r()) * tw), (ctx.fillStyle = r() < 0.2 ? "#FFE8B0" : r() < 0.3 ? "#B8D8FF" : "#FFFFFF"));
      s > 1.6 && L === 2 && r() < 0.5
        ? (ctx.beginPath(), ctx.moveTo(x, y - 2.6 * s), ctx.lineTo(x + 0.7 * s, y), ctx.lineTo(x, y + 2.6 * s), ctx.lineTo(x - 0.7 * s, y), ctx.closePath(), ctx.fill(), ctx.fillRect(x - 2.2 * s, y - 0.35 * s, 4.4 * s, 0.7 * s))
        : ctx.fillRect(x - s / 2, y - s / 2, s, s);
    }
  }
  ctx.globalAlpha = 1;
}
// mgławice: gromady półprzezroczystych kół w dwóch kolorach sektora
function kmNebula(cam, p) {
  const off = cam * 0.05,
    t0 = Math.floor(off / 520);
  for (let tI = t0; tI <= t0 + Math.ceil(VW / 520) + 1; tI++) {
    const r = rng(5113 * tI + 17);
    for (let b = 0; b < 2; b++) {
      const cx = tI * 520 + 520 * r() - off,
        cy = VH * (0.15 + 0.6 * r()),
        R = 70 + 70 * r(),
        col = p.neb[b];
      for (let i = 0; i < 7; i++) {
        const a = 6.283 * r(),
          d = R * 0.7 * r();
        ((ctx.globalAlpha = 0.06 + 0.06 * r()), (ctx.fillStyle = col), circ(cx + Math.cos(a) * d * 1.5, cy + Math.sin(a) * d * 0.7, R * (0.4 + 0.5 * r())));
      }
    }
  }
  ctx.globalAlpha = 1;
}
// planeta płasko: kolor, cień-półksiężyc, pasy i ewentualny pierścień
function kmPlanetShape(x, y, R, c, ring, seed, ringC) {
  const r = rng(seed);
  ring && ((ctx.strokeStyle = ringC || c[2]), (ctx.lineWidth = Math.max(2, R * 0.14)), ctx.beginPath(), ctx.ellipse(x, y, R * 1.75, R * 0.42, -0.25, Math.PI, 2 * Math.PI), ctx.stroke());
  (ctx.save(), (ctx.fillStyle = c[0]), circ(x, y, R), ctx.clip());
  // pasy
  ctx.fillStyle = c[2];
  ctx.globalAlpha = 0.35;
  for (let i = 0; i < 3; i++) {
    const yy = y - R + 2 * R * r();
    ctx.fillRect(x - R, yy, 2 * R, R * (0.08 + 0.14 * r()));
  }
  ctx.globalAlpha = 1;
  // kratery
  ctx.fillStyle = c[1];
  for (let i = 0; i < 3; i++) {
    const a = 6.283 * r(),
      d = R * 0.6 * r();
    ell(x + Math.cos(a) * d, y + Math.sin(a) * d, R * (0.08 + 0.1 * r()), R * (0.06 + 0.08 * r()));
  }
  // cień
  ((ctx.fillStyle = c[1]), (ctx.globalAlpha = 0.75), circ(x + R * 0.45, y + R * 0.3, R * 1.02), (ctx.globalAlpha = 1));
  // blask
  ((ctx.fillStyle = "rgba(255,255,255,.28)"), ell(x - R * 0.42, y - R * 0.45, R * 0.28, R * 0.16, -0.6));
  ctx.restore();
  ring && ((ctx.strokeStyle = ringC || c[2]), (ctx.lineWidth = Math.max(2, R * 0.14)), ctx.beginPath(), ctx.ellipse(x, y, R * 1.75, R * 0.42, -0.25, 0, Math.PI), ctx.stroke());
}
function kmFarPlanets(cam) {
  const off = cam * 0.15,
    t0 = Math.floor(off / 700);
  for (let tI = t0; tI <= t0 + Math.ceil(VW / 700) + 1; tI++) {
    const r = rng(7741 * tI + 3);
    if (r() < 0.35) continue;
    const R = 18 + 46 * r(),
      x = tI * 700 + 700 * r() - off,
      y = VH * (0.12 + 0.55 * r()),
      c = KM_FARPL[Math.floor(r() * KM_FARPL.length)];
    if (x < -R * 2 || x > VW + R * 2) continue;
    ((ctx.globalAlpha = 0.85), kmPlanetShape(x, y, R, c, r() < 0.45, 77 * tI + 5), (ctx.globalAlpha = 1));
  }
}
// dalekie skały: ciemne sylwetki w kolorze mgławicy (wolniej niż przeszkody)
function kmFarRocks(cam, p) {
  const off = cam * 0.35,
    t0 = Math.floor(off / 300);
  for (let tI = t0; tI <= t0 + Math.ceil(VW / 300) + 1; tI++) {
    const r = rng(3301 * tI + 91);
    if (r() < 0.4) continue;
    const x = tI * 300 + 300 * r() - off,
      y = VH * (0.1 + 0.8 * r()),
      s = 6 + 12 * r();
    ((ctx.globalAlpha = 0.35), (ctx.fillStyle = p.neb[0]), kmRockPath(x, y, s, 1e3 * tI + 7), ctx.fill(), (ctx.globalAlpha = 1));
  }
}
// kamień: wielokąt o nieregularnym brzegu
function kmRockPath(x, y, s, seed) {
  const r = rng(seed),
    n = 8;
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283,
      d = s * (0.78 + 0.3 * r());
    i ? ctx.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d) : ctx.moveTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
  }
  ctx.closePath();
}

// ---------- wielkie widoki sektorów (stoją prawie w miejscu, przenikają się przy zmianie sektora) ----------
function kmVista(p) {
  const k = p.k;
  k < 1 && kmVistaOne(p.i, 1 - k);
  k > 0 && kmVistaOne((p.i + 1) % KM_SECT.length, k);
}
function kmVistaOne(i, a) {
  const sx = -((KM.cam * 0.02) % (VW + 600)),
    x = VW * 0.72 + sx * 0.2,
    y = VH * 0.24;
  ctx.save();
  ctx.globalAlpha = a;
  if (0 === i) {
    // wielki księżyc z kraterami
    ((ctx.fillStyle = "rgba(220,230,255,.08)"), circ(x, y, 112), circ(x, y, 98));
    kmPlanetShape(x, y, 84, ["#D8DCF0", "#A6ACCB", "#EEF0FA"], 0, 41);
    ctx.fillStyle = "#B8BED8";
    for (const [dx, dy, r] of [[-30, -20, 14], [18, 26, 10], [-8, 40, 7], [30, -34, 8], [-46, 18, 6]]) (circ(x + dx, y + dy, r), (ctx.fillStyle = "#C6CBE2"), circ(x + dx - 2, y + dy - 2, r * 0.7), (ctx.fillStyle = "#B8BED8"));
  } else if (1 === i) {
    // ogromna asteroida z kraterami i drobnymi skałkami obok
    ((ctx.fillStyle = "#6E5048"), kmRockPath(x, y + 20, 92, 501), ctx.fill(), (ctx.fillStyle = "#A07966"), kmRockPath(x - 10, y + 8, 80, 501), ctx.fill());
    ctx.fillStyle = "#8A6658";
    for (const [dx, dy, r] of [[-20, -10, 16], [26, 30, 12], [-36, 34, 9]]) circ(x + dx, y + dy, r);
    ctx.fillStyle = "#6E5048";
    for (const [dx, dy, s] of [[-130, 60, 14], [-160, 10, 9], [110, 110, 11]]) (kmRockPath(x + dx, y + dy, s, dx * 7), ctx.fill());
  } else if (2 === i) {
    // filary mgławicy
    const c = ["#C04FB0", "#7A3AA8", "#4FD0E0"];
    for (let j = 0; j < 3; j++) {
      ((ctx.fillStyle = c[j]), (ctx.globalAlpha = a * (0.22 - 0.04 * j)), ctx.beginPath());
      const bx = x - 120 + 90 * j;
      (ctx.moveTo(bx - 40, VH), ctx.quadraticCurveTo(bx - 50, y + 60, bx - 10, y - 40 + 30 * j), ctx.quadraticCurveTo(bx + 20, y - 70 + 30 * j, bx + 30, y + 10), ctx.quadraticCurveTo(bx + 50, y + 120, bx + 50, VH), ctx.fill());
    }
    ((ctx.globalAlpha = a * 0.9), (ctx.fillStyle = "#FFFFFF"));
    for (let j = 0; j < 5; j++) circ(x - 120 + 60 * j, y - 20 + 25 * Math.sin(j * 2.1), 1.6);
  } else if (3 === i) {
    // olbrzym z szerokimi pierścieniami
    kmPlanetShape(x - 20, y + 10, 92, ["#F3D29A", "#C9925A", "#FFF0D0"], 0, 77);
    ctx.lineCap = "round";
    for (const [w, c, al] of [[10, "#EAF8FF", 0.7], [6, "#AEDCF2", 0.8], [4, "#FFFFFF", 0.6]]) {
      ((ctx.strokeStyle = c), (ctx.globalAlpha = a * al), (ctx.lineWidth = w), ctx.beginPath(), ctx.ellipse(x - 20, y + 10, 170 - w * 3, 34 - w * 0.6, -0.18, -0.1, Math.PI + 0.1), ctx.stroke());
    }
  } else if (4 === i) {
    // stacja-koło: obracające się szprychy i moduły
    const rot = CALM ? 0 : 0.06 * T;
    ((ctx.strokeStyle = "#5E6A80"), (ctx.lineWidth = 12), ctx.beginPath(), ctx.arc(x, y, 80, 0, 6.2832), ctx.stroke());
    ((ctx.strokeStyle = "#9EA9BC"), (ctx.lineWidth = 6), ctx.beginPath(), ctx.arc(x, y, 80, 0, 6.2832), ctx.stroke());
    ((ctx.strokeStyle = "#5E6A80"), (ctx.lineWidth = 4));
    for (let j = 0; j < 6; j++) {
      const an = rot + (j / 6) * 6.283;
      (ctx.beginPath(), ctx.moveTo(x, y), ctx.lineTo(x + Math.cos(an) * 80, y + Math.sin(an) * 80), ctx.stroke());
      ((ctx.fillStyle = "#DCE2EC"), ctx.save(), ctx.translate(x + Math.cos(an) * 80, y + Math.sin(an) * 80), ctx.rotate(an), rr(-9, -12, 18, 24, 4), ctx.fill(), (ctx.fillStyle = j % 2 ? "#5AF0FF" : "#FFD45E"), ctx.fillRect(-3, -6, 6, 4), ctx.restore());
    }
    ((ctx.fillStyle = "#9EA9BC"), circ(x, y, 18), (ctx.fillStyle = "#DCE2EC"), circ(x, y, 12), (ctx.fillStyle = "#5AF0FF"), circ(x, y, 4));
    // panele słoneczne
    ((ctx.fillStyle = "#2E4A7A"), ctx.fillRect(x - 150, y - 8, 46, 16), ctx.fillRect(x + 104, y - 8, 46, 16), (ctx.fillStyle = "#5E6A80"), ctx.fillRect(x - 104, y - 2, 16, 4), ctx.fillRect(x + 88, y - 2, 16, 4));
  } else {
    // czarna dziura: dysk akrecyjny i soczewkowanie
    const rot = CALM ? 0 : 0.3 * T;
    for (const [rx, ry, c, w] of [[120, 26, "#FF8A3A", 10], [100, 20, "#FFD45E", 5], [140, 32, "#C8462E", 4]]) ((ctx.strokeStyle = c), (ctx.lineWidth = w), ctx.beginPath(), ctx.ellipse(x, y, rx, ry, -0.2, Math.PI, 2 * Math.PI), ctx.stroke());
    ((ctx.fillStyle = "rgba(255,160,80,.2)"), circ(x, y, 62), (ctx.fillStyle = "#FFB060"), circ(x, y, 52), (ctx.fillStyle = "#06050F"), circ(x, y, 48));
    ((ctx.strokeStyle = "rgba(255,200,140,.5)"), (ctx.lineWidth = 2), ctx.beginPath(), ctx.arc(x, y, 56, rot, rot + 2.4), ctx.stroke());
    for (const [rx, ry, c, w] of [[120, 26, "#FF8A3A", 10], [100, 20, "#FFD45E", 5], [140, 32, "#C8462E", 4]]) ((ctx.strokeStyle = c), (ctx.lineWidth = w), ctx.beginPath(), ctx.ellipse(x, y, rx, ry, -0.2, 0, Math.PI), ctx.stroke());
  }
  ctx.restore();
}

// kosmiczny wieloryb: płaska sylwetka z jaśniejszym brzuchem i świecącymi plamkami
function kmWhale() {
  const w = KM.whale;
  if (!w) return;
  const x = w.x,
    y = w.f * VH + (CALM ? 0 : 6 * Math.sin(0.8 * T)),
    s = w.s,
    tail = CALM ? 0 : 0.25 * Math.sin(1.6 * T);
  (ctx.save(), ctx.translate(x, y), ctx.scale(s, s), (ctx.globalAlpha = 0.55));
  ctx.fillStyle = "#3E4C9A";
  (ctx.beginPath(), ctx.moveTo(-110, 0), ctx.bezierCurveTo(-100, -46, 40, -50, 90, -14), ctx.quadraticCurveTo(120, -2, 140, -14 + 30 * tail), ctx.lineTo(160, -34 + 30 * tail), ctx.lineTo(150, 0 + 20 * tail), ctx.lineTo(166, 22 + 20 * tail), ctx.lineTo(132, 10), ctx.bezierCurveTo(60, 40, -60, 42, -110, 0), ctx.fill());
  ((ctx.fillStyle = "#7F92E6"), ctx.beginPath(), ctx.moveTo(-104, 8), ctx.bezierCurveTo(-60, 36, 60, 34, 120, 8), ctx.bezierCurveTo(40, 22, -40, 24, -104, 8), ctx.fill());
  ((ctx.fillStyle = "#2E3A7A"), ctx.beginPath(), ctx.moveTo(-10, 14), ctx.lineTo(20, 40), ctx.lineTo(30, 16), ctx.fill());
  ((ctx.globalAlpha = 0.9), (ctx.fillStyle = "#FFFFFF"), circ(-78, -6, 3.4), (ctx.fillStyle = "#1A1A3A"), circ(-77, -6, 1.8));
  ctx.fillStyle = "#BFF4FF";
  for (const [dx, dy] of [[-40, -24], [-10, -30], [20, -28], [50, -20], [-20, -16], [10, -18]]) circ(dx, dy, 2);
  ctx.restore();
}

// olbrzym na dole ekranu: łuk planety i gorąca atmosfera (granica – dotknięcie parzy)
function kmHorizon(p) {
  const R = 1100,
    cy = VH + R - 30,
    cx = VW / 2 + 40 * Math.sin(KM.cam * 0.0004);
  ((ctx.fillStyle = p.atm), (ctx.globalAlpha = 0.18 + (CALM ? 0 : 0.05 * Math.sin(3 * T))), circ(cx, cy, R + 16), (ctx.globalAlpha = 0.35), circ(cx, cy, R + 7), (ctx.globalAlpha = 1));
  ((ctx.fillStyle = p.hz[0]), circ(cx, cy, R));
  // pasy chmur olbrzyma przesuwają się z lotem
  (ctx.save(), ctx.beginPath(), ctx.arc(cx, cy, R, 0, 6.2832), ctx.clip());
  ((ctx.fillStyle = p.hz[1]), (ctx.globalAlpha = 0.55));
  const off = (KM.cam * 0.6) % 180;
  for (let i = -1; i < VW / 180 + 2; i++) {
    const x = i * 180 - off;
    (ell(x + 40, VH - 14, 70, 5), ell(x + 120, VH - 4, 50, 4));
  }
  ((ctx.globalAlpha = 1), ctx.restore());
  ((ctx.strokeStyle = p.atm), (ctx.lineWidth = 2.5), ctx.beginPath(), ctx.arc(cx, cy, R + 1, Math.PI * 1.3, Math.PI * 1.7), ctx.stroke());
  // górna granica: przerywana linia pola
  ((ctx.globalAlpha = 0.25), (ctx.fillStyle = p.atm));
  for (let x = -((KM.cam * 0.8) % 24); x < VW; x += 24) ctx.fillRect(x, 3, 12, 2);
  ctx.globalAlpha = 1;
}

// pierwszy plan: drobne skałki przy górnej i dolnej krawędzi (nigdy na środku drogi)
function kmFore(p) {
  const off = KM.cam * 1.35,
    t0 = Math.floor(off / 240);
  for (let tI = t0; tI <= t0 + Math.ceil(VW / 240) + 1; tI++) {
    const r = rng(8123 * tI + 11);
    if (r() < 0.45) continue;
    const top = r() < 0.5,
      x = tI * 240 + 240 * r() - off,
      y = top ? 6 + 20 * r() : VH - 48 - 10 * r(),
      s = 5 + 7 * r();
    ((ctx.fillStyle = p.neb[0]), (ctx.globalAlpha = 0.85), kmRockPath(x, y, s, tI * 31 + 1), ctx.fill(), (ctx.fillStyle = "rgba(255,255,255,.18)"), kmRockPath(x - 1, y - 1, s * 0.6, tI * 31 + 2), ctx.fill(), (ctx.globalAlpha = 1));
  }
}

// efekty wydarzeń: burza słoneczna (pomarańczowy odcień i smugi), zaćmienie (ciemno, światło hełmu)
function kmEvFx() {
  const e = KM.ev;
  if (!e) return;
  const u = Math.max(0, Math.min(1, e.t / 1, (e.d - e.t) / 1));
  if ("storm" === e.k) {
    ((ctx.fillStyle = `rgba(255,150,60,${0.12 * u})`), ctx.fillRect(0, 0, VW, VH));
    const dir = Math.sign(kmEvForce()) || 1;
    ((ctx.strokeStyle = `rgba(255,220,160,${0.35 * u})`), (ctx.lineWidth = 1.5), ctx.beginPath());
    for (let i = 0; i < 14; i++) {
      const x = (i * 53 + 17 * Math.sin(i)) % VW,
        y = (((T * 520 * dir + i * 97) % VH) + VH) % VH;
      (ctx.moveTo(x, y), ctx.lineTo(x, y - 26 * dir));
    }
    ctx.stroke();
  } else if ("dark" === e.k) {
    const m = KM.m,
      x = m.x - KM.cam,
      y = m.y;
    ctx.save();
    const P2 = 2 * Math.PI;
    ((ctx.fillStyle = `rgba(4,4,16,${0.8 * u})`), ctx.beginPath(), ctx.rect(0, 0, VW, VH), ctx.moveTo(x + 150, y), ctx.arc(x, y, 150, 0, P2), ctx.fill("evenodd"));
    ((ctx.fillStyle = `rgba(4,4,16,${0.45 * u})`), ctx.beginPath(), ctx.moveTo(x + 150, y), ctx.arc(x, y, 150, 0, P2), ctx.moveTo(x + 110, y), ctx.arc(x, y, 110, 0, P2), ctx.fill("evenodd"));
    // światełka luk w bramach świecą przez ciemność, żeby było wiadomo, gdzie lecieć
    ctx.fillStyle = KM_SECT[KM.sec].glow;
    for (const o of KM.obj)
      if ("gate" === o.k && o.x - KM.cam > -70 && o.x - KM.cam < VW + 10) {
        const [a, b] = kmGapY(o),
          gx = o.x - KM.cam;
        (circ(gx + 8, a - 3, 2.8), circ(gx + o.w - 8, a - 3, 2.8), circ(gx + 8, b + 3, 2.8), circ(gx + o.w - 8, b + 3, 2.8));
      }
    ctx.restore();
  }
}
