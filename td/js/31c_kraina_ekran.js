// 31c_kraina_ekran.js — Little Bean Defense: ekran Krainy Wiatru zamiast dawnych kart map (krRysuj, woła drawTD w 26c): warstwy z pamięci, ruch, punkty map,
// karta mapy (krKarta), rozsuwanie obłoczków po wygranej, przesuwanie palcem i klawisze. Układ – 31b, rysunki – 31.
// KR: tru – 1: na karcie wybrany trudny poziom (24i), x – lewy brzeg widoku (jednostki krainy), cx – dokąd jedzie widok, karta – numer punktu z otwartą kartą (KR_SEN – Wełniana Dolina), an – rozsuwanie {i, t0}
const KR = { x: 0, cx: 0, t: 0, td: null, karta: -1, tru: 0, an: null, k: "", tyl: null, przod: null },
  KR_SEN = 9, // karta Krainy Snu (Wełniana Dolina) – osobny przycisk, bo nie leży w Krainie Wiatru
  KR_AN = 2.6; // ile sekund rozsuwają się obłoczki
const krSkala = () => Math.max(VH / KR_H, VW / KR_W),
  krSzer = () => VW / krSkala(),
  krOtwarta = (i) => KR_M[i].lv !== undefined && tdLvOpen(KR_M[i].lv),
  krWygrana = (i) => KR_M[i].lv !== undefined && !!TDS.won[KR_M[i].lv],
  // dotyk krainy działa, gdy nic jej nie zasłania
  krWolny = () => KR.karta < 0 && !TD_PAUSE.open && !TD_RULES.open && !TD_ALBUM.open && !TD_DRZW.open;
// następna mapa do przejścia (przy niej leży kłębek) i ostatnia otwarta (przy niej stoi myszka, póki następna jest zamknięta)
function krCel() {
  const i = KR_M.findIndex((_, i) => !krWygrana(i));
  return i < 0 ? KR_M.length : i;
}
function krMyszka() {
  let i = Math.min(krCel(), KR_M.length - 1);
  while (i > 0 && !krOtwarta(i)) i--;
  return i;
}
function krPatrz(x) {
  KR.cx = Math.max(0, Math.min(KR_W - krSzer(), x));
}
function krPrzesun(dx) {
  krPatrz(KR.x - dx / krSkala());
  KR.x = KR.cx;
}
// Nowe wejście na ekran: widok przy myszce; świeżo otwarta mapa rozsuwa swoje obłoczki (TDS.kr – ile otwartych map gracz już widział)
function krWejscie() {
  KR.td = TD;
  KR.karta = -1;
  KR.an = null;
  DM_SPR.clear(); // obrazki ozdób mają barwy ostatniej mapy
  const n = KR_M.filter((_, i) => krOtwarta(i)).length;
  if (TDS.kr !== undefined && TDS.kr < n) {
    KR.an = { i: n - 1, t0: T };
    tdSfx("wia");
  }
  if (TDS.kr !== n) ((TDS.kr = n), tdSave());
  krPatrz(KR_M[krMyszka()].x + 90 - krSzer() / 2);
  KR.x = KR.cx;
}
// Dwie nieruchome warstwy narysowane raz; od nowa tylko po zmianie rozmiaru okna albo po wygranej (dłuższa włóczka)
function krWarstwy() {
  const k = Math.min(S * dpr * krSkala(), 4096 / KR_W),
    cel = krCel(),
    key = k + "|" + cel;
  if (KR.k === key) return;
  const sav = { ctx, CALM };
  try {
    CALM = 1;
    for (const [n, f] of [
      ["tyl", () => krTyl(cel)],
      ["przod", krPrzod],
    ]) {
      const c = KR[n] || (KR[n] = document.createElement("canvas"));
      c.width = Math.round(KR_W * k);
      c.height = Math.round(KR_H * k);
      ctx = c.getContext("2d");
      ctx.setTransform(k, 0, 0, k, 0, 0);
      f();
    }
  } finally {
    ({ ctx, CALM } = sav);
  }
  KR.k = key;
}
// widoczny wycinek warstwy, od całego piksela
function krKopia(c) {
  const k = c.width / KR_W,
    x = Math.round(KR.x * k),
    w = Math.min(c.width - x, Math.ceil(krSzer() * k) + 1);
  ctx.drawImage(c, x, 0, w, c.height, x / k, 0, w / k, KR_H);
}
// ---------- ruch ----------
const KR_LAT = [
  [1512, 94, 0.95, 0.35, ["#F7B48F", "#F09C7C", "#E08F74", "#FDD0B0"], 1476, 194],
  [1560, 134, 0.68, -0.25, ["#F9B7C5", "#F095AC", "#D9738F", "#FFD9DF"], 1484, 196],
];
const krSpr = (n, x, y, s, a, box, f) => dmIn(x, y, s, a, () => dmSprite(n, s * krSkala(), box, f));
const krObloczek = (x, y, r) => krSpr("krCh", x, y, r / 40, 0, [-86, -58, 86, 38], () => krChmura(0, 0, 40, KR_TON));
function krRuch() {
  const t = CALM ? 0.6 : T,
    k = krSkala(),
    x0 = KR.x - 170,
    x1 = KR.x + krSzer() + 170,
    widac = (x) => x > x0 && x < x1,
    w = (x) => (CALM ? 0 : tpWiatr(t, x)),
    // ozdoby z map ruszają się tak samo jak na mapach (TP_RUCH, 28u)
    oz = (n, x, y, s, i) => widac(x) && dmIn(x, y, s, 0, () => TP_RUCH[n](t, w(x), [n, x, y, s * k, 0], i || 0)),
    fala = (v, f) => (CALM ? 0 : Math.sin(t * v + f));
  for (const [x, y, r, f] of [
    [500, 112, 40, 0],
    [1370, 96, 30, 2],
  ])
    if (widac(x)) krSpr("krNb", x + 14 * fala(0.12, f), y, r / 40, 0, [-86, -58, 86, 38], () => krChmura(0, 0, 40, KR_TON, 1));
  krStyl("laka");
  oz("ozWiatrak", 172, 336, 1.36);
  oz("ozDrzewo", 396, 218, 0.95);
  krStyl("mieta");
  oz("ozSzklarnia", 694, 284, 1.36);
  oz("ozFontanna", 806, 352, 0.86);
  for (const [x, y, s] of [
    [540, 268, 1.02],
    [568, 282, 0.74],
    [512, 284, 0.62],
  ])
    oz("dmOne", x, y, s);
  if (widac(546)) krSpr("krKrz", 546, 288, 0.5, 0, [-46, -44, 50, 16], () => tpKrz(2, 5));
  // błyskawice pojawiają się i gasną powoli, na zmianę
  [
    [948, 138, 0.95, 1],
    [1158, 128, 1, -1],
  ].forEach(([x, y, s, m], i) => {
    const a = CALM ? 1 : Math.max(0, Math.min(1, 0.5 + 1.5 * Math.sin(t * 0.8 + i * 2.6)));
    if (!a || !widac(x)) return;
    ctx.globalAlpha = a;
    krPiorun(x, y, s, m);
    ctx.globalAlpha = 1;
  });
  // wieloryb krąży nad przełęczą
  if (widac(1235)) {
    const dx = 20 * fala(0.35, 0),
      dy = 6 * fala(0.9, 1);
    ctx.fillStyle = "rgba(40,48,110,.2)";
    ell(1240 + dx, 288, 56 - dy, 10);
    dmIn(1228 + dx, 214 + dy, 1.6, -0.08 + 0.03 * fala(0.9, 0), () => SKY_EN.boss({ k: "boss", t: "boss", id: 1, hp: 1, max: 1, ph: 0 }, fala(1.6, 0)));
  }
  // latawce na sznurkach i balony przy pomoście
  KR_LAT.forEach(([x, y, s, a, c, X, Y], i) => widac(x) && krLatawiec(x + 9 * fala(0.8, i * 2), y + 6 * fala(1.1, i + 1), s, a + 0.1 * fala(1.3, i * 2), c, X, Y));
  krStyl("laka");
  for (const [n, x, s, pal] of [
    ["krBa1", 1446, 0.46],
    ["krBa2", 1590, 0.54, KR_BLEKIT],
  ])
    if (widac(x))
      dmIn(x, 436, s, 0, () =>
        tpKolysz(w(x), 0.02, () =>
          dmSprite(n, s * k, [-46, -148, 46, 10], () => {
            const o = Object.assign({}, OZ);
            Object.assign(OZ, pal);
            ozBalonGora();
            Object.assign(OZ, o);
          }),
        ),
      );
}
// Obłoczki nad zamkniętymi mapami; u – 0…1 rozsuwanie na boki po wygranej
function krObloczki() {
  KR_M.forEach((m, i) => {
    const an = KR.an && KR.an.i === i,
      u = an ? Math.min(1, (T - KR.an.t0 - 0.5) / KR_AN) : 0;
    if (u >= 1 || (krOtwarta(i) && !an)) return void (an && (KR.an = null));
    const e = u <= 0 ? 0 : u * u * (3 - 2 * u),
      cx = m.ch.reduce((s, c) => s + c[0], 0) / (m.ch.length || 1);
    m.ch.forEach(([x, y, r], j) => {
      const f = CALM ? 0 : 1;
      ctx.globalAlpha = 0.95 * (1 - e);
      krObloczek(x + 3 * f * Math.sin(0.4 * T + j * 2 + i) + (CALM ? 0 : (x < cx ? -1 : 1) * 110 * e), y - 14 * f * e + 1.2 * f * Math.sin(0.7 * T + j), r);
    });
    ctx.globalAlpha = 1;
  });
}
// ---------- punkty map ----------
function krPunkt(m, i) {
  const nowy = KR.an && KR.an.i === i && T - KR.an.t0 < 1.8, // jeszcze pod kłódką, obłoczki dopiero się rozsuwają
    z = !krOtwarta(i) || nowy,
    cel = !z && !krWygrana(i),
    R = cel ? 27 : 23,
    { x, y } = m,
    c = z ? ["#8C86AE", "#C2BDD8", "#DDD9EC"] : cel ? ["#C97A2E", "#FFC65C", "#FFE3A0"] : ["#6556B0", "#9A86E2", "#C9BEF5"];
  if (cel && !CALM) {
    const p = (0.45 * T) % 1; // spokojny krąg: tu grasz teraz
    ctx.strokeStyle = `rgba(255,236,170,${0.8 * (1 - p)})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(x, y + 3, R + 6 + 15 * p, (R + 6 + 15 * p) * 0.7, 0, 0, 6.283);
    ctx.stroke();
  }
  for (const [k, dx, dy, r] of [
    ["rgba(60,50,110,.28)", 4, 9, R + 4],
    ["#FFFAF0", 0, 3, R + 5],
    [c[0], 0, 5, R],
    [c[1], 0, 0, R],
    [c[2], 0, -0.5, R * 0.78],
    [c[1], 0, 0.8, R * 0.76],
  ])
    ((ctx.fillStyle = k), ell(x + dx, y + dy, r, r * 0.7));
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if (z) krKlodka(x, y);
  else {
    ctx.fillStyle = cel ? "#7A4A1E" : "#FFFFFF";
    ctx.font = TDF(900, 19);
    ctx.fillText(i + 1, x, y + 1);
    const g = TDS.stars[m.lv] || 0,
      gt = TDS.tru.stars[m.lv] || 0; // za trudny poziom: różowa
    [-1, 0, 1].forEach((j) => krGwiazda(x + j * 17, y - 27 - (j ? 0 : 5), j ? 7.4 : 8.6, j + 1 < gt ? 2 : j + 1 < g ? 1 : 0));
  }
  ctx.font = TDF(800, 14);
  const w = ctx.measureText(m.n).width + 22;
  ctx.fillStyle = "rgba(80,66,140,.3)";
  rr(x - w / 2, y + 26, w, 22, 11);
  ctx.fill();
  ctx.fillStyle = z ? "rgba(240,238,250,.95)" : "#FFFDF8";
  rr(x - w / 2, y + 24, w, 22, 11);
  ctx.fill();
  ctx.fillStyle = z ? "#776C9F" : "#4B3F78";
  ctx.fillText(m.n, x, y + 35.5);
  ctx.textBaseline = "alphabetic";
}
function krKlodka(x, y) {
  ozLinia("#FFFFFF", 2.6, () => ctx.arc(x, y - 3.5, 4.4, Math.PI, 0));
  ctx.fillStyle = "#FFFFFF";
  rr(x - 6.5, y - 3.5, 13, 10, 2.6);
  ctx.fill();
}
// myszka przy punkcie, przodem do niego
function krMysz([x, y]) {
  const s = Object.assign({}, P),
    w = won;
  Object.assign(P, { x: x - 12, y: y - 20, face: -1, vx: 0, sq: 0, joy: 0, shield: false, inv: 0, scared: false });
  won = false;
  drawMouse();
  Object.assign(P, s);
  won = w;
}
// przy „Mniej ruchu” zegar na czas rysowania stoi, więc nie rusza się też wieloryb ani ogonek myszki
function krStoi(f) {
  const t = T;
  if (CALM) T = 0.6;
  try {
    f();
  } finally {
    T = t;
  }
}
// ---------- cały ekran ----------
function krRysuj() {
  if (KR.td !== TD) krWejscie();
  const dt = Math.min(0.1, Math.max(0, T - KR.t)),
    k = krSkala(),
    cel = krCel();
  KR.t = T;
  krPatrz(KR.cx); // po zmianie rozmiaru okna
  KR.x = Math.abs(KR.cx - KR.x) < 0.3 ? KR.cx : KR.x + (KR.cx - KR.x) * (1 - Math.exp(-9 * dt));
  krWarstwy();
  ctx.save();
  ctx.scale(k, k);
  ctx.translate(-Math.round(KR.x * k * S * dpr) / (k * S * dpr), (VH / k - KR_H) / 2);
  krKopia(KR.tyl);
  krStoi(krRuch);
  krKopia(KR.przod);
  krSpr("krWk", 1687.4, 163.8, 1.12, 0.2 + (CALM ? 0 : 0.35 * T), [-40, -40, 40, 40], krWiatraczek);
  krObloczki();
  for (const [x, y, s, m, f] of [
    [330, 116, 0.62, 1, 0],
    [740, 108, 0.6, -1, 3],
  ]) {
    const p = CALM ? 0 : Math.sin(0.5 * T + f);
    krWiatr(x + 16 * p * m, y, s, m, `rgba(255,255,255,${0.72 + 0.22 * p})`);
  }
  KR_M.forEach(krPunkt);
  if (cel < KR_M.length) krSpr("krKl", KR_M[cel].kl[0], KR_M[cel].kl[1], 1, 0, [-18, -18, 26, 22], () => krKlebek(0, 0, 13));
  krStoi(() => krMysz(KR_M[krMyszka()].mysz));
  ctx.restore();
  krPasek();
}
function krPasek() {
  tdBtn(8, 9, 90, 26, "Fasolka", () => openMenu("start"), { ico: "back", fs: 11.5, pole: 3 }); // wyjście do menu Fasolki
  tdBtn(8, 43, 90, 26, "Co i jak?", tdRulesOpen, { ico: "book", fs: 11.5, pole: 3 }); // 28i
  // Ulepszenia za gwiazdki (33d); kółko z liczbą, gdy jest co wydać
  const wolne = tdDrzFree();
  tdBtn(8, 77, 90, 26, "Ulepszenia", tdDrzOpen, { ico: "star", fs: 11.5, pole: 3 });
  if (wolne > 0 && tdDrzMozna()) ((ctx.fillStyle = "#E0567C"), circ(97, 79, 8.5), tdDataText(String(wolne), 97, 83, TDF(900, 11), "#FFFFFF", "center"));
  tdBtn(VW - 138, VH - 36, 94, 26, "Kraina Snu", () => krOtworz(KR_SEN), { ico: "cloud", fs: 11.5, pole: 4 });
  const w = 176,
    x = (VW - w) / 2,
    g = KR_M.reduce((s, m) => s + (m.lv === undefined ? 0 : (TDS.stars[m.lv] || 0) + (TDS.tru.stars[m.lv] || 0)), 0); // zwykły i trudny poziom
  uiSlab(x, 9, w, 26, 13);
  ctx.fillStyle = TDUI.title;
  ctx.font = TDF(900, 13.5);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("Kraina Wiatru", x + 14, 23);
  krGwiazda(x + w - 52, 22, 6.2, 1);
  ctx.fillStyle = TDUI.title;
  ctx.font = TDF(800, 12);
  ctx.textAlign = "right";
  ctx.fillText(`${g}/${6 * KR_M.length}`, x + w - 13, 23);
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "center";
  ctx.fillStyle = TDUI.sub;
  ctx.font = TDF(600, 10);
  ctx.fillText("beta · " + GAME_VERSION, VW / 2, VH - 6); // numer do zgłoszeń od testerów
  // małe strzałki w dolnych rogach, tylko gdy jest dokąd przesunąć
  const max = KR_W - krSzer();
  for (const m of [-1, 1]) {
    if (m < 0 ? KR.cx < 4 : KR.cx > max - 4) continue;
    const ax = m < 0 ? 24 : VW - 24,
      ay = VH - 23;
    ctx.fillStyle = UI_KOL.violet[1];
    circ(ax, ay + 2.4, 13);
    ctx.fillStyle = UI_KOL.violet[0];
    circ(ax, ay, 13);
    ozLinia("#FFF", 3, () => {
      ctx.moveTo(ax - 2.4 * m, ay - 5.4);
      ctx.lineTo(ax + 3 * m, ay);
      ctx.lineTo(ax - 2.4 * m, ay + 5.4);
    });
    TDui.push({ x: ax - 22, y: ay - 22, w: 44, h: 44, fn: () => (krPatrz(KR.cx + m * 0.65 * krSzer()), tdSfx("tap")) });
  }
}
// ---------- karta mapy ----------
function krOtworz(i) {
  KR.karta = i;
  KR.ask = KR.tru = 0;
  tdGraCzyt();
  tdSfx("tap");
}
function krZamknij() {
  KR.karta = -1;
  tdSfx("tap");
}
// następna mapa krainy po mapie lv (undefined – nie ma albo jeszcze nie powstała)
const krNast = (lv) => {
  const i = KR_M.findIndex((m) => m.lv === lv);
  return i >= 0 && KR_M[i + 1] ? KR_M[i + 1].lv : undefined;
};
// numer mapy w TD_LEVELS na otwartej karcie (undefined – mapa jeszcze nie powstała)
const krKartaLv = () => (KR.karta === KR_SEN ? TD_LEVELS.findIndex((L) => L.sky && L.sky.tp === TP_M3) : KR_M[KR.karta].lv);
// nowa = 1 – od pierwszej fali, w innym razie wraca do zapisanej gry, jeśli jest (33e)
function krGraj(nowa) {
  const lv = krKartaLv();
  if (lv === undefined || !tdLvOpen(lv)) return krZamknij();
  KR.karta = -1;
  nowa === 1 ? tdStart(lv, KR.tru) : tdGraGo(lv, KR.tru);
  tdSfx("build");
}
// woła drawTD (26c) po przycisku Menu, żeby karta była nad nim
function krKarta() {
  if (KR.karta < 0) return;
  TDui = []; // pod kartą nic nie reaguje
  const lv = krKartaLv(),
    L = TD_LEVELS[lv],
    open = L && tdLvOpen(lv),
    m = KR_M[KR.karta],
    tru = L && open, // można wybrać trudny poziom
    W = tdWyn(tru && KR.tru),
    dol = L && L.zyw ? 28 : 0, // wiersz „Najlepsze wieże”
    w = 360,
    h = 232 + dol + (tru ? 34 : 0),
    x = (VW - w) / 2,
    y = (VH - h) / 2 + 8,
    px = x + 16,
    py = y + 44,
    pw = 132,
    ph = 124 + dol,
    tx = px + pw + 14,
    tw = x + w - 16 - tx;
  ctx.fillStyle = "rgba(46,42,85,.4)";
  ctx.fillRect(0, 0, VW, VH);
  TDui.push({ x: 0, y: 0, w: VW, h: VH, fn: krZamknij }, { x, y, w, h, fn: () => {} });
  uiWindow(x, y, w, h, m ? m.n : L.name, "", krZamknij);
  // obrazek: wycinek mapy, a gdy jeszcze jej nie ma – wycinek krainy
  ctx.save();
  rr(px, py, pw, ph, 14);
  ctx.clip();
  if (L) tdLevelPic(lv, px, py, pw, ph);
  else {
    const [ox, oy, b] = m.ob,
      q = KR.tyl.width / KR_W,
      sh = (b * ph) / pw;
    for (const c of [KR.tyl, KR.przod]) ctx.drawImage(c, (ox - b / 2) * q, Math.max(0, oy - sh / 2) * q, b * q, sh * q, px, py, pw, ph);
    // wiatraczek pałacu jest ruchomy, więc nie ma go w warstwach
    dmIn(px, py, pw / b, 0, () => {
      ctx.translate(b / 2 - ox, sh / 2 - oy);
      dmIn(1687.4, 163.8, 1.12, 0.2, krWiatraczek);
    });
  }
  ctx.restore();
  ctx.strokeStyle = UI.line;
  ctx.lineWidth = 2;
  rr(px, py, pw, ph, 14);
  ctx.stroke();
  const napis = (s, yy, c, f) => ((ctx.textAlign = "left"), (ctx.fillStyle = c), (ctx.font = f), ctx.fillText(s, tx, yy, tw)),
    akapit = (s, yy) => ((ctx.font = TDF(700, 13)), tdWrap(s, tw).forEach((l, i) => napis(l, yy + 17 * i, TDUI.text, TDF(700, 13))));
  if (!L) {
    napis("Mapa w budowie", py + 34, TDUI.title, TDF(900, 15));
    akapit("Ta mapa jeszcze powstaje. Otworzy się w jednej z następnych wersji gry.", py + 56);
  } else {
    // gwiazdki po lewej, żeby nie wchodziły pod krzyżyk
    for (let i = 0; i < 3; i++) krGwiazda(tx + 11 + 25 * i, py + 12, 10, i < (W.stars[lv] || 0) ? (W === TDS ? 1 : 2) : 0);
    const d = L.cardDiff || L.diff;
    for (let i = 0; i < 3; i++) uiIco("cloud", tx + 9 + 20 * i, py + 39, 0.95, i < d ? TDUI.violet : "#DDD4EE");
    ctx.textAlign = "left";
    ctx.fillStyle = TDUI.text;
    ctx.font = TDF(800, 12.5);
    ctx.fillText(["Łatwa", "Średnia", "Trudna"][d - 1], tx + 66, py + 43.5);
    // boss mapy
    const b = L.boss || "boss";
    ctx.fillStyle = "#EFE8FA";
    rr(tx, py + 56, tw, 42, 12);
    ctx.fill();
    tdFoeIcon(b, tx + 25, py + 78 + (b === "kro" ? 3 : 0), 0.44);
    ctx.fillStyle = TDUI.sub;
    ctx.font = TDF(700, 10.5);
    ctx.fillText("Boss", tx + 52, py + 72);
    ctx.fillStyle = TDUI.title;
    ctx.font = TDF(800, 12.5);
    ctx.fillText(TD_EN[b].n, tx + 52, py + 87, tw - 58);
    // żywioł mapy (24h): jakie wieże biją tu najmocniej
    if (L.zyw) {
      const zz = zyNaMape(L);
      ctx.fillStyle = ZY[zz[0]].cl;
      rr(tx, py + 103, tw, 22, 11);
      ctx.fill();
      zz.forEach((z, i) => zyIko(z, tx + 13 + 17 * i, py + 114, 6.5));
      tdDataText("Mocne wieże: " + zyLaczZ(zz.map((z) => ZY[z].d)), tx + 7 + 17 * zz.length, py + 118, TDF(800, 11.5), TDUI.title, "left", tw - 13 - 17 * zz.length);
    }
    const inf = W.inf[lv] || 0,
      best = W.best[lv] || 0;
    napis(
      !open
        ? "Najpierw wygraj:"
        : W.won[lv]
          ? inf > TD_FAR
            ? `Bez końca: fala ${inf}`
            : W.w100[lv]
              ? "Setna fala pokonana!"
              : inf
                ? `Wyzwanie: fala ${inf} ze 100`
                : "Wygrana! Wyzwanie: 100 fal"
          : best
            ? `Najdalej: fala ${best} z ${L.waves}`
            : W !== TDS
              ? `Zdrowie stworów +${Math.round(100 * (TRU.hp - 1))}%, karta co ${TRU.karty[0]} fal`
              : `${L.waves} fal, potem wyzwanie do ${TD_FAR}`,
      py + 119 + dol,
      open ? TDUI.text : TDUI.sub,
      TDF(700, 12),
    );
  }
  const bx = x + 16,
    by = y + h - 50,
    bw = w - 32;
  // zwykły i trudny poziom (24i): osobne gwiazdki i osobne zapisy
  if (tru)
    [["Zwykły", 0], ["Trudny", 1]].forEach(([s, t]) => {
      const kx = bx + t * (bw / 2 + 4),
        kw = bw / 2 - 4,
        on = KR.tru === t;
      tdBtn(kx, by - 34, kw, 26, "", () => ((KR.tru = t), (KR.ask = 0), (PRZYG.lv = -1), tdSfx("tap")), { violet: on, soft: 1, pole: 2 });
      // napis razem z gwiazdkami na środku przycisku
      ctx.font = TDF(800, 13);
      const nw = ctx.measureText(s).width,
        nx = kx + (kw - nw - 47) / 2;
      tdDataText(s, nx, by - 16.5, TDF(800, 13), UI_KOL[on ? "violet" : "soft"][2]);
      for (let i = 0; i < 3; i++) krGwiazda(nx + nw + 13 + 14 * i, by - 21.5, 5, i < (tdWyn(t).stars[lv] || 0) ? 1 + t : 0);
    });
  const gra = open && tdGra(lv, KR.tru);
  if (gra) {
    // zapisana gra: wróć do niej albo zacznij od nowa (drugie dotknięcie potwierdza)
    const b2 = 112;
    tdBtn(bx, by, bw - b2 - 8, 36, `Graj dalej: fala ${gra.wave + 1}`, krGraj, { primary: 1, ico: "play", fs: 14 });
    tdBtn(bx + bw - b2, by, b2, 36, KR.ask ? "Na pewno?" : "Od nowa", () => (KR.ask ? krGraj(1) : ((KR.ask = 1), tdSfx("tap"))), { soft: 1, violet: KR.ask, ico: "again", fs: 13 });
  } else if (open) tdBtn(bx, by, bw, 36, W.won[lv] ? "Zagraj jeszcze raz" : "Graj", krGraj, { primary: 1, ico: "play", fs: 15 });
  else tdBtn(bx, by, bw, 36, L ? TD_LEVELS[L.req !== undefined ? L.req : lv - 1].name : "Wróć na mapę krainy", krZamknij, { soft: 1, ico: L ? "" : "back", fs: 14 });
}
// ---------- dotyk i klawisze ----------
function krTap(x, y) {
  if (!krWolny()) return;
  const k = krSkala(),
    mx = x / k + KR.x,
    my = (y - (VH - KR_H * k) / 2) / k,
    // punkt razem z gwiazdkami i podpisem
    i = KR_M.findIndex((m) => Math.abs(mx - m.x) < 52 && my > m.y - 42 && my < m.y + 52);
  if (i >= 0) krOtworz(i);
}
// zwraca true, gdy klawisz coś zrobił
function krKey(k) {
  if (k === "Enter" || k === "Space") KR.karta >= 0 ? krGraj() : krOtworz(krMyszka());
  else if ((k === "Escape" || k === "KeyP") && KR.karta >= 0) krZamknij();
  else if ((k === "ArrowLeft" || k === "ArrowRight") && KR.karta < 0) krPatrz(KR.cx + (k === "ArrowLeft" ? -1 : 1) * 0.4 * krSzer());
  else return false;
  return true;
}
