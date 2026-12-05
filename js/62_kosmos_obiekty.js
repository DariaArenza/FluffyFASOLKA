// 62_kosmos_obiekty.js — Kosmiczna orbita (BI=5): rysunki przeszkód i rzeczy do zbierania – bramy w 4 stylach (kmGate: rock, ice,
// metal, void), laser satelity (kmLaser), planetoidy z polem przyciągania i liną orbity (kmPlanet, kmTether), obracające się śmieci (kmJunk),
// portale (kmPortal), czarna dziura (kmHole), komety (kmComet), gwiezdny pył (kmDust), serowy księżyc / serce / tarcza (kmItem),
// flaga rekordu, myszka z plecakiem-puszką po serze i szklanym hełmem (kmMouse)
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Rysowane w układzie świata (po ctx.translate(-KM.cam, 0)).

// ---------- bramy ----------
function kmGate(o) {
  const [a, b] = kmGapY(o),
    S = KM_SECT[kmSec(o.num - 1)],
    st = o.st;
  kmColumn(o, -24, a, -1, S, st);
  kmColumn(o, b, VH + 24, 1, S, st);
  // światełka na krawędziach luki
  const bl = CALM ? 1 : 0.55 + 0.45 * Math.sin(5 * KM.t + o.num);
  for (const [y, d] of [[a, -1], [b, 1]]) {
    ((ctx.globalAlpha = 0.3 * bl), (ctx.fillStyle = S.glow), circ(o.x + 8, y + 3 * d, 7), circ(o.x + o.w - 8, y + 3 * d, 7));
    ((ctx.globalAlpha = 1), (ctx.fillStyle = S.glow), circ(o.x + 8, y + 3 * d, 2.6), circ(o.x + o.w - 8, y + 3 * d, 2.6));
  }
  // ruchoma brama: dysze silniczków
  if (o.mv) {
    const v = Math.cos(KM.t * o.sp + o.ph),
      fl = 6 + 6 * Math.abs(v);
    ctx.fillStyle = "rgba(255,190,110,.85)";
    for (const [y, d] of [[a - 30, -1], [b + 30, 1]])
      v * d > 0 ? (ctx.beginPath(), ctx.moveTo(o.x - 4, y - 4), ctx.lineTo(o.x - 4 - fl, y), ctx.lineTo(o.x - 4, y + 4), ctx.fill()) : (ctx.beginPath(), ctx.moveTo(o.x + o.w + 4, y - 4), ctx.lineTo(o.x + o.w + 4 + fl, y), ctx.lineTo(o.x + o.w + 4, y + 4), ctx.fill());
  }
  o.rec && kmRecFlag(o.x + o.w + 14);
}
// kolumna od y0 do y1; d = -1 (górna, krawędź luki na dole) lub 1 (dolna, krawędź u góry)
function kmColumn(o, y0, y1, d, S, st) {
  const cx = o.x + o.w / 2,
    c = S.rock;
  if ("metal" === st) {
    // kratownica stacji z głowicą przy luce
    const t = y0,
      h = y1 - y0;
    ((ctx.fillStyle = c[2]), ctx.fillRect(o.x + 8, t, o.w - 16, h));
    ((ctx.strokeStyle = c[1]), (ctx.lineWidth = 3), ctx.beginPath());
    // przęsła liczone od głowicy przy luce
    const ys = [];
    if (d < 0) for (let y = y1 - 30; y > y0 - 30; y -= 30) ys.push(y);
    else for (let y = y0; y < y1; y += 30) ys.push(y);
    for (const y of ys) (ctx.moveTo(o.x + 8, y), ctx.lineTo(o.x + o.w - 8, y + 30), ctx.moveTo(o.x + o.w - 8, y), ctx.lineTo(o.x + 8, y + 30), ctx.moveTo(o.x + 8, y), ctx.lineTo(o.x + o.w - 8, y));
    ctx.stroke();
    ((ctx.fillStyle = c[1]), ctx.fillRect(o.x + 6, t, 5, h), ctx.fillRect(o.x + o.w - 11, t, 5, h), (ctx.fillStyle = c[0]), ctx.fillRect(o.x + 6, t, 2, h));
    // głowica
    const hy = d < 0 ? y1 - 22 : y0;
    ((ctx.fillStyle = c[0]), rr(o.x - 2, hy, o.w + 4, 22, 6), ctx.fill(), (ctx.fillStyle = c[1]), rr(o.x - 2, hy + (d < 0 ? 0 : 12), o.w + 4, 10, 4), ctx.fill());
    ctx.fillStyle = "#FF7A3A";
    for (let k = 0; k < 4; k++) ctx.fillRect(o.x + 4 + 14 * k, hy + (d < 0 ? 14 : 4), 7, 4);
    return;
  }
  const r = rng(o.seed * 3 + (d < 0 ? 1 : 2)),
    edge = d < 0 ? y1 : y0,
    far = d < 0 ? y0 : y1;
  for (let i = 0; i < 40; i++) {
    const s = 22 + 8 * r(),
      jx = 7 * (r() - 0.5),
      y = edge + d * (s * 0.78 + i * 31);
    if (d < 0 ? y < far - 30 : y > far + 30) break;
    const sd = o.seed + 31 * i + (d < 0 ? 0 : 977);
    "ice" === st ? kmShard(cx + jx, y, s, sd, c, S.glow) : "void" === st ? kmObelisk(cx + jx, y, s, sd, c, S.glow) : kmRock(cx + jx, y, s, sd, c);
  }
}
function kmRock(x, y, s, sd, c) {
  ((ctx.fillStyle = c[2]), kmRockPath(x + 2, y + 3, s, sd), ctx.fill());
  ((ctx.fillStyle = c[1]), kmRockPath(x, y, s, sd), ctx.fill());
  ((ctx.fillStyle = c[0]), kmRockPath(x - s * 0.18, y - s * 0.2, s * 0.62, sd + 1), ctx.fill());
  const r = rng(sd + 5);
  ctx.fillStyle = c[2];
  for (let k = 0; k < 2; k++) {
    const a = 6.283 * r(),
      dd = s * 0.45 * r();
    ell(x + Math.cos(a) * dd, y + Math.sin(a) * dd, s * (0.12 + 0.08 * r()), s * (0.09 + 0.05 * r()));
  }
}
function kmShard(x, y, s, sd, c, g) {
  const r = rng(sd),
    n = 3;
  for (let k = 0; k < n; k++) {
    const ox = (k - 1) * s * 0.5 + 4 * (r() - 0.5),
      h = s * (0.9 + 0.5 * r()),
      w = s * 0.32,
      tl = 0.3 * (r() - 0.5);
    (ctx.save(), ctx.translate(x + ox, y), ctx.rotate(tl));
    ((ctx.fillStyle = c[2]), ctx.beginPath(), ctx.moveTo(0, -h), ctx.lineTo(w, -h * 0.3), ctx.lineTo(w * 0.8, h), ctx.lineTo(-w * 0.8, h), ctx.lineTo(-w, -h * 0.3), ctx.closePath(), ctx.fill());
    ((ctx.fillStyle = c[1]), ctx.beginPath(), ctx.moveTo(0, -h), ctx.lineTo(w, -h * 0.3), ctx.lineTo(w * 0.8, h), ctx.lineTo(0, h), ctx.closePath(), ctx.fill());
    ((ctx.fillStyle = c[0]), ctx.beginPath(), ctx.moveTo(0, -h), ctx.lineTo(-w, -h * 0.3), ctx.lineTo(-w * 0.3, h * 0.2), ctx.closePath(), ctx.fill());
    ctx.restore();
  }
  ((ctx.fillStyle = "#FFFFFF"), (ctx.globalAlpha = 0.7), circ(x - s * 0.2, y - s * 0.4, 1.6), (ctx.globalAlpha = 1));
}
function kmObelisk(x, y, s, sd, c, g) {
  const r = rng(sd),
    w = s * 0.75,
    h = s * 0.9,
    tl = 0.25 * (r() - 0.5);
  (ctx.save(), ctx.translate(x, y), ctx.rotate(tl));
  ((ctx.fillStyle = c[2]), ctx.beginPath(), ctx.moveTo(-w, 0), ctx.lineTo(-w * 0.5, -h), ctx.lineTo(w * 0.6, -h * 0.9), ctx.lineTo(w, 0), ctx.lineTo(w * 0.5, h), ctx.lineTo(-w * 0.6, h * 0.9), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = c[1]), ctx.beginPath(), ctx.moveTo(-w * 0.5, -h), ctx.lineTo(w * 0.6, -h * 0.9), ctx.lineTo(w * 0.1, 0), ctx.lineTo(-w, 0), ctx.closePath(), ctx.fill());
  // świecące pęknięcia
  ((ctx.strokeStyle = g), (ctx.lineWidth = 1.6), (ctx.globalAlpha = CALM ? 0.8 : 0.55 + 0.35 * Math.sin(3 * KM.t + sd)), ctx.beginPath(), ctx.moveTo(-w * 0.4, -h * 0.4), ctx.lineTo(0, 0), ctx.lineTo(w * 0.3, h * 0.5), ctx.moveTo(0, 0), ctx.lineTo(w * 0.5, -h * 0.2), ctx.stroke());
  ctx.globalAlpha = 1;
  ctx.restore();
}
function kmRecFlag(x) {
  ((ctx.strokeStyle = "rgba(255,226,122,.55)"), (ctx.lineWidth = 2), ctx.setLineDash([6, 6]), ctx.beginPath(), ctx.moveTo(x, 20), ctx.lineTo(x, VH - 30), ctx.stroke(), ctx.setLineDash([]));
  const y = 0.2 * VH,
    wv = CALM ? 0 : 3 * Math.sin(4 * KM.t);
  ((ctx.fillStyle = "#F2A93B"), ctx.beginPath(), ctx.moveTo(x, y), ctx.lineTo(x + 44, y + 9 + wv), ctx.lineTo(x, y + 20), ctx.fill());
  ((ctx.fillStyle = "#FFFFFF"), (ctx.font = "800 10px Roboto,Helvetica,Arial,sans-serif"), (ctx.textAlign = "left"), (ctx.textBaseline = "middle"), ctx.fillText("🏆", x + 4, y + 10));
}

// ---------- laser satelity ----------
function kmLaser(o) {
  const s = kmLaserSt(o),
    x = o.x,
    S = KM_SECT[kmSec(o.num - 1)],
    top = 30,
    bot = VH - 50;
  // promień
  if (2 === s) {
    const fl = CALM ? 1 : 0.85 + 0.15 * Math.sin(40 * KM.t);
    ((ctx.globalAlpha = 0.22 * fl), (ctx.fillStyle = "#FF5A7A"), ctx.fillRect(x - 11, top, 22, bot - top));
    ((ctx.globalAlpha = 0.7 * fl), ctx.fillRect(x - 5, top, 10, bot - top));
    ((ctx.globalAlpha = 1), (ctx.fillStyle = "#FFF0F4"), ctx.fillRect(x - 1.5, top, 3, bot - top));
  } else if (1 === s) {
    ((ctx.globalAlpha = CALM ? 0.5 : Math.sin(30 * KM.t) > 0 ? 0.7 : 0.25), (ctx.fillStyle = "#FF8AA0"), ctx.fillRect(x - 0.75, top, 1.5, bot - top), (ctx.globalAlpha = 1));
  }
  // satelity: górny i dolny
  for (const [y, d] of [[top, 1], [bot, -1]]) {
    ((ctx.fillStyle = "#2E4A7A"), ctx.fillRect(x - 40, y - 8 * d - 4, 22, 8), ctx.fillRect(x + 18, y - 8 * d - 4, 22, 8));
    ((ctx.strokeStyle = "#5AF0FF"), (ctx.globalAlpha = 0.5), (ctx.lineWidth = 1), ctx.beginPath());
    for (const sx of [-34, -27, 24, 31]) (ctx.moveTo(x + sx, y - 8 * d - 4), ctx.lineTo(x + sx, y - 8 * d + 4));
    (ctx.stroke(), (ctx.globalAlpha = 1));
    ((ctx.fillStyle = S.rock[1]), ctx.fillRect(x - 18, y - 8 * d - 1.5, 36, 3));
    ((ctx.fillStyle = "#DCE2EC"), rr(x - 12, y - 8 * d - 10, 24, 20, 6), ctx.fill(), (ctx.fillStyle = "#9EA9BC"), rr(x - 12, y - 8 * d + (d > 0 ? 2 : -10), 24, 8, 4), ctx.fill());
    ((ctx.fillStyle = 2 === s ? "#FF5A7A" : 1 === s ? "#FFB0C0" : "#5E6A80"), circ(x, y, 5), (ctx.fillStyle = "#FFFFFF"), circ(x - 1.4, y - 1.4, 1.4));
  }
}

// ---------- planetoidy, orbita ----------
function kmPlanet(o) {
  const y = o.f * VH,
    m = KM.m,
    near = Math.hypot(m.x - o.x, m.y - y) < o.r + KM_FIELD,
    orb = KM.orb && KM.orb.p === o;
  // pole przyciągania: przerywany okrąg, jaśniejszy gdy myszka jest w środku
  (ctx.save(), (ctx.strokeStyle = o.c[0]), (ctx.globalAlpha = orb ? 0.15 : near ? 0.55 : 0.22), (ctx.lineWidth = 2), ctx.setLineDash([5, 9]), (ctx.lineDashOffset = CALM ? 0 : -12 * KM.t), ctx.beginPath(), ctx.arc(o.x, y, o.r + KM_FIELD, 0, 6.2832), ctx.stroke(), ctx.restore());
  ((ctx.fillStyle = o.c[0]), (ctx.globalAlpha = 0.12), circ(o.x, y, o.r + 12), (ctx.globalAlpha = 1));
  o.c2 || (o.c2 = glMixC(o.c[0], "#FFFFFF", 0.45));
  kmPlanetShape(o.x, y, o.r, [o.c[0], o.c[1], o.c2], o.ring, o.seed);
  // mały księżyc krąży wokół
  const a = 1.3 * KM.t + o.seed;
  ((ctx.fillStyle = "#E6E8F4"), circ(o.x + Math.cos(a) * (o.r + 16), y + Math.sin(a) * (o.r + 16) * 0.5, 3.4));
}
function kmTether() {
  const o = KM.orb;
  if (!o) return;
  const m = KM.m,
    px = o.p.x,
    py = o.p.f * VH,
    S = KM_SECT[KM.sec];
  ((ctx.strokeStyle = S.glow), (ctx.globalAlpha = 0.35), (ctx.lineWidth = 5), ctx.beginPath(), ctx.moveTo(px, py), ctx.lineTo(m.x, m.y), ctx.stroke());
  ((ctx.globalAlpha = 1), (ctx.lineWidth = 1.8), ctx.beginPath(), ctx.moveTo(px, py), ctx.lineTo(m.x, m.y), ctx.stroke());
  // pozostały czas orbity: łuk wokół planety
  const u = Math.max(0, 1 - o.t / KM_ORB_MAX);
  ((ctx.strokeStyle = "#FFFFFF"), (ctx.globalAlpha = 0.8), (ctx.lineWidth = 3), ctx.beginPath(), ctx.arc(px, py, o.p.r + 8, -1.571, -1.571 + 6.283 * u), ctx.stroke(), (ctx.globalAlpha = 1));
}

// ---------- śmieci kosmiczne: obracający się panel słoneczny ----------
function kmJunk(o) {
  const [x0, y0, x1, y1] = kmJunkEnds(o),
    a = Math.atan2(y1 - y0, x1 - x0),
    cx = o.x,
    cy = o.f * VH,
    L = o.L / 2,
    ice = "ice" === o.st;
  (ctx.save(), ctx.translate(cx, cy), ctx.rotate(a));
  for (const d of [-1, 1]) {
    const x = d < 0 ? -L : 14;
    ((ctx.fillStyle = ice ? "#AEDCF2" : "#2E4A7A"), rr(x, -9, L - 14, 18, 3), ctx.fill());
    ((ctx.strokeStyle = ice ? "#EAF8FF" : "#5AA8E0"), (ctx.lineWidth = 1), ctx.beginPath());
    for (let k = 1; k < 4; k++) (ctx.moveTo(x + (k * (L - 14)) / 4, -9), ctx.lineTo(x + (k * (L - 14)) / 4, 9));
    (ctx.moveTo(x, 0), ctx.lineTo(x + L - 14, 0), ctx.stroke());
    ((ctx.fillStyle = "rgba(255,255,255,.25)"), ctx.fillRect(x + 2, -7, L - 18, 4));
  }
  ((ctx.fillStyle = "#9EA9BC"), circ(0, 0, 14), (ctx.fillStyle = "#DCE2EC"), circ(0, 0, 9), (ctx.fillStyle = CALM || Math.sin(6 * KM.t) > 0 ? "#FF5A7A" : "#7A3040"), circ(0, 0, 3.5));
  ctx.restore();
}

// ---------- portal ----------
function kmPortal(o) {
  for (const [x, f, c, c2] of [[o.x, o.f, "#C9A0F0", "#7A4FC4"], [o.x2, o.f2, "#7FF0E8", "#2FA0B4"]]) {
    const y = f * VH,
      rot = CALM ? 0 : 2 * KM.t,
      al = o.used ? 0.35 : 1;
    ctx.globalAlpha = al;
    ((ctx.fillStyle = c2), (ctx.globalAlpha = 0.25 * al), circ(x, y, 30), (ctx.globalAlpha = al));
    ((ctx.strokeStyle = c), (ctx.lineWidth = 5), ctx.beginPath(), ctx.ellipse(x, y, 16, 26, 0, 0, 6.2832), ctx.stroke());
    ((ctx.strokeStyle = "#FFFFFF"), (ctx.lineWidth = 2));
    for (let k = 0; k < 3; k++) (ctx.beginPath(), ctx.ellipse(x, y, 10 - 3 * k, 18 - 5 * k, 0, rot + 2 * k, rot + 2 * k + 2), ctx.stroke());
    ((ctx.fillStyle = c2), ell(x, y, 6, 10));
    ctx.globalAlpha = 1;
  }
  // przerywana kreska: dokąd prowadzi
  o.used || ((ctx.strokeStyle = "rgba(201,160,240,.35)"), (ctx.lineWidth = 2), ctx.setLineDash([3, 8]), ctx.beginPath(), ctx.moveTo(o.x + 18, o.f * VH), ctx.quadraticCurveTo((o.x + o.x2) / 2, Math.min(o.f, o.f2) * VH - 80, o.x2 - 18, o.f2 * VH), ctx.stroke(), ctx.setLineDash([]));
}

// ---------- czarna dziura ----------
function kmHole(o) {
  const x = o.x,
    y = o.f * VH,
    rot = CALM ? 0 : 1.4 * KM.t;
  ((ctx.strokeStyle = "rgba(255,138,58,.18)"), (ctx.lineWidth = 2), ctx.setLineDash([4, 10]), ctx.beginPath(), ctx.arc(x, y, 78, 0, 6.2832), ctx.stroke(), ctx.setLineDash([]));
  ((ctx.fillStyle = "rgba(255,150,80,.08)"), circ(x, y, 150), (ctx.fillStyle = "rgba(255,150,80,.1)"), circ(x, y, 60));
  const disk = (s, e) => {
    for (const [rx, ry, c, w] of [[50, 13, "#C8462E", 4], [42, 11, "#FF8A3A", 7], [34, 9, "#FFD45E", 3]]) ((ctx.strokeStyle = c), (ctx.lineWidth = w), ctx.beginPath(), ctx.ellipse(x, y, rx, ry, -0.15, s, e), ctx.stroke());
  };
  disk(Math.PI, 2 * Math.PI);
  ((ctx.fillStyle = "#FFB060"), circ(x, y, o.r + 4), (ctx.fillStyle = "#05040C"), circ(x, y, o.r));
  ((ctx.strokeStyle = "rgba(255,220,170,.7)"), (ctx.lineWidth = 1.5), ctx.beginPath(), ctx.arc(x, y, o.r + 8, rot, rot + 1.8), ctx.stroke(), ctx.beginPath(), ctx.arc(x, y, o.r + 8, rot + 3.1, rot + 4.2), ctx.stroke());
  disk(0, Math.PI);
  // wsysany pył
  if (!CALM)
    for (let k = 0; k < 6; k++) {
      const u = (KM.t * 0.5 + k / 6) % 1,
        a = k * 1.7 + 4 * u,
        d = 90 * (1 - u) + o.r;
      ((ctx.fillStyle = "#FFD45E"), (ctx.globalAlpha = u), circ(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.6, 1.6), (ctx.globalAlpha = 1));
    }
}

// ---------- komety ----------
function kmComet(c) {
  for (let k = 6; k > 0; k--) ((ctx.fillStyle = k % 2 ? "#BFF4FF" : "#FFFFFF"), (ctx.globalAlpha = 0.1 + 0.05 * (6 - k)), circ(c.x + k * c.r * 0.9, c.y - c.vy * 0.01 * k, c.r * (1 - k * 0.1)));
  ((ctx.globalAlpha = 0.35), (ctx.fillStyle = "#BFF4FF"), ctx.beginPath(), ctx.moveTo(c.x, c.y - c.r), ctx.lineTo(c.x + c.r * 9, c.y), ctx.lineTo(c.x, c.y + c.r), ctx.fill(), (ctx.globalAlpha = 1));
  ((ctx.fillStyle = "#8AB0D0"), kmRockPath(c.x, c.y, c.r, 33), ctx.fill(), (ctx.fillStyle = "#EAF8FF"), kmRockPath(c.x - 2, c.y - 2, c.r * 0.7, 34), ctx.fill());
}

// ---------- gwiezdny pył i przedmioty ----------
function kmDust(d) {
  const x = d.x,
    y = d.f * VH + (CALM ? 0 : 2 * Math.sin(3 * KM.t + d.ph)),
    s = 5.5 * (CALM ? 1 : 0.85 + 0.15 * Math.sin(6 * KM.t + d.ph));
  ((ctx.fillStyle = "rgba(255,226,122,.25)"), circ(x, y, 8));
  ((ctx.fillStyle = "#FFE27A"), ctx.beginPath(), ctx.moveTo(x, y - s), ctx.quadraticCurveTo(x, y, x + s, y), ctx.quadraticCurveTo(x, y, x, y + s), ctx.quadraticCurveTo(x, y, x - s, y), ctx.quadraticCurveTo(x, y, x, y - s), ctx.fill());
  ((ctx.fillStyle = "#FFFFFF"), circ(x, y, 1.4));
}
function kmItem(it) {
  const x = it.x,
    y = it.f * VH + (CALM ? 0 : 3 * Math.sin(2.5 * KM.t + x));
  if ("moon" === it.k) {
    // serowy księżyc: żółta kula z dziurkami
    ((ctx.fillStyle = "rgba(255,226,122,.25)"), circ(x, y, 20), (ctx.fillStyle = "#F7C844"), circ(x, y, 13), (ctx.fillStyle = "#FCE08A"), circ(x - 2, y - 2, 11));
    ctx.fillStyle = "#E3A52C";
    for (const [dx, dy, r] of [[-4, -3, 2.6], [4, 2, 2], [-1, 6, 1.6], [6, -5, 1.4]]) circ(x + dx, y + dy, r);
    ((ctx.fillStyle = "#FFFFFF"), circ(x - 6, y - 6, 1.6));
  } else if ("heart" === it.k) {
    ((ctx.fillStyle = "rgba(240,98,146,.25)"), circ(x, y, 18), ctx.save(), ctx.translate(x, y), ctx.scale(1.4, 1.4), glHeart(0, 0, 1), ctx.restore());
  } else {
    ((ctx.fillStyle = "rgba(159,227,247,.25)"), circ(x, y, 18), (ctx.strokeStyle = "#9FE3F7"), (ctx.lineWidth = 2.5), ctx.beginPath(), ctx.arc(x, y, 12, 0, 6.2832), ctx.stroke());
    ((ctx.fillStyle = "#9FE3F7"), ctx.beginPath(), ctx.moveTo(x, y - 7), ctx.lineTo(x + 6, y - 4), ctx.lineTo(x + 5, y + 3), ctx.lineTo(x, y + 7), ctx.lineTo(x - 5, y + 3), ctx.lineTo(x - 6, y - 4), ctx.closePath(), ctx.fill());
    ((ctx.fillStyle = "#FFFFFF"), circ(x - 4, y - 7, 1.8));
  }
}

// ---------- myszka ----------
// rysuje prawdziwą myszkę (drawMouse – czapka i skórka zostają) na podmienionym P, z plecakiem i hełmem
function kmMouse() {
  const m = KM.m,
    face = m.vx < -30 ? -1 : 1,
    fly = KM.started && !KM.over,
    burn = m.thr > 0 || KM.sling > 0;
  if (m.inv > 0 && !CALM && Math.sin(40 * KM.t) > 0) ctx.globalAlpha = 0.45;
  (ctx.save(), ctx.translate(m.x, m.y), ctx.rotate(face * m.a));
  // plecak-puszka po serze z dyszą
  ctx.save();
  ctx.scale(face, 1);
  if (burn || !fly) {
    const fl = burn ? 10 + (CALM ? 0 : 6 * Math.random()) : 4 + (CALM ? 0 : 2 * Math.sin(20 * KM.t));
    ((ctx.fillStyle = "rgba(255,160,80,.85)"), ctx.beginPath(), ctx.moveTo(-19, 8), ctx.lineTo(-15 - fl * 0.4, 9 + fl * 1.3), ctx.lineTo(-11, 8), ctx.fill());
    ((ctx.fillStyle = "#FFF3C8"), ctx.beginPath(), ctx.moveTo(-17.5, 8), ctx.lineTo(-15 - fl * 0.2, 9 + fl * 0.7), ctx.lineTo(-12.5, 8), ctx.fill());
  }
  ((ctx.fillStyle = "#5E6A80"), rr(-19, 4, 8, 5, 2), ctx.fill());
  ((ctx.fillStyle = "#E3A52C"), rr(-22, -11, 13, 17, 5), ctx.fill(), (ctx.fillStyle = "#F7C844"), rr(-22, -11, 9, 17, 5), ctx.fill());
  ((ctx.fillStyle = "#E3A52C"), circ(-18, -5, 1.8), circ(-15, 1, 1.3), (ctx.fillStyle = "#FCE08A"), rr(-21, -11, 11, 3, 1.5), ctx.fill());
  ((ctx.fillStyle = "#9EA9BC"), ctx.fillRect(-11, -7, 4, 2.4), ctx.fillRect(-11, 1, 4, 2.4));
  ctx.restore();
  // myszka
  const saved = Object.assign({}, P),
    sw = won,
    sm = menuOpen;
  Object.assign(P, { x: -12, y: -13, face: face, onG: !fly, vx: fly ? 0 : 0, vy: fly ? Math.max(-300, Math.min(300, m.vy)) : 0, climb: null, dead: 0, inv: 0, glide: !1, shield: !1, sq: 0, idle: 0 });
  P.joy = saved.joy || 0;
  ((won = !1), (menuOpen = !1));
  try {
    drawMouse();
  } catch (e) {}
  for (const k in P) k in saved || delete P[k];
  (Object.assign(P, saved), (won = sw), (menuOpen = sm));
  // szklany hełm wokół główki
  const hx = 8 * face,
    hy = -5;
  ((ctx.fillStyle = "rgba(200,240,255,.16)"), circ(hx, hy, 14.5));
  ((ctx.strokeStyle = "rgba(230,248,255,.85)"), (ctx.lineWidth = 1.6), ctx.beginPath(), ctx.arc(hx, hy, 14.5, 0, 6.2832), ctx.stroke());
  ((ctx.strokeStyle = "rgba(255,255,255,.9)"), (ctx.lineWidth = 2), ctx.beginPath(), ctx.arc(hx, hy, 11, -2.6, -1.7), ctx.stroke());
  ((ctx.strokeStyle = "#DCE2EC"), (ctx.lineWidth = 3), ctx.beginPath(), ctx.arc(hx, hy, 14.5, 0.7, 2.45), ctx.stroke());
  ctx.restore();
  // tarcza
  m.shield && ((ctx.strokeStyle = "rgba(159,227,247,.8)"), (ctx.lineWidth = 2), ctx.beginPath(), ctx.arc(m.x, m.y, 24 + (CALM ? 0 : Math.sin(4 * KM.t)), 0, 6.2832), ctx.stroke(), (ctx.fillStyle = "rgba(159,227,247,.12)"), circ(m.x, m.y, 24));
  ctx.globalAlpha = 1;
}

// wszystko w świecie, po kolei od tyłu
function kmDrawWorld() {
  const x0 = KM.cam - 120,
    x1 = KM.cam + VW + 120,
    vis = (a, b) => b > x0 && a < x1;
  for (const o of KM.obj) "hole" === o.k && vis(o.x - 160, o.x + 160) && kmHole(o);
  for (const o of KM.obj) "planet" === o.k && vis(o.x - 140, o.x + 140) && kmPlanet(o);
  for (const o of KM.obj) "portal" === o.k && vis(o.x - 40, o.x2 + 40) && kmPortal(o);
  for (const d of KM.dust) !d.got && vis(d.x - 10, d.x + 10) && kmDust(d);
  for (const it of KM.items) !it.got && vis(it.x - 20, it.x + 20) && kmItem(it);
  for (const o of KM.obj)
    "gate" === o.k ? vis(o.x - 20, o.x + o.w + 60) && kmGate(o) : "laser" === o.k ? vis(o.x - 50, o.x + 50) && kmLaser(o) : "junk" === o.k && vis(o.x - o.L, o.x + o.L) && kmJunk(o);
  kmTether();
  KM.over || kmMouse();
  for (const c of KM.comets) kmComet(c);
  for (const t of parts) ((ctx.globalAlpha = Math.max(0, t.life / t.max)), (ctx.fillStyle = t.c), circ(t.x, t.y, t.r));
  ctx.globalAlpha = 1;
}
