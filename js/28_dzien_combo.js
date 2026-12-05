// 28_dzien_combo.js — wieża dnia (codzienny modyfikator, złote sery, seria dni), combo serów, mimika myszki (drawFace)
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).

// ---------- Wieża dnia ----------
// Ta sama mapa, ale każdego dnia inny modyfikator i 5 złotych serów (ziarno = data + biom).
const DAILY_MODS = [
  { id: "wiatr", n: "Wietrzny dzień", d: "Wiatr dmucha mocniej", wind: 1.7 },
  { id: "lekko", n: "Lekki dzień", d: "Fasolka skacze wyżej", g: 0.88 },
  { id: "pogon", n: "Pościg", d: "{hz} rośnie szybciej", mist: 1.3 },
  { id: "leniwa", n: "Leniwy dzień", d: "{hz} rośnie wolniej", mist: 0.75 },
  { id: "platki", n: "Kruche płatki", d: "Płatki spadają szybciej", petal: 0.55 },
  { id: "sprezyny", n: "Sprężysty dzień", d: "Grzyby i kwiaty wybijają wyżej", bounce: 1.12 },
  { id: "goraczka", n: "Serowa gorączka", d: "Combo serów trwa dłużej", combo: 1.6 },
];
const DAILY_GOLD = 5;
let DAILY = 0, // data (RRRRMMDD) trwającej wieży dnia albo 0
  DMOD = null,
  DAILYWIN = null;
function dKey(t) {
  t = t || new Date();
  return 1e4 * t.getFullYear() + 100 * (t.getMonth() + 1) + t.getDate();
}
function dPrev(k) {
  const t = new Date(Math.floor(k / 1e4), (Math.floor(k / 100) % 100) - 1, (k % 100) - 1);
  return dKey(t);
}
function dailyMod(k) {
  const r = rng(7919 * k + 13 * BI);
  return DAILY_MODS[Math.floor(r() * DAILY_MODS.length)];
}
function dModDesc(m) {
  const h = 1 === BI ? "Chmury" : "Mgła";
  return m.d.replace("{hz}", h);
}
// mnożnik bieżącego modyfikatora (1, gdy nie gramy wieży dnia)
function dm(t) {
  return DAILY && DMOD && DMOD[t] ? DMOD[t] : 1;
}
function applyDaily() {
  for (const t of cheeses) t.gold = 0;
  if (((DMOD = DAILY ? dailyMod(DAILY) : null), !DAILY)) return;
  const r = rng(31 * DAILY + 7 * BI + 1),
    l = cheeses.map((t, l) => l);
  for (let t = l.length - 1; t > 0; t--) {
    const e = Math.floor(r() * (t + 1));
    [l[t], l[e]] = [l[e], l[t]];
  }
  l.slice(0, DAILY_GOLD).forEach((t) => (cheeses[t].gold = 1));
}
function setDailyOn(k) {
  DAILY = k || 0;
  try {
    k ? localStorage.setItem("fasolka_daily" + SK, k) : localStorage.removeItem("fasolka_daily" + SK);
  } catch (t) {}
  applyDaily();
}
function dStreak() {
  let t = { last: 0, n: 0 };
  try {
    t = JSON.parse(localStorage.getItem("fasolka_dstreak") || "null") || t;
  } catch (l) {}
  return t;
}
// seria jest aktualna, jeśli ostatnia ukończona wieża była dziś albo wczoraj
function dStreakNow() {
  const t = dStreak(),
    l = dKey();
  return t.last === l || t.last === dPrev(l) ? t.n : 0;
}
function dDoneToday() {
  try {
    return +localStorage.getItem("fasolka_ddone" + SK) === dKey();
  } catch (t) {
    return !1;
  }
}
function goldGot() {
  return cheeses.filter((t) => t.gold && t.got).length;
}
// wywoływane przy wygranej (update), zanim pokaże się ekran końca
function dailyFinish() {
  if (!DAILY) return;
  const k = DAILY,
    g = goldGot(),
    res = { k: k, g: g, mod: DMOD, cheese: 0, streak: 0, hat: null, again: !1 };
  let done = 0;
  try {
    done = +localStorage.getItem("fasolka_ddone" + SK) === k;
  } catch (t) {}
  if (done) res.again = !0;
  else {
    const s = dStreak();
    let n = s.last === k ? s.n : s.last === dPrev(k) ? s.n + 1 : 1;
    s.last !== k && (s.last = k);
    s.n = n;
    try {
      localStorage.setItem("fasolka_dstreak", JSON.stringify(s));
      localStorage.setItem("fasolka_ddone" + SK, k);
    } catch (t) {}
    res.streak = n;
    res.cheese = 10 + (g >= DAILY_GOLD ? 10 : 0) + Math.min(10, 2 * (n - 1));
    addCheese(res.cheese);
    // co 7 dni serii – czapka ze skrzyni (tylko raz dziennie, w pierwszym ukończonym biomie)
    if (n % 7 == 0 && s.hatDay !== k) {
      s.hatDay = k;
      try {
        localStorage.setItem("fasolka_dstreak", JSON.stringify(s));
      } catch (t) {}
      res.hat = rollHat(0.3);
    }
  }
  try {
    const t = JSON.parse(localStorage.getItem("fasolka_dbest" + SK) || "null");
    (!t || t.k !== k || finalT < t.t) &&
      localStorage.setItem("fasolka_dbest" + SK, JSON.stringify({ k: k, t: Math.round(finalT) }));
  } catch (t) {}
  ((DAILYWIN = res), setDailyOn(0));
}
// dopisek na ekranie wygranej
function dailyWinHtml() {
  const t = DAILYWIN;
  if (!t) return "";
  DAILYWIN = null;
  t.hat &&
    setTimeout(() => {
      showChest([{ id: t.hat, nw: giveHat(t.hat) }], `🔥 ${t.streak} dni z rzędu! Czapka w nagrodę`);
    }, 1500);
  const l = `<b>🗓️ Wieża dnia</b> · ${t.mod ? t.mod.n : ""}<br>Złote sery: ${t.g}/${DAILY_GOLD}`;
  return `<div class="dwin">${
    t.again
      ? l + "<br>Dzisiejsza nagroda już odebrana – wróć jutro!"
      : l + ` · seria ${t.streak} 🔥<br><b>+${t.cheese} sera</b> do plecaka`
  }</div>`;
}
function startDaily() {
  (resetLevel(), setDailyOn(dKey()), closeMenu(), (playT = T));
  ftx.push({ x: P.x + 12, y: P.y - 30, t: 0, s: "Wieża dnia!" });
  tipTxt = DMOD.n + " – " + dModDesc(DMOD);
  tipT = T;
}
let dArm = 0,
  dArmT = 0;
function refreshDaily() {
  const t = $("bDaily"),
    l = $("dailyInfo");
  if (!t) return;
  const e = t.querySelector("span"),
    k = dKey(),
    m = dailyMod(k),
    s = dStreakNow();
  if ((t.classList.remove("lock"), dArm || t.classList.remove("arm"), DAILY))
    ((e.textContent = "Trwa wieża dnia"),
      t.classList.add("lock"),
      (l.innerHTML = `${DMOD.n}: ${dModDesc(DMOD)}. Złote sery: ${goldGot()}/${DAILY_GOLD}`));
  else if (!dArm) {
    e.textContent = "Wieża dnia";
    l.innerHTML = dDoneToday()
      ? `<b>Dziś: ${m.n}</b> · ukończona ✓${s ? " · seria " + s + " 🔥" : ""}<br>Możesz zagrać znowu, ale bez nagrody.`
      : `<b>Dziś: ${m.n}</b> – ${dModDesc(m).toLowerCase()}.<br>Zbierz ${DAILY_GOLD} złotych serów i dojdź na szczyt.<br>Nagroda: do 30 sera${s ? " · seria " + s + " 🔥" : ""}`;
  }
}
$("bDaily").onclick = () => {
  if (DAILY) return;
  if ((hasSave || RUNC > 0 || started || CHAL) && !dArm) {
    dArm = 1;
    const t = $("bDaily");
    return (
      t.classList.add("arm"),
      (t.querySelector("span").textContent = "Start? Obecny bieg przepadnie"),
      void (dArmT = setTimeout(() => {
        ((dArm = 0), refreshDaily());
      }, 3500))
    );
  }
  ((dArm = 0), clearTimeout(dArmT), startDaily());
};
function drawDailyHud() {
  if (!DAILY || SL || won || CHAL) return;
  const l = goldGot(),
    s = DMOD.n.toUpperCase();
  ctx.font = "800 10px Roboto,Arial,sans-serif";
  const w = ctx.measureText(s).width + 10 + 9 * DAILY_GOLD + 20,
    t = VW / 2 - w / 2;
  ((ctx.fillStyle = "rgba(255,250,232,.92)"),
    rr(t, 45, w, 22, 11),
    ctx.fill(),
    (ctx.textBaseline = "middle"),
    (ctx.textAlign = "left"),
    (ctx.fillStyle = "#8A5A12"),
    ctx.fillText(s, t + 10, 56.5));
  for (let e = 0; e < DAILY_GOLD; e++) {
    const c = t + w - 14 - 9 * (DAILY_GOLD - 1 - e);
    ((ctx.fillStyle = e < l ? "#F2B52C" : "rgba(138,90,18,.25)"), circ(c, 56, 3.4));
  }
  ctx.textAlign = "left";
}
// złoty ser: poświata i iskierki pod zwykłym rysunkiem sera
function drawGoldGlow(t, l) {
  const e = 0.5 + 0.5 * Math.sin(4 * T + t),
    c = ctx.createRadialGradient(t, l, 2, t, l, 20);
  (c.addColorStop(0, `rgba(255,214,90,${0.55 + 0.25 * e})`),
    c.addColorStop(1, "rgba(255,214,90,0)"),
    (ctx.fillStyle = c),
    circ(t, l, 20),
    (ctx.fillStyle = "#FFF6C9"));
  for (let c = 0; c < 3; c++) {
    const o = 2 * T + 2.094 * c,
      i = 1.4 + 1.2 * Math.max(0, Math.sin(3 * T + 2 * c));
    sparkle(t + 15 * Math.cos(o), l + 11 * Math.sin(o) - 2, i);
  }
}
function sparkle(t, l, e) {
  (ctx.beginPath(),
    ctx.moveTo(t, l - 2.6 * e),
    ctx.quadraticCurveTo(t, l, t + 2.6 * e, l),
    ctx.quadraticCurveTo(t, l, t, l + 2.6 * e),
    ctx.quadraticCurveTo(t, l, t - 2.6 * e, l),
    ctx.quadraticCurveTo(t, l, t, l - 2.6 * e),
    ctx.fill());
}
try {
  const t = +localStorage.getItem("fasolka_daily" + SK) || 0;
  t && BI < 2 && setDailyOn(t);
} catch (t) {}

// ---------- Combo serów ----------
// Sery zebrane jeden po drugim (w ciągu ~2,4 s) budują combo. Od x3 combo daje premię: x3 = +1, x4 = +2…
// Śmierć przerywa combo bez premii.
const CMB = { n: 0, left: 0, win: 2.4, pop: -9, best: 0 };
function comboHit(t) {
  ((CMB.win = 2.4 * dm("combo")),
    (CMB.n = CMB.left > 0 ? CMB.n + 1 : 1),
    (CMB.left = CMB.win),
    (CMB.pop = T),
    (CMB.best = Math.max(CMB.best, CMB.n)),
    qEvt("combo", CMB.n),
    cheeseSfx(CMB.n),
    CMB.n >= 3 && burst(t.x, t.y, 4 + CMB.n, "#FFB3CC", 90, 120, 20),
    CMB.n >= 3 && (P.joy = 0.6));
}
function comboTick(t) {
  CMB.left > 0 && ((CMB.left -= t), CMB.left <= 0 && comboEnd(!0));
}
function comboEnd(t) {
  const l = CMB.n;
  if (((CMB.n = 0), (CMB.left = 0), l < 3)) return;
  if (t) {
    const t = l - 2;
    (addRun(t),
      ftx.push({ x: P.x + 12, y: P.y - 34, t: 0, s: `Combo x${l}! +${t} 🧀` }),
      sfx("crystal"),
      buzz(15));
  } else ftx.push({ x: P.x + 12, y: P.y - 34, t: 0, s: "Combo przepadło" });
}
// dźwięk sera – każdy kolejny w combo o ton wyżej
function cheeseSfx(t) {
  if (!AC || sfxOff) return;
  const l = AC.currentTime,
    e = Math.pow(2, (2 * Math.min(t - 1, 9)) / 12);
  (noteAt(880 * e, l, 0.1, 0.08, "triangle"), noteAt(1320 * e, l + 0.07, 0.14, 0.08, "triangle"));
  t >= 3 && noteAt(1760 * e, l + 0.14, 0.16, 0.05, "sine");
}
function goldSfx() {
  if (!AC || sfxOff) return;
  const l = AC.currentTime;
  [1046, 1318, 1568, 2093].forEach((t, e) => noteAt(t, l + 0.05 * e, 0.2, 0.06, "triangle"));
}
function drawComboHud() {
  if (CMB.n < 2 || won) return;
  const t = Math.max(0, 1 - 5 * (T - CMB.pop)),
    l = 1 + 0.25 * t,
    e = CMB.n >= 3;
  (ctx.save(),
    ctx.translate(48, 75),
    ctx.scale(l, l),
    (ctx.fillStyle = e ? "rgba(247,166,196,.95)" : "rgba(255,253,248,.9)"),
    rr(-38, -11, 76, 22, 11),
    ctx.fill(),
    (ctx.fillStyle = e ? "#fff" : C.ink),
    (ctx.font = "800 12px Roboto,Helvetica,Arial,sans-serif"),
    (ctx.textAlign = "center"),
    (ctx.textBaseline = "middle"),
    ctx.fillText(`combo x${CMB.n}`, 0, 0.5),
    (ctx.fillStyle = e ? "rgba(255,255,255,.55)" : "rgba(46,42,54,.15)"),
    rr(-30, 7, 60, 2.5, 1.2),
    ctx.fill(),
    (ctx.fillStyle = e ? "#fff" : "#E3A52C"),
    rr(-30, 7, Math.max(2, (60 * CMB.left) / CMB.win), 2.5, 1.2),
    ctx.fill(),
    ctx.restore(),
    (ctx.textAlign = "left"));
}

// ---------- Mimika myszki ----------
// Rysuje oczy (i czasem buzię, brew, kropelkę potu) w układzie współrzędnych myszki z drawMouse.
// t = skórka, o = śpi w menu, a = radość (0..1)
// Liczniki mimiki (liczone przy rysowaniu, więc działają też w sekretnych poziomach):
// P.fallTop – najwyższy punkt od oderwania się od ziemi, P.wow – zdziwienie po dużym spadku,
// P.blush – rumieńce po rzadkiej czapce (P.blushK = siła 0..1).
function faceTick() {
  const t = menuOpen || popupOpen ? 0 : dt0;
  // przeskok (odrodzenie, wejście do pokoju) nie jest spadkiem
  (null != P.faceY && Math.abs(P.y - P.faceY) > 80 && (P.fallTop = P.y), (P.faceY = P.y));
  P.onG || P.climb
    ? (!P.faceG && !P.climb && null != P.fallTop && P.y - P.fallTop > 230 && ((P.wow = 0.9), (P.blink2 = 0)),
      (P.fallTop = P.y))
    : (P.fallTop = null == P.fallTop ? P.y : Math.min(P.fallTop, P.y));
  ((P.faceG = P.onG || !!P.climb),
    P.wow > 0 && (P.wow -= t),
    P.blush > 0 && (P.blush -= t));
}
function bigFall() {
  return !P.onG && !P.climb && (P.vy > 560 || (null != P.fallTop && P.y - P.fallTop > 150 && P.vy > 220));
}
// mrugnięcie w nieregularnych odstępach (czasem podwójne)
function blinkNow() {
  const t = Math.floor(T / 3.1),
    l = T - 3.1 * t,
    e = Math.abs((43758.5453 * Math.sin(12.9898 * t + 1)) % 1),
    c = 0.3 + 2.4 * e;
  return (l > c && l < c + 0.11) || (e > 0.68 && l > c + 0.22 && l < c + 0.32);
}
function faceMood(o, a) {
  if (o || (P.idle > 14 && !won)) return "sleep";
  if (P.kmMood) return P.kmMood; // Serowy Księżyc: mina z kmMood (66)
  if (won || a > 0.3) return "happy";
  if (P.blush > 1.2) return "shy";
  if (P.inv > 0) return "ouch";
  const t = mist.on && !SL && !room && mist.y - (P.y + P.h) < 110;
  if (t) return "scared";
  if (bigFall()) return "fall";
  if (P.wow > 0) return "wow";
  if (P.sq > 0.3) return "squint";
  if (P.idle > 5 && (P.idle - 5) % 4.5 < 1.5) return "yawn";
  return "";
}
function drawFace(t, o, a) {
  faceTick();
  const e = faceMood(o, a),
    c = t.eye || C.ink;
  if (((ctx.fillStyle = c), (ctx.strokeStyle = c), (ctx.lineCap = "round"), "sleep" === e))
    ((ctx.lineWidth = 3), ctx.beginPath(), ctx.arc(134, 103, 5, 0.2, Math.PI - 0.2), ctx.stroke());
  else if ("happy" === e || "shy" === e)
    ((ctx.lineWidth = 3.2), ctx.beginPath(), ctx.arc(134, 107, 5.5, Math.PI + 0.35, -0.35), ctx.stroke());
  else if ("ouch" === e)
    ((ctx.lineWidth = 2.8),
      ctx.beginPath(),
      ctx.moveTo(129, 99),
      ctx.lineTo(138, 104),
      ctx.lineTo(129, 109),
      ctx.stroke());
  else if ("scared" === e || "fall" === e) {
    const l = "fall" === e ? -1.6 : 0;
    ((ctx.fillStyle = "#fff"),
      circ(134, 103, 7),
      (ctx.fillStyle = c),
      circ(135, 103 + l, 3.6),
      (ctx.fillStyle = "#fff"),
      circ(136.2, 101.6 + l, 1.2),
      (ctx.lineWidth = 2.2),
      ctx.beginPath(),
      ctx.moveTo(127, 92),
      ctx.lineTo(141, 89 + ("scared" === e ? -2 : 0)),
      ctx.stroke(),
      (ctx.fillStyle = "#4A2E3E"),
      ell(146, 124, 2.6, 3.2));
    "scared" === e &&
      ((ctx.fillStyle = "rgba(150,210,245,.95)"),
      ctx.beginPath(),
      ctx.moveTo(116, 84 + 2 * Math.sin(5 * T)),
      ctx.quadraticCurveTo(111, 93, 116, 95 + 2 * Math.sin(5 * T)),
      ctx.quadraticCurveTo(121, 93, 116, 84 + 2 * Math.sin(5 * T)),
      ctx.fill());
  } else if ("wow" === e) {
    // zdziwienie po dużym spadku: okrągłe oko, mała źrenica, uniesiona brew, buzia „o”
    const l = Math.min(1, P.wow / 0.25);
    ((ctx.fillStyle = "#fff"),
      circ(134, 103, 6 + 1.5 * l),
      (ctx.fillStyle = c),
      circ(134.5, 103, 2.6),
      (ctx.fillStyle = "#fff"),
      circ(135.4, 102, 0.9),
      (ctx.lineWidth = 2.2),
      ctx.beginPath(),
      ctx.arc(134, 96, 9, Math.PI + 0.55, -0.55),
      ctx.stroke(),
      (ctx.fillStyle = "#4A2E3E"),
      ell(146, 125, 2.2 + 0.6 * l, 2.8 + 0.8 * l));
  } else if ("squint" === e || blinkNow()) (rr(129, 103, 11, 3, 1.5), ctx.fill());
  else if ("yawn" === e) {
    const l = Math.sin((Math.PI * ((P.idle - 5) % 4.5)) / 1.5);
    ((ctx.lineWidth = 2.6),
      ctx.beginPath(),
      ctx.arc(134, 103, 4.5, 0.25, Math.PI - 0.25),
      ctx.stroke(),
      (ctx.fillStyle = "#4A2E3E"),
      ell(145, 124, 2 + 3.2 * l, 1 + 5.6 * l),
      (ctx.fillStyle = "#F28DA6"),
      ell(145, 127 + 3.2 * l, 1 + 2 * l, 0.6 + 1.6 * l));
  } else {
    // zwykłe oko – źrenica patrzy w stronę ruchu, a po chwili bezczynności rozgląda się
    let l = Math.max(-1.6, Math.min(1.6, 0.004 * P.vy)),
      i = 0;
    P.idle > 2.2 && P.idle <= 5 && ((i = 1.6 * Math.sin(1.7 * P.idle)), (l = -0.8));
    (circ(134 + i, 104 + l, 5.5), (ctx.fillStyle = "#fff"), circ(135.8 + i, 102.2 + l, 1.8));
  }
  // rumieniec – mocniejszy przy radości i combo
  const l = "happy" === e || CMB.n >= 3;
  if (P.blush > 0) {
    // rumieńce po rzadkiej czapce: większe, mocniejsze, z kreseczkami
    const t = Math.min(1, P.blush / 0.6) * (P.blushK || 1);
    ((ctx.fillStyle = "#F7C6CF"),
      circ(128, 117, 4.5),
      (ctx.globalAlpha = t),
      (ctx.fillStyle = "#F29AB2"),
      ell(127, 117, 8, 5.5),
      (ctx.strokeStyle = "#E07894"),
      (ctx.lineWidth = 1.6));
    for (let l = 0; l < 3; l++)
      (ctx.beginPath(), ctx.moveTo(121 + 4 * l, 119), ctx.lineTo(124 + 4 * l, 114), ctx.stroke());
    ctx.globalAlpha = 1;
  } else ((ctx.fillStyle = l ? "#F4A3B8" : "#F7C6CF"), circ(128, 117, l ? 5.5 : 4.5));
}
