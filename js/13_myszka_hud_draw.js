// 13_myszka_hud_draw.js — rysowanie myszki, pierwszy plan, HUD, ekran tytułowy, główna funkcja draw()
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
function drawMouse() {
  const t = skinObj(),
    l = P.x + P.w / 2,
    e = P.y + P.h,
    c = Math.abs(P.vx) > 12,
    o = menuOpen && "start" === menuMode && P.onG,
    i = won ? Math.abs(Math.sin(7 * T)) : 0;
  won && (P.face = Math.sin(3.5 * T) > 0 ? 1 : -1);
  const a = won ? 0.8 : P.joy > 0 ? Math.sin((P.joy / 0.45) * Math.PI) : 0;
  (ctx.save(),
    ctx.translate(l, e - 7 * i),
    ctx.rotate(0.18 * a * P.face),
    ctx.scale(0.34 * P.face * (1 + 0.18 * P.sq), 0.34 * (1 - 0.18 * P.sq)),
    ctx.translate(-106, -134));
  const r = P.runPh,
    x = P.onG && c ? 6 * -Math.abs(Math.sin(r)) : 0,
    n = 4 * Math.sin(6 * T) + (c ? 6 * Math.sin(r) : 0);
  if (
    ((ctx.strokeStyle = t.tail),
    (ctx.lineWidth = 7),
    (ctx.lineCap = "round"),
    ctx.beginPath(),
    ctx.moveTo(66, 118 + x),
    ctx.quadraticCurveTo(34, 130 + n, 30, 108 + 0.5 * n),
    ctx.quadraticCurveTo(28, 94, 42, 90 + n),
    ctx.stroke(),
    (ctx.fillStyle = t.feet),
    P.onG)
  ) {
    const t = c ? 10 * Math.sin(r) : 0;
    (ell(88 + t, 135, 11, 6), ell(124 - t, 135, 11, 6));
  } else (ell(80, 133, 11, 6, -0.4), ell(130, 137, 11, 6, 0.3));
  ctx.translate(0, x + (P.climb ? 3 * Math.sin(P.runPh) : 0));
  const s = (P.onG ? 0 : Math.max(-6, Math.min(6, 0.012 * P.vy))) - 9 * a;
  if (
    ((ctx.fillStyle = t.ear),
    circ(126, 70 + s, 19),
    (ctx.fillStyle = t.inner),
    circ(126, 70 + s, 12),
    (ctx.fillStyle = t.body),
    circ(98, 64 + s, 24),
    (ctx.fillStyle = t.inner),
    circ(98, 64 + s, 15),
    (ctx.fillStyle = t.body),
    ctx.fill(BODY),
    skinOverlay(t),
    (ctx.fillStyle = t.eye || C.ink),
    o
      ? ((ctx.strokeStyle = C.ink),
        (ctx.lineWidth = 3),
        ctx.beginPath(),
        ctx.arc(134, 103, 5, 0.2, Math.PI - 0.2),
        ctx.stroke())
      : T % 3.4 < 0.12 || a > 0.3
        ? (rr(129, 103, 11, 3, 1.5), ctx.fill())
        : (circ(134, 104, 5.5), (ctx.fillStyle = "#fff"), circ(135.8, 102.2, 1.8)),
    (ctx.fillStyle = "#F7C6CF"),
    circ(128, 117, 4.5),
    (ctx.fillStyle = "#E8798F"),
    circ(151, 113, 5),
    wearing)
  ) {
    ctx.save();
    const t = hatPos(wearing);
    (ctx.translate(t[0], t[1] + 0.5 * s), hatShape(wearing), ctx.restore());
  }
  if (
    (ctx.restore(),
    won && P.dead <= 0 && drawCheese(l, e - 7 * i - 38, 1),
    up("shield") &&
      P.shield &&
      !room &&
      ((ctx.strokeStyle = `rgba(159,227,247,${0.45 + 0.2 * Math.sin(4 * T)})`),
      (ctx.lineWidth = 1.6),
      ctx.beginPath(),
      ctx.ellipse(l, e - 13, 19, 17, 0, 0, 6.283),
      ctx.stroke()),
    P.inv > 0 && Math.sin(30 * T) > 0 && ((ctx.fillStyle = "rgba(159,227,247,.35)"), circ(l, e - 12, 18)),
    P.glide &&
      (ctx.save(),
      ctx.translate(l, e - 30),
      ctx.rotate(0.1 * Math.sin(6 * T)),
      (ctx.strokeStyle = "#5FAA4B"),
      (ctx.lineWidth = 1.4),
      ctx.beginPath(),
      ctx.moveTo(0, 8),
      ctx.lineTo(0, -6),
      ctx.stroke(),
      (ctx.fillStyle = "#8ED36B"),
      ctx.beginPath(),
      ctx.moveTo(-16, -4),
      ctx.quadraticCurveTo(0, -18, 16, -4),
      ctx.quadraticCurveTo(0, -9, -16, -4),
      ctx.fill(),
      ctx.restore()),
    o)
  ) {
    ((ctx.fillStyle = "rgba(255,255,255,.9)"), (ctx.font = "700 11px Roboto,Helvetica,Arial,sans-serif"));
    for (let t = 0; t < 3; t++) {
      const c = (0.6 * T + t / 3) % 1;
      ((ctx.globalAlpha = 1 - c), ctx.fillText("z", l + 8 + 14 * c + 2 * t, e - 26 - 26 * c));
    }
    ctx.globalAlpha = 1;
  }
}
function drawFG() {
  for (const t of fgL) {
    const l = t.y - 1.18 * camY;
    if (l < -180 || l > VH + 180) continue;
    const e = "L" === t.side,
      c = e ? OX - 14 : OX + W + 14,
      o = e ? 1 : -1;
    1 !== BI
      ? (bush(c, l, 1.5 * t.s, e ? -0.1 : Math.PI + 0.1, [C.lw3, C.lw4], 6),
        t.r < 0.45 &&
          (wisteria(c + 10 * o, l + 6, 40 * t.s, "#8D78C9", "#A28FD8"),
          wisteria(c + 20 * o, l + 4, 28 * t.s, "#A28FD8", "#8D78C9")))
      : (sakCanopy(c, l, 1.5 * t.s, ["#C77AA6", "#D58DB4", "#B86A98"]),
        t.r < 0.4 && paperL(c + 22 * o, l + 40, 1));
  }
}
function drawAmb() {
  for (const t of amb) {
    ((t.y += t.v * ("fly" === t.k ? 6 : 18) * dt0), (t.x += 0.3 * Math.sin(0.8 * T + t.ph)));
    const l = ((((t.y - 0.9 * camY) % (VH + 40)) + VH + 40) % (VH + 40)) - 20,
      e = (((t.x % (VW + 20)) + VW + 20) % (VW + 20)) - 10;
    if (1 === BI && "fly" !== t.k)
      ((ctx.fillStyle = "leaf" === t.k ? "#F9C6DA" : "#FBE0EC"), ell(e, l, 3, 1.8, 1.6 * T + t.ph));
    else if ("leaf" === t.k) leaf(e, l, 7, 2.6, 1.5 * T + t.ph, "#7FC48A");
    else if ("petal" === t.k) ((ctx.fillStyle = "#E7DBFF"), ell(e, l, 2.4, 1.5, T + t.ph));
    else {
      const c = 0.4 + 0.4 * Math.sin(3 * T + t.ph);
      ((ctx.fillStyle = `rgba(255,240,170,${0.25 * c})`),
        circ(e, l, 6),
        (ctx.fillStyle = `rgba(255,246,200,${c})`),
        circ(e, l, 1.6));
    }
  }
}
function drawCompass() {
  let t = null,
    l = 1e9;
  for (const e of doors) {
    if (chestsOpen.includes(e.id) || "shop" === e.kind) continue;
    const c = "C" === e.side ? e.x : "L" === e.side ? 10 : 350,
      o = Math.hypot(c - (P.x + P.w / 2), e.y - (P.y + P.h));
    o < l && ((l = o), (t = { x: c, y: e.y - 14 }));
  }
  if (!t || l > 750 || l < 40) return;
  const e = OX + P.x + P.w / 2,
    c = P.y + P.h / 2 - camY,
    o = Math.atan2(t.y - (P.y + P.h / 2), t.x - (P.x + P.w / 2));
  (ctx.save(),
    ctx.translate(e + 32 * Math.cos(o), c + 32 * Math.sin(o)),
    ctx.rotate(o),
    (ctx.fillStyle = "rgba(247,200,68,.95)"),
    ctx.beginPath(),
    ctx.moveTo(9, 0),
    ctx.lineTo(-5, -6),
    ctx.lineTo(-2, 0),
    ctx.lineTo(-5, 6),
    ctx.closePath(),
    ctx.fill(),
    ctx.restore());
}
function hud() {
  if (menuOpen) return;
  !up("comp") || room || won || drawCompass();
  const t = cheeses.filter((t) => t.got).length,
    l = crystals.filter((t) => t.got).length;
  ((ctx.fillStyle = "rgba(255,253,248,.88)"),
    rr(10, 10, 92, 30, 15),
    ctx.fill(),
    rr(108, 10, 70, 30, 15),
    ctx.fill(),
    drawCheese(29, 25, 0.9),
    drawCrystalShape(126, 26, 0.7),
    (ctx.fillStyle = C.ink),
    (ctx.font = "700 14px Roboto,Helvetica,Arial,sans-serif"),
    (ctx.textBaseline = "middle"),
    ctx.fillText(`${t}/${cheeses.length}`, 44, 26),
    ctx.fillText(`${l}/3`, 140, 26));
  const e = Math.max(0, Math.min(1, (2600 - P.y) / 2390)),
    c = 150;
  if (
    ((ctx.fillStyle = "rgba(255,253,248,.45)"),
    rr(12, 48, c, 6, 3),
    ctx.fill(),
    (ctx.fillStyle = "rgba(255,253,248,.95)"),
    rr(12, 48, Math.max(6, c * e), 6, 3),
    ctx.fill(),
    mist.on)
  ) {
    const t = Math.max(0, Math.min(1, (2600 - mist.y) / 2390));
    ((ctx.fillStyle = "#C9B6F2"), rr(12, 56, Math.max(4, c * t), 3, 1.5), ctx.fill());
  }
  if (
    ((ctx.fillStyle = "#F4F0E8"),
    circ(12 + c * e, 51, 5),
    (ctx.fillStyle = "#F2B3C0"),
    circ(12 + c * e - 2, 47, 2.4),
    drawCheese(174, 50, 0.6),
    mist.on &&
      !won &&
      P.dead <= 0 &&
      mist.y - (P.y + P.h) < 120 &&
      ((ctx.globalAlpha = 0.6 + 0.4 * Math.sin(8 * T)),
      (ctx.textAlign = "center"),
      (ctx.fillStyle = "rgba(107,90,142,.85)"),
      rr(VW / 2 - 72, 70, 144, 24, 12),
      ctx.fill(),
      (ctx.fillStyle = "#fff"),
      (ctx.font = "700 12px Roboto,Helvetica,Arial,sans-serif"),
      ctx.fillText(BD.mistTxt, VW / 2, 82),
      (ctx.textAlign = "left"),
      (ctx.globalAlpha = 1)),
    drawVendorHint(),
    drawChalHud(),
    drawTouchPad(),
    drawActUI(),
    T - tipT < 3.2 && !won)
  ) {
    ((ctx.globalAlpha = Math.min(1, 2 * (3.2 - (T - tipT)), 4 * (T - tipT))),
      (ctx.textAlign = "center"),
      (ctx.font = "700 13px Roboto,Helvetica,Arial,sans-serif"));
    const t = ctx.measureText(tipTxt).width + 32;
    ((ctx.fillStyle = "rgba(255,253,248,.95)"),
      rr(VW / 2 - t / 2, 96, t, 30, 15),
      ctx.fill(),
      (ctx.fillStyle = "#4B3F78"),
      ctx.fillText(tipTxt, VW / 2, 111),
      (ctx.textAlign = "left"),
      (ctx.globalAlpha = 1));
  }
  if (T - playT < 8) {
    ((ctx.globalAlpha = Math.min(1, (8 - (T - playT)) / 1.5)), (ctx.textAlign = "center"));
    const t = isTouch ? VH - 112 : VH - 50;
    ((ctx.fillStyle = "rgba(46,47,85,.75)"),
      rr(VW / 2 - 170, t - 14, 340, 28, 14),
      ctx.fill(),
      (ctx.fillStyle = "#fff"),
      (ctx.font = "600 12px Roboto,Helvetica,Arial,sans-serif"),
      ctx.fillText(
        isTouch
          ? "Lewa strona – kierunek · prawa – skok" + (mistEnabled ? " · uciekaj przed " + BD.hz + "!" : "")
          : "← → kierunek · Spacja skok · w górę!" + (mistEnabled ? " Uciekaj przed " + BD.hz + "!" : ""),
        VW / 2,
        t,
      ),
      (ctx.textAlign = "left"),
      (ctx.globalAlpha = 1));
  }
}
function drawTitle() {
  const t = VW / 2,
    l = 0.2 * VH;
  ((ctx.textAlign = "center"),
    (ctx.textBaseline = "middle"),
    (ctx.fillStyle = "rgba(67,63,122,.82)"),
    rr(t - 130, l - 50, 260, 112, 26),
    ctx.fill(),
    (ctx.fillStyle = "#FFFDF8"),
    (ctx.font = "800 42px Roboto,Helvetica,Arial,sans-serif"),
    ctx.fillText("Fasolka", t, l - 8),
    (ctx.fillStyle = "#D9CCFA"),
    (ctx.font = "600 15px Roboto,Helvetica,Arial,sans-serif"),
    ctx.fillText("Lawendowa wieża", t, l + 30));
  for (let e = 0; e < 2; e++)
    (ctx.save(),
      ctx.translate(t + (e ? 100 : -100), l - 40),
      ctx.scale(0.7, 0.7),
      flower(0, 0, 6, e ? "#F7C6CF" : "#FFFFFF"),
      ctx.restore());
  let e = null;
  try {
    e = localStorage.getItem("fasolka_best" + SK);
  } catch (t) {}
  ((ctx.fillStyle = "rgba(255,253,248,.88)"),
    rr(t - 110, l + 74, 220, 30, 15),
    ctx.fill(),
    (ctx.fillStyle = C.ink),
    (ctx.font = "600 13px Roboto,Helvetica,Arial,sans-serif"),
    ctx.fillText(`Czapeczki: ${owned.length}/3` + (e ? `  ·  Rekord: ${e} s` : ""), t, l + 89),
    (ctx.globalAlpha = 0.8 + 0.2 * Math.sin(3 * T)),
    (ctx.fillStyle = "rgba(67,63,122,.85)"),
    rr(t - 110, 0.5 * VH - 16, 220, 32, 16),
    ctx.fill(),
    (ctx.fillStyle = "#fff"),
    (ctx.font = "700 14px Roboto,Helvetica,Arial,sans-serif"),
    ctx.fillText(isTouch ? "Dotknij, aby zacząć" : "Naciśnij klawisz, aby zacząć", t, 0.5 * VH),
    (ctx.globalAlpha = 1),
    (ctx.textAlign = "left"));
}
let dt0 = 0;
const SL_SIDE = {
  heather: "#2A1E5A",
  pirate: "#272260",
  koi: "#D9BFE0",
  pagoda: "#D3BCE0",
  altarS: "#E2C9A6",
  altarL: "#C9A6E0",
};
function draw() {
  if (
    (ctx.setTransform(dpr, 0, 0, dpr, 0, 0),
    GX > 0 &&
      ((ctx.fillStyle = SL
        ? "shop4" === SL.style
          ? SL.inside
            ? "#4A3028"
            : "#C9C3F0"
          : SL_SIDE[SL.style] || BIOME.side
        : BIOME.side),
      ctx.fillRect(0, 0, innerWidth, innerHeight)),
    ctx.setTransform(S * dpr, 0, 0, S * dpr, GX * dpr, 0),
    ctx.save(),
    ctx.beginPath(),
    ctx.rect(0, 0, VW, VH),
    ctx.clip(),
    VEND)
  )
    return (drawVend(), void ctx.restore());
  if (2 === BI) return (drawTD(), void ctx.restore());
  if (SL) return (drawSL(), drawTrans(), void ctx.restore());
  (drawBG(),
    1 === BI && ((ctx.fillStyle = "rgba(96,64,72,.10)"), ctx.fillRect(0, 0, VW, VH)),
    ctx.save(),
    ctx.translate(OX, -camY));
  const t = camY - 60,
    l = camY + VH + 60,
    e = (e, c) => c > t - 80 && e < l + 80;
  for (const t of sideFalls) e(t.y, t.y + t.h) && sideFall(t);
  1 === BI ? drawSakSides2(t, l) : drawWalls(t, l);
  for (const t of niches) e(t.y - 40, t.y) && drawNiche(t);
  for (const t of doors) e(t.y - 100, t.y + 10) && ("cave" === t.kind ? drawPirateDoor(t) : drawDoor(t));
  (e(2520, 2680) && drawStart(),
    drawBadgerMap(),
    e(10, 230) &&
      (drawShrine(), 0 === BI ? drawGateSign(318, 90, "Piracka grota") : drawGateSign(327, 70, "Skarbiec")));
  for (const t of pfalls) e(t.y0, t.y1) && drawPFall(t);
  for (const t of wheels) e(t.cy - 80, t.cy + 80) && drawWheel(t);
  for (const t of ropes) e(t.y - 30, t.y + 30) && drawRope(t);
  for (const t of lifts) e(t.y - 110, t.y + 20) && drawLift(t);
  for (const t of blowers) e(t.y - t.h, t.y) && drawBlower(t);
  for (const t of plats)
    "beam" !== t.t &&
      "rope" !== t.t &&
      "lift" !== t.t &&
      "wheelp" !== t.t &&
      ("swing" === t.t
        ? e(t.y - 90, t.y + 20) && drawSwing(t)
        : t.petal
          ? e(t.y - 10, t.y + 400) && drawPetal(t)
          : e(t.y - 10, t.y + 90) && drawIsle(t));
  for (const t of hogs) e(t.b.y - 40, t.b.y + 10) && drawHog(t);
  for (const t of winds) e(t.y1, t.y0) && drawWind(t);
  for (const t of climbV) e(t.y0, t.y1) && drawClimbVine(t);
  for (const t of hatItems) e(t.y - 20, t.y + 20) && drawHatItem(t);
  for (const t of spikes) e(t.y - 20, t.y) && drawSpikes(t);
  for (const t of bouncers) e(t.y - 30, t.y) && drawBouncer(t);
  for (const t of crystals) e(t.y - 30, t.py) && drawCrystal(t);
  for (const t of cheeses)
    !t.got && e(t.y - 10, t.y + 10) && drawCheese(t.x, t.y + 2 * Math.sin(3 * T + 0.05 * t.x));
  for (const t of pends) e(t.ay - 70, t.y + 20) && drawPend(t);
  (drawButterflies(), drawMarker(), P.dead <= 0 && drawMouse());
  for (const t of parts)
    ((ctx.globalAlpha = Math.max(0, t.life / t.max)), (ctx.fillStyle = t.c), circ(t.x, t.y, t.r));
  ctx.globalAlpha = 1;
  for (const t of niches) e(t.y - 40, t.y) && drawCurtain(t);
  for (const t of hides) e(t.y - 40, t.y + 20) && drawHide(t);
  for (const t of doors) "cave" !== t.kind && "shop" !== t.kind && e(t.y - 60, t.y + 10) && drawDoorCover(t);
  (drawFtx(), drawMist(), ctx.restore(), drawAmb(), drawFG(), hud(), drawTrans(), ctx.restore());
}
function drawTrans() {
  if (!trans) return;
  const t = trans.t < 0.25 ? trans.t / 0.25 : 1 - (trans.t - 0.25) / 0.25;
  ((ctx.globalAlpha = Math.max(0, Math.min(1, t))),
    (ctx.fillStyle = BD.side),
    ctx.fillRect(0, 0, VW, VH),
    (ctx.globalAlpha = 1));
}
