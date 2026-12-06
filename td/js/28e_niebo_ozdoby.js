// Podniebne Królestwo – ozdoby (krok 3C). Same rysunki; rozstawienie w scenach – pole sky.deco mapy.
// Każda funkcja: x, y – punkt na ziemi (środek podstawy), s – skala (1 = rozmiar zwykły), v – drobna wariacja (liczba).
// Styl: płasko, bez konturów, światło z lewej u góry: jasne plamy z lewej, ciemniejsze z prawej i od dołu.
// Druga wersja (6.12.2026, „bardziej dopracowane”): więcej warstw cienia i światła, drobne szczegóły.
const SKY4 = {
  shade: "rgba(70,110,45,.22)", // cień na trawie
  shadeD: "rgba(55,90,40,.26)", // jądro cienia pod samą podstawą
  bush: "#7DB255",
  bushL: "#96C866",
  bushLL: "#B2DA80",
  bushD: "#649A45",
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
      [3.6, [[1, -17], [8, -22], [15, -33]]],
      [3, [[-1.5, -24], [-8, -30], [-15, -35]]],
      [2.4, [[0.5, -29], [2, -37], [-1, -44]]],
      [1.6, [[9, -25], [16, -26], [21, -30]]],
      [1.6, [[-7, -29], [-13, -28], [-20, -31]]],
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

// ---------- ruiny: kolumny z bębnów z głowicą i bazą, łuki z osobnych bloków, pęknięcia, mech i bluszcz, gruz u stóp ----------
// kind 0 – dwa łuki z belką (prawy ułamany), 1 – jeden ułamany łuk
function skyDecRuin(x, y, s, kind) {
  const A = SKY3;
  skyDecShadow(x, y, (kind ? 22 : 36) * (s || 1));
  skyDecIn(x, y, s, () => {
    // kolumna: cx – środek, top – wysokość szczytu, w – szerokość, broken – ułamany szczyt
    const col = (cx, top, w, broken) => {
      const h = -top;
      ctx.fillStyle = A.archD;
      ctx.fillRect(cx - w / 2, top, w, h);
      ctx.fillStyle = A.arch;
      ctx.fillRect(cx - w / 2, top, w * 0.72, h);
      ctx.fillStyle = A.archL;
      ctx.fillRect(cx - w / 2 + 1, top + 1, 1.6, h - 2);
      // żłobienia
      ctx.fillStyle = "rgba(196,181,156,.55)";
      ctx.fillRect(cx - w * 0.08, top + 3, 0.9, h - 8);
      ctx.fillRect(cx + w * 0.18, top + 3, 0.9, h - 8);
      // spoiny bębnów
      ctx.fillStyle = A.archDD;
      for (let yy = top + 9; yy < -6; yy += 9) ctx.fillRect(cx - w / 2, yy, w, 1);
      // baza
      ctx.fillStyle = A.archDD;
      rr(cx - w / 2 - 2.5, -5, w + 5, 5.5, 1.5);
      ctx.fill();
      ctx.fillStyle = A.arch;
      rr(cx - w / 2 - 2.5, -5.5, w + 3.5, 3, 1.2);
      ctx.fill();
      if (broken) {
        // ukruszony szczyt
        ctx.fillStyle = A.archD;
        ctx.beginPath();
        ctx.moveTo(cx - w / 2, top);
        ctx.lineTo(cx - w / 2 + w * 0.3, top - 3);
        ctx.lineTo(cx, top - 1);
        ctx.lineTo(cx + w * 0.25, top - 4);
        ctx.lineTo(cx + w / 2, top);
        ctx.fill();
        ctx.fillStyle = A.archL;
        ctx.fillRect(cx - w / 2 + 1, top - 1.5, w * 0.35, 1.2);
      } else {
        // głowica
        ctx.fillStyle = A.archDD;
        rr(cx - w / 2 - 2.5, top - 3, w + 5, 5, 1.5);
        ctx.fill();
        ctx.fillStyle = A.archL;
        rr(cx - w / 2 - 2.5, top - 3.5, w + 4, 2.5, 1.2);
        ctx.fill();
      }
    };
    // łuk z osobnych bloków (klińców); cx, top – środek łuku; r – promień otworu; a1 – do jakiego kąta (ułamany)
    const vault = (cx, top, r, a1) => {
      const t = 8,
        n = 9;
      for (let i = 0; i < n; i++) {
        const b0 = Math.PI + (i / n) * Math.PI,
          b1 = Math.PI + ((i + 1) / n) * Math.PI - 0.03;
        if (b0 >= a1) break;
        const e = Math.min(b1, a1);
        ctx.fillStyle = i % 2 ? A.archD : A.arch;
        ctx.beginPath();
        ctx.arc(cx, top, r + t, b0, e);
        ctx.arc(cx, top, r, e, b0, true);
        ctx.fill();
        // jasny brzeg na górze klińca
        ctx.strokeStyle = A.archL;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx, top, r + t - 0.8, b0 + 0.04, e - 0.02);
        ctx.stroke();
      }
      // cień pod łukiem (spód)
      ctx.strokeStyle = A.archDD;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, top, r + 0.6, Math.PI, Math.min(a1, Math.PI * 2));
      ctx.stroke();
    };
    // bluszcz: zwisająca łodyżka z listkami
    const ivy = (sx, sy, len, sd) => {
      ctx.strokeStyle = SKY4.leafD;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(sx + sd * 2, sy + len * 0.5, sx + sd * 0.5, sy + len);
      ctx.stroke();
      for (let i = 1; i <= 4; i++) {
        const t = i / 4.4,
          px = sx + sd * 2 * Math.sin(t * Math.PI) * 0.8,
          py = sy + len * t;
        skyDecLeaf(px, py, i % 2 ? 0.5 : Math.PI - 0.5, 3.2, 1.6, i % 2 ? SKY4.leaf : SKY4.leafL);
      }
    };
    const moss = (mx, my, w) => {
      // nierówna poduszka mchu z kilku garbków i zwisającymi kępkami
      ctx.fillStyle = SKY4.leafD;
      for (const k of [-0.6, 0, 0.55]) ell(mx + k * w, my + 0.8, w * 0.42, 1.5);
      ctx.fillRect(mx - w * 0.5, my + 0.5, 1.3, 2.6);
      ctx.fillRect(mx + w * 0.3, my + 0.5, 1.2, 3.4);
      ctx.fillStyle = SKY4.leaf;
      for (const k of [-0.55, 0.05, 0.5]) ell(mx + k * w, my, w * 0.36, 1.2);
      ctx.fillStyle = SKY4.leafL;
      ell(mx - w * 0.5, my - 0.5, w * 0.2, 0.6);
    };
    const rubble = (rx, w, h) => {
      ctx.fillStyle = A.archDD;
      rr(rx, -h, w, h + 0.5, 1.3);
      ctx.fill();
      ctx.fillStyle = A.arch;
      rr(rx, -h - 0.5, w - 1.2, h - 0.8, 1.2);
      ctx.fill();
    };
    if (kind === 1) {
      const xl = -12,
        xr = 12,
        top = -36;
      vault(0, top, 8, Math.PI * 1.5);
      col(xl, top, 9);
      col(xr, top + 14, 9, true);
      // pęknięcie
      ctx.strokeStyle = A.archDD;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(xl + 1, top + 8);
      ctx.lineTo(xl - 1, top + 13);
      ctx.lineTo(xl + 1.5, top + 17);
      ctx.stroke();
      moss(-10, top - 3.5, 6);
      ivy(-14.5, top - 1, 14, -1);
      rubble(17, 7, 4);
      rubble(23, 4.5, 2.6);
      skyDecGrass(-12, 0.5, 9);
      skyDecGrass(13, 0.5, 8);
      return;
    }
    const c = [-26, 0, 26],
      top = -38;
    // ściana nad lewym łukiem (łuk w nią wpuszczony) i belka na wierzchu z ułamanym końcem
    ctx.fillStyle = A.archD;
    ctx.fillRect(-30.5, top - 18, 35, 18);
    ctx.fillStyle = "#E6DBC8";
    ctx.fillRect(-30.5, top - 18, 26, 18);
    ctx.fillStyle = A.archD;
    ctx.fillRect(-30.5, top - 12, 35, 0.9);
    ctx.fillRect(-18, top - 18, 0.9, 6);
    ctx.fillStyle = A.archDD;
    ctx.beginPath();
    ctx.moveTo(-33, top - 24);
    ctx.lineTo(4, top - 24);
    ctx.lineTo(7.5, top - 21);
    ctx.lineTo(4, top - 17.5);
    ctx.lineTo(-33, top - 17.5);
    ctx.fill();
    ctx.fillStyle = A.arch;
    ctx.fillRect(-33, top - 24.5, 36, 4.5);
    ctx.fillStyle = A.archL;
    ctx.fillRect(-33, top - 24.5, 36, 1.4);
    ctx.fillStyle = A.archD;
    for (const bx of [-21, -8]) ctx.fillRect(bx, top - 24.5, 0.9, 7);
    vault(-13, top, 9, Math.PI * 2);
    vault(13, top, 9, Math.PI * 1.55);
    col(c[0], top, 9);
    col(c[1], top, 9);
    col(c[2], top + 16, 9, true);
    // pęknięcia
    ctx.strokeStyle = A.archDD;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(c[1] + 2, top + 6);
    ctx.lineTo(c[1], top + 11);
    ctx.lineTo(c[1] + 2, top + 15);
    ctx.moveTo(-15, top - 18);
    ctx.lineTo(-13, top - 14);
    ctx.stroke();
    moss(-20, top - 25, 9);
    moss(c[2], top + 13, 4.5);
    ivy(-31, top - 18, 22, -1);
    ivy(3, top - 17, 12, 1);
    rubble(30, 8, 4.5);
    rubble(37, 5, 3);
    rubble(-40, 6, 3.5);
    skyDecGrass(-26, 0.5, 10);
    skyDecGrass(1, 0.5, 9);
    skyDecGrass(26, 0.5, 9);
  });
}

// ---------- altana: schodki, kolumny z głowicami (tylne w cieniu), fryz z ząbkami, żebrowana kopuła, latarenka i flaga ----------
function skyDecGazebo(x, y, s, w) {
  const A = SKY3;
  skyDecShadow(x, y, 34 * (s || 1));
  skyDecIn(x, y, s, () => {
    const W = 26,
      top = -34;
    // schodki (2 stopnie)
    for (const [yy, ww, hh] of [
      [-4, W + 8, 4.5],
      [-8, W + 4, 4.5],
    ]) {
      ctx.fillStyle = A.archDD;
      rr(-ww, yy, 2 * ww, hh, 1.5);
      ctx.fill();
      ctx.fillStyle = A.arch;
      rr(-ww, yy - 0.5, 2 * ww, 2.6, 1.3);
      ctx.fill();
      ctx.fillStyle = A.archL;
      ctx.fillRect(-ww + 2, yy - 0.5, ww * 0.8, 1);
    }
    // wnętrze w cieniu
    ctx.fillStyle = "#D6CCEB";
    ctx.fillRect(-W + 3, top + 3, 2 * W - 6, -8 - top - 3);
    ctx.fillStyle = "#C3B7E2"; // cień pod sklepieniem
    ctx.fillRect(-W + 3, top + 3, 2 * W - 6, 5);
    ctx.fillStyle = "#CBC0E6"; // podłoga
    ctx.fillRect(-W + 3, -12, 2 * W - 6, 4);
    // tylne kolumny (ciemniejsze, węższe)
    for (const dx of [-W / 2.2, W / 2.2]) {
      ctx.fillStyle = "#E4DCF2";
      ctx.fillRect(dx - 2, top + 3, 4, -8 - top - 3);
    }
    // przednie kolumny
    for (const dx of [-W + 3, -W / 3, W / 3, W - 3]) {
      ctx.fillStyle = A.archD;
      ctx.fillRect(dx - 3, top + 2, 6, -8 - top - 2);
      ctx.fillStyle = A.arch;
      ctx.fillRect(dx - 3, top + 2, 4, -8 - top - 2);
      ctx.fillStyle = A.archL;
      ctx.fillRect(dx - 2.4, top + 3, 1.2, -8 - top - 5);
      // głowica i baza
      ctx.fillStyle = A.archDD;
      ctx.fillRect(dx - 4, -11, 8, 3);
      ctx.fillRect(dx - 4, top + 2, 8, 2.5);
    }
    // fryz z ząbkami
    ctx.fillStyle = A.archDD;
    rr(-W - 5, top - 3, 2 * W + 10, 6, 1.5);
    ctx.fill();
    ctx.fillStyle = A.arch;
    rr(-W - 5, top - 4, 2 * W + 10, 4, 1.5);
    ctx.fill();
    ctx.fillStyle = A.archD;
    for (let xx = -W - 3; xx < W + 3; xx += 4) ctx.fillRect(xx, top + 0.6, 2, 1.6);
    ctx.fillStyle = A.archL;
    ctx.fillRect(-W - 4, top - 4, 2 * W + 6, 1.2);
    // kopuła
    const R = W + 1,
      dy = top - 4,
      Ry = R * 0.82;
    const domeP = () => {
      ctx.beginPath();
      ctx.ellipse(0, dy, R, Ry, 0, Math.PI, 0);
      ctx.closePath();
    };
    ctx.fillStyle = SKY4.domeDD;
    domeP();
    ctx.fill();
    ctx.save();
    domeP();
    ctx.clip();
    ctx.fillStyle = SKY4.domeD;
    ctx.beginPath();
    ctx.ellipse(-1.5, dy, R - 1.5, Ry - 1, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = SKY4.dome;
    ctx.beginPath();
    ctx.ellipse(-5, dy, R - 7, Ry - 3, 0, Math.PI, 0);
    ctx.fill();
    // żebra
    ctx.strokeStyle = SKY4.domeL;
    ctx.lineWidth = 2;
    for (const k of [-0.66, -0.22, 0.22, 0.66]) {
      ctx.beginPath();
      ctx.ellipse(0, dy, Math.abs(k) * R, Ry, 0, k < 0 ? Math.PI : Math.PI * 1.5, k < 0 ? Math.PI * 1.5 : Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = SKY4.domeDD;
    ctx.lineWidth = 0.8;
    for (const k of [-0.6, -0.16, 0.28, 0.72]) {
      ctx.beginPath();
      ctx.ellipse(0, dy, Math.abs(k) * R, Ry, 0, k < 0 ? Math.PI : Math.PI * 1.5, k < 0 ? Math.PI * 1.5 : Math.PI * 2);
      ctx.stroke();
    }
    // blask
    ctx.fillStyle = "rgba(255,255,255,.7)";
    ell(-R * 0.52, dy - Ry * 0.5, R * 0.14, Ry * 0.07, -0.7);
    ctx.restore();
    // obręcz u dołu kopuły
    ctx.fillStyle = SKY4.domeDD;
    rr(-R - 1, dy - 2, 2 * R + 2, 3, 1.5);
    ctx.fill();
    // latarenka
    const ty = dy - Ry;
    ctx.fillStyle = A.archD;
    ctx.fillRect(-4, ty - 6, 8, 6);
    ctx.fillStyle = A.arch;
    ctx.fillRect(-4, ty - 6, 5, 6);
    ctx.fillStyle = SKY4.domeDD;
    ctx.fillRect(-1, ty - 5, 2, 4);
    ctx.fillStyle = SKY4.domeD;
    ctx.beginPath();
    ctx.ellipse(0, ty - 6, 5.5, 4, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = SKY4.domeL;
    ell(-2, ty - 8, 1.6, 0.8, -0.5);
    skyDecFlag(0, ty - 9, 0.55, w);
  });
}

// ---------- kryształy: kamienna podstawa, 5 kryształów z trzema ściankami, blask i iskierki ----------
function skyDecCrystals(x, y, s) {
  skyDecShadow(x, y, 14 * (s || 1));
  skyDecIn(x, y, s, () => {
    // kryształ: (x podstawy, wysokość, szerokość, przechył)
    const cr = (bx, h, w, lean) => {
      const tx = bx + lean * h,
        ty = -h;
      // lewa jasna ścianka, środkowa, prawa ciemna
      ctx.fillStyle = SKY3.crysD;
      ctx.beginPath();
      ctx.moveTo(bx + w, 0);
      ctx.lineTo(bx + w + lean * h * 0.85, -h * 0.78);
      ctx.lineTo(tx, ty);
      ctx.lineTo(bx + w * 0.2, 0);
      ctx.fill();
      ctx.fillStyle = SKY3.crys;
      ctx.beginPath();
      ctx.moveTo(bx - w, 0);
      ctx.lineTo(bx - w + lean * h * 0.85, -h * 0.78);
      ctx.lineTo(tx, ty);
      ctx.lineTo(bx + w * 0.2, 0);
      ctx.fill();
      ctx.fillStyle = SKY3.crysL;
      ctx.beginPath();
      ctx.moveTo(bx - w + lean * h * 0.85, -h * 0.78);
      ctx.lineTo(tx, ty);
      ctx.lineTo(bx - w * 0.3 + lean * h * 0.5, -h * 0.45);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.8)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(bx - w * 0.55 + lean * h * 0.2, -h * 0.2);
      ctx.lineTo(bx - w * 0.6 + lean * h * 0.55, -h * 0.55);
      ctx.stroke();
    };
    cr(-9, 11, 3.2, -0.25);
    cr(9, 13, 3.4, 0.22);
    cr(-4, 18, 4, -0.08);
    cr(5, 15, 3.6, 0.1);
    cr(0.5, 24, 5, 0.02);
    // kamienie u podstawy
    for (const [sx, sw, sh] of [
      [-12, 7, 4],
      [-4, 8, 3.5],
      [5, 7, 4.2],
      [11, 6, 3.2],
    ]) {
      ctx.fillStyle = SKY4.stoneD;
      rr(sx - sw / 2, -sh, sw, sh + 0.5, 2);
      ctx.fill();
      ctx.fillStyle = SKY4.stone;
      rr(sx - sw / 2, -sh - 0.3, sw * 0.75, sh * 0.7, 1.6);
      ctx.fill();
      ctx.fillStyle = SKY4.stoneL;
      ctx.fillRect(sx - sw / 2 + 1, -sh, sw * 0.3, 0.9);
    }
    // iskierki
    ctx.fillStyle = "#FFFFFF";
    for (const [a, b, r0] of [
      [-13, -18, 1.6],
      [12, -24, 1.3],
      [3, -29, 1.1],
    ]) {
      ctx.beginPath();
      ctx.moveTo(a, b - r0 * 2);
      ctx.lineTo(a + r0 * 0.5, b);
      ctx.lineTo(a, b + r0 * 2);
      ctx.lineTo(a - r0 * 0.5, b);
      ctx.closePath();
      ctx.moveTo(a - r0 * 2, b);
      ctx.lineTo(a, b + r0 * 0.5);
      ctx.lineTo(a + r0 * 2, b);
      ctx.lineTo(a, b - r0 * 0.5);
      ctx.fill();
    }
    skyDecGrass(-14, 0.5, 6);
    skyDecGrass(14, 0.5, 6);
  });
}

// ---------- balon: czasza z 8 klinami lawenda/krem z cieniem, falbanka, liny, pleciony kosz z obręczą i workami z piaskiem ----------
function skyDecBalloon(x, y, s) {
  skyDecIn(x, y, s, () => {
    const R = 23,
      cy = -R; // y = 0 – dolny brzeg czaszy
    // liny
    ctx.strokeStyle = SKY4.basketDD;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    for (const [a, b] of [
      [-9, -6],
      [-3, -2],
      [3, 2],
      [9, 6],
    ]) {
      ctx.moveTo(a, 1);
      ctx.lineTo(b, 13);
    }
    ctx.stroke();
    // kosz: plecionka i obręcz
    ctx.fillStyle = SKY4.basketD;
    rr(-7.5, 12, 15, 10, 2.2);
    ctx.fill();
    ctx.fillStyle = SKY4.basket;
    rr(-7.5, 12, 11.5, 10, 2.2);
    ctx.fill();
    ctx.strokeStyle = SKY4.basketD;
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    for (let xx = -5; xx <= 5; xx += 2.5) {
      ctx.moveTo(xx, 14.5);
      ctx.lineTo(xx, 21);
    }
    for (let yy = 16; yy <= 20; yy += 2) {
      ctx.moveTo(-7, yy);
      ctx.lineTo(7, yy);
    }
    ctx.stroke();
    ctx.fillStyle = SKY4.basketDD;
    rr(-8.5, 11.5, 17, 3.2, 1.5);
    ctx.fill();
    ctx.fillStyle = SKY4.basketL;
    rr(-8.5, 11.2, 14, 1.6, 0.8);
    ctx.fill();
    // worki z piaskiem
    for (const sx of [-8.6, 8.6]) {
      ctx.fillStyle = "#D8C6A2";
      ell(sx, 17.5, 2, 2.6);
      ctx.fillStyle = "#BFAA82";
      ell(sx + 0.5, 18.2, 1.3, 1.8);
      ctx.fillStyle = SKY4.basketDD;
      ctx.fillRect(sx - 1, 14.4, 2, 0.8);
    }
    // czasza
    const env = () => {
      ctx.beginPath();
      ctx.moveTo(-8, 0);
      ctx.bezierCurveTo(-R * 1.18, cy + R * 0.32, -R, cy - R, 0, cy - R);
      ctx.bezierCurveTo(R, cy - R, R * 1.18, cy + R * 0.32, 8, 0);
      ctx.closePath();
    };
    ctx.fillStyle = SKY4.domeD;
    env();
    ctx.fill();
    ctx.save();
    env();
    ctx.clip();
    // kliny – na przemian lawenda i krem, węższe przy brzegach (wrażenie kuli)
    const n = 8;
    for (let i = 0; i < n; i++) {
      const u0 = -1 + (2 * i) / n,
        u1 = -1 + (2 * (i + 1)) / n,
        x0 = Math.sin((u0 * Math.PI) / 2) * R * 1.12,
        x1 = Math.sin((u1 * Math.PI) / 2) * R * 1.12;
      ctx.fillStyle = i % 2 ? SKY4.lup : SKY4.dome;
      ctx.beginPath();
      ctx.moveTo(0, cy - R - 2);
      ctx.bezierCurveTo(x0 * 1.05, cy - R * 0.9, x0 * 1.1, cy + R * 0.2, x0 * 0.35, 2);
      ctx.lineTo(x1 * 0.35, 2);
      ctx.bezierCurveTo(x1 * 1.1, cy + R * 0.2, x1 * 1.05, cy - R * 0.9, 0, cy - R - 2);
      ctx.fill();
    }
    // cień z prawej i od dołu, blask z lewej
    ctx.fillStyle = "rgba(80,60,150,.2)";
    ell(R * 0.85, cy + 2, R * 0.55, R * 1.4);
    ctx.fillStyle = "rgba(80,60,150,.14)";
    ell(0, 3, R * 1.2, R * 0.35);
    ctx.fillStyle = "rgba(255,255,255,.5)";
    ell(-R * 0.5, cy - R * 0.4, R * 0.14, R * 0.3, 0.45);
    ctx.fillStyle = "rgba(255,255,255,.35)";
    ell(-R * 0.62, cy + R * 0.05, R * 0.07, R * 0.12, 0.2);
    ctx.restore();
    // falbanka u dołu czaszy
    ctx.fillStyle = SKY4.lupD;
    rr(-9, -3, 18, 3.5, 1.5);
    ctx.fill();
    ctx.fillStyle = SKY4.dome;
    for (let xx = -7.5; xx <= 7.5; xx += 3) circ(xx, 0.8, 1.5);
    ctx.fillStyle = SKY4.yel;
    ctx.fillRect(-9, -3, 18, 1);
  });
}

// ---------- ozdoby i kształty z edytora (td/edytor.html) – pole sky.deco mapy ----------
// Każdy element: t – rodzaj, x, y – punkt na mapie, s – skala, r – obrót (stopnie), m – lustro, L – warstwa (0 za drogą, 1 przed drogą).
// Ozdoby: t = bush, sakura, lupin, daisies, pinwheel, flag, ruin0, ruin1, gazebo, crystals, balloon; v – wariant.
// Kształty: ell (rx, ry), rect (w, h, rad), poly (p – punkty względem x, y), line (p, w – grubość); c – kolor, a – krycie.
const SKY_DECO = {
  bush: (v) => skyDecBush(0, 0, 1, v),
  sakura: (v) => skyDecSakura(0, 0, 1, v),
  lupin: (v) => skyDecLupin(0, 0, 1, v),
  daisies: (v) => skyDecDaisies(0, 0, 1, v),
  pinwheel: (v) => skyDecPinwheel(0, 0, 1, (v || 0) * 0.4),
  flag: (v) => skyDecFlag(0, 0, 1, (v || 0) * 0.25),
  ruin0: () => skyDecRuin(0, 0, 1, 0),
  ruin1: () => skyDecRuin(0, 0, 1, 1),
  gazebo: (v) => skyDecGazebo(0, 0, 1, (v || 0) * 0.25),
  crystals: () => skyDecCrystals(0, 0, 1),
  balloon: () => skyDecBalloon(0, 0, 1),
  // kępa trawy (krok 3C, scena F): dwie warstwy źdźbeł, v – lustrzane przesunięcie
  grass: (v) => {
    const d = v ? -1 : 1;
    skyDecGrass(-3 * d, 0, 12, SKY4.leafD);
    skyDecGrass(3 * d, 0.5, 9, SKY4.leaf);
  },
};
// Skala bazowa ozdób na mapie (s = 1 w sky.deco) – zmierzona na referencji mapa_wzor.webp w stosunku do szerokości drogi
// (droga w referencji ok. 48 px, u nas 30 px → ×0,6), żeby proporcje ozdób do drogi i kręgów były jak na wzorze.
const SKY_DECO_K = {
  bush: 1,
  sakura: 1.35,
  lupin: 1.45,
  daisies: 1.1,
  pinwheel: 1.5,
  flag: 1.3,
  ruin0: 1.2,
  ruin1: 1.4,
  gazebo: 1.25,
  crystals: 1.25,
  balloon: 1.8,
};
// ścieżka kształtu w układzie lokalnym (bez wypełniania)
function skyShapePath(it) {
  ctx.beginPath();
  if (it.t === "ell") ctx.ellipse(0, 0, Math.max(0.5, it.rx), Math.max(0.5, it.ry), 0, 0, Math.PI * 2);
  else if (it.t === "rect") {
    const w = it.w,
      h = it.h,
      o = Math.max(0, Math.min(it.rad || 0, w / 2, h / 2));
    ctx.moveTo(-w / 2 + o, -h / 2);
    ctx.arcTo(w / 2, -h / 2, w / 2, h / 2, o);
    ctx.arcTo(w / 2, h / 2, -w / 2, h / 2, o);
    ctx.arcTo(-w / 2, h / 2, -w / 2, -h / 2, o);
    ctx.arcTo(-w / 2, -h / 2, w / 2, -h / 2, o);
    ctx.closePath();
  } else if (it.p && it.p.length) {
    ctx.moveTo(it.p[0][0], it.p[0][1]);
    for (let i = 1; i < it.p.length; i++) ctx.lineTo(it.p[i][0], it.p[i][1]);
    if (it.t === "poly") ctx.closePath();
  }
}
function skyDecoItem(it) {
  ctx.save();
  ctx.translate(it.x, it.y);
  if (it.r) ctx.rotate((it.r * Math.PI) / 180);
  const s = (it.s || 1) * (SKY_DECO_K[it.t] || 1);
  ctx.scale(it.m ? -s : s, s);
  const f = SKY_DECO[it.t];
  if (f) f(it.v || 0);
  else {
    ctx.globalAlpha *= it.a == null ? 1 : it.a;
    skyShapePath(it);
    if (it.t === "line") {
      ctx.strokeStyle = it.c;
      ctx.lineWidth = it.w || 3;
      ctx.lineCap = ctx.lineJoin = "round";
      ctx.stroke();
    } else {
      ctx.fillStyle = it.c;
      ctx.fill();
    }
  }
  ctx.restore();
}
function skyDecoLayer(L) {
  const d = TD.L.sky && TD.L.sky.deco;
  if (d) for (const it of d) if (!it.dyn && (it.L || 0) === L) skyDecoItem(it);
}
// ozdoby z polem dyn: 1 – rysowane co klatkę (tdSkyDyn w 28d): wolne kołysanie i unoszenie się, przy CALM stoją
function skyDecoDyn() {
  const d = TD.L.sky && TD.L.sky.deco;
  if (!d) return;
  const t = CALM ? 0 : T;
  for (const it of d)
    if (it.dyn) {
      const ph = it.x * 0.01;
      if (it.t === "pinwheel") skyDecoItem(Object.assign({}, it, { v: (it.v || 0) + 6 * t })); // kręci się z wiatrem
      else if (it.t === "flag") skyDecoItem(Object.assign({}, it, { v: (it.v || 0) + 14 * t })); // powiewa
      else skyDecoItem(Object.assign({}, it, { y: it.y + 2.5 * Math.sin(0.9 * t + ph), r: (it.r || 0) + 2.5 * Math.sin(0.6 * t + ph) })); // balon
    }
}
