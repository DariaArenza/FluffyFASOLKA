// 18_poziomy_sekretne_wyglad.js — wygląd sekretnych poziomów, część 1: jaskinia wrzosowa (buildHeather, tło, wyspy, kamienie) i drobne rekwizyty (wazy, zwoje, bonsai, latarnie, lilie, lotos)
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
