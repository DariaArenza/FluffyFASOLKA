// 34_grzyby_wyspy.js — Grzybna nieskończoność (BI=3): latające wyspy z trawą, skałą, grzybkami i hubami, proporczyki pięter, start (łuk z kryształem, latarnia), huśtawka, chmura, znikająca platforma, pożerający grzyb
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Styl: płasko, ostro, bez rozmyć – poświaty to półprzezroczyste koła, nie filtry.
// ---------- wyspy ----------
// Platformy to latające wyspy jak w pozostałych biomach: jasna trawa na wierzchu (= miejsce do stania),
// pod nią skała w jaśniejszym fiolecie niż tło (żeby wyspa nie ginęła), zwisające pnącza, stalaktyty lub korzenie (glIsleUnder).
// Grzybowy charakter dają grzybki na brzegach trawy i świecące huby przyklejone do boków skały –
// wierzch zostaje czysty, a kolorowe duże grzyby to tylko trampoliny.
const GL_HUB = ["#FFB3DE", "#A8EEFF", "#FFE08A"]; // huby na ścianach (wyspy biorą GLC.hub ze strefy)
// glIsle (kształty wysp i palety stref) jest w 39_grzyby_strefy.js
// pełna skalna wyspa (ziemia startowa, polana): skała + trawa + ozdoby
function glIsleRock(p, al) {
  al < 1 && (ctx.globalAlpha = al);
  const dep = glIsleBody(p);
  glIsleGrass(p);
  "ground" === p.k || p.glade || glIsleTop(p);
  al < 1 && (ctx.globalAlpha = 1);
  p.n > 0 && p.n % 10 == 0 && glPennant(p.x + p.w / 2, p.y + dep * 0.9, p.n);
}
// skalna bryła pod trawą (kształt 0); zwraca głębokość
function glIsleBody(p) {
  const x = p.x,
    y = p.y,
    w = p.w,
    r = rng(p.sd + 3),
    gr = "ground" === p.k,
    dep = 18 + Math.min(28, 0.22 * w);
  // skała pod trawą: jasna ściana z przodu, cień po prawej
  const m1 = 0.66 + 0.08 * r(),
    m2 = 0.28 + 0.08 * r();
  ((ctx.fillStyle = GLC.rock), ctx.beginPath(), ctx.moveTo(x + 2, y + 3), ctx.lineTo(x + w - 2, y + 3));
  (ctx.quadraticCurveTo(x + w - 1, y + dep * 0.55, x + w * m1, y + dep * 0.85),
    ctx.quadraticCurveTo(x + w * 0.5, y + dep * 1.2, x + w * m2, y + dep * 0.9),
    ctx.quadraticCurveTo(x + 1, y + dep * 0.55, x + 2, y + 3),
    ctx.fill());
  ((ctx.fillStyle = GLC.rockD), ctx.beginPath(), ctx.moveTo(x + w * 0.56, y + 7), ctx.lineTo(x + w - 3, y + 5));
  (ctx.quadraticCurveTo(x + w - 1, y + dep * 0.55, x + w * m1, y + dep * 0.85), ctx.quadraticCurveTo(x + w * 0.5, y + dep * 1.2, x + w * 0.52, y + dep * 1.02), ctx.quadraticCurveTo(x + w * 0.6, y + dep * 0.5, x + w * 0.56, y + 7), ctx.fill());
  // jasne płaszczyzny skały (flat-lay, bez konturów)
  ctx.fillStyle = GLC.rockL;
  (ctx.beginPath(), ctx.moveTo(x + 8, y + 7), ctx.lineTo(x + w * 0.42, y + 7), ctx.lineTo(x + w * 0.34, y + dep * 0.55), ctx.lineTo(x + w * 0.16, y + dep * 0.5), ctx.closePath(), ctx.fill());
  gr || glIsleUnder(p, dep);
  // pnącza zwisające od spodu
  const nv = 1 + Math.floor(w / 70);
  for (let k = 0; k < nv; k++) {
    const vx = x + w * (0.18 + 0.64 * r()),
      len = 10 + 20 * r(),
      sw = 2 * Math.sin(1.4 * T + vx * 0.1);
    ((ctx.strokeStyle = GLC.vine), (ctx.lineWidth = 1.6), ctx.beginPath(), ctx.moveTo(vx, y + 6), ctx.quadraticCurveTo(vx + sw, y + 6 + len / 2, vx + 1.5 * sw, y + 6 + len), ctx.stroke());
    ctx.fillStyle = GLC.leaf;
    for (let j = 10; j < len; j += 7) ell(vx + sw * (j / len) * 1.5 + (j % 14 ? 3 : -3), y + 6 + j, 3, 1.7, j % 14 ? 0.6 : -0.6);
  }
  // świecące huby na bokach skały
  if (!gr) {
    const nh = w > 110 ? 2 : 1;
    for (let k = 0; k < nh; k++) {
      const left = k ? r() < 0.5 : r() < 0.5,
        hx = left ? x + w * (0.1 + 0.1 * r()) : x + w * (0.8 - 0.1 * r()),
        hy = y + dep * (0.35 + 0.2 * r());
      glHub(hx, hy, left ? -1 : 1, GLC.hub[Math.floor(r() * 3)]);
    }
  }
  return dep;
}
// trawa z falbanką = miejsce do stania
function glIsleGrass(p) {
  const x = p.x,
    y = p.y,
    w = p.w;
  ctx.fillStyle = GLC.grassD;
  for (let k = x + 5; k < x + w - 3; k += 9) circ(k, y + 7.5, 4.2);
  ((ctx.fillStyle = GLC.grass), rr(x, y - 3, w, 10, 5), ctx.fill());
  for (let k = x + 5; k < x + w - 3; k += 9) circ(k, y + 6, 4);
  ((ctx.fillStyle = GLC.grassL), rr(x + 4, y - 3, w - 8, 3.4, 1.7), ctx.fill());
}
// huba: półokrągły grzyb przyrośnięty do skały (jasny kolor = świeci, bez poświaty)
function glHub(x, y, d, c) {
  for (let k = 0; k < 2; k++) {
    const yy = y + 6 * k,
      rw = 8 - 2.5 * k;
    ((ctx.fillStyle = c), ctx.beginPath(), ctx.ellipse(x + rw * 0.3 * d, yy, rw, 3.2, 0, Math.PI, 0), ctx.fill());
    ((ctx.fillStyle = "rgba(255,255,255,.55)"), ell(x + rw * 0.2 * d, yy - 1.6, rw * 0.5, 0.9, 0));
    ((ctx.fillStyle = "rgba(60,30,90,.25)"), ell(x + rw * 0.3 * d, yy + 0.4, rw * 0.9, 0.9, 0));
  }
}
function glTiny(x, y, c, sc) {
  (ctx.save(), ctx.translate(x, y), ctx.scale(sc, sc));
  ((ctx.fillStyle = GLC.stem), rr(-1.5, -7, 3, 7, 1.5), ctx.fill());
  ((ctx.fillStyle = c), ctx.beginPath(), ctx.ellipse(0, -7, 5.5, 4.5, 0, Math.PI, 0), ctx.fill());
  ((ctx.fillStyle = "rgba(255,255,255,.85)"), circ(-2, -9, 0.9), circ(1.6, -8.4, 0.8), ctx.restore());
}
function glFlower(x, y) {
  ctx.fillStyle = "#FFFFFF";
  for (let k = 0; k < 5; k++) circ(x + 2.6 * Math.cos(1.2566 * k), y - 3 + 2.6 * Math.sin(1.2566 * k), 1.9);
  ((ctx.fillStyle = "#FFD45E"), circ(x, y - 3, 1.4));
}
function glPennant(x, y, n) {
  const big = n % 50 == 0,
    w = big ? 34 : 26,
    h = big ? 30 : 24;
  ((ctx.strokeStyle = GLC.rope), (ctx.lineWidth = 1.2), ctx.beginPath(), ctx.moveTo(x - w / 2 + 3, y - 4), ctx.lineTo(x - w / 2 + 3, y + 2), ctx.moveTo(x + w / 2 - 3, y - 4), ctx.lineTo(x + w / 2 - 3, y + 2), ctx.stroke());
  ((ctx.fillStyle = big ? "#F2B33D" : "#8C5BD0"), ctx.beginPath(), ctx.moveTo(x - w / 2, y + 2), ctx.lineTo(x + w / 2, y + 2));
  (ctx.lineTo(x + w / 2, y + h), ctx.lineTo(x, y + h - 6), ctx.lineTo(x - w / 2, y + h), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = big ? "#FFD772" : "#A57BE0"), ctx.fillRect(x - w / 2, y + 2, w, 4));
  ((ctx.fillStyle = "#FFFFFF"), (ctx.font = `800 ${big ? 11 : 10}px Roboto,Helvetica,Arial,sans-serif`), (ctx.textAlign = "center"), (ctx.textBaseline = "middle"), ctx.fillText(n, x, y + h / 2 + 1), (ctx.textAlign = "left"));
}
function glGround(p) {
  if (p.y - camY > VH + 40) return;
  const bot = camY + VH + 40;
  // ziemia aż do dołu ekranu
  ((ctx.fillStyle = GLC.rock), ctx.fillRect(-OX - 10, p.y + 3, VW + 20, bot - p.y));
  ((ctx.fillStyle = GLC.rockD), ctx.fillRect(-OX - 10, p.y + 26, VW + 20, bot - p.y));
  // łuk z kryształem (start, jak w referencji) i latarnia
  glArch(268, p.y, 1);
  glLanternPost(334, p.y);
  glIsleRock({ k: "ground", x: -OX - 10, y: p.y, w: VW + 20, sd: 1, n: 0 }, 1);
  (glTiny(18, p.y - 2, "#F59AD0", 1.3), glTiny(30, p.y - 2, "#B98BF0", 0.9), glTiny(214, p.y - 2, "#F59AD0", 1.1), glFlower(42, p.y - 3), glFlower(200, p.y - 3));
}
function glArch(x, y, sc) {
  const s = glSkyNow();
  (ctx.save(), ctx.translate(x, y), ctx.scale(sc, sc));
  glCrystal(0, -4, 1.1, s.glow);
  ((ctx.fillStyle = "#8E86B8"), ctx.beginPath(), ctx.moveTo(-34, 0), ctx.lineTo(-34, -40), ctx.arc(0, -40, 34, Math.PI, 0), ctx.lineTo(34, 0), ctx.lineTo(22, 0));
  (ctx.lineTo(22, -40), ctx.arc(0, -40, 22, 0, Math.PI, !0), ctx.lineTo(-22, 0), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "#B3ACD6"), ctx.beginPath(), ctx.arc(0, -40, 34, Math.PI, 1.5 * Math.PI), ctx.lineTo(0, -62), ctx.arc(0, -40, 22, 1.5 * Math.PI, Math.PI, !0), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "#B3ACD6"), ctx.fillRect(-34, -40, 6, 40), (ctx.fillStyle = "#6F6898"), ctx.fillRect(28, -40, 6, 40));
  ((ctx.strokeStyle = "#6F6898"), (ctx.lineWidth = 1.2), ctx.beginPath());
  for (const a of [1.15, 1.5, 1.85]) (ctx.moveTo(Math.cos(a * Math.PI) * 22, -40 + Math.sin(a * Math.PI) * 22), ctx.lineTo(Math.cos(a * Math.PI) * 34, -40 + Math.sin(a * Math.PI) * 34));
  (ctx.moveTo(-34, -20), ctx.lineTo(-22, -20), ctx.moveTo(22, -22), ctx.lineTo(34, -22), ctx.stroke());
  // mech i pnącza na łuku
  ((ctx.fillStyle = GLC.grass), ell(-20, -68, 12, 5, -0.5), ell(4, -75, 13, 5), ell(24, -66, 10, 4.5, 0.5));
  ((ctx.strokeStyle = GLC.vine), (ctx.lineWidth = 1.5), ctx.beginPath(), ctx.moveTo(-26, -62), ctx.quadraticCurveTo(-30, -46, -27, -32), ctx.moveTo(26, -60), ctx.quadraticCurveTo(29, -48, 27, -40), ctx.stroke());
  ((ctx.fillStyle = GLC.leaf), ell(-29, -44, 3, 1.7, 0.6), ell(-27, -34, 3, 1.7, -0.6), ell(28, -46, 3, 1.7, -0.6), ctx.restore());
}
function glLanternPost(x, y) {
  const s = glSkyNow();
  ((ctx.fillStyle = GLC.woodD), rr(x - 3, y - 70, 6, 70, 2), ctx.fill(), rr(x - 22, y - 70, 26, 5, 2), ctx.fill());
  ((ctx.strokeStyle = "#2C2154"), (ctx.lineWidth = 1.3), ctx.beginPath(), ctx.moveTo(x - 17, y - 66), ctx.lineTo(x - 17, y - 56), ctx.stroke());
  const lx = x - 17,
    ly = y - 46,
    a = 0.3 + 0.7 * s.glow;
  ((ctx.fillStyle = `rgba(255,190,90,${0.16 * a})`), circ(lx, ly, 26), (ctx.fillStyle = `rgba(255,200,110,${0.24 * a})`), circ(lx, ly, 15));
  ((ctx.fillStyle = "#5B3A2E"), rr(lx - 7, ly - 11, 14, 3.4, 1.7), ctx.fill(), rr(lx - 6, ly + 8, 12, 3.4, 1.7), ctx.fill());
  ((ctx.fillStyle = "#FFC567"), rr(lx - 5, ly - 8, 10, 16, 3), ctx.fill(), (ctx.fillStyle = "#FFF1C2"), rr(lx - 2.2, ly - 4.5, 4.4, 9, 2), ctx.fill());
}
function glSwing(p) {
  const ax = p.ax,
    ay = p.ay;
  // gałązka, na której wisi huśtawka
  ((ctx.fillStyle = GLC.woodD), rr(ax - 24, ay - 7, 48, 10, 5), ctx.fill(), (ctx.fillStyle = GLC.grass), rr(ax - 22, ay - 9, 44, 5, 2.5), ctx.fill());
  (leaf(ax - 26, ay - 4, 8, 3.5, 2.6, "#4DB3B9"), leaf(ax + 26, ay - 5, 8, 3.5, 0.4, "#7A5BD0"));
  ((ctx.strokeStyle = GLC.rope), (ctx.lineWidth = 2), ctx.beginPath(), ctx.moveTo(ax - 13, ay), ctx.lineTo(p.x + 9, p.y + 2), ctx.moveTo(ax + 13, ay), ctx.lineTo(p.x + p.w - 9, p.y + 2), ctx.stroke());
  // kłoda z mchem
  ((ctx.fillStyle = GLC.wood), rr(p.x, p.y - 1, p.w, 12, 6), ctx.fill(), (ctx.fillStyle = GLC.woodD), rr(p.x + 4, p.y + 7, p.w - 8, 3, 1.5), ctx.fill());
  ((ctx.fillStyle = GLC.woodL), ell(p.x + p.w - 3, p.y + 5, 3.5, 5.5), (ctx.strokeStyle = GLC.woodD), (ctx.lineWidth = 1), ctx.beginPath(), ctx.ellipse(p.x + p.w - 3, p.y + 5, 1.8, 3, 0, 0, 6.283), ctx.stroke());
  ((ctx.fillStyle = GLC.grass), rr(p.x + 2, p.y - 3, p.w - 4, 5, 2.5), ctx.fill(), (ctx.fillStyle = GLC.grassL), rr(p.x + 5, p.y - 3, p.w * 0.4, 2, 1), ctx.fill());
  glTiny(p.x + 8, p.y - 2, "#B98BF0", 0.8);
}
function glCloudP(p) {
  const c = (GL.t + p.ph) % 4.2,
    on = c < 2.7,
    x = p.x,
    y = p.y,
    w = p.w;
  if (!on) {
    // zarys miejsca, gdzie chmura wróci
    const k = Math.max(0, (c - 3.4) / 0.8);
    ((ctx.fillStyle = `rgba(226,182,246,${0.12 + 0.3 * k})`));
    for (let i = 0; i <= 6; i++) circ(x + (w * i) / 6, y + 4, 2 + 2 * k);
    return;
  }
  ctx.globalAlpha = c > 2.0 ? 0.45 + 0.45 * (Math.sin(40 * GL.t) > 0 ? 1 : 0) : 1;
  ((ctx.fillStyle = "#C48FE6"), rr(x, y + 1, w, 12, 6), ctx.fill());
  ctx.fillStyle = "#E2B6F6";
  (circ(x + w * 0.22, y + 1, 10), circ(x + w * 0.5, y - 2, 13), circ(x + w * 0.78, y + 1, 10), rr(x, y - 2, w, 10, 5), ctx.fill());
  ((ctx.fillStyle = "#F6E2FF"), circ(x + w * 0.45, y - 7, 5), circ(x + w * 0.24, y - 3, 3.5));
  ((ctx.fillStyle = "rgba(150,90,200,.55)"), circ(x + w * 0.35, y + 6, 1.6), circ(x + w * 0.62, y + 8, 1.3), circ(x + w * 0.8, y + 5, 1.2));
  ctx.globalAlpha = 1;
}
function glFade(p) {
  const al = p.al;
  (al > 0.04 && glIsle(p, Math.min(1, al)), al < 0.7);
  if (al < 0.75) {
    ((ctx.strokeStyle = `rgba(222,206,255,${0.55 * (1 - al)})`), (ctx.lineWidth = 1.6), ctx.setLineDash([6, 5]), rr(p.x, p.y - 3, p.w, 12, 6), ctx.stroke(), ctx.setLineDash([]));
  }
  // własne świetliki platformy
  for (let k = 0; k < 3; k++) {
    const a = GL.t * 1.4 + 2.1 * k + p.ph,
      fx = p.x + p.w / 2 + Math.cos(a) * (p.w / 2 + 6),
      fy = p.y - 10 + 8 * Math.sin(1.7 * a);
    ((ctx.fillStyle = `rgba(255,236,140,${0.2 + 0.25 * al})`), circ(fx, fy, 5), (ctx.fillStyle = `rgba(255,242,170,${0.4 + 0.6 * al})`), circ(fx, fy, 1.8));
  }
}
function glEater(p) {
  const x = p.x,
    y = p.y,
    w = p.w,
    cx = x + w / 2,
    st = p.st,
    g = p.gulp > 0 ? p.gulp / 0.9 : 0,
    sh = st > 0.55 ? 1.6 * Math.sin(50 * GL.t) : 0;
  (ctx.save(), ctx.translate(sh, 0));
  // trzon z kępką mchu
  ((ctx.fillStyle = GLC.stem), rr(cx - 9, y + 10, 18, 34, 7), ctx.fill(), (ctx.fillStyle = GLC.stemD), rr(cx + 2, y + 12, 6, 30, 3), ctx.fill());
  ((ctx.fillStyle = GLC.grass), ell(cx, y + 44, 18, 6), (ctx.fillStyle = GLC.vine), ell(cx - 8, y + 47, 7, 3));
  const open = g > 0 ? 0 : 3 + 10 * Math.min(1, st);
  // paszcza pod kapeluszem
  ((ctx.fillStyle = "#4A1E5E"), ctx.beginPath(), ctx.ellipse(cx, y + 10, w * 0.36, open, 0, 0, Math.PI), ctx.fill());
  if (open > 4) {
    ctx.fillStyle = "#FFFFFF";
    for (let k = -3; k <= 3; k++) (ctx.beginPath(), ctx.moveTo(cx + 7 * k - 3, y + 10), ctx.lineTo(cx + 7 * k, y + 10 + Math.min(6, open * 0.5)), ctx.lineTo(cx + 7 * k + 3, y + 10), ctx.fill());
  }
  // kapelusz = platforma
  const top = y - 3 - 4 * g;
  ((ctx.fillStyle = "#8E55D0"), ctx.beginPath(), ctx.moveTo(x, y + 10), ctx.quadraticCurveTo(x - 2, top - 2, x + 12, top));
  (ctx.lineTo(x + w - 12, top), ctx.quadraticCurveTo(x + w + 2, top - 2, x + w, y + 10), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "#A876E4"), rr(x + 6, top, w - 12, 5, 2.5), ctx.fill());
  ((ctx.fillStyle = "#D9B8FA"), circ(x + 12, y + 3, 3), circ(x + w - 14, y + 2, 2.6), circ(x + w * 0.5 + 14, y + 6, 2));
  // oczy patrzą na myszkę
  const lx = Math.max(-1.6, Math.min(1.6, (P.x + P.w / 2 - cx) * 0.03));
  for (const ex of [cx - 9, cx + 9])
    ((ctx.fillStyle = "#FFFFFF"), ell(ex, y + 3, 4.4, st > 0.55 ? 2.6 : 4.2), (ctx.fillStyle = GLC.ink), circ(ex + lx, y + 3.5, 2));
  st > 0.55 && ((ctx.strokeStyle = GLC.ink), (ctx.lineWidth = 1.5), ctx.beginPath(), ctx.moveTo(cx - 14, y - 2), ctx.lineTo(cx - 5, y), ctx.moveTo(cx + 14, y - 2), ctx.lineTo(cx + 5, y), ctx.stroke());
  ctx.restore();
}
function glMoveHint(p) {
  ((ctx.strokeStyle = "rgba(255,210,245,.55)"), (ctx.lineWidth = 2), (ctx.lineCap = "round"), ctx.beginPath());
  const y = p.y + 30,
    cx = p.x0 + p.w / 2;
  (ctx.moveTo(cx - p.amp - 2, y - 4), ctx.lineTo(cx - p.amp - 7, y), ctx.lineTo(cx - p.amp - 2, y + 4));
  (ctx.moveTo(cx + p.amp + 2, y - 4), ctx.lineTo(cx + p.amp + 7, y), ctx.lineTo(cx + p.amp + 2, y + 4), ctx.stroke(), (ctx.lineCap = "butt"));
}
