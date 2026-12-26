// 29h_niebo_odcinki.js — Little Bean Defense: opisy odcinków trasy (24.12.2026, uwaga testerów: „nie wiadomo, co znaczą nowości”).
// Zakładka „Droga” w Poradniku (tdDrogaLista, tdDrogaKarta – woła 28i), okienko „Nowe na drodze!” na starcie mapy (tdDrogaMeet, tdDrogaNowe – kolejka i rysowanie w 29e)
// i krótki dymek po dotknięciu odcinka na mapie (tdDrogaSay, 27). Zapis: lbd_droga = {odcinek: 1}.
// Nowy rodzaj odcinka: dopisz go w TD_DROGA, w tdDrogaNa (na jakich mapach jest), w tdDrogaAt (dotknięcie) i w DR_RYS (obrazek).
// n – nazwa, kr – skrót na plakietkę, co – co się dzieje ze stworami, rada – co to znaczy dla gracza, w – wersja opisu (po zmianie działania o 1 więcej, żeby okienko pokazało się jeszcze raz)
// Zasada (testerzy, 24.12.2026): odcinki drogi mają przeszkadzać. Pomoc jest dozwolona tylko za coś w zamian, jak chmura, która zasłania krąg (24g).
const TD_DROGA = {
  wiatr: { n: "Wiatr", kr: "szybciej ×1,6", co: "Na błękitnych płytach stwory idą szybciej.", rada: "Wieże mają tu mniej czasu na strzał. Stawiaj je przed wiatrem albo za nim." },
  chmura: {
    n: "Gęsta chmura",
    kr: "zasłania krąg",
    w: 2,
    co: "Spowalnia stwory (×0,6), ale zasłania też krąg na wieżę.",
    rada: `Dotknij jej i rozwiej za ${TD_CHM} monet. Zyskasz krąg, ale stwory pójdą tu normalnie.`,
  },
  wodospad: { n: "Wodospad", kr: "szybciej ×2", co: "Stwory zjeżdżają nim szybko na niższą drogę.", rada: "Broń drogi pod wodospadem, a nie samej wody." },
  zwrot: { n: "Zwrotnica", kr: "zmienia drogę", co: "Obraca się sama po każdej fali. Strzałka pokazuje, którędy pójdzie następna.", rada: "Broń obu dróg i ich wspólnego końca przy bazie." },
  zmienny: {
    n: "Zmienny wiatr",
    kr: "szybciej ×1,6",
    w: 2,
    co: `Stwory idące z wiatrem biegną. Co ${TD_LEVELS[3].wiatr} s fali wiatr się odwraca i rozpędza je na innych prostych.`,
    rada: "Patrz na białe smugi i rękawy. Broń kilku prostych naraz.",
  },
  sen: {
    n: "Senne kafelki",
    kr: `wieże −${tdPct(TD_SEN)}`,
    co: `Wieże na kręgach „z z z” obok strzelają o ${tdPct(TD_SEN)} wolniej. Stwory idą normalnie.`,
    rada: "Postaw tam altanę, bo nic nie traci, albo Wiatraczek: spowalnia tak samo.",
  },
  dywan: {
    n: "Dywanik",
    kr: `osłona ${tdPct(TD_KUB)}`,
    co: `Stwór dostaje kubraczek, który pochłania obrażenia równe ${tdPct(TD_KUB)} jego zdrowia (u bossa ${tdPct(TD_KUB_BOSS)}).`,
    rada: "Broń też drogi przed dywanikiem, zanim stwór się ubierze.",
  },
  // zjawiska map (35)
  podmuch: {
    n: "Wielki podmuch",
    kr: "złap go!",
    w: 2,
    co: "Złap wiatr i pokaż palcem, dokąd ma wiać. Stwory idące pod wiatr się cofną. Bossów nie rusza.",
    rada: "Dotknij przycisku „Wiatr”, pociągnij po mapie i puść. Gdy nie zdążysz, wiatr popędzi stwory (×1,6).",
  },
  puch: {
    n: "Chmara puchu",
    kr: "unosi stwory",
    co: "Gdy dmuchawce napęcznieją, puch unosi do trzech stworów i stawia je kawałek dalej. Wieże dalej je trafiają.",
    rada: "Nie stawiaj całej obrony w jednym zakolu, bo puch może nad nim przelecieć.",
  },
  falasnu: { n: "Fala snu", kr: "głębszy sen", co: "Wielka owca wzdycha i na 8 s wieże na kręgach „z z z” strzelają jeszcze wolniej.", rada: "Najsilniejsze wieże stawiaj na zwykłych kręgach." },
  krzyz: { n: "Skrzyżowanie", kr: "droga wraca", co: "Różowa mozaika: droga przecina tu samą siebie.", rada: "Wieża obok strzela do stworów dwa razy." }, // ostatnie, bo najmniej ważne
};
const TD_DR = { seen: {}, na: {}, nowe: [], spr: {} };
try {
  TD_DR.seen = JSON.parse(localStorage.getItem("lbd_droga") || "{}") || {};
} catch (err) {}
// Czy trasa przecina samą siebie (odcinki oddalone od siebie o ponad 80 drogi)
function tdDrogaKrzyz(P) {
  const cr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  for (let i = 1; i < P.length; i++)
    for (let j = i + 2; j < P.length; j++) {
      const [a, b, c, d] = [P[i - 1], P[i], P[j - 1], P[j]];
      if (cr(a, b, c) * cr(a, b, d) < 0 && cr(c, d, a) * cr(c, d, b) < 0) return true;
    }
  return false;
}
// Jakie odcinki ma mapa L (klucze TD_DROGA)
function tdDrogaNa(L) {
  if (TD_DR.na[L.id]) return TD_DR.na[L.id];
  const ma = (k) => [L.A, L.B].some((P) => P && P.some((p) => p[2] === k)),
    tp = (L.sky && L.sky.tp) || {},
    jest = {
      wiatr: ma("+"),
      chmura: ma("-"),
      wodospad: ma("b"),
      krzyz: [L.A, L.B].some((P) => P && tdDrogaKrzyz(P)),
      zwrot: !!L.fork,
      zmienny: ma("w"),
      sen: !!L.senne,
      dywan: !!tp.dywan,
      podmuch: L.zjaw === "podmuch",
      puch: L.zjaw === "puch",
      falasnu: L.zjaw === "sen",
    };
  return (TD_DR.na[L.id] = Object.keys(TD_DROGA).filter((k) => jest[k]));
}
// Start mapy: odcinki, których gracz jeszcze nie widział, trafiają do okienka po 3 (reszta w następnym, tdDrogaOk)
function tdDrogaMeet(L) {
  TD_ALBUM.q = TD_ALBUM.q.filter((k) => k !== "droga");
  if (!TD_TIPS) return;
  TD_DR.nowe = tdDrogaNa(L)
    .filter((k) => !((TD_DR.seen[k] || 0) >= (TD_DROGA[k].w || 1)))
    .slice(0, 3);
  if (TD_DR.nowe.length) TD_ALBUM.q.unshift("droga");
}
// Pierwsza gra: okienka o drodze w przerwach po fali 1, 2… (TD.drogaPo – po której, ustawia tdStart)
function tdDrogaPo() {
  if (!(TD.drogaPo <= TD.wave) || TD.mode !== "build") return;
  TD.drogaPo = Infinity;
  tdDrogaMeet(TD.L);
}
function tdDrogaOk() {
  for (const k of TD_DR.nowe) TD_DR.seen[k] = TD_DROGA[k].w || 1;
  if (TD.L) TD.drogaPo === undefined ? tdDrogaMeet(TD.L) : (TD.drogaPo = TD.wave + 1); // pierwsza gra: najwyżej jedno okienko na przerwę
  try {
    localStorage.setItem("lbd_droga", JSON.stringify(TD_DR.seen));
  } catch (err) {}
}
// Odcinek w punkcie mapy (dotknięcie) albo ""
function tdDrogaAt(x, y) {
  const s = skyRoad().reduce((p, q) => (Math.hypot(q.x - x, q.y - y) < Math.hypot(p.x - x, p.y - y) ? q : p));
  if (Math.hypot(s.x - x, s.y - y) > 24) return "";
  const { sen, dywan } = TP;
  if (s.br) return "krzyz";
  if (s.k) return { "+": "wiatr", "-": "chmura", b: "wodospad", w: "zmienny" }[s.k] || "";
  if (sen && s.x > sen[0] && s.x < sen[1] && s.y < sen[2]) return "sen";
  return dywan && Math.abs(s.y - dywan[2]) < 3 && s.x > dywan[0] && s.x < dywan[1] ? "dywan" : "";
}
function tdDrogaSay(x, y) {
  const k = tdDrogaAt(x, y);
  if (k) (tdMsg(`${TD_DROGA[k].n}: ${TD_DROGA[k].co}`, 4), tdSfx("tap"));
}
// ---------- obrazki ----------
// Kawałek prawdziwej drogi (te same funkcje co mapa) na trawie, 120×76 jednostek, narysowany raz
const DR_PROSTA = (a, b, k) => {
  const R = [];
  for (let x = a; x <= b; x += 3) R.push({ x, y: 0, d: x, ang: 0, k: k || "" });
  return R;
};
const drDroga = (run) => {
  skyStroke(run, 42, TS.sh, 8);
  skyStroke(run, 42, "#9C88AE", 5);
  skyStroke(run, 42, "#C3B4B4", 0);
  tpStones(run);
};
const drKostka = (K) => {
  const R = DR_PROSTA(-39, 39);
  tpKostka(R, K);
  tpProg(R[0], K);
  tpProg(R[R.length - 1], K);
};
const drStrz = (x, m) => {
  for (const j of [-1, 0, 1]) tdChevron(x + 11 * j, 0, m < 0 ? Math.PI : 0, 2, "#fff");
};
const DR_RYS = {
  wiatr() {
    drKostka(TP_KOST.wiatr);
    tpZawijas({ x: -22, y: -12 }, 1);
    tpZawijas({ x: 22, y: 12 }, -1);
    drStrz(0, 1);
  },
  chmura() {
    drKostka(TP_KOST.chmura);
    for (const m of [-1, 1])
      for (const [c, dy, q] of [
        ["#C9C6EC", 2.5, 1],
        ["#FFFFFF", 0, 1],
        ["#F1EFFC", 2.2, 0.6],
      ]) {
        ctx.fillStyle = c;
        [7, 10, 8, 11, 8, 10, 7].forEach((r, i) => circ(-36 + 12 * i, m * 23 + dy, r * q));
      }
  },
  wodospad() {
    ctx.fillStyle = "#6FA6EC";
    ctx.fillRect(-40, -21, 80, 42);
    ctx.fillStyle = "#8FC1F6";
    ctx.fillRect(-40, -18, 80, 34);
    for (const [x, y, l] of [
      [-34, -11, 30],
      [6, -13, 26],
      [-20, -2, 44],
      [-36, 8, 28],
      [2, 9, 32],
    ])
      ozLinia("#E6F4FF", 2.6, () => {
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + l / 2, y + 3, x + l, y);
      });
    for (const x of [-40, 40])
      [6, 8, 6, 8, 6].forEach((r, i) => {
        ctx.fillStyle = i % 2 ? "#E6F4FF" : "#FFFFFF";
        circ(x, -18 + 9 * i, r);
      });
  },
  krzyz() {
    ctx.save();
    ctx.rotate(-1.05);
    drDroga(DR_PROSTA(-60, 60));
    ctx.restore();
    ctx.save();
    ctx.rotate(0.35);
    skyStroke(DR_PROSTA(-75, 75), 42, "#C3B4B4", 0, "butt");
    tpStones(DR_PROSTA(-75, 75));
    ctx.restore();
    tpPlac(0, 0, 27, TP_KOST.roz, 1);
  },
  zwrot() {
    ctx.save();
    ctx.rotate(Math.PI / 2);
    drDroga(DR_PROSTA(-60, 60));
    ctx.restore();
    tpPlac(0, 0, 31, TP_KOST.brama, 0);
    tdForkRys(0, 0, 1);
  },
  zmienny() {
    drKostka(BU_WIATR);
    drStrz(-19, -1);
    drStrz(19, 1);
  },
  sen() {
    TP = { w: 42, sen: [-40, 40, 99], dywan: [999, 999, 999] };
    weDroga(DR_PROSTA(-60, 60));
    weZzz(22, -13, 0, 0.9); // większe wychodziło poza ramkę obrazka
  },
  dywan() {
    TP = { w: 42, sen: [999, 999, -999], dywan: [-38, 38, 0] };
    weDroga(DR_PROSTA(-60, 60));
  },
};
function tdDrogaRys(k, x, y, w) {
  const h = w * 0.633;
  if (!TD_DR.spr[k]) {
    const c = document.createElement("canvas"),
      sav = { ctx, TP, TS, CALM };
    c.width = 480;
    c.height = 304;
    try {
      ctx = c.getContext("2d");
      ctx.setTransform(4, 0, 0, 4, 240, 148);
      CALM = 1;
      TS = TP_ST.mieta;
      TP = { w: 42 };
      ctx.fillStyle = TS.g;
      ctx.fillRect(-60, -38, 120, 78);
      if (k !== "krzyz") drDroga(DR_PROSTA(-75, 75));
      DR_RYS[k]();
    } finally {
      ({ ctx, TP, TS, CALM } = sav);
    }
    TD_DR.spr[k] = c;
  }
  ctx.save();
  rr(x, y, w, h, w * 0.1);
  ctx.clip();
  ctx.drawImage(TD_DR.spr[k], x, y, w, h);
  ctx.restore();
}
function tdDrogaPlak(s, x, y, center) {
  ctx.font = TDF(800, 10);
  const w = ctx.measureText(s).width + 14;
  ctx.fillStyle = "#FFF1C2";
  rr(center ? x - w / 2 : x, y, w, 15, 7.5);
  ctx.fill();
  tdDataText(s, center ? x : x + 7, y + 11, TDF(800, 10), "#7A5410", center ? "center" : "left");
}
// ---------- zakładka „Droga” ----------
function tdDrogaLista(x, y, w, bot) {
  const tu = TD.L ? tdDrogaNa(TD.L) : [],
    L = Object.keys(TD_DROGA).sort((a, b) => tu.includes(b) - tu.includes(a)),
    top = y + 18,
    N = Math.ceil(L.length / 2),
    cw = w / N,
    ch = (bot - top) / 2;
  tdRulesHint(TD.L ? "Kostka na drodze mówi, co się tam dzieje. Fioletowa ramka: odcinki na tej mapie." : "Kostka na drodze mówi, co się tam dzieje. Dotknij, aby dowiedzieć się więcej.", x, y, w);
  L.forEach((k, i) => {
    const px = x + cw * (i % N) + 3,
      py = top + ch * Math.floor(i / N),
      bw = cw - 6,
      bh = ch - 7,
      pw = Math.min(bw - 14, (bh - 44) / 0.633);
    ctx.fillStyle = "#F4EFFA";
    rr(px, py, bw, bh, 13);
    ctx.fill();
    if (tu.includes(k)) ((ctx.strokeStyle = TDUI.violet), (ctx.lineWidth = 2), ctx.stroke());
    tdDrogaRys(k, px + (bw - pw) / 2, py + 6 + (bh - 44 - pw * 0.633) / 2, pw);
    tdDataText(TD_DROGA[k].n, px + bw / 2, py + bh - 22, TDF(800, 11.5), TDUI.title, "center", bw - 8);
    tdDrogaPlak(TD_DROGA[k].kr, px + bw / 2, py + bh - 18, 1);
    TDui.push({ x: px, y: py, w: bw, h: bh, fn: () => tdRulesCard(k) });
  });
}
function tdDrogaKarta(x, y, w, k) {
  const d = TD_DROGA[k],
    tx = x + 220,
    tw = w - 220;
  tdDrogaRys(k, x, y + 38, 200);
  tdDataText(d.n, tx, y + 52, TDF(900, 18), TDUI.title);
  tdDrogaPlak(d.kr, tx, y + 60);
  ctx.font = TDF(600, 13);
  const L = tdWrap(d.co, tw);
  L.forEach((l, i) => tdDataText(l, tx, y + 96 + 17 * i, TDF(600, 13), TDUI.text));
  tdRada(d.rada, tx, y + 94 + 17 * L.length, tw);
  ctx.font = TDF(700, 11);
  tdWrap(
    "Na mapach: " +
      TD_LEVELS.filter((l) => tdDrogaNa(l).includes(k))
        .map((l) => l.name)
        .join(", "),
    w,
  ).forEach((l, i) => tdDataText(l, x, y + 196 + 14 * i, TDF(700, 11), TDUI.sub));
}
// ---------- okienko „Nowe na drodze!” ----------
function tdDrogaNowe() {
  const N = TD_DR.nowe,
    rh = 72,
    w = Math.min(VW - 24, 500),
    h = 80 + rh * N.length,
    x = (VW - w) / 2,
    y = (VH - h) / 2 + 5;
  TDui.push({ x: 0, y: 0, w: VW, h: VH, fn: null });
  uiWindow(x, y, w, h, "Nowe na drodze!", "");
  N.forEach((k, i) => {
    const d = TD_DROGA[k],
      cy = y + 36 + rh * i,
      tx = x + 116,
      tw = w - 134;
    tdDrogaRys(k, x + 18, cy, 86);
    tdDataText(d.n, tx, cy + 11, TDF(900, 13), TDUI.title);
    tdDrogaPlak(d.kr, tx + ctx.measureText(d.n).width + 8, cy);
    ctx.font = TDF(600, 11);
    const A = tdWrap(d.co, tw);
    A.forEach((l, j) => tdDataText(l, tx, cy + 25 + 12.5 * j, TDF(600, 11), TDUI.text));
    ctx.font = TDF(800, 11);
    tdWrap("Co robić: " + d.rada, tw).forEach((l, j) => tdDataText(l, tx, cy + 25 + 12.5 * (A.length + j), TDF(800, 11), "#1F7650"));
  });
  tdBtn(x + 18, y + h - 42, 164, 32, "Nie pokazuj więcej", tdAlbumMute, { soft: 1, fs: 13 });
  tdBtn(x + w - 182, y + h - 42, 164, 32, "Rozumiem", tdAlbumClose, { primary: 1, fs: 14 });
}
