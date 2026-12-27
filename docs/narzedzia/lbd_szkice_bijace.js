// Szkice dziewięciu pomysłów na trzy nowe wieże BIJĄCE (woda, powietrze, ziemia) Little Bean Defense, 26.12.2026. Do wyboru, to NIE jest kod gry.
// Użycie: node docs/narzedzia/lbd_szkice_bijace.js folder   → bijace_woda.png, bijace_powietrze.png, bijace_ziemia.png
// Na każdej karcie: obecna wieża (rysunek z gry), nowa wieża w tej samej skali, droga ze stworami i strzał. Role: LISTA.
const { chromium } = require('playwright'), fs = require('fs'), dir = require('path');
const LISTA = [
  { z: 'woda', p: 'woda', n: 'Woda', w: [
    ['studnia', 'Studnia', 'mus', 'Chlusta całym wiadrem w jednego stwora, a woda, która zostanie, leci na następnego.', 'grube stwory, pancerz i tłum', 1],
    ['osmiornica', 'Ośmiornica', 'akw', 'Bije czterema mackami naraz: każda w innego stwora, a samotny dostaje wszystkie cztery.', 'bossowie, trochę tłum'],
    ['kaczka', 'Kaczuszka w wannie', 'ban', 'Gumowa kaczuszka skacze po pięciu stworach i z każdym skokiem uderza mocniej.', 'tłum'] ] },
  { z: 'wiatr', p: 'powietrze', n: 'Powietrze', w: [
    ['kogucik', 'Kogucik na dachu', 'pod', 'Strzela z daleka ostrą strzałą wiatru, która przebija pancerz i pancernego rani dwa razy mocniej.', 'pancerz i bossowie', 1],
    ['bumerang', 'Bumerang', 'wia', 'Leci daleko i wraca, więc każdego po drodze uderza dwa razy.', 'tłum'],
    ['samoloty', 'Papierowe samoloty', 'dzw', 'Wypuszcza pięć samolotów w najsilniejszego stwora; gdy zniknie, reszta leci w następnego.', 'bossowie'] ] },
  { z: 'ziemia', p: 'ziemia', n: 'Ziemia', w: [
    ['olbrzym', 'Kamienny olbrzym', 'muc', 'Sięga blisko, ale bije najmocniej: wielka pięść spada na stwora, a ci tuż obok dostają połowę.', 'grube stwory, bossowie i pancerz', 1],
    ['kaktus', 'Kaktus', 'moz', 'Wystrzela kolce we wszystkie strony; im bliżej stwór, tym więcej kolców go trafia.', 'tłum'],
    ['slonecznik', 'Słonecznik', 'roz', 'Strzela pestkami w jednego stwora coraz szybciej, dopóki ma do kogo strzelać.', 'bossowie i grube stwory'] ] },
];
function szkice(LISTA) {
  const F = (c) => (ctx.fillStyle = c),
    R = (x, y, w, h, r, c) => (F(c), rr(x, y, w, h, r), ctx.fill()),
    C = (x, y, r, c) => (F(c), circ(x, y, r)),
    E = (x, y, a, b, c) => (F(c), ell(x, y, a, b)),
    D = (c, d) => { F(c); ctx.fill(new Path2D(d)); },
    L = (c, w, d) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = 'round'; ctx.stroke(new Path2D(d)); ctx.lineCap = 'butt'; ctx.lineJoin = 'miter'; },
    W = (d, f) => { ctx.save(); ctx.clip(new Path2D(d)); f(); ctx.restore(); },
    O = (x, y, a, s, f) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s); f(); ctx.restore(); },
    G = '#F4C74F', GD = '#D9A531', GL = '#FFE9A8';
  const kropla = (x, y, s, a = 0) => O(x, y, a, s, () => { D('#2F8FDB', 'M0 -4Q3.4 0.4 0 2.2Q-3.4 0.4 0 -4'); D('#8AD4F8', 'M-0.2 -3Q-2.6 0.3 -0.6 1.5Q-1.4 -0.4 -0.2 -3'); });
  const gwiazdka = (x, y, r, c = '#FFFFFF') => { F(c); ctx.beginPath(); for (let i = 0; i < 16; i++) { const a = (i * Math.PI) / 8, q = i % 2 ? r * 0.5 : r; ctx.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } ctx.closePath(); ctx.fill(); }; // błysk uderzenia
  const filar = (j, s, c, w = 1) => { // filar jak w grze: trzy ścianki na płycie
    R(-10 * w, -4, 20 * w, 5, 1.6, c); R(-10 * w, -4, 14 * w, 5, 1.6, s); R(-10 * w, -4, 20 * w, 1.8, 0.9, j);
    D(s, `M${-6 * w} -4L${-4.4 * w} -14L${4.4 * w} -14L${6 * w} -4Z`); D(j, `M${-6 * w} -4L${-4.4 * w} -14L${-1.6 * w} -14L${-2.2 * w} -4Z`); D(c, `M${6 * w} -4L${4.4 * w} -14L${1.8 * w} -14L${2.4 * w} -4Z`);
    R(-6.6 * w, -16.4, 13.2 * w, 3.2, 1.3, s); R(-6.6 * w, -16.4, 13.2 * w, 1.4, 0.7, j); R(3 * w, -16.4, 3.6 * w, 3.2, 1.2, c);
  };
  const kaczuszka = () => { // środek tułowia w 0,0
    D('#E39A12', 'M-10.6 -2.6C-9.4 7 8 7.6 10 -0.6C8 -3.4 3 -4 0 -3C-4 -2 -8 -6 -11 -7Z'); D('#FFCB2B', 'M-10.6 -2.6C-9.4 5 5.6 5.6 8.4 -1.4C6 -3.6 3 -4 0 -3C-4 -2 -8 -6 -11 -7Z');
    C(4, -8.4, 6, '#E39A12'); C(3.4, -8.8, 5.5, '#FFCB2B'); C(1.6, -11, 2.6, '#FFE88A');
    D('#F0702B', 'M8.6 -9.6C12 -10 14.4 -8.6 14.4 -7.4C13 -5.6 10 -5.4 8.2 -6Z'); D('#FF9A5C', 'M8.6 -9.6C12 -10 14.4 -8.6 14.4 -7.6L8.4 -7.6Z');
    C(5.8, -10, 1.15, '#3B3060'); C(6.1, -10.4, 0.4, '#FFFFFF'); D('#F0AE1C', 'M-6 -1.6C-4 3.6 3 3.6 4.4 -0.6C1 0.6 -2.6 0.4 -6 -1.6'); D('#FFE88A', 'M-9.8 -5C-7 -2.6 -4 -1.4 -1.6 -1.8C-4.6 -0.4 -8.6 -1.6 -9.8 -5');
  };
  const bumer = () => { // skrzydła w kształcie V, środek w 0,0
    D('#1F4FA8', 'M-15 9C-13 -1 -6 -10 0 -10.6C6 -10 13 -1 15 9C13.4 11.6 10.6 11 9.8 9C8 3 4 -2 0 -2.4C-4 -2 -8 3 -9.8 9C-10.6 11 -13.4 11.6 -15 9');
    const k = 'M-15 8C-13 -2 -6 -11.4 0 -12C6 -11.4 13 -2 15 8C13.4 10.4 10.6 9.8 9.8 7.8C8 1.8 4 -3.4 0 -3.8C-4 -3.4 -8 1.8 -9.8 7.8C-10.6 9.8 -13.4 10.4 -15 8'; D('#3D7FE0', k);
    W(k, () => { D('#8FC0FA', 'M-15 8C-13 -2 -6 -11.4 0 -12L0 -9.6C-5 -9 -11 -2 -13 8Z'); for (const s of [-1, 1]) { L('#FFF3DA', 2.6, `M${s * 9} -7L${s * 5} -1`); L('#FF8A4B', 2.6, `M${s * 14.6} 0.6L${s * 8} 3.8`); } });
    C(0, -7.8, 1.8, G); C(-0.4, -8.2, 0.9, GL);
  };
  const samolot = (c = '#F0587A') => { D('#AEBBD6', 'M-10 3L12 -1L-6 7.4L-5 3.4Z'); D('#FFFFFF', 'M12 -1L-13 -7.4L-7.4 0.4Z'); D('#D5DDEE', 'M12 -1L-7.4 0.4L-6 7.4L-3.8 2.2Z'); D('#EDF1FA', 'M12 -1L-3.8 2.2L-10 6.4L-7.4 0.4Z'); D(c, 'M-13 -7.4L-9.4 -6.5L-5.4 0.2L-7.4 0.4Z'); };
  const strzala = () => { // strzała wiatru, grot w 0,0, lot w prawo
    D('rgba(255,255,255,.55)', 'M-6 -6C-34 -7 -54 -3 -70 0C-54 3 -34 7 -6 6Z'); D('#2FA58A', 'M4 0L-15 -9L-11 -2.4L-52 -1.4L-52 1.4L-11 2.4L-15 9Z'); D('#8FE8CF', 'M4 0L-15 -9L-11 -2.4L-52 -1.4L-52 0Z'); D('#E9FFF7', 'M4 0L-13.6 -7.4L-9 -1.4Z');
    for (const x of [-52, -46]) { D('#F2647F', `M${x} 0L${x - 6} -6L${x + 1} -6L${x + 7} 0Z`); D('#C23F60', `M${x} 0L${x - 6} 6L${x + 1} 6L${x + 7} 0Z`); }
  };
  const glaz = (x, y, a, b, r = 0) => O(x, y, r, 1, () => { D('#7B6656', `M${-a} ${b * 0.3}L${-a * 0.8} ${-b * 0.6}L${-a * 0.2} ${-b}L${a * 0.6} ${-b * 0.85}L${a} ${-b * 0.1}L${a * 0.8} ${b * 0.7}L${a * 0.1} ${b}L${-a * 0.7} ${b * 0.85}Z`); D('#A38B76', `M${-a} ${b * 0.3}L${-a * 0.8} ${-b * 0.6}L${-a * 0.2} ${-b}L${a * 0.6} ${-b * 0.85}L${a * 0.5} ${b * 0.1}L${-a * 0.1} ${b * 0.7}L${-a * 0.7} ${b * 0.7}Z`); D('#CDB9A2', `M${-a * 0.9} ${b * 0.05}L${-a * 0.8} ${-b * 0.6}L${-a * 0.2} ${-b}L${a * 0.6} ${-b * 0.85}L${a * 0.1} ${-b * 0.5}L${-a * 0.5} ${-b * 0.25}Z`); });
  const piesc = () => { glaz(0, 0, 9.6, 8.4); for (const x of [-6, -1.6, 2.8, 7]) glaz(x, 6.6, 2.9, 3.6); glaz(-9, 1.8, 3, 4, 0.4); };
  const T_ = {
    // ---------- woda ----------
    studnia() {
      E(0, 0, 14.6, 4.8, '#6E7F96'); D('#94A5BA', 'M-13.6 -12L13.6 -12L14.4 0C8 5.6 -8 5.6 -14.4 0Z'); D('#C6D3E0', 'M-13.6 -12L-3 -12L-3.6 4.2C-8 3.8 -12 2.4 -14.4 0Z'); D('#6E7F96', 'M13.6 -12L7 -12L7.6 3.4C10.6 2.8 13 1.6 14.4 0Z');
      L('rgba(70,85,110,.5)', 0.8, 'M-14 -7.2C-8 -3.2 8 -3.2 14 -7.2M-14.4 -3C-8 1 8 1 14.4 -3M-8 -9.6L-8.2 -4.8M1 -8L1 -4M9 -9.4L9.2 -5M-3 -4L-3 0M6 -4.4L6.2 -0.4M-10.8 -5.2L-11 -1.2');
      E(0, -12, 14.6, 4.6, '#7F91A8'); E(-0.4, -12.7, 14.2, 4.3, '#E1E9F1'); E(0, -12.4, 11, 3.1, '#1F6FB8'); E(-0.6, -11.9, 9.6, 2.2, '#4FB4EE'); E(-3.4, -12.2, 3.6, 0.7, '#C9EEFF');
      for (const s of [-1, 1]) { R(s * 11 - 1.6, -34, 3.2, 22, 0.8, s < 0 ? '#C98648' : '#8A4F2C'); R(s * 11 - 1.6, -34, 1.3, 22, 0.6, s < 0 ? '#EDB37A' : '#A9694B'); }
      R(-11, -29, 22, 2.4, 1.1, '#8A4F2C'); R(-11, -29, 22, 1, 0.5, '#C98648'); for (const x of [-2.2, 0, 2.2]) R(x - 0.9, -29.6, 1.8, 3.6, 0.8, '#F1DDB0'); L('#F1DDB0', 1, 'M2 -26.4L3 -22');
      D('#B34A22', 'M0 -45L17.6 -31.4L15.4 -29.6L0 -40Z'); D('#D9622F', 'M-17.6 -31.4L0 -45L17.6 -31.4L11 -31.4L0 -34.6L-11 -31.4Z'); D('#F58A55', 'M-17.6 -31.4L0 -45L1.6 -34.4L-11 -31.4Z'); D('#FFB489', 'M-17.6 -31.4L0 -45L0 -43L-14.6 -31.6Z'); L('rgba(150,50,20,.45)', 0.9, 'M-11.4 -34.6L0 -38L11.4 -34.6M-6 -38.6L0 -40.4L6 -38.6'); C(0, -45.4, 1.9, GD); C(-0.4, -45.8, 1.1, GL);
      O(5, -19.4, 0.95, 1, () => { D('#8A4F2C', 'M-5.4 -4.6L5.4 -4.6L4.2 5L-4.2 5Z'); D('#D9985C', 'M-5.4 -4.6L2 -4.6L1.6 5L-4.2 5Z'); R(-5.4, -2.6, 10.8, 1.5, 0.4, '#8896A8'); R(-4.8, 1.8, 9.6, 1.5, 0.4, '#8896A8'); E(0, -4.6, 5.4, 1.7, '#5F3620'); E(0, -4.8, 4.5, 1.2, '#7CCBF5'); });
    },
    osmiornica() {
      E(0, 0, 16, 5, '#2F7FB8'); E(-0.6, -1, 14.6, 4.2, '#6CC3EE'); E(-4, -1.8, 6, 1.4, '#CDF0FD');
      const mac = (d, w = 4.6) => { L('#A81E56', w, d); ctx.save(); ctx.translate(-0.5, -0.6); L('#EE4C86', w * 0.72, d); ctx.restore(); };
      mac('M-6 -10C-14 -8 -20 -12 -20 -20C-20 -26 -14 -26 -14.4 -21.6'); mac('M6 -10C14 -8 21 -14 20.4 -24C20 -31 13.6 -30 14.6 -25.6');
      mac('M-5 -8C-9 0 -15 1 -18 -3.4', 4.2); mac('M5 -8C9 0 15 1 18 -3.4', 4.2); mac('M-2.4 -7C-3 1 -7 3.6 -9.6 2', 4); mac('M2.4 -7C3 1 7 3.6 9.6 2', 4);
      for (const [x, y] of [[-19.6, -17], [-17.6, -12.6], [19.8, -20], [18.4, -15], [-12.6, -2], [12.6, -2]]) C(x, y, 0.9, '#FFC3D8');
      const k = 'M-9 -8C-15 -18 -16.6 -40 0 -41C16.6 -40 15 -18 9 -8C5 -4.6 -5 -4.6 -9 -8'; D('#A81E56', k); W(k, () => { E(-2.6, -25, 13, 20, '#EE4C86'); E(-5.4, -32, 6.6, 7, '#FF86B0'); E(-7, -35, 2.8, 2.6, '#FFC3D8'); for (const [x, y, r] of [[5, -36, 1.7], [9, -31, 1.3], [2, -33, 1.1]]) C(x, y, r, '#C42F6B'); });
      for (const s of [-1, 1]) { E(s * 5, -20.6, 3.5, 4.1, '#FFFFFF'); C(s * 5 + 0.8, -20, 2, '#3B3060'); C(s * 5 + 1.4, -20.9, 0.7, '#FFFFFF'); E(s * 9, -14.6, 1.8, 1.1, '#FF9DBE'); }
      L('#3B3060', 0.9, 'M-2.6 -14.6Q0 -12 2.6 -14.6'); D('#FFD23E', 'M-8 -39L-9.4 -46.4L-4.4 -43L-1 -48L2 -43.4L6.6 -46L5.6 -39.2C1 -41 -4 -41 -8 -39'); D('#FFF0A8', 'M-8 -39L-9.4 -46.4L-4.4 -43L-3.6 -40.4C-5 -40.2 -6.6 -39.6 -8 -39');
    },
    kaczka() {
      for (const s of [-1, 1]) { D(s < 0 ? G : GD, `M${s * 9} -4C${s * 13} -4 ${s * 14} 0 ${s * 11.6} 2.4C${s * 9.4} 2.6 ${s * 9.6} 0.4 ${s * 8} -1Z`); C(s * 11.4, 1.8, 1.8, s < 0 ? GL : G); }
      const k = 'M-18 -16C-17 -4 -13 -2 -8 -1.6L8 -1.6C13 -2 17 -4 18 -16Z'; D('#A9BED6', k); W(k, () => { D('#E9F1F8', 'M-20 -18L9 -18C9 -8 6 -3 1 0L-20 0Z'); D('#FFFFFF', 'M-20 -18L-6 -18C-8 -9 -8 -4 -10 0L-20 0Z'); });
      D('#FF9DB6', 'M-16.9 -10.4C-6 -8 6 -8 16.9 -10.4L16.3 -7.6C6 -5.2 -6 -5.2 -16.3 -7.6Z');
      E(0, -16, 20, 4.6, '#B8CADF'); E(-0.4, -16.8, 19.6, 4.2, '#FFFFFF'); E(0, -16.2, 16.4, 3, '#4FB4EE');
      O(-0.5, -23.6, 0, 1.32, kaczuszka);
      for (const [x, y, r] of [[-15, -16.4, 3], [-10.6, -15, 3.4], [-5, -14.4, 2.8], [6, -14.4, 3], [11, -15.2, 3.4], [15.4, -16.6, 2.6]]) (C(x, y, r, '#CDE6F4'), C(x - 0.5, y - 0.5, r * 0.82, '#FFFFFF'));
      L('#8896A8', 2.6, 'M-17.4 -17L-17.4 -27C-17.4 -31 -12 -31 -12 -27.4'); L('#E4EBF2', 1.1, 'M-18 -17L-18 -27C-18 -31 -13 -31.6 -12.4 -28.4'); kropla(-12, -22.6, 0.75);
      for (const [x, y, r] of [[-7.6, -38.6, 2.2], [16.6, -31, 1.8], [19, -37, 1.2]]) (C(x, y, r, 'rgba(190,232,250,.9)'), C(x - r * 0.35, y - r * 0.35, r * 0.35, '#FFFFFF'));
    },
    // ---------- powietrze ----------
    kogucik() {
      // biała wieżyczka z kopertowym dachem, na szczycie miedziany kogucik na strzałce wiatru
      E(0, 0, 13, 4.2, '#B9A184'); D('#E8D6B8', 'M-10 -17L10 -17L11.6 0C6 4 -6 4 -11.6 0Z'); D('#FFF6E4', 'M-10 -17L-1 -17L-1.4 3C-6 2.8 -9.6 1.6 -11.6 0Z'); D('#C9B08C', 'M10 -17L5 -17L5.8 2.2C8 1.8 10 1.2 11.6 0Z');
      D('#7A4A34', 'M-4.6 2.6L-4.6 -5C-4.6 -10.4 3 -10.4 3 -5L3 2.9C0 3.1 -3 3 -4.6 2.6'); D('#A9694B', 'M-4.6 2.6L-4.6 -5C-4.6 -8.6 -2 -9.6 -0.8 -9L-0.8 3Z'); C(1.6, -2.2, 0.7, GL);
      D('#0F6B66', 'M0 -31L15 -16.4L12 -13.6L0 -16Z'); D('#189A8F', 'M-15 -16.4L0 -31L15 -16.4C9 -12.6 -9 -12.6 -15 -16.4'); D('#5FD3C2', 'M-15 -16.4L0 -31L2 -13.6C-5 -13.4 -11 -14 -15 -16.4'); D('#B5F2E5', 'M-15 -16.4L0 -31L-0.6 -28L-12 -15.4Z'); L('rgba(5,80,76,.4)', 0.8, 'M-9.6 -21C-4 -18.6 4 -18.6 9.6 -21M-5.6 -25C-2 -23.6 2 -23.6 5.6 -25');
      L('#8C5A24', 1.7, 'M0 -30L0 -38'); L('#8C5A24', 1.6, 'M-15 -35L15 -35'); D('#F2647F', 'M21 -35L13.6 -39L15 -35L13.6 -31Z'); D('#FFA3B4', 'M21 -35L13.6 -39L15 -35Z'); D('#C98A2E', 'M-19 -39L-13 -35L-19 -31L-16 -35Z'); C(0, -35, 1.8, G);
      O(0, -40.6, 0, 1, () => { for (const [d, c, e] of [['M-5 0C-13 1 -18 -4 -17.6 -9C-14 -5.6 -10 -5 -5 -5', '#1B7F78', '#4CC5B6'], ['M-5 -1C-13 -3 -17 -9 -14.6 -14.6C-12 -9 -8 -6.6 -4 -6', '#C23F60', '#F2647F'], ['M-4 -2C-10 -5 -12.4 -12 -8.6 -17C-7.6 -11 -5 -8 -1 -7', '#D9931E', '#FFCB3D']]) (D(c, d), O(0.7, 0.5, 0, 0.93, () => D(e, d))); D('#C2562B', 'M-4 2C-12 3 -14 -4 -11.4 -10C-9.4 -6 -6 -5 -2 -5.6C1 -6 3 -8.6 3.4 -11.6C7.6 -11.4 8.8 -7 7.4 -3C6 2 2 4.4 -4 2'); D('#F08A4B', 'M-4 1.4C-10 1.6 -12.6 -3 -11.2 -8.6C-9 -4.6 -5.6 -4 -1.6 -4.4C2 -5 3.6 -7.6 4 -10.6C6.8 -10 7 -6.6 5.8 -3.4C4 1 0 2.8 -4 1.4'); D('#FFC48F', 'M-10.8 -7C-9 -3 -5 -2.6 -1 -3.4C-4 -0.6 -9.6 -0.8 -10.8 -7'); D('#E23B4E', 'M2.6 -11C1.6 -14.6 3.6 -15.4 4.4 -13.6C5 -16 7.4 -15.4 7 -13C8.6 -13.6 9 -11.4 7.4 -10.4Z'); D('#FFD23E', 'M7.6 -9.6L11.4 -8.4L7.8 -7Z'); D('#E23B4E', 'M7 -7C8.6 -6 8.6 -3.6 7.2 -3.6C6.2 -4.4 6.2 -6 7 -7'); C(5.6, -9.6, 0.8, '#3B3060'); });
    },
    bumerang() {
      filar('#FFE59A', '#F2B83A', '#BE8320'); // miodowy filar z drewnianymi widełkami
      L('#8A4F2C', 3.2, 'M0 -16L0 -21C-7 -21.6 -9.6 -24 -9.8 -28M0 -21C7 -21.6 9.6 -24 9.8 -28'); L('#D9985C', 1.4, 'M-0.6 -16L-0.6 -21.6C-7 -22.2 -10 -24.4 -10.4 -28M1 -21.6C7 -22 9 -24.4 9.2 -28'); C(-9.9, -28.6, 1.7, G); C(9.7, -28.6, 1.7, G);
      O(0, -33, -0.22, 1.18, bumer);
      L('#FFFFFF', 1.3, 'M-19 -24C-21.6 -29 -21 -35 -17.6 -39'); L('#FFFFFF', 1.3, 'M19.6 -41C22.4 -36.6 23 -31 21 -26');
    },
    samoloty() {
      // stos książek, na nim wyrzutnia z ołówków i duży samolot z papieru
      const ks = (y, w, a, b, c, x = 0) => { R(x - w, y, 2 * w, 5, 1.4, c); R(x - w, y, 1.4 * w, 5, 1.4, b); R(x - w, y, 2 * w, 1.5, 0.7, a); R(x + w - 5, y + 1.6, 5.4, 2.2, 0.3, '#FFF6E4'); };
      ks(-3.6, 13.4, '#FF9DAE', '#E8506E', '#B02E4C'); ks(-8.6, 11.6, '#9AD0FF', '#3E95E0', '#2467A8', -0.8); ks(-13.6, 12.2, '#FFE59A', '#F2B83A', '#BE8320', 0.6);
      L('#1F8A5C', 2.4, 'M-9 -14L-1 -27'); L('#4CC58A', 1, 'M-9.6 -14.4L-1.6 -27.2'); L('#C2562B', 2.4, 'M7.6 -14L0.6 -27'); L('#F9A06B', 1, 'M7 -14L0 -26.6'); L('#C23F60', 1.4, 'M-6 -19.4L5 -19.4');
      O(1, -33.6, -0.42, 1.55, samolot); O(-19, -37, -0.5, 0.52, () => samolot('#3E95E0')); O(18.6, -20, -0.2, 0.5, () => samolot('#3DB39A'));
      L('#FFFFFF', 1.2, 'M-20 -25L-15.4 -27M-17.6 -20L-13.6 -22');
    },
    // ---------- ziemia ----------
    olbrzym() {
      E(0, 0.4, 17, 5, '#4E9147'); E(-1, -0.6, 15.4, 4, '#86CB6C');
      glaz(-6.4, -4, 5.6, 5.4, 0.1); glaz(6.4, -4, 5.6, 5.4, -0.1); glaz(-16.4, -10.6, 5.2, 8); glaz(-16.8, -2.6, 5.4, 4.6, 0.2); // nogi, lewa ręka
      glaz(0, -17.6, 14, 11.4); // tułów
      glaz(15.4, -27, 4.6, 7.4, 0.5); O(20.6, -37.6, 0.25, 0.86, piesc); // podniesiona pięść
      glaz(-0.4, -33, 9.4, 8.4); D('#4E9147', 'M-9.6 -35C-10 -42.4 -4 -44.4 0 -43.6C5 -44.6 9.6 -41 8.8 -35.6C7 -33.6 5.6 -36.6 3.6 -36C1.6 -33.4 -0.4 -36.6 -2.6 -36C-4.6 -33 -7 -35.8 -9.6 -35'); D('#86CB6C', 'M-9.4 -36C-9.6 -42 -4 -44 0 -43.2C2 -43.6 4 -43.2 5 -42.4C1 -41.6 0 -38.6 -2.8 -37.8C-5 -36.4 -7.4 -37.4 -9.4 -36');
      for (const x of [-4, 3.4]) { E(x, -31.4, 2.3, 2.5, '#4A382C'); E(x, -31.4, 1.6, 1.8, '#FFD65C'); C(x - 0.4, -32, 0.6, '#FFFBE0'); } L('#4A382C', 1, 'M-2.8 -27.4Q-0.2 -25.8 2.6 -27.4'); L('#5F4C3E', 1.4, 'M-6.4 -35L-2.4 -34M6 -35L2.2 -34');
      L('#3F7F45', 0.9, 'M-3.6 -43L-4.6 -47'); for (let i = 0; i < 5; i++) C(-4.8 + 1.8 * Math.cos(1.257 * i), -48.4 + 1.8 * Math.sin(1.257 * i), 1.3, '#FF9DBE'); C(-4.8, -48.4, 1, '#FFE07A');
      D('#4E9147', 'M-13 -21C-12 -26 -7 -28.6 -4 -28C-5 -25 -8 -24.6 -9 -21.6C-10.4 -19.4 -12.4 -19.6 -13 -21'); D('#86CB6C', 'M-12.4 -22.6C-11 -26 -8 -28 -5.4 -27.6C-7 -25.6 -9.6 -25 -12.4 -22.6'); L('rgba(74,56,44,.5)', 0.9, 'M3 -21L6 -17L4.4 -13M-4 -13L-1.6 -10.6');
    },
    kaktus() {
      D('#A8452C', 'M-10.4 -10L10.4 -10L8 1.6C4 3.8 -4 3.8 -8 1.6Z'); D('#E0714A', 'M-10.4 -10L4 -10L3.4 3C-1 3.4 -5.6 3 -8 1.6Z'); D('#F79F78', 'M-10.4 -10L-4.6 -10L-3.8 2.9C-5.6 2.6 -7.2 2.2 -8 1.6Z'); D('#FFF3DA', 'M-9.6 -5.6L-7.4 -3.4L-5 -5.6L-2.4 -3.4L0 -5.6L2.4 -3.4L5 -5.6L7.4 -3.4L9.6 -5.6L9.3 -4.2L7.4 -2L5 -4.2L2.4 -2L0 -4.2L-2.4 -2L-5 -4.2L-7.4 -2L-9.3 -4.2Z'); R(-12, -13.4, 24, 4.2, 1.8, '#A8452C'); R(-12, -13.4, 16, 4.2, 1.8, '#E0714A'); R(-12, -13.4, 24, 1.6, 0.8, '#F79F78');
      const ram = (d, w) => { L('#16704F', w, d); ctx.save(); ctx.translate(-w * 0.12, 0); L('#2FA868', w * 0.72, d); ctx.translate(-w * 0.16, 0); L('#7BDB98', w * 0.2, d); ctx.restore(); };
      ram('M-5 -21L-13.4 -21C-15.4 -21 -15.8 -23 -15.8 -25L-15.8 -30.6', 6.6); ram('M5 -17L13 -17C15.4 -17 16 -19 16 -21L16 -34', 6.6); ram('M0 -15L0 -37.6', 14.4);
      for (const [x, y] of [[0.8, -40], [0.8, -34], [0.8, -28], [0.8, -22], [5, -37], [5, -31], [5, -25], [-3.6, -31], [-3.6, -25], [-3.6, -37], [-15.6, -30], [-15.6, -25], [16.2, -32], [16.2, -26], [16.2, -21]]) L('#F4FFE4', 0.75, `M${x - 1.2} ${y - 1.2}L${x + 1.2} ${y + 1.2}M${x + 1.2} ${y - 1.2}L${x - 1.2} ${y + 1.2}`);
      for (let i = 0; i < 6; i++) { const a = 1.047 * i; E(1 + 3 * Math.cos(a), -46 + 2.2 * Math.sin(a), 2.5, 2.1, i % 2 ? '#F2558A' : '#FF8DB2'); } C(1, -46.2, 1.8, '#FFE07A'); C(16.2, -38.4, 1.9, '#F2558A'); C(15.7, -38.9, 1, '#FFB4CC');
    },
    slonecznik() {
      E(0, 0, 13.6, 4.4, '#5A3826'); E(-0.8, -1.4, 12.4, 3.8, '#8E5C3B'); E(-3, -2.2, 6.4, 1.7, '#B98255');
      L('#1F7A45', 3.6, 'M0 -2C-3 -10 2 -16 0.6 -25'); L('#5CBF6A', 1.4, 'M-0.9 -2C-3.9 -10 1.1 -16 -0.3 -25');
      D('#1F7A45', 'M-1 -8C-6 -16 -14 -16 -18 -12C-14 -6 -6 -4.4 -1 -8'); D('#5CBF6A', 'M-1 -8C-6 -14.4 -13 -15 -17.4 -12.2C-12 -10.4 -6 -8.6 -1 -8'); D('#1F7A45', 'M0 -11C4 -19 13 -20 17 -15.6C14 -9 6 -7 0 -11'); D('#5CBF6A', 'M0 -11C5 -16.6 12 -18 16.4 -15.6C11 -13.4 5 -11 0 -11');
      const pl = (r, a0, w, c, c2) => { for (let i = 0; i < 12; i++) O(2, -31.4, a0 + (i * Math.PI) / 6, 1, () => { D(c, `M0 0C${-w} ${-r * 0.5} ${-w * 0.8} ${-r * 0.8} 0 ${-r}C${w * 0.8} ${-r * 0.8} ${w} ${-r * 0.5} 0 0`); D(c2, `M0 0C${-w} ${-r * 0.5} ${-w * 0.8} ${-r * 0.8} 0 ${-r}Z`); }); };
      pl(17, 0.26, 4.4, '#D9691A', '#F28A2B'); pl(15.6, 0, 4.2, '#F5A623', '#FFCB3D');
      C(2, -31.4, 8.6, '#4A2A1C'); C(1.6, -31.8, 7.7, '#7A4630'); for (let i = 1; i < 34; i++) { const a = 2.4 * i, q = 1.22 * Math.sqrt(i); C(1.8 + q * Math.cos(a), -31.6 + q * Math.sin(a), 0.62, i % 3 ? '#4A2A1C' : '#E8B06A'); }
      E(2, -31.4, 3, 2.6, '#2E1810'); D('#2E1810', 'M12 -46Q15 -44 14.4 -41Q11.4 -42.6 12 -46'); // pestka w locie
    },
  };
  // ---------- strzały; współrzędne karty, wylot wieży ok. (285, 95), droga na wysokości y = 178 ----------
  const S_ = {
    studnia() {
      D('#2F8FDB', 'M272 128C322 50 412 56 452 122L436 138C408 88 340 84 280 138Z'); D('#7CCBF5', 'M272 128C322 50 412 56 452 122L446 128C408 72 330 68 275 132Z'); D('#D9F4FF', 'M316 92C346 70 392 70 418 92C390 78 350 78 316 92');
      for (const [x, y, s, a] of [[330, 72, 1.8, 0.9], [392, 58, 2.1, 1.4], [430, 74, 1.6, 2]]) kropla(x, y, s, a);
      L('#2F8FDB', 11, 'M470 128C494 98 530 104 545 134'); L('#7CCBF5', 6, 'M470 126C494 96 530 102 544 130'); L('#2F8FDB', 6, 'M566 132C590 108 622 114 634 140'); L('#7CCBF5', 3, 'M566 131C590 107 622 113 634 138');
      for (const [x, y, s, a] of [[424, 128, 2.6, -1], [478, 116, 2.2, 1], [448, 106, 2.4, 0], [530, 118, 1.6, -0.8], [562, 116, 1.6, 0.8], [650, 128, 1.2, 0.8]]) kropla(x, y, s, a);
    },
    osmiornica() {
      const mac = (d) => { L('#A81E56', 15, d); ctx.save(); ctx.translate(-1, -2); L('#EE4C86', 10.5, d); L('#FF86B0', 3, d); ctx.restore(); };
      mac('M286 118C330 60 386 70 410 138'); mac('M292 128C350 60 470 60 498 136'); mac('M296 136C370 74 540 40 582 136'); mac('M290 142C340 110 372 226 420 214');
      for (const [x, y] of [[412, 142], [500, 140], [584, 140], [428, 210]]) gwiazdka(x, y, 13), gwiazdka(x, y, 7, '#FFD6E5');
    },
    kaczka() {
      const l = [[300, 78], [402, 138], [476, 138], [550, 138], [624, 138], [694, 138]];
      for (let i = 1; i < 6; i++) { const [a, b] = l[i - 1], [c, d] = l[i]; ctx.setLineDash([2, 9]); L('#FFFFFF', 4.5, `M${a} ${b}Q${(a + c) / 2} ${i === 1 ? 28 : 50} ${c} ${d}`); ctx.setLineDash([]); gwiazdka(c, d + 4, 7 + 3.4 * i, i > 3 ? '#FFD23E' : '#FFFFFF'); gwiazdka(c, d + 4, 3.4 + 1.7 * i, '#4FB4EE'); }
      O(587, 84, 0.2, 2.5, kaczuszka);
    },
    kogucik() {
      L('rgba(255,255,255,.8)', 3, 'M322 76C360 62 392 78 420 88M338 104C370 100 384 112 410 116C424 118 424 106 414 106'); O(544, 144, 0.3, 2.7, strzala);
      gwiazdka(562, 148, 20); gwiazdka(562, 148, 11, '#8FE8CF'); for (const [x, y, a] of [[582, 118, 0.4], [600, 138, 1.2], [566, 104, -0.4], [594, 172, 2]]) O(x, y, a, 1, () => { D('#5AA9DC', 'M0 -9L6 1L0 7L-5 0Z'); D('#D3F3FF', 'M0 -9L0 7L-5 0Z'); });
    },
    bumerang() {
      ctx.setLineDash([12, 9]); L('#FFFFFF', 4.5, 'M312 98C400 66 650 90 706 146'); L('#FFE07A', 4.5, 'M700 196C620 236 390 220 306 140'); ctx.setLineDash([]);
      D('#FFFFFF', 'M716 158L696 146L712 132Z'); D('#FFE07A', 'M298 132L320 138L306 154Z'); O(560, 96, 0.5, 2.4, bumer); L('#FFFFFF', 3, 'M514 74C522 62 534 56 546 54M606 116C602 126 594 134 584 138');
      for (const x of [430, 505, 590, 655]) (gwiazdka(x - 9, 142, 9), gwiazdka(x + 9, 202, 9, '#FFE07A'));
    },
    samoloty() {
      const p = [[380, 66, 0.12, '#F0587A'], [420, 116, 0.3, '#3E95E0'], [462, 58, 0.32, '#3DB39A'], [500, 104, 0.3, '#F2B83A'], [540, 70, 0.6, '#F0587A']];
      for (const [x, y, a, c] of p) { ctx.setLineDash([7, 8]); L('#FFFFFF', 3, `M${x - 24} ${y - 24 * a}L${x - 74} ${y - 70 * a}`); ctx.setLineDash([]); O(x, y, a, 1.7, () => samolot(c)); }
      gwiazdka(574, 122, 16); gwiazdka(574, 122, 8, '#FFE07A'); gwiazdka(566, 164, 12); gwiazdka(566, 164, 6, '#FFE07A');
    },
    olbrzym() {
      L('#FFFFFF', 4, 'M406 40L406 68M428 30L428 60M452 30L452 60M474 40L474 68'); O(438, 112, 0, 3.1, piesc);
      for (const [x, y, r] of [[378, 160, 9], [394, 146, 7], [486, 146, 7], [502, 160, 9], [364, 172, 6], [516, 172, 6]]) (C(x, y, r, '#D9C6A8'), C(x - 2, y - 2, r * 0.7, '#F5EAD6')); gwiazdka(530, 148, 10); gwiazdka(348, 148, 10);
    },
    kaktus() {
      for (let i = 0; i < 18; i++) for (const q of i % 2 ? [92] : [70, 128]) { const a = (i * Math.PI) / 9; if ((Math.cos(a) < -0.6 && q > 80) || Math.abs(Math.sin(a)) * q > 118) continue; O(255 + q * Math.cos(a) * 1.15, 112 + q * 0.8 * Math.sin(a), Math.atan2(0.8 * Math.sin(a), 1.15 * Math.cos(a)), 1, () => { D('#16704F', 'M13 0L-9 -3.6L-9 3.6Z'); D('#C8F5A8', 'M13 0L-9 -3.6L-9 0Z'); }); }
      for (const [x, y] of [[398, 140], [414, 160], [404, 176]]) (gwiazdka(x, y, 9), gwiazdka(x, y, 4.5, '#C8F5A8')); for (const [x, y] of [[472, 146], [482, 166]]) gwiazdka(x, y, 9); gwiazdka(554, 156, 9);
      for (const [x, y, a] of [[446, 146, 0.2], [516, 152, 0.2], [438, 168, 0.3]]) O(x, y, a, 1, () => { D('#16704F', 'M13 0L-9 -3.6L-9 3.6Z'); D('#C8F5A8', 'M13 0L-9 -3.6L-9 0Z'); });
    },
    slonecznik() {
      const x0 = 306, y0 = 92, x1 = 536, y1 = 142; let t = 0.97; for (let i = 0; i < 11; i++) { const x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; O(x, y, 0.22, 1, () => { E(0, 0, 9.4, 5, '#2E1810'); E(-1, -0.8, 7.6, 3.2, '#7A4630'); L('#F6D9A8', 1.4, 'M-6 -0.6L5 -0.6'); }); t -= 0.155 - 0.011 * i; }
      gwiazdka(548, 142, 15); gwiazdka(548, 142, 7.5, '#FFCB3D'); L('#FFFFFF', 3, 'M330 78L360 84M400 92L446 102M340 118L372 126M420 134L470 146');
    },
  };
  // stwory na drodze: [rodzaj, x]
  const STW = { studnia: [['chm', 448], ['chm', 548], ['lat', 640]], osmiornica: [['lat', 412], ['zaj', 500], ['chm', 588], ['lat', 430, 34]], kaczka: [['lat', 402], ['chm', 476], ['lat', 550], ['chm', 624], ['lat', 694]], kogucik: [['kpt', 596], ['lat', 690]], bumerang: [['lat', 430], ['chm', 510], ['por', 590], ['lat', 660]], samoloty: [['boss', 640]], olbrzym: [['chm', 438], ['lat', 354], ['lat', 530], ['chm', 660]], kaktus: [['chm', 418], ['lat', 488], ['lat', 560], ['chm', 660]], slonecznik: [['duch', 582], ['lat', 690]] };
  const S = 2.6, wys = 236, old = ctx, out = {}; CALM = true; TD.mode = 'build';
  const krag = (x, y, f) => { ctx.save(); ctx.translate(x, y); ctx.scale(S, S); E(0, 2, 23, 10, '#A89BD0'); E(0, 0, 23, 10, '#EDE7FA'); E(0, 0, 18, 7.4, '#D9CFF0'); f(); ctx.restore(); };
  const stwor = (t, x, dy = 0) => { const k = (S * TD_TOP_EN[t]) / TD_TOP_K, r = TD_EN[t].r; E(x, 178 + dy + r * 0.55 * k, r * 0.85 * k, r * 0.26 * k, 'rgba(60,45,90,.22)'); O(x, 178 + dy - (TD_EN[t].fly || 0), 0, k, () => tdEnemy({ t, x: 0, y: 0, off: 0, ph: 0.6, dir: 1, icon: 1, hp: 1, max: 1, umb: 6, route: null, d: 0 })); };
  const txt = (s, x, y, f, w = 800, al = 'left', c = '#4A3F73') => { F(c); ctx.font = `${w} ${f}px Nunito`; ctx.textAlign = al; ctx.fillText(s, x, y); return ctx.measureText(s).width; };
  const lam = (s, f, w, max) => { ctx.font = `${w} ${f}px Nunito`; const l = ['']; for (const q of s.split(' ')) { const n = (l[l.length - 1] + ' ' + q).trim(); ctx.measureText(n).width > max ? l.push(q) : (l[l.length - 1] = n); } return l; };
  for (const g of LISTA) {
    const HK = 368, cv = document.createElement('canvas'), WX = 800, HY = 72 + g.w.length * (HK + 16) + 8; cv.width = WX * 2; cv.height = HY * 2; ctx = cv.getContext('2d'); ctx.scale(2, 2);
    F('#FFF9EE'); ctx.fillRect(0, 0, WX, HY); zyIko(g.z, 44, 38, 17); txt(g.n + ': trzy pomysły', 74, 48, 30, 900);
    g.w.forEach(([k, n, ob, op, na, pol], i) => {
      ctx.save(); ctx.translate(20, 72 + i * (HK + 16)); R(0, 0, 760, HK, 20, '#FFFFFF');
      ctx.save(); rr(8, 8, 744, wys, 14); ctx.clip(); F('#B9DDA0'); ctx.fillRect(0, 0, 760, 260);
      // droga: kremowe kamienie
      R(332, 134, 460, 88, 26, '#C9B28C'); R(332, 131, 460, 86, 26, '#EBDCBD'); for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) R(341 + c * 46 + (r % 2 ? 14 : 0), 138 + r * 25.4, 41, 21, 8, (r + c) % 3 ? '#F9F0DC' : '#F3E6CB');
      krag(88, 186, () => SKY_TW[ob](0, 0, 0, 0, 0, { aim: 0 }));
      if (k !== 'olbrzym') for (const [t, x, dy] of STW[k]) stwor(t, x, dy); else for (const [t, x, dy] of STW[k].slice(1)) stwor(t, x, dy);
      if (k === 'olbrzym') (E(438, 192, 66, 17, '#D8C5A0'), L('#A98F6B', 2.4, 'M378 188L356 180L344 186M498 188L520 194L532 188M396 204L380 212M480 204L498 213M438 208L434 215'));
      if (k === 'olbrzym') O(438, 190, 0, 1, () => { ctx.scale(1.25, 0.7); ctx.translate(0, -178 + 4); stwor('chm', 0); }); // przygnieciony
      const przed = k === 'kaktus' || k === 'osmiornica'; if (przed) S_[k]();
      krag(250, 186, () => (ctx.scale(1.1, 1.1), T_[k]())); if (!przed) S_[k]();
      ctx.restore();
      const pl = (s, x, y, c, b) => { ctx.font = '800 14px Nunito'; const w = ctx.measureText(s).width + 20; x = Math.max(x, 16 + w / 2); R(x - w / 2, y, w, 23, 11.5, b); txt(s, x, y + 16.4, 14, 800, 'center', c); };
      pl('w grze: ' + TD_TOWERS[ob].n, 92, 215, '#6B5F95', '#FFFFFF'); pl('nowa', 262, 215, '#FFFFFF', '#7A5BC7');
      const w = txt(n, 22, 277, 24, 900); if (pol) { ctx.font = '800 14px Nunito'; pl('polecam', 22 + w + 50, 259, '#FFFFFF', '#3F9A5C'); }
      lam(op, 17, 700, 716).forEach((s, j) => txt(s, 22, 302 + 22 * j, 17, 700));
      const q = txt('Dobra na: ', 22, 351, 17, 900, 'left', '#C2562B'); txt(na, 22 + q, 351, 17, 800);
      ctx.restore();
    });
    out[g.p] = cv.toDataURL('image/png');
  }
  ctx = old;
  return out;
}
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.goto('file://' + dir.join(__dirname, '../../td/index.html'));
  await p.evaluate(() => Promise.all([700, 800, 900].map((w) => document.fonts.load(w + ' 16px Nunito', 'Aąż'))));
  const d = await p.evaluate(szkice, LISTA);
  for (const k in d) fs.writeFileSync(dir.join(process.argv[2] || '.', 'bijace_' + k + '.png'), Buffer.from(d[k].split(',')[1], 'base64'));
  await b.close();
})();
