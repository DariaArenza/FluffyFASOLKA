// 07_dzwieki_muzyka.js — dźwięki (sfx), muzyka obu biomów, tło dźwiękowe, wibracje
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
let AC = null,
  master = null,
  masterC = null,
  sfxBus = null,
  musBus = null,
  ambBus = null,
  musicOn = !1,
  nextNote = 0,
  step = 0,
  sfxOff = !1,
  musOff = !1,
  ambOff = !1;
// Głośność kanałów (muzyka była za cicho). Kompresor w startAudio pilnuje, żeby nie trzeszczało.
const SFX_VOL = 1.8,
  MUS_VOL = 2.6,
  AMB_VOL = 1.6;
// Suwaki głośności w Ustawieniach (0–1, mnożą SFX_VOL/MUS_VOL/AMB_VOL), zapis fasolka_vol_<kanał>
const VOLS = { sfx: 1, mus: 1, amb: 1 };
try {
  for (const k in VOLS) {
    const v = parseFloat(localStorage.getItem("fasolka_vol_" + k));
    isNaN(v) || (VOLS[k] = Math.max(0, Math.min(1, v)));
  }
} catch (t) {}
function setVol(t, v) {
  VOLS[t] = Math.max(0, Math.min(1, v));
  try {
    localStorage.setItem("fasolka_vol_" + t, String(VOLS[t]));
  } catch (e) {}
  applyBuses();
}
try {
  ((sfxOff = "0" === localStorage.getItem("fasolka_sfx")),
    (musOff = "0" === localStorage.getItem("fasolka_mus")),
    (ambOff = "0" === localStorage.getItem("fasolka_amb")));
} catch (t) {}
function applyBuses() {
  if (!AC) return;
  const t = AC.currentTime;
  (sfxBus.gain.setTargetAtTime(sfxOff ? 0 : SFX_VOL * VOLS.sfx, t, 0.05),
    musBus.gain.setTargetAtTime(musOff ? 0 : MUS_VOL * VOLS.mus, t, 0.08),
    ambBus.gain.setTargetAtTime(ambOff ? 0 : AMB_VOL * VOLS.amb, t, 0.08));
}
// iPhone z włączonym wyciszeniem (przełącznik z boku) uciszał całą grę; „playback” gra mimo to, tak jak filmy. Inne przeglądarki tego nie mają
function startAudio() {
  try {
    if (!AC && navigator.audioSession) navigator.audioSession.type = "playback";
  } catch (t) {}
  if (!AC)
    try {
      ((AC = new (window.AudioContext || window.webkitAudioContext)()),
        (master = AC.createGain()),
        (master.gain.value = 1),
        (masterC = AC.createDynamicsCompressor()),
        masterC.threshold.setValueAtTime(-12, 0),
        masterC.knee.setValueAtTime(10, 0),
        masterC.ratio.setValueAtTime(6, 0),
        masterC.attack.setValueAtTime(0.004, 0),
        masterC.release.setValueAtTime(0.2, 0),
        master.connect(masterC),
        masterC.connect(AC.destination),
        (sfxBus = AC.createGain()),
        (musBus = AC.createGain()),
        (ambBus = AC.createGain()),
        [sfxBus, musBus, ambBus].forEach((t) => t.connect(master)));
    } catch (t) {
      return;
    }
  (audioWake(),
    musicOn || ((musicOn = !0), (nextNote = AC.currentTime + 0.2), startAmbient(), applyBuses()));
}
// Wznawia dźwięk po powrocie do gry (karta/aplikacja w tle): przeglądarka wstrzymuje AudioContext
// („suspended”, a na iPhonie „interrupted”). Muzyka rusza od teraz, bez nadrabiania zaległych nut.
function audioWake() {
  if (!AC) return;
  const sync = () => (nextNote = Math.max(nextNote, AC.currentTime + 0.1));
  if ("running" !== AC.state) {
    try {
      const pr = AC.resume();
      pr && pr.then && pr.then(sync, () => {});
    } catch (t) {}
  }
  sync();
}
// W tle wyciszamy dźwięk, po powrocie wznawiamy (i przy pierwszym dotknięciu/klawiszu, gdyby przeglądarka czekała na gest)
document.addEventListener("visibilitychange", () => {
  if (!AC) return;
  if (document.hidden) {
    try {
      AC.suspend();
    } catch (t) {}
  } else audioWake();
});
addEventListener("pageshow", audioWake);
addEventListener("focus", audioWake);
addEventListener("pointerdown", audioWake, true);
addEventListener("touchend", audioWake, true); // na iPhonie dźwięk odblokowuje dopiero puszczenie palca
addEventListener("keydown", audioWake, true);
function noteAt(t, l, e, c, o, i, a, r) {
  if (!AC) return;
  const x = AC.createOscillator(),
    n = AC.createGain();
  n.gain.value = 0; // bez tego pierwsza próbka szła z pełną głośnością (trzask)
  ((x.type = o || "sine"),
    x.frequency.setValueAtTime(t, l),
    i && x.frequency.exponentialRampToValueAtTime(i, l + e),
    n.gain.setValueAtTime(1e-4, l),
    n.gain.exponentialRampToValueAtTime(c, l + (r || 0.012)),
    n.gain.exponentialRampToValueAtTime(1e-4, l + e),
    x.connect(n),
    n.connect(a || sfxBus),
    x.start(l),
    x.stop(l + e + 0.05));
}
let fallG = null,
  windG = null,
  windF = null,
  noiseW = null;
function startAmbient() {
  try {
    const t = AC.sampleRate,
      l = AC.createBuffer(1, 2 * t, t),
      e = l.getChannelData(0);
    let c = 0;
    for (let t = 0; t < e.length; t++) ((c = (c + 0.02 * (2 * Math.random() - 1)) / 1.02), (e[t] = 3.5 * c));
    noiseW = AC.createBuffer(1, 2 * t, t);
    const o = noiseW.getChannelData(0);
    for (let t = 0; t < o.length; t++) o[t] = 2 * Math.random() - 1;
    const i = AC.createBufferSource();
    ((i.buffer = l), (i.loop = !0));
    const a = AC.createBiquadFilter();
    ((a.type = "lowpass"),
      (a.frequency.value = 1100),
      (fallG = AC.createGain()),
      (fallG.gain.value = 0),
      i.connect(a),
      a.connect(fallG),
      fallG.connect(ambBus),
      i.start());
    const r = AC.createBufferSource();
    ((r.buffer = noiseW),
      (r.loop = !0),
      (windF = AC.createBiquadFilter()),
      (windF.type = "bandpass"),
      (windF.frequency.value = 600),
      (windF.Q.value = 0.9),
      (windG = AC.createGain()),
      (windG.gain.value = 0),
      r.connect(windF),
      windF.connect(windG),
      windG.connect(ambBus),
      r.start());
  } catch (t) {}
}
function ambientTick() {
  if (!AC || !fallG) return;
  if (2 === BI) return void tdAmbTick();
  if (3 === BI) return void glAmbTick();
  if (4 === BI) return void kwAmbTick();
  if (5 === BI) return void kmAmbTick();
  const t = AC.currentTime,
    l = camY + VH / 2;
  let e = 0;
  for (const t of sideFalls) {
    const c = l < t.y ? t.y - l : l > t.y + t.h ? l - (t.y + t.h) : 0;
    e += Math.max(0, 1 - c / 380);
  }
  fallG.gain.setTargetAtTime(0.11 * Math.min(1, e) * (menuOpen ? 0.5 : 1), t, 0.3);
  let c = 0;
  if (!menuOpen)
    for (const t of winds) {
      const l = windState(t);
      P.y < t.y0 + 120 && P.y > t.y1 - 120 && (c = Math.max(c, 2 === l ? 1 : 1 === l ? 0.3 : 0));
    }
  (windG.gain.setTargetAtTime(0.09 * c, t, 0.15),
    windF.frequency.setTargetAtTime(480 + 520 * c + 120 * Math.sin(3 * T), t, 0.2));
}
function noiseHit(t, l, e, c, o, i) {
  if (!noiseW) return;
  const a = AC.createBufferSource();
  a.buffer = noiseW;
  const r = AC.createBiquadFilter();
  ((r.type = i || "bandpass"), (r.frequency.value = e), (r.Q.value = 1.2));
  const x = AC.createGain();
  x.gain.value = 0; // start od ciszy – inaczej szum dawał jedną próbkę na pełnej głośności (trzask „pyk”)
  (x.gain.setValueAtTime(c, t),
    x.gain.exponentialRampToValueAtTime(1e-4, t + l),
    a.connect(r),
    r.connect(x),
    x.connect(o || sfxBus),
    a.start(t, Math.random()),
    a.stop(t + l + 0.02));
}
function sfx(t) {
  if (!AC || sfxOff) return;
  const l = AC.currentTime;
  "jump" === t
    ? noteAt(420, l, 0.14, 0.1, "triangle", 720)
    : "land" === t
      ? noteAt(150, l, 0.09, 0.12, "sine", 90)
      : "cheese" === t
        ? (noteAt(880, l, 0.1, 0.08, "triangle"), noteAt(1320, l + 0.07, 0.14, 0.08, "triangle"))
        : "crystal" === t
          ? [660, 880, 1100, 1320].forEach((t, e) => noteAt(t, l + 0.06 * e, 0.25, 0.07, "sine"))
          : "bounce" === t
            ? noteAt(220, l, 0.28, 0.13, "sine", 700)
            : "hog" === t
              ? (noteAt(1300, l, 0.09, 0.05, "square", 1800),
                noteAt(1500, l + 0.1, 0.09, 0.04, "square", 2e3))
              : "crack" === t
                ? (noiseHit(l, 0.14, 2400, 0.12),
                  noiseHit(l + 0.05, 0.2, 900, 0.08),
                  noteAt(320, l, 0.25, 0.05, "triangle", 140))
                : "die" === t
                  ? noteAt(520, l, 0.4, 0.1, "triangle", 150)
                  : "win" === t &&
                    [523, 659, 784, 1046, 1318].forEach((t, e) =>
                      noteAt(t, l + 0.12 * e, 0.5, 0.08, "triangle"),
                    );
}
const N = {
    G3: 196,
    A3: 220,
    B3: 246.94,
    C4: 261.63,
    D4: 293.66,
    E4: 329.63,
    G4: 392,
    A4: 440,
    B4: 493.88,
    C5: 523.25,
    D5: 587.33,
    E5: 659.25,
    Fs5: 739.99,
    G5: 783.99,
    _: 0,
  },
  CHORDS = [
    [N.G4, N.B4, N.D5],
    [N.D4, 369.99, N.A4],
    [N.E4, N.G4, N.B4],
    [N.C4, N.E4, N.G4],
  ],
  ROOT = [N.G3, 146.83, 164.81, 130.81],
  MEL = [
    [
      [N.D5, N.B4, N.G4, N.B4, N.D5, N.E5, N.D5, 0],
      [N.Fs5, N.E5, N.D5, N.A4, N.D5, N.E5, N.Fs5, 0],
      [N.G5, N.E5, N.B4, N.E5, N.G5, N.Fs5, N.E5, N.D5],
      [N.E5, N.C5, N.G4, N.C5, N.E5, N.D5, N.C5, N.B4],
    ],
    [
      [N.G4, N.B4, N.D5, N.G5, N.D5, N.B4, N.D5, N.E5],
      [N.D5, N.A4, N.D5, N.Fs5, N.E5, N.D5, N.A4, 0],
      [N.E5, N.G5, N.E5, N.B4, N.G4, N.B4, N.E5, N.G5],
      [N.G5, N.E5, N.C5, N.E5, N.D5, 0, N.B4, N.A4],
    ],
  ];
let STEP = 0.27;
function flute(t, l, e, c) {
  if (!AC) return;
  const o = AC.createOscillator(),
    i = AC.createGain(),
    a = AC.createOscillator(),
    r = AC.createGain();
  i.gain.value = 0;
  ((o.type = "sine"),
    o.frequency.setValueAtTime(0.97 * t, l),
    o.frequency.exponentialRampToValueAtTime(t, l + 0.18),
    (a.frequency.value = 5.2),
    r.gain.setValueAtTime(0, l),
    r.gain.linearRampToValueAtTime(0.014 * t, l + 0.5 * e),
    a.connect(r),
    r.connect(o.frequency),
    i.gain.setValueAtTime(1e-4, l),
    i.gain.exponentialRampToValueAtTime(c, l + 0.3),
    i.gain.setValueAtTime(c, l + 0.7 * e),
    i.gain.exponentialRampToValueAtTime(1e-4, l + e),
    o.connect(i),
    i.connect(musBus),
    o.start(l),
    a.start(l),
    o.stop(l + e + 0.05),
    a.stop(l + e + 0.05),
    noiseHit(l, 0.35, 1.5 * t, 0.018, musBus));
}
1 === BI &&
  ((STEP = 0.19),
  CHORDS.splice(
    0,
    4,
    [440, 523.25, 659.25],
    [349.23, 440, 523.25],
    [293.66, 349.23, 440],
    [329.63, 415.3, 493.88],
  ),
  ROOT.splice(0, 4, 110, 87.31, 146.83, 82.41),
  MEL.splice(
    0,
    2,
    [
      [659.25, 523.25, 440, 523.25, 659.25, 880, 659.25, 0],
      [698.46, 659.25, 523.25, 440, 523.25, 698.46, 659.25, 0],
      [587.33, 698.46, 880, 698.46, 587.33, 440, 587.33, 0],
      [659.25, 493.88, 415.3, 493.88, 659.25, 830.61, 659.25, 493.88],
    ],
    [
      [880, 659.25, 523.25, 659.25, 880, 987.77, 880, 0],
      [698.46, 523.25, 440, 523.25, 698.46, 880, 698.46, 0],
      [587.33, 440, 349.23, 440, 587.33, 698.46, 587.33, 0],
      [493.88, 659.25, 830.61, 659.25, 493.88, 415.3, 329.63, 0],
    ],
  ));
const KOTO = [
    [329.63, 493.88, 523.25, 659.25],
    [220, 329.63, 349.23, 440],
    [246.94, 329.63, 440, 493.88],
    [174.61, 261.63, 329.63, 349.23],
  ],
  KPAT = [0, 1, 2, 3, 2, 1, 2, 0],
  SHAKU = [659.25, 523.25, 493.88, 440, 493.88, 659.25, 698.46, 659.25, 587.33, 523.25, 493.88, 329.63],
  SKM = [
    [
      587.33, 0, 659.25, 783.99, 880, 0, 783.99, 659.25, 587.33, 0, 493.88, 587.33, 659.25, 0, 0, 0, 783.99,
      0, 880, 783.99, 659.25, 0, 587.33, 493.88, 440, 0, 493.88, 587.33, 587.33, 0, 0, 0,
    ],
    [
      880, 0, 987.77, 880, 783.99, 0, 659.25, 783.99, 880, 0, 783.99, 659.25, 587.33, 0, 659.25, 0, 493.88, 0,
      587.33, 659.25, 783.99, 0, 659.25, 587.33, 493.88, 0, 440, 493.88, 587.33, 0, 0, 0,
    ],
  ],
  SKB = [146.83, 196, 220, 164.81];
function sakuraStep(t, l) {
  if (musOff) return;
  const e = l % 8,
    c = Math.floor(l / 8) % 4,
    o = Math.floor(l / 32) % 2,
    i = l % 32,
    a = SKB[c],
    r = SKM[o][i];
  r &&
    (noteAt(1.02 * r, t, 0.42, 0.055, "triangle", r, musBus, 0.002),
    noteAt(2 * r, t, 0.12, 0.01, "sine", 0, musBus, 0.002));
  const x = [a, 1.5 * a, 2 * a, 1.5 * a][e % 4];
  (e % 2 == 0 && noteAt(1.02 * x, t, 0.5, 0.03, "triangle", x, musBus, 0.002),
    (3 !== e && 7 !== e) || noteAt(2 * a, t, 0.09, 0.018, "square", 0, musBus, 0.002),
    (0 !== e && 4 !== e) || noteAt(72, t, 0.35, 0.17, "sine", 38, musBus, 0.003),
    6 === e && c % 2 == 1 && noteAt(72, t, 0.25, 0.1, "sine", 40, musBus, 0.003),
    (2 !== e && 6 !== e) || noiseHit(t, 0.04, 4200, 0.03, musBus),
    0 === i && noteAt(1760, t, 1.2, 0.012, "sine", 0, musBus, 0.004),
    1 === o && 16 === i && flute(1174.66, t, 6 * STEP, 0.03));
}
const MBOX = [
  784, 0, 659, 0, 587, 659, 784, 0, 880, 0, 784, 659, 587, 0, 523, 0, 587, 0, 659, 784, 659, 0, 587, 0,
];
function musicTick() {
  if (2 === BI) return void tdMusicTick();
  if (3 === BI) return void glMusicTick();
  if (4 === BI) return void kwMusicTick();
  if (5 === BI) return void kmMusicTick();
  if (AC && musicOn)
    if (SL && "shop4" === SL.style)
      for (; nextNote < AC.currentTime + 0.3;) {
        const t = MBOX[step % MBOX.length];
        (!musOff &&
          t &&
          (noteAt(t, nextNote, 0.9, 0.05, "sine", 0, musBus, 0.003),
          noteAt(2 * t, nextNote, 0.35, 0.018, "triangle", 0, musBus, 0.002)),
          musOff || step % 8 != 0 || noteAt(196, nextNote, 1.4, 0.035, "sine", 0, musBus, 0.01),
          (nextNote += 0.26),
          step++);
      }
    else if (1 !== BI)
      for (; nextNote < AC.currentTime + 0.3;) {
        const t = nextNote,
          l = Math.floor(step / 8) % 4,
          e = step % 8,
          c = Math.floor(step / 32) % 2;
        if (!musOff) {
          const o = MEL[c][l][e];
          (o &&
            (1 === BI
              ? noteAt(1.03 * o, t, 0.6, 0.065, "triangle", o, musBus, 0.004)
              : noteAt(o, t, 0.42, 0.05, "triangle", 0, musBus, 0.008),
            noteAt(2 * o, t, 0.18, 0.008, "sine", 0, musBus, 0.005)),
            (0 !== e && 4 !== e) || noteAt(ROOT[l], t, 0.55, 0.075, "sine", 0, musBus, 0.01),
            6 === e && noteAt(1.5 * ROOT[l], t, 0.3, 0.05, "sine", 0, musBus, 0.01),
            0 === e && CHORDS[l].forEach((l) => noteAt(l, t, 8 * STEP, 0.014, "sine", 0, musBus, 0.25)),
            1 === BI
              ? ((0 !== e && 5 !== e) || noteAt(92, t, 0.45, 0.16, "sine", 46, musBus, 0.004),
                (3 !== e && 7 !== e) || noteAt(150, t, 0.16, 0.06, "sine", 80, musBus, 0.003),
                2 === e && noiseHit(t, 0.06, 3200, 0.02, musBus),
                0 === e &&
                  step % 32 == 16 &&
                  noteAt(4 * ROOT[l], t, 1.8, 0.022, "sine", 4 * ROOT[l] * 1.01, musBus, 0.3))
              : (e % 2 == 1 && noiseHit(t, 0.05, 7e3, 0.025, musBus, "highpass"),
                4 === e && noiseHit(t, 0.09, 1800, 0.03, musBus)));
        }
        ((nextNote += STEP), step++);
      }
    else for (; nextNote < AC.currentTime + 0.3;) (sakuraStep(nextNote, step), (nextNote += STEP), step++);
}
function buzz(t) {
  try {
    navigator.vibrate && navigator.vibrate(t);
  } catch (t) {}
}
// ---------- instrumenty dla muzyki trybów (kawa, twierdza) ----------
// mF – numer MIDI na Hz; wszystkie grają na musBus
const mF = (m) => 440 * Math.pow(2, (m - 69) / 12);
// szarpnięcie/klawisz: oscylator przez filtr dolnoprzepustowy, który szybko się zamyka (jasny atak, miękki ogon)
function mPluck(f, t, d, v, type, fc, q) {
  if (!AC) return;
  const o = AC.createOscillator(),
    flt = AC.createBiquadFilter(),
    g = AC.createGain();
  g.gain.value = 0;
  o.type = type || "sawtooth";
  o.frequency.setValueAtTime(f, t);
  flt.type = "lowpass";
  flt.Q.value = q || 1;
  flt.frequency.setValueAtTime(fc || 3000, t);
  flt.frequency.exponentialRampToValueAtTime(Math.max(120, (fc || 3000) * 0.18), t + d);
  g.gain.setValueAtTime(1e-4, t);
  g.gain.exponentialRampToValueAtTime(v, t + 0.006);
  g.gain.exponentialRampToValueAtTime(1e-4, t + d);
  o.connect(flt);
  flt.connect(g);
  g.connect(musBus);
  o.start(t);
  o.stop(t + d + 0.05);
}
// głos prowadzący: lekki podjazd do dźwięku, vibrato po chwili, filtr – brzmi jak gwizdek/trąbka z tłumikiem
function mLead(f, t, d, v, type, fc) {
  if (!AC) return;
  const o = AC.createOscillator(),
    lfo = AC.createOscillator(),
    lg = AC.createGain(),
    flt = AC.createBiquadFilter(),
    g = AC.createGain();
  g.gain.value = 0;
  o.type = type || "square";
  o.frequency.setValueAtTime(f * 0.985, t);
  o.frequency.exponentialRampToValueAtTime(f, t + 0.05);
  lfo.frequency.value = 5.6;
  lg.gain.setValueAtTime(0, t);
  lg.gain.linearRampToValueAtTime(f * 0.012, t + Math.min(0.35, d * 0.7));
  lfo.connect(lg);
  lg.connect(o.frequency);
  flt.type = "lowpass";
  flt.frequency.value = fc || 2400;
  flt.Q.value = 2;
  g.gain.setValueAtTime(1e-4, t);
  g.gain.exponentialRampToValueAtTime(v, t + 0.018);
  g.gain.setValueAtTime(v, t + d * 0.6);
  g.gain.exponentialRampToValueAtTime(1e-4, t + d);
  o.connect(flt);
  flt.connect(g);
  g.connect(musBus);
  o.start(t);
  lfo.start(t);
  o.stop(t + d + 0.05);
  lfo.stop(t + d + 0.05);
}
// marimba: drewniany ton z krótkim „stuknięciem” czterech oktaw wyżej
function mMarimba(f, t, v, d) {
  noteAt(f, t, d || 0.35, v, "sine", 0, musBus, 0.003);
  noteAt(f * 4, t, 0.05, v * 0.35, "sine", 0, musBus, 0.001);
}
// steel drum: podstawa + oktawa + lekko rozstrojona duodecyma, krótki zjazd wysokości na ataku
function mPan(f, t, v, d) {
  d = d || 0.5;
  noteAt(f * 1.012, t, d, v, "sine", f, musBus, 0.004);
  noteAt(f * 2, t, d * 0.7, v * 0.45, "sine", 0, musBus, 0.004);
  noteAt(f * 3.02, t, d * 0.35, v * 0.22, "sine", 0, musBus, 0.003);
  noteAt(f * 4.6, t, 0.06, v * 0.12, "triangle", 0, musBus, 0.001);
}
// kalimba: sinus z lekkim zjazdem wysokości i krótkim metalicznym „brzdękiem” (nieharmoniczny alikwot ~6×)
function mKalimba(f, t, v, d) {
  noteAt(f * 1.01, t, d || 0.6, v, "sine", f, musBus, 0.002);
  noteAt(f * 5.95, t, 0.07, v * 0.18, "sine", 0, musBus, 0.001);
}
// bas: piłokształtny przez filtr, krótki „puk” filtra – sprężysty
function mBass(f, t, d, v, fc) {
  mPluck(f, t, d, v, "sawtooth", fc || 700, 3);
  noteAt(f, t, d, v * 0.7, "sine", 0, musBus, 0.005);
}
// perkusja
function mKick(t, v) {
  noteAt(150, t, 0.22, v, "sine", 42, musBus, 0.002);
  noiseHit(t, 0.015, 3000, v * 0.25, musBus);
}
function mSnare(t, v) {
  noiseHit(t, 0.15, 1900, v, musBus);
  noteAt(210, t, 0.08, v * 0.7, "triangle", 150, musBus, 0.002);
}
function mHat(t, v, open) {
  noiseHit(t, open ? 0.2 : 0.035, 8000, v, musBus, "highpass");
}
// bongos/kongi: sinus ze zjazdem wysokości
function mBongo(t, v, hi) {
  const f = hi ? 420 : 300;
  noteAt(f, t, 0.13, v, "sine", f * 0.75, musBus, 0.002);
}
// zagraj frazę z taktu: lista [krok, MIDI, długość w krokach]; fn(f, t, d)
function mPhrase(bar, o, fn, t, s16) {
  for (const n of bar) n[0] === o && fn(mF(n[1]), t, n[2] * s16);
}

// ---------- drobne dźwięki interfejsu i dodatków (uiSfx) ----------
// page – szelest kartki (książka Zasad), shutter – migawka (fotobudka), set – fanfara pełnej kolekcji czapek,
// ghost – myszka wyprzedza ducha rekordu (Lawendowa wieża, Wiśniowy ogród)
function uiSfx(t) {
  if (!AC || sfxOff) return;
  const l = AC.currentTime,
    n = (f, d, v, w, f2, a) => noteAt(f, l + (a || 0), d, v, w || "sine", f2);
  "page" === t
    ? (noiseHit(l, 0.16, 3200, 0.03, sfxBus, "bandpass"), noiseHit(l + 0.05, 0.12, 5200, 0.018, sfxBus, "highpass"))
    : "shutter" === t
      ? (noiseHit(l, 0.04, 4000, 0.06, sfxBus, "highpass"), noiseHit(l + 0.07, 0.05, 2600, 0.05), n(1800, 0.03, 0.015, "square", 0, 0.07))
      : "set" === t
        ? ([523, 659, 784, 1046, 1318].forEach((f, i) => (n(f, 0.3, 0.045, "triangle", 0, 0.09 * i), n(2 * f, 0.2, 0.012, "sine", 0, 0.09 * i))),
          n(1568, 0.7, 0.03, "triangle", 0, 0.5))
        : "ghost" === t && [880, 1175, 1568].forEach((f, i) => (n(f, 0.4, 0.02, "sine", f * 1.01, 0.07 * i), n(f / 2, 0.35, 0.01, "triangle", 0, 0.07 * i)));
}
