// 33_fale100.js — Little Bean Defense: fale 21–100 (poprawki od testerów, 24.12.2026). Wygrana mapy zostaje po 20 falach, a „Graj dalej” prowadzi do setnej fali.
// Tu: mroczne wersje stworów i nowe stwory (dane), skład późnych fal (tdWaveFar), zdrowie i szybkość, poziomy 5–7 wież (tdLvV, w.rk) i wygrana setnej fali.
// Rysunki: 33b (mroczne) i 33c (nowe stwory). Stałe ulepszenia za gwiazdki – 33d.
const TD_FAR = 100; // ostatnia fala wyzwania; dalej gra bez końca
// Wyzwanie trwa (fale 21–100), a nie zwykła mapa ani gra bez końca po setnej fali
const tdFarOn = () => !!TD.inf && (TD.wave < TD_FAR || (TD.wave === TD_FAR && TD.mode !== "build"));
// Do której fali liczy licznik: 20, 100 albo 0 (bez końca)
const tdFarMax = () => (TD.inf ? (tdFarOn() ? TD_FAR : 0) : TD.L.waves);

// ---------- stwory ----------
// Pola nowych mocy: base – z którego stwora jest wersja mroczna (rysunek, dźwięk), far – od której fali, noKb – nie da się go cofnąć,
// noSlow – nie da się go spowolnić ani zatrzymać (działa tylko obłok myszki, 34d), tar – [co ile s, zasięg, część zdrowia sąsiada] tarcza dla innych,
// lecz – [co ile s, zasięg, część zdrowia] leczenie innych, pek – [poniżej jakiej części zdrowia, mnożnik szybkości] pancerz pęka,
// fazy – boss w trzech etapach (tdFaza), twinHp – z jaką częścią zdrowia wraca iskierka
const TD_MROK = {
  mlat: ["lat", "Mroczny latawiec", 21, { hp: 17, sp: 56, gold: 2, noKb: 1 }],
  mchm: ["chm", "Mroczny Chmurak", 23, { hp: 95, gold: 9, split: ["chm", 2, 0.4] }],
  mkpt: ["kpt", "Mroczny ptak", 25, { hp: 62, gold: 9, armor: 16 }],
  mbal: ["bal", "Mroczny Balonik", 27, { hp: 70, gold: 6, split: ["mlat", 4, 0.8] }],
  mpor: ["por", "Mroczny Porywacz", 29, { hp: 55, gold: 10, gust: [4, 80, 1.7, 2.5] }],
  mzaj: ["zaj", "Mroczny zając", 31, { hp: 58, gold: 9, jump: [3.6, 95, 0.75] }],
  mpar: ["par", "Mroczny Parasolnik", 33, { hp: 95, gold: 11, umb: [12, 90] }],
  mduch: ["duch", "Mroczny Duch", 37, { hp: 210, gold: 19, mist: [7, 3.5, 0.4] }],
  misk: ["isk", "Mroczna iskierka", 39, { hp: 42, gold: 6, twin: 2, twinHp: 1 }],
  msli: ["sli", "Mroczny ślimak", 42, { hp: 240, gold: 17, fog: [0.8, 6, 28, 0.07] }],
  mboss: ["boss", "Mroczny wieloryb", 50, { hp: 760, gold: 110, armor: 14, stun: [5, 105, 2] }],
  mkro: ["kro", "Mroczna Królowa", 50, { hp: 780, gold: 110, armor: 12, seed: [4, 3, "pus"] }],
  mkot: ["kot", "Mroczny Kłębuś", 50, { hp: 780, gold: 110, armor: 12, weln: [5, 150, 7] }],
};
for (const m in TD_MROK) {
  const [b, n, far, o] = TD_MROK[m];
  TD_EN[m] = Object.assign({}, TD_EN[b], { n, base: b, far }, o);
}
Object.assign(TD_EN, {
  kom: { n: "Kometka", hp: 85, sp: 40, gold: 11, r: 10, lives: 2, fly: 8, top: 11, noSlow: 1, noKb: 1, noCloud: 1, far: 36 },
  zol: { n: "Tęczowy żółw", hp: 260, sp: 17, gold: 20, r: 13, lives: 3, top: 12, tar: [6, 85, 0.25], far: 46 },
  cma: { n: "Księżycowa ćma", hp: 170, sp: 24, gold: 20, r: 12, lives: 2, fly: 9, top: 13, lecz: [5, 80, 0.15], far: 56 },
  zuk: { n: "Meteorowy żuk", hp: 280, sp: 25, gold: 24, r: 13, lives: 4, top: 11, armor: 60, pek: [0.5, 1.7], far: 66 },
  smo: { n: "Nocny Smok", hp: 2400, sp: 15, gold: 400, r: 27, lives: 20, armor: 20, fly: 8, top: 34, stun: [6, 110, 1.8], fazy: 1, boss: 1, far: 100 },
});
const TD_NOWE = ["kom", "zol", "cma", "zuk"];
TD_EORD.push(...Object.keys(TD_MROK).filter((m) => !TD_EN[m].boss), ...TD_NOWE, "mboss", "mkro", "mkot", "smo");
// Rodzaj podstawowy: mroczny latawiec → latawiec
const tdRodz = (t) => TD_EN[t].base || t;
const tdFarFoe = (t) => TD_EN[t].far || 0;

// ---------- zdrowie i szybkość ----------
// Po fali 20: zdrowie × (1 + a·s + b·s²), s – ile fal po ostatniej fali mapy; po setnej fali każda dokłada jeszcze 6%.
// Kształt wspólny dla map, a mapa może mieć własny mnożnik (pole farMul).
let TD_FAR_HP = [0.08, 0.006]; // [0.05, 0.0012] przed kartami (34b); symulacja 24.12.2026: docs/td/balans.md
function tdInfHp(L, n) {
  const s = Math.max(0, n + 1 - L.waves),
    q = Math.min(s, TD_FAR - L.waves);
  return s ? 1 + (L.farMul || 1) * (TD_FAR_HP[0] * q + TD_FAR_HP[1] * q * q) * (1 + 0.06 * (s - q)) : 1;
}
// Szybkość: do 20. fali +1,8% na falę, potem tylko +0,3% – inaczej w setnej fali stwory byłyby ponad 3 razy szybsze
const TD_SPW = [0.018, 0.003]; // przyrost na falę: do 20. i po niej
const tdSpMul = (L, n) => 1 + TD_SPW[0] * Math.min(n, L.waves - 1) + TD_SPW[1] * Math.max(0, n + 1 - L.waves);

// ---------- skład późnych fal ----------
const TD_FAR_G = {
  lat: (m) => Array.from({ length: 7 }, (_, i) => [m + "lat", i ? 0.28 : 1.1]),
  chm: (m) => [
    [m + "chm", 1],
    [m + "chm", 0.7],
  ],
  kpt: (m) => [
    [m + "kpt", 1.1],
    [m + "kpt", 0.6],
    [m + "kpt", 0.6],
  ],
  por: (m) => [
    [m + "chm", 1.1],
    [m + "por", 0.5],
    [m + "lat", 0.35],
    [m + "lat", 0.3],
    [m + "lat", 0.3],
  ],
  duch: (m) => [[m + "duch", 1.6]],
  bal: (m) => [
    [m + "bal", 1.2],
    [m + "bal", 0.8],
  ],
  zaj: (m) => [
    [m + "zaj", 1.1],
    [m + "zaj", 0.6],
  ],
  par: (m) => [
    [m + "par", 1.2],
    [m + "chm", 0.5],
    [m + "chm", 0.8],
  ],
  sli: (m) => [
    [m + "sli", 1.5],
    [m + "chm", 0.9],
  ],
  isk: (m) => [
    [m + "isk", 1.1],
    [m + "isk", 0.35],
  ],
  kom: () => [
    ["kom", 1.1],
    ["kom", 0.5],
  ],
  zol: (m) => [
    ["zol", 1.3],
    [m + "kpt", 0.6],
    [m + "chm", 0.5],
  ],
  cma: (m) => [
    ["cma", 1.2],
    [m + "chm", 0.5],
    [m + "zaj", 0.5],
  ],
  zuk: () => [["zuk", 1.4]],
};
const TD_FAR_POOL = ["lat", "chm", "lat", "kpt", "por", "duch", "bal", "zaj", "par", "sli", "isk", "chm"];
// Bossowie: co 5. fala; od 50. fali mroczni, z czasem do czterech naraz
const tdFarBoss = (w) => (w % 5 ? 0 : w === TD_FAR ? 1 : Math.min(4, 1 + Math.floor((w - 20) / 20)));
function tdWaveFar(L, w) {
  const r = tdRng(131 * w + L.seed),
    s = w - L.waves,
    B = L.boss || "boss",
    ALLB = [B, ...["boss", "kro", "kot"].filter((b) => b !== B)],
    // stwór ma wersję mroczną od swojej fali, najpierw rzadko
    mrok = (t) => (TD_EN["m" + t] && w >= TD_EN["m" + t].far && r() < Math.min(0.9, 0.3 + 0.012 * (w - TD_EN["m" + t].far)) ? "m" : ""),
    pool = TD_FAR_POOL.concat(...TD_NOWE.filter((t) => w >= TD_EN[t].far).map((t) => [t, t])),
    nowy = TD_EORD.find((t) => TD_EN[t].far === w && !TD_EN[t].boss), // debiut stwora
    groups = [],
    // żywioł mapy (24h): rodzaj z L.ile trafia się tyle razy częściej, a zamiast Chmuraka obok innych idzie L.obok
    ile = L.ile || {},
    waga = pool.map((k) => (ile[k] === undefined ? 1 : ile[k])),
    suma = waga.reduce((a, b) => a + b, 0),
    los = () => {
      let q = r() * suma;
      const i = waga.findIndex((u) => (q -= u) < 0);
      return pool[i < 0 ? 0 : i];
    },
    // przedrostek „m” tylko tam, gdzie wszystkie stwory grupy mają już wersję mroczną
    add = (k, m) => {
      const g = TD_FAR_G[k](m).map((q) => (L.obok && k !== "chm" && q[0] === m + "chm" ? [m + L.obok, q[1]] : q));
      groups.push(g.map(([t, a]) => [w >= tdFarFoe(t) ? t : tdRodz(t), a]));
    };
  if (nowy) for (let i = 0; i < 3; i++) add(tdRodz(nowy), "m");
  // w każdej fali kończącej się na 3 i 8 połowa grup to jeden rodzaj
  const th = w % 5 === 3 && !nowy ? los() : "",
    N = Math.round(12 + 0.13 * Math.min(s, 100));
  while (groups.length < N) {
    const k = th && groups.length < N / 2 ? th : los();
    add(k, mrok(k));
  }
  for (let t = groups.length - 1; t > 0; t--) {
    const l = Math.floor(r() * (t + 1));
    [groups[t], groups[l]] = [groups[l], groups[t]];
  }
  const out = [].concat(...groups),
    bn = tdFarBoss(w);
  if (w === TD_FAR) {
    // wielki finał: mroczni bossowie wszystkich map, a za nimi Nocny Smok
    ALLB.slice(0, 2).forEach((b) => out.push(["m" + b, 3, TD_BOSS_WEAK]));
    out.push(["smo", 4], ["mpor", 1], ["zol", 0.8], ["cma", 0.8]);
  } else
    for (let i = 0; i < bn; i++) {
      const b = i ? ALLB[(i + Math.floor(w / 5)) % 3] : B,
        t = w >= 50 ? "m" + b : b;
      out.push(i ? [t, 3, TD_BOSS_WEAK] : [t, 2.5], [w >= 29 ? "mpor" : "por", 0.6]);
    }
  const tight = Math.max(0.55, 0.78 - 0.003 * s);
  for (const e of out) e[1] *= tight;
  out[0][1] = 0.6;
  out.theme =
    w === TD_FAR
      ? "Setna fala: Nocny Smok!"
      : bn > 1
        ? `Bossowie: ${bn}!`
        : bn
          ? "Boss: " + TD_EN[w >= 50 ? "m" + B : B].n + "!"
          : nowy
            ? "Nowość: " + TD_EN[nowy].n + "!"
            : th
              ? "Dużo jednego: " + TD_EN[th].n + "!"
              : "";
  return out;
}

// ---------- moce nowych stworów (woła tdUpdEnemies, 25) ----------
const tdObok = (e, r) => TD.enemies.filter((o) => o !== e && o.hp > 0 && !TD_EN[o.t].boss && Math.hypot(o.x - e.x, o.y - e.y) < r);
function tdFarMoce(e, def, dt) {
  // Tęczowy żółw: tarcza dla sąsiadów, nie sumuje się
  if (def.tar && (e.tarCd = (e.tarCd === undefined ? 2 : e.tarCd) - dt) <= 0) {
    e.tarCd = def.tar[0];
    for (const o of tdObok(e, def.tar[1])) if (!TD_EN[o.t].tar) o.tarS = o.tarM = Math.max(o.tarS || 0, def.tar[2] * o.max);
    TD.rings.push({ k: "tarcza", x: e.x, y: e.y, r: def.tar[1], t: 0, max: 0.8 });
    tdSfx("tarcza");
  }
  // Księżycowa ćma: leczy sąsiadów
  if (def.lecz && (e.leczCd = (e.leczCd === undefined ? 2.5 : e.leczCd) - dt) <= 0) {
    e.leczCd = def.lecz[0];
    for (const o of tdObok(e, def.lecz[1])) if (!TD_EN[o.t].lecz) o.hp = Math.min(o.max, o.hp + def.lecz[2] * o.max);
    TD.rings.push({ k: "lecz", x: e.x, y: e.y, r: def.lecz[1], t: 0, max: 0.8 });
    tdSfx("lecz");
  }
  if (def.fazy) tdFaza(e);
}
// Nocny Smok: przy 2/3 zdrowia woła mroczne latawce i osłania stwory, przy 1/3 przyspiesza i grzmi częściej
const TD_SMO_SP = 1.35;
function tdFaza(e) {
  const f = e.hp > (2 / 3) * e.max ? 0 : e.hp > e.max / 3 ? 1 : 2;
  if (f <= (e.faza || 0)) return;
  e.faza = f;
  for (let i = 0; i < 6; i++) tdFoeChild(i % 3 ? "mlat" : "kom", e.route, e.d + 60 - 22 * i, 1, { gold: 1, off: 6 * ((i % 3) - 1) });
  for (const o of tdObok(e, 160)) o.tarS = o.tarM = Math.max(o.tarS || 0, 0.3 * o.max);
  if (f === 2) ((e.sp *= TD_SMO_SP), (e.stunCd = Math.min(e.stunCd, 1)));
  TD.rings.push({ k: "tarcza", x: e.x, y: e.y, r: 160, t: 0, max: 1 });
  tdMsg(f === 1 ? "Nocny Smok woła pomocników!" : "Nocny Smok się rozpędza!", 3);
  tdSfx("boss2");
}
// Obrażenia najpierw zbiera tarcza żółwia; zwraca, ile zostało
function tdTarHit(e, dmg) {
  const k = Math.min(e.tarS, dmg);
  e.tarS -= k;
  if (e.tarS <= 0) tdFx(e.x, e.y, "#BFE9FF", 6, true);
  return dmg - k;
}

// ---------- poziomy 5–7 wież ----------
// Mistrz i wieża połączona na 4. poziomie rosną dalej, gdy trwa wyzwanie (TD.inf). w.rk – 0…3, czyli poziom 4…7; w.lv zostaje bez zmian.
// TD_RK – mnożniki statystyk na poziomach 4–7, TD_RKP – dodatek na każdy poziom; statystyki, których nie ma na liście, się nie zmieniają.
const TD_RKM = 3;
const TD_RK = {
  dmg: [1, 1.7, 2.7, 4.2],
  ogp: [1, 1.7, 2.7, 4.2],
  smd: [1, 1.7, 2.7, 4.2],
  rate: [1, 0.94, 0.88, 0.82],
  rng: [1, 1.04, 1.08, 1.12],
  slow: [1, 0.94, 0.88, 0.82],
  hslow: [1, 0.94, 0.88, 0.82],
  area: [1, 1.07, 1.14, 1.21],
  kb: [1, 1.08, 1.16, 1.24],
};
const TD_RKP = { haste: 0.04, amp: 0.1, weak: 0.08, stop: 0.1, chain: 1 };
let TD_RK_COST = [
  [400, 1],
  [800, 2],
  [1500, 3],
]; // [monety, ◆] za poziom 5, 6 i 7; połączone wieże płacą TD_RK_MIX razy więcej monet
const TD_RK_MIX = 1.5;
// Wartość statystyki key wieży k na poziomie lv i randze rk
function tdLvV(k, key, lv, rk) {
  const a = TD_TOWERS[k][key];
  let v = a ? tdObie(k, key, a, lv, rk) : 0; // 7. poziom łączy obie drogi (24g)
  if (key === "chain" && v && tdDrz("grom2")) v += 1; // drzewko Ulepszeń (33d)
  if (key === "heavy" && k === "pod" && tdDrz("pod3")) v = Math.max(v, 0.25);
  if (key === "stop" && v && tdDrz("mro3") && drzZyw(k, "mro")) v += 0.3;
  if (key === "rng" && v < TD_ALL && tdDrz("pow1") && drzZyw(k, "pow")) v = Math.round(1.15 * v);
  if (!rk || !v) return v || 0;
  if (key === "rate" && k === "wia") return v;
  if (TD_RK[key]) v = v >= TD_ALL ? v : v * TD_RK[key][rk];
  else if (TD_RKP[key]) v += TD_RKP[key] * rk;
  return key === "dmg" || key === "ogp" || key === "smd" || key === "rng" || key === "area" || key === "kb" ? Math.round(v) : Math.round(v * 100) / 100;
}
const tdRkN = (w) => Math.min(3, w.lv) + 1 + (w.rk || 0); // poziom do pokazania: 1–7
function tdRkUp(w) {
  if (!TD.inf || !tdMaster(w) || (w.rk || 0) >= TD_RKM) return null;
  const [c, e] = TD_RK_COST[w.rk || 0];
  return [Math.round((c * (TD_TOWERS[w.k].mut ? TD_RK_MIX : 1)) / 10) * 10, e];
}
function tdRkBuy(w) {
  const up = tdRkUp(w);
  if (!up || !tdPay(up[0], up[1])) return;
  w.spent += up[0];
  if (TD.mode === "build") {
    w.fresh = (w.fresh || 0) + up[0];
    w.freshEn = (w.freshEn || 0) + up[1];
  }
  w.rk = (w.rk || 0) + 1;
  tdMocMsg(w);
  tdFx(w.x, w.y - 14, "#E7C9FF", 14, true);
  TD.rings.push({ k: "up4", x: w.x, y: w.y, b: 1, t: 0, max: 1.1 });
  tdSfx("master");
}

// ---------- setna fala ----------
const TD_FAR_STARS = 3; // tyle gwiazdek do Ulepszeń daje pierwsze pokonanie setnej fali na mapie
function tdFarWin() {
  const i = TD.lv,
    W = tdWyn(),
    first = !W.w100[i];
  W.w100[i] = 1;
  tdInfSave();
  TD.res = { win: true, far: 1, first, cleared: TD.wave, ch: 0, hats: [], stars: 3, shown: false, t: 0 };
  TD.mode = "win";
  tdGraSave(1); // „Bez końca” można wybrać też później (33e)
  TD.menu = TD.merge = null;
  TD.shots = [];
  TD.fog = [];
  TD.back = [];
  TD.seeds = [];
  TD.joy = 99;
  tdSfx("win");
}

// Złapany wiatr (35b): o tyle najwyżej cofa stwora; tutaj, bo używa tego Poradnik (29c)
const WI_DAL = 130;

// ---------- stwory się uczą (36) ----------
// od – po której fali pierwszy raz, co – co ile fal, k – o ile mniej zadaje znana wieża po pierwszej nauce, kr – o ile więcej po każdej następnej, max – najwięcej,
// zap – ile fal wcześniej zapowiedź
const UCZ = { od: 30, co: 10, k: 0.2, kr: 0.07, max: 0.6, zap: 3 };
// O ile mniej zadaje znana wieża po nauce w fali n
const uczIle = (n) => Math.min(UCZ.max, UCZ.k + UCZ.kr * Math.max(0, Math.round((n - UCZ.od) / UCZ.co)));
