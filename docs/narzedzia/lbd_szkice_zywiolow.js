// Szkice wież wody, lodu, ziemi, powietrza i gromu Little Bean Defense zaakceptowane 25.12.2026. To NIE jest kod gry: przy robieniu wieży przenieść rysunek do td/js.
// Użycie: node docs/narzedzia/lbd_szkice_zywiolow.js folder   → woda.png, lod.png, ziemia.png, powietrze.png, grom.png, razem.png
// Deszczowa, Różana i Moździerz są brane z lbd_szkice_wiez.js, a Kryształowa, Gromu, Wiatraczek i Podmuch z gry. Role: LISTA.
const { chromium } = require('playwright'), fs = require('fs'), dir = require('path');
const LISTA = [
  { z: 'woda', n: 'Woda', c: '#3E95E0', w: [
    ['deszcz', 'Deszczowa', 'Moczy wszystkich w kręgu.', 'Mokry stwór mocniej dostaje od gromu i lodu.'],
    ['muszla', 'Muszla', 'Co kilka sekund puszcza falę wzdłuż drogi.', 'Rani wszystkich po kolei i zmywa osłony.'],
    ['rybka', 'Akwarium', 'Rybka strzela wodą daleko i w prostej linii.', 'Strumień przebija wszystkich na drodze.'],
    ['banki', 'Bańki mydlane', 'Zamyka stwora w bańce i unosi na chwilę.', 'Bańka pęka i rani tych obok.'] ] },
  { z: 'lod', n: 'Lód', c: '#4DBBE6', w: [
    ['kry', 'Kryształowa', 'Szybkie strzały w jeden cel.', 'Mocniejsza na bossy.', 1],
    ['kula', 'Śnieżna kula', 'Zbiera śnieg, a potem robi zamieć:', 'zamraża cały krąg na sekundę.'],
    ['lody', 'Lodziarnia', 'Zrzuca gałki lodów na drogę.', 'Śliska plama długo spowalnia każdego.'],
    ['balwan', 'Bałwanek', 'Oblepia jednego stwora śnieżkami.', 'Piąta zmienia go w bryłę, która wybucha.'] ] },
  { z: 'ziemia', n: 'Ziemia', c: '#A0704A', w: [
    ['roza', 'Różana', 'Rozkłada na drodze kolczaste kłębki.', 'Czekają na stwory także w przerwie.'],
    ['mozdz', 'Moździerz', 'Strzela rzadko, daleko i w całą grupę.', 'Nie sięga stworów tuż obok.'],
    ['grzyb', 'Muchomor', 'Trucizna zabiera procent zdrowia.', 'Najlepszy na olbrzymy.'],
    ['kret', 'Kret', 'Wyskakuje spod drogi pod największą', 'grupą, podrzuca ją i ogłusza.'] ] },
  { z: 'wiatr', p: 'powietrze', n: 'Powietrze', c: '#3DB39A', w: [
    ['wia', 'Wiatraczek', 'Spowalnia wszystkich w zasięgu.', '', 1],
    ['pod', 'Podmuch', 'Cofa stwory po drodze.', '', 1],
    ['stero', 'Sterowiec', 'Lata nad całą mapą i zrzuca woreczki', 'tam, gdzie jest najwięcej stworów.'],
    ['dzwon', 'Dzwonki', 'Dźwięk rani wszystkich w kręgu.', 'Im większy tłum, tym mocniej.'] ] },
  { z: 'grom', n: 'Grom', c: '#E3A81C', w: [
    ['grom', 'Wieża gromu', 'Piorun skacze po trzech stworach.', '', 1],
    ['magnes', 'Magnes', 'Ściąga stwory w jedną gromadę', 'i zrywa im osłony. Pomaga wieżom na grupy.'],
    ['sloik', 'Słoik z piorunem', 'Ładuje się od strzałów sąsiednich wież.', 'Pełny uderza raz, za to ogromnie.'],
    ['cewka', 'Cewki', 'Dwie takie wieże łączy łuk prądu.', 'Rani każdego, kto pod nim przejdzie.'] ] },
];
// malarz trzech przyjętych wież: treść lbd_szkice_wiez.js do znaczków żywiołów
const STARE = fs.readFileSync(dir.join(__dirname, 'lbd_szkice_wiez.js'), 'utf8').split('function szkice() {')[1].split('  // znaczki żywiołów')[0];
function szkice([LISTA, STARE]) {
  const S = (0, eval)(`(() => {${STARE}; return { PAL, T_ }; })()`);
  const F = (c) => (ctx.fillStyle = c),
    R = (x, y, w, h, r, c) => (F(c), rr(x, y, w, h, r), ctx.fill()),
    C = (x, y, r, c) => (F(c), circ(x, y, r)),
    E = (x, y, a, b, c) => (F(c), ell(x, y, a, b)),
    P = (c, ...p) => { F(c); ctx.beginPath(); p.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.closePath(); ctx.fill(); },
    D = (c, d) => { F(c); ctx.fill(new Path2D(d)); }, // ścieżka SVG
    L = (c, w, d) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = 'round'; ctx.stroke(new Path2D(d)); ctx.lineCap = 'butt'; ctx.lineJoin = 'miter'; },
    W = (d, f) => { ctx.save(); ctx.clip(new Path2D(d)); f(); ctx.restore(); }, // rysuj tylko w środku kształtu
    G = '#F4C74F', GD = '#D9A531', GL = '#FFE9A8';
  const kropla = (x, y, s, c = '#4FB4EE') => { D(c, `M${x} ${y - 3.6 * s}Q${x + 3 * s} ${y + 0.4 * s} ${x} ${y + 1.8 * s}Q${x - 3 * s} ${y + 0.4 * s} ${x} ${y - 3.6 * s}`); C(x - 0.6 * s, y, 0.55 * s, '#E4F7FF'); };
  const sniezka = (x, y, s, c = '#FFFFFF') => { for (let i = 0; i < 3; i++) { const a = (i * Math.PI) / 3 + 0.5; L(c, 0.35 * s, `M${x - s * Math.cos(a)} ${y - s * Math.sin(a)}L${x + s * Math.cos(a)} ${y + s * Math.sin(a)}`); } };
  const blysk = (x, y, s, c = '#FFD23E') => D(c, `M${x + 1.5 * s} ${y - 6 * s}L${x - 3 * s} ${y + 0.8 * s}L${x - 0.4 * s} ${y + 0.8 * s}L${x - 1.6 * s} ${y + 6 * s}L${x + 3 * s} ${y - 1.4 * s}L${x + 0.3 * s} ${y - 1.4 * s}Z`);
  const T_ = {
    // ---------- woda ----------
    muszla() {
      E(0, -1.4, 13, 4.4, '#D9A56A'); E(-0.6, -2.4, 12, 3.6, '#F6D79C'); E(-3, -3, 6, 1.6, '#FFEBC4');
      C(9, -3.6, 1.7, '#FF8FA0'); C(-10, -3.2, 1.3, '#7ADBD2'); // muszelki w piasku
      const m = 'M0 -5C-9 -5 -17 -14 -15.5 -23C-14.5 -29 -10 -30.5 -7.5 -29C-5.5 -33 -2.5 -34.5 0 -33C2.5 -34.5 5.5 -33 7.5 -29C10 -30.5 14.5 -29 15.5 -23C17 -14 9 -5 0 -5';
      D('#E0607A', m);
      W(m, () => {
        D('#FF8A98', 'M0 -5C-9 -5 -17 -14 -15.5 -23L-14 -36L5 -36C6 -24 4 -12 0 -5');
        D('#FFB3B4', 'M0 -5C-9 -5 -17 -14 -15.5 -23L-14 -36L-6 -36C-8 -24 -5 -12 0 -5');
        for (const [a, b] of [[-11.5, -27], [-4, -31], [4, -31], [11.5, -27]]) L('rgba(190,60,95,.55)', 1, `M0 -5Q${a * 0.9} ${b * 0.55} ${a} ${b - 3}`);
      });
      R(-5.4, -7.4, 10.8, 4, 1.8, '#E0607A'); R(-5.4, -7.4, 7, 4, 1.8, '#FF9FA8');
      C(0, -14.5, 5, '#CFE6F2'); C(-0.5, -15, 4.3, '#F4FBFF'); C(-1.8, -16.6, 1.5, '#FFFFFF'); // perła
      D('#3B8FDB', 'M9 0C13 -1 15 -5 14.5 -9C18.5 -13 25 -10 24 -5C22.6 -7.4 19.6 -7.4 19 -4.6C18.5 -1.6 22 0.6 26 0.4C23 3 12 3.6 9 0');
      D('#7CC4F5', 'M11.5 0C15 -1.4 16.4 -5 16 -8.4C19 -11.4 23.6 -9.4 23.4 -6.8C20.8 -8.6 18 -7 17.6 -4.4C17.3 -1.8 19 0.6 21.5 1.2C18 2 14 1.6 11.5 0');
      for (const [x, y, r] of [[23.8, -8.4, 1.2], [21, -10.8, 1.3], [17.4, -10.6, 1.1]]) C(x, y, r, '#FFFFFF');
    },
    rybka() {
      R(-9.5, -4, 19, 5, 2, '#C7642F'); R(-9.5, -4, 19, 2.2, 1.1, '#F2A05C'); R(-6.6, -7.4, 13.2, 4, 1.6, '#E58342'); R(-6.6, -7.4, 5, 4, 1.6, '#F9BA7E');
      const k = 'M-6.5 -32.6C-19 -27 -17 -7.6 0 -7.2C17 -7.6 19 -27 6.5 -32.6Z';
      D('#CBEFFA', k);
      W(k, () => {
        R(-18, -25.5, 36, 20, 0, '#4FB9E8'); D('#2F93D0', 'M4 -25.5C12 -20 10 -10 2 -6L18 -6L18 -25.5Z'); R(-18, -25.6, 36, 1.5, 0, '#A8E4F8');
        E(0, -7.4, 14, 3.4, '#F3D9A0'); L('#2FA36B', 1.7, 'M-8.5 -8C-11 -12 -6 -14 -8.6 -19'); L('#5CCB8B', 1.5, 'M8.6 -8C11 -11 6.6 -13 8.6 -16.5');
      });
      D('#F0672E', 'M-4.6 -17L-11 -21.6C-9.4 -18.6 -9.4 -15.6 -11 -12.6Z'); E(1, -17, 6.8, 4.8, '#F7812F'); E(0.6, -18, 5.4, 3.1, '#FFB04A'); D('#F0672E', 'M-1 -21.4C0 -25 4 -24.6 4.6 -21Z');
      C(4.3, -18, 1.5, '#FFFFFF'); C(4.7, -18, 0.85, '#3B3060'); D('#F0672E', 'M-0.6 -16.4C-2.4 -13.6 0.4 -12.6 2 -14.8Z');
      E(0, -32.6, 7.6, 2.3, '#FFFFFF'); E(0, -32.4, 5.8, 1.4, '#7FD0EE');
      D('rgba(255,255,255,.8)', 'M-10.6 -26C-13.4 -22.6 -13.6 -18 -12.2 -14.6C-11.8 -19 -11.4 -22.4 -8.8 -26.4Z');
      L('#3B9BE0', 3, 'M2 -33.5C5 -42 15 -41 22 -30'); L('#A8E4F8', 1.2, 'M2 -34C5.4 -41.6 14.6 -40.6 21 -31'); kropla(24.5, -24, 1.1); kropla(19, -39, 0.8); kropla(0, -39, 0.8);
    },
    banki() {
      E(0, -1, 11, 3.8, '#1D7F7A'); D('#2FB3A6', 'M-10 -1.6L-8.4 -14L8.4 -14L10 -1.6C6 1.4 -6 1.4 -10 -1.6'); D('#7FE0CF', 'M-10 -1.6L-8.4 -14L-3.6 -14L-4.6 0.5C-7 0.2 -9 -0.6 -10 -1.6'); D('#1F958C', 'M10 -1.6L8.4 -14L4 -14L5 0.4C7.4 0.1 9 -0.6 10 -1.6');
      R(-9.8, -8.6, 13, 2.4, 0.6, '#FFE07A'); R(3.2, -8.6, 6.2, 2.4, 0.6, GD);
      E(0, -14, 9.4, 3, '#FFFFFF'); for (const [x, y, r] of [[-7, -15, 3], [-2.6, -16.6, 3.6], [2.8, -16, 3.3], [7, -14.8, 2.8]]) (C(x, y, r, '#DFF3FA'), C(x - 0.5, y - 0.6, r * 0.8, '#FFFFFF'));
      L('#E84C7F', 2, 'M4 -15L8.6 -29'); L('#E84C7F', 2.2, 'M8.8 -29.4A5.6 5.6 0 1 1 9 -29.4'); L('#FF9DBE', 0.8, 'M4.6 -15.6L8.4 -27.8');
      const ban = (x, y, r) => { C(x, y, r, 'rgba(150,222,246,.65)'); C(x - r * 0.12, y - r * 0.12, r * 0.8, 'rgba(225,247,255,.75)'); L('#FF9FC6', r * 0.13, `M${x + r * 0.86} ${y - r * 0.2}A${r * 0.88} ${r * 0.88} 0 0 1 ${x + r * 0.1} ${y + r * 0.87}`); L('#FFD76A', r * 0.11, `M${x - r * 0.3} ${y + r * 0.83}A${r * 0.88} ${r * 0.88} 0 0 1 ${x - r * 0.86} ${y + r * 0.15}`); ctx.save(); ctx.translate(x - r * 0.4, y - r * 0.45); ctx.rotate(-0.7); E(0, 0, r * 0.32, r * 0.17, '#FFFFFF'); ctx.restore(); };
      ban(-8.5, -29, 7.6); ban(20, -26, 5); ban(-17.5, -18.5, 3.4); ban(1.5, -43, 3.6);
    },
    // ---------- lód ----------
    kula() {
      D('#8E3230', 'M-12 0L-9.6 -8.5L9.6 -8.5L12 0C6 3 -6 3 -12 0'); D('#D9493F', 'M-12 0L-9.6 -8.5L4.6 -8.5L5.6 1.8C-1 2.6 -8 2 -12 0'); D('#F58D7C', 'M-12 0L-9.6 -8.5L-4 -8.5L-5 1.7C-8 1.4 -10.6 0.8 -12 0');
      R(-10.6, -10.4, 21.2, 3, 1.4, G); R(4.6, -10.4, 6, 3, 1.4, GD); C(0, -3.4, 2.4, GL); sniezka(0, -3.4, 1.6, GD);
      const k = 'M0 -40A15 15 0 1 0 0.01 -40Z';
      D('#8FD6F2', k);
      W(k, () => {
        D('#C6ECFA', 'M-15 -25A15 15 0 0 1 6 -40C2 -30 0 -18 -6 -8L-15 -10Z');
        E(0, -10.5, 16, 5.6, '#D3E6F5'); E(-2, -11.4, 14, 4.6, '#FFFFFF');
        D('#1F8A5C', 'M6.4 -13L11 -13L8.7 -25Z M5.2 -13L12.2 -13L8.7 -20Z'); D('#46B883', 'M5.2 -13L8.7 -13L8.7 -25Z');
        R(-7.6, -21, 9.4, 8, 0.6, '#F2A65A'); R(-7.6, -21, 5, 8, 0.6, '#FFCB8A'); P('#D0453F', [-9.4, -20.4], [-2.9, -27.4], [3.6, -20.4]); P('#FFFFFF', [-8.8, -21.4], [-2.9, -27.8], [-0.4, -25], [-3.4, -23.4], [-5, -21.6]); R(-4.4, -17.4, 3, 4.4, 0.8, '#7A4A34'); R(-0.6, -18.4, 1.9, 1.9, 0.3, '#FFF3B0');
        for (const [x, y, r] of [[-10, -30, 1.1], [-3, -34, 1.2], [4.6, -31, 1], [10, -28, 1.1], [-11.6, -21, 0.9], [0.8, -37, 0.8], [5, -24, 0.8]]) C(x, y, r, '#FFFFFF');
      });
      D('rgba(255,255,255,.8)', 'M-11 -31C-14 -27 -14 -22 -12.4 -18.6C-12 -23.4 -11.4 -27 -8 -32Z'); sniezka(-19, -33, 2.4); sniezka(19, -36, 2.8); sniezka(20, -19, 1.8);
    },
    lody() {
      R(-9, -3, 18, 4, 1.6, '#8A5530'); R(-9, -3, 18, 1.8, 0.9, '#C98A55');
      D('#D98C3F', 'M-8.6 -22L0 -1.4L8.6 -22Z'); D('#F6B766', 'M-8.6 -22L0 -1.4L3 -22Z'); W('M-8.6 -22L0 -1.4L8.6 -22Z', () => { for (let i = -3; i < 4; i++) (L('rgba(160,90,30,.55)', 0.8, `M${i * 4 - 8} -23L${i * 4 + 6} -1`), L('rgba(160,90,30,.55)', 0.8, `M${i * 4 + 8} -23L${i * 4 - 6} -1`)); });
      R(-10, -24, 20, 3.6, 1.7, '#F9CB86'); R(4, -24, 6, 3.6, 1.7, '#D98C3F');
      const gal = (x, y, r, c, cl, cd) => { C(x, y, r, cd); C(x - r * 0.12, y - r * 0.08, r * 0.9, c); C(x - r * 0.32, y - r * 0.32, r * 0.42, cl); };
      gal(-4.8, -27.5, 6.4, '#8FE0C4', '#D2F7E8', '#56B898'); gal(5.2, -27.5, 6.4, '#FFD9A0', '#FFF1D2', '#E8AE66'); gal(0, -35, 7, '#FF9CB6', '#FFD3DD', '#E0688A');
      D('#7A4630', 'M-6.4 -37.6C-5.6 -43.6 5.6 -43.6 6.4 -37.6C6.4 -34.4 4 -34.6 3.6 -37C2.6 -34 -0.4 -33.4 -1 -37C-2.4 -35 -6 -34.4 -6.4 -37.6'); L('#A9694B', 1, 'M-4 -39.8C-3 -41.4 -1 -41.8 0.6 -41.6');
      C(0.6, -44.6, 2.6, '#D9323F'); C(-0.2, -45.4, 0.9, '#FF9C9C'); L('#3F8F4F', 0.8, 'M0.8 -47C1.4 -49 3 -50 4.6 -50');
      R(6.6, -42, 2.6, 12, 1, '#E8A657'); R(6.6, -42, 1.2, 12, 0.6, '#FFD492');
      E(18, 2, 8, 3, '#E0688A'); E(17.6, 1.4, 7.2, 2.4, '#FF9CB6'); gal(18, -1.8, 3.6, '#FF9CB6', '#FFD3DD', '#E0688A');
    },
    balwan() {
      const kul = (x, y, r) => { C(x, y, r, '#A9CDE6'); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.clip(); C(x - r * 0.2, y - r * 0.18, r, '#E4F1FA'); C(x - r * 0.38, y - r * 0.36, r * 0.78, '#FFFFFF'); ctx.restore(); };
      E(0, -0.6, 13, 4, '#C3DDEF'); E(-1, -1.4, 11.6, 3.2, '#FFFFFF');
      L('#7A4C33', 1.7, 'M-8 -17L-15.5 -24M-13.4 -22L-16.8 -21.4M8 -17L15 -26M13.4 -24L16.8 -24');
      kul(0, -8.6, 9.6); kul(0, -21, 7.4); kul(0, -31.4, 6.2);
      D('#1E8E5A', 'M-6.6 -27.4C-3 -24.4 3 -24.4 6.6 -27.4L6.8 -24.6C3 -21.6 -3 -21.6 -6.8 -24.6Z M2 -24L6.6 -24.6L7.8 -14.6L4 -14Z'); D('#4CC58A', 'M-6.6 -27.4C-4 -25.2 -1 -25 1 -25L1 -22.6C-2 -22.4 -5 -23.2 -6.8 -24.6Z'); R(4, -17.6, 3.6, 1.4, 0.4, '#FFE07A');
      C(-2.3, -32.6, 0.95, '#3B3060'); C(2.5, -32.6, 0.95, '#3B3060'); P('#F4802E', [-0.6, -31.8], [-0.4, -30], [5, -30.2]); L('#3B3060', 0.7, 'M-3.4 -29Q-0.4 -26.2 3 -28.4');
      for (const y of [-20, -10.6, -5.8]) C(-0.4, y, 1.05, '#D9493F');
      R(-7.6, -37.4, 15.2, 2.2, 1, '#A83228'); R(-4.8, -45, 9.6, 8.4, 1.2, '#A83228'); R(-4.8, -45, 6, 8.4, 1.2, '#DE5143'); R(-4.8, -45, 2.4, 8.4, 1, '#F58D7C'); R(-4.8, -39.4, 9.6, 2, 0.2, '#FFE07A');
      kul(17, -30, 3.8); L('#FFFFFF', 1, 'M23 -33L26 -35M23.4 -29.6L27 -29.6');
    },
    // ---------- ziemia ----------
    grzyb() {
      E(0, -0.8, 12, 4, '#3F7F45'); E(-1, -1.8, 10.8, 3.2, '#7CC46A');
      D('#D9C39C', 'M-5 -2C-3.6 -9 -4.6 -15 -4 -20L4.4 -20C4.6 -14 4 -8 6 -2C3 0.4 -2.4 0.4 -5 -2'); D('#FFF3DA', 'M-5 -2C-3.6 -9 -4.6 -15 -4 -20L1.4 -20C1.4 -14 0.8 -7 1.6 -0.3C-1 0 -3.6 -0.6 -5 -2');
      D('#E3CDA6', 'M-6.4 -14.6C-3 -12 3.4 -12 6.8 -14.6L5 -18L-4.6 -18Z'); D('#FFFBEF', 'M-6.4 -14.6C-4 -12.8 -1.4 -12.6 0.6 -12.6L0.6 -18L-4.6 -18Z');
      E(0, -20.4, 14.6, 4, '#B98F6A'); E(0, -20.2, 11, 2.6, '#F3DDB8');
      const k = 'M-16 -21C-17 -34 -8 -41 0 -41C8 -41 17 -34 16 -21C9 -17.6 -9 -17.6 -16 -21'; D('#B52E2C', k); W(k, () => { E(-3, -29, 15.4, 14, '#E2483D'); E(-6, -33, 9.6, 8, '#F77F66'); for (const [x, y, a, b] of [[-9, -27, 2.9, 2.6], [0, -34, 3.3, 2.6], [1.6, -24, 3, 2.3], [10, -30, 2.2, 2.6], [-6.6, -36.4, 1.6, 1.2], [11, -22.6, 1.7, 1.5], [-13.6, -22, 1.4, 1.4]]) (E(x + 0.3, y + 0.3, a, b, '#E9C9B4'), E(x, y, a, b, '#FFF6E4')); });
      D('#D9C39C', 'M8.6 0C9.2 -3 9 -5 9 -7L12 -7C12 -5 12 -3 12.8 0Z'); D('#E2483D', 'M5.4 -7C5.6 -12.6 15.2 -12.6 15.6 -7C12.6 -5.6 8.4 -5.6 5.4 -7'); C(9, -9, 0.9, '#FFF6E4'); C(12.4, -8.4, 0.7, '#FFF6E4');
      for (const [x, y, r] of [[-20, -24, 3.6], [-24, -31, 2.4], [-18, -33.5, 1.9], [21, -27, 3.2], [24.6, -34, 2.2], [19.6, -36.4, 1.5]]) (C(x, y, r, 'rgba(150,200,60,.75)'), C(x - r * 0.3, y - r * 0.3, r * 0.5, '#E3F59A'));
    },
    kret() {
      D('#6B4430', 'M-16 1C-14 -8 -8 -13 0 -13C8 -13 14 -8 16 1C8 4 -8 4 -16 1'); D('#96633F', 'M-16 1C-14 -8 -8 -13 0 -13C3 -13 5 -12.4 5.6 -12C4 -6 5 0 6 3C-3 3.6 -11 3 -16 1'); D('#BE8757', 'M-14.4 -3C-12 -9 -7 -12.6 -1.6 -13C-6 -9.4 -8.6 -5 -9.6 -0.4Z'); for (const [x, y, r] of [[-6, -2, 1.4], [1, 0, 1.1], [9.6, -3.4, 1.4], [-11, 0, 1]]) C(x, y, r, '#5A3826');
      E(0, -12.4, 9.6, 3, '#4A2E20');
      const k = 'M-8 -11.6C-9.4 -24 -6 -34 0 -34C6 -34 9.4 -24 8 -11.6C4 -9.6 -4 -9.6 -8 -11.6'; D('#36404F', k); W(k, () => { E(-2.4, -22, 8, 14, '#56657B'); E(-4, -27, 4, 6.6, '#8194AD'); });
      E(0, -21.6, 5.2, 3.9, '#F3B9A0'); E(-0.7, -22.4, 3.8, 2.6, '#FFDCCB'); E(0, -24.4, 2.4, 1.8, '#E8567A'); C(-0.7, -25, 0.7, '#FFC0D0'); R(-1.4, -20.2, 2.6, 2.2, 0.5, '#FFFFFF');
      for (const s of [-1, 1]) { E(s * 8.6, -13.4, 4, 2.9, '#D98A74'); E(s * 8.6 - 0.4, -14, 3.2, 2, '#FFC4AE'); for (const q of [-2, 0, 2]) L('#FFF1E6', 1, `M${s * 8.6 + q} -11.6L${s * 8.6 + q} -10`); }
      D('#E09A1E', 'M-8.4 -30C-8.4 -40.6 8.4 -40.6 8.4 -30Z'); D('#FFC93C', 'M-8.4 -30C-8.4 -40.6 3 -39.6 3.4 -30Z'); L('#FFE9A8', 1.3, 'M-5.4 -33C-4.6 -35.6 -3 -36.6 -1.4 -37'); R(-9.8, -31.4, 19.6, 2.6, 1.2, '#F0B02A');
      C(0.6, -33.6, 3, '#6D7788'); C(0.4, -33.8, 2.2, '#FFF6C9'); P('rgba(255,246,190,.55)', [2, -35.6], [22, -42], [22, -28], [2, -31.8]);
      C(-3.4, -27.4, 1, '#1F2630'); C(3.6, -27.4, 1, '#1F2630');
    },
    // ---------- powietrze ----------
    stero() {
      R(-8, -3, 16, 4, 1.6, '#A8452C'); R(-8, -3, 16, 1.8, 0.9, '#F0906C'); P('#C9583A', [-3.4, -3], [-1.8, -13], [1.8, -13], [3.4, -3]); P('#F0906C', [-3.4, -3], [-1.8, -13], [-0.4, -13], [-1, -3]); R(-5, -14.6, 10, 2.4, 1.1, G); R(2, -14.6, 3, 2.4, 1.1, GD);
      L('#8C6A3A', 0.9, 'M0 -14.6C2 -17 -2 -18 0 -20.6');
      P('#D9493F', [-15, -31], [-23.6, -39], [-21.4, -31]); P('#A83228', [-15, -31], [-23.6, -23], [-21.4, -31]);
      const k = 'M-19 -31C-15 -39.6 -4 -42 4 -41C14 -40 20 -35 21 -31C20 -27 14 -22 4 -21C-4 -20 -15 -22.4 -19 -31'; D('#E9A92A', k); W(k, () => { E(0, -35, 24, 9.6, '#FFD45A'); E(-1, -38, 16, 3.8, '#FFF0B4'); for (const x of [-9, 1.6, 11.6]) D('#E2553F', `M${x - 2.3} -43Q${x + (x > 0 ? 2.6 : -1)} -31 ${x - 2.3} -19L${x + 2.3} -19Q${x + (x > 0 ? 6.6 : 3)} -31 ${x + 2.3} -43Z`); D('rgba(150,70,20,.22)', 'M-20 -28C-8 -23 12 -23 22 -29L22 -18L-20 -18Z'); });
      P('#F07A62', [-14, -30.4], [-23, -31.8], [-14.6, -32.6]);
      L('#8C6A3A', 0.8, 'M-5 -21L-4 -18M6 -21.4L5 -18'); D('#8A4F2C', 'M-6 -18.4L7 -18.4L5.4 -13.4L-4.4 -13.4Z'); D('#C98648', 'M-6 -18.4L2.6 -18.4L2.2 -13.4L-4.4 -13.4Z'); R(-6.8, -19.4, 14.6, 1.8, 0.8, '#FFE07A');
      for (const x of [-2.6, 1, 4.4]) C(x, -16, 0.95, '#CFF3FF');
      D('#3D8F7C', 'M16 -12C12.6 -10 13 -4.6 17 -4.6C21 -4.6 21.4 -10 18 -12Z'); D('#6FCDB4', 'M16 -12C12.6 -10 13 -4.6 16.6 -4.6C15.6 -7 15.8 -10 16.8 -12Z'); R(15, -13.4, 4, 1.8, 0.8, GD); L('#FFFFFF', 0.9, 'M14.4 -17.6L14.4 -15.4M19.6 -18.4L19.6 -15.6');
    },
    dzwon() {
      E(0, -1, 11, 3.8, '#1C5F7A'); E(-0.6, -2.2, 10.4, 3.2, '#3F9DB8'); E(-2, -2.8, 6.6, 1.7, '#7CCFE0');
      L('#1C5F7A', 3.4, 'M-11 -3C-13 -18 -12 -38 0 -40.6C12 -38 13 -18 11 -3'); L('#4FB3CC', 1.5, 'M-11.7 -4C-13.6 -18 -12.6 -38 -0.6 -41.2C4 -40.2 7 -37.4 9 -33.6');
      C(0, -41.6, 2.7, GD); C(-0.4, -42, 2, GL); C(-11, -3.2, 2.2, GD); C(11, -3.2, 2.2, GD);
      R(-9.4, -34.4, 18.8, 3, 1.4, '#B8642E'); R(-9.4, -34.4, 12, 3, 1.4, '#F0A35E');
      [[-7, 14, '#F2647F', '#FFB0BC', '#C23F60'], [-2.4, 18.6, '#FFC23E', '#FFE9A0', '#D9931E'], [2.4, 16, '#4CC58A', '#ABF0C8', '#2B935F'], [7, 11.4, '#F98A4B', '#FFC9A0', '#CF5F28']].forEach(([x, h, c, cl, cd]) => { L('#8C6A3A', 0.6, `M${x} -31.6L${x} -29`); R(x - 1.9, -29.4, 3.8, h, 1.6, cd); R(x - 1.9, -29.4, 2.8, h, 1.4, c); R(x - 1.5, -28.8, 1, h - 2, 0.5, cl); });
      L('#8C6A3A', 0.6, 'M0 -31.6L0 -8'); D('#2B935F', 'M0 -9.4C4 -8 3.6 -3.6 0 -2.6C-3.6 -3.6 -4 -8 0 -9.4'); D('#6FDBA2', 'M0 -9.4C-4 -8 -3.6 -3.6 0 -2.6C-1.4 -5 -1.4 -7 0 -9.4');
      for (const s of [-1, 1]) for (const [r, a] of [[17, 1], [21, 0.6]]) { ctx.globalAlpha = a; L('#FFFFFF', 1.5, `M${s * r} -26Q${s * (r + 3)} -21 ${s * r} -16`); } ctx.globalAlpha = 1;
    },
    // ---------- grom ----------
    magnes() {
      R(-9.6, -4, 19.2, 5, 2, '#2D5F9E'); R(-9.6, -4, 19.2, 2.2, 1.1, '#8FC0F2'); P('#4C8AD0', [-6, -4], [-4, -12], [4, -12], [6, -4]); P('#8FC0F2', [-6, -4], [-4, -12], [-1.4, -12], [-2.2, -4]); P('#2D5F9E', [6, -4], [4, -12], [1.6, -12], [2.4, -4]); R(-5.6, -14, 11.2, 2.8, 1.3, G); R(2, -14, 3.6, 2.8, 1.3, GD);
      const uk = (dx, c, w) => L(c, w, `M${-8.6 + dx} -33L${-8.6 + dx} -24A8.6 8.6 0 0 0 ${8.6 + dx} -24L${8.6 + dx} -33`);
      ctx.lineCap = 'butt'; const luk = (c, r1, r2, x = 0) => D(c, `M${-r1 + x} -36L${-r1 + x} -24A${r1} ${r1} 0 0 0 ${r1 + x} -24L${r1 + x} -36L${r2 + x} -36L${r2 + x} -24A${r2} ${r2} 0 0 1 ${-r2 + x} -24L${-r2 + x} -36Z`);
      luk('#A82A35', 12, 5); luk('#E8434B', 12, 7.4, -0.0); W('M-13 -37L-3 -37L-3 -10L-13 -10Z', () => luk('#FF8B85', 11.4, 9.4)); D('#A82A35', 'M12 -36L12 -24A12 12 0 0 1 4 -12.8L5 -16A10 10 0 0 0 9.4 -24L9.4 -36Z');
      for (const s of [-1, 1]) { R(s * 8.5 - 3.5, -41, 7, 7.4, 0.8, '#B9C6D6'); R(s * 8.5 - 3.5, -41, 4.4, 7.4, 0.8, '#EDF3F8'); }
      L('#FFFFFF', 2.8, 'M-8 -45L-4 -47.4L-2.4 -43.8L2 -48L3.6 -44L8 -45.6'); L('#FFCB2E', 1.5, 'M-8 -45L-4 -47.4L-2.4 -43.8L2 -48L3.6 -44L8 -45.6');
      ctx.save(); ctx.translate(20, -31); ctx.rotate(0.4); R(-2.6, -2.6, 5.2, 5.2, 1, '#8896A8'); R(-2.6, -2.6, 3, 5.2, 1, '#CBD6E0'); C(0, 0, 1.2, '#5F6D80'); ctx.restore(); ctx.save(); ctx.translate(-19, -36); ctx.rotate(-0.5); R(-1, -3.4, 2, 6.8, 0.8, '#CBD6E0'); R(-2.2, -4, 4.4, 1.8, 0.7, '#8896A8'); ctx.restore();
      L('#FFFFFF', 1, 'M24.6 -28.6L27.4 -27M-22.6 -33.6L-25.4 -32');
    },
    sloik() {
      R(-10, -4, 20, 5, 2, '#5E7A1F'); R(-10, -4, 20, 2.2, 1.1, '#CFE678'); R(-7.6, -7, 15.2, 3.4, 1.4, '#9CBF38'); R(-7.6, -7, 6, 3.4, 1.4, '#CFE678');
      E(0, -20, 18, 17, 'rgba(255,236,130,.4)');
      const k = 'M-7 -32C-7 -29.6 -11.6 -29.4 -11.6 -24L-11.6 -11C-11.6 -7.4 -9 -6.6 -6 -6.6L6 -6.6C9 -6.6 11.6 -7.4 11.6 -11L11.6 -24C11.6 -29.4 7 -29.6 7 -32Z';
      D('#6E8FB4', k); W(k, () => { D('#3E5B86', 'M-13 -36L13 -36L13 -5L-13 -5Z'); E(-1, -17, 10, 11, '#5C7FAE'); for (const [x, y, r] of [[-7, -26.6, 4], [-1, -28, 4.6], [5.6, -26.8, 4]]) (C(x, y, r, '#2D3F66'), C(x - 0.8, y - 1, r * 0.7, '#4E6796')); });
      blysk(0, -16.4, 1.55, '#FFF6C4'); blysk(0, -16.4, 1.25, '#FFC928'); for (const [x, y] of [[-7, -12], [7, -18], [6, -10.6], [-6.6, -19.6]]) C(x, y, 0.8, '#FFF0A0');
      D('rgba(255,255,255,.7)', 'M-9.8 -24C-9.8 -26.4 -8.4 -27.4 -7.4 -27.6L-7.4 -10C-9 -10 -9.8 -11 -9.8 -12.4Z');
      R(-8.8, -36, 17.6, 4.6, 1.5, '#B5652A'); R(-8.8, -36, 11.4, 4.6, 1.5, '#F0A24E'); R(-8.8, -36, 4, 4.6, 1.5, '#FFD08E');
      L('#B5652A', 1.5, 'M0 -36L0 -40.6'); C(0, -42, 2.5, GD); C(-0.4, -42.4, 1.7, GL);
      L('#FFFFFF', 2.6, 'M20 -46L13 -42.6L14.4 -39.6L4.4 -41.2'); L('#FFCB2E', 1.4, 'M20 -46L13 -42.6L14.4 -39.6L4.4 -41.2');
    },
    cewka() {
      const cew = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); R(-8, -3.6, 16, 4.6, 1.8, '#1F5C52'); R(-8, -3.6, 16, 2, 1, '#6FC4AE'); R(-5, -21, 10, 18, 1, '#1F5C52'); for (let i = 0; i < 5; i++) { const w = 6.6 - i * 0.55, yy = -6.6 - i * 3.3; R(-w, yy, 2 * w, 2.7, 1.3, '#A9521F'); R(-w, yy, 1.35 * w, 2.7, 1.3, '#EE8A44'); R(-w, yy, 0.6 * w, 1.4, 0.7, '#FFC596'); } R(-1.6, -25.6, 3.2, 5, 0.6, '#1F5C52'); E(0, -27.6, 8, 3.9, '#8C99A8'); E(-0.8, -28.4, 6.6, 2.9, '#D5DEE6'); E(-2.4, -29.4, 3, 1.1, '#FFFFFF'); ctx.restore(); };
      cew(-3, 0, 1.12); cew(27, 5, 0.72);
      const d = 'M2.5 -33L8 -37L10 -31.6L16 -34L16.6 -27L22 -26.6L24.4 -17.6'; L('rgba(255,226,110,.55)', 5, d); L('#FFFFFF', 2.6, d); L('#FFC928', 1.3, d);
      blysk(-14, -34, 0.62); L('#FFC928', 1.2, 'M-9 -34L-11 -37');
    },
  };
  const PALT = { deszcz: 'kobalt', roza: 'miod', mozdz: 'limonka' };
  const wieza = (k, x, y, s) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    E(0, 2, 23, 10, '#A89BD0'); E(0, 0, 23, 10, '#EDE7FA'); E(0, 0, 18, 7.4, '#D9CFF0');
    if (PALT[k]) { const o = SKY_TWC; ctx.scale(1.25, 1.25); SKY_TWC = S.PAL[PALT[k]]; S.T_[k](0); SKY_TWC = o; }
    else if (T_[k]) (ctx.scale(1.1, 1.1), T_[k]());
    else SKY_TW[k](0, 0, 0, 0, 0, { aim: 0 });
    ctx.restore();
  };
  const out = {}, old = ctx; CALM = true; TD.mode = 'build';
  const plansza = (n, W, H, f) => { const cv = document.createElement('canvas'); cv.width = W * 2; cv.height = H * 2; ctx = cv.getContext('2d'); ctx.scale(2, 2); F('#FFF9EE'); ctx.fillRect(0, 0, W, H); f(); out[n] = cv.toDataURL('image/png'); };
  const txt = (s, x, y, f, w = 800, al = 'center', c = '#4A3F73') => { F(c); ctx.font = `${w} ${f}px Nunito`; ctx.textAlign = al; ctx.fillText(s, x, y); };
  for (const g of LISTA)
    plansza(g.p || g.z, 760, 800, () => {
      zyIko(g.z, 40, 34, 15); txt(g.n, 66, 43, 28, 900, 'left');
      g.w.forEach(([k, n, a, b, jest], i) => {
        const x = 20 + 365 * (i % 2), y = 64 + 365 * (i >> 1);
        R(x, y, 355, 355, 18, '#FFFFFF'); R(x + 8, y + 8, 339, 248, 14, '#B9DDA0');
        wieza(k, x + 172, y + 214, 3.5);
        if (jest) (R(x + 264, y + 18, 74, 24, 12, '#FFFFFF'), txt('w grze', x + 301, y + 35, 14, 800, 'center', '#3F9A5C'));
        txt(n, x + 177, y + 284, 21, 900); txt(a, x + 177, y + 310, 16, 700); txt(b, x + 177, y + 332, 16, 700);
      });
    });
  plansza('razem', 860, 640, () => LISTA.concat({ z: 'ogien', n: 'Ogień', w: TD_OGN.map((k) => [k]) }).forEach((g, j) => {
    const x = 20 + 415 * (j % 2), y = 20 + 205 * (j >> 1); R(x, y, 405, 190, 14, '#B9DDA0'); zyIko(g.z, x + 22, y + 22, 10); txt(g.n, x + 40, y + 28, 16, 900, 'left');
    g.w.forEach(([k], i) => wieza(k, x + 52 + 98 * i, y + 150, 1.7));
  }));
  ctx = old;
  return out;
}
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.goto('file://' + dir.join(__dirname, '../../td/index.html'));
  await p.evaluate(() => Promise.all([700, 800, 900].map((w) => document.fonts.load(w + ' 16px Nunito', 'Aąż'))));
  const d = await p.evaluate(szkice, [LISTA, STARE]);
  for (const k in d) fs.writeFileSync(dir.join(process.argv[2] || '.', k + '.png'), Buffer.from(d[k].split(',')[1], 'base64'));
  await b.close();
})();
