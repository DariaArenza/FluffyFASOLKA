// Podwodna twierdza: opis stworów pod przyciskiem restartu (#bestBtn → okienko #bestP), druga zakładka – łączenie wież (tdMixHTML).
// Pokazuje zdrowie, pancerz, szybkość, ile żyć zabiera, nagrodę i umiejętności – liczone dla bieżącej
// (w czasie fali) albo następnej fali (w przerwie), więc dane rosną razem z falami.
const TD_EN_INFO = {
  fish: "Pływa ławicami – dużo słabych stworów naraz.",
  puff: "Przy połowie zdrowia nadyma się: przez 3 s dostaje 40% mniej obrażeń.",
  jelly: "Przepływa nad glonami i minami – nie działają na nią.",
  eel: "Bardzo szybki, spowolnienie działa na niego o połowę słabiej.",
  crab: "Pancerz odejmuje się od każdego trafienia (zostaje min. 30% ciosu). Przebicie pancerza go omija.",
  horse: "Leczy stwory wokół siebie (5% zdrowia na sekundę, bossa słabiej).",
  ray: "Co kilka sekund ogłusza pobliskie wieże.",
  boss: "Ogłusza wieże, ma pancerz i leczy go konik morski. Płynie na końcu ostatniej fali (na dłuższych mapach także w połowie).",
  shrimp: "Malutka i szybka. Wypływa z rozbitej muszli raka pustelnika.",
  shark: "Przy połowie zdrowia wpada w szał i płynie prawie dwa razy szybciej – dobijaj go od razu.",
  hermit: "Ma pancerz z muszli. Gdy zginie, wypuszcza 3 krewetki.",
  octo: "Przy połowie zdrowia wypuszcza chmurę atramentu – wieże nie widzą stworów w środku. Wir, miny i Latarnia morska działają.",
  turtle: "Bardzo wytrzymały. Co kilka sekund chowa się w skorupę: stoi, ale dostaje tylko 25% obrażeń.",
  kraken: "Największy stwór głębin: gruby pancerz, ogłusza wieże mackami i dwa razy chowa się w atramencie.",
};
// Ikonki: stwory narysowane tą samą funkcją co w grze (tdEnemy) na małej kanwie, zapamiętane jako obrazki
const TD_EN_IMG = {};
function tdBestIco(t) {
  if (TD_EN_IMG[t]) return TD_EN_IMG[t];
  const c = document.createElement("canvas"),
    keep = ctx;
  c.width = c.height = 64;
  try {
    ctx = c.getContext("2d");
    ctx.translate(32, t === "jelly" ? 30 : 36);
    const sc = TD_EN[t].boss ? 0.95 : 1.7;
    ctx.scale(sc, sc);
    tdEnemy({ t, x: 0, y: t === "jelly" ? 6 : 0, off: 0, dir: 1, ph: 0, k: "b", hp: 1, max: 1, slow: 0, hit: 0 });
    TD_EN_IMG[t] = c.toDataURL();
  } catch (e) {
    TD_EN_IMG[t] = "";
  } finally {
    ctx = keep;
  }
  return TD_EN_IMG[t];
}
// Ikonki wież (do zakładki Łączenie): wieża na 3. poziomie narysowana przez tdTower
const TD_TW_IMG = {};
function tdTowerIco(k) {
  if (TD_TW_IMG[k] !== undefined) return TD_TW_IMG[k];
  const c = document.createElement("canvas"),
    keep = ctx;
  c.width = c.height = 64;
  try {
    ctx = c.getContext("2d");
    ctx.translate(32, 56);
    ctx.scale(0.88, 0.88);
    tdTower({ k, x: 0, y: 0, lv: 2, anim: 0, cd: 1, stun: 0, aim: -1.57, gen: 1 });
    TD_TW_IMG[k] = c.toDataURL();
  } catch (e) {
    TD_TW_IMG[k] = "";
  } finally {
    ctx = keep;
  }
  return TD_TW_IMG[k];
}
// Zakładka „Łączenie”: jakie pary wież dają którą mutację i co ona robi (z TD_MIX i TD_TOWERS)
function tdMixHTML() {
  const ico = (k) => `<img class="bIco" src="${tdTowerIco(k)}" alt="">`,
    nm = (k) => TD_TOWERS[k].n,
    muts = Object.keys(TD_TOWERS).filter((k) => TD_TOWERS[k].mut);
  const rows = muts
    .map((m) => {
      const pairs = Object.keys(TD_MIX)
        .filter((p) => TD_MIX[p] === m)
        .map((p) => p.split("+"))
        .map(([a, b]) => `<div class="bPair">${ico(a)}${ico(b)}<span>${a === b ? "2 × " + nm(a) : nm(a) + " + " + nm(b)}</span></div>`)
        .join("");
      const d = TD_TOWERS[m].d.replace(/^Mutacja:\s*/, "");
      return `<div class="bRow"><div class="bTop"><span class="bAv">${ico(m)}</span><b>${nm(m)}</b></div>${pairs}<div class="bTxt">${d.charAt(0).toUpperCase() + d.slice(1)}</div></div>`;
    })
    .join("");
  return `<div class="bLeg">Dotknij wieży → „Połącz” → dotknij sąsiedniej wieży na <b>tym samym poziomie</b>. Koszt: ${TD_MERGE}◆. Obie wieże zmieniają się w mutację na tym samym poziomie. Łączą się wieże, które strzelają (Kryształowa, Koralowa, Bąbelkowa, Strażnica i Rozgwiazda) – 15 par. Perłopławu, Muszli syreny, Skarbca i mutacji nie da się łączyć.</div>${rows}`;
}
let TDbest = { open: false, key: "", first: null, firstLv: -1, tab: 0 };
// Od której fali pojawia się każdy stwór na tej mapie (liczone raz na mapę)
function tdBestFirst(L, li) {
  if (TDbest.firstLv === li && TDbest.first) return TDbest.first;
  const f = {};
  for (let n = 0; n < L.waves; n++) for (const [t] of tdWave(L, n)) if (f[t] === undefined) f[t] = n;
  TDbest.first = f;
  TDbest.firstLv = li;
  return f;
}
// Statystyki stwora t w fali o indeksie n (0..waves-1) – te same wzory co tdSpawn
function tdBestStats(L, t, n) {
  const d = TD_EN[t],
    mul = tdHpMul(L, t, n);
  return { hp: Math.round(d.hp * mul), sp: Math.round(d.sp * (1 + 0.025 * n)), arm: d.armor || 0, lives: d.lives, gold: d.gold };
}
// kafelek statystyki (wspólny z okienkiem „i” Krainy kawy w `53`): cls – kolor tła, ico – emotka, val – wartość, lbl – podpis
function infoSt(cls, ico, val, lbl) {
  return `<span class="st ${cls}${val === "–" ? " off" : ""}"><i>${ico}</i><b>${val}</b><small>${lbl}</small></span>`;
}
function tdBestHTML() {
  const L = TD.L,
    n = TD.mode === "wave" ? TD.wave - 1 : Math.min(TD.wave, L.waves - 1),
    first = tdBestFirst(L, TD.lv),
    now = {};
  for (const [t] of tdWave(L, n)) now[t] = (now[t] || 0) + 1;
  const head = TD.mode === "wave" ? `Fala ${n + 1}/${L.waves} – teraz` : `Fala ${n + 1}/${L.waves} – następna`;
  const later = TD_EORD.filter((t) => first[t] > n && !now[t]).sort((a, b) => first[a] - first[b]),
    soon = later.length
      ? `<div class="bH">Później dopłyną</div><div class="bSoon">${later.map((t) => `<span><img class="bIco" src="${tdBestIco(t)}" alt="">${TD_EN[t].n} <i>fala ${first[t] + 1}</i></span>`).join("")}</div>`
      : "";
  const rows = TD_EORD.filter((t) => first[t] !== undefined && (first[t] <= n || now[t]))
    .sort((a, b) => (now[b] ? 1 : 0) - (now[a] ? 1 : 0))
    .map((t) => {
      const d = TD_EN[t],
        s = tdBestStats(L, t, n),
        extra = [];
      if (d.slowRes) extra.push(`odporność na spowolnienie ${Math.round(d.slowRes * 100)}%`);
      if (d.heal) extra.push(`leczy w promieniu ${d.heal[0]}`);
      if (d.ink) extra.push(`atrament: promień ${d.ink[0]}, ${String(d.ink[1]).replace(".", ",")} s`);
      if (d.shell) extra.push(`skorupa co ${d.shell[0]} s na ${String(d.shell[1]).replace(".", ",")} s`);
      if (d.split) extra.push(`po śmierci ${d.split[1]} × ${TD_EN[d.split[0]].n.toLowerCase()}`);
      if (d.stun) extra.push(`ogłusza co ${d.stun[0]} s na ${String(d.stun[2]).replace(".", ",")} s`);
      const tag = now[t] ? `<em>×${now[t]} w tej fali</em>` : `<em class="later">nie w tej fali</em>`;
      return `<div class="bRow${now[t] ? "" : " dim"}"><div class="bTop"><span class="bAv"><img class="bIco" src="${tdBestIco(t)}" alt=""></span><b>${d.n}</b>${tag}</div><div class="bStats">${infoSt("hp", "❤️", s.hp, "zdrowie")}${infoSt("arm", "🛡️", s.arm || "–", "pancerz")}${infoSt("sp", "💨", s.sp, "szybkość")}${infoSt("lv", "💔", s.lives, "zabiera żyć")}${infoSt("gd", "🪙", s.gold, "nagroda")}</div><div class="bTxt">${TD_EN_INFO[t]}</div>${extra.length ? `<div class="bTags">${extra.map((x) => `<span>${x}</span>`).join("")}</div>` : ""}</div>`;
    })
    .join("");
  const cur = rows ? `<div class="bH">${TD.mode === "wave" ? "W tej fali i wcześniej" : "Znane stwory"}</div>${rows}` : "";
  return `<div class="bHead"><b>Stwory</b><span><i>${head}</i></span><button id="bestX" aria-label="Zamknij">✕</button></div>${tdBestTabs()}${tdBestPause()}<div id="bestBox" class="pgBox">${cur}${soon}<div class="bNote">Z każdą falą stwory mają więcej zdrowia i płyną trochę szybciej.</div></div><div class="rnav" id="bestNav"></div>`;
}
// czy gra stoi przez otwarte okienko (fala trwa) – wtedy dotyk mapy i klawisze nic nie budują (tdTap/tdKey w `27`)
function tdInfoPaused() {
  return TDbest.open && TD.mode === "wave" && $("bestP").style.display === "block";
}
function tdInfoClose() {
  TDbest.open = false;
  tdBestTick();
}
function tdBestPause() {
  return TD.mode === "wave" ? `<div class="bPause">⏸ Gra stoi, dopóki czytasz – dotknij mapy, żeby wrócić</div>` : "";
}
function tdBestTabs() {
  return `<div class="bTabs"><button data-t="0" class="${TDbest.tab ? "" : "on"}">🐟 Stwory</button><button data-t="1" class="${TDbest.tab ? "on" : ""}">✦ Łączenie wież</button></div>`;
}
function tdBestTick() {
  const b = $("bestBtn"),
    p = $("bestP");
  if (!b || !p) return;
  const rst = $("rstBtn"),
    on = 2 === BI && !menuOpen && TD && TD.L && (TD.mode === "build" || TD.mode === "wave") && rst && rst.style.display !== "none";
  b.style.display = on ? "flex" : "none";
  b.classList.toggle("on", on && TDbest.open);
  if (!on || !TDbest.open) {
    p.style.display = "none";
    TDbest.key = "";
    return;
  }
  p.style.display = "block";
  const key = TDbest.tab ? "mix:" + TD.mode : TD.lv + ":" + TD.wave + ":" + TD.mode;
  if (key !== TDbest.key) {
    TDbest.key = key;
    p.innerHTML = TDbest.tab
      ? `<div class="bHead"><b>Łączenie wież</b><span><i>mutacje</i></span><button id="bestX" aria-label="Zamknij">✕</button></div>${tdBestTabs()}${tdBestPause()}<div id="bestBox" class="pgBox">${tdMixHTML()}</div><div class="rnav" id="bestNav"></div>`
      : tdBestHTML();
    $("bestX").onclick = () => ((TDbest.open = false), tdBestTick());
    for (const t of p.querySelectorAll(".bTabs button")) t.onclick = () => ((TDbest.tab = +t.dataset.t), tdBestTick());
    pgLay("best", 1); // strony zamiast przewijania (55)
  }
}
(() => {
  const b = $("bestBtn"),
    p = $("bestP");
  if (!b || !p) return;
  b.onclick = (e) => {
    e.stopPropagation();
    TDbest.open = !TDbest.open;
    tdBestTick();
  };
  for (const el of [b, p]) el.addEventListener("pointerdown", (e) => e.stopPropagation());
  setInterval(tdBestTick, 250);
})();
