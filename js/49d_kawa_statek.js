// 49d_kawa_statek.js — Kraina kawy: statek-filiżanka z myszką w kokpicie (kwShip – myszka to ta sama funkcja drawMouse,
// z czapką i skórką gracza), ziarna gracza ze smugą, pociski stworków (jasne krople z poświatą), rzeczy do zbierania,
// karmelowe krople, cząsteczki, pierścienie i napisy.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
function kwShip() {
  const p = KW.pl,
    t = CALM ? 0 : T,
    blink = p.inv > 0 && !p.sugar ? (CALM ? 0.55 : Math.sin(T * 30) > 0 ? 1 : 0.35) : 1;
  (ctx.save(), ctx.translate(p.x, p.y + (CALM ? 0 : 2 * Math.sin(T * 3))), ctx.rotate(p.tilt * 0.22), (ctx.globalAlpha = blink));
  // płomienie silników: boczne pomarańczowe, środkowy błękitny (dłuższe przy turbo)
  const fl = 1 + (p.turbo > 0 ? 0.5 : 0) + 0.15 * Math.sin(t * 40);
  for (const d of [-1, 1]) kwFlame(d * 25, 12, 0.8 * fl, "#FFB24A", "#FFE6A0");
  kwFlame(0, 22, 1.15 * fl, "#7FC8FF", "#E6F7FF");
  // silniczki po bokach
  for (const d of [-1, 1]) {
    ((ctx.fillStyle = "#8C5638"), rr(d * 25 - 7, -6, 14, 18, 6), ctx.fill());
    ((ctx.fillStyle = "#B47E56"), rr(d * 25 - 7, -6, 7, 18, 4), ctx.fill());
    ((ctx.fillStyle = "#E3B06A"), rr(d * 25 - 8, 8, 16, 4, 2), ctx.fill(), rr(d * 25 - 6, -9, 12, 4, 2), ctx.fill());
    ((ctx.fillStyle = "#FFE8A8"), circ(d * 25, 3, 2.4));
  }
  // kopuła – tło szyby
  ((ctx.fillStyle = "rgba(120,96,170,.55)"), circ(0, -14, 17));
  // myszka w kokpicie
  kwPilot(p);
  // szyba z refleksem
  ((ctx.fillStyle = "rgba(220,235,255,.22)"), circ(0, -14, 17));
  ((ctx.fillStyle = "rgba(255,255,255,.55)"), ctx.beginPath(), ctx.arc(0, -14, 14, 3.5, 4.6), ctx.arc(0, -14, 10.5, 4.6, 3.5, !0), ctx.fill());
  ((ctx.fillStyle = "rgba(255,255,255,.8)"), circ(7, -23, 1.8));
  // kadłub – czarka filiżanki z kremowym rantem i sercem
  ((ctx.fillStyle = "#B4553F"), ctx.beginPath(), ctx.moveTo(-22, -2), ctx.lineTo(22, -2), ctx.quadraticCurveTo(21, 20, 0, 20), ctx.quadraticCurveTo(-21, 20, -22, -2), ctx.fill());
  ((ctx.fillStyle = "#D2704F"), ctx.beginPath(), ctx.moveTo(-22, -2), ctx.lineTo(6, -2), ctx.quadraticCurveTo(5, 18, -2, 19.6), ctx.quadraticCurveTo(-20, 18, -22, -2), ctx.fill());
  ((ctx.fillStyle = "#FFF1DE"), rr(-24, -6, 48, 7, 3.5), ctx.fill());
  ((ctx.fillStyle = "#EBD4B8"), rr(-24, -1.5, 48, 2.5, 1.2), ctx.fill());
  // serce (latte art) w kremowym kółku
  ((ctx.fillStyle = "#FFF1DE"), circ(0, 9, 7));
  ((ctx.fillStyle = "#D2704F"), ctx.beginPath(), ctx.moveTo(0, 13), ctx.bezierCurveTo(-7, 8, -3, 3, 0, 6.4), ctx.bezierCurveTo(3, 3, 7, 8, 0, 13), ctx.fill());
  ctx.restore();
  // tarcza z mleka i blask kostki cukru
  if (p.shield) {
    const a = CALM ? 0.5 : 0.45 + 0.15 * Math.sin(T * 5);
    ((ctx.fillStyle = `rgba(255,250,245,${0.18 * a})`), circ(p.x, p.y - 2, 38));
    ((ctx.strokeStyle = `rgba(255,255,255,${a + 0.2})`), (ctx.lineWidth = 2.4), ctx.beginPath(), ctx.arc(p.x, p.y - 2, 38, 0, 6.283), ctx.stroke());
    ((ctx.fillStyle = "rgba(255,255,255,.6)"), ell(p.x - 18, p.y - 22, 8, 3, -0.7));
  }
  if (p.sugar > 0) {
    const a = CALM ? 0.6 : 0.5 + 0.4 * Math.sin(T * 10);
    ((ctx.fillStyle = `rgba(255,214,240,${0.25 * a})`), circ(p.x, p.y - 2, 42));
    for (let i = 0; i < 6; i++) {
      const an = (CALM ? 0 : T * 3) + (i * 6.283) / 6;
      kwSpark(p.x + Math.cos(an) * 36, p.y - 2 + Math.sin(an) * 36, 5, `rgba(255,255,255,${0.5 + 0.5 * a})`);
    }
  }
}
function kwFlame(x, y, s, c, cL) {
  ((ctx.fillStyle = glA(c, 0.85)), ctx.beginPath(), ctx.moveTo(x - 6 * s, y), ctx.quadraticCurveTo(x, y + 26 * s, x + 6 * s, y), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = cL), ctx.beginPath(), ctx.moveTo(x - 3 * s, y), ctx.quadraticCurveTo(x, y + 14 * s, x + 3 * s, y), ctx.closePath(), ctx.fill());
}
// myszka-pilotka: drawMouse z chwilowo podmienionym stanem P (jak myszka-strażniczka w Podwodnej twierdzy)
function kwPilot(p) {
  // cała płytka kopia P – drawMouse może czytać/zmieniać też inne pola, a po rysowaniu wszystko wraca bez zmian
  const saved = Object.assign({}, P),
    savedWon = won,
    savedMenu = menuOpen;
  Object.assign(P, { x: -12, y: -22, face: p.tilt < -0.15 ? -1 : 1, onG: !0, vx: 0, vy: 0, climb: null, dead: 0, inv: p.inv > 0 && !p.sugar ? 1 : 0, glide: !1, shield: !1, sq: 0, joy: 0, idle: 0 });
  won = "win" === KW.mode;
  menuOpen = !1;
  KW.joy > 0 && !won && (P.joy = 0.45 * ((1.6 * T) % 1));
  KW.fear > 0 && ((P.sq = 0.25), CALM || (P.sq += 0.08 * Math.sin(30 * T)));
  (ctx.save(), ctx.translate(0, -1), ctx.scale(0.82, 0.82));
  try {
    drawMouse();
  } catch (err) {}
  ctx.restore();
  for (const k in P) k in saved || delete P[k];
  Object.assign(P, saved);
  won = savedWon;
  menuOpen = savedMenu;
}
// ziarna gracza ze smugą (gradient smugi jest w układzie ziarna, więc wystarczy jeden na wszystkie)
let KW_BULG = null;
function kwBullets() {
  if (!KW_BULG) {
    KW_BULG = ctx.createLinearGradient(0, 0, 0, 30);
    (KW_BULG.addColorStop(0, "rgba(255,190,90,.75)"), KW_BULG.addColorStop(1, "rgba(255,190,90,0)"));
  }
  for (const b of KW.bul) {
    const a = Math.atan2(b.vy, b.vx) + Math.PI / 2,
      s = b.big ? 0.62 : 0.52;
    (ctx.save(), ctx.translate(b.x, b.y), ctx.rotate(a));
    ((ctx.fillStyle = KW_BULG), ctx.beginPath(), ctx.moveTo(-4.5, 2), ctx.lineTo(4.5, 2), ctx.lineTo(0, 30), ctx.closePath(), ctx.fill());
    b.big && ((ctx.fillStyle = "rgba(255,220,140,.35)"), circ(0, 0, 10));
    ctx.restore();
    kwBean(b.x, b.y, s, a, b.big ? "#A2633C" : "#8C5638", "#5A3020");
  }
}
// pociski stworków: kropla w stronę lotu, jasny środek i poświata
function kwShots() {
  for (const s of KW.shots) {
    const S2 = KW_SHOTS[s.k];
    if ("cup" === s.k) {
      ((ctx.fillStyle = "rgba(200,170,255,.3)"), circ(s.x, s.y, 13));
      (ctx.save(), ctx.translate(s.x, s.y), ctx.scale(0.5, 0.5), KW_DRAW.filizanka({}, KW_PAL.fio, 0), ctx.restore());
      continue;
    }
    const a = Math.atan2(s.vy, s.vx) - Math.PI / 2,
      pul = CALM ? 1 : 1 + 0.12 * Math.sin(T * 12 + s.x);
    ((ctx.fillStyle = `rgba(${S2.glow},.28)`), circ(s.x, s.y, s.r * 2.1 * pul));
    (ctx.save(), ctx.translate(s.x, s.y), ctx.rotate(a));
    ((ctx.fillStyle = `rgba(${S2.glow},1)`), ctx.beginPath(), ctx.arc(0, 0, s.r, 0, Math.PI), ctx.quadraticCurveTo(-s.r * 0.6, -s.r * 1.4, 0, -s.r * 2), ctx.quadraticCurveTo(s.r * 0.6, -s.r * 1.4, s.r, 0), ctx.fill());
    // ciemniejsza obwódka – kropla czytelna także na jasnym niebie
    ((ctx.strokeStyle = S2.rim), (ctx.lineWidth = 1.5), (ctx.globalAlpha = 0.85), ctx.stroke(), (ctx.globalAlpha = 1));
    ((ctx.fillStyle = S2.col), circ(0, 0, s.r * 0.66));
    ((ctx.fillStyle = "rgba(255,255,255,.9)"), circ(-s.r * 0.25, -s.r * 0.25, s.r * 0.25));
    ctx.restore();
  }
}
function kwPicks() {
  for (const c of KW.picks) {
    const bob = CALM ? 0 : 2 * Math.sin(c.t * 5);
    if ("bean" === c.k) {
      ((ctx.fillStyle = "rgba(255,220,150,.3)"), circ(c.x, c.y, 11));
      kwBean(c.x, c.y + bob, 0.55, c.t * 3, "#9A5E3A", "#5A3020");
    } else if ("gold" === c.k) {
      ((ctx.fillStyle = "rgba(255,214,110,.35)"), circ(c.x, c.y, 15));
      kwBean(c.x, c.y + bob, 0.7, c.t * 4, "#F2B33C", "#C98A1E");
      kwSpark(c.x + 9, c.y - 9 + bob, 4, "rgba(255,255,230,.9)");
    } else {
      const g = CALM ? 0.7 : 0.55 + 0.35 * Math.sin(c.t * 6);
      ((ctx.fillStyle = `rgba(255,240,200,${0.3 * g})`), circ(c.x, c.y + bob, 26));
      kwIco(c.b, c.x, c.y + bob, 16);
    }
  }
}
function kwDrops() {
  for (const d of KW.drops) {
    if (d.warn > 0) {
      // kropla zbiera się u góry ekranu
      const u = 1 - d.warn / 0.8;
      ((ctx.fillStyle = `rgba(233,165,76,${0.35 + 0.5 * u})`), ell(d.x, 4, 7 + 5 * u, 4 + 6 * u));
      ((ctx.fillStyle = "rgba(255,120,120,.35)"), rr(d.x - 1.5, 14, 3, 30 * u, 1.5), ctx.fill());
      continue;
    }
    ((ctx.fillStyle = "rgba(233,165,76,.25)"), circ(d.x, d.y, d.r * 1.8));
    ((ctx.fillStyle = KWC.caramelD), ctx.beginPath(), ctx.arc(d.x, d.y, d.r, 0, Math.PI), ctx.quadraticCurveTo(d.x - d.r * 0.6, d.y - d.r * 1.5, d.x, d.y - d.r * 2.2), ctx.quadraticCurveTo(d.x + d.r * 0.6, d.y - d.r * 1.5, d.x + d.r, d.y), ctx.fill());
    ((ctx.fillStyle = KWC.caramel), circ(d.x - 1, d.y - 1, d.r * 0.8));
    ((ctx.fillStyle = "rgba(255,255,255,.6)"), ell(d.x - d.r * 0.35, d.y - d.r * 0.4, d.r * 0.22, d.r * 0.36));
  }
}
function kwFx() {
  for (const f of KW.fx) {
    const u = Math.max(0, f.life / f.max);
    if ("pop" === f.k) {
      ((ctx.strokeStyle = glA(f.c, 0.8 * u)), (ctx.lineWidth = 2.5 * u + 0.5), ctx.beginPath(), ctx.arc(f.x, f.y, f.r * (1.4 - u * 0.6), 0, 6.283), ctx.stroke());
      continue;
    }
    if ("splat" === f.k) {
      kwSplatDraw(f, u);
      continue;
    }
    if ("drop" === f.k) {
      kwDropDraw(f, u);
      continue;
    }
    ctx.globalAlpha = Math.min(1, 1.6 * u);
    "star" === f.k ? kwSpark(f.x, f.y, 2.6 * f.r, f.c) : "steam" === f.k ? ((ctx.fillStyle = glA(f.c, 0.7)), circ(f.x, f.y, f.r * (2.6 - 1.4 * u))) : ((ctx.fillStyle = f.c), circ(f.x, f.y, f.r * (0.4 + 0.6 * u)));
    ctx.globalAlpha = 1;
  }
  for (const r of KW.rings) {
    const u = r.t / r.max;
    ((ctx.strokeStyle = glA(r.c, 0.8 * (1 - u))), (ctx.lineWidth = 4 * (1 - u) + 1), ctx.beginPath(), ctx.arc(r.x, r.y, 10 + r.r * u, 0, 6.283), ctx.stroke());
  }
  (ctx.textAlign = "center"), (ctx.font = "900 13px Roboto,Helvetica,Arial,sans-serif");
  for (const t of KW.txt) {
    const a = Math.min(1, 3 * (1.2 - t.t));
    ((ctx.globalAlpha = a), (ctx.lineWidth = 3.4), (ctx.strokeStyle = "rgba(255,250,244,.92)"), ctx.strokeText(t.s, t.x, t.y), (ctx.fillStyle = t.c), ctx.fillText(t.s, t.x, t.y));
  }
  ctx.globalAlpha = 1;
}
