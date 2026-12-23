// 24d_niebo_mapa2.js — Little Bean Defense, mapa 2 ze zwrotnicą (krok 6 w docs/td_podniebne_krolestwo.md).
// Ładuje się przed 24b (TD_LEVELS dokłada ją na końcu). Otwiera się po wygraniu mapy 1.
// Trasę, kręgi i wygląd podmienia 28q (widok 3/4); trasa i sky poniżej to dawny widok z boku, już nieużywany.
// Wygląd: wyspy na obłokach z różową trawą (28l), niebo o zachodzie, tło w kodzie (28n), ozdoby-dmuchawce (28m, rozstawienie: sky.deco).
// Dwie trasy: A – góra (krótsza, z wiatrem), B – dół (dłuższa). Wspólny początek do rozwidlenia i wspólny koniec od złączenia.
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
    name: "Ogród dmuchawców",
    sub: "Średnia · zwrotnica i dwie drogi, 20 fal",
    w: 960,
    h: 540,
    look: "sky",
    thumb: [0.113, 0.52, 0.45],
    diff: 2,
    waves: 20,
    hpMul: 1.5, // symulacja 23.12.2026 (widok 3/4): sama jedna droga zwykle przegrywa, przestawianie zwrotnicy wygrywa
    hpq: 0.035,
    bossMul: 0.6,
    coins: 280, // dwie drogi do obsadzenia; przy 200 zdarzały się porażki już w 5. fali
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
      pal: { bgA: 1, sky1: "#7F8FDD", sky2: "#B3A9EA", sky3: "#FFCDA6", seaEdge: "#FFE4D2", cloud: "#F3F9FF", cloudS: "#D8E8FA", cloudS2: "#C3DAF6", moss: "#EFA9C6", mossL: "#F9CBDD" },
      blob: 1, // elipsy zlane w jeden naturalny brzeg (skyBlob, 28l)
      // osobne, płaskie wyspy z prześwitami nieba; między nimi mostki i wolne schody (lekkość jak na mapie 1)
      isles: [
        isle([[914, 222, 58, 26], [946, 212, 40, 24], [866, 206, 36, 20], [866, 228, 34, 22]]), // A portal
        isle([[764, 254, 40, 26], [736, 262, 34, 22]]), // B zwrotnica
        isle([[655, 94, 84, 30], [602, 100, 42, 28], [704, 84, 44, 26]]), // C
        isle([[508, 150, 64, 27], [468, 134, 38, 24], [444, 152, 34, 22]]), // D wiatr
        isle([[390, 104, 58, 46], [392, 64, 47, 41], [314, 132, 58, 21], [346, 146, 48, 24]]), // E zawijas 1
        isle([[256, 202, 48, 30], [272, 168, 34, 32], [230, 182, 40, 22], [208, 216, 40, 22]]), // F złączenie
        Object.assign(isle([[120, 256, 48, 27], [72, 254, 46, 22]]), { pale: 1 }), // G wodospad – bledsze obłoki
        isle([[826, 396, 40, 26], [812, 370, 36, 24], [842, 438, 34, 38], [814, 464, 50, 26], [914, 446, 76, 31]]), // L
        isle([[655, 398, 68, 74], [672, 462, 58, 26], [706, 452, 34, 24], [600, 462, 56, 26], [568, 448, 36, 20]]), // K zawijas 2
        isle([[516, 418, 34, 26]]),
        isle([[428, 292, 60, 25], [354, 293, 62, 25], [492, 300, 36, 21], [352, 322, 34, 22], [498, 318, 30, 26]]), // J
        isle([[318, 414, 50, 28], [274, 446, 42, 27]]), // I
        isle([[118, 474, 88, 29], [166, 424, 36, 28], [60, 478, 52, 25], [128, 388, 32, 18], [128, 440, 38, 32], [192, 454, 32, 20]]), // H baza
      ],
      // sceny – litery jak na docs/ref_podniebne/plan_ozdob_mapy2.png; dyn: 1 – kołyszą się (dmDyn, 28m), L: 1 – przed drogą,
      // z: 1 – (razem z dyn) wysoka ozdoba przed drogą: może na nią nachodzić, stwory dalej od widza przechodzą za nią
      // Zasada: jedna duża, własna ozdoba na wyspę (bez powtórek), wtopiona w trawę (DM_FOOT w 28p). Drobiazgi tylko przy ścieżce – skyVerge (28p).
      deco: [
        // A – portal w ramie z traw pampasowych
        { t: "dmPampas", x: 884, y: 196, s: 0.66 },
        { t: "dmPampas", x: 953, y: 206, s: 0.6 },
        // B – dmuchawiec pokazuje otwartą drogę
        { t: "dmFork", x: 734, y: 265, s: 0.95, dyn: 1, z: 1 },
        // C – wielkie drzewo
        { t: "dmTree", x: 655, y: 78, s: 1.25, dyn: 1 },
        // D – dmuchawce zgięte wiatrem
        { t: "dmBent", x: 506, y: 134, s: 1.1, dyn: 1 },
        // E – główna ozdoba mapy: olbrzymi dmuchawiec
        { t: "dmGiant", x: 312, y: 131, s: 1.24, dyn: 1, z: 1 },
        // F – pąki
        { t: "dmBuds", x: 230, y: 180, s: 0.8 },
        // G – trawy pampasowe przy wodospadzie
        { t: "dmPampas", x: 72, y: 260, s: 0.95, L: 1 },
        // H – dmuchawce w zakolu przy bazie
        { t: "dmTrio", x: 126, y: 451, s: 0.62, v: 1, dyn: 1 },
        { t: "dmLamp", x: 197, y: 456, s: 1.05, dyn: 1, z: 1 },
        // I – pojedynczy dmuchawiec między schodami
        { t: "dmOne", x: 311, y: 409, s: 0.74, dyn: 1 },
        // J – kwitnący łuk i duże dzwonki wietrzne
        { t: "dmArch", x: 352, y: 294, s: 1.04 },
        { t: "dmChime", x: 489, y: 292, s: 1.2 },
        // K – w połowie zdmuchnięty olbrzym
        { t: "dmBlown", x: 548, y: 443, s: 1.16, dyn: 1, z: 1 },
        // L – altana na cyplu
        { t: "dmGazebo", x: 902, y: 444, s: 1.06 },
        // w pustce pośrodku mapy: koszyk na nasionkach
        { t: "dmBasket", x: 652, y: 286, s: 1.25, dyn: 1 },
      ],
    },
    seed: 23,
  };
})();
// Zwrotnica: kamienny medalion wpuszczony w drogę (ta sama rodzina co kręgi pod wieże) ze złotą strzałką, która obraca się w stronę
// otwartej drogi. Po przestawieniu w czasie fali strzałka szarzeje, a złoty pierścień pokazuje, ile jeszcze trzeba czekać (TD_SW_CD w 25).
function tdDrawFork() {
  const to = TD.sw ? 0 : 1;
  dmLeanK = CALM ? to : dmLeanK + (to - dmLeanK) * 0.12; // obrót strzałki po przestawieniu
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
