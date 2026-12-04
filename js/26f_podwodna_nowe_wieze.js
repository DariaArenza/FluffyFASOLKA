// 26f_podwodna_nowe_wieze.js — Podwodna twierdza, część 6: rysunki nowszych mutacji (tdTowerNew, wołane z tdTowerMore w 26b):
// Kryształowy jeżowiec (jez), Muszlowy grad (grad), Lepka gąbka (gab), Podwodny wulkan (wul), Gejzer (gej)
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
function tdTowerNew(w, x, y, k, lv, anim, charge, t, p) {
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
