// 28x_niebo_zwrotnica.js — Little Bean Defense: rysunek zwrotnicy (tdDrawFork, woła tdDynamic w 26c). Działanie – tdForkTurn w 25.
// Położenie strzałki: 1 – droga górą, 0 – dołem (płynnie między nimi)
let dmLeanK = 1;
// Zwrotnica: kamienny medalion wpuszczony w drogę (ta sama rodzina co kręgi pod wieże) ze złotą strzałką, która obraca się w stronę
// otwartej drogi. Obraca się sama po każdej fali (tdForkTurn w 25).
function tdDrawFork() {
  const to = TD.sw ? 0 : 1;
  dmLeanK = CALM ? to : dmLeanK + (to - dmLeanK) * 0.12; // obrót strzałki po przestawieniu
  tdForkRys(TD.L.fork.at[0], TD.L.fork.at[1], dmLeanK);
}
// sam rysunek (także obrazek w Poradniku, 29h); k: 1 – strzałka w górę, 0 – w dół
function tdForkRys(x, y, k) {
  const ring = (r, c, dy) => {
    ctx.fillStyle = c;
    ell(x, y + (dy || 0), r, r * 0.9);
  };
  ring(23, "rgba(104,88,170,.32)", 4);
  ring(22, SKY.stoneD, 2.6);
  ring(22, SKY.roadL);
  ring(20.4, SKY.stone);
  // płytki obręczy
  ctx.strokeStyle = SKY.stoneD;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  for (let i = 0; i < 12; i++) {
    const a = (i + 0.5) * 0.5236;
    ctx.moveTo(x + Math.cos(a) * 16.4, y + Math.sin(a) * 14.8);
    ctx.lineTo(x + Math.cos(a) * 20.4, y + Math.sin(a) * 18.4);
  }
  ctx.stroke();
  ring(16.4, SKY.padD);
  ring(15.4, SKY.pad, 0.8);
  // złoty pierścień
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#FFD968";
  ctx.beginPath();
  ctx.ellipse(x, y + 0.4, 13.4, 12, 0, 0, 6.283);
  ctx.stroke();
  // strzałka-grot z dwoma listkami
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.PI * (1 - k));
  for (const [c, dy] of [
    ["rgba(70,54,140,.45)", 1.4],
    ["#FFD968", 0],
  ]) {
    ctx.fillStyle = c;
    ctx.save();
    ctx.translate(0, dy * (k > 0.5 ? 1 : -1));
    ctx.beginPath();
    for (const [a, b] of [
      [0, -10],
      [8, -1.6],
      [2.8, -2.4],
      [2.8, 8.4],
      [-2.8, 8.4],
      [-2.8, -2.4],
      [-8, -1.6],
    ])
      ctx.lineTo(a, b);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = "#FFF0B4";
  ctx.beginPath();
  for (const [a, b] of [
    [0, -10],
    [0, 8.4],
    [-2.8, 8.4],
    [-2.8, -2.4],
    [-8, -1.6],
  ])
    ctx.lineTo(a, b);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
