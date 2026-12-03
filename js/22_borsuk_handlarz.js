// 22_borsuk_handlarz.js — borsuk-handlarz (VENDOR): mapa, płaszcz, sakiewki, okno handlu
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
let VENDOR = null,
  VEND = null;
function placeVendor() {
  VENDOR = null;
  let t = 0;
  try {
    t = +localStorage.getItem("fasolka_vmiss") || 0;
  } catch (t) {}
  const l = (t) => {
    try {
      localStorage.setItem("fasolka_vmiss", t);
    } catch (t) {}
  };
  if (t < 2 && Math.random() < 0.25) return void l(t + 1);
  const e = [
      ...hatItems,
      ...crystals.map((t) => ({ x: t.x, y: t.py })),
      ...doors.filter((t) => "C" === t.side),
      ...cheeses.map((t) => ({ x: t.x, y: t.y, sm: 1 })),
    ],
    c = plats.filter((t) => {
      if (!("float" === t.t && t.w >= 80 && t.y > 360 && t.y < 2350) || t.petal || t.hid || t.top || t.vault)
        return !1;
      const l = t.x + 0.7 * t.w;
      return !e.some((e) => Math.abs(e.x - l) < (e.sm ? 20 : 38) && e.y < t.y + 10 && e.y > t.y - 80);
    });
  if (!c.length) return void l(t + 1);
  const o = c[Math.floor(Math.random() * c.length)];
  l(0);
  const i = [];
  SKINS.forEach((t, l) => {
    l > 0 && (void 0 === t.bio || t.bio === BI) && i.push(l);
  });
  for (let t = i.length - 1; t > 0; t--) {
    const l = Math.floor(Math.random() * (t + 1));
    [i[t], i[l]] = [i[l], i[t]];
  }
  i.sort((t, l) => (SKOWN[SKINS[t].id] ? 1 : 0) - (SKOWN[SKINS[l].id] ? 1 : 0));
  const a = i.slice(0, 4),
    r = [0, 1, 2, 3, 4, 5].sort(() => Math.random() - 0.5),
    x = [-1, -1, -1, -1, -1, -1];
  (a.forEach((t, l) => (x[r[l]] = t)), (VENDOR = { x: o.x + 0.7 * o.w, y: o.y, p: o, stock: x }));
}
function nearVendor() {
  return (
    VENDOR &&
    !VENDOR.poof &&
    !SL &&
    P.onG &&
    Math.abs(P.x + P.w / 2 - VENDOR.x) < 34 &&
    Math.abs(P.y + P.h - VENDOR.y) < 6
  );
}
function drawBadgerMap() {
  if (VENDOR) {
    if (VENDOR.poof && T >= VENDOR.poof) {
      const t = (T - VENDOR.poof) / 0.9;
      if (t >= 1) return void (VENDOR = null);
      (ctx.save(), (ctx.globalAlpha = Math.max(0, 1 - 2.4 * t)), drawBadgerBody(), ctx.restore());
      for (let l = 0; l < 9; l++) {
        const e = 0.7 * l + 1,
          c = 8 + 26 * t * (0.6 + 0.4 * Math.sin(3 * l)),
          o = VENDOR.x + Math.cos(2.1 * e) * c * 0.9,
          i = VENDOR.y - 22 + Math.sin(2.1 * e) * c * 0.6 - 16 * t;
        ((ctx.fillStyle = `rgba(236,230,246,${0.85 * (1 - t)})`),
          circ(o, i, (7 + (l % 3) * 3) * (0.5 + 0.8 * t)));
      }
      return (
        (ctx.fillStyle = `rgba(200,190,220,${0.6 * (1 - t)})`),
        void circ(VENDOR.x, VENDOR.y - 20 - 20 * t, 14 + 16 * t)
      );
    }
    drawBadgerBody();
  }
}
function drawBadgerBody() {
  const t = VENDOR.x,
    l = VENDOR.y,
    e = nearVendor() || Math.sin(0.7 * T) > 0.92 ? 1 : 0,
    c = 0.6 * Math.sin(2 * T);
  ((ctx.fillStyle = "rgba(40,30,60,.18)"),
    ell(t, l, 16, 3),
    (ctx.fillStyle = "#3E3A56"),
    ctx.beginPath(),
    ctx.moveTo(t - 13, l),
    ctx.lineTo(t - 11, l - 30 + c),
    ctx.quadraticCurveTo(t, l - 36 + c, t + 11, l - 30 + c),
    ctx.lineTo(t + 13, l),
    ctx.closePath(),
    ctx.fill(),
    e
      ? ((ctx.fillStyle = "#5E2E4E"),
        ctx.beginPath(),
        ctx.moveTo(t + 1, l - 2),
        ctx.lineTo(t + 1, l - 28 + c),
        ctx.lineTo(t + 16, l - 24 + c),
        ctx.lineTo(t + 18, l - 2),
        ctx.closePath(),
        ctx.fill(),
        (ctx.fillStyle = "rgba(214,236,255,.6)"),
        rr(t + 6, l - 22 + c, 7, 8, 3),
        ctx.fill(),
        rr(t + 6, l - 12 + c, 7, 8, 3),
        ctx.fill(),
        (ctx.fillStyle = "#F2C94C"),
        circ(t + 9.5, l - 17 + c, 1.4),
        circ(t + 9.5, l - 7 + c, 1.4))
      : ((ctx.strokeStyle = "#2A2740"),
        (ctx.lineWidth = 1.2),
        ctx.beginPath(),
        ctx.moveTo(t, l - 1),
        ctx.lineTo(t, l - 28 + c),
        ctx.stroke()),
    (ctx.fillStyle = "#E8B04A"),
    rr(t - 12, l - 14 + c, 24, 3, 1.5),
    ctx.fill(),
    (ctx.fillStyle = "#55506E"),
    ctx.beginPath(),
    ctx.moveTo(t - 12, l - 30 + c),
    ctx.lineTo(t - 5, l - 36 + c),
    ctx.lineTo(t, l - 31 + c),
    ctx.lineTo(t + 5, l - 36 + c),
    ctx.lineTo(t + 12, l - 30 + c),
    ctx.closePath(),
    ctx.fill());
  const o = l - 42 + c,
    i = Math.floor(1.6 * T),
    a = 43758.5 * Math.sin(12.9898 * i),
    r = a - Math.floor(a),
    x = P.x + P.w / 2 < t ? -1 : 1,
    n = nearVendor(),
    s = n ? (r < 0.7 ? x : -x) : r < 0.5 ? 1 : -1;
  VENDOR.f !== s && ((VENDOR.f = s), (VENDOR.ft = T));
  const f = VENDOR.f,
    y = 1.6 * T - i,
    h = T - (VENDOR.ft || -9),
    d = Math.min(1, h / 0.08),
    u = h < 0.16 ? 0.6 * Math.sin(120 * h) * (1 - h / 0.16) : 0,
    S = r > 0.82 ? -1.5 * Math.max(0, Math.sin(Math.min(1, y) * Math.PI)) : 0;
  (ctx.save(),
    ctx.translate(t + u, o + 0.5 * S),
    ctx.scale(f * (0.75 + 0.25 * d), 1),
    (ctx.fillStyle = "#4E4858"),
    circ(-5, -7, 3),
    (ctx.fillStyle = "#8A8496"),
    circ(-5, -7, 1.5),
    (ctx.fillStyle = "#F2EEE6"),
    ell(0, 0, 9, 8),
    ell(7, 2.4, 6.5, 4),
    (ctx.fillStyle = "#B9B4C4"),
    ell(-1, 5, 7, 3.2),
    (ctx.strokeStyle = "#2E2A36"),
    (ctx.lineWidth = 4.4),
    (ctx.lineCap = "round"),
    ctx.beginPath(),
    ctx.moveTo(-8, -3),
    ctx.quadraticCurveTo(1, -3.6, 9.5, 1.2),
    ctx.stroke(),
    (ctx.fillStyle = "#2E2A36"),
    circ(13, 2.6, 2.2),
    (ctx.fillStyle = "#4E4858"),
    (ctx.strokeStyle = "#4E4858"),
    (ctx.lineWidth = 0.7),
    ctx.beginPath(),
    ctx.moveTo(11, 5.2),
    ctx.quadraticCurveTo(8, 6.4, 5, 5.6),
    ctx.stroke());
  const p = Math.sin(7.3 * T) > 0.6 ? 1 : Math.sin(5.1 * T) > 0.7 ? -1 : 0,
    m = 0.6 + 0.4 * Math.sin(3 * T);
  if (
    ((ctx.fillStyle = `rgba(255,240,170,${m})`),
    ell(3.2, -2.4, 1.9, 1.5),
    (ctx.fillStyle = "#2E2A36"),
    circ(3.2 + 0.9 * p, 0.3 * S - 2.4, 0.9),
    ctx.restore(),
    n && Math.sin(2.3 * T) > 0.4)
  ) {
    const l = (2.3 * T) % 1;
    ((ctx.fillStyle = `rgba(140,200,240,${0.85 - 0.6 * l})`),
      ctx.beginPath(),
      ctx.moveTo(t - 9 * f, o - 4 + 5 * l),
      ctx.quadraticCurveTo(t - 11.5 * f, o + 5 * l, t - 9 * f, o + 1.5 + 5 * l),
      ctx.quadraticCurveTo(t - 6.5 * f, o + 5 * l, t - 9 * f, o - 4 + 5 * l),
      ctx.fill());
  }
  if (
    (ctx.save(),
    ctx.translate(t + 0.6 * u, o + 0.4 * S),
    ctx.rotate(0.06 * f),
    (ctx.fillStyle = "#2A2740"),
    ell(0, -6, 14, 3.2),
    rr(-8, -16, 16, 10, 4),
    ctx.fill(),
    (ctx.fillStyle = "#8E3A5E"),
    rr(-8, -9, 16, 2.6, 1),
    ctx.fill(),
    ctx.restore(),
    nearVendor())
  ) {
    ctx.font = "700 9px Roboto,Arial,sans-serif";
    const l = "Pssst… skórki? Dobre skórki…",
      e = ctx.measureText(l).width + 16;
    ((ctx.fillStyle = "rgba(40,34,60,.92)"),
      rr(t - e / 2, o - 40, e, 18, 9),
      ctx.fill(),
      (ctx.fillStyle = "#F2E6CF"),
      (ctx.textAlign = "center"),
      (ctx.textBaseline = "middle"),
      ctx.fillText(l, t, o - 31),
      (ctx.textAlign = "left"));
  }
}
function drawPackIco(t, l, e) {
  (ctx.save(),
    ctx.translate(t, l),
    ctx.scale(e, e),
    (ctx.fillStyle = "#8E5EC4"),
    rr(-7, -6, 14, 14, 4),
    ctx.fill(),
    (ctx.strokeStyle = "#6E4AA4"),
    (ctx.lineWidth = 1.6),
    ctx.beginPath(),
    ctx.arc(0, -6, 4, Math.PI, 0),
    ctx.stroke(),
    (ctx.fillStyle = "#B597E8"),
    rr(-7, -6, 14, 5, 3),
    ctx.fill(),
    (ctx.fillStyle = "#F2C14E"),
    rr(-4, 2, 8, 4, 1.5),
    ctx.fill(),
    ctx.restore());
}
function drawVendorHint() {
  if (!VENDOR || VENDOR.poof || SL || won) return;
  const t = VENDOR.y - 30 - camY;
  if (t > -10 && t < VH + 10) return;
  const l = t < 0 ? -1 : 1;
  if ((l < 0 ? -t : t - VH) > 520) return;
  const e = Math.max(26, Math.min(VW - 26, OX + VENDOR.x)),
    c = l < 0 ? (CHAL ? 96 : 74) : VH - 170,
    o = 0.8 + 0.2 * Math.sin(4 * T);
  ((ctx.globalAlpha = o),
    (ctx.fillStyle = "rgba(40,34,60,.88)"),
    rr(e - 30, c - 12, 60, 24, 12),
    ctx.fill(),
    (ctx.fillStyle = "#2A2740"),
    ell(e - 14, c + 3, 8, 2),
    rr(e - 19, c - 4, 10, 7, 3),
    ctx.fill(),
    (ctx.fillStyle = "#8E3A5E"),
    rr(e - 19, c, 10, 1.8, 1),
    ctx.fill(),
    (ctx.fillStyle = "#F2E6CF"),
    (ctx.font = "800 9px Roboto,Arial,sans-serif"),
    (ctx.textAlign = "left"),
    (ctx.textBaseline = "middle"),
    ctx.fillText("psst", e - 5, c + 1),
    (ctx.fillStyle = "#F2C14E"),
    ctx.beginPath(),
    ctx.moveTo(e + 18, c + 5 * l),
    ctx.lineTo(e + 24, c - 3 * l),
    ctx.lineTo(e + 12, c - 3 * l),
    ctx.closePath(),
    ctx.fill(),
    (ctx.globalAlpha = 1));
}
function openVendor() {
  const t = cv.width,
    l = cv.height;
  let e = cv;
  for (const c of [4, 10]) {
    const o = document.createElement("canvas");
    ((o.width = Math.max(8, Math.round(t / c))), (o.height = Math.max(8, Math.round(l / c))));
    const i = o.getContext("2d");
    ((i.imageSmoothingEnabled = !0),
      (i.imageSmoothingQuality = "high"),
      i.drawImage(e, 0, 0, o.width, o.height),
      (e = o));
  }
  const c = e,
    o = VENDOR.stock;
  let i = o.findIndex((t) => t >= 0 && SKINS[t].id === SKIN);
  (i < 0 && (i = o.findIndex((t) => t >= 0)),
    (VEND = { t: 0, sel: i, stock: o, snap: c, msg: "", msgT: 0 }),
    clearInput(),
    sfx("crystal"));
}
function closeVendor() {
  ((VEND = null),
    (playT = T - 8),
    VENDOR &&
      ((VENDOR.poof = T + 0.5), ftx.push({ x: VENDOR.x, y: VENDOR.y - 70, t: 0, s: "Nikomu ani słowa…" })));
}
function vendK() {
  return Math.min(VW / 372, (VH - 150) / 470);
}
function vendXY(t, l) {
  const e = vendK();
  return [VW / 2 + (t - 186) * e, 62 + l * e];
}
function vendTap(t, l) {
  if (!VEND) return;
  const e = vendK();
  for (const c of vendDomes()) {
    const [o, i] = vendXY(c.x, c.y - 30);
    if (Math.abs(t - o) < 26 * e && Math.abs(l - i) < 38 * e) return ((VEND.sel = c.i - 1), void sfx("jump"));
  }
  const c = vendButtons();
  for (const e of c) if (t > e.x && t < e.x + e.w && l > e.y && l < e.y + e.h) return void e.fn();
}
function vendButtons() {
  const t = VEND.stock[VEND.sel],
    l = VH - 64,
    e = Math.min(150, 0.4 * VW),
    c = [];
  if (t < 0)
    c.push({
      x: VW / 2 - e - 6,
      y: l,
      w: e,
      h: 40,
      t: "Wyprzedane",
      main: 1,
      off: 1,
      fn: () => {
        ((VEND.msg = "Pusto. Wpadnij innym razem…"), (VEND.msgT = T), sfx("land"));
      },
    });
  else {
    const o = SKINS[t],
      i = SKOWN[o.id],
      a = SKIN === o.id;
    c.push({
      x: VW / 2 - e - 6,
      y: l,
      w: e,
      h: 40,
      t: a ? "Założona ✓" : i ? "Załóż" : `Kup · ${o.p}`,
      cheese: !i && !a,
      main: 1,
      fn: () => {
        if (!a) {
          if (i)
            return (
              (SKIN = o.id),
              saveSkins(),
              sfx("crystal"),
              (VEND.msg = "Pasuje jak ulał!"),
              void (VEND.msgT = T)
            );
          if (CHW < o.p)
            return ((VEND.msg = `Brakuje ci ${o.p - CHW} sera, kolego…`), (VEND.msgT = T), void sfx("land"));
          (addCheese(-o.p),
            (SKOWN[o.id] = 1),
            (SKIN = o.id),
            saveSkins(),
            sfx("win"),
            (VEND.msg = "Interes ubity. Nikomu ani słowa…"),
            (VEND.msgT = T));
        }
      },
    });
  }
  return (c.push({ x: VW / 2 + 6, y: l, w: e, h: 40, t: "Odejdź", fn: closeVendor }), c);
}
function drawVend() {
  const t = VEND,
    l = vendK(),
    e = Math.min(1, 3 * t.t);
  (ctx.save(),
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0),
    (ctx.imageSmoothingEnabled = !0),
    (ctx.imageSmoothingQuality = "high"),
    ctx.drawImage(t.snap, 0, 0, cv.width / dpr, cv.height / dpr),
    ctx.restore(),
    (ctx.fillStyle = "rgba(24,16,40,.55)"),
    ctx.fillRect(0, 0, VW, VH));
  const c = ctx.createRadialGradient(VW / 2, 0.45 * VH, 40, VW / 2, 0.45 * VH, 0.7 * Math.max(VW, VH));
  (c.addColorStop(0, "rgba(255,220,160,.10)"),
    c.addColorStop(1, "rgba(10,6,20,.55)"),
    (ctx.fillStyle = c),
    ctx.fillRect(0, 0, VW, VH),
    ctx.save(),
    ctx.translate(VW / 2, 62),
    ctx.scale(l * (0.9 + 0.1 * e), l * (0.9 + 0.1 * e)),
    ctx.translate(-186, 0),
    (ctx.globalAlpha = e),
    drawCoat(t),
    ctx.restore(),
    (ctx.globalAlpha = 1),
    (ctx.fillStyle = "rgba(255,253,248,.92)"),
    rr(10, 10, 124, 30, 15),
    ctx.fill(),
    drawPackIco(28, 25, 1),
    drawCheese(50, 26, 0.7),
    (ctx.fillStyle = C.ink),
    (ctx.font = "800 14px Roboto,Arial,sans-serif"),
    (ctx.textBaseline = "middle"),
    (ctx.textAlign = "left"),
    ctx.fillText(String(CHW), 64, 26),
    (ctx.font = "800 12px Roboto,Arial,sans-serif"),
    (ctx.textAlign = "center"));
  const o = "Czas stoi – handel z Borsukiem Bazylim",
    i = ctx.measureText(o).width + 40;
  ((ctx.fillStyle = "rgba(62,40,70,.92)"),
    rr(VW / 2 - i / 2, 46, i, 24, 12),
    ctx.fill(),
    (ctx.fillStyle = "#F2C14E"),
    rr(VW / 2 - i / 2 + 12, 52, 3.4, 12, 1.5),
    ctx.fill(),
    rr(VW / 2 - i / 2 + 18, 52, 3.4, 12, 1.5),
    ctx.fill(),
    (ctx.fillStyle = "#F2E6CF"),
    ctx.fillText(o, VW / 2 + 8, 58));
  const a = t.stock[t.sel],
    r =
      a < 0
        ? { n: "Pusta kieszonka", d: "Wyprzedane – zajrzyj przy następnym spotkaniu.", p: 0, id: "-" }
        : SKINS[a];
  ((ctx.fillStyle = "rgba(255,248,236,.96)"),
    rr(VW / 2 - Math.min(170, VW / 2 - 10), VH - 150, Math.min(340, VW - 20), 78, 16),
    ctx.fill(),
    (ctx.fillStyle = "#4B3F78"),
    (ctx.font = "800 15px Roboto,Arial,sans-serif"),
    ctx.fillText(r.n, VW / 2, VH - 130),
    (ctx.font = "600 11px Roboto,Arial,sans-serif"),
    (ctx.fillStyle = "#6B5A8E"),
    ctx.fillText(r.d, VW / 2, VH - 112, Math.min(320, VW - 30)),
    (ctx.font = "800 12px Roboto,Arial,sans-serif"),
    (ctx.fillStyle = SKOWN[r.id] ? "#3E7A3A" : "#B07A20"),
    ctx.fillText(
      a < 0
        ? "Borsuk wzrusza ramionami"
        : SKOWN[r.id]
          ? "✓ Masz już tę skórkę"
          : `Cena: ${r.p} sera` + (void 0 !== r.bio ? " · skórka biomowa" : ""),
      VW / 2,
      VH - 92,
    ));
  for (const t of vendButtons()) {
    ((ctx.fillStyle = t.off ? "#B8AECB" : t.main ? "#8E5EC4" : "rgba(255,248,236,.95)"),
      rr(t.x, t.y, t.w, t.h, t.h / 2),
      ctx.fill(),
      (ctx.fillStyle = t.main ? "#fff" : "#5B4A8E"),
      (ctx.font = "800 13px Roboto,Arial,sans-serif"));
    const l = t.x + t.w / 2 - (t.cheese ? 9 : 0);
    (ctx.fillText(t.t, l, t.y + t.h / 2 + 1),
      t.cheese && drawCheese(l + ctx.measureText(t.t).width / 2 + 12, t.y + t.h / 2 + 1, 0.6));
  }
  if (t.msg && T - t.msgT < 2.6) {
    ((ctx.globalAlpha = Math.min(1, 2 * (2.6 - (T - t.msgT)))),
      (ctx.font = "800 12px Roboto,Arial,sans-serif"));
    const l = ctx.measureText(t.msg).width + 26;
    ((ctx.fillStyle = "rgba(40,30,60,.94)"),
      rr(VW / 2 - l / 2, VH - 186, l, 26, 13),
      ctx.fill(),
      (ctx.fillStyle = "#FFE58A"),
      ctx.fillText(t.msg, VW / 2, VH - 172),
      (ctx.globalAlpha = 1));
  }
  ctx.textAlign = "left";
}
function coatLantern(t, l) {
  ((ctx.strokeStyle = "#C08A2C"), (ctx.lineWidth = 2));
  for (let e = 0; e < 4; e++)
    (ctx.beginPath(), ctx.ellipse(t, l - 42 + 8 * e, 2.4, 4, 0, 0, 6.283), ctx.stroke());
  ((ctx.fillStyle = "rgba(255,214,120,.28)"),
    circ(t, l + 6, 26 + 2 * Math.sin(3 * T + t)),
    (ctx.fillStyle = "#3E3250"),
    ctx.beginPath(),
    ctx.moveTo(t - 12, l - 10),
    ctx.lineTo(t + 12, l - 10),
    ctx.lineTo(t + 7, l - 18),
    ctx.lineTo(t - 7, l - 18),
    ctx.closePath(),
    ctx.fill(),
    rr(t - 11, l - 10, 22, 4, 2),
    ctx.fill(),
    rr(t - 10, l + 18, 20, 5, 2),
    ctx.fill(),
    (ctx.fillStyle = "#FFD866"),
    rr(t - 8, l - 6, 16, 24, 4),
    ctx.fill(),
    (ctx.fillStyle = "#FFF2B8"),
    rr(t - 4, l - 3, 8, 18, 3),
    ctx.fill(),
    (ctx.strokeStyle = "#3E3250"),
    (ctx.lineWidth = 1.6));
  for (const e of [-4, 4])
    (ctx.beginPath(), ctx.moveTo(t + e, l - 6), ctx.lineTo(t + e, l + 18), ctx.stroke());
}
function goldBuckle(t, l, e, c) {
  ((ctx.fillStyle = "#C08A2C"),
    rr(t - e / 2, l - c / 2, e, c, 4),
    ctx.fill(),
    (ctx.fillStyle = "#F2C14E"),
    rr(t - e / 2 + 2, l - c / 2 + 2, e - 4, c - 4, 3),
    ctx.fill(),
    (ctx.fillStyle = "#3E3250"),
    rr(t - e / 2 + 6, l - c / 2 + 5, e - 12, c - 10, 2),
    ctx.fill(),
    (ctx.fillStyle = "#F2C14E"),
    rr(t - 2, l - c / 2 + 3, 4, c - 6, 1.5),
    ctx.fill(),
    (ctx.fillStyle = "rgba(255,255,255,.4)"),
    rr(t - e / 2 + 3, l - c / 2 + 3, e - 6, 2, 1),
    ctx.fill());
}
function mouseEmblem(t, l, e, c) {
  ((ctx.fillStyle = c),
    circ(t, l + 1 * e, 4 * e),
    circ(t - 4 * e, l - 3 * e, 2.6 * e),
    circ(t + 4 * e, l - 3 * e, 2.6 * e));
}
function pocket(t, l, e, c) {
  ((ctx.fillStyle = "#2E2A44"),
    rr(t, l, e, c, 8),
    ctx.fill(),
    (ctx.fillStyle = "#3B3656"),
    rr(t, l, e, 10, 5),
    ctx.fill(),
    (ctx.strokeStyle = "#5A5478"),
    (ctx.lineWidth = 1.2),
    ctx.setLineDash([3, 3]),
    ctx.strokeRect(t + 4, l + 12, e - 8, c - 16),
    ctx.setLineDash([]));
}
const POUCH = [
  [80, 170, 0.07],
  [72, 272, 0.02],
  [82, 374, -0.04],
  [292, 170, -0.07],
  [300, 272, -0.02],
  [290, 374, 0.04],
];
function vendDomes() {
  return POUCH.map((t, l) => ({ x: t[0], y: t[1] + 30, i: l + 1 }));
}
function flapPath() {
  (ctx.beginPath(),
    ctx.moveTo(134, 70),
    ctx.quadraticCurveTo(140, 270, 144, 470),
    ctx.quadraticCurveTo(80, 482, 16, 464),
    ctx.quadraticCurveTo(-6, 300, 6, 170),
    ctx.quadraticCurveTo(18, 86, 86, 50),
    ctx.quadraticCurveTo(114, 58, 134, 70),
    ctx.closePath());
}
function flap(t) {
  (ctx.save(),
    t < 0 && (ctx.translate(372, 0), ctx.scale(-1, 1)),
    (ctx.fillStyle = "rgba(20,12,30,.35)"),
    ctx.beginPath(),
    ctx.moveTo(134, 70),
    ctx.quadraticCurveTo(152, 270, 160, 470),
    ctx.lineTo(140, 470),
    ctx.closePath(),
    ctx.fill(),
    flapPath(),
    (ctx.fillStyle = "#3E2448"),
    ctx.fill(),
    ctx.save(),
    ctx.clip());
  const l = ctx.createLinearGradient(140, 0, 0, 0);
  (l.addColorStop(0, "rgba(14,6,22,.55)"),
    l.addColorStop(0.35, "rgba(14,6,22,.12)"),
    l.addColorStop(1, "rgba(255,200,230,.10)"),
    (ctx.strokeStyle = "rgba(160,108,210,.26)"),
    (ctx.lineWidth = 1.3));
  for (let t = -14; t < 16; t++) {
    const l = 26 * t;
    (ctx.beginPath(),
      ctx.moveTo(l, 40),
      ctx.quadraticCurveTo(l + 130, 250, l + 250, 480),
      ctx.stroke(),
      ctx.beginPath(),
      ctx.moveTo(l + 260, 40),
      ctx.quadraticCurveTo(l + 120, 250, l + 10, 480),
      ctx.stroke());
  }
  ctx.fillStyle = "rgba(242,201,78,.38)";
  for (let t = 60; t < 470; t += 26)
    for (let l = 0; l < 150; l += 26) circ(l + (((t / 26) | 0) % 2) * 13 + 8 * Math.sin(0.01 * t), t, 1.3);
  ctx.lineCap = "round";
  for (const [t, l] of [
    [104, 10],
    [52, 8],
    [118, 6],
  ])
    ((ctx.strokeStyle = "rgba(12,4,20,.22)"),
      (ctx.lineWidth = l),
      ctx.beginPath(),
      ctx.moveTo(t + 8, 90),
      ctx.quadraticCurveTo(t - 10, 280, t + 4, 470),
      ctx.stroke(),
      (ctx.strokeStyle = "rgba(255,220,240,.06)"),
      (ctx.lineWidth = 0.5 * l),
      ctx.beginPath(),
      ctx.moveTo(t + 12, 90),
      ctx.quadraticCurveTo(t - 4, 280, t + 10, 470),
      ctx.stroke());
  ((ctx.fillStyle = l),
    ctx.fillRect(-10, 30, 160, 450),
    (ctx.strokeStyle = "#4A4566"),
    (ctx.lineWidth = 30),
    ctx.beginPath(),
    ctx.moveTo(86, 50),
    ctx.quadraticCurveTo(18, 86, 6, 170),
    ctx.quadraticCurveTo(-6, 300, 16, 464),
    ctx.quadraticCurveTo(80, 482, 144, 470),
    ctx.stroke(),
    (ctx.strokeStyle = "#5A5478"),
    (ctx.lineWidth = 6),
    ctx.beginPath(),
    ctx.moveTo(80, 58),
    ctx.quadraticCurveTo(26, 96, 18, 172),
    ctx.quadraticCurveTo(8, 300, 26, 454),
    ctx.stroke(),
    (ctx.strokeStyle = "#C9A57A"),
    (ctx.lineWidth = 1),
    ctx.setLineDash([3, 3]),
    ctx.beginPath(),
    ctx.moveTo(90, 62),
    ctx.quadraticCurveTo(34, 100, 26, 174),
    ctx.quadraticCurveTo(16, 300, 32, 452),
    ctx.quadraticCurveTo(84, 464, 142, 456),
    ctx.stroke(),
    ctx.setLineDash([]),
    ctx.restore(),
    (ctx.fillStyle = "#B9B4CC"),
    ctx.beginPath(),
    ctx.moveTo(88, 48),
    ctx.lineTo(130, 68),
    ctx.quadraticCurveTo(110, 96, 84, 124),
    ctx.quadraticCurveTo(52, 112, 32, 118),
    ctx.quadraticCurveTo(46, 74, 88, 48),
    ctx.fill(),
    (ctx.fillStyle = "#8E88A8"),
    ctx.beginPath(),
    ctx.moveTo(84, 124),
    ctx.quadraticCurveTo(52, 112, 32, 118),
    ctx.lineTo(28, 128),
    ctx.quadraticCurveTo(54, 122, 82, 134),
    ctx.closePath(),
    ctx.fill(),
    (ctx.strokeStyle = "#8E88A8"),
    (ctx.lineWidth = 1),
    ctx.setLineDash([2.5, 2.5]),
    ctx.beginPath(),
    ctx.moveTo(86, 56),
    ctx.quadraticCurveTo(52, 80, 40, 112),
    ctx.stroke(),
    ctx.setLineDash([]),
    ctx.restore());
}
function paw(t) {
  (ctx.save(),
    t < 0 && (ctx.translate(372, 0), ctx.scale(-1, 1)),
    (ctx.fillStyle = "#3E3A56"),
    ctx.beginPath(),
    ctx.moveTo(-40, 140),
    ctx.quadraticCurveTo(-20, 200, -6, 236),
    ctx.lineTo(18, 250),
    ctx.quadraticCurveTo(-4, 170, -14, 120),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#B9B4CC"),
    ctx.save(),
    ctx.translate(-2, 236),
    ctx.rotate(-0.5),
    rr(-14, -6, 28, 12, 5),
    ctx.fill(),
    ctx.restore(),
    (ctx.fillStyle = "#4E4858"),
    ell(12, 254, 15, 13, 0.4),
    (ctx.fillStyle = "#5E586A"),
    ell(8, 250, 7, 5, 0.4),
    (ctx.fillStyle = "#E9E4DA"));
  for (let t = 0; t < 4; t++) {
    const l = 244 + 6 * t;
    (ctx.beginPath(),
      ctx.moveTo(22, l),
      ctx.lineTo(33, l + 2),
      ctx.lineTo(22, l + 5),
      ctx.closePath(),
      ctx.fill());
  }
  ctx.restore();
}
function vPouch(t, l, e, c, o) {
  if (
    (ctx.save(),
    ctx.translate(t, l),
    ctx.rotate(e),
    o && ((ctx.fillStyle = `rgba(255,226,140,${0.3 + 0.15 * Math.sin(4 * T)})`), ell(0, -2, 36, 44)),
    c < 0)
  )
    return (
      (ctx.fillStyle = "#2C1A36"),
      rr(-24, -32, 48, 64, 10),
      ctx.fill(),
      (ctx.fillStyle = "rgba(214,236,255,.12)"),
      rr(-24, -22, 48, 54, 10),
      ctx.fill(),
      (ctx.strokeStyle = "rgba(230,240,255,.5)"),
      (ctx.lineWidth = 1.2),
      ctx.stroke(),
      (ctx.strokeStyle = "#C9A57A"),
      (ctx.lineWidth = 0.9),
      ctx.setLineDash([2.4, 2.4]),
      rr(-27, -35, 54, 70, 12),
      ctx.stroke(),
      ctx.setLineDash([]),
      (ctx.fillStyle = "#8E3A5E"),
      rr(-25, -34, 50, 12, 5),
      ctx.fill(),
      (ctx.fillStyle = "#B9AE9A"),
      ell(-6, 22, 6, 3),
      (ctx.fillStyle = "#E8E0F0"),
      ctx.save(),
      ctx.translate(6, 10 + 2 * Math.sin(3 * T)),
      (ctx.fillStyle = "#CFC4DE"),
      ell(-4, 0, 5, 3, -0.4),
      ell(4, 0, 5, 3, 0.4),
      (ctx.fillStyle = "#8A7FA8"),
      ell(0, 0, 1.6, 3.6),
      ctx.restore(),
      ctx.save(),
      ctx.rotate(-0.35),
      (ctx.strokeStyle = "#D9475E"),
      (ctx.lineWidth = 1.6),
      rr(-23, -6, 46, 14, 3),
      ctx.stroke(),
      (ctx.fillStyle = "#D9475E"),
      (ctx.font = "900 7.5px Roboto,Arial,sans-serif"),
      (ctx.textAlign = "center"),
      (ctx.textBaseline = "middle"),
      ctx.fillText("WYPRZEDANE", 0, 1.5),
      ctx.restore(),
      (ctx.textAlign = "left"),
      void ctx.restore()
    );
  const i = SKINS[c];
  ((ctx.fillStyle = "rgba(10,4,18,.35)"),
    rr(-22, -28, 48, 64, 10),
    ctx.fill(),
    (ctx.fillStyle = "#2C1A36"),
    rr(-24, -32, 48, 64, 10),
    ctx.fill(),
    drawMouseSkin(0, 24, 0.82, i.id),
    (ctx.fillStyle = "rgba(214,236,255,.18)"),
    rr(-24, -22, 48, 54, 10),
    ctx.fill(),
    (ctx.strokeStyle = "rgba(230,240,255,.7)"),
    (ctx.lineWidth = 1.4),
    ctx.stroke(),
    (ctx.fillStyle = "rgba(255,255,255,.45)"),
    ctx.beginPath(),
    ctx.moveTo(-18, -16),
    ctx.lineTo(-12, -16),
    ctx.lineTo(-18, 18),
    ctx.closePath(),
    ctx.fill(),
    (ctx.strokeStyle = "#C9A57A"),
    (ctx.lineWidth = 0.9),
    ctx.setLineDash([2.4, 2.4]),
    rr(-27, -35, 54, 70, 12),
    ctx.stroke(),
    ctx.setLineDash([]),
    (ctx.fillStyle = "#8E3A5E"),
    rr(-25, -34, 50, 12, 5),
    ctx.fill(),
    (ctx.fillStyle = "#A84A70"),
    rr(-25, -34, 50, 4, 2),
    ctx.fill(),
    (ctx.fillStyle = "#F2C14E"),
    circ(0, -28, 3.4),
    (ctx.fillStyle = "#C08A2C"),
    circ(0, -28, 1.4),
    SKOWN[i.id]
      ? ((ctx.fillStyle = "#7CC27E"),
        circ(18, -38, 6.5),
        (ctx.strokeStyle = "#fff"),
        (ctx.lineWidth = 1.8),
        ctx.beginPath(),
        ctx.moveTo(15, -38),
        ctx.lineTo(17.5, -35.5),
        ctx.lineTo(21, -40.5),
        ctx.stroke())
      : ((ctx.strokeStyle = "#C9A57A"),
        (ctx.lineWidth = 0.8),
        ctx.beginPath(),
        ctx.moveTo(20, -26),
        ctx.lineTo(28, -14),
        ctx.stroke(),
        ctx.save(),
        ctx.translate(28, -12),
        ctx.rotate(0.3 + 0.05 * Math.sin(1.5 * T + c)),
        (ctx.fillStyle = "#F2E6CF"),
        ctx.beginPath(),
        ctx.moveTo(-10, 0),
        ctx.lineTo(10, 0),
        ctx.lineTo(10, 11),
        ctx.lineTo(-10, 11),
        ctx.lineTo(-13, 5.5),
        ctx.closePath(),
        ctx.fill(),
        (ctx.fillStyle = "#C08A2C"),
        circ(-9, 5.5, 1.2),
        (ctx.fillStyle = "#8A5A20"),
        (ctx.font = "800 7px Roboto,Arial,sans-serif"),
        (ctx.textAlign = "center"),
        (ctx.textBaseline = "middle"),
        ctx.fillText(i.p + "", 1, 6),
        ctx.restore()),
    SKIN === i.id &&
      ((ctx.fillStyle = "#8E5EC4"),
      rr(-17, 30, 34, 11, 5.5),
      ctx.fill(),
      (ctx.fillStyle = "#fff"),
      (ctx.font = "800 6.5px Roboto,Arial,sans-serif"),
      (ctx.textAlign = "center"),
      (ctx.textBaseline = "middle"),
      ctx.fillText("NOSISZ", 0, 36)),
    (ctx.textAlign = "left"),
    ctx.restore());
}
function vial(t, l, e, c) {
  (ctx.save(),
    ctx.translate(t, l),
    ctx.rotate(c),
    (ctx.fillStyle = e),
    ell(0, 6, 6, 7),
    rr(-2.6, -8, 5.2, 10, 2),
    ctx.fill(),
    (ctx.fillStyle = "#B07A56"),
    rr(-3.2, -11, 6.4, 4, 1.5),
    ctx.fill(),
    (ctx.fillStyle = "rgba(255,255,255,.55)"),
    ell(-2, 5, 1.6, 3, -0.3),
    ctx.restore());
}
function loopBand(t, l, e) {
  ((ctx.fillStyle = "#5A3A4E"),
    rr(t - e / 2, l - 3, e, 6, 3),
    ctx.fill(),
    (ctx.strokeStyle = "#C9A57A"),
    (ctx.lineWidth = 0.7),
    ctx.setLineDash([1.6, 1.6]),
    ctx.beginPath(),
    ctx.moveTo(t - e / 2 + 2, l),
    ctx.lineTo(t + e / 2 - 2, l),
    ctx.stroke(),
    ctx.setLineDash([]));
}
function drawCoat(t) {
  ((ctx.fillStyle = "#3E3A48"),
    ctx.beginPath(),
    ctx.moveTo(120, 60),
    ctx.lineTo(252, 60),
    ctx.lineTo(262, 470),
    ctx.lineTo(110, 470),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#55506A"),
    ell(186, 150, 46, 70),
    (ctx.fillStyle = "#5E5874"));
  for (let t = 0; t < 14; t++) {
    const l = 150 + ((29 * t) % 72),
      e = 100 + ((37 * t) % 110);
    (ctx.beginPath(),
      ctx.moveTo(l, e),
      ctx.lineTo(l + 3, e + 7),
      ctx.lineTo(l - 2, e + 6),
      ctx.closePath(),
      ctx.fill());
  }
  ((ctx.fillStyle = "#6E3A5A"),
    ctx.beginPath(),
    ctx.moveTo(146, 120),
    ctx.lineTo(186, 190),
    ctx.lineTo(226, 120),
    ctx.lineTo(236, 400),
    ctx.lineTo(136, 400),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#82466C"),
    ctx.beginPath(),
    ctx.moveTo(146, 120),
    ctx.lineTo(186, 190),
    ctx.lineTo(180, 400),
    ctx.lineTo(136, 400),
    ctx.closePath(),
    ctx.fill(),
    (ctx.strokeStyle = "#C9A57A"),
    (ctx.lineWidth = 0.8),
    ctx.setLineDash([2, 2]),
    ctx.beginPath(),
    ctx.moveTo(150, 128),
    ctx.lineTo(186, 196),
    ctx.lineTo(222, 128),
    ctx.stroke(),
    ctx.setLineDash([]));
  for (const t of [214, 252, 290, 328])
    ((ctx.fillStyle = "#C08A2C"),
      circ(186, t, 4.4),
      (ctx.fillStyle = "#F2C14E"),
      circ(186, t, 3.2),
      (ctx.fillStyle = "#C08A2C"),
      circ(185, t - 0.6, 1));
  ((ctx.fillStyle = "#5A2E4A"),
    rr(148, 236, 26, 14, 3),
    ctx.fill(),
    (ctx.fillStyle = "#F2E6CF"),
    ctx.beginPath(),
    ctx.moveTo(154, 236),
    ctx.lineTo(158, 224),
    ctx.lineTo(164, 236),
    ctx.closePath(),
    ctx.fill(),
    (ctx.strokeStyle = "#F2C14E"),
    (ctx.lineWidth = 1.6),
    ctx.beginPath(),
    ctx.moveTo(160, 250),
    ctx.quadraticCurveTo(172, 286, 186, 264),
    ctx.stroke(),
    ctx.beginPath(),
    ctx.moveTo(186, 264),
    ctx.quadraticCurveTo(204, 300, 212, 276),
    ctx.stroke());
  {
    const t = 214,
      l = 290;
    ((ctx.fillStyle = "#C08A2C"),
      circ(t, l, 11),
      (ctx.fillStyle = "#F8F1DE"),
      circ(t, l, 8.6),
      (ctx.fillStyle = "#C08A2C"),
      circ(t, l - 12, 2.6),
      (ctx.strokeStyle = "#3E3250"),
      (ctx.lineWidth = 1.2),
      ctx.beginPath(),
      ctx.moveTo(t, l),
      ctx.lineTo(t, l - 6),
      ctx.moveTo(t, l),
      ctx.lineTo(t + 4, l + 2),
      ctx.stroke(),
      (ctx.fillStyle = "#3E3250"));
    for (let e = 0; e < 12; e++) circ(t + 6.6 * Math.cos(0.5236 * e), l + 6.6 * Math.sin(0.5236 * e), 0.6);
  }
  ctx.lineCap = "butt";
  for (const [t, l] of [
    [150, 142],
    [222, 232],
  ]) {
    ((ctx.strokeStyle = "#F2C94C"),
      (ctx.lineWidth = 6),
      ctx.beginPath(),
      ctx.moveTo(t, 96),
      ctx.quadraticCurveTo(t + 3 * (l - t), 220, l, 330),
      ctx.stroke(),
      (ctx.strokeStyle = "#5E3A2A"),
      (ctx.lineWidth = 0.8));
    for (let e = 0.05; e < 1; e += 0.06) {
      const c = 1 - e,
        o = c * c * t + 2 * c * e * (t + 3 * (l - t)) + e * e * l,
        i = c * c * 96 + 2 * c * e * 220 + e * e * 330;
      (ctx.beginPath(), ctx.moveTo(o - 2.4, i), ctx.lineTo(o + 0.4, i), ctx.stroke());
    }
  }
  ((ctx.fillStyle = "#2E2A38"),
    rr(112, 396, 148, 24, 5),
    ctx.fill(),
    (ctx.fillStyle = "#46405A"),
    rr(112, 396, 148, 4, 2),
    ctx.fill(),
    goldBuckle(186, 408, 34, 24),
    (ctx.fillStyle = "#3E3A48"),
    rr(138, 420, 42, 40, 9),
    ctx.fill(),
    (ctx.fillStyle = "#4E4A5E"),
    ctx.beginPath(),
    ctx.moveTo(138, 426),
    ctx.lineTo(180, 426),
    ctx.lineTo(174, 446),
    ctx.lineTo(144, 446),
    ctx.closePath(),
    ctx.fill(),
    mouseEmblem(159, 437, 0.9, "#D9D2EA"),
    (ctx.fillStyle = "#E8B04A"),
    rr(156, 446, 6, 9, 2),
    ctx.fill(),
    (ctx.fillStyle = "#B9AE9A"),
    ctx.beginPath(),
    ctx.moveTo(204, 468),
    ctx.quadraticCurveTo(196, 436, 212, 428),
    ctx.lineTo(226, 428),
    ctx.quadraticCurveTo(242, 436, 234, 468),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#E8B04A"),
    rr(208, 424, 22, 6, 2),
    ctx.fill(),
    drawCheese(219, 424, 0.55),
    (ctx.strokeStyle = "#2E2A38"),
    (ctx.lineWidth = 2),
    ctx.beginPath(),
    ctx.moveTo(214, 420),
    ctx.lineTo(212, 428),
    ctx.stroke(),
    flap(1),
    flap(-1),
    (ctx.fillStyle = "#4A4566"),
    ctx.beginPath(),
    ctx.moveTo(86, 50),
    ctx.quadraticCurveTo(186, 18, 286, 50),
    ctx.lineTo(240, 72),
    ctx.quadraticCurveTo(186, 58, 132, 72),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#5A5468"),
    ell(186, 24, 44, 30),
    (ctx.fillStyle = "#E9E4DA"),
    ctx.beginPath(),
    ctx.moveTo(172, -4),
    ctx.lineTo(200, -4),
    ctx.lineTo(195, 40),
    ctx.lineTo(177, 40),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#6A647A"));
  for (let t = 0; t < 9; t++) {
    const l = 150 + 9 * t;
    (ctx.beginPath(),
      ctx.moveTo(l, 44),
      ctx.lineTo(l + 4, 54),
      ctx.lineTo(l + 8, 44),
      ctx.closePath(),
      ctx.fill());
  }
  ((ctx.fillStyle = "#8E3A5E"),
    ctx.beginPath(),
    ctx.moveTo(146, 46),
    ctx.quadraticCurveTo(186, 66, 226, 46),
    ctx.lineTo(220, 74),
    ctx.quadraticCurveTo(186, 88, 152, 74),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#A84A70"),
    ctx.beginPath(),
    ctx.moveTo(178, 76),
    ctx.lineTo(194, 76),
    ctx.lineTo(202, 130),
    ctx.lineTo(190, 124),
    ctx.lineTo(186, 140),
    ctx.lineTo(180, 124),
    ctx.lineTo(170, 130),
    ctx.closePath(),
    ctx.fill(),
    (ctx.strokeStyle = "#F2C14E"),
    (ctx.lineWidth = 1));
  for (const t of [100, 112])
    (ctx.beginPath(), ctx.moveTo(174 + 0.1 * (t - 76), t), ctx.lineTo(198 - 0.1 * (t - 76), t), ctx.stroke());
  goldBuckle(186, 76, 22, 15);
  for (const t of [118, 254]) {
    ((ctx.strokeStyle = "#C08A2C"), (ctx.lineWidth = 1.6));
    for (let l = 0; l < 3; l++)
      (ctx.beginPath(), ctx.ellipse(t, 78 + 7 * l, 2, 3.4, 0, 0, 6.283), ctx.stroke());
    (ctx.save(), ctx.translate(0, -10), coatLantern(t, 124), ctx.restore());
  }
  (loopBand(120, 152, 22),
    vial(116, 148, "#7F8FD6", -0.1),
    vial(126, 150, "#E87FA8", 0.12),
    (ctx.strokeStyle = "#C08A2C"),
    (ctx.lineWidth = 2),
    ctx.beginPath(),
    ctx.arc(118, 224, 7, 0, 6.283),
    ctx.stroke());
  for (const t of [0.6, 1.4, 2.2])
    (ctx.save(),
      ctx.translate(118 + 7 * Math.cos(t), 224 + 7 * Math.sin(t)),
      ctx.rotate(t),
      (ctx.fillStyle = "#E8B04A"),
      rr(0, -1.2, 12, 2.4, 1),
      ctx.fill(),
      rr(9, -1.2, 2, 5, 1),
      ctx.fill(),
      ctx.restore());
  ((ctx.fillStyle = "#F2C14E"),
    circ(118, 214, 2.4),
    (ctx.strokeStyle = "#C08A2C"),
    (ctx.lineWidth = 1.2),
    ctx.beginPath(),
    ctx.moveTo(120, 300),
    ctx.lineTo(120, 318),
    ctx.stroke(),
    (ctx.fillStyle = "#A9DDF8"),
    ctx.beginPath(),
    ctx.moveTo(120, 318),
    ctx.lineTo(127, 330),
    ctx.lineTo(120, 346),
    ctx.lineTo(113, 330),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#E2F5FF"),
    ctx.beginPath(),
    ctx.moveTo(120, 318),
    ctx.lineTo(113, 330),
    ctx.lineTo(120, 330),
    ctx.closePath(),
    ctx.fill(),
    (ctx.fillStyle = "#F2C14E"),
    circ(120, 298, 2.4));
  for (const [t, l] of [
    [114, -0.2],
    [126, 0.15],
  ])
    (ctx.save(),
      ctx.translate(t, 430),
      ctx.rotate(l),
      (ctx.fillStyle = "#EADCC0"),
      rr(-5, -32, 10, 34, 4),
      ctx.fill(),
      (ctx.fillStyle = "#D2BC94"),
      ell(0, -32, 5, 2.6),
      (ctx.fillStyle = "#C2507E"),
      rr(-5, -18, 10, 3, 1),
      ctx.fill(),
      ctx.restore());
  (loopBand(120, 416, 26),
    ctx.save(),
    ctx.translate(46, 226),
    ctx.rotate(-0.08),
    coatLantern(0, 0),
    ctx.restore());
  for (const [t, l, e] of [
    [40, 300, "#E86E9C"],
    [46, 310, "#7FC8D8"],
    [36, 318, "#F2C14E"],
  ])
    ((ctx.strokeStyle = "#C9C2E0"),
      (ctx.lineWidth = 1.1),
      ctx.beginPath(),
      ctx.moveTo(t, l),
      ctx.lineTo(t + 9, l + 11),
      ctx.stroke(),
      (ctx.fillStyle = e),
      circ(t, l, 2.8));
  (ctx.save(),
    ctx.translate(62, 440),
    ctx.rotate(0.05),
    (ctx.fillStyle = "#F2E6CF"),
    rr(-26, -9, 52, 18, 3),
    ctx.fill(),
    (ctx.strokeStyle = "#C08A2C"),
    (ctx.lineWidth = 0.8),
    ctx.setLineDash([2, 2]),
    rr(-23, -6, 46, 12, 2),
    ctx.stroke(),
    ctx.setLineDash([]),
    (ctx.fillStyle = "#6E3A5A"),
    (ctx.font = "italic 800 7px Georgia,serif"),
    (ctx.textAlign = "center"),
    (ctx.textBaseline = "middle"),
    ctx.fillText("Bazyli & S-ka", 0, 0.5),
    ctx.restore(),
    (ctx.textAlign = "left"),
    loopBand(252, 160, 26));
  for (const [t, l, e] of [
    [-8, 24, -0.25],
    [0, 32, 0],
    [8, 20, 0.25],
  ])
    (ctx.save(),
      ctx.translate(252 + t, 162),
      ctx.rotate(e),
      (ctx.fillStyle = "#A9C4F8"),
      ctx.beginPath(),
      ctx.moveTo(-4, 0),
      ctx.lineTo(-4, 0.7 * -l),
      ctx.lineTo(0, -l),
      ctx.lineTo(4, 0.7 * -l),
      ctx.lineTo(4, 0),
      ctx.closePath(),
      ctx.fill(),
      (ctx.fillStyle = "#E4EEFF"),
      ctx.beginPath(),
      ctx.moveTo(-4, 0),
      ctx.lineTo(-4, 0.7 * -l),
      ctx.lineTo(0, -l),
      ctx.lineTo(0, 0),
      ctx.closePath(),
      ctx.fill(),
      ctx.restore());
  for (let t = 0; t < 3; t++)
    (ctx.save(),
      ctx.translate(248 + 5 * t, 232),
      ctx.rotate(0.2 * t - 0.3),
      (ctx.fillStyle = "#F2E6CF"),
      rr(-7, -10, 14, 20, 2),
      ctx.fill(),
      (ctx.strokeStyle = "#C9A57A"),
      (ctx.lineWidth = 0.8),
      ctx.strokeRect(-5, -8, 10, 16),
      mouseEmblem(0, 0, 0.6, "#B48A64"),
      ctx.restore());
  ((ctx.fillStyle = "#C2507E"),
    rr(244, 318, 16, 20, 3),
    ctx.fill(),
    (ctx.fillStyle = "#E8D6B0"),
    rr(242, 316, 20, 4, 2),
    ctx.fill(),
    rr(242, 336, 20, 4, 2),
    ctx.fill(),
    (ctx.strokeStyle = "#C9C2E0"),
    (ctx.lineWidth = 1),
    ctx.beginPath(),
    ctx.moveTo(262, 300),
    ctx.lineTo(250, 330),
    ctx.stroke(),
    (ctx.strokeStyle = "#C2507E"),
    ctx.beginPath(),
    ctx.moveTo(262, 300),
    ctx.quadraticCurveTo(276, 312, 262, 326),
    ctx.stroke(),
    vial(246, 420, "#8ED8A8", -0.15),
    vial(258, 424, "#F2C14E", 0.1),
    loopBand(252, 428, 28),
    ctx.save(),
    ctx.translate(326, 226),
    ctx.rotate(0.08),
    coatLantern(0, 0),
    ctx.restore());
  for (const [t, l] of [
    [330, 302],
    [338, 316],
    [326, 322],
  ])
    ((ctx.fillStyle = "#C08A2C"), circ(t, l, 3.6), (ctx.fillStyle = "#F2C14E"), circ(t, l, 2.6));
  (ctx.save(),
    ctx.translate(310, 440),
    ctx.rotate(-0.05),
    (ctx.fillStyle = "#6E3A5A"),
    rr(-24, -9, 48, 18, 9),
    ctx.fill(),
    (ctx.fillStyle = "#F2C14E"),
    (ctx.font = "800 7px Roboto,Arial,sans-serif"),
    (ctx.textAlign = "center"),
    (ctx.textBaseline = "middle"),
    ctx.fillText("★ RARYTASY ★", 0, 0.5),
    ctx.restore(),
    (ctx.textAlign = "left"),
    POUCH.forEach((l, e) => vPouch(l[0], l[1], l[2], t.stock[e], e === t.sel)),
    paw(1),
    paw(-1));
  for (let t = 0; t < 9; t++) {
    const l = 20 + ((41 * t + 12 * T) % 330),
      e = 110 + ((53 * t) % 330) + 6 * Math.sin(2 * T + t),
      c = 0.4 + 0.4 * Math.sin(3 * T + t);
    ((ctx.fillStyle = `rgba(255,240,170,${0.3 * c})`),
      circ(l, e, 5),
      (ctx.fillStyle = `rgba(255,246,200,${c})`),
      circ(l, e, 1.3));
  }
}
