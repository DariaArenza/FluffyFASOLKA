// Ożywienie mapy (12c, punkty E–K, 6.12.2026) – żeby mapa nie była „nudna”:
// F faktura wierzchu wysp (malarskie plamy, drobne kamyki), G placyki pod budynkami ze ścieżką do ulicy i rabatami,
// H woda z głębią (ciemne głębiny z dala od lądu, piasek i kamyki na płyciznach), I kolor akcentu każdej dzielnicy
// (obwódki placyków, kwiaty na rabatach), J światło (ciepłe kręgi pod latarniami, wędrujące plamy światła z tafli),
// K żywe drobiazgi (kołyszące się wodorosty w wodzie, kolorowe rybki, bąbelki z kryształów).
// E (ciepła ulica z płyt piaskowo-perłowych) jest w rysujUlice (20_rysuj_mapa.js).
// Ruch (rybki, bąbelki, kołysanie, wędrówka plam światła) wyłączony przy „Mniej ruchu” (CALM w 00_podstawy.js).

// I: jeden kolor akcentu na dzielnicę – tylko w drobnych dodatkach, nie w skale
const AKCENT_DZIELNICY = {
  ogrod: ['#F29AC0', '#FFD3E6'],   // różowy
  zachod: ['#F2C14E', '#FFE8A8'],  // złoty
  srodek: ['#4FCFD0', '#B8F2EE'],  // turkusowy
  wschod: ['#FFAE85', '#FFDCC8'],  // brzoskwiniowy
  gora: ['#E9E2FF', '#FFFFFF']     // perłowy
};
function dzielnicaXY(x, y) { return WYSPY.find(W => _pomW.isPointInPath(W.P, x, y)); }
function akcentXY(x, y) { const W = dzielnicaXY(x, y); return AKCENT_DZIELNICY[W ? W.w.n : 'gora'] || AKCENT_DZIELNICY.gora; }

// ---------- F: faktura wierzchu wysp ----------
// Miękkie, rozmyte plamy jaśniejszego i ciemniejszego fioletu (jak pociągnięcia pędzla) i rzadkie kamyki.
function rysujFakture(c, W) {
  c.save(); c.clip(W.P);
  c.filter = 'blur(9px)';
  W.w.k.forEach((k, i) => {
    for (let j = 0; j < 3; j++) {
      const n = i * 7 + j + W.x0 * 0.01, a = losZ(n * 3.1) * 6.28, r = losZ(n * 5.7) * 0.6;
      const x = (k[0] + Math.cos(a) * k[2] * r) * T, y = (k[1] + Math.sin(a) * k[3] * r) * T;
      elipsa(c, x, y, 34 + losZ(n) * 40, 12 + losZ(n + 2) * 10, j === 1 ? 'rgba(62,44,148,0.28)' : 'rgba(190,178,250,0.26)');
    }
  });
  c.filter = 'none';
  // drobne kamyki leżące płasko (ciemna kropka + jasny połysk), w małych grupkach
  W.w.k.forEach((k, i) => {
    for (let j = 0; j < 2; j++) {
      const n = i * 13 + j * 5 + W.x0 * 0.02, a = losZ(n * 2.2) * 6.28, r = 0.74 + losZ(n * 4.4) * 0.18;   // M (12e): tylko przy brzegu, środek wyspy pusty
      const x = (k[0] + Math.cos(a) * k[2] * r) * T, y = (k[1] + Math.sin(a) * k[3] * r) * T;
      for (let q = 0; q < 3; q++) {
        const px = x + (losZ(n + q) - 0.5) * 16, py = y + (losZ(n + q + 9) - 0.5) * 6, rr2 = 1.6 + losZ(n * q + 1) * 1.6;
        elipsa(c, px, py, rr2 * 1.4, rr2 * 0.7, 'rgba(58,42,130,0.45)');
        elipsa(c, px - 0.6, py - 0.6, rr2 * 0.7, rr2 * 0.35, 'rgba(206,196,255,0.45)');
      }
    }
  });
  // I: płaskie kępki kwiatów w kolorze dzielnicy (ulica, pola i budynki rysowane później je przykryją)
  const [ak, akJ] = AKCENT_DZIELNICY[W.w.n] || AKCENT_DZIELNICY.gora;
  W.w.k.forEach((k, i) => {
    const n = i * 17 + W.x0 * 0.03; if (losZ(n) < 0.45) return;
    const a = losZ(n * 2.9) * 6.28, x = (k[0] + Math.cos(a) * k[2] * 0.72) * T, y = (k[1] + Math.sin(a) * k[3] * 0.72) * T;
    if (![[-18, 0], [18, 0], [0, 8], [0, -8]].every(([dx, dy]) => _pomW.isPointInPath(W.P, x + dx, y + dy))) return;
    if (odlUlicy(MAPA, x, y) < UL_SZER / 2 + 14) return;
    rabata(c, x, y, ak, akJ, n * 7);
  });
  c.restore();
}

// ---------- H: woda z głębią ----------
// Ciemniejsze głębiny tam, gdzie daleko do lądu (rozmyta maska lądu odjęta od ciemnej warstwy).
let KELP_WODY = [];   // [{x, y, h, n}] – kołyszące się wodorosty w wodzie przy brzegach (rysowane co klatkę pod warstwą)
function rysujGlebiny(c, M) {
  const k = document.createElement('canvas'); k.width = M.szer / 2; k.height = M.wys / 2;
  const kc = k.getContext('2d'); kc.scale(0.5, 0.5);
  kc.fillStyle = 'rgba(6,14,52,0.5)'; kc.fillRect(0, 0, M.szer, M.wys);
  kc.globalCompositeOperation = 'destination-out'; kc.filter = 'blur(26px)';
  kc.lineJoin = 'round'; kc.lineWidth = 60; kc.strokeStyle = kc.fillStyle = '#000';
  for (const W of WYSPY) { const B = przesun(W.P, W.w.h * 0.5); kc.stroke(B); kc.fill(B); }
  c.drawImage(k, 0, 0, M.szer, M.wys);
  // miejsca na wodorosty: w wodzie, 26–44 px od brzegu, z dala od ulicy, mostów i wodospadów
  KELP_WODY = [];
  WYSPY.forEach((W, wi) => (W.petle || []).forEach(L => {
    for (let q = 0; q < L.length; q += 6) {
      const n = wi * 997 + q; if (losZ(n) < 0.55) continue;
      const p = L[q], o = L[(q + 2) % L.length], dx = o[0] - p[0], dy = o[1] - p[1], d = Math.hypot(dx, dy) || 1;
      let nx = dy / d, ny = -dx / d; if (_pomW.isPointInPath(W.P, p[0] + nx * 6, p[1] + ny * 6)) { nx = -nx; ny = -ny; }
      if (ny < 0.2) continue;   // tylko przednie (dolne) brzegi – tam widać wodę pod urwiskiem
      const od = 26 + losZ(n * 3) * 18, x = p[0] + nx * od, y = p[1] + ny * od + W.w.h;
      if (y > M.wys - 150 || !wWodzieXY(x, y) || !wWodzieXY(x, y - 26) || przyMoscie(M, x, y, 20) || przyWodospadzie(M, x, y, 20) || odlUlicy(M, x, y) < 50) continue;
      if (KELP_WODY.some(q2 => Math.hypot(q2.x - x, q2.y - y) < 130) || KELP_WODY.length >= 16) continue;
      KELP_WODY.push({ x, y, h: 22 + losZ(n * 5) * 18, n });
    }
  }));
}

// Piasek i kamyki na płyciźnie wokół brzegu (woda na poziomie stóp urwiska) – wołane z rysujPlycizne.
function rysujPiasekPlycizny(c, W) {
  const B = przesun(W.P, W.w.h);
  c.save(); c.lineJoin = 'round';
  c.filter = 'blur(6px)'; c.strokeStyle = 'rgba(238,218,172,0.13)'; c.lineWidth = 26; c.stroke(B);
  c.restore();
  (W.petle || []).forEach((L, li) => {
    for (let q = 0; q < L.length; q += 4) {
      const n = W.x0 * 0.1 + li * 311 + q; if (losZ(n) < 0.72) continue;
      const p = L[q], o = L[(q + 2) % L.length], dx = o[0] - p[0], dy = o[1] - p[1], d = Math.hypot(dx, dy) || 1;
      let nx = dy / d, ny = -dx / d; if (_pomW.isPointInPath(W.P, p[0] + nx * 6, p[1] + ny * 6)) { nx = -nx; ny = -ny; }
      if (ny < 0.1) continue;
      const od = 7 + losZ(n * 2) * 12, x = p[0] + nx * od, y = p[1] + ny * od + W.w.h;
      if (y > MAPA.wys - 110 || !wWodzieXY(x, y) || przyMoscie(MAPA, x, y, 10)) continue;   // O (12e): dół bez kamyków
      for (let s = 0; s < 2 + (losZ(n * 7) * 2 | 0); s++) {
        const px = x + (losZ(n + s) - 0.5) * 12, py = y + (losZ(n + s + 4) - 0.5) * 4, r = 1.4 + losZ(n * s + 2) * 2;
        elipsa(c, px, py + 0.8, r * 1.3, r * 0.6, 'rgba(20,40,80,0.25)');
        elipsa(c, px, py, r * 1.3, r * 0.65, s % 2 ? 'rgba(196,214,232,0.5)' : 'rgba(170,188,224,0.5)');
      }
      if (losZ(n * 11) < 0.15) muszlaPlaska(c, x + 8, y + 2, losZ(n * 13) < 0.5 ? '#F6C7DA' : '#FFE2C4');
    }
  });
}
function muszlaPlaska(c, x, y, kol) {   // malutka muszelka leżąca na dnie płycizny
  c.save(); c.globalAlpha = 0.75; c.fillStyle = kol;
  c.beginPath(); c.moveTo(x - 4, y); c.quadraticCurveTo(x, y - 6, x + 4, y); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(150,100,130,0.5)'; c.lineWidth = 0.6;
  for (const k of [-2, 0, 2]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + k, y - 4); c.stroke(); }
  c.restore();
}

// ---------- G + I: placyki pod budynkami, ścieżki do ulicy, rabaty w kolorze dzielnicy ----------
const PLACYK = { szklarnia: 1, latarniaMorska: 1.1, luk: 1, kaplica: 1, fontanna: 1.25, targ: 1, obserwatorium: 1,
  swiatynia: 1, kramik: 0.95, rotunda: 1.05, ruiny: 0.85, posagKamien: 0.8, drzewoKoral: 0.7 };
let RABATY = [];   // [x, y] – dla sprawdz_uklad.js
let MUSZLE_PLACYKOW = [];   // [x, y, skala, kolor dzielnicy, nr dekoracji] – mozaiki z muszlą przed budynkami (12d, N)
// Rysowane po budynkach (koniec rysujDekoracjeWarstwa), żeby cień budynku ich nie przygasił – dlatego tuż poniżej
// prawdziwego obrysu budynku i tylko tam, gdzie nie zachodzą na żaden inny rysunek, ulicę ani perłowe pole.
function rysujMuszlePlacykow(c, M) {
  const ob = obrysyDeko(M), m = M.dane;
  for (const [x, y0, ms, ak, i] of MUSZLE_PLACYKOW) {
    const wl = ob.find(o => o.i === i), my = Math.max(y0, wl ? wl.y1 + 10 * ms + 2 : y0);
    const b = [x - 31 * ms, my - 10 * ms, x + 31 * ms, my + 12 * ms];
    if (ob.some(o => o.i !== i && o.x1 > b[0] && o.x0 < b[2] && o.y1 > b[1] && o.y0 < b[3])) continue;
    if (![[b[0], my], [b[2], my], [x, b[3]]].every(([px, py]) => _pomW.isPointInPath(LAD, px, py))) continue;
    if (odlUlicy(M, x, my) < UL_SZER / 2 + 14 * ms || m.pola.some(p => Math.hypot((p[0] + 0.5) * T - x, (p[1] + 0.5) * T - my) < 30 + 20 * ms)) continue;
    elipsa(c, x, my + 1.5, 31 * ms, 11.5 * ms, 'rgba(48,32,120,0.35)');
    elipsa(c, x, my + 0.5, 30 * ms, 11 * ms, ak);
    elipsa(c, x, my, 26 * ms, 9 * ms, '#F4F0FF');
    c.save(); c.translate(x, my + 3.5 * ms); c.scale(1, 0.62); muszlaGodlo(c, 0, 0, ms * 2.4, '#FFFDF6', '#E0B868'); c.restore();
  }
}
function rysujPlacyki(c, M) {
  const m = M.dane, ob = obrysyDeko(M);
  RABATY = []; MUSZLE_PLACYKOW = [];
  const blisko = (x, y, zap) => odlUlicy(M, x, y) < UL_SZER / 2 + zap || m.pola.some(p => Math.hypot((p[0] + 0.5) * T - x, (p[1] + 0.5) * T - y) < 26 + zap);
  c.save(); c.clip(LAD);
  m.dekoracje.forEach((d, i) => {
    const s = PLACYK[d[0]]; if (!s) return;
    const r = DEKO_ROZMIAR[d[0]], x = (d[1] + 0.5 + (r[0] % 2 ? 0 : 0.5)) * T, y = (d[2] + 1) * T - 4;
    let rx = r[0] * T * 0.5 * s;
    for (let k = 0; k < 6 && m.pola.some(p => (((p[0] + 0.5) * T - x) / (rx + 18)) ** 2 + (((p[1] + 0.5) * T - y) / (rx * 0.4 + 14)) ** 2 < 1); k++) rx *= 0.88;
    const ry = Math.min(17, rx * 0.36), cy = y - 3, [ak, akJ] = akcentXY(x, y - 6);
    // ścieżka z płyt od przodu placyku do najbliższego punktu ulicy (jeśli blisko i nie przez perłowe pole)
    let best = null;
    for (const o of Object.values(M.odc)) for (const p of o.px) { const dd = Math.hypot(p[0] - x, p[1] - (cy + ry)); if (!best || dd < best.d) best = { d: dd, p }; }
    if (best && best.d > ry + 8 && best.d < 3.6 * T) {
      const [tx, ty] = best.p, ok = [];
      for (let t = 0; t <= 1; t += 0.05) ok.push([lerp(x, tx, t), lerp(cy + ry * 0.6, ty, t)]);
      if (ok.every(([px, py]) => _pomW.isPointInPath(LAD, px, py) && !m.pola.some(p => Math.hypot((p[0] + 0.5) * T - px, (p[1] + 0.5) * T - py) < 26))) {
        c.lineCap = 'round';
        c.strokeStyle = 'rgba(52,36,124,0.45)'; c.lineWidth = 16; c.beginPath(); c.moveTo(x, cy + 2); c.lineTo(tx, ty); c.stroke();
        c.strokeStyle = '#AFA4E2'; c.lineWidth = 12; c.beginPath(); c.moveTo(x, cy); c.lineTo(tx, ty); c.stroke();
        const L = Math.hypot(tx - x, ty - cy), ux = (tx - x) / L, uy = (ty - cy) / L;
        c.strokeStyle = 'rgba(92,74,168,0.45)'; c.lineWidth = 1;
        for (let s2 = 10; s2 < L; s2 += 9) { const px = x + ux * s2, py = cy + uy * s2; c.beginPath(); c.moveTo(px - uy * 6, py + ux * 6); c.lineTo(px + uy * 6, py - ux * 6); c.stroke(); }
      }
    }
    // placyk: cień brzegu, płyty, obwódka w kolorze dzielnicy, fugi w kręgach i promieniach
    elipsa(c, x, cy + 2.5, rx + 3, ry + 3, 'rgba(48,32,120,0.42)');
    elipsa(c, x, cy, rx + 1.5, ry + 1.5, ak);
    elipsa(c, x, cy, rx - 1, ry - 1, '#CFC6F4');   // 12d (N): jaśniejsze płyty – placyk odcina się od wyspy
    const g = c.createRadialGradient(x - rx * 0.3, cy - ry * 0.4, 2, x, cy, rx);
    g.addColorStop(0, 'rgba(250,246,255,0.6)'); g.addColorStop(1, 'rgba(250,246,255,0)');
    c.fillStyle = g; c.beginPath(); c.ellipse(x, cy, rx - 1, ry - 1, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(110,92,186,0.3)'; c.lineWidth = 1;
    for (const f of [0.38, 0.7]) { c.beginPath(); c.ellipse(x, cy, rx * f, ry * f, 0, 0, Math.PI * 2); c.stroke(); }
    for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; c.beginPath(); c.moveTo(x + Math.cos(a) * rx * 0.38, cy + Math.sin(a) * ry * 0.38); c.lineTo(x + Math.cos(a) * (rx - 2), cy + Math.sin(a) * (ry - 2)); c.stroke(); }
    for (let k = 0; k < 16; k++) { const a = k / 16 * 6.283; kolo(c, x + Math.cos(a) * rx * 0.86, cy + Math.sin(a) * ry * 0.86, 1.1, akJ); }
    // mozaika z muszlą na przedzie placyku – rysowana później (rysujMuszlePlacykow), nad cieniami rzucanymi
    MUSZLE_PLACYKOW.push([x, cy + ry * 0.72, clamp(rx / 56, 0.5, 0.72), ak, i]);
    // rabaty z kwiatami po bokach placyku (płaskie, nie zasłaniają ścieżki ani budynków)
    for (const st of [-1, 1]) {
      const bx = x + st * (rx + 17), by = cy + 2;
      if (![[-15, 0], [15, 0], [0, 7], [0, -5]].every(([dx, dy]) => _pomW.isPointInPath(LAD, bx + dx, by + dy))) continue;
      if (blisko(bx, by, 10) || AKCENTY.some(([ax, ay]) => Math.hypot(ax - bx, ay - by) < 26) || RABATY.some(([ax, ay]) => Math.hypot(ax - bx, ay - by) < 24)) continue;
      if (ob.some(o => o.i !== i && bx + 15 > o.x0 && bx - 15 < o.x1 && by + 6 > o.y1 - 26 && by - 6 < o.y1 + 4)) continue;
      rabata(c, bx, by, ak, akJ, i * 3 + st);
      RABATY.push([bx, by]);
    }
  });
  c.restore();
}
function rabata(c, x, y, ak, akJ, n) {
  c.save(); c.translate(x, y); c.scale(1.45, 1.45); x = 0; y = 0;
  elipsa(c, x, y + 1.5, 11, 4.5, 'rgba(44,30,110,0.5)');
  elipsa(c, x, y, 10, 4, '#4E3E9A');
  for (let k = 0; k < 7; k++) {   // liście
    const lx = x - 8 + k * 2.7, ly = y - 1 + (losZ(n + k) - 0.5) * 2;
    c.fillStyle = k % 2 ? '#3F9A8C' : '#56B3A0'; c.beginPath(); c.ellipse(lx, ly - 2, 2.2, 3.6, (k - 3) * 0.18, 0, Math.PI * 2); c.fill();
  }
  for (let k = 0; k < 5; k++) {   // kwiaty w kolorze dzielnicy
    const fx = x - 7 + k * 3.5 + (losZ(n * 3 + k) - 0.5) * 2, fy = y - 4 - losZ(n * 5 + k) * 3;
    kolo(c, fx, fy, 2, k % 2 ? ak : akJ); kolo(c, fx, fy, 0.8, '#FFF8E6');
  }
  c.restore();
}

// ---------- J: ciepłe kręgi światła na ziemi pod latarniami i oknami ----------
function rysujKregiSwiatla(c, M) {
  const m = M.dane, pkt = [];
  for (const d of m.dekoracje) {
    const r = DEKO_ROZMIAR[d[0]]; if (!r) continue;
    const ax = (d[1] + 0.5 + (r[0] % 2 ? 0 : 0.5)) * T, ay = (d[2] + 1) * T - 4;
    if (d[0] === 'latarnia') pkt.push([(d[1] + 0.5) * T, ay, 30]);
    else if (SWIATLA_DEKO[d[0]]) for (const [dx, , pr] of SWIATLA_DEKO[d[0]]) pkt.push([ax + dx, ay, Math.max(20, pr)]);
  }
  pkt.push([(m.skarbiec[0] + 0.5) * T, (m.skarbiec[1] + 0.5) * T + 10, 46]);   // przed drzwiami pałacu
  c.save(); c.clip(LAD);
  for (const [x, y, r] of pkt) {
    c.save(); c.translate(x, y); c.scale(1, 0.4);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, r * 1.7);
    g.addColorStop(0, 'rgba(255,206,130,0.18)'); g.addColorStop(1, 'rgba(255,206,130,0)');
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, r * 1.7, 0, Math.PI * 2); c.fill();
    c.restore();
  }
  c.restore();
}

// ---------- co klatkę ----------
// K: kołyszące się wodorosty w wodzie przy brzegach (pod warstwą mapy – urwiska je zasłaniają)
function rysujWodorostyWody(c) {
  for (const w of KELP_WODY) {
    elipsa(c, w.x, w.y, 9, 3, 'rgba(10,30,60,0.35)');
    for (let k = 0; k < 4; k++) {
      const bx = w.x - 6 + k * 4, h = w.h * (0.7 + losZ(w.n + k) * 0.4);
      const kol = CALM ? 0 : Math.sin(czas * 1.1 + w.n * 0.7 + k * 0.6) * 5;
      c.fillStyle = k % 2 ? 'rgba(47,143,154,0.75)' : 'rgba(76,184,176,0.75)';
      c.beginPath(); c.moveTo(bx - 1.8, w.y);
      c.quadraticCurveTo(bx - 4 + kol * 0.5, w.y - h * 0.55, bx + kol, w.y - h);
      c.quadraticCurveTo(bx + 3 + kol * 0.5, w.y - h * 0.5, bx + 1.8, w.y); c.fill();
    }
  }
}

// J + K nad warstwą mapy: wędrujące plamy światła z tafli na lądzie, kolorowe rybki, bąbelki z kryształów
const RYBKI = [['#F29AC0', '#FFD3E6', 0.9, 7], ['#F2C14E', '#FFE8A8', 1.15, 12], ['#FFAE85', '#FFDCC8', 0.8, 17], ['#7FE0E0', '#D6FAF7', 1, 21]];
function rysujOzywienie(c, M, kx, ky, w, h) {
  // plamy światła (bardzo delikatne), tylko na lądzie
  if (LAD) {
    c.save(); c.clip(LAD); c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 9; i++) {
      const t = CALM ? 0 : czas;
      const x = (i * 173 + 80 + t * (6 + i % 3 * 3)) % (M.szer + 240) - 120, y = (i * 97 % M.wys) + Math.sin(t * 0.3 + i) * 30;
      if (x < kx - 160 || x > kx + w + 160 || y < ky - 80 || y > ky + h + 80) continue;
      const a = 0.05 + 0.025 * Math.sin(t * 0.5 + i * 1.7);
      c.save(); c.translate(x, y); c.scale(1, 0.42);
      const g = c.createRadialGradient(0, 0, 0, 0, 0, 130);
      g.addColorStop(0, `rgba(200,240,255,${a.toFixed(3)})`); g.addColorStop(1, 'rgba(200,240,255,0)');
      c.fillStyle = g; c.beginPath(); c.arc(0, 0, 130, 0, Math.PI * 2); c.fill();
      c.restore();
    }
    c.restore();
  }
  if (CALM) return;
  // kolorowe rybki płynące nad mapą (powoli, w różnych wysokościach)
  RYBKI.forEach(([k1, k2, v, rz], i) => {
    const kier = i % 2 ? -1 : 1, dl = M.szer + 200;
    const x = ((czas * 22 * v * kier + i * 431) % dl + dl) % dl - 100, y = rz * T + Math.sin(czas * 0.8 + i * 2) * 16;
    if (x < kx - 40 || x > kx + w + 40 || y < ky - 40 || y > ky + h + 40) return;
    const mach = Math.sin(czas * 9 + i) * 0.25;
    c.save(); c.translate(x, y); c.scale(kier, 1);
    elipsa(c, 0, 14, 7, 2, 'rgba(10,20,60,0.18)');
    c.fillStyle = k1; c.beginPath(); c.moveTo(-6, 0); c.lineTo(-12, -4 + mach * 6); c.lineTo(-12, 4 + mach * 6); c.closePath(); c.fill();
    c.beginPath(); c.ellipse(0, 0, 8, 4.5, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = k2; c.beginPath(); c.ellipse(1, 1.2, 5.5, 2, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = k1; c.beginPath(); c.moveTo(-1, -3.5); c.lineTo(3, -7); c.lineTo(4, -3.5); c.fill();
    kolo(c, 4.5, -1, 1.2, '#2A1E5C'); kolo(c, 4.9, -1.4, 0.4, '#FFFFFF');
    c.restore();
  });
  // bąbelki unoszące się z kryształów
  c.strokeStyle = 'rgba(220,250,255,0.7)'; c.lineWidth = 0.9;
  for (const d of M.dane.dekoracje) {
    if (d[0] !== 'skalaKrysztaly' && d[0] !== 'krysztalD') continue;
    const x = (d[1] + 0.5) * T, y = (d[2] + 1) * T - 22;
    for (let b = 0; b < 3; b++) {
      const f = (czas * 0.35 + b / 3 + d[1] * 0.1) % 1;
      c.globalAlpha = Math.sin(f * Math.PI) * 0.8;
      c.beginPath(); c.arc(x + Math.sin(czas * 2 + b * 2) * 3 + (b - 1) * 4, y - f * 46, 1.4 + b * 0.6, 0, Math.PI * 2); c.stroke();
    }
    c.globalAlpha = 1;
  }
}
