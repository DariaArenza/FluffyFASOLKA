// 26g_podwodna_wrak.js — Podwodna twierdza, część 7: mapa „Podwodny Skarb Prozura” (pole wreck w TD_LEVELS):
// wrak w tle, maszt z podartym żaglem i piracką flagą, dziób z galionem i kotwica na dnie (tdWreckBack – rysowane raz, w tdDrawStatic),
// ozdoby z wraku na podestach (tdWreckDeco – beczki, skrzynki, monety, butelki, kotwice, armaty, stery, latarnie; losuje tdGenDeco),
// skrzynie skarbów do otwarcia (tdDrawChest, w tdDynamic) i emblemat mapy (tdWreckEmblem).
// Korzysta z rysunków wraku z platformówki: shipHull, shipLantern (18c), barrelShape, pirateFlag, mouseSkull (23).
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).

// Kolory drewna wraku (ciepłe, ale przygaszone wodą)
const TDW = { wood: "#7A5034", woodL: "#9A6A45", woodD: "#5A3824", plank: "#6A442C", rope: "#C9A57A", sail: "#E9DDC2", sailD: "#C9B996", iron: "#5E6B80", ironL: "#8592A8", gold: "#F7C844", goldL: "#FFE9A0" };

// ---------- wrak w tle ----------
function tdWreckBack() {
  // 1) Daleki wrak: wielki przechylony statek, przyciemniony wodą – widać go między podestami
  ctx.save();
  ctx.translate(184, 352);
  ctx.rotate(-0.1);
  const far = "rgba(14,38,70,.5)",
    far2 = "rgba(14,38,70,.36)";
  ctx.fillStyle = far;
  ctx.beginPath();
  ctx.moveTo(-160, -36);
  ctx.lineTo(150, -52);
  ctx.quadraticCurveTo(178, -30, 166, 6);
  ctx.quadraticCurveTo(120, 58, -110, 52);
  ctx.quadraticCurveTo(-170, 30, -160, -36);
  ctx.fill();
  // nadbudówka rufy i złamane maszty
  rr(-160, -76, 70, 44, 6);
  ctx.fill();
  ctx.fillStyle = far2;
  rr(-60, -250, 8, 210, 3);
  ctx.fill();
  rr(52, -190, 7, 146, 3);
  ctx.fill();
  rr(-98, -200, 84, 6, 3);
  ctx.fill();
  rr(26, -150, 60, 5, 3);
  ctx.fill();
  // podarte żagle
  ctx.beginPath();
  ctx.moveTo(-94, -194);
  ctx.lineTo(-20, -194);
  ctx.lineTo(-26, -120);
  ctx.lineTo(-44, -132);
  ctx.lineTo(-62, -112);
  ctx.lineTo(-80, -128);
  ctx.lineTo(-96, -116);
  ctx.closePath();
  ctx.fill();
  // iluminatory i dziura w burcie
  ctx.fillStyle = "rgba(150,220,240,.26)";
  for (let i = 0; i < 6; i++) circ(-110 + 44 * i, -14 - 2.5 * i, 6);
  ctx.fillStyle = "rgba(8,24,48,.3)";
  ctx.beginPath();
  ctx.moveTo(40, 0);
  ctx.lineTo(74, -16);
  ctx.lineTo(96, 8);
  ctx.lineTo(80, 30);
  ctx.lineTo(52, 26);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 2) Maszt wraku nad górnym podestem: reja, podarty żagiel, bocianie gniazdo i piracka flaga z mysią czaszką
  const mx = 262;
  ctx.save();
  ctx.translate(mx, 112);
  ctx.rotate(0.07);
  ctx.strokeStyle = "rgba(201,165,122,.7)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, -84);
  ctx.lineTo(-44, -2);
  ctx.moveTo(0, -84);
  ctx.lineTo(30, -4);
  ctx.moveTo(0, -40);
  ctx.lineTo(-30, -2);
  ctx.stroke();
  ctx.fillStyle = TDW.woodD;
  rr(-4, -112, 8, 116, 3);
  ctx.fill();
  ctx.fillStyle = TDW.wood;
  rr(-3, -112, 4, 116, 2);
  ctx.fill();
  // reja i żagiel z dziurami
  ctx.fillStyle = TDW.woodD;
  rr(-34, -78, 68, 5, 2.5);
  ctx.fill();
  ctx.fillStyle = TDW.sailD;
  ctx.beginPath();
  ctx.moveTo(-30, -74);
  ctx.lineTo(30, -74);
  ctx.lineTo(27, -36);
  ctx.lineTo(14, -44);
  ctx.lineTo(4, -32);
  ctx.lineTo(-8, -42);
  ctx.lineTo(-20, -34);
  ctx.lineTo(-29, -44);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = TDW.sail;
  ctx.beginPath();
  ctx.moveTo(-28, -74);
  ctx.lineTo(28, -74);
  ctx.lineTo(25, -40);
  ctx.lineTo(13, -47);
  ctx.lineTo(3, -36);
  ctx.lineTo(-9, -46);
  ctx.lineTo(-20, -38);
  ctx.lineTo(-27, -48);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(60,110,150,.55)";
  ell(-12, -60, 4, 3);
  ell(10, -54, 3, 2.2);
  // łata na żaglu
  ctx.fillStyle = "#D9C08E";
  rr(4, -70, 9, 8, 1.5);
  ctx.fill();
  // bocianie gniazdo
  ctx.fillStyle = TDW.woodD;
  rr(-10, -100, 20, 7, 2);
  ctx.fill();
  ctx.fillStyle = TDW.woodL;
  rr(-10, -101, 20, 2.5, 1.2);
  ctx.fill();
  // pąkle i wodorost na maszcie
  ctx.fillStyle = TDC.crustD;
  circ(-3, -20, 2.4);
  circ(3, -10, 2);
  tdFrond(-2, -6, 26, -Math.PI / 2 - 0.25, 3, TDC.kelp, 0.8);
  ctx.restore();
  pirateFlag(mx - 6, -6, 0.5, "#2C3E66");

  // 3) Na dnie: dziób statku z galionem-rybą i wielka kotwica w piasku
  shipHull(232, 612, 1);
  // galion (rybka) na dziobie
  ctx.fillStyle = "#C79A4E";
  ctx.beginPath();
  ctx.ellipse(300, 572, 10, 6, -0.5, 0, 6.283);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(292, 578);
  ctx.lineTo(284, 590);
  ctx.lineTo(296, 584);
  ctx.fill();
  ctx.fillStyle = "#3A2A20";
  circ(305, 569, 1.4);
  shipLantern(222, 604);
  tdAnchor(70, 616, 1.3, -0.5);
}
// Kotwica: (x, y) – dół (łapy), s – skala, a – przechylenie
function tdAnchor(x, y, s, a) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a || 0);
  ctx.scale(s, s);
  ctx.strokeStyle = TDW.iron;
  ctx.lineCap = "round";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, -2);
  ctx.lineTo(0, -24);
  ctx.moveTo(-6, -19);
  ctx.lineTo(6, -19);
  ctx.moveTo(-10, -8);
  ctx.quadraticCurveTo(0, 4, 10, -8);
  ctx.stroke();
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(0, -27, 3.4, 0, 6.283);
  ctx.stroke();
  ctx.strokeStyle = TDW.ironL;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-1, -4);
  ctx.lineTo(-1, -22);
  ctx.stroke();
  // grotki łap
  ctx.fillStyle = TDW.iron;
  for (const d of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(10 * d, -8);
    ctx.lineTo(13 * d, -13);
    ctx.lineTo(6 * d, -10);
    ctx.fill();
  }
  // różowy nalot
  ctx.fillStyle = TDC.crust;
  circ(-2, -14, 1.8);
  circ(5, -6, 1.5);
  ctx.restore();
}

// ---------- ozdoby wraku na podestach ----------
function tdWreckDeco(d) {
  const { x, y, s, c, v } = d;
  switch (d.k) {
    case "barrel": {
      const w = 15 * s;
      barrelShape(x - w / 2, y - 0.9 * w, w, c === 0);
      ctx.fillStyle = TDC.crust;
      circ(x - w / 2 + 2, y - 2, 1.8);
      return;
    }
    case "crate": {
      const w = 15 * s,
        h = 12 * s;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((v - 0.5) * 0.25);
      ctx.fillStyle = TDW.woodD;
      rr(-w / 2, -h, w, h, 2);
      ctx.fill();
      ctx.fillStyle = TDW.woodL;
      rr(-w / 2 + 1.5, -h + 1.5, w - 3, h - 3, 1.5);
      ctx.fill();
      ctx.strokeStyle = TDW.plank;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-w / 2 + 2, -h + 2);
      ctx.lineTo(w / 2 - 2, -2);
      ctx.moveTo(w / 2 - 2, -h + 2);
      ctx.lineTo(-w / 2 + 2, -2);
      ctx.stroke();
      ctx.fillStyle = TDC.crustD;
      circ(w / 2 - 2, -h + 1, 1.6);
      ctx.restore();
      return;
    }
    case "coins":
      ctx.fillStyle = "#C9952E";
      ell(x, y - 1, 9 * s, 3 * s);
      ctx.fillStyle = TDW.gold;
      for (const [dx, dy] of [[-5, -2], [0, -3], [5, -2], [-2.5, -5], [2.5, -5.5], [0, -8]]) circ(x + dx * s, y + dy * s, 2.4 * s);
      ctx.fillStyle = TDW.goldL;
      circ(x - 0.8 * s, y - 8.6 * s, 0.9 * s);
      // klejnot
      ctx.fillStyle = ["#F58DB8", "#7FD6E8", "#B98AF0", "#6CCB7E"][c];
      circ(x + 7 * s, y - 2.5 * s, 2 * s);
      return;
    case "bottle": {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(c % 2 ? -0.35 : 0.2);
      ctx.fillStyle = "rgba(110,200,170,.75)";
      rr(-3.5 * s, -12 * s, 7 * s, 12 * s, 2.5 * s);
      ctx.fill();
      rr(-1.5 * s, -16 * s, 3 * s, 5 * s, 1);
      ctx.fill();
      ctx.fillStyle = "#A9774C";
      rr(-1.6 * s, -18 * s, 3.2 * s, 2.5 * s, 1);
      ctx.fill();
      // list w butelce
      ctx.fillStyle = "#F4E6C4";
      rr(-2 * s, -9 * s, 4 * s, 6 * s, 1);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.6)";
      ctx.fillRect(-2.6 * s, -11 * s, 1, 8 * s);
      ctx.restore();
      return;
    }
    case "anchor":
      return tdAnchor(x, y, 0.85 * s, (v - 0.5) * 0.5);
    case "cannon": {
      const dir = c % 2 ? 1 : -1;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(0.6 * s * dir, 0.6 * s);
      ctx.fillStyle = "#3A3A4A";
      rr(-4, -14, 26, 10, 5);
      ctx.fill();
      ctx.fillStyle = "#555569";
      rr(-2, -13, 22, 3, 1.5);
      ctx.fill();
      ctx.fillStyle = "#8A5A40";
      rr(-10, -8, 20, 8, 2);
      ctx.fill();
      ctx.fillStyle = "#5E3A2A";
      circ(-5, 0, 4);
      circ(5, 0, 4);
      ctx.fillStyle = "#2A2A36";
      for (let i = 0; i < 3; i++) circ(18 + 6 * i, -3, 3);
      ctx.restore();
      return;
    }
    case "wheel": {
      // ster statku do połowy w piasku
      const r = 10 * s;
      ctx.save();
      ctx.beginPath();
      ctx.rect(x - r - 6, y - 2 * r - 6, 2 * r + 12, 2 * r + 4);
      ctx.clip();
      ctx.strokeStyle = TDW.woodD;
      ctx.lineCap = "round";
      ctx.lineWidth = 2.2;
      for (let i = 0; i < 8; i++) {
        const a = v * 3 + (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(x, y - r + 2);
        ctx.lineTo(x + Math.cos(a) * (r + 4), y - r + 2 + Math.sin(a) * (r + 4));
        ctx.stroke();
      }
      ctx.lineWidth = 3;
      ctx.strokeStyle = TDW.wood;
      ctx.beginPath();
      ctx.arc(x, y - r + 2, r, 0, 6.283);
      ctx.stroke();
      ctx.fillStyle = TDW.gold;
      circ(x, y - r + 2, 2.4);
      ctx.restore();
      ctx.fillStyle = TDC.crust;
      ell(x, y, r + 4, 2.6);
      return;
    }
    case "post": {
      // pal z wraku z latarnią okrętową
      ctx.fillStyle = TDW.woodD;
      rr(x - 2.5, y - 28 * s, 5, 28 * s, 2);
      ctx.fill();
      ctx.fillStyle = TDW.woodL;
      rr(x - 2.5, y - 28 * s, 2, 28 * s, 1);
      ctx.fill();
      ctx.fillStyle = TDW.woodD;
      rr(x - 2, y - 27 * s, 12, 3, 1.5);
      ctx.fill();
      ctx.save();
      ctx.translate(x + 8, y - 13 * s);
      ctx.scale(0.55, 0.55);
      shipLantern(0, 0);
      ctx.restore();
      ctx.fillStyle = TDC.crustD;
      circ(x, y - 5, 2.2);
      return;
    }
  }
}

// ---------- skrzynia skarbów (do otwarcia za energię) ----------
function tdDrawChest(x, y, open) {
  const p = 0.5 + 0.5 * Math.sin(3 * T + x),
    w = 30,
    h = 16,
    bx = x - w / 2,
    by = y - 4 - h;
  ctx.fillStyle = "rgba(40,30,60,.3)";
  ell(x, y - 2, 19, 5);
  if (!open) {
    // złota poświata zachęca do otwarcia
    ctx.fillStyle = `rgba(255,214,110,${CALM ? 0.25 : 0.18 + 0.18 * p})`;
    circ(x, by - 2, 24);
  }
  ctx.fillStyle = TDW.woodD;
  rr(bx, by, w, h, 3);
  ctx.fill();
  ctx.fillStyle = TDW.woodL;
  rr(bx + 2, by + 2, w - 4, h - 5, 2);
  ctx.fill();
  if (open) {
    // otwarta: wieko odchylone do tyłu, w środku kilka monet
    ctx.fillStyle = "#3A2418";
    rr(bx + 2, by - 1, w - 4, 5, 2);
    ctx.fill();
    ctx.fillStyle = TDW.gold;
    circ(x - 6, by + 1, 2.4);
    circ(x + 4, by + 1.5, 2.4);
    ctx.fillStyle = TDW.woodD;
    rr(bx, by - 14, w, 11, 5);
    ctx.fill();
    ctx.fillStyle = TDW.wood;
    rr(bx + 2, by - 12, w - 4, 6, 3);
    ctx.fill();
  } else {
    // zamknięta: łukowe wieko z okuciami i kłódką
    ctx.fillStyle = TDW.woodD;
    ctx.beginPath();
    ctx.moveTo(bx, by + 1);
    ctx.quadraticCurveTo(x, by - 16, bx + w, by + 1);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = TDW.wood;
    ctx.beginPath();
    ctx.moveTo(bx + 2, by);
    ctx.quadraticCurveTo(x, by - 13, bx + w - 2, by);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = TDW.gold;
    rr(x - 4, by - 2, 8, 8, 2);
    ctx.fill();
    ctx.fillStyle = TDW.woodD;
    circ(x, by + 1.8, 1.3);
    ctx.fillRect(x - 0.6, by + 2, 1.2, 2.5);
  }
  // złote okucia
  ctx.fillStyle = TDW.gold;
  ctx.fillRect(bx + 4, by, 3, h);
  ctx.fillRect(bx + w - 7, by, 3, h);
  // pąkle i rozgwiazda na skrzyni
  ctx.fillStyle = TDC.crust;
  circ(bx + 2, by + h - 2, 2);
  circ(bx + w - 1, by + h - 4, 1.6);
  if (!open) {
    ctx.fillStyle = "#F58DB8";
    tdStar(bx + w - 3, by + 4, 3.4);
    // iskierki nad skrzynią
    if (!CALM)
      for (let i = 0; i < 3; i++) {
        const q = (0.7 * T + i / 3 + x * 0.01) % 1;
        ctx.fillStyle = `rgba(255,236,160,${Math.sin(Math.PI * q)})`;
        tdStar(x - 10 + 10 * i, by - 8 - 14 * q, 2.2);
      }
    // plakietka z ceną w energii
    if (TD.mode === "build" || TD.mode === "wave") {
      ctx.font = TDF(800, 9);
      ctx.textAlign = "center";
      const t = TD_CHEST + "◆";
      ctx.fillStyle = "rgba(255,253,248,.92)";
      rr(x - 11, y - 2, 22, 12, 6);
      ctx.fill();
      ctx.fillStyle = TD.en >= TD_CHEST ? TDUI.text : TDUI.warn;
      ctx.fillText(t, x, y + 7);
    }
  }
}

// ---------- emblemat mapy na karcie wyboru ----------
function tdWreckEmblem(x, y) {
  ctx.save();
  ctx.translate(x, y + 6);
  ctx.rotate(-0.12);
  ctx.fillStyle = TDW.woodD;
  rr(-1.5, -30, 3, 30, 1);
  ctx.fill();
  ctx.fillStyle = TDW.sail;
  ctx.beginPath();
  ctx.moveTo(-12, -26);
  ctx.lineTo(12, -26);
  ctx.lineTo(10, -10);
  ctx.lineTo(3, -14);
  ctx.lineTo(-4, -9);
  ctx.lineTo(-11, -13);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#2C3E66";
  ctx.beginPath();
  ctx.moveTo(1.5, -30);
  ctx.lineTo(12, -32);
  ctx.lineTo(10, -26);
  ctx.lineTo(1.5, -25);
  ctx.fill();
  ctx.fillStyle = TDW.wood;
  ctx.beginPath();
  ctx.moveTo(-24, 0);
  ctx.lineTo(24, -4);
  ctx.quadraticCurveTo(26, 8, 16, 14);
  ctx.lineTo(-16, 16);
  ctx.quadraticCurveTo(-26, 10, -24, 0);
  ctx.fill();
  ctx.fillStyle = TDW.woodL;
  rr(-22, 0, 44, 3, 1.5);
  ctx.fill();
  ctx.fillStyle = "#2A1E3A";
  for (const dx of [-12, 0, 12]) circ(dx, 7, 2.4);
  ctx.restore();
  // monety w piasku
  ctx.fillStyle = TDW.gold;
  for (const [dx, dy] of [[-18, 20], [-12, 22], [17, 21]]) circ(x + dx, y + dy, 2.6);
}
