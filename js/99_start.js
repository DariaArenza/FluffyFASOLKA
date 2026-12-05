// 99_start.js — uruchomienie gry i pętla loop()
// Jakość grafiki (QUAL): spada o stopień po ok. 3 s klatek > 26 ms, wraca po 6 s klatek < 18 ms (działa też na ekranach 60 Hz).
// Po spadku w tej sesji (qDropped) wraca dopiero po 15 s płynnej gry (po każdym kolejnym spadku dłużej: 30, 45 s…) – chwilowe przycięcie nie obniża już grafiki do końca gry.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
((hasSave = loadProgress()), openMenu("start"));
try {
  placeVendor();
} catch (t) {}
let last = performance.now();
function loop(t) {
  if (
    ((innerWidth === lastIW && innerHeight === lastIH) || resize(), !(isFinite(VH) && isFinite(VW) && S > 0))
  )
    return void requestAnimationFrame(loop);
  const l = Math.max(0, t - last),
    e = Math.min(0.1, l / 1e3);
  ((last = t), menuOpen && drawMenuMouse(), (dt0 = Math.min(0.033, e)));
  const c = Math.max(1, Math.ceil(e / 0.017));
  for (let t = 0; t < c; t++) update(e / c);
  if ((draw(), l < 250 && !menuOpen && !popupOpen && "visible" === document.visibilityState))
    if (((ftE += 0.05 * (l - ftE)), ftE > 26 && QUAL > 0.61)) {
      if (((slowT += l / 1e3), slowT > 3)) {
        ((qDropped++), (QUAL = Math.max(0.6, QUAL - 0.2)), (slowT = 0), (ftE = 16));
        try {
          localStorage.setItem("fasolka_q", QUAL);
        } catch (t) {}
        resize();
      }
    } else if (ftE < 18 && QUAL < 1) {
      if (((slowT -= l / 1e3), slowT < (qDropped ? -15 * qDropped : -6))) {
        ((QUAL = Math.min(1, QUAL + 0.2)), (slowT = 0));
        try {
          localStorage.setItem("fasolka_q", QUAL);
        } catch (t) {}
        resize();
      }
    } else slowT = Math.max(0, slowT - l / 2e3);
  (musicTick(), ambientTick(), requestAnimationFrame(loop));
}
requestAnimationFrame(loop);
{
  const t = document.getElementById("loader");
  t && ((t.style.opacity = "0"), setTimeout(() => t.remove(), 450));
}
