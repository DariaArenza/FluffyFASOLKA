// 17_poziomy_sekretne_logika.js — sekretne poziomy (SL): klucze, gwiazdki, wejście/wyjście, kamera, rzadka skrzynia
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
let SL = null,
  STARS = {};
try {
  STARS = JSON.parse(localStorage.getItem("fasolka_stars") || "{}");
} catch (t) {}
function slKey(t) {
  return BI + ":" + t.style + ":" + (t.d && t.d.id);
}
function slStar(t) {
  const l = slKey(t);
  if ((sfx("win"), burst(P.x + 12, P.y, 24, "#FFE58A", 180, 120, 50), STARS[l]))
    return void ftx.push({ x: P.x + 12, y: P.y - 20, t: 0, s: "Cały ser zebrany! ★" });
  STARS[l] = 1;
  try {
    localStorage.setItem("fasolka_stars", JSON.stringify(STARS));
  } catch (t) {}
  const e = rollHat(),
    c = giveHat(e);
  (ftx.push({ x: P.x + 12, y: P.y - 20, t: 0, s: "★ Gwiazdka! +czapka" }),
    setTimeout(() => showChest([{ id: e, nw: c }]), 600));
}
function ftxAt(t, l) {
  (ctx.save(), ctx.translate(0, -l));
  const e = ftx.map((t) => t.x);
  (ftx.forEach((l) => (l.x -= t)), drawFtx(), ftx.forEach((t, l) => (t.x = e[l])), ctx.restore());
}
function hasKey() {
  return chestsOpen.includes(1 === BI ? "keyS" : "keyL");
}
const DROP = (t, l, e) => ({ x: t, y0: l, y: l, w: e, st: "ok", tm: 0, vy: 0, dy: 0, dx: 0 });
function slMkBot(t, l) {
  const e = rng(Math.floor(13 * t.x + 7 * t.y + t.w) + 5),
    c = [],
    o = Math.max(3, Math.round(t.w / 20)),
    i = l || Math.min(44, 14 + 0.3 * t.w);
  for (let l = 0; l <= o; l++) {
    const a = l / o,
      r = Math.sin(Math.PI * a);
    c.push([t.x + a * t.w, t.y + 6 + i * (0.3 + 0.7 * r) * (0.75 + 0.45 * e())]);
  }
  ((t.bot = c), (t.bx0 = t.x), (t.lv = []), (t.vin = []));
  const a = Math.max(1, Math.floor(t.w / 34));
  for (let l = 0; l < a; l++) t.lv.push([t.x + 8 + e() * (t.w - 16), 0.8 + 0.5 * e()]);
  for (let l = 0; l < Math.max(1, Math.floor(t.w / 45)); l++)
    t.vin.push({ x: t.x + 10 + e() * (t.w - 20), l: 14 + 26 * e(), ph: 6 * e() });
  t.drip = [];
  for (let l = t.x + 6; l < t.x + t.w - 6; l += 10 + 14 * e()) t.drip.push([l, 3 + 8 * e()]);
  t.cr =
    t.w > 60 && e() < 0.6
      ? [t.x + (e() < 0.5 ? 10 + 12 * e() : t.w - 10 - 12 * e()), 0.5 + 0.25 * e()]
      : null;
}
function enterSL(t) {
  (clearInput(),
    !t.wd && ["heather", "pirate", "koi", "pagoda"].includes(t.style) && slDress(t),
    (SL = t),
    (room = null),
    (P.x = t.cp.x),
    (P.y = t.cp.y),
    (P.vx = P.vy = 0),
    (P.onG = !0),
    (P.plat = null),
    (P.climb = null),
    (P.shield = 1),
    (P.dj = 1),
    (t.anim = 1),
    slCam(t, 1, !0),
    t.tip && tip(t.tipK, t.tip));
}
function slBackDoor(t) {
  (clearInput(),
    (SL = null),
    (P.vx = P.vy = 0),
    (P.x = "L" === t.side ? 16 : "R" === t.side ? W - P.w - 16 : t.x - 32),
    (P.y = t.y - P.h),
    (P.onG = !0),
    (P.plat = null),
    (t.cool = 1.2),
    (t.t = 0));
}
function slGo(t) {
  trans ||
    (clearInput(),
    (trans = { t: 0, dir: "fn", fn: t }),
    noteAt(660, AC ? AC.currentTime : 0, 0.3, 0.05, "sine", 990, sfxBus));
}
function slCam(t, l, e) {
  if ("shop4" === t.style) return shopCam4(t, l || 1, e);
  const c = t.W <= VW ? (t.W - VW) / 2 : Math.max(-24, Math.min(t.W - VW + 24, P.x + P.w / 2 - 0.42 * VW)),
    o = t.H <= VH ? (t.H - VH) / 2 : Math.max(-70, Math.min(t.H - VH + 40, P.y - 0.52 * VH));
  if (e) return ((t.cam.x = c), void (t.cam.y = o));
  ((t.cam.x += (c - t.cam.x) * Math.min(1, 6 * l)), (t.cam.y += (o - t.cam.y) * Math.min(1, 5 * l)));
}
function slDie(t) {
  const l = SL;
  if (!(l.dead > 0 || P.inv > 0)) {
    if ("water" !== t && up("shield") && P.shield)
      return (
        (P.shield = 0),
        (P.inv = 1.2),
        (P.vy = -420),
        (P.onG = !1),
        burst(P.x + 12, P.y + 11, 18, "#9FE3F7", 160, 200, 40),
        void sfx("bounce")
      );
    ((l.dead = 0.8),
      burst(P.x + 12, P.y + 11, 18, "water" === t ? "#BDE6FB" : "#B04E8A", 170, 300, 60),
      sfx("die"),
      buzz(40));
  }
}
function rareRes(t) {
  let l = ("cave" === t ? ["piracki", "opaska", "bandana"] : ["kasa", "sakura"]).find((t) => !HS.disc[t]);
  if (!l) {
    const t = HDB.filter((t) => "l" === t[2] && !t[6] && !HS.disc[t[0]]),
      e = HDB.filter((t) => "e" === t[2] && !t[6]);
    l = t.length ? t[Math.floor(Math.random() * t.length)][0] : e[Math.floor(Math.random() * e.length)][0];
  }
  const e = () => {
    const t = HDB.filter((t) => t[2] === (Math.random() < 0.55 ? "r" : "e") && !t[6]);
    return t[Math.floor(Math.random() * t.length)][0];
  };
  return [l, e(), e()].map((t) => ({ id: t, nw: giveHat(t) }));
}
function slOpenChest() {
  const t = SL;
  ((t.chestOpen = !0), (t.anim = 0), chestsOpen.push(t.chestId), saveChests());
  const l = [];
  for (; l.length < 3;) {
    const t = rollHat(2 === l.length ? 0.12 : 0);
    (!l.includes(t) || (l.length >= 2 && Math.random() < 0.2)) && l.push(t);
  }
  const e = t.rare ? rareRes(t.rare) : l.map((t) => ({ id: t, nw: giveHat(t) }));
  (sfx(t.rare ? "win" : "crystal"), buzz(25));
  for (let l = 0; l < 4; l++)
    burst(t.chestX, t.chestY - 30, 14, ["#FFE58A", "#F7B6CF", "#BDE6FB", "#D9C4FA"][l], 190, 200, 90);
  setTimeout(() => showChest(e), 700);
}
function updateSL(t) {
  const l = SL;
  ((l.t += t),
    l.anim < 1 && (l.anim = Math.min(1, l.anim + 2 * t)),
    l.tide && (l.water = 752 + 40 * Math.cos(0.55 * l.t)));
  for (const e of l.pl)
    "rope" === e.t && (e.dip += ((P.plat === e && P.onG ? 7 : 0) - e.dip) * Math.min(1, 7 * t));
  (l.stal && updStal(l, t),
    "shop4" === l.style && (l.fade += ((l.inside ? 1 : 0) - l.fade) * Math.min(1, 4 * t)));
  for (const t of l.movs) {
    const e = t.x0 + t.ax * (0.5 - 0.5 * Math.cos(l.t * t.sp + t.ph));
    ((t.dx = e - t.x), (t.x = e), (t.dy = 0));
  }
  for (const e of l.drops)
    ((e.dy = 0),
      "shake" === e.st
        ? ((e.tm -= t), e.tm <= 0 && ((e.st = "fall"), (e.vy = 0), e.lily || sfx("crack")))
        : "fall" === e.st && e.lily
          ? ((e.dy = 46 * t), (e.y += e.dy), e.y > e.y0 + 26 && ((e.st = "gone"), (e.tm = 2)))
          : "fall" === e.st
            ? ((e.vy += 1e3 * t),
              (e.dy = e.vy * t),
              (e.y += e.dy),
              e.y > l.H + 140 && ((e.st = "gone"), (e.tm = 2.2)))
            : "gone" === e.st && ((e.tm -= t), e.tm <= 0 && ((e.st = "ok"), (e.y = e.y0))));
  for (const e of l.shrooms) e.sq = Math.max(0, e.sq - 3 * t);
  parts = parts.filter((l) => (l.life -= t) > 0);
  for (const l of parts) ((l.vy += l.g * t), (l.x += l.vx * t), (l.y += l.vy * t));
  for (const l of ftx) l.t += t;
  if ((P.inv > 0 && (P.inv -= t), started && (runT += t), l.dead > 0)) {
    if (((l.dead -= t), l.dead <= 0)) {
      ((P.x = l.cp.x), (P.y = l.cp.y), (P.vx = P.vy = 0), (P.onG = !0), (P.plat = null), (P.shield = 1));
      for (const t of l.drops) ((t.st = "ok"), (t.y = t.y0));
    }
    return void slCam(l, t);
  }
  const e = (K.right || TK.right ? 1 : 0) - (K.left || TK.left ? 1 : 0),
    c = K.jump || TK.jump;
  if (e) ((P.vx += e * ACC * t), (P.face = e));
  else {
    const l = FR * t;
    P.vx = Math.abs(P.vx) <= l ? 0 : P.vx - Math.sign(P.vx) * l;
  }
  ((P.vx = Math.max(-165, Math.min(165, P.vx))),
    P.plat && P.onG && (P.plat.dx || P.plat.dy) && ((P.x += P.plat.dx || 0), (P.y += P.plat.dy || 0)),
    K.jp && ((P.buf = 0.13), (K.jp = 0)),
    (P.buf -= t),
    (P.coy -= t),
    P.onG && ((P.coy = 0.1), (P.dj = 1)),
    P.buf > 0 && P.coy > 0
      ? ((P.vy = JV), (P.buf = 0), (P.coy = 0), (P.onG = !1), (P.sq = -0.6), sfx("jump"))
      : P.buf > 0 &&
        !P.onG &&
        P.dj &&
        up("dj") &&
        ((P.vy = -524.4),
        (P.dj = 0),
        (P.buf = 0),
        (P.sq = -0.6),
        (runAssist = !0),
        burst(P.x + 12, P.y + P.h, 10, "#FFE58A", 90, 100, 10),
        sfx("jump")),
    P.vy >= 0 && (P.bnc = 0),
    (P.vy += G * t * (P.vy < 0 && !c && !P.bnc ? 2.2 : 1)));
  for (const e of l.falls)
    P.x + P.w > e.x &&
      P.x < e.x + e.w &&
      P.y + P.h > e.y &&
      P.y < e.y + e.h &&
      P.vy > -260 &&
      !P.onG &&
      ((P.vy += 1100 * t), Math.random() < 0.3 && burst(P.x + 12, P.y, 1, "#DCE6FF", 40, 200, 0));
  if (
    ((P.vy = Math.min(P.vy, 780)),
    (P.glide = 0),
    up("glide") && c && !P.onG && P.vy > 85 && ((P.vy = 85), (P.glide = 1)),
    (P.x += P.vx * t),
    l.armed || e || (l.armed = !0),
    l.armed)
  )
    for (const t of l.edges) {
      const c = P.y + P.h;
      if (
        !(c < t.y0 || c > t.y1) &&
        (("L" === t.side && P.x <= 0 && e < 0) || ("R" === t.side && P.x >= l.W - P.w && e > 0))
      ) {
        if (!t.need || t.need()) return void t.fn();
        (t.msg && tip(t.msgK, t.msg),
          t.msg &&
            !l.lockT &&
            ((l.lockT = 1.5), ftx.push({ x: P.x + 12, y: P.y - 10, t: 0, s: "Zamknięte!" })));
      }
    }
  (l.lockT && (l.lockT = Math.max(0, l.lockT - t)), (P.x = Math.max(0, Math.min(l.W - P.w, P.x))));
  const o = P.y + P.h,
    i = P.onG,
    a = P.plat;
  ((P.y += P.vy * t), (P.onG = !1), (P.plat = null));
  const r = [
    ...l.pl,
    ...l.movs,
    ...l.drops.filter((t) => "ok" === t.st || "shake" === t.st),
    ...l.shrooms.map((t) => ({ x: t.x - 14, w: 28, y: t.y - 13, shroom: t })),
  ];
  for (const t of r) {
    if (P.x + P.w <= t.x + 2 || P.x >= t.x + t.w - 2) continue;
    const e = t === a ? 9 : 2,
      c = slY(t, P.x + P.w / 2);
    if (P.vy >= 0 && o <= c + e && P.y + P.h >= c) {
      if (t.shroom) {
        ((P.y = t.y - P.h),
          (P.vy = -840),
          (P.bnc = 1),
          (P.dj = 1),
          (t.shroom.sq = 1),
          (P.sq = -0.7),
          sfx("bounce"),
          burst(t.shroom.x, t.y, 8, "#D9C4FA", 90, 150, 30),
          tip("shroom", "Grzybek wybija wysoko w górę!"));
        continue;
      }
      (!i &&
        P.vy > 320 &&
        ((P.sq = 0.5),
        sfx("land"),
        burst(
          P.x + 12,
          c,
          6,
          "koi" === l.style || "pagoda" === l.style ? "#F9D6E4" : "#E6DCFF",
          60,
          200,
          15,
        )),
        (P.y = c - P.h),
        (P.vy = 0),
        (P.onG = !0),
        (P.plat = t),
        l.drops.includes(t) &&
          "ok" === t.st &&
          ((t.st = "shake"),
          (t.tm = t.lily ? 0.8 : 0.5),
          t.lily
            ? tip("lily", "Liść lotosu tonie – skacz dalej!")
            : tip("drop", "Huśtawka się urywa – skacz dalej!")));
    }
  }
  for (const t of l.cps)
    !t.on &&
      P.onG &&
      P.plat === t.p &&
      ((t.on = 1),
      (l.cp = { x: t.x, y: t.p.y - P.h }),
      ftx.push({ x: t.x + 20, y: t.p.y - 30, t: 0, s: "Punkt kontrolny" }),
      sfx("crystal"));
  for (const t of l.spikes)
    P.x + P.w > t.x + 3 && P.x < t.x + t.w - 3 && P.y + P.h > t.y - 11 && P.y < t.y && slDie("spike");
  P.y + P.h > l.water + 10 && slDie("water");
  const x = P.x + P.w / 2,
    n = P.y + P.h / 2;
  up("mag") && magPull(l.cheese, x, n, t);
  for (const t of l.cheese)
    !t.got &&
      Math.abs(t.x - x) < 16 &&
      Math.abs(t.y - n) < 18 &&
      ((t.got = !0),
      burst(t.x, t.y, 8, "#FFE27A", 100, 150, 30),
      sfx("cheese"),
      addRun(1),
      (P.joy = 0.3),
      l.cheese.every((t) => t.got) && slStar(l));
  (l.key &&
    !l.key.got &&
    Math.abs(l.key.x - x) < 18 &&
    Math.abs(l.key.y - n) < 22 &&
    ((l.key.got = !0),
    l.key.id && !chestsOpen.includes(l.key.id) && (chestsOpen.push(l.key.id), saveChests()),
    burst(l.key.x, l.key.y, 16, "#FFE58A", 140, 100, 30),
    sfx("win"),
    ftx.push({ x: l.key.x, y: l.key.y - 20, t: 0, s: "Złoty klucz!" }),
    tip("keyfound", "Złoty klucz! Otwiera ukryte drzwi komnaty skarbu gdzieś na mapie.")),
    slNearChest(l) &&
      tip(
        "act",
        isTouch ? "Stuknij złoty przycisk, by otworzyć skrzynię!" : "Naciśnij E, by otworzyć skrzynię!",
      ),
    (P.runPh += Math.abs(P.vx) * t * 0.09),
    (P.sq += (0 - P.sq) * Math.min(1, 12 * t)),
    P.joy > 0 && (P.joy = Math.max(0, P.joy - t)),
    slCam(l, t));
}
function drawSL() {
  const t = SL;
  if ("shop4" === t.style) return void drawShop4(t);
  ("heather" === t.style
    ? heatherBG(t)
    : "pirate" === t.style
      ? pirateBG(t)
      : "pagoda" === t.style
        ? pagodaBG(t)
        : "koi" === t.style
          ? koiBG(t)
          : "palace" === t.style
            ? palaceBG(t)
            : altarBG(t),
    t.wd && slMidLayer(t),
    ctx.save(),
    ctx.translate(-t.cam.x, -t.cam.y),
    "heather" === t.style
      ? heatherBack(t)
      : "pirate" === t.style
        ? pirateBack(t)
        : "pagoda" === t.style
          ? pagodaBack(t)
          : "koi" === t.style
            ? koiBack(t)
            : "palace" === t.style
              ? palaceBack(t)
              : altarBack(t),
    t.wd && (slWallDeco(t), slBig(t)));
  for (const l of t.pl) slPlat(t, l);
  for (const l of t.movs) slPlat(t, l);
  if (t.wd) for (const l of [...t.pl, ...t.movs]) (dressIsle(t, l), dressIsle2(t, l));
  t.propsFn && t.propsFn(t);
  for (const l of t.drops) l.lily ? drawLily(l) : drawDrop(t, l);
  for (const l of t.shrooms) drawShroomP(l);
  for (const l of t.spikes) drawCrysSpikes(l);
  for (const l of t.cheese) l.got || drawCheese(l.x, l.y + 2 * Math.sin(2.5 * T + l.x), 0.8);
  (t.key && !t.key.got && drawKey(t.key.x, t.key.y + 2 * Math.sin(2 * T), !0),
    null != t.chestX &&
      (t.rare
        ? drawRareChest(t.chestX, t.chestY, t.chestOpen, t.anim)
        : drawChest(t.chestX, t.chestY, t.chestOpen, t.anim)),
    t.dead <= 0 && drawMouse());
  for (const t of parts)
    ((ctx.globalAlpha = Math.max(0, t.life / t.max)), (ctx.fillStyle = t.c), circ(t.x, t.y, t.r));
  ((ctx.globalAlpha = 1),
    "heather" === t.style
      ? heatherFront(t)
      : "pirate" === t.style
        ? pirateFront(t)
        : "pagoda" === t.style
          ? pagodaFront(t)
          : "koi" === t.style
            ? koiFront(t)
            : "palace" === t.style
              ? palaceFront(t)
              : altarFront(t),
    t.bf && slBflies(t),
    ctx.restore(),
    t.fg && slFG(t),
    t.amb && slAmb(t),
    ftxAt(t.cam.x, t.cam.y),
    t.cheese.length &&
      ((ctx.fillStyle = "rgba(255,253,248,.9)"),
      rr(10, 10, 92, 30, 15),
      ctx.fill(),
      drawCheese(28, 26, 0.7),
      (ctx.fillStyle = C.ink),
      (ctx.font = "700 14px Roboto,Arial,sans-serif"),
      (ctx.textBaseline = "middle"),
      (ctx.textAlign = "left"),
      ctx.fillText(`${t.cheese.filter((t) => t.got).length}/${t.cheese.length}`, 44, 26)));
  let l =
    null != t.chestX && t.chestOpen
      ? "Skrzynia pusta – odnowi się po ukończeniu"
      : t.label
        ? t.label(t)
        : t.title;
  (t.cheese.length && STARS[slKey(t)] && (l = "★ " + l), (ctx.font = "800 11px Roboto,Arial,sans-serif"));
  const e = ctx.measureText(l).width + 26;
  ((ctx.fillStyle = t.labCol || "rgba(107,90,142,.92)"),
    rr(VW / 2 - e / 2, 50, e, 22, 11),
    ctx.fill(),
    (ctx.fillStyle = "#fff"),
    (ctx.textAlign = "center"),
    (ctx.textBaseline = "middle"),
    ctx.fillText(l, VW / 2, 61),
    (ctx.textAlign = "left"),
    drawTouchPad(),
    drawActUI(),
    drawTipOnly());
}
function drawCrysSpikes(t) {
  ((ctx.fillStyle = "rgba(243,141,181,.22)"),
    ell(t.x + t.w / 2, t.y - 7, t.w / 2 + 5, 11),
    (ctx.fillStyle = "#5E2E63"),
    rr(t.x - 1, t.y - 3, t.w + 2, 4, 2),
    ctx.fill());
  for (let l = t.x; l < t.x + t.w - 1; l += 10) {
    const e = 14 + ((7 * l) % 5);
    ((ctx.fillStyle = "#7C3F8E"),
      ctx.beginPath(),
      ctx.moveTo(l, t.y),
      ctx.lineTo(l + 5, t.y - e),
      ctx.lineTo(l + 10, t.y),
      ctx.fill(),
      (ctx.fillStyle = "#B36AC4"),
      ctx.beginPath(),
      ctx.moveTo(l + 1.5, t.y),
      ctx.lineTo(l + 5, t.y - e),
      ctx.lineTo(l + 5, t.y),
      ctx.fill(),
      (ctx.fillStyle = "#F38DB5"),
      ctx.beginPath(),
      ctx.moveTo(l + 3, t.y - 0.55 * e),
      ctx.lineTo(l + 5, t.y - e),
      ctx.lineTo(l + 7, t.y - 0.55 * e),
      ctx.fill());
  }
}
function drawDrop(t, l) {
  if ("gone" === l.st) return;
  const e = "palace" === t.style,
    c = "shake" === l.st ? 1.4 * Math.sin(50 * T) : 0,
    o = l.y0 - 70;
  if (
    ((ctx.fillStyle = e ? "#8A4E2E" : "#7E5038"),
    rr(l.x - 8, o - 6, l.w + 16, 12, 4),
    ctx.fill(),
    (ctx.fillStyle = e ? "#E8B04A" : "#C8A26E"),
    circ(l.x + 6, o, 3.2),
    circ(l.x + l.w - 6, o, 3.2),
    "fall" !== l.st)
  ) {
    ((ctx.strokeStyle = e ? "#D9A54E" : "#C8A26E"),
      (ctx.lineWidth = 2.4),
      ctx.beginPath(),
      ctx.moveTo(l.x + 6, o + 2),
      ctx.lineTo(l.x + 6 + c, l.y),
      ctx.moveTo(l.x + l.w - 6, o + 2),
      ctx.lineTo(l.x + l.w - 6 + c, l.y),
      ctx.stroke(),
      (ctx.strokeStyle = e ? "#B98A3A" : "#A9845A"),
      (ctx.lineWidth = 1));
    for (let t = o + 8; t < l.y - 4; t += 7)
      (ctx.beginPath(),
        ctx.moveTo(l.x + 4, t),
        ctx.lineTo(l.x + 8, t + 3),
        ctx.moveTo(l.x + l.w - 8, t),
        ctx.lineTo(l.x + l.w - 4, t + 3),
        ctx.stroke());
  }
  const i = l.x + c;
  ((ctx.fillStyle = "#6E4434"),
    rr(i, l.y + 2, l.w, 14, 6),
    ctx.fill(),
    (ctx.fillStyle = "#9A6648"),
    rr(i, l.y, l.w, 11, 5),
    ctx.fill(),
    (ctx.fillStyle = e ? "#E8B04A" : "#C8A26E"),
    circ(i + 6, l.y + 6, 2.2),
    circ(i + l.w - 6, l.y + 6, 2.2),
    (ctx.strokeStyle = "#F2DFC8"),
    (ctx.lineWidth = 1.8),
    (ctx.lineCap = "round"));
  const a = i + l.w / 2;
  for (const t of [0, 4])
    (ctx.beginPath(),
      ctx.moveTo(a - 4, l.y + 2 + t),
      ctx.lineTo(a, l.y + 5 + t),
      ctx.lineTo(a + 4, l.y + 2 + t),
      ctx.stroke());
}
function drawShroomP(t) {
  const l = t.sq,
    e = t.x,
    c = t.y;
  ((ctx.fillStyle = "#EDE3FA"),
    rr(e - 4, c - 10 + 3 * l, 8, 10 - 3 * l, 3),
    ctx.fill(),
    (ctx.fillStyle = "#A877E6"),
    ctx.beginPath(),
    ctx.ellipse(e, c - 10 + 4 * l, 16 + 3 * l, 11 - 4 * l, 0, Math.PI, 0),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#C9A6F3"),
    ctx.beginPath(),
    ctx.ellipse(e - 4, c - 13 + 4 * l, 8, 5 - 2 * l, 0, Math.PI, 0),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#FBF6FF"),
    circ(e - 8, c - 14 + 3 * l, 2.2),
    circ(e + 5, c - 17 + 3 * l, 2.6),
    circ(e + 11, c - 12 + 3 * l, 1.6));
}
function wallLantern(t, l, e, c) {
  ((ctx.fillStyle = "#6E4434"),
    rr(t - 3, l - 34, 6, 64, 2),
    ctx.fill(),
    rr(e > 0 ? t : t - 30, l - 34, 30, 5, 2),
    ctx.fill(),
    (ctx.strokeStyle = "#6E4434"),
    (ctx.lineWidth = 2),
    ctx.beginPath(),
    ctx.moveTo(t, l - 14),
    ctx.lineTo(t + 20 * e, l - 31),
    ctx.stroke());
  const o = t + 24 * e;
  ((ctx.strokeStyle = "#4E3A30"),
    (ctx.lineWidth = 1.2),
    ctx.beginPath(),
    ctx.moveTo(o, l - 30),
    ctx.lineTo(o, l - 22),
    ctx.stroke(),
    (ctx.fillStyle = c || "rgba(255,214,120,.22)"),
    circ(o, l - 8, 22 + 1.5 * Math.sin(3 * T + t)),
    (ctx.fillStyle = "#4E3A30"),
    rr(o - 8, l - 23, 16, 4, 2),
    ctx.fill(),
    rr(o - 7, l + 5, 14, 4, 2),
    ctx.fill(),
    (ctx.fillStyle = "#FFD866"),
    rr(o - 6, l - 19, 12, 24, 3),
    ctx.fill(),
    (ctx.fillStyle = "#FFF2B8"),
    rr(o - 3, l - 15, 6, 14, 2),
    ctx.fill(),
    (ctx.fillStyle = "#4E3A30"),
    rr(o - 0.8, l - 19, 1.6, 24, 0.8),
    ctx.fill());
}
function drawRareChest(t, l, e, c) {
  const o = 0.5 + 0.5 * Math.sin(2.4 * T);
  (ctx.save(),
    (ctx.globalAlpha = (e ? 0.35 : 0.5 + 0.2 * o) * (null == c ? 1 : Math.max(0.4, c))),
    (ctx.fillStyle = "#FFE9A0"));
  for (let e = 0; e < 11; e++) {
    const c = -Math.PI / 2 + 0.26 * (e - 5) + 0.04 * Math.sin(0.8 * T);
    (ctx.beginPath(),
      ctx.moveTo(t, l - 26),
      ctx.lineTo(t + 95 * Math.cos(c - 0.05), l - 26 + 95 * Math.sin(c - 0.05)),
      ctx.lineTo(t + 95 * Math.cos(c + 0.05), l - 26 + 95 * Math.sin(c + 0.05)),
      ctx.fill());
  }
  if (
    ((ctx.globalAlpha = 0.35),
    circ(t, l - 24, 40 + 4 * o),
    ctx.restore(),
    (ctx.fillStyle = "#6E4028"),
    rr(t - 28, l - 30, 56, 30, 5),
    ctx.fill(),
    (ctx.fillStyle = "#8E5A38"),
    rr(t - 25, l - 27, 50, 24, 4),
    ctx.fill(),
    (ctx.fillStyle = "#F2C14E"),
    rr(t - 28, l - 30, 56, 5, 2),
    ctx.fill(),
    rr(t - 28, l - 5, 56, 5, 2),
    ctx.fill(),
    rr(t - 28, l - 30, 7, 30, 2),
    ctx.fill(),
    rr(t + 21, l - 30, 7, 30, 2),
    ctx.fill(),
    (ctx.fillStyle = "#E0A93A"),
    rr(t - 12, l - 27, 24, 22, 4),
    ctx.fill(),
    (ctx.fillStyle = "#F7D46A"),
    ctx.beginPath(),
    ctx.moveTo(t, l - 26),
    ctx.lineTo(t + 9, l - 16),
    ctx.lineTo(t, l - 6),
    ctx.lineTo(t - 9, l - 16),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#8E4FD6"),
    ctx.beginPath(),
    ctx.moveTo(t, l - 23),
    ctx.lineTo(t + 6, l - 16),
    ctx.lineTo(t, l - 9),
    ctx.lineTo(t - 6, l - 16),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#C9A0F7"),
    ctx.beginPath(),
    ctx.moveTo(t, l - 23),
    ctx.lineTo(t - 6, l - 16),
    ctx.lineTo(t, l - 16),
    ctx.closePath(),
    ctx.fill(),
    (ctx.strokeStyle = "#F2C14E"),
    (ctx.lineWidth = 2),
    ctx.beginPath(),
    ctx.moveTo(t - 20, l - 10),
    ctx.quadraticCurveTo(t - 16, l - 20, t - 12, l - 12),
    ctx.moveTo(t + 20, l - 10),
    ctx.quadraticCurveTo(t + 16, l - 20, t + 12, l - 12),
    ctx.stroke(),
    e)
  ) {
    ctx.fillStyle = "#F7C844";
    for (let e = 0; e < 6; e++) circ(t - 15 + 6 * e, l - 31, 4);
    ((ctx.fillStyle = "#A96E44"),
      ctx.beginPath(),
      ctx.moveTo(t - 28, l - 30),
      ctx.lineTo(t + 28, l - 30),
      ctx.lineTo(t + 24, l - 54),
      ctx.lineTo(t - 24, l - 54),
      ctx.closePath(),
      ctx.fill(),
      (ctx.fillStyle = "#F2C14E"),
      rr(t - 24, l - 56, 48, 5, 2),
      ctx.fill());
  } else
    ((ctx.fillStyle = "#8E5A38"),
      ctx.beginPath(),
      ctx.moveTo(t - 29, l - 30),
      ctx.quadraticCurveTo(t - 28, l - 50, t, l - 50),
      ctx.quadraticCurveTo(t + 28, l - 50, t + 29, l - 30),
      ctx.closePath(),
      ctx.fill(),
      (ctx.fillStyle = "#F2C14E"),
      rr(t - 29, l - 33, 58, 5, 2),
      ctx.fill(),
      (ctx.fillStyle = "#E8B04A"),
      ctx.beginPath(),
      ctx.moveTo(t - 16, l - 36),
      ctx.quadraticCurveTo(t - 10, l - 50, t + 2, l - 44),
      ctx.quadraticCurveTo(t + 10, l - 40, t + 16, l - 48),
      ctx.lineTo(t + 20, l - 42),
      ctx.quadraticCurveTo(t + 10, l - 34, t, l - 38),
      ctx.quadraticCurveTo(t - 8, l - 42, t - 12, l - 34),
      ctx.closePath(),
      ctx.fill(),
      (ctx.fillStyle = "#F7D46A"),
      circ(t + 17, l - 47, 4),
      (ctx.fillStyle = "#6E4028"),
      circ(t + 18, l - 48, 1),
      (ctx.strokeStyle = "#F7D46A"),
      (ctx.lineWidth = 1.2),
      ctx.beginPath(),
      ctx.moveTo(t + 20, l - 46),
      ctx.quadraticCurveTo(t + 27, l - 48, t + 26, l - 54),
      ctx.stroke(),
      (ctx.fillStyle = "rgba(255,246,200,.95)"),
      circ(t - 34 + 3 * Math.sin(3 * T), l - 52, 1.8),
      circ(t + 33, l - 60 + 3 * Math.sin(2.4 * T), 1.6),
      circ(t - 8, l - 66 + 2 * Math.sin(2 * T), 1.3));
}
