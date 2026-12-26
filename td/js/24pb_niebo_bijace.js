// 24pb_niebo_bijace.js — Little Bean Defense: trzy wieże tylko do bicia (wybór i zgoda użytkowniczki 26.12.2026): dane, moce i działanie.
//   stu Studnia (woda) – chlusta w stwora najbliżej bazy; co zostanie po pokonanym, leci na następnego,
//   kog Kogucik na dachu (powietrze) – strzała przez pancerz, pancernego rani podwójnie i w niego celuje najpierw,
//   olb Kamienny olbrzym (ziemia) – zrzuca głaz na najsilniejszego blisko wieży, stwory obok dostają połowę.
// Żadna nie spowalnia, nie zatrzymuje, nie cofa, nie moczy i nie pomaga innym. Łączenia pod obrażenia: 24s. Rysunki: 28zi.
// Pociski z własnym lotem (TD_LOT.cio): cios(w, k, e, czas, traf) – leci za stworem e, a traf(x, y, e) robi swoje, gdy doleci (e – null, gdy stwór już zniknął).
Object.assign(TD_TOWERS, {
  stu: {
    n: "Studnia",
    d: "Chlusta wiadrem wody w jednego stwora, najbliżej bazy. Gdy go pokona, reszta wody leci na następnego obok, i tak dalej. Dobra na tłum słabszych stworów.",
    lvMax: 4,
    cost: 90,
    up: [
      [65, 0],
      [110, 0],
      [160, TD_MASTER_EN],
    ],
    dmg: [28, 42, 60, 65, 98],
    rng: [118, 123, 128, 135, 135],
    rate: [1.2, 1.15, 1.1, 1.05, 1.05],
    cel: [1, 1, 1, 2, 1],
    lv4: "chlusta w dwa stwory naraz, a każda reszta leci dalej",
    lv4b: "jedno chluśnięcie, za to dużo mocniejsze",
    way: ["Dwa wiadra", "Wielkie wiadro"],
    wayI: ["dwa", "moc"],
  },
  kog: {
    n: "Kogucik na dachu",
    kr: "Kogucik",
    d: "Strzała wiatru przebija pancerz, a pancernego stwora rani dwa razy mocniej. Najpierw celuje w pancerne stwory, potem w te najbliżej bazy.",
    lvMax: 4,
    cost: 95,
    up: [
      [70, 0],
      [115, 0],
      [165, TD_MASTER_EN],
    ],
    dmg: [28, 40, 56, 55, 79],
    rng: [160, 167, 174, 184, 184],
    rate: [1.45, 1.4, 1.35, 1.3, 1.3],
    cel: [1, 1, 1, 2, 1],
    pan: [2, 2, 2, 2, 3],
    pierce: [1, 1, 1, 1, 1],
    lv4: "strzela w dwa stwory naraz",
    lv4b: "strzała jest mocniejsza, a pancernego rani trzy razy mocniej",
    way: ["Dwie strzały", "Diamentowy grot"],
    wayI: ["dwa", "moc"],
  },
  olb: {
    n: "Kamienny olbrzym",
    d: "Zrzuca wielki głaz na najsilniejszego stwora blisko wieży, a stwory tuż obok dostają połowę. Ma krótki zasięg, więc postaw go przy zakręcie.",
    lvMax: 4,
    cost: 100,
    up: [
      [70, 0],
      [120, 0],
      [170, TD_MASTER_EN],
    ],
    dmg: [42, 63, 91, 90, 136],
    rng: [95, 99, 103, 108, 108],
    rate: [2.8, 2.7, 2.6, 2.5, 2.5],
    area: [38, 40, 42, 44, 54],
    cel: [1, 1, 1, 2, 1],
    lv4: "rzuca w dwa stwory naraz",
    lv4b: "jeden ogromny głaz: mocniejszy i z większym kręgiem",
    way: ["Dwa głazy", "Głaz jak góra"],
    wayI: ["dwa", "moc"],
  },
});
Object.assign(TD_OBIE, { cel: 1, pan: 1 });
Object.assign(TD_MOCE, {
  stu: {
    2: ["rzl", 0.3, "Rozchlapanie", "Stwory tuż obok trafionego dostają 30% obrażeń"],
    3: ["dop", 0.5, "Do dna", "Na następnego stwora zostaje zawsze co najmniej połowa wody"],
    5: mocDob(),
    6: mocLam(),
    7: mocObie(),
  },
  kog: {
    2: mocZdz(),
    3: ["wyl", 0.6, "Na wylot", "Strzała leci dalej i rani drugiego stwora za 60% obrażeń"],
    5: mocDob(),
    6: ["pog", 1.35, "Pogromca bossów", "Bossowie dostają o 35% więcej obrażeń"],
    7: mocObie(),
  },
  olb: {
    2: mocKryt(4, 2),
    3: ["trz", 0.75, "Trzęsienie", "Stwory tuż obok dostają 75% obrażeń, a nie połowę"],
    5: mocWyb(),
    6: mocLam(),
    7: mocObie(),
  },
});
const STU_SKOK = 90, // jak daleko leci reszta wody
  STU_MAX = 8, // na ile stworów najwyżej starczy jedno wiadro
  STU_MIN = 0.08, // mniejsza reszta już nie leci
  STU_OBOK = 34, // „Rozchlapanie”
  KOG_ZA = 70, // „Na wylot”: jak daleko za trafionym
  OLB_OBOK = 0.5;
const bijSila = (l) => l.sort((a, b) => b.hp - a.hp); // od najsilniejszego
const bijPanc = (e) => TD_EN[e.t].armor || 0;
const bijBlisko = (x, y, r, pomin) =>
  tdNear(x, y, r)
    .filter((e) => !(pomin && pomin.has(e)))
    .sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0];
// ---------- pocisk z własnym lotem ----------
function cios(w, k, e, x0, y0, max, traf, o) {
  TD.shots.push({ k: "cio", r: k, src: w, x: x0, y: y0, x0, y0, x1: e.x, y1: e.y, e, t: 0, max, traf, dmg: 0, ...o });
}
TD_LOT.cio = (s, dt) => {
  if ((s.t += dt) < 0) return false;
  if (s.e && s.e.hp > 0) ((s.x1 = s.e.x), (s.y1 = s.e.y));
  else s.e = null;
  const p = Math.min(1, s.t / s.max);
  s.x = s.x0 + (s.x1 - s.x0) * p;
  s.y = s.y0 + (s.y1 - s.y0) * p;
  if (p < 1) return false;
  s.traf(s.x1, s.y1, s.e);
  return true;
};
// Uderzenie w kręgu: stwór pośrodku (albo najbliższy, gdy tamten zniknął) dostaje d, pozostali d × obok
function bijKrag(w, x, y, e, r, d, obok) {
  const l = tdNear(x, y, r),
    c = e || bijBlisko(x, y, r);
  if (c) tdHit(c, d, false, false, w);
  for (const o of l) if (o !== c) tdHit(o, d * obok, false, false, w);
}
// ---------- Studnia ----------
// Woda dolatuje do stwora e z siłą d; reszta (część, która nie była potrzebna, żeby go pokonać) leci na najbliższego jeszcze suchego
function stuTraf(w, e, d, d0, byly) {
  if (!e) return;
  byly.add(e);
  const { x, y } = e,
    pierwszy = byly.size === 1,
    zdr = e.hp + (e.kubS || 0),
    mno = zyMn(zyMocL(zyWM(w), e.zy || zyStwora(e.t))) * (w.bD || 1),
    cale = Math.max(0.01, d * mno - (tdMoc(w, "lam") ? 0 : bijPanc(e))), // ile zadałaby cała woda
    rzl = pierwszy && tdMoc(w, "rzl");
  tdHit(e, d, false, false, w);
  TD.rings.push({ k: "chlu", x, y: y - 4, r: pierwszy ? 26 : 17, t: 0, max: 0.45 });
  tdSfx(pierwszy ? "stub" : "stuk");
  if (rzl) for (const o of tdNear(x, y, STU_OBOK)) if (o !== e) tdWtor(o, rzl * d, w);
  if (e.hp > 0 || byly.size >= STU_MAX) return;
  const reszta = Math.max(d * (1 - zdr / cale), (tdMoc(w, "dop") || 0) * d),
    o = reszta >= STU_MIN * d0 && bijBlisko(x, y, STU_SKOK, byly);
  if (o) cios(w, "stu", o, x, y - 6, 0.13, (a, b, q) => stuTraf(w, q || bijBlisko(a, b, 40, byly), reszta, d0, byly), { m: Math.max(0.35, reszta / d0) });
}
Object.assign(OGN_FIRE, {
  stu(w, inR, tx) {
    const l = wodKolej(TD.enemies.filter(inR));
    if (!l.length) return false;
    const d = tdStat(w, "dmg"),
      byly = new Set();
    l.slice(0, tdStat(w, "cel")).forEach((e, i) =>
      cios(w, "stu", e, ...rchPkt(w, e.x < tx ? -13 : 13, -23), 0.24, (x, y, q) => stuTraf(w, q || bijBlisko(x, y, 40, byly), d, d, i ? new Set(byly) : byly), {
        t: -0.1 * i,
        m: w.lv === 4 ? 1.5 : 1,
      }),
    );
    w.anim = 1;
    tdSfx("stu");
    return true;
  },
  kog(w, inR, tx, ty) {
    const l = wodKolej(TD.enemies.filter(inR)).sort((a, b) => !!bijPanc(b) - !!bijPanc(a));
    if (!l.length) return false;
    const d = tdStat(w, "dmg"),
      pan = tdStat(w, "pan"),
      wyl = tdMoc(w, "wyl"),
      pog = tdMoc(w, "pog") || 1,
      ile = (e) => d * (bijPanc(e) ? pan : 1) * (TD_EN[e.t].boss ? pog : 1),
      y0 = w.y - 34 * tdTopK();
    l.slice(0, tdStat(w, "cel")).forEach((e, i) => {
      if (!i) w.aim = Math.atan2(e.y - ty, e.x - tx);
      cios(
        w,
        "kog",
        e,
        ...rchPkt(w, 0, -31.5),
        Math.max(0.08, Math.hypot(e.x - tx, e.y - y0) / 520),
        (x, y, q) => {
          const c = q || bijBlisko(x, y, 40);
          if (!c) return;
          tdHit(c, ile(c), true, false, w);
          TD.rings.push({ k: "groc", x: c.x, y: c.y - 6, m: bijPanc(c) ? 1.5 : 1, t: 0, max: 0.3 });
          tdSfx("kogt");
          const o = wyl && bijBlisko(x, y, KOG_ZA, new Set([c]));
          if (o) cios(w, "kog", o, x, y - 6, 0.1, (a, b, z) => z && tdHit(z, wyl * ile(z), true, false, w), { gr: w.lv === 4 });
        },
        { gr: w.lv === 4 }, // diamentowy grot
      );
    });
    w.anim = 1;
    tdSfx("kog");
    return true;
  },
  olb(w, inR) {
    const l = bijSila(TD.enemies.filter(inR));
    if (!l.length) return false;
    const d = tdStat(w, "dmg"),
      r = tdStat(w, "area"),
      ob = tdMoc(w, "trz") || OLB_OBOK;
    l.slice(0, tdStat(w, "cel")).forEach((e, i) =>
      cios(
        w,
        "olb",
        e,
        ...rchPkt(w, w.lv >= 3 && w.lv !== 4 ? (i ? 11 : -11) : 0, -47),
        0.22,
        (x, y, q) => {
          bijKrag(w, x, y, q, r, d, ob);
          TD.rings.push({ k: "lup", x, y, r, t: 0, max: 0.5 });
          tdSfx("olbt");
        },
        { t: -0.14 * i, m: w.lv === 4 ? 1.4 : 1 },
      ),
    );
    w.anim = 1;
    tdSfx("olb");
    return true;
  },
});
// ---------- opisy ----------
Object.assign(OGN_TXT, {
  stu: (v) => `${v("cel") > 1 ? "Dwa wiadra wody" : "Wiadro wody"} co ${tdNum(v("rate"))} s: ${v("dmg")} obrażeń, a reszta po pokonanym leci na następnego do ${STU_SKOK} dalej · zasięg ${v("rng")}`,
  kog: (v) => `${v("cel") > 1 ? "Dwie strzały" : "Strzała"} co ${tdNum(v("rate"))} s: ${v("dmg")} obrażeń, w pancernego ${Math.round(v("dmg") * v("pan"))} · przebija pancerz · zasięg ${v("rng")}`,
  olb: (v) => `${v("cel") > 1 ? "Dwa głazy" : "Głaz"} co ${tdNum(v("rate"))} s: ${v("dmg")} obrażeń najsilniejszemu, a w kręgu ${v("area")} połowa · zasięg ${v("rng")}`,
});
TD_STATY.push({ k: "pan", i: "🛡", f: (x) => "×" + tdNum(x), n: "Pancernego rani", l: "w pancernego", c: "#FFE9DC" });
