// 28o_niebo_ozdoby3.js — Little Bean Defense, mapa 2: paleta roślin DN (barwy stylu podmienia tpUstaw, 28q) i kwiatek dnBlossom.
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
