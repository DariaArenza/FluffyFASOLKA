// 62b_kosmos_kolumny.js — Serowy Księżyc (BI=5): ozdoby kolumn bram w temacie sektora – na trzonie (kmPillarDeco) i na kołnierzu (kmCollarDeco),
// wołane z kmPillar w 62. Kształt kolumny, luka, strzałka i kryształ w rurze są wspólne; tu tylko ozdobniki:
// 0 Księżycowa orbita – serowe księżyce na linkach, kratery, flaga z serem; 1 Pas asteroid – skałki z klejnotami, pęknięcia, krążące kamyki;
// 2 Mgławica – wstęgi, obłoki gazu, świecące kulki; 3 Pierścienie olbrzyma – lodowe pierścienie z soplami, szron, śnieżynki, czapa śniegu;
// 4 Stacja orbitalna – panele słoneczne, rura, pasy ostrzegawcze, iluminatory, antena; 5 Horyzont czarnej dziury – runy, świecące pęknięcia, mini-wir, odłamki.
// Ozdoby są tylko na trzonie i kołnierzu (z dala od luki: t ≥ 130) i wystają w bok najwyżej ~22 px – nie zasłaniają przelotu i nie są przeszkodami.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md). Rysowane w układzie świata.

// ---------- drobne kształty ----------
function kmCheeseMoon(x, y, R) {
  ((ctx.fillStyle = "rgba(255,212,94,.28)"), circ(x, y, R * 1.45));
  ((ctx.fillStyle = "#F4BE45"), circ(x, y, R), (ctx.fillStyle = "#FFD866"), circ(x - R * 0.12, y - R * 0.12, R * 0.86));
  ((ctx.fillStyle = "#FFEDA8"), circ(x - R * 0.38, y - R * 0.4, R * 0.26));
  ctx.fillStyle = "#E3A532";
  for (const [dx, dy, s] of [[0.32, -0.18, 0.24], [-0.22, 0.38, 0.2], [0.28, 0.42, 0.13], [-0.45, -0.02, 0.12]]) circ(x + dx * R, y + dy * R, s * R);
}
function kmPuff(x, y, R, col) {
  ((ctx.fillStyle = col), circ(x, y, R), circ(x - R * 0.8, y + R * 0.25, R * 0.7), circ(x + R * 0.8, y + R * 0.2, R * 0.75), circ(x + R * 0.15, y - R * 0.45, R * 0.65));
}
function kmFlake(x, y, s, a) {
  ((ctx.strokeStyle = "#F2FBFF"), (ctx.lineWidth = 1.4), (ctx.lineCap = "round"), ctx.beginPath());
  for (let k = 0; k < 3; k++) {
    const q = a + (k * Math.PI) / 3;
    (ctx.moveTo(x - Math.cos(q) * s, y - Math.sin(q) * s), ctx.lineTo(x + Math.cos(q) * s, y + Math.sin(q) * s));
  }
  (ctx.stroke(), (ctx.lineCap = "butt"));
}
function kmGem(x, y, s, col) {
  ((ctx.fillStyle = col), ctx.beginPath(), ctx.moveTo(x, y - s), ctx.lineTo(x + s * 0.7, y), ctx.lineTo(x, y + s), ctx.lineTo(x - s * 0.7, y), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "rgba(255,255,255,.65)"), ctx.beginPath(), ctx.moveTo(x, y - s), ctx.lineTo(x - s * 0.7, y), ctx.lineTo(x, y - s * 0.1), ctx.closePath(), ctx.fill());
}
function kmRockLump(x, y, R, sd) {
  ((ctx.fillStyle = "#8D7CB8"), circ(x, y, R), circ(x + sd * R * 0.5, y + R * 0.4, R * 0.75), circ(x - sd * R * 0.25, y - R * 0.55, R * 0.55));
  ((ctx.fillStyle = "#B9AADC"), circ(x - R * 0.2, y - R * 0.3, R * 0.68));
  ((ctx.fillStyle = "#DCD0F4"), circ(x - R * 0.42, y - R * 0.5, R * 0.22));
  ((ctx.fillStyle = "#6F5F9C"), circ(x + sd * R * 0.35, y + R * 0.15, R * 0.28), circ(x - R * 0.15, y + R * 0.45, R * 0.18));
}
// kolec-kryształ wyrastający z punktu (x, y) w stronę `out` (−1 w górę, 1 w dół), przechylony o a
function kmSpike(x, y, h, a, out, col, hi) {
  (ctx.save(), ctx.translate(x, y), ctx.rotate(a + (out < 0 ? 0 : Math.PI)));
  ((ctx.fillStyle = col), ctx.beginPath(), ctx.moveTo(-4, 1), ctx.lineTo(0, -h), ctx.lineTo(4, 1), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = hi || "rgba(255,255,255,.45)"), ctx.beginPath(), ctx.moveTo(-1.5, -1), ctx.lineTo(0, -h + 3), ctx.lineTo(0.8, -1), ctx.fill());
  ctx.restore();
}

// ---------- ozdoby trzonu ----------
function kmPillarDeco(si, x0, w, Y, d, num, bh) {
  if (bh <= 0) return;
  const cx = x0 + w / 2,
    tMax = Math.min(120 + bh, 720),
    r = rng(977 * num + (d < 0 ? 3 : 11)),
    T0 = CALM ? 0 : KM.t,
    tw = (k) => (CALM ? 1 : 0.55 + 0.45 * Math.sin(3 * KM.t + 1.7 * k + num));
  r();
  if (0 === si) {
    // Księżycowa orbita: kratery księżycowego pyłu na trzonie, serowe księżyce na linkach, gwiazdki
    for (let t = 150 + 30 * r(); t < tMax; t += 70 + 30 * r()) {
      const x = x0 + 12 + (w - 30) * r(),
        y = Y(t),
        R = 4 + 4 * r();
      ((ctx.fillStyle = "rgba(159,144,216,.35)"), circ(x, y, R), (ctx.fillStyle = "rgba(255,255,255,.4)"), circ(x - R * 0.25, y - R * 0.25, R * 0.55));
    }
    for (let k = 0, t = 165 + 20 * r(); t < tMax; k++, t += 120 + 40 * r()) {
      const sd = (k + num) % 2 ? 1 : -1,
        ex = sd > 0 ? x0 + w : x0,
        sw = CALM ? 0 : 2 * Math.sin(1.6 * KM.t + k + num),
        mx = ex + sd * 12,
        my = Y(t) + 13 + sw;
      ((ctx.fillStyle = "#9F90D8"), circ(ex, Y(t), 2.5));
      ((ctx.strokeStyle = "rgba(236,230,252,.8)"), (ctx.lineWidth = 1.2), ctx.beginPath(), ctx.moveTo(ex, Y(t)), ctx.quadraticCurveTo(ex + sd * 10, Y(t) + 2, mx, my - 8), ctx.stroke());
      kmCheeseMoon(mx, my, 9.5 + 2 * r());
    }
    for (let k = 0, t = 190; k < 4 && t < tMax; k++, t += 95) ((ctx.globalAlpha = tw(k)), kmStar(cx + (k % 2 ? 1 : -1) * (w / 2 + 10), Y(t + 25 * r()), 4.2, "#FFE9A8"), (ctx.globalAlpha = 1));
  } else if (1 === si) {
    // Pas asteroid: pęknięcia trzonu, skałki z klejnotami na zmianę z obu stron, krążące kamyki
    ((ctx.strokeStyle = "rgba(111,95,156,.55)"), (ctx.lineWidth = 1.6), (ctx.lineJoin = "round"));
    for (let t = 170 + 40 * r(); t < tMax; t += 150 + 60 * r()) {
      let x = x0 + 10 + (w - 26) * r(),
        tt = t;
      (ctx.beginPath(), ctx.moveTo(x, Y(tt)));
      for (let i = 0; i < 4; i++) ((x += (r() - 0.5) * 10), (tt += 7 + 5 * r()), ctx.lineTo(x, Y(tt)));
      ctx.stroke();
    }
    const GEM = ["#F59AD8", "#7FE3D8", "#FFD45E", "#A9B8FF"];
    for (let k = 0, t = 145 + 25 * r(); k < 6 && t < tMax; k++, t += 80 + 35 * r()) {
      const sd = (k + num) % 2 ? 1 : -1,
        sx = sd > 0 ? x0 + w - 2 : x0 + 2,
        y = Y(t),
        R = 11 + 6 * r();
      kmRockLump(sx, y, R, sd);
      r() < 0.6 && kmGem(sx + sd * R * 0.2, y - R * 0.05, 4 + 1.5 * r(), GEM[Math.floor(r() * 4)]);
    }
    for (let k = 0; k < 3; k++) {
      const t = 170 + 110 * k + 30 * r();
      if (t > tMax) break;
      const a = 0.7 * T0 + 2.3 * k + num,
        x = cx + Math.cos(a) * (w / 2 + 15),
        y = Y(t) + 6 * Math.sin(a);
      ((ctx.fillStyle = Math.sin(a) < 0 ? "#7E6EA8" : "#A898CC"), circ(x, y, 3.5 + r()), (ctx.fillStyle = "#C9BCF0"), circ(x - 1, y - 1, 1.3));
    }
  } else if (2 === si) {
    // Mgławica: obłoki gazu przy trzonie, dwie wstęgi owinięte wokół, świecące kulki i iskierki
    const PUF = ["rgba(255,168,216,.55)", "rgba(150,226,240,.5)", "rgba(200,170,255,.55)"];
    for (let k = 0, t = 150 + 30 * r(); t < tMax; k++, t += 100 + 40 * r()) {
      const sd = (k + num) % 2 ? 1 : -1;
      kmPuff(sd > 0 ? x0 + w + 2 : x0 - 2, Y(t), 8 + 3 * r(), PUF[k % 3]);
    }
    for (const [col, ph, lw] of [["rgba(255,168,216,.8)", 0, 5], ["rgba(150,226,240,.75)", Math.PI, 4]]) {
      ((ctx.strokeStyle = col), (ctx.lineWidth = lw), (ctx.lineCap = "round"), ctx.beginPath());
      for (let t = 135; t <= tMax; t += 6) {
        const x = cx + Math.sin(0.035 * t + ph + 0.6 * T0) * (w / 2 + 4);
        t === 135 ? ctx.moveTo(x, Y(t)) : ctx.lineTo(x, Y(t));
      }
      (ctx.stroke(), (ctx.lineCap = "butt"));
    }
    for (let k = 0, t = 175; t < tMax; k++, t += 85) {
      const x = cx + (k % 2 ? 1 : -1) * (w / 2 + 11),
        y = Y(t + 25 * r()),
        g = tw(k);
      k % 2
        ? ((ctx.globalAlpha = g), kmStar(x, y, 4.5, "#FFF0FA"), (ctx.globalAlpha = 1))
        : ((ctx.fillStyle = "rgba(255,200,240,.35)"), circ(x, y, 6 * g + 2), (ctx.fillStyle = "#FFE6F6"), circ(x, y, 2.6));
    }
  } else if (3 === si) {
    // Pierścienie olbrzyma: szron na trzonie, lodowe pierścienie z soplami, śnieżynki
    for (let t = 145 + 30 * r(); t < tMax; t += 90 + 40 * r()) {
      const x = x0 + 9 + (w - 26) * r(),
        y = Y(t);
      ((ctx.fillStyle = "rgba(232,248,255,.6)"), circ(x, y, 5 + 3 * r()), circ(x + 6, y + 3, 3 + 2 * r()));
    }
    for (let t = 160; t < Math.min(tMax, 620); t += 105) {
      const y = Y(t),
        R = w / 2 + 15;
      ((ctx.strokeStyle = "rgba(160,215,250,.55)"), (ctx.lineWidth = 5), ctx.beginPath(), ctx.ellipse(cx, y, R, 7, -0.12, Math.PI + 0.25, 2 * Math.PI - 0.25), ctx.stroke());
      ((ctx.strokeStyle = "#BFE8FF"), (ctx.lineWidth = 6), ctx.beginPath(), ctx.ellipse(cx, y, R, 7, -0.12, -0.1, Math.PI + 0.1), ctx.stroke());
      ((ctx.strokeStyle = "#F2FBFF"), (ctx.lineWidth = 2), ctx.beginPath(), ctx.ellipse(cx, y - 1, R, 7, -0.12, 0.35, 2.7), ctx.stroke());
      ctx.fillStyle = "#DDF3FF";
      for (const [fx, ih] of [[-0.55, 7], [-0.15, 11], [0.3, 6], [0.65, 9]]) {
        const ix = cx + fx * R,
          iy = y + 7 * Math.sqrt(1 - fx * fx) + 1;
        (ctx.beginPath(), ctx.moveTo(ix - 2.2, iy - 1), ctx.lineTo(ix, iy + ih), ctx.lineTo(ix + 2.2, iy - 1), ctx.closePath(), ctx.fill());
      }
    }
    for (let k = 0, t = 200; k < 4 && t < tMax; k++, t += 100) {
      const x = cx + (k % 2 ? 1 : -1) * (w / 2 + 12),
        y = Y(t + 30 * r()) + (CALM ? 0 : 3 * Math.sin(KM.t + k));
      kmFlake(x, y, 4.5, 0.4 * T0 + k);
    }
  } else if (4 === si) {
    // Stacja orbitalna: rura wzdłuż trzonu, pasy ostrzegawcze, panele słoneczne, antena, iluminatory
    const px = x0 + w - 20;
    ((ctx.fillStyle = "#B7A8E4"), ctx.fillRect(px, Math.min(Y(135), Y(tMax)), 5, Math.abs(tMax - 135)), (ctx.fillStyle = "rgba(255,255,255,.45)"), ctx.fillRect(px + 1, Math.min(Y(135), Y(tMax)), 1.5, Math.abs(tMax - 135)));
    for (let t = 160; t < tMax; t += 60) ((ctx.fillStyle = "#9F90D8"), rr(px - 1.5, Y(t) - 2.5, 8, 5, 2), ctx.fill());
    for (let t = 230 + 40 * r(); t < tMax; t += 220) {
      const y = Y(t);
      ((ctx.fillStyle = "#FFD45E"), ctx.fillRect(x0 + 7, y - 5, w - 14, 10));
      (ctx.save(), ctx.beginPath(), ctx.rect(x0 + 7, y - 5, w - 14, 10), ctx.clip(), (ctx.fillStyle = "#5E5490"));
      for (let x = x0 - 4; x < x0 + w; x += 9) (ctx.beginPath(), ctx.moveTo(x, y + 5), ctx.lineTo(x + 5, y - 5), ctx.lineTo(x + 9, y - 5), ctx.lineTo(x + 4, y + 5), ctx.closePath(), ctx.fill());
      ctx.restore();
    }
    let t = 150 + 20 * r();
    for (let k = 0; k < 4 && t < tMax; k++, t += 115 + 30 * r()) {
      const y = Y(t);
      if (k % 2 === 0) {
        for (const sg of [-1, 1]) {
          const qx = sg < 0 ? x0 - 21 : x0 + w + 3;
          ((ctx.fillStyle = "#9F90D8"), ctx.fillRect(sg < 0 ? x0 - 5 : x0 + w - 1, y - 2, 7, 4));
          ((ctx.fillStyle = "#6E94DE"), rr(qx, y - 15, 18, 30, 2.5), ctx.fill());
          ctx.fillStyle = "#A9CCF7";
          for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) ctx.fillRect(qx + 2 + 7.5 * i, y - 13 + 9.5 * j, 6.5, 8);
          ((ctx.fillStyle = "rgba(255,255,255,.55)"), ctx.fillRect(qx + 2, y - 13, 2, 26));
        }
      } else {
        const sx = x0 + w + 1,
          on = CALM || Math.sin(4 * KM.t + k + num) > 0;
        ((ctx.strokeStyle = "#9F90D8"), (ctx.lineWidth = 2.5), ctx.beginPath(), ctx.moveTo(sx - 2, y), ctx.lineTo(sx + 8, y), ctx.stroke());
        ((ctx.fillStyle = "#ECE6FC"), ctx.beginPath(), ctx.ellipse(sx + 10, y, 5, 12, 0, -Math.PI / 2, Math.PI / 2), ctx.fill());
        ((ctx.fillStyle = "#C9BCF0"), ctx.beginPath(), ctx.ellipse(sx + 10, y, 2, 12, 0, -Math.PI / 2, Math.PI / 2), ctx.fill());
        ((ctx.strokeStyle = "#9F90D8"), (ctx.lineWidth = 1.5), ctx.beginPath(), ctx.moveTo(sx + 10, y), ctx.lineTo(sx + 19, y), ctx.stroke());
        ((ctx.fillStyle = "#FF6F8E"), (ctx.globalAlpha = on ? 1 : 0.35), circ(sx + 19, y, 2.6), (ctx.globalAlpha = 1));
      }
      const py = Y(t + 55);
      ((ctx.fillStyle = "#9F90D8"), circ(cx - 4, py, 7), (ctx.fillStyle = "#9FDCF5"), circ(cx - 4, py, 5), (ctx.fillStyle = "rgba(255,255,255,.7)"), circ(cx - 6, py - 2, 1.6));
    }
  } else if (5 === si) {
    // Horyzont czarnej dziury: świecące pęknięcia, mini-wir, runy w ciemnych tabliczkach, krążące odłamki
    const pul = CALM ? 0.9 : 0.7 + 0.3 * Math.sin(2.5 * KM.t + num);
    ((ctx.strokeStyle = "#C88AFF"), (ctx.lineWidth = 1.8), (ctx.lineJoin = "round"), (ctx.globalAlpha = 0.8 * pul));
    for (let t = 190 + 40 * r(); t < tMax; t += 170 + 50 * r()) {
      let x = x0 + 9 + 6 * r(),
        tt = t;
      (ctx.beginPath(), ctx.moveTo(x, Y(tt)));
      for (let i = 0; i < 4; i++) ((x += 3 + 4 * r()), (tt += (r() - 0.3) * 14), ctx.lineTo(x, Y(tt)));
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // mini-wir na trzonie
    const vt = 250 + 60 * r();
    if (vt < tMax) {
      const vy = Y(vt),
        rot = 0.9 * T0;
      ((ctx.fillStyle = "rgba(200,138,255,.35)"), circ(cx, vy, 16));
      ((ctx.strokeStyle = "#FFA8C8"), (ctx.lineWidth = 2.5), ctx.beginPath(), ctx.ellipse(cx, vy, 19, 6, -0.3 + 0.05 * Math.sin(rot), Math.PI, 2 * Math.PI), ctx.stroke());
      ((ctx.fillStyle = "#140C30"), circ(cx, vy, 8.5), (ctx.strokeStyle = "rgba(255,230,245,.75)"), (ctx.lineWidth = 1.6), ctx.beginPath(), ctx.arc(cx, vy, 11, rot, rot + 2.2), ctx.stroke());
      ((ctx.strokeStyle = "#C88AFF"), (ctx.lineWidth = 2.5), ctx.beginPath(), ctx.ellipse(cx, vy, 19, 6, -0.3 + 0.05 * Math.sin(rot), 0, Math.PI), ctx.stroke());
    }
    for (let t = 150, k = 0; t < tMax; t += 62, k++) {
      if (Math.abs(t - vt) < 34) continue;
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

// ---------- ozdoby kołnierza (od strony trzonu, rosną w stronę od luki: out = d) ----------
function kmCollarDeco(si, x0, w, ky, my, d, num, kr) {
  const out = d,
    cx = x0 + w / 2;
  if (0 === si) {
    // flaga z serem wbita w kołnierz i różowe kryształki
    const fx = x0 - 1,
      wv = CALM ? 0 : 2 * Math.sin(4 * KM.t + num),
      tip = ky + out * 30;
    ((ctx.strokeStyle = "#9F90D8"), (ctx.lineWidth = 2.4), ctx.beginPath(), ctx.moveTo(fx, ky), ctx.lineTo(fx, tip), ctx.stroke(), (ctx.fillStyle = "#FFD45E"), circ(fx, tip, 2.4));
    const fy = out < 0 ? tip : tip - 14;
    ((ctx.fillStyle = "#FFD45E"), ctx.beginPath(), ctx.moveTo(fx, fy), ctx.lineTo(fx - 22, fy + 7 + wv), ctx.lineTo(fx, fy + 15), ctx.closePath(), ctx.fill());
    ((ctx.fillStyle = "#E3A532"), circ(fx - 6, fy + 6, 1.8), circ(fx - 11, fy + 8 + wv * 0.5, 1.3));
    if (kr < 0.6) for (const [dx, h, a, col] of [[0, 18, 0.2, "#F59AD8"], [-8, 13, -0.25, "#FFC8EC"], [7, 11, 0.6, "#E880C8"]]) kmSpike(x0 + w - 8 + dx, ky, h, a, out, col);
  } else if (1 === si) {
    // kupka skałek z klejnotem
    kmRockLump(x0 + w - 6, ky + out * 6, 9, 1);
    kmRockLump(x0 + 6, ky + out * 4, 7, -1);
    kmGem(x0 + w - 6, ky + out * 7, 5, kr < 0.5 ? "#7FE3D8" : "#F59AD8");
  } else if (2 === si) {
    // obłoki gazu na końcach kołnierza i świecąca kulka
    kmPuff(x0 - 2, my, 7, "rgba(255,168,216,.6)");
    kmPuff(x0 + w + 2, my, 7, "rgba(150,226,240,.55)");
    const g = CALM ? 1 : 0.7 + 0.3 * Math.sin(3 * KM.t + num);
    ((ctx.fillStyle = "rgba(255,200,240,.35)"), circ(cx, ky + out * 10, 8 * g), (ctx.fillStyle = "#FFE6F6"), circ(cx, ky + out * 10, 3));
  } else if (3 === si) {
    // czapa śniegu i lodowe kryształki
    ((ctx.fillStyle = "#F2FBFF"), rr(x0 - 3, ky - (out < 0 ? 6 : 0), w + 6, 6, 3), ctx.fill());
    for (const fx of [0.15, 0.4, 0.62, 0.85]) circ(x0 + fx * w, ky + out * 3, 4);
    for (const [dx, h, a, col] of [[0, 18, 0.2, "#BFE8FF"], [-8, 13, -0.25, "#E8F8FF"], [7, 11, 0.6, "#8FCDF2"]]) kmSpike(x0 + w - 9 + dx, ky + out * 3, h, a, out, col);
    kmSpike(x0 + 9, ky + out * 3, 10, -0.3, out, "#BFE8FF");
  } else if (4 === si) {
    // migające lampki pozycyjne i maszt z anteną
    const on = CALM || Math.sin(5 * KM.t + num) > -0.3;
    ((ctx.fillStyle = "#FF6F8E"), (ctx.globalAlpha = on ? 1 : 0.35), circ(x0 + 2, my, 3), (ctx.fillStyle = "#7CF2B0"), circ(x0 + w - 2, my, 3), (ctx.globalAlpha = 1));
    const mx = x0 + w - 12,
      tip = ky + out * 26;
    ((ctx.strokeStyle = "#9F90D8"), (ctx.lineWidth = 2), ctx.beginPath(), ctx.moveTo(mx, ky), ctx.lineTo(mx, tip), ctx.moveTo(mx - 5, ky + out * 10), ctx.lineTo(mx + 5, ky + out * 10), ctx.moveTo(mx - 3.5, ky + out * 17), ctx.lineTo(mx + 3.5, ky + out * 17), ctx.stroke());
    ((ctx.fillStyle = "#FFD45E"), (ctx.globalAlpha = on ? 1 : 0.4), circ(mx, tip, 2.6), (ctx.globalAlpha = 1));
  } else if (5 === si) {
    // ciemne kolce z fioletową poświatą
    const pul = CALM ? 0.9 : 0.7 + 0.3 * Math.sin(2.5 * KM.t + num);
    ((ctx.fillStyle = "rgba(200,138,255,.3)"), (ctx.globalAlpha = pul), ctx.beginPath(), ctx.ellipse(cx, ky + out * 8, w / 2 + 4, 12, 0, 0, 6.2832), ctx.fill(), (ctx.globalAlpha = 1));
    for (const [dx, h, a] of [[-12, 12, -0.35], [-3, 19, -0.08], [7, 15, 0.2], [14, 10, 0.5]]) kmSpike(cx + dx, ky, h, a, out, "#2A1E52", "rgba(200,138,255,.8)");
  }
}
