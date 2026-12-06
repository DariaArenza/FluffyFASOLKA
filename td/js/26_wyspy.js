// Skalne wyspy jak na wzorze (docs/ref_miasto_syren/mapa_wzor_wyspy.webp, rozpiska punkt 12):
// organiczne wyspy z sumy owali, wysokie ciemnofioletowe urwiska z pionowych bloków, jednolity fioletowy wierzch,
// turkusowa łuna wody u stóp urwisk. Rysowane od tyłu do przodu (schodkowo). Na brzegach wysp drobne akcenty
// (korale, kryształy, muszle, głazy) – środek wierzchu zostaje pusty. Co klatkę: łuna spod tafli, pasma światła
// i refleksy na wodzie.

let WYSPY = [];            // [{ w: dane wyspy, P: Path2D, x0, x1, dol }]

// obrys jednego owalu z lekko nierównym, „skalnym” brzegiem
function owalSkalny(P, k, n) {
  const [cx, cy, rx, ry] = k.map(v => v * T), ile = 30;
  for (let i = 0; i <= ile; i++) {
    const a = i / ile * Math.PI * 2, j = i % ile;
    const f = 1 + 0.045 * Math.sin(a * 3 + n) + 0.035 * Math.sin(a * 7 + n * 2) + (losZ(n * 31 + j) - 0.5) * 0.05;
    const x = cx + Math.cos(a) * rx * f, y = cy + Math.sin(a) * ry * f;
    if (i) P.lineTo(x, y); else P.moveTo(x, y);
  }
  P.closePath();
}

// Dzielnice (12b, krok D): każda to miękka plama z sumy „kropli” k = [środek x, środek y, promień x, promień y]
// w polach (pole siły jak metakule), z = zatoczki (kropie odejmowane). Brzeg = poziomica 0,5 pola, wygładzona –
// łagodne linie brzegu, zatoczki i przewężenia zamiast sumy owali. Kropla sama ma brzeg mniej więcej na swoim owalu.
function poleDzielnicy(w, i, x, y) {
  let f = 0;
  for (const k of w.k) { const q = ((x - k[0]) / k[2]) ** 2 + ((y - k[1]) / k[3]) ** 2; if (q < 9) f += Math.exp(-0.693 * q * q); }
  for (const k of w.z || []) { const q = ((x - k[0]) / k[2]) ** 2 + ((y - k[1]) / k[3]) ** 2; if (q < 9) f -= 1.2 * Math.exp(-0.693 * q * q); }
  return f - 0.5 + 0.06 * Math.sin(x * 1.7 + i * 2.1) * Math.sin(y * 2.3 + i);   // lekka falistość brzegu
}
// poziomica pola (marching squares co 8 px) → zamknięte pętle → wygładzanie Chaikina → Path2D
function obrysDzielnicy(w, i) {
  const s = 0.25, x0 = -2, y0 = -2, NX = Math.ceil((MAPA.dane.W + 4) / s) + 1, NY = Math.ceil((MAPA.dane.H + 4) / s) + 1;
  const v = new Float32Array(NX * NY);
  for (let j = 0; j < NY; j++) for (let k = 0; k < NX; k++)
    v[j * NX + k] = (k && j && k < NX - 1 && j < NY - 1) ? poleDzielnicy(w, i, x0 + k * s, y0 + j * s) : -1;
  const pkt = {}, sas = {};
  const kraw = (k, j, pion) => {   // punkt przecięcia poziomicy z krawędzią siatki (id krawędzi)
    const id = (pion ? NX * NY : 0) + j * NX + k;
    if (!pkt[id]) {
      const a = v[j * NX + k], b = pion ? v[(j + 1) * NX + k] : v[j * NX + k + 1], t = a / (a - b);
      pkt[id] = [(x0 + (k + (pion ? 0 : t)) * s) * T, (y0 + (j + (pion ? t : 0)) * s) * T];
    }
    return id;
  };
  const lacz = (a, b) => { (sas[a] = sas[a] || []).push(b); (sas[b] = sas[b] || []).push(a); };
  for (let j = 0; j < NY - 1; j++) for (let k = 0; k < NX - 1; k++) {
    const A = v[j * NX + k] > 0, B = v[j * NX + k + 1] > 0, C = v[(j + 1) * NX + k + 1] > 0, D = v[(j + 1) * NX + k] > 0;
    const e = [];
    if (A !== B) e.push(kraw(k, j, 0));          // góra
    if (B !== C) e.push(kraw(k + 1, j, 1));      // prawo
    if (C !== D) e.push(kraw(k, j + 1, 0));      // dół
    if (D !== A) e.push(kraw(k, j, 1));          // lewo
    if (e.length === 2) lacz(e[0], e[1]);
    else if (e.length === 4) {                   // siodło: odcinamy narożniki inne niż środek komórki
      const sr = (v[j * NX + k] + v[j * NX + k + 1] + v[(j + 1) * NX + k + 1] + v[(j + 1) * NX + k]) > 0;
      if (B !== sr) { lacz(e[0], e[1]); lacz(e[2], e[3]); } else { lacz(e[3], e[0]); lacz(e[1], e[2]); }
    }
  }
  const P = new Path2D(), byl = new Set(), petle = [];
  for (const st in sas) {
    if (byl.has(st)) continue;
    const L = []; let a = st, pop = null;
    while (a !== undefined && !byl.has(a)) { byl.add(a); L.push(pkt[a]); const n = sas[a].map(String).find(q => q !== pop && !byl.has(q)); pop = a; a = n; }
    let pole = 0; for (let q = 0; q < L.length; q++) { const p1 = L[q], p2 = L[(q + 1) % L.length]; pole += p1[0] * p2[1] - p2[0] * p1[1]; }
    if (Math.abs(pole) < 2 * 600) continue;     // okruchy pomijamy
    if (pole < 0) L.reverse();                   // jeden kierunek – suma lądów (nonzero) bez dziur
    let G = L;
    for (let r = 0; r < 2; r++) { const N = []; for (let q = 0; q < G.length; q++) { const p1 = G[q], p2 = G[(q + 1) % G.length];
      N.push([p1[0] * 0.75 + p2[0] * 0.25, p1[1] * 0.75 + p2[1] * 0.25], [p1[0] * 0.25 + p2[0] * 0.75, p1[1] * 0.25 + p2[1] * 0.75]); } G = N; }
    G.forEach((p, q) => q ? P.lineTo(p[0], p[1]) : P.moveTo(p[0], p[1])); P.closePath();
    petle.push(G);
  }
  const wsz = petle.flat();
  return { P, petle, x0: Math.min(...wsz.map(p => p[0])) - 8, x1: Math.max(...wsz.map(p => p[0])) + 8,
    gora: Math.min(...wsz.map(p => p[1])), dol: Math.max(...wsz.map(p => p[1])) };
}

// Buduje wyspy (WYSPY) i zwraca LAD – sumę wszystkich wysp (do sprawdzania, czy punkt jest na lądzie).
function zbudujLad(M) {
  const L = new Path2D();
  WYSPY = M.dane.wyspy.map((w, i) => { const o = obrysDzielnicy(w, i); L.addPath(o.P); return { w, ...o }; });
  return L;
}

const _pomW = document.createElement('canvas').getContext('2d');
let _maskaLadu = null, _maskaW = 0;   // ląd/woda co 8 px – szybkie sprawdzanie co klatkę
function naLadzieXY(x, y) {
  if (!LAD) return false;
  if (!_maskaLadu) {
    _maskaW = Math.ceil(MAPA.szer / 8); const hh = Math.ceil(MAPA.wys / 8);
    _maskaLadu = new Uint8Array(_maskaW * hh);
    for (let j = 0; j < hh; j++) for (let i = 0; i < _maskaW; i++) _maskaLadu[j * _maskaW + i] = _pomW.isPointInPath(LAD, i * 8 + 4, j * 8 + 4) ? 1 : 0;
  }
  const i = Math.floor(x / 8), j = Math.floor(y / 8);
  return i >= 0 && i < _maskaW && j >= 0 && _maskaLadu[j * _maskaW + i] === 1;
}

function rysujWyspy(c, M) {
  WODOSPADY = [];
  const lista = WYSPY.slice().sort((a, b) => a.dol - b.dol);
  for (const W of lista) rysujPlycizne(c, W);   // najpierw płycizny wszystkich dzielnic – leżą na wodzie, pod skałą
  for (const W of lista) {
    rysujWyspe(c, W);
    rysujFakture(c, W);
    rysujMech(c, W);
    rysujZwisy(c, W);
    mglaWyspy(c, W, M);
    for (const wd of M.dane.wodospady) {   // wodospady tej wyspy – zaraz po niej, przed wyspami z przodu
      const x = wd[0] * T; let y = wd[1] * T;
      if (!_pomW.isPointInPath(W.P, x, y)) continue;
      while (_pomW.isPointInPath(W.P, x, y)) y += 2;
      const w = { x, y: y - 6, w: wd[2], h: W.w.h + 34, woda: W.w.h + 6 };
      WODOSPADY.push(w); rysujWodospad(c, w); rysujOczkoWodospadu(c, w);
    }
  }
}

// Jasna turkusowa płycizna wokół brzegu (na poziomie wody, czyli pod dołem urwiska): szeroka mgiełka + węższy jasny pas.
function rysujPlycizne(c, W) {
  const B = przesun(W.P, W.w.h);
  c.save(); c.lineJoin = 'round';
  c.filter = 'blur(14px)'; c.fillStyle = c.strokeStyle = 'rgba(80,200,210,0.035)'; c.lineWidth = 28; c.stroke(B); c.fill(B);
  c.filter = 'blur(6px)'; c.fillStyle = c.strokeStyle = 'rgba(150,235,228,0.03)'; c.lineWidth = 10; c.stroke(B); c.fill(B);
  c.restore();
  rysujPiasekPlycizny(c, W);   // piasek i kamyki na płyciźnie (29b)
}

// Przestrzenność: wyspy dalej (wyżej na mapie) giną we mgle w kolorze wody, te z przodu zostają nasycone.
// Mgła tylko na skale (wierzch + urwisko) – budynki i ulica rysowane później zostają wyraźne.
function mglaWyspy(c, W, M) {
  const t = clamp(1 - (W.dol - 4 * T) / (M.wys - 8 * T), 0, 1);
  if (t < 0.02) return;
  const bryla = new Path2D(); for (let dy = 0; dy <= W.w.h; dy += 3) bryla.addPath(przesun(W.P, dy));
  c.fillStyle = `rgba(120,196,232,${(0.2 * t).toFixed(3)})`; c.fill(bryla);
}

// Niskie urwisko (ok. połowa dawnego): u góry fiolet skały, ku dołowi przechodzi w kolor płycizny –
// skała „tonie” w wodzie zamiast kończyć się twardą krawędzią. Faktura: kilka cienkich warstw skały.
function rysujWyspe(c, W) {
  const P = W.P, h = W.w.h;
  // urwisko: warstwy od dołu (turkus wody) przez fiolet do ciemniejszego fioletu tuż pod brzegiem
  for (let dy = h; dy >= 2; dy -= 2) {
    const t = dy / h, u = clamp((t - 0.5) / 0.5, 0, 1);     // u: 0 w górnej połowie, 1 na samym dole
    const r = lerp(lerp(96, 74, t), 62, u), g = lerp(lerp(82, 66, t), 76, u), b = lerp(lerp(178, 150, t), 140, u);   // dół mniej jaskrawy (12e)
    c.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`;
    c.fill(przesun(P, dy));
  }
  const sciana = new Path2D(); for (let dy = 2; dy <= h; dy += 3) sciana.addPath(przesun(P, dy));
  c.save(); c.clip(sciana);
  // delikatne warstwy skały – cienkie linie równoległe do brzegu (jaśniejsza nad ciemniejszą)
  c.lineWidth = 1;
  for (const [f, kol] of [[0.28, 'rgba(200,190,255,0.16)'], [0.3, 'rgba(30,20,90,0.12)'], [0.55, 'rgba(200,190,255,0.10)'], [0.57, 'rgba(30,20,90,0.08)']]) {
    c.strokeStyle = kol; c.stroke(przesun(P, h * f));
  }
  // rozmycie u dołu: miękka turkusowa mgiełka na styku z wodą
  c.filter = 'blur(4px)'; c.strokeStyle = 'rgba(150,235,232,0.04)'; c.lineWidth = 6; c.stroke(przesun(P, h));
  c.restore();
  // linia wody (piana) tuż pod urwiskiem, rozmyta
  c.save(); c.filter = 'blur(2px)'; c.strokeStyle = 'rgba(200,255,250,0.07)'; c.lineWidth = 1.5; c.stroke(przesun(P, h + 3)); c.restore();
  // wierzch: jasny brzeg (krawędź skały) i jednolity fiolet w środku, delikatnie jaśniejsze plamy
  c.fillStyle = '#8A7BD2'; c.fill(P);
  c.save(); c.clip(P); c.clip(przesun(P, 3));
  c.fillStyle = '#6556B2'; c.fill(przesun(P, -6));
  c.restore();
  // światło z góry: jasny brzeg od strony tafli i delikatny połysk – wyspa bardziej bryłowata
  c.save(); c.clip(P);
  const brzeg = new Path2D(); brzeg.addPath(P); brzeg.addPath(przesun(P, 5));
  c.fillStyle = 'rgba(196,184,250,0.6)'; c.fill(brzeg, 'evenodd');
  const gw = c.createLinearGradient(0, W.gora, 0, W.dol);
  gw.addColorStop(0, 'rgba(200,190,255,0.16)'); gw.addColorStop(1, 'rgba(40,24,110,0.1)');
  c.fillStyle = gw; c.fill(P);
  c.restore();
  c.save(); c.clip(P);
  for (let n = 0; n < W.w.k.length * 3; n++) {
    const k = W.w.k[n % W.w.k.length], a = losZ(n * 2.3 + W.x0) * 6.28, r = losZ(n * 4.1 + W.x0) * 0.55;
    elipsa(c, (k[0] + Math.cos(a) * k[2] * r) * T, (k[1] + Math.sin(a) * k[3] * r) * T, 26 + losZ(n) * 22, 9 + losZ(n + 1) * 7,
      n % 3 ? 'rgba(160,148,236,0.14)' : 'rgba(60,40,140,0.12)');
  }
  c.restore();
}

// tylko dwa kolory korali na mapie (róż + turkus) – jedna rodzina barw zamiast „konfetti” (12b, krok A)
let AKCENTY = [];   // [x, y, n] drobnych ozdób na brzegach (dla sprawdz_uklad.js)
const PAL_KORALI = [['#E27BAE', '#F6B5D3'], ['#3DB3C4', '#9CE2EA']];
// Akcenty na brzegach wysp: korale, kryształy, muszle z perłą, rozgwiazdy, głazy – nie na ulicy, polach i budynkach.
function odlUlicy(M, x, y) {
  let d = 1e9;
  for (const o of Object.values(M.odc)) for (let i = 0; i < o.px.length; i += 2) d = Math.min(d, Math.hypot(o.px[i][0] - x, o.px[i][1] - y));
  return d;
}
function rysujAkcenty(c, M) {
  const S = M.siatka, lista = [], kotwice = [], ob = obrysyDeko(M);
  WYSPY.forEach((W, wi) => W.w.k.forEach((k, ki) => {
    for (let i = 0; i < 12; i++) {
      const n = wi * 50 + ki * 12 + i, a = (i / 12 + losZ(n) * 0.08) * Math.PI * 2;
      const x = (k[0] + Math.cos(a) * k[2] * 0.82) * T, y = (k[1] + Math.sin(a) * k[3] * 0.72) * T;
      const tx = Math.floor(x / T), ty = Math.floor(y / T);
      if (!_pomW.isPointInPath(W.P, x, y + 8) || !_pomW.isPointInPath(W.P, x - 10, y) || !_pomW.isPointInPath(W.P, x + 10, y)) continue;
      if (!S[ty] || S[ty][tx] !== 0 || (S[ty + 1] && S[ty + 1][tx] === 3)) continue;
      if (odlUlicy(M, x, y) < 40 || M.dane.pola.some(p => Math.hypot((p[0] + 0.5) * T - x, (p[1] + 0.5) * T - y) < 36)) continue;
      if (lista.some(q => Math.abs(q[0] - x) < 18 && Math.abs(q[1] - y) < 12)) continue;
      // ozdoba (ok. 26×28 px nad punktem) nie może wejść na narysowaną dekorację – z zapasem 6 px
      if (ob.some(o => x + 19 > o.x0 && x - 19 < o.x1 && y + 10 > o.y0 && y - 34 < o.y1)) continue;
      // kępy zamiast „konfetti”: najwyżej 3 kępy na wyspę, każda do 4 ozdób blisko siebie
      const kl = kotwice[wi] || (kotwice[wi] = []);
      let kp = kl.find(q => Math.hypot(q.x - x, q.y - y) < 46);
      if (!kp) { if (kl.length >= 3 || kl.some(q => Math.hypot(q.x - x, q.y - y) < 120)) continue; kp = { x, y, ile: 0 }; kl.push(kp); }
      if (kp.ile >= 4) continue; kp.ile++;
      lista.push([x, y, n]);
    }
  }));
  lista.sort((a, b) => a[1] - b[1]);
  AKCENTY = lista;
  for (const [x, y, n] of lista) {
    const r = losZ(n + 0.7);
    if (r < 0.42) rysujKoral(c, x, y, n, 0.8 + losZ(n) * 0.5, PAL_KORALI[Math.floor(losZ(n * 3.3) * PAL_KORALI.length)]);
    else if (r < 0.56) krysztal(c, x, y, n);
    else if (r < 0.66) muszlaZPerla(c, x, y);
    else if (r < 0.76) DEKO.glaz(c, x, y, n);
    else if (r < 0.84) DEKO.rozgwiazda(c, x, y + 4, n);
    else if (r < 0.92) misaKoral(c, x, y, n);
    else trawaMorska(c, x, y, n);
  }
}

// ---------- co klatkę: łuna, pasma światła, refleksy ----------
// Łuna spod tafli (u góry mapy) i miękkie pasma światła – gradienty, bez kresek.
function rysujLune(c, M) {
  const cx = M.szer * 0.52 + Math.sin(czas * 0.09) * 40, br = 1 + 0.1 * Math.sin(czas * 0.6) + 0.04 * Math.sin(czas * 1.7);
  c.save();
  c.scale(1, 0.6);
  const R = 620 * br, g = c.createRadialGradient(cx, -40, 0, cx, -40, R);
  g.addColorStop(0, 'rgba(225,248,255,0.2)'); g.addColorStop(0.2, 'rgba(170,225,255,0.1)');
  g.addColorStop(0.55, 'rgba(150,200,255,0.035)'); g.addColorStop(1, 'rgba(150,200,255,0)');
  c.fillStyle = g; c.fillRect(cx - R, -40, 2 * R, R + 40);
  c.restore();
  // pasma światła z jednego źródła nad mapą
  const sx = cx, sy = -260, H = M.wys;
  for (let i = 0; i < 8; i++) {
    const ang = -0.62 + 0.17 * i + 0.04 * Math.sin(czas * 0.17 + 1.7 * i), wd = 0.035 + 0.02 * ((i * 7) % 3) + 0.008 * Math.sin(czas * 0.4 + i);
    const a = 0.035 + 0.02 * ((i * 5) % 3) + 0.02 * Math.sin(czas * 0.45 + 2.3 * i), L = (H - sy) / Math.cos(ang);
    const gr = c.createLinearGradient(0, sy, 0, H);
    gr.addColorStop(0, `rgba(210,245,255,${a})`); gr.addColorStop(0.55, `rgba(210,245,255,${a * 0.35})`); gr.addColorStop(1, 'rgba(210,245,255,0)');
    c.fillStyle = gr; c.beginPath();
    c.moveTo(sx + Math.sin(ang) * 20, sy); c.lineTo(sx + Math.sin(ang - wd) * L, H); c.lineTo(sx + Math.sin(ang + wd) * L, H); c.closePath(); c.fill();
  }
}

// Refleksy (falujące jasne pierścienie) na wodzie między wyspami – tylko w widoku kamery.
function rysujRefleksy(c, M, kx, ky, w, h) {
  return;   // 12f: wyłączone – na wodzie wyglądały jak trójkąty/strzałki
  if (!LAD) return;
  c.strokeStyle = 'rgba(170,245,255,0.16)'; c.lineWidth = 1; c.lineJoin = 'round';
  const x0 = Math.floor(kx / 26) * 26, y0 = Math.floor(ky / 20) * 20;
  for (let y = y0; y < ky + h + 20; y += 20) for (let x = x0; x < kx + w + 26; x += 26) {
    const i = x / 26 + y / 20 * 7, px = x + (((y / 20) % 2) ? 13 : 0) + 4 * Math.sin(0.5 * czas + i), py = y + 2 * Math.sin(0.7 * czas + 1.3 * i);
    if (losZ(i) < 0.45 || naLadzieXY(px, py) || naLadzieXY(px, py - 40) || naLadzieXY(px, py - 64)) continue;
    const r = 5 + 2 * Math.sin(0.9 * czas + 2.1 * i);
    c.beginPath();
    for (let k = 0; k <= 6; k++) { const a = k / 6 * 6.283, q = r * (0.75 + 0.3 * Math.sin(3 * a + czas + i)); c.lineTo(px + Math.cos(a) * q * 1.5, py + Math.sin(a) * q * 0.55); }
    c.stroke();
  }
}
