// 50_kawa_sterowanie_dzwiek.js — Kraina kawy: dotyk (kwDown/kwMove/kwUp – statek idzie za palcem o tyle, o ile przesunie się palec,
// więc palec go nie zasłania), klawiatura (kwKey), opis w menu (kwMenuInfo), dźwięki (kwSfx), kawiarniana muzyka (kwMusicTick:
// swing-pop A A B A' w F z powtarzanym motywem-zaczepką, marimbą i perkusją, przy bossie d-moll i szybciej) i otoczenie (kwAmbTick: syk pary).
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
// „Kawiarniany swing-pop”: 16 kroków (szesnastki) na takt, forma A A B A' (16 taktów) w kółko.
// A: Fmaj7 – Dm7 – Gm7 – C7 (I–vi–ii–V), B: B♭maj7 – Am7 – Dm7 – C7. Melodia-zaczepka gra głos etapu (KW_MUS.lead),
// marimba odpowiada w przerwach melodii, bas skacze pryma–kwinta–oktawa z dojściem chromatycznym do następnego akordu,
// klawisze stukają na „i”, perkusja z szesnastkowym shufflem. Boss: d-moll (Dm – B♭ – Gm – A7), szybciej, bas ósemkami.
// Nuty melodii: [krok, MIDI, długość w krokach]. Etapy różnią się tonacją, tempem i barwą (KW_MUS w 47).
const KWM = {
  ch: { A: [[53, 57, 60, 64], [50, 53, 57, 60], [55, 58, 62, 65], [48, 52, 55, 58]], B: [[46, 50, 53, 57], [45, 48, 52, 55], [50, 53, 57, 60], [48, 52, 55, 58]] },
  root: { A: [41, 38, 43, 36], B: [46, 45, 38, 36] },
  // Melodia oparta na jednym krótkim motywie-zaczepce „ta-ta-ta-TAAM, ta-ta-TAAM” (C C D F – E D C),
  // powtórzonym na każdym akordzie A (sekwencja), żeby łatwo wpadał w ucho. B odpowiada dłuższymi, śpiewnymi łukami,
  // a ostatni takt B rozpędza się schodkami z powrotem do motywu.
  mel: {
    A: [
      [[0, 72, 1], [2, 72, 1], [3, 74, 1], [4, 77, 3], [8, 76, 1], [10, 74, 1], [11, 72, 3]],
      [[0, 69, 1], [2, 69, 1], [3, 72, 1], [4, 74, 3], [8, 72, 1], [10, 69, 3]],
      [[0, 70, 1], [2, 70, 1], [3, 72, 1], [4, 74, 3], [8, 77, 1], [10, 76, 1], [11, 74, 3]],
      [[0, 76, 2], [2, 74, 1], [3, 72, 1], [4, 70, 3], [8, 67, 2], [10, 70, 1], [11, 69, 1], [12, 67, 3]],
    ],
    A2: [[0, 76, 2], [2, 74, 1], [3, 72, 1], [4, 70, 2], [6, 67, 2], [8, 69, 1], [10, 70, 1], [11, 72, 1], [12, 77, 4]],
    B: [
      [[0, 74, 3], [4, 77, 1], [6, 81, 3], [10, 79, 1], [12, 77, 2], [14, 74, 2]],
      [[0, 72, 3], [4, 76, 1], [6, 79, 3], [10, 77, 1], [12, 76, 2], [14, 72, 2]],
      [[0, 74, 3], [4, 77, 1], [6, 81, 3], [10, 84, 1], [12, 81, 2], [14, 77, 2]],
      [[0, 79, 2], [2, 76, 2], [4, 72, 2], [6, 70, 2], [8, 67, 1], [10, 67, 1], [11, 69, 1], [12, 70, 1], [14, 72, 2]],
    ],
  },
  bch: [[50, 53, 57, 62], [46, 50, 53, 58], [43, 46, 50, 55], [45, 49, 52, 55]],
  broot: [38, 34, 43, 33],
  bmel: [
    [[0, 74, 1], [1, 74, 1], [2, 77, 2], [4, 74, 2], [6, 81, 2], [8, 79, 2], [10, 77, 2], [12, 76, 2], [14, 77, 2]],
    [[0, 74, 3], [4, 70, 2], [6, 74, 2], [8, 77, 4], [12, 76, 2], [14, 74, 2]],
    [[0, 79, 1], [1, 79, 1], [2, 82, 2], [4, 79, 2], [6, 86, 2], [8, 84, 2], [10, 82, 2], [12, 81, 2], [14, 79, 2]],
    [[0, 81, 4], [4, 79, 2], [6, 77, 2], [8, 76, 4], [12, 73, 4]],
  ],
};
// głos melodii etapu: f – Hz, t – czas, d – długość (s), v – głośność
function kwLeadNote(kind, f, t, d, v) {
  if (kind === "marimba") (mMarimba(f, t, v * 1.5, Math.min(0.5, d + 0.1)), d > 0.3 && mMarimba(f, t + d * 0.5, v * 0.8, 0.25));
  else if (kind === "sax") mLead(f, t, d, v * 0.75, "sawtooth", 1500);
  else if (kind === "trabka") mLead(f, t, d, v * 0.6, "square", 2100);
  else if (kind === "wibrafon") (noteAt(f, t, d + 0.5, v * 1.2, "sine", 0, musBus, 0.004), noteAt(f * 4, t, 0.08, v * 0.25, "sine", 0, musBus, 0.002));
  else (mLead(f, t, d, v, "sine", 5000), mLead(f * 2, t, d, v * 0.18, "triangle", 3000), noiseHit(t, 0.08, f * 2, v * 0.35, musBus));
}
function kwMusicTick() {
  if (!AC || !musicOn) return;
  const play = "play" === KW.mode,
    boss = play && KW.wave >= KW_WAVES,
    M = KW_MUS[play ? KW.lv : KWBG.si] || KW_MUS[0],
    tr = M.tr,
    tm = Math.pow(2, tr / 12),
    s16 = (boss ? 0.2 : play ? M.st : 0.29) / 2,
    full = play && KW.wave >= 4; // od 4. fali dochodzi marimba-odpowiedź i więcej perkusji
  for (; nextNote < AC.currentTime + 0.3;) {
    const c = nextNote,
      o = step % 16,
      barN = Math.floor(step / 16),
      bar = barN % 4,
      sec = ["A", "A", "B", "A2"][Math.floor(barN / 4) % 4],
      sw = o % 2 ? s16 * 0.22 : 0, // shuffle: co druga szesnastka później
      t = c + sw,
      fq = (m) => mF(m + tr);
    if (!musOff) {
      if (boss) {
        const ch = KWM.bch[bar],
          r = KWM.broot[bar];
        // bas ósemkami: pryma, oktawa
        o % 2 === 0 && mBass(fq(r + (o % 4 ? 12 : 0)), c, s16 * 1.7, 0.034, 900);
        // ostre akordy: 0, 3, 6, 10, 12
        [0, 3, 6, 10, 12].includes(o) && ch.forEach((n) => mPluck(fq(n + 12), c, s16 * 2.2, 0.008, "sawtooth", 2400));
        mPhrase(KWM.bmel[bar], o, (f, tt, d) => (mLead(f * tm, tt, d, 0.018, "square", 2600), mLead(f * tm * 2, tt, d, 0.006, "sawtooth", 3000)), c, s16);
        // perkusja: stopa na każdą ćwierćnutę, werbel na 2 i 4, szesnastki talerzy
        o % 4 === 0 && mKick(c, 0.085);
        (o === 4 || o === 12) && mSnare(c, 0.06);
        mHat(t, o % 2 ? 0.008 : 0.014);
        o === 14 && bar === 3 && [0, 1].forEach((k) => mSnare(c + k * s16 * 0.5, 0.035));
      } else {
        const sk = sec === "B" ? "B" : "A",
          ch = KWM.ch[sk][bar],
          r = KWM.root[sk][bar],
          nb = Math.floor((barN + 1) / 4) % 4,
          nsk = ["A", "A", "B", "A"][nb],
          nr = KWM.root[nsk][(bar + 1) % 4],
          mel = sec === "A2" && bar === 3 ? KWM.mel.A2 : KWM.mel[sk][bar],
          vol = play ? 1 : 0.7;
        // bas: pryma (0), pryma (3), kwinta (6), oktawa (8), kwinta (10), dojście półtonem do następnej prymy (14)
        const bn = { 0: r, 3: r, 6: r + 7, 8: r + 12, 10: r + 7, 14: nr + (nr > r ? -1 : 1) }[o];
        bn && mBass(fq(bn), t, s16 * (o === 0 ? 2.6 : 1.6), 0.034 * vol, 650);
        // klawisze: krótkie akordy na „i” (2, 6, 10, 14), na raz miękki akord
        (o === 2 || o === 6 || o === 10 || o === 14) && ch.forEach((n) => mPluck(fq(n + 12), t, s16 * 1.6, 0.012 * vol, "triangle", 3200));
        o === 0 && ch.forEach((n) => noteAt(fq(n), c, s16 * 14, 0.009 * vol, "sine", 0, musBus, 0.02));
        // melodia-zaczepka
        mPhrase(mel, o, (f, tt, d) => kwLeadNote(M.lead, f * tm, tt + sw, d, 0.028 * vol), c, s16);
        // przy powtórce motywu (drugie A i A') dzwoneczek marimby dubluje melodię oktawę wyżej – zaczepka zapada w pamięć
        play && (barN % 16 >= 4 && sec !== "B") && mPhrase(mel, o, (f, tt) => mMarimba(f * tm * 2, tt + sw, 0.012), c, s16);
        // w B klaszcze się na 2 i 4 (ręce zamiast werbla dodają lekkości)
        play && sec === "B" && (o === 4 || o === 12) && [0, 0.012].forEach((k) => noiseHit(t + k, 0.06, 1800, 0.022, musBus));
        // marimba odpowiada, gdy melodia trzyma ostatnią nutę (kroki 14–15)
        (full || !play) && o >= 14 && sec !== "B" && mMarimba(fq(ch[(o - 14 + 2) % 4] + 24), t, 0.026 * vol);
        // dzwoneczki (wafle, noc): góra akordu dwie oktawy wyżej
        M.bell && (o === 0 || o === 10) && noteAt(fq(ch[3] + 24), t, s16 * 4, 0.008, "sine", 0, musBus, 0.003);
        if (play) {
          (o === 0 || o === 8 || (o === 10 && bar % 2) || (full && o === 7)) && mKick(c, 0.065);
          (o === 4 || o === 12) && mSnare(t, 0.04);
          o % 2 === 0 && mHat(t, o === 14 ? 0.012 : 0.01, o === 14);
          full && o % 2 && mHat(t, 0.005);
          bar === 3 && sec === "A2" && o >= 12 && mSnare(t, 0.02 + 0.006 * (o - 12));
        } else o % 4 === 2 && noiseHit(t, 0.09, 6000, 0.008, musBus, "highpass"); // w menu tylko miotełka
      }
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
