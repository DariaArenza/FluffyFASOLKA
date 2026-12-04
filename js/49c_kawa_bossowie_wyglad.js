// 49c_kawa_bossowie_wyglad.js — Kraina kawy: rysunki bossów (kwBossDraw) – Mechaniczny Młynek, Cupcake Golem, Golem Latte,
// Wielki Ekspres i Król Cappuccino – oraz strumienie espresso (kwJets). Im dalsza faza, tym więcej pary i czerwieńszy blask oczu.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
function kwBossDraw() {
  const B = KW.boss;
  if (!B) return;
  const sc = B.dead ? Math.max(0, 1 - B.dt / 1.3) : 1;
  if (sc <= 0) return;
  (ctx.save(), ctx.translate(B.x, B.y));
  B.dead && !CALM && ctx.translate(3 * Math.sin(B.dt * 60), 0);
  ctx.scale(sc * (1 + (B.hit > 0 ? 0.04 : 0)), sc * (1 + (B.hit > 0 ? 0.04 : 0)));
  // cień-poświata pod bossem
  ((ctx.fillStyle = `rgba(${B.ph > 1 ? "255,120,120" : "255,214,150"},${0.12 + 0.06 * B.ph})`), ell(0, 6, B.hw * 1.5, B.hh * 1.3));
  const F = KW_BDRAW[B.k];
  F && F(B, CALM ? 0 : T);
  ctx.restore();
}
// oczy bossa: większe, w ostatniej fazie czerwonawe
function kwBossEyes(x, y, s, B) {
  kwEyes(x, y, s, 1, 13);
  B.ph > 1 && ((ctx.fillStyle = "rgba(255,90,90,.35)"), ell(x - 5.2 * s, y, 4 * s, 3 * s), ell(x + 5.2 * s, y, 4 * s, 3 * s));
}
function kwPuff(x, y, s, t, a) {
  ctx.fillStyle = `rgba(255,248,240,${a || 0.7})`;
  const k = (t * 0.8) % 1;
  (circ(x, y - 10 * k * s, (5 + 5 * k) * s), circ(x + 6 * s, y - 4 * s - 12 * k * s, (4 + 4 * k) * s), circ(x - 5 * s, y - 6 * s - 14 * k * s, (3 + 4 * k) * s));
}
// drewniane nóżki-łapki golema
function kwLegs(x, y, s, c, cD, t) {
  for (const d of [-1, 1]) {
    const st = 2 * Math.sin(t * 3 + d);
    ((ctx.fillStyle = cD), rr(x + d * 22 * s - 7 * s, y, 14 * s, (14 + st) * s, 4 * s), ctx.fill());
    ((ctx.fillStyle = c), rr(x + d * 22 * s - 10 * s, y + (11 + st) * s, 20 * s, 8 * s, 4 * s), ctx.fill());
  }
}
function kwArm(x, y, d, s, c, cD, a) {
  (ctx.save(), ctx.translate(x, y), ctx.scale(d, 1), ctx.rotate(a));
  ((ctx.fillStyle = cD), rr(0, -6 * s, 22 * s, 12 * s, 6 * s), ctx.fill());
  ((ctx.fillStyle = c), circ(26 * s, 0, 10 * s), (ctx.fillStyle = "rgba(255,255,255,.2)"), circ(23 * s, -3 * s, 4 * s));
  ctx.restore();
}
const KW_BDRAW = {
  mlynek(B, t) {
    const w = "#A8704C",
      wD = "#80512F",
      wL = "#C99067";
    kwLegs(0, 34, 1.2, w, wD, t);
    kwArm(-46, 6, -1, 1, wL, wD, 0.3 + 0.2 * Math.sin(t * 2));
    kwArm(46, 6, 1, 1, wL, wD, 0.3 + 0.2 * Math.sin(t * 2 + 2));
    // skrzynka
    ((ctx.fillStyle = wD), rr(-46, -30, 92, 66, 10), ctx.fill());
    ((ctx.fillStyle = w), rr(-46, -30, 76, 66, 10), ctx.fill());
    ((ctx.fillStyle = wL), rr(-46, -30, 92, 8, 4), ctx.fill());
    // listwy i szufladka z ziarnem
    ((ctx.fillStyle = wD), rr(-36, 12, 72, 3, 1.5), ctx.fill());
    ((ctx.fillStyle = "#D7A77A"), rr(-18, 16, 36, 15, 4), ctx.fill());
    kwBean(0, 23.5, 0.42, 1.57, "#7A4A30", "#4E2C20", 0);
    ((ctx.fillStyle = "#6B3F2C"), circ(0, 30, 2));
    // maska z oczami
    kwBossEyes(0, -8, 1.5, B);
    // śrubki
    ((ctx.fillStyle = "#E3C08A"), circ(-38, -20, 2.4), circ(38, -20, 2.4), circ(-38, 28, 2.4), circ(38, 28, 2.4));
    // miseczka z ziarnami
    ((ctx.fillStyle = "#8E6450"), ctx.beginPath(), ctx.ellipse(0, -31, 32, 16, 0, 0, Math.PI), ctx.fill());
    ((ctx.fillStyle = "#6E4A3A"), ell(0, -31, 32, 6));
    for (let i = 0; i < 9; i++) kwBean(-24 + 6 * i, -34 + 2 * Math.sin(i * 2), 0.42, i, "#7A4A30", "#4E2C20", 0);
    // trzon i kręcąca się korba (szybciej w złości)
    ((ctx.fillStyle = "#6B4E40"), rr(-3, -58, 6, 22, 2), ctx.fill());
    const a = t * (2 + 2 * B.ph);
    ((ctx.strokeStyle = "#6B4E40"), (ctx.lineWidth = 4), (ctx.lineCap = "round"), ctx.beginPath(), ctx.moveTo(0, -56), ctx.lineTo(Math.cos(a) * 30, -56 + Math.sin(a) * 7), ctx.stroke());
    ((ctx.fillStyle = "#C48C62"), circ(Math.cos(a) * 30, -60 + Math.sin(a) * 7, 6), (ctx.fillStyle = "#E3B080"), circ(Math.cos(a) * 30 - 2, -62 + Math.sin(a) * 7, 2.4));
    B.ph > 0 && (kwPuff(-50, -26, 1, t), kwPuff(50, -26, 1, t + 0.5));
  },
  cupcake(B, t) {
    const P2 = KW_PAL.roz;
    kwLegs(0, 34, 1.25, "#7A4A30", "#5A3324", t);
    kwArm(-50, 12, -1, 1.1, "#8C5638", "#6A3C27", 0.2 + 0.25 * Math.sin(t * 2.2));
    kwArm(50, 12, 1, 1.1, "#8C5638", "#6A3C27", 0.2 + 0.25 * Math.sin(t * 2.2 + 2));
    // papilotka
    ((ctx.fillStyle = P2.bD), ctx.beginPath(), ctx.moveTo(-46, -6), ctx.lineTo(46, -6), ctx.lineTo(36, 40), ctx.lineTo(-36, 40), ctx.closePath(), ctx.fill());
    ctx.fillStyle = P2.b;
    for (let i = 0; i < 7; i++) (ctx.beginPath(), ctx.moveTo(-46 + 13.4 * i, -6), ctx.lineTo(-40 + 13.4 * i, -6), ctx.lineTo(-31 + 10.4 * i, 40), ctx.lineTo(-36 + 10.4 * i, 40), ctx.closePath(), ctx.fill());
    kwBossEyes(0, 14, 1.5, B);
    // krem
    ((ctx.fillStyle = P2.cD), ell(0, -8, 54, 15));
    ((ctx.fillStyle = P2.c), ell(0, -12, 52, 14), ell(-2, -26, 40, 13), ell(0, -38, 26, 10));
    for (const [dx, h] of [[-40, 10], [-22, 14], [18, 12], [38, 9]]) (rr(dx - 4, -6, 8, h, 4), ctx.fill(), circ(dx, -6 + h, 4.4));
    ((ctx.fillStyle = "rgba(255,255,255,.6)"), ell(-18, -16, 14, 3), ell(-10, -30, 9, 2.4));
    // posypka i jagody
    const sc = ["#8FD9F0", "#FFD45E", "#9D7EE2", "#FFFFFF"];
    for (let i = 0; i < 14; i++) ((ctx.fillStyle = sc[i % 4]), ctx.save(), ctx.translate(-36 + 5.4 * i, -18 - 10 * Math.sin(i * 1.7) - (i % 3) * 5), ctx.rotate(i), rr(-2.4, -0.9, 4.8, 1.8, 0.9), ctx.fill(), ctx.restore());
    for (const [dx, dy] of [[-12, -46], [4, -50], [16, -44]]) ((ctx.fillStyle = "#5767D6"), circ(dx, dy, 6), (ctx.fillStyle = "#3E4CB0"), circ(dx + 1, dy + 1, 2), (ctx.fillStyle = "rgba(255,255,255,.5)"), circ(dx - 2, dy - 2, 1.6));
    ((ctx.fillStyle = KWC.cherry), circ(-2, -58, 8), (ctx.fillStyle = "rgba(255,255,255,.55)"), circ(-5, -61, 2.4));
    ((ctx.strokeStyle = KWC.leafD), (ctx.lineWidth = 2), ctx.beginPath(), ctx.moveTo(-2, -65), ctx.quadraticCurveTo(2, -72, 8, -74), ctx.stroke());
    B.ph > 1 && (kwPuff(-46, -18, 0.9, t), kwPuff(46, -18, 0.9, t + 0.5));
  },
  latte(B, t) {
    // filiżankowy golem z rękami z ziaren
    for (const d of [-1, 1]) {
      (ctx.save(), ctx.translate(d * 54, 4), ctx.rotate(d * (0.3 + 0.2 * Math.sin(t * 2 + d))));
      for (let i = 0; i < 3; i++) kwBean(d * 8 * i, 10 * i, 0.9 - 0.06 * i, 0.6 * d, "#8C5638", "#6A3C27");
      ctx.restore();
    }
    ((ctx.fillStyle = "#E3CEC2"), ell(0, 40, 62, 11), (ctx.fillStyle = "#FFF6EE"), ell(0, 37, 58, 9.5));
    ((ctx.fillStyle = "#F0DDD2"), ctx.beginPath(), ctx.moveTo(-52, -20), ctx.lineTo(52, -20), ctx.quadraticCurveTo(50, 36, 0, 36), ctx.quadraticCurveTo(-50, 36, -52, -20), ctx.fill());
    ((ctx.fillStyle = "#FFFAF5"), ctx.beginPath(), ctx.moveTo(-52, -20), ctx.lineTo(10, -20), ctx.quadraticCurveTo(8, 34, -4, 35), ctx.quadraticCurveTo(-50, 34, -52, -20), ctx.fill());
    ((ctx.fillStyle = KW_PAL.zlo.b), rr(-51, -2, 102, 7, 3), ctx.fill());
    ((ctx.strokeStyle = "#F0DDD2"), (ctx.lineWidth = 9), ctx.beginPath(), ctx.arc(56, 2, 15, -1.3, 1.5), ctx.stroke());
    ((ctx.fillStyle = "#A8693F"), ell(0, -20, 52, 11));
    // latte art – liść
    ((ctx.fillStyle = "#F7E7D4"), ctx.beginPath(), ctx.ellipse(0, -20, 26, 7, 0, 0, 6.283), ctx.fill());
    ((ctx.strokeStyle = "#A8693F"), (ctx.lineWidth = 1.6), ctx.beginPath(), ctx.moveTo(-22, -20), ctx.lineTo(22, -20));
    for (let i = -3; i <= 3; i++) (ctx.moveTo(i * 6, -20), ctx.lineTo(i * 6 + 4, -25), ctx.moveTo(i * 6, -20), ctx.lineTo(i * 6 + 4, -15));
    ctx.stroke();
    kwBossEyes(0, 14, 1.55, B);
    // para nad kubkiem
    for (const dx of [-24, 0, 24]) kwSteam(dx, -30, 1.6);
    B.ph > 0 && (kwPuff(-44, -34, 1, t), kwPuff(44, -34, 1, t + 0.4));
  },
  ekspres(B, t) {
    const m = "#B07A5A",
      mD = "#8A5A40",
      mL = "#CE9A76",
      steel = "#C9C2DE";
    // rury po bokach
    ((ctx.strokeStyle = "#B9886A"), (ctx.lineWidth = 7), ctx.beginPath(), ctx.moveTo(-50, -30), ctx.lineTo(-62, -30), ctx.lineTo(-62, 20), ctx.moveTo(50, -30), ctx.lineTo(62, -30), ctx.lineTo(62, 20), ctx.stroke());
    ((ctx.fillStyle = "#E3C08A"), circ(-62, -30, 5), circ(62, -30, 5));
    // korpus
    ((ctx.fillStyle = mD), rr(-50, -54, 100, 90, 14), ctx.fill());
    ((ctx.fillStyle = m), rr(-50, -54, 82, 90, 14), ctx.fill());
    ((ctx.fillStyle = "#FFF1DE"), rr(-54, -60, 108, 14, 7), ctx.fill());
    for (const dx of [-38, -16, 8, 30]) (rr(dx, -48, 7, 6 + 6 * Math.abs(Math.sin(dx)), 3.5), ctx.fill());
    // manometr
    ((ctx.fillStyle = "#F7EEE2"), circ(-24, -26, 13), (ctx.fillStyle = "#E3C08A"), circ(-24, -26, 3));
    const na = -2.4 + 1.2 * B.ph + 0.3 * Math.sin(t * 3);
    ((ctx.strokeStyle = "#B03A4A"), (ctx.lineWidth = 2), ctx.beginPath(), ctx.moveTo(-24, -26), ctx.lineTo(-24 + Math.cos(na) * 10, -26 + Math.sin(na) * 10), ctx.stroke());
    // okienko z oczami
    ((ctx.fillStyle = mL), rr(-4, -38, 44, 26, 8), ctx.fill());
    kwBossEyes(18, -25, 1.25, B);
    // kolba i dzióbki
    ((ctx.fillStyle = steel), rr(-26, 2, 52, 10, 4), ctx.fill());
    ((ctx.fillStyle = "#4E3E52"), rr(24, 4, 26, 6, 3), ctx.fill());
    ((ctx.fillStyle = "#8F88B4"), rr(-10, 12, 6, 8, 2), ctx.fill(), rr(4, 12, 6, 8, 2), ctx.fill());
    // kapiąca kawa i filiżanka
    const dr = CALM ? 0.5 : (t * 2) % 1;
    ((ctx.fillStyle = "#7A4A30"), rr(-8, 20, 3, 6 + 6 * dr, 1.5), ctx.fill(), rr(6, 20, 3, 6 + 6 * ((dr + 0.5) % 1), 1.5), ctx.fill());
    ((ctx.fillStyle = "#FFF6EE"), ctx.beginPath(), ctx.moveTo(-14, 26), ctx.lineTo(14, 26), ctx.quadraticCurveTo(13, 40, 0, 40), ctx.quadraticCurveTo(-13, 40, -14, 26), ctx.fill());
    ((ctx.fillStyle = "#A8693F"), ell(0, 26, 13, 3));
    ((ctx.fillStyle = mD), rr(-34, 38, 68, 6, 3), ctx.fill());
    kwPuff(-58, -44, 1, t);
    B.ph > 0 && kwPuff(58, -44, 1, t + 0.5);
  },
  krol(B, t) {
    const P2 = KW_PAL.fio;
    // skrzydła
    for (const d of [-1, 1]) {
      (ctx.save(), ctx.scale(d, 1), ctx.rotate(-0.1 + 0.12 * Math.sin(t * 4)));
      ((ctx.fillStyle = P2.bD), ctx.beginPath(), ctx.moveTo(40, -10), ctx.quadraticCurveTo(70, -50, 100, -36), ctx.quadraticCurveTo(92, -20, 96, -6), ctx.quadraticCurveTo(84, -12, 80, 4), ctx.quadraticCurveTo(68, -6, 60, 12), ctx.quadraticCurveTo(54, 0, 40, 8), ctx.closePath(), ctx.fill());
      ((ctx.fillStyle = P2.b), ctx.beginPath(), ctx.moveTo(40, -10), ctx.quadraticCurveTo(70, -50, 98, -36), ctx.quadraticCurveTo(76, -30, 62, -8), ctx.closePath(), ctx.fill());
      ctx.restore();
    }
    // filiżanka
    ((ctx.fillStyle = "#E3CEC2"), ell(0, 42, 56, 10), (ctx.fillStyle = "#FFF6EE"), ell(0, 39, 52, 8.5));
    ((ctx.fillStyle = "#EADCF4"), ctx.beginPath(), ctx.moveTo(-46, -12), ctx.lineTo(46, -12), ctx.quadraticCurveTo(44, 38, 0, 38), ctx.quadraticCurveTo(-44, 38, -46, -12), ctx.fill());
    ((ctx.fillStyle = "#FBF6FF"), ctx.beginPath(), ctx.moveTo(-46, -12), ctx.lineTo(6, -12), ctx.quadraticCurveTo(4, 36, -4, 37), ctx.quadraticCurveTo(-44, 36, -46, -12), ctx.fill());
    ((ctx.fillStyle = P2.b), rr(-45, 6, 90, 6, 3), ctx.fill());
    ((ctx.fillStyle = "#FFD45E"), circ(-30, 9, 2.4), circ(0, 9, 2.4), circ(30, 9, 2.4));
    kwBossEyes(0, 22, 1.35, B);
    // kopuła pianki z kakaowym sercem
    ((ctx.fillStyle = "#F6EEE4"), ctx.beginPath(), ctx.ellipse(0, -12, 48, 22, 0, Math.PI, 0), ctx.fill(), ell(0, -12, 48, 7));
    ((ctx.fillStyle = "#FFFFFF"), circ(-24, -20, 9), circ(18, -24, 11), circ(-4, -28, 10));
    ((ctx.fillStyle = "#B9774E"), ctx.beginPath(), ctx.moveTo(0, -12), ctx.bezierCurveTo(-11, -18, -6, -28, 0, -22), ctx.bezierCurveTo(6, -28, 11, -18, 0, -12), ctx.fill());
    // korona
    ((ctx.fillStyle = "#E3A52C"), ctx.beginPath(), ctx.moveTo(-22, -34), ctx.lineTo(-22, -52), ctx.lineTo(-11, -42), ctx.lineTo(0, -58), ctx.lineTo(11, -42), ctx.lineTo(22, -52), ctx.lineTo(22, -34), ctx.closePath(), ctx.fill());
    ((ctx.fillStyle = "#FFD45E"), ctx.beginPath(), ctx.moveTo(-22, -34), ctx.lineTo(-22, -52), ctx.lineTo(-11, -42), ctx.lineTo(0, -58), ctx.lineTo(-2, -34), ctx.closePath(), ctx.fill());
    ((ctx.fillStyle = KWC.cherry), circ(0, -40, 3.4), (ctx.fillStyle = "#8FD9F0"), circ(-14, -38, 2.4), circ(14, -38, 2.4));
    // ucho filiżanki
    ((ctx.strokeStyle = "#EADCF4"), (ctx.lineWidth = 8), ctx.beginPath(), ctx.arc(50, 8, 13, -1.3, 1.5), ctx.stroke());
    B.ph > 0 && (kwPuff(-40, -40, 0.9, t), kwPuff(40, -40, 0.9, t + 0.5));
  },
};
// strumienie espresso Wielkiego Ekspresu: najpierw migające ostrzeżenie, potem słup kawy
function kwJets() {
  for (const j of KW.jets) {
    if (j.warn > 0) {
      const a = CALM ? 0.35 : 0.25 + 0.25 * Math.sin(T * 24);
      ((ctx.fillStyle = `rgba(255,120,120,${a})`), rr(j.x - j.w / 2, j.y0, j.w, VH - j.y0, j.w / 2), ctx.fill());
      ((ctx.fillStyle = "rgba(255,255,255,.8)"), ctx.font = "900 16px Roboto,Arial,sans-serif", (ctx.textAlign = "center"), ctx.fillText("!", j.x, VH - 140));
      continue;
    }
    const g = ctx.createLinearGradient(j.x - j.w / 2, 0, j.x + j.w / 2, 0);
    (g.addColorStop(0, "#6A3C27"), g.addColorStop(0.5, "#A8693F"), g.addColorStop(1, "#6A3C27"));
    ((ctx.fillStyle = g), rr(j.x - j.w / 2, j.y0, j.w, VH - j.y0, j.w / 2), ctx.fill());
    const m = CALM ? 0 : (T * 300) % 40;
    ctx.fillStyle = "rgba(255,230,190,.5)";
    for (let y = j.y0 + m; y < VH; y += 40) (rr(j.x - 3, y, 6, 18, 3), ctx.fill());
    ((ctx.fillStyle = "rgba(255,246,232,.85)"), circ(j.x, VH - 6, j.w * 0.8), circ(j.x - 12, VH - 2, j.w * 0.5), circ(j.x + 12, VH - 2, j.w * 0.5));
  }
}
