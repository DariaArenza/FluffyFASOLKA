// 31c_grzyby_wydarzenia.js — Grzybna nieskończoność (BI=3): nowości w biegu.
// • Wydarzenia na kilkanaście pięter (GL.ev): deszcz zarodników (wolniejsze opadanie, glEvG), wiatr w bok (glEvWind), ciemność (światło tylko wokół myszki).
// • Złota ćma (k: "gmoth" w GL.crit): ucieka przed myszką, złapana daje +3 sera.
// • Rozwidlenia trasy (glFork, wołane z glRow): boczna wyspa z serami – dłuższa droga, więc ryzyko z goniącą mgłą.
// • Sklepik na polanie co 100 pięter (GL.shop, glShopMake): bańki z ulepszeniem na resztę biegu – serce, tarcza (GL.shield), wyższy skok (GL.jb)
//   albo magnes (GL.mag) – za ser z tego biegu. Kupuje się złotym przyciskiem akcji (glAct → getAct w 16, glShopBuy), stojąc pod bańką.
// • Combo zmienia świat (GL.cg): mocniej świecą grzyby i świetliki, po bokach pulsuje poświata (glComboFx).
// • Wielkie punkty orientacyjne w tle (glLandmarks): pień olbrzymiego grzyba, wiszący domek, wodospad zarodników, ruiny z kryształem.
// • Dodatki stref na ścianach (glWallZone).
// Musi być przed 32_grzyby_logika.js, bo glReset() rusza przy wczytaniu i woła glFork/glShopMake z generatora. Rysowanie wołane dopiero z drawGL/glBack.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Styl: płasko, ostro, bez konturów – poświaty to półprzezroczyste koła.

// ---------- wydarzenia ----------
const GL_EVS = {
  rain: { n: "Deszcz zarodników", ico: "🌧️", sub: "opadasz wolniej", f: 0 },
  wind: { n: "Wiatr", ico: "🌬️", sub: "", f: 40 },
  dark: { n: "Ciemność", ico: "🌑", sub: "światło tylko wokół myszki", f: 70 },
};
function glEvStart() {
  const ks = Object.keys(GL_EVS).filter((k) => GL.fl >= GL_EVS[k].f && k !== GL.evLast),
    k = ks.length ? ks[Math.floor(Math.random() * ks.length)] : "rain",
    dir = Math.random() < 0.5 ? -1 : 1;
  GL.ev = { k, dir, f1: GL.fl + 12 + Math.floor(5 * Math.random()), t: 0, a: 0 };
  GL.evLast = k;
  const E = GL_EVS[k];
  ((GL.banner = { s: E.ico + " " + E.n, sub: "wind" === k ? (dir < 0 ? "wieje w lewo ←" : "wieje w prawo →") : E.sub, t: 0 }), glSfx({ rain: "evRain", wind: "evWind", dark: "evDark" }[k] || "zone"), buzz(15));
}
function glEvUpdate(t) {
  const e = GL.ev;
  if (e) {
    e.t += t;
    const end = GL.fl >= e.f1 || e.t > 45;
    e.a = Math.max(0, Math.min(1, e.a + (end ? -t : t) / 1.5));
    end && e.a <= 0 && ((GL.ev = null), (GL.evNext = GL.fl + 28 + Math.floor(25 * Math.random())));
  } else if (GL.started && GL.fl >= GL.evNext && GL.fl % 100 < 92 && GL.fl % 100 > 3) glEvStart();
  // combo zmienia świat: płynnie rośnie z długością combo
  const cg = Math.max(0, Math.min(1, (GL.combo - 2) / 8));
  GL.cg += (cg - GL.cg) * Math.min(1, (cg > GL.cg ? 3 : 1.2) * t);
}
function glEvOn(k) {
  return GL.ev && GL.ev.k === k ? GL.ev.a : 0;
}
// mnożnik grawitacji przy opadaniu (deszcz zarodników) i limit prędkości spadania
function glEvG(vy) {
  const a = glEvOn("rain");
  return vy > 0 ? 1 - 0.3 * a : 1;
}
function glEvVmax() {
  return 780 - 330 * glEvOn("rain");
}
// przesunięcie od wiatru (w powietrzu mocniej niż na wyspie)
function glEvWind(t) {
  const a = glEvOn("wind");
  return a ? GL.ev.dir * a * (P.onG ? 26 : 62) * t : 0;
}
// rysowanie w ekranie: deszcz i smugi wiatru (za światem), ciemność (nad światem)
function glEvBack(s) {
  const ra = glEvOn("rain"),
    wa = glEvOn("wind");
  if (ra) {
    const r = rng(907);
    for (let i = 0; i < 46; i++) {
      const x = r() * VW,
        sp = 40 + 50 * r(),
        y = (((r() * VH * 1.2 + T * sp - camY * 0.3) % (VH * 1.2)) + VH * 1.2) % (VH * 1.2) - 20,
        sw = 6 * Math.sin(T * 1.3 + i);
      ((ctx.fillStyle = glA("#C9F6FF", 0.3 * ra)), circ(x + sw, y, 6), (ctx.fillStyle = glA("#E9FCFF", 0.9 * ra)), circ(x + sw, y, 2.4));
    }
  }
  if (wa) {
    const r = rng(613),
      d = GL.ev.dir;
    for (let i = 0; i < 18; i++) {
      const y = r() * VH,
        sp = 260 + 200 * r(),
        len = 30 + 50 * r(),
        x = d > 0 ? ((r() * VW * 1.6 + T * sp) % (VW * 1.6)) - len : VW - ((r() * VW * 1.6 + T * sp) % (VW * 1.6));
      ((ctx.fillStyle = glA("#FFFFFF", 0.45 * wa)), rr(x, y, len, 3, 1.5), ctx.fill());
      i % 3 == 0 && ((ctx.fillStyle = glA(GLC.leaf, 0.8 * wa)), ell(x + (d > 0 ? len : 0), y + 4 * Math.sin(T * 6 + i), 3.5, 1.8, T * 5 + i));
    }
  }
}
function glEvDark() {
  const a = glEvOn("dark");
  if (!a) return;
  const x = P.x + P.w / 2 + OX,
    y = P.y + P.h / 2 - camY,
    pl = 1 + 0.04 * Math.sin(3 * T);
  // stopniowane koła światła (bez rozmycia): każda warstwa to ciemny prostokąt z otworem
  for (const [rad, al] of [
    [250, 0.3],
    [175, 0.26],
    [120, 0.2],
  ]) {
    ((ctx.fillStyle = `rgba(14,8,40,${al * a})`), ctx.beginPath(), ctx.rect(0, 0, VW, VH), ctx.arc(x, y, rad * pl, 0, 2 * Math.PI), ctx.fill("evenodd"));
  }
}

// ---------- złota ćma ----------
function glGMothMake(p) {
  GL.crit.push({ k: "gmoth", p, hx: p.x + p.w / 2, hy: p.y - 58, x: p.x + p.w / 2, y: p.y - 58, vx: 0, vy: 0, ph: 6 * Math.random(), got: 0 });
}
function glGMothUpd(c, t) {
  const pcx = P.x + P.w / 2,
    pcy = P.y + P.h / 2,
    dx = c.x - pcx,
    dy = c.y - pcy,
    d = Math.hypot(dx, dy) || 1;
  if (d < 20) {
    ((c.got = 1), (GL.ch += 3), GL.gm++, ftx.push({ x: pcx, y: P.y - 30, t: 0, s: "Złota ćma! +3 sera" }));
    return void (burst(c.x, c.y, 18, "#FFD45E", 150, 160, 30), glSfx("gold"), buzz(15), (P.joy = 1));
  }
  d < 140 && tip("gl_gmoth", "Złota ćma ucieka przed myszką – złap ją w skoku, a dostaniesz 3 sery!");
  // ucieka, gdy myszka blisko; potem wraca nad swoją wyspę
  d < 95 ? ((c.vx += (dx / d) * 520 * t), (c.vy += (dy / d) * 380 * t)) : ((c.vx += (c.hx - c.x) * 2.2 * t), (c.vy += (c.hy - c.y) * 2.2 * t));
  ((c.vx *= 1 - 2.2 * t), (c.vy *= 1 - 2.2 * t));
  ((c.vx = Math.max(-170, Math.min(170, c.vx))), (c.vy = Math.max(-140, Math.min(140, c.vy))));
  ((c.x += c.vx * t + 14 * Math.sin(2.2 * GL.t + c.ph) * t), (c.y += c.vy * t + 18 * Math.cos(3 * GL.t + c.ph) * t));
  ((c.x = Math.max(16, Math.min(W - 16, c.x))), (c.y = Math.max(c.hy - 90, Math.min(c.p.y - 20, c.y))));
}
function glGMoth(c) {
  const f = Math.sin(18 * T + c.ph),
    x = c.x,
    y = c.y;
  ((ctx.fillStyle = "rgba(255,212,94,.16)"), circ(x, y, 17), (ctx.fillStyle = "rgba(255,226,140,.22)"), circ(x, y, 10));
  ctx.fillStyle = "#FFD45E";
  (ell(x - 6, y - 1, 7, 4.5 + 2.5 * f, -0.5), ell(x + 6, y - 1, 7, 4.5 + 2.5 * f, 0.5));
  ctx.fillStyle = "#FFF1B8";
  (ell(x - 5, y + 3, 4, 2.6 + f, 0.4), ell(x + 5, y + 3, 4, 2.6 + f, -0.4));
  ((ctx.fillStyle = "#8C5BD0"), ell(x, y + 1, 2.2, 5, 0), (ctx.fillStyle = "#FFFFFF"), circ(x - 7, y - 2, 1.2), circ(x + 7, y - 2, 1.2));
  // iskierki
  const k = Math.floor(4 * T + c.ph) % 4;
  ((ctx.fillStyle = "rgba(255,255,255,.85)"), circ(x + [9, -10, 4, -3][k], y + [8, 6, -9, -10][k], 1.3));
}

// ---------- rozwidlenia trasy ----------
// boczna wyspa na tej samej wysokości co p, z łukiem serów; trasa dalej idzie od p
function glFork(p, n) {
  const z = glZone(n),
    aw = glR(70, 92),
    gap = glR(44, 78),
    right = p.x + p.w / 2 < W / 2;
  let ax = right ? p.x + p.w + gap : p.x - gap - aw;
  if (ax < 10 || ax + aw > W - 10) return;
  const mv = z >= 2,
    amp = mv ? Math.min(26, right ? W - 10 - aw - ax : ax - 10, gap - 16) : 0;
  if (mv && amp < 12) return;
  const a = mv ? glPlat("move", ax, p.y, aw, n, { x0: ax, amp, sp: glR(0.8, 1.2), ph: Math.random() * 6, fork: 1 }) : glPlat("isle", ax, p.y, aw, n, { fork: 1 });
  a.big = 0;
  const cx = ax + aw / 2,
    nc = z >= 1 ? 3 : 2;
  for (let k = 0; k < nc; k++) GL.cheeses.push({ x: cx + (k - (nc - 1) / 2) * 24, y: p.y - 34 - (k === (nc - 1) / 2 ? 14 : 0) - (nc === 2 ? 6 : 0), got: 0 });
  GL.picks.push({ k: "spore", x: (right ? p.x + p.w : p.x) + (right ? gap / 2 : -gap / 2), y: p.y - 30, got: 0, ph: 6 * Math.random() });
}

// ---------- sklepik na polanie ----------
const GL_SHOP = [
  { k: "heart", ico: "❤️", n: "serce", c: 5 },
  { k: "shield", ico: "🛡️", n: "tarcza", c: 7 },
  { k: "jump", ico: "⏫", n: "skok", c: 9 },
  { k: "magnet", ico: "🧲", n: "magnes", c: 6 },
];
const GL_MAG_R = 90; // zasięg magnesu (ser i zarodniki)
function glShopItem(k) {
  return GL_SHOP.find((q) => q.k === k);
}
function glShopMake(p) {
  const w = p.w,
    // trzecia bańka: skok albo magnes (magnes na co drugiej polanie i zawsze, gdy skoku nie da się już kupić)
    k3 = !GL.mag && (GL.jb >= 1.12 || Math.floor(p.n / 100) % 2 == 0) ? "magnet" : "jump";
  // gdy na polanie jest borsuk (57, przed domkiem), bańki stoją bliżej ławki, żeby nie wchodziły na niego
  ["heart", "shield", k3].forEach((k, i) => GL.shop.push({ k, p, ox: p.vd ? w * (0.46 - 0.16 * i * p.house) : w * (0.24 + 0.26 * i), oy: -74 - (1 === i ? 12 : 0), got: 0, cd: 0, ph: 2 * i }));
}
function glShopOk(k) {
  return "heart" === k ? GL.hearts < GL_HEARTS : "shield" === k ? !GL.shield : "magnet" === k ? !GL.mag : GL.jb < 1.12;
}
// przycisk akcji (getAct w 16): stoisz na polanie pod bańką → „Kup: …”
function glAct() {
  GL.shopSel = null;
  if (GL.over || !P.onG || !P.plat || !P.plat.glade) return null;
  const pcx = P.x + P.w / 2;
  for (const o of GL.shop) {
    if (o.got || o.p !== P.plat || Math.abs(pcx - (o.p.x + o.ox)) > 24) continue;
    const S = glShopItem(o.k);
    GL.shopSel = o;
    return { k: "glshop", o, ico: S.ico, t: glShopOk(o.k) ? "Kup: " + S.n + " · 🧀" + S.c : "heart" === o.k ? "Serca pełne" : "Już masz" };
  }
  return glVendAct(); // handel z borsukiem na polanie (57)
}
function glShopBuy(o) {
  if (!o || o.got) return;
  const S = glShopItem(o.k),
    x = o.p.x + o.ox,
    y = o.p.y + o.oy;
  if (!glShopOk(o.k)) return void (ftx.push({ x, y: y - 26, t: 0, s: "heart" === o.k ? "Serca pełne" : "Już masz" }), glSfx("nope"));
  if (GL.ch < S.c) return void (ftx.push({ x, y: y - 26, t: 0, s: "Brakuje sera (" + S.c + ")" }), glSfx("nope"), buzz(10));
  ((GL.ch -= S.c), (o.got = 1), GL.buys++, (o.p.sqT = T));
  "heart" === o.k ? GL.hearts++ : "shield" === o.k ? (GL.shield = 1) : "magnet" === o.k ? (GL.mag = 1) : (GL.jb = Math.min(1.12, GL.jb + 0.06));
  (ftx.push({ x, y: y - 26, t: 0, s: "+" + S.n + "!" }), burst(x, y, 16, "#FFE27A", 140, 160, 30), glSfx("buy"), buzz(15), (P.joy = 0.8));
}
// wiewiórka prowadząca sklepik: siedzi na ławce (po przeciwnej stronie niż domek) i patrzy w stronę baniek
function glSqX(p) {
  return p.house < 0 ? p.x + p.w - 43 : p.x + 43;
}
function glSquirrel(p) {
  const here = P.onG && P.plat === p,
    u = p.sqT ? (T - p.sqT) / 0.45 : 1, // podskok radości po zakupie
    hop = u < 1 ? -7 * Math.sin(Math.PI * u) : 0;
  (ctx.save(), ctx.translate(glSqX(p), p.y - 10 + hop), p.house > 0 && ctx.scale(-1, 1), sqNew(0, 0, 0.78, { happy: here || u < 1 }), ctx.restore());
}
function glShopUpd(t) {
  for (const o of GL.shop)
    !o.got && P.onG && P.plat === o.p && !o.p.sqHi && ((o.p.sqHi = 1), ftx.push({ x: glSqX(o.p), y: o.p.y - 50, t: 0, s: "Coś na drogę?" }));
  for (const o of GL.shop)
    !o.got &&
      P.onG &&
      P.plat === o.p &&
      tip("gl_shop", "Sklepik wiewiórki na polanie! Stań pod bańką i naciśnij złoty przycisk (albo E), żeby kupić ulepszenie na resztę biegu za ser z tego biegu.");
  GL.shop = GL.shop.filter((o) => GL.plats.includes(o.p));
  glVendUpd(); // powitanie borsuka (57)
}
function glShopDraw() {
  const F = "Roboto,Helvetica,Arial,sans-serif";
  for (const o of GL.shop) {
    if (o.got) continue;
    const x = o.p.x + o.ox,
      y = o.p.y + o.oy + 3 * Math.sin(2 * T + o.ph),
      S = GL_SHOP.find((q) => q.k === o.k),
      ok = glShopOk(o.k) && GL.ch >= S.c;
    // bańka nad myszką (wybrana do kupienia): pulsujący pierścień i znacznik na trawie
    if (GL.shopSel === o) {
      const pl = 0.5 + 0.5 * Math.sin(6 * T);
      ((ctx.fillStyle = `rgba(247,200,68,${0.25 + 0.2 * pl})`), circ(x, y, 29 + 2 * pl));
      ((ctx.fillStyle = "rgba(255,226,140,.55)"), ell(x, o.p.y - 1, 14, 3.5, 0));
    }
    ((ctx.globalAlpha = 1), (ctx.fillStyle = ok ? "rgba(255,226,140,.22)" : "rgba(255,255,255,.12)"), circ(x, y, 24));
    ((ctx.fillStyle = "rgba(255,253,248,.9)"), circ(x, y, 17), (ctx.fillStyle = "rgba(255,255,255,.95)"), circ(x - 6, y - 7, 3.2));
    ((ctx.textAlign = "center"), (ctx.textBaseline = "middle"), (ctx.font = `16px ${F}`), ctx.fillText(S.ico, x, y + 1));
    ((ctx.fillStyle = ok ? "#F2B33D" : "#9A8CC4"), rr(x - 16, y + 19, 32, 15, 7.5), ctx.fill());
    ((ctx.fillStyle = "#FFFFFF"), (ctx.font = `800 10px ${F}`), ctx.fillText("🧀" + S.c, x, y + 27));
    ((ctx.textAlign = "left"), (ctx.globalAlpha = 1));
  }
}
// tarcza wokół myszki
function glShieldDraw() {
  if (!GL.shield) return;
  const x = P.x + P.w / 2,
    y = P.y + P.h / 2 - 2,
    r = 21 + 1.5 * Math.sin(4 * T);
  ((ctx.fillStyle = "rgba(168,238,255,.16)"), circ(x, y, r), (ctx.fillStyle = "rgba(255,255,255,.5)"), ell(x - 8, y - 11, 5, 2.2, -0.6));
}
// wołane z glHurt: tarcza przyjmuje jedno trafienie
function glShieldHit() {
  if (!GL.shield) return !1;
  ((GL.shield = 0), (P.inv = 1.2), (P.vy = -260), (P.onG = !1), (P.plat = null));
  (burst(P.x + 12, P.y + 11, 16, "#A8EEFF", 150, 200, 30), glSfx("shield"), buzz(20), ftx.push({ x: P.x + 12, y: P.y - 30, t: 0, s: "Tarcza!" }));
  return !0;
}
// małe ikonki pod sercami: tarcza, skok, wydarzenie
function glEvHud() {
  const F = "Roboto,Helvetica,Arial,sans-serif";
  let x = 14;
  const chip = (s) => {
    ((ctx.font = `700 11px ${F}`), (ctx.textBaseline = "middle"));
    const w = ctx.measureText(s).width + 14;
    ((ctx.fillStyle = "rgba(255,253,248,.82)"), rr(x, 80, w, 20, 10), ctx.fill(), (ctx.fillStyle = GLC.ink), ctx.fillText(s, x + 7, 91), (x += w + 5));
  };
  GL.shield && chip("🛡️");
  GL.jb > 1.01 && chip("⏫ +" + Math.round(100 * (GL.jb - 1)) + "%");
  GL.mag && chip("🧲");
  GL.ev && GL.ev.a > 0.3 && chip(GL_EVS[GL.ev.k].ico + " " + Math.max(0, GL.ev.f1 - GL.fl));
}

// ---------- combo zmienia świat ----------
function glComboFx() {
  const c = GL.cg;
  if (c < 0.03) return;
  const pl = CALM ? 0.5 : 0.5 + 0.5 * Math.sin(5 * T),
    col = GL.combo >= 8 ? "255,214,110" : "255,140,210";
  // pulsujące pasy poświaty po bokach
  for (let k = 0; k < 3; k++) {
    const w = 18 + 16 * k,
      a = c * (0.07 + 0.05 * pl) * (1 - 0.25 * k);
    ((ctx.fillStyle = `rgba(${col},${a})`), ctx.fillRect(0, 0, w, VH), ctx.fillRect(VW - w, 0, w, VH));
  }
  // iskry lecące w górę
  const r = rng(733);
  for (let i = 0; i < Math.floor((CALM ? 8 : 26) * c); i++) {
    const x = r() * VW,
      sp = 90 + 120 * r(),
      y = VH - ((r() * VH + T * sp) % (VH + 40));
    ((ctx.fillStyle = `rgba(${col},${0.6 * c})`), circ(x + 5 * Math.sin(T * 2 + i), y, 1.2 + 1.6 * r()));
  }
}

// ---------- wielkie punkty orientacyjne w tle ----------
const GL_LMF = 0.3, // paralaksa (wolniej niż ścieżka, szybciej niż wzgórza)
  GL_LMD = 1500; // odstęp między nimi w przestrzeni tła
function glLandmarks(s) {
  const off = -camY * GL_LMF,
    zp = glZPal(GL.fl),
    i0 = Math.floor((-off - 500) / GL_LMD),
    i1 = Math.floor((-off + VH + 500) / GL_LMD);
  for (let i = Math.max(0, i0); i <= i1; i++) {
    const y = off + VH * 0.5 - i * GL_LMD - 300,
      side = i % 2 ? 1 : -1,
      x = side < 0 ? VW * 0.2 : VW * 0.8,
      k = i % 4;
    if (y < -520 || y > VH + 520) continue;
    (ctx.save(), side > 0 && (ctx.translate(VW, 0), ctx.scale(-1, 1)));
    const lx = side > 0 ? VW - x : x;
    0 === k ? glLmTree(lx, y, s, zp) : 1 === k ? glLmHouse(lx, y, s, zp) : 2 === k ? glLmFalls(lx, y, s, zp) : glLmRuin(lx, y, s, zp);
    ctx.restore();
  }
}
// kolor tła wymieszany z mgłą pory dnia – element jest daleko
function glLmC(c, s, u) {
  return glMixAny(c, s.fog, Math.min(0.85, (u == null ? 0.45 : u) + 0.12));
}
// pień olbrzymiego grzyba z półkami hub
function glLmTree(x, y, s, zp) {
  const sw = 64,
    top = y - 420,
    bot = y + 420;
  ((ctx.fillStyle = glLmC("#F3E6F2", s, 0.5)), rr(x - sw / 2, top, sw, bot - top, 26), ctx.fill());
  ((ctx.fillStyle = glLmC("#D9C4E2", s, 0.5)), rr(x + 6, top, sw / 2 - 6, bot - top, 20), ctx.fill());
  // kapelusz wystający u góry
  ((ctx.fillStyle = glLmC(zp.capD, s)), ctx.beginPath(), ctx.ellipse(x, top + 10, 150, 46, 0, Math.PI, 0), ctx.fill());
  ((ctx.fillStyle = glLmC(zp.cap, s)), ctx.beginPath(), ctx.ellipse(x, top + 2, 150, 60, 0, Math.PI, 0), ctx.fill());
  ctx.fillStyle = glLmC(zp.spot, s, 0.35);
  for (const [dx, dy, r] of [[-80, -24, 10], [-20, -44, 8], [50, -30, 12], [100, -10, 6]]) circ(x + dx, top + dy, r);
  // półki hub na pniu
  for (let k = 0; k < 4; k++) {
    const hy = top + 120 + 170 * k,
      d = k % 2 ? 1 : -1;
    ((ctx.fillStyle = glLmC(zp.hub[k % 3], s, 0.3)), ctx.beginPath(), ctx.ellipse(x + d * (sw / 2 + 10), hy, 26, 9, 0, Math.PI, 0), ctx.fill());
    ((ctx.fillStyle = glA(zp.hub[k % 3], 0.12 * (0.4 + s.glow))), circ(x + d * (sw / 2 + 10), hy - 4, 30));
  }
}
// grzybowy domek wiszący na linach pod skałą
function glLmHouse(x, y, s, zp) {
  const ry = y - 170;
  ((ctx.fillStyle = glLmC(zp.rock, s)), ctx.beginPath(), ctx.ellipse(x, ry, 110, 34, 0, 0, Math.PI), ctx.fill());
  ((ctx.fillStyle = glLmC(zp.grass, s)), rr(x - 112, ry - 10, 224, 14, 7), ctx.fill());
  ((ctx.strokeStyle = glLmC("#C79A62", s)), (ctx.lineWidth = 2.5), ctx.beginPath(), ctx.moveTo(x - 40, ry + 20), ctx.lineTo(x - 30, y + 10), ctx.moveTo(x + 40, ry + 20), ctx.lineTo(x + 30, y + 10), ctx.stroke());
  // domek: trzon jako ściana, kapelusz jako dach
  ((ctx.fillStyle = glLmC("#F3E6F2", s, 0.4)), rr(x - 34, y, 68, 76, 18), ctx.fill());
  ((ctx.fillStyle = glLmC(zp.capD, s)), ctx.beginPath(), ctx.ellipse(x, y + 6, 66, 18, 0, 0, Math.PI), ctx.fill());
  ((ctx.fillStyle = glLmC(zp.cap, s)), ctx.beginPath(), ctx.ellipse(x, y + 4, 66, 48, 0, Math.PI, 0), ctx.fill());
  const lit = 0.5 + 0.5 * s.glow;
  ((ctx.fillStyle = glA("#FFE08A", 0.18 * lit)), circ(x - 12, y + 40, 22));
  ((ctx.fillStyle = glMixAny("#FFE08A", s.fog, 0.2)), circ(x - 12, y + 40, 9), rr(x + 8, y + 46, 14, 24, 7), ctx.fill());
}
// skała z wodospadem świecących zarodników
function glLmFalls(x, y, s, zp) {
  const ry = y - 120;
  ((ctx.fillStyle = glA("#A8EEFF", 0.14 + 0.1 * s.glow)), rr(x - 22, ry, 44, 520, 22), ctx.fill());
  ((ctx.fillStyle = glA("#C9F6FF", 0.3 + 0.2 * s.glow)), rr(x - 8, ry, 16, 520, 8), ctx.fill());
  ctx.fillStyle = glA("#FFFFFF", 0.55);
  for (let k = 0; k < 14; k++) circ(x - 14 + ((k * 37) % 28), ry + ((k * 61 + T * 60) % 520), 1.8);
  ((ctx.fillStyle = glLmC(zp.rock, s)), ctx.beginPath(), ctx.moveTo(x - 120, ry), ctx.lineTo(x + 110, ry), ctx.lineTo(x + 60, ry + 70), ctx.lineTo(x - 10, ry + 46), ctx.lineTo(x - 70, ry + 84), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = glLmC(zp.grass, s)), rr(x - 124, ry - 12, 238, 16, 8), ctx.fill());
  ((ctx.fillStyle = glLmC(zp.capL, s, 0.3)), ell(x + 30, y + 400, 90, 18, 0));
}
// ruiny łuku z wielkim kryształem
function glLmRuin(x, y, s, zp) {
  const c = glLmC(zp.rockL, s);
  ((ctx.fillStyle = c), rr(x - 90, y - 160, 34, 300, 6), ctx.fill(), rr(x + 56, y - 100, 34, 240, 6), ctx.fill());
  ((ctx.strokeStyle = c), (ctx.lineWidth = 30), ctx.beginPath(), ctx.arc(x, y - 150, 73, Math.PI, 1.75 * Math.PI), ctx.stroke());
  ((ctx.fillStyle = glLmC(zp.grass, s)), rr(x - 130, y + 136, 260, 16, 8), ctx.fill());
  const cc = zp.hub[1];
  ((ctx.fillStyle = glA(cc, 0.14 + 0.18 * s.glow)), circ(x, y - 40, 60));
  ((ctx.fillStyle = glMixAny(cc, s.fog, 0.25)), ctx.beginPath(), ctx.moveTo(x, y - 120), ctx.lineTo(x + 26, y - 40), ctx.lineTo(x, y + 20), ctx.lineTo(x - 26, y - 40), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = glA("#FFFFFF", 0.4)), ctx.beginPath(), ctx.moveTo(x, y - 120), ctx.lineTo(x - 26, y - 40), ctx.lineTo(x - 6, y - 40), ctx.closePath(), ctx.fill());
}

// ---------- dodatki stref na ścianach ----------
function glWallZone(s) {
  const z = glZone(GL.fl);
  if (!z) return;
  const zp = glZPal(GL.fl),
    f = 0.8,
    off = -camY * f,
    lw = OX + 22,
    pl = 0.5 + 0.5 * Math.sin(2 * T);
  for (const side of [-1, 1]) {
    const ph = side > 0 ? 2 : 0;
    (ctx.save(), side > 0 && (ctx.translate(VW, 0), ctx.scale(-1, 1)));
    for (let k = Math.floor((-off - 80) / 90); k <= Math.floor((-off + VH + 80) / 90); k++) {
      const r = rng(4400 + 13 * k + (side > 0 ? 5 : 0));
      (r(), r());
      const y = off + 90 * k + 40 * r(),
        ex = glWallEdge(y, off, lw, ph);
      if (1 === z) {
        // ☠️ kapiąca trucizna
        const q = (T * 0.5 + r()) % 1;
        ((ctx.fillStyle = zp.grass), ell(ex - 2, y, 4, 3, 0), (ctx.fillStyle = glA(zp.grassL, 0.9 * (1 - q))), ell(ex + 1, y + 4 + 40 * q * q, 2, 3, 0));
      } else if (2 === z) {
        // 🪢 bujne pnącza z liśćmi
        const len = 30 + 40 * r(),
          sw = 3 * Math.sin(1.2 * T + k);
        ((ctx.strokeStyle = zp.vine), (ctx.lineWidth = 2), ctx.beginPath(), ctx.moveTo(ex - 4, y), ctx.quadraticCurveTo(ex + 4 + sw, y + len / 2, ex + 2 + 2 * sw, y + len), ctx.stroke());
        ctx.fillStyle = zp.leaf;
        for (let j = 8; j < len; j += 9) ell(ex + 1 + sw * (j / len) * 2 + (j % 18 ? 3 : -2), y + j, 4, 2, j % 18 ? 0.6 : -0.6);
      } else if (3 === z) {
        // ☁️ puchate chmurki na krawędzi
        ((ctx.fillStyle = "rgba(255,255,255,.55)"), circ(ex, y, 10 + 6 * r()), circ(ex + 8, y + 6, 7 + 4 * r()), circ(ex - 6, y + 8, 8));
      } else {
        // 💜 świecące żyłki grzybni w ścianie
        ((ctx.strokeStyle = glA(zp.vine, 0.35 + 0.4 * pl)), (ctx.lineWidth = 1.5), ctx.beginPath(), ctx.moveTo(ex - 2, y));
        let vx = ex - 2,
          vy = y;
        for (let j = 0; j < 3; j++) ((vx -= 8 + 10 * r()), (vy += (r() - 0.5) * 30), ctx.lineTo(vx, vy));
        (ctx.stroke(), (ctx.fillStyle = glA(zp.leaf, 0.25 + 0.3 * pl)), circ(vx, vy, 4));
      }
    }
    ctx.restore();
  }
}
