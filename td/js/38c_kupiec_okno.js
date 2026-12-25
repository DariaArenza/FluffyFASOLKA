// 38c_kupiec_okno.js — Little Bean Defense: okienko kupca (3 towary), pierwsze spotkanie „Co robić”, wybór wieży do pomalowania, przycisk „Kupiec”,
// znaczki trwających towarów i strona w Poradniku. Działanie – 38, rysunki – 38b.
const KUP_O = { open: "" }; // "" / "kram" / "nowy" (pierwsze spotkanie); otwarte zatrzymuje grę (updateTD, 25b)
function kupOtworz() {
  if (!kupWizyta()) return;
  if (kupKupione()) return void (tdMsg(`Dziękuję! Wrócę po ${TD.wave + KUP.co}. fali`, 2.4), tdSfx("tap"));
  TD.menu = TD.merge = null;
  TD.farP = 0;
  TD.kupM = false;
  KUP_O.open = "kram";
  try {
    localStorage.setItem("lbd_kup", "1");
  } catch (err) {}
  tdSfx("ready");
}
function kupPoznaj() {
  tdCamTo(...kupMiejsce());
  KUP_O.open = "nowy";
  tdSfx("crys");
}
function kupZamknij() {
  KUP_O.open = "";
  tdSfx("tap");
}
// Kupno z okienka; farba najpierw pyta o wieżę
function kupKlik(id, p) {
  if (TD.coins < kupCena(id)) return void tdSfx("nope");
  KUP_O.open = "";
  if (id !== "far") return void kupBierz(id, p);
  TD.farP = 1;
  tdMsg("Dotknij wieży, którą kupiec pomaluje", 4);
  tdSfx("tap");
}
// Dotknięcie mapy w czasie wyboru wieży; true – dotyk zajęty (tdTap, 27)
function kupFarbaTap(mx, my) {
  if (!TD.farP) return false;
  const w = kupMalujTu(mx, my);
  TD.farP = 0;
  if (w) kupBierz("far", w);
  else tdMsg("Malowanie odwołane. Farba czeka na kramie", 2);
  return true;
}
const kupTrafiony = (mx, my) => {
  const [x, y] = kupMiejsce();
  return kupWizyta() && !!TD.kupL && TD.kupL.t > 0.6 && Math.abs(mx - x) < 34 && my > y - 74 && my < y + 14;
};
// Pierścienie pod wieżami, które można pomalować (tdDynamic, 26c)
function kupFarbaRys() {
  if (!TD.farP) return;
  const p = CALM ? 0.6 : 0.5 + 0.5 * Math.sin(5 * T),
    k = tdTopK();
  ctx.lineWidth = 3;
  for (const w of TD.towers) {
    if (!kupMaluj(w)) continue;
    for (const [c, r] of [
      ["#FFFFFF", 23.5],
      [ZY[TD.kup.fz].c, 21],
    ]) {
      ctx.strokeStyle = c;
      ctx.beginPath();
      ctx.ellipse(w.x, w.y, (r + p) * k, (r * 0.72 + p) * k, 0, 0, 6.283);
      ctx.stroke();
    }
    zyIko(TD.kup.fz, w.x, w.y - 50 * k - 2 * p, 8);
  }
}
// ---------- okienka ----------
function kupTlo(fn) {
  TDui = [];
  ctx.fillStyle = "rgba(46,42,85,.45)";
  ctx.fillRect(0, 0, VW, VH);
  TDui.push({ x: 0, y: 0, w: VW, h: VH, fn });
}
// Ile wież na mapie jest mocnych i słabych na żywioł z
function kupIle(z) {
  let a = 0,
    b = 0;
  for (const w of TD.towers) {
    if (!prStrzela(w)) continue;
    const m = zyMocL(zyWM(w), z);
    m > 0 ? a++ : m < 0 && b++;
  }
  return `mocne wieże: ${a}, słabe: ${b}`;
}
function kupKartaRys(id, x, y, w, h) {
  const t = KUP_T[id],
    c = kupCena(id),
    stac = TD.coins >= c,
    ph = 82;
  uiSlab(x, y, w, h, 16, { th: 4, line: 0 });
  ctx.save();
  ctx.fillStyle = t.cl;
  rr(x + 6, y + 6, w - 12, ph, 12);
  ctx.fill();
  ctx.clip();
  ctx.fillStyle = "rgba(255,255,255,.65)";
  circ(x + w / 2, y + 6 + ph / 2, 37);
  ctx.fillStyle = "rgba(70,50,120,.12)";
  if (id !== "boc") ell(x + w / 2, y + ph - 3, 30, 5);
  kupTowar(id, x + w / 2, y + 6 + ph / 2, 1, id === "far" ? TD.kup.fz : undefined);
  ctx.restore();
  tdDataText(tdFitLine(t.n, w - 14, 14, 10, 900), x + w / 2, y + ph + 23, ctx.font, TDUI.title, "center");
  ctx.font = TDF(600, 11);
  tdWrap(t.op(), w - 20).forEach((l, i) => tdDataText(l, x + w / 2, y + ph + 39 + 13 * i, TDF(600, 11), TDUI.text, "center"));
  const kup = (s, by, fn) => {
    tdBtn(x + 10, by, w - 20, 27, s, stac ? fn : () => tdSfx("nope"), stac ? { primary: 1, fs: 12.5 } : { off: 1, fs: 12.5 });
  };
  if (id !== "drog") return kup(`Kup · ${c} monet`, y + h - 34, () => kupKlik(id));
  TD.kup.zz.forEach((z, i) => {
    const by = y + h - 88 + 41 * i;
    // odstęp z przodu: miejsce na znaczek żywiołu
    kup(`\u2003${ZY[z].N} · ${c}`, by, () => kupKlik(id, z));
    zyIko(z, x + 25, by + 13.5, 7);
    tdDataText(kupIle(z), x + w / 2, by + 38, TDF(700, 9), TDUI.sub, "center", w - 12);
  });
}
function kupOknoDraw() {
  if (!KUP_O.open) return;
  if (!kupWizyta()) return void (KUP_O.open = "");
  if (KUP_O.open === "nowy") return kupNowyDraw();
  kupTlo(kupZamknij);
  const l = kupOferta().l,
    kw = 162,
    g = 10,
    w = l.length * kw + (l.length - 1) * g + 36,
    h = 316,
    x = (VW - w) / 2,
    y = (VH - h) / 2 + 6;
  TDui.push({ x, y, w, h, fn: null });
  uiWindow(x, y, w, h, "Wędrowny kupiec", "", kupZamknij);
  l.forEach((id, i) => kupKartaRys(id, x + 18 + (kw + g) * i, y + 42, kw, 238));
  tdDataText(`Możesz kupić tylko jedną rzecz. Masz ${TD.coins} monet.`, x + w / 2, y + h - 13, TDF(800, 12), TDUI.title, "center");
}
function kupNowyDraw() {
  kupTlo(null);
  const w = 400,
    h = 226,
    x = (VW - w) / 2,
    y = (VH - h) / 2 + 6,
    tx = x + 154,
    tw = w - 172;
  TDui.push({ x, y, w, h, fn: null });
  uiWindow(x, y, w, h, "Wędrowny kupiec!", "");
  ctx.fillStyle = "#E4DAF7";
  circ(x + 82, y + 104, 60);
  ctx.save();
  ctx.translate(x + 80, y + 148);
  ctx.scale(1.02, 1.02);
  kupRys(CALM ? 0 : T, "");
  ctx.restore();
  ctx.font = TDF(600, 12);
  const L = tdWrap(`Jeż przylatuje z kramem co ${KUP.co} fal i odlatuje, gdy ruszy fala. Ma trzy towary, za każdym razem inne. Większość działa przez ${KUP.ile} fal.`, tw);
  L.forEach((s, i) => tdDataText(s, tx, y + 56 + 15 * i, TDF(600, 12), TDUI.text));
  tdRada("dotknij kramu i wybierz jedną rzecz. Pomyśl, czy nie lepiej ulepszyć wieżę.", tx, y + 58 + 15 * L.length, tw);
  tdBtn(x + 18, y + h - 46, 164, 34, "Później", () => (kupZapomnij(), kupZamknij()), { soft: 1, fs: 13 });
  tdBtn(x + w - 182, y + h - 46, 164, 34, "Pokaż towary", kupOtworz, { primary: 1, fs: 14 });
}
function kupZapomnij() {
  try {
    localStorage.setItem("lbd_kup", "1");
  } catch (err) {}
}
// Klawisze przy otwartym okienku (tdKey, 27)
function kupKey(k) {
  if (!/^(Escape|KeyP|Enter|Space|KeyE)$/.test(k)) return;
  if (KUP_O.open === "nowy") kupZapomnij();
  kupZamknij();
}
// ---------- pasek ----------
// Czy cały kram jest na ekranie (mapa bywa przesunięta)
function kupWidac() {
  const f = tdTf(),
    [x, y] = kupMiejsce(),
    sx = f.mx + x * f.sc,
    sy = f.my + y * f.sc;
  return sx > 30 && sx < VW - 30 && sy > 40 && sy < VH - 60;
}
// Wysokość dymka z komunikatem (26g) i zapowiedzi żywiołu (28za): pod kramem, gdy inaczej by go zasłonił
function kupDymekY() {
  if (!TD.L || !TD.kupL) return 52;
  const f = tdTf(),
    [x, y] = kupMiejsce(),
    d = y + f.my + 20;
  return d > 52 && Math.abs(x + f.mx - VW / 2) < 230 ? d + 6 : 52;
}
UI_ICO.kram = () => {
  // daszek w ząbki i lada
  uiPoly([
    [-5.5, -6.5],
    [5.5, -6.5],
    [7.5, -1.5],
    [-7.5, -1.5],
  ]);
  for (const x of [-5, 0, 5]) circ(x, -1, 2.6);
  ctx.fillRect(-6.4, 0, 1.8, 7);
  ctx.fillRect(4.6, 0, 1.8, 7);
  rr(-7, 3, 14, 4, 1);
  ctx.fill();
};
// Pod innymi przyciskami z lewej (26g): „Kupiec” w przerwie i znaczki tego, co działa, z liczbą fal
function kupPasek() {
  if (!TD.inf || (TD.mode !== "build" && TD.mode !== "wave")) return;
  let y = 50 + ((TD.karty || []).length ? 32 : 0) + (uczNapis() ? 32 : 0) + (TD.mode === "build" && TD.towers.length ? 32 : 0);
  if (kupWizyta() && !kupKupione()) {
    tdBtn(8, y, 104, 28, "Kupiec", () => (tdCamTo(...kupMiejsce()), kupOtworz()), { on: 1, fs: 12, ico: "kram" });
    y += 34;
  }
  const l = [
    ["koc", TD.kocN > 0 && TD.kocD, () => `Miękki koc: jeszcze ${TD.kocN} razy, do ${TD.kocD}. fali`],
    ["boc", TD.bocD, () => `Bocian pomaga do ${TD.bocD}. fali, raz w każdej`],
    ["mgla", TD.mglaD, () => `Mgła zapomnienia: do ${TD.mglaD}. fali stwory niczego się nie uczą`],
  ].filter((q) => q[1] && kupTrwa(q[1]));
  l.forEach(([id, d, s], i) => {
    const cx = 23 + 38 * i,
      cy = y + 15;
    ctx.fillStyle = UI.drop;
    circ(cx, cy + 3, 15.5);
    ctx.fillStyle = "#FFFDF8";
    circ(cx, cy, 15.5);
    ctx.fillStyle = KUP_T[id].cl;
    circ(cx, cy, 13);
    kupTowar(id, cx, cy, 0.34);
    ctx.fillStyle = KUP_T[id].c;
    circ(cx + 12, cy + 10, 7);
    tdDataText(kupZostalo(d), cx + 12, cy + 13.8, TDF(900, 10.5), "#FFFFFF", "center");
    TDui.push({ x: cx - 18, y: cy - 17, w: 37, h: 36, fn: () => (tdMsg(s(), 3), tdSfx("tap")) });
  });
}
// ---------- Poradnik (28i): strona przed „Jak liczą się obrażenia” ----------
TD_RULES_PAGES.splice(-1, 0, {
  t: "Wędrowny kupiec",
  rows: [
    [
      (x, y) => uiIco("kram", x, y, 1, TDUI.violet),
      `Jeż z kramem przylatuje w przerwie po ${KUP.od}. fali i potem co ${KUP.co} fal. Dotknij go i kup jedną z trzech rzeczy. Im późniejsza fala, tym drożej.`,
    ],
    [(x, y) => kupTowar("drog", x, y, 0.3), "Fałszywy drogowskaz: wybierasz żywioł całej następnej fali z dwóch."],
    [(x, y) => kupTowar("mgla", x, y, 0.32), `Mgła zapomnienia: stwory zapominają wieżę, którą znają, i przez ${KUP.ile} fal nie uczą się nowej.`],
    [(x, y) => kupTowar("koc", x, y, 0.3), `Miękki koc: przez ${KUP.ile} fal pierwsze ${KUP.koc} stwory, które dojdą do bazy, nie zabierają żyć. Nie działa na bossa.`],
    [(x, y) => kupTowar("boc", x, y, 0.36), `Bocian: przez ${KUP.ile} fal raz w każdej fali odnosi stwora spod bazy na początek drogi. Bossa nie uniesie.`],
    [(x, y) => kupTowar("far", x, y, 0.3), `Farba żywiołów: wybrana wieża przez ${KUP.ile} fal bije też drugim żywiołem.`],
    [(x, y) => kupTowar("pac", x, y, 0.3), "Tajemnicza paczka: losowa karta nagrody do końca gry."],
  ],
});
