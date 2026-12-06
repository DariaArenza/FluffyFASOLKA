// Dekoracje (jak na referencji: altany z posągami syren, domy z kopułami, targ, latarnie, korale, małże,
// rozgwiazdy, sztandary z trójzębem), pałac z Konchą, brama wejścia, ciemny pierwszy plan i Fasolka
// (ta sama myszka co w grze Fasolka – bez zmian w wyglądzie). Płasko, bez grubych konturów.

function rysujDekoracjeWarstwa(c, M) {
  rysujPalac(c, M);
  const lista = M.dane.dekoracje.map((d, i) => {
    const r = DEKO_ROZMIAR[d[0]];
    return { r: d[0], x: (d[1] + 0.5 + (r[0] % 2 ? 0 : 0.5)) * T, y: (d[2] + 1) * T - 4, i };
  });
  lista.sort((a, b) => a.y - b.y);
  for (const d of lista) { const f = DEKO[d.r]; if (f) f(c, d.x, d.y, d.i); }
}

function cien(c, x, y, rx) { elipsa(c, x, y + 1, rx, rx * 0.28, 'rgba(20,10,60,0.38)'); }

function kopula(c, x, y, rx, ry) {
  const g = c.createLinearGradient(x - rx, 0, x + rx, 0);
  g.addColorStop(0, '#8FD0F2'); g.addColorStop(0.5, '#5AA8E0'); g.addColorStop(1, '#3A72BE');
  c.fillStyle = g; c.beginPath(); c.ellipse(x, y, rx, ry, 0, Math.PI, 0); c.fill();
  c.strokeStyle = 'rgba(40,80,160,0.4)'; c.lineWidth = 1;
  for (const k of [-0.5, 0, 0.5]) { c.beginPath(); c.ellipse(x, y, rx * Math.abs(k) + 0.1, ry, 0, Math.PI, 0); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,0.3)'; c.beginPath(); c.ellipse(x - rx * 0.4, y - ry * 0.55, rx * 0.15, ry * 0.3, -0.5, 0, Math.PI * 2); c.fill();
  c.fillStyle = KOL.zloto; rr(c, x - rx - 2, y - 2, rx * 2 + 4, 4, 2); c.fill();
  c.fillRect(x - 1.5, y - ry - 9, 3, 10); kolo(c, x, y - ry - 10, 3.2, KOL.zloto);
}

// sylwetka syreny (posąg): lawendowy tułów, turkusowy ogon
function syrena(c, x, y, s, kolOgon, kolCialo) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = kolOgon;
  c.beginPath(); c.moveTo(-6, -22); c.quadraticCurveTo(-10, -6, 2, 0); c.quadraticCurveTo(10, 2, 14, -4);
  c.lineTo(20, -10); c.lineTo(16, 0); c.lineTo(22, 4); c.lineTo(12, 4); c.quadraticCurveTo(-2, 8, -10, -4); c.quadraticCurveTo(-14, -14, -8, -22); c.fill();
  c.fillStyle = kolCialo;
  rr(c, -8, -40, 12, 20, 6); c.fill();
  kolo(c, -2, -46, 6, kolCialo);
  c.beginPath(); c.moveTo(-8, -50); c.quadraticCurveTo(-18, -40, -12, -26); c.lineTo(-6, -30); c.quadraticCurveTo(-10, -40, -2, -50); c.fill();
  c.fillRect(2, -40, 3, 14); perla(c, 5, -26, 3.5);
  c.restore();
}

const DEKO = {
  altana(c, x, y) {   // altana z kopułą i posągiem syreny
    cien(c, x, y, 46);
    c.fillStyle = '#7E73C7'; rr(c, x - 44, y - 12, 88, 12, 4); c.fill();
    c.fillStyle = '#E8E2FB'; rr(c, x - 46, y - 16, 92, 6, 3); c.fill();
    c.fillStyle = 'rgba(80,200,230,0.35)'; rr(c, x - 34, y - 72, 68, 56, 6); c.fill();
    syrena(c, x + 2, y - 18, 0.95, '#57D2E0', '#BDF1F7');
    for (const k of [-38, -13, 13, 38]) {
      c.fillStyle = '#F4F0FF'; c.fillRect(x + k - 4, y - 78, 8, 62);
      c.fillStyle = '#CFC6F0'; c.fillRect(x + k + 1, y - 78, 3, 62);
      c.fillStyle = KOL.zloto; c.fillRect(x + k - 5, y - 80, 10, 3);
    }
    c.strokeStyle = '#F4F0FF'; c.lineWidth = 5;
    for (const k of [-25.5, 0, 25.5]) { c.beginPath(); c.arc(x + k, y - 66, 10.5, Math.PI, 0); c.stroke(); }
    c.fillStyle = '#E8E2FB'; rr(c, x - 48, y - 88, 96, 10, 4); c.fill();
    c.fillStyle = KOL.zloto; c.fillRect(x - 48, y - 80, 96, 2);
    for (let k = -40; k <= 40; k += 10) kolo(c, x + k, y - 84, 2, '#FFF7E0');
    kopula(c, x, y - 88, 38, 34);
  },
  dom(c, x, y, n) {   // dom z kopułą i świecącymi oknami
    cien(c, x, y, 44);
    c.fillStyle = '#9C92DC'; rr(c, x - 38, y - 56, 76, 56, 5); c.fill();
    c.fillStyle = '#C9C0F0'; rr(c, x - 38, y - 58, 70, 54, 5); c.fill();
    c.fillStyle = '#E8E2FB'; for (const k of [-34, 26]) c.fillRect(x + k, y - 58, 6, 54);
    // drzwi i okna
    c.fillStyle = '#6A55B0'; rr(c, x - 9, y - 30, 18, 30, 9); c.fill();
    c.fillStyle = KOL.okno; rr(c, x - 6, y - 27, 12, 27, 6); c.fill();
    c.fillStyle = 'rgba(190,120,30,0.5)'; c.fillRect(x - 0.6, y - 27, 1.2, 27);
    for (const k of [-24, 14]) { c.fillStyle = '#6A55B0'; rr(c, x + k - 1, y - 48, 12, 16, 6); c.fill(); c.fillStyle = KOL.okno; rr(c, x + k + 1, y - 46, 8, 12, 4); c.fill(); }
    c.fillStyle = '#F0EBFF'; rr(c, x - 42, y - 64, 84, 8, 3); c.fill();
    c.fillStyle = KOL.zloto; c.fillRect(x - 42, y - 57, 84, 2);
    kopula(c, x, y - 64, 30, 28);
    if (losZ(n) > 0.4) { c.fillStyle = KOL.okno; for (const k of [-12, 0, 12]) { rr(c, x + k - 2.5, y - 78, 5, 8, 2.5); c.fill(); } }
    // girlanda z perełek
    for (let k = -30; k <= 30; k += 6) perla(c, x + k, y - 60 + Math.cos(k / 30 * Math.PI / 2) * 4, 1.8);
  },
  targ(c, x, y) {     // stragan z perłami, markiza w różowo-białe pasy
    cien(c, x, y, 42);
    c.fillStyle = '#7A4E35'; c.fillRect(x - 38, y - 56, 5, 56); c.fillRect(x + 33, y - 56, 5, 56);
    c.fillStyle = '#A9744D'; rr(c, x - 40, y - 26, 80, 26, 4); c.fill();
    c.fillStyle = '#C48C5E'; c.fillRect(x - 40, y - 26, 80, 6);
    c.fillStyle = '#8A5A3C'; for (let k = -30; k <= 30; k += 15) c.fillRect(x + k, y - 18, 1.5, 16);
    // kosze i perły
    c.fillStyle = '#5B7FC9'; rr(c, x - 32, y - 36, 20, 10, 4); c.fill();
    for (let i = 0; i < 5; i++) perla(c, x - 29 + i * 4, y - 38 - (i % 2) * 2, 3.8);
    for (let i = 0; i < 4; i++) perla(c, x - 4 + i * 7, y - 31, 4.5);
    perla(c, x - 1, y - 38, 4.2); perla(c, x + 13, y - 38, 4.2); perla(c, x + 6, y - 44, 4);
    perla(c, x + 28, y - 32, 5.5);
    // sznur pereł
    for (let k = 0; k < 9; k++) perla(c, x - 34 + k * 8, y - 50 + Math.sin(k / 8 * Math.PI) * 5, 2);
    for (let i = 0; i < 8; i++) {
      c.fillStyle = i % 2 ? '#FFF4F8' : '#EF8FB8';
      c.beginPath(); c.moveTo(x - 44 + i * 11, y - 66); c.lineTo(x - 33 + i * 11, y - 66); c.lineTo(x - 33 + i * 11, y - 54);
      c.arc(x - 38.5 + i * 11, y - 54, 5.5, 0, Math.PI); c.closePath(); c.fill();
    }
    c.fillStyle = '#D9679A'; rr(c, x - 46, y - 71, 92, 7, 3.5); c.fill();
  },
  latarnia(c, x, y) {
    cien(c, x, y, 9);
    c.fillStyle = KOL.zlotoCiemne; rr(c, x - 6, y - 6, 12, 6, 2); c.fill(); c.fillRect(x - 2, y - 46, 4, 42);
    c.fillStyle = KOL.zloto; c.fillRect(x - 0.5, y - 46, 1.5, 42);
    c.fillStyle = KOL.zloto; rr(c, x - 8, y - 62, 16, 18, 5); c.fill();
    c.fillStyle = '#FFF6CC'; rr(c, x - 5, y - 59, 10, 13, 4); c.fill();
    perla(c, x, y - 52, 3.4);
    c.fillStyle = KOL.zlotoCiemne; c.beginPath(); c.moveTo(x - 9, y - 62); c.lineTo(x, y - 71); c.lineTo(x + 9, y - 62); c.fill();
    kolo(c, x, y - 72, 2.4, KOL.zloto);
  },
  koral(c, x, y, n) { rysujKoral(c, x, y, n, 1); },
  koralDuzy(c, x, y, n) { rysujKoral(c, x - 10, y, n, 1.6); rysujKoral(c, x + 14, y + 2, n + 3, 1.1); },
  kelp(c, x, y, n) {
    for (let k = 0; k < 4; k++) {
      c.fillStyle = k % 2 ? '#2F8F78' : '#47B596';
      const xx = x - 9 + k * 6, h = 40 + losZ(n + k) * 22;
      c.beginPath(); c.moveTo(xx - 2.5, y);
      for (let t = 0; t <= 1.001; t += 0.1) c.lineTo(xx - 2.5 * (1 - t) + Math.sin(t * 8 + k + czas0) * 5, y - t * h);
      for (let t = 1; t >= -0.001; t -= 0.1) c.lineTo(xx + 2.5 * (1 - t) + Math.sin(t * 8 + k + czas0) * 5, y - t * h);
      c.fill();
    }
  },
  malz(c, x, y) {     // otwarty fioletowy małż z perłami
    cien(c, x, y, 22);
    c.fillStyle = '#7C5BC8'; c.beginPath(); c.ellipse(x, y - 6, 22, 8, 0, 0, Math.PI); c.fill();
    c.fillStyle = '#E7B05A'; c.beginPath(); c.ellipse(x, y - 7, 19, 5, 0, 0, Math.PI * 2); c.fill();
    for (let i = 0; i < 5; i++) perla(c, x - 12 + i * 6, y - 9 - (i % 2) * 2, 3.8);
    perla(c, x - 3, y - 14, 3.5); perla(c, x + 4, y - 14, 3.5);
    c.fillStyle = '#B38BEB';
    c.beginPath(); c.moveTo(x - 21, y - 10); c.quadraticCurveTo(x - 20, y - 44, x, y - 46); c.quadraticCurveTo(x + 20, y - 44, x + 21, y - 10); c.quadraticCurveTo(x, y - 18, x - 21, y - 10); c.fill();
    c.strokeStyle = '#8C63D6'; c.lineWidth = 1.5;
    for (let k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(x + k * 2, y - 14); c.lineTo(x + k * 6, y - 42 + Math.abs(k) * 2.5); c.stroke(); }
    c.fillStyle = '#E7B05A'; c.fillRect(x - 3, y - 13, 6, 4);
  },
  rozgwiazda(c, x, y, n) {
    c.save(); c.translate(x, y - 6); c.rotate(losZ(n) * 1.2); c.scale(1, 0.75);
    c.fillStyle = losZ(n + 2) > 0.5 ? '#FFC94D' : '#FF9E6B';
    c.beginPath();
    for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 - Math.PI / 2, r = k % 2 ? 4 : 10; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.5)'; for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2 - Math.PI / 2; kolo(c, Math.cos(a) * 5, Math.sin(a) * 5, 1, 'rgba(255,255,255,0.6)'); }
    c.restore();
  },
  sztandar(c, x, y) {
    cien(c, x, y, 7);
    c.fillStyle = KOL.zlotoCiemne; c.fillRect(x - 2, y - 62, 4, 62); kolo(c, x, y - 64, 3.5, KOL.zloto);
    c.fillStyle = KOL.zloto; c.fillRect(x - 2, y - 58, 26, 3);
    c.fillStyle = '#6A4AB5'; c.beginPath(); c.moveTo(x + 2, y - 55); c.lineTo(x + 22, y - 55); c.lineTo(x + 22, y - 20); c.lineTo(x + 12, y - 27); c.lineTo(x + 2, y - 20); c.fill();
    c.fillStyle = '#8667D0'; c.fillRect(x + 2, y - 55, 5, 32);
    c.strokeStyle = KOL.zloto; c.lineWidth = 1.2; c.strokeRect(x + 4, y - 52, 16, 27);
    c.lineWidth = 1.8; c.beginPath();
    c.moveTo(x + 12, y - 30); c.lineTo(x + 12, y - 47); c.moveTo(x + 7, y - 46); c.lineTo(x + 7, y - 41); c.quadraticCurveTo(x + 12, y - 36, x + 17, y - 41); c.lineTo(x + 17, y - 46); c.stroke();
  },
  beczka(c, x, y) {
    cien(c, x, y, 12);
    c.fillStyle = '#9B6640'; rr(c, x - 10, y - 24, 20, 24, 6); c.fill();
    c.fillStyle = '#BA8052'; rr(c, x - 7, y - 24, 7, 24, 3); c.fill();
    c.fillStyle = KOL.zlotoCiemne; c.fillRect(x - 10, y - 19, 20, 2.5); c.fillRect(x - 10, y - 8, 20, 2.5);
    perla(c, x + 2, y - 27, 3.5); perla(c, x - 3, y - 26, 3);
  },
  kosz(c, x, y) {
    cien(c, x, y, 12);
    c.fillStyle = '#C08A4E'; c.beginPath(); c.moveTo(x - 12, y - 14); c.lineTo(x + 12, y - 14); c.lineTo(x + 9, y); c.lineTo(x - 9, y); c.fill();
    c.strokeStyle = '#8F5F30'; c.lineWidth = 1; for (let k = -8; k <= 8; k += 4) { c.beginPath(); c.moveTo(x + k, y - 14); c.lineTo(x + k * 0.8, y); c.stroke(); }
    for (let i = 0; i < 4; i++) perla(c, x - 7.5 + i * 5, y - 15, 3.4); perla(c, x - 2, y - 19, 3.2); perla(c, x + 3, y - 19, 3.2);
  },
  skrzynia(c, x, y) {
    cien(c, x, y, 14);
    c.fillStyle = '#8A5634'; rr(c, x - 13, y - 16, 26, 16, 3); c.fill();
    c.fillStyle = '#A86C42'; c.beginPath(); c.ellipse(x, y - 16, 13, 7, 0, Math.PI, 0); c.fill();
    c.fillStyle = KOL.zloto; c.fillRect(x - 13, y - 17, 26, 2.5); c.fillRect(x - 2, y - 20, 4, 9); c.fillRect(x - 10, y - 16, 2.5, 16); c.fillRect(x + 7.5, y - 16, 2.5, 16);
    perla(c, x + 9, y - 22, 3); kolo(c, x - 6, y - 21, 2.2, '#FFE07A');
  },
  luk(c, x, y) {      // ruina łuku z kelpem
    cien(c, x, y, 42);
    for (const k of [-34, 22]) { c.fillStyle = '#8D82CF'; c.fillRect(x + k, y - 78, 14, 78); c.fillStyle = '#C3BAEE'; c.fillRect(x + k, y - 78, 5, 78); }
    c.strokeStyle = '#B4AAE8'; c.lineWidth = 12; c.beginPath(); c.arc(x, y - 78, 28, Math.PI, 0); c.stroke();
    c.strokeStyle = '#D9D2F7'; c.lineWidth = 3; c.beginPath(); c.arc(x, y - 78, 33, Math.PI, 0); c.stroke();
    kolo(c, x, y - 108, 5, KOL.zloto);
    c.fillStyle = '#47B596'; for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(x - 26 + k * 4, y - 96 + k * 9, 3, 7, 0.4, 0, Math.PI * 2); c.fill(); }
  },
  posag(c, x, y) {
    cien(c, x, y, 14);
    c.fillStyle = '#9C92DC'; rr(c, x - 12, y - 12, 24, 12, 3); c.fill();
    c.fillStyle = '#D7D0F5'; rr(c, x - 13, y - 15, 26, 5, 2); c.fill();
    syrena(c, x, y - 14, 0.85, '#A9A0DA', '#D7D0F5');
  }
};
const czas0 = 0;

function rysujKoral(c, x, y, n, s) {
  const pal = [['#F37DB5', '#FFB3D6'], ['#B07CE8', '#D6B6FF'], ['#FF9D6E', '#FFCBA8'], ['#E85FA0', '#FF9CCB']][Math.floor(losZ(n) * 4)];
  c.lineCap = 'round';
  const galaz = (x0, y0, a, d, gr, glb) => {
    const x1 = x0 + Math.cos(a) * d, y1 = y0 + Math.sin(a) * d;
    c.strokeStyle = pal[0]; c.lineWidth = gr; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
    if (glb >= 3) { kolo(c, x1, y1, gr * 0.75, pal[1]); return; }
    galaz(x1, y1, a - 0.55 + losZ(n + glb) * 0.2, d * 0.72, gr * 0.8, glb + 1);
    galaz(x1, y1, a + 0.5, d * 0.68, gr * 0.8, glb + 1);
  };
  galaz(x, y, -Math.PI / 2 - 0.35, 11 * s, 5 * s, 0);
  galaz(x, y, -Math.PI / 2 + 0.4, 9 * s, 4.4 * s, 1);
}

// Brama wejścia wrogów (z lewej): kamienny łuk z ciemnym tunelem, ulica z niego wychodzi.
function rysujBrame(c, M) {
  const y = (M.dane.start[1] + 0.5) * T;
  c.fillStyle = '#6E63BC'; rr(c, -20, y - 76, 60, 104, 8); c.fill();
  c.fillStyle = '#B9AFEC'; rr(c, -20, y - 80, 58, 100, 8); c.fill();
  c.fillStyle = '#E3DCFA'; rr(c, -20, y - 86, 64, 12, 5); c.fill();
  c.fillStyle = '#1C1848'; c.beginPath(); c.moveTo(-20, y + 20); c.lineTo(-20, y - 28); c.arc(4, y - 28, 24, Math.PI, 0); c.lineTo(28, y + 20); c.fill();
  c.strokeStyle = '#D8D0F7'; c.lineWidth = 4; c.beginPath(); c.arc(4, y - 28, 27, Math.PI, 0); c.stroke();
  // złota gwiazda na zworniku
  c.fillStyle = KOL.zloto; c.beginPath();
  for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 - Math.PI / 2, r = k % 2 ? 3.5 : 8; c.lineTo(4 + Math.cos(a) * r, y - 62 + Math.sin(a) * r); }
  c.fill();
  rysujKoral(c, 34, y - 84, 4, 0.9);
}

// Pałac syren (prawy górny róg): fasada, wieżyczki z kopułami, Koncha nad drzwiami, posągi syren, schody do ulicy.
function rysujPalac(c, M) {
  const sx = (M.dane.skarbiec[0] + 0.5) * T, yd = (M.dane.skarbiec[1] + 0.5) * T - 18; // dół drzwi
  const L = sx - 112, R = sx + 112;
  // wieżyczki boczne
  for (const tx of [L + 18, R - 18]) {
    c.fillStyle = '#A79DE0'; c.fillRect(tx - 18, 34, 36, yd - 34);
    c.fillStyle = '#DCD5F8'; c.fillRect(tx - 18, 34, 30, yd - 34);
    c.fillStyle = '#6A55B0'; rr(c, tx - 7, 70, 14, 26, 7); c.fill(); c.fillStyle = KOL.okno; rr(c, tx - 5, 72, 10, 22, 5); c.fill();
    c.fillStyle = '#6A55B0'; rr(c, tx - 7, 112, 14, 26, 7); c.fill(); c.fillStyle = KOL.okno; rr(c, tx - 5, 114, 10, 22, 5); c.fill();
    c.fillStyle = '#F0EBFF'; rr(c, tx - 22, 28, 44, 8, 3); c.fill();
    kopula(c, tx, 28, 20, 22);
    c.fillStyle = KOL.zloto; c.beginPath(); c.moveTo(tx - 4, 0); c.lineTo(tx, -14); c.lineTo(tx + 4, 0); c.fill();
  }
  // korpus
  c.fillStyle = '#A79DE0'; c.fillRect(L + 34, 52, R - L - 68, yd - 52);
  c.fillStyle = '#D6CEF6'; c.fillRect(L + 34, 52, R - L - 74, yd - 52);
  c.fillStyle = '#F0EBFF'; rr(c, L + 30, 46, R - L - 60, 9, 3); c.fill();
  c.fillStyle = KOL.zloto; c.fillRect(L + 30, 54, R - L - 60, 2);
  // złote iglice
  for (const k of [-56, -30, 30, 56]) {
    c.fillStyle = '#F0EBFF'; c.fillRect(sx + k - 4, 26, 8, 22);
    c.fillStyle = KOL.zloto; c.beginPath(); c.moveTo(sx + k - 5, 28); c.lineTo(sx + k, 6); c.lineTo(sx + k + 5, 28); c.fill(); kolo(c, sx + k, 6, 2.5, KOL.zloto);
  }
  // nisze z posągami syren
  for (const k of [-58, 58]) {
    c.fillStyle = '#8E7FD6'; rr(c, sx + k - 17, yd - 76, 34, 76, 17); c.fill();
    c.fillStyle = 'rgba(80,210,235,0.25)'; rr(c, sx + k - 13, yd - 72, 26, 72, 13); c.fill();
    c.save(); c.translate(sx + k, yd - 4); c.scale(k < 0 ? 1 : -1, 1); syrena(c, 2, 0, 0.95, '#66D9E6', '#E4E0FA'); c.restore();
  }
  // Koncha – wielka fioletowa muszla z perłą
  rysujKoncha(c, sx, yd - 64);
  // drzwi
  c.fillStyle = '#F0EBFF'; rr(c, sx - 26, yd - 66, 52, 66, 26); c.fill();
  c.fillStyle = KOL.zloto; rr(c, sx - 22, yd - 62, 44, 62, 22); c.fill();
  const gd = c.createLinearGradient(0, yd - 58, 0, yd);
  gd.addColorStop(0, '#FFF2C0'); gd.addColorStop(1, '#F6B947');
  c.fillStyle = gd; rr(c, sx - 18, yd - 58, 36, 58, 18); c.fill();
  c.strokeStyle = 'rgba(200,120,30,0.55)'; c.lineWidth = 1.4;
  c.beginPath(); c.moveTo(sx, yd - 58); c.lineTo(sx, yd); c.moveTo(sx - 18, yd - 28); c.lineTo(sx + 18, yd - 28);
  c.moveTo(sx, yd - 40); c.lineTo(sx - 12, yd - 52); c.moveTo(sx, yd - 40); c.lineTo(sx + 12, yd - 52); c.stroke();
  // sztandary na wieżyczkach
  for (const tx of [L + 18, R - 18]) {
    c.fillStyle = '#6A4AB5'; c.beginPath(); c.moveTo(tx - 10, 150); c.lineTo(tx + 10, 150); c.lineTo(tx + 10, 182); c.lineTo(tx, 175); c.lineTo(tx - 10, 182); c.fill();
    c.fillStyle = KOL.zloto; c.fillRect(tx - 11, 148, 22, 3);
    c.strokeStyle = KOL.zloto; c.lineWidth = 1.5; c.beginPath(); c.moveTo(tx, 157); c.lineTo(tx, 172); c.moveTo(tx - 5, 158); c.lineTo(tx - 5, 162); c.quadraticCurveTo(tx, 167, tx + 5, 162); c.lineTo(tx + 5, 158); c.stroke();
  }
  // schody do ulicy
  for (let i = 0; i < 5; i++) {
    const w = 60 + i * 8, yy = yd + i * 6;
    c.fillStyle = '#A99FE0'; c.fillRect(sx - w / 2, yy + 3, w, 4);
    c.fillStyle = i % 2 ? '#F1ECFF' : '#E1DAF9'; c.fillRect(sx - w / 2, yy, w, 4);
  }
  for (const k of [-38, 38]) { c.fillStyle = '#E6E0FA'; rr(c, sx + k - 5, yd - 4, 10, 30, 3); c.fill(); perla(c, sx + k, yd - 8, 5); }
}

function rysujKoncha(c, x, y) {
  c.fillStyle = '#8B5FCF';
  c.beginPath(); c.moveTo(x - 50, y); c.quadraticCurveTo(x - 52, y - 70, x, y - 76); c.quadraticCurveTo(x + 52, y - 70, x + 50, y); c.closePath(); c.fill();
  const g = c.createRadialGradient(x, y - 10, 8, x, y - 30, 70);
  g.addColorStop(0, '#F4D9FF'); g.addColorStop(1, '#B98BEB');
  c.fillStyle = g;
  c.beginPath(); c.moveTo(x - 44, y - 2); c.quadraticCurveTo(x - 46, y - 64, x, y - 69); c.quadraticCurveTo(x + 46, y - 64, x + 44, y - 2); c.closePath(); c.fill();
  c.strokeStyle = '#9A6AD8'; c.lineWidth = 2.2;
  for (let k = -4; k <= 4; k++) { c.beginPath(); c.moveTo(x + k * 2, y - 4); c.quadraticCurveTo(x + k * 9, y - 40, x + k * 10.5, y - 64 + Math.abs(k) * k * 0); c.stroke(); }
  c.fillStyle = KOL.zloto; c.beginPath(); c.ellipse(x, y - 6, 20, 8, 0, 0, Math.PI); c.fill();
  c.fillStyle = '#FFD978'; rr(c, x - 20, y - 10, 40, 5, 2.5); c.fill();
  perla(c, x, y - 18, 12);
}

// Ciemne sylwetki wodorostów i korali na samym dole i w rogach mapy (jak ramka na referencji).
function rysujPierwszyPlan(c, M) {
  c.fillStyle = 'rgba(22,16,70,0.88)';
  const dol = M.wys;
  for (let x = -10, n = 0; x < M.szer + 20; x += 34 + losZ(n) * 30, n++) {
    const h = 16 + losZ(n + 4) * 26, w = 26 + losZ(n + 8) * 30;
    c.beginPath(); c.ellipse(x, dol + 4, w, h, 0, Math.PI, 0); c.fill();
    if (losZ(n + 11) > 0.5) {   // gałązka korala
      c.strokeStyle = c.fillStyle; c.lineWidth = 5; c.lineCap = 'round';
      const bx = x + 8, by = dol - h + 6;
      c.beginPath(); c.moveTo(bx, dol); c.lineTo(bx, by - 18); c.moveTo(bx, by - 6); c.lineTo(bx - 10, by - 18); c.moveTo(bx, by - 10); c.lineTo(bx + 9, by - 22); c.stroke();
    }
  }
  // wodorosty w lewym górnym rogu
  for (let k = 0; k < 3; k++) {
    c.beginPath(); c.moveTo(-4, 40 + k * 26);
    for (let t = 0; t <= 1.001; t += 0.1) c.lineTo(t * (36 - k * 8), 40 + k * 26 - Math.sin(t * 3) * 14 - t * 10);
    c.lineTo(-4, 52 + k * 26); c.fill();
  }
}

// Fasolka – ta sama myszka co w grze Fasolka (kształt BODY, uszy, ogonek, łapki, oko, nosek, rumieniec).
const FASOLKA_BODY = new Path2D('M62 112 C62 84 86 76 104 86 C116 92 126 84 138 92 C156 102 152 134 120 134 L84 134 C70 134 62 126 62 112 Z');
function rysujFasolke(c, x, y, kier) {
  const s = 0.36, mrug = (czas % 4.3) < 0.13, n = Math.sin(czas * 6) * 4;
  elipsa(c, x, y + 1, 15, 4, 'rgba(20,10,60,0.35)');
  c.save(); c.translate(x, y); c.scale(s * kier, s); c.translate(-106, -134);
  c.strokeStyle = '#E89AA9'; c.lineWidth = 7; c.lineCap = 'round';
  c.beginPath(); c.moveTo(66, 118); c.quadraticCurveTo(34, 130 + n, 30, 108 + n / 2); c.quadraticCurveTo(28, 94, 42, 90 + n); c.stroke();
  c.fillStyle = '#F2B3C0'; c.beginPath(); c.ellipse(88, 135, 11, 6, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(124, 135, 11, 6, 0, 0, Math.PI * 2); c.fill();
  const b = Math.sin(czas * 2) * 1.5;
  c.fillStyle = '#E9E4DA'; c.beginPath(); c.arc(126, 70 + b, 19, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#F2B3C0'; c.beginPath(); c.arc(126, 70 + b, 12, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#F4F0E8'; c.beginPath(); c.arc(98, 64 + b, 24, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#F2B3C0'; c.beginPath(); c.arc(98, 64 + b, 15, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#F4F0E8'; c.fill(FASOLKA_BODY);
  c.fillStyle = '#2E2A36';
  if (mrug) { rr(c, 129, 103, 11, 3, 1.5); c.fill(); }
  else { c.beginPath(); c.arc(134, 104, 5.5, 0, Math.PI * 2); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(135.8, 102.2, 1.8, 0, Math.PI * 2); c.fill(); }
  c.fillStyle = 'rgba(242,154,178,0.55)'; c.beginPath(); c.ellipse(127, 117, 7, 4.5, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#E8798F'; c.beginPath(); c.arc(151, 113, 5, 0, Math.PI * 2); c.fill();
  c.restore();
}

// Co klatkę: blask latarni, okien i Konchy, Fasolka.
function rysujSwiatla(c, M) {
  const m = M.dane;
  c.globalCompositeOperation = 'lighter';
  for (const d of m.dekoracje) if (d[0] === 'latarnia')
    poswiata(c, (d[1] + 0.5) * T, (d[2] + 1) * T - 56, 30, 'rgba(255,200,110,1)', 0.26 + 0.05 * Math.sin(czas * 3 + d[1]));
  const sx = (m.skarbiec[0] + 0.5) * T, yd = (m.skarbiec[1] + 0.5) * T - 18;
  poswiata(c, sx, yd - 28, 50, 'rgba(255,205,120,1)', 0.3);
  poswiata(c, sx, yd - 82, 60 + 5 * Math.sin(czas * 2), 'rgba(230,180,255,1)', 0.3);
  for (const k of [-38, 38]) poswiata(c, sx + k, yd - 8, 16, 'rgba(255,255,255,1)', 0.3);
  c.globalCompositeOperation = 'source-over';
  rysujFasolke(c, m.fasolka[0] * T, m.fasolka[1] * T, -1);
}
