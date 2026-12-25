// 36_uczenie.js — Little Bean Defense: „Stwory się uczą” (próba, 25.12.2026; testerzy: jedna wieża wszystko niszczy, a od połowy gry nie ma co robić).
// Tylko w falach 21–100 i dalej (TD.inf). Po 30. fali i potem co 10 fal mroczne i nowe stwory (pole far, 33) uodparniają się na rodzaj wieży, który w ostatnich
// 10 falach zadał najwięcej obrażeń: zadaje im uczIle mniej (20% po 30. fali, z każdą nauką o 7 punktów więcej, najwyżej 60%). Następna nauka zastępuje poprzednią. Zwykłych stworów to nie dotyczy.
// Stan (zapis 33e): TD.ucz – rodzaj wieży, który znają; TD.szk = {rodzaj: obrażenia} od ostatniej nauki; TD.szkF – to samo w trwającej fali (niezapisywane).
// Woła: tdHit (25c) – uczTraf i uczLicz, tdStartWave (25) – uczStart, tdPoFali (34) – uczPoFali, updateTD (25b) – uczTick, rysunki – 26b, 26c, 26g.
// Stałe UCZ są w 33, bo używa ich już Poradnik (28i).
const TD_UCZW = { open: false };
// Po której fali będzie najbliższa nauka
function uczKiedy() {
  const n = Math.max(UCZ.od, UCZ.co * Math.ceil((TD.mode === "wave" ? TD.wave : TD.wave + 1) / UCZ.co));
  return n <= TD.mglaD ? n + UCZ.co : n; // „Mgła zapomnienia” kupca (38)
}
const uczZna = (e, src) => !!src && !!TD.ucz && !!TD.inf && src.k === TD.ucz && !!TD_EN[e.t].far;
// O ile mniej zadaje teraz znana wieża (ostatnia nauka była po fali podzielnej przez UCZ.co)
const uczTeraz = () => uczIle(UCZ.co * Math.floor((TD.mode === "wave" ? TD.wave - 1 : TD.wave) / UCZ.co));
// Mnożnik obrażeń
function uczTraf(e, src) {
  if (!uczZna(e, src)) return 1;
  e.uczT = T;
  return 1 - uczTeraz();
}
function uczLicz(src, dmg) {
  if (src && TD.inf && TD.szkF) TD.szkF[src.k] = (TD.szkF[src.k] || 0) + dmg;
}
const uczStart = () => (TD.szkF = {});
// Obrażenia od ostatniej nauki razem z trwającą falą: [[rodzaj, część całości]], od największej
function uczLista() {
  const s = Object.assign({}, TD.szk);
  if (TD.mode === "wave") for (const k in TD.szkF) s[k] = (s[k] || 0) + TD.szkF[k];
  const r = Object.values(s).reduce((a, b) => a + b, 0) || 1;
  return Object.keys(s)
    .map((k) => [k, s[k] / r])
    .sort((a, b) => b[1] - a[1]);
}
function uczPoFali() {
  if (!TD.inf) return;
  const s = Object.assign({}, TD.szk); // nowy obiekt, bo stary może być w zapisie gry
  for (const k in TD.szkF) s[k] = Math.round((s[k] || 0) + TD.szkF[k]);
  TD.szk = s;
  TD.szkF = {};
  const top = Object.keys(s).sort((a, b) => s[b] - s[a])[0];
  if (!top || TD.wave < UCZ.od - UCZ.zap) return;
  if (TD.wave % UCZ.co === 0 && TD.wave <= TD.mglaD)
    TD.szk = {}; // mgła: w tej nauce nic nie zapamiętały
  else if (TD.wave % UCZ.co === 0) {
    TD.uczM = [TD.ucz === top ? `Stwory dalej znają: ${TD_TOWERS[top].n}` : `Stwory nauczyły się: ${TD_TOWERS[top].n} (−${tdPct(uczIle(TD.wave))} obrażeń)`, 4];
    TD.ucz = top;
    TD.szk = {};
  } else if (TD.wave % UCZ.co === UCZ.co - UCZ.zap && !(TD.wave + UCZ.zap <= TD.mglaD)) {
    TD.uczM = [`Za ${UCZ.zap} fale stwory uodpornią się na: ${TD_TOWERS[top].n}`, 4];
    try {
      if (TD_TIPS && !localStorage.getItem("lbd_ucz")) TD_UCZW.auto = true;
    } catch (err) {}
  }
}
// Komunikat czeka, aż zniknie „Fala pokonana!”; pierwszym razem zamiast niego otwiera się okienko
function uczTick() {
  if (TD_UCZW.auto && TD.mode === "build" && !TD.menu && !TD.merge) {
    TD_UCZW.auto = false;
    TD.uczM = null;
    return uczOkno();
  }
  if (TD.uczM && !TD.msg) (tdMsg(...TD.uczM), (TD.uczM = null));
}
function uczOkno() {
  TD_UCZW.open = true;
  TD.menu = TD.cel = TD.wce = null;
  try {
    localStorage.setItem("lbd_ucz", "1");
  } catch (err) {}
  tdSfx("tap");
}
function uczZamknij() {
  TD_UCZW.open = false;
  tdSfx("tap");
}

// ---------- rysunek ----------
function uczTarcza(x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  for (const [c, q] of [
    ["#FFFFFF", 1.28],
    ["#6E56B8", 1],
  ]) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(0, -7 * q);
    ctx.quadraticCurveTo(3 * q, -4.6 * q, 6 * q, -4.8 * q);
    ctx.quadraticCurveTo(6.4 * q, 3.6 * q, 0, 7.4 * q);
    ctx.quadraticCurveTo(-6.4 * q, 3.6 * q, -6 * q, -4.8 * q);
    ctx.quadraticCurveTo(-3 * q, -4.6 * q, 0, -7 * q);
    ctx.fill();
  }
  ctx.fillStyle = "#FFD95E";
  tdStar(0, 0, 3.4);
  ctx.restore();
}
// Na stworze: chwilę po słabszym trafieniu (tdEnemy, 26b)
function uczZnak(e, x, y, r) {
  const a = 1 - (T - (e.uczT === undefined ? -9 : e.uczT)) / 0.5;
  if (a <= 0) return;
  ctx.globalAlpha = Math.min(1, 2 * a);
  uczTarcza(x + r, y - r * 0.6, TD_EN[e.t].boss ? 1.1 : 0.7);
  ctx.globalAlpha = 1;
}
// Przy wieżach, które stwory już znają (tdDynamic, 26c)
function uczWieze() {
  if (TD.ucz && TD.inf) for (const w of TD.towers) if (w.k === TD.ucz) uczTarcza(w.x + 19 * tdTopK(), w.y + 1, 1);
}
// Napis na tabliczce; pusty, gdy stwory jeszcze nikogo nie znają
function uczNapis() {
  if (!TD.inf || (TD.mode !== "build" && TD.mode !== "wave")) return "";
  const top = uczLista()[0];
  return TD.ucz ? `Znają: ${TD_TOWERS[TD.ucz].n}` : top ? `Uczą się: ${TD_TOWERS[top[0]].n}` : "";
}
function uczBtn() {
  const s = uczNapis();
  if (!s) return;
  ctx.font = TDF(900, 12);
  tdBtn(8, (TD.karty || []).length ? 82 : 50, ctx.measureText(s).width + 42, 28, s, uczOkno, { soft: 1, fs: 12, ico: "nauka" });
}
UI_ICO.nauka = () => {
  // otwarta książka
  uiPoly([
    [-7.5, -5],
    [-3, -5.5],
    [-0.8, -4],
    [-0.8, 6],
    [-3, 4.6],
    [-7.5, 5],
  ]);
  uiPoly([
    [7.5, -5],
    [3, -5.5],
    [0.8, -4],
    [0.8, 6],
    [3, 4.6],
    [7.5, 5],
  ]);
};
function uczOknoDraw() {
  if (!TD_UCZW.open) return;
  if (!TD.L || !TD.inf) return void (TD_UCZW.open = false);
  TDui = [];
  const l = uczLista().slice(0, 4),
    w = Math.min(VW - 24, 440),
    h = 162 + 21 * Math.max(1, l.length),
    x = (VW - w) / 2,
    y = (VH - h) / 2 + 6,
    tekst = (s, yy, f, c) => {
      ctx.font = f;
      const L = tdWrap(s, w - (yy < y + 60 ? 84 : 36));
      L.forEach((q, i) => tdDataText(q, x + 18, yy + 15 * i, f, c));
      return yy + 15 * L.length;
    };
  ctx.fillStyle = "rgba(46,42,85,.45)";
  ctx.fillRect(0, 0, VW, VH);
  TDui.push({ x: 0, y: 0, w: VW, h: VH, fn: uczZamknij }, { x, y, w, h, fn: null });
  uiWindow(x, y, w, h, "Stwory się uczą!", "", uczZamknij);
  let yy = tekst(`Co ${UCZ.co} fal mroczne i nowe stwory uodparniają się na rodzaj wieży, który je najmocniej bije. Za każdym razem mocniej.`, y + 44, TDF(600, 12), TDUI.text);
  if (TD.ucz) yy = tekst(`Teraz znają: ${TD_TOWERS[TD.ucz].n}. Zadaje im o ${tdPct(uczTeraz())} mniej`, yy + 3, TDF(900, 12.5), "#C2476B");
  yy = tekst(`Po ${uczKiedy()}. fali nauczą się tej z góry (−${tdPct(uczIle(uczKiedy()))}):`, yy + 3, TDF(800, 12), TDUI.title);
  if (!l.length) tekst("Jeszcze żadna wieża nie walczyła.", yy, TDF(600, 12), TDUI.sub);
  l.forEach(([k, f], i) => {
    const by = yy - 9 + 21 * i,
      bw = w - 230;
    tdDataText(TD_TOWERS[k].n, x + 18, by + 10, TDF(800, 12), TDUI.text);
    ctx.fillStyle = "#E6DEF4";
    rr(x + 160, by + 1, bw, 11, 5.5);
    ctx.fill();
    ctx.fillStyle = i ? "#A98BEA" : "#E5668E";
    rr(x + 160, by + 1, Math.max(11, bw * f), 11, 5.5);
    ctx.fill();
    tdDataText(tdPct(f), x + 168 + bw, by + 10, TDF(800, 12), TDUI.text);
  });
  tdRada("walcz kilkoma rodzajami wież. Zbędną sprzedaj albo połącz z inną.", x + 16, y + h - 50, w - 32);
}
