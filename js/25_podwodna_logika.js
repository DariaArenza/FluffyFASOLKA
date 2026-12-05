// 25_podwodna_logika.js — Podwodna twierdza: stan gry (TD), trasy, ruch wrogów, wieże i pociski, miny, kryształy, fale, koniec gry i nagrody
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
  tdPal(levelIndex);
  TD = {
    mode: "build",
    lv: levelIndex,
    L,
    wave: 0,
    lives: L.lives,
    coins: L.coins,
    en: 2,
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
    seenTip = !!localStorage.getItem("fasolka_td_tip");
    localStorage.setItem("fasolka_td_tip", "1");
  } catch (err) {}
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
    tip = !localStorage.getItem("fasolka_td_pow");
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
      if (master && e.hp > 0 && !TD_EN[e.t].boss && TD_EN[e.t].lives < 3) (e.d = Math.max(0, e.d - 14)), (e.seg = 0), tdPosAt(e);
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
  } else if (w.k === "kr" || w.k === "jez") {
    // Kryształowa: od 3. poziomu strzela w kilka stworów naraz; Kryształowy jeżowiec – od razu w kilka
    const n = tdStat(w, "multi");
    for (let i = 0; i < Math.min(n, cand.length); i++) tdShot({ k: w.k, x: tx, y: ty - 6, tgt: cand[i][1], src: w, sp: w.k === "jez" ? 330 : 300, dmg, pc: master });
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
      else if (!(e.kbImm > 0)) (e.d = Math.max(0, e.d - kb * (TD_EN[e.t].lives >= 3 ? 0.5 : 1))), (e.seg = 0), tdPosAt(e), (e.kbImm = 1.5);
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
function tdEnd(win) {
  const L = TD.L,
    i = TD.lv,
    cleared = win ? L.waves : TD.wave - 1,
    perf = win && TD.lost === 0,
    cheese = cleared * L.perWave + (win ? L.winBonus : 0),
    hats = [];
  TDS.best[i] = Math.max(TDS.best[i] || 0, cleared);
  if (win) {
    TDS.won[i] = 1;
    TDS.unl = Math.max(TDS.unl, Math.min(TD_LEVELS.length, i + 2));
  }
  if (perf) TDS.perf[i] = 1;
  for (const h of TD_HATS)
    if (h.lv === i && (h.k === "win" ? win : perf) && HD[h.id] && !HS.disc[h.id]) {
      giveHat(h.id);
      hats.push({ id: h.id, nw: true });
    }
  if (cheese > 0) addCheese(cheese);
  tdSave();
  rapTd("end", win);
  TD.res = { win, cleared, ch: cheese, hats, perf, shown: false, t: 0 };
  TD.mode = win ? "win" : "lose";
  TD.menu = null;
  TD.shots = [];
  if (win) {
    TD.joy = 99;
    tdSfx("win");
  } else {
    TD.fear = 99;
    tdSfx("lose");
  }
}

// ---------- akcje gracza ----------
function tdPay(coins, energy) {
  if (TD.coins < coins) return void (tdMsg("Za mało monet", 1.4), tdSfx("nope")), false;
  if (TD.en < energy) return void tdSfx("nope"), void tdMsg(`Potrzeba ${energy}◆ – dokup energię: dotknij licznika ◆`, 2.4), false;
  TD.coins -= coins;
  TD.en -= energy;
  TD.menu = null;
  return true;
}
function tdBuild(x, y, k) {
  const cost = TD_TOWERS[k].cost;
  if (k === "sk" && tdBankCount() >= TD_SK_MAX) return void (tdSfx("nope"), tdMsg(`Najwyżej ${TD_SK_MAX} skarbce na mapie`, 1.8));
  if (!tdPay(cost, 0)) return;
  TD.towers.push({ k, x, y, lv: 0, cd: 0.2, stun: 0, aim: -1.57, anim: 0, spent: cost, fresh: cost, gen: TD_TOWERS[k].gen ? TD_TOWERS[k].gen[0] : 0 });
  tdFx(x, y - 6, TDC.stoneL, 8);
  tdSfx("build");
  rapTd("build", k);
}
function tdUpgrade(w) {
  const up = TD_TOWERS[w.k].up[w.lv];
  if (!up || !tdPay(up[0], up[1])) return;
  w.spent += up[0];
  if (TD.mode === "build") w.fresh = (w.fresh || 0) + up[0];
  w.lv += 1;
  tdFx(w.x, w.y - 14, TDC.crys, 12, true);
  tdSfx(tdLegend(w) || w.lv === TD_LVM - 1 ? "master" : "upg");
  if (tdLegend(w)) (TD.rings.push({ k: "power", x: w.x, y: w.y - 14, r: TD_LEG_R, t: 0, max: 0.9 }), tdMsg(TD_TOWERS[w.k].n + " – Legenda!", 2.2), (TD.joy = 1.5));
  rapTd("up", w.k);
}
// Zwrot przy sprzedaży: 70%, ale monety wydane w tej samej przerwie wracają w całości (cofnięcie pomyłki)
function tdRefund(w) {
  const fresh = TD.mode === "build" ? w.fresh || 0 : 0;
  return Math.round(0.7 * (w.spent - fresh) + fresh);
}
function tdSell(w) {
  const back = tdRefund(w);
  TD.coins += back;
  rapTd("sell", w.k);
  TD.towers = TD.towers.filter((t) => t !== w);
  TD.menu = null;
  tdText(w.x, w.y - 20, "+" + back);
  tdFx(w.x, w.y - 6, TDC.stoneL, 8);
  tdSfx("coin");
}
function tdCutAlgae(i) {
  if (!tdPay(TD_ALG.cost, 0)) return;
  TD.st.alg[i] = 0;
  const a = TD.L.algae[i];
  tdFx(a.x, a.y, TDC.kelp, 12);
  tdFx(a.pad[0], a.pad[1], TDC.kelp, 10);
  tdMsg("Algi wycięte – nowy krąg!", 2);
  tdSfx("cut");
}
function tdBreakJam() {
  if (!tdPay(0, TD_JAM)) return;
  TD.st.jam = 1;
  tdFx(TD.L.jam.x, TD.L.jam.y, C.rockL, 18);
  tdMsg("Zator rozbity – nowy krąg!", 2);
  tdSfx("boom");
  buzz(30);
}
function tdOpenRuins() {
  if (TD.st.ruins || !tdPay(0, TD_RUIN)) return;
  TD.st.ruins = 1;
  tdFx(TD.L.ruins.x, TD.L.ruins.y - 20, TDC.crys, 16, true);
  tdMsg("Ruiny otwarte – wrogowie płyną dłuższą drogą!", 2.6);
  tdSfx("upg");
}
// Skrzynia kapitana Prozura (mapa wraku): otwierana za darmo, w środku TD_CHEST◆ energii (nadmiar ponad TD_EN_MAX przepada)
function tdOpenChest(i) {
  if (TD.st.chests[i]) return;
  if (TD.en >= TD_EN_MAX) return void (tdSfx("nope"), tdMsg(`Energia pełna (${TD_EN_MAX}◆) – najpierw ją wydaj`, 1.8));
  const [x, y] = TD.L.chests[i],
    got = tdAddEn(TD_CHEST);
  TD.st.chests[i] = 1;
  TD.menu = null;
  tdText(x, y - 30, "+" + got + "◆", TDC.crys);
  tdFx(x, y - 14, "#FFD45E", 16);
  tdFx(x, y - 10, TDC.crys, 10, true);
  tdMsg("Skarb Prozura! +" + got + "◆ energii", 2.2);
  // kryształki lecą łukiem do licznika energii (rysuje tdPzCoinFly w 26h); przy „Mniej ruchu” bez animacji
  if (!CALM) for (let k = 0; k < 2 * got; k++) (TD.cfly = TD.cfly || []).push({ x: x + 8 * Math.sin(k * 2.3), y: y - 16, t0: T, d: 0.08 * k, k: 40 * Math.sin(k * 1.7) });
  TD.joy = 1.5;
  tdSfx("crys");
  tdSfx("upg");
}
// Wymiana monet na 1◆ (okienko z licznika energii w HUD); każda kolejna droższa
function tdSwapEn() {
  if (TD.en >= TD_EN_MAX) return void (tdSfx("nope"), tdMsg(`Energia pełna (${TD_EN_MAX}◆)`, 1.6));
  const cost = tdSwapCost();
  if (!tdPay(cost, 0)) return;
  TD.swapN += 1;
  tdAddEn(1);
  tdMsg(`+1◆ za ${cost} monet · następna: ${tdSwapCost()}`, 1.8);
  tdSfx("crys");
  rapTd("swap", cost);
  tdOpen("swap", 0, 0, null); // okienko zostaje otwarte – można kupić kolejną
}
function tdBuyMine(i) {
  if (TD.st.mines[i] || !tdPay(TD_MINE.cost, 0)) return;
  TD.st.mines[i] = 1;
  tdSfx("build");
}
// Moc myszki-strażniczki: wszyscy wrogowie na 3 s zamknięci w bańkach
function tdMousePower() {
  if (TD.mode !== "wave" || !TD.power) return;
  TD.power = 0;
  TD.joy = 1.5;
  const [x, y] = TD.L.mouse;
  TD.rings.push({ k: "power", x, y: y - 12, r: 420, t: 0, max: 0.8 });
  for (const e of TD.enemies) if (e.hp > 0) {
    e.freeze = 3;
    tdFx(e.x, e.y, "#DFF6FF", 5, true);
  }
  try {
    localStorage.setItem("fasolka_td_pow", "1");
  } catch (err) {}
  tdMsg("Bańka ochronna!", 1.4);
  rapTd("power");
  tdSfx("power");
}
// Perłopław: w czasie fali co gen s wyhodowuje kryształek energii
function tdFarm(w, dt) {
  const pool = tdFarmPool() - (TD.fpool || 0), // wspólny limit wszystkich perłopławów na falę
    cap = Math.min(tdFarmCap(w), (w.fn || 0) + pool),
    got = w.fn || 0;
  w.gen = Math.min(w.gen, tdStat(w, "gen")); // po ulepszeniu odliczanie nie może być dłuższe niż nowy czas
  if (got >= cap || (w.gen -= dt) > 0) return;
  w.gen = tdStat(w, "gen");
  w.anim = 1;
  const n = tdAddEn(Math.min(tdMaster(w) ? 2 : 1, cap - got));
  w.fn = got + n;
  TD.fpool = (TD.fpool || 0) + n;
  if (!n) return void tdText(w.x, w.y - 30, "max ◆", "#BDEFFF");
  tdText(w.x, w.y - 30, "+" + n + "◆", "#BDEFFF");
  tdFx(w.x, w.y - 14, TDC.crys, 8, true);
  tdSfx("crys");
}
// ---------- łączenie wież (mutacje) ----------
function tdCanMerge(w) {
  return !!w && !TD_TOWERS[w.k].mut && !TD_TOWERS[w.k].nomix && !tdPassive(w.k);
}
// Sąsiednie wieże, z którymi można połączyć wieżę w
function tdMergeNear(w) {
  if (!tdCanMerge(w)) return [];
  return tdMergeAround(w).filter((o) => o.lv === w.lv);
}
// Sąsiednie wieże do łączenia bez względu na poziom (do podpowiedzi)
function tdMergeAround(w) {
  if (!tdCanMerge(w)) return [];
  return TD.towers.filter((o) => o !== w && tdCanMerge(o) && Math.hypot(o.x - w.x, o.y - w.y) <= TD_MERGE_D);
}
function tdMergeStart(w) {
  TD.menu = null;
  if (TD.en < TD_MERGE) return void (tdSfx("nope"), tdMsg(`Łączenie kosztuje ${TD_MERGE}◆ energii – zbuduj perłopław`, 2.2));
  if (!tdMergeNear(w).length)
    return void (tdSfx("nope"), tdMsg(tdMergeAround(w).length ? `Połączyć można tylko wieże na tym samym poziomie (${w.lv + 1})` : "Obok nie stoi żadna wieża do połączenia", 2.2));
  TD.merge = w;
  tdMsg("Dotknij sąsiedniej wieży, żeby je połączyć", 3);
  tdSfx("tap");
}
function tdMerge(a, b) {
  const m = tdMixOf(a.k, b.k);
  TD.merge = null;
  if (!m || a.lv !== b.lv || !tdPay(0, TD_MERGE)) return;
  a.k = m;
  // mutacja zostaje na tym samym poziomie co łączone wieże
  a.spent += b.spent;
  a.kills = (a.kills || 0) + (b.kills || 0);
  a.fresh = 0;
  a.cd = 0.4;
  a.stun = 0;
  a.anim = 1;
  TD.towers = TD.towers.filter((t) => t !== b);
  TD.rings.push({ k: "power", x: a.x, y: a.y - 14, r: 50, t: 0, max: 0.7 });
  tdFx(b.x, b.y - 10, TDC.crys, 10, true);
  tdFx(a.x, a.y - 14, "#F7C6E6", 16, true);
  tdMsg("Mutacja! Powstał(a): " + TD_TOWERS[m].n, 2.6);
  rapTd("merge", m);
  TD.joy = 1.5;
  tdSfx("mutate");
}
// ---------- aury i skarbiec (nowe wieże) ----------
// Liczy wzmocnienia każdej wieży: bC – mnożnik czasu między strzałami, bR – zasięgu, bD – obrażeń, bP – przebija pancerz.
// Syrena: najsilniejsza w zasięgu (się nie sumują). Legenda (15. poziom): +TD_LEG_D obrażeń wieżom w promieniu TD_LEG_R.
function tdAuras() {
  const sy = TD.towers.filter((s) => TD_TOWERS[s.k].aura),
    leg = TD.towers.filter(tdLegend);
  for (const w of TD.towers) {
    let h = 0,
      r = 0,
      a = 0,
      pc = 0,
      l = 0;
    if (!tdPassive(w.k)) {
      for (const s of sy)
        if (s.stun > 0 ? false : Math.hypot(s.x - w.x, s.y - w.y) <= tdStat(s, "rng")) {
          h = Math.max(h, tdStat(s, "haste"));
          r = Math.max(r, tdStat(s, "srng"));
          a = Math.max(a, tdStat(s, "amp"));
          if (tdMaster(s)) pc = 1;
        }
    }
    for (const g of leg) if (g !== w && Math.hypot(g.x - w.x, g.y - w.y) <= TD_LEG_R) l = TD_LEG_D;
    w.bC = 1 - h;
    w.bR = 1 + r;
    w.bD = 1 + a + l;
    w.bP = pc;
    w.buf = h > 0 || l > 0; // do rysowania nutek / poświaty
  }
}
function tdBankCount() {
  return TD.towers.filter((w) => TD_TOWERS[w.k].bank).length;
}
// Złoty pył: stwór pokonany w zasięgu skarbca (od 3. poziomu) daje dodatkowe monety – liczy się najlepszy skarbiec
function tdDust(e) {
  let d = 0;
  for (const w of TD.towers) if (TD_TOWERS[w.k].bank && Math.hypot(w.x - e.x, w.y - 12 - e.y) <= tdStat(w, "rng")) d = Math.max(d, tdStat(w, "dust"));
  return d;
}
// Wypłata skarbców po fali: każdy płaci swoje, a odsetki (najlepszy skarbiec) liczą się od monet przed wypłatą
function tdBankPay() {
  let sum = 0,
    rate = 0,
    cap = 0;
  for (const w of TD.towers) {
    if (!TD_TOWERS[w.k].bank) continue;
    const pay = tdStat(w, "pay");
    sum += pay;
    if (tdStat(w, "int") > rate) (rate = tdStat(w, "int")), (cap = tdStat(w, "imax"));
    tdText(w.x, w.y - 34, "+" + pay, "#FFD24A");
    tdFx(w.x, w.y - 16, "#FFD45E", 8);
    w.anim = 1;
  }
  const inter = Math.min(cap, Math.floor(TD.coins * rate));
  if (inter > 0) sum += inter;
  TD.coins += sum;
  if (sum) tdSfx("coin");
  return sum;
}
// ---------- pętla ----------
// Tło: bąbelki, rybki i świecący plankton (niezależne od mapy).
function tdAmbUpd(dt) {
  const A = TDamb;
  if (!A.ready) {
    A.ready = true;
    for (let i = 0; i < 26; i++) A.bubbles.push({ x: Math.random() * TD_W, y: Math.random() * TD_H, r: 1 + 2.6 * Math.random(), v: 12 + 20 * Math.random(), ph: 6 * Math.random() });
    for (let i = 0; i < 7; i++) A.fish.push({ x: Math.random() * TD_W, y: 60 + 420 * Math.random(), v: (8 + 10 * Math.random()) * (Math.random() < 0.5 ? -1 : 1), s: 0.6 + 0.6 * Math.random() });
    for (let i = 0; i < 14; i++) A.motes.push({ x: Math.random() * TD_W, y: Math.random() * TD_H, ph: 6 * Math.random(), v: 3 + 5 * Math.random() });
  }
  for (const b of A.bubbles) if ((b.y -= b.v * dt) < -10) Object.assign(b, { y: TD_H + 10, x: Math.random() * TD_W });
  for (const f of A.fish) {
    f.x += f.v * dt;
    if (f.x > TD_W + 30) f.x = -30;
    else if (f.x < -30) f.x = TD_W + 30;
  }
  for (const m of A.motes) if ((m.y -= m.v * dt) < -10) m.y = TD_H + 10;
  // Rzadki gość w tle: żółw albo płaszczka-olbrzym powoli przepływa przez wodę
  if (!A.big && (A.bigT -= dt) <= 0) {
    const dir = Math.random() < 0.5 ? 1 : -1;
    tdSfx("whale");
    A.big = { x: dir > 0 ? -70 : TD_W + 70, y: 80 + 440 * Math.random(), v: dir * (9 + 5 * Math.random()), k: Math.random() < 0.6 ? "turtle" : "manta", s: 0.9 + 0.4 * Math.random() };
  }
  if (A.big) {
    A.big.x += A.big.v * dt;
    if (A.big.x < -90 || A.big.x > TD_W + 90) {
      A.big = null;
      A.bigT = 35 + 35 * Math.random();
    }
  }
}
function updateTD(dt) {
  if (menuOpen || popupOpen) return;
  // otwarte okienko opisu stworów (#bestP, `45`) zatrzymuje falę
  if (tdInfoPaused()) return;
  tdAmbUpd(dt);
  if (!TD.L) return;
  tdVendUpd(dt); // borsuk-nurek (56)
  // przyspieszenie ×2/×4: kilka zwykłych kroków na klatkę (pociski nie przeskakują celów)
  if (TD.mode === "wave") {
    if (TD.speed > 1) rapTd("fast", dt);
    for (let i = 0; i < TD.speed && TD.mode === "wave"; i++) tdSim(dt);
  }
  else if (TD.mode === "build") tdSim(dt);
  for (const p of TD.fx) {
    p.life -= dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= 0.94;
    p.vy = p.vy * 0.94 + (p.bub ? -30 : 40) * dt;
  }
  TD.fx = TD.fx.filter((p) => p.life > 0);
  for (const t of TD.txt) {
    t.t += dt;
    t.y -= 18 * dt;
  }
  TD.txt = TD.txt.filter((t) => t.t < 1);
  for (const r of TD.rings) r.t += dt;
  TD.rings = TD.rings.filter((r) => r.t < r.max);
  if (TD.msg && (TD.msg.t -= dt) <= 0) TD.msg = null;
  TD.joy = Math.max(0, TD.joy - dt);
  TD.fear = Math.max(0, TD.fear - dt);
  TD.back = Math.max(0, TD.back - dt);
  TD.gateFx = Math.max(0, TD.gateFx - dt / 1.4);
  // Okienko z nowymi czapkami chwilę po wygranej.
  const R = TD.res;
  if (R && !R.shown && (R.t += dt) > 1.2) {
    R.shown = true;
    if (R.hats.length) showChest(R.hats, R.hats.length > 1 ? "Dwie czapeczki z głębin!" : "Czapeczka z głębin!");
  }
}
