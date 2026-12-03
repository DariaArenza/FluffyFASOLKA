// 04_stan_zapis.js — stan menu, podpowiedzi, zapis i wczytywanie postępu, reset poziomu
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
let menuOpen = !0,
  menuMode = "start",
  playT = 0,
  bloomT = 0,
  started = !1,
  runT = 0,
  hasSave = !1;
const ftx = [];
let tips = {};
try {
  tips = JSON.parse(localStorage.getItem("fasolka_tips") || "{}");
} catch (t) {}
let tipTxt = "",
  tipT = -9;
function tip(t, l) {
  if (!tips[t]) {
    tips[t] = 1;
    try {
      localStorage.setItem("fasolka_tips", JSON.stringify(tips));
    } catch (t) {}
    ((tipTxt = l), (tipT = T));
  }
}
const START = { x: 110, y: 2578 };
function saveProgress() {
  if (!won)
    try {
      (localStorage.setItem(
        "fasolka_save" + SK,
        JSON.stringify({
          cp: cp,
          ch: cheeses.map((t) => (t.got ? 1 : 0)),
          cr: crystals.map((t) => (t.got ? 1 : 0)),
          h: hatItems.map((t) => (t.got ? 1 : 0)),
          t: runT,
          as: runAssist,
        }),
      ),
        (hasSave = !0));
    } catch (t) {}
}
function clearSave() {
  try {
    localStorage.removeItem("fasolka_save" + SK);
  } catch (t) {}
  hasSave = !1;
}
function loadProgress() {
  try {
    const t = JSON.parse(localStorage.getItem("fasolka_save" + SK) || "null");
    return !(
      !t ||
      !t.cp ||
      ((cp = t.cp),
      (t.ch || []).forEach((t, l) => {
        cheeses[l] && (cheeses[l].got = !!t);
      }),
      (t.cr || []).forEach((t, l) => {
        crystals[l] && (crystals[l].got = !!t);
      }),
      (t.h || []).forEach((t, l) => {
        hatItems[l] && (hatItems[l].got = !!t);
      }),
      (runT = t.t || 0),
      (runAssist = !!t.as),
      (started = cp.y < 2520),
      (P.x = cp.x),
      (P.y = cp.y),
      (camY = Math.max(-60, Math.min(2670 - VH, P.y - 0.56 * VH))),
      (mist.y = cp.y + P.h + 300),
      (mist.on = mistEnabled && started),
      0)
    );
  } catch (t) {
    return !1;
  }
}
function resetLevel() {
  (clearSave(),
    setChalOn(!1),
    setDailyOn(0),
    (CMB.n = CMB.left = CMB.best = 0),
    (P.idle = 0),
    (chalFailing = 0),
    cheeses.forEach((t) => (t.got = !1)),
    crystals.forEach((t) => (t.got = !1)),
    hatItems.forEach((t) => (t.got = !1)),
    petals.forEach((t) => {
      ((t.st = "ok"), (t.fy = 0), (t.rise = 0));
    }),
    (cp = { x: START.x, y: START.y }),
    Object.assign(P, {
      x: START.x,
      y: START.y,
      vx: 0,
      vy: 0,
      face: 1,
      onG: !0,
      dead: 0,
      climb: null,
      joy: 0,
      sq: 0,
    }),
    (mist.on = !1),
    (mist.y = 2820),
    (started = !1),
    (runT = 0),
    (runAssist = !1),
    (room = null),
    (cave = null),
    (SL = null),
    (trans = null),
    (P.shield = 1),
    (won = !1),
    (parts = []),
    (PAWS.length = GLT.length = 0),
    (ftx.length = 0),
    (camY = 2670 - VH),
    (document.getElementById("ov").style.display = "none"),
    (VEND = null),
    (RUNC = 0));
  try {
    localStorage.setItem("fasolka_runc" + SK, 0);
  } catch (t) {}
  placeVendor();
}
