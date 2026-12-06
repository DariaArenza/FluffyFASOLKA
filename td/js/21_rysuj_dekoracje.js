// Dekoracje (jak na referencji: altany z posągami syren, domy z kopułami, targ, latarnie, korale, małże,
// rozgwiazdy), pałac z Konchą, brama wejścia, ciemny pierwszy plan i Fasolka
// (ta sama myszka co w grze Fasolka – bez zmian w wyglądzie). Płasko, bez grubych konturów.

function rysujDekoracjeWarstwa(c, M) {
  rysujCienieRzucane(c, M);
  rysujPalac(c, M);
  const lista = M.dane.dekoracje.map((d, i) => {
    const r = DEKO_ROZMIAR[d[0]];
    return { r: d[0], x: (d[1] + 0.5 + (r[0] % 2 ? 0 : 0.5)) * T, y: (d[2] + 1) * T - 4, i, opt: d[3] };
  });
  lista.sort((a, b) => a.y - b.y);
  for (const d of lista) { const f = DEKO[d.r]; if (f) f(c, d.x, d.y, d.i, d.opt); }
  rysujMuszlePlacykow(c, M);   // mozaiki z muszlą przed budynkami (29b) – po budynkach, nad ich cieniem
}

// Prawdziwe obrysy narysowanych dekoracji (i pałacu): każdą rysujemy osobno na pomocniczym płótnie i bierzemy
// prostokąt kryjących pikseli (alfa > 150 – bez półprzezroczystych cieni). Używa tego rysujAkcenty (drobne ozdoby
// nie mogą wchodzić na budynki) i sprawdz_uklad.js (dekoracje nie nachodzą na siebie). Wynik: {x0, y0, x1, y1, m, w}.
function maskaRysunku(rys) {
  const k = document.createElement('canvas'); k.width = 360; k.height = 360;
  const c = k.getContext('2d'); c.translate(180, 300); rys(c);
  const d = c.getImageData(0, 0, 360, 360).data;
  let x0 = 360, y0 = 360, x1 = -1, y1 = -1;
  for (let y = 0; y < 360; y++) for (let x = 0; x < 360; x++) if (d[(y * 360 + x) * 4 + 3] > 150) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < 0) return null;
  const w = x1 - x0 + 1, m = new Uint8Array(w * (y1 - y0 + 1));
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) m[(y - y0) * w + x - x0] = d[(y * 360 + x) * 4 + 3] > 150 ? 1 : 0;
  return { x0: x0 - 180, y0: y0 - 300, x1: x1 - 180, y1: y1 - 300, m, w };
}
function obrysyDeko(M) {
  if (M.obrysy) return M.obrysy;
  M.obrysy = M.dane.dekoracje.map((d, i) => {
    const r = DEKO_ROZMIAR[d[0]], f = DEKO[d[0]]; if (!r || !f) return null;
    const x = (d[1] + 0.5 + (r[0] % 2 ? 0 : 0.5)) * T, y = (d[2] + 1) * T - 4;
    const o = maskaRysunku(c => f(c, 0, 0, i, d[3])); if (!o) return null;
    return { n: d[0], i, x0: x + o.x0, y0: y + o.y0, x1: x + o.x1, y1: y + o.y1, m: o.m, w: o.w };
  }).filter(Boolean);
  return M.obrysy;
}

function cien(c, x, y, rx) { elipsa(c, x + rx * 0.2, y + 1, rx * 1.05, rx * 0.28, 'rgba(20,10,60,0.38)'); }

// Cienie rzucane (12b, krok C): jedno światło z lewej-góry, każdy budynek i wyższa ozdoba rzuca miękki cień
// w prawo i lekko w dół – tylko na kamień (przycięte do lądu). Dłuższy cień przy wyższym obiekcie.
function cienRzucony(c, x, y, w, hg) {
  const L = Math.min(70, hg * 0.42), d = Math.min(11, 3 + hg * 0.05);
  c.beginPath();
  c.moveTo(x - w * 0.45, y - 3); c.lineTo(x + w * 0.4, y - 5);
  c.quadraticCurveTo(x + w * 0.5 + L, y - 3, x + w * 0.5 + L, y + d * 0.4);
  c.quadraticCurveTo(x + w * 0.3 + L * 0.7, y + d + 2, x - w * 0.2 + L * 0.4, y + d);
  c.quadraticCurveTo(x - w * 0.5, y + d * 0.7, x - w * 0.45, y - 3);
  c.fill();
}
function rysujCienieRzucane(c, M) {
  c.save(); c.clip(LAD); c.filter = 'blur(3px)'; c.fillStyle = 'rgba(22,12,64,0.36)';
  for (const d of M.dane.dekoracje) {
    const r = DEKO_ROZMIAR[d[0]]; if (!r || r[1] < 2) continue;
    cienRzucony(c, (d[1] + 0.5 + (r[0] % 2 ? 0 : 0.5)) * T, (d[2] + 1) * T - 4, r[0] * T * 0.8, r[1] * T);
  }
  // pałac: szeroka bryła, wysoka
  const sx = (M.dane.skarbiec[0] + 0.5) * T, yd = (M.dane.skarbiec[1] + 0.5) * T - 18;
  cienRzucony(c, sx, yd + 6, 230, 150);
  c.restore();
}

function kopula(c, x, y, rx, ry) {
  const g = c.createLinearGradient(x - rx, 0, x + rx, 0);
  g.addColorStop(0, '#8FD0F2'); g.addColorStop(0.5, '#5AA8E0'); g.addColorStop(1, '#3A72BE');
  c.fillStyle = g; c.beginPath(); c.ellipse(x, y, rx, ry, 0, Math.PI, 0); c.fill();
  c.strokeStyle = 'rgba(40,80,160,0.4)'; c.lineWidth = 1;
  for (const k of [-0.5, 0, 0.5]) { c.beginPath(); c.ellipse(x, y, rx * Math.abs(k) + 0.1, ry, 0, Math.PI, 0); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,0.3)'; c.beginPath(); c.ellipse(x - rx * 0.4, y - ry * 0.55, rx * 0.15, ry * 0.3, -0.5, 0, Math.PI * 2); c.fill();
  c.fillStyle = KOL.zloto; rr(c, x - rx - 2, y - 2, rx * 2 + 4, 4, 2); c.fill();
  c.fillRect(x - 1.5, y - ry - 9, 3, 10); kolo(c, x, y - ry - 10, 3.2, KOL.zloto);
}

const DEKO = {
  targ(c, x, y) {     // stragan wg dekoracje_4: drewniana skrzynia z równą górką pereł, markiza w różowo-białe pasy
    cien(c, x, y, 42);
    c.fillStyle = '#7A4E35'; c.fillRect(x - 38, y - 60, 5, 60); c.fillRect(x + 33, y - 60, 5, 60);
    // skrzynia: deski i jasna górna listwa
    c.fillStyle = '#A9744D'; rr(c, x - 40, y - 24, 80, 24, 3); c.fill();
    c.fillStyle = '#8A5A3C'; for (let k = -26; k <= 26; k += 13) c.fillRect(x + k, y - 18, 1.5, 16);
    c.fillStyle = '#E2B36E'; rr(c, x - 42, y - 28, 84, 7, 2); c.fill();
    // pojemnik i perły ułożone w rzędy (od tyłu, coraz niżej i bliżej)
    c.fillStyle = '#5B7FC9'; rr(c, x - 34, y - 36, 68, 10, 3); c.fill();
    c.fillStyle = '#7C9BDB'; c.fillRect(x - 34, y - 36, 68, 2.5);
    for (let i = 0; i < 6; i++) perla(c, x - 20 + i * 8, y - 42, 4.2);
    for (let i = 0; i < 7; i++) perla(c, x - 24 + i * 8, y - 36, 4.5);
    for (let i = 0; i < 8; i++) perla(c, x - 28 + i * 8, y - 31, 4.6);
    // markiza
    for (let i = 0; i < 8; i++) {
      c.fillStyle = i % 2 ? '#FFF4F8' : '#EF8FB8';
      c.beginPath(); c.moveTo(x - 44 + i * 11, y - 68); c.lineTo(x - 33 + i * 11, y - 68); c.lineTo(x - 33 + i * 11, y - 58);
      c.arc(x - 38.5 + i * 11, y - 58, 5.5, 0, Math.PI); c.closePath(); c.fill();
    }
    c.fillStyle = '#D9679A'; rr(c, x - 46, y - 73, 92, 7, 3.5); c.fill();
    // szyld z perłą pod markizą
    c.fillStyle = '#E2B36E'; rr(c, x - 9, y - 52, 18, 8, 3); c.fill(); perla(c, x, y - 48, 2.6);
  },
  latarnia(c, x, y) {
    cien(c, x, y, 9);
    c.fillStyle = KOL.zlotoCiemne; rr(c, x - 6, y - 6, 12, 6, 2); c.fill(); c.fillRect(x - 2, y - 46, 4, 42);
    c.fillStyle = KOL.zloto; c.fillRect(x - 0.5, y - 46, 1.5, 42);
    c.fillStyle = KOL.zloto; rr(c, x - 8, y - 62, 16, 18, 5); c.fill();
    c.fillStyle = '#FFF6CC'; rr(c, x - 5, y - 59, 10, 13, 4); c.fill();
    perla(c, x, y - 52, 3.4);
    c.fillStyle = KOL.zlotoCiemne; c.beginPath(); c.moveTo(x - 9, y - 62); c.lineTo(x, y - 71); c.lineTo(x + 9, y - 62); c.fill();
    kolo(c, x, y - 72, 2.4, KOL.zloto);
  },
  koral(c, x, y, n) { rysujKoral(c, x, y, n, 1); },
  koralDuzy(c, x, y, n) { rysujKoral(c, x - 10, y, n, 1.6); rysujKoral(c, x + 14, y + 2, n + 3, 1.1); },
  kelp(c, x, y, n) {
    for (let k = 0; k < 4; k++) {
      c.fillStyle = k % 2 ? '#2F8F78' : '#47B596';
      const xx = x - 9 + k * 6, h = 40 + losZ(n + k) * 22;
      c.beginPath(); c.moveTo(xx - 2.5, y);
      for (let t = 0; t <= 1.001; t += 0.1) c.lineTo(xx - 2.5 * (1 - t) + Math.sin(t * 8 + k + czas0) * 5, y - t * h);
      for (let t = 1; t >= -0.001; t -= 0.1) c.lineTo(xx + 2.5 * (1 - t) + Math.sin(t * 8 + k + czas0) * 5, y - t * h);
      c.fill();
    }
  },
  malz(c, x, y) {     // otwarty fioletowy małż z perłami
    cien(c, x, y, 22);
    c.fillStyle = '#7C5BC8'; c.beginPath(); c.ellipse(x, y - 6, 22, 8, 0, 0, Math.PI); c.fill();
    c.fillStyle = '#E7B05A'; c.beginPath(); c.ellipse(x, y - 7, 19, 5, 0, 0, Math.PI * 2); c.fill();
    for (let i = 0; i < 5; i++) perla(c, x - 12 + i * 6, y - 9 - (i % 2) * 2, 3.8);
    perla(c, x - 3, y - 14, 3.5); perla(c, x + 4, y - 14, 3.5);
    c.fillStyle = '#B38BEB';
    c.beginPath(); c.moveTo(x - 21, y - 10); c.quadraticCurveTo(x - 20, y - 44, x, y - 46); c.quadraticCurveTo(x + 20, y - 44, x + 21, y - 10); c.quadraticCurveTo(x, y - 18, x - 21, y - 10); c.fill();
    c.strokeStyle = '#8C63D6'; c.lineWidth = 1.5;
    for (let k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(x + k * 2, y - 14); c.lineTo(x + k * 6, y - 42 + Math.abs(k) * 2.5); c.stroke(); }
    c.fillStyle = '#E7B05A'; c.fillRect(x - 3, y - 13, 6, 4);
  },
  rozgwiazda(c, x, y, n) {
    c.save(); c.translate(x, y - 6); c.rotate(losZ(n) * 1.2); c.scale(1, 0.75);
    c.fillStyle = losZ(n + 2) > 0.5 ? '#FFC94D' : '#FF9E6B';
    c.beginPath();
    for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 - Math.PI / 2, r = k % 2 ? 4 : 10; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.5)'; for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2 - Math.PI / 2; kolo(c, Math.cos(a) * 5, Math.sin(a) * 5, 1, 'rgba(255,255,255,0.6)'); }
    c.restore();
  },
  beczka(c, x, y) {
    cien(c, x, y, 12);
    c.fillStyle = '#9B6640'; rr(c, x - 10, y - 24, 20, 24, 6); c.fill();
    c.fillStyle = '#BA8052'; rr(c, x - 7, y - 24, 7, 24, 3); c.fill();
    c.fillStyle = KOL.zlotoCiemne; c.fillRect(x - 10, y - 19, 20, 2.5); c.fillRect(x - 10, y - 8, 20, 2.5);
    perla(c, x + 2, y - 27, 3.5); perla(c, x - 3, y - 26, 3);
  },
  kosz(c, x, y) {
    cien(c, x, y, 12);
    c.fillStyle = '#C08A4E'; c.beginPath(); c.moveTo(x - 12, y - 14); c.lineTo(x + 12, y - 14); c.lineTo(x + 9, y); c.lineTo(x - 9, y); c.fill();
    c.strokeStyle = '#8F5F30'; c.lineWidth = 1; for (let k = -8; k <= 8; k += 4) { c.beginPath(); c.moveTo(x + k, y - 14); c.lineTo(x + k * 0.8, y); c.stroke(); }
    for (let i = 0; i < 4; i++) perla(c, x - 7.5 + i * 5, y - 15, 3.4); perla(c, x - 2, y - 19, 3.2); perla(c, x + 3, y - 19, 3.2);
  },
  skrzynia(c, x, y) {
    cien(c, x, y, 14);
    c.fillStyle = '#8A5634'; rr(c, x - 13, y - 16, 26, 16, 3); c.fill();
    c.fillStyle = '#A86C42'; c.beginPath(); c.ellipse(x, y - 16, 13, 7, 0, Math.PI, 0); c.fill();
    c.fillStyle = KOL.zloto; c.fillRect(x - 13, y - 17, 26, 2.5); c.fillRect(x - 2, y - 20, 4, 9); c.fillRect(x - 10, y - 16, 2.5, 16); c.fillRect(x + 7.5, y - 16, 2.5, 16);
    perla(c, x + 9, y - 22, 3); kolo(c, x - 6, y - 21, 2.2, '#FFE07A');
  }
};
const czas0 = 0;

function rysujKoral(c, x, y, n, s, palWlasna) {
  const pal = palWlasna || PAL_KORALI[Math.floor(losZ(n) * PAL_KORALI.length)];
  c.lineCap = 'round';
  const galaz = (x0, y0, a, d, gr, glb) => {
    const x1 = x0 + Math.cos(a) * d, y1 = y0 + Math.sin(a) * d;
    c.strokeStyle = pal[0]; c.lineWidth = gr; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
    if (glb >= 3) { kolo(c, x1, y1, gr * 0.75, pal[1]); return; }
    galaz(x1, y1, a - 0.55 + losZ(n + glb) * 0.2, d * 0.72, gr * 0.8, glb + 1);
    galaz(x1, y1, a + 0.5, d * 0.68, gr * 0.8, glb + 1);
  };
  galaz(x, y, -Math.PI / 2 - 0.35, 11 * s, 5 * s, 0);
  galaz(x, y, -Math.PI / 2 + 0.4, 9 * s, 4.4 * s, 1);
}

// Brama wejścia wrogów (lewy dół, jak na wzorze): dwa filary ze złotymi kulami i sztandarami z trójzębem,
// ciemny tunel, nad łukiem wielka różowa muszla. Ulica wychodzi z tunelu (rysowana po bramie).
function rysujBrame(c, M) {
  const x = (M.dane.start[0] + 2) * T, y = (M.dane.start[1] + 0.5) * T + 14;
  cien(c, x, y, 62);
  c.fillStyle = '#1C1848'; c.beginPath(); c.moveTo(x - 30, y); c.lineTo(x - 30, y - 50); c.arc(x, y - 50, 30, Math.PI, 0); c.lineTo(x + 30, y); c.fill();
  c.strokeStyle = ARCH.sciana; c.lineWidth = 12; c.beginPath(); c.arc(x, y - 50, 36, Math.PI, 0); c.stroke();
  c.strokeStyle = ARCH.scianaCien; c.lineWidth = 3; c.beginPath(); c.arc(x, y - 50, 31, Math.PI, 0); c.stroke();
  for (const k of [-44, 44]) {
    c.fillStyle = KAM.cien; rr(c, x + k - 14, y - 9, 28, 9, 2); c.fill();
    bryla(c, x + k - 11, y - 76, x + k + 11, y - 9, 5);
    gzyms(c, x + k - 14, x + k + 14, y - 76, false);
    c.fillStyle = ARCH.sciana; rr(c, x + k - 8, y - 88, 16, 10, 2); c.fill();
    kolo(c, x + k, y - 94, 6, KOL.zloto); kolo(c, x + k - 2, y - 96, 2, '#FFF3C4');
    sztandarWiszacy(c, x + k, y - 70, 17, 40, 'trojzab');
  }
  c.fillStyle = ARCH.sciana; c.fillRect(x - 34, y - 92, 68, 8);
  muszlaWachlarz(c, x, y - 86, 34);
  perla(c, x, y - 92, 5);
  kolo(c, x, y - 52, 4, KOL.zloto);
}

// Ciemne sylwetki wodorostów i korali na samym dole mapy (jak ramka na referencji).
function rysujPierwszyPlan(c, M) {
  c.fillStyle = 'rgba(22,16,70,0.88)';
  const dol = M.wys;
  for (let x = -10, n = 0; x < M.szer + 20; x += 34 + losZ(n) * 30, n++) {
    const h = 16 + losZ(n + 4) * 26, w = 26 + losZ(n + 8) * 30;
    c.beginPath(); c.ellipse(x, dol + 4, w, h, 0, Math.PI, 0); c.fill();
    if (losZ(n + 11) > 0.5) {   // gałązka korala
      c.strokeStyle = c.fillStyle; c.lineWidth = 5; c.lineCap = 'round';
      const bx = x + 8, by = dol - h + 6;
      c.beginPath(); c.moveTo(bx, dol); c.lineTo(bx, by - 18); c.moveTo(bx, by - 6); c.lineTo(bx - 10, by - 18); c.moveTo(bx, by - 10); c.lineTo(bx + 9, by - 22); c.stroke();
    }
  }
}

// Fasolka – ta sama myszka co w grze Fasolka (kształt BODY, uszy, ogonek, łapki, oko, nosek, rumieniec).
const FASOLKA_BODY = new Path2D('M62 112 C62 84 86 76 104 86 C116 92 126 84 138 92 C156 102 152 134 120 134 L84 134 C70 134 62 126 62 112 Z');
function rysujFasolke(c, x, y, kier) {
  const s = 0.36, mrug = (czas % 4.3) < 0.13, n = Math.sin(czas * 6) * 4;
  elipsa(c, x, y + 1, 15, 4, 'rgba(20,10,60,0.35)');
  c.save(); c.translate(x, y); c.scale(s * kier, s); c.translate(-106, -134);
  c.strokeStyle = '#E89AA9'; c.lineWidth = 7; c.lineCap = 'round';
  c.beginPath(); c.moveTo(66, 118); c.quadraticCurveTo(34, 130 + n, 30, 108 + n / 2); c.quadraticCurveTo(28, 94, 42, 90 + n); c.stroke();
  c.fillStyle = '#F2B3C0'; c.beginPath(); c.ellipse(88, 135, 11, 6, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(124, 135, 11, 6, 0, 0, Math.PI * 2); c.fill();
  const b = Math.sin(czas * 2) * 1.5;
  c.fillStyle = '#E9E4DA'; c.beginPath(); c.arc(126, 70 + b, 19, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#F2B3C0'; c.beginPath(); c.arc(126, 70 + b, 12, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#F4F0E8'; c.beginPath(); c.arc(98, 64 + b, 24, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#F2B3C0'; c.beginPath(); c.arc(98, 64 + b, 15, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#F4F0E8'; c.fill(FASOLKA_BODY);
  c.fillStyle = '#2E2A36';
  if (mrug) { rr(c, 129, 103, 11, 3, 1.5); c.fill(); }
  else { c.beginPath(); c.arc(134, 104, 5.5, 0, Math.PI * 2); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(135.8, 102.2, 1.8, 0, Math.PI * 2); c.fill(); }
  c.fillStyle = 'rgba(242,154,178,0.55)'; c.beginPath(); c.ellipse(127, 117, 7, 4.5, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#E8798F'; c.beginPath(); c.arc(151, 113, 5, 0, Math.PI * 2); c.fill();
  c.restore();
}

// Co klatkę: blask latarni, okien i Konchy, Fasolka.
// migotanie płomienia latarni (12d, P): nieregularne, -1…1; przy CALM spokojne światło
function migot(n) { return CALM ? 0 : Math.sin(czas * 3.1 + n) * 0.6 + Math.sin(czas * 7.3 + n * 2.3) * 0.4; }

function rysujSwiatla(c, M) {
  const m = M.dane;
  c.globalCompositeOperation = 'lighter';
  for (const d of m.dekoracje) if (d[0] === 'latarnia')
    poswiata(c, (d[1] + 0.5) * T, (d[2] + 1) * T - 56, 30 + migot(d[1]) * 4, 'rgba(255,200,110,1)', 0.3 + 0.08 * migot(d[1]));
    else if (SWIATLA_DEKO[d[0]]) {
      const r = DEKO_ROZMIAR[d[0]], ax = (d[1] + 0.5 + (r[0] % 2 ? 0 : 0.5)) * T, ay = (d[2] + 1) * T - 4;
      for (const [dx, dy, pr] of SWIATLA_DEKO[d[0]]) poswiata(c, ax + dx, ay + dy, pr, 'rgba(255,205,120,1)', 0.28 + 0.05 * Math.sin(czas * 3 + d[1] + dx));
    }
  const sx = (m.skarbiec[0] + 0.5) * T, yd = (m.skarbiec[1] + 0.5) * T - 18;
  poswiata(c, sx, yd - 28, 50, 'rgba(255,205,120,1)', 0.3);
  poswiata(c, sx, yd - 82, 60 + 5 * Math.sin(czas * 2), 'rgba(230,180,255,1)', 0.3);
  for (const k of [-38, 38]) poswiata(c, sx + k, yd - 8, 16, 'rgba(255,255,255,1)', 0.3);
  c.globalCompositeOperation = 'source-over';
  rysujFasolke(c, m.fasolka[0] * T, m.fasolka[1] * T, -1);
}
