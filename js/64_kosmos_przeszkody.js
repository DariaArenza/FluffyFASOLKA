// 64_kosmos_przeszkody.js — Serowy Księżyc (BI=5): nowe przeszkody i Kosmiczny Kot.
// Odcinki generatora (KM_SEGX – wołane z kmSeg w `60`, wagi w KM_SECT w `59`):
//   swarm – planeta do przeczekania i kolumna roju meteorków, który spada falami (ostrzeżenie → rój → przerwa),
//   flip  – pole odwróconej grawitacji z bramą w środku (myszka „spada” w górę, dotknięcie pcha w dół; KM.flip),
//   twin  – planeta z dwoma krążącymi księżycami (o.moon, mniejsze pole o.fld) – przeskok z orbity na orbitę daje combo.
// Zderzenia KM_COLX (z kmCollide), rysowanie KM_DRAWB (za obiektami) i KM_DRAWX (przed nimi) z kmDrawWorld w `62`.
// kmNewUpd – co klatkę z updateKM (księżyce, odwrócona grawitacja, ślad, przystanek, borsuk).
// Kosmiczny Kot (KM.boss): co 150 bram (od 140. do 150., 290.–300. …) goni myszkę przez 10 bram – zza lewej krawędzi
// sięga łapą (czerwony pas = ostrzeżenie). Ucieczka = +5 sera i KMS.cats. kmBossUpd z updateKM, kmBossDraw z drawKM.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).

const KM_SEGX = {},
  KM_COLX = {},
  KM_DRAWB = {},
  KM_DRAWX = {},
  KM_CAT_FROM = 140, // pierwszy pościg zaczyna się po tylu bramach…
  KM_CAT_EVERY = 150, // …i potem co tyle
  KM_CAT_LEN = 10, // tyle bram trwa ucieczka
  KM_CAT_PRIZE = 5; // sera za ucieczkę

// ---------- rój meteorków ----------
KM_SEGX.swarm = (x, sec) => {
  const f = kmR(0.42, 0.58),
    c = sec.pl[Math.floor(Math.random() * sec.pl.length)];
  KM.obj.push({ k: "planet", x: x + 90, f: f, r: 25, c: c, ring: 0, seed: Math.floor(1e5 * Math.random()), spin: 0 });
  KM.obj.push({ k: "swarm", x: x + 300, w: 74, per: kmR(3.4, 3.9), ph: 6 * Math.random(), num: ++KM.gates, passed: 0, md: 1e9, seed: Math.floor(1e5 * Math.random()) });
  kmDustArc(x + 400, x + 480, 0.5, 0.5, 4, 0);
  return 500;
};
// stan roju: 0 – przerwa, 1 – ostrzeżenie (drobny pył), 2 – rój
function kmSwarmSt(o) {
  const p = (KM.t + o.ph) % o.per;
  return p < 0.7 ? 1 : p < 2.4 ? 2 : 0;
}
const KM_SW_N = 7;
// pozycja i-tego meteorka (świat)
function kmSwarmRock(o, i) {
  const u = (KM.t * 0.62 + i / KM_SW_N + 0.13 * Math.sin(o.seed + i)) % 1,
    fx = ((i * 0.37 + 0.11 * (o.seed % 7)) % 1) * 0.8 + 0.1;
  return [o.x + o.w * fx + 6 * Math.sin(3 * KM.t + i), u * (VH + 60) - 30, 8 + (i % 3) * 2];
}
KM_COLX.swarm = (o) => {
  const m = KM.m,
    s = kmSwarmSt(o);
  if (m.x + KM_R > o.x - 10 && m.x - KM_R < o.x + o.w + 10) {
    if (2 === s)
      for (let i = 0; i < KM_SW_N; i++) {
        const [rx, ry, r] = kmSwarmRock(o, i),
          d = Math.hypot(m.x - rx, m.y - ry) - r - KM_R;
        o.md = Math.min(o.md, d);
        d < 0 && (kmHurt(m.y < ry ? -1 : 1, "swarm"), (o.md = -1));
      }
    tip("km_swarm", "Rój meteorków! Przeczekaj na orbicie planety i przeleć, gdy rój ucichnie.");
  }
  !o.passed && m.x > o.x + o.w && kmPass(o);
};
KM_DRAWX.swarm = (o) => {
  const s = kmSwarmSt(o),
    p = KM_SECT[KM.sec];
  // kolumna: delikatny pas pokazuje, gdzie spada rój
  ((ctx.fillStyle = s === 2 ? "rgba(255,170,140,.13)" : "rgba(255,255,255,.05)"), rr(o.x - 6, 0, o.w + 12, VH, 18), ctx.fill());
  ((ctx.strokeStyle = s === 2 ? "rgba(255,170,140,.5)" : "rgba(255,255,255,.18)"), (ctx.lineWidth = 1.5), ctx.setLineDash([4, 10]));
  (ctx.beginPath(), ctx.moveTo(o.x - 6, 0), ctx.lineTo(o.x - 6, VH), ctx.moveTo(o.x + o.w + 6, 0), ctx.lineTo(o.x + o.w + 6, VH), ctx.stroke(), ctx.setLineDash([]));
  if (s === 0) return;
  for (let i = 0; i < KM_SW_N; i++) {
    const [x, y, r] = kmSwarmRock(o, i);
    if (s === 1) {
      ((ctx.fillStyle = "rgba(255,230,200,.55)"), circ(x, y, 2));
      continue;
    }
    // ogon i kamień z kraterem (jak kometa, ale mniejszy)
    ((ctx.fillStyle = "rgba(255,190,150,.35)"), ctx.beginPath(), ctx.moveTo(x - r * 0.8, y), ctx.lineTo(x, y - r * 3.4), ctx.lineTo(x + r * 0.8, y), ctx.fill());
    (ctx.fillStyle = p.rock[2]), kmRockPath(x, y, r, o.seed + i), ctx.fill();
    ((ctx.fillStyle = p.rock[1]), kmRockPath(x - 1.5, y - 1.5, r * 0.72, o.seed + i), ctx.fill(), (ctx.fillStyle = p.rock[2]), circ(x + r * 0.25, y + r * 0.1, r * 0.22));
  }
};

// ---------- pole odwróconej grawitacji ----------
KM_SEGX.flip = (x, sec) => {
  const gc = kmR(0.4, 0.6);
  KM.lastGc = gc;
  KM.obj.push({ k: "flip", x: x + 20, w: 340 });
  KM.obj.push({ k: "gate", x: x + 165, w: 62, gc: gc, gc0: gc, gh: kmGap() + 12, st: sec.st, seed: 1 + Math.floor(1e5 * Math.random()), num: ++KM.gates, md: 1e9, passed: 0 });
  kmDustArc(x + 60, x + 330, gc, gc, 6, 0.12);
  return 400;
};
KM_DRAWB.flip = (o) => {
  const on = KM.flip === o,
    a = on ? 0.24 : 0.16;
  ((ctx.fillStyle = `rgba(190,140,255,${a})`), rr(o.x, 0, o.w, VH, 26), ctx.fill());
  ((ctx.strokeStyle = "rgba(220,190,255,.55)"), (ctx.lineWidth = 2), ctx.setLineDash([6, 8]), (ctx.lineDashOffset = CALM ? 0 : 14 * KM.t));
  (ctx.beginPath(), ctx.moveTo(o.x, 0), ctx.lineTo(o.x, VH), ctx.moveTo(o.x + o.w, 0), ctx.lineTo(o.x + o.w, VH), ctx.stroke(), ctx.setLineDash([]));
  // strzałki w górę płyną do góry
  ((ctx.strokeStyle = "rgba(235,215,255,.5)"), (ctx.lineWidth = 3), (ctx.lineCap = "round"));
  const sh = CALM ? 0 : (KM.t * 40) % 80;
  for (let y = VH + 40 - sh; y > -20; y -= 80)
    for (const fx of [0.12, 0.88]) {
      const x = o.x + o.w * fx;
      (ctx.beginPath(), ctx.moveTo(x - 8, y + 6), ctx.lineTo(x, y - 2), ctx.lineTo(x + 8, y + 6), ctx.stroke());
    }
  ctx.lineCap = "butt";
};

// ---------- planeta z dwoma księżycami ----------
KM_SEGX.twin = (x, sec) => {
  const f = kmR(0.46, 0.54),
    c = sec.pl[Math.floor(Math.random() * sec.pl.length)],
    cx = x + 220,
    d = Math.min(150, 0.36 * VH),
    a0 = 6 * Math.random(),
    w = (Math.random() < 0.5 ? -1 : 1) * 0.55;
  KM.obj.push({ k: "planet", x: cx, f: f, r: 26, c: c, ring: 1, seed: Math.floor(1e5 * Math.random()), spin: 0, twin: 1 });
  for (const ph of [0, Math.PI])
    KM.obj.push({ k: "planet", moon: 1, cx: cx, cf: f, d: d, ang: a0 + ph, w: w, x: cx + Math.cos(a0 + ph) * d, f: f + (Math.sin(a0 + ph) * d) / VH, r: 13, fld: 56, c: ["#FFE6A0", "#F2C46A"], ring: 0, seed: Math.floor(1e5 * Math.random()) });
  // pierścień pyłu między planetą a księżycami
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * 6.283;
    KM.dust.push({ x: cx + Math.cos(a) * 100, f: f + (Math.sin(a) * 100) / VH, got: 0, ph: i });
  }
  return 470;
};

// ---------- co klatkę ----------
function kmNewUpd(t) {
  const m = KM.m;
  // księżyce krążą wokół swojej planety (orbita myszki idzie za nimi, bo liczy się od o.p.x)
  let fl = null;
  for (const o of KM.obj) {
    if (o.moon) ((o.ang += o.w * t), (o.x = o.cx + Math.cos(o.ang) * o.d), (o.f = o.cf + (Math.sin(o.ang) * o.d) / VH));
    else if ("flip" === o.k && m.x > o.x && m.x < o.x + o.w) fl = o;
    else if (o.twin && Math.abs(o.x - m.x) < 260) tip("km_twin", "Planeta z księżycami: puść linę i od razu złap księżyc – przeskok daje combo!");
  }
  if (fl && !KM.flip) (kmSfx("flip"), tip("km_flip", "Odwrócona grawitacja! Myszka spada w górę, a dotknięcie pcha ją w dół."));
  KM.flip = fl;
  KM.fl += ((fl && !KM.orb ? -1 : 1) - KM.fl) * Math.min(1, 9 * t);
  kmTrailUpd(t);
  kmStationUpd(t);
}

// ---------- Kosmiczny Kot ----------
function kmBossUpd(t) {
  const m = KM.m;
  if (!KM.boss) {
    const n = KM.bossN || 0;
    KM.g >= KM_CAT_FROM + KM_CAT_EVERY * n &&
      ((KM.bossN = n + 1),
      (KM.boss = { t: 0, end: KM.g + KM_CAT_LEN, sw: null, swT: 2.6, n: 0 }),
      (KM.banner = { s: "😼 Kosmiczny Kot!", sub: `uciekaj przez ${KM_CAT_LEN} bram – uważaj na łapę`, t: 0 }),
      kmSfx("cat"),
      buzz(30));
    return;
  }
  const B = KM.boss;
  B.t += t;
  if (B.out) return void ((B.out += t) > 1.2 && (KM.boss = null));
  if (KM.g >= B.end) {
    ((B.out = 0.001), (B.sw = null), (KM.ch += KM_CAT_PRIZE), (KM.bonus += KM_CAT_PRIZE), (KMS.cats = (KMS.cats || 0) + 1), (KM.joyT = 2));
    ((KM.banner = { s: "😼 Uciekłaś Kotu!", sub: `+${KM_CAT_PRIZE} sera do plecaka`, t: 0 }), kmSfx("record"), kmSave());
    return;
  }
  if (B.sw) {
    const s = B.sw;
    s.t += t;
    // łapa: 1 s ostrzeżenia, potem wysunięcie i powrót
    if (s.t > 1 && s.t < 1.55) {
      const sx = m.x - KM.cam;
      Math.abs(m.y - s.f * VH) < 30 && sx < kmPawReach(s) && kmHurt(m.y < s.f * VH ? -1 : 1, "cat");
    }
    s.t > 1 && !s.snd && ((s.snd = 1), kmSfx("swipe"));
    s.t > 1.7 && (B.sw = null);
  } else if ((B.swT -= t) <= 0) {
    // celuje tam, gdzie jest myszka (z małym rozrzutem)
    ((B.sw = { t: 0, f: Math.max(0.12, Math.min(0.85, m.y / VH + kmR(-0.06, 0.06))) }), (B.swT = Math.max(1.3, 2.4 - 0.12 * B.n)), B.n++);
  }
}
// zasięg łapy w pikselach ekranu
function kmPawReach(s) {
  const u = s.t < 1 ? 0 : s.t < 1.2 ? (s.t - 1) / 0.2 : s.t < 1.45 ? 1 : Math.max(0, 1 - (s.t - 1.45) / 0.25);
  return 40 + u * (0.8 * VW - 40);
}
function kmBossDraw() {
  const B = KM.boss;
  if (!B) return;
  const intro = Math.min(1, B.t / 1),
    out = B.out ? Math.min(1, B.out / 1.2) : 0,
    k = intro * (1 - out),
    m = KM.m,
    hx = -150 + 125 * k,
    hy = 0.5 * VH + (CALM ? 0 : 10 * Math.sin(1.6 * B.t)),
    s = B.sw;
  // ostrzeżenie: pas w poprzek ekranu
  if (s && s.t < 1.05) {
    const y = s.f * VH,
      a = CALM ? 0.5 : 0.35 + 0.25 * Math.sin(22 * s.t);
    ((ctx.fillStyle = `rgba(224,69,122,${0.18 * a + 0.05})`), ctx.fillRect(0, y - 30, VW, 60));
    ((ctx.strokeStyle = `rgba(255,140,170,${a})`), (ctx.lineWidth = 2), ctx.setLineDash([10, 8]));
    (ctx.beginPath(), ctx.moveTo(0, y - 30), ctx.lineTo(VW, y - 30), ctx.moveTo(0, y + 30), ctx.lineTo(VW, y + 30), ctx.stroke(), ctx.setLineDash([]));
  }
  // łapa
  if (s && s.t >= 1) {
    const y = s.f * VH,
      r = kmPawReach(s);
    ((ctx.fillStyle = "#6A5CB0"), rr(-10, y - 20, r - 10, 40, 20), ctx.fill(), (ctx.fillStyle = "#7E70C4"), rr(-10, y - 20, r - 14, 14, 7), ctx.fill());
    // poduszka łapy z paluszkami i pazurkami
    ((ctx.fillStyle = "#7E70C4"), circ(r - 6, y, 28));
    ((ctx.fillStyle = "#FFFFFF"), [-17, -6, 6, 17].forEach((d) => (ctx.beginPath(), ctx.moveTo(r + 20, y + d - 3), ctx.lineTo(r + 32, y + d), ctx.lineTo(r + 20, y + d + 3), ctx.fill())));
    ((ctx.fillStyle = "#F7A8C8"), ell(r - 2, y, 10, 13), [-16, -5.5, 5.5, 16].forEach((d) => circ(r + 14, y + d, 4.8)));
  }
  if (k <= 0) return;
  // głowa kota zza lewej krawędzi: uszy, gwiazdki na futrze, oczy śledzą myszkę, obroża z serowym dzwoneczkiem
  (ctx.save(), ctx.translate(hx, hy));
  for (const d of [-1, 1]) {
    ((ctx.fillStyle = "#5B4E9A"), ctx.beginPath(), ctx.moveTo(20, d * 58), ctx.lineTo(70, d * 112), ctx.lineTo(92, d * 40), ctx.fill());
    ((ctx.fillStyle = "#F7A8C8"), ctx.beginPath(), ctx.moveTo(38, d * 58), ctx.lineTo(66, d * 92), ctx.lineTo(78, d * 48), ctx.fill());
  }
  ((ctx.fillStyle = "#5B4E9A"), circ(30, 0, 96), (ctx.fillStyle = "#6A5CB0"), ell(46, -24, 66, 50));
  // gwiazdki na futrze
  ctx.fillStyle = "rgba(255,240,190,.75)";
  for (const [x, y, r] of [[0, -58, 3], [-22, 30, 2.4], [60, 62, 2.6], [10, 74, 2], [-30, -20, 2.2]]) kmStar(x, y, r, "rgba(255,240,190,.75)");
  // pyszczek
  ((ctx.fillStyle = "#ECE6FC"), ell(92, 30, 30, 22));
  ((ctx.fillStyle = "#F07AA8"), ctx.beginPath(), ctx.moveTo(108, 16), ctx.lineTo(120, 16), ctx.lineTo(114, 24), ctx.fill());
  ((ctx.strokeStyle = "#3A2E6E"), (ctx.lineWidth = 2.4), ctx.beginPath(), ctx.moveTo(114, 24), ctx.quadraticCurveTo(108, 36, 98, 32), ctx.moveTo(114, 24), ctx.quadraticCurveTo(118, 36, 126, 32), ctx.stroke());
  ((ctx.strokeStyle = "rgba(255,255,255,.8)"), (ctx.lineWidth = 1.4), ctx.beginPath());
  for (const d of [-1, 1]) for (const e of [-6, 4]) (ctx.moveTo(110, 28 + e), ctx.lineTo(160, 22 + e + d * 14));
  ctx.stroke();
  // oczy z pionowymi źrenicami, patrzą na myszkę
  const ex = m.x - KM.cam - hx,
    ey = m.y - hy;
  for (const [x, y] of [[76, -24], [118, -18]]) {
    const a = Math.atan2(ey - y, ex - x);
    ((ctx.fillStyle = "#D8F27A"), ell(x, y, 15, 17), (ctx.fillStyle = "#2A2050"), ell(x + 5 * Math.cos(a), y + 5 * Math.sin(a), 3.6, 12), (ctx.fillStyle = "#FFFFFF"), circ(x - 5, y - 7, 3.2));
  }
  // obroża z dzwoneczkiem-serem
  ((ctx.strokeStyle = "#E0457A"), (ctx.lineWidth = 9), ctx.beginPath(), ctx.arc(30, 0, 92, 0.7, 1.35), ctx.stroke());
  drawCheese(30 + 92 * Math.cos(1.05), 92 * Math.sin(1.05) + 10, 1.3);
  ctx.restore();
  // licznik ucieczki
  if (!B.out) {
    const F = "Roboto,Helvetica,Arial,sans-serif",
      left = Math.max(0, B.end - KM.g);
    ((ctx.fillStyle = "rgba(46,30,90,.88)"), rr(VW / 2 - 70, VH - 164, 140, 28, 14), ctx.fill());
    ((ctx.fillStyle = "#FFE27A"), (ctx.font = `800 13px ${F}`), (ctx.textAlign = "center"), (ctx.textBaseline = "middle"), ctx.fillText(`😼 ucieczka: ${left} bram`, VW / 2, VH - 150), (ctx.textAlign = "left"));
  }
}
