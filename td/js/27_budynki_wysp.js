// Budynki i ozdoby wysp wg docs/ref_miasto_syren/dekoracje_4.webp (plus własne: pomost, łódka-muszla, sadzawka).
// Każda funkcja: (c, x – środek, y – dół/ziemia, n – numer, opt). Mieszczą się w DEKO_ROZMIAR (10_mapa1.js).
// Płasko, światło z lewej, wąski cień z prawej, bez konturów.

// okno z łukiem bez szprosów, ciemnoniebieskie wnętrze (nisze, arkady)
function nisza(c, x, y, w, h, kol) {
  c.fillStyle = ARCH.obramowanie; lukSciezka(c, x, y, w + 5, h + 3); c.fill();
  c.fillStyle = kol || '#5A5FB8'; lukSciezka(c, x, y, w, h); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.12)'; lukSciezka(c, x - w * 0.18, y, w * 0.3, h - 4); c.fill();
}
function cokolBud(c, x, y, w) {
  c.fillStyle = ARCH.cokolCien; rr(c, x - w / 2, y - 8, w, 8, 2.5); c.fill();
  c.fillStyle = '#DCD4F8'; rr(c, x - w / 2, y - 10, w - 5, 5, 2); c.fill();
}

Object.assign(DEKO, {
  // świątynia z turkusową syreną w środkowej niszy, płaska kopuła z muszlą (Plac Fontanny)
  swiatynia(c, x, y, n) {
    cien(c, x, y, 46);
    cokolBud(c, x, y, 92);
    bryla(c, x - 40, y - 82, x + 40, y - 10, 7);
    for (const k of [-26, 26]) nisza(c, x + k, y - 12, 15, 52);
    // środkowa nisza z poświatą i syreną
    c.fillStyle = ARCH.obramowanie; lukSciezka(c, x, y - 12, 24, 60); c.fill();
    const g = c.createLinearGradient(0, y - 70, 0, y - 12); g.addColorStop(0, 'rgba(153,146,229,0.9)'); g.addColorStop(1, '#4C7FCB');
    c.fillStyle = g; lukSciezka(c, x, y - 12, 19, 56); c.fill();
    syrena(c, x + 3, y - 16, 0.7, 0);
    for (const k of [-38, -13, 13, 38]) kolumna(c, x + k, y - 76, y - 12, 6);
    gzyms(c, x - 44, x + 44, y - 82, true);
    for (const k of [-40, 40]) iglica(c, x + k, y - 88, 11, 3.5);
    bryla(c, x - 30, y - 94, x + 30, y - 86, 5);
    muszlaWachlarz(c, x, y - 88, 12);
    gzyms(c, x - 33, x + 33, y - 94, false);
    kopulaC(c, x, y - 96, 26, 20, 'law');
  },

  // świątynia syren: sztandar z trójzębem, różowa syrena w niszy, niebieska kopuła z muszlą
  swiatyniaSyren(c, x, y, n) {
    cien(c, x, y, 46);
    cokolBud(c, x, y, 90);
    bryla(c, x - 38, y - 80, x + 38, y - 10, 7);
    for (const k of [-24, 24]) nisza(c, x + k, y - 12, 13, 46, '#4E4FA8');
    c.fillStyle = ARCH.obramowanie; lukSciezka(c, x, y - 12, 22, 58); c.fill();
    const g = c.createLinearGradient(0, y - 68, 0, y - 12); g.addColorStop(0, '#9FD8F4'); g.addColorStop(1, '#5B6CC4');
    c.fillStyle = g; lukSciezka(c, x, y - 12, 17, 54); c.fill();
    syrena(c, x + 3, y - 15, 0.68, 2);
    for (const k of [-34, -12, 12, 34]) kolumna(c, x + k, y - 74, y - 12, 5);
    gzyms(c, x - 42, x + 42, y - 80, true);
    for (const k of [-38, 38]) iglica(c, x + k, y - 86, 11, 3.5);
    muszlaWachlarz(c, x, y - 84, 10);
    kopulaC(c, x, y - 90, 22, 22, 'nieb');
    sztandarWiszacy(c, x - 42, y - 76, 16, 40, 'trojzab');
    rysujKoral(c, x + 42, y - 2, n + 3, 0.6, ['#F59AC6', '#E07CB1']);
  },

  // galeria: trzy duże łuki z koralami w środku, trzy kopuły (środkowa z muszlą), bluszcz z prawej
  galeria(c, x, y, n) {
    cien(c, x, y, 62);
    cokolBud(c, x, y, 124);
    bryla(c, x - 56, y - 74, x + 56, y - 10, 8);
    for (const k of [-36, 0, 36]) {
      nisza(c, x + k, y - 12, 26, 52, '#4F55AE');
      rysujKoral(c, x + k - 6, y - 14, n + k, 0.55, ['#D78BE6', '#B26AD8']);
      rysujKoral(c, x + k + 7, y - 14, n + k + 2, 0.45, ['#F59AC6', '#E07CB1']);
    }
    for (const k of [-54, -18, 18, 54]) kolumna(c, x + k, y - 68, y - 12, 6);
    gzyms(c, x - 60, x + 60, y - 74, true);
    kopulaC(c, x - 36, y - 80, 18, 16, 'law'); kopulaC(c, x + 36, y - 80, 18, 16, 'law');
    bryla(c, x - 22, y - 86, x + 22, y - 76, 5);
    kopulaC(c, x, y - 88, 26, 24, 'law');
    muszlaWachlarz(c, x, y - 76, 12);
    bluszcz(c, x + 52, y - 74, 34, n);
    rysujKoral(c, x - 62, y - 1, n + 9, 0.55, ['#F59AC6', '#E07CB1']);
  },

  // kaplica: złote drzwi, dwa okna, wielka różowa muszla nad wejściem, lawendowa kopuła
  kaplica(c, x, y, n) {
    cien(c, x, y, 44);
    cokolBud(c, x, y, 88);
    bryla(c, x - 38, y - 70, x + 38, y - 10, 7);
    c.fillStyle = ARCH.obramowanie; lukSciezka(c, x, y - 10, 26, 40); c.fill();
    const gd = c.createLinearGradient(0, y - 48, 0, y - 10); gd.addColorStop(0, '#FFE9A8'); gd.addColorStop(1, '#F2A940');
    c.fillStyle = gd; lukSciezka(c, x, y - 10, 20, 36); c.fill();
    c.strokeStyle = 'rgba(178,112,30,0.6)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y - 44); c.lineTo(x, y - 11); c.stroke();
    oknoL(c, x - 25, y - 22, 10, 22); oknoL(c, x + 25, y - 22, 10, 22);
    gzyms(c, x - 42, x + 42, y - 70, true);
    muszlaWachlarz(c, x, y - 56, 22);
    perla(c, x, y - 60, 4);
    for (const k of [-38, 38]) iglica(c, x + k, y - 76, 10, 3.2);
    kopulaC(c, x, y - 76, 30, 34, 'law');
  },

  // domek: dwa piętra po dwa okna, płaska kopuła, złote iglice na rogach
  domek(c, x, y, n) {
    const kol = ['law', 'nieb', 'roz'][n % 3];
    cien(c, x, y, 30);
    cokolBud(c, x, y, 58);
    bryla(c, x - 24, y - 66, x + 24, y - 10, 6);
    oknoL(c, x - 10, y - 14, 9, 18); oknoL(c, x + 10, y - 14, 9, 18);
    gzyms(c, x - 26, x + 26, y - 38, false);
    oknoL(c, x - 10, y - 44, 9, 16); oknoL(c, x + 10, y - 44, 9, 16, losZ(n) < 0.3);
    gzyms(c, x - 27, x + 27, y - 66, true);
    for (const k of [-24, 24]) iglica(c, x + k, y - 72, 9, 3);
    kopulaC(c, x, y - 72, 15, 12, kol);
  },

  // kamienica: dwa piętra po trzy okna, płaski dach z iglicami, koral przy ścianie
  kamienica(c, x, y, n) {
    cien(c, x, y, 44);
    cokolBud(c, x, y, 88);
    bryla(c, x - 38, y - 72, x + 38, y - 10, 7);
    for (const k of [-22, 0, 22]) oknoL(c, x + k, y - 14, 10, 20, k === 0 && losZ(n) < 0.4);
    gzyms(c, x - 40, x + 40, y - 42, false);
    for (const k of [-22, 0, 22]) oknoL(c, x + k, y - 48, 10, 18);
    gzyms(c, x - 41, x + 41, y - 72, true);
    c.fillStyle = ARCH.sciana; c.fillRect(x - 28, y - 80, 56, 8);
    for (const k of [-38, 38]) iglica(c, x + k, y - 78, 10, 3.5);
    c.fillStyle = KOPULY.law[1]; c.beginPath(); c.ellipse(x, y - 80, 22, 6, 0, Math.PI, 0); c.fill();
    rysujKoral(c, x + 40, y - 1, n + 5, 0.6, ['#F59AC6', '#E07CB1']);
  },

  // szklarnia: biała podstawa, szklana kopuła z żebrami, korale w środku
  szklarnia(c, x, y, n) {
    cien(c, x, y, 44);
    cokolBud(c, x, y, 90);
    c.fillStyle = ARCH.sciana; c.fillRect(x - 40, y - 28, 80, 20);
    c.fillStyle = ARCH.scianaCien; c.fillRect(x + 32, y - 28, 8, 20);
    gzyms(c, x - 42, x + 42, y - 28, false);
    // szklana kopuła
    c.save();
    c.beginPath(); c.moveTo(x - 38, y - 30); c.bezierCurveTo(x - 40, y - 72, x - 18, y - 84, x, y - 84); c.bezierCurveTo(x + 18, y - 84, x + 40, y - 72, x + 38, y - 30); c.closePath();
    const g = c.createLinearGradient(0, y - 84, 0, y - 30); g.addColorStop(0, 'rgba(206,202,243,0.85)'); g.addColorStop(1, 'rgba(90,160,225,0.75)');
    c.fillStyle = g; c.fill(); c.clip();
    for (let k = -2; k <= 2; k++) rysujKoral(c, x + k * 14, y - 30, n + k, 0.5 + (k % 2 ? 0.1 : 0.25), k % 2 ? ['#F59AC6', '#E07CB1'] : ['#D78BE6', '#B26AD8']);
    c.fillStyle = 'rgba(255,255,255,0.3)'; c.beginPath(); c.ellipse(x - 18, y - 62, 6, 14, -0.4, 0, Math.PI * 2); c.fill();
    c.restore();
    c.strokeStyle = '#F7F3FF'; c.lineWidth = 2.2;
    for (const k of [-0.62, -0.25, 0.25, 0.62]) { c.beginPath(); c.moveTo(x + k * 62, y - 30); c.quadraticCurveTo(x + k * 52, y - 78, x, y - 84); c.stroke(); }
    for (const yy of [-46, -64]) { const w = yy === -46 ? 38 : 28; c.beginPath(); c.ellipse(x, y + yy, w, 4, 0, Math.PI, 0); c.stroke(); }
    c.strokeStyle = KOL.zloto; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x - 38, y - 30); c.lineTo(x + 38, y - 30); c.stroke();
    iglica(c, x, y - 84, 8, 3);
  },

  // latarnia morska: smukła wieża, okrągłe okno, galeria z balustradą, świecąca latarnia, kopuła
  latarniaMorska(c, x, y, n) {
    cien(c, x, y, 26);
    cokolBud(c, x, y, 50);
    c.fillStyle = ARCH.sciana; c.beginPath(); c.moveTo(x - 20, y - 9); c.lineTo(x - 14, y - 100); c.lineTo(x + 14, y - 100); c.lineTo(x + 20, y - 9); c.fill();
    c.fillStyle = ARCH.scianaCien; c.beginPath(); c.moveTo(x + 12, y - 9); c.lineTo(x + 9, y - 100); c.lineTo(x + 14, y - 100); c.lineTo(x + 20, y - 9); c.fill();
    for (const yy of [-40, -72]) { c.fillStyle = '#C9C0F0'; c.fillRect(x - 17 + (yy === -72 ? 2 : 0), y + yy, 32, 3); }
    nisza(c, x - 1, y - 10, 12, 22, '#4E4FA8');
    kolo(c, x - 1, y - 56, 8, ARCH.obramowanie); kolo(c, x - 1, y - 56, 6, KOL.zloto); kolo(c, x - 1, y - 56, 4, KOL.okno);
    oknoL(c, x - 1, y - 80, 7, 12);
    gzyms(c, x - 20, x + 20, y - 100, true);
    balustradka(c, x - 18, x + 18, y - 100, 7);
    // pokój latarni
    c.fillStyle = '#F7F3FF'; c.fillRect(x - 11, y - 124, 22, 22);
    const gl = c.createRadialGradient(x - 2, y - 114, 1, x, y - 113, 12); gl.addColorStop(0, '#FFFFFF'); gl.addColorStop(1, '#FFD979');
    c.fillStyle = gl; c.fillRect(x - 8, y - 122, 16, 18);
    c.fillStyle = KOL.zloto; c.fillRect(x - 1, y - 122, 2, 18);
    kopulaC(c, x, y - 124, 14, 14, 'nieb');
  },

  // rotunda: schodki, cztery smukłe kolumny, kopuła, świecąca perła na misie
  rotunda(c, x, y, n) {
    cien(c, x, y, 42);
    for (let i = 0; i < 2; i++) { c.fillStyle = i ? '#E4DEFA' : ARCH.cokolCien; rr(c, x - 42 + i * 4, y - 6 - i * 5, 84 - i * 8, 6, 2.5); c.fill(); }
    c.fillStyle = 'rgba(153,146,229,0.35)'; c.fillRect(x - 30, y - 62, 60, 50);
    c.fillStyle = ARCH.cokol; c.fillRect(x - 3, y - 26, 6, 14);
    c.fillStyle = '#E4DEFA'; c.beginPath(); c.ellipse(x, y - 27, 11, 4, 0, 0, Math.PI); c.fill();
    c.fillStyle = KOL.zloto; c.fillRect(x - 11, y - 28, 22, 1.6);
    perla(c, x, y - 34, 7);
    for (const k of [-34, -12, 12, 34]) kolumna(c, x + k, y - 62, y - 14, 5);
    gzyms(c, x - 40, x + 40, y - 64, true);
    kopulaC(c, x, y - 68, 38, 20, 'law');
    rysujKoral(c, x - 44, y - 1, n + 2, 0.5, ['#F59AC6', '#E07CB1']);
  },

  // kaskada: dwa filary z perłami, spadająca woda, misa z pianą, korale po bokach
  kaskada(c, x, y, n) {
    cien(c, x, y, 44);
    c.fillStyle = '#B9B0E6'; rr(c, x - 40, y - 12, 80, 12, 5); c.fill();
    c.fillStyle = '#7CC8EE'; c.beginPath(); c.ellipse(x, y - 9, 34, 5, 0, 0, Math.PI * 2); c.fill();
    const g = c.createLinearGradient(0, y - 78, 0, y - 8); g.addColorStop(0, '#B6B1ED'); g.addColorStop(1, 'rgba(70,180,235,0.9)');
    c.fillStyle = g; c.fillRect(x - 20, y - 76, 40, 66);
    c.fillStyle = 'rgba(255,255,255,0.45)'; for (const k of [-12, -2, 9]) c.fillRect(x + k, y - 72, 2, 54);
    elipsa(c, x, y - 10, 24, 4, 'rgba(240,239,251,0.8)');
    for (const k of [-28, 28]) { slup(c, x + k, y - 6, 14, 76); perla(c, x + k, y - 86, 5); }
    c.fillStyle = '#E4DEFA'; c.fillRect(x - 26, y - 80, 52, 6);
    c.fillStyle = KOL.zloto; c.fillRect(x - 26, y - 75, 52, 1.5);
    rysujKoral(c, x - 42, y - 1, n, 0.6, ['#D78BE6', '#B26AD8']);
    rysujKoral(c, x + 42, y - 1, n + 4, 0.6, ['#F59AC6', '#E07CB1']);
  },

  // brama z muszlą i dwoma sztandarami z trójzębem
  bramaMuszli(c, x, y, n) {
    cien(c, x, y, 58);
    for (const k of [-44, 44]) {
      c.fillStyle = KAM.cien; rr(c, x + k - 13, y - 8, 26, 8, 2); c.fill();
      bryla(c, x + k - 11, y - 64, x + k + 11, y - 8, 5);
      gzyms(c, x + k - 14, x + k + 14, y - 64, false);
    }
    c.strokeStyle = ARCH.sciana; c.lineWidth = 12; c.beginPath(); c.arc(x, y - 58, 36, Math.PI, 0); c.stroke();
    c.strokeStyle = ARCH.scianaCien; c.lineWidth = 3; c.beginPath(); c.arc(x, y - 58, 30, Math.PI, 0); c.stroke();
    c.fillStyle = ARCH.sciana; c.fillRect(x - 56, y - 72, 112, 10);
    gzyms(c, x - 58, x + 58, y - 72, true);
    muszlaWachlarz(c, x, y - 70, 18);
    perla(c, x, y - 74, 3.5);
    for (const k of [-54, 54]) iglica(c, x + k, y - 78, 8, 3);
    for (const k of [-44, 44]) sztandarWiszacy(c, x + k, y - 58, 16, 36, 'trojzab');
  },

  // szyld: złoty słup z ramieniem i wiszącą tabliczką z muszlą
  szyld(c, x, y, n) {
    cien(c, x, y, 10);
    c.fillStyle = KOL.zlotoCiemne; rr(c, x - 6, y - 6, 12, 6, 2); c.fill();
    c.fillStyle = KOL.zloto; c.fillRect(x - 2, y - 84, 4, 80); c.fillRect(x - 2, y - 82, 22, 3);
    perla(c, x, y - 86, 3);
    c.strokeStyle = KOL.zlotoCiemne; c.lineWidth = 1; c.beginPath(); c.moveTo(x + 7, y - 79); c.lineTo(x + 7, y - 72); c.moveTo(x + 17, y - 79); c.lineTo(x + 17, y - 72); c.stroke();
    c.fillStyle = KOL.zloto; rr(c, x + 1, y - 73, 22, 18, 4); c.fill();
    c.fillStyle = '#3E3A8F'; rr(c, x + 3, y - 71, 18, 14, 3); c.fill();
    muszlaWachlarz(c, x + 12, y - 61, 6);
  },

  lawka(c, x, y) { lawkaMuszla(c, x, y - 2); },
  misa(c, x, y, n) { c.save(); c.translate(x, y); c.scale(1.5, 1.5); misaKoral(c, 0, 0, n); c.restore(); },

  // sadzawka: okrągły basen z lawendowym brzegiem, liście i perła
  sadzawka(c, x, y, n) {
    elipsa(c, x, y - 8, 30, 10, ARCH.cokolCien);
    elipsa(c, x, y - 10, 30, 10, '#E4DEFA');
    elipsa(c, x, y - 10, 25, 7.5, '#5FB6E0');
    elipsa(c, x + 3, y - 9, 20, 5, '#4A98D6');
    elipsa(c, x - 10, y - 12, 5, 2, 'rgba(255,255,255,0.5)');
    elipsa(c, x + 9, y - 10, 5, 2.2, '#554CB8'); elipsa(c, x - 6, y - 8, 4, 1.8, '#473FA3');
    perla(c, x + 2, y - 12, 2.6);
  },

  // pomost (własny): deski w głąb wody, słupki z perłami, lina, latarenka na końcu
  pomost(c, x, y, n) {
    const y0 = y - 58;
    c.fillStyle = 'rgba(20,12,64,0.3)'; c.fillRect(x - 15, y0 + 4, 34, y - y0);
    for (let yy = y0, r = 0; yy < y; yy += 7, r++) {
      c.fillStyle = r % 2 ? '#B7A6E8' : '#C9BBF2'; c.fillRect(x - 17, yy, 34, 6);
      c.fillStyle = 'rgba(60,40,130,0.35)'; c.fillRect(x - 17 + (r * 13) % 30, yy, 1.2, 6);
    }
    c.fillStyle = '#7F70C8'; c.fillRect(x - 17, y0 + 6, 34, 3);
    for (const k of [-17, 17]) for (const yy of [y0 + 2, y0 + 30]) { c.fillStyle = '#8A7CD0'; c.fillRect(x + k - 2.5, yy - 10, 5, 16); perla(c, x + k, yy - 12, 2.4); }
    c.strokeStyle = 'rgba(255,240,210,0.8)'; c.lineWidth = 1;
    for (const k of [-17, 17]) { c.beginPath(); c.moveTo(x + k, y0 - 8); c.quadraticCurveTo(x + k, y0 + 10, x + k, y0 + 20); c.stroke(); }
    c.fillStyle = KOL.zloto; c.fillRect(x + 15, y0 - 24, 2, 18);
    latarenka(c, x + 16, y0 - 24, 4);
  },

  // łódka-muszla (własna): różowy kadłub-muszla, maszt z żaglem-sztandarem, latarenka
  lodka(c, x, y, n) {
    y += 10;   // kołysze się niżej, w zatoce
    elipsa(c, x, y + 1, 34, 5, 'rgba(236,235,250,0.35)');
    c.fillStyle = '#E07CB1'; c.beginPath(); c.ellipse(x, y - 8, 30, 12, 0, 0, Math.PI); c.fill();
    c.fillStyle = '#F6A9CF'; c.beginPath(); c.ellipse(x, y - 8, 30, 9, 0, 0, Math.PI); c.fill();
    c.strokeStyle = '#E07CB1'; c.lineWidth = 1.2;
    for (let k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(x + k * 8, y - 8); c.lineTo(x + k * 6, y + 1); c.stroke(); }
    c.fillStyle = KOL.zloto; rr(c, x - 31, y - 10, 62, 3, 1.5); c.fill();
    c.fillStyle = '#E4DEFA'; c.fillRect(x - 1.5, y - 44, 3, 36);
    c.fillStyle = '#F4EFFF'; c.beginPath(); c.moveTo(x + 2, y - 42); c.quadraticCurveTo(x + 22, y - 32, x + 2, y - 14); c.fill();
    muszlaGodlo(c, x + 9, y - 28, 0.45, KOL.zloto, '#F59AC6');
    perla(c, x, y - 46, 2.4);
    c.fillStyle = KOL.zloto; c.fillRect(x - 24, y - 22, 1.6, 12); latarenka(c, x - 23, y - 22, 3.2);
  }
});

// gdzie świecą nowe budynki (przesunięcia od dolnego środka) – czyta rysujSwiatla
Object.assign(SWIATLA_DEKO, {
  latarniaMorska: [[0, -113, 42]], rotunda: [[0, -34, 22]], kaplica: [[0, -26, 22]], lodka: [[-23, -16, 14]],
  pomost: [[16, -76, 14]], szklarnia: [[0, -50, 30]]
});
