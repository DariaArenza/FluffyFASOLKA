// 24d_niebo_mapa2.js — Little Bean Defense, mapa 2 ze zwrotnicą (w budowie, krok 6 w docs/td_podniebne_krolestwo.md).
// Ładuje się przed 24b (TD_LEVELS dokłada ją na końcu). Testerzy jej nie widzą: jest na liście tylko pod adresem td/index.html?mapa2.
// Wygląd: wyspy na obłokach z różową trawą (28l), niebo o zachodzie, tło w kodzie (28n), ozdoby-dmuchawce (28m, rozstawienie: sky.deco).
// Dwie trasy: A – góra (krótsza, z wiatrem), B – dół (dłuższa). Wspólny początek do rozwidlenia i wspólny koniec od złączenia.
const TD_TEST2 = /[?&]mapa2\b/.test(location.search);
const TD_MAPA2 = (() => {
  const start = [
      [930, 215],
      [865, 215, ""],
      [835, 250, ""],
      [770, 250, ""], // rozwidlenie
    ],
    end = [
      [180, 215, ""],
      [120, 255, ""],
      [120, 370, "b"], // wodospad
      [165, 415, ""],
      [165, 470, ""],
      [88, 470, ""],
    ],
    // wyspa z listy elips [x, y, rx, ry] – szkic kształtu (sky.blob)
    isle = (list) => ({ g: list.map((e) => ["e", ...e]) });
  return {
    id: "niebo2",
    test: 1, // w budowie: od razu odblokowana
    name: "Ogród dmuchawców",
    sub: "Średnia · zwrotnica i dwie drogi, 20 fal",
    w: 960,
    h: 540,
    look: "sky",
    thumb: [0.113, 0.52, 0.45],
    diff: 2,
    waves: 20,
    hpMul: 1.4, // symulacja 23.12.2026: jedna droga ledwo wystarcza, mądre przestawianie zwrotnicy wygrywa
    hpq: 0.035,
    bossMul: 0.6,
    coins: 200,
    lives: 20,
    perWave: 1,
    winBonus: 5,
    mid: [],
    final: ["boss"],
    first: [2, 4, 6, 9],
    A: skyPath([
      ...start,
      [770, 150, "s"],
      [700, 95, ""],
      [610, 95, ""],
      [565, 150, ""],
      [430, 150, "+"], // z wiatrem – szybciej
      ["loop", 36, 40, -1, ""],
      [270, 150, ""],
      [270, 215, "s"], // złączenie
      ...end,
    ]),
    B: skyPath([
      ...start,
      [770, 345, "s"],
      [835, 395, ""],
      [835, 465, "s"],
      [695, 465, ""],
      ["loop", 38, 42, -1, ""],
      [560, 465, ""],
      [505, 410, ""],
      [505, 330, "s"],
      [425, 290, ""],
      [350, 335, ""],
      [350, 410, "s"],
      [270, 445, ""],
      [270, 215, "s"], // złączenie
      ...end,
    ]),
    fork: { at: [770, 250], names: ["droga górą", "droga dołem"] },
    gate: [930, 215],
    base: [66, 470],
    mouse: [24, 474],
    pads: [
      // przy obu drogach
      [865, 325],
      [855, 150],
      [425, 220],
      [195, 310],
      [188, 143],
      [232, 504],
      // tylko góra
      [690, 175],
      [575, 220],
      skyLoopHole([430, 150], [-1, 0], 36, 40, -1),
      // tylko dół
      [428, 375],
      skyLoopHole([695, 465], [-1, 0], 38, 42, -1),
    ],
    sky: {
      st: "oblok", // jeden styl platform na całej mapie (SKY_ST w 28l), także wysepki pod kręgi
      // barwy zachodu słońca podmieniane w SKY (skyPal w 28); bg: "ogrod" – tło rysowane w kodzie (28n); niebo bez różu, żeby trawa się odcinała
      bg: "ogrod",
      seeds: 1, // nasionka płynące z wiatrem (dmDrift, 28m)
      pal: { bgA: 1, sky1: "#BBBBF0", sky2: "#E6D9F3", sky3: "#FFD9A8", seaEdge: "#FFDFA0", cloud: "#F3F9FF", cloudS: "#D8E8FA", cloudS2: "#C3DAF6", moss: "#EFA9C6", mossL: "#F9CBDD" },
      blob: 1, // elipsy zlane w jeden naturalny brzeg (skyBlob, 28l)
      // osobne, płaskie wyspy z prześwitami nieba; między nimi mostki i wolne schody (lekkość jak na mapie 1)
      isles: [
        isle([[914, 222, 58, 26], [946, 212, 40, 24], [866, 206, 36, 20], [866, 228, 34, 22]]), // A portal
        isle([[764, 254, 40, 26], [736, 262, 34, 22]]), // B zwrotnica
        isle([[655, 94, 84, 30], [602, 100, 42, 28], [704, 84, 44, 26]]), // C
        isle([[508, 150, 64, 27], [468, 132, 34, 24]]), // D wiatr
        isle([[390, 104, 58, 46], [392, 64, 47, 41], [322, 130, 46, 19], [346, 146, 48, 24]]), // E zawijas 1
        isle([[256, 202, 48, 30], [230, 182, 40, 22], [208, 216, 40, 22]]), // F złączenie
        Object.assign(isle([[120, 256, 48, 27], [80, 252, 36, 20]]), { pale: 1 }), // G wodospad – bledsze obłoki
        isle([[826, 396, 40, 26], [842, 438, 34, 38], [814, 464, 50, 26], [914, 446, 76, 31]]), // L
        isle([[655, 398, 68, 74], [672, 462, 58, 26], [706, 452, 34, 24], [600, 462, 56, 26], [568, 448, 36, 20]]), // K zawijas 2
        isle([[516, 418, 34, 26]]),
        isle([[428, 292, 60, 25], [356, 294, 54, 24], [492, 300, 36, 21], [354, 322, 30, 18]]), // J
        isle([[318, 414, 50, 28], [274, 446, 42, 27]]), // I
        isle([[251, 350, 47, 23]]), // półpiętro schodów
        isle([[118, 474, 88, 29], [166, 424, 36, 28], [60, 478, 52, 25], [128, 388, 32, 18], [128, 440, 38, 32], [192, 454, 32, 20]]), // H baza
      ],
      // sceny – litery jak na docs/ref_podniebne/plan_ozdob_mapy2.png; dyn: 1 – kołyszą się (dmDyn, 28m), L: 1 – przed drogą,
      // z: 1 – (razem z dyn) wysoka ozdoba przed drogą: może na nią nachodzić, stwory dalej od widza przechodzą za nią
      deco: [
        // A – portal: trawy pampasowe i krzaki po bokach łuku, kępa z przodu
        { t: "dmPampas", x: 884, y: 197, s: 0.6 },
        { t: "dmBush", x: 860, y: 200, s: 0.62 },
        { t: "dmPampas", x: 953, y: 206, s: 0.6 },
        { t: "dmGold", x: 886, y: 247, s: 0.75, L: 1 },
        // B – zwrotnica: dmuchawiec pokazuje otwartą drogę
        { t: "dmFork", x: 736, y: 264, s: 0.82, dyn: 1, z: 1 },
        // C – prawa górna, duża scena: drzewo, pod nim krzaki i dzwonki, obok trzy dmuchawce
        { t: "dmTree", x: 616, y: 76, s: 1.15, dyn: 1 },
        { t: "dmBush", x: 586, y: 83, s: 0.75 },
        { t: "dmBells", x: 645, y: 77, s: 0.6 },
        { t: "dmTrio", x: 692, y: 76, s: 0.78, dyn: 1 },
        { t: "dmBush", x: 722, y: 83, s: 0.8 },
        // D – wiatr: zgięte dmuchawce za pasem, dzwonki wietrzne przy krzaku
        { t: "dmBush", x: 484, y: 117, s: 0.6 },
        { t: "dmChime", x: 461, y: 118, s: 0.85 },
        { t: "dmBent", x: 517, y: 135, s: 0.78, dyn: 1 },
        // E – zawijas 1, główna ozdoba: olbrzymi dmuchawiec z krzakami i mleczami u stóp
        { t: "dmBush", x: 344, y: 120, s: 0.7 },
        { t: "dmGiant", x: 320, y: 131, s: 1.05, dyn: 1, z: 1 },
        // F – złączenie: zamknięte pąki
        { t: "dmBuds", x: 228, y: 178, s: 0.7 },
        // G – wodospad: trawy pampasowe i kamyki
        { t: "dmPampas", x: 72, y: 262, s: 0.66, L: 1 },
        // H – baza: dmuchawce za łukiem, lampa, kępa z przodu
        { t: "dmTrio", x: 126, y: 450, s: 0.55, v: 1, dyn: 1 },
        { t: "dmLamp", x: 197, y: 454, s: 0.95, dyn: 1, z: 1 },
        { t: "dmGold", x: 122, y: 502, s: 0.75, L: 1 },
        { t: "dmPoppy", x: 136, y: 499, s: 0.6, L: 1 },
        // wyspa pod schodami: mała kępa u podnóża
        { t: "dmBush", x: 228, y: 354, s: 0.5 },
        { t: "dmBells", x: 241, y: 361, s: 0.5 },
        // I – zakręt schodów: mały dmuchawiec w dzwonkach, krzak na przedzie
        { t: "dmBells", x: 301, y: 409, s: 0.5 },
        { t: "dmOne", x: 316, y: 407, s: 0.55, dyn: 1 },
        { t: "dmBush", x: 276, y: 466, s: 0.75, L: 1 },
        // J – środkowa: kremowy łuk po lewej, drzewo z krzakiem po prawej
        { t: "dmBush", x: 392, y: 286, s: 0.6 },
        { t: "dmArch", x: 358, y: 293, s: 0.82 },
        { t: "dmTree", x: 484, y: 293, s: 0.88, dyn: 1 },
        { t: "dmBush", x: 498, y: 298, s: 0.55 },
        // K – zawijas 2: w połowie zdmuchnięty olbrzym
        { t: "dmBlown", x: 566, y: 447, s: 0.98, dyn: 1, z: 1 },
        { t: "dmBush", x: 727, y: 446, s: 0.8 },
        { t: "dmPoppy", x: 712, y: 445, s: 0.6 },
        // L – prawa dolna: altana na cyplu w krzakach, lampa przy drodze
        { t: "dmLamp", x: 804, y: 447, s: 1, dyn: 1, z: 1 },
        { t: "dmBush", x: 866, y: 446, s: 0.75 },
        { t: "dmBush", x: 950, y: 446, s: 0.85 },
        { t: "dmGazebo", x: 908, y: 443, s: 0.96 },
        { t: "dmPoppy", x: 872, y: 468, s: 0.6, L: 1 },
        // M – wysepka na obłoku; w niebie koszyk
        { t: "dmIsle", x: 652, y: 268, s: 0.72, dyn: 1 },
        { t: "dmBasket", x: 250, y: 74, s: 0.8, dyn: 1 },
      ],
    },
    seed: 23,
  };
})();
// Zwrotnica: kamienny medalion wpuszczony w drogę (ta sama rodzina co kręgi pod wieże) ze złotą strzałką, która obraca się w stronę
// otwartej drogi. Po przestawieniu w czasie fali strzałka szarzeje, a złoty pierścień pokazuje, ile jeszcze trzeba czekać (TD_SW_CD w 25).
function tdDrawFork() {
  const [x, y] = TD.L.fork.at,
    wait = Math.max(0, TD.swCd) / TD_SW_CD,
    ring = (r, c, dy) => { ctx.fillStyle = c; ell(x, y + (dy || 0), r, r * 0.9); };
  ring(23, "rgba(104,88,170,.32)", 4);
  ring(22, SKY.stoneD, 2.6);
  ring(22, SKY.roadL);
  ring(20.4, SKY.stone);
  // płytki obręczy
  ctx.strokeStyle = SKY.stoneD;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  for (let i = 0; i < 12; i++) {
    const a = (i + 0.5) * 0.5236;
    ctx.moveTo(x + Math.cos(a) * 16.4, y + Math.sin(a) * 14.8);
    ctx.lineTo(x + Math.cos(a) * 20.4, y + Math.sin(a) * 18.4);
  }
  ctx.stroke();
  ring(16.4, SKY.padD);
  ring(15.4, SKY.pad, 0.8);
  // złoty pierścień: pełny, gdy można przestawić
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#8778C8";
  ctx.beginPath();
  ctx.ellipse(x, y + 0.4, 13.4, 12, 0, 0, 6.283);
  ctx.stroke();
  ctx.strokeStyle = "#FFD968";
  ctx.beginPath();
  ctx.ellipse(x, y + 0.4, 13.4, 12, 0, -1.571, -1.571 + 6.283 * (1 - wait));
  ctx.stroke();
  // strzałka-grot z dwoma listkami; dmLeanK (28m): 1 – góra, 0 – dół
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.PI * (1 - dmLeanK));
  for (const [c, dy] of [["rgba(70,54,140,.45)", 1.4], [wait ? "#D3CCE8" : "#FFD968", 0]]) {
    ctx.fillStyle = c;
    ctx.save();
    ctx.translate(0, dy * (dmLeanK > 0.5 ? 1 : -1));
    ctx.beginPath();
    for (const [a, b] of [[0, -10], [8, -1.6], [2.8, -2.4], [2.8, 8.4], [-2.8, 8.4], [-2.8, -2.4], [-8, -1.6]]) ctx.lineTo(a, b);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = wait ? "#EFEBF8" : "#FFF0B4";
  ctx.beginPath();
  for (const [a, b] of [[0, -10], [0, 8.4], [-2.8, 8.4], [-2.8, -2.4], [-8, -1.6]]) ctx.lineTo(a, b);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
