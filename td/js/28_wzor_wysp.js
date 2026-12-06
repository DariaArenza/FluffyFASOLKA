// Ozdoby z wzoru mapy (docs/ref_miasto_syren/mapa_wzor_wyspy.webp): różowe drzewo koralowe, ruiny kolumn,
// kramik z żaglem-markizą, obserwatorium z globusem, skalne schody, głaz, duży kryształ.
// Każda funkcja: (c, x – środek, y – dół/ziemia, n – numer, opt). Rozmiary w DEKO_ROZMIAR (10_mapa1.js).

// kępa „liści” drzewa koralowego: kilka kół w trzech odcieniach różu
function kepaKoral(c, x, y, r, n) {
  const kol = ['#C9579A', '#E879B4', '#F7A6CF'];
  for (let w = 0; w < 3; w++) for (let k = 0; k < 6; k++) {
    const a = k / 6 * Math.PI * 2 + n + w, d = r * (0.55 - w * 0.15);
    kolo(c, x + Math.cos(a) * d - w * 2, y + Math.sin(a) * d * 0.6 - w * 3, r * (0.42 - w * 0.06), kol[w]);
  }
  for (let k = 0; k < 4; k++) kolo(c, x - r * 0.3 + losZ(n + k) * r * 0.6, y - r * 0.35 + losZ(n * 2 + k) * r * 0.3, 1.6, '#FFE0F0');
}

Object.assign(DEKO, {
  // drzewo koralowe: fioletowy pień z gałęziami i szeroka różowa korona
  drzewoKoral(c, x, y, n) {
    cien(c, x, y, 46);
    c.strokeStyle = '#4B3A92'; c.lineCap = 'round';
    c.lineWidth = 11; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - 6, y - 40, x + 4, y - 66); c.stroke();
    c.lineWidth = 6;
    for (const [dx, dy, ex, ey] of [[2, -50, -38, -84], [4, -60, 36, -92], [0, -40, 44, -62], [-2, -34, -46, -56]]) {
      c.beginPath(); c.moveTo(x + dx, y + dy); c.quadraticCurveTo(x + (dx + ex) / 2, y + ey + 10, x + ex, y + ey); c.stroke();
    }
    c.strokeStyle = '#6A55B8'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 3, y - 4); c.quadraticCurveTo(x - 8, y - 40, x + 1, y - 62); c.stroke();
    for (const [dx, dy, r] of [[-44, -58, 22], [46, -64, 22], [-34, -88, 26], [34, -96, 26], [0, -104, 30], [0, -78, 24]]) kepaKoral(c, x + dx, y + dy, r, n + dx);
  },

  // ruiny: trzy kolumny (jedna złamana) na spękanym cokole, kawałek belki i bluszcz
  ruiny(c, x, y, n) {
    cien(c, x, y, 30);
    c.fillStyle = KAM.cien; rr(c, x - 30, y - 9, 60, 9, 3); c.fill();
    c.fillStyle = KAM.sr; rr(c, x - 28, y - 12, 56, 6, 2.5); c.fill();
    c.fillStyle = 'rgba(80,60,150,0.35)'; c.fillRect(x - 4, y - 12, 1.2, 9);
    kolumna(c, x - 19, y - 52, y - 12, 7);
    kolumna(c, x, y - 52, y - 12, 7);
    kolumna(c, x + 19, y - 30, y - 12, 7);
    c.fillStyle = ARCH.obramowanie; c.beginPath(); c.moveTo(x + 14, y - 31); c.lineTo(x + 18, y - 35); c.lineTo(x + 21, y - 31); c.lineTo(x + 24, y - 34); c.lineTo(x + 24, y - 30); c.lineTo(x + 14, y - 30); c.fill();
    c.fillStyle = ARCH.obramowanie; rr(c, x - 26, y - 60, 34, 8, 2); c.fill();
    c.fillStyle = ARCH.scianaCien; c.fillRect(x - 26, y - 53, 34, 2);
    c.fillStyle = KOL.zloto; c.fillRect(x - 26, y - 57, 34, 1.4);
    c.fillStyle = KAM.sr; c.beginPath(); c.moveTo(x + 22, y - 4); c.lineTo(x + 31, y - 10); c.lineTo(x + 36, y - 3); c.closePath(); c.fill();
    bluszcz(c, x - 21, y - 56, 34, n);
    bluszcz(c, x + 2, y - 52, 16, n + 2);
  },

  // kramik: stolik ze słojami i muszlami, dwa słupki z latarenkami, kremowy żagiel rozpięty ukośnie
  kramik(c, x, y, n) {
    cien(c, x, y, 54);
    c.fillStyle = '#8A5A3C'; c.fillRect(x - 48, y - 62, 3, 60); c.fillRect(x + 44, y - 82, 3, 80);
    c.fillStyle = 'rgba(60,40,90,0.25)'; c.beginPath(); c.moveTo(x - 46, y - 60); c.lineTo(x + 46, y - 80); c.lineTo(x + 40, y - 40); c.closePath(); c.fill();
    const g = c.createLinearGradient(x - 46, y - 60, x + 46, y - 40);
    g.addColorStop(0, '#FFF6E2'); g.addColorStop(1, '#E9D8BC');
    c.fillStyle = g; c.beginPath(); c.moveTo(x - 46, y - 62); c.quadraticCurveTo(x, y - 60, x + 46, y - 82); c.quadraticCurveTo(x + 14, y - 58, x + 40, y - 42); c.quadraticCurveTo(x - 4, y - 50, x - 46, y - 62); c.fill();
    c.strokeStyle = '#C9B28E'; c.lineWidth = 1; c.beginPath(); c.moveTo(x - 46, y - 62); c.lineTo(x + 40, y - 42); c.stroke();
    // stolik
    c.fillStyle = '#7A4C33'; c.fillRect(x - 30, y - 22, 4, 20); c.fillRect(x + 22, y - 22, 4, 20);
    c.fillStyle = '#A8704A'; rr(c, x - 34, y - 26, 64, 7, 2); c.fill();
    c.fillStyle = '#C98E5E'; c.fillRect(x - 34, y - 26, 64, 2);
    // słoje i muszle na stoliku
    for (const [dx, kol] of [[-24, '#F7A6CF'], [-12, '#ABA5EA'], [10, '#FFE39A']]) {
      c.fillStyle = 'rgba(230,245,255,0.85)'; rr(c, x + dx - 5, y - 38, 10, 12, 3); c.fill();
      c.fillStyle = kol; rr(c, x + dx - 4, y - 33, 8, 6, 2); c.fill();
      c.fillStyle = '#B07A4A'; c.fillRect(x + dx - 4, y - 40, 8, 2.5);
    }
    muszlaGodlo(c, x + 22, y - 30, 0.4, '#F59AC6', '#E07CB1');
    perla(c, x - 1, y - 30, 3.2);
    // latarenki na słupkach i skrzynka obok
    latarenka(c, x - 46, y - 66, 4); latarenka(c, x + 46, y - 86, 4);
    c.fillStyle = '#8A5A3C'; rr(c, x + 30, y - 12, 16, 12, 2); c.fill();
    c.fillStyle = '#A8704A'; c.fillRect(x + 30, y - 12, 16, 3);
  },

  // obserwatorium: okrągła wieżyczka z drzwiami i oknami, na dachu złoty pierścień z niebieskim globusem
  obserwatorium(c, x, y, n) {
    cien(c, x, y, 40);
    for (let i = 0; i < 2; i++) { c.fillStyle = i ? '#E4DEFA' : ARCH.cokolCien; rr(c, x - 36 + i * 4, y - 7 - i * 5, 72 - i * 8, 7, 2.5); c.fill(); }
    bryla(c, x - 26, y - 60, x + 26, y - 12, 9);
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x - 24, y - 60, 3, 48);
    oknoL(c, x, y - 12, 16, 26);
    oknoL(c, x - 15, y - 38, 7, 12); oknoL(c, x + 13, y - 38, 7, 12);
    gzyms(c, x - 30, x + 30, y - 60, true);
    c.fillStyle = ARCH.sciana; rr(c, x - 20, y - 74, 40, 12, 3); c.fill();
    c.fillStyle = ARCH.scianaCien; c.fillRect(x + 12, y - 74, 8, 12);
    // globus w pierścieniach
    const gy = y - 100;
    c.fillStyle = KOL.zloto; c.fillRect(x - 2, y - 82, 4, 10);
    const g = c.createRadialGradient(x - 6, gy - 6, 2, x, gy, 18);
    g.addColorStop(0, '#BFEAFF'); g.addColorStop(0.5, '#4E8FE0'); g.addColorStop(1, '#2A4FA8');
    c.fillStyle = g; c.beginPath(); c.arc(x, gy, 17, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(x, gy, 17, 6, 0, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = KOL.zloto; c.lineWidth = 2.6;
    c.beginPath(); c.ellipse(x, gy, 24, 9, -0.45, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.ellipse(x, gy, 8, 22, 0.3, 0, Math.PI * 2); c.stroke();
    c.fillStyle = KOL.zlotoCiemne; c.fillRect(x - 10, y - 80, 20, 3);
    kolo(c, x + 19, gy - 18, 2.6, '#FFF6D8');
  },

  // skalne schody schodzące w lewo w dół, z jasnymi stopniami
  schodySkalne(c, x, y, n) {
    for (let i = 0; i < 6; i++) {
      const sx = x - 26 + i * 9, sy = y - i * 7;
      c.fillStyle = '#5A4AA6'; c.fillRect(sx, sy - 6, 22, 8);
      c.fillStyle = '#C8BEF2'; rr(c, sx, sy - 8, 22, 4, 1.5); c.fill();
    }
    c.fillStyle = '#B9AFEC'; c.fillRect(x + 24, y - 52, 4, 46);
    perla(c, x + 26, y - 55, 3.5);
  },

  // głaz: dwa fioletowe kamienie z jasnym połyskiem
  glaz(c, x, y, n) {
    elipsa(c, x + 2, y + 1, 15, 4, 'rgba(20,10,60,0.35)');
    c.fillStyle = '#4A3C93'; c.beginPath(); c.moveTo(x - 14, y); c.lineTo(x - 11, y - 14); c.lineTo(x - 2, y - 20); c.lineTo(x + 6, y - 12); c.lineTo(x + 4, y); c.fill();
    c.fillStyle = '#6E5DBD'; c.beginPath(); c.moveTo(x - 11, y - 14); c.lineTo(x - 2, y - 20); c.lineTo(x - 2, y - 8); c.lineTo(x - 12, y - 4); c.fill();
    c.fillStyle = '#5A4AA6'; c.beginPath(); c.moveTo(x + 2, y); c.lineTo(x + 6, y - 9); c.lineTo(x + 14, y - 7); c.lineTo(x + 15, y); c.fill();
    c.fillStyle = '#9E90E0'; c.fillRect(x - 8, y - 15, 3, 2);
  },

  // duży kryształ: turkusowe i różowe słupy na kamieniu
  krysztalD(c, x, y, n) {
    elipsa(c, x, y + 1, 16, 4, 'rgba(20,10,60,0.35)');
    c.fillStyle = '#4A3C93'; c.beginPath(); c.ellipse(x, y - 3, 14, 6, 0, 0, Math.PI * 2); c.fill();
    for (const [dx, h, kol, kj] of [[-7, 22, '#655BD8', '#C9C5F2'], [3, 32, '#837AE0', '#DDDBF6'], [10, 18, '#F08CC4', '#FFD0EA']]) {
      c.fillStyle = kol; c.beginPath(); c.moveTo(x + dx - 4, y - 4); c.lineTo(x + dx - 4, y - h + 6); c.lineTo(x + dx, y - h); c.lineTo(x + dx + 4, y - h + 6); c.lineTo(x + dx + 4, y - 4); c.fill();
      c.fillStyle = kj; c.beginPath(); c.moveTo(x + dx - 4, y - 4); c.lineTo(x + dx - 4, y - h + 6); c.lineTo(x + dx, y - h); c.lineTo(x + dx, y - 4); c.fill();
    }
  }
});

Object.assign(SWIATLA_DEKO, { obserwatorium: [[0, -100, 30]], kramik: [[-46, -60, 14], [46, -80, 14]] });
