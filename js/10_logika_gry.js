// 10_logika_gry.js — cząsteczki (burst), śmierć, główna aktualizacja gry update(), wygrana
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
function burst(t, l, e, c, o, i, a) {
  CALM && (e = Math.ceil(e / 2));
  for (let r = 0; r < e; r++) {
    const e = 6.283 * Math.random(),
      r = o * (0.4 + 0.6 * Math.random());
    parts.push({
      x: t,
      y: l,
      vx: Math.cos(e) * r,
      vy: Math.sin(e) * r - (a || 0),
      life: 0.5 + 0.35 * Math.random(),
      max: 0.85,
      c: c,
      r: 1.5 + 2.2 * Math.random(),
      g: i,
    });
  }
}
function die(t) {
  if (!(P.dead > 0 || ("mist" !== t && P.inv > 0))) {
    if ("mist" !== t && up("shield") && P.shield)
      return (
        (P.shield = 0),
        (P.inv = 1.2),
        (P.vy = -420),
        (P.onG = !1),
        burst(P.x + 12, P.y + 11, 18, "#9FE3F7", 160, 200, 40),
        sfx("bounce"),
        void buzz(30)
      );
    (rapPlDie(t),
      (P.dead = 0.8),
      burst(P.x + 12, P.y + 11, 18, "mist" === t ? "#E6DCFF" : "#B04E8A", 170, 300, 60),
      sfx("die"),
      buzz(40),
      comboEnd(!1),
      CHAL && "mist" === t && chalFail());
  }
}
function update(t) {
  if (((T += t), VEND)) return void (VEND.t += t);
  if (2 === BI) return void updateTD(t);
  if (3 === BI) return void updateGL(t);
  if (4 === BI) return void updateKW(t);
  if (5 === BI) return void updateKM(t);
  if (menuOpen || popupOpen) {
    for (const l of ftx) l.t += t;
    return;
  }
  if (trans)
    return (
      (trans.t += t),
      trans.t >= 0.25 && !trans.done && ((trans.done = 1), "fn" === trans.dir && trans.fn()),
      void (trans.t >= 0.5 && (trans = null))
    );
  if (SL) return ((P.idle = 0), void updateSL(t));
  (P.inv > 0 && (P.inv -= t), updateHogs(t));
  for (const t of lifts) {
    const l = t.y0 + (t.y1 - t.y0) * (0.5 - 0.5 * Math.cos(T * t.sp + t.ph));
    ((t.dy = l - t.y), (t.dx = 0), (t.y = l));
  }
  for (const l of wheels) {
    l.a += l.sp * t;
    const e = l.ps.length;
    for (const t of l.ps) {
      const c = l.a + (6.283 * t.i) / e,
        o = l.cx + Math.cos(c) * l.r - t.w / 2,
        i = l.cy + Math.sin(c) * l.r;
      ((t.dx = o - t.x), (t.dy = i - t.y), (t.x = o), (t.y = i));
    }
  }
  for (const l of ropes) {
    const e =
      P.plat === l && P.onG
        ? 7 * Math.sin(Math.PI * Math.max(0, Math.min(1, (P.x + P.w / 2 - l.x) / l.w)))
        : 0;
    l.dip += (e - l.dip) * Math.min(1, 7 * t);
  }
  for (const t of pends) {
    const l = t.amp * Math.sin(T * t.sp + t.ph);
    ((t.x = t.ax + Math.sin(l) * t.len),
      (t.y = t.ay + Math.cos(l) * t.len),
      (t.av = t.amp * t.sp * Math.cos(T * t.sp + t.ph)));
  }
  for (const t of swings) {
    const l = Math.sin(1.25 * T + t.ph),
      e = t.x0 + l * t.rg,
      c = t.y0 - l * l * 8;
    ((t.dx = e - t.x), (t.dy = c - t.y), (t.x = e), (t.y = c));
  }
  for (const l of bouncers) l.sq += (0 - l.sq) * Math.min(1, 8 * t);
  for (const l of petals)
    ("shake" === l.st
      ? ((l.tm -= t), l.tm <= 0 && ((l.st = "fall"), (l.tm = 2.8), (l.vy = 0), (l.fy = 0), sfx("crack")))
      : "fall" === l.st &&
        ((l.tm -= t),
        (l.vy += 500 * t),
        (l.fy += l.vy * t),
        l.tm <= 0 && ((l.st = "ok"), (l.fy = 0), (l.rise = 1))),
      l.rise > 0 && (l.rise = Math.max(0, l.rise - 2 * t)));
  parts = parts.filter((l) => (l.life -= t) > 0);
  for (const l of parts) ((l.vy += l.g * t), (l.x += l.vx * t), (l.y += l.vy * t));
  // Kamera trzyma się poziomu, na którym myszka stoi (camF) – zwykły skok nie przesuwa ekranu.
  // Rusza dopiero, gdy myszka podejdzie za wysoko (28% od góry, wtedy szybciej), spada poniżej poziomu albo wyląduje wyżej.
  // Wyprzedzenie w dół (lead) tylko przy prawdziwym spadaniu, nie przy zwykłym skoku.
  ((P.onG || P.climb || P.dead > 0 || Math.abs(camF - P.y) > VH) && (camF = P.y),
    P.y > camF && (camF = P.y),
    (lead += ((P.vy > 600 ? Math.min(40, 0.15 * (P.vy - 600)) : 0) - lead) * Math.min(1, 3 * t)));
  const l = won
    ? Math.max(-60, 210 - 0.5 * VH)
    : Math.max(-260, Math.min(2670 - VH, Math.min(camF - 0.56 * VH + lead, P.y - 0.28 * VH)));
  ((camY += (l - camY) * Math.min(1, t * (won ? 1.6 : P.y - camY < 0.3 * VH ? 9 : 5))),
    VENDOR &&
      !VENDOR.poof &&
      !SL &&
      mist.on &&
      mist.y < VENDOR.y + 170 &&
      ((VENDOR.poof = T), ftx.push({ x: VENDOR.x, y: VENDOR.y - 70, t: 0, s: "Zmywam się!" })));
  for (const l of ftx) l.t += t;
  for (; ftx.length && ftx[0].t > 1.2;) ftx.shift();
  if ((P.joy > 0 && (P.joy = Math.max(0, P.joy - t)), won)) return;
  if (P.dead > 0)
    return (
      (P.dead -= t),
      void (
        P.dead <= 0 &&
        (hogReset(),
        (P.shield = 1),
        (P.climb = null),
        (P.plat = null),
        (P.onG = !1),
        (P.x = cp.x),
        (P.y = cp.y),
        (camF = cp.y),
        (P.vx = P.vy = 0),
        (mist.y = Math.max(mist.y, cp.y + P.h + 300)))
      )
    );
  const e = (K.right || TK.right ? 1 : 0) - (K.left || TK.left ? 1 : 0),
    c = K.jump || TK.jump;
  if ((P.clCd > 0 && (P.clCd -= t), P.climb)) {
    const l = P.climb;
    ((P.vx = 0),
      (P.vy = 0),
      (P.onG = !1),
      (P.plat = null),
      (P.x += (l.x - P.w / 2 - P.x) * Math.min(1, 14 * t)),
      (P.y += c ? -(up("climb") ? 150 : 95) * t : 35 * t),
      (P.runPh += t * (c ? 9 : 2)),
      P.y < l.y0 - 4
        ? ((P.climb = null), (P.vy = -440), (P.clCd = 0.3), sfx("jump"))
        : P.y + P.h > l.y1 + 10
          ? ((P.climb = null), (P.clCd = 0.3))
          : e &&
            ((P.climb = null), (P.clCd = 0.35), (P.vx = 165 * e), (P.vy = -300), (P.face = e), sfx("jump")));
  } else {
    if (e) ((P.vx += e * ACC * t), (P.face = e));
    else {
      const l = FR * t;
      P.vx = Math.abs(P.vx) <= l ? 0 : P.vx - Math.sign(P.vx) * l;
    }
    ((P.vx = Math.max(-165, Math.min(165, P.vx))),
      P.plat && (P.plat.dx || P.plat.dy) && ((P.x += P.plat.dx), (P.y += P.plat.dy)),
      K.jp && ((P.buf = 0.13), (K.jp = 0)),
      (P.buf -= t),
      (P.coy -= t),
      P.onG && (P.coy = 0.1),
      P.onG && (P.dj = 1),
      P.buf > 0 && P.coy > 0
        ? ((P.vy = JV),
          (P.buf = 0),
          (P.coy = 0),
          (P.onG = !1),
          (P.sq = -0.6),
          burst(P.x + 12, P.y + P.h, 6, "#F4F0E8", 60, 200, 10),
          sfx("jump"))
        : P.buf > 0 &&
          !P.onG &&
          P.dj &&
          up("dj") &&
          ((P.vy = -524.4),
          (P.dj = 0),
          (P.buf = 0),
          (P.sq = -0.6),
          burst(P.x + 12, P.y + P.h, 10, "#FFE58A", 90, 100, 10),
          sfx("jump")));
    const l = blowers.some(
      (t) => Math.abs(P.x + P.w / 2 - t.x) < 15 && P.y + P.h <= t.y + 2 && P.y + P.h > t.y - t.h,
    );
    ((P.vy += G * dm("g") * t * (P.vy < 0 && !c && !l ? 2.2 : 1)),
      (P.vy = Math.min(P.vy, 780)),
      (P.glide = 0),
      up("glide") && c && !P.onG && P.vy > 85 && ((P.vy = 85), (P.glide = 1)));
    for (const l of blowers) {
      const e = P.x + P.w / 2;
      if (Math.abs(e - l.x) < 15 && P.y + P.h <= l.y + 2 && P.y + P.h > l.y - l.h) {
        const c = (l.y - (P.y + P.h)) / l.h;
        ((P.vy -= 3e3 * t * (1 - 0.5 * c)),
          P.vy < -330 && (P.vy = -330),
          tip("blow", "Dmuchawa unosi w górę – stań nad nią"),
          Math.random() < 0.3 &&
            parts.push({
              x: e + 14 * (Math.random() - 0.5),
              y: P.y + P.h,
              vx: 0,
              vy: -60,
              life: 0.4,
              max: 0.4,
              c: "rgba(210,240,255,.8)",
              r: 2,
              g: 0,
            }));
      }
    }
    for (const l of pfalls)
      !P.onG &&
        P.x + P.w > l.x + 3 &&
        P.x < l.x + l.w - 3 &&
        P.y + P.h > l.y0 &&
        P.y < l.y1 &&
        (P.vy > -260 && (P.vy = Math.min(760, P.vy + 1100 * t)),
        tip("pfall", "Wodospad spycha w dół – przeskocz go szybko!"),
        Math.random() < 0.5 &&
          parts.push({
            x: P.x + Math.random() * P.w,
            y: P.y,
            vx: 60 * (Math.random() - 0.5),
            vy: 40,
            life: 0.35,
            max: 0.35,
            c: "rgba(205,235,252,.9)",
            r: 2,
            g: 300,
          }));
    P.x += P.vx * t;
    for (const l of winds)
      P.y < l.y0 &&
        P.y > l.y1 &&
        (2 === windState(l) && (P.x += 62 * dm("wind") * l.dir * t * (P.onG ? 0.55 : 1)),
        tip("wind", "Wiatr! Białe smugi pokazują, skąd wieje"));
    let o = edgeL(P.y) - 6,
      i = edgeR(P.y) - P.w + 6;
    for (const t of doors)
      "C" !== t.side && Math.abs(P.y + P.h - t.y) < 4 && ("L" === t.side ? (o = 0) : (i = W - P.w));
    for (const t of niches) Math.abs(P.y + P.h - t.y) < 4 && ("L" === t.side ? (o = -2) : (i = W - P.w + 2));
    P.x = Math.max(o, Math.min(i, P.x));
    const a = P.y + P.h;
    P.y += P.vy * t;
    const r = P.onG,
      x = P.plat;
    ((P.onG = !1), (P.plat = null));
    for (const t of plats) {
      if (t.petal && "ok" !== t.st && "shake" !== t.st) continue;
      if (P.x + P.w <= t.x + 2 || P.x >= t.x + t.w - 2) continue;
      const l = "rope" === t.t ? ropeY(t, P.x + P.w / 2) : t.y,
        e = t === x ? 9 : 2;
      P.vy >= 0 &&
        a <= l + e &&
        P.y + P.h >= l &&
        (!r &&
          P.vy > 320 &&
          ((P.sq = 0.5), burst(P.x + 12, l, 6, "#F4F0E8", 60, 200, 15), sfx("land"), buzz(8)),
        (P.y = l - P.h),
        (P.vy = 0),
        (P.onG = !0),
        (P.plat = t),
        "rope" === t.t
          ? tip("rope", "Most linowy ugina się pod Fasolką")
          : "wheelp" === t.t
            ? tip("wheel", "Koło się kręci – zeskocz w dobrym momencie")
            : "lift" === t.t && tip("lift", "Winda jeździ w górę i w dół"),
        t.petal &&
          "ok" === t.st &&
          ((t.st = "shake"),
          (t.tm = (up("light") ? 1.4 : 0.6) * dm("petal")),
          tip("petal", "Płatek zaraz spadnie – skacz dalej!")));
    }
  }
  for (const l of doors) {
    if (l.cool > 0) {
      ((l.cool -= t), (l.t = 0));
      continue;
    }
    const c = P.onG && Math.abs(P.y + P.h - l.y) < 4;
    let o = !1;
    ((o =
      "L" === l.side
        ? c && P.x <= 1 && e < 0
        : "R" === l.side
          ? c && P.x >= W - P.w - 1 && e > 0
          : c && Math.abs(P.x + P.w / 2 - l.x) < 13 && !e),
      o
        ? ((l.t += t),
          tip(
            "door",
            "C" === l.side
              ? "Sekretne przejście! Postój chwilę..."
              : "Sekretne przejście! Idź dalej w ścianę...",
          ),
          l.t > 0.5 && enterRoom(l))
        : (l.t = 0));
  }
  if (!P.climb && !P.onG && P.clCd <= 0)
    for (const t of climbV) {
      const l = P.x + P.w / 2;
      if (Math.abs(l - t.x) < 12 && P.y < t.y1 && P.y + P.h > t.y0 + 6) {
        ((P.climb = t),
          (P.vy = 0),
          (P.vx = 0),
          sfx("land"),
          buzz(6),
          tip(
            "vine",
            isTouch ? "Trzymaj skok, by wspinać się po lianie" : "Trzymaj Spację, by wspinać się po lianie",
          ));
        break;
      }
    }
  !P.onG &&
    P.vy < -150 &&
    Math.random() < 0.6 &&
    parts.push({
      x: P.x + 12 - 8 * P.face,
      y: P.y + P.h - 4,
      vx: 0,
      vy: 20,
      life: 0.35,
      max: 0.35,
      c: "rgba(255,255,255,.8)",
      r: 2.5 + 2 * Math.random(),
      g: 0,
    });
  for (const t of bouncers)
    P.vy > 0 &&
      P.y + P.h >= t.y - 30 &&
      P.y + P.h <= t.y - 6 &&
      P.x + P.w > t.x - 18 &&
      P.x < t.x + 18 &&
      ((P.vy = (t.v || -830) * dm("bounce")),
      (P.onG = !1),
      (t.sq = 1),
      t.bell && tip("bell", "Kwiat wybija wyżej niż grzyb!"),
      t.spring && tip("spring", "Sprężyna wybija wysoko!"),
      (P.sq = -0.7),
      burst(t.x, t.y - 26, 10, "#DCCBF7", 120, 200, 30),
      sfx("bounce"),
      buzz(15));
  for (const t of pends) {
    if (P.dead > 0) break;
    const l = P.x + P.w / 2 - t.x,
      e = P.y + P.h / 2 - t.y;
    (Math.abs(e) < 70 && Math.abs(l) < 80 && tip("pend", "Uważaj na kołyszącą się belkę z kolcami!"),
      Math.abs(l) < 36 && Math.abs(e) < 20 && die("spike"));
  }
  for (const t of spikes)
    P.x + P.w > t.x + 3 && P.x < t.x + t.w - 3 && P.y + P.h > t.y - 10 && P.y < t.y && die("spike");
  (P.onG &&
    P.plat === topP &&
    0 === BI &&
    tip("pirhint", "Na półce nad szczytem coś błyszczy… Potrzebny podwójny skok!"),
    P.onG &&
      P.y + P.h === 210 &&
      1 === BI &&
      tip("vaulthint", "Dmuchawa wynosi wysoko – stamtąd szybuj w prawo!"),
    !started && P.y < 2520 && (started = !0),
    started && ((runT += t), (up("dj") || up("shield")) && (runAssist = !0)),
    ghRec());
  const o = !1;
  if (
    (P.onG &&
      P.y + P.h === 210 &&
      P.x < 110 &&
      tip("shophint", "Na lewo stoi domek wiewiórki – idź w lewo, by zajrzeć do sklepu!"),
    o !== nearSq && ((nearSq = o), ($("shopBtn").style.display = "none")),
    mistEnabled && !mist.on && P.y < 2520 && tip("mist", BD.mistTxt.replace("!", "") + " – wspinaj się!"),
    (mistEnabled || CHAL || DAILY) && !mist.on && P.y < 2520 && (mist.on = !0),
    mist.on)
  ) {
    const l = Math.max(0, (2600 - mist.y) / 2390);
    ((mist.y -= (9 + 9 * l) * t * (up("calm") ? 0.7 : 1) * (CHAL ? 1.9 : 1) * dm("mist")),
      (mist.y = Math.min(mist.y, P.y + VH * (CHAL ? 0.8 : 0.92))),
      P.y + P.h > mist.y + 14 && die("mist"));
  }
  const i = P.x + P.w / 2,
    a = P.y + P.h / 2;
  (up("mag") && magPull(cheeses, i, a, t), comboTick(t));
  for (const t of cheeses)
    !t.got &&
      Math.abs(t.x - i) < 17 &&
      Math.abs(t.y - a) < 19 &&
      ((t.got = !0),
      addRun(t.gold ? 3 : 1),
      burst(t.x, t.y, t.gold ? 22 : 10, "#FFE27A", 110, 150, 30),
      comboHit(t),
      qEvt("cheese", 1),
      t.gold && (goldSfx(), ftx.push({ x: t.x, y: t.y - 20, t: 0, s: `Złoty ser ${goldGot()}/${DAILY_GOLD}` })),
      buzz(10),
      (P.joy = 0.45),
      P.onG && (P.sq = -0.35),
      saveProgress());
  for (const t of hatItems)
    !t.got &&
      Math.abs(t.x - i) < 20 &&
      Math.abs(t.y - a) < 24 &&
      ((t.got = !0),
      giveHat(t.id),
      (wearing = t.id),
      saveHats(),
      burst(t.x, t.y, 24, "#FFE9A8", 150, 100, 40),
      sfx("crystal"),
      buzz(20),
      (P.joy = 0.6),
      ftx.push({ x: t.x, y: t.y - 20, t: 0, s: "Nowa czapeczka!" }),
      saveProgress());
  for (const t of crystals)
    if (Math.abs(t.x - i) < 20 && Math.abs(t.y - a) < 26) {
      (t.got ||
        ((t.got = !0),
        burst(t.x, t.y, 20, C.crysL, 160, 80, 40),
        sfx("crystal"),
        ftx.push({ x: t.x, y: t.y - 24, t: 0, s: "Postęp zapisany" })),
        (P.shield = 1));
      const l = { x: t.x - 12, y: t.py - 22 };
      (cp.x === l.x && cp.y === l.y) || ((cp = l), saveProgress());
    }
  if (Math.abs(goal.x - i) < 22 && Math.abs(goal.y - a) < 42) {
    if (((won = !0), (bloomT = T), (finalT = runT), rapPlWin(runT), comboEnd(!0), dailyFinish(), qEvt("win", 1), ghWin(), CHAL)) {
      setChalOn(!1);
      try {
        localStorage.removeItem("fasolka_chal" + SK);
      } catch (t) {}
      CHALWIN = 1;
    }
    ((WONC = RUNC), addCheese(RUNC), (RUNC = 0));
    try {
      localStorage.setItem("fasolka_runc" + SK, 0);
    } catch (t) {}
    (clearSave(),
      (chestsOpen.length = 0),
      saveChests(),
      burst(goal.x, goal.y, 40, "#FFE27A", 200, 120, 60),
      sfx("win"),
      setTimeout(showWin, 1900));
  }
  ((P.runPh += Math.abs(P.vx) * t * 0.09),
    (P.sq += (0 - P.sq) * Math.min(1, 12 * t)),
    (bestH = Math.max(bestH, 2600 - P.y)),
    // licznik bezczynności dla mimiki (rozglądanie się, ziewanie, drzemka)
    (P.idle = P.onG && !e && !c && !P.climb ? (P.idle || 0) + t : 0),
    trailsUpdate(t)); // ślady ruchu: 29_slady_ruchu.js
}
(($("bExport").onclick = () => openSave("ex")),
  ($("bImport").onclick = () => openSave("im")),
  ($("saveClose").onclick = () => hidePop("saveP")),
  ($("saveGo").onclick = () => {
    const t = $("saveTx");
    if ("ex" === saveMode) {
      t.select();
      let l = !1;
      try {
        l = document.execCommand("copy");
      } catch (t) {}
      return (
        navigator.clipboard &&
          navigator.clipboard.writeText(t.value).then(
            () => {
              (($("saveMsg").textContent = "✓ Skopiowano!"), bkpDone());
            },
            () => {},
          ),
        l && bkpDone(),
        void ($("saveMsg").textContent = l ? "✓ Skopiowano!" : "Zaznaczone – skopiuj ręcznie")
      );
    }
    let l = null;
    try {
      const e = t.value.trim();
      if (!e.startsWith("FASOLKA1:")) throw 0;
      l = JSON.parse(decodeURIComponent(escape(atob(e.slice(9)))));
    } catch (t) {
      return void ($("saveMsg").textContent = "To nie wygląda na kod zapisu Fasolki.");
    }
    if (!saveArm)
      return (
        (saveArm = 1),
        void ($("saveGo").querySelector("span").textContent = "Na pewno? Nadpisz zapis")
      );
    try {
      const t = [];
      for (let l = 0; l < localStorage.length; l++) {
        const e = localStorage.key(l);
        e && e.startsWith("fasolka") && t.push(e);
      }
      t.forEach((t) => localStorage.removeItem(t));
      for (const t in l) t.startsWith("fasolka") && localStorage.setItem(t, l[t]);
    } catch (t) {}
    (($("saveMsg").textContent = "✓ Wczytano – uruchamiam ponownie…"),
      setTimeout(() => location.reload(), 600));
  }),
  ($("bCalm").onclick = () => {
    CALM = CALM ? 0 : 1;
    try {
      localStorage.setItem("fasolka_calm", CALM);
    } catch (t) {}
    refreshMenu();
  }),
  ($("bMist").onclick = () => {
    (setMist(!mistEnabled), refreshMenu());
  }),
  ($("bSfx").onclick = () => {
    (startAudio(), setAudio("sfx", !sfxOff), refreshMenu());
  }),
  ($("bMus").onclick = () => {
    (startAudio(), setAudio("mus", !musOff), refreshMenu());
  }),
  ($("bAmb").onclick = () => {
    (startAudio(), setAudio("amb", !ambOff), refreshMenu());
  }),
  [["Sfx", "sfx"], ["Mus", "mus"], ["Amb", "amb"]].forEach(([k, n]) => {
    const r = $("v" + k);
    // na bieżąco: głośność zmienia się w trakcie przesuwania; ruszenie suwaka włącza wyłączony kanał
    ((r.oninput = () => {
      startAudio();
      const v = r.value / 100,
        off = "sfx" === n ? sfxOff : "mus" === n ? musOff : ambOff;
      (setVol(n, v), off && v > 0 && setAudio(n, !1), refreshMenu());
    }),
      (r.onchange = () => {
        "sfx" === n && sfx("jump");
      }));
  }),
  ($("bAlbum").onclick = () => openAlbum()),
  ($("bShop").onclick = () => openShop()),
  ($("shopBtn").onclick = (t) => {
    (t.stopPropagation(), openShop());
  }),
  ($("albClose").onclick = () => hidePop("album")),
  ($("albPrev").onclick = () => {
    (albPage--, renderAlbum());
  }),
  ($("albNext").onclick = () => {
    (albPage++, renderAlbum());
  }),
  ($("shopClose").onclick = () => {
    pickFor ? ((pickFor = null), renderShop()) : hidePop("shop");
  }),
  ($("chestOk").onclick = () => hidePop("chestPop")),
  ($("pauseBtn").onclick = (t) => {
    (t.stopPropagation(), won || openMenu("pause"));
  }));
const TIME_GOAL = 150;
let WONC = 0;
function showWin() {
  CHALWIN &&
    ((CHALWIN = 0),
    setTimeout(() => {
      const t = chalPrize();
      showChest([{ id: t, nw: giveHat(t) }], "💀 Nagroda za wyzwanie czaszki!");
    }, 1500));
  const t = cheeses.filter((t) => t.got).length,
    l = (crystals.filter((t) => t.got).length, Math.round(finalT)),
    e = [!0, t === cheeses.length, l <= TIME_GOAL && !runAssist];
  let c = null;
  try {
    ((c = +localStorage.getItem("fasolka_best" + SK) || null),
      (!c || l < c) && (localStorage.setItem("fasolka_best" + SK, l), (c = l)));
  } catch (t) {}
  ((document.getElementById("stats").innerHTML =
    `<div class="stars">${e.map((t) => (t ? "★" : '<span class="off">★</span>')).join("")}</div><div class="tags"><span class="tag">${ICO.cheese}${t}/${cheeses.length}</span><span class="tag">${ICO.clock}${l} s</span>${c ? `<span class="tag">★ rekord ${c} s</span>` : ""}</div><div class="pack">🎒 Do mysiego plecaka: <b>+${WONC}</b> sera · razem <b>${CHW}</b>${CMB.best >= 3 ? ` · najlepsze combo x${CMB.best}` : ""}</div>${dailyWinHtml()}<div class="keys">★ meta · ★ cały ser · ★ czas < ${TIME_GOAL} s${runAssist ? " (bez podwójnego skoku i tarczy)" : ""}</div>`),
    ($("nextB").style.display = ""),
    ($("nextB").innerHTML =
      BI < BIOMES.length - 1
        ? `<i class="ic">${BIO_ICO[BI + 1]}</i><span>Dalej: ${BIOMES[BI + 1].name}</span>`
        : "<span>Kolejne biomy wkrótce ✿</span>"),
    ($("nextB").disabled = BI >= BIOMES.length - 1),
    (document.getElementById("ov").style.display = "flex"));
}
