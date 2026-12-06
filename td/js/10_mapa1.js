// Mapa 1 – Rynek Muszli (40×24 pola: 2 ekrany w bok, ok. 2 w górę). Rozpiska: docs/td_biom1_miasto_syren.md.
// Współrzędne w polach: [x, y], x = 0…39 (od lewej), y = 0…23 (od góry).
// Trasa to odcinki prostych przez środki pól; rysowana i chodzona jako wygładzona krzywa (łagodne zakręty).

const MAPA1 = {
  nazwa: 'Rynek Muszli', numer: 1, W: 40, H: 24, fale: 8,
  tlo: 'img/tlo_syreny_1.webp',
  odcinki: {
    wejscie: [[0, 20], [9, 20], [9, 15], [17, 15], [17, 20], [26, 20], [26, 11], [12, 11], [12, 6], [22, 6]],
    krotka:  [[22, 6], [30, 6]],
    dluga:   [[22, 6], [22, 2], [30, 2], [30, 6]],
    koniec:  [[30, 6], [35, 6]]
  },
  zwrotnice: [{ x: 22, y: 6, po: 'wejscie', odnogi: ['krotka', 'dluga'], stan: 0 }],
  start: [0, 20],          // wejście wrogów (brama z lewej)
  skarbiec: [35, 6],       // Perłowy Skarbiec – drzwi pałacu
  // mosty nad kanałami (środek mostu = środek kanału)
  mosty: [{ x1: 18, x2: 21, y: 20 }, { x1: 18, x2: 21, y: 11 }],
  pola: [[5, 17], [5, 22], [13, 18], [14, 13], [21, 17], [23, 13], [28, 16], [15, 22], [9, 8], [17, 9],
         [26, 9], [16, 3], [26, 4], [33, 9]],
  // Dno miasta jest zwarte; woda tylko w kanałach wciętych od brzegu mapy i w pasie wody u góry (pokazują głębię).
  // kanał: brzeg mapy, środek kanału wzdłuż brzegu (pola), koniec (środek zaokrąglonego końca, pola), szerokość (pola)
  kanaly: [{ brzeg: 'dol', os: 20, koniec: 8.3, sz: 1.6 },
           { brzeg: 'lewo', os: 10.3, koniec: 10.4, sz: 1.8 }, { brzeg: 'prawo', os: 16.4, koniec: 30, sz: 1.8 }],
  pasWody: { x0: 9, x1: 31.5, y: 1.2 },   // zatoka u góry mapy: przystań, łódka, tło widać przez wodę
  // tarasy – wyższe poziomy miasta z murem: [x0, y0, x1, y1] w polach, motyw (wzór nawierzchni, kolor), schody w dół do ulicy (x)
  tarasy: [
    { r: [-1, -1, 8.6, 9.2], motyw: 'plac', nazwa: 'Plac Fontanny' },
    { r: [-1, 11.3, 8, 19], motyw: 'ogrod', nazwa: 'Ogród Koralowy', schody: [3.5] },
    { r: [10.25, 16.4, 16.8, 25], motyw: 'kaplica', nazwa: 'Kaplica Muszli' },
    { r: [-1, 21.4, 8.8, 25], motyw: 'brama', nazwa: 'Podwórze przy Bramie' },
    { r: [21.05, 12.35, 25.7, 19.6], motyw: 'targ', nazwa: 'Uliczka Targowa', schody: [22.6] },
    { r: [13.25, 12.35, 18.9, 14.75], motyw: 'skwer', nazwa: 'Skwer z Sadzawką', schody: [15.6] },
    { r: [21.05, 7.35, 25.65, 10.7], motyw: 'szklarnia', nazwa: 'Szklarnia', schody: [21.9] },
    { r: [13.4, 1.4, 21.7, 5.75], motyw: 'przystan', nazwa: 'Przystań z Latarnią', schody: [18.3] },
    { r: [27.4, 7.35, 41, 15.3], motyw: 'swiatynia', nazwa: 'Świątynia Syren' },
    { r: [27.4, 17.6, 41, 25], motyw: 'ogrodRzezb', nazwa: 'Ogród Posągów' },
    { r: [31.3, -1, 41, 5.75], motyw: 'palac', nazwa: 'Taras Pałacu' }
  ],
  // wodospady: [x, y od którego szukamy krawędzi w dół, szerokość px] – spadają z tarasów do kanałów
  wodospady: [[6.6, 9, 16], [34.6, 15, 18], [20, 7.2, 18]],
  // dekoracje układane ręcznie, po motywie tarasu; drobnica losowa tylko na dnie i w małej ilości
  dekoracje: [
    // Plac Fontanny
    ['swiatynia', 1, 3], ['domek', 4, 2], ['kamienica', 7, 3], ['fontanna', 4, 6], ['latarniaKula', 0, 7],
    ['latarniaKula', 7, 7], ['lawka', 1, 8], ['lawka', 5, 8],
    // Ogród Koralowy
    ['posag', 1, 14, 2], ['kaskada', 5, 14], ['koralDuzy', 7, 13], ['lukBluszcz', 1, 18], ['kamienKoral', 4, 17],
    ['koral', 7, 16], ['kelp', 7, 18], ['misa', 3, 18], ['rozgwiazda', 0, 16],
    // Kaplica Muszli
    ['kaplica', 15, 20], ['domek', 11, 23], ['latarniaKula', 11, 19], ['malzCokol', 13, 23], ['koral', 16, 23],
    // Podwórze przy Bramie
    ['donica', 0, 23], ['beczka', 3, 23], ['skrzynia', 4, 23], ['malzCokol', 6, 23], ['lawka', 7, 23],
    // Uliczka Targowa
    ['targ', 24, 16], ['kamienica', 24, 19], ['szyld', 22, 19], ['beczka', 21, 19], ['kosz', 25, 13],
    ['sztandar', 21, 15, 'muszla'], ['skrzynia', 22, 14],
    // Skwer z Sadzawką
    ['sadzawka', 16, 14], ['cokolPerla', 18, 14], ['misa', 15, 14], ['kamienKoral', 13, 14],
    // Szklarnia
    ['szklarnia', 24, 10], ['donica', 21, 10], ['koral', 22, 8],
    // Przystań z Latarnią
    ['latarniaMorska', 14, 5], ['pomost', 19, 1], ['lodka', 16, 0], ['skrzynia', 19, 5], ['beczka', 20, 5], ['kosz', 21, 4],
    ['latarnia', 18, 4],
    // Świątynia Syren
    ['galeria', 30, 11], ['swiatyniaSyren', 37, 11], ['sztandar', 35, 10, 'trojzab'], ['latarniaKula', 31, 14],
    ['bramaMuszli', 34, 14], ['kaskada', 38, 14], ['lawka', 28, 13],
    // Ogród Posągów
    ['rotunda', 30, 20], ['altana', 33, 22], ['luk', 36, 21], ['posagKamien', 38, 23, 'trojzab'], ['koralDuzy', 29, 23],
    ['latarnia', 31, 23], ['kelp', 39, 19],
    // dno: ulice i zaułki
    ['latarnia', 11, 4], ['koralDuzy', 22, 23], ['kamienKoral', 25, 22], ['kelp', 18, 23], ['latarniaW', 10, 9],
    ['sadzawka', 24, 5], ['koral', 28, 5]
  ],
  wieze: ['harpun', 'armatka', 'harfa'],   // wieże dostępne na tej mapie (rozpiska, punkt 7)
  fasolka: [33.2, 5.75]    // Fasolka przy schodach pałacu – miejsce stóp w polach (może być ułamek)
};

// widoczny rozmiar dekoracji w polach [szerokość, wysokość] – stoi na dolnym środkowym polu
const DEKO_ROZMIAR = { altana: [3, 5], dom: [3, 4], targ: [3, 3], latarnia: [1, 3], koral: [1, 1], koralDuzy: [2, 2],
  kelp: [1, 2], malz: [2, 1], rozgwiazda: [1, 1], sztandar: [1, 3], beczka: [1, 1], kosz: [1, 1], luk: [3, 4],
  posag: [2, 3], skrzynia: [1, 1], latarniaW: [1, 3], fontanna: [3, 3], cokolMuszla: [1, 2], cokolPerla: [1, 2], waza: [1, 2],
  bramaPerel: [3, 3], lukBluszcz: [2, 3], posagKamien: [2, 3], latarniaWys: [2, 3], girlanda: [3, 3], latarniaKula: [1, 3],
  malzCokol: [1, 2], donica: [2, 1], kamienKoral: [1, 1], slupekPerla: [1, 1],
  // budynki i ozdoby wysp (27_budynki_wysp.js)
  swiatynia: [3, 4], swiatyniaSyren: [3, 4], galeria: [4, 4], kaplica: [3, 4], domek: [2, 3], kamienica: [3, 3], szklarnia: [3, 3], sadzawka: [2, 1],
  latarniaMorska: [2, 5], rotunda: [3, 3], kaskada: [3, 3], bramaMuszli: [4, 3], szyld: [1, 3], lawka: [2, 1], misa: [1, 2],
  pomost: [3, 1], lodka: [2, 1] };

function polaDeko(d) { // lista pól zajętych przez dekorację
  const r = DEKO_ROZMIAR[d[0]], x0 = d[1] - Math.floor((r[0] - 1) / 2), w = [];
  for (let x = x0; x < x0 + r[0]; x++) for (let y = d[2] - r[1] + 1; y <= d[2]; y++) w.push([x, y]);
  return w;
}

// Wygładzona łamana: zakręty zamienione na łuki (promień do R), próbki co ~4 px.
function wygladz(pk, R) {
  const p = pk.map(q => [(q[0] + 0.5) * T, (q[1] + 0.5) * T]), wy = [p[0]];
  for (let i = 1; i < p.length; i++) {
    const a = p[i - 1], b = p[i];
    if (i < p.length - 1) {
      const c = p[i + 1], l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]);
      const r = Math.min(R, l1 / 2, l2 / 2);
      const s = [b[0] - (b[0] - a[0]) / l1 * r, b[1] - (b[1] - a[1]) / l1 * r];
      const e = [b[0] + (c[0] - b[0]) / l2 * r, b[1] + (c[1] - b[1]) / l2 * r];
      wy.push(s);
      for (let k = 1; k <= 10; k++) { const t = k / 10, u = 1 - t; wy.push([u * u * s[0] + 2 * u * t * b[0] + t * t * e[0], u * u * s[1] + 2 * u * t * b[1] + t * t * e[1]]); }
    } else wy.push(b);
  }
  // równe próbki co 4 px
  const r = [wy[0]];
  let zap = 0;
  for (let i = 1; i < wy.length; i++) {
    let a = wy[i - 1]; const b = wy[i]; let d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    while (zap + d >= 4) { const t = (4 - zap) / d; a = [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]; r.push(a); d = Math.hypot(b[0] - a[0], b[1] - a[1]); zap = 0; }
    zap += d;
  }
  r.push(wy[wy.length - 1]);
  return r;
}

// Buduje z danych mapy: siatkę pól, krzywe trasy w pikselach i ich długości.
// siatka: 0 woda/wolne, 1 ulica, 2 perłowe pole, 3 dekoracja
function zbudujMape(m) {
  const S = [];
  for (let y = 0; y < m.H; y++) S.push(new Array(m.W).fill(0));
  const odc = {};
  for (const k in m.odcinki) {
    const pk = m.odcinki[k];
    for (let i = 1; i < pk.length; i++) {
      const a = pk[i - 1], b = pk[i], dx = Math.sign(b[0] - a[0]), dy = Math.sign(b[1] - a[1]);
      let x = a[0], y = a[1]; S[y][x] = 1;
      while (x !== b[0] || y !== b[1]) { x += dx; y += dy; S[y][x] = 1; }
    }
    const px = wygladz(pk, 46), dlug = [0];
    for (let i = 1; i < px.length; i++) dlug.push(dlug[i - 1] + Math.hypot(px[i][0] - px[i - 1][0], px[i][1] - px[i - 1][1]));
    odc[k] = { pola: pk, px, dlug, dl: dlug[dlug.length - 1] };
  }
  for (const p of m.pola) S[p[1]][p[0]] = 2;
  for (const d of m.dekoracje) for (const [x, y] of polaDeko(d)) if (x >= 0 && x < m.W && y >= 0 && y < m.H && !S[y][x]) S[y][x] = 3;
  return { dane: m, siatka: S, odc, szer: m.W * T, wys: m.H * T };
}

// Pełna trasa wroga przy obecnym ustawieniu zwrotnic (lista nazw odcinków).
function aktualnaTrasa(M) {
  const t = ['wejscie'];
  for (const z of M.dane.zwrotnice) if (z.po === 'wejscie') t.push(z.odnogi[z.stan]);
  t.push('koniec');
  return t;
}

// Punkt na trasie po przebyciu s px: [x, y, kierunek x, kierunek y] albo null za końcem.
function punktNaTrasie(M, trasa, s) {
  for (const k of trasa) {
    const o = M.odc[k];
    if (s <= o.dl) {
      let lo = 1, hi = o.dlug.length - 1;
      while (lo < hi) { const mid = (lo + hi) >> 1; if (o.dlug[mid] < s) lo = mid + 1; else hi = mid; }
      const i = lo, a = o.px[i - 1], b = o.px[i], t = (s - o.dlug[i - 1]) / (o.dlug[i] - o.dlug[i - 1] || 1);
      return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), b[0] - a[0], b[1] - a[1]];
    }
    s -= o.dl;
  }
  return null;
}

function dlugoscTrasy(M, trasa) { return trasa.reduce((a, k) => a + M.odc[k].dl, 0); }
