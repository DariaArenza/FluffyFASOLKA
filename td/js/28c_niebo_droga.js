// 28c_niebo_droga.js — Little Bean Defense, Podniebne Królestwo: warstwa stała mapy nieba (tdSkyStatic – woła ją tdDrawStatic w 26a
// zamiast podwodnej): morze chmur, wyspy (28b), skalne kolumny pod schodami, droga z kremowych płyt z zaokrąglonymi rogami,
// mostki tam, gdzie zawijas przecina drogę (późniejsza część trasy idzie górą), białe strzałki „>>>”, kręgi pod wieże.
// Wodospad, wiatr, chmura, portal i baza – 28d.

// Trasa zagęszczona co ~3 px: x, y, przebyta droga d, rodzaj k, kierunek ang, br – mostek
// Mapa ze zwrotnicą: najpierw cała trasa A, potem z trasy B tylko kawałek między rozwidleniem a złączeniem (cut – początek nowego kawałka)
function skyRoad() {
  if (TD.skyR) return TD.skyR;
  const S = skyRoadOf(TD.L.A);
  if (TD.L.B) {
    const B = skyRoadOf(TD.L.B).filter((s) => !S.some((a) => Math.hypot(a.x - s.x, a.y - s.y) < 0.6 && a.k === s.k));
    B[0].cut = 1;
    S.push(...B);
  }
  return (TD.skyR = S);
}
function skyRoadOf(P) {
  const S = [];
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
  for (const s of S) if (!s.br && br.some((d0) => Math.abs(d0 - s.d) < 6)) s.br = 2;
  // przerwa między wyspami: pod drogą nie ma wyspy (schodów i wodospadu nie liczymy) – tam kamienne przęsło
  const isl = skyIsles();
  for (const s of S) s.gap = s.k !== "s" && s.k !== "b" && !isl.some((G) => G.g.some((sh) => skyOnShape(sh, s.x, s.y + 6)));
  return S;
}
// Czy punkt leży na wierzchu kształtu wyspy (bez marginesu)
function skyOnShape(sh, x, y) {
  if (sh[0] === "e") return ((x - sh[1]) / sh[3]) ** 2 + ((y - sh[2]) / sh[4]) ** 2 < 1;
  if (sh[0] === "p") return skyInPoly(sh[5], x, y);
  return x >= sh[1] && x <= sh[1] + sh[3] && y >= sh[2] && y <= sh[2] + sh[4];
}
// Kawałki trasy: kolejne próbki spełniające warunek
function skyRuns(S, ok) {
  const runs = [];
  let cur = null;
  for (const s of S) {
    if (s.cut) cur = null;
    if (ok(s)) (cur || runs.push((cur = [])), cur.push(s));
    else cur = null;
  }
  return runs;
}
function skyStroke(run, w, col, dy, cap) {
  ctx.strokeStyle = col;
  ctx.lineWidth = w;
  ctx.lineCap = cap || "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  run.forEach((s, i) => (i ? ctx.lineTo(s.x, s.y + (dy || 0)) : ctx.moveTo(s.x, s.y + (dy || 0))));
  ctx.stroke();
}
// Kawałek trasy przesunięty w bok o off (prostopadle do kierunku)
function skyOffRun(run, off) {
  return run.map((s) => ({ x: s.x - Math.sin(s.ang) * off, y: s.y + Math.cos(s.ang) * off, d: s.d, ang: s.ang }));
}
// Czy próbka trasy leży w strefie kostki brukowej (pole sky.cobble mapy: [x, y, promień])
function skyCobOn(s) {
  return (TD.L.sky.cobble || []).some(([x, y, r]) => Math.hypot(s.x - x, s.y - y) < r);
}
// Płyty drogi na kawałku: brzeg, wierzch, płyty na mijankę w dwóch pasach (odcienie, ukruszenia, mech w spoinach),
// na schodach stopnie, w strefach sky.cobble kostka brukowa
function skySlabs(run, cap) {
  skyStroke(run, 29, SKY.roadE, 1.5, cap);
  skyStroke(run, 24, SKY.road, 0, cap);
  const plain = skyRuns(run, (s) => s.k !== "s" && !skyCobOn(s)),
    hash = (t, k) => ((t * 2654435761 + k * 40503) % 997) / 997;
  // odcienie płyt: każdy pas osobno, płyty 18 px, prawy pas przesunięty o pół płyty
  for (const part of plain)
    for (const [lane, sh] of [[-1, 0], [1, 9]]) {
      const half = skyOffRun(part, lane * 5.4);
      let tile = null;
      const flush = () => tile && tile.length > 1 && skyStroke(tile, 10, tile.col, 0, "butt");
      for (const q of half) {
        const t = Math.floor((q.d + sh) / 18),
          h = hash(t, lane + 2);
        if (h > 0.45) {
          flush();
          tile = null;
          continue;
        }
        if (!tile || tile.t !== t) {
          flush();
          tile = [];
          tile.t = t;
          tile.col = SKY.roadT[Math.floor(h * 7) % 3];
        }
        tile.push(q);
      }
      flush();
    }
  // spoina wzdłuż środka drogi
  for (const part of plain) if (part.length > 3) skyStroke(part, 1.1, SKY.seam, 0, "butt");
  // spoiny poprzeczne – w każdym pasie co 18 px, na mijankę; ukruszenia rogów i mech w niektórych spoinach
  for (const s of run) {
    if (s.k === "s" || skyCobOn(s)) continue;
    const c = Math.cos(s.ang + Math.PI / 2),
      n = Math.sin(s.ang + Math.PI / 2);
    for (const [lane, sh] of [[-1, 0], [1, 9]]) {
      const dd = (Math.round(s.d) + sh) % 18;
      if (dd > 2) continue;
      const t = Math.round((s.d + sh) / 18),
        a = lane < 0 ? -10.5 : 0.6,
        b = lane < 0 ? -0.6 : 10.5;
      ctx.strokeStyle = SKY.seam;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(s.x + a * c, s.y + a * n);
      ctx.lineTo(s.x + b * c, s.y + b * n);
      ctx.stroke();
      const h = hash(t, lane + 5);
      if (h < 0.22) {
        // ukruszony róg płyty przy brzegu
        ctx.fillStyle = SKY.chip;
        ell(s.x + 8.8 * c * lane + 2 * Math.cos(s.ang), s.y + 8.8 * n * lane + 2 * Math.sin(s.ang), 2.2, 1.4);
      } else if (h > 0.93) {
        // kępka mchu w spoinie przy brzegu
        const mx = s.x + 9.4 * c * lane,
          my = s.y + 9.4 * n * lane;
        ctx.fillStyle = SKY.moss;
        ell(mx, my, 2.6, 1.6);
        ell(mx + 1.8 * Math.cos(s.ang), my + 1.8 * Math.sin(s.ang) - 0.6, 1.7, 1.2);
        ctx.fillStyle = SKY.mossL;
        circ(mx - 0.6, my - 0.7, 0.9);
      }
    }
  }
  // schody: stopnie co 8 px – cień pod krawędzią i jasna krawędź stopnia
  for (const part of skyRuns(run, (s) => s.k === "s")) {
    const c = Math.cos(part[0].ang + Math.PI / 2),
      n = Math.sin(part[0].ang + Math.PI / 2);
    for (const s of part) {
      if (Math.round(s.d) % 8 > 2) continue;
      for (const [dy, col, w] of [[1.6, SKY.roadE, 2.6], [-0.8, SKY.roadL, 1.4]]) {
        ctx.strokeStyle = col;
        ctx.lineWidth = w;
        ctx.beginPath();
        ctx.moveTo(s.x - 10.5 * c, s.y - 10.5 * n + dy);
        ctx.lineTo(s.x + 10.5 * c, s.y + 10.5 * n + dy);
        ctx.stroke();
      }
    }
    // ciemniejsze boki schodów
    for (const side of [-1, 1]) skyStroke(skyOffRun(part, side * 10.8), 1.8, SKY.roadE, 0, "butt");
  }
  // kostka brukowa: zaprawa (kolor spoin), rzędy kamyczków co 5,5 px, co drugi rząd przesunięty
  for (const part of skyRuns(run, (s) => skyCobOn(s) && s.k !== "s")) {
    skyStroke(part, 22, SKY.seam, 0, "butt");
    let last = -99;
    for (const s of part) {
      if (s.d - last < 5.5) continue;
      last = s.d;
      const row = Math.round(s.d / 5.5),
        off = row % 2 ? 2.6 : 0,
        c = Math.cos(s.ang + Math.PI / 2),
        n = Math.sin(s.ang + Math.PI / 2);
      for (let k = -2; k <= 2; k++) {
        const u = k * 5.2 + off;
        if (Math.abs(u) > 9.6) continue;
        const h = hash(row, k + 9);
        ctx.fillStyle = h < 0.2 ? SKY.roadE : SKY.roadT[Math.floor(h * 11) % 3];
        ctx.save();
        ctx.translate(s.x + u * c, s.y + u * n);
        ctx.rotate(s.ang);
        rr(-2.3, -2.2, 4.6, 4.4, 1.5);
        ctx.fill();
        ctx.fillStyle = SKY.roadL;
        ctx.fillRect(-1.6, -1.8, 2.2, 1);
        ctx.restore();
      }
    }
  }
}
// Strzałka „>” na drodze: lawendowo-szara z jasnym brzegiem pod spodem (czytelna na kremowych płytach, 7.12.2026)
function skyChevrons(s) {
  for (let j = -1; j <= 1; j++) {
    const x = s.x + Math.cos(s.ang) * 8 * j,
      y = s.y + Math.sin(s.ang) * 8 * j;
    tdChevron(x, y + 1.2, s.ang, 1.3, "rgba(255,255,255,.85)");
    tdChevron(x, y, s.ang, 1.3, "#A194C6");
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
  if (skyIsTop()) return void skyTopStatic(); // widok z góry (28r)
  tdSkySea(true);
  for (const G of skyIsles()) tdSkyIsle(G);
  skyDecoLayer(0); // ozdoby za drogą (28f)
  const S = skyRoad();
  // skalne kolumny pod schodami
  for (const run of skyRuns(S, (s) => s.k === "s")) {
    if (TD.L.sky.blob) break; // mapa 2: schody leżą na wyspach, bez kolumn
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
  skyCloudBack(false); // kłęby gęstej chmury za drogą (28d)
  // mostki nad przerwami między wyspami: kremowy kamienny łuk pod drogą (28c – skyBridge)
  const gaps = skyRuns(S, (s) => s.gap);
  for (const run of gaps) skyBridge(run);
  // droga: cień, płyty, strzałki
  const road = skyRuns(S, (s) => s.k !== "b");
  for (const run of road) skyStroke(run, 30, SKY.roadSh, 5);
  for (const run of road) skySlabs(run);
  skyWindStatic(); // pas wiatru (28d)
  let next = 60;
  for (let i = 0; i < S.length - 12; i++) {
    const s = S[i];
    if (s.cut) next = s.d + 60;
    if (s.d < next || s.k || s.br) continue;
    const e = S[i + 12];
    if (e.k || e.br || Math.abs(e.ang - s.ang) > 0.05) continue;
    skyChevrons(s);
    next = s.d + 150;
  }
  // mostki: krótki odcinek nad wcześniejszą drogą – cień na dolnej drodze, kamienne brzegi, płyty na wierzchu (ucięte końce, bez zaokrągleń)
  for (const run of skyRuns(S, (s) => s.br)) {
    skyStroke(run, 30, "rgba(70,58,130,.3)", 8, "butt");
    skyStroke(run, 34, SKY.stoneD, 3, "butt");
    skyStroke(run, 34, SKY.stone, 0, "butt");
    skySlabs(run, "butt");
    skyRail(run, -1);
    skyRail(run, 1);
  }
  for (const run of gaps) skyRail(run, -1), skyRail(run, 1);
  if (TD.L.sky.st) skyVerge(); // trawa przy ścieżce (28p, mapa 2)
  skyFallStatic(); // wodospad na wierzchu drogi – przykrywa końce płyt (28d)
  skyCloudBack(true); // kłęby chmury na przednim brzegu drogi (28d)
  for (const p of tdPads()) tdSkyPad(p.x, p.y);
  skyDecoLayer(1); // ozdoby przed drogą (28f)
  tdSkySea(false);
}

// Mostek nad przerwą: gruby kremowy pomost, pod nim łuk z otworem (widać niebo), na poziomych odcinkach
function skyBridge(run) {
  const n = run.length;
  skyStroke(run, 30, "rgba(104,88,170,.25)", 14, "butt"); // cień
  skyStroke(run, 30, "#C4B59C", 11, "butt");
  skyStroke(run, 30, "#E6DBC8", 7, "butt");
  const a = run[0],
    b = run[n - 1];
  if (Math.abs(a.y - b.y) > 4 || n < 6) return;
  const x0 = Math.min(a.x, b.x) - 4,
    x1 = Math.max(a.x, b.x) + 4,
    y = a.y + 16,
    w = x1 - x0,
    h = Math.min(22, 8 + w * 0.25);
  // łuk: belka z wyciętym półkolem
  ctx.fillStyle = "#D9CCB6";
  ctx.beginPath();
  ctx.rect(x0, y, w, h);
  ctx.moveTo(x1 - 6, y + h);
  ctx.ellipse((x0 + x1) / 2, y + h, w / 2 - 6, h - 5, 0, Math.PI, 0);
  ctx.fill("evenodd");
  ctx.fillStyle = "#F3EBDD";
  ctx.beginPath();
  ctx.rect(x0, y, w - 4, 4);
  ctx.fill();
  // kliny łuku
  ctx.strokeStyle = "#C4B59C";
  ctx.lineWidth = 1.2;
  for (const t of [0.22, 0.5, 0.78]) {
    const an = Math.PI + Math.PI * t,
      cx = (x0 + x1) / 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(an) * (w / 2 - 6), y + h + Math.sin(an) * (h - 5));
    ctx.lineTo(cx + Math.cos(an) * (w / 2 - 1), y + h + Math.sin(an) * (h - 1) - 2);
    ctx.stroke();
  }
}
// Słupki barierki na końcach mostka (przy przednim brzegu drogi) – rysowane po płytach
// Kamienna balustrada mostu wzdłuż brzegu drogi (7.12.2026): side -1 – tylny brzeg, 1 – przedni.
// Tralki co 5,5 px, poręcz z jasnym wierzchem, na końcach słupki z kulą.
function skyRail(run, side) {
  const n = run.length;
  if (n < 4) return;
  const H = 8,
    P = run.map((s) => {
      const c = Math.cos(s.ang + Math.PI / 2),
        sn = Math.sin(s.ang + Math.PI / 2),
        sd = (sn >= 0 ? 1 : -1) * side;
      return { x: s.x + 13 * c * sd, y: s.y + 13 * sn * sd, d: s.d };
    }),
    d1 = P[n - 1].d;
  // tralki
  let next = P[0].d + 6;
  for (const p of P) {
    if (p.d < next || p.d > d1 - 5) continue;
    next = p.d + 5.5;
    ctx.fillStyle = "#CDBFA6";
    rr(p.x - 1.3, p.y - H, 2.6, H, 1.2);
    ctx.fill();
    ell(p.x, p.y - H / 2, 1.9, 1.5);
    ctx.fillStyle = "#F3EBDD";
    rr(p.x - 1.3, p.y - H, 1.1, H, 0.5);
    ctx.fill();
  }
  // poręcz: ciemny spód, kremowy wierzch, jasna linia blasku
  const line = (dy, col, w) => {
    ctx.strokeStyle = col;
    ctx.lineWidth = w;
    ctx.lineCap = "round";
    ctx.beginPath();
    P.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y + dy) : ctx.moveTo(p.x, p.y + dy)));
    ctx.stroke();
  };
  line(-H + 1.2, "#BFAF94", 3.4);
  line(-H, "#F3EBDD", 2.6);
  line(-H - 0.8, "#FFFAF1", 0.9);
  // słupki na końcach
  for (const p of [P[0], P[n - 1]]) {
    ctx.fillStyle = "#CDBFA6";
    rr(p.x - 3, p.y - H - 3, 6, H + 4, 1.5);
    ctx.fill();
    ctx.fillStyle = "#F3EBDD";
    rr(p.x - 3, p.y - H - 3, 2.6, H + 4, 1.2);
    ctx.fill();
    rr(p.x - 3.8, p.y - H - 5, 7.6, 2.6, 1.2);
    ctx.fill();
    ctx.fillStyle = "#FFFAF1";
    circ(p.x, p.y - H - 6.6, 2);
  }
}
// (dawne słupki mostu – zastąpione balustradą skyRail, nieużywane)
function skyBridgePosts(run) {
  const n = run.length;
  if (n < 6) return;
  for (const s of [run[0], run[n - 1]]) {
    const c = Math.cos(s.ang + Math.PI / 2),
      sn = Math.sin(s.ang + Math.PI / 2),
      sd = sn >= 0 ? 1 : -1, // przedni (dolny) brzeg drogi
      px = s.x + 13 * c * sd,
      py = s.y + 13 * sn * sd;
    ctx.fillStyle = "#C4B59C";
    rr(px - 3, py - 7, 6, 9, 2);
    ctx.fill();
    ctx.fillStyle = "#F3EBDD";
    rr(px - 3, py - 8, 6, 6, 2);
    ctx.fill();
    ctx.fillStyle = "#FFFAF1";
    ell(px - 0.5, py - 7.5, 2.2, 1.2);
  }
}
