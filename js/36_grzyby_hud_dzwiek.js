// 36_grzyby_hud_dzwiek.js — Grzybna nieskończoność (BI=3): HUD (piętro, serca, combo, banery), ekran końca, główna funkcja drawGL, dźwięki i muzyka (glSfx, glMusicTick, glAmbTick)
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Styl: płasko, ostro, bez rozmyć – poświaty to półprzezroczyste koła, nie filtry.
// ---------- HUD ----------
function glHeart(x, y, on) {
  ((ctx.fillStyle = on ? "#F06292" : "rgba(255,255,255,.35)"), ctx.beginPath(), ctx.moveTo(x, y + 5));
  (ctx.bezierCurveTo(x - 9, y - 1, x - 5, y - 8, x, y - 3), ctx.bezierCurveTo(x + 5, y - 8, x + 9, y - 1, x, y + 5), ctx.fill());
  on && ((ctx.fillStyle = "rgba(255,255,255,.6)"), circ(x - 3, y - 3, 1.4));
}
function glHud(s) {
  if (menuOpen) return;
  const F = "Roboto,Helvetica,Arial,sans-serif";
  ((ctx.textBaseline = "middle"), (ctx.fillStyle = "rgba(255,253,248,.92)"), rr(10, 10, 112, 44, 22), ctx.fill());
  ((ctx.fillStyle = "#8C5BD0"), circ(32, 32, 15), glTinyIcon(32, 38));
  ((ctx.fillStyle = GLC.ink), (ctx.font = `800 22px ${F}`), ctx.fillText(GL.fl, 54, 30), (ctx.font = `600 10px ${F}`), (ctx.fillStyle = "#7A6AA8"), ctx.fillText("piętro", 55, 46));
  ((ctx.fillStyle = "rgba(255,253,248,.92)"), rr(128, 10, 66, 30, 15), ctx.fill(), drawCheese(146, 25, 0.85), (ctx.fillStyle = GLC.ink), (ctx.font = `700 14px ${F}`), ctx.fillText(GL.ch, 160, 26));
  // zarodniki: licznik do następnego sera
  ((ctx.fillStyle = "rgba(255,253,248,.92)"), rr(200, 10, 62, 30, 15), ctx.fill());
  ((ctx.fillStyle = "rgba(120,200,230,.3)"), circ(215, 25, 8), (ctx.fillStyle = "#5BB8E0"), circ(215, 25, 4.4), (ctx.fillStyle = "#FFFFFF"), circ(213.8, 23.8, 1.6));
  ((ctx.fillStyle = GLC.ink), (ctx.font = `700 13px ${F}`), ctx.fillText(GL.sp % GL_SPORE_CH + "/" + GL_SPORE_CH, 227, 26));
  for (let k = 0; k < GL_HEARTS; k++) glHeart(22 + 18 * k, 68, k < GL.hearts);
  const best = Math.max(GLS.best, GL.fl);
  ((ctx.fillStyle = "rgba(255,253,248,.75)"), (ctx.font = `700 11px ${F}`), ctx.fillText("🏆 " + best, 78, 68));
  // combo
  if (GL.combo >= 2) {
    const x = VW / 2,
      pul = 1 + 0.06 * Math.sin(10 * T);
    (ctx.save(), ctx.translate(x, 74), ctx.scale(pul, pul), (ctx.fillStyle = "rgba(140,91,208,.92)"), rr(-62, -15, 124, 30, 15), ctx.fill());
    ((ctx.fillStyle = "#FFE27A"), (ctx.textAlign = "center"), (ctx.font = `800 14px ${F}`), ctx.fillText(`COMBO ×${GL.combo}`, 0, -2));
    ((ctx.fillStyle = "rgba(255,255,255,.3)"), rr(-46, 7, 92, 4, 2), ctx.fill(), (ctx.fillStyle = "#FFFFFF"), rr(-46, 7, 92 * Math.max(0, GL.comboT / 3), 4, 2), ctx.fill(), ctx.restore(), (ctx.textAlign = "left"));
  }
  // baner strefy / pory dnia
  if (GL.banner) {
    const b = GL.banner,
      a = Math.min(1, 3 * b.t, (3 - b.t) / 0.6);
    ((ctx.globalAlpha = Math.max(0, a)), (ctx.textAlign = "center"), (ctx.font = `800 17px ${F}`));
    const w = Math.max(190, ctx.measureText(b.s).width + 44),
      y = 0.3 * VH;
    ((ctx.fillStyle = "rgba(60,40,120,.88)"), rr(VW / 2 - w / 2, y - 26, w, 52, 18), ctx.fill(), (ctx.fillStyle = "#FFFDF8"), ctx.fillText(b.s, VW / 2, y - 5));
    ((ctx.font = `600 11px ${F}`), (ctx.fillStyle = "#D9CCFA"), ctx.fillText(b.sub || "", VW / 2, y + 14), (ctx.textAlign = "left"), (ctx.globalAlpha = 1));
  }
  // ostrzeżenia o spadających zarodnikach
  for (const w of GL.warns) {
    const x = OX + w.x,
      a = Math.sin(20 * w.t) > 0 ? 1 : 0.5;
    ((ctx.globalAlpha = a), (ctx.fillStyle = "#E0457A"), ctx.beginPath(), ctx.moveTo(x - 11, 8), ctx.lineTo(x + 11, 8), ctx.lineTo(x, 26), ctx.fill());
    ((ctx.fillStyle = "#FFFFFF"), (ctx.font = `900 12px ${F}`), (ctx.textAlign = "center"), ctx.fillText("!", x, 15), (ctx.textAlign = "left"), (ctx.globalAlpha = 1));
  }
  // podpowiedź sterowania na starcie
  if (T - playT < 8 && !GL.over) {
    ((ctx.globalAlpha = Math.min(1, (8 - (T - playT)) / 1.5)), (ctx.textAlign = "center"));
    const y = isTouch ? VH - 112 : VH - 50;
    ((ctx.fillStyle = "rgba(46,37,95,.8)"), rr(VW / 2 - 170, y - 14, 340, 28, 14), ctx.fill(), (ctx.fillStyle = "#fff"), (ctx.font = `600 12px ${F}`));
    (ctx.fillText(isTouch ? "Lewa strona – kierunek · prawa – skok · jak najwyżej!" : "← → kierunek · Spacja skok · jak najwyżej!", VW / 2, y), (ctx.textAlign = "left"), (ctx.globalAlpha = 1));
  }
  (GL.over || drawTouchPad(), drawTipOnly());
}
function glTinyIcon(x, y) {
  ((ctx.fillStyle = GLC.stem), rr(x - 3, y - 9, 6, 9, 3), ctx.fill());
  ((ctx.fillStyle = "#F59AD0"), ctx.beginPath(), ctx.ellipse(x, y - 9, 10, 8, 0, Math.PI, 0), ctx.fill());
  ((ctx.fillStyle = "#FFFFFF"), circ(x - 4, y - 12, 1.6), circ(x + 3, y - 14, 1.3));
}
function glEnd() {
  const F = "Roboto,Helvetica,Arial,sans-serif",
    a = Math.min(1, (GL.overT - 0.7) / 0.4);
  if (a <= 0) return;
  ((ctx.globalAlpha = a), (ctx.fillStyle = "rgba(24,16,60,.55)"), ctx.fillRect(0, 0, VW, VH));
  const cx = VW / 2,
    cw = Math.min(310, VW - 30),
    ch = GL.hats.length ? 330 : 310,
    y = Math.max(20, VH / 2 - ch / 2);
  ((ctx.fillStyle = "rgba(255,253,248,.97)"), rr(cx - cw / 2, y, cw, ch, 24), ctx.fill());
  ((ctx.fillStyle = BD.rib), rr(cx - 100, y - 16, 200, 36, 12), ctx.fill(), (ctx.fillStyle = "#FFFFFF"), (ctx.textAlign = "center"), (ctx.textBaseline = "middle"), (ctx.font = `800 16px ${F}`), ctx.fillText("Koniec biegu", cx, y + 2));
  ((ctx.fillStyle = GLC.ink), (ctx.font = `900 46px ${F}`), ctx.fillText(GL.fl, cx, y + 64), (ctx.font = `600 13px ${F}`), (ctx.fillStyle = "#7A6AA8"), ctx.fillText("pięter", cx, y + 94));
  const nb = GL.newBest || (GL.fl >= GLS.best && GL.fl > 0 && 1 === GLS.runs);
  nb
    ? ((ctx.fillStyle = "#F2A93B"), (ctx.font = `800 15px ${F}`), ctx.fillText("★ Nowy rekord! ★", cx, y + 120))
    : ((ctx.fillStyle = "#5B4A8E"), (ctx.font = `700 13px ${F}`), ctx.fillText("🏆 Rekord: " + GLS.best, cx, y + 120));
  ((ctx.font = `600 12px ${F}`), (ctx.fillStyle = "#5B4A8E"), ctx.fillText(`Najlepsze combo: ${GL.bestCombo}   ·   ${glSkyNow().n}`, cx, y + 146));
  ctx.fillText(`✨ Zarodniki: ${GL.sp}   ·   ⭐ Gwiazdki: ${GL.stars}`, cx, y + 166);
  let yy = y + 182;
  GL.hats.length && ((ctx.fillStyle = "#C44D88"), (ctx.font = `800 13px ${F}`), ctx.fillText("🎩 Nowa czapka: " + GL.hats.map((h) => HD[h].n).join(", "), cx, y + 188), (yy += 20));
  ((ctx.fillStyle = "#F7EFD9"), rr(cx - cw / 2 + 20, yy, cw - 40, 34, 17), ctx.fill(), (ctx.fillStyle = GLC.ink), (ctx.font = `700 13px ${F}`));
  ctx.fillText(`🎒 +${GL.ch} sera${GL.bonus ? ` (w tym combo +${GL.bonus})` : ""} · razem ${CHW}`, cx, yy + 17);
  const bw = (cw - 52) / 2,
    by = y + ch - 70;
  GL.btns = [
    { x: cx - cw / 2 + 20, y: by, w: bw, h: 46, fn: glRestart, s: "↻ Jeszcze raz", c: BD.acc },
    { x: cx + 6, y: by, w: bw, h: 46, fn: glToMenu, s: "☰ Menu", c: "#9A8CC4" },
  ];
  for (const b of GL.btns)
    ((ctx.fillStyle = b.c), rr(b.x, b.y, b.w, b.h, 23), ctx.fill(), (ctx.fillStyle = "#FFFFFF"), (ctx.font = `800 14px ${F}`), ctx.fillText(b.s, b.x + b.w / 2, b.y + b.h / 2 + 1));
  ((ctx.fillStyle = "rgba(255,255,255,.75)"), (ctx.font = `600 11px ${F}`), ctx.fillText(isTouch ? "" : "Enter – jeszcze raz · Esc – menu", cx, y + ch + 18));
  ((ctx.textAlign = "left"), (ctx.globalAlpha = 1));
}

// ---------- główne rysowanie ----------
function drawGL() {
  const s = glSkyNow();
  glBack(s);
  glEvBack(s);
  glDrift(s);
  (ctx.save(), ctx.translate(OX, -camY));
  const t0 = camY - 80,
    t1 = camY + VH + 80,
    vis = (a, b) => b > t0 && a < t1;
  for (const a of GL.airs) "swarm" !== a.k && vis((a.y1 != null ? a.y1 : a.y) - 40, (a.y0 != null ? a.y0 : a.y) + 40) && glAir(a);
  for (const p of GL.plats) {
    if (!vis(p.y - ("swing" === p.k ? 90 : 40), p.y + 60)) continue;
    "ground" === p.k
      ? glGround(p)
      : "swing" === p.k
        ? glSwing(p)
        : "cloud" === p.k
          ? glCloudP(p)
          : "fade" === p.k
            ? glFade(p)
            : "eater" === p.k
              ? glEater(p)
              : ("move" === p.k && glMoveHint(p), glIsle(p, 1), p.glade && glGlade(p));
  }
  for (const c of GL.crit) c.fly || (vis(c.p.y - 20, c.p.y + 10) && glCrit(c));
  for (const c of GL.picks) !c.got && (c.p ? vis(c.p.y - 30, c.p.y + 10) : vis(c.y - 30, c.y + 30)) && glPickDraw(c);
  for (const o of GL.objs) {
    if (!vis(o.p.y - 60, o.p.y + 20)) continue;
    "tramp" === o.k ? glTramp(o) : "spring" === o.k ? glSpring(o) : "poison" === o.k ? glPoison(o) : "snap" === o.k ? glSnap(o) : "vine" === o.k ? glVine(o) : "boom" === o.k && glBoomShroom(o);
  }
  for (const c of GL.cheeses) !c.got && vis(c.y - 20, c.y + 20) && drawCheese(c.x, c.y + 2 * Math.sin(3 * T + 0.05 * c.x));
  glShopDraw();
  P.dead <= 0 && (drawMouse(), glShieldDraw());
  for (const c of GL.crit) c.fly && glCrit(c);
  for (const a of GL.airs) "swarm" === a.k && vis(a.y - 40, a.y + 40) && glAir(a);
  for (const b of GL.balls) glBall(b);
  for (const t of parts) ((ctx.globalAlpha = Math.max(0, t.life / t.max)), (ctx.fillStyle = t.c), circ(t.x, t.y, t.r));
  ((ctx.globalAlpha = 1), drawFtx(), glMist(s), ctx.restore());
  (glEvDark(), glComboFx());
  glFore(s);
  GL.flash > 0 && ((ctx.fillStyle = `rgba(224,70,130,${0.5 * GL.flash})`), ctx.fillRect(0, 0, VW, VH));
  (glHud(s), menuOpen || glEvHud(), GL.over && glEnd());
}

// ---------- dźwięk ----------
const GLsfxT = {};
function glSfx(t, v) {
  if (!AC || sfxOff) return;
  const l = AC.currentTime;
  if (GLsfxT[t] && l - GLsfxT[t] < 0.06) return;
  GLsfxT[t] = l;
  const n = (f, d, g, ty, f2, dl) => noteAt(f, l + (dl || 0), d, g, ty, f2);
  "bounce" === t
    ? (n(300 + 120 * (v || 0), 0.22, 0.09, "sine", 900 + 300 * (v || 0)), n(1200, 0.1, 0.02, "triangle", 1800, 0.05))
    : "spring" === t
      ? (n(220, 0.3, 0.08, "triangle", 600 + 700 * (v || 0)), n(1400, 0.08, 0.02, "sine", 0, 0.1))
      : "hurt" === t
        ? (n(520, 0.18, 0.08, "square", 260), noiseHit(l, 0.12, 900, 0.05))
        : "puff" === t
          ? (noiseHit(l, 0.35, 700, 0.06), n(160, 0.3, 0.04, "sine", 90))
          : "chomp" === t
            ? (n(180, 0.12, 0.1, "square", 90), n(140, 0.12, 0.08, "square", 70, 0.12), noiseHit(l, 0.1, 500, 0.05))
            : "snap" === t
              ? (noiseHit(l, 0.06, 2400, 0.05), n(420, 0.07, 0.04, "square", 300))
              : "whip" === t
                ? noiseHit(l, 0.18, 3200, 0.05, sfxBus, "highpass")
                : "fuse" === t
                  ? [0, 0.15, 0.3, 0.45].forEach((d) => n(1500, 0.05, 0.03, "square", 0, d))
                  : "boom" === t
                    ? (noiseHit(l, 0.4, 400, 0.12), n(120, 0.4, 0.1, "sine", 50), n(700, 0.25, 0.03, "triangle", 1600))
                    : "buzz" === t
                      ? n(300, 0.2, 0.03, "sawtooth", 320)
                      : "roll" === t
                        ? noiseHit(l, 0.15, 300, 0.06)
                        : "combo" === t
                          ? [523, 659, 784, 1046].forEach((f, k) => n(f, 0.2, 0.05, "triangle", 0, 0.06 * k))
                          : "zone" === t
                            ? [392, 494, 587, 784].forEach((f, k) => (n(f, 0.5, 0.045, "triangle", 0, 0.1 * k), n(2 * f, 0.3, 0.012, "sine", 0, 0.1 * k)))
                            : "record" === t
                              ? [659, 784, 988, 1318, 1568].forEach((f, k) => (n(f, 0.3, 0.05, "triangle", 0, 0.08 * k), n(2 * f, 0.2, 0.012, "sine", 0, 0.08 * k)))
                              : "ten" === t
                                ? (n(1568, 0.5, 0.04, "sine", 0), n(2093, 0.6, 0.03, "sine", 0, 0.09), n(3136, 0.3, 0.008, "sine", 0, 0.09))
                                : "comboUp" === t
                                  ? n(523 * Math.pow(2, Math.min(18, v || 0) / 12), 0.14, 0.04, "triangle", 0)
                                  : "pop" === t
                                    ? (n(900, 0.08, 0.04, "sine", 300), noiseHit(l, 0.08, 1500, 0.025))
                                    : "gurgle" === t
                                      ? [0, 0.08, 0.16].forEach((d, k) => n(140 + 40 * k, 0.07, 0.05, "sine", 90 + 30 * k, d))
                                      : "lift" === t
                                        ? (noiseHit(l, 0.45, 1200, 0.04, sfxBus, "bandpass"), n(400, 0.45, 0.03, "sine", 1200))
                                        : "start" === t
                                          ? [523, 659, 784, 1046, 784, 1046].forEach((f, k) => n(f, 0.16, 0.05, "triangle", 0, 0.09 * k))
                                          : "spore" === t
                                            ? n(1046 * Math.pow(2, (v || 0) / 12), 0.12, 0.025, "sine", 0)
                                            : "gold" === t
                                              ? [784, 988, 1175, 1568].forEach((f, k) => n(f, 0.25, 0.045, "triangle", 0, 0.06 * k))
                                              : "star" === t
                                                ? [1046, 1318, 1568, 2093, 2637].forEach((f, k) => (n(f, 0.3, 0.04, "triangle", 0, 0.07 * k), n(f / 2, 0.3, 0.015, "sine", 0, 0.07 * k)))
                                                : "flutter" === t
                                                  ? [0, 0.05, 0.1].forEach((d) => noiseHit(l + d, 0.04, 2600, 0.012))
: "over" === t && [784, 659, 523, 392].forEach((f, k) => n(f, 0.35, 0.05, "triangle", 0.97 * f, 0.16 * k));
}
// muzyka: wesoła, skoczna melodia w C-dur (bas „um-pa”, pizzicato, lekka perkusja).
// Tempo rośnie z piętrami, w dzień dochodzą dzwoneczki, przy combo – błyszcząca druga melodia.
const glMf = (m) => 440 * Math.pow(2, (m - 69) / 12);
// akordy taktów: C G Am F | C F G C
const GLM_CH = [
  [48, 52, 55], [43, 47, 50], [45, 48, 52], [41, 45, 48],
  [48, 52, 55], [41, 45, 48], [43, 47, 50], [48, 52, 55],
];
// melodia: 8 ósemek na takt (0 = pauza); dwie zwrotki na zmianę
const GLM_MEL = [
  [
    [76, 0, 79, 0, 84, 79, 76, 0], [74, 0, 79, 0, 83, 0, 79, 74], [72, 0, 76, 0, 81, 79, 76, 0], [77, 76, 74, 0, 72, 0, 74, 0],
    [79, 0, 79, 81, 79, 0, 76, 0], [77, 0, 81, 0, 84, 0, 81, 77], [79, 81, 83, 0, 86, 0, 83, 0], [84, 0, 79, 0, 76, 0, 72, 0],
  ],
  [
    [72, 74, 76, 0, 79, 0, 76, 0], [79, 0, 74, 0, 71, 74, 79, 0], [81, 0, 76, 0, 72, 76, 81, 0], [77, 0, 81, 0, 79, 77, 76, 74],
    [76, 0, 72, 0, 79, 0, 84, 0], [81, 0, 77, 0, 84, 0, 81, 0], [83, 0, 79, 0, 74, 77, 83, 86], [84, 0, 0, 79, 84, 0, 0, 0],
  ],
];
function glMusicTick() {
  if (!AC || !musicOn) return;
  const s = glSkyNow(),
    run = GL.started && !GL.over,
    st = run ? Math.max(0.17, 0.23 - 0.00015 * GL.fl) : 0.24;
  for (; nextNote < AC.currentTime + 0.3;) {
    const c = nextNote,
      o = step % 8,
      bar = Math.floor(step / 8) % 8,
      ch = GLM_CH[bar],
      m = GLM_MEL[Math.floor(step / 64) % 2][bar][o];
    if (!musOff) {
      // bas: pryma na „raz”, kwinta na „trzy”; akord „pa” na słabe części
      (o === 0 || o === 4) && noteAt(glMf(ch[0] - 12 + (o === 4 ? 7 : 0)), c, 0.32, 0.075, "triangle", 0, musBus, 0.006);
      (o === 2 || o === 6) && ch.forEach((n) => noteAt(glMf(n + 12), c, 0.14, 0.014, "square", 0, musBus, 0.004));
      // melodia – pizzicato
      if (m) {
        (noteAt(glMf(m), c, 0.24, 0.045, "triangle", 0, musBus, 0.004), noteAt(glMf(m + 12), c, 0.12, 0.01, "sine", 0, musBus, 0.004));
        // dzwoneczki w dzień
        s.sun > 0.3 && o % 2 === 1 && noteAt(glMf(m + 24), c, 0.4, 0.012 * s.sun, "sine", 0, musBus, 0.003);
      }
      // błysk przy combo: arpeggio akordu w górze
      GL.combo >= 3 && run && noteAt(glMf(ch[o % 3] + 36), c + st / 2, 0.15, 0.01, "sine", 0, musBus, 0.003);
      // perkusja tylko w trakcie biegu
      if (run) {
        (o === 0 || o === 4) && noteAt(150, c, 0.12, 0.09, "sine", 45, musBus, 0.003);
        (o === 2 || o === 6) && noiseHit(c, 0.09, 1800, 0.035, musBus);
        noiseHit(c + st / 2, 0.03, 7000, o % 2 ? 0.012 : 0.007, musBus, "highpass");
      }
    }
    ((nextNote += st), step++);
  }
}
function glAmbTick() {
  const t = AC.currentTime,
    s = glSkyNow();
  (fallG.gain.setTargetAtTime(0, t, 0.3), windG && windG.gain.setTargetAtTime(0, t, 0.3));
  if (ambOff || menuOpen) return;
  // świerszcze nocą, ptaki o poranku
  if (Math.random() < 0.012 * (1 - s.sun))
    for (let k = 0; k < 3; k++) noteAt(4300 + 200 * Math.random(), t + 0.07 * k, 0.04, 0.006, "sine", 0, ambBus, 0.003);
  Math.random() < 0.006 * s.sun && (noteAt(2200, t, 0.12, 0.012, "sine", 3300, ambBus, 0.01), noteAt(2600, t + 0.16, 0.1, 0.01, "sine", 3600, ambBus, 0.01));
}
