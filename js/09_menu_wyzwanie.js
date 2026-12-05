// 09_menu_wyzwanie.js — menu, zmiana biomu, przełączniki, tryb wyzwania, szafa, kod zapisu
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
const $ = (t) => document.getElementById(t),
  BIO_ICO = [
    '<svg viewBox="0 0 30 30"><path d="M15 28V12" stroke="#5FAA4B" stroke-width="2" stroke-linecap="round"/><path d="M15 22c-5-1-7-4-7-7 4 1 6 3 7 7z" fill="#7CC862"/>' +
      [0, 1, 2, 3, 4, 5]
        .map(
          (t) =>
            `<ellipse cx="${15 + (t % 2 ? 2.6 : -2.6)}" cy="${13 - 2.2 * t}" rx="2.6" ry="3.3" fill="${t % 2 ? "#B597E8" : "#9479D6"}"/>`,
        )
        .join("") +
      "</svg>",
    '<svg viewBox="0 0 30 30">' +
      [0, 1, 2, 3, 4]
        .map((t) => {
          const l = 1.2566 * t - 1.57;
          return `<ellipse cx="${15 + 6 * Math.cos(l)}" cy="${15 + 6 * Math.sin(l)}" rx="5.4" ry="4.2" fill="#F7B6CF" transform="rotate(${72 * t} ${15 + 6 * Math.cos(l)} ${15 + 6 * Math.sin(l)})"/>`;
        })
        .join("") +
      '<circle cx="15" cy="15" r="3" fill="#E86E9C"/></svg>',
    '<svg viewBox="0 0 30 30"><path d="M15 28V17M15 21l-6-6V9M15 19l6-6V7M9 13l-3-3M21 11l3-4" stroke="#F58DB8" stroke-width="3.2" stroke-linecap="round" fill="none"/><circle cx="9" cy="8" r="2.2" fill="#F58DB8"/><circle cx="21" cy="6" r="2.2" fill="#F58DB8"/><circle cx="6" cy="9.5" r="2" fill="#F58DB8"/><circle cx="24.5" cy="6.5" r="2" fill="#F58DB8"/><circle cx="25" cy="20" r="2.2" fill="#A9E6FA"/><circle cx="23" cy="25" r="1.4" fill="#A9E6FA"/></svg>',
    '<svg viewBox="0 0 30 30"><circle cx="15" cy="13" r="12" fill="#B98BF0" opacity=".25"/><rect x="12" y="14" width="6" height="12" rx="3" fill="#F3E6F2"/><path d="M3 15a12 10 0 0 1 24 0z" fill="#F59AD0"/><path d="M15 5a12 10 0 0 1 12 10H15z" fill="#DB74B4"/><circle cx="9" cy="11" r="1.8" fill="#fff"/><circle cx="16" cy="8.5" r="1.4" fill="#fff"/><circle cx="21" cy="12" r="1.2" fill="#fff"/><path d="M6 27h18" stroke="#8FD448" stroke-width="3" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 30 30"><path d="M11 3c-2 2 2 3 0 6M16 3c-2 2 2 3 0 6" stroke="#FFF1DE" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse cx="14" cy="25" rx="11" ry="2.6" fill="#E9D2C2"/><path d="M4 11h20q-1 12-10 12T4 11z" fill="#FFF6EE"/><path d="M4 11h11q0 11-3 12Q5 21 4 11z" fill="#fff"/><path d="M24 13a4 4 0 0 1 0 7" stroke="#F0DDD2" stroke-width="2.4" fill="none"/><ellipse cx="14" cy="11" rx="10" ry="2.4" fill="#A8693F"/><path d="M14 17c-4-2-2-5 0-3.4 2-1.6 4 1.4 0 3.4z" fill="#D2704F"/></svg>',
    '<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="13" fill="#5A7AE0" opacity=".22"/><path d="M4 19c-3 3 1 4 9 1.6" stroke="#FFD45E" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="15" cy="15" r="8" fill="#F2C14E"/><path d="M15 7a8 8 0 0 1 0 16a10 10 0 0 0 0-16z" fill="#D9952E"/><circle cx="12" cy="13" r="1.8" fill="#D9952E"/><circle cx="17" cy="18" r="1.2" fill="#D9952E"/><path d="M17 20.6c7-2.2 11-5.6 9-7.4" stroke="#FFD45E" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M24 4l.8 2.2L27 7l-2.2.8L24 10l-.8-2.2L21 7l2.2-.8z" fill="#fff"/><circle cx="6" cy="6" r="1.1" fill="#fff"/><circle cx="26" cy="24" r="1" fill="#BFF4FF"/></svg>',
  ];
// Zmiana biomu: zasłona w kolorach nowego biomu (te same co ekran ładowania w index.html), potem przeładowanie.
const BIO_GRAD = [
  ["#5B4AA6", "#8E78D0"],
  ["#B4527F", "#F0A3C0"],
  ["#1E4F8C", "#5FB7D6"],
  ["#2A2266", "#8A5FC0"],
  ["#6A3E58", "#D9A07E"],
  ["#0E1433", "#3E5BC0"],
];
function goBiome(t) {
  try {
    localStorage.setItem("fasolka_biome", t);
    sessionStorage.setItem("fasolka_trip", "1");
  } catch (t) {}
  const g = BIO_GRAD[t] || BIO_GRAD[0],
    d = document.createElement("div");
  ((d.id = "bioCurtain"),
    (d.style.background = `linear-gradient(${g[0]},${g[1]})`),
    (d.innerHTML = `${BIO_MINI[t] ? `<i style="background:url(img/mini_${BIO_MINI[t]}.webp) center/cover"></i>` : ""}<div>Fasolka wędruje do…</div><b>${BIOMES[t].name}</b>`),
    document.body.appendChild(d),
    void d.offsetWidth,
    d.classList.add("on"));
  try {
    sfx("crystal");
  } catch (t) {}
  setTimeout(() => location.reload(), 650);
}
// Strona „Biomy” w menu: karty z miniaturką tła, pogrupowane według rodzaju gry.
// Nowy biom: dopisz miniaturkę do BIO_MINI, opis do BIO_DESC i numer do grupy w BIO_GROUPS.
const BIO_MINI = ["lawenda", "wisnia", "podwodna", "grzyby", "kawa", "kosmos"],
  BIO_DESC = ["wspinaczka przed mgłą", "wspinaczka wśród chmur", "obrona wieżami", "skakanie bez końca", "strzelanka w chmurach pary", "lot między planetami"],
  BIO_GROUPS = [
    { n: "Wspinaczka", ids: [0, 1] },
    { n: "Inne gry", ids: [2, 3, 4, 5] },
  ];
function bioRecord(l) {
  try {
    if (2 === l) {
      const w = typeof TDS !== "undefined" ? TDS.won.filter(Boolean).length : 0;
      return w ? `${w}/${TD_LEVELS.length} map` : "";
    }
    if (3 === l) {
      const b = JSON.parse(localStorage.getItem("fasolka_gl") || "{}").best;
      return b ? `rekord ${b} pięter` : "";
    }
    if (5 === l) {
      const b = JSON.parse(localStorage.getItem("fasolka_km") || "{}").best;
      return b ? `rekord ${b} bram` : "";
    }
    if (4 === l) {
      const w = typeof KWS !== "undefined" ? KWS.won.filter(Boolean).length : 0;
      return w ? `${w}/${KW_STAGES.length} etapów` : "";
    }
    const e = localStorage.getItem("fasolka_best" + (l ? "_" + l : ""));
    return e ? `rekord ${e} s` : "";
  } catch (t) {
    return "";
  }
}
function bioMini(l) {
  return `<i class="cbi" style="background-image:url(img/mini_${BIO_MINI[l]}.webp)"><b>${BIO_ICO[l]}</b></i>`;
}
function renderBiomes() {
  $("biomes").innerHTML = BIO_GROUPS.map(
    (g) =>
      `<div class="lbl">${g.n}</div>` +
      g.ids
        .map((l) => {
          const r = bioRecord(l),
            here = l === BI;
          return `<button class="bio${here ? " on" : ""}" data-i="${l}">${bioMini(l)}<span class="cbt"><b>${BIOMES[l].name}</b><small>${BIO_DESC[l]}${r ? " · " + r : ""}</small></span>${here ? "<em>tu jesteś</em>" : 0 === l || r ? "" : "<em class=\"nw\">nowy!</em>"}</button>`;
        })
        .join(""),
  ).join("");
  document.querySelectorAll(".bio").forEach(
    (t) =>
      (t.onclick = () => {
        const l = +t.dataset.i;
        l !== BI && goBiome(l);
      }),
  );
  const r = bioRecord(BI);
  $("cbImg").outerHTML = bioMini(BI).replace('<i class="cbi"', '<i class="cbi" id="cbImg"');
  $("cbSub").textContent = BIO_DESC[BI] + (r ? " · " + r : "");
}
function setMist(t) {
  mistEnabled = t;
  try {
    localStorage.setItem("fasolka_mist", t ? "1" : "0");
  } catch (t) {}
  t
    ? started && ((mist.on = !0), (mist.y = Math.max(P.y + 0.92 * VH, cp.y + P.h + 300)))
    : ((mist.on = !1), (mist.y = 2820));
}
// Suwaki głośności (Ustawienia → Dźwięk): wartość, procent i przygaszenie, gdy kanał jest wyłączony
function volUI() {
  [["Sfx", "sfx", sfxOff], ["Mus", "mus", musOff], ["Amb", "amb", ambOff]].forEach(([k, n, off]) => {
    const r = $("v" + k);
    if (!r) return;
    const p = Math.round(100 * VOLS[n]);
    (document.activeElement !== r && (r.value = p),
      ($("v" + k + "N").textContent = p + "%"),
      r.style.setProperty("--p", p + "%"),
      $("vr" + k).classList.toggle("off", !!off));
  });
}
function setAudio(t, l) {
  "sfx" === t ? (sfxOff = l) : "mus" === t ? (musOff = l) : (ambOff = l);
  try {
    localStorage.setItem("fasolka_" + t, l ? "0" : "1");
  } catch (t) {}
  applyBuses();
}
(document.documentElement.style.setProperty("--acc", BD.acc),
  document.documentElement.style.setProperty("--accD", BD.accD),
  document.documentElement.style.setProperty("--rib", BD.rib),
  ($("menu").style.background = BD.menu),
  1 === BI && ($("bMist").querySelector("span").textContent = "Chmury"),
  ($("ov").style.background = BD.menu),
  ($("bname").textContent = BD.name),
  1 === BI &&
    document
      .querySelectorAll(".sprig")
      .forEach(
        (t) =>
          (t.innerHTML =
            '<svg viewBox="0 0 40 60"><path d="M20 58 C21 44 18 30 24 10" stroke="#6A3F55" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M21 34 C14 30 10 30 6 26" stroke="#6A3F55" stroke-width="1.8" fill="none" stroke-linecap="round"/><g transform="translate(24 10)"><ellipse cx="0.00" cy="-3.20" rx="2.7" ry="2.1" fill="#F7B6CF" transform="rotate(0 0.00 -3.20)"/><ellipse cx="3.04" cy="-0.99" rx="2.7" ry="2.1" fill="#F7B6CF" transform="rotate(72 3.04 -0.99)"/><ellipse cx="1.88" cy="2.59" rx="2.7" ry="2.1" fill="#F7B6CF" transform="rotate(144 1.88 2.59)"/><ellipse cx="-1.88" cy="2.59" rx="2.7" ry="2.1" fill="#F7B6CF" transform="rotate(216 -1.88 2.59)"/><ellipse cx="-3.04" cy="-0.99" rx="2.7" ry="2.1" fill="#F7B6CF" transform="rotate(288 -3.04 -0.99)"/><circle r="1.3" fill="#E86E9C"/></g><g transform="translate(8 25)"><ellipse cx="0.00" cy="-3.20" rx="2.7" ry="2.1" fill="#FFFFFF" transform="rotate(0 0.00 -3.20)"/><ellipse cx="3.04" cy="-0.99" rx="2.7" ry="2.1" fill="#FFFFFF" transform="rotate(72 3.04 -0.99)"/><ellipse cx="1.88" cy="2.59" rx="2.7" ry="2.1" fill="#FFFFFF" transform="rotate(144 1.88 2.59)"/><ellipse cx="-1.88" cy="2.59" rx="2.7" ry="2.1" fill="#FFFFFF" transform="rotate(216 -1.88 2.59)"/><ellipse cx="-3.04" cy="-0.99" rx="2.7" ry="2.1" fill="#FFFFFF" transform="rotate(288 -3.04 -0.99)"/><circle r="1.3" fill="#E86E9C"/></g><g transform="translate(19 22)"><ellipse cx="0.00" cy="-3.20" rx="2.7" ry="2.1" fill="#F9CDE0" transform="rotate(0 0.00 -3.20)"/><ellipse cx="3.04" cy="-0.99" rx="2.7" ry="2.1" fill="#F9CDE0" transform="rotate(72 3.04 -0.99)"/><ellipse cx="1.88" cy="2.59" rx="2.7" ry="2.1" fill="#F9CDE0" transform="rotate(144 1.88 2.59)"/><ellipse cx="-1.88" cy="2.59" rx="2.7" ry="2.1" fill="#F9CDE0" transform="rotate(216 -1.88 2.59)"/><ellipse cx="-3.04" cy="-0.99" rx="2.7" ry="2.1" fill="#F9CDE0" transform="rotate(288 -3.04 -0.99)"/><circle r="1.3" fill="#E86E9C"/></g><g transform="translate(27 32)"><ellipse cx="0.00" cy="-3.20" rx="2.7" ry="2.1" fill="#F7B6CF" transform="rotate(0 0.00 -3.20)"/><ellipse cx="3.04" cy="-0.99" rx="2.7" ry="2.1" fill="#F7B6CF" transform="rotate(72 3.04 -0.99)"/><ellipse cx="1.88" cy="2.59" rx="2.7" ry="2.1" fill="#F7B6CF" transform="rotate(144 1.88 2.59)"/><ellipse cx="-1.88" cy="2.59" rx="2.7" ry="2.1" fill="#F7B6CF" transform="rotate(216 -1.88 2.59)"/><ellipse cx="-3.04" cy="-0.99" rx="2.7" ry="2.1" fill="#F7B6CF" transform="rotate(288 -3.04 -0.99)"/><circle r="1.3" fill="#E86E9C"/></g></svg>'),
      ),
  renderBiomes(),
  ($("curBio").onclick = () => "pause" !== menuMode && setTab("B")),
  ($("nextB").onclick = () => {
    BI < BIOMES.length - 1 && goBiome(BI + 1);
  }),
  ($("shopB").onclick = () => {
    const t = doors.find((t) => "shop" === t.kind);
    if (!t) return;
    ((document.getElementById("ov").style.display = "none"), startAudio());
    const l = buildShop(t);
    ((l.afterWin = !0), (trans = { t: 0, dir: "fn", fn: () => enterSL(l) }));
  }),
  ($("menuBtn").onclick = (t) => {
    (t.stopPropagation(), won || openMenu("main"));
  }));
const ICO = {
  cheese:
    '<svg viewBox="0 0 24 24"><path d="M3 17h18v-4L9 6z" fill="#F7C844"/><path d="M9 6l12 7v1.5L7 9z" fill="#E3A52C"/><circle cx="10" cy="14" r="1.6" fill="#E3A52C"/><circle cx="15.5" cy="14.8" r="1.2" fill="#E3A52C"/></svg>',
  hat: '<svg viewBox="0 0 24 24"><path d="M5 15a7 7 0 0 1 14 0z" fill="#B597E8"/><rect x="3" y="14" width="18" height="4" rx="2" fill="#7A5CC7"/><circle cx="16" cy="9.5" r="2" fill="#F7C6CF"/></svg>',
  clock:
    '<svg viewBox="0 0 24 24" fill="none" stroke="#5B4A8E" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="8.5" fill="#fff"/><path d="M12 7.5V12l3 2"/></svg>',
  sndOn:
    '<svg viewBox="0 0 24 24"><path d="M3.5 9.5h3.5l5-4v13l-5-4H3.5z" fill="#8F73D6"/><path d="M3.5 9.5h3.5v5H3.5z" fill="#B597E8"/><path d="M15 9a4 4 0 0 1 0 6" stroke="#F7C844" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M17.8 6.4a7.5 7.5 0 0 1 0 11.2" stroke="#F38DB5" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',
  sndOff:
    '<svg viewBox="0 0 24 24"><path d="M3.5 9.5h3.5l5-4v13l-5-4H3.5z" fill="#B9B1CF"/><path d="M3.5 9.5h3.5v5H3.5z" fill="#D3CCE3"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5" stroke="#E0577F" stroke-width="2.4" stroke-linecap="round"/></svg>',
};
function setTog(t, l) {
  $(t).querySelector(".st").classList.toggle("off", !l);
}
function refreshMenu() {
  try {
    refreshChal();
  } catch (t) {}
  try {
    refreshDaily();
  } catch (t) {}
  (($("bPlay").querySelector("span").textContent =
    "start" !== menuMode ? "Wróć do gry" : hasSave ? "Kontynuuj" : "Graj"),
    ($("rstWrap").style.display = "start" !== menuMode || hasSave ? "" : "none"),
    refreshMapsBtn(),
    setTog("bMist", mistEnabled),
    setTog("bCalm", !!CALM),
    setTog("bSfx", !sfxOff),
    ($("sfxIc").innerHTML = sfxOff ? ICO.sndOff : ICO.sndOn),
    setTog("bMus", !musOff),
    setTog("bAmb", !ambOff),
    volUI());
  let t = null;
  try {
    t = localStorage.getItem("fasolka_best" + SK);
  } catch (t) {}
  const l = cheeses.filter((t) => t.got).length,
    e = [];
  (("start" !== menuMode || hasSave) &&
    e.push(`<span class="tag">${ICO.cheese}${l}/${cheeses.length}</span>`),
    discCount() && e.push(`<span class="tag">${ICO.hat}${discCount()}/${HATN}</span>`),
    t && e.push(`<span class="tag">${ICO.clock}${t} s</span>`),
    ($("minfo").innerHTML = e.join("") || '<span class="keys">Jeszcze nie zaczęto – w drogę!</span>'));
  try {
    const t = 1 === BI ? "vault" : "cave",
      l = 1 === BI ? "keyS" : "keyL",
      e = 1 === BI ? "rareS" : "rareL",
      c = [0, 1, 2].filter((t) => chestsOpen.includes(t)).length,
      o = Object.keys(STARS).filter((t) => t.startsWith(BI + ":")).length,
      i = (t, l, e, c) => `<div class="srow${c ? " ok" : ""}"><span>${t}</span>${l}<b>${e}</b></div>`;
    (($("msec").innerHTML =
      i("🗝️", "Sekretne skrzynie", c + "/3", 3 === c) +
      i("⛩️", "Poziom specjalny", chestsOpen.includes(t) ? "✓" : "–", chestsOpen.includes(t)) +
      i("🔑", "Klucz", chestsOpen.includes(l) ? "✓" : "–", chestsOpen.includes(l)) +
      i("💎", "Rzadka skrzynia", chestsOpen.includes(e) ? "✓" : "–", chestsOpen.includes(e)) +
      i("★", "Serowe gwiazdki", o + "/4", 4 === o)),
      ($("mPack").textContent = CHW),
      ($("mPackSub").textContent = RUNC > 0 ? `sera w plecaku · +${RUNC} czeka na metę` : "sera w plecaku"));
  } catch (t) {}
  $("mkeys").innerHTML = isTouch
    ? "Lewa połowa – ruch · prawa – skok"
    : "← → lub A D – ruch · Spacja, ↑ lub W – skok<br>Esc lub P – menu · Enter – graj";
  2 === BI && tdMenuInfo();
  3 === BI && glMenuInfo();
  4 === BI && kwMenuInfo();
  5 === BI && kmMenuInfo();
  typeof advLay === "function" && advLay();
  try {
    renderBiomes();
  } catch (t) {}
  try {
    (qRender(), newDots());
  } catch (t) {}
  typeof bkpCheck === "function" && bkpCheck(); // przypomnienie o kodzie zapisu: 58
}
function openMenu(t) {
  ((menuMode = t), clearInput());
  const l = "pause" !== t;
  (($("bioWrap").style.display = l ? "" : "none"),
    ($("bioLock").style.display = l ? "none" : ""),
    $("curBio").classList.toggle("lock", !l),
    setTab("C"),
    disarmReset(),
    (menuOpen = !0),
    (K.left = K.right = K.jump = 0),
    ptr.clear(),
    recomputeTouch(),
    refreshMenu(),
    ($("menu").style.display = "flex"),
    ($("pauseBtn").style.display = "none"),
    ($("menuBtn").style.display = "none"),
    quickRstDisarm(),
    ($("rstBtn").style.display = "none"));
}
function closeMenu() {
  typeof bkpHide === "function" && bkpHide();
  ((menuOpen = !1),
    clearInput(),
    ($("menu").style.display = "none"),
    ($("pauseBtn").style.display = "flex"),
    ($("menuBtn").style.display = "flex"),
    ($("rstBtn").style.display = "flex"),
    (playT = T),
    startAudio());
}
function chalLeft() {
  let t = 0;
  try {
    t = +localStorage.getItem("fasolka_chal" + SK) || 0;
  } catch (t) {}
  return Math.max(0, t - Date.now());
}
function setChalOn(t) {
  CHAL = !!t;
  try {
    localStorage.setItem("fasolka_chalon" + SK, t ? "1" : "0");
  } catch (t) {}
}
$("bPlay").onclick = () => closeMenu();
// Przycisk „Wybierz mapę / etap” w menu w czasie gry (Podwodna twierdza, Kraina kawy).
// Pierwsze dotknięcie pyta „Na pewno?”, bo bieżąca gra przepada.
let mapsArm = 0,
  mapsArmT = 0;
function mapsInGame() {
  if (2 === BI) return typeof TD !== "undefined" && TD.mode !== "select";
  if (4 === BI) return typeof KW !== "undefined" && KW.mode !== "select";
  return !1;
}
function mapsLabel() {
  return 4 === BI ? "Wybierz etap" : "Wybierz mapę";
}
function refreshMapsBtn() {
  const b = $("bMaps");
  if (!b) return;
  ((mapsArm = 0), clearTimeout(mapsArmT), b.classList.remove("arm"));
  b.style.display = "start" !== menuMode && mapsInGame() ? "" : "none";
  b.querySelector("span").textContent = mapsLabel();
}
$("bMaps").onclick = () => {
  const b = $("bMaps");
  if (!mapsArm) {
    ((mapsArm = 1), b.classList.add("arm"), (b.querySelector("span").textContent = "Na pewno? Ta gra przepadnie"));
    clearTimeout(mapsArmT);
    mapsArmT = setTimeout(refreshMapsBtn, 3000);
    return;
  }
  (closeMenu(), 4 === BI ? kwToSelect() : tdToSelect(), refreshMapsBtn());
};
// Lista w zakładce Przygoda: nagłówek, wiersze (2 kolumny przy długich listach) i pasek ikonek czapek.
// Wszystko ma się zmieścić bez przewijania.
function menuSecSet(label, rows, g2) {
  const sec = $("msec");
  (sec.previousElementSibling && (sec.previousElementSibling.textContent = label), (sec.innerHTML = rows), sec.classList.toggle("g2", !!g2));
}
function menuHats(ids) {
  const box = $("mhats"),
    lb = $("mhatL");
  if (!box || !lb) return;
  ids = (ids || []).filter((id) => HD[id]);
  box.innerHTML = "";
  box.style.display = lb.style.display = ids.length ? "" : "none";
  if (!ids.length) return;
  const got = ids.filter((id) => HS.disc[id]).length;
  lb.textContent = `Czapki tego biomu · ${got}/${ids.length}`;
  for (const id of ids) {
    const own = !!HS.disc[id],
      d = document.createElement("div");
    ((d.className = "hcell" + (own ? " ok" : "")), (d.title = own ? HD[id].n : "jeszcze nie zdobyta"));
    try {
      d.appendChild(hatCanvas(id, 17, !own));
    } catch (e) {}
    box.appendChild(d);
  }
}
try {
  CHAL = "1" === localStorage.getItem("fasolka_chalon" + SK);
} catch (t) {}
let chArm = 0,
  chArmT = 0;
function startChallenge() {
  if (!(chalLeft() > 0) || CHAL) {
    (resetLevel(), setChalOn(!0));
    try {
      localStorage.setItem("fasolka_chal" + SK, Date.now() + 36e5);
    } catch (t) {}
    (closeMenu(),
      (playT = T),
      ftx.push({ x: P.x + 12, y: P.y - 30, t: 0, s: "Wyzwanie! Mgła jest szybka!" }));
  }
}
function chalFail() {
  chalFailing ||
    ((chalFailing = 1),
    setChalOn(!1),
    ftx.push({ x: P.x + 12, y: P.y - 30, t: 0, s: "Mgła cię dopadła…" }),
    setTimeout(() => {
      (resetLevel(), openMenu("start"), (chalFailing = 0));
      const t = $("chalInfo");
      t && (t.innerHTML = '<b style="color:#B04A6A">Wyzwanie przegrane – spróbuj za godzinę.</b>');
    }, 1400));
}
function chalPrize() {
  const t = Math.random() < 0.35 ? "l" : "e";
  let l = HDB.filter((l) => l[2] === t && !l[6]);
  const e = l.filter((t) => !HS.disc[t[0]]);
  return (e.length && (l = e), l[Math.floor(Math.random() * l.length)][0]);
}
function refreshChal() {
  const t = $("bChal"),
    l = $("chalInfo");
  if (!t) return;
  const e = chalLeft(),
    c = t.querySelector("span");
  if ((t.classList.remove("lock"), chArm || t.classList.remove("arm"), CHAL))
    ((c.textContent = "Trwa wyzwanie czaszki!"),
      t.classList.add("lock"),
      (l.textContent = "Dojdź na szczyt, zanim mgła cię złapie."));
  else if (e > 0) {
    const o = Math.ceil(e / 6e4);
    ((c.textContent = `Zamknięte · ${o} min`),
      t.classList.add("lock"),
      l.innerHTML.includes("przegrane") || (l.textContent = "Czaszka odpoczywa. Wróć później."));
  } else
    chArm ||
      ((c.textContent = "Wyzwanie czaszki"),
      (l.textContent =
        "Szybka mgła, bez litości. Nagroda: epicka lub legendarna czapka. Porażka = blokada na 1 h."));
}
function drawChalHud() {
  if (!CHAL || SL || won) return;
  const t = VW / 2,
    l = 0.85 + 0.15 * Math.sin(5 * T);
  ((ctx.globalAlpha = l),
    (ctx.fillStyle = "rgba(46,34,72,.9)"),
    rr(t - 74, 45, 148, 22, 11),
    ctx.fill(),
    (ctx.fillStyle = "#F2E6CF"),
    circ(t - 58, 55, 6),
    rr(t - 62, 58, 8, 5, 2),
    ctx.fill(),
    (ctx.fillStyle = "#2E2248"),
    circ(t - 60.4, 54.5, 1.6),
    circ(t - 55.6, 54.5, 1.6),
    (ctx.font = "800 10px Roboto,Arial,sans-serif"),
    (ctx.fillStyle = "#F2E6CF"),
    (ctx.textAlign = "left"),
    (ctx.textBaseline = "middle"),
    ctx.fillText("WYZWANIE CZASZKI", t - 46, 56.5),
    (ctx.globalAlpha = 1));
}
let rArm = 0,
  rArmT = 0;
function disarmReset() {
  ((rArm = 0), clearTimeout(rArmT));
  const t = $("bReset");
  (t.classList.remove("arm"),
    (t.querySelector("span").textContent = "Reset poziomu"),
    ($("rstWarn").textContent = ""));
}
function setTab(t) {
  (document.querySelectorAll(".mpan").forEach((l) => l.classList.toggle("on", l.dataset.t === t)),
    document.querySelectorAll(".mtabs button").forEach((l) => l.classList.toggle("on", l.dataset.t === t)));
  "X" === t && (qRender(), seenSet("X", dKey()));
  "R" === t && typeof advLay === "function" && advLay();
}
function withCtx(t, l) {
  const e = ctx;
  ctx = t;
  try {
    l();
  } catch (t) {}
  ctx = e;
}
function drawMenuMouse() {
  const t = $("mmCv");
  if (!t || !t.offsetParent) return;
  320 !== t.width && ((t.width = 320), (t.height = 220));
  const l = t.getContext("2d");
  (l.setTransform(1, 0, 0, 1, 0, 0),
    l.clearRect(0, 0, 320, 220),
    l.setTransform(2, 0, 0, 2, 0, 0),
    withCtx(l, () => {
      ((ctx.fillStyle = "rgba(122,92,199,.14)"), ell(80, 98, 44, 7));
      const t = ctx.createRadialGradient(80, 60, 10, 80, 60, 70);
      (t.addColorStop(0, "rgba(255,226,140,.35)"),
        t.addColorStop(1, "rgba(255,226,140,0)"),
        (ctx.fillStyle = t),
        ctx.fillRect(0, 0, 160, 110),
        drawMouseSkin(80, 97, 1.55, SKIN, wearing));
    }));
}
function openWardrobe() {
  (renderWardrobe(), showPop("wardrobe"));
}
function renderWardrobe() {
  const t = $("wardGrid");
  ((t.innerHTML = ""),
    SKINS.forEach((l, e) => {
      const c = SKOWN[l.id],
        o = document.createElement("div");
      o.className = "wcell" + (SKIN === l.id ? " on" : "") + (c ? "" : " lock");
      const i = void 0 === l.bio ? "" : ["Lawendowa wieża", "Wiśniowy ogród", "Podwodna twierdza", "Grzybna nieskończoność", "Kraina kawy", "Serowy Księżyc"][l.bio] || "";
      ((o.innerHTML = `<canvas width="168" height="140"></canvas><div class="wn">${l.n}</div><div class="wp">${c ? (SKIN === l.id ? "✓ noszona" : "założ") : l.p + " sera"}</div>${c ? "" : '<span class="wl">🔒</span>'}`),
        t.appendChild(o));
      const a = o.querySelector("canvas").getContext("2d");
      (a.setTransform(2, 0, 0, 2, 0, 0),
        withCtx(a, () => {
          ((ctx.fillStyle = "rgba(122,92,199,.12)"), ell(42, 62, 26, 4), drawMouseSkin(42, 61, 0.95, l.id));
        }),
        (o.onclick = () => {
          c
            ? ((SKIN = l.id),
              saveSkins(),
              sfx("crystal"),
              renderWardrobe(),
              ($("wardInfo").textContent = `Fasolka nosi teraz: ${l.n}`))
            : ($("wardInfo").textContent =
                `„${l.n}" kupisz u Borsuka Bazylego za ${l.p} sera${i ? " – pojawia się tylko w biomie " + i : ""}.`);
        }));
    }),
    ($("wardInfo").textContent = `W plecaku: ${CHW} sera. Borsuk Bazyli zjawia się losowo na mapie.`));
}
// Mały przycisk resetu w prawym górnym rogu (obok menu i pauzy).
// Pierwsze stuknięcie uzbraja (różowy + dymek „Na pewno?”), drugie w ciągu 3 s zaczyna od nowa.
let qrArm = 0,
  qrArmT = 0;
function quickRstDisarm() {
  ((qrArm = 0), clearTimeout(qrArmT));
  const b = $("rstBtn");
  b && b.classList.remove("arm");
}
$("rstBtn").onclick = (t) => {
  if ((t.stopPropagation(), won || menuOpen || popupOpen)) return;
  if (!qrArm) {
    ((qrArm = 1), $("rstBtn").classList.add("arm"), (qrArmT = setTimeout(quickRstDisarm, 3000)));
    return;
  }
  quickRstDisarm();
  if (3 === BI) return void glRestart();
  if (5 === BI) return void kmRestart();
  if (4 === BI) return void ("play" === KW.mode ? kwStart(KW.lv) : 0);
  if (2 === BI) return void ("build" === TD.mode || "wave" === TD.mode ? tdStart(TD.lv) : 0);
  (resetLevel(), (playT = T));
};
$("rstBtn").addEventListener("pointerdown", (t) => t.stopPropagation());
(($("bReset").onclick = () => {
  if (!rArm) {
    rArm = 1;
    const t = $("bReset");
    return (
      t.classList.add("arm"),
      (t.querySelector("span").textContent = "Na pewno? Kliknij jeszcze raz"),
      ($("rstWarn").textContent =
        RUNC > 0 ? `Przepadnie ${RUNC} sera z tej rozgrywki!` : "Postęp tego poziomu zniknie."),
      void (rArmT = setTimeout(disarmReset, 3500))
    );
  }
  (disarmReset(), hidePop("setP"), resetLevel(), closeMenu());
}),
  document.querySelectorAll(".mtabs button").forEach((t) => (t.onclick = () => setTab(t.dataset.t))),
  ($("bWard").onclick = () => openWardrobe()),
  ($("bSet").onclick = () => (disarmReset(), showPop("setP"))),
  ($("setClose").onclick = () => (disarmReset(), hidePop("setP"))),
  // Zasady aktualnego biomu jako książka ze stronami – rulesOpen w 51_zasady_ksiazka.js
  ($("bRules").onclick = () => rulesOpen()),
  ($("mver").textContent = "wersja " + GAME_VERSION.replace("fasolka-", "")),
  ($("rulesClose").onclick = () => hidePop("rulesP")),
  ($("bChal").onclick = () => {
    if (!(CHAL || chalLeft() > 0)) {
      if ((hasSave || RUNC > 0 || started) && !chArm) {
        chArm = 1;
        const t = $("bChal");
        return (
          t.classList.add("arm"),
          (t.querySelector("span").textContent = "Start? Obecny bieg przepadnie"),
          void (chArmT = setTimeout(() => {
            ((chArm = 0), refreshChal());
          }, 3500))
        );
      }
      ((chArm = 0), clearTimeout(chArmT), startChallenge());
    }
  }),
  ($("wardClose").onclick = () => hidePop("wardrobe")));
let saveMode = "",
  saveArm = 0;
function saveCode() {
  const t = {};
  for (let l = 0; l < localStorage.length; l++) {
    const e = localStorage.key(l);
    e && e.startsWith("fasolka") && "fasolka_rap" !== e && "fasolka_kmgh" !== e && (t[e] = localStorage.getItem(e));
  }
  return "FASOLKA1:" + btoa(unescape(encodeURIComponent(JSON.stringify(t))));
}
function openSave(t) {
  ((saveMode = t), (saveArm = 0), ($("saveMsg").textContent = ""));
  const l = $("saveTx");
  if ("ex" === t) {
    (($("saveTitle").textContent = "Twój kod zapisu"),
      ($("saveHelp").textContent =
        'Skopiuj ten kod i zachowaj go (np. w notatkach). Na innym urządzeniu użyj „Wczytaj kod".'));
    let t = "";
    try {
      t = saveCode();
    } catch (l) {
      t = "(nie udało się odczytać zapisu)";
    }
    ((l.value = t), (l.readOnly = !0), ($("saveGo").querySelector("span").textContent = "Kopiuj"));
  } else
    (($("saveTitle").textContent = "Wczytaj zapis"),
      ($("saveHelp").textContent =
        "Wklej kod zapisu. Uwaga: obecny postęp na tym urządzeniu zostanie zastąpiony."),
      (l.value = ""),
      (l.readOnly = !1),
      ($("saveGo").querySelector("span").textContent = "Wczytaj"));
  showPop("saveP");
}
// Okrągły krzyżyk ✕ w prawym górnym rogu okienek – klika ich przycisk „Zamknij”/„Wróć” (ta sama logika zamykania)
["setClose", "rapClose", "wardClose", "phClose", "rulesClose", "saveClose", "albClose", "shopClose"].forEach((id) => {
  const b = $(id),
    c = b && b.closest(".card, .book");
  if (!c) return;
  const x = document.createElement("button");
  ((x.className = "cardX"),
    x.setAttribute("aria-label", "Zamknij"),
    (x.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M7 7l10 10M17 7L7 17"/></svg>'),
    (x.onclick = (e) => (e.stopPropagation(), b.click())),
    c.appendChild(x));
});
