// 60_kosmos_logika.js — Kosmiczna orbita (BI=5): stan KM, generator odcinków (kmGen), lot myszki, orbita i proca,
// zderzenia, przelot o włos (combo), pył i sery, komety, wydarzenia, koniec lotu, sterowanie (kmDown/kmUp/kmKey/kmTap), kmMenuInfo
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Świat: x rośnie w prawo (KM.cam – lewa krawędź ekranu w świecie), y to od razu y ekranu (0…VH).
// Bramy trzymają środek luki jako ułamek VH (gc), żeby zmiana wysokości okna nie psuła trasy.
const KM = { obj: [], dust: [], items: [], comets: [], warns: [], btns: [], hats: [], fx: [], m: {} };

function kmR(a, b) {
  return a + Math.random() * (b - a);
}
function kmReset() {
  Object.assign(KM, {
    obj: [],
    dust: [],
    items: [],
    comets: [],
    warns: [],
    btns: [],
    hats: [],
    fx: [],
    m: { x: 120, y: 0.45 * VH, vx: 150, vy: 0, a: 0, inv: 0, thr: 0, shield: up("km_shield") ? 1 : 0 }, // ulepszenia wiewiórki (UPGS_B w 14)
    cam: 0,
    camMax: 0,
    t: 0,
    rt: 0,
    started: 0,
    over: 0,
    overT: 0,
    why: "",
    g: 0, // minione bramy
    gf: 0, // płynna liczba bram (do kolorów nieba)
    seg: 0, // wygenerowane odcinki
    gates: 0, // wygenerowane bramy
    nx: 520, // gdzie zaczyna się następny odcinek
    lastGc: 0.5,
    hearts: KM_HEARTS,
    ch: 0,
    dustN: 0,
    dustAll: 0,
    combo: 0,
    comboT: 0,
    bestCombo: 0,
    bonus: 0,
    grazes: 0,
    slings: 0,
    hold: 0,
    holdT: 0,
    orb: null,
    sling: 0,
    flash: 0,
    banner: null,
    newBest: 0,
    sec: 0,
    cometT: 7,
    ev: null,
    evNext: 14 + Math.floor(8 * Math.random()),
    whale: null,
    whaleT: 25 + 20 * Math.random(),
    // nowości (64–66): przyczyny trafień do raportu, ślad, kot-boss, przystanek i borsuk, duch, sklepik
    hitBy: {},
    trail: [],
    boss: null,
    st: null,
    vd: null,
    gh: [],
    ghT: 0,
    ghPass: 0,
    warp: 0,
    joyT: 0,
    perf: 0,
    hops: 0,
    slingAt: -9,
    lastOrbP: null,
    mag: up("km_mag") ? 1 : 0,
    orbX: up("km_orb") ? 1 : 0,
    spent: 0,
    flip: 0,
    fl: 1,
    tut: (KMS.slings || 0) < 5 ? 1 : 0,
  });
  parts = [];
}

// ---------- generator ----------
function kmSpeed() {
  const loop = Math.floor(KM.g / (KM_SECN * KM_SECT.length));
  return Math.min(250, 150 + 0.85 * Math.min(KM.g, 100) + 10 * loop);
}
function kmGap() {
  return Math.max(128, 192 - 0.55 * KM.gates);
}
function kmPickK(w) {
  let s = 0;
  for (const k in w) s += w[k];
  let r = Math.random() * s;
  for (const k in w) if ((r -= w[k]) < 0) return k;
  return "gate";
}
// następny środek luki: niedaleko poprzedniego, w środkowej części ekranu
function kmNextGc() {
  const g = Math.max(0.3, Math.min(0.7, KM.lastGc + kmR(-0.24, 0.24)));
  return (KM.lastGc = g);
}
// łuk pyłu od x0 do x1 na wysokości ułamka y (z lekkim wybrzuszeniem)
function kmDustArc(x0, x1, y0, y1, n, bend) {
  for (let i = 0; i < n; i++) {
    const u = n > 1 ? i / (n - 1) : 0.5;
    KM.dust.push({ x: x0 + (x1 - x0) * u, f: y0 + (y1 - y0) * u - (bend || 0) * Math.sin(Math.PI * u), got: 0, ph: 6 * Math.random() });
  }
}
function kmSeg() {
  const n = KM.seg++,
    x = KM.nx,
    sec = KM_SECT[kmSec(KM.gates)],
    loop = Math.floor(KM.gates / (KM_SECN * KM_SECT.length));
  // łagodny start: nowa osoba (mniej niż 5 proc w ogóle) dostaje dwie spokojne planety do nauki z podpowiedzią
  let k = KM.tut ? (n === 2 || n === 4 ? "planet" : n < 6 ? "gate" : kmPickK(sec.k)) : n < 3 ? "gate" : n === 3 ? "planet" : kmPickK(sec.k);
  loop > 0 && Math.random() < 0.25 && (k = kmPickK({ move: 2, laser: 1.5, junk: 1.2, hole: 0.8, portal: 0.8, flip: 0.8, swarm: 0.8, twin: 0.6 }));
  // bez dwóch takich samych „dużych” odcinków pod rząd
  KM.lastK === k && ("planet" === k || "hole" === k || "portal" === k || "flip" === k || "swarm" === k || "twin" === k) && (k = "gate");
  // przystanek ze sklepikiem (i czasem borsukiem) zaraz po pierwszej bramie każdego sektora
  KM.gates > 0 && KM.gates % KM_SECN === 0 && KM.stAt !== KM.gates && ((KM.stAt = KM.gates), (k = "station"));
  KM.lastK = k;
  let w = 250 + kmR(0, 40);
  if (KM_SEGX[k]) w = KM_SEGX[k](x, sec);
  else if ("gate" === k || "move" === k) {
    const gc = kmNextGc(),
      gh = kmGap() + ("move" === k ? 14 : 0),
      o = { k: "gate", x: x, w: 62, gc: gc, gc0: gc, gh: gh, st: sec.st, rocks: null, seed: 1 + Math.floor(1e5 * Math.random()), num: ++KM.gates, md: 1e9, passed: 0 };
    "move" === k && ((o.amp = Math.min(0.14, 0.62 - gc, gc - 0.36) + 0.04), (o.amp = Math.max(0.06, o.amp)), (o.sp = kmR(0.9, 1.5)), (o.ph = 6 * Math.random()), (o.mv = 1));
    o.rec = KMS.best > 0 && o.num === KMS.best;
    KM.obj.push(o);
    // pył przez lukę albo ser-księżyc
    Math.random() < 0.55 && kmDustArc(x - 70, x + 130, gc, gc, 6, 0);
    Math.random() < 0.09 && KM.items.push({ k: "moon", x: x + 29, f: gc, got: 0 });
  } else if ("laser" === k) {
    // wiązka na całą wysokość, mruga: ostrzeżenie → włączona → wyłączona
    KM.obj.push({ k: "laser", x: x + 20, per: kmR(2.1, 2.5), ph: 6 * Math.random(), num: ++KM.gates, passed: 0, md: 1e9 });
    kmDustArc(x - 40, x + 80, 0.5, 0.5, 4, 0);
    w = 220;
  } else if ("planet" === k) {
    const f = kmR(0.38, 0.62),
      r = kmR(24, 34),
      c = sec.pl[Math.floor(Math.random() * sec.pl.length)];
    KM.obj.push({ k: "planet", x: x + 90, f: f, r: r, c: c, ring: Math.random() < 0.4, seed: Math.floor(1e5 * Math.random()), spin: kmR(-0.4, 0.4), tut: KM.tut && n < 6 ? 1 : 0 });
    // pierścień pyłu na orbicie – nagroda za krążenie
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * 6.283;
      KM.dust.push({ x: x + 90 + Math.cos(a) * (r + 46), f: f + (Math.sin(a) * (r + 46)) / VH, got: 0, ph: i });
    }
    Math.random() < 0.3 && KM.items.push({ k: KM.hearts < KM_HEARTS && Math.random() < 0.5 ? "heart" : Math.random() < 0.5 ? "shield" : "moon", x: x + 90, f: f - (r + 74) / VH, got: 0 });
    w = 330;
  } else if ("junk" === k) {
    const f = kmR(0.36, 0.64);
    KM.obj.push({ k: "junk", x: x + 60, f: f, L: kmR(130, 170), a0: 6 * Math.random(), w: (Math.random() < 0.5 ? -1 : 1) * kmR(1, 1.6), st: sec.st, num: ++KM.gates, passed: 0, md: 1e9 });
    kmDustArc(x - 20, x + 140, f - 0.2, f - 0.2, 5, 0);
    w = 280;
  } else if ("portal" === k) {
    // brama z luką plus para portali: wejście przed bramą, wyjście za nią (skrót z premią)
    const gc = kmNextGc(),
      gh = kmGap(),
      pf = gc < 0.5 ? Math.min(0.78, gc + 0.27) : Math.max(0.22, gc - 0.27);
    KM.obj.push({ k: "gate", x: x + 110, w: 62, gc: gc, gc0: gc, gh: gh, st: sec.st, seed: 1 + Math.floor(1e5 * Math.random()), num: ++KM.gates, md: 1e9, passed: 0 });
    KM.obj.push({ k: "portal", x: x + 20, f: pf, x2: x + 250, f2: gc, used: 0 });
    w = 330;
  } else if ("hole" === k) {
    const f = kmR(0.4, 0.6);
    KM.obj.push({ k: "hole", x: x + 110, f: f, r: 20, used: 0 });
    kmDustArc(x, x + 220, f - 0.27, f - 0.27, 7, -0.05);
    kmDustArc(x, x + 220, f + 0.27, f + 0.27, 7, 0.05);
    w = 320;
  }
  KM.nx = x + w;
}
function kmGen() {
  for (; KM.nx < KM.cam + VW + 340;) kmSeg();
  const cut = KM.cam - 220;
  ((KM.obj = KM.obj.filter((o) => (o.x2 || o.x) + 160 > cut)), (KM.dust = KM.dust.filter((d) => !d.got && d.x > cut)), (KM.items = KM.items.filter((d) => !d.got && d.x > cut)));
}

// ---------- pomocnicze ----------
function kmGapY(o) {
  const c = o.mv ? o.gc0 + o.amp * Math.sin(KM.t * o.sp + o.ph) : o.gc0;
  o.gc = c;
  return [c * VH - o.gh / 2, c * VH + o.gh / 2];
}
// stan lasera: 0 – wyłączony, 1 – ostrzeżenie, 2 – włączony
function kmLaserSt(o) {
  const p = (KM.t + o.ph) % o.per;
  return p < 0.5 ? 1 : p < 1.3 ? 2 : 0;
}
function kmJunkEnds(o) {
  const a = o.a0 + KM.t * o.w,
    c = Math.cos(a) * o.L * 0.5,
    s = Math.sin(a) * o.L * 0.5,
    y = o.f * VH;
  return [o.x - c, y - s, o.x + c, y + s];
}
function kmSegDist(px, py, x0, y0, x1, y1) {
  const dx = x1 - x0,
    dy = y1 - y0,
    u = Math.max(0, Math.min(1, ((px - x0) * dx + (py - y0) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - x0 - u * dx, py - y0 - u * dy);
}
function kmFtx(s, x, y) {
  ftx.push({ x: x - KM.cam, y: y, t: 0, s: s });
}

// ---------- combo, trafienia, koniec ----------
function kmComboAdd(s, x, y) {
  ((KM.combo++, (KM.comboT = 3.5), (KM.bestCombo = Math.max(KM.bestCombo, KM.combo))), s && kmFtx(s + (KM.combo > 1 ? " ×" + KM.combo : ""), x, y - 24));
  kmSfx("combo", KM.combo);
}
function kmComboEnd() {
  if (KM.combo >= 3) {
    const b = Math.floor(KM.combo / 3);
    ((KM.bonus += b), (KM.ch += b), kmFtx(`Combo ${KM.combo}! +${b} sera`, KM.m.x, KM.m.y - 30), kmSfx("cheese2"));
  }
  ((KM.combo = 0), (KM.comboT = 0));
}
function kmHurt(dir, why) {
  const m = KM.m;
  if (m.inv > 0 || KM.over) return;
  why && (KM.hitBy[why] = (KM.hitBy[why] || 0) + 1);
  if (m.shield) {
    ((m.shield = 0), (m.inv = 1.2), (m.vy = 260 * (dir || -1)), burst(m.x, m.y, 16, "#9FE3F7", 160, 0, 0), kmSfx("shield"), buzz(20));
    return;
  }
  (KM.hearts--, (m.inv = 1.5), (m.vy = 280 * (dir || -1)), (KM.orb = null), (KM.sling = 0));
  (burst(m.x, m.y, 16, "#FF8A6A", 160, 0, 0), kmSfx("hurt"), buzz(35), (KM.flash = CALM ? 0.12 : 0.4), KM.combo && kmComboEnd());
  KM.hearts <= 0 && kmOver("hit");
}
function kmOver(why) {
  if (KM.over) return;
  ((KM.over = 1), kmComboEnd(), (KM.why = why), (KM.overT = 0), (KM.orb = null));
  (burst(KM.m.x, KM.m.y, 26, "#FFD45E", 200, 0, 0), burst(KM.m.x, KM.m.y, 14, "#FFFFFF", 140, 0, 0), sfx("die"), buzz(50));
  setTimeout(() => kmSfx("over"), 450);
  KM.g > KMS.best && kmGhostSave();
  ((KMS.runs = (KMS.runs || 0) + 1), KM.g > KMS.best && (KMS.best = KM.g), (KMS.combo = Math.max(KMS.combo || 0, KM.bestCombo)), (KMS.slings = (KMS.slings || 0) + KM.slings), kmSave());
  KM.ch > 0 && addCheese(KM.ch);
  (rapKm(why), qEvt("kmgate", KM.g));
}
function kmRestart() {
  (kmReset(), (playT = T));
}
function kmToMenu() {
  (kmReset(), openMenu("start"));
}
// czapki za rekord bram
function kmMilestone(n) {
  for (const h of KM_HATS)
    if (n === h.f && HD[h.id] && !HS.disc[h.id]) {
      (giveHat(h.id), KM.hats.push(h.id), (P.blush = 3), (P.blushK = 0.7));
      ((KM.banner = { s: "🎩 " + HD[h.id].n, sub: "nowa czapka za " + h.f + " bram!", t: 0 }), kmSfx("record"), buzz(30));
    }
}
function kmPass(o) {
  o.passed = 1;
  KM.g++;
  KM.lastPassX = KM.m.x;
  const n = KM.g,
    s = kmSec(n);
  s !== KM.sec && n % KM_SECN === 0 && ((KM.sec = s), (KM.banner = { s: KM_SECT[s].ico + " " + KM_SECT[s].n, sub: n >= KM_SECN * KM_SECT.length ? "znów od początku – szybciej!" : "nowy sektor · brama " + n, t: 0 }), (KM.warp = 1.4), kmSfx("sector"), buzz(20));
  kmMilestone(n);
  !KM.newBest && KMS.best > 0 && n > KMS.best && ((KM.newBest = 1), kmFtx("Nowy rekord!", KM.m.x, KM.m.y - 40), kmSfx("record"));
  n % 10 === 0 && kmSfx("ten");
  kmSfx("pass");
  // przelot o włos
  o.md < 13 && o.md >= 0 && KM.m.inv <= 0 && (KM.grazes++, qEvt("kmgraze", 1), kmComboAdd("O włos!", KM.m.x, KM.m.y), (KM.dustN += 2), (KM.dustAll += 2), kmDustCh(), burst(KM.m.x, KM.m.y, 8, "#FFF3A8", 120, 0, 0));
}
function kmDustCh() {
  for (; KM.dustN >= KM_DUST_CH;) ((KM.dustN -= KM_DUST_CH), KM.ch++, kmFtx("+1 ser", KM.m.x, KM.m.y - 30), sfx("cheese"));
}

// ---------- sterowanie ----------
function kmPress() {
  if (KM.over) return;
  (KM.hold = 1), (KM.holdT = 0);
  if (!KM.started) ((KM.started = 1), kmSfx("start"));
  // przy planecie: zaczep linę, inaczej podskok w górę
  kmTryOrbit(1) || kmThrust();
}
function kmRelease() {
  ((KM.hold = 0), KM.orb && kmSling());
}
function kmThrust() {
  const m = KM.m;
  ((m.vy = KM.flip ? -KM_JV : KM_JV), (m.thr = 0.22), kmSfx("thrust"));
  CALM || parts.push({ x: m.x - 12, y: m.y + 10, vx: -50, vy: 80, life: 0.3, max: 0.3, c: "#C8D4FF", r: 3.5, g: 0 }, { x: m.x - 8, y: m.y + 6, vx: -80, vy: 40, life: 0.25, max: 0.25, c: "#E6ECFF", r: 2.5, g: 0 });
}
function kmDown(x, y) {
  if (KM.over) return void kmTap(x, y);
  if (kmVendHit(x, y)) return;
  kmPress();
}
function kmUp() {
  KM.hold && kmRelease();
}
function kmClear() {
  KM.hold && kmRelease();
}
// zwraca 1, gdy klawisz obsłużony
function kmKey(e, down) {
  const c = e.code,
    j = "Space" === c || "ArrowUp" === c || "KeyW" === c || "Enter" === c;
  if (!down) return void (j && KM.hold && kmRelease());
  if (KM.over) {
    if (KM.overT < 0.9) return 1;
    return "Enter" === c || "Space" === c ? (e.preventDefault(), kmRestart(), 1) : "Escape" === c || "KeyM" === c ? (e.preventDefault(), kmToMenu(), 1) : 1;
  }
  if ("KeyE" === c && kmVendReady()) return (e.preventDefault(), kmVendDeal(), 1);
  if (j) return (e.preventDefault(), e.repeat || KM.hold || kmPress(), 1);
  return 0;
}
function kmTap(x, y) {
  if (KM.overT < 0.9) return;
  for (const b of KM.btns) if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) return void b.fn();
}

// ---------- orbita i proca ----------
function kmTryOrbit(press) {
  const m = KM.m;
  if (KM.orb) return 1;
  let best = null,
    bd = 1e9;
  for (const o of KM.obj) {
    if ("planet" !== o.k) continue;
    const d = Math.hypot(m.x - o.x, m.y - o.f * VH);
    d < o.r + (o.fld || KM_FIELD + 12 * KM.orbX) && d < bd && ((best = o), (bd = d));
  }
  if (!best) return 0;
  // przeskok: szybko z jednej orbity na inną (np. z planety na jej księżyc)
  KM.t - KM.slingAt < 1.4 && KM.lastOrbP && KM.lastOrbP !== best && (KM.hops++, kmComboAdd("Przeskok!", m.x, m.y), (KM.joyT = 0.8));
  KM.lastOrbP = best;
  const py = best.f * VH,
    rx = m.x - best.x,
    ry = m.y - py,
    cr = rx * m.vy - ry * m.vx,
    dir = cr === 0 ? 1 : Math.sign(cr),
    r = Math.max(best.r + 20, bd),
    sp = Math.max(260, Math.min(420, Math.hypot(m.vx, m.vy)));
  // promień orbity płynnie dochodzi do rt (bez przeskoku myszki)
  KM.orb = { p: best, r: r, rt: Math.max(best.r + 26, Math.min(best.r + 60, bd)), a: Math.atan2(ry, rx), w: (dir * sp) / r, t: 0 };
  (kmSfx("latch"), tip("km_orbit", "Trzymaj palec – myszka krąży wokół planety. Puść, żeby wystrzelić jak z procy!"));
  return 1;
}
function kmSling() {
  const o = KM.orb,
    m = KM.m;
  if (!o) return;
  const perf = o.t > 0.4 && kmAim().perf;
  KM.orb = null;
  const [vx, vy] = kmSlingV(o);
  ((m.vx = vx), (m.vy = vy), (KM.sling = 0.55), (m.thr = 0.3), (KM.slingAt = KM.t));
  (kmSfx("sling"), burst(m.x, m.y, 10, KM_SECT[KM.sec].glow, 140, 0, 0));
  o.t > 0.6 && (KM.slings++, kmComboAdd("Proca!", m.x, m.y), qEvt("kmsling", 1));
  perf && kmPerfect();
}

// ---------- główna aktualizacja ----------
function updateKM(t) {
  for (const l of ftx) l.t += t;
  for (; ftx.length && ftx[0].t > 1.2;) ftx.shift();
  if (menuOpen || popupOpen) return;
  ((KM.t += t), (parts = parts.filter((l) => (l.life -= t) > 0)));
  for (const l of parts) ((l.vy += l.g * t), (l.x += l.vx * t), (l.y += l.vy * t));
  (KM.flash > 0 && (KM.flash -= t), KM.banner && (KM.banner.t += t) > 3 && (KM.banner = null));
  KM.gf += (KM.g - KM.gf) * Math.min(1, 1.5 * t);
  kmWhaleUpd(t);
  KM.warp > 0 && (KM.warp -= t);
  if (KM.over) return void (KM.overT += t);
  const m = KM.m;
  if (!KM.started) {
    // przed startem: myszka unosi się w miejscu, kamera stoi
    ((m.y = 0.45 * VH + 8 * Math.sin(2.4 * KM.t)), (m.vy = 20 * Math.cos(2.4 * KM.t)), (m.x = KM.cam + 0.3 * VW), kmGen());
    return;
  }
  KM.rt += t;
  KM.hold && (KM.holdT += t);
  (KM.joyT > 0 && (KM.joyT -= t), kmNewUpd(t));
  (m.inv > 0 && (m.inv -= t), m.thr > 0 && (m.thr -= t));
  const cruise = kmSpeed();
  if (KM.orb) {
    const o = KM.orb;
    o.t += t;
    const v = o.w * o.r;
    ((o.r += (o.rt - o.r) * Math.min(1, 4 * t)), (o.w = v / o.r), (o.a += o.w * t));
    const nx = o.p.x + Math.cos(o.a) * o.r,
      ny = o.p.f * VH + Math.sin(o.a) * o.r;
    ((m.vx = (nx - m.x) / t), (m.vy = (ny - m.y) / t), (m.x = nx), (m.y = ny));
    (o.t > KM_ORB_MAX + KM.orbX && kmSling(), KM.orb && (ny < 14 || ny > VH - 22) && kmSling());
  } else {
    KM.hold && KM.holdT > 0.12 && kmTryOrbit(0);
    if (!KM.orb) {
      let ax = 0,
        ay = KM_G * (KM.sling > 0 ? 0.35 : 1) * (KM.flip ? -1 : 1);
      // przyciąganie planet i czarnych dziur
      for (const o of KM.obj) {
        if ("planet" !== o.k && "hole" !== o.k) continue;
        const dx = o.x - m.x,
          dy = o.f * VH - m.y,
          d = Math.hypot(dx, dy),
          R = "hole" === o.k ? 190 : o.r + (o.fld || KM_FIELD);
        if (d > R || d < 1) continue;
        const f = "hole" === o.k ? Math.min(1500, 60000 / Math.max(900, d * d) * 40) : 260 * (1 - d / R);
        ((ax += (f * dx) / d), (ay += (f * dy) / d));
      }
      kmEvForce && ((ay += kmEvForce()), (ax += kmEvWindX()));
      ((m.vy = Math.max(-KM_VMAX, Math.min(KM_VMAX, m.vy + ay * t))), (m.vx += ax * t));
      // prędkość pozioma wraca do tempa lotu
      KM.sling > 0 ? (KM.sling -= t) : (m.vx += (cruise - m.vx) * Math.min(1, 1.6 * t));
      ((m.x += m.vx * t), (m.y += m.vy * t));
    }
  }
  m.a += (Math.max(-0.6, Math.min(0.8, Math.atan2(m.vy, Math.max(60, Math.abs(m.vx))) * 0.9)) - m.a) * Math.min(1, 10 * t);
  // krawędzie: u góry miękko, na dole gorąca atmosfera olbrzyma
  m.y < 8 && ((m.y = 8), (m.vy = Math.max(m.vy, 40)));
  m.y > VH - 26 && (kmHurt(-1, "floor"), (m.y = Math.min(m.y, VH - 26)), (m.vy = Math.min(m.vy, -420)), tip("km_floor", "Burzowe chmury na dole parzą – nie opadaj tak nisko!"));
  // kamera
  const tgt = m.x - 0.3 * VW;
  ((KM.cam += (tgt - KM.cam) * Math.min(1, 5 * t)), (KM.cam = Math.max(KM.cam, KM.camMax - 160)), (KM.camMax = Math.max(KM.camMax, KM.cam)));
  m.x < KM.cam + 14 && ((m.x = KM.cam + 14), (m.vx = Math.max(m.vx, 60)));
  kmCollide(t);
  if (KM.over) return;
  kmPickups(t);
  kmComets(t);
  kmEvUpd(t);
  kmBossUpd(t);
  kmGhostRec(t);
  KM.comboT > 0 && (KM.comboT -= t) <= 0 && kmComboEnd();
  kmGen();
}

function kmCollide(t) {
  const m = KM.m,
    R = KM_R;
  for (const o of KM.obj) {
    if ("gate" === o.k) {
      const [a, b] = kmGapY(o);
      if (m.x + R > o.x && m.x - R < o.x + o.w) {
        o.md = Math.min(o.md, m.y - R - a, b - (m.y + R));
        (m.y - R + 3 < a || m.y + R - 3 > b) && (kmHurt(m.y < (a + b) / 2 ? 1 : -1, "gate"), (o.md = -1));
      }
      !o.passed && m.x > o.x + o.w && kmPass(o);
    } else if ("laser" === o.k) {
      const s = kmLaserSt(o);
      Math.abs(m.x - o.x) < 7 + R && (2 === s ? (kmHurt(m.vy > 0 ? -1 : 1, "laser"), (o.md = -1)) : (o.md = Math.min(o.md, 1 === s ? 6 : 20)));
      const near = Math.abs(o.x - m.x) < 0.75 * VW;
      2 === s && !o.on && near && kmSfx("laser");
      ((o.on = 2 === s), near && tip("km_laser", "Laser satelity mruga – przeleć, gdy zgaśnie. Cienka kreska = zaraz się włączy!"));
      !o.passed && m.x > o.x + 8 && kmPass(o);
    } else if ("junk" === o.k) {
      const [x0, y0, x1, y1] = kmJunkEnds(o),
        d = kmSegDist(m.x, m.y, x0, y0, x1, y1);
      Math.abs(m.x - o.x) < o.L && (o.md = Math.min(o.md, d - R - 11));
      d < R + 11 && (kmHurt(m.y < o.f * VH ? -1 : 1, "junk"), (o.md = -1));
      !o.passed && m.x > o.x + o.L / 2 && kmPass(o);
    } else if ("planet" === o.k) {
      if (KM.orb && KM.orb.p === o) continue;
      const d = Math.hypot(m.x - o.x, m.y - o.f * VH);
      d < o.r + R - 4 && kmHurt(m.y < o.f * VH ? -1 : 1, "planet");
      d < o.r + (o.fld || KM_FIELD) && !KM.hold && tip("km_field", "Przytrzymaj palec przy planecie, a myszka złapie orbitę!");
    } else if ("hole" === o.k) {
      const d = Math.hypot(m.x - o.x, m.y - o.f * VH);
      d < o.r + R && (kmHurt(m.y < o.f * VH ? -1 : 1, "hole"), (m.vx = 380), (o.used = 1));
      d < 190 && tip("km_hole", "Czarna dziura wciąga! Przeleć blisko, ale nie wpadnij – dostaniesz wyrzut.");
      !o.used && d < 78 && (o.near = 1);
      !o.used && o.near && m.x > o.x + 40 && ((o.used = 1), (KM.sling = 0.5), (m.vx = 420), kmComboAdd("Wyrzut!", m.x, m.y), (KM.dustN += 3), (KM.dustAll += 3), kmDustCh(), kmSfx("sling"));
    } else if ("portal" === o.k && !o.used) {
      if (Math.hypot(m.x - o.x, m.y - o.f * VH) < 26) {
        ((o.used = 1), burst(m.x, m.y, 14, "#C9A0F0", 140, 0, 0), (m.x = o.x2), (m.y = o.f2 * VH), (m.vy = -60), (KM.orb = null));
        (burst(m.x, m.y, 14, "#7FF0E8", 140, 0, 0), kmSfx("portal"), kmComboAdd("Portal!", m.x, m.y), (KM.dustN += 3), (KM.dustAll += 3), kmDustCh());
        // brama, nad którą przeskoczył portal, liczy się jako minięta
        for (const g of KM.obj) "gate" === g.k && !g.passed && g.x < m.x && kmPass(g);
      } else Math.abs(m.x - o.x) < 140 && tip("km_portal", "Portal! Wleć w niego – wyrzuci cię za bramą.");
    } else KM_COLX[o.k] && KM_COLX[o.k](o, t);
  }
}

function kmPickups(t) {
  const m = KM.m;
  for (const d of KM.dust) {
    if (d.got) continue;
    KM.mag && kmMagnet(d, t);
    const y = d.f * VH;
    if (Math.abs(d.x - m.x) < 15 && Math.abs(y - m.y) < 15) {
      ((d.got = 1), KM.dustN++, KM.dustAll++, kmSfx("dust", KM.dustN), kmDustCh(), qEvt("kmdust", 1), CALM || burst(d.x, y, 4, "#FFF3A8", 70, 0, 0));
    }
  }
  for (const it of KM.items) {
    if (it.got) continue;
    const y = it.f * VH;
    if (Math.hypot(it.x - m.x, y - m.y) > 22) continue;
    it.got = 1;
    "moon" === it.k
      ? ((KM.ch += 2), kmFtx("Złoty ser! +2 sera", m.x, m.y - 30), sfx("cheese"), burst(it.x, y, 14, "#FFE27A", 140, 0, 0), (P.joy = 0.45))
      : "heart" === it.k
        ? ((KM.hearts = Math.min(KM_HEARTS, KM.hearts + 1)), kmFtx("+1 serce", m.x, m.y - 30), kmSfx("heart"))
        : ((m.shield = 1), kmFtx("Tarcza!", m.x, m.y - 30), kmSfx("shieldOn"));
  }
}

// komety: od sektora 1 (Pas asteroid) – ostrzeżenie przy prawej krawędzi, potem przelot przez ekran
function kmComets(t) {
  const m = KM.m;
  if ((KM.g >= KM_SECN || (KM.ev && "rain" === KM.ev.k)) && !KM.boss && !kmInStation() && (KM.cometT -= t) <= 0) {
    const rain = KM.ev && "rain" === KM.ev.k;
    ((KM.cometT = rain ? kmR(0.7, 1.3) : kmR(5, 9)), KM.warns.push({ f: kmR(0.18, 0.82), t: 1.1, sm: rain }));
  }
  for (const w of KM.warns)
    (w.t -= t) <= 0 &&
      (KM.comets.push({ x: KM.cam + VW + 40, y: w.f * VH, vx: -(w.sm ? 300 : 360), vy: kmR(-30, 30), r: w.sm ? 9 : 13, rot: 0 }), kmSfx("comet"), tip("km_comet", "Kometa! Czerwony znak po prawej pokazuje, gdzie przeleci."));
  KM.warns = KM.warns.filter((w) => w.t > 0);
  for (const c of KM.comets) {
    ((c.x += c.vx * t), (c.y += c.vy * t), (c.rot += 3 * t));
    Math.hypot(c.x - m.x, c.y - m.y) < c.r + KM_R && !c.hit && ((c.hit = 1), kmHurt(m.y < c.y ? -1 : 1, "comet"));
  }
  KM.comets = KM.comets.filter((c) => c.x > KM.cam - 80);
}

// wydarzenia co kilkanaście bram: deszcz meteorów, burza słoneczna (wiatr w pionie), zaćmienie (ciemno, świeci hełm)
const KM_EVS = { rain: "☄️ Deszcz meteorów", storm: "🌞 Burza słoneczna", dark: "🌑 Zaćmienie" };
function kmEvUpd(t) {
  if (KM.ev) {
    ((KM.ev.t += t), KM.ev.t > KM.ev.d && (KM.ev = null));
  } else if (KM.g >= KM.evNext && !KM.boss) {
    const pool = ["storm", "dark"];
    KM.g >= KM_SECN && pool.push("rain", "rain");
    const k = pool.filter((p) => p !== KM.evLast)[Math.floor(Math.random() * (pool.length - 1))] || "storm";
    ((KM.ev = { k: k, t: 0, d: "rain" === k ? 9 : 10, ph: 6 * Math.random() }), (KM.evLast = k), (KM.evNext = KM.g + 16 + Math.floor(10 * Math.random())));
    ((KM.banner = { s: KM_EVS[k], sub: "rain" === k ? "uważaj na komety!" : "storm" === k ? "silny wiatr szarpie na wszystkie strony!" : "ciemność – świeci tylko twój hełm", t: 0 }), kmSfx("ev"));
  }
}
function kmEvForce() {
  if (!KM.ev || "storm" !== KM.ev.k) return 0;
  const u = Math.min(1, KM.ev.t / 1.2, (KM.ev.d - KM.ev.t) / 1.2);
  const e = KM.ev;
  // główny wiatr (prawie połowa grawitacji) + krótkie podmuchy
  return 800 * u * (0.75 * Math.sin(1.6 * e.t + e.ph) + 0.2 * Math.sin(4.3 * e.t + 2 * e.ph)); // siła sprawdzona symulacją (zob. CLAUDE.md)
}
// burza: wiatr także w poziomie – raz popycha do przodu, raz hamuje
function kmEvWindX() {
  if (!KM.ev || "storm" !== KM.ev.k) return 0;
  const u = Math.min(1, KM.ev.t / 1.2, (KM.ev.d - KM.ev.t) / 1.2);
  return 200 * u * Math.sin(0.9 * KM.ev.t + 1.7 * KM.ev.ph);
}

// kosmiczny wieloryb w tle: co jakiś czas przepływa (tylko ozdoba)
function kmWhaleUpd(t) {
  if (KM.whale) ((KM.whale.x -= 26 * t), KM.whale.x < -300 && (KM.whale = null));
  else if (KM.started && (KM.whaleT -= t) <= 0) ((KM.whaleT = 50 + 40 * Math.random()), (KM.whale = { x: VW + 260, f: kmR(0.2, 0.55), s: kmR(0.8, 1.15) }), kmSfx("whale"));
}

// ---------- menu ----------
function kmMenuInfo() {
  for (const id of ["chalWrap", "rstWrap", "bMist", "modesIntro"]) $(id) && ($(id).style.display = "none");
  $("modesTD") && ($("modesTD").style.display = "");
  $("minfo").innerHTML =
    `<span class="tag">🏆 ${KMS.best} bram</span>` +
    (KMS.combo ? `<span class="tag">🔗 combo ${KMS.combo}</span>` : "") +
    (KMS.slings ? `<span class="tag">🪐 ${KMS.slings} proc</span>` : "") +
    (KMS.cats ? `<span class="tag">😼 ${KMS.cats}× ucieczka</span>` : "") +
    `<span class="tag">${ICO.hat}${discCount()}/${HATN}</span>`;
  menuSecSet(
    "Sektory kosmosu",
    KM_SECT.map((s, i) => {
      const f = i * KM_SECN;
      return `<div class="srow${KMS.best >= f && f > 0 ? " ok" : ""}"><span>${s.ico}</span>${s.n}<b>${f ? "od " + f : "start"}</b></div>`;
    }).join("") + `<div class="srow${KMS.best >= KM_SECN * KM_SECT.length ? " ok" : ""}"><span>🔁</span>od nowa, szybciej<b>${KM_SECN * KM_SECT.length}</b></div>`,
  );
  menuHats(KM_HATS.map((h) => h.id));
  $("mPackSub").textContent = "sera w plecaku";
  $("mkeys").innerHTML = isTouch
    ? "Dotknij – podskok w górę · przytrzymaj przy planecie – orbita, puść – proca"
    : "Spacja, ↑ lub W – podskok (przytrzymaj przy planecie – orbita, puść – proca)<br>E – handel z borsukiem · Esc lub P – menu · Enter – jeszcze raz";
}
5 === BI && kmReset();
