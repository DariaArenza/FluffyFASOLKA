// 29c_niebo_dane_panel.js — Little Bean Defense: okienko „Dokładne dane” (odpowiednik js/45 z Fasolki), rysowane na płótnie.
// Zakładki: Stwory (zdrowie, pancerz, szybkość, moce i ile trafień trzeba – dla wybranej fali), Wieże (tabela 4 poziomów), Jak liczyć.
// Otwiera je przycisk w Menu (29d) i przycisk „Dokładne dane” w Zasadach gry (28i). Otwarte zatrzymuje grę (updateTD w 25b)
// i przejmuje dotyk (zeruje TDui). Wszystkie liczby biorą się z TD_EN, TD_TOWERS i tych samych wzorów co walka (tdHpMul, tdArmDmg).
const TD_DATA = { open: false, tab: 0, foe: 0, tow: 0, lv: 0, table: false, n: 0, cache: {} }; // lv – poziom na karcie wieży (4 = druga droga), table – tabela wszystkich poziomów
const TD_FOE_TXT = {
  lat: "Szybki i słaby, leci w stadzie. Dobra na niego wieża gromu.",
  chm: "Wolny, ale dużo wytrzyma i zasłania innych.",
  kpt: "Pancerz odejmuje się od każdego trafienia, więc lepsze są rzadsze, mocne ciosy albo przebicie pancerza.",
  por: "Podmuchem przyspiesza stwory obok (nie siebie, innych Porywaczy ani bossa). Pokonaj go najpierw.",
  duch: "Co chwilę osłania się mgłą i wtedy dostaje mniej obrażeń.",
  bal: "Po pęknięciu wysypują się z niego trzy małe latawce. Dobra na niego wieża gromu.",
  par: "Idzie z przodu i parasolem przyjmuje pierwsze 6 ciosów za stwory tuż za sobą. Najszybciej zużyją go częste strzały i piorun.",
  zaj: "Co kilka sekund robi długi skok i przelatuje nad kawałkiem drogi. W skoku nic go nie spowalnia.",
  sli: "Bardzo wolny. Zostawia mgiełkę, w której leczą się inne stwory (oprócz bossów i ślimaków). Pokonaj go, zanim nadejdzie reszta.",
  isk: "Lecą parą. Gdy pokonasz jedną, po chwili wraca do siostry. Pokonaj obie szybko – monety dostaniesz dopiero za parę.",
  pus: "Mała i szybka. Wyrasta z nasionek, które gubi Królowa dmuchawców.",
  kro: "Boss. Co kilka sekund gubi nasionka, a z nich wyrastają siewki. Przyda się wieża, która rani wiele stworów.",
  kot: "Boss. Jedzie na kłębku i oplątuje wieże włóczką. Oplątana wieża nie działa – dotknij jej, aby ją rozplątać.",
  boss: "Boss z pancerzem. Jego grzmot na chwilę ogłusza pobliskie wieże.",
};
const tdDataL = () => TD.L || TD_LEVELS[0];
// tow – która wieża ma być wybrana (klucz); otwarte z Zasad gry wraca do nich po zamknięciu (back)
function tdDataOpen(tab, tow) {
  const L = tdDataL();
  TD_DATA.back = TD_RULES.open;
  if (tow) (TD_DATA.tow = tdDataTow().indexOf(tow)), (TD_DATA.lv = 0), (TD_DATA.table = false);
  TD_RULES.open = false;
  TD.menu = null;
  TD_DATA.open = true;
  TD_DATA.tab = tab || 0;
  // trwająca fala, a w przerwie – następna
  TD_DATA.n = !TD.L ? 0 : TD.mode === "wave" ? TD.wave - 1 : Math.min(TD.wave, L.waves - 1);
  tdSfx("tap");
}
function tdDataClose() {
  TD_DATA.open = false;
  TD_RULES.open = !!TD_DATA.back;
  tdSfx("tap");
}
function tdDataKey(k) {
  const D = TD_DATA,
    d = k === "ArrowLeft" ? -1 : k === "ArrowRight" ? 1 : 0;
  if (k === "Escape" || k === "KeyP") tdDataClose();
  else if (d && D.tab === 0) tdDataWave(d);
  else if (d && D.tab === 1) D.tow = (D.tow + d + tdDataTow().length) % tdDataTow().length;
}
function tdDataWave(d) {
  TD_DATA.n = Math.max(0, Math.min(tdDataL().waves - 1, TD_DATA.n + d));
  tdSfx("tap");
}
// Skład wszystkich fal mapy: cnt[n][rodzaj] – ile sztuk, weak[n] – najmniejszy mnożnik zdrowia słabszych bossów
function tdDataWaves(L) {
  const c = TD_DATA.cache;
  if (c[L.id]) return c[L.id];
  const cnt = [],
    weak = [];
  for (let n = 0; n < L.waves; n++) {
    cnt[n] = {};
    for (const [t, , mul] of tdWave(L, n)) {
      cnt[n][t] = (cnt[n][t] || 0) + 1;
      if (mul && mul < 1) weak[n] = Math.min(weak[n] || 1, mul);
    }
  }
  return (c[L.id] = { cnt, weak });
}
// Statystyki stwora t w fali o indeksie n – te same wzory co tdSpawn (25)
function tdFoeStats(L, t, n) {
  const d = TD_EN[t];
  return { hp: Math.round(d.hp * tdHpMul(L, t, n)), sp: Math.round(d.sp * (1 + 0.025 * n)) };
}
// Obrażenia jednego trafienia wieży k (poziom lv) w stwora t, po odjęciu pancerza; bez altany, wiatraczka i mgły
function tdDataHit(k, lv, t) {
  const w = TD_TOWERS[k];
  return tdArmDmg(t, w.dmg[lv] * (k === "kry" && TD_EN[t].boss ? TD_KRY_BOSS : 1), !!(w.pierce && w.pierce[lv]));
}
const tdNum1 = (x) => String(Math.round(10 * x) / 10).replace(".", ",");
function tdFoeTags(t) {
  const d = TD_EN[t],
    a = [];
  if (d.gust) a.push(`podmuch co ${tdNum(d.gust[0])} s · zasięg ${d.gust[1]} · szybkość ×${tdNum(d.gust[2])} przez ${tdNum(d.gust[3])} s`);
  if (d.mist) a.push(`mgła co ${tdNum(d.mist[0])} s na ${tdNum(d.mist[1])} s · −${Math.round(100 - 100 * d.mist[2])}% obrażeń`);
  if (d.stun) a.push(`grzmot co ${tdNum(d.stun[0])} s · zasięg ${d.stun[1]} · ogłusza na ${tdNum(d.stun[2])} s`);
  if (d.weln) a.push(`włóczka co ${tdNum(d.weln[0])} s · zasięg ${d.weln[1]} · oplątuje na ${tdNum(d.weln[2])} s`);
  if (d.split) a.push(`po pęknięciu ${d.split[1]} × ${TD_EN[d.split[0]].n}`);
  if (d.umb) a.push(`parasol przyjmuje ${d.umb[0]} ciosów · osłania ${d.umb[1]} za sobą`);
  if (d.jump) a.push(`skok co ${tdNum(d.jump[0])} s · o ${d.jump[1]} dalej`);
  if (d.fog) a.push(`mgiełka leczy ${Math.round(100 * d.fog[3])}% zdrowia na sekundę · znika po ${tdNum(d.fog[1])} s`);
  if (d.twin) a.push(`wraca po ${tdNum(d.twin)} s z 60% zdrowia, dopóki leci siostra`);
  if (d.seed) a.push(`${d.seed[1]} nasionka co ${tdNum(d.seed[0])} s`);
  if (d.noCloud) a.push("gęsta chmura go nie spowalnia");
  a.push(tdHeavy({ t }) ? "ciężki: Podmuch tylko spowalnia" : "Podmuch go cofa");
  return a;
}
// Wiersze tabeli wieży k: [nazwa, [4 wartości]]
function tdTowerRows(k) {
  const t = TD_TOWERS[k],
    L4 = t.only4 ? [3] : t.lv4b ? [0, 1, 2, 3, 4] : [0, 1, 2, 3], // z drugą drogą 4. poziomu
    pc = (f) => "−" + Math.round(100 - 100 * f) + "%",
    dps = (i, m) => tdNum1((t.dmg[i] * (m || 1)) / t.rate[i]),
    row = (n, f) => [n, L4.map(f)],
    out = [row("Cena poziomu", (i) => (t.only4 ? TD_MERGE + "◆" : i ? t.up[Math.min(i, 3) - 1][0] + (t.up[Math.min(i, 3) - 1][1] ? ` +${t.up[Math.min(i, 3) - 1][1]}◆` : "") : t.cost + (t.mut ? ` +${TD_MERGE}◆` : "")))];
  if (t.dmg[0]) {
    out.push(row("Obrażenia", (i) => t.dmg[i]), row("Strzał co", (i) => tdNum(t.rate[i]) + " s"), row("Obrażenia na sekundę", (i) => dps(i)));
  }
  if (t.multi) out.push(row("Celów naraz", (i) => t.multi[i] || 1));
  if (k === "bur") out.push(row("…w bossa (×" + tdNum(TD_KRY_BOSS) + ")", (i) => dps(i, TD_KRY_BOSS)));
  if (k === "kry") out.push(row("…w bossa (×" + tdNum(TD_KRY_BOSS) + ")", (i) => dps(i, TD_KRY_BOSS)), row("Przebija pancerz", (i) => (t.pierce[i] ? "tak" : "–")));
  if (k === "grom") {
    // suma obrażeń kolejnych przeskoków: 1 + 0,7 + 0,49 + …
    const sum = (n) => (1 - Math.pow(TD_GROM_JUMP, n)) / (1 - TD_GROM_JUMP);
    out.push(row("Trafia stworów", (i) => t.chain[i]), row("…na sekundę w grupę", (i) => dps(i, sum(t.chain[i]))), row("Przeskakuje najdalej o", () => TD_GROM_HOP));
  }
  if (k === "pod") out.push(row("Cofa o", (i) => t.kb[i]), row("Spowalnia ciężkie", (i) => (t.heavy[i] ? "bossa " : "") + pc(t.hslow[i])), row("Cofa ciężkie o", (i) => (t.heavy[i] ? t.kb[i] * t.heavy[i] : "–")), row("Cofa też stwory obok", (i) => (i === 3 ? "do " + TD_POD_NEAR : "–")));
  if (k === "wia") out.push(row("Spowalnia", (i) => pc(t.slow[i])), row("Działa jeszcze po wyjściu", () => tdNum(TD_WIA_LAST) + " s"), row("Obrażenia innych wież", (i) => (t.weak[i] ? "+" + Math.round(100 * t.weak[i]) + "%" : "–")));
  if (k === "alt") out.push(row("Przerwa między strzałami", (i) => pc(1 - t.haste[i])), row("Strzałów na sekundę", (i) => "+" + Math.round(100 / (1 - t.haste[i]) - 100) + "%"), row("Obrażenia innych wież", (i) => (t.amp[i] ? "+" + Math.round(100 * t.amp[i]) + "%" : "–")));
  if (t.reach) out.push(row("Zasięg innych wież", (i) => (t.reach[i] ? "+" + Math.round(100 * t.reach[i]) + "%" : "–")));
  if (t.mut) {
    if (t.area) out.push(row("Krąg rażenia", (i) => t.area[i]));
    if (k === "lod") out.push(row("Stwory obok dostają", (i) => tdNum1(t.dmg[i] * TD_LOD_NEAR)));
    if (t.chain) out.push(row("Piorun w stwory obok", (i) => `${t.chain[i] - 1} × ${tdNum1(t.dmg[i] * TD_BUR_ARC)}`));
    if (t.slow) out.push(row("Spowalnia", (i) => pc(t.slow[i])));
    if (t.stop) out.push(row(`Zatrzymuje (raz na ${TD_STOP_IM} s) na`, (i) => tdNum(t.stop[i]) + " s"), row("Bossa spowalnia", () => pc(TD_STOP_BOSS)));
    if (t.kb) out.push(row("Cofa o", (i) => t.kb[i]), row("Cofa ciężkie o", (i) => Math.round(t.kb[i] * t.heavy[i])), row("Bossa spowalnia", (i) => pc(t.hslow[i])));
    if (t.haste) out.push(row("Przerwa innych wież", (i) => pc(1 - t.haste[i])));
    if (t.pierce) out.push(row("Przebija pancerz", (i) => (t.pierce[i] ? "tak" : "–")));
  }
  out.push(row("Zasięg", (i) => tdRngTxt(t.rng[i])));
  return out;
}
function tdDataCalc() {
  const ex = TD_TOWERS.kry.dmg[0],
    ar = TD_EN.kpt.armor;
  return [
    ["🛡", `Pancerz: od każdego trafienia odejmij pancerz, ale zostaje co najmniej ${Math.round(100 * TD_ARM_MIN)}% ciosu. Kryształowa ${ex} − pancerz ${ar} = ${tdNum(tdArmDmg("kpt", ex))}.`],
    ["=", "Kolejność: obrażenia → premia altany → minus pancerz → premia wiatraczka → mgła."],
    ["◎", "Zasięg i szybkość mają tę samą miarę: stwór o szybkości 30 przechodzi 60 w 2 s."],
    ["🐌", "Spowolnienia się nie sumują, działa najsilniejsze. Dwie altany też nie."],
    [">>>", "Droga: wiatr ×1,6 szybkości, gęsta chmura ×0,6, wodospad ×2."],
    ["↩", `Podmuch cofa jednego stwora najwyżej o ${TD_KB_MAX} łącznie, potem już tylko rani.`],
    ["🌊", "Z każdą falą stwory mają więcej zdrowia i są szybsze o 2,5% wartości z 1. fali."],
  ];
}

// ---------- rysowanie ----------
function tdDataDraw() {
  const D = TD_DATA;
  if (!D.open) return;
  TDui = []; // pod okienkiem nic nie reaguje
  const w = Math.min(VW - 24, 560),
    h = Math.min(VH - 16, 336),
    x = (VW - w) / 2,
    y = (VH - h) / 2;
  ctx.fillStyle = "rgba(46,42,85,.45)";
  ctx.fillRect(0, 0, VW, VH);
  TDui.push({ x: 0, y: 0, w: VW, h: VH, fn: tdDataClose }, { x, y, w, h, fn: null });
  uiWindow(x, y, w, h, "", "", tdDataClose);
  ["Stwory", "Wieże", "Jak liczyć"].forEach((s, i) => tdBtn(x + 14 + 94 * i, y + 11, 88, 27, s, () => ((D.tab = i), tdSfx("tap")), { violet: D.tab === i, soft: 1, fs: 12 }));
  if (D.tab === 2) return void tdDataCalcDraw(x, y, w);
  // lewa kolumna: obrazki do wyboru
  const list = D.tab ? tdDataTow() : TD_EORD,
    sel = D.tab ? D.tow : D.foe,
    st = D.tab ? 45 : 38.5; // dwie kolumny obrazków
  list.forEach((k, i) => {
    const cx = x + 32 + 45 * (i % 2),
      cy = y + 68 + st * Math.floor(i / 2);
    ctx.fillStyle = i === sel ? "#D6C6F5" : "#F4EFFA";
    rr(cx - 20.5, cy - st / 2 + 2, 41, st - 4, 11);
    ctx.fill();
    ctx.save();
    if (D.tab) {
      const s = TD_TOWERS[k].mut ? 0.42 : 0.56; // połączone wieże są wyższe
      ctx.translate(cx, cy + 5 + (s < 0.5 ? 4 : 0));
      ctx.scale(s, s);
      tdTower({ k, x: 0, y: 14, lv: 0, anim: 0, cd: 1, stun: 0 });
    } else {
      const b = TD_EN[k].boss;
      tdFoeIcon(k, cx, cy + (k === "kro" ? 4 : k === "par" || k === "bal" ? 2 : 1), b ? 0.42 : k === "par" || k === "bal" ? 0.8 : 0.88);
    }
    ctx.restore();
    TDui.push({ x: cx - 22, y: cy - st / 2, w: 44, h: st, fn: () => (D.tab ? (D.tow = i) : (D.foe = i), tdSfx("tap")) });
  });
  (D.tab ? tdDataTower : tdDataFoe)(x + 112, y + 50, w - 128);
}
// Wieże do zbudowania, a za nimi połączone (24e)
const tdDataTow = () => [...TD_TORD, ...TD_MIXORD];
function tdDataText(s, x, y, font, color, align, maxW) {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align || "left";
  ctx.fillText(s, x, y, maxW);
}
// Tabela: nagłówek „poziom 1–4” i wiersze [nazwa, 4 wartości]; zwraca dolną krawędź
function tdDataTable(x, y, w, title, rows, rh, k0) {
  const N = rows[0][1].length; // 4 poziomy albo 5 kolumn, gdy 4. ma dwie drogi
  const c0 = w * (k0 || 0.4),
    cw = (w - c0) / N;
  tdDataText(title, x + 8, y + 12, TDF(800, 10), TDUI.sub);
  for (let i = 0; i < N; i++) tdDataText(N === 5 ? (i < 3 ? "poz. " + (i + 1) : "4. droga " + (i - 2)) : "poziom " + (i + 1), x + c0 + cw * (i + 0.5), y + 12, TDF(800, 10), TDUI.sub, "center");
  y += 18;
  rows.forEach(([name, vals], r) => {
    if (r % 2 === 0) {
      ctx.fillStyle = "#F4EFFA";
      rr(x, y, w, rh, 6);
      ctx.fill();
    }
    const by = y + rh / 2 + 4;
    tdDataText(name, x + 8, by, TDF(700, 11), TDUI.text, "left", c0 - 12);
    vals.forEach((v, i) => tdDataText(String(v), x + c0 + cw * (i + 0.5), by, TDF(800, 11.5), TDUI.title, "center", cw - 4));
    y += rh;
  });
  return y;
}
function tdDataFoe(x, y, w) {
  const D = TD_DATA,
    L = tdDataL(),
    t = TD_EORD[D.foe],
    d = TD_EN[t],
    W1 = tdDataWaves(L),
    cnt = W1.cnt[D.n][t] || 0,
    s = tdFoeStats(L, t, D.n),
    first = W1.cnt.findIndex((c) => c[t]);
  // nazwa, liczba sztuk i wybór fali
  tdDataText(d.n, x, y + 17, TDF(900, 17), TDUI.title);
  const nw = ctx.measureText(d.n).width;
  tdDataText(cnt ? `×${cnt} w tej fali` : first > D.n ? `pojawi się w fali ${first + 1}` : d.child ? "wyrasta z nasionek królowej" : first < 0 ? "nie ma go na tej mapie" : "nie w tej fali", x + nw + 10, y + 16, TDF(800, 11), cnt ? TDUI.accD : TDUI.sub, "left", w - nw - 156);
  const sx = x + w - 138;
  tdBtn(sx, y - 1, 32, 26, "‹", () => tdDataWave(-1), D.n > 0 ? { fs: 15 } : { off: 1, fs: 15 });
  tdDataText(`Fala ${D.n + 1}/${L.waves}`, sx + 69, y + 16, TDF(800, 12), TDUI.title, "center", 70);
  tdBtn(sx + 106, y - 1, 32, 26, "›", () => tdDataWave(1), D.n < L.waves - 1 ? { fs: 15 } : { off: 1, fs: 15 });
  // kafelki statystyk
  const tiles = [
      [s.hp, "zdrowie", "#FFE3EA"],
      [d.armor || "brak", "pancerz", "#E4E6FA"],
      [s.sp, "szybkość", "#DDF3F6"],
      [d.lives, "zabiera żyć", "#FFE9DC"],
      [d.gold, "monety", "#FFF1C2"],
    ],
    tw = (w - 24) / 5;
  tiles.forEach(([v, lbl, col], i) => {
    const tx = x + i * (tw + 6);
    ctx.fillStyle = col;
    rr(tx, y + 34, tw, 40, 10);
    ctx.fill();
    tdDataText(String(v), tx + tw / 2, y + 53, TDF(900, 16), TDUI.title, "center");
    tdDataText(lbl, tx + tw / 2, y + 67, TDF(700, 10), TDUI.text, "center", tw - 6);
  });
  // opis i moce
  let cy = y + 91;
  ctx.font = TDF(600, 11);
  for (const l of tdWrap(TD_FOE_TXT[t], w)) tdDataText(l, x, cy, TDF(600, 11), TDUI.text), (cy += 14);
  if (d.boss && W1.weak[D.n]) tdDataText(`Słabsi bossowie w tej fali mają od ${Math.round(s.hp * W1.weak[D.n])} zdrowia.`, x, cy, TDF(600, 11), TDUI.text), (cy += 14);
  let tx = x;
  cy -= 6;
  for (const g of tdFoeTags(t)) {
    ctx.font = TDF(700, 10);
    const gw = ctx.measureText(g).width + 16;
    if (tx > x && tx + gw > x + w) (tx = x), (cy += 21);
    ctx.fillStyle = "#EFE8FA";
    rr(tx, cy, gw, 18, 9);
    ctx.fill();
    tdDataText(g, tx + 8, cy + 12.5, TDF(700, 10), TDUI.violetD);
    tx += gw + 5;
  }
  // ile trafień do pokonania: liczba trafień i obrażenia jednego (po pancerzu)
  const rows = ["kry", "grom", "pod"].map((k) => [
    TD_TOWERS[k].n,
    [0, 1, 2, 3].map((lv) => {
      const hit = tdDataHit(k, lv, t);
      return `${Math.ceil(s.hp / hit - 1e-9)}  (po ${tdNum1(hit)})`;
    }),
  ]);
  cy = tdDataTable(x, cy + 24, w, "Ile trafień go pokona", rows, 20, 0.27);
  tdDataText("W nawiasie obrażenia jednego trafienia po odjęciu pancerza" + (d.mist ? ", bez mgły." : "."), x + 8, cy + 13, TDF(600, 10), TDUI.sub, "left", w - 16);
}
// Kafelki karty wieży (układ z okienka stworów w Fasolce): nazwa wiersza z tdTowerRows → [ikonka, krótki podpis, tło].
// Wiersz bez wpisu pokaże się z własną nazwą.
const TD_TILE = {
  "Cena poziomu": ["🪙", "cena", "#FFF1C2"],
  "Obrażenia": ["⚔", "obrażenia", "#FFE3EA"],
  "Strzał co": ["⏱", "strzał co", "#DDF3F6"],
  "Obrażenia na sekundę": ["💥", "obrażeń na s", "#FFE3EA"],
  "Celów naraz": ["➶", "celów naraz", "#E4E6FA"],
  "Przebija pancerz": ["🛡", "przebija pancerz", "#E4E6FA"],
  "Trafia stworów": ["⚡", "trafia stworów", "#E4E6FA"],
  "…na sekundę w grupę": ["💥", "na s w grupę", "#FFE9DC"],
  "Przeskakuje najdalej o": ["↷", "przeskok do", "#E4E6FA"],
  "Cofa o": ["↩", "cofa o", "#DDF3F6"],
  "Spowalnia ciężkie": ["🐌", "ciężkie", "#DDF3F6"],
  "Cofa ciężkie o": ["🐘", "cofa ciężkie o", "#FFE9DC"],
  "Cofa też stwory obok": ["↔", "cofa też obok", "#E4E6FA"],
  "Spowalnia": ["🐌", "szybkość stworów", "#DDF3F6"],
  "Działa jeszcze po wyjściu": ["⌛", "działa po wyjściu", "#E4E6FA"],
  "Obrażenia innych wież": ["💢", "obrażenia wież", "#FFE3EA"],
  "Przerwa między strzałami": ["⏱", "przerwa wież", "#DDF3F6"],
  "Strzałów na sekundę": ["➶", "strzałów wież", "#FFE9DC"],
  "Zasięg innych wież": ["↗", "zasięg wież", "#E3F5E1"],
  "Krąg rażenia": ["◉", "krąg rażenia", "#E4E6FA"],
  "Stwory obok dostają": ["💥", "stwory obok", "#FFE9DC"],
  "Piorun w stwory obok": ["⚡", "piorun obok", "#FFE9DC"],
  "Bossa spowalnia": ["👑", "szybkość bossa", "#FFE9DC"],
  "Przerwa innych wież": ["⏱", "przerwa wież", "#DDF3F6"],
  "Zasięg": ["◎", "zasięg", "#E3F5E1"],
};
const tdTile = (n) => TD_TILE[n] || (n.startsWith("Zatrzymuje") ? ["❄", "zatrzymuje na", "#DDF3F6"] : n.startsWith("…w bossa") ? ["👑", "na s w bossa", "#FFE9DC"] : ["•", n, "#EFE8FA"]);
// Co daje poziom i (4 = druga droga 4. poziomu): zmiany względem poprzedniego poziomu, bez ceny
function tdLvGain(k, i) {
  const t = TD_TOWERS[k],
    prev = Math.min(i, 3) - 1;
  if (t.only4) return "Istnieje tylko na 4. poziomie. Najpierw wykup altanie „Daleki wzrok”, potem połącz ją z wieżą, która też ma 4. poziom. Altana z „Siłą” da zwykłą Świetlną altanę.";
  if (!i) return t.mut ? "Na 1. poziomie powstaje z dwóch wież na 1. poziomie. Połączenie wież na wyższym poziomie daje od razu ten wyższy poziom." : `Zaraz po zbudowaniu za ${t.cost} monet. Wyższe poziomy kupujesz, dotykając wieży.`;
  return tdTowerRows(k)
    .slice(1)
    .filter(([, v]) => String(v[i]) !== String(v[prev]))
    .map(([n, v]) => `${tdTile(n)[1]} ${v[prev]}→${v[i]}`)
    .join(" · ");
}
function tdDataTower(x, y, w) {
  const D = TD_DATA,
    k = tdDataTow()[D.tow],
    t = TD_TOWERS[k],
    from = t.mut ? tdMixFrom(k).map((q) => TD_TOWERS[q].n) : null,
    sum = t.cost + t.up.reduce((a, u) => a + u[0], 0),
    rows = tdTowerRows(k),
    bot = y - 50 + Math.min(VH - 16, 336) - 10; // y = góra okienka + 50
  tdDataText(t.n, x, y + 17, TDF(900, 17), TDUI.title);
  tdDataText(from ? `${from[0]} + ${from[1]} · ${TD_MERGE}◆` : `do 4. poziomu razem ${sum} monet i ${TD_MASTER_EN}◆`, x + w, y + 16, TDF(700, 11), TDUI.sub, "right");
  // przełącznik: karta jednego poziomu / tabela wszystkich (obok zakładek)
  if (!t.only4) tdBtn(x + w - 156, y - 39, 112, 27, D.table ? "Karta wieży" : "Porównaj poziomy", () => ((D.table = !D.table), tdSfx("tap")), { soft: 1, fs: 10.5 });
  let cy = y + 35;
  ctx.font = TDF(600, 11);
  for (const l of tdWrap(t.d, w)) tdDataText(l, x, cy, TDF(600, 11), TDUI.text), (cy += 14);
  const gold = (gy, s) => {
    ctx.fillStyle = "#FFE79A";
    rr(x, gy, w, 20, 8);
    ctx.fill();
    tdDataText(s, x + 8, gy + 14, TDF(700, 11), "#7A5410", "left", w - 16);
  };
  if (D.table && !t.only4) {
    // wiersze ściskają się, żeby tabela i złota ramka zmieściły się w okienku
    cy = tdDataTable(x, cy - 2, w, "", rows, Math.min(21, (bot - 42 - cy) / rows.length)) + 6;
    return void gold(cy, "⭐ 4. poziom: " + (t.lv4b ? `1) ${t.lv4} · 2) ${t.lv4b}` : t.lv4));
  }
  // wybór poziomu
  const N = rows[0][1].length,
    lv = Math.min(D.lv, N - 1),
    bw = (w - 5 * (N - 1)) / N;
  cy = y + 58;
  for (let i = 0; i < N; i++) tdBtn(x + i * (bw + 5), cy, bw, 24, N === 5 && i > 2 ? `Poziom 4 ${t.wayI[i - 3]}` : "Poziom " + (t.only4 ? 4 : i + 1), () => ((D.lv = i), tdSfx("tap")), { violet: i === lv, soft: 1, fs: 10.5 });
  // kafelki: ikonka z wartością i podpis
  cy += 34;
  const tw = (w - 20) / 5;
  rows.forEach(([n, v], i) => {
    const [ico, lbl, col] = tdTile(n),
      tx = x + (i % 5) * (tw + 5),
      ty = cy + 43 * Math.floor(i / 5),
      off = v[lv] === "–",
      up = lv > 0 && i > 0 && String(v[lv]) !== String(v[Math.min(lv, 3) - 1]); // zmienione na tym poziomie – na zielono
    ctx.globalAlpha = off ? 0.5 : 1;
    ctx.fillStyle = col;
    rr(tx, ty, tw, 38, 10);
    ctx.fill();
    tdDataText(ico + " " + v[lv], tx + tw / 2, ty + 18, TDF(900, 13), up && !off ? "#23855A" : TDUI.title, "center", tw - 8);
    tdDataText(lbl, tx + tw / 2, ty + 31, TDF(700, 9.5), TDUI.text, "center", tw - 6);
    ctx.globalAlpha = 1;
  });
  // co daje ten poziom
  cy += 43 * Math.ceil(rows.length / 5) + 3;
  ctx.fillStyle = "#E3F5E1";
  rr(x, cy, w, 56, 10);
  ctx.fill();
  tdDataText(lv ? `Co daje poziom ${Math.min(lv, 3) + 1}` + (t.way && lv > 2 ? `: ${t.way[lv - 3]}` : "") : t.only4 ? "Jak ją zdobyć" : "Poziom 1", x + 10, cy + 15, TDF(800, 11), "#23855A");
  ctx.font = TDF(600, 10.5);
  tdWrap(tdLvGain(k, lv), w - 20).slice(0, 3).forEach((l, i) => tdDataText(l, x + 10, cy + 28 + 12 * i, TDF(600, 10.5), TDUI.text));
  gold(cy + 62, lv > 2 || t.only4 ? "✓ " + (lv === 4 ? t.lv4b : t.lv4) : "⭐ Na 4. poziomie: " + tdLv4Txt(t));
}
function tdDataCalcDraw(x, y, w) {
  let cy = y + 62;
  for (const [ico, txt] of tdDataCalc()) {
    ctx.fillStyle = "#EFE8FA";
    circ(x + 32, cy + 4, 14);
    tdDataText(ico, x + 32, cy + 8.5, TDF(900, ico.length > 2 ? 9 : 13), TDUI.violet, "center");
    ctx.font = TDF(600, 11.5);
    const lines = tdWrap(txt, w - 78);
    lines.forEach((l, i) => tdDataText(l, x + 58, cy + 8 + 14 * i - 7 * (lines.length - 1), TDF(600, 11.5), TDUI.text));
    cy += 38;
  }
}
