// Kamera (przesuwanie palcem/myszą w poziomie i w pionie, z bezwładnością), stuknięcia,
// minimapa u dołu i prosty HUD.

const kam = { x: 0, y: 0, vx: 0, vy: 0 };
const dotyk = { aktywny: false, sx: 0, sy: 0, lx: 0, ly: 0, przes: false, lt: 0, naMini: false };
let wybranePole = null;
let podpowiedz = 'Przesuń palcem, żeby obejrzeć mapę. Stuknij wir, żeby przestawić prąd.';
let podpowiedzCzas = 6;

const MINI_SZER = 180;
function miniProst() { // prostokąt minimapy na ekranie (px logiczne)
  const w = MINI_SZER, h = w * MAPA.wys / MAPA.szer;
  return { x: (VW - w) / 2, y: VH - h - 6, w, h, s: w / MAPA.szer };
}

function ograniczKamere() {
  kam.x = clamp(kam.x, 0, Math.max(0, MAPA.szer - VW));
  kam.y = clamp(kam.y, 0, Math.max(0, MAPA.wys - VH));
}

function wyskaluj(e) { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * VW, (e.clientY - r.top) / r.height * VH]; }

function naMinimapie(x, y) { const m = miniProst(); return x >= m.x - 4 && x <= m.x + m.w + 4 && y >= m.y - 4 && y <= m.y + m.h + 4; }

function skokMinimapa(x, y) {
  const m = miniProst();
  kam.x = (x - m.x) / m.s - VW / 2; kam.y = (y - m.y) / m.s - VH / 2; kam.vx = kam.vy = 0; ograniczKamere();
}

cv.addEventListener('pointerdown', e => {
  const [x, y] = wyskaluj(e);
  Object.assign(dotyk, { aktywny: true, sx: x, sy: y, lx: x, ly: y, przes: false, lt: performance.now(), naMini: naMinimapie(x, y), id: e.pointerId });
  kam.vx = kam.vy = 0;
  if (dotyk.naMini) skokMinimapa(x, y);
  cv.setPointerCapture(e.pointerId);
});
cv.addEventListener('pointermove', e => {
  if (!dotyk.aktywny || e.pointerId !== dotyk.id) return;
  const [x, y] = wyskaluj(e), t = performance.now();
  if (dotyk.naMini) { skokMinimapa(x, y); return; }
  if (!dotyk.przes && Math.hypot(x - dotyk.sx, y - dotyk.sy) > 6) dotyk.przes = true;
  if (dotyk.przes) {
    const dx = x - dotyk.lx, dy = y - dotyk.ly, dt = Math.max(1, t - dotyk.lt) / 1000;
    kam.x -= dx; kam.y -= dy; ograniczKamere();
    kam.vx = lerp(kam.vx, -dx / dt, 0.5); kam.vy = lerp(kam.vy, -dy / dt, 0.5);
  }
  dotyk.lx = x; dotyk.ly = y; dotyk.lt = t;
});
function koniecDotyku(e) {
  if (!dotyk.aktywny || e.pointerId !== dotyk.id) return;
  dotyk.aktywny = false;
  if (performance.now() - dotyk.lt > 80) kam.vx = kam.vy = 0;
  if (!dotyk.przes && !dotyk.naMini) stukniecie(dotyk.sx + kam.x, dotyk.sy + kam.y);
}
cv.addEventListener('pointerup', koniecDotyku);
cv.addEventListener('pointercancel', koniecDotyku);
cv.addEventListener('wheel', e => { e.preventDefault(); kam.x += e.deltaX || e.deltaY; ograniczKamere(); }, { passive: false });
window.addEventListener('keydown', e => {
  const k = { ArrowLeft: [-64, 0], ArrowRight: [64, 0], ArrowUp: [0, -64], ArrowDown: [0, 64] }[e.key];
  if (k) { kam.x += k[0]; kam.y += k[1]; ograniczKamere(); }
});

// Stuknięcie w mapę (współrzędne mapy w px).
function stukniecie(mx, my) {
  const tx = Math.floor(mx / T), ty = Math.floor(my / T);
  for (const z of MAPA.dane.zwrotnice) {
    if (Math.hypot(mx - (z.x + 0.5) * T, my - (z.y + 0.5) * T) < T * 0.9) {
      if (z.przerwa > 0) return;
      z.stan = (z.stan + 1) % z.odnogi.length; z.przerwa = 1;
      podpowiedz = z.odnogi[z.stan] === 'dluga' ? 'Prąd skręca w długą drogę – wieże mają więcej czasu.' : 'Prąd płynie krótszą drogą prosto do pałacu.';
      podpowiedzCzas = 3;
      return;
    }
  }
  const p = MAPA.dane.pola.find(p => p[0] === tx && p[1] === ty);
  wybranePole = p && p !== wybranePole ? p : null;
  if (wybranePole) { podpowiedz = 'Perłowe pole – tu stanie wieża (wieże dodamy w następnym kroku).'; podpowiedzCzas = 3; }
}

function aktualizujKamere(dt) {
  if (!dotyk.aktywny) {
    kam.x += kam.vx * dt; kam.y += kam.vy * dt;
    const t = Math.pow(0.04, dt); kam.vx *= t; kam.vy *= t;
    if (Math.abs(kam.vx) < 5) kam.vx = 0; if (Math.abs(kam.vy) < 5) kam.vy = 0;
    ograniczKamere();
  }
  for (const z of MAPA.dane.zwrotnice) if (z.przerwa > 0) z.przerwa = Math.max(0, z.przerwa - dt);
  if (podpowiedzCzas > 0) podpowiedzCzas -= dt;
}

// Minimapa: uproszczona mapa (ulica, pola, pałac) + ramka widoku. Rysowana raz, ramka co klatkę.
let miniWarstwa = null;
function przygotujMinimape(M) {
  const s = MINI_SZER / M.szer * 2, c2 = document.createElement('canvas');
  c2.width = MINI_SZER * 2; c2.height = Math.round(M.wys * s);
  const c = c2.getContext('2d'); c.scale(s, s);
  c.fillStyle = 'rgba(14,40,70,0.85)'; c.fillRect(0, 0, M.szer, M.wys);
  c.fillStyle = 'rgba(201,192,240,0.55)'; c.fillRect(55 * T, 0, 5 * T, M.wys);
  c.strokeStyle = KOL.ulica; c.lineWidth = 22; c.lineJoin = 'round'; c.lineCap = 'round';
  for (const o of Object.values(M.odc)) { c.beginPath(); o.px.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); }
  for (const p of M.dane.pola) kolo(c, (p[0] + 0.5) * T, (p[1] + 0.5) * T, 13, '#D9CCFF');
  miniWarstwa = c2;
}

function rysujMinimape(c) {
  const m = miniProst();
  c.fillStyle = 'rgba(8,20,40,0.55)'; rr(c, m.x - 3, m.y - 3, m.w + 6, m.h + 6, 5); c.fill();
  c.drawImage(miniWarstwa, m.x, m.y, m.w, m.h);
  for (const z of MAPA.dane.zwrotnice) kolo(c, m.x + (z.x + 0.5) * T * m.s, m.y + (z.y + 0.5) * T * m.s, 2.5, '#4FB8EE');
  c.strokeStyle = '#FFE39A'; c.lineWidth = 1.5;
  c.strokeRect(m.x + kam.x * m.s, m.y + kam.y * m.s, Math.min(VW, MAPA.szer) * m.s, Math.min(VH, MAPA.wys) * m.s);
}

function rysujHud(c) {
  // pasek u góry: nazwa mapy, serduszka, perły, fala (na razie wartości startowe)
  c.fillStyle = 'rgba(10,25,55,0.55)'; rr(c, 6, 6, 272, 26, 13); c.fill();
  c.font = 'bold 12px system-ui, sans-serif'; c.textBaseline = 'middle'; c.fillStyle = KOL.tekst;
  c.fillText('1 · ' + MAPA.dane.nazwa, 16, 19.5);
  c.fillText('♥ 20', 128, 19.5);
  perla(c, 176, 19, 5); c.fillText('120', 185, 19.5);
  c.fillText('Fala 0/' + MAPA.dane.fale, 214, 19.5);
  // podpowiedź
  if (podpowiedzCzas > 0) {
    c.globalAlpha = clamp(podpowiedzCzas, 0, 1);
    c.font = '12px system-ui, sans-serif';
    const w = c.measureText(podpowiedz).width + 24, m = miniProst();
    c.fillStyle = 'rgba(10,25,55,0.7)'; rr(c, (VW - w) / 2, m.y - 34, w, 24, 12); c.fill();
    c.fillStyle = KOL.tekst; c.textAlign = 'center'; c.fillText(podpowiedz, VW / 2, m.y - 22); c.textAlign = 'left';
    c.globalAlpha = 1;
  }
}
