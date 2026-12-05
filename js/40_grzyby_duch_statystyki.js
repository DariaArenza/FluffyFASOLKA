// 40_grzyby_duch_statystyki.js — Grzybna nieskończoność (BI=3): duch rekordu (glGhost) i kafelki statystyk biegu na ekranie końca (glEndStats).
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md). Wszystko tu wołane dopiero z drawGL/glEnd.
// Styl: płasko, ostro, bez konturów. Duch jest półprzezroczysty, żeby nie zasłaniał trasy.

// ---------- duch rekordu ----------
// Piętro rekordu (GLS.best – rekord sprzed tego biegu) zaznacza kropkowana złota linia, proporczyk na ścianie
// i półprzezroczysta myszka-duch na wyspie rekordu. Po pobiciu rekordu duch macha i znika.
// GL.bestY / GL.bestX ustawia generator (glRow), gdy zbuduje rząd o numerze GLS.best.
function glGhost() {
  if (GL.bestY == null || GLS.best <= 0) return;
  const y = GL.bestY;
  if (y < camY - 60 || y > camY + VH + 60) return;
  const past = GL.fl - GLS.best,
    a = past <= 0 ? 1 : Math.max(0, 1 - past / 4);
  if (a <= 0) return;
  ctx.globalAlpha = a;
  // kropkowana linia na wysokości wysp rekordu
  ctx.fillStyle = "rgba(255,226,122,.5)";
  for (let x = 6; x < W - 6; x += 16) (rr(x, y - 1, 8, 2.5, 1.2), ctx.fill());
  // proporczyk przy lewej ścianie
  const F = "Roboto,Helvetica,Arial,sans-serif",
    s = "🏆 " + GLS.best,
    fy = y - 40 + 2 * Math.sin(2 * T);
  ((ctx.fillStyle = "rgba(255,253,248,.7)"), rr(8, y - 42, 3, 42, 1.5), ctx.fill());
  ((ctx.font = `800 11px ${F}`), (ctx.textBaseline = "middle"));
  const w = ctx.measureText(s).width + 18;
  ((ctx.fillStyle = "rgba(242,169,59,.92)"), ctx.beginPath(), ctx.moveTo(11, fy - 9), ctx.lineTo(11 + w, fy - 9), ctx.lineTo(11 + w - 7, fy), ctx.lineTo(11 + w, fy + 9), ctx.lineTo(11, fy + 9), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = "#FFFFFF"), ctx.fillText(s, 17, fy + 0.5));
  // myszka-duch (fasolka) na wyspie rekordu
  if (GL.bestX != null) {
    const gx = GL.bestX,
      bob = 3 * Math.sin(2.4 * T),
      gy = y - 14 + bob,
      wave = past > 0 ? Math.sin(14 * T) : 0;
    ctx.globalAlpha = a * 0.42;
    ((ctx.fillStyle = "#FFFFFF"), circ(gx - 7, gy - 10, 5), circ(gx + 7, gy - 10, 5));
    ((ctx.fillStyle = "#F3E9FF"), ell(gx, gy, 13, 10, 0));
    ((ctx.fillStyle = "#FFFFFF"), ell(gx + 12, gy - 2 + 4 * wave, 3.2, 2.2, -0.6));
    ((ctx.fillStyle = "#6E5AA8"), circ(gx - 4, gy - 2, 1.4), circ(gx + 4, gy - 2, 1.4));
    // ogonek-smużka jak u ducha
    ((ctx.fillStyle = "rgba(243,233,255,.8)"), ell(gx - 13, gy + 6 + bob * 0.5, 5, 2.2, 0.5));
  }
  ctx.globalAlpha = 1;
}

// ---------- ile do rekordu (HUD) i strzałka nad ekranem ----------
// odmiana: 1 piętro, 2–4 piętra, 5+ pięter
function glFloors(n) {
  const d = n % 10,
    h = n % 100;
  return n + (1 === n ? " piętro" : d >= 2 && d <= 4 && (h < 12 || h > 14) ? " piętra" : " pięter");
}
// pod sercami i ikonkami (glEvHud, y 80–100): „🏆 37 · jeszcze 12 pięter”; ostatnie GL_REC_NEAR pięter na złoto
// (z lekkim pulsem bez „Mniej ruchu”). Po pobiciu rekordu albo bez rekordu nic nie rysuje.
const GL_REC_NEAR = 10;
function glRecHud(x, y) {
  const left = GLS.best - GL.fl;
  if (GLS.best <= 0 || left <= 0 || GL.over) return;
  const s = "🏆 " + GLS.best + " · jeszcze " + glFloors(left),
    near = left <= GL_REC_NEAR;
  ((ctx.font = "700 11px Roboto,Helvetica,Arial,sans-serif"), (ctx.textBaseline = "middle"));
  const w = ctx.measureText(s).width + 14;
  ctx.save();
  if (near && !CALM) {
    const k = 1 + 0.04 * Math.sin(6 * T);
    (ctx.translate(x, y), ctx.scale(k, k), ctx.translate(-x, -y));
  }
  ((ctx.fillStyle = near ? "rgba(242,169,59,.94)" : "rgba(255,253,248,.82)"), rr(x, y - 10, w, 20, 10), ctx.fill());
  ((ctx.fillStyle = near ? "#FFFFFF" : GLC.ink), ctx.fillText(s, x + 7, y + 1));
  ctx.restore();
}
// piętro rekordu już zbudowane, ale jeszcze nad ekranem – złota strzałka przy górnej krawędzi nad wyspą rekordu
// (rysowane w układzie ekranu, po HUD-zie)
function glRecArrow() {
  if (GL.over || menuOpen || GL.bestY == null || GLS.best <= GL.fl) return;
  const top = GL.bestY - camY;
  if (top > -60) return; // widać już linię rekordu
  const F = "Roboto,Helvetica,Arial,sans-serif",
    x = Math.max(70, Math.min(VW - 70, OX + (GL.bestX != null ? GL.bestX : W / 2))),
    y = 140 + (CALM ? 0 : 2 * Math.sin(4 * T)),
    a = Math.max(0.35, Math.min(1, 1 + top / 400));
  ctx.globalAlpha = 0.9 * a;
  ((ctx.fillStyle = "rgba(242,169,59,.95)"), ctx.beginPath(), ctx.moveTo(x, y - 12), ctx.lineTo(x + 9, y - 3), ctx.lineTo(x - 9, y - 3), ctx.closePath(), ctx.fill());
  ((ctx.font = `800 10px ${F}`), (ctx.textAlign = "center"), (ctx.textBaseline = "middle"), (ctx.fillStyle = "#FFFFFF"));
  const s = "🏆 " + GLS.best,
    w = ctx.measureText(s).width + 12;
  ((ctx.fillStyle = "rgba(242,169,59,.95)"), rr(x - w / 2, y - 1, w, 16, 8), ctx.fill(), (ctx.fillStyle = "#FFFFFF"), ctx.fillText(s, x, y + 7.5));
  ((ctx.textAlign = "left"), (ctx.globalAlpha = 1));
}

// ---------- statystyki biegu na ekranie końca ----------
function glTime(t) {
  const s = Math.floor(t);
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}
// lista kafelków (ikonka, wartość, podpis); rekordowe combo dostaje złoty kolor
function glStatList() {
  return [
    { i: "⏱️", v: glTime(GL.rt), s: "czas" },
    { i: "🔗", v: GL.bestCombo, s: "combo", hi: GL.bestCombo > 0 && GL.bestCombo > (GL.combo0 || 0) },
    { i: "🧀", v: GL.chN, s: "sery" },
    { i: "✨", v: GL.sp, s: "zarodniki" },
    { i: "⭐", v: GL.stars, s: "gwiazdki" },
    { i: "🦋", v: GL.gm, s: "złote ćmy" },
  ];
}
// rysuje siatkę 3×2 kafelków od wysokości y; zwraca wysokość siatki
function glEndStats(cx, y, cw) {
  const F = "Roboto,Helvetica,Arial,sans-serif",
    L = glStatList(),
    gap = 6,
    tw = (cw - 40 - 2 * gap) / 3,
    th = 44;
  ((ctx.textAlign = "center"), (ctx.textBaseline = "middle"));
  L.forEach((o, k) => {
    const x = cx - cw / 2 + 20 + (k % 3) * (tw + gap),
      ty = y + Math.floor(k / 3) * (th + gap);
    ((ctx.fillStyle = o.hi ? "#FFF1C9" : "#F3EEFB"), rr(x, ty, tw, th, 12), ctx.fill());
    ((ctx.font = `13px ${F}`), ctx.fillText(o.i, x + 15, ty + 16));
    ((ctx.fillStyle = o.hi ? "#C98318" : GLC.ink), (ctx.font = `800 15px ${F}`), ctx.fillText(o.v, x + tw / 2 + 8, ty + 16));
    ((ctx.fillStyle = "#7A6AA8"), (ctx.font = `600 10px ${F}`), ctx.fillText(o.s, x + tw / 2, ty + 33));
  });
  return 2 * th + gap;
}
