// 63_kosmos_hud_dzwiek.js — Kosmiczna orbita (BI=5): HUD (bramy, ser, pył, serca, combo, banery, ostrzeżenia o kometach),
// ekran końca (kmEnd), główna funkcja drawKM, dźwięki kmSfx, muzyka kmMusicTick (synthwave „Orbita”: arpeggio, bas ósemkami,
// pad, bęben; melodia od 5. bramy, nowa tonacja co sektor KMM_KEYS, combo ≥3 – otwarte talerze), otoczenie kmAmbTick
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).

// ---------- główne rysowanie ----------
function drawKM() {
  const p = kmPal(KM.gf);
  kmBack(p);
  kmWarpDraw();
  (ctx.save(), ctx.translate(-KM.cam, 0), kmDrawWorld(), ctx.restore());
  kmBossDraw();
  kmClouds(p);
  kmEvFx();
  KM.flash > 0 && ((ctx.fillStyle = `rgba(255,90,110,${0.5 * KM.flash})`), ctx.fillRect(0, 0, VW, VH));
  drawFtx();
  kmHud(p);
  KM.over || kmVendUI();
  KM.over && kmEnd();
}

// ---------- HUD ----------
function kmRocketIco(x, y) {
  (ctx.save(), ctx.translate(x, y), ctx.rotate(0.6));
  ((ctx.fillStyle = "#FF8A5A"), ctx.beginPath(), ctx.moveTo(-4, 7), ctx.lineTo(0, 13), ctx.lineTo(4, 7), ctx.fill());
  ((ctx.fillStyle = "#FFFFFF"), ctx.beginPath(), ctx.moveTo(0, -11), ctx.quadraticCurveTo(7, -3, 5, 7), ctx.lineTo(-5, 7), ctx.quadraticCurveTo(-7, -3, 0, -11), ctx.fill());
  ((ctx.fillStyle = "#5AF0FF"), circ(0, -2, 2.6), (ctx.fillStyle = "#E0457A"), ctx.beginPath(), ctx.moveTo(-5, 3), ctx.lineTo(-9, 9), ctx.lineTo(-5, 7), ctx.fill(), ctx.beginPath(), ctx.moveTo(5, 3), ctx.lineTo(9, 9), ctx.lineTo(5, 7), ctx.fill());
  ctx.restore();
}
function kmHud(p) {
  if (menuOpen) return;
  const F = "Roboto,Helvetica,Arial,sans-serif",
    pill = "rgba(255,253,248,.92)",
    ink = "#2E2A5E";
  ((ctx.textBaseline = "middle"), (ctx.textAlign = "left"));
  ((ctx.fillStyle = pill), rr(10, 10, 112, 44, 22), ctx.fill(), (ctx.fillStyle = "#2E3A7A"), circ(32, 32, 15), kmRocketIco(32, 32));
  ((ctx.fillStyle = ink), (ctx.font = `800 22px ${F}`), ctx.fillText(KM.g, 54, 30), (ctx.font = `600 10px ${F}`), (ctx.fillStyle = "#6A6AA8"), ctx.fillText("bram", 55, 46));
  ((ctx.fillStyle = pill), rr(128, 10, 66, 30, 15), ctx.fill(), drawCheese(146, 25, 0.85), (ctx.fillStyle = ink), (ctx.font = `700 14px ${F}`), ctx.fillText(KM.ch, 160, 26));
  ((ctx.fillStyle = pill), rr(200, 10, 62, 30, 15), ctx.fill(), kmDust({ x: 215, f: 25 / VH, ph: 0 }), (ctx.fillStyle = ink), (ctx.font = `700 13px ${F}`), ctx.fillText(KM.dustN + "/" + KM_DUST_CH, 227, 26));
  for (let k = 0; k < KM_HEARTS; k++) glHeart(22 + 18 * k, 68, k < KM.hearts);
  KM.m.shield && ((ctx.strokeStyle = "#9FE3F7"), (ctx.lineWidth = 2), ctx.beginPath(), ctx.arc(22 + 18 * KM_HEARTS, 68, 6, 0, 6.2832), ctx.stroke());
  ((ctx.fillStyle = "rgba(255,253,248,.8)"), (ctx.font = `700 11px ${F}`), ctx.fillText("🏆 " + Math.max(KMS.best, KM.g), 22 + 18 * KM_HEARTS + 12, 68));
  // pasek sektora: ile bram do następnego
  const u = (KM.g % KM_SECN) / KM_SECN;
  ((ctx.fillStyle = "rgba(255,255,255,.18)"), rr(10, 82, 112, 5, 2.5), ctx.fill(), (ctx.fillStyle = p.glow), rr(10, 82, Math.max(5, 112 * u), 5, 2.5), ctx.fill());
  ((ctx.fillStyle = "rgba(255,253,248,.7)"), (ctx.font = `600 10px ${F}`), ctx.fillText(KM_SECT[KM.sec].ico + " " + KM_SECT[KM.sec].n, 10, 97));
  // zakupy ze sklepiku: magnes (do następnego przystanku), długa orbita (do końca lotu)
  let ix = 20;
  for (const [on, it] of [[KM.mag, "mag"], [KM.orbX, "orb"]]) on && ((ctx.fillStyle = "rgba(255,253,248,.85)"), circ(ix, 116, 11), kmBuyIco(it, ix, 116, 0.9), (ix += 26));
  // combo
  if (KM.combo >= 2) {
    const pul = CALM ? 1 : 1 + 0.06 * Math.sin(10 * T);
    (ctx.save(), ctx.translate(VW / 2, 122), ctx.scale(pul, pul), (ctx.fillStyle = "rgba(46,58,122,.92)"), rr(-62, -15, 124, 30, 15), ctx.fill());
    ((ctx.fillStyle = "#FFE27A"), (ctx.textAlign = "center"), (ctx.font = `800 14px ${F}`), ctx.fillText(`COMBO ×${KM.combo}`, 0, -2));
    ((ctx.fillStyle = "rgba(255,255,255,.3)"), rr(-46, 7, 92, 4, 2), ctx.fill(), (ctx.fillStyle = "#FFFFFF"), rr(-46, 7, 92 * Math.max(0, KM.comboT / 3.5), 4, 2), ctx.fill(), ctx.restore(), (ctx.textAlign = "left"));
  }
  // baner sektora / wydarzenia / czapki
  if (KM.banner) {
    const b = KM.banner,
      a = Math.min(1, 3 * b.t, (3 - b.t) / 0.6);
    ((ctx.globalAlpha = Math.max(0, a)), (ctx.textAlign = "center"), (ctx.font = `800 17px ${F}`));
    const w = Math.max(190, ctx.measureText(b.s).width + 44),
      y = 0.3 * VH;
    ((ctx.fillStyle = "rgba(20,24,70,.9)"), rr(VW / 2 - w / 2, y - 26, w, 52, 18), ctx.fill(), (ctx.fillStyle = "#FFFDF8"), ctx.fillText(b.s, VW / 2, y - 5));
    ((ctx.font = `600 11px ${F}`), (ctx.fillStyle = "#BFD0FF"), ctx.fillText(b.sub || "", VW / 2, y + 14), (ctx.textAlign = "left"), (ctx.globalAlpha = 1));
  }
  // ostrzeżenia o kometach przy prawej krawędzi
  for (const w of KM.warns) {
    const y = w.f * VH,
      a = CALM ? 1 : Math.sin(20 * w.t) > 0 ? 1 : 0.5;
    ((ctx.globalAlpha = a), (ctx.fillStyle = "#E0457A"), ctx.beginPath(), ctx.moveTo(VW - 6, y - 12), ctx.lineTo(VW - 6, y + 12), ctx.lineTo(VW - 26, y), ctx.fill());
    ((ctx.fillStyle = "#FFFFFF"), (ctx.font = `900 12px ${F}`), (ctx.textAlign = "center"), ctx.fillText("!", VW - 12, y + 1), (ctx.textAlign = "left"), (ctx.globalAlpha = 1));
  }
  // podpowiedź na starcie
  if (!KM.over && (!KM.started || KM.rt < 5)) {
    ((ctx.globalAlpha = KM.started ? Math.min(1, (5 - KM.rt) / 1.5) : 1), (ctx.textAlign = "center"));
    const y = VH - 92,
      s1 = isTouch ? "Dotknij – podskok w górę" : "Spacja / ↑ – podskok w górę",
      s2 = isTouch ? "Przytrzymaj przy planecie – orbita, puść – proca!" : "Przytrzymaj przy planecie – orbita, puść – proca!";
    ((ctx.fillStyle = "rgba(20,24,70,.82)"), rr(VW / 2 - 170, y - 22, 340, 44, 16), ctx.fill(), (ctx.fillStyle = "#fff"), (ctx.font = `700 12px ${F}`), ctx.fillText(s1, VW / 2, y - 8));
    ((ctx.font = `600 11px ${F}`), (ctx.fillStyle = "#BFD0FF"), ctx.fillText(s2, VW / 2, y + 9), (ctx.textAlign = "left"), (ctx.globalAlpha = 1));
    if (!KM.started) {
      const bl = CALM ? 1 : 0.6 + 0.4 * Math.sin(5 * T);
      ((ctx.globalAlpha = bl), (ctx.fillStyle = "#FFE27A"), (ctx.font = `800 16px ${F}`), (ctx.textAlign = "center"), ctx.fillText(isTouch ? "Dotknij, żeby lecieć!" : "Spacja – start!", VW / 2, 0.62 * VH), (ctx.textAlign = "left"), (ctx.globalAlpha = 1));
    }
  }
  drawTipOnly();
}

// ---------- ekran końca ----------
function kmEnd() {
  const F = "Roboto,Helvetica,Arial,sans-serif",
    a = Math.min(1, (KM.overT - 0.7) / 0.4);
  if (a <= 0) return;
  ((ctx.globalAlpha = a), (ctx.fillStyle = "rgba(8,10,40,.6)"), ctx.fillRect(0, 0, VW, VH));
  const cx = VW / 2,
    cw = Math.min(310, VW - 30),
    ch = 330 + (KM.hats.length ? 22 : 0),
    y = Math.max(20, VH / 2 - ch / 2),
    ink = "#2E2A5E";
  ((ctx.fillStyle = "rgba(255,253,248,.97)"), rr(cx - cw / 2, y, cw, ch, 24), ctx.fill());
  ((ctx.fillStyle = BD.rib), rr(cx - 100, y - 16, 200, 36, 12), ctx.fill(), (ctx.fillStyle = "#FFFFFF"), (ctx.textAlign = "center"), (ctx.textBaseline = "middle"), (ctx.font = `800 16px ${F}`), ctx.fillText("Koniec lotu", cx, y + 2));
  ((ctx.fillStyle = ink), (ctx.font = `900 46px ${F}`), ctx.fillText(KM.g, cx, y + 62), (ctx.font = `600 13px ${F}`), (ctx.fillStyle = "#6A6AA8"), ctx.fillText("bram · " + KM_SECT[KM.sec].n, cx, y + 92));
  const nb = KM.newBest || (KM.g >= KMS.best && KM.g > 0 && 1 === KMS.runs);
  nb
    ? ((ctx.fillStyle = "#F2A93B"), (ctx.font = `800 15px ${F}`), ctx.fillText("★ Nowy rekord! ★", cx, y + 116))
    : ((ctx.fillStyle = "#4A4A8E"), (ctx.font = `700 13px ${F}`), ctx.fillText("🏆 Rekord: " + KMS.best + (KMS.best > KM.g ? "  ·  brakło " + (KMS.best - KM.g) : ""), cx, y + 116));
  // kafelki statystyk
  const st = [
      ["⏱️", Math.round(KM.rt) + " s", "czas"],
      ["🔗", KM.bestCombo, "combo"],
      ["🎯", KM.perf, "idealne"],
      ["🪐", KM.slings, "proce"],
      ["✨", KM.grazes, "o włos"],
      ["⭐", KM.dustAll, "gwiazdki"],
    ],
    tw = (cw - 40) / st.length;
  st.forEach(([i, v, l], k) => {
    const x = cx - cw / 2 + 20 + k * tw;
    ((ctx.fillStyle = "#EEF0FA"), rr(x + 2, y + 134, tw - 4, 56, 12), ctx.fill());
    ((ctx.font = `600 14px ${F}`), ctx.fillText(i, x + tw / 2, y + 148), (ctx.fillStyle = ink), (ctx.font = `800 14px ${F}`), ctx.fillText(v, x + tw / 2, y + 166), (ctx.fillStyle = "#7A7AA8"), (ctx.font = `600 9px ${F}`), ctx.fillText(l, x + tw / 2, y + 181));
  });
  let yy = y + 204;
  KM.hats.length && ((ctx.fillStyle = "#C44D88"), (ctx.font = `800 13px ${F}`), ctx.fillText("🎩 Nowa czapka: " + KM.hats.map((h) => HD[h].n).join(", "), cx, yy + 6), (yy += 22));
  ((ctx.fillStyle = "#F7EFD9"), rr(cx - cw / 2 + 20, yy, cw - 40, 34, 17), ctx.fill(), (ctx.fillStyle = ink), (ctx.font = `700 13px ${F}`));
  ctx.fillText(`🎒 +${KM.ch} sera${KM.bonus ? ` (w tym premie +${KM.bonus})` : ""}${KM.spent ? ` · sklepik −${KM.spent}` : ""}`, cx, yy + 17);
  const bw = (cw - 52) / 2,
    by = y + ch - 70;
  KM.btns = [
    { x: cx - cw / 2 + 20, y: by, w: bw, h: 46, fn: kmRestart, s: "↻ Jeszcze raz", c: BD.acc },
    { x: cx + 6, y: by, w: bw, h: 46, fn: kmToMenu, s: "☰ Menu", c: "#8C9AC4" },
  ];
  for (const b of KM.btns)
    ((ctx.fillStyle = b.c), rr(b.x, b.y, b.w, b.h, 23), ctx.fill(), (ctx.fillStyle = "#FFFFFF"), (ctx.font = `800 14px ${F}`), ctx.fillText(b.s, b.x + b.w / 2, b.y + b.h / 2 + 1));
  ((ctx.fillStyle = "rgba(255,255,255,.75)"), (ctx.font = `600 11px ${F}`), ctx.fillText(isTouch ? "" : "Enter – jeszcze raz · Esc – menu", cx, y + ch + 18));
  ((ctx.textAlign = "left"), (ctx.globalAlpha = 1));
}

// ---------- dźwięki ----------
const KMsfxT = {};
function kmSfx(t, v) {
  if (!AC || sfxOff) return;
  const l = AC.currentTime;
  if (KMsfxT[t] && l - KMsfxT[t] < 0.05) return;
  KMsfxT[t] = l;
  const n = (f, d, g, ty, f2, dl) => noteAt(f, l + (dl || 0), d, g, ty, f2);
  switch (t) {
    case "thrust": // krótki syk plecaka
      (noiseHit(l, 0.16, 900, 0.05, sfxBus, "bandpass"), n(140, 0.14, 0.04, "sine", 90));
      break;
    case "latch": // zaczepienie liny: szklane „dzyń” w górę
      (n(660, 0.18, 0.04, "triangle", 1320), n(1980, 0.25, 0.012, "sine", 0, 0.06));
      break;
    case "sling": // proca: narastający świst
      (noiseHit(l, 0.35, 1800, 0.05, sfxBus, "bandpass"), n(300, 0.35, 0.04, "sawtooth", 1400), n(1600, 0.2, 0.015, "sine", 2400, 0.15));
      break;
    case "combo":
      n(587 * Math.pow(2, Math.min(15, v || 0) / 12), 0.16, 0.04, "triangle", 0);
      n(1174 * Math.pow(2, Math.min(15, v || 0) / 12), 0.12, 0.012, "sine", 0, 0.04);
      break;
    case "cheese2":
      [523, 659, 784, 1046].forEach((f, k) => n(f, 0.2, 0.05, "triangle", 0, 0.06 * k));
      break;
    case "pass": // cichy „tik” radaru przy bramie
      n(1760, 0.05, 0.012, "sine", 0);
      break;
    case "ten":
      (n(1568, 0.4, 0.035, "sine", 0), n(2093, 0.5, 0.025, "sine", 0, 0.08));
      break;
    case "sector":
      [392, 494, 587, 784].forEach((f, k) => (n(f, 0.5, 0.04, "sawtooth", 0, 0.1 * k), n(2 * f, 0.3, 0.012, "sine", 0, 0.1 * k)));
      break;
    case "record":
      [659, 784, 988, 1318, 1568].forEach((f, k) => (n(f, 0.3, 0.05, "triangle", 0, 0.08 * k), n(2 * f, 0.2, 0.012, "sine", 0, 0.08 * k)));
      break;
    case "over":
      [784, 659, 523, 392].forEach((f, k) => n(f, 0.35, 0.05, "triangle", 0.97 * f, 0.16 * k));
      break;
    case "start":
      [440, 554, 659, 880].forEach((f, k) => (n(f, 0.2, 0.04, "sawtooth", 0, 0.07 * k), n(f / 2, 0.2, 0.03, "sine", 0, 0.07 * k)));
      break;
    case "dust":
      n(1318 * Math.pow(2, ((v || 0) % 10) / 12), 0.1, 0.022, "sine", 0);
      break;
    case "laser": // brzęczenie włączanej wiązki
      (n(220, 0.25, 0.025, "sawtooth", 240), n(880, 0.2, 0.01, "square", 860));
      break;
    case "comet":
      (n(1200, 0.08, 0.03, "square", 0), n(900, 0.08, 0.03, "square", 0, 0.12));
      break;
    case "portal":
      (n(400, 0.4, 0.04, "sine", 1600), n(1600, 0.4, 0.03, "sine", 400, 0.05), noiseHit(l, 0.3, 2400, 0.03, sfxBus, "bandpass"));
      break;
    case "heart":
      [784, 988, 1175].forEach((f, k) => n(f, 0.25, 0.045, "triangle", 0, 0.07 * k));
      break;
    case "shieldOn":
      (n(523, 0.4, 0.035, "sine", 1046), n(1568, 0.3, 0.015, "sine", 0, 0.1));
      break;
    case "shield":
      ([2093, 2794, 3520].forEach((f, k) => n(f, 0.25, 0.022, "sine", f * 0.9, 0.025 * k)), noiseHit(l, 0.12, 4500, 0.04, sfxBus, "highpass"));
      break;
    case "hurt":
      (n(520, 0.18, 0.08, "square", 200), noiseHit(l, 0.18, 700, 0.06));
      break;
    case "ev":
      ([294, 349, 440].forEach((f, k) => n(f, 0.8, 0.03, "sawtooth", f * 1.02, 0.06 * k)), n(1760, 0.4, 0.01, "sine", 0, 0.3));
      break;
    case "flip": // wejście w odwróconą grawitację: ton w dół i w górę
      (n(880, 0.25, 0.03, "sine", 440), n(440, 0.3, 0.025, "sine", 990, 0.18));
      break;
    case "cat": // miauknięcie Kosmicznego Kota
      (n(520, 0.5, 0.05, "sawtooth", 760), n(760, 0.45, 0.04, "triangle", 430, 0.35), noiseHit(l, 0.2, 900, 0.03, sfxBus, "bandpass"));
      break;
    case "swipe": // świst łapy
      (noiseHit(l, 0.28, 1300, 0.07, sfxBus, "bandpass"), n(300, 0.25, 0.03, "sawtooth", 120));
      break;
    case "dock": // przystanek: dwutonowy sygnał stacji
      (n(988, 0.18, 0.035, "sine", 0), n(1318, 0.3, 0.03, "sine", 0, 0.16));
      break;
    case "buy":
      [784, 1046, 1318].forEach((f, k) => n(f, 0.18, 0.045, "triangle", 0, 0.06 * k));
      break;
    case "nope":
      n(240, 0.18, 0.05, "square", 180);
      break;
    case "perfect": // idealna proca: błyszczący arpeggio w górę
      [784, 988, 1175, 1568, 1976].forEach((f, k) => (n(f, 0.22, 0.04, "triangle", 0, 0.05 * k), n(2 * f, 0.15, 0.01, "sine", 0, 0.05 * k)));
      break;
    case "whale": // daleka pieśń wieloryba
      if (!ambOff) (noteAt(220, l, 2.2, 0.012, "sine", 330, ambBus, 0.6), noteAt(330, l + 1.6, 2.4, 0.01, "sine", 196, ambBus, 0.6));
      break;
  }
}

// ---------- muzyka: synthwave „Orbita” ----------
// 16 kroków (szesnastki) na takt, akordy Am – F – C – G. Arpeggio z dźwięków akordu (piła przez filtr), bas ósemkami
// z oktawą, cichy pad na raz, bęben: stopa na 1 i 3 (od sektora 3. co ćwierćnutę), werbel na 2 i 4, hi-hat ósemkami.
// Melodia (prostokąt z vibrato) od 5. bramy. Co sektor inna tonacja (KMM_KEYS), tempo rośnie z bramami.
// Przed startem tylko pad i miękkie arpeggio.
const KMM = {
  ch: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]],
  root: [45, 41, 48, 43],
  arp: [0, 1, 2, 3, 2, 1, 0, 1, 0, 1, 2, 3, 4, 3, 2, 1],
  mel: [
    [[0, 76, 3], [3, 74, 1], [4, 72, 2], [6, 74, 2], [8, 76, 4], [12, 79, 4]],
    [[0, 77, 4], [4, 76, 2], [6, 72, 2], [8, 74, 6], [14, 72, 2]],
    [[0, 72, 3], [3, 74, 1], [4, 76, 2], [6, 79, 2], [8, 84, 4], [12, 83, 2], [14, 79, 2]],
    [[0, 81, 6], [6, 79, 2], [8, 74, 4], [12, 71, 4]],
  ],
};
const KMM_KEYS = [0, 3, -2, 5, -4, 1];
// Głośność całej muzyki Księżyca – bez tego była ~2× cichsza od innych biomów i na głośniku telefonu prawie jej nie było.
const KMM_V = 2.3;
let kmmTr = 0;
function kmMusicTick() {
  if (!AC || !musicOn) return;
  const run = KM.started && !KM.over,
    s16 = run ? Math.max(0.118, 0.134 - 0.00008 * KM.g) * (KM.boss ? 0.9 : 1) : 0.15,
    sec = KM.sec,
    cb = run ? KM.combo : 0;
  for (; nextNote < AC.currentTime + 0.3;) {
    const c = nextNote,
      o = step % 16,
      bar = Math.floor(step / 16) % 4;
    o === 0 && bar === 0 && (kmmTr = run ? KMM_KEYS[sec % KMM_KEYS.length] - (KM.boss ? 1 : 0) : 0);
    const k = Math.pow(2, kmmTr / 12),
      fq = (m) => mF(m) * k,
      ch = KMM.ch[bar],
      tones = [ch[0], ch[1], ch[2], ch[0] + 12, ch[1] + 12];
    if (!musOff) {
      // pad na raz
      o === 0 && ch.forEach((m) => noteAt(fq(m), c, s16 * 15, (run ? 0.007 : 0.009) * KMM_V, "triangle", 0, musBus, 0.25));
      if (!run) {
        o % 2 === 0 && noteAt(fq(tones[KMM.arp[o]] + 12), c, 0.4, 0.012 * KMM_V, "sine", 0, musBus, 0.004);
        o === 0 && noteAt(fq(KMM.root[bar]), c, s16 * 14, 0.03 * KMM_V, "sine", 0, musBus, 0.05);
      } else {
        // arpeggio
        mPluck(fq(tones[KMM.arp[o]] + 12), c, s16 * 1.6, 0.011 * KMM_V, "sawtooth", 1500 + 300 * Math.sin(step / 24), 2);
        // bas ósemkami z oktawą
        o % 2 === 0 && mBass(fq(KMM.root[bar] + (o % 4 === 2 ? 12 : 0)), c, s16 * 1.7, 0.026 * KMM_V, 520);
        // perkusja
        const four = sec >= 2 || KM.g >= 2 * KM_SECN || KM.boss;
        (o === 0 || o === 8 || (four && (o === 4 || o === 12))) && mKick(c, 0.11 * KMM_V);
        (o === 4 || o === 12) && (mSnare(c, 0.03 * KMM_V), noiseHit(c + 0.03, 0.22, 1400, 0.012 * KMM_V, musBus));
        o % 2 === 0 && mHat(c, (o % 4 === 2 ? 0.008 : 0.004) * KMM_V, cb >= 3 && o === 14);
        // melodia
        KM.g >= 5 && mPhrase(KMM.mel[bar], o, (f, tt, d) => mLead(f * k, tt, d, 0.02 * KMM_V, "square", 1700), c, s16);
        // combo ≥6: iskierki dwie oktawy wyżej
        cb >= 6 && o % 4 === 1 && noteAt(fq(tones[o % 3] + 24), c, 0.1, 0.007 * KMM_V, "sine", 0, musBus, 0.002);
        // orbita: wysoki, długi ton nad akordem
        KM.orb && o === 0 && noteAt(fq(ch[2] + 24), c, s16 * 8, 0.008 * KMM_V, "sine", fq(ch[2] + 26), musBus, 0.1);
      }
    }
    ((nextNote += s16), step++);
  }
}
function kmAmbTick() {
  const t = AC.currentTime;
  (fallG.gain.setTargetAtTime(0, t, 0.3), windG && windG.gain.setTargetAtTime(0, t, 0.3));
  if (ambOff || menuOpen) return;
  // ciche sygnały radiowe z dalekich stacji
  Math.random() < 0.004 && [0, 0.09, 0.18].forEach((d) => noteAt(2400 + 400 * Math.random(), t + d, 0.04, 0.004, "sine", 0, ambBus, 0.002));
}
