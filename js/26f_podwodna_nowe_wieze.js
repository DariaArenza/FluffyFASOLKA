// 26f_podwodna_nowe_wieze.js — Podwodna twierdza, część 6: rysunki nowszych mutacji (tdTowerNew, wołane z tdTowerMore w 26b):
// Kryształowy jeżowiec (jez), Muszlowy grad (grad), Lepka gąbka (gab), Podwodny wulkan (wul), Gejzer (gej);
// nowe wieże do budowy: Rozgwiazda (rg), Muszla syreny (sy) i Zatopiony skarbiec (sk) – tdTowerNew2 na końcu pliku
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
function tdTowerNew(w, x, y, k, lv, anim, charge, t, p) {
  if (k === "rg" || k === "sy" || k === "sk") return tdTowerNew2(w, x, y, k, lv, anim, charge, t, p);
  if (TD_GW[k]) return tdTowerGw(w, x, y, k, lv, anim, charge, t, p); // mutacje Rozgwiazdy (26i)
  if (k === "jez") {
    // Kryształowy jeżowiec: ciemnofioletowa kula z kryształowymi kolcami dookoła
    tdPlinth(x, y, "#5E52A8", "#8A80CC");
    const cy = y - 21 - lv * 0.6,
      r = 8 + 0.4 * lv,
      n = 14,
      rot = 0.25 * t;
    ctx.fillStyle = `rgba(206,190,255,${0.2 + 0.2 * Math.max(charge, p * 0.5)})`;
    circ(x, cy, r + 9 + 3 * anim);
    for (let i = 0; i < n; i++) {
      const a = rot + (i * 2 * Math.PI) / n,
        l2 = r + 6 + (i % 2 ? 2 : 4) + 2 * anim;
      ctx.fillStyle = i % 2 ? TDC.crysL : "#D9C9FF";
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a - 0.2) * r, cy + Math.sin(a - 0.2) * r);
      ctx.lineTo(x + Math.cos(a) * l2, cy + Math.sin(a) * l2);
      ctx.lineTo(x + Math.cos(a + 0.2) * r, cy + Math.sin(a + 0.2) * r);
      ctx.fill();
    }
    ctx.fillStyle = "#4E3E92";
    circ(x, cy, r);
    ctx.fillStyle = "#6F5CB8";
    circ(x - 1.5, cy - 1.5, r - 2.5);
    ctx.fillStyle = "#B9A8F2";
    for (let i = 0; i < 5; i++) {
      const a = (i * 2 * Math.PI) / 5 - 1.57;
      circ(x + Math.cos(a) * r * 0.5, cy + Math.sin(a) * r * 0.5, 1.1);
    }
    ctx.fillStyle = "#fff";
    circ(x - 3, cy - 3, 1.4);
  } else if (k === "grad") {
    // Muszlowy grad: wielka otwarta muszla na skale, w środku stos muszelek-pocisków
    ctx.fillStyle = TDC.rockD;
    ell(x, y - 4, 14, 6);
    ctx.fillStyle = TDC.rock;
    ell(x, y - 6, 13, 5);
    const sw = 13 + 0.6 * lv,
      open = 0.15 + 0.25 * anim;
    // dolna połówka
    ctx.fillStyle = "#3FA898";
    ctx.beginPath();
    ctx.ellipse(x, y - 11, sw, 6, 0, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = "#9FE3D6";
    ctx.beginPath();
    ctx.ellipse(x, y - 11, sw - 2, 4.5, 0, 0, Math.PI);
    ctx.fill();
    // muszelki-pociski w środku
    const cols = ["#7FD6C8", "#F7A8C9", "#E8FFFB", "#7FD6C8", "#F7A8C9"];
    for (let i = 0; i < 5; i++) {
      const bx = x + (i - 2) * 3.6,
        by = y - 12 - (i % 2 ? 2.5 : 0) - (i === 2 ? 3 : 0);
      ctx.fillStyle = cols[i];
      ell(bx, by, 2.6, 2.1);
    }
    // górna połówka – wachlarz z żeberkami
    ctx.save();
    ctx.translate(x, y - 11);
    ctx.rotate(-open);
    ctx.fillStyle = "#57C2B1";
    ctx.beginPath();
    ctx.ellipse(sw * 0.1, 0, sw, 11 + 0.6 * lv, 0, Math.PI, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = "#B7EEE4";
    ctx.lineWidth = 1.3;
    for (const a of [-1.1, -0.55, 0, 0.55, 1.1]) {
      ctx.beginPath();
      ctx.moveTo(sw * 0.1, 0);
      ctx.lineTo(sw * 0.1 + Math.sin(a) * sw * 0.9, -Math.cos(a) * (10 + 0.6 * lv));
      ctx.stroke();
    }
    ctx.restore();
    ctx.fillStyle = "#F7A8C9";
    circ(x + sw - 2, y - 9, 1.6 + 0.4 * p);
  } else if (k === "gab") {
    // Lepka gąbka: żółta porowata kolumna, z dziurek kapie śluz
    ctx.fillStyle = TDC.rockD;
    ell(x, y - 4, 13, 6);
    const h = 26 + 1.5 * lv,
      sq = 1 + 0.08 * anim;
    ctx.save();
    ctx.translate(x, y - 6);
    ctx.scale(sq, 2 - sq);
    ctx.fillStyle = "#D9A92E";
    rr(-10, -h, 20, h, 7);
    ctx.fill();
    ctx.fillStyle = "#F2C94C";
    rr(-10, -h, 17, h - 2, 7);
    ctx.fill();
    ctx.fillStyle = "#FBE08A";
    rr(-8, -h + 2, 5, h - 8, 3);
    ctx.fill();
    // dziurki
    ctx.fillStyle = "#B8861E";
    const holes = [
      [3, -h + 6, 2.4],
      [-4, -h + 12, 2],
      [4, -h + 16, 1.8],
      [-2, -h + 21, 2.4],
      [5, -8, 1.6],
      [-5, -6, 1.8],
    ];
    for (const [hx, hy, hr] of holes) ell(hx, hy, hr, hr * 1.2);
    ctx.restore();
    // otwór na górze
    ctx.fillStyle = "#9C6E14";
    ell(x, y - 6 - h * (2 - sq) + 1, 6, 2.2);
    // kapiący śluz
    ctx.fillStyle = "rgba(242,211,107,.85)";
    for (let i = 0; i < 2; i++) {
      const q = (0.7 * t + i * 0.5) % 1,
        dx = i ? 6 : -6;
      ell(x + dx, y - 14 + 10 * q, 1.4, 1.4 + 1.6 * q);
    }
  } else if (k === "wul") {
    // Podwodny wulkan: ciemny stożek skały ze świecącym kraterem, z którego ulatuje dym-bąbelki
    const h = 24 + 1.5 * lv;
    ctx.fillStyle = TDC.rockDD;
    ell(x, y - 3, 16, 6);
    ctx.fillStyle = "#5A4470";
    ctx.beginPath();
    ctx.moveTo(x - 16, y - 4);
    ctx.lineTo(x - 6, y - 4 - h);
    ctx.lineTo(x + 6, y - 4 - h);
    ctx.lineTo(x + 16, y - 4);
    ctx.fill();
    ctx.fillStyle = "#735A8C";
    ctx.beginPath();
    ctx.moveTo(x - 16, y - 4);
    ctx.lineTo(x - 6, y - 4 - h);
    ctx.lineTo(x, y - 4 - h);
    ctx.lineTo(x - 5, y - 4);
    ctx.fill();
    // strumyki lawy
    const glow = 0.55 + 0.45 * Math.max(anim, p * 0.6);
    ctx.fillStyle = `rgba(255,140,70,${glow})`;
    ctx.beginPath();
    ctx.moveTo(x + 1, y - 4 - h);
    ctx.quadraticCurveTo(x + 5, y - 4 - h / 2, x + 3, y - 8);
    ctx.lineTo(x + 5.5, y - 8);
    ctx.quadraticCurveTo(x + 7, y - 4 - h / 2, x + 4, y - 4 - h);
    ctx.fill();
    // krater
    ctx.fillStyle = `rgba(255,180,90,${0.25 + 0.3 * glow})`;
    circ(x, y - 4 - h, 9 + 4 * anim);
    ctx.fillStyle = "#E8572E";
    ell(x, y - 4 - h, 6.5, 2.4);
    ctx.fillStyle = "#FFC46B";
    ell(x, y - 4.5 - h, 4, 1.3);
    // dymne bąbelki
    ctx.fillStyle = "rgba(220,205,240,.6)";
    for (let i = 0; i < 3; i++) {
      const q = (0.6 * t + i / 3) % 1;
      circ(x + 4 * Math.sin(5 * q + i), y - 8 - h - 22 * q, 1.4 + 2 * q);
    }
  } else if (k === "gej") {
    // Gejzer: kamienne ujście w kręgu, z którego bije słup wody (wyżej przy strzale)
    tdPlinth(x, y, "#4F7FB8", "#7FA8D8");
    ctx.fillStyle = TDC.stoneD;
    ell(x, y - 12, 11, 5);
    ctx.fillStyle = "#2E5E92";
    ell(x, y - 12.5, 7.5, 3.2);
    const hh = 10 + 1.5 * lv + 22 * anim + 2 * Math.sin(6 * t);
    ctx.fillStyle = `rgba(190,236,255,${0.5 + 0.25 * p})`;
    ctx.beginPath();
    ctx.moveTo(x - 5, y - 12);
    ctx.quadraticCurveTo(x - 2 + 2 * Math.sin(7 * t), y - 12 - hh / 2, x - 3, y - 12 - hh);
    ctx.lineTo(x + 3, y - 12 - hh);
    ctx.quadraticCurveTo(x + 2 + 2 * Math.sin(7 * t + 1), y - 12 - hh / 2, x + 5, y - 12);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.85)";
    ell(x, y - 12 - hh, 5, 2.4);
    for (let i = 0; i < 3; i++) {
      const q = (1.1 * t + i / 3) % 1,
        a = i * 2.1 + t;
      circ(x + Math.cos(a) * (4 + 6 * q), y - 12 - hh + 6 * q * q, 1.2);
    }
  }
}
// Rozgwiazda, Muszla syreny i Zatopiony skarbiec
function tdTowerNew2(w, x, y, k, lv, anim, charge, t, p) {
  if (k === "rg") {
    // Rozgwiazda: duża pomarańczowa rozgwiazda stoi na skale z pąklami, kołysze się; przy rzucie robi obrót
    ctx.fillStyle = TDC.rockD;
    ell(x, y - 4, 13, 6);
    ctx.fillStyle = TDC.rock;
    ell(x, y - 6, 12, 5);
    ctx.fillStyle = TDC.crust;
    circ(x - 7, y - 8, 2.2);
    circ(x + 8, y - 7, 1.8);
    const R = 11 + 0.8 * lv,
      cy = y - 10 - R,
      rot = 0.18 * Math.sin(1.4 * t) + anim * 2.5;
    if (charge > 0) {
      ctx.fillStyle = `rgba(255,190,150,${0.3 * charge})`;
      circ(x, cy, R + 4 * charge);
    }
    ctx.save();
    ctx.translate(x, cy);
    ctx.rotate(rot);
    ctx.fillStyle = "#D8643A";
    tdStar(0, 1, R + 1);
    ctx.fillStyle = "#F2874E";
    tdStar(0, 0, R);
    ctx.fillStyle = "#FFB27D";
    tdStar(0, -0.5, R * 0.55);
    // kropki na ramionach
    ctx.fillStyle = "#FFE2C6";
    for (let i = 0; i < 5; i++) {
      const a = -1.57 + (i * 2 * Math.PI) / 5;
      circ(Math.cos(a) * R * 0.62, Math.sin(a) * R * 0.62, 1.1);
    }
    // buzia
    ctx.fillStyle = TDC.ink;
    circ(-2.2, -1, 1.1);
    circ(2.2, -1, 1.1);
    ctx.strokeStyle = TDC.ink;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0.6, 1.8, 0.3, Math.PI - 0.3);
    ctx.stroke();
    ctx.restore();
    // od 5. poziomu: zapasowe małe rozgwiazdy przy skale (ile rzuca naraz)
    const n = TD_TOWERS.rg.multi[w.lv] || 1;
    ctx.fillStyle = "#F7A06A";
    for (let i = 1; i < n; i++) tdStar(x + (i % 2 ? 1 : -1) * (12 + 2 * i), y - 6, 3.6);
  } else if (k === "sy") {
    // Muszla syreny: perłowa spiralna muszla na skale, z otworu płyną nutki (w czasie fali)
    ctx.fillStyle = TDC.rockD;
    ell(x, y - 4, 13, 6);
    ctx.fillStyle = TDC.rock;
    ell(x, y - 6, 12, 5);
    const s = 1 + 0.07 * lv,
      cx = x - 1,
      cy = y - 19 * s;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    ctx.rotate(-0.25 + 0.05 * Math.sin(1.3 * t));
    // spiralny korpus
    ctx.fillStyle = "#D88AC4";
    ctx.beginPath();
    ctx.moveTo(-11, 6);
    ctx.quadraticCurveTo(-13, -8, 0, -12);
    ctx.quadraticCurveTo(12, -12, 13, -2);
    ctx.quadraticCurveTo(10, 8, -11, 6);
    ctx.fill();
    ctx.fillStyle = "#F3C6E6";
    ctx.beginPath();
    ctx.moveTo(-8, 4);
    ctx.quadraticCurveTo(-10, -6, 0, -9);
    ctx.quadraticCurveTo(9, -9, 10, -2);
    ctx.quadraticCurveTo(7, 5, -8, 4);
    ctx.fill();
    // zwoje spirali
    ctx.strokeStyle = "#B866A6";
    ctx.lineWidth = 1.3;
    for (const r of [7, 4.5, 2.2]) {
      ctx.beginPath();
      ctx.arc(-2 + (7 - r) * 0.3, -3, r, 3.6, 6.6);
      ctx.stroke();
    }
    // szpic i otwór muszli (tuba)
    ctx.fillStyle = "#F3C6E6";
    ctx.beginPath();
    ctx.moveTo(-11, 6);
    ctx.lineTo(-17, 10);
    ctx.lineTo(-9, 2);
    ctx.fill();
    ctx.fillStyle = "#FFE3F2";
    ctx.beginPath();
    ctx.ellipse(11, -4, 4.5 + anim, 7 + anim, -0.35, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = "#E79BCB";
    ctx.beginPath();
    ctx.ellipse(11.5, -4, 2.4, 4.4, -0.35, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.75)";
    circ(-4, -7, 1.4);
    ctx.restore();
    // perła na skale
    ctx.fillStyle = "#FFF6FB";
    circ(x + 9, y - 8, 2.4);
    // nutki płyną z muszli (spokojniej przy „Mniej ruchu”)
    const notes = TD.mode === "wave" || !TD.L ? 3 : 1;
    for (let i = 0; i < notes; i++) {
      const q = ((CALM ? 0.25 : 0.5) * t + i / 3) % 1,
        nx = x + 12 + 10 * q + 3 * Math.sin(6 * q + i),
        ny = cy - 6 - 26 * q;
      ctx.globalAlpha = Math.sin(Math.PI * q);
      tdNote(nx, ny, i % 2 ? "#F7C6E6" : "#FFFFFF");
    }
    ctx.globalAlpha = 1;
  } else if (k === "sk") {
    // Zatopiony skarbiec: skrzynia ze złotymi okuciami na skale; wieko uchyla się przy wypłacie, w środku błyszczą monety
    ctx.fillStyle = TDC.rockD;
    ell(x, y - 4, 14, 6);
    ctx.fillStyle = TDC.rock;
    ell(x, y - 6, 13, 5);
    const s = 1 + 0.05 * lv,
      bw = 24 * s,
      bh = 13 * s,
      bx = x - bw / 2,
      by = y - 8 - bh,
      open = 0.15 + 0.5 * anim + 0.06 * Math.sin(1.5 * t);
    // poświata złota
    ctx.fillStyle = `rgba(255,214,110,${0.18 + 0.12 * p + 0.3 * anim})`;
    circ(x, by - 2, 14 + 2 * lv * 0.3);
    // skrzynia
    ctx.fillStyle = "#7A4A2A";
    rr(bx, by, bw, bh, 2.5);
    ctx.fill();
    ctx.fillStyle = "#9A6238";
    rr(bx + 1.5, by + 1.5, bw - 3, bh - 4, 2);
    ctx.fill();
    // monety w środku (widać pod wiekiem)
    ctx.fillStyle = "#F7C844";
    for (let i = 0; i < 5; i++) circ(bx + 4 + i * (bw - 8) / 4, by + 0.5 - (i % 2) * 1.5, 2.6);
    ctx.fillStyle = "#FFF0B0";
    circ(bx + 5, by - 0.5, 0.9);
    // wieko (uchylone)
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(-open);
    ctx.fillStyle = "#6A3F22";
    rr(0, -7 * s, bw, 7 * s, 3.5);
    ctx.fill();
    ctx.fillStyle = "#8C5A33";
    rr(1.5, -6 * s, bw - 3, 3.5 * s, 2);
    ctx.fill();
    ctx.fillStyle = "#E6B33E";
    ctx.fillRect(bw / 2 - 2, -7 * s, 4, 7 * s);
    ctx.restore();
    // złote okucia i zamek
    ctx.fillStyle = "#E6B33E";
    ctx.fillRect(bx + 3, by, 2.5, bh);
    ctx.fillRect(bx + bw - 5.5, by, 2.5, bh);
    rr(x - 3, by + 3, 6, 6, 1.5);
    ctx.fill();
    ctx.fillStyle = "#7A4A2A";
    circ(x, by + 5.6, 1.1);
    // pąkle i muszelka na skrzyni (zatopiona)
    ctx.fillStyle = TDC.crust;
    circ(bx + bw - 2, by + bh - 2, 2);
    circ(bx + 1.5, by + bh - 1, 1.6);
    // przy wypłacie wyskakują monetki
    if (anim > 0.05) {
      ctx.fillStyle = "#FFD45E";
      for (let i = 0; i < 3; i++) {
        const q = 1 - anim;
        circ(x + (i - 1) * 7 * q, by - 6 - 18 * Math.sin(Math.PI * Math.min(1, q + 0.2 * i)), 2.2);
      }
    }
  }
}
// Nutka (główka i ogonek) – syrena
function tdNote(x, y, c) {
  ctx.fillStyle = c;
  ctx.beginPath();
  ctx.ellipse(x, y, 2.6, 1.9, -0.4, 0, 6.283);
  ctx.fill();
  ctx.fillRect(x + 1.6, y - 8, 1.2, 8);
  ctx.beginPath();
  ctx.moveTo(x + 2.8, y - 8);
  ctx.quadraticCurveTo(x + 6, y - 6, x + 5, y - 3);
  ctx.lineTo(x + 2.8, y - 5.5);
  ctx.fill();
}
