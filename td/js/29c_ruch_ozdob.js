// Sztandary i latarnie w ruchu (12d, P). Przy pieczeniu stałej warstwy mapy (przygotujWarstwe) sztandary
// (sztandarWiszacy) i wiszące latarnie (latarniaWisz) nie trafiają do warstwy – zapisujemy je jako małe obrazki
// z położeniem, a rysujRuchomeOzdoby co klatkę rysuje je w ruchu: sztandar faluje (dół mocniej niż góra,
// paskami), latarnia kołysze się na haku. Przy „Mniej ruchu” (CALM) stoją nieruchomo.
// Pomocnicze rysunki (maskaRysunku – obrysy) rysują je normalnie, bo zapis jest włączony tylko w przygotujWarstwe.

let ZAPIS_RUCHU = null;   // tablica podczas pieczenia warstwy, poza tym null
let RUCHOME = [];         // [{img, m: DOMMatrix (mapa → miejsce), ox, oy, w, h, typ, n}]
const RUCH_SKALA = 2;     // ostrość obrazków

function _zapiszRuchome(c, typ, ox, oy, w, h, rys) {
  const k = document.createElement('canvas'); k.width = w * RUCH_SKALA; k.height = h * RUCH_SKALA;
  const kc = k.getContext('2d'); kc.scale(RUCH_SKALA, RUCH_SKALA); kc.translate(-ox, -oy);
  const z = ZAPIS_RUCHU; ZAPIS_RUCHU = null; rys(kc); ZAPIS_RUCHU = z;
  const m = ZAPIS_RUCHU.baza.multiply(c.getTransform());
  ZAPIS_RUCHU.push({ img: k, m, ox, oy, w, h, typ, n: ZAPIS_RUCHU.length * 1.7 });
}

const _sztandarWiszacy = sztandarWiszacy, _latarniaWisz = latarniaWisz;
sztandarWiszacy = function (c, x, yTop, w, h, godlo) {
  if (!ZAPIS_RUCHU) return _sztandarWiszacy(c, x, yTop, w, h, godlo);
  _zapiszRuchome(c, 'sztandar', x - w / 2 - 9, yTop - 6, w + 18, h + 8, kc => _sztandarWiszacy(kc, x, yTop, w, h, godlo));
};
latarniaWisz = function (c, x, y) {
  if (!ZAPIS_RUCHU) return _latarniaWisz(c, x, y);
  _zapiszRuchome(c, 'latarnia', x - 12, y - 2, 24, 50, kc => _latarniaWisz(kc, x, y));
};

// włącz zapis na czas pieczenia; c – kontekst warstwy (jego bieżące przekształcenie = współrzędne mapy)
function zacznijZapisRuchu(c) { ZAPIS_RUCHU = []; ZAPIS_RUCHU.baza = c.getTransform().inverse(); }
function skonczZapisRuchu() { RUCHOME = ZAPIS_RUCHU || []; ZAPIS_RUCHU = null; }

function rysujRuchomeOzdoby(c, kx, ky, vw, vh) {
  const t = CALM ? 0 : czas, S = RUCH_SKALA;
  for (const o of RUCHOME) {
    const e = o.m.e, f = o.m.f;   // szybkie pominięcie poza widokiem
    if (e + o.ox + o.w < kx - 40 || e + o.ox > kx + vw + 40 || f + o.oy + o.h < ky - 40 || f + o.oy > ky + vh + 40) continue;
    c.save(); c.transform(o.m.a, o.m.b, o.m.c, o.m.d, o.m.e, o.m.f);
    if (o.typ === 'latarnia') {   // kołysanie na haku (hak: środek u góry)
      const hx = o.ox + o.w / 2, hy = o.oy + 4;
      c.translate(hx, hy); c.rotate(Math.sin(t * 1.6 + o.n) * 0.07); c.translate(-hx, -hy);
      c.drawImage(o.img, o.ox, o.oy, o.w, o.h);
    } else {                      // falowanie paskami: drążek u góry stoi, dół wychyla się najmocniej
      const pas = 3;
      for (let y = 0; y < o.h; y += pas) {
        const g = Math.max(0, (y - 6) / (o.h - 6)), dx = Math.sin(t * 2.2 + o.n - y * 0.09) * 2.2 * g;
        c.drawImage(o.img, 0, y * S, o.img.width, pas * S, o.ox + dx, o.oy + y, o.w, pas + 0.4);
      }
    }
    c.restore();
  }
}
