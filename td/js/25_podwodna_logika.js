// 25_podwodna_logika.js — Little Bean Defense, logika cz. 1: stan gry (TD), trasy, ruch wrogów, wieże i pociski, fale (tdSim). Dalej – 25b_podwodna_akcje.js
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// TD.mode: "select" wybór mapy, "build" przerwa między falami, "wave" trwa fala, "win" / "lose" koniec.
let TD = { mode: "select" };

// ---------- trasy ----------
// Zamienia listę punktów [x, y, rodzaj] na trasę z policzoną drogą d od początku.
function tdBuildRoute(points) {
  if (!points) return null;
  const pts = [];
  let dist = 0;
  points.forEach(([x, y, kind], i) => {
    if (i > 0) dist += Math.hypot(x - points[i - 1][0], y - points[i - 1][1]);
    pts.push({ x, y, k: kind || "", d: dist });
  });
  return { pts, len: dist };
}
function tdCurRoute() {
  return TD.routeA;
}
// Stworzenia płyną tuż nad płytami trasy: środek uniesiony o tyle (meduzy unoszą się same).
function tdLift(type) {
  return TD_EN[type].fly ? 0 : Math.round(TD_EN[type].r * 0.4);
}
// Ustawia x, y wroga oraz rodzaj odcinka (k), na którym jest, według przebytej drogi e.d.
function tdPosAt(e) {
  const pts = e.route.pts;
  while (e.seg < pts.length - 2 && e.d > pts[e.seg + 1].d) e.seg++;
  const a = pts[e.seg],
    b = pts[e.seg + 1],
    f = Math.max(0, Math.min(1, (e.d - a.d) / Math.max(1e-4, b.d - a.d)));
  e.x = a.x + (b.x - a.x) * f;
  e.y = a.y + (b.y - a.y) * f - tdLift(e.t);
  e.k = b.k;
  e.dir = Math.sign(b.x - a.x);
}

// ---------- start, pomocnicze ----------
function tdStart(levelIndex) {
  const L = TD_LEVELS[levelIndex];
  TD_W = L.w || 360;
  TD_H = L.h || 640;
  TDST.k = ""; // nowa mapa – przerysuj warstwę stałą
  tdPal(levelIndex);
  TD = {
    mode: "build",
    lv: levelIndex,
    L,
    wave: 0,
    lives: L.lives,
    coins: Math.round(L.coins * (up("td_coin") ? 1.25 : 1)), // ulepszenia wiewiórki (UPGS_B w 14)
    en: up("td_en") ? 4 : 2,
    towers: [],
    enemies: [],
    shots: [],
    fx: [],
    txt: [],
    inks: [], // chmury atramentu ośmiornic i krakena
    add: [], // stwory, które wypłynęły z innych (krewetki)
    rings: [],
    queue: [],
    queueT: 0,
    speed: 1,
    menu: null,
    msg: null,
    lost: 0,
    swapN: 0, // ile razy wymieniono monety na energię (tdSwapCost)
    joy: 0,
    fear: 0,
    back: 0,
    routeA: tdBuildRoute(L.A),
    st: {},
    res: null,
    power: 1, // moc myszki: bańka dla wszystkich wrogów, raz na falę
    gateFx: 0,
    hurt: 0, // błysk przy utracie życia (28g)
    flyC: [], // monetki lecące do licznika (28g)
  };
  let seenTip = false;
  try {
    seenTip = !!localStorage.getItem("lbd_td_tip");
    localStorage.setItem("lbd_td_tip", "1");
  } catch (err) {}
  tdCamTo(L.gate[0], L.gate[1]); // widok zaczyna się przy wejściu wrogów
  tdVendPlan(); // borsuk-nurek w jednej z przerw (56)
  tdSfx("start");
  rapTd("start");
  tdMsg(seenTip ? L.name + " – postaw wieże i zacznij falę!" : "Dotknij kamiennego kręgu, aby postawić wieżę", 4);
}
function tdToSelect() {
  if (TD.mode === "build" || TD.mode === "wave") rapTd("quit");
  TD = { mode: "select" };
}
function tdMsg(text, time) {
  TD.msg = { s: text, t: time || 2.5, max: time || 2.5 };
}
// Wszystkie kręgi pod wieże.
function tdPads() {
  return TD.L.pads.map(([x, y]) => ({ x, y }));
}
function tdTowerAt(x, y) {
  return TD.towers.find((w) => w.x === x && w.y === y);
}
function tdStat(w, key) {
  return TD_TOWERS[w.k][key][w.lv];
}
function tdFx(x, y, color, count, bubble) {
  for (let i = 0; i < (count || 8); i++) {
    const ang = 6.283 * Math.random(),
      sp = 20 + 60 * Math.random();
    TD.fx.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 20, r: 1.5 + 2.5 * Math.random(), c: color, life: 0.5 + 0.4 * Math.random(), max: 0.9, bub: bubble });
  }
}
function tdText(x, y, s, color) {
  TD.txt.push({ x, y, s, c: color || "#FFE79A", t: 0 });
}

// ---------- fale i wrogowie ----------
// from – stwór, z którego wypływa nowy (rak pustelnik → krewetki): ta sama trasa i miejsce
// mul – mnożnik zdrowia (słabsi dodatkowi bossowie, TD_BOSS_WEAK)
function tdSpawn(type, from, mul) {
  const L = TD.L,
    def = TD_EN[type],
    n = TD.wave - 1,
    hp = Math.round(def.hp * tdHpMul(L, type, n) * (mul || 1)),
    e = {
      t: type,
      hp,
      max: hp,
      gm: mul && mul < 1 ? mul : 0,
      sp: def.sp * (1 + 0.025 * n),
      d: from ? Math.max(0, from.d - 4 - 9 * Math.random()) : 0,
      seg: 0,
      route: from ? from.route : tdCurRoute(),
      x: 0,
      y: 0,
      k: "",
      dir: 1,
      slow: 0,
      slowF: 1,
      infl: 0,
      inflated: false,
      hcd: 1.5 * Math.random(),
      stunCd: def.stun ? def.stun[0] * 0.6 : 0,
      ph: 6.28 * Math.random(),
      hit: 0,
      off: type === "fish" || type === "shrimp" ? (Math.random() - 0.5) * 10 : 0,
      ink: 0, // ile progów atramentu już użyto
      shT: def.shell ? def.shell[0] * (0.5 + 0.5 * Math.random()) : 0, // za ile s schowa się w skorupę
      shell: 0, // ile s jeszcze siedzi w skorupie
    };
  tdPosAt(e);
  // nowe stwory w czasie trafień (krewetki z raka) czekają w TD.add, żeby nie psuć pętli po TD.enemies
  if (from) TD.add.push(e);
  else TD.enemies.push(e);
  if (def.boss) {
    tdMsg("Nadpływa " + def.n + "!", 3);
    tdSfx("boss");
  }
}
// Czy stwór jest schowany w chmurze atramentu (wieże go nie widzą)
function tdInInk(e) {
  // chmura szybko rośnie do pełnego promienia
  for (const c of TD.inks) if (Math.hypot(e.x - c.x, e.y - c.y) < c.r * Math.min(1, 0.4 + (c.max - c.t) / 0.3)) return true;
  return false;
}
function tdStartWave() {
  if (TD.mode !== "build") return;
  TD.wave += 1;
  TD.queue = tdWave(TD.L, TD.wave - 1);
  TD.queueT = TD.queue.length ? TD.queue[0][1] : 0;
  TD.mode = "wave";
  TD.menu = null;
  TD.power = 1;
  tdVendBye(0); // borsuk odpływa, gdy zaczyna się fala (56)
  TD.gateFx = 1;
  for (const w of TD.towers) w.fresh = 0;
  tdFx(TD.L.gate[0], TD.L.gate[1] - 16, "#BDEFFF", 14, true);
  let tip = true;
  try {
    tip = !localStorage.getItem("lbd_td_pow");
  } catch (err) {}
  const th = TD.queue.theme;
  tdMsg(
    tip ? "Dotknij myszki, gdy zrobi się groźnie – obłok zatrzyma wrogów!" : TD.wave === TD.L.waves ? "Ostatnia fala!" : th ? `Fala ${TD.wave}: ${th}` : "Fala " + TD.wave,
    tip ? 3.5 : th ? 2.4 : 1.6,
  );
  tdSfx("wave");
}
// pierce – ignoruje pancerz (Kryształowa-mistrz); quiet – bez białego błysku
// src – wieża, która zadała cios (liczy pokonane stwory w src.kills)
// Wzmocnienie z altany (tdAuras): src.bD – mnożnik obrażeń.
function tdHit(e, dmg, pierce, quiet, src) {
  if (e.hp <= 0) return;
  if (src && src.bD) dmg *= src.bD;
  const arm = TD_EN[e.t].armor || 0;
  if (arm && !pierce) dmg = Math.max(0.3 * dmg, dmg - arm);
  if (e.infl > 0) dmg *= 0.6;
  if (e.wk > 0) dmg *= 1 + (e.wkF || 0);
  const def = TD_EN[e.t];
  // żółw w skorupie prawie nie obrywa
  if (e.shell > 0) dmg *= def.shell[2];
  e.hp -= dmg;
  if (!quiet) e.hit = 0.12;
  // Rozdymka nadmuchuje się raz, gdy straci połowę zdrowia: jest twardsza i wolniejsza przez 3 s.
  if (e.t === "puff" && !e.inflated && e.hp > 0 && e.hp < 0.5 * e.max) {
    e.inflated = true;
    e.infl = 3;
    tdFx(e.x, e.y, "#F9C5D5", 6, true);
    tdSfx("puff");
  }
  // ośmiornica i kraken: po spadku zdrowia poniżej progu wypuszczają chmurę atramentu
  if (def.ink && e.hp > 0 && e.ink < def.ink[2].length && e.hp < def.ink[2][e.ink] * e.max) {
    e.ink++;
    TD.inks.push({ x: e.x, y: e.y, r: def.ink[0], t: def.ink[1], max: def.ink[1], ph: 6 * Math.random() });
    tdFx(e.x, e.y, "#4B3F8F", 10, true);
    tdSfx("ink");
  }
  // rekin przy połowie zdrowia wpada w szał (płynie szybciej)
  if (def.rush && !e.rage && e.hp > 0 && e.hp < 0.5 * e.max) {
    e.rage = 1;
    tdText(e.x, e.y - 16, "szał!", "#FF8F8F");
  }
  if (e.hp > 0) return;
  if (src) src.kills = (src.kills || 0) + 1;
  const boss = !!def.boss;
  // słabsi bossowie (mniej zdrowia) dają proporcjonalnie mniej monet
  const gold = boss && e.gm ? Math.round(def.gold * e.gm) : def.gold;
  TD.coins += gold;
  tdCoinFly(e.x, e.y, gold);
  qEvt("kill", 1);
  tdText(e.x, e.y - 14, "+" + gold, "#FFE07A");
  tdFx(e.x, e.y, boss ? "#C9B6F2" : "#DFF6FF", boss ? 26 : 9, true);
  tdSfx(boss ? "bossdie" : "pop");
  TD.joy = Math.max(TD.joy, boss ? 2.5 : 0.5);
  if (boss) tdMsg(def.n + " pokonan" + (e.t === "kraken" ? "y!" : "a!"), 2.5);
  // rak pustelnik: z rozbitej muszli wypływają krewetki
  if (def.split) {
    for (let i = 0; i < def.split[1]; i++) tdSpawn(def.split[0], e);
    tdFx(e.x, e.y, "#F3D9B8", 8);
    tdSfx("split");
  }
}
function tdEnemySpeed(e) {
  if (e.freeze > 0 || e.shell > 0) return 0;
  let sp = e.sp;
  if (e.rage) sp *= TD_EN[e.t].rush;
  if (e.slow > 0) sp *= e.slowF;
  if (e.infl > 0) sp *= 0.7;
  sp *= { "+": 1.6, "-": 0.6, b: 2, s: 0.85 }[e.k] || 1;
  return sp;
}
// Spowolnienie z uwzględnieniem odporności (węgorze spowalniają się o połowę słabiej)
function tdSlow(e, f, time) {
  const res = TD_EN[e.t].slowRes || 0;
  e.slow = Math.max(e.slow, time);
  e.slowF = Math.min(e.slowF, 1 - (1 - f) * (1 - res));
}
// Odrzucenie do tyłu trasy (Gejzer, mistrz Wiru): po każdym chwila odporności, a łącznie stwór może się cofnąć
// najwyżej o TD_KB_MAX – inaczej mocny Wir/Gejzer ze spowolnieniem trzymał stwory w miejscu bez końca (fala się nie kończyła)
const TD_KB_MAX = 160;
function tdKnock(e, d) {
  if (e.kbImm > 0 || (e.kbSum || 0) >= TD_KB_MAX) return;
  d = Math.min(d, TD_KB_MAX - (e.kbSum || 0), e.d);
  e.kbSum = (e.kbSum || 0) + d;
  e.d -= d;
  e.seg = 0;
  tdPosAt(e);
  e.kbImm = 1.5;
}
function tdUpdEnemies(dt) {
  for (const e of TD.enemies) {
    if (e.hp <= 0) continue;
    e.hit = Math.max(0, e.hit - dt);
    if (e.kbImm > 0) e.kbImm -= dt;
    if (e.slow > 0 && (e.slow -= dt) <= 0) e.slowF = 1;
    if (e.wk > 0) e.wk -= dt;
    if (e.infl > 0) e.infl -= dt;
    if (e.freeze > 0) e.freeze -= dt;
    const def = TD_EN[e.t];
    // żółw co kilka sekund chowa się w skorupę
    if (def.shell) {
      if (e.shell > 0) e.shell -= dt;
      else if ((e.shT -= dt) <= 0) (e.shT = def.shell[0]), (e.shell = def.shell[1]), tdSfx("shell");
    }
    e.d += tdEnemySpeed(e) * dt;
    tdPosAt(e);
    // Konik morski leczy stwory wokół siebie (wielką płaszczkę słabiej)
    if (def.heal) {
      for (const o of TD.enemies)
        if (o.hp > 0 && o.hp < o.max && Math.hypot(o.x - e.x, o.y - e.y) < def.heal[0]) o.hp = Math.min(o.max, o.hp + o.max * def.heal[1] * (TD_EN[o.t].boss ? 0.2 : 1) * dt);
      if ((e.hcd -= dt) <= 0) {
        e.hcd = 1.6;
        TD.rings.push({ k: "heal", x: e.x, y: e.y, r: def.heal[0], t: 0, max: 0.7 });
      }
    }
    // Płaszczki co kilka sekund wysyłają falę, która ogłusza pobliskie wieże.
    if (def.stun && !(e.freeze > 0) && (e.stunCd -= dt) <= 0) {
      e.stunCd = def.stun[0];
      TD.rings.push({ k: "stun", x: e.x, y: e.y, r: def.stun[1], t: 0, max: 0.6 });
      tdSfx("stun");
      for (const w of TD.towers) if (Math.hypot(w.x - e.x, w.y - e.y) < def.stun[1]) (w.stun = def.stun[2]), (w.stunMax = def.stun[2]);
    }
    if (e.d >= e.route.len) {
      e.hp = 0;
      TD.lives = Math.max(0, TD.lives - def.lives);
      TD.lost += def.lives;
      rapTd("leak", e.t);
      TD.fear = 1.2;
      TD.hurt = 1;
      TD.rings.push({ k: "base", x: TD.L.base[0], y: TD.L.base[1] - 24, r: 40, t: 0, max: 0.5 });
      tdSfx("hurt");
      buzz(40);
      if (TD.lives <= 0) tdEnd(false);
    }
  }
  TD.enemies = TD.enemies.filter((e) => e.hp > 0);
  if (TD.add.length) TD.enemies.push(...TD.add.splice(0));
  for (const c of TD.inks) c.t -= dt;
  TD.inks = TD.inks.filter((c) => c.t > 0);
}

// ---------- wieże i pociski ----------
// Strzał wieży – działanie każdej wieży jest w tdSkyFire (24c); zwraca true, gdy wieża zadziałała
function tdFire(w) {
  return tdSkyFire(w);
}
function tdShot(s) {
  s.tgt.pend = (s.tgt.pend || 0) + s.dmg;
  TD.shots.push(s);
}
function tdUpdShots(dt) {
  // Kryształowe strzały lecą za celem; po trafieniu znikają
  for (const s of TD.shots) {
    const e = s.tgt;
    if (!e || e.hp <= 0) {
      s.done = true;
      continue;
    }
    const dx = e.x - s.x,
      dy = e.y - s.y,
      dist = Math.hypot(dx, dy);
    if (dist < 6 + TD_EN[e.t].r * 0.5) {
      s.done = true;
      e.pend = Math.max(0, (e.pend || 0) - s.dmg);
      tdHit(e, s.dmg, !!s.pc, false, s.src);
      tdFx(e.x, e.y, TDC.crysL, 4);
      continue;
    }
    s.x += (dx / dist) * s.sp * dt;
    s.y += (dy / dist) * s.sp * dt;
  }
  TD.shots = TD.shots.filter((s) => !s.done);
}

// ---------- przebieg gry ----------
function tdSim(dt) {
  for (const w of TD.towers) w.anim = Math.max(0, w.anim - 3 * dt);
  tdAuras();
  if (TD.mode !== "wave") return;
  if (TD.queue.length && (TD.queueT -= dt) <= 0) {
    const q = TD.queue.shift();
    tdSpawn(q[0], null, q[2]);
    TD.queueT = TD.queue.length ? TD.queue[0][1] : 0;
  }
  tdUpdEnemies(dt);
  if (TD.mode !== "wave") return;
  for (const w of TD.towers) {
    if (w.stun > 0) {
      w.stun -= dt;
      continue;
    }
    if (TD_TOWERS[w.k].aura) continue; // altana nie strzela
    if ((w.cd -= dt) <= 0) w.cd = tdFire(w) ? tdStat(w, "rate") * (w.bC || 1) : 0.05;
  }
  tdUpdShots(dt);
  if (TD.queue.length || TD.enemies.length || TD.add.length) return;
  TD.inks = [];
  qEvt("wave", 1);
  if (TD.wave >= TD.L.waves) return void tdEnd(true);
  const bonus = tdWaveBonus(TD.L, TD.wave);
  TD.coins += bonus;
  const enGot = tdAddEn(1);
  TD.mode = "build";
  TD.shots = [];
  TD.joy = 1;
  TD.wave === TD.vdW && tdVendCome(); // w tej przerwie podpływa borsuk (56)
  for (const w of TD.towers) w.stun = 0;
  tdMsg(`Fala pokonana! +${bonus} monet` + ", " + (enGot ? "+1 energii" : `energia pełna (${TD_EN_MAX}◆)`), 2.6);
  tdSfx("clear");
}
