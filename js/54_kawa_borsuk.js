// 54_kawa_borsuk.js — Kraina kawy: statek borsuka-handlarza (KW.vd). W przerwie po jednej z fal 2–6
// podlatuje do myszki statek-kawiarka z Borsukiem Bazylim; przycisk „Dobij targu” (albo E/Enter/spacja)
// zatrzymuje grę i otwiera to samo okno handlu skórkami co na mapie (openVendor/VEND z `22`).
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
const KWV_WAIT = 9; // tyle sekund borsuk czeka na myszkę, potem odlatuje
// czy i po której fali pojawi się borsuk (wołane z kwStart). Co 2. etap mniej więcej; po 2 pudłach na pewno.
function kwVendPlan() {
  KW.vdW = 0;
  if (KW.fromBoss) return;
  let m = 0;
  try {
    m = +localStorage.getItem("fasolka_kwvmiss") || 0;
  } catch (t) {}
  const hit = m >= 2 || Math.random() < 0.45;
  try {
    localStorage.setItem("fasolka_kwvmiss", hit ? 0 : m + 1);
  } catch (t) {}
  hit && (KW.vdW = 2 + Math.floor(Math.random() * 5));
}
// wołane z updateKW, gdy fala KW.vdW została wyczyszczona
function kwVendCome() {
  const p = KW.pl,
    side = p.x < VW / 2 ? 1 : -1;
  KW.vd = { st: "in", t: 0, side, x: side > 0 ? VW + 60 : -60, y: p.y - 120, stock: vendStock(), f: -side };
  KW.vdW = 0;
  sfx("crystal");
}
// borsuk odlatuje: po handlu (deal=1, z closeVendor) albo gdy myszka go zignorowała
function kwVendBye(deal) {
  const v = KW.vd;
  if (!v || v.st === "out") return;
  ((v.st = "out"), (v.t = 0), (v.deal = deal ? 1 : 0));
  kwText(v.x, v.y - 46, deal ? "Nikomu ani słowa…" : "Może następnym razem…", "#5E2E4E");
}
function kwVendDeal() {
  const v = KW.vd;
  if (!v || v.st !== "wait" || VEND) return;
  openVendor(v.stock);
}
// czy można teraz dobić targu (do klawiszy i przycisku)
function kwVendReady() {
  return !!(KW.vd && KW.vd.st === "wait" && "play" === KW.mode);
}
function kwVendUpd(dt) {
  const v = KW.vd;
  if (!v) return;
  v.t += dt;
  const p = KW.pl;
  if (v.st === "out") {
    // odlot w bok i do góry
    ((v.x += v.side * 260 * dt * Math.min(1, v.t * 2)), (v.y -= 150 * dt));
    (v.x < -90 || v.x > VW + 90 || v.y < -90) && (KW.vd = null);
    return;
  }
  // miejsce obok myszki (po tej stronie, gdzie jest więcej miejsca)
  let s = v.side;
  const tx0 = p.x + s * 96;
  (tx0 < 44 || tx0 > VW - 44) && (s = -s);
  const tx = Math.max(44, Math.min(VW - 44, p.x + s * 96)),
    ty = Math.max(110, Math.min(VH - 150, p.y - 14)),
    k = v.st === "in" ? 2.6 : 4;
  ((v.x += (tx - v.x) * Math.min(1, k * dt)), (v.y += (ty - v.y) * Math.min(1, k * dt)));
  v.f = p.x < v.x ? -1 : 1;
  v.st === "in" && (v.t > 1.4 || Math.hypot(tx - v.x, ty - v.y) < 8) && ((v.st = "wait"), (v.t = 0));
  // przerwa między falami trwa, dopóki borsuk czeka
  KW.waveT = Math.max(KW.waveT, 0.8);
  v.st === "wait" && v.t > KWV_WAIT && kwVendBye(0);
}
// ---------- wygląd ----------
// głowa borsuka (jak drawBadgerBody w `22`, bez stanu VENDOR): biała głowa z czarnym pasem, oko-lampka, kapelusz
function kwBadgerHead(x, y, f, blink) {
  (ctx.save(), ctx.translate(x, y), ctx.scale(f, 1));
  ((ctx.fillStyle = "#4E4858"), circ(-5, -7, 3), (ctx.fillStyle = "#8A8496"), circ(-5, -7, 1.5));
  ((ctx.fillStyle = "#F2EEE6"), ell(0, 0, 9, 8), ell(7, 2.4, 6.5, 4));
  ((ctx.fillStyle = "#B9B4C4"), ell(-1, 5, 7, 3.2));
  ((ctx.strokeStyle = "#2E2A36"), (ctx.lineWidth = 4.4), (ctx.lineCap = "round"), ctx.beginPath(), ctx.moveTo(-8, -3), ctx.quadraticCurveTo(1, -3.6, 9.5, 1.2), ctx.stroke());
  ((ctx.fillStyle = "#2E2A36"), circ(13, 2.6, 2.2));
  ((ctx.strokeStyle = "#4E4858"), (ctx.lineWidth = 0.7), ctx.beginPath(), ctx.moveTo(11, 5.2), ctx.quadraticCurveTo(8, 6.4, 5, 5.6), ctx.stroke());
  const m = CALM ? 0.8 : 0.6 + 0.4 * Math.sin(3 * T);
  ((ctx.fillStyle = `rgba(255,240,170,${m})`), ell(3.2, -2.4, 1.9, blink ? 0.4 : 1.5));
  blink || ((ctx.fillStyle = "#2E2A36"), circ(3.6, -2.4, 0.9));
  // kapelusz z bordową wstążką
  ((ctx.fillStyle = "#2A2740"), ell(0, -6, 14, 3.2), rr(-8, -16, 16, 10, 4), ctx.fill());
  ((ctx.fillStyle = "#8E3A5E"), rr(-8, -9, 16, 2.6, 1), ctx.fill());
  ctx.restore();
}
// statek-kawiarka: ośmiokątny dzbanek z grafitowego metalu, złota obręcz, kopuła z borsukiem, sakiewki ze skórkami
function kwVendShip() {
  const v = KW.vd;
  if (!v) return;
  const t = CALM ? 0 : T,
    bob = CALM ? 0 : 2.4 * Math.sin(T * 2.6 + 1),
    tilt = v.st === "out" ? 0.25 * v.side : v.st === "in" ? -0.12 * v.side : 0.04 * Math.sin(t * 1.7);
  (ctx.save(), ctx.translate(v.x, v.y + bob), ctx.rotate(tilt));
  // fioletowe płomienie (inne niż u myszki)
  const fl = 1 + 0.15 * Math.sin(t * 38);
  for (const d of [-1, 1]) kwFlame(d * 12, 18, 0.75 * fl, "#B48CFF", "#EFE4FF");
  // sakiewki na sznurkach po bokach
  for (const d of [-1, 1]) {
    const sw = CALM ? 0 : 0.12 * Math.sin(t * 3 + d);
    (ctx.save(), ctx.translate(d * 22, 2), ctx.rotate(sw));
    ((ctx.strokeStyle = "#C9A15A"), (ctx.lineWidth = 1.2), ctx.beginPath(), ctx.moveTo(0, 0), ctx.lineTo(0, 7), ctx.stroke());
    ((ctx.fillStyle = d < 0 ? "#8E5EC4" : "#C47A3E"), ell(0, 13, 6.5, 7));
    ((ctx.fillStyle = d < 0 ? "#A97ED8" : "#DA9858"), ell(-2, 12, 3, 4.5));
    ((ctx.fillStyle = "#F2C14E"), rr(-4, 6, 8, 2.6, 1.3), ctx.fill());
    ctx.restore();
  }
  // rączka kawiarki z tyłu (po stronie odwrotnej do myszki)
  ((ctx.strokeStyle = "#2A2740"), (ctx.lineWidth = 5), (ctx.lineCap = "round"), ctx.beginPath(), ctx.moveTo(-v.f * 18, -6), ctx.quadraticCurveTo(-v.f * 32, -2, -v.f * 22, 12), ctx.stroke());
  // kopuła – tło szyby i borsuk w środku
  ((ctx.fillStyle = "rgba(96,74,140,.6)"), circ(0, -14, 16));
  const blink = !CALM && Math.sin(T * 1.3) > 0.985;
  kwBadgerHead(0, -12, v.f, blink);
  ((ctx.fillStyle = "rgba(220,235,255,.2)"), circ(0, -14, 16));
  ((ctx.fillStyle = "rgba(255,255,255,.5)"), ctx.beginPath(), ctx.arc(0, -14, 13, 3.5, 4.6), ctx.arc(0, -14, 9.8, 4.6, 3.5, !0), ctx.fill());
  // gałka na czubku kopuły
  ((ctx.fillStyle = "#2A2740"), rr(-3.5, -34, 7, 5, 2.5), ctx.fill());
  // kadłub – dolna część kawiarki (graniasta), ciemniejsza prawa ścianka
  ((ctx.fillStyle = "#4E4858"), ctx.beginPath(), ctx.moveTo(-21, -2), ctx.lineTo(21, -2), ctx.lineTo(16, 19), ctx.lineTo(-16, 19), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "#6A6478"), ctx.beginPath(), ctx.moveTo(-21, -2), ctx.lineTo(-7, -2), ctx.lineTo(-5, 19), ctx.lineTo(-16, 19), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "#3E3A48"), ctx.beginPath(), ctx.moveTo(7, -2), ctx.lineTo(21, -2), ctx.lineTo(16, 19), ctx.lineTo(5, 19), ctx.closePath(), ctx.fill());
  // złota obręcz i nity
  ((ctx.fillStyle = "#E8B04A"), rr(-23, -6, 46, 6, 3), ctx.fill());
  ((ctx.fillStyle = "#F6D58A"), rr(-23, -6, 46, 2, 1), ctx.fill());
  ((ctx.fillStyle = "#E8B04A"), rr(-17, 16, 34, 4, 2), ctx.fill());
  // znak na kadłubie: złota łatka-skórka (prostokąt z szwem)
  ((ctx.fillStyle = "#F2E6CF"), rr(-6, 4, 12, 9, 2.5), ctx.fill());
  ((ctx.fillStyle = "#8E3A5E"), rr(-6, 7.4, 12, 2, 1), ctx.fill());
  ctx.restore();
}
// dymek, przycisk „Dobij targu” i pasek pozostałego czasu (poza wstrząsem ekranu)
function kwVendUI() {
  const v = KW.vd;
  if (!v || v.st === "out" || "play" !== KW.mode) return;
  const bw = 120,
    bh = 32,
    bx = Math.max(8, Math.min(VW - bw - 8, v.x - bw / 2)),
    by = Math.max(70, v.y - 86);
  ((ctx.textAlign = "center"), (ctx.textBaseline = "middle"));
  if (v.st === "in") {
    // dymek przy dolatywaniu
    ctx.font = "700 10px Roboto,Arial,sans-serif";
    const s = "Pssst… skórki? Dobre skórki…",
      w = ctx.measureText(s).width + 18,
      x = Math.max(8, Math.min(VW - w - 8, v.x - w / 2));
    ((ctx.fillStyle = "rgba(40,34,60,.92)"), rr(x, by + 6, w, 20, 10), ctx.fill());
    ((ctx.fillStyle = "#F2E6CF"), ctx.fillText(s, x + w / 2, by + 16.5));
    return void (ctx.textAlign = "left");
  }
  const a = Math.min(1, v.t * 4),
    pul = CALM ? 1 : 1 + 0.04 * Math.sin(T * 5),
    left = Math.max(0, 1 - v.t / KWV_WAIT);
  (ctx.save(), (ctx.globalAlpha = a), ctx.translate(bx + bw / 2, by + bh / 2), ctx.scale(pul, pul));
  ((ctx.fillStyle = "rgba(60,30,10,.22)"), rr(-bw / 2 + 1, -bh / 2 + 3, bw, bh, bh / 2), ctx.fill());
  const g = ctx.createLinearGradient(0, -bh / 2, 0, bh / 2);
  (g.addColorStop(0, "#FFD873"), g.addColorStop(1, "#E8A73A"));
  ((ctx.fillStyle = g), rr(-bw / 2, -bh / 2, bw, bh, bh / 2), ctx.fill());
  ((ctx.fillStyle = "rgba(255,255,255,.45)"), rr(-bw / 2 + 10, -bh / 2 + 3, bw - 20, 5, 2.5), ctx.fill());
  // pasek czasu wewnątrz przycisku
  ((ctx.fillStyle = "rgba(120,60,20,.25)"), rr(-bw / 2 + 14, bh / 2 - 7, bw - 28, 3, 1.5), ctx.fill());
  ((ctx.fillStyle = "#8E3A5E"), rr(-bw / 2 + 14, bh / 2 - 7, (bw - 28) * left, 3, 1.5), ctx.fill());
  ((ctx.fillStyle = "#5A2E14"), (ctx.font = "800 13px Roboto,Arial,sans-serif"), ctx.fillText("Dobij targu", -6, -1.5));
  drawCheese(bw / 2 - 18, -1, 0.55);
  ctx.restore();
  // strzałka od przycisku do statku
  ((ctx.globalAlpha = a), (ctx.fillStyle = "#E8A73A"), ctx.beginPath());
  const ax = Math.max(bx + 16, Math.min(bx + bw - 16, v.x));
  (ctx.moveTo(ax - 6, by + bh - 1), ctx.lineTo(ax + 6, by + bh - 1), ctx.lineTo(ax, by + bh + 7), ctx.closePath(), ctx.fill(), (ctx.globalAlpha = 1));
  ctx.textAlign = "left";
  // przycisk i sam statek – dotknięcie otwiera handel
  KWui.push({ x: bx - 6, y: by - 6, w: bw + 12, h: bh + 14, fn: kwVendDeal });
  KWui.push({ x: v.x - 30, y: v.y - 36, w: 60, h: 64, fn: kwVendDeal });
}
