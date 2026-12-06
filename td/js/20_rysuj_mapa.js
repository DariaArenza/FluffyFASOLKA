// Rysowanie mapy jak na referencji: skalne płaskowyże z wysokimi urwiskami nad przepaściami z wodą,
// kremowa ulica ze złotym brzegiem i wzorem w romby, mostki z łukami, perłowe pola na słupach, wodospady.
// Warstwa stała rysowana raz (przygotujWarstwe), a co klatkę: głębia (ryby, meduzy, bąbelki, promienie),
// strugi wodospadów, strzałki trasy i wir-zwrotnica.

const WARSTWA_SKALA = 2;  // warstwa stała w podwójnej rozdzielczości (ostra na telefonach)
const URWISKO = 54;       // wysokość urwiska pod płaskowyżem (px)
const UL_SZER = 42;       // szerokość ulicy (px) – szersza niż pole, żeby trasa zajmowała więcej ekranu
let LAD = null;           // Path2D – kształt wszystkich płaskowyżów (góra)
let WODOSPADY = [];       // [{x, y, w, h}] – policzone przy budowie warstwy

function naMoscieXY(m, x, y) {
  return m.mosty.some(b => Math.abs(y - (b.y + 0.5) * T) < T * 0.6 && x > b.x1 * T - 6 && x < (b.x2 + 1) * T + 6);
}

// Kształt lądu: koła wzdłuż ulicy (bez przęseł mostów), pod polami, pod dekoracjami i dodatkowe wyspy.
function zbudujLad(M) {
  const m = M.dane, P = new Path2D();
  const kolko = (x, y, r) => { P.moveTo(x + r, y); P.arc(x, y, r, 0, Math.PI * 2); };
  const owal = (x, y, rx, ry) => { P.moveTo(x + rx, y); P.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); };
  let n = 0;
  for (const o of Object.values(M.odc)) for (let i = 0; i < o.px.length; i += 3) {
    const [x, y] = o.px[i]; if (naMoscieXY(m, x, y)) continue;
    kolko(x + (losZ(++n) - 0.5) * 6, y + 5, 32 + losZ(n + 99) * 6);
  }
  for (const p of m.pola) kolko((p[0] + 0.5) * T, (p[1] + 0.6) * T, 25);
  for (const d of m.dekoracje) {
    const r = DEKO_ROZMIAR[d[0]];
    owal((d[1] + 0.5 + (r[0] % 2 ? 0 : 0.5)) * T, (d[2] + 0.55) * T, r[0] * T / 2 + 6, 18);
  }
  for (const w of m.wyspy) {
    owal(w[0] * T, w[1] * T, w[2] * T, w[3] * T);
    for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; kolko(w[0] * T + Math.cos(a) * w[2] * T * 0.92, w[1] * T + Math.sin(a) * w[3] * T * 0.92, 18 + losZ(k + w[0]) * 14); }
  }
  // brama przy wejściu stoi na lądzie
  owal(14, (m.start[1] + 0.5) * T, 40, 46);
  return P;
}

function przesun(P, dy) { const Q = new Path2D(); Q.addPath(P, { a: 1, b: 0, c: 0, d: 1, e: 0, f: dy }); return Q; }

// Rysuje całą stałą warstwę mapy do osobnego płótna.
function przygotujWarstwe(M) {
  const c2 = document.createElement('canvas');
  c2.width = M.szer * WARSTWA_SKALA; c2.height = M.wys * WARSTWA_SKALA;
  let c = c2.getContext('2d');
  c.scale(WARSTWA_SKALA, WARSTWA_SKALA);
  const m = M.dane;
  LAD = zbudujLad(M);
  const zc = c;                                   // główne płótno warstwy
  const l2 = document.createElement('canvas');    // ląd osobno, żeby wyciąć przepaście pod mostami
  l2.width = c2.width; l2.height = c2.height;
  c = l2.getContext('2d'); c.scale(WARSTWA_SKALA, WARSTWA_SKALA);

  // 1. Urwiska: warstwy coraz jaśniejsze ku górze (widok 3/4)
  for (let dy = URWISKO; dy >= 2; dy -= 2) {
    const t = dy / URWISKO;
    c.fillStyle = `rgb(${lerp(86, 38, t) | 0},${lerp(74, 34, t) | 0},${lerp(170, 104, t) | 0})`;
    c.fill(przesun(LAD, dy));
  }
  // pionowe żłobienia i jaśniejsze żyłki skały na ścianach urwisk
  c.save();
  const sciana = new Path2D(); for (let dy = 0; dy <= URWISKO; dy += 6) sciana.addPath(LAD, { a: 1, b: 0, c: 0, d: 1, e: 0, f: dy });
  c.clip(sciana);
  for (let x = 0, n = 0; x < M.szer; x += 5 + losZ(n) * 7, n++) {
    for (let y = 0; y < M.wys + URWISKO; y += 40 + losZ(n * 3) * 30) {
      const h = 10 + losZ(n + y) * 26;
      c.fillStyle = losZ(n * 7 + y) > 0.55 ? 'rgba(130,118,215,0.32)' : 'rgba(24,18,70,0.32)';
      rr(c, x, y + losZ(n + 5) * 20, 2.5 + losZ(n) * 2, h, 1.5); c.fill();
    }
  }
  c.restore();

  // 2. Wodospady: spadają z krawędzi płaskowyżu w przepaść (góra przykryje ich początek)
  const pom = document.createElement('canvas').getContext('2d');
  WODOSPADY = [];
  for (const w of m.wodospady) {
    const x = w[0] * T; let y = w[1] * T;
    while (y < M.wys && pom.isPointInPath(LAD, x, y)) y += 2;
    // spada do następnej skały poniżej (nie na dekoracje niższego płaskowyżu)
    let d = 8; while (d < URWISKO + 70 && !pom.isPointInPath(LAD, x, y + d)) d += 2;
    for (const dd of m.dekoracje) { // ani na dekoracje stojące pod spodem
      const r = DEKO_ROZMIAR[dd[0]], cx = (dd[1] + 0.5 + (r[0] % 2 ? 0 : 0.5)) * T, gora = (dd[2] + 0.4 - r[1]) * T;
      if (Math.abs(cx - x) < r[0] * T / 2 + w[2] / 2 && gora > y) d = Math.min(d, gora - y);
    }
    if (d >= 36) WODOSPADY.push({ x, y: y - 6, w: w[2], h: d + 6 });
  }
  for (const w of WODOSPADY) rysujWodospad(c, w);

  // 3. Góra płaskowyżów: jasny brzeg, płaszczyzna, faktura kamienia
  c.fillStyle = '#9C91E2'; c.fill(LAD);
  c.fillStyle = '#6C60C0'; c.fill(przesun(LAD, 3));
  c.save(); c.clip(LAD);
  for (let n = 0; n < 420; n++) {   // płyty skalne i rysy
    const x = losZ(n * 1.7) * M.szer, y = losZ(n * 2.3 + 1) * M.wys, r = 3 + losZ(n * 5.1) * 6;
    elipsa(c, x, y, r * 1.5, r * 0.6, losZ(n) > 0.5 ? 'rgba(95,84,186,0.45)' : 'rgba(160,150,236,0.22)');
  }
  for (let n = 0; n < 140; n++) {  // kolorowe kamyczki
    const x = losZ(n * 9.1) * M.szer, y = losZ(n * 4.7 + 2) * M.wys;
    kolo(c, x, y, 1.6 + losZ(n) * 1.6, ['#F3A8D2', '#9BE3F0', '#FFE3A1', '#C9B8FF'][n % 4]);
  }
  c.restore();
  przebarwStrefy(c, l2, M);
  // przepaście pod mostami
  c.globalCompositeOperation = 'destination-out';
  for (const b of m.mosty) {
    const x0 = (b.x1 + 0.6) * T, x1 = (b.x2 + 0.4) * T, yc = (b.y + 0.5) * T;
    c.beginPath(); c.ellipse((x0 + x1) / 2, yc + 30, (x1 - x0) / 2, 62, 0, 0, Math.PI * 2); c.fill();
  }
  c.globalCompositeOperation = 'source-over';
  zc.save(); zc.setTransform(1, 0, 0, 1, 0, 0); zc.drawImage(l2, 0, 0); zc.restore();
  c = zc;
  rysujDrobiazgi(c, M);

  // 4. Brama przy wejściu wrogów
  rysujBrame(c, M);

  // 5. Mostki: korpus z łukiem i tylna balustrada
  for (const b of m.mosty) rysujMostSpod(c, b);

  // 6. Ulica
  rysujUlice(c, M);

  // 7. Mostki: przednia balustrada
  for (const b of m.mosty) rysujBalustrade(c, b.x1 * T - 6, (b.x2 + 1) * T + 6, (b.y + 0.5) * T + UL_SZER / 2 + 3, 1);

  // 8. Perłowe pola na słupach
  for (const p of m.pola) rysujPole(c, (p[0] + 0.5) * T, (p[1] + 0.5) * T);

  // 9. Pałac, dekoracje, pierwszy plan (21_rysuj_dekoracje.js)
  rysujDekoracjeWarstwa(c, M);
  rysujPierwszyPlan(c, M);
  return c2;
}

// Strefy kolorów: okolice mapy mają różny kamień (turkus, róż, mięta, błękit, brzoskwinia, część zostaje lawendowa).
// Przebarwia urwiska i wierzch trybem „color” – cieniowanie zostaje, zmienia się tylko barwa.
const STREFY_KOL = ['#5FD8E6', '#F7A3CF', null, '#7FE0C8', '#6E9CFF', null, '#FFB894', '#5FD8E6', null, '#F7A3CF', '#6E9CFF', null];
function przebarwStrefy(c, l2, M) {
  const t = document.createElement('canvas'); t.width = l2.width; t.height = l2.height;
  const k = t.getContext('2d'); k.scale(WARSTWA_SKALA, WARSTWA_SKALA);
  for (let n = 0; n < 12; n++) {
    const kol = STREFY_KOL[n]; if (!kol) continue;
    const x = (n % 4 + 0.15 + losZ(n * 1.3) * 0.7) / 4 * M.szer, y = (Math.floor(n / 4) + 0.15 + losZ(n * 2.9) * 0.7) / 3 * M.wys;
    const R = 190 + losZ(n * 4.1) * 80, g = k.createRadialGradient(x, y, 0, x, y, R);
    g.addColorStop(0, kol); g.addColorStop(0.55, kol + 'CC'); g.addColorStop(1, kol + '00');
    k.fillStyle = g; k.fillRect(x - R, y - R, R * 2, R * 2);
  }
  k.setTransform(1, 0, 0, 1, 0, 0);
  k.globalCompositeOperation = 'destination-in'; k.drawImage(l2, 0, 0);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalCompositeOperation = 'hue'; c.globalAlpha = 0.55; c.drawImage(t, 0, 0);
  c.globalCompositeOperation = 'soft-light'; c.globalAlpha = 0.7; c.drawImage(t, 0, 0);
  c.restore();
}

// Drobne ozdoby rozsiane po skałach z dala od ulicy: korale, muszelki, rozgwiazdy, kępki kelpu.
function rysujDrobiazgi(c, M) {
  const S = M.siatka, pom = document.createElement('canvas').getContext('2d');
  const naLadzie = (x, y) => pom.isPointInPath(LAD, x, y);
  const wolne = (tx, ty, r) => { for (let y = ty - r; y <= ty + r; y++) for (let x = tx - r; x <= tx + r; x++) if (S[y] && S[y][x] && S[y][x] !== 3) return false; return S[ty] && S[ty][tx] === 0; };
  // 1. Płaskie plamy na ziemi (najniżej w hierarchii): mozaika z muszelek, jaśniejszy piasek, kępki trawy morskiej
  const plamy = [];
  for (let n = 0; n < 1400 && plamy.length < 46; n++) {
    const x = losZ(n * 5.7 + 0.3) * M.szer, y = losZ(n * 3.1 + 0.9) * M.wys, tx = Math.floor(x / T), ty = Math.floor(y / T);
    if (!naLadzie(x - 22, y) || !naLadzie(x + 22, y) || !naLadzie(x, y + 12) || !wolne(tx, ty, 1)) continue;
    if (plamy.some(q => Math.hypot(q[0] - x, (q[1] - y) * 1.6) < 70)) continue;
    plamy.push([x, y, n]);
  }
  for (const [x, y, n] of plamy) {
    const r = losZ(n + 0.3);
    if (r < 0.4) mozaika(c, x, y, 18 + losZ(n) * 8, n);
    else if (r < 0.7) { elipsa(c, x, y, 24 + losZ(n) * 10, 9, 'rgba(190,180,250,0.22)'); for (let k = 0; k < 7; k++) kolo(c, x - 18 + losZ(n + k) * 36, y - 5 + losZ(n * 2 + k) * 10, 1.4, 'rgba(240,232,255,0.55)'); }
    else trawaMorska(c, x, y, n);
  }
  // 2. Drobiazgi: korale, rozgwiazdy, muszle z perłą, kryształy, misy z koralem, ławki-muszle, kamyczki
  const lista = [];
  for (let n = 0; n < 1600 && lista.length < 60; n++) {
    const x = losZ(n * 3.3 + 0.5) * M.szer, y = losZ(n * 7.9 + 0.2) * M.wys;
    if (!naLadzie(x, y) || !naLadzie(x, y + 10) || !wolne(Math.floor(x / T), Math.floor(y / T), 1)) continue;
    if (lista.some(q => Math.abs(q[0] - x) < 26 && Math.abs(q[1] - y) < 18)) continue;
    lista.push([x, y, n]);
  }
  lista.sort((a, b) => a[1] - b[1]);
  for (const [x, y, n] of lista) {
    const r = losZ(n + 0.7);
    if (r < 0.3) rysujKoral(c, x, y, n, 0.7 + losZ(n) * 0.4);
    else if (r < 0.4) DEKO.rozgwiazda(c, x, y + 4, n);
    else if (r < 0.52) muszlaZPerla(c, x, y);
    else if (r < 0.62) krysztal(c, x, y, n);
    else if (r < 0.72) trawaMorska(c, x, y, n);
    else if (r < 0.8) misaKoral(c, x, y, n);
    else if (r < 0.86) lawkaMuszla(c, x, y);
    else if (r < 0.93) { kolo(c, x, y - 3, 6, '#4F4596'); kolo(c, x + 7, y - 2, 4.5, '#5E53A8'); DEKO.rozgwiazda(c, x - 1, y - 4, n); }
    else { kolo(c, x, y - 3, 4, '#5A4FA8'); kolo(c, x + 5, y - 2, 3, '#6C61B8'); perla(c, x + 1, y - 7, 2.6); }
  }
}

// mozaika z płytek ułożonych w koła (plac), lekko przezroczysta – tło dla dekoracji, nie konkuruje z ulicą
function mozaika(c, x, y, R, n) {
  c.save(); c.globalAlpha = 0.5;
  elipsa(c, x, y, R + 3, (R + 3) * 0.45, '#5C51A8');
  const kol = ['#D9CCF7', '#F3B8D6', '#BFE3F2', '#FFE7B8'];
  for (let ring = 0; ring < 3; ring++) {
    const rr2 = R * (0.3 + ring * 0.33), ile = 6 + ring * 6;
    for (let k = 0; k < ile; k++) { const a = k / ile * Math.PI * 2 + ring * 0.3; elipsa(c, x + Math.cos(a) * rr2, y + Math.sin(a) * rr2 * 0.45, 2.8, 1.5, kol[(k + ring + n) % 4]); }
  }
  kolo(c, x, y, 3, '#FFF4DE');
  c.restore();
}
function trawaMorska(c, x, y, n) {
  for (let k = 0; k < 4; k++) {
    c.fillStyle = k % 2 ? '#2F8F9A' : '#4CB8B0';
    const h = 9 + losZ(n + k) * 7;
    c.beginPath(); c.moveTo(x - 6 + k * 4, y); c.quadraticCurveTo(x - 9 + k * 4 + losZ(n * k) * 6, y - h * 0.6, x - 5 + k * 4, y - h);
    c.quadraticCurveTo(x - 4 + k * 4, y - h * 0.5, x - 3 + k * 4, y); c.fill();
  }
  elipsa(c, x, y, 8, 2.5, '#3E3684');
}
function muszlaZPerla(c, x, y) {
  elipsa(c, x, y, 7, 2.5, 'rgba(20,10,60,0.35)');
  c.fillStyle = '#E8B64E'; c.beginPath(); c.ellipse(x, y - 3, 6.5, 3.5, 0, 0, Math.PI); c.fill();
  c.fillStyle = '#D7B8F2'; c.beginPath(); c.moveTo(x - 7, y - 4); c.quadraticCurveTo(x, y - 17, x + 7, y - 4); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(150,110,210,0.6)'; c.lineWidth = 0.8;
  for (const k of [-3.5, 0, 3.5]) { c.beginPath(); c.moveTo(x, y - 4); c.lineTo(x + k, y - 12); c.stroke(); }
  perla(c, x, y - 4.5, 3);
}
function krysztal(c, x, y, n) {
  elipsa(c, x, y, 8, 2.5, '#4A4190');
  const kr = (dx, h, w, k1, k2) => { c.fillStyle = k1; c.beginPath(); c.moveTo(x + dx - w, y - 1); c.lineTo(x + dx - w, y - h + 4); c.lineTo(x + dx, y - h); c.lineTo(x + dx + w, y - h + 4); c.lineTo(x + dx + w, y - 1); c.fill();
    c.fillStyle = k2; c.beginPath(); c.moveTo(x + dx, y - h); c.lineTo(x + dx + w, y - h + 4); c.lineTo(x + dx + w, y - 1); c.lineTo(x + dx, y - 1); c.fill(); };
  kr(-4, 10, 3, '#C6B2F5', '#9C84E6'); kr(4, 9, 3, '#C6B2F5', '#9C84E6'); kr(0, 15, 3.5, '#DCCDFA', '#AE97EE');
}
function misaKoral(c, x, y, n) {
  elipsa(c, x, y, 7, 2.2, 'rgba(20,10,60,0.35)');
  c.fillStyle = '#C9C0F0'; c.fillRect(x - 2, y - 5, 4, 5); c.fillRect(x - 4, y - 1.5, 8, 1.5);
  rysujKoral(c, x, y - 9, n, 0.5);
  c.fillStyle = '#E4DEFA'; c.beginPath(); c.ellipse(x, y - 8, 8, 3.5, 0, 0, Math.PI); c.fill();
  c.fillStyle = KOL.zloto; c.fillRect(x - 8, y - 9, 16, 1.6);
}
function lawkaMuszla(c, x, y) {
  elipsa(c, x, y, 13, 3, 'rgba(20,10,60,0.35)');
  c.fillStyle = '#D9CCF7';
  c.beginPath(); c.moveTo(x - 11, y - 7); for (let k = 0; k <= 5; k++) { const a = Math.PI + k / 5 * Math.PI; c.lineTo(x + Math.cos(a) * 11, y - 7 + Math.sin(a) * 9 - (k % 2) * 1.5); } c.closePath(); c.fill();
  c.fillStyle = '#ECE6FB'; c.fillRect(x - 12, y - 8, 24, 4);
  c.fillStyle = '#B7ADEB'; c.fillRect(x - 11, y - 4, 3, 4); c.fillRect(x + 8, y - 4, 3, 4);
  perla(c, x - 12, y - 9, 2.2); perla(c, x + 12, y - 9, 2.2);
}

function rysujWodospad(c, w) {
  const g = c.createLinearGradient(0, w.y, 0, w.y + w.h);
  g.addColorStop(0, '#9FEAFF'); g.addColorStop(0.55, 'rgba(80,200,240,0.85)'); g.addColorStop(1, 'rgba(60,170,230,0)');
  c.fillStyle = g; rr(c, w.x - w.w / 2, w.y, w.w, w.h, 4); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.45)';
  for (let k = 0; k < 3; k++) c.fillRect(w.x - w.w / 2 + 3 + k * (w.w - 6) / 2.5, w.y + 4, 2, w.h * 0.6);
  elipsa(c, w.x, w.y + 2, w.w / 2 + 3, 4, '#D8F7FF');
}

function rysujUlice(c, M) {
  const linie = Object.values(M.odc);
  c.lineCap = 'round'; c.lineJoin = 'round';
  const obrys = (w, kol, dy) => {
    c.strokeStyle = kol; c.lineWidth = w;
    for (const o of linie) { c.beginPath(); o.px.forEach((p, i) => i ? c.lineTo(p[0], p[1] + (dy || 0)) : c.moveTo(p[0], p[1] + (dy || 0))); c.stroke(); }
  };
  obrys(UL_SZER + 6, 'rgba(25,15,70,0.35)', 9);   // cień na skale
  obrys(UL_SZER, '#B98D50', 5);                     // bok płyt
  obrys(UL_SZER, '#F1C463');                        // złoty brzeg
  obrys(UL_SZER - 7, '#FCE9CC');                    // kremowa nawierzchnia
  obrys(UL_SZER - 17, 'rgba(255,250,240,0.55)');    // jaśniejszy środek
  // romby i kropki wzdłuż ulicy
  for (const o of linie) {
    for (let s = 14, n = 0; s < o.dl - 8; s += 13, n++) {
      let i = 1; while (i < o.dlug.length - 1 && o.dlug[i] < s) i++;
      const p = o.px[i], q = o.px[i - 1], a = Math.atan2(p[1] - q[1], p[0] - q[0]);
      if (naMoscieXY(M.dane, p[0], p[1]) && n % 2) continue;
      c.save(); c.translate(p[0], p[1]); c.rotate(a);
      if (n % 2 === 0) { c.fillStyle = '#EEC488'; c.beginPath(); c.moveTo(-5, 0); c.lineTo(0, -3.6); c.lineTo(5, 0); c.lineTo(0, 3.6); c.closePath(); c.fill(); }
      else { c.fillStyle = 'rgba(214,170,110,0.45)'; c.fillRect(-0.6, -UL_SZER / 2 + 4, 1.2, UL_SZER - 8); }
      c.restore();
    }
  }
}

function rysujMostSpod(c, b) {
  const x0 = b.x1 * T - 6, x1 = (b.x2 + 1) * T + 6, yc = (b.y + 0.5) * T, w = x1 - x0;
  const yd = yc + UL_SZER / 2 - 2;
  // ściana mostu z dużym łukiem
  c.fillStyle = '#7F74C9'; rr(c, x0, yd, w, 30, 4); c.fill();
  c.fillStyle = '#B4AAEA'; rr(c, x0, yd - 2, w, 10, 3); c.fill();
  c.fillStyle = '#5A4FA8';
  c.beginPath(); c.moveTo(x0 + 14, yd + 32); c.quadraticCurveTo(x0 + w / 2, yd - 2, x1 - 14, yd + 32); c.closePath(); c.fill();
  c.fillStyle = 'rgba(20,30,80,0.55)';
  c.beginPath(); c.moveTo(x0 + 18, yd + 32); c.quadraticCurveTo(x0 + w / 2, yd + 6, x1 - 18, yd + 32); c.closePath(); c.fill();
  // filary
  for (const x of [x0, x1 - 12]) { c.fillStyle = '#6C61B8'; c.fillRect(x, yd, 12, 46); c.fillStyle = '#9A90DE'; c.fillRect(x, yd, 4, 46); }
  // muszelka na zworniku
  c.fillStyle = KOL.zloto; c.beginPath(); c.moveTo(x0 + w / 2 - 6, yd + 6); c.quadraticCurveTo(x0 + w / 2, yd - 4, x0 + w / 2 + 6, yd + 6); c.closePath(); c.fill();
  // tylna balustrada (za ulicą)
  rysujBalustrade(c, x0, x1, yc - UL_SZER / 2 + 1, 0.9);
}

function rysujBalustrade(c, x0, x1, y, jasn) {
  c.globalAlpha = jasn;
  c.fillStyle = '#8D82CF'; rr(c, x0, y - 9, x1 - x0, 5, 2.5); c.fill();
  c.fillStyle = '#E4DEFA'; rr(c, x0, y - 11, x1 - x0, 4, 2); c.fill();
  c.fillStyle = '#D2CAF2'; for (let x = x0 + 6; x < x1 - 4; x += 7) rr(c, x - 1.3, y - 8, 2.6, 8, 1.3), c.fill();
  for (const x of [x0 + 5, (x0 + x1) / 2, x1 - 5]) {
    c.fillStyle = '#B7ADEB'; rr(c, x - 4.5, y - 16, 9, 18, 2.5); c.fill();
    c.fillStyle = '#E4DEFA'; c.fillRect(x - 4.5, y - 16, 3, 18);
    perla(c, x, y - 19, 5);
  }
  c.globalAlpha = 1;
}

// perłowe pole pod wieżę (jak na referencji): jasny kremowy krążek ze złotym brzegiem i perłą na skalnym słupie.
// Po ulicy to najjaśniejsza rzecz na mapie, żeby od razu było widać, gdzie można stawiać wieże.
function rysujPole(c, x, y) {
  poswiata(c, x, y - 2, 34, 'rgba(255,226,150,1)', 0.35);
  elipsa(c, x + 2, y + 15, 23, 6, 'rgba(20,10,60,0.4)');
  c.fillStyle = '#4A4188'; rr(c, x - 19, y - 3, 38, 17, 8); c.fill();
  c.fillStyle = 'rgba(170,160,240,0.4)'; c.fillRect(x - 14, y + 2, 4, 10);
  elipsa(c, x, y - 1.5, 21.5, 12, '#B98A33');
  elipsa(c, x, y - 3.5, 21.5, 11.5, KOL.zloto);
  elipsa(c, x, y - 4, 18.5, 9.5, '#FFF4DE');
  const g = c.createRadialGradient(x - 4, y - 7, 1, x, y - 4, 13);
  g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#E6DDF7');
  c.fillStyle = g; c.beginPath(); c.ellipse(x, y - 4, 13, 6.5, 0, 0, Math.PI * 2); c.fill();
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; kolo(c, x + Math.cos(a) * 16, y - 4 + Math.sin(a) * 8, 1.1, '#E9BE63'); }
  elipsa(c, x, y - 3, 6.5, 2.6, 'rgba(80,60,140,0.25)');
  perla(c, x, y - 6.5, 6);
}

// Wolne pola co klatkę: spokojnie pulsujący pierścień światła i iskierka nad perłą.
function rysujPolaRuch(c, M, zajete) {
  for (const p of M.dane.pola) {
    if (zajete(p)) continue;
    const x = (p[0] + 0.5) * T, y = (p[1] + 0.5) * T - 4, f = (czas * 0.6 + p[0] * 0.13 + p[1] * 0.07) % 1;
    c.strokeStyle = 'rgba(255,236,170,' + (0.5 * (1 - f)).toFixed(3) + ')'; c.lineWidth = 2;
    c.beginPath(); c.ellipse(x, y, 19 + f * 7, 9.5 + f * 3.5, 0, 0, Math.PI * 2); c.stroke();
    const b = 0.5 + 0.5 * Math.sin(czas * 2.2 + p[0]);
    c.globalAlpha = 0.35 + 0.5 * b; c.fillStyle = '#FFFFFF';
    const sx = x + 3, sy = y - 9 - b * 2, r = 1.5 + b * 1.5;
    c.beginPath(); c.moveTo(sx, sy - r * 2); c.lineTo(sx + r * 0.5, sy); c.lineTo(sx, sy + r * 2); c.lineTo(sx - r * 0.5, sy); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(sx - r * 2, sy); c.lineTo(sx, sy - r * 0.5); c.lineTo(sx + r * 2, sy); c.lineTo(sx, sy + r * 0.5); c.closePath(); c.fill();
    c.globalAlpha = 1;
  }
}

// ——— co klatkę ———

// Głębia pod mapą: promienie światła, ławice rybek, meduzy, bąbelki (widać je tylko w przepaściach).
function rysujGlebie(c, M) {
  c.save();
  for (let k = 0; k < 5; k++) {
    const x = 120 + k * 260 + Math.sin(czas * 0.2 + k) * 30, a = 0.05 + 0.03 * Math.sin(czas * 0.5 + k * 2);
    c.fillStyle = `rgba(190,240,255,${a})`;
    c.beginPath(); c.moveTo(x, -10); c.lineTo(x + 70, -10); c.lineTo(x + 230, M.wys); c.lineTo(x + 120, M.wys); c.fill();
  }
  for (let s = 0; s < 6; s++) {     // ławice
    const kier = s % 2 ? 1 : -1, y = (3 + s * 3.6) * T + Math.sin(czas * 0.7 + s) * 10;
    const x0 = ((czas * (18 + s * 4) * kier + s * 300) % (M.szer + 300) + M.szer + 300) % (M.szer + 300) - 150;
    c.fillStyle = s % 3 ? 'rgba(90,190,235,0.55)' : 'rgba(120,150,235,0.5)';
    for (let f = 0; f < 6; f++) {
      const fx = x0 + (f % 3) * 16 * -kier + (f > 2 ? 7 : 0), fy = y + (f > 2 ? 9 : 0) + Math.sin(czas * 3 + f) * 1.5;
      c.beginPath(); c.ellipse(fx, fy, 6, 2.8, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(fx - 5 * kier, fy); c.lineTo(fx - 10 * kier, fy - 3.5); c.lineTo(fx - 10 * kier, fy + 3.5); c.fill();
    }
  }
  for (let j = 0; j < 4; j++) {     // meduzy
    const x = (j * 337 + 150 + czas * 6 * (j % 2 ? 1 : -1) + M.szer * 4) % M.szer, y = (5 + j * 4.5) * T + Math.sin(czas * 0.9 + j * 2) * 18;
    const p = 1 + Math.sin(czas * 2 + j) * 0.08;
    c.fillStyle = 'rgba(205,190,255,0.5)';
    c.beginPath(); c.ellipse(x, y, 13 * p, 10 / p, 0, Math.PI, 0); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.ellipse(x - 4, y - 5, 3, 2, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(205,190,255,0.45)'; c.lineWidth = 1.5;
    for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(x + k * 4, y); for (let t = 1; t <= 4; t++) c.lineTo(x + k * 4 + Math.sin(czas * 3 + t + k) * 2, y + t * 6); c.stroke(); }
  }
  c.fillStyle = 'rgba(210,245,255,0.35)';
  for (let b = 0; b < 40; b++) {    // bąbelki
    const x = losZ(b) * M.szer + Math.sin(czas + b) * 4, y = M.wys - ((czas * (14 + losZ(b + 3) * 16) + losZ(b + 9) * M.wys) % (M.wys + 20));
    c.beginPath(); c.arc(x, y, 1.2 + losZ(b + 1) * 2, 0, Math.PI * 2); c.fill();
  }
  c.restore();
}

// Płynąca woda na wodospadach
function rysujWodospadyRuch(c) {
  c.fillStyle = 'rgba(255,255,255,0.5)';
  for (const w of WODOSPADY) {
    for (let k = 0; k < 4; k++) {
      const y = w.y + ((czas * 60 + k * 31 + w.x) % (w.h * 0.7));
      c.fillRect(w.x - w.w / 2 + 2 + ((k * 5) % (w.w - 4)), y, 1.6, 10);
    }
    if (w.h > URWISKO + 40) for (let k = 0; k < 3; k++) kolo(c, w.x - w.w / 2 + k * w.w / 2, w.y + URWISKO + 8 + Math.sin(czas * 4 + k) * 2, 4, 'rgba(230,250,255,0.35)');
  }
}

// Złote strzałki płynące po aktualnej trasie – pokazują, dokąd pójdą wrogowie.
function rysujStrzalkiTrasy(c, M) {
  const tr = aktualnaTrasa(M), dl = dlugoscTrasy(M, tr), krok = 70;
  const off = (czas * 34) % krok;
  c.fillStyle = 'rgba(215,145,45,0.6)';
  for (let s = off + 20; s < dl - 16; s += krok) {
    const p = punktNaTrasie(M, tr, s); if (!p) break;
    c.save(); c.translate(p[0], p[1]); c.rotate(Math.atan2(p[3], p[2]));
    c.beginPath(); c.moveTo(5, 0); c.lineTo(-3, -5.5); c.lineTo(-0.5, 0); c.lineTo(-3, 5.5); c.closePath(); c.fill();
    c.restore();
  }
}

// Wir-zwrotnica: niebieski wir (widok 3/4) i strzałki: jasna do wybranej odnogi, szara do drugiej.
function rysujZwrotnice(c, M, z) {
  const x = (z.x + 0.5) * T, y = (z.y + 0.5) * T;
  const kier = k => { const o = M.odc[k].px; return Math.atan2(o[8][1] - o[0][1], o[8][0] - o[0][0]); };
  const wej = M.odc[z.po].px, wl = wej.length;
  const strz = (a, akt) => {
    c.save(); c.translate(x, y); c.scale(1, 0.8); c.rotate(a);
    c.fillStyle = akt ? '#FFF6D8' : 'rgba(120,135,175,0.75)';
    c.strokeStyle = akt ? '#C98A1E' : 'rgba(60,70,110,0.6)'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(38, 0); c.lineTo(28, -8); c.lineTo(28, -3.2); c.lineTo(22, -3.2); c.lineTo(22, 3.2); c.lineTo(28, 3.2); c.lineTo(28, 8); c.closePath();
    c.fill(); c.stroke(); c.restore();
  };
  elipsa(c, x, y + 6, 24, 9, 'rgba(15,20,70,0.35)');
  elipsa(c, x, y + 2, 22, 14, '#1D5FB0');
  const g = c.createRadialGradient(x, y, 2, x, y, 21);
  g.addColorStop(0, '#E6FBFF'); g.addColorStop(0.45, '#62C8F2'); g.addColorStop(1, '#2C7FD0');
  c.fillStyle = g; c.beginPath(); c.ellipse(x, y, 21, 13, 0, 0, Math.PI * 2); c.fill();
  c.save(); c.translate(x, y); c.scale(1, 0.62);
  c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 2.4; c.lineCap = 'round';
  const obr = czas * 2.4;
  for (let r = 0; r < 3; r++) { c.beginPath(); c.arc(0, 0, 6 + r * 5, obr + r * 2.1, obr + r * 2.1 + 2.5); c.stroke(); }
  c.restore();
  strz(Math.atan2(wej[wl - 9][1] - wej[wl - 1][1], wej[wl - 9][0] - wej[wl - 1][0]) + Math.PI, false);
  z.odnogi.forEach((k, i) => strz(kier(k), i === z.stan));
  if (z.przerwa > 0) {
    c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 2.5;
    c.beginPath(); c.ellipse(x, y, 25, 16, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - z.przerwa)); c.stroke();
  }
}

// Podświetlenie wybranego perłowego pola
function rysujWybranePole(c, p) {
  if (!p) return;
  const x = (p[0] + 0.5) * T, y = (p[1] + 0.5) * T - 3.5;
  c.strokeStyle = 'rgba(255,240,170,' + (0.6 + 0.4 * Math.sin(czas * 6)) + ')'; c.lineWidth = 3;
  c.beginPath(); c.ellipse(x, y, 23, 13, 0, 0, Math.PI * 2); c.stroke();
}
