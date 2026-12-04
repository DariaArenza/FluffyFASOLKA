// 50_kawa_sterowanie_dzwiek.js — Kraina kawy: dotyk (kwDown/kwMove/kwUp – statek idzie za palcem o tyle, o ile przesunie się palec,
// więc palec go nie zasłania), klawiatura (kwKey), opis w menu (kwMenuInfo), dźwięki (kwSfx), muzyka (kwMusicTick:
// „Kawowa plantacja” w G-dur – kalimba, marimba-bas, gwizdana melodia, lekka perkusja; przy bossie e-moll i szybciej) i otoczenie (kwAmbTick: syk pary).
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).

// ---------- dotyk i mysz ----------
function kwDown(x, y, id) {
  // pauza przez okienko „i” (`53`): dotknięcie gry tylko zamyka okienko (bez Wybuchu espresso i bez ruchu)
  if (kwInfoPause()) return void kwInfoClose();
  for (const b of KWui) if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) return void b.fn();
  if ("play" !== KW.mode) return;
  KW.drag = { id, fx: x, fy: y, sx: KW.pl.x, sy: KW.pl.y };
}
function kwMove(x, y, id) {
  const d = KW.drag;
  if (!d || d.id !== id || "play" !== KW.mode) return;
  ((KW.pl.tx = d.sx + 1.15 * (x - d.fx)), (KW.pl.ty = d.sy + 1.15 * (y - d.fy)));
}
function kwUp(id) {
  KW.drag && KW.drag.id === id && (KW.drag = null);
}
// ---------- klawiatura ----------
const KW_KEYS = { ArrowLeft: "l", KeyA: "l", ArrowRight: "r", KeyD: "r", ArrowUp: "u", KeyW: "u", ArrowDown: "d", KeyS: "d" };
function kwKey(e, down) {
  const m = KW_KEYS[e.code];
  if (!down) return void (m && (KWK[m] = 0));
  if (kwInfoPause()) return void ("Escape" === e.code && (e.preventDefault(), kwInfoClose()));
  if (m) return (e.preventDefault(), void (KWK[m] = 1));
  const c = e.code;
  if ("play" === KW.mode) {
    // borsuk czeka obok – E/Enter/spacja dobija targu zamiast Wybuchu espresso (54)
    if (kwVendReady() && ("Space" === c || "KeyE" === c || "Enter" === c)) return (e.preventDefault(), void kwVendDeal());
    ("Space" === c || "KeyE" === c || "Enter" === c || "KeyM" === c) && (e.preventDefault(), kwPower());
    ("Escape" === c || "KeyP" === c) && (e.preventDefault(), openMenu("pause"));
  } else if ("select" === KW.mode) {
    const n = +e.key;
    const H = KWS.hm && KWS.won.some(Boolean),
      ok = (i) => (H ? !!KWS.won[i] : i < KWS.unl);
    n >= 1 && n <= KW_STAGES.length && ok(n - 1) && (e.preventDefault(), kwStart(n - 1, { hard: H }));
    ("Enter" === c || "Space" === c) && (e.preventDefault(), kwStart(H ? Math.max(0, KWS.won.length - 1) : Math.min(KWS.unl, KW_STAGES.length) - 1, { hard: H }));
    // H – przełącza tryb Podwójne espresso
    "KeyH" === c && KWS.won.some(Boolean) && (e.preventDefault(), (KWS.hm = KWS.hm ? 0 : 1), kwSave());
    "Escape" === c && (e.preventDefault(), openMenu("start"));
  } else if (KW.res && KW.res.t > 0.9) {
    ("Enter" === c || "Space" === c) && (e.preventDefault(), kwStart(KW.lv, { hard: KW.hard }));
    "KeyB" === c && KW.res.atBoss && (e.preventDefault(), kwStart(KW.lv, { hard: KW.hard, boss: 1, lv: KW.res.wlv }));
    ("Escape" === c || "KeyM" === c) && (e.preventDefault(), kwToSelect(), openMenu("start"));
  }
}
function kwClearInput() {
  for (const k in KWK) KWK[k] = 0;
  KW.drag = null;
}
// ---------- menu gry ----------
function kwMenuInfo() {
  for (const id of ["chalWrap", "rstWrap", "bMist", "modesIntro"]) $(id) && ($(id).style.display = "none");
  $("modesTD") && ($("modesTD").style.display = "");
  const won = KWS.won.filter(Boolean).length;
  $("minfo").innerHTML = `<span class="tag">☕ ${won}/${KW_STAGES.length} etapów</span><span class="tag">${ICO.cheese}${CHW}</span><span class="tag">${ICO.hat}${discCount()}/${HATN}</span>`;
  const sec = $("msec");
  (sec.previousElementSibling && (sec.previousElementSibling.textContent = "Etapy"),
    (sec.innerHTML =
      KW_STAGES.map((L, i) => `<div class="srow${KWS.won[i] ? " ok" : ""}"><span>${["🌱", "🧇", "🍯", "⚙️", "🌙"][i]}</span>${L.n}<b>${KWS.won[i] ? (KWS.perf[i] ? "★" : "✓") : (KWS.best[i] || 0) + "/" + KW_WAVES}</b></div>`).join("") +
      KW_HATS.map((h) => `<div class="srow${HS.disc[h.id] ? " ok" : ""}"><span>🎩</span>${HD[h.id] ? HD[h.id].n : h.id}<b>${HS.disc[h.id] ? "✓" : "–"}</b></div>`).join("")));
  $("mkeys").innerHTML = isTouch
    ? "Przesuwaj palcem – statek leci za nim i sam strzela<br>Przycisk z filiżanką w rogu – Wybuch espresso"
    : "← → ↑ ↓ lub WASD (albo przeciągnij myszą) – lot · statek strzela sam<br>Spacja lub E – Wybuch espresso · Esc lub P – menu<br>Wybór etapu: H – tryb Podwójne espresso · po porażce przy bossie B – od bossa";
}
// ---------- dźwięki ----------
const KWsfxT = {};
function kwSfx(t, v) {
  if (!AC || sfxOff) return;
  const l = AC.currentTime,
    gap = { shoot: 0.09, hit: 0.05, enshot: 0.07, pop: 0.04, bean: 0.05, drip: 0.12, nope: 0.3 }[t] || 0.06;
  if (KWsfxT[t] && l - KWsfxT[t] < gap) return;
  KWsfxT[t] = l;
  const n = (f, d, v, w, f2, a) => noteAt(f, l + (a || 0), d, v, w || "sine", f2);
  switch (t) {
    case "shoot":
      n(760, 0.05, 0.012, "triangle", 420);
      break;
    case "hit":
      n(520, 0.05, 0.018, "square", 380);
      break;
    case "pop": {
      // pokonany stworek: wysokość lekko losowa (mniej monotonnie), duże stwory niżej i z „plaśnięciem” kremu
      const k = Math.pow(2, (Math.floor(Math.random() * 5) * 2 - 4) / 12) * (v > 12 ? 0.7 : 1);
      (n(620 * k, 0.1, 0.05, "sine", 1300 * k), noiseHit(l, 0.05, 2400, 0.025));
      v > 12 && (n(180, 0.16, 0.06, "sine", 90), noiseHit(l + 0.02, 0.14, 700, 0.04, sfxBus, "lowpass"));
      break;
    }
    case "split":
      // stworek rozpada się na dwa: dwa szybkie „blup” w rozjeździe
      (n(700, 0.09, 0.035, "sine", 1100), n(500, 0.09, 0.035, "sine", 300, 0.05));
      break;
    case "drip":
      // kropla karmelu odrywa się u góry: gęste „plum”
      (n(380, 0.18, 0.035, "sine", 160), n(1200, 0.05, 0.01, "sine", 600, 0.03));
      break;
    case "down":
      // broń traci poziom
      [523, 440, 349].forEach((f, i) => n(f, 0.12, 0.03, "square", f * 0.94, 0.07 * i));
      break;
    case "heart":
      [659, 831, 988, 1318].forEach((f, i) => (n(f, 0.22, 0.04, "sine", 0, 0.06 * i), n(f * 2, 0.15, 0.008, "sine", 0, 0.06 * i)));
      break;
    case "lowhp":
      // ostatnie serce: podwójne bicie serca
      (n(70, 0.16, 0.12, "sine", 50), n(70, 0.16, 0.08, "sine", 50, 0.2));
      break;
    case "nope":
      // Wybuch espresso, gdy pasek jest pusty
      (n(220, 0.1, 0.035, "square", 200), n(196, 0.14, 0.035, "square", 180, 0.11));
      break;
    case "phase":
      // boss przechodzi do kolejnej fazy: groźny akord i syk pary
      ([110, 131, 156].forEach((f, i) => n(f, 0.7, 0.05, "sawtooth", f * 0.9, 0.04 * i)), noiseHit(l + 0.1, 0.7, 4200, 0.04, sfxBus, "highpass"));
      break;
    case "goldin":
      // złote ziarno wlatuje na ekran
      (n(2093, 0.12, 0.012), n(2637, 0.16, 0.01, "sine", 0, 0.05));
      break;
    case "enshot":
      n(1250, 0.08, 0.012, "sine", 760);
      break;
    case "dive":
      n(1500, 0.3, 0.01, "sine", 620);
      break;
    case "bean":
      (n(1568, 0.08, 0.025), n(2093, 0.1, 0.015, "sine", 0, 0.04));
      break;
    case "lvup":
      [784, 988, 1175, 1568].forEach((f, i) => n(f, 0.14, 0.04, "triangle", 0, 0.06 * i));
      break;
    case "bonus":
      [659, 880, 1318].forEach((f, i) => n(f, 0.16, 0.04, "sine", 0, 0.05 * i));
      break;
    case "gold":
      (n(1318, 0.2, 0.04), n(1760, 0.3, 0.03, "sine", 0, 0.06));
      break;
    case "hurt":
      (n(330, 0.32, 0.08, "triangle", 120), noiseHit(l, 0.15, 900, 0.05));
      break;
    case "shield":
      n(880, 0.3, 0.05, "sine", 440);
      break;
    case "power":
      (noiseHit(l, 0.6, 700, 0.12, sfxBus, "lowpass"), [262, 330, 392, 523].forEach((f) => n(f, 0.7, 0.03, "triangle")));
      break;
    case "wave":
      (n(523, 0.14, 0.04, "triangle"), n(784, 0.22, 0.04, "triangle", 0, 0.12));
      break;
    case "clear":
      [784, 1046, 1318].forEach((f, i) => n(f, 0.18, 0.035, "sine", 0, 0.08 * i));
      break;
    case "boss":
      (n(98, 0.8, 0.12, "triangle", 80), n(147, 0.8, 0.06, "triangle", 120));
      break;
    case "bossshot":
      n(300, 0.14, 0.035, "triangle", 150);
      break;
    case "stomp":
      (n(90, 0.32, 0.14, "sine", 40), noiseHit(l, 0.2, 400, 0.08));
      break;
    case "steam":
    case "jet":
      noiseHit(l, 0.5, 5200, 0.05, sfxBus, "highpass");
      break;
    case "bossdie":
      (noiseHit(l, 1, 600, 0.16, sfxBus, "lowpass"), [523, 659, 784, 1046, 1318].forEach((f, i) => n(f, 0.3, 0.04, "triangle", 0, 0.5 + 0.09 * i)));
      break;
    case "win":
      [523, 659, 784, 1046, 784, 1046].forEach((f, i) => n(f, 0.24, 0.05, "triangle", 0, 0.13 * i));
      break;
    case "lose":
      [523, 466, 392, 330].forEach((f, i) => n(f, 0.3, 0.05, "triangle", 0, 0.18 * i));
      break;
  }
}
// ---------- muzyka ----------
// „Kawowa plantacja” (G-dur): 16 kroków (szesnastki) na takt, akordy G – D – Em – C w kółko, melodia 8 taktów.
// Kalimba gra wesoły wzór szesnastkami z dźwięków akordu (KWM.kal), marimba prowadzi bas (kroki 0, 3, 6, 10 + kwinta na 14),
// melodię na skali pięciodźwiękowej gra głos etapu (KW_MUS.lead w 47), perkusja lekka: stopa, klawesy, grzechotka, bongosy.
// Od 4. fali (full) marimba dubluje melodię oktawę wyżej w drugiej połowie, dochodzą bongosy i dodatkowa stopa.
// Boss: e-moll (Em – C – D – B7), szybciej, gęstsza perkusja, melodia ze schodkami w górę.
// Nuty melodii: [krok, MIDI, długość w krokach]. Etapy różnią się tonacją, tempem i barwą (KW_MUS w 47).
const KWM = {
  ch: [[55, 59, 62], [54, 57, 62], [52, 55, 59], [52, 55, 60]],
  root: [43, 38, 40, 36],
  // który dźwięk akordu gra kalimba w danym kroku (0–2 – akord oktawę wyżej, 3 – pryma dwie oktawy wyżej)
  kal: [0, 2, 1, 2, 3, 2, 1, 2, 0, 2, 1, 3, 2, 1, 0, 2],
  mel: [
    [[0, 79, 2], [2, 81, 2], [4, 83, 4], [10, 86, 2], [12, 83, 4]],
    [[0, 81, 3], [3, 78, 1], [4, 81, 4], [12, 74, 4]],
    [[0, 76, 2], [2, 79, 2], [4, 83, 4], [8, 81, 2], [10, 79, 2], [12, 76, 4]],
    [[0, 79, 6], [8, 76, 2], [10, 74, 2], [12, 76, 4]],
    [[0, 86, 2], [2, 83, 2], [4, 86, 4], [10, 88, 2], [12, 86, 4]],
    [[0, 81, 2], [2, 86, 2], [4, 85, 4], [8, 81, 4], [12, 78, 4]],
    [[0, 79, 4], [4, 83, 4], [8, 88, 4], [12, 86, 4]],
    [[0, 84, 4], [4, 83, 2], [6, 81, 2], [8, 79, 8]],
  ],
  bch: [[52, 55, 59], [52, 55, 60], [54, 57, 62], [51, 54, 57]],
  broot: [40, 36, 38, 35],
  bmel: [
    [[0, 76, 2], [2, 79, 2], [4, 83, 4], [8, 81, 2], [10, 79, 2], [12, 76, 4]],
    [[0, 76, 2], [2, 79, 2], [4, 84, 4], [8, 83, 2], [10, 81, 2], [12, 79, 4]],
    [[0, 78, 2], [2, 81, 2], [4, 86, 4], [8, 84, 2], [10, 83, 2], [12, 81, 4]],
    [[0, 83, 4], [4, 81, 2], [6, 78, 2], [8, 75, 8]],
  ],
};
// gwizdek: miękki sinus z vibrato, oktawa wyżej cichutko i lekki szum oddechu
function kwWhistle(f, t, d, v) {
  mLead(f, t, d, v, "sine", 5000);
  mLead(f * 2, t, d, v * 0.18, "triangle", 3000);
  noiseHit(t, 0.08, f * 2, v * 0.36, musBus);
}
// głos melodii etapu: f – Hz, t – czas, d – długość (s), v – głośność (dla gwizdka 0.022)
function kwLeadNote(kind, f, t, d, v) {
  if (kind === "marimba") (mMarimba(f, t, v * 1.6, Math.min(0.5, d + 0.1)), d > 0.3 && mMarimba(f, t + d * 0.5, v * 0.8, 0.25));
  else if (kind === "flet") flute(f, t, d, v * 1.3);
  else if (kind === "kalimba") (mKalimba(f, t, v * 1.1, d + 0.3), d > 0.4 && mKalimba(f * 2, t + d * 0.5, v * 0.4, 0.3));
  else if (kind === "wibrafon") (noteAt(f, t, d + 0.5, v * 1.1, "sine", 0, musBus, 0.004), noteAt(f * 4, t, 0.08, v * 0.25, "sine", 0, musBus, 0.002));
  else kwWhistle(f, t, d, v);
}
function kwMusicTick() {
  if (!AC || !musicOn) return;
  const play = "play" === KW.mode,
    boss = play && KW.wave >= KW_WAVES,
    M = KW_MUS[play ? KW.lv : KWBG.si] || KW_MUS[0],
    tr = M.tr,
    tm = Math.pow(2, tr / 12),
    s16 = (boss ? 0.2 : play ? M.st : 0.29) / 2,
    full = play && KW.wave >= 4; // od 4. fali więcej perkusji i marimba dubluje melodię
  for (; nextNote < AC.currentTime + 0.3;) {
    const t = nextNote,
      o = step % 16,
      barN = Math.floor(step / 16),
      bar = barN % 4,
      fq = (m) => mF(m + tr),
      vol = play ? 1 : 0.7;
    if (!musOff) {
      const ch = boss ? KWM.bch[bar] : KWM.ch[bar],
        r = boss ? KWM.broot[bar] : KWM.root[bar],
        mel = boss ? KWM.bmel[bar] : KWM.mel[barN % 8],
        tones = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[0] + 24];
      // kalimba: szesnastkowy wzór z dźwięków akordu (w menu tylko na parzystych krokach)
      (o % 2 === 0 || ((play || boss) && (o === 3 || o === 11))) &&
        mKalimba(fq(tones[KWM.kal[o]]), t, (o % 4 === 0 ? 0.016 : 0.011) * vol, 0.45);
      // marimba-bas
      [0, 3, 6, 10].includes(o) && mMarimba(fq(r + 12), t, 0.06 * vol, 0.4);
      o === 14 && mMarimba(fq(r + 19), t, 0.035 * vol, 0.25);
      // miękki akord pod spodem
      o === 0 && ch.forEach((n) => noteAt(fq(n + 12), t, s16 * 15, 0.005 * vol, "sine", 0, musBus, 0.25));
      // melodia (boss: gwizdek + ostrzejsza oktawa wyżej)
      if (boss) mPhrase(mel, o, (f, tt, d) => (kwWhistle(f * tm, tt, d, 0.024), mMarimba(f * tm * 2, tt, 0.012, 0.3)), t, s16);
      else {
        mPhrase(mel, o, (f, tt, d) => kwLeadNote(M.lead, f * tm, tt, d, 0.022 * vol), t, s16);
        full && barN % 8 >= 4 && mPhrase(mel, o, (f, tt) => mMarimba(f * tm * 2, tt, 0.011), t, s16);
      }
      // dzwoneczki (wafle, noc): góra akordu dwie oktawy wyżej
      M.bell && !boss && (o === 0 || o === 10) && noteAt(fq(ch[2] + 24), t, s16 * 4, 0.007 * vol, "sine", 0, musBus, 0.003);
      if (boss) {
        (o % 4 === 0 || o === 11) && mKick(t, 0.07);
        (o === 4 || o === 12) && mSnare(t, 0.035);
        mHat(t, o % 4 === 2 ? 0.013 : 0.007);
        [6, 7, 14, 15].includes(o) && mBongo(t, 0.032, o % 2 === 1);
        o === 14 && bar === 3 && [0, 1].forEach((k) => mSnare(t + k * s16 * 0.5, 0.025));
      } else if (play) {
        (o === 0 || o === 8 || (full && o === 11)) && mKick(t, 0.05);
        // klawesy na 2 i 4
        (o === 4 || o === 12) && (noiseHit(t, 0.03, 1600, 0.028, musBus), noteAt(1000, t, 0.03, 0.01, "sine", 0, musBus, 0.001));
        mHat(t, o % 4 === 2 ? 0.012 : 0.005); // grzechotka
        full && (o === 6 || o === 7 || o === 14) && mBongo(t, 0.03, o !== 6);
      } else o % 4 === 2 && noiseHit(t, 0.09, 6000, 0.008, musBus, "highpass"); // w menu tylko grzechotka
    }
    ((nextNote += s16), step++);
  }
}
function kwAmbTick() {
  const t = AC.currentTime;
  (fallG.gain.setTargetAtTime(0, t, 0.3), windG && windG.gain.setTargetAtTime(0, t, 0.3));
  if (ambOff || menuOpen) return;
  // od czasu do czasu syk pary i brzęk filiżanki
  Math.random() < 0.004 && noiseHit(t, 0.9, 5200, 0.018, ambBus, "highpass");
  Math.random() < 0.002 && (noteAt(2637, t, 0.3, 0.006, "sine", 0, ambBus, 0.003), noteAt(3520, t + 0.05, 0.25, 0.004, "sine", 0, ambBus, 0.003));
}
