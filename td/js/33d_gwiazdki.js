// 33d_gwiazdki.js — Little Bean Defense: stałe Ulepszenia za gwiazdki (poprawki od testerów, 24.12.2026).
// Gwiazdki z map (1–3) i za setną falę (TD_FAR_STARS) wydaje się w okienku „Ulepszenia” na ekranie krainy i w zakładce Poradnika (tdDrzTresc). Kupione działają na każdej mapie;
// „Oddaj gwiazdki” zwraca wszystkie, więc nie da się źle wybrać. Zapis: TDS.drz = {id: poziom}. Wartość: tdDrzV(id) – używają jej 25, 25b i 26c.
const TD_DRZ = [
  { id: "coin", n: "Pełna sakiewka", v: [30, 60], t: (v) => `+${v} monet na start mapy`, ico: (x, y) => tdIco("coin", x, y, 1.5) },
  { id: "dmg", n: "Ostre kryształy", v: [0.05, 0.1], t: (v) => `wieże zadają +${Math.round(100 * v)}% obrażeń`, ico: "⚔" },
  { id: "rng", n: "Bystre oko", v: [0.04, 0.08], t: (v) => `wieże strzelają o ${Math.round(100 * v)}% dalej`, ico: "◎" },
  { id: "en", n: "Zapas diamentów", v: [1, 2], t: (v) => `+${v}◆ na start mapy`, ico: (x, y) => tdIco("en", x, y, 1.5) },
  { id: "life", n: "Mocny kryształ", v: [3, 6], t: (v) => `+${v} żyć`, ico: (x, y) => tdIco("heart", x, y, 1.5) },
  { id: "bub", n: "Długi obłok", v: [0.5, 1], t: (v) => `obłok myszki trwa o ${tdNum(v)} s dłużej`, ico: (x, y) => uiIco("cloud", x, y, 1.4, TDUI.violet) },
];
const TD_DRZ_COST = [1, 2]; // cena 1. i 2. poziomu w gwiazdkach (całość: 18)
const TD_DRZW = { open: false };
const tdDrzLv = (id) => Math.min(2, (TDS.drz && TDS.drz[id]) || 0);
function tdDrzV(id) {
  const n = tdDrzLv(id);
  return n ? TD_DRZ.find((d) => d.id === id).v[n - 1] : 0;
}
// Zdobyte gwiazdki: z map i za setne fale; tdDrzFree – jeszcze niewydane
const tdDrzAll = () => TD_LEVELS.reduce((s, _, i) => s + (TDS.stars[i] || 0) + (TDS.w100[i] ? TD_FAR_STARS : 0), 0);
const tdDrzFree = () => tdDrzAll() - TD_DRZ.reduce((s, d) => s + TD_DRZ_COST.slice(0, tdDrzLv(d.id)).reduce((a, b) => a + b, 0), 0);
function tdDrzBuy(id) {
  const n = tdDrzLv(id);
  if (n > 1 || tdDrzFree() < TD_DRZ_COST[n]) return void tdSfx("nope");
  TDS.drz[id] = n + 1;
  tdSave();
  tdSfx("upg");
}
function tdDrzReset() {
  TDS.drz = {};
  tdSave();
  tdSfx("coin");
}
function tdDrzOpen() {
  TD_DRZW.open = true;
  tdSfx("tap");
}
function tdDrzClose() {
  TD_DRZW.open = false;
  tdSfx("tap");
}
function tdDrzDraw() {
  if (!TD_DRZW.open) return;
  TDui = []; // pod okienkiem nic nie reaguje
  const w = 520, h = 316, x = (VW - w) / 2, y = (VH - h) / 2 + 6;
  ctx.fillStyle = "rgba(46,42,85,.45)";
  ctx.fillRect(0, 0, VW, VH);
  TDui.push({ x: 0, y: 0, w: VW, h: VH, fn: tdDrzClose }, { x, y, w, h, fn: null });
  uiWindow(x, y, w, h, "Ulepszenia", "", tdDrzClose);
  tdDrzTresc(x + 16, y + 34, w - 32, y + h - 9);
}
// Treść okienka i zakładki „Ulepszenia” w Poradniku (28i): opis, sześć kart, na dole gwiazdki do wydania.
// W trakcie mapy można kupować, ale nie oddawać: inaczej gracz brałby monety na start, a potem zamieniał je na obrażenia.
function tdDrzTresc(x, y, w, bot) {
  const free = tdDrzFree(), cw = (w - 16) / 3, ch = Math.min(104, (bot - 30 - y - 20 - 14) / 2);
  tdDataText(TD.L ? "Działają na wszystkich mapach. Monety, diamenty i życia dostaniesz od następnej gry." : "Działają na wszystkich mapach. Gwiazdki dostajesz za wygrane mapy i za setną falę.", x + w / 2, y + 10, TDF(700, 11.5), TDUI.text, "center", w);
  TD_DRZ.forEach((d, i) => {
    const cx = x + (i % 3) * (cw + 8), cy = y + 20 + Math.floor(i / 3) * (ch + 7), n = tdDrzLv(d.id), full = n > 1, cost = TD_DRZ_COST[n], ok = !full && free >= cost;
    ctx.fillStyle = n ? "#FFF3D2" : "#F4EFFA";
    rr(cx, cy, cw, ch, 13);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    circ(cx + 21, cy + 22, 14);
    if (typeof d.ico === "function") d.ico(cx + 21, cy + 22);
    else tdDataText(d.ico, cx + 21, cy + 28, TDF(900, 17), TDUI.violet, "center");
    tdDataText(tdFitLine(d.n, cw - 48, 12.5, 9, 900), cx + 41, cy + 20, ctx.font, TDUI.title);
    for (let j = 0; j < 2; j++) (ctx.fillStyle = j < n ? "#F0B341" : "#D5CBE9"), circ(cx + 45 + 11 * j, cy + 30, 3.6);
    ctx.font = TDF(700, 11);
    tdWrap(d.t(d.v[full ? 1 : n]), cw - 20).slice(0, 2).forEach((l, j) => tdDataText(l, cx + 10, cy + 52 + 13 * j, TDF(700, 11), full ? "#23855A" : TDUI.text));
    if (full) tdDataText("✓ gotowe", cx + cw / 2, cy + ch - 14, TDF(800, 11.5), "#23855A", "center");
    else {
      const bx = cx + 8, by = cy + ch - 33;
      tdBtn(bx, by, cw - 16, 25, n ? "Wzmocnij" : "Wybierz", () => tdDrzBuy(d.id), ok ? { primary: 1, fs: 12 } : { off: 1, fs: 12 });
      for (let j = 0; j < cost; j++) krGwiazda(bx + cw - 30 - 15 * j, by + 12, 6.5, 1);
    }
  });
  const by = bot - 27;
  krGwiazda(x + 14, by + 11, 9, 1);
  tdDataText(`Do wydania: ${free} z ${tdDrzAll()}`, x + 30, by + 16, TDF(900, 14), TDUI.title);
  const any = TD_DRZ.some((d) => tdDrzLv(d.id));
  if (TD.L) tdDataText("Gwiazdki oddasz na ekranie krainy", x + w, by + 16, TDF(700, 11), TDUI.sub, "right");
  else tdBtn(x + w - 150, by - 2, 150, 27, "Oddaj gwiazdki", tdDrzReset, any ? { soft: 1, fs: 12 } : { off: 1, fs: 12 });
}
