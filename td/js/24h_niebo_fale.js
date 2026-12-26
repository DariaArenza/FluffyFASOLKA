// 24h_niebo_fale.js — Little Bean Defense: skład fal 1–20 (tdWave), fale specjalne (TD_THEMES), bossowie (tdBossCount, tdCrowdBoss) i premia za falę (tdWaveBonus).
// Mapy – 24b, zdrowie stworów – 24, fale 21–100 – 33, ściskanie fali w czasie – 34.
// Prosty, powtarzalny generator liczb losowych (dekoracje i kolejność fal są zawsze takie same)
function tdRng(t) {
  let l = t >>> 0 || 1;
  return () => ((l = (1664525 * l + 1013904223) >>> 0), l / 4294967296);
}
// first: [od której fali Chmuraki, Kryształowe ptaki, Porywacze, Duchy chmur] (Latawce są od 1. fali)
// mid: [[fala, boss]] – bossowie w środku mapy; final: bossowie ostatniej fali.
// Co 5. fala jest specjalna (TD_THEMES): więcej stworów jednego rodzaju.
// Pole mapy themes – własna kolejność (numery z TD_THEMES); bez pola lecą po kolei cztery pierwsze.
// extra: { stwór: od której fali } albo { stwór: [od której fali, co ile fal o jedną grupę więcej] }
// Żywioł mapy (użytkowniczka, 26.12.2026): każda mapa ma przewagę stworów, na które mocny jest inny żywioł wież.
// ile: { rodzaj grupy: razy ile grup } – działa w falach 1–20 i 21–100 (33); obok – kto idzie w grupach zamiast Chmuraka (przy Parasolniku, Porywaczu, Ślimaku i Duchu)
const TD_THEMES = ["Stado latawców!", "Kryształowa fala!", "Porywisty wiatr!", "Mgła!", "Taniec iskierek!", "Ślimaki w mgiełce!", "Zajęcze harce!"],
  TD_THEMES0 = [0, 1, 2, 3];
// Fala n (0..N-1) poziomu L → lista [rodzaj, odstęp w s przed pojawieniem się]; out.theme – nazwa fali specjalnej
// Ilu bossów leci w fali w (licząc od 1): od TD_BOSS_FROM co TD_BOSS_EVERY fal, za każdym razem o jednego więcej (do TD_BOSS_MAX).
// Na końcu mapy (ostatnie TD_BOSS_END fal przed ostatnią) bossowie lecą w każdej fali: o jednego mniej niż w ostatniej fali z bossami.
// Ostatnia fala ma swoich bossów (final) i dodatkowych słabszych (TD_BOSS_FINAL), więc tu się nie liczy.
const TD_BOSS_FROM = 10,
  TD_BOSS_EVERY = 3,
  TD_BOSS_MAX = 4, // najwyżej tylu bossów naraz
  TD_BOSS_END = 5, // tyle fal przed ostatnią to „finał” – bossowie w każdej fali
  TD_BOSS_FINAL = [1, 2, 2, 3, 3], // dodatkowi (słabsi) bossowie w ostatniej fali każdej mapy
  TD_BOSS_WEAK = 0.55, // dodatkowi bossowie (drugi i kolejni w fali) mają tyle zdrowia co pełny boss
  // od TD_CROWD_FROM fali (bez ostatniej) słabsi bossowie lecą też w tłumie zwykłych stworów:
  // 1 + co TD_CROWD_EVERY fal jeszcze jeden, najwyżej TD_CROWD_MAX, każdy z TD_CROWD_HP zdrowia pełnego bossa
  TD_CROWD_FROM = 20,
  TD_CROWD_EVERY = 6,
  TD_CROWD_MAX = 3,
  TD_CROWD_HP = 0.45;
function tdCrowdBoss(L, w) {
  return w >= TD_CROWD_FROM && w < L.waves ? Math.min(TD_CROWD_MAX, 1 + Math.floor((w - TD_CROWD_FROM) / TD_CROWD_EVERY)) : 0;
}
// Premia za falę: do połowy mapy +6 za każdą falę, potem tylko +2
function tdWaveBonus(L, w) {
  const h = Math.floor(L.waves / 2);
  return 25 + 6 * Math.min(w, h) + 2 * Math.max(0, w - h);
}
function tdBossCount(L, w) {
  if (w < TD_BOSS_FROM || w === L.waves) return 0;
  const n = Math.floor((w - TD_BOSS_FROM) / TD_BOSS_EVERY) + 1; // bossowie ostatniej (lub tej) fali z bossami
  if ((w - TD_BOSS_FROM) % TD_BOSS_EVERY === 0) return Math.min(TD_BOSS_MAX, n);
  return w >= L.waves - TD_BOSS_END && w < L.waves ? Math.max(1, Math.min(TD_BOSS_MAX, n) - 1) : 0;
}
function tdWave(L, n) {
  if (n >= L.waves) return tdWaveFar(L, n + 1); // fale 21–100 i dalej (33)
  const w = n + 1,
    li = Math.min(2, L.diff - 1),
    last = w === L.waves,
    groups = [],
    F = L.first,
    B = L.boss || "boss", // boss tej mapy
    X = L.extra || {}, // nowe stwory: od której fali
    xn = (k, step) => (Array.isArray(X[k]) ? cnt(X[k][0], X[k][1], 0) : cnt(X[k], step, 0)),
    // po 12. fali liczba stworów rośnie wolniej (za to mają więcej zdrowia – tdHpMul)
    ew = w <= 12 ? w : 12 + (w - 12) * 0.3,
    ile = L.ile || {},
    ob = L.obok || "chm",
    // ile grup rodzaju k po uwzględnieniu żywiołu mapy; rodzaj, który już chodzi, nie znika całkiem
    gr = (k, n) => (n && ile[k] ? Math.max(1, Math.round(n * ile[k])) : n),
    cnt = (from, step, extra) => (from && w >= from ? Math.max(1, Math.floor((ew - from) / step) + 1) + extra : 0),
    TH = L.themes || TD_THEMES0,
    theme = w % 5 === 0 && !last ? TH[(w / 5 - 1) % TH.length] : -1,
    latG = 1 + Math.floor(ew / 2),
    latN = 5 + (w > 4 ? li + 1 : 0),
    // stado: n sztuk rodzaju t, pierwsza po a s, następne co b s
    flock = (t, n, a, b) => Array.from({ length: n }, (l, e) => [t, 0 === e ? a : b]);
  for (let t = gr("lat", latG); t > 0; t--) groups.push(flock("lat", latN, 1.3, 0.3));
  for (let t = gr("chm", cnt(F[0], 2, w > 5 ? li + 1 : 0)); t > 0; t--) groups.push([["chm", 1.3]]);
  for (let t = gr("kpt", cnt(F[1], 2, 0)); t > 0; t--) groups.push(flock("kpt", 2 + (w > 9 ? 1 : 0), 1.3, 0.7));
  // Porywacz leci w środku grupy, którą przyspiesza
  for (let t = gr("por", cnt(F[2], 3, 0)); t > 0; t--)
    groups.push([
      [ob, 1.2],
      ["por", 0.5],
      ["lat", 0.4],
      ["lat", 0.3],
      ["lat", 0.3],
    ]);
  for (let t = gr("duch", cnt(F[3], 3, li)); t > 0; t--) groups.push([["duch", 1.7]]);
  for (let t = gr("bal", xn("bal", 4)); t > 0; t--) groups.push([["bal", 1.4]]);
  for (let t = gr("zaj", xn("zaj", 4)); t > 0; t--) groups.push(flock("zaj", 2, 1.2, 0.6));
  // Parasolnik idzie przed owieczkami, które osłania
  for (let t = gr("par", xn("par", 5)); t > 0; t--)
    groups.push([
      ["par", 1.2],
      [ob, 0.5],
      [ob, 0.8],
    ]);
  for (let t = gr("sli", xn("sli", 6)); t > 0; t--)
    groups.push([
      ["sli", 1.6],
      [ob, 0.9],
    ]);
  for (let t = gr("isk", xn("isk", 4)); t > 0; t--) groups.push(flock("isk", 2, 1.2, 0.35));
  // od 20. fali słabsi bossowie lecą w tłumie (tasowani razem z grupami)
  for (let t = tdCrowdBoss(L, w); t > 0; t--) groups.push([[B, 1.6, TD_CROWD_HP]]);
  // fala specjalna: dodatkowe grupy jednego rodzaju
  const more = (k, n, f) => {
    for (let t = 0; t < n; t++) groups.push(f());
  };
  if (theme === 0) more("lat", 4 + li, () => flock("lat", latN + 3, 1, 0.22));
  else if (theme === 1) more("kpt", 3 + li, () => flock("kpt", 3, 1.1, 0.5));
  else if (theme === 2)
    more("por", 3 + li, () => [
      ["por", 1],
      ["kpt", 0.4],
      ["lat", 0.3],
      ["lat", 0.3],
      ["lat", 0.3],
      ["lat", 0.3],
    ]);
  else if (theme === 3)
    more("duch", 2 + li, () => [
      ["duch", 1.4],
      [ob, 0.7],
    ]);
  else if (theme === 4) more("isk", 3 + li, () => flock("isk", 2, 1, 0.35));
  else if (theme === 5)
    more("sli", 2 + li, () => [
      ["sli", 1.5],
      ["lat", 0.5],
      ["lat", 0.3],
      ["lat", 0.3],
    ]);
  else if (theme === 6) more("zaj", 5 + li, () => flock("zaj", 3, 1, 0.45));
  const r = tdRng(97 * (n + 1) + L.seed);
  for (let t = groups.length - 1; t > 0; t--) {
    const l = Math.floor(r() * (t + 1));
    [groups[t], groups[l]] = [groups[l], groups[t]];
  }
  const out = [];
  for (const t of groups) out.push(...t.map((e) => e.slice()));
  // boss w środku mapy leci na końcu swojej fali, z Porywaczem
  const mid = (L.mid || []).find((m) => m[0] === w);
  if (mid) out.push([mid[1], 2.5], ["por", 0.6]);
  // od 10. fali co 3 fale (10, 13, 16…) bossowie – za każdym razem o jednego więcej (boss środka mapy się wlicza)
  const bossN = tdBossCount(L, w),
    bossAdd = bossN - (mid ? 1 : 0);
  // pierwszy boss fali jest pełny, każdy kolejny słabszy (TD_BOSS_WEAK zdrowia)
  for (let i = 0; i < bossAdd; i++) out.push(i || mid ? [B, 3.2, TD_BOSS_WEAK] : [B, 2.5], ["por", 0.6]);
  if (last) {
    (L.final || [B]).forEach((b, i) => out.push([b, i ? 4 : 2.5], ["por", 0.6]));
    // finał: dodatkowi, słabsi bossowie lecą jeszcze za głównymi
    for (let i = 0; i < (TD_BOSS_FINAL[L.diff - 1] || 1); i++) out.push([B, 3.2, TD_BOSS_WEAK], ["por", 0.6]);
    if (li > 0) out.push(["duch", 1.5], ["kpt", 1], ["chm", 1]);
  }
  // na późnych falach stwory idą gęściej (fala nie ciągnie się w nieskończoność)
  const tight = Math.max(0.6, 1 - 0.012 * n);
  for (const e of out) e[1] *= tight;
  out.length && (out[0][1] = 0.6);
  const crowd = tdCrowdBoss(L, w);
  out.theme =
    !bossN && !mid && crowd && theme < 0
      ? crowd > 1
        ? `Bossowie w tłumie: ${crowd}!`
        : "Boss w tłumie!"
      : bossN > 1
        ? `Bossowie: ${bossN + crowd}!`
        : mid
          ? "Boss: " + TD_EN[mid[1]].n + "!"
          : bossN
            ? "Boss: " + TD_EN[B].n + "!"
            : theme >= 0
              ? TD_THEMES[theme]
              : "";
  return out;
}
