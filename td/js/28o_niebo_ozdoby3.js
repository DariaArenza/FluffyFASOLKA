// 28o_niebo_ozdoby3.js — Little Bean Defense, mapa 2: paleta roślin DN (barwy stylu podmienia tpUstaw, 28q), kwiatek dnBlossom i drzewo wygięte wiatrem dmTree.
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
SKY_DECO.dmTree = dmTree;
