// 26b_podwodna_wieze_hud.js — Podwodna twierdza, część 2: wieże (tdTower, mutacje tdTowerMore), stworzenia (tdEnemy), algi, ruiny, zator, miny. Stałe wspólne (TDUI, TDF, TDui, tdTf) są w 26_podwodna_wyglad.js
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
function tdTower(w) {
  const { x, y, k } = w,
    lvR = w.lv,
    // kształt wieży rośnie do 5. poziomu, potem już tylko trochę (żeby wieża nie zasłaniała mapy), a od 9. – ledwo
    lv = lvR <= 4 ? lvR : lvR <= 7 ? 4 + 0.35 * (lvR - 4) : 5.05 + 0.12 * (lvR - 7),
    master = lvR >= TD_LVM - 1,
    legend = lvR >= TD_LVMAX - 1,
    anim = w.anim,
    charge = TD.mode === "wave" && w.cd < 0.3 && !w.stun ? 1 - w.cd / 0.3 : 0;
  ctx.fillStyle = "rgba(40,30,90,.25)";
  ell(x, y + 1, 13, 4.5);
  // Legenda (15. poziom): tęczowy pierścień aury na dnie i duża złota poświata
  if (legend) {
    const p = 0.5 + 0.5 * Math.sin(1.6 * T + x);
    ctx.strokeStyle = `hsla(${(60 * T + x) % 360},85%,78%,${CALM ? 0.35 : 0.3 + 0.25 * p})`;
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 6]);
    ctx.beginPath();
    ctx.ellipse(x, y, TD_LEG_R * 0.5, TD_LEG_R * 0.2, 0, 0, 6.283);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = `rgba(255,236,160,${0.16 + 0.1 * p})`;
    circ(x, y - 24, 31);
  }
  // wzmocnienie z aury (syrena albo legenda obok): delikatna różowa poświata u podstawy
  if (w.buf && TD.towers && TD.towers.includes(w)) {
    ctx.fillStyle = `rgba(247,170,225,${0.18 + 0.08 * Math.sin(3 * T + x)})`;
    ell(x, y, 17, 7);
  }
  // wysokie poziomy: złota poświata (od 4.), od 5. krążąca iskra, na 8. (mistrz) tęczowa aureola
  if (master) {
    const p = 0.5 + 0.5 * Math.sin(2 * T + x);
    ctx.fillStyle = `rgba(214,190,255,${0.2 + 0.1 * p})`;
    circ(x, y - 22, 25);
  }
  if (lvR >= 3) {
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
  // iskry krążące wokół wieży: jedna od 5. poziomu, dwie od 7., trzy kolorowe u mistrza, pięć u legendy
  const sparks = legend ? 5 : master ? 3 : lvR >= 6 ? 2 : lvR >= 4 ? 1 : 0;
  for (let i = 0; i < sparks; i++) {
    const a = 2.2 * T + x + (i * 6.283) / sparks;
    ctx.fillStyle = master ? ["#FFF1B8", "#BDEFFF", "#F7C6E6", "#C9F7C2", "#FFD0A8"][i] : "#FFF1B8";
    tdStar(x + 15 * Math.cos(a), y - 22 + 6 * Math.sin(a), 2.4);
  }
  // kropki poziomu (mutacje mają fioletowe); od 6. poziomu ciaśniej, a mistrz ma złotą koronkę
  ctx.fillStyle = TD_TOWERS[k].mut ? "#E9B8FF" : "#FFE79A";
  if (master) {
    ctx.fillStyle = legend ? `hsl(${(80 * T) % 360},90%,72%)` : "#FFD45E";
    ctx.beginPath();
    ctx.moveTo(x - 7, y + 8);
    ctx.lineTo(x - 7, y + 2);
    ctx.lineTo(x - 3.5, y + 5);
    ctx.lineTo(x, y + 0.5);
    ctx.lineTo(x + 3.5, y + 5);
    ctx.lineTo(x + 7, y + 2);
    ctx.lineTo(x + 7, y + 8);
    ctx.closePath();
    ctx.fill();
    // poziomy 9–14: złote gwiazdki po bokach koronki (jedna na każdy poziom ponad 8.; nad plakietką pokonanych)
    const stars = lvR - (TD_LVM - 1);
    if (stars > 0 && !legend) {
      ctx.fillStyle = "#FFE79A";
      for (let i = 0; i < stars; i++) tdStar(x + (i % 2 ? 1 : -1) * (11 + 5 * Math.floor(i / 2)), y + 4, 2.2);
    }
  } else {
    const st = lvR > 4 ? 4.4 : 6;
    for (let i = 0; i < lvR; i++) circ(x - (st / 2) * (lvR - 1) + st * i, y + 5, lvR > 4 ? 1.5 : 1.8);
  }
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
    const left = w.gen && TD.mode === "wave" ? Math.max(0, Math.min(1, 1 - w.gen / tdStat(w, "gen"))) : 0.3,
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
  } else tdTowerNew(w, x, y, k, lv, anim, charge, t, p);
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
  } else if (TD_NEW_EN[type]) {
    TD_NEW_EN[type](e, face, wob);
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
  // rekin w szale: czerwona, pulsująca poświata
  if (e.rage) {
    ctx.fillStyle = `rgba(255,120,130,${0.18 + 0.1 * Math.sin(10 * T + e.ph)})`;
    circ(x, y, r + 5);
  }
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
    const boss = !!TD_EN[type].boss,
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
