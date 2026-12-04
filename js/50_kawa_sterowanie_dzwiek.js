// 50_kawa_sterowanie_dzwiek.js — Kraina kawy: dotyk (kwDown/kwMove/kwUp – statek idzie za palcem o tyle, o ile przesunie się palec,
// więc palec go nie zasłania), klawiatura (kwKey), opis w menu (kwMenuInfo), dźwięki (kwSfx), kawiarniana muzyka (kwMusicTick:
// swing ii–V–I w F, przy bossie mollowo i szybciej) i otoczenie (kwAmbTick: syk pary).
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
function kwSfx(t) {
  if (!AC || sfxOff) return;
  const l = AC.currentTime,
    gap = { shoot: 0.09, hit: 0.05, enshot: 0.07, pop: 0.04, bean: 0.05 }[t] || 0.06;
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
    case "pop":
      (n(620, 0.1, 0.05, "sine", 1300), noiseHit(l, 0.05, 2400, 0.025));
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
const kwMf = (m) => 440 * Math.pow(2, (m - 69) / 12),
  // akordy (MIDI) i linia basu (8 ósemek na takt): Gm7 – C7 – Fmaj7 – Dm7; przy bossie Dm – B – Gm – A7
  KWM = {
    ch: [[55, 58, 62, 65], [52, 55, 58, 62], [53, 57, 60, 64], [50, 53, 57, 60]],
    bass: [[43, 0, 47, 0, 50, 0, 49, 0], [36, 0, 40, 0, 43, 0, 40, 0], [41, 0, 45, 0, 48, 0, 39, 0], [38, 0, 41, 0, 45, 0, 42, 0]],
    mel: [
      [74, 0, 72, 70, 0, 69, 0, 67],
      [70, 0, 72, 0, 74, 72, 0, 0],
      [72, 0, 69, 0, 65, 0, 67, 69],
      [72, 0, 0, 74, 77, 0, 74, 0],
    ],
    bch: [[50, 53, 57, 62], [46, 50, 53, 58], [43, 46, 50, 55], [45, 49, 52, 55]],
    bbass: [[38, 0, 38, 45, 38, 0, 45, 43], [34, 0, 34, 41, 34, 0, 41, 38], [31, 0, 31, 38, 31, 0, 38, 41], [33, 0, 33, 40, 33, 0, 37, 40]],
    bmel: [[74, 0, 77, 0, 81, 0, 79, 77], [74, 0, 70, 0, 74, 77, 0, 0], [79, 0, 77, 74, 0, 70, 0, 74], [73, 0, 76, 0, 79, 0, 81, 0]],
  };
// każdy etap ma własną tonację, tempo i barwę melodii (KW_MUS w 47); nocą dzwoneczki
function kwMusicTick() {
  if (!AC || !musicOn) return;
  const play = "play" === KW.mode,
    boss = play && KW.wave >= KW_WAVES,
    M = KW_MUS[play ? KW.lv : KWBG.si] || KW_MUS[0],
    tr = M.tr,
    st = boss ? 0.2 : play ? M.st : 0.29;
  for (; nextNote < AC.currentTime + 0.3;) {
    const c = nextNote,
      o = step % 8,
      bar = Math.floor(step / 8) % 4,
      ch = (boss ? KWM.bch : KWM.ch)[bar],
      b = (boss ? KWM.bbass : KWM.bass)[bar][o],
      m = (boss ? KWM.bmel : KWM.mel)[bar][o],
      sw = o % 2 ? st * 0.16 : 0; // swing: druga ósemka trochę później
    if (!musOff) {
      b && noteAt(kwMf(b + tr), c + sw, st * 1.6, 0.07, "triangle", 0, musBus, 0.006);
      // „rhodes”: akord na raz i na „i” po trzech
      (o === 0 || o === 3 || (boss && o === 6)) && ch.forEach((f) => (noteAt(kwMf(f + tr), c + sw, st * 2.4, 0.016, "sine", 0, musBus, 0.01), noteAt(kwMf(f + tr + 12), c + sw, st * 1.2, 0.005, "triangle", 0, musBus, 0.01)));
      // dzwoneczki: górny dźwięk akordu dwie oktawy wyżej, cicho
      M.bell && !boss && (o === 0 || o === 5) && noteAt(kwMf(ch[3] + tr + 24), c + sw, st * 2, 0.007, "sine", 0, musBus, 0.004);
      // melodia w drugiej połowie pętli (żeby się nie nudziła)
      m && (Math.floor(step / 32) % 2 || boss) && (noteAt(kwMf(m + tr), c + sw, st * 1.4, "square" === M.lead ? 0.012 : 0.03, boss ? "sine" : M.lead, 0, musBus, 0.004), noteAt(kwMf(m + tr + 12), c + sw, st * 0.6, 0.008, "triangle", 0, musBus, 0.004));
      // miotełki i stopa
      if (play) {
        noiseHit(c + sw, 0.06, 6500, o % 2 ? 0.01 : 0.016, musBus, "highpass");
        (o === 0 || o === 4) && noteAt(120, c, 0.12, boss ? 0.09 : 0.06, "sine", 50, musBus, 0.003);
        (o === 2 || o === 6) && noiseHit(c, 0.1, 1700, boss ? 0.04 : 0.025, musBus);
      }
    }
    ((nextNote += st), step++);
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
