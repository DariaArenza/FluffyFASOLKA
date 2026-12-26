// 29_niebo_dzwiek.js — Little Bean Defense: silnik dźwięku (lbdAudio, gotowe dźwięki lbdBuf, noteAt, noiseHit) i odgłosy gry (tdSfx).
// Muzyka – 29b_niebo_muzyka.js, przełączniki muzyki i dźwięków – w Menu (29d).
// Cztery głośności: mus – muzyka, sfx – odgłosy gry, wia – każdy szum (wiatr, szelest, deszcz), amb – tło mapy bez szumu (ptaki, krople, owce, zjawiska – 35).
// Wybór gracza zapisany w "lbd_mus", "lbd_sfx", "lbd_wia" i "lbd_amb" ("0" = wyłączone). Dźwięk rusza po pierwszym dotknięciu (wymóg przeglądarek).
let AC = null,
  sfxBus = null,
  musBus = null,
  ambBus = null,
  wiaBus = null,
  sfxOff = false,
  musOff = false,
  ambOff = false,
  wiaOff = false;
const SFX_VOL = 3.4,
  MUS_VOL = 1.6,
  WIA_VOL = 1.3; // szum ma być dużo cichszy od strzałów; przy 3.4 dalej był za głośny (uwaga użytkowniczki, 25.12.2026)
try {
  sfxOff = localStorage.getItem("lbd_sfx") === "0";
  musOff = localStorage.getItem("lbd_mus") === "0";
  // Dawniej wiatr i tło należały do dźwięków: kto je wyłączył, ma na początku wyłączone też tło
  if (localStorage.getItem("lbd_amb") === null) localStorage.setItem("lbd_amb", sfxOff ? "0" : "1");
  ambOff = localStorage.getItem("lbd_amb") === "0";
  // Do lbd-0.9.117 wiatr i tło miały jeden suwak: wiatr przejmuje jego ustawienie
  if (localStorage.getItem("lbd_wia") === null) {
    localStorage.setItem("lbd_wia", ambOff ? "0" : "1");
    if (localStorage.getItem("lbd_ambv")) localStorage.setItem("lbd_wiav", localStorage.getItem("lbd_ambv"));
  }
  wiaOff = localStorage.getItem("lbd_wia") === "0";
} catch (err) {}
// Suwaki głośności w Menu (29d): 0…1, zapis "lbd_musv", "lbd_sfxv", "lbd_wiav" i "lbd_ambv" w procentach. VOL_DEF = głośność sprzed suwaków; kwadrat, bo ucho
// słyszy głośność nieliniowo. Zero wyłącza, a przełącznik (ikonka) zapamiętuje ustawioną głośność.
const VOL_DEF = 0.7,
  LBD_VOL = { mus: VOL_DEF, sfx: VOL_DEF, wia: VOL_DEF, amb: VOL_DEF };
try {
  for (const k of ["mus", "sfx", "wia", "amb"]) {
    const v = parseInt(localStorage.getItem("lbd_" + k + "v"), 10);
    if (v > 0 && v <= 100) LBD_VOL[k] = v / 100;
  }
} catch (err) {}
const lbdGain = (kind) => (kind === "mus" ? MUS_VOL : kind === "wia" ? WIA_VOL : SFX_VOL) * Math.pow(LBD_VOL[kind] / VOL_DEF, 2);
const lbdOff = (kind) => (kind === "mus" ? musOff : kind === "amb" ? ambOff : kind === "wia" ? wiaOff : sfxOff);
function lbdOffSet(kind, off) {
  if (kind === "mus") musOff = off;
  else if (kind === "amb") ambOff = off;
  else if (kind === "wia") wiaOff = off;
  else sfxOff = off;
}
const lbdBus = (kind) => (kind === "mus" ? musBus : kind === "amb" ? ambBus : kind === "wia" ? wiaBus : sfxBus);
// v – nowa głośność 0…1
function lbdVolSet(kind, v) {
  v = Math.round(20 * Math.max(0, Math.min(1, v))) / 20; // co 5%
  const off = v === 0,
    was = lbdOff(kind);
  if (off === was && (off || v === LBD_VOL[kind])) return;
  if (!off) LBD_VOL[kind] = v;
  lbdOffSet(kind, off);
  lbdVolApply(kind, was);
}
function lbdVolApply(kind, was) {
  const off = lbdOff(kind);
  try {
    localStorage.setItem("lbd_" + kind, off ? "0" : "1");
    localStorage.setItem("lbd_" + kind + "v", String(Math.round(100 * LBD_VOL[kind])));
  } catch (err) {}
  lbdAudioWake();
  if (!AC) return;
  // włączana na nowo muzyka narasta sama (musFadeIn, 29b)
  if (kind === "mus" && was && !off) return;
  const g = lbdBus(kind).gain;
  g.cancelScheduledValues(AC.currentTime);
  g.setTargetAtTime(off ? 0 : lbdGain(kind), AC.currentTime, 0.05);
}
// iPhone z włączonym wyciszeniem (przełącznik z boku) uciszał całą grę; „playback” gra mimo to, tak jak filmy. Inne przeglądarki tego nie mają
function lbdAudioInit() {
  try {
    if (navigator.audioSession) navigator.audioSession.type = "playback";
  } catch (err) {}
  try {
    AC = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: "playback" }); /* większy bufor – bez trzasków, gdy telefon ma dużo pracy */
    lbdAudioGraph();
  } catch (err) {
    AC = null;
  }
}
// Połączenia: odgłosy → pogłos, muzyka → echo → kompresor → głośnik
function lbdAudioGraph() {
  const comp = AC.createDynamicsCompressor(),
    rev = AC.createConvolver(),
    sr = AC.sampleRate,
    n = Math.floor(0.9 * sr), // krótki pogłos w jednym kanale: długi stereo sam zajmował telefonowi dużo czasu
    ir = AC.createBuffer(1, n, sr);
  comp.threshold.value = -6; // tylko zabezpieczenie przed przesterem – wyżej ściskał początki nut
  comp.knee.value = 4;
  comp.ratio.value = 12;
  // Głośnik telefonu charczy od basu, którego i tak nie zagra – wszystko poniżej ok. 150 Hz jest odcięte
  const out = AC.createGain();
  out.gain.value = 0.8;
  let last = comp;
  for (let i = 0; i < 2; i++) {
    const hp = AC.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 150;
    last.connect(hp);
    last = hp;
  }
  last.connect(out);
  out.connect(AC.destination);
  {
    const d = ir.getChannelData(0);
    let lp = 0;
    for (let i = 0; i < n; i++) {
      lp += 0.35 * (2 * Math.random() - 1 - lp); // ciemniejszy, miękki pogłos
      d[i] = lp * Math.pow(1 - i / n, 2);
    }
  }
  rev.buffer = ir;
  rev.connect(comp);
  // Muzyka ma zamiast pogłosu delikatne, ciemne echo: szumowy pogłos robił z każdego stuknięcia „prrrt” i obciążał telefon
  const echo = AC.createDelay(1),
    soft = AC.createBiquadFilter(),
    fb = AC.createGain();
  echo.delayTime.value = 0.27;
  soft.type = "lowpass";
  soft.frequency.value = 1800;
  fb.gain.value = 0.3;
  echo.connect(soft);
  soft.connect(fb);
  fb.connect(echo);
  soft.connect(comp);
  const bus = (vol, send, to) => {
    const g = AC.createGain(),
      s = AC.createGain();
    g.gain.value = vol;
    s.gain.value = send;
    g.connect(comp);
    g.connect(s);
    s.connect(to);
    return g;
  };
  sfxBus = bus(sfxOff ? 0 : lbdGain("sfx"), 0.12, rev);
  ambBus = bus(ambOff ? 0 : lbdGain("amb"), 0.12, rev);
  wiaBus = bus(wiaOff ? 0 : lbdGain("wia"), 0.12, rev);
  musBus = bus(
    0, // głośność podnosi łagodnie musFadeIn (29b)
    0.2,
    echo,
  );
}
// Pierwsze dotknięcie włącza dźwięk; po powrocie do karty wznawia go (gdy wszystko wyłączone – nic nie uruchamia)
function lbdAudioWake() {
  if (document.hidden || (sfxOff && musOff && ambOff && wiaOff)) return;
  if (!AC) lbdAudioInit();
  if (AC && AC.state !== "running") AC.resume().catch(() => {});
}
// na telefonie dźwięk odblokowuje dopiero puszczenie palca, na komputerze – naciśnięcie
for (const ev of ["pointerdown", "pointerup", "touchend", "click", "keydown"]) addEventListener(ev, lbdAudioWake, true);
// Próba od razu po wczytaniu: udaje się po wejściu przyciskiem z Fasolki i w grze dodanej do ekranu głównego; gdy przeglądarka
// zablokuje, wszystko jest już gotowe i dźwięk rusza z pierwszym dotknięciem
addEventListener("load", lbdAudioWake);
document.addEventListener("visibilitychange", () => {
  if (!AC) return;
  if (document.hidden) AC.suspend().catch(() => {});
  else lbdAudioWake();
});
function lbdAudioSet(kind) {
  const was = lbdOff(kind);
  lbdOffSet(kind, !was);
  lbdVolApply(kind, was);
  tdSfx("tap");
}
// ---------- gotowe dźwięki ----------
// Uwaga testerów (24.12.2026): „trzeszczy głośnik”. Nic nie było za głośne – każda nuta miała własny generator, filtr i obwiednię liczone
// na żywo, więc w walce telefon nie nadążał i gubił kawałki dźwięku. Teraz każda nuta i każdy szum jest liczony raz (LBD_BUF),
// a potem tylko odtwarzany. Naraz gra najwyżej SFX_MAX odgłosów – nadmiar jest pomijany, muzyki to nie dotyczy.
// Pomiar kosztu: node docs/narzedzia/lbd_dzwiek.js
const LBD_BUF = new Map(),
  LBD_BUF_MAX = 260, // najdawniej używane wypadają z pamięci
  SFX_MAX = 16,
  ENV_LOW = 1 / 300; // tyle zostaje z głośności na końcu dźwięku
let sfxEnd = []; // kiedy skończą się grające odgłosy
function lbdBuf(key, d, fill) {
  let b = LBD_BUF.get(key);
  if (b) LBD_BUF.delete(key);
  else {
    b = AC.createBuffer(1, Math.ceil(d * AC.sampleRate), AC.sampleRate);
    fill(b.getChannelData(0), AC.sampleRate);
    if (LBD_BUF.size >= LBD_BUF_MAX) LBD_BUF.delete(LBD_BUF.keys().next().value);
  }
  LBD_BUF.set(key, b);
  return b;
}
// Głośność w czasie: miękkie wejście (nagłe słychać jako „pstryk”), wybrzmiewanie i 6 ms wyciszenia do zera
function lbdEnv(x, sr, atk) {
  const n = x.length,
    a = Math.max(1, Math.min(n - 1, Math.round(Math.max(0.006, atk) * sr))),
    z = Math.min(n - a, Math.round(0.006 * sr)),
    q = Math.pow(ENV_LOW, 1 / (n - a));
  for (let i = 0; i < a; i++) x[i] *= atk > 0.03 ? Math.pow(ENV_LOW, 1 - i / a) : 0.5 - 0.5 * Math.cos((Math.PI * i) / a);
  for (let i = a, v = 1; i < n; i++, v *= q) x[i] *= n - i <= z ? (v * (n - i - 1)) / z : v;
}
function lbdPlay(buf, t, v, bus, rate) {
  const now = AC.currentTime;
  if (bus !== musBus) {
    sfxEnd = sfxEnd.filter((q) => q > now);
    if (sfxEnd.length >= SFX_MAX) return;
    sfxEnd.push(t + buf.duration);
  }
  const s = AC.createBufferSource(),
    g = AC.createGain();
  s.buffer = buf;
  if (rate) s.playbackRate.value = rate;
  g.gain.value = v;
  s.connect(g);
  g.connect(bus);
  s.start(t);
}
// Nuta: f – wysokość (Hz), t – kiedy, d – jak długo, v – głośność, f2 – dokąd zjeżdża wysokość, atk – czas narastania
function noteAt(f, t, d, v, type, f2, bus, atk) {
  if (!AC || v < 0.0002) return;
  d = Math.max(0.04, Math.round(d * 20) / 20); // co 0,05 s – tempo muzyki płynnie się zmienia, a dźwięki mają się powtarzać
  atk = Math.round(200 * (atk || 0.008)) / 200;
  const buf = lbdBuf(["n", f.toFixed(1), d, type === "triangle" ? 1 : 0, f2 || 0, atk].join(), d, (x, sr) => {
    const k = f2 ? Math.pow(f2 / f, 1 / x.length) : 1,
      tri = type === "triangle";
    let w = (6.283185307 * f) / sr;
    for (let i = 0, ph = 0; i < x.length; i++, ph += w, w *= k) x[i] = tri ? 0.81 * (Math.sin(ph) - Math.sin(3 * ph) / 9 + Math.sin(5 * ph) / 25) : Math.sin(ph);
    lbdEnv(x, sr, atk);
  });
  lbdPlay(buf, t, v, bus || sfxBus);
}
// Szum przez filtr pasmowy: f → f2 to przesunięcie filtra (świst), atk – narastanie
function noiseHit(t, d, f, v, bus, f2, atk) {
  if (!AC || v < 0.0002) return;
  const buf = lbdBuf(["z", d, f, f2 || 0, atk || 0].join(), d, (x, sr) => {
    let b0,
      a1,
      a2,
      x1 = 0,
      x2 = 0,
      y1 = 0,
      y2 = 0;
    for (let i = 0; i < x.length; i++) {
      if (i % 32 === 0) {
        const w = (6.283185307 * (f2 ? f * Math.pow(f2 / f, i / x.length) : f)) / sr,
          al = Math.sin(w) / 2,
          a0 = 1 + al;
        ((b0 = al / a0), (a1 = (-2 * Math.cos(w)) / a0), (a2 = (1 - al) / a0));
      }
      const r = 2 * Math.random() - 1,
        y = b0 * (r - x2) - a1 * y1 - a2 * y2;
      ((x2 = x1), (x1 = r), (y2 = y1), (y1 = y));
      x[i] = y;
    }
    lbdEnv(x, sr, atk || 0.004);
  });
  lbdPlay(buf, t, v, bus || sfxBus, 0.94 + 0.12 * Math.random());
}

// ---------- odgłosy ----------
// Najkrótsza przerwa między takimi samymi odgłosami (s) – przy x4 i wielu wieżach nie robi się hałas
const SFX_GAP = {
    kr: 0.1,
    st: 0.14,
    pod: 0.16,
    pie: 0.18,
    soc: 0.9,
    lam: 0.25,
    lamb: 0.12,
    jaj: 1.6,
    smok: 0.5,
    des: 1.4,
    mus: 0.5,
    akw: 0.25,
    ban: 0.2,
    banp: 0.1,
    roz: 0.6,
    rozk: 0.1,
    stu: 0.3,
    stub: 0.2,
    stuk: 0.12,
    kog: 0.2,
    kogt: 0.15,
    olb: 0.4,
    olbt: 0.2,
    wul: 0.4,
    faj: 0.3,
    fajb: 0.2,
    arm: 0.3,
    met: 0.5,
    mett: 0.3,
    moz: 0.25,
    mozb: 0.15,
    muc: 0.25,
    kre: 0.4,
    kul: 0.8,
    gal: 0.3,
    plask: 0.15,
    blw: 0.2,
    bryl: 0.2,
    ste: 0.3,
    worb: 0.2,
    dzw: 0.8,
    mag: 0.5,
    slo: 0.2,
    cew: 0.45,
    para: 0.2,
    law: 0.5,
    lawt: 0.15,
    bal: 0.2,
    plz: 0.7,
    ltw: 0.3,
    krz: 3.2,
    zim: 2,
    wia: 2.6,
    gust: 0.5,
    mist: 0.4,
    ray: 0.12,
    umb: 0.12,
    slam: 0.2,
    ice: 0.15,
    seed: 1,
    x_pus: 0.12,
    tarcza: 0.6,
    lecz: 0.6,
    boc: 0.8,
  },
  sfxLast = {};
let sfxHeat = 0, // ile odgłosów zagrało przed chwilą: im więcej, tym każdy cichszy
  sfxHeatT = 0;
const SFX_AMB = /^(z0?_|t_|grzmot)/, // zjawiska i tło mapy (35): własna głośność
  SFX_WIA = /^(z0?_|gust)/; // ich szum idzie na głośność wiatru, nuty zostają przy swojej
function tdSfx(id) {
  const amb = SFX_AMB.test(id),
    wia = SFX_WIA.test(id),
    bus = amb ? ambBus : sfxBus,
    off = amb ? ambOff : sfxOff;
  if (!AC || (off && (!wia || wiaOff)) || !SFX[id]) return;
  const t = AC.currentTime;
  if (sfxLast[id] !== undefined && t - sfxLast[id] < (SFX_GAP[id] || 0.06)) return;
  sfxLast[id] = t;
  if (!amb) {
    sfxHeat = Math.max(0, sfxHeat - 7 * (t - sfxHeatT)) + 1;
    sfxHeatT = t;
  }
  const k = amb ? 1 : 1 / (1 + 0.14 * (sfxHeat - 1)),
    // n – nuta, z – szum; a – opóźnienie
    n = (f, d, v, type, f2, a, atk) => off || noteAt(f, t + (a || 0), d, v * k, type, f2, bus, atk),
    z = (d, f, v, f2, a, atk) => (wia ? wiaOff : off) || noiseHit(t + (a || 0), d, f, v * k, wia ? wiaBus : bus, f2, atk);
  SFX[id](n, z);
}
const SFX = {
  // --- wieże ---
  // Kryształowa: szklane „ting” w tonacji muzyki (musTone – dźwięk bieżącego akordu)
  kr: (n) => {
    const f = musTone(2);
    n(f, 0.22, 0.03);
    n(f * 2.76, 0.07, 0.009);
  },
  // Wieża gromu: trzask iskry i miękki, niski pomruk
  st: (n, z) => (z(0.07, 3200, 0.045, 1400), n(170, 0.34, 0.075, "triangle", 62), z(0.36, 420, 0.06, 160, 0.03)),
  // Podmuch: szeroki świst i niskie „fuu”
  pod: (n, z) => (z(0.34, 500, 0.075, 1900, 0, 0.07), n(210, 0.26, 0.03, "sine", 330, 0, 0.05)),
  // Wiatraczek: co jakiś czas cichy szum skrzydełek
  wia: (n, z) => [0, 0.17, 0.34].forEach((a, i) => z(0.2, 900, 0.02 - 0.004 * i, 1500, a, 0.08)),
  // Piecyk: miękkie „puf” z komina i trzask iskier
  pie: (n, z) => (z(0.2, 620, 0.06, 240, 0, 0.02), z(0.03, 4200, 0.02, 2600, 0.07), z(0.03, 3600, 0.016, 2200, 0.14)),
  // Słoneczna soczewka: ciepłe, ciche brzęczenie szkła
  soc: (n) => (n(musTone(1), 0.8, 0.014, "sine", 0, 0, 0.2), n(musTone(1) * 1.5, 0.7, 0.007, "sine", 0, 0.05, 0.2)),
  // Lampiony: szelest papieru i ciepłe „fuu” w górę; wybuch – miękkie „pach” z iskierką
  lam: (n, z) => (z(0.26, 700, 0.04, 1500, 0, 0.08), n(musTone(2), 0.3, 0.018, "sine", 0, 0.06, 0.03)),
  lamb: (n, z) => (z(0.16, 520, 0.055, 200, 0, 0.01), n(330, 0.14, 0.026, "sine", 180), z(0.03, 3800, 0.013, 2400, 0.08)),
  // Smocze jajo: trzask w gnieździe; smoczek: pisk i długi zionący płomień
  jaj: (n, z) => (z(0.03, 2600, 0.018, 1500), z(0.03, 3200, 0.014, 1900, 0.09), z(0.18, 420, 0.022, 240, 0.02, 0.05)),
  smok: (n, z) => (n(523, 0.16, 0.04, "triangle", 1047), n(784, 0.22, 0.034, "triangle", 1175, 0.14), z(0.8, 620, 0.05, 260, 0.2, 0.15)),
  // Śnieżna kula: zamieć (szum narasta i opada) i trzy szklane dzwoneczki
  kul: (n, z) => (z(0.75, 1600, 0.04, 3400, 0, 0.2), [2093, 2637, 3136].forEach((f, i) => n(f, 0.3, 0.012, "sine", 0, 0.08 * i))),
  // Lodziarnia: „plop” z rożka; gałka na drodze – mokre plaśnięcie
  gal: (n) => n(330, 0.13, 0.04, "sine", 620),
  plask: (n, z) => (z(0.1, 900, 0.04, 320), n(240, 0.1, 0.025, "sine", 130)),
  // Bałwanek: miękkie „fiu” śnieżki; bryła – chrupnięcie śniegu
  blw: (n, z) => (z(0.09, 1300, 0.024, 700), n(520, 0.07, 0.012, "sine", 390)),
  bryl: (n, z) => (z(0.05, 2600, 0.045, 1500), z(0.22, 900, 0.055, 260, 0.04), n(1568, 0.25, 0.014, "sine", 0, 0.05)),
  // Sterowiec: ciche „pyr” śmigła; woreczek – stłumione „puf” i szelest piasku
  ste: (n, z) => (n(150, 0.16, 0.022, "triangle", 120), z(0.12, 700, 0.014, 420)),
  worb: (n, z) => (n(130, 0.16, 0.05, "sine", 62), z(0.26, 2400, 0.022, 900, 0.02)),
  // Dzwonki: trzy nuty akordu z tła
  dzw: (n) => [2, 3, 1].forEach((o, i) => (n(musTone(o), 0.5, 0.02 - 0.004 * i, "sine", 0, 0.07 * i), n(musTone(o) * 2.76, 0.12, 0.005, "sine", 0, 0.07 * i))),
  // Magnes: buczenie w dół i metaliczny stuk
  mag: (n, z) => (n(300, 0.4, 0.04, "triangle", 95, 0, 0.05), n(1250, 0.09, 0.016, "sine", 900, 0.32), z(0.04, 3000, 0.018, 1800, 0.32)),
  // Słoik: wielki grom z trzaskiem
  slo: (n, z) => (z(0.1, 3800, 0.07, 1300), n(140, 0.6, 0.11, "triangle", 42), z(0.7, 380, 0.085, 110, 0.04), n(880, 0.12, 0.02, "sine", 440)),
  // Cewki: krótkie bzyknięcie prądu
  cew: (n, z) => (z(0.05, 4200, 0.02, 3000), z(0.05, 3600, 0.016, 2600, 0.07), n(110, 0.14, 0.016, "sawtooth", 104)),
  // Deszczowa: cichy szelest deszczu i dwie krople
  des: (n, z) => (z(0.55, 2400, 0.018, 1700, 0, 0.12), n(1175, 0.1, 0.012, "sine", 1568, 0.12), n(988, 0.1, 0.01, "sine", 1319, 0.31)),
  // Muszla: szum fali, który narasta i opada
  mus: (n, z) => (z(0.5, 500, 0.045, 1500, 0, 0.18), z(0.55, 1500, 0.03, 420, 0.4, 0.08), n(musTone(1), 0.6, 0.014, "sine", 0, 0.05, 0.15)),
  // Akwarium: krótki plusk strumienia
  akw: (n, z) => (z(0.2, 1100, 0.045, 2300, 0, 0.03), n(520, 0.12, 0.022, "sine", 880, 0.02)),
  // Bańki: miękkie „blup” w górę; pęknięcie – małe „pyk”
  ban: (n) => (n(392, 0.13, 0.03, "sine", 784), n(587, 0.12, 0.018, "sine", 988, 0.09)),
  banp: (n, z) => (n(988, 0.06, 0.028, "sine", 1568), z(0.05, 2600, 0.016, 1500)),
  // Różana: szelest liści; ukłucie – drobne trzaśnięcie
  roz: (n, z) => (z(0.12, 2000, 0.02, 1100, 0, 0.03), z(0.1, 1600, 0.014, 900, 0.1, 0.03)),
  rozk: (n, z) => (z(0.04, 2400, 0.024, 1200), n(440, 0.07, 0.02, "triangle", 294)),
  // Studnia: skrzypnięcie korby, plusk, a dalsze chlapnięcia cichsze
  stu: (n, z) => (n(330, 0.1, 0.02, "triangle", 392), z(0.14, 1300, 0.03, 700, 0.05, 0.03)),
  stub: (n, z) => (z(0.22, 1700, 0.05, 520, 0, 0.01), n(294, 0.12, 0.03, "sine", 147)),
  stuk: (n, z) => (z(0.1, 1900, 0.026, 900), n(440, 0.07, 0.016, "sine", 262)),
  // Kogucik: świst strzały i krótki stuk grotu
  kog: (n, z) => (z(0.14, 2400, 0.034, 3600, 0, 0.02), n(587, 0.08, 0.016, "triangle", 784)),
  kogt: (n, z) => (z(0.04, 3000, 0.026, 1600), n(523, 0.07, 0.024, "triangle", 349)),
  // Kamienny olbrzym: zamach i ciężkie uderzenie
  olb: (n, z) => z(0.2, 320, 0.03, 620, 0, 0.08),
  olbt: (n, z) => (n(131, 0.3, 0.085, "triangle", 55), z(0.26, 420, 0.075, 140, 0, 0.008), z(0.16, 1100, 0.02, 500, 0.06, 0.02)),
  // Wulkan (wybuch lawy: mozb), Fajerwerki, Wodna armata, Meteoryt
  wul: (n, z) => (z(0.34, 260, 0.06, 620, 0, 0.05), n(110, 0.24, 0.05, "triangle", 165)),
  faj: (n, z) => (z(0.3, 1500, 0.034, 3800, 0, 0.04), n(784, 0.28, 0.018, "sine", 1568)),
  fajb: (n, z) => (z(0.24, 1500, 0.06, 420, 0, 0.006), z(0.06, 4200, 0.022, 3000, 0.1), z(0.06, 3800, 0.018, 2800, 0.18)),
  arm: (n, z) => (n(147, 0.18, 0.07, "triangle", 73), z(0.34, 1300, 0.065, 480, 0.02, 0.01)),
  met: (n, z) => z(0.45, 2200, 0.036, 500, 0, 0.2),
  mett: (n, z) => (n(110, 0.45, 0.1, "triangle", 41), z(0.42, 460, 0.085, 120, 0, 0.008), z(0.08, 3600, 0.04, 1400, 0.03)),
  // Moździerz: głuche „pum” i miękki wybuch
  moz: (n, z) => (n(196, 0.16, 0.06, "triangle", 110), z(0.12, 520, 0.045, 240, 0, 0.01)),
  mozb: (n, z) => (z(0.4, 460, 0.075, 170, 0, 0.012), n(165, 0.26, 0.05, "triangle", 90)),
  // Muchomor: „puf” zarodników i bulgot
  muc: (n, z) => (z(0.28, 800, 0.032, 420, 0, 0.05), n(262, 0.1, 0.02, "sine", 349, 0.08), n(220, 0.1, 0.018, "sine", 311, 0.18)),
  // Kret: sypie się ziemia, wyskok i stuknięcie kasku
  kre: (n, z) => (z(0.3, 420, 0.055, 700, 0, 0.05), n(294, 0.16, 0.036, "triangle", 587, 0.08), n(784, 0.08, 0.016, "sine", 698, 0.24)),
  // Gejzer: bulgot i syk pary
  para: (n, z) => (n(190, 0.12, 0.05, "sine", 340), z(0.45, 2600, 0.035, 5200, 0.05, 0.05)),
  // Altana (tylko przy budowie): dzwoneczki na wietrze
  alt: (n) => [0, 0.09, 0.2, 0.28].forEach((a) => n(musTone(2), 0.6, 0.018, "sine", 0, a)),
  // --- pokonane stwory (każdy znika po swojemu, jak w 28z) ---
  // Latawiec: szelest papieru i opadający gwizdek
  x_lat: (n, z) => (z(0.09, 4200, 0.03, 2400), n(1150, 0.13, 0.028, "sine", 620)),
  // Chmurak: miękkie „puf”
  x_chm: (n, z) => (z(0.2, 700, 0.075, 320, 0, 0.02), n(340, 0.18, 0.045, "sine", 190)),
  // Kryształowy ptak: rozsypane szkiełka
  x_kpt: (n, z) => (z(0.06, 5200, 0.025), [2093, 2637, 1760, 2349, 3136].forEach((f, i) => n(f, 0.2, 0.017, "sine", 0, 0.035 * i))),
  // Porywacz: wirek, który się rozplątuje
  x_por: (n, z) => (z(0.32, 1800, 0.05, 500, 0, 0.03), n(880, 0.3, 0.028, "sine", 330)),
  // Duch chmur: westchnienie mgły i dwie krople
  x_duch: (n, z) => (z(0.55, 900, 0.045, 350, 0, 0.12), n(440, 0.5, 0.035, "sine", 262, 0, 0.06), n(1175, 0.12, 0.022, "sine", 1568, 0.3), n(988, 0.12, 0.018, "sine", 1319, 0.42)),
  // Burzowy wieloryb: śpiew, daleki grzmot i jasny akord
  x_boss: (n, z) => {
    n(247, 1.1, 0.06, "sine", 147, 0, 0.1);
    z(0.9, 300, 0.09, 110, 0.05, 0.05);
    [392, 494, 587, 784, 988].forEach((f, i) => n(f, 0.8, 0.04, "triangle", 0, 0.45 + 0.09 * i));
  },
  // Balonik: „pyk” i ulatujące powietrze
  x_bal: (n, z) => (z(0.05, 2600, 0.09, 900), n(520, 0.09, 0.05, "sine", 210), z(0.3, 3000, 0.022, 1200, 0.05)),
  // Parasolnik: żabie „kum” i furkot parasola
  x_par: (n, z) => (n(240, 0.12, 0.05, "triangle", 330), n(210, 0.16, 0.045, "triangle", 300, 0.13), z(0.35, 800, 0.03, 1800, 0.1, 0.1)),
  // Zając: szybki wirek w górę
  x_zaj: (n, z) => (z(0.25, 900, 0.045, 2800, 0, 0.04), n(494, 0.2, 0.028, "sine", 988)),
  // Ślimak: długie, miękkie „pufff”
  x_sli: (n, z) => (z(0.5, 600, 0.06, 260, 0, 0.06), n(294, 0.4, 0.035, "sine", 175)),
  // Iskierka: drobne gwiazdkowe dzwonki
  x_isk: (n) => [1568, 1976, 2349].forEach((f, i) => n(f, 0.18, 0.02, "sine", 0, 0.045 * i)),
  // Siewka: małe pyknięcie
  x_pus: (n, z) => (z(0.05, 1400, 0.035, 700), n(700, 0.08, 0.025, "sine", 420)),
  // Królowa dmuchawców: długi wydech i pogodny akord
  // stwory z fal 21–100 (33)
  x_kom: (n, z) => (z(0.25, 4200, 0.03, 1200), n(1760, 0.3, 0.028, "sine", 587)),
  x_zol: (n) => [523, 659, 784, 988].forEach((f, i) => n(f, 0.35, 0.026, "triangle", 0, 0.05 * i)),
  x_cma: (n, z) => (z(0.3, 2600, 0.025, 900), n(1175, 0.35, 0.024, "sine", 784)),
  x_zuk: (n, z) => (z(0.2, 420, 0.08, 160), n(180, 0.25, 0.055, "triangle", 90)),
  x_smo: (n, z) => (z(1.4, 500, 0.08, 120, 0, 0.05), n(220, 1.2, 0.06, "sine", 82), [784, 988, 1175, 1568, 1976].forEach((f, i) => n(f, 0.6, 0.026, "sine", 0, 0.4 + 0.11 * i))),
  tarcza: (n) => (n(659, 0.3, 0.02, "sine", 988), n(1319, 0.3, 0.014, "sine", 0, 0.08)),
  lecz: (n) => [784, 988, 1319].forEach((f, i) => n(f, 0.3, 0.016, "sine", 0, 0.06 * i)),
  x_kro: (n, z) => {
    z(1.1, 1400, 0.06, 3200, 0, 0.3);
    n(659, 0.9, 0.05, "sine", 440, 0, 0.1);
    [440, 554, 659, 880, 1109].forEach((f, i) => n(f, 0.8, 0.04, "triangle", 0, 0.45 + 0.09 * i));
  },
  // Kot Kłębuś: pożegnalne „miau” i pogodny akord
  x_kot: (n, z) => {
    n(494, 0.28, 0.05, "triangle", 740);
    n(740, 0.6, 0.05, "triangle", 392, 0.26, 0.03);
    [440, 554, 659, 880, 1109].forEach((f, i) => n(f, 0.8, 0.036, "triangle", 0, 0.6 + 0.09 * i));
  },
  // --- moce stworów ---
  wel: (n, z) => (z(0.3, 900, 0.035, 2400, 0, 0.08), n(587, 0.22, 0.03, "triangle", 880)),
  wel1: (n, z) => (z(0.16, 500, 0.06, 240), n(294, 0.2, 0.045, "triangle", 185)),
  wel0: (n, z) => (z(0.18, 1200, 0.035, 3000), [659, 880, 1175].forEach((f, i) => n(f, 0.25, 0.03, "sine", 0, 0.05 * i))),
  // Kot nadjeżdża: dwa „miau”
  boss3: (n, z) => [0, 0.75].forEach((a, i) => (n(440, 0.24, 0.05, "triangle", 660 + 80 * i, a, 0.04), n(660 + 80 * i, 0.5, 0.05, "triangle", 370, a + 0.22, 0.03))),
  umb: (n) => n(620, 0.09, 0.022, "triangle", 440),
  umb0: (n, z) => (n(440, 0.25, 0.04, "triangle", 196), z(0.18, 900, 0.04, 300)),
  jump: (n) => n(392, 0.22, 0.025, "sine", 784),
  seed: (n, z) => (z(0.4, 2200, 0.02, 3600, 0, 0.15), n(988, 0.25, 0.012, "sine", 1319)),
  twin: (n) => (n(1319, 0.12, 0.02), n(1760, 0.2, 0.02, "sine", 0, 0.08)),
  // Królowa nadlatuje: trzy dworskie nuty
  boss2: (n, z) => ([440, 554, 659].forEach((f, i) => n(f, 0.9, 0.045, "triangle", 0, 0.22 * i, 0.06)), z(1.2, 1200, 0.025, 2600, 0.2, 0.4)),
  // --- połączone wieże ---
  // Śnieżna lawina: głuche „hu” i narastający szum toczenia; trafienie – chrupnięcie śniegu
  law: (n, z) => (n(147, 0.3, 0.045, "triangle", 82, 0, 0.03), z(0.9, 320, 0.05, 760, 0.05, 0.25)),
  lawt: (n, z) => (z(0.07, 2200, 0.026, 900), n(196, 0.1, 0.026, "sine", 110)),
  // Gwiezdny balon: szklane „ting” z gwiezdnym pogłosem (akord z tła)
  bal: (n) => (n(musTone(2), 0.3, 0.026), n(musTone(3) * 2, 0.35, 0.009, "sine", 0, 0.06), n(musTone(1) * 4, 0.3, 0.006, "sine", 0, 0.12)),
  // Kula plazmowa: ciche buczenie i drobne trzaski
  plz: (n, z) => (n(98, 0.5, 0.013, "sawtooth", 104, 0, 0.12), z(0.04, 4600, 0.014, 3200, 0.05), z(0.04, 3800, 0.012, 2600, 0.24)),
  // Burzowy latawiec: łopot płótna, świst i trzask pioruna
  ltw: (n, z) => (z(0.08, 900, 0.035, 500), z(0.32, 600, 0.05, 2100, 0.05, 0.08), z(0.09, 3400, 0.05, 1300, 0.2), n(155, 0.36, 0.065, "triangle", 56, 0.2)),
  // Zimowa altana: chłodne tchnienie i dwa szklane dzwoneczki
  zim: (n, z) => (z(0.5, 2600, 0.018, 4200, 0, 0.18), n(1568, 0.35, 0.01, "sine", 0, 0.08), n(2349, 0.3, 0.007, "sine", 0, 0.2)),
  // Karuzela: cztery nuty pozytywki w akordzie z tła
  krz: (n) => [1, 2, 3, 2].forEach((o, i) => (n(2 * musTone(o), 0.32, 0.013, "sine", 0, 0.19 * i), n(5.4 * musTone(o), 0.08, 0.003, "sine", 0, 0.19 * i))),
  ice: (n, z) => (z(0.12, 5000, 0.022, 2600), n(1760, 0.2, 0.018, "sine", 1175)),
  ray: (n) => n(musTone(2), 0.18, 0.022, "sine", 0),
  slam: (n, z) => (z(0.35, 380, 0.08, 140), n(150, 0.3, 0.07, "triangle", 70)),
  gust: (n, z) => (z(0.4, 900, 0.035, 2600, 0, 0.12), n(420, 0.3, 0.014, "sine", 780)),
  mist: (n, z) => (z(0.5, 600, 0.03, 380, 0, 0.15), n(330, 0.4, 0.016, "sine", 247, 0, 0.1)),
  stun: (n, z) => (z(0.6, 260, 0.11, 100, 0, 0.02), n(110, 0.55, 0.08, "triangle", 55)),
  // nadlatuje boss: śpiew wieloryba w oddali
  boss: (n, z) => (n(196, 1.3, 0.06, "sine", 139, 0, 0.2), n(233, 1.3, 0.045, "sine", 311, 0.9, 0.2), z(1.2, 180, 0.07, 90, 0.2, 0.3)),
  hurt: (n, z) => (n(392, 0.35, 0.06, "triangle", 196), n(1245, 0.25, 0.018, "sine", 1109), z(0.12, 900, 0.03)),
  // --- budowanie i monety ---
  build: (n, z) => (z(0.07, 700, 0.06, 350), n(200, 0.14, 0.08, "triangle", 130), n(523, 0.25, 0.03, "sine", 0, 0.07), n(784, 0.35, 0.025, "sine", 0, 0.13)),
  upg: (n) => [523, 659, 784, 1047].forEach((f, i) => n(f, 0.35, 0.036, "triangle", 0, 0.065 * i)),
  // 4. poziom (mistrz)
  master: (n) => {
    [523, 659, 784, 1047, 1319].forEach((f, i) => n(f, i > 3 ? 0.9 : 0.3, 0.042, "triangle", 0, 0.085 * i));
    [2093, 2637, 3136].forEach((f, i) => n(f, 0.7, 0.011, "sine", 0, 0.42 + 0.07 * i));
  },
  coin: (n) => (n(988, 0.1, 0.035, "triangle"), n(1319, 0.2, 0.035, "triangle", 0, 0.06)),
  crys: (n) => [880, 1109, 1319, 1760].forEach((f, i) => n(f, 0.35, 0.03, "sine", 0, 0.05 * i)),
  nope: (n) => (n(262, 0.12, 0.045, "triangle", 233), n(208, 0.18, 0.045, "triangle", 185, 0.1)),
  // --- przebieg gry ---
  // obłok myszki: spada z „wsss”, po 0,3 s miękko uderza, potem dzwoneczki
  power: (n, z) => (
    z(0.32, 2200, 0.05, 600, 0, 0.1),
    n(150, 0.35, 0.11, "sine", 62, 0.3),
    z(0.45, 900, 0.07, 260, 0.3),
    [784, 988, 1175, 1568].forEach((f, i) => n(f, 0.4, 0.028, "sine", 0, 0.36 + 0.06 * i))
  ),
  start: (n) => [392, 523, 659].forEach((f, i) => n(f, 0.5, 0.04, "triangle", 0, 0.09 * i)),
  // początek fali: róg z daleka
  wave: (n) => (n(294, 0.5, 0.055, "triangle", 0, 0, 0.05), n(440, 0.8, 0.05, "triangle", 0, 0.24, 0.05)),
  clear: (n) => [587, 740, 880, 1175].forEach((f, i) => n(f, 0.5, 0.036, "triangle", 0, 0.09 * i)),
  win: (n) => {
    [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => n(f, i > 4 ? 0.8 : 0.28, 0.045, "triangle", 0, 0.12 * i));
    [1568, 2093, 2637].forEach((f, i) => n(f, 0.7, 0.012, "sine", 0, 0.85 + 0.1 * i));
  },
  lose: (n) => [440, 392, 330, 262].forEach((f, i) => n(f, 0.6, 0.045, "triangle", 0, 0.2 * i, 0.03)),
  // --- wędrowny kupiec (38) ---
  // przylot: dwa dzwoneczki przy kramie i wesoły, pogwizdywany motyw; odlot – ten sam motyw w dół, ciszej
  kup: (n, z) => (
    [0, 0.13].forEach((a) => (n(2093, 0.3, 0.02, "sine", 0, a), n(3136, 0.16, 0.007, "sine", 0, a))),
    [659, 784, 988, 784, 1175].forEach((f, i) => n(f, i > 3 ? 0.4 : 0.15, 0.034, "triangle", 0, 0.34 + 0.13 * i, 0.012)),
    z(0.9, 700, 0.016, 1300, 0, 0.3)
  ),
  kupo: (n, z) => ([988, 784, 659].forEach((f, i) => n(f, 0.18, 0.024, "triangle", 0, 0.12 * i, 0.012)), z(0.7, 1300, 0.018, 600, 0.1, 0.2)),
  // zakup: monety na ladzie i dzwoneczek
  kupk: (n) => ([988, 1319, 1175].forEach((f, i) => n(f, 0.12, 0.03, "triangle", 0, 0.07 * i)), n(1760, 0.45, 0.028, "sine", 0, 0.26), n(2637, 0.4, 0.014, "sine", 0, 0.32)),
  // bocian: klekot i szum skrzydeł
  boc: (n, z) => (
    [0, 0.06, 0.115, 0.165, 0.21, 0.25].forEach((a) => (z(0.025, 1900, 0.03, 1200, a), n(720, 0.035, 0.016, "triangle", 560, a))),
    [0.32, 0.62, 0.92].forEach((a) => z(0.24, 500, 0.026, 1100, a, 0.09))
  ),
  // koc: miękkie „puf” i ciepła nuta
  koc: (n, z) => (z(0.28, 480, 0.055, 210, 0, 0.03), n(392, 0.35, 0.032, "sine", 523, 0.05, 0.03)),
  // --- przyciski ---
  tap: (n) => n(660, 0.06, 0.025, "sine", 880),
  ready: (n) => (n(1568, 0.25, 0.018), n(2093, 0.3, 0.013, "sine", 0, 0.07)),
  fast: (n) => n(TD.speed > 1 ? 260 * TD.speed : 780, 0.1, 0.03, "sine", TD.speed > 1 ? 520 * TD.speed : 390),
};
