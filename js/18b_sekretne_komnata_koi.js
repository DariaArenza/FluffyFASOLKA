// 18b_sekretne_komnata_koi.js — wygląd sekretnych poziomów, część 2: komnata z ołtarzem (buildChamber, altar…) i ogród koi (buildKoi, mostek, kapliczka, toro, drawLily)
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
function buildChamber(t, l) {
  const e = "S" === t,
    c = {
      style: e ? "altarS" : "altarL",
      W: 360,
      H: 300,
      pl: [{ x: -60, y: 230, w: 480, t: "floor" }],
      deco: [
        { x: -10, y: 178, w: 96, t: "bench" },
        { x: 274, y: 178, w: 96, t: "bench" },
        { x: 116, y: 212, w: 128, t: "step" },
      ],
      propsFn: (t) => {
        (bigVase(104, 230), bigVase(256, 230));
        for (const l of t.deco) altarPlat(t, l);
        (incense(148, 212), incense(212, 212));
        for (let l = 0; l < 10; l++) {
          const e = 40 + ((67 * l) % 280),
            c = 226 + ((13 * l) % 6);
          ((ctx.fillStyle = "altarS" === t.style ? "#F7B6CF" : "#C9A6F3"), ell(e, c, 2.6, 1.4, l));
        }
        (coinPile(170, 231, 4), coinPile(196, 232, 3));
      },
      drops: [],
      movs: [],
      spikes: [],
      shrooms: [],
      falls: [],
      cheese: [],
      cps: [],
      edges: [],
      water: 9999,
      t: 0,
      dead: 0,
      cam: { x: 0, y: 0 },
      title: e ? "✦ Komnata skarbu pagody ✦" : "✦ Wrzosowa komnata skarbu ✦",
      labCol: e ? "rgba(94,150,110,.92)" : "rgba(140,96,200,.92)",
      rare: e ? "vault" : "cave",
      chestId: e ? "rareS" : "rareL",
      chestX: 180,
      chestY: 212,
      cp: { x: 14, y: 230 - P.h },
      tipK: "rare",
      tip: "Rzadka skrzynia! Klucz otworzył komnatę – w środku zawsze czeka legendarna lub epicka czapka.",
    };
  return (
    (c.chestOpen = chestsOpen.includes(c.chestId)),
    c.edges.push({ side: "L", y0: 200, y1: 240, fn: () => slGo(() => slBackDoor(l)) }),
    c
  );
}
function altarBG(t) {
  ((ctx.fillStyle = "altarS" === t.style ? "#E9D3B4" : "#D9BCEB"), ctx.fillRect(0, 0, VW, VH));
  const l = 230 - t.cam.y;
  ((ctx.fillStyle = "altarS" === t.style ? "#E2C9A6" : "#C9A6E0"), ctx.fillRect(0, l, VW, VH - l));
}
function altarBack(t) {
  const l = "altarS" === t.style,
    e = l ? "#9A5E36" : "#9E78C0",
    c = l ? "#7A4428" : "#80609E";
  ((ctx.fillStyle = l ? "#F0DCC0" : "#E3CCF2"),
    ctx.fillRect(-OX - 20, -300, W + 2 * OX + 40, 530),
    (ctx.fillStyle = c),
    ctx.fillRect(-OX - 20, -400, W + 2 * OX + 40, 250),
    (ctx.fillStyle = e),
    ctx.fillRect(-OX - 20, -156, W + 2 * OX + 40, 18),
    (ctx.fillStyle = "#E8B04A"),
    ctx.fillRect(-OX - 20, -140, W + 2 * OX + 40, 3));
  for (let t = -OX - 40; t < W + OX + 40; t += 72)
    l
      ? goldCloud(t + 36, -168, 0.8)
      : ((ctx.fillStyle = "#B48AE6"), blossom(t + 36, -170, 6, "#C9A6F3", "#F2E8FF"));
  for (let t = -OX - 60; t < W + OX + 60; t += 86)
    (l
      ? lattice(t + 6, -128, 74, 104)
      : ((ctx.fillStyle = "#D3B4EC"),
        rr(t + 6, -128, 74, 104, 4),
        ctx.fill(),
        (ctx.strokeStyle = "#9E78C0"),
        (ctx.lineWidth = 2),
        ctx.strokeRect(t + 10, -124, 66, 96),
        archPath(t + 43, -34, 22, 46),
        ctx.stroke(),
        ctx.beginPath(),
        ctx.moveTo(t + 43, -102),
        ctx.lineTo(t + 43, -34),
        ctx.moveTo(t + 21, -70),
        ctx.lineTo(t + 65, -70),
        ctx.stroke()),
      (ctx.fillStyle = e),
      rr(t - 4, -138, 10, 140, 2),
      ctx.fill());
  ((ctx.fillStyle = e),
    ctx.fillRect(-OX - 20, -6, W + 2 * OX + 40, 20),
    (ctx.fillStyle = "#E8B04A"),
    ctx.fillRect(-OX - 20, 12, W + 2 * OX + 40, 3));
  for (const t of [8, 352])
    ((ctx.fillStyle = e),
      rr(t - 8, 0, 16, 232, 2),
      ctx.fill(),
      (ctx.fillStyle = "#E8B04A"),
      rr(t - 10, 14, 20, 6, 2),
      ctx.fill());
  ((ctx.fillStyle = e), circ(180, 104, 84));
  const o = ctx.createLinearGradient(0, 30, 0, 180);
  if (
    (o.addColorStop(0, l ? "#F6D3DE" : "#C7A2EE"),
    o.addColorStop(1, l ? "#FBE9E4" : "#EBD6F7"),
    (ctx.fillStyle = o),
    circ(180, 104, 74),
    ctx.save(),
    ctx.beginPath(),
    ctx.arc(180, 104, 74, 0, 6.283),
    ctx.clip(),
    l)
  ) {
    ((ctx.fillStyle = "#E4C2D2"),
      rr(160, 96, 40, 60, 2),
      ctx.fill(),
      ctx.beginPath(),
      ctx.moveTo(148, 98),
      ctx.lineTo(212, 98),
      ctx.lineTo(180, 78),
      ctx.closePath(),
      ctx.fill(),
      rr(166, 64, 28, 16, 2),
      ctx.fill(),
      ctx.beginPath(),
      ctx.moveTo(154, 66),
      ctx.lineTo(206, 66),
      ctx.lineTo(180, 48),
      ctx.closePath(),
      ctx.fill(),
      (ctx.fillStyle = "#FBF0F2"),
      ell(130, 150, 46, 14),
      ell(240, 156, 50, 14),
      (ctx.strokeStyle = "#7A4A3A"),
      (ctx.lineWidth = 2.6),
      ctx.beginPath(),
      ctx.moveTo(108, 56),
      ctx.quadraticCurveTo(140, 50, 166, 74),
      ctx.stroke());
    for (const [t, l] of [
      [118, 54],
      [134, 52],
      [148, 60],
      [160, 70],
      [126, 62],
    ])
      blossom(t, l, 4);
  } else {
    ((ctx.fillStyle = "#F6E6F4"),
      circ(180, 96, 22),
      (ctx.fillStyle = "#A784D0"),
      rr(170, 84, 22, 80, 2),
      ctx.fill(),
      rr(196, 104, 30, 60, 2),
      ctx.fill(),
      rr(150, 112, 20, 52, 2),
      ctx.fill());
    for (const [t, l] of [
      [170, 84],
      [196, 104],
      [150, 112],
    ])
      for (let e = 0; e < 3; e++) (rr(t + 8 * e, l - 6, 5, 6, 1), ctx.fill());
    ((ctx.fillStyle = "#B99AE0"), ell(120, 160, 50, 16), ell(250, 164, 50, 16));
  }
  (ctx.restore(), (ctx.strokeStyle = e), (ctx.lineWidth = 3));
  for (const [t, l] of [
    [
      [110, 60],
      [140, 60],
    ],
    [
      [140, 60],
      [140, 40],
    ],
    [
      [220, 60],
      [250, 60],
    ],
    [
      [220, 60],
      [220, 40],
    ],
    [
      [110, 148],
      [140, 148],
    ],
    [
      [140, 148],
      [140, 168],
    ],
    [
      [220, 148],
      [250, 148],
    ],
    [
      [220, 148],
      [220, 168],
    ],
  ])
    (ctx.beginPath(), ctx.moveTo(t[0], t[1]), ctx.lineTo(l[0], l[1]), ctx.stroke());
  for (const t of [76, 284]) {
    if (
      ((ctx.fillStyle = e),
      rr(t - 20, 20, 40, 6, 2),
      ctx.fill(),
      (ctx.fillStyle = l ? "#8EBF95" : "#9C6CD0"),
      ctx.beginPath(),
      ctx.moveTo(t - 16, 26),
      ctx.lineTo(t + 16, 26),
      ctx.lineTo(t + 16, 98),
      ctx.lineTo(t, 110),
      ctx.lineTo(t - 16, 98),
      ctx.closePath(),
      ctx.fill(),
      (ctx.fillStyle = l ? "#F2D9A0" : "#E9D5FA"),
      l)
    )
      blossom(t, 56, 8, "#F2D9A0", "#E8B04A");
    else {
      for (const l of [-0.5, 0, 0.5]) ell(t + 8 * Math.sin(l), 58 - 8 * Math.cos(l), 3.4, 7, l);
      (rr(t - 1, 58, 2, 18, 1), ctx.fill());
    }
    ((ctx.fillStyle = "#E8B04A"), circ(t, 114, 3), rr(t - 1.5, 114, 3, 10, 1), ctx.fill());
  }
  if (l) for (const t of [36, 324]) bigLantern(t, 70, 0.75);
  else
    for (const t of [40, 320])
      ((ctx.strokeStyle = "#5E4A6E"),
        (ctx.lineWidth = 1.6),
        ctx.beginPath(),
        ctx.moveTo(t, -138),
        ctx.lineTo(t, 56),
        ctx.stroke(),
        wallLantern(t - 24, 88, 1, "rgba(255,214,140,.28)"));
  if (l)
    for (const t of [16, 344])
      ((ctx.strokeStyle = "#E8B04A"),
        (ctx.lineWidth = 1.4),
        ctx.beginPath(),
        ctx.moveTo(t, 14),
        ctx.lineTo(t, 120),
        ctx.stroke(),
        (ctx.strokeStyle = "#9ED4A8"),
        (ctx.lineWidth = 6),
        ctx.beginPath(),
        ctx.arc(t, 140, 11, 0, 6.283),
        ctx.stroke(),
        (ctx.fillStyle = "#9ED4A8"),
        rr(t - 3, 152, 6, 14, 2),
        ctx.fill());
  else for (const t of [10, 40, 80, 280, 320, 352]) wisteria(t, 10, 30 + ((7 * t) % 24), C.lav, "#CBB7F2");
  ((ctx.fillStyle = l ? "#D8BC96" : "#B78FD6"),
    ell(180, 262, 90, 14),
    (ctx.fillStyle = l ? "#E8D2B0" : "#D3B4EC"),
    ell(180, 262, 72, 10),
    (ctx.fillStyle = l ? "#D8BC96" : "#B78FD6"),
    blossom(180, 262, 7, l ? "#D8BC96" : "#B78FD6", l ? "#E8D2B0" : "#D3B4EC"));
}
function altarPlat(t, l) {
  const e = "altarS" === t.style;
  if ("floor" !== l.t) {
    if ("bench" === l.t) {
      ((ctx.fillStyle = e ? "#8A4E2E" : "#9A72BC"),
        rr(l.x + 8, l.y + 10, 10, 52, 2),
        ctx.fill(),
        rr(l.x + l.w - 18, l.y + 10, 10, 52, 2),
        ctx.fill(),
        e
          ? meander(l.x, l.y + 6, l.w, 14)
          : ((ctx.fillStyle = "#B28AD0"), rr(l.x, l.y + 6, l.w, 14, 3), ctx.fill()),
        (ctx.fillStyle = e ? "#D19A5E" : "#D4B6EA"),
        rr(l.x - 4, l.y - 3, l.w + 8, 10, 3),
        ctx.fill(),
        (ctx.fillStyle = e ? "#E8B872" : "#E6D2F4"),
        rr(l.x - 4, l.y - 3, l.w + 8, 3, 1.5),
        ctx.fill());
      const t = l.x < 180;
      if (e)
        t
          ? ((ctx.fillStyle = "#8EC2A8"),
            rr(l.x + 40, l.y - 14, 34, 14, 5),
            ctx.fill(),
            (ctx.fillStyle = "#7A4A2E"),
            (ctx.lineWidth = 4),
            (ctx.strokeStyle = "#7A4A2E"),
            ctx.beginPath(),
            ctx.moveTo(l.x + 57, l.y - 14),
            ctx.quadraticCurveTo(l.x + 50, l.y - 28, l.x + 60, l.y - 38),
            ctx.stroke(),
            (ctx.fillStyle = "#6FAF5A"),
            ell(l.x + 46, l.y - 34, 14, 7),
            ell(l.x + 68, l.y - 42, 13, 6),
            ell(l.x + 58, l.y - 50, 10, 6),
            (ctx.fillStyle = "#8FCB6A"),
            ell(l.x + 46, l.y - 37, 9, 3),
            ell(l.x + 68, l.y - 45, 8, 3))
          : ((ctx.fillStyle = "#FBF8F0"),
            ell(l.x + 44, l.y - 12, 14, 12),
            rr(l.x + 40, l.y - 27, 8, 5, 2),
            ctx.fill(),
            (ctx.strokeStyle = "#FBF8F0"),
            (ctx.lineWidth = 3),
            ctx.beginPath(),
            ctx.moveTo(l.x + 56, l.y - 16),
            ctx.quadraticCurveTo(l.x + 64, l.y - 22, l.x + 66, l.y - 28),
            ctx.stroke(),
            ctx.beginPath(),
            ctx.arc(l.x + 30, l.y - 12, 6, 1.2, 4.6),
            ctx.stroke(),
            (ctx.fillStyle = "#7FB58C"),
            blossom(l.x + 44, l.y - 12, 4, "#7FB58C", "#E8B04A"),
            (ctx.fillStyle = "#FBF8F0"),
            rr(l.x + 16, l.y - 10, 12, 10, 3),
            ctx.fill(),
            (ctx.fillStyle = "rgba(255,255,255,.55)"),
            ell(l.x + 46, l.y - 36 + 2 * Math.sin(2 * T), 3, 6),
            ell(l.x + 50, l.y - 48 + 2 * Math.sin(2 * T + 1), 2.4, 5));
      else if (t) {
        ((ctx.fillStyle = "#EADCF6"), rr(l.x + 14, l.y - 16, 26, 16, 5), ctx.fill());
        for (let t = 0; t < 6; t++)
          lavender(l.x + 18 + 3.6 * t, l.y - 15, 16 + (t % 2) * 6, 0.14 * (t - 2.5));
        ((ctx.fillStyle = "#8C5EC4"),
          rr(l.x + 52, l.y - 9, 32, 9, 2),
          ctx.fill(),
          (ctx.fillStyle = "#B48AE6"),
          rr(l.x + 54, l.y - 17, 28, 8, 2),
          ctx.fill(),
          (ctx.fillStyle = "#F6EEDC"),
          rr(l.x + 56, l.y - 15, 24, 3, 1),
          ctx.fill());
      } else {
        ((ctx.fillStyle = "#9C6CD0"),
          ell(l.x + 34, l.y - 16, 12, 16),
          rr(l.x + 30, l.y - 38, 8, 8, 2),
          ctx.fill(),
          (ctx.fillStyle = "#B48AE6"),
          ell(l.x + 60, l.y - 11, 9, 11),
          (ctx.fillStyle = "#E9D5FA"),
          blossom(l.x + 34, l.y - 16, 4, "#E9D5FA", "#C9A6F3"));
        for (const [t, e] of [
          [l.x + 74, l.y - 8],
          [l.x + 82, l.y - 12],
          [l.x + 88, l.y - 6],
        ])
          blossom(t, e, 3.6, "#D29BF0", "#F7E8FF");
      }
      return;
    }
    if (
      ((ctx.fillStyle = e ? "#8A4E2E" : "#A784C4"),
      rr(l.x - 10, l.y + 8, l.w + 20, 24, 3),
      ctx.fill(),
      (ctx.fillStyle = e ? "#A0623C" : "#BE9EDA"),
      rr(l.x, l.y - 2, l.w, 12, 3),
      ctx.fill(),
      (ctx.fillStyle = "#E8B04A"),
      rr(l.x, l.y - 2, l.w, 3, 1.5),
      ctx.fill(),
      e && meander(l.x - 8, l.y + 12, l.w + 16, 14),
      (ctx.fillStyle = e ? "#7FB58C" : "#9C6CD0"),
      ctx.beginPath(),
      ctx.moveTo(l.x + 42, l.y + 2),
      ctx.lineTo(l.x + 86, l.y + 2),
      ctx.lineTo(l.x + 86, l.y + 28),
      ctx.lineTo(l.x + 64, l.y + 38),
      ctx.lineTo(l.x + 42, l.y + 28),
      ctx.closePath(),
      ctx.fill(),
      (ctx.fillStyle = "#E8B04A"),
      circ(l.x + 64, l.y + 16, 4),
      rr(l.x + 63, l.y + 20, 2, 18, 1),
      ctx.fill(),
      e)
    )
      for (const [t, e] of [
        [l.x + 16, 1],
        [l.x + l.w - 16, -1],
      ])
        ((ctx.fillStyle = "#6FA884"),
          rr(t - 12, l.y - 6, 24, 6, 2),
          ctx.fill(),
          (ctx.fillStyle = "#8FCB9F"),
          ell(t, l.y - 14, 10, 8),
          circ(t + 6 * e, l.y - 24, 7),
          ctx.beginPath(),
          ctx.moveTo(t - 8 * e, l.y - 14),
          ctx.quadraticCurveTo(t - 16 * e, l.y - 26, t - 10 * e, l.y - 30),
          ctx.lineTo(t - 6 * e, l.y - 18),
          ctx.fill(),
          (ctx.fillStyle = "#BFE3C8"),
          circ(t + 8 * e, l.y - 26, 2.4),
          (ctx.fillStyle = "#4E7A5E"),
          circ(t + 9 * e, l.y - 25, 1));
    else
      for (const t of [l.x + 16, l.x + l.w - 16])
        ((ctx.fillStyle = "#7E5EA8"),
          rr(t - 7, l.y - 12, 14, 12, 2),
          ctx.fill(),
          (ctx.fillStyle = "rgba(230,210,255,.4)"),
          circ(t, l.y - 26, 14 + 1.5 * Math.sin(2 * T + t)),
          (ctx.fillStyle = "#C9A6F3"),
          ctx.beginPath(),
          ctx.moveTo(t, l.y - 38),
          ctx.lineTo(t + 7, l.y - 26),
          ctx.lineTo(t, l.y - 12),
          ctx.lineTo(t - 7, l.y - 26),
          ctx.closePath(),
          ctx.fill(),
          (ctx.fillStyle = "#F2E8FF"),
          ctx.beginPath(),
          ctx.moveTo(t, l.y - 38),
          ctx.lineTo(t - 7, l.y - 26),
          ctx.lineTo(t, l.y - 24),
          ctx.closePath(),
          ctx.fill());
  } else {
    ((ctx.fillStyle = e ? "#E8D2B8" : "#CDAEE4"),
      ctx.fillRect(l.x, l.y, l.w, 400),
      (ctx.strokeStyle = e ? "#D6BC9A" : "#B897D6"),
      (ctx.lineWidth = 1));
    for (let t = l.x; t < l.x + l.w; t += 40)
      (ctx.beginPath(), ctx.moveTo(t, l.y), ctx.lineTo(t - 30, l.y + 300), ctx.stroke());
    for (let t = l.y + 22; t < l.y + 300; t += 26 + 0.2 * (t - l.y))
      (ctx.beginPath(), ctx.moveTo(l.x, t), ctx.lineTo(l.x + l.w, t), ctx.stroke());
  }
}
function altarFront(t) {
  if (
    ((ctx.fillStyle = "#fff"),
    (ctx.font = "700 10px Roboto,Arial,sans-serif"),
    (ctx.textAlign = "center"),
    ctx.fillText("◀ wyjście", 30, 256),
    (ctx.textAlign = "left"),
    "altarL" === t.style)
  )
    for (const [t, l] of [
      [40, 232],
      [320, 232],
      [110, 236],
      [250, 236],
    ])
      for (let e = 0; e < 3; e++) blossom(t + 8 * e, l - 4 + (e % 2) * 3, 3.6, "#C58BEB", "#F7E8FF");
}
function slY(t, l) {
  if ("rope" === t.t) return ropeY(t, l);
  if ("bridge" !== t.t) return t.y;
  const e = Math.max(0, Math.min(1, (l - t.x) / t.w));
  return t.y - t.arch * Math.sin(Math.PI * e);
}
function buildKoi(t) {
  const l = ("number" == typeof t.id ? t.id : 0) % 2 == 1,
    e = (t, e) => (l ? W - t - (e || 0) : t),
    c = {
      style: "koi",
      d: t,
      W: 360,
      H: 1e3,
      pl: [],
      drops: [],
      movs: [],
      spikes: [],
      shrooms: [],
      falls: [],
      cheese: [],
      cps: [],
      edges: [],
      water: 958,
      t: 0,
      dead: 0,
      cam: { x: 0, y: 0 },
      title: "Ogród koi",
      labCol: "rgba(194,80,126,.92)",
      chestId: t.id,
      tipK: "koi",
      tip: "Ogród koi! Liście lotosu toną, a wodospad ściąga w dół – wespnij się do kapliczki.",
    },
    o = (t, l, o, i) => {
      const a = { x: e(t, o), y: l, w: o, t: i || "isle" };
      return (c.pl.push(a), a);
    };
  slMkBot(o(-40, 930, 160, "ground"), 70);
  for (const t of [140, 214]) {
    const l = DROP(e(t, 46), 950, 46);
    ((l.lily = 1), c.drops.push(l));
  }
  (slMkBot(o(280, 880, 80)),
    c.drops.push(DROP(e(170, 62), 810, 62)),
    slMkBot(o(40, 740, 90)),
    c.spikes.push({ x: e(44, 28), y: 740, w: 28 }),
    c.pl.push({ x: e(120, 180), y: 690, w: 180, t: "bridge", arch: 30 }),
    c.falls.push({ x: e(230, 22), y: 420, w: 22, h: 540 }),
    slMkBot(o(284, 610, 76)),
    c.drops.push(DROP(e(170, 60), 540, 60)));
  const i = o(30, 470, 96);
  (slMkBot(i), c.cps.push({ p: i, x: l ? 300 - P.w : 60 }));
  const a = {
    x0: e(120, 56),
    x: e(120, 56),
    y: 395,
    w: 56,
    ax: l ? -100 : 100,
    sp: 1.35,
    ph: 0,
    dx: 0,
    dy: 0,
    t: "isle",
  };
  (slMkBot(a, 22),
    c.movs.push(a),
    slMkBot(o(270, 330, 80)),
    c.spikes.push({ x: e(300, 24), y: 330, w: 24 }),
    c.drops.push(DROP(e(150, 60), 260, 60)),
    slMkBot(o(30, 195, 80)),
    slMkBot(o(140, 125, 56), 26),
    o(226, 88, 170, "shrine"));
  for (const t of c.pl)
    t.lv && (t.lv = t.lv.filter(([t]) => !c.spikes.some((l) => t > l.x - 14 && t < l.x + l.w + 14)));
  ((c.chestX = e(300)), (c.chestY = 88), (c.chestOpen = chestsOpen.includes(t.id)));
  for (const [t, l] of [
    [163, 920],
    [237, 920],
    [320, 858],
    [200, 786],
    [100, 716],
    [210, 640],
    [320, 586],
    [200, 516],
    [60, 446],
    [170, 372],
    [285, 306],
    [180, 236],
    [70, 172],
    [168, 102],
  ])
    c.cheese.push({ x: e(t), y: l, got: !1 });
  c.cp = { x: e(40, P.w), y: 930 - P.h };
  const r = () => slGo(() => slBackDoor(t));
  return (
    c.edges.push(
      { side: l ? "R" : "L", y0: 900, y1: 950, fn: r },
      { side: l ? "L" : "R", y0: 60, y1: 92, fn: r },
    ),
    (c.deco = {
      M: l,
      toro: [
        [e(70), 930],
        [e(330), 880],
        [e(70), 195],
      ],
      sak: [
        [l ? 370 : -10, 300],
        [l ? -10 : 370, 560],
        [l ? 370 : -10, 820],
        [l ? -10 : 370, 120],
      ],
    }),
    c
  );
}
function thicket(t, l, e, c) {
  c = c || 1;
  const o = rng(Math.abs(0 | e) + 5);
  (ctx.save(), ctx.translate(t, l), ctx.scale(c, c), (ctx.fillStyle = "rgba(170,190,150,.55)"));
  for (let t = 0; t < 7; t++) circ(22 * t - 66, 10 + 8 * o(), 22 + 8 * o());
  ((ctx.strokeStyle = "rgba(120,150,96,.7)"), (ctx.lineWidth = 4));
  for (const t of [-40, -28, 34, 46]) {
    (ctx.beginPath(),
      ctx.moveTo(t, 70),
      ctx.lineTo(t + 6 * o() - 3, -70),
      ctx.stroke(),
      (ctx.fillStyle = "rgba(150,176,120,.7)"));
    for (let l = -50; l < 60; l += 22)
      (rr(t - 3, l, 6, 2.4, 1),
        ctx.fill(),
        ctx.save(),
        ctx.translate(t, l),
        ctx.rotate(t < 0 ? -0.7 : 0.7),
        ell(t < 0 ? -8 : 8, 0, 9, 2.6),
        ctx.restore());
  }
  for (const [t, l, e, c] of [
    ["#9DB884", 26, 6, 20],
    ["#86A86E", 40, 7, 18],
    ["#6E9358", 54, 8, 16],
  ]) {
    ctx.fillStyle = t;
    for (let t = 0; t < e; t++) circ(t * (128 / (e - 1)) - 64 + 8 * o() - 4, l + 6 * o(), c + 6 * o());
  }
  ctx.fillStyle = "rgba(255,255,255,.18)";
  for (let t = 0; t < 6; t++) ell(20 * t - 50, 30 + 20 * o(), 5, 2.4, -0.4);
  for (let t = 0; t < 5; t++) {
    const l = 100 * o() - 50,
      e = 34 + 24 * o();
    ctx.fillStyle = ["#F7B6CF", "#FFFFFF", "#E9A6C6"][t % 3];
    for (let t = 0; t < 5; t++) {
      const c = 1.2566 * t;
      circ(l + 2.4 * Math.cos(c), e + 2.4 * Math.sin(c), 1.8);
    }
    ((ctx.fillStyle = "#F2C14E"), circ(l, e, 1));
  }
  ctx.restore();
}
function koiBG(t) {
  const l = ctx.createLinearGradient(0, 0, 0, VH);
  (l.addColorStop(0, "#EADAF0"),
    l.addColorStop(0.5, "#E2CBE8"),
    l.addColorStop(1, "#E9CCDD"),
    (ctx.fillStyle = l),
    ctx.fillRect(0, 0, VW, VH));
  const e = 0.4 * -t.cam.y;
  (ctx.save(), ctx.translate(0, e));
  for (let t = 0; t < 6; t++) {
    const l = 76 * t - 30;
    ((ctx.fillStyle = "rgba(246,236,246,.55)"),
      ctx.fillRect(l + 12, -100, 64, 1400),
      (ctx.fillStyle = "rgba(110,74,58,.42)"),
      rr(l, -100, 12, 1400, 2),
      ctx.fill(),
      (ctx.strokeStyle = "rgba(110,74,58,.13)"),
      (ctx.lineWidth = 2));
    for (let t = -80; t < 1300; t += 48)
      (ctx.beginPath(), ctx.moveTo(l + 12, t), ctx.lineTo(l + 76, t), ctx.stroke());
    for (const t of [30, 52])
      (ctx.beginPath(), ctx.moveTo(l + t, -100), ctx.lineTo(l + t, 1300), ctx.stroke());
  }
  for (const [t, l] of [
    [200, 180],
    [120, 620],
  ]) {
    ((ctx.fillStyle = "rgba(138,90,68,.7)"),
      circ(t, l, 72),
      ctx.save(),
      ctx.beginPath(),
      ctx.arc(t, l, 64, 0, 6.283),
      ctx.clip());
    const e = ctx.createLinearGradient(0, l - 64, 0, l + 64);
    (e.addColorStop(0, "#F6EAF4"),
      e.addColorStop(1, "#E8E0EC"),
      (ctx.fillStyle = e),
      ctx.fillRect(t - 64, l - 64, 128, 128),
      thicket(t, l, 7 * t + l),
      ctx.restore(),
      (ctx.strokeStyle = "rgba(138,90,68,.7)"),
      (ctx.lineWidth = 3),
      ctx.beginPath(),
      ctx.moveTo(t - 64, l + 10),
      ctx.lineTo(t + 64, l + 10),
      ctx.moveTo(t + 20, l - 64),
      ctx.lineTo(t + 20, l + 64),
      ctx.stroke(),
      sakCanopy(t - 40, l + 40, 0.8));
  }
  (ctx.restore(), (ctx.fillStyle = "rgba(255,236,240,.75)"));
  for (let t = 0; t < 16; t++) {
    const l = (53 * t + 14 * T * ((t % 3) + 1)) % VW,
      e = (97 * t + 22 * T * ((t % 2) + 1)) % VH;
    (ctx.save(), ctx.translate(l, e), ctx.rotate(T + t), ell(0, 0, 3, 1.8), ctx.restore());
  }
}
function koiBack(t) {
  ((ctx.fillStyle = "rgba(96,64,72,.10)"), ctx.fillRect(-OX - 40, t.cam.y - 40, W + 2 * OX + 80, VH + 80));
  const l = -OX - 40,
    e = W + OX + 40;
  ((ctx.fillStyle = "#7A4A3A"),
    ctx.fillRect(l, -400, e - l, 330),
    (ctx.fillStyle = "#8A5A44"),
    ctx.fillRect(l, -80, e - l, 14));
  for (let t = -30; t < 400; t += 48) wisteria(t, -66, 24 + ((13 * t) % 28), C.lav, "#CBB7F2");
  for (const [c, o] of t.deco.sak) {
    const t = c < 180;
    ((ctx.fillStyle = "#6A3F55"),
      ctx.beginPath(),
      ctx.moveTo(t ? l : e, o + 60),
      ctx.quadraticCurveTo(c + (t ? 30 : -30), o + 40, c + (t ? 40 : -40), o),
      ctx.lineTo(c + (t ? 48 : -48), o + 6),
      ctx.quadraticCurveTo(c + (t ? 36 : -36), o + 52, t ? l : e, o + 80),
      ctx.closePath(),
      ctx.fill(),
      sakCanopy(c + (t ? 36 : -36), o - 6, 1.6),
      sakCanopy(c + (t ? 6 : -6), o + 30, 1.3, ["#EBA9C9", "#F2C2D8", "#DD94BB"]));
  }
  for (const [l, e] of [
    [M_(t, 58), 360],
    [M_(t, 300), 760],
  ]) {
    ((ctx.fillStyle = "#8A5A44"),
      rr(l - 16, e - 90, 32, 5, 2),
      ctx.fill(),
      (ctx.fillStyle = "#A98ACB"),
      ctx.beginPath(),
      ctx.moveTo(l - 13, e - 85),
      ctx.lineTo(l + 13, e - 85),
      ctx.lineTo(l + 13, e - 26),
      ctx.lineTo(l, e - 18),
      ctx.lineTo(l - 13, e - 26),
      ctx.closePath(),
      ctx.fill(),
      (ctx.fillStyle = "#F7F0EC"),
      ell(l, e - 62, 4, 9, 0.5),
      (ctx.fillStyle = "#F2A23C"),
      circ(l - 1, e - 64, 2.2),
      (ctx.strokeStyle = "#E9D5FA"),
      (ctx.lineWidth = 1.2));
    for (let t = 0; t < 3; t++) (ctx.beginPath(), ctx.arc(l, e - 30, 4 + 3 * t, Math.PI, 0), ctx.stroke());
  }
  {
    const l = M_(t, 334),
      e = t.deco.M ? -1 : 1;
    ((ctx.fillStyle = "#6E5A78"),
      ctx.beginPath(),
      ctx.moveTo(l - 26 * e, t.water + 10),
      ctx.lineTo(l - 20 * e, 640),
      ctx.lineTo(l + 60 * e, 600),
      ctx.lineTo(l + 60 * e, t.water + 10),
      ctx.closePath(),
      ctx.fill(),
      (ctx.fillStyle = "#8A7598"),
      ctx.beginPath(),
      ctx.moveTo(l - 20 * e, 640),
      ctx.lineTo(l + 60 * e, 600),
      ctx.lineTo(l + 60 * e, 630),
      ctx.lineTo(l - 14 * e, 668),
      ctx.closePath(),
      ctx.fill());
    for (const [e, c, o] of [
      [630, 770, 18],
      [790, 900, 22],
      [912, t.water, 26],
    ]) {
      const t = l - o / 2;
      ((ctx.fillStyle = "rgba(154,211,240,.9)"),
        rr(t, e, o, c - e, 6),
        ctx.fill(),
        (ctx.fillStyle = "rgba(235,248,255,.85)"));
      for (let l = 0; l < 3; l++) {
        const i = t + 3 + l * (o / 3);
        for (let t = e + ((120 * T + 30 * l) % 34) - 34; t < c; t += 34)
          (rr(i, Math.max(e, t), 2.2, 14, 1.1), ctx.fill());
      }
      ((ctx.fillStyle = "rgba(255,255,255,.75)"),
        ell(l, c + 2, 0.8 * o, 5),
        (ctx.fillStyle = "#A9C45A"),
        rr(t - 8, e - 6, o + 16, 7, 3.5),
        ctx.fill());
    }
    const c = M_(t, 350),
      o = t.water - 14;
    (ctx.save(),
      ctx.translate(c, o),
      ctx.rotate(0.8 * t.t * e),
      (ctx.strokeStyle = "#7A4A2E"),
      (ctx.lineWidth = 4),
      ctx.beginPath(),
      ctx.arc(0, 0, 30, 0, 6.283),
      ctx.stroke(),
      (ctx.lineWidth = 3));
    for (let t = 0; t < 8; t++)
      (ctx.rotate(0.785),
        ctx.beginPath(),
        ctx.moveTo(0, 0),
        ctx.lineTo(0, -30),
        ctx.stroke(),
        (ctx.fillStyle = "#9A6648"),
        rr(-5, -36, 10, 8, 2),
        ctx.fill());
    ((ctx.fillStyle = "#E8B04A"), circ(0, 0, 5), ctx.restore());
  }
  for (const l of t.falls) {
    ((ctx.fillStyle = "rgba(154,211,240,.9)"),
      rr(l.x, l.y, l.w, l.h, 6),
      ctx.fill(),
      (ctx.fillStyle = "rgba(235,248,255,.85)"));
    for (let t = 0; t < 3; t++) {
      const e = l.x + 3 + 7 * t;
      for (let c = l.y + ((130 * T + 40 * t) % 40) - 40; c < l.y + l.h; c += 40)
        (rr(e, Math.max(l.y, c), 2.4, 18, 1.2), ctx.fill());
    }
    ((ctx.fillStyle = "#7A6A80"),
      rr(l.x - 10, l.y - 10, l.w + 20, 14, 7),
      ctx.fill(),
      (ctx.fillStyle = "#B9CC5A"),
      rr(l.x - 10, l.y - 12, l.w + 20, 5, 2.5),
      ctx.fill(),
      (ctx.fillStyle = "rgba(255,255,255,.7)"),
      ell(l.x + l.w / 2, t.water + 2, l.w + 4, 7));
  }
}
function M_(t, l) {
  return t.deco.M ? W - l : l;
}
function koiIsle(t) {
  const l = t.x - t.bx0;
  (ctx.save(),
    ctx.translate(l, 0),
    (ctx.fillStyle = "#6E5A78"),
    ctx.beginPath(),
    ctx.moveTo(t.bx0 + 2, t.y + 2),
    ctx.lineTo(t.bx0 + t.w - 2, t.y + 2));
  for (let l = t.bot.length - 1; l >= 0; l--) ctx.lineTo(t.bot[l][0], t.bot[l][1]);
  (ctx.closePath(), ctx.fill());
  const e = t.bot.length,
    c = Math.max(1, Math.floor(0.35 * e));
  ((ctx.fillStyle = "#8A7598"),
    ctx.beginPath(),
    ctx.moveTo(t.bx0 + 2, t.y + 4),
    ctx.lineTo(t.bot[c][0], t.y + 4),
    ctx.lineTo(t.bot[c][0] - 4, t.bot[c][1] - 6));
  for (let l = c - 1; l >= 0; l--) ctx.lineTo(t.bot[l][0] + (l ? 0 : 3), t.bot[l][1] - 4);
  (ctx.closePath(), ctx.fill());
  for (const l of t.vin)
    ((ctx.strokeStyle = "#6E9F5A"),
      (ctx.lineWidth = 1.4),
      ctx.beginPath(),
      ctx.moveTo(l.x, t.y + 6),
      ctx.lineTo(l.x + 2 * Math.sin(T + l.ph), t.y + 6 + 0.7 * l.l),
      ctx.stroke(),
      blossom(l.x + 2 * Math.sin(T + l.ph), t.y + 8 + 0.7 * l.l, 3.2));
  ((ctx.fillStyle = "#A9C45A"), rr(t.bx0 - 4, t.y - 4, t.w + 8, 10, 5), ctx.fill());
  for (const l of t.drip) (rr(l[0], t.y + 3, 5, l[1] + 2, 2.5), ctx.fill());
  ((ctx.fillStyle = "#D2E27E"), rr(t.bx0 - 1, t.y - 4, t.w + 2, 3.5, 1.7), ctx.fill());
  for (const [l, e] of t.lv)
    (grass(l - 6, t.y - 1, 0.6, "#7FA84A"),
      blossom(l - 4, t.y - 6 * e, 3.4),
      blossom(l + 3, t.y - 4 * e, 2.8, "#FFFFFF"),
      blossom(l, t.y - 10 * e, 2.6, "#F9CDE0"));
  ctx.restore();
}
function koiBridge(t) {
  const l = [];
  for (let e = 0; e <= 20; e++) {
    const c = t.x + (t.w * e) / 20;
    l.push([c, slY(t, c)]);
  }
  ctx.fillStyle = "#8A3A34";
  for (const l of [t.x + 30, t.x + t.w - 38]) (rr(l, slY(t, l) + 6, 8, 80, 2), ctx.fill());
  ((ctx.fillStyle = "#C8433E"), ctx.beginPath(), ctx.moveTo(l[0][0], l[0][1] - 2));
  for (const [t, e] of l) ctx.lineTo(t, e - 2);
  for (let t = l.length - 1; t >= 0; t--) ctx.lineTo(l[t][0], l[t][1] + 10);
  (ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#E06A5E"),
    ctx.beginPath(),
    ctx.moveTo(l[0][0], l[0][1] - 2));
  for (const [t, e] of l) ctx.lineTo(t, e - 2);
  for (let t = l.length - 1; t >= 0; t--) ctx.lineTo(l[t][0], l[t][1] + 1);
  (ctx.closePath(), ctx.fill(), (ctx.strokeStyle = "#C8433E"), (ctx.lineWidth = 3), ctx.beginPath());
  for (const [t, e] of l) ctx.lineTo(t, e - 22);
  (ctx.stroke(), (ctx.lineWidth = 2), ctx.beginPath());
  for (const [t, e] of l) ctx.lineTo(t, e - 12);
  ctx.stroke();
  for (let t = 0; t <= 20; t += 4) {
    const [e, c] = l[t];
    ((ctx.fillStyle = "#B23A36"),
      rr(e - 2.5, c - 26, 5, 24, 1.5),
      ctx.fill(),
      (ctx.fillStyle = "#E8B04A"),
      circ(e, c - 28, 3.4));
  }
}
function koiShrine(t, l) {
  (l.deco.M ? (t.x, t.w) : t.x,
    (ctx.fillStyle = "#B8ABA8"),
    rr(t.x, t.y, t.w, 22, 4),
    ctx.fill(),
    (ctx.fillStyle = "#D6CBC6"),
    rr(t.x, t.y - 2, t.w, 7, 3),
    ctx.fill(),
    (ctx.fillStyle = "#8E7F86"),
    ctx.beginPath(),
    ctx.moveTo(t.x + 8, t.y + 22),
    ctx.lineTo(t.x + t.w - 8, t.y + 22),
    ctx.lineTo(t.x + 0.55 * t.w, t.y + 60),
    ctx.lineTo(t.x + 0.3 * t.w, t.y + 48),
    ctx.closePath(),
    ctx.fill());
  const e = l.chestX;
  ((ctx.fillStyle = "#C8433E"),
    rr(e - 58, t.y - 82, 9, 82, 2),
    ctx.fill(),
    rr(e + 49, t.y - 82, 9, 82, 2),
    ctx.fill(),
    (ctx.fillStyle = "#E8D2E8"),
    circ(e, t.y - 52, 30),
    (ctx.strokeStyle = "#C9A6E0"),
    (ctx.lineWidth = 1.4));
  for (let l = 0; l < 3; l++) (ctx.beginPath(), ctx.arc(e, t.y - 36, 8 + 6 * l, Math.PI, 0), ctx.stroke());
  ((ctx.fillStyle = "#F7F0EC"),
    ell(e + 4, t.y - 60, 12, 5, -0.5),
    (ctx.fillStyle = "#F2A23C"),
    circ(e - 2, t.y - 58, 3),
    circ(e + 8, t.y - 63, 2.4),
    (ctx.fillStyle = "#3E3F66"),
    ctx.beginPath(),
    ctx.moveTo(e - 80, t.y - 80),
    ctx.quadraticCurveTo(e - 60, t.y - 90, e - 40, t.y - 104),
    ctx.lineTo(e + 40, t.y - 104),
    ctx.quadraticCurveTo(e + 60, t.y - 90, e + 80, t.y - 80),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#C8433E"),
    rr(e - 66, t.y - 86, 132, 8, 2),
    ctx.fill(),
    (ctx.fillStyle = "#E8B04A"),
    circ(e, t.y - 108, 4),
    rr(e - 40, t.y - 106, 80, 3, 1),
    ctx.fill());
  for (const l of [e - 44, e + 44])
    ((ctx.fillStyle = "rgba(255,214,120,.25)"),
      circ(l, t.y - 12, 14),
      (ctx.fillStyle = "#6E4434"),
      rr(l - 7, t.y - 22, 14, 22, 2),
      ctx.fill(),
      (ctx.fillStyle = "#FFD866"),
      rr(l - 5, t.y - 19, 10, 16, 2),
      ctx.fill());
}
function toro(t, l) {
  ((ctx.fillStyle = "#A69DA2"),
    rr(t - 4, l - 26, 8, 26, 2),
    ctx.fill(),
    rr(t - 9, l - 4, 18, 4, 2),
    ctx.fill(),
    (ctx.fillStyle = "#C2BABE"),
    rr(t - 9, l - 36, 18, 12, 3),
    ctx.fill(),
    (ctx.fillStyle = "rgba(255,214,120,.35)"),
    circ(t, l - 30, 10),
    (ctx.fillStyle = "#FFD866"),
    rr(t - 4, l - 33, 8, 6, 2),
    ctx.fill(),
    (ctx.fillStyle = "#8E8589"),
    ctx.beginPath(),
    ctx.moveTo(t - 14, l - 36),
    ctx.lineTo(t + 14, l - 36),
    ctx.lineTo(t + 4, l - 46),
    ctx.lineTo(t - 4, l - 46),
    ctx.closePath(),
    ctx.fill(),
    circ(t, l - 48, 2.6));
}
function koiFront(t) {
  for (const [l, e] of t.deco.toro) toro(l, e);
  (t.deco.M,
    (ctx.fillStyle = "#fff"),
    (ctx.font = "700 10px Roboto,Arial,sans-serif"),
    (ctx.textAlign = "center"),
    ctx.fillText(t.deco.M ? "◀ wyjście" : "wyjście ▶", t.deco.M ? 36 : 324, -30),
    ctx.fillText(t.deco.M ? "▶" : "◀", t.deco.M ? 348 : 12, 900),
    (ctx.textAlign = "left"),
    (ctx.fillStyle = "rgba(93,180,216,.86)"),
    ctx.beginPath(),
    ctx.moveTo(-OX - 40, t.H + 200));
  for (let l = -OX - 40; l <= W + OX + 40; l += 8) ctx.lineTo(l, t.water + 2.2 * Math.sin(0.05 * l + 2 * T));
  (ctx.lineTo(W + OX + 40, t.H + 200), ctx.fill(), (ctx.fillStyle = "rgba(225,244,255,.6)"));
  for (let l = -OX; l < W + OX; l += 42)
    (rr(l + ((14 * T) % 42) * 0.5, t.water + 9, 16, 2.2, 1.1), ctx.fill());
  for (let l = 0; l < 4; l++)
    koi(
      ((((22 * T * (l % 2 ? 1 : -1) + 120 * l) % 440) + W + 80) % 440) - 40,
      t.water + 20 + 6 * l,
      l % 2 ? 1 : -1,
      l % 2 ? "#F2A23C" : "#F6F0E6",
    );
  (lotus(M_(t, 60), t.water + 4, 1), lotus(M_(t, 330), t.water + 3, 0.9));
}
function drawLily(t) {
  if ("gone" === t.st) return;
  const l = "shake" === t.st ? 0.8 * Math.sin(30 * T) : 0,
    e = t.x + t.w / 2 + l,
    c = t.y + 3;
  ((ctx.fillStyle = "#5FA84A"),
    ell(e, c + 1, t.w / 2 + 2, 6),
    (ctx.fillStyle = "#7CC862"),
    ctx.beginPath(),
    ctx.ellipse(e, c, t.w / 2, 5, 0, 0.25, 2 * Math.PI - 0.05),
    ctx.lineTo(e, c),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#9BDA7C"),
    ell(e - 6, c - 1, t.w / 4, 2),
    t.x % 2 < 1 && lotus(e + 8, c - 2, 0.7));
}
