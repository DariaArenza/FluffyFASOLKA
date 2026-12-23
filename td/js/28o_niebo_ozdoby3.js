// 28o_niebo_ozdoby3.js — Little Bean Defense, mapa 2: ozdoby urozmaicające dmuchawce (dalszy ciąg 28m): drzewo wygięte wiatrem dmTree, krzak dmBush,
// niebieskie dzwonki dmBells, koralowe maki dmPoppy, lampa z puchu dmLamp, dzwonki wietrzne dmChime, głazy dmRocks, koszyk niesiony przez nasionka dmBasket.
const DN = {
  leaf: "#5FA596", leafL: "#7FBFA8", leafLL: "#A5D8BC", leafD: "#467F7E", bark: "#9C7F92", barkL: "#B99CAA", barkD: "#7E6479",
  bell: "#7F9BE8", bellL: "#A9BFF7", bellD: "#6079CC", pop: "#F58F72", popL: "#FFB596", popD: "#DB6E5C",
  rock: "#A9A3D2", rockL: "#CBC6E8", rockD: "#8780B8", wood: "#C49A74", woodL: "#DDB88F", woodD: "#A07853",
};
function dnBlossom(x, y, r, c, cc) {
  ctx.fillStyle = c;
  for (let i = 0; i < 5; i++) circ(x + Math.cos(i * 1.257 - 1.57) * r * 0.62, y + Math.sin(i * 1.257 - 1.57) * r * 0.62, r * 0.52);
  ctx.fillStyle = cc;
  circ(x, y, r * 0.36);
}
function dmTree() {
  // pień wygięty w stronę wiatru (w lewo)
  dmPoly([[-7, 0], [-1, -4], [1, -22], [-6, -42], [-2, -44], [7, -24], [7, -4], [13, 0]], DN.barkD);
  dmPoly([[-7, 0], [-1, -4], [1, -22], [-6, -42], [-3.5, -43], [4, -24], [4, -3], [8, 0]], DN.bark);
  dmLine([1, -4, 4, -22, -3, -40], DN.barkL, 1.4);
  dmLine([5, -24, 12, -32, 17, -42], DN.barkD, 3);
  skyDecBlob([[-30, -50, 11], [-19, -61, 14], [-3, -68, 15], [13, -62, 13], [22, -50, 11], [8, -49, 13], [-10, -49, 14], [-40, -45, 6.5]], DN.leafD, DN.leaf, DN.leafL, DN.leafLL, 3.4);
  for (const [x, y, r] of [[-28, -54, 3.4], [-14, -66, 3.8], [2, -58, 3.4], [15, -64, 3.4], [21, -49, 3], [-9, -46, 3.2], [6, -74, 2.8], [-38, -46, 2.4]]) dnBlossom(x, y, r, DM.puffL, DM.core);
  dmLeaf(-3, 1, Math.PI + 0.1, 11, 3, -1); dmLeaf(9, 1, -0.1, 11, 3, 1);
}
function dmBush() {
  skyDecBlob([[-15, -7, 8], [-6, -14, 9.5], [6, -13, 9], [15, -7, 8], [0, -6, 9]], DN.leafD, DN.leaf, DN.leafL, DN.leafLL, 2);
  for (const [x, y, r] of [[-14, -9, 2.8], [-5, -17, 3], [6, -10, 3], [13, -13, 2.6], [-3, -6, 2.6]]) dnBlossom(x, y, r, DM.puffL, DM.core);
}
function dnBell(x, y, s, a) {
  dmIn(x, y, s, a, () => {
    ctx.fillStyle = DN.bellD;
    ctx.beginPath(); ctx.moveTo(-1.6, 0); ctx.quadraticCurveTo(-4, 3, -4.8, 9); ctx.lineTo(-2.4, 7.8); ctx.lineTo(0, 9.8); ctx.lineTo(2.4, 7.8); ctx.lineTo(4.8, 9); ctx.quadraticCurveTo(4, 3, 1.6, 0); ctx.fill();
    ctx.fillStyle = DN.bell;
    ctx.beginPath(); ctx.moveTo(-1.6, 0); ctx.quadraticCurveTo(-4, 3, -4.8, 9); ctx.lineTo(-2.4, 7.8); ctx.lineTo(0, 9.8); ctx.lineTo(1.4, 8.4); ctx.quadraticCurveTo(2, 3, 0.8, 0); ctx.fill();
    ctx.fillStyle = DN.bellL; ell(-2, 4.6, 0.9, 2.7);
    ctx.fillStyle = DM.stemD; ell(0, 0, 2.2, 1.4);
  });
}
function dmBells() {
  for (const [hx, hy, c] of [[-20, -11, DM.stemD], [21, -12, DM.stem], [-12, -20, DM.stem], [12, -21, DM.stemD], [2, -17, DM.stemL]]) dmBlade(0, 0, hx, hy, 2.2, c);
  for (const [d, h, w] of [[-1, 40, 19], [1, 47, 20], [-1, 26, 24]]) {
    dmLine([d * 2, 0, d * 2, -h * 1.15, d * w, -h], DM.stemD, 1.7);
    for (const [t, s] of [[1, 1], [0.8, 0.95], [0.6, 0.8]]) dnBell(dmQ(d * 2, d * 2, d * w, t), dmQ(0, -h * 1.15, -h, t), s, -d * 0.16);
  }
}
function dmPoppy() {
  for (const [hx, hy, c] of [[-17, -9, DM.stemD], [18, -8, DM.stem], [-7, -15, DM.stem], [8, -16, DM.stemL]]) dmBlade(0, 0, hx, hy, 2, c);
  for (const [x, y, r] of [[-13, -21, 6.4], [2, -32, 7.6], [15, -20, 6.6], [2, -13, 5.6]]) {
    dmStem([x * 0.15, 0, x * 0.3, y * 0.6, x, y], 1.6);
    ctx.fillStyle = DN.popD; ell(x + 0.4, y + 0.8, r, r * 0.82);
    ctx.fillStyle = DN.pop; ell(x - r * 0.42, y - 0.4, r * 0.62, r * 0.7); ell(x + r * 0.42, y - 0.2, r * 0.6, r * 0.68); ell(x, y - r * 0.32, r * 0.7, r * 0.55);
    ctx.fillStyle = DN.popL; ell(x - r * 0.36, y - r * 0.36, r * 0.4, r * 0.34); ell(x, y + r * 0.3, r * 0.62, r * 0.4);
    ctx.fillStyle = "#6D5A86"; circ(x, y, r * 0.25);
    ctx.fillStyle = DM.goldL; for (let i = 0; i < 6; i++) circ(x + Math.cos(i * 1.05) * r * 0.4, y + Math.sin(i * 1.05) * r * 0.32, r * 0.075);
  }
}
function dmLamp() {
  const g = ctx.createRadialGradient(-13, -52, 2, -13, -52, 22);
  g.addColorStop(0, "rgba(255,226,140,.6)"); g.addColorStop(1, "rgba(255,226,140,0)");
  ctx.fillStyle = g; circ(-13, -52, 22);
  dmRect(-1.8, -64, 5, 64, 1.5, DN.woodD); dmRect(-1.8, -64, 3.4, 64, 1.5, DN.wood); dmRect(-1.2, -62, 1, 58, 0.5, DN.woodL);
  dmLine([1, -58, 0, -72, -13, -69], DN.woodD, 3.4); dmLine([0.4, -58.6, -0.4, -72, -13, -69.6], DN.wood, 2);
  dmLine([-13, -69, -13, -66, -13, -62], DM.coreD, 1);
  dmHead(-13, -52, 9.5); dmRect(-16, -63.4, 6, 2.6, 1, DM.gold);
  ctx.fillStyle = DN.rockD; ell(1, 0, 8, 3.4); ctx.fillStyle = DN.rock; ell(0.4, -0.8, 7.6, 3); ctx.fillStyle = DN.rockL; ell(-1.6, -1.6, 4, 1.3);
  dmLeaf(-3, 1, Math.PI + 0.1, 9, 2.6, -1); dmLeaf(5, 1, -0.1, 9, 2.6, 1);
}
function dmChime() {
  for (const q of [-17, 17]) { dmRect(q - 2, -50, 4.4, 50, 1.4, DN.woodD); dmRect(q - 2, -50, 3, 50, 1.4, DN.wood); dmRect(q - 1.4, -48, 0.9, 44, 0.4, DN.woodL); }
  dmPoly([[-25, -53], [0, -60], [25, -53], [23, -48], [0, -54.6], [-23, -48]], DN.woodD);
  dmPoly([[-25, -53], [0, -60], [25, -53], [24, -51], [0, -57], [-24, -51]], DN.woodL);
  [[-11, 17], [-5.5, 23], [0, 27], [5.5, 22], [11, 16]].forEach(([x, l], i) => {
    ctx.fillStyle = "#8D7FB8"; ctx.fillRect(x - 0.35, -54, 0.7, 9);
    dmRect(x - 1.7, -46, 3.6, l, 1.6, ["#6FA9D6", "#8780B8", "#6FA9D6", "#8780B8", "#6FA9D6"][i]);
    dmRect(x - 1.7, -46, 2.2, l, 1.1, ["#A8D6F2", "#BDB6E4", "#A8D6F2", "#BDB6E4", "#A8D6F2"][i]);
  });
  dmGold(0, -57, 5, 0.9, 0);
  dmLeaf(-18, 1, Math.PI + 0.2, 9, 2.6, -1); dmLeaf(18, 1, -0.2, 9, 2.6, 1);
}
function dmRocks() {
  const R = (x, y, w, h) => {
    dmPoly([[x - w, y], [x - w * 0.86, y - h * 0.55], [x - w * 0.3, y - h], [x + w * 0.45, y - h * 0.88], [x + w, y - h * 0.35], [x + w * 0.9, y + h * 0.1], [x - w * 0.7, y + h * 0.14]], DN.rockD);
    dmPoly([[x - w, y], [x - w * 0.86, y - h * 0.55], [x - w * 0.3, y - h], [x + w * 0.45, y - h * 0.88], [x + w * 0.35, y - h * 0.4], [x + w * 0.1, y + h * 0.12], [x - w * 0.7, y + h * 0.14]], DN.rock);
    dmPoly([[x - w * 0.86, y - h * 0.55], [x - w * 0.3, y - h], [x + w * 0.45, y - h * 0.88], [x + w * 0.3, y - h * 0.5], [x - w * 0.4, y - h * 0.42]], DN.rockL);
  };
  R(4, 0, 13, 17); R(-13, 1, 8, 9); R(16, 2, 5.5, 5.5);
  ctx.fillStyle = DN.leaf; ell(-1, -15.6, 6, 2.2); circ(-5, -13.6, 1.8); circ(2, -13.8, 1.6); ctx.fillStyle = DN.leafL; ell(-2, -16.3, 3.8, 1.2);
  dnBlossom(-6, 2, 2.6, DM.puffL, DM.core); dnBlossom(9, 3, 2.4, DM.puffL, DM.core);
  dmLeaf(-19, 2, Math.PI + 0.3, 8, 2.4, -1); dmLeaf(20, 2, -0.3, 8, 2.4, 1);
}
function dmBasket() {
  for (const [x, y, a] of [[-15, -52, -0.3], [15, -53, 0.3], [0, -62, 0]]) { dmLine([x * 0.4, -13, x * 0.7, -30, x, y + 8], DM.puffM, 0.9); dmSeed(x, y, 1.45, a); }
  dmLine([-10, -11, 0, -23, 10, -11], DN.woodD, 1.8);
  dnBell(-4, -20, 0.01, 0);
  dmGold(-5, -14, 5, 0.85, -0.2); dmGold(5, -14.5, 5, 0.85, 0.2); dnBlossom(0, -17, 3.6, DN.bellL, DM.puffL); dmLeaf(-6, -12, 2.8, 9, 2.6, 1); dmLeaf(6, -12, 0.3, 9, 2.6, 1);
  dmPoly([[-12, -12], [12, -12], [8.6, 3], [-8.6, 3]], DN.woodD); dmPoly([[-12, -12], [6, -12], [4, 3], [-8.6, 3]], DN.wood);
  ctx.fillStyle = DN.woodL; for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) ctx.fillRect(-9.4 + j + i * 4.8 + (j % 2) * 1.2, -8 + j * 3.6, 3, 1.5);
  dmRect(-13, -13.4, 26, 3.4, 1.6, DN.woodL); dmRect(-13, -11.2, 26, 1.2, 0.6, DN.woodD);
}
Object.assign(SKY_DECO, { dmTree, dmBush, dmBells, dmPoppy, dmLamp, dmChime, dmRocks, dmBasket });
Object.assign(DM_SH, { dmTree: 20, dmBush: 20, dmBells: 14, dmPoppy: 14, dmLamp: 10, dmChime: 24, dmRocks: 22 });
Object.assign(DM_BOX, { dmTree: [-54, -92, 44, 12], dmBells: [-36, -62, 36, 8], dmPoppy: [-26, -46, 28, 8], dmBasket: [-36, -84, 36, 8], dmLamp: [-36, -76, 14, 8] });
