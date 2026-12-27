// 32d_burza_ruch.js — Little Bean Defense, mapa „Burzowa przełęcz”: wszystko, co się rusza: smugi wiatru na płytach, woda, drzewo, rękawy, dzwonki, parasol, deszcz i pioruny; do tego ziemia i płyty (TP_WLASNE.burzaM).
// Kierunek i siłę wiatru do rysowania daje BU_W (32). Przy CALM czas t = 0: wszystko stoi, a piorunów nie ma wcale.
// ---------- ziemia, droga ----------
const buZaw = (x, y, s, c, w) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s * BU_W, s);
  ozLinia(c, w, () => {
    ctx.moveTo(-60, 6);
    ctx.bezierCurveTo(-25, -4, 10, 12, 32, 2);
    ctx.bezierCurveTo(52, -8, 44, -30, 28, -26);
    ctx.bezierCurveTo(16, -22, 22, -8, 31, -13);
    ctx.moveTo(-38, 17);
    ctx.bezierCurveTo(-10, 10, 12, 22, 40, 15);
  });
  ctx.restore();
};
TP_WLASNE.burzaM = {
  kaskada: () => {},
  woda: (t) => {
    buWiatrRys();
    buWodaRuch(t);
    buWiatrNaDrodze(t);
  },
  powietrze: (t) => {
    buZaw(560 + 16 * Math.sin(0.5 * t) * BU_W, 236, 0.36, `rgba(255,255,255,${0.75 * Math.abs(BU_W)})`, 4);
    buDeszcz(t);
  },
  nad: (t) => buPioruny(t),
  ziemia: () => {
    ctx.save();
    tpRim(0, 0);
    ctx.clip();
    const z = ctx.createLinearGradient(0, 0, 0, 260);
    z.addColorStop(0, `rgba(${TS.cien},.4)`);
    z.addColorStop(1, `rgba(${TS.cien},0)`);
    ctx.fillStyle = z;
    ctx.fillRect(-80, 0, 1120, 260);
    // delikatne przejście: ku dołowi trawa robi się trochę jaśniejsza i cieplejsza
    const c = ctx.createLinearGradient(0, 200, 0, 540);
    c.addColorStop(0, "rgba(150,190,96,0)");
    c.addColorStop(1, "rgba(150,190,96,.2)");
    ctx.fillStyle = c;
    ctx.fillRect(-80, 200, 1120, 360);
    for (const L of TP.laki) weLaka(L, 1, TS.laka);
    // cienie płynących chmur
    ctx.fillStyle = `rgba(${TS.cien},.12)`;
    for (const [x, y, q] of [
      [250, 60, 44],
      [640, 210, 40],
      [420, 500, 46],
      [900, 330, 36],
    ]) {
      ctx.beginPath();
      for (const [a, b, c] of [
        [-1.5, 0.1, 0.5],
        [-0.8, -0.1, 0.72],
        [0, -0.2, 0.9],
        [0.85, -0.05, 0.7],
        [1.5, 0.14, 0.46],
      ]) {
        ctx.moveTo(x + a * q + c * q, y + b * q * 0.5);
        ctx.ellipse(x + a * q, y + b * q * 0.5, c * q, c * q * 0.5, 0, 0, 6.284);
      }
      ctx.fill();
    }
    ctx.strokeStyle = TS.rim;
    ctx.lineWidth = 5;
    tpRim(0, 0);
    ctx.stroke();
    ctx.restore();
  },
  droga: (S) => {
    for (const run of skyRuns(S, (s) => s.br)) {
      const q = run.length;
      tpPlac(run.reduce((a, s) => a + s.x, 0) / q, run.reduce((a, s) => a + s.y, 0) / q, 33, TP_KOST.roz, 1);
    }
    for (const run of skyRuns(S, (s) => s.k === "w")) {
      tpKostka(run, BU_WIATR);
      tpProg(run[0], BU_WIATR);
      tpProg(run[run.length - 1], BU_WIATR);
    }
  },
};
// ---------- wiatr na drodze ----------
// białe smugi z zawijasem płyną po płytach zawsze w stronę wiatru; strzałki zostają tylko dla kierunku drogi
const BU_RC = { L: null, runs: null, krople: null }; // policzone raz na mapę: odcinki „w” i miejsca kropli
function buRaz() {
  if (BU_RC.L === TD.L && BU_RC.tr === TD.routeA) return BU_RC;
  BU_RC.L = TD.L;
  BU_RC.tr = TD.routeA;
  BU_RC.runs = skyRuns(skyRoad(), (s) => s.k === "w").map((r) => {
    const n = r.length - 1;
    return [Math.min(r[0].x, r[n].x), Math.max(r[0].x, r[n].x), r[0].y];
  });
  // deszcz pada tylko nad trawą przy brzegach, nigdy na drodze ani kręgach
  BU_RC.krople = [];
  for (let i = 1; i < 420; i++) {
    const x = ((i * 0.7548777) % 1) * 960,
      y = 16 + ((i * 0.5698403) % 1) * 506;
    if ((x < 170 || x > 790 || y < 80 || y > 484) && tpFree(x, y) && tpFree(x - 4, y - 14) && tpFree(x + 4, y - 14)) BU_RC.krople.push([x, y, i % 3 ? 0 : 1, (i * 0.618) % 1]);
  }
  return BU_RC;
}
function buWiatrNaDrodze(t) {
  const W = BU_W < 0 ? -1 : 1,
    sila = Math.abs(BU_W);
  if (sila < 0.05) return;
  for (const [x0, x1, y] of buRaz().runs) {
    ctx.save();
    ctx.globalAlpha = sila;
    ctx.beginPath();
    ctx.rect(x0 + 7, y - TP.w / 2, x1 - x0 - 14, TP.w);
    ctx.clip();
    // smuga: cienki ogon, szeroka głowa zakończona zawijasem; płynie i za brzegiem płyt zaczyna od nowa.
    // Rośnie od brzegu i gaśnie przed końcem płyt – ucięta w połowie wyglądała jak błąd
    const sz = x1 - x0,
      ob = sz + 86,
      dl =
        sz > 170
          ? [
              [0.36, -10, 62, 1],
              [0.86, -7, 66, 1],
              [0.62, 8, 74, -1],
              [0.17, 11, 34, -1],
            ]
          : [
              [0.4, -9, 46, 1],
              [0.95, 8, 62, -1],
              [1.5, -7, 40, 1], // trzy, żeby krótkie płyty nigdy nie były puste
            ];
    for (const [u, o, dlug, m] of dl)
      for (const [c, d] of [
        ["rgba(62,96,176,.55)", 1.7],
        ["#FFFFFF", 0],
      ]) {
        const p = (sz * u + 34 * t) % ob,
          hx = W > 0 ? x0 + p : x1 - p,
          l = Math.min(dlug, p - 9),
          Y = y + o + d,
          a = Math.min(1, (p - 14) / 18, (sz - 18 - p) / 22);
        if (a <= 0) continue;
        ctx.globalAlpha = sila * a;
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.moveTo(hx - l * W, Y);
        ctx.quadraticCurveTo(hx - l * 0.4 * W, Y - 2.6, hx, Y - 1.5);
        ctx.lineTo(hx, Y + 1.5);
        ctx.quadraticCurveTo(hx - l * 0.4 * W, Y + 1.4, hx - l * W, Y);
        ctx.fill();
        ozLinia(c, 3, () => {
          ctx.moveTo(hx, Y);
          ctx.bezierCurveTo(hx + 9 * W, Y, hx + 10 * W, Y - 9 * m, hx + 3 * W, Y - 9 * m);
          ctx.bezierCurveTo(hx - 1.5 * W, Y - 9 * m, hx - 1 * W, Y - 4 * m, hx + 2.4 * W, Y - 4.6 * m);
        });
      }
    ctx.restore();
  }
}
// ---------- woda ----------
// strumyk: jasne kreski płyną z nurtem; na dużej kałuży kręgi, na małych tylko pojedyncze, blade kręgi od kropel
function buWodaRuch(t) {
  if (!CALM) {
    ctx.save();
    ctx.setLineDash([9, 38]);
    ctx.lineDashOffset = -26 * t;
    for (const [d, a] of [
      [-2.6, 0.75],
      [2.4, 0.5],
    ]) {
      ozLinia(`rgba(255,255,255,${a})`, 1.4, () => {
        ctx.moveTo(33 + d, 168);
        ctx.bezierCurveTo(28 + d, 192, 13 + d, 206, 24 + d, 236);
        ctx.bezierCurveTo(31 + d, 262, 44 + d, 270, 38 + d, 296);
        ctx.bezierCurveTo(33 + d, 318, 34 + d, 334, 56 + d, 350);
      });
      ctx.lineDashOffset -= 21;
    }
    ctx.restore();
  }
  const krag = (x, y, q, p, a) => {
    ctx.strokeStyle = `rgba(255,255,255,${a * Math.sin(Math.PI * p)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(x, y, q * (0.2 + 0.8 * p), q * (0.2 + 0.8 * p) * 0.38, 0, 0, 6.284);
    ctx.stroke();
  };
  [
    [62, 360, 13],
    [98, 367, 10],
    [82, 371, 8],
  ].forEach(([x, y, q], i) => {
    for (const z of [0, 0.5]) krag(x, y, q, (0.3 * t + z + 0.25 + i * 0.17) % 1, 0.8);
  });
  if (!CALM)
    [
      [378, 77, 7],
      [128, 243, 8],
      [381, 418, 8],
      [512, 514, 11],
      [634, 507, 8],
      [391, 460, 6],
    ].forEach(([x, y, q], i) => {
      const p = (0.22 * t + i * 0.381) % 2;
      if (p < 1) krag(x, y, q, p, 0.3);
    });
}
// ---------- ozdoby ----------
for (const n of ["buDrzewo", "buRekaw", "buParasol"]) TP_ZYWE.add(n);
Object.assign(TP_RUCH, {
  buLatarnia: () => buStrzalka(),
  buOkno: (t, w) => buDzwonki(w),
  buRekaw: (t) => buRekaw(t),
  buDrzewo: (t, w, it) => {
    BU_R.t = t;
    BU_R.s = CALM ? 0 : 1;
    buDrzewo(0, it[3]);
  },
  // parasol lekko się szarpie, chmurka siedzi spokojnie
  buParasol: (t, w, it) => {
    tpKolysz(w * BU_W, 0.022, () => dmSprite("buParasolP", it[3], [-44, -118, 78, 6], buParasolP));
    dmSprite("buParasolCh", it[3], [-62, -46, 34, 16], buParasolCh);
  },
});
// ---------- deszcz, chmury, pioruny ----------
function buDeszcz(t) {
  const W = BU_W;
  for (const g of [0, 1])
    ozLinia(g ? "rgba(255,255,255,.85)" : "rgba(236,246,255,.62)", g ? 1.5 : 1.1, () => {
      for (const [x, y, k, f] of buRaz().krople) {
        if (k !== g) continue;
        const p = CALM ? 1 : (1.7 * t + f) % 2; // połowa kropli naraz w locie
        if (p > 1) continue;
        const Y = y - 16 * (1 - p),
          X = x - 5.4 * W * (1 - p);
        ctx.moveTo(X - 4.4 * W, Y - 13);
        ctx.lineTo(X, Y);
      }
    });
}
// burzowe chmury razem z ramką (raz do pamięci, krRamkaMapy 31d): u góry ramka ciemnieje, po bokach i na dole zostaje jasna
function buChmury() {
  const c = ctx.canvas,
    m = document.createElement("canvas");
  m.width = c.width;
  m.height = c.height;
  m.getContext("2d").drawImage(c, 0, 0);
  ctx.save();
  const g = ctx.createLinearGradient(0, -60, 0, 330);
  g.addColorStop(0, "#5A60AE");
  g.addColorStop(0.22, "#6F77C2");
  g.addColorStop(0.45, "#B4BBE8");
  g.addColorStop(1, "#EEF1FF");
  ctx.globalCompositeOperation = "multiply";
  ctx.fillStyle = g;
  ctx.fillRect(-60, -60, 1080, 660);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = "destination-in";
  ctx.drawImage(m, 0, 0);
  ctx.restore();
  krZwiewna(0.34, () => {
    ctx.fillStyle = "#C9D0F4";
    for (const [x, y, q] of [
      [66, 26, 22],
      [212, 30, 20],
      [800, 16, 20],
    ])
      krOblok(x, y, q);
  }); // strzępy chmur na szczytach
  for (const [x, y, q] of [
    [8, -30, 34],
    [262, -36, 26],
    [350, -34, 30],
    [600, -34, 32],
    [752, -36, 32],
    [990, -30, 34],
  ])
    krChmura(x, y, q, KR_BTON);
}
// Pioruny na zmianę w trzy cele, co BU_PIO sekund; sam obraz, bez obrażeń. [punkty, grubość, rozgałęzienia, światło w celu]
const BU_PIO = 13,
  BU_PIO_T = 0.75;
const BU_PIORUNY = [
  // najdłuższy: z chmur lewym brzegiem mapy prosto w kulkę łapacza (omija krąg i drogę)
  [
    [
      [46, -44],
      [10, 34],
      [27, 42],
      [2, 98],
      [20, 105],
      [-4, 164],
      [13, 171],
      [-6, 236],
      [14, 243],
      [2, 300],
      [24, 306],
      [20, 344],
      [50, 350],
      [46, 374],
      [78, 393],
    ],
    6.6,
    [
      [
        [27, 42],
        [46, 66],
        [42, 84],
      ],
      [
        [20, 105],
        [36, 124],
        [33, 140],
      ],
      [
        [-4, 164],
        [-20, 186],
      ],
      [
        [14, 243],
        [30, 262],
        [27, 280],
      ],
      [
        [24, 306],
        [42, 318],
        [41, 330],
      ],
    ],
    [78, 393, 40],
  ],
  // rozłupany pień
  [
    [
      [628, -20],
      [608, -4],
      [626, 2],
      [604, 18],
      [618, 22],
      [611, 44],
    ],
    6.5,
    [
      [
        [626, 2],
        [644, 12],
        [640, 24],
      ],
      [
        [608, -4],
        [590, 4],
        [587, 15],
      ],
    ],
    [611, 46, 32],
  ],
  // czubek latarni
  [
    [
      [790, -18],
      [818, -8],
      [812, 3],
      [848, -6],
      [845, 6],
      [882, 0],
    ],
    6,
    [
      [
        [812, 3],
        [800, 13],
        [805, 24],
      ],
    ],
    [884, 0, 30],
  ],
];
function buPioruny(t) {
  if (CALM) return;
  const u = t % BU_PIO;
  if (u > BU_PIO_T) return;
  const [P, w, G, [x, y, r]] = BU_PIORUNY[Math.floor(t / BU_PIO) % 3],
    a = Math.min(1, u / 0.06, (BU_PIO_T - u) / 0.5); // jeden błysk, bez migotania
  ctx.save();
  ctx.globalAlpha = a;
  buPiorun(P, w, G);
  buSwiatlo(x, y, r, 0.95);
  ctx.restore();
}
