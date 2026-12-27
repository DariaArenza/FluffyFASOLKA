// 28i_niebo_zasady.js — Little Bean Defense: Poradnik, czyli jedno miejsce na wszystkie informacje (24.12.2026, uwaga testerów: „nie wiadomo, gdzie szukać”).
// Zastąpił osobne Zasady, Album i Dane. Cztery zakładki: Jak grać (strony niżej), Wieże i Stwory (obrazki → karta z liczbami, 29c), Droga (odcinki trasy, 29h).
// W grze nazywa się „Co i jak?”. Otwiera go przycisk „Co i jak?” w Menu (29d) i na ekranie krainy (31c). Otwarty zatrzymuje grę (updateTD w 25b) i przejmuje dotyk (zeruje TDui).
// TD_RULES: tab – zakładka, p – strona w „Jak grać”, card – otwarta karta (klucz wieży, stwora albo odcinka; "" = lista obrazków).
const TD_RULES = { open: false, tab: 0, p: 0, card: "", mix: 0 }; // mix – w „Wieżach” strona z połączonymi
const TD_RTABS = [
  ["Jak grać", "book"],
  ["Wieże", "tower"],
  ["Stwory", "cloud"],
  ["Droga", "map"],
];
const tdPct = (f) => Math.round(100 * f) + "%";
// Krótki opis wież do zbudowania (połączone mają swój w polu s, 24e); bierze go też karta budowy (tdShort, 26d)
const TD_TSHORT = {
  kry: "Szybkie strzały w stwora, który jest najbliżej bazy.",
  grom: "Piorun przeskakuje na kolejne stwory obok.",
  wia: "Spowalnia stwory w zasięgu i lekko je rani.",
  pie: "Podpala stwory jednego po drugim. Ogień omija pancerz.",
  soc: "Cztery promienie, główny w najsilniejszego. Im dłużej, tym mocniej.",
  lam: "Zbiera zapas i wypuszcza wszystkie naraz. Wybuchają w grupie.",
  jaj: "Grzeje stwory obok, a z ciepłego jaja wylatuje smoczek.",
  des: "Moczy stwory. Mokre mocniej dostają od gromu i lodu.",
  mus: "Puszcza falę wzdłuż drogi. Fala zmywa osłony.",
  akw: "Strzela wodą daleko i przebija wszystkich w linii.",
  ban: "Unosi stwora w bańce. Bańka pęka i rani obok.",
  stu: "Chlusta w jednego stwora, a reszta wody leci na następnego.",
  kog: "Strzała przebija pancerz i rani pancernego dwa razy mocniej.",
  olb: "Zrzuca głaz na najsilniejszego blisko wieży i rani obok.",
  roz: "Rozkłada na drodze kolczaste kłębki.",
  moz: "Bomba w największą grupę, daleko. Nie sięga blisko.",
  muc: "Trucizna zabiera procent zdrowia. Dobra na olbrzymy.",
  kre: "Wyskakuje pod grupą, podrzuca ją i ogłusza.",
  alt: "Przyspiesza wieże w zasięgu, wzmacnia Wiatraczek.",
  kul: "Zbiera śnieg, a potem zamieć zatrzymuje wszystkich obok.",
  gal: "Kładzie na drodze śliskie plamy, które długo spowalniają.",
  blw: "Oblepia jednego stwora śniegiem, aż bryła wybuchnie.",
  ste: "Lata nad całą mapą i zrzuca woreczki na największą grupę.",
  dzw: "Dźwięk rani wszystkich obok. Im większy tłum, tym mocniej.",
  mag: "Ściąga stwory w jedną gromadę i zrywa im osłony.",
  slo: "Ładuje się od strzałów wież obok. Pełny uderza raz, za to mocno.",
  cew: "Dwie cewki łączy łuk prądu, który rani każdego pod nim.",
  pod: "Rani całą grupę, a jednego stwora cofa. Ciężkie spowalnia.",
};
// Strony „Jak grać”: t – tytuł, rows – linijki [ikonka, tekst]; ikonka to znak albo funkcja (x, y), która ją rysuje. Liczby biorą się ze stałych z 24.
const TD_RULES_PAGES = [
  {
    t: "Cel gry",
    rows: [
      ["🌀", "Stwory wychodzą z portalu i idą drogą do kryształowej bazy."],
      ["❤", "Każdy stwór, który dojdzie do bazy, zabiera życia. Gdy się skończą – przegrana."],
      ["▶", "W przerwie budujesz wieże. Potem dotknij „Fala”, a przyjdzie kolejna fala."],
      [(x, y) => rolaIko("ste", x, y - 4, 7.5), "Znaczek przy wieży mówi, do czego służy: miecz – bije, ślimak – spowalnia, serce – wspiera inne wieże. Mieszaj je, ale najwięcej stawiaj bijących."],
      ["🏆", `Przetrwaj wszystkie fale, a mapa jest wygrana. Gwiazdki: 1 za wygraną, 2 za najwyżej ${TD_STAR2} straconych żyć, 3 za żadne.`],
      ["🔭", "Dotknij licznika fali w lewym dolnym rogu, aby zobaczyć, kto nadchodzi. Przycisk „Żywioły” podpowie, jakie wieże są na nich dobre."],
    ],
  },
  {
    t: "Budowa i ulepszanie",
    rows: [
      ["+", "Dotknij kręgu z plusem, wybierz wieżę i dotknij „Zbuduj”. W pierwszej grze po każdej fali dochodzą nowe wieże, po 6. masz wszystkie."],
      [
        "⬆",
        `Dotknij wieży, a na jej karcie „Ulepsz”. Wieża ma 4 poziomy, a ostatni kosztuje też ${TD_MASTER_EN}◆. Poziom widać po złotych liściach, a na 4. wieża dostaje koronę ze znakiem drogi, którą wybierzesz.`,
      ],
      [(x, y) => tdIco("coin", x, y, 1), "Sprzedaż (moneta przy wieży) oddaje 70% monet, a wieża postawiona w tej przerwie – wszystko. Budować i ulepszać możesz też w czasie fali."],
      ["=", `Łączenie: dwie wieże na tym samym poziomie, sąsiednie albo z jednym kręgiem pomiędzy, zamienisz w jedną nową za ${TD_MERGE}◆. Co z czego powstaje, zobaczysz w zakładce „Wieże”.`],
      ["✥", "Karta wieży zasłania mapę? Przesuń ją palcem. Krótkie dotknięcie karty pokazuje pełny opis, a znaczek „›” drugą stronę."],
      ["▲", "Na karcie widać, ile wieża zadała obrażeń, a pod „i” – co ją wzmacnia. Plakietki „Szybciej” i „Mocniej” mówią, że coś ją wzmacnia."],
    ],
  },
  {
    t: "Obłok, wiatr i sprytne stwory",
    rows: [
      ["☁", "Obłok: ładuje się za pokonane stwory. Gdy jest gotowy, dotknij przycisku „Obłok”, przesuń krąg i puść. Trafione stwory stoją 3 s (bossowie 2 s) i tracą trochę zdrowia."],
      ["~", "Wiatr: na Wietrznej łące przed wielkim podmuchem przez 5 s widać przycisk „Wiatr”. Dotknij go, pociągnij palcem po mapie i puść."],
      ["↩", "Miętowa strzałka: wiatr cofnie stwora. Koralowa: popchnie go naprzód. Ciężkie przesuwa o połowę słabiej, bossów wcale."],
      ["★", `Sprytne stwory: po ${UCZ.od}. fali i potem co ${UCZ.co} fal mroczne i nowe stwory uodparniają się na rodzaj wieży, który bije najmocniej.`],
      ["%", `Taka wieża zadaje im o ${tdPct(UCZ.k)} mniej obrażeń, a po każdej następnej nauce jeszcze o ${tdPct(UCZ.kr)}, najwyżej o ${tdPct(UCZ.max)}. Walcz różnymi wieżami.`],
    ],
  },
  { t: "Co bije co", draw: (x, y, w, bot) => zyKolo(x, y, w, bot) }, // koło żywiołów (28za)
  {
    t: "Żywioły",
    rows: [
      [(x, y) => zyIko("ogien", x, y, 7), "Każdy stwór ma swój stały żywioł: pokazuje go jego karta i zapowiedź fali. Znaczki przy liczniku fali w lewym dolnym rogu mówią, kogo jest najwięcej."],
      ["▲", `Stwór podatny na wieżę dostaje ${zyPct(1)} obrażeń, a odporny ${zyPct(-1)}. Podczas budowy zielona strzałka: dobra na najbliższą falę, różowa: słaba.`],
      [
        (x, y) => zyIko("lod", x, y, 7),
        "Na stwory ognia: wieże lodu i wody. Na powietrze: gromu i ziemi. Na wodę: gromu, na ziemię: powietrza, na lód: ognia. Odporności pokazuje tabela: Stwory → „Na co podatne”, a karta wieży mówi, na co jest mocna.",
      ],
      [
        (x, y) => zyIko("ziemia", x, y, 7),
        `Wieże powietrza kruszą stwory ziemi: przez ${ZYS.kruT} s dostają o ${tdPct(ZYS.kru)} więcej obrażeń od wszystkich wież. Stwory lodu i powietrza spowalniają i cofają o połowę słabiej.`,
      ],
      [(x, y) => zyIko("woda", x, y, 7), "Deszczowa moczy stwory. Mokry stwór dostaje więcej obrażeń od wież gromu i lodu, więc stawiaj je razem."],
      ["=", "Połączona wieża ma oba żywioły i liczy się lepszy. Altana i Nocny Smok nie mają żywiołu."],
    ],
  },
  {
    t: "Monety, diamenty i menu",
    rows: [
      ["🪙", "Monety dostajesz za pokonane stwory, za każdą przetrwaną falę i za wezwanie następnej przed czasem."],
      [(x, y) => tdIco("en", x, y - 4, 1), `Diamenty: +1 za każdą falę, najwyżej ${TD_EN_MAX}. Potrzebujesz ich od 4. poziomu wieży i na łączenie wież.`],
      ["+", `Diament kupisz też za monety: dotknij „+” przy liczniku u góry. Pierwszy kosztuje ${TD_SWAP} monet, każdy następny o ${TD_SWAP_UP} więcej.`],
      ["❤", "Życia widać w lewym górnym rogu. Same nie wracają, ale przywracają je niektóre karty nagród."],
      ["☰", "„Menu” zatrzymuje grę. W „Ustawieniach” zmienisz osobno głośność muzyki, wież, wiatru i tła. „Resetuj” zaczyna mapę od nowa i zabiera zebrane karty."],
    ],
  },
  {
    t: "Karty nagród i tempo",
    rows: [
      [(x, y) => uiIco("karty", x, y, 1, TDUI.violet), "Po co 3. fali wybierasz jedną z trzech kart. Działa do końca tej gry. Po 20. fali karty są co 5 fal."],
      ["↻", "Żadna karta nie pasuje? Za 1◆ wylosujesz trzy inne. „Pokaż mapę” chowa karty, żeby spokojnie pomyśleć."],
      ["▶", "Gdy wszystkie stwory fali już wyszły, możesz od razu wezwać następną. Im więcej stworów zostało, tym więcej monet."],
      ["👑", "Fali z bossem nie da się skrócić: najpierw pokonaj bossa. Fali, po której przylatuje kupiec, też nie."],
      ["➤", "Ostatnie stwory fali idą coraz szybciej, więc pilnuj końca drogi."],
    ],
  },
  {
    t: "Fale 21–100 i ulepszenia",
    rows: [
      ["100", "Po wygranej możesz grać dalej, aż do setnej fali, z tymi samymi wieżami i kartami oraz odnowionymi życiami. Gra zapisuje się w każdej przerwie."],
      ["⬆", "Od 21. fali wieże z 4. poziomu ulepszysz do 7., a każdy poziom to nowa moc. Diamentów dostajesz więcej: 2 za falę, a 4 za co piątą."],
      ["☾", "Przychodzą mroczne stwory: mają więcej zdrowia i mocniejsze sztuczki. Od 36. fali dochodzą zupełnie nowe."],
      ["👑", "W setnej fali czeka Nocny Smok. Ma trzy etapy, a każdy jest groźniejszy."],
      ["▲", `Na karcie każdej mapy możesz wybrać trudny poziom: stwory mają do ${Math.round(100 * (TRU.hp - 1))}% więcej zdrowia, karty są co ${TRU.karty[0]} fal, a gwiazdki zbierasz osobno. Wygrana zalicza też zwykły poziom.`],
      ["★", `Gwiazdki wydasz w „Ulepszeniach” (Menu). Kupione działają na każdej mapie, a karty tylko w jednej grze. Pierwsza pokonana setna fala na mapie daje ${TD_FAR_STARS} gwiazdki.`],
    ],
  },
  { t: "Jak liczą się obrażenia", rows: null }, // tdDataCalc (29c)
];
function tdRulesOpen(tab) {
  if (typeof tab === "number") TD_RULES.tab = tab;
  TD_RULES.open = true;
  TD_RULES.card = "";
  TD_DATA.n = !TD.L ? 0 : TD.mode === "wave" ? TD.wave - 1 : Math.min(TD.wave, (tdFarMax() || TD.wave + 1) - 1, TD_FAR - 1); // trwająca fala, a w przerwie – następna
  TD.menu = null;
  tdSfx("tap");
}
function tdRulesClose() {
  TD_RULES.open = false;
  tdSfx("tap");
}
function tdRulesTab(i) {
  TD_RULES.tab = i;
  TD_RULES.card = "";
  tdSfx("tap");
}
function tdRulesCard(k) {
  TD_RULES.card = k;
  TD_DATA.lv = 0;
  if (TD_EN[k] && tdFarFoe(k)) TD_DATA.n = Math.max(TD_DATA.n, tdFarFoe(k) - 1); // stwór z późnych fal: od razu fala, w której się pojawia
  TD_DATA.table = false;
  tdSfx("tap");
}
function tdRulesPage(d) {
  TD_RULES.p = Math.max(0, Math.min(TD_RULES_PAGES.length - 1, TD_RULES.p + d));
  tdSfx("tap");
}
// Escape: z karty do listy, z listy do gry. Strzałki: strona, następna wieża, fala na karcie stwora.
function tdRulesKey(k) {
  const R = TD_RULES,
    d = k === "ArrowLeft" ? -1 : k === "ArrowRight" ? 1 : 0;
  if (k === "Escape" || k === "KeyP") R.card ? tdRulesCard("") : tdRulesClose();
  else if (!d) return;
  else if (R.tab === 0) tdRulesPage(d);
  else if (R.tab === 1 && R.card) {
    const L = tdDataTow();
    tdRulesCard(L[(L.indexOf(R.card) + d + L.length) % L.length]);
  } else if (R.tab === 2 && R.card) tdDataWave(d);
}
function tdRulesDraw() {
  if (!TD_RULES.open) return;
  TDui = []; // pod okienkiem nic nie reaguje
  const R = TD_RULES,
    w = Math.min(VW - 24, 560),
    h = Math.min(VH - 16, 336),
    x = (VW - w) / 2,
    y = (VH - h) / 2;
  ctx.fillStyle = "rgba(46,42,85,.45)";
  ctx.fillRect(0, 0, VW, VH);
  TDui.push({ x: 0, y: 0, w: VW, h: VH, fn: tdRulesClose }, { x, y, w, h, fn: null });
  uiWindow(x, y, w, h, "", "", tdRulesClose);
  const bw = (w - 28 - 40 - 18) / 4;
  TD_RTABS.forEach(([s, ico], i) => tdBtn(x + 14 + (bw + 6) * i, y + 14, bw, 24, s, () => tdRulesTab(i), { violet: R.tab === i, soft: 1, ico, fs: 11 }));
  const ix = x + 16,
    iy = y + 50,
    iw = w - 32;
  if (R.card) {
    tdBtn(ix, iy - 1, 88, 26, "Wszystkie", () => tdRulesCard(""), { soft: 1, ico: "back", fs: 11.5 });
    return void [null, tdDataTower, tdDataFoe, tdDrogaKarta][R.tab](ix, iy, iw, R.card);
  }
  [tdRulesHow, tdRulesTowers, tdAlbumAll, tdDrogaLista][R.tab](ix, iy, iw, y + h - 12);
}
// podpis nad listą obrazków: co się stanie po dotknięciu
const tdRulesHint = (s, x, y, w) => tdDataText(s, x + w / 2, y + 9, TDF(700, 11.5), TDUI.sub, "center", w);
function tdRulesHow(x, y, w, bot) {
  const R = TD_RULES,
    pg = TD_RULES_PAGES[R.p],
    n = TD_RULES_PAGES.length;
  tdDataText(pg.t, x + w / 2, y + 13, TDF(900, 16), TDUI.title, "center");
  if (pg.draw) pg.draw(x, y + 20, w, bot - 34);
  const rows = pg.draw ? [] : pg.rows || tdDataCalc(),
    step = (bot - 38 - (y + 26)) / rows.length,
    fs = rows.length > 5 ? 10.5 : 12;
  rows.forEach(([ico, txt], i) => {
    const cy = y + 26 + step * (i + 0.5);
    ctx.fillStyle = "#EFE8FA";
    circ(x + 18, cy, Math.min(14, step / 2 - 1));
    if (typeof ico === "function") ico(x + 18, cy);
    else tdDataText(ico, x + 18, cy + 4.5, TDF(900, ico.length > 2 ? 9 : 13), TDUI.violet, "center");
    ctx.font = TDF(600, fs);
    const L = tdWrap(txt, w - 50);
    L.forEach((l, j) => tdDataText(l, x + 44, cy + 4 + (fs + 2.5) * (j - (L.length - 1) / 2), TDF(600, fs), TDUI.text));
  });
  const by = bot - 32;
  if (R.p > 0) tdBtn(x, by + 2, 38, 24, "", () => tdRulesPage(-1), { ico: "back", pole: 5 });
  if (R.p < n - 1) tdBtn(x + w - 40, by + 2, 38, 24, "", () => tdRulesPage(1), { primary: 1, ico: "play", pole: 5 });
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = i === R.p ? TDUI.violet : "#DCD3EE";
    circ(x + w / 2 + (i - (n - 1) / 2) * 14, by + 14, i === R.p ? 4.5 : 3.5);
  }
}
// Najważniejsza liczba wieży na obrazek: obrażenia albo to, co robi zamiast nich
const tdTowBadge = (k) => {
  const t = TD_TOWERS[k];
  return t.dmg[0] ? "⚔ " + (t.only4 ? t.dmg[3] : `${t.dmg[0]}–${t.dmg[3]}`) : k === "wia" ? "spowalnia" : "wspiera";
};
// Dwie strony: wieże do budowania (trzy rzędy po dziewięć, tło w kolorze żywiołu, Altana z boku) i połączone
function tdRulesTowers(x, y, w) {
  const R = TD_RULES,
    pol = !!R.mix;
  ["Budujesz na kręgach", `Powstają z połączenia (${TD_MERGE}◆)`].forEach((s, i) =>
    tdBtn(x + (w / 2) * i + 3, y - 2, w / 2 - 6, 24, s, () => ((R.mix = i), tdSfx("tap")), { violet: pol === !!i, soft: 1, fs: 11 }),
  );
  const rzad = (list, ry, h, n, x1 = x, w1 = w) => {
    const cw = w1 / n,
      niska = h < 80; // bez plakietki obrażeń (są po dotknięciu)
    list.forEach((k, i) => {
      const t = TD_TOWERS[k],
        cx = x1 + (w1 - cw * list.length) / 2 + cw * (i + 0.5),
        cy = ry;
      ctx.fillStyle = ZY_W[k] ? ZY[ZY_W[k]].cl : "#F4EFFA";
      rr(cx - cw / 2 + 2.5, cy, cw - 5, h, 12);
      ctx.fill();
      ctx.save();
      ctx.translate(cx, cy + (niska ? 31 : h > 150 ? 100 : t.mut ? 41 : 37));
      const s = niska ? (t.mut ? 0.55 : 0.66) : h > 150 ? 1.1 : 0.74;
      ctx.scale(s, s);
      tdTower({ k, x: 0, y: 14, lv: 0, anim: 0, cd: 1, stun: 0 });
      ctx.restore();
      if (ZY_W[k]) zyIko(ZY_W[k], cx - cw / 2 + 11, cy + 9, 4.2);
      ctx.font = TDF(800, 10.5);
      const L = tdWrap(t.kr || t.n, cw - 5); // kr – krótka nazwa na mały kafelek
      L.forEach((l, j) => tdDataText(l, cx, cy + h - (niska ? 6 : 21) - 11 * (L.length - 1 - j), TDF(800, 10.5), TDUI.title, "center", cw - 5));
      TDui.push({ x: cx - cw / 2, y: cy, w: cw, h, fn: () => tdRulesCard(k) });
      if (niska) return;
      ctx.fillStyle = t.dmg[0] ? "#FFE3EA" : "#DDF3F6";
      if (ZY_W[k]) ctx.fillStyle = "#FFFFFF";
      rr(cx - cw / 2 + 7, cy + h - 17, cw - 14, 13.5, 6.7);
      ctx.fill();
      tdDataText(tdTowBadge(k), cx, cy + h - 6.8, TDF(800, 10), TDUI.title, "center", cw - 18);
    });
  };
  if (pol) for (let i = 0; i < TD_MIXORD.length; i += 8) rzad(TD_MIXORD.slice(i, i + 8), y + 31 + (i / 8) * 77, 73, 8);
  else {
    // trzy rzędy po dwa żywioły, a z boku wysoka karta Altany (bez żywiołu)
    const bez = TD_TORD.filter((k) => !ZY_W[k]),
      zy = TD_TORD.filter((k) => ZY_W[k]),
      aw = 66;
    for (let i = 0; i < zy.length; i += 9) rzad(zy.slice(i, i + 9), y + 31 + (i / 9) * 77, 73, 9, x, w - aw * bez.length);
    bez.forEach((k, i) => rzad([k], y + 31, 227, 1, x + w - aw * (bez.length - i), aw));
  }
  tdRulesHint("Dotknij wieży, aby zobaczyć wszystkie liczby.", x, y + 268, w);
}
