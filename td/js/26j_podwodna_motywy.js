// 26j_podwodna_motywy.js — Podwodna twierdza, część 10: rekwizyty w temacie mapy na tylnym brzegu podestów (jak pirackie ozdoby Prozura)
// i trasa z kamiennych płyt na mijankę (tdSlabs) na mapach bez desek. Rodzaje i wagi: pole `props` w `deco` mapy (TD_LEVELS w 24b),
// losuje tdGenDeco (26), rysuje tdDeco (26a) przez TD_PROPS. Wysokość rekwizytu (do omijania kręgów) – TD_PROP_H.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).

const TD_PROP_H = { clam: 12, amph: 20, glowm: 16, moss: 12, bone: 10, urchin: 10, brain: 12, conch: 10, horse: 24, cap: 12, tile: 6, tri: 30, statue: 24, lure: 26, geode: 12, pods: 10, jelly: 30, bulb: 26, log: 10, snail: 12, lettuce: 12, tent: 28, eggs: 10, spike: 12, skull: 12 };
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

// ---------- pełne zestawy rekwizytów każdej mapy (po 5, jak pirackie drobiazgi Prozura) ----------
// Wspólne: kolor z przyciemnieniem do skały mapy
function tdDk(c, u) {
  return glMixAny(c, TDC.rockDD, u == null ? 0.35 : u);
}
function tdLt(c, u) {
  return glMixAny(c, "#FFFFFF", u == null ? 0.35 : u);
}
Object.assign(TD_PROPS, {
  // ===== Rafa koralowa: małża, jeżowiec, mózgowiec, trąbik, konik morski =====
  urchin(d) {
    const { x, y, s, c } = d,
      col = ["#8E5BC8", "#C0558E", "#5B6ED0", "#A85FB8"][c];
    ctx.strokeStyle = tdDk(col, 0.2);
    ctx.lineWidth = 1.1 * s;
    ctx.lineCap = "round";
    ctx.beginPath();
    for (let i = 0; i < 13; i++) {
      const a = Math.PI + (i / 12) * Math.PI;
      ctx.moveTo(x + Math.cos(a) * 4 * s, y - 4 * s + Math.sin(a) * 3.5 * s);
      ctx.lineTo(x + Math.cos(a) * 10 * s, y - 4 * s + Math.sin(a) * 9 * s);
    }
    ctx.stroke();
    ctx.fillStyle = tdDk(col, 0.25);
    ell(x, y - 3 * s, 6.5 * s, 4.2 * s);
    ctx.fillStyle = col;
    ell(x - 0.5 * s, y - 3.6 * s, 5.6 * s, 3.6 * s);
    ctx.fillStyle = tdLt(col, 0.5);
    for (let i = 0; i < 5; i++) circ(x + (-4 + 2 * i) * s, y - (4.6 - 0.5 * Math.abs(i - 2)) * s, 0.7 * s);
  },
  brain(d) {
    const { x, y, s, c } = d,
      col = [TDC.coral4, TDC.coral1, "#F2C46A", TDC.coral3][c];
    ctx.fillStyle = tdDk(col);
    ell(x, y - 4.5 * s, 10 * s, 6 * s);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(x - 0.4 * s, y - 5.3 * s, 9.2 * s, 5.8 * s, 0, Math.PI, 2 * Math.PI);
    ctx.lineTo(x + 8.8 * s, y - 3 * s);
    ctx.lineTo(x - 9.6 * s, y - 3 * s);
    ctx.fill();
    // kręte bruzdy
    ctx.strokeStyle = tdDk(col, 0.28);
    ctx.lineWidth = 1 * s;
    for (let r = 0; r < 3; r++) {
      ctx.beginPath();
      for (let k = 0; k <= 16; k++) {
        const u = k / 16,
          px = x + (-7 + 14 * u) * s * (1 - 0.25 * r),
          py = y - (4.5 + 2.2 * r) * s + Math.sin(u * 12 + r) * 0.9 * s - Math.sin(Math.PI * u) * 1.5 * s;
        k ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.stroke();
    }
  },
  conch(d) {
    const { x, y, s, v } = d,
      dir = v < 0.5 ? 1 : -1;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir * s, s);
    ctx.fillStyle = "#E39A7A";
    ctx.beginPath();
    ctx.moveTo(-9, -1);
    ctx.quadraticCurveTo(-6, -11, 3, -9);
    ctx.lineTo(9, -4);
    ctx.quadraticCurveTo(4, 0, -9, -1);
    ctx.fill();
    ctx.fillStyle = "#F7D2BC";
    ctx.beginPath();
    ctx.moveTo(-8, -2);
    ctx.quadraticCurveTo(-1, -5, 6, -4);
    ctx.quadraticCurveTo(2, -1, -8, -2);
    ctx.fill();
    ctx.fillStyle = "#FFB7C6";
    ell(-3, -2.4, 3.4, 1.4, -0.1);
    // spiralne kolce na szczycie
    ctx.fillStyle = "#C97A5E";
    for (let i = 0; i < 4; i++) circ(-5 + 3 * i, -8.6 + 0.5 * i, 1.3 - 0.15 * i);
    ctx.restore();
  },
  horse(d) {
    const { x, y, s, c, v } = d,
      col = ["#F7B04A", "#F58DB8", "#9F7BE0", "#F08A6A"][c],
      dir = v < 0.5 ? 1 : -1;
    // źdźbło trawy morskiej, którego trzyma się ogonkiem
    ctx.strokeStyle = TDC.kelp;
    ctx.lineWidth = 2 * s;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 4 * s * dir, y - 12 * s, x + 1 * s * dir, y - 24 * s);
    ctx.stroke();
    ctx.save();
    ctx.translate(x + 4.5 * s * dir, y - 15 * s);
    ctx.scale(dir * s, s);
    ctx.fillStyle = tdDk(col, 0.2);
    // ogon zwinięty wokół źdźbła
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = tdDk(col, 0.2);
    ctx.beginPath();
    ctx.arc(-3, 6, 2.4, -1, 3.6);
    ctx.stroke();
    // tułów
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-1, 5);
    ctx.quadraticCurveTo(4, 2, 2, -3);
    ctx.quadraticCurveTo(1, -6, 3, -8);
    ctx.lineTo(7, -7.5);
    ctx.lineTo(6.5, -6);
    ctx.lineTo(3.6, -5.6);
    ctx.quadraticCurveTo(5, -1, 2, 3.4);
    ctx.quadraticCurveTo(0.5, 5.5, -1, 5);
    ctx.fill();
    circ(2.2, -7.6, 2.6);
    ctx.fillStyle = tdLt(col, 0.45);
    ell(2.6, -1, 1.1, 2.4, -0.2);
    // grzbietowe kolce i oko
    ctx.fillStyle = tdDk(col, 0.25);
    for (let i = 0; i < 3; i++) circ(0.2 - 0.2 * i, -4 + 3 * i, 0.9);
    ctx.fillStyle = "#2E2A36";
    circ(2.8, -8, 0.8);
    ctx.restore();
  },

  // ===== Stare ruiny: amfora, kapitel, płytka mozaiki, trójząb, posążek ryby =====
  cap(d) {
    const { x, y, s, v } = d,
      st = TDC.stoneL,
      sd = TDC.stone,
      dk = TDC.stoneD;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((v - 0.5) * 0.3);
    ctx.scale(s, s);
    ctx.fillStyle = dk;
    rr(-9, -5, 18, 5, 1.5);
    ctx.fill();
    ctx.fillStyle = sd;
    rr(-8, -9, 16, 5, 1.5);
    ctx.fill();
    ctx.fillStyle = st;
    rr(-10, -11.5, 20, 3.4, 1.4);
    ctx.fill();
    // woluty (zwoje po bokach)
    for (const sd2 of [-1, 1]) {
      ctx.fillStyle = sd;
      circ(sd2 * 8.5, -7.5, 3.2);
      ctx.fillStyle = dk;
      circ(sd2 * 8.5, -7.5, 1.6);
      ctx.fillStyle = st;
      circ(sd2 * 8.2, -7.9, 0.7);
    }
    // nalot
    ctx.fillStyle = TDC.crust;
    ell(-4, -11.8, 4, 1.3);
    ctx.restore();
  },
  tile(d) {
    const { x, y, s, c } = d,
      cols = [
        ["#3FA6C0", "#F2E6C8", "#D9824E"],
        ["#D9824E", "#F2E6C8", "#4B6FB0"],
        ["#5BB89A", "#F2E6C8", "#C0558E"],
        ["#4B6FB0", "#F2E6C8", "#E8C07A"],
      ][c];
    ctx.fillStyle = TDC.stoneD;
    ell(x, y - 1.6 * s, 11 * s, 3.4 * s);
    ctx.fillStyle = TDC.stoneL;
    ell(x, y - 2.2 * s, 10 * s, 3 * s);
    // kostki mozaiki – fala
    for (let i = 0; i < 7; i++)
      for (let j = 0; j < 2; j++) {
        const px = x + (-7.5 + 2.5 * i) * s,
          py = y - (3.2 - 1.6 * j) * s;
        ctx.fillStyle = cols[(i + j * 2 + (i > 3 ? 1 : 0)) % 3];
        ctx.fillRect(px - 0.9 * s, py - 0.6 * s, 1.8 * s, 1.2 * s);
      }
    // ułamany róg
    ctx.fillStyle = TDC.crust;
    ell(x + 8 * s, y - 1.6 * s, 3 * s, 1.2 * s);
  },
  tri(d) {
    const { x, y, s, v } = d,
      m = "#C9A15E",
      mL = "#EBCB8A",
      mD = "#9A7640";
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((v - 0.5) * 0.35);
    ctx.scale(s, s);
    ctx.fillStyle = mD;
    rr(-1.3, -26, 2.6, 26, 1.2);
    ctx.fill();
    ctx.fillStyle = m;
    rr(-1.3, -26, 1.4, 26, 0.7);
    ctx.fill();
    // zęby
    ctx.fillStyle = m;
    rr(-7, -27, 14, 2.4, 1.2);
    ctx.fill();
    for (const dx of [-6, 0, 6]) {
      ctx.beginPath();
      ctx.moveTo(dx - 1.2, -26);
      ctx.lineTo(dx, -33 - (dx ? 0 : 2));
      ctx.lineTo(dx + 1.2, -26);
      ctx.fill();
    }
    ctx.fillStyle = mL;
    rr(-7, -27, 14, 0.9, 0.5);
    ctx.fill();
    // wodorost owinięty wokół drzewca
    ctx.strokeStyle = TDC.kelp;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.bezierCurveTo(5, -6, -5, -10, 1, -15);
    ctx.stroke();
    ctx.fillStyle = TDC.crust;
    ell(0, 0, 4, 1.4);
    ctx.restore();
  },
  statue(d) {
    const { x, y, s, v } = d,
      dir = v < 0.5 ? 1 : -1;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    // cokół
    ctx.fillStyle = TDC.stoneD;
    rr(-6, -7, 12, 7, 1.5);
    ctx.fill();
    ctx.fillStyle = TDC.stone;
    rr(-6, -7, 12, 2, 1);
    ctx.fill();
    // kamienna ryba skacząca w górę
    ctx.scale(dir, 1);
    ctx.fillStyle = TDC.stoneL;
    ctx.beginPath();
    ctx.moveTo(-1, -7);
    ctx.quadraticCurveTo(-6, -13, -2, -20);
    ctx.quadraticCurveTo(3, -25, 6, -19);
    ctx.quadraticCurveTo(4, -12, 1, -7);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-1, -8);
    ctx.lineTo(-5, -5);
    ctx.lineTo(2, -6.5);
    ctx.fill();
    ctx.fillStyle = TDC.stone;
    ell(1.5, -15, 1.4, 4, 0.5);
    ctx.fillStyle = TDC.stoneD;
    circ(3.6, -20, 0.8);
    // pęknięcie i nalot
    ctx.fillStyle = TDC.crust;
    ell(-2, -19.5, 2.4, 1);
    ctx.restore();
  },

  // ===== Głębina: grzybki, lampa żabnicy, geoda, świecące strąki, uwiązana meduza =====
  lure(d) {
    const { x, y, s, v } = d,
      dir = v < 0.5 ? 1 : -1,
      lx = x + 7 * s * dir,
      ly = y - 23 * s;
    ctx.strokeStyle = TDC.rockL;
    ctx.lineWidth = 1.6 * s;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - 2 * s * dir, y - 14 * s, x + 2 * s * dir, y - 26 * s, lx, ly);
    ctx.stroke();
    const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, 13 * s);
    g.addColorStop(0, `rgba(${PZ.cG},.65)`);
    g.addColorStop(1, `rgba(${PZ.cG},0)`);
    ctx.fillStyle = g;
    circ(lx, ly, 13 * s);
    ctx.fillStyle = TDC.crys;
    circ(lx, ly, 3.4 * s);
    ctx.fillStyle = "#F4FDFF";
    circ(lx - 0.9 * s, ly - 0.9 * s, 1.4 * s);
    // korzonek
    ctx.fillStyle = TDC.rockD;
    ell(x, y - 0.5, 4 * s, 1.6 * s);
  },
  geode(d) {
    const { x, y, s, c } = d,
      inn = [TDC.crys, "#C7A6F2", TDC.coral3, "#F2B7DA"][c];
    ctx.fillStyle = TDC.rockDD;
    ell(x, y - 5 * s, 9 * s, 6 * s);
    ctx.fillStyle = TDC.rockL;
    ell(x - 0.4 * s, y - 5.6 * s, 8 * s, 5.3 * s);
    ctx.fillStyle = tdDk(inn, 0.4);
    ell(x + 0.6 * s, y - 5.6 * s, 6 * s, 4 * s);
    // kryształki w środku
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * 6.283,
        px = x + 0.6 * s + Math.cos(a) * 3.6 * s,
        py = y - 5.6 * s + Math.sin(a) * 2.4 * s;
      ctx.fillStyle = i % 2 ? inn : tdLt(inn, 0.5);
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(x + 0.6 * s + Math.cos(a + 0.4) * 1.2 * s, y - 5.6 * s + Math.sin(a + 0.4) * 0.8 * s);
      ctx.lineTo(x + 0.6 * s + Math.cos(a - 0.4) * 1.2 * s, y - 5.6 * s + Math.sin(a - 0.4) * 0.8 * s);
      ctx.fill();
    }
    ctx.fillStyle = "rgba(255,255,255,.8)";
    circ(x - 1.4 * s, y - 7 * s, 0.8 * s);
  },
  pods(d) {
    const { x, y, s, c } = d,
      col = [TDC.crys, TDC.coral3, "#C7A6F2", TDC.crysL][c];
    for (const [dx, r] of [
      [-5, 2.6],
      [-1, 3.4],
      [3.5, 2.8],
      [7, 2],
      [1.5, 2.1],
    ]) {
      const py = y - r * s - (dx === 1.5 ? 4.5 * s : 0);
      const g = ctx.createRadialGradient(x + dx * s, py, 0, x + dx * s, py, r * 2.4 * s);
      g.addColorStop(0, `rgba(${PZ.cG},.35)`);
      g.addColorStop(1, `rgba(${PZ.cG},0)`);
      ctx.fillStyle = g;
      circ(x + dx * s, py, r * 2.4 * s);
      ctx.fillStyle = col;
      circ(x + dx * s, py, r * s);
      ctx.fillStyle = tdLt(col, 0.6);
      circ(x + (dx - 0.35 * r) * s, py - 0.35 * r * s, 0.4 * r * s);
    }
  },
  jelly(d) {
    const { x, y, s, c } = d,
      col = ["#C7A6F2", TDC.crys, "#F2B7DA", TDC.coral3][c],
      jy = y - 24 * s;
    // nitka do kamyka
    ctx.strokeStyle = "rgba(220,240,255,.5)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(x, y - 2);
    ctx.quadraticCurveTo(x + 3 * s, y - 12 * s, x, jy + 4 * s);
    ctx.stroke();
    ctx.fillStyle = TDC.rockD;
    ell(x, y - 1.5, 3.4 * s, 2 * s);
    // czułki
    ctx.strokeStyle = tdLt(col, 0.3);
    ctx.lineWidth = 1 * s;
    for (const dx of [-3.5, -1, 1.5, 4]) {
      ctx.beginPath();
      ctx.moveTo(x + dx * s, jy + 2 * s);
      ctx.quadraticCurveTo(x + (dx + 1.5) * s, jy + 6 * s, x + dx * s, jy + 10 * s);
      ctx.stroke();
    }
    const g = ctx.createRadialGradient(x, jy, 0, x, jy, 14 * s);
    g.addColorStop(0, `rgba(${PZ.cG},.35)`);
    g.addColorStop(1, `rgba(${PZ.cG},0)`);
    ctx.fillStyle = g;
    circ(x, jy, 14 * s);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(x, jy + 2 * s, 6.5 * s, 6.5 * s, 0, Math.PI, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = tdLt(col, 0.55);
    ell(x - 2 * s, jy - 1.5 * s, 1.6 * s, 2.4 * s, 0.4);
  },

  // ===== Las wodorostów: kamień z mchem, morszczyn z pęcherzykami, omszała kłoda, ślimak, sałata morska =====
  bulb(d) {
    const { x, y, s, v } = d;
    ctx.strokeStyle = "#8A7A3A";
    ctx.lineWidth = 2 * s;
    ctx.lineCap = "round";
    const pts = [];
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let k = 1; k <= 6; k++) {
      const px = x + Math.sin(k * 1.1 + v * 5) * 3 * s,
        py = y - 4 * k * s;
      ctx.lineTo(px, py);
      pts.push([px, py]);
    }
    ctx.stroke();
    // listki i pęcherzyki powietrza
    pts.forEach(([px, py], i) => {
      const sd = i % 2 ? 1 : -1;
      ctx.fillStyle = i % 2 ? "#B5A24A" : "#C9B656";
      ell(px + sd * 4 * s, py + 1 * s, 4 * s, 1.6 * s, sd * 0.5);
      ctx.fillStyle = "#D8C86A";
      circ(px - sd * 2 * s, py, 1.7 * s);
      ctx.fillStyle = "#F2E8A6";
      circ(px - sd * 2.4 * s, py - 0.5 * s, 0.6 * s);
    });
  },
  log(d) {
    const { x, y, s, v } = d,
      w = "#8A6448",
      wD = "#664834",
      wL = "#A97E5C";
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((v - 0.5) * 0.12);
    ctx.scale(s, s);
    ctx.fillStyle = wD;
    rr(-12, -7, 24, 7, 3.5);
    ctx.fill();
    ctx.fillStyle = w;
    rr(-12, -7, 24, 4.6, 2.3);
    ctx.fill();
    ctx.fillStyle = wL;
    rr(-9, -6, 12, 1, 0.5);
    ctx.fill();
    // słoje na ściętym końcu
    ctx.fillStyle = "#C79A72";
    ell(12, -3.5, 2.6, 3.5);
    ctx.fillStyle = wD;
    ell(12, -3.5, 1.2, 1.8);
    // mech i grzybek
    ctx.fillStyle = TDC.crust;
    ell(-4, -7, 7, 1.8);
    for (let i = 0; i < 4; i++) circ(-9 + 3.4 * i, -6.4, 1.3);
    ctx.fillStyle = TDC.crustL;
    ell(-5, -7.6, 3, 0.7);
    ctx.fillStyle = TDC.coral4;
    ctx.beginPath();
    ctx.ellipse(5, -8, 2.6, 2, 0, Math.PI, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = "#F4E6D2";
    rr(4.4, -8, 1.2, 2.4, 0.6);
    ctx.fill();
    ctx.restore();
  },
  snail(d) {
    const { x, y, s, c, v } = d,
      sh = ["#E7A85E", "#C58AE0", "#F08A6A", "#E8C25A"][c],
      dir = v < 0.5 ? 1 : -1;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir * s, s);
    // kamyk
    ctx.fillStyle = TDC.rockD;
    ell(0, -1.6, 8, 2.4);
    // ciało
    ctx.fillStyle = "#E9D7C4";
    rr(-6, -4.5, 13, 3.2, 1.6);
    ctx.fill();
    ctx.strokeStyle = "#E9D7C4";
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(6, -4);
    ctx.lineTo(7.6, -7.6);
    ctx.moveTo(5, -4);
    ctx.lineTo(5.6, -7.8);
    ctx.stroke();
    // muszla ze spiralą
    ctx.fillStyle = tdDk(sh, 0.2);
    circ(-1.5, -7.6, 4.6);
    ctx.fillStyle = sh;
    circ(-1.8, -8, 4);
    ctx.strokeStyle = tdDk(sh, 0.3);
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    for (let a = 0; a < 9; a += 0.4) ctx.lineTo(-1.8 + Math.cos(a) * 0.4 * a, -8 + Math.sin(a) * 0.4 * a);
    ctx.stroke();
    ctx.restore();
  },
  lettuce(d) {
    const { x, y, s, c } = d,
      col = ["#7ED28A", "#9BDB6E", "#5FC2A0", "#B6E07A"][c],
      dk = tdDk(col, 0.25);
    for (const [a, l] of [
      [-0.9, 9],
      [-0.35, 12],
      [0.25, 11],
      [0.8, 8],
    ]) {
      ctx.save();
      ctx.translate(x, y - 1);
      ctx.rotate(a);
      ctx.fillStyle = dk;
      ell(0.6, -l * 0.5 * s, 3.6 * s, l * 0.55 * s);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      for (let k = 0; k <= 8; k++) {
        const u = k / 8,
          ang = Math.PI * u;
        ctx.lineTo(Math.cos(ang) * 3.4 * s * (1 + 0.15 * (k % 2)), -l * 0.5 * s - Math.sin(ang) * l * 0.5 * s);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  },

  // ===== Rów krakena: szkielet ryby, macka, jaja krakena, czarne kolce, czaszka wielkiej ryby =====
  tent(d) {
    const { x, y, s, v } = d,
      dir = v < 0.5 ? 1 : -1,
      col = "#8E4E9E",
      dk = "#6A3378",
      sk = "#F3B6C4";
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir * s, s);
    // grubsza u nasady, zwinięta na końcu
    const pts = [];
    for (let k = 0; k <= 14; k++) {
      const u = k / 14;
      pts.push([3 * Math.sin(u * 3) + 6 * u * u, -26 * u + (u > 0.75 ? (u - 0.75) * 30 : 0), 4.2 * (1 - u) + 0.8]);
    }
    for (const [col2, off] of [
      [dk, 0.8],
      [col, 0],
    ]) {
      ctx.fillStyle = col2;
      for (const [px, py, r] of pts) circ(px + off, py, r);
    }
    // przyssawki
    ctx.fillStyle = sk;
    for (let k = 1; k < 12; k += 2) {
      const [px, py, r] = pts[k];
      ell(px - r * 0.55, py, 0.9 * r * 0.45, 0.9 * r * 0.4);
    }
    // piasek wokół nasady
    ctx.fillStyle = TDC.crustD;
    ell(0, 0, 7, 1.8);
    ctx.restore();
  },
  eggs(d) {
    const { x, y, s, c } = d,
      col = ["#B072C8", "#E2829A", "#8E6FD0", "#C85A8A"][c];
    for (const [dx, dy, r] of [
      [-5, 0, 3],
      [0, -0.5, 3.6],
      [5, 0, 2.8],
      [-2.5, -4.6, 2.6],
      [2.8, -5, 2.5],
    ]) {
      const py = y - r * s + dy * s;
      ctx.fillStyle = tdDk(col, 0.2);
      circ(x + dx * s, py + 0.5 * s, r * s);
      ctx.fillStyle = col;
      circ(x + dx * s, py, r * s * 0.92);
      // zarodek w środku
      ctx.fillStyle = tdDk(col, 0.45);
      ell(x + (dx + 0.4) * s, py + 0.4 * s, r * 0.4 * s, r * 0.3 * s);
      ctx.fillStyle = "rgba(255,255,255,.7)";
      circ(x + (dx - r * 0.4) * s, py - r * 0.4 * s, 0.6 * s);
    }
  },
  spike(d) {
    const { x, y, s, c } = d,
      col = ["#2E2244", "#3A2858", "#432A5A", "#2A2A4E"][c];
    ctx.fillStyle = col;
    for (const [dx, h, w, a] of [
      [-5, 9, 2.4, -0.35],
      [-1, 13, 3, -0.05],
      [3.5, 10, 2.6, 0.25],
      [7, 6, 2, 0.5],
    ]) {
      ctx.save();
      ctx.translate(x + dx * s, y);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(-w * s, 0);
      ctx.lineTo(0, -h * s);
      ctx.lineTo(w * s, 0);
      ctx.fill();
      ctx.fillStyle = "rgba(226,130,154,.55)";
      ctx.beginPath();
      ctx.moveTo(-0.3 * s, -h * s * 0.3);
      ctx.lineTo(0, -h * s * 0.92);
      ctx.lineTo(0.5 * s, -h * s * 0.3);
      ctx.fill();
      ctx.fillStyle = col;
      ctx.restore();
    }
    ctx.fillStyle = TDC.crustD;
    ell(x + 1 * s, y, 9 * s, 1.8 * s);
  },
  skull(d) {
    const { x, y, s, v } = d,
      bc = "#EDE4F2",
      bd = "#B9A8C8",
      dir = v < 0.5 ? 1 : -1;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir * s, s);
    ctx.fillStyle = bd;
    ctx.beginPath();
    ctx.moveTo(-9, 0);
    ctx.quadraticCurveTo(-9, -11, 1, -11);
    ctx.quadraticCurveTo(10, -10, 11, -3);
    ctx.lineTo(11, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = bc;
    ctx.beginPath();
    ctx.moveTo(-8, -1);
    ctx.quadraticCurveTo(-8, -10, 1, -10);
    ctx.quadraticCurveTo(9, -9.5, 10, -4);
    ctx.lineTo(10, -1);
    ctx.closePath();
    ctx.fill();
    // oczodół i zęby
    ctx.fillStyle = TDC.rockDD;
    circ(2, -6, 2.4);
    ctx.fillStyle = bc;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(4 + 1.8 * i, -1.5);
      ctx.lineTo(4.9 + 1.8 * i, 1.6);
      ctx.lineTo(5.8 + 1.8 * i, -1.5);
      ctx.fill();
    }
    ctx.fillStyle = TDC.rockDD;
    rr(3, -2.6, 8, 1.2, 0.6);
    ctx.fill();
    ctx.fillStyle = TDC.crust;
    ell(-5, -8.5, 3, 1.2, -0.4);
    ctx.restore();
  },
});
