// 02_karty.js — gwiazdka z js/52_karty_etapow.js Fasolki (dawne karty wyboru mapy zastąpił ekran krainy, 31c; są w historii gita)
function stStar(x, y, r) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -1.57 + (i * Math.PI) / 5,
      d = i % 2 ? 0.45 * r : r;
    ctx.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
  }
  ctx.closePath();
  ctx.fill();
}
