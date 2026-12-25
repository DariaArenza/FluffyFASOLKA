// 26g_niebo_pasek.js — Little Bean Defense: paski w grze (tdHUD) – licznik żyć, monet i energii, pasek bossa, licznik fali z zapowiedzią
// (tdWaveBtn, tdWavePreview), prędkość, przycisk fali i „fale ruszają same” (TD_AUTO). Wygląd tabliczek i przycisków – 26f, okienko Menu – 29d.
// Położenie części górnego paska; z coin korzysta też lot monetek (tdCoinFx, 28g)
const UI_BAR = { x: 8, y: 8, w: 256, h: 34, heart: 26, coin: 88, en: 170, plus: 245 };
// „Fale ruszają same”: po przetrwanej fali następna startuje po TD_AUTO_S sekundach (przełącznik w Menu, zapis lbd_auto).
// Pierwszą falę zawsze zaczyna gracz. Otwarte menu budowy wstrzymuje odliczanie. Odlicza tdAutoTick (updateTD w 25b).
const TD_AUTO_S = 8;
let TD_AUTO = false;
try {
  TD_AUTO = localStorage.getItem("lbd_auto") === "1";
} catch (err) {}
function tdAutoSet() {
  TD_AUTO = !TD_AUTO;
  TD.autoT = TD_AUTO_S;
  try {
    localStorage.setItem("lbd_auto", TD_AUTO ? "1" : "0");
  } catch (err) {}
  tdSfx("tap");
}
// Podpowiedzi w grze (przełącznik w Menu, zapis lbd_tips): karta nowego stwora, która zatrzymuje grę (29e), i dymki z radami dla nowych
// (kamienny krąg, obłok myszki, łączenie wież). Wyłączone: stwory i tak trafiają do albumu, a rady nie są odhaczane jako pokazane.
let TD_TIPS = true;
try {
  TD_TIPS = localStorage.getItem("lbd_tips") !== "0";
} catch (err) {}
function tdTipsSet() {
  TD_TIPS = !TD_TIPS;
  if (!TD_TIPS) TD_ALBUM.q = [];
  try {
    localStorage.setItem("lbd_tips", TD_TIPS ? "1" : "0");
  } catch (err) {}
  tdSfx("tap");
}
const TD_AUTO_K = 20; // gdy stoi kupiec, jest więcej czasu
const tdAutoS = () => (kupWizyta() && !kupKupione() ? TD_AUTO_K : TD_AUTO_S);
const tdAutoOn = () => TD_AUTO && TD.mode === "build" && TD.wave > 0 && (TD.inf || TD.wave < TD.L.waves);
function tdAutoTick(dt) {
  if (!tdAutoOn()) return void (TD.autoT = tdAutoS());
  if (TD.menu || TD.farP) return;
  TD.autoT = (TD.autoT === undefined ? tdAutoS() : TD.autoT) - dt;
  if (TD.autoT <= 0) tdStartWave();
}
// Jednorazowy dymek pod licznikiem ◆ (zapis lbd_en_tip): diamenty kupuje się za monety – testerzy sami na to nie wpadali.
// Pokazuje się w przerwie po co najmniej 1. fali, gdy gracza stać na wymianę; znika po otwarciu wymiany albo po TD_SWAP_TIP sekundach.
const TD_SWAP_TIP = 12;
let tdSwapTipOk = false;
try {
  tdSwapTipOk = !!localStorage.getItem("lbd_en_tip");
} catch (err) {}
function tdSwapTipEnd() {
  tdSwapTipOk = true;
  try {
    localStorage.setItem("lbd_en_tip", "1");
  } catch (err) {}
}
function tdSwapTip() {
  if (tdSwapTipOk) return;
  if (TD.menu && TD.menu.kind === "swap") return tdSwapTipEnd(); // gracz sam znalazł wymianę
  if (!TD_TIPS || TD.mode !== "build" || TD.wave < 1 || TD.menu || TD.merge || TD.msg || TD.en >= TD_EN_MAX || TD.coins < tdSwapCost()) return void (TD.swTip = 0);
  if (!TD.swTip) TD.swTip = T;
  const u = T - TD.swTip;
  if (u > TD_SWAP_TIP) return tdSwapTipEnd();
  const B = UI_BAR,
    w = 216,
    h = 46,
    x = B.x + B.w - w + 8,
    y = B.y + B.h + 8 + (CALM ? 0 : 1.2 * Math.sin(3 * u)); /* tuż pod licznikiem: zasłania „+” kręgu, żeby nie mylił się z tym od diamentów */
  ctx.save();
  ctx.globalAlpha = Math.min(1, u / 0.25, (TD_SWAP_TIP - u) / 0.4);
  uiSlab(x, y, w, h, 14);
  // dzióbek w stronę plusa
  ctx.fillStyle = "#FFFDF8";
  ctx.beginPath();
  ctx.moveTo(B.plus - 8, y + 2);
  ctx.lineTo(B.plus, y - 9);
  ctx.lineTo(B.plus + 8, y + 2);
  ctx.fill();
  tdIco("en", x + 20, y + h / 2, 1.1);
  ctx.textAlign = "left";
  ctx.fillStyle = TDUI.title;
  ctx.font = TDF(900, 13);
  ctx.fillText("Diamenty kupisz za monety!", x + 36, y + 20, w - 46);
  ctx.fillStyle = TDUI.text;
  ctx.font = TDF(700, 11.5);
  ctx.fillText(`Dotknij „+”: 1 diament za ${tdSwapCost()} monet`, x + 36, y + 35, w - 46);
  ctx.restore();
  TDui.push({ x, y, w, h, fn: () => tdOpen("swap", 0, 0, null) });
}
function tdHUD() {
  // --- górny pasek: życia, monety i energia na jednej tabliczce ---
  const B = UI_BAR,
    my = B.y + B.h / 2;
  uiSlab(B.x, B.y, B.w, B.h, 15);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  // każdy licznik na własnym kolorowym polu: życia różowe, monety złote, diamenty błękitne
  const num = (ico, x, txt, color, maxW, tlo) => {
    ctx.fillStyle = tlo;
    rr(x - 13, my - 12, 13 + 16 + maxW + 3, 24, 12);
    ctx.fill();
    tdIco(ico, x, my, 1.08);
    ctx.fillStyle = color || TDUI.title;
    ctx.font = TDF(900, 15);
    ctx.fillText(txt, x + 14, my + 1, maxW);
  };
  num("heart", B.heart, String(TD.lives), TD.lives <= 5 ? TDUI.warn : 0, 26, TD.lives <= 5 ? "#FFD3DF" : "#FFE9EF");
  num("coin", B.coin, String(TD.coins), 0, 46, "#FFF2CF");
  num("en", B.en, TD.en + "/" + TD_EN_MAX, 0, 45, "#E2F2FD");
  ctx.textBaseline = "alphabetic";
  if (TD.mode === "build" || TD.mode === "wave") {
    // licznik energii jest przyciskiem: „+” otwiera wymianę monet na ◆ (tdSwapEn w 25b)
    const can = TD.en < TD_EN_MAX && TD.coins >= tdSwapCost();
    // mało ◆, a monet dużo – „+” delikatnie świeci, żeby było widać wymianę (przy „Mniej ruchu” bez pulsowania)
    if (can && TD.en < 8 && TD.coins >= tdSwapCost() + 300) {
      ctx.fillStyle = "rgba(190,160,255,.45)";
      circ(B.plus, my, CALM ? 14 : 13 + 2.5 * Math.sin(T * 4));
    }
    ctx.fillStyle = can ? "#5F45A6" : "#C3B9DA";
    circ(B.plus, my + 1.6, 10);
    ctx.fillStyle = can ? TDUI.violet : "#D8D0E8";
    circ(B.plus, my, 10);
    ctx.fillStyle = "#fff";
    ctx.fillRect(B.plus - 5, my - 1.4, 10, 2.8);
    ctx.fillRect(B.plus - 1.4, my - 5, 2.8, 10);
    TDui.push({ x: B.en - 14, y: 4, w: B.x + B.w - B.en + 16, h: 42, fn: () => (TD.menu && TD.menu.kind === "swap" ? (TD.menu = null) : tdOpen("swap", 0, 0, null)) });
  }
  tdMenuBtn(); // „Menu”: dźwięk, zasady, dane, wyjście (29d)
  // --- pasek zdrowia bossa (Burzowy wieloryb), w wolnym miejscu między licznikami a „Menu” ---
  const boss = TD.enemies.find((e) => TD_EN[e.t].boss && e.hp > 0);
  if (boss) {
    const bx = B.x + B.w + 8,
      bw = Math.min(VW - 106 - bx, 340),
      by = 11;
    uiSlab(bx + 14, by, bw - 14, 27, 13);
    // portret w medalionie
    uiMedal(bx + 17, by + 14, 20, 1, boss.hp / boss.max > 0.35 ? "#B79CF0" : "#F08CAB", "#E9F1FC");
    ctx.save();
    ctx.beginPath();
    ctx.arc(bx + 17, by + 14, 13.5, 0, 6.283);
    ctx.clip();
    ctx.translate(bx + 17, by + 16);
    ctx.scale(11 / TD_EN[boss.t].r, 11 / TD_EN[boss.t].r);
    tdEnemy({ t: boss.t, x: 0, y: 0, off: 0, dir: 1, ph: 0, k: "", hp: 1, max: 1, slow: 0, hit: 0, icon: 1 });
    ctx.restore();
    ctx.fillStyle = TDUI.title;
    ctx.font = TDF(800, 11);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(TD_EN[boss.t].n, bx + 42, by + 14, 92);
    const tx = bx + 140,
      tw = bw - 152;
    ctx.fillStyle = "#DCD2EE";
    rr(tx, by + 9, tw, 9, 4.5);
    ctx.fill();
    ctx.fillStyle = boss.hp / boss.max > 0.35 ? TDUI.violet : TDUI.warn;
    rr(tx, by + 9, Math.max(9, (tw * boss.hp) / boss.max), 9, 4.5);
    ctx.fill();
    if (TD_EN[boss.t].fazy) ((ctx.fillStyle = "#FFFDF8"), ctx.fillRect(tx + tw / 3 - 1, by + 9, 2, 9), ctx.fillRect(tx + (2 * tw) / 3 - 1, by + 9, 2, 9)); // etapy Nocnego Smoka
    ctx.textBaseline = "alphabetic";
  }
  // --- dolne rogi, środek mapy wolny ---
  const y = VH - 45,
    h = 36,
    bob = CALM ? 0 : 1;
  tdWaveBtn(8, y, 158, h);
  tdSpeedBtn(VW - 184, y, 58, h);
  tdWezwijBtn(y, h); // następna fala przed czasem (34)
  // rząd przycisków pod licznikami: każdy dopisuje się na końcu
  UI_RZAD.x = 8;
  kartBtn(); // „Karty” (34b)
  uczBtn(); // „Znają” (36)
  prBtn(); // „Obrażenia” (37)
  kupPasek(); // „Kupiec” i znaczki jego towarów (38c)
  tdSwapTip(); // „Diamenty kupisz za monety”
  const bx = VW - 118;
  if (TD.mode === "build") {
    const auto = tdAutoOn(),
      left = Math.max(1, Math.ceil(TD.autoT === undefined ? tdAutoS() : TD.autoT));
    // napis i medalion ze strzałką; gdy fale ruszają same, obwódka pokazuje odliczanie
    const by = y - bob + bob * Math.sin(5 * T);
    tdBtn(bx, by, 110, h, "", tdStartWave, { primary: 1 });
    TDui.push({ x: bx + 57, y: by - 17, w: 53, h: 53, fn: tdStartWave });
    uiMedal(bx + 83, by + h - 27, 26, auto ? 1 - Math.min(1, TD.autoT === undefined ? 1 : TD.autoT / tdAutoS()) : 1, "#FFC43D", TDUI.acc, "#D3EFF3");
    uiIco("play", bx + 84, by + h - 27, 1.25, "#fff");
    uiDwa(`Fala ${TD.wave + 1}`, auto ? `za ${left} s` : "zaczynaj!", bx, by, 110, "#fff", "#E3F8FB");
  } else if (TD.mode === "wave")
    (oblBtn(bx, y, 110, h), wiBtn(bx, y - 62, 110, h)); // moc myszki (34d), złapanie wiatru (35b)
  else tdBtn(bx, y, 110, h, "Koniec gry", null, { off: 1, fs: 12 });
  // --- komunikat w dymku ---
  if (oblPodp() || wiPodp()) return;
  if (TD.msg && !TD.menu && !KUP_O.open) {
    const m = TD.msg;
    ctx.globalAlpha = Math.max(0, Math.min(1, m.t / 0.3, (m.max - m.t) / 0.2 + 0.2));
    uiDymek(m.s, m.dol ? VH - (VW < 720 ? 84 : 44) : kupDymekY());
    ctx.globalAlpha = 1;
  }
}
// Rząd małych przycisków pod licznikami, żeby kolumna nie zasłaniała mapy: x – gdzie stanie następny
const UI_RZAD = { x: 8, y: 50 };
// Do 20. fali przycisk ma napis, potem jest ich więcej i zostaje okrągła ikona; lb – liczba w kółeczku, k – wieża zamiast ikony
function uiRzadBtn(ico, napis, fn, lb, k) {
  const R = UI_RZAD;
  if (!TD.inf) {
    const s = napis + (lb ? ": " + lb : "");
    ctx.font = TDF(800, 12);
    const w = ctx.measureText(s).width + 42;
    tdBtn(R.x, R.y, w, 28, s, fn, { soft: 1, fs: 12, ico });
    R.x += w + 6;
    return;
  }
  const cx = R.x + 16,
    cy = R.y + 15;
  uiRzadKolo(cx, cy, UI.soft);
  if (k) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(0.4, 0.4);
    tdTower({ k, x: 0, y: 16, lv: 0, anim: 0, cd: 1, stun: 0 });
    ctx.restore();
    uiRzadLb(cx, cy, "", TDUI.violet);
    uiIco(ico, cx + 11, cy + 9.5, 0.55, "#fff");
  } else {
    uiIco(ico, cx, cy, 1, TDUI.text);
    if (lb) uiRzadLb(cx, cy, lb, TDUI.violet);
  }
  TDui.push({ x: cx - 19, y: cy - 18, w: 38, h: 38, fn });
  R.x += 38;
}
function uiRzadKolo(cx, cy, tlo) {
  ctx.fillStyle = UI.drop;
  circ(cx, cy + 3, 15.5);
  ctx.fillStyle = "#FFFDF8";
  circ(cx, cy, 15.5);
  ctx.fillStyle = tlo;
  circ(cx, cy, 13);
}
function uiRzadLb(cx, cy, s, c) {
  ctx.fillStyle = c;
  circ(cx + 11, cy + 9.5, 7);
  if (s) tdDataText(s, cx + 11, cy + 13.3, TDF(900, 10.5), "#FFFFFF", "center");
}
// Dwa wiersze na przycisku z medalionem po prawej
function uiDwa(a, b, x, y, w, c1, c2) {
  const tx = x + (w - 50) / 2 + 1;
  ctx.textAlign = "center";
  ctx.fillStyle = c1;
  ctx.font = TDF(900, 13);
  ctx.fillText(a, tx, y + 16, w - 58);
  ctx.fillStyle = c2;
  ctx.font = TDF(700, 10.5);
  ctx.fillText(b, tx, y + 28.5, w - 58);
}
// Napis zaczynający się w x schodzi pod rząd przycisków, gdy by na niego wchodził
const uiPodRzad = (x, y) => (TD.L && y < 88 && x < UI_RZAD.x + 2 && UI_RZAD.x > 8 ? 88 : y);
// Dymek z komunikatem u góry ekranu (y – inne miejsce)
function uiDymek(s, y) {
  y = y || 52;
  ctx.font = TDF(800, 13);
  const w = Math.min(VW - 24, ctx.measureText(s).width + 40),
    x = (VW - w) / 2;
  y = uiPodRzad(x, y);
  uiSlab(x, y, w, 31, 15.5, { line: 0 });
  uiStitch(x + 4, y + 4, w - 8, 23, 11.5, "#D2C4EE");
  ctx.fillStyle = TDUI.title;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(s, VW / 2, y + 16.5, w - 26);
  ctx.textBaseline = "alphabetic";
}
// Prędkość: jedna, dwie, trzy albo cztery zapalone strzałki = ×1, ×2, ×4, ×6 (×6 – prośba testerów, 24.12.2026)
const TD_SPD = [1, 2, 4, 6];
const tdSpeedNext = () => ((TD.speed = TD_SPD[(TD_SPD.indexOf(TD.speed) + 1) % TD_SPD.length]), tdSfx("fast"));
function tdSpeedBtn(x, y, w, h) {
  const n = TD_SPD.indexOf(TD.speed) + 1;
  tdBtn(x, y, w, h, "", tdSpeedNext, { on: n > 1 });
  tdDataText("×" + TD.speed, x + w / 2, y + 14.5, TDF(900, 12), n > 1 ? "#9A5F12" : TDUI.title, "center");
  for (let i = 0; i < 4; i++) uiIco("play", x + w / 2 + 11.5 * (i - 1.5) - 0.5, y + h / 2 + 7, 0.56, i < n ? (n > 1 ? "#C9801F" : TDUI.violet) : n > 1 ? "#EBD9A2" : "#DDD2F0");
}
// Licznik fali = luneta: w przerwie dotknięcie pokazuje / chowa, kto nadejdzie (TD.prevOpen); w czasie fali – ilu wrogów zostało.
// Plakietka = ile stworów w następnej fali, różowa z gwiazdką przy fali specjalnej, z koroną przy bossie. Obwódka medalionu = postęp na mapie.
function tdWaveBtn(x, y, w, h) {
  const build = TD.mode === "build" && (TD.inf || TD.wave < TD.L.waves),
    open = build && !!TD.prevOpen;
  const napis = tdFarMax() ? `Fala ${TD.wave}/${tdFarMax()}` : `Fala ${TD.wave} · ∞`;
  let nw = 0,
    bw = 0;
  if (build) {
    // tabliczka rośnie, gdy numer fali i plakietka nie mieszczą się obok siebie („Fala 99/100” z koroną)
    tdPreviewCalc();
    ctx.font = TDF(900, 11);
    nw = ctx.measureText(TD.preview.n).width;
    bw = Math.max(22, nw + (TD.preview.th ? 26 : 12));
    ctx.font = TDF(900, 13);
    w = Math.max(w, 48 + ctx.measureText(napis).width + 7 + bw + 7);
  }
  tdBtn(x, y, w, h, "", build ? () => ((TD.menu = null), (TD.prevOpen = !open), tdSfx("ready")) : null, { violet: open });
  const c1 = open ? "#fff" : TDUI.title,
    c2 = open ? "#EFE6FF" : TDUI.sub;
  // medalion z lunetą; obwódka = postęp na mapie
  uiMedal(x + 21, y + h - 20, 22, TD.wave ? TD.wave / (tdFarMax() || TD.wave) : 0, TDUI.acc, build ? "#8F73D6" : "#EDE5FA");
  uiIco(build ? "spy" : "cloud", x + 21, y + h - 20, 1, build ? "#fff" : TDUI.violet);
  ctx.textAlign = "left";
  ctx.fillStyle = c1;
  ctx.font = TDF(900, 13);
  ctx.fillText(napis, x + 48, y + 16);
  ctx.fillStyle = c2;
  ctx.font = TDF(700, 10);
  ctx.fillText(build ? "kto nadchodzi?" : TD.mode === "wave" ? `wrogów: ${TD.enemies.length + TD.queue.length}` : "koniec", x + 48, y + 28.5);
  zyPrzyFali(x + w - 13, y + 27); // żywioł fali (28za)
  if (!build) return;
  const th = TD.preview.th,
    boss = TD.preview.list.some(([t]) => TD_EN[t].boss);
  ctx.font = TDF(900, 11);
  const bx = x + w - bw - 7,
    by = y + 13.5;
  ctx.fillStyle = th ? "#E0567C" : TDUI.acc;
  rr(bx, y + 5, bw, 17, 8.5);
  ctx.fill();
  if (th) {
    // boss – korona, fala specjalna – gwiazdka
    if (boss) skyEnPoly("#FFE79A", [bx + 6, by + 4, bx + 5, by - 3.5, bx + 8.4, by - 0.4, bx + 11, by - 5, bx + 13.6, by - 0.4, bx + 17, by - 3.5, bx + 16, by + 4]);
    else ((ctx.fillStyle = "#FFE79A"), tdStar(bx + 11, by + 0.4, 5.6));
  }
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.fillText(TD.preview.n, bx + bw - nw / 2 - (th ? 7 : (bw - nw) / 2), y + 17.5);
  if (open && !TD.menu) tdWavePreview(x, y - 16);
}
// Skład następnej fali, liczony raz na przerwę
function tdPreviewCalc() {
  if (!TD.preview || TD.preview.w !== TD.wave) {
    const n = {};
    const wv = tdWave(TD.L, TD.wave);
    for (const [t] of wv) n[t] = (n[t] || 0) + 1;
    TD.preview = { w: TD.wave, th: wv.theme, n: wv.length, list: TD_EORD.filter((t) => n[t]).map((t) => [t, n[t]]) };
  }
}
// Zapowiedź następnej fali – mały dymek nad licznikiem fali: małe stworzenia i ich liczba (dotknięcie chowa)
function tdWavePreview(x0, y) {
  tdPreviewCalc();
  // 3 stwory w rzędzie (przy ponad dziewięciu 5); kolejne rzędy rosną w górę
  const list = TD.preview.list,
    rows = Math.ceil(list.length / (list.length > 9 ? 5 : 3)), // późne fale mają nawet kilkanaście rodzajów
    inRow = Math.ceil(list.length / rows),
    step = 50;
  y -= 32 + 28 * (rows - 1); // y – dolny brzeg dymku
  ctx.font = TDF(700, 12);
  const w = 12 + inRow * step;
  uiSlab(x0, y, w, 32 + 28 * (rows - 1), 14);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  const th = TD.preview.th;
  if (th) {
    // fala specjalna albo boss – nazwa nad zapowiedzią
    ctx.font = TDF(800, 11);
    const tw = ctx.measureText(th).width + 20;
    ctx.fillStyle = "#E0567C";
    rr(x0, y - 25, tw, 21, 10);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.fillText(th, x0 + 10, y - 13.5);
    ctx.font = TDF(700, 12);
  }
  list.forEach(([t, c], i) => {
    const x = x0 + 20 + (i % inRow) * step,
      ry = y + 28 * Math.floor(i / inRow),
      sc = TD_EN[t].boss ? (t === "smo" ? 0.3 : 0.36) : { duch: 0.6, sli: 0.62, bal: 0.62, par: 0.6, zol: 0.6, cma: 0.6, zuk: 0.62 }[tdRodz(t)] || 0.74;
    ctx.save();
    ctx.translate(x, ry + 16);
    ctx.scale(sc, sc);
    tdEnemy({ t, x: 0, y: 0, off: 0, dir: 1, ph: 0, k: "", hp: 1, max: 1, slow: 0, hit: 0, icon: 1 });
    ctx.restore();
    ctx.fillStyle = C.ink;
    ctx.fillText("×" + c, x + 14, ry + 16.5);
  });
  ctx.textBaseline = "alphabetic";
  TDui.push({ x: x0, y: y - (th ? 24 : 0), w, h: 32 + 28 * (rows - 1) + (th ? 24 : 0), fn: () => (TD.prevOpen = false) });
}
