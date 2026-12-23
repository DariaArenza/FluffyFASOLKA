// 28i_niebo_zasady.js — Little Bean Defense: Zasady gry jako książeczka ze stronami (krok 5, 22.12.2026).
// Otwiera ją przycisk „?” w prawym górnym rogu (w grze – tdHUD w 26c, na ekranie wyboru map – drawTD w 26c).
// Otwarta książeczka zatrzymuje grę (updateTD w 25b) i przejmuje dotyk (zeruje TDui, więc przyciski pod nią nie działają).
// Strzałki ←/→ zmieniają stronę, Escape zamyka (tdKey w 27).
const TD_RULES = { open: false, p: 0 };
// Strony: t – tytuł, rows – linijki [ikonka, tekst]; ikonka to znak albo id wieży (wtedy rysujemy wieżę)
const TD_RULES_PAGES = [
  {
    t: "Cel gry",
    rows: [
      ["🌀", "Stwory wychodzą z portalu i idą drogą do kryształowej bazy."],
      ["❤", "Każdy stwór, który dojdzie do bazy, zabiera życie. Gdy skończą się życia – przegrana."],
      ["▶", "W przerwie budujesz wieże. Gdy jesteś gotowa, dotknij „▶ Fala” – przyjdzie kolejna fala."],
      ["🏆", "Przetrwaj wszystkie fale, a mapa jest wygrana i otwiera się następna."],
      ["i", "„i” u góry pokazuje dokładne dane stworów i wież, a nuta i głośnik włączają muzykę i dźwięki."],
    ],
  },
  {
    t: "Budowa",
    rows: [
      ["+", "Dotknij kręgu z plusem, wybierz wieżę i dotknij jej jeszcze raz (albo przycisku), aby zbudować."],
      ["⬆", `Dotknij wieży, aby ją ulepszyć – 4 poziomy za monety, ostatni też za ${TD_MASTER_EN}◆.`],
      ["✕", "Sprzedaż oddaje 70% monet. Wieża postawiona w tej przerwie oddaje wszystko."],
      ["✋", "Mapę przesuwasz palcem. „x2/x4” przyspiesza grę, kółko z falą po lewej pokazuje, kto nadchodzi."],
      ["☁", "Obłok: raz na falę myszka zatrzymuje wszystkie stwory na chwilę."],
    ],
  },
  // strona wież: krótkie zdanie + premia 4. poziomu (pełny opis jest w menu budowy)
  {
    t: "Wieże",
    towers: {
      kry: "Szybkie strzały w stwora, który jest najbliżej bazy.",
      grom: "Piorun przeskakuje na kolejne stwory obok.",
      wia: "Spowalnia wszystkie stwory w zasięgu. Sam nie rani.",
      alt: "Sama nie strzela – wieże w jej zasięgu strzelają szybciej.",
      pod: "Cofa stwora do tyłu, ciężkie tylko spowalnia.",
    },
  },
  // strona stworów (rysunek z 28k, nazwa i krótki opis)
  {
    t: "Stwory",
    foes: {
      lat: "Szybki i słaby, leci w stadzie. Dobra na niego wieża gromu.",
      chm: "Wolny, ale dużo wytrzyma i zasłania innych.",
      kpt: "Ma pancerz. Gęsta chmura go nie spowalnia.",
      por: "Podmuchem przyspiesza stwory obok siebie.",
      duch: "Co chwilę osłania się mgłą – wtedy dostaje mniej obrażeń.",
      boss: "Boss: ma pancerz, a jego grzmot na chwilę ogłusza wieże.",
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
    t: "Monety i życia",
    rows: [
      ["🪙", "Monety dostajesz za pokonane stwory i za każdą przetrwaną falę."],
      ["❤", "Życia widać w lewym górnym rogu. Nie wracają w trakcie mapy."],
      ["◆", `Energia: +1 za falę, najwyżej ${TD_EN_MAX}. Za ${TD_MASTER_EN}◆ i monety wieża dostaje 4. poziom z premią. „+” wymienia monety na ◆.`],
    ],
  },
];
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
// okrągły przycisk „?” (prawy górny róg)
function tdRulesBtn() {
  const x = VW - 28,
    y = 26;
  ctx.fillStyle = TDUI.shadow;
  circ(x, y + 2.5, 17);
  ctx.fillStyle = TDUI.card;
  circ(x, y, 17);
  ctx.fillStyle = TDUI.violet;
  ctx.font = TDF(900, 18);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("?", x, y + 1);
  ctx.textBaseline = "alphabetic";
  TDui.push({ x: x - 20, y: y - 20, w: 40, h: 40, fn: tdRulesOpen });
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
    y = (VH - h) / 2;
  ctx.fillStyle = "rgba(46,42,85,.45)";
  ctx.fillRect(0, 0, VW, VH);
  // dotknięcie poza kartą zamyka, na karcie – nic
  TDui.push({ x: 0, y: 0, w: VW, h: VH, fn: tdRulesClose });
  TDui.push({ x, y, w, h, fn: null });
  ctx.fillStyle = TDUI.shadow;
  rr(x, y + 4, w, h, 18);
  ctx.fill();
  ctx.fillStyle = TDUI.card;
  rr(x, y, w, h, 18);
  ctx.fill();
  // nagłówek
  ctx.textAlign = "left";
  ctx.fillStyle = TDUI.sub;
  ctx.font = TDF(700, 10);
  ctx.fillText("ZASADY GRY", x + 20, y + 22);
  ctx.fillStyle = TDUI.title;
  ctx.font = TDF(900, 18);
  ctx.fillText(pg.t, x + 20, y + 42);
  tdBtn(x + w - 44, y + 10, 34, 30, "✕", tdRulesClose, { fs: 13 });
  // strony wież i stworów: przejście do dokładnych liczb (29c)
  if (pg.towers || pg.foes) tdBtn(x + w - 168, y + 10, 116, 30, "Dokładne dane", () => tdDataOpen(pg.towers ? 1 : 0), { violet: 1, fs: 12 });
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
      ctx.fillText(t.n + " · " + t.cost + " monet", tx, cy + 6);
      ctx.fillStyle = TDUI.text;
      ctx.font = TDF(600, 10);
      const lines = tdWrap(short + " Na 4. poziomie: " + t.lv4 + ".", tw);
      lines.slice(0, 2).forEach((l, i) => ctx.fillText(l, tx, cy + 18 + 11 * i));
      cy += 38;
    }
  } else if (pg.foes) {
    for (const [k, short] of Object.entries(pg.foes)) {
      const t = TD_EN[k];
      ctx.save();
      ctx.translate(x + 32, cy + 6);
      const sc = t.boss ? 0.55 : 0.95;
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
      ctx.fillStyle = TDUI.violet;
      ctx.font = TDF(900, ico.length > 2 ? 9 : 13);
      ctx.textAlign = "center";
      ctx.fillText(ico, x + 32, cy + 8.5);
      ctx.textAlign = "left";
      ctx.fillStyle = TDUI.text;
      ctx.font = TDF(600, 11.5);
      lines.forEach((l, i) => ctx.fillText(l, tx, cy + 8 + 14.5 * i));
      cy += Math.max(34, 14.5 * lines.length + 14);
    }
  }
  // strony: ‹ kropki ›
  const by = y + h - 40;
  if (TD_RULES.p > 0) tdBtn(x + 14, by, 40, 30, "‹", () => tdRulesPage(-1), { fs: 16 });
  if (TD_RULES.p < n - 1) tdBtn(x + w - 54, by, 40, 30, "›", () => tdRulesPage(1), { primary: 1, fs: 16 });
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = i === TD_RULES.p ? TDUI.violet : "#DCD3EE";
    circ(x + w / 2 + (i - (n - 1) / 2) * 14, by + 15, i === TD_RULES.p ? 4.5 : 3.5);
  }
}
