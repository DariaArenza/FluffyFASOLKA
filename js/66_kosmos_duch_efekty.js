// 66_kosmos_duch_efekty.js — Serowy Księżyc (BI=5): duch rekordu, celownik procy i idealna proca, nauka na starcie,
// kolorowy ślad za myszką, przejście między sektorami (warp), wielki serowy księżyc w tle 1. sektora, miny myszki.
// • Duch rekordu: w czasie lotu co KM_GH_DT s zapisuje postęp w bramach (KM.g + ułamek drogi do następnej bramy) i wysokość;
//   po nowym rekordzie zapis trafia do `fasolka_kmgh` (kmGhostSave z kmOver). W następnym locie duch leci tym samym tempem
//   (w bramach, bo mapa jest za każdym razem inna) – kmGhostDraw; wyprzedzenie = dzwoneczek uiSfx("ghost").
// • Celownik (kmAim): w czasie orbity kropki pokazują, dokąd poleci myszka po puszczeniu; złote = trafi w środek luki
//   następnej bramy → „Idealna proca!” (kmPerfect: combo, +3 gwiazdki). kmSlingV – prędkość po puszczeniu (wspólna z kmSling).
// • Nauka (KM.tut – do 5 proc w ogóle): dwie spokojne planety z napisami „Przytrzymaj!” / „Puść, gdy kropki są złote!”.
// • Ślad (KM.trail): od combo ×2 kolorowa wstęga, od ×6 tęczowa; obłoczki za myszką mają ten sam kolor (kmTrailCol).
// • Warp (KM.warp): rozciągnięte gwiazdy przy zmianie sektora (przy „Mniej ruchu” tylko lekki błysk).
// • kmMood – mina myszki (P.kmMood czyta faceMood w `28`): strach przy komecie/łapie kota/chmurach, radość, zdziwienie.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).

const KM_GH_DT = 0.25,
  KM_GH_MAX = 4800;
let KMGH = null;
try {
  KMGH = JSON.parse(localStorage.getItem("fasolka_kmgh") || "null");
} catch (t) {}

// ---------- duch rekordu ----------
// x, przy którym obiekt liczy się jako minięty (jak w kmCollide)
function kmPassX(o) {
  return "laser" === o.k ? o.x + 8 : "junk" === o.k ? o.x + o.L / 2 : o.x + (o.w || 0);
}
function kmNumObj(n) {
  for (const o of KM.obj) if (o.num === n && "portal" !== o.k) return o;
  return null;
}
// postęp w bramach z ułamkiem
function kmProg() {
  const nx = kmNumObj(KM.g + 1);
  if (!nx) return KM.g;
  const x0 = KM.lastPassX || 120,
    x1 = kmPassX(nx);
  return KM.g + Math.max(0, Math.min(0.99, (KM.m.x - x0) / Math.max(1, x1 - x0)));
}
function kmGhostRec(t) {
  if ((KM.ghT += t) < KM_GH_DT) return;
  KM.ghT -= KM_GH_DT;
  KM.gh.length < 2 * KM_GH_MAX && KM.gh.push(Math.round(100 * kmProg()) / 100, Math.round((1e3 * KM.m.y) / VH) / 1e3);
  // wyprzedzenie ducha
  const g = kmGhostAt();
  if (g && kmProg() > g[0] + 0.15 && !KM.ghAhead) {
    KM.ghAhead = 1;
    KM.rt - KM.ghPass > 8 && ((KM.ghPass = KM.rt), kmFtx("Wyprzedzasz ducha!", KM.m.x, KM.m.y - 40), uiSfx("ghost"));
  } else g && kmProg() < g[0] - 0.15 && (KM.ghAhead = 0);
}
function kmGhostSave() {
  if (KM.gh.length < 8) return;
  KMGH = { b: KM.g, s: KM.gh };
  try {
    localStorage.setItem("fasolka_kmgh", JSON.stringify(KMGH));
  } catch (t) {}
}
// [postęp, wysokość] ducha w tej chwili lotu (albo null)
function kmGhostAt() {
  if (!KMGH || !KMGH.s || !KM.started) return null;
  const s = KMGH.s,
    u = KM.rt / KM_GH_DT,
    i = Math.floor(u),
    k = u - i;
  if (2 * i + 3 >= s.length) return null;
  return [s[2 * i] + (s[2 * i + 2] - s[2 * i]) * k, s[2 * i + 1] + (s[2 * i + 3] - s[2 * i + 1]) * k];
}
// postęp → x w świecie tego lotu
function kmGhostX(p) {
  const n = Math.floor(p) + 1,
    o = kmNumObj(n);
  if (!o) return n > KM.gates ? KM.cam + VW + 60 : null;
  const x1 = kmPassX(o),
    pr = kmNumObj(n - 1),
    x0 = pr ? kmPassX(pr) : n - 1 === KM.g && KM.lastPassX ? KM.lastPassX : x1 - 280;
  return x0 + (x1 - x0) * (p - Math.floor(p));
}
function kmGhostDraw() {
  if (KM.over || !KM.started) return;
  const g = kmGhostAt();
  if (!g) return;
  const x = kmGhostX(g[0]),
    y = g[1] * VH;
  if (null == x) return;
  const F = "Roboto,Helvetica,Arial,sans-serif";
  // duch przed ekranem – strzałka przy prawej krawędzi
  if (x > KM.cam + VW - 10) {
    const sx = KM.cam + VW - 16;
    ((ctx.fillStyle = "rgba(236,230,252,.6)"), ctx.beginPath(), ctx.moveTo(sx + 10, y), ctx.lineTo(sx - 4, y - 9), ctx.lineTo(sx - 4, y + 9), ctx.fill());
    ((ctx.font = `700 9px ${F}`), (ctx.textAlign = "right"), (ctx.textBaseline = "middle"), ctx.fillText("👻", sx - 8, y), (ctx.textAlign = "left"));
    return;
  }
  if (x < KM.cam - 30) return;
  const bob = CALM ? 0 : 2 * Math.sin(3 * KM.t);
  (ctx.save(), (ctx.globalAlpha = 0.38), ctx.translate(x, y + bob));
  // myszka-duch: biała fasolka z uszami w hełmie i falującym brzegiem
  ((ctx.fillStyle = "#F4F0FF"), circ(-6, -11, 5), circ(4, -12, 5));
  (ctx.beginPath(), ctx.ellipse(0, 0, 15, 11, 0, Math.PI, 0), ctx.lineTo(15, 6));
  for (let k = 0; k < 5; k++) ctx.quadraticCurveTo(12 - 6 * k, 11 + (k % 2 ? -2 : 2), 9 - 6 * k, 6);
  (ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "#4A3E8A"), circ(7, -2, 1.8), (ctx.strokeStyle = "#C8D4FF"), (ctx.lineWidth = 1.5), ctx.beginPath(), ctx.arc(0, -3, 19, 0, 6.283), ctx.stroke());
  ctx.restore();
  ((ctx.globalAlpha = 0.5), (ctx.fillStyle = "#ECE6FC"), (ctx.font = `700 9px ${F}`), (ctx.textAlign = "center"), ctx.fillText("rekord", x, y - 30 + bob), (ctx.textAlign = "left"), (ctx.globalAlpha = 1));
}

// ---------- celownik i idealna proca ----------
function kmSlingV(o) {
  const sp = Math.max(260, Math.min(520, Math.abs(o.w) * o.r * 1.12)),
    s = Math.sign(o.w);
  return [-Math.sin(o.a) * s * sp, Math.cos(o.a) * s * sp];
}
// symulacja lotu po puszczeniu (bez przyciągania planet): kropki toru i czy trafi w środek luki następnej bramy
function kmAim() {
  if (KM.aimT === KM.t && KM.aim) return KM.aim;
  const out = { pts: [], perf: 0 },
    m = KM.m;
  KM.aimT = KM.t;
  KM.aim = out;
  if (!KM.orb) return out;
  let gate = null;
  for (const o of KM.obj) "gate" === o.k && !o.passed && o.x > m.x + 10 && o.x < m.x + 650 && (!gate || o.x < gate.x) && (gate = o);
  let [vx, vy] = kmSlingV(KM.orb),
    x = m.x,
    y = m.y,
    sl = 0.55;
  const dt = 1 / 60,
    cruise = kmSpeed(),
    gx = gate ? gate.x + gate.w / 2 : 1e9;
  for (let i = 0; i < 96; i++) {
    vy = Math.max(-KM_VMAX, Math.min(KM_VMAX, vy + KM_G * (sl > 0 ? 0.35 : 1) * (KM.flip ? -1 : 1) * dt));
    sl > 0 ? (sl -= dt) : (vx += (cruise - vx) * Math.min(1, 1.6 * dt));
    ((x += vx * dt), (y += vy * dt));
    i % 5 === 4 && out.pts.push([x, y]);
    if (y < 0 || y > VH) break;
    if (x >= gx) {
      const [a, b] = kmGapY(gate),
        c = (a + b) / 2;
      out.perf = Math.abs(y - c) < 0.28 * (b - a) ? 1 : 0;
      break;
    }
  }
  return out;
}
function kmAimDraw() {
  if (!KM.orb || KM.over) return;
  const A = kmAim(),
    n = Math.min(A.pts.length, 12);
  for (let i = 0; i < n; i++) {
    const [x, y] = A.pts[i];
    ((ctx.globalAlpha = 0.75 * (1 - i / (n + 2))), (ctx.fillStyle = A.perf ? "#FFE27A" : "#FFFFFF"), circ(x, y, A.perf ? 3.2 : 2.4));
  }
  ctx.globalAlpha = 1;
}
function kmPerfect() {
  const m = KM.m;
  (KM.perf++, (KM.joyT = 1.2), kmComboAdd("Idealna proca!", m.x, m.y - 14), (KM.dustN += 3), (KM.dustAll += 3), kmDustCh());
  (burst(m.x, m.y, CALM ? 8 : 18, "#FFE27A", 170, 0, 0), kmSfx("perfect"));
}
// podpowiedzi przy planetach do nauki
function kmTutDraw() {
  if (!KM.tut || KM.over || !KM.started) return;
  const m = KM.m,
    F = "Roboto,Helvetica,Arial,sans-serif",
    txt = (s, x, y, c) => {
      ((ctx.font = `800 13px ${F}`), (ctx.textAlign = "center"), (ctx.textBaseline = "middle"));
      const w = ctx.measureText(s).width + 22;
      ((ctx.fillStyle = "rgba(20,24,70,.85)"), rr(x - w / 2, y - 13, w, 26, 13), ctx.fill(), (ctx.fillStyle = c), ctx.fillText(s, x, y), (ctx.textAlign = "left"));
    };
  if (KM.orb && KM.orb.p.tut) {
    const pf = kmAim().perf;
    txt(pf ? "Teraz! Puść!" : "Puść, gdy kropki są złote", m.x, m.y - 44, pf ? "#FFE27A" : "#FFFFFF");
    return;
  }
  for (const o of KM.obj)
    if ("planet" === o.k && o.tut && !o.done && o.x - m.x < 300 && o.x - m.x > -40) {
      const y = o.f * VH,
        pul = CALM ? 0 : 6 * Math.sin(6 * KM.t);
      ((ctx.strokeStyle = "rgba(255,226,122,.8)"), (ctx.lineWidth = 3), ctx.beginPath(), ctx.arc(o.x, y, o.r + KM_FIELD + pul, 0, 6.283), ctx.stroke());
      txt(isTouch ? "Przytrzymaj palec!" : "Przytrzymaj spację!", o.x, y - o.r - 36, "#FFE27A");
    }
}

// ---------- ślad za myszką ----------
function kmTrailUpd(t) {
  const m = KM.m;
  (KM.trail.push([m.x, m.y]), KM.trail.length > 16 && KM.trail.shift());
  KM.orb && KM.orb.p.tut && (KM.orb.p.done = 1);
}
function kmTrailCol(k) {
  const c = KM.combo;
  return c >= 6 ? `hsl(${((CALM ? 0 : 140 * T) + 30 * (k || 0)) % 360},90%,80%)` : c >= 4 ? "#FFB8DC" : c >= 2 ? KM_SECT[KM.sec].glow : "#C8D4FF";
}
function kmTrailDraw() {
  const tr = KM.trail,
    n = tr.length;
  if (KM.combo < 2 || n < 3 || KM.over) return;
  ((ctx.lineCap = "round"), (ctx.lineJoin = "round"));
  for (let i = 1; i < n; i++) {
    const u = i / n;
    ((ctx.globalAlpha = 0.55 * u), (ctx.strokeStyle = kmTrailCol(n - i)), (ctx.lineWidth = 2 + 9 * u), ctx.beginPath(), ctx.moveTo(tr[i - 1][0], tr[i - 1][1] + 4), ctx.lineTo(tr[i][0], tr[i][1] + 4), ctx.stroke());
  }
  ((ctx.globalAlpha = 1), (ctx.lineCap = "butt"));
}

// ---------- warp przy zmianie sektora ----------
function kmWarpDraw() {
  if (!(KM.warp > 0)) return;
  const u = 1 - KM.warp / 1.4,
    a = Math.sin(Math.PI * Math.max(0, Math.min(1, u)));
  if (CALM) return void ((ctx.fillStyle = `rgba(255,255,255,${0.12 * a})`), ctx.fillRect(0, 0, VW, VH));
  const cx = 0.62 * VW,
    cy = 0.45 * VH,
    R = Math.hypot(VW, VH),
    r = rng(77);
  ((ctx.fillStyle = `rgba(230,220,255,${0.12 * a})`), ctx.fillRect(0, 0, VW, VH));
  ((ctx.lineCap = "round"), (ctx.strokeStyle = `rgba(255,255,255,${0.7 * a})`));
  for (let i = 0; i < 46; i++) {
    const ang = 6.283 * r(),
      d0 = (0.12 + 0.8 * ((r() + u * 1.4) % 1)) * R * 0.6,
      L = (30 + 160 * r()) * a;
    ((ctx.lineWidth = 1 + 2 * r()), ctx.beginPath(), ctx.moveTo(cx + Math.cos(ang) * d0, cy + Math.sin(ang) * d0), ctx.lineTo(cx + Math.cos(ang) * (d0 + L), cy + Math.sin(ang) * (d0 + L)), ctx.stroke());
  }
  ctx.lineCap = "butt";
}

// ---------- wielki serowy księżyc (tło 1. sektora) ----------
function kmCheeseMoon(x, y, R) {
  // poświata
  ((ctx.fillStyle = "rgba(255,226,122,.16)"), circ(x, y, R * 1.35), (ctx.fillStyle = "rgba(255,226,122,.22)"), circ(x, y, R * 1.15));
  const g = ctx.createLinearGradient(x - R, y - R, x + R, y + R);
  (g.addColorStop(0, "#FFEFA8"), g.addColorStop(0.55, "#FFD86A"), g.addColorStop(1, "#F2B04B"));
  (ctx.save(), (ctx.fillStyle = g), circ(x, y, R), ctx.clip());
  // dziurki i kratery: ciemniejszy owal z jaśniejszym dolnym brzegiem
  for (const [dx, dy, r] of [[-0.35, -0.3, 0.2], [0.3, -0.42, 0.12], [0.42, 0.12, 0.17], [-0.1, 0.38, 0.14], [-0.55, 0.2, 0.1], [0.1, -0.02, 0.08], [0.62, -0.18, 0.07], [-0.3, 0.68, 0.09]]) {
    const hx = x + dx * R,
      hy = y + dy * R,
      hr = r * R;
    ((ctx.fillStyle = "#E39A3A"), ell(hx, hy, hr, hr * 0.85), (ctx.fillStyle = "#C97E2A"), ell(hx - hr * 0.12, hy - hr * 0.1, hr * 0.8, hr * 0.62));
    ((ctx.strokeStyle = "rgba(255,246,200,.75)"), (ctx.lineWidth = Math.max(1, hr * 0.14)), ctx.beginPath(), ctx.ellipse(hx, hy, hr, hr * 0.85, 0, 0.3, 2.6), ctx.stroke());
  }
  // cień po prawej stronie i blask
  ((ctx.fillStyle = "rgba(200,120,60,.18)"), circ(x + R * 0.35, y + R * 0.3, R * 0.9));
  ((ctx.fillStyle = "rgba(255,255,255,.35)"), ell(x - R * 0.42, y - R * 0.5, R * 0.3, R * 0.14, -0.6));
  ctx.restore();
  // mała flaga z serkiem na szczycie
  const fx = x + R * 0.18,
    fy = y - R * 0.98;
  ((ctx.strokeStyle = "#ECE6FC"), (ctx.lineWidth = 2), ctx.beginPath(), ctx.moveTo(fx, fy + 2), ctx.lineTo(fx, fy - 22), ctx.stroke());
  const wv = CALM ? 0 : 2 * Math.sin(3 * T);
  ((ctx.fillStyle = "#E0457A"), ctx.beginPath(), ctx.moveTo(fx, fy - 22), ctx.quadraticCurveTo(fx + 9, fy - 22 + wv, fx + 17, fy - 19), ctx.lineTo(fx, fy - 13), ctx.fill());
}

// ---------- mina myszki ----------
function kmMood() {
  const m = KM.m;
  if (!KM.started || KM.over) return "";
  if (m.inv > 0) return "ouch";
  // strach: kometa leci w stronę myszki, kot zamachuje się łapą, chmury tuż pod spodem
  if (KM.warns.some((w) => Math.abs(w.f * VH - m.y) < 70)) return "scared";
  for (const c of KM.comets) if (c.x > m.x && c.x - m.x < 220 && Math.abs(c.y - m.y) < 60) return "scared";
  if (KM.boss && KM.boss.sw && KM.boss.sw.t < 1.5 && Math.abs(KM.boss.sw.f * VH - m.y) < 60) return "scared";
  if (m.y > VH - 70) return "scared";
  if (KM.joyT > 0 || KM.combo >= 3) return "happy";
  if (KM.sling > 0 || KM.flip) return "wow";
  return "";
}
// księżyc planety-bliźniaczki: serowe dziurki na żółtej kulce
function kmMoonFace(x, y, r) {
  ctx.fillStyle = "#E39A3A";
  for (const [dx, dy, s] of [[-0.35, -0.25, 0.26], [0.3, 0.2, 0.22], [-0.1, 0.45, 0.16]]) ell(x + dx * r, y + dy * r, s * r, s * r * 0.85);
}
