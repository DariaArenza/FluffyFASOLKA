// 28z_niebo_znikanie.js — Little Bean Defense: jak znika pokonany stwór (rings k: "pop", dodaje tdHit w 25, rysuje tdDrawShots w 26c).
// Każdy po swojemu: latawiec – kolorowe strzępki, owieczka – obłoczek, ptak – odłamki kryształu, Porywacz – wirek, Duch – mgła i krople,
// wieloryb – burzowa chmura, deszcz i krąg. p – postęp 0…1. Przy CALM tylko blednący obłoczek w miejscu.
const POP_MAX = { lat: 0.5, chm: 0.65, kpt: 0.6, por: 0.6, duch: 0.8, boss: 1.3 };
const popOut = (p) => 1 - (1 - p) * (1 - p); // szybki start, łagodny koniec
function skyPop(g, p) {
  ctx.save();
  ctx.translate(g.x, g.y);
  ctx.scale(g.s, g.s);
  if (CALM) {
    ctx.globalAlpha = 0.8 * (1 - p);
    skyEnPuff(0, 0, g.t0 === "boss" ? 26 : 11, "#FFFFFF", "#D9E6FF");
  } else SKY_POP[g.t0](p, popOut(p), 1 - p);
  ctx.restore();
}
const SKY_POP = {
  lat(p, o, a) {
    const c = ["#FF7F8A", "#FFCB4F", "#4FC3C9", "#FFB3A6", "#A98BEA", "#FF7F8A"];
    ctx.globalAlpha = Math.min(1, 2 * a);
    for (let i = 0; i < 6; i++) {
      const b = i * 1.047 + 0.3,
        d = 5 + 13 * o;
      ctx.save();
      ctx.translate(Math.cos(b) * d, Math.sin(b) * d * 0.8 + 9 * p * p);
      ctx.rotate(5 * p + i);
      ctx.scale(1, Math.cos(9 * p + i)); // strzępek obraca się w locie
      skyEnPoly(c[i], [0, -3.4, 2.4, 0, 0, 3.4, -2.4, 0]);
      ctx.restore();
    }
  },
  chm(p, o, a) {
    ctx.globalAlpha = Math.min(1, 1.6 * a);
    skyEnPuff(0, -7 * o, 10 + 4 * o, "#FFFFFF", "#D8CFF2");
    for (const s of [-1, 1]) skyEnPuff(s * (6 + 13 * o), 2 - 3 * o, 6 * (1 - 0.4 * p), "#FFFFFF", "#D8CFF2");
  },
  kpt(p, o, a) {
    ctx.globalAlpha = Math.min(1, 2 * a);
    for (let i = 0; i < 8; i++) {
      const b = i * 0.785 + 0.2,
        d = 4 + (15 + 5 * (i % 2)) * o,
        l = i % 2 ? 3.6 : 5.4;
      ctx.save();
      ctx.translate(Math.cos(b) * d, Math.sin(b) * d * 0.85 + 8 * p * p);
      ctx.rotate(b + 1.57 + 2 * p);
      skyEnPoly("#4FA8E6", [0, -l, 2, 0, 0, l * 0.7, -2, 0]);
      skyEnPoly("#CDF1FF", [0, -l, 0, l * 0.7, -2, 0]);
      ctx.restore();
    }
    ctx.globalAlpha = 0.7 * a * a;
    ctx.fillStyle = "#FFFFFF";
    circ(0, 0, 4 + 6 * o);
  },
  por(p, o, a) {
    ctx.globalAlpha = Math.min(1, 1.7 * a);
    ctx.lineCap = "round";
    for (let i = 0; i < 3; i++) {
      ctx.strokeStyle = ["#5CCBAA", "#A8ECD4", "#FFFFFF"][i];
      ctx.lineWidth = 3 - 0.6 * i;
      ctx.beginPath();
      for (let k = 0; k <= 14; k++) {
        const b = i * 2.09 + 7 * p + k * 0.16,
          d = (6 + 15 * o) * (0.45 + 0.04 * k);
        ctx.lineTo(Math.cos(b) * d, Math.sin(b) * d * 0.6 - 6 * o);
      }
      ctx.stroke();
    }
  },
  duch(p, o, a) {
    ctx.globalAlpha = 0.9 * a;
    skyEnPuff(0, -12 * o, 13 + 5 * o, "#CDB2FA", "#A77FE8");
    skyEnPuff(-9 - 6 * o, -4 * o, 7, "#E3D3FF", "#C4A5F5");
    skyEnPuff(10 + 6 * o, -7 * o, 6, "#E3D3FF", "#C4A5F5");
    ctx.fillStyle = "#9FD4F5";
    for (let i = 0; i < 5; i++) ell(-10 + i * 5, 6 + 13 * p * p + (i % 2) * 3, 1.2, 2.3);
  },
  boss(p, o, a) {
    ctx.globalAlpha = 0.8 * a;
    ctx.strokeStyle = "#DDEBFF";
    ctx.lineWidth = 5 * a + 0.5;
    ctx.beginPath();
    ctx.ellipse(0, 10, 18 + 52 * o, 8 + 24 * o, 0, 0, 6.283);
    ctx.stroke();
    ctx.globalAlpha = Math.min(1, 1.6 * a);
    ctx.strokeStyle = "#8FC4F2";
    ctx.lineWidth = 1.6;
    ctx.lineCap = "round";
    for (let i = 0; i < 11; i++) {
      const x = -30 + i * 6,
        y = -6 + 32 * ((2 * p + i * 0.37) % 1);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 1, y + 5);
      ctx.stroke();
    }
    skyEnPuff(-20 - 10 * o, -4 - 8 * o, 16, "#8E7CC9", "#5B4A94");
    skyEnPuff(21 + 10 * o, -5 - 8 * o, 15, "#8E7CC9", "#5B4A94");
    skyEnPuff(0, -13 - 12 * o, 24 + 5 * o, "#A898DD", "#6B58A8");
    ctx.globalAlpha = 1;
    if (p < 0.4) (skyBolt(-13, 2, -18, 30, 2.6, 1 - 2 * p, 1), skyBolt(12, 2, 16, 26, 2.2, 1 - 2 * p, 4));
  },
};
