// 24s_niebo_laczenie4.js — Little Bean Defense: cztery łączenia pod obrażenia (użytkowniczka, 26.12.2026: „Więcej można dodać łączenia wież typowo pod DMG”, zgoda tego samego dnia). Zasady łączenia – 24e.
//   wul Wulkan = ogień + ziemia, faj Fajerwerki = ogień + grom, arm Wodna armata = woda + powietrze, met Meteoryt = ziemia + grom: dowolna wieża żywiołu z dowolną drugiego.
// Tylko biją. Uderzenia lecą jako „cio” (24pb). Rysunki: 28zi.
const LAC_ZYW = { ogien: TD_OGN, woda: TD_WOD, ziemia: TD_ZIE, wiatr: [...LAC_POW, "wia", "pod"], grom: ["grom", ...LAC_GRO] };
const TD_MIX4 = { wul: ["ogien", "ziemia"], faj: ["ogien", "grom"], arm: ["woda", "wiatr"], met: ["ziemia", "grom"] };
const LAC_ZN = { ogien: "Wieża ognia", woda: "Wieża wody", ziemia: "Wieża ziemi", wiatr: "Wieża powietrza", grom: "Dowolna gromu" };
for (const m in TD_MIX4) for (const a of LAC_ZYW[TD_MIX4[m][0]]) for (const b of LAC_ZYW[TD_MIX4[m][1]]) TD_MIX[[a, b].sort().join("+")] = m;
Object.assign(TD_TOWERS, {
  wul: {
    n: "Wulkan",
    d: "Wyrzuca lawę tam, gdzie stworów jest najwięcej, i mocno rani wszystkich w kręgu.",
    s: "Lawa spada na największą grupę i mocno rani wszystkich w kręgu.",
    up: [
      [95, 0],
      [150, 0],
      [235, TD_MASTER_EN],
    ],
    dmg: [28, 42, 60, 85],
    rng: [125, 131, 137, 147],
    rate: [2.2, 2.1, 2, 1.8],
    area: [46, 49, 52, 60],
    lv4: "częstszy wybuch i większy krąg lawy",
  },
  faj: {
    n: "Fajerwerki",
    d: "Rakieta uderza w najsilniejszego stwora, a kolorowe iskry lecą z niej na stwory obok i zadają im 40% obrażeń.",
    s: "Rakieta uderza w najsilniejszego, a iskry w stwory obok.",
    up: [
      [95, 0],
      [150, 0],
      [235, TD_MASTER_EN],
    ],
    dmg: [53, 79, 113, 160],
    rng: [130, 136, 142, 152],
    rate: [2.2, 2.1, 2, 1.9],
    isk: [5, 5, 6, 8],
    lv4: "mocniejsza rakieta i iskry w osiem stworów",
  },
  arm: {
    n: "Wodna armata",
    d: "Jeden strzał leci w linii przez pół mapy, rani każdego po drodze i przebija pancerz. Postaw ją tam, gdzie droga biegnie prosto.",
    s: "Strzela w linii przez pół mapy i przebija pancerz.",
    up: [
      [95, 0],
      [150, 0],
      [235, TD_MASTER_EN],
    ],
    dmg: [32, 48, 69, 98],
    rng: [150, 156, 162, 172],
    rate: [2.2, 2.1, 2, 1.8],
    pierce: [1, 1, 1, 1],
    lv4: "strzela częściej i dużo mocniej",
  },
  met: {
    n: "Meteoryt",
    d: "Naładowany kamień spada z nieba na najsilniejszego stwora na całej mapie. Uderza rzadko, ale bardzo mocno, a stwory obok dostają połowę.",
    s: "Spada na najsilniejszego stwora na całej mapie. Rzadko, ale bardzo mocno.",
    up: [
      [95, 0],
      [150, 0],
      [235, TD_MASTER_EN],
    ],
    dmg: [106, 157, 225, 320],
    rng: [TD_ALL, TD_ALL, TD_ALL, TD_ALL],
    rate: [5, 4.8, 4.6, 4.2],
    area: [50, 53, 56, 64],
    lv4: "większy kamień spada częściej",
  },
});
Object.assign(TD_MOCE, {
  wul: { 2: mocKryt(4, 2), 3: mocWyb("Gorące odłamki"), 5: mocDob(), 6: mocLam(), 7: mocKryt(3, 3) },
  faj: { 2: mocKryt(4, 2), 3: mocWyb("Wielki finał"), 5: mocDob(), 6: mocLam(), 7: mocKryt(3, 3) },
  arm: { 2: mocZdz(), 3: mocKryt(4, 2), 5: mocDob(), 6: mocLam(), 7: mocWyb() },
  met: { 2: mocKryt(4, 2), 3: mocWyb("Odłamki meteorytu"), 5: mocDob(), 6: mocLam(), 7: mocKryt(3, 3) },
});
for (const k in TD_MIX4) {
  TD_MIXORD.push(k);
  Object.assign(TD_TOWERS[k], { mut: 1, lvMax: 4, cost: tdMixFrom(k).reduce((s, q) => s + TD_TOWERS[q].cost, 0) });
}
const FAJ_R = 80, // jak daleko lecą iskry
  FAJ_ISK = 0.4, // i ile zadają
  ARM_ZAS = 420, // jak daleko leci strzał armaty
  MET_OBOK = 0.5;
Object.assign(OGN_FIRE, {
  wul(w, inR, tx) {
    const l = TD.enemies.filter(inR),
      r = tdStat(w, "area"),
      c = l.length && zieGrupa(l, r);
    if (!c) return false;
    const d = tdStat(w, "dmg");
    cios(w, "wul", c, tx, w.y - 34 * tdTopK(), 0.38, (x, y, e) => {
      bijKrag(w, x, y, e, r, d, 1);
      TD.rings.push({ k: "lawa", x, y, r, t: 0, max: 0.6 });
      tdSfx("mozb");
    });
    w.anim = 1;
    tdSfx("wul");
    return true;
  },
  faj(w, inR, tx) {
    const c = bijSila(TD.enemies.filter(inR))[0];
    if (!c) return false;
    const d = tdStat(w, "dmg"),
      n = tdStat(w, "isk");
    cios(w, "faj", c, tx, w.y - 44 * tdTopK(), 0.32, (x, y, e) => {
      const g = e || bijBlisko(x, y, 40),
        l = tdNear(x, y, FAJ_R)
          .filter((o) => o !== g)
          .slice(0, n);
      if (g) tdHit(g, d, false, false, w);
      TD.rings.push({ k: "isky", x, y: y - 8, l: l.map((o) => [o.x, o.y - 6]), t: 0, max: 0.5 });
      for (const o of l) tdHit(o, FAJ_ISK * d, false, false, w);
      tdSfx("fajb");
    });
    w.anim = 1;
    tdSfx("faj");
    return true;
  },
  arm(w, inR, tx, ty) {
    const l = wodKolej(TD.enemies.filter(inR)),
      s = l.length && akwLinia(l, tx, ty, ARM_ZAS, new Set());
    if (!s) return false;
    const d = tdStat(w, "dmg");
    w.aim = s.a;
    for (const e of s.l) tdHit(e, d, true, false, w);
    TD.rings.push({ k: "strz", x: tx + 20 * tdTopK() * (Math.cos(s.a) < 0 ? -1 : 1), y: w.y - 32 * tdTopK(), x2: tx + ARM_ZAS * Math.cos(s.a), y2: ty + ARM_ZAS * Math.sin(s.a), t: 0, max: 0.45 });
    w.anim = 1;
    tdSfx("arm");
    return true;
  },
  met(w, inR) {
    const c = bijSila(TD.enemies.filter(inR))[0];
    if (!c) return false;
    const d = tdStat(w, "dmg"),
      r = tdStat(w, "area");
    cios(w, "met", c, c.x, c.y, 0.45, (x, y, e) => {
      bijKrag(w, x, y, e, r, d, MET_OBOK);
      TD.rings.push({ k: "lup", x, y, r, m: 1, t: 0, max: 0.6 });
      tdSfx("mett");
    });
    w.anim = 1.6;
    tdSfx("met");
    return true;
  },
});
Object.assign(OGN_TXT, {
  wul: (v) => `Lawa co ${tdNum(v("rate"))} s w największą grupę: ${v("dmg")} obrażeń każdemu w kręgu ${v("area")} · zasięg ${v("rng")}`,
  faj: (v) => `Rakieta co ${tdNum(v("rate"))} s: ${v("dmg")} obrażeń najsilniejszemu, a iskry po ${tdNum1(FAJ_ISK * v("dmg"))} w ${v("isk")} stworów obok · zasięg ${v("rng")}`,
  arm: (v) => `Strzał co ${tdNum(v("rate"))} s: ${v("dmg")} obrażeń każdemu w linii długiej na ${ARM_ZAS} · przebija pancerz · zasięg ${v("rng")}`,
  met: (v) => `Meteoryt co ${tdNum(v("rate"))} s w najsilniejszego na całej mapie: ${v("dmg")} obrażeń, a w kręgu ${v("area")} połowa`,
});
TD_STATY.push({ k: "isk", i: "✦", f: String, n: "Iskier w stwory obok", l: "iskier obok", c: "#FFF1C2" });
