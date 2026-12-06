// Little Bean Defense – podstawy: płótno, stałe, kolory, pomocnicze funkcje.
// Zwykłe skrypty (bez modułów), wszystko globalne – kolejność plików w td/index.html ma znaczenie.

const cv = document.getElementById('cv');
const ctx = cv.getContext('2d');

const T = 32;            // pole = 32×32 px (współrzędne logiczne)
const VH = 360;          // wysokość widoku zawsze 360 px logicznych
const TLO_KRYCIE = 0.8;  // krycie malowanego tła pod mapą (20% przezroczystości – tylko obraz, 6.12.2026) (docs/td_biom1_miasto_syren.md, 1a)
const TLO_PARALAKSA = 0.5; // tło przesuwa się o połowę wolniej niż mapa

const KOL = {
  woda: '#123E6E', wodaGora: '#0F3460', wodaDol: '#0E5A7C',
  kamien: '#8279C4', kamienBok: '#4A4390', kamienJasny: '#A39BDB',
  ulica: '#D9C3B3', ulicaBrzeg: '#E9BE63', ulicaFuga: 'rgba(205,176,128,0.38)',
  perla: '#F6F0FF', perlaCien: '#C9BDF0', zloto: '#F2C14E', zlotoCiemne: '#B8862C',
  lawenda: '#C9C0F0', lawendaCiemna: '#8F85CF', kopula: '#5FB6E0', kopulaCiemna: '#2E7FB3',
  okno: '#FFE39A', koralRoz: '#F07FB4', koralFiol: '#B07CE8', koralPom: '#FFA36B',
  kelp: '#3FA389', kelpCiemny: '#2A7A68', fiolet: '#6E4BB8', tekst: '#FFF8EC'
};

// „Mniej ruchu” – ten sam przełącznik co w Fasolce (fasolka_calm): bez rybek, bąbelków i kołysania
const CALM = +(localStorage.getItem('fasolka_calm') || 0);

let VW = 640;            // szerokość widoku (zależy od kształtu ekranu)
let SKALA = 1;           // piksele urządzenia na 1 px logiczny
let czas = 0;            // sekundy od startu

function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function lerp(a, b, t) { return a + (b - a) * t; }

// zaokrąglony prostokąt (ścieżka)
function rr(c, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}

function kolo(c, x, y, r, kolor) { c.fillStyle = kolor; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); }
function elipsa(c, x, y, rx, ry, kolor) { c.fillStyle = kolor; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); }

// powtarzalny „los” (dekoracje wyglądają tak samo przy każdym uruchomieniu)
function losZ(n) { const s = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); }

// perła z połyskiem
function perla(c, x, y, r) {
  const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
  g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.55, KOL.perla); g.addColorStop(1, KOL.perlaCien);
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}

// miękka poświata (latarnie, okna, Koncha)
function poswiata(c, x, y, r, kolor, a) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, kolor); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.globalAlpha = a; c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); c.globalAlpha = 1;
}
