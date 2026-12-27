// 27_podwodna_sterowanie.js — Little Bean Defense: dotyk i klawiatura (tdTap, tdKey), menu budowy i ulepszeń, opis w menu gry. Dźwięki – 29, muzyka – 29b.
// Statystyki wieży słowami (pełny opis po rozwinięciu chmurki)
function tdTowerStats(k, lv, sen, rk) {
  const t = TD_TOWERS[k],
    v = (key) => tdLvV(k, key, lv, rk) * (key === "rate" ? tdSenK(sen) : 1), // sen – wieża na sennym kręgu
    pc = (f) => Math.round(100 - 100 * f),
    stats =
      {
        kry: () => (v("multi") ? "Dwa strzały naraz. " : "") + `Obrażenia ${v("dmg")} co ${tdNum(v("rate"))} s w jeden cel · zasięg ${v("rng")}` + (v("pierce") ? " · przebija pancerz" : ""),
        grom: () => `Piorun ${v("dmg")} obrażeń, przeskakuje na ${v("chain")} stwory (każdy następny ${Math.round(100 * tdGromJump())}%) co ${tdNum(v("rate"))} s · zasięg ${v("rng")}`,
        wia: () =>
          `Spowalnia wszystkie stwory w zasięgu ${v("rng")} o ${pc(v("slow"))}%, jeszcze ${tdNum(tdWiaLast())} s po wyjściu z zasięgu, i rani je: ${tdPlatki(k, lv, rk)} na sekundę` +
          (v("weak") ? ` · +${Math.round(100 * v("weak"))}% obrażeń od wszystkich wież` : ""),
        pie: () =>
          `Obrażenia ${v("dmg")} co ${tdNum(v("rate"))} s i ogień: ${v("ogp")} na sekundę przez ${tdNum(v("ogs"))} s, omija pancerz` +
          (v("skok") ? ` · iskry na ${v("skok")} stwory obok` : "") +
          ` · zasięg ${v("rng")}`,
        alt: () =>
          `Wieże ${v("rng") >= TD_ALL ? "na całej mapie" : "w zasięgu " + v("rng")} mają o ${Math.round(100 * v("haste"))}% krótszą przerwę między strzałami, a Wiatraczek o tyle mocniej spowalnia` +
          (v("amp") ? ` · +${Math.round(100 * v("amp"))}% obrażeń` : "") +
          (v("reach") ? ` · +${Math.round(100 * v("reach"))}% zasięgu` : ""),
        pod: () =>
          `Obrażenia ${v("dmg")} co ${tdNum(v("rate"))} s każdemu w kręgu ${v("area")} · cofa stwora o ${v("kb")} (ciężkie ${v("heavy") ? `cofa o ${Math.round(v("kb") * v("heavy"))}` : `spowalnia o ${pc(v("hslow"))}%`})` +
          (lv === 3 ? " · cofa także stwory obok" : "") +
          ` · zasięg ${v("rng")}`,
      }[k] ||
      (OGN_TXT[k] && (() => OGN_TXT[k](v))); // ogień (24k), woda (24l), ziemia (24m)
  if (stats) return stats();
  // połączone wieże (24e): zdanie z tego, co mają
  return (
    `Obrażenia ${v("dmg")} co ${tdNum(v("rate"))} s` +
    (t.area ? ` w kręgu ${v("area")}` + (k === "lod" ? ` (stwory obok ${Math.round(100 * TD_LOD_NEAR)}%)` : "") : k === "tra" || k === "cyk" ? " wszystkim w zasięgu" : "") +
    (t.chain ? ` · piorun na ${v("chain") - 1} stwory obok (${Math.round(100 * TD_BUR_ARC)}% obrażeń)` : "") +
    (t.ogp ? ` · podpala: ${v("ogp")} na sekundę przez ${tdNum(v("ogs"))} s, omija pancerz` : "") +
    (t.slow ? ` · spowalnia o ${pc(v("slow"))}%` : "") +
    (t.stop ? ` · zatrzymuje na ${tdNum(v("stop"))} s (bossa spowalnia o ${pc(TD_STOP_BOSS)}%)` : "") +
    (t.kb ? ` · cofa o ${v("kb")} (ciężkie o ${Math.round(v("kb") * v("heavy"))}, bossa spowalnia o ${pc(v("hslow"))}%)` : "") +
    (t.haste ? ` · ${v("rng") >= TD_ALL ? "wszystkie wieże oprócz latarni" : "wieże obok"} mają o ${Math.round(100 * v("haste"))}% krótszą przerwę` : "") +
    (t.reach ? ` i o ${Math.round(100 * v("reach"))}% dalszy zasięg` : "") +
    (t.pierce && v("pierce") ? " · przebija pancerz" : "") +
    ` · zasięg ${tdRngTxt(v("rng"))}`
  );
}
// Pozycje n przycisków na łuku nad (albo pod, przy górnej krawędzi) kręgiem; cały łuk przesuwa się, żeby zmieścić się na ekranie
function tdArc(x, y, n) {
  const V = tdView(), // widoczny wycinek mapy (kamera)
    flip = y - V.y0 < (n > 4 ? 143 : 110) ? -1 : 1,
    rad = n > 4 ? 70 : n > 3 ? 68 : 46,
    angles = { 1: [-90], 2: [-125, -55], 3: [-150, -90, -30], 4: [-172, -117, -63, -8], 5: [-180, -135, -90, -45, 0] }[n];
  const ys = angles.map((deg) => y - 10 + rad * Math.sin((deg * Math.PI) / 180) * flip),
    dy = Math.max(0, V.y0 + 40 - Math.min(...ys)) - Math.max(0, Math.max(...ys) - V.y1 + 64),
    pos = angles.map((deg, i) => [x + rad * Math.cos((deg * Math.PI) / 180), Math.max(V.y0 + 40, Math.min(V.y1 - 64, ys[i] + dy))]);
  const lo = Math.min(...pos.map((p) => p[0])),
    hi = Math.max(...pos.map((p) => p[0])),
    shift = lo < V.x0 + 22 ? V.x0 + 22 - lo : hi > V.x1 - 22 ? V.x1 - 22 - hi : 0;
  return pos.map(([px, py]) => [px + shift, py]);
}
// ---------- menu budowy: pierścienie w kolorach żywiołów (prośba użytkowniczki, 25.12.2026) ----------
// Każdy pierścień: r – promień, zy – żywioły po kolei (null – bez żywiołu). Wieże żywiołu bierze z TD_TORD. Nowy żywioł z wieżami dopisz tutaj.
// Miejsca w pierścieniu: do 5 przy r 50, do 10 przy r 101, do 14 przy r 152 (najwięcej, co mieści się na telefonie w poziomie).
const TD_KOLA = [
  { r: 50, od: -135, zy: ["ogien"] },
  { r: 101, od: -110, zy: ["lod", null, "wiatr"] },
  { r: 152, od: -135, zy: ["woda", "grom", "ziemia"] },
];
const TD_KOLA_G = 24; // połowa grubości pierścienia
// Układ menu przy kręgu (x, y): { x, y – środek pierścieni, R – promień z pierścieniem, poz: {wieża: [x, y]}, kola: [{ r, pola: [{ z, a, b }] }] } (kąty w radianach)
function tdKola(x, y) {
  const V = tdView(),
    R = TD_KOLA[TD_KOLA.length - 1].r + TD_KOLA_G,
    karta = (VW > 740 ? 256 : 206) + 24, // obok pierścieni musi zmieścić się karta wieży
    poz = {},
    st = Math.PI / 180;
  let cx = Math.max(V.x0 + R + 6, Math.min(V.x1 - R - 6, x)),
    cy = Math.max(V.y0 + R + 8, Math.min(V.y1 - R - 12, y - 10));
  const lewo = V.x0 + R + karta,
    prawo = V.x1 - R - karta;
  if (cx > prawo && cx < lewo) cx = cx - prawo < lewo - cx ? prawo : lewo;
  const kola = TD_KOLA.map((k) => {
    const L = k.zy.flatMap((z) => TD_TORD.filter((q) => (ZY_W[q] || null) === z).map((q) => [q, z])),
      krok = 360 / L.length,
      pola = [];
    L.forEach(([q, z], i) => {
      const a = k.od + krok * i;
      poz[q] = [cx + k.r * Math.cos(a * st), cy + k.r * Math.sin(a * st)];
      const p = pola[pola.length - 1];
      if (p && p.z === z) p.b = (a + krok / 2) * st;
      else pola.push({ z, a: (a - krok / 2) * st, b: (a + krok / 2) * st });
    });
    return { r: k.r, pola };
  });
  return { x: cx, y: cy, R, poz, kola };
}
let TD_LASTK = "kry"; // ostatnio budowana wieża
// Otwiera menu: kind = pad / tower / swap. Menu z jedną akcją ma ukrytą opcję wybraną od razu.
// quiet – bez dźwięku
function tdOpen(kind, x, y, ref, quiet) {
  const m = { kind, x, y, ref, opts: [], pick: -1, info: ["", ""], sen: (kind === "pad" || kind === "tower") && tdSen(x, y) };
  if (kind === "pad") {
    m.kolo = tdKola(x, y);
    m.opts = TD_TORD.map((id) => {
      const t = TD_TOWERS[id];
      return {
        id,
        zamk: odkZamk(id), // dojdzie po którejś fali (24i)
        x: m.kolo.poz[id][0],
        y: m.kolo.poz[id][1],
        cost: tdCena(id) + "¤",
        okf: () => TD.coins >= tdCena(id),
        act: 1,
        btn: "Zbuduj · " + (tdCena(id) ? tdCena(id) + "¤" : "za darmo"),
        info: { t: /(owa|żana)$/.test(t.n) ? t.n + " wieża" : t.n, k: id, lv: 0 },
        fn: () => ((TD_LASTK = id), tdBuild(x, y, id)),
      };
    });
    m.def = Math.max(0, TD_TORD.indexOf(odkZamk(TD_LASTK) ? "kry" : TD_LASTK)); // karta od razu pokazuje ostatnio budowaną wieżę
  } else if (kind === "tower") {
    const w = ref,
      t = TD_TOWERS[w.k],
      up = t.up[w.lv],
      rk = up ? null : tdRkUp(w), // poziomy 5–7 (33)
      ways = up && w.lv === 2 && t.lv4b ? [0, 1] : up ? [0] : [], // na 4. poziom prowadzą dwie drogi
      mix = tdMergeAround(w),
      pos = tdArc(x, y, ways.length + (rk ? 1 : 0) + (mix.length ? 1 : 0) + 1),
      back = tdRefund(w),
      backEn = tdRefundEn(w);
    let slot = 0;
    m.info = { t: t.n, k: w.k, lv: w.lv, rk: w.rk, kills: t.aura ? undefined : w.kills || 0 };
    for (const i of ways)
      m.opts.push({
        id: "up",
        ico: ways.length > 1 ? t.wayI[i] : "⬆",
        x: pos[slot][0],
        y: pos[slot++][1],
        cost: up[0] + "¤" + (up[1] ? "+" + up[1] + "◆" : ""),
        okf: () => TD.coins >= up[0] && TD.en >= up[1],
        act: 1,
        btn: "Ulepsz · " + up[0] + "¤" + (up[1] ? " + " + up[1] + "◆" : ""),
        info: { t: ways.length > 1 ? "Poziom 4: " + t.way[i] : `Ulepsz: ${t.n}`, k: w.k, lv: w.lv + 1 + i, up: 1 },
        fn: () => tdUpgrade(w, i),
      });
    if (rk)
      m.opts.push({
        id: "up",
        ico: "⬆",
        x: pos[slot][0],
        y: pos[slot++][1],
        cost: rk[0] + "¤+" + rk[1] + "◆",
        okf: () => TD.coins >= rk[0] && TD.en >= rk[1],
        act: 1,
        btn: `Ulepsz · ${rk[0]}¤ + ${rk[1]}◆`,
        info: { t: `Ulepsz: ${t.n}`, k: w.k, lv: w.lv, rk: (w.rk || 0) + 1, up: 1 },
        fn: () => tdRkBuy(w),
      });
    // łączenie z drugą wieżą (24e)
    if (mix.length) {
      const near = tdMergeNear(w),
        // co z czym: jeden kafelek na wynik (26d)
        lacz = near
          .map((o) => ({ z: o.k, na: tdMixRes(w, o), s: tdMixShort(tdMixRes(w, o), tdLvN(w), m.sen, Math.max(w.rk || 0, o.rk || 0)) }))
          .filter((q, i, a) => a.findIndex((p) => p.na === q.na) === i);
      m.opts.push({
        id: "mix",
        ico: "mix",
        x: pos[slot][0],
        y: pos[slot++][1],
        cost: TD_MERGE + "◆",
        okf: () => TD.en >= TD_MERGE && near.length > 0,
        act: 1,
        btn: "Połącz · " + TD_MERGE + "◆",
        info: {
          t: "Połącz z drugą wieżą",
          lacz,
          x: near.length
            ? "Dwie wieże zamienią się w jedną, a drugi krąg będzie wolny."
            : `Blisko stoi pasująca: ${TD_TOWERS[mix[0].k].n}. Obie muszą mieć ten sam poziom (ta ${tdLvN(w) + 1}, tamta ${tdLvN(mix[0]) + 1}).`,
        },
        fn: () => tdMergeStart(w),
      });
    }
    const p = pos[slot];
    m.opts.push({
      id: "sell",
      ico: "mon",
      x: p[0],
      y: p[1],
      cost: "+" + back + "¤",
      act: 1,
      btn: "Sprzedaj · " + back + "¤",
      info: {
        t: "Sprzedaj wieżę",
        x:
          (back === w.spent ? `Postawiona w tej przerwie – odzyskasz wszystkie ${back} monet` : `Odzyskasz ${back} monet`) +
          (backEn ? ` i ${backEn}◆.` : tdMaster(w) ? ". Diamenty ◆ nie wracają." : ".") +
          (back === w.spent ? "" : " Krąg znów będzie wolny."),
      },
      fn: () => tdSell(w),
    });
  } else {
    const [title, text, btn, okf, fn] = {
      swap: [
        "Kup diamenty za monety",
        `Kup 1◆ za ${tdSwapCost()} monet. Każda kolejna wymiana w tej grze kosztuje o ${TD_SWAP_UP} więcej.` + (TD.en >= TD_EN_MAX ? ` Masz już komplet (${TD_EN_MAX}◆).` : ""),
        `Kup 1◆ za ${tdSwapCost()}¤`,
        () => TD.coins >= tdSwapCost() && TD.en < TD_EN_MAX,
        tdSwapEn,
      ],
      chm: [
        "Gęsta chmura",
        "Spowalnia stwory na drodze, ale zasłania krąg. Gdy ją rozwiejesz, postawisz tu wieżę, a chmura zniknie też z drogi.",
        `Rozwiej · ${TD_CHM}¤`,
        () => TD.coins >= TD_CHM,
        tdChmGo,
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
  if (!TD.L) return void krTap(x, y); // ekran krainy (31c)
  if (TD.mode !== "build" && TD.mode !== "wave") return;
  const f = tdTf(),
    mx = (x - f.mx) / f.sc,
    my = (y - f.my) / f.sc,
    L = TD.L,
    near = (px, py, r) => Math.hypot(mx - px, my - py) < r;
  const towerHit = (w) => Math.abs(mx - w.x) < 22 * tdTopK() && my > w.y - 52 * tdTopK() && my < w.y + 10;
  // łączenie wież: dotknięcie podświetlonej łączy, każde inne anuluje
  if (TD.merge) {
    const a = TD.merge,
      b = tdMergeNear(a).find(towerHit);
    TD.merge = null;
    return void (b ? tdMerge(a, b) : tdMsg("Łączenie anulowane", 1.2));
  }
  if (kupFarbaTap(mx, my)) return; // wybór wieży do pomalowania (38c)
  // oplątana wieża (Kot Kłębuś): dotknięcie najpierw ją rozplątuje
  const opl = TD.towers.find((w) => w.wel > 0 && towerHit(w));
  if (opl) return ((TD.menu = null), void tdUntie(opl));
  if (L.fork && near(L.fork.at[0], L.fork.at[1], 26)) return void tdForkSay(); // zwrotnica (25)
  if (TD.mode === "wave" && near(L.mouse[0], L.mouse[1] - 10, 26)) return void oblCeluj(); // obłok (34d)
  // wieża: cały prostokąt od kręgu do czubka; krąg: także znak „+” nad nim
  for (const w of TD.towers) if (towerHit(w)) return void tdOpen("tower", w.x, w.y, w);
  if (TD.chm && ((Math.abs(mx - L.chmura[0]) < 28 && my > L.chmura[1] - 24 && my < L.chmura[1] + 32) || (!TD.menu && tdDrogaAt(mx, my) === "chmura")))
    return void tdOpen("chm", L.chmura[0], L.chmura[1], null);
  for (const p of tdPads()) if (!tdTowerAt(p.x, p.y) && Math.abs(mx - p.x) < 24 && my > p.y - 28 && my < p.y + 12) return void tdOpen("pad", p.x, p.y, p);
  if (kupTrafiony(mx, my)) return void ((TD.menu = null), kupOtworz()); // kram (38c)
  // samo dotknięcie odcinka drogi mówi, co on robi (29h)
  if (!TD.menu) tdDrogaSay(mx, my);
  TD.menu = null;
}
function tdKey(e) {
  const k = e.code;
  if (TD_DRZW.open) return void (/^(Escape|KeyP|Enter|Space)$/.test(k) && (e.preventDefault(), tdDrzClose())); // Ulepszenia (33d)
  if (TD_RULES.open) return void (e.preventDefault(), tdRulesKey(k)); // Poradnik (28i)
  if (TD_ZYW.open) return void (/^(Escape|KeyP|Enter|Space)$/.test(k) && (e.preventDefault(), zyZamknij())); // 24j
  if (TD_UCZW.open) return void (/^(Escape|KeyP|Enter|Space)$/.test(k) && (e.preventDefault(), uczZamknij())); // 36
  if (TD_OBRW.open) return void (/^(Escape|KeyP|Enter|Space)$/.test(k) && (e.preventDefault(), prZamknij())); // 37
  if (KUP_O.open) return void (e.preventDefault(), kupKey(k)); // kram kupca (38c)
  if (TD_ALBUM.open) return void (/^(Escape|KeyP|Enter|Space)$/.test(k) && (e.preventDefault(), tdAlbumClose())); // nowości (29e)
  if (TD.L && kartKey(k)) return void e.preventDefault(); // karty nagród (34b)
  if (TD_PAUSE.open && k !== "Escape" && k !== "KeyP") return; // Menu (29d)
  if (tdInfoPaused()) return void (k === "Escape" && (e.preventDefault(), tdInfoClose()));
  if (!TD.L && !TD_PAUSE.open && krKey(k)) return void e.preventDefault(); // ekran krainy (31c)
  if (TD.cel && !TD_PAUSE.open && oblKey(k)) return void e.preventDefault(); // celowanie obłokiem (34d)
  if (TD.wce && !TD_PAUSE.open && wiKey(k)) return void e.preventDefault(); // celowanie wiatrem (35b)
  if (k === "Escape" || k === "KeyP") {
    e.preventDefault();
    if (TD.merge) TD.merge = null;
    else if (TD.farP) TD.farP = 0;
    else if (TD.menu) TD.menu = null;
    else TD_PAUSE.open ? tdPauseClose() : tdPauseOpen(); // Menu (29d)
    return;
  }
  if (!TD.L) return;
  if (k === "KeyE" && kupWizyta()) return (e.preventDefault(), kupOtworz()); // wędrowny kupiec (38c)
  if (k === "Space" || k === "Enter") {
    e.preventDefault();
    if (TD.menu && TD.menu.pick >= 0) tdDoPick();
    else tdStartWave();
  }
  if (k === "KeyM") oblCeluj();
  if (k === "KeyW") wiCeluj();
  if (k === "KeyN") tdWezwij();
  if (k === "KeyF") tdSpeedNext();
}
