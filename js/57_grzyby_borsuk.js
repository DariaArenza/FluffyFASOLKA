// 57_grzyby_borsuk.js — Grzybna nieskończoność: Borsuk Bazyli na polanie (p.vd). Przychodzi na pierwszą polanę (100. piętro),
// potem na mniej więcej co drugą. Stoi po stronie grzybowego domku (glVdX), w kapeluszu-muchomorze, z laską zakończoną
// świecącym grzybkiem i plecakiem ze skórkami. Bańki sklepiku wiewiórki przesuwają się wtedy na drugą stronę (glShopMake w `31c`),
// żeby nie wchodziły na borsuka. Złoty przycisk akcji „Handluj z borsukiem” (glAct → glVendAct; doAct w `16`, klawisz E)
// otwiera okno handlu skórkami (openVendor z `22`, towar losowany przy pierwszym otwarciu – vendStock zna wtedy BI=3).
// Po handlu (closeVendor w BI=3 → glVendBye) borsuk znika w obłoczku zarodników.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).

// wołane z glRow dla polany, przed glShopMake
function glVendPlan(p, n) {
  p.vd = n === 100 || Math.random() < 0.5 ? { stock: null, gone: 0 } : null;
}
// x borsuka: przed domkiem, po stronie środka polany
function glVdX(p) {
  return p.house < 0 ? p.x + 80 : p.x + p.w - 80;
}
// przycisk akcji: stoisz na polanie przy borsuku (wołane z glAct, gdy nie stoisz pod bańką)
function glVendAct() {
  const p = P.plat;
  if (!p || !p.vd || p.vd.gone || Math.abs(P.x + P.w / 2 - glVdX(p)) > 22) return null;
  return { k: "glvend", p, ico: "🦡", t: "Handluj z borsukiem" };
}
function glVendOpen(p) {
  if (!p || !p.vd || p.vd.gone || VEND) return;
  p.vd.stock || (p.vd.stock = vendStock());
  GL.vdP = p;
  openVendor(p.vd.stock);
}
// po handlu (closeVendor w BI=3): pożegnanie i obłoczek zarodników
function glVendBye() {
  const p = GL.vdP;
  GL.vdP = null;
  if (!p || !p.vd || p.vd.gone) return;
  p.vd.gone = T;
  const x = glVdX(p);
  ftx.push({ x, y: p.y - 66, t: 0, s: "Nikomu ani słowa…" });
  burst(x, p.y - 22, CALM ? 8 : 16, "#C9B8F5", 90, 120, 20);
}
// powitanie, gdy myszka staje na polanie z borsukiem (wołane z glShopUpd)
function glVendUpd() {
  const p = P.onG && P.plat && P.plat.glade ? P.plat : null;
  if (!p || !p.vd || p.vd.gone || p.vd.hi) return;
  p.vd.hi = 1;
  ftx.push({ x: glVdX(p), y: p.y - 70, t: 0, s: "Pssst… skórki z lasu?" });
  tip("gl_vend", "Borsuk Bazyli zawędrował na polanę! Podejdź do niego i naciśnij złoty przycisk (albo E), żeby kupić skórkę za ser z plecaka.");
}
// ---------- wygląd ----------
// głowa borsuka z boku (jak kwBadgerHead w `54`) z kapeluszem-muchomorem zamiast cylindra
function glVendHead(f, blink) {
  ctx.save();
  ctx.scale(f, 1);
  ((ctx.fillStyle = "#4E4858"), circ(-5, -7, 3), (ctx.fillStyle = "#8A8496"), circ(-5, -7, 1.5));
  ((ctx.fillStyle = "#F2EEE6"), ell(0, 0, 9, 8), ell(7, 2.4, 6.5, 4));
  ((ctx.fillStyle = "#B9B4C4"), ell(-1, 5, 7, 3.2));
  ((ctx.strokeStyle = "#2E2A36"), (ctx.lineWidth = 4.4), (ctx.lineCap = "round"), ctx.beginPath(), ctx.moveTo(-8, -3), ctx.quadraticCurveTo(1, -3.6, 9.5, 1.2), ctx.stroke());
  ((ctx.fillStyle = "#2E2A36"), circ(13, 2.6, 2.2));
  const m = CALM ? 0.8 : 0.6 + 0.4 * Math.sin(3 * T);
  ((ctx.fillStyle = `rgba(255,240,170,${m})`), ell(3.2, -2.4, 1.9, blink ? 0.4 : 1.5));
  blink || ((ctx.fillStyle = "#2E2A36"), circ(3.6, -2.4, 0.9));
  // kapelusz-muchomor: czerwony kapelusz z białymi kropkami i bordową wstążką przy rondzie
  ((ctx.fillStyle = "#8E3A5E"), rr(-9, -9.5, 18, 3, 1.5), ctx.fill());
  ((ctx.fillStyle = "#E0475E"), ctx.beginPath(), ctx.moveTo(-15, -8), ctx.quadraticCurveTo(-13, -24, 0, -25), ctx.quadraticCurveTo(13, -24, 15, -8));
  (ctx.quadraticCurveTo(0, -12, -15, -8), ctx.fill());
  ((ctx.fillStyle = "#C23A50"), ctx.beginPath(), ctx.moveTo(3, -24.6), ctx.quadraticCurveTo(13, -23, 15, -8), ctx.quadraticCurveTo(10, -10, 6, -10.6), ctx.quadraticCurveTo(9, -17, 3, -24.6), ctx.fill());
  ((ctx.fillStyle = "#FFF4F6"), circ(-6, -17, 2.4), circ(3, -21, 1.9), circ(8, -14, 1.6), circ(-10, -11.5, 1.3));
  ctx.restore();
}
// borsuk stojący na polanie (wołane z glGlade w `37`, po wiewiórce)
function glVendDraw(p) {
  const v = p.vd;
  if (!v) return;
  const fade = v.gone ? 1 - (T - v.gone) / 0.4 : 1;
  if (fade <= 0) return;
  const x = glVdX(p),
    y = p.y,
    f = p.house < 0 ? 1 : -1, // patrzy w stronę środka polany
    here = P.onG && P.plat === p && !v.gone,
    br = CALM ? 0 : 0.6 * Math.sin(2 * T);
  (ctx.save(), (ctx.globalAlpha = Math.max(0, fade)));
  ((ctx.fillStyle = "rgba(40,30,60,.18)"), ell(x, y, 15, 3));
  ctx.translate(x, y);
  // plecak ze skórkami (za plecami): fioletowy wór, sakiewki i rolka skórki
  ctx.save();
  ctx.scale(f, 1);
  ((ctx.fillStyle = "#6E4FA8"), rr(-20, -32 + br, 13, 22, 6), ctx.fill());
  ((ctx.fillStyle = "#8A68CC"), rr(-19, -31 + br, 5, 20, 3), ctx.fill());
  ((ctx.fillStyle = "#F2E6CF"), rr(-22, -37 + br, 15, 6, 3), ctx.fill(), (ctx.fillStyle = "#8E3A5E"), rr(-16, -37 + br, 2.4, 6, 1), ctx.fill());
  // laska z kręconym uchwytem i świecącym grzybkiem (z przodu)
  ((ctx.strokeStyle = "#7A5236"), (ctx.lineWidth = 2.4), (ctx.lineCap = "round"), ctx.beginPath(), ctx.moveTo(15, 0), ctx.lineTo(13, -34), ctx.stroke());
  const g = CALM ? 0.8 : 0.65 + 0.35 * Math.sin(2.4 * T);
  ((ctx.fillStyle = `rgba(160,240,255,${0.18 * g})`), circ(13, -38, 9));
  ((ctx.fillStyle = "#E9F8FF"), rr(11.6, -38, 2.8, 5, 1.2), ctx.fill());
  ((ctx.fillStyle = `rgba(120,225,245,${0.7 + 0.3 * g})`), ctx.beginPath(), ctx.arc(13, -37.5, 5.2, Math.PI, 0), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "#FFFFFF"), circ(11, -40, 1));
  // płaszcz (jak na mapie): grafitowy, z bordową podszewką i złotymi guzikami
  ((ctx.fillStyle = "#3E3A56"), ctx.beginPath(), ctx.moveTo(-12, 0), ctx.lineTo(-10, -29 + br), ctx.quadraticCurveTo(0, -35 + br, 10, -29 + br), ctx.lineTo(12, 0), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "#5E2E4E"), ctx.beginPath(), ctx.moveTo(2, -1), ctx.lineTo(2, -27 + br), ctx.lineTo(10, -28 + br), ctx.lineTo(12, -1), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "#F2C14E"), circ(4, -20 + br, 1.3), circ(4, -12 + br, 1.3));
  // łapa na lasce
  ((ctx.fillStyle = "#2E2A36"), circ(13.5, -20 + br, 3));
  // łapki
  ((ctx.fillStyle = "#2E2A36"), ell(-5, 0, 5, 2.6), ell(6, 0, 5, 2.6));
  ctx.restore();
  // głowa: kiwnięcie, gdy myszka stoi na polanie
  const nod = here && !CALM ? 1.2 * Math.sin(5 * T) : 0;
  (ctx.save(), ctx.translate(2 * f, -38 + br + nod));
  glVendHead(f, !CALM && Math.sin(1.3 * T) > 0.985);
  ctx.restore();
  ctx.restore();
}
