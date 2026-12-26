// 29c_niebo_dane_panel.js — Little Bean Defense: karty z liczbami w Poradniku (28i): wieża (tdDataTower) i stwór (tdDataFoe), oraz „Jak liczą się obrażenia” (tdDataCalc).
// Wszystkie liczby biorą się z TD_EN, TD_TOWERS i tych samych wzorów co walka (tdHpMul, tdArmDmg).
const TD_DATA = { lv: 0, table: false, n: 0, cache: {} }; // lv – poziom na karcie wieży (4 = druga droga), table – tabela wszystkich poziomów, n – fala na karcie stwora
// TD_FOE_TXT – co robi stwór, TD_FOE_RADA – co z tym zrobić; oba na karcie w Poradniku i w okienku „Nowy stwór!” (29e)
const TD_FOE_TXT = {
  lat: "Szybki i słaby, leci w stadzie.",
  chm: "Wolny, ale dużo wytrzyma i zasłania innych.",
  kpt: "Ma pancerz, który zmniejsza każde trafienie. Gęsta chmura go nie spowalnia.",
  por: "Podmuchem przyspiesza stwory obok siebie (oprócz bossa).",
  duch: "Co chwilę osłania się mgłą i wtedy dostaje mniej obrażeń.",
  bal: "Po pęknięciu wysypują się z niego trzy małe latawce.",
  par: "Idzie z przodu i parasolem przyjmuje pierwsze 6 ciosów za stwory tuż za sobą.",
  zaj: "Co kilka sekund robi długi skok nad kawałkiem drogi. W skoku nic go nie spowalnia.",
  sli: "Bardzo wolny. Zostawia mgiełkę, w której leczą się inne stwory (oprócz bossów i ślimaków).",
  isk: "Lecą parą. Gdy pokonasz jedną, po chwili wraca do siostry.",
  pus: "Mała i szybka. Wyrasta z nasionek, które gubi Królowa dmuchawców.",
  kro: "Boss. Co kilka sekund gubi nasionka, a z nich wyrastają siewki.",
  kot: "Boss. Jedzie na kłębku i oplątuje wieże włóczką. Oplątana wieża nie działa.",
  boss: "Boss z pancerzem. Jego grzmot na chwilę ogłusza pobliskie wieże.",
  // fale 21–100 (33)
  mlat: "Szybszy od zwykłego. Podmuch i Cyklon go nie cofają.",
  mchm: "Po pokonaniu rozpada się na dwa zwykłe Chmuraki.",
  mkpt: "Ma cztery razy grubszy pancerz niż Kryształowy ptak.",
  mbal: "Wysypują się z niego cztery mroczne latawce.",
  mpor: "Jego podmuch sięga dalej, a stwory niesie szybciej i dłużej.",
  mzaj: "Skacze częściej i dalej niż zwykły zając.",
  mpar: "Jego parasol wytrzyma 12 ciosów i osłania więcej stworów.",
  mduch: "Osłania się mgłą częściej, a mgła chroni go mocniej.",
  misk: "Wraca do siostry z pełnym zdrowiem.",
  msli: "Zostawia większą mgiełkę, która leczy mocniej.",
  mboss: "Boss. Grzmi częściej, dalej i ogłusza wieże na dłużej.",
  mkro: "Boss. Gubi trzy nasionka naraz, i to częściej.",
  mkot: "Boss. Rzuca kłębkiem częściej, dalej i na dłużej.",
  kom: "Pędzi, a spowolnienie, mróz i podmuch na nią nie działają. Zatrzyma ją tylko celny obłok myszki.",
  zol: "Co kilka sekund daje stworom obok tęczową tarczę, która zbiera obrażenia.",
  cma: "Co kilka sekund leczy wszystkie stwory obok siebie.",
  zuk: "Ma bardzo gruby pancerz. Gdy straci połowę zdrowia, pancerz pęka, a żuk otwiera skrzydła i przyspiesza.",
  smo: "Boss setnej fali. Ma trzy etapy: grzmi, potem woła pomocników i rozdaje tarcze, a na końcu się rozpędza.",
};
const TD_FOE_RADA = {
  lat: "Postaw wieżę gromu: jest na nią podatny, a piorun rani kilka naraz.",
  chm: "Wieże powietrza go kruszą i wtedy wszystkie wieże biją go mocniej.",
  kpt: "Podpal go: ogień omija pancerz. Dobre są też mocne ciosy i przebicie.",
  por: "Pokonaj go najpierw. Pomoże wieża z dużym zasięgiem.",
  duch: "Spowolnij go i bij gromem, gdy opadnie mgła.",
  bal: "Trzymaj w pobliżu wieżę gromu na latawce.",
  par: "Częste strzały i piorun najszybciej zużyją parasol.",
  zaj: "Rozstaw wieże powietrza i inne w kilku miejscach drogi, a nie w jednym.",
  sli: "Pokonaj go, zanim nadejdzie reszta.",
  isk: "Pokonaj obie szybko, najlepiej lodem albo wodą. Monety są za parę.",
  pus: "Wystarczy każda szybka wieża blisko bazy.",
  kro: "Dzwonki wietrzne ranią ją i wszystkie Siewki naraz.",
  kot: "Dotknij oplątanej wieży, aby ją rozplątać.",
  boss: "Rozstaw wieże dalej od siebie, żeby nie ogłuszył wszystkich.",
  mlat: "Podmuch go rani, ale nie cofnie. Lepsza jest wieża gromu.",
  mchm: "Przyda się wieża, która rani kilka stworów naraz.",
  mkpt: "Podpal go: ogień omija pancerz. Pomoże też przebicie pancerza.",
  mbal: "Pokonaj go daleko od bazy, żeby zdążyć z latawcami.",
  mpor: "Pokonaj go najpierw, zanim rozpędzi całą grupę.",
  mzaj: "Postaw mocne wieże także blisko bazy.",
  mpar: "Trąba powietrzna i pioruny najszybciej zużyją parasol.",
  mduch: "Bij go gromem w przerwach między mgłami.",
  misk: "Pokonaj obie prawie jednocześnie, najlepiej lodem albo wodą.",
  msli: "Pokonaj go pierwszego, bo inaczej wyleczy resztę.",
  mboss: "Mocne wieże postaw daleko od siebie i od drogi.",
  mkro: "Trąba powietrzna poradzi sobie z siewkami.",
  mkot: "Szybko dotykaj oplątanych wież.",
  kom: "Zostaw na nią obłok i celuj trochę przed nią. Pomoże Kryształowa.",
  zol: "Pokonaj go najpierw, bo wciąż odnawia tarcze.",
  cma: "Bij ją najpierw albo rań wszystkie stwory naraz.",
  zuk: "Skrusz go wieżą powietrza i przebij pancerz, a przy bazie zostaw zapas.",
  smo: "Wydaj wszystkie monety przed setną falą i zachowaj obłok na ostatni etap.",
};
// Ile fal pokazuje karta stwora: 100, gdy mapa jest wygrana albo stwór żyje tylko w późnych falach
const tdDataMax = () => (TD.inf || TDS.won[TD_LEVELS.indexOf(tdDataL())] || (TD_EN[TD_RULES.card] && tdFarFoe(TD_RULES.card)) ? TD_FAR : tdDataL().waves);
const tdDataL = () => TD.L || TD_LEVELS[0];
function tdDataWave(d) {
  TD_DATA.n = Math.max(0, Math.min(tdDataMax() - 1, TD_DATA.n + d));
  tdSfx("tap");
}
// Skład wszystkich fal mapy: cnt[n][rodzaj] – ile sztuk, weak[n] – najmniejszy mnożnik zdrowia słabszych bossów
function tdDataWaves(L) {
  const c = TD_DATA.cache;
  if (c[L.id]) return c[L.id];
  const cnt = [],
    weak = [];
  for (let n = 0; n < TD_FAR; n++) {
    cnt[n] = {};
    for (const [t, , mul] of tdWave(L, n)) {
      cnt[n][t] = (cnt[n][t] || 0) + 1;
      if (mul && mul < 1) weak[n] = Math.min(weak[n] || 1, mul);
    }
  }
  return (c[L.id] = { cnt, weak });
}
// Statystyki stwora t w fali o indeksie n – te same wzory co tdSpawn (25c)
function tdFoeStats(L, t, n) {
  const d = TD_EN[t];
  return { hp: Math.round(d.hp * tdHpMul(L, t, n)), sp: Math.round(d.sp * tdSpMul(L, n)) };
}
// Obrażenia jednego trafienia wieży k (poziom lv) w stwora t, po odjęciu pancerza; bez altany, wiatraczka i mgły; m – mnożnik żywiołu
function tdDataHit(k, lv, t, rk, m) {
  const w = TD_TOWERS[k];
  return tdArmDmg(t, (m || 1) * tdLvV(k, "dmg", lv, rk) * (k === "kry" && TD_EN[t].boss ? TD_KRY_BOSS : 1) * (w.pan && TD_EN[t].armor ? w.pan[lv] : 1), !!(w.pierce && w.pierce[lv]));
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
  if (d.twin) a.push(`wraca po ${tdNum(d.twin)} s z ${Math.round(100 * (d.twinHp || 0.6))}% zdrowia, dopóki leci siostra`);
  if (d.seed) a.push(`${d.seed[1]} nasionka co ${tdNum(d.seed[0])} s`);
  if (d.tar) a.push(`tarcza co ${tdNum(d.tar[0])} s · zasięg ${d.tar[1]} · zbiera ${Math.round(100 * d.tar[2])}% zdrowia stwora`);
  if (d.lecz) a.push(`leczy co ${tdNum(d.lecz[0])} s · zasięg ${d.lecz[1]} · ${Math.round(100 * d.lecz[2])}% zdrowia`);
  if (d.pek) a.push(`pancerz pęka przy ${Math.round(100 * d.pek[0])}% zdrowia · potem szybkość ×${tdNum(d.pek[1])}`);
  if (d.noSlow) a.push("nie da się spowolnić ani zatrzymać");
  if (d.fazy) a.push("nowy etap przy 2/3 i 1/3 zdrowia");
  if (d.noCloud) a.push("gęsta chmura go nie spowalnia");
  a.push(d.noKb ? "Podmuch go nie cofa" : tdHeavy({ t }) ? (tdDrz("pod3") && !d.boss ? "ciężki: Podmuch cofa go mniej" : "ciężki: Podmuch tylko spowalnia") : zyMoc("pod", zyStwora(t)) < 0 ? "Podmuch cofa go o połowę słabiej" : "Podmuch go cofa");
  return a;
}
// Wiersze tabeli wieży k: [nazwa, [4 wartości]]
function tdTowerRows(k) {
  const t = TD_TOWERS[k],
    L4 = t.only4 ? [3] : t.lv4b ? [0, 1, 2, 3, 4] : [0, 1, 2, 3], // z drugą drogą 4. poziomu
    pc = (f) => "−" + Math.round(100 - 100 * f) + "%",
    dps = (i, m) => tdNum1((t.dmg[i] * (m || 1)) / t.rate[i]),
    row = (n, f) => [n, L4.map(f)],
    out = [
      row("Cena poziomu", (i) =>
        t.only4 ? TD_MERGE + "◆" : i ? t.up[Math.min(i, 3) - 1][0] + (t.up[Math.min(i, 3) - 1][1] ? ` +${t.up[Math.min(i, 3) - 1][1]}◆` : "") : t.cost + (t.mut ? ` +${TD_MERGE}◆` : ""),
      ),
    ];
  if (t.dmg[0]) {
    out.push(
      row("Obrażenia", (i) => t.dmg[i]),
      row("Strzał co", (i) => tdNum(t.rate[i]) + " s"),
      row("Obrażenia na sekundę", (i) => dps(i)),
    );
  }
  if (t.multi) out.push(row("Celów naraz", (i) => t.multi[i] || 1));
  if (t.ogp)
    out.push(
      row("Ogień na sekundę", (i) => t.ogp[i]),
      row("Płonie przez", (i) => tdNum(t.ogs[i]) + " s"),
    );
  if (t.naj)
    out.push(
      row("Po rozgrzaniu", (i) => "×" + tdNum(t.naj[i])),
      row("Rozgrzewa się", (i) => tdNum(t.grz[i]) + " s"),
      row("Boczne promienie", (i) => t.pry[i] + " po " + tdPct(t.prk[i])),
    );
  if (t.zap)
    out.push(
      row("Krąg rażenia", (i) => t.area[i]),
      row("Zapas lampionów", (i) => t.zap[i]),
      row("Zapala naraz", (i) => t.rob[i]),
    );
  if (t.cie)
    out.push(
      row("Stworów na smoczka", (i) => t.cie[i]),
      row("Smoczek bije", (i) => t.smd[i]),
      row("Smoczków naraz", (i) => t.smn[i]),
    );
  // wieże żywiołów z OGN_FIRE, które mają opis w OGN_TXT (24l–24p); ogień ma swoje wiersze wyżej
  if (!t.mut && OGN_TXT[k] && ZY_W[k] !== "ogien") {
    if (t.area) out.push(row("Krąg rażenia", (i) => t.area[i]));
    if (t.slow) out.push(row("Spowalnia", (i) => pc(t.slow[i])));
    if (t.kb) out.push(row("Cofa o", (i) => t.kb[i]));
    if (t.stop) out.push(row("Zatrzymuje na", (i) => (t.stop[i] ? tdNum(t.stop[i]) + " s" : "–")));
  }
  for (const s of TD_STATY) if (t[s.k]) out.push(row(s.n, (i) => (t[s.k][i] ? s.f(t[s.k][i]) : "–")));
  if (t.skok) out.push(row("Podpala też obok", (i) => t.skok[i] || "–"));
  if (k === "bur" || k === "bal") out.push(row("…w bossa (×" + tdNum(TD_KRY_BOSS) + ")", (i) => dps(i, TD_KRY_BOSS)));
  if (k === "kry")
    out.push(
      row("…w bossa (×" + tdNum(TD_KRY_BOSS) + ")", (i) => dps(i, TD_KRY_BOSS)),
      row("Przebija pancerz", (i) => (t.pierce[i] ? "tak" : "–")),
    );
  if (k === "grom") {
    // suma obrażeń kolejnych przeskoków: 1 + 0,7 + 0,49 + …
    const sum = (n) => (1 - Math.pow(tdGromJump(), n)) / (1 - tdGromJump());
    out.push(
      row("Trafia stworów", (i) => t.chain[i]),
      row("…na sekundę w grupę", (i) => dps(i, sum(t.chain[i]))),
      row("Przeskakuje najdalej o", () => tdGromHop()),
    );
  }
  if (k === "pod")
    out.push(
      row("Krąg rażenia", (i) => t.area[i]),
      row("Cofa o", (i) => t.kb[i]),
      row("Spowalnia ciężkie", (i) => (t.heavy[i] ? "bossa " : "") + pc(t.hslow[i])),
      row("Cofa ciężkie o", (i) => (t.heavy[i] ? t.kb[i] * t.heavy[i] : "–")),
      row("Cofa też stwory obok", (i) => (i === 3 ? "do " + TD_POD_NEAR : "–")),
    );
  if (k === "wia")
    out.push(
      row("Spowalnia", (i) => pc(t.slow[i])),
      row("Rani na sekundę", (i) => tdPlatki(k, i)),
      row("Działa jeszcze po wyjściu", () => tdNum(tdWiaLast()) + " s"),
      row("Obrażenia innych wież", (i) => (t.weak[i] ? "+" + Math.round(100 * t.weak[i]) + "%" : "–")),
    );
  if (k === "alt")
    out.push(
      row("Przerwa między strzałami", (i) => pc(1 - t.haste[i])),
      row("Strzałów na sekundę", (i) => "+" + Math.round(100 / (1 - t.haste[i]) - 100) + "%"),
      row("Obrażenia innych wież", (i) => (t.amp[i] ? "+" + Math.round(100 * t.amp[i]) + "%" : "–")),
    );
  if (t.reach) out.push(row("Zasięg innych wież", (i) => (t.reach[i] ? "+" + Math.round(100 * t.reach[i]) + "%" : "–")));
  if (t.mut) {
    if (t.area) out.push(row("Krąg rażenia", (i) => t.area[i]));
    if (k === "lod") out.push(row("Stwory obok dostają", (i) => tdNum1(t.dmg[i] * TD_LOD_NEAR)));
    if (k === "chb") out.push(row("Trafia stworów", (i) => t.chain[i]));
    else if (t.chain) out.push(row("Piorun w stwory obok", (i) => `${t.chain[i] - 1} × ${tdNum1(t.dmg[i] * TD_BUR_ARC)}`));
    if (t.slow) out.push(row(k === "zim" ? "Trafienia wież spowalniają" : "Spowalnia", (i) => pc(t.slow[i])));
    if (t.stop)
      out.push(
        row(`Zatrzymuje (raz na ${TD_STOP_IM} s) na`, (i) => tdNum(t.stop[i]) + " s"),
        row("Bossa spowalnia", () => pc(TD_STOP_BOSS)),
      );
    if (t.kb)
      out.push(
        row("Cofa o", (i) => t.kb[i]),
        row("Cofa ciężkie o", (i) => Math.round(t.kb[i] * t.heavy[i])),
        row("Bossa spowalnia", (i) => pc(t.hslow[i])),
      );
    if (t.haste) out.push(row("Przerwa innych wież", (i) => pc(1 - t.haste[i])));
    if (t.amp) out.push(row("Obrażenia innych wież", (i) => "+" + Math.round(100 * t.amp[i]) + "%"));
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
    ["=", "Kolejność: obrażenia → premia altany, kart i ulepszeń → żywioł i odporność na znaną wieżę → minus pancerz → premia wiatraczka → mgła."],
    ["◎", "Zasięg i szybkość mają tę samą miarę: stwór o szybkości 30 przechodzi 60 w 2 s."],
    ["🐌", "Spowolnienia się nie sumują, działa najsilniejsze. Dwie altany też nie, chyba że masz ulepszenie „Razem raźniej”. Zimowa altana, Karuzela i Daleka latarnia nie dodają się nigdy."],
    [">>>", "Droga: wiatr ×1,6 szybkości, wodospad ×2, gęsta chmura ×0,6 (dopóki jej nie rozwiejesz)."],
    ["↩", `Wieża Podmuch cofa jednego stwora najwyżej o ${tdKbMax()} łącznie, potem już tylko rani. Złapany wiatr cofa do ${WI_DAL}, ciężkie do ${WI_DAL / 2}.`],
    ["🌊", `Z każdą falą stwory mają więcej zdrowia i są szybsze o ${tdNum(Math.round(1000 * TD_SPW[0]) / 10)}% wartości z 1. fali, a po 20. fali o ${tdNum(Math.round(1000 * TD_SPW[1]) / 10)}%.`],
  ];
}

// ---------- rysowanie ----------
// Wieże do zbudowania, a za nimi połączone (24e)
const tdDataTow = () => [...TD_TORD, ...TD_MIXORD];
// Napis szerszy niż maxW dostaje mniejszą czcionkę (najwyżej o 35%), zamiast ściskać litery
function tdDataText(s, x, y, font, color, align, maxW) {
  ctx.font = font;
  if (maxW) {
    const sz = ctx.measureText(s).width;
    if (sz > maxW) ctx.font = font.replace(/([\d.]+)px/, (_, q) => Math.floor(10 * q * Math.max(0.65, maxW / sz)) / 10 + "px");
  }
  ctx.fillStyle = color;
  ctx.textAlign = align || "left";
  ctx.fillText(s, x, y, maxW);
}
// Tabela: nagłówek „poziom 1–4” i wiersze [nazwa, 4 wartości]; zwraca dolną krawędź
function tdDataTable(x, y, w, title, rows, rh, k0, od) {
  const N = rows[0][1].length; // 4 poziomy albo 5 kolumn, gdy 4. ma dwie drogi
  const c0 = w * (k0 || 0.4),
    cw = (w - c0) / N;
  tdDataText(title, x + 8, y + 12, TDF(800, 10), TDUI.sub);
  for (let i = 0; i < N; i++)
    tdDataText(N === 5 ? (i < 3 ? "poz. " + (i + 1) : "4. droga " + (i - 2)) : "poziom " + (i + 1 + (od || 0)), x + c0 + cw * (i + 0.5), y + 12, TDF(800, 10), TDUI.sub, "center");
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
// Pasek żywiołu na karcie stwora i wieży: zz – żywioły, n – napis, m i s – [podpis, lista żywiołów] ze strzałką zieloną i różową; f – forma nazwy żywiołu (pole ZY).
// Treść szersza niż pasek rysuje się cała mniejsza (najpierw przebieg bez rysowania mierzy szerokość)
function tdZywPasek(x, y, w, h, zz, n, m, s, f) {
  ctx.fillStyle = ZY[zz[0]].cl;
  rr(x, y, w, h, 9);
  ctx.fill();
  ctx.save();
  ctx.globalAlpha = 0;
  const tw = tdZywTresc(zz, n, m, s, f || "d");
  ctx.restore();
  const k = Math.min(1, (w - 16) / tw);
  ctx.save();
  ctx.translate(x + 8, y + h / 2);
  ctx.scale(k, k);
  tdZywTresc(zz, n, m, s, f || "d");
  ctx.restore();
}
// Treść paska od (0, 0) – lewy brzeg, środek wiersza; oddaje szerokość
function tdZywTresc(zz, n, m, s, f) {
  const cy = 0,
    pisz = (q, f, c) => (tdDataText(q, px, cy + 4, f, c), (px += ctx.measureText(q).width));
  let px = 6,
    kon = 0;
  zz.forEach((z) => (zyIko(z, px, cy, 5.6), (px += 18)));
  px -= 5;
  pisz(n, TDF(900, 12), TDUI.title);
  px += 12;
  [m, s].forEach(([q, l], i) => {
    if (!l.length) return;
    zyStrzalka(i ? -1 : 1, px + 6, cy, 5);
    px += 15;
    pisz(q, TDF(700, 10.5), TDUI.text);
    px += 5;
    for (const z of l) (zyIko(z, px + 6, cy, 4.8), (px += 15), pisz(ZY[z][f], TDF(900, 11), i ? "#B83468" : "#1F7A4B"), (kon = px), (px += 6));
    px += 5;
  });
  return kon;
}
// Na co podatny jest stwór t (ZY_S, 24j); oddaje swoją wysokość
function tdFoeWrazl(x, y, w, t) {
  const z = zyStwora(t);
  if (!z) return (tdDataText("Nie ma żywiołu, więc wszystkie wieże biją go tak samo.", x, y + 10, TDF(700, 11), TDUI.sub, "left", w), 15);
  tdZywPasek(x, y, w, 24, [z], "Żywioł: " + ZY[z].n, [`podatny na (${zyPct(1)}):`, ZY[z].slab], [`odporny na (${zyPct(-1)}):`, ZY[z].odp], "b");
  return 29;
}
// Na które stwory wieża k jest mocna i słaba
function tdTowerZyw(x, y, w, k) {
  const zz = zyW(k);
  if (!zz.length) return tdDataText("Nie ma żywiołu: pomaga tak samo wieżom każdego żywiołu.", x, y + 13, TDF(700, 11), TDUI.sub, "left", w);
  tdZywPasek(x, y, w, 20, zz, zz.map((z) => ZY[z].N).join(" + "), [`mocna na stwory (${zyPct(1)}):`, zyNa(k, 1)], [`słaba na (${zyPct(-1)}):`, zyNa(k, -1)]);
}
function tdDataFoe(x, y, w, t) {
  const D = TD_DATA,
    L = tdDataL(),
    d = TD_EN[t],
    W1 = tdDataWaves(L),
    cnt = W1.cnt[D.n][t] || 0,
    s = tdFoeStats(L, t, D.n),
    first = W1.cnt.findIndex((c) => c[t]);
  // nazwa, liczba sztuk i wybór fali
  tdFoeIcon(t, x + 112, y + 13, t === "smo" ? 0.3 : d.boss ? 0.4 : 0.85);
  tdDataText(d.n, x + 132, y + 17, TDF(900, 16), TDUI.title);
  const nw = ctx.measureText(d.n).width + 132;
  tdDataText(
    cnt ? `×${cnt} w tej fali` : first > D.n ? `od fali ${first + 1}` : d.child ? "wyrasta z nasionek" : first < 0 ? "nie na tej mapie" : "nie w tej fali",
    x + nw + 10,
    y + 16,
    TDF(800, 11),
    cnt ? TDUI.accD : TDUI.sub,
    "left",
    w - nw - 156,
  );
  const sx = x + w - 138;
  tdBtn(sx, y - 1, 32, 26, "‹", () => tdDataWave(-1), D.n > 0 ? { fs: 15 } : { off: 1, fs: 15 });
  tdDataText(`Fala ${D.n + 1}/${tdDataMax()}`, sx + 69, y + 16, TDF(800, 12), TDUI.title, "center", 70);
  tdBtn(sx + 106, y - 1, 32, 26, "›", () => tdDataWave(1), D.n < tdDataMax() - 1 ? { fs: 15 } : { off: 1, fs: 15 });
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
  // na co podatny, opis i moce
  let cy = y + 79;
  cy += tdFoeWrazl(x, cy, w, t) + 11;
  ctx.font = TDF(600, 11);
  for (const l of tdWrap(TD_FOE_TXT[t], w)) (tdDataText(l, x, cy, TDF(600, 11), TDUI.text), (cy += 14));
  (tdDataText("Rada: " + TD_FOE_RADA[t], x, cy, TDF(800, 11), "#23855A", "left", w), (cy += 14));
  if (d.far && !d.boss) (tdDataText("Uczy się: uodparnia się na wieżę, która bije najmocniej.", x, cy, TDF(600, 11), TDUI.text, "left", w), (cy += 14));
  if (d.boss && W1.weak[D.n]) (tdDataText(`Słabsi bossowie w tej fali mają od ${Math.round(s.hp * W1.weak[D.n])} zdrowia.`, x, cy, TDF(600, 11), TDUI.text), (cy += 14));
  let tx = x;
  cy -= 6;
  for (const g of tdFoeTags(t)) {
    ctx.font = TDF(700, 10);
    const gw = ctx.measureText(g).width + 16;
    if (tx > x && tx + gw > x + w) ((tx = x), (cy += 21));
    ctx.fillStyle = "#EFE8FA";
    rr(tx, cy, gw, 18, 9);
    ctx.fill();
    tdDataText(g, tx + 8, cy + 12.5, TDF(700, 10), TDUI.violetD);
    tx += gw + 5;
  }
  // ile trafień do pokonania: liczba trafień i obrażenia jednego (z żywiołem i po pancerzu)
  const zm = (k) => zyMn(zyMoc(k, zyStwora(t)));
  const rows = ["kry", "grom", "pod"].map((k) => [
    TD_TOWERS[k].n,
    [0, 1, 2, 3].map((lv) => {
      const hit = d.far ? tdDataHit(k, 3, t, lv, zm(k)) : tdDataHit(k, lv, t, 0, zm(k)); // stwory z późnych fal: poziomy 4–7
      return `${Math.ceil(s.hp / hit - 1e-9)}  (po ${tdNum1(hit)})`;
    }),
  ]);
  cy = tdDataTable(x, cy + 24, w, "Ile trafień go pokona", rows, 20, 0.27, d.far ? 3 : 0);
  tdDataText("W nawiasie obrażenia jednego trafienia" + (zyStwora(t) ? ", z żywiołem i" : "") + " po odjęciu pancerza" + (d.mist ? ", bez mgły." : "."), x + 8, cy + 13, TDF(600, 10), TDUI.sub, "left", w - 16);
}
// Kafelki karty wieży (układ z okienka stworów w Fasolce): nazwa wiersza z tdTowerRows → [ikonka, krótki podpis, tło].
// Wiersz bez wpisu pokaże się z własną nazwą.
const TD_TILE = {
  "Cena poziomu": ["🪙", "cena", "#FFF1C2"],
  Obrażenia: ["⚔", "obrażenia", "#FFE3EA"],
  "Strzał co": ["⏱", "strzał co", "#DDF3F6"],
  "Obrażenia na sekundę": ["💥", "obrażeń na s", "#FFE3EA"],
  "Rani na sekundę": ["⚔", "obrażeń na s", "#FFE3EA"],
  "Celów naraz": ["➶", "celów naraz", "#E4E6FA"],
  "Przebija pancerz": ["🛡", "przebija pancerz", "#E4E6FA"],
  "Ogień na sekundę": ["🔥", "ogień na s", "#FFE9DC"],
  "Płonie przez": ["⌛", "płonie przez", "#FFE9DC"],
  "Podpala też obok": ["✦", "podpala obok", "#FFE3EA"],
  "Po rozgrzaniu": ["☀", "po rozgrzaniu", "#FFF1C2"],
  "Rozgrzewa się": ["⌛", "rozgrzewa się", "#DDF3F6"],
  "Boczne promienie": ["✳", "boczne promienie", "#E4E6FA"],
  "Zapas lampionów": ["🏮", "zapas", "#FFF1C2"],
  "Zapala naraz": ["✚", "zapala naraz", "#E4E6FA"],
  "Stworów na smoczka": ["🥚", "stworów na smoczka", "#FFF1C2"],
  "Smoczek bije": ["🐉", "smoczek bije", "#FFE3EA"],
  "Smoczków naraz": ["✚", "smoczków naraz", "#E4E6FA"],
  "Trafia stworów": ["⚡", "trafia stworów", "#E4E6FA"],
  "…na sekundę w grupę": ["💥", "na s w grupę", "#FFE9DC"],
  "Przeskakuje najdalej o": ["↷", "przeskok do", "#E4E6FA"],
  "Cofa o": ["↩", "cofa o", "#DDF3F6"],
  "Spowalnia ciężkie": ["🐌", "ciężkie", "#DDF3F6"],
  "Cofa ciężkie o": ["🐘", "cofa ciężkie o", "#FFE9DC"],
  "Cofa też stwory obok": ["↔", "cofa też obok", "#E4E6FA"],
  Spowalnia: ["🐌", "szybkość stworów", "#DDF3F6"],
  "Działa jeszcze po wyjściu": ["⌛", "działa po wyjściu", "#E4E6FA"],
  "Obrażenia innych wież": ["💢", "obrażenia wież", "#FFE3EA"],
  "Przerwa między strzałami": ["⏱", "przerwa wież", "#DDF3F6"],
  "Strzałów na sekundę": ["➶", "strzałów wież", "#FFE9DC"],
  "Zasięg innych wież": ["↗", "zasięg wież", "#E3F5E1"],
  "Krąg rażenia": ["◉", "krąg rażenia", "#E4E6FA"],
  "Stwory obok dostają": ["💥", "stwory obok", "#FFE9DC"],
  "Piorun w stwory obok": ["⚡", "piorun obok", "#FFE9DC"],
  "Bossa spowalnia": ["👑", "szybkość bossa", "#FFE9DC"],
  "Trafienia wież spowalniają": ["🐌", "ich trafienia", "#DDF3F6"],
  "Przerwa innych wież": ["⏱", "przerwa wież", "#DDF3F6"],
  Zasięg: ["◎", "zasięg", "#E3F5E1"],
};
for (const s of TD_STATY) TD_TILE[s.n] = [s.i, s.l, s.c];
const tdTile = (n) => TD_TILE[n] || (n.startsWith("Zatrzymuje") ? ["❄", "zatrzymuje na", "#DDF3F6"] : n.startsWith("…w bossa") ? ["👑", "na s w bossa", "#FFE9DC"] : ["•", n, "#EFE8FA"]);
// Co daje poziom i (4 = druga droga 4. poziomu): zmiany względem poprzedniego poziomu, bez ceny
function tdLvGain(k, i) {
  const t = TD_TOWERS[k],
    prev = Math.min(i, 3) - 1;
  if (t.only4) return "Istnieje tylko na 4. poziomie. Najpierw wykup altanie „Daleki wzrok”, potem połącz ją z wieżą, która też ma 4. poziom. Altana z „Siłą” da zwykłą Świetlną altanę.";
  if (!i)
    return t.mut
      ? "Na 1. poziomie powstaje z dwóch wież na 1. poziomie. Połączenie wież na wyższym poziomie daje od razu ten wyższy poziom."
      : `Zaraz po zbudowaniu za ${t.cost} monet. Wyższe poziomy kupujesz, dotykając wieży.`;
  return tdTowerRows(k)
    .slice(1)
    .filter(([, v]) => String(v[i]) !== String(v[prev]))
    .map(([n, v]) => `${tdTile(n)[1]} ${v[prev]}→${v[i]}`)
    .join(" · ");
}
// Moc na poziomie i oraz (dla 4.) nazwy mocy z poziomów 5–7 (24g)
function tdMocGain(k, i) {
  if (i < 3) return tdMocTxt(k, i + 1);
  return "Poziomy 5–7 (po 20. fali): " + [5, 6, 7].map((n) => tdMocLv(k, n)[2]).join(", ");
}
function tdDataTower(x, y, w, k) {
  const D = TD_DATA,
    t = TD_TOWERS[k],
    from = t.mut
      ? tdMixFrom(k).map(
          (q) => (TD_MIX4[k] && LAC_ZN[ZY_W[q]]) || ({ pie: "Wieża ognia", des: "Wieża wody", roz: "Wieża ziemi", kul: "Kula / Lodziarnia / Bałwan", ste: "Sterowiec / Dzwonki / Kogucik", mag: "Magnes / Słoik / Cewki" })[q] || TD_TOWERS[q].n,
        )
      : null,
    sum = t.cost + t.up.reduce((a, u) => a + u[0], 0),
    rows = tdTowerRows(k),
    bot = y - 50 + Math.min(VH - 16, 336) - 10; // y = góra okienka + 50
  tdDataText(t.n, x + 100, y + 17, TDF(900, 16), TDUI.title);
  let nw = ctx.measureText(t.n).width + 110; // napis obok mieści się między nazwą a przyciskiem
  nw += rolaPlak(k, x + nw - 2, y + 4) + 8; // rola wieży (24j)
  // gdy obok roli jest ciasno, napis łamie się na dwa wiersze zamiast się ściskać
  const nap = from ? [from[0], "+ " + from[1]] : ["do 4. poz.:", `${sum} monet i ${TD_MASTER_EN}◆`],
    npx = x + w - (t.only4 ? 0 : 128),
    npw = w - nw - (t.only4 ? 0 : 128);
  ctx.font = TDF(700, 11);
  if (ctx.measureText(nap.join(" ")).width <= npw) tdDataText(nap.join(" "), npx, y + 16, TDF(700, 11), TDUI.sub, "right");
  else nap.forEach((l, i) => tdDataText(l, npx, y + 10 + 12 * i, TDF(700, 10), TDUI.sub, "right", npw));
  // przełącznik: karta jednego poziomu / tabela wszystkich (obok nazwy)
  if (!t.only4) tdBtn(x + w - 120, y - 1, 120, 26, D.table ? "Karta wieży" : "Porównaj poziomy", () => ((D.table = !D.table), tdSfx("tap")), { soft: 1, fs: 10.5 });
  let cy = y + 38;
  ctx.font = TDF(600, 11);
  for (const l of tdWrap(t.d, w)) (tdDataText(l, x, cy, TDF(600, 11), TDUI.text), (cy += 14));
  const gold = (gy, s) => {
    // długi opis łamie się na dwa wiersze, jeśli jest miejsce w okienku
    ctx.font = TDF(700, 11);
    let L = tdWrap(s, w - 16);
    if (gy + 7 + 13 * L.length > bot) L = [s];
    ctx.fillStyle = "#FFE79A";
    rr(x, gy, w, 7 + 13 * L.length, 8);
    ctx.fill();
    L.forEach((l, i) => tdDataText(l, x + 8, gy + 14 + 13 * i, TDF(700, 11), "#7A5410", "left", w - 16));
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
  cy = y + 56;
  for (let i = 0; i < N; i++)
    tdBtn(x + i * (bw + 5), cy, bw, 21, N === 5 && i > 2 ? "Poziom 4   " : "Poziom " + (t.only4 ? 4 : i + 1), () => ((D.lv = i), tdSfx("tap")), { violet: i === lv, soft: 1, fs: 10.5 });
  if (N === 5) for (const i of [3, 4]) pozZnak(t.wayI[i - 3], x + i * (bw + 5) + bw / 2 + 25, cy + 10.5, 1.25, i === lv ? "#FFFFFF" : TDUI.text); // znak drogi (28zl)
  // kafelki: ikonka z wartością i podpis
  tdTowerZyw(x, cy + 27, w, k);
  cy += 51;
  const tw = (w - 20) / 5;
  rows.forEach(([n, v], i) => {
    const [ico, lbl, col] = tdTile(n),
      tx = x + (i % 5) * (tw + 5),
      ty = cy + 39 * Math.floor(i / 5),
      off = v[lv] === "–",
      up = lv > 0 && i > 0 && String(v[lv]) !== String(v[Math.min(lv, 3) - 1]); // zmienione na tym poziomie – na zielono
    ctx.globalAlpha = off ? 0.5 : 1;
    ctx.fillStyle = col;
    rr(tx, ty, tw, 36, 10);
    ctx.fill();
    tdDataText(ico + " " + v[lv], tx + tw / 2, ty + 17, TDF(900, 13), up && !off ? "#23855A" : TDUI.title, "center", tw - 8);
    tdDataText(lbl, tx + tw / 2, ty + 30, TDF(700, 9.5), TDUI.text, "center", tw - 6);
    ctx.globalAlpha = 1;
  });
  // co daje ten poziom
  cy += 39 * Math.ceil(rows.length / 5) + 1;
  ctx.font = TDF(600, 10.5);
  const co = tdWrap((lv || t.only4 ? (lv > 2 || t.only4 ? "" : "★ " + tdMocGain(k, lv) + ". ") : "") + tdLvGain(k, lv), w - 20).slice(0, 3),
    ch = 20 + 12 * co.length;
  ctx.fillStyle = "#E3F5E1";
  rr(x, cy, w, ch, 10);
  ctx.fill();
  tdDataText(lv ? `Co daje poziom ${Math.min(lv, 3) + 1}` + (t.way && lv > 2 ? `: ${t.way[lv - 3]}` : "") : t.only4 ? "Jak ją zdobyć" : "Poziom 1", x + 10, cy + 15, TDF(800, 11), "#23855A");
  co.forEach((l, i) => tdDataText(l, x + 10, cy + 28 + 12 * i, TDF(600, 10.5), TDUI.text));
  gold(cy + ch + 5, lv > 2 || t.only4 ? "✓ " + (lv === 4 ? t.lv4b : t.lv4) + " · " + tdMocGain(k, 3) : "⭐ Na 4. poziomie: " + tdLv4Txt(t));
}
