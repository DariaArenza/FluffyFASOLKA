// 25_podwodna_logika.js — Podwodna twierdza: stan gry (TD), trasy, ruch wrogów, wieże i pociski, miny, kryształy, fale, wygrana i nagrody
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Tryby TD.mode: "select" wybór mapy, "build" przerwa między falami, "wave" trwa fala, "win" / "lose" koniec.
let TD = { mode: "select", sel: 0 },
  TDcacheKey = "";
const TDamb = { bub: [], fish: [], init: 0 };
function tdBuildRoute(pts) {
  if (!pts) return null;
  const P = [];
  let d = 0;
  for (let t = 0; t < pts.length; t++) {
    const [l, e, c] = pts[t];
    (t > 0 && (d += Math.hypot(l - pts[t - 1][0], e - pts[t - 1][1])), P.push({ x: l, y: e, k: c || "", d }));
  }
  return { pts: P, len: d };
}
function tdCurRoute() {
  return TD.st.ruins && TD.rB ? TD.rB : TD.rA;
}
function tdStart(i) {
  const L = TD_LEVELS[i];
  ((TD = {
    mode: "build",
    lv: i,
    L,
    wave: 0,
    lives: L.lives,
    coins: L.coins,
    en: 1,
    towers: [],
    enemies: [],
    shots: [],
    fx: [],
    txt: [],
    rings: [],
    q: [],
    qT: 0,
    speed: 1,
    menu: null,
    msg: null,
    lost: 0,
    t: 0,
    joy: 0,
    fear: 0,
    back: 0,
    rA: tdBuildRoute(L.A),
    rB: tdBuildRoute(L.B),
    st: { ruins: 0, jam: 0, alg: L.algae.map(() => 1), mines: L.mines.map(() => 0) },
    crys: L.crys.map(([t, l], e) => ({ x: t, y: l, ch: 0.4 + 0.3 * e })),
    res: null,
  }),
    (TDcacheKey = ""));
  let tipSeen = 0;
  try {
    tipSeen = +localStorage.getItem("fasolka_td_tip") || 0;
  } catch (t) {}
  tdMsg(
    tipSeen ? L.name + " – postaw wieże i zacznij falę!" : "Dotknij kamiennego kręgu, aby postawić wieżę",
    4,
  );
  try {
    localStorage.setItem("fasolka_td_tip", "1");
  } catch (t) {}
}
function tdMsg(t, l) {
  TD.msg = { s: t, t: l || 2.5, max: l || 2.5 };
}
// Wszystkie aktywne kręgi pod wieże (z odsłoniętymi spod alg i zatoru)
function tdPads() {
  const L = TD.L,
    out = L.pads.map(([t, l]) => ({ x: t, y: l }));
  (L.algae.forEach((t, l) => {
    TD.st.alg[l] || out.push({ x: t.pad[0], y: t.pad[1], from: "alg" });
  }),
    L.jam && TD.st.jam && out.push({ x: L.jam.x, y: L.jam.y, from: "jam" }));
  return out;
}
function tdTowerAt(t, l) {
  return TD.towers.find((e) => e.x === t && e.y === l);
}
function tdStat(t, l) {
  const e = TD_TOWERS[t.k];
  return e[l][t.lv];
}
// Pozycja na trasie dla przebytej drogi d
function tdPosAt(e) {
  const r = e.route.pts;
  for (; e.si < r.length - 2 && e.d > r[e.si + 1].d;) e.si++;
  const t = r[e.si],
    l = r[e.si + 1],
    c = Math.max(1e-4, l.d - t.d),
    o = Math.max(0, Math.min(1, (e.d - t.d) / c));
  ((e.x = t.x + (l.x - t.x) * o), (e.y = t.y + (l.y - t.y) * o), (e.k = l.k), (e.dx = Math.sign(l.x - t.x)));
}
function tdSpawn(t) {
  const L = TD.L,
    l = TD_EN[t],
    e = TD.wave - 1,
    c = "boss" === t ? L.bossMul * L.hpMul * (1 + 0.05 * L.waves) : L.hpMul * (1 + 0.14 * e),
    o = Math.round(l.hp * c),
    i = {
      t,
      hp: o,
      max: o,
      sp: l.sp * (1 + 0.02 * e),
      d: 0,
      si: 0,
      route: tdCurRoute(),
      x: 0,
      y: 0,
      k: "",
      dx: 1,
      slow: 0,
      slowF: 1,
      infl: 0,
      inflated: 0,
      scd: l.stun ? l.stun[0] * 0.6 : 0,
      ph: 6.28 * Math.random(),
      hit: 0,
      off: "fish" === t ? (Math.random() - 0.5) * 10 : 0,
    };
  (tdPosAt(i), TD.enemies.push(i), "boss" === t && (tdMsg("Nadpływa Wielka płaszczka!", 3), tdSfx("boss")));
}
function tdStartWave() {
  if ("build" !== TD.mode) return;
  ((TD.wave += 1),
    (TD.q = tdWave(TD.L, TD.wave - 1)),
    (TD.qT = TD.q.length ? TD.q[0][1] : 0),
    (TD.mode = "wave"),
    (TD.menu = null),
    tdMsg(TD.wave === TD.L.waves ? "Ostatnia fala!" : "Fala " + TD.wave, 1.6),
    tdSfx("wave"));
}
function tdFx(t, l, e, c, o) {
  for (let i = 0; i < (c || 8); i++) {
    const c = 6.283 * Math.random(),
      a = 20 + 60 * Math.random();
    TD.fx.push({
      x: t,
      y: l,
      vx: Math.cos(c) * a,
      vy: Math.sin(c) * a - 20,
      r: 1.5 + 2.5 * Math.random(),
      c: e,
      life: 0.5 + 0.4 * Math.random(),
      max: 0.9,
      bub: o,
    });
  }
}
function tdText(t, l, e, c) {
  TD.txt.push({ x: t, y: l, s: e, c: c || "#FFE79A", t: 0 });
}
function tdHit(e, t) {
  if (e.hp <= 0) return;
  (e.infl > 0 && (t *= 0.6), (e.hp -= t), (e.hit = 0.12));
  "puff" === e.t &&
    !e.inflated &&
    e.hp < 0.5 * e.max &&
    e.hp > 0 &&
    ((e.inflated = 1), (e.infl = 3), tdFx(e.x, e.y, "#F9C5D5", 6, 1), tdSfx("puff"));
  if (e.hp <= 0) {
    const l = TD_EN[e.t];
    ((TD.coins += l.gold),
      tdText(e.x, e.y - 14, "+" + l.gold, "#FFE07A"),
      tdFx(e.x, e.y, "boss" === e.t ? "#C9B6F2" : "#DFF6FF", "boss" === e.t ? 26 : 9, 1),
      tdSfx("boss" === e.t ? "bossdie" : "pop"),
      "boss" === e.t && (TD.joy = 2.5, tdMsg("Wielka płaszczka pokonana!", 2.5)),
      (TD.joy = Math.max(TD.joy, 0.5)));
  }
}
function tdFire(w) {
  const k = w.k,
    rng = tdStat(w, "rng"),
    tx = w.x,
    ty = w.y - 12;
  let best = null,
    bp = -1;
  for (const e of TD.enemies) {
    if (e.hp <= 0) continue;
    if (Math.hypot(e.x - tx, e.y - ty) > rng) continue;
    const p = e.d / e.route.len + ("boss" === e.t ? 0.001 : 0);
    p > bp && ((bp = p), (best = e));
  }
  if (!best) return !1;
  ((w.aim = Math.atan2(best.y - ty, best.x - tx)), (w.anim = 1));
  const dmg = tdStat(w, "dmg");
  "kr" === k
    ? (TD.shots.push({ k, x: tx, y: ty - 6, tgt: best, sp: 280, dmg }), tdSfx("kr"))
    : "ko" === k
      ? (TD.shots.push({
          k,
          x: tx,
          y: ty - 4,
          sx: tx,
          sy: ty - 4,
          tx: best.x,
          ty: best.y,
          t: 0,
          dur: Math.max(0.25, Math.hypot(best.x - tx, best.y - ty) / 190),
          dmg,
          spl: tdStat(w, "spl"),
        }),
        tdSfx("ko"))
      : "ba" === k
        ? (TD.shots.push({ k, x: tx, y: ty - 4, tgt: best, sp: 170, dmg, slow: tdStat(w, "slow"), sd: tdStat(w, "sd") }),
          tdSfx("ba"))
        : (tdHit(best, dmg),
          TD.rings.push({ k: "beam", x: tx, y: ty - 12, x2: best.x, y2: best.y, t: 0, max: 0.25 }),
          tdSfx("st"));
  return !0;
}
function tdUpdShots(dt) {
  for (const s of TD.shots) {
    if ("ko" === s.k) {
      s.t += dt;
      const l = Math.min(1, s.t / s.dur);
      ((s.x = s.sx + (s.tx - s.sx) * l), (s.y = s.sy + (s.ty - s.sy) * l - 34 * Math.sin(Math.PI * l)));
      if (l >= 1) {
        s.done = 1;
        for (const e of TD.enemies) e.hp > 0 && Math.hypot(e.x - s.tx, e.y - s.ty) < s.spl && tdHit(e, s.dmg);
        (TD.rings.push({ k: "spl", x: s.tx, y: s.ty, r: s.spl, t: 0, max: 0.35 }), tdFx(s.tx, s.ty, "#F7A8C9", 6));
      }
      continue;
    }
    const e = s.tgt;
    if (!e || e.hp <= 0) {
      s.done = 1;
      continue;
    }
    const l = e.x - s.x,
      c = e.y - s.y,
      o = Math.hypot(l, c);
    if (o < 6 + TD_EN[e.t].r * 0.5) {
      ((s.done = 1), tdHit(e, s.dmg));
      "ba" === s.k
        ? ((e.slow = Math.max(e.slow, s.sd)), (e.slowF = Math.min(e.slowF < 1 && e.slow > 0 ? e.slowF : 1, s.slow)), tdFx(e.x, e.y, "#CFEFFF", 4, 1))
        : tdFx(e.x, e.y, TDC.crysL, 4);
      continue;
    }
    ((s.x += (l / o) * s.sp * dt), (s.y += (c / o) * s.sp * dt));
  }
  TD.shots = TD.shots.filter((t) => !t.done);
}
function tdEnemySpeed(e) {
  const l = TD_EN[e.t];
  let t = e.sp;
  (e.slow > 0 && (t *= e.slowF), e.infl > 0 && (t *= 0.7));
  const c = e.k;
  ("+" === c ? (t *= 1.6) : "-" === c ? (t *= 0.6) : "b" === c ? (t *= 2) : "s" === c && (t *= 0.85));
  if (!l.fly)
    for (let c = 0; c < TD.L.algae.length; c++)
      if (TD.st.alg[c]) {
        const o = TD.L.algae[c];
        if (Math.hypot(e.x - o.x, e.y - o.y) < TD_ALG.r) {
          t *= TD_ALG.slow;
          break;
        }
      }
  return t;
}
function tdUpdEnemies(dt) {
  for (const e of TD.enemies) {
    if (e.hp <= 0) continue;
    ((e.hit = Math.max(0, e.hit - dt)),
      e.slow > 0 && ((e.slow -= dt), e.slow <= 0 && (e.slowF = 1)),
      e.infl > 0 && (e.infl -= dt),
      (e.d += tdEnemySpeed(e) * dt),
      tdPosAt(e));
    const l = TD_EN[e.t];
    if (l.stun && ((e.scd -= dt), e.scd <= 0)) {
      ((e.scd = l.stun[0]), TD.rings.push({ k: "stun", x: e.x, y: e.y, r: l.stun[1], t: 0, max: 0.6 }), tdSfx("stun"));
      for (const t of TD.towers) Math.hypot(t.x - e.x, t.y - e.y) < l.stun[1] && (t.stun = l.stun[2]);
    }
    if (e.d >= e.route.len) {
      ((e.hp = 0),
        (e.gone = 1),
        (TD.lives = Math.max(0, TD.lives - l.lives)),
        (TD.lost += l.lives),
        (TD.fear = 1.2),
        TD.rings.push({ k: "base", x: TD.L.base[0], y: TD.L.base[1] - 24, r: 40, t: 0, max: 0.5 }),
        tdSfx("hurt"),
        buzz(40));
      TD.lives <= 0 && tdEnd(!1);
    }
  }
  TD.enemies = TD.enemies.filter((t) => t.hp > 0);
}
function tdUpdMines() {
  TD.L.mines.forEach(([x, y], i) => {
    if (!TD.st.mines[i]) return;
    for (const e of TD.enemies)
      if (e.hp > 0 && !TD_EN[e.t].fly && Math.hypot(e.x - x, e.y - y) < 20) {
        TD.st.mines[i] = 0;
        const t = TD_MINE.dmg * (1 + 0.25 * TD.lv);
        for (const l of TD.enemies) l.hp > 0 && !TD_EN[l.t].fly && Math.hypot(l.x - x, l.y - y) < TD_MINE.r && tdHit(l, t);
        (TD.rings.push({ k: "spl", x, y, r: TD_MINE.r, t: 0, max: 0.45, c: "#C59BF2" }),
          tdFx(x, y, "#C59BF2", 14),
          tdSfx("boom"),
          buzz(30),
          (TDcacheKey = ""));
        break;
      }
  });
}
function tdSim(dt) {
  TD.t += dt;
  for (const t of TD.crys) t.ch = Math.min(1, t.ch + dt / 22);
  if ("wave" === TD.mode) {
    if (TD.q.length && ((TD.qT -= dt), TD.qT <= 0)) {
      const [t] = TD.q.shift();
      (tdSpawn(t), (TD.qT = TD.q.length ? TD.q[0][1] : 0));
    }
    (tdUpdEnemies(dt), tdUpdMines());
    if ("wave" !== TD.mode) return;
    for (const w of TD.towers) {
      if (((w.anim = Math.max(0, w.anim - 3 * dt)), w.stun > 0)) {
        w.stun -= dt;
        continue;
      }
      ((w.cd -= dt), w.cd <= 0 && (tdFire(w) ? (w.cd = tdStat(w, "rate")) : (w.cd = 0.05)));
    }
    if ((tdUpdShots(dt), !TD.q.length && !TD.enemies.length)) {
      if (TD.wave >= TD.L.waves) return void tdEnd(!0);
      const t = 20 + 5 * TD.wave;
      ((TD.coins += t),
        (TD.en += 1),
        (TD.mode = "build"),
        (TD.shots = []),
        tdMsg(`Fala pokonana! +${t} monet, +1 energii`, 2.6),
        (TD.joy = 1),
        tdSfx("clear"));
      for (const t of TD.towers) t.stun = 0;
    }
  } else for (const t of TD.towers) t.anim = Math.max(0, t.anim - 3 * dt);
}
function tdEnd(win) {
  const L = TD.L,
    i = TD.lv,
    cleared = win ? L.waves : TD.wave - 1,
    perf = win && 0 === TD.lost,
    hats = [];
  let ch = cleared * L.perWave + (win ? L.winBonus : 0);
  ((TDS.best[i] = Math.max(TDS.best[i] || 0, cleared)),
    win && ((TDS.won[i] = 1), (TDS.unl = Math.max(TDS.unl, Math.min(TD_LEVELS.length, i + 2)))),
    perf && (TDS.perf[i] = 1));
  for (const t of TD_HATS)
    t.lv === i && ("win" === t.k ? win : perf) && !HS.disc[t.id] && HD[t.id] && (giveHat(t.id), hats.push({ id: t.id, nw: !0 }));
  (ch > 0 && addCheese(ch),
    tdSave(),
    (TD.res = { win, cleared, ch, hats, perf, shown: 0, t: 0 }),
    (TD.mode = win ? "win" : "lose"),
    (TD.menu = null),
    (TD.shots = []),
    win ? ((TD.joy = 99), sfx("win")) : ((TD.fear = 99), tdSfx("lose")));
}
// Akcje gracza
function tdBuild(x, y, k) {
  const t = TD_TOWERS[k];
  if (TD.coins < t.cost) return void tdMsg("Za mało monet", 1.4);
  ((TD.coins -= t.cost),
    TD.towers.push({ k, x, y, lv: 0, cd: 0.2, stun: 0, aim: -1.57, anim: 0, spent: t.cost }),
    (TD.menu = null),
    tdFx(x, y - 6, TDC.stoneL, 8),
    tdSfx("build"));
}
function tdUpgrade(w) {
  const t = TD_TOWERS[w.k].up[w.lv];
  if (!t) return;
  if (TD.coins < t[0]) return void tdMsg("Za mało monet", 1.4);
  if (TD.en < t[1]) return void tdMsg("Za mało energii – zbieraj kryształy", 1.8);
  ((TD.coins -= t[0]),
    (TD.en -= t[1]),
    (w.spent += t[0]),
    (w.lv += 1),
    (TD.menu = null),
    tdFx(w.x, w.y - 14, TDC.crys, 12, 1),
    tdSfx("upg"));
}
function tdSell(w) {
  const t = Math.round(0.7 * w.spent);
  ((TD.coins += t),
    (TD.towers = TD.towers.filter((t) => t !== w)),
    (TD.menu = null),
    tdText(w.x, w.y - 20, "+" + t),
    tdFx(w.x, w.y - 6, TDC.stoneL, 8),
    tdSfx("coin"));
}
function tdCutAlgae(i) {
  if (TD.coins < TD_ALG.cost) return void tdMsg("Za mało monet", 1.4);
  ((TD.coins -= TD_ALG.cost), (TD.st.alg[i] = 0), (TD.menu = null), (TDcacheKey = ""));
  const t = TD.L.algae[i];
  (tdFx(t.x, t.y, TDC.kelp, 12), tdFx(t.pad[0], t.pad[1], TDC.kelp, 10), tdMsg("Algi wycięte – nowy krąg!", 2), tdSfx("cut"));
}
function tdBreakJam() {
  if (TD.en < TD_JAM) return void tdMsg("Potrzeba " + TD_JAM + " energii", 1.6);
  ((TD.en -= TD_JAM), (TD.st.jam = 1), (TD.menu = null), (TDcacheKey = ""));
  (tdFx(TD.L.jam.x, TD.L.jam.y, TDC.rockL, 18), tdMsg("Zator rozbity – nowy krąg!", 2), tdSfx("boom"), buzz(30));
}
function tdToggleRuins() {
  if (TD.st.ruins) return;
  if (TD.en < TD_RUIN) return void tdMsg("Potrzeba " + TD_RUIN + " energii", 1.6);
  ((TD.en -= TD_RUIN), (TD.st.ruins = 1), (TD.menu = null), (TDcacheKey = ""));
  (tdFx(TD.L.ruins.x, TD.L.ruins.y - 20, TDC.crys, 16, 1), tdMsg("Ruiny otwarte – wrogowie płyną dłuższą drogą!", 2.6), tdSfx("upg"));
}
function tdBuyMine(i) {
  if (TD.st.mines[i]) return;
  if (TD.coins < TD_MINE.cost) return void tdMsg("Za mało monet", 1.4);
  ((TD.coins -= TD_MINE.cost), (TD.st.mines[i] = 1), (TD.menu = null), tdSfx("build"));
}
function tdCollect(c) {
  ((c.ch = 0), (TD.en += 1), tdText(c.x, c.y - 18, "+1", "#BDEFFF"), tdFx(c.x, c.y - 8, TDC.crys, 10, 1), tdSfx("crys"));
}
// Tło: bąbelki i rybki niezależne od mapy
function tdAmbUpd(dt) {
  if (!TDamb.init) {
    TDamb.init = 1;
    for (let t = 0; t < 26; t++)
      TDamb.bub.push({ x: Math.random() * TD_W, y: Math.random() * TD_H, r: 1 + 2.6 * Math.random(), v: 12 + 20 * Math.random(), ph: 6 * Math.random() });
    for (let t = 0; t < 7; t++)
      TDamb.fish.push({ x: Math.random() * TD_W, y: 60 + 420 * Math.random(), v: (8 + 10 * Math.random()) * (Math.random() < 0.5 ? -1 : 1), s: 0.6 + 0.6 * Math.random() });
  }
  for (const t of TDamb.bub) ((t.y -= t.v * dt), t.y < -10 && ((t.y = TD_H + 10), (t.x = Math.random() * TD_W)));
  for (const t of TDamb.fish) ((t.x += t.v * dt), t.x > TD_W + 30 ? (t.x = -30) : t.x < -30 && (t.x = TD_W + 30));
}
function updateTD(dt) {
  if (menuOpen || popupOpen) return;
  tdAmbUpd(dt);
  if (!TD.L) return;
  const t = dt * (("wave" === TD.mode && TD.speed) || 1);
  ("wave" === TD.mode || "build" === TD.mode) && tdSim(t);
  for (const l of TD.fx) ((l.life -= dt), (l.x += l.vx * dt), (l.y += l.vy * dt), (l.vx *= 0.94), (l.vy = l.vy * 0.94 + (l.bub ? -30 : 40) * dt));
  TD.fx = TD.fx.filter((t) => t.life > 0);
  for (const l of TD.txt) ((l.t += dt), (l.y -= 18 * dt));
  TD.txt = TD.txt.filter((t) => t.t < 1);
  for (const l of TD.rings) l.t += dt;
  ((TD.rings = TD.rings.filter((t) => t.t < t.max)),
    TD.msg && ((TD.msg.t -= dt), TD.msg.t <= 0 && (TD.msg = null)),
    (TD.joy = Math.max(0, TD.joy - dt)),
    (TD.fear = Math.max(0, TD.fear - dt)),
    TD.back > 0 && (TD.back -= dt));
  if (TD.res && !TD.res.shown && ((TD.res.t += dt), TD.res.t > 1.2)) {
    TD.res.shown = 1;
    TD.res.hats.length &&
      showChest(TD.res.hats, TD.res.hats.length > 1 ? "Dwie czapeczki z głębin!" : "Czapeczka z głębin!");
  }
}
