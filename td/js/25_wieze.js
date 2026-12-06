// Wieże biomu 1 (wg docs/ref_miasto_syren/wieze.webp): rysowane w kodzie, płasko, na złoto-lawendowym postumencie.
// Dane i liczby z docs/td_biom1_miasto_syren.md, punkt 3. Poziom 2 i 3 – więcej złota i większa perła.

const WIEZE_DANE = {
  harpun:  { nazwa: 'Harpunnica Nautilusa', koszt: 50, zasieg: 3.5, opis: 'celuje w wroga najdalej na trasie' },
  armatka: { nazwa: 'Perłowa Armatka',      koszt: 80, zasieg: 3,   opis: 'perła pęka i rani wszystkich w kręgu' },
  harfa:   { nazwa: 'Harfa Syren',          koszt: 60, zasieg: 2,   opis: 'melodia spowalnia wrogów o 35%' },
  ukwial:  { nazwa: 'Ukwiał Parzący',       koszt: 40, zasieg: 0.8, opis: 'parzy każdego na ulicy obok' },
  ferma:   { nazwa: 'Małżowa Ferma',        koszt: 70, zasieg: 0,   opis: 'po każdej fali daje perły' }
};
const KOSZT_ULEPSZ = [0.7, 1.2];   // poziom 2 = 70% ceny, poziom 3 = 120%
const ZWROT_SPRZEDAZ = 0.7;

// Postument: lawendowa płyta ze złotymi kropkami i muszelką, kremowy blat. (x, y) = środek pola.
function postument(c, x, y, poz) {
  elipsa(c, x + 2, y + 13, 24, 5.5, 'rgba(20,10,60,0.4)');
  c.fillStyle = '#8576D0'; rr(c, x - 22, y + 2, 44, 12, 6); c.fill();
  c.fillStyle = '#A99BE6'; rr(c, x - 22, y + 1, 44, 9, 5); c.fill();
  c.fillStyle = '#FFEFD6'; rr(c, x - 18, y - 5, 36, 9, 4); c.fill();
  c.fillStyle = '#FFF9EE'; c.fillRect(x - 15, y - 4.5, 30, 2);
  for (const k of [-15, 15]) kolo(c, x + k, y + 6, 1.8, KOL.zloto);
  muszelka(c, x, y + 8, 5, KOL.zloto);
  if (poz >= 2) { c.fillStyle = KOL.zloto; c.fillRect(x - 18, y + 2.5, 36, 1.6); }
  if (poz >= 3) { for (const k of [-8, 8]) kolo(c, x + k, y + 6, 1.6, '#FFF4DE'); }
}

function muszelka(c, x, y, r, kol) {   // mała muszla-wachlarz (ozdoba)
  c.fillStyle = kol; c.beginPath(); c.moveTo(x, y + r * 0.4);
  for (let k = 0; k <= 4; k++) { const a = Math.PI + k / 4 * Math.PI; c.arc(x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75, r * 0.35, a - 0.9, a + 0.9); }
  c.closePath(); c.fill();
}

// Rysuje wieżę na polu. kat – kierunek celowania (harpun), s – skala (ikonki w menu).
function rysujWieze(c, typ, x, y, poz, kat, s) {
  s = s || 1; poz = poz || 1;
  c.save(); c.translate(x, y); c.scale(s, s);
  postument(c, 0, 0, poz);
  WIEZA_RYS[typ](c, poz, kat || 0);
  c.restore();
}

const WIEZA_RYS = {
  harpun(c, poz, kat) {   // muszla nautilusa w pasy i złota kusza
    elipsa(c, -2, -6, 15, 5.5, '#2A86C4'); elipsa(c, -2, -7.5, 14, 4.5, '#3FA6DE');
    for (const k of [-9, -2, 5]) kolo(c, k, -5.5, 1.4, KOL.zloto);
    const sx = -5, sy = -20, R = 13 + (poz - 1) * 1.2;
    c.save(); c.beginPath(); c.arc(sx, sy, R, 0, Math.PI * 2); c.clip();
    c.fillStyle = '#FFE9DC'; c.fillRect(sx - R, sy - R, R * 2, R * 2);
    c.fillStyle = '#F08A6E';
    for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + 0.3; c.beginPath(); c.moveTo(sx + 3, sy + 1); c.arc(sx, sy, R, a, a + 0.42); c.closePath(); c.fill(); }
    c.restore();
    kolo(c, sx + 3, sy + 1.5, R * 0.48, '#FFE9DC'); kolo(c, sx + 4, sy + 2, R * 0.22, '#F6C9B5');
    // kusza – obraca się w stronę celu
    c.save(); c.translate(2, -19); c.rotate(kat);
    c.fillStyle = KOL.zloto; rr(c, 0, -1.8, 20, 3.6, 1.8); c.fill();
    c.strokeStyle = '#D9DCEB'; c.lineWidth = 2; c.beginPath(); c.arc(4, 0, 11, -1.1, 1.1); c.stroke();
    c.strokeStyle = KOL.zloto; c.lineWidth = 1; c.beginPath(); c.moveTo(4 + 11 * Math.cos(-1.1), 11 * Math.sin(-1.1)); c.lineTo(10, 0); c.lineTo(4 + 11 * Math.cos(1.1), 11 * Math.sin(1.1)); c.stroke();
    c.fillStyle = '#D9DCEB'; c.beginPath(); c.moveTo(25, 0); c.lineTo(19, -3.5); c.lineTo(19, 3.5); c.closePath(); c.fill();
    c.restore();
    kolo(c, 2, -19, 4.2, KOL.zloto); kolo(c, 2, -19, 2, '#1A1430');
    if (poz >= 3) kolo(c, sx, sy - R - 2, 2.6, '#FFF4DE');
  },
  armatka(c, poz) {      // otwarta ostryga z perłą
    c.fillStyle = '#B862B8'; c.beginPath(); c.moveTo(-16, -16);
    for (let k = 0; k <= 6; k++) { const a = Math.PI * 1.05 + k / 6 * Math.PI * 0.9; c.lineTo(Math.cos(a) * 16 - 1, -16 + Math.sin(a) * 18 - (k % 2) * 2); }
    c.closePath(); c.fill();
    c.fillStyle = '#FFE3C4'; c.lineWidth = 0; c.strokeStyle = '#FFE3C4'; c.lineWidth = 2.2; c.stroke();
    c.fillStyle = '#D888CC'; c.beginPath(); c.ellipse(-1, -16, 12, 10, 0, Math.PI, 0); c.fill();
    elipsa(c, 0, -8, 16, 5, KOL.zloto);
    c.fillStyle = '#C873C0'; c.beginPath(); c.ellipse(0, -10, 17, 8, 0, 0, Math.PI); c.fill();
    c.strokeStyle = '#FFE3C4'; c.lineWidth = 2; c.beginPath(); c.ellipse(0, -10, 17, 8, 0, 0.1, Math.PI - 0.1); c.stroke();
    elipsa(c, 0, -10.5, 15, 3.5, '#9F4FA6');
    kolo(c, -9, -14, 3.2, KOL.zloto);
    perla(c, 2, -15, 6.5 + (poz - 1) * 0.9);
    perla(c, 15, -25, 3.4); perla(c, 11, -18, 1.8);
  },
  harfa(c, poz) {        // złota harfa z koralami
    elipsa(c, 0, -6, 13, 5, '#7F6BD8'); elipsa(c, 0, -7.5, 12, 4, '#9886E6');
    rysujKoral(c, -13, -4, 3, 0.55, ['#F07FB4', '#F6A3CB']); rysujKoral(c, 13, -4, 5, 0.45, ['#F07FB4', '#F6A3CB']);
    c.strokeStyle = '#E4E6F2'; c.lineWidth = 1;
    for (let k = 0; k < 4 + (poz >= 2 ? 1 : 0); k++) { const x = -4 + k * 3; c.beginPath(); c.moveTo(x, -10); c.lineTo(x, -30 + k * 1.6); c.stroke(); }
    c.strokeStyle = KOL.zloto; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-7, -9); c.lineTo(-8, -32); c.quadraticCurveTo(0, -24, 9, -27); c.stroke();
    c.beginPath(); c.moveTo(-7, -9); c.lineTo(9, -9); c.stroke();
    c.lineCap = 'butt';
    kolo(c, -8, -33, 3.6, KOL.zloto); kolo(c, -8, -33, 1.6, '#D29A2E');
    kolo(c, 10, -27, 3.6, KOL.zloto); kolo(c, 10, -27, 1.6, '#D29A2E');
    kolo(c, 0, -9, 3, KOL.zloto);
    muszelka(c, 0, -3, 6, '#FFE3C4');
    if (poz >= 3) perla(c, -8, -38, 2.6);
  },
  ukwial(c, poz) {       // różowy ukwiał z perłą w środku
    c.fillStyle = '#F2A93B'; rr(c, -12, -9, 24, 7, 2.5); c.fill();
    c.lineCap = 'round';
    const ile = 9 + poz;
    for (const war of [0, 1]) for (let k = 0; k < ile; k++) {
      const a = Math.PI * (1.05 + k / (ile - 1) * 0.9) + (war ? 0.17 : 0), d = war ? 13 : 11;
      c.strokeStyle = war ? '#F06FB8' : '#A84AA0'; c.lineWidth = war ? 4.5 : 5;
      c.beginPath(); c.moveTo(0, -14); c.quadraticCurveTo(Math.cos(a) * d * 0.6, -14 + Math.sin(a) * d * 0.4, Math.cos(a) * d, -14 + Math.sin(a) * d * 0.85); c.stroke();
    }
    c.lineCap = 'butt';
    c.fillStyle = '#8E4FB8'; c.beginPath(); c.ellipse(0, -10, 11, 5, 0, Math.PI, 0); c.fill();
    kolo(c, 0, -15, 5, KOL.zloto); perla(c, 0, -15.5, 3.4);
  },
  ferma(c, poz) {        // koszyk z perłami, otwarta muszla, złote słupki
    c.fillStyle = '#6C66D9'; c.beginPath(); c.moveTo(-14, -12); c.quadraticCurveTo(-16, -34, 2, -34); c.quadraticCurveTo(10, -28, 6, -14); c.closePath(); c.fill();
    c.fillStyle = '#8A84E8'; c.beginPath(); c.moveTo(-10, -13); c.quadraticCurveTo(-11, -29, 1, -30); c.quadraticCurveTo(4, -25, 3, -14); c.closePath(); c.fill();
    elipsa(c, 0, -14, 14, 4, '#7C6CD8');
    for (let i = 0; i < 3 + (poz >= 2 ? 1 : 0); i++) perla(c, -8 + i * (16 / (2 + (poz >= 2 ? 1 : 0))), -16, 4.5);
    c.fillStyle = '#E7A93C'; c.beginPath(); c.moveTo(-14, -14); c.lineTo(14, -14); c.quadraticCurveTo(13, -4, 0, -3); c.quadraticCurveTo(-13, -4, -14, -14); c.fill();
    c.strokeStyle = '#C98A26'; c.lineWidth = 1;
    for (const k of [-8, -3, 2, 7]) { c.beginPath(); c.moveTo(k, -13); c.lineTo(k + 0.5, -4); c.stroke(); }
    c.beginPath(); c.moveTo(-13, -9); c.quadraticCurveTo(0, -6, 13, -9); c.stroke();
    for (const k of [-17, 17]) { c.fillStyle = KOL.zloto; c.fillRect(k - 1.5, -18, 3, 15); kolo(c, k, -19, 2.8, KOL.zloto); }
    c.strokeStyle = '#FFE3C4'; c.lineWidth = 1; c.beginPath(); c.moveTo(-17, -14); c.quadraticCurveTo(0, -9, 17, -14); c.stroke();
  }
};
