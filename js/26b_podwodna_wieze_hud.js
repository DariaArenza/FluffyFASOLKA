// 26b_podwodna_wieze_hud.js — Podwodna twierdza, część 2: wieże, stworzenia, algi, zator, ruiny, miny, kryształy energii,
// pociski, liście pierwszego planu, prądy i bąbelki, HUD, menu budowy, ekran wyboru mapy i ekran końca. Główna funkcja: drawTD().
// Stałe wspólne (TDUI, TDF, TDui, tdTf) są w 26_podwodna_wyglad.js.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
function tdTower(w) {
  const { x, y, k, lv } = w,
    anim = w.anim,
    charge = TD.mode === "wave" && w.cd < 0.3 && !w.stun ? 1 - w.cd / 0.3 : 0;
  ctx.fillStyle = "rgba(40,30,90,.25)";
  ell(x, y + 1, 13, 4.5);
  // wysokie poziomy: złota poświata (od 4.), a na 5. także krążąca iskra
  if (lv >= 3) {
    const p = 0.5 + 0.5 * Math.sin(2.5 * T + x);
    ctx.fillStyle = `rgba(255,226,140,${0.16 + 0.1 * p})`;
    circ(x, y - 22, 20);
    ctx.strokeStyle = `rgba(255,214,110,${0.55 + 0.3 * p})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(x, y, 16, 6.5, 0, 0, 6.283);
    ctx.stroke();
  }
  if (k === "kr") {
    // Kryształowa: unoszący się kryształ na kamiennym cokole
    ctx.fillStyle = TDC.stoneD;
    rr(x - 11, y - 9, 22, 10, 3);
    ctx.fill();
    ctx.fillStyle = TDC.stone;
    rr(x - 11, y - 11, 22, 7, 3);
    ctx.fill();
    ctx.fillStyle = TDC.stoneL;
    rr(x - 9, y - 11, 18, 2, 1);
    ctx.fill();
    const h = 18 + 4 * lv,
      hw = 6 + lv,
      cy = y - 13 - h / 2 - 2 * Math.sin(2 * T + x);
    if (charge > 0) {
      ctx.fillStyle = `rgba(169,230,250,${0.35 * charge})`;
      circ(x, cy, 10 + 6 * charge);
    }
    ctx.fillStyle = TDC.crysD;
    ctx.beginPath();
    ctx.moveTo(x, cy - h / 2);
    ctx.lineTo(x - hw, cy - h / 5);
    ctx.lineTo(x - hw, cy + h / 4);
    ctx.lineTo(x, cy + h / 2);
    ctx.fill();
    ctx.fillStyle = TDC.crys;
    ctx.beginPath();
    ctx.moveTo(x, cy - h / 2);
    ctx.lineTo(x + hw, cy - h / 5);
    ctx.lineTo(x + hw, cy + h / 4);
    ctx.lineTo(x, cy + h / 2);
    ctx.fill();
    ctx.fillStyle = TDC.crysL;
    ctx.beginPath();
    ctx.moveTo(x, cy - h / 2);
    ctx.lineTo(x + 3, cy - h / 5);
    ctx.lineTo(x, cy + h / 6);
    ctx.fill();
    if (lv > 0) {
      ctx.fillStyle = TDC.crys;
      ctx.beginPath();
      ctx.moveTo(x - 10, y - 10);
      ctx.lineTo(x - 13, y - 19);
      ctx.lineTo(x - 7, y - 11);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x + 10, y - 10);
      ctx.lineTo(x + 13, y - 18);
      ctx.lineTo(x + 7, y - 11);
      ctx.fill();
    }
  } else if (k === "ko") {
    // Koralowa: trzy ramiona, które rozchylają się przy strzale
    ctx.fillStyle = TDC.rockD;
    ell(x, y - 4, 12, 6);
    ctx.fillStyle = TDC.rock;
    ell(x, y - 6, 11, 5);
    const spread = 0.35 + 0.35 * anim,
      size = 1 + 0.12 * lv;
    ctx.strokeStyle = TDC.coral1;
    ctx.lineCap = "round";
    for (const i of [-1, 0, 1]) {
      const a = -1.57 + i * spread,
        ex = x + Math.cos(a) * 14 * size,
        ey = y - 8 + Math.sin(a) * 14 * size;
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.moveTo(x, y - 8);
      ctx.quadraticCurveTo(x + 4 * i, y - 14, ex, ey);
      ctx.stroke();
      ctx.fillStyle = i === 0 ? "#FFC3DA" : TDC.coral1;
      circ(ex, ey, 3.2);
      if (lv > 1) {
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo((x + ex) / 2, (y - 8 + ey) / 2);
        ctx.lineTo((x + ex) / 2 + 6 * (i || 1), (y - 8 + ey) / 2 - 4);
        ctx.stroke();
      }
    }
    ctx.fillStyle = "#E86E9C";
    ell(x, y - 10, 5, 4);
    ctx.fillStyle = "#FFD6E6";
    circ(x - 1.5, y - 11, 1.4);
    if (lv > 0) {
      ctx.fillStyle = TDC.coral2;
      circ(x - 9, y - 7, 2.6);
      circ(x + 9, y - 7, 2.6);
    }
  } else if (k === "ba") {
    // Bąbelkowa: duża bańka nad kamieniem
    ctx.fillStyle = TDC.stoneD;
    rr(x - 8, y - 10, 16, 11, 3);
    ctx.fill();
    ctx.fillStyle = TDC.stone;
    rr(x - 9, y - 12, 18, 5, 2.5);
    ctx.fill();
    const r = 9 + lv + 1.2 * anim,
      cy = y - 14 - r;
    ctx.fillStyle = "rgba(181,151,232,.55)";
    circ(x, cy, r);
    ctx.fillStyle = "rgba(205,238,255,.55)";
    circ(x, cy, r - 2.5);
    ctx.fillStyle = "rgba(255,255,255,.8)";
    circ(x - r * 0.4, cy - r * 0.4, 2.2);
    for (let i = 0; i < 2 + lv; i++) {
      const p = (0.9 * T + i / (2 + lv)) % 1;
      ctx.fillStyle = `rgba(255,255,255,${0.7 * (1 - p)})`;
      circ(x + 3 * Math.sin(5 * p + i), cy + r * 0.6 - 1.5 * r * p, 1.4);
    }
    if (TD.mode === "wave") {
      const p = (1.2 * T) % 1;
      ctx.strokeStyle = `rgba(190,236,255,${0.4 * (1 - p)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(x, cy, r + 6 * p + 2, 0, 6.283);
      ctx.stroke();
    }
  } else if (k === "st") {
    // Strażnica: latarnia na kolumnie
    const h = 22 + 4 * lv;
    ctx.fillStyle = TDC.stoneD;
    rr(x - 8, y - 6, 16, 7, 2);
    ctx.fill();
    ctx.fillStyle = TDC.stone;
    ctx.fillRect(x - 5, y - h, 10, h - 4);
    ctx.fillStyle = TDC.stoneL;
    ctx.fillRect(x - 3.5, y - h, 2, h - 4);
    ctx.fillStyle = TDC.stoneD;
    rr(x - 7, y - h - 3, 14, 4, 1.5);
    ctx.fill();
    const cy = y - h - 10,
      glow = Math.max(anim, 0.25 + 0.1 * Math.sin(3 * T));
    ctx.fillStyle = `rgba(255,214,130,${0.25 + 0.4 * glow})`;
    circ(x, cy, 9 + 6 * glow);
    ctx.fillStyle = TDC.rockDD;
    rr(x - 6, cy - 8, 12, 3.5, 1.5);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - 4, cy - 8);
    ctx.lineTo(x, cy - 12);
    ctx.lineTo(x + 4, cy - 8);
    ctx.fill();
    ctx.fillStyle = anim > 0.3 ? "#FFF3C6" : TDC.lamp;
    rr(x - 4.5, cy - 4.5, 9, 9, 2.5);
    ctx.fill();
    ctx.fillStyle = TDC.rockDD;
    rr(x - 6, cy + 4.5, 12, 3, 1.2);
    ctx.fill();
    if (lv > 0) {
      ctx.fillStyle = "#8E6CCB";
      ctx.fillRect(x + 5, y - h + 2, 5, 8);
    }
  } else tdTowerMore(w, x, y, k, lv, anim, charge);
  if (lv === 4) {
    const a = 2.2 * T + x;
    ctx.fillStyle = "#FFF1B8";
    tdStar(x + 15 * Math.cos(a), y - 22 + 6 * Math.sin(a), 2.4);
  }
  // kropki poziomu (mutacje mają fioletowe)
  ctx.fillStyle = TD_TOWERS[k].mut ? "#E9B8FF" : "#FFE79A";
  for (let i = 0; i < lv; i++) circ(x - 3 * (lv - 1) + 6 * i, y + 5, 1.8);
  // ogłuszenie przez płaszczkę
  if (w.stun > 0) {
    ctx.fillStyle = "rgba(70,60,120,.35)";
    ell(x, y - 14, 13, 16);
    ctx.fillStyle = "#FFE79A";
    for (let i = 0; i < 3; i++) {
      const a = 4 * T + 2.09 * i;
      tdStar(x + 10 * Math.cos(a), y - 34 + 3 * Math.sin(a), 2.6);
    }
    // kółko odliczania: ile jeszcze wieża będzie ogłuszona
    const left = Math.min(1, w.stun / (w.stunMax || 1.6));
    ctx.strokeStyle = "rgba(255,255,255,.55)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y + 6, 15, 0, 6.283);
    ctx.stroke();
    ctx.strokeStyle = "#FFD27A";
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(x, y + 6, 15, -1.57, -1.57 + 6.283 * left);
    ctx.stroke();
  }
}
// Kamienny cokół wspólny dla nowych wież
function tdPlinth(x, y, c1, c2) {
  ctx.fillStyle = c1 || TDC.stoneD;
  rr(x - 11, y - 9, 22, 10, 3);
  ctx.fill();
  ctx.fillStyle = c2 || TDC.stone;
  rr(x - 11, y - 11, 22, 7, 3);
  ctx.fill();
  ctx.fillStyle = TDC.stoneL;
  rr(x - 9, y - 11, 18, 2, 1);
  ctx.fill();
}
// Perłopław (farma) i wieże z mutacji
function tdTowerMore(w, x, y, k, lv, anim, charge) {
  const t = T + x * 0.01;
  if (k === "fa") {
    // Perłopław: duży małż na kamieniu, uchyla muszlę, a w środku rośnie kryształek
    tdPlinth(x, y);
    const left = w.gen && TD.mode === "wave" ? 1 - w.gen / tdStat(w, "gen") : 0.3,
      open = 0.25 + 0.35 * Math.max(anim, 0.5 + 0.5 * Math.sin(1.6 * t)) * 0.6 + 0.25 * anim,
      sw = 13 + lv;
    ctx.fillStyle = "#E59BC0";
    ctx.beginPath();
    ctx.ellipse(x, y - 13, sw, 6, 0, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = "#F6C9DF";
    ctx.beginPath();
    ctx.ellipse(x, y - 13, sw - 2, 4.5, 0, 0, Math.PI);
    ctx.fill();
    // kryształek rośnie w środku
    const cs = 3 + 5 * left;
    ctx.fillStyle = `rgba(169,230,250,${0.35 + 0.4 * left})`;
    circ(x, y - 16, cs + 4);
    ctx.fillStyle = TDC.crysD;
    ctx.beginPath();
    ctx.moveTo(x, y - 16 - cs * 1.4);
    ctx.lineTo(x - cs * 0.8, y - 16);
    ctx.lineTo(x, y - 14);
    ctx.fill();
    ctx.fillStyle = TDC.crys;
    ctx.beginPath();
    ctx.moveTo(x, y - 16 - cs * 1.4);
    ctx.lineTo(x + cs * 0.8, y - 16);
    ctx.lineTo(x, y - 14);
    ctx.fill();
    // górna połówka muszli
    ctx.save();
    ctx.translate(x, y - 13);
    ctx.rotate(-open * 0.5);
    ctx.fillStyle = "#D483AE";
    ctx.beginPath();
    ctx.ellipse(sw * 0.15, 0, sw, 8 + lv, 0, Math.PI, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = "#F3B6D3";
    ctx.lineWidth = 1.3;
    for (const a of [-0.9, -0.35, 0.2, 0.75]) {
      ctx.beginPath();
      ctx.moveTo(sw * 0.15, 0);
      ctx.lineTo(sw * 0.15 + Math.sin(a) * sw * 0.9, -Math.cos(a) * (7 + lv));
      ctx.stroke();
    }
    ctx.restore();
    if (lv > 1) {
      ctx.fillStyle = "#FFF6FB";
      circ(x - sw + 2, y - 11, 1.8);
      circ(x + sw - 1, y - 11, 1.5);
    }
    return;
  }
  // poświata mutacji
  const p = 0.5 + 0.5 * Math.sin(3 * t);
  if (k === "dia") {
    // Diamentowa iglica: wysoki fioletowo-biały diament z fasetami
    tdPlinth(x, y, "#6F64BE", "#9C93D8");
    const h = 30 + 3 * lv,
      hw = 7 + 0.5 * lv,
      cy = y - 14 - h / 2 - 1.5 * Math.sin(2 * t);
    ctx.fillStyle = `rgba(214,200,255,${0.25 + 0.2 * Math.max(charge, p * 0.5)})`;
    circ(x, cy, 12 + 5 * charge);
    ctx.fillStyle = "#9C8BE6";
    ctx.beginPath();
    ctx.moveTo(x, cy - h / 2);
    ctx.lineTo(x - hw, cy - h / 6);
    ctx.lineTo(x, cy + h / 2);
    ctx.fill();
    ctx.fillStyle = "#C3B6F5";
    ctx.beginPath();
    ctx.moveTo(x, cy - h / 2);
    ctx.lineTo(x + hw, cy - h / 6);
    ctx.lineTo(x, cy + h / 2);
    ctx.fill();
    ctx.fillStyle = "#F1ECFF";
    ctx.beginPath();
    ctx.moveTo(x, cy - h / 2);
    ctx.lineTo(x + 3, cy - h / 6);
    ctx.lineTo(x, cy + h / 8);
    ctx.fill();
    ctx.fillStyle = "#B6A6F0";
    for (const sx of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(x + 9 * sx, y - 10);
      ctx.lineTo(x + 14 * sx, y - 24);
      ctx.lineTo(x + 5 * sx, y - 12);
      ctx.fill();
    }
    ctx.fillStyle = "#FFF1B8";
    tdStar(x + 3, cy - h / 4, 1.6 + p);
  } else if (k === "uk") {
    // Parzący ukwiał: różowo-zielone ramiona z trującymi końcówkami
    ctx.fillStyle = TDC.rockD;
    ell(x, y - 4, 13, 6);
    ctx.fillStyle = TDC.rock;
    ell(x, y - 6, 12, 5);
    const n = 9,
      len = 15 + 1.5 * lv + 3 * anim;
    ctx.lineCap = "round";
    for (let i = 0; i < n; i++) {
      const a = -1.57 + (i - (n - 1) / 2) * 0.3 + 0.12 * Math.sin(3 * t + i),
        ex = x + Math.cos(a) * len,
        ey = y - 9 + Math.sin(a) * len;
      ctx.strokeStyle = i % 2 ? "#F58DB8" : "#E86E9C";
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.moveTo(x + (i - 4) * 1.6, y - 9);
      ctx.quadraticCurveTo(x + (i - 4) * 3, ey + 4, ex, ey);
      ctx.stroke();
      ctx.fillStyle = "#B6E37A";
      circ(ex, ey, 2.3);
    }
    ctx.fillStyle = "#C85A8A";
    ell(x, y - 10, 6, 3.5);
    ctx.fillStyle = "#8BCB5E";
    ell(x, y - 10.5, 3, 1.6);
  } else if (k === "wir") {
    // Wir: kamienna misa, w której kręci się spirala wody
    ctx.fillStyle = TDC.stoneD;
    ell(x, y - 5, 15, 7);
    ctx.fillStyle = TDC.stone;
    ell(x, y - 8, 15, 6.5);
    ctx.fillStyle = "#5FA8E0";
    ell(x, y - 8.5, 12, 5);
    const rot = 4 * t;
    ctx.strokeStyle = "rgba(230,250,255,.9)";
    ctx.lineWidth = 1.6;
    ctx.lineCap = "round";
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      for (let s2 = 0; s2 <= 1; s2 += 0.1) {
        const a = rot + i * 2.09 + s2 * 3.2,
          r = 2 + 9 * s2;
        ctx.lineTo(x + Math.cos(a) * r, y - 8.5 + Math.sin(a) * r * 0.42);
      }
      ctx.stroke();
    }
    // słup wody nad misą
    const hh = 14 + 2 * lv + 4 * anim;
    ctx.fillStyle = `rgba(190,236,255,${0.35 + 0.2 * p})`;
    ctx.beginPath();
    ctx.moveTo(x - 7, y - 9);
    ctx.quadraticCurveTo(x - 2 + 3 * Math.sin(5 * t), y - 9 - hh / 2, x - 4, y - 9 - hh);
    ctx.lineTo(x + 4, y - 9 - hh);
    ctx.quadraticCurveTo(x + 2 + 3 * Math.sin(5 * t + 1), y - 9 - hh / 2, x + 7, y - 9);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.8)";
    for (let i = 0; i < 3; i++) {
      const q = (1.3 * t + i / 3) % 1;
      circ(x + 4 * Math.sin(8 * q + i), y - 10 - hh * q, 1.3);
    }
  } else if (k === "lm") {
    // Latarnia morska: biało-różowa wieża w paski z obracającym się światłem
    const h = 30 + 3 * lv;
    ctx.fillStyle = TDC.stoneD;
    rr(x - 9, y - 6, 18, 7, 2);
    ctx.fill();
    ctx.fillStyle = "#FBF4FA";
    ctx.beginPath();
    ctx.moveTo(x - 7, y - 4);
    ctx.lineTo(x - 4.5, y - h);
    ctx.lineTo(x + 4.5, y - h);
    ctx.lineTo(x + 7, y - 4);
    ctx.fill();
    ctx.fillStyle = "#EE8DB4";
    for (let i = 0; i < 3; i++) {
      const y0 = y - 6 - (i + 0.3) * (h / 3.4),
        f0 = (y - y0) / h;
      ctx.fillRect(x - 7 + 2.5 * f0, y0 - 4, 14 - 5 * f0, 4);
    }
    const cy = y - h - 7,
      a = 2.2 * t;
    ctx.fillStyle = `rgba(255,236,170,${0.2 + 0.3 * Math.max(anim, 0.4)})`;
    ctx.beginPath();
    ctx.moveTo(x, cy);
    ctx.arc(x, cy, 26, a - 0.25, a + 0.25);
    ctx.fill();
    ctx.fillStyle = `rgba(255,214,130,${0.35 + 0.35 * Math.max(anim, p * 0.5)})`;
    circ(x, cy, 8 + 3 * anim);
    ctx.fillStyle = TDC.rockDD;
    rr(x - 6, cy - 8, 12, 3, 1.5);
    ctx.fill();
    ctx.fillStyle = anim > 0.3 ? "#FFF6D0" : TDC.lamp;
    rr(x - 4, cy - 5, 8, 9, 2);
    ctx.fill();
  } else if (k === "lod") {
    // Lodowy kryształ: błękitne sople wokół lodowego rdzenia
    tdPlinth(x, y, "#6FA3D6", "#A6CCEE");
    const cy = y - 26 - 2 * Math.sin(2 * t) - lv;
    ctx.fillStyle = `rgba(214,246,255,${0.3 + 0.25 * Math.max(charge, p * 0.4)})`;
    circ(x, cy, 13 + 4 * charge);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 + 0.4 * t,
        l2 = 9 + lv;
      ctx.fillStyle = i % 2 ? "#BFEAFF" : "#E6F9FF";
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a - 0.35) * 3, cy + Math.sin(a - 0.35) * 3);
      ctx.lineTo(x + Math.cos(a) * l2, cy + Math.sin(a) * l2);
      ctx.lineTo(x + Math.cos(a + 0.35) * 3, cy + Math.sin(a + 0.35) * 3);
      ctx.fill();
    }
    ctx.fillStyle = "#8FD3F5";
    circ(x, cy, 4);
    ctx.fillStyle = "#fff";
    circ(x - 1.2, cy - 1.2, 1.3);
    ctx.fillStyle = "#CFEFFF";
    for (const sx of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(x + 8 * sx, y - 10);
      ctx.lineTo(x + 11 * sx, y - 20);
      ctx.lineTo(x + 5 * sx, y - 11);
      ctx.fill();
    }
  }
}
function tdStar(x, y, r) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -1.57 + (i * Math.PI) / 5,
      d = i % 2 ? 0.45 * r : r;
    ctx.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
  }
  ctx.closePath();
  ctx.fill();
}
function tdEnemy(e) {
  const type = e.t,
    wob = Math.sin(6 * T + e.ph);
  let x = e.x,
    y = e.y + e.off;
  if (type === "jelly") y -= 10 + 3 * Math.sin(2.5 * T + e.ph);
  else if (e.k === "b") x += 3 * Math.sin(7 * T + e.ph);
  // W kolumnie bąbelków stworzenia płyną pionowo – nie odwracamy ich.
  const face = e.k === "b" ? 1 : e.dir || 1;
  ctx.fillStyle = "rgba(30,26,90,.2)";
  if (type !== "jelly" && e.k !== "b") ell(x, e.y + tdLift(type) + TD_EN[type].r * 0.35, TD_EN[type].r * 0.8, 2.4);
  ctx.save();
  ctx.translate(x, y);
  if (type === "fish") {
    ctx.scale(face, 1);
    ctx.fillStyle = "#F4A949";
    ctx.beginPath();
    ctx.moveTo(-5, 0);
    ctx.lineTo(-10, -4 + wob);
    ctx.lineTo(-10, 4 + wob);
    ctx.fill();
    ctx.fillStyle = "#FFC861";
    ell(0, 0, 7, 4.6);
    ctx.fillStyle = "#FFE3A6";
    ell(1, 1.6, 5, 2.2);
    ctx.fillStyle = "#F4A949";
    ell(-1, -4, 3, 1.4, -0.2);
    ctx.fillStyle = TDC.ink;
    circ(3.6, -0.8, 1.2);
  } else if (type === "puff") {
    const r = e.inflated && e.infl > 0 ? 13 : e.inflated ? 11 : 9;
    if (e.inflated) {
      ctx.fillStyle = "#E07C9C";
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5 + 0.3;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a - 0.15) * r, Math.sin(a - 0.15) * r);
        ctx.lineTo(Math.cos(a) * (r + 4), Math.sin(a) * (r + 4));
        ctx.lineTo(Math.cos(a + 0.15) * r, Math.sin(a + 0.15) * r);
        ctx.fill();
      }
    }
    ctx.scale(face, 1);
    ctx.fillStyle = "#F7A1B8";
    circ(0, 0, r);
    ctx.fillStyle = "#FBD3DE";
    ell(1, 0.45 * r, 0.7 * r, 0.4 * r);
    ctx.fillStyle = "#E88AA6";
    ell(-r + 1, 0, 3, 5 + wob);
    ell(1, -r + 1, 3.5, 2);
    ctx.fillStyle = "#fff";
    circ(0.35 * r, -0.25 * r, 3);
    ctx.fillStyle = TDC.ink;
    circ(0.42 * r, -0.25 * r, 1.7);
    ctx.fillStyle = "#E86E9C";
    ell(0.75 * r, 0.25 * r, 1.8, 1.2);
  } else if (type === "jelly") {
    // jasna, pulsująca poświata – meduza nie ginie na lawendowym tle
    const glow = 0.5 + 0.5 * Math.sin(3 * T + e.ph);
    ctx.fillStyle = `rgba(214,246,255,${0.22 + 0.12 * glow})`;
    circ(0, 1, 15 + 1.5 * glow);
    ctx.fillStyle = `rgba(240,252,255,${0.3 + 0.12 * glow})`;
    circ(0, 0, 11.5);
    ctx.strokeStyle = "#EAD9FF";
    ctx.lineWidth = 1.6;
    ctx.lineCap = "round";
    for (let i = -3; i <= 3; i += 2) {
      ctx.beginPath();
      ctx.moveTo(1.8 * i, 2);
      for (let k = 1; k <= 4; k++) ctx.lineTo(1.8 * i + 1.6 * Math.sin(4 * T + k + i + e.ph), 2 + 3 * k);
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(217,189,245,.97)";
    ctx.beginPath();
    ctx.ellipse(0, 2, 9 + 0.8 * wob, 9, 0, Math.PI, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.85)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(0, 2, 9 + 0.8 * wob, 9, 0, 1.15 * Math.PI, 1.85 * Math.PI);
    ctx.stroke();
    ctx.fillStyle = "#C9A6EE";
    ell(0, 2, 9 + 0.8 * wob, 2);
    ctx.fillStyle = "rgba(255,255,255,.55)";
    ell(-3, -3, 3, 2);
    ctx.fillStyle = TDC.ink;
    circ(-2.4, -1, 1);
    circ(2.4, -1, 1);
  } else if (type === "eel") {
    // Węgorz: długie, falujące ciało w zielono-żółte paski
    ctx.scale(face, 1);
    ctx.lineCap = "round";
    const seg = 7;
    let px = 7,
      py = 0;
    for (let i = 1; i <= seg; i++) {
      const nx = 7 - i * 3.2,
        ny = 2.6 * Math.sin(9 * T + e.ph - i * 0.9);
      ctx.strokeStyle = i % 2 ? "#6FB86A" : "#8FD27A";
      ctx.lineWidth = 6 - i * 0.55;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(nx, ny);
      ctx.stroke();
      px = nx;
      py = ny;
    }
    ctx.fillStyle = "#F7E07A";
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px - 5, py - 3);
    ctx.lineTo(px - 4, py + 3);
    ctx.fill();
    ctx.fillStyle = "#8FD27A";
    ell(7, 0, 5, 3.4);
    ctx.fillStyle = "#F7E07A";
    ell(6, 1.6, 3.4, 1.2);
    ctx.fillStyle = "#fff";
    circ(9, -1, 1.5);
    ctx.fillStyle = TDC.ink;
    circ(9.4, -1, 0.8);
  } else if (type === "crab") {
    // Krab pancerny: czerwona skorupa z płytkami pancerza i szczypcami
    const step = Math.sin(10 * T + e.ph);
    ctx.strokeStyle = "#C2475C";
    ctx.lineWidth = 1.8;
    ctx.lineCap = "round";
    for (const sx of [-1, 1])
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(sx * (3 + 2.5 * i), 2);
        ctx.lineTo(sx * (8 + 2.5 * i), 6 + (i % 2 ? step : -step));
        ctx.stroke();
      }
    for (const sx of [-1, 1]) {
      ctx.fillStyle = "#E0566F";
      ell(sx * 11, -5 + (sx > 0 ? step : -step) * 0.8, 4, 3.2, sx * 0.4);
      ctx.fillStyle = "#F7F0F4";
      ctx.fillRect(sx * 11 - 0.6, -8.5, 1.2, 3);
    }
    ctx.fillStyle = "#C2475C";
    ell(0, 1, 10, 6.5);
    ctx.fillStyle = "#E86A7E";
    ell(0, -0.5, 9, 5.5);
    // płytki pancerza
    ctx.fillStyle = "#B8B2D8";
    rr(-6, -4.5, 12, 4.5, 2);
    ctx.fill();
    ctx.fillStyle = "#DCD7F2";
    rr(-5, -4.5, 10, 1.6, 1);
    ctx.fill();
    ctx.fillStyle = "#fff";
    circ(-2.6, -6.5, 1.8);
    circ(2.6, -6.5, 1.8);
    ctx.fillStyle = TDC.ink;
    circ(-2.6, -6.8, 0.9);
    circ(2.6, -6.8, 0.9);
  } else if (type === "horse") {
    // Konik morski: lecznicza zielona poświata, zawinięty ogon
    const glow = 0.5 + 0.5 * Math.sin(3 * T + e.ph);
    ctx.fillStyle = `rgba(170,240,190,${0.18 + 0.14 * glow})`;
    circ(0, 0, 14);
    ctx.scale(face, 1);
    ctx.fillStyle = "#F2B04A";
    ctx.beginPath();
    ctx.moveTo(1, -9);
    ctx.quadraticCurveTo(7, -6, 5, 0);
    ctx.quadraticCurveTo(3, 6, -2, 8);
    ctx.quadraticCurveTo(-6, 10, -4, 13);
    ctx.quadraticCurveTo(-1, 15, 0, 12);
    ctx.quadraticCurveTo(-3, 11, -1, 9);
    ctx.quadraticCurveTo(-5, 4, -4, -2);
    ctx.quadraticCurveTo(-3, -8, 1, -9);
    ctx.fill();
    ctx.fillStyle = "#FFD27A";
    ell(1.5, 0, 2.5, 5);
    ctx.fillStyle = "#F2B04A";
    ell(4.5, -9, 5, 3, 0.25);
    ctx.fillStyle = "#E2903A";
    for (let i = 0; i < 4; i++) circ(-4.5, -6 + 3.5 * i, 1.4);
    ctx.fillStyle = "#fff";
    circ(4, -10, 1.6);
    ctx.fillStyle = TDC.ink;
    circ(4.4, -10, 0.85);
    // mały zielony krzyżyk – leczy
    ctx.fillStyle = `rgba(120,220,150,${0.6 + 0.4 * glow})`;
    ctx.fillRect(-1.2, -19, 2.4, 6);
    ctx.fillRect(-3, -17.2, 6, 2.4);
  } else {
    // płaszczka i boss
    const boss = type === "boss",
      sz = boss ? 1.9 : 1,
      dark = boss ? "#6B4FB3" : "#8E6CCB",
      light = boss ? "#A58BE8" : "#B49BE6";
    ctx.scale(sz * face, sz);
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-8, 0);
    ctx.quadraticCurveTo(-16, 2 + 2 * wob, -22, -1);
    ctx.stroke();
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(10, 0);
    ctx.quadraticCurveTo(2, -6, -2, -13 - 3 * wob);
    ctx.quadraticCurveTo(-6, -4, -10, 0);
    ctx.quadraticCurveTo(-6, 4, -2, 13 + 3 * wob);
    ctx.quadraticCurveTo(2, 6, 10, 0);
    ctx.fill();
    ctx.fillStyle = light;
    ell(1, 0, 7, 4);
    ctx.fillStyle = "#fff";
    circ(6, -2.2, 1.6);
    circ(6, 2.2, 1.6);
    ctx.fillStyle = TDC.ink;
    circ(6.4, -2.2, 0.9);
    circ(6.4, 2.2, 0.9);
    if (boss) {
      ctx.fillStyle = "#7FE0F5";
      circ(-3, -6, 1.3);
      circ(-3, 6, 1.3);
      circ(-6, 0, 1.4);
      ctx.fillStyle = TDC.gold;
      ctx.beginPath();
      ctx.moveTo(-1, -3);
      ctx.lineTo(1, -5);
      ctx.lineTo(3, -3);
      ctx.lineTo(3, 3);
      ctx.lineTo(1, 5);
      ctx.lineTo(-1, 3);
      ctx.fill();
    }
  }
  ctx.restore();
  const r = TD_EN[type].r * (type === "puff" && e.inflated ? 1.35 : 1);
  if (e.slow > 0) {
    ctx.fillStyle = "rgba(200,240,255,.32)";
    circ(x, y, r + 4);
    ctx.fillStyle = "rgba(255,255,255,.6)";
    circ(x - 0.5 * r, y - 0.6 * r, 1.8);
  }
  if (e.poiT > 0) {
    ctx.fillStyle = "rgba(182,227,122,.3)";
    circ(x, y, r + 2);
    ctx.fillStyle = "rgba(160,215,95,.85)";
    circ(x + 0.6 * r * Math.sin(5 * T + e.ph), y - r - 2 - 3 * ((2 * T + e.ph) % 1), 1.5);
  }
  if (e.freeze > 0) {
    const a = Math.min(1, e.freeze / 0.4);
    ctx.fillStyle = `rgba(205,240,255,${0.38 * a})`;
    circ(x, y, r + 7);
    ctx.strokeStyle = `rgba(235,252,255,${0.8 * a})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(x, y, r + 7, 0, 6.283);
    ctx.stroke();
    ctx.fillStyle = `rgba(255,255,255,${0.85 * a})`;
    circ(x - 0.45 * (r + 7), y - 0.45 * (r + 7), 2.2);
  }
  if (e.hit > 0) {
    ctx.fillStyle = `rgba(255,255,255,${3 * e.hit})`;
    circ(x, y, r);
  }
  if (e.hp < e.max) {
    const boss = type === "boss",
      w = boss ? 48 : 18,
      h = boss ? 6 : 4,
      by = y - r - (type === "jelly" ? 7 : 8) - (boss ? 6 : 0);
    ctx.fillStyle = "rgba(255,255,255,.75)";
    rr(x - w / 2 - 1, by - 1, w + 2, h + 2, (h + 2) / 2);
    ctx.fill();
    ctx.fillStyle = "rgba(30,30,80,.45)";
    rr(x - w / 2, by, w, h, h / 2);
    ctx.fill();
    ctx.fillStyle = e.hp / e.max > 0.35 ? "#5FD08A" : "#FF7F9C";
    rr(x - w / 2, by, Math.max(h, (w * Math.max(0, e.hp)) / e.max), h, h / 2);
    ctx.fill();
  }
}
// Gęste algi (przeszkoda): pęk falujących wstęg wodorostów
function tdAlgae(x, y, s, alpha) {
  ctx.globalAlpha = alpha;
  for (let i = 0; i < 7; i++) tdFrond(x + (i - 3) * 6 * s, y + 6, (20 + 10 * ((0.37 * i) % 1)) * s, -Math.PI / 2 + (i - 3) * 0.12, 4 * s, i % 2 ? TDC.kelp : TDC.kelpD, i * 1.7);
  ctx.globalAlpha = 1;
}
function tdDrawRuinsDoor() {
  const { x, y, door } = TD.L.ruins,
    p = 0.5 + 0.5 * Math.sin(3 * T);
  if (TD.st.ruins) {
    ctx.fillStyle = `rgba(127,224,245,${0.35 + 0.3 * p})`;
    circ(x, y - 33, 4);
    return;
  }
  ctx.fillStyle = TDC.stoneD;
  rr(door - 7, y - 16, 14, 30, 3);
  ctx.fill();
  ctx.fillStyle = TDC.stone;
  rr(door - 7, y - 18, 14, 28, 3);
  ctx.fill();
  ctx.fillStyle = TDC.stoneL;
  ctx.fillRect(door - 5, y - 16, 2, 24);
  ctx.fillStyle = TD.en >= TD_RUIN ? `rgba(127,224,245,${0.5 + 0.5 * p})` : "rgba(160,150,210,.8)";
  ctx.beginPath();
  ctx.moveTo(door, y - 10);
  ctx.lineTo(door + 4, y - 4);
  ctx.lineTo(door, y + 2);
  ctx.lineTo(door - 4, y - 4);
  ctx.fill();
}
function tdDrawJam() {
  const { x, y } = TD.L.jam;
  for (const [dx, dy, r, c] of [
    [-9, -6, 9, TDC.rockL],
    [8, -5, 8, TDC.rock],
    [0, -13, 8, TDC.rockL],
    [-2, -3, 7, TDC.rockD],
  ]) {
    ctx.fillStyle = c;
    ell(x + dx, y + dy, r, 0.8 * r);
  }
  ctx.strokeStyle = TDC.rockDD;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x - 12, y - 8);
  ctx.lineTo(x - 7, y - 4);
  ctx.lineTo(x - 9, y);
  ctx.stroke();
  if (TD.en >= TD_JAM) {
    ctx.fillStyle = `rgba(127,224,245,${0.5 + 0.4 * Math.sin(4 * T)})`;
    tdStar(x, y - 26, 4);
  }
}
function tdDrawMine(x, y, armed) {
  if (!armed) {
    ctx.strokeStyle = "rgba(126,85,196,.5)";
    ctx.lineWidth = 1.4;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, 6.283);
    ctx.stroke();
    ctx.setLineDash([]);
    return;
  }
  const p = 1 + 0.08 * Math.sin(5 * T);
  ctx.fillStyle = "#7E55C4";
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + 0.2 * T;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a - 0.3) * 6, y - 4 + Math.sin(a - 0.3) * 6);
    ctx.lineTo(x + Math.cos(a) * 10 * p, y - 4 + Math.sin(a) * 10 * p);
    ctx.lineTo(x + Math.cos(a + 0.3) * 6, y - 4 + Math.sin(a + 0.3) * 6);
    ctx.fill();
  }
  ctx.fillStyle = "#9C6BD8";
  circ(x, y - 4, 6.5);
  ctx.fillStyle = "#FF8FB8";
  circ(x, y - 4, 2.2 * p);
}
// Zasięg wybranej wieży albo podpowiedź „tu postaw wieżę”
function tdDrawRange() {
  const m = TD.menu;
  if (m && (m.kind === "pad" || m.kind === "tower")) {
    const opt = m.pick >= 0 && m.opts[m.pick];
    let range = 0;
    if (m.kind === "tower") range = TD_TOWERS[m.ref.k].rng[m.ref.lv + (opt && opt.id === "up" ? 1 : 0)] || 0;
    else if (opt && TD_TOWERS[opt.id]) range = TD_TOWERS[opt.id].rng[0];
    if (range) {
      ctx.fillStyle = "rgba(200,240,255,.14)";
      circ(m.x, m.y - 12, range);
      ctx.strokeStyle = "rgba(220,248,255,.6)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(m.x, m.y - 12, range, 0, 6.283);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(255,255,255,.85)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(m.x, m.y, 18, 8, 0, 0, 6.283);
    ctx.stroke();
  }
  // Wolne kręgi: świecący pierścień i „+”, żeby było widać, gdzie można budować
  const p = 0.5 + 0.5 * Math.sin(4 * T),
    strong = TD.mode === "build";
  for (const pad of tdPads()) {
    if (tdTowerAt(pad.x, pad.y) || (m && m.x === pad.x && m.y === pad.y)) continue;
    ctx.strokeStyle = `rgba(150,240,255,${(strong ? 0.45 : 0.25) + 0.35 * p})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(pad.x, pad.y, 17 + 1.5 * p, 7.5 + 0.7 * p, 0, 0, 6.283);
    ctx.stroke();
    const by = pad.y - 16 - 2 * p;
    ctx.globalAlpha = strong ? 1 : 0.6;
    ctx.fillStyle = "rgba(255,253,248,.92)";
    circ(pad.x, by, 6.5);
    ctx.fillStyle = TDUI.acc;
    ctx.fillRect(pad.x - 3.5, by - 1, 7, 2);
    ctx.fillRect(pad.x - 1, by - 3.5, 2, 7);
    ctx.globalAlpha = 1;
  }
  // tryb łączenia: złoty krąg pod wybraną wieżą, pulsujące kręgi i nazwy mutacji nad sąsiadami
  const a = TD.merge;
  if (a && TD.towers.includes(a)) {
    ctx.strokeStyle = "#FFD27A";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(a.x, a.y, 19, 8.5, 0, 0, 6.283);
    ctx.stroke();
    ctx.font = TDF(800, 9);
    ctx.textAlign = "center";
    for (const b of tdMergeNear(a)) {
      ctx.strokeStyle = `rgba(233,184,255,${0.5 + 0.5 * p})`;
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y - 8);
      ctx.lineTo(b.x, b.y - 8);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(b.x, b.y, 18 + 2 * p, 8 + p, 0, 0, 6.283);
      ctx.stroke();
      const name = TD_TOWERS[tdMixOf(a.k, b.k)].n,
        tw = ctx.measureText(name).width + 10;
      ctx.fillStyle = "rgba(255,253,248,.92)";
      rr(b.x - tw / 2, b.y + 9, tw, 13, 6.5);
      ctx.fill();
      ctx.fillStyle = TDUI.violetD;
      ctx.fillText(name, b.x, b.y + 18.5);
    }
  }
}
function tdDrawShots() {
  for (const s of TD.shots) {
    if (s.k === "dia") {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(Math.atan2(s.tgt.y - s.y, s.tgt.x - s.x));
      ctx.fillStyle = "rgba(214,200,255,.5)";
      ell(-6, 0, 9, 2.4);
      ctx.fillStyle = "#F1ECFF";
      ctx.beginPath();
      ctx.moveTo(6, 0);
      ctx.lineTo(0, -3);
      ctx.lineTo(-5, 0);
      ctx.lineTo(0, 3);
      ctx.fill();
      ctx.restore();
    } else if (s.k === "lod") {
      ctx.fillStyle = "rgba(214,246,255,.6)";
      circ(s.x, s.y, 5);
      ctx.fillStyle = "#E6F9FF";
      tdStar(s.x, s.y, 4);
    } else if (s.k === "uk") {
      ctx.fillStyle = "#8BCB5E";
      tdStar(s.x, s.y, 4.5);
      ctx.fillStyle = "#E86E9C";
      circ(s.x, s.y, 1.8);
    } else if (s.k === "kr") {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(8 * T);
      ctx.fillStyle = TDC.crysL;
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.lineTo(2.5, 0);
      ctx.lineTo(0, 4);
      ctx.lineTo(-2.5, 0);
      ctx.fill();
      ctx.restore();
    } else if (s.k === "ko") {
      ctx.fillStyle = "#E86E9C";
      tdStar(s.x, s.y, 4.5);
      ctx.fillStyle = "#FFC3DA";
      circ(s.x, s.y, 1.6);
    } else {
      ctx.fillStyle = "rgba(205,240,255,.7)";
      circ(s.x, s.y, 4);
      ctx.fillStyle = "#fff";
      circ(s.x - 1.3, s.y - 1.3, 1.2);
    }
  }
  for (const g of TD.rings) {
    const p = g.t / g.max;
    if (g.k === "beam") {
      ctx.strokeStyle = g.c ? `rgba(255,190,225,${1 - p})` : `rgba(255,236,170,${1 - p})`;
      ctx.lineWidth = 3.5 * (1 - p) + 1;
      ctx.beginPath();
      ctx.moveTo(g.x, g.y);
      ctx.lineTo(g.x2, g.y2);
      ctx.stroke();
      ctx.fillStyle = `rgba(255,246,210,${0.8 * (1 - p)})`;
      circ(g.x2, g.y2, 5);
    } else if (g.k === "spl") {
      ctx.fillStyle = g.c === "poi" ? `rgba(170,220,110,${0.4 * (1 - p)})` : g.c ? `rgba(197,155,242,${0.4 * (1 - p)})` : `rgba(247,168,201,${0.35 * (1 - p)})`;
      circ(g.x, g.y, g.r * (0.5 + 0.5 * p));
    } else if (g.k === "power") {
      ctx.strokeStyle = `rgba(200,245,255,${0.7 * (1 - p)})`;
      ctx.lineWidth = 6 * (1 - p) + 1;
      ctx.beginPath();
      ctx.arc(g.x, g.y, 20 + g.r * p, 0, 6.283);
      ctx.stroke();
    } else if (g.k === "wir") {
      ctx.strokeStyle = `rgba(200,240,255,${0.55 * (1 - p)})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(g.x, g.y, g.r * (0.3 + 0.7 * p), g.r * (0.3 + 0.7 * p) * 0.8, 0, 0, 6.283);
      ctx.stroke();
      ctx.fillStyle = `rgba(150,210,245,${0.14 * (1 - p)})`;
      circ(g.x, g.y, g.r * (0.3 + 0.7 * p));
    } else if (g.k === "heal") {
      ctx.strokeStyle = `rgba(140,230,160,${0.6 * (1 - p)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(g.x, g.y, g.r * (0.4 + 0.6 * p), 0, 6.283);
      ctx.stroke();
    } else if (g.k === "stun") {
      ctx.strokeStyle = `rgba(200,170,255,${0.8 * (1 - p)})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(g.x, g.y, g.r * p, 0, 6.283);
      ctx.stroke();
    } else {
      ctx.fillStyle = `rgba(255,140,170,${0.4 * (1 - p)})`;
      circ(g.x, g.y, g.r * (0.6 + 0.4 * p));
    }
  }
  for (const p of TD.fx) {
    ctx.globalAlpha = Math.max(0, p.life / p.max);
    ctx.fillStyle = p.c;
    circ(p.x, p.y, p.r);
    if (p.bub) {
      ctx.fillStyle = "#fff";
      circ(p.x - 0.4 * p.r, p.y - 0.4 * p.r, 0.35 * p.r);
    }
  }
  ctx.globalAlpha = 1;
  ctx.font = TDF(800, 10);
  ctx.textAlign = "center";
  for (const t of TD.txt) {
    ctx.globalAlpha = 1 - t.t;
    ctx.fillStyle = "rgba(30,30,80,.5)";
    ctx.fillText(t.s, t.x + 0.8, t.y + 0.8);
    ctx.fillStyle = t.c;
    ctx.fillText(t.s, t.x, t.y);
  }
  ctx.globalAlpha = 1;
}
// Lekkie przygaszenie ozdób przy bokach ekranu, żeby stworzenia na trasie bardziej się wyróżniały
// (kryształy energii i wszystko, co ruchome, rysuje się później – zostają jasne)
function tdSideShade(f) {
  const w = (f.mx + 46 * f.sc) | 0;
  if (w <= 0) return;
  for (const left of [true, false]) {
    const x0 = left ? 0 : VW,
      g = ctx.createLinearGradient(x0, 0, left ? w : VW - w, 0);
    g.addColorStop(0, "rgba(29,44,120,.24)");
    g.addColorStop(1, "rgba(29,44,120,0)");
    ctx.fillStyle = g;
    ctx.fillRect(left ? 0 : VW - w, 0, w, VH);
  }
}
// Liście przy krawędziach ekranu (pierwszy plan, jak w lawendowej wieży)
function tdForeground(f) {
  const sc = tdScene();
  for (const p of sc.fg) {
    const left = p.side === "L",
      x = left ? -f.mx / f.sc - 8 : TD_W + f.mx / f.sc + 8,
      dir = left ? 1 : -1;
    // duże liście kelpu wychodzące zza krawędzi ekranu
    for (let i = 0; i < 4; i++) tdFrond(x, p.y + 4 * i, (30 + 8 * (i % 2)) * p.s, (left ? -0.35 : Math.PI + 0.35) + (i - 1.5) * 0.32 * dir, 5 * p.s, i % 2 ? "#2E6E74" : "#2A5F6A", p.y + i);
    if (p.wis) tdVine({ x: x + 10 * dir, y: p.y + 8, l: 34 * p.s, ph: p.y });
  }
}
// Zwisający wodorost z pęcherzykami powietrza
function tdVine(v) {
  tdFrond(v.x, v.y, v.l, Math.PI / 2, 2.8, TDC.kelpD, v.ph);
  const sw = 2.5 * Math.sin(1.4 * T + v.ph);
  ctx.fillStyle = TDC.kelp;
  for (let d = 9; d < v.l - 2; d += 9) circ(v.x + (sw * d) / v.l + (d % 18 ? 2.2 : -2.2), v.y + d, 1.8);
}
function tdDynamic(f) {
  const L = TD.L,
    st = TD.st,
    sc = tdScene();
  for (const v of sc.vines) tdVine(v);
  // bardzo delikatne refleksy światła na podestach, wolno wędrujące
  for (const [x0, x1, y] of sc.bands) {
    ctx.save();
    rr(Math.max(x0, -10), y - 22, Math.min(x1, TD_W + 10) - Math.max(x0, -10), 37, 8);
    ctx.clip();
    ctx.fillStyle = "rgba(255,255,255,.07)";
    for (let i = 0; i < 4; i++) {
      const f = (i * 0.29 + 0.012 * T + y * 0.0013) % 1;
      ell(x0 + (x1 - x0) * f, y - 4 + 9 * Math.sin(0.5 * T + i * 1.7), 16 + 6 * Math.sin(0.7 * T + i), 6, 0.2 * Math.sin(0.4 * T + i));
    }
    ctx.restore();
  }
  // prądy i bąbelki na aktywnej trasie
  for (const e of tdEdges()) {
    if (!tdEdgeOn(e)) continue;
    if (e.k === "b") {
      const y0 = Math.min(e.a[1], e.b[1]),
        y1 = Math.max(e.a[1], e.b[1]);
      for (let i = 0; i < 9; i++) {
        const p = (0.7 * T + i / 9) % 1;
        ctx.fillStyle = `rgba(240,252,255,${0.75 * Math.sin(Math.PI * p)})`;
        circ(e.a[0] + 5 * Math.sin(3 * p * 6.28 + i), y1 - 6 - (y1 - y0 - 12) * p, 1.6 + (i % 3));
      }
    } else if (e.k === "+" || e.k === "-") {
      const dx = e.b[0] - e.a[0],
        dy = e.b[1] - e.a[1],
        len = Math.hypot(dx, dy),
        fast = e.k === "+",
        ang = Math.atan2(dy, dx) + (fast ? 0 : Math.PI),
        shift = ((T * (fast ? 46 : 22)) % 30) * (fast ? 1 : -1);
      for (let s = 10; s < len - 6; s += 30) {
        const p = (s + shift + len) % len;
        if (p >= 8 && p <= len - 8) tdChevron(e.a[0] + (dx * p) / len, e.a[1] + (dy * p) / len - 1, ang, 1.2, fast ? "rgba(235,252,255,.85)" : "rgba(214,205,255,.8)");
      }
    }
  }
  if (L.ruins) tdDrawRuinsDoor();
  if (L.jam && !st.jam) tdDrawJam();
  L.algae.forEach((a, i) => {
    if (!st.alg[i]) return;
    tdAlgae(a.x, a.y, 1, 0.92);
    tdAlgae(a.pad[0], a.pad[1] - 2, 0.8, 0.95);
  });
  tdGate(L.gate[0], L.gate[1]);
  tdBase(L.base[0], L.base[1]);
  L.mines.forEach(([x, y], i) => tdDrawMine(x, y, st.mines[i]));
  tdDrawRange();
  // wieże, stworzenia i myszka – od tyłu do przodu
  const all = [...TD.towers.map((w) => ({ y: w.y, draw: () => tdTower(w) })), ...TD.enemies.map((e) => ({ y: e.y + 0.5, draw: () => tdEnemy(e) })), { y: L.mouse[1] + 0.2, draw: tdGuard }];
  all.sort((a, b) => a.y - b.y);
  for (const o of all) o.draw();
  tdDrawShots();
  tdForeground(f);
}

// ---------- interfejs ----------
// Przycisk w stylu okien gry: jasny, zaokrąglony, z miękkim cieniem. o: {primary, off, on, fs}
function tdBtn(x, y, w, h, label, fn, o) {
  o = o || {};
  const rad = Math.min(h / 2, 16),
    fill = o.off ? "rgba(255,253,248,.55)" : o.primary ? TDUI.acc : o.violet ? TDUI.violet : o.on ? "#FFF1C2" : TDUI.card,
    edge = o.off ? "rgba(67,63,122,.12)" : o.primary ? TDUI.accD : o.violet ? TDUI.violetD : TDUI.shadow;
  ctx.fillStyle = edge;
  rr(x, y + 2.5, w, h, rad);
  ctx.fill();
  ctx.fillStyle = fill;
  rr(x, y, w, h, rad);
  ctx.fill();
  ctx.fillStyle = o.off ? TDUI.sub : o.primary || o.violet ? "#fff" : TDUI.text;
  ctx.font = TDF(800, o.fs || 13);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x + w / 2, y + h / 2 + 0.5);
  ctx.textBaseline = "alphabetic";
  if (!o.off && fn) TDui.push({ x, y, w, h, fn });
}
function tdIco(kind, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  if (kind === "heart") {
    ctx.fillStyle = "#FF8FB0";
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.bezierCurveTo(-9, -1, -5, -8, 0, -3);
    ctx.bezierCurveTo(5, -8, 9, -1, 0, 6);
    ctx.fill();
  } else if (kind === "coin") {
    ctx.fillStyle = "#E3A52C";
    circ(0, 0.8, 6.5);
    ctx.fillStyle = TDC.gold;
    circ(0, 0, 6.5);
    ctx.fillStyle = "#FFE38A";
    circ(0, 0, 3.6);
    ctx.fillStyle = TDC.gold;
    ctx.fillRect(-0.8, -2.5, 1.6, 5);
  } else if (kind === "en") {
    ctx.fillStyle = TDC.crysD;
    ctx.beginPath();
    ctx.moveTo(0, -7);
    ctx.lineTo(-5, -1);
    ctx.lineTo(0, 7);
    ctx.fill();
    ctx.fillStyle = TDC.crys;
    ctx.beginPath();
    ctx.moveTo(0, -7);
    ctx.lineTo(5, -1);
    ctx.lineTo(0, 7);
    ctx.fill();
  } else if (kind === "wave") {
    ctx.strokeStyle = TDUI.acc;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    for (const yy of [-3, 2]) {
      ctx.beginPath();
      ctx.moveTo(-6, yy);
      ctx.quadraticCurveTo(-3, yy - 3, 0, yy);
      ctx.quadraticCurveTo(3, yy + 3, 6, yy);
      ctx.stroke();
    }
  }
  ctx.restore();
}
// Licznik jak w HUD platformówki: jasna pigułka, ikona i ciemny tekst
function tdChip(x, y, w, ico, txt) {
  ctx.fillStyle = TDUI.chip;
  rr(x, y, w, 30, 15);
  ctx.fill();
  tdIco(ico, x + 16, y + 15, 1);
  ctx.fillStyle = C.ink;
  ctx.font = TDF(700, 14);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(txt, x + 29, y + 16);
  ctx.textBaseline = "alphabetic";
}
function tdHUD() {
  tdChip(10, 10, 62, "heart", String(TD.lives));
  tdChip(78, 10, 76, "coin", String(TD.coins));
  tdChip(160, 10, 56, "en", String(TD.en));
  // pasek zdrowia Wielkiej płaszczki, gdy jest na mapie
  const boss = TD.enemies.find((e) => e.t === "boss" && e.hp > 0);
  if (boss) {
    const bx = 10,
      bw = VW - 20,
      by = 46;
    ctx.fillStyle = TDUI.chip;
    rr(bx, by, bw, 22, 11);
    ctx.fill();
    ctx.fillStyle = TDUI.text;
    ctx.font = TDF(800, 11);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("Wielka płaszczka", bx + 10, by + 11.5);
    const tx = bx + 112,
      tw = bw - 122;
    ctx.fillStyle = "rgba(30,30,80,.25)";
    rr(tx, by + 7, tw, 8, 4);
    ctx.fill();
    ctx.fillStyle = boss.hp / boss.max > 0.35 ? TDUI.violet : TDUI.warn;
    rr(tx, by + 7, Math.max(8, (tw * boss.hp) / boss.max), 8, 4);
    ctx.fill();
    ctx.textBaseline = "alphabetic";
  }
  // dolny pasek
  const y = VH - 48;
  tdBtn(8, y, 62, 36, TD.back > 0 ? "Na pewno?" : "Mapy", () => (TD.back > 0 ? tdToSelect() : (TD.back = 2.5)), { fs: TD.back > 0 ? 11 : 13 });
  ctx.fillStyle = TDUI.chip;
  rr(76, y, VW - 76 - 176, 36, 16);
  ctx.fill();
  tdIco("wave", 92, y + 18, 1);
  ctx.textAlign = "left";
  ctx.fillStyle = C.ink;
  ctx.font = TDF(700, 13);
  ctx.fillText(`Fala ${TD.wave}/${TD.L.waves}`, 104, y + 16);
  ctx.fillStyle = TDUI.sub;
  ctx.font = TDF(600, 10);
  ctx.fillText(TD.mode === "wave" ? `wrogów: ${TD.enemies.length + TD.queue.length}` : "przerwa", 104, y + 29);
  tdBtn(VW - 166, y, 44, 36, "x" + TD.speed, () => ((TD.speed = TD.speed === 1 ? 2 : 1), tdSfx("fast")), { on: TD.speed === 2 });
  if (TD.mode === "build") tdBtn(VW - 116, y - 1 + Math.sin(5 * T), 108, 37, "▶ Fala " + (TD.wave + 1), tdStartWave, { primary: 1 });
  // w czasie fali: moc myszki (bańka dla wszystkich wrogów, raz na falę)
  else if (TD.mode === "wave" && TD.power) tdBtn(VW - 116, y - 1 + 0.8 * Math.sin(4 * T), 108, 37, "Bańka!", tdMousePower, { violet: 1 });
  else tdBtn(VW - 116, y, 108, 36, TD.mode === "wave" ? "Bańka użyta" : "Trwa fala…", null, { off: 1, fs: 12 });
  if (TD.mode === "build" && !TD.menu && TD.wave < TD.L.waves) tdWavePreview(y - 40);
  // komunikat w dymku, jak podpowiedzi w pozostałych biomach
  if (TD.msg) {
    const m = TD.msg;
    ctx.globalAlpha = Math.max(0, Math.min(1, m.t / 0.3, (m.max - m.t) / 0.2 + 0.2));
    ctx.font = TDF(700, 13);
    const w = Math.min(VW - 16, ctx.measureText(m.s).width + 32);
    ctx.fillStyle = TDUI.card;
    const my = boss ? 74 : 48; // pod paskiem bossa
    rr((VW - w) / 2, my, w, 30, 15);
    ctx.fill();
    ctx.fillStyle = TDUI.title;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(m.s, VW / 2, my + 15.5, VW - 30);
    ctx.textBaseline = "alphabetic";
    ctx.globalAlpha = 1;
  }
}
// Zapowiedź następnej fali: małe stworzenia i ich liczba
function tdWavePreview(y) {
  if (!TD.preview || TD.preview.w !== TD.wave) {
    const n = {};
    for (const [t] of tdWave(TD.L, TD.wave)) n[t] = (n[t] || 0) + 1;
    TD.preview = { w: TD.wave, list: TD_EORD.filter((t) => n[t]).map((t) => [t, n[t]]) };
  }
  const list = TD.preview.list,
    step = Math.max(34, Math.min(46, (VW - 104) / Math.max(1, list.length)));
  ctx.font = TDF(700, 12);
  const w = 80 + list.length * step;
  ctx.fillStyle = TDUI.chip;
  rr(8, y, w, 32, 16);
  ctx.fill();
  ctx.fillStyle = TDUI.sub;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("Nadpływa:", 18, y + 16.5);
  list.forEach(([t, c], i) => {
    const x = 92 + i * step;
    ctx.save();
    ctx.translate(x, y + 16);
    ctx.scale(t === "boss" ? 0.42 : 0.72, t === "boss" ? 0.42 : 0.72);
    tdEnemy({ t, x: 0, y: t === "jelly" ? 8 : 0, off: 0, dir: 1, ph: 0, k: "b", hp: 1, max: 1, slow: 0, hit: 0 });
    ctx.restore();
    ctx.fillStyle = C.ink;
    ctx.fillText("×" + c, x + 10, y + 16.5);
  });
  ctx.textBaseline = "alphabetic";
}
// Menu budowy wokół kręgu / wieży i panel z opisem nad dolnym paskiem
function tdMenuDraw(f) {
  const m = TD.menu;
  if (!m) return;
  m.opts.forEach((o, i) => {
    o.ok = o.okf ? o.okf() : true;
    if (o.hidden) return;
    const x = f.mx + o.x * f.sc,
      y = f.my + o.y * f.sc,
      picked = i === m.pick;
    ctx.fillStyle = TDUI.shadow;
    circ(x, y + 2.5, 19);
    ctx.fillStyle = picked ? "#FFE79A" : o.ok ? TDUI.card : "#E4DEF2";
    circ(x, y, 19);
    if (picked) {
      ctx.strokeStyle = "#F7B84A";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, 19, 0, 6.283);
      ctx.stroke();
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = o.ok ? 1 : 0.5;
    if (TD_TOWERS[o.id]) {
      ctx.scale(0.62, 0.62);
      tdTower({ k: o.id, x: 0, y: 14, lv: 0, anim: 0, cd: 1, stun: 0 });
    } else {
      ctx.fillStyle = TDUI.text;
      ctx.font = TDF(800, 16);
      ctx.textAlign = "center";
      ctx.fillText(o.ico, 0, 6);
    }
    ctx.restore();
    ctx.globalAlpha = 1;
    if (o.cost) {
      ctx.font = TDF(800, 10);
      ctx.textAlign = "center";
      const w = Math.max(30, ctx.measureText(o.cost).width + 12);
      ctx.fillStyle = TDUI.card;
      rr(x - w / 2, y + 13, w, 14, 7);
      ctx.fill();
      ctx.fillStyle = o.ok ? TDUI.text : TDUI.warn;
      ctx.fillText(o.cost, x, y + 23.5);
    }
    TDui.push({ x: x - 21, y: y - 21, w: 42, h: 42, fn: () => tdPick(i) });
  });
  const opt = m.pick >= 0 ? m.opts[m.pick] : null,
    y = VH - 48 - 80,
    w = VW - 16,
    info = opt ? opt.info : m.info;
  ctx.fillStyle = TDUI.shadow;
  rr(8, y + 3, w, 72, 16);
  ctx.fill();
  ctx.fillStyle = TDUI.card;
  rr(8, y, w, 72, 16);
  ctx.fill();
  ctx.textAlign = "left";
  ctx.fillStyle = TDUI.title;
  ctx.font = TDF(800, 14);
  ctx.fillText(info[0], 20, y + 22);
  ctx.fillStyle = TDUI.sub;
  ctx.font = TDF(600, 11);
  tdWrap(info[1], w - (opt && opt.act ? 130 : 30))
    .slice(0, 3)
    .forEach((line, i) => ctx.fillText(line, 20, y + 39 + 13 * i));
  if (opt && opt.act) tdBtn(VW - 120, y + 18, 104, 36, opt.btn, tdDoPick, opt.ok ? { primary: 1, fs: 12 } : { off: 1, fs: 12 });
  // panel zasłania mapę – dotknięcie w niego nic nie robi
  TDui.unshift({ x: 8, y, w, h: 72, fn: () => {} });
}
function tdWrap(text, maxW) {
  const lines = [];
  let line = "";
  for (const word of text.split(" ")) {
    const test = line ? line + " " + word : word;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = word;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}
// ---------- ekran wyboru mapy ----------
function tdLevelEmblem(i, x, y) {
  ctx.fillStyle = ["#7FD6E8", "#A99CE0", "#5A6FD0"][i];
  circ(x, y, 30);
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, 30, 0, 6.283);
  ctx.clip();
  ctx.fillStyle = "rgba(255,255,255,.22)";
  circ(x - 10, y - 12, 9);
  ctx.fillStyle = TDC.rock;
  ell(x, y + 32, 40, 12);
  ctx.fillStyle = TDC.crust;
  ell(x, y + 21, 40, 3);
  if (i === 0) {
    tdCoral(x - 10, y + 22, 1.5, TDC.coral1, 0.3);
    tdFan(x + 6, y + 22, 1, TDC.coral2, 0.6);
    tdAnemone(x + 18, y + 22, 0.8, TDC.coral4);
  } else if (i === 1) {
    tdArch(x + 2, y + 22, 24, 22, 0);
    tdColumn(x - 20, y + 22, 1, 0.3);
    ctx.fillStyle = "rgba(196,242,255,.4)";
    rr(x + 17, y - 30, 10, 52, 5);
    ctx.fill();
  } else {
    ctx.fillStyle = "rgba(20,30,90,.35)";
    ctx.fillRect(x - 30, y - 30, 60, 60);
    tdEnemy({ t: "boss", x, y: y + 2, off: 0, dir: 1, ph: 0, k: "", hp: 1, max: 1, slow: 0, hit: 0 });
  }
  ctx.restore();
}
function tdDrawSelect() {
  const cardW = Math.min(VW - 24, 330),
    cardH = 118,
    gap = 14,
    top = Math.max(110, (VH - (3 * cardH + 2 * gap)) / 2 + 24),
    x = (VW - cardW) / 2;
  // tytuł na jasnej tabliczce
  ctx.font = TDF(900, 22);
  const tw = ctx.measureText("Podwodna twierdza").width + 44;
  ctx.fillStyle = TDUI.shadow;
  rr((VW - tw) / 2, 40, tw, 58, 20);
  ctx.fill();
  ctx.fillStyle = TDUI.card;
  rr((VW - tw) / 2, 37, tw, 58, 20);
  ctx.fill();
  ctx.textAlign = "center";
  ctx.fillStyle = TDUI.title;
  ctx.fillText("Podwodna twierdza", VW / 2, 64);
  ctx.font = TDF(600, 11.5);
  ctx.fillStyle = TDUI.sub;
  ctx.fillText("Fasolka strzeże kryształu. Wybierz mapę:", VW / 2, 83);
  TD_LEVELS.forEach((L, i) => {
    const y = top + i * (cardH + gap),
      open = i < TDS.unl,
      tx = x + 86;
    ctx.globalAlpha = open ? 1 : 0.65;
    ctx.fillStyle = TDUI.shadow;
    rr(x, y + 3, cardW, cardH, 18);
    ctx.fill();
    ctx.fillStyle = TDUI.card;
    rr(x, y, cardW, cardH, 18);
    ctx.fill();
    tdLevelEmblem(i, x + 44, y + 46);
    ctx.textAlign = "left";
    ctx.fillStyle = TDUI.title;
    ctx.font = TDF(900, 16);
    ctx.fillText(L.name, tx, y + 26);
    ctx.fillStyle = TDUI.sub;
    ctx.font = TDF(600, 11);
    ctx.fillText(L.sub, tx, y + 42);
    for (let s = 0; s < 3; s++) {
      ctx.fillStyle = s < L.diff ? "#F7B84A" : "#E2DCF2";
      tdStar(tx + 6 + 14 * s, y + 56, 6);
    }
    ctx.fillStyle = TDUI.text;
    ctx.font = TDF(700, 11);
    ctx.fillText(`Fale: ${L.waves} · rekord: ${TDS.best[i] || 0}/${L.waves}`, tx + 46, y + 60);
    ctx.font = TDF(600, 10.5);
    ctx.fillStyle = TDUI.sub;
    ctx.fillText(`Nagroda: do ${L.waves * L.perWave + L.winBonus} sera`, tx, y + 78);
    const hats = TD_HATS.filter((h) => h.lv === i);
    if (hats.length) {
      ctx.fillStyle = TDUI.violetD;
      ctx.fillText(hats.map((h) => (HS.disc[h.id] ? "✓ " : "") + (HD[h.id] ? HD[h.id].n : h.id) + (h.k === "perf" ? " (bez strat)" : "")).join(" · "), tx, y + 93, cardW - 96);
    }
    if (TDS.won[i]) {
      ctx.fillStyle = TDUI.accD;
      ctx.font = TDF(800, 11);
      ctx.fillText(TDS.perf[i] ? "✓ wygrana ★ bez strat" : "✓ wygrana", tx, y + 108);
    }
    if (!open) {
      ctx.fillStyle = TDUI.text;
      ctx.font = TDF(700, 11);
      ctx.fillText("🔒 Wygraj poprzednią mapę", tx, y + 108);
    }
    ctx.globalAlpha = 1;
    if (open)
      TDui.push({
        x,
        y,
        w: cardW,
        h: cardH,
        fn: () => {
          tdStart(i);
          tdSfx("build");
        },
      });
  });
}
// ---------- ekran końca ----------
function tdDrawEnd() {
  const R = TD.res;
  if (!R) return;
  ctx.fillStyle = `rgba(30,36,96,${0.4 * Math.min(1, R.t / 0.6)})`;
  ctx.fillRect(0, 0, VW, VH);
  if (R.t < 0.6) return;
  const w = Math.min(VW - 32, 300),
    h = 280,
    x = (VW - w) / 2,
    y = Math.max(80, (VH - h) / 2 - 20);
  ctx.fillStyle = TDUI.shadow;
  rr(x, y + 4, w, h, 20);
  ctx.fill();
  ctx.fillStyle = TDUI.card;
  rr(x, y, w, h, 20);
  ctx.fill();
  ctx.textAlign = "center";
  ctx.fillStyle = R.win ? TDUI.accD : TDUI.warn;
  ctx.font = TDF(900, 20);
  ctx.fillText(R.win ? "Kryształ obroniony!" : "Kryształ pękł…", VW / 2, y + 36);
  ctx.fillStyle = TDUI.text;
  ctx.font = TDF(700, 13);
  ctx.fillText(`${TD.L.name} · fale: ${R.cleared}/${TD.L.waves}`, VW / 2, y + 60);
  drawCheese(VW / 2 - 30, y + 86, 1.2);
  ctx.fillStyle = TDUI.title;
  ctx.font = TDF(900, 18);
  ctx.textAlign = "left";
  ctx.fillText("+" + R.ch, VW / 2 - 14, y + 93);
  ctx.textAlign = "center";
  ctx.font = TDF(600, 11);
  ctx.fillStyle = TDUI.sub;
  ctx.fillText("sera do plecaka – wydasz je w sklepie", VW / 2, y + 114);
  let ly = y + 136;
  if (R.perf) {
    ctx.fillStyle = "#E3A52C";
    ctx.font = TDF(800, 12);
    ctx.fillText("★ Bez utraty życia!", VW / 2, ly);
    ly += 18;
  }
  if (R.hats.length) {
    ctx.fillStyle = TDUI.violetD;
    ctx.font = TDF(800, 12);
    ctx.fillText("Nowa czapka: " + R.hats.map((t) => HD[t.id].n).join(", "), VW / 2, ly, w - 20);
  }
  if (!R.win) {
    const tip = [
      "Rada: perłopław da energię na ulepszenia i łączenie wież.",
      "Rada: połącz dwie wieże w mutację – kraby nie lubią diamentów.",
      "Rada: miny przebijają pancerz, a wir rani też meduzy.",
    ][TD.lv];
    ctx.fillStyle = TDUI.text;
    ctx.font = TDF(700, 11);
    ctx.fillText(tip, VW / 2, ly + 4, w - 20);
  }
  const by = y + h - 98,
    next = R.win && TD.lv + 1 < TD_LEVELS.length,
    n = next ? 3 : 2,
    bw = (w - 24 - 8 * (n - 1)) / n;
  let bx = x + 12;
  tdBtn(bx, by, bw, 38, "Jeszcze raz", () => tdStart(TD.lv), { violet: 1, fs: 12 });
  bx += bw + 8;
  tdBtn(bx, by, bw, 38, "Mapy", tdToSelect, { fs: 12 });
  bx += bw + 8;
  if (next) tdBtn(bx, by, bw, 38, "Dalej ▶", () => tdStart(TD.lv + 1), { primary: 1, fs: 12 });
  // powrót do menu gry
  tdBtn(x + 12, by + 46, w - 24, 36, "☰ Menu", () => (tdToSelect(), openMenu("start")), { fs: 13 });
}
function drawTD() {
  TDui = [];
  const f = tdTf();
  tdBG();
  ctx.save();
  ctx.translate(f.mx, f.my);
  ctx.scale(f.sc, f.sc);
  tdAmbDraw();
  ctx.restore();
  if (!TD.L) return void tdDrawSelect();
  tdStatic(f);
  tdSideShade(f);
  ctx.save();
  ctx.translate(f.mx, f.my);
  ctx.scale(f.sc, f.sc);
  tdDynamic(f);
  ctx.restore();
  tdHUD();
  tdMenuDraw(f);
  if (TD.mode === "win" || TD.mode === "lose") tdDrawEnd();
}
