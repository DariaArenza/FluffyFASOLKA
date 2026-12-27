// 31b_kraina_wiatru.js — Little Bean Defense: układ Krainy Wiatru (panorama 1920×540): tarasy, ozdoby scenami, ścieżka, punkty map i dwie nieruchome warstwy.
// krTyl – wszystko pod ruchomymi rzeczami; krPrzod – ramka z chmur i pałac przed nią. Obie rysuje raz do pamięci krWarstwy (31c).
// Rysunki budowli i chmur – 31. Zasady: docs/zasady_grafiki_map.md, historia: docs/td/swiat_i_historia.md.
const KR_W = 1920,
  KR_H = 540;
TP_ST.burza = Object.assign({}, TP_ST.mieta, {
  sh: "rgba(40,48,110,.27)",
  fol: [
    ["#46589C", "#5265A8", "#6075B6", "#7087C4"],
    ["#5C72B4", "#6C84C4", "#839BD4", "#9CB3E2"],
    ["#7A93CE", "#92ABDE", "#ADC3EC", "#CBDCF7"],
  ],
  fl: "#FFFFFF",
});
TP_ST.pogodne = Object.assign({}, TP_ST.mieta, {
  sh: "rgba(48,80,130,.24)",
  fol: [
    ["#4F8FB4", "#5C9DC0", "#6DADCC", "#80BDD8"],
    ["#66A9C8", "#7BBAD5", "#94CCE0", "#AFDDEB"],
    ["#88C6DC", "#A2D6E6", "#BEE5F0", "#DCF4F9"],
  ],
});
const KR_BLEKIT = { rf: "#86B4F2", rfL: "#AFD0FA", rfLL: "#DCEBFF", rfD: "#6A93DE", rfDD: "#5570BC", puch: ["#7FA6E6", "#A9C8F6", "#CFE2FD", "#F2F8FF"] },
  KR_BURZA = { rf: "#7C86D8", rfL: "#A3ABEC", rfLL: "#D5D9FB", rfD: "#626BBE", rfDD: "#4A5098" };
// barwy roślin i budowli jednego tarasu (bez zmiany bieżącej mapy)
function krStyl(n) {
  tpBarwy(TP_ST[n]);
  if (n === "burza") Object.assign(OZ, KR_BURZA);
  if (n === "pogodne") Object.assign(OZ, KR_BLEKIT);
}
// Punkty map po kolei. lv – numer w TD_LEVELS (bez lv: mapa jeszcze nie powstała, ob – środek i bok wycinka krainy na jej kartę); mysz – gdzie stoi przy niej myszka;
// kon – gdzie kończy się włóczka [odcinek, ile punktów], kl – kłębek; ch – obłoczki, dopóki mapa jest zamknięta [x, y, wielkość]:
// małe, przy ziemi i po bokach, bo budowla ma być widoczna (użytkowniczka, 24.12.2026: „zbyt zasłonięte chmurami, wolę, żeby były widoczne”).
const KR_M = [
  { lv: 0, n: "Wietrzna łąka", x: 322, y: 390, mysz: [378, 392], kon: 280, kl: [276, 398], ch: [] },
  {
    lv: 1,
    n: "Ogród dmuchawców",
    x: 560,
    y: 402,
    mysz: [618, 400],
    kon: 512,
    kl: [512, 396],
    ch: [
      [558, 306, 20],
      [622, 326, 23],
      [752, 322, 19],
    ],
  },
  {
    lv: 3,
    n: "Burzowa przełęcz",
    x: 1130,
    y: 328,
    mysz: [1186, 336],
    kon: 1080,
    kl: [1084, 326],
    ch: [
      [964, 284, 21],
      [1112, 284, 23],
      [1186, 268, 17],
    ],
  },
  {
    n: "Podniebna przystań",
    ob: [1420, 190, 210],
    x: 1450,
    y: 298,
    mysz: [1506, 312],
    kon: 1404,
    kl: [1404, 288],
    ch: [
      [1348, 234, 18],
      [1464, 240, 22],
      [1532, 262, 17],
    ],
  },
  {
    n: "Pałac Wiatrów",
    ob: [1715, 180, 290],
    x: 1684,
    y: 354,
    mysz: [1740, 356],
    kon: 1640,
    kl: [1640, 341],
    ch: [
      [1590, 292, 19],
      [1634, 306, 20],
      [1806, 304, 23],
      [1856, 274, 18],
    ],
  },
];
const KR_TR1 = [
    [64, 250],
    [104, 186],
    [200, 160],
    [330, 170],
    [460, 152],
    [600, 140],
    [740, 152],
    [860, 150],
    [1000, 170],
    [1040, 300],
    [1030, 476],
    [880, 488],
    [700, 456],
    [540, 464],
    [380, 456],
    [220, 466],
    [100, 446],
    [58, 360],
  ],
  KR_TR2 = [
    [846, 262],
    [868, 214],
    [846, 176],
    [890, 134],
    [960, 138],
    [1040, 112],
    [1160, 110],
    [1290, 112],
    [1390, 160],
    [1420, 290],
    [1410, 424],
    [1290, 442],
    [1200, 392],
    [1110, 408],
    [1020, 384],
    [950, 396],
    [876, 366],
    [884, 316],
  ],
  KR_TR3 = [
    [1282, 226],
    [1306, 192],
    [1300, 160],
    [1354, 138],
    [1440, 146],
    [1530, 140],
    [1630, 158],
    [1760, 160],
    [1856, 190],
    [1876, 280],
    [1826, 360],
    [1730, 388],
    [1640, 376],
    [1550, 378],
    [1450, 346],
    [1370, 354],
    [1300, 322],
    [1314, 270],
  ];
// Ścieżka: łąka → ogród → schody → burza → schody → przystań → pałac
const KR_SCH = [
  [934, 430, 358, 44, 34],
  [1340, 392, 320, 42, 33],
];
// włóczka od początku krainy aż do punktu x = kon; punkty co 2 jednostki, żeby fala nitki była wszędzie taka sama
function krNitka(D, kon) {
  const sch = (x, a, b) => Array.from({ length: 28 }, (_, i) => [x, a + ((b - a) * i) / 28]);
  let N = [...D[0].slice(12), ...sch(934, 432, 356), ...D[1], ...sch(1340, 394, 322), ...D[2]];
  N = N.slice(
    0,
    N.findIndex((p) => p[0] >= kon),
  );
  const R = [N[0]];
  for (const q of N) for (let p = R[R.length - 1], d; (d = Math.hypot(q[0] - p[0], q[1] - p[1])) >= 2;) R.push((p = [p[0] + ((q[0] - p[0]) * 2) / d, p[1] + ((q[1] - p[1]) * 2) / d]));
  const G = R.map((_, i) => {
    let a = 0,
      b = 0,
      n = 0;
    for (let k = Math.max(0, i - 7); k <= Math.min(R.length - 1, i + 7); k++) ((a += R[k][0]), (b += R[k][1]), n++);
    return [a / n, b / n];
  });
  krWloczka(G, 0, G.length);
}
// cel – numer mapy, przy której leży kłębek (za ostatnią mapą nitka biegnie do końca)
function krTyl(cel) {
  const n = ctx.createLinearGradient(0, 0, 0, KR_H);
  n.addColorStop(0, "#6DB8F2");
  n.addColorStop(0.55, "#8CCBF7");
  n.addColorStop(1, "#B4DFFB");
  ctx.fillStyle = n;
  ctx.fillRect(0, 0, KR_W, KR_H);
  const nb = ctx.createLinearGradient(780, 0, 1400, 0);
  nb.addColorStop(0, "rgba(92,104,190,0)");
  nb.addColorStop(0.5, "rgba(92,104,190,.6)");
  nb.addColorStop(1, "rgba(92,104,190,0)");
  ctx.fillStyle = nb;
  ctx.fillRect(780, 0, 620, KR_H);
  // zorza za pałacem: zapowiedź następnej krainy
  for (const [x0, y0, dl, fz, c] of [
    [1500, 128, 400, 0.4, "120,240,200"],
    [1570, 100, 330, 2.1, "250,170,215"],
    [1540, 150, 370, 3.6, "150,225,240"],
  ])
    for (let i = 0; i < dl; i += 2) {
      const k = i / dl,
        a = 0.62 * Math.sin(Math.PI * k) ** 0.8 * (0.72 + 0.28 * Math.sin(i * 0.11 + fz)),
        y = y0 + 16 * Math.sin(i * 0.021 + fz),
        h = 84 + 18 * Math.sin(i * 0.05 + fz),
        q = ctx.createLinearGradient(0, y - h, 0, y + 14);
      q.addColorStop(0, `rgba(${c},0)`);
      q.addColorStop(0.75, `rgba(${c},${a})`);
      q.addColorStop(1, `rgba(${c},0)`);
      ctx.fillStyle = q;
      ctx.fillRect(x0 + i, y - h, 2.1, h + 14);
    }
  // morze chmur pod tarasami
  for (const [x, y, r] of [
    [120, 470, 60],
    [330, 492, 56],
    [560, 486, 60],
    [800, 490, 62],
    [1010, 478, 66],
    [1250, 470, 70],
    [1420, 500, 60],
    [1650, 440, 74],
    [1800, 420, 74],
    [1540, 505, 70],
    [1860, 380, 60],
  ])
    krChmura(x, y, r, KR_TON);
  // taras 1: łąka i ogród (zieleń przechodzi w miętę)
  krLad(
    KR_TR1,
    34,
    {
      e0: "#5F9358",
      e1: "#7DB46C",
      g: [
        [0, "#AED07B"],
        [0.38, "#ABD28A"],
        [0.62, "#A4D8B4"],
        [1, "#A5DAC3"],
      ],
    },
    [
      [330, 300, 190, "rgba(222,240,176,.6)"],
      [620, 300, 180, "rgba(214,245,226,.55)"],
      [90, 400, 130, "rgba(106,154,62,.25)"],
    ],
  );
  krRabata("#8DB752", [
    [120, 200, 62],
    [200, 190, 40],
    [90, 300, 34],
    [160, 326, 84],
    [262, 338, 42],
  ]);
  krRabata("#83C6AE", [
    [560, 190, 60],
    [650, 186, 60],
    [745, 190, 52],
    [690, 274, 88],
    [600, 292, 34],
    [806, 352, 40],
  ]);
  krStyl("laka");
  krDeco([
    ["krz", 110, 206, 1.2, 0],
    ["krz", 178, 190, 1, 0],
    ["krz", 238, 186, 0.7, 1],
    ["krz", 90, 262, 1, 0],
    ["ozTulipany", 250, 310, 0.92],
    ["krz", 96, 300, 1.15, 0],
    ["ozWiatrak", 172, 336, 1.36],
    ["krz", 112, 346, 0.95, 1],
    ["krz", 232, 352, 0.8, 1],
    ["ozPiwonie", 126, 362, 1.1, 1],
    ["krz", 90, 368, 0.7, 2],
    ["ozPiwonie", 214, 364, 1.05, 0],
    ["krz", 262, 358, 0.55, 2],
    ["ozDrzewo", 396, 218, 0.95],
    ["krz", 436, 222, 0.6, 2],
    ["krz", 350, 188, 0.7, 0],
  ]);
  ctx.fillStyle = TS.fl;
  for (const [x, y, k] of [
    [400, 290, 1],
    [470, 326, 1],
  ])
    for (const [a, b, r] of [
      [0, 0, 3.4],
      [10, -5, 2.6],
      [-9, 5, 2.8],
      [6, 8, 2.2],
      [18, 3, 2],
    ])
      dnBlossom(x + a * k, y + b, r, TS.fl, DM.core);
  krStyl("mieta");
  krDeco([
    ["krz", 560, 184, 1.1, 0],
    ["krz", 632, 176, 1.25, 0],
    ["krz", 716, 182, 1.1, 0],
    ["krz", 786, 196, 0.8, 1],
    ["krz", 776, 246, 0.95, 0],
    ["krz", 612, 254, 0.95, 0],
    ["ozSzklarnia", 694, 284, 1.36],
    ["krz", 768, 298, 0.8, 1],
    ["ozPiwonie", 632, 304, 1.1, 0],
    ["krz", 598, 304, 0.6, 2],
    ["ozPiwonie", 750, 308, 1.05, 1],
    ["krz", 842, 340, 0.6, 1],
    ["ozFontanna", 806, 352, 0.86],
    ["krz", 772, 362, 0.45, 2],
    ["dmOne", 540, 268, 1.02],
    ["dmOne", 568, 282, 0.74],
    ["dmOne", 512, 284, 0.62],
    ["krz", 546, 288, 0.5, 2],
  ]);
  // taras 2: burza
  krLad(
    KR_TR2,
    44,
    {
      e0: "#5D78B8",
      e1: "#7C98D2",
      g: [
        [0, "#9FC4DE"],
        [0.5, "#93AFE0"],
        [1, "#9CBCE8"],
      ],
    },
    [
      [1130, 280, 200, "rgba(196,212,250,.5)"],
      [1000, 160, 150, "rgba(78,92,170,.4)"],
      [1290, 180, 130, "rgba(78,92,170,.3)"],
    ],
  );
  krStyl("burza");
  krRabata("#7C95CC", [
    [1030, 262, 78],
    [930, 196, 54],
  ]);
  krChmura(930, 118, 44, KR_BTON);
  krChmura(1185, 104, 52, KR_BTON);
  krChmura(1062, 92, 50, KR_BTON);
  krDeco([
    ["krz", 918, 210, 1.05, 0],
    ["krz", 966, 232, 0.9, 0],
    ["krz", 1110, 250, 0.9, 0],
  ]);
  krWiezaB(1036, 274, 1.02);
  krDeco([
    ["krz", 982, 280, 0.8, 1],
    ["krz", 1084, 288, 0.55, 2],
    ["ozKrysztaly", 940, 300, 0.8],
    ["krz", 966, 304, 0.45, 2],
  ]);
  krPret(884, 268, 1.1);
  for (const [x, y, q] of [
    [1330, 236, 9],
    [1346, 243, 6],
    [1196, 300, 8],
    [1209, 306, 5],
    [1262, 288, 7],
  ]) {
    ctx.fillStyle = TS.sh;
    ell(x + 3, y + 4, q * 1.2, q * 0.5);
    dmPebble(x, y, q, q * 0.72);
  }
  // taras 3: przystań i pałac
  krLad(
    KR_TR3,
    48,
    {
      e0: "#6FA6CC",
      e1: "#93C6E4",
      g: [
        [0, "#A9CFEF"],
        [0.4, "#B5DFF2"],
        [1, "#C6EAF3"],
      ],
    },
    [
      [1500, 260, 190, "rgba(238,250,255,.6)"],
      [1720, 340, 170, "rgba(240,252,255,.7)"],
      [1800, 130, 130, "rgba(120,180,220,.3)"],
    ],
  );
  krStyl("pogodne");
  krRabata("#93CBE0", [
    [1398, 190, 60],
    [1606, 192, 40],
    [1716, 262, 122],
    [1822, 206, 34],
  ]);
  krDeco([
    ["krz", 1338, 178, 0.9, 0],
    ["krz", 1350, 206, 0.75, 1],
    ["krz", 1462, 168, 0.7, 0],
    ["krz", 1586, 180, 0.95, 0],
    ["krz", 1638, 176, 0.9, 0],
    ["krz", 1770, 180, 1, 0],
    ["krz", 1828, 206, 1.05, 0],
    ["krz", 1552, 192, 0.6, 1],
  ]);
  krPret(1480, 228, 0.8);
  krDomek(1402, 208, 0.98);
  krDeco([
    ["krz", 1356, 218, 0.5, 2],
    ["krz", 1446, 218, 0.5, 2],
    ["krz", 1574, 258, 0.85, 0],
    ["krz", 1850, 250, 0.8, 0],
  ]);
  krPomost();
  // ścieżka: łąka → ogród → schody → burza → schody → przystań → pałac
  const D = [
    krSciezka([
      [70, 430],
      [150, 424],
      [240, 422],
      [322, 392],
      [410, 372],
      [500, 402],
      [588, 398],
      [680, 384],
      [770, 404],
      [840, 428],
      [896, 450],
      [930, 450],
      [935, 432],
    ]),
    null,
    null,
  ];
  D[1] = krSciezka([
    [934, 356],
    [946, 336],
    [986, 328],
    [1060, 338],
    [1130, 326],
    [1200, 328],
    [1258, 366],
    [1304, 406],
    [1336, 411],
    [1341, 394],
  ]);
  D[2] = krSciezka([
    [1340, 322],
    [1390, 292],
    [1450, 296],
    [1540, 318],
    [1620, 342],
    [1684, 348],
  ]);
  krSchody(934, 430, 358, 44, 34, 7);
  krSchody(1340, 392, 320, 42, 33, 7);
  krNitka(D, (KR_M[cel] || KR_M[4]).kon);
  for (const s of KR_SCH) krSlupki(...s);
  for (const [x, y, q] of [
    [1436, 500, 30],
    [1514, 510, 34],
    [1604, 500, 32],
  ])
    krChmura(x, y, q, KR_TON);
  // plan pierwszy: niska zieleń przy przednim brzegu tarasów
  krStyl("laka");
  krDeco([
    ["krz", 150, 454, 0.6, 1],
    ["krz", 190, 459, 0.55, 2],
    ["ozPiwonie", 222, 460, 1, 0],
    ["krz", 420, 456, 0.7, 1],
    ["ozPiwonie", 454, 459, 1, 1],
  ]);
  krStyl("mieta");
  krDeco([
    ["krz", 690, 456, 0.8, 1],
    ["krz", 730, 459, 0.6, 2],
    ["ozPiwonie", 762, 461, 1, 0],
    ["krz", 994, 456, 0.6, 1],
  ]);
  krStyl("burza");
  krDeco([
    ["krz", 1012, 381, 0.62, 1],
    ["krz", 1044, 385, 0.42, 2],
    ["krz", 1212, 386, 0.5, 2],
  ]);
}
function krPrzod() {
  krZwiewna(0.5, () => {
    ctx.fillStyle = "#FFFFFF";
    [
      [1076, 448, 28],
      [1250, 432, 32],
      [1660, 408, 30],
      [70, 330, 24],
    ].forEach(([x, y, r]) => krOblok(x, y, r));
  });
  krRamka(0, 0, KR_W, KR_H, 50, {
    luz: [
      [1700, 0, 200],
      [1516, 540, 130],
      [1920, 200, 130],
    ],
    bezMgly: [
      [1070, 0, 270],
      [1700, 0, 260],
      [1920, 200, 190],
    ],
  });
  // pałac stoi przed górną ramką, więc jego dachy wystają ponad chmury
  krStyl("pogodne");
  krPalac(1712, 278, 1.12);
  krDeco([
    ["krz", 1592, 292, 0.75, 1],
    ["krz", 1842, 296, 0.75, 1],
    ["ozPiwonie", 1626, 304, 1, 1],
    ["ozPiwonie", 1796, 308, 1.05, 1],
    ["krz", 1760, 312, 0.45, 2],
    ["krz", 1828, 312, 0.5, 2],
  ]);
  for (const [x, y, k] of [
    [1512, 262, 1],
    [1780, 344, -1],
  ])
    for (const [a, b, q] of [
      [0, 0, 3.2],
      [10, -4, 2.5],
      [-9, 4, 2.7],
      [5, 7, 2.1],
      [17, 3, 2],
    ])
      dnBlossom(x + a * k, y + b, q, "#FFFFFF", DM.core);
}
