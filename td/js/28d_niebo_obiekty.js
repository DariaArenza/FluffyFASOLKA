// 28d_niebo_obiekty.js — Little Bean Defense, Podniebne Królestwo (krok 3B): wodospad (odcinek „b”), wiatr „>>>” („+”),
// gęsta chmura („-”), portal wejścia (tdSkyGate) i łuk z kryształem – baza (tdSkyBase).
// Część stała (woła tdSkyStatic w 28c): skyFallStatic, skyWindStatic, skyCloudBack. Część ruchoma (tdDynamic w 26c):
// tdSkyDyn – przed stworami (pianka i bąbelki wodospadu, podmuchy wiatru), tdSkyFront – po stworach (welon chmury).
// Ruch wody, wiatru i chmury stoi przy CALM („Mniej ruchu”).
const SKY3 = {
  fall: "#7CC8F4", // woda
  fallL: "#C3EBFC", // jasne brzegi strumienia
  fallD: "#6BBDEE",
  foam: "#FFFFFF",
  wind: "rgba(176,224,252,.42)", // pas wiatru na płytach
  windC: "#E6F7FF", // strzałki wiatru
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
// Strumień 30 px: jasne brzegi, ciemniejszy pas przy lewym brzegu, falista piana pod krawędzią drogi
function skyFallStatic() {
  for (const run of skyKind("b")) {
    const b = skyBox(run),
      x = (b.x0 + b.x1) / 2,
      y0 = b.y0 - 8,
      h = b.y1 - y0 + 10;
    ctx.fillStyle = "rgba(90,80,170,.18)"; // cień na skale za wodą
    rr(x - 15, y0 + 6, 36, h, 8);
    ctx.fill();
    ctx.fillStyle = SKY3.fallL;
    rr(x - 18, y0, 36, h, 8);
    ctx.fill();
    ctx.fillStyle = SKY3.fall;
    rr(x - 14, y0, 28, h, 5);
    ctx.fill();
    ctx.fillStyle = SKY3.fallD;
    ctx.fillRect(x - 14, y0 + 18, 4, h - 22);
    // falista piana tuż pod krawędzią
    ctx.fillStyle = SKY3.foam;
    ctx.beginPath();
    ctx.moveTo(x - 17, y0 + 3);
    ctx.lineTo(x + 17, y0 + 3);
    ctx.lineTo(x + 17, y0 + 10);
    for (let i = 0; i <= 6; i++) ctx.lineTo(x + 17 - (34 * i) / 6, y0 + 10 + (i % 2 ? 4 : 0));
    ctx.closePath();
    ctx.fill();
  }
}
// Ruchome bąbelki (kółka i kropki) spływające w dół + rozprysk u dołu
function skyFallDyn() {
  const t = skyT();
  for (const run of skyKind("b")) {
    const b = skyBox(run),
      x = (b.x0 + b.x1) / 2,
      y0 = b.y0 + 18,
      h = b.y1 - y0 - 6;
    if (h < 10) continue;
    for (let i = 0; i < 7; i++) {
      const p = (t * 0.45 + i / 7 + (i * 0.37) % 0.1) % 1,
        y = y0 + h * p,
        bx = x + [-5, 4, -1, 6, -6, 2, -3][i],
        r = [2.6, 1.6, 3.2, 1.3, 2, 2.8, 1.5][i],
        a = Math.sin(Math.PI * p);
      if (i % 3 === 1) {
        ctx.fillStyle = `rgba(255,255,255,${0.9 * a})`;
        circ(bx, y, r * 0.8);
      } else {
        ctx.strokeStyle = `rgba(255,255,255,${0.9 * a})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(bx, y, r, 0, 6.283);
        ctx.stroke();
      }
    }
    // rozprysk na dolnej drodze
    const yb = b.y1 + 2,
      w = CALM ? 0 : Math.sin(5 * t);
    ctx.fillStyle = "rgba(255,255,255,.85)";
    circ(x - 15, yb - 2 + w, 3.2);
    circ(x + 16, yb - 1 - w, 2.6);
    circ(x - 9, yb - 7 - w, 2);
    circ(x + 10, yb - 8 + w, 1.8);
  }
}

// ---------- wiatr „>>>” ----------
// Pas wiatru: jasnoniebieskie płyty pod strzałkami
function skyWindStatic() {
  for (const run of skyKind("+")) skyStroke(run, 20, SKY3.wind, 0);
}
// Strzałki „>>>” jadące z wiatrem i zawijasy podmuchów przy brzegach drogi
function skyWindDyn() {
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
        tdChevron(s.x, s.y + 1.2, s.ang, 1.25, "#9ACBEB");
        tdChevron(s.x, s.y, s.ang, 1.25, SKY3.windC);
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
function skyCloudBack(front) {
  for (const run of skyKind("-")) {
    const b = skyBox(run),
      n = Math.max(2, Math.round((b.x1 - b.x0) / 26));
    for (let i = 0; i <= n; i++) {
      const x = b.x0 + ((b.x1 - b.x0) * i) / n,
        y = (b.y0 + b.y1) / 2,
        s = 0.48 + 0.1 * (i % 2);
      if (front) skyPuff(x + 6, y + 20, s * 0.9);
      else skyPuff(x - 4, y - 8, s);
    }
  }
}
// Welon chmury nad stworami: jedna ścieżka z kół (bez ciemniejszych zakładek), półprzezroczysta, lekko faluje
function tdSkyFront() {
  const t = skyT();
  for (const run of skyKind("-")) {
    const b = skyBox(run),
      y = (b.y0 + b.y1) / 2,
      n = Math.max(2, Math.round((b.x1 - b.x0) / 18));
    ctx.fillStyle = "rgba(255,255,255,.5)";
    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
      const x = b.x0 + ((b.x1 - b.x0) * i) / n + 3 * Math.sin(0.8 * t + i),
        yy = y - 2 + (i % 2 ? 4 : -3) + 1.5 * Math.sin(1.1 * t + 2 * i),
        r = 11 + (i % 3) * 2;
      ctx.moveTo(x + r, yy);
      ctx.arc(x, yy, r, 0, 6.283);
    }
    ctx.fill();
  }
}
function tdSkyDyn() {
  skyFallDyn();
  skyWindDyn();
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
  if (TD.gateFx > 0 && !CALM) {
    ctx.fillStyle = `rgba(214,240,255,${0.5 * TD.gateFx})`;
    circ(x, yb - h + 4, 14 + 12 * (1 - TD.gateFx));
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
  if (hp < 0.5) {
    ctx.strokeStyle = "rgba(70,70,130,.6)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x - 2, yb - 30);
    ctx.lineTo(x + 2, yb - 22);
    ctx.lineTo(x - 2, yb - 15);
    ctx.lineTo(x + 3, yb - 7);
    ctx.stroke();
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
