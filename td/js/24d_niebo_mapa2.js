// 24d_niebo_mapa2.js — Little Bean Defense, mapa 2 ze zwrotnicą (w budowie, krok 6 w docs/td_podniebne_krolestwo.md).
// Ładuje się przed 24b (TD_LEVELS dokłada ją na końcu). Testerzy jej nie widzą: jest na liście tylko pod adresem td/index.html?mapa2.
// Wygląd: wyspy na obłokach z różową trawą (28l), niebo o zachodzie; w budowie – brak obrazu tła i ozdób.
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
    thumb: [0.14, 0.3, 0.42],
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
      // barwy zachodu słońca podmieniane w SKY (skyPal w 28); bg: 0 – bez obrazu tła mapy 1, sam gradient (do czasu nowego tła)
      bg: 0,
      pal: { sky1: "#B9B4EA", sky2: "#F3CBD9", sky3: "#FFE3C2", cloud: "#FFF6F0", cloudS: "#F6DCE6", cloudS2: "#E2CDEC", moss: "#EFA9C6", mossL: "#F9CBDD" },
      blob: 1, // elipsy zlane w jeden naturalny brzeg (skyBlob, 28l)
      isles: [
        isle([[905, 222, 72, 30], [838, 240, 46, 34]]),
        isle([[768, 250, 48, 32], [770, 200, 36, 60], [766, 152, 42, 30]]),
        isle([[655, 98, 88, 34], [600, 112, 40, 30], [690, 84, 44, 30]]),
        isle([[520, 150, 70, 30], [455, 146, 44, 28], [566, 142, 34, 24]]),
        isle([[390, 104, 66, 52], [392, 62, 54, 48], [346, 150, 54, 30], [424, 140, 40, 30]]),
        isle([[272, 162, 48, 38], [262, 206, 50, 32], [196, 214, 50, 28]]),
        isle([[122, 256, 48, 30], [84, 248, 34, 20]]),
        isle([[775, 340, 42, 30], [828, 396, 46, 36], [836, 440, 40, 42], [790, 466, 74, 28]]),
        isle([[660, 410, 72, 66], [640, 372, 58, 52], [690, 462, 52, 28], [602, 464, 66, 28]]),
        isle([[536, 446, 50, 38], [506, 398, 40, 38], [506, 344, 38, 34]]),
        isle([[428, 294, 62, 30], [370, 322, 38, 28], [470, 312, 34, 22]]),
        isle([[350, 392, 38, 34], [312, 428, 52, 28], [272, 440, 38, 30]]),
        isle([[270, 330, 34, 56]]),
        isle([[128, 474, 96, 34], [160, 418, 46, 30], [60, 480, 54, 28], [128, 384, 36, 22]]),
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
