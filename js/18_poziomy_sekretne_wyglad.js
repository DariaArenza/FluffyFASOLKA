// 18_poziomy_sekretne_wyglad.js — wygląd sekretnych poziomów: jaskinia wrzosowa, komnata, ogród koi, jaskinie, dekoracje
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
function buildHeather(t) {
  const l = "R" === t.side,
    e = ("number" == typeof t.id ? t.id : 0) % 2,
    c = (t, e) => (l ? W - t - (e || 0) : t),
    o = {
      style: "heather",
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
      title: "Jaskinia wrzosowa",
      chestId: t.id,
      tipK: "heath",
      tip: "Jaskinia wrzosowa! Wespnij się do skrzyni – woda i kryształy cofają do punktu kontrolnego.",
    },
    i = (t, l, e, i) => {
      const a = { x: c(t, e), y: l, w: e, t: i || "isle" };
      return (o.pl.push(a), a);
    };
  (slMkBot(i(-40, 940, 180, "ground"), 70),
    slMkBot(i(158, 878, 70)),
    slMkBot(i(254, 812, 98)),
    o.spikes.push({ x: c(e ? 258 : 304, 40), y: 812, w: 40 }),
    o.drops.push(DROP(c(166, 62), 738, 62)),
    slMkBot(i(24, 668, 88)),
    o.shrooms.push({ x: c(62), y: 668, sq: 0 }),
    o.falls.push({ x: c(116, 24), y: 300, w: 24, h: 670 }),
    slMkBot(i(12, 470, 86)),
    o.drops.push(DROP(c(152, 60), 408, 60)));
  const a = i(244, 340, 108);
  (slMkBot(a),
    o.spikes.push({ x: c(e ? 300 : 286, 26), y: 340, w: 26 }),
    o.cps.push({ p: a, x: l ? 110 - P.w : 250 }));
  const r = {
    x0: c(92, 56),
    x: c(92, 56),
    y: 262,
    w: 56,
    ax: l ? -84 : 84,
    sp: e ? 1.6 : 1.25,
    ph: 0,
    dx: 0,
    dy: 0,
    t: "isle",
  };
  (slMkBot(r, 22),
    o.movs.push(r),
    o.drops.push(DROP(c(26, 62), 190, 62)),
    slMkBot(i(134, 120, 50), 26),
    o.spikes.push(...(e ? [{ x: c(134, 14), y: 120, w: 14 }] : [])),
    (i(226, 86, 160, "stone").x = l ? -26 : 226),
    (o.chestX = c(300)),
    (o.chestY = 86),
    (o.chestOpen = chestsOpen.includes(t.id)));
  for (const [t, l] of [
    [198, 856],
    [322, 790],
    [196, 714],
    [56, 620],
    [52, 446],
    [180, 384],
    [300, 318],
    [60, 166],
    [158, 96],
  ])
    o.cheese.push({ x: c(t), y: l, got: !1 });
  o.cheese.push({ x: c(128), y: 560, got: !1 });
  for (const t of o.pl)
    t.lv && (t.lv = t.lv.filter(([t]) => !o.spikes.some((l) => t > l.x - 14 && t < l.x + l.w + 14)));
  o.cp = { x: c(40, P.w), y: 940 - P.h };
  const x = () => slGo(() => slBackDoor(t));
  return (
    o.edges.push(
      { side: l ? "R" : "L", y0: 900, y1: 960, fn: x },
      { side: l ? "L" : "R", y0: 60, y1: 90, fn: x },
    ),
    (o.deco = {
      lant: [
        [0, 420, 1],
        [W, 612, -1],
        [0, 170, 1],
        [W, 300, -1],
      ],
      crys: [
        [8, 700, 1.4],
        [352, 520, 1.2],
        [10, 330, 1],
        [350, 880, 1.5],
        [352, 140, 1.1],
      ],
      wis: [20, 64, 110, 150, 196, 236, 280, 322, 350],
      crates: [
        [c(176, 22), 878],
        [c(30, 22), 470],
        [c(254, 22), 340],
        [l ? 270 : 68, 940],
      ],
      arch: [180, 620],
    }),
    o
  );
}
function heatherBG(t) {
  const l = ctx.createLinearGradient(0, 0, 0, VH);
  (l.addColorStop(0, "#2A1F5E"),
    l.addColorStop(1, "#3A2C78"),
    (ctx.fillStyle = l),
    ctx.fillRect(0, 0, VW, VH),
    caveBackdrop(t, ["#32276E", "#2B2163", "rgba(181,151,232,.22)", "rgba(120,96,210,.07)"]));
  {
    const l = 0.2 * -t.cam.y;
    for (const [t, e, c] of [
      [0.3 * VW, 120, 420],
      [0.72 * VW, 520, 380],
    ]) {
      const o = e + l;
      if (!(o > VH || o + c < 0)) {
        ((ctx.fillStyle = "rgba(160,170,240,.22)"),
          rr(t - 7, o, 14, c, 6),
          ctx.fill(),
          (ctx.fillStyle = "rgba(220,226,255,.28)"));
        for (let l = 0; l < 2; l++)
          for (let e = o + ((60 * T + 20 * l) % 30) - 30; e < o + c; e += 30)
            (rr(t - 4 + 5 * l, Math.max(o, e), 2, 12, 1), ctx.fill());
        ((ctx.fillStyle = "rgba(220,226,255,.22)"),
          ell(t, o + c, 16, 5),
          (ctx.fillStyle = "#2B2163"),
          rr(t - 16, o - 8, 32, 12, 6),
          ctx.fill());
      }
    }
    const e = 0.33 * -t.cam.y;
    for (const [t, l] of [
      [0.5 * VW, 300],
      [0.4 * VW, 760],
    ]) {
      const c = l + e;
      c < -120 ||
        c > VH + 60 ||
        ((ctx.fillStyle = "rgba(58,44,120,.85)"),
        archPath(t, c, 40, 50),
        ctx.fill(),
        (ctx.fillStyle = "rgba(36,28,86,.9)"),
        archPath(t, c, 28, 46),
        ctx.fill(),
        (ctx.fillStyle = "rgba(70,54,140,.85)"),
        rr(t - 50, c - 4, 100, 10, 3),
        ctx.fill(),
        rr(t - 46, c - 96, 18, 92, 3),
        ctx.fill(),
        rr(t + 28, c - 82, 18, 78, 3),
        ctx.fill(),
        (ctx.fillStyle = "rgba(217,198,250,.35)"),
        circ(t, c - 24, 10));
    }
  }
  (ctx.save(), (ctx.globalAlpha = 0.07 + 0.02 * Math.sin(0.7 * T)), (ctx.fillStyle = "#E6D2FF"));
  for (let t = 0; t < 4; t++) {
    const l = 0.42 * VW + 26 * t;
    (ctx.beginPath(),
      ctx.moveTo(l, 0),
      ctx.lineTo(l + 18, 0),
      ctx.lineTo(l - 60 + 40 * t, VH),
      ctx.lineTo(l - 110 + 40 * t, VH),
      ctx.fill());
  }
  (ctx.restore(), (ctx.fillStyle = "rgba(230,210,255,.6)"));
  for (let t = 0; t < 14; t++)
    circ(
      (61 * t + 6 * T * ((t % 3) + 1)) % VW,
      (((97 * t - 10 * T * ((t % 2) + 1)) % VH) + VH) % VH,
      1 + (t % 3) * 0.5,
    );
}
function heatherBack(t) {
  const l = -OX - 40,
    e = W + OX + 40;
  {
    const [l, e] = t.deco.arch;
    ((ctx.fillStyle = "rgba(78,60,140,.7)"),
      archPath(l, e + 120, 70, 70),
      ctx.fill(),
      (ctx.fillStyle = "rgba(44,32,96,.8)"),
      archPath(l, e + 120, 48, 62),
      ctx.fill(),
      (ctx.fillStyle = "rgba(78,60,140,.7)"));
    for (let t = 0; t < 7; t++) {
      const c = Math.PI + (t * Math.PI) / 6;
      (rr(l + 60 * Math.cos(c) - 7, e + 50 + 60 * Math.sin(c) - 6, 14, 12, 3), ctx.fill());
    }
    ((ctx.fillStyle = "rgba(217,198,250,.5)"),
      drawCrystalShape(l, e + 108, 1.3),
      (ctx.fillStyle = "rgba(78,60,140,.55)"),
      archPath(250, 240, 30, 40),
      ctx.fill(),
      (ctx.fillStyle = "rgba(44,32,96,.6)"),
      archPath(250, 240, 18, 34),
      ctx.fill());
  }
  for (const l of t.falls) {
    ((ctx.fillStyle = "rgba(150,170,245,.85)"),
      rr(l.x, l.y, l.w, l.h, 6),
      ctx.fill(),
      (ctx.fillStyle = "rgba(220,230,255,.75)"));
    for (let t = 0; t < 3; t++) {
      const e = l.x + 4 + 7 * t;
      for (let c = l.y + ((120 * T + 40 * t) % 40) - 40; c < l.y + l.h; c += 40)
        (rr(e, Math.max(l.y, c), 2.4, 18, 1.2), ctx.fill());
    }
    ((ctx.fillStyle = "#6E58A8"),
      rr(l.x - 8, l.y - 8, l.w + 16, 12, 6),
      ctx.fill(),
      (ctx.fillStyle = "#B9CC4E"),
      rr(l.x - 8, l.y - 10, l.w + 16, 5, 2.5),
      ctx.fill(),
      (ctx.fillStyle = "rgba(230,236,255,.6)"),
      ell(l.x + l.w / 2, t.water + 2, l.w, 6));
  }
  (rockWall(t, 0, ["#2A1E5A", "#3A2C7A", "#4A3A8E"], 4),
    rockWall(t, 1, ["#2A1E5A", "#3A2C7A", "#4A3A8E"], 4),
    (ctx.fillStyle = "#2A1E5A"),
    ctx.beginPath(),
    ctx.moveTo(l, -400),
    ctx.lineTo(e, -400));
  for (let t = e; t >= l; t -= 10)
    ctx.lineTo(t, -62 + rEdge(t, 3.3, 8) + 14 * Math.max(0, Math.sin(0.09 * t)));
  (ctx.closePath(), ctx.fill());
  for (const [l, e, c] of t.deco.crys)
    ((ctx.fillStyle = "rgba(217,198,250,.14)"), circ(l, e, 16 * c), drawCrystalShape(l, e, c));
  for (const l of t.deco.wis) wisteria(l, -58, 26 + ((13 * l) % 30), C.lav, "#CBB7F2");
  for (const [l, e, c] of t.deco.lant) wallLantern(l, e, c);
  for (let l = -OX; l < W + OX; l += 70) ((ctx.fillStyle = "#4A3A8A"), ell(l + 20, t.water + 18, 40, 14));
  {
    const l = "R" === t.d.side ? 120 : 240,
      e = t.water + 6;
    ((ctx.fillStyle = "#5A4A98"),
      archPath(l, e, 46, 40),
      ctx.fill(),
      (ctx.fillStyle = "#2E2464"),
      archPath(l, e, 32, 36),
      ctx.fill(),
      (ctx.fillStyle = "#6E5CAE"));
    for (let t = 0; t < 7; t++) {
      const c = Math.PI + (t * Math.PI) / 6;
      (rr(l + 40 * Math.cos(c) - 6, e - 40 + 40 * Math.sin(c) - 5, 12, 10, 3), ctx.fill());
    }
    ((ctx.fillStyle = "rgba(217,198,250,.35)"),
      circ(l, e - 20, 30 + 2 * Math.sin(2 * T)),
      drawCrystalShape(l, e - 12, 1.4),
      drawCrystalShape(l - 16, e - 4, 0.8),
      drawCrystalShape(l + 16, e - 5, 0.9));
  }
  {
    const l = "R" === t.d.side ? 12 : 330,
      e = t.water - 120;
    ((ctx.fillStyle = "#5A4398"),
      rr(l - 22, e - 14, 44, 18, 8),
      ctx.fill(),
      (ctx.fillStyle = "#B4C84A"),
      rr(l - 22, e - 16, 44, 6, 3),
      ctx.fill(),
      (ctx.fillStyle = "rgba(150,170,245,.85)"),
      rr(l - 9, e, 18, 120, 6),
      ctx.fill(),
      (ctx.fillStyle = "rgba(220,230,255,.75)"));
    for (let c = 0; c < 2; c++)
      for (let o = e + ((120 * T + 30 * c) % 34) - 34; o < t.water; o += 34)
        (rr(l - 5 + 7 * c, Math.max(e, o), 2.4, 14, 1.2), ctx.fill());
    ((ctx.fillStyle = "rgba(240,244,255,.8)"), ell(l, t.water + 2, 18, 6));
  }
}
function heatherIsle(t) {
  const l = t.x - t.bx0;
  (ctx.save(),
    ctx.translate(l, 0),
    (ctx.fillStyle = "#5A4398"),
    ctx.beginPath(),
    ctx.moveTo(t.bx0 + 2, t.y + 2),
    ctx.lineTo(t.bx0 + t.w - 2, t.y + 2));
  for (let l = t.bot.length - 1; l >= 0; l--) ctx.lineTo(t.bot[l][0], t.bot[l][1]);
  (ctx.closePath(), ctx.fill());
  const e = t.bot.length,
    c = Math.max(1, Math.floor(0.35 * e));
  ((ctx.fillStyle = "#7458B6"),
    ctx.beginPath(),
    ctx.moveTo(t.bx0 + 2, t.y + 4),
    ctx.lineTo(t.bot[c][0], t.y + 4),
    ctx.lineTo(t.bot[c][0] - 4, t.bot[c][1] - 6));
  for (let l = c - 1; l >= 0; l--) ctx.lineTo(t.bot[l][0] + (l ? 0 : 3), t.bot[l][1] - 4);
  (ctx.closePath(), ctx.fill(), (ctx.fillStyle = "#4A3586"));
  for (let l = 1; l < e - 1; l += 2)
    (rr(t.bot[l][0] - 3, t.y + 12 + ((5 * l) % 10), 6, 0.45 * (t.bot[l][1] - t.y), 3), ctx.fill());
  for (const l of t.vin) drawVine({ x: l.x, y: t.y + 6, l: l.l, ph: l.ph }, "#6E9F5A", "#8CBF64");
  ((ctx.fillStyle = "#B4C84A"), rr(t.bx0 - 4, t.y - 4, t.w + 8, 10, 5), ctx.fill());
  for (const l of t.drip) (rr(l[0], t.y + 3, 5, l[1] + 3, 2.5), ctx.fill());
  ((ctx.fillStyle = "#D9E67A"), rr(t.bx0 - 1, t.y - 4, t.w + 2, 3.5, 1.7), ctx.fill());
  for (const [l, e] of t.lv)
    for (let c = 0; c < 5; c++)
      lavender(
        l - 8 + 4 * c,
        t.y - 1,
        (10 + (c % 2) * 5) * e,
        0.2 * (c - 2),
        c % 2 ? "#B48BEA" : "#C9A6F3",
        "#6E8F5A",
      );
  if (t.cr) {
    const [l, e] = t.cr;
    ((ctx.fillStyle = "rgba(217,198,250,.28)"),
      circ(l, t.y - 10 * e, 16 * e),
      ctx.save(),
      ctx.translate(l, t.y - 1),
      ctx.scale(e, e));
    for (const [t, l, e] of [
      [-7, 18, -0.35],
      [0, 26, 0],
      [7, 16, 0.35],
    ])
      (ctx.save(),
        ctx.translate(t, 0),
        ctx.rotate(e),
        (ctx.fillStyle = "#B28AF0"),
        ctx.beginPath(),
        ctx.moveTo(-4, 0),
        ctx.lineTo(-4, 0.7 * -l),
        ctx.lineTo(0, -l),
        ctx.lineTo(4, 0.7 * -l),
        ctx.lineTo(4, 0),
        ctx.closePath(),
        ctx.fill(),
        (ctx.fillStyle = "#E4D6FF"),
        ctx.beginPath(),
        ctx.moveTo(-4, 0),
        ctx.lineTo(-4, 0.7 * -l),
        ctx.lineTo(0, -l),
        ctx.lineTo(0, 0),
        ctx.closePath(),
        ctx.fill(),
        ctx.restore());
    ctx.restore();
  }
  ctx.restore();
}
function heatherStone(t) {
  ((ctx.fillStyle = "#7C67B4"),
    rr(t.x, t.y, t.w, 24, 4),
    ctx.fill(),
    (ctx.fillStyle = "#9C86CE"),
    rr(t.x, t.y - 2, t.w, 8, 3),
    ctx.fill(),
    (ctx.fillStyle = "#B7A4E0"),
    rr(t.x + 2, t.y - 2, t.w - 4, 3, 1.5),
    ctx.fill(),
    (ctx.strokeStyle = "#6A56A0"),
    (ctx.lineWidth = 1.4));
  for (let l = t.x + 30; l < t.x + t.w; l += 36)
    (ctx.beginPath(), ctx.moveTo(l, t.y + 6), ctx.lineTo(l, t.y + 22), ctx.stroke());
  ((ctx.fillStyle = "#5A4398"),
    ctx.beginPath(),
    ctx.moveTo(t.x + 6, t.y + 24),
    ctx.lineTo(t.x + t.w - 6, t.y + 24),
    ctx.lineTo(t.x + 0.6 * t.w, t.y + 52),
    ctx.lineTo(t.x + 0.35 * t.w, t.y + 44),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#B4C84A"),
    rr(t.x - 4, t.y - 5, 30, 6, 3),
    ctx.fill(),
    rr(t.x + t.w - 34, t.y - 5, 30, 6, 3),
    ctx.fill());
  for (let l = 0; l < 5; l++)
    lavender(t.x + 10 + 4 * l, t.y - 2, 11 + (l % 2) * 5, 0.2 * (l - 2), "#B48BEA", "#6E8F5A");
  for (let l = 0; l < 5; l++)
    lavender(t.x + t.w - 28 + 4 * l, t.y - 2, 11 + (l % 2) * 5, 0.2 * (l - 2), "#C9A6F3", "#6E8F5A");
}
function heatherFront(t) {
  for (const [l, e] of t.deco.crates)
    ((ctx.fillStyle = "#8A5A40"),
      rr(l, e - 22, 22, 22, 3),
      ctx.fill(),
      (ctx.fillStyle = "#A9714F"),
      rr(l + 2, e - 20, 18, 18, 2),
      ctx.fill(),
      (ctx.strokeStyle = "#7A4C36"),
      (ctx.lineWidth = 2),
      ctx.beginPath(),
      ctx.moveTo(l + 3, e - 19),
      ctx.lineTo(l + 19, e - 3),
      ctx.moveTo(l + 19, e - 19),
      ctx.lineTo(l + 3, e - 3),
      ctx.stroke());
  const l = "R" === t.d.side ? 14 : 346;
  ((ctx.fillStyle = "#7C67B4"),
    archPath(l, 86, 17, 20),
    ctx.fill(),
    (ctx.fillStyle = "#241F45"),
    archPath(l, 86, 11, 18),
    ctx.fill(),
    (ctx.fillStyle = "rgba(255,214,140,.25)"),
    circ(l, 74, 10),
    (ctx.fillStyle = "#fff"),
    (ctx.font = "700 9px Roboto,Arial,sans-serif"),
    (ctx.textAlign = "center"),
    ctx.fillText("wyjście", l + ("R" === t.d.side ? 14 : -14), 40),
    ctx.fillText("R" === t.d.side ? "▶" : "◀", "R" === t.d.side ? 348 : 12, 914),
    (ctx.textAlign = "left"),
    (ctx.fillStyle = "rgba(84,80,196,.82)"),
    ctx.beginPath(),
    ctx.moveTo(-OX - 40, t.H + 200));
  for (let l = -OX - 40; l <= W + OX + 40; l += 8) ctx.lineTo(l, t.water + 2.2 * Math.sin(0.05 * l + 2 * T));
  (ctx.lineTo(W + OX + 40, t.H + 200), ctx.fill(), (ctx.fillStyle = "rgba(205,220,255,.55)"));
  for (let l = -OX; l < W + OX; l += 42)
    (rr(l + ((14 * T) % 42) * 0.5, t.water + 8, 16, 2.2, 1.1), ctx.fill());
  for (const l of [70, 210, 300])
    ((ctx.fillStyle = "rgba(217,198,250,.35)"),
      circ(l, t.water + 4, 16),
      drawCrystalShape(l, t.water - 2, 0.9));
}
function slPlat(t, l) {
  "pirate" === t.style
    ? "stone" === l.t
      ? pirateStone(l)
      : "rope" === l.t
        ? drawRope(l)
        : heatherIsle(l)
    : "pagoda" === t.style
      ? pagodaPlat(l)
      : "koi" === t.style
        ? "bridge" === l.t
          ? koiBridge(l)
          : "shrine" === l.t
            ? koiShrine(l, t)
            : koiIsle(l)
        : "heather" === t.style
          ? "stone" === l.t
            ? heatherStone(l)
            : heatherIsle(l)
          : "palace" === t.style
            ? palacePlat(l)
            : altarPlat(t, l);
}
function pVase(t, l, e) {
  ((e = e || 1),
    ctx.save(),
    ctx.translate(t, l),
    ctx.scale(e, e),
    (ctx.strokeStyle = "#7A4A3A"),
    (ctx.lineWidth = 1.6),
    ctx.beginPath(),
    ctx.moveTo(0, -26),
    ctx.quadraticCurveTo(-10, -40, -16, -52),
    ctx.moveTo(0, -26),
    ctx.quadraticCurveTo(6, -44, 14, -50),
    ctx.moveTo(0, -26),
    ctx.lineTo(-2, -56),
    ctx.stroke());
  for (const [t, l, e] of [
    [-16, -52, 4.4],
    [-10, -44, 3.6],
    [14, -50, 4.2],
    [8, -42, 3.4],
    [-2, -56, 4],
    [-20, -46, 3],
    [18, -44, 3],
  ])
    blossom(t, l, e, "#F7B6CF", "#E86E9C");
  ((ctx.fillStyle = "#F4F1EA"),
    ctx.beginPath(),
    ctx.moveTo(-5, -26),
    ctx.lineTo(5, -26),
    ctx.lineTo(4, -22),
    ctx.quadraticCurveTo(13, -16, 12, -7),
    ctx.quadraticCurveTo(10, 0, 0, 0),
    ctx.quadraticCurveTo(-10, 0, -12, -7),
    ctx.quadraticCurveTo(-13, -16, -4, -22),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#4B6FB8"),
    rr(-6, -27, 12, 3, 1.5),
    ctx.fill(),
    ctx.fillRect(-11, -4, 22, 2));
  for (const [t, l] of [
    [-5, -13],
    [4, -10],
    [0, -17],
  ])
    flower(t, l, 2.3, "#4B6FB8", "#F4F1EA");
  ctx.restore();
}
function pScrolls(t, l) {
  for (const [e, c, o] of [
    [0, 0, 26],
    [2, -7, 24],
    [4, -14, 22],
  ])
    ((ctx.fillStyle = "#E9DCC4"),
      rr(t + e, l + c - 7, o, 7, 3.5),
      ctx.fill(),
      (ctx.fillStyle = "#C9B48E"),
      circ(t + e + o - 2, l + c - 3.5, 3.4),
      (ctx.fillStyle = "#8A4E2E"),
      circ(t + e + o - 2, l + c - 3.5, 1.4),
      (ctx.fillStyle = "#C8433E"),
      ctx.fillRect(t + e + 8, l + c - 7, 2.4, 7));
}
function pBonsai(t, l) {
  ((ctx.fillStyle = "#F4F1EA"),
    rr(t - 14, l - 11, 28, 11, 4),
    ctx.fill(),
    (ctx.fillStyle = "#4B6FB8"),
    ctx.fillRect(t - 14, l - 8, 28, 2),
    flower(t, l - 4, 2, "#4B6FB8", "#F4F1EA"),
    (ctx.strokeStyle = "#7A4A2E"),
    (ctx.lineWidth = 3.4),
    (ctx.lineCap = "round"),
    ctx.beginPath(),
    ctx.moveTo(t, l - 11),
    ctx.quadraticCurveTo(t - 8, l - 20, t + 2, l - 28),
    ctx.quadraticCurveTo(t + 8, l - 32, t + 12, l - 30),
    ctx.stroke(),
    (ctx.lineWidth = 2),
    ctx.beginPath(),
    ctx.moveTo(t - 3, l - 20),
    ctx.lineTo(t - 12, l - 24),
    ctx.stroke());
  for (const [e, c, o] of [
    [t - 14, l - 27, 10],
    [t + 2, l - 34, 12],
    [t + 14, l - 31, 9],
  ])
    ((ctx.fillStyle = "#5F9E4A"),
      ell(e, c, o, 5.5),
      (ctx.fillStyle = "#7DBE5E"),
      ell(e - 1, c - 2, 0.75 * o, 3.4));
}
function pFanTea(t, l) {
  (ctx.save(), ctx.translate(t, l - 4));
  for (let t = 0; t < 9; t++) {
    const l = 0.25 - Math.PI + (t * (Math.PI - 0.5)) / 8;
    ((ctx.fillStyle = t % 2 ? "#F9E6EC" : "#F4D6E0"),
      ctx.beginPath(),
      ctx.moveTo(0, 0),
      ctx.lineTo(22 * Math.cos(l - 0.17), 22 * Math.sin(l - 0.17)),
      ctx.lineTo(22 * Math.cos(l + 0.17), 22 * Math.sin(l + 0.17)),
      ctx.closePath(),
      ctx.fill());
  }
  ((ctx.strokeStyle = "#3E2A30"), (ctx.lineWidth = 1.2));
  for (let t = 0; t < 9; t++) {
    const l = 0.25 - Math.PI + (t * (Math.PI - 0.5)) / 8;
    (ctx.beginPath(), ctx.moveTo(0, 0), ctx.lineTo(22 * Math.cos(l), 22 * Math.sin(l)), ctx.stroke());
  }
  (blossom(-8, -12, 2.6), blossom(6, -14, 2.2), ctx.restore());
  const e = t + 34;
  ((ctx.fillStyle = "#FBF8F0"),
    ell(e, l - 9, 10, 9),
    rr(e - 4, l - 21, 8, 4, 2),
    ctx.fill(),
    (ctx.strokeStyle = "#FBF8F0"),
    (ctx.lineWidth = 2.6),
    ctx.beginPath(),
    ctx.moveTo(e + 9, l - 11),
    ctx.quadraticCurveTo(e + 15, l - 15, e + 16, l - 20),
    ctx.stroke(),
    ctx.beginPath(),
    ctx.arc(e - 11, l - 10, 4.5, 1.3, 4.6),
    ctx.stroke(),
    blossom(e, l - 9, 3.2, "#E86E9C", "#F7C844"));
  for (const t of [e + 20, e - 22])
    ((ctx.fillStyle = "#FBF8F0"),
      rr(t - 4, l - 7, 8, 7, 2),
      ctx.fill(),
      (ctx.fillStyle = "#E86E9C"),
      circ(t, l - 4, 1.4));
}
function pStandLantern(t, l, e) {
  ((e = e || 1),
    ctx.save(),
    ctx.translate(t, l),
    ctx.scale(e, e),
    (ctx.fillStyle = "#5E3A24"),
    rr(-10, -4, 20, 4, 2),
    ctx.fill(),
    rr(-2.5, -30, 5, 28, 2),
    ctx.fill(),
    (ctx.fillStyle = "rgba(255,214,120,.28)"),
    circ(0, -42, 18 + 1.5 * Math.sin(3 * T + t)),
    (ctx.fillStyle = "#6E4434"),
    rr(-11, -32, 22, 4, 2),
    ctx.fill(),
    ctx.beginPath(),
    ctx.moveTo(-13, -54),
    ctx.lineTo(13, -54),
    ctx.lineTo(8, -62),
    ctx.lineTo(-8, -62),
    ctx.closePath(),
    ctx.fill(),
    circ(0, -63, 2.4),
    (ctx.fillStyle = "#FFE7A8"),
    rr(-9, -53, 18, 21, 3),
    ctx.fill(),
    (ctx.strokeStyle = "#6E4434"),
    (ctx.lineWidth = 1.4),
    ctx.strokeRect(-9, -53, 18, 21),
    ctx.beginPath(),
    ctx.moveTo(0, -53),
    ctx.lineTo(0, -32),
    ctx.stroke(),
    blossom(0, -43, 4, "#F2A07A", "#E86E5C"),
    ctx.restore());
}
function pSmallLantern(t, l) {
  ((ctx.strokeStyle = "#7A3E28"),
    (ctx.lineWidth = 1.2),
    ctx.beginPath(),
    ctx.moveTo(t, -40),
    ctx.lineTo(t, l - 10),
    ctx.stroke(),
    (ctx.fillStyle = "rgba(255,214,140,.25)"),
    circ(t, l, 13),
    (ctx.fillStyle = "#7A3E28"),
    rr(t - 6, l - 10, 12, 3, 1.5),
    ctx.fill(),
    rr(t - 6, l + 8, 12, 3, 1.5),
    ctx.fill(),
    (ctx.fillStyle = "#FFF1D6"),
    rr(t - 6, l - 8, 12, 16, 4),
    ctx.fill(),
    blossom(t, l, 3.2, "#F2A07A", "#E86E5C"),
    (ctx.fillStyle = "#C8433E"),
    rr(t - 1, l + 11, 2, 7, 1),
    ctx.fill());
}
function pLily(t, l, e) {
  ((ctx.fillStyle = "#5FA84A"),
    ell(t, l + 1, 14 * e, 4.4 * e),
    (ctx.fillStyle = "#7CC862"),
    ctx.beginPath(),
    ctx.ellipse(t, l, 13 * e, 4 * e, 0, 0.3, 2 * Math.PI - 0.05),
    ctx.lineTo(t, l),
    ctx.closePath(),
    ctx.fill());
}
function pBigLotus(t, l, e) {
  (pLily(t - 14 * e, l + 3, 0.9 * e), (ctx.fillStyle = "#F7B6CF"));
  for (const [c, o] of [
    [-1.1, 12],
    [-0.55, 15],
    [0, 16],
    [0.55, 15],
    [1.1, 12],
  ])
    (ctx.save(),
      ctx.translate(t, l),
      ctx.rotate(c),
      ell(0, -o * e * 0.5, 4.4 * e, o * e * 0.55),
      ctx.restore());
  ctx.fillStyle = "#FBD6E4";
  for (const c of [-0.3, 0.3])
    (ctx.save(), ctx.translate(t, l), ctx.rotate(c), ell(0, -6 * e, 3 * e, 7 * e), ctx.restore());
  ((ctx.fillStyle = "#F7C844"), circ(t, l - 3 * e, 2.6 * e));
}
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
function rEdge(t, l, e) {
  return (
    Math.sin(0.011 * t + l) * e +
    Math.sin(0.027 * t + 2.3 * l) * e * 0.55 +
    Math.sin(0.063 * t + 4.1 * l) * e * 0.22 +
    Math.sin(0.15 * t + 7 * l) * e * 0.07
  );
}
function caveLayer(t, l, e, c, o, i, a) {
  const r = -t.cam.y * l,
    x = -r - 80,
    n = -r + VH + 80;
  for (const t of [0, 1]) {
    ((ctx.fillStyle = o), ctx.beginPath());
    const l = t ? VW : 0;
    ctx.moveTo(l, x + r);
    for (let l = x; l <= n; l += 10) {
      const o = e + rEdge(l, i + 5.3 * t, c) + c;
      ctx.lineTo(t ? VW - o : o, l + r);
    }
    (ctx.lineTo(l, n + r), ctx.closePath(), ctx.fill());
  }
  if (a) {
    ctx.fillStyle = o;
    for (let t = Math.floor(x / 160); t <= n / 160; t++) {
      const l = 160 * t + r,
        o = Math.abs(43758.5453 * Math.sin(12.9898 * t + i)) % 1;
      if (o < 0.35) continue;
      const a = t % 2,
        x = e + rEdge(160 * t, i + 5.3 * a, c) + c,
        n = a ? VW - x : x,
        s = 40 + 70 * o,
        f = 18 + 18 * o,
        y = a ? -1 : 1;
      (ctx.beginPath(),
        ctx.moveTo(n - 2 * y, l - f),
        ctx.quadraticCurveTo(n + y * s * 0.55, l - 0.4 * f, n + y * s, l + 10 * o),
        ctx.quadraticCurveTo(n + y * s * 0.5, l + 0.5 * f, n - 2 * y, l + f),
        ctx.closePath(),
        ctx.fill());
    }
  }
}
function caveBackdrop(t, l) {
  caveLayer(t, 0.12, 0.16 * VW, 26, l[0], 1.7, !0);
  {
    const e = 0.18 * -t.cam.y;
    for (let t = 0; t < 8; t++) {
      const c = 170 * t + 40 + e;
      if (c < -60 || c > VH + 60) continue;
      const o = Math.abs(1e3 * Math.sin(91.7 * t)) % 1,
        i = VW * (0.3 + 0.4 * o),
        a = 36 + 40 * o;
      ((ctx.fillStyle = l[1]),
        ctx.beginPath(),
        ctx.moveTo(i - a / 2, c),
        ctx.lineTo(i + a / 2, c),
        ctx.lineTo(i + 0.2 * a, c + 0.5 * a),
        ctx.lineTo(i - 0.1 * a, c + 0.7 * a),
        ctx.lineTo(i - 0.35 * a, c + 0.35 * a),
        ctx.closePath(),
        ctx.fill());
      for (let t = 0; t < 4; t++)
        ctx.fillRect(i - a / 2 + 4 + (t * (a - 8)) / 3, c - 5 - (t % 2) * 3, 2.4, 6 + (t % 2) * 3);
      ((ctx.globalAlpha = 0.6), (ctx.fillStyle = l[2]), circ(i + 0.3 * a, c - 8, 5), (ctx.globalAlpha = 1));
    }
  }
  {
    const t = ctx.createLinearGradient(0, 0, 0, VH);
    (t.addColorStop(0, "rgba(200,180,255,0)"),
      t.addColorStop(0.5, "rgba(200,180,255,.06)"),
      t.addColorStop(1, "rgba(200,180,255,.12)"),
      (ctx.fillStyle = t),
      ctx.fillRect(0, 0, VW, VH));
  }
  caveLayer(t, 0.28, 0.06 * VW, 22, l[1], 4.2, !0);
  const e = 0.28 * -t.cam.y;
  for (let t = 0; t < 9; t++) {
    const c = 230 * t + 60,
      o = c + e;
    if (o < -40 || o > VH + 40) continue;
    const i = t % 2,
      a = 0.06 * VW + rEdge(c, 4.2 + 5.3 * i, 22) + 22,
      r = i ? VW - a + 10 : a - 10;
    ((ctx.fillStyle = l[2]),
      circ(r, o, 14),
      ctx.save(),
      (ctx.globalAlpha = 0.7),
      drawCrystalShape(r, o + 2, 0.7),
      ctx.restore());
  }
  ((ctx.fillStyle = l[3] || "rgba(120,96,200,.10)"), ctx.fillRect(0, 0, VW, VH));
}
function rockWall(t, l, e, c) {
  const o = -OX - 60,
    i = W + OX + 60,
    a = 10 * Math.floor((t.cam.y - 120) / 10),
    r = t.cam.y + VH + 120;
  if (((ctx.fillStyle = e[0]), ctx.beginPath(), 0 === l)) {
    ctx.moveTo(o, a);
    for (let t = a; t <= r; t += 10) ctx.lineTo(c + rEdge(t, 2.2, 9) + 9, t);
    ctx.lineTo(o, r);
  } else {
    ctx.moveTo(i, a);
    for (let t = a; t <= r; t += 10) ctx.lineTo(W - c - rEdge(t, 7.9, 9) - 9, t);
    ctx.lineTo(i, r);
  }
  if ((ctx.closePath(), ctx.fill(), (ctx.fillStyle = e[1]), ctx.beginPath(), 0 === l)) {
    ctx.moveTo(o, a);
    for (let t = a; t <= r; t += 10)
      ctx.lineTo(c - 6 + rEdge(t, 2.2, 9) + 9 - 6 * Math.max(0, Math.sin(0.05 * t + 1)), t);
    ctx.lineTo(o, r);
  } else {
    ctx.moveTo(i, a);
    for (let t = a; t <= r; t += 10)
      ctx.lineTo(W - c + 6 - rEdge(t, 7.9, 9) - 9 + 6 * Math.max(0, Math.sin(0.05 * t + 3)), t);
    ctx.lineTo(i, r);
  }
  (ctx.closePath(), ctx.fill(), (ctx.fillStyle = e[2]));
  for (let t = 70 * Math.floor(a / 70); t < r; t += 70) {
    const e = c + rEdge(t, l ? 7.9 : 2.2, 9) + 9,
      o = l ? W - e + 4 : e - 4;
    (ctx.beginPath(),
      ctx.moveTo(o, t),
      ctx.lineTo(o + (l ? 14 : -14), t + 10),
      ctx.lineTo(o + (l ? 6 : -6), t + 26),
      ctx.closePath(),
      ctx.fill());
  }
}
function glowShroom(t, l, e, c) {
  const o = 0.5 + 0.5 * Math.sin(2 * T + t);
  ((ctx.fillStyle = `rgba(190,240,255,${0.18 + 0.12 * o})`),
    circ(t, l - 6 * e, 9 * e),
    (ctx.fillStyle = "#E8E0F8"),
    rr(t - 1.5 * e, l - 6 * e, 3 * e, 6 * e, 1.5 * e),
    ctx.fill(),
    (ctx.fillStyle = c || "#7FD8E8"),
    ctx.beginPath(),
    ctx.ellipse(t, l - 6 * e, 5 * e, 3.6 * e, 0, Math.PI, 0),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#E2F5FF"),
    circ(t - 1.6 * e, l - 7.6 * e, 0.9 * e),
    circ(t + 1.8 * e, l - 8 * e, 0.7 * e));
}
function shard(t, l, e) {
  ((ctx.fillStyle = "#A9DDF8"),
    ctx.beginPath(),
    ctx.moveTo(t - 2 * e, l),
    ctx.lineTo(t, l - 7 * e),
    ctx.lineTo(t + 2 * e, l),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#E2F5FF"),
    ctx.beginPath(),
    ctx.moveTo(t - 2 * e, l),
    ctx.lineTo(t, l - 7 * e),
    ctx.lineTo(t, l),
    ctx.closePath(),
    ctx.fill());
}
function coinPile(t, l, e) {
  ctx.fillStyle = "#E3A52C";
  for (let c = 0; c < e; c++) ell(t - 2 * e + 4 * c, l - 1 - (c % 2), 3.2, 1.6);
  ctx.fillStyle = "#F7C844";
  for (let c = 0; c < e - 1; c++) ell(t - 2 * e + 2 + 4 * c, l - 3 - (c % 2), 3.2, 1.6);
}
function bottleMsg(t, l, e) {
  (ctx.save(),
    ctx.translate(t, l),
    ctx.rotate(e),
    (ctx.fillStyle = "rgba(140,210,190,.7)"),
    rr(-7, -3, 12, 6, 3),
    ctx.fill(),
    rr(4, -1.5, 4, 3, 1),
    ctx.fill(),
    (ctx.fillStyle = "#F2E6CF"),
    rr(-5, -1.5, 7, 3, 1),
    ctx.fill(),
    (ctx.fillStyle = "#8A5A40"),
    rr(7, -1.5, 2, 3, 0.5),
    ctx.fill(),
    ctx.restore());
}
function ropeCoil(t, l) {
  ((ctx.strokeStyle = "#C9A57A"), (ctx.lineWidth = 2));
  for (let e = 7; e > 1; e -= 2)
    (ctx.beginPath(), ctx.ellipse(t, l - 3, e, 0.45 * e, 0, 0, 6.283), ctx.stroke());
}
function shell(t, l, e) {
  ((ctx.fillStyle = e || "#F7B6CF"),
    ctx.beginPath(),
    ctx.moveTo(t - 4, l),
    ctx.quadraticCurveTo(t, l - 8, t + 4, l),
    ctx.closePath(),
    ctx.fill(),
    (ctx.strokeStyle = "rgba(0,0,0,.15)"),
    (ctx.lineWidth = 0.6));
  for (const e of [-2, 0, 2]) (ctx.beginPath(), ctx.moveTo(t, l - 1), ctx.lineTo(t + e, l - 5), ctx.stroke());
}
function starfish(t, l) {
  ((ctx.fillStyle = "#F2A23C"), ctx.beginPath());
  for (let e = 0; e < 10; e++) {
    const c = -Math.PI / 2 + (e * Math.PI) / 5,
      o = e % 2 ? 2 : 5;
    ctx.lineTo(t + Math.cos(c) * o, l - 3 + Math.sin(c) * o);
  }
  (ctx.closePath(), ctx.fill());
}
function frog(t, l) {
  const e = 1.5 * Math.max(0, Math.sin(1.4 * T + t));
  ((ctx.fillStyle = "#7CB85A"),
    ell(t, l - 3 - e, 5, 3.4),
    circ(t - 2.5, l - 6 - e, 2),
    circ(t + 2.5, l - 6 - e, 2),
    (ctx.fillStyle = "#fff"),
    circ(t - 2.5, l - 6.4 - e, 1.1),
    circ(t + 2.5, l - 6.4 - e, 1.1),
    (ctx.fillStyle = "#2E2A36"),
    circ(t - 2.5, l - 6.4 - e, 0.5),
    circ(t + 2.5, l - 6.4 - e, 0.5));
}
function iris(t, l) {
  ((ctx.strokeStyle = "#5F9E48"),
    (ctx.lineWidth = 1.2),
    ctx.beginPath(),
    ctx.moveTo(t, l),
    ctx.lineTo(t, l - 12),
    ctx.stroke(),
    leaf(t, l - 2, 10, 2, -1.3, "#7CB85A"),
    (ctx.fillStyle = "#8E6AD8"),
    ell(t - 2, l - 13, 2, 3.4, -0.5),
    ell(t + 2, l - 13, 2, 3.4, 0.5),
    (ctx.fillStyle = "#B48AE6"),
    ell(t, l - 15, 1.8, 3.4),
    (ctx.fillStyle = "#F7C844"),
    circ(t, l - 12.5, 0.8));
}
function dragonfly(t, l) {
  const e = 0.4 + 0.6 * Math.abs(Math.sin(20 * T + t));
  ((ctx.fillStyle = "#4E7AB8"),
    rr(t - 6, l - 0.8, 12, 1.6, 0.8),
    ctx.fill(),
    (ctx.fillStyle = "rgba(200,236,255,0.7)"),
    ctx.save(),
    ctx.translate(t + 2, l),
    ctx.scale(1, e),
    ell(-2, -3, 4, 1.6, -0.3),
    ell(-2, 3, 4, 1.6, 0.3),
    ell(3, -3, 4, 1.6, 0.3),
    ell(3, 3, 4, 1.6, -0.3),
    ctx.restore());
}
function incense(t, l, e) {
  ((ctx.fillStyle = "#C08A2C"),
    ell(t, l - 3, 6, 3),
    rr(t - 4, l - 6, 8, 4, 2),
    ctx.fill(),
    (ctx.strokeStyle = "rgba(255,255,255,.45)"),
    (ctx.lineWidth = 1.4),
    ctx.beginPath(),
    ctx.moveTo(t, l - 7));
  for (let e = 1; e < 6; e++) ctx.lineTo(t + 3 * Math.sin(1.5 * T + e), l - 7 - 6 * e);
  ctx.stroke();
}
function gong(t, l) {
  ((ctx.fillStyle = "#7A3E28"),
    rr(t - 20, l - 54, 4, 54, 1),
    ctx.fill(),
    rr(t + 16, l - 54, 4, 54, 1),
    ctx.fill(),
    rr(t - 24, l - 58, 48, 6, 2),
    ctx.fill(),
    (ctx.strokeStyle = "#5E3A2A"),
    (ctx.lineWidth = 1),
    ctx.beginPath(),
    ctx.moveTo(t, l - 52),
    ctx.lineTo(t, l - 44),
    ctx.stroke(),
    (ctx.fillStyle = "#C08A2C"),
    circ(t, l - 30, 14),
    (ctx.fillStyle = "#E8B04A"),
    circ(t, l - 30, 11),
    (ctx.fillStyle = "#C08A2C"),
    circ(t, l - 30, 4));
}
function screenByobu(t, l) {
  const e = ["#F6E6D0", "#F2DEC4"];
  for (let c = 0; c < 4; c++)
    ((ctx.fillStyle = "#7A3E28"),
      rr(t + 20 * c, l - 60, 20, 60, 1),
      ctx.fill(),
      (ctx.fillStyle = e[c % 2]),
      rr(t + 20 * c + 2, l - 58, 16, 56, 1),
      ctx.fill());
  ((ctx.strokeStyle = "#7A4A3A"),
    (ctx.lineWidth = 2),
    ctx.beginPath(),
    ctx.moveTo(t + 6, l - 10),
    ctx.quadraticCurveTo(t + 30, l - 40, t + 70, l - 48),
    ctx.stroke());
  for (const [e, c] of [
    [t + 20, l - 26],
    [t + 36, l - 36],
    [t + 52, l - 42],
    [t + 66, l - 46],
    [t + 44, l - 30],
  ])
    blossom(e, c, 3.4);
  ((ctx.fillStyle = "rgba(120,80,100,.25)"),
    ctx.beginPath(),
    ctx.moveTo(t + 4, l - 8),
    ctx.lineTo(t + 20, l - 20),
    ctx.lineTo(t + 30, l - 8),
    ctx.closePath(),
    ctx.fill());
}
function bigVase(t, l) {
  ((ctx.fillStyle = "#F4F1EA"),
    ctx.beginPath(),
    ctx.moveTo(t - 6, l - 34),
    ctx.lineTo(t + 6, l - 34),
    ctx.lineTo(t + 5, l - 28),
    ctx.quadraticCurveTo(t + 16, l - 20, t + 14, l - 8),
    ctx.quadraticCurveTo(t + 12, l, t, l),
    ctx.quadraticCurveTo(t - 12, l, t - 14, l - 8),
    ctx.quadraticCurveTo(t - 16, l - 20, t - 5, l - 28),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#4B6FB8"),
    rr(t - 7, l - 35, 14, 3, 1.5),
    ctx.fill(),
    ctx.fillRect(t - 13, l - 6, 26, 2),
    (ctx.strokeStyle = "#4B6FB8"),
    (ctx.lineWidth = 1.4),
    ctx.beginPath(),
    ctx.moveTo(t - 10, l - 14),
    ctx.quadraticCurveTo(t, l - 24, t + 10, l - 14),
    ctx.stroke(),
    flower(t, l - 16, 2.6, "#4B6FB8", "#F4F1EA"));
}
function shipHull(t, l, e) {
  (ctx.save(),
    ctx.translate(t, l),
    ctx.scale(e, 1),
    (ctx.fillStyle = "#5E3A2A"),
    ctx.beginPath(),
    ctx.moveTo(0, -30),
    ctx.lineTo(60, -40),
    ctx.quadraticCurveTo(70, -10, 56, 14),
    ctx.lineTo(0, 20),
    ctx.closePath(),
    ctx.fill(),
    (ctx.strokeStyle = "#7A4C36"),
    (ctx.lineWidth = 2));
  for (let t = -24; t < 16; t += 8)
    (ctx.beginPath(), ctx.moveTo(0, t), ctx.lineTo(60, t - 8 + 0.2 * (t + 24)), ctx.stroke());
  ((ctx.fillStyle = "#2A1E3A"),
    circ(30, -12, 6),
    (ctx.fillStyle = "#C08A2C"),
    (ctx.lineWidth = 1.6),
    (ctx.strokeStyle = "#C08A2C"),
    ctx.beginPath(),
    ctx.arc(30, -12, 7, 0, 6.283),
    ctx.stroke(),
    (ctx.fillStyle = "#3A3A4A"),
    rr(34, -15, 16, 6, 3),
    ctx.fill(),
    ctx.restore());
}
function shipLantern(t, l) {
  ((ctx.strokeStyle = "#7E6A60"),
    (ctx.lineWidth = 1.2),
    ctx.beginPath(),
    ctx.moveTo(t, l - 26),
    ctx.lineTo(t, l - 10),
    ctx.stroke(),
    (ctx.fillStyle = "rgba(255,214,120,.25)"),
    circ(t, l, 16),
    (ctx.fillStyle = "#3E3250"),
    rr(t - 7, l - 10, 14, 3, 1.5),
    ctx.fill(),
    rr(t - 6, l + 9, 12, 3, 1.5),
    ctx.fill(),
    (ctx.fillStyle = "#FFD866"),
    rr(t - 5, l - 7, 10, 16, 3),
    ctx.fill(),
    (ctx.strokeStyle = "#3E3250"),
    (ctx.lineWidth = 1),
    ctx.strokeRect(t - 5, l - 7, 10, 16));
}
function slBig(t) {
  if (t.big)
    for (const l of t.big) {
      if (l.y < t.cam.y - 120 || l.y > t.cam.y + VH + 120) continue;
      const e = l.side ? W - l.x : l.x,
        c = l.side ? -1 : 1;
      switch (l.k) {
        case "statue":
          ((ctx.fillStyle = "#4A3A86"),
            rr(e - 12, l.y - 8, 24, 8, 2),
            ctx.fill(),
            (ctx.fillStyle = "#5C4A9E"),
            rr(e - 8, l.y - 46, 16, 38, 4),
            ctx.fill(),
            (ctx.fillStyle = "#6E5CAE"),
            circ(e, l.y - 52, 9),
            (ctx.fillStyle = "#4A3A86"),
            rr(e - 9, l.y - 34, 18, 4, 2),
            ctx.fill(),
            (ctx.fillStyle = "rgba(169,221,248,.35)"),
            circ(e, l.y - 52, 13 + 1.5 * Math.sin(2 * T)),
            drawCrystalShape(e, l.y - 52, 0.55));
          for (let t = 0; t < 3; t++) lavender(e - 10 + 10 * t, l.y - 1, 12, 0.2 * (t - 1));
          break;
        case "shrooms":
          for (const [t, o, i] of [
            [0, 1.4, "#7FD8E8"],
            [10, 1, "#B48AE6"],
            [-9, 0.8, "#7FD8E8"],
            [18, 0.7, "#B48AE6"],
          ])
            glowShroom(e + c * t, l.y, o, i);
          break;
        case "chand":
          ((ctx.strokeStyle = "#7E6A60"),
            (ctx.lineWidth = 1.2),
            ctx.beginPath(),
            ctx.moveTo(e, l.y - 60),
            ctx.lineTo(e, l.y - 14),
            ctx.stroke(),
            (ctx.fillStyle = "#5C4A9E"),
            ell(e, l.y - 12, 16, 4));
          for (const t of [-12, -4, 4, 12])
            ((ctx.fillStyle = "rgba(169,221,248,.3)"),
              circ(e + t, l.y - 4, 7),
              drawCrystalShape(e + t, l.y - 2, 0.45));
          break;
        case "hull":
          shipHull(e - 6 * c, l.y, c);
          break;
        case "cannon":
          ((ctx.fillStyle = "#3A3A4A"),
            rr(e - 4, l.y - 14, 26 * c, 10, 5),
            ctx.fill(),
            (ctx.fillStyle = "#8A5A40"),
            rr(e - 10, l.y - 8, 20, 8, 2),
            ctx.fill(),
            (ctx.fillStyle = "#5E3A2A"),
            circ(e - 5, l.y, 4),
            circ(e + 5, l.y, 4),
            (ctx.fillStyle = "#2A2A36"));
          for (let t = 0; t < 3; t++) circ(e + c * (18 + 6 * t), l.y - 3, 3);
          break;
        case "net":
          ((ctx.strokeStyle = "rgba(201,165,122,.8)"), (ctx.lineWidth = 1));
          for (let t = 0; t < 6; t++)
            (ctx.beginPath(),
              ctx.moveTo(e, l.y - 40 + 8 * t),
              ctx.quadraticCurveTo(e + 24 * c, l.y - 30 + 8 * t, e + 44 * c, l.y - 40 + 8 * t),
              ctx.stroke(),
              ctx.beginPath(),
              ctx.moveTo(e + c * t * 8, l.y - 40),
              ctx.quadraticCurveTo(e + c * (8 * t + 4), l.y - 20, e + c * t * 8, l.y + 4),
              ctx.stroke());
          (starfish(e + 20 * c, l.y - 10),
            shell(e + 30 * c, l.y - 22, "#F2E6CF"),
            shipLantern(e + 36 * c, l.y - 2));
          break;
        case "bamboo":
          for (const [t, o] of [
            [0, 120],
            [10, 96],
            [-8, 110],
            [18, 80],
          ]) {
            const i = e + c * t;
            ((ctx.fillStyle = "#7CB85A"),
              rr(i - 3, l.y - o, 6, o, 2),
              ctx.fill(),
              (ctx.fillStyle = "#5F9E48"));
            for (let t = l.y - o + 18; t < l.y; t += 20) (rr(i - 3.5, t, 7, 2, 1), ctx.fill());
            (leaf(i, l.y - o + 10, 16, 4, -0.8 * c - 1.2, "#7CB85A"),
              leaf(i, l.y - o + 30, 14, 3.4, -0.2 * c - 1.6, "#94CC6E"));
          }
          break;
        case "bigtoro":
          (ctx.save(), ctx.translate(e, l.y), ctx.scale(1.6, 1.6), toro(0, 0), ctx.restore());
          for (let t = 0; t < 3; t++) iris(e + c * (16 + 6 * t), l.y);
          break;
        case "chimes":
          ((ctx.strokeStyle = "#5E4A3A"),
            (ctx.lineWidth = 0.8),
            ctx.beginPath(),
            ctx.moveTo(e, l.y - 40),
            ctx.lineTo(e, l.y - 20),
            ctx.stroke(),
            (ctx.fillStyle = "#C08A2C"),
            ctx.beginPath(),
            ctx.arc(e, l.y - 14, 7, Math.PI, 0),
            ctx.fill(),
            (ctx.strokeStyle = "#5E4A3A"),
            ctx.beginPath(),
            ctx.moveTo(e, l.y - 14),
            ctx.lineTo(e + 2 * Math.sin(2 * T), l.y),
            ctx.stroke(),
            (ctx.fillStyle = "#F7E4EA"),
            rr(e - 3 + 2 * Math.sin(2 * T), l.y, 6, 12, 1),
            ctx.fill());
          break;
        case "gong":
          gong(e, l.y);
          break;
        case "byobu":
          screenByobu(l.side ? e - 80 : e, l.y);
          break;
        case "vase":
          (bigVase(e, l.y), incense(e + 20 * c, l.y));
      }
    }
}
function slMidLayer(t) {
  const l = 0.6 * -t.cam.y,
    e = t.style;
  (ctx.save(), (ctx.globalAlpha = 0.55));
  for (let t = 0; t < 7; t++) {
    const c = 200 * t + 60 + l;
    if (c < -160 || c > VH + 160) continue;
    const o = t % 2,
      i = o ? VW - 18 : 18;
    "heather" === e || "pirate" === e
      ? ((ctx.fillStyle = "pirate" === e ? "#2C2C70" : "#2E2466"),
        ctx.beginPath(),
        ctx.moveTo(o ? VW + 20 : -20, c - 60),
        ctx.quadraticCurveTo(o ? VW - 40 : 40, c, o ? VW + 20 : -20, c + 80),
        ctx.closePath(),
        ctx.fill(),
        (ctx.fillStyle = "pirate" === e ? "rgba(169,221,248,.5)" : "rgba(217,198,250,.5)"),
        drawCrystalShape(o ? VW - 24 : 24, c + 6, 0.9))
      : ((ctx.fillStyle = "pagoda" === e ? "#B898C8" : "#C8A8D0"),
        ctx.beginPath(),
        ctx.moveTo(o ? VW + 20 : -20, c + 80),
        ctx.quadraticCurveTo(i, c + 30, o ? VW - 40 : 40, c - 40),
        ctx.lineTo(o ? VW - 34 : 34, c - 36),
        ctx.quadraticCurveTo(i + (o ? -6 : 6), c + 30, o ? VW + 20 : -20, c + 90),
        ctx.closePath(),
        ctx.fill(),
        sakCanopy(o ? VW - 40 : 40, c - 46, 1.3, ["#D8A8C8", "#E6BCD8", "#CC98BC"]));
  }
  ctx.restore();
}
function bigList(t) {
  const l = t.style,
    e = rng(31 * t.style.length + ("number" == typeof t.d.id ? t.d.id : 5)),
    c = [],
    o = {
      heather: ["statue", "shrooms", "chand", "shrooms"],
      pirate: ["hull", "cannon", "net", "hull"],
      koi: ["bamboo", "bigtoro", "chimes", "bamboo"],
      pagoda: ["gong", "byobu", "vase", "chimes"],
    }[l];
  if (!o) return c;
  let i = 0;
  for (let a = 200; a < t.H - 60; a += 170 + 60 * e())
    (c.push({ k: o[i % o.length], x: "pagoda" === l ? 26 : 14, y: a, side: i % 2 }), i++);
  return c;
}
function dressIsle2(t, l) {
  if (!l.fl || !l.ms) return;
  const e = t.style,
    c = rng(Math.floor(7 * l.x + 3 * l.y) + 11),
    o = l.x - (null == l.bx0 ? l.x : l.bx0);
  (ctx.save(), ctx.translate(o, 0));
  const i = null == l.bx0 ? l.x : l.bx0;
  if (!l.sm) {
    l.sm = [];
    for (let t = i + 10; t < i + l.w - 10; t += 18 + 20 * c()) l.sm.push([t, c()]);
  }
  for (const [t, c] of l.sm)
    "heather" === e
      ? c < 0.35
        ? glowShroom(t, l.y, 0.7)
        : c < 0.55 && shard(t, l.y, 1)
      : "pirate" === e
        ? c < 0.25
          ? coinPile(t, l.y, 3)
          : c < 0.4
            ? bottleMsg(t, l.y - 2, -0.3)
            : c < 0.5
              ? ropeCoil(t, l.y)
              : c < 0.62
                ? shell(t, l.y)
                : c < 0.7 && starfish(t, l.y)
        : "koi" === e && (c < 0.2 ? frog(t, l.y) : c < 0.45 && iris(t, l.y));
  ctx.restore();
}
function slDress(t) {
  const l = rng((977 * t.style.length + 131 * ("number" == typeof t.d.id ? t.d.id : 7)) | 0),
    e = t.style;
  t.wd = [];
  for (let e = -20; e < t.H + 40; e += 54 + 40 * l())
    for (const c of [0, 1])
      l() < 0.25 ||
        t.wd.push({ y: e + 30 * l(), side: c, k: Math.floor(6 * l()), s: 0.8 + 0.5 * l(), ph: 6 * l() });
  t.fg = [];
  for (let e = 0; e < t.H + 200; e += 150 + 90 * l())
    t.fg.push({ y: e, side: l() < 0.5 ? 0 : 1, s: 0.8 + 0.5 * l(), r: l() });
  ((t.big = bigList(t)), (t.amb = []));
  for (let e = 0; e < 26; e++)
    t.amb.push({
      x: 360 * l(),
      y: l() * t.H,
      v: 0.4 + 0.8 * l(),
      ph: 6 * l(),
      k: l() < 0.45 ? "fly" : "petal",
    });
  t.bf =
    "heather" === e || "koi" === e || "pagoda" === e
      ? [0, 1, 2].map((c) => ({
          x: 60 + 240 * l(),
          y: 120 + l() * (t.H - 260),
          ph: 6 * l(),
          c: "heather" === e ? ["#C9A6F3", "#F7B6CF", "#BDE6FB"][c] : ["#F7B6CF", "#FFFFFF", "#F9CDE0"][c],
        }))
      : [];
  for (const l of [...t.pl, ...t.movs]) {
    if (!l.bot || (l.t, 0)) continue;
    const t = rng(Math.floor(31 * l.x + 17 * l.y) + 3);
    l.fl = [];
    for (let e = l.x + 8; e < l.x + l.w - 8; e += 14 + 16 * t()) t() < 0.55 && l.fl.push([e, t()]);
    ((l.ms = t() < 0.45 ? [l.x + 10 + t() * (l.w - 20)] : []),
      (l.fern = t() < 0.6 ? [l.x + l.w * (0.2 + 0.6 * t()), 18 + 16 * t()] : null),
      (l.bl = t() < 0.8),
      (l.br = t() < 0.8));
  }
}
function dressIsle(t, l) {
  if (!l.fl) return;
  const e = t.style,
    c = l.x - (null == l.bx0 ? l.x : l.bx0);
  (ctx.save(), ctx.translate(c, 0));
  const o = null == l.bx0 ? l.x : l.bx0;
  l.fern &&
    ("koi" === e
      ? drawVine({ x: l.fern[0], y: l.y + 8, l: l.fern[1], ph: l.fern[0] }, "#7FA84A", "#A9D07A")
      : fern(l.fern[0], l.y + 10, l.fern[1], Math.PI / 2 + 0.15, "pirate" === e ? "#4E8F6A" : "#5FAA8A"));
  const i = "koi" === e ? ["#7CB85A", "#94CC6E"] : [C.lw1, C.lw2];
  (l.bl && "ground" !== l.t && bush(o + 1, l.y + 1, 0.62, 0.85 * Math.PI, i, 4),
    l.br && bush(o + l.w - 1, l.y + 1, 0.62, 0.15 * Math.PI, i, 4));
  for (const [t, c] of l.fl)
    "koi" === e
      ? c < 0.35
        ? grass(t, l.y - 1, 0.6, "#7FA84A")
        : c < 0.7
          ? (blossom(t, l.y - 5, 3, "#F7B6CF", "#E86E9C"), blossom(t + 4, l.y - 3, 2.4, "#FFFFFF", "#F7C844"))
          : ((ctx.fillStyle = "#8E8589"),
            ell(t, l.y - 2, 4, 2.6),
            (ctx.fillStyle = "#A69DA2"),
            ell(t + 5, l.y - 2, 3, 2))
      : c < 0.3
        ? grass(t, l.y - 1, 0.7, C.grassD || "#5FAA4B")
        : c < 0.65
          ? ((ctx.strokeStyle = "#5FAA4B"),
            (ctx.lineWidth = 1.2),
            ctx.beginPath(),
            ctx.moveTo(t, l.y - 1),
            ctx.lineTo(t, l.y - 8),
            ctx.stroke(),
            flower(t, l.y - 10, 2.5, c < 0.5 ? "#FFFFFF" : "#F7B6CF", C.cheese))
          : ((ctx.fillStyle = "#7A76B8"),
            ell(t, l.y - 2, 4, 2.6),
            (ctx.fillStyle = "#8C88C6"),
            ell(t + 5, l.y - 2, 3, 2));
  for (const t of l.ms)
    "koi" === e ? toro(t, l.y) : (shroomG(t, l.y, 0.8, "#B07FE8"), shroomG(t + 7, l.y, 0.55, "#C9A6F3"));
  ctx.restore();
}
function slWallDeco(t) {
  const l = t.style;
  for (const e of t.wd) {
    if (e.y < t.cam.y - 80 || e.y > t.cam.y + VH + 80) continue;
    const c = ("pirate" === l ? 6 : 4) + rEdge(e.y, e.side ? 7.9 : 2.2, 9) + 9,
      o = e.side ? W - c + 2 : c - 2,
      i = e.side ? -1 : 1;
    if ("heather" === l || "pirate" === l)
      switch (e.k) {
        case 0:
          bush(o, e.y, e.s, e.side ? Math.PI + 0.25 : -0.25, [C.lw3, C.lw1], 6);
          break;
        case 1:
          for (let t = 0; t < 4; t++) wisteria(o + i * (4 + 6 * t), e.y, 22 + 7 * t * e.s, C.lav, "#CBB7F2");
          break;
        case 2:
          ((ctx.fillStyle = "rgba(217,198,250,.22)"),
            circ(o + 8 * i, e.y, 16 * e.s),
            drawCrystalShape(o + 8 * i, e.y, 0.7 * e.s),
            drawCrystalShape(o + 18 * i, e.y + 6, 0.45 * e.s));
          break;
        case 3:
          (fern(o, e.y, 26 * e.s, e.side ? Math.PI - 0.5 : 0.5, "pirate" === l ? "#4E8F6A" : "#5FAA8A"),
            fern(o, e.y + 6, 20 * e.s, e.side ? Math.PI - 0.1 : 0.1, "#3F8F86"));
          break;
        case 4:
          if ("heather" === l) {
            ((ctx.fillStyle = "#4A3A8E"),
              rr(o - (e.side ? 30 : 0), e.y, 30, 8, 4),
              ctx.fill(),
              (ctx.fillStyle = "#B4C84A"),
              rr(o - (e.side ? 30 : 0), e.y - 2, 30, 4, 2),
              ctx.fill());
            for (let t = 0; t < 4; t++)
              lavender(o + i * (6 + 6 * t), e.y - 1, 12 + (t % 2) * 4, 0.2 * (t - 1.5));
          } else
            (drawVine({ x: o + 6 * i, y: e.y, l: 40 * e.s, ph: e.ph }, "#5E8F4E", "#8CBF64"),
              drawVine({ x: o + 14 * i, y: e.y + 4, l: 28 * e.s, ph: e.ph + 1 }, "#5E8F4E", "#8CBF64"));
          break;
        default:
          (drawVine({ x: o + 4 * i, y: e.y, l: 34 * e.s, ph: e.ph }, C.vine, C.vleaf),
            bush(o, e.y + 2, 0.7 * e.s, e.side ? Math.PI + 0.5 : -0.5, [C.lw2, C.lw1], 4));
      }
    else if ("koi" === l || "pagoda" === l) {
      if (e.k < 2) continue;
      switch (e.k) {
        case 2:
          paperL(o + 14 * i, e.y, 0.8);
          break;
        case 3:
          for (let t = 0; t < 3; t++) wisteria(o + i * (6 + 7 * t), e.y, 20 + 8 * t, C.lav, "#CBB7F2");
          break;
        case 4:
          sakCanopy(o + 6 * i, e.y, 0.6, ["#EBA9C9", "#F2C2D8", "#DD94BB"]);
          break;
        default:
          bush(o, e.y, 0.8 * e.s, e.side ? Math.PI + 0.3 : -0.3, ["#7CB85A", "#94CC6E"], 5);
      }
    }
  }
}
function slFG(t) {
  const l = t.style;
  for (const e of t.fg) {
    const c = e.y - 1.15 * t.cam.y;
    if (c < -160 || c > VH + 160) continue;
    const o = 0 === e.side,
      i = o ? -6 : VW + 6,
      a = o ? 1 : -1;
    "koi" === l || "pagoda" === l
      ? (sakCanopy(i, c, 1.25 * e.s, ["#C77AA6", "#D58DB4", "#B86A98"]),
        e.r < 0.45 && paperL(i + 24 * a, c + 36, 0.9))
      : "pirate" === l
        ? (bush(i, c, 1.3 * e.s, o ? -0.1 : Math.PI + 0.1, [C.lw3, C.lw4], 6),
          e.r < 0.5 &&
            ((ctx.fillStyle = "rgba(169,221,248,.25)"),
            circ(i + 16 * a, c + 18, 16),
            drawCrystalShape(i + 16 * a, c + 20, 0.9)))
        : (bush(i, c, 1.4 * e.s, o ? -0.1 : Math.PI + 0.1, [C.lw3, C.lw4], 6),
          e.r < 0.5 &&
            (wisteria(i + 10 * a, c + 6, 36 * e.s, "#8D78C9", "#A28FD8"),
            wisteria(i + 20 * a, c + 4, 26 * e.s, "#A28FD8", "#8D78C9")));
  }
}
function slAmb(t) {
  const l = t.style,
    e = "koi" === l || "pagoda" === l;
  for (const c of t.amb) {
    const o =
        ((((c.y + t.t * c.v * ("fly" === c.k ? 6 : 16) - 0.9 * t.cam.y) % (VH + 40)) + VH + 40) % (VH + 40)) -
        20,
      i = ((((c.x + 14 * Math.sin(0.8 * t.t + c.ph)) % (VW + 20)) + VW + 20) % (VW + 20)) - 10;
    if ("petal" === c.k)
      e
        ? ((ctx.fillStyle = "#F9C6DA"), ell(i, o, 3, 1.8, 1.6 * t.t + c.ph))
        : "pirate" === l
          ? ((ctx.strokeStyle = "rgba(205,238,255,.5)"),
            (ctx.lineWidth = 1),
            ctx.beginPath(),
            ctx.arc(i, o, 2.2, 0, 6.283),
            ctx.stroke())
          : ((ctx.fillStyle = "#E7DBFF"), ell(i, o, 2.4, 1.5, t.t + c.ph));
    else {
      const l = 0.4 + 0.4 * Math.sin(3 * t.t + c.ph);
      ((ctx.fillStyle = `rgba(255,240,170,${0.25 * l})`),
        circ(i, o, 6),
        (ctx.fillStyle = `rgba(255,246,200,${l})`),
        circ(i, o, 1.6));
    }
  }
}
function slBflies(t) {
  if ("koi" === t.style)
    for (let l = 0; l < 2; l++)
      dragonfly(
        120 + 130 * l + 60 * Math.sin(0.5 * t.t + 2 * l),
        t.water - 60 - 240 * l + 20 * Math.sin(0.9 * t.t + l),
      );
  for (const l of t.bf) {
    const e = l.x + 34 * Math.sin(0.6 * t.t + l.ph),
      c = l.y + 16 * Math.sin(1.3 * t.t + 2 * l.ph),
      o = 0.25 + 0.9 * Math.abs(Math.sin(11 * t.t + l.ph));
    (ctx.save(),
      ctx.translate(e, c),
      ctx.scale(0.8, 0.8),
      (ctx.fillStyle = l.c),
      ctx.save(),
      ctx.scale(o, 1),
      ell(-4, -2, 4, 3.4, 0.4),
      ell(4, -2, 4, 3.4, -0.4),
      ell(-3, 2.5, 2.6, 2.2),
      ell(3, 2.5, 2.6, 2.2),
      ctx.restore(),
      (ctx.fillStyle = "#5B4E8A"),
      rr(-0.8, -4, 1.6, 8, 0.8),
      ctx.fill(),
      ctx.restore());
  }
}
function sBottle(t, l, e, c, o) {
  ((ctx.fillStyle = c),
    rr(t - 0.32 * e, l - 0.62 * e, 0.64 * e, 0.62 * e, 0.18 * e),
    ctx.fill(),
    rr(t - 0.13 * e, l - 0.86 * e, 0.26 * e, 0.28 * e, 2),
    ctx.fill(),
    (ctx.fillStyle = o || "#B07A56"),
    rr(t - 0.15 * e, l - 0.98 * e, 0.3 * e, 0.14 * e, 2),
    ctx.fill(),
    (ctx.fillStyle = "rgba(255,255,255,.45)"),
    rr(t - 0.22 * e, l - 0.54 * e, 0.1 * e, 0.36 * e, 1),
    ctx.fill());
}
function sJar(t, l, e, c, o) {
  ((ctx.fillStyle = "rgba(220,236,255,.55)"),
    rr(t - e / 2, l - 1.1 * e, e, 1.1 * e, 4),
    ctx.fill(),
    (ctx.fillStyle = c),
    rr(t - e / 2 + 2, l - 0.7 * e, e - 4, 0.7 * e - 2, 3),
    ctx.fill(),
    (ctx.fillStyle = o || "#8A5A40"),
    rr(t - e / 2 - 1, l - 1.2 * e, e + 2, 5, 2),
    ctx.fill());
}
function sBooks(t, l, e, c) {
  const o = ["#8E5EC4", "#C2507E", "#4E7AB8", "#E3A52C", "#6E9F5A", "#B48AE6", "#D9734E", "#5E9FB0"];
  let i = t;
  for (let t = 0; t < e; t++) {
    const e = 14 + ((7 * t + c) % 3) * 4,
      a = 5 + ((t + c) % 2) * 2;
    ((ctx.fillStyle = o[(t + c) % o.length]),
      rr(i, l - e, a, e, 1),
      ctx.fill(),
      (ctx.fillStyle = "rgba(255,255,255,.35)"),
      ctx.fillRect(i + 1, l - e + 3, a - 2, 1.4),
      ctx.fillRect(i + 1, l - 5, a - 2, 1),
      (i += a + 1));
  }
  return (
    ctx.save(),
    ctx.translate(i + 5, l),
    ctx.rotate(-0.25),
    (ctx.fillStyle = o[(e + c) % o.length]),
    rr(0, -16, 6, 16, 1),
    ctx.fill(),
    ctx.restore(),
    i + 12
  );
}
function sPot(t, l, e, c) {
  ((ctx.fillStyle = "#C98A5E"),
    ctx.beginPath(),
    ctx.moveTo(t - 8 * e, l - 12 * e),
    ctx.lineTo(t + 8 * e, l - 12 * e),
    ctx.lineTo(t + 6 * e, l),
    ctx.lineTo(t - 6 * e, l),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#B07A56"),
    rr(t - 9 * e, l - 14 * e, 18 * e, 4 * e, 2),
    ctx.fill(),
    bush(t, l - 13 * e, 0.55 * e, -Math.PI / 2, c || ["#5FAA6B", "#7CC27E"], 6));
}
function sCrystal(t, l, e, c, o) {
  (ctx.save(), ctx.translate(t, l), ctx.scale(e, e));
  for (const [t, l, e] of [
    [-5, 14, -0.3],
    [0, 20, 0],
    [5, 12, 0.3],
  ])
    (ctx.save(),
      ctx.translate(t, 0),
      ctx.rotate(e),
      (ctx.fillStyle = c),
      ctx.beginPath(),
      ctx.moveTo(-3, 0),
      ctx.lineTo(-3, 0.7 * -l),
      ctx.lineTo(0, -l),
      ctx.lineTo(3, 0.7 * -l),
      ctx.lineTo(3, 0),
      ctx.closePath(),
      ctx.fill(),
      (ctx.fillStyle = o),
      ctx.beginPath(),
      ctx.moveTo(-3, 0),
      ctx.lineTo(-3, 0.7 * -l),
      ctx.lineTo(0, -l),
      ctx.lineTo(0, 0),
      ctx.closePath(),
      ctx.fill(),
      ctx.restore());
  ctx.restore();
}
const SHK = 0.78;
function sqOrig(t, l, e, c) {
  const o = 1 * Math.sin(3 * T),
    i = 0.08 * Math.sin(1.8 * T);
  (ctx.save(),
    ctx.translate(t, l + o),
    ctx.scale(e, e),
    ctx.save(),
    ctx.rotate(i),
    (ctx.fillStyle = "#C9733C"),
    ctx.beginPath(),
    ctx.moveTo(6, -4),
    ctx.quadraticCurveTo(22, -8, 20, -26),
    ctx.quadraticCurveTo(18, -42, 4, -40),
    ctx.quadraticCurveTo(14, -34, 10, -24),
    ctx.quadraticCurveTo(6, -14, 0, -10),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#E39A5E"),
    ell(16, -28, 4, 8, 0.3),
    ctx.restore(),
    (ctx.fillStyle = "#D98A4E"),
    ell(-2, -10, 9, 11),
    (ctx.fillStyle = "#F2D3AE"),
    ell(-5, -8, 5, 7),
    (ctx.fillStyle = "#D98A4E"),
    circ(-6, -24, 8),
    ctx.beginPath(),
    ctx.moveTo(-10, -30),
    ctx.lineTo(-12, -38),
    ctx.lineTo(-6, -31),
    ctx.fill(),
    ctx.beginPath(),
    ctx.moveTo(-3, -31),
    ctx.lineTo(-2, -39),
    ctx.lineTo(1, -30),
    ctx.fill(),
    (ctx.fillStyle = "#2E2A36"),
    Math.sin(1.7 * T) > 0.97 ? (rr(-11.6, -25.4, 3.2, 0.9, 0.4), ctx.fill()) : circ(-10, -25, 1.6),
    (ctx.fillStyle = "#6E4434"),
    circ(-14, -22, 1.4),
    (ctx.fillStyle = "#9A6648"),
    ell(-9, -13, 3.5, 4),
    (ctx.fillStyle = "#6E4434"),
    rr(-11, -18, 4, 2.5, 1),
    ctx.fill(),
    c &&
      (ctx.save(),
      ctx.translate(-8, -16),
      ctx.rotate(0.45 * Math.sin(9 * T) - 1.9),
      (ctx.fillStyle = "#D98A4E"),
      rr(-2.4, -12, 4.8, 12, 2.4),
      ctx.fill(),
      (ctx.fillStyle = "#F2D3AE"),
      circ(0, -12, 2.8),
      ctx.restore()),
    ctx.restore());
}
