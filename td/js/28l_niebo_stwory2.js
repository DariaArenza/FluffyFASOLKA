// 28l_niebo_stwory2.js — Little Bean Defense: stwory z 24.12.2026 (dopisane do SKY_EN z 28k, POP_MAX i SKY_POP z 28z):
// bal Balonik, par Parasolnik, zaj Zając wietrzny, sli Ślimak obłoczny, isk Bliźniaczki iskierki, pus Siewka, kro Królowa dmuchawców.
// Tu też: skok zająca (skyJump), lód i leczenie (skyEnIce, skyEnHeal), a pod stworami – tdDrawMore: mgiełka ślimaka, nitka iskierek, spadające nasionka.
// Styl jak w 28k: płaskie plamy, bez konturu, cień od spodu, jasny odblask u góry, wszystkie patrzą w prawo.

// elipsa obrócona, z kolorem (skrót)
function skyEl(c, x, y, a, b, r) {
  ctx.fillStyle = c;
  ell(x, y, a, b, r || 0);
}
// nasionko dmuchawca: pióropusz, nóżka i ziarenko; x, y – ziarenko, s – skala, a – pochylenie
function skyFluff(x, y, s, a) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.scale(s, s);
  ctx.fillStyle = "#B9A184";
  ctx.fillRect(-0.4, -7, 0.8, 7);
  skyEl("#8A6A4A", 0, 0.6, 1.1, 2);
  // pióropusz jak mała parasolka z trzech piórek
  for (const [r, l] of [
    [-0.75, 6],
    [0.75, 6],
    [0, 7],
  ]) {
    ctx.save();
    ctx.translate(0, -7);
    ctx.rotate(r);
    skyEl(r ? "#EDE6FA" : "#FFFFFF", 0, -l / 2, 1.7, l / 2);
    ctx.restore();
  }
  ctx.restore();
}
// wysokość zająca nad drogą w czasie skoku
function skyJump(e) {
  const j = TD_EN[e.t].jump;
  return 26 * Math.sin(Math.PI * Math.min(1, Math.max(0, e.jmp / j[2])));
}
Object.assign(SKY_EN, {
  // Balonik: różowy balon w pasy z buzią, pod nim koszyk, z którego wystają kokardki trzech latawców
  bal(e, wob) {
    const sw = CALM ? 0 : 1.2 * Math.sin(2.2 * T + e.ph);
    // sznurki i koszyk
    ctx.strokeStyle = "#C98A5A";
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    for (const s of [-1, 1]) (ctx.moveTo(s * 5, 4), ctx.lineTo(s * 3.2 + sw, 11));
    ctx.stroke();
    ["#FF7F8A", "#FFCB4F", "#4FC3C9"].forEach((c, i) => skyEnPoly(c, [sw - 3 + 3 * i, 7.4 - (i % 2), sw - 1 + 3 * i, 10, sw - 3 + 3 * i, 12.4, sw - 5 + 3 * i, 10]));
    ctx.fillStyle = "#B9774A";
    rr(sw - 4.2, 10.4, 8.4, 5.4, 2);
    ctx.fill();
    ctx.fillStyle = "#DFA06A";
    rr(sw - 4.8, 9.8, 9.6, 2.2, 1.1);
    ctx.fill();
    // powłoka
    const b = () => (ctx.beginPath(), ctx.moveTo(-3.4, 7), ctx.bezierCurveTo(-15, 0, -13, -17, 0, -17), ctx.bezierCurveTo(13, -17, 15, 0, 3.4, 7), ctx.closePath());
    ctx.fillStyle = "#F0669A";
    b();
    ctx.fill();
    ctx.save();
    b();
    ctx.clip();
    skyEl("#FFD9E6", -8.6, -5, 3, 14, 0.12);
    skyEl("#FFD9E6", 8.6, -5, 3, 14, -0.12);
    skyEl("#FF8FB8", 0, -6, 4.6, 15);
    skyEl("rgba(190,50,110,.28)", 5, 6, 15, 6, -0.25);
    ctx.restore();
    skyEl("rgba(255,255,255,.75)", -5.6, -11.4, 2.6, 1.6, -0.7);
    skyEnPoly("#D14F84", [-3.6, 6, 3.6, 6, 2.4, 8.4, -2.4, 8.4]);
    skyEnEye(1.4, -5, 1.5);
    skyEnEye(6.6, -5, 1.4);
    skyEl("#F0508C", -0.8, -2.2, 1.5, 0.9);
    skyEl("#F0508C", 8.4, -2.2, 1.3, 0.9);
    ctx.strokeStyle = SKY_EN_INK;
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(4, -3.6, 1.5, 0.3, 2.8);
    ctx.stroke();
  },
  // Parasolnik: żabka w żółtym płaszczyku, nad sobą i za sobą trzyma fioletowy parasol; po zużyciu parasol jest zwinięty
  par(e, wob) {
    const st = Math.sin(8 * T + e.ph),
      open = e.icon ? 6 : e.umb;
    // nóżki
    skyEl("#5E9E46", -3, 9 - Math.max(0, st), 2.6, 1.7);
    skyEl("#5E9E46", 4, 9 - Math.max(0, -st), 2.6, 1.7);
    ctx.save();
    ctx.translate(0, -0.7 * Math.abs(st));
    // trzonek parasola
    ctx.strokeStyle = "#B07A4E";
    ctx.lineWidth = 1.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(5.4, 3);
    ctx.lineTo(open ? -4 : -5, open ? -15 : -13);
    ctx.stroke();
    // płaszczyk
    skyEl("#DFA12E", 0, 4, 7.4, 6);
    skyEl("#FFCF4D", -0.4, 3, 7, 5.6);
    skyEl("#FFE79A", -2.6, 1.4, 2.6, 2.8, 0.3);
    // głowa
    skyEl("#5E9E46", 2.6, -3.4, 6.6, 5);
    skyEl("#8CCB62", 2.4, -4.1, 6.5, 4.9);
    ctx.fillStyle = "#8CCB62";
    circ(0, -8.2, 2.7);
    circ(6, -8.2, 2.6);
    skyEl("#D9F0B8", 4, -1.6, 4.4, 2);
    skyEnEye(0.4, -8.4, 1.6);
    skyEnEye(6.4, -8.4, 1.6);
    skyEl("#F59BB8", -1, -3.2, 1.2, 0.8);
    skyEl("#F59BB8", 7.6, -3.2, 1, 0.8);
    ctx.strokeStyle = SKY_EN_INK;
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(3.6, -3.8, 2, 0.35, 2.7);
    ctx.stroke();
    // łapka na trzonku
    ctx.fillStyle = "#8CCB62";
    circ(5, 2.6, 1.8);
    ctx.save();
    ctx.translate(-4, -15);
    ctx.rotate(-0.42);
    if (open) {
      // czasza: trzy kliny i falbanka; blednie z każdym przyjętym ciosem
      const R = 15,
        h = 11.5,
        cup = () => {
          ctx.beginPath();
          ctx.moveTo(-R, 5);
          ctx.bezierCurveTo(-R, -h, R, -h, R, 5);
          for (let i = 0; i < 4; i++) ctx.quadraticCurveTo(R - R * 0.25 - i * R * 0.5, 1, R - R * 0.5 - i * R * 0.5, 5);
          ctx.closePath();
        };
      ctx.fillStyle = "#6E4FC9";
      cup();
      ctx.fill();
      ctx.save();
      cup();
      ctx.clip();
      skyEl("#A98BEA", -5.6, 3, 5.2, 12.5, 0.16);
      skyEl("#FFFFFF", 1.6, 3, 2.4, 12);
      skyEl("#8E6BDD", 9.4, 4, 4.6, 11, -0.2);
      skyEl("rgba(255,255,255,.45)", -8, -2.6, 4, 1.5, -0.6);
      ctx.restore();
      ctx.fillStyle = "#FFD45E";
      circ(0, -5.4, 1.7);
      if (!e.icon) for (let i = 0; i < open; i++) ((ctx.fillStyle = "#FFE79A"), circ((i - (open - 1) / 2) * 4.4, -11.5 + 0.35 * (i - (open - 1) / 2) ** 2, 1.6)); // ile ciosów jeszcze przyjmie
    } else {
      skyEnPoly("#6E4FC9", [-2.4, 9, 0, -7, 2.4, 9]);
      skyEnPoly("#A98BEA", [-2.4, 9, 0, -7, -0.2, 9]);
      ctx.fillStyle = "#FFD45E";
      circ(0, -7, 1.3);
    }
    ctx.restore();
    ctx.restore();
  },
  // Zając wietrzny: błękitny, długie uszy rozwiane do tyłu, ogonek z wirka wiatru; w skoku wyciągnięty
  zaj(e, wob) {
    const air = e.jmp > 0,
      st = air ? 0 : Math.sin(9 * T + e.ph),
      up = -1.6 * Math.abs(st);
    ctx.save();
    if (air) ctx.rotate(-0.3 + 0.7 * (1 - e.jmp / TD_EN.zaj.jump[2]));
    // tylna i przednia łapa
    skyEl("#5E97D9", -6 - (air ? 4 : st), 7.4, 4.4, 2, air ? 0.5 : 0);
    skyEl("#5E97D9", 5.4 + (air ? 3 : st), 7.6 - (air ? 2 : 0), 3, 1.7, air ? -0.5 : 0);
    ctx.translate(0, up);
    // ogonek-wirek
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(-10.5, 0.4, 2.8, 0.4, 5);
    ctx.stroke();
    // uszy
    const er = 0.12 * Math.sin(6 * T + e.ph) - (air ? 0.25 : 0);
    for (const [x, c, c2, r] of [
      [2, "#5E97D9", "#D88FB4", -1.02],
      [5, "#8FC0F4", "#FFC2DA", -0.68],
    ]) {
      ctx.save();
      ctx.translate(x, -7);
      ctx.rotate(r + er);
      skyEl(c, 0, -7, 2.7, 8);
      skyEl(c2, 0.2, -6.6, 1.2, 5.6);
      ctx.restore();
    }
    // tułów
    skyEl("#5E97D9", -2, 2.6, 8.6, 5.8);
    skyEl("#8FC0F4", -2, 1.7, 8.4, 5.4);
    skyEl("#E4F2FF", 0.6, 4.2, 5, 2.6);
    skyEl("#B9DAFB", -5, -0.8, 3.4, 1.8, -0.4);
    // głowa
    skyEl("#5E97D9", 6.6, -3.6, 5.6, 5);
    skyEl("#8FC0F4", 6.4, -4.2, 5.5, 4.9);
    skyEl("#E4F2FF", 9, -2.2, 3, 2.3);
    skyEnEye(8, -5, 1.5);
    skyEl("#E8719B", 11.6, -3, 1, 0.8);
    skyEl("#FFA9C8", 5.2, -2.2, 1.4, 0.9);
    ctx.restore();
    if (air && !CALM) {
      ctx.strokeStyle = "rgba(255,255,255,.85)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (const y of [-3, 3, 8]) (ctx.moveTo(-17, y), ctx.lineTo(-27 + Math.abs(y - 3), y));
      ctx.stroke();
    }
  },
  // Ślimak obłoczny: brzoskwiniowe ciałko, muszla z kremowo-różowego obłoku ze spiralą
  sli(e, wob) {
    const s = 0.6 * Math.sin(3 * T + e.ph);
    // stopa i szyja
    ctx.fillStyle = "#E08E6C";
    ctx.beginPath();
    ctx.moveTo(-16 - s, 9);
    ctx.quadraticCurveTo(-6, 4, 6, 5);
    ctx.quadraticCurveTo(7, -4, 12, -5);
    ctx.quadraticCurveTo(18, -4, 16.5, 3);
    ctx.quadraticCurveTo(16, 9, 11, 9.4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#FFBC98";
    ctx.beginPath();
    ctx.moveTo(-14 - s, 8);
    ctx.quadraticCurveTo(-5, 3.6, 6.4, 4);
    ctx.quadraticCurveTo(7, -5, 12, -5.8);
    ctx.quadraticCurveTo(17.4, -5, 15.8, 1.6);
    ctx.quadraticCurveTo(15, 7, 10, 7.4);
    ctx.closePath();
    ctx.fill();
    // czułki
    ctx.strokeStyle = "#FFBC98";
    ctx.lineWidth = 1.7;
    ctx.lineCap = "round";
    ctx.beginPath();
    (ctx.moveTo(11, -4), ctx.lineTo(9.6 + s, -11));
    (ctx.moveTo(14, -4), ctx.lineTo(16 + s, -10.4));
    ctx.stroke();
    skyEnEye(9.6 + s, -11.6, 1.9);
    skyEnEye(16 + s, -11, 1.9);
    skyEl("#F58C8C", 10.6, 1, 1.5, 0.9);
    ctx.strokeStyle = SKY_EN_INK;
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(13.6, -0.6, 1.5, 0.3, 2.6);
    ctx.stroke();
    // muszla-obłok
    const P = [
      [-11, 1, 5],
      [-9, -6, 5.4],
      [-3, -10, 6],
      [4, -6.4, 5],
      [4.6, 0.4, 4.6],
      [-3, -2, 8],
    ];
    ctx.fillStyle = "#D79CC6";
    for (const [x, y, r] of P) circ(x, y + 1.4, r);
    ctx.fillStyle = "#F9D3E6";
    for (const [x, y, r] of P) circ(x, y, r - 0.4);
    ctx.fillStyle = "#FFF6EE";
    circ(-9.6, -7.6, 3.4);
    circ(-3.6, -11.6, 4);
    circ(2.6, -8, 2.6);
    // spirala
    ctx.strokeStyle = "#E58FBC";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 26; i++) {
      const a = 0.4 + i * 0.36,
        r = 0.8 + i * 0.24;
      ctx.lineTo(-3 + r * Math.cos(a), -2.4 + r * 0.92 * Math.sin(a));
    }
    ctx.stroke();
  },
  // Bliźniaczka iskierka: gwiazdka z buzią i ognikiem; jedna złota, druga malinowa
  isk(e, wob) {
    const g = e.icon ? 0 : e.twB,
      [c, cD, cL] = g ? ["#FF86B4", "#D94F88", "#FFD6E6"] : ["#FFC93E", "#E59A1E", "#FFF0B0"],
      t = CALM ? 0 : T,
      star = (r, dy) => {
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = -1.57 + i * 0.6283 + 0.1 * Math.sin(5 * t + e.ph),
            d = i % 2 ? r * 0.62 : r;
          ctx.lineTo(d * Math.cos(a), dy + d * Math.sin(a));
        }
        ctx.closePath();
        ctx.lineJoin = "round";
        ctx.lineWidth = 3;
        ctx.fill();
        ctx.stroke();
      };
    // ognik za gwiazdką
    for (const [l, w, a] of [
      [17, 4.4, 0.4],
      [12, 3, 0.75],
    ]) {
      ctx.globalAlpha *= a;
      skyEnPoly(cL, [-2, -w, -l - 1.6 * Math.sin(12 * t + e.ph), 1, -2, w + 1]);
      ctx.globalAlpha /= a;
    }
    ctx.fillStyle = ctx.strokeStyle = cD;
    star(8, 1);
    ctx.fillStyle = ctx.strokeStyle = c;
    star(7.6, 0);
    skyEl(cL, -2, -3.8, 2.6, 1.5, -0.5);
    skyEnEye(0, -0.4, 1.4);
    skyEnEye(4.4, -0.4, 1.4);
    skyEl(g ? "#E8508C" : "#FF9A6B", -2, 2, 1.2, 0.8);
    skyEl(g ? "#E8508C" : "#FF9A6B", 5.8, 2, 1.1, 0.8);
    ctx.strokeStyle = SKY_EN_INK;
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(2.2, 1, 1.5, 0.2, 2.9);
    ctx.stroke();
    if (e.icon) {
      // na obrazku widać obie siostry
      ctx.save();
      ctx.translate(-9, -7);
      ctx.scale(0.62, 0.62);
      SKY_EN.isk({ ph: 1, twB: 1 }, 0);
      ctx.restore();
    }
  },
  // Siewka: brązowe ziarenko z buzią, na głowie dwa listki, drepcze
  pus(e, wob) {
    const st = Math.sin(11 * T + e.ph);
    skyEl("#7A5638", -2.4, 6.6 - Math.max(0, st), 1.8, 1.2);
    skyEl("#7A5638", 2.8, 6.6 - Math.max(0, -st), 1.8, 1.2);
    ctx.save();
    ctx.translate(0, -Math.abs(st));
    ctx.fillStyle = "#6FA842";
    ctx.fillRect(-0.7, -9, 1.4, 4);
    skyEl("#6FA842", -4, -10.4, 4, 2.1, 0.5 + 0.1 * st);
    skyEl("#9AD15C", 4, -10.8, 4.4, 2.2, -0.5 - 0.1 * st);
    skyEl("#8F6442", 0, 1.2, 5.6, 6);
    skyEl("#C08D5E", 0, 0.4, 5.4, 5.8);
    skyEl("#E2B98A", -1.8, -2.4, 1.8, 1.4, -0.5);
    skyEnEye(0, 0, 1.3);
    skyEnEye(3.6, 0, 1.2);
    skyEl("#F2917F", -1.6, 2.2, 1.1, 0.7);
    skyEl("#F2917F", 4.6, 2.2, 0.8, 0.7);
    ctx.restore();
  },
  // Boss Królowa dmuchawców: suknia z liści, twarz w żółtym kwiecie mlecza, korona, peleryna z puchu, w ręku berło z nasionkiem
  kro(e, wob) {
    const t = CALM ? 0 : T,
      sw = Math.sin(1.8 * t + (e.ph || 0)),
      near = e.seedCd !== undefined && e.seedCd < 1 ? 1 - Math.max(0, e.seedCd) : 0;
    // peleryna z puchu (za suknią)
    const cape = [
      [-19, 14, 8],
      [-22, 5, 7.6],
      [-18, -4, 7.4],
      [-12, -11, 6.6],
      [-11, 18, 8],
      [-13, 6, 11],
    ];
    ctx.fillStyle = "#C9BCE8";
    for (const [x, y, r] of cape) circ(x + sw, y + 1.8, r);
    ctx.fillStyle = "#F6F1FF";
    for (const [x, y, r] of cape) circ(x + sw, y, r - 0.4);
    ctx.fillStyle = "#FFFFFF";
    circ(-20 + sw, 3, 5);
    circ(-15 + sw, -6, 4.6);
    for (const [x, y, a] of [
      [-29, 12, -1.1],
      [-29, 1, -1.3],
      [-23, -9, -0.9],
    ])
      skyFluff(x + 1.6 * sw, y, 0.8, a);
    // suknia: warstwy liści
    const leaf = (c, x, y, l, w, a) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(w, l * 0.45, 0, l);
      ctx.quadraticCurveTo(-w, l * 0.45, 0, 0);
      ctx.fill();
      ctx.restore();
    };
    for (const [x, a] of [
      [-6, 0.62],
      [8, -0.62],
      [-3, 0.3],
      [6, -0.3],
      [1, 0],
    ])
      leaf("#3F8A45", x, -2, 29, 9, a + 0.03 * sw);
    for (const [x, a] of [
      [-4, 0.46],
      [6, -0.46],
      [1, 0.02],
    ])
      leaf("#62B255", x, -3, 25, 7.6, a + 0.03 * sw);
    for (const [x, a] of [
      [-2, 0.26],
      [4, -0.26],
    ])
      leaf("#94D26A", x, -3, 18, 5, a);
    // złoty pas i gorset
    skyEl("#3F8A45", 1, 0, 8, 7);
    skyEl("#62B255", 0.4, -1, 7.2, 6.4);
    ctx.fillStyle = "#F4C74F";
    rr(-5.6, 3, 13, 2.8, 1.4);
    ctx.fill();
    // kwiat mlecza wokół twarzy: trzy rzędy płatków
    const petals = (c, n, r, l, w, off) => {
      ctx.fillStyle = c;
      for (let i = 0; i < n; i++) {
        const a = off + (i * 6.283) / n;
        ell(2 + r * Math.cos(a), -17 + r * 0.95 * Math.sin(a), l, w, a);
      }
    };
    petals("#E08A1E", 16, 12, 5.4, 2.6, 0.1);
    petals("#F9B52B", 16, 10.4, 5.2, 2.6, 0.3);
    petals("#FFD84F", 14, 8.4, 4.6, 2.4, 0.1);
    // twarz
    skyEl("#F0C9A4", 3, -16, 8.4, 7.8);
    skyEl("#FFE8CF", 2.8, -16.8, 8.2, 7.6);
    skyEl("#FFA08E", -1.6, -13.4, 1.9, 1.2);
    skyEl("#FFA08E", 9, -13.4, 1.6, 1.2);
    // oczy z powieką – dumna mina
    for (const x of [1, 7]) {
      skyEnEye(x, -16.6, 1.9);
      ctx.fillStyle = "#7FB24E";
      ctx.beginPath();
      ctx.arc(x, -17.2, 2.4, Math.PI * 1.02, -0.05);
      ctx.fill();
    }
    ctx.strokeStyle = "#B5483F";
    ctx.lineWidth = 1.3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(4.4, -13.6, 2, 0.3, 2.8);
    ctx.stroke();
    // korona
    skyEnPoly("#D99B26", [-4, -27, -5.6, -35, -1.4, -31, 1.8, -38, 5, -31, 9.2, -35, 7.6, -27]);
    skyEnPoly("#FFD45E", [-4, -28, -5.6, -35, -1.4, -31, 1.8, -38, 2, -28]);
    ctx.fillStyle = "#FF7FA6";
    circ(1.8, -30.4, 1.6);
    ctx.fillStyle = "#FFF3C4";
    for (const [x, y] of [
      [-5.6, -35],
      [1.8, -38],
      [9.2, -35],
    ])
      circ(x, y, 1.3);
    // ręka z berłem – berło rozjaśnia się przed rozsianiem
    ctx.strokeStyle = "#FFE8CF";
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(6, -3);
    ctx.quadraticCurveTo(13, -1, 17, -4 + sw);
    ctx.stroke();
    ctx.strokeStyle = "#6FA842";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(16, 10 + sw);
    ctx.lineTo(19, -16 + sw);
    ctx.stroke();
    if (near) ((ctx.fillStyle = `rgba(255,240,150,${0.6 * near})`), circ(19.4, -22 + sw, 11));
    for (const a of [-0.7, 0, 0.7]) skyFluff(19.2, -15 + sw, 0.95, a + 0.1);
    skyEl("#FFE8CF", 17.4, -4 + sw, 2.4, 2.2);
  },
});
// ---------- znikanie ----------
Object.assign(POP_MAX, { bal: 0.6, par: 0.7, zaj: 0.6, sli: 0.8, isk: 0.5, pus: 0.5, kro: 1.4 });
Object.assign(SKY_POP, {
  // pęknięty balon: strzępki i biały błysk
  bal(p, o, a) {
    ctx.globalAlpha = 0.8 * a * a;
    ctx.fillStyle = "#FFFFFF";
    circ(0, -5, 7 + 9 * o);
    ctx.globalAlpha = Math.min(1, 2 * a);
    for (let i = 0; i < 9; i++) {
      const b = i * 0.698,
        d = 7 + 17 * o;
      ctx.save();
      ctx.translate(Math.cos(b) * d, -5 + Math.sin(b) * d * 0.85 + 10 * p * p);
      ctx.rotate(b + 4 * p);
      skyEl(["#F0669A", "#FFD9E6", "#FF8FB8"][i % 3], 0, 0, 4, 1.8);
      ctx.restore();
    }
  },
  // parasol odlatuje z wiatrem
  par(p, o, a) {
    ctx.globalAlpha = Math.min(1, 1.6 * a);
    skyEnPuff(0, 0, 9 + 5 * o, "#FFF6D8", "#EBCF8A");
    ctx.save();
    ctx.translate(-4 - 14 * o, -14 - 24 * o);
    ctx.rotate(-0.4 + 1.2 * p);
    ctx.fillStyle = "#8E6BDD";
    ctx.beginPath();
    ctx.ellipse(0, 0, 13, 10, 0, Math.PI, 0);
    ctx.fill();
    skyEl("#FFFFFF", 0, -4, 1.8, 5);
    ctx.fillStyle = "#B07A4E";
    ctx.fillRect(-0.7, 0, 1.4, 11);
    ctx.restore();
  },
  // zając rozwiewa się w wirki
  zaj(p, o, a) {
    ctx.globalAlpha = Math.min(1, 1.7 * a);
    ctx.lineCap = "round";
    for (let i = 0; i < 3; i++) {
      const x = [-9, 8, 0][i] * (0.6 + o),
        y = [2, 0, -9][i] * (0.6 + o),
        r = 4.6 + 2 * o;
      ctx.strokeStyle = ["#8FC0F4", "#C9E2FC", "#FFFFFF"][i];
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(x, y, r, 5 * p + i, 5 * p + i + 4.4);
      ctx.stroke();
    }
  },
  sli(p, o, a) {
    ctx.globalAlpha = Math.min(1, 1.5 * a);
    skyEnPuff(0, -9 * o, 13 + 5 * o, "#FFF0F6", "#EDB9D6");
    skyEnPuff(-11 - 7 * o, -2 * o, 7, "#F9D3E6", "#DDA0C6");
    skyEnPuff(11 + 7 * o, -4 * o, 7, "#F9D3E6", "#DDA0C6");
  },
  isk(p, o, a) {
    ctx.globalAlpha = Math.min(1, 1.8 * a);
    for (let i = 0; i < 7; i++) {
      const b = i * 0.898,
        d = 4 + 17 * o;
      ctx.fillStyle = ["#FFC93E", "#FF86B4", "#FFF0B0"][i % 3];
      tdStar(Math.cos(b) * d, Math.sin(b) * d, 3.4 * (1 - 0.5 * p));
    }
  },
  pus(p, o, a) {
    ctx.globalAlpha = Math.min(1, 1.8 * a);
    skyEnPuff(0, -3 * o, 7 + 3 * o, "#F1E2CC", "#CDB089");
    for (const s of [-1, 1]) skyEl("#9AD15C", s * (4 + 8 * o), -8 - 8 * o + 10 * p * p, 3.8, 1.9, s * (0.5 + 3 * p));
  },
  // królowa rozsypuje się w obłok nasionek, które odlatują z wiatrem, a korona spada
  kro(p, o, a) {
    ctx.globalAlpha = Math.min(1, 1.6 * a);
    skyEnPuff(0, -6 - 6 * o, 22 + 8 * o, "#FFFFFF", "#D8CFF2");
    skyEnPuff(-20 - 8 * o, 4 - 6 * o, 13, "#FFFFFF", "#D8CFF2");
    skyEnPuff(20 + 8 * o, 3 - 6 * o, 13, "#FFFFFF", "#D8CFF2");
    for (let i = 0; i < 16; i++) {
      const b = i * 2.4,
        d = (8 + (i % 5) * 4) * (0.6 + 2.1 * o);
      skyFluff(d * Math.cos(b) + 26 * p * p, -10 + d * 0.7 * Math.sin(b) - 26 * p, 1.1, 0.5 * Math.sin(b + 3 * p));
    }
    for (let i = 0; i < 8; i++) skyEl(i % 2 ? "#FFD84F" : "#F9B52B", 30 * o * Math.cos(i * 0.785), -14 + 24 * o * Math.sin(i * 0.785) + 22 * p * p, 4.6, 2.2, i + 4 * p);
    ctx.save();
    ctx.translate(2, -34 + 40 * p * p);
    ctx.rotate(1.4 * p);
    skyEnPoly("#FFD45E", [-6, 5, -8, -4, -3, 0, 0, -7, 3, 0, 8, -4, 6, 5]);
    ctx.restore();
  },
});
// ---------- znaki stanu ----------
// leczenie w mgiełce ślimaka: zielone plusiki
function skyEnHeal(x, y, r, ph) {
  for (let i = 0; i < 2; i++) {
    const p = CALM ? 0.4 : (0.9 * T + ph + 0.5 * i) % 1,
      px = x + (i ? 0.7 : -0.7) * r,
      py = y - r * 0.4 - 10 * p;
    ctx.fillStyle = `rgba(74,190,110,${1 - p})`;
    ctx.fillRect(px - 2.6, py - 0.9, 5.2, 1.8);
    ctx.fillRect(px - 0.9, py - 2.6, 1.8, 5.2);
  }
}
// zatrzymany mrozem: bryłka lodu wokół stwora
function skyEnIce(e, x, y, r) {
  const a = Math.min(1, e.ice / 0.2),
    q = r + 4;
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha *= a;
  skyEnPoly("rgba(150,215,250,.55)", [-q, q * 0.7, -q * 0.9, -q * 0.5, -q * 0.3, -q, q * 0.5, -q * 0.95, q, -q * 0.3, q * 0.9, q * 0.75, 0, q]);
  skyEnPoly("rgba(255,255,255,.7)", [-q * 0.9, -q * 0.5, -q * 0.3, -q, -q * 0.1, -q * 0.6, -q * 0.6, -q * 0.05]);
  skyEnPoly("rgba(230,248,255,.6)", [q * 0.5, -q * 0.95, q, -q * 0.3, q * 0.45, -q * 0.35]);
  ctx.restore();
}
// ---------- pod stworami: mgiełka, nitka iskierek, nasionka ----------
function tdDrawMore() {
  for (const f of TD.fog) {
    const a = Math.min(1, f.t / 0.4, (f.max - f.t) / 1.2),
      s = CALM ? 0 : 1.5 * Math.sin(1.4 * T + f.ph);
    ctx.globalAlpha = 0.5 * a;
    skyEl("#F3C3DD", f.x + s, f.y + 2, f.r * 0.9, f.r * 0.5);
    ctx.globalAlpha = 0.62 * a;
    skyEl("#FFF1F8", f.x - 5 + s, f.y - 1, f.r * 0.55, f.r * 0.33);
    skyEl("#FFF1F8", f.x + 7 + s, f.y, f.r * 0.45, f.r * 0.28);
  }
  ctx.globalAlpha = 1;
  // iskrząca nitka łączy siostry – widać, które to para
  for (const e of TD.enemies) {
    if (e.t !== "isk" || e.twB || !e.tw || e.tw.hp <= 0) continue;
    const o = e.tw;
    if (Math.hypot(o.x - e.x, o.y - e.y) > 130) continue;
    ctx.fillStyle = "rgba(255,214,110,.9)";
    for (let i = 1; i < 6; i++) {
      const p = CALM ? i / 6 : (i / 5 + 0.5 * T) % 1;
      circ(e.x + (o.x - e.x) * p, e.y - 7 + (o.y - e.y) * p + 5 * Math.sin(Math.PI * p), 1.3);
    }
  }
  // nasionka królowej: lecą na parasolkach, przed końcem wyrasta listek
  for (const s of TD.seeds) {
    if (s.t < 0) continue;
    const p = Math.min(1, s.t / 1.2);
    if (p < 1) skyFluff(s.x0 + (s.x - s.x0) * p + (CALM ? 0 : 5 * Math.sin(6 * p)), s.y0 + (s.y - s.y0) * p - 18 * Math.sin(Math.PI * p), 1.2, 0.3 * Math.sin(5 * p));
    else {
      const g = Math.min(1, (s.t - 1.2) / 0.5);
      skyEl("rgba(120,86,56,.55)", s.x, s.y + 4, 6, 2.6);
      skyEl("#6FA842", s.x - 3 * g, s.y + 2 - 5 * g, 4 * g, 2 * g, 0.5);
      skyEl("#9AD15C", s.x + 3 * g, s.y + 2 - 5 * g, 4 * g, 2 * g, -0.5);
    }
  }
}
