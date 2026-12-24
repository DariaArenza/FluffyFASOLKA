// 30b_welna_domek.js — Little Bean Defense, mapa 3 „Wełniana Dolina”: Domek z wełny (SKY_DECO.chata) i jego części: kopuła z włóczki, mur, okna, dziergany brzeg dachu.
// kłębek włóczki jako kopuła: pasma nitek w kilku kierunkach; C = [cień, środek, jasny, najjaśniejszy]
const weKopula = (x, y, rx, ry, br, C) => {
  ctx.save();
  const ks = () => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, Math.PI, 2 * Math.PI);
    ctx.ellipse(x, y, rx, br, 0, 0, Math.PI);
    ctx.closePath();
  };
  ks();
  ctx.fillStyle = C[1];
  ctx.fill();
  ks();
  ctx.clip();
  const pas = (cx, cy, a, n, w, len, b, c, cl) => {
    ctx.save();
    ctx.translate(x + cx * rx, y + cy * ry);
    ctx.rotate(a);
    for (let k = 0; k < n; k++) {
      const o = (k - (n - 1) / 2) * w;
      for (const [q, l, d] of [
        [C[0], w * 1.08, 0.7],
        [c, w * 0.78, 0],
        [cl, w * 0.26, -w * 0.17],
      ]) {
        ctx.strokeStyle = q;
        ctx.lineWidth = l;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-len, o + b + d);
        ctx.quadraticCurveTo(0, o - b + d, len, o + b + d);
        ctx.stroke();
      }
    }
    ctx.restore();
  };
  pas(0, -0.1, 0.12, 12, rx * 0.12, rx * 1.3, rx * 0.2, C[1], C[2]);
  pas(0.45, -0.45, 1.02, 6, rx * 0.115, rx * 0.85, rx * 0.16, C[1], C[2]);
  pas(-0.42, -0.42, -0.86, 7, rx * 0.115, rx * 0.8, rx * 0.17, C[2], C[3]);
  pas(0.06, -0.72, 0.2, 4, rx * 0.11, rx * 0.62, rx * 0.13, C[2], C[3]);
  const g = ctx.createLinearGradient(x - rx, 0, x + rx, 0);
  g.addColorStop(0, "rgba(255,250,236,.22)");
  g.addColorStop(0.5, "rgba(255,255,255,0)");
  g.addColorStop(1, "rgba(130,60,96,.3)");
  ctx.fillStyle = g;
  ctx.fillRect(x - rx, y - ry, 2 * rx, ry + br + 2);
  ctx.restore();
};
// kłębek włóczki ze środkiem w (x, y) i promieniem r; C jak w weKopula
const weKlebek = (x, y, r, C) => {
  ctx.fillStyle = "rgba(58,40,130,.25)";
  ell(x + 2, y + r * 0.9, r * 1.1, r * 0.35);
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 7);
  ctx.fillStyle = C[1];
  ctx.fill();
  ctx.clip();
  for (const [a, n, o] of [
    [0.5, 7, 0],
    [-0.8, 4, -0.35],
  ]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    for (let k = 0; k < n; k++) {
      const v = (k - (n - 1) / 2) * r * 0.3 + o * r;
      ozLinia(C[0], r * 0.3, () => {
        ctx.moveTo(-r, v + 2);
        ctx.quadraticCurveTo(0, v - 2, r, v + 2);
      });
      ozLinia(o ? C[3] : C[2], r * 0.19, () => {
        ctx.moveTo(-r, v + 2);
        ctx.quadraticCurveTo(0, v - 2, r, v + 2);
      });
    }
    ctx.restore();
  }
  ctx.restore();
};
const weMur = (x, y, rx, ry, h) => {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - rx, y - h);
  ctx.lineTo(x - rx, y);
  ctx.ellipse(x, y, rx, ry, 0, Math.PI, 0, true);
  ctx.lineTo(x + rx, y - h);
  ctx.closePath();
  const g = ctx.createLinearGradient(x - rx, 0, x + rx, 0);
  g.addColorStop(0, "#FFFAF0");
  g.addColorStop(0.55, "#F6EBDA");
  g.addColorStop(0.85, "#DFCDBE");
  g.addColorStop(1, "#C9B3B2");
  ctx.fillStyle = g;
  ctx.fill();
  ctx.clip();
  // pojedyncze kamienie w murze
  for (const [a, b, w] of [
    [-0.78, 0.2, 0.2],
    [-0.5, 0.62, 0.24],
    [-0.86, 0.8, 0.16],
    [0.5, 0.2, 0.22],
    [0.78, 0.5, 0.18],
    [0.56, 0.82, 0.24],
    [-0.3, 0.12, 0.2],
  ]) {
    const X = x + a * rx,
      Y = y + ry * Math.sqrt(1 - a * a) * 0.9 - (1 - b) * h;
    ctx.fillStyle = "rgba(165,135,140,.34)";
    rr(X - (w * rx) / 2, Y - 2.4, w * rx, 5, 2);
    ctx.fill();
    ctx.fillStyle = "#FFF9EF";
    rr(X - (w * rx) / 2, Y - 3.2, w * rx - 0.6, 4.4, 2);
    ctx.fill();
  }
  ctx.fillStyle = "rgba(110,70,120,.26)";
  ctx.beginPath();
  ctx.ellipse(x, y - h + 2, rx, ry + 5, 0, 0, 2 * Math.PI);
  ctx.fill();
  ctx.restore();
};
const weOkno = (x, y, r) => {
  ctx.fillStyle = "#B98A84";
  circ(x + 0.8, y + 1.2, r + 2.6);
  ctx.fillStyle = "#FFFAF0";
  circ(x, y, r + 2.4);
  ctx.fillStyle = "#6D86CC";
  circ(x, y, r);
  ctx.fillStyle = "#FFE3A3";
  circ(x, y + 0.6, r * 0.86);
  ctx.fillStyle = "#FFF3CF";
  circ(x - r * 0.25, y - r * 0.2, r * 0.45);
  ctx.fillStyle = "#FFFAF0";
  ctx.fillRect(x - 0.8, y - r, 1.6, 2 * r);
  ctx.fillRect(x - r, y - 0.8, 2 * r, 1.6);
};
const WE_KOR = ["#C96F66", "#EC9A80", "#F8BC9C", "#FFDCC2"],
  WE_LIL = ["#8E6FB8", "#B79BDD", "#D2BFF0", "#EADFFB"];
const weBrzeg = (x, y, rx, br, n, r, C) => {
  for (let i = 0; i <= n; i++) {
    const a = Math.PI - (Math.PI * i) / n,
      X = x + Math.cos(a) * rx,
      Y = y + Math.sin(a) * br;
    ctx.fillStyle = "#CDB4B4";
    circ(X + 0.5, Y + 1.6, r);
    ctx.fillStyle = i % 2 ? C : "#FFFAF0";
    circ(X, Y, r);
    ctx.fillStyle = "rgba(255,255,255,.55)";
    circ(X - r * 0.28, Y - r * 0.3, r * 0.42);
  }
};
SKY_DECO.chata = () => {
  // Domek z wełny; obłoczki z komina rysuje 30d
  // podest: dwa stopnie
  for (const [a, b, rx, ry] of [
    ["#BFAEB2", 3, 63, 17],
    ["#EFE3D2", 0, 62, 16.4],
    ["#CBB9B4", -2.6, 54, 14],
    ["#FFFAF0", -5.4, 53.4, 13.4],
  ]) {
    ctx.fillStyle = a;
    ell(2, b, rx, ry);
  }
  // przybudówka z tyłu po prawej
  weMur(38, -12, 18, 5.5, 30);
  weOkno(42, -25, 4.6);
  weKopula(38, -42, 24, 24, 7, WE_LIL);
  weBrzeg(38, -41, 23.4, 7, 9, 3, "#B79BDD");
  ctx.fillStyle = "#FFFAF0";
  circ(38, -67, 4.4);
  ctx.fillStyle = "#E6DDFB";
  circ(39, -66, 2.6);
  // komin
  ctx.fillStyle = "#CBB3B0";
  rr(-32, -122, 13, 44, 2);
  ctx.fill();
  ctx.fillStyle = "#FFF6E8";
  rr(-32, -122, 8.4, 44, 2);
  ctx.fill();
  for (const y of [-112, -103, -95]) {
    ctx.fillStyle = "#DCC8BC";
    ctx.fillRect(-31, y, 6, 1.4);
  }
  ctx.fillStyle = "#C96F66";
  rr(-34.4, -126, 18, 6, 2.4);
  ctx.fill();
  ctx.fillStyle = "#F8BC9C";
  rr(-34.4, -126, 12, 4.4, 2);
  ctx.fill();
  // ściany
  weMur(-8, -10, 37, 10.5, 46);
  // drzwi: zaokrąglone, z desek, na progu
  ctx.fillStyle = "#CBB9B4";
  ell(-7, 3, 17, 5);
  ctx.fillStyle = "#FFFAF0";
  ell(-8, 1.4, 16.4, 4.6);
  const dr = (w, h, c) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(-8 - w, 0);
    ctx.lineTo(-8 - w, -h + w);
    ctx.arc(-8, -h + w, w, Math.PI, 0);
    ctx.lineTo(-8 + w, 0);
    ctx.ellipse(-8, 0, w, 1.8, 0, 0, Math.PI);
    ctx.fill();
  };
  dr(14, 40, "#B98A84");
  dr(13.4, 39.4, "#FFFAF0");
  dr(10.4, 36, "#7D4C6C");
  dr(9.6, 35.4, "#B96C78");
  ctx.fillStyle = "#D08A8C";
  rr(-17, -26, 4.6, 26, 1);
  ctx.fill();
  rr(-10.6, -34, 4.4, 35, 1);
  ctx.fill();
  rr(-4.4, -31, 3.6, 31, 1);
  ctx.fill();
  ctx.fillStyle = "#FFFAF0";
  circ(-8, -25, 4.6);
  ctx.fillStyle = "#FFE3A3";
  circ(-8, -25, 3.4);
  ctx.fillStyle = "#F2B84B";
  circ(-1.6, -14, 1.5);
  // okna i skrzynki z kwiatami
  weOkno(-32, -30, 5.4);
  weOkno(17, -30, 5.4);
  for (const x of [-32, 17]) {
    ctx.fillStyle = "#A65F64";
    rr(x - 8, -21, 16.6, 5, 2);
    ctx.fill();
    ctx.fillStyle = "#D98A7C";
    rr(x - 8, -21.6, 15, 4, 2);
    ctx.fill();
    weKwiat(x - 5, -23, 2.8, "#94C4F2");
    weKwiat(x, -24, 3, "#fff");
    weKwiat(x + 5, -23, 2.8, "#94C4F2");
  }
  // druty wbite w kłębek (za kopułą)
  for (const [x0, y0, x1, y1, c, d] of [
    [10, -88, 38, -132, "#94C4F2", "#5F94D0"],
    [-4, -92, 8, -142, "#FBE0A0", "#E3AE55"],
  ]) {
    ozLinia("#C7A9A6", 4.4, () => {
      ctx.moveTo(x0 + 1, y0 + 1);
      ctx.lineTo(x1 + 1, y1 + 1);
    });
    ozLinia("#FFF6E8", 3, () => {
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
    });
    ctx.fillStyle = d;
    circ(x1 + 0.7, y1 + 0.8, 5);
    ctx.fillStyle = c;
    circ(x1, y1, 4.6);
    ctx.fillStyle = "rgba(255,255,255,.6)";
    circ(x1 - 1.4, y1 - 1.6, 1.6);
  }
  // dach: wielki kłębek z dzierganym brzegiem
  weKopula(-8, -57, 49, 53, 13, WE_KOR);
  weBrzeg(-8, -55, 48, 13, 17, 3.9, "#F8BC9C");
  // luźna nitka i kłębki przy progu
  for (const [c, w, o] of [
    ["#C96F66", 3.2, 0.8],
    ["#F8BC9C", 2, 0],
  ])
    ozLinia(c, w, () => {
      ctx.moveTo(-54 + o, -54);
      ctx.bezierCurveTo(-60 + o, -34, -46 + o, -22, -52 + o, -6 + o);
      ctx.bezierCurveTo(-56, 3 + o, -46, 7 + o, -38, 3 + o);
    });
  weKlebek(-34, 0, 8.4, WE_KOR);
  weKlebek(34, 1, 7.4, ["#5F94D0", "#94C4F2", "#BFDEFA", "#E1F0FD"]);
  weKlebek(45, 4, 5.4, WE_LIL);
};
