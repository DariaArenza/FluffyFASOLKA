// Głębia mapy jak na wzorze (docs/ref_miasto_syren/mapa_wzor_wyspy.webp):
// - sylwetki raf w wodzie między wyspami (dalszy plan, płaskie, w chłodnym kolorze wody),
// - świecące oczka wody i piana u stóp wodospadów,
// - ramka z ciemnych sylwetek korali i wodorostów na brzegach mapy (pierwszy plan),
// - głaz z kryształami przy ulicy (DEKO.skalaKrysztaly).
// Układ sprawdza skrypt td/sprawdz_uklad.js (nic poza kamieniem, nic na ulicy i polach).

let SKALY_TLA = [];   // [{x, y, rx, ry, h, n}] – policzone w rysujSkalyTla

// czy punkt jest w wodzie: nie na wierzchu żadnej wyspy i nie na jej urwisku
function wWodzieXY(x, y) {
  for (const W of WYSPY) for (let dy = -8; dy <= W.w.h + 12; dy += 6) if (_pomW.isPointInPath(W.P, x, y - dy)) return false;
  return true;
}

function przyMoscie(M, x, y, zap) {
  return M.dane.mosty.some(b => x > b.x1 * T - zap && x < (b.x2 + 1) * T + zap && Math.abs(y - (b.y + 0.5) * T) < zap + 30);
}

function przyWodospadzie(M, x, y, zap) {
  return M.dane.wodospady.some(w => Math.abs(x - w[0] * T) < zap + w[2] && y > w[1] * T - 20);
}

// Rafy w wodzie (miejsca: SKALY_TLA) – rysowane przed wyspami, więc wyspy je zasłaniają (wyglądają na dalsze).
function rysujSkalyTla(c, M) {
  SKALY_TLA = [];
  for (let gy = 40, j = 0; gy < M.wys - 30; gy += 30, j++) for (let gx = 20 + (j % 2) * 22, i = 0; gx < M.szer; gx += 44, i++) {
    const n = j * 61 + i, x = gx + (losZ(n) - 0.5) * 20, y = gy + (losZ(n + 5) - 0.5) * 12;
    if (losZ(n * 1.7) < 0.3) continue;
    const rx = 14 + losZ(n * 2.9) * 14, ry = rx * (0.4 + losZ(n * 4.3) * 0.12), h = 6 + losZ(n * 3.1) * 8;
    const pkt = [[x, y], [x - rx * 0.8, y], [x + rx * 0.8, y], [x, y - ry], [x, y + ry + h], [x - rx * 0.6, y + ry + h], [x + rx * 0.6, y + ry + h], [x, y - 30], [x - rx * 0.6, y - 24], [x + rx * 0.6, y - 24]];
    if (!pkt.every(p => p[0] > -6 && p[0] < M.szer + 6 && wWodzieXY(p[0], p[1]))) continue;
    if (przyMoscie(M, x, y, rx + 20) || przyWodospadzie(M, x, y, rx + 10)) continue;
    if (SKALY_TLA.some(q => Math.hypot(q.x - x, q.y - y) < 175)) continue;   // rzadko – ok. 10 skał, nie drugi rząd wysp
    SKALY_TLA.push({ x, y, rx, ry, h, n });
  }
  SKALY_TLA.sort((a, b) => a.y - b.y);
  // 12f: sylwetek raf nie rysujemy („nie pasują”) – miejsca zostają tylko jako odstęp dla innych rzeczy w wodzie
}

// Sylwetka rafy (12d, L): płaski, przygaszony kopczyk z wachlarzami i rozgałęzionymi koralami – dalszy plan,
// w jednym chłodnym kolorze wody (ciemniej niż woda, jaśniejszy brzeg od góry). Nie konkuruje z wyspami.
const RAFA_KOL = '#17466F', RAFA_BRZEG = '#245E86';
function sylwetkaRafy(c, s) {
  const { x, y, rx, ry, n } = s, yb = y + ry * 0.6;
  c.save(); c.filter = 'blur(5px)'; elipsa(c, x, yb + 3, rx * 1.15, ry * 0.9, 'rgba(70,215,230,0.12)'); c.restore();
  const ksztalt = (kol, dx, dy) => {
    c.fillStyle = kol; c.strokeStyle = kol; c.lineCap = 'round';
    c.beginPath(); c.ellipse(x + dx, yb + dy, rx, ry * 0.75, 0, Math.PI, 0); c.lineTo(x + rx + dx, yb + dy + 2); c.lineTo(x - rx + dx, yb + dy + 2); c.fill();
    const nb = 3 + (n % 3);
    for (let k = 0; k < nb; k++) {
      const u = k / (nb - 1) - 0.5, bx = x + u * rx * 1.3 + dx, by = yb - ry * 0.5 * (1 - Math.abs(u)) + dy;
      const hh = (10 + losZ(n * 3.3 + k) * 14) * (1 - Math.abs(u) * 0.7);
      if ((n + k) % 2) {   // wachlarz na krótkiej nóżce
        c.lineWidth = 2.4; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx, by - hh * 0.4); c.stroke();
        c.beginPath(); c.ellipse(bx, by - hh * 0.62, hh * 0.42, hh * 0.38, 0, Math.PI * 0.95, Math.PI * 2.05); c.closePath(); c.fill();
      } else {               // koral rozgałęziony
        const ga = (sx, sy, a, d, w) => {
          const ex = sx + Math.sin(a) * d, ey = sy - Math.cos(a) * d;
          c.lineWidth = w; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.stroke();
          if (w > 1.6) { ga(ex, ey, a - 0.5, d * 0.62, w * 0.7); ga(ex, ey, a + 0.45, d * 0.58, w * 0.7); }
        };
        ga(bx, by, (losZ(n + k * 7) - 0.5) * 0.4, hh * 0.5, 3.4);
      }
    }
  };
  ksztalt(RAFA_BRZEG, -1, -1.2);   // jaśniejszy brzeg od strony światła (lewa-góra)
  ksztalt(RAFA_KOL, 0, 0);
}

// Oczko świecącej wody i piana tam, gdzie wodospad wpada do wody (stała warstwa).
function rysujOczkoWodospadu(c, w) {
  const y = w.y + w.woda;
  poswiata(c, w.x, y + 4, w.w * 1.8, 'rgba(120,240,250,1)', 0.11);
  c.strokeStyle = 'rgba(190,250,255,0.4)'; c.lineWidth = 1.4;
  for (let k = 1; k <= 3; k++) { c.beginPath(); c.ellipse(w.x, y + 5, w.w * 0.5 + k * 9, 3 + k * 2.6, 0, 0, Math.PI * 2); c.stroke(); }
  elipsa(c, w.x, y + 3, w.w * 0.75, 5, 'rgba(235,252,255,0.7)');
  for (let k = 0; k < 5; k++) kolo(c, w.x - w.w * 0.6 + k * w.w * 0.3, y + 1 - losZ(k + w.x) * 3, 2.5 + losZ(k * 3 + w.x) * 2, 'rgba(245,255,255,0.75)');
}

// ---------- ramka z ciemnych sylwetek (pierwszy plan) ----------
const SYL_KOL = 'rgba(16,12,58,0.9)';
function sylwetkaKelp(c, x, y, h, n, lean) {   // wodorost: falujący pęd z liśćmi
  c.strokeStyle = SYL_KOL; c.fillStyle = SYL_KOL; c.lineCap = 'round';
  c.lineWidth = 5; c.beginPath(); c.moveTo(x, y);
  for (let t = 1; t <= 8; t++) c.lineTo(x + Math.sin(t * 0.9 + n) * 6 + lean * t * h / 80, y - t * h / 8);
  c.stroke();
  for (let t = 2; t <= 8; t++) {
    const px = x + Math.sin(t * 0.9 + n) * 6 + lean * t * h / 80, py = y - t * h / 8, s = t % 2 ? 1 : -1;
    c.beginPath(); c.ellipse(px + s * 9, py + 3, 10, 4, s * 0.6, 0, Math.PI * 2); c.fill();
  }
}
function sylwetkaKoral(c, x, y, s, n) {   // rozłożysty koral-drzewko
  c.strokeStyle = SYL_KOL; c.lineCap = 'round';
  const galaz = (x0, y0, a, d, gr, glb) => {
    const x1 = x0 + Math.cos(a) * d, y1 = y0 + Math.sin(a) * d;
    c.lineWidth = gr; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
    if (glb >= 4) return;
    galaz(x1, y1, a - 0.5 + losZ(n + glb) * 0.2, d * 0.74, gr * 0.72, glb + 1);
    galaz(x1, y1, a + 0.45 - losZ(n * 2 + glb) * 0.2, d * 0.7, gr * 0.72, glb + 1);
  };
  galaz(x, y, -Math.PI / 2 - 0.3, 22 * s, 9 * s, 0);
  galaz(x, y, -Math.PI / 2 + 0.35, 18 * s, 8 * s, 1);
}
// [rodzaj, x px, y px (dół), rozmiar, nachylenie] – sprawdzone skryptem: nie zasłaniają ulicy, pól ani budynków
const RAMKA1 = [
  ['kelp', 8, 470, 110, 0.6], ['kelp', 24, 486, 80, -0.4],
  ['koral', 18, 768, 1.3, 0],
  ['koral', 1262, 768, 1.4, 0],
  ['kelp', 1270, 420, 100, -0.6], ['kelp', 1262, 330, 70, 0.3]
];
MAPA1.ramka = RAMKA1;   // ramka mapy 1 (dane mapy są w 10_mapa1.js, ale ta lista dopiero tutaj)
function rysujRamke(c, M) {
  for (const [r, x, y, s, l] of (M.dane.ramka || [])) {
    if (r === 'kelp') sylwetkaKelp(c, x, y, s, x + y, l); else sylwetkaKoral(c, x, y, s, x + y);
  }
}

// głaz z kryształami (jak przy zakrętach ulicy na wzorze): dwa fioletowe kamienie, turkusowe i różowe słupy
Object.assign(DEKO, {
  skalaKrysztaly(c, x, y, n) {
    elipsa(c, x + 2, y + 1, 26, 6, 'rgba(20,10,60,0.38)');
    c.fillStyle = '#3F3388'; c.beginPath(); c.moveTo(x - 24, y); c.lineTo(x - 20, y - 18); c.lineTo(x - 8, y - 28); c.lineTo(x + 4, y - 20); c.lineTo(x + 6, y); c.fill();
    c.fillStyle = '#6252B4'; c.beginPath(); c.moveTo(x - 20, y - 18); c.lineTo(x - 8, y - 28); c.lineTo(x - 8, y - 10); c.lineTo(x - 22, y - 5); c.fill();
    c.fillStyle = '#4C3F9C'; c.beginPath(); c.moveTo(x + 2, y); c.lineTo(x + 8, y - 14); c.lineTo(x + 20, y - 12); c.lineTo(x + 24, y); c.fill();
    c.fillStyle = '#8A7AD6'; c.fillRect(x - 15, y - 21, 4, 2);
    for (const [dx, h, kol, kj, w] of [[-2, 30, '#53C7E0', '#B8F2FF', 5], [7, 40, '#6ED8EC', '#D2F8FF', 6], [15, 24, '#53C7E0', '#B8F2FF', 4], [-12, 16, '#F08CC4', '#FFD0EA', 4]]) {
      c.fillStyle = kol; c.beginPath(); c.moveTo(x + dx - w, y - 6); c.lineTo(x + dx - w, y - h + 7); c.lineTo(x + dx, y - h); c.lineTo(x + dx + w, y - h + 7); c.lineTo(x + dx + w, y - 6); c.fill();
      c.fillStyle = kj; c.beginPath(); c.moveTo(x + dx - w, y - 6); c.lineTo(x + dx - w, y - h + 7); c.lineTo(x + dx, y - h); c.lineTo(x + dx, y - 6); c.fill();
    }
  }
});

// ---------- dalekie tło jak w Podwodnej twierdzy (tdVista): sylwetki w kolorach wody, za wszystkim ----------
// Im dalej, tym bardziej zlewa się z wodą – dwie warstwy: daleka (bardzo jasna mgła) i bliższa.
function rysujWidokTla(c, M) {
  const warstwy = [['rgba(110,195,225,0.3)', 0.8, 11], ['rgba(70,145,195,0.42)', 1, 23]];
  for (const [kol, s, ziarno] of warstwy) {
    c.fillStyle = kol; c.strokeStyle = kol; c.lineCap = 'round';
    for (let x = -40, n = ziarno; x < M.szer + 60; n++) {
      const r = losZ(n), y = M.wys * (0.42 + losZ(n * 2.1) * 0.3), w = (60 + losZ(n * 3.3) * 70) * s;
      if (r < 0.4) {          // wieża z kopułą
        const h = (70 + losZ(n * 5) * 70) * s;
        c.fillRect(x + w * 0.22, y - h, w * 0.56, h + M.wys);
        c.beginPath(); c.ellipse(x + w * 0.5, y - h, w * 0.26, w * 0.3, 0, Math.PI, 0); c.fill();
        c.fillRect(x + w * 0.48, y - h - w * 0.5, 3, w * 0.25);
      } else if (r < 0.65) {  // łuk akweduktu
        const h = (90 + losZ(n * 7) * 60) * s;
        c.beginPath(); c.rect(x, y - h, w * 1.6, M.wys);
        c.moveTo(x + w * 0.3, M.wys); c.lineTo(x + w * 0.3, y - h * 0.45); c.quadraticCurveTo(x + w * 0.8, y - h * 0.95, x + w * 1.3, y - h * 0.45); c.lineTo(x + w * 1.3, M.wys);
        c.fill('evenodd');
      } else {                // podwodne wzgórze z kopułkami (zamiast pionowych wodorostów)
        const h = (50 + losZ(n * 9) * 40) * s;
        c.beginPath(); c.ellipse(x + w * 0.8, y, w * 0.9, h, 0, Math.PI, 0); c.fill(); c.fillRect(x - w * 0.1, y, w * 1.8, M.wys);
        c.beginPath(); c.ellipse(x + w * 0.5, y - h * 0.8, w * 0.2, w * 0.22, 0, Math.PI, 0); c.fill();
      }
      x += w * (r < 0.65 && r >= 0.4 ? 1.8 : 1.1) + 30 + losZ(n * 4.4) * 90;
    }
  }
}

// Zwisające wodorosty i mech na przedniej krawędzi wyspy (jak trawa na brzegach podestów w Podwodnej twierdzy).
// Rysowane zaraz po wyspie, na jej urwisku – zawsze na kamieniu.
function rysujZwisy(c, W) {
  const m = MAPA.dane;
  for (let x = W.x0 + 12, n = 0; x < W.x1 - 12; x += 14 + losZ(n + W.x0) * 22, n++) {
    if (losZ(n * 2.7 + W.x0) < 0.94) continue;
    let y = W.dol + 4; while (y > W.dol - 6 * T && !_pomW.isPointInPath(W.P, x, y)) y -= 2;
    if (y > MAPA.wys - 130) continue;   // O (12e): przy dolnej krawędzi bez zwisów
    if (y <= W.dol - 6 * T || przyMoscie(MAPA, x, y, 10) || przyWodospadzie(MAPA, x, y, 14)) continue;
    // sam brzeg: ma być kamień po bokach (żeby nie zwisało w powietrzu)
    if (!_pomW.isPointInPath(W.P, x - 6, y - 2) || !_pomW.isPointInPath(W.P, x + 6, y - 2)) continue;
    const dl = Math.min(W.w.h - 8, 14 + losZ(n * 5.3 + W.x0) * 22), zielony = losZ(n * 1.3) < 0.6;
    c.lineCap = 'round';
    for (let k = -1; k <= 1; k++) {
      const d = dl * (k ? 0.7 : 1);
      c.strokeStyle = zielony ? (k ? '#2F8F7C' : '#3FA389') : (k ? '#8A5AB8' : '#A874D6'); c.lineWidth = 3;
      c.beginPath(); c.moveTo(x + k * 4, y - 1); c.quadraticCurveTo(x + k * 4 + 4, y + d * 0.5, x + k * 4 - 1, y + d); c.stroke();
    }
    elipsa(c, x, y - 1, 9, 3, zielony ? '#4DB896' : '#B98AE6');
  }
}

// Mech i glony na brzegach wysp: zielone kożuchy na krawędzi wierzchu, które spływają po urwisku –
// najczęściej na rogach (boki i przód wyspy). Przycięte do wyspy z urwiskiem, więc nie wiszą w wodzie.
const WYSPY_DROGI = [];   // dzielnice, na których mech rzadziej (12b D: wszystkie mają budynki – puste)
const MECH_KOL = ['#34596A', '#43707A', '#56868A', '#7FA9A4'];   // przygaszony szaro-turkusowy (12b, krok A)
function rysujMech(c, W) {
  const h = W.w.h, obszar = new Path2D();
  for (let dy = 0; dy <= h; dy += 3) obszar.addPath(W.P, { a: 1, b: 0, c: 0, d: 1, e: 0, f: dy });
  c.save(); c.clip(obszar);
  const drogowa = WYSPY_DROGI.includes(W.w.n);
  W.w.k.forEach((k, ki) => {
    if (drogowa && losZ(ki * 5.3 + W.x0) < 0.75) return;   // pod ulicą mech tylko miejscami
    for (let i = 0; i < 9; i++) {
      const n = ki * 17 + i + W.x0, a = (i / 9 + losZ(n) * 0.1) * Math.PI * 2;
      if (Math.sin(a) < -0.25 || Math.abs(Math.cos(a)) < 0.5 || losZ(n * 3.9) < 0.8) continue;   // tylko rogi, rzadko (12b D: niskie urwiska – mniej mchu)
      const x = (k[0] + Math.cos(a) * k[2]) * T, y0 = (k[1] + Math.sin(a) * k[3]) * T;
      // brzeg: idź w dół od środka owalu, aż skończy się wierzch
      let y = y0 - 12; while (_pomW.isPointInPath(W.P, x, y + 2) && y < y0 + 40) y += 2;
      if (_pomW.isPointInPath(W.P, x, y + 2) || !_pomW.isPointInPath(W.P, x, y - 6) || przyWodospadzie(MAPA, x, y, 16) || przyMoscie(MAPA, x, y, 20)) continue;
      const sz = 16 + losZ(n * 2.2) * 22, sp = Math.min(h - 4, 12 + losZ(n * 5.7) * 26);
      // spływ po urwisku: zaokrąglone języki coraz krótsze ku bokom
      for (let j = -3; j <= 3; j++) {
        const jx = x + j * sz / 4, dl = sp * (1 - Math.abs(j) / 4.2) * (0.7 + losZ(n + j) * 0.5);
        c.fillStyle = MECH_KOL[1]; rr(c, jx - sz / 9, y - 4, sz / 4.5, dl + 4, sz / 9); c.fill();
        c.fillStyle = MECH_KOL[0]; rr(c, jx + sz / 30, y + dl * 0.3, sz / 12, dl * 0.7, 2); c.fill();
      }
      // kożuch na krawędzi wierzchu
      for (let j = 0; j < 7; j++) {
        const jx = x + (losZ(n * 7 + j) - 0.5) * sz * 1.3, jy = y - 3 - losZ(n * 9 + j) * 8;
        elipsa(c, jx, jy, 5 + losZ(n + j * 3) * 6, 3 + losZ(n * 2 + j) * 3, MECH_KOL[j % 3 === 0 ? 1 : 2]);
      }
      for (let j = 0; j < 4; j++) kolo(c, x + (losZ(n * 11 + j) - 0.5) * sz, y - 6 - losZ(n * 13 + j) * 6, 1.8, MECH_KOL[3]);
    }
  });
  c.restore();
}
