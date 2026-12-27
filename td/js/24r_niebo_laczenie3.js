// 24r_niebo_laczenie3.js — Little Bean Defense: połączenia nowych wież lodu, powietrza i gromu (zgoda użytkowniczki 25.12.2026): dane, moce i działanie. Zasady łączenia – 24e.
//   law Śnieżna lawina = lód + Podmuch, zim Zimowa altana = lód + Altana (lód: Śnieżna kula, Lodziarnia, Bałwanek),
//   bal Gwiezdny balon = powietrze + Kryształowa, krz Grająca karuzela = powietrze + Altana (powietrze: Sterowiec, Dzwonki, Kogucik),
//   plz Kula plazmowa = grom + Kryształowa, ltw Burzowy latawiec = grom + Podmuch (grom: Magnes, Słoik, Cewki).
// zim i krz przyspieszają wieże obok (tdAuras, 25b, przez tdHaste) i lekko ranią cały krąg: bez własnych ciosów były słabsze niż dwie wieże przed połączeniem; pole sama – nie dodają się do innej altany przy „Razem raźniej”.
// Woła: tdSkyFire (24c) – OGN_FIRE, tdSim (25) – laczTick, tdMocPo (24g) – zimTraf. Rysunki: 28zh.
const LAC_LOD = ["kul", "gal", "blw"],
  LAC_POW = ["ste", "dzw", "kog"],
  LAC_GRO = ["mag", "slo", "cew"];
for (const [l, k, m] of [
  [LAC_LOD, "pod", "law"],
  [LAC_LOD, "alt", "zim"],
  [LAC_POW, "kry", "bal"],
  [LAC_POW, "alt", "krz"],
  [LAC_GRO, "kry", "plz"],
  [LAC_GRO, "pod", "ltw"],
])
  for (const q of l) TD_MIX[[q, k].sort().join("+")] = m;
Object.assign(TD_TOWERS, {
  law: {
    n: "Śnieżna lawina",
    d: "Spycha na drogę wielką śnieżkę. Śnieżka toczy się naprzeciw stworom, rani każdego po kolei, a po każdym trafionym rośnie i uderza mocniej.",
    s: "Śnieżka toczy się drogą naprzeciw stworom i rośnie po każdym trafionym.",
    up: [
      [90, 0],
      [145, 0],
      [225, TD_MASTER_EN],
    ],
    dmg: [24, 36, 52, 74],
    rng: [116, 122, 128, 138],
    rate: [4.2, 4, 3.8, 3.5],
    toc: [170, 185, 200, 250], // jak daleko się toczy
    ros: [0.12, 0.13, 0.14, 0.18],
    lv4: "śnieżka toczy się dalej i szybciej rośnie",
  },
  zim: {
    n: "Zimowa altana",
    d: "Wieże w zasięgu strzelają szybciej, a ich pociski oszraniają: trafienie boli bardziej, a stwór idzie potem wolniej. Sama lekko mrozi wszystkich w kręgu.",
    s: "Wieże obok strzelają szybciej, a ich oszronione trafienia bolą bardziej i spowalniają. Lekko rani cały krąg.",
    sama: 1,
    up: [
      [90, 0],
      [145, 0],
      [225, TD_MASTER_EN],
    ],
    dmg: [7, 11, 15, 21],
    rng: [160, 168, 176, 190],
    rate: [2.6, 2.5, 2.4, 2.2],
    haste: [0.15, 0.17, 0.2, 0.23],
    amp: [0.05, 0.06, 0.08, 0.1],
    slow: [0.82, 0.79, 0.76, 0.68],
    lv4: "dużo mocniejszy szron i większy krąg",
  },
  bal: {
    n: "Gwiezdny balon",
    d: "Leci za najsilniejszym stworem po całej mapie i strzela w niego kryształem. Bossów rani o 40% mocniej.",
    s: "Leci za najsilniejszym stworem po całej mapie i strzela kryształem. Bossów rani o 40% mocniej.",
    up: [
      [95, 0],
      [150, 0],
      [235, TD_MASTER_EN],
    ],
    dmg: [34, 51, 73, 104],
    rng: Array(4).fill(TD_ALL),
    rate: [1.1, 1, 0.95, 0.9],
    pierce: [0, 0, 0, 1],
    lv4: "kryształ przebija pancerz",
  },
  krz: {
    n: "Grająca karuzela",
    d: "Wieże w zasięgu strzelają szybciej. Im więcej stworów w jej kręgu, tym szybciej się kręci i tym bardziej przyspiesza wieże. Jej muzyka lekko rani cały krąg.",
    s: "Wieże obok strzelają szybciej, tym bardziej, im większy tłum w kręgu. Muzyka lekko rani cały krąg.",
    sama: 1,
    up: [
      [95, 0],
      [150, 0],
      [235, TD_MASTER_EN],
    ],
    dmg: [5, 8, 11, 15],
    rng: [160, 168, 176, 188],
    rate: [1.6, 1.55, 1.5, 1.4],
    haste: [0.2, 0.22, 0.24, 0.27],
    tlk: [0.024, 0.025, 0.026, 0.03],
    lv4: "tłum rozpędza ją dużo mocniej",
  },
  plz: {
    n: "Kula plazmowa",
    d: "Łapie stwory na nitki prądu i nie puszcza, dopóki są w zasięgu. Im dłużej trzyma, tym mocniej rani. Prąd przechodzi przez pancerz.",
    s: "Trzyma kilka stworów na nitkach prądu. Im dłużej trzyma, tym mocniej rani, także przez pancerz.",
    up: [
      [95, 0],
      [150, 0],
      [235, TD_MASTER_EN],
    ],
    dmg: [5, 7, 10, 14],
    rng: [116, 122, 128, 138],
    rate: [0.5, 0.5, 0.5, 0.5],
    nit: [2, 3, 3, 4],
    wzm: [2.5, 2.5, 2.5, 3],
    wzt: [4, 4, 4, 3.5],
    pierce: [1, 1, 1, 1],
    lv4: "jedna nitka więcej, a prąd rośnie do trzech razy",
  },
  ltw: {
    n: "Burzowy latawiec",
    d: "Porywem wiatru ściąga stwory do tyłu, w jedną gromadę, i uderza w nią piorunem. Ciężkie ściąga o połowę słabiej, bossa tylko spowalnia.",
    s: "Ściąga stwory do tyłu w jedną gromadę i uderza w nią piorunem. Bossa tylko spowalnia.",
    up: [
      [95, 0],
      [150, 0],
      [235, TD_MASTER_EN],
    ],
    dmg: [28, 42, 61, 87],
    rng: [116, 122, 128, 138],
    rate: [3.5, 3.3, 3.1, 2.8],
    area: [50, 53, 56, 66],
    kb: [48, 54, 60, 74],
    heavy: [0.5, 0.5, 0.5, 0.5],
    hslow: [0.75, 0.7, 0.65, 0.6],
    lv4: "większa gromada, ściągana jeszcze dalej",
  },
});
Object.assign(TD_MOCE, {
  law: {
    2: mocChl(0.75, "Zimny śnieg"),
    3: ["zas", [1, 0.6], "Zaspa", "Na końcu drogi śnieżka rozpada się, rani wszystkich obok i zatrzymuje ich na 0,6 s"],
    5: mocDob(),
    6: mocLam(),
    7: mocWyb("Odpryski śniegu"),
  },
  zim: {
    2: ["osl", 0.5, "Zaspy wokół", "Grzmot i włóczka trzymają wieże w jej zasięgu o połowę krócej"],
    3: ["szk", 0.1, "Kruchy szron", "Oszroniony stwór dostaje o 10% więcej obrażeń od wszystkich wież"],
    5: ["mrz", [12, 0.6], "Mroźny dotyk", "Co 12. trafienie wież w jej zasięgu zatrzymuje stwora na 0,6 s"],
    6: ["osl", 1, "Pełna osłona", "Grzmot i włóczka nie działają na wieże w jej zasięgu"],
    7: ["mrz", [6, 0.8], "Wielki mróz", "Co 6. trafienie wież w jej zasięgu zatrzymuje stwora na 0,8 s"],
  },
  bal: {
    2: mocKryt(4, 2),
    3: mocZnak(0.12, "Gwiezdny pył"),
    5: ["bos", 1.35, "Pogromca bossów", "Bossowie dostają jeszcze o 35% więcej obrażeń"],
    6: mocLam(),
    7: mocKryt(3, 3),
  },
  krz: {
    2: ["mon", 12, "Bilety", "Po każdej fali przynosi 12 monet"],
    3: ["krw", 0.88, "Zawroty głowy", "Stwory w jej kręgu idą o 12% wolniej"],
    5: ["bis", 3, "Bis", "Gdy tłum odejdzie, karuzela kręci się z pełną siłą jeszcze 3 s"],
    6: ["mon", 45, "Złote bilety", "Po każdej fali przynosi 45 monet"],
    7: ["fin", 15, "Wielki finał", "Rozpędza ją tłum do 15 stworów, a nie do 10"],
  },
  plz: {
    2: mocZnak(0.1),
    3: mocChl(0.75, "Lepkie nitki"),
    5: mocWyb(),
    6: mocLam(),
    7: ["prz", 1, "Mocna nić", "Gdy stwór padnie, nitka przeskakuje na następnego i nie traci siły"],
  },
  ltw: { 2: mocZdz(), 3: mocZnak(0.12), 5: mocWyb(), 6: mocLam(), 7: mocKryt(3, 3) },
});
const TD_MIX3 = ["law", "zim", "bal", "krz", "plz", "ltw"];
TD_MIXORD.push(...TD_MIX3);
for (const k of TD_MIX3) Object.assign(TD_TOWERS[k], { mut: 1, lvMax: 4, cost: tdMixFrom(k).reduce((s, q) => s + TD_TOWERS[q].cost, 0) });
const LAW_SP = 80, // szybkość śnieżki
  LAW_R = 20, // jak szeroko trafia na początku…
  LAW_RN = 2, // …i o ile szerzej po każdym trafionym
  LAW_MAX = 8, // tyle trafień najwyżej ją powiększa
  LAW_ZAS = 48, // krąg „Zaspy”
  ZIM_S = 1.5, // tyle s trzyma szron
  BAL_SP = 105, // szybkość balonu
  BAL_ZAS = 85, // z jak bliska strzela
  KRZ_TL = 10, // tylu stworów najwyżej rozpędza karuzelę (boss liczy się za trzy)
  KRZ_MAX = 0.5, // najkrótsza przerwa wież: −50%
  PLZ_ZAS = 1.15; // nitka puszcza trochę dalej, niż łapie

// Przyspieszenie, które daje altana s (tdAuras, 25b); karuzela – z tłumem w.tl
const tdHaste = (s) => (s.k === "krz" ? Math.min(KRZ_MAX, tdStat(s, "haste") + (s.tl || 0) * tdStat(s, "tlk")) : tdStat(s, "haste"));
// Krąg altany rani wszystkich naraz
function lacKrag(w, inR, k) {
  const list = TD.enemies.filter(inR);
  if (!list.length) return false;
  for (const e of list) (k === "dzwk" && zyWiatr(e), tdHit(e, tdStat(w, "dmg"), false, true, w));
  TD.rings.push({ k, x: w.x, y: w.y - 12, r: tdStat(w, "rng") * (w.bR || 1), t: 0, max: 0.8 });
  w.anim = 1;
  return true;
}
Object.assign(OGN_FIRE, {
  zim: (w, inR) => lacKrag(w, inR, "mrozk") && (tdSfx("zim"), true),
  krz: (w, inR) => lacKrag(w, inR, "dzwk") && (tdSfx("krz"), true),
  law(w, inR, tx, ty) {
    const e = wodKolej(TD.enemies.filter(inR))[0];
    if (!e) return false;
    const d = Math.min(e.route.len, e.d + 30);
    (TD.lawy = TD.lawy || []).push({ w, route: e.route, d, kon: Math.max(0, d - tdStat(w, "toc")), x: e.x, y: e.y, a: 0, n: 0, byly: new Set() });
    w.aim = Math.atan2(e.y - ty, e.x - tx);
    TD.lawy[TD.lawy.length - 1].wyl = lawWylot(w, w.aim); // skąd wylatuje (rysunek)
    w.anim = 1;
    tdSfx("law");
    return true;
  },
  bal(w) {
    const s = w.bln,
      e = s && s.cel;
    if (!e || e.hp <= 0 || Math.hypot(e.x - s.x, e.y - s.y) > BAL_ZAS) return false;
    const boss = TD_EN[e.t].boss ? TD_KRY_BOSS * (tdMoc(w, "bos") || 1) : 1;
    tdShot({ k: "kr", big: 1, x: s.x, y: s.y - 30, tgt: e, src: w, sp: 360, dmg: tdStat(w, "dmg") * boss, pc: !!tdStat(w, "pierce") });
    s.bly = 0.3;
    w.anim = 1;
    tdSfx("bal");
    return true;
  },
  plz(w, inR, tx) {
    const t = TD.falT,
      r = tdStat(w, "rng") * (w.bR || 1) * PLZ_ZAS,
      stare = w.nici || [],
      N = stare.filter((q) => q.e.hp > 0 && q.od <= t && Math.hypot(q.e.x - w.x, q.e.y - w.y + 12) <= r),
      sily = tdMoc(w, "prz") ? stare.filter((q) => q.e.hp <= 0 && q.od <= t).map((q) => q.od) : []; // siła nitek po pokonanych
    if (N.length < tdStat(w, "nit"))
      for (const e of TD.enemies.filter((o) => inR(o) && !N.some((q) => q.e === o)).sort((a, b) => b.hp - a.hp)) {
        N.push({ e, od: sily.length ? sily.shift() : t });
        if (N.length >= tdStat(w, "nit")) break;
      }
    w.nici = N;
    if (!N.length) return false;
    for (const q of N) tdHit(q.e, tdStat(w, "dmg") * plzSila(w, q), !!tdStat(w, "pierce"), true, w);
    w.anim = Math.max(w.anim, 0.5);
    tdSfx("plz");
    return true;
  },
  ltw(w, inR, tx, ty) {
    const list = TD.enemies.filter(inR),
      r = tdStat(w, "area"),
      c = list.length && zieGrupa(list, r);
    if (!c) return false;
    const gr = tdNear(c.x, c.y, r),
      { x, y } = c;
    for (const e of gr) {
      const tyl = Math.min(...gr.filter((o) => o.route === e.route).map((o) => o.d));
      zyWiatr(e);
      tdHit(e, tdStat(w, "dmg"), false, false, w);
      if (e.hp <= 0) continue;
      if (TD_EN[e.t].boss) tdSlow(e, tdStat(w, "hslow"), 1.5);
      // ostatni w gromadzie też cofa się o połowę, żeby samotny stwór coś poczuł
      else tdKnock(e, Math.max(0.5 * tdStat(w, "kb"), Math.min(e.d - tyl, tdStat(w, "kb"))) * (tdHeavy(e) ? tdStat(w, "heavy") : 1), w);
    }
    TD.rings.push(
      { k: "poryw", x, y, r, t: 0, max: 0.6 },
      { k: "beam", x: tx - 14 * tdTopK(), y: w.y - 30 * tdTopK(), x2: x, y2: y, t: 0, max: 0.4, c: "grom" },
      { k: "slam", x, y, r: 0.7 * r, t: 0, max: 0.5 },
    );
    w.aim = Math.atan2(y - ty, x - tx);
    w.anim = 1;
    tdSfx("ltw");
    return true;
  },
});
// Ile razy mocniej rani nitka q (rośnie z czasem trzymania)
const plzSila = (w, q) => 1 + (tdStat(w, "wzm") - 1) * Math.min(1, Math.max(0, TD.falT - q.od) / tdStat(w, "wzt"));
// Trafienie wieży, której pomaga Zimowa altana (src.zim z tdAuras)
function zimTraf(e, z) {
  tdSlow(e, tdStat(z, "slow"), ZIM_S);
  e.szr = 0.6; // płatek nad stworem (28zh)
  const k = tdMoc(z, "szk"),
    m = tdMoc(z, "mrz");
  if (k) tdZnak(e, k, ZIM_S);
  if (!m || !((z.mrN = (z.mrN || 0) + 1) >= m[0]) || e.stopIm > 0) return;
  z.mrN = 0;
  tdStop(e, m[1]);
  tdSfx("ice");
}
// Najsilniejszy stwór dla balonu; trzyma cel, dopóki inny nie jest wyraźnie silniejszy
function balCel(s) {
  let b = s.cel && s.cel.hp > 0 ? s.cel : null;
  for (const e of TD.enemies) if (e.hp > 0 && e.d > 30 && (!b || e.hp > (b === s.cel ? 1.5 : 1) * b.hp)) b = e;
  return b;
}
// co krok gry: śnieżki na drodze, lot balonów, tłum przy karuzelach
function laczTick(dt) {
  for (const w of TD.towers) {
    const stoi = w.stun > 0 || w.wel > 0;
    if (w.k === "bal") balLot(w, dt, stoi);
    else if (w.k === "krz") {
      const l = TD.mode === "wave" && !stoi ? TD.enemies.filter((e) => e.hp > 0 && tdAuraIn(w.k, w.x, w.y, tdStat(w, "rng"), e)) : [],
        n = Math.min(
          tdMoc(w, "fin") || KRZ_TL,
          l.reduce((s, e) => s + (TD_EN[e.t].boss ? 3 : 1), 0),
        ),
        kr = tdMoc(w, "krw");
      if (n >= (w.tl || 0)) ((w.tl = n), (w.tlT = tdMoc(w, "bis") || 0));
      else if ((w.tlT = (w.tlT || 0) - dt) <= 0) w.tl = n;
      if (kr) for (const e of l) tdSlow(e, 1 - (1 - kr) * zyWiatrQ(w, e), 0.3);
    }
  }
  for (const e of TD.enemies) if (e.szr > 0) e.szr -= dt;
  if (!TD.lawy || !TD.lawy.length) return;
  for (const f of TD.lawy) {
    f.d -= LAW_SP * dt;
    const p = { t: "lat", route: f.route, d: Math.max(0, f.d), seg: 0 };
    tdPosAt(p);
    f.a -= (LAW_SP * dt) / 12;
    ((f.x = p.x), (f.y = p.y));
    for (const e of tdNear(f.x, f.y, LAW_R + LAW_RN * Math.min(LAW_MAX, f.n))) {
      if (f.byly.has(e)) continue;
      f.byly.add(e);
      zyWiatr(e);
      tdHit(e, tdStat(f.w, "dmg") * lawSila(f), false, false, f.w);
      f.n++;
      tdFx(e.x, e.y, "#FFFFFF", 5);
      tdSfx("lawt");
    }
    if (f.d <= f.kon) lawKoniec(f);
  }
  TD.lawy = TD.lawy.filter((f) => f.d > f.kon && TD.towers.includes(f.w));
}
const lawSila = (f) => 1 + tdStat(f.w, "ros") * Math.min(LAW_MAX, f.n);
function lawKoniec(f) {
  const z = tdMoc(f.w, "zas");
  TD.rings.push({ k: "bryl", x: f.x, y: f.y - 4, r: z ? LAW_ZAS : 24, t: 0, max: 0.55 });
  if (!z) return;
  for (const e of tdNear(f.x, f.y, LAW_ZAS)) {
    tdWtor(e, z[0] * tdStat(f.w, "dmg"), f.w);
    if (e.hp > 0) tdStop(e, z[1]);
  }
  tdSfx("bryl");
}
function balLot(w, dt, stoi) {
  const s = (w.bln = w.bln || { x: w.x, y: w.y, cel: null }),
    walka = TD.mode === "wave";
  if (s.bly > 0) s.bly -= dt;
  if (stoi) return;
  if (!walka) s.cel = null;
  else if ((s.szu = (s.szu || 0) - dt) <= 0 || !s.cel || s.cel.hp <= 0) ((s.szu = 0.4), (s.cel = balCel(s)));
  const c = s.cel || (walka ? s : w),
    dx = c.x - s.x,
    dy = c.y - s.y,
    q = Math.hypot(dx, dy);
  if (q < (s.cel ? 30 : 1)) return; // wisi tuż obok celu
  const k = Math.min(q, BAL_SP * dt) / q;
  ((s.x += dx * k), (s.y += dy * k));
}
// ---------- opisy ----------
Object.assign(OGN_TXT, {
  law: (v) =>
    `Śnieżka co ${tdNum(v("rate"))} s toczy się ${v("toc")} drogi naprzeciw stworom: ${v("dmg")} obrażeń, po każdym trafionym o ${tdPct(v("ros"))} więcej (najwyżej ${LAW_MAX} razy) · zasięg ${v("rng")}`,
  zim: (v) =>
    `Wieże w zasięgu ${v("rng")} mają o ${tdPct(v("haste"))} krótszą przerwę między strzałami, a ich trafienia bolą o ${tdPct(v("amp"))} bardziej i spowalniają o ${Math.round(100 - 100 * v("slow"))}% na ${tdNum(ZIM_S)} s · sama rani wszystkich w kręgu: ${v("dmg")} co ${tdNum(v("rate"))} s · nie sumuje się z inną altaną`,
  bal: (v) =>
    `Lata nad całą mapą za najsilniejszym stworem · kryształ co ${tdNum(v("rate"))} s: ${v("dmg")} obrażeń, w bossa ${Math.round(v("dmg") * TD_KRY_BOSS)}` + (v("pierce") ? " · przebija pancerz" : ""),
  krz: (v) =>
    `Wieże w zasięgu ${v("rng")} mają o ${tdPct(v("haste"))} krótszą przerwę między strzałami i jeszcze o ${tdNum(100 * v("tlk"))}% za każdego stwora w kręgu (najwyżej ${KRZ_TL}, boss liczy się za trzy, razem do ${tdPct(KRZ_MAX)}) · muzyka rani wszystkich w kręgu: ${v("dmg")} co ${tdNum(v("rate"))} s · nie sumuje się z inną altaną`,
  plz: (v) => `${v("nit")} nitki prądu: ${v("dmg")} obrażeń co ${tdNum(v("rate"))} s, a po ${tdNum(v("wzt"))} s trzymania ${tdNum(v("wzm"))} razy więcej · przebija pancerz · zasięg ${v("rng")}`,
  ltw: (v) =>
    `Co ${tdNum(v("rate"))} s ściąga stwory z kręgu ${v("area")} w jedną gromadę (najwyżej o ${v("kb")}, ciężkie o połowę mniej) i uderza piorunem: ${v("dmg")} obrażeń każdemu · zasięg ${v("rng")}`,
});
TD_STATY.push(
  { k: "toc", i: "❄", f: String, n: "Toczy się", l: "drogi toczenia", c: "#DCEBFB" },
  { k: "ros", i: "⛄", f: zwP, n: "Rośnie po trafieniu", l: "po każdym trafieniu", c: "#D9F4FD" },
  { k: "tlk", i: "♫", f: (x) => "+" + tdNum(100 * x) + "%", n: "Za stwora w kręgu", l: "za stwora w kręgu", c: "#FFF1C2" },
  { k: "nit", i: "✚", f: String, n: "Nitek prądu", l: "nitek prądu", c: "#E4E6FA" },
  { k: "wzm", i: "⚡", f: (x) => "×" + tdNum(x), n: "Po rozpędzeniu prądu", l: "prąd rośnie do", c: "#FFF1C2" },
  { k: "wzt", i: "⌛", f: zwS, n: "Prąd rośnie przez", l: "prąd rośnie przez", c: "#E4E6FA" },
);
