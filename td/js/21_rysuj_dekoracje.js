// Dekoracje, pałac syren z Konchą i Fasolka-dowódczyni. Płasko, bez grubych konturów.
// Dekoracje stoją zawsze poza ulicą i perłowymi polami (sprawdzone testem przy budowie mapy).

// Rysuje dekoracje i pałac na stałej warstwie (po wyspach i ulicy).
function rysujDekoracjeWarstwa(c, M) {
  const m = M.dane;
  const lista = m.dekoracje.map((d, i) => ({ r: d[0], x: (d[1] + 0.5) * T, y: (d[2] + 1) * T - 2, i }));
  lista.sort((a, b) => a.y - b.y);
  for (const d of lista) { const f = DEKO[d.r]; if (f) f(c, d.x, d.y, d.i); }
  rysujPalac(c, M);
}

const DEKO = {
  dom(c, x, y, n) {
    elipsa(c, x, y, 44, 7, 'rgba(10,10,40,0.3)');
    c.fillStyle = KOL.lawendaCiemna; rr(c, x - 36, y - 46, 72, 46, 4); c.fill();
    c.fillStyle = KOL.lawenda; rr(c, x - 36, y - 50, 72, 42, 4); c.fill();
    // kolumienki
    c.fillStyle = '#E4DDFA'; for (const k of [-30, 24]) c.fillRect(x + k, y - 50, 6, 42);
    // okna
    for (const k of [-16, 4]) {
      c.fillStyle = '#5D4C9E'; rr(c, x + k - 1, y - 39, 14, 22, 7); c.fill();
      c.fillStyle = KOL.okno; rr(c, x + k + 1, y - 37, 10, 18, 5); c.fill();
      c.fillStyle = 'rgba(200,140,40,0.5)'; c.fillRect(x + k + 5.5, y - 37, 1, 18);
    }
    // gzyms i kopuła
    c.fillStyle = '#EDE7FF'; rr(c, x - 40, y - 54, 80, 7, 3); c.fill();
    const g = c.createLinearGradient(x - 28, 0, x + 28, 0);
    g.addColorStop(0, KOL.kopula); g.addColorStop(1, KOL.kopulaCiemna);
    c.fillStyle = g; c.beginPath(); c.ellipse(x, y - 54, 28, 24, 0, Math.PI, 0); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.25)'; c.beginPath(); c.ellipse(x - 10, y - 66, 6, 9, -0.4, 0, Math.PI * 2); c.fill();
    c.fillStyle = KOL.zloto; c.fillRect(x - 1.5, y - 86, 3, 9); kolo(c, x, y - 87, 3, KOL.zloto);
    if (losZ(n) > 0.5) { c.fillStyle = KOL.okno; for (const k of [-14, 0, 14]) { rr(c, x + k - 3, y - 64, 6, 8, 3); c.fill(); } }
  },
  targ(c, x, y) {
    elipsa(c, x, y, 40, 6, 'rgba(10,10,40,0.3)');
    c.fillStyle = '#8A5A3C'; c.fillRect(x - 34, y - 48, 4, 46); c.fillRect(x + 30, y - 48, 4, 46);
    c.fillStyle = '#A9744D'; rr(c, x - 36, y - 22, 72, 20, 3); c.fill();
    c.fillStyle = '#C48C5E'; c.fillRect(x - 36, y - 22, 72, 5);
    for (let i = 0; i < 6; i++) perla(c, x - 24 + i * 9.5, y - 27 + (i % 2) * 2, 5);
    perla(c, x - 19, y - 34, 4.5); perla(c, x - 1, y - 35, 4.5); perla(c, x + 17, y - 34, 4.5);
    // markiza w paski
    for (let i = 0; i < 8; i++) {
      c.fillStyle = i % 2 ? '#FFF4F8' : '#9C6BD9';
      c.beginPath(); c.moveTo(x - 40 + i * 10, y - 58); c.lineTo(x - 30 + i * 10, y - 58); c.lineTo(x - 30 + i * 10, y - 46);
      c.arc(x - 35 + i * 10, y - 46, 5, 0, Math.PI); c.closePath(); c.fill();
    }
    c.fillStyle = '#7C4FC0'; rr(c, x - 42, y - 62, 84, 6, 3); c.fill();
  },
  latarnia(c, x, y) {
    elipsa(c, x, y, 8, 3, 'rgba(10,10,40,0.3)');
    c.fillStyle = KOL.zlotoCiemne; c.fillRect(x - 2, y - 40, 4, 40); rr(c, x - 6, y - 4, 12, 4, 2); c.fill();
    c.fillStyle = KOL.zloto; rr(c, x - 7, y - 54, 14, 16, 4); c.fill();
    c.fillStyle = '#FFF2C0'; rr(c, x - 4.5, y - 51, 9, 11, 3); c.fill();
    c.fillStyle = KOL.zlotoCiemne; c.beginPath(); c.moveTo(x - 8, y - 54); c.lineTo(x, y - 62); c.lineTo(x + 8, y - 54); c.fill();
  },
  koral(c, x, y, n) {
    const kol = [KOL.koralRoz, KOL.koralFiol, KOL.koralPom][Math.floor(losZ(n) * 3)];
    const s = 0.75 + losZ(n + 7) * 0.5;
    c.strokeStyle = kol; c.lineCap = 'round';
    const galaz = (x0, y0, a, d, gr) => {
      if (d < 4) { kolo(c, x0, y0, gr * 0.75, kol); return; }
      const x1 = x0 + Math.cos(a) * d, y1 = y0 + Math.sin(a) * d;
      c.lineWidth = gr; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
      galaz(x1, y1, a - 0.5, d * 0.66, gr * 0.78); galaz(x1, y1, a + 0.45, d * 0.62, gr * 0.78);
    };
    galaz(x, y, -Math.PI / 2 + (losZ(n + 3) - 0.5) * 0.4, 13 * s, 5 * s);
  },
  kelp(c, x, y, n) {
    for (let k = 0; k < 3; k++) {
      c.strokeStyle = k % 2 ? KOL.kelpCiemny : KOL.kelp; c.lineWidth = 4; c.lineCap = 'round';
      const xx = x - 6 + k * 6, h = 38 + losZ(n + k) * 18;
      c.beginPath(); c.moveTo(xx, y);
      for (let t = 0; t <= 1.001; t += 0.125) c.lineTo(xx + Math.sin(t * 9 + k) * 4, y - t * h);
      c.stroke();
    }
  },
  muszla(c, x, y) {
    elipsa(c, x, y, 15, 4, 'rgba(10,10,40,0.3)');
    c.fillStyle = '#E8A65C'; c.beginPath(); c.ellipse(x, y - 4, 14, 5, 0, 0, Math.PI); c.fill();
    c.fillStyle = '#F7C98A'; c.beginPath(); c.moveTo(x - 14, y - 5); c.lineTo(x + 14, y - 5); c.arc(x, y - 5, 14, 0, Math.PI, true); c.fill();
    c.fillStyle = '#FBD9E8';
    c.beginPath(); c.moveTo(x - 13, y - 9); c.quadraticCurveTo(x, y - 34, x + 13, y - 9); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(210,140,180,0.7)'; c.lineWidth = 1;
    for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(x, y - 9); c.lineTo(x + k * 5, y - 24 + Math.abs(k) * 3); c.stroke(); }
    perla(c, x, y - 8, 5);
  },
  sztandar(c, x, y) {
    c.fillStyle = KOL.zlotoCiemne; c.fillRect(x - 1.5, y - 54, 3, 54); kolo(c, x, y - 56, 3, KOL.zloto);
    c.fillStyle = '#6A4AB5'; c.beginPath(); c.moveTo(x + 2, y - 50); c.lineTo(x + 20, y - 50); c.lineTo(x + 20, y - 22); c.lineTo(x + 11, y - 27); c.lineTo(x + 2, y - 22); c.fill();
    c.fillStyle = KOL.zloto; c.fillRect(x + 2, y - 50, 18, 2);
    c.strokeStyle = KOL.zloto; c.lineWidth = 1.6; c.beginPath();
    c.moveTo(x + 11, y - 30); c.lineTo(x + 11, y - 45); c.moveTo(x + 6.5, y - 44); c.lineTo(x + 6.5, y - 40); c.quadraticCurveTo(x + 11, y - 36, x + 15.5, y - 40); c.lineTo(x + 15.5, y - 44); c.stroke();
  },
  beczka(c, x, y) {
    elipsa(c, x, y, 11, 3, 'rgba(10,10,40,0.3)');
    c.fillStyle = '#9B6640'; rr(c, x - 9, y - 22, 18, 22, 5); c.fill();
    c.fillStyle = '#B97E51'; rr(c, x - 6, y - 22, 6, 22, 3); c.fill();
    c.fillStyle = KOL.zlotoCiemne; c.fillRect(x - 9, y - 17, 18, 2); c.fillRect(x - 9, y - 7, 18, 2);
  },
  luk(c, x, y) {
    c.fillStyle = KOL.lawendaCiemna; c.fillRect(x - 38, y - 70, 14, 70); c.fillRect(x + 24, y - 70, 14, 70);
    c.fillStyle = KOL.lawenda; c.fillRect(x - 36, y - 70, 10, 70); c.fillRect(x + 26, y - 70, 10, 70);
    c.strokeStyle = KOL.lawenda; c.lineWidth = 10; c.beginPath(); c.arc(x, y - 70, 31, Math.PI, 0); c.stroke();
    kolo(c, x, y - 101, 4, KOL.zloto);
  },
  skala(c, x, y) {
    elipsa(c, x, y - 6, 26, 12, KOL.kamienBok); elipsa(c, x - 6, y - 10, 16, 10, KOL.kamien); elipsa(c, x + 12, y - 6, 11, 7, KOL.kamien);
  }
};

// Pałac syren po prawej: fasada z kopułą, Koncha Pałacowa nad wejściem, posągi, schody do ulicy.
function rysujPalac(c, M) {
  const x0 = 55 * T - 4, W = M.szer - x0, yd = 8 * T; // yd – dół drzwi (ulica w rzędzie 8)
  const sx = (M.dane.skarbiec[0] + 0.5) * T;         // oś drzwi
  // skalny cokół
  c.fillStyle = KOL.kamienBok; rr(c, x0, 24, W + 20, M.wys - 30, 18); c.fill();
  c.fillStyle = KOL.kamien; rr(c, x0 + 4, 18, W + 20, M.wys - 40, 18); c.fill();
  // ogród pałacowy pod ulicą
  DEKO.muszla(c, x0 + 26, 14 * T); DEKO.koral(c, x0 + 60, 13 * T, 5); DEKO.koral(c, x0 + 128, 14 * T + 10, 9);
  rysujPosag(c, x0 + 96, 14 * T + 8);
  // korpus
  const fx = x0 + 14, fw = W - 14;
  c.fillStyle = KOL.lawendaCiemna; c.fillRect(fx, 78, fw, yd - 78);
  c.fillStyle = KOL.lawenda; c.fillRect(fx + 4, 74, fw, yd - 82);
  c.fillStyle = '#EDE7FF'; c.fillRect(fx, 70, fw + 6, 8);
  // kolumny
  for (const k of [fx + 10, fx + 46, sx + 30, M.szer - 18]) {
    c.fillStyle = '#F3EEFF'; c.fillRect(k - 4, 78, 9, yd - 92); c.fillStyle = KOL.zloto; c.fillRect(k - 6, 76, 13, 4);
  }
  // okna-wieżyczki
  for (const k of [fx + 28, M.szer - 34]) {
    c.fillStyle = '#5D4C9E'; rr(c, k - 7, 100, 14, 30, 7); c.fill();
    c.fillStyle = KOL.okno; rr(c, k - 5, 102, 10, 26, 5); c.fill();
  }
  // kopuła z iglicą
  const g = c.createLinearGradient(sx - 50, 0, sx + 50, 0);
  g.addColorStop(0, KOL.kopula); g.addColorStop(1, KOL.kopulaCiemna);
  c.fillStyle = g; c.beginPath(); c.ellipse(sx, 70, 52, 46, 0, Math.PI, 0); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.22)'; c.beginPath(); c.ellipse(sx - 20, 48, 9, 16, -0.4, 0, Math.PI * 2); c.fill();
  c.fillStyle = KOL.zloto; c.fillRect(sx - 2, 10, 4, 16); kolo(c, sx, 10, 4, KOL.zloto);
  // drzwi ze złotym blaskiem
  c.fillStyle = '#7C5BC2'; rr(c, sx - 19, yd - 62, 38, 62, 19); c.fill();
  const gd = c.createLinearGradient(0, yd - 56, 0, yd);
  gd.addColorStop(0, '#FFE9A8'); gd.addColorStop(1, '#F4B84A');
  c.fillStyle = gd; rr(c, sx - 14, yd - 56, 28, 56, 14); c.fill();
  c.fillStyle = 'rgba(180,110,30,0.5)'; c.fillRect(sx - 0.75, yd - 50, 1.5, 50);
  // Koncha Pałacowa (wielka muszla z perłą nad drzwiami) – blask rysowany co klatkę
  rysujKoncha(c, sx, yd - 70);
  // schody do ulicy
  for (let i = 0; i < 3; i++) { c.fillStyle = i % 2 ? '#E7E0FB' : '#D3C9F4'; c.fillRect(sx - 24 - i * 4, yd + i * 5 - 2, 48 + i * 8, 5); }
  // latarnie przy schodach
  DEKO.latarnia(c, sx - 34, yd + 16); DEKO.latarnia(c, sx + 34, yd + 16);
}

function rysujKoncha(c, x, y) {
  c.fillStyle = '#E9A9CF';
  c.beginPath(); c.moveTo(x - 32, y + 2); c.quadraticCurveTo(x, y - 66, x + 32, y + 2); c.closePath(); c.fill();
  c.fillStyle = '#FBD4E8';
  c.beginPath(); c.moveTo(x - 27, y); c.quadraticCurveTo(x, y - 58, x + 27, y); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(214,120,170,0.75)'; c.lineWidth = 1.6;
  for (let k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + k * 8, y - 40 + Math.abs(k) * 5); c.stroke(); }
  c.fillStyle = KOL.zloto; rr(c, x - 12, y - 3, 24, 8, 4); c.fill();
  perla(c, x, y - 4, 8);
}

function rysujPosag(c, x, y) {
  elipsa(c, x, y, 16, 4, 'rgba(10,10,40,0.3)');
  c.fillStyle = '#D9D3EC'; rr(c, x - 12, y - 10, 24, 10, 3); c.fill();
  c.fillStyle = '#B9B1DA';
  c.beginPath(); c.moveTo(x - 4, y - 10); c.quadraticCurveTo(x + 14, y - 18, x + 6, y - 30); c.lineTo(x - 2, y - 30); c.quadraticCurveTo(x + 4, y - 18, x - 8, y - 10); c.fill();
  c.fillStyle = '#C9C2E6'; rr(c, x - 5, y - 46, 10, 18, 4); c.fill();
  kolo(c, x, y - 51, 6, '#D9D3EC');
  c.fillStyle = '#B9B1DA'; c.beginPath(); c.ellipse(x - 3, y - 47, 5, 10, 0.3, 0, Math.PI * 2); c.fill();
  perla(c, x + 8, y - 42, 3.5);
}

// Fasolka-dowódczyni: biała myszka-fasolka w bańce-hełmie z czerwoną peleryną (bez konturu).
function rysujFasolke(c, x, y) {
  const b = Math.sin(czas * 2.4) * 1.2;
  elipsa(c, x, y + 1, 11, 3.5, 'rgba(10,10,40,0.35)');
  // peleryna
  c.fillStyle = '#D9434E'; c.beginPath(); c.moveTo(x - 6, y - 18 + b); c.quadraticCurveTo(x - 15, y - 4, x - 11, y); c.lineTo(x + 7, y); c.quadraticCurveTo(x + 6, y - 10, x + 4, y - 18 + b); c.fill();
  // ciało-fasolka
  c.fillStyle = '#FFFFFF'; c.beginPath(); c.ellipse(x, y - 11 + b * 0.5, 8, 11, 0.12, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ECE6F5'; c.beginPath(); c.ellipse(x + 3, y - 8 + b * 0.5, 4, 7, 0.12, 0, Math.PI * 2); c.fill();
  // uszy, oczy, nosek
  kolo(c, x - 5, y - 21 + b, 3.6, '#FFFFFF'); kolo(c, x + 4, y - 21.5 + b, 3.6, '#FFFFFF');
  kolo(c, x - 5, y - 21 + b, 2, '#F6B9C9'); kolo(c, x + 4, y - 21.5 + b, 2, '#F6B9C9');
  kolo(c, x - 2.5, y - 14 + b, 1.2, '#2B2240'); kolo(c, x + 2.5, y - 14.3 + b, 1.2, '#2B2240'); kolo(c, x, y - 12 + b, 1, '#F08AA6');
  // bańka-hełm
  c.fillStyle = 'rgba(180,230,255,0.22)'; c.beginPath(); c.arc(x, y - 16 + b, 12, 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(220,245,255,0.75)'; c.lineWidth = 1.2; c.beginPath(); c.arc(x, y - 16 + b, 12, 0, Math.PI * 2); c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.8)'; c.beginPath(); c.ellipse(x - 5, y - 23 + b, 2.5, 4, -0.6, 0, Math.PI * 2); c.fill();
}

// Co klatkę: blask latarni i okien, pulsująca Koncha, Fasolka, bąbelki.
function rysujSwiatla(c, M) {
  const m = M.dane;
  c.globalCompositeOperation = 'lighter';
  for (const d of m.dekoracje) if (d[0] === 'latarnia')
    poswiata(c, (d[1] + 0.5) * T, (d[2] + 1) * T - 48, 28, 'rgba(255,200,110,1)', 0.22 + 0.05 * Math.sin(czas * 3 + d[1]));
  const sx = (m.skarbiec[0] + 0.5) * T, yd = 8 * T;
  poswiata(c, sx, yd - 30, 46, 'rgba(255,200,120,1)', 0.25);
  poswiata(c, sx, yd - 75, 40 + 4 * Math.sin(czas * 2), 'rgba(255,190,230,1)', 0.28);
  c.globalCompositeOperation = 'source-over';
  rysujFasolke(c, (m.fasolka[0] + 0.5) * T, (m.fasolka[1] + 1) * T - 2);
}
