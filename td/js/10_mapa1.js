// Mapa 1 – Rynek Muszli (40×24 pola: 2 ekrany w bok, ok. 2 w górę). Rozpiska: docs/td_biom1_miasto_syren.md.
// Współrzędne w polach: [x, y], x = 0…39 (od lewej), y = 0…23 (od góry).
// Trasa to odcinki prostych przez środki pól; rysowana i chodzona jako wygładzona krzywa (łagodne zakręty).

// „Krople” wyspy wzdłuż prostej (pas lądu pod ulicą): od x0 do x1 na wysokości y, co ok. 1,5 pola.
// Bez losowania – każdy pas wyliczony z tych samych liczb (punkt 13, K1).
function pasKropli(x0, x1, y, ry, pion) {
  const w = [], n = Math.max(1, Math.round(Math.abs(x1 - x0) / 1.5)), d = (x1 - x0) / n;
  for (let i = 0; i <= n; i++) w.push(pion ? [y, x0 + i * d, ry, 1.3] : [x0 + i * d, y, 1.3, ry]);
  return w;
}

const ODC_ROZ = [16, -6, -4], ODC_BLEKIT = [-12, 4, 12];   // odcienie małych wysp (przesunięcie RGB)

const MAPA1 = {
  nazwa: 'Rynek Muszli', numer: 1, W: 40, H: 24, fale: 8,
  tlo: 'img/tlo_podwodne_ruiny.webp',   // 6.12.2026: nowe tło od użytkowniczki (ruiny pod wodą)
  // Punkt 13, K1 (szkic docs/td_mapa1_k1_szkic.png): trasa wężem przez całą mapę – dołem w prawo, środkiem w lewo,
  // górą w prawo do pałacu. Zwrotnica tuż przed placem z fontanną: krótka pod fontanną, długa pętlą wokół niej.
  odcinki: {
    wejscie: [[0, 19], [35, 19], [35, 13], [4, 13], [4, 7], [18, 7]],
    krotka:  [[18, 7], [29, 7]],
    dluga:   [[18, 7], [18, 3], [29, 3], [29, 7]],
    koniec:  [[29, 7], [36, 7]]
  },
  zwrotnice: [{ x: 18, y: 7, po: 'wejscie', odnogi: ['krotka', 'dluga'], stan: 0 }],
  start: [0, 19],          // wejście wrogów (brama z muszlą w lewym dole)
  skarbiec: [36, 7],       // Perłowy Skarbiec – drzwi pałacu
  // mosty nad kanałami, które dzielą pasy lądu (środek mostu = środek kanału)
  // Trzy mosty dłuższe (dół x=29–32, środek x=6–9, góra x=10–12) – rytm krótkich i długich przepraw (uwaga z 6.12.2026).
  mosty: [{ x1: 10, x2: 11, y: 19 }, { x1: 17, x2: 18, y: 19 }, { x1: 29, x2: 32, y: 19 },
          { x1: 6, x2: 9, y: 13 }, { x1: 21, x2: 22, y: 13 }, { x1: 31, x2: 32, y: 13 }, { x1: 10, x2: 12, y: 7 }],
  // pola: w szczelinach między przejściami (strzelają w obie strony), przy zakrętach i przy placu
  pola: [[7, 16], [14, 16], [20, 16], [31, 16], [8, 10], [18, 10], [24, 10], [33, 10],
         [6, 21], [38, 20], [14, 5], [20, 5], [27, 5], [23, 1]],
  // Ląd = pasy wzdłuż trasy + podesty pól (K1). k = krople [x, y, rx, ry] w polach (środek pola = x + 0,5).
  wyspy: [
    // Ogród: szklarnia, drzewo koralowe, akwedukt i kaplica (górny lewy róg, nad szczeliną)
    { n: 'ogrod', h: 24, k: [...pasKropli(-0.5, 16, 2.5, 1.6), [10.5, 4.3, 2.2, 1.0]] },   // wysunięcie pod akwedukt
    // Pasy lądu podzielone kanałami (mosty) na wyspy różnej długości – ląd „czasem się kończy” (uwaga z 6.12.2026).
    // Dół (y=19): kanały na x = 11, 18, 29–32 (długi most).
    { n: 'zachod', h: 26, k: [...pasKropli(-1, 8.8, 19.5, 1.5), [6.5, 21.2, 1.2, 1.0]] },
    { n: 'zachod', h: 24, odc: [-16, 10, 4], k: [...pasKropli(13.2, 15.8, 19.5, 1.5)] },
    { n: 'wschod', h: 26, k: [...pasKropli(20.2, 27.8, 19.5, 1.5), [25.3, 17.4, 3.6, 1.0]] },
    // Wschód: koniec dołu, prawy zakręt (latarnia), koniec środkowego pasu (obserwatorium)
    { n: 'wschod', h: 26, k: [...pasKropli(34.2, 36, 19.5, 1.5), ...pasKropli(19.5, 13.5, 35.5, 1.5, 1), ...pasKropli(34.2, 37, 13.5, 1.5),
      [38.6, 17.3, 1.9, 1.3], [38.6, 20.2, 1.4, 1.2], [38.4, 11.8, 2.3, 1.2]] },
    // Środek (y=13): kanały na x = 6–9 (długi most), 22, 32.
    { n: 'wschod', h: 24, k: [...pasKropli(24.2, 29.8, 13.5, 1.5), [29.4, 11.4, 2.0, 1.0]] },
    { n: 'srodek', h: 24, k: [...pasKropli(11.2, 19.8, 13.5, 1.5), [12.5, 11.4, 3.0, 1.0]] },
    // Lewy zakręt: koniec środkowego pasu, świątynia, początek górnego pasu (kanał na x = 10–12)
    { n: 'gora', h: 24, k: [...pasKropli(1.6, 4.8, 13.5, 1.5), ...pasKropli(13.5, 7.5, 4.5, 1.5, 1), [1.2, 11.2, 1.8, 1.2],
      ...pasKropli(2.5, 8.7, 7.5, 1.5)] },
    // Góra: górny pas, pętla wokół fontanny i pałac
    { n: 'gora', h: 24, k: [...pasKropli(14.2, 30, 7.5, 1.5), ...pasKropli(7.5, 3.5, 18.5, 1.5, 1), ...pasKropli(7.5, 3.5, 29.5, 1.5, 1),
      ...pasKropli(18.5, 29.5, 3.5, 1.5), [24, 5.6, 4.2, 1.6], [23.5, 1.8, 1.2, 1.0], [14.5, 5.8, 1.2, 1.0],
      [35, 4.5, 5.5, 3.2], [33.5, 7.5, 3.5, 1.5]] },
    // podesty pól w szczelinach (osobne kamienie między pasami). Małe wyspy delikatnie różnią się odcieniem
    // (odc = przesunięcie RGB): szachownica różowawy / niebieskawy fiolet – rząd y=16 zaczyna różem, y=10 błękitem.
    ...[[7, 16], [14, 16], [20, 16], [31, 16], [8, 10], [18, 10], [24, 10], [33, 10]]
      .map(([x, y], i) => ({ n: 'podest', h: 20, odc: (i + (y === 10 ? 1 : 0)) % 2 ? ODC_BLEKIT : ODC_ROZ,
        k: [[x + 0.5, y + 0.55, 1.05, 0.95]] }))
  ],
  // wodospady: [x, y na wierzchu wyspy (szukamy krawędzi w dół), szerokość px] – spadają z wysp do wody
  wodospady: [[8.5, 3, 14], [26, 20, 16]],   // K3: tylko do otwartej wody (pod ogrodem i z przodu)
  // K2: budynki (większe – SKALA_DEKO) jako sceny: budynek + rama po bokach. Każda ozdoba ma swoje miejsce – bez losowania.
  dekoracje: [
    // ogród u góry, schodkowo (nie w jednej linii): drzewo, szklarnia cofnięta, akwedukt wysunięty, kaplica pośrodku
    ['drzewoKoral', 0, 3], ['szklarnia', 6, 2], ['luk', 10, 4], ['kaplica', 14, 3],
    // lewy zakręt: świątynia częściowo za krawędzią
    ['swiatynia', 1, 11],
    // stragan nad szczeliną: beczka i kosz po bokach
    ['targ', 12, 11], ['beczka', 10, 11], ['kosz', 15, 11],
    // ruiny z kamieniem koralowym
    ['ruiny', 29, 11], ['kamienKoral', 27, 11],
    // rotunda nad dolnym pasem: małż na cokole i waza po bokach
    ['rotunda', 25, 17], ['malzCokol', 22, 17], ['waza', 28, 17],
    // prawy zakręt: obserwatorium, latarnia morska z kamieniem koralowym
    ['obserwatorium', 38, 11],
    ['latarniaMorska', 38, 17], ['kamienKoral', 36, 17],
    // plac w pętli zwrotnicy (ramą są dwa perłowe pola)
    ['fontanna', 23, 6],
    // latarnie tylko parami przy mostach (rytm trasy)
    ['latarnia', 9, 18], ['latarnia', 12, 18], ['latarnia', 20, 12], ['latarnia', 23, 12]
  ],
  // K3: kępy ozdób na brzegach – ustalone miejsca [x, y ziemi] w polach i rodzaj (26_wyspy.js, rysujKepy).
  // Kompozycja: każdy most ma parę kęp na przednim brzegu, symetrycznie po obu stronach (ten sam rodzaj);
  // (tam, gdzie z przodu stoi budynek, para przechodzi na tylny brzeg albo jej nie ma – most ma latarnie). Między mostami pojedyncze kępy co ok. 4–5 pól.
  kepy: [
    // dolny pas (przód mapy): pary przy mostach x=11, 18, 29–32
    [4.2, 20.9, 'muszle'], [9.3, 20.6, 'korale'], [12.7, 20.6, 'korale'], [16.2, 20.6, 'muszle'], [19.8, 20.6, 'muszle'],
    [23, 20.8, 'korale'], [28.2, 20.6, 'krysztaly'], [33.8, 20.6, 'krysztaly'], [36.8, 19.9, 'korale'],
    [14.5, 18.6, 'muszle'],
    // środkowy pas: para przy moście x=6–9, przy x=22 latarnie
    [5.1, 14.7, 'krysztaly'], [10.9, 14.7, 'krysztaly'], [15.2, 14.7, 'korale'],
    [28.5, 14.7, 'korale'], [5.1, 12.4, 'korale'], [17.5, 12.4, 'korale'],
    // górny pas: para przy moście x=10–12 na tylnym brzegu (przód zajmuje stragan)
    [6, 8.7, 'muszle'], [17.8, 8.7, 'muszle'], [21.5, 8.7, 'krysztaly'],
    [27, 8.7, 'muszle'], [31.6, 8.8, 'korale'], [9, 6.4, 'krysztaly'], [14.2, 6.4, 'krysztaly'],
    // za pętlą, symetrycznie wokół pola; przy pałacu
    [20.5, 2.2, 'korale'], [26.5, 2.2, 'korale'], [31.4, 6.2, 'krysztaly']
  ],
  wieze: ['harpun', 'armatka', 'harfa'],   // wieże dostępne na tej mapie (rozpiska, punkt 7)
  fasolka: [34.2, 6.75]    // Fasolka przy schodach pałacu – miejsce stóp w polach (może być ułamek)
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

// K2: budynki większe (punkty orientacyjne) – skala rysunku; pola zajęte liczone z powiększonego rozmiaru
const SKALA_DEKO = { drzewoKoral: 1.2, szklarnia: 1.3, luk: 1.25, kaplica: 1.25, swiatynia: 1.4, targ: 1.35, ruiny: 1.45,
  rotunda: 1.4, obserwatorium: 1.25, latarniaMorska: 1.3, fontanna: 1.5 };
function skalaDeko(d) { return SKALA_DEKO[d[0]] || 1; }
function rozmiarDeko(d) {
  const r = DEKO_ROZMIAR[d[0]], s = skalaDeko(d); if (!r) return r;
  return s === 1 ? r : [Math.max(1, Math.round(r[0] * s)), Math.max(1, Math.round(r[1] * s))];
}
// punkt zaczepienia rysunku (środek podstawy) w px – liczony z rozmiaru bez skali, żeby budynek nie skakał
function kotwicaDeko(d) { const r = DEKO_ROZMIAR[d[0]]; return [(d[1] + 0.5 + (r[0] % 2 ? 0 : 0.5)) * T, (d[2] + 1) * T - 4]; }

function polaDeko(d) { // lista pól zajętych przez dekorację
  const r = rozmiarDeko(d), x0 = d[1] - Math.floor((r[0] - 1) / 2), w = [];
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
