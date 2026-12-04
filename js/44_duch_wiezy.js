// 44_duch_wiezy.js — duch rekordu w Lawendowej wieży i Wiśniowym ogrodzie (BI 0 i 1):
// przezroczysta myszka powtarza najlepszy bieg (czas runT). Nagrywanie co 0,1 s (ghRec z update()),
// zapis przy wygranej, jeśli bieg był od początku w jednej sesji i dał nowy rekord (ghWin),
// rysowanie przed myszką (ghDraw z draw()). Zapis: fasolka_ghost + SK. W sekretnych poziomach duch znika.
const GH_DT = 0.1,
  GH_OFF = -9999;
let GH = { cur: [], ok: 1, last: 0, best: null };
try {
  GH.best = JSON.parse(localStorage.getItem("fasolka_ghost" + SK) || "null");
} catch (t) {}
function ghRec() {
  if (BI > 1 || won) return;
  // nowy bieg (reset) – zaczynamy nagranie od zera; wznowiony z zapisu – tego biegu nie zapiszemy
  runT < GH.last - 0.5 && ((GH.cur = []), (GH.ok = 1), (GH.ahead = 0), (GH.passT = -99));
  GH.last = runT;
  if (!started) return;
  const i = Math.floor(runT / GH_DT);
  if (2 * i < GH.cur.length) return;
  0 === GH.cur.length && i > 5 && (GH.ok = 0);
  while (GH.cur.length < 2 * i) GH.cur.push(GH_OFF, 0);
  SL ? GH.cur.push(GH_OFF, 0) : GH.cur.push(Math.round((P.x + P.w / 2) * (P.face < 0 ? -1 : 1)), Math.round(P.y + P.h));
  ghPass(i);
}
// myszka wyprzedza ducha (jest wyraźnie wyżej) – cichy dzwoneczek; z zapasem 40 px, żeby nie dzwoniło przy równym biegu,
// i najwyżej raz na 8 s
function ghPass(i) {
  const g = GH.best;
  if (SL || CHAL || DAILY || !g || !g.d || runT < 3 || 2 * i + 1 >= g.d.length || g.d[2 * i] === GH_OFF) return;
  const py = P.y + P.h,
    gy = g.d[2 * i + 1];
  if (py > gy + 40) GH.ahead = 0;
  else if (py < gy - 40 && !GH.ahead) ((GH.ahead = 1), runT - (GH.passT || -99) > 8 && ((GH.passT = runT), uiSfx("ghost")));
}
function ghWin() {
  if (BI > 1 || !GH.ok || CHAL || DAILY || GH.cur.length < 20) return;
  let b = null;
  try {
    b = +localStorage.getItem("fasolka_best" + SK) || null;
  } catch (t) {}
  if (b && Math.round(finalT) > b) return;
  GH.best = { t: Math.round(finalT), d: GH.cur.slice() };
  try {
    localStorage.setItem("fasolka_ghost" + SK, JSON.stringify(GH.best));
  } catch (t) {}
}
function ghDraw() {
  const g = GH.best;
  if (BI > 1 || !g || !g.d || !started || won || SL || room || menuOpen) return;
  const f = runT / GH_DT,
    i = Math.floor(f),
    k = f - i;
  if (2 * i + 3 >= g.d.length) return;
  let x0 = g.d[2 * i],
    x1 = g.d[2 * i + 2];
  if (x0 === GH_OFF || x1 === GH_OFF) return;
  const face = x1 < 0 ? -1 : 1;
  ((x0 = Math.abs(x0)), (x1 = Math.abs(x1)));
  const x = x0 + (x1 - x0) * k,
    y = g.d[2 * i + 1] + (g.d[2 * i + 3] - g.d[2 * i + 1]) * k;
  // za blisko gracza – nie zasłaniamy myszki
  if (Math.abs(x - (P.x + P.w / 2)) < 14 && Math.abs(y - (P.y + P.h)) < 14) return;
  (ctx.save(), (ctx.globalAlpha = 0.32), ctx.translate(x, y), ctx.scale(face, 1));
  try {
    drawMouseSkin(0, 0, 1, "biala", null);
  } catch (t) {}
  ctx.restore();
  ctx.save();
  ((ctx.globalAlpha = 0.55),
    (ctx.fillStyle = "#fff"),
    (ctx.font = "800 9px Roboto,Arial,sans-serif"),
    (ctx.textAlign = "center"),
    ctx.fillText("rekord " + g.t + " s", x, y - 34),
    ctx.restore());
}
