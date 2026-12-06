// 27_podwodna_sterowanie.js — Podwodna twierdza: dotyk i klawiatura (tdTap, tdKey), menu budowy i ulepszeń, opis w menu gry,
// dźwięki (tdSfx), podwodna muzyka (tdMusicTick: calypso ze steel drumami, warstwy wg menu/budowy/fali, boss w e-moll) i szum wody (tdAmbTick)
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Statystyki wieży słowami (pełny opis po rozwinięciu chmurki)
function tdTowerStats(k, lv) {
  const t = TD_TOWERS[k],
    v = (key) => t[key][lv],
    pc = (f) => Math.round(100 - 100 * f),
    rg = () => (v("rng") >= TD_ALL ? "cała mapa" : v("rng")),
    stats = {
      kr: () => `Obrażenia ${v("dmg")} co ${v("rate")} s w jeden cel · zasięg ${v("rng")}` + (v("foc") ? ` · skupienie +${Math.round(100 * v("foc"))}% za trafienie (do +${Math.round(100 * v("fmax"))}%)` : "") + (v("pierce") ? " · przebija pancerz" : ""),
      ko: () => `Obrażenia ${v("dmg")} w obszarze ${v("spl")} co ${v("rate")} s · zasięg ${v("rng")}` + (v("kslow") ? ` · spowalnia o ${pc(v("kslow"))}%` : ""),
      ba: () => `Spowalnia o ${pc(v("slow"))}% na ${v("sd")} s · zasięg ${v("rng")}` + (v("bspl") ? " · bańka pęka na sąsiadów" : "") + (v("weak") ? ` · +${Math.round(100 * v("weak"))}% obrażeń` : ""),
      st: () => `Obrażenia ${v("dmg")} co ${v("rate")} s · zasięg: ${rg()}` + (v("pierce") ? " · przebija pancerz" : "") + (v("crit") ? ` · co ${v("crit")}. strzał ×2` : ""),
      fa: () => `Daje ${lv >= TD_LVM - 1 ? 2 : 1}◆ co ${v("gen")} s w czasie fali · najwyżej ${lv >= TD_LVM - 1 ? TD_FARM_CAP_M : TD_FARM_CAP}◆ na falę (wszystkie razem ${TD_FARM_POOL}◆, z mistrzem ${TD_FARM_POOL_M}◆)`,
      uk: () => `Obrażenia ${v("dmg")} w obszarze + trucizna ${v("poi")}/s · zasięg ${v("rng")}`,
      wir: () => `Obrażenia ${v("dmg")} wszystkim w zasięgu ${v("rng")} co ${v("rate")} s · spowalnia o ${pc(v("slow"))}%`,
      lm: () => `Obrażenia ${v("dmg")} · przeskakuje na ${v("chain")} cele · zasięg: ${rg()}`,
      lod: () => `Obrażenia ${v("dmg")} · zamraża na ${v("frz")} s · zasięg ${v("rng")}`,
      jez: () => `Obrażenia ${v("dmg")} co ${v("rate")} s · ${v("multi")} cele naraz · zasięg ${v("rng")}`,
      grad: () => `${v("multi")} muszelki po ${v("dmg")} obrażeń w obszarze ${v("spl")} co ${v("rate")} s · zasięg ${v("rng")}`,
      gab: () => `Obrażenia ${v("dmg")} w obszarze ${v("spl")} · spowalnia o ${pc(v("kslow"))}% na ${v("sd")} s · zasięg ${v("rng")}`,
      wul: () => `Obrażenia ${v("dmg")} w obszarze ${v("spl")} + oparzenie ${v("poi")}/s co ${v("rate")} s · zasięg: ${rg()}`,
      gej: () => `Obrażenia ${v("dmg")} co ${v("rate")} s · odrzuca o ${v("kb")} · zasięg: ${rg()}`,
      rg: () => `${v("multi") > 1 ? v("multi") + " rozgwiazdy" : "Rozgwiazda"} po ${v("dmg")} obrażeń tam i z powrotem co ${v("rate")} s · zasięg ${v("rng")}` + (v("shred") ? ` · zdziera ${v("shred")} pancerza` : ""),
      kc: () => `${v("multi")} rozgwiazd we wszystkie strony po ${v("dmg")} obrażeń tam i z powrotem co ${v("rate")} s · zasięg ${v("rng")} · zdziera ${v("shred")} pancerza`,
      kg: () => `Obrażenia ${v("dmg")} co ${v("rate")} s · odbija się od ${v("chain")} stworów` + (lv >= TD_LVM - 1 ? " bez osłabienia" : " (każde odbicie −15%)") + ` · zasięg ${v("rng")}`,
      rf: () => `${v("multi") > 1 ? v("multi") + " rozgwiazdy" : "Rozgwiazda"} po ${v("dmg")} obrażeń po drodze i w wybuchu ${v("spl")} co ${v("rate")} s · spowalnia o ${pc(v("kslow"))}% · zasięg ${v("rng")}`,
      pn: () => `${v("multi") > 1 ? v("multi") + " rozgwiazdy" : "Rozgwiazda"} po ${v("dmg")} obrażeń co ${v("rate")} s · spowalnia o ${pc(v("slow"))}% na ${v("sd")} s · +${Math.round(100 * v("weak"))}% obrażeń od wszystkich wież · zasięg ${v("rng")}`,
      sg: () => `Obrażenia ${v("dmg")} co ${v("rate")} s · wybuch ${v("blast")} · zdziera ${v("shred")} pancerza · zasięg: ${rg()}`,
      sy: () => `Wieże w zasięgu ${v("rng")} strzelają o ${Math.round(100 * v("haste"))}% częściej` + (v("srng") ? ` · sięgają o ${Math.round(100 * v("srng"))}% dalej` : "") + (v("amp") ? ` · +${Math.round(100 * v("amp"))}% obrażeń` : "") + (lv >= TD_LVM - 1 ? " · przebijają pancerz" : ""),
      sk: () => `Po każdej fali +${v("pay")} monet` + (v("dust") ? ` · +${v("dust")} za stwora pokonanego w zasięgu ${v("rng")}` : "") + (v("int") ? ` · odsetki ${tdNum(100 * v("int"))}% monet (najwyżej ${v("imax")})` : ""),
    }[k];
  return stats ? stats() : `Obrażenia ${v("dmg")} · zasięg: ${rg()} · co ${v("rate")} s`;
}
// Pozycje n przycisków na łuku nad (albo pod, przy górnej krawędzi) kręgiem; cały łuk przesuwa się, żeby zmieścić się na ekranie
function tdArc(x, y, n) {
  const V = tdView(), // widoczny wycinek mapy (kamera)
    flip = y - V.y0 < (n > 4 ? 150 : 110) ? -1 : 1,
    rad = n > 4 ? 60 : n > 3 ? 50 : 46,
    angles = { 1: [-90], 2: [-125, -55], 3: [-150, -90, -30], 4: [-160, -113, -67, -20], 5: [-174, -132, -90, -48, -6] }[Math.min(n, 4)],
    // więcej niż 4 przyciski (menu budowy): wewnętrzny łuk 4 przycisków i zewnętrzny z resztą
    outer = n > 4 ? { 1: [-90], 2: [-120, -60], 3: [-140, -90, -40], 4: [-152, -114, -66, -28] }[n - 4] : [];
  const at = (deg, r) => {
    const a = (deg * Math.PI) / 180;
    return [x + r * Math.cos(a), Math.max(V.y0 + 40, Math.min(V.y1 - 64, y - 10 + r * Math.sin(a) * flip))];
  };
  const pos = [...angles.map((d) => at(d, n > 4 ? 50 : rad)), ...outer.map((d) => at(d, 98))];
  const lo = Math.min(...pos.map((p) => p[0])),
    hi = Math.max(...pos.map((p) => p[0])),
    shift = lo < V.x0 + 22 ? V.x0 + 22 - lo : hi > V.x1 - 22 ? V.x1 - 22 - hi : 0;
  return pos.map(([px, py]) => [px + shift, py]);
}
// Otwiera menu: kind = pad / tower / alg / jam / ruins / mine. Menu z jedną akcją ma ukrytą opcję wybraną od razu.
// quiet – bez dźwięku (odświeżenie otwartego menu, np. gdy perłopław doda ◆ – tdFarm w 25b)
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
        okf: () => TD.coins >= t.cost && (id !== "sk" || tdBankCount() < TD_SK_MAX),
        act: 1,
        btn: "Zbuduj · " + t.cost,
        info: { t: /owa$/.test(t.n) ? t.n + " wieża" : t.n, k: id, lv: 0 },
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
    m.info = { t: `${t.n} · poziom ${w.lv + 1}/${TD_LVMAX}`, k: w.k, lv: w.lv, kills: tdPassive(w.k) ? undefined : w.kills || 0 };
    // Brakuje ◆, a monet starczy na wymianę i ulepszenie → przycisk „Dokup ◆ i ulepsz” (wymiana tdBuyEnFor w 25b)
    const lack = up ? Math.max(0, up[1] - TD.en) : 0,
      buy = lack && TD.coins >= up[0] + tdSwapCostN(lack) ? tdSwapCostN(lack) : 0;
    if (up)
      m.opts.push({
        id: "up",
        ico: "⬆",
        x: pos[slot][0],
        y: pos[slot++][1],
        cost: buy ? String(up[0] + buy) : up[0] + (up[1] ? "+" + up[1] + "◆" : ""),
        okf: () => (TD.coins >= up[0] && TD.en >= up[1]) || (buy > 0 && TD.coins >= up[0] + tdSwapCostN(Math.max(0, up[1] - TD.en))),
        act: 1,
        btn: buy ? `Dokup ${lack}◆ i ulepsz · ${up[0] + buy}` : "Ulepsz · " + up[0] + (up[1] ? " +" + up[1] + "◆" : ""),
        info: { t: `Ulepsz do poziomu ${w.lv + 2}/${TD_LVMAX}`, k: w.k, lv: w.lv + 1, up: 1 },
        fn: () => (!buy || tdBuyEnFor(up[1], up[0])) && tdUpgrade(w),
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
      chest: [
        "Skrzynia kapitana Prozura",
        `Zatopiona skrzynia z wraku. W środku ${TD_CHEST}◆ energii – otwórz ją, kiedy zechcesz (ponad ${TD_EN_MAX}◆ nie wejdzie, nadmiar przepada).`,
        `Otwórz · +${TD_CHEST}◆`,
        () => TD.en < TD_EN_MAX,
        () => tdOpenChest(ref),
      ],
      swap: [
        "Wymiana monet na energię",
        `Kup 1◆ za ${tdSwapCost()} monet. Każda kolejna wymiana w tej grze kosztuje o ${TD_SWAP_UP} więcej.` + (TD.en >= TD_EN_MAX ? ` Energia pełna (${TD_EN_MAX}◆).` : ""),
        `Kup 1◆ · ${tdSwapCost()}`,
        () => TD.coins >= tdSwapCost() && TD.en < TD_EN_MAX,
        tdSwapEn,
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
  const ch = L.chests || [];
  for (let i = 0; i < ch.length; i++) if (!st.chests[i] && near(ch[i][0], ch[i][1] - 10, 22)) return void tdOpen("chest", ch[i][0], ch[i][1], i);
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
  if (k === "KeyE" && tdVendReady()) return (e.preventDefault(), void tdVendDeal()); // handel z borsukiem (56)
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
  menuSecSet(
    "Mapy",
    TD_LEVELS.map((L, i) => {
      const ok = TDS.won[i];
      return `<div class="srow${ok ? " ok" : ""}"><span>${["🪸", "🏛️", "🌊", "🌿", "🐙", "⚓"][i] || "🌊"}</span>${L.name}<b>${ok ? (TDS.perf[i] ? "★" : "✓") : (TDS.best[i] || 0) + "/" + L.waves}</b></div>`;
    }).join(""),
  );
  menuHats(TD_HATS.map((h) => h.id));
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
    // mutacja przy łączeniu wież: wirujące, wznoszące się bąbelki i magiczny akord
    mutate: () => {
      [523, 659, 784, 988, 1175, 1568].forEach((f, i) => n(f, 0.22, 0.035, "sine", f * 1.06, 0.05 * i));
      [659, 831, 988].forEach((f) => n(f, 0.9, 0.025, "triangle", 0, 0.32));
      noiseHit(l, 0.5, 2200, 0.03);
    },
    // rzut rozgwiazdy: krótki świst wody
    rg: () => (noiseHit(l, 0.14, 2200, 0.035), n(520, 0.12, 0.025, "sine", 880)),
    // wieża osiąga 8. poziom (mistrz): krótka fanfara z dzwoneczkiem
    master: () => {
      [392, 523, 659, 784].forEach((f, i) => n(f, i > 2 ? 0.55 : 0.18, 0.05, "triangle", 0, 0.1 * i));
      [1568, 2093].forEach((f, i) => n(f, 0.5, 0.015, "sine", 0, 0.42 + 0.08 * i));
    },
    // żółw chowa się w skorupę: ciche, tępe „klak”
    shell: () => (n(240, 0.06, 0.025, "square", 160), noiseHit(l, 0.04, 1200, 0.02)),
    // rak pustelnik: pęka muszla, wypływają krewetki
    split: () => (noiseHit(l, 0.1, 2800, 0.04), n(900, 0.06, 0.02, "sine", 1400, 0.06), n(1100, 0.06, 0.02, "sine", 1700, 0.11)),
    // śpiew wieloryba w oddali, gdy przepływa żółw albo wielka płaszczka
    whale: () => {
      n(196, 1.6, 0.03, "sine", 147, 0);
      n(233, 1.4, 0.022, "sine", 294, 1.2);
    },
  }[t];
  more && more();
}
// ---------- muzyka: „Calypso na rafie” ----------
// 16 kroków (szesnastki) na takt, forma A A B A' (16 taktów) w G-dur: A: G – Em – C – D, B: C – D – Bm – Em.
// Melodię gra steel drum (mPan z 07), bas idzie rytmem tresillo (3+3+2), akordy steel drumów na „i”.
// Warstwy rosną z grą: menu – spokojna laguna (bez bębnów), budowa – groove z shakerem, fala – stopa, bongosy,
// i bąbelki; boss – e-moll (Em – C – Am – H7), szybciej, kotły i bas ósemkami.
// Nuty melodii: [krok, MIDI, długość w krokach].
const TDM = {
  ch: { A: [[55, 59, 62], [52, 55, 59], [52, 55, 60], [50, 54, 57]], B: [[52, 55, 60], [50, 54, 57], [50, 54, 59], [52, 55, 59]] },
  root: { A: [43, 40, 36, 38], B: [36, 38, 35, 40] },
  mel: {
    A: [
      [[0, 74, 2], [2, 71, 1], [3, 74, 2], [6, 79, 2], [8, 78, 1], [9, 76, 1], [10, 74, 3], [14, 71, 2]],
      [[0, 71, 2], [2, 67, 1], [3, 71, 2], [6, 76, 2], [8, 74, 1], [9, 72, 1], [10, 71, 4]],
      [[0, 72, 2], [2, 76, 1], [3, 79, 2], [6, 81, 2], [8, 79, 1], [9, 76, 1], [10, 72, 2], [12, 76, 2], [14, 79, 2]],
      [[0, 78, 3], [3, 76, 1], [4, 74, 2], [6, 72, 2], [8, 69, 2], [10, 66, 2], [12, 69, 2], [14, 74, 2]],
    ],
    A2: [[0, 78, 2], [2, 81, 2], [4, 78, 2], [6, 76, 2], [8, 74, 2], [10, 71, 2], [12, 67, 4]],
    B: [
      [[0, 76, 1], [1, 76, 1], [3, 76, 2], [6, 79, 2], [8, 84, 3], [11, 83, 1], [12, 81, 4]],
      [[0, 78, 1], [1, 78, 1], [3, 78, 2], [6, 81, 2], [8, 86, 3], [11, 84, 1], [12, 83, 4]],
      [[0, 83, 2], [3, 81, 2], [6, 78, 2], [8, 74, 2], [10, 78, 2], [12, 81, 2], [14, 83, 2]],
      [[0, 79, 3], [3, 78, 1], [4, 76, 2], [6, 74, 2], [8, 71, 4], [12, 74, 2], [14, 78, 2]],
    ],
  },
  bch: [[52, 55, 59], [52, 55, 60], [52, 57, 60], [51, 54, 57]],
  broot: [40, 36, 45, 35],
  bmel: [
    [[0, 76, 2], [3, 79, 2], [6, 83, 2], [8, 81, 1], [9, 79, 1], [10, 78, 2], [12, 79, 2], [14, 76, 2]],
    [[0, 76, 2], [3, 72, 2], [6, 76, 2], [8, 79, 3], [12, 78, 2], [14, 76, 2]],
    [[0, 81, 2], [3, 84, 2], [6, 81, 2], [8, 79, 1], [9, 78, 1], [10, 76, 2], [12, 72, 2], [14, 76, 2]],
    [[0, 75, 3], [3, 78, 2], [6, 81, 2], [8, 78, 2], [10, 75, 2], [12, 71, 4]],
  ],
};
// bąbelek: krótki sinus z podjazdem w górę
function tdBubble(t, v) {
  const f = 500 + 500 * Math.random();
  noteAt(f, t, 0.07, v, "sine", f * 2.4, musBus, 0.003);
}
function tdMusicTick() {
  if (!AC || !musicOn) return;
  const ph = !TD.L || (TD.mode !== "build" && TD.mode !== "wave") ? 0 : TD.mode === "build" ? 1 : 2, // 0 menu, 1 budowa, 2 fala
    boss = ph === 2 && TD.enemies.some((e) => TD_EN[e.t].boss),
    s16 = boss ? 0.128 : ph ? 0.14 : 0.16;
  for (; nextNote < AC.currentTime + 0.3;) {
    const c = nextNote,
      o = step % 16,
      barN = Math.floor(step / 16),
      bar = barN % 4,
      sec = ["A", "A", "B", "A2"][Math.floor(barN / 4) % 4],
      sw = o % 2 ? s16 * 0.12 : 0, // lekkie kołysanie
      t = c + sw;
    if (!musOff) {
      if (boss) {
        const ch = TDM.bch[bar],
          r = TDM.broot[bar];
        o % 2 === 0 && mBass(mF(r + (o % 4 ? 12 : 0)), c, s16 * 1.7, 0.034, 800);
        [0, 3, 6, 10, 12].includes(o) && ch.forEach((n) => mPan(mF(n + 12), c, 0.008, 0.3));
        mPhrase(TDM.bmel[bar], o, (f, tt, d) => (mPan(f, tt, 0.03, Math.max(0.35, d)), mLead(f, tt, d, 0.008, "square", 1800)), c, s16);
        o % 4 === 0 && mKick(c, 0.085);
        (o === 4 || o === 12) && mSnare(c, 0.05);
        (o === 0 || o === 3 || o === 6 || o === 10) && noteAt(o < 6 ? 130 : 98, c, 0.25, 0.05, "sine", o < 6 ? 80 : 60, musBus, 0.003); // kotły
        mHat(t, o % 2 ? 0.006 : 0.011);
      } else {
        const sk = sec === "B" ? "B" : "A",
          ch = TDM.ch[sk][bar],
          r = TDM.root[sk][bar],
          mel = sec === "A2" && bar === 3 ? TDM.mel.A2 : TDM.mel[sk][bar],
          vol = ph ? 1 : 0.75;
        // bas tresillo: pryma (0), pryma (3), kwinta (6), pryma (8), kwinta (11), oktawa (14)
        const bn = { 0: r, 3: r, 6: r + 7, 8: r, 11: r + 7, 14: r + 12 }[o];
        ph && bn && mBass(mF(bn), t, s16 * (o === 14 ? 1.6 : 2.6), 0.036, 520);
        !ph && (o === 0 || o === 8) && noteAt(mF(r), c, s16 * 7, 0.05, "sine", 0, musBus, 0.02); // w menu miękki bas
        // akordy steel drumów na „i” (2, 6, 10, 13); w menu długi akord na raz
        ph && (o === 2 || o === 6 || o === 10 || o === 13) && ch.forEach((n) => mPan(mF(n + 12), t, 0.009, 0.25));
        !ph && o === 0 && ch.forEach((n) => noteAt(mF(n + 12), c, s16 * 15, 0.01, "sine", 0, musBus, 0.05));
        // melodia
        mPhrase(mel, o, (f, tt, d) => mPan(f, tt + sw, 0.034 * vol, Math.max(0.4, d * 1.3)), c, s16);
        // menu: echo melodii oktawę wyżej, cicho
        !ph && mPhrase(mel, o, (f, tt) => mPan(f * 2, tt + s16 * 3, 0.007, 0.3), c, s16);
        // shaker
        ph && mHat(t, o % 4 === 2 ? 0.01 : 0.004);
        if (ph === 2) {
          (o === 0 || o === 8 || o === 6) && mKick(c, 0.07);
          (o === 4 || o === 12) && noiseHit(c, 0.05, 2600, 0.04, musBus); // rimshot
          (o === 3 || o === 7 || o === 11) && mBongo(t, 0.035, 1);
          (o === 14 || o === 15) && mBongo(t, 0.04, 0);
        }
        // bąbelki co drugi takt
        bar % 2 && o === 15 && [0, 1, 2].forEach((k) => tdBubble(c + k * 0.05, 0.012));
      }
    }
    ((nextNote += s16), step++);
  }
}
function tdAmbTick() {
  const t = AC.currentTime;
  (fallG.gain.setTargetAtTime(menuOpen ? 0.03 : 0.06, t, 0.4),
    windG.gain.setTargetAtTime(0, t, 0.3),
    !ambOff && Math.random() < 0.006 && noteAt(500 + 500 * Math.random(), t, 0.14, 0.015, "sine", 1100 + 600 * Math.random(), ambBus, 0.005));
}
