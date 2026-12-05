// 31_grzyby_generator.js — Grzybna nieskończoność (BI=3): stan GL, glReset, generator rzędów platform i przeszkód (glRow, glGen)
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Współrzędne świata: ziemia startowa ma górę na y = 0, w górę y maleje. Szerokość planszy W = 360.
const GL = { plats: [], objs: [], airs: [], balls: [], warns: [], cheeses: [], force: [], btns: [], picks: [], crit: [], hats: [] };

function glR(a, b) {
  return a + Math.random() * (b - a);
}
function glPick(o) {
  let s = 0;
  for (const t of o) s += t[1];
  let r = Math.random() * s;
  for (const t of o) if ((r -= t[1]) < 0) return t[0];
  return o[0][0];
}

function glReset() {
  Object.assign(GL, {
    plats: [],
    objs: [],
    airs: [],
    balls: [],
    warns: [],
    cheeses: [],
    force: [],
    btns: [],
    picks: [],
    crit: [],
    hats: [],
    sp: 0,
    stars: 0,
    n: 0,
    top: 0,
    last: null,
    cam: -(VH - 110),
    fl: 0,
    lastN: 0,
    hearts: GL_HEARTS,
    ch: 0,
    over: 0,
    overT: 0,
    started: 0,
    t: 0,
    spd: 0,
    combo: 0,
    comboT: 0,
    bestCombo: 0,
    bonus: 0,
    zone: 0,
    stage: 0,
    skyF: 0,
    ballT: 5,
    newBest: 0,
    flash: 0,
    banner: null,
    // nowości (31c): wydarzenia, combo-świat, sklepik, tarcza, wyższy skok
    ev: null,
    evNext: 34 + Math.floor(14 * Math.random()),
    evLast: "",
    cg: 0,
    shop: [],
    shield: up("gl_shield") ? 1 : 0, // ulepszenia wiewiórki (UPGS_B w 14)
    jb: 1,
    // statystyki biegu, magnes, duch rekordu (40)
    rt: 0,
    chN: 0,
    gm: 0,
    gold: 0,
    buys: 0,
    mag: up("gl_mag") ? 1 : 0,
    shopSel: null,
    bestY: null,
    bestX: null,
    combo0: GLS.combo || 0,
  });
  Object.assign(P, {
    x: 70,
    y: -P.h,
    vx: 0,
    vy: 0,
    face: 1,
    onG: !0,
    plat: null,
    dead: 0,
    inv: 0,
    stun: 0,
    boost: 0,
    climb: null,
    joy: 0,
    sq: 0,
    idle: 0,
    glide: 0,
    shield: 0,
    buf: 0,
    coy: 0,
  });
  P.on = null;
  ((parts = []), (ftx.length = 0), (won = !1), (room = null), (SL = null), (trans = null), (VEND = null));
  const g = { k: "ground", x: -60, y: 0, w: W + 120, n: 0, dx: 0, dy: 0, sd: 1 };
  (GL.plats.push(g), (GL.last = g), (camY = GL.cam), (mist.on = !0), (mist.y = GL.cam + VH));
  glGen();
}

// ---------- generator ----------
function glPlat(k, x, y, w, n, extra) {
  const p = Object.assign({ k, x, y, w, n, dx: 0, dy: 0, sd: (n * 7919) % 9973 }, extra || {});
  return (GL.plats.push(p), p);
}
function glObj(k, p, ox, extra) {
  const o = Object.assign({ k, p, ox, ph: Math.random() * 10 }, extra || {});
  return (GL.objs.push(o), o);
}
function glRow() {
  const n = ++GL.n,
    pv = GL.last,
    z = glZone(n),
    d = Math.min(1, n / 320);
  // nowa strefa: pierwsze rzędy uczą nowej mechaniki
  if (n === 4) GL.force.push("tramp1");
  if (n === 9) GL.force.push("tramp2");
  if (n === GL_ZONES[1].f) GL.force.push("poison", "isle", "move");
  if (n === GL_ZONES[2].f) GL.force.push("swing", "isle", "vine");
  if (n === GL_ZONES[3].f) GL.force.push("cloud", "isle", "fade", "isle", "lift");
  if (n === GL_ZONES[4].f) GL.force.push("spring", "isle", "snap", "isle", "eater", "isle", "boom");
  const gap = pv.big || 74 + 16 * d + 8 * Math.random(),
    y = GL.top - gap;
  const o = [["isle", 10]];
  GLS.best > 0 && n === GLS.best && (GL.bestY = y);
  (o.push(["tramp", n < 40 ? 6 : 3]),
    z >= 1 && o.push(["poison", 4], ["move", 4]),
    z >= 2 && o.push(["swing", 4], ["vine", 3]),
    z >= 3 && o.push(["cloud", 3], ["fade", 3], ["lift", 2], ["haze", 1.5]),
    z >= 4 && o.push(["snap", 3], ["eater", 2.5], ["spring", 2], ["boom", 2.5], ["swarm", 1.2]));
  const forced = GL.force.length > 0;
  let k = forced ? GL.force.shift() : glPick(o);
  // po dużym skoku (trampolina, sprężyna, chmura) zawsze spokojne lądowanie;
  // wymuszona nauka mechaniki nie przepada – wraca do kolejki na następny rząd
  pv.big && "isle" !== k && "tramp" !== k && "move" !== k && (forced && GL.force.unshift(k), (k = "isle"));
  // co 100 pięter polana-przystanek (bez przeszkód); wymuszona nauka strefy przesuwa się o rząd
  if (n % 100 == 0) {
    "isle" !== k && GL.force.unshift(k);
    const p = glGladeRow(n, y);
    p.big = 0;
    GL.cheeses.push({ x: p.x + p.w * 0.5, y: y - 26, got: 0 });
    (n === GLS.best && (GL.bestX = p.x + p.w / 2), glVendPlan(p, n), glShopMake(p)); // borsuk (57) przed bańkami – przesuwa je
    return (glExtras(p, pv, "glade", n, -1), (GL.last = p), void (GL.top = y));
  }
  let w = Math.max(66, 150 - 72 * d + glR(-16, 16));
  const need = { tramp: 96, tramp1: 120, tramp2: 120, poison: 124, vine: 116, snap: 124, spring: 104, boom: 112, lift: 96, haze: 90, swarm: 90 };
  need[k] && (w = Math.max(w, need[k]));
  "move" === k && (w = Math.min(w, 96));
  "swing" === k && (w = 58);
  "cloud" === k && (w = 84);
  "fade" === k && (w = Math.max(w, 88));
  "eater" === k && (w = 76);
  w = Math.min(w, 190);
  // zasięg skoku: przy zwykłym odstępie ok. 120 px w bok, po dużym skoku blisko miejsca wybicia
  let a, b;
  if (pv.big) ((a = pv.bx - 70 - w), (b = pv.bx + 70));
  else {
    const reach = 128 - (gap - 74) * 1.3,
      pa = pv.x - (pv.amp || 0),
      pb = pv.x + pv.w + (pv.amp || 0);
    ((a = pa - reach - w), (b = pb + reach));
  }
  // przy ścianie odbijamy w drugą stronę, żeby trasa szła zygzakiem
  let amp = 0;
  "move" === k && (amp = glR(28, 52));
  "swing" === k && (amp = 36);
  const lo = Math.max(10 + amp, a),
    hi = Math.min(W - 10 - w - amp, b);
  let x = hi > lo ? glR(lo, hi) : Math.max(10 + amp, Math.min(W - 10 - w - amp, (a + b) / 2));
  let p;
  if ("move" === k) p = glPlat("move", x, y, w, n, { x0: x, amp, sp: glR(0.8, 1.35), ph: Math.random() * 6 });
  else if ("swing" === k) {
    const len = 74;
    p = glPlat("swing", x, y, w, n, { ax: x + w / 2, ay: y - len, len, am: 0.5, sp: glR(1.4, 1.85), ph: Math.random() * 6, amp });
  } else if ("cloud" === k) p = glPlat("cloud", x, y, w, n, { ph: Math.random() * 4 });
  else if ("fade" === k) p = glPlat("fade", x, y, w, n, { ph: Math.random() * 6, al: 1 });
  else if ("eater" === k) p = glPlat("eater", x, y, w, n, { st: 0, gulp: 0 });
  else p = glPlat("isle", x, y, w, n);
  p.big = 0;
  const side = () => (Math.random() < 0.5 ? glR(22, w * 0.28) : glR(w * 0.72, w - 22));
  let hz = -1; // miejsce zajęte przez przeszkodę (bez sera w tym miejscu)
  if ("tramp" === k || "tramp1" === k || "tramp2" === k) {
    const str = "tramp1" === k ? 0 : "tramp2" === k ? 1 : n < 14 ? 0 : glPick([[0, 3], [1, 4], [2, n < 30 ? 1 : 3]]);
    const mode = "tramp" === k && n > 22 && Math.random() < 0.25 ? "lazy" : "tramp" === k && n > 32 && Math.random() < 0.2 ? "once" : "";
    const ox = glR(26, w - 26),
      t = glObj("tramp", p, ox, { str, mode, lit: "lazy" !== mode, sq: 0, arm: 0, dead: 0, tut: n < 40 });
    hz = ox;
    "once" !== mode && ((p.big = [150, 210, 290][str] + glR(-10, 10)), (p.bx = p.x + ox));
    t.str === 2 && Math.random() < 0.7 && GL.cheeses.push({ x: p.x + ox, y: y - p.big * 0.62, got: 0 });
  } else if ("poison" === k) glObj("poison", p, (hz = side()));
  else if ("vine" === k) glObj("vine", p, 0, { sd: Math.random() < 0.5 ? -1 : 1 });
  else if ("snap" === k) glObj("snap", p, (hz = side()));
  else if ("boom" === k) glObj("boom", p, (hz = side()), { st: "idle", tm: 0 });
  else if ("spring" === k) {
    const ox = glR(24, w - 24);
    (glObj("spring", p, ox, { ch: 0, ov: 0 }), (hz = ox), (p.big = 236), (p.bx = p.x + ox));
  } else if ("lift" === k) {
    const cx = p.x + glR(30, w - 30);
    ((p.big = 196), (p.bx = cx), GL.airs.push({ k: "lift", x: cx, y0: y + 2, y1: y - 140, w: 54, ph: Math.random() * 6 }));
  } else if ("haze" === k) {
    const cx = p.x + w / 2,
      hx = cx < W / 2 ? Math.min(W - 40, cx + 92) : Math.max(40, cx - 92);
    GL.airs.push({ k: "haze", x: hx, y: y - 50, r: 34, ph: Math.random() * 6 });
  } else if ("swarm" === k)
    GL.airs.push({ k: "swarm", x: glR(40, W - 40), y: y - gap * 0.55, vx: (Math.random() < 0.5 ? -1 : 1) * glR(45, 75), cd: 0, ph: Math.random() * 6 });
  // ser nad platformą (z dala od przeszkód)
  if ("cloud" !== k && Math.random() < 0.32) {
    let cx = p.x + glR(18, w - 18);
    hz >= 0 && Math.abs(cx - (p.x + hz)) < 34 && (cx = p.x + (hz < w / 2 ? w - 18 : 18));
    "swing" !== k && "move" !== k && GL.cheeses.push({ x: cx, y: y - 26, got: 0 });
  }
  n === GLS.best && (GL.bestX = p.x + p.w / 2);
  glExtras(p, pv, k, n, hz);
  // rozwidlenie trasy i złota ćma (31c)
  n > 18 && n % 100 > 2 && ("isle" === k || "tramp" === k || "poison" === k) && Math.random() < 0.13 && glFork(p, n);
  n > 10 && "isle" === k && hz < 0 && Math.random() < 0.05 && !GL.crit.some((c) => "gmoth" === c.k) && glGMothMake(p);
  ((GL.last = p), (GL.top = y));
}
function glGen() {
  for (; GL.top > GL.cam - 320;) glRow();
  const lim = GL.cam + VH + 260;
  ((GL.plats = GL.plats.filter((p) => p.y < lim || p === P.plat)),
    (GL.objs = GL.objs.filter((o) => GL.plats.includes(o.p))),
    (GL.airs = GL.airs.filter((a) => (a.y1 != null ? a.y1 : a.y) < lim)),
    (GL.cheeses = GL.cheeses.filter((c) => !c.got && c.y < lim)),
    (GL.picks = GL.picks.filter((c) => !c.got && (c.p ? GL.plats.includes(c.p) : c.y < lim))));
}
