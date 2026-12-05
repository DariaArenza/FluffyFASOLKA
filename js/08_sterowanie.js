// 08_sterowanie.js — klawiatura i dotyk
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
const K = { left: 0, right: 0, jump: 0, jp: 0 },
  map = {
    ArrowLeft: "left",
    KeyA: "left",
    ArrowRight: "right",
    KeyD: "right",
    ArrowUp: "jump",
    KeyW: "jump",
    Space: "jump",
  };
(addEventListener("keydown", (t) => {
  if ((startAudio(), VEND)) {
    t.preventDefault();
    const l = t.code;
    if ("Escape" === l) closeVendor();
    else if ("ArrowLeft" === l || "KeyA" === l) VEND.sel = (VEND.sel + 5) % 6;
    else if ("ArrowRight" === l || "KeyD" === l) VEND.sel = (VEND.sel + 1) % 6;
    else if ("ArrowUp" === l || "ArrowDown" === l || "KeyW" === l || "KeyS" === l)
      VEND.sel = (VEND.sel + 3) % 6;
    else if ("Enter" === l || "KeyE" === l || "Space" === l) {
      const t = vendButtons()[0];
      t && t.fn && t.fn();
    }
    return;
  }
  if (popupOpen)
    return void (
      ("Escape" !== t.code && "Enter" !== t.code) ||
      (t.preventDefault(),
      ["chestPop", "shop", "album", "wardrobe", "saveP", "rulesP", "setP", "photoP", "rapP"].forEach((t) => {
        "flex" === $(t).style.display &&
          ("shop" === t && pickFor ? ((pickFor = null), renderShop()) : hidePop(t));
      }))
    );
  if (2 === BI && !menuOpen) return void tdKey(t);
  if (3 === BI && !menuOpen && GL.over) return void glKey(t);
  if (4 === BI && !menuOpen) return void kwKey(t, 1);
  if (5 === BI && !menuOpen && kmKey(t, 1)) return;
  if (
    !menuOpen &&
    ("KeyE" === t.code || "Enter" === t.code || "ArrowDown" === t.code || "KeyS" === t.code) &&
    getAct()
  )
    return (t.preventDefault(), void doAct());
  if (menuOpen)
    return void ("Enter" === t.code || "Space" === t.code
      ? (t.preventDefault(), document.getElementById("bPlay").click())
      : "Escape" === t.code && "start" !== menuMode && (t.preventDefault(), closeMenu()));
  if (("Escape" === t.code || "KeyP" === t.code) && !won) return (t.preventDefault(), void openMenu("pause"));
  const l = map[t.code];
  l && (t.preventDefault(), "jump" !== l || K.jump || (K.jp = 1), (K[l] = 1));
}),
  addEventListener("keyup", (t) => {
    const l = map[t.code];
    (4 === BI && kwKey(t, 0),
      5 === BI && kmKey(t, 0),
      l && (K[l] = 0), ("Meta" !== t.key && "Alt" !== t.key && "Control" !== t.key) || clearInput());
  }));
const TK = { left: 0, right: 0, jump: 0 },
  ptr = new Map();
function zoneOf(t) {
  const l = (t - GX) / GW;
  return l < 0.25 ? "L" : l < 0.5 ? "R" : "J";
}
function recomputeTouch() {
  TK.left = TK.right = TK.jump = 0;
  for (const t of ptr.values()) "L" === t ? (TK.left = 1) : "R" === t ? (TK.right = 1) : (TK.jump = 1);
}
function clearInput() {
  ((K.left = K.right = K.jump = K.jp = 0), ptr.clear(), recomputeTouch(), 4 === BI && kwClearInput(), 5 === BI && kmClear());
}
(cv.addEventListener("pointerdown", (t) => {
  if ((t.preventDefault(), startAudio(), menuOpen)) return;
  if (VEND) return void vendTap((t.clientX - GX) / S, t.clientY / S);
  if (2 === BI) return void tdTap((t.clientX - GX) / S, t.clientY / S);
  if (3 === BI && GL.over) return void glTap((t.clientX - GX) / S, t.clientY / S);
  if (4 === BI) {
    try {
      cv.setPointerCapture(t.pointerId);
    } catch (e) {}
    return void kwDown((t.clientX - GX) / S, t.clientY / S, t.pointerId);
  }
  if (5 === BI) {
    try {
      cv.setPointerCapture(t.pointerId);
    } catch (e) {}
    return void kmDown((t.clientX - GX) / S, t.clientY / S);
  }
  if (ACT && actArmed() && !TK.jump) {
    const l = (t.clientX - GX) / S,
      e = t.clientY / S,
      c = actPos();
    if (Math.hypot(l - c.x, e - c.y) < c.r + c.hit) return void doAct();
  }
  const l = zoneOf(t.clientX);
  ("J" !== l || TK.jump || (K.jp = 1), ptr.set(t.pointerId, l));
  try {
    cv.setPointerCapture(t.pointerId);
  } catch (t) {}
  recomputeTouch();
}),
  cv.addEventListener("pointermove", (t) => {
    if (4 === BI) return void kwMove((t.clientX - GX) / S, t.clientY / S, t.pointerId);
    if (!ptr.has(t.pointerId) || "J" === ptr.get(t.pointerId)) return;
    const l = zoneOf(t.clientX);
    ("J" !== l && ptr.set(t.pointerId, l), recomputeTouch());
  }),
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((t) => {
    cv.addEventListener(t, (t) => {
      (4 === BI && kwUp(t.pointerId), 5 === BI && kmUp(), ptr.delete(t.pointerId), recomputeTouch());
    });
  }),
  ["pointerup", "pointercancel"].forEach((t) =>
    addEventListener(t, (t) => {
      ptr.has(t.pointerId) && (ptr.delete(t.pointerId), recomputeTouch());
    }),
  ),
  ["touchend", "touchcancel"].forEach((t) =>
    addEventListener(
      t,
      (t) => {
        (t.touches && 0 !== t.touches.length) || (ptr.size && (ptr.clear(), recomputeTouch()));
      },
      { passive: !0 },
    ),
  ),
  addEventListener("pointermove", (t) => {
    "mouse" === t.pointerType &&
      0 === t.buttons &&
      ptr.has(t.pointerId) &&
      (ptr.delete(t.pointerId), recomputeTouch());
  }),
  addEventListener("blur", clearInput),
  addEventListener("pagehide", clearInput),
  addEventListener("pageshow", clearInput),
  document.addEventListener("visibilitychange", () => {
    clearInput();
  }),
  (document.getElementById("again").onclick = () => {
    (resetLevel(), (playT = T));
  }),
  // po ukończeniu biomu: powrót do menu (poziom zaczyna się od nowa, jak przy „Jeszcze raz”)
  (document.getElementById("winMenu").onclick = () => {
    (resetLevel(), openMenu("start"));
  }));
