// 27_podwodna_sterowanie.js — Podwodna twierdza: dotyk i klawiatura (tdTap, tdKey), menu budowy i ulepszeń, opis w menu gry,
// dźwięki (tdSfx), podwodna muzyka (tdMusicTick) i szum wody (tdAmbTick)
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
function tdTowerInfo(k, lv) {
  const t = TD_TOWERS[k],
    l = "ba" === k
      ? `Spowalnia o ${Math.round(100 - 100 * t.slow[lv])}% na ${t.sd[lv]} s · zasięg ${t.rng[lv]}`
      : "ko" === k
        ? `Obrażenia ${t.dmg[lv]} w obszarze · zasięg ${t.rng[lv]}`
        : `Obrażenia ${t.dmg[lv]} · zasięg ${t.rng[lv]} · co ${t.rate[lv]} s`;
  return t.d + " " + l + ".";
}
function tdArc(x, y, n) {
  const t = y < 170 ? -1 : 1,
    l = 2 === n ? [-125, -55] : 1 === n ? [-90] : [-160, -113, -67, -20];
  return l.map((l) => {
    const e = (l * Math.PI) / 180;
    return [Math.max(22, Math.min(TD_W - 22, x + 46 * Math.cos(e))), Math.max(34, Math.min(TD_H - 40, y - 10 + 46 * Math.sin(e) * t))];
  });
}
function tdOpen(kind, x, y, ref) {
  const m = { kind, x, y, ref, opts: [], pick: -1, info: ["", ""] };
  if ("pad" === kind) {
    const t = tdArc(x, y, 4);
    ((m.opts = TD_TORD.map((l, e) => {
      const c = TD_TOWERS[l];
      return {
        id: l,
        x: t[e][0],
        y: t[e][1],
        cost: String(c.cost),
        okf: () => TD.coins >= c.cost,
        act: 1,
        btn: "Zbuduj · " + c.cost,
        info: [c.n + " wieża", tdTowerInfo(l, 0)],
        fn: () => tdBuild(x, y, l),
      };
    })),
      (m.info = ["Kamienny krąg", "Wybierz wieżę. Dotknij jej jeszcze raz albo przycisku, aby zbudować."]));
  } else if ("tower" === kind) {
    const t = ref,
      l = TD_TOWERS[t.k],
      e = l.up[t.lv],
      c = tdArc(x, y, e ? 2 : 1),
      o = Math.round(0.7 * t.spent);
    ((m.info = [`${l.n} · poziom ${t.lv + 1}`, tdTowerInfo(t.k, t.lv)]),
      e &&
        m.opts.push({
          id: "up",
          ico: "⬆",
          x: c[0][0],
          y: c[0][1],
          cost: e[0] + "+" + e[1] + "◆",
          okf: () => TD.coins >= e[0] && TD.en >= e[1],
          act: 1,
          btn: "Ulepsz",
          info: [`Ulepsz do poziomu ${t.lv + 2}`, `Koszt: ${e[0]} monet i ${e[1]} energii. ` + tdTowerInfo(t.k, t.lv + 1)],
          fn: () => tdUpgrade(t),
        }),
      m.opts.push({
        id: "sell",
        ico: "✕",
        x: c[e ? 1 : 0][0],
        y: c[e ? 1 : 0][1],
        cost: "+" + o,
        okf: () => !0,
        act: 1,
        btn: "Sprzedaj · " + o,
        info: ["Sprzedaj wieżę", `Odzyskasz ${o} monet. Krąg znów będzie wolny.`],
        fn: () => tdSell(t),
      }));
  } else {
    const t = {
      alg: [
        "Gęste algi",
        `Spowalniają wrogów (oprócz meduz). Wycięcie kosztuje ${TD_ALG.cost} monet i odsłania nowy krąg pod wieżę.`,
        "Wytnij · " + TD_ALG.cost,
        () => TD.coins >= TD_ALG.cost,
        () => tdCutAlgae(ref),
      ],
      jam: ["Skalny zator", `Rozbij go za ${TD_JAM} energii, a odsłonisz nowy krąg pod wieżę.`, `Rozbij · ${TD_JAM}◆`, () => TD.en >= TD_JAM, tdBreakJam],
      ruins: [
        "Zatopione ruiny",
        `Uruchom mechanizm za ${TD_RUIN} energii: brama się otworzy, a wrogowie popłyną dłuższą drogą pod prąd.`,
        `Otwórz · ${TD_RUIN}◆`,
        () => TD.en >= TD_RUIN,
        tdToggleRuins,
      ],
      mine: [
        "Rafa-mina",
        `Pułapka przy ścieżce za ${TD_MINE.cost} monet. Wybucha, gdy ktoś podpłynie (meduzy przelatują górą).`,
        "Postaw · " + TD_MINE.cost,
        () => TD.coins >= TD_MINE.cost,
        () => tdBuyMine(ref),
      ],
    }[kind];
    ((m.info = [t[0], t[1]]),
      m.opts.push({ hidden: 1, x, y, act: 1, btn: t[2], okf: t[3], info: [t[0], t[1]], fn: t[4] }),
      (m.pick = 0));
  }
  ((TD.menu = m), tdSfx("tap"));
}
function tdPick(t) {
  const l = TD.menu;
  l && (l.pick === t ? tdDoPick() : ((l.pick = t), tdSfx("tap")));
}
function tdDoPick() {
  const t = TD.menu;
  if (!t || t.pick < 0) return;
  const l = t.opts[t.pick];
  l && l.fn && l.fn();
}
function tdTap(x, y) {
  if (popupOpen) return;
  for (let t = TDui.length - 1; t >= 0; t--) {
    const l = TDui[t];
    if (x >= l.x && x <= l.x + l.w && y >= l.y && y <= l.y + l.h) return void (l.fn && l.fn());
  }
  if (!TD.L || ("build" !== TD.mode && "wave" !== TD.mode)) return;
  const f = tdTf(),
    dx = (x - f.mx) / f.sc,
    dy = (y - f.my) / f.sc,
    L = TD.L,
    st = TD.st,
    near = (t, l, e) => Math.hypot(dx - t, dy - l) < e;
  for (const t of TD.crys) if (near(t.x, t.y - 8, 22)) return void (t.ch >= 1 ? tdCollect(t) : tdMsg("Kryształ ładuje energię…", 1.4));
  for (const t of TD.towers) if (near(t.x, t.y - 12, 19)) return void tdOpen("tower", t.x, t.y, t);
  for (const t of tdPads()) if (!tdTowerAt(t.x, t.y) && near(t.x, t.y - 4, 20)) return void tdOpen("pad", t.x, t.y, t);
  for (let t = 0; t < L.algae.length; t++) {
    const l = L.algae[t];
    if (st.alg[t] && (near(l.x, l.y - 6, 22) || near(l.pad[0], l.pad[1] - 6, 22))) return void tdOpen("alg", l.pad[0], l.pad[1], t);
  }
  if (L.jam && !st.jam && near(L.jam.x, L.jam.y - 6, 22)) return void tdOpen("jam", L.jam.x, L.jam.y, null);
  if (L.ruins && !st.ruins && (near(L.ruins.door, L.ruins.y - 4, 20) || near(L.ruins.x, L.ruins.y - 24, 24))) return void tdOpen("ruins", L.ruins.x, L.ruins.y, null);
  for (let t = 0; t < L.mines.length; t++) if (!st.mines[t] && near(L.mines[t][0], L.mines[t][1], 16)) return void tdOpen("mine", L.mines[t][0], L.mines[t][1], t);
  TD.menu = null;
}
function tdKey(e) {
  const t = e.code;
  if ("Escape" === t || "KeyP" === t) return (e.preventDefault(), void (TD.menu ? (TD.menu = null) : openMenu("pause")));
  if (!TD.L) return void ("Enter" === t && (e.preventDefault(), tdStart(Math.min(TDS.unl, TD_LEVELS.length) - 1)));
  ("Space" === t || "Enter" === t) && (e.preventDefault(), TD.menu && TD.menu.pick >= 0 ? tdDoPick() : tdStartWave());
  "KeyF" === t && (TD.speed = 1 === TD.speed ? 2 : 1);
}
// Prawy panel menu gry (Przygoda) w tym biomie
function tdMenuInfo() {
  ["chalWrap", "rstWrap"].forEach((t) => $(t) && ($(t).style.display = "none"));
  $("bMist") && ($("bMist").style.display = "none");
  const t = TDS.won.filter(Boolean).length,
    l = [];
  (l.push(`<span class="tag">🔱 ${t}/3 map</span>`),
    l.push(`<span class="tag">${ICO.hat}${discCount()}/${HATN}</span>`),
    ($("minfo").innerHTML = l.join("")),
    ($("msec").innerHTML = TD_LEVELS.map((t, l) => {
      const e = TDS.won[l];
      return `<div class="srow${e ? " ok" : ""}"><span>${["🪸", "🏛️", "🌊"][l]}</span>${t.name}<b>${e ? (TDS.perf[l] ? "★" : "✓") : (TDS.best[l] || 0) + "/" + t.waves}</b></div>`;
    }).join("") + TD_HATS.map((t) => `<div class="srow${HS.disc[t.id] ? " ok" : ""}"><span>🎩</span>${HD[t.id] ? HD[t.id].n : t.id}<b>${HS.disc[t.id] ? "✓" : "–"}</b></div>`).join("")),
    ($("mkeys").innerHTML = isTouch
      ? "Dotknij kręgu – zbuduj wieżę · dotknij wieży – ulepsz<br>▶ Fala – start · x2 – szybciej"
      : "Klik w krąg – wieża · Spacja – start fali<br>F – szybciej · Esc lub P – menu"));
}
// ---------- dźwięk ----------
const TDsfxT = {};
function tdSfx(t) {
  if (!AC || sfxOff) return;
  const l = AC.currentTime;
  if (TDsfxT[t] && l - TDsfxT[t] < 0.06) return;
  TDsfxT[t] = l;
  const n = (t, e, c, o, i, a) => noteAt(t, l + (a || 0), e, c, o, i);
  "kr" === t
    ? (n(1320, 0.12, 0.035, "sine", 1760), n(2640, 0.08, 0.012, "sine"))
    : "ko" === t
      ? (noiseHit(l, 0.06, 1400, 0.05), n(300, 0.1, 0.04, "triangle", 180))
      : "ba" === t
        ? n(380, 0.16, 0.05, "sine", 900)
        : "st" === t
          ? (n(880, 0.18, 0.03, "triangle", 660), n(1760, 0.12, 0.01, "sine"))
          : "pop" === t
            ? (n(700, 0.08, 0.05, "sine", 1400), n(1100, 0.06, 0.03, "sine", 1800, 0.04))
            : "puff" === t
              ? n(200, 0.25, 0.06, "sine", 420)
              : "bossdie" === t
                ? ([392, 523, 659, 784].forEach((t, l) => n(t, 0.4, 0.07, "triangle", 0, 0.08 * l)), noiseHit(l, 0.4, 600, 0.08))
                : "boss" === t
                  ? (n(110, 0.9, 0.12, "sawtooth", 82), n(164, 0.9, 0.05, "triangle", 123))
                  : "stun" === t
                    ? (n(240, 0.4, 0.06, "sine", 120), noiseHit(l, 0.3, 500, 0.04))
                    : "hurt" === t
                      ? (n(330, 0.3, 0.08, "triangle", 160), noiseHit(l, 0.15, 900, 0.05))
                      : "boom" === t
                        ? (noiseHit(l, 0.35, 380, 0.16), n(120, 0.35, 0.12, "sine", 50))
                        : "build" === t
                          ? (n(260, 0.12, 0.09, "triangle", 200), n(520, 0.1, 0.04, "sine", 0, 0.06))
                          : "upg" === t
                            ? [523, 659, 784, 1046].forEach((t, l) => n(t, 0.22, 0.05, "triangle", 0, 0.06 * l))
                            : "coin" === t
                              ? (n(988, 0.08, 0.05, "triangle"), n(1318, 0.12, 0.05, "triangle", 0, 0.06))
                              : "crys" === t
                                ? [880, 1108, 1318, 1760].forEach((t, l) => n(t, 0.25, 0.05, "sine", 0, 0.05 * l))
                                : "cut" === t
                                  ? (noiseHit(l, 0.12, 3e3, 0.06), noiseHit(l + 0.08, 0.1, 2400, 0.05))
                                  : "wave" === t
                                    ? (n(294, 0.5, 0.07, "triangle", 0), n(440, 0.5, 0.05, "triangle", 0, 0.12), n(587, 0.6, 0.05, "triangle", 0, 0.24))
                                    : "clear" === t
                                      ? [587, 740, 880].forEach((t, l) => n(t, 0.3, 0.06, "triangle", 0, 0.1 * l))
                                      : "lose" === t
                                        ? [440, 370, 311, 247].forEach((t, l) => n(t, 0.45, 0.06, "triangle", 0, 0.16 * l))
                                        : "tap" === t && n(660, 0.05, 0.03, "sine", 880);
}
const TDM_CH = [
    [146.83, 220, 261.63, 349.23],
    [116.54, 174.61, 233.08, 293.66],
    [130.81, 196, 261.63, 329.63],
    [110, 164.81, 220, 277.18],
  ],
  TDM_MEL = [
    [587.33, 0, 0, 698.46, 0, 0, 880, 0, 783.99, 0, 698.46, 0, 587.33, 0, 0, 0],
    [698.46, 0, 0, 587.33, 0, 0, 466.16, 0, 523.25, 0, 587.33, 0, 0, 0, 0, 0],
    [523.25, 0, 0, 659.25, 0, 0, 783.99, 0, 1046.5, 0, 987.77, 0, 783.99, 0, 0, 0],
    [554.37, 0, 0, 659.25, 0, 0, 880, 0, 659.25, 0, 554.37, 0, 440, 0, 0, 0],
  ];
function tdMusicTick() {
  if (!AC || !musicOn) return;
  const t = 0.28,
    l = TD.L && "wave" === TD.mode,
    e = l && TD.enemies.some((t) => "boss" === t.t);
  for (; nextNote < AC.currentTime + 0.3;) {
    const c = nextNote,
      o = step % 16,
      i = Math.floor(step / 16) % 4,
      a = TDM_CH[i];
    if (!musOff) {
      (0 === o && a.forEach((l) => noteAt(l, c, 15 * t, 0.011, "sine", 0, musBus, 0.8)),
        o % 2 == 0 && noteAt(2 * a[(o / 2) % 4], c, 0.9, 0.02, "sine", 0, musBus, 0.02),
        o % 8 == 0 && noteAt(a[0] / 2, c, 1.6, 0.07, "sine", 0, musBus, 0.03));
      const r = Math.floor(step / 64) % 2 ? TDM_MEL[(i + 1) % 4][o] : TDM_MEL[i][o];
      (r && (noteAt(r, c, 0.8, 0.032, "triangle", 0, musBus, 0.01), noteAt(2 * r, c + 0.14, 0.45, 0.007, "sine", 0, musBus, 0.01)),
        l && o % 4 == 2 && noiseHit(c, 0.05, 5200, 0.012, musBus, "highpass"),
        l && o % 8 == 4 && noteAt(a[0], c, 0.3, 0.05, "sine", a[0] / 2, musBus, 0.005),
        e && o % 2 == 0 && noteAt(a[0] / 2, c, 0.22, 0.06, "triangle", 0, musBus, 0.005));
    }
    ((nextNote += t), step++);
  }
}
function tdAmbTick() {
  const t = AC.currentTime;
  (fallG.gain.setTargetAtTime(menuOpen ? 0.03 : 0.06, t, 0.4),
    windG.gain.setTargetAtTime(0, t, 0.3),
    !ambOff && Math.random() < 0.006 && noteAt(500 + 500 * Math.random(), t, 0.14, 0.015, "sine", 1100 + 600 * Math.random(), ambBus, 0.005));
}
