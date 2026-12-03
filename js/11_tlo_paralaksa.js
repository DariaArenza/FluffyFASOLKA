// 11_tlo_paralaksa.js — niebo, pora dnia, dalekie wyspy, paralaksa, obrazki tła z referencji (drawLavRef)
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
function bgIsle(t, l, e, c, o, i) {
  const a = rng(i);
  ((ctx.fillStyle = c), ctx.beginPath(), ctx.moveTo(t, l), ctx.lineTo(t + e, l));
  for (let c = 5; c >= 0; c--) {
    const o = c / 5;
    ctx.lineTo(
      t + e * o,
      l + 8 + Math.pow(Math.sin(Math.PI * o), 0.8) * e * 0.32 * (c % 2 ? 1 : 0.6 + 0.2 * a()),
    );
  }
  (ctx.closePath(), ctx.fill(), (ctx.fillStyle = o), rr(t - 2, l - 3, e + 4, 7, 3.5), ctx.fill());
}
function layerItems(t, l, e) {
  for (const c of t) {
    const t = c.y - camY * l;
    t < -400 || t > VH + 300 || e(c, c.x + OX - OX * l * 0, t);
  }
}
let HZ = "178,210,247";
function haze(t) {
  ((ctx.fillStyle = `rgba(${HZ},${t})`), ctx.fillRect(0, 0, VW, VH));
}
function L3(t, l, e, c) {
  return t.map((t, o) => Math.round(c < 0.5 ? t + (l[o] - t) * c * 2 : l[o] + (e[o] - l[o]) * (c - 0.5) * 2));
}
function dayPal() {
  const t = Math.max(0, Math.min(1, (2600 - (camY + 0.5 * VH)) / 2390)),
    l = (t) => `rgb(${t})`;
  if (1 === BI) {
    const e = L3([255, 240, 235], [255, 214, 180], [255, 150, 160], t);
    return {
      top: l(L3([146, 136, 222], [150, 124, 206], [118, 82, 170], t)),
      bot: l(L3([242, 210, 238], [250, 216, 206], [242, 152, 188], t)),
      haze: L3([216, 198, 242], [244, 212, 220], [232, 172, 208], t).join(","),
      cloud: l(L3([238, 224, 250], [250, 228, 234], [246, 198, 224], t)),
      sun: l(e),
      halo: `rgba(${e},.18)`,
      sy: VH * (0.16 + 0.36 * t),
      sr: 24 + 22 * t,
    };
  }
  const e = L3([255, 246, 222], [255, 216, 140], [255, 160, 140], t);
  return {
    top: l(L3([108, 153, 226], [104, 148, 222], [112, 96, 182], t)),
    bot: l(L3([200, 222, 248], [247, 216, 168], [246, 168, 184], t)),
    haze: L3([182, 210, 245], [236, 214, 180], [230, 182, 206], t).join(","),
    cloud: l(L3([196, 219, 248], [246, 228, 206], [246, 204, 218], t)),
    sun: l(e),
    halo: `rgba(${e},.18)`,
    sy: VH * (0.16 + 0.36 * t),
    sr: 24 + 22 * t,
  };
}
function bgTree(t, l, e, c, o, i) {
  ((ctx.fillStyle = c),
    ctx.beginPath(),
    ctx.moveTo(t - 4 * e, l),
    ctx.quadraticCurveTo(t - 2 * e, l - 25 * e, t - 12 * e, l - 42 * e),
    ctx.lineTo(t - 6 * e, l - 44 * e),
    ctx.quadraticCurveTo(t + 4 * e, l - 28 * e, t + 5 * e, l),
    ctx.fill(),
    (ctx.fillStyle = o),
    circ(t - 14 * e, l - 48 * e, 14 * e),
    circ(t + 2 * e, l - 54 * e, 17 * e),
    circ(t + 16 * e, l - 46 * e, 12 * e),
    circ(t - 2 * e, l - 40 * e, 13 * e),
    (ctx.fillStyle = i),
    circ(t - 6 * e, l - 60 * e, 9 * e),
    circ(t + 10 * e, l - 57 * e, 8 * e));
}
function bgFall(t, l, e, c, o, i, a) {
  ((ctx.fillStyle = o), ctx.fillRect(t, l, c, e), (ctx.fillStyle = i));
  for (let o = 0; o < 3; o++)
    for (let i = ((45 * T + 29 * o) % 60) - 60; i < e; i += 60) {
      const a = Math.max(0, i),
        r = Math.min(e, i + 34);
      r > a && ctx.fillRect(t + 3 + (o * (c - 8)) / 2.4, l + a, 2.5, r - a);
    }
  ctx.fillStyle = a;
  for (let o = 0; o < 6; o++)
    circ(t - 8 + (o * (c + 16)) / 5, l + e + 2 * Math.sin(2 * T + o), 8 + (o % 2) * 6);
  circ(t + c / 2, l + e - 4, 0.9 * c);
}
function drawAirship() {
  const t = ((7 * T + 120) % (VW + 260)) - 130,
    l = 0.2 * VH + 4 * Math.sin(0.5 * T);
  (ctx.save(),
    ctx.translate(t, l),
    (ctx.fillStyle = "#A9B7EA"),
    ctx.beginPath(),
    ctx.moveTo(-20, 0),
    ctx.lineTo(-32, -9),
    ctx.lineTo(-30, 0),
    ctx.lineTo(-32, 9),
    ctx.fill(),
    (ctx.fillStyle = "#BFCAF2"),
    ell(0, 0, 24, 10),
    (ctx.fillStyle = "#CFD8F6"),
    rr(-14, -9, 28, 4, 2),
    ctx.fill(),
    (ctx.strokeStyle = "#A3AEDF"),
    (ctx.lineWidth = 1),
    ctx.beginPath(),
    ctx.moveTo(-6, 8),
    ctx.lineTo(-5, 13),
    ctx.moveTo(6, 8),
    ctx.lineTo(5, 13),
    ctx.stroke(),
    (ctx.fillStyle = "#A3AEDF"),
    rr(-7, 13, 14, 6, 2),
    ctx.fill(),
    (ctx.fillStyle = "#C9D3F4"),
    ell(-27, 0, 1.5, 6 * Math.abs(Math.sin(14 * T))),
    ctx.restore());
}
function drawBirds() {
  const t = T - birds.t0;
  if (46 * t > VW + 260)
    Math.random() < 0.004 &&
      (birds = {
        t0: T,
        y: VH * (0.12 + 0.5 * Math.random()),
        dir: Math.random() < 0.5 ? 1 : -1,
        n: 3 + Math.floor(3 * Math.random()),
      });
  else {
    ((ctx.strokeStyle = "rgba(84,112,182,.5)"), (ctx.lineWidth = 1.6), (ctx.lineCap = "round"));
    for (let l = 0; l < birds.n; l++) {
      const e = birds.dir > 0 ? 46 * t - 60 - 14 * l : VW + 60 - 46 * t + 14 * l,
        c = birds.y + (l % 2 ? 1 : -1) * l * 5 + 3 * Math.sin(0.8 * T + l),
        o = 3.5 * Math.sin(9 * T + 1.3 * l);
      (ctx.beginPath(),
        ctx.moveTo(e - 6, c - o),
        ctx.quadraticCurveTo(e - 2, c - 1, e, c + 1),
        ctx.quadraticCurveTo(e + 2, c - 1, e + 6, c - o),
        ctx.stroke());
    }
  }
}
const farDrawSak = (t, l, e) => {
    if ("mount" === t.k)
      ((ctx.fillStyle = "#BBA7E2"),
        circ(l, e + 40, 70 * t.s),
        circ(l + 80 * t.s, e + 50, 90 * t.s),
        (ctx.fillStyle = "#C9B2E6"),
        circ(l + 40 * t.s, e + 70, 60 * t.s),
        ctx.fillRect(l - 80, e + 60, 260, 500));
    else if ("pagodaF" === t.k)
      ((ctx.fillStyle = "#B6A5E0"),
        circ(l, e + 30, 40),
        ctx.fillRect(l - 40, e + 30, 80, 300),
        pagoda(l, e + 10, 0.9 * t.s, "#A796D6", "#9483C8", "rgba(250,220,160,.5)"));
    else {
      ctx.fillStyle = "#E2D2F2";
      const c = t.s;
      (circ(l, e, 22 * c),
        circ(l + 26 * c, e - 10 * c, 28 * c),
        circ(l + 56 * c, e, 20 * c),
        rr(l - 20 * c, e - 2 * c, 96 * c, 22 * c, 11 * c),
        ctx.fill());
    }
  },
  farDraw = (t, l, e) => {
    if (1 === BI) return farDrawSak(t, l, e);
    ((ctx.fillStyle = "isle" === t.k ? C.far2 : C.far),
      "arch" === t.k || "arch2" === t.k
        ? archWall(l, e, 1.2 * t.w, 0.9 * t.w, "arch" === t.k ? 2 : 3)
        : "tower" === t.k
          ? (rr(l, e - t.w, 22 * t.s, 1.6 * t.w, 5),
            ctx.fill(),
            rr(l - 4, e - t.w - 6, 30 * t.s, 8, 3),
            ctx.fill())
          : "farFall" === t.k
            ? (bgIsle(l, e, t.w, C.far2, "#B5D3EE", 0 | t.y),
              bgFall(l + 0.45 * t.w, e + 4, 260, 10, "#BCD8F5", "#D3E6FA", "rgba(215,232,250,.6)"))
            : bgIsle(l, e, t.w, C.far2, "#B5D3EE", 0 | t.y));
  },
  farC = document.createElement("canvas");
let farMin = 0;
function buildFar() {
  farMin = -147.2;
  const t = 320.4 + VH + 160 - farMin;
  ((farC.width = Math.ceil(VW * S * dpr)), (farC.height = Math.ceil(t * S * dpr)));
  const l = ctx;
  ((ctx = farC.getContext("2d")), ctx.setTransform(S * dpr, 0, 0, S * dpr, 0, -farMin * S * dpr));
  const e = T;
  T = 0;
  for (const l of farL) l.y > farMin - 300 && l.y < farMin + t + 300 && farDraw(l, l.x + OX, l.y);
  ((T = e), (ctx = l));
}
const LAVBG = new Image();
LAVBG.src = "img/tlo_lawenda.webp";
const SAKBG = new Image();
SAKBG.src = "img/tlo_wisnia.webp";
const CUPIMG = new Image();
CUPIMG.src = "img/kielich.png";
const BGC = { k: "", cv: null };
function drawLavRef() {
  const B = 1 === BI ? SAKBG : LAVBG;
  if (!B.complete || !B.naturalWidth) return;
  const t = B.naturalWidth,
    l = B.naturalHeight,
    e = Math.max((VW * l) / t, 1.35 * VH),
    c = (e * t) / l,
    o = Math.max(0, Math.min(1, (camY + 60) / Math.max(1, 2730 - VH)));
  const k = S * dpr,
    W2 = Math.round(c * k),
    H2 = Math.round(e * k),
    K2 = BI + "|" + W2 + "|" + H2;
  if (BGC.k !== K2) {
    (BGC.cv || (BGC.cv = document.createElement("canvas")), (BGC.cv.width = W2), (BGC.cv.height = H2));
    const g = BGC.cv.getContext("2d");
    ((g.imageSmoothingEnabled = !0),
      (g.imageSmoothingQuality = "high"),
      g.drawImage(B, 0, 0, W2, H2),
      (BGC.k = K2));
  }
  (ctx.save(),
    (ctx.globalAlpha = 1 === BI ? 0.4 : 0.3),
    (ctx.imageSmoothingEnabled = !1),
    ctx.drawImage(
      BGC.cv,
      Math.round(((VW - c) / 2) * k) / k,
      Math.round(-(e - VH) * o * k) / k,
      W2 / k,
      H2 / k,
    ),
    ctx.restore());
}
function drawBG() {
  const t = dayPal(),
    l = ctx.createLinearGradient(0, 0, 0, VH);
  (l.addColorStop(0, t.top),
    l.addColorStop(1, t.bot),
    (ctx.fillStyle = l),
    ctx.fillRect(0, 0, VW, VH),
    (ctx.fillStyle = t.halo),
    circ(0.72 * VW, t.sy, 2.1 * t.sr),
    (ctx.fillStyle = t.sun),
    circ(0.72 * VW, t.sy, t.sr),
    (C.cloud = t.cloud),
    (HZ = t.haze),
    (ctx.fillStyle = C.ray));
  for (let t = 0; t < 3; t++) {
    const l = VW * (0.2 + 0.28 * t) + 10 * Math.sin(0.2 * T + t);
    (ctx.beginPath(),
      ctx.moveTo(l, -20),
      ctx.lineTo(l + 40 + 10 * t, -20),
      ctx.lineTo(l + 170 + 20 * t, VH),
      ctx.lineTo(l + 80, VH),
      ctx.fill());
  }
  if (
    (1 !== BI && drawLavRef(),
    layerItems(farL, 0.12, farDraw),
    haze(0.12),
    1 !== BI && drawAirship(),
    layerItems(clouds, 0.22, (t, l, e) => {
      ctx.fillStyle = C.cloud;
      const c = t.s;
      (circ(l, e, 16 * c),
        circ(l + 20 * c, e - 9 * c, 21 * c),
        circ(l + 42 * c, e, 15 * c),
        rr(l - 14 * c, e - 2 * c, 72 * c, 17 * c, 8.5 * c),
        ctx.fill());
    }),
    drawBirds(),
    1 === BI)
  )
    return (
      layerItems(midL, 0.38, (t, l, e) => {
        (bgIsle(l, e, t.w, "#968CD6", "#C1AEE6", 0 | t.y),
          "isleSak" === t.k
            ? sakTree(l + 0.5 * t.w, e, 0.9 * t.s, "#8E6A94", ["#E8B8DA", "#F0CFE6", "#DEA6CD"])
            : "pagoda" === t.k
              ? pagoda(l + 0.5 * t.w, e, 0.8 * t.s, "#8F86CF", "#7368B8", "rgba(246,217,138,.65)")
              : "toriiB" === t.k
                ? torii(l + 0.5 * t.w, e, 0.6 * t.s, "#C98AB0", "#7A6CB6")
                : "isleFall" === t.k
                  ? bgFall(l + 0.6 * t.w, e + 3, 200, 9, "#BFE2FA", "#DDEFFC", "rgba(240,226,250,.6)")
                  : ((ctx.strokeStyle = "#8F86D2"),
                    (ctx.lineWidth = 4),
                    ctx.beginPath(),
                    ctx.arc(l + 0.5 * t.w, e + 30, 0.6 * t.w, 1.15 * Math.PI, 1.85 * Math.PI),
                    ctx.stroke()));
      }),
      haze(0.14),
      layerItems(nbL, 0.68, (t, l, e) => {
        (bgIsle(l, e, 0.9 * t.w, "#8478C8", "#B29CDC", 5 + (0 | t.y)),
          "lanternIsle" === t.k
            ? stoneL(l + 0.45 * t.w, e, 0.9)
            : sakTree(l + 0.45 * t.w, e, 0.75 * t.s, "#7A5A86", ["#E2A6CC", "#EBBFD9", "#D693C0"]));
      }),
      haze(0.06),
      void drawLavRef()
    );
  (layerItems(midL, 0.38, (t, l, e) => {
    if ("pillar" === t.k)
      ((ctx.fillStyle = C.mid),
        rr(l, e - 60, 18, 90, 3),
        ctx.fill(),
        rr(l - 4, e - 66, 26, 8, 3),
        ctx.fill(),
        rr(l + 30, e - 34, 18, 64, 3),
        ctx.fill(),
        rr(l + 26, e - 40, 26, 8, 3),
        ctx.fill(),
        bgIsle(l - 14, e + 28, 80, C.mid, C.midTop, 0 | t.y));
    else if ("ruin" === t.k) {
      ((ctx.fillStyle = C.mid),
        archWall(l, e - 50, t.w, 60, 2),
        bgIsle(l - 8, e + 10, t.w + 16, C.mid, C.midTop, 0 | t.y),
        (ctx.strokeStyle = "#8DB3C6"),
        (ctx.lineWidth = 1.4));
      for (let c = 0; c < 3; c++) {
        const o = l + 8 + c * t.w * 0.4;
        (ctx.beginPath(),
          ctx.moveTo(o, e - 56),
          ctx.quadraticCurveTo(o + 2, e - 40, o, e - 24 - 6 * c),
          ctx.stroke());
      }
    } else
      "tree" === t.k
        ? (bgIsle(l, e, t.w, C.mid, C.midTop, 0 | t.y),
          bgTree(l + 0.5 * t.w, e, 0.9 * t.s, "#7790D2", "#B3ACE6", "#C3BDEE"))
        : "bigFall" === t.k
          ? (bgFall(l + 0.3 * t.w, e + 4, 430, 28, "#AED0F0", "#C9E2F8", "rgba(214,233,251,.7)"),
            bgIsle(l - 10, e, 1.5 * t.w, C.mid, C.midTop, 0 | t.y))
          : (bgIsle(l, e, t.w, C.mid, C.midTop, 0 | t.y),
            "isleFall" === t.k &&
              bgFall(l + 0.6 * t.w, e + 3, 200, 9, C.midFall, "#DDEFFC", "rgba(214,233,251,.6)"));
  }),
    haze(0.14),
    layerItems(nbL, 0.68, (t, l, e) => {
      if ((bgIsle(l, e, 0.9 * t.w, C.nb, C.nbTop, 5 + (0 | t.y)), "isleLav" === t.k))
        for (let c = 0; c < 4; c++)
          lavender(l + 8 + c * t.w * 0.2, e - 1, 10 + (c % 2) * 5, 0.15 * (c - 1.5), "#A592DA", "#5E8E8A");
      else
        (bgTree(l + 0.45 * t.w, e, 0.7 * t.s, "#5F78C2", "#9C93DC", "#ABA3E3"),
          (ctx.fillStyle = "#7FB5A8"),
          rr(l + 4, e - 6, 10, 6, 3),
          ctx.fill());
    }),
    haze(0.06));
}
