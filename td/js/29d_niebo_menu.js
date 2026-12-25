// 29d_niebo_menu.js — Little Bean Defense: przycisk „Menu” w prawym górnym rogu (tdMenuBtn) i okienko menu (tdPauseDraw).
// Dwie zakładki (TD_PAUSE.tab): 0 „Gra” i 1 „Dźwięk” – cztery suwaki głośności i „Wycisz wszystko”. W „Gra”: podpowiedzi, fale ruszające same (26g), Poradnik (28i), „Resetuj” (ta sama mapa od 1. fali), wybór mapy i wyjście do Fasolki.
// Otwarte zatrzymuje grę (updateTD w 25b) i przejmuje dotyk (zeruje TDui). Poradnik otwiera się nad nim, po zamknięciu wraca się do menu.
// ask – co czeka na drugie dotknięcie („Na pewno?”), bo wyjście w trakcie mapy kasuje postęp.
const TD_PAUSE = { open: false, ask: "", tab: 0 };
function tdPauseOpen() {
  TD_PAUSE.open = true;
  TD_PAUSE.ask = "";
  TD_PAUSE.tab = 0;
  TD.menu = null;
  tdSfx("tap");
}
function tdPauseClose() {
  TD_PAUSE.open = false;
  tdSfx("tap");
}
function tdPauseLeave(where, fn) {
  const playing = TD.L && (TD.mode === "build" || TD.mode === "wave");
  if (playing && TD_PAUSE.ask !== where) return void ((TD_PAUSE.ask = where), tdSfx("tap"));
  TD_PAUSE.open = false;
  tdSfx("tap");
  fn();
}
// Przycisk z napisem, żeby od razu było wiadomo, gdzie szukać wyjścia i ustawień
function tdMenuBtn() {
  tdBtn(VW - 78, 9, 70, 26, "Menu", tdPauseOpen, { ico: "menu", fs: 12, pole: 6 });
}
// Wiersz z przełącznikiem: ikonka, nazwa, suwak wł./wył.
function tdPauseSwitch(x, y, w, ico, label, on, fn) {
  ctx.fillStyle = "#F4EFFA";
  rr(x, y, w, 38, 13);
  ctx.fill();
  uiIco(ico, x + 18, y + 19, 1, on ? TDUI.violet : "#A79DC4");
  ctx.fillStyle = TDUI.text;
  ctx.font = TDF(800, 11.5);
  ctx.textAlign = "left";
  label.forEach((l, i) => ctx.fillText(l, x + 34, y + 23 + (i - (label.length - 1) / 2) * 13, w - 78));
  ctx.fillStyle = on ? TDUI.acc : "#C9C1DB";
  rr(x + w - 43, y + 10, 34, 18, 9);
  ctx.fill();
  ctx.fillStyle = "#fff";
  circ(x + w - (on ? 18 : 34), y + 19, 6.8);
  TDui.push({ x, y, w, h: 38, fn });
}
// Głośność: ikonka wycisza i włącza, suwak ustawia (przeciąganie – VOL_DRAG, pointermove w 99_start.js)
const VOL_DRAG = { kind: "", x: 0, w: 1 };
function tdVolRow(x, y, w, kind, label, off) {
  const v = off ? 0 : LBD_VOL[kind],
    tx = x + 44,
    tw = w - 58,
    ty = y + 32;
  ctx.fillStyle = "#F4EFFA";
  rr(x, y, w, 46, 13);
  ctx.fill();
  uiIco(kind, x + 21, y + 23, 1.15, off ? "#A79DC4" : TDUI.violet);
  if (off) {
    ctx.strokeStyle = TDUI.warn;
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x + 12, y + 32);
    ctx.lineTo(x + 30, y + 14);
    ctx.stroke();
  }
  ctx.font = TDF(800, 12);
  ctx.fillStyle = TDUI.text;
  ctx.textAlign = "left";
  ctx.fillText(label, tx - 4, y + 17);
  ctx.textAlign = "right";
  ctx.fillStyle = off ? TDUI.sub : TDUI.accD;
  ctx.fillText(off ? "wył." : Math.round(100 * v) + "%", x + w - 10, y + 17);
  ctx.fillStyle = "#D9CFEC";
  rr(tx, ty - 3, tw, 6, 3);
  ctx.fill();
  if (v) {
    ctx.fillStyle = TDUI.acc;
    rr(tx, ty - 3, Math.max(6, tw * v), 6, 3);
    ctx.fill();
  }
  ctx.fillStyle = off ? "#B9ACD2" : TDUI.violetD;
  circ(tx + tw * v, ty + 1, 8);
  ctx.fillStyle = "#fff";
  circ(tx + tw * v, ty, 7);
  TDui.push({ x, y, w: 36, h: 46, fn: () => lbdAudioSet(kind) });
  TDui.push({ x: x + 36, y, w: w - 36, h: 46, fn: () => ((VOL_DRAG.kind = kind), (VOL_DRAG.x = tx), (VOL_DRAG.w = tw), (VOL_DRAG.v0 = LBD_VOL[kind]), tdVolMove(UI_PRESS.x)) });
}
function tdVolMove(x) {
  lbdVolSet(VOL_DRAG.kind, (x - VOL_DRAG.x) / VOL_DRAG.w);
}
// puszczenie suwaka: przy dźwiękach zagra próbkę nowej głośności
function tdVolUp() {
  const k = VOL_DRAG.kind;
  // ściągnięty do zera: ikonka ma potem przywrócić głośność sprzed ściągania
  if (lbdOff(k)) ((LBD_VOL[k] = VOL_DRAG.v0), lbdVolApply(k, false));
  if (k === "sfx") tdSfx("coin");
  if (k === "wia") tdSfx("z0_podmuch");
  if (k === "amb") tdSfx("t_dzwonek");
  VOL_DRAG.kind = "";
}
// ---------- zakładka „Dźwięk” ----------
const VOL_KOL = [
    ["mus", "Muzyka"],
    ["sfx", "Wieże i stwory"],
    ["wia", "Szum wiatru"],
    ["amb", "Ptaki i tło mapy"],
  ],
  volCisza = () => VOL_KOL.every(([k]) => lbdOff(k));
let VOL_BYLO = ""; // co grało przed „Wycisz wszystko” – włączenie przywraca tylko to
function tdVolWszystko() {
  const cisza = volCisza();
  if (!cisza) VOL_BYLO = VOL_KOL.map((v) => v[0]).filter((k) => !lbdOff(k)).join();
  for (const [k] of VOL_KOL) {
    if (lbdOff(k) !== cisza || (cisza && VOL_BYLO && !VOL_BYLO.includes(k))) continue;
    lbdOffSet(k, !cisza);
    lbdVolApply(k, cisza);
  }
  tdSfx("tap");
}
function tdPauseDzwiek(ix, cy, w, half) {
  VOL_KOL.forEach(([k, l], i) => tdVolRow(ix + (i % 2) * (half + 8), cy + (i > 1 ? 54 : 0), half, k, l, lbdOff(k)));
  const c = volCisza();
  tdBtn(ix, cy + 112, w - 32, 34, c ? "Włącz dźwięk" : "Wycisz wszystko", tdVolWszystko, { on: c, soft: 1, ico: "sfx", fs: 13 });
}
function tdPauseDraw() {
  if (!TD_PAUSE.open || TD_RULES.open || TD_ALBUM.open) return;
  TDui = []; // pod okienkiem nic nie reaguje
  const inMap = !!TD.L,
    playing = inMap && (TD.mode === "build" || TD.mode === "wave"),
    w = Math.min(VW - 16, 476),
    h = inMap ? 304 : 250, // ta sama w obu zakładkach, żeby okienko nie skakało
    x = (VW - w) / 2,
    y = (VH - h) / 2 + 6,
    ix = x + 16,
    half = (w - 40) / 2,
    ask = TD_PAUSE.ask;
  ctx.fillStyle = "rgba(46,42,85,.45)";
  ctx.fillRect(0, 0, VW, VH);
  TDui.push({ x: 0, y: 0, w: VW, h: VH, fn: tdPauseClose }, { x, y, w, h, fn: () => (TD_PAUSE.ask = "") });
  uiWindow(x, y, w, h, "Menu", inMap ? TD.L.name : "", tdPauseClose);
  let cy = y + (inMap ? 54 : 50);
  [
    ["Gra", inMap ? "play" : "map"],
    ["Dźwięk", "sfx"],
  ].forEach(([l, ico], i) => tdBtn(ix + i * (half + 8), cy, half, 30, l, () => ((TD_PAUSE.tab = i), (TD_PAUSE.ask = ""), tdSfx("tap")), { violet: TD_PAUSE.tab === i, soft: 1, ico, fs: 13 }));
  cy += 42;
  if (TD_PAUSE.tab) return void tdPauseDzwiek(ix, cy + (inMap ? 12 : 0), w, half);
  const third = (w - 48) / 3;
  if (inMap) {
    tdBtn(ix, cy, w - 32, 36, playing ? "Graj dalej" : "Zamknij menu", tdPauseClose, { primary: 1, ico: playing ? "play" : "close", fs: 16 });
    cy += 46;
  }
  tdPauseSwitch(ix, cy, half, "bulb", ["Podpowiedzi", "w grze"], TD_TIPS, tdTipsSet);
  tdPauseSwitch(ix + half + 8, cy, half, "auto", ["Fale ruszają", `same po ${TD_AUTO_S} s`], TD_AUTO, tdAutoSet);
  cy += 48;
  tdBtn(ix, cy, w - 32, 34, "Poradnik i ulepszenia", tdRulesOpen, { violet: 1, ico: "book", fs: 14 });
  cy += 44;
  // wyjścia – na dole, w trakcie mapy z potwierdzeniem drugim dotknięciem
  const leave = (lx, lw, id, ico, label, fn) => tdBtn(lx, cy, lw, 34, ask === id ? "Na pewno?" : label, () => tdPauseLeave(id, fn), { violet: ask === id, soft: 1, ico, fs: 13 });
  if (inMap) {
    leave(ix, third, "reset", "again", "Resetuj", () => tdStart(TD.lv));
    leave(ix + third + 8, third, "maps", "map", "Mapy", tdToSelect);
    leave(ix + 2 * third + 16, third, "exit", "home", "Do Fasolki", () => openMenu("start"));
    if (ask) {
      ctx.fillStyle = TDUI.warn;
      ctx.font = TDF(800, 11);
      ctx.textAlign = "center";
      ctx.fillText(
        ask === "reset"
          ? "Mapa zacznie się od 1. fali. Dotknij jeszcze raz."
          : TD.mode === "wave"
            ? "Gra zapisana: wrócisz do początku tej fali. Dotknij jeszcze raz."
            : "Gra jest zapisana. Dotknij jeszcze raz.",
        x + w / 2,
        cy + 51,
      );
    }
  } else leave(ix, w - 32, "exit", "home", "Wróć do Fasolki", () => openMenu("start"));
}
