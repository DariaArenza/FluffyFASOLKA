// 48b_kawa_bossowie.js — Kraina kawy: bossowie 8. fali – dane (KW_BOSS), wejście, ruch, fazy (co 1/3 zdrowia),
// ataki (wachlarze, spirale, ściany z przerwą, strumienie espresso, krążące filiżanki), pomocnicy i wielki wybuch.
// Rysunki bossów: 49c_kawa_bossowie_wyglad.js (kwBossDraw).
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).

// hp – zdrowie, hw/hh – połowa szerokości/wysokości pola trafień, att – ataki w kolejnych fazach, cd – przerwa między atakami (s)
const KW_BOSS = {
  mlynek: { n: "Mechaniczny Młynek", hp: 140, hw: 52, hh: 58, cd: 2.2, att: [["fan", "fan2"], ["fan", "spiral", "minions"], ["spiral", "rainB", "fan2", "minions"]], min: "ziarno" },
  cupcake: { n: "Cupcake Golem", hp: 170, hw: 60, hh: 50, cd: 2.2, att: [["cherry", "sprinkle"], ["cherry", "stomp", "sprinkle"], ["stomp", "cherry", "minions", "sprinkle"]], min: "babeczka" },
  latte: { n: "Golem Latte", hp: 170, hw: 62, hh: 50, cd: 2.5, att: [["wall", "aim"], ["wall", "steam", "aim"], ["steam", "wall", "minions", "aim"]], min: "filizanka" },
  ekspres: { n: "Wielki Ekspres", hp: 196, hw: 58, hh: 60, cd: 2.5, att: [["jet", "fan"], ["jet", "steam", "fan2"], ["jet2", "steam", "fan2", "minions"]], min: "motyl" },
  krol: { n: "Król Cappuccino", hp: 221, hw: 56, hh: 52, cd: 2.4, att: [["wall", "cups"], ["cups", "spiral", "wall"], ["spiral2", "cups", "wall", "minions"]], min: "duch" },
};
function kwBossStart(k) {
  const D = KW_BOSS[k],
    hp = Math.round(D.hp * KW_BOSS_HP * (KW.hard ? KW_HARD.boss : 1));
  KW.boss = { k, n: D.n, x: VW / 2, y: -140, by: Math.min(190, VH * 0.24), hp, max: hp, hw: D.hw, hh: D.hh, ph: 0, t: 0, at: 2.2, ent: 2.2, act: null, ai: 0, hit: 0, mx: 0, dmgB: 0, dead: 0 };
}
function kwBossHit(d) {
  const B = KW.boss;
  if (!B || B.dead || B.ent > 0) return;
  ((B.hp -= d), (B.hit = 0.1), (B.dmgB += d));
  // co kilkanaście obrażeń wypada ziarno, żeby dało się odbudować broń
  B.dmgB >= 14 && ((B.dmgB = 0), KW.picks.push({ k: "bean", x: B.x + kwR(-30, 30), y: B.y + 30, vx: kwR(-60, 60), vy: -60, t: 0 }));
  const ph = B.hp / B.max > 0.66 ? 0 : B.hp / B.max > 0.33 ? 1 : 2;
  if (ph > B.ph) {
    ((B.ph = ph), (B.at = 1.2), (B.act = null), (B.ai = 0));
    (kwDropBonus(B.x, B.y + 40), kwRing(B.x, B.y, "#FFE6B8", 0.6, 120), (CALM || (KW.shake = 0.3)), kwSfx("phase"));
    KW.banner = { s: ph > 1 ? "Ostatnia faza!" : "Boss się złości!", sub: "", t: 0.6, boss: 1 };
  }
  if (B.hp <= 0) {
    ((B.hp = 0), (B.dead = 1), (B.dt = 0), (B.act = null), (KW.shots = []), (KW.jets = []), (KW.endT = 2));
    for (const e of KW.en) kwActive(e) && kwHitEn(e, 99);
    (kwBurst(B.x, B.y, 40, ["#FFF1DE", "#E9A54C", KW.pal.b, KW.pal.c, "#FFD27A"], 320, "steam"), kwRing(B.x, B.y, "#FFFFFF", 0.9, 220), kwSfx("bossdie"), buzz(60));
    CALM || ((KW.flash = 0.4), (KW.shake = 0.6));
    KW.joy = 3;
  }
}
// pociski: wachlarz n pocisków w stronę statku
function kwFan(x, y, n, spread, k, v) {
  const a0 = Math.atan2(KW.pl.y - y, KW.pl.x - x);
  for (let i = 0; i < n; i++) {
    const a = a0 + (n > 1 ? (i / (n - 1) - 0.5) * spread : 0);
    kwShot(x, y, Math.cos(a) * v, Math.sin(a) * v, k);
  }
}
function kwRadial(x, y, n, k, v, off) {
  for (let i = 0; i < n; i++) {
    const a = (off || 0) + (6.283 * i) / n;
    kwShot(x, y, Math.cos(a) * v, Math.sin(a) * v, k);
  }
}
// rząd pocisków przez cały ekran z przerwą do przelecenia
function kwWall(y, k, v) {
  const gap = kwR(60, VW - 60),
    n = Math.ceil(VW / 26);
  for (let i = 0; i <= n; i++) {
    const x = 8 + i * ((VW - 16) / n);
    Math.abs(x - gap) > 34 && kwShot(x, y, 0, v, k);
  }
}
function kwMinions(k, n) {
  for (let i = 0; i < n; i++) {
    const e = kwMakeEn(k, KW.boss.x + (i - (n - 1) / 2) * 40, KW.boss.y + 30);
    ((e.st = "free"), (e.vx = (i - (n - 1) / 2) * 50), (e.vy = 90 + 10 * KW.lv), (e.hp = e.max = Math.max(1, Math.round(e.hp * 0.7))));
    KW.en.push(e);
  }
}
// rozpoczęcie ataku: krótkie od razu, dłuższe ustawiają B.act (obsługa w kwBossAct)
function kwBossAttack(B, a) {
  const v = 1 + 0.06 * KW.lv + 0.08 * B.ph,
    y = B.y + B.hh * 0.6;
  switch (a) {
    case "fan":
      kwFan(B.x, y, 5, 0.8, "bean", 175 * v);
      break;
    case "fan2":
      (kwFan(B.x - 30, y, 4, 0.6, "bean", 170 * v), kwFan(B.x + 30, y, 4, 0.6, "bean", 170 * v));
      break;
    case "aim":
      B.act = { k: "aim", t: 0, n: 3 + B.ph, e: 0 };
      break;
    case "spiral":
    case "spiral2":
      B.act = { k: a, t: 0, e: 0, a: Math.random() * 6 };
      break;
    case "rainB":
      for (let i = 0; i < 9; i++) kwShot(B.x + kwR(-50, 50), y, kwR(-90, 90), kwR(40, 120), "bean"), (KW.shots[KW.shots.length - 1].g = 140);
      break;
    case "cherry":
      kwFan(B.x, y, 3 + (B.ph > 1 ? 2 : 0), 0.9, "cherry", 125 * v);
      break;
    case "sprinkle":
      for (let i = 0; i < 12 + 4 * B.ph; i++) kwShot(B.x + kwR(-60, 60), y, kwR(-130, 130), kwR(-160, -40), "berry"), (KW.shots[KW.shots.length - 1].g = 260);
      break;
    case "stomp":
      B.act = { k: "stomp", t: 0, tx: KW.pl.x };
      break;
    case "wall":
      kwWall(y, "latte" === B.k ? "milk" : "foam", 120 * v);
      B.ph > 1 && (B.act = { k: "wall2", t: 0 });
      break;
    case "steam":
      kwRadial(B.x, B.y, 14 + 2 * B.ph, "foam", 140 * v, Math.random());
      break;
    case "jet":
    case "jet2": {
      const xs = "jet2" === a ? [KW.pl.x, Math.random() < 0.5 ? KW.pl.x - 110 : KW.pl.x + 110] : [KW.pl.x];
      for (const x of xs) KW.jets.push({ x: Math.max(30, Math.min(VW - 30, x)), w: 30, warn: 0.9, on: 1.1, y0: y });
      kwSfx("steam");
      break;
    }
    case "cups":
      for (let i = 0; i < 4 + B.ph; i++) KW.shots.push({ x: B.x, y: B.y, vx: 0, vy: 0, k: "cup", r: 9, t: 0, orb: { a: (6.283 * i) / (4 + B.ph), r: 78, t: 1.6 + 0.25 * i } });
      break;
    case "minions":
      kwMinions(KW_BOSS[B.k].min, 2 + (B.ph > 1 ? 1 : 0));
      break;
  }
  "jet" !== a && "jet2" !== a && "minions" !== a && kwSfx("bossshot");
}
function kwBossAct(B, dt) {
  const A = B.act;
  A.t += dt;
  const v = 1 + 0.06 * KW.lv + 0.08 * B.ph;
  if ("spiral" === A.k || "spiral2" === A.k) {
    if ((A.e -= dt) <= 0) {
      A.e = 0.1;
      A.a += 0.42;
      const arms = "spiral2" === A.k ? 3 : 2;
      for (let i = 0; i < arms; i++) {
        const a = A.a + (6.283 * i) / arms;
        kwShot(B.x, B.y + 10, Math.cos(a) * 140 * v, Math.sin(a) * 140 * v, "krol" === B.k ? "foam" : "bean");
      }
    }
    A.t > 2.4 && (B.act = null);
  } else if ("aim" === A.k) {
    (A.e -= dt) <= 0 && ((A.e = 0.28), A.n--, kwFan(B.x, B.y + B.hh * 0.6, 1, 0, "milk", 210 * v));
    A.n <= 0 && (B.act = null);
  } else if ("stomp" === A.k) {
    // boss rusza nad statek, a po chwili tupie: pierścień pocisków
    B.mx = (A.tx - B.x) * 2.2;
    A.t > 0.9 && (kwRadial(B.x, B.y + 20, 12 + 2 * B.ph, "berry", 150 * v, Math.random()), kwRing(B.x, B.y + 40, "#FFD2E4", 0.5, 110), (CALM || (KW.shake = 0.25)), kwSfx("stomp"), (B.act = null), (B.mx = 0));
  } else if ("wall2" === A.k) A.t > 0.9 && (kwWall(B.y + B.hh * 0.6, "latte" === B.k ? "milk" : "foam", 120 * v), (B.act = null));
}
function kwBossUpd(dt) {
  const B = KW.boss;
  ((B.t += dt), (B.hit = Math.max(0, B.hit - dt)));
  if (B.dead) {
    B.dt += dt;
    // seria małych wybuchów, potem znika
    Math.random() < dt * 12 && kwBurst(B.x + kwR(-B.hw, B.hw), B.y + kwR(-B.hh, B.hh), 6, ["#FFF1DE", "#E9A54C", KW.pal.c], 160, "steam");
    B.dt > 1.3 && (KW.boss = null);
    return;
  }
  if (B.ent > 0) {
    // po wejściu ent musi być równe 0 (nie ujemne), bo trafienia sprawdzają !B.ent
    (B.ent -= dt) <= 0 && (B.ent = 0);
    B.y = B.by - 260 * Math.pow(Math.max(0, B.ent) / 2.2, 2);
    return;
  }
  // kołysanie w poziomie; w późniejszych fazach szybciej
  const tx = VW / 2 + Math.sin(B.t * (0.45 + 0.12 * B.ph)) * (VW / 2 - B.hw - 14);
  B.x += ((B.act && B.mx ? B.x + B.mx * dt * 3 : tx) - B.x) * Math.min(1, dt * (B.mx ? 3 : 1.6));
  B.x = Math.max(B.hw, Math.min(VW - B.hw, B.x));
  B.y = B.by + 10 * Math.sin(B.t * 0.9);
  if (B.act) kwBossAct(B, dt);
  else if ((B.at -= dt) <= 0) {
    const L = KW_BOSS[B.k].att[B.ph];
    kwBossAttack(B, L[B.ai++ % L.length]);
    B.at = KW_BOSS[B.k].cd / (1 + 0.22 * B.ph) / (0.9 + 0.1 * KW.st.fire);
  }
  // strumienie espresso: ostrzeżenie, potem słup kawy
  for (const j of KW.jets) {
    if (j.warn > 0) {
      (j.warn -= dt) <= 0 && kwSfx("jet");
      continue;
    }
    j.on -= dt;
    Math.abs(KW.pl.x - j.x) < j.w / 2 + 8 && KW.pl.y > j.y0 && kwHurt();
  }
  KW.jets = KW.jets.filter((j) => j.warn > 0 || j.on > 0);
  // zderzenie ze statkiem
  Math.abs(KW.pl.x - B.x) < B.hw * 0.8 && Math.abs(KW.pl.y - B.y) < B.hh * 0.8 && kwHurt();
}
