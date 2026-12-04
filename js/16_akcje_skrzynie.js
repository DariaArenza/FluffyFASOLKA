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
  return { x: 0.75 * VW, y: VH - 136, r: 30 };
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

// Wiewiórka w nowych biomach (sklepikarka na polanie w grzybach, nurek w twierdzy) – flat-lay bez konturu, patrzy w lewo.
// (x, y) = miejsce pod łapkami, s = skala. o.happy – oczy-łuki i przechylona główka, o.scarf – lawendowa chustka.
// Głowa ma środek w (-6, -26) i mieści się w kuli o promieniu 15 – tam rysuje się hełm nurka (tdDiver w 26d).
const SQ = { fur: "#D9803F", furD: "#B9612C", furL: "#EFA466", cream: "#F8E1C0", creamD: "#EDC796", ear: "#F2A9A0", nose: "#6E3B2E", eye: "#2E2A36" };
function sqNew(x, y, s, o) {
  o = o || {};
  const C = SQ,
    br = 0.6 * Math.sin(2.2 * T), // oddech
    sw = 0.07 * Math.sin(1.6 * T); // kołysanie ogona
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // --- ogon: puszysty, z falbanką kępek i jaśniejszym środkiem ---
  ctx.save();
  ctx.translate(4, -6);
  ctx.rotate(sw);
  ctx.translate(-4, 6);
  const tail = (k, c) => {
    ctx.save();
    ctx.translate(15, -27);
    ctx.scale(k, k);
    ctx.translate(-15, 27);
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(3, -4);
    ctx.bezierCurveTo(26, -2, 31, -22, 23, -33);
    ctx.bezierCurveTo(17, -42, 21, -51, 10, -51);
    ctx.bezierCurveTo(1, -51, -1, -42, 6, -40);
    ctx.bezierCurveTo(12, -37, 14, -29, 9, -21);
    ctx.bezierCurveTo(5, -15, 3, -11, 0, -8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };
  tail(1, C.furD);
  tail(0.82, C.fur);
  // pasma futra wzdłuż ogona
  ctx.strokeStyle = C.furL;
  ctx.lineCap = "round";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(14, -10);
  ctx.quadraticCurveTo(24, -18, 20, -31);
  ctx.stroke();
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(18, -36);
  ctx.quadraticCurveTo(16, -45, 9, -46);
  ctx.stroke();
  ctx.strokeStyle = C.furD;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(17, -8);
  ctx.quadraticCurveTo(25, -14, 24, -24);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(22, -33);
  ctx.quadraticCurveTo(21, -40, 17, -43);
  ctx.stroke();
  ctx.restore();
  // --- tułów, udo, łapka ---
  ctx.fillStyle = C.fur;
  ell(-2, -12 - br * 0.3, 10, 12 + br * 0.3);
  ctx.fillStyle = C.furD;
  ell(4, -6, 7.5, 6.5);
  ctx.fillStyle = C.fur;
  ell(3.5, -6.8, 6.4, 5.4);
  ctx.fillStyle = C.furD;
  ell(-5, -1.2, 6.5, 2.4);
  ctx.fillStyle = C.fur;
  ell(-5.5, -1.8, 5.2, 1.6);
  // brzuszek
  ctx.fillStyle = C.cream;
  ell(-6.5, -11.5, 5.5, 8.5);
  ctx.fillStyle = C.creamD;
  ell(-4.5, -6.5, 3.5, 2.5);
  // chustka pod brodą (węzeł na plecach)
  if (o.scarf) {
    ctx.fillStyle = "#8E6CCB";
    ctx.beginPath();
    ctx.moveTo(0, -19);
    ctx.quadraticCurveTo(5, -16, 6, -11);
    ctx.lineTo(2.5, -12);
    ctx.quadraticCurveTo(1.5, -15, -1, -17);
    ctx.fill();
    ctx.fillStyle = "#A688E0";
    rr(-14, -21, 15, 4, 2);
    ctx.fill();
    ctx.fillStyle = "#C4AEF0";
    circ(-10.5, -19.2, 0.75);
    circ(-6, -18.8, 0.75);
    circ(-1.5, -19, 0.75);
  }
  // --- żołądź trzymany przy piersi: przedramię, żołądź, łapki po bokach ---
  ctx.fillStyle = C.furD;
  ell(-8, -13.5, 2.6, 4.2, 0.5);
  ctx.fillStyle = "#D9A25A";
  ell(-12, -9.8, 3.7, 4.4);
  ctx.fillStyle = "#F0C27E";
  ell(-13.2, -10.4, 1, 1.8, 0.3);
  ctx.fillStyle = "#8A5A3A";
  ctx.beginPath();
  ctx.arc(-12, -12.6, 4.2, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.22)";
  circ(-13.8, -13.8, 0.6);
  circ(-11.4, -14.6, 0.6);
  circ(-9.6, -13.6, 0.6);
  ctx.fillStyle = C.fur;
  ell(-15.6, -10.4, 1.7, 2.2, 0.2);
  ell(-8.6, -10.2, 1.8, 2.3, -0.2);
  // --- głowa ---
  ctx.save();
  if (o.happy) (ctx.translate(-5, -19), ctx.rotate(-0.12), ctx.translate(5, 19));
  const ear = (ex, ey, r, col) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(ex - 3.6, ey + 3);
    ctx.quadraticCurveTo(ex - 2.5 + r, ey - 7, ex + r, ey - 9);
    ctx.quadraticCurveTo(ex + 3.5 + r * 0.5, ey - 4, ex + 3.6, ey + 3);
    ctx.fill();
  };
  const tw = Math.sin(0.9 * T) > 0.96 ? -0.8 : 0; // drgnięcie ucha
  ear(-1, -31, 1, C.furD);
  ctx.fillStyle = C.fur;
  circ(-6, -26, 9);
  // policzek i pyszczek
  ctx.fillStyle = C.cream;
  ell(-11.5, -22.6, 5.6, 4.4);
  ctx.fillStyle = C.fur;
  ell(-5, -33.5, 4, 2.2, -0.2);
  ear(-8, -32 + tw, -1, C.fur);
  ctx.fillStyle = C.ear;
  ell(-8.6, -35 + tw, 1.4, 3, -0.15);
  // pędzelki na uszach
  ctx.fillStyle = C.furD;
  ell(-9.4, -41.5 + tw, 1.2, 2.4, -0.3);
  ell(0.6, -40.5, 1.1, 2.2, 0.3);
  // grzywka
  ctx.fillStyle = C.furL;
  ell(-3, -33, 2.6, 1.4, -0.4);
  // oczko
  const blink = !o.happy && Math.sin(1.3 * T + 0.7) > 0.985;
  if (o.happy) {
    ctx.strokeStyle = C.eye;
    ctx.lineWidth = 1.3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(-9.8, -26.2, 2, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (blink) {
    ctx.fillStyle = C.eye;
    rr(-11.8, -26.8, 4, 1, 0.5);
    ctx.fill();
  } else {
    ctx.fillStyle = C.eye;
    ell(-10, -26.8, 2.1, 2.6);
    ctx.fillStyle = "#fff";
    circ(-10.7, -27.8, 0.85);
    circ(-9.3, -25.6, 0.4);
  }
  // nosek, buzia, rumieniec
  ctx.fillStyle = C.nose;
  ell(-16.4, -24, 1.5, 1.15);
  ctx.strokeStyle = C.nose;
  ctx.lineWidth = 0.8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-15.8, -22.6);
  ctx.quadraticCurveTo(-14.6, -20.8, -13, -21.8);
  ctx.stroke();
  ctx.fillStyle = "rgba(255,130,130,.4)";
  ell(-8.5, -21.8, 2.4, 1.4);
  ctx.restore();
  ctx.restore();
}
