// 29f_niebo_wejscie.js — Little Bean Defense: wejście bossa (24.12.2026). Przez mapę przesuwa się jego wielki cień, a na środku pojawia się
// wstążka z imieniem. TD.bossIn = {t, k} ustawia tdSpawn (25c) dla pełnego bossa; czas liczy updateTD (25b). Przy CALM sama wstążka.
const TD_BOSS_T = 2.8,
  TD_BOSS_SUB = { boss: "Jego grzmot ogłusza wieże", kro: "Z jej nasionek wyrastają siewki", kot: "Dotknij oplątanej wieży!", smo: "Ma trzy etapy i woła pomocników" };
function tdBossShadow() {
  const B = TD.bossIn;
  if (!B || CALM) return;
  const p = B.t / TD_BOSS_T,
    left = TD.L.gate[0] < TD_W / 2, // cień płynie od strony portalu
    s = 330,
    x = -s * 0.6 + (VW + s * 1.2) * p;
  ctx.save();
  ctx.globalAlpha = 0.3 * Math.min(1, p / 0.12, (1 - p) / 0.12);
  ctx.translate(left ? x : VW - x, VH * 0.56);
  ctx.scale(left ? 1 : -1, 0.8);
  ctx.drawImage(tdSil(B.k, "#2B2358"), -s / 2, -s / 2, s, s);
  ctx.restore();
}
function tdBossRibbon() {
  const B = TD.bossIn;
  if (!B) return;
  const a = Math.min(1, B.t / 0.3, (TD_BOSS_T - B.t) / 0.4),
    n = TD_EN[B.k].n;
  ctx.save();
  ctx.globalAlpha = Math.max(0, a);
  ctx.font = TDF(900, 24);
  const w = ctx.measureText(n).width + 56,
    k = CALM ? 1 : 0.8 + 0.2 * popOut(Math.min(1, B.t / 0.3));
  ctx.translate(VW / 2, 118);
  ctx.scale(k, k);
  uiRibbon(0, -28, w, 58, n, TD_BOSS_SUB[tdRodz(B.k)], { fs: 24, s: 1.25, head: "#C9507F", deep: "#A03B63", fold: "#74294A" });
  ctx.restore();
}
