// 26k_podwodna_widoki.js — Podwodna twierdza, część 11: wielkie widoki w tle każdej mapy (jak wrak na tle Prozura) – półprzezroczyste
// sylwetki w kolorach wody mapy, rysowane w tdBG (26) pod poświatą, nigdy na trasie (są za podestami). Rodzaj: pole `vista` w TD_LEVELS (24b).
// coral – zamek z koralowych wież (Rafa), temple – świątynia z kolumnami (Ruiny), angler – wielka żabnica ze świecącą lampką (Głębina),
// kelp – olbrzymie łodygi wodorostów (Las), kraken – macki z dna i świecące oko (Rów). Przy „Mniej ruchu” nieruchome.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).

function tdVista(f) {
  const k = TD.L && TD.L.vista,
    fn = k && TD_VISTA[k];
  if (!fn) return;
  const m = CALM ? 0 : 1,
    c = glMixAny(TDC.sky3, TDC.wall, 0.5), // sylwetka
    cL = glMixAny(TDC.sky2, TDC.sky1, 0.35), // jaśniejszy brzeg
    cD = glMixAny(TDC.wall, "#000000", 0.25); // cień
  ctx.save();
  ctx.translate(f.mx, f.my);
  ctx.scale(f.sc, f.sc);
  ctx.globalAlpha = 0.6;
  fn(c, cL, cD, m);
  ctx.restore();
}
const TD_VISTA = {
  // Rafa koralowa: zamek z koralowych wież z muszlowymi dachami, z boku drzewa koralowe
  coral(c, cL, cD, m) {
    const tower = (x, y, w, h, roof) => {
      ctx.fillStyle = cD;
      rr(x - w / 2 + 3, y - h, w, h + 200, 6);
      ctx.fill();
      ctx.fillStyle = c;
      rr(x - w / 2, y - h, w, h + 200, 6);
      ctx.fill();
      ctx.fillStyle = cL;
      rr(x - w / 2, y - h, 4, h + 200, 2);
      ctx.fill();
      // dach jak muszla-ślimak
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.moveTo(x - w / 2 - 5, y - h + 2);
      ctx.quadraticCurveTo(x, y - h - roof * 2.2, x + w / 2 + 5, y - h + 2);
      ctx.fill();
      ctx.strokeStyle = cL;
      ctx.lineWidth = 2;
      for (let i = 1; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(x - w / 2 - 4 + i * 3, y - h + 1 - i * roof * 0.32);
        ctx.quadraticCurveTo(x, y - h - roof * 0.75 - i * roof * 0.32, x + w / 2 + 4 - i * 3, y - h + 1 - i * roof * 0.32);
        ctx.stroke();
      }
      // okienka
      ctx.fillStyle = cD;
      for (let yy = y - h + 22; yy < y + 120; yy += 46) {
        rr(x - 4, yy, 8, 12, 4);
        ctx.fill();
      }
    };
    tower(300, 300, 34, 120, 34);
    tower(338, 360, 26, 90, 26);
    tower(264, 380, 24, 70, 22);
    // mur między wieżami z blankami
    ctx.fillStyle = c;
    rr(250, 330, 100, 330, 4);
    ctx.fill();
    for (let x = 252; x < 346; x += 12) {
      rr(x, 322, 7, 10, 2);
      ctx.fill();
    }
    // drzewa koralowe po lewej
    const branch = (x, y, len, a, d) => {
      const x2 = x + Math.sin(a) * len,
        y2 = y - Math.cos(a) * len;
      ctx.strokeStyle = c;
      ctx.lineWidth = 2 + d * 2.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      if (d > 0) {
        branch(x2, y2, len * 0.72, a - 0.45, d - 1);
        branch(x2, y2, len * 0.68, a + 0.5, d - 1);
      } else {
        ctx.fillStyle = cL;
        circ(x2, y2, 3);
      }
    };
    branch(40, 660, 70, 0.08, 4);
    branch(110, 670, 48, -0.12, 3);
  },
  // Stare ruiny: świątynia z frontonem i kolumnami (jedna złamana), przewrócony posąg obok
  temple(c, cL, cD, m) {
    const x0 = 120,
      w = 190,
      yTop = 250;
    // fronton
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(x0 - 10, yTop);
    ctx.lineTo(x0 + w / 2, yTop - 46);
    ctx.lineTo(x0 + w + 10, yTop);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = cD;
    ctx.beginPath();
    ctx.moveTo(x0 + 14, yTop - 6);
    ctx.lineTo(x0 + w / 2, yTop - 36);
    ctx.lineTo(x0 + w - 14, yTop - 6);
    ctx.closePath();
    ctx.fill();
    // belkowanie
    ctx.fillStyle = cL;
    rr(x0 - 14, yTop, w + 28, 8, 2);
    ctx.fill();
    ctx.fillStyle = c;
    rr(x0 - 10, yTop + 8, w + 20, 12, 2);
    ctx.fill();
    // kolumny
    for (let i = 0; i < 6; i++) {
      const cx = x0 + 8 + i * ((w - 16) / 5),
        broken = i === 4,
        top = broken ? yTop + 120 : yTop + 20;
      ctx.fillStyle = c;
      rr(cx - 9, top, 18, 420, 3);
      ctx.fill();
      ctx.fillStyle = cL;
      rr(cx - 9, top, 4, 420, 2);
      ctx.fill();
      ctx.fillStyle = cD;
      for (let r = -4; r <= 4; r += 4) ctx.fillRect(cx + r - 0.6, top + 6, 1.2, 400);
      if (broken) {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.moveTo(cx - 9, top);
        ctx.lineTo(cx - 3, top - 10);
        ctx.lineTo(cx + 2, top - 4);
        ctx.lineTo(cx + 9, top - 14);
        ctx.lineTo(cx + 9, top);
        ctx.fill();
      } else {
        ctx.fillStyle = cL;
        rr(cx - 12, top - 2, 24, 6, 2);
        ctx.fill();
      }
    }
    // dziura w frontonie po złamanej kolumnie
    ctx.fillStyle = TDC.sky2;
    ctx.globalAlpha *= 0.6;
    ctx.beginPath();
    ctx.moveTo(x0 + w - 40, yTop);
    ctx.lineTo(x0 + w + 12, yTop - 2);
    ctx.lineTo(x0 + w + 12, yTop + 22);
    ctx.lineTo(x0 + w - 20, yTop + 20);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha /= 0.6;
    // wielka kamienna głowa ryby po lewej
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(-20, 560);
    ctx.quadraticCurveTo(10, 470, 70, 480);
    ctx.quadraticCurveTo(100, 520, 80, 580);
    ctx.lineTo(-20, 600);
    ctx.fill();
    ctx.fillStyle = cD;
    circ(56, 505, 7);
  },
  // Głębina: wielka żabnica płynąca w mroku, ze świecącą lampką
  angler(c, cL, cD, m) {
    const x = 70 + m * 10 * Math.sin(0.05 * T),
      y = 420 + m * 8 * Math.sin(0.11 * T);
    ctx.save();
    ctx.translate(x, y);
    // ciało
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(-70, -4);
    ctx.quadraticCurveTo(-60, -70, 10, -66);
    ctx.quadraticCurveTo(70, -60, 82, -10);
    ctx.lineTo(60, 6);
    ctx.lineTo(84, 22);
    ctx.quadraticCurveTo(60, 60, 0, 58);
    ctx.quadraticCurveTo(-56, 54, -70, -4);
    ctx.fill();
    // ogon
    ctx.beginPath();
    ctx.moveTo(-64, -4);
    ctx.lineTo(-110, -40);
    ctx.lineTo(-100, 2);
    ctx.lineTo(-112, 40);
    ctx.closePath();
    ctx.fill();
    // zęby
    ctx.fillStyle = cL;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(56 + 4 * i, 4 - i);
      ctx.lineTo(58 + 4 * i, 12 - i);
      ctx.lineTo(60 + 4 * i, 4 - i);
      ctx.fill();
    }
    // oko
    ctx.fillStyle = cD;
    circ(46, -26, 9);
    ctx.fillStyle = `rgba(${PZ.cG},.5)`;
    circ(48, -27, 3);
    // płetwa
    ctx.fillStyle = cD;
    ctx.beginPath();
    ctx.moveTo(-6, 12);
    ctx.lineTo(-30, 40);
    ctx.lineTo(10, 30);
    ctx.fill();
    // wędka z lampką
    ctx.strokeStyle = c;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    const lx = 112 + m * 4 * Math.sin(0.7 * T),
      ly = -98 + m * 4 * Math.cos(0.6 * T);
    ctx.beginPath();
    ctx.moveTo(30, -62);
    ctx.quadraticCurveTo(70, -128, lx, ly);
    ctx.stroke();
    ctx.restore();
    // lampka świeci mocniej niż sylwetka
    const gx = x + lx,
      gy = y + ly,
      a = 0.7 + m * 0.2 * Math.sin(1.4 * T);
    ctx.globalAlpha = 1;
    const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 46);
    g.addColorStop(0, `rgba(${PZ.cG},${0.55 * a})`);
    g.addColorStop(1, `rgba(${PZ.cG},0)`);
    ctx.fillStyle = g;
    circ(gx, gy, 46);
    ctx.fillStyle = `rgba(235,252,255,${a})`;
    circ(gx, gy, 5);
  },
  // Las wodorostów: olbrzymie łodygi z liśćmi i pęcherzykami, kołyszące się wolno
  kelp(c, cL, cD, m) {
    for (const [x0, h, ph, w] of [
      [18, 620, 0, 9],
      [96, 470, 1.4, 7],
      [262, 540, 2.6, 8],
      [342, 640, 3.8, 10],
    ]) {
      const sw = (u) => m * 10 * u * Math.sin(0.35 * T + ph + 2 * u) + 14 * Math.sin(u * 5 + ph);
      ctx.strokeStyle = c;
      ctx.lineWidth = w;
      ctx.lineCap = "round";
      ctx.beginPath();
      for (let k = 0; k <= 24; k++) {
        const u = k / 24;
        ctx.lineTo(x0 + sw(u), 680 - h * u);
      }
      ctx.stroke();
      for (let k = 2; k < 23; k += 2) {
        const u = k / 24,
          px = x0 + sw(u),
          py = 680 - h * u,
          sd = k % 4 ? 1 : -1;
        ctx.fillStyle = k % 4 ? c : cD;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(sd * (0.9 + 0.1 * Math.sin(0.5 * T * m + k)));
        ell(0, -16, 6, 18);
        ctx.restore();
        ctx.fillStyle = cL;
        circ(px + sd * 5, py + 2, 3.4);
      }
    }
  },
  // Rów krakena: macki wyłaniające się z dna i wielkie świecące oko w szczelinie
  kraken(c, cL, cD, m) {
    // oko
    const ex = 190,
      ey = 600,
      blink = m ? Math.max(0, Math.sin(0.4 * T) - 0.97) * 30 : 0;
    ctx.fillStyle = cD;
    ell(ex, ey, 70, 22);
    ctx.globalAlpha = 0.8;
    ctx.fillStyle = "rgba(255,170,120,.6)";
    ell(ex, ey, 28, Math.max(1, 11 - blink * 10));
    ctx.fillStyle = "rgba(60,10,40,.9)";
    ell(ex, ey, 4, Math.max(0.5, 9 - blink * 8));
    ctx.globalAlpha = 0.6;
    // macki
    for (const [x0, h, dir, ph] of [
      [22, 470, 1, 0],
      [330, 520, -1, 1.7],
      [276, 300, -1, 3.1],
    ]) {
      const pts = [];
      for (let k = 0; k <= 30; k++) {
        const u = k / 30,
          curl = u > 0.7 ? (u - 0.7) / 0.3 : 0,
          sway = m * 8 * u * Math.sin(0.3 * T + ph + 3 * u);
        pts.push([
          x0 + dir * (30 * Math.sin(u * 3 + ph) * u + 40 * curl * curl) + sway,
          680 - h * u + 30 * curl * curl,
          16 * (1 - u) + 3,
        ]);
      }
      ctx.fillStyle = c;
      for (const [px, py, r] of pts) circ(px, py, r);
      ctx.fillStyle = cL;
      for (let k = 2; k < 26; k += 3) {
        const [px, py, r] = pts[k];
        circ(px - dir * r * 0.55, py, r * 0.32);
      }
    }
  },
};
