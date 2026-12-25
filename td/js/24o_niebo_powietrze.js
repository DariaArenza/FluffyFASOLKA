// 24o_niebo_powietrze.js — Little Bean Defense: dwie nowe wieże powietrza (ste Sterowiec, dzw Dzwonki): dane, moce i działanie. Wiatraczek i Podmuch – 24c.
// Role zaakceptowane 25.12.2026 (docs/td/wieze.md):
//   ste – sterowiec (w.lot – tablica statków, nie zapisuje się w grze) lata nad całą mapą i zrzuca woreczki na największą grupę,
//   dzw – dźwięk rani wszystkich w kręgu, a im większy tłum, tym mocniej.
// Woła: tdSkyFire (24c) – OGN_FIRE, tdUpdShots (25) – TD_LOT, tdSim (25) – powTick. Rysunki: 28zf.
Object.assign(TD_TOWERS, {
  ste: {
    n: "Sterowiec",
    d: "Lata nad całą mapą i zrzuca woreczki z piaskiem tam, gdzie jest najwięcej stworów. Nie ma zasięgu, więc postaw maszt na najgorszym kręgu.",
    lvMax: 4,
    cost: 110,
    up: [
      [75, 0],
      [125, 0],
      [180, TD_MASTER_EN],
    ],
    dmg: [15, 22, 32, 50, 31],
    rng: Array(5).fill(TD_ALL),
    rate: [1.7, 1.6, 1.5, 1.5, 1.5],
    area: [34, 36, 38, 50, 38],
    stt: [1, 1, 1, 1, 2], // ile sterowców
    lv4: "ciężkie worki biją mocniej i w większym kręgu",
    lv4b: "nad mapą latają dwa sterowce",
    way: ["Wielki ładunek", "Dwa sterowce"],
    wayI: ["💰", "×2"],
  },
  dzw: {
    n: "Dzwonki",
    d: "Dźwięk rani wszystkie stwory w zasięgu naraz. Im większy tłum, tym mocniej: każdy kolejny stwór dodaje obrażeń. Słabe na pojedyncze stwory.",
    lvMax: 4,
    cost: 80,
    up: [
      [60, 0],
      [100, 0],
      [150, TD_MASTER_EN],
    ],
    dmg: [5, 7, 10, 14, 14],
    rng: [104, 109, 114, 121, 121],
    rate: [1.1, 1.05, 1, 0.95, 0.95],
    tlu: [0.08, 0.08, 0.08, 0.17, 0.08], // o tyle więcej za każdego następnego stwora
    usy: [0, 0, 0, 0, 0.3], // Kołysanka: o tyle wolniej idą
    lv4: "tłum wzmacnia dźwięk dwa razy bardziej",
    lv4b: "kołysanka: stwory w zasięgu idą o 30% wolniej",
    way: ["Wielki chór", "Kołysanka"],
    wayI: ["♫", "☾"],
  },
});
Object.assign(TD_MOCE, {
  ste: {
    2: mocChl(0.7, "Piasek w butach"),
    3: ["odl", 0.4, "Rozsypany piasek", "Pęknięty woreczek rani też stwory trochę dalej, za 40% obrażeń"],
    5: mocZnak(0.12, "Piasek w oczach"),
    6: mocLam(),
    7: mocObie(),
  },
  dzw: {
    2: ["kryt", [4, 2], "Gong", "Co 4. dźwięk zadaje 2 razy więcej obrażeń"],
    3: mocZnak(0.12, "Dzwoni w uszach"),
    5: mocDob(),
    6: mocLam(),
    7: mocObie(),
  },
});
Object.assign(TD_OBIE, { stt: 1, tlu: 1, usy: 1 });
const TD_POW = ["wia", "pod", "ste", "dzw"]; // wieże powietrza
const STE_SP = 125, // szybkość sterowca
  STE_DAL = 110, // tyle drogi waży tyle, co jeden stwór mniej w grupie
  STE_WYS = 52, // jak wysoko leci nad drogą (rysunek)
  WOR_LOT = 0.45, // ile s spada woreczek
  DZW_MAX = 10; // tylu stworów najwyżej wzmacnia dźwięk
// Statki wieży w (dobiera brakujące); i-ty wraca nad maszt
function steLot(w) {
  const n = tdStat(w, "stt");
  w.lot = w.lot || [];
  while (w.lot.length < n) w.lot.push({ x: w.x, y: w.y, dir: 1, cel: null });
  w.lot.length = n;
  return w.lot;
}
Object.assign(OGN_FIRE, {
  // zrzuca każdy statek, który doleciał nad swoją grupę
  ste(w) {
    let ok = false;
    for (const s of steLot(w)) {
      const e = s.cel;
      if (!e || e.hp <= 0) continue;
      const p = tdZa(e, WOR_LOT);
      if (Math.hypot(p.x - s.x, p.y - s.y) > 18) continue;
      TD.shots.push({ k: "wor", x: s.x, y: s.y, x1: s.x, y1: s.y, t: 0, src: w, dmg: tdStat(w, "dmg"), r: tdStat(w, "area") });
      s.cel = null;
      ok = true;
    }
    if (ok) ((w.anim = 1), tdSfx("ste"));
    return ok;
  },
  dzw(w, inR) {
    const list = TD.enemies.filter(inR);
    if (!list.length) return false;
    const d = tdStat(w, "dmg") * (1 + tdStat(w, "tlu") * (Math.min(DZW_MAX, list.length) - 1)),
      u = tdStat(w, "usy");
    for (const e of list) {
      tdHit(e, d, false, true, w);
      if (zyMoc(w.k, e.zy) > 0) zyWiatr(e);
      if (u && e.hp > 0) tdSlow(e, 1 - u * zyWiatrQ(w, e), 1.3);
    }
    TD.rings.push({ k: "dzwk", x: w.x, y: w.y - 20 * tdTopK(), r: tdStat(w, "rng") * (w.bR || 1), t: 0, max: 0.8, b: w.krM > 1 });
    w.anim = 1;
    tdSfx("dzw");
    return true;
  },
});
// Woreczek spada
TD_LOT.wor = (s, dt) => {
  if ((s.t += dt) < WOR_LOT) return false;
  const traf = tdNear(s.x1, s.y1, s.r),
    odl = tdMoc(s.src, "odl");
  for (const e of traf) tdHit(e, s.dmg, false, false, s.src);
  if (odl) for (const e of tdNear(s.x1, s.y1, s.r + 30)) if (!traf.includes(e)) tdWtor(e, odl * s.dmg, s.src);
  TD.rings.push({ k: "piach", x: s.x1, y: s.y1, r: s.r, t: 0, max: 0.5 });
  tdSfx("worb");
  return true;
};
// Najlepsza grupa dla statku s: dużo stworów (ciężkie podwójnie) i niedaleko; inne – cele drugiego sterowca, którego grupy nie bierze
function steCel(s, r, inne) {
  let b = null,
    bs = -1e9;
  for (const c of TD.enemies) {
    if (c.hp <= 0 || c.d < 30) continue;
    let q = -Math.hypot(c.x - s.x, c.y - s.y) / STE_DAL - (inne.some((o) => Math.hypot(c.x - o.x, c.y - o.y) < 60) ? 5 : 0);
    for (const o of TD.enemies) if (o.hp > 0 && Math.hypot(o.x - c.x, o.y - c.y) < r) q += tdHeavy(o) ? 2 : 1;
    if (q > bs) ((bs = q), (b = c));
  }
  return b;
}
// co krok gry: lot sterowców; w przerwie wracają nad maszt
function powTick(dt) {
  for (const w of TD.towers) {
    if (w.k !== "ste") continue;
    const L = steLot(w),
      stoi = w.stun > 0 || w.wel > 0;
    L.forEach((s, i) => {
      if (s.cel && s.cel.hp <= 0) s.cel = null;
      if (!s.cel && TD.mode === "wave" && !((s.szu = (s.szu || 0) - dt) > 0)) {
        s.szu = 0.3;
        s.cel = steCel(
          s,
          tdStat(w, "area"),
          L.filter((o) => o !== s && o.cel).map((o) => o.cel),
        );
      }
      const c = s.cel ? tdZa(s.cel, WOR_LOT) : TD.mode === "wave" ? s : { x: w.x + 14 * i, y: w.y },
        dx = c.x - s.x,
        dy = c.y - s.y,
        q = Math.hypot(dx, dy);
      if (q < 1 || stoi) return;
      const k = Math.min(q, STE_SP * dt) / q;
      s.x += dx * k;
      s.y += dy * k;
      if (Math.abs(dx) > 6) s.dir = Math.sign(dx);
    });
  }
}
// ---------- opisy ----------
Object.assign(OGN_TXT, {
  ste: (v) => `${v("stt") > 1 ? "Dwa sterowce latają" : "Lata"} nad całą mapą · woreczek co ${tdNum(v("rate"))} s: ${v("dmg")} obrażeń w kręgu ${v("area")}`,
  dzw: (v) =>
    `Rani wszystkich w zasięgu ${v("rng")}: ${v("dmg")} co ${tdNum(v("rate"))} s, o ${tdPct(v("tlu"))} więcej za każdego następnego stwora (najwyżej ${DZW_MAX})` +
    (v("usy") ? ` · stwory idą o ${tdPct(v("usy"))} wolniej` : ""),
});
TD_STATY.push(
  { k: "stt", i: "✈", f: String, n: "Sterowców", l: "sterowców", c: "#D8F5EC" },
  { k: "tlu", i: "♫", f: zwP, n: "Za każdego w tłumie", l: "za stwora w tłumie", c: "#FFF1C2" },
  { k: "usy", i: "☾", f: (x) => "−" + Math.round(100 * x) + "%", n: "Usypia: wolniej o", l: "idą wolniej", c: "#E4E6FA" },
);
