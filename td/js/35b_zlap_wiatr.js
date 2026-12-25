// 35b_zlap_wiatr.js — Little Bean Defense: „Złap wiatr!”, próba kierowania podmuchem na Wietrznej łące (25.12.2026; testerzy: „szybko się nudzi, czemu ta, a nie z małpkami”).
// W zapowiedzi wielkiego podmuchu (35) przez ZJ.podmuch.zap s prawdziwego czasu widać przycisk „Wiatr”. Dotknięcie zaczyna celowanie (TD.wce): gra zwalnia, gracz ciągnie palcem
// po mapie i puszcza, a wiatr wieje w tę stronę: stwory idące pod wiatr cofają się wzdłuż drogi, idące z wiatrem – popycha. Kto nie zdąży, ma zwykły podmuch, który popędza stwory.
// Złapany wiatr: TD.zja.kier = [dx, dy] (długość 1). Dotyk – 99_start (WI_P), klawisze – tdKey (27): W, strzałki, Esc. Przycisk rysuje 26g.
const WI = {
  dal: WI_DAL, // o tyle najwyżej cofa stwora idącego prosto pod wiatr
  przod: 0.5, // z wiatrem popycha o tyle słabiej
  ciez: 0.5, // ciężkie stwory (3 i więcej żyć) przesuwa o tyle słabiej
  v: 1000, // jak szybko czoło wiatru idzie przez mapę
  t: 1.7, // ile s wieje w jednym miejscu
  trw: 2.9, // całość
  min: 26, // krótsze pociągnięcie się nie liczy
  dt: 0, // pole pod wykresem siły, liczone niżej
};
const wiSila = (p) => zjGl(p / 0.25) * zjGl((WI.t - p) / 0.5);
for (let p = 0; p < WI.t; p += 0.01) WI.dt += 0.01 * wiSila(p);
const WI_P = { id: null };
const wiKier = () => (zjJest("podmuch") && TD.zja.kier) || null;
// Można łapać: trwa zapowiedź podmuchu w czasie fali
const wiMozna = () => zjJest("podmuch") && TD.zja.p < 0 && TD.mode === "wave";
// Siła złapanego wiatru w miejscu (x, y), 0…1
function wiMoc(x, y) {
  const [dx, dy] = TD.zja.kier,
    pol = 480 * Math.abs(dx) + 270 * Math.abs(dy) + 40;
  return wiSila(TD.zja.p - ((x - 480) * dx + (y - 270) * dy + pol) / WI.v);
}
// Kierunek drogi pod stworem
function wiDroga(e) {
  const a = e.route.pts[e.seg],
    b = e.route.pts[e.seg + 1],
    l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  return [(b.x - a.x) / l, (b.y - a.y) / l];
}
// Jak wiatr [dx, dy] rusza stwora: od -1 (cofa) do WI.przod (popycha); 0 – wcale. Bossów i stworów, których nic nie cofa, nie rusza
function wiRuch(e, k) {
  const d = TD_EN[e.t];
  if (d.boss || d.noKb || e.hp <= 0 || e.jmp > 0 || e.pch > 0 || e.freeze > 0 || e.k === "b") return 0;
  const [x, y] = wiDroga(e),
    s = x * k[0] + y * k[1];
  return (s > 0 ? WI.przod * s : s) * (tdHeavy(e) ? WI.ciez : 1);
}
// Własny chód stwora: pod wiatr staje (zjSpeed, 35)
const wiChod = (e) => 1 - Math.min(1, wiMoc(e.x, e.y) * Math.min(1, 2 * Math.max(0, -wiRuch(e, TD.zja.kier))));
// Przesuwanie stworów (zjTick, 35)
function wiPchaj(dt) {
  const k = TD.zja.kier;
  for (const e of TD.enemies) {
    const r = wiRuch(e, k),
      s = r && wiMoc(e.x, e.y);
    if (!s) continue;
    if (r < -0.15 && !e.wiN) ((e.wiN = 1), TD.zja.ile++);
    e.d = Math.max(0, Math.min(e.route.len - 1, e.d + (r * s * WI.dal * dt) / WI.dt));
    e.seg = 0;
    tdPosAt(e);
  }
}

// ---------- celowanie ----------
function wiCeluj() {
  if (TD.wce) return wiAnuluj();
  if (!wiMozna()) return;
  TD.cel = TD.menu = TD.merge = null;
  OBL_P.id = null;
  TD.wce = { a: null, b: null };
  tdSfx("tap");
}
function wiAnuluj() {
  if (!TD.wce) return;
  TD.wce = null;
  WI_P.id = null;
  tdSfx("tap");
}
// Co klatkę (updateTD, 25b)
function wiTick() {
  if (TD.wce && (!wiMozna() || TD.menu || TD.cel)) ((TD.wce = null), (WI_P.id = null));
}
function wiOd(x, y) {
  TD.wce.a = TD.wce.b = [x, y];
}
function wiDo(x, y) {
  if (TD.wce && TD.wce.a) TD.wce.b = [x, y];
}
// Wskazany kierunek albo null, gdy pociągnięcie jest za krótkie
function wiWsk() {
  const c = TD.wce;
  if (!c || !c.a) return null;
  const x = c.b[0] - c.a[0],
    y = c.b[1] - c.a[1],
    l = Math.hypot(x, y);
  return l < WI.min ? null : [x / l, y / l];
}
function wiPusc() {
  const k = wiWsk();
  if (k) return wiDmuchnij(k);
  if (TD.wce) TD.wce.a = TD.wce.b = null; // za krótko: celowanie trwa dalej
}
function wiDmuchnij(k) {
  if (!wiMozna()) return;
  TD.wce = null;
  WI_P.id = null;
  Object.assign(TD.zja, { kier: k, p: 0, ile: 0 });
  for (const e of TD.enemies) e.wiN = 0;
  TD.joy = 1.5;
  tdSfx("z_podmuch");
}
function wiKey(k) {
  const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k];
  if (d) wiDmuchnij(d);
  else if (k === "Escape" || k === "KeyW") wiAnuluj();
  else return false;
  return true;
}

// ---------- rysunek ----------
function wiStrzalka(x, y, kx, ky, l, w, kol, obw) {
  const gx = x + kx * l,
    gy = y + ky * l,
    s = 2.1 * w;
  for (const [c, q] of [
    [obw, w + 3],
    [kol, w],
  ])
    ozLinia(c, q, () => {
      ctx.moveTo(x, y);
      ctx.lineTo(gx, gy);
      ctx.moveTo(gx - s * (kx - ky), gy - s * (ky + kx));
      ctx.lineTo(gx, gy);
      ctx.lineTo(gx - s * (kx + ky), gy - s * (ky - kx));
    });
}
// Na mapie: nad każdym stworem, którego ruszy wiatr, strzałka – miętowa cofa, koralowa popycha; pod palcem duża strzałka wiatru
function wiRysuj() {
  const c = TD.wce;
  if (!c) return;
  ctx.save();
  ctx.lineJoin = "round";
  const k = wiWsk();
  if (k)
    for (const e of TD.enemies) {
      const r = wiRuch(e, k);
      if (Math.abs(r) < 0.1) continue;
      const [x, y] = wiDroga(e),
        z = r < 0 ? -1 : 1,
        d = TD_EN[e.t];
      wiStrzalka(e.x - 9 * z * x, e.y - (d.fly || 0) - d.r - 13 - 9 * z * y, z * x, z * y, 18, 3.4, r < 0 ? "#8FF0CF" : "#FF9C93", "#4B3A8C");
    }
  if (c.a) {
    const f = tdTf(),
      x = (c.a[0] - f.mx) / f.sc,
      y = (c.a[1] - f.my) / f.sc;
    ctx.fillStyle = "rgba(255,255,255,.85)";
    circ(x, y, 7);
    if (k) wiStrzalka(x, y, k[0], k[1], Math.min(120, Math.hypot(c.b[0] - c.a[0], c.b[1] - c.a[1])), 8, "#FFFFFF", "#6E56B8");
  }
  ctx.restore();
}
// Obraca rysunek podmuchu (z lewej w prawo) w stronę złapanego wiatru (zjGora, 35)
function wiObrot(k) {
  ctx.translate(480, 270);
  ctx.rotate(Math.atan2(k[1], k[0]));
  ctx.scale(1, (k[0] < 0 ? -1 : 1) * (1 + 0.8 * Math.abs(k[1])));
  ctx.translate(-480, -270);
}
// Przycisk nad obłokiem; obwódka pokazuje, ile czasu zostało
function wiBtn(x, y, w, h) {
  if (!wiMozna()) return;
  const cel = !!TD.wce,
    p = CALM ? 0.5 : 0.5 + 0.5 * Math.sin(7 * T),
    cx = x + w - 27,
    cy = y + h - 27;
  tdBtn(x, y, w, h, "", wiCeluj, cel ? { soft: 1 } : { primary: 1 });
  TDui.push({ x: cx - 26, y: cy - 26, w: 52, h: 52, fn: wiCeluj });
  if (!cel) {
    ctx.fillStyle = `rgba(255,255,255,${0.35 + 0.3 * p})`;
    circ(cx, cy, 30 + 2 * p);
  }
  uiMedal(cx, cy, 26, -TD.zja.p / ZJ.podmuch.zap, "#FFC43D", cel ? "#FBE3EB" : TDUI.acc, "#D3EFF3");
  if (cel) uiIco("close", cx, cy, 1, TDUI.warn);
  else {
    ctx.save();
    ctx.translate(cx - 2, cy);
    ctx.scale(0.62, 0.62);
    zjSmuga(8, 4, 30, 1, 1, 4.4);
    zjSmuga(2, 13, 20, -1, 1, 4.4);
    ctx.restore();
  }
  cel ? uiDwa("Anuluj", "wiatr", x, y, w, TDUI.warn, TDUI.sub) : uiDwa("Wiatr", "złap go!", x, y, w, "#fff", "#E3F8FB");
}
// Podpowiedź w czasie celowania; true – zajęła miejsce dymka
function wiPodp() {
  if (!TD.wce) return false;
  const k = wiWsk();
  let s = "Pociągnij palcem po mapie: tam powieje wiatr";
  if (k) {
    const r = TD.enemies.map((e) => wiRuch(e, k));
    s = `Cofnie: ${r.filter((q) => q <= -0.1).length} · popchnie: ${r.filter((q) => q >= 0.1).length}`;
  }
  uiDymek(s, VH - 44);
  return true;
}
