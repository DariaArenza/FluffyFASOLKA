// 99_start.js — Little Bean Defense: start, pętla loop(), dotyk i klawisze (jak js/99 i js/08 Fasolki, tylko tryb TD)
function lbdDraw() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#2E2A55";
  ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.setTransform(S * dpr, 0, 0, S * dpr, GX * dpr, 0);
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, VW, VH);
  ctx.clip();
  drawTD();
  ctx.restore();
}
let last = performance.now();
function loop(t) {
  (innerWidth === lastIW && innerHeight === lastIH) || resize();
  const l = Math.max(0, t - last),
    e = Math.min(0.1, l / 1e3);
  last = t;
  const c = Math.max(1, Math.ceil(e / 0.017));
  for (let i = 0; i < c; i++) {
    T += e / c;
    updateTD(e / c);
  }
  lbdDraw();
  requestAnimationFrame(loop);
}
cv.addEventListener("pointerdown", (t) => {
  t.preventDefault();
  tdTap((t.clientX - GX) / S, t.clientY / S);
});
addEventListener("keydown", (t) => tdKey(t));
requestAnimationFrame(loop);
