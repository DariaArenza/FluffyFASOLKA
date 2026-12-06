// Architektura Miasta Syren: wspólne elementy budynków (okna łukowe, kolumny, gzymsy z perłami, balustrady,
// kopuły cebulaste, iglice) oraz z nich złożone: dom, altana z syreną, ruina akweduktu i pałac z Konchą.
// Dopisuje DEKO.dom / DEKO.altana / DEKO.luk do obiektu z 21_rysuj_dekoracje.js (ten plik ładuje się po nim).
// Płasko (flat-lay): jasna ściana od światła z lewej, wąski cień po prawej, bez konturów.

const ARCH = {
  sciana: '#EFEAFF', scianaCien: '#CBC1F1', cokol: '#9A8EDB', cokolCien: '#7D70C8',
  obramowanie: '#FBF8FF', wnetrze: '#4A3B98', roz: '#F6A9CF', rozCien: '#E07CB1', rozJasny: '#FFD6EA'
};

// ścieżka łuku: prostokąt z półkolem u góry (x – środek, y – dół)
function lukSciezka(c, x, y, w, h) {
  const r = w / 2;
  c.beginPath(); c.moveTo(x - r, y); c.lineTo(x - r, y - h + r); c.arc(x, y - h + r, r, Math.PI, 0); c.lineTo(x + r, y); c.closePath();
}

// okno łukowe ze szprosami i świecącą szybą
function oknoL(c, x, y, w, h, zgaszone) {
  c.fillStyle = ARCH.obramowanie; lukSciezka(c, x, y + 1, w + 5, h + 3.5); c.fill();
  c.fillStyle = ARCH.wnetrze; lukSciezka(c, x, y, w, h); c.fill();
  if (!zgaszone) {
    const g = c.createLinearGradient(0, y - h, 0, y);
    g.addColorStop(0, '#FFF3C4'); g.addColorStop(1, '#F7BE58');
    c.fillStyle = g; lukSciezka(c, x, y - 1, w - 3, h - 2.5); c.fill();
    c.strokeStyle = 'rgba(178,112,30,0.65)'; c.lineWidth = Math.max(0.8, w / 14);
    c.beginPath(); c.moveTo(x, y - h + 2); c.lineTo(x, y - 1); c.moveTo(x - w / 2 + 1.5, y - h + w / 2); c.lineTo(x + w / 2 - 1.5, y - h + w / 2); c.stroke();
  }
  c.fillStyle = KOL.zloto; rr(c, x - w / 2 - 3, y, w + 6, 2.6, 1.2); c.fill();
}

// kolumna: trzon z cieniem, kapitel i baza
function kolumna(c, x, y0, y1, w) {
  c.fillStyle = ARCH.obramowanie; c.fillRect(x - w / 2, y0, w, y1 - y0);
  c.fillStyle = ARCH.scianaCien; c.fillRect(x + w / 2 - w * 0.35, y0, w * 0.35, y1 - y0);
  c.fillStyle = 'rgba(150,135,215,0.35)'; c.fillRect(x - 0.5, y0 + 4, 1, y1 - y0 - 8);
  c.fillStyle = ARCH.obramowanie; rr(c, x - w / 2 - 2.5, y0 - 4, w + 5, 5, 2); c.fill(); rr(c, x - w / 2 - 2.5, y1 - 2, w + 5, 5, 2); c.fill();
  c.fillStyle = KOL.zloto; c.fillRect(x - w / 2 - 2.5, y0, w + 5, 1.6);
}

// gzyms: kremowy pas, złota linia, rząd perełek
function gzyms(c, x0, x1, y, perly) {
  c.fillStyle = ARCH.obramowanie; rr(c, x0, y - 6, x1 - x0, 7, 2.5); c.fill();
  c.fillStyle = ARCH.scianaCien; c.fillRect(x0 + 2, y + 1, x1 - x0 - 4, 2.5);
  c.fillStyle = KOL.zloto; c.fillRect(x0 + 1, y - 1.5, x1 - x0 - 2, 1.6);
  if (perly) for (let k = x0 + 5; k <= x1 - 4; k += 7) kolo(c, k, y + 5.5, 1.7, '#FFF8E6');
}

// balustrada z tralkami
function balustradka(c, x0, x1, y, h) {
  c.fillStyle = ARCH.scianaCien; c.fillRect(x0, y - 2, x1 - x0, 3);
  c.fillStyle = ARCH.obramowanie;
  for (let k = x0 + 3; k <= x1 - 3; k += 5) { rr(c, k - 1.6, y - h + 2, 3.2, h - 3, 1.6); c.fill(); }
  rr(c, x0 - 1, y - h - 1, x1 - x0 + 2, 4, 2); c.fill();
  c.fillStyle = KOL.zloto; c.fillRect(x0, y - h + 2, x1 - x0, 1);
}

// złota iglica z perłą
function iglica(c, x, y, h, r) {
  r = r || 4;
  c.fillStyle = KOL.zlotoCiemne; c.beginPath(); c.moveTo(x - r, y); c.lineTo(x, y - h); c.lineTo(x + r, y); c.fill();
  c.fillStyle = KOL.zloto; c.beginPath(); c.moveTo(x - r, y); c.lineTo(x, y - h); c.lineTo(x + r * 0.15, y); c.fill();
  perla(c, x, y - h - 2, Math.max(1.8, r * 0.55));
}

// kopuła cebulasta (kolor: 'nieb' | 'roz' | 'law'), y – podstawa
const KOPULY = {
  nieb: ['#A6DDF7', '#62AEE4', '#3B74C0'], roz: ['#FFD3E8', '#F59AC6', '#D06BA6'], law: ['#E6DEFF', '#B9A8F0', '#8A76D6']
};
function kopulaC(c, x, y, rx, ry, kol) {
  const p = KOPULY[kol] || KOPULY.nieb;
  const g = c.createLinearGradient(x - rx, 0, x + rx, 0);
  g.addColorStop(0, p[0]); g.addColorStop(0.45, p[1]); g.addColorStop(1, p[2]);
  c.fillStyle = g; c.beginPath(); c.moveTo(x - rx, y);
  c.bezierCurveTo(x - rx * 1.15, y - ry * 0.55, x - rx * 0.25, y - ry * 0.7, x, y - ry);
  c.bezierCurveTo(x + rx * 0.25, y - ry * 0.7, x + rx * 1.15, y - ry * 0.55, x + rx, y); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1;
  for (const k of [-0.5, 0.5]) { c.beginPath(); c.moveTo(x + rx * k, y); c.quadraticCurveTo(x + rx * k * 0.9, y - ry * 0.55, x, y - ry); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,0.4)'; c.beginPath(); c.ellipse(x - rx * 0.45, y - ry * 0.4, rx * 0.13, ry * 0.2, -0.4, 0, Math.PI * 2); c.fill();
  c.fillStyle = KOL.zloto; rr(c, x - rx - 2, y - 2, rx * 2 + 4, 4, 2); c.fill();
  iglica(c, x, y - ry + 1, Math.max(6, ry * 0.4), Math.max(2, rx * 0.12));
}

// stożkowy daszek wieżyczki
function daszek(c, x, y, rx, h, kol) {
  const p = KOPULY[kol] || KOPULY.roz;
  c.fillStyle = p[2]; c.beginPath(); c.moveTo(x - rx, y); c.quadraticCurveTo(x - rx * 0.2, y - h * 0.45, x, y - h); c.quadraticCurveTo(x + rx * 0.2, y - h * 0.45, x + rx, y); c.fill();
  c.fillStyle = p[1]; c.beginPath(); c.moveTo(x - rx, y); c.quadraticCurveTo(x - rx * 0.2, y - h * 0.45, x, y - h); c.lineTo(x + rx * 0.25, y); c.fill();
  c.fillStyle = KOL.zloto; rr(c, x - rx - 1.5, y - 1.5, rx * 2 + 3, 3, 1.5); c.fill();
  perla(c, x, y - h - 1.5, 2);
}

// ściana bryły z cieniem po prawej
function bryla(c, x0, y0, x1, y1, cienW) {
  c.fillStyle = ARCH.sciana; c.fillRect(x0, y0, x1 - x0, y1 - y0);
  c.fillStyle = ARCH.scianaCien; c.fillRect(x1 - (cienW || 6), y0, cienW || 6, y1 - y0);
}

// smukła wieżyczka (x – środek, y0 – góra, y1 – dół)
function wiezyczka(c, x, y0, y1, w, kol, stozek) {
  bryla(c, x - w / 2, y0, x + w / 2, y1, w * 0.25);
  const ile = Math.max(1, Math.floor((y1 - y0 - 14) / 34));
  for (let i = 0; i < ile; i++) oknoL(c, x - w * 0.06, y0 + 30 + i * 34, w * 0.36, 20);
  gzyms(c, x - w / 2 - 3, x + w / 2 + 3, y0, true);
  if (stozek) daszek(c, x, y0 - 6, w / 2 + 2, w * 1.3, kol);
  else kopulaC(c, x, y0 - 6, w / 2 + 2, w * 0.85, kol);
}

// wachlarz muszli (x – środek dołu, r – promień); żeberka jasne/ciemne na zmianę, ząbkowany brzeg
function muszlaWachlarz(c, x, y, r, kol) {
  const n = 9;
  for (let i = 0; i < n; i++) {
    const a0 = Math.PI + i / n * Math.PI, a1 = Math.PI + (i + 1) / n * Math.PI, am = (a0 + a1) / 2;
    c.fillStyle = i % 2 ? (kol ? kol[0] : ARCH.roz) : (kol ? kol[1] : ARCH.rozJasny);
    c.beginPath(); c.moveTo(x, y);
    c.lineTo(x + Math.cos(a0) * r, y + Math.sin(a0) * r);
    c.quadraticCurveTo(x + Math.cos(am) * r * 1.12, y + Math.sin(am) * r * 1.12, x + Math.cos(a1) * r, y + Math.sin(a1) * r);
    c.closePath(); c.fill();
  }
  c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.ellipse(x - r * 0.35, y - r * 0.55, r * 0.12, r * 0.22, -0.6, 0, Math.PI * 2); c.fill();
}

Object.assign(DEKO, {
  dom(c, x, y, n) {   // kamienica: cokół, dwa piętra okien łukowych, balkon, kopuła na bębnie, wieżyczka
    const kol = ['nieb', 'roz', 'law'][Math.floor(losZ(n + 5) * 3)];
    const strona = losZ(n + 7) > 0.5 ? 1 : -1;
    cien(c, x, y, 46);
    // boczna wieżyczka (za bryłą)
    wiezyczka(c, x + strona * 33, y - 96, y - 8, 16, kol === 'roz' ? 'law' : 'roz', true);
    // cokół
    c.fillStyle = ARCH.cokolCien; rr(c, x - 40, y - 12, 80, 12, 3); c.fill();
    c.fillStyle = ARCH.cokol; rr(c, x - 40, y - 12, 74, 10, 3); c.fill();
    // bryła
    bryla(c, x - 34, y - 80, x + 34, y - 10, 7);
    for (const k of [-34, 30]) { c.fillStyle = ARCH.obramowanie; c.fillRect(x + k, y - 80, 4, 70); }
    // parter: drzwi z markizą i dwa okna
    c.fillStyle = ARCH.obramowanie; lukSciezka(c, x, y - 10, 22, 34); c.fill();
    c.fillStyle = ARCH.wnetrze; lukSciezka(c, x, y - 10, 17, 30); c.fill();
    const gd = c.createLinearGradient(0, y - 38, 0, y - 10); gd.addColorStop(0, '#FFE9A8'); gd.addColorStop(1, '#F2A940');
    c.fillStyle = gd; lukSciezka(c, x, y - 10, 13, 27); c.fill();
    kolo(c, x + 3, y - 22, 1.2, KOL.zlotoCiemne);
    oknoL(c, x - 20, y - 18, 10, 20); oknoL(c, x + 18, y - 18, 10, 20);
    // gzyms i balkon
    gzyms(c, x - 38, x + 38, y - 46, false);
    balustradka(c, x - 16, x + 16, y - 46, 8);
    // piętro: trzy okna i różowa muszla nad środkowym
    oknoL(c, x - 21, y - 54, 9, 18); oknoL(c, x + 19, y - 54, 9, 18); oknoL(c, x, y - 54, 11, 20, losZ(n) < 0.2);
    muszlaWachlarz(c, x, y - 74, 9);
    // gzyms dachu z perłami, attyka z iglicami
    gzyms(c, x - 39, x + 39, y - 80, true);
    for (const k of [-34, 34]) { if (k * strona < 0) iglica(c, x + k, y - 86, 12, 3.5); }
    // bęben i kopuła
    bryla(c, x - 15, y - 94, x + 15, y - 86, 4);
    for (const k of [-8, 0, 8]) { c.fillStyle = KOL.okno; rr(c, x + k - 2, y - 93, 4, 6, 2); c.fill(); }
    gzyms(c, x - 18, x + 18, y - 94, false);
    kopulaC(c, x, y - 98, 19, 22, kol);
    // girlanda z perełek pod balkonem
    for (let k = -14; k <= 14; k += 4) perla(c, x + k, y - 38 + Math.cos(k / 14 * Math.PI / 2) * 3, 1.5);
  },

  altana(c, x, y, n) {   // altana: schody, cztery kolumny z łukami, muszla w szczycie, kopuła z latarnią, posąg syreny
    const kol = losZ(n + 2) > 0.5 ? 'nieb' : 'law';
    cien(c, x, y, 48);
    // schody
    for (let i = 0; i < 3; i++) {
      const w = 96 - i * 8, yy = y - 4 - i * 4;
      c.fillStyle = ARCH.cokolCien; c.fillRect(x - w / 2, yy, w, 4);
      c.fillStyle = i % 2 ? ARCH.sciana : '#DCD4F8'; c.fillRect(x - w / 2, yy - 1, w - 4, 3.5);
    }
    // wnętrze – turkusowa poświata i posąg
    const gw = c.createLinearGradient(0, y - 86, 0, y - 16);
    gw.addColorStop(0, 'rgba(120,225,245,0.55)'); gw.addColorStop(1, 'rgba(70,160,220,0.25)');
    c.fillStyle = gw; c.fillRect(x - 34, y - 84, 68, 68);
    c.fillStyle = ARCH.cokol; rr(c, x - 10, y - 24, 20, 8, 2); c.fill();
    c.fillStyle = ARCH.sciana; rr(c, x - 12, y - 27, 24, 4, 2); c.fill();
    syrena(c, x + 2, y - 26, 0.95, '#57D2E0', '#E9E5FC');
    // łuki między kolumnami z perłą w zworniku
    c.strokeStyle = ARCH.obramowanie; c.lineWidth = 5;
    for (const k of [-25.5, 0, 25.5]) {
      c.beginPath(); c.arc(x + k, y - 74, 10.5, Math.PI, 0); c.stroke();
      perla(c, x + k, y - 86, 2.2);
    }
    for (const k of [-38, -13, 13, 38]) kolumna(c, x + k, y - 82, y - 16, 8);
    // belkowanie i balustrada
    gzyms(c, x - 47, x + 47, y - 88, true);
    c.fillStyle = ARCH.sciana; c.fillRect(x - 44, y - 98, 88, 10);
    c.fillStyle = ARCH.scianaCien; c.fillRect(x + 36, y - 98, 8, 10);
    for (let k = -36; k <= 36; k += 12) { c.fillStyle = KOL.zloto; c.beginPath(); c.moveTo(x + k, y - 95); c.lineTo(x + k + 3, y - 92); c.lineTo(x + k, y - 89); c.lineTo(x + k - 3, y - 92); c.fill(); }
    gzyms(c, x - 48, x + 48, y - 98, false);
    balustradka(c, x - 46, x - 24, y - 98, 8); balustradka(c, x + 24, x + 46, y - 98, 8);
    for (const k of [-46, 46]) iglica(c, x + k, y - 104, 11, 3.5);
    // muszla w szczycie i kopuła z latarnią
    bryla(c, x - 24, y - 112, x + 24, y - 98, 5);
    muszlaWachlarz(c, x, y - 99, 13);
    gzyms(c, x - 27, x + 27, y - 112, false);
    kopulaC(c, x, y - 116, 26, 26, kol);
  },

  luk(c, x, y, n) {     // ruina akweduktu: dwa łuki, pęknięcia, kelp i koral na szczycie
    cien(c, x, y, 44);
    c.fillStyle = ARCH.cokolCien; rr(c, x - 44, y - 8, 88, 8, 3); c.fill();
    // filary
    for (const k of [-38, -4, 30]) {
      c.fillStyle = '#C9BFF0'; c.fillRect(x + k, y - 84, 10, 78);
      c.fillStyle = '#E8E2FB'; c.fillRect(x + k, y - 84, 4, 78);
      c.fillStyle = ARCH.obramowanie; rr(c, x + k - 2, y - 14, 14, 6, 2); c.fill();
    }
    // łuki (prawy częściowo zawalony)
    c.strokeStyle = '#B7ACEA'; c.lineWidth = 8;
    c.beginPath(); c.arc(x - 16, y - 84, 17, Math.PI, 0); c.stroke();
    c.beginPath(); c.arc(x + 18, y - 84, 17, Math.PI, Math.PI * 1.62); c.stroke();
    c.strokeStyle = ARCH.obramowanie; c.lineWidth = 2.5;
    c.beginPath(); c.arc(x - 16, y - 84, 22, Math.PI, 0); c.stroke();
    c.beginPath(); c.arc(x + 18, y - 84, 22, Math.PI, Math.PI * 1.55); c.stroke();
    // belka z rynną akweduktu i strużka wody z pęknięcia
    c.fillStyle = '#D9D1F7'; c.fillRect(x - 44, y - 112, 48, 10);
    c.fillStyle = ARCH.scianaCien; c.fillRect(x - 44, y - 104, 48, 2);
    c.fillStyle = 'rgba(140,220,250,0.55)'; c.fillRect(x + 2, y - 104, 3, 96);
    // pęknięcia i odłamki
    c.strokeStyle = 'rgba(110,95,190,0.55)'; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(x - 36, y - 60); c.lineTo(x - 33, y - 52); c.lineTo(x - 35, y - 44); c.moveTo(x + 33, y - 40); c.lineTo(x + 36, y - 33); c.stroke();
    c.fillStyle = '#B7ACEA'; rr(c, x + 30, y - 10, 9, 6, 2); c.fill(); rr(c, x + 40, y - 7, 6, 4, 2); c.fill();
    kolo(c, x - 16, y - 104, 3, KOL.zloto);
    rysujKoral(c, x - 30, y - 112, n + 4, 0.7);
    c.fillStyle = '#47B596';
    for (let k = 0; k < 5; k++) { c.beginPath(); c.ellipse(x - 40 + k * 3, y - 98 + k * 10, 3, 7, 0.4, 0, Math.PI * 2); c.fill(); }
  }
});

// Pałac syren (prawy górny róg): taras, cztery wieże z kopułami, fasada z wielką różową muszlą (Koncha)
// nad złotymi drzwiami, perła w koronie, posągi syren na cokołach, wachlarzowe schody z latarniami.
function rysujPalac(c, M) {
  const sx = (M.dane.skarbiec[0] + 0.5) * T, yd = (M.dane.skarbiec[1] + 0.5) * T - 18; // dół drzwi
  // tylna bryła (ciemniejsza – głębia)
  c.fillStyle = '#C3B8EE'; c.fillRect(sx - 92, 58, 184, yd - 58);
  for (const k of [-78, -34, 34, 78]) { c.fillStyle = '#B0A3E6'; lukSciezka(c, sx + k, 102, 12, 26); c.fill(); }
  // wieże zewnętrzne (najwyższe) i wewnętrzne
  wiezyczka(c, sx - 104, 50, yd + 4, 34, 'law');
  wiezyczka(c, sx + 104, 50, yd + 4, 34, 'law');
  wiezyczka(c, sx - 66, 78, yd, 24, 'nieb');
  wiezyczka(c, sx + 66, 78, yd, 24, 'nieb');
  // balkony na wieżach zewnętrznych
  for (const k of [-104, 104]) balustradka(c, sx + k - 20, sx + k + 20, 128, 7);
  // sztandary z trójzębem
  for (const k of [-104, 104]) {
    const tx = sx + k;
    c.fillStyle = '#6A4AB5'; c.beginPath(); c.moveTo(tx - 10, 140); c.lineTo(tx + 10, 140); c.lineTo(tx + 10, 176); c.lineTo(tx, 168); c.lineTo(tx - 10, 176); c.fill();
    c.fillStyle = '#8461CC'; c.fillRect(tx - 10, 140, 6, 30);
    c.fillStyle = KOL.zloto; c.fillRect(tx - 12, 138, 24, 3); kolo(c, tx - 12, 139.5, 2, KOL.zloto); kolo(c, tx + 12, 139.5, 2, KOL.zloto);
    c.strokeStyle = KOL.zloto; c.lineWidth = 1.5; c.beginPath(); c.moveTo(tx, 147); c.lineTo(tx, 164); c.moveTo(tx - 5, 149); c.lineTo(tx - 5, 153); c.quadraticCurveTo(tx, 158, tx + 5, 153); c.lineTo(tx + 5, 149); c.stroke();
  }
  // fasada środkowa
  bryla(c, sx - 54, 70, sx + 54, yd, 8);
  for (const k of [-54, 50]) { c.fillStyle = ARCH.obramowanie; c.fillRect(sx + k, 70, 4, yd - 70); }
  gzyms(c, sx - 58, sx + 58, 70, true);
  for (const k of [-48, -24, 24, 48]) iglica(c, sx + k, 64, k % 48 ? 16 : 22, 4.5);
  // Koncha: różowy portal-muszla z ząbkowanym brzegiem
  const py = yd, pw = 86, ph = 118, pr = pw / 2, cy = py - ph + pr;
  c.fillStyle = ARCH.rozCien;
  for (let i = 0; i <= 12; i++) { const a = Math.PI + i / 12 * Math.PI; kolo(c, sx + Math.cos(a) * (pr + 3), cy + Math.sin(a) * (pr + 3), 6.5, ARCH.rozCien); }
  c.fillStyle = ARCH.rozCien; lukSciezka(c, sx, py, pw + 6, ph + 3); c.fill();
  muszlaWachlarz(c, sx, cy + 10, pr + 2, [ARCH.roz, ARCH.rozJasny]);
  c.fillStyle = ARCH.roz; c.fillRect(sx - pr - 1, cy + 8, pw + 2, py - cy - 8);
  c.fillStyle = ARCH.rozJasny; c.fillRect(sx - pr - 1, cy + 8, 6, py - cy - 8);
  // nisza z drzwiami
  c.fillStyle = '#5A3F9E'; lukSciezka(c, sx, py, 56, 82); c.fill();
  c.fillStyle = ARCH.obramowanie; lukSciezka(c, sx, py, 50, 76); c.fill();
  c.fillStyle = KOL.zloto; lukSciezka(c, sx, py, 44, 70); c.fill();
  const gd = c.createLinearGradient(0, py - 66, 0, py);
  gd.addColorStop(0, '#FFF4C8'); gd.addColorStop(1, '#F6B444');
  c.fillStyle = gd; lukSciezka(c, sx, py, 38, 64); c.fill();
  c.strokeStyle = 'rgba(190,115,30,0.6)'; c.lineWidth = 1.4;
  c.beginPath(); c.moveTo(sx, py - 64); c.lineTo(sx, py); c.moveTo(sx - 19, py - 30); c.lineTo(sx + 19, py - 30);
  c.moveTo(sx, py - 44); c.lineTo(sx - 13, py - 56); c.moveTo(sx, py - 44); c.lineTo(sx + 13, py - 56); c.moveTo(sx, py - 44); c.lineTo(sx, py - 60); c.stroke();
  kolo(c, sx - 4, py - 22, 1.8, KOL.zlotoCiemne); kolo(c, sx + 4, py - 22, 1.8, KOL.zlotoCiemne);
  // perła w złotej koronie na szczycie muszli
  const ky = py - ph - 4;
  c.fillStyle = KOL.zlotoCiemne; c.beginPath(); c.ellipse(sx, ky + 2, 17, 6, 0, 0, Math.PI); c.fill();
  c.fillStyle = KOL.zloto; rr(c, sx - 17, ky - 2, 34, 5, 2.5); c.fill();
  for (const k of [-13, -6.5, 0, 6.5, 13]) { c.fillStyle = KOL.zloto; c.beginPath(); c.moveTo(sx + k - 3, ky - 1); c.lineTo(sx + k, ky - (k ? 9 : 13)); c.lineTo(sx + k + 3, ky - 1); c.fill(); kolo(c, sx + k, ky - (k ? 9 : 13), 1.6, '#FFF8E6'); }
  perla(c, sx, ky - 12, 11);
  // posągi syren na cokołach po bokach portalu
  for (const k of [-1, 1]) {
    const px = sx + k * 58;
    c.fillStyle = '#5A3F9E'; lukSciezka(c, px, py - 18, 26, 70); c.fill();
    const gn = c.createLinearGradient(0, py - 86, 0, py - 18);
    gn.addColorStop(0, '#7FE0F0'); gn.addColorStop(1, '#3F8FD6');
    c.fillStyle = gn; lukSciezka(c, px, py - 18, 21, 66); c.fill();
    c.fillStyle = ARCH.cokolCien; rr(c, px - 11, py - 18, 22, 18, 3); c.fill();
    c.fillStyle = ARCH.sciana; rr(c, px - 11, py - 18, 18, 16, 3); c.fill();
    c.fillStyle = ARCH.obramowanie; rr(c, px - 13, py - 21, 26, 5, 2); c.fill();
    c.fillStyle = KOL.zloto; c.fillRect(px - 11, py - 16, 22, 1.5);
    c.save(); c.translate(px, py - 21); c.scale(-k, 1); syrena(c, 2, 0, 1.12, '#66D9E6', '#ECE8FD'); c.restore();
  }
  // wachlarzowe schody z balustradą i latarniami z perłami
  for (let i = 0; i < 6; i++) {
    const w = 62 + i * 12, yy = py + i * 5;
    c.fillStyle = ARCH.cokolCien; c.fillRect(sx - w / 2, yy + 3, w, 3);
    c.fillStyle = i % 2 ? '#F1ECFF' : '#E1DAF9'; c.fillRect(sx - w / 2, yy, w, 3.5);
  }
  for (const k of [-1, 1]) {
    c.fillStyle = ARCH.obramowanie; c.beginPath();
    c.moveTo(sx + k * 31, py - 2); c.lineTo(sx + k * 64, py + 28); c.lineTo(sx + k * 64, py + 33); c.lineTo(sx + k * 27, py + 2); c.fill();
    for (const [d, h] of [[31, 0], [64, 30]]) {
      const lx = sx + k * d, ly = py + h;
      c.fillStyle = ARCH.sciana; rr(c, lx - 4, ly - 22, 8, 24, 2); c.fill();
      c.fillStyle = KOL.zloto; rr(c, lx - 5, ly - 24, 10, 3, 1.5); c.fill();
      perla(c, lx, ly - 29, 4.5);
    }
  }
}
