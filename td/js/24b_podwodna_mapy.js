// 24b_podwodna_mapy.js — Little Bean Defense, dane cz. 2: mapy (TD_LEVELS; stare podwodne mapy usunięte 6.12.2026 – są w historii gita), czapki-nagrody (TD_HATS), fale (tdWave, TD_THEMES,
// bossowie tdBossCount/tdCrowdBoss, premia tdWaveBonus) i zapis postępu TDS. Cz. 1 (paleta, wieże, wrogowie) – 24_podwodna_dane.js.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Trasy: punkty [x, y, rodzaj odcinka od poprzedniego punktu]
// "" zwykła droga, "s" schody między piętrami, "b" wodospad (szybko), "+" prąd z biegiem (szybciej), "-" prąd pod prąd (wolniej)
const TD_LEVELS = [
  // Podniebne Królestwo – STARA mapa 1, ukryta: widać ją tylko pod td/index.html?stara1, normalnie zastępuje ją „Wietrzna łąka” (28v),
  // która bierze stąd fale, monety i życia – nie kasować (plan docs/td_podniebne_krolestwo.md, wzór docs/ref_podniebne/mapa_wzor.webp).
  // Mapa 960×540 przesuwana palcem, własny wygląd nieba (look: "sky" – pliki 28_niebo_*). Trasa z zaokrąglonymi rogami
  // i dwoma zawijasami (skyPath w 24a): wejście po lewej → schody w górę → górny poziom (zawijas 1) → wodospad w dół →
  // środkowy poziom w lewo (wiatr „+”, chmura „-”) → schody w dół → dolny poziom (zawijas 2) → baza w prawym dolnym rogu.
  {
    id: "niebo1",
    name: "Podniebne wyspy",
    sub: "Łatwa · zawijasy i wodospad, 20 fal",
    w: 960,
    h: 540,
    look: "sky",
    thumb: [0.86, 0.2, 0.42], // wycinek obrazu tła na karcie wyboru (altana, sakura, wodospad) – tdLevelEmblem w 26c
    diff: 1,
    waves: 20,
    hpMul: 2.0,
    hpq: 0.045, // zdrowie rośnie szybciej po 9. fali (symulacja 22.12.2026)
    bossMul: 0.6,
    coins: 170,
    lives: 20,
    perWave: 1,
    winBonus: 5,
    mid: [],
    final: ["boss"],
    extra: { bal: 7, zaj: 11 }, // nowe stwory (24.12.2026)
    first: [2, 4, 6, 9],
    A: skyPath([
      [30, 290],
      [140, 290, ""],
      [140, 150, "s"],
      [260, 150, ""],
      ["loop", 36, 40, 1, ""], // zawijas 1 (krąg pod wieżę w środku: 300,59)
      [700, 150, ""],
      [700, 128, ""], // zygzak – droga przeskakuje o szerokość płyty
      [820, 128, ""],
      [820, 290, "b"], // wodospad
      [760, 290, ""],
      [560, 290, "+"], // z wiatrem – szybciej
      [480, 290, ""],
      [380, 290, "-"], // gęsta chmura – wolniej
      [300, 290, ""],
      [300, 460, "s"],
      [520, 460, ""],
      ["loop", 36, 40, 1, ""], // zawijas 2 (krąg w środku: 560,369)
      [680, 460, ""],
      [680, 440, ""], // zygzak
      [860, 440, ""],
    ]),
    gate: [30, 290],
    base: [896, 440],
    mouse: [940, 444],
    pads: [
      skyLoopHole([260, 150], [1, 0], 36, 40, 1), // w zawijasie 1
      skyLoopHole([520, 460], [1, 0], 36, 40, 1), // w zawijasie 2
      // wysepki między górnym a środkowym poziomem
      [240, 220],
      [420, 220],
      [580, 220],
      [720, 220],
      [905, 220],
      // wysepki między środkowym a dolnym
      [205, 398],
      [400, 382],
      [705, 382],
      [830, 382],
    ],
    // wyspy (28b): g – kształty wierzchu: ["r", x, y, szer, wys] zaokrąglony prostokąt, ["e", x, y, rx, ry] elipsa;
    // face – wysokość ściany skały, cone – długość skalnych sopli pod spodem. Wysepki pod kręgi poza wyspami dokłada 28b.
    sky: {
      // kilka osobnych wysp różnej wielkości i kształtu (droga przechodzi nad przerwami po kamiennych przęsłach – 28c);
      // pal: 1 – trochę cieplejsza trawa
      isles: [
        { g: [["r", 100, 122, 250, 58], ["e", 300, 72, 70, 68], ["e", 190, 176, 46, 12]], face: 24, cone: 58 },
        { g: [["r", 404, 128, 196, 48], ["e", 480, 130, 52, 16], ["e", 560, 170, 40, 12]], face: 20, cone: 42, pal: 1 },
        { g: [["r", 652, 110, 220, 70], ["e", 712, 176, 44, 12], ["e", 830, 122, 48, 18]], face: 27, cone: 64 },
        { g: [["r", -60, 258, 236, 62], ["e", 60, 316, 60, 12]], face: 22, cone: 46, pal: 1 },
        { g: [["r", 268, 262, 220, 56], ["e", 330, 314, 50, 12]], face: 22, cone: 48 },
        { g: [["r", 552, 266, 316, 50], ["e", 700, 268, 70, 16], ["e", 800, 312, 52, 12]], face: 19, cone: 52, pal: 1 },
        { g: [["r", 268, 436, 186, 52], ["e", 330, 484, 46, 10]], face: 22, cone: 42, pal: 1 },
        { g: [["r", 496, 438, 250, 48], ["e", 560, 382, 70, 68]], face: 24, cone: 54 },
        { g: [["r", 792, 428, 240, 64], ["e", 905, 430, 60, 18]], face: 27, cone: 46, pal: 1 },
        // wysepki ozdobne bez drogi (krok 3C): D – altana u góry, J – ruiny w lewym dolnym rogu, obok malutka z flagą
        { g: [["e", 602, 78, 48, 13], ["e", 572, 75, 16, 8]], face: 12, cone: 30, pal: 1 },
        { g: [["e", 92, 462, 66, 15], ["e", 140, 466, 20, 9]], face: 14, cone: 36 },
        { g: [["e", 186, 486, 18, 7]], face: 9, cone: 20, pal: 1 },
      ],
      // kostka brukowa na drodze (28c – skySlabs): koła [x, y, promień] – oba zawijasy (droga kręci i krzyżuje się sama ze sobą)
      cobble: [
        [300, 76, 66],
        [560, 386, 66],
      ],
      // ozdoby (28e, 28f): t – rodzaj, x, y – punkt na ziemi, s – wariacja wielkości, v – wariant, m – lustro, L: 1 – przed drogą.
      // Sceny wg planu kompozycji (docs/td_podniebne_krolestwo.md, krok 3C). Kolejność = od tyłu do przodu.
      deco: [
        // A – brama wejścia: krzaki za łukiem, łubiny z lewej, stokrotki z prawej przed bramą
        { t: "bush", x: 16, y: 268, s: 0.8, v: 1 },
        { t: "bush", x: 48, y: 266, s: 0.9 },
        { t: "lupin", x: 6, y: 274, s: 0.9 },
        { t: "bush", x: 96, y: 267, s: 0.6, v: 3 },
        { t: "daisies", x: 72, y: 272, s: 0.8 },
        { t: "daisies", x: 58, y: 316, s: 0.9, L: 1 },
        { t: "daisies", x: 104, y: 313, s: 0.7, v: 1, L: 1 },
        // B – wyspa z zawijasem 1: duża sakura po lewej od pętli, wiatraczek na lewym brzegu, łubiny przy krawędzi.
        // Sakura, krzak i łubiny przy pętli – L: 1 (przed drogą): stoją bliżej niż ukos pętli za nimi, więc korona zasłania drogę
        { t: "bush", x: 172, y: 130, s: 0.7 },
        { t: "bush", x: 244, y: 131, s: 0.75, v: 1, L: 1 },
        { t: "sakura", x: 208, y: 133, s: 1.25, L: 1 },
        { t: "lupin", x: 236, y: 134, s: 0.75, v: 2, L: 1 },
        { t: "pinwheel", x: 110, y: 132, s: 0.9 },
        { t: "lupin", x: 116, y: 170, s: 0.8 },
        { t: "daisies", x: 190, y: 178, s: 0.8, L: 1 },
        // I – baza: kępy kryształów za łukiem (pasują do kryształowej bazy, przysłaniają kopułę z obrazu tła)
        { t: "crystals", x: 878, y: 415, s: 0.8 },
        { t: "crystals", x: 918, y: 413, s: 1, m: 1 },
        // I – baza: krzaki za łukiem, kryształki po bokach, łubiny z prawej, stokrotki z przodu
        { t: "bush", x: 858, y: 421, s: 0.75, v: 3 },
        { t: "bush", x: 938, y: 420, s: 0.8, v: 1 },
        { t: "lupin", x: 954, y: 426, s: 0.85, v: 2 },
        { t: "crystals", x: 838, y: 484, s: 0.5, L: 1 },
        { t: "daisies", x: 870, y: 478, s: 0.9, L: 1 },
        { t: "daisies", x: 912, y: 482, s: 0.8, v: 1, L: 1 },
        { t: "crystals", x: 946, y: 478, s: 0.55, m: 1, L: 1 },
        // C – górna środkowa wyspa: krzaki z tyłu, ruiny dwóch łuków za drogą, stokrotki u stóp
        { t: "bush", x: 440, y: 129, s: 0.7, v: 1 },
        { t: "bush", x: 522, y: 128, s: 0.75, v: 3 },
        { t: "ruin0", x: 482, y: 131 },
        { t: "daisies", x: 452, y: 133, s: 0.7 },
        { t: "daisies", x: 512, y: 134, s: 0.75, v: 1 },
        // F – wyspa z wiatrem: 2 wiatraczki i chorągiewki za drogą (między wysepkami kręgów), kępy trawy pod drogą;
        // wiatraczki kręcą się, chorągiewki powiewają (dyn: 1 – rysowane co klatkę, przy CALM stoją)
        { t: "flag", x: 622, y: 271, s: 0.85, v: 1, dyn: 1 },
        { t: "pinwheel", x: 652, y: 272, s: 0.72, v: 1, dyn: 1 },
        { t: "flag", x: 688, y: 266, s: 0.9, v: 2, dyn: 1 },
        { t: "pinwheel", x: 776, y: 272, s: 0.77, v: 3, dyn: 1 },
        { t: "flag", x: 756, y: 270, s: 0.8, v: 3, dyn: 1 },
        { t: "grass", x: 590, y: 311, s: 1.5, L: 1 },
        { t: "grass", x: 648, y: 314, s: 1.5, v: 1, L: 1 },
        { t: "grass", x: 722, y: 312, s: 1.5, L: 1 },
        { t: "grass", x: 794, y: 318, s: 1.5, v: 1, L: 1 },
        // G – zakręt schodów (dolna lewa wyspa): krzak i łubiny przy pionowej drodze (przed jej wyższą częścią)
        { t: "bush", x: 330, y: 443, s: 0.7, v: 3, L: 1 },
        { t: "lupin", x: 352, y: 444, s: 0.85, L: 1 },
        // H – zawijas 2: mała sakura z lewej strony pętli (przed ukosem za nią), stokrotki pod drogą
        { t: "sakura", x: 506, y: 443, s: 0.75, v: 1, L: 1 },
        { t: "daisies", x: 604, y: 481, s: 0.8, L: 1 },
        { t: "daisies", x: 702, y: 480, s: 0.7, v: 1, L: 1 },
        // D – wysepka ozdobna u góry (bez drogi): altana z kopułą i żółta flaga
        { t: "bush", x: 572, y: 70, s: 0.6, v: 1 },
        { t: "gazebo", x: 600, y: 74, s: 0.62 },
        { t: "flag", x: 632, y: 78, s: 0.7, v: 2 },
        { t: "daisies", x: 582, y: 86, s: 0.6, v: 1 },
        // E – lewy górny róg nieba: balon (kołysze się – dyn)
        { t: "balloon", x: 46, y: 66, s: 0.75, dyn: 1 },
        // J – lewy dolny róg: wysepka z ruinami łuków i krzakiem, obok malutka wysepka z żółtą flagą
        { t: "bush", x: 58, y: 452, s: 0.65, v: 3 },
        { t: "ruin0", x: 92, y: 458, s: 0.7 },
        { t: "bush", x: 128, y: 462, s: 0.55 },
        { t: "daisies", x: 80, y: 470, s: 0.6 },
        { t: "flag", x: 186, y: 484, s: 0.65, v: 1 },
        { t: "bush", x: 38, y: 463, s: 0.5, v: 1 },
        { t: "grass", x: 56, y: 474, s: 1.4 },
        { t: "grass", x: 148, y: 472, s: 1.4, v: 1 },
        { t: "daisies", x: 140, y: 466, s: 0.5, v: 1 },
        // K – prawa górna wyspa (przy wodospadzie): łubiny i krzak za zakrętem drogi, z przodu krzak i stokrotki
        { t: "lupin", x: 662, y: 134, s: 0.75, v: 2 },
        { t: "bush", x: 680, y: 135, s: 0.55, v: 3, L: 1 },
        { t: "bush", x: 856, y: 150, s: 0.6, v: 1 },
        { t: "daisies", x: 734, y: 171, s: 0.7, L: 1 },
        { t: "bush", x: 764, y: 175, s: 0.6, L: 1 },
        { t: "daisies", x: 794, y: 174, s: 0.6, v: 1, L: 1 },
      ],
    },
    seed: 11,
  },
  TD_MAPA2, // mapa 2 (24d, widok 3/4)
];
// Nagrody-czapki: [poziom, warunek] – "win" pierwsza wygrana, "perf" wygrana bez utraty życia
const TD_HATS = [
  { lv: 0, k: "win", id: "rozgwiazda" },
];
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
const TD_THEMES = ["Stado latawców!", "Kryształowa fala!", "Porywisty wiatr!", "Mgła!", "Taniec iskierek!", "Ślimaki w mgiełce!"],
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
  if (w > L.waves) return Math.min(TD_CROWD_MAX, Math.floor((w - L.waves) / 10));
  return w >= TD_CROWD_FROM && w < L.waves ? Math.min(TD_CROWD_MAX, 1 + Math.floor((w - TD_CROWD_FROM) / TD_CROWD_EVERY)) : 0;
}
// Premia za falę: do połowy mapy +6 za każdą falę, potem tylko +2
function tdWaveBonus(L, w) {
  const h = Math.floor(L.waves / 2);
  return 25 + 6 * Math.min(w, h) + 2 * Math.max(0, w - h);
}
function tdBossCount(L, w) {
  if (w < TD_BOSS_FROM || w === L.waves) return 0;
  if (w > L.waves) return (w - L.waves) % 3 ? 0 : Math.min(TD_BOSS_MAX, 1 + Math.floor((w - L.waves) / 7)); // bez końca: co 3 fale, z czasem więcej
  const n = Math.floor((w - TD_BOSS_FROM) / TD_BOSS_EVERY) + 1; // bossowie ostatniej (lub tej) fali z bossami
  if ((w - TD_BOSS_FROM) % TD_BOSS_EVERY === 0) return Math.min(TD_BOSS_MAX, n);
  return w >= L.waves - TD_BOSS_END && w < L.waves ? Math.max(1, Math.min(TD_BOSS_MAX, n) - 1) : 0;
}
function tdWave(L, n) {
  const w = n + 1,
    li = Math.min(2, L.diff - 1),
    last = w === L.waves,
    groups = [],
    F = L.first,
    inf = w > L.waves, // gra bez końca: wszystkie stwory, także z innych map
    B = L.boss || "boss", // boss tej mapy
    X = L.extra || {}, // nowe stwory: od której fali
    more1 = inf ? 1 + Math.floor((w - L.waves) / 8) : 0, // bez końca: co falę inny gość, z czasem w większej liczbie
    guest = inf ? ["sli", "isk", "par", "zaj", "bal"][(w - L.waves - 1) % 5] : "",
    xn = (k, step) => (Array.isArray(X[k]) ? cnt(X[k][0], X[k][1], 0) : cnt(X[k], step, 0)) + (guest === k ? more1 : 0),
    // po 12. fali liczba stworów rośnie wolniej (za to mają więcej zdrowia – tdHpMul)
    ew = w <= 12 ? w : 12 + (w - 12) * 0.3,
    cnt = (from, step, extra) => (from && w >= from ? Math.max(1, Math.floor((ew - from) / step) + 1) + extra : 0),
    TH = L.themes || TD_THEMES0,
    theme = w % 5 === 0 && !last ? TH[(w / 5 - 1) % TH.length] : -1,
    latG = 1 + Math.floor(ew / 2),
    latN = 5 + (w > 4 ? li + 1 : 0),
    // stado: n sztuk rodzaju t, pierwsza po a s, następne co b s
    flock = (t, n, a, b) => Array.from({ length: n }, (l, e) => [t, 0 === e ? a : b]);
  for (let t = 0; t < latG; t++) groups.push(flock("lat", latN, 1.3, 0.3));
  for (let t = cnt(F[0], 2, w > 5 ? li + 1 : 0); t > 0; t--) groups.push([["chm", 1.3]]);
  for (let t = cnt(F[1], 2, 0); t > 0; t--) groups.push(flock("kpt", 2 + (w > 9 ? 1 : 0), 1.3, 0.7));
  // Porywacz leci w środku grupy, którą przyspiesza
  for (let t = cnt(F[2], 3, 0); t > 0; t--) groups.push([["chm", 1.2], ["por", 0.5], ["lat", 0.4], ["lat", 0.3], ["lat", 0.3]]);
  for (let t = cnt(F[3], 3, li); t > 0; t--) groups.push([["duch", 1.7]]);
  for (let t = xn("bal", 4); t > 0; t--) groups.push([["bal", 1.4]]);
  for (let t = xn("zaj", 4); t > 0; t--) groups.push(flock("zaj", 2, 1.2, 0.6));
  // Parasolnik idzie przed owieczkami, które osłania
  for (let t = xn("par", 5); t > 0; t--) groups.push([["par", 1.2], ["chm", 0.5], ["chm", 0.8]]);
  for (let t = xn("sli", 6); t > 0; t--) groups.push([["sli", 1.6], ["chm", 0.9]]);
  for (let t = xn("isk", 4); t > 0; t--) groups.push(flock("isk", 2, 1.2, 0.35));
  // od 20. fali słabsi bossowie lecą w tłumie (tasowani razem z grupami)
  for (let t = tdCrowdBoss(L, w); t > 0; t--) groups.push([[B, 1.6, TD_CROWD_HP]]);
  // fala specjalna: dodatkowe grupy jednego rodzaju
  const more = (k, n, f) => {
    for (let t = 0; t < n; t++) groups.push(f());
  };
  if (theme === 0) more("lat", 4 + li, () => flock("lat", latN + 3, 1, 0.22));
  else if (theme === 1) more("kpt", 3 + li, () => flock("kpt", 3, 1.1, 0.5));
  else if (theme === 2) more("por", 3 + li, () => [["por", 1], ["kpt", 0.4], ["lat", 0.3], ["lat", 0.3], ["lat", 0.3], ["lat", 0.3]]);
  else if (theme === 3) more("duch", 2 + li, () => [["duch", 1.4], ["chm", 0.7]]);
  else if (theme === 4) more("isk", 3 + li, () => flock("isk", 2, 1, 0.35));
  else if (theme === 5) more("sli", 2 + li, () => [["sli", 1.5], ["lat", 0.5], ["lat", 0.3], ["lat", 0.3]]);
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
  for (let i = 0; i < bossAdd; i++) out.push(i || mid ? [inf && i % 2 ? (B === "boss" ? "kro" : "boss") : B, 3.2, TD_BOSS_WEAK] : [B, 2.5], ["por", 0.6]);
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
  out.theme = !bossN && !mid && crowd && theme < 0 ? (crowd > 1 ? `Bossowie w tłumie: ${crowd}!` : "Boss w tłumie!") : bossN > 1 ? `Bossowie: ${bossN + crowd}!` : mid ? "Boss: " + TD_EN[mid[1]].n + "!" : bossN ? "Boss: " + TD_EN[B].n + "!" : theme >= 0 ? TD_THEMES[theme] : "";
  return out;
}
// Zapis postępu: unl – ile map odblokowanych, best – najwięcej pokonanych fal, won/perf – wygrane / bez straty życia, stars – gwiazdki (1–3), inf – najdalsza fala w grze bez końca
let TDS = { unl: 1, best: [0, 0, 0, 0, 0, 0], won: [0, 0, 0, 0, 0, 0], perf: [0, 0, 0, 0, 0, 0], stars: [0, 0, 0, 0, 0, 0], inf: [0, 0, 0, 0, 0, 0] };
try {
  const t = JSON.parse(localStorage.getItem("lbd_td") || "null");
  t && t.best && (TDS = Object.assign(TDS, t));
} catch (t) {}
TDS.won.forEach((w, i) => (TDS.stars[i] = Math.max(TDS.stars[i] || 0, w ? (TDS.perf[i] ? 3 : 1) : 0))); // wygrane sprzed gwiazdek
// Wygrana mapa odblokowuje następną – także mapy dodane później (np. Las wodorostów po starej wygranej Głębinie)
// Mapa dopisana do TD_LEVELS w późniejszym pliku (24f) musi wywołać tdUnlFix() jeszcze raz.
function tdUnlFix() {
  TDS.won.forEach((w, i) => w && (TDS.unl = Math.max(TDS.unl, Math.min(TD_LEVELS.length, i + 2))));
}
tdUnlFix();
// Czy mapa i jest odblokowana: kolejne po wygranej poprzedniej, a mapa z polem req – po wygranej mapy req
function tdLvOpen(i) {
  const L = TD_LEVELS[i];
  return i < TDS.unl || (L.req !== undefined && !!TDS.won[L.req]);
}
function tdSave() {
  try {
    localStorage.setItem("lbd_td", JSON.stringify(TDS));
  } catch (t) {}
}
