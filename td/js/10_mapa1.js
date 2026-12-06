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
  mosty: [{ x1: 19, x2: 24, y: 20 }, { x1: 16, x2: 21, y: 11 }, { x1: 24, x2: 28, y: 2 }],
  pola: [[5, 17], [5, 22], [13, 18], [14, 13], [21, 17], [23, 13], [28, 16], [15, 22], [9, 8], [17, 9],
         [26, 9], [16, 3], [26, 4], [33, 9]],
  // dodatkowe płaskowyże: [x, y, promień x, promień y] w polach
  wyspy: [[35.5, 3, 5, 4.4], [3, 3, 2.8, 2.2], [35.5, 15.5, 3.8, 5], [4, 11, 2.4, 2]],
  // wodospady: [x, y od którego szukamy krawędzi w dół, szerokość px]
  wodospady: [[5.2, 10, 16], [14.5, 14, 14], [35.7, 17.5, 18], [16, 7.5, 14], [38.6, 7, 14]],
  dekoracje: [
    ['altana', 3, 4], ['dom', 8, 3], ['targ', 5, 7], ['koralDuzy', 1, 6], ['latarnia', 11, 9], ['sztandar', 10, 5, 'muszla'],
    ['kelp', 1, 12], ['malz', 3, 10], ['koral', 6, 11], ['rozgwiazda', 4, 13], ['posag', 7, 13, 1], ['waza', 9, 13], ['fontanna', 5, 16], ['posag', 2, 18, 2],
    ['koral', 1, 22], ['koralDuzy', 8, 23], ['skrzynia', 3, 21],
    ['latarnia', 11, 18], ['koral', 15, 17], ['latarniaW', 20, 19], ['cokolMuszla', 28, 19], ['cokolMuszla', 24, 22],
    ['beczka', 11, 13], ['koral', 19, 13], ['kosz', 17, 13], ['cokolPerla', 16, 13], ['waza', 21, 13],
    ['targ', 23, 17], ['rozgwiazda', 19, 18],
    ['dom', 12, 23], ['koral', 16, 23], ['kelp', 26, 23],
    ['targ', 19, 9], ['latarnia', 14, 9], ['koral', 23, 9], ['waza', 25, 9], ['latarniaW', 8, 8],
    ['dom', 19, 3], ['koral', 14, 1], ['sztandar', 13, 4, 'trojzab'],
    ['koral', 24, 4], ['rozgwiazda', 28, 4],
    ['malz', 38, 9], ['latarnia', 31, 9],
    ['altana', 36, 14], ['altana', 32, 18], ['targ', 37, 19], ['koralDuzy', 38, 12], ['koral', 30, 13], ['sztandar', 34, 12, 'muszla'], ['cokolPerla', 29, 12],
    ['luk', 30, 22], ['kelp', 34, 23], ['koral', 38, 23], ['rozgwiazda', 36, 21], ['kosz', 28, 12],
    ['latarnia', 27, 18], ['beczka', 33, 21], ['latarniaW', 37, 22], ['waza', 0, 9],
    ['bramaPerel', 18, 23], ['lukBluszcz', 27, 15], ['posagKamien', 0, 17, 'perla'], ['posagKamien', 38, 16, 'trojzab'],
    ['latarniaWys', 14, 21], ['girlanda', 28, 9], ['latarniaKula', 3, 9], ['latarniaKula', 32, 23],
    ['malzCokol', 10, 17], ['malzCokol', 24, 13], ['donica', 19, 16], ['donica', 6, 22],
    ['kamienKoral', 3, 19], ['kamienKoral', 30, 23], ['kamienKoral', 22, 8], ['slupekPerla', 10, 19], ['slupekPerla', 16, 19]
  ],
  wieze: ['harpun', 'armatka', 'harfa'],   // wieże dostępne na tej mapie (rozpiska, punkt 7)
  fasolka: [33.2, 5.75]    // Fasolka przy schodach pałacu – miejsce stóp w polach (może być ułamek)
};

// widoczny rozmiar dekoracji w polach [szerokość, wysokość] – stoi na dolnym środkowym polu
const DEKO_ROZMIAR = { altana: [3, 5], dom: [3, 4], targ: [3, 3], latarnia: [1, 3], koral: [1, 1], koralDuzy: [2, 2],
  kelp: [1, 2], malz: [2, 1], rozgwiazda: [1, 1], sztandar: [1, 3], beczka: [1, 1], kosz: [1, 1], luk: [3, 4],
  posag: [2, 3], skrzynia: [1, 1], latarniaW: [1, 3], fontanna: [3, 3], cokolMuszla: [1, 2], cokolPerla: [1, 2], waza: [1, 2],
  bramaPerel: [3, 3], lukBluszcz: [2, 3], posagKamien: [2, 3], latarniaWys: [2, 3], girlanda: [3, 3], latarniaKula: [1, 3],
  malzCokol: [1, 2], donica: [2, 1], kamienKoral: [1, 1], slupekPerla: [1, 1] };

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
