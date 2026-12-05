// 14_kolekcja_sklep_skrzynie.js — rekordy, ulepszenia (UPGS), losowanie czapek, polaroid, album, sklep, okno skrzyni (showChest)
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
let HS = { disc: {}, cnt: {}, traded: {} };
try {
  const t = JSON.parse(localStorage.getItem("fasolka_hs") || "null");
  t
    ? (HS = t)
    : (owned || []).forEach((t) => {
        HD[t] && ((HS.disc[t] = 1), (HS.cnt[t] = 1));
      });
} catch (t) {}
let UPG = {};
try {
  UPG = JSON.parse(localStorage.getItem("fasolka_upg") || "{}");
} catch (t) {}
function saveHS() {
  try {
    (localStorage.setItem("fasolka_hs", JSON.stringify(HS)),
      localStorage.setItem("fasolka_upg", JSON.stringify(UPG)));
  } catch (t) {}
  saveHats();
}
function giveHat(t) {
  const l = !HS.disc[t];
  return (
    (HS.disc[t] = 1),
    (HS.cnt[t] = (HS.cnt[t] || 0) + 1),
    delete HS.traded[t],
    saveHS(),
    l && setTimeout(() => setsCheck(), 3500),
    l
  );
}
function discCount() {
  return Object.keys(HS.disc).length;
}
function hatVal(t) {
  return RAR[HD[t].r].val;
}
function rollHat(t) {
  const l = Math.random(),
    e = t || 0,
    c = l < 0.45 - e ? "c" : l < 0.8 - 0.5 * e ? "r" : "e";
  let o = HDB.filter((t) => t[2] === c && !t[6]);
  const i = o.filter((t) => !HS.disc[t[0]]);
  return (i.length && Math.random() < 0.6 && (o = i), o[Math.floor(Math.random() * o.length)][0]);
}
const UPGS = [
  { id: "dj", n: "Podwójny skok", d: "Drugi skok w powietrzu", p: 50, e: "🐾", as: 1 },
  { id: "glide", n: "Szybowanie", d: "Trzymaj skok, by wolno opadać na listku", p: 30, e: "🍃" },
  {
    id: "shield",
    n: "Tarcza",
    d: "Jedno ukłucie bez cofania – odnawia się przy krysztale",
    p: 25,
    e: "🛡️",
    as: 1,
  },
  { id: "calm", n: "Spokojna mgła", d: "Mgła i chmury rosną wolniej", p: 20, e: "🌫️" },
  { id: "mag", n: "Magnes na ser", d: "Ser sam przylatuje do Fasolki", p: 15, e: "🧲" },
  { id: "light", n: "Lekkie łapki", d: "Płatki dłużej się trzymają", p: 12, e: "🌸" },
  { id: "climb", n: "Szybkie łapki", d: "Szybsza wspinaczka po lianach", p: 10, e: "🌿" },
  { id: "comp", n: "Kompas sekretów", d: "Strzałka wskazuje ukryte pokoje", p: 8, e: "🧭" },
];
// Ulepszenia wiewiórki w trybach (BI 2–5): małe bonusy na start gry, kupowane czapkami jak UPGS.
// Działają tylko w swoim biomie – efekty: tdStart/tdMousePower (25/25b), glReset/glLand (31/32), kwStart (48), kmReset (60).
const UPGS_B = {
  2: [
    { id: "td_coin", n: "Skarbonka", d: "Więcej monet na start mapy (+25%)", p: 30, e: "🪙" },
    { id: "td_en", n: "Perłowy zapas", d: "+2 ◆ energii na start mapy", p: 25, e: "💎" },
    { id: "td_bub", n: "Mocna bańka", d: "Bańka myszki trzyma stwory 4,5 s zamiast 3 s", p: 20, e: "🫧" },
  ],
  3: [
    { id: "gl_shield", n: "Grzybkowa tarcza", d: "Start biegu z tarczą", p: 30, e: "🛡️" },
    { id: "gl_combo", n: "Długie combo", d: "Na następny skok combo masz 4 s zamiast 3 s", p: 25, e: "🔗" },
    { id: "gl_mag", n: "Magnes na zarodniki", d: "Start biegu z magnesem na ser i zarodniki", p: 20, e: "🧲" },
  ],
  4: [
    { id: "kw_gun", n: "Mocny młynek", d: "Start etapu z bronią na 2. poziomie", p: 30, e: "☕" },
    { id: "kw_pow", n: "Zapas espresso", d: "+1 Wybuch espresso na start etapu", p: 25, e: "💥" },
    { id: "kw_shield", n: "Piankowa tarcza", d: "Start etapu z tarczą", p: 20, e: "🛡️" },
  ],
  5: [
    { id: "km_shield", n: "Kosmiczna tarcza", d: "Start lotu z tarczą", p: 30, e: "🛡️" },
    { id: "km_orb", n: "Długa lina", d: "Dłuższa orbita i większe pole planet od startu", p: 25, e: "🪐" },
    { id: "km_mag", n: "Gwiezdny magnes", d: "Magnes na gwiazdki do pierwszego przystanku", p: 20, e: "🧲" },
  ],
};
function shopUpgs() {
  return UPGS_B[BI] || UPGS;
}
function magPull(t, l, e, c) {
  for (const o of t) {
    if (o.got) continue;
    const t = l - o.x,
      i = e - o.y,
      a = Math.hypot(t, i);
    if (a < 150 && a > 1) {
      const l = Math.min(a / c, (260 + 4 * (150 - a)) * c);
      ((o.x += (t / a) * l),
        (o.y += (i / a) * l),
        Math.random() < 0.12 && burst(o.x, o.y, 1, "#FFE27A", 30, 40, 10));
    }
  }
}
function up(t) {
  return !!(UPG[t] && UPG[t].own && UPG[t].on);
}
let runAssist = !1;
function hatCanvas(t, l, e) {
  const c = document.createElement("canvas");
  c.width = c.height = 2 * l;
  const o = c.getContext("2d");
  ((o.fillStyle = e ? "#ECE8F2" : RAR[HD[t].r].bg), o.fillRect(0, 0, c.width, c.height));
  const i = document.createElement("canvas");
  i.width = i.height = c.width;
  const a = ctx;
  if (
    ((ctx = i.getContext("2d")),
    ctx.setTransform((2 * l) / 100, 0, 0, (2 * l) / 100, 0, 0),
    ctx.translate(50, 64),
    ctx.scale(1.05, 1.05),
    (ctx.fillStyle = "#F4F0E8"),
    ctx.beginPath(),
    ctx.ellipse(0, 30, 30, 22, 0, Math.PI, 6.283),
    ctx.fill(),
    hatShape(t),
    (ctx = a),
    e)
  ) {
    const t = i.getContext("2d");
    (t.setTransform(1, 0, 0, 1, 0, 0),
      (t.globalCompositeOperation = "source-in"),
      (t.fillStyle = "#C9C2D9"),
      t.fillRect(0, 0, i.width, i.height));
  }
  return (
    o.drawImage(i, 0, 0),
    e &&
      ((o.fillStyle = "#9A90B8"),
      (o.font = `900 ${0.5 * l}px Roboto,Arial,sans-serif`),
      (o.textAlign = "center"),
      (o.textBaseline = "middle"),
      o.fillText("?", c.width / 2, 0.5 * c.height)),
    (c.style.width = c.style.height = "100%"),
    c
  );
}
function polaroid(t, l) {
  l = l || {};
  const e = document.createElement("div");
  ((e.className = "pol"), e.style.setProperty("--rot", (l.rot || 0) + "deg"));
  const c = !HS.disc[t] && !l.show,
    o = document.createElement("div");
  ((o.className = "ph"),
    (o.style.borderColor = c ? "#DDD6EA" : RAR[HD[t].r].col),
    o.appendChild(hatCanvas(t, 64, c)),
    e.appendChild(o));
  const i = document.createElement("div");
  if (((i.className = "cap"), (i.textContent = c ? "???" : HD[t].n), e.appendChild(i), !c && !l.noBadges)) {
    const l = HS.cnt[t] || 0;
    if (l > 1) {
      const t = document.createElement("b");
      ((t.className = "cnt"), (t.textContent = "×" + l), e.appendChild(t));
    }
    if (HS.traded[t] && !l) {
      const t = document.createElement("div");
      ((t.className = "stamp"), (t.textContent = "WYMIENIONO"), e.appendChild(t));
    }
    if (wearing === t) {
      const t = document.createElement("div");
      ((t.className = "wear"), (t.textContent = "noszę"), e.appendChild(t));
    }
  }
  if (l.badge) {
    const t = document.createElement("div");
    ((t.className = "newb" + ("NOWA!" === l.badge ? "" : " dup")),
      (t.textContent = l.badge),
      e.appendChild(t));
  }
  return e;
}
let popupOpen = !1;
function showPop(t) {
  ((popupOpen = !0),
    ($(t).style.display = "flex"),
    "function" == typeof pgOpenFor && pgOpenFor(t),
    (K.left = K.right = K.jump = 0),
    ptr.clear(),
    recomputeTouch());
}
function hidePop(t) {
  (($(t).style.display = "none"),
    (popupOpen = ["album", "shop", "chestPop", "wardrobe", "saveP", "rulesP", "setP", "photoP", "rapP"].some(
      (t) => "flex" === $(t).style.display,
    )),
    popupOpen || menuOpen || (playT = T - 8));
}
let albPage = 0,
  albSel = null;
const PER = 9;
function openAlbum() {
  (seenSet("alb", discCount()), setsCheck());
  ((albSel = null), renderAlbum(), showPop("album"));
}
function renderAlbum() {
  const t = Math.ceil(HATN / PER);
  ((albPage = Math.max(0, Math.min(t - 1, albPage))),
    ($("albCount").textContent = `Odkryte ${discCount()} / ${HATN}`));
  const l = $("albGrid");
  ((l.innerHTML = ""),
    HDB.slice(albPage * PER, albPage * PER + PER).forEach((t, e) => {
      const c = polaroid(t[0], { rot: ((37 * e) % 7) - 3 });
      (albSel === t[0] && c.classList.add("sel"),
        (c.onclick = () => {
          ((albSel = t[0]), renderAlbum());
        }),
        l.appendChild(c));
    }),
    ($("albPg").textContent = `${albPage + 1} / ${t}`),
    setsBar());
  const e = $("albDet");
  if (albSel && albSel.startsWith("set:")) return void (e.innerHTML = setDetHtml(albSel.slice(4)));
  if (!albSel)
    return void (e.innerHTML = '<span class="hint">Dotknij zdjęcia, aby zobaczyć szczegóły</span>');
  const c = HD[albSel],
    o = HS.disc[albSel],
    i = HS.cnt[albSel] || 0;
  if (
    ((e.innerHTML = o
      ? `<div><b>${c.n}</b> <span class="rar" style="background:${RAR[c.r].col}">${RAR[c.r].n} · ${RAR[c.r].val} ✦</span><div class="ds">${c.d}</div><div class="ds2">${i ? "Masz: " + i : "Oddana wiewiórce – znajdź ją ponownie w skrzyni!"}</div></div>`
      : `<div><b>???</b> <span class="rar" style="background:${RAR[c.r].col}">${RAR[c.r].n}</span><div class="ds">Jeszcze nie odkryta. ${c.td ? (c.id.startsWith("gl_") ? "Nagroda za rekord w Grzybnej nieskończoności." : "Nagroda z Podwodnej twierdzy.") : "l" === c.r ? "Leży gdzieś na mapie..." : "Szukaj w sekretnych skrzyniach."}</div></div>`),
    o && i)
  ) {
    const t = document.createElement("button");
    ((t.className = "btn mini"),
      (t.textContent = wearing === albSel ? "Zdejmij" : "Załóż"),
      (t.onclick = () => {
        ((wearing = wearing === albSel ? null : albSel), saveHats(), renderAlbum());
      }),
      e.appendChild(t));
  }
}
let pickFor = null,
  pickSel = {};
function shopBar() {
  let t = $("shopBar");
  return (
    t ||
      ((t = document.createElement("div")),
      (t.id = "shopBar"),
      (t.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding-top:6px"),
      $("shopBody").after(t)),
    t
  );
}
function openShop() {
  ((pickFor = null), shopPortrait(), renderShop(), showPop("shop"));
}
// portret wiewiórki w stroju aktualnego biomu nad tytułem sklepu (sqNew z 16)
function shopPortrait() {
  let c = $("shopSq");
  c ||
    ((c = document.createElement("canvas")),
    (c.id = "shopSq"),
    (c.width = c.height = 132),
    $("shopTitle").before(c));
  const g = c.getContext("2d"),
    a = ctx;
  (g.setTransform(1, 0, 0, 1, 0, 0), g.clearRect(0, 0, 132, 132), (ctx = g));
  try {
    (ctx.setTransform(2, 0, 0, 2, 0, 0),
      (ctx.fillStyle = "rgba(180,160,220,.25)"),
      ell(33, 58, 18, 3.5),
      sqNew(31, 58, 1.05, { fit: BI, happy: 1 }));
  } finally {
    ctx = a;
  }
}
function myValue() {
  let t = 0;
  for (const l in HS.cnt) HS.cnt[l] > 0 && (t += HS.cnt[l] * hatVal(l));
  return t;
}
function renderShop() {
  const t = $("shopBody"),
    l = Object.values(HS.cnt).reduce((t, l) => t + l, 0);
  if (
    (($("shopInfo").innerHTML =
      `<span class="tag">${ICO.hat}${l} czapek</span><span class="tag">✦ ${myValue()} wartości</span>`),
    (t.innerHTML = ""),
    !pickFor)
  ) {
    ((shopBar().innerHTML = ""),
      ($("shopTitle").textContent = "Ulepszenia: " + BIOMES[BI].name),
      shopUpgs().forEach((l) => {
        const e = UPG[l.id] || {},
          c = document.createElement("div");
        ((c.className = "uprow"),
          (c.innerHTML = `<i class="ue">${l.e}</i><div class="ut"><b>${l.n}</b><span>${l.d}</span></div>`));
        const o = document.createElement("button");
        (e.own
          ? ((o.className = "btn mini tog2" + (e.on ? "" : " off")),
            (o.innerHTML = `<b class="st${e.on ? "" : " off"}"></b>${e.on ? "wł." : "wył."}`),
            (o.onclick = () => {
              ((e.on = !e.on), (UPG[l.id] = e), saveHS(), renderShop());
            }))
          : ((o.className = "btn mini buy"),
            (o.textContent = `${l.p} ✦`),
            (o.onclick = () => {
              ((pickFor = l), (pickSel = {}), renderShop());
            })),
          c.appendChild(o),
          t.appendChild(c));
      }));
    const l = document.createElement("div");
    return (
      (l.className = "keys"),
      (l.textContent =
        BI < 2
          ? "Działają w Lawendowej wieży i Wiśniowym ogrodzie. ★ za czas liczy się tylko bez podwójnego skoku i tarczy."
          : "Działają tylko w tym biomie – w innym biomie wiewiórka ma inne ulepszenia."),
      void t.appendChild(l)
    );
  }
  const e = pickFor,
    c = Object.entries(pickSel).reduce((t, [l, e]) => t + e * hatVal(l), 0);
  $("shopTitle").textContent = "Wybierz czapeczki dla wiewiórki";
  const o = document.createElement("div");
  ((o.className = "pickh"),
    (o.innerHTML = `<b>${e.e} ${e.n}</b><span>${c} / ${e.p} ✦</span>`),
    t.appendChild(o));
  const i = document.createElement("div");
  ((i.style.cssText = "height:8px;border-radius:4px;background:#EDE6F6;overflow:hidden;margin:0 2px 4px"),
    (i.innerHTML = `<div style="height:100%;width:${Math.min(100, (c / e.p) * 100)}%;background:${c >= e.p ? "#7CC27E" : "#B48AE6"};border-radius:4px"></div>`),
    t.appendChild(i));
  const a = document.createElement("div");
  a.className = "grid g4";
  const r = HDB.map((t) => t[0]).filter((t) => HS.cnt[t] > 0);
  (r.length ||
    (a.innerHTML = '<span class="hint">Nie masz jeszcze czapeczek. Szukaj sekretnych skrzyń!</span>'),
    r.forEach((t) => {
      const l = polaroid(t, { noBadges: !0 }),
        e = pickSel[t] || 0,
        c = document.createElement("b");
      if (((c.className = "cnt val"), (c.textContent = `${hatVal(t)}✦`), l.appendChild(c), e)) {
        l.classList.add("sel");
        const c = document.createElement("div");
        ((c.className = "newb dup"), (c.textContent = `oddaję ${e}/${HS.cnt[t]}`), l.appendChild(c));
      }
      ((l.onclick = () => {
        const l = pickSel[t] || 0;
        ((pickSel[t] = l >= HS.cnt[t] ? 0 : l + 1), renderShop());
      }),
        a.appendChild(l));
    }),
    t.appendChild(a));
  const x = shopBar();
  x.innerHTML = "";
  const n = document.createElement("button");
  ((n.className = "btn soft"),
    (n.innerHTML = "<span>Dobierz za mnie</span>"),
    (n.onclick = () => {
      pickSel = {};
      const t = [];
      for (const l of r) {
        const e = HS.cnt[l];
        for (let c = 0; c < e; c++) t.push({ id: l, v: hatVal(l), last: 0 === c });
      }
      t.sort((t, l) => t.last - l.last || t.v - l.v);
      let l = 0;
      for (const c of t) {
        if (l >= e.p) break;
        ((pickSel[c.id] = (pickSel[c.id] || 0) + 1), (l += c.v));
      }
      renderShop();
    }));
  const s = document.createElement("button");
  s.className = "btn big";
  const f = e.p - c;
  ((s.disabled = f > 0),
    (s.style.opacity = f > 0 ? 0.5 : 1),
    (s.innerHTML = f > 0 ? `<span>Brakuje ${f} ✦</span>` : `<span>Kup – ${e.n}</span>`),
    (s.onclick = () => {
      if (c < e.p) return;
      for (const [t, l] of Object.entries(pickSel))
        l &&
          ((HS.cnt[t] -= l),
          HS.cnt[t] <= 0 && ((HS.cnt[t] = 0), (HS.traded[t] = 1), wearing === t && (wearing = null)));
      ((UPG[e.id] = { own: 1, on: 1 }), saveHS(), sfx("win"));
      const t = e.n;
      ((pickFor = null), renderShop());
      const l = document.createElement("div");
      ((l.className = "keys"),
        (l.style.cssText = "background:#E6F6E2;color:#3E7A3A;border-radius:12px;padding:8px;font-weight:800"),
        (l.textContent = `✓ Kupiono: ${t}! Ulepszenie jest włączone.`),
        $("shopBody").prepend(l),
        pgLay("shop", 0));
    }),
    x.appendChild(n),
    x.appendChild(s));
}
// Okno skrzyni: najpierw krótka animacja na kanwie (skrzynia drży, uchyla się, wylatuje światło
// w kolorze najrzadszej czapki, czapki obracają się w powietrzu), potem siatka polaroidów.
// Dotknięcie animacji ją pomija. Rzadka czapka (r/e/l) daje myszce rumieńce (P.blush, 28_dzien_combo.js).
const RAR_ORD = { c: 0, r: 1, e: 2, l: 3 },
  RAR_GLOW = { c: "#FFF1C2", r: "#7CC4F2", e: "#B98CF2", l: "#FFC94A" };
let chestAnim = null;
function showChest(t, l) {
  const e = document.querySelector("#chestPop .ms"),
    c = $("chestGrid"),
    o = $("chestOk"),
    i = l || (1 === t.length ? "Nowa czapeczka!" : `Masz ${t.length} czapeczki!`);
  ((c.innerHTML = ""),
    t.map((t, l) => {
      const e = polaroid(t.id, { rot: 4 * (l - 1), noBadges: !0, badge: t.nw ? "NOWA!" : "+1 duplikat" }),
        c = HD[t.id].r;
      (RAR_ORD[c] >= 2 && (e.style.boxShadow = `0 0 14px ${RAR_GLOW[c]}, 0 1.5px 0 rgba(90,60,120,.18)`),
        (e.style.animationDelay = 0.12 * l + "s"));
      return e;
    }).forEach((t) => c.appendChild(t)));
  // najrzadsza czapka decyduje o kolorze poświaty i rumieńcach
  const a = t.reduce((t, l) => Math.max(t, RAR_ORD[HD[l.id].r] || 0), 0),
    r = ["c", "r", "e", "l"][a];
  a >= 1 && ((P.blush = 2.2 + 0.8 * a), (P.blushK = 0.55 + 0.15 * a));
  let x = $("chestAnim");
  x ||
    ((x = document.createElement("canvas")),
    (x.id = "chestAnim"),
    (x.width = 600),
    (x.height = 400),
    c.parentNode.insertBefore(x, c));
  const n = () => {
    chestAnim &&
      ((chestAnim = null),
      (x.style.display = "none"),
      e && (e.textContent = i),
      (c.style.display = ""),
      c.classList.remove("pop"),
      void c.offsetWidth,
      c.classList.add("pop"),
      (o.style.visibility = ""));
  };
  ((x.onclick = n),
    e && (e.textContent = "Co jest w środku?"),
    (x.style.display = "block"),
    (c.style.display = "none"),
    (o.style.visibility = "hidden"),
    (chestAnim = { t: 0, ids: t.map((t) => t.id), col: RAR_GLOW[r], rar: a, sp: [], last: performance.now(), done: n, snd: 0 }),
    showPop("chestPop"),
    CALM ? n() : requestAnimationFrame(chestAnimFrame));
}
function chestAnimFrame(t) {
  const l = chestAnim;
  if (!l) return;
  if ("flex" !== $("chestPop").style.display) return void (chestAnim = null);
  const e = Math.min(0.05, (t - l.last) / 1e3);
  ((l.last = t), (l.t += e));
  const c = l.t,
    o = $("chestAnim"),
    i = ctx;
  ctx = o.getContext("2d");
  try {
    drawChestAnim(l, c, e);
  } finally {
    ctx = i;
  }
  // dźwięki i wibracje w kluczowych chwilach
  (0 === l.snd && c > 0.15 && ((l.snd = 1), buzz(10)),
    1 === l.snd && c > 0.95 && ((l.snd = 2), sfx("crystal"), buzz(20)),
    2 === l.snd && c > 1.45 && ((l.snd = 3), l.rar >= 2 && sfx("win")));
  c > 2.9 ? l.done() : requestAnimationFrame(chestAnimFrame);
}
function drawChestAnim(t, l, e) {
  (ctx.setTransform(2, 0, 0, 2, 0, 0), ctx.clearRect(0, 0, 300, 200));
  const c = 150,
    o = 172,
    i = t.col,
    a = Math.max(0, Math.min(1, (l - 0.9) / 0.4)), // uchylenie wieka 0..1
    r = Math.max(0, Math.min(1, (l - 1) / 0.5)), // siła światła
    x = Math.max(0, Math.min(1, (l - 1.3) / 0.9)); // wylot czapek
  // drżenie narasta, potem skok przy otwarciu
  let n = 0,
    s = 0;
  l < 0.95 && ((n = Math.sin(55 * l) * 3.2 * Math.min(1, l / 0.6)), (s = 0.05 * Math.sin(47 * l) * Math.min(1, l / 0.6)));
  const f = l > 0.9 && l < 1.15 ? -6 * Math.sin(((l - 0.9) / 0.25) * Math.PI) : 0;
  // promienie światła w kolorze rzadkości
  if (r > 0) {
    (ctx.save(), ctx.translate(c, o - 36), (ctx.globalAlpha = 0.5 * r), (ctx.fillStyle = i));
    const t = 0.2 * l;
    for (let l = 0; l < 12; l++) {
      const e = -Math.PI / 2 + (l - 5.5) * 0.24 + 0.08 * Math.sin(t + l),
        c = 150 * r * (l % 2 ? 0.8 : 1);
      (ctx.beginPath(),
        ctx.moveTo(0, 0),
        ctx.lineTo(c * Math.cos(e - 0.06), c * Math.sin(e - 0.06)),
        ctx.lineTo(c * Math.cos(e + 0.06), c * Math.sin(e + 0.06)),
        ctx.fill());
    }
    ctx.restore();
    const e = ctx.createRadialGradient(c, o - 70, 4, c, o - 70, 90);
    (e.addColorStop(0, i), e.addColorStop(1, "rgba(255,255,255,0)"), (ctx.globalAlpha = 0.6 * r), (ctx.fillStyle = e), ctx.fillRect(0, 0, 300, 200), (ctx.globalAlpha = 1));
  }
  // skrzynia: do otwarcia zamknięta z unoszącym się wiekiem, potem otwarta
  if ((ctx.save(), ctx.translate(c + n, o + f), ctx.rotate(s), a < 1)) {
    const t = -22.4;
    (ctx.save(), ctx.beginPath(), ctx.rect(-50, t, 100, 60), ctx.clip(), drawChest(0, 0, !1), ctx.restore());
    // szpara ze światłem pod wiekiem
    a > 0 && ((ctx.fillStyle = i), (ctx.globalAlpha = 0.9), ctx.fillRect(-28, t - 14 * a, 56, 14 * a + 1), (ctx.globalAlpha = 1));
    (ctx.save(),
      ctx.translate(-32, t),
      ctx.rotate(-0.5 * a),
      ctx.translate(32, -t - 14 * a),
      ctx.beginPath(),
      ctx.rect(-50, -60, 100, 60 + t),
      ctx.clip(),
      drawChest(0, 0, !1),
      ctx.restore());
  } else drawChest(0, 0, !0, 0);
  ctx.restore();
  // iskierki
  if (r > 0 && Math.random() < 0.6 * r)
    t.sp.push({ x: c + 40 * (Math.random() - 0.5), y: o - 34, vx: 70 * (Math.random() - 0.5), vy: -60 - 80 * Math.random(), a: 1 });
  for (const l of t.sp) ((l.x += l.vx * e), (l.y += l.vy * e), (l.a -= 0.9 * e));
  t.sp = t.sp.filter((t) => t.a > 0);
  for (const l of t.sp) ((ctx.globalAlpha = l.a), (ctx.fillStyle = l.a > 0.5 ? "#fff" : i), circ(l.x, l.y, 1.6));
  ctx.globalAlpha = 1;
  // czapki wylatują i obracają się w powietrzu; najrzadsza w środku
  if (x > 0) {
    const e = t.ids.slice().sort((t, l) => RAR_ORD[HD[l].r] - RAR_ORD[HD[t].r]),
      i = [0, -1, 1];
    e.forEach((t, a) => {
      const r = i[a] || 0,
        n = 1 - Math.pow(1 - x, 3),
        s = c + 78 * r * n,
        f = o - 40 - (100 - 18 * Math.abs(r)) * n + 3 * Math.sin(3 * l + a),
        h = Math.cos(9 * (1 - n) + 0.3 * Math.sin(2 * l + a)),
        d = (0 === a ? 0.62 : 0.48) * (0.4 + 0.6 * n),
        p = RAR_GLOW[HD[t].r];
      ((ctx.globalAlpha = 0.55 * n), (ctx.fillStyle = p), circ(s, f - 6, 34 * d + 6), (ctx.globalAlpha = 1));
      (ctx.save(), ctx.translate(s, f + 10 * d), ctx.scale(d * (Math.abs(h) < 0.08 ? 0.08 : h), d), hatShape(t), ctx.restore());
    });
  }
}
let chestsOpen = [];
try {
  chestsOpen = JSON.parse(localStorage.getItem("fasolka_chests" + SK) || "[]");
} catch (t) {}
function saveChests() {
  try {
    localStorage.setItem("fasolka_chests" + SK, JSON.stringify(chestsOpen));
  } catch (t) {}
}
