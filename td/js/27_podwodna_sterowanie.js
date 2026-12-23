// 27_podwodna_sterowanie.js — Little Bean Defense: dotyk i klawiatura (tdTap, tdKey), menu budowy i ulepszeń, opis w menu gry. Dźwięki – 29, muzyka – 29b.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Statystyki wieży słowami (pełny opis po rozwinięciu chmurki)
function tdTowerStats(k, lv) {
  const t = TD_TOWERS[k],
    v = (key) => t[key][lv],
    pc = (f) => Math.round(100 - 100 * f),
    stats = {
      kry: () => `Obrażenia ${v("dmg")} co ${tdNum(v("rate"))} s w jeden cel · zasięg ${v("rng")}` + (v("pierce") ? " · przebija pancerz" : ""),
      grom: () => `Piorun ${v("dmg")} obrażeń, przeskakuje na ${v("chain")} stwory (każdy następny 70%) co ${tdNum(v("rate"))} s · zasięg ${v("rng")}`,
      wia: () => `Spowalnia wszystkie stwory w zasięgu ${v("rng")} o ${pc(v("slow"))}%, jeszcze ${tdNum(TD_WIA_LAST)} s po wyjściu z zasięgu` + (v("weak") ? ` · +${Math.round(100 * v("weak"))}% obrażeń od wszystkich wież` : ""),
      alt: () => `Wieże w zasięgu ${v("rng")} mają o ${Math.round(100 * v("haste"))}% krótszą przerwę między strzałami` + (v("amp") ? ` · +${Math.round(100 * v("amp"))}% obrażeń` : ""),
      pod: () => `Obrażenia ${v("dmg")} co ${tdNum(v("rate"))} s · cofa stwora o ${v("kb")} (ciężkie spowalnia o ${pc(v("hslow"))}%)` + (lv >= 3 ? " · także stwory obok" : "") + ` · zasięg ${v("rng")}`,
    }[k];
  return stats ? stats() : `Obrażenia ${v("dmg")} · zasięg: ${v("rng")} · co ${v("rate")} s`;
}
// Pozycje n przycisków na łuku nad (albo pod, przy górnej krawędzi) kręgiem; cały łuk przesuwa się, żeby zmieścić się na ekranie
function tdArc(x, y, n) {
  const V = tdView(), // widoczny wycinek mapy (kamera)
    flip = y - V.y0 < (n > 4 ? 143 : 110) ? -1 : 1,
    // menu budowy (5 wież): jeden szeroki łuk, żeby wieże i ceny nie zachodziły na siebie
    rad = n > 4 ? 70 : n > 3 ? 50 : 46,
    angles = { 1: [-90], 2: [-125, -55], 3: [-150, -90, -30], 4: [-160, -113, -67, -20], 5: [-180, -135, -90, -45, 0] }[n];
  const pos = angles.map((deg) => {
    const a = (deg * Math.PI) / 180;
    return [x + rad * Math.cos(a), Math.max(V.y0 + 40, Math.min(V.y1 - 64, y - 10 + rad * Math.sin(a) * flip))];
  });
  const lo = Math.min(...pos.map((p) => p[0])),
    hi = Math.max(...pos.map((p) => p[0])),
    shift = lo < V.x0 + 22 ? V.x0 + 22 - lo : hi > V.x1 - 22 ? V.x1 - 22 - hi : 0;
  return pos.map(([px, py]) => [px + shift, py]);
}
// Otwiera menu: kind = pad / tower / swap. Menu z jedną akcją ma ukrytą opcję wybraną od razu.
// quiet – bez dźwięku
function tdOpen(kind, x, y, ref, quiet) {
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
        info: { t: /owa$/.test(t.n) ? t.n + " wieża" : t.n, k: id, lv: 0 },
        fn: () => tdBuild(x, y, id),
      };
    });
    m.info = { t: "Kamienny krąg", x: "Dotknij wieży, żeby zobaczyć opis." };
  } else if (kind === "tower") {
    const w = ref,
      t = TD_TOWERS[w.k],
      up = t.up[w.lv],
      pos = tdArc(x, y, (up ? 1 : 0) + 1),
      back = tdRefund(w),
      backEn = tdRefundEn(w);
    let slot = 0;
    m.info = { t: `${t.n} · poziom ${w.lv + 1}/${t.lvMax}`, k: w.k, lv: w.lv, kills: t.aura ? undefined : w.kills || 0 };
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
        info: { t: `Ulepsz do poziomu ${w.lv + 2}/${t.lvMax}`, k: w.k, lv: w.lv + 1, up: 1 },
        fn: () => tdUpgrade(w),
      });
    const p = pos[slot];
    m.opts.push({
      id: "sell",
      ico: "✕",
      x: p[0],
      y: p[1],
      cost: "+" + back,
      act: 1,
      btn: "Sprzedaj · " + back,
      info: { t: "Sprzedaj wieżę", x: (back === w.spent ? `Postawiona w tej przerwie – odzyskasz wszystkie ${back} monet` : `Odzyskasz ${back} monet`) + (backEn ? ` i ${backEn}◆.` : tdMaster(w) ? ". Energia ◆ nie wraca." : ".") + (back === w.spent ? "" : " Krąg znów będzie wolny.") },
      fn: () => tdSell(w),
    });
  } else {
    const [title, text, btn, okf, fn] = {
      swap: [
        "Wymiana monet na energię",
        `Kup 1◆ za ${tdSwapCost()} monet. Każda kolejna wymiana w tej grze kosztuje o ${TD_SWAP_UP} więcej.` + (TD.en >= TD_EN_MAX ? ` Energia pełna (${TD_EN_MAX}◆).` : ""),
        `Kup 1◆ · ${tdSwapCost()}`,
        () => TD.coins >= tdSwapCost() && TD.en < TD_EN_MAX,
        tdSwapEn,
      ],
    }[kind];
    m.info = { t: title, x: text };
    m.opts.push({ hidden: 1, x, y, act: 1, btn, okf, info: m.info, fn });
    m.pick = 0;
  }
  TD.menu = m;
  if (!quiet) tdSfx("tap");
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
  UI_PRESS = { x, y, t: T }; // wciśnięcie przycisku (tdBtn, 26f)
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
    near = (px, py, r) => Math.hypot(mx - px, my - py) < r;
  if (L.fork && near(L.fork.at[0], L.fork.at[1], 26)) return void tdSwitch(); // zwrotnica (25)
  const towerHit = (w) => Math.abs(mx - w.x) < 22 * tdTopK() && my > w.y - 52 * tdTopK() && my < w.y + 10;
  if (TD.mode === "wave" && TD.power && near(L.mouse[0], L.mouse[1] - 10, 24)) return void tdMousePower();
  // wieża: cały prostokąt od kręgu do czubka; krąg: także znak „+” nad nim
  for (const w of TD.towers) if (towerHit(w)) return void tdOpen("tower", w.x, w.y, w);
  for (const p of tdPads()) if (!tdTowerAt(p.x, p.y) && Math.abs(mx - p.x) < 24 && my > p.y - 28 && my < p.y + 12) return void tdOpen("pad", p.x, p.y, p);
  TD.menu = null;
}
function tdKey(e) {
  const k = e.code;
  if (TD_RULES.open) return void (e.preventDefault(), tdRulesKey(k)); // Zasady gry (28i)
  if (TD_DATA.open) return void (e.preventDefault(), tdDataKey(k)); // Dokładne dane (29c)
  if (TD_PAUSE.open && k !== "Escape" && k !== "KeyP") return; // Menu (29d)
  if (tdInfoPaused()) return void (k === "Escape" && (e.preventDefault(), tdInfoClose()));
  if (k === "Escape" || k === "KeyP") {
    e.preventDefault();
    if (TD.menu) TD.menu = null;
    else TD_PAUSE.open ? tdPauseClose() : tdPauseOpen(); // Menu (29d)
    return;
  }
  if (!TD.L) {
    if (k === "Enter") {
      e.preventDefault();
      tdStart(Math.min(TDS.unl, TD_LEVELS.length) - 1);
    }
    return;
  }
  if (k === "KeyE" && tdVendReady()) return (e.preventDefault(), void tdVendDeal()); // handel z borsukiem (56)
  if (k === "Space" || k === "Enter") {
    e.preventDefault();
    if (TD.menu && TD.menu.pick >= 0) tdDoPick();
    else tdStartWave();
  }
  if (k === "KeyM") tdMousePower();
  if (k === "KeyZ") tdSwitch();
  if (k === "KeyF") (TD.speed = TD.speed === 1 ? 2 : TD.speed === 2 ? 4 : 1), tdSfx("fast");
}
