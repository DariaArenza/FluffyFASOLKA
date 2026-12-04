// 39_grzyby_strefy.js — Grzybna nieskończoność (BI=3): każda strefa ma własny wygląd świata.
// Palety stref (GL_ZPAL, glZPal – płynne przejście przez pierwsze GL_ZBLEND pięter strefy), podmiana palety GLC na czas rysowania wyspy (glUsePal),
// kształty wysp (glIsle): skała (glIsleBody z 34), kapelusz grzyba (glIsleCap), pień z korzeniami (glIsleRoot), kryształowa półka (glIsleCrys),
// dodatki stref na wyspach (glZoneBack/glZoneFx: puchate chmurki, krople trucizny, mech, świecące żyłki grzybni).
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md). Funkcje wołane dopiero przy rysowaniu.
// Styl: płasko, ostro, bez konturów – poświaty to półprzezroczyste koła. Wierzch wyspy zawsze jasny (= miejsce do stania).

// sh – wagi kształtów: [skała, kapelusz, pień, kryształ]
const GL_ZPAL = [
  // 🍄 Polana trampolin – jak dotąd: zielona trawa, fioletowa skała
  { grass: "#8FD448", grassD: "#6DB43C", grassL: "#C4EE72", rock: "#7B62C8", rockD: "#5C47A6", rockL: "#9A84DC", vine: "#5FAE3F", leaf: "#7CCB52", root: "#5A3F86", cap: "#F27BB8", capD: "#C8578F", capL: "#FFB6DA", spot: "#FFF2F9", wm: "#5FA046", wmL: "#8FD448", hub: ["#FFB3DE", "#A8EEFF", "#FFE08A"], kc: ["#F59AD0", "#B98BF0", "#FFB3DE", "#9FE3F7"], sh: [6, 3, 1, 0] },
  // ☠️ Trujące grzyby – kwaśna limonka, ciemna oliwkowo-zielona skała, fioletowe kapelusze
  { grass: "#B9DA3C", grassD: "#93B52C", grassL: "#E4F57E", rock: "#56705E", rockD: "#3E5446", rockL: "#7A9878", vine: "#86B830", leaf: "#A6D044", root: "#3E4A2C", cap: "#A874DE", capD: "#7F4EB6", capL: "#D3AAF6", spot: "#E4F57E", wm: "#7FA030", wmL: "#C2E04A", hub: ["#E4F57E", "#B5F0A0", "#D6A8FF"], kc: ["#C6E84A", "#A86ED8", "#E2F57A", "#7FD8A8"], sh: [4, 4, 2, 0] },
  // 🪢 Huśtawki i pnącza – wilgotny las: głęboka zieleń, kora i korzenie, pomarańczowe kapelusze
  { grass: "#55BE6C", grassD: "#3A9C5A", grassL: "#97E48E", rock: "#8C604A", rockD: "#654232", rockL: "#B38062", vine: "#3E9A4E", leaf: "#5CC066", root: "#4A3024", cap: "#EE8752", capD: "#BC5E35", capL: "#FFB27E", spot: "#FFF0DC", wm: "#3E8A48", wmL: "#6CCB72", hub: ["#FFC46B", "#FF9E7A", "#C9F27A"], kc: ["#FF9E5E", "#F5C04A", "#E86F8C", "#C9F27A"], sh: [3, 2, 5, 0] },
  // ☁️ Chmury i świetliki – puch i pastelowy kryształ
  { grass: "#A8DDF0", grassD: "#7CC2DE", grassL: "#E8F9FF", rock: "#9184E2", rockD: "#6A5CC6", rockL: "#BDB1F6", vine: "#8FCFE0", leaf: "#B8E6F0", root: "#7E70C4", cap: "#9DD6FF", capD: "#6EB0E6", capL: "#D4F0FF", spot: "#FFFFFF", wm: "#8CC8DE", wmL: "#CDEFF8", hub: ["#FFFFFF", "#C9F6FF", "#FFD6F0"], kc: ["#C9F6FF", "#FFD6F0", "#E6DCFF", "#FFFFFF"], sh: [2, 2, 0, 5] },
  // 💜 Serce grzybni – magenta i turkus na ciemnej skale, wszystko świeci
  { grass: "#F57CD2", grassD: "#D257AF", grassL: "#FFBAEA", rock: "#3C2C7C", rockD: "#2A1E60", rockL: "#5842A4", vine: "#2FD6C6", leaf: "#5FF0DE", root: "#2FD6C6", cap: "#35D9C9", capD: "#1FA89C", capL: "#A2F7EE", spot: "#FFE0F6", wm: "#C24A9E", wmL: "#F57CD2", hub: ["#5FF0DE", "#FF8AD8", "#FFE08A"], kc: ["#5FF0DE", "#FF8AD8", "#C9A0FF", "#FFE08A"], sh: [3, 3, 1, 3] },
];
const GL_ZBLEND = 8; // przez tyle pięter po początku strefy kolory przechodzą płynnie
const GLC0 = Object.assign({}, GLC);
const GLZP = new Map();
function glZPal(n) {
  n = Math.max(0, Math.floor(n || 0));
  let o = GLZP.get(n);
  if (o) return o;
  GLZP.size > 600 && GLZP.clear();
  const z = glZone(n),
    B = GL_ZPAL[z],
    u = z ? Math.min(1, (n - GL_ZONES[z].f) / GL_ZBLEND) : 1;
  if (u >= 1) o = B;
  else {
    const A = GL_ZPAL[z - 1];
    o = {};
    for (const k in B) o[k] = "string" == typeof B[k] ? glMixAny(A[k], B[k], u) : u < 0.5 ? A[k] : B[k];
  }
  return (GLZP.set(n, o), o);
}
// podmienia kolory GLC na paletę piętra n; n < 0 przywraca kolory pierwszej strefy
function glUsePal(n) {
  Object.assign(GLC, n < 0 ? GLC0 : glZPal(n));
}
// rng z pominiętym pierwszym wynikiem (przy małym ziarnie pierwszy jest zawsze bliski zera)
function glRn(sd) {
  const r = rng(sd * 31 + 7);
  return (r(), r(), r);
}
function glShapeOf(p) {
  if (null != p.sh) return p.sh;
  if (p.glade) return (p.sh = 0);
  const W = GL_ZPAL[glZone(p.n)].sh,
    r = glRn(p.sd + 13)() * (W[0] + W[1] + W[2] + W[3]);
  let s = 0,
    a = 0;
  for (; s < 3 && r >= (a += W[s]); ) s++;
  return (p.sh = s);
}

// ---------- wyspa: wybór kształtu ----------
function glIsle(p, al) {
  glUsePal(p.n);
  const sh = glShapeOf(p);
  al < 1 && (ctx.globalAlpha = al);
  glZoneBack(p, sh);
  const dep = 1 === sh ? glIsleCap(p) : 2 === sh ? glIsleRoot(p) : 3 === sh ? glIsleCrys(p) : glIsleBody(p);
  glZoneFx(p, dep, sh);
  1 !== sh && glIsleGrass(p);
  p.glade || glIsleTop(p);
  al < 1 && (ctx.globalAlpha = 1);
  p.n > 0 && p.n % 10 == 0 && glPennant(p.x + p.w / 2, p.y + dep * 0.9, p.n);
  glUsePal(-1);
}

// kapelusz grzyba na grubym trzonie – stoi się na płaskim wierzchu kapelusza
function glIsleCap(p) {
  const x = p.x,
    y = p.y,
    w = p.w,
    r = glRn(p.sd + 5),
    cx = x + w / 2,
    dep = 12 + Math.min(14, 0.12 * w),
    sw = Math.max(14, 0.2 * w),
    sh = 10 + Math.min(14, 0.12 * w) + 5 * r(),
    sb = y + dep + sh,
    t0 = y + dep * 0.5;
  // trzon: węższy pod kapeluszem, z bulwą u dołu, cień po prawej
  const stem = (k) => (
    ctx.beginPath(),
    ctx.moveTo(cx - sw * 0.34 * k, t0),
    ctx.lineTo(cx + sw * 0.34, t0),
    ctx.quadraticCurveTo(cx + sw * 0.3, sb - 6, cx + sw * 0.6, sb - 2),
    ctx.quadraticCurveTo(cx, sb + 6, cx - sw * 0.6 * k, sb - 2),
    ctx.quadraticCurveTo(cx - sw * 0.3 * k, sb - 6, cx - sw * 0.34 * k, t0),
    ctx.fill()
  );
  ((ctx.fillStyle = GLC.stem), stem(1), (ctx.fillStyle = GLC.stemD), stem(-0.15));
  ((ctx.fillStyle = glA(GLC.stemD, 0.8)), ell(cx - sw * 0.18, sb - 1, 2.2, 1.2, 0), ell(cx + sw * 0.05, sb + 1, 1.6, 1, 0));
  ((ctx.fillStyle = GLC.stem), ell(cx, y + dep + sh * 0.18, sw * 0.5, 2.4, 0));
  // spód kapelusza z blaszkami
  const gy = y + dep * 0.62;
  ((ctx.fillStyle = GLC.capD), ctx.beginPath(), ctx.ellipse(cx, gy, w / 2 + 2, dep * 0.55, 0, 0, Math.PI), ctx.fill());
  ((ctx.strokeStyle = glA(GLC.capL, 0.55)), (ctx.lineWidth = 1), ctx.beginPath());
  for (let k = 0; k < 9; k++) {
    const th = (Math.PI * (k + 0.5)) / 9,
      c = Math.cos(th),
      s = Math.sin(th);
    (ctx.moveTo(cx + c * sw * 0.55, gy + 2), ctx.lineTo(cx + c * (w / 2 - 1), gy + dep * 0.5 * s));
  }
  ctx.stroke();
  // kapelusz: ciemny brzeg, jasna czasza, odblask
  const cap = (o) => (
    ctx.beginPath(),
    ctx.moveTo(x - 3, y + dep * 0.66 + o),
    ctx.quadraticCurveTo(x - 2, y + 1, x + 9, y - 2),
    ctx.lineTo(x + w - 9, y - 2),
    ctx.quadraticCurveTo(x + w + 2, y + 1, x + w + 3, y + dep * 0.66 + o),
    ctx.quadraticCurveTo(cx, y + dep * 0.86 + o, x - 3, y + dep * 0.66 + o),
    ctx.fill()
  );
  ((ctx.fillStyle = GLC.capD), cap(0), (ctx.fillStyle = GLC.cap), cap(-3.5));
  ((ctx.fillStyle = GLC.capL), rr(x + 5, y - 2.5, w - 10, 4, 2), ctx.fill());
  ((ctx.fillStyle = glA(GLC.capL, 0.6)), ell(x + w * 0.18, y + dep * 0.32, Math.max(5, w * 0.07), dep * 0.14, -0.25));
  // kropki na kapeluszu
  ctx.fillStyle = GLC.spot;
  const ns = 2 + Math.floor(w / 42);
  for (let k = 0; k < ns; k++) {
    const sx = x + 12 + (w - 24) * ((k + 0.2 + 0.6 * r()) / ns),
      sy = y + 4 + (dep * 0.42 - 2) * r(),
      sr = 1.6 + 2.4 * r();
    ell(sx, sy, sr * 1.25, sr * 0.8, 0);
  }
  return dep + sh * 0.3;
}

// leżący pień z korą, przeciętym końcem i korzeniami pod spodem
function glIsleRoot(p) {
  const x = p.x,
    y = p.y,
    w = p.w,
    r = glRn(p.sd + 6),
    dep = 15 + Math.min(12, 0.1 * w),
    rad = Math.min(dep / 2, 9);
  // korzenie (za pniem)
  ((ctx.strokeStyle = GLC.rockD), (ctx.lineCap = "round"));
  const nr = w > 110 ? 3 : 2;
  for (let k = 0; k < nr; k++) {
    const rx = x + w * (0.15 + (0.7 * (k + r())) / nr),
      d = r() < 0.5 ? -1 : 1,
      len = 14 + 16 * r(),
      b = y + dep - 3;
    ((ctx.lineWidth = 3.4), ctx.beginPath(), ctx.moveTo(rx, b), ctx.bezierCurveTo(rx + 5 * d, b + len * 0.4, rx - 4 * d, b + len * 0.7, rx + 6 * d, b + len), ctx.stroke());
    ((ctx.lineWidth = 1.5), ctx.beginPath(), ctx.moveTo(rx + 2 * d, b + len * 0.5), ctx.quadraticCurveTo(rx + 9 * d, b + len * 0.6, rx + 12 * d, b + len * 0.85), ctx.stroke());
  }
  ctx.lineCap = "butt";
  // pień z cieniem na dole (przycięty do kształtu)
  ((ctx.fillStyle = GLC.rock), rr(x - 1, y, w + 2, dep, rad), ctx.fill());
  (ctx.save(), rr(x - 1, y, w + 2, dep, rad), ctx.clip());
  ((ctx.fillStyle = GLC.rockD), ctx.fillRect(x - 2, y + dep * 0.58, w + 4, dep));
  // słoje kory
  const ng = 2 + Math.floor(w / 22);
  for (let k = 0; k < ng; k++) {
    const gx = x + 6 + (w - 20) * r(),
      gy = y + 5 + dep * 0.42 * r();
    ((ctx.fillStyle = k % 3 ? GLC.rockL : GLC.rockD), rr(gx, gy, 7 + 10 * r(), 1.8, 0.9), ctx.fill());
  }
  ctx.restore();
  // przecięty koniec ze słojami
  const ex = r() < 0.5 ? x + 3 : x + w - 3,
    ey = y + dep / 2 + 1;
  ((ctx.fillStyle = GLC.woodL), ell(ex, ey, 4.5, dep / 2 - 1.5, 0));
  ((ctx.fillStyle = GLC.wood), ell(ex, ey, 2.8, dep / 2 - 4.5, 0), (ctx.fillStyle = GLC.woodL), ell(ex, ey, 1.2, dep / 2 - 7.5 > 1 ? dep / 2 - 7.5 : 1, 0));
  // huba na boku pnia
  glHub(x + w * (0.2 + 0.6 * r()), y + dep * 0.5, r() < 0.5 ? -1 : 1, GLC.hub[Math.floor(r() * 3)]);
  // zwisający mech
  ctx.fillStyle = GLC.leaf;
  const nm = 1 + Math.floor(w / 55);
  for (let k = 0; k < nm; k++) {
    const mx = x + 10 + (w - 20) * r(),
      len = 6 + 11 * r(),
      sw = 1.5 * Math.sin(1.3 * T + mx);
    (ctx.beginPath(), ctx.moveTo(mx - 2.2, y + dep - 2), ctx.lineTo(mx + 2.2, y + dep - 2), ctx.lineTo(mx + sw, y + dep + len), ctx.closePath(), ctx.fill());
  }
  return dep;
}

// kryształowa półka: kanciasta bryła ze ściankami i zwisającymi kryształami
function glIsleCrys(p) {
  const x = p.x,
    y = p.y,
    w = p.w,
    r = glRn(p.sd + 7),
    dep = 18 + Math.min(22, 0.18 * w),
    g = glSkyNow().glow,
    b1 = x + w * (0.24 + 0.1 * r()),
    b2 = x + w * (0.6 + 0.12 * r()),
    poly = (pts) => {
      ctx.beginPath();
      pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
      (ctx.closePath(), ctx.fill());
    };
  // zwisające kryształy (za bryłą)
  const cc = GLC.hub[1];
  for (const [sx, len] of [
    [b1, 14 + 12 * r()],
    [b2, 10 + 12 * r()],
  ]) {
    const top = y + dep * 0.9;
    ((ctx.fillStyle = glA(cc, 0.12 + 0.22 * g)), circ(sx, top + len * 0.7, 9));
    ((ctx.fillStyle = cc), poly([[sx - 4.5, top], [sx + 4.5, top], [sx, top + len]]));
    ((ctx.fillStyle = "rgba(255,255,255,.6)"), poly([[sx - 4.5, top], [sx - 0.5, top], [sx, top + len]]));
  }
  ((ctx.fillStyle = GLC.rock),
    poly([[x + 1, y + 3], [x + w - 1, y + 3], [x + w - 4, y + dep * 0.45], [b2 + w * 0.12, y + dep * 0.75], [b2, y + dep * 1.15], [x + w * 0.45, y + dep * 0.8], [b1, y + dep * 1.25], [x + w * 0.12, y + dep * 0.7], [x + 3, y + dep * 0.4]]));
  ((ctx.fillStyle = GLC.rockL), poly([[x + 3, y + dep * 0.4], [x + w * 0.36, y + 4], [b1, y + dep * 1.25], [x + w * 0.12, y + dep * 0.7]]));
  ((ctx.fillStyle = GLC.rockD), poly([[x + w * 0.62, y + 4], [x + w - 4, y + dep * 0.45], [b2 + w * 0.12, y + dep * 0.75], [b2, y + dep * 1.15]]));
  ((ctx.fillStyle = glA("#FFFFFF", 0.35)), poly([[x + w * 0.36, y + 4], [x + w * 0.46, y + 4], [b1 + 2, y + dep * 1.1]]));
  return dep;
}

// ---------- dodatki stref ----------
// za wyspą: puchate chmurki pod wyspami w strefie chmur
function glZoneBack(p, sh) {
  if (3 !== glZone(p.n) || 1 === sh || p.glade) return;
  const x = p.x,
    y = p.y,
    w = p.w,
    r = glRn(p.sd + 21),
    b = Math.sin(0.9 * T + p.n) * 1.5;
  ctx.fillStyle = "rgba(255,255,255,.78)";
  for (let k = 0; k < 4; k++) circ(x + w * (0.1 + 0.27 * k) + 4 * r(), y + 14 + 6 * r() + b, 8 + 5 * r());
}
// na wyspie: krople trucizny, mech, świecące żyłki grzybni
function glZoneFx(p, dep, sh) {
  const z = glZone(p.n);
  if (!z || p.glade) return;
  const x = p.x,
    y = p.y,
    w = p.w,
    r = glRn(p.sd + 29);
  if (1 === z && 1 !== sh) {
    // ☠️ kapiące krople trucizny spod wyspy
    for (let k = 0; k < 2; k++) {
      const dx = x + w * (0.3 + 0.4 * r()),
        ph = (T * 0.6 + r()) % 1,
        dy = y + dep * 0.85 + 2 + 26 * ph * ph;
      ((ctx.fillStyle = glA(GLC.grassL, 0.9 * (1 - ph))), ell(dx, dy, 1.8, 2.8, 0));
      ((ctx.fillStyle = GLC.grass), ell(dx, y + dep * 0.82, 2.6, 2, 0));
    }
  } else if (2 === z && 0 === sh) {
    // 🪢 zwisający mech na skale
    ctx.fillStyle = GLC.leaf;
    for (let k = 0; k < 2; k++) {
      const mx = x + w * (0.2 + 0.6 * r()),
        len = 10 + 12 * r(),
        sw = 1.5 * Math.sin(1.3 * T + mx);
      (ctx.beginPath(), ctx.moveTo(mx - 2.5, y + 6), ctx.lineTo(mx + 2.5, y + 6), ctx.lineTo(mx + sw, y + dep * 0.6 + len), ctx.closePath(), ctx.fill());
    }
  } else if (4 === z && 1 !== sh) {
    // 💜 pulsujące żyłki grzybni na skale
    const pl = 0.5 + 0.5 * Math.sin(2 * T + 0.7 * p.n);
    ((ctx.strokeStyle = glA(GLC.vine, 0.45 + 0.4 * pl)), (ctx.lineWidth = 1.3), ctx.beginPath());
    for (let k = 0; k < 2; k++) {
      let vx = x + w * (0.2 + 0.6 * r()),
        vy = y + 6;
      ctx.moveTo(vx, vy);
      for (let j = 0; j < 3; j++) ((vx += (r() - 0.5) * 14), (vy += dep * 0.22), ctx.lineTo(vx, vy));
      ((ctx.fillStyle = glA(GLC.leaf, 0.2 + 0.25 * pl)), circ(vx, vy, 4.5));
    }
    ctx.stroke();
  }
}
