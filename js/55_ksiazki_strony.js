// 55_ksiazki_strony.js — okienka jako książki ze stronami (zamiast przewijania), tak jak Zasady gry (51).
// Każde okienko to „stronicowiec” w PG: elementy (items) dzielone są na strony tyle, ile mieści się
// na ekranie (rzędami – działa dla list i siatek), na dole strzałki ‹ › i kropki (.rnav, wygląd z Zasad).
// Kartkowanie: strzałki, przesunięcie palcem (element z data-pgsw), klawisze ←/→ w okienkach .ovl.
// Ukrywanie przez klasę .pgHid, więc własne style.display elementów (np. #rstWrap, #bMist) zostają.
// Okienka: Garderoba (ward), sklep wiewiórki (shop), Ustawienia (set), #bestP (best, 45), #kwiP (kwi, 53).
// showPop (14) woła pgOpenFor – pierwsze ułożenie i kolory okładki wg biomu (rbDress, RB_SPRIG z 51).
const PG = {};
const PG_ARW = (d) =>
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  (d < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7") +
  '"/></svg>';

// k – nazwa; o: root (okienko), card (to, co ma się zmieścić), box (pojemnik stron), items, nav,
// avail (ile px wysokości może mieć card), sig (zmiana = wróć na 1. stronę), keys (klawisze ←/→)
function pgDef(k, o) {
  PG[k] = Object.assign({ pg: 0, pages: [], sig: () => "", keys: 0, s: "" }, o);
}
function pgVis(e) {
  return !!(e && e.getClientRects().length);
}
// miejsce na okienko .ovl: wysokość ekranu bez marginesów na wstążkę i gałązki
function pgOvlH() {
  return innerHeight - 76;
}

// Dzieli elementy na strony: najpierw wszystkie widoczne, zbiera rzędy (ta sama góra), potem zachłannie
// dokłada rzędy, póki mieszczą się w wolnym miejscu karty. Nagłówek (.bH, .lbl) nie zostaje sam na końcu strony.
function pgLay(k, keep) {
  const p = PG[k];
  if (!p || !pgVis(p.root())) return;
  const box = p.box(),
    card = p.card(),
    nav = p.nav();
  if (!box || !card) return;
  const its = p.items().filter(Boolean),
    s = String(p.sig());
  (s !== p.s && ((keep = 0), (p.s = s)),
    its.forEach((e) => e.classList.remove("pgHid", "pgFN", "pgFP")),
    (box.style.minHeight = ""),
    nav && ((nav.style.display = ""), nav.firstChild || (nav.innerHTML = '<button class="rarw"></button>')));
  const vis = its.filter(pgVis),
    rows = [];
  vis.forEach((e) => {
    const r = e.getBoundingClientRect(),
      w = rows.find((q) => Math.abs(q.t - r.top) < 3);
    w ? ((w.b = Math.max(w.b, r.bottom)), w.els.push(e)) : rows.push({ t: r.top, b: r.bottom, els: [e] });
  });
  rows.sort((a, b) => a.t - b.t);
  vis.forEach((e) => e.classList.add("pgHid"));
  const H = Math.max(90, p.avail() - card.offsetHeight - 10),
    pages = [],
    glue = (w) => w.els.every((e) => e.matches(".bH,.lbl,.bLeg"));
  let cur = null,
    t0 = 0;
  rows.forEach((w) => {
    if (cur && w.b - t0 <= H) return void cur.push(w);
    let carry = [];
    // nagłówek na końcu strony przechodzi na następną
    while (cur && cur.length > 1 && glue(cur[cur.length - 1])) carry.unshift(cur.pop());
    ((cur = carry.concat([w])), (t0 = cur[0].t), pages.push(cur));
  });
  ((p.pages = pages.map((pg) => pg.flatMap((w) => w.els))),
    p.pages.length || p.pages.push([]),
    (p.pg = keep ? Math.min(p.pg, p.pages.length - 1) : 0));
  // stała wysokość kartki – strzałki nie skaczą przy kartkowaniu
  if (p.pages.length > 1) {
    let mh = 0;
    (p.pages.forEach((pg) => {
      (pg.forEach((e) => e.classList.remove("pgHid")),
        (mh = Math.max(mh, box.getBoundingClientRect().height)),
        pg.forEach((e) => e.classList.add("pgHid")));
    }),
      (box.style.boxSizing = "border-box"),
      (box.style.minHeight = Math.ceil(mh) + "px"));
  }
  pgShow(k, 0);
}

function pgShow(k, dir) {
  const p = PG[k],
    n = p.pages.length,
    nav = p.nav();
  p.pages.forEach((pg, i) => pg.forEach((e) => e.classList.toggle("pgHid", i !== p.pg)));
  if (nav) {
    nav.style.display = n > 1 ? "" : "none";
    let d = "";
    for (let i = 0; i < n; i++) d += '<i class="' + (i === p.pg ? "on" : "") + '"></i>';
    nav.innerHTML =
      `<button class="rarw" data-pgk="${k}" data-pgd="-1" aria-label="Poprzednia strona"${p.pg <= 0 ? " disabled" : ""}>${PG_ARW(-1)}</button>` +
      `<div class="rdots"><span class="pgDots">${d}</span><b class="pgN">${p.pg + 1} / ${n}</b></div>` +
      `<button class="rarw" data-pgk="${k}" data-pgd="1" aria-label="Następna strona"${p.pg >= n - 1 ? " disabled" : ""}>${PG_ARW(1)}</button>`;
  }
  if (dir && !CALM)
    p.pages[p.pg].forEach((e) => {
      (e.classList.remove("pgFN", "pgFP"), void e.offsetWidth, e.classList.add(dir > 0 ? "pgFN" : "pgFP"));
    });
}

function pgTurn(k, d) {
  const p = PG[k];
  if (!p) return;
  const t = p.pg + d;
  t < 0 || t >= p.pages.length || ((p.pg = t), pgShow(k, d), uiSfx("page"));
}

// Okładka w kolorach biomu (jak Zasady gry) – data-b i gałązki z RB_SPRIG (51)
function rbDress(card) {
  if (!card || !card.classList.contains("rbook")) return;
  const b = Math.max(0, Math.min(5, BI | 0));
  ((card.dataset.b = b), card.querySelectorAll(".sprig svg").forEach((s) => (s.innerHTML = RB_SPRIG[b])));
}
// wołane z showPop (14) zaraz po pokazaniu okienka
function pgOpenFor(id) {
  for (const k in PG) PG[k].root().id === id && (rbDress(PG[k].card()), pgLay(k, 0));
}

pgDef("ward", {
  root: () => $("wardrobe"),
  card: () => $("wardrobe").firstElementChild,
  box: () => $("wardGrid"),
  items: () => [...$("wardGrid").children],
  nav: () => $("wardNav"),
  avail: pgOvlH,
  keys: 1,
});
pgDef("shop", {
  root: () => $("shop"),
  card: () => $("shop").firstElementChild,
  box: () => $("shopBody"),
  // przy wyborze czapek kartkuje się tylko siatka – nagłówek z paskiem postępu zostaje na każdej stronie
  items: () => {
    const g = $("shopBody").querySelector(".grid");
    return g ? [...g.children] : [...$("shopBody").children];
  },
  nav: () => $("shopNav"),
  avail: pgOvlH,
  sig: () => (pickFor ? pickFor.id : ""),
  keys: 1,
});
pgDef("set", {
  root: () => $("setP"),
  card: () => $("setP").firstElementChild,
  box: () => $("setBox"),
  items: () => [...$("setBox").children],
  nav: () => $("setNav"),
  avail: pgOvlH,
  keys: 1,
});
// okienka informacji w twierdzy i kawie – max-height: calc(100vh - 164px) w style_b.css
pgDef("best", {
  root: () => $("bestP"),
  card: () => $("bestP"),
  box: () => $("bestBox"),
  items: () => ($("bestBox") ? [...$("bestBox").children] : []),
  nav: () => $("bestNav"),
  avail: () => innerHeight - 168,
  sig: () => TDbest.tab,
});
pgDef("kwi", {
  root: () => $("kwiP"),
  card: () => $("kwiP"),
  box: () => $("kwiBox"),
  items: () => ($("kwiBox") ? [...$("kwiBox").children] : []),
  nav: () => $("kwiNav"),
  avail: () => innerHeight - 168,
  sig: () => KWinfo.tab,
});

// Zakładka „Przygoda” w menu (09): gdy lista jest za długa na ekran, kartkuje się jak książka.
// Elementy to pojedyncze wiersze (.srow), nagłówki (.lbl) i ikonki czapek (.hcell); miejsce = ekran bez
// górnego marginesu menu (72 px) i paska zakładek na dole.
pgDef("adv", {
  root: () => document.querySelector(".mpan.mR"),
  card: () => document.querySelector(".mpan.mR"),
  box: () => $("advBox"),
  items: () => {
    const b = $("advBox");
    return b ? [...b.querySelectorAll(":scope > .ipanel, :scope > .lbl, :scope > .tags, .srow, .slist > .lbl, .hcell")] : [];
  },
  nav: () => $("advNav"),
  avail: () => innerHeight - (innerWidth > 760 ? 110 : 162),
  sig: () => BI,
  keys: 1,
});
// po przebudowie menu albo przejściu na zakładkę – ułożenie stron od nowa (ta sama strona)
function advLay() {
  try {
    pgLay("adv", 1);
  } catch (e) {}
}
// Garderoba i sklep przebudowują się po każdym kliknięciu – po przebudowie układ stron na nowo (ta sama strona)
{
  const rw = renderWardrobe,
    rs = renderShop;
  ((renderWardrobe = function () {
    (rw(), pgLay("ward", 1));
  }),
    (renderShop = function () {
      (rs(), pgLay("shop", 1));
    }));
}

// Kartkowanie: przyciski (delegacja – działa też po przebudowie okienka), palec i klawisze
document.addEventListener("click", (e) => {
  const b = e.target.closest && e.target.closest("[data-pgd]");
  b && (e.stopPropagation(), pgTurn(b.dataset.pgk, +b.dataset.pgd));
});
{
  let sw = null;
  // faza przechwytywania – #bestP/#kwiP zatrzymują pointerdown
  (document.addEventListener(
    "pointerdown",
    (e) => {
      const el = e.target.closest && e.target.closest("[data-pgsw]");
      sw = el && !e.target.closest("input,textarea,button") ? { k: el.dataset.pgsw, x: e.clientX, y: e.clientY } : null;
    },
    !0,
  ),
    document.addEventListener(
      "pointerup",
      (e) => {
        if (!sw) return;
        const dx = e.clientX - sw.x,
          dy = e.clientY - sw.y,
          k = sw.k;
        ((sw = null), Math.abs(dx) > 40 && Math.abs(dx) > 1.3 * Math.abs(dy) && pgTurn(k, dx < 0 ? 1 : -1));
      },
      !0,
    ),
    document.addEventListener("pointercancel", () => (sw = null), !0));
}
(addEventListener("keydown", (e) => {
  if (e.target.closest && e.target.closest("input,textarea")) return;
  const d = "ArrowRight" === e.code ? 1 : "ArrowLeft" === e.code ? -1 : 0;
  if (!d) return;
  for (const k in PG)
    if (PG[k].keys && pgVis(PG[k].root())) return (e.preventDefault(), void pgTurn(k, d));
}),
  addEventListener("resize", () => {
    for (const k in PG) pgVis(PG[k].root()) && pgLay(k, 1);
  }));
