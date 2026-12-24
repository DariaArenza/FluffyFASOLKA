// 28i_niebo_zasady.js — Little Bean Defense: Zasady gry jako książeczka ze stronami (krok 5, 22.12.2026).
// Otwiera ją przycisk „Zasady gry” w okienku Menu (29d).
// Otwarta książeczka zatrzymuje grę (updateTD w 25b) i przejmuje dotyk (zeruje TDui, więc przyciski pod nią nie działają).
// Strzałki ←/→ zmieniają stronę, Escape zamyka (tdKey w 27).
const TD_RULES = { open: false, p: 0 };
// Strony: t – tytuł, rows – linijki [ikonka, tekst]; ikonka to znak albo funkcja (x, y), która ją rysuje.
// Strona o mapie 3 pokazuje się sama, gdy mapa jest w grze (TD_LEVELS), czyli od lbd-0.9.62 u wszystkich. Liczby biorą się ze stałych z 24.
const tdPct = (f) => Math.round(100 * f) + "%";
const TD_RULES_PAGES = [
  {
    t: "Cel gry",
    rows: [
      ["🌀", "Stwory wychodzą z portalu i idą drogą do kryształowej bazy."],
      ["❤", "Każdy stwór, który dojdzie do bazy, zabiera życie. Gdy skończą się życia – przegrana."],
      ["▶", "W przerwie budujesz wieże. Gdy jesteś gotowa, dotknij „Fala” – przyjdzie kolejna fala."],
      ["🏆", `Przetrwaj wszystkie fale, a mapa jest wygrana. Gwiazdki: 1 za wygraną, 2 za najwyżej ${TD_STAR2} straconych żyć, 3 za żadne. Potem możesz grać bez końca.`],
      ["☰", "„Menu” u góry zatrzymuje grę. Ustawisz tam głośność, podpowiedzi i samoczynne fale, otworzysz album i wybór mapy albo zaczniesz mapę od nowa („Resetuj”)."],
    ],
  },
  {
    t: "Budowa",
    rows: [
      ["+", "Dotknij kręgu z plusem, wybierz wieżę i dotknij jej jeszcze raz (albo przycisku), aby zbudować."],
      ["⬆", `Dotknij wieży, aby ją ulepszyć – 4 poziomy za monety, ostatni też za ${TD_MASTER_EN}◆. Na 4. poziomie wybierasz jedną z dwóch premii.`],
      ["✕", "Sprzedaż oddaje 70% monet. Wieża postawiona w tej przerwie oddaje wszystko."],
      ["✋", "Mapę przesuwasz palcem. Strzałki przyspieszają grę, a licznik fali po lewej pokazuje, kto nadchodzi."],
      ["☁", "Obłok: raz na falę myszka zatrzymuje wszystkie stwory na chwilę."],
    ],
  },
  // strona wież: krótkie zdanie + premia 4. poziomu (pełny opis jest w menu budowy)
  {
    t: "Wieże",
    towers: {
      kry: "Szybkie strzały w stwora, który jest najbliżej bazy.",
      grom: "Piorun przeskakuje na kolejne stwory obok.",
      wia: "Spowalnia stwory w zasięgu, sam nie rani.",
      alt: "Sama nie strzela, przyspiesza wieże w zasięgu.",
      pod: "Cofa stwora do tyłu, ciężkie tylko spowalnia.",
    },
  },
  // łączenie wież (24e): po trzy na stronie, z opisem i liczbami; dotknięcie wieży otwiera jej Dokładne dane
  { t: "Łączenie wież", mix: `Dwie sąsiednie wieże na tym samym poziomie połączysz za ${TD_MERGE}◆: dotknij jednej, wybierz „Połącz”, potem dotknij drugiej.`, ord: TD_MIXORD.slice(0, 3) },
  { t: "Łączenie wież", mix: "Strzałka pokazuje zmianę od 1. do 4. poziomu. Dotknij wieży, aby zobaczyć liczby dla każdego poziomu i wszystkie jej moce.", ord: TD_MIXORD.slice(3, 6) },
  { t: "Łączenie: Daleki wzrok", mix: "Najpierw wykup altanie „Daleki wzrok” na 4. poziomie, a dopiero potem połącz ją z wieżą, która też ma 4. poziom. Powstanie inna, wyjątkowa wieża:", ord: TD_MIXORD.slice(6) },
  // strona stworów (rysunek z 28k, nazwa i krótki opis)
  {
    t: "Stwory",
    foes: {
      lat: "Szybki i słaby, leci w stadzie. Dobra na niego wieża gromu.",
      chm: "Wolny, ale dużo wytrzyma i zasłania innych.",
      kpt: "Ma pancerz. Gęsta chmura go nie spowalnia.",
      por: "Podmuchem przyspiesza stwory obok siebie.",
      bal: "Po pęknięciu wysypują się z niego trzy małe latawce.",
      zaj: "Co kilka sekund przeskakuje kawałek drogi.",
    },
  },
  {
    t: "Stwory",
    foes: {
      par: "Parasolem przyjmuje pierwsze ciosy za stwory, które idą za nim.",
      duch: "Co chwilę osłania się mgłą – wtedy dostaje mniej obrażeń.",
      sli: "Zostawia mgiełkę, która leczy inne stwory. Pokonaj go najpierw.",
      isk: "Lecą parą. Pokonana wraca, dopóki lata jej siostra.",
      kro: "Boss mapy 2: z jej nasionek wyrastają siewki.",
      boss: "Boss łąki i przełęczy: ma pancerz, a jego grzmot na chwilę ogłusza wieże.",
    },
  },
  {
    t: "Droga",
    rows: [
      [">>>", "Wiatr – na błękitnych płytach stwory idą szybciej."],
      ["☁", "Gęsta chmura – w niej stwory idą wolniej (oprócz Kryształowego ptaka)."],
      ["💧", "Wodospad – stwory szybko zjeżdżają nim na niższą drogę."],
      ["⇄", "Zwrotnica (mapa 2) – dotknij jej, aby puścić stwory drugą drogą. W czasie fali działa co kilka sekund."],
      ["◎", "Wieże sięgają tylko w swoim zasięgu – stawiaj je tam, gdzie droga zawraca i przechodzi blisko."],
    ],
  },
  {
    t: "Burzowa przełęcz",
    rows: [
      [(x, y) => dmIn(x, y + 9, 0.42, 0, () => buRekaw(CALM ? 0 : T)), `Wiatr co ${TD_LEVELS[3].wiatr} sekund fali zmienia kierunek. Pokazują go rękawy, białe smugi na drodze i strzałka na latarni.`],
      [">>>", `Na błękitnych płytach stwór z wiatrem biegnie (× ${tdNum(BU_ZWIATREM)}).`],
      ["<<<", `Stwór idący pod wiatr zwalnia (× ${tdNum(BU_PODWIATR)}).`],
      ["◎", "Dolna i górna prosta biegną w lewo, środkowa w prawo, więc wiatr zawsze komuś pomaga. Broń ich razem."],
      ["⚡", "Pioruny uderzają w łapacz, pień i latarnię. Nikomu nie robią krzywdy."],
    ],
  },
  ...(TD_LEVELS.includes(TD_MAPA3)
    ? [
        {
          t: TD_MAPA3.name,
          rows: [
            [(x, y) => weZzz(x - 9, y + 8, 0, 0.9), `Senne kafelki usypiają wieże: na kręgu „z z z” wieża strzela o ${tdPct(TD_SEN)} wolniej.`],
            ["✿", "Wiatraczek i altana nie strzelają, więc na sennym kręgu nic nie tracą."],
            [(x, y) => tdRulesKub("chm", x, y), `Dywanik z włóczki przed bazą: stwór dostaje kubraczek, który pochłania obrażenia równe ${tdPct(TD_KUB)} jego zdrowia (u bossa ${tdPct(TD_KUB_BOSS)}).`],
            ["1×", "Każdy stwór dostaje kubraczek tylko raz. Zwisająca nitka znaczy, że zostało go mniej niż połowa."],
            [(x, y) => tdFoeIcon("kot", x, y + 2, 0.42), "Boss Kot Kłębuś rzuca kłębkiem w wieżę. Oplątana nie działa – dotknij jej, aby ją rozplątać."],
          ],
        },
      ]
    : []),
  {
    t: "Monety, diamenty i życia",
    rows: [
      ["🪙", "Monety dostajesz za pokonane stwory i za każdą przetrwaną falę."],
      ["❤", "Życia widać w lewym górnym rogu. Nie wracają w trakcie mapy."],
      [(x, y) => tdIco("en", x, y - 4, 1), `Diamenty to energia: +1 za każdą falę, najwyżej ${TD_EN_MAX}. Potrzebujesz ich na 4. poziom wieży (${TD_MASTER_EN}◆) i łączenie wież (${TD_MERGE}◆).`],
      ["+", `Diamenty kupisz za monety: dotknij „+” przy liczniku u góry. Pierwszy kosztuje ${TD_SWAP} monet, każdy następny w tej grze o ${TD_SWAP_UP} więcej.`],
    ],
  },
];
// Najważniejsze liczby wieży k od 1. do 4. poziomu (pierwsza droga), np. „obrażenia 8→26 · co 0,5→0,38 s · zasięg 110→127”
function tdRangeTxt(k) {
  const t = TD_TOWERS[k],
    r = (key, f) => ((f = f || tdNum), t.only4 ? f(t[key][3]) : `${f(t[key][0])}→${f(t[key][3])}`),
    pc = (g) => (v) => Math.round(100 * g(v)),
    a = [];
  if (t.dmg[0]) a.push("obrażenia " + r("dmg"), `co ${r("rate")} s`);
  if (k === "wia") a.push(`spowalnia o ${r("slow", pc((v) => 1 - v))}%`);
  if (k === "alt") a.push(`przerwa krótsza o ${r("haste", pc((v) => v))}%`);
  return [...a, "zasięg " + r("rng", tdRngTxt)].join(" · ");
}
// Stwór w kubraczku z dywanika jako ikonka (30g)
function tdRulesKub(t, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(0.8, 0.8);
  tdEnemy({ t, x: 0, y: 0, off: 0, dir: 1, ph: 0, k: "", hp: 1, max: 1, slow: 0, hit: 0, icon: 1, kub: 1, kubS: 1, kubM: 1 });
  ctx.restore();
}
function tdRulesOpen() {
  TD_RULES.open = true;
  TD_RULES.p = 0;
  TD.menu = null;
  tdSfx("tap");
}
function tdRulesClose() {
  TD_RULES.open = false;
  tdSfx("tap");
}
function tdRulesPage(d) {
  const n = TD_RULES_PAGES.length;
  TD_RULES.p = Math.max(0, Math.min(n - 1, TD_RULES.p + d));
  tdSfx("tap");
}
function tdRulesKey(k) {
  if (k === "Escape" || k === "KeyP") tdRulesClose();
  else if (k === "ArrowLeft") tdRulesPage(-1);
  else if (k === "ArrowRight") tdRulesPage(1);
}
function tdRulesDraw() {
  if (!TD_RULES.open) return;
  TDui = []; // pod książeczką nic nie reaguje
  const pg = TD_RULES_PAGES[TD_RULES.p],
    n = TD_RULES_PAGES.length,
    w = Math.min(VW - 32, 460),
    h = Math.min(VH - 24, 300),
    x = (VW - w) / 2,
    y = (VH - h) / 2 + 6;
  ctx.fillStyle = "rgba(46,42,85,.45)";
  ctx.fillRect(0, 0, VW, VH);
  // dotknięcie poza kartą zamyka, na karcie – nic
  TDui.push({ x: 0, y: 0, w: VW, h: VH, fn: tdRulesClose });
  TDui.push({ x, y, w, h, fn: null });
  uiWindow(x, y, w, h, pg.t, pg.towers || pg.foes || pg.mix ? "" : "Zasady gry", tdRulesClose);
  // strony wież i stworów: przejście do dokładnych liczb (29c)
  if (pg.towers || pg.foes) tdBtn(x + 16, y + 11, 116, 27, "Dokładne dane", () => tdDataOpen(pg.towers ? 1 : 0), { soft: 1, ico: "chart", fs: 11 });
  // treść
  const tx = x + 58,
    tw = w - 78;
  let cy = y + 64;
  if (pg.towers) {
    for (const [k, short] of Object.entries(pg.towers)) {
      const t = TD_TOWERS[k];
      ctx.save();
      ctx.translate(x + 32, cy + 14);
      ctx.scale(0.6, 0.6);
      tdTower({ k, x: 0, y: 14, lv: 0, anim: 0, cd: 1, stun: 0 });
      ctx.restore();
      ctx.textAlign = "left";
      ctx.fillStyle = TDUI.title;
      ctx.font = TDF(800, 11.5);
      const nm = t.n + " · " + t.cost + " monet";
      ctx.fillText(nm, tx, cy + 6);
      const nw = ctx.measureText(nm).width + 10;
      ctx.fillStyle = TDUI.violetD;
      ctx.font = TDF(800, 9.5);
      ctx.fillText(tdRangeTxt(k), tx + nw, cy + 6, tw - nw);
      TDui.push({ x: x + 12, y: cy - 6, w: w - 24, h: 37, fn: () => tdDataOpen(1, k) });
      ctx.fillStyle = TDUI.text;
      ctx.font = TDF(600, 10);
      const lines = tdWrap(short + " Na 4. poziomie: " + tdLv4Txt(t) + ".", tw);
      lines.slice(0, 2).forEach((l, i) => ctx.fillText(l, tx, cy + 18 + 11 * i));
      cy += 38;
    }
  } else if (pg.mix) {
    ctx.textAlign = "left";
    ctx.fillStyle = TDUI.text;
    ctx.font = TDF(600, 11.5);
    tdWrap(pg.mix, w - 44).forEach((l, i) => ctx.fillText(l, x + 22, cy - 4 + 14 * i));
    cy += 24;
    const pic = (k, px) => (ctx.save(), ctx.translate(px, cy + (TD_TOWERS[k].mut ? 25 : 21)), ctx.scale(0.5, 0.5), tdTower({ k, x: 0, y: 14, lv: 0, anim: 0, cd: 1, stun: 0 }), ctx.restore());
    for (const m of pg.ord) {
      const px = x + 18,
        cw = w - 36,
        [a, b] = tdMixFrom(m);
      ctx.fillStyle = "#F4EFFA";
      rr(px, cy - 8, cw, 51, 12);
      ctx.fill();
      TDui.push({ x: px, y: cy - 8, w: cw, h: 51, fn: () => tdDataOpen(1, m) });
      pic(a, px + 20);
      pic(b, px + 56);
      pic(m, px + 96);
      ctx.fillStyle = TDUI.violet;
      ctx.font = TDF(900, 13);
      ctx.textAlign = "center";
      ctx.fillText("+", px + 38, cy + 21);
      ctx.fillText("=", px + 75, cy + 21);
      ctx.fillText("›", px + cw - 10, cy + 21);
      ctx.textAlign = "left";
      ctx.fillStyle = TDUI.title;
      ctx.font = TDF(800, 11.5);
      ctx.fillText(TD_TOWERS[m].n, px + 120, cy + 3);
      ctx.fillStyle = TDUI.text;
      ctx.font = TDF(600, 9.5);
      tdWrap(TD_TOWERS[m].s, cw - 140).forEach((l, i) => ctx.fillText(l, px + 120, cy + 14 + 10.5 * i));
      ctx.fillStyle = TDUI.violetD;
      ctx.font = TDF(800, 9.5);
      // liczby na kolorowych plakietkach, jak kafelki w Dokładnych danych
      let gx = px + 120;
      tdRangeTxt(m).split(" · ").forEach((g, i) => {
        const gw = ctx.measureText(g).width + 12;
        ctx.fillStyle = ["#FFE3EA", "#DDF3F6", "#E3F5E1"][i];
        rr(gx, cy + 28.5, gw, 13, 6.5);
        ctx.fill();
        ctx.fillStyle = TDUI.title;
        ctx.fillText(g, gx + 6, cy + 38.3);
        gx += gw + 4;
      });
      cy += 55;
    }
  } else if (pg.foes) {
    for (const [k, short] of Object.entries(pg.foes)) {
      const t = TD_EN[k];
      ctx.save();
      ctx.translate(x + 32, cy + 6);
      const sc = t.boss ? 0.5 : k === "par" || k === "bal" ? 0.82 : 0.95;
      ctx.scale(sc, sc);
      tdEnemy({ t: k, x: 0, y: 0, off: 0, dir: 1, ph: 0, k: "", hp: 1, max: 1, slow: 0, hit: 0, icon: 1 });
      ctx.restore();
      ctx.textAlign = "left";
      ctx.fillStyle = TDUI.title;
      ctx.font = TDF(800, 11.5);
      ctx.fillText(t.n + " · zabiera " + t.lives + " ❤", tx, cy + 4);
      ctx.fillStyle = TDUI.text;
      ctx.font = TDF(600, 10);
      ctx.fillText(short, tx, cy + 16, tw);
      cy += 32;
    }
  } else {
    for (const [ico, txt] of pg.rows) {
      ctx.font = TDF(600, 11.5);
      const lines = tdWrap(txt, tw);
      ctx.fillStyle = "#EFE8FA";
      circ(x + 32, cy + 4, 14);
      if (typeof ico === "function") ico(x + 32, cy + 4);
      else {
        ctx.fillStyle = TDUI.violet;
        ctx.font = TDF(900, ico.length > 2 ? 9 : 13);
        ctx.textAlign = "center";
        ctx.fillText(ico, x + 32, cy + 8.5);
      }
      ctx.textAlign = "left";
      ctx.fillStyle = TDUI.text;
      ctx.font = TDF(600, 11.5);
      lines.forEach((l, i) => ctx.fillText(l, tx, cy + 8 + 14.5 * i));
      cy += Math.max(34, 14.5 * lines.length + 14);
    }
  }
  // strony: ‹ kropki ›
  const by = y + h - 40;
  if (TD_RULES.p > 0) tdBtn(x + 14, by, 44, 30, "", () => tdRulesPage(-1), { soft: 1, ico: "back" });
  if (TD_RULES.p < n - 1) tdBtn(x + w - 58, by, 44, 30, "", () => tdRulesPage(1), { primary: 1, ico: "play" });
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = i === TD_RULES.p ? TDUI.violet : "#DCD3EE";
    circ(x + w / 2 + (i - (n - 1) / 2) * 14, by + 15, i === TD_RULES.p ? 4.5 : 3.5);
  }
}
