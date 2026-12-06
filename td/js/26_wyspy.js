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

// Buduje wyspy (WYSPY) i zwraca LAD – sumę wszystkich wysp (do sprawdzania, czy punkt jest na lądzie).
function zbudujLad(M) {
  const L = new Path2D();
  WYSPY = M.dane.wyspy.map((w, i) => {
    const P = new Path2D();
    w.k.forEach((k, j) => owalSkalny(P, k, i * 7 + j));
    L.addPath(P);
    return { w, P, x0: Math.min(...w.k.map(k => k[0] - k[2])) * T - 8, x1: Math.max(...w.k.map(k => k[0] + k[2])) * T + 8,
      dol: Math.max(...w.k.map(k => k[1] + k[3])) * T };
  });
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
  for (const W of lista) {
    rysujWyspe(c, W);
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

// Przestrzenność: wyspy dalej (wyżej na mapie) giną we mgle w kolorze wody, te z przodu zostają nasycone.
// Mgła tylko na skale (wierzch + urwisko) – budynki i ulica rysowane później zostają wyraźne.
function mglaWyspy(c, W, M) {
  const t = clamp(1 - (W.dol - 4 * T) / (M.wys - 8 * T), 0, 1);
  if (t < 0.02) return;
  const bryla = new Path2D(); for (let dy = 0; dy <= W.w.h; dy += 3) bryla.addPath(przesun(W.P, dy));
  c.fillStyle = `rgba(120,196,232,${(0.2 * t).toFixed(3)})`; c.fill(bryla);
}

function rysujWyspe(c, W) {
  const P = W.P, h = W.w.h;
  // turkusowa łuna, cień i jasna linia wody u stóp urwiska
  c.save(); c.filter = 'blur(9px)';
  c.fillStyle = 'rgba(70,225,235,0.34)'; c.fill(przesun(P, h + 6));
  c.restore();
  c.fillStyle = 'rgba(8,18,50,0.35)'; c.fill(przesun(P, h + 2));
  c.strokeStyle = 'rgba(150,245,250,0.32)'; c.lineWidth = 1.5; c.stroke(przesun(P, h + 5));
  // urwisko: warstwy coraz jaśniejsze ku górze
  for (let dy = h; dy >= 2; dy -= 2) {
    const t = dy / h;
    c.fillStyle = `rgb(${lerp(86, 32, t) | 0},${lerp(70, 26, t) | 0},${lerp(168, 84, t) | 0})`;
    c.fill(przesun(P, dy));
  }
  // faktura: poziome warstwy skały z szerokimi, zaokrąglonymi głazami (cegiełkowo przesunięte rzędy) –
  // bez szczelin przez całą wysokość, żeby urwisko nie było „w pionowe paski”
  c.save();
  const sciana = new Path2D(); for (let dy = 2; dy <= h; dy += 3) sciana.addPath(P, { a: 1, b: 0, c: 0, d: 1, e: 0, f: dy });
  c.clip(sciana);
  const y0 = W.dol - Math.max(...W.w.k.map(k => k[3] * 2)) * T - 4, yk = W.dol + h + 6;
  for (let yy = y0, m = 0; yy < yk; m++) {
    const bh = 13 + losZ(m * 3.1 + W.x0) * 7;
    for (let x = W.x0 - losZ(m * 1.7 + W.x0) * 40, n = 0; x < W.x1; n++) {
      const bw = 34 + losZ(n * 2.3 + m * 5.7 + W.x0) * 40, r = losZ(n * 3.7 + m * 1.3 + W.x0);
      c.fillStyle = r > 0.66 ? 'rgba(150,132,232,0.07)' : r < 0.3 ? 'rgba(16,10,56,0.1)' : 'rgba(70,56,150,0.05)';
      rr(c, x + 2, yy + 1.5, bw - 4, bh - 3, 6); c.fill();
      c.fillStyle = 'rgba(185,172,250,0.09)'; rr(c, x + 6, yy + 2, bw - 12, 2, 1); c.fill();      // jasny daszek głazu
      c.fillStyle = 'rgba(12,8,44,0.1)'; rr(c, x + 4, yy + bh - 4.5, bw - 8, 2.5, 1); c.fill();  // cień pod głazem
      x += bw;
    }
    yy += bh;
  }
  // dół urwiska ciemniejszy (głębia przy wodzie)
  const gd = c.createLinearGradient(0, W.dol, 0, W.dol + h);
  gd.addColorStop(0, 'rgba(10,8,40,0)'); gd.addColorStop(1, 'rgba(10,8,40,0.35)');
  c.fillStyle = gd; c.fillRect(W.x0, W.dol - 2 * T, W.x1 - W.x0, h + 2 * T + 6);
  c.restore();
  // wierzch: jasny brzeg (krawędź skały) i jednolity fiolet w środku, delikatnie jaśniejsze plamy
  c.fillStyle = '#8A7BD2'; c.fill(P);
  c.save(); c.clip(P); c.clip(przesun(P, 3));
  c.fillStyle = '#6556B2'; c.fill(przesun(P, -6));
  c.restore();
  // światło z góry: jasny brzeg od strony tafli i delikatny połysk – wyspa bardziej bryłowata
  c.save(); c.clip(P);
  const brzeg = new Path2D(); brzeg.addPath(P); brzeg.addPath(przesun(P, 5));
  c.fillStyle = 'rgba(196,184,250,0.6)'; c.fill(brzeg, 'evenodd');
  const gw = c.createLinearGradient(0, W.dol - Math.max(...W.w.k.map(k => k[3] * 2)) * T, 0, W.dol);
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
  g.addColorStop(0, 'rgba(225,248,255,0.36)'); g.addColorStop(0.2, 'rgba(170,225,255,0.2)');
  g.addColorStop(0.55, 'rgba(150,200,255,0.07)'); g.addColorStop(1, 'rgba(150,200,255,0)');
  c.fillStyle = g; c.fillRect(cx - R, -40, 2 * R, R + 40);
  c.restore();
  // pasma światła z jednego źródła nad mapą
  const sx = cx, sy = -260, H = M.wys;
  for (let i = 0; i < 8; i++) {
    const ang = -0.62 + 0.17 * i + 0.04 * Math.sin(czas * 0.17 + 1.7 * i), wd = 0.035 + 0.02 * ((i * 7) % 3) + 0.008 * Math.sin(czas * 0.4 + i);
    const a = 0.06 + 0.03 * ((i * 5) % 3) + 0.035 * Math.sin(czas * 0.45 + 2.3 * i), L = (H - sy) / Math.cos(ang);
    const gr = c.createLinearGradient(0, sy, 0, H);
    gr.addColorStop(0, `rgba(210,245,255,${a})`); gr.addColorStop(0.55, `rgba(210,245,255,${a * 0.35})`); gr.addColorStop(1, 'rgba(210,245,255,0)');
    c.fillStyle = gr; c.beginPath();
    c.moveTo(sx + Math.sin(ang) * 20, sy); c.lineTo(sx + Math.sin(ang - wd) * L, H); c.lineTo(sx + Math.sin(ang + wd) * L, H); c.closePath(); c.fill();
  }
}

// Refleksy (falujące jasne pierścienie) na wodzie między wyspami – tylko w widoku kamery.
function rysujRefleksy(c, M, kx, ky, w, h) {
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
