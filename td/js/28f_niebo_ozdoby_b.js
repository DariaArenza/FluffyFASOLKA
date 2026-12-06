// Podniebne Królestwo – ozdoby, część 2 (dalszy ciąg 28e): ruiny, altana, kryształy, balon oraz rozstawienie z pola sky.deco mapy.
// Pomocnicze (skyDecShadow, skyDecIn, skyDecBlob…) i paleta SKY4 są w 28e.

// ---------- ruiny: kolumny z bębnów z głowicą i bazą, łuki z osobnych bloków, pęknięcia, mech i bluszcz, gruz u stóp ----------
// kind 0 – dwa łuki z belką (prawy ułamany), 1 – jeden ułamany łuk
function skyDecRuin(x, y, s, kind) {
  const A = SKY3;
  skyDecShadow(x, y, (kind ? 22 : 36) * (s || 1));
  skyDecIn(x, y, s, () => {
    // kolumna: cx – środek, top – wysokość szczytu, w – szerokość, broken – ułamany szczyt
    const col = (cx, top, w, broken) => {
      const h = -top;
      ctx.fillStyle = A.archD;
      ctx.fillRect(cx - w / 2, top, w, h);
      ctx.fillStyle = A.arch;
      ctx.fillRect(cx - w / 2, top, w * 0.72, h);
      ctx.fillStyle = A.archL;
      ctx.fillRect(cx - w / 2 + 1, top + 1, 1.6, h - 2);
      // żłobienia
      ctx.fillStyle = "rgba(196,181,156,.55)";
      ctx.fillRect(cx - w * 0.08, top + 3, 0.9, h - 8);
      ctx.fillRect(cx + w * 0.18, top + 3, 0.9, h - 8);
      // spoiny bębnów
      ctx.fillStyle = A.archDD;
      for (let yy = top + 9; yy < -6; yy += 9) ctx.fillRect(cx - w / 2, yy, w, 1);
      // baza
      ctx.fillStyle = A.archDD;
      rr(cx - w / 2 - 2.5, -5, w + 5, 5.5, 1.5);
      ctx.fill();
      ctx.fillStyle = A.arch;
      rr(cx - w / 2 - 2.5, -5.5, w + 3.5, 3, 1.2);
      ctx.fill();
      if (broken) {
        // ukruszony szczyt
        ctx.fillStyle = A.archD;
        ctx.beginPath();
        ctx.moveTo(cx - w / 2, top);
        ctx.lineTo(cx - w / 2 + w * 0.3, top - 3);
        ctx.lineTo(cx, top - 1);
        ctx.lineTo(cx + w * 0.25, top - 4);
        ctx.lineTo(cx + w / 2, top);
        ctx.fill();
        ctx.fillStyle = A.archL;
        ctx.fillRect(cx - w / 2 + 1, top - 1.5, w * 0.35, 1.2);
      } else {
        // głowica
        ctx.fillStyle = A.archDD;
        rr(cx - w / 2 - 2.5, top - 3, w + 5, 5, 1.5);
        ctx.fill();
        ctx.fillStyle = A.archL;
        rr(cx - w / 2 - 2.5, top - 3.5, w + 4, 2.5, 1.2);
        ctx.fill();
      }
    };
    // łuk z osobnych bloków (klińców); cx, top – środek łuku; r – promień otworu; a1 – do jakiego kąta (ułamany)
    const vault = (cx, top, r, a1) => {
      const t = 8,
        n = 9;
      for (let i = 0; i < n; i++) {
        const b0 = Math.PI + (i / n) * Math.PI,
          b1 = Math.PI + ((i + 1) / n) * Math.PI - 0.03;
        if (b0 >= a1) break;
        const e = Math.min(b1, a1);
        ctx.fillStyle = i % 2 ? A.archD : A.arch;
        ctx.beginPath();
        ctx.arc(cx, top, r + t, b0, e);
        ctx.arc(cx, top, r, e, b0, true);
        ctx.fill();
        // jasny brzeg na górze klińca
        ctx.strokeStyle = A.archL;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx, top, r + t - 0.8, b0 + 0.04, e - 0.02);
        ctx.stroke();
      }
      // cień pod łukiem (spód)
      ctx.strokeStyle = A.archDD;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, top, r + 0.6, Math.PI, Math.min(a1, Math.PI * 2));
      ctx.stroke();
    };
    // bluszcz: zwisająca łodyżka z listkami
    const ivy = (sx, sy, len, sd) => {
      ctx.strokeStyle = SKY4.leafD;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(sx + sd * 2, sy + len * 0.5, sx + sd * 0.5, sy + len);
      ctx.stroke();
      for (let i = 1; i <= 4; i++) {
        const t = i / 4.4,
          px = sx + sd * 2 * Math.sin(t * Math.PI) * 0.8,
          py = sy + len * t;
        skyDecLeaf(px, py, i % 2 ? 0.5 : Math.PI - 0.5, 3.2, 1.6, i % 2 ? SKY4.leaf : SKY4.leafL);
      }
    };
    const moss = (mx, my, w) => {
      // nierówna poduszka mchu z kilku garbków i zwisającymi kępkami
      ctx.fillStyle = SKY4.leafD;
      for (const k of [-0.6, 0, 0.55]) ell(mx + k * w, my + 0.8, w * 0.42, 1.5);
      ctx.fillRect(mx - w * 0.5, my + 0.5, 1.3, 2.6);
      ctx.fillRect(mx + w * 0.3, my + 0.5, 1.2, 3.4);
      ctx.fillStyle = SKY4.leaf;
      for (const k of [-0.55, 0.05, 0.5]) ell(mx + k * w, my, w * 0.36, 1.2);
      ctx.fillStyle = SKY4.leafL;
      ell(mx - w * 0.5, my - 0.5, w * 0.2, 0.6);
    };
    const rubble = (rx, w, h) => {
      ctx.fillStyle = A.archDD;
      rr(rx, -h, w, h + 0.5, 1.3);
      ctx.fill();
      ctx.fillStyle = A.arch;
      rr(rx, -h - 0.5, w - 1.2, h - 0.8, 1.2);
      ctx.fill();
    };
    if (kind === 1) {
      const xl = -12,
        xr = 12,
        top = -36;
      vault(0, top, 8, Math.PI * 1.5);
      col(xl, top, 9);
      col(xr, top + 14, 9, true);
      // pęknięcie
      ctx.strokeStyle = A.archDD;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(xl + 1, top + 8);
      ctx.lineTo(xl - 1, top + 13);
      ctx.lineTo(xl + 1.5, top + 17);
      ctx.stroke();
      moss(-10, top - 3.5, 6);
      ivy(-14.5, top - 1, 14, -1);
      rubble(17, 7, 4);
      rubble(23, 4.5, 2.6);
      skyDecGrass(-12, 0.5, 9);
      skyDecGrass(13, 0.5, 8);
      return;
    }
    const c = [-26, 0, 26],
      top = -38;
    // ściana nad lewym łukiem (łuk w nią wpuszczony) i belka na wierzchu z ułamanym końcem
    ctx.fillStyle = A.archD;
    ctx.fillRect(-30.5, top - 18, 35, 18);
    ctx.fillStyle = "#E6DBC8";
    ctx.fillRect(-30.5, top - 18, 26, 18);
    ctx.fillStyle = A.archD;
    ctx.fillRect(-30.5, top - 12, 35, 0.9);
    ctx.fillRect(-18, top - 18, 0.9, 6);
    ctx.fillStyle = A.archDD;
    ctx.beginPath();
    ctx.moveTo(-33, top - 24);
    ctx.lineTo(4, top - 24);
    ctx.lineTo(7.5, top - 21);
    ctx.lineTo(4, top - 17.5);
    ctx.lineTo(-33, top - 17.5);
    ctx.fill();
    ctx.fillStyle = A.arch;
    ctx.fillRect(-33, top - 24.5, 36, 4.5);
    ctx.fillStyle = A.archL;
    ctx.fillRect(-33, top - 24.5, 36, 1.4);
    ctx.fillStyle = A.archD;
    for (const bx of [-21, -8]) ctx.fillRect(bx, top - 24.5, 0.9, 7);
    vault(-13, top, 9, Math.PI * 2);
    vault(13, top, 9, Math.PI * 1.55);
    col(c[0], top, 9);
    col(c[1], top, 9);
    col(c[2], top + 16, 9, true);
    // pęknięcia
    ctx.strokeStyle = A.archDD;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(c[1] + 2, top + 6);
    ctx.lineTo(c[1], top + 11);
    ctx.lineTo(c[1] + 2, top + 15);
    ctx.moveTo(-15, top - 18);
    ctx.lineTo(-13, top - 14);
    ctx.stroke();
    moss(-20, top - 25, 9);
    moss(c[2], top + 13, 4.5);
    ivy(-31, top - 18, 22, -1);
    ivy(3, top - 17, 12, 1);
    rubble(30, 8, 4.5);
    rubble(37, 5, 3);
    rubble(-40, 6, 3.5);
    skyDecGrass(-26, 0.5, 10);
    skyDecGrass(1, 0.5, 9);
    skyDecGrass(26, 0.5, 9);
  });
}

// ---------- altana: schodki, kolumny z głowicami (tylne w cieniu), fryz z ząbkami, żebrowana kopuła, latarenka i flaga ----------
function skyDecGazebo(x, y, s, w) {
  const A = SKY3;
  skyDecShadow(x, y, 34 * (s || 1));
  skyDecIn(x, y, s, () => {
    const W = 26,
      top = -34;
    // schodki (2 stopnie)
    for (const [yy, ww, hh] of [
      [-4, W + 8, 4.5],
      [-8, W + 4, 4.5],
    ]) {
      ctx.fillStyle = A.archDD;
      rr(-ww, yy, 2 * ww, hh, 1.5);
      ctx.fill();
      ctx.fillStyle = A.arch;
      rr(-ww, yy - 0.5, 2 * ww, 2.6, 1.3);
      ctx.fill();
      ctx.fillStyle = A.archL;
      ctx.fillRect(-ww + 2, yy - 0.5, ww * 0.8, 1);
    }
    // wnętrze w cieniu
    ctx.fillStyle = "#D6CCEB";
    ctx.fillRect(-W + 3, top + 3, 2 * W - 6, -8 - top - 3);
    ctx.fillStyle = "#C3B7E2"; // cień pod sklepieniem
    ctx.fillRect(-W + 3, top + 3, 2 * W - 6, 5);
    ctx.fillStyle = "#CBC0E6"; // podłoga
    ctx.fillRect(-W + 3, -12, 2 * W - 6, 4);
    // tylne kolumny (ciemniejsze, węższe)
    for (const dx of [-W / 2.2, W / 2.2]) {
      ctx.fillStyle = "#E4DCF2";
      ctx.fillRect(dx - 2, top + 3, 4, -8 - top - 3);
    }
    // przednie kolumny
    for (const dx of [-W + 3, -W / 3, W / 3, W - 3]) {
      ctx.fillStyle = A.archD;
      ctx.fillRect(dx - 3, top + 2, 6, -8 - top - 2);
      ctx.fillStyle = A.arch;
      ctx.fillRect(dx - 3, top + 2, 4, -8 - top - 2);
      ctx.fillStyle = A.archL;
      ctx.fillRect(dx - 2.4, top + 3, 1.2, -8 - top - 5);
      // głowica i baza
      ctx.fillStyle = A.archDD;
      ctx.fillRect(dx - 4, -11, 8, 3);
      ctx.fillRect(dx - 4, top + 2, 8, 2.5);
    }
    // fryz z ząbkami
    ctx.fillStyle = A.archDD;
    rr(-W - 5, top - 3, 2 * W + 10, 6, 1.5);
    ctx.fill();
    ctx.fillStyle = A.arch;
    rr(-W - 5, top - 4, 2 * W + 10, 4, 1.5);
    ctx.fill();
    ctx.fillStyle = A.archD;
    for (let xx = -W - 3; xx < W + 3; xx += 4) ctx.fillRect(xx, top + 0.6, 2, 1.6);
    ctx.fillStyle = A.archL;
    ctx.fillRect(-W - 4, top - 4, 2 * W + 6, 1.2);
    // kopuła
    const R = W + 1,
      dy = top - 4,
      Ry = R * 0.82;
    const domeP = () => {
      ctx.beginPath();
      ctx.ellipse(0, dy, R, Ry, 0, Math.PI, 0);
      ctx.closePath();
    };
    ctx.fillStyle = SKY4.domeDD;
    domeP();
    ctx.fill();
    ctx.save();
    domeP();
    ctx.clip();
    ctx.fillStyle = SKY4.domeD;
    ctx.beginPath();
    ctx.ellipse(-1.5, dy, R - 1.5, Ry - 1, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = SKY4.dome;
    ctx.beginPath();
    ctx.ellipse(-5, dy, R - 7, Ry - 3, 0, Math.PI, 0);
    ctx.fill();
    // żebra
    ctx.strokeStyle = SKY4.domeL;
    ctx.lineWidth = 2;
    for (const k of [-0.66, -0.22, 0.22, 0.66]) {
      ctx.beginPath();
      ctx.ellipse(0, dy, Math.abs(k) * R, Ry, 0, k < 0 ? Math.PI : Math.PI * 1.5, k < 0 ? Math.PI * 1.5 : Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = SKY4.domeDD;
    ctx.lineWidth = 0.8;
    for (const k of [-0.6, -0.16, 0.28, 0.72]) {
      ctx.beginPath();
      ctx.ellipse(0, dy, Math.abs(k) * R, Ry, 0, k < 0 ? Math.PI : Math.PI * 1.5, k < 0 ? Math.PI * 1.5 : Math.PI * 2);
      ctx.stroke();
    }
    // blask
    ctx.fillStyle = "rgba(255,255,255,.7)";
    ell(-R * 0.52, dy - Ry * 0.5, R * 0.14, Ry * 0.07, -0.7);
    ctx.restore();
    // obręcz u dołu kopuły
    ctx.fillStyle = SKY4.domeDD;
    rr(-R - 1, dy - 2, 2 * R + 2, 3, 1.5);
    ctx.fill();
    // latarenka
    const ty = dy - Ry;
    ctx.fillStyle = A.archD;
    ctx.fillRect(-4, ty - 6, 8, 6);
    ctx.fillStyle = A.arch;
    ctx.fillRect(-4, ty - 6, 5, 6);
    ctx.fillStyle = SKY4.domeDD;
    ctx.fillRect(-1, ty - 5, 2, 4);
    ctx.fillStyle = SKY4.domeD;
    ctx.beginPath();
    ctx.ellipse(0, ty - 6, 5.5, 4, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = SKY4.domeL;
    ell(-2, ty - 8, 1.6, 0.8, -0.5);
    skyDecFlag(0, ty - 9, 0.55, w);
  });
}

// ---------- kryształy: kamienna podstawa, 5 kryształów z trzema ściankami, blask i iskierki ----------
function skyDecCrystals(x, y, s) {
  skyDecShadow(x, y, 14 * (s || 1));
  skyDecIn(x, y, s, () => {
    // kryształ: (x podstawy, wysokość, szerokość, przechył)
    const cr = (bx, h, w, lean) => {
      const tx = bx + lean * h,
        ty = -h;
      // lewa jasna ścianka, środkowa, prawa ciemna
      ctx.fillStyle = SKY3.crysD;
      ctx.beginPath();
      ctx.moveTo(bx + w, 0);
      ctx.lineTo(bx + w + lean * h * 0.85, -h * 0.78);
      ctx.lineTo(tx, ty);
      ctx.lineTo(bx + w * 0.2, 0);
      ctx.fill();
      ctx.fillStyle = SKY3.crys;
      ctx.beginPath();
      ctx.moveTo(bx - w, 0);
      ctx.lineTo(bx - w + lean * h * 0.85, -h * 0.78);
      ctx.lineTo(tx, ty);
      ctx.lineTo(bx + w * 0.2, 0);
      ctx.fill();
      ctx.fillStyle = SKY3.crysL;
      ctx.beginPath();
      ctx.moveTo(bx - w + lean * h * 0.85, -h * 0.78);
      ctx.lineTo(tx, ty);
      ctx.lineTo(bx - w * 0.3 + lean * h * 0.5, -h * 0.45);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.8)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(bx - w * 0.55 + lean * h * 0.2, -h * 0.2);
      ctx.lineTo(bx - w * 0.6 + lean * h * 0.55, -h * 0.55);
      ctx.stroke();
    };
    cr(-9, 11, 3.2, -0.25);
    cr(9, 13, 3.4, 0.22);
    cr(-4, 18, 4, -0.08);
    cr(5, 15, 3.6, 0.1);
    cr(0.5, 24, 5, 0.02);
    // kamienie u podstawy
    for (const [sx, sw, sh] of [
      [-12, 7, 4],
      [-4, 8, 3.5],
      [5, 7, 4.2],
      [11, 6, 3.2],
    ]) {
      ctx.fillStyle = SKY4.stoneD;
      rr(sx - sw / 2, -sh, sw, sh + 0.5, 2);
      ctx.fill();
      ctx.fillStyle = SKY4.stone;
      rr(sx - sw / 2, -sh - 0.3, sw * 0.75, sh * 0.7, 1.6);
      ctx.fill();
      ctx.fillStyle = SKY4.stoneL;
      ctx.fillRect(sx - sw / 2 + 1, -sh, sw * 0.3, 0.9);
    }
    // iskierki
    ctx.fillStyle = "#FFFFFF";
    for (const [a, b, r0] of [
      [-13, -18, 1.6],
      [12, -24, 1.3],
      [3, -29, 1.1],
    ]) {
      ctx.beginPath();
      ctx.moveTo(a, b - r0 * 2);
      ctx.lineTo(a + r0 * 0.5, b);
      ctx.lineTo(a, b + r0 * 2);
      ctx.lineTo(a - r0 * 0.5, b);
      ctx.closePath();
      ctx.moveTo(a - r0 * 2, b);
      ctx.lineTo(a, b + r0 * 0.5);
      ctx.lineTo(a + r0 * 2, b);
      ctx.lineTo(a, b - r0 * 0.5);
      ctx.fill();
    }
    skyDecGrass(-14, 0.5, 6);
    skyDecGrass(14, 0.5, 6);
  });
}

// ---------- balon: czasza z 8 klinami lawenda/krem z cieniem, falbanka, liny, pleciony kosz z obręczą i workami z piaskiem ----------
function skyDecBalloon(x, y, s) {
  skyDecIn(x, y, s, () => {
    const R = 23,
      cy = -R; // y = 0 – dolny brzeg czaszy
    // liny
    ctx.strokeStyle = SKY4.basketDD;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    for (const [a, b] of [
      [-9, -6],
      [-3, -2],
      [3, 2],
      [9, 6],
    ]) {
      ctx.moveTo(a, 1);
      ctx.lineTo(b, 13);
    }
    ctx.stroke();
    // kosz: plecionka i obręcz
    ctx.fillStyle = SKY4.basketD;
    rr(-7.5, 12, 15, 10, 2.2);
    ctx.fill();
    ctx.fillStyle = SKY4.basket;
    rr(-7.5, 12, 11.5, 10, 2.2);
    ctx.fill();
    ctx.strokeStyle = SKY4.basketD;
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    for (let xx = -5; xx <= 5; xx += 2.5) {
      ctx.moveTo(xx, 14.5);
      ctx.lineTo(xx, 21);
    }
    for (let yy = 16; yy <= 20; yy += 2) {
      ctx.moveTo(-7, yy);
      ctx.lineTo(7, yy);
    }
    ctx.stroke();
    ctx.fillStyle = SKY4.basketDD;
    rr(-8.5, 11.5, 17, 3.2, 1.5);
    ctx.fill();
    ctx.fillStyle = SKY4.basketL;
    rr(-8.5, 11.2, 14, 1.6, 0.8);
    ctx.fill();
    // worki z piaskiem
    for (const sx of [-8.6, 8.6]) {
      ctx.fillStyle = "#D8C6A2";
      ell(sx, 17.5, 2, 2.6);
      ctx.fillStyle = "#BFAA82";
      ell(sx + 0.5, 18.2, 1.3, 1.8);
      ctx.fillStyle = SKY4.basketDD;
      ctx.fillRect(sx - 1, 14.4, 2, 0.8);
    }
    // czasza
    const env = () => {
      ctx.beginPath();
      ctx.moveTo(-8, 0);
      ctx.bezierCurveTo(-R * 1.18, cy + R * 0.32, -R, cy - R, 0, cy - R);
      ctx.bezierCurveTo(R, cy - R, R * 1.18, cy + R * 0.32, 8, 0);
      ctx.closePath();
    };
    ctx.fillStyle = SKY4.domeD;
    env();
    ctx.fill();
    ctx.save();
    env();
    ctx.clip();
    // kliny – na przemian lawenda i krem, węższe przy brzegach (wrażenie kuli)
    const n = 8;
    for (let i = 0; i < n; i++) {
      const u0 = -1 + (2 * i) / n,
        u1 = -1 + (2 * (i + 1)) / n,
        x0 = Math.sin((u0 * Math.PI) / 2) * R * 1.12,
        x1 = Math.sin((u1 * Math.PI) / 2) * R * 1.12;
      ctx.fillStyle = i % 2 ? SKY4.lup : SKY4.dome;
      ctx.beginPath();
      ctx.moveTo(0, cy - R - 2);
      ctx.bezierCurveTo(x0 * 1.05, cy - R * 0.9, x0 * 1.1, cy + R * 0.2, x0 * 0.35, 2);
      ctx.lineTo(x1 * 0.35, 2);
      ctx.bezierCurveTo(x1 * 1.1, cy + R * 0.2, x1 * 1.05, cy - R * 0.9, 0, cy - R - 2);
      ctx.fill();
    }
    // cień z prawej i od dołu, blask z lewej
    ctx.fillStyle = "rgba(80,60,150,.2)";
    ell(R * 0.85, cy + 2, R * 0.55, R * 1.4);
    ctx.fillStyle = "rgba(80,60,150,.14)";
    ell(0, 3, R * 1.2, R * 0.35);
    ctx.fillStyle = "rgba(255,255,255,.5)";
    ell(-R * 0.5, cy - R * 0.4, R * 0.14, R * 0.3, 0.45);
    ctx.fillStyle = "rgba(255,255,255,.35)";
    ell(-R * 0.62, cy + R * 0.05, R * 0.07, R * 0.12, 0.2);
    ctx.restore();
    // falbanka u dołu czaszy
    ctx.fillStyle = SKY4.lupD;
    rr(-9, -3, 18, 3.5, 1.5);
    ctx.fill();
    ctx.fillStyle = SKY4.dome;
    for (let xx = -7.5; xx <= 7.5; xx += 3) circ(xx, 0.8, 1.5);
    ctx.fillStyle = SKY4.yel;
    ctx.fillRect(-9, -3, 18, 1);
  });
}

// ---------- ozdoby i kształty z edytora (td/edytor.html) – pole sky.deco mapy ----------
// Każdy element: t – rodzaj, x, y – punkt na mapie, s – skala, r – obrót (stopnie), m – lustro, L – warstwa (0 za drogą, 1 przed drogą).
// Ozdoby: t = bush, sakura, lupin, daisies, pinwheel, flag, ruin0, ruin1, gazebo, crystals, balloon; v – wariant.
// Kształty: ell (rx, ry), rect (w, h, rad), poly (p – punkty względem x, y), line (p, w – grubość); c – kolor, a – krycie.
const SKY_DECO = {
  bush: (v) => skyDecBush(0, 0, 1, v),
  sakura: (v) => skyDecSakura(0, 0, 1, v),
  lupin: (v) => skyDecLupin(0, 0, 1, v),
  daisies: (v) => skyDecDaisies(0, 0, 1, v),
  pinwheel: (v) => skyDecPinwheel(0, 0, 1, (v || 0) * 0.4),
  flag: (v) => skyDecFlag(0, 0, 1, (v || 0) * 0.25),
  ruin0: () => skyDecRuin(0, 0, 1, 0),
  ruin1: () => skyDecRuin(0, 0, 1, 1),
  gazebo: (v) => skyDecGazebo(0, 0, 1, (v || 0) * 0.25),
  crystals: () => skyDecCrystals(0, 0, 1),
  balloon: () => skyDecBalloon(0, 0, 1),
  // kępa trawy (krok 3C, scena F): dwie warstwy źdźbeł, v – lustrzane przesunięcie
  grass: (v) => {
    const d = v ? -1 : 1;
    skyDecGrass(-3 * d, 0, 12, SKY4.leafD);
    skyDecGrass(3 * d, 0.5, 9, SKY4.leaf);
  },
};
// Skala bazowa ozdób na mapie (s = 1 w sky.deco) – zmierzona na referencji mapa_wzor.webp w stosunku do szerokości drogi
// (droga w referencji ok. 48 px, u nas 30 px → ×0,6), żeby proporcje ozdób do drogi i kręgów były jak na wzorze.
const SKY_DECO_K = {
  bush: 1,
  sakura: 1.35,
  lupin: 1.45,
  daisies: 1.1,
  pinwheel: 1.5,
  flag: 1.3,
  ruin0: 1.2,
  ruin1: 1.4,
  gazebo: 1.25,
  crystals: 1.25,
  balloon: 1.8,
};
// ścieżka kształtu w układzie lokalnym (bez wypełniania)
function skyShapePath(it) {
  ctx.beginPath();
  if (it.t === "ell") ctx.ellipse(0, 0, Math.max(0.5, it.rx), Math.max(0.5, it.ry), 0, 0, Math.PI * 2);
  else if (it.t === "rect") {
    const w = it.w,
      h = it.h,
      o = Math.max(0, Math.min(it.rad || 0, w / 2, h / 2));
    ctx.moveTo(-w / 2 + o, -h / 2);
    ctx.arcTo(w / 2, -h / 2, w / 2, h / 2, o);
    ctx.arcTo(w / 2, h / 2, -w / 2, h / 2, o);
    ctx.arcTo(-w / 2, h / 2, -w / 2, -h / 2, o);
    ctx.arcTo(-w / 2, -h / 2, w / 2, -h / 2, o);
    ctx.closePath();
  } else if (it.p && it.p.length) {
    ctx.moveTo(it.p[0][0], it.p[0][1]);
    for (let i = 1; i < it.p.length; i++) ctx.lineTo(it.p[i][0], it.p[i][1]);
    if (it.t === "poly") ctx.closePath();
  }
}
function skyDecoItem(it) {
  ctx.save();
  ctx.translate(it.x, it.y);
  if (it.r) ctx.rotate((it.r * Math.PI) / 180);
  const s = (it.s || 1) * (SKY_DECO_K[it.t] || 1);
  ctx.scale(it.m ? -s : s, s);
  const f = SKY_DECO[it.t];
  if (f) f(it.v || 0);
  else {
    ctx.globalAlpha *= it.a == null ? 1 : it.a;
    skyShapePath(it);
    if (it.t === "line") {
      ctx.strokeStyle = it.c;
      ctx.lineWidth = it.w || 3;
      ctx.lineCap = ctx.lineJoin = "round";
      ctx.stroke();
    } else {
      ctx.fillStyle = it.c;
      ctx.fill();
    }
  }
  ctx.restore();
}
function skyDecoLayer(L) {
  const d = TD.L.sky && TD.L.sky.deco;
  if (d) for (const it of d) if (!it.dyn && (it.L || 0) === L) skyDecoItem(it);
}
// ozdoby z polem dyn: 1 – rysowane co klatkę (tdSkyDyn w 28d): wolne kołysanie i unoszenie się, przy CALM stoją
function skyDecoDyn() {
  const d = TD.L.sky && TD.L.sky.deco;
  if (!d) return;
  const t = CALM ? 0 : T;
  for (const it of d)
    if (it.dyn) {
      const ph = it.x * 0.01;
      if (it.t === "pinwheel") skyDecoItem(Object.assign({}, it, { v: (it.v || 0) + 6 * t })); // kręci się z wiatrem
      else if (it.t === "flag") skyDecoItem(Object.assign({}, it, { v: (it.v || 0) + 14 * t })); // powiewa
      else skyDecoItem(Object.assign({}, it, { y: it.y + 2.5 * Math.sin(0.9 * t + ph), r: (it.r || 0) + 2.5 * Math.sin(0.6 * t + ph) })); // balon
    }
}
