// 22_borsuk_handlarz.js — borsuk-handlarz (VENDOR), część 1: miejsce na mapie, rysowanie borsuka, podpowiedź, okno handlu (openVendor, vendTap, drawVend)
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
  (l(0), (VENDOR = { x: o.x + 0.7 * o.w, y: o.y, p: o, stock: vendStock() }));
}
// towar borsuka: 4 skórki (najpierw te, których jeszcze nie masz) rozłożone losowo w 6 sakiewkach; -1 = pusta
// (wspólne z jego statkiem w Krainie kawy – 54_kawa_borsuk.js)
function vendStock() {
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
  return (a.forEach((t, l) => (x[r[l]] = t)), x);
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
function openVendor(stock) {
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
    o = stock || VENDOR.stock;
  let i = o.findIndex((t) => t >= 0 && SKINS[t].id === SKIN);
  (i < 0 && (i = o.findIndex((t) => t >= 0)),
    (VEND = { t: 0, sel: i, stock: o, snap: c, msg: "", msgT: 0 }),
    clearInput(),
    sfx("crystal"));
}
function closeVendor() {
  if (4 === BI) return ((VEND = null), void kwVendBye(1)); // statek borsuka w Krainie kawy odlatuje
  if (2 === BI) return ((VEND = null), void tdVendBye(1));
  if (3 === BI) return ((VEND = null), void glVendBye());
  if (5 === BI) return ((VEND = null), void kmVendBye(1)); // rakieta borsuka w Serowym Księżycu odlatuje // borsuk na polanie w grzybach znika w obłoczku // borsuk-nurek w Podwodnej twierdzy odpływa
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
