// 28y_niebo_zwierzaki.js — Little Bean Defense, mapy 3/4: drobne życie na planszy – motyle (mapa 1) i ważka nad kaskadą (mapa 2).
// Rozstawienie: pole zycie układu mapy – [rodzaj, x, y (środek krążenia, nad kwiatami, z dala od drogi), rx, ry, barwa]. Przy CALM siedzą w miejscu.
const ZW_MOTYL = [
  ["#F7A98A", "#FFD9C2", "#C96F58"],
  ["#FFF3DC", "#FFFFFF", "#DDB98E"],
  ["#FFC95E", "#FFE7A8", "#D9923A"],
];
function zwMotyl(t, k) {
  const [c, l, d] = ZW_MOTYL[k % 3],
    f = 0.35 + 0.65 * Math.abs(Math.sin(t * 7 + k * 2)); // f – rozłożenie skrzydeł
  for (const s of [-1, 1]) {
    ctx.save();
    ctx.scale(s * f, 1);
    ctx.fillStyle = d;
    ctx.beginPath();
    ctx.ellipse(3.9, -2.2, 4.3, 3.3, -0.6, 0, 6.283);
    ctx.ellipse(3, 2.6, 2.9, 2.5, 0.6, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(3.6, -2.1, 3.5, 2.6, -0.6, 0, 6.283);
    ctx.ellipse(2.8, 2.4, 2.2, 1.9, 0.6, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = l;
    ell(3.5, -2.4, 1.6, 1.1);
    ell(2.7, 2.5, 1, 0.8);
    ctx.restore();
  }
  ctx.fillStyle = "#6B4A4E";
  ell(0, 0.2, 0.8, 3.6);
  ctx.strokeStyle = "#6B4A4E";
  ctx.lineWidth = 0.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, -3);
  ctx.lineTo(-1.8, -5.6);
  ctx.moveTo(0, -3);
  ctx.lineTo(1.8, -5.6);
  ctx.stroke();
}
function zwWazka(t) {
  const f = 0.75 + 0.25 * Math.sin(t * 24);
  for (const [a, l, al] of [
    [-1.05, 9, 0.8],
    [-0.55, 8, 0.65],
  ])
    for (const s of [-1, 1]) {
      ctx.save();
      ctx.translate(1.5, 0);
      ctx.scale(1, s * f);
      ctx.rotate(-1.57 - a * 0.35);
      ctx.fillStyle = `rgba(236,250,255,${al})`;
      ell(l / 2, 0, l / 2, 1.7);
      ctx.fillStyle = "rgba(150,205,238,.7)";
      ell(l * 0.45, 0.5, l * 0.3, 0.5);
      ctx.restore();
    }
  ctx.lineCap = "round";
  ctx.strokeStyle = "#2E8FA0";
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.moveTo(1, 0);
  ctx.lineTo(-10, 0.8);
  ctx.stroke();
  ctx.strokeStyle = "#7FE0DC";
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(0, -0.4);
  ctx.lineTo(-9, 0.3);
  ctx.stroke();
  ctx.fillStyle = "#2E8FA0";
  ell(1.8, 0, 2.6, 1.8);
  ctx.fillStyle = "#F58FB6";
  circ(4.6, -1, 1.3);
  circ(4.6, 1, 1.3);
}
// woła skyTopDyn (28u) po ozdobach, przed wieżami i stworami
function skyZycie(t) {
  (TP.zycie || []).forEach(([rodzaj, x, y, rx, ry, k], i) => {
    const pos = (q) => [x + rx * Math.sin(0.45 * q + i * 2.1), y + ry * Math.sin(0.9 * q + i) + (CALM ? 0 : 1.6 * Math.sin(3.1 * q))],
      [px, py] = pos(t),
      [nx] = pos(t + 0.1),
      lewo = nx < px;
    ctx.fillStyle = TS.sh;
    ell(px + 4, py + 15, 4, 1.5); // cień na ziemi – owad jest w powietrzu
    ctx.save();
    ctx.translate(px, py);
    if (rodzaj === "wazka") (ctx.scale(lewo ? -1.15 : 1.15, 1.15), zwWazka(t));
    else (ctx.rotate(CALM ? 0.2 : (lewo ? -0.35 : 0.35) + 0.15 * Math.sin(2 * t + i)), zwMotyl(CALM ? 0.2 : t, k || 0));
    ctx.restore();
  });
}
