// 49a_kawa_ozdoby.js — Kraina kawy: drobne kształty i rekwizyty na wyspach (kwProp): ziarno kawy (kwBean), liść, kwiat kawowca,
// owoce, krzew kawowca, latarnia, proporzec, filiżanka, kawiarka (moka), młynek, worek ziaren, ser, kryształ, rurki waflowe,
// kostki cukru, zębatka. Wszystko bez konturów: płaskie plamy z cieniem i jasnym refleksem.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).

// ziarno kawy: owal z wygiętą bruzdą (rot – obrót, s – skala)
function kwBean(x, y, s, rot, c, cD, hl) {
  (ctx.save(), ctx.translate(x, y), ctx.rotate(rot || 0), ctx.scale(s, s));
  ((ctx.fillStyle = c || "#8C5638"), ell(0, 0, 9, 12.5));
  ((ctx.fillStyle = cD || "#6A3C27"), ctx.beginPath(), ctx.ellipse(0, 0, 9, 12.5, 0, -1.2, 1.9), ctx.lineTo(0, 0), ctx.closePath(), ctx.globalAlpha *= 0.45, ctx.fill(), (ctx.globalAlpha /= 0.45));
  ((ctx.strokeStyle = cD || "#5A3020"), (ctx.lineWidth = 2.4), (ctx.lineCap = "round"), ctx.beginPath(), ctx.moveTo(0, -10), ctx.bezierCurveTo(4, -4, -4, 4, 0, 10), ctx.stroke());
  hl !== 0 && ((ctx.fillStyle = "rgba(255,255,255,.32)"), ell(-4, -5, 2.4, 4, -0.3));
  ctx.restore();
}
function kwLeaf(x, y, s, rot, c) {
  (ctx.save(), ctx.translate(x, y), ctx.rotate(rot));
  ((ctx.fillStyle = c), ctx.beginPath(), ctx.moveTo(0, 0), ctx.quadraticCurveTo(s * 0.9, -s * 0.55, s * 2, 0), ctx.quadraticCurveTo(s * 0.9, s * 0.55, 0, 0), ctx.fill());
  ((ctx.fillStyle = "rgba(255,255,255,.18)"), ctx.beginPath(), ctx.moveTo(0, 0), ctx.quadraticCurveTo(s * 0.9, -s * 0.55, s * 2, 0), ctx.quadraticCurveTo(s, -s * 0.1, 0, 0), ctx.fill());
  ctx.restore();
}
// kwiat kawowca: pięć białych płatków i żółty środek
function kwFlower(x, y, r) {
  ctx.fillStyle = KWC.flower;
  for (let i = 0; i < 5; i++) {
    const a = (i * 6.283) / 5 - 1.57;
    ell(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.55, r * 0.36, a);
  }
  ((ctx.fillStyle = "#F7E2B8"), circ(x, y, r * 0.38), (ctx.fillStyle = "#F2B93C"), circ(x, y, r * 0.22));
}
// kiść czerwonych owoców kawowca
function kwCherries(x, y, s) {
  for (const [dx, dy] of [[-4, 0], [4, -1], [0, -6], [-1, 5], [6, 5]]) {
    ((ctx.fillStyle = "#C5364A"), circ(x + dx * s, y + dy * s + 0.8, 4.2 * s));
    ((ctx.fillStyle = KWC.cherry), circ(x + dx * s, y + dy * s, 4 * s));
    ((ctx.fillStyle = "rgba(255,255,255,.6)"), circ(x + dx * s - 1.3 * s, y + dy * s - 1.4 * s, 1.2 * s));
  }
}
function kwProp(k, x, y, r, side) {
  const s = 0.85 + 0.3 * r();
  switch (k) {
    case "bush":
      return kwBush(x, y, s, r);
    case "lantern":
      return kwLanternPost(x, y, s);
    case "banner":
      return kwBannerPost(x, y, s, r);
    case "cup":
      return kwCupProp(x, y, s * 0.9);
    case "moka":
      return kwMoka(x, y, s * 0.85);
    case "grinder":
      return kwGrinder(x, y, s * 0.85);
    case "sack":
      return kwSack(x, y, s * 0.85);
    case "cheese":
      return (ctx.save(), ctx.translate(x - 12, y - 10), drawCheese(0, 0, 0.8 * s), ctx.restore());
    case "crystal":
      return kwCrystal(x, y, s, r() < 0.5 ? "#9FD8F8" : "#C9A6F5");
    case "wafers":
      return kwWafers(x, y, s);
    case "sugar":
      return kwSugar(x, y, s);
    case "gear":
      return kwGear(x, y - 16 * s, 14 * s, "#B98A6A", "#8E6450");
  }
}
// krzew kawowca: liście w kilku odcieniach, owoce i białe kwiatki
function kwBush(x, y, s, r) {
  const leaves = 9;
  for (let i = 0; i < leaves; i++) {
    const a = -Math.PI + (Math.PI * i) / (leaves - 1) + 0.2 * (r() - 0.5),
      L = (12 + 6 * r()) * s;
    kwLeaf(x + Math.cos(a) * 4 * s, y - 10 * s + Math.sin(a) * 6 * s, L / 2, a, i % 3 ? KWC.leaf : KWC.leafD);
  }
  ((ctx.fillStyle = KWC.leafD), ell(x, y - 8 * s, 14 * s, 9 * s));
  ((ctx.fillStyle = KWC.leaf), ell(x - 2 * s, y - 11 * s, 11 * s, 7 * s));
  kwCherries(x + 5 * s, y - 12 * s, 0.75 * s);
  kwFlower(x - 8 * s, y - 16 * s, 4.6 * s);
  r() < 0.6 && kwFlower(x + 12 * s, y - 6 * s, 3.6 * s);
}
function kwLanternPost(x, y, s) {
  const h = 46 * s,
    lit = CALM ? 0.8 : 0.75 + 0.25 * Math.sin(T * 2.3 + x);
  ((ctx.fillStyle = "#7A4E3A"), rr(x - 2 * s, y - h, 4 * s, h, 2), ctx.fill());
  (rr(x - 2 * s, y - h, 16 * s, 3.4 * s, 1.5), ctx.fill());
  const lx = x + 12 * s,
    ly = y - h + 16 * s;
  ((ctx.fillStyle = `rgba(255,214,120,${0.22 * lit})`), circ(lx, ly, 18 * s));
  ((ctx.fillStyle = "#5E3A2C"), rr(lx - 6 * s, ly - 11 * s, 12 * s, 4 * s, 2), ctx.fill(), rr(lx - 5 * s, ly + 6 * s, 10 * s, 3.4 * s, 1.5), ctx.fill());
  ((ctx.fillStyle = `rgba(255,${200 + 30 * lit},${120 + 40 * lit},1)`), rr(lx - 4.6 * s, ly - 7.5 * s, 9.2 * s, 14 * s, 3), ctx.fill());
  ((ctx.fillStyle = "#FFF6D8"), ell(lx, ly, 2 * s, 3.4 * s));
  ((ctx.strokeStyle = "#5E3A2C"), (ctx.lineWidth = 1.2), ctx.beginPath(), ctx.moveTo(lx, ly - 13 * s), ctx.lineTo(lx, ly - 7.5 * s), ctx.stroke());
}
function kwBannerPost(x, y, s, r) {
  const h = 50 * s,
    cols = ["#E0708C", "#C9787A", "#9D7EE2"],
    c = cols[Math.floor(r() * 3)];
  ((ctx.fillStyle = "#7A4E3A"), rr(x - 2 * s, y - h, 4 * s, h, 2), ctx.fill(), rr(x - 2 * s, y - h, 20 * s, 3 * s, 1.5), ctx.fill());
  const bx = x + 4 * s,
    by = y - h + 3 * s,
    wv = CALM ? 0 : 1.5 * Math.sin(T * 2 + x);
  ((ctx.fillStyle = c), ctx.beginPath(), ctx.moveTo(bx, by), ctx.lineTo(bx + 15 * s, by), ctx.lineTo(bx + 15 * s + wv, by + 24 * s), ctx.lineTo(bx + 7.5 * s + wv, by + 19 * s), ctx.lineTo(bx + wv, by + 24 * s), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "rgba(255,255,255,.18)"), rr(bx, by, 4 * s, 20 * s, 1.5), ctx.fill());
  // filiżanka na proporcu
  ((ctx.fillStyle = "#FFF4E6"), rr(bx + 3.6 * s + wv / 2, by + 7 * s, 7.6 * s, 6 * s, 2.4), ctx.fill());
  ((ctx.strokeStyle = "#FFF4E6"), (ctx.lineWidth = 1.3 * s), ctx.beginPath(), ctx.arc(bx + 11.6 * s + wv / 2, by + 9.6 * s, 2 * s, -1.4, 1.4), ctx.stroke());
}
// filiżanka na spodku z latte art i parą
function kwCupProp(x, y, s) {
  ((ctx.fillStyle = "#E7D3C4"), ell(x, y - 2 * s, 17 * s, 4 * s));
  ((ctx.fillStyle = "#FFF6EE"), ell(x, y - 3.4 * s, 16 * s, 3.6 * s));
  ((ctx.fillStyle = "#F1DFD2"), ctx.beginPath(), ctx.moveTo(x - 12 * s, y - 20 * s), ctx.lineTo(x + 12 * s, y - 20 * s), ctx.quadraticCurveTo(x + 11 * s, y - 4 * s, x, y - 4 * s), ctx.quadraticCurveTo(x - 11 * s, y - 4 * s, x - 12 * s, y - 20 * s), ctx.fill());
  ((ctx.fillStyle = "#FFFAF4"), ctx.beginPath(), ctx.moveTo(x - 12 * s, y - 20 * s), ctx.lineTo(x + 3 * s, y - 20 * s), ctx.quadraticCurveTo(x + 2 * s, y - 5 * s, x - 2 * s, y - 4.4 * s), ctx.quadraticCurveTo(x - 11 * s, y - 5 * s, x - 12 * s, y - 20 * s), ctx.fill());
  ((ctx.strokeStyle = "#F1DFD2"), (ctx.lineWidth = 2.6 * s), ctx.beginPath(), ctx.arc(x + 13 * s, y - 14 * s, 4 * s, -1.3, 1.5), ctx.stroke());
  ((ctx.fillStyle = "#B9774E"), ell(x, y - 20 * s, 12 * s, 3 * s));
  ((ctx.fillStyle = "#F7E7D4"), ell(x, y - 20 * s, 4.6 * s, 1.6 * s), ell(x - 2 * s, y - 20.6 * s, 2 * s, 1 * s));
  kwSteam(x, y - 24 * s, s);
}
function kwSteam(x, y, s) {
  const t = CALM ? 0 : T;
  ctx.strokeStyle = "rgba(255,255,255,.55)";
  ((ctx.lineWidth = 2.2 * s), (ctx.lineCap = "round"), ctx.beginPath());
  for (let i = 0; i <= 8; i++) {
    const yy = y - i * 2.4 * s,
      xx = x + 3 * s * Math.sin(i * 0.8 - t * 3);
    i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy);
  }
  ctx.stroke();
}
// kawiarka (moka): ośmiokątny dzbanek w kolorze lawendowego srebra
function kwMoka(x, y, s) {
  const c = "#B9B2D6",
    cD = "#8F88B4",
    cL = "#DCD7F0";
  ((ctx.fillStyle = cD), ctx.beginPath(), ctx.moveTo(x - 10 * s, y), ctx.lineTo(x + 10 * s, y), ctx.lineTo(x + 7 * s, y - 15 * s), ctx.lineTo(x - 7 * s, y - 15 * s), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = c), ctx.beginPath(), ctx.moveTo(x - 10 * s, y), ctx.lineTo(x + 1 * s, y), ctx.lineTo(x, y - 15 * s), ctx.lineTo(x - 7 * s, y - 15 * s), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "#5E5478"), rr(x - 8 * s, y - 17 * s, 16 * s, 3 * s, 1), ctx.fill());
  ((ctx.fillStyle = cD), ctx.beginPath(), ctx.moveTo(x - 7 * s, y - 17 * s), ctx.lineTo(x + 7 * s, y - 17 * s), ctx.lineTo(x + 10 * s, y - 32 * s), ctx.lineTo(x - 10 * s, y - 32 * s), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = cL), ctx.beginPath(), ctx.moveTo(x - 7 * s, y - 17 * s), ctx.lineTo(x - 1 * s, y - 17 * s), ctx.lineTo(x - 2 * s, y - 32 * s), ctx.lineTo(x - 10 * s, y - 32 * s), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = c), ctx.beginPath(), ctx.moveTo(x - 10 * s, y - 32 * s), ctx.lineTo(x + 10 * s, y - 32 * s), ctx.lineTo(x + 4 * s, y - 38 * s), ctx.lineTo(x - 4 * s, y - 38 * s), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "#3E3650"), circ(x, y - 39 * s, 2.2 * s));
  ((ctx.fillStyle = cD), ctx.beginPath(), ctx.moveTo(x - 10 * s, y - 31 * s), ctx.lineTo(x - 16 * s, y - 33 * s), ctx.lineTo(x - 10 * s, y - 27 * s), ctx.fill());
  ((ctx.strokeStyle = "#3E3650"), (ctx.lineWidth = 3 * s), (ctx.lineCap = "round"), ctx.beginPath(), ctx.moveTo(x + 10 * s, y - 29 * s), ctx.quadraticCurveTo(x + 17 * s, y - 26 * s, x + 12 * s, y - 19 * s), ctx.stroke());
}
// drewniany młynek z szufladką, miseczką ziaren i korbką
function kwGrinder(x, y, s) {
  const w = "#A8704C",
    wD = "#875536",
    wL = "#C48C62";
  ((ctx.fillStyle = wD), rr(x - 12 * s, y - 20 * s, 24 * s, 20 * s, 3), ctx.fill());
  ((ctx.fillStyle = w), rr(x - 12 * s, y - 20 * s, 18 * s, 20 * s, 3), ctx.fill());
  ((ctx.fillStyle = wL), rr(x - 7 * s, y - 11 * s, 12 * s, 6 * s, 2), ctx.fill());
  ((ctx.fillStyle = "#6B3F2C"), circ(x - 1 * s, y - 8 * s, 1.4 * s));
  ((ctx.fillStyle = "#7E5B4C"), ctx.beginPath(), ctx.ellipse(x, y - 21 * s, 11 * s, 7 * s, 0, 0, Math.PI), ctx.fill());
  for (const [dx, dy] of [[-5, -23], [1, -24], [6, -22], [-2, -21]]) kwBean(x + dx * s, y + dy * s, 0.3 * s, dx * 0.2, "#7A4A30", "#4E2C20", 0);
  ((ctx.fillStyle = "#6B4E40"), rr(x - 1.4 * s, y - 34 * s, 2.8 * s, 9 * s, 1), ctx.fill());
  const a = CALM ? 0.4 : T * 1.6;
  ((ctx.strokeStyle = "#6B4E40"), (ctx.lineWidth = 2 * s), ctx.beginPath(), ctx.moveTo(x, y - 33 * s), ctx.lineTo(x + Math.cos(a) * 12 * s, y - 33 * s + Math.sin(a) * 3 * s), ctx.stroke());
  ((ctx.fillStyle = "#B97A50"), circ(x + Math.cos(a) * 12 * s, y - 33 * s + Math.sin(a) * 3 * s - 2 * s, 2.6 * s));
}
// worek z ziarnami i symbolem ziarna
function kwSack(x, y, s) {
  ((ctx.fillStyle = "#D8B88E"), ctx.beginPath(), ctx.moveTo(x - 14 * s, y), ctx.quadraticCurveTo(x - 17 * s, y - 16 * s, x - 9 * s, y - 22 * s), ctx.lineTo(x + 9 * s, y - 22 * s), ctx.quadraticCurveTo(x + 17 * s, y - 16 * s, x + 14 * s, y), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "#C4A276"), ctx.beginPath(), ctx.moveTo(x + 2 * s, y), ctx.quadraticCurveTo(x + 6 * s, y - 14 * s, x + 9 * s, y - 22 * s), ctx.quadraticCurveTo(x + 17 * s, y - 16 * s, x + 14 * s, y), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "#EBD5B4"), ell(x, y - 22 * s, 10 * s, 3.4 * s));
  for (const [dx, dy] of [[-5, -24], [0, -26], [5, -24], [-2, -22], [3, -22]]) kwBean(x + dx * s, y + dy * s, 0.3 * s, dx * 0.3, "#7A4A30", "#4E2C20", 0);
  kwBean(x - 1 * s, y - 9 * s, 0.42 * s, 0.4, "#9A6A48", "#7A4E34", 0);
}
function kwCrystal(x, y, s, c) {
  const g = CALM ? 0.6 : 0.5 + 0.3 * Math.sin(T * 2 + x);
  ((ctx.fillStyle = glA(c, 0.25 * g)), circ(x, y - 14 * s, 22 * s));
  for (const [dx, h, w] of [[-7, 18, 5], [6, 14, 4.5], [0, 26, 6]]) {
    ((ctx.fillStyle = c), ctx.beginPath(), ctx.moveTo(x + (dx - w) * s, y), ctx.lineTo(x + (dx - w) * s, y - (h - 5) * s), ctx.lineTo(x + dx * s, y - h * s), ctx.lineTo(x + (dx + w) * s, y - (h - 5) * s), ctx.lineTo(x + (dx + w) * s, y), ctx.closePath(), ctx.fill());
    ((ctx.fillStyle = "rgba(255,255,255,.45)"), ctx.beginPath(), ctx.moveTo(x + (dx - w) * s, y), ctx.lineTo(x + (dx - w) * s, y - (h - 5) * s), ctx.lineTo(x + dx * s, y - h * s), ctx.lineTo(x + dx * s, y), ctx.closePath(), ctx.fill());
  }
}
function kwWafers(x, y, s) {
  for (const [dx, a] of [[-5, -0.35], [5, 0.3]]) {
    (ctx.save(), ctx.translate(x + dx * s, y), ctx.rotate(a));
    ((ctx.fillStyle = "#E9B46E"), rr(-3 * s, -30 * s, 6 * s, 30 * s, 3 * s), ctx.fill());
    ctx.fillStyle = "#9C5E3A";
    for (let k = 0; k < 5; k++) (ctx.beginPath(), ctx.moveTo(-3 * s, -6 * s * k - 2 * s), ctx.lineTo(3 * s, -6 * s * k - 5 * s), ctx.lineTo(3 * s, -6 * s * k - 7.5 * s), ctx.lineTo(-3 * s, -6 * s * k - 4.5 * s), ctx.fill());
    ((ctx.fillStyle = "#7A4A30"), ell(0, -30 * s, 3 * s, 1.4 * s));
    ctx.restore();
  }
}
function kwSugar(x, y, s) {
  for (const [dx, dy] of [[-7, 0], [6, 0], [0, -11]]) {
    ((ctx.fillStyle = "#E9E1EC"), rr(x + (dx - 5.5) * s, y + (dy - 11) * s, 11 * s, 11 * s, 2), ctx.fill());
    ((ctx.fillStyle = "#FFFFFF"), rr(x + (dx - 5.5) * s, y + (dy - 11) * s, 11 * s, 4 * s, 2), ctx.fill());
  }
}
function kwGear(x, y, r, c, cD) {
  const a0 = CALM ? 0 : T * 0.6;
  ctx.fillStyle = cD;
  ctx.beginPath();
  for (let i = 0; i < 20; i++) {
    const a = a0 + (i * Math.PI) / 10,
      rr2 = i % 2 ? r : r * 0.8;
    ctx.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2);
  }
  (ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = c), circ(x, y, r * 0.66), (ctx.fillStyle = cD), circ(x, y, r * 0.24));
}
