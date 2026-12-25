// Szkice nowych wież Little Bean Defense do oceny (25.12.2026). To NIE jest kod gry: rysuje planszę PNG z propozycjami.
// Użycie: node docs/narzedzia/lbd_szkice_wiez.js wynik.png   (po akceptacji rysunek przenieść do td/js)
const { chromium } = require('playwright'), path = require('path').join(__dirname, '../../td/index.html');
function szkice() {
  const G = { b: '#F4C74F', bD: '#D9A531' };
  const PAL = {
    mak: { sL: '#F58B7C', s: '#E2513F', sD: '#BF3A33', sDD: '#9A2C2B', ...G },
    kobalt: { sL: '#8FB4F7', s: '#4C7FE6', sD: '#3862C0', sDD: '#2A4C9B', ...G },
    miod: { sL: '#FFE08A', s: '#F6BC33', sD: '#D99A1E', sDD: '#B57B12', b: '#FFFFFF', bD: '#F0E3C8' },
    limonka: { sL: '#D3EC85', s: '#A6CE3B', sD: '#82A92A', sDD: '#658620', ...G },
    kakao: { sL: '#C79A7C', s: '#9C6B4E', sD: '#7C523B', sDD: '#613F2D', ...G },
  };
  const PH = [9, 12, 15, 16];
  // wspólny dół wieży; oddaje wysokość wierzchu głowicy
  const dol = (lv, bok) => {
    const base = -3, ph = PH[lv];
    skyTwSlab(0, 1, 10, 4, 1.8);
    if (lv >= 2) bok(4.5, -3, 0.8, 2);
    skyTwPillar(0, base, 6.5, 4.5, ph);
    if (lv >= 1) skyTwBand(0, base - 2, 6.1, 2);
    if (lv >= 2) skyTwBand(0, base - ph + 3, 5.1, 1.6);
    skyTwSlab(0, base - ph + 0.5, 6.5, 3.5, 1.5);
    if (lv >= 1) (bok(-9, 0, lv >= 2 ? 1 : 0.8, 0), bok(9, 0, lv >= 2 ? 0.95 : 0.75, 1));
    return base - ph - 3;
  };
  const ring = (y, r, front, item) => {
    ctx.strokeStyle = front ? '#D9A531' : '#F4C74F';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, y, r, r * 0.32, 0, front ? 0 : Math.PI, front ? Math.PI : 0);
    ctx.stroke();
    for (let i = 0; i < 3; i++) {
      const a = 0.9 + (i * 6.283) / 3;
      if (Math.sin(a) >= 0 === front) item(r * Math.cos(a), y + r * 0.32 * Math.sin(a));
    }
  };
  // płomień: x, y – podstawa, h – wysokość; trzy warstwy, czubek lekko odchylony
  const plomien = (x, y, h) => {
    const w = h * 0.36,
      jez = (dx, k, col, wy) => {
        const H = h * k, W = w * k;
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(x + dx + wy * H, y - H);
        ctx.bezierCurveTo(x + dx + W * 0.5, y - H * 0.7, x + dx + W * 1.35, y - H * 0.42, x + dx + W * 0.85, y - H * 0.13);
        ctx.quadraticCurveTo(x + dx + W * 0.4, y + H * 0.05, x + dx, y + H * 0.04);
        ctx.quadraticCurveTo(x + dx - W * 0.6, y + H * 0.05, x + dx - W * 0.95, y - H * 0.17);
        ctx.bezierCurveTo(x + dx - W * 1.25, y - H * 0.5, x + dx - W * 0.1, y - H * 0.6, x + dx + wy * H, y - H);
        ctx.fill();
      };
    jez(-w * 0.55, 0.68, '#F0672E', -0.12);
    jez(w * 0.6, 0.6, '#F0672E', 0.16);
    jez(0, 1, '#F98A33', 0.05);
    jez(0, 0.7, '#FFC23E', 0.03);
    jez(-w * 0.05, 0.4, '#FFF3B8', 0);
  };
  const misa = (x, y, r, h) => {
    ctx.fillStyle = '#D9A531';
    ctx.beginPath(); ctx.moveTo(x - r, y); ctx.quadraticCurveTo(x - r * 0.8, y + h, x, y + h); ctx.quadraticCurveTo(x + r * 0.8, y + h, x + r, y); ctx.fill();
    ctx.fillStyle = '#F4C74F';
    ctx.beginPath(); ctx.moveTo(x - r, y); ctx.quadraticCurveTo(x - r * 0.8, y + h, x, y + h); ctx.quadraticCurveTo(x + r * 0.15, y + h * 0.6, x + r * 0.25, y); ctx.fill();
  };
  const rant = (x, y, r) => { ctx.fillStyle = '#FFE48A'; rr(x - r - 0.8, y - 0.9, 2 * r + 1.6, 1.9, 0.9); ctx.fill(); };
  const T_ = {
    ogien(lv) {
      const top = dol(lv, (x, y, s) => { ctx.fillStyle = '#B88A22'; ctx.fillRect(x - 0.6 * s, y - 6 * s, 1.2 * s, 6 * s); misa(x, y - 7.2 * s, 2.5 * s, 2 * s); plomien(x, y - 7 * s, 6.5 * s); });
      const r = [6.5, 7.2, 8.2, 8.6][lv], h = [17, 20, 24, 27][lv], my = top - 4.2;
      ctx.fillStyle = 'rgba(255,240,170,.45)'; ell(0, my - h * 0.4, r + 6, h * 0.62);
      if (lv >= 3) ring(my - 5, 14, false, (x, y) => plomien(x, y + 2, 6));
      plomien(0, my + 1, h);
      misa(0, my, r, 4.6); rant(0, my, r);
      ctx.fillStyle = '#FF9A4A'; circ(-h * 0.36, my - h * 0.72, 0.9); circ(h * 0.33, my - h * 0.86, 0.7);
      if (lv >= 3) ring(my - 5, 14, true, (x, y) => plomien(x, y + 2, 6));
    },
    // Deszczowa: przechylona konewka, z sitka lecą krople
    deszcz(lv) {
      const kr = (x, y, s) => { ctx.fillStyle = '#4FB4EE'; ctx.beginPath(); ctx.moveTo(x, y - 3.4 * s); ctx.quadraticCurveTo(x + 2.5 * s, y, x, y + 1.6 * s); ctx.quadraticCurveTo(x - 2.5 * s, y, x, y - 3.4 * s); ctx.fill(); ctx.fillStyle = '#DDF4FF'; circ(x - 0.5 * s, y - 0.1 * s, 0.5 * s); };
      const top = dol(lv, (x, y, s) => { ctx.fillStyle = '#57B26A'; ctx.fillRect(x - 0.5 * s, y - 5 * s, s, 5 * s); ctx.fillStyle = '#FFFFFF'; for (let i = 0; i < 5; i++) circ(x + 2 * s * Math.cos(i * 1.257), y - 6 * s + 2 * s * Math.sin(i * 1.257), 1.3 * s); ctx.fillStyle = '#F4C74F'; circ(x, y - 6 * s, 1.2 * s); });
      const k = [1, 1.12, 1.25, 1.32][lv];
      ctx.save(); ctx.translate(-2, top - 7.5 * k); ctx.scale(k, k); ctx.rotate(0.28);
      ctx.strokeStyle = '#D9A531'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.ellipse(-6.5, 0, 4.5, 5, 0, 1.2, 5.1); ctx.stroke();
      ctx.fillStyle = '#C9DDF5'; ctx.beginPath(); ctx.moveTo(4, 3.5); ctx.lineTo(13, -5); ctx.lineTo(14.6, -3.2); ctx.lineTo(4, 7); ctx.fill();
      ctx.fillStyle = '#DCEBFB'; rr(-6, -5.5, 12, 12.5, 2.4); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; rr(-6, -5.5, 4.4, 12.5, 2.2); ctx.fill();
      ctx.fillStyle = '#B4CDEB'; rr(3, -5.5, 3, 12.5, 1.5); ctx.fill();
      ctx.fillStyle = '#F4C74F'; ctx.fillRect(-6, 3.6, 9, 1.7); ctx.fillStyle = '#D9A531'; ctx.fillRect(3, 3.6, 3, 1.7);
      ctx.fillStyle = '#F4C74F'; rr(-6.8, -6.8, 13.6, 2.2, 1); ctx.fill();
      ctx.save(); ctx.translate(14.4, -4.8); ctx.rotate(0.8); ctx.fillStyle = '#D9A531'; ell(0, 0, 1.6, 3.6); ctx.fillStyle = '#FFE48A'; ell(0.6, 0, 1.1, 2.9); ctx.restore();
      ctx.restore();
      for (const [x, y, s] of [[13, 2, 1], [17, 6, 0.85], [12, 10, 0.8], [18, 14, 1]]) kr(x * k * 0.93, top - 7.5 * k + y, s * 0.95);
    },
    // Różana: donica z kolczastym krzewem, obok na drodze kolczaste kłębki
    roza(lv) {
      const lis = (x, y, a, s) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = '#3F9A5C'; ell(0, 0, 3.6 * s, 1.9 * s); ctx.fillStyle = '#74C685'; ell(-0.5 * s, -0.5 * s, 2.5 * s, 0.9 * s); ctx.restore(); };
      const kw = (x, y, s) => { ctx.fillStyle = '#D93F74'; for (let i = 0; i < 5; i++) circ(x + 2.1 * s * Math.cos(i * 1.257 - 0.5), y + 1.9 * s * Math.sin(i * 1.257 - 0.5), 1.9 * s); ctx.fillStyle = '#F2719B'; circ(x - 0.4 * s, y - 0.4 * s, 2.2 * s); ctx.fillStyle = '#FFB3CB'; circ(x - 0.6 * s, y - 0.7 * s, 1.1 * s); };
      const kol = (x, y, s) => { ctx.fillStyle = '#8A3F5C'; for (let i = 0; i < 9; i++) { const a = i * 0.698; ctx.beginPath(); ctx.moveTo(x + 5 * s * Math.cos(a), y + 5 * s * Math.sin(a)); ctx.lineTo(x + 2.6 * s * Math.cos(a + 0.45), y + 2.6 * s * Math.sin(a + 0.45)); ctx.lineTo(x + 2.6 * s * Math.cos(a - 0.45), y + 2.6 * s * Math.sin(a - 0.45)); ctx.fill(); } ctx.fillStyle = '#C4567F'; circ(x, y, 2.9 * s); ctx.fillStyle = '#EE93B2'; circ(x - 0.8 * s, y - 0.9 * s, 1.2 * s); };
      const top = dol(lv, (x, y, s) => kol(x, y - 3 * s, 0.75 * s));
      const k = [1, 1.12, 1.25, 1.32][lv];
      ctx.save(); ctx.translate(0, top); ctx.scale(k, k);
      ctx.strokeStyle = '#2F7F4B'; ctx.lineWidth = 1.7; ctx.lineCap = 'round';
      for (const [x, y, c] of [[-9, -9, -7], [9, -10, 7], [0, -16, -3], [-5, -14, -6], [6, -5, 8]]) { ctx.beginPath(); ctx.moveTo(0, -2); ctx.quadraticCurveTo(c, -4, x, y); ctx.stroke(); }
      ctx.lineCap = 'butt';
      for (const [x, y, a, s] of [[-6, -5, 0.6, 1.1], [6, -4, -0.5, 1.1], [-4, -9, 1, 1.1], [4, -9, -1, 1.2], [0, -7, 0, 1.3], [-10, -7, 0.3, 0.8], [10, -7, -0.4, 0.8], [-2, -13, 1.3, 0.9], [3, -14, -0.9, 0.9], [0, -3.4, 0, 1.3]]) lis(x, y, a, s);
      kw(-8, -10, 1.05); kw(8, -11, 1); kw(0, -16.5, 1.25); kw(-1, -7.5, 0.85);
      ctx.restore();
      misa(0, top - 2.2, 6.4, 3.4); rant(0, top - 2.2, 6.4);
      kol(17, 2, 1); kol(24, -2, 0.85); kol(22, 6, 0.8);
    },
    // Moździerz: gruba lufa w górę, w wylocie bomba
    mozdz(lv) {
      const P = SKY_TWC, bom = (x, y, r) => { ctx.fillStyle = '#4A4470'; circ(x, y, r); ctx.fillStyle = '#6D66A0'; circ(x - 0.2 * r, y - 0.2 * r, 0.72 * r); ctx.fillStyle = '#C9C6EA'; circ(x - 0.4 * r, y - 0.45 * r, 0.24 * r); };
      const top = dol(lv, (x, y, s) => bom(x, y - 2.4 * s, 2.6 * s));
      const k = [1, 1.12, 1.25, 1.32][lv];
      ctx.save(); ctx.translate(-1, top - 4.5 * k); ctx.scale(k, k); ctx.rotate(0.55);
      bom(0, -13, 4.1);
      ctx.fillStyle = P.s; ctx.beginPath(); ctx.moveTo(-5, 3); ctx.lineTo(-6.6, -11); ctx.lineTo(6.6, -11); ctx.lineTo(5, 3); ctx.quadraticCurveTo(0, 8, -5, 3); ctx.fill();
      ctx.fillStyle = P.sL; ctx.beginPath(); ctx.moveTo(-5, 3); ctx.lineTo(-6.6, -11); ctx.lineTo(-3, -11); ctx.lineTo(-2.3, 5); ctx.fill();
      ctx.fillStyle = P.sD; ctx.beginPath(); ctx.moveTo(5, 3); ctx.lineTo(6.6, -11); ctx.lineTo(3, -11); ctx.lineTo(2.3, 5); ctx.fill();
      for (const [y, r] of [[-11, 7.6], [-2, 6.2]]) { ctx.fillStyle = '#F4C74F'; rr(-r, y - 1.4, 2 * r, 2.8, 1.2); ctx.fill(); ctx.fillStyle = '#D9A531'; rr(r * 0.4, y - 1.4, r * 0.6, 2.8, 1.2); ctx.fill(); }
      ctx.restore();
      ctx.fillStyle = '#D9A531'; circ(-0.6, top - 3.8 * k, 2.6 * k); ctx.fillStyle = '#FFE48A'; circ(-1, top - 4.2 * k, 1.5 * k);
    },
  };
  // znaczki żywiołów: r – promień; każdy ma inny kształt tła i inny rysunek
  const znak = {
    ogien(r) { ctx.fillStyle = '#D8432F'; ctx.beginPath(); ctx.moveTo(0, -r * 1.15); ctx.lineTo(r * 1.12, r * 0.85); ctx.lineTo(-r * 1.12, r * 0.85); ctx.closePath(); ctx.lineJoin = 'round'; ctx.strokeStyle = '#D8432F'; ctx.lineWidth = r * 0.4; ctx.stroke(); ctx.fill(); plomien(0, r * 0.72, r * 1.35); },
    woda(r) { ctx.fillStyle = '#2E86D6'; ctx.beginPath(); ctx.moveTo(0, -r * 1.35); ctx.bezierCurveTo(r * 0.5, -r * 0.5, r * 1.1, -r * 0.05, r * 1.05, r * 0.4); ctx.arc(0, r * 0.3, r * 1.05, 0.1, Math.PI - 0.1); ctx.bezierCurveTo(-r * 1.1, -r * 0.05, -r * 0.5, -r * 0.5, 0, -r * 1.35); ctx.fill(); ctx.strokeStyle = '#E4F5FF'; ctx.lineWidth = r * 0.2; ctx.lineCap = 'round'; for (const y of [0.15, 0.62]) { ctx.beginPath(); ctx.moveTo(-r * 0.6, r * y); ctx.quadraticCurveTo(-r * 0.3, r * (y - 0.3), 0, r * y); ctx.quadraticCurveTo(r * 0.3, r * (y + 0.3), r * 0.6, r * y); ctx.stroke(); } ctx.lineCap = 'butt'; },
    ziemia(r) { ctx.fillStyle = '#8A5A3C'; rr(-r, -r, 2 * r, 2 * r, r * 0.35); ctx.fill(); ctx.fillStyle = '#E3BE8E'; ctx.beginPath(); ctx.moveTo(-r * 0.8, r * 0.62); ctx.lineTo(-r * 0.15, -r * 0.65); ctx.lineTo(r * 0.25, 0); ctx.lineTo(r * 0.42, -r * 0.2); ctx.lineTo(r * 0.82, r * 0.62); ctx.fill(); ctx.fillStyle = '#FFF3DC'; ctx.beginPath(); ctx.moveTo(-r * 0.38, -r * 0.2); ctx.lineTo(-r * 0.15, -r * 0.65); ctx.lineTo(r * 0.12, -r * 0.2); ctx.lineTo(-r * 0.12, -r * 0.05); ctx.fill(); },
    lod(r) { ctx.fillStyle = '#5CC3E8'; ctx.beginPath(); for (let i = 0; i < 6; i++) ctx.lineTo(r * 1.2 * Math.cos(i * 1.0472 + 0.5236), r * 1.2 * Math.sin(i * 1.0472 + 0.5236)); ctx.fill(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = r * 0.17; ctx.lineCap = 'round'; for (let i = 0; i < 6; i++) { ctx.save(); ctx.rotate(i * 1.0472); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -r * 0.82); ctx.moveTo(-r * 0.24, -r * 0.72); ctx.lineTo(0, -r * 0.48); ctx.lineTo(r * 0.24, -r * 0.72); ctx.stroke(); ctx.restore(); } ctx.lineCap = 'butt'; },
  };
  // ---- plansza ----
  const W = 1000, H = 900, K = 2, cv = document.createElement('canvas');
  cv.width = W * K; cv.height = H * K;
  const old = ctx; ctx = cv.getContext('2d'); CALM = true; TD.mode = 'build';
  ctx.scale(K, K);
  ctx.fillStyle = '#FFF9EE'; ctx.fillRect(0, 0, W, H);
  const txt = (s, x, y, f = 15, w = 700, al = 'center', col = '#4A3F73') => { ctx.fillStyle = col; ctx.font = `${w} ${f}px Nunito`; ctx.textAlign = al; ctx.fillText(s, x, y); };
  const pas = (y, h, t) => { ctx.fillStyle = '#B9DDA0'; rr(20, y, W - 40, h, 16); ctx.fill(); txt(t, 32, y - 9, 18, 900, 'left'); };
  const kolo = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#A89BD0'; ell(0, 2, 23, 10); ctx.fillStyle = '#EDE7FA'; ell(0, 0, 23, 10); ctx.fillStyle = '#D9CFF0'; ell(0, 0, 18, 7.4); ctx.restore(); };
  const wieza = (k, pal, x, y, lv, s) => { kolo(x, y, s); ctx.save(); ctx.translate(x, y); ctx.scale(s * 1.25, s * 1.25); const o = SKY_TWC; SKY_TWC = PAL[pal]; T_[k](lv); SKY_TWC = o; ctx.restore(); };
  pas(40, 200, 'Wieża ognia: wybierz kolor (1. poziom)');
  [['mak', 'A. Mak'], ['kobalt', 'B. Kobalt'], ['miod', 'C. Miód'], ['limonka', 'D. Limonka']].forEach(([p, n], i) => { wieza('ogien', p, 140 + 240 * i, 178, 0, 2.6); txt(n, 140 + 240 * i, 230, 16, 800); });
  pas(290, 170, 'Wieża ognia rośnie (poziomy 1–4) i stoi obok obecnych wież');
  for (let i = 0; i < 4; i++) (wieza('ogien', 'mak', 80 + 105 * i, 420, i, 1.6), txt(String(i + 1), 80 + 105 * i, 452, 15, 800));
  TD_TORD.slice(0, 5).forEach((k, i) => { const x = 530 + 100 * i; kolo(x, 420, 1.6); ctx.save(); ctx.translate(x, 420); ctx.scale(1.6, 1.6); SKY_TW[k](0, 0, 0, 0, 0, { aim: 0 }); ctx.restore(); txt(TD_TOWERS[k].n.replace('Wieża g', 'G'), x, 452, 13, 700); });
  pas(505, 195, 'Trzy inne wieże: wybierz, które robić (kolory przykładowe)');
  [['deszcz', 'kobalt', '1. Deszczowa'], ['roza', 'miod', '2. Różana'], ['mozdz', 'limonka', '3. Moździerz']].forEach(([k, p, n], i) => { wieza(k, p, 180 + 310 * i, 635, 0, 2.6); txt(n, 180 + 310 * i, 688, 16, 800); });
  pas(750, 130, 'Znaczki żywiołów: każdy ma inny kształt');
  [['ogien', 'Ogień'], ['woda', 'Woda'], ['ziemia', 'Ziemia'], ['lod', 'Lód']].forEach(([k, n], i) => { const x = 130 + 240 * i; ctx.save(); ctx.translate(x, 805); znak[k](24); ctx.restore(); ctx.save(); ctx.translate(x + 60, 815); znak[k](8); ctx.restore(); txt(n, x, 864, 16, 800); });
  ctx = old;
  return cv.toDataURL('image/png');
}
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.goto('file://' + path);
  await p.evaluate(() => document.fonts.load('800 16px Nunito', 'Aąż'));
  const d = await p.evaluate(szkice);
  require('fs').writeFileSync(process.argv[2] || 'szkice.png', Buffer.from(d.split(',')[1], 'base64'));
  await b.close();
})();
