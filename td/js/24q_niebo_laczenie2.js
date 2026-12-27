// 24q_niebo_laczenie2.js — Little Bean Defense: połączenia wież wody i ziemi (zgoda użytkowniczki 25.12.2026): dane, moce i działanie. Zasady łączenia – 24e.
//   chb Burzowa chmura = woda + Wieża gromu, fon Lodowa fontanna = woda + Kryształowa,
//   pia Piaskowa burza = ziemia + Podmuch, ogr Zaczarowany ogród = ziemia + Altana.
// Każda wieża wody (i ziemi) łączy się tak samo jak pierwsza na liście (z niej tdMixFrom bierze składniki). Rysunki: 28zg.
for (const k of TD_WOD) ((TD_MIX[[k, "grom"].sort().join("+")] = "chb"), (TD_MIX[[k, "kry"].sort().join("+")] = "fon"));
for (const k of TD_ZIE) ((TD_MIX[[k, "pod"].sort().join("+")] = "pia"), (TD_MIX[[k, "alt"].sort().join("+")] = "ogr"));
Object.assign(TD_TOWERS, {
  chb: {
    n: "Burzowa chmura",
    d: "Ulewa z piorunami: deszcz moczy i lekko rani wszystkich w zasięgu, a pioruny biją w kilka mokrych stworów naraz.",
    s: "Deszcz moczy wszystkich w zasięgu, a pioruny biją w kilka mokrych stworów naraz.",
    up: [
      [95, 0],
      [155, 0],
      [240, TD_MASTER_EN],
    ],
    dmg: [19, 28, 41, 58],
    rng: [118, 124, 130, 140],
    rate: [1.5, 1.4, 1.3, 1.2],
    chain: [3, 3, 3, 4],
    mok: [0.2, 0.25, 0.3, 0.4],
    moks: [3, 3, 3, 4],
    lv4: "jeden piorun więcej, a stwory są bardziej mokre",
  },
  fon: {
    n: "Lodowa fontanna",
    d: "Tryska lodowatą wodą w największą grupę: rani ją i moczy. Stwór, który był już mokry, zamarza w miejscu. Bossa tylko spowalnia.",
    s: "Tryska w grupę i ją moczy. Kto był już mokry, zamarza w miejscu. Bossa tylko spowalnia.",
    up: [
      [90, 0],
      [145, 0],
      [225, TD_MASTER_EN],
    ],
    dmg: [23, 35, 50, 71],
    rng: [120, 126, 132, 142],
    rate: [1.7, 1.6, 1.5, 1.4],
    area: [36, 38, 41, 47],
    stop: [0.6, 0.7, 0.8, 1],
    mok: [0.2, 0.25, 0.3, 0.35],
    moks: [4, 4, 4, 4],
    lv4: "szerszy strumień, a mróz trzyma całą sekundę",
  },
  pia: {
    n: "Piaskowa burza",
    d: "Stawia na drodze wir piasku. Każdy, kto przez niego idzie, zwalnia i cały czas dostaje obrażenia.",
    s: "Stawia na drodze wir piasku, który spowalnia i cały czas rani.",
    up: [
      [90, 0],
      [145, 0],
      [225, TD_MASTER_EN],
    ],
    dmg: [9, 13, 19, 27],
    rng: [118, 124, 130, 140],
    rate: [3, 2.9, 2.8, 2.6],
    area: [38, 40, 42, 50],
    slow: [0.65, 0.62, 0.6, 0.55],
    trw: [3.5, 3.5, 3.5, 4], // ile s stoi wir
    lv4: "większy wir, który stoi dłużej",
  },
  ogr: {
    n: "Zaczarowany ogród",
    d: "Wieże w zasięgu strzelają szybciej, a z ziemi wyrastają pnącza, które łapią kilka stworów i je ranią. Bossa tylko spowalniają.",
    s: "Wieże obok strzelają szybciej, a pnącza łapią kilka stworów naraz.",
    up: [
      [95, 0],
      [150, 0],
      [235, TD_MASTER_EN],
    ],
    dmg: [16, 24, 35, 50],
    rng: [125, 132, 139, 150],
    rate: [2.2, 2.1, 2, 1.8],
    haste: [0.2, 0.23, 0.26, 0.3],
    stop: [0.6, 0.7, 0.8, 1],
    pna: [4, 4, 5, 6], // ile stworów łapie naraz
    lv4: "pnącza łapią sześć stworów i trzymają całą sekundę",
  },
});
Object.assign(TD_MOCE, {
  chb: { 2: mocZnak(0.1), 3: mocChl(0.75, "Zimna ulewa"), 5: mocWyb(), 6: mocLam(), 7: mocDob() },
  fon: { 2: mocZnak(0.12, "Kruchy lód"), 3: mocZdz(), 5: mocDob(), 6: mocLam(), 7: mocWyb("Odłamki lodu") },
  pia: { 2: mocZnak(0.1, "Piasek w oczach"), 3: mocZdz(), 5: mocDob(), 6: mocLam(), 7: mocWyb() },
  ogr: { 2: ["mon", 12, "Owoce", "Po każdej fali przynosi 12 monet"], 3: mocZnak(0.12, "Pyłek"), 5: mocDob(), 6: ["mon", 45, "Złote owoce", "Po każdej fali przynosi 45 monet"], 7: mocWyb() },
});
TD_MIXORD.push("chb", "fon", "pia", "ogr");
for (const k of ["chb", "fon", "pia", "ogr"]) Object.assign(TD_TOWERS[k], { mut: 1, lvMax: 4, cost: tdMixFrom(k).reduce((s, q) => s + TD_TOWERS[q].cost, 0) });
const CHB_DESZCZ = 0.25; // deszcz rani za tyle obrażeń pioruna
function mokDaj(e, w) {
  const m = tdStat(w, "mok");
  if (!(e.mok > 0) || m >= e.mokF) ((e.mokF = m), (e.mokW = w));
  e.mok = Math.max(e.mok || 0, tdStat(w, "moks"));
}
Object.assign(TD_MIX_FIRE, {
  chb(w, e, tx, ty, list) {
    const d = tdStat(w, "dmg"),
      n = tdStat(w, "chain");
    for (const o of list) mokDaj(o, w);
    TD.rings.push({ k: "desz", x: w.x, y: w.y - 12, r: tdStat(w, "rng") * (w.bR || 1), t: 0, max: 0.8 });
    list.forEach((o, i) => {
      if (i >= n) return void tdHit(o, CHB_DESZCZ * d, false, true, w);
      TD.rings.push({ k: "beam", x: tx, y: w.y - 46 * tdTopK(), x2: o.x, y2: o.y, t: 0, max: 0.3, c: "grom" });
      tdHit(o, d, false, false, w);
    });
    tdSfx("des");
    tdSfx("st");
  },
  fon(w, e, tx, ty, list) {
    const r = tdStat(w, "area"),
      c = zieGrupa(list, r) || e;
    const { x, y } = c;
    for (const o of tdNear(x, y, r)) {
      const byl = o.mok > 0;
      mokDaj(o, w);
      tdHit(o, tdStat(w, "dmg"), false, false, w);
      if (byl && o.hp > 0) tdStop(o, tdStat(w, "stop"));
    }
    TD.rings.push({ k: "tryk", x0: tx, y0: w.y - 40 * tdTopK(), x, y, r, t: 0, max: 0.6 });
    tdSfx("akw");
    tdSfx("ice");
  },
  pia(w, e, tx, ty, list) {
    const c = zieGrupa(list, tdStat(w, "area")) || e,
      p = tdZa(c, 0.6, 14);
    (TD.wiry = TD.wiry || []).push({ w, x: p.x, y: p.y, r: tdStat(w, "area"), t: 0, n: 0, max: tdStat(w, "trw") });
    tdSfx("pod");
  },
  ogr(w, e, tx, ty, list) {
    for (const o of list
      .filter((q) => !(q.stopIm > 0))
      .concat(list.filter((q) => q.stopIm > 0))
      .slice(0, tdStat(w, "pna"))) {
      TD.rings.push({ k: "pnac", x: o.x, y: o.y, t: 0, max: 0.4 + tdStat(w, "stop") });
      tdHit(o, tdStat(w, "dmg"), false, false, w);
      if (o.hp > 0) (tdStop(o, tdStat(w, "stop")), (o.ice = 0));
    }
    tdSfx("roz");
  },
});
// co krok gry: wiry piasku ranią co 0,5 s
function wiryTick(dt) {
  if (!TD.wiry || !TD.wiry.length) return;
  for (const q of TD.wiry) {
    q.t += dt;
    const l = tdNear(q.x, q.y, q.r);
    for (const e of l) tdSlow(e, tdStat(q.w, "slow"), 0.4);
    if (q.t < 0.5 * q.n) continue;
    q.n++;
    for (const e of l) {
      zyWiatr(e); // stwór ziemi się kruszy (24j)
      tdHit(e, tdStat(q.w, "dmg"), false, true, q.w);
    }
  }
  TD.wiry = TD.wiry.filter((q) => q.t < q.max && TD.towers.includes(q.w));
}
Object.assign(OGN_TXT, {
  chb: (v) =>
    `Co ${tdNum(v("rate"))} s ${v("chain")} pioruny po ${v("dmg")} obrażeń, a deszcz moczy i rani resztę za ${tdPct(CHB_DESZCZ)} · mokry stwór dostaje o ${tdPct(v("mok"))} więcej od gromu i lodu · zasięg ${v("rng")}`,
  fon: (v) => `Tryska co ${tdNum(v("rate"))} s: ${v("dmg")} obrażeń w kręgu ${v("area")} i moczy, a mokrych zatrzymuje na ${tdNum(v("stop"))} s · zasięg ${v("rng")}`,
  pia: (v) => `Wir co ${tdNum(v("rate"))} s, stoi ${tdNum(v("trw"))} s: ${v("dmg")} obrażeń co 0,5 s w kręgu ${v("area")} i o ${Math.round(100 - 100 * v("slow"))}% wolniej · zasięg ${v("rng")}`,
  ogr: (v) =>
    `Pnącza co ${tdNum(v("rate"))} s: łapią do ${v("pna")} stworów na ${tdNum(v("stop"))} s i zadają ${v("dmg")} obrażeń · przerwa między strzałami wież obok krótsza o ${tdPct(v("haste"))} · zasięg ${v("rng")}`,
});
TD_STATY.push({ k: "trw", i: "⌛", f: zwS, n: "Wir stoi", l: "wir stoi", c: "#F3E2CF" }, { k: "pna", i: "✚", f: String, n: "Łapie stworów", l: "łapie stworów", c: "#E3F2CF" });
