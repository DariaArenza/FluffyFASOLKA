// 58_kopia_zapisu.js — przypomnienie o kodzie zapisu (kopia postępu).
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Dymek #bkpTip u góry menu: „Zapisz kod postępu” / „Później”. Pokazuje się, gdy od ostatniej kopii
// przybyło BKP_HATS czapek (pierwszy raz: gdy jest ich co najmniej BKP_FIRST), najwyżej raz na BKP_GAP dni.
// Kopia liczy się dopiero po skopiowaniu kodu (bkpDone wołane z saveGo w `10`).
// Zapis: `fasolka_bkp` = { h: czapki przy ostatniej kopii, t: czas kopii, r: czas ostatniego przypomnienia }.
const BKP_HATS = 5,
  BKP_FIRST = 6,
  BKP_GAP = 3;
function bkpGet() {
  try {
    return JSON.parse(localStorage.getItem("fasolka_bkp") || "{}") || {};
  } catch (t) {
    return {};
  }
}
function bkpSet(o) {
  try {
    localStorage.setItem("fasolka_bkp", JSON.stringify(o));
  } catch (t) {}
}
function bkpDone() {
  const o = bkpGet();
  ((o.h = owned.length), (o.t = Date.now()), bkpSet(o), bkpHide());
}
function bkpNeed() {
  const o = bkpGet(),
    n = owned.length;
  if (Date.now() - (o.r || 0) < BKP_GAP * 864e5) return !1;
  return null == o.h ? n >= BKP_FIRST : n - o.h >= BKP_HATS;
}
function bkpHide() {
  const el = $("bkpTip");
  el && el.classList.remove("on");
}
let bkpTT = 0;
// wołane z refreshMenu (09) – sprawdza z opóźnieniem, żeby nie wyskakiwać razem z ekranem ładowania
function bkpCheck() {
  (clearTimeout(bkpTT),
    (bkpTT = setTimeout(() => {
      if (!menuOpen || popupOpen || !bkpNeed()) return;
      let el = $("bkpTip");
      el ||
        ((el = document.createElement("div")),
        (el.id = "bkpTip"),
        document.body.appendChild(el),
        (el.onclick = (e) => {
          const b = e.target.closest("button");
          b && (bkpHide(), "go" === b.dataset.a && openSave("ex"));
        }));
      el.innerHTML = `<b>💾 Masz już ${owned.length} czapeczek!</b><span>Zapisz kod postępu w notatkach – gdy telefon wyczyści dane, wczytasz go z powrotem.</span><div><button class="btn mini" data-a="go">Zapisz kod</button><button class="btn mini soft" data-a="no">Później</button></div>`;
      const o = bkpGet();
      ((o.r = Date.now()), bkpSet(o), el.classList.add("on"));
    }, 1500)));
}
