// 26i_podwodna_gwiazdy.js — Podwodna twierdza, część 9: mutacje Rozgwiazdy (rg + każda wieża, która strzela):
// Korona cierniowa (kc), Kryształowa gwiazdka (kg), Rafowa gwiazda (rf), Pienista gwiazda (pn), Spadająca gwiazda (sg).
// tdTowerGw – rysunki wież (wołane z tdTowerNew w 26f), tdGwShot – ich pociski (wołane z tdDrawShots w 26c).
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
const TD_GW = { kc: 1, kg: 1, rf: 1, pn: 1, sg: 1 };
// Rozgwiazda o n ramionach (r – długość ramienia, w – grubość u nasady 0–1)
function tdStarN(x, y, r, n, w) {
  ctx.beginPath();
  for (let i = 0; i < 2 * n; i++) {
    const a = -1.57 + (i * Math.PI) / n,
      d = i % 2 ? w * r : r;
    ctx.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
  }
  ctx.closePath();
  ctx.fill();
}
// Skała z pąklami pod rozgwiazdami (jak u Rozgwiazdy)
function tdGwRock(x, y) {
  ctx.fillStyle = TDC.rockD;
  ell(x, y - 4, 13, 6);
  ctx.fillStyle = TDC.rock;
  ell(x, y - 6, 12, 5);
  ctx.fillStyle = TDC.crust;
  circ(x - 7, y - 8, 2.2);
  circ(x + 8, y - 7, 1.8);
}
// Buzia rozgwiazdy (w układzie obróconym)
function tdGwFace() {
  ctx.fillStyle = TDC.ink;
  circ(-2.2, -1, 1.1);
  circ(2.2, -1, 1.1);
  ctx.strokeStyle = TDC.ink;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(0, 0.6, 1.8, 0.3, Math.PI - 0.3);
  ctx.stroke();
}
function tdTowerGw(w, x, y, k, lv, anim, charge, t, p) {
  if (k === "kc") {
    // Korona cierniowa: fioletowo-różowa rozgwiazda o wielu ramionach, pokryta kolcami
    tdGwRock(x, y);
    const R = 12 + 0.8 * lv,
      cy = y - 10 - R,
      rot = 0.12 * Math.sin(1.2 * t) + anim * 3;
    if (charge > 0) {
      ctx.fillStyle = `rgba(231,154,214,${0.3 * charge})`;
      circ(x, cy, R + 5 * charge);
    }
    ctx.save();
    ctx.translate(x, cy);
    ctx.rotate(rot);
    // kolce na końcach ramion
    ctx.fillStyle = "#FFD3EC";
    for (let i = 0; i < 11; i++) {
      const a = -1.57 + (i * 2 * Math.PI) / 11;
      tdStar(Math.cos(a) * (R + 1.5), Math.sin(a) * (R + 1.5), 2.6);
    }
    ctx.fillStyle = "#7A2E70";
    tdStarN(0, 1, R + 1, 11, 0.62);
    ctx.fillStyle = "#A8458F";
    tdStarN(0, 0, R, 11, 0.62);
    ctx.fillStyle = "#D370B4";
    circ(0, 0, R * 0.55);
    // kolce na tarczy
    ctx.fillStyle = "#FFD3EC";
    for (let i = 0; i < 7; i++) {
      const a = (i * 2 * Math.PI) / 7;
      circ(Math.cos(a) * R * 0.38, Math.sin(a) * R * 0.38, 1);
    }
    tdGwFace();
    ctx.restore();
  } else if (k === "kg") {
    // Kryształowa gwiazdka: na kryształowym cokole unosi się fasetowana gwiazda, wokół iskierki
    tdPlinth(x, y, "#5E7FB8", "#8FB3E2");
    const R = 10 + 0.7 * lv,
      cy = y - 23 - lv * 0.6 + 2 * Math.sin(1.6 * t),
      rot = 0.4 * t + anim * 4;
    ctx.fillStyle = `rgba(169,230,250,${0.2 + 0.25 * Math.max(charge, 0.5 * p)})`;
    circ(x, cy, R + 7 + 2 * anim);
    ctx.save();
    ctx.translate(x, cy);
    ctx.rotate(rot);
    ctx.fillStyle = TDC.crysD;
    tdStar(0, 1, R + 1);
    ctx.fillStyle = TDC.crys;
    tdStar(0, 0, R);
    // fasety: jaśniejsze połówki ramion
    ctx.fillStyle = TDC.crysL;
    for (let i = 0; i < 5; i++) {
      const a = -1.57 + (i * 2 * Math.PI) / 5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R);
      ctx.lineTo(Math.cos(a + 0.63) * R * 0.45, Math.sin(a + 0.63) * R * 0.45);
      ctx.fill();
    }
    ctx.fillStyle = "#fff";
    circ(0, 0, 1.6);
    ctx.restore();
    // iskierki krążące wokół (nieruchome przy „Mniej ruchu”)
    ctx.fillStyle = "#FFFFFF";
    for (let i = 0; i < 3; i++) {
      const a = (CALM ? 0 : 1.3 * t) + (i * 2 * Math.PI) / 3;
      tdStar(x + Math.cos(a) * (R + 6), cy + Math.sin(a) * (R + 6) * 0.5, 2.2);
    }
  } else if (k === "rf") {
    // Rafowa gwiazda: koralowa rozgwiazda leży na gałęziach korali
    tdGwRock(x, y);
    ctx.strokeStyle = "#E86E9C";
    ctx.lineCap = "round";
    ctx.lineWidth = 3;
    for (const [dx, h, b] of [
      [-8, 14, -5],
      [8, 13, 5],
      [-2, 9, -3],
    ]) {
      ctx.beginPath();
      ctx.moveTo(x + dx, y - 6);
      ctx.quadraticCurveTo(x + dx + b * 0.4, y - 6 - h * 0.6, x + dx + b, y - 6 - h);
      ctx.stroke();
    }
    ctx.lineCap = "butt";
    ctx.fillStyle = "#FFC3DA";
    circ(x - 13, y - 20, 2);
    circ(x + 13, y - 19, 2);
    const R = 11 + 0.8 * lv,
      cy = y - 16 - R,
      rot = 0.15 * Math.sin(1.3 * t) + anim * 2.5;
    if (charge > 0) {
      ctx.fillStyle = `rgba(247,168,201,${0.3 * charge})`;
      circ(x, cy, R + 4 * charge);
    }
    ctx.save();
    ctx.translate(x, cy);
    ctx.rotate(rot);
    ctx.fillStyle = "#C2477A";
    tdStar(0, 1, R + 1);
    ctx.fillStyle = "#F07AA8";
    tdStar(0, 0, R);
    ctx.fillStyle = "#FFB3CF";
    tdStar(0, -0.5, R * 0.55);
    // polipy koralowe na ramionach
    ctx.fillStyle = "#FFF0F6";
    for (let i = 0; i < 5; i++) {
      const a = -1.57 + (i * 2 * Math.PI) / 5;
      circ(Math.cos(a) * R * 0.66, Math.sin(a) * R * 0.66, 1.2);
      circ(Math.cos(a) * R * 0.4, Math.sin(a) * R * 0.4, 0.8);
    }
    tdGwFace();
    ctx.restore();
  } else if (k === "pn") {
    // Pienista gwiazda: bladobłękitna rozgwiazda na poduszce z piany i baniek
    ctx.fillStyle = TDC.rockD;
    ell(x, y - 4, 13, 6);
    ctx.fillStyle = "#DDF3FF";
    for (const [dx, dy, r] of [
      [-8, -8, 5],
      [8, -8, 5],
      [0, -10, 6],
      [-3, -6, 4],
      [4, -5, 4],
    ])
      circ(x + dx, y + dy, r);
    ctx.fillStyle = "#FFFFFF";
    circ(x - 2, y - 12, 2.5);
    const R = 11 + 0.8 * lv,
      cy = y - 12 - R + 1.5 * Math.sin(1.5 * t),
      rot = 0.18 * Math.sin(1.1 * t) + anim * 2.5;
    ctx.fillStyle = `rgba(207,239,255,${0.25 + 0.25 * Math.max(charge, 0.4 * p)})`;
    circ(x, cy, R + 5 + 2 * anim);
    ctx.save();
    ctx.translate(x, cy);
    ctx.rotate(rot);
    ctx.fillStyle = "#6FA9D8";
    tdStar(0, 1, R + 1);
    ctx.fillStyle = "#9CCBF0";
    tdStar(0, 0, R);
    ctx.fillStyle = "#D6EEFF";
    tdStar(0, -0.5, R * 0.55);
    ctx.fillStyle = "#FFFFFF";
    for (let i = 0; i < 5; i++) {
      const a = -1.57 + (i * 2 * Math.PI) / 5;
      circ(Math.cos(a) * R * 0.62, Math.sin(a) * R * 0.62, 1.3);
    }
    tdGwFace();
    ctx.restore();
    // bańki wznoszą się z piany
    ctx.fillStyle = "rgba(230,247,255,.8)";
    for (let i = 0; i < 3; i++) {
      const q = ((CALM ? 0.2 : 0.45) * t + i / 3) % 1;
      circ(x + (i - 1) * 9 + 2 * Math.sin(5 * q + i), y - 10 - 30 * q, 1.4 + q);
    }
  } else if (k === "sg") {
    // Spadająca gwiazda: smukła kamienna wieżyczka-obserwatorium, na szczycie świecąca złota gwiazda
    tdPlinth(x, y);
    const h = 16 + 2.2 * lv,
      top = y - 10 - h;
    ctx.fillStyle = TDC.stoneD;
    rr(x - 5, top, 10, h, 2);
    ctx.fill();
    ctx.fillStyle = TDC.stone;
    rr(x - 5, top, 7, h, 2);
    ctx.fill();
    ctx.fillStyle = TDC.stoneL;
    ctx.fillRect(x - 4, top + 3, 1.6, h - 6);
    // okienko
    ctx.fillStyle = "#FFE7A0";
    rr(x - 2, top + h * 0.45, 4, 5, 2);
    ctx.fill();
    // misa na szczycie
    ctx.fillStyle = TDC.stoneD;
    ell(x, top, 8, 3);
    ctx.fillStyle = TDC.stone;
    ell(x, top - 1, 7, 2.4);
    const R = 8 + 0.5 * lv,
      cy = top - 7 - R * 0.5 + 1.5 * Math.sin(1.4 * t),
      glow = 0.25 + 0.3 * Math.max(charge, 0.5 * p) + 0.3 * anim;
    ctx.fillStyle = `rgba(255,226,140,${glow})`;
    circ(x, cy, R + 7);
    ctx.save();
    ctx.translate(x, cy);
    ctx.rotate(CALM ? 0 : 0.3 * Math.sin(t));
    ctx.fillStyle = "#E6A92E";
    tdStar(0, 1, R + 1);
    ctx.fillStyle = "#FFD45E";
    tdStar(0, 0, R);
    ctx.fillStyle = "#FFF3C4";
    tdStar(0, -0.5, R * 0.5);
    ctx.restore();
    // po strzale: gwiazdy brak przez chwilę – zamiast niej rozbłysk
    if (anim > 0.4) {
      ctx.fillStyle = `rgba(255,246,210,${anim - 0.4})`;
      circ(x, cy, R + 10 * anim);
    }
  }
}
// Pociski mutacji Rozgwiazdy; zwraca true, jeśli pocisk narysowano
function tdGwShot(s) {
  const k = s.k;
  if (k === "kc" || k === "rf" || k === "pn") {
    const c = { kc: ["#A8458F", "#E79AD6", "rgba(231,154,214,.35)"], rf: ["#F07AA8", "#FFC3DA", "rgba(247,168,201,.35)"], pn: ["#9CCBF0", "#F2FAFF", "rgba(230,247,255,.5)"] }[k];
    const back = s.back ? -1 : 1;
    ctx.fillStyle = c[2];
    circ(s.x - s.vx * 6 * back, s.y - s.vy * 6 * back, k === "pn" ? 6 : 5);
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(10 * T);
    ctx.fillStyle = c[0];
    if (k === "kc") tdStarN(0, 0, 7.5, 9, 0.6);
    else tdStar(0, 0, 7);
    ctx.fillStyle = c[1];
    tdStar(0, 0, 4);
    ctx.restore();
    return true;
  }
  if (k === "kg") {
    ctx.fillStyle = "rgba(169,230,250,.45)";
    circ(s.x, s.y, 6);
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(12 * T);
    ctx.fillStyle = TDC.crys;
    tdStar(0, 0, 6);
    ctx.fillStyle = "#FFFFFF";
    tdStar(0, 0, 2.8);
    ctx.restore();
    return true;
  }
  if (k === "sg") {
    // złota gwiazda spada z warkoczem
    const g = ctx.createLinearGradient(s.x, s.y - 46, s.x, s.y);
    g.addColorStop(0, "rgba(255,226,140,0)");
    g.addColorStop(1, "rgba(255,226,140,.75)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(s.x - 4, s.y - 2);
    ctx.lineTo(s.x, s.y - 46);
    ctx.lineTo(s.x + 4, s.y - 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,236,170,.5)";
    circ(s.x, s.y, 9);
    ctx.fillStyle = "#FFD45E";
    tdStar(s.x, s.y, 7);
    ctx.fillStyle = "#FFF6D8";
    tdStar(s.x, s.y, 3.2);
    return true;
  }
  return false;
}
