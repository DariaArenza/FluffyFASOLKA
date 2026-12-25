// 24j_niebo_zywioly.js — Little Bean Defense: żywioły (uwaga testerów 25.12.2026: „za proste, wieże biją tym samym”) i ogień Piecyka.
// Fala ma żywioł (zyFala – wynika z mapy i numeru fali, więc wczytanie gry go nie zmienia), stwory biorą go z fali (e.zy).
// Wieża ma jeden żywioł, połączona – oba swoich składników i liczy się lepszy (zyMoc). Bossowie do 20. fali i Nocny Smok są bez żywiołu.
// Woła: tdFoeNew (25c) – zyDaj, tdHit (25c) – zyTraf, tdSkyFire (24c) – zyWiatr i zyWiatrQ, tdSim (25) – zyTick, updateTD (25b) – zyZapowiedz,
// rysunki – 26b (zyStwor, zyPierscien), 26c (zyMenu, zyBaner, zyOknoDraw), 26d (zyPasek), 26g (zyPrzyFali).
// slab – żywioły wież mocnych na tego stwora, odp – na które jest odporny
const ZY = {
  ogien: { n: "ogień", d: "ognia", N: "Ogień", slab: ["lod", "woda"], odp: ["ogien"], c: "#F0587A", cl: "#FFD9E0" },
  woda: { n: "woda", d: "wody", N: "Woda", slab: ["grom"], odp: ["lod", "woda"], c: "#3E95E0", cl: "#D6EBFF" },
  ziemia: { n: "ziemia", d: "ziemi", N: "Ziemia", slab: ["wiatr"], odp: ["grom", "ziemia"], c: "#A0704A", cl: "#F3E2CF" },
  lod: { n: "lód", d: "lodu", N: "Lód", slab: ["ogien"], odp: ["wiatr"], c: "#4DBBE6", cl: "#D9F4FD" },
  // powietrze (dodane 25.12.2026, „zapomnieliśmy o tym żywiole”); klucz „wiatr” jest wspólny dla stworów i wież
  wiatr: { n: "powietrze", d: "powietrza", N: "Powietrze", slab: ["grom", "ziemia"], odp: ["wiatr"], c: "#3DB39A", cl: "#D8F5EC" },
  // tylko wieże
  grom: { n: "grom", d: "gromu", N: "Grom", c: "#E3A81C", cl: "#FFF1C2" },
};
const ZY_ST = ["ogien", "woda", "ziemia", "lod", "wiatr"]; // żywioły stworów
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
  roz: "ziemia",
  moz: "ziemia",
  muc: "ziemia",
  kre: "ziemia",
  kul: "lod",
  gal: "lod",
  blw: "lod",
  ste: "wiatr",
  dzw: "wiatr",
  mag: "grom",
  slo: "grom",
  cew: "grom",
};
let ZYS = {
  mocno: 1.5, // cios w słaby punkt
  slabo: 0.5, // cios w odpornego
  od: 4, // pierwsza fala z żywiołem, potem co druga, a po 20. każda
  dwa: 41, // od tej fali dwa żywioły naraz
  kru: 0.3, // stwór ziemi trafiony wiatrem kruszy się: o tyle więcej obrażeń od wszystkich wież…
  kruT: 3, // …przez tyle s
};
// Żywioły wieży k: [], [jeden] albo [dwa]
const ZY_PAM = {};
const zyW = (k) => ZY_PAM[k] || (ZY_PAM[k] = [...new Set((TD_TOWERS[k].mut ? tdMixFrom(k) : [k]).map((q) => ZY_W[q]).filter(Boolean))]);
// 1 – wieża k jest mocna na żywioł z, -1 – słaba, 0 – zwyczajnie
const zyMoc = (k, z) => zyMocL(zyW(k), z);
// l – lista żywiołów; wieża na mapie: zyWM(w), razem z farbą kupca (38)
function zyMocL(l, z) {
  if (!z) return 0;
  return ZY[z].slab.some((q) => l.includes(q)) ? 1 : l.length && l.every((q) => ZY[z].odp.includes(q)) ? -1 : 0;
}
// To samo dla całej fali (jeden albo dwa żywioły)
const zyOcena = (k, zz) => Math.sign(zz.reduce((s, z) => s + zyMoc(k, z), 0));
// Żywioły fali w (od 1): każda piątka fal z żywiołem ma wszystkie pięć, w kolejności zależnej od mapy
function zyKolej(L, i) {
  if (L.zyK && i < L.zyK.length) return L.zyK[i]; // mapa z ustaloną kolejnością pierwszych 20 fal (Ogród)
  const talia = (q) => {
    const r = tdRng(104729 * (q + 1) + 7919 * (TD_LEVELS.indexOf(L) + 1)), // seed mapy się powtarza, numer nie
      a = ZY_ST.slice();
    for (let t = 0; t < 4; t++) r(); // pierwsze losy z podobnych ziaren są prawie takie same
    for (let t = a.length - 1; t > 0; t--) {
      const l = Math.floor(r() * (t + 1));
      [a[t], a[l]] = [a[l], a[t]];
    }
    return a;
  };
  return talia(Math.floor(i / ZY_ST.length))[i % ZY_ST.length];
}
function zyFala(L, w) {
  if (L === TD.L && w === TD.drogW && TD.drogZ) return [TD.drogZ]; // „Fałszywy drogowskaz” kupca (38)
  if (w < ZYS.od || (w <= L.waves && (w - ZYS.od) % 2)) return [];
  const pocz = Math.floor((L.waves - ZYS.od) / 2) + 1,
    i = w <= L.waves ? (w - ZYS.od) / 2 : pocz + w - L.waves - 1,
    a = zyKolej(L, i);
  if (w < ZYS.dwa) return [a];
  const b = zyKolej(L, i + 2);
  return b === a ? [a, ZY_ST[(ZY_ST.indexOf(a) + 1) % ZY_ST.length]] : [a, b];
}
// Fala, na którą gracz się szykuje (w przerwie następna, w czasie fali – ta)
const zyTeraz = () => (TD.L ? zyFala(TD.L, TD.mode === "wave" ? TD.wave : TD.wave + 1) : []);
function zyDaj(e) {
  const b = TD_EN[e.t].boss,
    l = (b && TD.wave <= TD.L.waves) || e.t === "smo" ? [] : zyFala(TD.L, TD.wave);
  if (l.length) e.zy = l[(TD.zyN = (TD.zyN || 0) + 1) % l.length];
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
const TD_ZYW = { open: false };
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
    TD.zyB = zyTeraz().length ? 8 : 0;
  }
  if (!(TD.zyB > 0) || TD.msg || TD.menu || TD.merge || kartCzeka()) return;
  try {
    if (TD_TIPS && !localStorage.getItem("lbd_zyw")) return zyOkno();
  } catch (err) {}
  TD.zyB -= dt;
}
function zyOkno() {
  TD_ZYW.open = true;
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
