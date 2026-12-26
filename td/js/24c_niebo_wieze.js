// 24c_niebo_wieze.js — Little Bean Defense, Podniebne Królestwo: wieże Kryształowa, Gromu, Wiatraczek, Altana, Podmuch i Piecyk. Trzy pozostałe wieże ognia – 24k, woda – 24l, ziemia – 24m.
// Każda wieża ma jedną wyraźną zasadę i 4 poziomy (lvMax); poziomy 2–3 za monety, 4. za monety i TD_MASTER_EN energii ◆.
// Na 4. poziomie (mistrz, tdMaster) wybiera się jedną z dwóch dróg (24.12.2026): lv = 3 – pierwsza (opis lv4), lv = 4 – druga (lv4b);
// dlatego tablice mają pięć wartości: poziomy 1–3, 4A, 4B. way – nazwy dróg, wayI – ich znaki (ZNAKI, 28zl).
// Działanie: tdSkyFire (woła je tdFire w 25). Altana to aura – liczy ją tdAuras (25b).
// Rysunki: 28h_niebo_wieze_rys.js (SKY_TW). Stare podwodne wieże usunięte (krok 5) – są w historii gita.
// Pola: cost – cena, up – ulepszenia [monety, energia], tablice statystyk po jednej wartości na poziom.
// Energia ◆ za 4. poziom (mistrza) – do ostatniej fali zbiera się 21◆ bez wymiany, czyli 7 mistrzów na 11 kręgów
const TD_MASTER_EN = 3;
const TD_ALL = 999; // zasięg na całą mapę (altana „Daleki wzrok”)
const tdRngTxt = (r) => (r >= TD_ALL ? "cała mapa" : r); // zasięg do pokazania
const TD_TOWERS = {
  // Kryształowa – szybkie strzały w jeden cel: stwora najbliżej bazy
  kry: {
    n: "Kryształowa",
    d: "Szybkie kryształowe strzały w jednego stwora – tego, który jest najbliżej bazy. Bossów rani o 40% mocniej.",
    lvMax: 4,
    cost: 50,
    up: [
      [40, 0],
      [70, 0],
      [110, TD_MASTER_EN],
    ],
    dmg: [9, 14, 21, 30, 23],
    rng: [110, 115, 120, 127, 127],
    rate: [0.5, 0.46, 0.42, 0.38, 0.38],
    pierce: [0, 0, 0, 1, 0],
    lv4: "przebija pancerz",
    lv4b: "strzela w dwa stwory naraz",
    way: ["Przebicie", "Podwójny strzał"], // nazwy dwóch dróg 4. poziomu
    wayI: ["moc", "dwa"],
    multi: [0, 0, 0, 0, 2],
  },
  // Gromu – piorun w stwora najbliżej bazy, przeskakuje na kolejne najbliższe (każdy przeskok słabszy)
  grom: {
    n: "Wieża gromu",
    d: "Piorun trafia stwora i przeskakuje na kolejne obok – każdy następny dostaje mniej obrażeń.",
    lvMax: 4,
    cost: 85,
    up: [
      [60, 0],
      [100, 0],
      [150, TD_MASTER_EN],
    ],
    dmg: [21, 31, 45, 65, 88],
    rng: [115, 120, 125, 132, 132],
    rate: [1.5, 1.4, 1.3, 1.2, 1.2],
    chain: [3, 3, 3, 4, 2],
    lv4: "piorun przeskakuje na 4 stwory",
    lv4b: "mocniejszy piorun, ale tylko w 2 stwory",
    way: ["Długi piorun", "Ciężki piorun"], // nazwy dwóch dróg 4. poziomu
    wayI: ["trzy", "moc"],
  },
  // Wiatraczek – kręci się, spowalnia wszystkie stwory w zasięgu i lekko je rani
  wia: {
    n: "Wiatraczek",
    d: "Kręci się i wieje pod wiatr – wszystkie stwory w zasięgu idą wolniej. Płatki lekko ranią, od 3. poziomu mocniej.",
    lvMax: 4,
    cost: 65,
    up: [
      [45, 0],
      [75, 0],
      [120, TD_MASTER_EN],
    ],
    dmg: [0, 0, 0, 0, 0],
    rng: [108, 114, 120, 130, 130],
    rate: [0.25, 0.25, 0.25, 0.25, 0.25],
    slow: [0.7, 0.65, 0.6, 0.55, 0.42],
    pla: [3, 5, 5, 5, 5], // płatki: obrażenia na sekundę wszystkim w zasięgu; od 3. poziomu więcej („Ostre płatki”, 24g)
    weak: [0, 0, 0, 0.15, 0],
    lv4: "stwory w zasięgu dostają +15% obrażeń",
    lv4b: "wieje najmocniej: stwory idą ponad 2 razy wolniej",
    way: ["Osłabienie", "Wichura"], // nazwy dwóch dróg 4. poziomu
    wayI: ["osl", "wol"],
  },
  // Altana – wsparcie: wieże w zasięgu strzelają szybciej (dwie altany się nie sumują – działa silniejsza)
  alt: {
    n: "Altana",
    d: "Wsparcie: sama nie strzela, ale wieże w jej zasięgu strzelają szybciej. Wiatraczek w jej zasięgu mocniej spowalnia. Dwie altany się nie sumują (działa silniejsza).",
    lvMax: 4,
    aura: 1,
    cost: 80,
    up: [
      [60, 0],
      [95, 0],
      [150, TD_MASTER_EN],
    ],
    dmg: [0, 0, 0, 0, 0],
    rng: [165, 175, 185, 197, TD_ALL],
    rate: [1, 1, 1, 1, 1],
    haste: [0.2, 0.23, 0.26, 0.3, 0.3],
    amp: [0, 0, 0, 0.25, 0],
    lv4: "wieże w zasięgu zadają +25% obrażeń",
    lv4b: "działa na całą mapę, a wieże strzelają o 15% dalej",
    way: ["Siła", "Daleki wzrok"], // nazwy dwóch dróg 4. poziomu
    wayI: ["moc", "sze"],
    reach: [0, 0, 0, 0, 0.15],
  },
  // Podmuch – silny wiatr rani całą grupę wokół celu, a cel cofa po trasie; ciężkie (3+ życia, bossy) tylko spowalnia
  pod: {
    n: "Podmuch",
    d: "Silny podmuch mocno rani całą grupę, a stwora najbliżej bazy cofa kawałek do tyłu. Ciężkich stworów nie przesunie – tylko je spowalnia.",
    lvMax: 4,
    cost: 75,
    up: [
      [50, 0],
      [85, 0],
      [130, TD_MASTER_EN],
    ],
    dmg: [16, 24, 34, 48, 48],
    area: [42, 42, 42, 42, 42], // rani wszystkich tak blisko celu (26.12.2026: Podmuch jest wieżą bijącą); cofa tylko cel
    rng: [108, 113, 119, 125, 125],
    rate: [2, 1.85, 1.7, 1.55, 1.55],
    kb: [60, 70, 80, 90, 90],
    hslow: [0.6, 0.55, 0.5, 0.45, 0.45],
    lv4: "podmuch cofa też stwory tuż obok",
    lv4b: "cofa też ciężkie stwory (o połowę mniej), oprócz bossa",
    way: ["Szeroki podmuch", "Wielki podmuch"], // nazwy dwóch dróg 4. poziomu
    wayI: ["sze", "cof"],
    heavy: [0, 0, 0, 0, 0.5],
  },
  // Piecyk – żar podpala stwora: najpierw te, które jeszcze nie płoną, więc roznosi ogień po całej fali (ogień i jego stałe – 24j)
  pie: {
    n: "Kaflowy piecyk",
    d: "Rzuca żarem i podpala stwora, który potem płonie przez kilka sekund. Ogień omija pancerz. Najpierw celuje w stwory, które jeszcze nie płoną.",
    lvMax: 4,
    cost: 70,
    up: [
      [55, 0],
      [90, 0],
      [140, TD_MASTER_EN],
    ],
    dmg: [9, 14, 20, 27, 33],
    rng: [112, 117, 122, 129, 129],
    rate: [1.3, 1.2, 1.1, 1, 1],
    ogp: [12, 18, 26, 35, 63], // obrażenia od ognia na sekundę
    ogs: [3, 3, 3.5, 4, 6], // ile s płonie
    skok: [0, 0, 0, 2, 0], // na ile stworów obok przeskakują iskry
    lv4: "iskry podpalają też 2 stwory obok",
    lv4b: "ogień pali prawie dwa razy mocniej i dłużej",
    way: ["Iskry", "Wielki żar"],
    wayI: ["trzy", "moc"],
  },
};
// Kolejność w menu budowy
// Wieże tego samego żywiołu stoją obok siebie, żeby kolory pod przyciskami (zyMenu, 28za) się łączyły
const TD_TORD = ["pie", "soc", "lam", "jaj", "des", "mus", "akw", "ban", "stu", "roz", "moz", "muc", "kre", "olb", "kry", "kul", "gal", "blw", "wia", "pod", "ste", "dzw", "kog", "grom", "mag", "slo", "cew", "alt"]; // ogień – 24k, woda – 24l, ziemia – 24m, lód – 24n, powietrze – 24o, grom – 24p, stu, olb, kog – 24pb
// Czy wieża jest mistrzem (ostatni, 4. poziom) – wtedy działa premia lv4
function tdMaster(w) {
  return w.lv >= TD_TOWERS[w.k].lvMax - 1;
}
let TD_KRY_BOSS = 1.4; // Kryształowa rani bossy o tyle mocniej
const TD_GROM_JUMP = 0.7, // każdy przeskok pioruna: 70% obrażeń poprzedniego
  TD_GROM_HOP = 70, // najdalszy przeskok
  TD_POD_NEAR = 32, // mistrz Podmuchu: promień „tuż obok”
  TD_WIA_LAST = 1.5; // spowolnienie Wiatraczka trwa jeszcze tyle s po wyjściu z zasięgu
// Ciężki stwór (Podmuch go nie cofa): 3+ życia albo boss
const tdHeavy = (e) => !!TD_EN[e.t].boss || TD_EN[e.t].lives >= 3;
// Mnożnik szybkości stworów przy Wiatraczku; altana (w.bH) wzmacnia spowolnienie o tyle, o ile skraca przerwę innym wieżom, najniżej do TD_WIA_MIN
const TD_WIA_MIN = 0.3;
const tdWiaSlow = (w) => Math.min(tdStat(w, "slow"), Math.max(TD_WIA_MIN, 1 - (1 - tdStat(w, "slow")) * (1 + (w.bH || 0))));
// Strzał wieży lokacji; zwraca true, gdy wieża zadziałała (wtedy czeka rate s)
function tdSkyFire(w) {
  const range = tdStat(w, "rng") * (w.bR || 1), // bR – altana „Daleki wzrok”
    tx = w.x,
    ty = w.y - 12,
    master = w.lv === 3 || (w.lv === 4 && w.rk === 3), // pierwsza droga 4. poziomu (na 7. poziomie obie)
    inR = (e) => e.hp > 0 && Math.hypot(e.x - tx, e.y - ty) <= range;
  if (w.k === "wia") {
    // Wiatraczek: co 0,25 s spowalnia wszystkich w zasięgu
    const list = TD.enemies.filter(inR);
    if (!list.length) return false;
    const f = tdWiaSlow(w),
      wk = tdStat(w, "weak");
    for (const e of list) {
      zyWiatr(e); // stwór ziemi się kruszy (24j)
      tdSlow(e, 1 - (1 - f) * zyWiatrQ(w, e), tdWiaLast(), tdMoc(w, "kol")); // wiatr trzyma jeszcze chwilę po wyjściu z zasięgu
      if (wk) tdZnak(e, wk, 0.4);
      if (e.slow > 0) ((e.wiaW = w), (e.wiaT = TD.falT)); // komu dopisać pomoc (37)
    }
    tdMocWia(w, list);
    drzWia(w, list, (w.strz || 0) + 1); // drzewko Ulepszeń (33d)
    // co drugi raz delikatne smugi wiatru do najwyżej trzech stworów
    if (!CALM && (w.smg = !w.smg)) list.slice(0, 3).forEach((e, i) => TD.rings.push({ k: "smug", x: w.x, y: w.y - 34 * tdTopK(), x2: e.x, y2: e.y - 6, f: 2 * i, t: -0.08 * i, max: 0.55 }));
    w.anim = 1;
    tdSfx("wia");
    return true;
  }
  if (OGN_FIRE[w.k]) return OGN_FIRE[w.k](w, inR, tx, ty); // ogień (24k), woda (24l), ziemia (24m), lód (24n), powietrze (24o), grom (24p)
  // Pozostałe celują w stwora najbliżej bazy; stwory, które i tak zginą od pocisków w locie (e.pend), na końcu
  const cand = TD.enemies.filter((e) => inR(e)).map((e) => [e.d - e.route.len - ((e.pend || 0) >= e.hp + (e.kubS || 0) ? 1e6 : 0) - (w.k === "pie" && e.pal > 0.4 ? 1e5 : 0), e]);
  if (!cand.length) return false;
  cand.sort((a, b) => b[0] - a[0]);
  const target = cand[0][1],
    dmg = tdStat(w, "dmg"); // premię altany (bD) dolicza tdHit
  w.aim = Math.atan2(target.y - ty, target.x - tx);
  w.anim = 1;
  if (TD_MIX_FIRE[w.k])
    return (
      TD_MIX_FIRE[w.k](
        w,
        target,
        tx,
        ty,
        cand.map((c) => c[1]),
      ),
      true
    ); // połączona wieża (24e)
  if (w.k === "kry") {
    for (const [, o] of cand.slice(0, tdStat(w, "multi") || 1))
      tdShot({ k: "kr", big: w.krM > 1, x: tx, y: ty - 6, tgt: o, src: w, wyl: rchPktS(w, 0, -34 - SKY_MIX_PH[0] * 0.2), sp: 320, dmg: dmg * (TD_EN[o.t].boss ? TD_KRY_BOSS : 1), pc: !!tdStat(w, "pierce") });
    tdSfx("kr");
  } else if (w.k === "pie") {
    // lot liczony od komina (balans), a rysowany prosto z drzwiczek (rchLot)
    const lv = Math.min(3, w.lv);
    tdShot({ k: "zar", x: tx + 8 * tdTopK(), y: w.y + skyPieWylot(lv) * tdTopK(), tgt: target, src: w, wyl: rchPktS(w, 0, -2.5 - SKY_PIE_H[lv] * 0.5), wylP: 1, sp: 260, dmg, pc: false });
    tdSfx("pie");
  } else if (w.k === "grom") {
    // Piorun: przeskakuje na najbliższego jeszcze nietrafionego stwora (do TD_GROM_HOP px)
    const list = [target],
      n = tdStat(w, "chain");
    let cur = target;
    while (list.length < n) {
      let nx = null,
        nd = tdGromHop();
      for (const e of TD.enemies) {
        if (e.hp <= 0 || list.includes(e)) continue;
        const d = Math.hypot(e.x - cur.x, e.y - cur.y);
        if (d < nd) ((nd = d), (nx = e));
      }
      if (!nx) break;
      list.push(nx);
      cur = nx;
    }
    let px = tx,
      py = w.y + tdTopK() * skyGromTip(Math.min(w.lv, 3)), // spod burzowej chmurki (28h)
      d = dmg;
    for (const e of list) {
      TD.rings.push({ k: "beam", x: px, y: py, x2: e.x, y2: e.y, t: 0, max: 0.3, c: "grom" });
      ((px = e.x), (py = e.y));
      tdHit(e, d, false, false, w);
      d *= tdGromJump();
    }
    const por = tdMoc(w, "por"); // „Porażenie” (24g)
    if (por && (w.strz || 0) % por[0] === por[0] - 1 && target.hp > 0) tdStop(target, por[1]);
    tdSfx("st");
  } else if (w.k === "pod") {
    // Podmuch: cofa stwora (mistrz – także stwory tuż obok); ciężkie tylko spowalnia
    const list = master ? TD.enemies.filter((o) => o.hp > 0 && Math.hypot(o.x - target.x, o.y - target.y) < TD_POD_NEAR) : [target],
      kb = tdStat(w, "kb"),
      pr = tdMoc(w, "przel"); // „Przelot” (24g)
    for (const o of tdNear(target.x, target.y, tdStat(w, "area"))) if (!list.includes(o)) tdHit(o, dmg, false, false, w); // grupa wokół celu
    for (const e of list) {
      tdHit(e, dmg, false, false, w);
      if (e.hp <= 0) continue;
      const d0 = e.d;
      if (tdHeavy(e) && tdStat(w, "heavy") && !TD_EN[e.t].boss) {
        if (tdStat(w, "heavy") < 0.5) tdSlow(e, tdStat(w, "hslow"), 1.5); // samo „Nikt za ciężki” (33d): cofa mniej, ale dalej spowalnia
        tdKnock(e, kb * tdStat(w, "heavy"), w);
      } else if (tdHeavy(e)) tdSlow(e, tdStat(w, "hslow"), 1.5);
      else tdKnock(e, kb, w);
      if (pr && e.d < d0) for (const o of TD.enemies) if (o !== e && o.hp > 0 && o.route === e.route && o.d >= e.d && o.d < d0) tdWtor(o, pr * dmg, w);
    }
    const [px, py] = podWylot(w);
    TD.rings.push({ k: "gej", x: target.x, y: target.y, r: tdStat(w, "area"), t: 0, max: 0.6 }, { k: "klab", x: px, y: py, x2: target.x, y2: target.y - 6, t: 0, max: 0.38 });
    tdFx(target.x, target.y, "#E6F9FF", 8, true);
    tdSfx("pod");
  }
  return true;
}
// Ikonki statystyk w menu budowy dla wież lokacji (woła je tdChips w 26d). Pola id takie same na każdym poziomie,
// żeby przy ulepszaniu było widać „stara → nowa”. Na 4. poziomie korona „mistrz”.
// sen – wieża na sennym kręgu (dłuższa przerwa między strzałami)
function tdSkyChips(k, lv, sen, rk) {
  const t = TD_TOWERS[k],
    v = (key) => tdLvV(k, key, lv, rk),
    out = [],
    add = (id, i, txt) => out.push({ id, i, v: String(txt) }),
    pc = (f) => Math.round(100 - 100 * f);
  if (t.multi && v("multi")) add("multi", "➶", "×" + v("multi") + " cele");
  if (k === "wia") {
    add("rng", "◎", tdRngTxt(v("rng")));
    add("slow", "🐌", "−" + pc(v("slow")) + "%");
    add("pla", "⚔", tdPlatki(k, lv, rk) + "/s");
    add("last", "⌛", "+" + tdNum(tdWiaLast()) + " s");
    if (v("weak")) add("weak", "💢", "+" + Math.round(100 * v("weak")) + "%");
  } else if (k === "alt") {
    add("rng", "◎", tdRngTxt(v("rng")));
    add("haste", "⏱", "przerwa −" + Math.round(100 * v("haste")) + "%");
    if (v("reach")) add("reach", "↗", "zasięg +" + Math.round(100 * v("reach")) + "%");
    if (v("amp")) add("amp", "⚔", "+" + Math.round(100 * v("amp")) + "%");
  } else {
    add("dmg", "⚔", v("dmg"));
    add("rate", "⏱", tdNum(v("rate") * tdSenK(sen)) + " s");
    add("rng", "◎", tdRngTxt(v("rng")));
    if (v("ogp")) (add("ogp", "🔥", v("ogp") + "/s"), add("ogs", "⌛", tdNum(v("ogs")) + " s"));
    if (v("naj")) (add("naj", "☀", "×" + tdNum(v("naj"))), add("grz", "⌛", tdNum(v("grz")) + " s"));
    if (v("pry")) add("pry", "✳", v("pry") + " po " + tdPct(v("prk")));
    if (v("zap")) add("zap", "🏮", v("zap"));
    if (v("rob") > 1) add("rob", "✚", "po " + v("rob"));
    if (v("cie")) (add("cie", "🥚", v("cie")), add("smd", "🐉", (v("smn") > 1 ? v("smn") + "×" : "") + v("smd")));
    for (const s of TD_STATY) if (v(s.k)) add(s.k, s.i, s.f(v(s.k))); // woda i ziemia (24l)
    if (v("skok")) add("skok", "✦", v("skok"));
    if (v("chain")) add("chain", "⚡", "×" + v("chain"));
    if (v("kb")) add("kb", "↩", v("kb"));
    if (v("hslow")) add("hslow", "🐌", "ciężkie −" + pc(v("hslow")) + "%");
    if (v("heavy")) add("heavy", "🐘", "cofa ciężkie");
    if (v("slow")) add("slow", "🐌", "−" + pc(v("slow")) + "%");
    if (v("area")) add("area", "◉", "krąg " + v("area"));
    if (v("stop")) add("stop", "❄", tdNum(v("stop")) + " s");
    if (v("reach")) add("reach", "↗", "zasięg +" + Math.round(100 * v("reach")) + "%");
    if (v("haste")) add("haste", "⏱", "wieże −" + Math.round(100 * v("haste")) + "%");
    if (v("amp")) add("amp", "⚔", "+" + Math.round(100 * v("amp")) + "%"); // Zimowa altana (24r)
    if (k === "pod" && (lv === 3 || (lv === 4 && rk === 3))) add("near", "↔", "także obok");
    if (v("pierce")) add("pierce", "🛡", "przebija");
  }
  if (lv >= t.lvMax - 1) add("leg", "👑", "mistrz");
  return out;
}
