// 25c_niebo_stwory_ruch.js — Little Bean Defense, logika stworów: pojawianie się (tdSpawn, tdFoeChild, tdFoeNew), obrażenia (tdHit), prędkość, spowolnienie,
// cofanie, ruch i moce co klatkę (tdUpdEnemies, tdUpdMore), włóczka Kota Kłębusia. Stan gry, trasy, wieże i przebieg fali – 25.
function tdSpawn(type, mul) {
  const e = tdFoeNew(type, mul),
    def = TD_EN[type];
  // iskierki lecą parą: druga dostaje partnerkę
  if (def.twin) {
    const o = TD.enemies.find((q) => q.t === type && q.hp > 0 && !q.tw);
    if (o) ((o.tw = e), (e.tw = o), (e.twB = 1));
  }
  TD.enemies.push(e);
  kartSpawn(e); // karty (34b)
  tdAlbumMeet(type); // pierwsze spotkanie – okienko z albumu (29e)
  if (def.boss) {
    // pełny boss wchodzi z cieniem i wstążką (29f), słabsi – tylko z napisem
    if (!e.gm) TD.bossIn = { t: 0, k: type };
    else tdMsg("Nadlatuje " + def.n + "!", 3);
    tdSfx({ boss: "boss", smo: "boss", kot: "boss3" }[tdRodz(type)] || "boss2");
  }
}
// Mały stwór z innego stwora (latawce z balonika, siewki z nasionek, wracająca iskierka): na trasie route w miejscu d
function tdFoeChild(type, route, d, mul, o) {
  const e = tdFoeNew(type, mul);
  e.gm = 0;
  e.route = route;
  e.d = Math.max(0, Math.min(route.len - 1, d));
  Object.assign(e, o);
  tdPosAt(e);
  TD.enemies.push(e);
  return e;
}
// Nowy stwór na początku trasy (jeszcze nie na mapie)
function tdFoeNew(type, mul) {
  const L = TD.L,
    def = TD_EN[type],
    n = TD.wave - 1,
    hp = Math.round(def.hp * tdHpMul(L, type, n) * (mul || 1)),
    e = {
      t: type,
      hp,
      max: hp,
      gm: mul && mul < 1 ? mul : 0,
      sp: def.sp * tdSpMul(L, n),
      d: 0,
      seg: 0,
      route: tdCurRoute(),
      x: 0,
      y: 0,
      k: "",
      dir: 1,
      slow: 0,
      slowF: 1,
      gust: 0, // ile s jeszcze niesie go podmuch Porywacza
      gustF: 1,
      gustCd: def.gust ? def.gust[0] * (0.3 + 0.4 * Math.random()) : 0,
      mist: 0, // ile s jeszcze trwa osłona z mgły
      mistCd: def.mist ? def.mist[0] * (0.3 + 0.4 * Math.random()) : 0,
      stunCd: def.stun ? def.stun[0] * 0.6 : 0,
      ph: 6.28 * Math.random(),
      hit: 0,
      umb: def.umb ? def.umb[0] : 0, // ile ciosów przyjmie jeszcze parasol
      jmpCd: def.jump ? def.jump[0] * (0.4 + 0.4 * Math.random()) : 0,
      jmp: 0, // ile s jeszcze trwa skok
      fogCd: 0,
      seedCd: def.seed ? def.seed[0] * 0.6 : 0,
      welCd: def.weln ? def.weln[0] * 0.6 : 0,
      off: tdRodz(type) === "lat" ? (Math.random() - 0.5) * 10 : 0, // stado nie leci gęsiego
    };
  zyDaj(e); // żywioł stwora (24j)
  tdPosAt(e);
  return e;
}
// Obrażenia po pancerzu stwora t: od trafienia odejmuje się pancerz, ale zostaje co najmniej TD_ARM_MIN ciosu
const TD_ARM_MIN = 0.3;
// krusz – ile pancerza już zdjęto (33d)
function tdArmDmg(t, dmg, pierce, krusz) {
  const arm = Math.max(0, (TD_EN[t].armor || 0) - (krusz || 0));
  return arm && !pierce ? Math.max(TD_ARM_MIN * dmg, dmg - arm) : dmg;
}
// pierce – ignoruje pancerz (Kryształowa-mistrz); quiet – bez białego błysku
// src – wieża, która zadała cios (liczy pokonane stwory w src.kills)
// Wzmocnienie z altany (tdAuras): src.bD – mnożnik obrażeń.
function tdHit(e, dmg, pierce, quiet, src) {
  if (e.hp <= 0) return;
  const lam = tdMocPrzed(e, src), // moce wież (24g)
    p = tdUmbrella(e);
  if (p) {
    p.umb = Math.max(0, p.umb - (!TD_WTOR && src && (lam || tdMoc(src, "zdz")) ? 3 : 1));
    TD.rings.push({ k: "umb", x: p.x, y: p.y - 12, x2: e.x, y2: e.y, t: 0, max: 0.35 });
    tdSfx(p.umb ? "umb" : "umb0");
    return;
  }
  if (src && src.bD) dmg *= src.bD;
  dmg *= kartTraf(e, src, dmg) * drzTraf(e, src) * zyTraf(e, src, uczTraf(e, src)); // „Pierwszy błysk”, „Kruszenie” (33d), żywioł (24j), stwory znają tę wieżę (36)
  const def = TD_EN[e.t];
  // Meteorowy żuk: poniżej połowy zdrowia pancerz pęka, a żuk przyspiesza
  if (def.pek && !e.pek && e.hp < def.pek[0] * e.max) ((e.pek = 1), (e.sp *= def.pek[1]), tdFx(e.x, e.y, "#8C7BB8", 10));
  dmg = tdArmDmg(e.t, dmg, pierce || lam || e.pek, (e.krusz || 0) + (kar("panc") ? 0.5 * (def.armor || 0) : 0));
  if (e.wk > 0) dmg *= 1 + (e.wkF || 0);
  if (e.mist > 0) dmg *= def.mist[2]; // Duch chmur w osłonie z mgły
  if (e.tarS > 0) dmg = tdTarHit(e, dmg); // tarcza Tęczowego żółwia (33)
  // kubraczek z włóczki przyjmuje obrażenia pierwszy
  if (e.kubS > 0) {
    const k = Math.min(e.kubS, dmg);
    e.kubS -= k;
    dmg -= k;
    if (e.kubS <= 0) (tdFx(e.x, e.y, "#F5AE8E", 7), tdFx(e.x, e.y, "#FFF6E8", 5)); // pruje się na kłaczki
  }
  uczLicz(src, Math.min(dmg, e.hp)); // 36
  const hp0 = e.hp;
  e.hp -= dmg;
  if (!quiet) e.hit = 0.12;
  if (e.hp > 0 && !def.boss && e.hp < 0.12 * e.max && kar("dob")) ((e.hp = 0), tdFx(e.x, e.y, "#FFFFFF", 5)); // „Zamiatanie”
  if (e.hp > 0) tdMocPo(e, src);
  prTraf(e, src, hp0 - Math.max(0, e.hp)); // obrażenia wieży (37)
  if (e.hp > 0) return;
  // iskierka z pary: gdy druga żyje, ta wróci – monety dopiero za obie (tdUpdMore)
  if (def.twin && e.tw && e.tw.hp > 0) {
    TD.back.push({ k: e.t, t: 0, max: def.twin, tw: e.tw, b: e.twB, mx: e.max, kub: e.kub, kb: e.kbSum || 0 });
    TD.rings.push({ k: "pop", t0: e.t, x: e.x, y: e.y - def.fly, s: tdEnK(e.t), t: 0, max: POP_MAX[e.t] });
    tdSfx("x_" + tdRodz(e.t));
    return;
  }
  tdMocPop(e, src);
  jajGrzej(e); // Smocze jajo (24k)
  trujPop(e); // „Rozsiewanie” Muchomora (24m)
  kartPop(e);
  if (def.split) for (let i = 0; i < def.split[1]; i++) tdFoeChild(def.split[0], e.route, e.d - 11 * i, def.split[2], { gold: 1, sm: 0.8, off: 7 * (i - 1) });
  if (src) src.kills = (src.kills || 0) + 1;
  const boss = !!def.boss;
  // słabsi bossowie (mniej zdrowia) dają proporcjonalnie mniej monet
  const gold = kartZloto(boss && e.gm ? Math.round(def.gold * e.gm) : e.gold || def.gold * (def.twin && e.tw ? 2 : 1) + drzNapiwek(e));
  TD.coins += gold;
  tdCoinFly(e.x, e.y, gold);
  qEvt("kill", 1);
  oblLad(e); // moc myszki (34d)
  tdGoldText(e.x, e.y - 14, gold);
  TD.rings.push({ k: "pop", t0: e.t, x: e.x, y: e.y - (def.fly || 0), s: tdEnK(e.t), t: 0, max: POP_MAX[e.t] }); // znika po swojemu (28z)
  tdSfx("x_" + tdRodz(e.t));
  TD.joy = Math.max(TD.joy, boss ? 2.5 : 0.5);
  if (boss) tdMsg(def.n + " pokonany!", 2.5);
}
// Parasolnik osłania stwory idące za nim tą samą drogą (nie innych Parasolników i nie bossów); zwraca tego, który przyjmie cios
function tdUmbrella(e) {
  const d = TD_EN[e.t];
  if (d.umb || d.boss) return null;
  return TD.enemies.find((p) => p.umb > 0 && p.hp > 0 && p.route === e.route && p.d > e.d && p.d - e.d < TD_EN[p.t].umb[1]) || null;
}
function tdEnemySpeed(e) {
  if (e.freeze > 0) return 0;
  if (e.jmp > 0) return TD_EN[e.t].jump[1] / TD_EN[e.t].jump[2]; // w skoku nic go nie spowalnia
  if (e.pch > 0) return ZJ.puch.dal / ZJ.puch.lot; // niesie go puch (35)
  let sp = e.sp * tdSpiesz(e) * zjSpeed(e) * drzSzyb(e); // ostatnie się spieszą (34), wielki podmuch (35)
  if (e.d > 0.75 * e.route.len && kar("miod")) sp *= 0.7;
  if (e.slow > 0) sp *= e.slowF;
  const cis = e.cis > 0; // „Pod wiatr” (24g): nic nie przyspiesza
  if (e.gust > 0 && !cis) sp *= e.gustF;
  if (cis && (e.k === "+" || e.k === "w")) return sp;
  if (e.k === "-" && (!TD.chm || TD_EN[e.t].noCloud)) return sp; // Kryształowy ptak przelatuje nad chmurą
  if (e.k === "w") return sp * buWiatrK(e); // zmienny wiatr (32)
  sp *= { "+": 1.6, "-": 0.6, b: 2, s: 0.85 }[e.k] || 1;
  return sp;
}
// Spowolnienie: liczy się najsilniejsze
// sila – moc „Silny ciąg” Wiatraczka działa też na Kometkę (33)
function tdSlow(e, f, time, sila) {
  if (TD_EN[e.t].noSlow && !sila) return;
  e.slow = Math.max(e.slow, time);
  e.slowF = Math.min(e.slowF, f);
}
// Odrzucenie do tyłu trasy (Gejzer, mistrz Wiru): po każdym chwila odporności, a łącznie stwór może się cofnąć
// najwyżej o TD_KB_MAX – inaczej mocny Wir/Gejzer ze spowolnieniem trzymał stwory w miejscu bez końca (fala się nie kończyła)
const TD_KB_MAX = 160;
// w – wieża, która cofa („Oszołomienie”, 33d)
function tdKnock(e, d, w) {
  if (TD_EN[e.t].noKb || e.jmp > 0 || e.kbImm > 0 || (e.kbSum || 0) >= tdKbMax()) return;
  if (w) d *= zyWiatrQ(w, e); // lód i powietrze odporne na wiatr (24j)
  d = Math.min(d, tdKbMax() - (e.kbSum || 0), e.d);
  e.kbSum = (e.kbSum || 0) + d;
  e.d -= d;
  e.seg = 0;
  tdPosAt(e);
  e.kbImm = 1.5;
  if (drzW(w, "pod2")) tdStop(e, 0.5);
}
function tdUpdEnemies(dt) {
  for (const e of TD.enemies) {
    if (e.hp <= 0) continue;
    e.hit = Math.max(0, e.hit - dt);
    if (e.kbImm > 0) e.kbImm -= dt;
    if (e.stopIm > 0) e.stopIm -= dt;
    if (e.ice > 0) e.ice -= dt;
    if (e.slow > 0 && (e.slow -= dt) <= 0) e.slowF = 1;
    if (e.wk > 0) e.wk -= dt;
    if (e.cis > 0) e.cis -= dt;
    if (e.gust > 0) e.gust -= dt;
    if (e.mist > 0) e.mist -= dt;
    if (e.freeze > 0) e.freeze -= dt;
    else if (e.pch > 0) e.pch -= dt;
    const def = TD_EN[e.t];
    if (TD.routeB && e.d < TD.forkD) e.route = tdCurRoute(); // przed rozwidleniem decyduje zwrotnica
    const d0 = e.d;
    e.d += tdEnemySpeed(e) * dt;
    tdPosAt(e);
    if (e.route.kubD && d0 < e.route.kubD && e.d >= e.route.kubD) tdKubGive(e); // zszedł z dywanika
    const awake = !(e.freeze > 0); // w obłoku myszki moce stworów czekają
    if (awake && def.far) tdFarMoce(e, def, dt); // tarcza żółwia, leczenie ćmy, etapy Smoka (33)
    // Zając co kilka sekund robi długi skok (na wodospadzie i tuż przed bazą nie skacze)
    if (e.jmp > 0) e.jmp -= dt * (awake ? 1 : 0);
    else if (def.jump && awake && (e.jmpCd -= dt) <= 0 && e.k !== "b" && e.route.len - e.d > def.jump[1] + 40) {
      e.jmpCd = def.jump[0];
      e.jmp = def.jump[2];
      tdSfx("jump");
    }
    // Ślimak zostawia za sobą kłębki leczącej mgiełki
    if (def.fog && awake && (e.fogCd -= dt) <= 0) {
      e.fogCd = def.fog[0];
      TD.fog.push({ x: e.x, y: e.y + 3, t: 0, max: def.fog[1], r: def.fog[2], h: def.fog[3], ph: e.d });
    }
    // Królowa dmuchawców gubi nasionka, z których wyrastają siewki
    if (def.seed && awake && (e.seedCd -= dt) <= 0) {
      e.seedCd = def.seed[0];
      for (let i = 0; i < def.seed[1]; i++) {
        const q = { route: e.route, d: Math.max(0, e.d - 34 - 26 * i), seg: 0, t: def.seed[2] };
        tdPosAt(q);
        TD.seeds.push({ k: def.seed[2], route: e.route, d: q.d, x0: e.x, y0: e.y - 22, x: q.x, y: q.y, t: -0.15 * i, max: 1.7 });
      }
      tdSfx("seed");
    }
    // Porywacz co kilka sekund podmuchem przyspiesza stwory obok (nie siebie, nie innych Porywaczy i nie bossa)
    if (def.gust && awake && (e.gustCd -= dt) <= 0) {
      e.gustCd = def.gust[0];
      TD.rings.push({ k: "gust", x: e.x, y: e.y, r: def.gust[1], t: 0, max: 0.8 });
      for (const o of TD.enemies) if (o.hp > 0 && !TD_EN[o.t].gust && !TD_EN[o.t].boss && Math.hypot(o.x - e.x, o.y - e.y) < def.gust[1]) ((o.gust = def.gust[3]), (o.gustF = def.gust[2]));
      tdSfx("gust");
    }
    // Duch chmur co kilka sekund osłania się mgłą
    if (def.mist && awake && (e.mistCd -= dt) <= 0) {
      e.mistCd = def.mist[0];
      e.mist = def.mist[1];
      tdSfx("mist");
    }
    // Kot Kłębuś co kilka sekund rzuca kłębkiem w najcenniejszą wieżę w zasięgu; bez celu czeka z rzutem
    if (def.weln && awake && (e.welCd -= dt) < 1) {
      const w = tdWelCel(e, def.weln[1]);
      if (!w) e.welCd = 1;
      else if (e.welCd <= 0) {
        e.welCd = def.weln[0];
        const [x, y] = weKotLapa(e);
        TD.welna.push({ w, x, y, t: 0, max: 0.7, s: def.weln[2] });
        tdSfx("wel");
      }
    }
    // Burzowy wieloryb co kilka sekund grzmi i ogłusza pobliskie wieże
    if (def.stun && awake && (e.stunCd -= dt) <= 0) {
      e.stunCd = def.stun[0] * (e.faza === 2 ? 0.6 : 1);
      TD.rings.push({ k: "stun", x: e.x, y: e.y, r: def.stun[1], t: 0, max: 0.6 });
      tdSfx("stun");
      for (const w of TD.towers) if (Math.hypot(w.x - e.x, w.y - e.y) < def.stun[1]) w.stun = w.stunMax = tdOslona(w, def.stun[2]);
    }
    if (e.d >= e.route.len) {
      if (kartBaza(e)) continue; // „Zła droga” (34b)
      e.hp = 0;
      if (TD.tarcza && !def.boss) {
        // „Tarcza kryształu” (33d): pierwszy w fali nic nie zabiera
        TD.tarcza = 0;
        TD.rings.push({ k: "tarcza", x: TD.L.base[0], y: TD.L.base[1] - 24, r: 46, t: 0, max: 0.8 });
        tdMsg("Tarcza kryształu!", 1.6);
        tdSfx("tarcza");
        continue;
      }
      if (kupKoc(e)) continue; // „Miękki koc” kupca (38)
      TD.lives = Math.max(0, TD.lives - def.lives * (kar("krucha") ? 2 : 1));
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
  tdUpdMore(dt);
  TD.enemies = TD.enemies.filter((e) => e.hp > 0);
}
// ---------- włóczka Kota Kłębusia ----------
// w.wel – ile s wieża jest jeszcze oplątana (nie strzela, altana nie wzmacnia); dotknięcie wieży (27) rozplątuje ją od razu
function tdWelCel(e, r) {
  let best = null;
  for (const w of TD.towers) if (!(w.wel > 0) && !TD.welna.some((q) => q.w === w) && Math.hypot(w.x - e.x, w.y - e.y) < r && (!best || w.spent > best.spent)) best = w;
  return best;
}
function tdUpdWelna(dt) {
  for (const q of TD.welna) {
    if ((q.t += dt) < q.max || !TD.towers.includes(q.w)) continue;
    if (!((q.w.wel = q.w.welMax = tdOslona(q.w, q.s)) > 0)) continue; // „Pełna osłona” altany
    tdSfx("wel1");
    if (TD.welN++ < 2) tdMsg("Dotknij oplątanej wieży, aby ją rozplątać!", 3);
  }
  TD.welna = TD.welna.filter((q) => q.t < q.max && TD.towers.includes(q.w));
}
function tdUntie(w) {
  w.wel = 0;
  w.cd = Math.min(w.cd, 0.1);
  TD.rings.push({ k: "wel", x: w.x, y: w.y - 18 * tdTopK(), t: 0, max: 0.6 });
  tdSfx("wel0");
}
// Mgiełka ślimaka, nasionka królowej, kłębki kota i wracające iskierki
function tdUpdMore(dt) {
  tdUpdWelna(dt);
  for (const f of TD.fog) f.t += dt;
  TD.fog = TD.fog.filter((f) => f.t < f.max);
  if (TD.fog.length)
    for (const e of TD.enemies) {
      e.heal = 0;
      if (e.hp <= 0 || e.hp >= e.max || TD_EN[e.t].fog || TD_EN[e.t].boss) continue;
      const f = TD.fog.find((q) => Math.hypot(q.x - e.x, q.y - e.y) < q.r);
      if (f) ((e.hp = Math.min(e.max, e.hp + e.max * f.h * dt)), (e.heal = 1));
    }
  for (const s of TD.seeds) if ((s.t += dt) >= s.max) (tdFoeChild(s.k, s.route, s.d), tdAlbumMeet(s.k));
  TD.seeds = TD.seeds.filter((s) => s.t < s.max);
  for (const b of TD.back) {
    if (b.tw.hp <= 0)
      b.t = 99; // druga też pokonana albo doleciała do bazy – ta już nie wróci
    else if ((b.t += dt) >= b.max) {
      const e = tdFoeChild(b.k, b.tw.route, b.tw.d - 14, 1, { tw: b.tw, twB: b.b, kub: b.kub, max: b.mx, hp: Math.round((TD_EN[b.k].twinHp || 0.6) * b.mx) });
      e.kbSum = Math.max(b.kb, b.tw.kbSum || 0); // limit cofania przechodzi na wracającą – inaczej Podmuch cofał siostry w kółko i fala się nie kończyła
      b.tw.tw = e;
      TD.rings.push({ k: "twin", x: e.x, y: e.y - 6, t: 0, max: 0.5 });
      tdSfx("twin");
    }
  }
  TD.back = TD.back.filter((b) => b.t < b.max);
}
