// Stawianie wież: stuknięcie w wolne perłowe pole otwiera menu z wieżami tej mapy,
// stuknięcie w wieżę pokazuje zasięg oraz przyciski „ulepsz” i „sprzedaj”. Perły na start: 120.

let perly = 120;
const wieze = [];          // { typ, p: [x, y] pole, poz, wydane, kat }
let menuBud = null;        // { p, wieza, przyciski: [{x, y, akcja, typ, koszt}] }

function zajetePole(p) { return wieze.some(w => w.p === p); }
function wiezaNaPolu(p) { return wieze.find(w => w.p === p); }
function kosztUlepsz(w) { return Math.round(WIEZE_DANE[w.typ].koszt * KOSZT_ULEPSZ[w.poz - 1]); }

// Otwiera menu nad polem (albo pod nim, gdy pole jest przy górnej krawędzi mapy).
function otworzMenu(p) {
  const x = (p[0] + 0.5) * T, y = (p[1] + 0.5) * T, w = wiezaNaPolu(p), gora = y > 80;
  const by = gora ? y - 58 : y + 44, przyciski = [];
  if (!w) {
    const lista = MAPA.dane.wieze;
    lista.forEach((typ, i) => przyciski.push({ x: x + (i - (lista.length - 1) / 2) * 40, y: by, akcja: 'buduj', typ, koszt: WIEZE_DANE[typ].koszt }));
    podpowiedz = 'Wybierz wieżę – koszt w perłach pod ikonką.';
  } else {
    if (w.poz < 3) przyciski.push({ x: x - 22, y: by, akcja: 'ulepsz', koszt: kosztUlepsz(w) });
    przyciski.push({ x: x + (w.poz < 3 ? 22 : 0), y: by, akcja: 'sprzedaj', koszt: Math.round(w.wydane * ZWROT_SPRZEDAZ) });
    podpowiedz = WIEZE_DANE[w.typ].nazwa + ' (poziom ' + w.poz + ') – ' + WIEZE_DANE[w.typ].opis + '.';
  }
  podpowiedzCzas = 4;
  menuBud = { p, wieza: w, przyciski };
}

// Zwraca true, jeśli stuknięcie obsłużyło menu.
function stuknijMenu(mx, my) {
  if (!menuBud) return false;
  const b = menuBud.przyciski.find(b => Math.hypot(mx - b.x, my - b.y) < 17);
  if (!b) { menuBud = null; wybranePole = null; return false; }
  const brak = () => { podpowiedz = 'Za mało pereł.'; podpowiedzCzas = 2; };
  if (b.akcja === 'buduj') {
    if (perly < b.koszt) return brak(), true;
    perly -= b.koszt;
    wieze.push({ typ: b.typ, p: menuBud.p, poz: 1, wydane: b.koszt, kat: 0 });
    podpowiedz = WIEZE_DANE[b.typ].nazwa + ' – ' + WIEZE_DANE[b.typ].opis + '.'; podpowiedzCzas = 3;
  } else if (b.akcja === 'ulepsz') {
    if (perly < b.koszt) return brak(), true;
    perly -= b.koszt; menuBud.wieza.poz++; menuBud.wieza.wydane += b.koszt;
    podpowiedz = 'Ulepszono do poziomu ' + menuBud.wieza.poz + '.'; podpowiedzCzas = 2;
  } else {
    perly += b.koszt; wieze.splice(wieze.indexOf(menuBud.wieza), 1);
    podpowiedz = 'Sprzedano za ' + b.koszt + ' pereł.'; podpowiedzCzas = 2;
  }
  menuBud = null; wybranePole = null;
  return true;
}

// Wieże na mapie (od góry do dołu, żeby niższe zasłaniały wyższe).
function rysujWieze_wszystkie(c) {
  const lista = wieze.slice().sort((a, b) => a.p[1] - b.p[1]);
  for (const w of lista) rysujWieze(c, w.typ, (w.p[0] + 0.5) * T, (w.p[1] + 0.5) * T, w.poz, w.kat, 1.25);
}

// Zasięg wybranej wieży i przyciski menu (w układzie mapy).
function rysujMenuBud(c) {
  if (!menuBud) return;
  const x = (menuBud.p[0] + 0.5) * T, y = (menuBud.p[1] + 0.5) * T, w = menuBud.wieza;
  if (w && WIEZE_DANE[w.typ].zasieg) {
    const r = WIEZE_DANE[w.typ].zasieg * T * (1 + (w.poz - 1) * 0.1);
    c.fillStyle = 'rgba(255,236,170,0.12)'; c.strokeStyle = 'rgba(255,236,170,0.7)'; c.lineWidth = 1.5;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); c.stroke();
  }
  c.font = 'bold 9px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  for (const b of menuBud.przyciski) {
    const stac = b.akcja === 'sprzedaj' || perly >= b.koszt;
    c.globalAlpha = stac ? 1 : 0.5;
    kolo(c, b.x, b.y + 2, 17, 'rgba(10,20,60,0.45)');
    kolo(c, b.x, b.y, 16, '#1E2F6E'); c.strokeStyle = KOL.zloto; c.lineWidth = 1.5; c.beginPath(); c.arc(b.x, b.y, 16, 0, Math.PI * 2); c.stroke();
    if (b.akcja === 'buduj') rysujWieze(c, b.typ, b.x, b.y + 5, 1, 0, 0.42);
    else if (b.akcja === 'ulepsz') { c.fillStyle = KOL.zloto; c.beginPath(); c.moveTo(b.x, b.y - 8); c.lineTo(b.x + 7, b.y); c.lineTo(b.x + 3, b.y); c.lineTo(b.x + 3, b.y + 7); c.lineTo(b.x - 3, b.y + 7); c.lineTo(b.x - 3, b.y); c.lineTo(b.x - 7, b.y); c.closePath(); c.fill(); }
    else { perla(c, b.x - 3, b.y + 1, 5); c.fillStyle = KOL.tekst; c.fillText('+', b.x + 6, b.y - 4); }
    c.fillStyle = 'rgba(10,20,60,0.75)'; rr(c, b.x - 14, b.y + 14, 28, 12, 6); c.fill();
    perla(c, b.x - 7, b.y + 20, 3); c.fillStyle = KOL.tekst; c.fillText(String(b.koszt), b.x + 4, b.y + 20.5);
  }
  c.globalAlpha = 1; c.textAlign = 'left';
}
