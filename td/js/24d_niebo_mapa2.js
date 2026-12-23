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
      pal: { bgA: 1, sky1: "#A9A8E6", sky2: "#D3C6EE", sky3: "#FFE0B8", cloud: "#FFF6F0", cloudS: "#F6DCE6", cloudS2: "#E2CDEC", moss: "#EFA9C6", mossL: "#F9CBDD" },
      blob: 1, // elipsy zlane w jeden naturalny brzeg (skyBlob, 28l)
      isles: [
        isle([[905, 222, 72, 30], [838, 240, 46, 34]]),
        isle([[768, 250, 48, 32], [770, 200, 36, 60], [766, 152, 42, 30]]),
        isle([[655, 98, 88, 34], [600, 112, 40, 30], [690, 84, 44, 30]]),
        isle([[520, 150, 70, 30], [455, 146, 44, 28], [566, 142, 34, 24]]),
        isle([[390, 104, 66, 52], [392, 62, 54, 48], [346, 150, 54, 30], [424, 140, 40, 30]]),
        isle([[272, 162, 48, 38], [262, 206, 50, 32], [196, 214, 50, 28]]),
        isle([[122, 256, 48, 30], [84, 248, 34, 20]]),
        isle([[775, 340, 42, 30], [828, 396, 46, 36], [836, 440, 40, 42], [790, 466, 74, 28], [900, 446, 56, 28]]),
        isle([[660, 410, 72, 66], [640, 372, 58, 52], [690, 462, 52, 28], [602, 464, 66, 28]]),
        isle([[536, 446, 50, 38], [506, 398, 40, 38], [506, 344, 38, 34]]),
        isle([[428, 294, 62, 30], [370, 322, 38, 28], [470, 312, 34, 22]]),
        isle([[350, 392, 38, 34], [312, 428, 52, 28], [272, 440, 38, 30]]),
        isle([[270, 330, 34, 56]]),
        isle([[128, 474, 96, 34], [160, 418, 46, 30], [60, 480, 54, 28], [128, 384, 36, 22]]),
      ],
      // dodatkowe łączki [x, y, rx, ry] tam, gdzie nie ma ozdób – żeby róż nie dominował (28l)
      meadow: [[668, 330, 40, 14], [660, 432, 44, 16], [772, 175, 34, 26], [270, 330, 34, 34], [512, 352, 40, 24], [396, 40, 44, 18], [430, 285, 30, 10], [120, 400, 36, 14], [826, 392, 40, 18], [536, 440, 38, 14], [165, 222, 34, 9]],
      // sceny – litery jak na docs/ref_podniebne/plan_ozdob_mapy2.png; dyn: 1 – kołyszą się (dmDyn, 28m), L: 1 – przed drogą,
      // z: 1 – (razem z dyn) wysoka ozdoba przed drogą: może na nią nachodzić, stwory dalej od widza przechodzą za nią
      deco: [
        // A – portal: trawy pampasowe po bokach, złote mlecze z przodu
        { t: "dmPampas", x: 884, y: 204, s: 0.5 },
        { t: "dmPampas", x: 953, y: 206, s: 0.52 },
        { t: "dmBush", x: 840, y: 221, s: 0.5 },
        { t: "dmGold", x: 880, y: 246, s: 0.62, L: 1 },
        { t: "dmPoppy", x: 913, y: 243, s: 0.55, L: 1 },
        // B – zwrotnica: dmuchawiec pokazuje otwartą drogę
        { t: "dmFork", x: 736, y: 264, s: 0.82, dyn: 1, z: 1 },
        { t: "dmRocks", x: 812, y: 276, s: 0.5, L: 1 },
        // C – prawa górna: trzy dmuchawce za drogą
        { t: "dmTrio", x: 678, y: 79, s: 0.66, dyn: 1 },
        { t: "dmTree", x: 602, y: 80, s: 0.92, dyn: 1 },
        { t: "dmBells", x: 730, y: 90, s: 0.62, dyn: 1 },
        { t: "dmPoppy", x: 660, y: 124, s: 0.5, L: 1 },
        // D – wiatr: zgięte dmuchawce za pasem
        { t: "dmBent", x: 503, y: 134, s: 0.55, dyn: 1 },
        { t: "dmBent", x: 548, y: 134, s: 0.7, dyn: 1 },
        { t: "dmRocks", x: 500, y: 177, s: 0.5, L: 1 },
        // E – zawijas 1: olbrzymi dmuchawiec
        { t: "dmGiant", x: 322, y: 131, s: 0.98, dyn: 1, z: 1 },
        { t: "dmChime", x: 462, y: 117, s: 0.78 },
        // F – złączenie: zamknięte pąki i mlecze
        { t: "dmBuds", x: 230, y: 178, s: 0.62 },
        { t: "dmBells", x: 218, y: 243, s: 0.42, L: 1 },
        // G – wodospad: trawy pampasowe i kamyki
        { t: "dmPampas", x: 70, y: 262, s: 0.55, L: 1 },
        // H – baza: dwa dmuchawce, mlecze przy łuku
        { t: "dmTrio", x: 128, y: 450, s: 0.5, dyn: 1 },
        { t: "dmLamp", x: 197, y: 454, s: 0.95, dyn: 1, z: 1 },
        { t: "dmGold", x: 112, y: 500, s: 0.6, L: 1 },
        { t: "dmPoppy", x: 154, y: 502, s: 0.6, L: 1 },
        // I – zakręt schodów: mały dmuchawiec i mlecze
        { t: "dmOne", x: 316, y: 412, s: 0.5, dyn: 1 },
        { t: "dmBells", x: 297, y: 416, s: 0.45 },
        { t: "dmBush", x: 262, y: 468, s: 0.6, L: 1 },
        // J – środkowa: kremowy łuk z mleczami
        { t: "dmArch", x: 360, y: 293, s: 0.78 },
        { t: "dmTree", x: 486, y: 293, s: 0.78, dyn: 1 },
        // K – zawijas 2: w połowie zdmuchnięty olbrzym
        { t: "dmBlown", x: 566, y: 447, s: 0.92, dyn: 1, z: 1 },
        { t: "dmBush", x: 728, y: 446, s: 0.6 },
        { t: "dmPoppy", x: 712, y: 450, s: 0.5 },
        { t: "dmRocks", x: 628, y: 493, s: 0.6, L: 1 },
        { t: "dmGold", x: 694, y: 492, s: 0.5, L: 1 },
        // L – prawa dolna: altana z kopułą z puchu
        { t: "dmGazebo", x: 907, y: 443, s: 0.94 },
        { t: "dmBush", x: 942, y: 456, s: 0.6 },
        { t: "dmPoppy", x: 868, y: 466, s: 0.55, L: 1 },
        { t: "dmGold", x: 800, y: 494, s: 0.55, L: 1 },
        { t: "dmLamp", x: 804, y: 447, s: 1, dyn: 1, z: 1 },
        { t: "dmBells", x: 750, y: 350, s: 0.45 },
        // M – wysepka na obłoku
        { t: "dmIsle", x: 652, y: 268, s: 0.68, dyn: 1 },
        // niebo: koszyki niesione przez nasionka
        { t: "dmBasket", x: 252, y: 72, s: 0.72, dyn: 1 },
        { t: "dmBasket", x: 556, y: 318, s: 0.52, dyn: 1 },
      ],
    },
    seed: 23,
  };
})();
// Zwrotnica (rysunek tymczasowy): pomarańczowa tarcza ze strzałką w stronę otwartej drogi; po przestawieniu w czasie fali
// szary krążek z obręczą pokazuje, ile jeszcze trzeba czekać (TD_SW_CD w 25).
function tdDrawFork() {
  const [x, y] = TD.L.fork.at,
    wait = Math.max(0, TD.swCd) / TD_SW_CD,
    dir = TD.sw ? 1 : -1; // góra / dół
  ctx.fillStyle = "rgba(70,58,130,.3)";
  ell(x, y + 5, 20, 18);
  ctx.fillStyle = "#FFFFFF";
  circ(x, y, 20);
  ctx.fillStyle = wait ? "#B9B2CF" : "#F2AE3D";
  circ(x, y, 16.5);
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  for (const [a, b] of [[0, 11], [8.5, 1.5], [3, 1.5], [3, -9], [-3, -9], [-3, 1.5], [-8.5, 1.5]]) ctx.lineTo(x + a, y + b * dir);
  ctx.closePath();
  ctx.fill();
  if (!wait) return;
  ctx.strokeStyle = "#F2AE3D";
  ctx.lineWidth = 3.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(x, y, 18.2, -1.571, -1.571 + 6.283 * (1 - wait));
  ctx.stroke();
}
