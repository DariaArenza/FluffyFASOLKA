// 26j_podwodna_motywy.js — Podwodna twierdza, część 10: rekwizyty w temacie mapy na tylnym brzegu podestów (jak pirackie ozdoby Prozura)
// i trasa z kamiennych płyt na mijankę (tdSlabs) na mapach bez desek. Rodzaje i wagi: pole `props` w `deco` mapy (TD_LEVELS w 24b),
// losuje tdGenDeco (26), rysuje tdDeco (26a) przez TD_PROPS. Wysokość rekwizytu (do omijania kręgów) – TD_PROP_H.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).

const TD_PROP_H = { clam: 12, amph: 20, glowm: 16, moss: 12, bone: 10 };
const TD_PROPS = {
  // Rafa koralowa: olbrzymia małża z perłą (falisty brzeg muszli)
  clam(d) {
    const { x, y, s, c } = d,
      col = [TDC.coral1, TDC.coral2, TDC.coral3, TDC.coral4][c],
      dk = glMixAny(col, TDC.rockDD, 0.35);
    const lip = (yy, h, fill) => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.moveTo(x - 9 * s, yy);
      for (let i = 0; i <= 6; i++) ctx.lineTo(x + (-9 + 3 * i) * s, yy - h * s - (i % 2 ? 1.6 : 0) * s);
      ctx.lineTo(x + 9 * s, yy);
      ctx.closePath();
      ctx.fill();
    };
    // tylna połówka (otwarta, w górę)
    ctx.fillStyle = dk;
    ctx.beginPath();
    ctx.moveTo(x - 9 * s, y - 3 * s);
    ctx.quadraticCurveTo(x, y - 17 * s, x + 9 * s, y - 3 * s);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = col;
    for (const a of [-0.9, -0.3, 0.3, 0.9]) {
      ctx.save();
      ctx.translate(x, y - 3 * s);
      ctx.rotate(a);
      rr(-1.2 * s, -11 * s, 2.4 * s, 9 * s, 1.2 * s);
      ctx.fill();
      ctx.restore();
    }
    // wnętrze z perłą
    ctx.fillStyle = "#F7E9F6";
    ell(x, y - 3.4 * s, 7 * s, 2.2 * s);
    ctx.fillStyle = "#E6E0F4";
    circ(x, y - 4.6 * s, 2.4 * s);
    ctx.fillStyle = "#FFFFFF";
    circ(x - 0.8 * s, y - 5.4 * s, 0.9 * s);
    // przednia połówka
    lip(y, 4, dk);
    lip(y - 0.8 * s, 3.4, col);
  },
  // Stare ruiny: amfora – stojąca albo przewrócona, z nalotem
  amph(d) {
    const { x, y, s, c, v } = d,
      body = ["#D38A5C", "#C77B52", "#B9876A", "#D69A68"][c],
      dk = glMixAny(body, "#5A3A30", 0.35),
      lt = glMixAny(body, "#FFF0DC", 0.35);
    ctx.save();
    ctx.translate(x, y);
    if (v > 0.75) {
      ctx.translate(0, -4.5 * s);
      ctx.rotate(v > 0.87 ? 1.45 : -1.45);
      ctx.translate(0, 8 * s);
    }
    ctx.scale(s, s);
    ctx.fillStyle = dk;
    ell(0, -7, 6.4, 7.6);
    ctx.fillStyle = body;
    ell(-0.6, -7.4, 5.8, 7.2);
    ctx.fillStyle = lt;
    ell(-2.6, -9, 1.6, 4);
    ctx.fillStyle = body;
    rr(-2.4, -18, 4.8, 5, 1.5);
    ctx.fill();
    ctx.fillStyle = dk;
    rr(-3.4, -19.5, 6.8, 2.4, 1.2);
    ctx.fill();
    rr(-1.6, -1, 3.2, 2, 1);
    ctx.fill();
    // ucha
    ctx.strokeStyle = dk;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(-3.6, -14.5, 2.4, Math.PI * 0.6, Math.PI * 1.5);
    ctx.moveTo(3.6 + 0.01, -16.9);
    ctx.arc(3.6, -14.5, 2.4, -Math.PI * 0.5, Math.PI * 0.4);
    ctx.stroke();
    // pasek wzoru i nalot
    ctx.fillStyle = dk;
    rr(-5.6, -8.5, 11, 1.4, 0.7);
    ctx.fill();
    ctx.fillStyle = TDC.crust;
    ell(1.5, -1.5, 4.5, 1.6);
    ctx.restore();
  },
  // Głębina: świecące grzybki głębinowe (poświata w kolorze kryształu mapy)
  glowm(d) {
    const { x, y, s, c } = d,
      cap = [TDC.crys, TDC.coral3, TDC.coral2, TDC.crysL][c],
      g = ctx.createRadialGradient(x, y - 8 * s, 0, x, y - 8 * s, 16 * s);
    g.addColorStop(0, `rgba(${PZ.cG},.45)`);
    g.addColorStop(1, `rgba(${PZ.cG},0)`);
    ctx.fillStyle = g;
    circ(x, y - 8 * s, 16 * s);
    for (const [dx, h, r] of [
      [-4.5, 9, 3.4],
      [2.5, 13, 4.4],
      [7, 6, 2.6],
    ]) {
      ctx.fillStyle = "#E8F2FF";
      rr(x + (dx - 0.8) * s, y - h * s, 1.6 * s, h * s, 0.8 * s);
      ctx.fill();
      ctx.fillStyle = glMixAny(cap, TDC.rockDD, 0.3);
      ell(x + dx * s, y - h * s + 0.6 * s, r * s, 1.4 * r * 0.55 * s);
      ctx.fillStyle = cap;
      ctx.beginPath();
      ctx.ellipse(x + dx * s, y - h * s, r * s, r * 0.8 * s, 0, Math.PI, 2 * Math.PI);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.75)";
      circ(x + (dx - r * 0.35) * s, y - h * s - r * 0.35 * s, 0.7 * s);
    }
  },
  // Las wodorostów: omszały kamień z pędami
  moss(d) {
    const { x, y, s, c } = d;
    ctx.fillStyle = TDC.rockD;
    ell(x, y - 4 * s, 8 * s, 5 * s);
    ctx.fillStyle = TDC.rock;
    ell(x - 1 * s, y - 4.6 * s, 7 * s, 4.4 * s);
    ctx.fillStyle = TDC.crustD;
    ell(x - 0.5 * s, y - 7.4 * s, 6.4 * s, 2.4 * s);
    ctx.fillStyle = TDC.crust;
    ell(x - 1 * s, y - 8 * s, 5.4 * s, 1.9 * s);
    for (let i = 0; i < 3; i++) circ(x + (-5 + 5 * i) * s, y - 6.6 * s, 1.6 * s);
    // pędy
    ctx.strokeStyle = c % 2 ? TDC.kelp : TDC.kelpD;
    ctx.lineWidth = 1.5 * s;
    ctx.lineCap = "round";
    for (const [dx, h, b] of [
      [-2, 8, -2],
      [2, 11, 3],
    ]) {
      ctx.beginPath();
      ctx.moveTo(x + dx * s, y - 8 * s);
      ctx.quadraticCurveTo(x + (dx + b) * s, y - (8 + h * 0.6) * s, x + (dx + b * 0.4) * s, y - (8 + h) * s);
      ctx.stroke();
      ctx.fillStyle = TDC.kelp;
      ell(x + (dx + b * 0.4) * s, y - (8 + h) * s, 1.6 * s, 2.6 * s, b * 0.1);
    }
  },
  // Rów krakena: szkielet ryby na piasku
  bone(d) {
    const { x, y, s, v } = d,
      bc = "#EDE4F2",
      bd = "#B9A8C8",
      dir = v < 0.5 ? 1 : -1;
    ctx.save();
    ctx.translate(x, y - 2.5 * s);
    ctx.scale(dir * s, s);
    ctx.fillStyle = bd;
    rr(-8, -0.2, 14, 2, 1);
    ctx.fill();
    ctx.fillStyle = bc;
    rr(-8, -1, 14, 1.8, 0.9);
    ctx.fill();
    for (let i = 0; i < 4; i++) {
      const bx = -5 + 3 * i,
        h = 4 - 0.4 * Math.abs(i - 1.5);
      rr(bx - 0.6, -1 - h, 1.2, 2 * h + 1, 0.6);
      ctx.fill();
    }
    // głowa
    ctx.beginPath();
    ctx.moveTo(6, -4);
    ctx.quadraticCurveTo(12, -3, 12, 0);
    ctx.quadraticCurveTo(12, 3, 6, 3.5);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = TDC.rockDD;
    circ(8.6, -0.8, 1);
    // ogon
    ctx.fillStyle = bc;
    ctx.beginPath();
    ctx.moveTo(-8, 0);
    ctx.lineTo(-12, -3.5);
    ctx.lineTo(-11, 0);
    ctx.lineTo(-12, 3.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  },
};
// Trasa z kamiennych płyt na mijankę (mapy bez desek pokładu): dwa rzędy płyt z przesuniętymi spoinami, szew wzdłuż i drobne kamyczki
function tdSlabs(e) {
  const len = Math.abs(e.b[0] - e.a[0]),
    xa = Math.min(e.a[0], e.b[0]),
    y = e.a[1] - 1.5; // środek wierzchu drogi (szer. 20)
  ctx.fillStyle = TDC.seam;
  ctx.fillRect(xa + 8, y - 0.6, len - 16, 1.2);
  for (let b = 0; b < 2; b++) {
    const y0 = y - 9 + b * 9.5,
      y1 = y0 + 8.5;
    for (let d = 10 + b * 12; d < len - 6; d += 24) {
      ctx.fillStyle = TDC.seam;
      ctx.fillRect(xa + d - 0.7, y0 + 0.8, 1.4, y1 - y0 - 1.2);
      // jaśniejszy róg płyty
      ctx.fillStyle = TDC.pathL;
      ctx.fillRect(xa + d + 1.2, y0 + 1.4, 4, 1);
    }
  }
}
