// Szkice sześciu połączeń nowych wież lodu, powietrza i gromu Little Bean Defense (przyjęte 25.12.2026, w grze od lbd-0.9.109: 24r i 28zh). To NIE jest kod gry.
// Użycie: node docs/narzedzia/lbd_szkice_laczenia3.js folder   → laczenia3.png. Role: LISTA (opis w docs/td/wieze.md, „Łączenie wież”).
const { chromium } = require('playwright'), fs = require('fs'), dir = require('path');
const LISTA = [
  ['lawina', 'Śnieżna lawina', ['kul', 'gal', 'blw'], 'pod', 'Wielka śnieżka toczy się drogą naprzeciw', 'stworom i rośnie po każdym trafionym.'],
  ['zimowa', 'Zimowa altana', ['kul', 'gal', 'blw'], 'alt', 'Wieże obok strzelają szybciej,', 'a ich trafienia oszraniają i spowalniają.'],
  ['balon', 'Gwiezdny balon', ['ste', 'dzw'], 'kry', 'Leci za najsilniejszym stworem po całej', 'mapie i strzela kryształem. Na bossy.'],
  ['karuzela', 'Grająca karuzela', ['ste', 'dzw'], 'alt', 'Przyspiesza wieże obok. Im większy', 'tłum w kręgu, tym szybciej się kręci.'],
  ['plazma', 'Kula plazmowa', ['mag', 'slo', 'cew'], 'kry', 'Trzyma kilka stworów na nitkach prądu.', 'Im dłużej trzyma, tym mocniej rani.'],
  ['latawiec', 'Burzowy latawiec', ['mag', 'slo', 'cew'], 'pod', 'Ściąga stwory z kręgu do tyłu, w jedną', 'gromadę, i uderza w nią piorunem.'],
];
function szkice(LISTA) {
  const F = (c) => (ctx.fillStyle = c),
    R = (x, y, w, h, r, c) => (F(c), rr(x, y, w, h, r), ctx.fill()),
    C = (x, y, r, c) => (F(c), circ(x, y, r)),
    E = (x, y, a, b, c) => (F(c), ell(x, y, a, b)),
    D = (c, d) => { F(c); ctx.fill(new Path2D(d)); },
    L = (c, w, d) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = 'round'; ctx.stroke(new Path2D(d)); ctx.lineCap = 'butt'; ctx.lineJoin = 'miter'; },
    W = (d, f) => { ctx.save(); ctx.clip(new Path2D(d)); f(); ctx.restore(); },
    G = '#F4C74F', GD = '#D9A531', GL = '#FFE9A8';
  const platek = (x, y, s, c = '#FFFFFF', w = 0.35) => { for (let i = 0; i < 3; i++) { const a = (i * Math.PI) / 3 + 0.5; L(c, w * s, `M${x - s * Math.cos(a)} ${y - s * Math.sin(a)}L${x + s * Math.cos(a)} ${y + s * Math.sin(a)}`); } };
  const blysk = (x, y, s, c = '#FFC928') => D(c, `M${x + 1.5 * s} ${y - 6 * s}L${x - 3 * s} ${y + 0.8 * s}L${x - 0.4 * s} ${y + 0.8 * s}L${x - 1.6 * s} ${y + 6 * s}L${x + 3 * s} ${y - 1.4 * s}L${x + 0.3 * s} ${y - 1.4 * s}Z`);
  const krysz = (x, y, w, h) => { D('#2F9FD8', `M${x} ${y - h}L${x + w} ${y - h * 0.3}L${x} ${y + h}L${x - w} ${y - h * 0.3}Z`); D('#8FE0FA', `M${x} ${y - h}L${x} ${y + h}L${x - w} ${y - h * 0.3}Z`); D('#E6FAFF', `M${x} ${y - h}L${x - w} ${y - h * 0.3}L${x - w * 0.25} ${y - h * 0.15}Z`); };
  const snieg = (x, y, r) => { C(x, y, r, '#9CC6E2'); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.clip(); C(x - r * 0.2, y - r * 0.18, r, '#DCEEF9'); C(x - r * 0.38, y - r * 0.36, r * 0.78, '#FFFFFF'); ctx.restore(); };
  // schodkowa płyta: barwa jasna, zwykła, ciemna
  const plyta = (a, b, c, w = 13) => { E(0, 0.8, w, 4.4, c); R(-w, -2.6, 2 * w, 3.4, 0, c); W(`M${-w} -3L${w * 0.35} -3L${w * 0.35} 6L${-w} 6Z`, () => { E(0, 0.8, w, 4.4, b); R(-w, -2.6, 2 * w, 3.4, 0, b); }); E(0, -2.6, w, 4.2, b); E(-0.8, -3, w - 1.8, 3.2, a); };
  const T_ = {
    // ośnieżony stok, na nim wielka śnieżka; z tyłu szmaragdowa tuba Podmuchu
    lawina() {
      plyta('#E9F5FC', '#C2DDF0', '#8FB6D6', 15);
      D('#178066', 'M9 -30L22 -41C26 -37 27 -29 24 -24L11 -23Z'); D('#35B08D', 'M9 -30L22 -41C23.4 -39.6 24.4 -37.4 25 -35L10 -27Z'); D('#8CE3C6', 'M9 -30L22 -41L23.2 -39.4L9.4 -28.6Z');
      ctx.save(); ctx.translate(23.6, -32.6); ctx.rotate(-0.14); E(0, 0, 3.4, 9, GD); E(-0.4, 0, 2.6, 7.8, G); E(0.2, 0, 1.7, 5.8, '#0F5F4C'); ctx.restore();
      D('#8FB6D6', 'M-15 -3C-9 -7 -3 -13 1 -21C4 -26 11 -27 13 -22L15 -3C8 1 -8 1 -15 -3'); D('#D3E8F6', 'M-15 -3C-9 -7 -3 -13 1 -21C3 -25 7 -26 9 -25C6 -18 6 -8 8 -0.6C0 0.6 -9 0 -15 -3'); D('#FFFFFF', 'M-14 -3.4C-8 -7 -2 -13 1.6 -21C2.6 -23 4 -24.4 6 -24.6C2 -18 -1 -9 -7 -2.6C-10 -2.4 -12 -2.8 -14 -3.4');
      D('#1F8A5C', 'M9.4 -6L15.4 -6L12.4 -18Z M8.4 -3L16.4 -3L12.4 -12Z'); D('#4CC58A', 'M8.4 -3L12.4 -3L12.4 -12Z M9.4 -8L12.4 -8L12.4 -18Z'); D('#FFFFFF', 'M11 -13.6L12.4 -18L13.8 -13.6C13 -12.8 11.8 -12.8 11 -13.6');
      snieg(-3.6, -27, 11.4); L('#B9D8EC', 1.1, 'M-10.4 -23C-8 -18.6 -2 -17.4 2 -20.4'); L('#CFE4F2', 0.9, 'M-4 -33C0.6 -33.6 3.4 -30.4 3 -26.6');
      snieg(-18.6, -6, 3.4); snieg(-22.4, -1.6, 2); snieg(-13.6, -14.4, 1.7); platek(-18, -36, 2.6); platek(8, -44, 2.2); platek(-21, -21, 1.8);
      L('#FFFFFF', 1.2, 'M-16.6 -31L-20.4 -29M-15.6 -25.6L-18.6 -23.2');
    },
    // morelowe kolumny, lodowa kopuła pod śniegiem, sople i płatek zamiast dzwonka
    zimowa() {
      plyta('#FFF3E4', '#F6CFA6', '#CF9560', 15); E(-0.6, -3.4, 10, 2.2, '#DDF2FC');
      for (const x of [-4.6, 5]) (R(x - 1.3, -25, 2.6, 20, 0.6, '#C97C45'), R(x - 1.3, -25, 1.3, 20, 0.6, '#E9A56C'));
      for (const x of [-11, 11]) { R(x - 2, -26, 4, 23, 0.8, '#D9864A'); R(x - 2, -26, 2.6, 23, 0.8, '#F7B27A'); R(x - 1.7, -26, 1, 23, 0.5, '#FFD9B4'); R(x - 2.8, -5, 5.6, 2.4, 1, '#FFFFFF'); R(x - 2.8, -26.6, 5.6, 2.2, 1, '#FFFFFF'); }
      L('#C79A3A', 0.8, 'M0 -26L0 -20'); platek(0, -16.4, 4.6, '#2F9FD8', 0.42); platek(0, -16.4, 4.2, '#D9F6FF', 0.22); C(0, -16.4, 1, '#FFFFFF');
      const k = 'M-15 -27C-14 -38 -6 -43 0 -45C6 -43 14 -38 15 -27Z'; D('#3D9FCB', k); W(k, () => { D('#7FD0EE', 'M-16 -26L-14 -46L3 -46C6 -38 6 -32 5 -26Z'); D('#B9ECFB', 'M-16 -26L-14 -46L-3 -46C-7 -38 -8 -32 -8.4 -26Z'); });
      E(0, -27, 15.6, 2.8, '#2F86B0'); E(-0.4, -27.8, 15.2, 2.3, '#DDF2FC');
      D('#C3DFF0', 'M-10.6 -36.6C-9 -34 -7.6 -36 -6 -33.4C-4 -30.8 -2 -35 0.4 -33.8C3 -32.4 4 -35.4 6 -34.4C8 -33.4 9.4 -35 10.8 -36.4C8 -41.4 4 -44 0 -45.6C-4 -44 -8 -41.4 -10.6 -36.6'); D('#FFFFFF', 'M-10.6 -36.8C-9 -34.8 -7.6 -36.6 -6 -34.4C-4 -32 -2 -36 0.4 -34.8C2 -34 3 -36.4 4.6 -36C5 -40 3 -43.6 0 -45.6C-4 -44 -8 -41.4 -10.6 -36.8');
      for (const [x, h] of [[-13, 5], [-9, 3.4], [-5.4, 4.6], [4.6, 3.6], [8.6, 5], [12.8, 3.6]]) (D('#8FD6F2', `M${x - 1.2} -26L${x + 1.2} -26L${x} ${-26 + h}Z`), D('#F2FCFF', `M${x - 1.2} -26L${x} -26L${x} ${-26 + h}Z`));
      C(0, -47.4, 2.6, GD); C(-0.5, -47.9, 1.8, GL);
      platek(-21, -34, 2.6); platek(21, -38, 2.4); platek(20.4, -17, 1.8); platek(-20, -14, 1.7); snieg(17, -3, 2.8); snieg(20.6, -0.6, 1.8);
    },
    // balon w pasy, pod koszem kryształ; na kręgu zostaje maszt z gwiazdą
    balon() {
      plyta('#FFE2D2', '#F29A74', '#BE5F3E', 11); L('#8C6A3A', 0.8, 'M-7.4 -4C-11 -10 -7 -15 -4.6 -20');
      ctx.save(); ctx.translate(0.6, 1);
      R(7, -13, 1.8, 11, 0.6, '#A8683A'); D(G, 'M8.4 -18.6L9.7 -15.8L12.8 -15.5L10.5 -13.4L11.2 -10.4L8.4 -12L5.6 -10.4L6.3 -13.4L4 -15.5L7.1 -15.8Z'); D(GL, 'M8.4 -18.6L8.4 -12L5.6 -10.4L6.3 -13.4L4 -15.5L7.1 -15.8Z'); ctx.restore();
      const k = 'M0 -58C-12 -58 -18 -50 -17 -42C-16 -34 -7 -30 -4.6 -26L4.6 -26C7 -30 16 -34 17 -42C18 -50 12 -58 0 -58'; D('#1E9C9A', k);
      W(k, () => { for (const [d, c] of [['M-20 -60L-9 -60Q-17 -44 -5 -26L-20 -26Z', '#5FD8CB'], ['M-9 -60Q-17 -44 -5 -26L-1.8 -26Q-8 -44 -4 -60Z', '#FFF6E2'], ['M-4 -60Q-8 -44 -1.8 -26L1.8 -26Q8 -44 4 -60Z', '#2FBFB4'], ['M4 -60Q8 -44 1.8 -26L5 -26Q17 -44 9 -60Z', '#F3DDB4']]) D(c, d); E(-9, -50, 3, 5, 'rgba(255,255,255,.55)'); });
      for (const [x, y, s] of [[0, -44, 1.15]]) D(G, `M${x} ${y - 5 * s}L${x + 1.5 * s} ${y - 1.6 * s}L${x + 5 * s} ${y - 1.4 * s}L${x + 2.3 * s} ${y + 1 * s}L${x + 3.1 * s} ${y + 4.4 * s}L${x} ${y + 2.6 * s}L${x - 3.1 * s} ${y + 4.4 * s}L${x - 2.3 * s} ${y + 1 * s}L${x - 5 * s} ${y - 1.4 * s}L${x - 1.5 * s} ${y - 1.6 * s}Z`);
      R(-5.2, -27, 10.4, 1.8, 0.8, G); L('#8C6A3A', 0.7, 'M-4 -25.4L-3.8 -22M4 -25.4L3.8 -22'); D('#A8683A', 'M-5 -22.4L5 -22.4L4 -17L-4 -17Z'); D('#D99A5E', 'M-5 -22.4L1.6 -22.4L1.2 -17L-4 -17Z'); R(-5.8, -23.2, 11.6, 1.7, 0.8, '#FFE07A');
      krysz(0, -11.6, 3.4, 5.4); L('#FFFFFF', 3, 'M-5.4 -10.4L-24 -2'); L('#4FB4EE', 1.6, 'M-5.4 -10.4L-24 -2'); platek(-25.6, -1.2, 3.4);
      for (const [x, y, r] of [[-20, -30, 1.2], [21, -34, 1.3], [-14, -22, 0.9], [19, -54, 1]]) C(x, y, r, '#FFFFFF');
    },
    // karuzela: pasiasty dach, złote drążki, koniki i dzwonki pod okapem
    karuzela() {
      plyta('#D6F7EA', '#6FCFB2', '#2F8F78', 17); for (let i = -3; i <= 3; i++) C(i * 4.8, 1.8 - 0.14 * i * i, 1, i % 2 ? G : '#FFF6E2');
      R(-3, -28, 6, 24, 1, '#E8AE66'); R(-3, -28, 3.6, 24, 1, '#FFF1D2'); for (const y of [-22, -14]) R(-3, y, 6, 2, 0.4, '#F2647F');
      const kon = (x, y, s, c, cl, g) => { L(GD, 1.3, `M${x} -28L${x} -4`); L(GL, 0.5, `M${x - 0.3} -28L${x - 0.3} -4`); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
        L(c, 1.7, 'M-3.4 1.6L-5.4 5.2M-1.8 2.4L-2 6M3 2L5.4 4.6M2 2.4L2.2 6'); E(0, 0, 5.2, 3, c); E(-0.4, -0.8, 4.4, 2, cl); D(c, 'M2 -0.6L4.6 -7.4L8.8 -4.6L8.2 -3L6 -3.6L4.8 1Z'); D(cl, 'M2.4 -1L4.8 -7L8 -5L6 -4.6L4 -0.4Z'); L(g, 1.5, 'M4.2 -7.4Q2 -5 1.8 -1.8'); L(g, 1.7, 'M-5 -0.8Q-8 0 -7.4 3.6'); R(-2, -3.4, 3.4, 2.4, 0.8, g); C(6.4, -5, 0.5, '#3B3060'); ctx.restore(); };
      kon(-10.6, -14.6, 0.95, '#E3C9A0', '#FFFBF0', '#F2647F'); kon(9.4, -11, 0.95, '#C98648', '#F2B878', '#2FA68C');
      const k = 'M0 -47C-4 -41 -12 -36 -19 -33L-19 -28.6L19 -28.6L19 -33C12 -36 4 -41 0 -47'; D('#D9493F', k); W(k, () => { D('#F26A5E', 'M-20 -28L-20 -48L4 -48L4 -28Z'); for (const [a, b] of [[-15.6, -10.6], [-5, 0], [5.4, 10.4], [15.4, 19]]) D('#FFF6E2', `M0 -47.4L${a} -32L${a} -28L${b} -28L${b} -32Z`); });
      for (let i = -3; i <= 3; i++) (C(i * 5.6, -28.4, 2.8, i % 2 ? '#FFF6E2' : '#E0564B')); R(-19.4, -31.4, 38.8, 2.4, 1.1, G); R(6, -31.4, 13.4, 2.4, 1.1, GD);
      L('#8C6A3A', 0.8, 'M0 -46L0 -53'); D('#2FA68C', 'M0.3 -53L8 -51L0.3 -48.6Z'); C(0, -53.4, 1.4, GL);
      const nuta = (x, y, s) => { L('#FFFFFF', 1.2 * s, `M${x + 1.6 * s} ${y}L${x + 1.6 * s} ${y - 6 * s}L${x + 4.4 * s} ${y - 4.6 * s}`); E(x, y, 2 * s, 1.5 * s, '#FFFFFF'); }; nuta(-22, -39, 1); nuta(18.6, -42, 0.9); nuta(21, -18, 0.8);
    },
    // szklana kula z kryształem w środku; nitki prądu wychodzą też na zewnątrz
    plazma() {
      plyta('#FFD6DE', '#F0708C', '#B23F5E', 13); D('#B23F5E', 'M-8 -4L-5 -13L5 -13L8 -4Z'); D('#F0708C', 'M-8 -4L-5 -13L1.6 -13L2.6 -3Q-4 -2.4 -8 -4'); D('#FFB3C2', 'M-8 -4L-5 -13L-2.6 -13L-4.4 -3.2Z'); E(0, -13.6, 8, 2.6, GD); E(-0.4, -14.2, 7.4, 2, G);
      C(0, -29.6, 15.4, '#B9E4F6'); C(0, -29.6, 14.2, '#1F4F86'); C(-1.4, -31, 11.6, '#2C6BAB'); C(-2, -31, 7.4, '#3F8CCB');
      const nit = ['M0 -30Q-6 -33 -7 -38T-10.6 -39', 'M0 -30Q5 -35 4 -39T7.4 -41.6', 'M0 -30Q7 -29 9 -25T13.6 -26', 'M0 -30Q-5 -25 -9 -26T-13 -23', 'M0 -30Q2 -23 -1 -20T0 -16']; for (const d of nit) L('rgba(150,230,255,.45)', 3, d); for (const d of nit) L('#FFF0A0', 1.1, d);
      krysz(0, -29.6, 4, 7); ctx.save(); ctx.translate(-7.4, -38.4); ctx.rotate(-0.75); E(0, 0, 4.4, 1.9, 'rgba(255,255,255,.85)'); ctx.restore(); L('rgba(255,255,255,.6)', 1, 'M11.6 -23.4C10 -20 7.4 -17.8 4.6 -16.8');
      for (const d of ['M14.6 -34L18.4 -36L19.4 -31.4L24.6 -33', 'M-14.6 -27L-18 -24.6L-19.4 -28.4L-25 -25', 'M9 -42.4L12.6 -44.4L13 -48.4L18 -49.6']) (L('#FFFFFF', 2.8, d), L('#FFC928', 1.4, d)); C(25, -33, 1.7, '#FFF6C4'); C(-25.4, -25, 1.7, '#FFF6C4'); C(18.4, -49.8, 1.6, '#FFF6C4');
    },
    // latawiec na sznurku z kołowrotka, pod nim chmurka z piorunem
    latawiec() {
      plyta('#FFF0B8', '#F2C443', '#B98A1C', 13);
      for (const s of [-1, 1]) (D(s < 0 ? '#C98648' : '#8A4F2C', `M${s * 9.6} -2.6L${s * 6} -16L${s * 8.6} -16L${s * 12.6} -2.6Z`)); R(-7.4, -16, 14.8, 9.4, 2, '#1F7A8C'); R(-7.4, -16, 9.6, 9.4, 2, '#45B5C4'); for (const x of [-4.6, -1.6, 1.4, 4.4]) R(x, -16, 1.1, 9.4, 0.4, '#D9F6F4'); R(-9.6, -17, 2.6, 11.4, 1.1, '#F7B27A'); R(7, -17, 2.6, 11.4, 1.1, '#C97C45'); L('#8C6A3A', 1.4, 'M9.6 -11L13.4 -11L13.4 -14.4'); C(13.4, -15, 1.5, '#E2483D');
      L('#FFFFFF', 0.9, 'M0 -16C-6 -24 6 -28 3 -40');
      for (const [x, y, r] of [[-17, -29, 5], [-9.4, -28, 5], [-13.6, -33.4, 5.8]]) C(x, y + 1.2, r, '#33507F'); for (const [x, y, r] of [[-17, -29.6, 4.6], [-9.6, -28.6, 4.5], [-13.6, -34, 5.4]]) C(x, y, r, '#6286BC'); C(-15.4, -36, 3, '#A9C4E6'); C(-18.8, -31, 2.2, '#A9C4E6'); blysk(-13, -18.6, 1.35, '#FFF6C4'); blysk(-13, -18.6, 1.08);
      ctx.save(); ctx.translate(7, -46); ctx.rotate(0.42);
      D('#E2483D', 'M0 -14L10 -2L0 14L-10 -2Z'); D('#FF7F6A', 'M0 -14L0 14L-10 -2Z'); D('#FFC93C', 'M0 -14L10 -2L0 -2Z'); D('#FFE58A', 'M0 -14L0 -2L-10 -2Z'); L('#8A4F2C', 0.8, 'M0 -14L0 14M-10 -2L10 -2'); blysk(0, -1.4, 0.95, '#FFFFFF');
      L('#FFFFFF', 0.9, 'M0 14Q6 18 2 22T5 29'); for (const [x, y, c] of [[3.6, 17.6, '#45B5C4'], [2.6, 22.4, '#FFC93C'], [4.6, 27.6, '#FF7F6A']]) D(c, `M${x} ${y}L${x - 3} ${y - 2}L${x - 3} ${y + 2}Z M${x} ${y}L${x + 3} ${y - 2}L${x + 3} ${y + 2}Z`);
      ctx.restore();
      L('#FFFFFF', 1.1, 'M20 -20L15.6 -18.4M22 -14L17.6 -14');
    },
  };
  const krag = (x, y, s, f) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); E(0, 2, 23, 10, '#A89BD0'); E(0, 0, 23, 10, '#EDE7FA'); E(0, 0, 18, 7.4, '#D9CFF0'); f(); ctx.restore(); };
  const old = ctx; CALM = true; TD.mode = 'build';
  const WX = 760, HY = 1190, cv = document.createElement('canvas'); cv.width = WX * 2; cv.height = HY * 2; ctx = cv.getContext('2d'); ctx.scale(2, 2);
  const txt = (s, x, y, f, w = 800, al = 'center', c = '#4A3F73') => { F(c); ctx.font = `${w} ${f}px Nunito`; ctx.textAlign = al; ctx.fillText(s, x, y); };
  F('#FFF9EE'); ctx.fillRect(0, 0, WX, HY);
  LISTA.forEach(([k, n, zr, z2, a, b], i) => {
    const x = 20 + 365 * (i % 2), y = 20 + 388 * (i >> 1);
    R(x, y, 355, 374, 18, '#FFFFFF'); R(x + 8, y + 8, 339, 216, 14, '#B9DDA0');
    krag(x + 177, y + 192, 2.75, () => (ctx.scale(1.08, 1.08), T_[k]()));
    // z czego powstaje: któraś z wież żywiołu + druga wieża
    const m = 44, sz = (zr.length + 1) * m + 26; let q = x + 177 - sz / 2 + m / 2;
    R(x + 177 - sz / 2 - 6, y + 232, sz + 12, 50, 12, '#F1ECFA');
    const mini = (w) => { ctx.save(); ctx.translate(q, y + 276); ctx.scale(0.72, 0.72); SKY_TW[w](0, 0, 0, 0, 0, { aim: 0 }); ctx.restore(); };
    zr.forEach((w, j) => { mini(w); if (j < zr.length - 1) txt('/', q + m / 2, y + 264, 15, 700, 'center', '#A89BD0'); q += m; });
    txt('+', q - m / 2 + 13, y + 266, 22, 900); q += 26; mini(z2);
    txt(n, x + 177, y + 310, 21, 900); txt(a, x + 177, y + 334, 15.5, 700); txt(b, x + 177, y + 354, 15.5, 700);
  });
  ctx = old;
  return cv.toDataURL('image/png');
}
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.goto('file://' + dir.join(__dirname, '../../td/index.html'));
  await p.evaluate(() => Promise.all([700, 800, 900].map((w) => document.fonts.load(w + ' 16px Nunito', 'Aąż'))));
  fs.writeFileSync(dir.join(process.argv[2] || '.', 'laczenia3.png'), Buffer.from((await p.evaluate(szkice, LISTA)).split(',')[1], 'base64'));
  await b.close();
})();
