// 16_akcje_skrzynie.js — przycisk akcji 'Otwórz' (getAct, doAct, drawActUI), wiewiórka, ikony, pad dotykowy, rysowanie skrzyń
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
const squirrel = { x: BI ? 236 : 258, y: 2600 };
let nearSq = !1,
  ACT = null;
function slNearChest(t) {
  return (
    !(null == t.chestX || t.chestOpen || !P.onG) &&
    (t.rare
      ? Math.abs(P.x + P.w / 2 - t.chestX) < 60
      : Math.abs(P.x + P.w / 2 - t.chestX) < 40 && Math.abs(P.y + P.h - t.chestY) < 10)
  );
}
function getAct() {
  if (menuOpen || popupOpen || trans || (won && !SL)) return null;
  if (3 === BI) return glAct();
  if (5 === BI) return null; // Kosmiczna orbita nie ma przycisku akcji
  if (SL && "shop4" === SL.style) {
    const t = shopNear4(SL);
    return "in" === t
      ? { k: "sin", t: "Wejdź do domku" }
      : "sq" === t
        ? { k: "shop", t: "Wymiana z wiewiórką" }
        : null;
  }
  return SL
    ? SL.dead <= 0 && slNearChest(SL)
      ? { k: "chest", t: SL.rare ? "Otwórz rzadką skrzynię" : "Otwórz skrzynię" }
      : null
    : room
      ? null
      : nearVendor()
        ? { k: "vendor", t: "Handluj z borsukiem" }
        : nearSq
          ? { k: "shop", t: "Wymiana z wiewiórką" }
          : null;
}
function doAct() {
  const t = getAct();
  if (!t) return !1;
  if ("glshop" === t.k) glShopBuy(t.o);
  else if ("glvend" === t.k) glVendOpen(t.p); // borsuk na polanie w grzybach (57)
  else if ("chest" === t.k) slOpenChest();
  else if ("vendor" === t.k) openVendor();
  else if ("shop" === t.k) openShop();
  else if ("sin" === t.k && "shop4" === SL.style) {
    const t = SL;
    (slGo(() => {
      ((t.inside = !0),
        (t.fade = 1),
        (t.armed = !1),
        (P.x = 56),
        (P.y = 207 - P.h),
        (P.vx = 0),
        slCam(t, 1, !0));
    }),
      tip("shopsq", "Wiewiórka stoi za ladą – podejdź i pohandluj!"));
  } else
    "sin" === t.k
      ? ((SL.inside = !0), sfx("crystal"), tip("shopsq", "Wiewiórka stoi za ladą – podejdź i pohandluj!"))
      : "sout" === t.k && (SL.inside = !1);
  return !0;
}
let ACTK = null,
  ACTT = 0;
const ACT_ARM = 0.45;
function actArmed() {
  return !!ACT && T - ACTT >= ACT_ARM;
}
function actPos() {
  // w grzybach przycisk stoi wyżej i ma większe pole dotyku, żeby nie trafiać w skok (▲ na VH-54)
  return 3 === BI ? { x: 0.75 * VW, y: VH - 205, r: 32, hit: 24 } : { x: 0.75 * VW, y: VH - 136, r: 30, hit: 6 };
}
function drawActUI() {
  if (((ACT = getAct()), !ACT)) return void (ACTK = null);
  const ak = ACT.k + "|" + ACT.t;
  ak !== ACTK && ((ACTK = ak), (ACTT = T));
  const ap = Math.min(1, (T - ACTT) / ACT_ARM),
    t = 0.5 + 0.5 * Math.sin(4 * T);
  (ctx.save(), (ctx.globalAlpha = 0.35 + 0.65 * ap));
  {
    const l0 = actPos(),
      l = { x: l0.x, y: l0.y, r: l0.r * (0.6 + 0.4 * (1 - Math.pow(1 - ap, 3))) };
    ((ctx.fillStyle = `rgba(255,226,120,${0.25 + 0.15 * t})`),
      circ(l.x, l.y, l.r + 6),
      (ctx.fillStyle = "#F7C844"),
      circ(l.x, l.y, l.r),
      (ctx.fillStyle = "#FFE58A"),
      circ(l.x - 6, l.y - 7, 0.45 * l.r),
      "glshop" === ACT.k
        ? ((ctx.font = "22px Roboto,Arial,sans-serif"), (ctx.textAlign = "center"), (ctx.textBaseline = "middle"), (ctx.fillStyle = "#3E3A56"), ctx.fillText(ACT.ico, l.x, l.y + 1))
        : "shop" === ACT.k
        ? drawAcornIco(l.x, l.y)
        : "vendor" === ACT.k
          ? ((ctx.fillStyle = "#3E3A56"),
            ctx.beginPath(),
            ctx.ellipse(l.x, l.y + 6, 14, 3.5, 0, 0, 7),
            ctx.fill(),
            rr(l.x - 8, l.y - 8, 16, 13, 4),
            ctx.fill(),
            (ctx.fillStyle = "#8E3A5E"),
            rr(l.x - 8, l.y, 16, 3, 1),
            ctx.fill())
          : "sin" === ACT.k || "sout" === ACT.k
            ? drawDoorIco(l.x, l.y + 2, "sout" === ACT.k)
            : drawChestIco(l.x, l.y + 2),
      (ctx.font = "800 10px Roboto,Arial,sans-serif"),
      (ctx.textAlign = "center"),
      (ctx.textBaseline = "middle"));
    const e = ctx.measureText(ACT.t).width + 16;
    ((ctx.fillStyle = "rgba(75,63,120,.9)"),
      rr(l.x - e / 2, l.y - l.r - 26, e, 18, 9),
      ctx.fill(),
      (ctx.fillStyle = "#fff"),
      ctx.fillText(ACT.t, l.x, l.y - l.r - 17),
      isTouch ||
        ((ctx.fillStyle = "#4B3F78"),
        rr(l.x + l.r - 12, l.y + l.r - 14, 18, 18, 5),
        ctx.fill(),
        (ctx.fillStyle = "#F7C844"),
        (ctx.font = "800 11px Roboto,Arial,sans-serif"),
        ctx.fillText("E", l.x + l.r - 3, l.y + l.r - 4)),
      (ctx.textAlign = "left"));
  }
  ctx.restore();
}
function drawChestIco(t, l) {
  ((ctx.fillStyle = "#8A5534"),
    rr(t - 12, l - 4, 24, 12, 2),
    ctx.fill(),
    (ctx.fillStyle = "#A0663E"),
    ctx.beginPath(),
    ctx.moveTo(t - 12, l - 4),
    ctx.quadraticCurveTo(t - 12, l - 14, t, l - 14),
    ctx.quadraticCurveTo(t + 12, l - 14, t + 12, l - 4),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#5E3A24"),
    ctx.fillRect(t - 12, l - 5, 24, 2.4),
    (ctx.fillStyle = "#FFF2B8"),
    rr(t - 3, l - 7, 6, 7, 1.5),
    ctx.fill());
}
function drawDoorIco(t, l, e) {
  ((ctx.fillStyle = "#6E4434"),
    archPath(t, l + 10, 10, 12),
    ctx.fill(),
    (ctx.fillStyle = "#A86C40"),
    archPath(t, l + 9, 8, 11),
    ctx.fill(),
    (ctx.fillStyle = "#E8B04A"),
    circ(t + 4, l + 2, 1.6),
    (ctx.strokeStyle = "#4B3F78"),
    (ctx.lineWidth = 2.4),
    (ctx.lineCap = "round"));
  const c = e ? 1 : -1;
  (ctx.beginPath(),
    ctx.moveTo(t + 16 * c, l - 2),
    ctx.lineTo(t + 9 * c, l - 2),
    ctx.moveTo(t + 12 * c, l - 5),
    ctx.lineTo(t + 9 * c, l - 2),
    ctx.lineTo(t + 12 * c, l + 1),
    ctx.stroke());
}
function drawAcornIco(t, l) {
  ((ctx.fillStyle = "#A9714F"),
    ell(t, l + 3, 8, 9),
    (ctx.fillStyle = "#6E4434"),
    ctx.beginPath(),
    ctx.ellipse(t, l - 3, 10, 6, 0, Math.PI, 0),
    ctx.closePath(),
    ctx.fill(),
    rr(t - 1.5, l - 12, 3, 5, 1),
    ctx.fill());
}
function drawTouchPad() {
  if (!isTouch || menuOpen) return;
  const t = [
    [0.125 * VW, "◀", TK.left],
    [0.375 * VW, "▶", TK.right],
    [0.75 * VW, "▲", TK.jump],
  ];
  ((ctx.textAlign = "center"),
    (ctx.textBaseline = "middle"),
    (ctx.font = "700 20px Roboto,Helvetica,Arial,sans-serif"));
  for (const [l, e, c] of t)
    ((ctx.fillStyle = `rgba(255,255,255,${c ? 0.38 : 0.16})`),
      circ(l, VH - 54, 28),
      (ctx.fillStyle = `rgba(255,255,255,${c ? 0.95 : 0.6})`),
      ctx.fillText(e, l, VH - 53));
  ctx.textAlign = "left";
}
function wrapLines(t, l) {
  const e = t.split(" "),
    c = [];
  let o = "";
  for (const t of e) {
    const e = o ? o + " " + t : t;
    ctx.measureText(e).width > l && o ? (c.push(o), (o = t)) : (o = e);
  }
  return (o && c.push(o), c);
}
function drawTipOnly() {
  if (T - tipT < 4 && !won) {
    ((ctx.globalAlpha = Math.min(1, 2 * (4 - (T - tipT)), 4 * (T - tipT))),
      (ctx.textAlign = "center"),
      (ctx.textBaseline = "middle"),
      (ctx.font = "700 13px Roboto,Helvetica,Arial,sans-serif"));
    const t = wrapLines(tipTxt, Math.min(300, VW - 60)),
      l = Math.max(...t.map((t) => ctx.measureText(t).width)) + 32,
      e = 17 * t.length + 13;
    ((ctx.fillStyle = "rgba(255,253,248,.95)"),
      rr(VW / 2 - l / 2, 96, l, e, 15),
      ctx.fill(),
      (ctx.fillStyle = "#4B3F78"),
      t.forEach((t, l) => ctx.fillText(t, VW / 2, 111 + 17 * l)),
      (ctx.textAlign = "left"),
      (ctx.globalAlpha = 1));
  }
}
function chestBand(t, l, e) {
  ((ctx.fillStyle = "#B57A22"),
    rr(t - 0.6, l, 7.2, e - l, 1.6),
    ctx.fill(),
    (ctx.fillStyle = "#F2C14E"),
    rr(t + 0.4, l, 5.2, e - l, 1.4),
    ctx.fill(),
    (ctx.fillStyle = "#FFE49A"),
    rr(t + 0.8, l, 1.6, e - l, 0.8),
    ctx.fill(),
    (ctx.fillStyle = "#8A5A1A"),
    circ(t + 3, l + 4, 1.1),
    circ(t + 3, e - 4, 1.1));
}
function drawChest(t, l, e, c) {
  ((c = null == c ? 1 : c), ctx.save(), ctx.translate(t, l), ctx.scale(1.18, 1.18));
  const o = 0.5 + 0.5 * Math.sin(2.2 * T);
  if (e) {
    (ctx.save(), (ctx.globalAlpha = 0.55 * c), (ctx.fillStyle = "#FFEBA6"));
    for (let t = 0; t < 9; t++) {
      const l = -Math.PI / 2 + 0.22 * (t - 4) + 0.03 * Math.sin(1.6 * T);
      (ctx.beginPath(),
        ctx.moveTo(0, -30),
        ctx.lineTo(72 * Math.cos(l - 0.05), 72 * Math.sin(l - 0.05) - 30),
        ctx.lineTo(72 * Math.cos(l + 0.05), 72 * Math.sin(l + 0.05) - 30),
        ctx.fill());
    }
    ctx.restore();
  } else ((ctx.fillStyle = `rgba(255,222,130,${0.16 + 0.1 * o})`), ell(0, -22, 42, 28));
  ((ctx.fillStyle = "rgba(60,30,40,.18)"),
    ell(0, 1, 30, 4),
    (ctx.fillStyle = "#6E3A1E"),
    rr(-27, -28, 54, 28, 4),
    ctx.fill());
  const i = [
    ["#A5653A", "#B97A48"],
    ["#94572F", "#A96A3C"],
    ["#A5653A", "#B97A48"],
  ];
  for (let t = 0; t < 3; t++) {
    const l = 8.4 * t - 26;
    ((ctx.fillStyle = i[t][0]),
      rr(-25, l, 50, 7.6, 1.6),
      ctx.fill(),
      (ctx.fillStyle = i[t][1]),
      rr(-25, l, 50, 2, 1),
      ctx.fill());
  }
  ((ctx.strokeStyle = "rgba(90,46,22,.55)"), (ctx.lineWidth = 0.9));
  for (const [t, l] of [
    [-14, -22],
    [8, -14],
    [-4, -5],
    [17, -20],
    [-19, -8],
  ])
    (ctx.beginPath(), ctx.moveTo(t, l), ctx.lineTo(t + 5, l), ctx.stroke());
  (chestBand(-21, -28, 0),
    chestBand(15, -28, 0),
    (ctx.fillStyle = "#B57A22"),
    rr(-29, -4, 58, 5, 2),
    ctx.fill(),
    (ctx.fillStyle = "#F2C14E"),
    rr(-29, -4, 58, 3, 1.5),
    ctx.fill());
  for (const t of [-1, 1])
    ((ctx.fillStyle = "#F2C14E"),
      ctx.beginPath(),
      ctx.moveTo(29 * t, -1),
      ctx.lineTo(29 * t, -11),
      ctx.lineTo(24 * t, -1),
      ctx.closePath(),
      ctx.fill(),
      (ctx.fillStyle = "#8A5A1A"),
      circ(26.5 * t, -4, 1));
  if (e) {
    ((ctx.fillStyle = "#3A1E12"), rr(-25, -33, 50, 8, 3), ctx.fill(), (ctx.fillStyle = "#F7C844"));
    for (let t = 0; t < 7; t++) circ(6 * t - 18, 1.2 * Math.sin(1.7 * t) - 32, 3.6);
    ctx.fillStyle = "#FFE58A";
    for (let t = 0; t < 7; t += 2) circ(6 * t - 19, -33.4, 1.2);
    ((ctx.fillStyle = "#9FE3F7"),
      ctx.beginPath(),
      ctx.moveTo(-6, -40),
      ctx.lineTo(-2, -33),
      ctx.lineTo(-10, -33),
      ctx.closePath(),
      ctx.fill(),
      (ctx.fillStyle = "#F38DB5"),
      circ(8, -35, 3),
      (ctx.fillStyle = "#B48AE6"),
      ctx.beginPath(),
      ctx.moveTo(15, -39),
      ctx.lineTo(19, -34),
      ctx.lineTo(15, -31),
      ctx.lineTo(11, -34),
      ctx.closePath(),
      ctx.fill(),
      (ctx.fillStyle = "#6E3A1E"),
      ctx.beginPath(),
      ctx.moveTo(-28, -30),
      ctx.lineTo(28, -30),
      ctx.lineTo(25, -60),
      ctx.quadraticCurveTo(0, -66, -25, -60),
      ctx.closePath(),
      ctx.fill(),
      (ctx.fillStyle = "#4A2614"),
      ctx.beginPath(),
      ctx.moveTo(-24, -32),
      ctx.lineTo(24, -32),
      ctx.lineTo(21, -56),
      ctx.quadraticCurveTo(0, -61, -21, -56),
      ctx.closePath(),
      ctx.fill());
    for (const t of [-20, 14])
      ((ctx.fillStyle = "#F2C14E"),
        ctx.beginPath(),
        ctx.moveTo(t, -30),
        ctx.lineTo(t + 6, -30),
        ctx.lineTo(t + 5.4, -59),
        ctx.lineTo(t - 0.4, -58.6),
        ctx.closePath(),
        ctx.fill());
    return void ctx.restore();
  }
  ((ctx.fillStyle = "#6E3A1E"),
    ctx.beginPath(),
    ctx.moveTo(-28, -26),
    ctx.lineTo(-28, -34),
    ctx.bezierCurveTo(-28, -50, -14, -55, 0, -55),
    ctx.bezierCurveTo(14, -55, 28, -50, 28, -34),
    ctx.lineTo(28, -26),
    ctx.closePath(),
    ctx.fill());
  const a = (t) => -34 - 17 * Math.sin(Math.PI * t);
  for (let t = 0; t < 4; t++) {
    const l = t / 4,
      e = (t + 1) / 4;
    ((ctx.fillStyle = t % 2 ? "#94572F" : "#A5653A"),
      ctx.beginPath(),
      ctx.moveTo(52 * l - 26, -28),
      ctx.lineTo(52 * l - 26, a(l) + 2));
    for (let t = 1; t <= 6; t++) {
      const c = l + ((e - l) * t) / 6;
      ctx.lineTo(52 * c - 26, a(c) + 2);
    }
    (ctx.lineTo(52 * e - 26, -28),
      ctx.closePath(),
      ctx.fill(),
      (ctx.fillStyle = t % 2 ? "#A96A3C" : "#B97A48"),
      ctx.beginPath(),
      ctx.moveTo(52 * l - 26 + 1, a(l) + 3));
    for (let t = 1; t <= 6; t++) {
      const c = l + ((e - l) * t) / 6;
      ctx.lineTo(52 * c - 26 - 0.5, a(c) + 3);
    }
    (ctx.lineTo(52 * e - 26 - 0.5, a(e) + 6),
      ctx.lineTo(52 * l - 26 + 1, a(l) + 6),
      ctx.closePath(),
      ctx.fill());
  }
  for (const t of [-21, 15]) chestBand(t, a((t + 3 + 26) / 52) + 1, -26);
  ((ctx.fillStyle = "#B57A22"),
    rr(-29, -30, 58, 6, 2.4),
    ctx.fill(),
    (ctx.fillStyle = "#F2C14E"),
    rr(-29, -30, 58, 3.6, 1.8),
    ctx.fill(),
    (ctx.fillStyle = "#FFE49A"),
    rr(-27, -29.6, 54, 1.1, 0.5),
    ctx.fill(),
    (ctx.fillStyle = "#B57A22"),
    ctx.beginPath(),
    ctx.moveTo(-8, -36),
    ctx.lineTo(8, -36),
    ctx.lineTo(8, -20),
    ctx.quadraticCurveTo(8, -13, 0, -10),
    ctx.quadraticCurveTo(-8, -13, -8, -20),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#F2C14E"),
    ctx.beginPath(),
    ctx.moveTo(-6.5, -34.5),
    ctx.lineTo(6.5, -34.5),
    ctx.lineTo(6.5, -20.5),
    ctx.quadraticCurveTo(6.5, -14.5, 0, -12),
    ctx.quadraticCurveTo(-6.5, -14.5, -6.5, -20.5),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#FFE49A"),
    rr(-5.5, -33.6, 3, 10, 1.4),
    ctx.fill(),
    (ctx.fillStyle = "#4A2614"),
    circ(0, -25, 2.4),
    ctx.beginPath(),
    ctx.moveTo(-1.4, -24),
    ctx.lineTo(1.4, -24),
    ctx.lineTo(2, -18.5),
    ctx.lineTo(-2, -18.5),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "rgba(255,250,215,.95)"));
  const r = (t, l, e) => {
    (ctx.beginPath(),
      ctx.moveTo(t, l - e),
      ctx.lineTo(t + 0.3 * e, l - 0.3 * e),
      ctx.lineTo(t + e, l),
      ctx.lineTo(t + 0.3 * e, l + 0.3 * e),
      ctx.lineTo(t, l + e),
      ctx.lineTo(t - 0.3 * e, l + 0.3 * e),
      ctx.lineTo(t - e, l),
      ctx.lineTo(t - 0.3 * e, l - 0.3 * e),
      ctx.closePath(),
      ctx.fill());
  };
  (r(2 * Math.sin(2 * T) - 30, -50, 2.6 + o),
    r(28, 2 * Math.sin(2.6 * T) - 58, 1 - o + 2.2),
    r(4, -64, 1.6 + 0.8 * o),
    ctx.restore());
}

// Wiewiórka w nowych biomach (sklepikarka na polanie w grzybach, nurek w twierdzy) – proste płaskie kształty jak myszka i borsuk.
// (x, y) = miejsce pod łapkami, s = skala, patrzy w lewo. o.happy – oczko-łuk (uśmiech).
// o.fit – strój biomu (SQ_FIT niżej): 0 lawenda, 1 wiśnia, 2 morze, 3 grzyby, 4 kawa, 5 kosmos.
// Głowa ma środek w (-6, -26) i mieści się w kuli o promieniu 16 – tam rysuje się hełm nurka (tdDiver w 26d).
const SQ = { fur: "#DE8A48", furD: "#C2703A", cream: "#F8E1C0", ear: "#F2A9A0", eye: "#2E2A36", nose: "#6E3B2E" };
function sqNew(x, y, s, o) {
  o = o || {};
  const C = SQ,
    F = SQ_FIT[o.fit];
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // ogon – jeden kształt, lekko się kołysze
  ctx.save();
  ctx.translate(4, -6);
  ctx.rotate(CALM ? 0 : 0.06 * Math.sin(1.6 * T));
  ctx.translate(-4, 6);
  ctx.fillStyle = C.fur;
  ctx.beginPath();
  ctx.moveTo(2, -4);
  ctx.bezierCurveTo(26, -2, 32, -20, 26, -34);
  ctx.bezierCurveTo(22, -43, 13, -55, -1, -41); // spiczasty czubek zawinięty do przodu
  ctx.bezierCurveTo(8, -47, 14, -38, 10, -28);
  ctx.bezierCurveTo(8, -20, 4, -13, 0, -9);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  F && F.pre && F.pre();
  // tylne ucho, tułów, stopa, brzuszek
  ctx.fillStyle = C.furD;
  ell(-1.5, -35, 2.6, 4.5, 0.25);
  ctx.fillStyle = C.fur;
  ell(-2, -11, 10, 11);
  ctx.fillStyle = C.furD;
  ell(-6, -1, 6, 2.2);
  ctx.fillStyle = C.cream;
  ell(-6.5, -10.5, 5, 7.5);
  F && F.body && F.body();
  // żołądź w łapce
  ctx.fillStyle = "#D9A25A";
  ell(-11, -9, 3.4, 4);
  ctx.fillStyle = "#8A5A3A";
  ctx.beginPath();
  ctx.arc(-11, -11.4, 3.8, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = C.fur;
  ell(-8.5, -9.5, 2.2, 2.6);
  // głowa
  ctx.fillStyle = C.fur;
  circ(-6, -26, 8.5);
  ell(-8, -35, 2.8, 4.8, -0.15);
  ctx.fillStyle = C.ear;
  ell(-8, -34.5, 1.3, 2.8, -0.15);
  ctx.fillStyle = C.cream;
  ell(-11.5, -22.5, 5, 4);
  // oczko, nosek, rumieniec
  ctx.fillStyle = C.eye;
  if (o.happy) {
    ctx.strokeStyle = C.eye;
    ctx.lineWidth = 1.3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(-9.6, -26.4, 1.9, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (!CALM && Math.sin(1.3 * T + 0.7) > 0.985) (rr(-11.6, -26.8, 3.6, 1, 0.5), ctx.fill());
  else (circ(-9.8, -26.6, 1.8), (ctx.fillStyle = "#fff"), circ(-10.4, -27.3, 0.6));
  ctx.fillStyle = C.nose;
  circ(-16, -23.6, 1.3);
  ctx.fillStyle = "rgba(255,130,130,.4)";
  ell(-8, -22, 2, 1.2);
  F && F.head && F.head();
  ctx.restore();
}

// ---------- stroje wiewiórki (o.fit w sqNew) ----------
// pre – za głową (np. gałązka za uchem), body – na tułowiu (przed żołędziem w łapce), head – na głowie.
// Płaskie kształty bez konturu; rysowane w układzie sqNew (patrzy w lewo, łapki na y = 0).
function sqApron(col, pk) {
  // fartuszek: pasek na szyi i klapka na brzuszku z kieszonką
  ctx.fillStyle = col;
  rr(-13, -19.5, 13, 2.2, 1.1);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-12.5, -17.5);
  ctx.lineTo(-1.5, -17.5);
  ctx.quadraticCurveTo(0.5, -9, -0.5, -2.5);
  ctx.quadraticCurveTo(-6.5, -0.5, -13, -2.5);
  ctx.quadraticCurveTo(-14, -10, -12.5, -17.5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = pk;
  rr(-10.5, -8.5, 6.5, 4.2, 1.6);
  ctx.fill();
}
const SQ_FIT = {
  // Lawendowa wieża: fioletowy fartuszek sklepikarki i gałązka lawendy za uchem
  0: {
    pre() {
      ctx.strokeStyle = "#6FA35A";
      ctx.lineWidth = 1.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-3, -30);
      ctx.quadraticCurveTo(1.5, -35, 6.5, -39);
      ctx.stroke();
      ctx.fillStyle = "#9A78D4";
      for (let i = 0; i < 5; i++) {
        const k = i / 4,
          px = 0.5 + 6 * k,
          py = -33.5 - 5.5 * k;
        ell(px + (i % 2 ? 0.9 : -0.9), py + (i % 2 ? 0.9 : -0.9), 1.3, 1.9, 0.9);
      }
      ctx.fillStyle = "#B99BEA";
      ell(7.3, -39.8, 1.1, 1.6, 0.9);
    },
    body() {
      sqApron("#9B7FD0", "#B9A2E2");
      ctx.fillStyle = "#7D60B6";
      ell(-8.2, -8.5, 1.2, 1.7, 0.3);
    },
  },
  // Wiśniowy ogród: krótkie czerwone haori z kremowymi wyłogami i kwiat wiśni na uchu
  1: {
    body() {
      ctx.fillStyle = "#D65A60";
      ell(-2.5, -9.5, 10.8, 9.8);
      ctx.fillStyle = SQ.cream;
      ctx.beginPath();
      ctx.moveTo(-10.5, -18.8);
      ctx.lineTo(-4, -18.8);
      ctx.lineTo(-7.2, -9);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#F6EAD8";
      ctx.lineWidth = 1.8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-11, -18.4);
      ctx.lineTo(-7.2, -8.4);
      ctx.lineTo(-3.4, -18.4);
      ctx.stroke();
      ctx.fillStyle = "#F2C14E"; // pasek obi
      rr(-13, -5.6, 13.5, 2.4, 1.2);
      ctx.fill();
      ctx.fillStyle = "#FFD3DC";
      for (const [px, py] of [[3, -14], [5, -8], [-1.5, -12.5], [-11.5, -12]]) circ(px, py, 1.15);
      ctx.fillStyle = "#C84E55"; // rękaw do łapki z żołędziem
      ell(-6.5, -12.8, 3.4, 5.2, 0.55);
      ctx.fillStyle = "#FFD3DC";
      circ(-5.6, -14.6, 0.9);
    },
    head() {
      const cx = -3.8,
        cy = -37.5;
      ctx.fillStyle = "#F7B3C6";
      for (let i = 0; i < 5; i++) {
        const a = -1.57 + (i * 6.283) / 5;
        ell(cx + 2.2 * Math.cos(a), cy + 2.2 * Math.sin(a), 1.7, 1.2, a);
      }
      ctx.fillStyle = "#E06A82";
      circ(cx, cy, 1);
    },
  },
  // Podwodna twierdza: marynarski kołnierz z czerwoną chustką
  2: {
    body() {
      ctx.fillStyle = "#4F86C6";
      ctx.beginPath();
      ctx.moveTo(-13.5, -19.5);
      ctx.lineTo(0, -19.5);
      ctx.lineTo(-6.5, -10.5);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-11.5, -18.2);
      ctx.lineTo(-6.5, -12.6);
      ctx.lineTo(-1.8, -18.2);
      ctx.stroke();
      ctx.fillStyle = "#E25A5A";
      circ(-6.5, -11.5, 1.8);
      ell(-7.8, -8.6, 1.1, 2.4, 0.3);
      ell(-5.2, -8.6, 1.1, 2.4, -0.3);
    },
  },
  // Grzybna nieskończoność: kapelusik muchomora
  3: {
    head() {
      ctx.fillStyle = "#E0525A";
      ctx.beginPath();
      ctx.ellipse(-5, -33, 9, 6.5, -0.12, Math.PI, 6.283);
      ctx.fill();
      ctx.fillStyle = "#F6E8D6";
      rr(-14, -33.6, 18, 2, 1);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      for (const [px, py, r] of [[-9, -36, 1.4], [-4, -38, 1.6], [0.5, -35, 1.2]]) circ(px, py, r);
    },
  },
  // Kraina kawy: brązowy fartuszek baristy z serduszkiem latte
  4: {
    body() {
      sqApron("#8C5638", "#C99A6B");
      ctx.fillStyle = "#F6E3C8";
      circ(-8, -7.2, 0.9);
      circ(-6.4, -7.2, 0.9);
      ctx.beginPath();
      ctx.moveTo(-8.9, -6.8);
      ctx.lineTo(-5.5, -6.8);
      ctx.lineTo(-7.2, -5);
      ctx.closePath();
      ctx.fill();
    },
  },
  // Serowy Księżyc: szklany hełm kosmonauty
  5: {
    head() {
      ctx.fillStyle = "rgba(205,242,255,.28)";
      circ(-6, -28, 14.5);
      ctx.strokeStyle = "rgba(255,255,255,.8)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(-6, -28, 14.5, 0, 6.283);
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.9)";
      ctx.lineWidth = 1.8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(-6, -28, 10.5, 3.6, 4.4);
      ctx.stroke();
      ctx.fillStyle = "#B9B2D6";
      rr(-15, -15.5, 18, 3, 1.5);
      ctx.fill();
    },
  },
};
