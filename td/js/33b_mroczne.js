// 33b_mroczne.js — Little Bean Defense: mroczne wersje stworów (fale 21–100, dane TD_MROK w 33). Rysuje je ten sam kod co zwykłe,
// tylko na osobnym małym płótnie, które podmienia barwy (mrCtx, mrKol): ciała na noc i fiolet, ciepłe barwy na malinę, oczy świecą.
// Obrazek jest wspólny dla wszystkich stworów tego samego rodzaju i odświeża się MR_FPS razy na sekundę, więc tłum nie spowalnia gry.
const MR_FPS = 20,
  MR_KOL = new Map(),
  MR_OCZY = "#FF8AC9"; // barwa, na którą zamieniają się ciemne oczy (SKY_EN_INK)
let MR_ON = false; // trwa rysowanie w mrocznych barwach (czyta to dmSprite, 28m)
// Kolor "#RRGGBB" albo "rgb(a)(…)" → mroczny odpowiednik z tą samą przezroczystością
function mrKol(c) {
  if (typeof c !== "string") return c;
  let o = MR_KOL.get(c);
  if (o) return o;
  let r,
    g,
    b,
    a = 1;
  if (c.toUpperCase() === SKY_EN_INK) return (MR_KOL.set(c, MR_OCZY), MR_OCZY);
  if (c[0] === "#") {
    const q =
      c.length < 7
        ? c
            .slice(1)
            .split("")
            .map((x) => x + x)
            .join("")
        : c.slice(1);
    [r, g, b] = [0, 2, 4].map((i) => parseInt(q.slice(i, i + 2), 16));
  } else [r, g, b, a = 1] = (c.match(/[\d.]+/g) || [0, 0, 0]).map(Number);
  ((r /= 255), (g /= 255), (b /= 255));
  const hi = Math.max(r, g, b),
    lo = Math.min(r, g, b),
    d = hi - lo,
    l = (hi + lo) / 2,
    s = d ? (d / (1 - Math.abs(2 * l - 1))) * (l > 0.85 ? 0.2 : 1) : 0, // bardzo jasne barwy (twarze, brzuszki) nie mogą wyjść niebieskie
    h = !d ? 260 : 60 * (hi === r ? ((g - b) / d + 6) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4),
    warm = s > 0.55 && l < 0.88 && (h < 70 || h > 320); // żółcie, pomarańcze, czerwienie, róże
  o = warm
    ? `hsla(${h < 70 && h > 35 ? 318 : 332},${Math.round(62 + 14 * s)}%,${Math.round(18 + 46 * l)}%,${a})`
    : `hsla(${Math.round(262 + 0.1 * (h - 230))},${Math.round(26 + 22 * s)}%,${Math.round(11 + 40 * l * l + 8 * l)}%,${a})`;
  if (MR_KOL.size > 1500) MR_KOL.clear(); // barwy z płynną przezroczystością
  return (MR_KOL.set(c, o), o);
}
// Płótno, które samo zamienia każdą ustawianą barwę
function mrCtx(q) {
  for (const k of ["fillStyle", "strokeStyle"]) {
    const D = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, k);
    Object.defineProperty(q, k, {
      configurable: true,
      get() {
        return D.get.call(this);
      },
      set(v) {
        D.set.call(this, mrKol(v));
      },
    });
  }
  return q;
}
const MR_SPR = {}; // obrazki: rodzaj i stan → {c, q, n}
// Pole obrazka wokół środka stwora: [lewo, góra, prawo, dół]
const mrBox = (t) => (TD_EN[t].boss ? [-66, -74, 66, 44] : [-34, -40, 34, 26]);
function mrRys(b, e, wob) {
  const M = ctx.getTransform(),
    k = Math.min(6, Math.round(Math.hypot(M.a, M.b) * 10) / 10) || 1,
    d = TD_EN[e.t],
    // stan, od którego zależy rysunek: parasol, skok, zbliżająca się moc
    cd = Math.min(...["stunCd", "seedCd", "gustCd", "welCd"].map((q) => (d[{ stunCd: "stun", seedCd: "seed", gustCd: "gust", welCd: "weln" }[q]] && e[q] !== undefined ? e[q] : 9))),
    key = [b, k, e.umb > 0, e.jmp > 0, e.mist > 0, cd < 1 ? Math.ceil(cd * 4) : 9, e.icon ? 1 : 0].join("|"),
    [x0, y0, x1, y1] = mrBox(e.t),
    n = CALM ? 0 : Math.floor(T * MR_FPS);
  let o = MR_SPR[key];
  if (!o) {
    if (Object.keys(MR_SPR).length > 60) for (const q in MR_SPR) delete MR_SPR[q]; // po zmianie rozmiaru okna
    const c = document.createElement("canvas");
    c.width = Math.ceil((x1 - x0) * k);
    c.height = Math.ceil((y1 - y0) * k);
    o = MR_SPR[key] = { c, q: mrCtx(c.getContext("2d")), n: -1 };
  }
  if (o.n !== n) {
    o.n = n;
    const main = ctx;
    ctx = o.q;
    MR_ON = true;
    try {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, o.c.width, o.c.height);
      ctx.setTransform(k, 0, 0, k, -x0 * k, -y0 * k);
      ctx.save();
      SKY_EN[b](Object.assign({}, e, { t: b, ph: 0 }), wob);
      ctx.restore();
    } finally {
      ctx = main;
      MR_ON = false;
    }
  }
  // poświata, żeby ciemny stwór nie zlewał się z trawą i było widać, że to wersja mroczna
  const r = d.r;
  ctx.save();
  ctx.translate(0, d.boss ? -6 : -1);
  ctx.scale(r / 10, r / 10);
  dmSprite("mrokPo", 2, [-19, -19, 19, 19], () => {
    const g = ctx.createRadialGradient(0, 0, 5, 0, 0, 19);
    g.addColorStop(0, "rgba(205,130,255,.6)");
    g.addColorStop(1, "rgba(205,130,255,0)");
    ctx.fillStyle = g;
    circ(0, 0, 19);
  });
  ctx.restore();
  ctx.drawImage(o.c, x0, y0, o.c.width / k, o.c.height / k);
  // unoszące się iskry nocnego pyłu
  for (let i = 0; i < 3; i++) {
    const p = CALM ? 0.3 + 0.2 * i : (0.6 * T + i / 3 + (e.ph || 0)) % 1;
    ctx.fillStyle = `rgba(226,170,255,${0.9 * Math.sin(Math.PI * p)})`;
    circ((i - 1) * r * 0.85, r * 0.3 - r * 1.7 * p, 1.1 + 0.03 * r);
  }
}
for (const m in TD_MROK) {
  const b = TD_EN[m].base;
  SKY_EN[m] = (e, wob) => mrRys(b, e, wob);
  POP_MAX[m] = POP_MAX[b];
  SKY_POP[m] = SKY_POP[b];
  TD_TOP_EN[m] = TD_TOP_EN[b] * 1.06;
}
