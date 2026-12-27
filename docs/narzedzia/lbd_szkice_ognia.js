// Szkice wieży ognia Little Bean Defense, druga runda (25.12.2026; misa z płomieniem odrzucona jako „zbyt oklepana”). To NIE jest kod gry.
// Użycie: node docs/narzedzia/lbd_szkice_ognia.js wynik.png   (po akceptacji rysunek przenieść do td/js)
const { chromium } = require('playwright'), path = require('path').join(__dirname, '../../td/index.html');
function szkice() {
  const F = (c) => (ctx.fillStyle = c),
    R = (x, y, w, h, r, c) => (F(c), rr(x, y, w, h, r), ctx.fill()),
    C = (x, y, r, c) => (F(c), circ(x, y, r)),
    E = (x, y, a, b, c) => (F(c), ell(x, y, a, b)),
    P = (c, ...p) => { F(c); ctx.beginPath(); p.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.closePath(); ctx.fill(); },
    L = (c, w, f) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); f(); ctx.stroke(); ctx.lineCap = 'butt'; },
    G = '#F4C74F', GD = '#D9A531', GL = '#FFE9A8';
  const iskra = (x, y, s) => { F('#FFB23E'); ctx.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? s * 0.38 : s, a = (i * Math.PI) / 4; ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } ctx.fill(); C(x, y, s * 0.3, '#FFF6CF'); };
  const jez = (x, y, h, c) => { const w = h * 0.36; F(c); ctx.beginPath(); ctx.moveTo(x + h * 0.06, y - h); ctx.bezierCurveTo(x + w * 0.5, y - h * 0.7, x + w * 1.35, y - h * 0.42, x + w * 0.85, y - h * 0.13); ctx.quadraticCurveTo(x, y + h * 0.12, x - w * 0.95, y - h * 0.17); ctx.bezierCurveTo(x - w * 1.25, y - h * 0.5, x - w * 0.1, y - h * 0.6, x + h * 0.06, y - h); ctx.fill(); };
  const T_ = {
    // A. Słoneczna soczewka: wielkie szkło w złotym słońcu na widłach; skupia promień i podpala
    A() {
      R(-10, -3, 20, 4, 1.5, '#8E2F2A'); R(-10, -3, 20, 1.8, 1, '#F08C74');
      P('#D9493A', [-6, -3], [-3, -13], [3, -13], [6, -3]); P('#F08C74', [-6, -3], [-3, -13], [-1.2, -13], [-2.4, -3]); P('#B23530', [6, -3], [3, -13], [1.2, -13], [2.4, -3]);
      R(-4.5, -15, 9, 2.6, 1.2, G); R(1.5, -15, 3, 2.6, 1.2, GD);
      L(GD, 2.4, () => ctx.arc(0, -27, 12.4, 0.35, Math.PI - 0.35)); // widły
      C(-11.7, -23, 1.8, G); C(11.7, -23, 1.8, GD);
      for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, d = 0.17, r = i % 2 ? 13.4 : 15.6; P(Math.cos(a) + Math.sin(a) > 0.2 ? GD : G, [10 * Math.cos(a - d), -27 + 10 * Math.sin(a - d)], [r * Math.cos(a), -27 + r * Math.sin(a)], [10 * Math.cos(a + d), -27 + 10 * Math.sin(a + d)]); }
      C(0, -27, 10.4, GD); C(-0.4, -27.4, 9.9, G); C(0, -27, 8.2, '#FFB648'); C(-0.3, -27.3, 7.4, '#FFD676'); C(-0.9, -28, 5, '#FFEFB4'); C(-1.4, -28.6, 2.6, '#FFFDEB');
      F('rgba(255,255,255,.75)'); ctx.save(); ctx.translate(-4, -31); ctx.rotate(-0.75); ell(0, 0, 2.6, 1.1); ctx.restore();
      P('rgba(255,214,110,.5)', [5.5, -23], [3, -20.5], [20, -6.5]); P('rgba(255,250,210,.85)', [4.8, -22.2], [3.8, -21.3], [20, -6.5]); iskra(20, -6.5, 3.2);
    },
    // B. Kaflowy piecyk: cała wieża jest piecem – kafle, okrągłe drzwiczki z żarem, zakręcony komin plujący iskrami
    B() {
      for (const x of [-7, 7]) R(x - 1.6, -3, 3.2, 4, 1.2, GD);
      R(-10.5, -23, 21, 21, 4, '#2F9E93'); R(-10.5, -23, 15, 21, 4, '#5CCDBB'); R(-10.5, -23, 5, 21, 3, '#A4EBDD');
      ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 0.7; for (const y of [-16.5, -9.5]) { ctx.beginPath(); ctx.moveTo(-10, y); ctx.lineTo(10, y); ctx.stroke(); }
      for (const [x, y] of [[-7.8, -20], [7.8, -20], [-7.8, -5.5], [7.8, -5.5]]) { for (const [a, b] of [[1.1, 0], [-1.1, 0], [0, 1.1], [0, -1.1]]) C(x + a, y + b, 0.85, '#FFFFFF'); C(x, y, 0.7, G); }
      R(-11.6, -25, 23.2, 3, 1.4, G); R(5, -25, 6.6, 3, 1.4, GD);
      C(0, -12.5, 7, GD); C(-0.3, -12.8, 6.5, G); C(0, -12.5, 5.2, '#8E2F2A'); C(0, -11.8, 4.4, '#E8562F'); ctx.save(); ctx.beginPath(); ctx.arc(0, -12.5, 5.1, 0, 6.283); ctx.clip(); jez(-2, -7.6, 7, '#FF8F36'); jez(2.2, -7.6, 6, '#FF8F36'); jez(0.2, -7.4, 5.4, '#FFD04F'); ctx.restore();
      L(GD, 0.9, () => { ctx.moveTo(-5, -12.5); ctx.lineTo(5, -12.5); ctx.moveTo(0, -17.5); ctx.lineTo(0, -7.5); }); C(6.4, -12.5, 1.1, GL);
      L('#2F9E93', 5.4, () => { ctx.moveTo(-3, -25.5); ctx.bezierCurveTo(-3, -33, 5.5, -28.5, 5.5, -35.5); }); L('#7FDDCC', 2, () => { ctx.moveTo(-4, -25.8); ctx.bezierCurveTo(-4, -33, 4.4, -29.5, 4.4, -35); });
      R(1.6, -38, 8, 3, 1.3, G); R(6, -38, 3.6, 3, 1.3, GD); E(5.6, -38, 3, 0.9, '#8E2F2A'); jez(5.6, -37.6, 5.5, '#FF8F36'); jez(5.6, -37.6, 3.2, '#FFE07A'); iskra(12, -43, 2); iskra(1, -45, 1.5);
    },
    // C. Lampiony: wygięty słup jak pastorał, wiszą papierowe lampiony; wypuszcza je na stwory
    C() {
      E(0, -1, 9.5, 3.4, '#27325F'); E(0, -2.4, 9.5, 3.2, '#5B70B8'); E(-1, -2.8, 7, 2, '#8395D6');
      L('#27325F', 3.8, () => { ctx.moveTo(-3, -3); ctx.bezierCurveTo(-7, -20, -7, -40, 4, -40); ctx.bezierCurveTo(10, -40, 11, -34, 7, -33); });
      L('#4C60AB', 2, () => { ctx.moveTo(-3.6, -4); ctx.bezierCurveTo(-7.6, -20, -7.6, -40.6, 4, -40.6); });
      for (const y of [-11, -23]) R(-7.8 + (y === -11 ? 1.6 : 0), y, 5, 1.8, 0.8, G);
      const lamp = (x, y, s, c) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); L(GD, 0.8, () => { ctx.moveTo(0, -11); ctx.lineTo(0, -7); }); E(0, 0, 11, 11, 'rgba(255,226,130,.35)'); E(0, 0, 7.4, 6.6, c[2]); E(-0.7, 0, 6.5, 6.4, c[1]); E(-0.7, 0.5, 4.4, 5.6, c[0]); E(-0.7, 1, 2.1, 4.4, '#FFF3B8'); R(-3.4, -7.6, 6.8, 1.9, 0.8, G); R(-3, 5.6, 6, 1.7, 0.8, GD); L('#E8562F', 0.9, () => { for (const q of [-1.6, 0, 1.6]) (ctx.moveTo(q, 7.4), ctx.lineTo(q, 10.4)); }); ctx.restore(); };
      lamp(7, -21.5, 1.12, ['#FFB04A', '#F9743C', '#D94A30']); lamp(-11.5, -18, 0.62, ['#FFD866', '#FFB035', '#E58A1E']); L(GD, 0.9, () => { ctx.moveTo(-6, -26.5); ctx.lineTo(-11.5, -25); });
      lamp(19, -36, 0.5, ['#FFB7A8', '#F98A92', '#DE5F74']);
    },
    // D. Smocze jajo: pęknięte jajo grzeje się w gnieździe na skałce, z pęknięcia bucha żar
    D() {
      P('#6B4A3A', [-10, 1], [-11, -5], [-6, -10], [6, -10], [11, -5], [10, 1]); P('#A67A5E', [-10, 1], [-11, -5], [-6, -10], [-2, -10], [-4, 1]); P('#8A6049', [-4, 1], [-2, -10], [3, -10], [4, 1]);
      const y0 = -12;
      E(0, y0, 11.5, 4.4, '#7E8F2B'); for (let i = 0; i < 13; i++) { const a = -0.2 + i * 0.27; L(i % 2 ? '#C9D85A' : '#A3B63C', 1.5, () => { ctx.moveTo(11 * Math.cos(a), y0 + 3 * Math.sin(a)); ctx.lineTo(11 * Math.cos(a + 0.75), y0 + 1.5 + 3.4 * Math.sin(a + 0.75)); }); }
      const jajo = () => { ctx.beginPath(); ctx.moveTo(0, y0 - 24); ctx.bezierCurveTo(7, y0 - 24, 9.6, y0 - 11, 9, y0 - 6); ctx.bezierCurveTo(8, y0 + 2.4, -8, y0 + 2.4, -9, y0 - 6); ctx.bezierCurveTo(-9.6, y0 - 11, -7, y0 - 24, 0, y0 - 24); };
      F('rgba(255,244,190,.5)'); ell(0, y0 - 11, 14, 16);
      F('#E0417A'); jajo(); ctx.fill(); ctx.save(); jajo(); ctx.clip(); E(-3, y0 - 13, 8.4, 13, '#F56D9B'); E(-4.4, y0 - 15, 4.6, 8.5, '#FF9DBE');
      for (const [x, y, r] of [[-4.6, -5, 1.7], [5.8, -4.5, 1.6], [6, -14, 1.3], [-1, -1.6, 1.4], [-5.6, -12.5, 1.2]]) C(x, y0 + y, r, G);
      ctx.restore();
      const zyg = [[-4.5, -20], [-1.2, -16], [-3.4, -12.6], [1, -10], [-0.4, -6]]; L('#FF7A2E', 2.4, () => zyg.forEach(([x, y]) => ctx.lineTo(x, y0 + y))); L('#FFE07A', 1, () => zyg.forEach(([x, y]) => ctx.lineTo(x, y0 + y))); L('#FF7A2E', 1.3, () => { ctx.moveTo(-1.2, y0 - 16); ctx.lineTo(3, y0 - 18); }); 
      for (const a of [-7, 7]) { E(a, y0 + 2.4, 5.4, 2, '#A3B63C'); E(a - 1, y0 + 1.8, 3.6, 1.2, '#C9D85A'); }
      iskra(-9, y0 - 25, 2); iskra(8.6, y0 - 26.5, 1.5); iskra(-2.5, y0 - 29, 1.4);
    },
  };
  const W = 1000, H = 560, K = 2, cv = document.createElement('canvas');
  cv.width = W * K; cv.height = H * K;
  const old = ctx; ctx = cv.getContext('2d'); CALM = true; TD.mode = 'build'; ctx.scale(K, K);
  ctx.fillStyle = '#FFF9EE'; ctx.fillRect(0, 0, W, H);
  const txt = (s, x, y, f, w = 800, al = 'center') => { ctx.fillStyle = '#4A3F73'; ctx.font = `${w} ${f}px Nunito`; ctx.textAlign = al; ctx.fillText(s, x, y); };
  const pas = (y, h, t) => { F('#B9DDA0'); rr(20, y, W - 40, h, 16); ctx.fill(); txt(t, 32, y - 10, 18, 900, 'left'); };
  const st = (k, x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); E(0, 2, 23, 10, '#A89BD0'); E(0, 0, 23, 10, '#EDE7FA'); E(0, 0, 18, 7.4, '#D9CFF0'); if (T_[k]) (ctx.scale(1.25, 1.25), T_[k]()); else SKY_TW[k](0, 0, 0, 0, 0, { aim: 0 }); ctx.restore(); };
  pas(42, 270, 'Wieża ognia, nowe pomysły (1. poziom)');
  [['A', 'A. Słoneczna soczewka'], ['B', 'B. Kaflowy piecyk'], ['C', 'C. Lampiony'], ['D', 'D. Smocze jajo']].forEach(([k, n], i) => { st(k, 140 + 240 * i, 245, 3.1); txt(n, 140 + 240 * i, 300, 16); });
  pas(362, 170, 'W wielkości z mapy, obok obecnych wież');
  ['A', 'B', 'C', 'D', ...TD_TORD.slice(0, 5)].forEach((k, i) => st(k, 85 + 103 * i, 490, 1.6));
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
