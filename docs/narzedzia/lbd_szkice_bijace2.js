// Szkice do zgody (26.12.2026): poziomy 1–4 Studni, Kogucika i Kamiennego olbrzyma oraz cztery łączenia pod obrażenia. To NIE jest kod gry.
// Użycie: node docs/narzedzia/lbd_szkice_bijace2.js folder   → poziomy_studnia.png, poziomy_kogucik.png, poziomy_olbrzym.png, laczenia_bijace.png
// Przyjęte 26.12.2026; w grze (24pb, 24s) obrażenia są po pomiarach inne niż tutaj.
// Rysunki wież bierze z lbd_szkice_bijace.js (pędzle i T_). Liczby po próbie w symulacji, do ostatecznego sprawdzenia po dodaniu do gry.
const { chromium } = require('playwright'), fs = require('fs'), dir = require('path');
const WIEZE = [
  { k: 'studnia', z: 'woda', n: 'Studnia', op: 'Chlusta w jednego stwora, a reszta wody leci na następnego.', cena: 90, l: [
    [46, 90, '', 'Reszta wody leci dalej', 'nawet na kilka stworów.'],
    [69, 65, 'Rozchlapanie', 'Stwory tuż obok trafionego', 'dostają 30% obrażeń.'],
    [100, 110, 'Do dna', 'Na następnego zostaje zawsze', 'co najmniej połowa wody.'],
    ['2 × 108', 160, 'Dwa wiadra', 'Chlusta w dwa stwory naraz,', 'a każda reszta leci dalej.'],
    [165, 160, 'Wielkie wiadro', 'Jedno chluśnięcie, za to', 'dużo mocniejsze.']] },
  { k: 'kogucik', z: 'wiatr', n: 'Kogucik na dachu', op: 'Strzała przebija pancerz i pancernego rani dwa razy mocniej.', cena: 95, l: [
    [26, 95, '', 'Pancernego za 52. Najpierw', 'celuje w pancerne stwory.'],
    [38, 70, 'Zdarcie osłon', 'Zrywa mgłę, tarczę', 'i kubraczek.'],
    [55, 115, 'Na wylot', 'Strzała leci dalej i rani drugiego', 'stwora za 60% obrażeń.'],
    ['2 × 54', 165, 'Dwie strzały', 'Strzela w dwa stwory naraz.', ''],
    [78, 165, 'Diamentowy grot', 'Pancernego rani trzy razy', 'mocniej: za 234.']] },
  { k: 'olbrzym', z: 'ziemia', n: 'Kamienny olbrzym', op: 'Pięść spada na najsilniejszego blisko, a obok boli o połowę mniej.', cena: 100, l: [
    [42, 100, '', 'Najkrótszy zasięg, za to', 'najmocniejszy cios w ziemi.'],
    [63, 70, 'Mocny cios', 'Co czwarty cios bije', 'dwa razy mocniej.'],
    [91, 120, 'Trzęsienie', 'Stwory tuż obok dostają', '75% zamiast połowy.'],
    ['2 × 90', 170, 'Dwie pięści', 'Bije dwa stwory naraz.', ''],
    [136, 170, 'Pięść jak góra', 'Jedna ogromna pięść,', 'większy krąg uderzenia.']] },
];
const LACZ = [
  ['wulkan', 'Wulkan', 'ogien', 'ziemia', 'Wyrzuca lawę w największą grupę', 'i mocno rani wszystkich w kręgu.', 'tłum'],
  ['fajerwerki', 'Fajerwerki', 'ogien', 'grom', 'Rakieta bije najsilniejszego,', 'a iskry lecą w pięć stworów obok.', 'bossowie i tłum'],
  ['armata', 'Wodna armata', 'woda', 'wiatr', 'Jeden strzał leci w linii przez pół', 'mapy i przebija pancerz.', 'pancerz i tłum'],
  ['meteoryt', 'Meteoryt', 'ziemia', 'grom', 'Spada rzadko, ale sięga całej mapy', 'i uderza bardzo mocno.', 'bossowie'],
];
const src = fs.readFileSync(dir.join(__dirname, 'lbd_szkice_bijace.js'), 'utf8'), PEDZLE = src.split('function szkice(LISTA) {')[1].split('  // ---------- strzały;')[0];
function szkice([WIEZE, LACZ, PEDZLE]) {
  const { F, R, C, E, D, L, W, O, G, GD, GL, kropla, gwiazdka, glaz, piesc, T_ } = (0, eval)(`(() => {${PEDZLE}; return { F, R, C, E, D, L, W, O, G, GD, GL, kropla, gwiazdka, glaz, piesc, T_ }; })()`);
  const blysk = (x, y, s, c = '#FFC928') => D(c, `M${x + 1.5 * s} ${y - 6 * s}L${x - 3 * s} ${y + 0.8 * s}L${x - 0.4 * s} ${y + 0.8 * s}L${x - 1.6 * s} ${y + 6 * s}L${x + 3 * s} ${y - 1.4 * s}L${x + 0.3 * s} ${y - 1.4 * s}Z`);
  const zyg = (d, w = 1) => (L('#FFFFFF', 2.8 * w, d), L('#FFC928', 1.4 * w, d));
  const kwiat = (x, y, s, c = '#FF9DBE') => O(x, y, 0, s, () => { for (let i = 0; i < 5; i++) C(2 * Math.cos(1.257 * i), 2 * Math.sin(1.257 * i), 1.5, c); C(0, 0, 1.2, '#FFE07A'); });
  const wiadro = (x, y, s, r = 0, zl = 0) => O(x, y, r, s, () => { D('#8A4F2C', 'M-5.4 -4.6L5.4 -4.6L4.2 5L-4.2 5Z'); D('#D9985C', 'M-5.4 -4.6L2 -4.6L1.6 5L-4.2 5Z'); R(-5.4, -2.6, 10.8, 1.5, 0.4, zl ? G : '#8896A8'); R(-4.8, 1.8, 9.6, 1.5, 0.4, zl ? G : '#8896A8'); E(0, -4.6, 5.4, 1.7, '#5F3620'); E(0, -4.8, 4.5, 1.2, '#7CCBF5'); });
  const plyta = (a, b, c, w = 13) => { E(0, 0.8, w, 4.4, c); R(-w, -2.6, 2 * w, 3.4, 0, c); W(`M${-w} -3L${w * 0.35} -3L${w * 0.35} 6L${-w} 6Z`, () => { E(0, 0.8, w, 4.4, b); R(-w, -2.6, 2 * w, 3.4, 0, b); }); E(0, -2.6, w, 4.2, b); E(-0.8, -3, w - 1.8, 3.2, a); };
  // co dochodzi na wieży z poziomem: lv 0–4 (3 – pierwsza droga, 4 – druga)
  const D_ = {
    studnia(lv) {
      if (lv >= 1) { L(G, 1.7, 'M-17.4 -31.2L-11 -31.2L0 -34.4L11 -31.2L17.4 -31.2'); kwiat(-12.4, -1, 1); kwiat(-9, 2, 0.75, '#FFFFFF'); }
      if (lv >= 2) { L('#D9A531', 1.4, 'M-14.2 -8.4C-8 -4.6 8 -4.6 14.2 -8.4'); kwiat(12.6, -0.6, 1); L('#8A4F2C', 0.9, 'M-14.6 -31L-14.6 -27.4'); R(-16.6, -27.4, 4, 5, 1.2, GD); R(-15.8, -26.6, 2.4, 3.4, 0.8, '#FFF6C9'); }
      if (lv === 3) { wiadro(-5.2, -19, 0.95, -0.7, 1); wiadro(5, -19.4, 1.02, 0.95, 1); } if (lv === 4) wiadro(2.4, -19.4, 1.62, 0.8, 1);
    },
    kogucik(lv) {
      if (lv >= 1) { L(G, 1.6, 'M-14.6 -16C-9 -12.6 9 -12.6 14.6 -16'); C(-12.4, 0.6, 2.4, '#3F9A5C'); C(-9.8, 1.8, 2, '#6CC77E'); }
      if (lv >= 2) { D('#F2647F', 'M7.4 -10L10.4 -10L11 -4L9 -5.4L7.8 -4Z'); R(6, -11, 5.4, 1.4, 0.6, G); C(12.6, 0.6, 2.4, '#3F9A5C'); C(9.8, 1.8, 2, '#6CC77E'); L('#FFFFFF', 1, 'M-22 -44C-18 -47 -15 -43 -18 -41M20 -46C24 -48 26 -44 23 -43'); }
      if (lv === 3) { L('#8C5A24', 1.6, 'M-15 -31.6L15 -31.6'); D('#F2647F', 'M21 -31.6L14 -34.8L15 -31.6L14 -28.4Z'); D('#C98A2E', 'M-19 -34.8L-14 -31.6L-19 -28.4L-16 -31.6Z'); }
      if (lv === 4) { D('#2F9FD8', 'M27 -35L16 -41L18 -35L16 -29Z'); D('#A9EBFF', 'M27 -35L16 -41L18 -35Z'); D('#FFFFFF', 'M24 -35.6L17.6 -39.4L18.6 -36.4Z'); }
    },
    olbrzym(lv) {
      if (lv >= 1) { kwiat(4.6, -43.6, 0.9, '#FFFFFF'); R(-18.6, -14, 4.6, 2.4, 1, G); }
      if (lv >= 2) { L(G, 2.2, 'M-11.6 -11.4C-6 -7.6 6 -7.6 11.6 -11.4'); O(0, -9.4, 0, 1, () => { D('#1F9A8A', 'M0 -3.4L3 0L0 3.4L-3 0Z'); D('#9AF0DE', 'M0 -3.4L0 3.4L-3 0Z'); }); kwiat(-13, 1.6, 0.9); kwiat(11.6, 2.6, 0.9, '#FFE07A'); }
      if (lv === 3) { glaz(-15.4, -27, 4.6, 7.4, -0.5); O(-20.6, -37.6, -0.25, 0.86, () => (ctx.scale(-1, 1), piesc())); } if (lv === 4) O(21.6, -40, 0.25, 1.42, piesc);
    },
  };
  const wieza = (k, lv) => { if (lv >= 3) pozPoswiata({ x: 0, y: 0, lv }); T_[k](); D_[k](lv); if (lv >= 3) skyCrown(0, 1, lv === 4); }; // korona i poświata jak w grze
  // ---------- łączenia ----------
  const M_ = {
    wulkan() {
      E(0, 0.4, 19, 5.6, '#4E9147'); E(-1, -0.6, 17.4, 4.6, '#86CB6C');
      const k = 'M-17.6 0C-12 -8 -10 -22 -7.4 -29L7.4 -29C10 -22 12 -8 17.6 0C10 5 -10 5 -17.6 0'; D('#5F4338', k); W(k, () => { D('#8A6350', 'M-20 4L-7.4 -30L3 -30C5 -18 5 -6 8 5Z'); D('#B58A70', 'M-20 4L-7.4 -30L-3.4 -30C-5 -18 -8 -6 -11 5Z'); });
      D('#E2412C', 'M-7.4 -29C-6 -20 -8 -16 -5 -12C-3.6 -9.6 -1.6 -12 -2 -16C-0.4 -20 1.6 -16 2 -8C2.4 -3.6 5.6 -4 5.4 -9C5 -16 8 -20 7.4 -29Z'); D('#FF9A3D', 'M-5.8 -29C-5 -21 -6 -17 -4.4 -14C-3 -13 -3 -18 -1 -21C2 -20 3 -14 3.6 -8C4.6 -9 3.6 -17 5.8 -29Z');
      E(0, -29, 7.6, 2.6, '#5F4338'); E(0, -29, 6.4, 1.9, '#FFD65C'); E(0, -28.6, 4, 1, '#FFF6C4');
      C(-9, -42, 5, 'rgba(120,96,110,.55)'); C(-3.6, -46.4, 5.8, 'rgba(120,96,110,.55)'); C(3.4, -43.6, 4.6, 'rgba(150,124,136,.55)');
      D('#E2412C', 'M-4 -29C-5 -35 -2 -37 -2.6 -41C1 -39 1.6 -36 1.4 -34.6C3 -35.6 3.6 -37.4 3.4 -39C6 -35 5 -31 4 -29Z'); D('#FFC93C', 'M-2 -29C-2.6 -32 -0.6 -33.6 -0.6 -36C1.6 -33.6 2.6 -31 2 -29Z');
      glaz(-14.6, 1.4, 4, 3); glaz(13.6, 2, 4.6, 3.4, 0.2); kwiat(-19, -1, 0.8);
    },
    fajerwerki() {
      plyta('#FFF0D0', '#F2B66A', '#B56F2E', 15);
      const rak = (x, y, a, s, c, cl, cd) => O(x, y, a, s, () => { L('#8A4F2C', 1.4, 'M0 0L0 14'); R(-3.6, -14, 7.2, 14, 1, cd); R(-3.6, -14, 4.8, 14, 1, c); R(-3.6, -14, 1.8, 14, 0.8, cl); R(-3.6, -9, 7.2, 2, 0, '#FFF6E4'); R(-3.6, -4.6, 7.2, 2, 0, '#FFF6E4'); D(GD, 'M-5 -13.6L0 -22L5 -13.6Z'); D(GL, 'M-5 -13.6L0 -22L0.4 -13.6Z'); });
      rak(-7.4, -21, -0.3, 1, '#3E95E0', '#9AD0FF', '#2467A8'); rak(7.4, -21, 0.3, 1, '#3DB37A', '#A8EBC4', '#24784E'); rak(0, -22.6, 0, 1.18, '#F0683A', '#FFB489', '#B5421C');
      R(-12, -14, 24, 12, 2, '#8E2B4A'); R(-12, -14, 16, 12, 2, '#D9436B'); R(-12, -14, 5, 12, 2, '#F98AA6'); R(-13, -15.4, 26, 3, 1.3, G); R(4, -15.4, 9, 3, 1.3, GD); blysk(0, -7.6, 0.72, '#FFE45C');
      zyg('M12 -8L17 -11L17.6 -6.6L22.4 -9'); C(23, -9.4, 1.6, '#FFF6C4');
    },
    armata() {
      plyta('#E9F1F8', '#B8CADF', '#7F93AE', 16);
      // beczka z wodą, lufa, wiatraczek z tyłu
      for (let i = 0; i < 4; i++) O(-15.4, -25, i * 1.571 + 0.4, 1, () => { D(i % 2 ? '#1F9A8A' : '#4CC5B6', 'M0 0C-5 -3 -5.6 -9 0 -11.6C2.6 -8 2.4 -3 0 0'); }); C(-15.4, -25, 2, G);
      L('#8A4F2C', 2.4, 'M-14.6 -23L-10 -17');
      D('#24569E', 'M-13 -12C-13 -20 -8 -24 -3 -24L20 -36.4L24.6 -25L4 -11C-1 -7 -12 -5 -13 -12'); D('#3E8BE0', 'M-13 -12C-13 -20 -8 -24 -3 -24L20 -36.4L22.8 -29.6L0 -14C-5 -11 -11 -9 -13 -12'); D('#A5D4FF', 'M-11.6 -15C-11 -20.6 -7 -23 -3 -23L20 -35.6L20.8 -33.6L-2 -20.4C-6 -19.4 -9 -18.4 -11.6 -15');
      O(22.6, -31, -0.5, 1, () => { R(-3, -7.4, 5, 14.8, 2, GD); R(-3, -7.4, 5, 8, 2, G); E(2.4, 0, 1.9, 5.4, '#173C70'); }); O(3.4, -20.4, -0.5, 1, () => { R(-1.6, -8, 3.4, 16, 1.4, GD); R(-1.6, -8, 3.4, 8, 1.4, G); });
      C(-1.6, -7, 7.6, '#8A4F2C'); C(-2, -7.4, 6.6, '#D9985C'); C(-2, -7.4, 4.6, '#8FA6C0'); for (let i = 0; i < 4; i++) { const a = 0.785 * i; L('#D9985C', 1.5, `M${-2 - 5 * Math.cos(a)} ${-7.4 - 5 * Math.sin(a)}L${-2 + 5 * Math.cos(a)} ${-7.4 + 5 * Math.sin(a)}`); } C(-2, -7.4, 1.8, G);
      kropla(27.4, -28, 0.8, 1); kropla(11.6, -4, 0.8);
    },
    meteoryt() {
      E(0, 0.6, 18, 5.4, '#5F5148'); E(-0.8, -0.6, 16.4, 4.4, '#A38B76'); E(0, -0.8, 11, 2.8, '#6B5A4E');
      glaz(-14, -6, 4, 9, -0.12); glaz(14, -6, 4, 9, 0.12); glaz(-7.6, -2, 3, 3.4); glaz(8, -1.6, 3, 3);
      for (const s of [-1, 1]) { R(s * 14 - 3.4, -16.6, 6.8, 2.6, 1, '#A9521F'); R(s * 14 - 3.4, -16.6, 4, 2.6, 1, '#EE8A44'); C(s * 14, -18.6, 2.3, GD); C(s * 14 - 0.4, -19, 1.4, GL); }
      C(0, -31, 14.6, 'rgba(255,226,110,.35)'); O(0, -31, 0.2, 1, () => { D('#3B3358', 'M-10 3L-8.6 -6L-2 -10.4L6 -9L10.4 -2L8 7L0.6 10.4L-7 8.6Z'); D('#6A5F92', 'M-10 3L-8.6 -6L-2 -10.4L6 -9L4 0L-3 6L-7 8.6Z'); D('#A79CCB', 'M-9.4 1L-8.6 -6L-2 -10.4L1 -9.8L-3 -3Z'); L('#FFC928', 1.5, 'M-5 -5L-1 -1L-2.6 4M-1 -1L5 -3.6M2.6 4L6 2'); L('#FFF6C4', 0.6, 'M-5 -5L-1 -1L-2.6 4M-1 -1L5 -3.6'); });
      zyg('M-13 -20L-14.6 -25L-11 -25.6L-10.6 -29'); zyg('M13 -20L15.4 -24.4L11.6 -26L11 -29.6'); zyg('M-1 -19.6L1.6 -15L-1.4 -12.6L0.6 -7');
    },
  };
  const S_ = { // strzały na kartach łączeń: droga y = 178, wieża ok. x = 130
    wulkan() { for (const [x, y, s] of [[214, 62, 1], [290, 50, 1.3], [392, 92, 1]]) (O(x, y, 0.4, s, () => { D('rgba(255,154,61,.6)', 'M-34 -14C-20 -10 -10 -9 2 -10L4 9C-10 6 -22 -2 -34 -14'); C(4, 0, 11, '#B02A1C'); C(2.6, -1.6, 9, '#F0683A'); C(0.6, -4, 4.4, '#FFD65C'); })); E(326, 188, 82, 24, 'rgba(255,122,50,.45)'); for (const [x, y] of [[276, 146], [330, 140], [384, 150]]) (gwiazdka(x, y, 17, '#FF9A3D'), gwiazdka(x, y, 9, '#FFF0A8')); },
    fajerwerki() { L('#FFF0A8', 5, 'M158 62C220 30 290 44 322 104'); gwiazdka(334, 122, 30, '#FFD23E'); gwiazdka(334, 122, 17, '#FFFFFF'); for (const [x, y, c] of [[256, 150, '#F0587A'], [286, 100, '#3E95E0'], [392, 92, '#3DB37A'], [418, 146, '#F0587A']]) { L(c, 4, `M334 122L${x} ${y}`); gwiazdka(x, y, 10, c); gwiazdka(x, y, 5); } },
    armata() { D('#2F8FDB', 'M196 86L650 205L650 232L190 112Z'); D('#7CCBF5', 'M196 88L650 207L650 219L193 100Z'); D('#E6F9FF', 'M196 90L650 209L650 213L195 94Z'); for (const [x, y] of [[262, 118], [346, 142], [428, 162]]) (gwiazdka(x, y, 17), gwiazdka(x, y, 9, '#7CCBF5')); for (const [x, y, a] of [[232, 80, 1], [310, 102, 0.8], [392, 124, 1]]) kropla(x, y, 2, a); },
    meteoryt() { D('rgba(255,154,61,.75)', 'M398 -6L322 118L372 122Z'); D('rgba(255,226,110,.9)', 'M398 -6L334 112L362 118Z'); O(342, 116, 0.2, 2.7, () => { D('#3B3358', 'M-10 3L-8.6 -6L-2 -10.4L6 -9L10.4 -2L8 7L0.6 10.4L-7 8.6Z'); D('#6A5F92', 'M-10 3L-8.6 -6L-2 -10.4L6 -9L4 0L-3 6L-7 8.6Z'); L('#FFC928', 1.5, 'M-5 -5L-1 -1L-2.6 4M-1 -1L5 -3.6'); }); zyg('M300 90L284 104L292 114L272 130', 1.8); zyg('M382 100L400 110L392 122L412 136', 1.8); },
  };
  const STW = { wulkan: [['lat', 268], ['chm', 326], ['lat', 384]], fajerwerki: [['lat', 250], ['duch', 334], ['lat', 420]], armata: [['kpt', 262], ['chm', 346], ['lat', 432]], meteoryt: [['boss', 336]] };
  const S = 2.6, old = ctx, out = {}; CALM = true; TD.mode = 'build';
  const pad = () => { E(0, 2, 23, 10, '#A89BD0'); E(0, 0, 23, 10, '#EDE7FA'); E(0, 0, 18, 7.4, '#D9CFF0'); };
  const krag = (x, y, s, f) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); pad(); f(); ctx.restore(); };
  const stwor = (t, x) => { const k = (S * TD_TOP_EN[t]) / TD_TOP_K, r = TD_EN[t].r; E(x, 178 + r * 0.55 * k, r * 0.85 * k, r * 0.26 * k, 'rgba(60,45,90,.22)'); O(x, 178 - (TD_EN[t].fly || 0), 0, k, () => tdEnemy({ t, x: 0, y: 0, off: 0, ph: 0.6, dir: 1, icon: 1, hp: 1, max: 1, umb: 6, d: 0 })); };
  const txt = (s, x, y, f, w = 800, al = 'left', c = '#4A3F73') => { F(c); ctx.font = `${w} ${f}px Nunito`; ctx.textAlign = al; ctx.fillText(s, x, y); return ctx.measureText(s).width; };
  const pl = (s, x, y, c, b) => { ctx.font = '800 15px Nunito'; const w = ctx.measureText(s).width + 22; R(x - w / 2, y, w, 25, 12.5, b); txt(s, x, y + 18, 15, 800, 'center', c); };
  const plansza = (n, WX, HY, f) => { const cv = document.createElement('canvas'); cv.width = WX * 2; cv.height = HY * 2; ctx = cv.getContext('2d'); ctx.scale(2, 2); F('#FFF9EE'); ctx.fillRect(0, 0, WX, HY); f(); out[n] = cv.toDataURL('image/png'); };
  for (const g of WIEZE) plansza('poziomy_' + g.k, 800, 862, () => {
    zyIko(g.z, 44, 40, 18); txt(g.n, 74, 50, 30, 900); txt(g.op, 24, 86, 18, 700);
    g.l.forEach(([dmg, cena, moc, a, b], i) => {
      const gora = i < 3, w = gora ? 244 : 372, x = gora ? 20 + 258 * i : 20 + 388 * (i - 3), y = gora ? 104 : 484, h = 364, c = x + w / 2;
      R(x, y, w, h, 18, '#FFFFFF'); ctx.save(); rr(x + 8, y + 8, w - 16, 210, 13); ctx.clip(); F('#B9DDA0'); ctx.fillRect(x, y, w, 230);
      krag(c + (g.k === 'kogucik' ? (gora ? 34 : 44) : gora ? 14 : 22), y + (gora ? 188 : 178), g.k === 'kogucik' ? [2.2, 2.28, 2.36, 2.3, 2.3][i] : 2.4 + 0.12 * Math.min(i, 2), () => (ctx.scale(1.1, 1.1), wieza(g.k, i))); ctx.restore();
      pl(gora ? 'Poziom ' + (i + 1) : 'Poziom 4: droga ' + (i - 2), gora ? x + 58 : x + 88, y + 14, '#FFFFFF', gora ? '#7A5BC7' : i === 3 ? '#C98A12' : '#7A5BC7');
      txt(moc || 'Na start', c, y + 246, 19, 900, 'center'); txt(a, c, y + 270, 15.5, 700, 'center'); txt(b, c, y + 290, 15.5, 700, 'center');
      txt('Obrażenia: ' + dmg, c, y + 320, 17, 900, 'center', '#C2562B'); txt((i ? 'ulepszenie: ' : 'budowa: ') + cena + ' monet' + (i > 2 ? ' i 3 ◆' : ''), c, y + 344, 15.5, 800, 'center', '#6B5F95');
    });
  });
  const NZ = { ogien: 'dowolna wieża ognia', woda: 'dowolna wieża wody', wiatr: 'dowolna wieża powietrza', ziemia: 'dowolna wieża ziemi', grom: 'dowolna wieża gromu' };
  plansza('laczenia_bijace', 800, 1636, () => {
    txt('Cztery łączenia pod obrażenia', 24, 48, 30, 900);
    LACZ.forEach(([k, n, z1, z2, a, b, na], i) => {
      ctx.save(); ctx.translate(20, 68 + 392 * i); R(0, 0, 760, 376, 20, '#FFFFFF'); ctx.save(); rr(8, 8, 744, 236, 14); ctx.clip(); F('#B9DDA0'); ctx.fillRect(0, 0, 760, 260);
      ctx.translate(130, 0);
      R(170, 134, 560, 88, 26, '#C9B28C'); R(170, 131, 560, 86, 26, '#EBDCBD'); for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) R(179 + c * 46 + (r % 2 ? 14 : 0), 138 + r * 25.4, 41, 21, 8, (r + c) % 3 ? '#F9F0DC' : '#F3E6CB');
      for (const [t, x] of STW[k]) stwor(t, x); if (k !== 'armata') { krag(74, 190, 3, () => (ctx.scale(1.08, 1.08), M_[k]())); S_[k](); } else { ctx.save(); ctx.translate(-26, 0); S_[k](); ctx.restore(); krag(74, 190, 3, () => (ctx.scale(1.08, 1.08), M_[k]())); }
      ctx.restore();
      const w = txt(n, 22, 282, 25, 900); zyIko(z1, 22 + w + 34, 273, 12); txt('+', 22 + w + 54, 281, 20, 900); zyIko(z2, 22 + w + 84, 273, 12);
      txt(NZ[z1] + ' + ' + NZ[z2], 22, 308, 16, 800, 'left', '#6B5F95'); txt(a + ' ' + b, 22, 334, 17, 700); const q = txt('Dobra na: ', 22, 360, 17, 900, 'left', '#C2562B'); txt(na, 22 + q, 360, 17, 800); ctx.restore();
    });
  });
  ctx = old;
  return out;
}
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.goto('file://' + dir.join(__dirname, '../../td/index.html'));
  await p.evaluate(() => Promise.all([700, 800, 900].map((w) => document.fonts.load(w + ' 16px Nunito', 'Aąż'))));
  const d = await p.evaluate(szkice, [WIEZE, LACZ, PEDZLE]);
  for (const k in d) fs.writeFileSync(dir.join(process.argv[2] || '.', k + '.png'), Buffer.from(d[k].split(',')[1], 'base64'));
  await b.close();
})();
