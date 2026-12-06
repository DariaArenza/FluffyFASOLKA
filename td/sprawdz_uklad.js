// Sprawdzenie układu mapy 1 (Little Bean Defense): node td/sprawdz_uklad.js
// Zasady: nic nie stoi poza kamieniem, nic na ulicy ani na perłowych polach; ulica na lądzie albo moście;
// skały tła w wodzie; ciemna ramka nie zasłania ulicy, pól ani dekoracji.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  const bledy = []; p.on('pageerror', e => bledy.push('JS: ' + e.message));
  await p.goto('file://' + path.resolve(__dirname, 'index.html')); await p.waitForTimeout(800);
  const wynik = await p.evaluate(() => {
    const B = [], m = MAPA.dane;
    const naUlicy = (x, y, zap) => odlUlicy(MAPA, x, y) < UL_SZER / 2 + zap;
    const naPolu = (x, y, r) => m.pola.some(q => Math.hypot((q[0] + 0.5) * T - x, (q[1] + 0.5) * T - y) < r);
    // 1. dekoracje: cała szerokość podstawy i 8 px przed nią na kamieniu, żadne pole zajęte nie na ulicy/polu
    for (const d of m.dekoracje) {
      const r = rozmiarDeko(d); if (!r) { B.push('brak rozmiaru: ' + d[0]); continue; }
      const x0 = (d[1] - Math.floor((r[0] - 1) / 2)) * T, x1 = x0 + r[0] * T, yb = (d[2] + 1) * T - 4;
      for (let x = Math.max(x0, 0) + 2; x <= Math.min(x1, MAPA.szer) - 2; x += 6)   // część za krawędzią mapy = kadr for (const y of [yb, yb + 8]) if (!naLadzieXY(x, y) && !_pomW.isPointInPath(LAD, x, y)) { B.push(`${d[0]} (${d[1]},${d[2]}) poza kamieniem przy x=${x | 0}, y=${y | 0}`); break; }
      for (const [tx, ty] of polaDeko(d)) {
        const cx = (tx + 0.5) * T, cy = (ty + 0.5) * T;
        if (ty === d[2] && naUlicy(cx, cy, 2)) B.push(`${d[0]} (${d[1]},${d[2]}) na ulicy (pole ${tx},${ty})`);
        if (ty === d[2] && naPolu(cx, cy, 24)) B.push(`${d[0]} (${d[1]},${d[2]}) na perłowym polu (pole ${tx},${ty})`);
      }
    }
    // 1b. dekoracje nie nachodzą na siebie (prawdziwe piksele rysunku, nie pola) – dopuszczalne 12 px styku
    const ob = obrysyDeko(MAPA), wsp = (a, b) => {
      const x0 = Math.max(a.x0, b.x0), x1 = Math.min(a.x1, b.x1), y0 = Math.max(a.y0, b.y0), y1 = Math.min(a.y1, b.y1); let n = 0;
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (a.m[(y - a.y0) * a.w + x - a.x0] && b.m[(y - b.y0) * b.w + x - b.x0]) n++;
      return n;
    };
    for (let i = 0; i < ob.length; i++) for (let j = i + 1; j < ob.length; j++) {
      const n = wsp(ob[i], ob[j]); if (n > 12) B.push(`${ob[i].n} (${m.dekoracje[ob[i].i].slice(1, 3)}) nachodzi na ${ob[j].n} (${m.dekoracje[ob[j].i].slice(1, 3)}): ${n} px`);
    }
    // 1c. drobne ozdoby na brzegach nie wchodzą na dekoracje
    for (const [x, y] of AKCENTY) for (const o of ob) if (x + 13 > o.x0 && x - 13 < o.x1 && y + 4 > o.y0 && y - 28 < o.y1) B.push(`ozdoba brzegu (${x | 0},${y | 0}) na ${o.n}`);
    // 2. pola: na kamieniu, nie na ulicy
    for (const q of m.pola) {
      const x = (q[0] + 0.5) * T, y = (q[1] + 0.5) * T;
      for (const [dx, dy] of [[0, 0], [-14, 0], [14, 0], [0, 14]]) if (!_pomW.isPointInPath(LAD, x + dx, y + dy)) { B.push(`pole (${q}) poza kamieniem`); break; }
      if (naUlicy(x, y, 12)) B.push(`pole (${q}) na ulicy`);
    }
    // 3. ulica: na lądzie albo na moście
    for (const o of Object.values(MAPA.odc)) for (const [x, y] of o.px) if (x > 4 && !_pomW.isPointInPath(LAD, x, y) && !naMoscieXY(m, x, y)) { B.push(`ulica nad wodą (${x | 0},${y | 0})`); break; }
    // 3b. pod mostami woda (szczelina)
    for (const mo of m.mosty) { const x = (mo.x1 + mo.x2 + 1) / 2 * T, y = (mo.y + 0.5) * T + UL_SZER / 2 + 10; if (_pomW.isPointInPath(LAD, x, y)) B.push(`pod mostem (${mo.x1},${mo.y}) ląd zamiast wody`); }
    // 4. skały tła: w wodzie, z dala od ulicy
    for (const s of SKALY_TLA) { if (!wWodzieXY(s.x, s.y)) B.push(`skała tła na lądzie (${s.x | 0},${s.y | 0})`); if (naUlicy(s.x, s.y, s.rx)) B.push(`skała tła przy ulicy (${s.x | 0},${s.y | 0})`); }
    // 5. ramka: piksele sylwetek nie na ulicy, polach ani dekoracjach
    const cv = document.createElement('canvas'); cv.width = MAPA.szer; cv.height = MAPA.wys;
    const c = cv.getContext('2d'); rysujRamke(c, MAPA);
    const d = c.getImageData(0, 0, cv.width, cv.height).data;
    const chron = (x, y) => naUlicy(x, y, 6) || naPolu(x, y, 26) ||
      m.dekoracje.some(q => polaDeko(q).some(([tx, ty]) => x >= tx * T - 4 && x < (tx + 1) * T + 4 && y >= ty * T - 4 && y < (ty + 1) * T + 4));
    let kol = 0;
    for (let y = 0; y < cv.height; y += 4) for (let x = 0; x < cv.width; x += 4) if (d[(y * cv.width + x) * 4 + 3] > 40 && chron(x, y)) { if (kol++ < 5) B.push(`ramka zasłania coś przy (${x},${y})`); }
    return { B, dek: m.dekoracje.length, skaly: SKALY_TLA.length, ramka: (m.ramka || []).length };
  });
  console.log(`dekoracje: ${wynik.dek}, skały tła: ${wynik.skaly}, elementy ramki: ${wynik.ramka}`);
  const wsz = bledy.concat(wynik.B);
  console.log(wsz.length ? 'PROBLEMY:\n' + wsz.join('\n') : 'OK – układ poprawny');
  await b.close(); process.exit(wsz.length ? 1 : 0);
})();
