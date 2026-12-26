// 24k_niebo_ogien.js — Little Bean Defense: trzy wieże ognia (soc Słoneczna soczewka, lam Lampiony, jaj Smocze jajo): dane, moce i działanie.
// Czwarta wieża ognia, Kaflowy piecyk, jest w 24c, a samo podpalanie (piePal, zyTick) w 24j. Każda robi coś innego:
//   soc – ciągły promień w najsilniejszego stwora, tym mocniejszy, im dłużej świeci w tego samego (na bossy),
//   lam – w ciszy zbiera zapas, potem wypuszcza wszystkie lampiony naraz: lecą powoli i wybuchają w grupie,
//   jaj – grzeje stwory tuż obok, a pokonane stwory ogrzewają jajo; wykluty smoczek leci drogą od bazy do portalu.
// OGN_FIRE, OGN_TXT i TD_LOT służą też wieżom wody i ziemi (24l, 24m).
// Woła: tdSkyFire (24c) – OGN_FIRE, tdUpdShots (25) – lamLot, tdHit (25c) – jajGrzej, tdSim (25) – smokTick, tdStartWave (25) – ognStart.
// Pola wieży: soc – cel, grzS (ile s świeci), prom (stwory pod promieniem), promT; lam – zap; jaj – cie. Rysunki: 28zb.
Object.assign(TD_TOWERS, {
  soc: {
    n: "Słoneczna soczewka",
    d: "Świeci czterema promieniami: najmocniejszym w najsilniejszego stwora w zasięgu, a trzema słabszymi w inne. Im dłużej świeci w tego samego, tym mocniej bije, a w pełni rozgrzany główny promień go podpala. Najlepsza na bossów.",
    lvMax: 4,
    cost: 90,
    up: [
      [65, 0],
      [110, 0],
      [165, TD_MASTER_EN],
    ],
    dmg: [5, 8, 12, 17, 16],
    rng: [118, 123, 128, 135, 135],
    rate: [0.4, 0.4, 0.4, 0.4, 0.4],
    naj: [3, 3, 3.5, 4, 4], // ile razy mocniej bije w pełni rozgrzany promień
    grz: [4, 3.7, 3.4, 3, 3], // po ilu s jest w pełni rozgrzany
    ogp: [5, 8, 11, 15, 15],
    ogs: [2, 2, 2, 2.5, 2.5],
    pam: [0, 0, 0, 1, 0], // ciepło przechodzi na następnego stwora
    pry: [3, 3, 3, 3, 3], // promienie boczne: razem cztery, bo to słońce (użytkowniczka, 26.12.2026)
    prk: [0.2, 0.2, 0.2, 0.2, 0.4], // część obrażeń w bocznym promieniu; przy 0,3 i mocniejszym głównym sama soczewka wygrywała 80–100% gier
    lv4: "rozgrzany promień nie stygnie przy zmianie stwora",
    lv4b: "boczne promienie biją dwa razy mocniej",
    way: ["Pamięć ciepła", "Pryzmat"],
    wayI: ["☀", "✳"],
  },
  lam: {
    n: "Lampiony",
    d: "Gdy w zasięgu nie ma stworów, zbiera zapas lampionów, a potem wypuszcza wszystkie naraz. Lecą powoli i wybuchają ogniem w środku grupy. Gdy cel zniknie, szukają następnego.",
    lvMax: 4,
    cost: 80,
    up: [
      [60, 0],
      [100, 0],
      [150, TD_MASTER_EN],
    ],
    dmg: [12, 17, 25, 29, 39],
    rng: [122, 127, 132, 139, 139],
    rate: [1.7, 1.6, 1.5, 1.4, 1.4],
    area: [30, 32, 34, 38, 38],
    zap: [4, 5, 6, 12, 7], // największy zapas
    rob: [1, 1, 1, 2, 1], // ile lampionów zapala naraz
    ogp: [4, 7, 9, 12, 31],
    ogs: [2, 2, 2, 2, 4],
    lv4: "zapala po dwa lampiony i trzyma ich w zapasie 12",
    lv4b: "wybuch mocno i długo podpala całą grupę",
    way: ["Wielki zapas", "Ogniste lampiony"],
    wayI: ["×2", "🔥"],
  },
  jaj: {
    n: "Smocze jajo",
    d: "Grzeje wszystkie stwory tuż obok. Każdy stwór pokonany na mapie ogrzewa najbliższe jajo, a ciepłe jajo wypuszcza smoczka: leci drogą od bazy do portalu i podpala wszystko po kolei.",
    lvMax: 4,
    cost: 85,
    up: [
      [60, 0],
      [105, 0],
      [160, TD_MASTER_EN],
    ],
    dmg: [2, 4, 6, 9, 9],
    rng: [84, 88, 92, 98, 98],
    rate: [0.5, 0.5, 0.5, 0.5, 0.5],
    cie: [18, 17, 16, 15, 15], // po ilu pokonanych stworach wykluwa się smoczek
    smd: [8, 12, 18, 27, 50], // obrażenia smoczka
    smn: [1, 1, 1, 2, 1], // ile smoczków naraz
    ogp: [6, 9, 13, 17, 26],
    ogs: [2, 2, 2.5, 3, 4],
    lv4: "z jaja wylatują dwa smoczki",
    lv4b: "smok jest wielki, bije prawie dwa razy mocniej i pali dłużej",
    way: ["Bliźnięta", "Wielki smok"],
    wayI: ["×2", "🐉"],
  },
});
Object.assign(TD_MOCE, {
  soc: {
    2: ["top", 1, "Topienie pancerza", "W pełni rozgrzany promień omija pancerz"],
    3: ["szl", 2, "Szlif", "Na bossach promień rozgrzewa się dwa razy szybciej"],
    5: mocZnak(0.15, "Olśnienie"),
    6: mocLam(),
    7: mocObie(),
  },
  lam: {
    2: ["pel", 0.5, "Pełny blask", "Lampiony wypuszczone z pełnego zapasu biją o 50% mocniej"],
    3: ["swi", [3, 0.35], "Świetliki", "Z wybuchu wylatują 3 świetliki i ranią stwory trochę dalej za 35% obrażeń"],
    5: mocWyb("Fajerwerk"),
    6: mocLam(),
    7: mocObie(),
  },
  jaj: {
    2: ["gni", 0.33, "Ciepłe gniazdo", "Po wykluciu smoczka jajo zachowuje jedną trzecią ciepła"],
    3: mocChl(0.85, "Duszny żar"),
    5: mocDob(),
    6: mocLam(),
    7: mocObie(),
  },
});
const TD_OGN = ["pie", "soc", "lam", "jaj"]; // wieże ognia
const LAM_SP = 105, // szybkość lampionu
  LAM_S = 7, // po tylu s lampion bez celu gaśnie
  SMOK_SP = 250,
  SMOK_R = 30; // jak szeroko rani smoczek
let TD_SMOK_BIJE = 0; // stwory pokonane przez smoczka nie grzeją jaja

// Jak mocno rozgrzany jest promień: 0…1
const socCieplo = (w) => Math.min(1, (w.grzS || 0) / tdStat(w, "grz"));
const socMnoz = (w) => 1 + (tdStat(w, "naj") - 1) * socCieplo(w);
const jajCieplo = (w) => Math.min(1, (w.cie || 0) / tdStat(w, "cie"));
// Początek fali: zegar fali rusza od zera
function ognStart() {
  for (const w of TD.towers) if (w.k === "soc") ((w.cel = w.prom = null), (w.grzS = 0), (w.promT = -9));
}
// Strzał wieży ognia: inR(e) – czy stwór jest w zasięgu, (tx, ty) – środek zasięgu; zwraca true, gdy wieża zadziałała
const OGN_FIRE = {
  soc(w, inR, tx, ty) {
    const list = TD.enemies.filter(inR).sort((a, b) => b.hp - a.hp);
    if (!list.length) return false;
    const boss = list.find((e) => TD_EN[e.t].boss),
      now = TD.falT || 0;
    let e = w.cel;
    if (!e || !list.includes(e) || (boss && !TD_EN[e.t].boss)) {
      if (!tdStat(w, "pam")) w.grzS = 0;
      e = w.cel = boss || list[0];
    } else w.grzS = (w.grzS || 0) + Math.min(0.8, now - w.promT) * (TD_EN[e.t].boss ? tdMoc(w, "szl") || 1 : 1);
    w.promT = now;
    w.aim = Math.atan2(e.y - ty, e.x - tx);
    w.anim = 0.6;
    const pelny = socCieplo(w) >= 1,
      omija = pelny && !!tdMoc(w, "top"),
      d = tdStat(w, "dmg") * socMnoz(w);
    w.prom = [e, ...list.filter((o) => o !== e).slice(0, tdStat(w, "pry"))];
    w.prom.forEach((o, i) => {
      tdHit(o, d * (i ? tdStat(w, "prk") : 1), omija, true, w);
      if (pelny && !i) piePal(o, w, tdStat(w, "ogp"), pieCzas(w));
    });
    tdSfx("soc");
    return true;
  },
  lam(w, inR, tx, ty) {
    const max = tdStat(w, "zap"),
      list = TD.enemies.filter(inR).sort((a, b) => b.d - b.route.len - (a.d - a.route.len));
    w.zap = Math.min(max, w.zap || 0);
    if (!list.length && w.zap >= max) return false; // pełny zapas czeka na stwory
    w.zap = Math.min(max, w.zap + tdStat(w, "rob"));
    if (!list.length) return true;
    const pel = w.zap >= max ? 1 + (tdMoc(w, "pel") || 0) : 1,
      dmg = tdStat(w, "dmg") * pel;
    // po jednym na stwora, potem od nowa; najpierw te, które nie zginą od lampionów w locie
    list.sort((a, b) => ((a.pend || 0) >= a.hp) - ((b.pend || 0) >= b.hp));
    for (let i = 0; i < w.zap; i++) tdShot({ k: "lam", x: tx + 9 * tdTopK(), y: w.y - 26 * tdTopK(), tgt: list[i % list.length], src: w, sp: LAM_SP, dmg, wait: 0.13 * i, zyje: 0, ph: i * 1.7 });
    w.zap = 0;
    w.anim = 1;
    tdSfx("lam");
    return true;
  },
  jaj(w, inR) {
    const zywe = TD.enemies.filter((e) => e.hp > 0),
      list = zywe.filter(inR);
    // smoczek czeka, aż na drodze będzie po co lecieć
    if (jajCieplo(w) >= 1 && zywe.length && (zywe.length > 3 || !TD.queue.length || zywe.some((e) => TD_EN[e.t].boss))) jajWykluj(w, zywe);
    if (!list.length) return false;
    for (const e of list) tdHit(e, tdStat(w, "dmg"), true, true, w); // żar omija pancerz
    w.anim = Math.max(w.anim, 0.5);
    tdSfx("jaj");
    return true;
  },
};
// ---------- lampion w locie ----------
// Pociski z własnym lotem: rodzaj → funkcja (s, dt), zwraca true, gdy pocisk zniknął (woła tdUpdShots, 25); ban, bom – 24l, 24m
// Zwraca true, gdy lampion już zniknął
function lamLot(s, dt) {
  if ((s.wait -= dt) > 0) return false;
  if ((s.zyje += dt) > LAM_S) return true;
  if (s.tgt && s.tgt.hp <= 0) s.tgt = null;
  if (!s.tgt) {
    s.tgt = tdNear(s.x, s.y, 220).sort((a, b) => Math.hypot(a.x - s.x, a.y - s.y) - Math.hypot(b.x - s.x, b.y - s.y))[0] || null;
    if (!s.tgt) return false; // wisi w powietrzu i czeka
    s.tgt.pend = (s.tgt.pend || 0) + s.dmg;
  }
  const e = s.tgt,
    dx = e.x - s.x,
    dy = e.y - s.y,
    dist = Math.hypot(dx, dy) || 1;
  if (dist > 8) {
    s.x += (dx / dist) * Math.min(dist, s.sp * dt);
    s.y += (dy / dist) * Math.min(dist, s.sp * dt);
    return false;
  }
  e.pend = Math.max(0, (e.pend || 0) - s.dmg);
  const w = s.src,
    r = tdStat(w, "area"),
    traf = tdNear(e.x, e.y, r),
    x = e.x,
    y = e.y,
    sw = tdMoc(w, "swi");
  for (const o of traf) (tdHit(o, s.dmg, false, false, w), piePal(o, w, tdStat(w, "ogp"), pieCzas(w)));
  TD.rings.push({ k: "lamp", x, y, r, t: 0, max: 0.45 });
  if (sw)
    for (const o of tdNear(x, y, 95)
      .filter((q) => !traf.includes(q))
      .slice(0, sw[0])) {
      TD.rings.push({ k: "iskra", x, y: y - 6, x2: o.x, y2: o.y - 6, t: 0, max: 0.3 });
      tdWtor(o, s.dmg * sw[1], w);
    }
  tdSfx("lamb");
  return true;
}
const TD_LOT = { lam: lamLot };
// ---------- smoczek ----------
// Pokonany stwór ogrzewa najbliższe jajo
function jajGrzej(e) {
  if (TD_SMOK_BIJE) return;
  let b = null,
    bd = 1e9;
  for (const w of TD.towers) {
    if (w.k !== "jaj") continue;
    const d = Math.hypot(w.x - e.x, w.y - e.y);
    if (d < bd) ((bd = d), (b = w));
  }
  if (!b) return;
  if (jajCieplo(b) < 1) TD.rings.push({ k: "iskra", x: e.x, y: e.y - 6, x2: b.x, y2: b.y - 24, t: 0, max: 0.5 });
  b.cie = Math.min(tdStat(b, "cie"), (b.cie || 0) + 1);
}
function jajWykluj(w, zywe) {
  w.cie = Math.floor(tdStat(w, "cie") * (tdMoc(w, "gni") || 0));
  w.anim = 1;
  const naA = zywe.filter((e) => e.route === TD.routeA).length,
    R = TD.routeB ? (naA * 2 >= zywe.length ? [TD.routeA, TD.routeB] : [TD.routeB, TD.routeA]) : [TD.routeA, TD.routeA];
  const wielki = w.lv === 4 || w.rk === 3;
  for (let i = 0; i < tdStat(w, "smn"); i++)
    (TD.smoki = TD.smoki || []).push({ w, route: R[i % 2], d: R[i % 2].len, wait: TD.routeB ? 0.3 * i : 0.9 * i, big: wielki, x: w.x, y: w.y, dir: 1, byly: new Set() });
  tdFx(w.x, w.y - 24, "#FF9DBE", 12);
  tdSfx("smok");
}
function smokTick(dt) {
  if (!TD.smoki || !TD.smoki.length) return;
  for (const s of TD.smoki) {
    if ((s.wait -= dt) > 0) continue;
    s.d -= SMOK_SP * dt;
    const p = { t: "lat", route: s.route, d: Math.max(0, s.d), seg: 0 };
    tdPosAt(p);
    if (Math.abs(p.x - s.x) > 0.3) s.dir = Math.sign(p.x - s.x);
    s.x = p.x;
    s.y = p.y;
    TD_SMOK_BIJE++;
    for (const e of tdNear(s.x, s.y, SMOK_R * (s.big ? 1.35 : 1))) {
      if (s.byly.has(e)) continue;
      s.byly.add(e);
      tdWtor(e, tdStat(s.w, "smd"), s.w);
      piePal(e, s.w, tdStat(s.w, "ogp"), pieCzas(s.w));
      tdFx(e.x, e.y, "#FF9A4D", 5);
    }
    TD_SMOK_BIJE--;
  }
  TD.smoki = TD.smoki.filter((s) => s.d > 0);
}
// ---------- opisy ----------
// Zdanie z liczbami (tdTowerStats, 27)
const OGN_TXT = {
  soc: (v) =>
    `Obrażenia ${v("dmg")} co ${tdNum(v("rate"))} s, po ${tdNum(v("grz"))} s świecenia w tego samego stwora ${tdNum(v("naj"))} razy więcej i ogień ${v("ogp")} na sekundę` +
    ` · ${v("pry")} boczne promienie za ${tdPct(v("prk"))} obrażeń` +
    ` · zasięg ${v("rng")}`,
  lam: (v) =>
    `Lampion co ${tdNum(v("rate"))} s${v("rob") > 1 ? " (po dwa)" : ""}, zapas do ${v("zap")} · wybuch ${v("dmg")} obrażeń w kręgu ${v("area")} i ogień ${v("ogp")} na sekundę przez ${tdNum(v("ogs"))} s · zasięg ${v("rng")}`,
  jaj: (v) =>
    `Grzeje wszystkich w zasięgu ${v("rng")}: ${v("dmg")} co ${tdNum(v("rate"))} s, omija pancerz · co ${v("cie")} pokonanych stworów ${v("smn") > 1 ? "dwa smoczki" : "smoczek"}: ${v("smd")} obrażeń i ogień ${v("ogp")} na sekundę przez ${tdNum(v("ogs"))} s`,
};
