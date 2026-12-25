// 30_welna_owce.js — Little Bean Defense, mapa 3 „Wełniana Dolina”: wspólne cegiełki (loczek, kwiatek, obłoczek), owce i oczko wodne.
// Wszystkie nazwy z tej mapy zaczynają się od „we”. Domek – 30b, ozdoby – 30e, ziemia, woda i droga – 30c, ruch – 30d, układ i trasa – 24f.
// Owce mają różnić się od Chmuraka (28k): wełna w loczki-ślimaki krem–brzoskwinia–róż, kremowa buzia, rogi, kwiaty.
// loczek: kula wełny ze ślimakiem; C = [cień, środek, jasny, linia]
const weLok = (x, y, r, C, d = 1, a0 = 0) => {
  ctx.fillStyle = C[0];
  circ(x + r * 0.07, y + r * 0.1, r);
  ctx.fillStyle = C[1];
  circ(x - r * 0.04, y - r * 0.05, r * 0.93);
  ctx.fillStyle = C[2];
  circ(x - r * 0.16, y - r * 0.2, r * 0.68);
  ctx.strokeStyle = C[3];
  ctx.lineWidth = Math.max(0.9, r * 0.13);
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) {
    const u = i / 40,
      a = a0 + d * u * Math.PI * 3.3,
      q = r * (0.1 + 0.62 * u);
    ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q);
  }
  ctx.stroke();
};
const WELNA = { gora: ["#EBC6AE", "#FFF0DC", "#FFFAF0", "#F3CBAE"], sr: ["#E09A86", "#FBC9A8", "#FFE0C6", "#EBA488"], dol: ["#B981B4", "#E3AFC8", "#F3CBD8", "#C98DB8"] };
const weKwiat = (x, y, r, c) => {
  for (let i = 0; i < 5; i++) {
    const a = i * 1.2566 - 1.57;
    ctx.fillStyle = c || "#fff";
    circ(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.5);
  }
  ctx.fillStyle = "#F2B84B";
  circ(x, y, r * 0.34);
};
const weRog = (x, y, r, m) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(m, 1);
  for (const [c, dx, k] of [
    ["#B08BA8", 1.2, 1],
    ["#F4E3CB", 0, 1],
    ["#FFF8EA", -0.7, 0.45],
  ]) {
    ctx.strokeStyle = c;
    ctx.lineCap = "round";
    for (let i = 0; i < 34; i++) {
      const u = i / 34,
        a = -2.5 + u * 7.2,
        q = r * (1 - 0.78 * u);
      ctx.lineWidth = r * 0.52 * (1 - 0.62 * u) * k;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * q + dx, Math.sin(a) * q + dx);
      const a2 = a + 0.24,
        q2 = r * (1 - 0.78 * (u + 0.03));
      ctx.lineTo(Math.cos(a2) * q2 + dx, Math.sin(a2) * q2 + dx);
      ctx.stroke();
    }
  }
  ctx.strokeStyle = "#D9BFA8";
  ctx.lineWidth = 0.8;
  for (let i = 2; i < 15; i += 2) {
    const u = i / 34,
      a = -2.5 + u * 7.2,
      q = r * (1 - 0.78 * u),
      h = r * 0.2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (q - h), Math.sin(a) * (q - h));
    ctx.lineTo(Math.cos(a) * (q + h), Math.sin(a) * (q + h));
    ctx.stroke();
  }
  ctx.restore();
};
const weBuzia = (s, spi, wian) => {
  ctx.save();
  ctx.scale(s, s);
  for (const m of [-1, 1]) {
    ctx.fillStyle = "#C99A9E";
    ell(m * 19, 1, 9, 4.2, m * 0.45);
    ctx.fillStyle = "#F8C4BE";
    ell(m * 18.5, 0.4, 6.4, 2.6, m * 0.45);
  }
  ctx.fillStyle = "#D9B3A8";
  ell(0.8, 3.4, 14.4, 16.4);
  ctx.fillStyle = "#FFF1DF";
  ell(0, 2, 14, 16);
  ctx.fillStyle = "#FFFAF1";
  ell(-2.4, -1, 9.6, 11);
  ctx.fillStyle = "#FBDDD0";
  ell(0, 11, 8.4, 5.8);
  ctx.fillStyle = "rgba(244,150,150,.5)";
  ell(-9, 7, 3.2, 2.1);
  ell(9, 7, 3.2, 2.1);
  ctx.strokeStyle = "#6B4668";
  ctx.lineCap = "round";
  ctx.lineWidth = 1.5;
  for (const m of [-1, 1]) {
    if (spi) {
      ctx.beginPath();
      ctx.arc(m * 6.4, 1.6, 3.3, 0.25, Math.PI - 0.25);
      ctx.stroke();
      ctx.lineWidth = 1;
      for (const q of [0.5, 1.57, 2.6]) {
        ctx.beginPath();
        ctx.moveTo(m * 6.4 + Math.cos(q) * 3.3, 1.6 + Math.sin(q) * 3.3);
        ctx.lineTo(m * 6.4 + Math.cos(q) * 5, 1.6 + Math.sin(q) * 5);
        ctx.stroke();
      }
      ctx.lineWidth = 1.5;
    } else {
      ctx.fillStyle = "#5A3A5E";
      ell(m * 6.2, 1.6, 2.3, 3);
      ctx.fillStyle = "#fff";
      circ(m * 6.2 - 0.7, 0.5, 0.95);
    }
  }
  ctx.fillStyle = "#D98A92";
  ell(0, 9.2, 2.6, 1.7);
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(-1.9, 11.4, 1.9, 0.2, Math.PI - 0.3);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(1.9, 11.4, 1.9, 0.3, Math.PI - 0.2);
  ctx.stroke();
  for (const [x, y, r, d] of [
    [-6, -13, 6, 1],
    [6, -13, 6, -1],
    [0, -17, 6.6, 1],
  ])
    weLok(x, y, r, WELNA.gora, d, x);
  weRog(-16, -8, 8.6, -1);
  weRog(16, -8, 8.6, 1);
  if (wian)
    for (const [x, y, r, c] of [
      [-11, -15.5, 3.2, "#fff"],
      [-5.6, -19, 3.6, "#F7A98C"],
      [0, -20.6, 3.9, "#fff"],
      [5.8, -19, 3.6, "#F7A98C"],
      [11, -15.5, 3.2, "#fff"],
    ])
      weKwiat(x, y, r * 1.15, c);
  ctx.restore();
};
const weObloczek = (x, y, s, T) => {
  const C = T || ["#B9A6E2", "#DDD2F7", "#F3EDFF"];
  ctx.fillStyle = C[0];
  for (const [a, b, r] of [
    [-15, 0, 9],
    [0, -5, 13],
    [15, -1, 10],
    [25, 3, 6],
    [-24, 3, 6],
  ])
    circ(x + a * s, y + (b + 2) * s, r * s);
  ctx.fillStyle = C[1];
  for (const [a, b, r] of [
    [-15, 0, 8.4],
    [0, -5, 12.2],
    [15, -1, 9.2],
    [25, 3, 5.4],
    [-24, 3, 5.4],
  ])
    circ(x + a * s, y + b * s, r * s);
  ctx.fillStyle = C[2];
  for (const [a, b, r] of [
    [-17, -3, 5],
    [-3, -9, 7.8],
    [13, -4, 5.4],
  ])
    circ(x + a * s, y + b * s, r * s);
};
// Wielka śpiąca owca – bohaterka mapy (ok. 150 × 118). Trzy części, bo każda rusza się inaczej (30d): tułów oddycha, łączka z tulipanami kołysze się, głowa lekko się unosi.
function weOlbrzymTulow() {
  ctx.fillStyle = "rgba(58,40,130,.25)";
  ell(10, 2, 84, 17);
  // ogonek
  weLok(74, -26, 13, WELNA.sr, 1);
  const R = [
    [-34, -66, 18, 1],
    [-10, -80, 20, 1],
    [18, -82, 21, 1],
    [44, -68, 19, 1],
    [62, -46, 17, 2],
    [-52, -46, 17, 2],
    [-24, -54, 20, 1],
    [6, -60, 22, 1],
    [34, -52, 20, 2],
    [56, -24, 18, 3],
    [-46, -22, 17, 3],
    [-14, -32, 20, 2],
    [18, -34, 21, 2],
    [40, -18, 18, 3],
    [66, -12, 12, 3],
    [14, -12, 17, 3],
    [-20, -10, 16, 3],
  ];
  for (const [x, y, r, k] of R) {
    ctx.fillStyle = [WELNA.gora, WELNA.sr, WELNA.dol][k - 1][0];
    circ(x + 1, y + 3, r + 1.5);
  }
  R.forEach(([x, y, r, k], i) => weLok(x, y, r, [WELNA.gora, WELNA.sr, WELNA.dol][k - 1], i % 2 ? 1 : -1, i * 1.7));
}
function weOlbrzymLaka() {
  // trzy tulipany w barwach, których nie ma wełna ani ziemia – inaczej zlewają się z owcą
  const KO = ["#C9554F", "#EE7F6C", "#FFA88F"],
    BL = ["#3F7FC4", "#6FB2EE", "#B4DBFB"];
  for (const [x, h, [c0, c1, c2], a] of [
    [-6, 25, KO, -0.2],
    [13, 36, BL, 0],
    [32, 25, KO, 0.2],
  ]) {
    dmIn(x, -102, 1, a, () => {
      ozLinia("#4B4196", 2.6, () => {
        ctx.moveTo(0, 4);
        ctx.lineTo(0, -h + 8);
      });
      ctx.fillStyle = "#4B4196";
      ell(4.6, -h * 0.3, 6.4, 2.3, -0.75);
      ctx.fillStyle = "#6658B4";
      ell(-4.4, -h * 0.22, 5.8, 2.1, 0.75);
      // kielich: ciemny środek z trzema ząbkami, dwa boczne płatki i jaśniejszy przedni
      ctx.fillStyle = c0;
      ell(0, -h + 2, 5, 9.4);
      ctx.fillStyle = c1;
      ell(-4, -h + 3, 4, 8.6, -0.16);
      ell(4, -h + 3, 4, 8.6, 0.16);
      ctx.fillStyle = c2;
      ell(0, -h + 5, 4.2, 6.8);
      ctx.fillStyle = "rgba(255,255,255,.5)";
      ell(-4.8, -h + 1, 1.2, 4, -0.14);
    });
  }
  // wianek na wełnie zasłania podstawy łodyżek; bez fioletowej kępki – zlewała się z ziemią i krzewami
  for (const [x, y, a] of [
    [-19, -89, 2.7],
    [3, -98, -2.2],
    [24, -98, -0.9],
    [45, -88, 0.5],
  ]) {
    ctx.fillStyle = "#6658B4";
    ell(x, y, 5.4, 2.2, a);
  }
  for (const [x, y, r, c] of [
    [-15, -91, 4.6, 0],
    [-5, -96, 5, 1],
    [6, -99, 4.4, 0],
    [15, -99, 5.2, 1],
    [25, -98, 4.4, 0],
    [34, -95, 5, 1],
    [42, -90, 4.4, 0],
  ])
    weKwiat(x, y, r, c ? "#F7A488" : undefined);
}
function weOlbrzymGlowa() {
  for (const x of [-66, -40]) {
    ctx.fillStyle = "#D9B3A8";
    ell(x + 1, -2, 13, 6.4);
    ctx.fillStyle = "#FFF1DF";
    ell(x, -3.4, 12.4, 5.8);
    ctx.fillStyle = "#A9749A";
    ell(x - 9, -3, 4.4, 4.6);
  }
  ctx.save();
  ctx.translate(-52, -29);
  ctx.rotate(-0.1);
  weBuzia(1.42, 1, 1);
  ctx.restore();
  // obłok pod owcą
  weObloczek(66, 1, 0.9);
  weObloczek(20, 5, 0.75);
  weObloczek(-88, 4, 0.55);
}
// Małe owce: w – barwa wełny (WELNA), spi – zamknięte oczy, stoi – na nogach, lustro – patrzy w prawo. Rysuje je warstwa ruchoma (30d) z dwóch części: tułów i głowa.
const WE_OWCE = {
  owA: { w: "sr", stoi: 1 },
  owB: { w: "dol", spi: 1 },
  owC: { w: "gora", stoi: 1 },
  owD: { w: "sr", spi: 1 },
  owE: { w: "dol", stoi: 1 },
  owL: { w: "gora", stoi: 1, lustro: 1 },
  owR: { w: "gora", spi: 1, lustro: 1 },
};
const weNogi = (X) => {
  for (const x of X) {
    ctx.fillStyle = "#C79AA0";
    rr(x - 2.3, -10, 4.8, 11, 2);
    ctx.fill();
    ctx.fillStyle = "#8C6088";
    rr(x - 2.3, -2, 4.8, 3.4, 1.4);
    ctx.fill();
  }
};
const weRuno = (R, C) => {
  ctx.fillStyle = C[0];
  for (const [x, y, r] of R) circ(x + 0.6, y + 1.8, r + 1);
  R.forEach(([x, y, r], i) => weLok(x, y, r, C, i % 2 ? 1 : -1, i * 2));
};
function weTulow(o) {
  const d = o.stoi ? -6 : 0;
  if (o.stoi) weNogi([-10, -3, 8, 14]);
  weRuno(
    [
      [-12, -18 + d, 9],
      [2, -23 + d, 10.5],
      [15, -17 + d, 9],
      [-11, -7 + d, 8],
      [4, -10 + d, 10],
      [17, -7 + d, 8],
    ],
    WELNA[o.w],
  );
}
// głowa wokół (0,0) = środek pyszczka; miejsce na tułowiu – weGlowaXY
function weGlowa(spi) {
  weBuzia(0.72, spi, 0);
  weKwiat(5, -15, 3.4, "#fff");
  weKwiat(0, -17.5, 3, "#F7A98C");
}
const weGlowaXY = (o) => [-14, o.stoi ? -20 : -14];
const weCien = (x, w) => {
  ctx.fillStyle = TS.sh;
  ell(x, 1, w, 6);
};
// Oczko w barwach świtu; brzeg z obłoczków, w wodzie obłoczki-lilie; błyski i kręgi rysuje warstwa ruchoma (30d)
SKY_DECO.oczko = () => {
  ctx.fillStyle = "#9C88C8";
  ell(2, 3, 43, 14);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * 6.283;
    ctx.fillStyle = i % 2 ? "#CFC3EE" : "#E9E1FB";
    ell(Math.cos(a) * 38, Math.sin(a) * 11.5, 8.4, 4.8);
  }
  ctx.fillStyle = "#A47FC4";
  ell(0, 0, 33, 9.4);
  const G = ctx.createLinearGradient(-30, 0, 30, 0);
  G.addColorStop(0, "#C3AAF0");
  G.addColorStop(0.5, "#F6BFC4");
  G.addColorStop(1, "#FFD9B0");
  ctx.fillStyle = G;
  ell(0, 1.2, 31.5, 8);
  // jaśniejsza woda bliżej środka i odbite obłoczki
  ctx.fillStyle = "rgba(255,240,232,.4)";
  ell(3, 2.4, 21, 4.6);
  ctx.fillStyle = "rgba(255,255,255,.55)";
  for (const [x, y, r] of [
    [-20, 0.4, 2.4],
    [-16, -0.6, 3],
    [-11, 0.2, 2.4],
  ])
    ell(x, y, r * 1.5, r * 0.5);
  // lilie: listek i kwiat
  for (const [x, y, r, c] of [
    [-17, 5, 4.6, "#fff"],
    [19, 5.4, 3.8, "#F7A98C"],
  ]) {
    ctx.fillStyle = "#8C79CF";
    ell(x, y + 0.7, r, r * 0.42);
    ctx.fillStyle = "#B3A2E8";
    ell(x, y, r * 0.92, r * 0.38);
    weKwiat(x + 0.6, y - 1.2, r * 0.46, c);
  }
  weKwiat(-36, 5, 3.8);
  weKwiat(-30, 9, 3, "#F7A98C");
  weKwiat(37, 6, 3.6);
  weKwiat(41, 0, 2.8, "#F7A98C");
};
// Owca na pastwisku: tułów i głowa przy trawie
function wePasieTulow() {
  weNogi([-6, 1, 12, 18]);
  weRuno(
    [
      [-7, -22, 9],
      [6, -28, 10.5],
      [19, -23, 9],
      [-7, -12, 8],
      [8, -15, 10],
      [21, -12, 8],
    ],
    WELNA.dol,
  );
}
function wePasieGlowa() {
  weBuzia(0.66, 1, 0);
  weKwiat(4, -14, 3, "#fff");
}
