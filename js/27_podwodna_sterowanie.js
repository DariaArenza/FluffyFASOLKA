// 27_podwodna_sterowanie.js — Podwodna twierdza: dotyk i klawiatura (tdTap, tdKey), menu budowy i ulepszeń, opis w menu gry,
// dźwięki (tdSfx), podwodna muzyka (tdMusicTick) i szum wody (tdAmbTick)
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Statystyki wieży słowami (pełny opis po rozwinięciu chmurki)
function tdTowerStats(k, lv) {
  const t = TD_TOWERS[k],
    v = (key) => t[key][lv],
    pc = (f) => Math.round(100 - 100 * f),
    rg = () => (v("rng") >= TD_ALL ? "cała mapa" : v("rng")),
    stats = {
      kr: () => `Obrażenia ${v("dmg")} co ${v("rate")} s · zasięg ${v("rng")}` + (v("multi") > 1 ? ` · ${v("multi")} cele naraz` : ""),
      ko: () => `Obrażenia ${v("dmg")} w obszarze ${v("spl")} co ${v("rate")} s · zasięg ${v("rng")}` + (v("kslow") ? ` · spowalnia o ${pc(v("kslow"))}%` : ""),
      ba: () => `Spowalnia o ${pc(v("slow"))}% na ${v("sd")} s · zasięg ${v("rng")}` + (v("bspl") ? " · bańka pęka na sąsiadów" : "") + (v("weak") ? ` · +${Math.round(100 * v("weak"))}% obrażeń` : ""),
      st: () => `Obrażenia ${v("dmg")} co ${v("rate")} s · zasięg: ${rg()}` + (v("pierce") ? " · przebija pancerz" : "") + (v("crit") ? ` · co ${v("crit")}. strzał ×2` : ""),
      fa: () => `Daje ${lv >= TD_LVMAX - 1 ? 2 : 1}◆ co ${v("gen")} s w czasie fali · najwyżej ${lv >= TD_LVMAX - 1 ? TD_FARM_CAP_M : TD_FARM_CAP}◆ na falę`,
      uk: () => `Obrażenia ${v("dmg")} w obszarze + trucizna ${v("poi")}/s · zasięg ${v("rng")}`,
      wir: () => `Obrażenia ${v("dmg")} wszystkim w zasięgu ${v("rng")} co ${v("rate")} s · spowalnia o ${pc(v("slow"))}%`,
      lm: () => `Obrażenia ${v("dmg")} · przeskakuje na ${v("chain")} cele · zasięg: ${rg()}`,
      lod: () => `Obrażenia ${v("dmg")} · zamraża na ${v("frz")} s · zasięg ${v("rng")}`,
      jez: () => `Obrażenia ${v("dmg")} co ${v("rate")} s · ${v("multi")} cele naraz · zasięg ${v("rng")}`,
      grad: () => `${v("multi")} muszelki po ${v("dmg")} obrażeń w obszarze ${v("spl")} co ${v("rate")} s · zasięg ${v("rng")}`,
      gab: () => `Obrażenia ${v("dmg")} w obszarze ${v("spl")} · spowalnia o ${pc(v("kslow"))}% na ${v("sd")} s · zasięg ${v("rng")}`,
      wul: () => `Obrażenia ${v("dmg")} w obszarze ${v("spl")} + oparzenie ${v("poi")}/s co ${v("rate")} s · zasięg: ${rg()}`,
      gej: () => `Obrażenia ${v("dmg")} co ${v("rate")} s · odrzuca o ${v("kb")} · zasięg: ${rg()}`,
    }[k];
  return stats ? stats() : `Obrażenia ${v("dmg")} · zasięg: ${rg()} · co ${v("rate")} s`;
}
// Pozycje n przycisków na łuku nad (albo pod, przy górnej krawędzi) kręgiem; cały łuk przesuwa się, żeby zmieścić się na ekranie
function tdArc(x, y, n) {
  const flip = y < 170 ? -1 : 1,
    rad = n > 4 ? 60 : n > 3 ? 50 : 46,
    angles = { 1: [-90], 2: [-125, -55], 3: [-150, -90, -30], 4: [-160, -113, -67, -20], 5: [-174, -132, -90, -48, -6] }[n];
  const pos = angles.map((deg) => {
    const a = (deg * Math.PI) / 180;
    return [x + rad * Math.cos(a), Math.max(34, Math.min(TD_H - 40, y - 10 + rad * Math.sin(a) * flip))];
  });
  const lo = Math.min(...pos.map((p) => p[0])),
    hi = Math.max(...pos.map((p) => p[0])),
    shift = lo < 22 ? 22 - lo : hi > TD_W - 22 ? TD_W - 22 - hi : 0;
  return pos.map(([px, py]) => [px + shift, py]);
}
// Otwiera menu: kind = pad / tower / alg / jam / ruins / mine. Menu z jedną akcją ma ukrytą opcję wybraną od razu.
function tdOpen(kind, x, y, ref) {
  const m = { kind, x, y, ref, opts: [], pick: -1, info: ["", ""] };
  if (kind === "pad") {
    const pos = tdArc(x, y, TD_TORD.length);
    m.opts = TD_TORD.map((id, i) => {
      const t = TD_TOWERS[id];
      return {
        id,
        x: pos[i][0],
        y: pos[i][1],
        cost: String(t.cost),
        okf: () => TD.coins >= t.cost,
        act: 1,
        btn: "Zbuduj · " + t.cost,
        info: { t: t.n + " wieża", k: id, lv: 0 },
        fn: () => tdBuild(x, y, id),
      };
    });
    m.info = { t: "Kamienny krąg", x: "Wybierz wieżę. Dotknij jej jeszcze raz albo przycisku, aby zbudować." };
  } else if (kind === "tower") {
    const w = ref,
      t = TD_TOWERS[w.k],
      up = t.up[w.lv],
      mix = tdCanMerge(w),
      pos = tdArc(x, y, (up ? 1 : 0) + (mix ? 1 : 0) + 1),
      back = tdRefund(w);
    let slot = 0;
    m.info = { t: `${t.n} · poziom ${w.lv + 1}/${TD_LVMAX}`, k: w.k, lv: w.lv, kills: t.farm ? undefined : w.kills || 0 };
    if (up)
      m.opts.push({
        id: "up",
        ico: "⬆",
        x: pos[slot][0],
        y: pos[slot++][1],
        cost: up[0] + (up[1] ? "+" + up[1] + "◆" : ""),
        okf: () => TD.coins >= up[0] && TD.en >= up[1],
        act: 1,
        btn: "Ulepsz · " + up[0] + (up[1] ? " +" + up[1] + "◆" : ""),
        info: { t: `Ulepsz do poziomu ${w.lv + 2}/${TD_LVMAX}`, k: w.k, lv: w.lv + 1, up: 1 },
        fn: () => tdUpgrade(w),
      });
    if (mix) {
      const near = tdMergeNear(w),
        around = tdMergeAround(w),
        res = [...new Set(near.map((o) => TD_TOWERS[o.k].n + " → " + TD_TOWERS[tdMixOf(w.k, o.k)].n))];
      m.opts.push({
        id: "mix",
        ico: "✦",
        x: pos[slot][0],
        y: pos[slot++][1],
        cost: TD_MERGE + "◆",
        okf: () => TD.en >= TD_MERGE && near.length > 0,
        act: 1,
        btn: "Połącz · " + TD_MERGE + "◆",
        info: {
          t: "Połącz z sąsiednią wieżą",
          x:
          near.length
            ? `Za ${TD_MERGE}◆ dwie wieże na poziomie ${w.lv + 1} zmutują w nową na poziomie ${w.lv + 1}. Z: ` + res.join(" · ")
            : around.length
              ? `Łączyć można tylko wieże na tym samym poziomie. Ulepsz sąsiednią wieżę do poziomu ${w.lv + 1} (albo tę do jej poziomu).`
              : `Postaw obok drugą wieżę na tym samym poziomie – za ${TD_MERGE}◆ zmutują w nową, silniejszą.`,
        },
        fn: () => tdMergeStart(w),
      });
    }
    const p = pos[slot];
    m.opts.push({
      id: "sell",
      ico: "✕",
      x: p[0],
      y: p[1],
      cost: "+" + back,
      act: 1,
      btn: "Sprzedaj · " + back,
      info: { t: "Sprzedaj wieżę", x: back === w.spent ? `Postawiona w tej przerwie – odzyskasz wszystkie ${back} monet.` : `Odzyskasz ${back} monet. Krąg znów będzie wolny.` },
      fn: () => tdSell(w),
    });
  } else {
    const [title, text, btn, okf, fn] = {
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
        tdOpenRuins,
      ],
      mine: [
        "Rafa-mina",
        `Pułapka przy ścieżce za ${TD_MINE.cost} monet. Wybucha, gdy ktoś podpłynie (meduzy przelatują górą).`,
        "Postaw · " + TD_MINE.cost,
        () => TD.coins >= TD_MINE.cost,
        () => tdBuyMine(ref),
      ],
    }[kind];
    m.info = { t: title, x: text };
    m.opts.push({ hidden: 1, x, y, act: 1, btn, okf, info: m.info, fn });
    m.pick = 0;
  }
  TD.menu = m;
  tdSfx("tap");
}
function tdPick(i) {
  const m = TD.menu;
  if (!m) return;
  if (m.pick === i) tdDoPick();
  else {
    m.pick = i;
    tdSfx("tap");
  }
}
function tdDoPick() {
  const m = TD.menu,
    o = m && m.pick >= 0 && m.opts[m.pick];
  if (o && o.fn) o.fn();
}
// Dotyk/klik w punkcie ekranu (x, y)
function tdTap(x, y) {
  if (popupOpen) return;
  // pauza przez okienko opisu stworów (`45`): dotknięcie gry tylko zamyka okienko, niczego nie buduje
  if (tdInfoPaused()) return void tdInfoClose();
  // przyciski interfejsu – od narysowanego najpóźniej
  for (let i = TDui.length - 1; i >= 0; i--) {
    const b = TDui[i];
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return void (b.fn && b.fn());
  }
  if (!TD.L || (TD.mode !== "build" && TD.mode !== "wave")) return;
  const f = tdTf(),
    mx = (x - f.mx) / f.sc,
    my = (y - f.my) / f.sc,
    L = TD.L,
    st = TD.st,
    near = (px, py, r) => Math.hypot(mx - px, my - py) < r;
  const towerHit = (w) => Math.abs(mx - w.x) < 22 && my > w.y - 52 && my < w.y + 10;
  // tryb łączenia: dotknięcie sąsiedniej wieży łączy, wszystko inne anuluje
  if (TD.merge) {
    const a = TD.merge,
      b = tdMergeNear(a).find(towerHit);
    TD.merge = null;
    if (b) return void tdMerge(a, b);
    if (!towerHit(a)) tdMsg("Łączenie anulowane", 1.2);
    return;
  }
  if (TD.mode === "wave" && TD.power && near(L.mouse[0], L.mouse[1] - 10, 24)) return void tdMousePower();
  // wieża: cały prostokąt od kręgu do czubka; krąg: także znak „+” nad nim
  for (const w of TD.towers) if (towerHit(w)) return void tdOpen("tower", w.x, w.y, w);
  for (const p of tdPads()) if (!tdTowerAt(p.x, p.y) && Math.abs(mx - p.x) < 24 && my > p.y - 28 && my < p.y + 12) return void tdOpen("pad", p.x, p.y, p);
  for (let i = 0; i < L.algae.length; i++) {
    const a = L.algae[i];
    if (st.alg[i] && (near(a.x, a.y - 6, 22) || near(a.pad[0], a.pad[1] - 6, 22))) return void tdOpen("alg", a.pad[0], a.pad[1], i);
  }
  if (L.jam && !st.jam && near(L.jam.x, L.jam.y - 6, 22)) return void tdOpen("jam", L.jam.x, L.jam.y, null);
  if (L.ruins && !st.ruins && (near(L.ruins.door, L.ruins.y - 4, 20) || near(L.ruins.x, L.ruins.y - 24, 24))) return void tdOpen("ruins", L.ruins.x, L.ruins.y, null);
  for (let i = 0; i < L.mines.length; i++) if (!st.mines[i] && near(L.mines[i][0], L.mines[i][1], 16)) return void tdOpen("mine", L.mines[i][0], L.mines[i][1], i);
  TD.menu = null;
}
function tdKey(e) {
  const k = e.code;
  if (tdInfoPaused()) return void (k === "Escape" && (e.preventDefault(), tdInfoClose()));
  if (k === "Escape" || k === "KeyP") {
    e.preventDefault();
    if (TD.merge) TD.merge = null;
    else if (TD.menu) TD.menu = null;
    else openMenu("pause");
    return;
  }
  if (!TD.L) {
    if (k === "Enter") {
      e.preventDefault();
      tdStart(Math.min(TDS.unl, TD_LEVELS.length) - 1);
    }
    return;
  }
  if (k === "Space" || k === "Enter") {
    e.preventDefault();
    if (TD.menu && TD.menu.pick >= 0) tdDoPick();
    else tdStartWave();
  }
  if (k === "KeyM") tdMousePower();
  if (k === "KeyF") (TD.speed = TD.speed === 1 ? 2 : TD.speed === 2 ? 4 : 1), tdSfx("fast");
}
// Prawy panel menu gry (Przygoda) w tym biomie
function tdMenuInfo() {
  for (const id of ["chalWrap", "rstWrap", "bMist", "modesIntro"]) if ($(id)) $(id).style.display = "none";
  if ($("modesTD")) $("modesTD").style.display = "";
  const won = TDS.won.filter(Boolean).length;
  $("minfo").innerHTML = `<span class="tag">🔱 ${won}/${TD_LEVELS.length} map</span><span class="tag">${ICO.hat}${discCount()}/${HATN}</span>`;
  $("msec").innerHTML =
    TD_LEVELS.map((L, i) => {
      const ok = TDS.won[i];
      return `<div class="srow${ok ? " ok" : ""}"><span>${["🪸", "🏛️", "🌊", "🌿", "🐙"][i] || "🌊"}</span>${L.name}<b>${ok ? (TDS.perf[i] ? "★" : "✓") : (TDS.best[i] || 0) + "/" + L.waves}</b></div>`;
    }).join("") +
    TD_HATS.map((h) => `<div class="srow${HS.disc[h.id] ? " ok" : ""}"><span>🎩</span>${HD[h.id] ? HD[h.id].n : h.id}<b>${HS.disc[h.id] ? "✓" : "–"}</b></div>`).join("");
  $("mkeys").innerHTML = isTouch
    ? "Dotknij kręgu – zbuduj wieżę · dotknij wieży – ulepsz lub połącz<br>Dotknij myszki w czasie fali – bańka ochronna"
    : "Klik w krąg – wieża · klik w wieżę – ulepsz lub połącz<br>Spacja – start fali · M – bańka · F – szybciej · Esc lub P – menu";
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
          ? (n(990, 0.22, 0.035, "triangle", 440), n(1980, 0.14, 0.012, "sine"), n(140, 0.2, 0.05, "sine", 70), noiseHit(l, 0.05, 2600, 0.03))
          : "pop" === t
            ? (n(700, 0.08, 0.05, "sine", 1400), n(1100, 0.06, 0.03, "sine", 1800, 0.04))
            : "puff" === t
              ? n(200, 0.25, 0.06, "sine", 420)
              : "ink" === t
                ? (n(150, 0.35, 0.06, "sine", 70), noiseHit(l, 0.3, 300, 0.05))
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
  // ---- dodatkowe dźwięki (czytelniej jako osobny słownik) ----
  const more = {
    // moc myszki: miękkie „wsss” i wznoszące się bąbelki
    power: () => {
      noiseHit(l, 0.5, 1800, 0.05);
      n(220, 0.6, 0.06, "sine", 660);
      [784, 988, 1175, 1568].forEach((f, i) => n(f, 0.18, 0.04, "sine", 1.5 * f, 0.12 + 0.07 * i));
    },
    // nasiono koralowe spada: mokry plusk
    spl: () => (noiseHit(l, 0.12, 900, 0.05), n(180, 0.12, 0.04, "sine", 90)),
    // bąbelek trafia i oblepia wroga
    slow: () => (n(500, 0.1, 0.035, "sine", 1100), n(900, 0.08, 0.02, "sine", 1500, 0.05)),
    // kryształ energii naładowany – cichy dzwoneczek
    ready: () => (n(1568, 0.3, 0.025, "sine"), n(2093, 0.35, 0.018, "sine", 0, 0.08)),
    // za mało monet / energii
    nope: () => (n(260, 0.12, 0.05, "triangle", 220), n(196, 0.16, 0.05, "triangle", 170, 0.1)),
    // wybór mapy / start obrony
    start: () => [392, 523, 659].forEach((f, i) => (n(f, 0.35, 0.05, "triangle", 0, 0.09 * i), n(2 * f, 0.2, 0.012, "sine", 0, 0.09 * i))),
    // przełączenie szybkości
    fast: () => n(TD.speed > 1 ? 260 * TD.speed : 780, 0.1, 0.04, "sine", TD.speed > 1 ? 520 * TD.speed : 390),
    // podwodna fanfara wygranej
    win: () => {
      [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => n(f, i > 4 ? 0.6 : 0.25, 0.055, "triangle", 0, 0.11 * i));
      [1568, 2093, 2637].forEach((f, i) => n(f, 0.4, 0.015, "sine", 0, 0.8 + 0.1 * i));
    },
    // śpiew wieloryba w oddali, gdy przepływa żółw albo wielka płaszczka
    whale: () => {
      n(196, 1.6, 0.03, "sine", 147, 0);
      n(233, 1.4, 0.022, "sine", 294, 1.2);
    },
  }[t];
  more && more();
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
    e = l && TD.enemies.some((t) => TD_EN[t.t].boss);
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
