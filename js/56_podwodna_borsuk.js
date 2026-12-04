// 56_podwodna_borsuk.js — Podwodna twierdza: Borsuk Bazyli w skafandrze nurka (TD.vd). W przerwie po jednej z fal 2–7
// podpływa do myszki-strażniczki (mosiężny hełm z okienkiem, płetwy, wąż powietrza, sakiewki przy pasie)
// i czeka do startu następnej fali. Złoty przycisk „Dobij targu” nad „▶ Fala” (albo dotknięcie borsuka, klawisz E)
// otwiera to samo okno handlu skórkami co na mapie (openVendor/VEND z `22`); po handlu lub starcie fali odpływa (tdVendBye).
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).

// czy i po której fali pojawi się borsuk (wołane z tdStart). Mniej więcej co 2. gra; po 2 pudłach na pewno.
function tdVendPlan() {
  TD.vdW = 0;
  TD.vd = null;
  let m = 0;
  try {
    m = +localStorage.getItem("fasolka_tdvmiss") || 0;
  } catch (t) {}
  const hit = m >= 2 || Math.random() < 0.45;
  try {
    localStorage.setItem("fasolka_tdvmiss", hit ? 0 : m + 1);
  } catch (t) {}
  hit && (TD.vdW = 2 + Math.floor(Math.random() * 6));
}
// miejsce obok myszki, po stronie dalszej od kryształu; przy prawej krawędzi (okrągłe przyciski pauzy itp.)
// – po drugiej stronie kryształu
function tdVendSpot() {
  const L = TD.L;
  let s = L.mouse[0] >= L.base[0] ? 1 : -1,
    x = L.mouse[0] + 46 * s;
  if (x > TD_W - 70) ((s = -1), (x = L.base[0] - 54));
  return [Math.max(34, x), L.mouse[1] - 16, s];
}
// wołane z tdSim po wyczyszczeniu fali TD.vdW
function tdVendCome() {
  const [tx, ty, s] = tdVendSpot();
  TD.vd = { st: "in", t: 0, x: s > 0 ? TD_W + 50 : -50, y: ty + 60, side: s, f: -s, stock: vendStock(), bub: 0 };
  TD.vdW = 0;
  tdSfx("whale");
  tdMsg("Borsuk Bazyli przypłynął ze skórkami!", 2.6);
}
// odpływa: po handlu (deal=1, z closeVendor) albo gdy zaczyna się fala
function tdVendBye(deal) {
  const v = TD.vd;
  if (!v || v.st === "out") return;
  v.st = "out";
  v.t = 0;
  tdText(v.x, v.y - 50, deal ? "Nikomu ani słowa…" : "Może następnym razem…", "#5E2E4E");
}
function tdVendReady() {
  return !!(TD.vd && TD.vd.st === "wait" && TD.mode === "build");
}
function tdVendDeal() {
  if (!tdVendReady() || VEND) return;
  TD.menu = null;
  openVendor(TD.vd.stock);
}
// ruch (wołane z updateTD)
function tdVendUpd(dt) {
  const v = TD.vd;
  if (!v) return;
  v.t += dt;
  v.bub -= dt;
  if (v.bub <= 0 && !CALM) {
    // bąbelki z zaworu hełmu
    v.bub = 0.5 + 0.5 * Math.random();
    TD.fx.push({ x: v.x - 12 * v.f, y: v.y - 44, vx: 6 * (Math.random() - 0.5), vy: -20, life: 1.4, max: 1.4, c: "#DFF6FF", r: 1.4 + 1.6 * Math.random(), bub: 1 });
  }
  if (v.st === "out") {
    // w bok i w górę, z rozpędem
    v.x += v.side * 120 * dt * Math.min(1, v.t * 1.5);
    v.y -= 50 * dt;
    v.f = v.side;
    (v.x < -60 || v.x > TD_W + 60) && (TD.vd = null);
    return;
  }
  const [tx, ty] = tdVendSpot(),
    k = v.st === "in" ? 1.6 : 4;
  v.x += (tx - v.x) * Math.min(1, k * dt);
  v.y += (ty - v.y) * Math.min(1, k * dt);
  v.f = TD.L.mouse[0] < v.x ? -1 : 1;
  v.st === "in" && (v.t > 2.4 || Math.hypot(tx - v.x, ty - v.y) < 4) && ((v.st = "wait"), (v.t = 0));
}

// ---------- wygląd ----------
// Borsuk-nurek w układzie mapy (wołany z tdDynamic w kolejności od tyłu do przodu).
// Skafander w kolorach płaszcza z `22` (grafit, bordowa wstążka), mosiężny hełm, fioletowe płetwy.
function tdVendDiver() {
  const v = TD.vd;
  if (!v) return;
  const swim = v.st !== "wait",
    t = CALM ? 0 : T,
    bob = CALM ? 0 : 2.2 * Math.sin(2.2 * T),
    kick = Math.sin(t * (swim ? 10 : 4)),
    tilt = swim ? 0.3 * v.f : 0.04 * Math.sin(1.3 * t); // przy pływaniu pochyla się do przodu
  // cień na podeście, gdy czeka
  if (v.st === "wait") {
    ctx.fillStyle = "rgba(40,30,80,.16)";
    ell(v.x, v.y + 18, 13, 3);
  }
  ctx.save();
  ctx.translate(v.x, v.y + bob);
  ctx.rotate(tilt);
  ctx.scale(v.f, 1);
  // wąż powietrza: z tyłu hełmu łukiem w górę, ku powierzchni
  ctx.strokeStyle = "#5A5468";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-13, -32);
  ctx.bezierCurveTo(-26, -40, -18 + 3 * Math.sin(t * 1.4), -66, -30 + 4 * Math.sin(t * 1.1), -92);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.18)";
  ctx.lineWidth = 1;
  ctx.stroke();
  // płetwy (za nogami): wymach przy pływaniu, delikatnie przy czekaniu
  for (const d of [-1, 1]) {
    const a = 0.35 * kick * d;
    ctx.save();
    ctx.translate(d * 4, 12);
    ctx.rotate(a);
    ctx.fillStyle = d < 0 ? "#6F4FB0" : "#8A68CC";
    ctx.beginPath();
    ctx.moveTo(-3, 0);
    ctx.lineTo(3, 0);
    ctx.lineTo(7, 12);
    ctx.quadraticCurveTo(0, 15, -7, 12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.22)";
    rr(-1, 3, 2, 9, 1);
    ctx.fill();
    ctx.restore();
  }
  // nogi (skafander)
  ctx.fillStyle = "#3E3A56";
  rr(-8, 4, 7, 11, 3);
  ctx.fill();
  rr(1, 4, 7, 11, 3);
  ctx.fill();
  // butla na plecach
  ctx.fillStyle = "#C98A3A";
  rr(-17, -22, 9, 24, 4.5);
  ctx.fill();
  ctx.fillStyle = "#E8B04A";
  rr(-16, -21, 3.5, 22, 2);
  ctx.fill();
  ctx.fillStyle = "#8E5A24";
  rr(-15, -25, 5, 4, 1.5);
  ctx.fill();
  // tułów – gruby skafander (kształt płaszcza borsuka)
  ctx.fillStyle = "#4E4858";
  ctx.beginPath();
  ctx.moveTo(-12, 6);
  ctx.lineTo(-11, -18);
  ctx.quadraticCurveTo(0, -25, 11, -18);
  ctx.lineTo(12, 6);
  ctx.quadraticCurveTo(0, 10, -12, 6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#3E3A56";
  ctx.beginPath();
  ctx.moveTo(4, -21);
  ctx.quadraticCurveTo(10, -20, 11, -18);
  ctx.lineTo(12, 6);
  ctx.quadraticCurveTo(8, 7.5, 4, 8);
  ctx.closePath();
  ctx.fill();
  // łatka-skórka na piersi (znak handlarza)
  ctx.fillStyle = "#F2E6CF";
  rr(-4, -15, 9, 7, 2);
  ctx.fill();
  ctx.fillStyle = "#8E3A5E";
  rr(-4, -12.4, 9, 1.6, 0.8);
  ctx.fill();
  // pas z mosiężną klamrą i sakiewkami
  ctx.fillStyle = "#8E3A5E";
  rr(-12, -4, 24, 4, 2);
  ctx.fill();
  ctx.fillStyle = "#E8B04A";
  rr(-2.5, -4.6, 5, 5.2, 1.4);
  ctx.fill();
  const sw = CALM ? 0 : 0.15 * Math.sin(t * 3);
  for (const [px, c1, c2] of [
    [-9, "#C47A3E", "#DA9858"],
    [8, "#8E5EC4", "#A97ED8"],
  ]) {
    ctx.save();
    ctx.translate(px, 0);
    ctx.rotate(sw);
    ctx.fillStyle = c1;
    ell(0, 4.5, 4.2, 4.6);
    ctx.fillStyle = c2;
    ell(-1.2, 3.8, 1.8, 2.8);
    ctx.fillStyle = "#F2C14E";
    rr(-2.6, -0.4, 5.2, 1.8, 0.9);
    ctx.fill();
    ctx.restore();
  }
  // łapa: przy czekaniu macha do myszki, przy pływaniu wiosłuje
  const wave = v.st === "wait" ? -0.9 - 0.45 * Math.sin(t * 5) : -0.2 + 0.5 * kick;
  ctx.save();
  ctx.translate(9, -14);
  ctx.rotate(wave);
  ctx.fillStyle = "#4E4858";
  rr(-2.8, 0, 5.6, 12, 2.8);
  ctx.fill();
  ctx.fillStyle = "#2E2A36";
  circ(0, 12.5, 3);
  ctx.restore();
  // kołnierz hełmu
  ctx.fillStyle = "#B77C2E";
  ell(0, -22, 12.5, 4);
  ctx.fillStyle = "#E8B04A";
  ell(0, -23, 11.5, 3.2);
  // hełm: mosiężna kula z ciemniejszym bokiem
  const hy = -37;
  ctx.fillStyle = "#D49A40";
  circ(0, hy, 15);
  ctx.fillStyle = "#B77C2E";
  ctx.beginPath();
  ctx.arc(0, hy, 15, -1.2, 1.9);
  ctx.arc(1.5, hy, 13, 1.9, -1.2, true);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,236,180,.55)";
  ctx.beginPath();
  ctx.arc(0, hy, 13, 3.6, 4.7);
  ctx.arc(0, hy, 11, 4.7, 3.6, true);
  ctx.fill();
  // nity
  ctx.fillStyle = "#F6D58A";
  for (const a of [-2.5, 2.6, 1.5]) circ(13.4 * Math.cos(a), hy + 13.4 * Math.sin(a), 1.2);
  // okienko z twarzą borsuka od przodu (lekko w stronę myszki)
  const wx = 2.5,
    wy = hy + 1.5,
    wr = 10.2;
  ctx.fillStyle = "#8E5A24";
  circ(wx, wy, wr + 2);
  ctx.fillStyle = "#E8B04A";
  circ(wx, wy, wr + 1);
  ctx.fillStyle = "#2E2A46";
  circ(wx, wy, wr);
  ctx.save();
  ctx.beginPath();
  ctx.arc(wx, wy, wr, 0, 6.283);
  ctx.clip();
  // uszy, biała głowa, czarne pasy przez oczy i biały pas pośrodku – znak rozpoznawczy borsuka
  ctx.fillStyle = "#2E2A36";
  circ(wx - 7, wy - 6.5, 3);
  circ(wx + 7, wy - 6.5, 3);
  ctx.fillStyle = "#F2EEE6";
  ell(wx, wy + 0.5, 8.6, 8.4);
  ctx.fillStyle = "#2E2A36";
  ell(wx - 3.9, wy - 2.6, 2.7, 6.6, 0.22);
  ell(wx + 3.9, wy - 2.6, 2.7, 6.6, -0.22);
  ctx.fillStyle = "#B9B4C4";
  ell(wx, wy + 5.6, 5.4, 2.6);
  // oczy: lewe zwykłe, prawe – świecąca lampka jak na mapie
  const blink = !CALM && Math.sin(T * 1.3) > 0.985,
    lamp = CALM ? 0.85 : 0.65 + 0.35 * Math.sin(3 * T);
  ctx.fillStyle = "#F2EEE6";
  ell(wx - 3.6, wy - 0.6, 1.4, blink ? 0.3 : 1.4);
  ctx.fillStyle = `rgba(255,236,150,${lamp})`;
  ell(wx + 3.6, wy - 0.6, 1.9, blink ? 0.35 : 1.9);
  if (!blink) {
    ctx.fillStyle = "#2E2A36";
    circ(wx - 3.5, wy - 0.4, 0.75);
    circ(wx + 3.7, wy - 0.4, 0.85);
  }
  // nos i uśmiech
  ctx.fillStyle = "#2E2A36";
  ell(wx, wy + 3.6, 2, 1.4);
  ctx.fillStyle = "rgba(255,255,255,.5)";
  circ(wx - 0.6, wy + 3.2, 0.5);
  ctx.strokeStyle = "#4E4858";
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(wx - 2.2, wy + 6);
  ctx.quadraticCurveTo(wx, wy + 7.4, wx + 2.2, wy + 6);
  ctx.stroke();
  ctx.restore();
  // szyba: delikatny odblask (twarz ma zostać czytelna)
  ctx.fillStyle = "rgba(255,255,255,.55)";
  ctx.beginPath();
  ctx.arc(wx, wy, wr - 1.2, 3.6, 4.4);
  ctx.arc(wx, wy, wr - 3, 4.4, 3.6, true);
  ctx.fill();
  // kapelusz borsuka na czubku hełmu – grafitowy, z bordową wstążką (jak na mapie i na statku w Krainie kawy)
  ctx.fillStyle = "#2A2740";
  ell(0, hy - 13.5, 12, 3);
  rr(-7.5, hy - 24, 15, 10.5, 4);
  ctx.fill();
  ctx.fillStyle = "#8E3A5E";
  rr(-7.5, hy - 17.5, 15, 2.6, 1);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.14)";
  rr(-5.5, hy - 23, 3, 5, 1.5);
  ctx.fill();
  ctx.restore();
}
// dymek nad borsukiem i złoty przycisk „Dobij targu” nad „▶ Fala” (w układzie ekranu)
function tdVendUI() {
  const v = TD.vd;
  if (!v || v.st === "out" || TD.mode !== "build" || TD.menu) return;
  const f = tdTf(),
    sx = f.mx + v.x * f.sc,
    sy = f.my + v.y * f.sc;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // dymek
  ctx.font = TDF(700, 10);
  const s = v.st === "in" ? "Pssst… skórki z głębin?" : "Skórki prosto z wraku!",
    w = ctx.measureText(s).width + 18,
    bx = Math.max(8, Math.min(VW - w - 66, sx - w / 2)), // z prawej są okrągłe przyciski
    by = Math.max(42, sy - 92 * f.sc);
  ctx.fillStyle = "rgba(40,34,60,.9)";
  rr(bx, by, w, 20, 10);
  ctx.fill();
  ctx.fillStyle = "#F2E6CF";
  ctx.fillText(s, bx + w / 2, by + 10.5);
  // dotknięcie samego borsuka też otwiera handel
  TDui.push({ x: sx - 22 * f.sc, y: sy - 52 * f.sc, w: 44 * f.sc, h: 74 * f.sc, fn: tdVendDeal });
  if (v.st !== "wait") return void (ctx.textAlign = "left");
  const a = Math.min(1, v.t * 4),
    pul = CALM ? 1 : 1 + 0.04 * Math.sin(T * 5),
    pw = 136,
    ph = 34,
    px = VW - 8 - pw,
    py = VH - 48 - 10 - ph;
  ctx.save();
  ctx.globalAlpha = a;
  ctx.translate(px + pw / 2, py + ph / 2);
  ctx.scale(pul, pul);
  ctx.fillStyle = "rgba(60,30,10,.22)";
  rr(-pw / 2 + 1, -ph / 2 + 3, pw, ph, ph / 2);
  ctx.fill();
  const g = ctx.createLinearGradient(0, -ph / 2, 0, ph / 2);
  g.addColorStop(0, "#FFD873");
  g.addColorStop(1, "#E8A73A");
  ctx.fillStyle = g;
  rr(-pw / 2, -ph / 2, pw, ph, ph / 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.45)";
  rr(-pw / 2 + 10, -ph / 2 + 3, pw - 20, 5, 2.5);
  ctx.fill();
  ctx.fillStyle = "#5A2E14";
  ctx.font = TDF(800, 13);
  ctx.fillText("🦡 Dobij targu", -8, 0.5);
  drawCheese(pw / 2 - 18, 0, 0.55);
  ctx.restore();
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  TDui.push({ x: px, y: py, w: pw, h: ph, fn: tdVendDeal });
}
