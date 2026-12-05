// 65_kosmos_stacja.js — Serowy Księżyc (BI=5): przystanek co sektor i Borsuk Bazyli w rakiecie.
// Przystanek (odcinek „station”, KM_SEGX z `64`; wstawia go kmSeg w `60` zaraz po 25., 50., … bramie): spokojny odcinek
// bez przeszkód i komet (kmInStation). Pod belką stacji wiszą na linkach trzy bańki sklepiku (obiekty „buy”) –
// przelot przez bańkę kupuje rzecz za ser z bieżącego lotu (KM.ch): serce, tarcza, magnes na gwiazdki (KM.mag – do
// następnego przystanku, kmMagnet z kmPickups), dłuższa orbita (KM.orbX – do końca lotu: +2 s orbity i większe pole).
// Borsuk (KM.vd): na mniej więcej co drugim przystanku (po 2 pudłach na pewno – `fasolka_kmvmiss`) podlatuje rakietą
// do myszki; złoty przycisk „Dobij targu” (albo E) → openVendor(stock) z `22` (gra stoi przez VEND); closeVendor w BI=5
// woła kmVendBye. Towar ze wspólnego vendStock (skórki bez `bio` i z `bio: 5`).
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).

const KM_ST_W = 1500, // długość przystanku
  KM_SHOP = {
    heart: { p: 4, n: "Serce", d: "+1 serce" },
    shield: { p: 3, n: "Tarcza", d: "chroni przed jednym trafieniem" },
    mag: { p: 3, n: "Magnes", d: "gwiazdki same lecą do myszki" },
    orb: { p: 4, n: "Długa orbita", d: "+2 s orbity i większe pole" },
  },
  KMV_WAIT = 10; // tyle sekund borsuk czeka obok myszki

KM_SEGX.station = (x) => {
  // borsuk: mniej więcej co drugi przystanek, po dwóch pudłach na pewno
  let miss = 0;
  try {
    miss = +localStorage.getItem("fasolka_kmvmiss") || 0;
  } catch (t) {}
  const vd = miss >= 2 || Math.random() < 0.45;
  try {
    localStorage.setItem("fasolka_kmvmiss", vd ? 0 : miss + 1);
  } catch (t) {}
  KM.obj.push({ k: "station", x: x, w: KM_ST_W, vd: vd, seed: Math.floor(1e5 * Math.random()) });
  // trzy bańki sklepiku na różnych wysokościach
  const pool = ["heart", "shield", "mag", "orb"].filter((k) => !("orb" === k && KM.orbX >= 2)).sort(() => Math.random() - 0.5),
    fs = [0.34, 0.6, 0.44].sort(() => Math.random() - 0.5);
  for (let i = 0; i < 3; i++) KM.obj.push({ k: "buy", x: x + 460 + 240 * i, f: fs[i], it: pool[i % pool.length], got: 0, no: 0 });
  kmDustArc(x + 120, x + 380, 0.5, 0.42, 6, 0.06);
  kmDustArc(x + 1200, x + 1440, 0.45, 0.5, 6, 0.06);
  KM.lastGc = 0.5;
  return KM_ST_W;
};
function kmInStation() {
  const s = KM.st;
  return !!(s && KM.m.x > s.x - 120 && KM.m.x < s.x + s.w);
}
// co klatkę (z kmNewUpd w `64`): wejście na przystanek, borsuk
function kmStationUpd(t) {
  const m = KM.m;
  let st = null;
  for (const o of KM.obj) "station" === o.k && m.x > o.x - 120 && m.x < o.x + o.w && (st = o);
  if (st && KM.st !== st) {
    ((KM.mag = 0), (KM.banner = { s: "🛰️ Przystanek", sub: "przeleć przez bańkę – kupisz ją za ser z lotu", t: 0 }), kmSfx("dock"));
    tip("km_shop", "Sklepik na stacji: przeleć przez bańkę, żeby ją kupić. Płacisz serem zebranym w tym locie.");
  }
  KM.st = st || (KM.st && m.x < KM.st.x + KM.st.w + 400 ? KM.st : null);
  st && st.vd && !st.vdGo && m.x > st.x + 160 && ((st.vdGo = 1), kmVendCome());
  kmVendUpd(t);
}
// magnes: gwiazdki w pobliżu lecą do myszki
function kmMagnet(d, t) {
  const m = KM.m,
    y = d.f * VH,
    dx = m.x - d.x,
    dy = m.y - y,
    r = Math.hypot(dx, dy);
  if (r > 110 || r < 1) return;
  const k = Math.min(1, (7 * t * 110) / Math.max(30, r));
  ((d.x += dx * k), (d.f = (y + dy * k) / VH));
}
// zakup
KM_COLX.buy = (o) => {
  if (o.got) return;
  const m = KM.m,
    y = o.f * VH,
    d = Math.hypot(m.x - o.x, m.y - y);
  if (d > 28) return void (o.no && d > 60 && (o.no = 0));
  if (o.no) return;
  const S = KM_SHOP[o.it];
  if ("heart" === o.it && KM.hearts >= KM_HEARTS) return void ((o.no = 1), kmFtx("Masz pełne serca", m.x, m.y - 30), kmSfx("nope"));
  if (KM.ch < S.p) return void ((o.no = 1), kmFtx(`Brakuje ${S.p - KM.ch} sera`, m.x, m.y - 30), kmSfx("nope"));
  ((o.got = 1), (KM.ch -= S.p), (KM.spent += S.p), (KM.joyT = 1));
  "heart" === o.it ? (KM.hearts = Math.min(KM_HEARTS, KM.hearts + 1)) : "shield" === o.it ? (m.shield = 1) : "mag" === o.it ? (KM.mag = 1) : (KM.orbX = 2);
  (kmFtx(S.n + "! −" + S.p + " sera", m.x, m.y - 30), kmSfx("buy"), burst(o.x, y, 16, "#FFE27A", 150, 0, 0));
};

// ---------- wygląd przystanku ----------
// belka stacji u góry ekranu: moduły z okienkami, światełka, szyld; na linkach wiszą bańki
KM_DRAWB.station = (o) => {
  const p = KM_SECT[KM.sec],
    x0 = o.x + 60,
    x1 = o.x + o.w - 120,
    by = 34;
  // linki do baniek
  ((ctx.strokeStyle = "rgba(255,255,255,.35)"), (ctx.lineWidth = 1.5));
  for (const b of KM.obj)
    if ("buy" === b.k && b.x > o.x && b.x < o.x + o.w) {
      const y = b.f * VH + kmBuyBob(b);
      (ctx.beginPath(), ctx.moveTo(b.x, by + 10), ctx.lineTo(b.x, y - 24), ctx.stroke());
    }
  // belka
  ((ctx.fillStyle = p.rock[2]), rr(x0, by - 6, x1 - x0, 22, 11), ctx.fill(), (ctx.fillStyle = p.rock[0]), rr(x0, by - 6, x1 - x0, 9, 5), ctx.fill());
  // moduły z okienkami
  const r = rng(o.seed);
  for (let x = x0 + 40; x < x1 - 80; x += 150 + 60 * r()) {
    const w = 70 + 30 * r();
    ((ctx.fillStyle = p.rock[1]), rr(x, by - 30, w, 34, 14), ctx.fill(), (ctx.fillStyle = p.rock[0]), rr(x + 4, by - 30, w - 8, 10, 6), ctx.fill());
    ctx.fillStyle = p.cry;
    for (let k = 0; k < 3; k++) circ(x + 16 + k * ((w - 32) / 2), by - 12, 4);
  }
  // światełka na belce
  for (let x = x0 + 20, k = 0; x < x1 - 10; x += 46, k++) {
    const on = CALM || Math.sin(3 * KM.t - 0.6 * k) > 0;
    ((ctx.fillStyle = on ? p.glow : "rgba(255,255,255,.35)"), circ(x, by + 12, 3));
  }
  // szyld
  const sx = o.x + 250,
    F = "Roboto,Helvetica,Arial,sans-serif";
  ((ctx.strokeStyle = p.rock[2]), (ctx.lineWidth = 2), ctx.beginPath(), ctx.moveTo(sx - 40, by + 14), ctx.lineTo(sx - 40, by + 40), ctx.moveTo(sx + 40, by + 14), ctx.lineTo(sx + 40, by + 40), ctx.stroke());
  ((ctx.fillStyle = "#FFFDF8"), rr(sx - 62, by + 38, 124, 34, 12), ctx.fill(), (ctx.fillStyle = "#2E2A5E"), (ctx.font = `800 13px ${F}`), (ctx.textAlign = "center"), (ctx.textBaseline = "middle"));
  (ctx.fillText("🛰️ PRZYSTANEK", sx, by + 55), (ctx.textAlign = "left"));
};
function kmBuyBob(b) {
  return CALM ? 0 : 4 * Math.sin(2 * KM.t + b.x * 0.01);
}
function kmBuyIco(it, x, y, s) {
  (ctx.save(), ctx.translate(x, y), ctx.scale(s, s));
  if ("heart" === it) glHeart(0, 0, 1);
  else if ("shield" === it) {
    ((ctx.fillStyle = "#9FE3F7"), ctx.beginPath(), ctx.moveTo(0, -7), ctx.lineTo(6, -4), ctx.lineTo(5, 3), ctx.lineTo(0, 7), ctx.lineTo(-5, 3), ctx.lineTo(-6, -4), ctx.closePath(), ctx.fill());
    ((ctx.fillStyle = "#FFFFFF"), circ(-2.5, -3, 1.4));
  } else if ("mag" === it) {
    ((ctx.strokeStyle = "#E0457A"), (ctx.lineWidth = 4.4), ctx.beginPath(), ctx.arc(0, -1, 5, Math.PI, 0), ctx.lineTo(5, 6), ctx.moveTo(-5, -1), ctx.lineTo(-5, 6), ctx.stroke());
    ((ctx.fillStyle = "#ECE6FC"), ctx.fillRect(-7.2, 4, 4.4, 3.4), ctx.fillRect(2.8, 4, 4.4, 3.4));
  } else {
    ((ctx.strokeStyle = "#C9A0F0"), (ctx.lineWidth = 1.6), ctx.setLineDash([2.5, 2.5]), ctx.beginPath(), ctx.arc(0, 0, 7.5, 0, 6.283), ctx.stroke(), ctx.setLineDash([]));
    ((ctx.fillStyle = "#F7A8D0"), circ(0, 0, 4), (ctx.fillStyle = "#FFE27A"), circ(7.5 * Math.cos(2 * KM.t), 7.5 * Math.sin(2 * KM.t), 2));
  }
  ctx.restore();
}
KM_DRAWX.buy = (o) => {
  if (o.got) return;
  const x = o.x,
    y = o.f * VH + kmBuyBob(o),
    S = KM_SHOP[o.it],
    can = KM.ch >= S.p && !("heart" === o.it && KM.hearts >= KM_HEARTS),
    F = "Roboto,Helvetica,Arial,sans-serif";
  // bańka
  ((ctx.fillStyle = can ? "rgba(255,226,122,.2)" : "rgba(255,255,255,.1)"), circ(x, y, 30));
  ((ctx.fillStyle = "rgba(220,235,255,.22)"), circ(x, y, 22), (ctx.strokeStyle = can ? "#FFE27A" : "rgba(255,255,255,.6)"), (ctx.lineWidth = 2), ctx.beginPath(), ctx.arc(x, y, 22, 0, 6.283), ctx.stroke());
  ((ctx.fillStyle = "rgba(255,255,255,.55)"), ctx.beginPath(), ctx.arc(x, y, 18, 3.6, 4.6), ctx.arc(x, y, 14, 4.6, 3.6, !0), ctx.fill());
  kmBuyIco(o.it, x, y, 1.5);
  // cena i nazwa
  ((ctx.fillStyle = can ? "#FFFDF8" : "rgba(255,253,248,.6)"), rr(x - 22, y + 26, 44, 20, 10), ctx.fill());
  (drawCheese(x - 9, y + 37, 0.6), (ctx.fillStyle = "#2E2A5E"), (ctx.font = `800 12px ${F}`), (ctx.textAlign = "center"), (ctx.textBaseline = "middle"), ctx.fillText(S.p, x + 7, y + 36.5));
  ((ctx.fillStyle = "#FFFDF8"), (ctx.font = `800 11px ${F}`), ctx.fillText(S.n, x, y + 56));
  ((ctx.fillStyle = "rgba(255,253,248,.75)"), (ctx.font = `600 9px ${F}`), ctx.fillText(S.d, x, y + 69), (ctx.textAlign = "left"));
};

// ---------- Borsuk Bazyli w rakiecie ----------
function kmVendCome() {
  const m = KM.m;
  KM.vd = { st: "in", t: 0, x: m.x + VW, y: m.y - 80, stock: vendStock(), f: -1 };
  (kmSfx("dock"), sfx("crystal"));
}
function kmVendReady() {
  return !!(KM.vd && "wait" === KM.vd.st && !KM.over);
}
function kmVendDeal() {
  if (!kmVendReady() || VEND) return;
  ((KM.hold = 0), (KM.orb = null), openVendor(KM.vd.stock));
}
// wołane z closeVendor w `22`, gdy BI=5 (deal=1), albo gdy myszka go minęła
function kmVendBye(deal) {
  const v = KM.vd;
  if (!v || "out" === v.st) return;
  ((v.st = "out"), (v.t = 0));
  kmFtx(deal ? "Nikomu ani słowa…" : "Może następnym razem…", v.x, v.y - 40);
}
function kmVendUpd(t) {
  const v = KM.vd;
  if (!v) return;
  v.t += t;
  const m = KM.m;
  if ("out" === v.st) {
    ((v.x += (300 + 400 * v.t) * t), (v.y -= 120 * t));
    v.x > KM.cam + VW + 120 && (KM.vd = null);
    return;
  }
  // leci obok myszki, trochę przed nią i nad nią
  const tx = m.x + 120,
    ty = Math.max(90, Math.min(VH - 140, m.y - 70)),
    k = "in" === v.st ? 2.4 : 4;
  ((v.x += (tx - v.x) * Math.min(1, k * t)), (v.y += (ty - v.y) * Math.min(1, k * t)));
  "in" === v.st && (v.t > 1.4 || Math.hypot(tx - v.x, ty - v.y) < 10) && ((v.st = "wait"), (v.t = 0));
  const st = KM.st;
  "wait" === v.st && (v.t > KMV_WAIT || !st || m.x > st.x + st.w - 160) && kmVendBye(0);
}
function kmVendHit(x, y) {
  if (!kmVendReady()) return 0;
  const b = kmVendBtn();
  return x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h ? (kmVendDeal(), 1) : 0;
}
function kmVendBtn() {
  return { x: VW / 2 - 92, y: VH - 116, w: 184, h: 46 };
}
// rakieta: lawendowy kadłub, szklana kopuła z borsukiem, sakiewki na linkach, fioletowy płomień
function kmVendDraw() {
  const v = KM.vd;
  if (!v) return;
  const bob = CALM ? 0 : 3 * Math.sin(2.4 * T),
    tilt = "out" === v.st ? -0.3 : CALM ? 0 : 0.05 * Math.sin(1.7 * T);
  (ctx.save(), ctx.translate(v.x, v.y + bob), ctx.rotate(tilt));
  // płomień z tyłu (po prawej, bo rakieta patrzy w lewo – na myszkę)
  const fl = CALM ? 1 : 1 + 0.18 * Math.sin(38 * T);
  ((ctx.fillStyle = "rgba(180,140,255,.85)"), ctx.beginPath(), ctx.moveTo(30, -7), ctx.quadraticCurveTo(30 + 26 * fl, 0, 30, 7), ctx.fill());
  ((ctx.fillStyle = "#EFE4FF"), ctx.beginPath(), ctx.moveTo(30, -3.5), ctx.quadraticCurveTo(30 + 13 * fl, 0, 30, 3.5), ctx.fill());
  // sakiewki
  for (const d of [-1, 1]) {
    const sw = CALM ? 0 : 0.14 * Math.sin(3 * T + d);
    (ctx.save(), ctx.translate(d * 14, 14), ctx.rotate(sw));
    ((ctx.strokeStyle = "#C9A15A"), (ctx.lineWidth = 1.2), ctx.beginPath(), ctx.moveTo(0, 0), ctx.lineTo(0, 7), ctx.stroke());
    ((ctx.fillStyle = d < 0 ? "#8E5EC4" : "#C47A3E"), ell(0, 13, 6, 6.5), (ctx.fillStyle = "#F2C14E"), rr(-4, 6, 8, 2.6, 1.3), ctx.fill());
    ctx.restore();
  }
  // statecznik i kadłub
  ((ctx.fillStyle = "#E0457A"), ctx.beginPath(), ctx.moveTo(18, -12), ctx.lineTo(32, -22), ctx.lineTo(30, -6), ctx.fill(), ctx.beginPath(), ctx.moveTo(18, 12), ctx.lineTo(32, 22), ctx.lineTo(30, 6), ctx.fill());
  ((ctx.fillStyle = "#C9BCF0"), ctx.beginPath(), ctx.moveTo(-36, 0), ctx.quadraticCurveTo(-30, -16, 0, -16), ctx.lineTo(30, -11), ctx.lineTo(30, 11), ctx.lineTo(0, 16), ctx.quadraticCurveTo(-30, 16, -36, 0), ctx.fill());
  ((ctx.fillStyle = "#ECE6FC"), ctx.beginPath(), ctx.moveTo(-34, -2), ctx.quadraticCurveTo(-28, -14, 0, -14), ctx.lineTo(28, -10), ctx.lineTo(28, -4), ctx.lineTo(-30, -4), ctx.fill());
  ((ctx.fillStyle = "#E8B04A"), rr(4, -15, 5, 30, 2.5), ctx.fill());
  // kopuła z borsukiem
  ((ctx.fillStyle = "rgba(96,74,140,.6)"), circ(-12, -14, 15));
  kwBadgerHead(-12, -12, -1, !CALM && Math.sin(1.3 * T) > 0.985);
  ((ctx.fillStyle = "rgba(220,235,255,.22)"), circ(-12, -14, 15), (ctx.fillStyle = "rgba(255,255,255,.5)"), ctx.beginPath(), ctx.arc(-12, -14, 12, 3.5, 4.6), ctx.arc(-12, -14, 9, 4.6, 3.5, !0), ctx.fill());
  // serowe okienko na kadłubie
  (drawCheese(18, 3, 0.7), ctx.restore());
  // dymek
  if ("wait" === v.st && v.t < 3) {
    const F = "Roboto,Helvetica,Arial,sans-serif";
    ((ctx.fillStyle = "#FFFDF8"), rr(v.x - 70, v.y - 66, 140, 26, 12), ctx.fill(), ctx.beginPath(), ctx.moveTo(v.x - 18, v.y - 41), ctx.lineTo(v.x - 10, v.y - 32), ctx.lineTo(v.x - 4, v.y - 41), ctx.fill());
    ((ctx.fillStyle = "#5E2E4E"), (ctx.font = `700 11px ${F}`), (ctx.textAlign = "center"), (ctx.textBaseline = "middle"), ctx.fillText("Psst! Kosmiczne futerka…", v.x, v.y - 53), (ctx.textAlign = "left"));
  }
}
// złoty przycisk na dole ekranu z paskiem czasu
function kmVendUI() {
  if (!kmVendReady()) return;
  const b = kmVendBtn(),
    v = KM.vd,
    F = "Roboto,Helvetica,Arial,sans-serif",
    pul = CALM ? 1 : 1 + 0.03 * Math.sin(6 * T);
  (ctx.save(), ctx.translate(b.x + b.w / 2, b.y + b.h / 2), ctx.scale(pul, pul));
  ((ctx.fillStyle = "#F2B84B"), rr(-b.w / 2, -b.h / 2, b.w, b.h, 23), ctx.fill(), (ctx.fillStyle = "#FFD98A"), rr(-b.w / 2 + 4, -b.h / 2 + 3, b.w - 8, 14, 7), ctx.fill());
  ((ctx.fillStyle = "#5E2E4E"), (ctx.font = `800 14px ${F}`), (ctx.textAlign = "center"), (ctx.textBaseline = "middle"), ctx.fillText(isTouch ? "🦡 Dobij targu" : "🦡 Dobij targu (E)", 0, -1));
  const u = Math.max(0, 1 - v.t / KMV_WAIT);
  ((ctx.fillStyle = "rgba(94,46,78,.25)"), rr(-60, 12, 120, 4, 2), ctx.fill(), (ctx.fillStyle = "#5E2E4E"), rr(-60, 12, 120 * u, 4, 2), ctx.fill());
  (ctx.restore(), (ctx.textAlign = "left"));
}
