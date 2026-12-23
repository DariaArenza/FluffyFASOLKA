// 28g_niebo_zycie.js — Little Bean Defense, mapa nieba: życie na mapie i czytelność (7.12.2026)
// Podgląd trasy przed falą, cienie chmur, płatki sakury, ptaszki w tle, falka po dotknięciu, błysk przy utracie życia,
// monety lecące do licznika. Wszystko, co się rusza dla ozdoby, przy CALM („Mniej ruchu”) stoi albo znika.

// ---------- 1. podgląd trasy: w przerwie jasne kropki płyną od portalu do bazy ----------
function tdRoutePreview() {
  if (TD.mode !== "build" || !TD.routeA) return;
  const R = tdCurRoute(),
    P = R.pts,
    gap = 26,
    off = CALM ? 0 : (T * 38) % gap;
  let seg = 0;
  for (let d = off; d < R.len - 10; d += gap) {
    while (seg < P.length - 2 && d > P[seg + 1].d) seg++;
    const a = P[seg],
      b = P[seg + 1],
      f = Math.max(0, Math.min(1, (d - a.d) / Math.max(1e-4, b.d - a.d))),
      x = a.x + (b.x - a.x) * f,
      y = a.y + (b.y - a.y) * f,
      // kropki rozjaśniają się przy portalu i gasną przy bazie
      al = Math.min(1, d / 60, (R.len - d) / 60);
    if (b.k === "+" && skyIsTop()) continue; // na płytach wiatru płyną strzałki (tpWiatrDyn, 28d)
    ctx.globalAlpha = 0.85 * al;
    ctx.fillStyle = "rgba(110,92,190,.45)";
    circ(x, y + 1, 3);
    ctx.fillStyle = "#FFFFFF";
    circ(x, y, 2.6);
  }
  ctx.globalAlpha = 1;
}

// ---------- 5. cienie chmur: duże miękkie plamy wolno płyną po mapie ----------
function skyCloudShadows() {
  if (CALM || skyIsTop()) return; // widok z góry: bez cieni, trawa ma być spokojna
  const span = TD_W + 700;
  for (let i = 0; i < 3; i++) {
    const x = ((T * 9 + i * 430) % span) - 350,
      y = 110 + i * 165 + 25 * Math.sin(0.05 * T + i),
      rx = 150 + 40 * i;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, 0.5);
    const g = ctx.createRadialGradient(0, 0, rx * 0.2, 0, 0, rx);
    g.addColorStop(0, "rgba(70,60,150,.11)");
    g.addColorStop(0.6, "rgba(70,60,150,.07)");
    g.addColorStop(1, "rgba(70,60,150,0)");
    ctx.fillStyle = g;
    circ(0, 0, rx);
    ctx.restore();
  }
}

// ---------- 6. płatki sakury spadają spod koron ----------
function skyPetals() {
  if (CALM || !TD.L.sky || !TD.L.sky.deco) return;
  for (const it of TD.L.sky.deco) {
    if (it.t !== "sakura") continue;
    const k = (it.s || 1) * (SKY_DECO_K.sakura || 1),
      n = Math.round(4 + 2 * k);
    for (let i = 0; i < n; i++) {
      const p = (T * 0.11 + i / n + ((i * 0.37) % 0.2)) % 1,
        sx = it.x + (((i * 47) % 50) - 25) * k,
        x = sx + 16 * k * p + 4 * Math.sin(2.2 * T + i * 1.7),
        y = it.y - 42 * k + (42 * k + 6) * p,
        a = Math.sin(Math.PI * p);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(2 * T + i);
      ctx.globalAlpha = 0.9 * a;
      ctx.fillStyle = i % 3 ? "#F7B8D2" : "#FFD9E8";
      ell(0, 0, 2.2, 1.2);
      ctx.restore();
    }
  }
  ctx.globalAlpha = 1;
}

// ---------- 7. ptaszki w tle (współrzędne ekranu, za mapą) ----------
function skyBirds(cx, cy) {
  if (CALM) return;
  for (const [per, y0, n, sp] of [
    [34, 70, 3, 1],
    [47, 150, 2, -1],
  ]) {
    const p = (T % per) / per,
      bx = sp > 0 ? -50 + (VW + 100) * p : VW + 50 - (VW + 100) * p,
      by = y0 + 14 * Math.sin(p * 9) - 0.12 * cy;
    ctx.strokeStyle = "rgba(96,84,160,.55)";
    ctx.lineWidth = 1.4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (let i = 0; i < n; i++) {
      const x = bx - sp * i * 13,
        y = by + (i % 2 ? 7 : -3) * Math.min(i, 1) + i * 3,
        w = 3 * Math.sin(9 * T + i * 1.3); // machanie skrzydłami
      ctx.beginPath();
      ctx.moveTo(x - 5, y - w);
      ctx.quadraticCurveTo(x - 2.5, y - 2, x, y);
      ctx.quadraticCurveTo(x + 2.5, y - 2, x + 5, y - w);
      ctx.stroke();
    }
  }
}

// ---------- 3. falka w miejscu dotknięcia (współrzędne ekranu) ----------
const TAPS = [];
function tdTapAdd(x, y) {
  TAPS.push({ x, y, t: T });
  if (TAPS.length > 6) TAPS.shift();
}
function tdTapFx() {
  for (let i = TAPS.length - 1; i >= 0; i--) {
    const q = TAPS[i],
      p = (T - q.t) / 0.4;
    if (p >= 1 || p < 0) {
      TAPS.splice(i, 1);
      continue;
    }
    ctx.strokeStyle = `rgba(255,255,255,${0.9 * (1 - p)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(q.x, q.y, (CALM ? 8 : 4 + 12 * p), 0, 6.283);
    ctx.stroke();
    ctx.strokeStyle = `rgba(140,120,220,${0.5 * (1 - p)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(q.x, q.y, (CALM ? 10 : 6 + 14 * p), 0, 6.283);
    ctx.stroke();
  }
}

// ---------- 4. utrata życia: różowe brzegi ekranu (kryształ w bazie błyska – tdSkyBase w 28d) ----------
function tdHurtFx() {
  const h = TD.hurt || 0;
  if (h <= 0) return;
  const a = CALM ? 0.4 * Math.min(1, 2 * h) : 0.65 * h,
    m = Math.max(VW, VH),
    g = ctx.createRadialGradient(VW / 2, VH / 2, m * 0.35, VW / 2, VH / 2, m * 0.62);
  g.addColorStop(0, "rgba(255,120,170,0)");
  g.addColorStop(1, `rgba(255,120,170,${a})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VW, VH);
}

// ---------- 9. monety lecą od stwora do licznika u góry ----------
// Kwota dolicza się od razu (logika bez zmian); lecące monetki to tylko obrazek. Przy CALM ich nie ma.
function tdCoinFly(x, y, n) {
  if (CALM || !TD.flyC) return;
  if (TD.flyC.length > 14) return;
  const c = Math.min(3, Math.max(1, Math.round(n / 6)));
  for (let i = 0; i < c; i++) TD.flyC.push({ x: x + (i - (c - 1) / 2) * 6, y: y - 10, t0: T + 0.06 * i });
}
function tdCoinFx(f) {
  if (!TD.flyC) return;
  const tx = UI_BAR.coin, // ikonka monety w górnym pasku (26g)
    ty = 25;
  for (let i = TD.flyC.length - 1; i >= 0; i--) {
    const c = TD.flyC[i];
    const p = Math.max(0, T - c.t0) / 0.65;
    if (p >= 1) {
      TD.flyC.splice(i, 1);
      continue;
    }
    const sx = c.x * f.sc + f.mx,
      sy = c.y * f.sc + f.my,
      e = p * p * (3 - 2 * p), // łagodny start i koniec
      x = sx + (tx - sx) * e,
      y = sy + (ty - sy) * e - 40 * Math.sin(Math.PI * p),
      r = 5 - 1.5 * p;
    ctx.fillStyle = "#E0A93A";
    circ(x, y + 1, r);
    ctx.fillStyle = "#FFD45E";
    circ(x, y, r);
    ctx.fillStyle = "#FFF1B8";
    circ(x - r * 0.3, y - r * 0.3, r * 0.35);
  }
}
