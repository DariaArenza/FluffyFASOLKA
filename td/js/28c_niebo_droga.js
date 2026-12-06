// 28c_niebo_droga.js — Little Bean Defense, Podniebne Królestwo: warstwa stała mapy nieba (tdSkyStatic – woła ją tdDrawStatic w 26a
// zamiast podwodnej): morze chmur, wyspy (28b), skalne kolumny pod schodami, droga z kremowych płyt z zaokrąglonymi rogami,
// mostki tam, gdzie zawijas przecina drogę (późniejsza część trasy idzie górą), białe strzałki „>>>”, kręgi pod wieże.
// Wodospad, wiatr i chmura na drodze – na razie proste znaczniki (krok B planu).

// Trasa zagęszczona co ~3 px: x, y, przebyta droga d, rodzaj k, kierunek ang, br – mostek
function skyRoad() {
  if (TD.skyR) return TD.skyR;
  const P = TD.L.A,
    S = [];
  let d = 0;
  for (let i = 1; i < P.length; i++) {
    const [ax, ay] = P[i - 1],
      [bx, by, k] = P[i],
      len = Math.hypot(bx - ax, by - ay),
      n = Math.max(1, Math.ceil(len / 3)),
      ang = Math.atan2(by - ay, bx - ax);
    for (let s = i === 1 ? 0 : 1; s <= n; s++) S.push({ x: ax + ((bx - ax) * s) / n, y: ay + ((by - ay) * s) / n, d: d + (len * s) / n, k: k || "", ang, br: 0 });
    d += len;
  }
  // mostek: miejsce, gdzie trasa wraca nad swój wcześniejszy kawałek
  for (const a of S) for (const b of S) if (b.d < a.d - 80 && Math.abs(a.x - b.x) < 25 && Math.hypot(a.x - b.x, a.y - b.y) < 25) {
        a.br = 1;
        break;
      }
  // poszerzenie mostka o 10 px w obie strony
  const br = S.filter((s) => s.br).map((s) => s.d);
  for (const s of S) if (!s.br && br.some((d0) => Math.abs(d0 - s.d) < 10)) s.br = 2;
  return (TD.skyR = S);
}
// Kawałki trasy: kolejne próbki spełniające warunek
function skyRuns(S, ok) {
  const runs = [];
  let cur = null;
  for (const s of S) {
    if (ok(s)) (cur || runs.push((cur = [])), cur.push(s));
    else cur = null;
  }
  return runs;
}
function skyStroke(run, w, col, dy) {
  ctx.strokeStyle = col;
  ctx.lineWidth = w;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  run.forEach((s, i) => (i ? ctx.lineTo(s.x, s.y + (dy || 0)) : ctx.moveTo(s.x, s.y + (dy || 0))));
  ctx.stroke();
}
// Płyty drogi na kawałku: brzeg, wierzch, jasny pasek, spoiny (na schodach stopnie)
function skySlabs(run) {
  skyStroke(run, 29, SKY.roadE, 1.5);
  skyStroke(run, 24, SKY.road, 0);
  for (let i = 0; i < run.length; i += 5) {
    const s = run[i];
    if (Math.round(s.d) % 18 > 2 && s.k !== "s") continue;
    if (s.k === "s" && i % 3) continue;
    const c = Math.cos(s.ang + Math.PI / 2),
      n = Math.sin(s.ang + Math.PI / 2);
    ctx.strokeStyle = s.k === "s" ? SKY.roadE : SKY.seam;
    ctx.lineWidth = s.k === "s" ? 2.2 : 1.4;
    ctx.beginPath();
    ctx.moveTo(s.x - 10.5 * c, s.y - 10.5 * n);
    ctx.lineTo(s.x + 10.5 * c, s.y + 10.5 * n);
    ctx.stroke();
  }
}
// Biała strzałka „>” na drodze (z cieniem w kolorze spoin)
function skyChevrons(s) {
  for (let j = -1; j <= 1; j++) {
    const x = s.x + Math.cos(s.ang) * 8 * j,
      y = s.y + Math.sin(s.ang) * 8 * j;
    tdChevron(x, y + 1.2, s.ang, 1.25, SKY.roadE);
    tdChevron(x, y, s.ang, 1.25, "#FFFFFF");
  }
}
// Krąg pod wieżę: lawendowa płyta z kremowym pierścieniem i rombem
function tdSkyPad(x, y) {
  ctx.fillStyle = SKY.padD;
  ell(x, y + 3, 18, 8);
  ctx.fillStyle = SKY.pad;
  ell(x, y, 18, 8);
  ctx.fillStyle = SKY.road;
  ell(x, y, 14, 6);
  ctx.fillStyle = SKY.padIn;
  ell(x, y, 11, 4.6);
  ctx.fillStyle = SKY.road;
  ctx.beginPath();
  ctx.moveTo(x - 6.5, y);
  ctx.lineTo(x, y - 3.2);
  ctx.lineTo(x + 6.5, y);
  ctx.lineTo(x, y + 3.2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = SKY.pad;
  ctx.beginPath();
  ctx.moveTo(x - 3.5, y);
  ctx.lineTo(x, y - 1.7);
  ctx.lineTo(x + 3.5, y);
  ctx.lineTo(x, y + 1.7);
  ctx.closePath();
  ctx.fill();
}
function tdSkyStatic(f) {
  tdSkySea(true);
  for (const G of skyIsles()) tdSkyIsle(G);
  const S = skyRoad();
  // skalne kolumny pod schodami
  for (const run of skyRuns(S, (s) => s.k === "s")) {
    const x = run[0].x,
      y0 = Math.min(...run.map((s) => s.y)),
      y1 = Math.max(...run.map((s) => s.y));
    ctx.fillStyle = SKY.rockD;
    rr(x - 18, y0, 36, y1 - y0 + 20, 8);
    ctx.fill();
    ctx.fillStyle = SKY.rock;
    rr(x - 18, y0, 30, y1 - y0 + 16, 8);
    ctx.fill();
    ctx.fillStyle = SKY.rockL;
    rr(x - 18, y0, 6, y1 - y0 + 14, 3);
    ctx.fill();
  }
  // wodospad – na razie jasna smuga (pełny wygląd w kroku B)
  for (const run of skyRuns(S, (s) => s.k === "b")) {
    ctx.fillStyle = SKY.water;
    const x = run[0].x,
      y0 = Math.min(...run.map((s) => s.y)),
      y1 = Math.max(...run.map((s) => s.y));
    rr(x - 13, y0 - 4, 26, y1 - y0 + 8, 10);
    ctx.fill();
  }
  // droga: cień, płyty, strzałki
  const road = skyRuns(S, (s) => s.k !== "b");
  for (const run of road) skyStroke(run, 30, SKY.roadSh, 5);
  for (const run of road) skySlabs(run);
  let next = 60;
  for (let i = 0; i < S.length - 12; i++) {
    const s = S[i];
    if (s.d < next || s.k || s.br) continue;
    const e = S[i + 12];
    if (e.k || e.br || Math.abs(e.ang - s.ang) > 0.05) continue;
    skyChevrons(s);
    next = s.d + 230;
  }
  // mostki: cień pod spodem, kamienne barierki, płyty jeszcze raz na wierzchu
  for (const run of skyRuns(S, (s) => s.br)) {
    skyStroke(run, 36, "rgba(80,64,150,.35)", 7);
    skyStroke(run, 34, SKY.rockD, 2);
    skyStroke(run, 33, SKY.rockL, 0);
    skySlabs(run);
  }
  for (const p of tdPads()) tdSkyPad(p.x, p.y);
  tdSkySea(false);
}
