// 30f_welna_owczarnia.js — Little Bean Defense, mapa 3 „Wełniana Dolina”: owczarnia u góry, obok Domku (SKY_DECO.owczarnia, ok. 132 × 122).
// Długi, niski budynek z niebieskim dachem z dzierganych rzędów – celowo inny kształt i kolor niż okrągły Domek z wełny (30b).
const WE_DACH = { n: ["#5F94D0", "#8DBDEE", "#B7DAF8"], k: ["#D3BBA9", "#FBEFDF", "#FFFFFF"] }; // niebieski i kremowy rząd: [cień, oczko, błysk]
// połać z oczek „V”: x0…x1 przy okapie (y1) i węższa o w z każdej strony przy kalenicy (y0)
function weDzianina(x0, x1, y0, y1, w) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x0 + w, y0);
  ctx.lineTo(x1 - w, y0);
  ctx.quadraticCurveTo(x1 - w * 0.35, (y0 + y1) / 2 + 4, x1, y1);
  ctx.lineTo(x0, y1);
  ctx.quadraticCurveTo(x0 + w * 0.35, (y0 + y1) / 2 + 4, x0 + w, y0);
  ctx.closePath();
  ctx.fillStyle = WE_DACH.n[0];
  ctx.fill();
  ctx.clip();
  const n = 7,
    h = (y1 - y0) / n;
  for (let j = 0; j < n; j++) {
    const C = j === 2 || j === 5 ? WE_DACH.k : WE_DACH.n,
      y = y0 + (j + 0.5) * h;
    ctx.fillStyle = C[0];
    ctx.fillRect(x0, y - h / 2, x1 - x0, h + 0.4);
    for (let x = x0 - 2; x < x1 + 6; x += 7)
      for (const m of [-1, 1]) {
        ctx.save();
        ctx.translate(x + m * 1.75, y - 0.2);
        ctx.rotate(-m * 1.02);
        ctx.fillStyle = C[1];
        ell(0, 0, 3.9, 1.75);
        ctx.fillStyle = C[2];
        ell(-0.3, -0.5, 2.1, 0.55);
        ctx.restore();
      }
  }
  const g = ctx.createLinearGradient(x0, 0, x1, 0);
  g.addColorStop(0, "rgba(255,255,255,.2)");
  g.addColorStop(0.5, "rgba(255,255,255,0)");
  g.addColorStop(1, "rgba(66,52,140,.3)");
  ctx.fillStyle = g;
  ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  ctx.restore();
}
// mała owieczka-wiatrowskaz
function weWiatrowskaz(x, y) {
  ozLinia("#C98A5E", 1.8, () => {
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - 13);
    ctx.moveTo(x - 7, y - 6);
    ctx.lineTo(x + 7, y - 6);
  });
  ctx.fillStyle = "#D99A3E";
  for (const a of [-3, 2]) ctx.fillRect(x + a, y - 15, 1.6, 4);
  ctx.fillStyle = "#F2C25A";
  for (const [a, b, r] of [
    [-4, -17, 3.4],
    [0, -19, 4],
    [4, -17, 3.4],
  ])
    circ(x + a, y + b, r);
  ell(x - 8.4, y - 18, 3, 2.3, 0.4);
  ctx.fillStyle = "#FFE3A3";
  circ(x - 1, y - 20.4, 1.7);
}
SKY_DECO.owczarnia = () => {
  // podest i ściana frontowa
  for (const [c, x, y, w, h] of [
    ["#BFAEB2", -66, -8, 134, 15],
    ["#EFE3D2", -66, -11, 132, 14],
    ["#FFFAF0", -63, -11, 126, 8],
  ]) {
    ctx.fillStyle = c;
    rr(x, y, w, h, 6);
    ctx.fill();
  }
  const g = ctx.createLinearGradient(-54, 0, 54, 0);
  g.addColorStop(0, "#FFFAF0");
  g.addColorStop(0.55, "#F6EBDA");
  g.addColorStop(1, "#D8C5BC");
  ctx.fillStyle = g;
  rr(-54, -48, 108, 42, 3);
  ctx.fill();
  for (const [x, y, w] of [
    [-51, -14, 11],
    [-27, -40, 9],
    [-52, -36, 7],
    [42, -13, 10],
    [44, -37, 8],
    [25, -11, 9],
  ]) {
    ctx.fillStyle = "rgba(165,135,140,.34)";
    rr(x, y, w, 5, 2);
    ctx.fill();
    ctx.fillStyle = "#FFF9EF";
    rr(x, y - 0.8, w - 0.6, 4.4, 2);
    ctx.fill();
  }
  // okna po bokach ze skrzynkami kwiatów
  for (const x of [-39, 39]) {
    weOkno(x, -25, 6);
    ctx.fillStyle = "#A65F64";
    rr(x - 9, -16, 18, 5, 2);
    ctx.fill();
    ctx.fillStyle = "#D98A7C";
    rr(x - 9, -16.6, 16.4, 4, 2);
    ctx.fill();
    weKwiat(x - 5.4, -18, 2.8, "#F7A98C");
    weKwiat(x, -19, 3, "#fff");
    weKwiat(x + 5.4, -18, 2.8, "#F7A98C");
  }
  // dach: cień okapu na ścianie, połać, kalenica z włóczki, wieżyczka z wiatrowskazem
  ctx.fillStyle = "rgba(110,70,120,.26)";
  ctx.fillRect(-54, -48, 108, 8);
  weDzianina(-65, 65, -92, -44, 13);
  for (const [c, w, o] of [
    ["#C98A80", 6, 1],
    ["#F8BC9C", 4.4, 0],
    ["#FFE3CF", 1.3, -1.2],
  ])
    ozLinia(c, w, () => {
      ctx.moveTo(-52, -92 + o);
      ctx.lineTo(52, -92 + o);
    });
  for (let i = 0; i <= 16; i++) {
    const x = -64 + i * 8;
    ctx.fillStyle = "#CDB4B4";
    circ(x + 0.5, -42.4, 4);
    ctx.fillStyle = i % 2 ? "#BFDEFA" : "#FFFAF0";
    circ(x, -44, 4);
    ctx.fillStyle = "rgba(255,255,255,.6)";
    circ(x - 1.1, -45.2, 1.6);
  }
  weWiatrowskaz(34, -94);
  // środkowy szczyt nad wrotami
  ctx.fillStyle = "rgba(66,52,140,.3)";
  ctx.beginPath();
  ctx.moveTo(-23, -46);
  ctx.lineTo(4, -84);
  ctx.lineTo(33, -46);
  ctx.fill();
  const s = ctx.createLinearGradient(-24, 0, 24, 0);
  s.addColorStop(0, "#FFFCF5");
  s.addColorStop(0.6, "#FAF0E1");
  s.addColorStop(1, "#E3D2C6");
  ctx.fillStyle = s;
  ctx.beginPath();
  ctx.moveTo(-23, -4);
  ctx.lineTo(-23, -56);
  ctx.lineTo(0, -84);
  ctx.lineTo(23, -56);
  ctx.lineTo(23, -4);
  ctx.closePath();
  ctx.fill();
  weOkno(0, -59, 5.6);
  for (const [c, w, o] of [
    ["#B96C68", 8, 1.8],
    ["#EC9A80", 6.6, 0],
    ["#FFDCC2", 1.6, -1.6],
  ])
    ozLinia(c, w, () => {
      ctx.moveTo(-28, -51 + o);
      ctx.lineTo(0, -86 + o);
      ctx.lineTo(28, -51 + o);
    });
  for (let i = 1; i < 6; i++)
    for (const m of [-1, 1])
      ozLinia("#C96F66", 1.1, () => {
        const x = m * (28 - i * 4.8),
          y = -51 - i * 6;
        ctx.moveTo(x - 2.2, y + m * 2.2);
        ctx.lineTo(x + 2.2, y - m * 1.4);
      });
  wePompon(0, -90, 6, WE_POM.k);
  // wrota z desek w kremowej ościeżnicy, z sercem
  const luk = (w, h, c) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(-w, -4);
    ctx.lineTo(-w, -h + 9);
    ctx.quadraticCurveTo(-w, -h, 0, -h);
    ctx.quadraticCurveTo(w, -h, w, -h + 9);
    ctx.lineTo(w, -4);
    ctx.closePath();
    ctx.fill();
  };
  luk(18, 46, "#B98A84");
  luk(17, 45, "#FFFAF0");
  luk(14, 42, "#7D4C6C");
  luk(13.2, 41, "#B96C78");
  ctx.fillStyle = "#D08A8C";
  for (const x of [-12, -5.8, 1.2, 7.4]) {
    rr(x, -37, 4.4, 32, 1.4);
    ctx.fill();
  }
  for (const m of [-1, 1])
    ozLinia("#FFE9D8", 2.2, () => {
      ctx.moveTo(m * 2.2, -7);
      ctx.lineTo(m * 11.6, -20);
    });
  ozLinia("#7D4C6C", 1.2, () => {
    ctx.moveTo(0, -41);
    ctx.lineTo(0, -5);
  });
  ctx.fillStyle = "#FFFAF0";
  ctx.beginPath();
  ctx.moveTo(0, -24);
  ctx.bezierCurveTo(-8, -30, -5, -36, 0, -32);
  ctx.bezierCurveTo(5, -36, 8, -30, 0, -24);
  ctx.fill();
  // próg i kosz z kłębkami na rogu podestu
  ctx.fillStyle = "#CBB9B4";
  ell(1, 0.6, 20, 4.6);
  ctx.fillStyle = "#FFFAF0";
  ell(0, -1, 19.4, 4.2);
  ctx.translate(-16, 2);
  for (const [x, y, r, C] of [
    [-44, -8, 5, WE_KOR],
    [-36, -8.6, 5.4, WE_LIL],
    [-40, -12, 5, ["#D3BBA9", "#F6E6D4", "#FFF6EA", "#FFFFFF"]],
  ]) {
    ctx.fillStyle = C[1];
    circ(x, y, r);
    for (const o of [-0.5, 0, 0.5])
      ozLinia(o ? C[0] : C[3], 1, () => {
        ctx.moveTo(x - r * 0.75, y + o * r + 1);
        ctx.quadraticCurveTo(x, y + o * r - 2.4, x + r * 0.75, y + o * r + 1);
      });
  }
  ctx.fillStyle = "#A9786A";
  ctx.beginPath();
  ctx.moveTo(-51, -7);
  ctx.lineTo(-29, -7);
  ctx.lineTo(-32, 4);
  ctx.quadraticCurveTo(-40, 6.4, -48, 4);
  ctx.fill();
  ctx.fillStyle = "#E3B58C";
  ctx.beginPath();
  ctx.moveTo(-51, -7.6);
  ctx.lineTo(-31, -7.6);
  ctx.lineTo(-34, 3);
  ctx.quadraticCurveTo(-41, 5, -48, 3);
  ctx.fill();
  for (const y of [-4.6, -1])
    ozLinia("#F8DBB4", 1.3, () => {
      ctx.moveTo(-48.6, y);
      ctx.lineTo(-33, y);
    });
};
DM_SH.owczarnia = 26;
