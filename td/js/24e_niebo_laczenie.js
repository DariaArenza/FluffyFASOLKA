// 24e_niebo_laczenie.js — Little Bean Defense: łączenie wież (24.12.2026, pomysł z Podwodnej twierdzy w Fasolce).
// Dwie wieże blisko siebie (tdMergeBlisko) i na tym samym poziomie za TD_MERGE ◆ zamieniają się w jedną nową na tym poziomie, a drugi krąg się zwalnia.
// Dane nowych wież dopisują się do TD_TOWERS (pole mut), TD_MIX – co z czego powstaje, działanie – TD_MIX_FIRE (woła tdSkyFire w 24c).
// Rysunki – 28p. Wybór drugiej wieży: TD.merge, dotknięcie w tdTap (27), podświetlenie w tdDrawMerge (niżej).
const TD_MERGE = 4; // koszt w ◆
// Jak blisko muszą stać wieże (użytkowniczka, 26.12.2026): sąsiednie albo takie, które mają na linii między sobą jedno miejsce na wieżę.
// Sama odległość nie wystarcza: przy 350–420 łączyły się też przez pół mapy, gdzie między nimi nic nie było.
let TD_MERGE_D = 240, // tak blisko łączą się zawsze
  TD_MERGE_D1 = 300; // najdalej z jednym miejscem pomiędzy
const TD_MIX = { "grom+kry": "bur", "grom+wia": "tra", "kry+wia": "lod", "pod+wia": "cyk", "alt+kry": "swi", "grom+pod": "mlo", "pie+wia": "mie", "kry+pie": "gej" };
// Każda wieża ognia łączy się tak samo jak Piecyk (Piecyk musi być pierwszy, bo z niego tdMixFrom bierze składniki)
Object.assign(TD_MIX, { "soc+wia": "mie", "lam+wia": "mie", "jaj+wia": "mie", "kry+soc": "gej", "kry+lam": "gej", "jaj+kry": "gej" });
const TD_MIXORD = ["bur", "tra", "lod", "cyk", "swi", "mlo", "mie", "gej", "dal"];
// Wieże z „Dalekim wzrokiem”: zwykłe połączenie → wieża, która powstaje zamiast niego, gdy altana ma wykupiony „Daleki wzrok” (lv 4).
// Mają pole only4: istnieją tylko na 4. poziomie, bo łączą się wieże na tym samym poziomie.
const TD_FARMIX = { swi: "dal" };
const tdFar = (w) => w.k === "alt" && w.lv === 4;
// Co powstanie z wież a i b (null – nie pasują)
const tdMixRes = (a, b) => {
  const m = tdMixOf(a.k, b.k);
  return tdFar(a) || tdFar(b) ? TD_FARMIX[m] || null : m; // „Daleki wzrok” łączy się tylko z Kryształową
};
const tdMixOf = (a, b) => TD_MIX[[a, b].sort().join("+")] || null;
// Z czego jest wieża m: [klucz, klucz]
const tdMixFrom = (m) => (Object.keys(TD_MIX).find((q) => TD_MIX[q] === m || TD_FARMIX[TD_MIX[q]] === m) || "").split("+");
Object.assign(TD_TOWERS, {
  bur: {
    n: "Burzowy kryształ",
    d: "Mocny kryształowy strzał, z którego przy trafieniu wyskakuje piorun na stwory obok. Przebija pancerz, a bossów rani o 40% mocniej.",
    s: "Przebija pancerz, a przy trafieniu piorun skacze na stwory obok. Bossów rani o 40% mocniej.",
    up: [
      [95, 0],
      [150, 0],
      [230, TD_MASTER_EN],
    ],
    dmg: [22, 33, 48, 68],
    rng: [122, 128, 134, 144],
    rate: [0.72, 0.66, 0.6, 0.55],
    chain: [3, 3, 3, 4],
    pierce: [1, 1, 1, 1],
    lv4: "piorun sięga jednego stwora więcej",
  },
  tra: {
    n: "Trąba powietrzna",
    d: "Wir z piorunami rani i spowalnia wszystkie stwory w zasięgu naraz.",
    s: "Rani i spowalnia wszystkie stwory w zasięgu naraz. Dobra na duże stada.",
    up: [
      [95, 0],
      [155, 0],
      [240, TD_MASTER_EN],
    ],
    dmg: [6, 9, 13, 18],
    rng: [110, 116, 122, 132],
    rate: [0.6, 0.57, 0.54, 0.5],
    slow: [0.65, 0.6, 0.55, 0.5],
    lv4: "jeszcze mocniejszy wir",
  },
  lod: {
    n: "Lodowy wiatrak",
    d: "Rzuca lodowym kryształem: trafiony stwór na chwilę zamarza w miejscu, a stwory obok też obrywają. Bossa tylko spowalnia.",
    s: "Zamraża trafionego stwora w miejscu i rani też te obok. Bossa tylko spowalnia.",
    up: [
      [85, 0],
      [140, 0],
      [215, TD_MASTER_EN],
    ],
    dmg: [24, 36, 52, 74],
    rng: [113, 119, 125, 135],
    rate: [1.6, 1.5, 1.4, 1.3],
    area: [30, 32, 34, 38],
    stop: [0.6, 0.7, 0.8, 1],
    lv4: "mróz trzyma całą sekundę",
  },
  cyk: {
    n: "Cyklon",
    d: "Co kilka sekund zdmuchuje do tyłu wszystkie stwory w zasięgu. Ciężkie cofa o połowę mniej, bossa tylko spowalnia.",
    s: "Zdmuchuje do tyłu wszystkie stwory w zasięgu. Ciężkie cofa o połowę mniej, bossa spowalnia.",
    up: [
      [90, 0],
      [145, 0],
      [225, TD_MASTER_EN],
    ],
    dmg: [14, 21, 30, 42],
    rng: [108, 114, 120, 130],
    rate: [3.2, 3, 2.8, 2.5],
    kb: [60, 68, 76, 88],
    heavy: [0.5, 0.5, 0.5, 0.5],
    hslow: [0.6, 0.55, 0.5, 0.45],
    lv4: "zdmuchuje najdalej",
  },
  swi: {
    n: "Świetlna altana",
    d: "Strzela promieniem światła, a wieże w zasięgu dalej strzelają szybciej – altana, która sama walczy.",
    s: "Strzela promieniem światła, a wieże w jej zasięgu dalej strzelają szybciej.",
    up: [
      [95, 0],
      [150, 0],
      [235, TD_MASTER_EN],
    ],
    dmg: [15, 23, 33, 47],
    rng: [155, 164, 173, 186],
    rate: [0.7, 0.66, 0.62, 0.56],
    haste: [0.2, 0.23, 0.26, 0.3],
    pierce: [0, 0, 0, 1],
    lv4: "promień przebija pancerz",
  },
  mlo: {
    n: "Gromowy młot",
    d: "Uderza w ziemię piorunem: rani wszystkie stwory w kręgu i na mgnienie je zatrzymuje. Bossa nie zatrzyma, tylko spowolni.",
    s: "Rani wszystkie stwory w kręgu uderzenia i na mgnienie je zatrzymuje. Bossa tylko spowalnia.",
    up: [
      [100, 0],
      [160, 0],
      [245, TD_MASTER_EN],
    ],
    dmg: [36, 54, 78, 112],
    rng: [115, 121, 127, 137],
    rate: [2.1, 1.95, 1.8, 1.65],
    area: [42, 45, 48, 54],
    stop: [0.35, 0.4, 0.45, 0.6],
    lv4: "większy krąg uderzenia",
  },
  mie: {
    n: "Smoczy miech",
    d: "Zionie ogniem jak mały smok: podpala trafionego stwora i wszystkie obok, a wiatr mocno rozdmuchuje płomienie.",
    s: "Zionie ogniem i podpala całą grupę stworów naraz. Ogień omija pancerz.",
    up: [
      [95, 0],
      [150, 0],
      [235, TD_MASTER_EN],
    ],
    dmg: [10, 15, 22, 31],
    rng: [108, 114, 120, 130],
    rate: [1.5, 1.4, 1.3, 1.2],
    area: [36, 39, 42, 48],
    ogp: [10, 15, 22, 31],
    ogs: [3, 3, 3.5, 4],
    lv4: "szerszy płomień, a stwory płoną dłużej",
  },
  gej: {
    n: "Gejzer",
    d: "Lód spotyka ogień: spod stwora wytryska gorąca para. Rani wszystkich w kręgu, przechodzi przez pancerz i spowalnia.",
    s: "Gorąca para rani wszystkich w kręgu, przechodzi przez pancerz i spowalnia.",
    up: [
      [90, 0],
      [145, 0],
      [225, TD_MASTER_EN],
    ],
    dmg: [26, 39, 57, 82],
    rng: [116, 122, 128, 138],
    rate: [1.8, 1.7, 1.6, 1.45],
    area: [34, 36, 39, 44],
    slow: [0.75, 0.7, 0.65, 0.6],
    pierce: [1, 1, 1, 1],
    lv4: "szerszy słup pary",
  },
  // z altany z „Dalekim wzrokiem” (TD_FARMIX); tablice mają cztery wartości, choć działa tylko ostatnia
  dal: {
    n: "Daleka latarnia",
    d: "Jej promień sięga całej mapy i trafia najsilniejszego stwora. Wszystkie wieże na mapie strzelają szybciej i dalej, oprócz innych latarni.",
    s: "Strzela w najsilniejszego stwora na całej mapie. Wszystkie wieże oprócz innych latarni strzelają szybciej i o 15% dalej.",
    only4: 1,
    up: [],
    dmg: Array(4).fill(95),
    rng: Array(4).fill(TD_ALL),
    rate: Array(4).fill(1.2),
    haste: Array(4).fill(0.3),
    reach: Array(4).fill(0.15),
    pierce: Array(4).fill(1),
    lv4: "zasięg na całą mapę, promień przebija pancerz",
  },
});
for (const k of TD_MIXORD) Object.assign(TD_TOWERS[k], { mut: 1, lvMax: 4, cost: tdMixFrom(k).reduce((s, q) => s + TD_TOWERS[q].cost, 0) });
// Pole s – krótki opis do Zasad gry (28i), d – pełny opis (karta wieży, Dokładne dane).
const TD_STOP_IM = 3, // ten sam stwór zatrzymuje się najwyżej co tyle s, żeby kilka wież nie trzymało go bez końca
  TD_STOP_BOSS = 0.7, // bossa zatrzymanie tylko spowalnia (mnożnik szybkości)
  TD_BUR_ARC = 0.6, // Burzowy kryształ: piorun rani stwory obok za tyle obrażeń strzału
  TD_LOD_NEAR = 0.6; // Lodowy wiatrak: stwory obok trafionego dostają tyle obrażeń
// Najważniejsze liczby połączonej wieży m na poziomie lv, na kartę „Połącz” (27); sen – senny krąg
const tdMixShort = (m, lv, sen, rk) => `obrażenia ${tdLvV(m, "dmg", lv, rk)} co ${tdNum(tdLvV(m, "rate", lv, rk) * tdSenK(sen))} s, zasięg ${tdRngTxt(tdLvV(m, "rng", lv, rk))}`;
// Zatrzymanie w miejscu
function tdStop(e, s) {
  if (TD_EN[e.t].noSlow) return; // Kometka (33)
  if (TD_EN[e.t].boss) return tdSlow(e, TD_STOP_BOSS, s + 0.6);
  if (e.stopIm > 0 || e.jmp > 0) return;
  e.freeze = Math.max(e.freeze || 0, s);
  e.ice = s;
  e.stopIm = TD_STOP_IM;
}
const tdNear = (x, y, r) => TD.enemies.filter((o) => o.hp > 0 && Math.hypot(o.x - x, o.y - y) < r);
// Strzał połączonej wieży: w – wieża, e – cel, list – wszystkie stwory w zasięgu
const TD_MIX_FIRE = {
  bur(w, e, tx, ty) {
    tdShot({ k: "kr", big: 1, x: tx, y: ty - 10, tgt: e, src: w, wyl: rchMix(w, 0, -11), sp: 340, dmg: tdStat(w, "dmg") * (TD_EN[e.t].boss ? TD_KRY_BOSS : 1), pc: true, arc: tdStat(w, "chain") });
    tdSfx("kr");
  },
  tra(w, e, tx, ty, list) {
    if (tdMoc(w, "cis")) for (const o of list) o.cis = 0.8;
    for (const o of list) (tdSlow(o, tdStat(w, "slow"), 1.2), tdHit(o, tdStat(w, "dmg"), false, true, w));
    TD.rings.push({ k: "wirk", x: tx, y: w.y - 26 * tdTopK(), x2: e.x, y2: e.y + 4, t: 0, max: 0.55 });
    tdSfx("wia");
  },
  lod(w, e, tx, ty) {
    const r = tdStat(w, "area");
    for (const o of tdNear(e.x, e.y, r)) tdHit(o, tdStat(w, "dmg") * (o === e ? 1 : TD_LOD_NEAR), false, false, w);
    if (e.hp > 0) tdStop(e, tdStat(w, "stop"));
    TD.rings.push({ k: "ice", x0: tx, y0: rchMix(w, 0, -13)[1], x: e.x, y: e.y, r, t: 0, max: 0.7 });
    tdSfx("ice");
  },
  cyk(w, e, tx, ty, list) {
    for (const o of list) {
      tdHit(o, tdStat(w, "dmg"), false, false, w);
      if (o.hp <= 0) continue;
      if (TD_EN[o.t].boss) tdSlow(o, tdStat(w, "hslow"), 1.5);
      else tdKnock(o, tdStat(w, "kb") * (tdHeavy(o) ? tdStat(w, "heavy") : 1), w);
    }
    TD.rings.push({ k: "cyk", x: w.x, y: w.y - 6, r: tdStat(w, "rng") * (w.bR || 1), t: 0, max: 0.7 });
    tdSfx("pod");
  },
  swi(w, e, tx, ty, list) {
    TD.rings.push({ k: "ray", x: tx, y: w.y - 40 * tdTopK(), x2: e.x, y2: e.y, t: 0, max: 0.25 });
    tdHit(e, tdStat(w, "dmg"), !!tdStat(w, "pierce"), false, w);
    const o = tdMoc(w, "podw") && list.find((q) => q !== e && q.hp > 0); // „Drugi promień” (24g)
    if (o) (TD.rings.push({ k: "ray", x: tx, y: w.y - 40 * tdTopK(), x2: o.x, y2: o.y, t: 0, max: 0.25 }), tdHit(o, tdMoc(w, "podw") * tdStat(w, "dmg"), !!tdStat(w, "pierce"), false, w));
    tdSfx("ray");
  },
  dal(w, e, tx, ty, list) {
    // najsilniejszy stwór, z „Drugim promieniem” (24g) dwa najsilniejsze
    for (const o of [...list].sort((a, q) => q.hp - a.hp).slice(0, tdMoc(w, "podw") ? 2 : 1)) {
      TD.rings.push({ k: "ray", x: tx, y: w.y - 47 * tdTopK(), x2: o.x, y2: o.y, t: 0, max: 0.4 });
      tdHit(o, tdStat(w, "dmg"), true, false, w);
    }
    tdSfx("ray");
  },
  mlo(w, e, tx) {
    const r = tdStat(w, "area");
    for (const o of tdNear(e.x, e.y, r)) {
      tdHit(o, tdStat(w, "dmg"), false, false, w);
      if (o.hp > 0) tdStop(o, tdStat(w, "stop"));
    }
    TD.rings.push({ k: "beam", x: tx, y: rchMix(w, 0, -10)[1], x2: e.x, y2: e.y, t: 0, max: 0.3, c: "grom" }, { k: "slam", x: e.x, y: e.y, r, t: 0, max: 0.5 });
    tdSfx("slam");
  },
  mie(w, e, tx, ty) {
    for (const o of tdNear(e.x, e.y, tdStat(w, "area"))) (tdHit(o, tdStat(w, "dmg"), false, false, w), pieTraf(o, w));
    const [px, py] = miePysk(w, w.aim);
    TD.rings.push({ k: "zion", x: px, y: py, x2: e.x, y2: e.y, r: tdStat(w, "area"), t: 0, max: 0.5 });
    tdSfx("pie");
  },
  gej(w, e) {
    const r = tdStat(w, "area");
    for (const o of tdNear(e.x, e.y, r)) (tdHit(o, tdStat(w, "dmg"), true, false, w), o.hp > 0 && tdSlow(o, tdStat(w, "slow"), 1.5));
    TD.rings.push({ k: "para", x: e.x, y: e.y, r, t: 0, max: 0.6 });
    tdSfx("para");
  },
};
// ---------- łączenie ----------
const tdCanMerge = (w) => !!w && !TD_TOWERS[w.k].mut;
const tdLvN = (w) => Math.min(3, w.lv); // obie wersje 4. poziomu (lv 3 i 4) to ten sam poziom
// Sąsiednie wieże pasujące rodzajem (bez względu na poziom) i te, z którymi można połączyć od razu
function tdMergeBlisko(a, b) {
  const d = Math.hypot(b.x - a.x, b.y - a.y);
  if (d <= TD_MERGE_D) return true;
  if (d > TD_MERGE_D1) return false;
  let obok = 0, // miejsca w okolicy linii między wieżami
    linia = 0, // miejsca prawie na linii
    sasiad = true; // żadne miejsce nie stoi między nimi
  for (const p of tdPads()) {
    const t = ((p.x - a.x) * (b.x - a.x) + (p.y - a.y) * (b.y - a.y)) / (d * d),
      od = Math.hypot(a.x + t * (b.x - a.x) - p.x, a.y + t * (b.y - a.y) - p.y);
    if (t < 0.15 || t > 0.85) continue;
    if (od < 60) obok++;
    if (od < 45) linia++;
    if (Math.hypot(p.x - (a.x + b.x) / 2, p.y - (a.y + b.y) / 2) < d / 2) sasiad = false;
  }
  return sasiad || (obok > 0 && linia < 2);
}
const tdMergeAround = (w) => (tdCanMerge(w) ? TD.towers.filter((o) => o !== w && tdMixRes(o, w) && tdMergeBlisko(o, w)) : []);
const tdMergeNear = (w) => tdMergeAround(w).filter((o) => tdLvN(o) === tdLvN(w));
// Nazwa składnika k w przepisie na wieżę m – jedno źródło dla karty wieży (26d) i Poradnika (29c). Uwaga testera z 26.12.2026: „Wieża gromu” znaczyła
// raz jedną wieżę, raz cały żywioł. Teraz: pasuje każda wieża żywiołu → „dowolna wieża …”; pasuje kilka → wszystkie po nazwie; jedna → jej pełna nazwa.
const LAC_ZN = { ogien: "dowolna wieża ognia", woda: "dowolna wieża wody", ziemia: "dowolna wieża ziemi", wiatr: "dowolna wieża powietrza", grom: "dowolna wieża gromu" };
function lacNazwa(k, m) {
  if (TD_MIX4[m] || [TD_OGN, TD_WOD, TD_ZIE].some((q) => q.includes(k))) return LAC_ZN[ZY_W[k]];
  const g = [LAC_LOD, LAC_POW, LAC_GRO].find((q) => q.includes(k));
  if (!g) return TD_TOWERS[k].n;
  const n = g.map((q) => TD_TOWERS[q].kr || TD_TOWERS[q].n);
  return n.slice(0, -1).join(", ") + " albo " + n[n.length - 1];
}
const wielka = (s) => s[0].toUpperCase() + s.slice(1);
// Dlaczego wieży nie da się teraz połączyć, na pasek na karcie wieży (26d); null – da się. t – powód, co – rada,
// l – pasujące wieże: [rodzaj, podpis, stan: 1 – pasuje, 0 – przeszkadza, -1 – nie ma jej obok, nazwa, co powstanie]
function tdMergeCzemu(w) {
  if (TD_TOWERS[w.k].mut) return { t: "Już połączona", co: "Połączonej wieży nie łączy się drugi raz.", l: [] };
  const obok = tdMergeAround(w),
    ma = tdLvN(w),
    ok = tdMergeNear(w).length > 0,
    l = Object.keys(TD_MIX)
      .map((q) => q.split("+"))
      .filter((q) => q.includes(w.k))
      .map((q) => (q[0] === w.k ? q[1] : q[0]))
      .filter((k) => tdMixRes({ k, lv: 3 }, w))
      // jedna wieża na wynik: z kilku wież tego samego żywiołu ta, która stoi obok
      .filter((k, i, a) => {
        const te = a.filter((q) => tdMixOf(q, w.k) === tdMixOf(k, w.k));
        return k === (te.find((q) => obok.some((o) => o.k === q && tdLvN(o) === ma)) || te.find((q) => obok.some((o) => o.k === q)) || te[0]);
      })
      .map((k) => {
        const o = obok.filter((q) => q.k === k).sort((a, b) => Math.abs(tdLvN(a) - ma) - Math.abs(tdLvN(b) - ma))[0],
          m = tdMixRes({ k, lv: 3 }, w);
        return o ? [k, "poziom " + (tdLvN(o) + 1), tdLvN(o) === ma ? 1 : 0, TD_TOWERS[k].n, m] : [k, "", -1, wielka(lacNazwa(k, m)), m];
      });
  if (!obok.length) return { t: "Nie ma z czym połączyć", co: l.length > 1 ? "Postaw bliżej jedną z tych wież:" : "Postaw bliżej tę wieżę:", l };
  if (!ok) return { t: "Różne poziomy", co: `Ta wieża ma poziom ${ma + 1}. Wyrównaj je:`, l };
  return TD.en < TD_MERGE ? { t: `Brakuje ${TD_MERGE - TD.en}◆ do połączenia`, co: "Kup je za monety: „+” u góry ekranu.", l: [] } : null;
}
// Jednorazowa podpowiedź (zapis lbd_mix_tip): pierwszy raz stoją blisko siebie dwie wieże, które można połączyć
function tdMergeTip(w) {
  const o = tdMergeNear(w)[0];
  if (!o || !TD_TIPS) return;
  try {
    if (localStorage.getItem("lbd_mix_tip")) return;
    localStorage.setItem("lbd_mix_tip", "1");
  } catch (err) {
    return;
  }
  tdMsg(`Te dwie wieże możesz połączyć za ${TD_MERGE}◆: dotknij jednej i wybierz „Połącz”`, 6);
  for (const t of [w, o]) TD.rings.push({ k: "up4", x: t.x, y: t.y, b: 1, t: 0, max: 1.4 });
}
// Przesuwa widok tak, żeby było widać wieżę i te, z którymi można ją połączyć (gdy wszystkie się nie mieszczą – najbliższą)
function tdMergeWidok(w) {
  const l = tdMergeNear(w).sort((a, b) => Math.hypot(a.x - w.x, a.y - w.y) - Math.hypot(b.x - w.x, b.y - w.y)),
    V = tdView(),
    widac = (o) => o.x > V.x0 + 55 && o.x < V.x1 - 55 && o.y > V.y0 + 85 && o.y < V.y1 - 75; // z podpisem i poza paskami
  if ([w, ...l].every(widac)) return;
  const ram = (q) => [Math.min(...q.map((o) => o.x)), Math.max(...q.map((o) => o.x)), Math.min(...q.map((o) => o.y)), Math.max(...q.map((o) => o.y))];
  let r = ram([w, ...l]);
  if (r[1] - r[0] > VW - 110 || r[3] - r[2] > VH - 160) r = ram([w, l[0]]);
  tdCamTo((r[0] + r[1]) / 2, (r[2] + r[3]) / 2 + 10);
}
function tdMergeStart(w) {
  if (TD.en < TD_MERGE) return void (tdSfx("nope"), tdMsg(`Łączenie kosztuje ${TD_MERGE}◆`, 2));
  if (!tdMergeNear(w).length) return void tdSfx("nope");
  TD.menu = null;
  TD.merge = w;
  tdMergeWidok(w);
  tdMsg("Dotknij podświetlonej wieży, żeby je połączyć", 3);
  tdSfx("tap");
}
function tdMerge(a, b) {
  const m = tdMixRes(a, b);
  TD.merge = null;
  if (!m || tdLvN(a) !== tdLvN(b) || !tdPay(0, TD_MERGE)) return;
  a.k = m;
  a.lv = tdLvN(a);
  a.rk = Math.max(a.rk || 0, b.rk || 0); // poziomy 5–7 (33): zostaje wyższy
  a.spent += b.spent;
  a.kills = (a.kills || 0) + (b.kills || 0);
  prPolacz(a, b); // obrażenia (37)
  kupPolacz(a, b); // farba kupca (38)
  a.fresh = a.freshEn = 0;
  a.cd = 0.4;
  a.stun = a.wel = 0;
  a.anim = 1;
  TD.towers = TD.towers.filter((t) => t !== b);
  TD.shots = TD.shots.filter((s) => s.src !== b);
  for (const e of TD.enemies) e.pend = TD.shots.reduce((q, s) => q + (s.tgt === e ? s.dmg : 0), 0);
  TD.rings.push({ k: "mix", x0: b.x, y0: b.y - 14, x: a.x, y: a.y, t: 0, max: 1 });
  tdMsg("Powstała nowa wieża: " + TD_TOWERS[m].n + "!", 2.8);
  a.strz = 0;
  rapTd("merge", m);
  TD.joy = 1.5;
  tdSfx("master");
}
// Tryb łączenia: złoty krąg pod wybraną wieżą, a nad pasującymi – nazwa tego, co powstanie
function tdDrawMerge() {
  const a = TD.merge;
  if (!a) return;
  if (!TD.towers.includes(a)) return void (TD.merge = null);
  const p = CALM ? 0.6 : 0.5 + 0.5 * Math.sin(5 * T),
    ring = (w, c) => ((ctx.strokeStyle = c), (ctx.lineWidth = 3), ctx.beginPath(), ctx.ellipse(w.x, w.y, 21 + p, 15 + p, 0, 0, 6.283), ctx.stroke());
  ring(a, "#FFD45E");
  ctx.font = TDF(800, 11);
  ctx.textAlign = "center";
  for (const b of tdMergeNear(a)) {
    ctx.strokeStyle = "rgba(255,255,255,.9)";
    ctx.lineWidth = 2.4;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y - 8);
    ctx.lineTo(b.x, b.y - 8);
    ctx.stroke();
    ctx.setLineDash([]);
    ring(b, `rgba(160,120,240,${0.6 + 0.4 * p})`);
    const s = TD_TOWERS[tdMixRes(a, b)].n,
      tw = ctx.measureText(s).width + 18;
    uiSlab(b.x - tw / 2, b.y + 14, tw, 20, 10);
    ctx.fillStyle = TDUI.violetD;
    ctx.textAlign = "center";
    ctx.fillText(s, b.x, b.y + 28);
  }
}
