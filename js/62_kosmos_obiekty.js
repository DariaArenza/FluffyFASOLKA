// 62_kosmos_obiekty.js — Kosmiczna orbita (BI=5): rysunki przeszkód i rzeczy do zbierania – bramy w 4 stylach (kmGate: rock, ice,
// metal, void), laser satelity (kmLaser), planetoidy z polem przyciągania i liną orbity (kmPlanet, kmTether), obracające się śmieci (kmJunk),
// portale (kmPortal), czarna dziura (kmHole), komety (kmComet), gwiezdny pył (kmDust), serowy księżyc / serce / tarcza (kmItem),
// flaga rekordu, myszka z plecakiem-puszką po serze i szklanym hełmem (kmMouse)
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Rysowane w układzie świata (po ctx.translate(-KM.cam, 0)).

// ---------- bramy: lawendowe filary stacji (jak w referencji) ----------
// Od luki: lśniąca krawędź, głowica ze strzałką do luki, szklana rura z kryształem, kołnierz, dalej trzon z okienkami.
function kmGate(o) {
  const [a, b] = kmGapY(o),
    S = KM_SECT[kmSec(o.num - 1)];
  kmPillar(o, -30, a, -1, S);
  kmPillar(o, b, VH + 30, 1, S);
  // ruchoma brama: dysze silniczków po bokach głowic
  if (o.mv) {
    const v = Math.cos(KM.t * o.sp + o.ph),
      fl = 5 + 6 * Math.abs(v);
    ctx.fillStyle = "rgba(255,210,140,.9)";
    for (const y of [a - 25, b + 25]) {
      const x = v > 0 ? o.x - 6 : o.x + o.w + 6,
        s = v > 0 ? -1 : 1;
      (ctx.beginPath(), ctx.moveTo(x, y - 5), ctx.lineTo(x + s * fl, y), ctx.lineTo(x, y + 5), ctx.fill());
    }
  }
  o.rec && kmRecFlag(o.x + o.w + 14);
}
function kmPillar(o, y0, y1, d, S) {
  const c = S.rock,
    x0 = o.x,
    w = o.w,
    cx = x0 + w / 2,
    edge = d < 0 ? y1 : y0,
    Y = (t) => (d < 0 ? edge - t : edge + t), // t – odległość od luki
    box = (t1, t2) => [Math.min(Y(t1), Y(t2)), Math.abs(t2 - t1)],
    r = rng(o.seed + (d < 0 ? 0 : 7));
  // trzon
  const [by, bh] = d < 0 ? [y0, Math.max(0, y1 - 120 - y0)] : [y0 + 120, Math.max(0, y1 - y0 - 120)];
  if (bh > 0) {
    ((ctx.fillStyle = c[1]), ctx.fillRect(x0 + 7, by, w - 14, bh), (ctx.fillStyle = c[0]), ctx.fillRect(x0 + 7, by, (w - 14) * 0.58, bh), (ctx.fillStyle = c[2]), ctx.fillRect(x0 + w - 12, by, 5, bh));
    for (let t = 150; t < bh + 120; t += 80) {
      const [yy] = box(t, t + 26);
      if (yy < by - 30 || yy > by + bh) continue;
      ((ctx.fillStyle = S.glow), (ctx.globalAlpha = 0.28), rr(x0 + w - 26, yy - 3, 12, 32, 6), ctx.fill(), (ctx.globalAlpha = 1), rr(x0 + w - 23, yy, 6, 26, 3), ctx.fill());
      ((ctx.fillStyle = c[2]), (ctx.globalAlpha = 0.35), ctx.fillRect(x0 + 7, Y(t + 50), w - 14, 2), (ctx.globalAlpha = 1));
      ((ctx.fillStyle = "rgba(255,255,255,.35)"), rr(x0 + 12, yy + 4, 4, 14, 2), ctx.fill());
    }
    // pierścienie co kawałek
    for (let t = 230; t < bh + 120; t += 160) {
      const [yy] = box(t, t + 12);
      ((ctx.fillStyle = c[1]), rr(x0 + 1, yy, w - 2, 12, 5), ctx.fill(), (ctx.fillStyle = c[0]), rr(x0 + 1, yy, w - 2, 6, 3), ctx.fill());
    }
  }
  // ozdoby sektora na trzonie (asteroidy, wstęgi mgławicy, pierścienie, panele, runy)
  const si = kmSec(o.num - 1) % KM_SECT.length;
  kmPillarDeco(si, x0, w, Y, d, o.num, bh);
  // kołnierz
  let [yy, hh] = box(104, 120);
  ((ctx.fillStyle = c[1]), rr(x0 - 1, yy, w + 2, hh, 6), ctx.fill(), (ctx.fillStyle = c[0]), rr(x0 - 1, yy, w + 2, hh * 0.55, 5), ctx.fill());
  ((ctx.fillStyle = S.glow), rr(cx - 12, yy + hh / 2 - 2, 24, 4, 2), ctx.fill());
  // Stacja orbitalna: migające lampki pozycyjne na końcach kołnierza
  if (4 === si) {
    const on = CALM || Math.sin(5 * KM.t + o.num) > -0.3;
    ((ctx.fillStyle = "#FF6F8E"), (ctx.globalAlpha = on ? 1 : 0.35), circ(x0 + 2, yy + hh / 2, 3), (ctx.fillStyle = "#7CF2B0"), circ(x0 + w - 2, yy + hh / 2, 3), (ctx.globalAlpha = 1));
  }
  // kryształki na kołnierzu (co któryś filar): różowe na Księżycowej orbicie, lodowe w Pierścieniach olbrzyma
  const kr = r();
  if ((0 === si && kr < 0.4) || (3 === si && kr < 0.7)) {
    const kx = x0 + w - 8,
      ky = d < 0 ? yy : yy + hh,
      KC = 3 === si ? ["#BFE8FF", "#E8F8FF", "#8FCDF2"] : ["#F59AD8", "#FFC8EC", "#E880C8"];
    for (const [dx, h, a, col] of [[0, 18, 0.2, KC[0]], [-8, 13, -0.25, KC[1]], [7, 11, 0.6, KC[2]]]) {
      (ctx.save(), ctx.translate(kx + dx, ky), ctx.rotate(a + (d < 0 ? 0 : Math.PI)), (ctx.fillStyle = col), ctx.beginPath(), ctx.moveTo(-4, 0), ctx.lineTo(0, -h), ctx.lineTo(4, 0), ctx.closePath(), ctx.fill(), (ctx.fillStyle = "rgba(255,255,255,.45)"), ctx.beginPath(), ctx.moveTo(-1.5, -2), ctx.lineTo(0, -h + 3), ctx.lineTo(0.8, -2), ctx.fill(), ctx.restore());
    }
  }
  // szklana rura z kryształem
  [yy, hh] = box(50, 104);
  ((ctx.fillStyle = "rgba(150,215,255,.38)"), rr(x0 + 9, yy, w - 18, hh, 6), ctx.fill(), (ctx.strokeStyle = "rgba(220,245,255,.8)"), (ctx.lineWidth = 1.5), ctx.stroke());
  ((ctx.fillStyle = "rgba(255,255,255,.55)"), rr(x0 + 13, yy + 5, 4, hh - 10, 2), ctx.fill());
  const ky = yy + hh / 2,
    pul = CALM ? 1 : 1 + 0.05 * Math.sin(3 * KM.t + o.num);
  ((ctx.fillStyle = S.cry), (ctx.globalAlpha = 0.3), circ(cx, ky, 15 * pul), (ctx.globalAlpha = 1));
  (ctx.beginPath(), ctx.moveTo(cx, ky - 20 * pul), ctx.lineTo(cx + 10, ky - 3), ctx.lineTo(cx, ky + 20 * pul), ctx.lineTo(cx - 10, ky - 3), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "rgba(255,255,255,.6)"), ctx.beginPath(), ctx.moveTo(cx, ky - 20 * pul), ctx.lineTo(cx - 10, ky - 3), ctx.lineTo(cx, ky - 1), ctx.closePath(), ctx.fill());
  // głowica przy luce
  [yy, hh] = box(0, 52);
  ((ctx.fillStyle = c[1]), rr(x0 - 5, yy, w + 10, hh, 13), ctx.fill(), (ctx.fillStyle = c[0]), rr(x0 - 5, yy + (d < 0 ? 0 : 4), w + 10, hh - 4, 13), ctx.fill());
  ((ctx.fillStyle = c[2]), (ctx.globalAlpha = 0.5), rr(x0 + 5, yy + 11, w - 10, 30, 9), ctx.fill(), (ctx.globalAlpha = 1));
  // strzałka do luki
  const ay = yy + 26,
    blink = o.mv && !CALM ? 0.6 + 0.4 * Math.sin(8 * KM.t) : 1;
  ((ctx.strokeStyle = S.glow), (ctx.globalAlpha = blink), (ctx.lineWidth = 4), (ctx.lineCap = "round"), (ctx.lineJoin = "round"), ctx.beginPath(), ctx.moveTo(cx - 9, ay - 4 * d), ctx.lineTo(cx, ay + 4 * d), ctx.lineTo(cx + 9, ay - 4 * d), ctx.stroke(), (ctx.globalAlpha = 1));
  // lśniąca krawędź od strony luki
  const [ly] = box(0, 6),
    bl = CALM ? 1 : 0.75 + 0.25 * Math.sin(4 * KM.t + o.num);
  ((ctx.fillStyle = S.glow), (ctx.globalAlpha = 0.3 * bl), rr(x0 - 3, ly - 4, w + 6, 14, 7), ctx.fill(), (ctx.globalAlpha = 1), rr(x0 + 4, ly, w - 8, 6, 3), ctx.fill());
  ((ctx.fillStyle = "rgba(255,255,255,.7)"), rr(x0 + 10, ly + 1.5, w * 0.3, 2, 1), ctx.fill());
}
// ozdoby trzonu filara – każdy sektor inne (tylko na trzonie, z dala od luki: t ≥ 135, wystają w bok najwyżej ~16 px)
function kmPillarDeco(si, x0, w, Y, d, num, bh) {
  if (bh <= 0) return;
  const cx = x0 + w / 2,
    tMax = 120 + bh,
    r = rng(977 * num + (d < 0 ? 3 : 11)),
    T0 = CALM ? 0 : KM.t;
  r();
  if (1 === si) {
    // Pas asteroid: skałki z kraterami przyklejone do trzonu (na zmianę z obu stron)
    for (let k = 0, t = 145 + 25 * r(); k < 5 && t < tMax; k++, t += 85 + 35 * r()) {
      const sd = k % 2 ? 1 : -1,
        sx = sd > 0 ? x0 + w - 2 : x0 + 2,
        y = Y(t),
        R = 12 + 5 * r();
      ((ctx.fillStyle = "#8D7CB8"), circ(sx, y, R), circ(sx + sd * 6, y + 5, R * 0.75), circ(sx - sd * 3, y - 7, R * 0.55));
      ((ctx.fillStyle = "#B9AADC"), circ(sx - R * 0.2, y - R * 0.3, R * 0.68));
      ((ctx.fillStyle = "#DCD0F4"), circ(sx - R * 0.42, y - R * 0.5, R * 0.22));
      ((ctx.fillStyle = "#6F5F9C"), circ(sx + sd * R * 0.35, y + R * 0.15, R * 0.28), circ(sx - R * 0.15, y + R * 0.45, R * 0.18), circ(sx + R * 0.1, y - R * 0.55, R * 0.14));
    }
  } else if (2 === si) {
    // Mgławica: pastelowa wstęga owinięta wokół trzonu i iskierki
    for (const [col, ph, lw] of [["rgba(255,168,216,.75)", 0, 5], ["rgba(150,226,240,.7)", Math.PI, 4]]) {
      ((ctx.strokeStyle = col), (ctx.lineWidth = lw), (ctx.lineCap = "round"), ctx.beginPath());
      for (let t = 135; t <= Math.min(tMax, 560); t += 6) {
        const x = cx + Math.sin(0.035 * t + ph + 0.6 * T0) * (w / 2 + 4);
        t === 135 ? ctx.moveTo(x, Y(t)) : ctx.lineTo(x, Y(t));
      }
      (ctx.stroke(), (ctx.lineCap = "butt"));
    }
    for (let k = 0, t = 170; k < 4 && t < tMax; k++, t += 90) {
      const tw = CALM ? 1 : 0.6 + 0.4 * Math.sin(3 * KM.t + k + num);
      ((ctx.globalAlpha = tw), kmStar(cx + (k % 2 ? 1 : -1) * (w / 2 + 9), Y(t + 30 * r()), 4, "#FFF0FA"), (ctx.globalAlpha = 1));
    }
  } else if (3 === si) {
    // Pierścienie olbrzyma: przechylone lodowe pierścienie wokół trzonu z soplami
    for (let t = 160; t < Math.min(tMax, 600); t += 105) {
      const y = Y(t),
        R = w / 2 + 15;
      ((ctx.strokeStyle = "rgba(160,215,250,.55)"), (ctx.lineWidth = 5), ctx.beginPath(), ctx.ellipse(cx, y, R, 7, -0.12, Math.PI + 0.25, 2 * Math.PI - 0.25), ctx.stroke());
      ((ctx.strokeStyle = "#BFE8FF"), (ctx.lineWidth = 6), ctx.beginPath(), ctx.ellipse(cx, y, R, 7, -0.12, -0.1, Math.PI + 0.1), ctx.stroke());
      ((ctx.strokeStyle = "#F2FBFF"), (ctx.lineWidth = 2), ctx.beginPath(), ctx.ellipse(cx, y - 1, R, 7, -0.12, 0.35, 2.7), ctx.stroke());
      ctx.fillStyle = "#DDF3FF";
      for (const fx of [-0.55, -0.15, 0.3, 0.65]) {
        const ix = cx + fx * R,
          iy = y + 7 * Math.sqrt(1 - fx * fx) + 1,
          ih = 5 + 5 * ((fx + 1) % 0.37) * 3;
        (ctx.beginPath(), ctx.moveTo(ix - 2.2, iy - 1), ctx.lineTo(ix, iy + ih), ctx.lineTo(ix + 2.2, iy - 1), ctx.closePath(), ctx.fill());
      }
    }
  } else if (4 === si) {
    // Stacja orbitalna: skrzydła paneli słonecznych, okrągłe iluminatory i antena-talerz
    let t = 150 + 20 * r();
    for (let k = 0; k < 3 && t < tMax; k++, t += 120 + 30 * r()) {
      const y = Y(t);
      if (k % 2 === 0) {
        for (const sg of [-1, 1]) {
          const px = sg < 0 ? x0 - 20 : x0 + w + 2;
          ((ctx.fillStyle = "#9F90D8"), ctx.fillRect(sg < 0 ? x0 - 4 : x0 + w - 1, y - 2, 6, 4));
          ((ctx.fillStyle = "#6E94DE"), rr(px, y - 15, 18, 30, 2.5), ctx.fill());
          ctx.fillStyle = "#A9CCF7";
          for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) ctx.fillRect(px + 2 + 7.5 * i, y - 13 + 9.5 * j, 6.5, 8);
          ((ctx.fillStyle = "rgba(255,255,255,.55)"), ctx.fillRect(px + 2, y - 13, 2, 26));
        }
      } else {
        const sx = x0 + w + 1;
        ((ctx.strokeStyle = "#9F90D8"), (ctx.lineWidth = 2.5), ctx.beginPath(), ctx.moveTo(sx - 2, y), ctx.lineTo(sx + 8, y), ctx.stroke());
        ((ctx.fillStyle = "#ECE6FC"), ctx.beginPath(), ctx.ellipse(sx + 10, y, 5, 12, 0, -Math.PI / 2, Math.PI / 2), ctx.fill());
        ((ctx.fillStyle = "#C9BCF0"), ctx.beginPath(), ctx.ellipse(sx + 10, y, 2, 12, 0, -Math.PI / 2, Math.PI / 2), ctx.fill());
        ((ctx.strokeStyle = "#9F90D8"), (ctx.lineWidth = 1.5), ctx.beginPath(), ctx.moveTo(sx + 10, y), ctx.lineTo(sx + 19, y), ctx.stroke());
        ((ctx.fillStyle = "#FF6F8E"), circ(sx + 19, y, 2.4));
      }
      // iluminator na trzonie
      const py = Y(t + 55);
      ((ctx.fillStyle = "#9F90D8"), circ(cx - 3, py, 7), (ctx.fillStyle = "#9FDCF5"), circ(cx - 3, py, 5), (ctx.fillStyle = "rgba(255,255,255,.7)"), circ(cx - 5, py - 2, 1.6));
    }
  } else if (5 === si) {
    // Horyzont czarnej dziury: świecące runy na trzonie i ciemne odłamki krążące obok
    const pul = CALM ? 0.9 : 0.7 + 0.3 * Math.sin(2.5 * KM.t + num);
    for (let t = 150, k = 0; t < Math.min(tMax, 640); t += 62, k++) {
      const y = Y(t),
        g = (num + k) % 3,
        rx = cx - 3;
      ((ctx.fillStyle = "#3A2A6E"), (ctx.globalAlpha = 0.55), rr(rx - 10, y - 11, 20, 22, 5), ctx.fill());
      ((ctx.fillStyle = "#C88AFF"), (ctx.globalAlpha = 0.3 * pul), circ(rx, y, 13));
      ((ctx.globalAlpha = pul), (ctx.strokeStyle = "#E2B8FF"), (ctx.lineWidth = 2.4), (ctx.lineCap = "round"), ctx.beginPath());
      0 === g ? (ctx.moveTo(rx - 6, y - 7), ctx.lineTo(rx, y + 7), ctx.lineTo(rx + 6, y - 7)) : 1 === g ? (ctx.arc(rx, y, 6, 0.5, 5.8), ctx.moveTo(rx, y - 8), ctx.lineTo(rx, y + 8)) : (ctx.moveTo(rx - 7, y), ctx.lineTo(rx + 7, y), ctx.moveTo(rx - 4, y - 7), ctx.lineTo(rx + 4, y + 7));
      (ctx.stroke(), (ctx.globalAlpha = 1), (ctx.lineCap = "butt"));
    }
    for (let k = 0; k < 3; k++) {
      const t = 160 + 95 * k + 30 * r();
      if (t > tMax) break;
      const a = 0.8 * T0 + 2.1 * k + num,
        x = cx + Math.cos(a) * (w / 2 + 13),
        y = Y(t) + 7 * Math.sin(a),
        S2 = 1.4;
      ((ctx.fillStyle = "rgba(200,138,255,.35)"), circ(x, y, 9 * S2 * 0.8), (ctx.fillStyle = "#2A1E52"), ctx.beginPath(), ctx.moveTo(x, y - 6 * S2), ctx.lineTo(x + 4 * S2, y), ctx.lineTo(x, y + 6 * S2), ctx.lineTo(x - 4 * S2, y), ctx.closePath(), ctx.fill());
      ((ctx.fillStyle = "#C88AFF"), ctx.beginPath(), ctx.moveTo(x, y - 6 * S2), ctx.lineTo(x + 4 * S2, y), ctx.lineTo(x + 1, y), ctx.closePath(), ctx.fill());
    }
  }
}
function kmRecFlag(x) {
  ((ctx.strokeStyle = "rgba(255,226,122,.55)"), (ctx.lineWidth = 2), ctx.setLineDash([6, 6]), ctx.beginPath(), ctx.moveTo(x, 20), ctx.lineTo(x, VH - 30), ctx.stroke(), ctx.setLineDash([]));
  const y = 0.2 * VH,
    wv = CALM ? 0 : 3 * Math.sin(4 * KM.t);
  ((ctx.fillStyle = "#F2A93B"), ctx.beginPath(), ctx.moveTo(x, y), ctx.lineTo(x + 44, y + 9 + wv), ctx.lineTo(x, y + 20), ctx.fill());
  ((ctx.fillStyle = "#FFFFFF"), (ctx.font = "800 10px Roboto,Helvetica,Arial,sans-serif"), (ctx.textAlign = "left"), (ctx.textBaseline = "middle"), ctx.fillText("🏆", x + 4, y + 10));
}

// ---------- laser satelity ----------
function kmLaser(o) {
  const s = kmLaserSt(o),
    x = o.x,
    S = KM_SECT[kmSec(o.num - 1)],
    top = 30,
    bot = VH - 50;
  // promień
  if (2 === s) {
    const fl = CALM ? 1 : 0.85 + 0.15 * Math.sin(40 * KM.t);
    ((ctx.globalAlpha = 0.22 * fl), (ctx.fillStyle = "#FF6AB0"), ctx.fillRect(x - 11, top, 22, bot - top));
    ((ctx.globalAlpha = 0.7 * fl), ctx.fillRect(x - 5, top, 10, bot - top));
    ((ctx.globalAlpha = 1), (ctx.fillStyle = "#FFF0F4"), ctx.fillRect(x - 1.5, top, 3, bot - top));
  } else if (1 === s) {
    ((ctx.globalAlpha = CALM ? 0.5 : Math.sin(30 * KM.t) > 0 ? 0.7 : 0.25), (ctx.fillStyle = "#FF8AA0"), ctx.fillRect(x - 0.75, top, 1.5, bot - top), (ctx.globalAlpha = 1));
  }
  // satelity: górny i dolny
  for (const [y, d] of [[top, 1], [bot, -1]]) {
    ((ctx.fillStyle = "#6E7FE0"), ctx.fillRect(x - 40, y - 8 * d - 4, 22, 8), ctx.fillRect(x + 18, y - 8 * d - 4, 22, 8));
    ((ctx.strokeStyle = "#5AF0FF"), (ctx.globalAlpha = 0.5), (ctx.lineWidth = 1), ctx.beginPath());
    for (const sx of [-34, -27, 24, 31]) (ctx.moveTo(x + sx, y - 8 * d - 4), ctx.lineTo(x + sx, y - 8 * d + 4));
    (ctx.stroke(), (ctx.globalAlpha = 1));
    ((ctx.fillStyle = S.rock[1]), ctx.fillRect(x - 18, y - 8 * d - 1.5, 36, 3));
    ((ctx.fillStyle = S.rock[1]), rr(x - 13, y - 8 * d - 10, 26, 20, 7), ctx.fill(), (ctx.fillStyle = S.rock[0]), rr(x - 13, y - 8 * d + (d > 0 ? -10 : 2), 26, 8, 4), ctx.fill());
    ((ctx.fillStyle = 2 === s ? "#FF5A7A" : 1 === s ? "#FFB0C0" : "#5E6A80"), circ(x, y, 5), (ctx.fillStyle = "#FFFFFF"), circ(x - 1.4, y - 1.4, 1.4));
  }
}

// ---------- planetoidy, orbita ----------
function kmPlanet(o) {
  const y = o.f * VH,
    m = KM.m,
    near = Math.hypot(m.x - o.x, m.y - y) < o.r + KM_FIELD,
    orb = KM.orb && KM.orb.p === o;
  // pole przyciągania: przerywany okrąg, jaśniejszy gdy myszka jest w środku
  (ctx.save(), (ctx.strokeStyle = o.c[0]), (ctx.globalAlpha = orb ? 0.15 : near ? 0.55 : 0.22), (ctx.lineWidth = 2), ctx.setLineDash([5, 9]), (ctx.lineDashOffset = CALM ? 0 : -12 * KM.t), ctx.beginPath(), ctx.arc(o.x, y, o.r + KM_FIELD, 0, 6.2832), ctx.stroke(), ctx.restore());
  ((ctx.fillStyle = o.c[0]), (ctx.globalAlpha = 0.12), circ(o.x, y, o.r + 12), (ctx.globalAlpha = 1));
  o.c2 || (o.c2 = glMixC(o.c[0], "#FFFFFF", 0.45));
  kmPlanetShape(o.x, y, o.r, [o.c[0], o.c[1], o.c2], o.ring, o.seed);
  // mały księżyc krąży wokół
  const a = 1.3 * KM.t + o.seed;
  ((ctx.fillStyle = "#E6E8F4"), circ(o.x + Math.cos(a) * (o.r + 16), y + Math.sin(a) * (o.r + 16) * 0.5, 3.4));
}
function kmTether() {
  const o = KM.orb;
  if (!o) return;
  const m = KM.m,
    px = o.p.x,
    py = o.p.f * VH,
    S = KM_SECT[KM.sec];
  ((ctx.strokeStyle = S.glow), (ctx.globalAlpha = 0.35), (ctx.lineWidth = 5), ctx.beginPath(), ctx.moveTo(px, py), ctx.lineTo(m.x, m.y), ctx.stroke());
  ((ctx.globalAlpha = 1), (ctx.lineWidth = 1.8), ctx.beginPath(), ctx.moveTo(px, py), ctx.lineTo(m.x, m.y), ctx.stroke());
  // pozostały czas orbity: łuk wokół planety
  const u = Math.max(0, 1 - o.t / KM_ORB_MAX);
  ((ctx.strokeStyle = "#FFFFFF"), (ctx.globalAlpha = 0.8), (ctx.lineWidth = 3), ctx.beginPath(), ctx.arc(px, py, o.p.r + 8, -1.571, -1.571 + 6.283 * u), ctx.stroke(), (ctx.globalAlpha = 1));
}

// ---------- śmieci kosmiczne: obracający się panel słoneczny ----------
function kmJunk(o) {
  // satelita z dwoma panelami słonecznymi (jak w referencji), obraca się wokół środka
  const [x0, y0, x1, y1] = kmJunkEnds(o),
    a = Math.atan2(y1 - y0, x1 - x0),
    L = o.L / 2;
  (ctx.save(), ctx.translate(o.x, o.f * VH), ctx.rotate(a));
  for (const d of [-1, 1]) {
    const x = d < 0 ? -L : 16;
    ((ctx.fillStyle = "#9C8CD6"), ctx.fillRect(d < 0 ? -16 : 10, -2, 6, 4));
    ((ctx.fillStyle = "#E6DEFA"), rr(x - 2, -12, L - 12, 24, 4), ctx.fill(), (ctx.fillStyle = "#6E7FE0"), rr(x, -10, L - 16, 20, 3), ctx.fill());
    ((ctx.strokeStyle = "#AFC0FF"), (ctx.lineWidth = 1.2), ctx.beginPath());
    for (let k = 1; k < 3; k++) (ctx.moveTo(x + (k * (L - 16)) / 3, -10), ctx.lineTo(x + (k * (L - 16)) / 3, 10));
    (ctx.moveTo(x, 0), ctx.lineTo(x + L - 16, 0), ctx.stroke());
    ((ctx.fillStyle = "rgba(255,255,255,.3)"), ctx.fillRect(x + 2, -8, L - 20, 3));
  }
  // korpus
  ((ctx.fillStyle = "#C9BCF0"), rr(-11, -17, 22, 34, 8), ctx.fill(), (ctx.fillStyle = "#ECE6FC"), rr(-11, -17, 14, 34, 8), ctx.fill());
  ((ctx.fillStyle = "#9C8CD6"), rr(-12, -6, 24, 4, 2), ctx.fill(), rr(-12, 5, 24, 4, 2), ctx.fill());
  ((ctx.fillStyle = "#FFD45E"), circ(0, -11, 3.2), (ctx.fillStyle = "#9FDCF5"), circ(0, 0, 3.6), (ctx.fillStyle = "#FFFFFF"), circ(-1, -1, 1.2));
  ((ctx.strokeStyle = "#C9BCF0"), (ctx.lineWidth = 2), ctx.beginPath(), ctx.moveTo(0, 17), ctx.lineTo(0, 25), ctx.stroke(), (ctx.fillStyle = CALM || Math.sin(6 * KM.t) > 0 ? "#FF8AB8" : "#B87AA0"), circ(0, 26, 3));
  ctx.restore();
}

// ---------- portal ----------
function kmPortal(o) {
  // kamienny łuk z lampkami i wirem w środku (wejście fioletowe, wyjście turkusowe)
  for (const [x, f, c, c2] of [[o.x, o.f, "#C9A0F0", "#6A4FC4"], [o.x2, o.f2, "#9FF0F0", "#3FA8C8"]]) {
    const y = f * VH,
      rot = CALM ? 0 : 2 * KM.t,
      al = o.used ? 0.4 : 1;
    ctx.globalAlpha = al;
    ((ctx.fillStyle = c), (ctx.globalAlpha = 0.25 * al), circ(x, y, 36), (ctx.globalAlpha = al));
    ((ctx.fillStyle = c2), ell(x, y, 18, 25), (ctx.fillStyle = c), ell(x, y, 12, 17));
    ((ctx.strokeStyle = "#FFFFFF"), (ctx.lineWidth = 2), (ctx.lineCap = "round"));
    for (let k = 0; k < 3; k++) (ctx.beginPath(), ctx.ellipse(x, y, 13 - 4 * k, 18 - 5 * k, 0, rot + 2 * k, rot + 2 * k + 2.2), ctx.stroke());
    ((ctx.fillStyle = "#FFFFFF"), circ(x, y, 2.4));
    // łuk
    ((ctx.strokeStyle = "#9F90D8"), (ctx.lineWidth = 10), ctx.beginPath(), ctx.ellipse(x, y + 1, 24, 31, 0, 0, 6.2832), ctx.stroke());
    ((ctx.strokeStyle = "#ECE6FC"), (ctx.lineWidth = 7), ctx.beginPath(), ctx.ellipse(x, y, 24, 31, 0, 0, 6.2832), ctx.stroke());
    ctx.fillStyle = "#FFD45E";
    for (let k = 0; k < 8; k++) {
      const a2 = (k / 8) * 6.2832 + 0.39;
      (ctx.save(), ctx.translate(x + Math.cos(a2) * 24, y + Math.sin(a2) * 31), ctx.rotate(a2 + 1.571), rr(-3.5, -1.6, 7, 3.2, 1.5), ctx.fill(), ctx.restore());
    }
    ctx.globalAlpha = 1;
  }
  o.used || ((ctx.strokeStyle = "rgba(255,255,255,.3)"), (ctx.lineWidth = 2), ctx.setLineDash([3, 8]), ctx.beginPath(), ctx.moveTo(o.x + 26, o.f * VH), ctx.quadraticCurveTo((o.x + o.x2) / 2, Math.min(o.f, o.f2) * VH - 80, o.x2 - 26, o.f2 * VH), ctx.stroke(), ctx.setLineDash([]));
}

// ---------- czarna dziura ----------
function kmHole(o) {
  const x = o.x,
    y = o.f * VH,
    rot = CALM ? 0 : 1.4 * KM.t;
  ((ctx.strokeStyle = "rgba(255,190,230,.25)"), (ctx.lineWidth = 2), ctx.setLineDash([4, 10]), ctx.beginPath(), ctx.arc(x, y, 78, 0, 6.2832), ctx.stroke(), ctx.setLineDash([]));
  ((ctx.fillStyle = "rgba(200,140,240,.1)"), circ(x, y, 150), (ctx.fillStyle = "rgba(255,170,220,.12)"), circ(x, y, 60));
  const disk = (s, e) => {
    for (const [rx, ry, c, w] of [[50, 13, "#C88AE6", 4], [42, 11, "#FFA8C8", 7], [34, 9, "#FFE6A0", 3]]) ((ctx.strokeStyle = c), (ctx.lineWidth = w), ctx.beginPath(), ctx.ellipse(x, y, rx, ry, -0.15, s, e), ctx.stroke());
  };
  disk(Math.PI, 2 * Math.PI);
  ((ctx.fillStyle = "#FFD0E8"), circ(x, y, o.r + 4), (ctx.fillStyle = "#140C30"), circ(x, y, o.r));
  ((ctx.strokeStyle = "rgba(255,220,170,.7)"), (ctx.lineWidth = 1.5), ctx.beginPath(), ctx.arc(x, y, o.r + 8, rot, rot + 1.8), ctx.stroke(), ctx.beginPath(), ctx.arc(x, y, o.r + 8, rot + 3.1, rot + 4.2), ctx.stroke());
  disk(0, Math.PI);
  // wsysany pył
  if (!CALM)
    for (let k = 0; k < 6; k++) {
      const u = (KM.t * 0.5 + k / 6) % 1,
        a = k * 1.7 + 4 * u,
        d = 90 * (1 - u) + o.r;
      ((ctx.fillStyle = "#FFD45E"), (ctx.globalAlpha = u), circ(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.6, 1.6), (ctx.globalAlpha = 1));
    }
}

// ---------- komety ----------
function kmComet(c) {
  for (let k = 6; k > 0; k--) ((ctx.fillStyle = k % 2 ? "#BFF4FF" : "#FFFFFF"), (ctx.globalAlpha = 0.1 + 0.05 * (6 - k)), circ(c.x + k * c.r * 0.9, c.y - c.vy * 0.01 * k, c.r * (1 - k * 0.1)));
  ((ctx.globalAlpha = 0.35), (ctx.fillStyle = "#BFF4FF"), ctx.beginPath(), ctx.moveTo(c.x, c.y - c.r), ctx.lineTo(c.x + c.r * 9, c.y), ctx.lineTo(c.x, c.y + c.r), ctx.fill(), (ctx.globalAlpha = 1));
  ((ctx.fillStyle = "#8AB0D0"), kmRockPath(c.x, c.y, c.r, 33), ctx.fill(), (ctx.fillStyle = "#EAF8FF"), kmRockPath(c.x - 2, c.y - 2, c.r * 0.7, 34), ctx.fill());
}

// ---------- gwiezdny pył i przedmioty ----------
function kmDust(d) {
  // złota gwiazdka z poświatą (jak w referencji)
  const x = d.x,
    y = d.f * VH + (CALM ? 0 : 2 * Math.sin(3 * KM.t + d.ph)),
    s = 7.5 * (CALM ? 1 : 0.9 + 0.1 * Math.sin(5 * KM.t + d.ph));
  ((ctx.fillStyle = "rgba(255,224,102,.28)"), circ(x, y, s * 1.6));
  kmStar(x, y, s, "#FFD84E");
  kmStar(x - s * 0.08, y - s * 0.12, s * 0.62, "#FFEE9A");
  ((ctx.fillStyle = "#FFFFFF"), circ(x - s * 0.25, y - s * 0.3, s * 0.14));
}
function kmStar(x, y, s, c) {
  ((ctx.fillStyle = c), ctx.beginPath());
  for (let k = 0; k < 10; k++) {
    const a = -1.5708 + (k * Math.PI) / 5,
      r = k % 2 ? s * 0.48 : s;
    k ? ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r) : ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  (ctx.closePath(), ctx.fill());
}
function kmItem(it) {
  const x = it.x,
    y = it.f * VH + (CALM ? 0 : 3 * Math.sin(2.5 * KM.t + x));
  if ("moon" === it.k) {
    // świecący kawałek sera (jak w referencji)
    ((ctx.fillStyle = "rgba(255,214,90,.22)"), circ(x, y, 24), (ctx.fillStyle = "rgba(255,214,90,.3)"), circ(x, y, 16));
    drawCheese(x, y + 3, 1.45);
  } else if ("heart" === it.k) {
    ((ctx.fillStyle = "rgba(240,98,146,.25)"), circ(x, y, 18), ctx.save(), ctx.translate(x, y), ctx.scale(1.4, 1.4), glHeart(0, 0, 1), ctx.restore());
  } else {
    ((ctx.fillStyle = "rgba(159,227,247,.25)"), circ(x, y, 18), (ctx.strokeStyle = "#9FE3F7"), (ctx.lineWidth = 2.5), ctx.beginPath(), ctx.arc(x, y, 12, 0, 6.2832), ctx.stroke());
    ((ctx.fillStyle = "#9FE3F7"), ctx.beginPath(), ctx.moveTo(x, y - 7), ctx.lineTo(x + 6, y - 4), ctx.lineTo(x + 5, y + 3), ctx.lineTo(x, y + 7), ctx.lineTo(x - 5, y + 3), ctx.lineTo(x - 6, y - 4), ctx.closePath(), ctx.fill());
    ((ctx.fillStyle = "#FFFFFF"), circ(x - 4, y - 7, 1.8));
  }
}

// ---------- myszka ----------
// prawdziwa myszka (drawMouse – czapka i skórka zostają) na podmienionym P, za nią obłoczki jak w referencji
function kmMouse() {
  const m = KM.m,
    face = m.vx < -30 ? -1 : 1,
    fly = KM.started && !KM.over,
    sp = Math.hypot(m.vx, m.vy) || 1,
    ux = fly ? m.vx / sp : 1,
    uy = fly ? m.vy / sp : 0;
  if (m.inv > 0 && !CALM && Math.sin(40 * KM.t) > 0) ctx.globalAlpha = 0.45;
  const a0 = ctx.globalAlpha;
  // obłoczki za myszką
  for (const [d, r, al] of [[17, 4.6, 0.7], [27, 3.6, 0.5], [35, 2.6, 0.32]]) {
    const wob = CALM ? 0 : 1.5 * Math.sin(6 * KM.t + d);
    ((ctx.globalAlpha = a0 * al), (ctx.fillStyle = "#C8D4FF"), circ(m.x - ux * d, m.y - uy * d + 4 + wob, r));
  }
  ctx.globalAlpha = a0;
  (ctx.save(), ctx.translate(m.x, m.y), ctx.rotate(face * m.a), ctx.scale(1.15, 1.15));
  kmJetpack(face, fly, m.thr > 0 || KM.sling > 0);
  const saved = Object.assign({}, P),
    sw = won,
    sm = menuOpen;
  Object.assign(P, { x: -12, y: -12, face: face, onG: !fly, vx: 0, vy: fly ? Math.max(-300, Math.min(300, m.vy)) : 0, climb: null, dead: 0, inv: 0, glide: !1, shield: !1, sq: 0, idle: 0 });
  P.joy = saved.joy || 0;
  ((won = !1), (menuOpen = !1));
  try {
    drawMouse();
  } catch (e) {}
  for (const k in P) k in saved || delete P[k];
  (Object.assign(P, saved), (won = sw), (menuOpen = sm));
  kmHelmet(face);
  ctx.restore();
  // tarcza
  m.shield && ((ctx.strokeStyle = "rgba(159,227,247,.8)"), (ctx.lineWidth = 2), ctx.beginPath(), ctx.arc(m.x, m.y, 24 + (CALM ? 0 : Math.sin(4 * KM.t)), 0, 6.2832), ctx.stroke(), (ctx.fillStyle = "rgba(159,227,247,.12)"), circ(m.x, m.y, 24));
  ctx.globalAlpha = 1;
}

// plecak odrzutowy (pastelowy, płasko): dwie butle, gwiazdka, dysza i płomyk przy podskoku/procy
function kmJetpack(face, fly, burn) {
  ctx.save();
  ctx.scale(face, 1);
  if (burn || !fly) {
    const fl = burn ? 9 + (CALM ? 0 : 5 * Math.random()) : 3 + (CALM ? 0 : 1.5 * Math.sin(20 * KM.t));
    ((ctx.fillStyle = "#FF9EC8"), ctx.beginPath(), ctx.moveTo(-20, 7), ctx.quadraticCurveTo(-16, 9 + fl * 1.5, -12, 7), ctx.fill());
    ((ctx.fillStyle = "#FFE08A"), ctx.beginPath(), ctx.moveTo(-18.4, 7), ctx.quadraticCurveTo(-16, 8 + fl * 0.9, -13.6, 7), ctx.fill());
  }
  ((ctx.fillStyle = "#8E7AE6"), rr(-19.5, 3, 7, 4.5, 1.6), ctx.fill());
  ((ctx.fillStyle = "#B7A4F0"), rr(-23, -10, 8, 15, 4), ctx.fill(), rr(-17, -10, 8, 15, 4), ctx.fill());
  ((ctx.fillStyle = "#DCD0FF"), rr(-22, -9, 3, 12, 1.5), ctx.fill(), rr(-16, -9, 3, 12, 1.5), ctx.fill());
  ((ctx.fillStyle = "#F2EDFF"), rr(-23.5, -12, 15, 3.2, 1.6), ctx.fill());
  kmStar(-16, -3, 2.6, "#FFD45E");
  ctx.restore();
}
// szklany hełm wokół główki – półprzezroczysta bańka, blik i lawendowy kołnierz
function kmHelmet(face) {
  const hx = 4 * face,
    hy = -7.5,
    R = 17.5;
  ((ctx.fillStyle = "rgba(214,236,255,.2)"), circ(hx, hy, R));
  ((ctx.strokeStyle = "rgba(236,246,255,.9)"), (ctx.lineWidth = 1.5), ctx.beginPath(), ctx.arc(hx, hy, R, 0, 6.2832), ctx.stroke());
  ((ctx.fillStyle = "rgba(255,255,255,.75)"), ctx.beginPath(), ctx.ellipse(hx - 7.5 * face, hy - 9, 4.6, 2.2, -0.6 * face, 0, 6.2832), ctx.fill());
  ((ctx.fillStyle = "rgba(255,255,255,.6)"), circ(hx - 12 * face, hy - 3, 1.3));
  ((ctx.strokeStyle = "#E6DCFF"), (ctx.lineWidth = 3.4), (ctx.lineCap = "round"), ctx.beginPath(), ctx.arc(hx, hy, R, 0.75, 2.4), ctx.stroke(), (ctx.lineCap = "butt"));
  ((ctx.fillStyle = "#FFD45E"), circ(hx + Math.cos(1.57) * R, hy + R, 1.6));
}

// wszystko w świecie, po kolei od tyłu
function kmDrawWorld() {
  const x0 = KM.cam - 120,
    x1 = KM.cam + VW + 120,
    vis = (a, b) => b > x0 && a < x1;
  for (const o of KM.obj) "hole" === o.k && vis(o.x - 160, o.x + 160) && kmHole(o);
  for (const o of KM.obj) "planet" === o.k && vis(o.x - 140, o.x + 140) && kmPlanet(o);
  for (const o of KM.obj) "portal" === o.k && vis(o.x - 40, o.x2 + 40) && kmPortal(o);
  for (const d of KM.dust) !d.got && vis(d.x - 10, d.x + 10) && kmDust(d);
  for (const it of KM.items) !it.got && vis(it.x - 20, it.x + 20) && kmItem(it);
  for (const o of KM.obj)
    "gate" === o.k ? vis(o.x - 20, o.x + o.w + 60) && kmGate(o) : "laser" === o.k ? vis(o.x - 50, o.x + 50) && kmLaser(o) : "junk" === o.k && vis(o.x - o.L, o.x + o.L) && kmJunk(o);
  kmTether();
  KM.over || kmMouse();
  for (const c of KM.comets) kmComet(c);
  for (const t of parts) ((ctx.globalAlpha = Math.max(0, t.life / t.max)), (ctx.fillStyle = t.c), circ(t.x, t.y, t.r));
  ctx.globalAlpha = 1;
}
