// 29_slady_ruchu.js — ślady ruchu myszki: pyłek przy biegu, odciski łapek na platformach, smuga przy szybowaniu na listku
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// trailsUpdate(t) woła update() (10_logika_gry.js) na końcu, drawPaws() i drawGlideTrail() woła draw() (13_myszka_hud_draw.js).
const PAWS = [], // odciski łapek {x, y, f, life, rm}
  GLT = []; // punkty smugi listka {x, y, a, rm}
let trRun = 0,
  trStep = 0;
// platformy, na których odcisk nie zostaje (ruchome, giętkie, spadające płatki)
const NO_PAW = ["rope", "lift", "wheelp", "swing", "beam"];
function trailsUpdate(t) {
  for (let l = PAWS.length - 1; l >= 0; l--) (PAWS[l].life -= t) <= 0 && PAWS.splice(l, 1);
  for (let l = GLT.length - 1; l >= 0; l--) (GLT[l].a += t) > 0.4 && GLT.splice(l, 1);
  if (P.dead > 0 || won) return;
  const l = Math.abs(P.vx),
    e = P.x + P.w / 2,
    c = P.y + P.h,
    o = P.plat;
  if (P.onG && !P.climb && l > 110) {
    // pyłek spod łapek: głównie jasny kurz, czasem kolorowy pyłek biomu
    if ((trRun -= t) <= 0) {
      trRun = 0.07 + 0.05 * Math.random();
      const t = Math.random() < 0.35;
      parts.push({
        x: e - 8 * P.face + 4 * (Math.random() - 0.5),
        y: c - 1,
        vx: -P.face * (20 + 30 * Math.random()),
        vy: -(25 + 35 * Math.random()),
        life: 0.35 + 0.2 * Math.random(),
        max: 0.55,
        c: t ? (1 === BI ? "#F9C6DA" : "#FFE58A") : "rgba(244,240,232,.85)",
        r: t ? 1.3 : 1.6 + 1.2 * Math.random(),
        g: t ? 40 : 120,
      });
    }
    // odcisk łapki co krok (runPh rośnie z prędkością biegu)
    const a = Math.floor(P.runPh / Math.PI);
    a !== trStep &&
      ((trStep = a),
      o &&
        !o.petal &&
        !o.dx &&
        !o.dy &&
        !NO_PAW.includes(o.t) &&
        (PAWS.push({ x: e + (a % 2 ? 4 : -4), y: c, f: P.face, life: 1.6, rm: room }),
        PAWS.length > 24 && PAWS.shift()));
  }
  // smuga przy szybowaniu: punkt na środku listka (listek rysuje drawMouse nad głową)
  if (P.glide) {
    GLT.push({ x: e, y: c - 34, a: 0, rm: room });
    Math.random() < 0.12 &&
      parts.push({
        x: e + 16 * (Math.random() - 0.5),
        y: c - 34,
        vx: -P.vx * 0.2,
        vy: -20,
        life: 0.5,
        max: 0.5,
        c: "#A8DC8A",
        r: 1.2,
        g: 30,
      });
  }
}
function drawPaws() {
  for (const t of PAWS) {
    if (t.rm !== room) continue;
    const l = 0.24 * Math.min(1, t.life / 0.7),
      e = t.f;
    ((ctx.fillStyle = `rgba(96,66,110,${l})`),
      ell(t.x, t.y + 1.6, 2.3, 1.1),
      circ(t.x + 3 * e, t.y + 0.4, 0.75),
      circ(t.x + 3.6 * e, t.y + 1.6, 0.75),
      circ(t.x + 3 * e, t.y + 2.8, 0.75));
  }
}
function drawGlideTrail() {
  if (GLT.length < 2) return;
  (ctx.save(), (ctx.lineCap = "round"));
  for (let t = 1; t < GLT.length; t++) {
    const l = GLT[t - 1],
      e = GLT[t];
    if (e.rm !== room || l.rm !== room || Math.abs(e.x - l.x) + Math.abs(e.y - l.y) > 30) continue;
    const c = 1 - e.a / 0.4;
    ((ctx.strokeStyle = `rgba(255,255,255,${0.45 * c})`), (ctx.lineWidth = 0.6 + 2.2 * c));
    // dwie smugi z końców listka
    for (const t of [-14, 14])
      (ctx.beginPath(), ctx.moveTo(l.x + t, l.y), ctx.lineTo(e.x + t, e.y), ctx.stroke());
  }
  ctx.restore();
}
