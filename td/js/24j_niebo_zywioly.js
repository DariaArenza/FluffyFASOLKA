// 24j_niebo_zywioly.js — Little Bean Defense: żywioły (uwaga testerów 25.12.2026: „za proste, wieże biją tym samym”) i ogień Piecyka.
// Każdy stwór ma swój stały żywioł (ZY_S, prośba użytkowniczki 25.12.2026: „żeby każdy stwór był na co innego wrażliwy”; do lbd-0.9.121 żywioł miała cała fala).
// Wieża ma jeden żywioł, połączona – oba swoich składników i liczy się lepszy (zyMoc). Nocny Smok jest bez żywiołu.
// Woła: tdFoeNew (25c) – zyDaj, tdHit (25c) – zyTraf, tdSkyFire (24c) – zyWiatr i zyWiatrQ, tdSim (25) – zyTick, updateTD (25b) – zyZapowiedz,
// rysunki – 26b (zyStwor, zyPierscien), 26c (zyMenu, zyBaner, zyOknoDraw), 26d (zyPasek), 26g (zyPrzyFali).
// slab – żywioły wież mocnych na tego stwora, odp – na które jest odporny
// n, d, b – nazwa w mianowniku, dopełniaczu i bierniku („odporny na ziemię”)
const ZY = {
  ogien: { n: "ogień", d: "ognia", b: "ogień", N: "Ogień", slab: ["lod", "woda"], odp: ["ogien"], c: "#F0587A", cl: "#FFD9E0" },
  woda: { n: "woda", d: "wody", b: "wodę", N: "Woda", slab: ["grom"], odp: ["ogien", "woda"], c: "#3E95E0", cl: "#D6EBFF" },
  ziemia: { n: "ziemia", d: "ziemi", b: "ziemię", N: "Ziemia", slab: ["wiatr"], odp: ["ogien", "grom", "ziemia"], c: "#A0704A", cl: "#F3E2CF" },
  lod: { n: "lód", d: "lodu", b: "lód", N: "Lód", slab: ["ogien"], odp: ["wiatr"], c: "#4DBBE6", cl: "#D9F4FD" },
  // powietrze (dodane 25.12.2026, „zapomnieliśmy o tym żywiole”); klucz „wiatr” jest wspólny dla stworów i wież
  wiatr: { n: "powietrze", d: "powietrza", b: "powietrze", N: "Powietrze", slab: ["grom", "ziemia"], odp: ["wiatr"], c: "#3DB39A", cl: "#D8F5EC" },
  // tylko wieże
  grom: { n: "grom", d: "gromu", b: "grom", N: "Grom", c: "#E3A81C", cl: "#FFF1C2" },
};
const ZY_ST = ["ogien", "woda", "ziemia", "lod", "wiatr"]; // żywioły stworów
// Żywioł stwora; mroczne mają żywioł swoich zwykłych wersji. Nowego stwora dopisz tutaj
const ZY_S = {
  isk: "ogien",
  kom: "ogien",
  kot: "ogien",
  chm: "ziemia",
  par: "woda",
  boss: "woda",
  sli: "woda",
  zol: "woda",
  duch: "woda",
  zaj: "ziemia",
  zuk: "ziemia",
  kro: "ziemia",
  pus: "ziemia",
  kpt: "lod",
  cma: "lod",
  lat: "wiatr",
  por: "wiatr",
  bal: "wiatr",
};
const zyStwora = (t) => ZY_S[tdRodz(t)];
const ZY_W = {
  kry: "lod",
  grom: "grom",
  wia: "wiatr",
  pod: "wiatr",
  pie: "ogien",
  soc: "ogien",
  lam: "ogien",
  jaj: "ogien",
  des: "woda",
  mus: "woda",
  akw: "woda",
  ban: "woda",
  stu: "woda",
  roz: "ziemia",
  moz: "ziemia",
  muc: "ziemia",
  kre: "ziemia",
  olb: "ziemia",
  kul: "lod",
  gal: "lod",
  blw: "lod",
  ste: "wiatr",
  dzw: "wiatr",
  kog: "wiatr",
  mag: "grom",
  slo: "grom",
  cew: "grom",
};
let ZYS = {
  mocno: 1.5, // cios w słaby punkt
  slabo: 0.5, // cios w odpornego
  od: 4, // od tej fali zapowiedź „Najmocniej biją…” (wcześniej gracz ma dość nowości); wrażliwości działają od pierwszej
  kru: 0.3, // stwór ziemi trafiony wiatrem kruszy się: o tyle więcej obrażeń od wszystkich wież…
  kruT: 3, // …przez tyle s
  gl: 0.15, // żywioł z taką częścią zdrowia fali jest jednym z głównych
  warto: [1.12, 0.92], // średni mnożnik na falę, od którego wieża ma zieloną, i do którego różową strzałkę
};
// Żywioły wieży k: [], [jeden] albo [dwa]
const ZY_PAM = {};
const zyW = (k) => ZY_PAM[k] || (ZY_PAM[k] = [...new Set((TD_TOWERS[k].mut ? tdMixFrom(k) : [k]).map((q) => ZY_W[q]).filter(Boolean))]);
// 1 – wieża k jest mocna na żywioł z, -1 – słaba, 0 – zwyczajnie
const zyMoc = (k, z) => zyMocL(zyW(k), z);
// Na stwory których żywiołów wieża k jest mocna (m = 1) albo słaba (-1)
const zyNa = (k, m) => ZY_ST.filter((z) => zyMoc(k, z) === m);
// l – lista żywiołów; wieża na mapie: zyWM(w), razem z farbą kupca (38)
function zyMocL(l, z) {
  if (!z) return 0;
  return ZY[z].slab.some((q) => l.includes(q)) ? 1 : l.length && l.every((q) => ZY[z].odp.includes(q)) ? -1 : 0;
}
// Skład fali w (od 1): [[żywioł, jaką część zdrowia fali ma]], od największej; bez żywiołu (Nocny Smok) – "" na końcu
const ZY_SKL = {};
function zySklad(L, w) {
  if (L === TD.L && w === TD.drogW && TD.drogZ) return [[TD.drogZ, 1]]; // „Fałszywy drogowskaz” kupca (38)
  const id = L.id + "/" + w;
  if (ZY_SKL[id]) return ZY_SKL[id];
  const c = {};
  let s = 0;
  for (const [t, , m] of tdWave(L, w - 1)) {
    const h = TD_EN[t].hp * tdHpMul(L, t, w - 1) * (m || 1),
      z = zyStwora(t) || "";
    c[z] = (c[z] || 0) + h;
    s += h;
  }
  return (ZY_SKL[id] = Object.entries(c)
    .map(([z, h]) => [z, h / s])
    .sort((a, b) => !a[0] - !b[0] || b[1] - a[1]));
}
// Fala, na którą gracz się szykuje (w przerwie następna, w czasie fali – ta)
const zyNr = () => (TD.mode === "wave" ? TD.wave : TD.wave + 1);
const zyTeraz = () => (TD.L ? zySklad(TD.L, zyNr()) : []);
// Główne żywioły fali: najwyżej trzy, każdy z co najmniej ZYS.gl zdrowia fali
const zyGlowne = (l) => l.filter(([z, u]) => z && u >= ZYS.gl).slice(0, 3).map(([z]) => z);
const zyFala = (L, w) => zyGlowne(zySklad(L, w));
// Ile razy mocniej wieża o żywiołach l bije średnio całą falę (skl – zySklad); zyOcena: 1 – warto, -1 – nie warto, 0 – zwyczajnie
const zyPct = (m) => (m > 0 ? "+" : "−") + Math.round(100 * Math.abs(zyMn(m) - 1)) + "%"; // „+50%” albo „−50%” obrażeń, do napisów
const zyMn = (m) => (m > 0 ? ZYS.mocno : m < 0 ? ZYS.slabo : 1);
const zySred = (l, skl) => skl.reduce((s, [z, u]) => s + u * zyMn(zyMocL(l, z)), 0);
const zyOcena = (l, skl) => {
  const m = zySred(l, skl);
  return m >= ZYS.warto[0] ? 1 : m <= ZYS.warto[1] ? -1 : 0;
};
// Żywioły wież najlepsze na falę: najlepszy i drugi, jeśli prawie tak dobry
function zyNajlepsze(skl) {
  const r = Object.keys(ZY)
    .map((z) => [z, zySred([z], skl)])
    .sort((a, b) => b[1] - a[1]);
  return r.filter((q, i) => i < 2 && q[1] > 1 && q[1] > r[0][1] - 0.08).map((q) => q[0]);
}
// Żywioł stwora t w fali w: własny albo z „Fałszywego drogowskazu” kupca (38)
const zyWFali = (t, w) => zyStwora(t) && (w === TD.drogW && TD.drogZ ? TD.drogZ : zyStwora(t));
function zyDaj(e) {
  const z = zyWFali(e.t, TD.wave);
  if (z) e.zy = z;
}
// Mnożnik ciosu; u – odporność nauczona (36). Dwie odporności się nie mnożą, liczy się mocniejsza.
function zyTraf(e, src, u) {
  const m = src && e.zy ? zyMocL(zyWM(src), e.zy) : 0,
    k = (e.kruT > 0 ? 1 + ZYS.kru : 1) * (zyMokry(e, src) ? 1 + e.mokF : 1) * (e.pal > 0 && tdDrz("ogn3") ? 1.1 : 1); // „Rozgrzane” (33d)
  if (!m) return u * k;
  if (!(e.zyZ === m && T - e.zyT < 0.25)) ((e.zyZ = m), (e.zyT = T)); // błysk nie zaczyna się od nowa przy każdym ciosie
  if (m > 0) zyWiatr(e);
  return k * (m > 0 ? ZYS.mocno * u : Math.min(ZYS.slabo, u));
}
// Mokry stwór (Deszczowa, 24l) dostaje więcej od wież gromu i lodu
const zyMokry = (e, src) => e.mok > 0 && !!src && zyWM(src).some((q) => q === "grom" || q === "lod");
// Wiatr kruszy stwora ziemi, tylko jego: burza piaskowa jest mocna też na powietrze, ale go nie kruszy
function zyWiatr(e) {
  if (e.zy !== "ziemia") return;
  if (!(e.kruT > 0)) tdFx(e.x, e.y, "#B98A5E", 5);
  e.kruT = ZYS.kruT;
}
// Ile z siły wiatru (spowolnienie, cofanie) zostaje na stworze: na lodzie i powietrzu połowa
const zyWiatrQ = (w, e) => (zyMocL(zyWM(w), e.zy) < 0 ? ZYS.slabo : 1);

// ---------- ogień Piecyka ----------
// e.pal – ile s jeszcze płonie, e.palD – obrażenia na sekundę, e.palK – dołożony ogień (moc „Dokładanie”), e.palW – wieża
const PIE_KROK = 0.5,
  PIE_SKOK = 55; // jak daleko przeskakują iskry
const pieCzas = (w) => tdStat(w, "ogs") + (drzW(w, "ogn1") ? 1 : 0);
function piePal(e, w, d, s) {
  if (e.hp <= 0) return;
  const dok = tdMoc(w, "dok");
  e.palK = e.pal > 0 && dok ? Math.min(dok[1], (e.palK || 1) + dok[0]) : 1;
  if (!(e.pal > 0)) ((e.palT = 0), (e.palD = 0));
  if (d * e.palK >= e.palD) ((e.palD = d * e.palK), (e.palW = w));
  e.pal = Math.max(e.pal || 0, s);
}
// Trafienie żarem: podpala cel, a na drodze „Iskry” także stwory obok
function pieTraf(e, w) {
  const d = tdStat(w, "ogp"),
    s = pieCzas(w),
    n = tdStat(w, "skok");
  piePal(e, w, d, s);
  if (!n) return;
  for (const o of tdNear(e.x, e.y, PIE_SKOK)
    .filter((q) => q !== e)
    .sort((a, b) => (a.pal > 0) - (b.pal > 0) || Math.hypot(a.x - e.x, a.y - e.y) - Math.hypot(b.x - e.x, b.y - e.y))
    .slice(0, n)) {
    piePal(o, w, d, s);
    TD.rings.push({ k: "iskra", x: e.x, y: e.y - 6, x2: o.x, y2: o.y - 6, t: 0, max: 0.3 });
  }
}
// co krok w czasie fali: płomienie i kruszenie
function zyTick(dt) {
  for (const e of TD.enemies) {
    if (e.kruT > 0) e.kruT -= dt;
    if (!(e.pal > 0) || e.hp <= 0) continue;
    e.pal -= dt;
    e.palT += dt;
    if (e.palT < PIE_KROK) continue;
    e.palT -= PIE_KROK;
    TD_WTOR++; // płomienie nie uruchamiają mocy trafienia
    tdHit(e, e.palD * PIE_KROK, true, true, e.palW); // ogień omija pancerz
    TD_WTOR--;
    if (e.hp <= 0) tdMocPop(e, e.palW); // „Fajerwerk” działa też od ognia
    if (e.hp <= 0 && drzW(e.palW, "ogn2")) {
      const o = tdNear(e.x, e.y, 90).filter((q) => q !== e && !(q.pal > 0))[0];
      if (o) (piePal(o, e.palW, e.palD, 2), TD.rings.push({ k: "iskra", x: e.x, y: e.y - 6, x2: o.x, y2: o.y - 6, t: 0, max: 0.3 }));
    }
  }
  // „Wielki piec” (33d)
  if (tdDrz("ogn4") && Math.floor(TD.falT / 12) > Math.floor((TD.falT - dt) / 12)) {
    const w = TD.towers.filter((q) => drzRod(q, "ogn")).sort((a, b) => tdStat(b, "ogp") - tdStat(a, "ogp"))[0];
    if (!w) return;
    for (const e of TD.enemies) piePal(e, w, tdStat(w, "ogp"), 2);
    TD.rings.push({ k: "gust", x: w.x, y: w.y - 12, r: 200, t: 0, max: 0.7 });
    tdSfx("pie");
  }
}

// ---------- zapowiedź ----------
const TD_ZYW = { open: false, wid: "kolo" }; // wid – widok: „kolo” (co bije co) albo „tabela”
// Najmocniejsze i najsłabsze żywioły wież na żywioł stwora z
const zyLista = (m) => TD_TORD.filter((k) => ZY_W[k] === m);
// Wieże żywiołu m słowami: jedna albo dwie z nazwy, cztery – „wieże wody”
const zyWieze = (m) => (zyLista(m).length > 2 ? ["wieże " + ZY[m].d] : zyLista(m).map((k) => TD_TOWERS[k].n));
const zyLaczZ = (a) => (a.length > 1 ? a.slice(0, -1).join(", ") + " i " + a[a.length - 1] : a[0]);
// woła updateTD: nowa przerwa → napis, za pierwszym razem okienko
function zyZapowiedz(dt) {
  if (TD.mode !== "build") return;
  if (TD.zyP !== TD.wave) {
    TD.zyP = TD.wave;
    TD.zyB = TD.wave + 1 >= ZYS.od ? 8 : 0;
  }
  if (!(TD.zyB > 0) || TD.msg || TD.menu || TD.merge || kartCzeka()) return;
  try {
    if (TD_TIPS && !localStorage.getItem("lbd_zyw")) return zyOkno();
  } catch (err) {}
  TD.zyB -= dt;
}
function zyOkno(wid) {
  TD_ZYW.open = true;
  TD_ZYW.wid = wid || "kolo";
  TD.menu = TD.merge = null;
  try {
    localStorage.setItem("lbd_zyw", "1");
  } catch (err) {}
  tdSfx("tap");
}
function zyZamknij() {
  TD_ZYW.open = false;
  tdSfx("tap");
}

// ---------- role wież (prośba użytkowniczki 26.12.2026: „za mało wież bijących, za dużo wspierających”) ----------
// Znaczek w menu budowy i z podpisem na karcie wieży (rolaIko, rolaPlak w 28za). Wspiera – każda z premią „haste” i Deszczowa; nową wieżę, która głównie trzyma stwory, dopisz do ROLA_SP
const ROLA_SP = ["wia", "kul", "gal", "mag", "kre", "ban", "lod", "cyk", "fon", "pia"];
const ROLE = { bije: ["Bije", "#D9692B"], spow: ["Spowalnia", "#3E8FD8"], wsp: ["Wspiera", "#3FA574"] };
const rolaW = (k) => (TD_TOWERS[k].haste || k === "des" ? "wsp" : ROLA_SP.includes(k) ? "spow" : "bije");
