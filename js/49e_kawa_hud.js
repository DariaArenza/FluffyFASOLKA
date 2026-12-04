// 49e_kawa_hud.js — Kraina kawy: okrągłe ikony z licznikiem (kwIco – wzór z referencji: kremowa obwódka, brązowe tło, symbol,
// jasne kółko z cyfrą), HUD u góry (serca, ser, ziarna do broni, fala, pasek bossa), dolny pasek bonusów z przyciskiem mocy,
// wybór etapu (kwDrawSelect), ekran końca (kwDrawEnd) i główna funkcja drawKW.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
let KWui = [];
const KWF = (w, s) => `${w} ${s}px Roboto,Helvetica,Arial,sans-serif`;
function kwBtn(x, y, w, h, label, fn, o) {
  o = o || {};
  const rad = Math.min(h / 2, 16);
  ((ctx.fillStyle = KWC.uiSh), rr(x, y + 2.5, w, h, rad), ctx.fill());
  ((ctx.fillStyle = o.primary ? "#C97A55" : o.violet ? "#9D7EE2" : KWC.ui), rr(x, y, w, h, rad), ctx.fill());
  ((ctx.fillStyle = o.primary || o.violet ? "#fff" : KWC.uiT), (ctx.font = KWF(800, o.fs || 13)), (ctx.textAlign = "center"), (ctx.textBaseline = "middle"));
  (ctx.fillText(label, x + w / 2, y + h / 2 + 0.5), (ctx.textBaseline = "alphabetic"));
  fn && KWui.push({ x, y, w, h, fn });
}
// ---------- ikony ----------
// kind: rodzaj bonusu (KW_BON) albo beans / heart / cheese; n – liczba w kółku (pomijana, gdy null)
function kwIco(kind, x, y, r, n, ring) {
  ((ctx.fillStyle = "rgba(92,52,52,.25)"), circ(x, y + 2, r + 1));
  ((ctx.fillStyle = KWC.ring), circ(x, y, r));
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 1, x, y, r * 0.8);
  (g.addColorStop(0, "#A4705E"), g.addColorStop(1, KWC.discD));
  ((ctx.fillStyle = g), circ(x, y, r * 0.8));
  // pierścień czasu działania
  ring > 0 && ((ctx.strokeStyle = "#FFD27A"), (ctx.lineWidth = r * 0.14), (ctx.lineCap = "round"), ctx.beginPath(), ctx.arc(x, y, r * 0.9, -Math.PI / 2, -Math.PI / 2 + 6.283 * ring), ctx.stroke());
  const s = r / 16;
  (ctx.save(), ctx.translate(x, y), ctx.scale(s, s));
  kwSym(kind);
  ctx.restore();
  if (n != null) {
    const bx = x + r * 0.72,
      by = y + r * 0.72,
      br = Math.max(7, r * 0.42);
    ((ctx.fillStyle = "rgba(92,52,52,.2)"), circ(bx, by + 1, br + 1), (ctx.fillStyle = "#FFFDF8"), circ(bx, by, br));
    ((ctx.fillStyle = "#4A3040"), (ctx.font = KWF(900, br * 1.25)), (ctx.textAlign = "center"), (ctx.textBaseline = "middle"), ctx.fillText(String(n), bx, by + 0.5), (ctx.textBaseline = "alphabetic"));
  }
}
function kwHeart(x, y, s, c) {
  ((ctx.fillStyle = c || "#F2667E"), ctx.beginPath(), ctx.moveTo(x, y + 7 * s), ctx.bezierCurveTo(x - 11 * s, y - 1 * s, x - 6 * s, y - 10 * s, x, y - 4 * s), ctx.bezierCurveTo(x + 6 * s, y - 10 * s, x + 11 * s, y - 1 * s, x, y + 7 * s), ctx.fill());
  ((ctx.fillStyle = "rgba(255,255,255,.5)"), ell(x - 4 * s, y - 3 * s, 2 * s, 1.4 * s, -0.6));
}
function kwBolt(x, y, s) {
  ((ctx.fillStyle = "#FFD45E"), ctx.beginPath(), ctx.moveTo(x + 1 * s, y - 8 * s), ctx.lineTo(x - 5 * s, y + 1 * s), ctx.lineTo(x, y + 1 * s), ctx.lineTo(x - 2 * s, y + 8 * s), ctx.lineTo(x + 5 * s, y - 2 * s), ctx.lineTo(x, y - 2 * s), ctx.closePath(), ctx.fill());
}
// symbole w środku ikon (rysowane w skali 16 px promienia)
function kwSym(k) {
  switch (k) {
    case "beans":
      (kwBean(-4, 1, 0.62, -0.5, "#8C5638", "#5A3020"), kwBean(4, -1, 0.62, 0.5, "#9A6240", "#5A3020"));
      break;
    case "dbl":
      for (const d of [-1, 1]) ((ctx.fillStyle = "#FFF6EE"), rr(d * 5 - 4, -4, 8, 9, 3), ctx.fill(), (ctx.fillStyle = "#8C5638"), ell(d * 5, -4, 4, 1.4));
      ((ctx.fillStyle = "#FFD45E"), (ctx.font = KWF(900, 8)), (ctx.textAlign = "center"), ctx.fillText("×2", 0, -7));
      break;
    case "mill":
      kwGrinder(0, 9, 0.55);
      break;
    case "shield":
      ((ctx.fillStyle = "#FFF1DE"), ctx.beginPath(), ctx.moveTo(0, -10), ctx.lineTo(9, -6), ctx.quadraticCurveTo(9, 6, 0, 11), ctx.quadraticCurveTo(-9, 6, -9, -6), ctx.closePath(), ctx.fill());
      ((ctx.fillStyle = "#F7C9A8"), ctx.beginPath(), ctx.moveTo(0, -10), ctx.lineTo(9, -6), ctx.quadraticCurveTo(9, 6, 0, 11), ctx.closePath(), ctx.fill());
      kwHeart(0, 1, 0.55, "#FFFFFF");
      break;
    case "sugar":
      kwSugar(0, 9, 0.62);
      break;
    case "turbo":
      (kwBean(-2, 0, 0.7, 0.4, "#8C5638", "#5A3020"), kwBolt(5, 2, 0.8));
      break;
    case "gold":
      ((ctx.fillStyle = "#E3A52C"), circ(0, 1, 10), (ctx.fillStyle = "#FFD45E"), circ(0, 0, 9.4), (ctx.fillStyle = "#F7C844"), circ(0, 0, 7));
      kwBean(0, 0, 0.42, 0.3, "#E3A52C", "#C27F1A", 0);
      break;
    case "heart":
      kwHeart(0, 1, 1.05);
      break;
    case "power":
      ((ctx.fillStyle = "rgba(255,214,110,.35)"), circ(0, 0, 13));
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ((ctx.fillStyle = "#FFD27A"), ell(Math.cos(a) * 9, Math.sin(a) * 9, 2.4, 1.2, a));
      }
      kwCupProp(0, 9, 0.55);
      break;
    case "cheese":
      (ctx.save(), ctx.translate(-10, -7), drawCheese(0, 0, 0.75), ctx.restore());
      break;
  }
}
// ---------- HUD ----------
function kwChip(x, y, w, ico, txt) {
  ((ctx.fillStyle = KWC.uiSh), rr(x, y + 2, w, 30, 15), ctx.fill(), (ctx.fillStyle = KWC.ui), rr(x, y, w, 30, 15), ctx.fill());
  (ctx.save(), ctx.translate(x + 16, y + 15), ico(), ctx.restore());
  ((ctx.fillStyle = KWC.uiT), (ctx.font = KWF(900, 14)), (ctx.textAlign = "left"), ctx.fillText(txt, x + 31, y + 20));
}
function kwHUD() {
  const p = KW.pl,
    y = 10,
    lv = p.lv,
    hp = Math.max(0, p.hp);
  // serca jako rząd serduszek (szybciej się je czyta niż cyfrę)
  const hw = 14 + 15 * Math.max(1, hp);
  ((ctx.fillStyle = KWC.uiSh), rr(8, y + 2, hw, 30, 15), ctx.fill(), (ctx.fillStyle = KWC.ui), rr(8, y, hw, 30, 15), ctx.fill());
  for (let i = 0; i < hp; i++) kwHeart(22 + 15 * i, y + 15, 0.72);
  hp || kwHeart(22, y + 15, 0.72, "#E6D2CC");
  let x = 8 + hw + 4;
  kwChip(x, y, 64, () => (ctx.translate(-10, -6), drawCheese(0, 0, 0.7)), String(KW.ch));
  x += 68;
  const need = lv < KW_LVMAX ? KW.beans + "/" + KW_LVNEED[lv] : KW.maxB + "/" + KW_MAXBEANS;
  // po prawej są okrągłe przyciski menu i pauzy
  kwChip(x, y, Math.max(66, Math.min(82, VW - 108 - x)), () => kwBean(0, 0, 0.62, 0.5, "#8C5638", "#5A3020"), need);
  // fala i pasek postępu etapu
  const wy = 48,
    ww = 132,
    wx = (VW - ww) / 2 - 10;
  ((ctx.fillStyle = "rgba(60,40,80,.32)"), rr(wx, wy, ww, 32, 14), ctx.fill());
  ((ctx.fillStyle = "#FFFDF8"), (ctx.font = KWF(900, 13)), (ctx.textAlign = "center"), ctx.fillText((KW.wave >= KW_WAVES ? "Boss" : "Fala " + Math.max(1, KW.wave) + "/" + KW_WAVES) + (KW.hard ? " ☕☕" : ""), wx + ww / 2, wy + 14));
  ((ctx.fillStyle = "rgba(255,255,255,.6)"), rr(wx + 12, wy + 20, ww - 24, 6, 3), ctx.fill());
  const pr = Math.min(1, Math.max(0, (KW.wave - (KW.waveT > 0 || !KW.wave ? 0 : 0.5)) / KW_WAVES)),
    g = ctx.createLinearGradient(wx + 12, 0, wx + ww - 12, 0);
  (g.addColorStop(0, "#B48BEA"), g.addColorStop(1, "#E58FC0"));
  ((ctx.fillStyle = g), rr(wx + 12, wy + 20, Math.max(6, (ww - 24) * pr), 6, 3), ctx.fill());
  // pasek zdrowia bossa
  const B = KW.boss;
  if (B && !B.dead) {
    const bw = Math.min(VW - 40, 260),
      bx = (VW - bw) / 2,
      by = 88;
    ((ctx.fillStyle = KWC.uiSh), rr(bx, by + 2, bw, 22, 11), ctx.fill(), (ctx.fillStyle = KWC.ui), rr(bx, by, bw, 22, 11), ctx.fill());
    ((ctx.fillStyle = "#F1DCD4"), rr(bx + 8, by + 13, bw - 16, 5, 2.5), ctx.fill());
    ((ctx.fillStyle = B.ph > 1 ? "#E0506A" : "#C97A55"), rr(bx + 8, by + 13, Math.max(5, (bw - 16) * (B.hp / B.max)), 5, 2.5), ctx.fill());
    ((ctx.fillStyle = KWC.uiT), (ctx.font = KWF(800, 10)), (ctx.textAlign = "center"), ctx.fillText(B.n, VW / 2, by + 10));
  }
}
// dolny pasek: poziom broni, aktywne bonusy z pierścieniem czasu, przycisk mocy
function kwBottom() {
  const p = KW.pl,
    y = VH - 44,
    // poziom broni z pierścieniem postępu ziaren do następnego poziomu
    items = [["beans", p.lv, p.lv < KW_LVMAX ? KW.beans / KW_LVNEED[p.lv] : KW.maxB / KW_MAXBEANS]];
  p.shield && items.push(["shield", 1, null]);
  for (const k of ["dbl", "mill", "turbo", "sugar"]) p[k] > 0 && items.push([k, Math.ceil(p[k]), p[k] / KW_BON[k].t]);
  const gap = 52,
    x0 = Math.min(VW / 2 - ((items.length - 1) * gap) / 2, VW - 100 - (items.length - 1) * gap);
  items.forEach((it, i) => kwIco(it[0], x0 + i * gap, y, 21, it[1], it[2]));
  // „Wybuch espresso”
  const px = VW - 38,
    py = VH - 50,
    on = KW.pow > 0 && "play" === KW.mode;
  ctx.globalAlpha = on ? 1 : 0.5;
  on && !CALM && ((ctx.fillStyle = `rgba(255,214,110,${0.25 + 0.15 * Math.sin(T * 4)})`), circ(px, py, 32));
  kwIco("power", px, py, 25, KW.pow);
  ctx.globalAlpha = 1;
  on && KWui.push({ x: px - 30, y: py - 30, w: 60, h: 60, fn: kwPower, hold: 1 });
}
function kwBanner() {
  const b = KW.banner;
  if (!b) return;
  const a = Math.min(1, 4 * b.t, 3 * (2.4 - b.t)),
    y = VH * 0.36;
  ctx.globalAlpha = Math.max(0, a);
  ctx.font = KWF(900, b.boss ? 24 : 22);
  const w = Math.max(ctx.measureText(b.s).width + 50, b.sub ? Math.min(VW - 30, ctx.measureText(b.s).width + 120) : 0);
  ((ctx.fillStyle = KWC.uiSh), rr((VW - w) / 2, y - 26 + 3, w, b.sub ? 58 : 42, 20), ctx.fill());
  ((ctx.fillStyle = b.boss ? "rgba(255,236,232,.96)" : KWC.ui), rr((VW - w) / 2, y - 26, w, b.sub ? 58 : 42, 20), ctx.fill());
  ((ctx.fillStyle = b.boss ? "#C0485E" : KWC.uiT), (ctx.textAlign = "center"), ctx.fillText(b.s, VW / 2, y + 2));
  b.sub && ((ctx.font = KWF(700, 11)), (ctx.fillStyle = KWC.uiS), ctx.fillText(b.sub, VW / 2, y + 21, w - 16));
  ctx.globalAlpha = 1;
}
// podpowiedź sterowania przed pierwszą falą
function kwHint() {
  if (KW.wave > 0 || !KW.waveT) return;
  const a = Math.min(1, 3 * KW.waveT);
  ((ctx.globalAlpha = a), (ctx.font = KWF(800, 12)), (ctx.textAlign = "center"));
  const s = isTouch ? "Przesuwaj palcem – statek strzela sam" : "Strzałki / WASD albo mysz – statek strzela sam · Spacja – moc";
  ((ctx.fillStyle = KWC.ui), rr(VW / 2 - 150, KW.pl.y + 44, 300, 26, 13), ctx.fill(), (ctx.fillStyle = KWC.uiT), ctx.fillText(s, VW / 2, KW.pl.y + 61, 290));
  ctx.globalAlpha = 1;
}
// ---------- wybór etapu ----------
// przełącznik trybu Podwójne espresso (widoczny po pierwszej wygranej)
function kwModeToggle() {
  const w = Math.min(VW - 118, 268),
    x = (VW - w) / 2,
    y = 96,
    h = 30,
    on = !!KWS.hm;
  ((ctx.fillStyle = KWC.uiSh), rr(x, y + 2, w, h, 15), ctx.fill(), (ctx.fillStyle = KWC.ui), rr(x, y, w, h, 15), ctx.fill());
  // lewa część (Zwykły) węższa, prawa mieści pełną nazwę trybu
  const lw = (w - 6) * 0.36,
    rw = w - 6 - lw;
  ((ctx.fillStyle = on ? "#8C4A32" : "#D98A4E"), rr(x + 3 + (on ? lw : 0), y + 3, on ? rw : lw, h - 6, 12), ctx.fill());
  ((ctx.font = KWF(800, 11.5)), (ctx.textAlign = "center"));
  ((ctx.fillStyle = on ? KWC.uiS : "#fff"), ctx.fillText("Zwykły", x + 3 + lw / 2, y + 19.5, lw - 8));
  ((ctx.fillStyle = on ? "#fff" : KWC.uiS), ctx.fillText("☕ Podwójne espresso", x + 3 + lw + rw / 2, y + 19.5, rw - 8));
  KWui.push({ x, y, w, h, fn: () => ((KWS.hm = KWS.hm ? 0 : 1), kwSave(), kwSfx("bonus")) });
}
function kwDrawSelect() {
  const n = KW_STAGES.length,
    anyWon = KWS.won.some(Boolean),
    H = anyWon && !!KWS.hm,
    won = (i) => !!(H ? KWS.hwon && KWS.hwon[i] : KWS.won[i]),
    done = KW_STAGES.filter((_, i) => won(i)).length,
    isOpen = (i) => (H ? !!KWS.won[i] : i < KWS.unl),
    nextI = KW_STAGES.findIndex((_, i) => isOpen(i) && !won(i));
  stHeader("Kraina kawy", H ? `Podwójne espresso – trudniej, ×1,5 sera · ${done}/${n}` : `Fasolka leci filiżanką! · ukończone ${done}/${n}`, H ? ST_KWH : ST_KW, KWF);
  anyWon && kwModeToggle();
  const Ly = stLayout(n);
  KW_STAGES.forEach((L, i) => {
    const y = Ly.top + i * (Ly.h + Ly.gap),
      open = isOpen(i);
    stCard({
      x: Ly.x, y, w: Ly.w, h: Ly.h, i, th: H ? ST_KWH : ST_KW, F: KWF,
      name: L.n, sub: L.sub, diff: H ? Math.min(5, L.diff + 1) : L.diff, best: (H ? KWS.hbest && KWS.hbest[i] : KWS.best[i]) || 0, total: KW_WAVES,
      lock: !open, won: won(i), perf: !H && !!KWS.perf[i], next: i === nextI,
      cheese: Math.round((KW_WAVES * KW_PERWAVE + (KW_WIN[i] || 10)) * (H ? KW_HARD.cheese : 1)),
      hats: KW_HATS.filter((h) => h.lv === i && HD[h.id] && (H ? "hard" === h.k : "hard" !== h.k)).map((h) => ({ id: h.id, got: !!HS.disc[h.id], perf: "perf" === h.k })),
      lockTxt: H ? "Najpierw wygraj normalnie" : "Ukończ poprzedni etap",
      // emblemat: niebo etapu w kółku z bossem
      emblem: (ex, ey, er) => {
        const g = ctx.createLinearGradient(0, ey - er, 0, ey + er);
        (g.addColorStop(0, L.sky[0]), g.addColorStop(1, L.sky[2]));
        ((ctx.fillStyle = g), ctx.fillRect(ex - er, ey - er, 2 * er, 2 * er));
        (ctx.save(), ctx.translate(ex, ey + 4), ctx.scale(er / 110, er / 110));
        KW_BDRAW[L.boss]({ k: L.boss, ph: 0, hit: 0, dead: 0 }, CALM || !open ? 0 : T);
        ctx.restore();
      },
    });
    open && KWui.push({ x: Ly.x, y, w: Ly.w, h: Ly.h, fn: () => (kwStart(i, { hard: H }), kwSfx("wave")) });
  });
}
// ---------- ekran końca ----------
function kwDrawEnd() {
  const R = KW.res;
  if (!R) return;
  ((ctx.fillStyle = `rgba(60,36,60,${0.42 * Math.min(1, R.t / 0.6)})`), ctx.fillRect(0, 0, VW, VH));
  if (R.t < 0.6) return;
  const w = Math.min(VW - 32, 300),
    h = 280,
    x = (VW - w) / 2,
    y = Math.max(80, (VH - h) / 2 - 20);
  ((ctx.fillStyle = KWC.uiSh), rr(x, y + 4, w, h, 20), ctx.fill(), (ctx.fillStyle = KWC.ui), rr(x, y, w, h, 20), ctx.fill());
  ((ctx.textAlign = "center"), (ctx.fillStyle = R.win ? "#C97A55" : "#C0485E"), (ctx.font = KWF(900, 20)), ctx.fillText(R.win ? "Etap ukończony!" : "Statek trafiony…", VW / 2, y + 36));
  ((ctx.fillStyle = KWC.uiT), (ctx.font = KWF(700, 13)), ctx.fillText(`${KW.st.n}${KW.hard ? " ☕☕" : ""} · fale: ${R.cleared}/${KW_WAVES}`, VW / 2, y + 60, w - 20));
  drawCheese(VW / 2 - 30, y + 86, 1.2);
  ((ctx.fillStyle = KWC.uiT), (ctx.font = KWF(900, 18)), (ctx.textAlign = "left"), ctx.fillText("+" + R.ch, VW / 2 - 14, y + 93));
  ((ctx.textAlign = "center"), (ctx.font = KWF(600, 11)), (ctx.fillStyle = KWC.uiS), ctx.fillText("sera do plecaka – wydasz je w sklepie", VW / 2, y + 114));
  let ly = y + 136;
  R.perf && ((ctx.fillStyle = "#E3A52C"), (ctx.font = KWF(800, 12)), ctx.fillText("★ Bez utraty serca!", VW / 2, ly), (ly += 18));
  R.hats.length && ((ctx.fillStyle = "#7A5CC7"), (ctx.font = KWF(800, 12)), ctx.fillText("Nowa czapka: " + R.hats.map((t) => HD[t.id].n).join(", "), VW / 2, ly, w - 20));
  if (!R.win) {
    const tip = R.atBoss ? "Rada: możesz zacząć od razu od bossa – z bronią na 3. poziomie." : ["Rada: zbieraj ziarna – co kilka broń strzela szerzej.", "Rada: pączki krążą – celuj w środek ich kółka.", "Rada: przy karmelowym deszczu patrz na krople u góry ekranu.", "Rada: czerwony pas to strumień espresso – odsuń się w bok.", "Rada: duszki pianki są nietykalne, gdy znikają – poczekaj."][KW.lv] || "";
    ((ctx.fillStyle = KWC.uiT), (ctx.font = KWF(700, 11)), ctx.fillText(tip, VW / 2, ly + 4, w - 20));
  }
  const by = y + h - 98,
    H = KW.hard,
    next = R.win && KW.lv + 1 < KW_STAGES.length && (!H || KWS.won[KW.lv + 1]),
    n = next || R.atBoss ? 3 : 2,
    bw = (w - 24 - 8 * (n - 1)) / n;
  let bx = x + 12;
  kwBtn(bx, by, bw, 38, "Jeszcze raz", () => kwStart(KW.lv, { hard: H }), { violet: 1, fs: 12 });
  bx += bw + 8;
  // porażka przy bossie: można spróbować od razu od bossa (bez gwiazdki „bez utraty serca”)
  R.atBoss && (kwBtn(bx, by, bw, 38, "Od bossa ▶", () => kwStart(KW.lv, { hard: H, boss: 1, lv: R.wlv }), { primary: 1, fs: 12 }), (bx += bw + 8));
  kwBtn(bx, by, bw, 38, "Etapy", kwToSelect, { fs: 12 });
  bx += bw + 8;
  next && kwBtn(bx, by, bw, 38, "Dalej ▶", () => kwStart(KW.lv + 1, { hard: H }), { primary: 1, fs: 12 });
  kwBtn(x + 12, by + 46, w - 24, 36, "☰ Menu", () => (kwToSelect(), openMenu("start")), { fs: 13 });
}
// ---------- główna funkcja rysowania ----------
function drawKW() {
  KWui = [];
  kwSky();
  kwRefBack();
  kwVista();
  kwFarIsles();
  kwSteamClouds(0);
  kwRays();
  kwDrift();
  kwCalmCenter();
  kwSides();
  kwSteamClouds(1);
  kwVignette();
  if ("select" === KW.mode) {
    ((ctx.fillStyle = "rgba(70,40,70,.18)"), ctx.fillRect(0, 0, VW, VH));
    return void kwDrawSelect();
  }
  ctx.save();
  KW.shake > 0 && !CALM && ctx.translate(6 * KW.shake * Math.sin(T * 70), 5 * KW.shake * Math.cos(T * 60));
  kwShadows();
  kwJets();
  kwPicks();
  kwBossDraw();
  for (const e of KW.en) e.st !== "wait" && (kwEnemy(e), kwHitGlow(e));
  kwBullets();
  kwTrail();
  KW.pl.hp > 0 || KW.mode === "win" ? kwShip() : 0;
  kwVendShip(); // statek borsuka (54)
  kwShots();
  kwDrops();
  kwFx();
  ctx.restore();
  KW.flash > 0 && ((ctx.fillStyle = `rgba(255,246,230,${KW.flash})`), ctx.fillRect(0, 0, VW, VH));
  kwHUD();
  kwBottom();
  kwBanner();
  kwHint();
  kwVendUI();
  ("win" === KW.mode || "lose" === KW.mode) && kwDrawEnd();
}
