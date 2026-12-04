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
