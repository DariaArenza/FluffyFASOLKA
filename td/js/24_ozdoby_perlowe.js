// Ozdoby wg docs/ref_miasto_syren/dekoracje_3.webp: brama z muszlą i perłami, łuk z bluszczem, kamienne posągi syren
// (z perłą / z trójzębem), latarnia na wysięgniku ze sztandarkiem, girlanda latarni, latarnia z kulą,
// małż na cokole, donica z koralami, kamienie z koralem, słupek z perłą.

const KAM = { jasny: '#F1EEFD', sr: '#D9D3F5', cien: '#B9B0E6', ciemny: '#9C92DB' };

// bluszcz: zwisająca gałązka z listkami
function bluszcz(c, x, y, dl, n) {
  for (let k = 0; k < dl; k += 4) {
    const xx = x + Math.sin(k * 0.35 + n) * 2;
    c.fillStyle = k % 8 ? '#3FAE9A' : '#2E8C83';
    c.beginPath(); c.ellipse(xx - 2.2, y + k, 2.4, 3.2, 0.5, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(xx + 2.2, y + k + 2, 2.4, 3.2, -0.5, 0, Math.PI * 2); c.fill();
  }
}

// słupek z kamienia (x – środek, y – dół)
function slup(c, x, y, w, h) {
  c.fillStyle = KAM.cien; rr(c, x - w / 2 - 3, y - 6, w + 6, 6, 2); c.fill();
  c.fillStyle = KAM.sr; c.fillRect(x - w / 2, y - h, w, h - 5);
  c.fillStyle = KAM.cien; c.fillRect(x + w / 2 - w * 0.3, y - h, w * 0.3, h - 5);
  c.fillStyle = KAM.jasny; c.fillRect(x - w / 2 + 1.5, y - h, 2, h - 5);
  c.fillStyle = KOL.zloto; c.fillRect(x - w / 2 - 1, y - h + 6, w + 2, 2.5);
  c.fillStyle = KAM.jasny; rr(c, x - w / 2 - 3, y - h - 4, w + 6, 5, 2); c.fill();
}

// otwarty małż z perłą (x – środek, y – dół)
function malzPerla(c, x, y, s) {
  c.fillStyle = '#E9A93A'; c.beginPath(); c.ellipse(x, y - 4 * s, 14 * s, 5 * s, 0, 0, Math.PI); c.fill();
  c.fillStyle = '#F7CF5E'; c.beginPath(); c.ellipse(x, y - 5 * s, 13 * s, 3 * s, 0, 0, Math.PI * 2); c.fill();
  muszlaWachlarz(c, x, y - 6 * s, 14 * s, ['#D9A3E8', '#F4CFF0']);
  perla(c, x, y - 9 * s, 5 * s);
}

// okrągła latarenka (x – środek, y – zaczep u góry)
function latarenka(c, x, y, r) {
  c.fillStyle = KOL.zloto; rr(c, x - r * 0.5, y, r, r * 0.45, 1.5); c.fill();
  const g = c.createRadialGradient(x - r * 0.3, y + r * 1.1, 0, x, y + r * 1.3, r);
  g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#FFE7A6');
  c.fillStyle = g; c.beginPath(); c.ellipse(x, y + r * 1.35, r * 0.85, r, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = KOL.zloto; c.beginPath(); c.moveTo(x - r * 0.35, y + r * 2.25); c.lineTo(x + r * 0.35, y + r * 2.25); c.lineTo(x, y + r * 2.8); c.fill();
}

// świecące punkty dekoracji (przesunięcia od dolnego środka) – dla rysujSwiatla
const SWIATLA_DEKO = {
  latarniaW: [[8, -57, 30]], latarniaWys: [[20, -57, 28]], latarniaKula: [[0, -82, 30]],
  girlanda: [[-28, -66, 18], [0, -60, 18], [28, -66, 18]], malzCokol: [[0, -42, 18]], slupekPerla: [[0, -30, 14]]
};

Object.assign(DEKO, {
  // brama-pergola: dwie pary kolumn, falisty gzyms, wielka muszla z perłą, girlandy pereł, fioletowe zasłony, bluszcz
  bramaPerel(c, x, y, n) {   // rysowana w skali 0,75, żeby nie zasłaniała ulicy
    c.save(); c.translate(x, y); c.scale(0.75, 0.75); x = 0; y = 0;
    cien(c, x, y, 60);
    for (const k of [-1, 1]) {
      c.fillStyle = KAM.cien; rr(c, x + k * 46 - 18, y - 9, 36, 9, 2); c.fill();
      c.fillStyle = KAM.jasny; rr(c, x + k * 46 - 16, y - 13, 32, 5, 2); c.fill();
      slup(c, x + k * 37, y - 12, 9, 72); slup(c, x + k * 55, y - 12, 9, 72);
    }
    // falisty gzyms
    c.fillStyle = KAM.sr; c.beginPath(); c.moveTo(x - 64, y - 84);
    c.quadraticCurveTo(x - 40, y - 100, x - 20, y - 92); c.quadraticCurveTo(x, y - 100, x + 20, y - 92); c.quadraticCurveTo(x + 40, y - 100, x + 64, y - 84);
    c.lineTo(x + 64, y - 76); c.quadraticCurveTo(x + 40, y - 90, x + 20, y - 83); c.quadraticCurveTo(x, y - 90, x - 20, y - 83); c.quadraticCurveTo(x - 40, y - 90, x - 64, y - 76); c.fill();
    c.strokeStyle = KAM.jasny; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 64, y - 84);
    c.quadraticCurveTo(x - 40, y - 100, x - 20, y - 92); c.quadraticCurveTo(x, y - 100, x + 20, y - 92); c.quadraticCurveTo(x + 40, y - 100, x + 64, y - 84); c.stroke();
    for (let k = -56; k <= 56; k += 14) perla(c, x + k, y - 86 - (Math.abs(k) < 30 ? 6 : 3), 2.6);
    // zasłony
    for (const k of [-1, 1]) {
      c.fillStyle = '#9A7BE0'; c.beginPath(); c.moveTo(x + k * 33, y - 82); c.quadraticCurveTo(x + k * 18, y - 70, x + k * 8, y - 80);
      c.quadraticCurveTo(x + k * 20, y - 60, x + k * 31, y - 40); c.lineTo(x + k * 35, y - 40); c.fill();
      c.fillStyle = '#B79BF0'; c.beginPath(); c.moveTo(x + k * 33, y - 82); c.quadraticCurveTo(x + k * 26, y - 62, x + k * 33, y - 42); c.lineTo(x + k * 35, y - 42); c.fill();
    }
    // girlandy pereł
    for (const [a, b, d] of [[-50, -8, 16], [8, 50, 16], [-28, 28, 22]])
      for (let t = 0; t <= 1.001; t += 0.1) perla(c, x + lerp(a, b, t), y - 82 + Math.sin(t * Math.PI) * d, 2);
    for (const k of [-14, 0, 14]) perla(c, x + k, y - 82 + 22 + (k ? -2 : 4), 2.8);
    // bluszcz z kolumn
    bluszcz(c, x - 62, y - 84, 40, n); bluszcz(c, x + 62, y - 84, 34, n + 2); bluszcz(c, x - 46, y - 88, 18, n + 4); bluszcz(c, x + 45, y - 88, 22, n + 1);
    // muszla w szczycie
    c.fillStyle = KOL.zloto; c.beginPath(); c.ellipse(x, y - 94, 12, 5, 0, 0, Math.PI); c.fill();
    muszlaWachlarz(c, x, y - 96, 20, ['#D9A3E8', '#F4CFF0']);
    perla(c, x, y - 99, 6);
    for (const k of [-1, 1]) perla(c, x + k * 23, y - 96, 3);
    c.restore();
  },
  // łuk z bluszczem i muszlą
  lukBluszcz(c, x, y, n) {
    cien(c, x, y, 34);
    slup(c, x - 22, y, 12, 64); slup(c, x + 22, y, 12, 64);
    c.strokeStyle = KAM.sr; c.lineWidth = 10; c.beginPath(); c.arc(x, y - 66, 22, Math.PI, 0); c.stroke();
    c.strokeStyle = KAM.jasny; c.lineWidth = 2.5; c.beginPath(); c.arc(x, y - 66, 26, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
    bluszcz(c, x - 26, y - 82, 36, n); bluszcz(c, x + 24, y - 84, 44, n + 3); bluszcz(c, x - 12, y - 90, 12, n + 1);
    muszlaWachlarz(c, x, y - 90, 11, ['#D9A3E8', '#F4CFF0']); perla(c, x, y - 92, 3.4);
  },
  // kamienny posąg syreny na skale i cokole; opt: 'perla' albo 'trojzab'
  posagKamien(c, x, y, n, opt) {
    cien(c, x, y, 20);
    c.fillStyle = KAM.cien; rr(c, x - 17, y - 7, 34, 7, 2); c.fill();
    c.fillStyle = KAM.sr; c.fillRect(x - 13, y - 28, 26, 22); c.fillStyle = KAM.cien; c.fillRect(x + 6, y - 28, 7, 22);
    c.fillStyle = KAM.cien; rr(c, x - 9, y - 24, 14, 14, 2); c.fill();
    muszlaGodlo(c, x - 2, y - 16.5, 0.42, KOL.zloto, '#C98A26');
    c.fillStyle = KAM.jasny; rr(c, x - 16, y - 32, 32, 5, 2); c.fill();
    c.fillStyle = KOL.zloto; c.fillRect(x - 13, y - 27, 26, 1.4);
    // skała pod syreną
    c.fillStyle = KAM.ciemny; c.beginPath(); c.moveTo(x - 12, y - 32); c.lineTo(x - 8, y - 42); c.lineTo(x + 2, y - 46); c.lineTo(x + 10, y - 40); c.lineTo(x + 13, y - 32); c.fill();
    c.fillStyle = KAM.cien; c.beginPath(); c.moveTo(x - 8, y - 42); c.lineTo(x + 2, y - 46); c.lineTo(x + 1, y - 36); c.fill();
    syrena(c, x + 5, y - 38, 1.1, 3, opt || 'perla');
  },
  // latarnia na słupie z wysięgnikiem, sztandarek pod wysięgnikiem
  latarniaWys(c, x, y) {
    cien(c, x - 8, y, 12);
    c.fillStyle = KAM.cien; rr(c, x - 18, y - 6, 18, 6, 2); c.fill();
    c.fillStyle = KAM.jasny; c.fillRect(x - 14, y - 22, 10, 17); c.fillStyle = KAM.sr; c.fillRect(x - 8, y - 22, 4, 17);
    c.fillStyle = KOL.zloto; c.fillRect(x - 11, y - 92, 4, 72); c.fillStyle = KOL.zlotoCiemne; c.fillRect(x - 8, y - 92, 1.5, 72);
    c.fillRect(x - 9, y - 88, 34, 3); c.strokeStyle = KOL.zloto; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 7, y - 76); c.quadraticCurveTo(x + 2, y - 78, x + 6, y - 86); c.stroke();
    kolo(c, x - 9, y - 95, 3.5, KOL.zloto); kolo(c, x + 25, y - 86.5, 2.2, KOL.zloto);
    sztandarWiszacy(c, x + 3, y - 82, 10, 26, 'trojzab');
    c.strokeStyle = KOL.zlotoCiemne; c.lineWidth = 1; c.beginPath(); c.moveTo(x + 20, y - 85); c.lineTo(x + 20, y - 80); c.stroke();
    latarniaWisz(c, x + 20, y - 80);
  },
  // dwa słupy z perłami i lina z trzema okrągłymi latarenkami
  girlanda(c, x, y) {
    cien(c, x, y, 46);
    slup(c, x - 42, y, 8, 74); slup(c, x + 42, y, 8, 74);
    perla(c, x - 42, y - 84, 5); perla(c, x + 42, y - 84, 5);
    c.strokeStyle = '#E9D9F7'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x - 40, y - 76); c.quadraticCurveTo(x, y - 60, x + 40, y - 76); c.stroke();
    for (let t = 0.05; t < 1; t += 0.1) perla(c, x - 40 + 80 * t, y - 76 + Math.sin(t * Math.PI) * 8, 1.3);
    for (const [k, dy] of [[-28, -73], [0, -68], [28, -73]]) latarenka(c, x + k, dy + y, 7);
  },
  // wysoka latarnia z wielką kulą
  latarniaKula(c, x, y) {
    cien(c, x, y, 12);
    c.fillStyle = KAM.cien; rr(c, x - 11, y - 6, 22, 6, 2); c.fill();
    c.fillStyle = KAM.jasny; c.beginPath(); c.moveTo(x - 8, y - 6); c.lineTo(x - 4, y - 24); c.lineTo(x + 4, y - 24); c.lineTo(x + 8, y - 6); c.fill();
    c.fillStyle = KOL.zloto; c.fillRect(x - 2, y - 72, 4, 50); c.fillStyle = KOL.zlotoCiemne; c.fillRect(x + 0.5, y - 72, 1.5, 50);
    c.fillStyle = KOL.zloto; rr(c, x - 6, y - 48, 12, 4, 2); c.fill();
    c.beginPath(); c.moveTo(x - 9, y - 70); c.lineTo(x + 9, y - 70); c.lineTo(x + 5, y - 74); c.lineTo(x - 5, y - 74); c.fill();
    const g = c.createRadialGradient(x - 3, y - 86, 1, x, y - 82, 12);
    g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#FFE3A0');
    c.fillStyle = g; c.beginPath(); c.arc(x, y - 83, 11, 0, Math.PI * 2); c.fill();
    c.fillStyle = KOL.zloto; c.beginPath(); c.moveTo(x - 7, y - 92); c.quadraticCurveTo(x, y - 100, x + 7, y - 92); c.fill();
    c.fillRect(x - 1, y - 103, 2, 8); kolo(c, x, y - 104, 2.2, KOL.zloto);
  },
  // małż z perłą na kamiennym cokole
  malzCokol(c, x, y) {
    cien(c, x, y, 16);
    c.fillStyle = KAM.cien; rr(c, x - 15, y - 6, 30, 6, 2); c.fill();
    c.fillStyle = KAM.sr; c.fillRect(x - 12, y - 26, 24, 21); c.fillStyle = KAM.cien; c.fillRect(x + 6, y - 26, 6, 21);
    c.fillStyle = '#C3BBEE'; rr(c, x - 9, y - 22, 14, 13, 2); c.fill();
    c.fillStyle = KAM.jasny; rr(c, x - 15, y - 30, 30, 5, 2); c.fill();
    malzPerla(c, x, y - 30, 1.05);
  },
  // podłużna donica z koralami, muszlą i kelpem
  donica(c, x, y, n) {
    cien(c, x, y, 32);
    rysujKoral(c, x - 16, y - 20, n, 0.95, ['#D58BEA', '#F0C2FA']);
    rysujKoral(c, x + 14, y - 20, n + 2, 0.8, ['#F37DB5', '#FFB3D6']);
    c.fillStyle = '#47B596'; for (const k of [-4, 0, 4]) { c.beginPath(); c.ellipse(x + k + 2, y - 26 - Math.abs(k), 2.4, 8, k * 0.08, 0, Math.PI * 2); c.fill(); }
    muszlaWachlarz(c, x - 2, y - 20, 8, ['#D9A3E8', '#F4CFF0']); perla(c, x - 2, y - 21, 2.6);
    c.fillStyle = KAM.sr; c.fillRect(x - 30, y - 20, 60, 15); c.fillStyle = KAM.cien; c.fillRect(x + 20, y - 20, 10, 15);
    c.fillStyle = '#C3BBEE'; rr(c, x - 22, y - 16, 36, 8, 2); c.fill();
    muszlaGodlo(c, x - 4, y - 12, 0.3, KOL.zloto, '#C98A26');
    c.fillStyle = KAM.jasny; rr(c, x - 32, y - 23, 64, 4.5, 2); c.fill();
    c.fillStyle = KAM.cien; rr(c, x - 31, y - 6, 62, 6, 2); c.fill();
  },
  // fioletowe kamienie z koralem
  kamienKoral(c, x, y, n) {
    rysujKoral(c, x + 2, y - 10, n, 0.9, losZ(n) > 0.5 ? ['#F37DB5', '#FFB3D6'] : ['#B07CE8', '#D6B6FF']);
    elipsa(c, x - 6, y - 6, 10, 7, '#6E5BC4'); elipsa(c, x + 7, y - 4, 8, 5, '#5A49AE');
    elipsa(c, x - 8, y - 9, 5, 3, '#8C79DA');
  },
  // niski słupek z perłą
  slupekPerla(c, x, y) {
    cien(c, x, y, 9);
    slup(c, x, y, 10, 22);
    c.fillStyle = KOL.zloto; c.beginPath(); c.ellipse(x, y - 27, 5, 2.5, 0, 0, Math.PI); c.fill();
    perla(c, x, y - 31, 5);
  }
});
