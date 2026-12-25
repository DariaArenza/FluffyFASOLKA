// 28e_niebo_ozdoby.js — Little Bean Defense: ozdoby, część 1. Same rysunki; rozstawienie w scenach – pole sky.deco mapy.
// Każda funkcja: x, y – punkt na ziemi (środek podstawy), s – skala (1 = rozmiar zwykły), v – drobna wariacja (liczba).
// Styl: płasko, bez konturów, światło z lewej u góry: jasne plamy z lewej, ciemniejsze z prawej i od dołu.
// Druga wersja (6.12.2026, „bardziej dopracowane”): więcej warstw cienia i światła, drobne szczegóły.
const SKY4 = {
  shade: "rgba(70,110,45,.22)", // cień na trawie
  shadeD: "rgba(55,90,40,.26)", // jądro cienia pod samą podstawą
  bush: "#7DB255",
  bushL: "#96C866",
  bushLL: "#B2DA80",
  bushDD: "#517F38",
  pink: "#F3B2DC", // sakura
  pinkL: "#FAD0EC",
  pinkLL: "#FFE8F6",
  pinkD: "#E393C8",
  pinkDD: "#CF7AB5",
  trunk: "#7C6672",
  trunkL: "#977F8B",
  trunkD: "#64505C",
  lup: "#A98DE3", // łubiny
  lupL: "#C8B4F2",
  lupLL: "#E4D9FA",
  lupD: "#8D70D0",
  lupDD: "#7559BA",
  leaf: "#86B85A",
  leafL: "#A2CC72",
  leafD: "#6E9F48",
  daisy: "#FFFFFF",
  daisyD: "#E3E3F0",
  daisyC: "#F7CB4D",
  daisyCD: "#E3A92F",
  yel: "#F7D45C", // wiatraczki, flagi
  yelD: "#E6B53A",
  yelDD: "#CF9A2A",
  yelL: "#FBE79A",
  pole: "#EFE6D6",
  poleD: "#CFC1A8",
  dome: "#E9E3F8", // altana
  domeD: "#CBC0EE",
  domeDD: "#B2A5E0",
  domeL: "#F8F5FF",
  basket: "#C99A62",
  basketL: "#DDB27C",
  basketD: "#A77B4A",
  basketDD: "#8A6238",
  stone: "#B7B4D8", // kamyki pod kryształami
  stoneD: "#9894C4",
  stoneL: "#D2D0EC",
};

// ---------- drobne pomocnicze ----------
function skyDecShadow(x, y, w) {
  ctx.fillStyle = SKY4.shade;
  ell(x, y + 1, w, w * 0.2);
  // ciemniejsze jądro cienia tuż pod podstawą – ozdoba „siedzi” na trawie, nie lewituje
  ctx.fillStyle = SKY4.shadeD;
  ell(x, y + 0.5, w * 0.55, Math.max(1.6, w * 0.12));
}
// rysuje w lokalnym układzie: (0,0) = punkt na ziemi, skala s
function skyDecIn(x, y, s, fn) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s || 1, s || 1);
  fn();
  ctx.restore();
}
// kępa kul (krzak, korona drzewa): ciemny spód przesunięty w dół-prawo, główny kolor, jasne czapy z lewej-u góry przycięte do kępy
function skyDecBlob(cl, cD, cM, cL, cLL, dd) {
  dd = dd || 2.5;
  ctx.fillStyle = cD;
  for (const [x, y, r] of cl) circ(x + dd * 0.4, y + dd, r);
  ctx.fillStyle = cM;
  for (const [x, y, r] of cl) circ(x, y, r);
  ctx.save();
  ctx.beginPath();
  for (const [x, y, r] of cl) {
    ctx.moveTo(x + r, y);
    ctx.arc(x, y, r, 0, Math.PI * 2);
  }
  ctx.clip();
  ctx.fillStyle = cL;
  for (const [x, y, r] of cl) circ(x - r * 0.28, y - r * 0.3, r * 0.72);
  if (cLL) {
    ctx.fillStyle = cLL;
    for (const [x, y, r] of cl) if (r > 6) ell(x - r * 0.42, y - r * 0.5, r * 0.32, r * 0.2, -0.5);
  }
  ctx.restore();
}
// listek w kształcie łezki (od nasady w kierunku kąta a, długość l, szerokość w)
function skyDecLeaf(x, y, a, l, w, c) {
  ctx.fillStyle = c;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(l * 0.45, -w, l, 0);
  ctx.quadraticCurveTo(l * 0.45, w, 0, 0);
  ctx.fill();
  ctx.restore();
}
// mały kwiatek z 5 płatków (sakura, krzak)
function skyDecFlower(x, y, r, c, cc) {
  ctx.fillStyle = c;
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circ(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.5);
  }
  ctx.fillStyle = cc;
  circ(x, y, r * 0.3);
}
// kępka trawy u podstawy ozdób
function skyDecGrass(x, y, w, c) {
  ctx.fillStyle = c || SKY4.leafD;
  for (let i = 0; i < 5; i++) {
    const bx = x - w / 2 + (w * i) / 4,
      h = 3 + ((i * 7) % 3) * 1.6,
      l = (i - 2) * 0.6;
    ctx.beginPath();
    ctx.moveTo(bx - 1.1, y);
    ctx.quadraticCurveTo(bx + l * 0.5, y - h * 0.6, bx + l, y - h);
    ctx.quadraticCurveTo(bx + l * 0.2, y - h * 0.5, bx + 1.1, y);
    ctx.fill();
  }
}

// ---------- krzak: kępa liści z jasnymi czapami, listkami na brzegu i (wariant 1, 3) drobnymi kwiatkami ----------
function skyDecBush(x, y, s, v) {
  v = v || 0;
  const r = rng(31 + v * 7);
  skyDecShadow(x, y, 22 * (s || 1));
  skyDecIn(x, y, s, () => {
    const cl = [
      [-13, -8, 8],
      [13, -8, 8],
      [-5, -15, 10],
      [7, -16, 9.5],
      [0, -8, 9],
      [-19, -4, 5],
      [19, -4, 5],
    ].map(([a, b, c]) => [a + (r() - 0.5) * 2, b + (r() - 0.5) * 1.5, c + (r() - 0.5) * 1.2]);
    skyDecBlob(cl, SKY4.bushDD, SKY4.bush, SKY4.bushL, SKY4.bushLL, 2.8);
    // listki wystające na brzegu
    for (const [a, b, an] of [
      [-22, -6, Math.PI + 0.3],
      [22, -6, -0.3],
      [-10, -23, -Math.PI / 2 - 0.5],
      [10, -24, -Math.PI / 2 + 0.4],
      [1, -25, -Math.PI / 2],
    ])
      skyDecLeaf(a, b, an, 5, 2.2, b < -15 ? SKY4.bushL : SKY4.bush);
    if (v & 1) {
      // drobne kwiatki
      for (const [a, b] of [
        [-12, -12],
        [-3, -20],
        [9, -14],
        [15, -6],
        [-17, -3],
      ])
        skyDecFlower(a + (r() - 0.5) * 2, b, 3.2, v & 2 ? SKY4.pinkL : "#FFFFFF", SKY4.daisyC);
    }
    skyDecGrass(-14, 0.5, 9);
    skyDecGrass(13, 0.5, 9);
  });
}

// ---------- sakura: zwężający się pień z korzeniami, gałęzie, trzy puszyste korony z kwiatkami i spadające płatki ----------
function skyDecSakura(x, y, s, v) {
  v = v || 0;
  const fl = v & 1 ? -1 : 1,
    r = rng(17 + v * 5);
  skyDecShadow(x, y, 26 * (s || 1));
  skyDecIn(x, y, s, () => {
    ctx.scale(fl, 1);
    // pień jako wypełniony kształt: szeroka nasada z korzeniami, zwęża się ku górze
    const trunk = (c, dx) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.moveTo(-8 + dx, 0.5);
      ctx.quadraticCurveTo(-4, -2, -3.4, -10);
      ctx.quadraticCurveTo(-3.8, -20, -1.5, -30);
      ctx.lineTo(2.5, -31);
      ctx.quadraticCurveTo(1.6, -20, 3.6, -11);
      ctx.quadraticCurveTo(4.5, -2, 8 + dx, 0.5);
      ctx.closePath();
      ctx.fill();
    };
    trunk(SKY4.trunkD, 0.6);
    // gałęzie
    ctx.lineCap = "round";
    ctx.strokeStyle = SKY4.trunk;
    for (const [w, pts] of [
      [
        3.6,
        [
          [1, -17],
          [8, -22],
          [15, -33],
        ],
      ],
      [
        3,
        [
          [-1.5, -24],
          [-8, -30],
          [-15, -35],
        ],
      ],
      [
        2.4,
        [
          [0.5, -29],
          [2, -37],
          [-1, -44],
        ],
      ],
      [
        1.6,
        [
          [9, -25],
          [16, -26],
          [21, -30],
        ],
      ],
      [
        1.6,
        [
          [-7, -29],
          [-13, -28],
          [-20, -31],
        ],
      ],
    ]) {
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      ctx.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]);
      ctx.stroke();
    }
    trunk(SKY4.trunk, 0);
    // kora: jasny pas z lewej, ciemne rysy
    ctx.fillStyle = SKY4.trunkL;
    ctx.beginPath();
    ctx.moveTo(-6, 0);
    ctx.quadraticCurveTo(-2.8, -3, -2.4, -11);
    ctx.quadraticCurveTo(-2.6, -20, -0.6, -29);
    ctx.lineTo(0.4, -29);
    ctx.quadraticCurveTo(-1, -20, -0.8, -11);
    ctx.quadraticCurveTo(-1, -3, -3, 0);
    ctx.fill();
    ctx.strokeStyle = SKY4.trunkD;
    ctx.lineWidth = 0.9;
    for (const [a, b, c] of [
      [1.6, -6, -9],
      [0.8, -15, -19],
      [1.8, -22, -25],
    ]) {
      ctx.beginPath();
      ctx.moveTo(a, b);
      ctx.lineTo(a + 0.6, c);
      ctx.stroke();
    }
    // korona: trzy kępy kul
    const crowns = [
      [
        [-22, -36, 8],
        [-15, -42, 10],
        [-7, -38, 8],
        [-17, -33, 7],
      ],
      [
        [16, -38, 9],
        [23, -33, 7],
        [10, -33, 7],
        [20, -42, 8],
      ],
      [
        [-6, -50, 10],
        [4, -53, 11],
        [12, -47, 9],
        [-1, -43, 9],
      ],
    ];
    for (const cl of crowns) skyDecBlob(cl, SKY4.pinkDD, SKY4.pink, SKY4.pinkL, SKY4.pinkLL, 3);
    // ciemniejsze kępki kwiatów w cieniu i drobne kwiatki na wierzchu
    ctx.fillStyle = SKY4.pinkD;
    for (const [a, b] of [
      [-12, -36],
      [16, -35],
      [6, -46],
      [-4, -46],
    ])
      ell(a, b, 3, 1.6, 0.3);
    for (const [a, b] of [
      [-18, -44],
      [-9, -40],
      [-22, -35],
      [18, -40],
      [12, -36],
      [-4, -54],
      [5, -55],
      [11, -49],
      [0, -48],
    ])
      skyDecFlower(a + (r() - 0.5) * 2, b + (r() - 0.5) * 2, 2.6, SKY4.pinkLL, SKY4.pinkD);
    // spadające płatki
    ctx.fillStyle = SKY4.pinkL;
    for (const [a, b, an] of [
      [-27, -24, 0.6],
      [26, -22, -0.4],
      [-20, -14, 1.2],
      [30, -36, 0.2],
      [14, -18, 0.9],
    ])
      ell(a, b, 1.9, 1.1, an);
    skyDecGrass(-6, 0.5, 8);
    skyDecGrass(7, 0.5, 7);
  });
}

// ---------- łubiny: kłosy z kwiatkami w dwóch tonach (ciemne na dole, jasne u szczytu), pąk na czubku, liście palczaste ----------
function skyDecLupin(x, y, s, v) {
  v = v || 0;
  const r = rng(53 + v * 11),
    // wariant 2: kłosy w odcieniach różu
    P = v & 2 ? [SKY4.pinkDD, SKY4.pinkD, SKY4.pink, SKY4.pinkL, SKY4.pinkLL] : [SKY4.lupDD, SKY4.lupD, SKY4.lup, SKY4.lupL, SKY4.lupLL];
  skyDecShadow(x, y, 12 * (s || 1));
  skyDecIn(x, y, s, () => {
    const st = [
      [-7, 25, -0.08],
      [7, 22, 0.1],
      [0, 33, 0.02],
      [-3, 18, -0.15],
    ];
    for (const [dx, h0, lean] of st) {
      const h = h0 + r() * 4,
        bx = dx,
        tx = bx + lean * h;
      // łodyga
      ctx.strokeStyle = SKY4.leafD;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(bx, -2);
      ctx.lineTo(tx, -h);
      ctx.stroke();
      // kwiatki od dołu do góry: każdy to dwa płatki (ciemny dolny, jasny górny)
      const n = 9;
      for (let i = 0; i < n; i++) {
        const t = i / n,
          yy = -h * 0.42 - t * h * 0.55,
          xx = bx + lean * -yy,
          w = 4.2 - t * 2.8,
          ci = Math.min(4, Math.floor(t * 4.5));
        for (const sd of [-1, 1]) {
          ctx.fillStyle = P[Math.max(0, ci - 1)];
          ell(xx + sd * w * 0.55, yy + 0.8, w * 0.62, 1.9, sd * 0.35);
          ctx.fillStyle = P[ci];
          ell(xx + sd * w * 0.5 - 0.3, yy, w * 0.55, 1.6, sd * 0.35);
        }
        ctx.fillStyle = P[Math.min(4, ci + 1)];
        ell(xx - 0.4, yy - 0.6, w * 0.3, 1, 0);
      }
      // pąk na czubku
      ctx.fillStyle = P[3];
      ell(tx, -h - 1.2, 1.4, 2.6, lean);
      ctx.fillStyle = SKY4.leafL;
      ell(tx + 0.2, -h - 3.4, 0.8, 1.2, lean);
    }
    // liście palczaste: rozetka listków przy ziemi, dwa tony
    for (const [cx, cy, sc, c1, c2] of [
      [-8, -3, 1, SKY4.leafD, SKY4.leaf],
      [7, -3.5, 0.9, SKY4.leafD, SKY4.leaf],
      [0, -2, 1.1, SKY4.leaf, SKY4.leafL],
    ])
      for (let i = 0; i < 7; i++) {
        const a = -Math.PI + (i / 6) * Math.PI;
        skyDecLeaf(cx, cy, a, 6.5 * sc, 1.6 * sc, i % 2 ? c1 : c2);
      }
    skyDecGrass(0, 0.5, 14);
  });
}

// ---------- stokrotki: rozetka ostrych liści, kwiaty z 9 płatkami (niektóre z boku), pąki na łodyżkach ----------
function skyDecDaisies(x, y, s, v) {
  v = v || 0;
  const r = rng(71 + v * 13);
  skyDecIn(x, y, s, () => {
    ctx.fillStyle = SKY4.shade;
    ell(0, 0.5, 15, 3);
    // liście
    for (let i = 0; i < 9; i++) {
      const a = -Math.PI + 0.15 + (i / 8) * (Math.PI - 0.3);
      skyDecLeaf((i - 4) * 1.6, -0.5, a, 7 + (i % 3) * 1.5, 1.8, i % 2 ? SKY4.leafD : SKY4.leaf);
    }
    // łodyżki i kwiaty (x, wysokość, wielkość, przechył: 0 – od frontu, ±1 – bokiem)
    const fl = [
      [-9, 5, 3.4, 0],
      [-2, 10, 4, 0],
      [6, 7, 3.6, 0.6],
      [11, 4, 3, -0.5],
      [2, 4, 3.2, 0],
    ];
    ctx.strokeStyle = SKY4.leafD;
    ctx.lineWidth = 1.1;
    for (const [fx, h] of fl) {
      ctx.beginPath();
      ctx.moveTo(fx * 0.7, -1);
      ctx.lineTo(fx, -h);
      ctx.stroke();
    }
    for (const [fx, h, w, tilt] of fl) {
      const cx = fx + (r() - 0.5),
        cy = -h,
        sy = 1 - Math.abs(tilt) * 0.45;
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2 + tilt;
        const px = cx + Math.cos(a) * w * 0.62,
          py = cy + Math.sin(a) * w * 0.62 * sy;
        ctx.fillStyle = Math.sin(a) > 0.2 ? SKY4.daisyD : SKY4.daisy;
        ell(px, py, w * 0.5, w * 0.2, a);
      }
      ctx.fillStyle = SKY4.daisyCD;
      ell(cx + 0.3, cy + 0.3, w * 0.34, w * 0.3 * sy);
      ctx.fillStyle = SKY4.daisyC;
      ell(cx - 0.1, cy - 0.1, w * 0.28, w * 0.24 * sy);
    }
    // pąki
    for (const [bx, h] of [
      [-13, 6],
      [14, 8],
    ]) {
      ctx.beginPath();
      ctx.moveTo(bx * 0.6, -1);
      ctx.lineTo(bx, -h);
      ctx.stroke();
      ctx.fillStyle = SKY4.leaf;
      ell(bx, -h, 1.5, 2);
      ctx.fillStyle = SKY4.daisy;
      ell(bx, -h - 1.3, 1.1, 1);
    }
  });
}

// ---------- wiatraczek: kamienna podstawka, tyczka w paski, 4 zawinięte łopatki w dwóch tonach z kropkami (a – kąt obrotu) ----------
function skyDecPinwheel(x, y, s, a) {
  a = a || 0;
  skyDecShadow(x, y, 7 * (s || 1));
  skyDecIn(x, y, s, () => {
    const h = 36,
      cy = -h;
    // podstawka
    ctx.fillStyle = SKY3.archDD;
    rr(-4.5, -3, 9, 4, 1.5);
    ctx.fill();
    ctx.fillStyle = SKY3.arch;
    rr(-4.5, -3.5, 9, 2.5, 1.2);
    ctx.fill();
    // tyczka w żółto-kremowe paski
    ctx.fillStyle = SKY4.poleD;
    ctx.fillRect(-1.4, cy, 2.8, h - 3);
    ctx.fillStyle = SKY4.pole;
    ctx.fillRect(-1.4, cy, 1.5, h - 3);
    ctx.fillStyle = SKY4.yelD;
    for (let yy = cy + 6; yy < -6; yy += 7) ctx.fillRect(-1.4, yy, 2.8, 2);
    // łopatki
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.translate(0, cy);
      ctx.rotate(a + (i * Math.PI) / 2);
      // ciemna, zawinięta połowa
      ctx.fillStyle = i % 2 ? SKY4.yelDD : SKY4.yelD;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(14, 0);
      ctx.quadraticCurveTo(9, 5, 2.5, 4);
      ctx.closePath();
      ctx.fill();
      // jasna połowa z wygięciem
      ctx.fillStyle = i % 2 ? SKY4.yelL : SKY4.yel;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(14, 0);
      ctx.quadraticCurveTo(13, -9, 4, -12);
      ctx.quadraticCurveTo(3, -6, 0, 0);
      ctx.fill();
      // kropki
      ctx.fillStyle = "rgba(255,255,255,.75)";
      circ(8, -4.5, 1.2);
      circ(5, -8, 0.9);
      ctx.restore();
    }
    // środek: kapsel z blaskiem
    ctx.fillStyle = SKY4.poleD;
    circ(0.4, cy + 0.4, 3);
    ctx.fillStyle = SKY4.pole;
    circ(0, cy, 2.6);
    ctx.fillStyle = "#FFFFFF";
    circ(-0.8, cy - 0.8, 0.9);
  });
}

// ---------- chorągiewka: kamienna podstawka, tyczka z kulą, proporzec z wcięciem, fałdy i lamówka (w – falowanie 0…1) ----------
function skyDecFlag(x, y, s, w) {
  w = w || 0;
  skyDecShadow(x, y, 6 * (s || 1));
  skyDecIn(x, y, s, () => {
    const h = 32,
      top = -h,
      f = Math.sin(w * Math.PI * 2) * 1.6;
    ctx.fillStyle = SKY3.archDD;
    rr(-3.5, -2.5, 7, 3.5, 1.2);
    ctx.fill();
    ctx.fillStyle = SKY3.arch;
    rr(-3.5, -3, 7, 2, 1);
    ctx.fill();
    ctx.fillStyle = SKY4.poleD;
    ctx.fillRect(-1, top, 2, h - 2);
    ctx.fillStyle = SKY4.pole;
    ctx.fillRect(-1, top, 1, h - 2);
    // kula na szczycie
    ctx.fillStyle = SKY4.yelDD;
    circ(0.3, top - 0.6, 2.3);
    ctx.fillStyle = SKY4.yel;
    circ(-0.2, top - 1.1, 1.8);
    ctx.fillStyle = "#FFF6D0";
    circ(-0.8, top - 1.7, 0.6);
    // proporzec
    const flag = () => {
      ctx.beginPath();
      ctx.moveTo(1, top + 1.5);
      ctx.bezierCurveTo(6, top + f, 12, top + 3 - f, 19, top + 1 + f * 0.5);
      ctx.lineTo(14, top + 6.5);
      ctx.lineTo(19, top + 12 + f * 0.5);
      ctx.bezierCurveTo(12, top + 14 - f, 6, top + 11 + f, 1, top + 12);
      ctx.closePath();
    };
    ctx.fillStyle = SKY4.yel;
    flag();
    ctx.fill();
    ctx.save();
    flag();
    ctx.clip();
    // fałdy: ciemny pas w środku, jasny przy tyczce
    ctx.fillStyle = SKY4.yelD;
    ell(10 + f * 0.3, top + 7, 2.6, 9, 0.1);
    ctx.fillStyle = SKY4.yelL;
    ctx.fillRect(1, top, 3.5, 14);
    // lamówka przy dolnym brzegu
    ctx.fillStyle = SKY4.yelDD;
    ctx.fillRect(0, top + 10.4, 22, 3);
    ctx.restore();
  });
}
