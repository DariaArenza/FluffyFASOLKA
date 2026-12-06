// 25_podwodna_logika.js — Podwodna twierdza, logika cz. 1: stan gry (TD), trasy, ruch wrogów, wieże i pociski, miny, fale (tdSim). Dalej – 25b_podwodna_akcje.js
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// TD.mode: "select" wybór mapy, "build" przerwa między falami, "wave" trwa fala, "win" / "lose" koniec.
let TD = { mode: "select" };
const TDamb = { bubbles: [], fish: [], motes: [], big: null, bigT: 12, ready: false };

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
  return TD.st.ruins && TD.routeB ? TD.routeB : TD.routeA;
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
    routeB: tdBuildRoute(L.B),
    st: { ruins: 0, jam: 0, alg: L.algae.map(() => 1), mines: L.mines.map(() => 0), chests: (L.chests || []).map(() => 0) },
    merge: null, // wieża wybrana do łączenia (czeka na dotknięcie sąsiedniej)
    res: null,
    power: 1, // moc myszki: bańka dla wszystkich wrogów, raz na falę
    gateFx: 0,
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
// Wszystkie aktywne kręgi pod wieże (także odsłonięte spod alg i zatoru).
function tdPads() {
  const L = TD.L,
    out = L.pads.map(([x, y]) => ({ x, y }));
  L.algae.forEach((a, i) => TD.st.alg[i] || out.push({ x: a.pad[0], y: a.pad[1] }));
  if (L.jam && TD.st.jam) out.push({ x: L.jam.x, y: L.jam.y });
  return out;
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
      poi: 0,
      poiT: 0,
      frImm: 0,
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
  for (const w of TD.towers) (w.fresh = 0), (w.fn = 0);
  TD.fpool = 0;
  tdFx(TD.L.gate[0], TD.L.gate[1] - 16, "#BDEFFF", 14, true);
  let tip = true;
  try {
    tip = !localStorage.getItem("lbd_td_pow");
  } catch (err) {}
  const th = TD.queue.theme;
  tdMsg(
    tip ? "Dotknij myszki, gdy zrobi się groźnie – bańka zatrzyma wrogów!" : TD.wave === TD.L.waves ? "Ostatnia fala!" : th ? `Fala ${TD.wave}: ${th}` : "Fala " + TD.wave,
    tip ? 3.5 : th ? 2.4 : 1.6,
  );
  tdSfx("wave");
}
// pierce – ignoruje pancerz (Diamentowa iglica, trucizna, miny); quiet – bez białego błysku (trucizna)
// src – wieża, która zadała cios (liczy pokonane stwory w src.kills)
// shred – Rozgwiazda zdziera tyle pancerza na stałe (najwyżej TD_SHRED_MAX). Wzmocnienia z aur (tdAuras): src.bD – mnożnik
// obrażeń, src.bP – przebijanie pancerza (syrena-mistrz); legenda (15. poziom) zawsze przebija pancerz.
function tdHit(e, dmg, pierce, quiet, src, shred) {
  if (e.hp <= 0) return;
  if (shred && TD_EN[e.t].armor) e.shr = Math.min(TD_SHRED_MAX, (e.shr || 0) + shred);
  if (src) {
    if (src.bD) dmg *= src.bD;
    if (src.bP || tdLegend(src)) pierce = true;
  }
  const arm = Math.max(0, (TD_EN[e.t].armor || 0) - (e.shr || 0));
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
  const gold = boss && e.gm ? Math.round(def.gold * e.gm) : def.gold,
    dust = tdDust(e);
  TD.coins += gold + dust;
  qEvt("kill", 1);
  tdText(e.x, e.y - 14, "+" + (gold + dust), dust ? "#FFD24A" : "#FFE07A");
  if (dust) tdFx(e.x, e.y, "#FFD45E", 4);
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
  if (!TD_EN[e.t].fly) {
    const L = TD.L;
    for (let i = 0; i < L.algae.length; i++)
      if (TD.st.alg[i] && Math.hypot(e.x - L.algae[i].x, e.y - L.algae[i].y) < TD_ALG.r) {
        sp *= TD_ALG.slow;
        break;
      }
  }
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
    if (e.frImm > 0) e.frImm -= dt;
    if (e.kbImm > 0) e.kbImm -= dt;
    // trucizna parzącego ukwiału
    if (e.poiT > 0) {
      e.poiT -= dt;
      tdHit(e, e.poi * dt, true, true, e.poiSrc);
      if (e.hp <= 0) continue;
    }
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
function tdFire(w) {
  const range = tdStat(w, "rng") * (w.bR || 1),
    tx = w.x,
    ty = w.y - 12,
    master = tdMaster(w),
    inR = (e) => e.hp > 0 && Math.hypot(e.x - tx, e.y - ty) <= range;
  // Wir: rani i spowalnia wszystkich w zasięgu naraz (atrament mu nie przeszkadza); mistrz odpycha małe stwory do tyłu
  if (w.k === "wir") {
    const list = TD.enemies.filter(inR);
    if (!list.length) return false;
    const dmg = tdStat(w, "dmg");
    for (const e of list) {
      tdHit(e, dmg, false, false, w);
      tdSlow(e, tdStat(w, "slow"), tdStat(w, "sd"));
      if (master && e.hp > 0 && !TD_EN[e.t].boss && TD_EN[e.t].lives < 3) tdKnock(e, 14);
    }
    w.anim = 1;
    TD.rings.push({ k: "wir", x: tx, y: ty + 6, r: range, t: 0, max: 0.55 });
    tdSfx("slow");
    return true;
  }
  // Cel zależy od wieży: Strażnica i Diamentowa iglica – najsilniejszy stwór, Koralowa i ukwiał – najgęstsza grupa,
  // Bąbelkowa – stwór jeszcze niespowolniony; reszta – ten, który przepłynął największą część trasy.
  const T0 = TD_TOWERS[w.k],
    spl = T0.spl ? tdStat(w, "spl") : 0,
    score = (e) => {
      const prog = e.d / e.route.len;
      if (w.k === "st" || w.k === "dia" || w.k === "sg") return e.hp + prog;
      if (spl) {
        let n = 0;
        for (const o of TD.enemies) if (o.hp > 0 && Math.hypot(o.x - e.x, o.y - e.y) < spl) n++;
        return n + prog;
      }
      if (w.k === "ba" || w.k === "pn") return (e.slow > 0 ? 0 : 2) + prog;
      return prog;
    };
  // Stwory, które i tak zginą od pocisków już w locie (e.pend), wybierane są dopiero na końcu – bez marnowania strzałów
  const cand = TD.enemies.filter((e) => inR(e) && !tdInInk(e)).map((e) => [score(e) - ((e.pend || 0) >= e.hp ? 1e6 : 0), e]);
  if (!cand.length) return false;
  cand.sort((a, b) => b[0] - a[0]);
  const target = cand[0][1];
  w.aim = Math.atan2(target.y - ty, target.x - tx);
  w.anim = 1;
  const dmg = tdStat(w, "dmg");
  if (w.k === "rg" || w.k === "kc" || w.k === "rf" || w.k === "pn") {
    // Bumerangi: Rozgwiazda – kilka wachlarzem (środkowa prosto w cel), każda leci do końca zasięgu i wraca;
    // Korona cierniowa – gwiazdą we wszystkie strony; Rafowa gwiazda – do grupy (tam wybucha) i z powrotem;
    // Pienista gwiazda – jak Rozgwiazda, ale spowalnia i osłabia trafione stwory
    const k = w.k,
      n = tdStat(w, "multi"),
      sy = ty - 6,
      T1 = TD_TOWERS[k],
      boom = (t, a) =>
        TD.shots.push({
          k, boom: 1, x: tx, y: sy, ox: tx, oy: sy, vx: Math.cos(a), vy: Math.sin(a), back: 0, sp: k === "kc" ? 230 : 250, src: w, dmg, hit: [],
          out: k === "rf" ? Math.max(30, Math.min(range + 8, Math.hypot(t.x - tx, t.y - sy))) : range + 8,
          shred: T1.shred ? tdStat(w, "shred") : 0,
          spl, ks: k === "rf" ? tdStat(w, "kslow") : 0,
          slow: k === "pn" ? tdStat(w, "slow") : 0, sd: T1.sd ? tdStat(w, "sd") : 1, weak: k === "pn" ? tdStat(w, "weak") : 0,
        }),
      a0 = Math.atan2(target.y - sy, target.x - tx);
    if (k === "kc") for (let i = 0; i < n; i++) boom(target, a0 + (i * 2 * Math.PI) / n);
    else if (k === "rf") {
      // każda kolejna Rafowa gwiazda leci do innej grupy (dalej od już wybranych)
      const picked = [target];
      for (const [, e] of cand) {
        if (picked.length >= n) break;
        if (picked.every((o) => Math.hypot(o.x - e.x, o.y - e.y) > spl)) picked.push(e);
      }
      for (const t of picked) boom(t, Math.atan2(t.y - sy, t.x - tx));
    } else for (let i = 0; i < n; i++) boom(target, a0 + (i - (n - 1) / 2) * 0.32);
  } else if (w.k === "kg") {
    // Kryształowa gwiazdka: odbija się od stwora do stwora (tdUpdShots)
    tdShot({ k: "kg", x: tx, y: ty - 6, tgt: target, src: w, sp: 360, dmg, hops: tdStat(w, "chain") - 1, hit: [], shred: tdStat(w, "shred"), full: master });
  } else if (w.k === "sg") {
    // Spadająca gwiazda: spada z góry na cel (śledzi go), wybucha przy trafieniu
    tdShot({ k: "sg", fall: 1, x: target.x, y: target.y - 230, tgt: target, src: w, t: 0, dur: 0.5, dmg, bl: tdStat(w, "blast"), shred: tdStat(w, "shred"), full: master });
  } else if (w.k === "kr") {
    // Kryształowa: jeden cel; skupienie – kolejne trafienia w ten sam cel coraz mocniejsze (zmiana celu zeruje)
    const fo = tdStat(w, "foc");
    if (w.ft !== target) (w.ft = target), (w.fs = 0);
    else if (fo) w.fs = Math.min(tdStat(w, "fmax"), (w.fs || 0) + fo);
    tdShot({ k: "kr", x: tx, y: ty - 6, tgt: target, src: w, sp: 300, dmg: dmg * (1 + (w.fs || 0)), pc: !!tdStat(w, "pierce") });
  } else if (w.k === "jez") {
    // Kryształowy jeżowiec – strzela w kilka stworów naraz
    const n = tdStat(w, "multi");
    for (let i = 0; i < Math.min(n, cand.length); i++) tdShot({ k: w.k, x: tx, y: ty - 6, tgt: cand[i][1], src: w, sp: 330, dmg, pc: master });
  } else if (w.k === "dia" || w.k === "lod") {
    tdShot({ k: w.k, x: tx, y: ty - 6, tgt: target, src: w, sp: w.k === "dia" ? 520 : 280, dmg, frz: w.k === "lod" ? tdStat(w, "frz") : 0, bl: w.k === "dia" ? tdStat(w, "blast") : 0, full: master, fspl: w.k === "lod" && master ? 40 : 0 });
  } else if (spl) {
    // Pociski lecące łukiem (arc): Koralowa, ukwiał, Muszlowy grad, Lepka gąbka, Podwodny wulkan
    const k = w.k,
      ks = k === "ko" || k === "gab" ? tdStat(w, "kslow") : k === "grad" && master ? 0.7 : 0,
      seed = (t) => {
        const dist = Math.hypot(t.x - tx, t.y - ty);
        TD.shots.push({
          k, arc: 1, x: tx, y: ty - 4, sx: tx, sy: ty - 4, tx: t.x, ty: t.y, t: 0,
          dur: Math.max(0.25, dist / (k === "wul" ? 320 : 190)), h: k === "wul" ? 70 : 34, src: w, dmg, spl,
          poi: T0.poi ? tdStat(w, "poi") : 0, pt: k === "uk" && master ? 5 : 3, ks, ksd: k === "gab" ? tdStat(w, "sd") : 1,
          wkF: k === "gab" && master ? 0.3 : 0, pc: k === "wul" && master,
        });
      };
    seed(target);
    // Muszlowy grad: kolejne muszelki w inne grupy (jak najdalej od już wybranych celów)
    if (k === "grad") {
      const picked = [target],
        n = tdStat(w, "multi");
      for (const [, e] of cand) {
        if (picked.length >= n) break;
        if (picked.every((o) => Math.hypot(o.x - e.x, o.y - e.y) > spl)) picked.push(e), seed(e);
      }
      for (const [, e] of cand) {
        if (picked.length >= n) break;
        if (!picked.includes(e)) picked.push(e), seed(e);
      }
    }
    // mistrzowska Koralowa: drugie nasiono w inną grupę (dalej od pierwszego celu)
    if (k === "ko" && master) {
      const far = cand.find(([, e]) => Math.hypot(e.x - target.x, e.y - target.y) > spl);
      if (far) seed(far[1]);
    }
  } else if (w.k === "ba") {
    TD.shots.push({ k: "ba", x: tx, y: ty - 4, tgt: target, src: w, sp: 170, dmg, slow: tdStat(w, "slow"), sd: tdStat(w, "sd"), bspl: tdStat(w, "bspl"), weak: tdStat(w, "weak"), hold: master ? 0.8 : 0 });
  } else if (w.k === "gej") {
    // Gejzer: słup wody pod stworem najbliżej kryształu, odrzuca go do tyłu trasy (bossa tylko spowalnia);
    // mistrz odrzuca też stwory obok. Po odrzuceniu chwila odporności, żeby stwór nie utknął na zawsze.
    const kb = tdStat(w, "kb"),
      list = master ? TD.enemies.filter((o) => o.hp > 0 && Math.hypot(o.x - target.x, o.y - target.y) < 34) : [target];
    for (const e of list) {
      tdHit(e, e === target ? dmg : dmg / 2, false, false, w);
      if (e.hp <= 0) continue;
      if (TD_EN[e.t].boss) tdSlow(e, 0.6, 1);
      else tdKnock(e, kb * (TD_EN[e.t].lives >= 3 ? 0.5 : 1));
    }
    TD.rings.push({ k: "gej", x: target.x, y: target.y, r: master ? 34 : 18, t: 0, max: 0.6 });
    tdFx(target.x, target.y, "#E6F9FF", 10, true);
  } else if (w.k === "lm") {
    // Latarnia morska: promień przeskakuje na kolejne najbliższe stwory
    const hitList = [target],
      n = tdStat(w, "chain");
    let cur = target;
    while (hitList.length < n) {
      let nx = null,
        nd = 64;
      for (const e of TD.enemies) {
        if (e.hp <= 0 || hitList.includes(e)) continue;
        const d = Math.hypot(e.x - cur.x, e.y - cur.y);
        if (d < nd) (nd = d), (nx = e);
      }
      if (!nx) break;
      hitList.push(nx);
      cur = nx;
    }
    let px = tx,
      py = ty - 16;
    hitList.forEach((e, i) => {
      TD.rings.push({ k: "beam", x: px, y: py, x2: e.x, y2: e.y, t: 0, max: 0.3, c: 1 });
      px = e.x;
      py = e.y;
      tdHit(e, dmg * (i && !master ? 0.75 : 1), false, false, w);
    });
  } else {
    // Strażnica (snajper) trafia od razu promieniem światła; od 3. poziomu przebija pancerz, na 5. co 3. strzał podwójnie.
    const cr = tdStat(w, "crit"),
      crit = cr && (w.sh = (w.sh || 0) + 1) % cr === 0;
    const hit = crit ? 2 * dmg : dmg,
      pierce = !!tdStat(w, "pierce"),
      bl = tdStat(w, "blast"),
      ex = target.x,
      ey = target.y;
    tdHit(target, hit, pierce, false, w);
    // wybuch jak z armaty: stwory tuż obok celu dostają połowę obrażeń
    for (const o of TD.enemies) if (o !== target && o.hp > 0 && Math.hypot(o.x - ex, o.y - ey) < bl) tdHit(o, hit / 2, pierce, false, w);
    TD.rings.push({ k: "beam", x: tx, y: ty - 12, x2: ex, y2: ey, t: 0, max: crit ? 0.45 : 0.35 });
    TD.rings.push({ k: "spl", x: ex, y: ey, r: bl, t: 0, max: 0.35, c: "boom" });
    tdFx(ex, ey, crit ? "#FFE79A" : "#FFF3C4", crit ? 14 : 9);
    if (crit) tdText(target.x, target.y - 16, "×2", "#FFE07A");
  }
  tdSfx({ dia: "kr", lod: "kr", jez: "kr", uk: "ko", grad: "ko", gab: "ko", wul: "ko", lm: "st", gej: "slow", rg: "rg", kc: "rg", rf: "rg", pn: "rg", kg: "kr", sg: "st" }[w.k] || w.k);
  return true;
}
// Pocisk w jeden cel: zapamiętuje obrażenia „w drodze”, żeby inne wieże nie celowały w stwora, który i tak zginie
function tdShot(s) {
  s.tgt.pend = (s.tgt.pend || 0) + s.dmg;
  TD.shots.push(s);
}
function tdUpdShots(dt) {
  for (const s of TD.shots) {
    if (s.boom) {
      // Rozgwiazda: leci prosto do końca zasięgu, potem wraca do wieży. Każdego stwora rani raz w każdą stronę.
      const step = s.sp * dt;
      if (!s.back) {
        s.x += s.vx * step;
        s.y += s.vy * step;
        if (Math.hypot(s.x - s.ox, s.y - s.oy) >= s.out) {
          s.back = 1;
          s.hit = [];
          // Rafowa gwiazda: nad grupą wybucha koralowym pyłem (rani i spowalnia stwory wokół)
          if (s.k === "rf") {
            for (const e of TD.enemies)
              if (e.hp > 0 && Math.hypot(e.x - s.x, e.y - s.y) < s.spl) {
                tdHit(e, s.dmg, false, false, s.src);
                if (e.hp > 0) tdSlow(e, s.ks, s.sd);
              }
            TD.rings.push({ k: "spl", x: s.x, y: s.y, r: s.spl, t: 0, max: 0.35, c: 0 });
            tdFx(s.x, s.y, "#F7A8C9", 6);
            tdSfx("spl");
          }
        }
      } else {
        const dx = s.ox - s.x,
          dy = s.oy - s.y,
          d = Math.hypot(dx, dy);
        if (d < step + 2) {
          s.done = true;
          continue;
        }
        s.x += (dx / d) * step;
        s.y += (dy / d) * step;
      }
      for (const e of TD.enemies)
        if (e.hp > 0 && !s.hit.includes(e) && Math.hypot(e.x - s.x, e.y - s.y) < 8 + 0.6 * TD_EN[e.t].r) {
          s.hit.push(e);
          tdHit(e, s.dmg, false, false, s.src, s.shred);
          // Pienista gwiazda: trafiony stwór zwalnia i dostaje więcej obrażeń od wszystkich wież
          if (s.slow && e.hp > 0) tdSlow(e, s.slow, s.sd), (e.wk = Math.max(e.wk || 0, s.sd)), (e.wkF = Math.max(e.wkF || 0, s.weak));
          tdFx(e.x, e.y, { kc: "#E79AD6", rf: "#F7A8C9", pn: "#E6F7FF" }[s.k] || "#FFB38A", 3);
        }
      continue;
    }
    if (s.arc) {
      // Nasiono leci łukiem i wybucha w miejscu celu.
      s.t += dt;
      const f = Math.min(1, s.t / s.dur);
      s.x = s.sx + (s.tx - s.sx) * f;
      s.y = s.sy + (s.ty - s.sy) * f - (s.h || 34) * Math.sin(Math.PI * f);
      if (f >= 1) {
        s.done = true;
        for (const e of TD.enemies)
          if (e.hp > 0 && Math.hypot(e.x - s.tx, e.y - s.ty) < s.spl) {
            tdHit(e, s.dmg, !!s.pc, false, s.src);
            if (s.poi) (e.poi = Math.max(e.poi, s.poi)), (e.poiT = s.pt || 3), (e.poiSrc = s.src);
            if (s.ks && e.hp > 0) tdSlow(e, s.ks, s.ksd || 1);
            if (s.wkF && e.hp > 0) (e.wk = Math.max(e.wk || 0, s.ksd)), (e.wkF = Math.max(e.wkF || 0, s.wkF));
          }
        const sc = { wul: "boom", gab: "goo", grad: 0 }[s.k];
        TD.rings.push({ k: "spl", x: s.tx, y: s.ty, r: s.spl, t: 0, max: 0.35, c: sc !== undefined ? sc : s.poi ? "poi" : 0 });
        tdFx(s.tx, s.ty, { wul: "#FFB066", gab: "#F2D36B", grad: "#BFEDE6" }[s.k] || (s.poi ? "#B6E37A" : "#F7A8C9"), s.k === "wul" ? 10 : 6);
        tdSfx("spl");
      }
      continue;
    }
    const e = s.tgt;
    if (!e || e.hp <= 0) {
      s.done = true;
      continue;
    }
    const dx = e.x - s.x,
      dy = e.y - s.y,
      dist = Math.hypot(dx, dy);
    if (s.fall) {
      // Spadająca gwiazda: spada pionowo nad celem i wybucha – kruszy pancerz celu (mistrz – także stworów obok)
      s.t += dt;
      const f = Math.min(1, s.t / s.dur);
      s.x = e.x;
      s.y = e.y - 230 * (1 - f * f);
      if (f < 1) continue;
      s.done = true;
      e.pend = Math.max(0, (e.pend || 0) - s.dmg);
      const ex = e.x,
        ey = e.y;
      tdHit(e, s.dmg, false, false, s.src, s.shred);
      for (const o of TD.enemies) if (o !== e && o.hp > 0 && Math.hypot(o.x - ex, o.y - ey) < s.bl) tdHit(o, s.dmg / 2, false, false, s.src, s.full ? s.shred : 0);
      TD.rings.push({ k: "spl", x: ex, y: ey, r: s.bl, t: 0, max: 0.4, c: "boom" });
      tdFx(ex, ey, "#FFE79A", 12);
      tdSfx("spl");
      continue;
    }
    if (dist < 6 + TD_EN[e.t].r * 0.5 && s.k === "kg") {
      // Kryształowa gwiazdka: trafia i odbija się do najbliższego stwora, którego jeszcze nie trafiła (każde odbicie −15%, mistrz bez strat)
      e.pend = Math.max(0, (e.pend || 0) - s.dmg);
      tdHit(e, s.dmg, false, false, s.src, s.shred);
      tdFx(e.x, e.y, TDC.crysL, 4);
      s.hit.push(e);
      let nx = null,
        nd = 75;
      if (s.hops > 0)
        for (const o of TD.enemies) {
          if (o.hp <= 0 || s.hit.includes(o) || tdInInk(o)) continue;
          const d = Math.hypot(o.x - e.x, o.y - e.y);
          if (d < nd) (nd = d), (nx = o);
        }
      if (!nx) {
        s.done = true;
        continue;
      }
      s.hops--;
      s.tgt = nx;
      if (!s.full) s.dmg *= 0.85;
      continue;
    }
    if (dist < 6 + TD_EN[e.t].r * 0.5) {
      s.done = true;
      e.pend = Math.max(0, (e.pend || 0) - s.dmg);
      tdHit(e, s.dmg, s.k === "dia" || !!s.pc, false, s.src);
      // Diamentowa iglica: odłamki ranią stwory obok (połowa obrażeń)
      if (s.bl) {
        for (const o of TD.enemies) if (o !== e && o.hp > 0 && Math.hypot(o.x - e.x, o.y - e.y) < s.bl) tdHit(o, s.full ? s.dmg : s.dmg / 2, true, false, s.src);
        TD.rings.push({ k: "spl", x: e.x, y: e.y, r: s.bl, t: 0, max: 0.35, c: "boom" });
      }
      if (s.k === "ba") {
        // od 3. poziomu bańka pęka i spowalnia też stwory obok; na 5. stwory w bańce są osłabione
        for (const o of TD.enemies)
          if (o.hp > 0 && (o === e || (s.bspl && Math.hypot(o.x - e.x, o.y - e.y) < s.bspl))) {
            tdSlow(o, s.slow, s.sd);
            if (s.weak) (o.wk = Math.max(o.wk || 0, s.sd)), (o.wkF = s.weak);
          }
        // mistrzowska Bąbelkowa: bańka na chwilę zatrzymuje stwora (bossa nie)
        if (s.hold && e.hp > 0 && !TD_EN[e.t].boss && !(e.frImm > 0)) (e.freeze = Math.max(e.freeze || 0, s.hold)), (e.frImm = s.hold + 1.2);
        if (s.bspl) TD.rings.push({ k: "spl", x: e.x, y: e.y, r: s.bspl, t: 0, max: 0.3, c: "bub" });
        tdFx(e.x, e.y, "#CFEFFF", 4, true);
        tdSfx("slow");
      } else if (s.k === "lod") {
        // zamrożenie, potem chwila odporności – żeby nie dało się zamrozić stwora na stałe
        // mistrzowski Lodowy kryształ zamraża też stwory tuż obok
        for (const o of TD.enemies) {
          if (o.hp <= 0 || (o !== e && !(s.fspl && Math.hypot(o.x - e.x, o.y - e.y) < s.fspl))) continue;
          if (TD_EN[o.t].boss) tdSlow(o, 0.6, 1.2);
          else if (!(o.frImm > 0)) (o.freeze = Math.max(o.freeze || 0, s.frz)), (o.frImm = s.frz + 1.6);
        }
        if (s.fspl) TD.rings.push({ k: "spl", x: e.x, y: e.y, r: s.fspl, t: 0, max: 0.3, c: "bub" });
        tdFx(e.x, e.y, "#E6F9FF", 6, true);
      } else tdFx(e.x, e.y, s.k === "dia" ? "#EDE6FF" : TDC.crysL, s.k === "dia" ? 8 : 4);
      continue;
    }
    s.x += (dx / dist) * s.sp * dt;
    s.y += (dy / dist) * s.sp * dt;
  }
  TD.shots = TD.shots.filter((s) => !s.done);
}
function tdUpdMines() {
  const L = TD.L;
  L.mines.forEach(([x, y], i) => {
    if (!TD.st.mines[i]) return;
    const near = (e) => e.hp > 0 && !TD_EN[e.t].fly;
    if (!TD.enemies.some((e) => near(e) && Math.hypot(e.x - x, e.y - y) < 20)) return;
    TD.st.mines[i] = 0;
    // silna mina: obrażenia rosną z mapą i falą, przebija pancerz, a ocalałe stwory są oszołomione
    const dmg = TD_MINE.dmg * (1 + 0.3 * TD.lv) * (1 + 0.08 * TD.wave);
    for (const e of TD.enemies)
      if (near(e) && Math.hypot(e.x - x, e.y - y) < TD_MINE.r) {
        tdHit(e, dmg, true);
        if (e.hp > 0) tdSlow(e, 0.35, TD_MINE.stun);
      }
    TD.rings.push({ k: "spl", x, y, r: TD_MINE.r, t: 0, max: 0.45, c: "#C59BF2" });
    tdFx(x, y, "#C59BF2", 14);
    tdSfx("boom");
    buzz(30);
  });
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
  tdUpdMines();
  if (TD.mode !== "wave") return;
  for (const w of TD.towers) {
    if (w.stun > 0) {
      w.stun -= dt;
      continue;
    }
    if (TD_TOWERS[w.k].farm) tdFarm(w, dt);
    else if (tdPassive(w.k)) continue; // syrena i skarbiec nie strzelają
    else if ((w.cd -= dt) <= 0) w.cd = tdFire(w) ? tdStat(w, "rate") * (w.bC || 1) : 0.05;
  }
  tdUpdShots(dt);
  if (TD.queue.length || TD.enemies.length || TD.add.length) return;
  TD.inks = [];
  qEvt("wave", 1);
  if (TD.wave >= TD.L.waves) return void tdEnd(true);
  const bonus = tdWaveBonus(TD.L, TD.wave),
    bank = tdBankPay();
  TD.coins += bonus;
  const enGot = tdAddEn(1);
  TD.mode = "build";
  TD.shots = [];
  TD.joy = 1;
  TD.wave === TD.vdW && tdVendCome(); // w tej przerwie podpływa borsuk (56)
  for (const w of TD.towers) w.stun = 0;
  tdMsg(`Fala pokonana! +${bonus} monet` + (bank ? ` (+${bank} ze skarbca)` : "") + ", " + (enGot ? "+1 energii" : `energia pełna (${TD_EN_MAX}◆)`), 2.6);
  tdSfx("clear");
}
