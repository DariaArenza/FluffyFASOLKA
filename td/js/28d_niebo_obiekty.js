// 28d_niebo_obiekty.js — Little Bean Defense, Podniebne Królestwo (krok 3B): wodospad (odcinek „b”), wiatr „>>>” („+”),
// gęsta chmura („-”), portal wejścia (tdSkyGate) i łuk z kryształem – baza (tdSkyBase).
// Część stała (woła tdSkyStatic w 28c): skyFallStatic, skyWindStatic, skyCloudBack. Część ruchoma (tdDynamic w 26c):
// tdSkyDyn – przed stworami (pianka i bąbelki wodospadu, podmuchy wiatru), tdSkyFront – po stworach (welon chmury).
// Ruch wody, wiatru i chmury stoi przy CALM („Mniej ruchu”).
const SKY3 = {
  fall: "#7CC8F4", // woda
  fallL: "#C3EBFC", // jasne brzegi strumienia
  fallD: "#6BBDEE",
  fallDD: "#5AAEE4", // głębsze smugi w strumieniu
  fallM: "#9FD9F8", // jaśniejsze smugi
  foam: "#FFFFFF",
  foamS: "#DDF2FD", // cień piany
  mist: "rgba(255,255,255,.55)", // mgiełka rozprysku
  wind: "rgba(140,200,246,.5)", // pas wiatru – błękitne zabarwienie płyt
  windC: "#FFFFFF", // strzałki wiatru
  arch: "#F3EBDD", // kremowy kamień łuków
  archL: "#FFFAF1",
  archD: "#D9CCB6",
  archDD: "#C4B59C",
  gate1: "#4E5FC6", // tafla portalu wejścia
  gate2: "#7F9CEC",
  sky1: "#8FC8F6", // tło łuku bazy
  sky2: "#C9E8FC",
  crys: "#A6E1FA",
  crysD: "#73C0EF",
  crysL: "#E4F8FF",
  ban: "#A08BDF", // fioletowe chorągwie
  banD: "#8571C9",
  gold: "#F4C74F",
  pole: "#D6C7AE",
};
function skyT() {
  return CALM ? 0 : T;
}
// Odcinki trasy danego rodzaju (z skyRoad w 28c)
function skyKind(k) {
  return skyRuns(skyRoad(), (s) => s.k === k);
}
function skyBox(run) {
  const xs = run.map((s) => s.x),
    ys = run.map((s) => s.y);
  return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
}

// ---------- wodospad ----------
// Strumień przelewa się przez krawędź (jasny garb wody u góry), rozszerza ku dołowi, w środku pionowe smugi
// w kilku odcieniach; na dole kłęby piany i mgiełka. Ruch (tdSkyDyn): smugi i kropelki spływają, piana faluje.
function skyFallGeo(run) {
  const b = skyBox(run),
    x = (b.x0 + b.x1) / 2,
    y0 = b.y0 - 8, // garb wody nad krawędzią
    yb = b.y1 + 4; // dół – na dolnej drodze
  return { x, y0, yb, w0: 15, w1: 20 }; // pół-szerokość u góry i u dołu
}
// kształt strumienia (trapez z zaokrągloną górą), inset – zwężenie do środka
function skyFallPath(G, inset) {
  const { x, y0, yb } = G,
    a = G.w0 - inset,
    c = G.w1 - inset;
  ctx.beginPath();
  ctx.moveTo(x - a, y0 + 6);
  ctx.quadraticCurveTo(x - a, y0 + inset * 0.5, x, y0 + inset * 0.5);
  ctx.quadraticCurveTo(x + a, y0 + inset * 0.5, x + a, y0 + 6);
  ctx.lineTo(x + c, yb);
  ctx.lineTo(x - c, yb);
  ctx.closePath();
}
function skyFallStatic() {
  for (const run of skyKind("b")) {
    const G = skyFallGeo(run),
      { x, y0, yb } = G,
      h = yb - y0,
      wx = (k, y) => x + k * (G.w0 + ((G.w1 - G.w0) * (y - y0)) / h); // x na ułamku szerokości k (−1…1) na wysokości y
    // źródło: kamienna niecka z wodą tuż za krawędzią, z której woda się przelewa (kamienie z boków)
    const sy = y0 - 2;
    ctx.fillStyle = SKY3.archDD;
    ell(x, sy + 2, G.w0 + 10, 9);
    ctx.fillStyle = SKY3.arch;
    ell(x, sy, G.w0 + 9, 8);
    ctx.fillStyle = SKY3.fallD;
    ell(x, sy, G.w0 + 3, 5.5);
    ctx.fillStyle = SKY3.fall;
    ell(x - 1, sy - 0.5, G.w0, 4.2);
    ctx.strokeStyle = "rgba(255,255,255,.85)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(x - 4, sy - 1, 6, 1.8, 0, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    for (const [dx, dy, rx, ry] of [
      [-G.w0 - 9, 1, 6, 4.5],
      [-G.w0 - 3, -5, 4.5, 3.2],
      [G.w0 + 8, 0, 5.5, 4.2],
      [G.w0 + 2, -6, 4, 3],
    ]) {
      ctx.fillStyle = SKY4.stoneD; // kamienie przy źródle – szarolawendowe jak kamyki pod kryształami (28e)
      ell(x + dx + 0.8, sy + dy + 1.2, rx, ry);
      ctx.fillStyle = SKY4.stone;
      ell(x + dx, sy + dy, rx, ry);
      ctx.fillStyle = SKY4.stoneL;
      ell(x + dx - rx * 0.3, sy + dy - ry * 0.35, rx * 0.45, ry * 0.4);
    }
    // cień wody na skale z prawej
    ctx.fillStyle = "rgba(90,80,170,.18)";
    ctx.save();
    ctx.translate(5, 4);
    skyFallPath(G, 0);
    ctx.fill();
    ctx.restore();
    // jasny brzeg i woda
    ctx.fillStyle = SKY3.fallL;
    skyFallPath(G, 0);
    ctx.fill();
    ctx.fillStyle = SKY3.fall;
    skyFallPath(G, 3.5);
    ctx.fill();
    // smugi: [położenie −1…1, początek, koniec (ułamki wysokości), grubość, kolor]
    ctx.save();
    skyFallPath(G, 3.5);
    ctx.clip();
    for (const [k, a, b, wd, c] of [
      [-0.7, 0.12, 0.95, 3, SKY3.fallD],
      [-0.42, 0.3, 0.8, 1.6, SKY3.fallM],
      [-0.15, 0.08, 0.62, 2.2, SKY3.fallDD],
      [0.12, 0.4, 1, 1.4, SKY3.fallM],
      [0.36, 0.15, 0.75, 2.6, SKY3.fallD],
      [0.62, 0.05, 0.5, 1.4, SKY3.fallM],
      [0.66, 0.6, 1, 2.2, SKY3.fallDD],
      [-0.5, 0.82, 1, 1.4, SKY3.fallM],
    ]) {
      const ya = y0 + h * a,
        yb2 = y0 + h * b;
      ctx.strokeStyle = c;
      ctx.lineWidth = wd;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(wx(k, ya), ya);
      ctx.lineTo(wx(k, yb2), yb2);
      ctx.stroke();
    }
    ctx.restore();
    // garb wody przelewającej się przez krawędź: jasny łuk i biała linia blasku
    ctx.fillStyle = SKY3.fallL;
    ell(x, y0 + 7, G.w0 - 1, 5);
    ctx.fillStyle = SKY3.fallM;
    ell(x, y0 + 8, G.w0 - 4, 3);
    ctx.strokeStyle = "rgba(255,255,255,.95)";
    ctx.lineWidth = 1.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x - G.w0 + 4, y0 + 6);
    ctx.quadraticCurveTo(x, y0 + 2, x + G.w0 - 6, y0 + 5);
    ctx.stroke();
    // mgiełka i kłęby piany na dole (cień piany pod spodem)
    ctx.fillStyle = SKY3.mist;
    ell(x, yb - 2, 30, 9);
    for (const [dx, dy, r, c] of [
      [-19, 1, 6, SKY3.foamS],
      [19, 1, 6, SKY3.foamS],
      [-14, -3, 7, SKY3.foam],
      [-4, -6, 8, SKY3.foam],
      [8, -5, 7.5, SKY3.foam],
      [17, -2, 6, SKY3.foam],
      [-22, -1, 4.5, SKY3.foam],
      [24, 0, 4, SKY3.foam],
    ]) {
      ctx.fillStyle = c;
      circ(x + dx, yb + dy, r);
    }
  }
}
function skyFallDyn() {
  if (skyIsTop()) return void skyTopDyn(); // strumień (28r)
  const t = skyT();
  for (const run of skyKind("b")) {
    const G = skyFallGeo(run),
      { x, y0, yb } = G,
      h = yb - y0 - 16;
    if (h < 10) continue;
    // jasne smugi spływające w dół (krótkie kreski) i kropelki
    ctx.save();
    skyFallPath(G, 3.5);
    ctx.clip();
    ctx.lineCap = "round";
    for (let i = 0; i < 9; i++) {
      const p = (t * 0.9 + i / 9 + ((i * 0.37) % 0.1)) % 1,
        y = y0 + 10 + h * p,
        k = [-0.6, 0.2, -0.25, 0.55, -0.05, 0.4, -0.45, 0.7, 0.05][i],
        bx = x + k * (G.w0 + ((G.w1 - G.w0) * (y - y0)) / (yb - y0)),
        l = 8 + (i % 3) * 4,
        a = Math.sin(Math.PI * p);
      ctx.strokeStyle = `rgba(255,255,255,${0.75 * a})`;
      ctx.lineWidth = i % 2 ? 1.4 : 2;
      ctx.beginPath();
      ctx.moveTo(bx, y);
      ctx.lineTo(bx, y + l);
      ctx.stroke();
    }
    for (let i = 0; i < 3; i++) {
      const p = (t * 0.45 + i / 3) % 1,
        a = Math.sin(Math.PI * p);
      ctx.strokeStyle = `rgba(255,255,255,${0.85 * a})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(x + [-6, 5, -1][i], y0 + 14 + h * p, [2.4, 1.8, 2.8][i], 0, 6.283);
      ctx.stroke();
    }
    ctx.restore();
    // piana na dole faluje
    const w = CALM ? 0 : Math.sin(4 * t),
      w2 = CALM ? 0 : Math.sin(4 * t + 2);
    ctx.fillStyle = "rgba(255,255,255,.9)";
    circ(x - 10, yb - 8 + w, 4 + 0.8 * w2);
    circ(x + 12, yb - 9 - w, 3.5 - 0.8 * w2);
    circ(x + 1, yb - 12 + w2, 3);
    circ(x - 26, yb - 4 - w, 2.2);
    circ(x + 27, yb - 5 + w2, 2);
  }
}

// ---------- wiatr „>>>” ----------
// Pas wiatru: jasnoniebieskie płyty pod strzałkami
function skyWindStatic() {
  for (const run of skyKind("+")) {
    // płyty zabarwione na błękit na całą szerokość drogi (spoiny prześwitują), ucięte końce – część drogi, nie naklejka (7.12.2026)
    skyStroke(run, 28, SKY3.wind, 0, "butt");
    // białe smugi powietrza wzdłuż pasa, na przemian przy górnym i dolnym brzegu
    ctx.strokeStyle = "rgba(255,255,255,.75)";
    ctx.lineWidth = 1.3;
    ctx.lineCap = "round";
    let next = run[0].d + 10,
      j = 0;
    for (const s of run) {
      if (s.d < next || s.d > run[run.length - 1].d - 16) continue;
      next = s.d + 17;
      const c = Math.cos(s.ang),
        sn = Math.sin(s.ang),
        o = [-8, 7, -2, 9, -9, 3][j++ % 6],
        l = 6 + (j % 3) * 3,
        x = s.x - sn * o,
        y = s.y + c * o;
      ctx.beginPath();
      ctx.moveTo(x - (c * l) / 2, y - (sn * l) / 2);
      ctx.lineTo(x + (c * l) / 2, y + (sn * l) / 2);
      ctx.stroke();
    }
  }
}
// Mapy 3/4: jeden równy sznur strzałek płynie przez całe płyty i łagodnie znika na końcach. Miejsce liczone dokładnie między
// próbkami trasy (zaokrąglanie do próbki dawało „zacinanie”). Kropki trasy na tym odcinku są schowane (tdRoutePreview, 28g).
const TP_WIATR_V = 46, // px/s
  TP_WIATR_GAP = 24;
function tpWiatrDyn() {
  for (const run of skyKind("+")) {
    const d0 = run[0].d,
      L = run[run.length - 1].d - d0;
    if (L < 40) continue;
    let i = 0;
    for (let q = (skyT() * TP_WIATR_V) % TP_WIATR_GAP; q < L; q += TP_WIATR_GAP) {
      while (i < run.length - 2 && run[i + 1].d - d0 < q) i++;
      const a = run[i],
        b = run[i + 1],
        f = Math.max(0, Math.min(1, (d0 + q - a.d) / Math.max(1e-4, b.d - a.d))),
        x = a.x + (b.x - a.x) * f,
        y = a.y + (b.y - a.y) * f;
      ctx.globalAlpha = Math.max(0, Math.min(1, (q - 8) / 22, (L - 8 - q) / 22));
      tdChevron(x, y + 1.4, a.ang, 1.5, "#5E9FD6");
      tdChevron(x, y, a.ang, 1.5, SKY3.windC);
    }
    ctx.globalAlpha = 1;
  }
}
// Stara mapa 1 (widok z boku): strzałki „>>>” jadące z wiatrem i zawijasy podmuchów przy brzegach drogi
function skyWindDyn() {
  if (skyIsTop()) return void tpWiatrDyn();
  const t = skyT();
  for (const run of skyKind("+")) {
    const n = run.length,
      L = run[n - 1].d - run[0].d;
    if (L < 40) continue;
    const at = (d) => run[Math.max(0, Math.min(n - 1, Math.round(((d - run[0].d) / L) * (n - 1))))];
    for (let g = 0; g < 2; g++) {
      const p = (t * 0.35 + g / 2) % 1,
        a = Math.sin(Math.PI * p);
      ctx.globalAlpha = CALM ? 1 : a;
      for (let j = 0; j < 3; j++) {
        const s = at(run[0].d + 14 + (L - 40) * p + 8 * j);
        tdChevron(s.x, s.y + 1.4, s.ang, 1.45, "#5E9FD6");
        tdChevron(s.x, s.y, s.ang, 1.45, SKY3.windC);
      }
    }
    // podmuchy: smuga z zawinięciem na końcu, nad i pod drogą
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 1.6;
    ctx.lineCap = "round";
    for (let g = 0; g < 2; g++) {
      const p = (t * 0.28 + g * 0.5 + 0.25) % 1,
        s = at(run[0].d + L * p),
        side = g ? 1 : -1,
        c = Math.cos(s.ang),
        sn = Math.sin(s.ang),
        nx = -sn * side,
        ny = c * side,
        bx = s.x + nx * 18,
        by = s.y + ny * 18;
      ctx.globalAlpha = CALM ? 0.8 : 0.85 * Math.sin(Math.PI * p);
      ctx.beginPath();
      ctx.moveTo(bx - c * 22, by - sn * 22);
      ctx.lineTo(bx, by);
      ctx.arc(bx + nx * 3.5, by + ny * 3.5, 3.5, Math.atan2(-ny, -nx), Math.atan2(-ny, -nx) + (side > 0 ? -1 : 1) * 4.2, side < 0);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
}

// ---------- gęsta chmura ----------
// Kłęby z tyłu (nad drogą, częściowo przykryte płytami) i z przodu (pod drogą, na płytach) – warstwa stała
// kłęby w kępach różnej wielkości z prześwitami (stała losowość z ziarna mapy), za drogą i na przednim brzegu
function skyCloudBack(front) {
  // przednie kłęby rysowane osobno i nakładane jako półprzezroczysta całość – widać przez nie drogę (7.12.2026)
  if (front === true && skyKind("-").length) {
    const main = ctx,
      off = document.createElement("canvas");
    off.width = main.canvas.width;
    off.height = main.canvas.height;
    ctx = off.getContext("2d");
    ctx.setTransform(main.getTransform());
    skyCloudBack(2);
    ctx = main;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 0.5;
    ctx.drawImage(off, 0, 0);
    ctx.restore();
    return;
  }
  for (const run of skyKind("-")) {
    const b = skyBox(run),
      y = (b.y0 + b.y1) / 2,
      r = tdRng(TD.L.seed + (front ? 71 : 53));
    let x = b.x0 - 12 + 10 * r();
    while (x < b.x1 + 10) {
      const n = 1 + Math.floor(3 * r()); // kępa 1–3 kłębów
      for (let i = 0; i < n; i++) {
        const s = (front ? 0.28 : 0.4) + (front ? 0.2 : 0.32) * r(),
          dx = i * (14 + 8 * r()),
          dy = (front ? 24 : -9) + (r() - 0.5) * (front ? 6 : 10);
        skyPuff(x + dx, y + dy, s);
      }
      x += n * 16 + 18 + 26 * r(); // prześwit między kępami
    }
  }
}
// Welon chmury nad stworami: jedna ścieżka z kół (bez ciemniejszych zakładek), półprzezroczysta, lekko faluje
function tdSkyFront() {
  const t = skyT();
  for (const run of skyKind("-")) {
    const b = skyBox(run),
      y = (b.y0 + b.y1) / 2,
      pion = skyIsTop() && b.y1 - b.y0 > b.x1 - b.x0, // droga w górę lub w dół (mapa 3)
      n = Math.max(2, Math.round((pion ? b.y1 - b.y0 : b.x1 - b.x0) / 18));
    ctx.fillStyle = "rgba(255,255,255,.28)"; // lekki welon – stwory zawsze widać (czytelność, 7.12.2026)
    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
      const w = (i % 2 ? 4 : -3) + 1.5 * Math.sin(1.1 * t + 2 * i),
        x = pion ? (b.x0 + b.x1) / 2 + w : b.x0 + ((b.x1 - b.x0) * i) / n + 3 * Math.sin(0.8 * t + i),
        yy = pion ? b.y0 + ((b.y1 - b.y0) * i) / n + 3 * Math.sin(0.8 * t + i) : y - 2 + w,
        r = 9 + (i % 3) * 1.5;
      ctx.moveTo(x + r, yy);
      ctx.arc(x, yy, r, 0, 6.283);
    }
    ctx.fill();
  }
}
function tdSkyDyn() {
  skyFallDyn();
  skyWindDyn();
  skyIsleDripsDyn(); // kropelki ze strużek pod wyspami (28b)
  skyPetals(); // płatki sakury (28g)
  skyDecoDyn(); // ruchome ozdoby (balon, wiatraczki, flagi), 28f
}

// ---------- kremowy łuk z bloków (portal i baza) ----------
// x, y – środek dołu; r – promień wewnętrzny, t – grubość, h – wysokość słupów (do środka łuku)
function skyArch(x, y, r, t, h) {
  const R = r + t,
    cy = y - h;
  // słupy
  for (const sd of [-1, 1]) {
    const px = x + sd * (r + t / 2);
    ctx.fillStyle = SKY3.archD;
    rr(px - t / 2, cy, t, h, 2);
    ctx.fill();
    ctx.fillStyle = SKY3.arch;
    rr(px - t / 2, cy, t - 2.5, h, 2);
    ctx.fill();
    ctx.fillStyle = SKY3.archL;
    ctx.fillRect(px - t / 2 + 1.5, cy + 2, 2, h - 4);
    // spoiny bloków
    ctx.fillStyle = SKY3.archD;
    for (let yy = cy + 12; yy < y - 6; yy += 12) ctx.fillRect(px - t / 2, yy, t - 2.5, 1.3);
    // podstawa
    ctx.fillStyle = SKY3.archDD;
    rr(px - t / 2 - 3, y - 6, t + 6, 8, 2.5);
    ctx.fill();
    ctx.fillStyle = SKY3.arch;
    rr(px - t / 2 - 3, y - 7, t + 6, 5, 2);
    ctx.fill();
  }
  // pierścień łuku
  ctx.fillStyle = SKY3.archD;
  ctx.beginPath();
  ctx.arc(x, cy + 1.5, R, Math.PI, 0);
  ctx.arc(x, cy + 1.5, r, 0, Math.PI, true);
  ctx.fill();
  ctx.fillStyle = SKY3.arch;
  ctx.beginPath();
  ctx.arc(x, cy, R, Math.PI, 0);
  ctx.arc(x, cy, r, 0, Math.PI, true);
  ctx.fill();
  ctx.strokeStyle = SKY3.archL;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, cy, R - 2, Math.PI + 0.15, 1.5 * Math.PI - 0.1);
  ctx.stroke();
  // spoiny pierścienia
  ctx.strokeStyle = SKY3.archD;
  ctx.lineWidth = 1.3;
  for (const a of [0.2, 0.42, 0.58, 0.8]) {
    const an = Math.PI + Math.PI * a;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(an) * r, cy + Math.sin(an) * r);
    ctx.lineTo(x + Math.cos(an) * R, cy + Math.sin(an) * R);
    ctx.stroke();
  }
  // zwornik
  ctx.fillStyle = SKY3.archD;
  rr(x - 5, cy - R - 2, 10, t + 3, 2.5);
  ctx.fill();
  ctx.fillStyle = SKY3.archL;
  rr(x - 5, cy - R - 2, 10, 3.5, 1.5);
  ctx.fill();
}
// Otwór łuku jako ścieżka (do wypełnienia i przycięcia)
function skyArchHole(x, y, r, h) {
  ctx.beginPath();
  ctx.moveTo(x - r, y);
  ctx.lineTo(x - r, y - h);
  ctx.arc(x, y - h, r, Math.PI, 0);
  ctx.lineTo(x + r, y);
  ctx.closePath();
}

// ---------- portal wejścia ----------
// Kremowy łuk z granatowo-niebieską taflą i białymi falami „≈”, które płyną w bok
function tdSkyGate(x, y) {
  // brama o 20% większa niż pierwotny rysunek (skala wokół podstawy), żeby było ją widać obok ozdób
  ctx.save();
  ctx.translate(x, y + 12);
  ctx.scale(1.2, 1.2);
  ctx.translate(-x, -(y + 12));
  skyGateDraw(x, y);
  ctx.restore();
}
function skyGateDraw(x, y) {
  const yb = y + 12,
    r = 13,
    h = 34,
    t = skyT();
  const g = ctx.createLinearGradient(0, yb - h - r, 0, yb);
  g.addColorStop(0, SKY3.gate1);
  g.addColorStop(1, SKY3.gate2);
  ctx.fillStyle = g;
  skyArchHole(x, yb, r, h);
  ctx.fill();
  ctx.save();
  skyArchHole(x, yb, r, h);
  ctx.clip();
  ctx.lineCap = "round";
  // wolno wirujące jasne łuki w tafli (przy CALM stoją)
  for (let k = 0; k < 3; k++) {
    const a0 = k * 2.1 + (k % 2 ? -1 : 1) * 1.3 * t;
    ctx.strokeStyle = `rgba(170,215,255,${0.45 - k * 0.1})`;
    ctx.lineWidth = 2.4 - k * 0.5;
    ctx.beginPath();
    ctx.arc(x, yb - h / 2 - 4, 5 + 5 * k, a0, a0 + 2.4);
    ctx.stroke();
  }
  for (let i = 0; i < 3; i++) {
    const yy = yb - h + 2 + i * 9;
    ctx.strokeStyle = `rgba(235,246,255,${0.95 - i * 0.12})`;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let k = 0; k <= 16; k++) {
      const px = x - 9 + (18 * k) / 16,
        py = yy + 2.2 * Math.sin(0.75 * k + 3 * t + i * 1.4);
      k ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();
  // błysk, gdy z portalu wychodzi stwór (przy CALM bez powiększania)
  if (TD.gateFx > 0) {
    const g = TD.gateFx;
    ctx.fillStyle = `rgba(230,246,255,${0.6 * g})`;
    circ(x, yb - h / 2 - 4, CALM ? 16 : 12 + 16 * (1 - g));
    ctx.fillStyle = `rgba(255,255,255,${0.7 * g})`;
    circ(x, yb - h / 2 - 4, CALM ? 7 : 5 + 6 * (1 - g));
  }
  skyArch(x, yb, r, 8, h);
}

// ---------- baza: łuk z kryształem i fioletowe chorągwie ----------
function skyBanner(x, y) {
  ctx.fillStyle = SKY3.pole;
  ctx.fillRect(x - 1, y - 2, 2, 46);
  ctx.fillStyle = SKY3.gold;
  ctx.beginPath();
  ctx.moveTo(x, y - 7);
  ctx.lineTo(x + 2.6, y - 2.5);
  ctx.lineTo(x, y + 1);
  ctx.lineTo(x - 2.6, y - 2.5);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(x - 6.5, y + 2, 13, 2);
  // płachta z wcięciem na dole
  ctx.fillStyle = SKY3.banD;
  ctx.beginPath();
  ctx.moveTo(x - 6, y + 4);
  ctx.lineTo(x + 6, y + 4);
  ctx.lineTo(x + 6, y + 25);
  ctx.lineTo(x, y + 21);
  ctx.lineTo(x - 6, y + 25);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = SKY3.ban;
  ctx.beginPath();
  ctx.moveTo(x - 6, y + 4);
  ctx.lineTo(x + 4, y + 4);
  ctx.lineTo(x + 4, y + 23.2);
  ctx.lineTo(x, y + 21);
  ctx.lineTo(x - 6, y + 25);
  ctx.closePath();
  ctx.fill();
  // kremowy romb
  ctx.fillStyle = SKY3.archL;
  ctx.beginPath();
  ctx.moveTo(x, y + 8);
  ctx.lineTo(x + 3, y + 12);
  ctx.lineTo(x, y + 16);
  ctx.lineTo(x - 3, y + 12);
  ctx.closePath();
  ctx.fill();
}
// Kryształ z jasną i ciemną ścianką (pęka i szarzeje, gdy ubywa żyć)
function skyCrystal(x, y, w, h, hp) {
  const ok = hp > 0.35;
  ctx.fillStyle = ok ? SKY3.crysD : "#9AA6C6";
  ctx.beginPath();
  ctx.moveTo(x, y - h);
  ctx.lineTo(x - w, y - h * 0.62);
  ctx.lineTo(x - w * 0.75, y);
  ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = ok ? SKY3.crys : "#BAC3DC";
  ctx.beginPath();
  ctx.moveTo(x, y - h);
  ctx.lineTo(x + w, y - h * 0.62);
  ctx.lineTo(x + w * 0.75, y);
  ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = ok ? SKY3.crysL : "#D6DCEB";
  ctx.beginPath();
  ctx.moveTo(x, y - h);
  ctx.lineTo(x + w * 0.45, y - h * 0.6);
  ctx.lineTo(x, y - h * 0.15);
  ctx.closePath();
  ctx.fill();
}
function tdSkyBase(x, y) {
  const hp = TD.lives / TD.L.lives,
    t = skyT(),
    s = Math.sin(2 * t),
    yb = y + 10,
    r = 17,
    h = 36,
    shake = TD.fear > 0 && TD.fear < 5 && !CALM ? 2 * Math.sin(50 * T) : 0;
  skyBanner(x - 32, yb - 50);
  skyBanner(x + 32, yb - 50);
  // tło otworu: jasne niebo
  const g = ctx.createLinearGradient(0, yb - h - r, 0, yb);
  g.addColorStop(0, SKY3.sky1);
  g.addColorStop(1, SKY3.sky2);
  ctx.fillStyle = g;
  skyArchHole(x, yb, r, h);
  ctx.fill();
  // poświata kryształu
  ctx.fillStyle = `rgba(230,248,255,${0.35 + 0.25 * hp + 0.1 * s})`;
  ell(x, yb - 24, 14, 22);
  // kępa kryształów: duży w środku, dwa mniejsze po bokach
  ctx.save();
  ctx.translate(shake, 0);
  skyCrystal(x - 9, yb - 3, 5, 18, hp);
  skyCrystal(x + 9, yb - 3, 5.5, 21, hp);
  skyCrystal(x, yb - 2 + 1.5 * s, 8, 38, hp);
  // pęknięcia: jedno od 3/4 żyć, drugie od połowy, trzecie od 1/4
  ctx.strokeStyle = "rgba(58,72,140,.75)";
  ctx.lineWidth = 1.1;
  ctx.lineCap = ctx.lineJoin = "round";
  [
    [0.75, [-2, -31, 1.5, -26, -1, -22]],
    [0.5, [4, -24, 0.5, -18, 3, -13, -1, -8]],
    [0.25, [-5, -20, -1.5, -15, -4, -10, 0, -5]],
  ].forEach(([q, p]) => {
    if (hp > q) return;
    ctx.beginPath();
    for (let i = 0; i < p.length; i += 2) ctx.lineTo(x + p[i], yb + p[i + 1]);
    ctx.stroke();
  });
  // przetrwana fala: kryształ rozbłyska (TD.shine, 25) – poświata, promienie i iskierki
  if (TD.shine > 0) {
    const q = TD.shine, a = Math.min(1, 2 * q), R = CALM ? 30 : 22 + 16 * (1 - q), g = ctx.createRadialGradient(x, yb - 22, 2, x, yb - 22, R);
    g.addColorStop(0, `rgba(255,255,255,${0.85 * a})`);
    g.addColorStop(0.45, `rgba(190,238,255,${0.55 * a})`);
    g.addColorStop(1, "rgba(190,238,255,0)");
    ctx.fillStyle = g;
    circ(x, yb - 22, R);
    if (!CALM)
      for (let i = 0; i < 7; i++) {
        const b = i * 0.898 + 0.4, d = 16 + 26 * (1 - q) + 3 * (i % 3), px = x + Math.cos(b) * d, py = yb - 22 + Math.sin(b) * d * 0.9, r = 3.4 * a;
        ctx.fillStyle = i % 2 ? "#FFFFFF" : "#FFE9A8";
        ctx.beginPath();
        for (let k = 0; k < 8; k++) ctx.lineTo(px + Math.cos(k * 0.785) * (k % 2 ? r * 0.3 : r), py + Math.sin(k * 0.785) * (k % 2 ? r * 0.3 : r));
        ctx.fill();
      }
  }
  // błysk kryształu przy utracie życia (TD.hurt, 28g) – różowo-biała poświata
  if (TD.hurt > 0) {
    const g = TD.hurt;
    ctx.fillStyle = `rgba(255,190,220,${0.5 * g})`;
    circ(x, yb - 20, CALM ? 22 : 18 + 12 * (1 - g));
    ctx.fillStyle = `rgba(255,255,255,${0.55 * g})`;
    circ(x, yb - 22, CALM ? 10 : 8 + 6 * (1 - g));
  }
  ctx.restore();
  // stopień pod łukiem
  ctx.fillStyle = SKY3.archDD;
  rr(x - 30, yb - 2, 60, 8, 3);
  ctx.fill();
  ctx.fillStyle = SKY3.arch;
  rr(x - 28, yb - 4, 56, 5, 2.5);
  ctx.fill();
  skyArch(x, yb, r, 9, h);
}
