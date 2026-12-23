// 29d_niebo_menu.js — Little Bean Defense: przycisk „Menu” w prawym górnym rogu (tdMenuBtn) i okienko menu (tdPauseDraw).
// W jednym miejscu: muzyka, dźwięki, Zasady gry (28i), Dokładne dane (29c), wybór mapy i wyjście do Fasolki.
// Otwarte zatrzymuje grę (updateTD w 25b) i przejmuje dotyk (zeruje TDui). Zasady i Dane otwierają się nad nim, po zamknięciu wraca się do menu.
// ask – co czeka na drugie dotknięcie („Na pewno?”), bo wyjście w trakcie mapy kasuje postęp.
const TD_PAUSE = { open: false, ask: "" };
function tdPauseOpen() {
  TD_PAUSE.open = true;
  TD_PAUSE.ask = "";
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
  const w = 86,
    x = VW - w - 8,
    y = 9;
  tdBtn(x, y, w, 34, "", tdPauseOpen, { violet: 1 });
  ctx.fillStyle = "#fff";
  for (let i = 0; i < 3; i++) {
    rr(x + 15, y + 10 + 5.5 * i, 15, 2.6, 1.3);
    ctx.fill();
  }
  ctx.font = TDF(800, 14);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("Menu", x + 37, y + 17.5);
  ctx.textBaseline = "alphabetic";
}
// ikonki rysowane wokół (0, 0), mniej więcej 18×18
const TD_PAUSE_ICO = {
  mus() {
    ell(-4.5, 6, 3.6, 2.8, -0.3);
    ell(5, 4, 3.6, 2.8, -0.3);
    ctx.beginPath();
    ctx.moveTo(-1.8, 5.5);
    ctx.lineTo(-1.8, -6);
    ctx.lineTo(7.6, -8);
    ctx.lineTo(7.6, 3.5);
    ctx.stroke();
  },
  sfx() {
    ctx.beginPath();
    ctx.moveTo(-9, -3);
    ctx.lineTo(-5, -3);
    ctx.lineTo(0, -7.5);
    ctx.lineTo(0, 7.5);
    ctx.lineTo(-5, 3);
    ctx.lineTo(-9, 3);
    ctx.closePath();
    ctx.fill();
    for (const r of [4.5, 8.5]) {
      ctx.beginPath();
      ctx.arc(1, 0, r, -0.8, 0.8);
      ctx.stroke();
    }
  },
};
// Wiersz z przełącznikiem: ikonka, nazwa, suwak wł./wył.
function tdPauseSwitch(x, y, w, ico, label, on, fn) {
  ctx.fillStyle = "#F4EFFA";
  rr(x, y, w, 40, 14);
  ctx.fill();
  ctx.save();
  ctx.translate(x + 21, y + 20);
  ctx.fillStyle = ctx.strokeStyle = on ? TDUI.violet : "#A79DC4";
  ctx.lineWidth = 2;
  ctx.lineCap = ctx.lineJoin = "round";
  TD_PAUSE_ICO[ico]();
  ctx.restore();
  ctx.fillStyle = TDUI.text;
  ctx.font = TDF(800, 13);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x + 38, y + 20.5);
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = on ? TDUI.acc : "#C9C1DB";
  rr(x + w - 48, y + 10, 38, 20, 10);
  ctx.fill();
  ctx.fillStyle = "#fff";
  circ(x + w - (on ? 20 : 38), y + 20, 7.5);
  TDui.push({ x, y, w, h: 40, fn });
}
function tdPauseDraw() {
  if (!TD_PAUSE.open || TD_RULES.open || TD_DATA.open) return;
  TDui = []; // pod okienkiem nic nie reaguje
  const inMap = !!TD.L,
    playing = inMap && (TD.mode === "build" || TD.mode === "wave"),
    w = 340,
    h = inMap ? 262 : 208,
    x = (VW - w) / 2,
    y = (VH - h) / 2,
    ix = x + 16,
    half = (w - 40) / 2,
    ask = TD_PAUSE.ask;
  ctx.fillStyle = "rgba(46,42,85,.45)";
  ctx.fillRect(0, 0, VW, VH);
  TDui.push({ x: 0, y: 0, w: VW, h: VH, fn: tdPauseClose }, { x, y, w, h, fn: () => (TD_PAUSE.ask = "") });
  ctx.fillStyle = TDUI.shadow;
  rr(x, y + 4, w, h, 20);
  ctx.fill();
  ctx.fillStyle = "#FFFDF8";
  rr(x, y, w, h, 20);
  ctx.fill();
  ctx.textAlign = "left";
  ctx.fillStyle = TDUI.title;
  ctx.font = TDF(900, 19);
  ctx.fillText("Menu", ix + 4, y + 32);
  if (inMap) {
    ctx.fillStyle = TDUI.sub;
    ctx.font = TDF(700, 11);
    ctx.fillText(`${TD.L.name} · fala ${TD.wave}/${TD.L.waves}`, ix + 66, y + 31);
  }
  tdBtn(x + w - 48, y + 11, 34, 30, "✕", tdPauseClose, { soft: 1, fs: 13 });
  let cy = y + 52;
  if (inMap) {
    tdBtn(ix, cy, w - 32, 42, playing ? "▶ Graj dalej" : "Zamknij menu", tdPauseClose, { primary: 1, fs: 15 });
    cy += 54;
  }
  tdPauseSwitch(ix, cy, half, "mus", "Muzyka", !musOff, () => lbdAudioSet("mus"));
  tdPauseSwitch(ix + half + 8, cy, half, "sfx", "Dźwięki", !sfxOff, () => lbdAudioSet("sfx"));
  cy += 50;
  tdBtn(ix, cy, half, 36, "Zasady gry", tdRulesOpen, { soft: 1, fs: 13 });
  tdBtn(ix + half + 8, cy, half, 36, "Dokładne dane", () => tdDataOpen(0), { soft: 1, fs: 13 });
  cy += 46;
  // wyjścia – na dole, w trakcie mapy z potwierdzeniem drugim dotknięciem
  const leave = (lx, lw, id, label, fn) => tdBtn(lx, cy, lw, 36, ask === id ? "Na pewno? Dotknij" : label, () => tdPauseLeave(id, fn), { violet: ask === id, soft: 1, fs: 13 });
  if (inMap) {
    leave(ix, half, "maps", "◀ Wybór mapy", tdToSelect);
    leave(ix + half + 8, half, "exit", "◀ Do Fasolki", () => openMenu("start"));
    if (ask) {
      ctx.fillStyle = TDUI.warn;
      ctx.font = TDF(700, 10);
      ctx.textAlign = "center";
      ctx.fillText("Postęp na tej mapie przepadnie.", x + w / 2, cy + 50);
    }
  } else leave(ix, w - 32, "exit", "◀ Wróć do Fasolki", () => openMenu("start"));
}
