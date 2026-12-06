// Mapa 1 – Rynek Muszli (60×16 pól). Rozpiska: docs/td_biom1_miasto_syren.md, punkt 6.
// Współrzędne w polach: [x, y], x = 0…59 (od lewej), y = 0…15 (od góry).
// Trasa to odcinki (łamane przez środki pól). Zwrotnica wybiera, którą odnogą idą wrogowie.

const MAPA1 = {
  nazwa: 'Rynek Muszli', numer: 1, W: 60, H: 16, fale: 8,
  tlo: 'img/tlo_syreny_1.webp',
  odcinki: {
    wejscie: [[0, 6], [8, 6], [8, 10], [19, 10], [19, 4], [30, 4], [30, 11], [43, 11]],
    krotka:  [[43, 11], [51, 11], [51, 8]],
    dluga:   [[43, 11], [43, 4], [51, 4], [51, 8]],
    koniec:  [[51, 8], [57, 8]]
  },
  // kolejność odcinków: po 'wejscie' zwrotnica wybiera odnogę, potem 'koniec'
  zwrotnice: [{ x: 43, y: 11, po: 'wejscie', odnogi: ['krotka', 'dluga'], stan: 0 }],
  start: [0, 6],          // wejście wrogów (morze po lewej)
  skarbiec: [57, 8],      // Perłowy Skarbiec – wejście do pałacu
  mosty: [{ x1: 11, x2: 17, y: 10 }, { x1: 34, x2: 40, y: 11 }],
  // perłowe pola pod wieże
  pola: [[4, 4], [4, 8], [11, 8], [14, 12], [16, 7], [22, 7], [25, 2], [27, 7], [33, 8], [36, 13],
         [38, 9], [40, 6], [47, 7], [47, 2], [47, 13], [53, 6]],
  // dekoracje: [rodzaj, x, y] – y to rząd, na którym stoi podstawa
  dekoracje: [
    ['dom', 2, 2], ['dom', 14, 3], ['dom', 36, 2], ['dom', 8, 15], ['dom', 24, 15], ['dom', 41, 15],
    ['targ', 12, 14], ['targ', 36, 8],
    ['latarnia', 7, 5], ['latarnia', 18, 9], ['latarnia', 31, 3], ['latarnia', 42, 10], ['latarnia', 50, 9],
    ['koral', 1, 9], ['koral', 3, 11], ['koral', 6, 13], ['koral', 16, 14], ['koral', 21, 13], ['koral', 26, 11],
    ['koral', 33, 14], ['koral', 45, 14], ['koral', 28, 1], ['koral', 40, 1], ['koral', 53, 1], ['koral', 10, 1],
    ['koral', 12, 6], ['koral', 34, 5], ['koral', 16, 4], ['koral', 20, 1], ['koral', 49, 6],
    ['kelp', 5, 15], ['kelp', 18, 2], ['kelp', 39, 3], ['kelp', 0, 3], ['kelp', 29, 14],
    ['muszla', 2, 12], ['muszla', 23, 5], ['muszla', 49, 10],
    ['sztandar', 10, 5], ['sztandar', 29, 9], ['sztandar', 52, 3],
    ['beczka', 13, 9], ['beczka', 38, 13], ['beczka', 24, 9],
    ['luk', 52, 15], ['skala', 0, 14], ['skala', 32, 15]
  ],
  fasolka: [54, 7]        // Fasolka-dowódczyni przy pałacu
};

// rozmiary dekoracji w polach (do sprawdzania, czy nie zasłaniają trasy): [szerokość, wysokość]
const DEKO_ROZMIAR = { dom: [3, 3], targ: [3, 2], latarnia: [1, 2], koral: [1, 1], kelp: [1, 2], muszla: [1, 1],
  sztandar: [1, 2], beczka: [1, 1], luk: [3, 3], skala: [2, 1] };

// Buduje z danych mapy: siatkę pól, łamane w pikselach i ich długości.
// siatka: 0 woda, 1 ulica, 2 perłowe pole, 3 dekoracja, 4 pałac
function zbudujMape(m) {
  const S = [];
  for (let y = 0; y < m.H; y++) { S.push(new Array(m.W).fill(0)); }
  const odc = {};
  for (const k in m.odcinki) {
    const pk = m.odcinki[k];
    const px = pk.map(p => [(p[0] + 0.5) * T, (p[1] + 0.5) * T]);
    let dl = 0; const dlug = [0];
    for (let i = 1; i < pk.length; i++) {
      const a = pk[i - 1], b = pk[i];
      const dx = Math.sign(b[0] - a[0]), dy = Math.sign(b[1] - a[1]);
      let x = a[0], y = a[1];
      S[y][x] = 1;
      while (x !== b[0] || y !== b[1]) { x += dx; y += dy; S[y][x] = 1; }
      dl += Math.hypot(px[i][0] - px[i - 1][0], px[i][1] - px[i - 1][1]); dlug.push(dl);
    }
    odc[k] = { pola: pk, px, dlug, dl };
  }
  for (let x = 55; x < m.W; x++) for (let y = 0; y < m.H; y++) if (!S[y][x]) S[y][x] = 4;
  for (const p of m.pola) S[p[1]][p[0]] = 2;
  for (const d of m.dekoracje) {
    const r = DEKO_ROZMIAR[d[0]], x0 = d[1] - Math.floor(r[0] / 2);
    for (let x = x0; x < x0 + r[0]; x++) for (let y = d[2] - r[1] + 1; y <= d[2]; y++)
      if (x >= 0 && x < m.W && y >= 0 && y < m.H && !S[y][x]) S[y][x] = 3;
  }
  return { dane: m, siatka: S, odc, szer: m.W * T, wys: m.H * T };
}

// Pełna trasa wroga przy obecnym ustawieniu zwrotnic (lista nazw odcinków).
function aktualnaTrasa(M) {
  const t = ['wejscie'];
  for (const z of M.dane.zwrotnice) if (z.po === 'wejscie') t.push(z.odnogi[z.stan]);
  t.push('koniec');
  return t;
}

// Punkt na trasie po przebyciu odległości s (px). Zwraca [x, y] albo null, gdy za końcem.
function punktNaTrasie(M, trasa, s) {
  for (const k of trasa) {
    const o = M.odc[k];
    if (s <= o.dl) {
      let i = 1; while (i < o.dlug.length - 1 && o.dlug[i] < s) i++;
      const t = (s - o.dlug[i - 1]) / (o.dlug[i] - o.dlug[i - 1] || 1);
      return [lerp(o.px[i - 1][0], o.px[i][0], t), lerp(o.px[i - 1][1], o.px[i][1], t), o.px[i][0] - o.px[i - 1][0], o.px[i][1] - o.px[i - 1][1]];
    }
    s -= o.dl;
  }
  return null;
}

function dlugoscTrasy(M, trasa) { return trasa.reduce((a, k) => a + M.odc[k].dl, 0); }
