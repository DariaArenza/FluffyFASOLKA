// Zwarte miasto na dnie (docs/td_biom1_miasto_syren.md, punkt 11): jedno dno pod całą mapą, woda tylko w kanałach
// wciętych od brzegu i w zatoce u góry; na dnie tarasy z murem, każdy z własnym motywem (nawierzchnia, kolor,
// gęsto ozdobiony tylny brzeg, balustrada i schody do ulicy). Co klatkę: łuna spod tafli, miękkie pasma światła
// i refleksy wody na tarasach (jak w Podwodnej twierdzy w Fasolce).

const MUR = 16;            // wysokość muru tarasu (px)
let TARASY = null;         // Path2D – wierzch wszystkich tarasów
const _pomTar = document.createElement('canvas').getContext('2d');
function naTarasie(x, y) { return TARASY && _pomTar.isPointInPath(TARASY, x, y); }

// Motywy tarasów: kolor wierzchu, ciemniejszy kolor wzoru, jasny brzeg
const MOTYWY = {
  plac:       { wierzch: '#A99EE6', wzor: '#9286D8', jasny: '#C9C0F5' },
  ogrod:      { wierzch: '#79BFB6', wzor: '#5FA79F', jasny: '#A6E3D6' },
  kaplica:    { wierzch: '#B4A3E8', wzor: '#9A88DA', jasny: '#D4C8F7' },
  brama:      { wierzch: '#9D93DC', wzor: '#867BCB', jasny: '#BDB4EE' },
  targ:       { wierzch: '#D9A9A6', wzor: '#C38E92', jasny: '#F0CABD' },
  skwer:      { wierzch: '#98B0E8', wzor: '#7F98D8', jasny: '#BBCDF5' },
  szklarnia:  { wierzch: '#7EC3D6', wzor: '#66A9C2', jasny: '#AEE2EE' },
  przystan:   { wierzch: '#8FA4E0', wzor: '#7488CB', jasny: '#B6C6F2' },
  swiatynia:  { wierzch: '#C9A6DE', wzor: '#B38DCC', jasny: '#E6CCF0' },
  ogrodRzezb: { wierzch: '#A4A0E0', wzor: '#8D88CF', jasny: '#C6C2F2' },
  palac:      { wierzch: '#D4B4E4', wzor: '#BE9BD3', jasny: '#EDD8F3' }
};

// ---------- dno z kanałami ----------
// Obrys dna: jeden wielokąt poza krawędziami mapy, z wcięciami kanałów i zatoką u góry.
function zbudujLad(M) {
  const m = M.dane, W = M.szer, H = M.wys, Z = 3 * T, pas = m.pasWody;
  const gl = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  // głębokość brzegu od krawędzi mapy (ujemna = ląd sięga poza mapę)
  const bazy = {
    gora: u => { const s = gl(pas.x0 * T, (pas.x0 + 1.6) * T, u) * (1 - gl((pas.x1 - 1.6) * T, pas.x1 * T, u));
      return lerp(-2 * T, pas.y * T + Math.sin(u * 0.045) * 3 + (losZ(u * 0.13) - 0.5) * 3, s); },
    prawo: () => -Z, dol: () => -Z, lewo: () => -Z
  };
  const punkt = { gora: (u, d) => [u, d], prawo: (u, d) => [W - d, u], dol: (u, d) => [u, H - d], lewo: (u, d) => [d, u] };
  const glebKan = { gora: k => k.koniec * T, prawo: k => W - k.koniec * T, dol: k => H - k.koniec * T, lewo: k => k.koniec * T };
  const kraw = [['gora', -Z, W + Z], ['prawo', -Z, H + Z], ['dol', W + Z, -Z], ['lewo', H + Z, -Z]];
  const P = new Path2D(); let pierwszy = true, n = 0;
  const dodaj = (b, u, d) => { const [x, y] = punkt[b](u, d); if (pierwszy) { P.moveTo(x, y); pierwszy = false; } else P.lineTo(x, y); };
  for (const [b, u0, u1] of kraw) {
    const s = Math.sign(u1 - u0), kan = m.kanaly.filter(k => k.brzeg === b).sort((a, c) => (a.os - c.os) * s);
    let u = u0;
    for (const k of kan) {
      const r = k.sz / 2 * T, ua = k.os * T - s * r, ub = k.os * T + s * r, dk = glebKan[b](k);
      for (; (ua - u) * s > 0; u += 8 * s) dodaj(b, u, bazy[b](u));
      // bok kanału w głąb, półkole końca, drugi bok z powrotem
      const d0 = bazy[b](ua), d1 = bazy[b](ub);
      for (let d = d0; d < dk; d += 10) dodaj(b, ua + (losZ(++n) - 0.5) * 3, d);
      for (let i = 0; i <= 12; i++) { const th = i / 12 * Math.PI; dodaj(b, k.os * T - s * r * Math.cos(th), dk + r * Math.sin(th)); }
      for (let d = dk; d > d1; d -= 10) dodaj(b, ub + (losZ(++n) - 0.5) * 3, d);
      u = ub;
    }
    for (; (u1 - u) * s > 0; u += 8 * s) dodaj(b, u, bazy[b](u));
  }
  P.closePath();
  return P;
}

// ---------- tarasy ----------
function sciezkaTarasu(t) {
  const [x0, y0, x1, y1] = t.r, P = new Path2D();
  const X0 = x0 * T, Y0 = y0 * T, X1 = x1 * T, Y1 = y1 * T, r = 14;
  P.moveTo(X0 + r, Y0); P.arcTo(X1, Y0, X1, Y1, r); P.arcTo(X1, Y1, X0, Y1, r); P.arcTo(X0, Y1, X0, Y0, r); P.arcTo(X0, Y0, X1, Y0, r); P.closePath();
  return P;
}

function zbudujTarasy(M) {
  const P = new Path2D();
  for (const t of M.dane.tarasy) P.addPath(sciezkaTarasu(t));
  return P;
}

function rysujTarasy(c, M) {
  const m = M.dane;
  // od tyłu do przodu (niższy dolny brzeg wcześniej), żeby mur przedniego tarasu przykrył tylny
  const lista = m.tarasy.slice().sort((a, b) => a.r[3] - b.r[3]);
  for (const t of lista) rysujTaras(c, M, t);
}

function rysujTaras(c, M, t) {
  const P = sciezkaTarasu(t), mo = MOTYWY[t.motyw];
  const [x0, y0, x1, y1] = t.r.map(v => v * T);
  // cień na dnie i mur z kamiennych bloków
  c.fillStyle = 'rgba(20,12,64,0.32)'; c.fill(przesun(P, MUR + 5));
  for (let dy = MUR; dy >= 1; dy--) {
    const k = dy / MUR;
    c.fillStyle = `rgb(${lerp(150, 82, k) | 0},${lerp(138, 70, k) | 0},${lerp(225, 168, k) | 0})`;
    c.fill(przesun(P, dy));
  }
  c.save();
  const mur = new Path2D(); for (let dy = 1; dy <= MUR; dy += 2) mur.addPath(P, { a: 1, b: 0, c: 0, d: 1, e: 0, f: dy });
  c.clip(mur);
  c.strokeStyle = 'rgba(40,28,110,0.35)'; c.lineWidth = 1;
  for (let rz = 0; rz < 3; rz++) {         // spoiny: trzy rzędy bloków, przesunięte co drugi
    const yy = y1 + 5 + rz * 5;
    c.beginPath(); c.moveTo(x0, yy); c.lineTo(x1, yy); c.stroke();
    for (let x = x0 + (rz % 2) * 11; x < x1; x += 22) { c.beginPath(); c.moveTo(x, yy - 5); c.lineTo(x, yy); c.stroke(); }
  }
  c.restore();
  // wierzch: kolor motywu, wzór nawierzchni, jasna obwódka (krawężnik)
  c.fillStyle = mo.wierzch; c.fill(P);
  c.save(); c.clip(P);
  nawierzchnia(c, M, t, mo);
  c.globalAlpha = 0.5; c.fillStyle = mo.wierzch; c.fill(P); c.globalAlpha = 1;   // wzór przygaszony – nie konkuruje z ulicą
  c.fillStyle = 'rgba(40,30,110,0.26)'; c.fill(P);
  c.strokeStyle = mo.jasny; c.lineWidth = 5; c.stroke(P);
  c.restore();
  // złote ćwieki na krawędzi muru
  for (let x = x0 + 18; x < x1 - 12; x += 26) if (x > 0 && x < M.szer) kolo(c, x, y1 + 1, 1.6, KOL.zloto);
  brzegTarasu(c, M, t, mo);
  // balustrada na przednim brzegu i schody w dół do ulicy
  const schody = (t.schody || []).map(s => s * T);
  balustradaTarasu(c, x0 + 16, x1 - 16, y1 - 2, schody, M);
  for (const sx of schody) schodyTarasu(c, sx, y1);
}

// Nawierzchnia w motywie tarasu (rysowana w obrębie wierzchu)
function nawierzchnia(c, M, t, mo) {
  const [x0, y0, x1, y1] = t.r.map(v => v * T), X0 = Math.max(x0, -8), X1 = Math.min(x1, M.szer + 8), Y0 = Math.max(y0, -8), Y1 = Math.min(y1, M.wys + 8);
  const n0 = Math.round(x0 * 7 + y0 * 3);
  const plyty = (w, h, kol2, prz) => { for (let y = Y0, r = 0; y < Y1; y += h, r++) for (let x = X0 - (r % 2) * w * prz; x < X1; x += w) {
    c.fillStyle = losZ(n0 + x * 0.7 + y) > 0.5 ? kol2 : mo.wzor; rr(c, x + 1.5, y + 1.5, w - 3, h - 3, 2.5); c.fill(); } };
  switch (t.motyw) {
    case 'plac': case 'palac': {
      c.globalAlpha = 0.45; plyty(26, 15, mo.jasny, 0.5); c.globalAlpha = 1;
      const f = M.dane.dekoracje.find(d => d[0] === (t.motyw === 'plac' ? 'fontanna' : '_'));
      if (f) rozeta(c, (f[1] + 0.5) * T, (f[2] + 0.75) * T, 74);
      if (t.motyw === 'palac') rozeta(c, (M.dane.skarbiec[0] + 0.5) * T, (M.dane.skarbiec[1] - 0.2) * T, 52);
      break;
    }
    case 'ogrod': case 'ogrodRzezb': {
      for (let n = 0; n < 60; n++) {   // plamy mchu i ścieżka z płaskich kamieni
        const x = lerp(X0, X1, losZ(n0 + n * 1.3)), y = lerp(Y0, Y1, losZ(n0 + n * 2.9));
        elipsa(c, x, y, 14 + losZ(n) * 16, 6 + losZ(n + 2) * 5, n % 3 ? mo.wzor : mo.jasny + '88');
      }
      for (let n = 0; n < 90; n++) {   // kwiatki-kropki
        const x = lerp(X0, X1, losZ(n0 + n * 4.1)), y = lerp(Y0, Y1, losZ(n0 + n * 3.7));
        kolo(c, x, y, 1.4, ['#FFD6EA', '#FFF1B8', '#E7D9FF', '#B8F2E6'][n % 4]);
      }
      if (t.motyw === 'ogrodRzezb') for (let x = X0 + 10; x < X1; x += 13) elipsa(c, x, (y0 + y1) / 2 + 6 + Math.sin(x * 0.03) * 10, 6, 3.5, mo.jasny);
      break;
    }
    case 'kaplica': case 'swiatynia': {   // romby z jaśniejszą fugą
      c.fillStyle = mo.wzor;
      for (let y = Y0, r = 0; y < Y1 + 14; y += 14, r++) for (let x = X0 + (r % 2) * 14; x < X1 + 14; x += 28) {
        c.beginPath(); c.moveTo(x, y - 6); c.lineTo(x + 12, y); c.lineTo(x, y + 6); c.lineTo(x - 12, y); c.fill(); }
      c.strokeStyle = 'rgba(255,226,150,0.45)'; c.lineWidth = 1.2;
      for (let y = Y0 + 20; y < Y1; y += 56) { c.beginPath(); c.moveTo(X0, y); c.lineTo(X1, y); c.stroke(); }
      break;
    }
    case 'brama': case 'targ': {         // kocie łby
      for (let y = Y0, r = 0; y < Y1; y += 9, r++) for (let x = X0 + (r % 2) * 6; x < X1; x += 12) {
        const v = losZ(n0 + x * 1.1 + y * 0.7);
        c.fillStyle = v > 0.66 ? mo.jasny : v > 0.33 ? mo.wzor : mo.wierzch; rr(c, x, y, 10, 7, 3.5); c.fill(); }
      break;
    }
    case 'skwer': plyty(20, 20, mo.jasny, 0); break;
    case 'szklarnia': {
      c.globalAlpha = 0.7; plyty(16, 16, mo.jasny, 0); c.globalAlpha = 1;
      for (let x = X0; x < X1; x += 48) for (let y = Y0; y < Y1; y += 48) { c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(x + 14, y + 14, 4, 4); }
      break;
    }
    case 'przystan': {                    // deski pomostu
      for (let y = Y0, r = 0; y < Y1; y += 8, r++) {
        c.fillStyle = r % 2 ? mo.wzor : mo.wierzch; c.fillRect(X0, y, X1 - X0, 7);
        c.fillStyle = 'rgba(40,40,110,0.35)'; for (let x = X0 + losZ(r) * 60; x < X1; x += 54 + losZ(r + x) * 30) c.fillRect(x, y, 1.2, 7);
        c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(X0, y, X1 - X0, 1);
      }
      break;
    }
  }
}

// rozeta z mozaiki muszli wokół fontanny / przed pałacem
function rozeta(c, x, y, R) {
  elipsa(c, x, y, R + 6, (R + 6) * 0.48, 'rgba(70,56,150,0.35)');
  elipsa(c, x, y, R, R * 0.48, '#E9E1FB');
  const kol = ['#F6B6D6', '#BFE6F5', '#FFE3A6', '#D6C6FA'];
  for (let ring = 0; ring < 5; ring++) {
    const rr2 = R * (0.18 + ring * 0.19), ile = 8 + ring * 7;
    for (let k = 0; k < ile; k++) { const a = k / ile * Math.PI * 2 + ring * 0.2; elipsa(c, x + Math.cos(a) * rr2, y + Math.sin(a) * rr2 * 0.48, 3.6, 2, kol[(k + ring) % 4]); }
  }
  c.strokeStyle = KOL.zloto; c.lineWidth = 1.5; c.beginPath(); c.ellipse(x, y, R - 2, R * 0.48 - 1, 0, 0, Math.PI * 2); c.stroke();
}

// Gęsto ozdobiony tylny brzeg tarasu: kamyki, kępki korali i trawy, kryształki, rozgwiazdy, muszelki
// (w kolorach motywu; omija ulicę, pola i dekoracje – stoją na tylnym brzegu, nie na ścieżce gracza).
function brzegTarasu(c, M, t, mo) {
  const [x0, y0, x1] = t.r.map(v => v * T), S = M.siatka;
  if (y0 < 4) return;   // brzeg poza mapą
  const wolne = (x, y) => { const tx = Math.floor(x / T), ty = Math.floor(y / T); return S[ty] && S[ty][tx] === 0; };
  for (let x = x0 + 16, n = Math.round(x0); x < x1 - 14; x += 13 + losZ(n) * 9, n++) {
    const y = y0 + 9 + losZ(n * 3.1) * 6;
    if (x < 6 || x > M.szer - 6 || !wolne(x, y)) continue;
    const r = losZ(n * 1.7 + 0.4);
    if (r < 0.3) { kolo(c, x, y - 2, 4 + losZ(n) * 2.5, mo.wzor); kolo(c, x + 5, y - 1, 3, mo.jasny); }
    else if (r < 0.48) rysujKoral(c, x, y, n, 0.55 + losZ(n) * 0.25);
    else if (r < 0.6) trawaMorska(c, x, y, n);
    else if (r < 0.7) krysztal(c, x, y, n);
    else if (r < 0.8) DEKO.rozgwiazda(c, x, y + 3, n);
    else if (r < 0.88) muszlaZPerla(c, x, y);
    else { kolo(c, x, y - 2, 3.2, '#F3A8D2'); kolo(c, x + 5, y - 1, 2.6, '#9BE3F0'); kolo(c, x - 4, y - 1, 2.2, '#FFE3A1'); }
  }
}

function balustradaTarasu(c, x0, x1, y, schody, M) {
  const przerwa = x => schody.some(s => Math.abs(x - s) < 26);
  const S = M.siatka;
  const zajete = x => { const tx = Math.floor(x / T), ty = Math.floor((y - 6) / T); return S[ty] && S[ty][tx] === 2; };
  x0 = Math.max(x0, 4); x1 = Math.min(x1, M.szer - 4);
  for (let x = x0; x < x1; x += 4) {          // poręcz
    if (przerwa(x) || zajete(x)) continue;
    c.fillStyle = '#E4DEFA'; c.fillRect(x, y - 9, 4.2, 2.6);
  }
  for (let x = x0; x <= x1; x += 9) {          // tralki i słupki z perłami
    if (przerwa(x) || zajete(x)) continue;
    const slupek = Math.round((x - x0) / 9) % 5 === 0;
    c.fillStyle = slupek ? '#C9C0F0' : '#D6CEF5'; rr(c, x - (slupek ? 2.5 : 1.2), y - (slupek ? 12 : 8), slupek ? 5 : 2.4, slupek ? 12 : 8, 1.2); c.fill();
    if (slupek) perla(c, x, y - 14, 2.4);
  }
}

function schodyTarasu(c, x, y) {
  for (let i = 0; i < 4; i++) {
    const yy = y - 2 + i * 5, w = 38 + i * 3;
    c.fillStyle = '#6F64BE'; c.fillRect(x - w / 2, yy + 3, w, 3);
    c.fillStyle = i % 2 ? '#E7E1FB' : '#D7CEF6'; c.fillRect(x - w / 2, yy, w, 3.5);
  }
  for (const s of [-1, 1]) { c.fillStyle = '#B7ADEB'; rr(c, x + s * 24 - 3, y - 10, 6, 26, 2); c.fill(); perla(c, x + s * 24, y - 12, 3); }
}

// ---------- co klatkę: łuna, pasma światła, refleksy ----------
// Łuna spod tafli (u góry mapy) i miękkie pasma światła – gradienty, bez kresek.
function rysujLune(c, M) {
  const cx = M.szer * 0.52 + Math.sin(czas * 0.09) * 40, br = 1 + 0.1 * Math.sin(czas * 0.6) + 0.04 * Math.sin(czas * 1.7);
  c.save();
  c.scale(1, 0.6);
  const R = 620 * br, g = c.createRadialGradient(cx, -40, 0, cx, -40, R);
  g.addColorStop(0, 'rgba(225,248,255,0.42)'); g.addColorStop(0.2, 'rgba(170,225,255,0.26)');
  g.addColorStop(0.55, 'rgba(150,200,255,0.09)'); g.addColorStop(1, 'rgba(150,200,255,0)');
  c.fillStyle = g; c.fillRect(cx - R, -40, 2 * R, R + 40);
  c.restore();
  // pasma światła z jednego źródła nad mapą
  const sx = cx, sy = -260, H = M.wys;
  for (let i = 0; i < 8; i++) {
    const ang = -0.62 + 0.17 * i + 0.04 * Math.sin(czas * 0.17 + 1.7 * i), wd = 0.035 + 0.02 * ((i * 7) % 3) + 0.008 * Math.sin(czas * 0.4 + i);
    const a = 0.07 + 0.03 * ((i * 5) % 3) + 0.04 * Math.sin(czas * 0.45 + 2.3 * i), L = (H - sy) / Math.cos(ang);
    const gr = c.createLinearGradient(0, sy, 0, H);
    gr.addColorStop(0, `rgba(210,245,255,${a})`); gr.addColorStop(0.55, `rgba(210,245,255,${a * 0.35})`); gr.addColorStop(1, 'rgba(210,245,255,0)');
    c.fillStyle = gr; c.beginPath();
    c.moveTo(sx + Math.sin(ang) * 20, sy); c.lineTo(sx + Math.sin(ang - wd) * L, H); c.lineTo(sx + Math.sin(ang + wd) * L, H); c.closePath(); c.fill();
  }
}

// Refleksy wody (falujące jasne pierścienie) na wierzchu tarasów – tylko w widoku kamery.
function rysujRefleksy(c, M, kx, ky, w, h) {
  if (!TARASY) return;
  c.save(); c.clip(TARASY);
  c.strokeStyle = 'rgba(235,250,255,0.12)'; c.lineWidth = 1; c.lineJoin = 'round';
  const x0 = Math.floor(kx / 26) * 26, y0 = Math.floor(ky / 20) * 20;
  for (let y = y0; y < ky + h + 20; y += 20) for (let x = x0; x < kx + w + 26; x += 26) {
    const i = x / 26 + y / 20 * 7, px = x + (((y / 20) % 2) ? 13 : 0) + 4 * Math.sin(0.5 * czas + i), py = y + 2 * Math.sin(0.7 * czas + 1.3 * i);
    if (!_pomTar.isPointInPath(TARASY, px, py)) continue;
    const r = 5 + 2 * Math.sin(0.9 * czas + 2.1 * i);
    c.beginPath();
    for (let k = 0; k <= 6; k++) { const a = k / 6 * 6.283, q = r * (0.75 + 0.3 * Math.sin(3 * a + czas + i)); c.lineTo(px + Math.cos(a) * q * 1.5, py + Math.sin(a) * q * 0.55); }
    c.stroke();
  }
  c.restore();
}
