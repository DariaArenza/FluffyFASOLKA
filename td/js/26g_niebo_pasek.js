// 26g_niebo_pasek.js — Little Bean Defense: paski w grze (tdHUD) – licznik żyć, monet i energii, pasek bossa, licznik fali z zapowiedzią
// (tdWaveBtn, tdWavePreview), prędkość, przycisk fali i „fale ruszają same” (TD_AUTO). Wygląd tabliczek i przycisków – 26f, okienko Menu – 29d.
// Położenie części górnego paska; z coin korzysta też lot monetek (tdCoinFx, 28g)
const UI_BAR = { x: 8, y: 9, w: 206, h: 26, heart: 22, coin: 73, en: 136, plus: 200 };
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
  uiSlab(B.x, B.y, B.w, B.h, 13);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  const num = (ico, x, txt, color, maxW) => {
    tdIco(ico, x, my, 0.86);
    ctx.fillStyle = color || TDUI.title;
    ctx.font = TDF(900, 13);
    ctx.fillText(txt, x + 11, my + 1, maxW);
  };
  if (TD.lives <= 5) ((ctx.fillStyle = "#FFD3DF"), rr(B.x + 3, B.y + 3, 42, B.h - 6, 10), ctx.fill()); // mało żyć: różowe pole
  num("heart", B.heart, String(TD.lives), TD.lives <= 5 ? TDUI.warn : 0, 28);
  num("coin", B.coin, String(TD.coins), 0, 44);
  num("en", B.en, TD.en + "/" + TD_EN_MAX, 0, 42);
  ctx.textBaseline = "alphabetic";
  if (TD.mode === "build" || TD.mode === "wave") {
    // licznik energii jest przyciskiem: „+” otwiera wymianę monet na ◆ (tdSwapEn w 25b)
    const can = TD.en < TD_EN_MAX && TD.coins >= tdSwapCost();
    // mało ◆, a monet dużo – „+” delikatnie świeci, żeby było widać wymianę (przy „Mniej ruchu” bez pulsowania)
    if (can && TD.en < 8 && TD.coins >= tdSwapCost() + 300) {
      ctx.fillStyle = "rgba(190,160,255,.45)";
      circ(B.plus, my, CALM ? 11.5 : 10.5 + 2 * Math.sin(T * 4));
    }
    ctx.fillStyle = can ? UI_KOL.violet[0] : "#CFC6E0";
    circ(B.plus, my, 8.5);
    ctx.fillStyle = "#fff";
    ctx.fillRect(B.plus - 4.2, my - 1.1, 8.4, 2.2);
    ctx.fillRect(B.plus - 1.1, my - 4.2, 2.2, 8.4);
    TDui.push({ x: B.en - 14, y: 4, w: B.x + B.w - B.en + 16, h: 42, fn: () => (TD.menu && TD.menu.kind === "swap" ? (TD.menu = null) : tdOpen("swap", 0, 0, null)) });
  }
  tdMenuBtn(); // „Menu”: Poradnik, Ustawienia, wyjście (29d)
  // --- pasek zdrowia bossa (Burzowy wieloryb), w wolnym miejscu między licznikami a „Menu” ---
  const boss = TD.enemies.find((e) => TD_EN[e.t].boss && e.hp > 0);
  if (boss) {
    const bx = B.x + B.w + 8,
      bw = Math.min(VW - 86 - bx, 340),
      by = 9;
    uiSlab(bx + 14, by, bw - 14, 26, 13);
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
    ctx.fillText(tdFitLine(TD_EN[boss.t].n, 92, 11, 8, 800), bx + 42, by + 14);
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
  const y = VH - 34,
    h = 26;
  tdWaveBtn(8, y, 124, h);
  tdSpeedBtn(VW - 156, y, 48, h);
  tdWezwijBtn(y, h); // następna fala przed czasem (34)
  // rząd przycisków pod licznikami: każdy dopisuje się na końcu
  UI_RZAD.x = 8;
  zyKoloBtn(); // „Co bije co”, pod rzędem (28za)
  kartBtn(); // „Karty” (34b)
  uczBtn(); // „Znają” (36)
  prBtn(); // „Obrażenia” (37)
  kupPasek(); // „Kupiec” i znaczki jego towarów (38c)
  tdSwapTip(); // „Diamenty kupisz za monety”
  const bx = VW - 102;
  if (TD.mode === "build") {
    // gdy fale ruszają same, na przycisku widać odliczanie
    const auto = tdAutoOn(),
      t = TD.autoT === undefined ? tdAutoS() : TD.autoT;
    tdBtn(bx, y, 94, h, `Fala ${TD.wave + 1}` + (auto ? ` · ${Math.max(1, Math.ceil(t))} s` : ""), tdStartWave, { primary: 1, ico: "play", fs: 13, pole: 6, q: auto ? 1 - t / tdAutoS() : 0 });
  } else if (TD.mode === "wave")
    (oblBtn(bx, y, 94, h), wiBtn(bx, y - 38, 94, h)); // moc myszki (34d), złapanie wiatru (35b)
  else tdBtn(bx, y, 94, h, "Koniec gry", null, { off: 1, fs: 11.5 });
  // --- komunikat w dymku ---
  if (oblPodp() || wiPodp()) return;
  if (TD.msg && !TD.menu && !KUP_O.open) {
    const m = TD.msg;
    ctx.globalAlpha = Math.max(0, Math.min(1, m.t / 0.3, (m.max - m.t) / 0.2 + 0.2));
    uiDymek(m.s, m.dol ? VH - 34 : kupDymekY(), m.dol);
    ctx.globalAlpha = 1;
  }
}
// Rząd małych przycisków pod licznikami, żeby kolumna nie zasłaniała mapy: x – gdzie stanie następny
const UI_RZAD = { x: 8, y: 45 };
// Do 20. fali przycisk ma napis, potem jest ich więcej i zostaje okrągła ikona; lb – liczba w kółeczku, k – wieża zamiast ikony
function uiRzadBtn(ico, napis, fn, lb, k) {
  const R = UI_RZAD;
  if (!TD.inf) {
    const s = napis + (lb ? ": " + lb : "");
    ctx.font = TDF(800, 12);
    const w = ctx.measureText(s).width + 40;
    tdBtn(R.x, R.y, w, 25, s, fn, { fs: 11.5, ico, pole: 3 });
    R.x += w + 6;
    return;
  }
  const cx = R.x + 16,
    cy = R.y + 15;
  uiRzadKolo(cx, cy, k ? UI.face : UI_KOL.violet[0]);
  if (k) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(0.4, 0.4);
    tdTower({ k, x: 0, y: 16, lv: 0, anim: 0, cd: 1, stun: 0 });
    ctx.restore();
    uiRzadLb(cx, cy, "", TDUI.violet);
    uiIco(ico, cx + 11, cy + 9.5, 0.55, "#fff");
  } else {
    uiIco(ico, cx, cy, 0.95, "#fff");
    if (lb) uiRzadLb(cx, cy, lb, "#FFD768");
  }
  TDui.push({ x: cx - 19, y: cy - 18, w: 38, h: 38, fn });
  R.x += 38;
}
function uiRzadKolo(cx, cy, tlo) {
  ctx.fillStyle = UI.drop;
  circ(cx, cy + 2.4, 14);
  ctx.fillStyle = tlo;
  circ(cx, cy, 14);
}
function uiRzadLb(cx, cy, s, c) {
  ctx.fillStyle = c;
  circ(cx + 11, cy + 9.5, 7);
  if (s) tdDataText(s, cx + 11, cy + 13.3, TDF(900, 10.5), c === "#FFD768" ? "#5E3F06" : "#FFFFFF", "center");
}
// Napis zaczynający się w x schodzi pod rząd przycisków i pod „Co bije co” (UI_RZAD.kolo – prawy brzeg), gdy by na nie wchodził
const uiPodRzad = (x, y) => (TD.L && y < 108 && x < UI_RZAD.kolo + 2 ? 108 : TD.L && y < 80 && x < UI_RZAD.x + 2 && UI_RZAD.x > 8 ? 80 : y);
// Dymek z komunikatem u góry ekranu; y – inne miejsce, dol – między przyciskami na dole, a gdy się nie mieści, tuż nad nimi
function uiDymek(s, y, dol) {
  y = y || 48;
  ctx.font = TDF(800, 12);
  const w = Math.min(VW - 24, ctx.measureText(s).width + 32),
    x = (VW - w) / 2;
  y = dol ? (x < 138 || x + w > VW - 162 ? y - 34 : y) : uiPodRzad(x, y);
  uiSlab(x, y, w, 26, 13);
  ctx.fillStyle = TDUI.title;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(s, VW / 2, y + 14, w - 20);
  ctx.textBaseline = "alphabetic";
}
// Prędkość ×1, ×2, ×4, ×6 (×6 – prośba testerów, 24.12.2026); przyspieszona świeci na złoto
const TD_SPD = [1, 2, 4, 6];
const tdSpeedNext = () => ((TD.speed = TD_SPD[(TD_SPD.indexOf(TD.speed) + 1) % TD_SPD.length]), tdSfx("fast"));
function tdSpeedBtn(x, y, w, h) {
  tdBtn(x, y, w, h, "×" + TD.speed, tdSpeedNext, { on: TD.speed > 1, ico: "play", fs: 12, pole: 5 });
}
// Licznik fali = luneta: w przerwie dotknięcie pokazuje / chowa, kto nadejdzie (TD.prevOpen).
// Kółko = ile stworów w następnej fali (w czasie fali: ilu zostało); przy fali specjalnej różowe z gwiazdką, przy bossie z koroną.
function tdWaveBtn(x, y, w, h) {
  const build = TD.mode === "build" && (TD.inf || TD.wave < TD.L.waves),
    open = build && !!TD.prevOpen,
    napis = tdFarMax() ? `Fala ${TD.wave}/${tdFarMax()}` : `Fala ${TD.wave} · ∞`,
    zy = zyGlowne(zyTeraz()).length;
  if (build) tdPreviewCalc();
  const th = build && TD.preview.th,
    n = String(build ? TD.preview.n : TD.mode === "wave" ? TD.enemies.length + TD.queue.length : ""),
    kw = th ? 36 : 18;
  ctx.font = TDF(800, 13);
  w = Math.max(w, 36 + ctx.measureText(napis).width + 15 * zy + kw + 14);
  tdBtn(x, y, w, h, napis, build ? () => ((TD.menu = null), (TD.prevOpen = !open), tdSfx("ready")) : null, { on: open, ico: "spy", fs: 12.5, lewo: 9, pole: 6 });
  const cy = y + h / 2,
    kx = x + w - 6 - kw;
  if (zy) zyPrzyFali(kx - 9, cy); // główne żywioły fali (28za)
  if (th) {
    ctx.fillStyle = "#E0567C";
    rr(kx, cy - 9, kw, 18, 9);
    ctx.fill();
    // boss – korona, fala specjalna – gwiazdka
    if (TD.preview.list.some(([t]) => TD_EN[t].boss))
      skyEnPoly("#FFE79A", [kx + 5, cy + 4, kx + 4, cy - 3.5, kx + 7.4, cy - 0.4, kx + 10, cy - 5, kx + 12.6, cy - 0.4, kx + 16, cy - 3.5, kx + 15, cy + 4]);
    else ((ctx.fillStyle = "#FFE79A"), tdStar(kx + 10, cy + 0.4, 5.4));
    tdDataText(n, kx + 25, cy + 4, TDF(900, 11), "#fff", "center", 15);
  } else if (n) uiKropka(kx + 9, cy, n);
  if (open && !TD.menu) tdWavePreview(x, y - 9);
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
// Zapowiedź następnej fali – mały dymek nad licznikiem fali: małe stworzenia i ich liczba (dotknięcie chowa), na dole przycisk „Żywioły” (24j)
function tdWavePreview(x0, y) {
  tdPreviewCalc();
  // 3 stwory w rzędzie (przy ponad dziewięciu 5); kolejne rzędy rosną w górę
  const list = TD.preview.list,
    rows = Math.ceil(list.length / (list.length > 9 ? 5 : 3)), // późne fale mają nawet kilkanaście rodzajów
    inRow = Math.ceil(list.length / rows),
    step = 57,
    hz = zyGlowne(zyTeraz()).length ? 32 : 0, // miejsce na przycisk „Żywioły”
    h = 32 + 28 * (rows - 1) + hz;
  y -= h; // y – dolny brzeg dymku
  ctx.font = TDF(700, 12);
  const w = Math.max(12 + inRow * step, hz ? 112 : 0);
  uiSlab(x0, y, w, h, 14);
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
    const x = x0 + 23 + (i % inRow) * step,
      ry = y + 28 * Math.floor(i / inRow),
      sc = TD_EN[t].boss ? (t === "smo" ? 0.3 : 0.36) : { duch: 0.6, sli: 0.62, bal: 0.62, par: 0.6, zol: 0.6, cma: 0.6, zuk: 0.62 }[tdRodz(t)] || 0.74;
    ctx.save();
    ctx.translate(x, ry + 16);
    ctx.scale(sc, sc);
    tdEnemy({ t, x: 0, y: 0, off: 0, dir: 1, ph: 0, k: "", hp: 1, max: 1, slow: 0, hit: 0, icon: 1 });
    ctx.restore();
    ctx.fillStyle = C.ink;
    ctx.fillText("×" + c, x + 14, ry + 16.5);
    const zy = zyWFali(t, zyNr()); // żywioł stwora (24j)
    if (zy) zyIko(zy, x - 11, ry + 8, 3);
  });
  ctx.textBaseline = "alphabetic";
  TDui.push({ x: x0, y: y - (th ? 24 : 0), w, h: h + (th ? 24 : 0), fn: () => (TD.prevOpen = false) });
  if (hz) tdBtn(x0 + 6, y + h - 32, w - 12, 25, "Żywioły", () => zyOkno(), { fs: 12 });
}
