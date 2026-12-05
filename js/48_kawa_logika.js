// 48_kawa_logika.js — Kraina kawy: stan KW, start etapu, fale i szyki, ruch i strzały stworków, statek i broń,
// zbieranie ziaren i bonusów, trafienia, moc „Wybuch espresso”, koniec etapu i nagrody (updateKW).
// Bossowie (ruch i ataki) są w 48b_kawa_bossowie.js, rysowanie w 49*_kawa_*.js.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// KW.mode: "select" wybór etapu, "play" trwa etap, "win" / "lose" ekran końca.
let KW = { mode: "select" };
const KWK = { l: 0, r: 0, u: 0, d: 0 }; // wciśnięte klawisze ruchu

// ---------- pomocnicze ----------
function kwR(a, b) {
  return a + (b - a) * Math.random();
}
// punkt na krzywej Béziera trzeciego stopnia (p – cztery punkty [x, y])
function kwBez(p, u) {
  const v = 1 - u,
    a = v * v * v,
    b = 3 * v * v * u,
    c = 3 * v * u * u,
    d = u * u * u;
  return [a * p[0][0] + b * p[1][0] + c * p[2][0] + d * p[3][0], a * p[0][1] + b * p[1][1] + c * p[2][1] + d * p[3][1]];
}
function kwEase(u) {
  return u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u);
}
function kwText(x, y, s, c) {
  KW.txt.push({ x, y, s, c: c || KWC.uiT, t: 0 });
}
// cząsteczki: cols – lista kolorów, k – rodzaj (dot, star, steam)
function kwBurst(x, y, n, cols, spd, k) {
  CALM && (n = Math.ceil(n / 2));
  for (let i = 0; i < n; i++) {
    const a = 6.283 * Math.random(),
      v = spd * (0.35 + 0.65 * Math.random());
    KW.fx.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0.45 + 0.4 * Math.random(), max: 0.85, c: cols[i % cols.length], r: 1.6 + 2.4 * Math.random(), k: k || "dot", rot: a });
  }
}
function kwRing(x, y, c, max, r) {
  KW.rings.push({ x, y, c, t: 0, max: max || 0.5, r: r || 60 });
}

// ---------- start, wybór etapu ----------
// o.hard – tryb Podwójne espresso (mnożniki KW_HARD), o.boss – start od razu od bossa (po porażce przy bossie)
function kwStart(i, o) {
  o = o || {};
  const base = KW_STAGES[i],
    hard = !!o.hard,
    st = hard ? Object.assign({}, base, { hp: base.hp * KW_HARD.hp, fire: base.fire * KW_HARD.fire, dive: base.dive * KW_HARD.dive }) : base;
  KW = {
    mode: "play",
    lv: i,
    hard,
    fromBoss: !!o.boss, // start od bossa: bez gwiazdki „bez utraty serca”
    st,
    pal: KW_PAL[st.pal],
    t: 0,
    rt: 0,
    wave: 0,
    waveT: 1.8, // odliczanie do następnej fali
    pl: { x: VW / 2, y: VH - 160, tx: VW / 2, ty: VH - 160, hp: KW_HP, lv: up("kw_gun") ? 2 : 1, inv: 0, shield: up("kw_shield") ? 1 : 0, sugar: 0, dbl: 0, mill: 0, turbo: 0, fireT: 0.4, tilt: 0, vx: 0 },
    beans: 0, // ziarna do następnego poziomu broni
    maxB: 0, // ziarna zebrane na najwyższym poziomie (co KW_MAXBEANS = ser)
    ch: 0, // ser zebrany w tym etapie
    pow: KW_POW0 + (up("kw_pow") ? 1 : 0), // ulepszenia wiewiórki (UPGS_B w 14)
    pow0: KW_POW0 + (up("kw_pow") ? 1 : 0),
    lost: 0, // stracone serca
    kills: 0,
    en: [],
    pend: [],
    shots: [],
    bul: [],
    picks: [],
    drops: [], // karmelowe krople z 4. fali
    jets: [], // strumienie espresso bossa
    fx: [],
    txt: [],
    rings: [],
    boss: null,
    banner: null,
    rain: 0,
    goldN: 0,
    goldT: 0,
    carry: 0,
    rowY: 0,
    diveT: 3,
    scroll: 0,
    shake: 0,
    flash: 0,
    joy: 0,
    fear: 0,
    drag: null,
    res: null,
    endT: 0,
  };
  o.boss && ((KW.wave = KW_WAVES - 1), (KW.waveT = 1.2), (KW.pl.lv = Math.min(KW_LVMAX, Math.max(3, o.lv || 0))));
  for (const k in KWK) KWK[k] = 0;
  kwSideReset();
  kwTrailReset();
  kwBgLoad(i);
  kwVendPlan(); // statek borsuka-handlarza (54)
  rapKw("start");
}
function kwToSelect() {
  KW.mode === "play" && rapKw("quit");
  KW = { mode: "select" };
}

// ---------- fale ----------
function kwNextWave() {
  const w = ++KW.wave;
  KW.rowY = 0;
  KW.wrap = 0;
  KW.carry = 1;
  if (w === KW_WAVES) {
    const B = KW_BOSS[KW.st.boss];
    KW.banner = { s: B.n, sub: "Boss! Uważaj na jego ataki", t: 0, boss: 1 };
    kwBossStart(KW.st.boss);
    kwSfx("boss");
    return;
  }
  const def = KW_WDEF[KW.lv][w - 1] || KW_WDEF[KW.lv][0];
  for (const g of def) KW.pend.push({ g, t: g[5] + 0.9 });
  let sub = "";
  w === KW_RAIN && ((KW.rain = 10), (sub = "Karmelowy deszcz – omijaj krople!"));
  w === KW_GOLD && ((KW.goldN = 9), (KW.goldT = 1.4), (sub = "Złote ziarna! Zestrzel je – każde to ser"));
  KW.banner = { s: "Fala " + w + "/" + KW_WAVES, sub, t: 0 };
  kwSfx("wave");
}
// miejsca w szyku (środek ekranu, od góry). Każda grupa zajmuje kolejne rzędy (KW.rowY).
function kwSlots(form, rows, cols) {
  // po zawinięciu (rowY za nisko) nowa grupa wchodzi między wcześniejsze rzędy i jest przesunięta o pół kolumny
  const cx = VW / 2 + (KW.wrap ? 13 * KW.wrap : 0),
    top = 116 + KW.rowY,
    dx = Math.min(54, (VW - 70) / Math.max(1, cols - 1 || 1)),
    dy = 46,
    out = [];
  if ("two" === form) {
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const off = VW * 0.2 + c * 46;
        (out.push({ x: cx - off, y: top + r * dy }), out.push({ x: cx + off, y: top + r * dy }));
      }
    KW.rowY += rows * dy;
  } else if ("v" === form || "arc" === form) {
    const mid = (cols - 1) / 2;
    for (let c = 0; c < cols; c++) {
      const q = mid ? (c - mid) / mid : 0;
      out.push({ x: cx + (c - mid) * dx, y: top + ("v" === form ? (1 - Math.abs(q)) * 34 : (1 - q * q) * 26) });
    }
    KW.rowY += dy + 30;
  } else {
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out.push({ x: cx + (c - (cols - 1) / 2) * dx, y: top + r * dy });
    KW.rowY += rows * dy;
  }
  KW.rowY > VH * 0.36 && ((KW.wrap = KW.wrap ? -KW.wrap : 1), (KW.rowY = 23));
  return out;
}
function kwMakeEn(k, x, y) {
  const d = KW_EN[k],
    hp = Math.max(1, Math.round(d.hp * KW.st.hp * (1 + 0.06 * (KW.wave - 1))));
  return { k, x, y, hp, max: hp, st: "wait", t: 0, tw: 0, pt: 0, pd: 1.6, ph: 6.283 * Math.random(), hit: 0, al: 1, ft: d.fr ? kwR(1.2, d.fr) : 0, v: Math.random() < 0.25 ? KW.st.mix : KW.st.pal, sx: x, sy: y, vx: 0, vy: 0, spin: 0 };
}
function kwSpawnGroup(g) {
  const [k, form, rows, cols, ent] = g;
  if ("anyz" === k) {
    // gwiazdki anyżu: lecą od razu w dół, wirując, lekko w stronę statku
    for (let i = 0; i < cols; i++) {
      const e = kwMakeEn(k, VW * (0.18 + (0.64 * i) / Math.max(1, cols - 1)), -30);
      ((e.st = "wait"), (e.tw = 0.45 * i), (e.free = 1), (e.vy = 150 + 15 * KW.lv), (e.vx = 0));
      KW.en.push(e);
    }
    return;
  }
  const sl = kwSlots(form, rows, cols),
    cx = VW / 2;
  sl.forEach((s, i) => {
    const e = kwMakeEn(k, s.x, s.y),
      side = "L" === ent ? -1 : "R" === ent ? 1 : s.x < cx ? -1 : 1;
    e.tw = 0.13 * i;
    "T" === ent
      ? (e.path = [[s.x + 70 * side, -50], [s.x + 40 * side, 40], [s.x, s.y - 60], null])
      : "S" === ent
        ? (e.path = [[side < 0 ? -40 : VW + 40, 70], [VW * (side < 0 ? 0.75 : 0.25), VH * 0.62], [VW * (side < 0 ? 0.1 : 0.9), VH * 0.3], null])
        : (e.path = [[side < 0 ? -40 : VW + 40, s.y + 150], [VW * (side < 0 ? 0.35 : 0.65), VH * 0.58], [s.x - 70 * side, s.y + 110], null]);
    ((e.x = e.path[0][0]), (e.y = e.path[0][1]));
    KW.carry && i === sl.length - 1 && ((e.carry = 1), (KW.carry = 0));
    KW.en.push(e);
  });
}
// pozycja w szyku z kołysaniem całej formacji
function kwSlot(e) {
  return [e.sx + 20 * Math.sin(0.55 * KW.t), e.sy + 4 * Math.sin(1.6 * KW.t + e.ph)];
}
function kwActive(e) {
  return !e.dead && !e.gone && "wait" !== e.st;
}
function kwWaveLeft() {
  return KW.pend.length + KW.en.filter((e) => !e.dead && !e.gone).length + KW.drops.length + (KW.rain > 0 ? 1 : 0) + KW.goldN + (KW.boss ? 1 : 0);
}

// ---------- stworki ----------
function kwEnUpd(e, dt) {
  const d = KW_EN[e.k];
  ((e.t += dt), (e.hit = Math.max(0, e.hit - dt)));
  if ("wait" === e.st) {
    if ((e.tw -= dt) > 0) return;
    e.st = e.free ? "free" : "in";
    e.pt = 0;
  }
  if ("in" === e.st || "ret" === e.st) {
    e.pt += dt / e.pd;
    const p = e.path.slice();
    p[3] = kwSlot(e);
    [e.x, e.y] = kwBez(p, kwEase(Math.min(1, e.pt)));
    e.pt >= 1 && (e.st = "form");
  } else if ("form" === e.st) {
    let [x, y] = kwSlot(e);
    "orbit" === d.mv
      ? ((x += 15 * Math.cos(2 * e.t + e.ph)), (y += 10 * Math.sin(2 * e.t + e.ph)))
      : "sine" === d.mv
        ? ((x += 24 * Math.sin(2.3 * e.t + e.ph)), (y += 8 * Math.sin(4.6 * e.t)))
        : "fade" === d.mv && (x += 10 * Math.sin(1.2 * e.t + e.ph));
    ((e.x += (x - e.x) * Math.min(1, 8 * dt)), (e.y += (y - e.y) * Math.min(1, 8 * dt)));
  } else if ("dive" === e.st) {
    e.pt += dt / e.pd;
    [e.x, e.y] = kwBez(e.path, Math.min(1, e.pt));
    if (e.pt >= 1) {
      const [sx] = kwSlot(e);
      ((e.st = "ret"), (e.pt = 0), (e.pd = 1.2), (e.path = [[sx, -40], [sx, -10], [sx, e.sy - 40], null]), (e.x = sx), (e.y = -40));
    }
  } else if ("free" === e.st) {
    if (e.k !== "zlote" && e.k !== "anyz") e.vx += Math.sign(KW.pl.x - e.x) * 40 * dt;
    "anyz" === e.k && (e.vx += Math.sign(KW.pl.x - e.x) * 22 * dt);
    "zlote" === e.k && (e.vy = 60 * Math.cos(2.2 * e.t + e.ph));
    ((e.x += e.vx * dt), (e.y += e.vy * dt), (e.spin += dt * ("anyz" === e.k ? 5 : 2)));
    (e.y > VH + 50 || e.x < -70 || e.x > VW + 70 || e.y < -120) && (e.gone = 1);
  }
  // duszek pianki znika i wraca – przezroczysty jest nietykalny
  e.al = "fade" === d.mv ? 0.2 + 0.8 * Math.max(0, Math.min(1, 0.5 + 0.9 * Math.sin(1.1 * e.t + e.ph))) : 1;
  // strzały
  if (d.sh && ("form" === e.st || "dive" === e.st || "free" === e.st) && e.y > 20 && e.y < KW.pl.y - 90 && e.al > 0.6) {
    e.ft -= dt * KW.st.fire * (1 + 0.07 * KW.wave);
    e.ft <= 0 && (kwEnFire(e, d.sh), (e.ft = d.fr * kwR(0.6, 1.4)));
  }
}
function kwShot(x, y, vx, vy, k) {
  KW.shots.push({ x, y, vx, vy, k, r: KW_SHOTS[k].r, t: 0 });
}
function kwEnFire(e, k) {
  const S = KW_SHOTS[k],
    v = S.v * (1 + 0.07 * KW.lv) * (KW.hard ? KW_HARD.shot : 1),
    p = KW.pl;
  if ("milk" === k) kwShot(e.x, e.y + 12, Math.max(-60, Math.min(60, (p.x - e.x) * 0.3)), v, k);
  else if ("car" === k) kwShot(e.x, e.y + 14, 0, v, k);
  else if ("berry" === k) (kwShot(e.x - 6, e.y + 12, -28, v, k), kwShot(e.x + 6, e.y + 12, 28, v, k));
  else if ("foam" === k) for (const a of [-0.35, 0, 0.35]) kwShot(e.x, e.y + 12, Math.sin(a) * v, Math.cos(a) * v, k);
  kwSfx("enshot");
}
function kwDive() {
  const c = KW.en.filter((e) => "form" === e.st && KW_EN[e.k].dv > 0);
  if (!c.length) return;
  let sum = 0;
  for (const e of c) sum += KW_EN[e.k].dv;
  let r = Math.random() * sum,
    e = c[0];
  for (const x of c) if ((r -= KW_EN[x.k].dv) <= 0) {
    e = x;
    break;
  }
  const p = KW.pl,
    side = e.x < p.x ? 1 : -1;
  ((e.st = "dive"), (e.pt = 0), (e.pd = ("ziarno" === e.k ? 1.7 : 2.3) / (0.9 + 0.1 * KW.st.dive)));
  e.path = [[e.x, e.y], [e.x - 80 * side, e.y - 40], [p.x - 30 * side, p.y - 170], [p.x + 70 * side, VH + 60]];
  kwSfx("dive");
}
function kwHitEn(e, dmg) {
  if (e.dead || e.gone) return;
  ((e.hp -= dmg), (e.hit = 0.12));
  e.hp <= 0 ? kwKill(e) : kwSfx("hit");
}
function kwKill(e) {
  const d = KW_EN[e.k],
    P2 = KW_PAL[e.v] || KW.pal;
  e.dead = 1;
  KW.kills++;
  kwBurst(e.x, e.y, d.r > 12 ? 10 : 5, [P2.b, P2.c, P2.bL, KWC.eye], 170);
  kwSplat(e.x, e.y, P2, d.r);
  KW.fx.push({ x: e.x, y: e.y, vx: 0, vy: 0, life: 0.35, max: 0.35, c: "#FFFFFF", r: d.r * 1.4, k: "pop" });
  for (let i = 0; i < d.bean; i++) Math.random() < 0.5 && KW.picks.push({ k: "bean", x: e.x + kwR(-8, 8), y: e.y, vx: kwR(-50, 50), vy: kwR(-90, -30), t: 0 });
  if (d.gold) (KW.picks.push({ k: "gold", x: e.x, y: e.y, vx: 0, vy: -40, t: 0 }), kwSfx("gold"));
  else if (e.carry || Math.random() < KW_DROP) kwDropBonus(e.x, e.y);
  if (d.split)
    for (const s of [-1, 1]) {
      const c = kwMakeEn(d.split, e.x + 8 * s, e.y);
      ((c.st = "free"), (c.vx = 70 * s), (c.vy = 70 + 10 * KW.lv), (c.v = e.v));
      KW.en.push(c);
    }
  d.split && kwSfx("split");
  try {
    qEvt("kwkill", 1);
  } catch (t) {}
  kwSfx("pop", d.r);
}
function kwDropBonus(x, y) {
  const p = KW.pl,
    ks = Object.keys(KW_BON).filter((k) => !("heart" === k && p.hp >= KW_HPMAX) && !("power" === k && KW.pow >= KW_POWMAX) && !("shield" === k && p.shield));
  let sum = 0;
  for (const k of ks) sum += KW_BON[k].w * ("heart" === k && p.hp <= 1 ? 4 : 1);
  let r = Math.random() * sum,
    b = ks[0];
  for (const k of ks) if ((r -= KW_BON[k].w * ("heart" === k && p.hp <= 1 ? 4 : 1)) <= 0) {
    b = k;
    break;
  }
  KW.picks.push({ k: "bonus", b, x, y, vx: kwR(-20, 20), vy: -50, t: 0 });
}

// ---------- statek i broń ----------
const KW_GUNS = [
  [[0, 0]],
  [[-5, 0], [5, 0]],
  [[-10, -0.06], [0, 0], [10, 0.06]],
  [[-13, -0.08], [-4, 0], [4, 0], [13, 0.08]],
  [[-15, -0.17], [-8, -0.07], [0, 0], [8, 0.07], [15, 0.17]],
];
function kwFire() {
  const p = KW.pl,
    g = KW_GUNS[p.lv - 1].slice();
  p.dbl > 0 && g.push([-22, -0.12], [22, 0.12]);
  for (const [ox, a] of g) KW.bul.push({ x: p.x + ox, y: p.y - 30, vx: Math.sin(a) * KW_BSPD, vy: -Math.cos(a) * KW_BSPD, a, big: p.lv >= KW_LVMAX });
  kwSfx("shoot");
}
function kwPlayer(dt) {
  const p = KW.pl,
    spd = KW_SPD * (p.turbo > 0 ? 1.35 : 1),
    kx = KWK.r - KWK.l,
    ky = KWK.d - KWK.u;
  (kx || ky) && ((p.tx = p.x + kx * spd * 0.12), (p.ty = p.y + ky * spd * 0.12));
  ((p.tx = Math.max(24, Math.min(VW - 24, p.tx))), (p.ty = Math.max(VH * 0.48, Math.min(VH - 120, p.ty))));
  const ox = p.x,
    f = Math.min(1, dt * (kx || ky ? 8.5 : 16) * (p.turbo > 0 ? 1.3 : 1));
  ((p.x += (p.tx - p.x) * f), (p.y += (p.ty - p.y) * f));
  p.vx = (p.x - ox) / Math.max(dt, 1e-3);
  p.tilt += (Math.max(-1, Math.min(1, p.vx / 420)) - p.tilt) * Math.min(1, 10 * dt);
  for (const k of ["inv", "sugar", "dbl", "mill", "turbo"]) p[k] = Math.max(0, p[k] - dt);
  if (KW.mode === "play" && (p.fireT -= dt) <= 0) (kwFire(), (p.fireT = KW_FIRE * (p.mill > 0 ? 0.6 : 1) * (p.turbo > 0 ? 0.78 : 1)));
}
// trafienie statku; zwraca true, gdy pocisk ma zniknąć
function kwHurt() {
  const p = KW.pl;
  if (KW.mode !== "play") return !1;
  if (p.sugar > 0) return !0;
  if (p.inv > 0) return !1;
  if (p.shield) {
    ((p.shield = 0), (p.inv = 1), kwRing(p.x, p.y, "#FFFFFF", 0.5, 70), kwBurst(p.x, p.y, 14, ["#FFFFFF", "#FFE9F2", "#F6D9C4"], 170), kwSfx("shield"), buzz(20));
    kwText(p.x, p.y - 40, "Tarcza!");
    return !0;
  }
  // trafienie zabiera serce i poziom broni; zebrane ziarna do następnego poziomu zostają (żeby kara nie była potrójna).
  // W walce z bossem broń zostaje – inaczej walka się wydłuża i łatwo wpaść w błędne koło kolejnych trafień.
  ((p.hp -= 1), (KW.lost += 1), (p.inv = KW_INV), (KW.fear = 1.2));
  p.lv > 1 && !(KW.boss && !KW.boss.dead) && (p.lv--, KW.beans = Math.min(KW.beans, KW_LVNEED[p.lv] - 1), kwText(p.x, p.y - 56, "broń −1", KWC.cherry), kwSfx("down"));
  p.hp === 1 && kwSfx("lowhp");
  (CALM || (KW.shake = 0.35), kwBurst(p.x, p.y, 18, ["#FF8C95", "#FFF1DE", "#E9A54C"], 200), kwSfx("hurt"), buzz(45));
  p.hp <= 0 && kwEnd(!1);
  return !0;
}
// „Wybuch espresso”: czyści pociski i rani wszystko na ekranie
function kwPower() {
  if (KW.mode !== "play" || KW.endT) return;
  if (KW.pow <= 0) return void kwSfx("nope");
  KW.pow--;
  const p = KW.pl;
  for (const s of KW.shots) kwBurst(s.x, s.y, 2, ["#FFF1DE", "#FFD27A"], 60);
  KW.shots = [];
  KW.jets = [];
  for (const e of KW.en) kwActive(e) && e.y > -20 && kwHitEn(e, 4);
  KW.boss && !KW.boss.ent && kwBossHit(KW.boss.max * 0.06);
  (kwRing(p.x, p.y, "#FFE6B8", 0.8, VH), kwRing(p.x, p.y, "#FFFFFF", 0.6, VH * 0.6), kwBurst(p.x, p.y - 20, 30, ["#FFF1DE", "#E9A54C", "#FFD27A", "#8C5638"], 300, "steam"));
  ((CALM || (KW.flash = 0.35)), (p.inv = Math.max(p.inv, 1)), (KW.joy = 1.2), kwSfx("power"), buzz(35));
}

// ---------- rzeczy do zbierania ----------
function kwPickUpd(dt) {
  const p = KW.pl;
  for (const c of KW.picks) {
    c.t += dt;
    const dx = p.x - c.x,
      dy = p.y - c.y,
      d = Math.hypot(dx, dy);
    if ("bean" === c.k && d < 80) ((c.vx += (dx / d) * 900 * dt), (c.vy += (dy / d) * 900 * dt));
    else ((c.vy += ((c.k === "bonus" ? 55 : 80) - c.vy) * Math.min(1, 2 * dt)), (c.vx *= 1 - Math.min(1, 1.5 * dt)));
    ((c.x += c.vx * dt), (c.y += c.vy * dt));
    if (d < ("bonus" === c.k ? 30 : 24)) ((c.got = 1), kwCollect(c));
  }
  KW.picks = KW.picks.filter((c) => !c.got && c.y < VH + 30);
}
function kwCollect(c) {
  const p = KW.pl;
  if ("bean" === c.k) {
    if (p.lv < KW_LVMAX) {
      if (++KW.beans >= KW_LVNEED[p.lv]) {
        ((p.lv += 1), (KW.beans = 0), (KW.joy = 1));
        (kwText(p.x, p.y - 56, "Broń: poziom " + p.lv + "!", "#C77F2E"), kwRing(p.x, p.y, "#FFD27A", 0.5, 60), kwSfx("lvup"));
      } else kwSfx("bean");
    } else if (++KW.maxB >= KW_MAXBEANS) ((KW.maxB = 0), (KW.ch += 1), kwText(p.x, p.y - 50, "+1 ser", "#E3A52C"), kwSfx("gold"));
    else kwSfx("bean");
    return;
  }
  if ("gold" === c.k) return void ((KW.ch += 1), kwText(c.x, c.y - 20, "+1 ser", "#E3A52C"), kwBurst(c.x, c.y, 10, ["#FFD45E", "#FFF1B8"], 120, "star"), kwSfx("gold"));
  const b = c.b,
    B = KW_BON[b];
  B.t ? (p[b] = B.t) : "shield" === b ? (p.shield = 1) : "gold" === b ? (KW.ch += 1) : "heart" === b ? (p.hp = Math.min(KW_HPMAX, p.hp + 1)) : (KW.pow = Math.min(KW_POWMAX, KW.pow + 1));
  (kwText(c.x, c.y - 24, B.n + "!", "#7A4A3A"), kwRing(c.x, c.y, "#FFF1DE", 0.45, 50), kwSfx("heart" === b ? "heart" : "bonus"), buzz(12), (KW.joy = 0.8));
}

// ---------- karmelowy deszcz i złote ziarna ----------
function kwSpecial(dt) {
  if (KW.rain > 0 && (KW.rain -= dt) > 0 && Math.random() < dt / (KW_RAIN_EVERY - 0.03 * KW.lv)) {
    // kropla najpierw zbiera się u góry (ostrzeżenie), potem spada
    const x = Math.random() < KW_RAIN_AIM ? KW.pl.x + kwR(-30, 30) : kwR(20, VW - 20);
    KW.drops.push({ x: Math.max(16, Math.min(VW - 16, x)), y: -6, vy: 0, warn: KW_RAIN_WARN, r: 11 });
  }
  for (const d of KW.drops) {
    if (d.warn > 0) {
      (d.warn -= dt) <= 0 && kwSfx("drip");
      continue;
    }
    ((d.vy = Math.min(380, d.vy + 520 * dt)), (d.y += d.vy * dt));
    Math.hypot(d.x - KW.pl.x, d.y - KW.pl.y) < d.r + 10 && kwHurt() && ((d.y = VH + 99), kwBurst(KW.pl.x, KW.pl.y - 10, 8, [KWC.caramel, "#FFE7B8"], 120));
  }
  KW.drops = KW.drops.filter((d) => d.y < VH + 30);
  if (KW.goldN > 0 && (KW.goldT -= dt) <= 0) {
    KW.goldN--;
    KW.goldT = 0.75;
    const s = Math.random() < 0.5 ? -1 : 1,
      e = kwMakeEn("zlote", s < 0 ? -30 : VW + 30, kwR(110, VH * 0.42));
    ((e.st = "free"), (e.vx = -s * kwR(110, 150)), (e.vy = 0));
    KW.en.push(e);
    kwSfx("goldin");
  }
}

// ---------- kolizje ----------
function kwCollide(dt) {
  const p = KW.pl;
  // ziarna gracza
  for (const b of KW.bul) {
    ((b.x += b.vx * dt), (b.y += b.vy * dt));
    if (b.y < -30) {
      b.done = 1;
      continue;
    }
    for (const e of KW.en) {
      if (!kwActive(e) || e.al < 0.45) continue;
      const r = KW_EN[e.k].r + 4;
      if (Math.abs(e.x - b.x) < r && Math.abs(e.y - b.y) < r + 6) {
        (kwHitEn(e, 1), (b.done = 1), KW.fx.push({ x: b.x, y: b.y, vx: 0, vy: 0, life: 0.18, max: 0.18, c: "#FFE6B8", r: 9, k: "pop" }));
        break;
      }
    }
    const B = KW.boss;
    !b.done && B && !B.dead && !B.ent && Math.abs(b.x - B.x) < B.hw && Math.abs(b.y - B.y) < B.hh && ((b.done = 1), kwBossHit(1), KW.fx.push({ x: b.x, y: b.y, vx: 0, vy: 0, life: 0.18, max: 0.18, c: "#FFE6B8", r: 9, k: "pop" }));
  }
  KW.bul = KW.bul.filter((b) => !b.done);
  // pociski stworków
  for (const s of KW.shots) {
    s.t += dt;
    if (s.orb && KW.boss) {
      const B = KW.boss;
      s.orb.a += 2.4 * dt;
      ((s.x = B.x + Math.cos(s.orb.a) * s.orb.r), (s.y = B.y + 10 + Math.sin(s.orb.a) * s.orb.r * 0.55));
      if ((s.orb.t -= dt) <= 0) {
        const a = Math.atan2(p.y - s.y, p.x - s.x);
        ((s.vx = Math.cos(a) * 190), (s.vy = Math.sin(a) * 190), (s.orb = null));
      }
      continue;
    }
    s.g && (s.vy += s.g * dt);
    ((s.x += s.vx * dt), (s.y += s.vy * dt));
    Math.hypot(s.x - p.x, s.y - (p.y + 2)) < s.r + 8 && kwHurt() && (s.done = 1);
  }
  KW.shots = KW.shots.filter((s) => !s.done && s.y < VH + 30 && s.y > -60 && s.x > -40 && s.x < VW + 40);
  // zderzenia ze stworkami
  for (const e of KW.en) {
    if (!kwActive(e) || KW_EN[e.k].safe || e.al < 0.45) continue;
    if (Math.hypot(e.x - p.x, e.y - p.y) < KW_EN[e.k].r * 0.75 + 12) p.sugar > 0 ? kwHitEn(e, 99) : kwHurt() && kwHitEn(e, 2);
  }
}

// ---------- koniec etapu ----------
function kwEnd(win) {
  if (KW.res) return;
  const i = KW.lv,
    H = KW.hard,
    cleared = win ? KW_WAVES : Math.max(0, KW.wave - 1),
    perf = win && 0 === KW.lost && !KW.fromBoss,
    cheese = Math.round((KW.ch + (win ? KW_WIN[i] || 10 : 0)) * (H ? KW_HARD.cheese : 1)),
    hats = [];
  for (const k of ["hwon", "hbest"]) KWS[k] || (KWS[k] = []);
  if (H) {
    KWS.hbest[i] = Math.max(KWS.hbest[i] || 0, cleared);
    win && (KWS.hwon[i] = 1);
  } else {
    KWS.best[i] = Math.max(KWS.best[i] || 0, cleared);
    win && ((KWS.won[i] = 1), (KWS.unl = Math.max(KWS.unl, Math.min(KW_STAGES.length, i + 2))));
    perf && (KWS.perf[i] = 1);
  }
  // czapki: zwykła wygrana (też w trybie trudnym), wygrana bez utraty serca, wygrana w trybie Podwójne espresso
  for (const h of KW_HATS)
    h.lv === i && win && ("win" === h.k || ("perf" === h.k && perf) || ("hard" === h.k && H)) && HD[h.id] && !HS.disc[h.id] && (giveHat(h.id), hats.push({ id: h.id, nw: !0 }));
  cheese > 0 && addCheese(cheese);
  kwSave();
  KW.res = { win, cleared, ch: cheese, hats, perf, shown: !1, t: 0, atBoss: !win && KW.wave >= KW_WAVES, wlv: KW.pl.lv };
  rapKw(win ? "win" : "lose");
  ((KW.mode = win ? "win" : "lose"), (KW.shots = []), (KW.jets = []), (KW.drag = null));
  win ? ((KW.joy = 99), kwSfx("win")) : ((KW.fear = 99), kwSfx("lose"));
}

// ---------- główna aktualizacja ----------
function updateKW(dt) {
  if (menuOpen || popupOpen || kwInfoPause()) return; // kwInfoPause – otwarte okienko „i” (53)
  kwSideUpd(dt);
  if ("select" === KW.mode) return;
  ((KW.t += dt), (KW.joy = Math.max(0, KW.joy - dt)), KW.fear < 50 && (KW.fear = Math.max(0, KW.fear - dt)));
  ((KW.shake = Math.max(0, KW.shake - dt)), (KW.flash = Math.max(0, KW.flash - dt)));
  // efekty działają też na ekranie końca
  for (const f of KW.fx) ((f.life -= dt), (f.x += f.vx * dt), (f.y += f.vy * dt), (f.vx *= 0.93), (f.vy = 0.93 * f.vy + ("steam" === f.k ? -20 : 30) * dt));
  KW.fx = KW.fx.filter((f) => f.life > 0);
  for (const t of KW.txt) ((t.t += dt), (t.y -= 22 * dt));
  KW.txt = KW.txt.filter((t) => t.t < 1.2);
  for (const r of KW.rings) r.t += dt;
  KW.rings = KW.rings.filter((r) => r.t < r.max);
  KW.banner && (KW.banner.t += dt) > 2.4 && (KW.banner = null);
  if (KW.mode !== "play") {
    const R = KW.res;
    R && ((R.t += dt), !R.shown && R.t > 1.2 && ((R.shown = !0), R.hats.length && showChest(R.hats, R.hats.length > 1 ? "Kawowe czapeczki!" : "Kawowa czapeczka!")));
    return;
  }
  KW.rt += dt;
  kwPlayer(dt);
  // kolejne grupy fali
  for (const q of KW.pend) (q.t -= dt) <= 0 && ((q.done = 1), kwSpawnGroup(q.g));
  KW.pend = KW.pend.filter((q) => !q.done);
  for (const e of KW.en) kwEnUpd(e, dt);
  KW.en = KW.en.filter((e) => !e.dead && !e.gone);
  if ((KW.diveT -= dt) <= 0) {
    kwDive();
    KW.diveT = Math.max(0.8, (2.5 - 0.13 * KW.wave) / KW.st.dive) * kwR(0.7, 1.3);
  }
  kwSpecial(dt);
  KW.boss && kwBossUpd(dt);
  kwCollide(dt);
  kwPickUpd(dt);
  if (KW.mode !== "play") return;
  // koniec fali → przerwa → następna
  if (KW.wave > 0 && !kwWaveLeft() && !KW.waveT && !KW.endT) {
    ((KW.waveT = 2.2), (KW.ch += KW_PERWAVE), kwText(VW / 2, VH * 0.42, "+" + KW_PERWAVE + " sera za falę", "#C77F2E"), kwSfx("clear"));
    try {
      qEvt("kwwave", 1);
    } catch (t) {}
    KW.wave === KW.vdW && kwVendCome(); // w tej przerwie podlatuje borsuk (54)
  }
  kwVendUpd(dt); // dopóki borsuk czeka, przerwa się nie kończy
  KW.waveT > 0 && (KW.waveT -= dt) <= 0 && ((KW.waveT = 0), kwNextWave());
  KW.endT > 0 && (KW.endT -= dt) <= 0 && kwEnd(!0);
}
