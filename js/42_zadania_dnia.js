// 42_zadania_dnia.js — codzienne zadania (3 dziennie: wspinaczka, grzyby, podwodna twierdza),
// dymek z nagrodą (#qToast), kropki nowości na zakładkach menu i przycisku Albumu.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Postęp liczy qEvt(rodzaj, ile) wołane z gry: cheese, combo, win (10/28), glfloor, glcombo (32), spore (31b),
// wave, kill (25), kwkill, kwwave (48 – Kraina kawy), kmgate, kmsling, kmgraze, kmdust (60 – Serowy Księżyc).
// Zadania z max: 1 liczą najlepszy wynik, pozostałe sumę. Ser trafia od razu do plecaka.
// Trzecie zadanie dnia losuje się z „innych gier”: Podwodnej twierdzy, Krainy kawy albo Serowego Księżyca (grupy t, k i m).

// g = grupa (p – wspinaczka, g – grzyby, t – podwodna twierdza); a = progi, r = nagrody (ten sam indeks)
const Q_POOL = [
  { id: "ch", g: "p", n: "Zbierz {n} serów we wspinaczce", e: "cheese", a: [15, 25, 40], r: [5, 8, 12] },
  { id: "cmb", g: "p", n: "Zrób combo serów x{n}", e: "combo", max: 1, a: [3, 4, 5], r: [6, 9, 12] },
  { id: "win", g: "p", n: "Dojdź na szczyt wieży (Lawenda lub Wiśnia)", e: "win", a: [1], r: [12] },
  { id: "glf", g: "g", n: "Dojdź do {n}. piętra w Grzybnej nieskończoności", e: "glfloor", max: 1, a: [40, 80, 130], r: [6, 10, 14] },
  { id: "spo", g: "g", n: "Zbierz {n} zarodników w grzybach", e: "spore", a: [30, 60], r: [6, 10] },
  { id: "glc", g: "g", n: "Zrób combo pięter {n} w grzybach", e: "glcombo", max: 1, a: [6, 10], r: [6, 10] },
  { id: "wav", g: "t", n: "Odeprzyj {n} fal w Podwodnej twierdzy", e: "wave", a: [4, 8], r: [6, 10] },
  { id: "kill", g: "t", n: "Pokonaj {n} morskich stworzeń", e: "kill", a: [40, 90], r: [6, 10] },
  { id: "kwk", g: "k", n: "Zestrzel {n} kawowych stworków", e: "kwkill", a: [40, 90], r: [6, 10] },
  { id: "kww", g: "k", n: "Przetrwaj {n} fal w Krainie kawy", e: "kwwave", a: [5, 10], r: [6, 10] },
  { id: "kmg", g: "m", n: "Minij {n} bram w jednym locie na Serowym Księżycu", e: "kmgate", max: 1, a: [25, 50, 80], r: [6, 10, 14] },
  { id: "kms", g: "m", n: "Wystrzel {n} razy z procy na Serowym Księżycu", e: "kmsling", a: [5, 12], r: [6, 10] },
  { id: "kmz", g: "m", n: "Przeleć o włos {n} razy na Serowym Księżycu", e: "kmgraze", a: [8, 15], r: [6, 10] },
  { id: "kmd", g: "m", n: "Zbierz {n} gwiazdek na Serowym Księżycu", e: "kmdust", a: [60, 120], r: [6, 10] },
];
const Q_ALL = 10, // premia za wszystkie trzy
  Q_GRP = { p: "🌸 wspinaczka", g: "🍄 grzyby", t: "🔱 twierdza", k: "☕ kawa", m: "🌙 księżyc" };
let QS = null;
function qMake(k) {
  const r = rng(4447 * k + 3),
    out = [];
  for (const g of ["p", "g", "t"]) {
    const c = Q_POOL.filter((q) => q.g === g || ("t" === g && ("k" === q.g || "m" === q.g))),
      q = c[Math.floor(r() * c.length) % c.length],
      i = Math.floor(r() * q.a.length) % q.a.length;
    out.push({ id: q.id, i: i, p: 0, ok: 0 });
  }
  return { k: k, q: out, all: 0 };
}
function qLoad() {
  const k = dKey();
  if (QS && QS.k === k) return QS;
  try {
    QS = JSON.parse(localStorage.getItem("fasolka_quests") || "null");
  } catch (t) {}
  (QS && QS.k === k && QS.q && 3 === QS.q.length) || ((QS = qMake(k)), qSave());
  return QS;
}
function qSave() {
  try {
    localStorage.setItem("fasolka_quests", JSON.stringify(QS));
  } catch (t) {}
}
function qDef(s) {
  return Q_POOL.find((q) => q.id === s.id);
}
function qText(s) {
  const d = qDef(s);
  return d.n.replace("{n}", d.a[s.i]);
}
function qEvt(e, v) {
  let S;
  try {
    S = qLoad();
  } catch (t) {
    return;
  }
  let ch = 0;
  for (const s of S.q) {
    const d = qDef(s);
    if (!d || s.ok || d.e !== e) continue;
    const goal = d.a[s.i];
    s.p = Math.min(goal, d.max ? Math.max(s.p, v) : s.p + v);
    ch = 1;
    if (s.p >= goal) {
      s.ok = 1;
      addCheese(d.r[s.i]);
      qToast(`✅ Zadanie dnia: ${qText(s)}`, `+${d.r[s.i]} sera do plecaka`);
    }
  }
  if (ch && !S.all && S.q.every((s) => s.ok)) {
    S.all = 1;
    addCheese(Q_ALL);
    setTimeout(() => qToast("🌟 Wszystkie zadania dnia!", `+${Q_ALL} sera premii`), 2600);
  }
  ch && qSave();
}
let qTT = 0;
function qToast(a, b) {
  let el = $("qToast");
  el ||
    ((el = document.createElement("div")), (el.id = "qToast"), document.body.appendChild(el));
  el.innerHTML = `<b>${a}</b><span>${b}</span>`;
  el.classList.remove("on");
  void el.offsetWidth;
  el.classList.add("on");
  clearTimeout(qTT);
  qTT = setTimeout(() => el.classList.remove("on"), 2400);
  try {
    sfx("crystal");
  } catch (t) {}
}
// lista zadań na stronie Tryby
function qRender() {
  const w = $("qWrap");
  if (!w) return;
  const S = qLoad(),
    rows = S.q
      .map((s) => {
        const d = qDef(s),
          goal = d.a[s.i],
          pc = Math.round((100 * s.p) / goal);
        return `<div class="qrow${s.ok ? " ok" : ""}"><span class="qg">${Q_GRP[d.g]}</span><b>${qText(s)}</b><div class="qbar"><i style="width:${pc}%"></i></div><small>${
          s.ok ? "✓ zrobione" : s.p + " / " + goal
        } · +${d.r[s.i]} 🧀</small></div>`;
      })
      .join("");
  w.innerHTML = `<div class="mh"><i>📋</i><b>Zadania dnia</b></div>${rows}<div class="cinfo">${
    S.all ? "Wszystkie zrobione – nowe o północy 🌙" : `Wszystkie trzy = +${Q_ALL} sera premii · nowe o północy`
  }</div>`;
}

// ---------- kropki nowości ----------
// Tryby: kropka, dopóki strony nie otwarto dzisiaj. Album: gdy przybyły czapki od ostatniego otwarcia.
function seenGet(n) {
  try {
    return +localStorage.getItem("fasolka_seen_" + n) || 0;
  } catch (t) {
    return 0;
  }
}
function seenSet(n, v) {
  try {
    localStorage.setItem("fasolka_seen_" + n, v);
  } catch (t) {}
  newDots();
}
function newDots() {
  const x = document.querySelector('.mtabs button[data-t="X"]');
  x && x.classList.toggle("dot", seenGet("X") !== dKey());
  const a = $("bAlbum");
  a && a.classList.toggle("dot", discCount() > seenGet("alb"));
}
