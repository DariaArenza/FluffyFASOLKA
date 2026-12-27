// 28zn_niebo_ruch_wiez.js — Little Bean Defense: wspólny ruch wież: zamach przed strzałem, uderzenie, powrót i płynny obrót w stronę stwora.
// Tylko rysunek: obrażenia, celowanie i czas lotu są gdzie indziej (24…). Zegar RCH_T biegnie razem z tdSim (25), więc ruch zgadza się przy ×1–×6 i staje w pauzie.
// Stan jest w WeakMap, a nie w wieży, bo wieża trafia do zapisu gry.
let RCH_T = 0;
const RCH = new WeakMap();
// W menu, na kartach i przy „Mniej ruchu” wieża stoi w pozie spoczynkowej
const RCH_STOI = { od: 9, z: 0, zS: 0, kat: 0, b: 1, obr: 0, wyk: 9, s: 1, stoi: 1 };
// Jak długo wieża się zamachuje (s przed strzałem); pozostałe 0,3
const RCH_ZAM = { law: 0.8, olb: 0.6, mus: 0.6, gal: 0.5, moz: 0.5, mlo: 0.5, faj: 0.5, kre: 0.45, stu: 0.45, akw: 0.45, ban: 0.8, met: 0.6, arm: 0.45, lod: 0.5 };
const RCH_SILA = { olb: 1, faj: 1, met: 1 }; // te celują w najsilniejszego, reszta w najbliższego bazy
// Te wieże strzelają tylko, gdy brakuje im kłębka albo plamy: z pełnym zapasem nie stoją w zamachu
const RCH_BRAK = {
  roz: (w) => klebMoje(w) < tdStat(w, "kln"),
  gal: (w) => (TD.plamy || []).filter((q) => q.w === w).length < tdStat(w, "pln"),
};
const rchOgr = (x, a, b) => (x < a ? a : x > b ? b : x);
const rE = (x) => ((x = rchOgr(x, 0, 1)), x * x * (3 - 2 * x)); // łagodnie rusza i staje
const rBack = (x) => ((x = rchOgr(x, 0, 1) - 1), 1 + 2.4 * x * x * x + 1.4 * x * x); // wyskakuje odrobinę za daleko i wraca
const rNowy = (m, a, b) => Math.max(0, rBack((m.od - a) / (b - a))); // nowa rzecz rośnie od a do b po strzale
const rTrwa = (m, a, b) => (m.od < a || m.od > b ? 0 : (m.od - a) / (b - a)); // część czasu między a i b po strzale, poza nim 0
// Ruch w całości: przed strzałem dochodzi do a, przy strzale w czasie tu do b, wraca do tp; sp – po drodze sprężynuje
function rCios(m, a, b, tu = 0.07, tp = 0.45, sp = 0) {
  const z = a * rE(m.z);
  if (m.od >= tp) return z;
  if (m.od < tu) {
    const q = m.od / tu,
      p = a * rE(m.zS);
    return p + (b - p) * q * q;
  }
  const q = (m.od - tu) / (tp - tu);
  return z + b * (sp ? Math.cos(4.71 * q) * (1 - q) * (1 - q) : 1 - rE(q));
}
// Wieże, które wybierają linię albo grupę: kąt liczony tak samo jak przy strzale (24l, 24m, 24s)
const rchLinia = (w, zas) => {
  const r = tdStat(w, "rng") * (w.bR || 1),
    l = wodKolej(TD.enemies.filter((e) => e.hp > 0 && Math.hypot(e.x - w.x, e.y - w.y + 12) <= r)),
    s = l.length && akwLinia(l, w.x, w.y - 12, zas || r, new Set());
  return s ? s.a : null;
};
const RCH_KAT = {
  akw: (w) => rchLinia(w),
  arm: (w) => rchLinia(w, ARM_ZAS),
  moz(w) {
    const r = tdStat(w, "rng") * (w.bR || 1),
      od = (e) => Math.hypot(e.x - w.x, e.y - w.y + 12),
      e = zieGrupa(
        TD.enemies.filter((q) => q.hp > 0 && od(q) <= r && od(q) >= tdStat(w, "rmin")),
        tdStat(w, "area"),
      );
    return e ? Math.atan2(e.y - w.y + 12, e.x - w.x) : null;
  },
};
// Stwór, w którego wieża zaraz strzeli (albo zaraz wejdzie w zasięg)
function rchCel(w) {
  if (RCH_BRAK[w.k] && !RCH_BRAK[w.k](w)) return null;
  const r = tdStat(w, "rng") * (w.bR || 1) + 22,
    sila = RCH_SILA[w.k];
  let b = null,
    bs = -1e9;
  for (const e of TD.enemies) {
    if (e.hp <= 0 || Math.hypot(e.x - w.x, e.y - w.y + 12) > r) continue;
    const s = sila ? e.hp : e.d - e.route.len;
    if (s > bs) ((bs = s), (b = e));
  }
  return b;
}
const rchRoz = (a, b) => ((((a - b + Math.PI) % 6.2832) + 6.2832) % 6.2832) - Math.PI; // różnica kątów, krótszą drogą
// Ruch wieży w tej chwili: od – ile po strzale, z – zamach 0…1, kat – kąt do stwora, b – strona 1 / -1 (płynnie), obr – kąt śmigła, wyk – ile po wykluciu
function ruch(w) {
  if (!TW_MAPA || !w) return RCH_STOI;
  const aim = w.aim === undefined || w.aim === -1.57 ? 0 : w.aim; // nowa wieża patrzy w prawo
  if (CALM) return { ...RCH_STOI, kat: aim, b: Math.cos(aim) < -0.05 ? -1 : 1 };
  let m = RCH.get(w);
  if (!m) RCH.set(w, (m = { t: RCH_T, od: 9, z: 0, zS: 0, an: w.anim, kat: aim, cel: aim, aim, b: Math.cos(aim) < -0.05 ? -1 : 1, obr: 0, wyk: 9, s: 1 }));
  const dt = Math.min(0.12, RCH_T - m.t);
  if (dt <= 0) return m;
  m.t = RCH_T;
  m.wyk += dt;
  if (w.anim > m.an + 0.01) {
    // strzał
    m.s = rchOgr((w.cd || 1) / 0.8, 0.45, 1.25); // szybkie wieże wracają szybciej
    m.zS = m.z;
    m.aP = Math.min(1, m.an);
    m.z = m.od = 0;
    if (w.k === "jaj" && w.anim > 0.8) m.wyk = 0;
    if (aim !== m.aim) m.cel = m.aim = aim;
    rchAltana(w);
  } else m.od += dt / m.s;
  m.an = w.anim;
  const D = RCH_ZAM[w.k] || 0.3,
    ch = TD.mode === "wave" && w.cd < D && !(w.stun > 0) && !(w.wel > 0) ? 1 - Math.max(0, w.cd) / D : 0,
    e = ch > 0 && m.od > 0.12 ? rchCel(w) : null;
  m.z += rchOgr((e ? ch : 0) - m.z, -dt / 0.4, dt / Math.min(D, 0.25));
  if (e) m.cel = (RCH_KAT[w.k] && RCH_KAT[w.k](w)) ?? Math.atan2(e.y - w.y + 12, e.x - w.x);
  m.kat += rchRoz(m.cel, m.kat) * (1 - Math.exp(-13 * dt));
  const c = Math.cos(m.cel);
  if (Math.abs(c) > 0.12) m.str = c < 0 ? -1 : 1;
  m.b += rchOgr((m.str || m.b) - m.b, -dt / 0.1, dt / 0.1);
  m.obr += dt * (0.9 + 9 * rE(m.z) + 9 * Math.max(0, 1 - 2 * m.od));
  return m;
}
// Błysk po strzale (w.anim) bez skoku: przez pierwsze 0,07 s narasta
function rAn(w, an) {
  const a = Math.min(1, an || 0),
    m = ruch(w),
    q = (m.od * m.s) / 0.07;
  return q < 1 && !m.stoi ? (m.aP || 0) + (a - (m.aP || 0)) * rE(q) : a;
}
// Skala obrotu na drugą stronę (jak kartka): przechodzi przez cienką, ale nie znika
const rStr = (m) => {
  const s = Math.sin(1.571 * m.b);
  return Math.abs(s) < 0.1 ? (s < 0 ? -0.1 : 0.1) : s;
};
// Miejsce na mapie z miejsca na rysunku wieży: rchPkt – wieże wzWieza (28zc), rchPktS – starsze (skala SKY_TW_K), rchMix – wierzch połączonych (28p)
const rchPktK = (w, x, y, k) => [w.x + x * k * tdTopK(), w.y + y * k * tdTopK()];
const rchPkt = (w, x, y) => rchPktK(w, x, y, WZ_K * [1, 1.05, 1.11, 1.15][Math.min(3, w.lv)]);
const rchPktS = (w, x, y) => rchPktK(w, x, y, SKY_TW_K);
const rchMix = (w, x, y) => rchPktS(w, x, y - SKY_MIX_PH[Math.min(3, w.lv)] - 6.8);
// Pocisk wylatuje z lufy, chociaż w grze startuje ze środka wieży: o tyle rysunek jest przesunięty (schodzi do zera w 0,16 s)
function rchLot(s) {
  if (!s.wyl) return [0, 0];
  if (s.rt === undefined) ((s.rt = RCH_T), (s.dx = s.wyl[0] - s.x), (s.dy = s.wyl[1] - s.y));
  // wylP: poprawka gaśnie przez cały lot, więc pocisk leci prosto z wylotu do celu
  const od = s.wylP && s.tgt ? Math.hypot(s.tgt.x - s.x, s.tgt.y - s.y) : 0;
  if (s.wylP) s.d0 ??= od || 1;
  const q = s.wylP ? Math.min(1, od / s.d0) : 1 - rE((RCH_T - s.rt) / 0.16);
  return [s.dx * q, s.dy * q];
}
// Altana: do wieży, której pomaga, płynie złota iskierka, gdy ta strzela (najwyżej co 0,8 s)
const RCH_ALT = new WeakMap();
function rchAltana(w) {
  const a = w.zrC;
  if (!a || a.k !== "alt" || !w.buf || RCH_T - (RCH_ALT.get(w) || -9) < 0.8) return;
  RCH_ALT.set(w, RCH_T);
  const [x, y] = rchPktS(a, 0, -14 - SKY_ALT_CH[Math.min(3, a.lv)] * 0.5);
  TD.rings.push({ k: "alts", x, y, x2: w.x, y2: w.y - 18 * tdTopK(), t: 0, max: 0.6 });
}
// Mała chmurka dymu: x, y – skąd, p – 0…1, s – wielkość
function rchDym(x, y, p, s, c = "255,255,255") {
  if (p <= 0 || p >= 1) return;
  const a = 0.9 * (1 - p);
  for (const [i, j, r] of [
    [-3, 0, 3],
    [2.6, -1, 3.4],
    [0, -4.4, 3.8],
  ])
    ogC(x + i * s * (0.5 + p), y + (j - 12 * p) * s, r * s * (0.5 + 0.7 * p), `rgba(${c},${a})`);
}
// Odłamek kryształu w locie: świeci i zostawia smugę; z Burzowego kryształu różowy z iskrami
function krOdlamek(s) {
  const [x, y] = rchLot(s),
    a = Math.atan2(s.tgt.y - s.y, s.tgt.x - s.x),
    bur = s.src && s.src.k === "bur",
    [sm, c, cd, cl] = bur ? ["255,170,220", "#FF9FD0", "#E76BB0", "#FFF0F8"] : ["170,228,255", "#6FC3F5", "#3E95E0", "#F2FDFF"],
    k = s.big ? 1.45 : 1.1,
    m = CALM ? 0 : 0.8 * Math.sin(30 * T);
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.scale(k, k);
  skyEnPoly(`rgba(${sm},.45)`, [2, -3.8, -23, m, 2, 3.8]);
  skyEnPoly(`rgba(${sm},.8)`, [2, -2, -14, -m, 2, 2]);
  ogE(0, 0, 8.6, 5.6, `rgba(${sm},.45)`);
  skyEnPoly(cd, [9, 0, 1.4, 3.8, -5.6, 0, 1.4, -3.8]);
  skyEnPoly(c, [9, 0, 1.4, -3.8, -5.6, 0]);
  skyEnPoly(cl, [6.4, -0.5, 1.2, -2.7, -1.6, -0.6]);
  if (bur) for (const i of [0, 1]) groBlysk(-5 - 7 * i, (i ? 5 : -5) + m, 0.55);
}
Object.assign(SKY_RING, {
  // złota iskierka z Altany do wieży
  alts(g, p) {
    for (let i = 0; i < 4; i++) {
      const q = p * 1.25 - 0.08 * i;
      if (q <= 0 || q >= 1) continue;
      skyAltStar(g.x + (g.x2 - g.x) * q, g.y + (g.y2 - g.y) * q - 22 * Math.sin(Math.PI * q), 4.4 - 0.8 * i, 5 * q + i);
    }
  },
  // Trąba: mały wir z iskrami biegnie na drogę
  wirk(g, p) {
    const q = rE(p),
      x = g.x + (g.x2 - g.x) * q,
      y = g.y + (g.y2 - g.y) * q;
    ctx.globalAlpha = Math.min(1, 6 * p, 3 * (1 - p));
    for (let i = 0; i < 5; i++) {
      const r = 3.5 + 2.6 * i,
        xx = x + 2.4 * Math.sin(16 * p + i),
        yy = y - 5.4 * i;
      skyEl(i % 2 ? "#8FB6E8" : "#6E8FD6", xx, yy + 1.4, r, r * 0.3);
      skyEl(i % 2 ? "#FFFFFF" : "#CFE9FC", xx, yy, r, r * 0.27);
    }
    for (let i = 0; i < 3; i++) groBlysk(x + 15 * Math.cos(9 * p + 2.1 * i), y - 12 + 7 * Math.sin(9 * p + 2.1 * i), 0.6);
    ctx.globalAlpha = 1;
  },
  // Podmuch: kłąb wiatru z trąbki
  klab(g, p) {
    const q = 1 - (1 - p) * (1 - p),
      a = Math.atan2(g.y2 - g.y, g.x2 - g.x);
    ctx.save();
    ctx.translate(g.x + (g.x2 - g.x) * q, g.y + (g.y2 - g.y) * q);
    ctx.rotate(a);
    ctx.globalAlpha = Math.min(1, 2.4 * (1 - p));
    const s = 1.1 + 1.1 * p;
    for (const [i, j, r, c] of [
      [-7, 1.4, 5, "#CFE6FA"],
      [0, 2, 7.4, "#CFE6FA"],
      [-6, -2.4, 4.6, "#FFFFFF"],
      [-1, 3.4, 5.4, "#FFFFFF"],
      [2, -2, 6.4, "#FFFFFF"],
    ])
      ogC(i * s, j * s, r * s, c);
    for (const j of [-7, 0, 7]) ogL("#FFFFFF", 1.8, () => (ctx.moveTo((-13 - Math.abs(j)) * s, j * s), ctx.lineTo((-26 + Math.abs(j)) * s, j * s)));
    ctx.restore();
    ctx.globalAlpha = 1;
  },
  // Wiatraczek: delikatna smuga wiatru do stwora
  smug(g, p) {
    const L = Math.hypot(g.x2 - g.x, g.y2 - g.y) || 1,
      nx = -(g.y2 - g.y) / L,
      ny = (g.x2 - g.x) / L,
      pt = (q) => ((q = rchOgr(q, 0, 1)), [g.x + (g.x2 - g.x) * q + nx * 7 * Math.sin(6.283 * q + g.f), g.y + (g.y2 - g.y) * q + ny * 7 * Math.sin(6.283 * q + g.f)]);
    ogL(`rgba(255,255,255,${0.75 * Math.sin(Math.PI * p)})`, 2, () => {
      for (let i = 0; i <= 6; i++) ctx.lineTo(...pt(1.3 * p - 0.3 + 0.05 * i));
    });
  },
  // Różana: płatki sypią się z krzaka
  platk(g, p) {
    for (let i = 0; i < 9; i++) {
      const a = i * 0.698 + g.f,
        r = (10 + 26 * popOut(p)) * (i % 2 ? 1 : 0.7);
      ctx.save();
      ctx.translate(g.x + r * Math.cos(a) + 5 * Math.sin(7 * p + i), g.y + 0.6 * r * Math.sin(a) - 16 * Math.sin(Math.PI * Math.min(1, 1.4 * p)) + 30 * p * p);
      ctx.rotate(a + 7 * p);
      ctx.globalAlpha = Math.min(1, 2.5 * (1 - p));
      ogE(0, 0, 3.6, 2.1, i % 3 ? "#F2719B" : "#FFB3CB");
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  },
  // Muszla: woda wypływa z muszli na drogę
  chlus(g, p) {
    const q = rE(1.3 * p);
    ctx.save();
    ctx.translate(g.x + (g.x2 - g.x) * q, g.y + (g.y2 - g.y) * q - 14 * Math.sin(Math.PI * q));
    ctx.rotate(Math.atan2(g.y2 - g.y, g.x2 - g.x));
    ctx.globalAlpha = Math.min(1, 3 * (1 - p));
    const s = 0.35 + 0.65 * q;
    ctx.scale(s, s);
    WZ.D("rgba(120,196,245,.5)", "M8 -21C-6 -17 -26 -13 -34 0C-26 13 -6 17 8 21Z");
    WZ.D("#3B8FDB", "M4 -23C17 -15 17 15 4 23C-5 14 -5 -14 4 -23Z");
    WZ.D("#7CC4F5", "M4 -20C11 -13 11 13 4 20C-2 12 -2 -12 4 -20Z");
    for (const y of [-17, -9, 0, 9, 17]) ogC(12.6 - 0.022 * y * y, y, 3.4, "#FFFFFF");
    ctx.restore();
    ctx.globalAlpha = 1;
  },
});
