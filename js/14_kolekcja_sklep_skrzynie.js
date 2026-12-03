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
  return ((HS.disc[t] = 1), (HS.cnt[t] = (HS.cnt[t] || 0) + 1), delete HS.traded[t], saveHS(), l);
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
    (K.left = K.right = K.jump = 0),
    ptr.clear(),
    recomputeTouch());
}
function hidePop(t) {
  (($(t).style.display = "none"),
    (popupOpen = ["album", "shop", "chestPop", "wardrobe", "saveP", "rulesP"].some(
      (t) => "flex" === $(t).style.display,
    )),
    popupOpen || menuOpen || (playT = T - 8));
}
let albPage = 0,
  albSel = null;
const PER = 9;
function openAlbum() {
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
    ($("albPg").textContent = `${albPage + 1} / ${t}`));
  const e = $("albDet");
  if (!albSel)
    return void (e.innerHTML = '<span class="hint">Dotknij zdjęcia, aby zobaczyć szczegóły</span>');
  const c = HD[albSel],
    o = HS.disc[albSel],
    i = HS.cnt[albSel] || 0;
  if (
    ((e.innerHTML = o
      ? `<div><b>${c.n}</b> <span class="rar" style="background:${RAR[c.r].col}">${RAR[c.r].n} · ${RAR[c.r].val} ✦</span><div class="ds">${c.d}</div><div class="ds2">${i ? "Masz: " + i : "Oddana wiewiórce – znajdź ją ponownie w skrzyni!"}</div></div>`
      : `<div><b>???</b> <span class="rar" style="background:${RAR[c.r].col}">${RAR[c.r].n}</span><div class="ds">Jeszcze nie odkryta. ${c.td ? "Nagroda z Podwodnej twierdzy." : "l" === c.r ? "Leży gdzieś na mapie..." : "Szukaj w sekretnych skrzyniach."}</div></div>`),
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
  ((pickFor = null), renderShop(), showPop("shop"));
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
      ($("shopTitle").textContent = "Wymień czapeczki na ulepszenia"),
      UPGS.forEach((l) => {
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
      (l.textContent = "★ za czas liczy się tylko bez podwójnego skoku i tarczy."),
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
        $("shopBody").prepend(l));
    }),
    x.appendChild(n),
    x.appendChild(s));
}
function showChest(t, l) {
  const e = document.querySelector("#chestPop .ms");
  e && (e.textContent = l || (1 === t.length ? "Znalazłaś czapeczkę!" : `Znalazłaś ${t.length} czapeczki!`));
  const c = $("chestGrid");
  ((c.innerHTML = ""),
    t.forEach((t, l) =>
      c.appendChild(
        polaroid(t.id, { rot: 4 * (l - 1), noBadges: !0, badge: t.nw ? "NOWA!" : "+1 duplikat" }),
      ),
    ),
    showPop("chestPop"));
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
