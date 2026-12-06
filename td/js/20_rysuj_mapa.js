// Rysowanie mapy jak na referencji: skalne płaskowyże z wysokimi urwiskami nad przepaściami z wodą,
// kremowa ulica ze złotym brzegiem i wzorem w romby, mostki z łukami, perłowe pola na słupach, wodospady.
// Warstwa stała rysowana raz (przygotujWarstwe), a co klatkę: głębia (ryby, meduzy, bąbelki, promienie),
// strugi wodospadów, strzałki trasy i wir-zwrotnica.

const WARSTWA_SKALA = 2;  // warstwa stała w podwójnej rozdzielczości (ostra na telefonach)
const URWISKO = 54;       // wysokość urwiska pod płaskowyżem (px)
const UL_SZER = 32;       // szerokość ulicy (px)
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
    kolko(x + (losZ(++n) - 0.5) * 6, y + 5, 27 + losZ(n + 99) * 6);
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
    WODOSPADY.push({ x, y: y - 6, w: w[2], h: URWISKO + 70 });
  }
  for (const w of WODOSPADY) rysujWodospad(c, w);

  // 3. Góra płaskowyżów: jasny brzeg, płaszczyzna, faktura kamienia
  c.fillStyle = '#A99EEA'; c.fill(LAD);
  c.fillStyle = '#7468C8'; c.fill(przesun(LAD, 3));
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

// Drobne ozdoby rozsiane po skałach z dala od ulicy: korale, muszelki, rozgwiazdy, kępki kelpu.
function rysujDrobiazgi(c, M) {
  const S = M.siatka, m = M.dane, pom = document.createElement('canvas').getContext('2d');
  const wolne = (tx, ty) => { for (let y = ty - 1; y <= ty + 1; y++) for (let x = tx - 1; x <= tx + 1; x++) if (S[y] && S[y][x] && S[y][x] !== 3) return false; return S[ty] && S[ty][tx] === 0; };
  const lista = [];
  for (let n = 0; n < 900 && lista.length < 70; n++) {
    const x = losZ(n * 3.3 + 0.5) * M.szer, y = losZ(n * 7.9 + 0.2) * M.wys;
    if (!pom.isPointInPath(LAD, x, y) || !pom.isPointInPath(LAD, x, y + 10) || !wolne(Math.floor(x / T), Math.floor(y / T))) continue;
    if (lista.some(q => Math.abs(q[0] - x) < 26 && Math.abs(q[1] - y) < 18)) continue;
    lista.push([x, y, n]);
  }
  lista.sort((a, b) => a[1] - b[1]);
  for (const [x, y, n] of lista) {
    const r = losZ(n + 0.7);
    if (r < 0.45) rysujKoral(c, x, y, n, 0.7 + losZ(n) * 0.4);
    else if (r < 0.6) DEKO.rozgwiazda(c, x, y + 4, n);
    else if (r < 0.75) { c.fillStyle = '#F7C98A'; c.beginPath(); c.ellipse(x, y - 3, 6, 4, 0, Math.PI, 0); c.fill(); c.fillStyle = '#FBD9E8'; c.beginPath(); c.moveTo(x - 5, y - 3); c.quadraticCurveTo(x, y - 14, x + 5, y - 3); c.fill(); }
    else if (r < 0.88) { for (let k = 0; k < 3; k++) { c.fillStyle = k % 2 ? '#2F8F78' : '#47B596'; c.beginPath(); c.ellipse(x - 4 + k * 4, y - 9, 2.2, 9 + k, (k - 1) * 0.25, 0, Math.PI * 2); c.fill(); } }
    else { kolo(c, x, y - 3, 4, '#5A4FA8'); kolo(c, x + 5, y - 2, 3, '#6C61B8'); perla(c, x + 1, y - 7, 2.6); }
  }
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

// perłowe pole pod wieżę: kamienny słup, złoty pierścień, perła w środku
function rysujPole(c, x, y) {
  elipsa(c, x + 2, y + 14, 21, 6, 'rgba(20,10,60,0.38)');
  c.fillStyle = '#51478F'; rr(c, x - 17, y - 3, 34, 15, 7); c.fill();
  c.fillStyle = 'rgba(160,150,230,0.35)'; c.fillRect(x - 13, y + 1, 4, 9);
  elipsa(c, x, y - 2, 19, 10.5, '#B98A33');
  elipsa(c, x, y - 3.5, 19, 10, KOL.zloto);
  const g = c.createRadialGradient(x - 4, y - 7, 2, x, y - 4, 16);
  g.addColorStop(0, '#D9D6EA'); g.addColorStop(1, '#9893B8');
  c.fillStyle = g; c.beginPath(); c.ellipse(x, y - 4, 15, 8, 0, 0, Math.PI * 2); c.fill();
  elipsa(c, x, y - 2.5, 7, 3, 'rgba(60,50,110,0.3)');
  perla(c, x, y - 5.5, 5.5);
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
    for (let k = 0; k < 3; k++) kolo(c, w.x - w.w / 2 + k * w.w / 2, w.y + URWISKO + 8 + Math.sin(czas * 4 + k) * 2, 4, 'rgba(230,250,255,0.35)');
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
