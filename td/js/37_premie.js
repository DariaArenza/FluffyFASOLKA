// 37_premie.js — Little Bean Defense: co wzmacnia wieżę i ile zadała obrażeń (uwagi testera, 25.12.2026: „nie widać, co ona dostaje i jak jest wzmocniona”).
// Premie: te same miejsca, które wzmacniają wieżę (tdAuras w 25b, kartAuras w 34b), zgłaszają premię przez prDodaj. Lista na kartę wieży powstaje
// z ich ponownego przeliczenia (prLista), więc opis nie może się rozjechać z działaniem.
// Obrażenia: w.obrF – w tej (ostatniej) fali, w.obrW – w całej grze; w.pomF, w.pomW – ile pomogła innym (Altana i latarnia: dodatkowe obrażenia
// innych wież, Wiatraczek: obrażenia innych wież zadane stworom, które spowalnia). Zapisują się razem z wieżą (33e).
// Woła: tdHit (25c) – prTraf, tdStartWave (25) – prStart, tdPoFali (34) – prPoFali, tdMerge (24e) – prPolacz, updateTD (25b) – prTick,
// rysunki – 26c (prMapa), 26d (prKafel, prWiersze, prPasek), 26g (prBtn), drawTD (prOknoDraw).
const TD_OBRW = { open: false, cala: false };
const PR_MAPA_S = 8; // tyle s po fali widać obrażenia pod wieżami

// ---------- premie ----------
let PR_ZB = null; // wieża, dla której właśnie zbieramy premie: { w, l }
// co: "c" – przerwa między strzałami × v, "d" – obrażenia × v, "r" – zasięg × v, "s" – trafienia spowalniają do v
function prDodaj(w, zrodlo, co, v) {
  if (PR_ZB && PR_ZB.w === w && Math.abs(v - 1) > 0.001) PR_ZB.l.push([zrodlo, co, v]);
}
const prStrzela = (w) => !TD_TOWERS[w.k].aura && w.k !== "wia";
// Premie wieży w: [[źródło, opis]], jedna pozycja na źródło
function prLista(w) {
  PR_ZB = { w, l: [] };
  tdAuras();
  const l = PR_ZB.l,
    out = new Map();
  PR_ZB = null;
  for (const [z, co, v] of l) {
    if (co !== "r" && !prStrzela(w) && !(w.k === "wia" && co === "h")) continue;
    if (co === "h" && w.k !== "wia") continue;
    const p = Math.round(100 * Math.abs(v - 1)),
      s = co === "c" ? `przerwa ${v < 1 ? "−" : "+"}${p}%` : co === "d" ? `obrażenia +${p}%` : co === "r" ? `zasięg +${p}%` : co === "s" ? `trafienia spowalniają o ${p}%` : "mocniej spowalnia";
    out.set(z, (out.get(z) ? out.get(z) + ", " : "") + s);
  }
  return [...out];
}
// Kafelek karty z liczbą po premiach: [kafelek, poprzedni], żeby narysował się jak „8→10”
function prKafel(c, w, sen) {
  const t = (id, v) => ({ id: c.id, i: c.i, v: String(v) }),
    n =
      c.id === "dmg"
        ? t("dmg", tdNum(Math.round(10 * tdLvV(w.k, "dmg", w.lv, w.rk) * (w.bD || 1)) / 10))
        : c.id === "rate"
          ? t("rate", tdNum(tdLvV(w.k, "rate", w.lv, w.rk) * (w.bC || 1) * tdSenK(sen)) + " s")
          : c.id === "rng" && tdStat(w, "rng") < TD_ALL
            ? t("rng", Math.round(tdStat(w, "rng") * (w.bR || 1)))
            : c.id === "slow" && w.k === "wia"
              ? t("slow", "−" + Math.round(100 - 100 * tdWiaSlow(w)) + "%")
              : c;
  return n.v === c.v ? [c, undefined] : [n, c];
}
// Znaczki premii na karcie wieży, obok roli: niebieskie strzałki – szybciej, różowy miecz – mocniej (na mapie zasłaniały wieżę)
function prZnaki(w, x, y) {
  if (!w || !prStrzela(w)) return;
  for (const [ma, n, c] of [
    [w.bC < 0.99, "Szybciej", "#2F86D8"],
    [w.bD > 1.01, "Mocniej", "#D94F86"],
  ]) {
    if (!ma) continue;
    ctx.font = TDF(800, 10);
    const pw = ctx.measureText(n).width + 24;
    ctx.fillStyle = c;
    rr(x, y, pw, 15, 7.5);
    ctx.fill();
    ctx.save();
    ctx.translate(x + 10, y + 7.5);
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 1.6;
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.beginPath();
    if (n === "Szybciej") for (const q of [-0.4, 2.8]) (ctx.moveTo(-2.7, q), ctx.lineTo(0, q - 2.6), ctx.lineTo(2.7, q));
    else (ctx.moveTo(-2.6, 2.6), ctx.lineTo(2.8, -2.8), ctx.moveTo(-2.6, -0.2), ctx.lineTo(0.2, 2.6));
    ctx.stroke();
    ctx.restore();
    tdDataText(n, x + 17, y + 11, TDF(800, 10), "#FFFFFF");
    x += pw + 5;
  }
}

// ---------- obrażenia ----------
function prDopisz(w, pole, d) {
  w[pole + "F"] = (w[pole + "F"] || 0) + d;
  w[pole + "W"] = (w[pole + "W"] || 0) + d;
}
// Każdy cios: d – ile zdrowia naprawdę ubyło
function prTraf(e, src, d) {
  if (!src || !(d > 0)) return;
  prDopisz(src, "obr", d);
  if (src.zrC) prDopisz(src.zrC, "pom", d * src.zrCh); // altana skraca przerwę o zrCh, więc tyle strzałów jest dzięki niej
  if (src.zrD) prDopisz(src.zrD, "pom", d * (1 - 1 / src.zrDk));
  if (e.mok > 0 && e.mokW !== src && zyMokry(e, src)) prDopisz(e.mokW, "pom", d * (1 - 1 / (1 + e.mokF))); // Deszczowa (24l)
  const v = e.wiaW;
  if (v && v !== src && e.slow > 0 && TD.falT - e.wiaT < tdWiaLast() + 0.3) prDopisz(v, "pom", d);
}
function prStart() {
  for (const w of TD.towers) w.obrF = w.pomF = 0;
}
function prPoFali() {
  for (const w of TD.towers) for (const p of ["obrF", "obrW", "pomF", "pomW"]) if (w[p]) w[p] = Math.round(w[p]);
  TD.obrT = PR_MAPA_S;
}
function prPolacz(a, b) {
  for (const p of ["obrF", "obrW", "pomF", "pomW"]) a[p] = (a[p] || 0) + (b[p] || 0);
}
function prTick(dt) {
  if (TD.obrT > 0) TD.obrT -= dt;
}
// 1234 → „1 234”, 45678 → „45,7 tys.”
const prLiczba = (n) =>
  n < 1e4 ? String(Math.round(n)).replace(/(\d)(\d{3})$/, "$1\u00a0$2") : n < 1e6 ? tdNum(Math.round(n / 100) / 10) + "\u00a0tys." : tdNum(Math.round(n / 1e4) / 100) + "\u00a0mln";
const prSuma = (p) => TD.towers.reduce((s, w) => s + (w[p] || 0), 0);
// Czy pokazać pomoc zamiast obrażeń: wieża nie bije albo to Wiatraczek, który rani lekko, a głównie pomaga
const prPom = (w, o, p) => p >= 1 && (!(o >= 1) || (w.k === "wia" && p > o));
// Po fali: liczba pod każdą wieżą (tdDynamic, 26c); zielona z plusem – ile pomogła
function prMapa() {
  if (TD.mode !== "build" || !(TD.obrT > 0) || TD.menu || TD.merge) return;
  ctx.globalAlpha = Math.min(1, TD.obrT);
  for (const w of TD.towers) {
    const pom = prPom(w, w.obrF, w.pomF);
    if (!pom && !(w.obrF >= 1)) continue;
    const s = pom ? "+" + prLiczba(w.pomF) : prLiczba(w.obrF);
    ctx.font = TDF(900, 11);
    const bw = ctx.measureText(s).width + 14,
      y = w.y + 11 * tdTopK();
    ctx.fillStyle = "rgba(50,40,100,.25)";
    rr(w.x - bw / 2, y + 1.5, bw, 16, 8);
    ctx.fill();
    ctx.fillStyle = "#FFFDF8";
    rr(w.x - bw / 2, y, bw, 16, 8);
    ctx.fill();
    ctx.fillStyle = pom ? "#23855A" : "#B83468";
    ctx.textAlign = "center";
    ctx.fillText(s, w.x, y + 12);
  }
  ctx.globalAlpha = 1;
}

// ---------- karta wieży ----------
// Wiersze pod kafelkami: [tekst, kolor]; maxW – szerokość tekstu; krotko – same obrażenia, bez listy premii (jest pod „i”)
function prWiersze(w, maxW, krotko) {
  const out = [],
    f = TD.mode === "wave" ? "teraz" : "w fali";
  ctx.font = TDF(800, 9.5);
  const pisz = (s, c) => tdWrap(s, maxW).forEach((l) => out.push([l, c]));
  if (w.obrW >= 1) pisz(`Obrażenia: ${prLiczba(w.obrF || 0)} ${f}, ${prLiczba(w.obrW)} w grze`, "#B83468");
  if (w.pomW >= 1) pisz(`Pomoc: +${prLiczba(w.pomF || 0)} ${f}, +${prLiczba(w.pomW)} w grze`, "#23855A");
  if (krotko) return out;
  if (w.farZ && kupTrwa(w.farD)) pisz(`Farba: bije też żywiołem ${ZY[w.farZ].d} do ${w.farD}. fali`, "#A8641A");
  const L = prLista(w),
    zKart = (z) => z.startsWith("k:");
  for (const [z, s] of L) if (!zKart(z)) pisz(`▲ ${z}: ${s}`, "#2A6DB5");
  // karty nagród w jednym akapicie, najwyżej pięć wierszy (34e)
  const kt = kartWiezyTxt(
    w,
    L.filter(([z]) => zKart(z)).map(([z, s]) => `${z.slice(2)} (${s})`),
  );
  if (kt) {
    const l = tdWrap(kt, maxW);
    l.slice(0, 5).forEach((q, i) => out.push([i === 4 && l.length > 5 ? q.replace(/[,:]?\s*\S*$/, "…") : q, "#6A51B8"]));
  }
  return out;
}
const prPasekH = (l) => (l.length ? l.length * 12 + 10 : 0);
function prPasek(l, x, y, w) {
  if (!l.length) return;
  ctx.fillStyle = "#EAF4FB";
  rr(x, y + 2, w, prPasekH(l) - 5, 7);
  ctx.fill();
  ctx.font = TDF(800, 9.5);
  ctx.textAlign = "left";
  l.forEach(([s, c], i) => ((ctx.fillStyle = c), ctx.fillText(s, x + 6, y + 13 + 12 * i)));
}

// ---------- okienko „Obrażenia wież” ----------
// Przycisk w rzędzie pod licznikami, tylko w przerwie (26g)
function prBtn() {
  if (TD.mode !== "build" || !TD.wave || !TD.towers.length) return;
  uiRzadBtn("obr", "Obrażenia", prOkno);
}
UI_ICO.obr = () => {
  // trzy słupki
  for (const [x, h] of [
    [-6.5, 5],
    [-2, 11],
    [2.5, 8],
  ])
    uiPoly([
      [x, 6],
      [x, 6 - h],
      [x + 3.4, 6 - h],
      [x + 3.4, 6],
    ]);
};
function prOkno() {
  TD_OBRW.open = true;
  TD.menu = TD.merge = null;
  tdSfx("tap");
}
function prZamknij() {
  TD_OBRW.open = false;
  tdSfx("tap");
}
function prOknoDraw() {
  if (!TD_OBRW.open) return;
  if (!TD.L || !TD.towers.length) return void (TD_OBRW.open = false);
  TDui = [];
  const po = TD_OBRW.cala ? "obrW" : "obrF",
    pp = TD_OBRW.cala ? "pomW" : "pomF",
    ile = (w) => (w[po] || 0) + (w[pp] || 0),
    l = [...TD.towers].sort((a, b) => ile(b) - ile(a)),
    sum = prSuma(po) || 1,
    max = Math.max(1, ...l.map((w) => Math.max(w[po] || 0, w[pp] || 0))),
    rh = Math.min(20, (VH - 132) / l.length),
    w = Math.min(VW - 24, 470),
    h = 114 + rh * l.length,
    x = (VW - w) / 2,
    y = (VH - h) / 2 + 6;
  ctx.fillStyle = "rgba(46,42,85,.45)";
  ctx.fillRect(0, 0, VW, VH);
  TDui.push({ x: 0, y: 0, w: VW, h: VH, fn: prZamknij }, { x, y, w, h, fn: null });
  uiWindow(x, y, w, h, "Obrażenia wież", "", prZamknij);
  [`Fala ${TD.wave}`, "Cała gra"].forEach((s, i) => tdBtn(x + 18 + 112 * i, y + 36, 106, 24, s, () => ((TD_OBRW.cala = !!i), tdSfx("tap")), { violet: TD_OBRW.cala === !!i, soft: 1, fs: 12 }));
  l.forEach((t, i) => {
    const by = y + 68 + rh * i,
      bx = x + 158,
      bw = w - 296,
      pom = prPom(t, t[po], t[pp]),
      v = pom ? t[pp] : t[po] || 0;
    tdDataText(`${TD_TOWERS[t.k].n}, poz. ${Math.min(3, t.lv) + 1 + (t.rk || 0)}`, x + 18, by + 11, TDF(800, 11.5), TDUI.text, "left", 134);
    ctx.fillStyle = "#E6DEF4";
    rr(bx, by + 2, bw, 11, 5.5);
    ctx.fill();
    if (v >= 1) {
      ctx.fillStyle = pom ? "#58B98A" : "#E5668E";
      rr(bx, by + 2, Math.max(11, (bw * v) / max), 11, 5.5);
      ctx.fill();
    }
    tdDataText(pom ? `pomoc +${prLiczba(v)}` : `${prLiczba(v)} (${tdPct(v / sum)})`, bx + bw + 8, by + 11, TDF(800, 11.5), pom ? "#23855A" : TDUI.text, "left", 118);
  });
  ctx.font = TDF(600, 10.5);
  tdWrap("Zielone: pomoc innym wieżom. Altana: ich dodatkowe obrażenia. Wiatraczek: obrażenia zadane stworom, które spowalnia.", w - 36).forEach((s, i) =>
    tdDataText(s, x + 18, y + h - 27 + 13 * i, TDF(600, 10.5), TDUI.sub),
  );
}
