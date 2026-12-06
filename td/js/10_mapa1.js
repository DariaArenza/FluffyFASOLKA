// Mapa 1 – Rynek Muszli (40×24 pola: 2 ekrany w bok, ok. 2 w górę). Rozpiska: docs/td_biom1_miasto_syren.md.
// Współrzędne w polach: [x, y], x = 0…39 (od lewej), y = 0…23 (od góry).
// Trasa to odcinki prostych przez środki pól; rysowana i chodzona jako wygładzona krzywa (łagodne zakręty).

// Wąska wyspa wzdłuż łamanej (w polach): owale co ~1,3 pola, promień r – skała pod ulicą bez zbędnego lądu.
function wzdluz(pk, r) {
  const k = [];
  for (let i = 1; i < pk.length; i++) {
    const a = pk[i - 1], b = pk[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]), ile = Math.max(1, Math.round(d / 1.3));
    for (let j = i === 1 ? 0 : 1; j <= ile; j++) k.push([lerp(a[0], b[0], j / ile) + 0.5, lerp(a[1], b[1], j / ile) + 0.5, r * 1.12, r]);
  }
  return k;
}

const MAPA1 = {
  nazwa: 'Rynek Muszli', numer: 1, W: 40, H: 24, fale: 8,
  tlo: 'img/tlo_syreny_1.webp',
  // trasa jak na wzorze (docs/ref_miasto_syren/mapa_wzor_wyspy.webp): brama w lewym dole, złota ulica wężem w górę
  // do pałacu w prawym górnym rogu; rozwidlenie w środku: krótka górą, długa dołem przez dwa mosty
  odcinki: {
    wejscie: [[0, 19], [6, 19], [6, 14], [13, 14]],
    krotka:  [[13, 14], [13, 8], [21, 8], [21, 6], [27, 6]],
    dluga:   [[13, 14], [17, 14], [17, 19], [27, 19], [27, 6]],
    koniec:  [[27, 6], [35, 6]]
  },
  zwrotnice: [{ x: 13, y: 14, po: 'wejscie', odnogi: ['krotka', 'dluga'], stan: 0 }],
  start: [0, 19],          // wejście wrogów (brama z muszlą w lewym dole)
  skarbiec: [35, 6],       // Perłowy Skarbiec – drzwi pałacu
  // mosty nad szczelinami między wyspami (środek mostu = środek szczeliny)
  mosty: [{ x1: 14, x2: 15, y: 14 }, { x1: 21, x2: 22, y: 19 }],
  pola: [[4, 16], [8, 17], [3, 21], [9, 12], [11, 9], [15, 11], [18, 6], [24, 4], [23, 8], [19, 16],
         [24, 17], [29, 15], [31, 8], [29, 4]],
  // Wyspy skalne (punkt 12 rozpiski): każda to suma owali [środek x, środek y, promień x, promień y] w polach,
  // h – wysokość urwiska w px. Rysowane od tyłu (wyżej na mapie) do przodu, więc wyglądają schodkowo.
  wyspy: [
    // pod ulicą: wąskie pasy skały wzdłuż trasy (wzdluz) i wypustki pod perłowe pola – między nimi otwarta woda
    { n: 'brama', h: 56, k: [...wzdluz([[-0.6, 19], [6, 19], [6, 14], [11, 14]], 1.05),
      [1.8, 19.1, 2.2, 1.4], [4.3, 16.3, 1.2, 0.95], [3.4, 21.3, 1.3, 1.0], [8.2, 17.3, 1.3, 1.0], [7, 12.7, 1.4, 0.9]] },
    { n: 'srodekLewo', h: 48, k: [...wzdluz([[10.5, 14], [13, 14], [13, 8], [15.5, 8]], 1.05), [10.2, 12.5, 1.3, 1.0], [11.4, 9.3, 1.2, 0.95]] },
    { n: 'gornaUlica', h: 44, k: [...wzdluz([[15.5, 8], [21, 8], [21, 6], [28, 6]], 1.05),
      [15.2, 6.7, 1.9, 0.95], [18.4, 6.3, 1.2, 0.9], [23.2, 8.3, 1.2, 0.95], [24.3, 4.5, 1.2, 0.95]] },
    { n: 'srodekDol', h: 50, k: [...wzdluz([[16.2, 14], [17, 14], [17, 19], [19.6, 19]], 1.05), [19.1, 16.3, 1.3, 1.0], [22, 17.6, 2.4, 1.0]] },
    { n: 'prawa', h: 52, k: [...wzdluz([[23.3, 19], [27, 19], [27, 6.5]], 1.05), [24.6, 16.4, 1.5, 1.5], [28.9, 15.1, 1.3, 1.05], [28.7, 10.7, 1.2, 0.9], [28.8, 13.35, 1.2, 0.85]] },
    { n: 'palac', h: 48, k: [[35.6, 4.3, 4.7, 3.0], [31.5, 6.2, 3, 1.3], [31.2, 7.9, 1.8, 1.1], [29.2, 4.3, 1.6, 1.05]] },
    // pod budynkami – budynek na środku swojej wyspy, wyspa niewiele większa niż on (wąski pas z przodu i z tyłu);
    // dekoracje jednej wyspy stoją w jednym rzędzie, więc wyspa jest niska (środek owalu tuż nad podstawą budynków)
    { n: 'szklarnia', h: 52, k: [[3, 5.5, 2.8, 1.15], [7.3, 5.55, 3.1, 1.15]] },
    { n: 'latarnia', h: 50, k: [[3.8, 10.55, 3.6, 1.15]] },
    { n: 'koral', h: 40, k: [[8.5, 10.6, 1.1, 0.8]] },
    { n: 'akwedukt', h: 44, k: [[15.9, 4.5, 2.9, 1.1]] },
    { n: 'pawilonGora', h: 44, k: [[20.9, 3.55, 2.8, 1.15]] },
    { n: 'fontanna', h: 46, k: [[19.6, 12.5, 2.5, 1.15], [23.8, 12.55, 3.0, 1.15]] },
    { n: 'poleFontanna', h: 40, k: [[15.6, 11.4, 1.3, 1.0]] },
    { n: 'obserwatorium', h: 50, k: [[30.6, 11.6, 2.6, 1.1], [35.3, 11.55, 3.2, 1.15]] },
    { n: 'pawilonDol', h: 48, k: [[12.3, 19.5, 3.2, 1.15]] },
    { n: 'rotunda', h: 48, k: [[32.5, 19.55, 3.2, 1.15]] },
    { n: 'wodospad', h: 52, k: [[37, 17.5, 2.4, 1.15]] }
  ],
  // wodospady: [x, y na wierzchu wyspy (szukamy krawędzi w dół), szerokość px] – spadają z wysp do wody
  wodospady: [[9.3, 5, 16], [37.6, 6, 18], [38.6, 17, 16], [4.6, 10.5, 12]],
  // duże budynki jak na wzorze, każdy na swojej wyspie; drobne akcenty na brzegach wysp dokłada rysujAkcenty
  dekoracje: [
    // wyspa ze szklarnią
    ['drzewoKoral', 2, 5], ['szklarnia', 6, 5], ['koralDuzy', 8, 5],
    // wyspa z latarnią morską
    ['latarniaMorska', 3, 10], ['sztandar', 5, 10, 'trojzab'], ['koral', 1, 10], ['beczka', 2, 10], ['kosz', 6, 10],
    ['koral', 8, 10],
    // akwedukt i kaplica u góry
    ['luk', 16, 4], ['sztandar', 14, 4, 'trojzab'],
    ['kaplica', 21, 3], ['latarniaKula', 19, 3],
    // plac z fontanną i stragan
    ['lukBluszcz', 18, 12], ['fontanna', 21, 12], ['targ', 24, 12],
    // ruiny i obserwatorium
    ['ruiny', 29, 11], ['obserwatorium', 34, 11], ['schodySkalne', 31, 11], ['latarniaKula', 37, 11],
    // dół: świątynia, kramik, rotunda, posąg
    ['swiatynia', 12, 19], ['latarnia', 10, 19], ['kamienKoral', 14, 19],
    ['kramik', 21, 17], ['latarnia', 25, 15],
    // ożywienie długiej prostej ulicy po prawej (x = 27)
    ['latarnia', 28, 10], ['malzCokol', 28, 13],
    ['rotunda', 32, 19], ['latarniaKula', 30, 19], ['malzCokol', 34, 19],
    ['posagKamien', 37, 17, 'trojzab'], ['koralDuzy', 35, 17],
    // pałac i brama
    ['latarnia', 28, 3],
    ['krysztalD', 14, 6],
    // głazy z kryształami przy zakrętach ulicy (jak na wzorze)
    ['skalaKrysztaly', 15, 6], ['skalaKrysztaly', 6, 12]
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
  pomost: [3, 1], lodka: [2, 1],
  // wzór wysp (28_wzor_wysp.js)
  drzewoKoral: [4, 4], ruiny: [2, 2], kramik: [4, 3], obserwatorium: [3, 4], schodySkalne: [2, 2], glaz: [1, 1], krysztalD: [1, 1],
  // głębia (29_glebia_wysp.js)
  skalaKrysztaly: [2, 1] };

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
