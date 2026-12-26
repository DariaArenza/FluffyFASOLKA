// 26b_podwodna_wieze_hud.js — Little Bean Defense, część 2: wieże (tdTower – podstawa, poziom, ogłuszenie; rysunki w 28h) i stwory (tdEnemy; rysunki w 28k). Stałe wspólne (TDUI, TDF, TDui, tdTf) są w 26_podwodna_wyglad.js
// Wieża: cień, poświata od altany, rysunek z 28h (SKY_TW), liście, korona i gwiazdki poziomu (28zl), ogłuszenie
function tdTower(w) {
  const { x, y } = w,
    lv = Math.min(3, w.lv), // rysunek: obie drogi 4. poziomu mają ten sam kształt, różni je znak na koronie
    master = tdMaster(w),
    charge = TD.mode === "wave" && w.cd < 0.3 && !w.stun ? 1 - w.cd / 0.3 : 0;
  ctx.fillStyle = "rgba(40,30,90,.25)";
  ell(x, y + 1, 13, 4.5);
  // wzmocnienie z altany: delikatna różowa poświata u podstawy
  if (w.buf && TD.towers && TD.towers.includes(w)) {
    ctx.fillStyle = `rgba(247,170,225,${0.18 + 0.08 * Math.sin(3 * T + x)})`;
    ell(x, y, 17, 7);
  }
  const poz = lv || TW_MAPA; // mały obrazek wieży na 1. poziomie w menu jest bez liści
  if (poz) pozOdznaka(w); // wieniec pod wieżą (28zl)
  ruch(w); // zamach, obrót i powrót (28zn)
  SKY_TW[w.k](x, y, lv, w.anim, charge, w);
  if (poz) pozOdznaka(w, 1); // korona i gwiazdki nad wieżą
  if (master) pozIskierki(w);
  if (w.wel > 0) weOplot(w); // włóczka Kota Kłębusia (30h)
  // ogłuszenie przez Burzowego wieloryba
  if (w.stun > 0) {
    ctx.fillStyle = "rgba(70,60,120,.35)";
    ell(x, y - 14, 13, 16);
    ctx.fillStyle = "#FFE79A";
    for (let i = 0; i < 3; i++) {
      const a = 4 * T + 2.09 * i;
      tdStar(x + 10 * Math.cos(a), y - 34 + 3 * Math.sin(a), 2.6);
    }
    // kółko odliczania: ile jeszcze wieża będzie ogłuszona
    const left = Math.min(1, w.stun / (w.stunMax || 1.6));
    ctx.strokeStyle = "rgba(255,255,255,.55)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y + 6, 15, 0, 6.283);
    ctx.stroke();
    ctx.strokeStyle = "#FFD27A";
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(x, y + 6, 15, -1.57, -1.57 + 6.283 * left);
    ctx.stroke();
  }
}
// Wieża stojąca na mapie: w widoku 3/4 większa o TD_TOP_K, bo droga i kręgi są tam szersze (42 zamiast 30 px).
// Tylko rysunek – zasięgi i obrażenia bez zmian; menu i okienka używają zwykłego tdTower.
const TD_TOP_K = 1.25;
let TW_MAPA = 0; // rysuje się wieża na mapie, a nie obrazek w okienku
const tdTopK = () => (skyIsTop() ? TD_TOP_K : 1);
function tdTowerMap(w) {
  const k = tdTopK();
  ctx.save();
  ctx.translate(w.x, w.y);
  ctx.scale(k, k);
  ctx.translate(-w.x, -w.y);
  TW_MAPA = 1;
  tdTower(w);
  TW_MAPA = 0;
  ctx.restore();
}
function tdStar(x, y, r) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -1.57 + (i * Math.PI) / 5,
      d = i % 2 ? 0.45 * r : r;
    ctx.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
  }
  ctx.closePath();
  ctx.fill();
}
// Stwór na mapie: w widoku 3/4 większy (droga jest szersza), Kryształowy ptak najbardziej – ma pancerz i nie może się mylić z latawcem.
// Skaluje się od punktu na drodze; tylko rysunek, prędkość i trafienia bez zmian.
const TD_TOP_EN = { lat: 1.15, chm: 1.15, kpt: 1.38, por: 1.15, duch: 1.15, boss: 1.15, bal: 1.2, par: 1.2, zaj: 1.25, sli: 1.2, isk: 1.25, pus: 1.15, kro: 1.15, kot: 1.15 };
const tdEnK = (t) => (skyIsTop() ? TD_TOP_EN[t] : 1);
function tdEnemyMap(e) {
  const k = tdEnK(e.t) * (e.sm || 1) * (1 + 0.05 * (e.bok || 0)),
    y = e.y + tdLift(e.t);
  ctx.save();
  ctx.translate(e.x, y);
  ctx.scale(k, k);
  ctx.translate(-e.x, -y);
  tdEnemy(e);
  ctx.restore();
}
// Tłum na całej szerokości drogi: każdy stwór ma swój pas (e.bok od −1 do 1) i odcień (e.od 0–2, korzysta z niego Latawiec w 28k).
// To tylko rysunek: tdDynamic (26c) przesuwa stwory na czas rysowania i odkłada z powrotem, więc wieże celują i trafiają jak dawniej.
const BOK_MAX = 10;
function stworyBok(on) {
  for (const e of TD.enemies) {
    if (!on) {
      if (e.x0 !== undefined) ((e.x = e.x0), (e.y = e.y0), (e.x0 = undefined));
      continue;
    }
    const def = TD_EN[e.t];
    if (def.boss || !e.route || !skyIsTop()) continue;
    if (e.bok === undefined) {
      const n = (TD.bokN = (TD.bokN || 0) + 1);
      e.bok = ((n * 0.618) % 1) * 2 - 1; // sąsiedzi w kolejce trafiają na różne pasy
      e.od = n % 3;
    }
    const m = Math.max(0, Math.min(BOK_MAX, TP.w / 2 - 0.8 * def.r * tdEnK(e.t))) * e.bok,
      [ax, ay] = bokPunkt(e, -14),
      [bx, by] = bokPunkt(e, 14),
      l = Math.hypot(bx - ax, by - ay) || 1;
    ((e.x0 = e.x), (e.y0 = e.y));
    e.x -= ((by - ay) / l) * m;
    e.y += ((bx - ax) / l) * m;
  }
}
// punkt trasy o dd dalej niż stwór (kierunek liczony z dwóch punktów, więc na zakrętach pas skręca łagodnie)
function bokPunkt(e, dd) {
  const p = e.route.pts,
    d = Math.max(0, Math.min(e.route.len, e.d + dd));
  let i = e.seg;
  while (i > 0 && p[i].d > d) i--;
  while (i < p.length - 2 && p[i + 1].d < d) i++;
  const f = (d - p[i].d) / Math.max(1e-4, p[i + 1].d - p[i].d);
  return [p[i].x + (p[i + 1].x - p[i].x) * f, p[i].y + (p[i + 1].y - p[i].y) * f];
}
// Tłok na drodze (późne fale): w gromadzie strzałkę po ciosie pokazuje jeden stwór na TLOK_R px, a paski zdrowia nie leżą jeden na drugim.
// Ten, kto miał strzałkę przed chwilą, ma pierwszeństwo, żeby nie mrugało. e.tlZ / e.tlP – schowana strzałka / pasek. Woła tdDynamic (26c).
const TLOK_R = 46;
function stworyTlok() {
  const zn = [],
    pa = [],
    L = TD.enemies.filter((e) => !TD_EN[e.t].boss);
  for (const e of L.slice().sort((a, b) => !!a.tlZ - !!b.tlZ || b.d - a.d)) {
    e.tlZ = !!e.zy && zn.some((q) => q.zy === e.zy && Math.hypot(q.x - e.x, q.y - e.y) < TLOK_R);
    if (e.zy && !e.tlZ) zn.push(e);
  }
  for (const e of L.filter((e) => e.hp < e.max && T - (e.hpT || 0) < TD_HPBAR).sort((a, b) => !!a.tlP - !!b.tlP || b.d - a.d)) {
    e.tlP = pa.some((q) => Math.abs(q.x - e.x) < 20 && Math.abs(q.y - e.y) < 12);
    if (!e.tlP) pa.push(e);
  }
}
const TD_HPBAR = 1.3; // ile s po trafieniu widać pasek zdrowia zwykłego stwora
// Stwór: cień na drodze, rysunek z 28k (SKY_EN), znaki stanu (podmuch, spowolnienie, mgła, obłok myszki), pasek zdrowia
function tdEnemy(e) {
  const type = e.t,
    def = TD_EN[type],
    r = def.r,
    wob = Math.sin(6 * T + e.ph),
    icon = !!e.icon, // obrazek w zapowiedzi fali i w Zasadach
    x = e.x + (e.k === "b" ? 2 * Math.sin(7 * T + e.ph) : 0),
    y =
      e.y +
      e.off -
      (def.fly && !icon ? def.fly + 1.5 * Math.sin(2.5 * T + e.ph) : 0) -
      (e.jmp > 0 ? skyJump(e) : 0) -
      (e.pch > 0 ? zjLot(e) : 0) -
      (e.ban > 0 ? banLift(e) : 0) -
      (e.pod > 0 ? 22 * Math.sin(Math.PI * 2 * e.pod) : 0);
  if (!icon && e.k !== "b") {
    ctx.fillStyle = "rgba(30,26,90,.3)";
    ell(x, e.y + e.off + tdLift(type) + r * 0.35, r * 0.85, r * 0.26);
  }
  if (!icon) kartZlotyRys(e); // karta „Złoty stwór” (34e)
  if (e.gust > 0) skyEnGust(e, x, y, r);
  if (e.pch > 0) zjParasol(x, y, r); // niesie go puch (35)
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(e.dir < 0 ? -1 : 1, 1);
  SKY_EN[type](e, wob);
  if (e.kubS > 0) weKubraczek(e); // kubraczek z dywanika (30g)
  ctx.restore();
  if (e.tarS > 0) skyEnTar(e, x, y, r); // tarcza Tęczowego żółwia (33c)
  if (e.slow > 0) skyEnSlow(x, y, r, e.ph);
  if (e.heal) skyEnHeal(x, y, r, e.ph);
  if (e.mist > 0) skyEnMist(e, x, y, r);
  if (e.ban > 0)
    banStwor(e, x, y, r); // wisi w bańce (28zc)
  else if (e.ice > 0) skyEnIce(e, x, y, r);
  else if (e.freeze > 0) skyEnFreeze(e, x, y, r);
  if (e.mok > 0) mokStwor(x, y, r, e.ph); // 28zc
  if (e.tru > 0) truStwor(x, y, r, e.ph); // 28zd
  if (e.sniT > 0) sniStwor(e, x, y, r); // oblepiony śniegiem (28ze)
  if (e.hit > 0) {
    ctx.fillStyle = `rgba(255,255,255,${3 * e.hit})`;
    circ(x, y, r);
  }
  if (!icon) zyStwor(e, x, y, r); // żywioł, płomienie (28za)
  if (!icon && !e.tlZ) uczZnak(e, x, y, r); // odporny na tę wieżę (36)
  // pasek zdrowia: zwykły stwór pokazuje go tylko chwilę po trafieniu (w stadzie paski się zlewały), boss – cały czas
  if (e.hp !== e.hpS) ((e.hpS = e.hp), (e.hpT = T));
  const boss = !!def.boss,
    vis = boss ? 1 : Math.min(1, (TD_HPBAR - (T - e.hpT)) / 0.4);
  if (e.hp < e.max && vis > 0 && !e.tlP) {
    ctx.globalAlpha = vis;
    const w = boss ? 48 : 15,
      h = boss ? 6 : 2.6,
      by = y - r - (def.top || 8);
    ctx.fillStyle = "rgba(255,255,255,.75)";
    rr(x - w / 2 - 1, by - 1, w + 2, h + 2, (h + 2) / 2);
    ctx.fill();
    ctx.fillStyle = "rgba(30,30,80,.45)";
    rr(x - w / 2, by, w, h, h / 2);
    ctx.fill();
    ctx.fillStyle = e.hp / e.max > 0.35 ? "#5FD08A" : "#FF7F9C";
    rr(x - w / 2, by, Math.max(h, (w * Math.max(0, e.hp)) / e.max), h, h / 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}
