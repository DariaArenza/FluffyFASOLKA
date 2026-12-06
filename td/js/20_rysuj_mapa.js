// Rysowanie mapy: wyspy z kamienia, kremowa ulica, mostki, perłowe pola (warstwa stała, rysowana raz),
// a co klatkę: wir-zwrotnica i strzałki prądu na aktualnej trasie.

const WARSTWA_SKALA = 2; // warstwa stała w podwójnej rozdzielczości (ostra na telefonach)

function naMoscie(m, x, y) { return m.mosty.some(b => b.y === y && x >= b.x1 && x <= b.x2); }

// Rysuje całą stałą warstwę mapy do osobnego płótna.
function przygotujWarstwe(M) {
  const c2 = document.createElement('canvas');
  c2.width = M.szer * WARSTWA_SKALA; c2.height = M.wys * WARSTWA_SKALA;
  const c = c2.getContext('2d');
  c.scale(WARSTWA_SKALA, WARSTWA_SKALA);
  const m = M.dane, S = M.siatka;

  // 1. Wyspy z kamienia pod ulicą i polami (bok ciemniejszy – widok 3/4)
  const wyspy = [];
  for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) {
    if (S[y][x] === 1 && !naMoscie(m, x, y)) wyspy.push([x * T - 5, y * T - 5, T + 10, T + 10, 12]);
  }
  for (const p of m.pola) wyspy.push([p[0] * T - 3, p[1] * T - 2, T + 6, T + 6, 16]);
  c.fillStyle = KOL.kamienBok;
  for (const w of wyspy) { rr(c, w[0], w[1] + 7, w[2], w[3], w[4]); c.fill(); }
  c.fillStyle = KOL.kamien;
  for (const w of wyspy) { rr(c, w[0], w[1], w[2], w[3], w[4]); c.fill(); }
  // jaśniejsze krawędzie kamienia od góry
  c.fillStyle = 'rgba(255,255,255,0.10)';
  for (const w of wyspy) { rr(c, w[0] + 3, w[1] + 2, w[2] - 6, 6, 3); c.fill(); }

  // 2. Mostki: łuki pod spodem i tylna balustrada
  for (const b of m.mosty) rysujMostSpod(c, b);

  // 3. Ulica: złota obwódka, kremowa nawierzchnia, fugi płyt
  c.lineCap = 'round'; c.lineJoin = 'round';
  const linie = Object.values(M.odc);
  const obrys = (w, kol, dash) => {
    c.strokeStyle = kol; c.lineWidth = w; c.setLineDash(dash || []);
    for (const o of linie) { c.beginPath(); o.px.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); }
  };
  obrys(27, 'rgba(40,30,90,0.35)');
  c.save(); c.translate(0, 2); obrys(27, 'rgba(40,30,90,0.25)'); c.restore();
  obrys(26, KOL.ulicaBrzeg);
  obrys(21, KOL.ulica);
  obrys(21, KOL.ulicaFuga, [1.5, 14.5]);
  obrys(4, 'rgba(255,255,255,0.55)', [6, 10]);
  c.setLineDash([]);

  // 4. Wejście wrogów – ciemna smuga morza z lewej
  const s = m.start, g = c.createLinearGradient(0, 0, 3 * T, 0);
  g.addColorStop(0, 'rgba(20,10,50,0.55)'); g.addColorStop(1, 'rgba(20,10,50,0)');
  c.fillStyle = g; c.fillRect(0, (s[1] - 1) * T, 3 * T, 3 * T);

  // 5. Mostki: przednia balustrada
  for (const b of m.mosty) rysujMostWierzch(c, b);

  // 6. Perłowe pola na słupach
  for (const p of m.pola) rysujPole(c, (p[0] + 0.5) * T, (p[1] + 0.5) * T);

  // 7. Dekoracje i pałac (21_rysuj_dekoracje.js)
  rysujDekoracjeWarstwa(c, M);
  return c2;
}

function rysujMostSpod(c, b) {
  const x0 = b.x1 * T - 4, x1 = (b.x2 + 1) * T + 4, y = b.y * T;
  // korpus mostu z łukami
  c.fillStyle = KOL.kamienBok; rr(c, x0, y + 4, x1 - x0, T + 14, 6); c.fill();
  c.fillStyle = KOL.lawendaCiemna; rr(c, x0, y, x1 - x0, T + 8, 6); c.fill();
  c.fillStyle = 'rgba(14,20,60,0.75)';
  for (let x = x0 + 14; x < x1 - 20; x += 36) {
    c.beginPath(); c.moveTo(x, y + T + 14); c.lineTo(x, y + T); c.arc(x + 11, y + T, 11, Math.PI, 0); c.lineTo(x + 22, y + T + 14); c.fill();
  }
  // tylna balustrada
  rysujBalustrade(c, x0, x1, y + 2, 0.85);
}

function rysujMostWierzch(c, b) {
  const x0 = b.x1 * T - 4, x1 = (b.x2 + 1) * T + 4, y = b.y * T;
  rysujBalustrade(c, x0, x1, y + T - 1, 1);
}

function rysujBalustrade(c, x0, x1, y, jasn) {
  c.globalAlpha = jasn;
  c.fillStyle = KOL.lawenda; rr(c, x0, y - 3, x1 - x0, 4, 2); c.fill();
  for (let x = x0 + 4; x <= x1 - 4; x += 8) { c.fillStyle = KOL.lawenda; c.fillRect(x - 1, y - 2, 2, 5); }
  for (let x = x0 + 2; x <= x1; x += (x1 - x0 - 4) / Math.round((x1 - x0) / 48)) {
    c.fillStyle = KOL.lawendaCiemna; rr(c, x - 3, y - 8, 6, 12, 2); c.fill();
    perla(c, x, y - 10, 3.6);
  }
  c.globalAlpha = 1;
}

// perłowy krążek na skalnym słupie (miejsce pod wieżę)
function rysujPole(c, x, y) {
  elipsa(c, x, y + 11, 15, 5, 'rgba(10,10,40,0.35)');
  c.fillStyle = KOL.kamienBok; rr(c, x - 11, y - 2, 22, 13, 5); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(x - 9, y, 4, 9);
  elipsa(c, x, y - 2, 14, 8.5, KOL.perlaCien);
  const g = c.createRadialGradient(x - 4, y - 6, 1, x, y - 3, 14);
  g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#E2D8FB');
  c.fillStyle = g; c.beginPath(); c.ellipse(x, y - 3.5, 12.5, 7, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(160,140,220,0.6)'; c.lineWidth = 1; c.beginPath(); c.ellipse(x, y - 3.5, 8, 4.3, 0, 0, Math.PI * 2); c.stroke();
}

// ——— co klatkę ———

// Złote strzałki płynące po aktualnej trasie – pokazują, dokąd pójdą wrogowie.
function rysujStrzalkiTrasy(c, M) {
  const tr = aktualnaTrasa(M), dl = dlugoscTrasy(M, tr), krok = 64;
  const off = (czas * 34) % krok;
  c.fillStyle = 'rgba(214,150,50,0.55)';
  for (let s = off; s < dl - 10; s += krok) {
    const p = punktNaTrasie(M, tr, s); if (!p) break;
    const a = Math.atan2(p[3], p[2]);
    c.save(); c.translate(p[0], p[1]); c.rotate(a);
    c.beginPath(); c.moveTo(4, 0); c.lineTo(-3, -5); c.lineTo(-1, 0); c.lineTo(-3, 5); c.closePath(); c.fill();
    c.restore();
  }
}

// Wir-zwrotnica: niebieski wir z białą spiralą i strzałką w stronę wybranej odnogi.
function rysujZwrotnice(c, M, z) {
  const x = (z.x + 0.5) * T, y = (z.y + 0.5) * T;
  const o = M.odc[z.odnogi[z.stan]].px, kier = Math.atan2(o[1][1] - o[0][1], o[1][0] - o[0][0]);
  elipsa(c, x, y + 5, 19, 7, 'rgba(10,20,60,0.35)');
  const g = c.createRadialGradient(x, y, 2, x, y, 17);
  g.addColorStop(0, '#BFF0FF'); g.addColorStop(0.5, '#4FB8EE'); g.addColorStop(1, '#1D5FB0');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, 16, 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 2; c.lineCap = 'round';
  const obr = czas * 2.2;
  for (let r = 0; r < 3; r++) {
    c.beginPath(); c.arc(x, y, 5 + r * 4, obr + r * 2.1, obr + r * 2.1 + 2.4); c.stroke();
  }
  // strzałka kierunku
  c.save(); c.translate(x, y); c.rotate(kier);
  c.fillStyle = KOL.zloto; c.strokeStyle = '#7A4E12'; c.lineWidth = 1.2;
  c.beginPath(); c.moveTo(27, 0); c.lineTo(17, -8); c.lineTo(17, -3.5); c.lineTo(9, -3.5); c.lineTo(9, 3.5); c.lineTo(17, 3.5); c.lineTo(17, 8); c.closePath();
  c.fill(); c.stroke();
  c.restore();
  // przerwa po przestawieniu (1 s) – kółko się domyka
  if (z.przerwa > 0) {
    c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 2.5;
    c.beginPath(); c.arc(x, y, 19, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - z.przerwa)); c.stroke();
  }
}

// Podświetlenie wybranego perłowego pola
function rysujWybranePole(c, p) {
  if (!p) return;
  const x = (p[0] + 0.5) * T, y = (p[1] + 0.5) * T - 3.5;
  c.strokeStyle = 'rgba(255,230,140,' + (0.6 + 0.4 * Math.sin(czas * 6)) + ')'; c.lineWidth = 2.5;
  c.beginPath(); c.ellipse(x, y, 16, 10, 0, 0, Math.PI * 2); c.stroke();
}
