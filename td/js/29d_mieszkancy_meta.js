// Mieszkańcy mapy (12e, Q) oraz wyraźny start i meta trasy (12e, T).
// Q: kraby spacerujące bokiem po pustym kawałku wyspy i koniki morskie kołyszące się w wodzie.
//    Miejsca szukane automatycznie przy pierwszym rysowaniu: z dala od ulicy, pól, budynków i ozdób brzegu.
// T: linia startu z płytek przy bramie + ciemny prąd wpływający na ulicę; linia mety przy schodach pałacu
//    i serduszko nad Fasolką (to ona broni Skarbca). Przy CALM bez ruchu.

let MIESZKANCY = null;   // { kraby: [{x, y, zakres, n}], koniki: [{x, y, n}] } – też dla sprawdz_uklad.js

// czy punkt leży na budynku/ozdobie (obrys z zapasem) albo na pałacu
function naRysunkuXY(M, x, y) {
  const s = M.dane.skarbiec;
  if (Math.abs(x - (s[0] + 0.5) * T) < 150 && y < (s[1] + 1) * T + 20) return true;
  return obrysyDeko(M).some(o => x > o.x0 - 8 && x < o.x1 + 8 && y > o.y0 - 4 && y < o.y1 + 10);
}
function wolnyLadXY(M, x, y) {
  if (!_pomW.isPointInPath(LAD, x, y) || !_pomW.isPointInPath(LAD, x, y + 8) || !_pomW.isPointInPath(LAD, x, y - 10)) return false;
  if (odlUlicy(M, x, y) < UL_SZER / 2 + 18) return false;
  if (M.dane.pola.some(p => Math.hypot((p[0] + 0.5) * T - x, (p[1] + 0.5) * T - y) < 34)) return false;
  if (naRysunkuXY(M, x, y)) return false;
  if (AKCENTY.some(a => Math.hypot(a[0] - x, a[1] - y) < 18)) return false;
  if ((MUSZLE_PLACYKOW || []).some(m => Math.hypot(m[0] - x, m[1] - y) < 26)) return false;
  if ((RABATY || []).some(r => Math.hypot(r[0] - x, r[1] - y) < 20)) return false;
  return true;
}

function przygotujMieszkancow(M) {
  const kraby = [], koniki = [];
  for (let y = 40; y < M.wys - 60; y += 12) for (let x = 40; x < M.szer - 40; x += 12) {
    // krab: odcinek 40 px w poziomie cały wolny
    if (kraby.length < 4 && [-20, -10, 0, 10, 20].every(dx => wolnyLadXY(M, x + dx, y))
      && kraby.every(k => Math.hypot(k.x - x, k.y - y) > 260)) kraby.push({ x, y, zakres: 14, n: kraby.length });
  }
  // koniki: od środka mapy na zewnątrz (nie przy górnej i dolnej krawędzi)
  const rzedy = []; for (let y = 140; y < M.wys - 150; y += 12) rzedy.push(y);
  rzedy.sort((a, b) => Math.abs(a - M.wys * 0.5) - Math.abs(b - M.wys * 0.5));
  for (const y of rzedy) for (let x = 60; x < M.szer - 60; x += 12) {
    if (koniki.length >= 3) break;
    if (naRysunkuXY(M, x, y) || naRysunkuXY(M, x, y - 24)) continue;
    const woda = [[0, 0], [-14, 0], [14, 0], [0, -24], [0, 12], [-14, -24], [14, -24]].every(([dx, dy]) => wWodzieXY(x + dx, y + dy));
    if (!woda || odlUlicy(M, x, y) < 60 || przyMoscie(M, x, y, 30) || przyWodospadzie(M, x, y, 30)) continue;
    if (SKALY_TLA.some(s => Math.hypot(s.x - x, s.y - y) < 60) || KELP_WODY.some(k => Math.hypot(k.x - x, k.y - y) < 40)) continue;
    if (koniki.some(k => Math.hypot(k.x - x, k.y - y) < 300)) continue;
    koniki.push({ x, y, n: koniki.length });
  }
  MIESZKANCY = { kraby, koniki };
}

// mały krab (ok. 18 px), idzie bokiem; f – faza kroku
function krab(c, x, y, f, n) {
  elipsa(c, x + 1, y + 2, 10, 2.6, 'rgba(20,10,60,0.35)');
  c.strokeStyle = '#B9483A'; c.lineWidth = 1.4; c.lineCap = 'round';
  for (let k = 0; k < 3; k++) for (const s of [-1, 1]) {   // nóżki
    const a = Math.sin(f * 2 + k * 1.3 + (s > 0 ? Math.PI : 0)) * 1.5;
    c.beginPath(); c.moveTo(x + s * (3 + k * 1.6), y - 2); c.lineTo(x + s * (7 + k * 1.6), y - 3 + a); c.lineTo(x + s * (8 + k * 1.8), y + 1.5); c.stroke();
  }
  for (const s of [-1, 1]) {   // szczypce
    const u = Math.sin(f + n + (s > 0 ? 1 : 0)) * 1.2;
    c.beginPath(); c.moveTo(x + s * 5, y - 5); c.lineTo(x + s * 8, y - 9 + u); c.stroke();
    elipsa(c, x + s * 9, y - 10 + u, 3, 2.3, '#E8735A');
    c.fillStyle = '#F7D9C9'; c.beginPath(); c.moveTo(x + s * 9, y - 10 + u); c.lineTo(x + s * 12, y - 12 + u); c.lineTo(x + s * 11, y - 9 + u); c.fill();
  }
  elipsa(c, x, y - 4, 7, 4.6, '#E8735A');
  elipsa(c, x - 1, y - 5.5, 4.5, 2.2, '#F59C80');
  for (const s of [-1, 1]) {   // oczka na słupkach
    c.strokeStyle = '#B9483A'; c.lineWidth = 1; c.beginPath(); c.moveTo(x + s * 2, y - 7); c.lineTo(x + s * 2.6, y - 10); c.stroke();
    kolo(c, x + s * 2.6, y - 10.5, 1.5, '#FFFFFF'); kolo(c, x + s * 2.6, y - 10.4, 0.8, '#2A1E5C');
  }
}

// konik morski (ok. 22 px wysokości), patrzy w prawo albo w lewo
function konik(c, x, y, kier, f) {
  c.save(); c.translate(x, y); c.scale(kier, 1); c.rotate(Math.sin(f * 0.8) * 0.08);
  elipsa(c, 0, 16, 6, 1.6, 'rgba(10,30,60,0.25)');
  c.fillStyle = '#F2B36B'; c.strokeStyle = '#F2B36B'; c.lineCap = 'round';
  c.lineWidth = 3; c.beginPath(); c.moveTo(-1, 4); c.quadraticCurveTo(-4, 10, 0, 12); c.quadraticCurveTo(4, 13, 2, 9); c.stroke();   // ogon zawinięty
  c.beginPath(); c.moveTo(-3, -6); c.quadraticCurveTo(-5, 0, -1, 5); c.lineTo(3, 3); c.quadraticCurveTo(3, -3, 1, -7); c.closePath(); c.fill();   // brzuszek
  c.beginPath(); c.ellipse(0, -9, 3.4, 3, 0, 0, Math.PI * 2); c.fill();   // głowa
  c.beginPath(); c.moveTo(2, -10.5); c.lineTo(7, -9.5); c.lineTo(7, -7.6); c.lineTo(2, -7.5); c.fill();   // pyszczek
  c.fillStyle = '#FFD9A8'; c.beginPath(); c.ellipse(0.6, -1, 1.4, 3.6, 0.15, 0, Math.PI * 2); c.fill();
  c.fillStyle = 'rgba(255,224,190,0.85)';   // płetwka grzbietowa trzepocze
  const p = Math.sin(f * 9) * 1.2;
  c.beginPath(); c.moveTo(-3.6, -3); c.lineTo(-7 + p, -1); c.lineTo(-4, 2); c.fill();
  c.fillStyle = '#E08A4A'; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(-1.5 - k * 0.3, -12.5 + k * 1.6, 0.9, 0, Math.PI * 2); c.fill(); }   // korona
  kolo(c, 1, -9.6, 1, '#2A1E5C'); kolo(c, 1.3, -9.9, 0.35, '#FFFFFF');
  c.restore();
}

function rysujMieszkancow(c, M, kx, ky, w, h) {
  if (!MIESZKANCY) przygotujMieszkancow(M);
  const t = CALM ? 0 : czas, widac = (x, y) => x > kx - 30 && x < kx + w + 30 && y > ky - 30 && y < ky + h + 30;
  for (const k of MIESZKANCY.kraby) {
    if (!widac(k.x, k.y)) continue;
    // chodzi tam i z powrotem z przerwami (gładko zwalnia na końcach)
    const s = Math.sin(t * 0.45 + k.n * 2.1), x = k.x + Math.sign(s) * Math.min(1, Math.abs(s) * 1.6) * k.zakres;
    krab(c, x, k.y, t * 6 * Math.abs(Math.cos(t * 0.45 + k.n * 2.1)), k.n);
  }
  for (const k of MIESZKANCY.koniki) {
    if (!widac(k.x, k.y)) continue;
    konik(c, k.x + Math.sin(t * 0.3 + k.n) * 6, k.y + Math.sin(t * 1.1 + k.n * 2) * 4, k.n % 2 ? -1 : 1, t + k.n);
  }
}

// ---------- T: start i meta ----------
// linia z płytek w poprzek ulicy w punkcie s trasy (kolory jak na mecie wyścigu, ale w barwach mapy)
function liniaTrasy(c, M, tr, s, k1, k2) {
  const p = punktNaTrasie(M, tr, s); if (!p) return;
  const d = Math.hypot(p[2], p[3]) || 1, nx = -p[3] / d, ny = p[2] / d, ux = p[2] / d, uy = p[3] / d;
  const n = 4, b = (UL_SZER - 8) / n;
  for (let r = 0; r < 2; r++) for (let i = 0; i < n; i++) {
    const o = -UL_SZER / 2 + 4 + i * b, x = p[0] + nx * o + ux * (r - 1) * b, y = p[1] + ny * o + uy * (r - 1) * b;
    c.fillStyle = (i + r) % 2 ? k1 : k2;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + nx * b, y + ny * b); c.lineTo(x + nx * b + ux * b, y + ny * b + uy * b); c.lineTo(x + ux * b, y + uy * b); c.fill();
  }
}

// serduszko (r – połowa szerokości)
function serce(c, x, y, r, kol) {
  c.fillStyle = kol; c.beginPath(); c.moveTo(x, y + r * 0.9);
  c.bezierCurveTo(x - r * 1.3, y, x - r, y - r * 1.1, x, y - r * 0.45);
  c.bezierCurveTo(x + r, y - r * 1.1, x + r * 1.3, y, x, y + r * 0.9); c.fill();
}

function rysujStartMete(c, M) {
  const tr = aktualnaTrasa(M), dl = dlugoscTrasy(M, tr), t = CALM ? 0 : czas;
  // start: ciemny prąd wpływający zza krawędzi mapy na ulicę – stąd przypłyną wrogowie
  const p0 = punktNaTrasie(M, tr, 2);
  if (p0) {
    c.save(); c.lineCap = 'round';
    for (let k = 0; k < 4; k++) {
      const f = (t * 0.5 + k / 4) % 1, y = p0[1] + (k - 1.5) * 8, x = p0[0] - 30 + f * 60;
      c.globalAlpha = Math.sin(f * Math.PI) * 0.55; c.strokeStyle = '#1D3F78'; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(x - 14, y); c.quadraticCurveTo(x - 7, y - 3, x, y); c.quadraticCurveTo(x + 7, y + 3, x + 12, y); c.stroke();
    }
    c.restore();
  }
  liniaTrasy(c, M, tr, 50, '#3B3172', '#E9DFFA');
  // meta: złoto-kremowa linia przy schodach pałacu i serduszko nad Fasolką
  liniaTrasy(c, M, tr, dl - 70, '#C99A3E', '#FFF4DE');
  const f = M.dane.fasolka, hx = f[0] * T + 2, hy = f[1] * T - 40 + Math.sin(t * 2) * 2.5, pul = 1 + Math.sin(t * 4) * 0.06;
  elipsa(c, hx, f[1] * T - 20, 6, 1.6, 'rgba(20,10,60,0.18)');
  serce(c, hx, hy + 1, 10 * pul, '#B8456E');
  serce(c, hx, hy, 8.8 * pul, '#F06A96');
  elipsa(c, hx - 3, hy - 3, 2, 1.3, 'rgba(255,255,255,0.8)');
}
