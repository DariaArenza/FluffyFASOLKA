// Podwodna twierdza: opis stworów pod przyciskiem restartu (#bestBtn → okienko #bestP).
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
  boss: "Ogłusza wieże, ma pancerz i leczy go konik morski. Płynie na samym końcu ostatniej fali.",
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
    ctx.scale(t === "boss" ? 0.95 : 1.7, t === "boss" ? 0.95 : 1.7);
    tdEnemy({ t, x: 0, y: t === "jelly" ? 6 : 0, off: 0, dir: 1, ph: 0, k: "b", hp: 1, max: 1, slow: 0, hit: 0 });
    TD_EN_IMG[t] = c.toDataURL();
  } catch (e) {
    TD_EN_IMG[t] = "";
  } finally {
    ctx = keep;
  }
  return TD_EN_IMG[t];
}
let TDbest = { open: false, key: "", first: null, firstLv: -1 };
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
    mul = t === "boss" ? L.bossMul * L.hpMul * (1 + 0.06 * L.waves) : L.hpMul * (1 + 0.17 * n);
  return { hp: Math.round(d.hp * mul), sp: Math.round(d.sp * (1 + 0.025 * n)), arm: d.armor || 0, lives: d.lives, gold: d.gold };
}
function tdBestHTML() {
  const L = TD.L,
    n = TD.mode === "wave" ? TD.wave - 1 : Math.min(TD.wave, L.waves - 1),
    first = tdBestFirst(L, TD.lv),
    now = {};
  for (const [t] of tdWave(L, n)) now[t] = (now[t] || 0) + 1;
  const head = TD.mode === "wave" ? `Fala ${n + 1}/${L.waves} – teraz` : `Fala ${n + 1}/${L.waves} – następna`;
  const later = TD_EORD.filter((t) => first[t] > n && !now[t]).sort((a, b) => first[a] - first[b]),
    soon = later.length ? `<div class="bNote">Później dopłyną: ${later.map((t) => `${TD_EN[t].n} (fala ${first[t] + 1})`).join(", ")}</div>` : "";
  const rows = TD_EORD.filter((t) => first[t] !== undefined && (first[t] <= n || now[t]))
    .sort((a, b) => (now[b] ? 1 : 0) - (now[a] ? 1 : 0))
    .map((t) => {
      const d = TD_EN[t],
        s = tdBestStats(L, t, n),
        extra = [];
      if (d.slowRes) extra.push(`odporność na spowolnienie ${Math.round(d.slowRes * 100)}%`);
      if (d.heal) extra.push(`leczy w promieniu ${d.heal[0]}`);
      if (d.stun) extra.push(`ogłusza co ${d.stun[0]} s na ${String(d.stun[2]).replace(".", ",")} s (promień ${d.stun[1]})`);
      const tag = now[t] ? `<em>×${now[t]} w tej fali</em>` : `<em class="later">nie w tej fali</em>`;
      return `<div class="bRow${now[t] ? "" : " dim"}"><div class="bTop"><img class="bIco" src="${tdBestIco(t)}" alt=""><b>${d.n}</b>${tag}</div><div class="bStats"><span title="Zdrowie">❤️ ${s.hp}</span><span title="Pancerz">🛡️ ${s.arm || "–"}</span><span title="Szybkość">💨 ${s.sp}</span><span title="Ile żyć zabiera">💔 ${s.lives}</span><span title="Nagroda">🪙 ${s.gold}</span></div><div class="bTxt">${TD_EN_INFO[t]}${extra.length ? " <i>(" + extra.join(", ") + ")</i>" : ""}</div></div>`;
    })
    .join("");
  return `<div class="bHead"><b>Stwory</b><span>${head}</span><button id="bestX" aria-label="Zamknij">✕</button></div><div class="bLeg">❤️ zdrowie · 🛡️ pancerz · 💨 szybkość · 💔 zabiera żyć · 🪙 nagroda</div>${rows}${soon}<div class="bNote">Z każdą falą stwory mają więcej zdrowia i płyną trochę szybciej.</div>`;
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
  const key = TD.lv + ":" + TD.wave + ":" + TD.mode;
  if (key !== TDbest.key) {
    TDbest.key = key;
    p.innerHTML = tdBestHTML();
    $("bestX").onclick = () => ((TDbest.open = false), tdBestTick());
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
