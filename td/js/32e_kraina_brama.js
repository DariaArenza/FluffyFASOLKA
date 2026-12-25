// 32e_kraina_brama.js — Little Bean Defense: brama (wir w chmurach) i baza (okruch Kryształowego Serca z nitką włóczki) wszystkich map Krainy Wiatru; wołają je tdGate i tdBase (26a).
// 5 lampek na stopniu bazy = 5 map krainy, świeci tyle, ile map gracz wygrał. Części nieruchome rysują się raz (dmSprite, 28m).
const buGwiazdka = (x, y, q, c) => {
  ctx.fillStyle = c;
  ctx.beginPath();
  for (let k = 0; k < 8; k++) ctx.lineTo(x + Math.cos(k * 0.785) * (k % 2 ? q * 0.3 : q), y + Math.sin(k * 0.785) * (k % 2 ? q * 0.3 : q));
  ctx.fill();
};
const buKrople = (x, y, r, c) => {
  for (const [a, b, q] of [
    [-1.5, 0.2, 0.45],
    [-0.7, -0.05, 0.62],
    [0.15, -0.25, 0.72],
    [0.95, 0, 0.58],
    [1.6, 0.25, 0.4],
  ]) {
    ctx.fillStyle = c;
    circ(x + a * r, y + b * r, q * r);
  }
};
// Brama: rozdarcie w chmurach między dwoma kamiennymi łukami; z wiru wychodzą stwory, które ciągnie blask okrucha
function buBramaWir() {
  for (let k = 0; k < 4; k++)
    for (const [c, w, o] of [
      ["rgba(52,50,130,.55)", 6, 0.22],
      ["#A79FE6", 4.6, 0],
      ["#E2DCFC", 1.9, -0.12],
    ])
      for (let i = 0; i < 16; i++) {
        const u = i / 16,
          a = k * 1.571 + o + u * 3.3,
          q = 5 + 33 * u;
        ctx.fillStyle = c;
        ctx.save();
        ctx.globalAlpha = 0.35 + 0.65 * u;
        circ(Math.cos(a) * q, Math.sin(a) * q, w * (0.25 + 0.75 * u));
        ctx.restore();
      }
}
function buBramaLuk() {
  // łuk z klinów: ciemna spoina, jasne kamienie
  for (const [c, w, d] of [
    ["#9A87AC", 13, 1.2],
    [OZ_ROZ.st, 11, 0],
  ]) {
    ctx.lineJoin = "round";
    ctx.strokeStyle = c;
    ctx.lineWidth = w;
    ctx.lineCap = "butt";
    ctx.beginPath();
    ctx.moveTo(-25, 0);
    ctx.lineTo(-25, -36 + d);
    ctx.bezierCurveTo(-25, -69 + d, 25, -69 + d, 25, -36 + d);
    ctx.lineTo(25, 0);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(150,130,165,.45)";
  ctx.lineWidth = 4.6;
  ctx.beginPath();
  ctx.moveTo(27.8, 0);
  ctx.lineTo(27.8, -36);
  ctx.bezierCurveTo(27.8, -52, 18, -61, 4, -63);
  ctx.stroke();
  ctx.strokeStyle = OZ_ROZ.stL;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-28, 0);
  ctx.lineTo(-28, -36);
  ctx.bezierCurveTo(-28, -55, -14, -64, 0, -64.6);
  ctx.stroke();
  for (const m of [-1, 1]) {
    for (const h of [-11, -23, -35])
      ozLinia("#AD9BB6", 1.3, () => {
        ctx.moveTo(m * 19.8, h);
        ctx.lineTo(m * 30.4, h);
      });
    for (const [a, b, c, d] of [
      [18.6, -46.5, 25.4, -51.5],
      [10, -54.5, 13.2, -61.5],
    ])
      ozLinia("#AD9BB6", 1.3, () => {
        ctx.moveTo(m * a, b);
        ctx.lineTo(m * c, d);
      });
  }
  // gładki zwornik (zawijasy usunięte na prośbę użytkowniczki 24.12.2026)
  dmPoly(
    [
      [-9, -72],
      [9, -72],
      [6.4, -53],
      [-6.4, -53],
    ],
    "#9A87AC",
  );
  dmPoly(
    [
      [-8.4, -73],
      [8.4, -73],
      [6, -55],
      [-6, -55],
    ],
    OZ_ROZ.stL,
  );
  dmPoly(
    [
      [2, -73],
      [8.4, -73],
      [6, -55],
      [1.6, -55],
    ],
    OZ_ROZ.stD,
  );
  // cokoły, bluszcz, obłok wylewający się na drogę
  for (const m of [-1, 1]) {
    ctx.save();
    ctx.translate(m * 25, 0);
    ozWalec(2, 10, 3.8, 5, OZ_ROZ.st, OZ_ROZ.stDD, OZ_ROZ.stL);
    ctx.restore();
  }
  for (const [a, b, q] of [
    [-31, -8, 4],
    [-28, -16, 3.6],
    [-32, -24, 3.6],
    [-28, -32, 3.2],
    [-30, -41, 3],
    [31, -50, 3.2],
    [29, -42, 3],
    [32, -34, 2.8],
  ])
    ozLisc(a, b, q, b);
  dnBlossom(-31, -20, 3, "#FFFFFF", DM.core);
  dnBlossom(-29, -37, 2.6, "#FFFFFF", DM.core);
  dnBlossom(31, -45, 2.6, "#FFFFFF", DM.core);
  buKrople(0, 1, 9.6, "#B9B2EA");
  buKrople(-0.6, -0.6, 8.8, "#EEEBFE");
}
function buBrama(x, y) {
  dmIn(x, y + 13, 1.26, 0, () => {
    ctx.fillStyle = "rgba(38,44,112,.27)";
    ell(8, 3, 42, 9);
    const otw = () => {
      ctx.moveTo(-20, 0);
      ctx.lineTo(-20, -36);
      ctx.bezierCurveTo(-20, -62, 20, -62, 20, -36);
      ctx.lineTo(20, 0);
      ctx.closePath();
    };
    ctx.save();
    ctx.beginPath();
    otw();
    ctx.clip();
    const g = ctx.createRadialGradient(0, -29, 2, 0, -29, 34);
    g.addColorStop(0, "#F3EEFF");
    g.addColorStop(0.22, "#B9B0F2");
    g.addColorStop(0.6, "#6A63C4");
    g.addColorStop(1, "#3D3F90");
    ctx.fillStyle = g;
    ctx.fillRect(-24, -66, 48, 70);
    // wir: cztery ramiona chmur zwężające się do środka, powoli się obraca (przy CALM stoi)
    ctx.save();
    ctx.translate(0, -29);
    ctx.scale(0.78, 1);
    ctx.rotate(0.35 * skyT());
    dmSprite("buWir", 1.26, [-46, -46, 46, 46], buBramaWir);
    ctx.restore();
    ctx.fillStyle = "#FFFFFF";
    circ(0, -29, 3.6);
    for (const [a, b, q] of [
      [-10, -46, 1.3],
      [11, -40, 1.1],
      [-13, -20, 1],
      [9, -14, 1.4],
    ]) {
      ctx.fillStyle = "#FFF3C2";
      circ(a, b, q);
    }
    // błysk, gdy z portalu wychodzi stwór (przy CALM bez powiększania)
    if (TD.gateFx > 0) {
      const g = TD.gateFx;
      ctx.fillStyle = `rgba(243,238,255,${0.6 * g})`;
      circ(0, -29, CALM ? 16 : 12 + 16 * (1 - g));
      ctx.fillStyle = `rgba(255,255,255,${0.7 * g})`;
      circ(0, -29, CALM ? 7 : 5 + 6 * (1 - g));
    }
    ctx.restore();
    dmSprite("buLukB", 1.26, [-46, -76, 46, 12], buBramaLuk);
  });
}
// Baza: okruch Kryształowego Serca nieba w złotym uchwycie, opleciony nitką włóczki; na stopniu 5 lampek = 5 map krainy (ile – ile okruchów już mamy)
const BU_SERCE = {
  obr: [
    [0, -13],
    [-14, -27],
    [-19, -39],
    [-16.5, -49],
    [-9, -53.5],
    [-1.5, -50],
    [2.5, -44],
    [7, -49],
    [13, -47],
    [10.5, -41],
    [16.5, -36.5],
    [11, -31],
    [13, -26.5],
  ],
  sr: [-3, -36],
};
function buOkruch() {
  const O = BU_SERCE.obr,
    [cx, cy] = BU_SERCE.sr,
    T0 = ["#4F8FDE", "#5FA3E8", "#8FCDF6", "#C6ECFD", "#F2FCFF", "#D8F3FE", "#A8DCFA", "#E6C8F6", "#F4B9DE", "#B48BE0", "#8E8AE4", "#6F86DE", "#5A86DA"];
  dmPoly(
    O.map(([a, b]) => [a + 0.9, b + 1.2]),
    "#3F62B4",
  );
  O.forEach((p, i) => {
    const q = O[(i + 1) % O.length];
    dmPoly([p, q, [cx, cy]], T0[i]);
    ozLinia(T0[i], 0.5, () => {
      ctx.moveTo(cx, cy);
      ctx.lineTo(...p);
    });
  });
  // wewnętrzny szlif: jasne pole i odblask
  dmPoly(
    [
      [-11, -41],
      [-7.5, -46.5],
      [-1.4, -42.5],
      [2.2, -36.5],
      [-1.5, -26],
      [-8.6, -31.5],
    ],
    "rgba(255,255,255,.5)",
  );
  dmPoly(
    [
      [-11, -41],
      [-7.5, -46.5],
      [-4, -40],
      [-8.6, -31.5],
    ],
    "rgba(255,255,255,.65)",
  );
  ozLinia("rgba(255,255,255,.95)", 1.2, () => {
    ctx.moveTo(-18, -39);
    ctx.lineTo(-16, -48.4);
    ctx.lineTo(-9, -52.6);
    ctx.lineTo(-2, -49.4);
  });
  ozLinia("#FFD9F0", 1.3, () => O.slice(6).forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p)))); // świecący brzeg pęknięcia
}
function buBazaTyl(ile) {
  ctx.fillStyle = "rgba(38,44,112,.27)";
  ell(9, 5, 46, 12);
  const g = ctx.createRadialGradient(0, -36, 4, 0, -36, 48);
  g.addColorStop(0, "rgba(236,250,255,.95)");
  g.addColorStop(0.5, "rgba(206,232,255,.5)");
  g.addColorStop(1, "rgba(206,232,255,0)");
  ozWalec(5, 39, 13, 6, OZ_ROZ.stD, OZ_ROZ.stDD, OZ_ROZ.st);
  ozWalec(-2, 31, 10.4, 6, OZ_ROZ.st, OZ_ROZ.stD, OZ_ROZ.stL);
  // lampki na przednim brzegu stopnia
  for (let i = 0; i < 5; i++) {
    const a = Math.PI * (0.8 - i * 0.15),
      X = Math.cos(a) * 36,
      Y = 2.4 + Math.sin(a) * 12.2;
    ctx.fillStyle = OZ_ROZ.stDD;
    circ(X, Y + 0.4, 3);
    ctx.fillStyle = i < ile ? "#5FB4F0" : "#B7A8C2";
    circ(X, Y, 2.3);
    if (i < ile) {
      ctx.fillStyle = "#EFFBFF";
      circ(X - 0.6, Y - 0.7, 1);
    }
  }
  ctx.fillStyle = g;
  ctx.fillRect(-48, -84, 96, 96);
  // dwa gładkie słupy po bokach
  for (const m of [-1, 1]) {
    ctx.save();
    ctx.translate(m * 26, -5);
    ozWalec(1, 6.4, 2.5, 5, OZ_ROZ.st, OZ_ROZ.stDD, OZ_ROZ.stL);
    ozWalec(-3, 4.2, 1.7, 33, OZ_ROZ.stL, "#BBAABF", OZ_ROZ.stL);
    for (const h of [-14, -25]) ozLinia("#C9BAC6", 1.1, () => ctx.ellipse(0, h, 4.2, 1.6, 0, 0.1, 3));
    ozWalec(-35, 5.8, 2.3, 3, BU_NIEB.d, BU_NIEB.dd, BU_NIEB.l);
    ctx.restore();
  }
  // złoty uchwyt
  ozWalec(-8, 12, 4.4, 4, "#EDB95A", "#B97F3E", "#FFE09A");
  ozWalec(-12, 6, 2.3, 3, "#EDB95A", "#B97F3E", "#FFE09A");
}
function buBazaPrzod() {
  for (const m of [-1, 1]) {
    ozLinia("#B97F3E", 3.4, () => {
      ctx.moveTo(m * 4, -13);
      ctx.quadraticCurveTo(m * 13, -15, m * 12, -26);
    });
    ozLinia("#FFD67E", 1.8, () => {
      ctx.moveTo(m * 4 - 0.4, -13.6);
      ctx.quadraticCurveTo(m * 12.4, -15.4, m * 11.4, -26);
    });
  }
  // nitka włóczki: od kłębka, raz wokół okrucha
  const N = () => {
    ctx.moveTo(-25, 6);
    ctx.bezierCurveTo(-14, 10, -8, 2, -14, -10);
    ctx.bezierCurveTo(-18, -20, -4, -20, 12, -29);
  };
  ctx.save();
  ctx.translate(0.5, 1.3);
  ozLinia("rgba(90,50,90,.35)", 2.6, N);
  ctx.restore();
  ozLinia("#C95F66", 2.5, N);
  ozLinia("#F7A49C", 1.2, N);
  krKlebek(-29, 1, 6.6);
}
// hp – jaka część żyć została: okruch pęka od 3/4, 1/2 i 1/4, a na końcu szarzeje
function buBaza(x, y, ile) {
  dmIn(x, y + 13, 1.32, 0, () => {
    const hp = TD.lives === undefined ? 1 : TD.lives / TD.L.lives,
      t = skyT(),
      dr = TD.fear > 0 && TD.fear < 5 && !CALM ? 1.6 * Math.sin(50 * T) : 0;
    dmSprite("buBazaT" + ile, 1.32, [-50, -86, 58, 20], () => buBazaTyl(ile));
    dmIn(dr, -13, 1.14, 0, () => {
      ctx.translate(0, 13);
      dmSprite("buOkruch", 1.5, [-22, -57, 20, -10], buOkruch);
      if (hp <= 0.35) dmPoly(BU_SERCE.obr, "rgba(140,150,184,.6)");
      [
        [
          0.75,
          [
            [-3, -50],
            [-6, -44],
            [-2, -39],
            [-5, -34],
          ],
        ],
        [
          0.5,
          [
            [11, -46],
            [6, -40],
            [9, -35],
            [3, -31],
          ],
        ],
        [
          0.25,
          [
            [-13, -33],
            [-7, -29],
            [-9, -24],
            [-2, -19],
          ],
        ],
      ].forEach(([q, P]) => {
        if (hp <= q) ozLinia("rgba(58,72,140,.75)", 1.1, () => P.forEach((p) => ctx.lineTo(...p)));
      });
    });
    dmSprite("buBazaP", 1.32, [-40, -40, 20, 12], buBazaPrzod);
    // iskierki przygasają i wracają po kolei
    [
      [-27, -66, 3.2],
      [22, -66, 2.4],
      [1, -70, 2.8],
      [16, -22, 2],
    ].forEach(([a, b, q], i) => buGwiazdka(a, b, CALM ? q : q * (0.72 + 0.28 * Math.sin(1.6 * t + i * 1.7)), "#FFFFFF"));
    // przetrwana fala: okruch rozbłyska (TD.shine, 25)
    if (TD.shine > 0) {
      const q = TD.shine,
        a = Math.min(1, 2 * q),
        R = CALM ? 34 : 26 + 18 * (1 - q),
        g = ctx.createRadialGradient(0, -36, 2, 0, -36, R);
      g.addColorStop(0, `rgba(255,255,255,${0.85 * a})`);
      g.addColorStop(0.45, `rgba(190,238,255,${0.55 * a})`);
      g.addColorStop(1, "rgba(190,238,255,0)");
      ctx.fillStyle = g;
      circ(0, -36, R);
      if (!CALM)
        for (let i = 0; i < 7; i++) {
          const b = i * 0.898 + 0.4,
            d = 18 + 28 * (1 - q) + 3 * (i % 3);
          buGwiazdka(Math.cos(b) * d, -36 + Math.sin(b) * d * 0.9, 3.4 * a, i % 2 ? "#FFFFFF" : "#FFE9A8");
        }
    }
    // utrata życia (TD.hurt, 28g): różowo-biała poświata
    if (TD.hurt > 0) {
      const g = TD.hurt;
      ctx.fillStyle = `rgba(255,190,220,${0.5 * g})`;
      circ(0, -34, CALM ? 24 : 20 + 12 * (1 - g));
      ctx.fillStyle = `rgba(255,255,255,${0.55 * g})`;
      circ(0, -36, CALM ? 10 : 8 + 6 * (1 - g));
    }
  });
}
// ---------- podłączenie ----------
// Kraina Wiatru: mapy z KR_M (31b). Wełniana Dolina (Kraina Snu) i stara mapa 1 mają bramę i kryształ z 28n.
const buKraina = () => skyIsTop() && KR_M.some((m) => TD_LEVELS[m.lv] === TD.L);
const buOkruchy = () => KR_M.filter((m) => m.lv !== undefined && TDS.won[m.lv]).length;
