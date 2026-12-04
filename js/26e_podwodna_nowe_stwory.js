// 26e_podwodna_nowe_stwory.js — Podwodna twierdza, część 5: rysunki nowszych stworów (TD_NEW_EN, wołane z tdEnemy w 26b
// już po przesunięciu ctx do środka stwora): krewetka, rekin, rak pustelnik, ośmiornica, żółw, Kraken; chmury atramentu (tdDrawInks)
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
const TD_NEW_EN = {
  // Krewetka: mały, zgięty różowy łuk z wachlarzem ogona i długimi czułkami
  shrimp(e, face, wob) {
    ctx.scale(face, 1);
    ctx.strokeStyle = "#F7C6D6";
    ctx.lineWidth = 0.8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(4, -2);
    ctx.quadraticCurveTo(10, -8, 13, -6 + wob);
    ctx.moveTo(4, -1);
    ctx.quadraticCurveTo(9, -4, 12, -1 + wob);
    ctx.stroke();
    ctx.fillStyle = "#F58DA8";
    ctx.beginPath();
    ctx.moveTo(-5, 0);
    ctx.lineTo(-9, -3 + 0.5 * wob);
    ctx.lineTo(-9, 3 + 0.5 * wob);
    ctx.fill();
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i % 2 ? "#FFB3C4" : "#FF9CB6";
      ell(-3.5 + 2.6 * i, -0.4 * Math.sin(i), 2.2, 2.8 - 0.2 * i);
    }
    ctx.fillStyle = "#FFD9E2";
    ell(1, 1.4, 4, 1);
    ctx.fillStyle = TDC.ink;
    circ(4.6, -1.2, 0.9);
  },
  // Rekin: niebiesko-szary, jasny brzuch, płetwa grzbietowa i ogon w kształcie półksiężyca
  shark(e, face, wob) {
    ctx.scale(face, 1);
    ctx.fillStyle = "#6F86C9";
    ctx.beginPath();
    ctx.moveTo(-10, 0);
    ctx.lineTo(-17, -7 + wob);
    ctx.lineTo(-15, 0);
    ctx.lineTo(-17, 6 + wob);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-3, -5);
    ctx.lineTo(1, -13);
    ctx.lineTo(4, -5);
    ctx.fill();
    ctx.fillStyle = "#8AA2E0";
    ell(0, 0, 13, 6);
    ctx.fillStyle = "#E8F0FF";
    ell(2, 2.4, 10, 3);
    ctx.fillStyle = "#6F86C9";
    ell(1, 4.5, 4, 1.6, 0.5);
    ctx.strokeStyle = "#5F74B5";
    ctx.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(4 + 1.6 * i, -2.5);
      ctx.lineTo(3.4 + 1.6 * i, 1);
      ctx.stroke();
    }
    ctx.fillStyle = "#fff";
    circ(9, -1.6, 1.6);
    ctx.fillStyle = TDC.ink;
    circ(9.4, -1.6, 0.9);
    // w szale: groźna brew
    if (e.rage) {
      ctx.strokeStyle = TDC.ink;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(7, -4.4);
      ctx.lineTo(11, -2.8);
      ctx.stroke();
    }
  },
  // Rak pustelnik: spiralna muszla na plecach, pomarańczowe szczypce i oczy na słupkach
  hermit(e, face, wob) {
    const step = Math.sin(10 * T + e.ph);
    ctx.scale(face, 1);
    ctx.strokeStyle = "#E07A4F";
    ctx.lineWidth = 1.6;
    ctx.lineCap = "round";
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(2 + 2.5 * i, 3);
      ctx.lineTo(4 + 2.8 * i, 7 + (i % 2 ? step : -step));
      ctx.stroke();
    }
    // muszla
    ctx.fillStyle = "#E8C9A6";
    ell(-3, -1, 9, 7.5);
    ctx.fillStyle = "#F6E2C8";
    ell(-4, -2.5, 6.5, 5);
    ctx.strokeStyle = "#C9A17A";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    for (let a = 0; a < 9; a += 0.4) {
      const rr2 = 0.75 * a;
      ctx.lineTo(-4 + Math.cos(a) * rr2, -2 + Math.sin(a) * rr2 * 0.8);
    }
    ctx.stroke();
    ctx.fillStyle = "#F7B6CF";
    circ(-9, 2, 1.3);
    // szczypce i głowa
    ctx.fillStyle = "#F08C5E";
    ell(7, 2, 4, 3);
    ctx.fillStyle = "#F59A6A";
    ell(10, 0 + 0.6 * step, 3.2, 2.6, -0.3);
    ctx.fillStyle = "#E07A4F";
    ctx.fillRect(5.4, -6, 1.2, 5);
    ctx.fillRect(8, -6.5, 1.2, 5);
    ctx.fillStyle = "#fff";
    circ(6, -6.5, 1.6);
    circ(8.6, -7, 1.6);
    ctx.fillStyle = TDC.ink;
    circ(6.3, -6.6, 0.8);
    circ(8.9, -7.1, 0.8);
  },
  // Ośmiornica: okrągła fioletowa głowa w kropki i cztery falujące macki
  octo(e, face, wob) {
    ctx.scale(face, 1);
    ctx.lineCap = "round";
    for (let i = 0; i < 4; i++) {
      ctx.strokeStyle = i % 2 ? "#B06CC9" : "#C27EDB";
      ctx.lineWidth = 3.2 - 0.3 * i;
      ctx.beginPath();
      ctx.moveTo(-5 + 3.2 * i, 3);
      for (let k = 1; k <= 3; k++) ctx.lineTo(-5 + 3.2 * i - 3 * k, 3 + 2.6 * k + 1.8 * Math.sin(5 * T + e.ph + k + i));
      ctx.stroke();
    }
    ctx.fillStyle = "#C27EDB";
    ell(0, -2, 9, 8);
    ctx.fillStyle = "#D9A2EC";
    ell(1, -5, 5.5, 3.6);
    ctx.fillStyle = "#A35FBC";
    circ(-4, -4, 1.4);
    circ(-1, -8, 1.1);
    circ(-6, 0, 1.1);
    ctx.fillStyle = "#fff";
    circ(4, -1, 2.3);
    ctx.fillStyle = TDC.ink;
    circ(4.6, -1, 1.2);
    ctx.fillStyle = "#F08CB8";
    ell(6, 2, 1.6, 1);
  },
  // Żółw: zielona kopułka w sześciokąty; w skorupie widać tylko skorupę i lśnienie
  turtle(e, face, wob) {
    const hide = e.shell > 0,
      sw = Math.sin(4 * T + e.ph);
    ctx.scale(face, 1);
    if (!hide) {
      ctx.fillStyle = "#9BCB72";
      ell(-8, 4, 4, 2.2, -0.5 + 0.3 * sw);
      ell(6, 5, 4.5, 2.2, 0.5 - 0.3 * sw);
      ell(-11, 1, 2.4, 1.6);
      ctx.fillStyle = "#A9D67E";
      ell(12, -1, 4.6, 3.8);
      ctx.fillStyle = "#fff";
      circ(13.6, -2.4, 1.5);
      ctx.fillStyle = TDC.ink;
      circ(14, -2.4, 0.8);
    }
    ctx.fillStyle = "#5E9E5A";
    ctx.beginPath();
    ctx.ellipse(0, 3, 12, 11, 0, Math.PI, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = "#77B866";
    ctx.beginPath();
    ctx.ellipse(0, 2.5, 10, 9, 0, Math.PI, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = "#8FCB72";
    for (const [hx, hy] of [[0, -3.5], [-5.5, -1], [5.5, -1]]) {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) ctx.lineTo(hx + 2.8 * Math.cos(i * 1.047), hy + 2.4 * Math.sin(i * 1.047));
      ctx.fill();
    }
    ctx.fillStyle = "#E3D28C";
    rr(-12, 2, 24, 3, 1.5);
    ctx.fill();
    if (hide) {
      ctx.fillStyle = "rgba(255,255,255,.55)";
      ell(-4, -5, 3, 1.4, -0.4);
      ctx.strokeStyle = `rgba(214,240,255,${0.55 + 0.3 * sw})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(0, -1, 15, 12, 0, 0, 6.283);
      ctx.stroke();
    }
  },
  // Kraken: wielka głowa w kolorze śliwki, świecące plamki i wiele falujących macek dookoła
  kraken(e, face, wob) {
    ctx.scale(1.9 * face, 1.9);
    ctx.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      const side = i < 3 ? -1 : 1,
        j = i % 3;
      ctx.strokeStyle = j % 2 ? "#7C4FA8" : "#8F5DBD";
      ctx.lineWidth = 3.4 - 0.5 * j;
      ctx.beginPath();
      ctx.moveTo(side * (2 + 2 * j), 3);
      for (let k = 1; k <= 4; k++) ctx.lineTo(side * (2 + 2 * j + 2.6 * k) + 1.2 * Math.sin(3 * T + e.ph + k + i), 3 + 2.4 * k + 1.6 * Math.sin(2.4 * T + k + i));
      ctx.stroke();
      // przyssawki na końcu macki
      ctx.fillStyle = "#E7B6F5";
      circ(side * (2 + 2 * j + 8), 10 + 1.2 * Math.sin(2.4 * T + 3 + i), 0.7);
    }
    ctx.fillStyle = "#7C4FA8";
    ctx.beginPath();
    ctx.moveTo(-8, 4);
    ctx.quadraticCurveTo(-10, -14, 0, -15 - 0.6 * wob);
    ctx.quadraticCurveTo(10, -14, 8, 4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#9A6CCB";
    ell(-1.5, -8, 5, 5.5);
    ctx.fillStyle = "#7FE0F5";
    for (const [px, py] of [[-4, -11], [3, -12], [5, -6], [-5, -4]]) circ(px, py, 0.9 + 0.3 * Math.sin(3 * T + px));
    ctx.fillStyle = "#FFE79A";
    ell(-3, 0, 2.2, 2.4);
    ell(3, 0, 2.2, 2.4);
    ctx.fillStyle = TDC.ink;
    ell(-3, 0.3, 0.7, 1.6);
    ell(3, 0.3, 0.7, 1.6);
    // korona z muszelek – wyróżnia bossa
    ctx.fillStyle = TDC.gold;
    ctx.beginPath();
    ctx.moveTo(-4, -14);
    ctx.lineTo(-3, -18);
    ctx.lineTo(-1, -15);
    ctx.lineTo(0, -19);
    ctx.lineTo(1, -15);
    ctx.lineTo(3, -18);
    ctx.lineTo(4, -14);
    ctx.fill();
  },
};
// Chmury atramentu: miękkie, ciemnofioletowe kłęby; stwory w środku są dla wież niewidoczne
function tdDrawInks() {
  for (const c of TD.inks) {
    const grow = Math.min(1, 0.4 + (c.max - c.t) / 0.3),
      fade = Math.min(1, c.t / 0.6),
      r = c.r * grow;
    for (let i = 0; i < 7; i++) {
      const a = c.ph + i * 0.9 + 0.3 * T,
        d = i ? 0.45 * r : 0;
      ctx.fillStyle = `rgba(58,46,120,${0.34 * fade})`;
      circ(c.x + Math.cos(a) * d, c.y + Math.sin(a) * d * 0.7, r * (i ? 0.55 : 0.7));
    }
    ctx.fillStyle = `rgba(150,130,220,${0.25 * fade})`;
    circ(c.x - 0.3 * r, c.y - 0.3 * r, 0.25 * r);
  }
}
