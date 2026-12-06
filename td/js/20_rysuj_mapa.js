// Rysowanie mapy jak na referencji: skalne płaskowyże z wysokimi urwiskami nad przepaściami z wodą,
// kremowa ulica ze złotym brzegiem i wzorem w romby, mostki z łukami, perłowe pola na słupach, wodospady.
// Warstwa stała rysowana raz (przygotujWarstwe), a co klatkę: głębia (ryby, meduzy, bąbelki, promienie),
// strugi wodospadów, strzałki trasy i wir-zwrotnica.

const WARSTWA_SKALA = 2;  // warstwa stała w podwójnej rozdzielczości (ostra na telefonach)
const URWISKO = 50;       // typowa wysokość urwiska wyspy (px) – wysokości poszczególnych wysp w MAPA1.wyspy
const UL_SZER = 42;       // szerokość ulicy (px) – szersza niż pole, żeby trasa zajmowała więcej ekranu
let LAD = null;           // Path2D – suma wszystkich wysp (26_wyspy.js)
let WODOSPADY = [];       // [{x, y, w, h}] – policzone przy budowie warstwy

function naMoscieXY(m, x, y) {
  return m.mosty.some(b => Math.abs(y - (b.y + 0.5) * T) < T * 0.6 && x > b.x1 * T - 6 && x < (b.x2 + 1) * T + 6);
}

// Kształt lądu (zbudujLad, wyspy) – 26_wyspy.js

function przesun(P, dy) { const Q = new Path2D(); Q.addPath(P, { a: 1, b: 0, c: 0, d: 1, e: 0, f: dy }); return Q; }

// Rysuje całą stałą warstwę mapy do osobnego płótna.
function przygotujWarstwe(M) {
  const c2 = document.createElement('canvas');
  c2.width = M.szer * WARSTWA_SKALA; c2.height = M.wys * WARSTWA_SKALA;
  let c = c2.getContext('2d');
  c.scale(WARSTWA_SKALA, WARSTWA_SKALA);
  const m = M.dane;
  LAD = zbudujLad(M);
  // 0. Dalekie tło (sylwetki we mgle) i niskie skały w wodzie – 29_glebia_wysp.js
  // 6.12.2026: sylwetki (rysujWidokTla) i ciemne głębiny wyłączone – nakładały się na malowane tło (szare kolumny)
  rysujGlebiny(c, M, true);    // tylko miejsca na wodorosty (29b), bez ciemnej warstwy
  rysujSkalyTla(c, M);
  // 1–3. Wyspy od tyłu do przodu (urwiska, wierzch, wodospady) i akcenty na brzegach – 26_wyspy.js
  rysujWyspy(c, M);
  rysujAkcenty(c, M);

  // 4. Brama przy wejściu wrogów (od tu sztandary i wiszące latarnie idą do warstwy ruchu – 29c)
  zacznijZapisRuchu(c);
  rysujBrame(c, M);
  rysujPlacyki(c, M);          // placyki pod budynkami, ścieżki, rabaty (29b)

  // 5. Mostki: korpus z łukiem i tylna balustrada
  for (const b of m.mosty) rysujMostSpod(c, b);

  // 6. Ulica
  rysujUlice(c, M);
  rysujKregiSwiatla(c, M);     // ciepłe kręgi pod latarniami (29b)

  // 7. Mostki: przednia balustrada
  for (const b of m.mosty) rysujBalustrade(c, b.x1 * T - 6, (b.x2 + 1) * T + 6, (b.y + 0.5) * T + UL_SZER / 2 + 3, 1);

  // 8. Perłowe pola na słupach
  for (const p of m.pola) rysujPole(c, (p[0] + 0.5) * T, (p[1] + 0.5) * T);

  // 9. Pałac, dekoracje, pierwszy plan (21_rysuj_dekoracje.js)
  rysujDekoracjeWarstwa(c, M);
  skonczZapisRuchu();
  rysujPierwszyPlan(c, M);
  rysujRamke(c, M);
  return c2;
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

// R (12e): wodospad – zaokrąglona krawędź u góry, kurtyna lekko rozszerzająca się w dół, ciemniejsze boki
// i jaśniejszy środek, kończy się na tafli (w.woda). Ruch wody, piana i mgiełka – rysujWodospadyRuch.
function ksztaltWodospadu(c, w) {
  const d = w.woda + 2, g = w.w / 2, gd = g * 1.25;
  c.beginPath(); c.moveTo(w.x - g, w.y + 2);
  c.bezierCurveTo(w.x - g - 2, w.y + d * 0.4, w.x - gd, w.y + d * 0.7, w.x - gd, w.y + d);
  c.lineTo(w.x + gd, w.y + d);
  c.bezierCurveTo(w.x + gd, w.y + d * 0.7, w.x + g + 2, w.y + d * 0.4, w.x + g, w.y + 2); c.closePath();
}
function rysujWodospad(c, w) {
  const d = w.woda + 2;
  const g = c.createLinearGradient(0, w.y, 0, w.y + d);
  g.addColorStop(0, '#A9ECFA'); g.addColorStop(0.5, 'rgba(92,200,232,0.92)'); g.addColorStop(1, 'rgba(70,176,222,0.8)');
  c.fillStyle = g; ksztaltWodospadu(c, w); c.fill();
  c.save(); ksztaltWodospadu(c, w); c.clip();
  const gx = c.createLinearGradient(w.x - w.w * 0.65, 0, w.x + w.w * 0.65, 0);   // boki ciemniejsze, środek jaśniejszy
  gx.addColorStop(0, 'rgba(30,110,170,0.45)'); gx.addColorStop(0.3, 'rgba(255,255,255,0)'); gx.addColorStop(0.45, 'rgba(230,252,255,0.25)');
  gx.addColorStop(0.7, 'rgba(255,255,255,0)'); gx.addColorStop(1, 'rgba(30,110,170,0.5)');
  c.fillStyle = gx; c.fillRect(w.x - w.w, w.y, w.w * 2, d);
  c.strokeStyle = 'rgba(40,130,185,0.35)'; c.lineWidth = 1.2;   // stałe smugi nurtu
  for (let k = 0; k < 3; k++) { const x = w.x - w.w * 0.3 + k * w.w * 0.3; c.beginPath(); c.moveTo(x, w.y + 5); c.quadraticCurveTo(x + (k - 1) * 2, w.y + d * 0.6, x + (k - 1) * 4, w.y + d); c.stroke(); }
  c.restore();
  // zaokrąglona krawędź, przez którą przelewa się woda
  elipsa(c, w.x, w.y + 3, w.w / 2 + 2, 4, '#7FD6EE');
  elipsa(c, w.x, w.y + 2, w.w / 2 + 1, 2.6, '#E4FBFF');
}

function rysujUlice(c, M) {
  const linie = Object.values(M.odc);
  c.lineCap = 'round'; c.lineJoin = 'round';
  const obrys = (w, kol, dy) => {
    c.strokeStyle = kol; c.lineWidth = w;
    for (const o of linie) { c.beginPath(); o.px.forEach((p, i) => i ? c.lineTo(p[0], p[1] + (dy || 0)) : c.moveTo(p[0], p[1] + (dy || 0))); c.stroke(); }
  };
  // ulica wpuszczona w skałę: ciemniejszy rowek w kolorze skały, cienki złoty brzeg, nawierzchnia z płyt
  // perłowo-lawendowych (12b, krok B) – czytelna kształtem i złotym brzegiem, a nie jasnością; budynki zostają najjaśniejsze
  // 12c, punkt E: płyty ciepłe, piaskowo-perłowe – odróżniają się od fioletowej skały, ale nie krzyczą jak dawny krem
  c.save(); c.clip(LAD); c.filter = 'blur(6px)';
  obrys(UL_SZER + 30, 'rgba(226,200,170,0.16)', 3);  // piasek wysypany wzdłuż ulicy
  c.restore();
  obrys(UL_SZER + 10, 'rgba(46,34,120,0.55)', 2);   // rowek w skale
  obrys(UL_SZER + 2, '#C99A4E');                     // złoty brzeg
  obrys(UL_SZER - 3, '#A28A9E');                     // cień górnej krawędzi
  obrys(UL_SZER - 5, '#D9C3B3', 2);                  // płyty piaskowo-perłowe
  obrys(UL_SZER - 18, 'rgba(255,242,230,0.34)', 2);  // perłowy połysk środkiem
  // fugi: dwa rzędy płyt przesunięte cegiełkowo, co kilka płyta z połyskiem (perłowa masa)
  const pol = (UL_SZER - 7) / 2;
  for (const o of linie) {
    for (let s = 10, n = 0; s < o.dl - 4; s += 14, n++) {
      let i = 1; while (i < o.dlug.length - 1 && o.dlug[i] < s) i++;
      const p = o.px[i], q = o.px[i - 1], a = Math.atan2(p[1] - q[1], p[0] - q[0]);
      c.save(); c.translate(p[0], p[1] + 2); c.rotate(a);
      c.fillStyle = 'rgba(150,108,100,0.32)';
      c.fillRect(-0.6, n % 2 ? -pol : 0, 1.2, pol);                       // fuga poprzeczna (na zmianę w górnym i dolnym rzędzie)
      if (n % 2 === 0) c.fillRect(-7, -0.5, 14, 1);                      // fuga środkiem ulicy
      if (losZ(n * 4.1 + o.dl) < 0.18) { c.fillStyle = 'rgba(255,248,238,0.34)'; rr(c, 2, n % 3 ? 3 : -pol + 3, 9, pol - 6, 2); c.fill(); }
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
  // łuki: długi most (ponad 3 pola) ma dwa łuki i filar pośrodku
  const nl = w > 110 ? 2 : 1, lw = w / nl, filary = [x0, x1 - 12];
  for (let i = 0; i < nl; i++) {
    const a0 = x0 + i * lw, a1 = a0 + lw, am = (a0 + a1) / 2;
    c.fillStyle = '#5A4FA8';
    c.beginPath(); c.moveTo(a0 + 14, yd + 32); c.quadraticCurveTo(am, yd - 2, a1 - 14, yd + 32); c.closePath(); c.fill();
    c.fillStyle = 'rgba(20,30,80,0.55)';
    c.beginPath(); c.moveTo(a0 + 18, yd + 32); c.quadraticCurveTo(am, yd + 6, a1 - 18, yd + 32); c.closePath(); c.fill();
    if (i) filary.push(a0 - 6);
  }
  // filary
  for (const x of filary) { c.fillStyle = '#6C61B8'; c.fillRect(x, yd, 12, 46); c.fillStyle = '#9A90DE'; c.fillRect(x, yd, 4, 46); }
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
  poswiata(c, x, y - 2, 30, 'rgba(255,226,150,1)', 0.13);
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
  // świecąca turkusowa woda przy dole mapy (jak na wzorze)
  const gd = c.createLinearGradient(0, M.wys * 0.55, 0, M.wys);
  gd.addColorStop(0, 'rgba(40,200,220,0)'); gd.addColorStop(1, 'rgba(40,200,220,0.03)');
  c.fillStyle = gd; c.fillRect(0, M.wys * 0.55, M.szer, M.wys * 0.45);
  // stopniowanie głębi: u góry jasna mgła (bliżej tafli), na dole ciemniejsza, głęboka woda
  const gm = c.createLinearGradient(0, 0, 0, M.wys);
  gm.addColorStop(0, 'rgba(170,225,250,0)'); gm.addColorStop(0.45, 'rgba(150,210,240,0)');   // bez jasnej (szarej) mgły
  gm.addColorStop(0.65, 'rgba(8,20,60,0)'); gm.addColorStop(1, 'rgba(8,20,60,0.32)');
  c.fillStyle = gm; c.fillRect(0, 0, M.szer, M.wys);
  for (let k = 0; k < 0; k++) {   // skośne promienie – wyłączone (6.12.2026: wyglądały jak szare kolumny)
    const x = 120 + k * 260 + Math.sin(czas * 0.2 + k) * 30, a = 0.05 + 0.03 * Math.sin(czas * 0.5 + k * 2);
    c.fillStyle = `rgba(190,240,255,${a})`;
    c.beginPath(); c.moveTo(x, -10); c.lineTo(x + 70, -10); c.lineTo(x + 230, M.wys); c.lineTo(x + 120, M.wys); c.fill();
  }
  for (let s = 0; s < 0; s++) {     // ławice – wyłączone (12f: wyglądały jak trójkąty/strzałki)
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

// Płynąca woda na wodospadach (R, 12e): jasne pasma spływające w dół, piana na tafli i mgiełka kropel.
// Przy CALM pasma i piana stoją.
function rysujWodospadyRuch(c) {
  const t = CALM ? 0 : czas;
  for (const w of WODOSPADY) {
    const d = w.woda + 2;
    c.save(); ksztaltWodospadu(c, w); c.clip();
    c.fillStyle = 'rgba(240,253,255,0.55)';
    for (let k = 0; k < 5; k++) {
      const x = w.x - w.w * 0.38 + (k * 0.19 + losZ(k + w.x) * 0.05) * w.w, y = w.y - 14 + ((t * 70 + k * 23 + w.x) % (d + 14));
      rr(c, x, y, 1.6, 8 + losZ(k * 3 + w.x) * 8, 0.8); c.fill();
    }
    c.restore();
    const yw = w.y + d;
    for (let k = 0; k < 4; k++) {   // kłęby piany
      const x = w.x - w.w * 0.55 + k * w.w * 0.37, r = 3.4 + 1.2 * Math.sin(t * 5 + k * 1.7 + w.x);
      kolo(c, x, yw - 1, r, 'rgba(240,253,255,0.8)');
    }
    for (let k = 0; k < 5; k++) {   // krople mgiełki
      const f = (t * 0.9 + k / 5 + losZ(w.x + k)) % 1, x = w.x + (losZ(k * 7 + w.x) - 0.5) * w.w * 1.8;
      c.globalAlpha = (1 - f) * 0.6; kolo(c, x, yw - 3 - f * 12, 1.4, '#EFFCFF');
    }
    c.globalAlpha = 1;
  }
}

// Strzałki płynące po aktualnej trasie – pokazują, dokąd pójdą wrogowie (12d, S: większe, kremowe ze złotym
// brzegiem i cieniem, gęściej; przy początku i końcu trasy gasną). Ruch zostaje też przy CALM (to informacja).
function rysujStrzalkiTrasy(c, M) {
  const tr = aktualnaTrasa(M), dl = dlugoscTrasy(M, tr), krok = 58;
  const off = (czas * 34) % krok;
  const grot = () => { c.beginPath(); c.moveTo(8, 0); c.lineTo(-4.5, -8.5); c.lineTo(-1, 0); c.lineTo(-4.5, 8.5); c.closePath(); };
  c.lineJoin = 'round';
  for (let s = off + 20; s < dl - 16; s += krok) {
    const p = punktNaTrasie(M, tr, s); if (!p) break;
    c.save(); c.globalAlpha = clamp(Math.min(s - 20, dl - 16 - s) / 40, 0, 1) * 0.92;
    c.translate(p[0], p[1]); c.rotate(Math.atan2(p[3], p[2]));
    c.save(); c.translate(1.2, 2.2); c.fillStyle = 'rgba(40,24,90,0.45)'; grot(); c.fill(); c.restore();
    c.fillStyle = '#FFF0C6'; c.strokeStyle = '#B8862C'; c.lineWidth = 1.6; grot(); c.fill(); c.stroke();
    c.restore();
  }
  c.lineJoin = 'miter';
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

// Winieta (12b, krok C): ciemniejsze rogi widoku, środek czysty – wzrok zostaje na ulicy i budynkach.
function rysujWinieta(c, w, h) {
  c.save(); c.translate(w / 2, h / 2); c.scale(w / h, 1);
  const g = c.createRadialGradient(0, 0, h * 0.42, 0, 0, h * 0.78);
  g.addColorStop(0, 'rgba(6,10,40,0)'); g.addColorStop(1, 'rgba(6,10,40,0.38)');
  c.fillStyle = g; c.fillRect(-h, -h / 2, 2 * h, h);
  c.restore();
}
