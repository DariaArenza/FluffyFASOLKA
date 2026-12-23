// 28m_niebo_ozdoby2.js — Little Bean Defense, mapa 2 „Ogród dmuchawców”: dmuchawce i trawy (paleta DM, funkcje dm…), rodzaje „dm…” w SKY_DECO (28f),
// obrazki zapamiętane raz (dmSprite) i nasionka płynące z wiatrem (dmDrift).
// Jednostka = piksel gry przy s = 1; (0,0) ozdoby = punkt na ziemi. Podgląd zestawu: docs/ref_podniebne/zestaw_ozdob_mapy2.png.
const DM = {
  puff: "#FFF6EA", puffL: "#FFFFFF", puffM: "#F6E6E6", puffD: "#CDB9E6", puffDD: "#AF98D6",
  core: "#EDB23F", coreL: "#FFD772", coreD: "#C98A2C",
  stem: "#6FA088", stemL: "#96C2A2", stemD: "#4F8070",
  // płatki i okucia: białe z lila cieniem – żółty jest jedynym akcentem (środki kwiatów i zwrotnica), decyzja 23.12.2026
  gold: "#E8DDF6", goldL: "#F8F3FE", goldLL: "#FFFFFF", goldD: "#C7B4E4",
  pam: "#F7E7CF", pamL: "#FFF8EA", pamD: "#E2CBB4", pamDD: "#C9AFA8",
  st: "#F5EDDF", stL: "#FFFBF2", stD: "#DDD0BC", stDD: "#C2B2A2",
  pink: "#F3ADCB", pinkL: "#FAC8DC", pinkD: "#D680AB",
};
const dmIn = (x, y, s, a, f) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a || 0); ctx.scale(s, s); f(); ctx.restore(); };
const dmQ = (a, b, c, t) => (1 - t) * (1 - t) * a + 2 * t * (1 - t) * b + t * t * c;
const dmLine = (p, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(p[2], p[3], p[4], p[5]); ctx.stroke(); };
const dmPoly = (P, c) => { ctx.fillStyle = c; ctx.beginPath(); P.forEach((p) => ctx.lineTo(p[0], p[1])); ctx.closePath(); ctx.fill(); };
const dmRect = (x, y, w, h, r, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); };
// łodyga: krzywa z ciemniejszym bokiem i światłem z lewej
function dmStem(p, w) {
  dmLine(p, DM.stemD, w);
  const q = p.map((v, i) => (i % 2 ? v : v - w * 0.14));
  dmLine(q, DM.stem, w * 0.72);
  dmLine(p.map((v, i) => (i % 2 ? v : v - w * 0.26)), DM.stemL, w * 0.22);
}
// ząbkowany liść mlecza: od nasady (x,y), kąt a, długość l, szerokość w, wygięcie b
function dmLeaf(x, y, a, l, w, b, dark) {
  dmIn(x, y, 1, a, () => {
    const cx = (t) => l * t, cy = (t) => b * t * t, half = (t) => w * Math.pow(Math.sin(Math.PI * Math.min(1, 0.1 + t * 0.9)), 0.7) * (0.55 + 0.6 * t);
    const side = (s) => { const P = [], n = 5; for (let i = 0; i < n; i++) { const t = i / n, u = (i + 0.72) / n; P.push([cx(t + 0.02), cy(t) + s * half(t) * 0.45], [cx(u - 0.1), cy(u) + s * half(u) * 0.98]); } P.push([cx(1), cy(1)]); return P; };
    const A = side(-1), B = side(1), mid = [0, 0.25, 0.5, 0.75, 1].map((t) => [cx(t), cy(t)]);
    dmPoly([...A, ...mid.slice().reverse()], dark ? DM.stem : DM.stemL);
    dmPoly([...B, ...mid.slice().reverse()], dark ? DM.stemD : DM.stem);
    ctx.strokeStyle = dark ? DM.stemL : "#D3E6D0"; ctx.lineWidth = 0.7; ctx.beginPath(); mid.forEach((p) => ctx.lineTo(p[0], p[1])); ctx.stroke();
  });
}
function dmRosette(x, y, s) {
  dmIn(x, y, s, 0, () => {
    dmLeaf(1, 0, -0.62, 21, 5, -2, 1); dmLeaf(-1, 0, Math.PI + 0.62, 21, 5, 2, 1);
    dmLeaf(0, 0, -0.16, 25, 5.2, 3); dmLeaf(0, 0, Math.PI + 0.16, 25, 5.2, -3);
    dmLeaf(0, 0, -1.15, 15, 4, -1); dmLeaf(0, 0, -2.0, 15, 4, 1);
  });
}
// parasolik nasionka: gwiazdka włosków, spłaszczona przy brzegu kuli (k = 0 z przodu, 1 z boku)
function dmTuft(x, y, a, k, r, c, w) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath();
  const sq = 1 - 0.72 * k;
  for (let i = 0; i < 9; i++) { const u = (i / 9) * 6.283; ctx.moveTo(-r * 0.45 * k, 0); ctx.lineTo(Math.cos(u) * r * sq + r * 0.3 * k, Math.sin(u) * r); }
  ctx.stroke(); ctx.restore();
}
// kula dmuchawca; gone(kąt, k) – które nasionka już odleciały, half – tylko górna połowa (kopuła altany)
function dmHead(x, y, r, o) {
  o = o || {};
  const gone = o.gone || (() => false), n = o.n || Math.round(46 + r * 1.1), S = [];
  for (let i = 0; i < n; i++) { const z = 1 - (i + 0.5) / n, k = Math.sqrt(1 - z * z), a = i * 2.39996; if (!(o.half && Math.sin(a) * k > -0.12) && !gone(a, k)) S.push([a, k, z]); }
  ctx.save(); ctx.translate(x, y);
  // puch pod spodem: lila cień z prawej u dołu, kremowe ciało, jasna czapa z lewej u góry
  ctx.save();
  ctx.beginPath();
  if (o.wedge) { ctx.moveTo(0, 0); ctx.arc(0, 0, r * 1.2, o.wedge[0], o.wedge[1]); ctx.closePath(); ctx.clip(); }
  if (o.half) { ctx.rect(-r * 1.3, -r * 1.3, r * 2.6, r * 1.3); ctx.clip(); }
  ctx.fillStyle = DM.puffD; circ(0, 0, r * 0.93);
  ctx.beginPath(); ctx.arc(0, 0, r * 0.93, 0, 7); ctx.clip();
  ctx.fillStyle = DM.puffM; circ(-r * 0.12, -r * 0.13, r * 0.9);
  ctx.fillStyle = DM.puff; circ(-r * 0.24, -r * 0.25, r * 0.78);
  ctx.restore();
  // nitki od środka
  ctx.strokeStyle = "rgba(176,152,210,.55)"; ctx.lineWidth = Math.max(0.35, r * 0.014); ctx.beginPath();
  for (const [a, k] of S) if (k > 0.35) { ctx.moveTo(Math.cos(a) * r * 0.16, Math.sin(a) * r * 0.16); ctx.lineTo(Math.cos(a) * k * r * 0.88, Math.sin(a) * k * r * 0.88); }
  ctx.stroke();
  // złoty środek
  if (!o.half) {
    const c = r * (o.wedge ? 0.2 : 0.17);
    ctx.fillStyle = DM.coreD; circ(c * 0.08, c * 0.12, c); ctx.fillStyle = DM.core; circ(-c * 0.05, -c * 0.05, c * 0.92); ctx.fillStyle = DM.coreL; circ(-c * 0.28, -c * 0.3, c * 0.5);
    ctx.fillStyle = DM.coreD; for (let i = 0; i < 9; i++) circ(Math.cos(i * 2.4) * c * 0.25 * Math.sqrt(i), Math.sin(i * 2.4) * c * 0.25 * Math.sqrt(i), c * 0.075);
  }
  // parasoliki, od brzegu do przodu
  S.sort((p, q) => q[1] - p[1]);
  for (const [a, k] of S) {
    if (k < 0.3 && !o.half) continue;
    const px = Math.cos(a) * k * r * 0.92, py = Math.sin(a) * k * r * 0.92, l = (px + py) / r;
    dmTuft(px + r * 0.02, py + r * 0.03, a, k, r * 0.2, l > 0.25 ? DM.puffDD : DM.puffD, Math.max(0.4, r * 0.02));
    dmTuft(px, py, a, k, r * 0.2, l > 0.9 ? DM.puff : DM.puffL, Math.max(0.45, r * 0.024));
    ctx.fillStyle = DM.pamD; circ(px - Math.cos(a) * r * 0.09 * k, py - Math.sin(a) * r * 0.09 * k, Math.max(0.35, r * 0.016));
  }
  ctx.restore();
}
// działki pod kulą, skierowane w dół łodygi (a – kierunek łodygi)
function dmCalyx(x, y, a, s) {
  dmIn(x, y, s, a, () => { for (const [u, c] of [[-0.75, DM.stemL], [0.75, DM.stemD], [-0.3, DM.stemL], [0.3, DM.stem]]) dmIn(0, 0, 1, u, () => { ctx.fillStyle = c; ell(0, 3.4, 1.3, 3.8); }); });
}
// nasionko w locie: a – pochylenie
function dmSeed(x, y, s, a) {
  dmIn(x, y, s, a, () => {
    ctx.strokeStyle = DM.puffM; ctx.lineWidth = 0.7; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 11); ctx.stroke();
    ctx.fillStyle = DM.coreD; ell(0, 12.8, 1.15, 2.7); ctx.fillStyle = DM.core; ell(-0.3, 12.5, 0.65, 2.1);
    for (const [c, d] of [[DM.puffD, 0.5], [DM.puffL, 0]]) {
      ctx.strokeStyle = c; ctx.lineWidth = 0.75; ctx.beginPath();
      for (let i = -4; i <= 4; i++) { const u = i * 0.33; ctx.moveTo(d, d); ctx.quadraticCurveTo(Math.sin(u) * 4 + d, -Math.cos(u) * 2.5 + d, Math.sin(u) * 8.6 + d, -Math.cos(u) * 6.2 - 0.8 + d); }
      ctx.stroke(); ctx.fillStyle = c; for (let i = -4; i <= 4; i++) { const u = i * 0.33; circ(Math.sin(u) * 8.6 + d, -Math.cos(u) * 6.2 - 0.8 + d, 0.72); }
    }
  });
}
// kwiat mlecza, f – spłaszczenie (widok z boku), t – przechył
function dmGold(x, y, r, f, t) {
  dmIn(x, y, 1, t || 0, () => {
    ctx.scale(1, f || 0.75);
    [[r, 20, DM.goldD, 0], [r * 0.95, 20, DM.gold, 0.16], [r * 0.74, 16, DM.goldL, 0], [r * 0.5, 12, DM.goldLL, 0.2]].forEach(([q, n, c, p], j) => {
      ctx.fillStyle = c;
      for (let i = 0; i < n; i++) dmIn(0, j ? -r * 0.06 * j : r * 0.1, 1, p + (i / n) * 6.283, () => { ctx.beginPath(); ctx.roundRect(q * 0.2, -q * 0.12, q * 0.8, q * 0.24, q * 0.1); ctx.fill(); });
    });
    ctx.fillStyle = DM.core; circ(0, -r * 0.16, r * 0.26); ctx.fillStyle = DM.coreD; for (let i = 0; i < 6; i++) circ(Math.cos(i * 1.05) * r * 0.1, -r * 0.16 + Math.sin(i * 1.05) * r * 0.1, r * 0.032);
  });
}
function dmGoldStem(x, y, hx, hy, r, f, t) { dmStem([x, y, x + hx * 0.2, y + hy * 0.6, x + hx, y + hy], 1.9); dmCalyx(x + hx, y + hy + r * 0.25, 0, r * 0.13); dmGold(x + hx, y + hy, r, f, t); }
// zamknięty pąk; g – ile złota widać
function dmBud(x, y, hx, hy, s, g) {
  dmStem([x, y, x + hx * 0.15, y + hy * 0.6, x + hx, y + hy], 1.9);
  dmIn(x + hx, y + hy, s, Math.atan2(hx * 0.85, -hy * 0.4) * 0.6, () => {
    for (let i = -3; i <= 3; i++) dmIn(0, -4, 1, i * 0.13, () => { ctx.fillStyle = [DM.gold, DM.goldL, DM.goldLL][(i + 3) % 3]; ell(0, -4 - g, 1.1, 3.6 + g); });
    ctx.fillStyle = DM.stemD; ell(0.4, -3, 4.4, 5.6); ctx.fillStyle = DM.stem; ell(-0.2, -3.2, 4, 5.4); 
    for (const [q, c] of [[-2.4, DM.stemL], [0, DM.stemL], [2.4, DM.stemD]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(q - 1.4, -1); ctx.quadraticCurveTo(q - 1.2, -7, q * 0.9, -10); ctx.quadraticCurveTo(q + 1.4, -6, q + 1.2, -1); ctx.fill(); }
    ctx.fillStyle = DM.stemD; dmLeaf(-2, 1, 2.6, 6, 1.6, 1, 1); dmLeaf(2, 1, 0.5, 6, 1.6, 1, 1);
  });
}
function dmGoldClump(x, y, s) {
  dmIn(x, y, s, 0, () => {
    dmRosette(0, 0, 1.05);
    dmGoldStem(-2, -1, -5, -29, 9, 0.8, -0.1); dmGoldStem(2, -1, 14, -21, 8, 0.74, 0.18); dmGoldStem(-3, -1, -20, -17, 7.4, 0.72, -0.2); dmBud(3, -1, 21, -9, 0.62, 1); dmGoldStem(0, 0, -1, -10, 6.6, 0.68, 0);
    dmLeaf(-6, 1, Math.PI + 0.02, 17, 4.4, -2); dmLeaf(6, 1, 0, 17, 4.4, 2);
  });
}
// pióropusz trawy pampasowej wzdłuż łodygi
function dmPlume(x, y, hx, hy, len, w, b) {
  const p = [x, y, x + b, y + hy * 0.62, x + hx, y + hy], T = 1 - len, at = (t) => [dmQ(p[0], p[2], p[4], t), dmQ(p[1], p[3], p[5], t)];
  dmLine(p, DM.pamDD, 1.7); dmLine(p, "#D9C48F", 1);
  const n = 30, lean = hx < 0 ? -1 : 1;
  for (const [c, dx, dy, k, lw, ph] of [[DM.pamDD, 1.2, 1.4, 1.12, 1.5, 0], [DM.pamD, 0.5, 0.5, 1.04, 1.5, 1], [DM.pam, -0.2, 0, 0.92, 1.4, 2], [DM.pamL, -1.2, -0.8, 0.62, 1, 3]]) {
    ctx.strokeStyle = c; ctx.lineCap = "round"; ctx.lineWidth = lw;
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1), t = T + len * u, [px, py] = at(t), [qx, qy] = at(t - 0.03), a = Math.atan2(py - qy, px - qx),
        W = w * k * (0.35 + 1.25 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.16 + 0.8 * u)), 0.9)) * (0.86 + 0.2 * Math.sin(i * 2.3 + ph * 1.7));
      for (const sd of [-1, 1]) {
        const g = a + sd * (0.42 + 0.1 * Math.sin(i * 1.7 + ph)), L = W * 1.7, ex = px + Math.cos(g) * L + dx + lean * 1.4, ey = py + Math.sin(g) * L + dy + W * 0.35;
        ctx.beginPath(); ctx.moveTo(px + dx * 0.3, py + dy); ctx.quadraticCurveTo(px + Math.cos(a + sd * 0.25) * L * 0.75 + dx, py + Math.sin(a + sd * 0.25) * L * 0.75 + dy, ex, ey); ctx.stroke();
      }
    }
  }
}
function dmBlade(x, y, hx, hy, w, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x + hx * 0.25 - w, y + hy * 0.95, x + hx, y + hy); ctx.quadraticCurveTo(x + hx * 0.35 + w, y + hy * 0.75, x + w, y); ctx.fill(); }
function dmPebble(x, y, w, h) { ctx.fillStyle = "#9C93CB"; ell(x + 0.4, y + 0.6, w, h); ctx.fillStyle = "#B9B2DE"; ell(x, y, w * 0.95, h * 0.92); ctx.fillStyle = "#D6D0EE"; ell(x - w * 0.25, y - h * 0.32, w * 0.5, h * 0.38); }
function dmPampas(x, y, s) {
  dmIn(x, y, s, 0, () => {
    for (const [hx, hy, c] of [[-34, -26, DM.stemD], [34, -28, DM.stemD], [-22, -40, DM.stem], [24, -42, DM.stemD]]) dmBlade(0, 0, hx, hy, 1.8, c);
    dmPlume(3, 0, 47, -50, 0.62, 5.2, 10); dmPlume(-2, 0, -47, -44, 0.62, 5, -10); dmPlume(1, 0, 27, -76, 0.6, 6, 3); dmPlume(-1, 0, -28, -70, 0.6, 5.8, -3); dmPlume(0, 0, 3, -90, 0.6, 6.6, -3);
    for (const [hx, hy, c] of [[-30, -14, DM.stem], [30, -15, DM.stem], [-14, -30, DM.stemL], [12, -31, DM.stemL], [-22, -8, DM.stemL], [21, -7, DM.stemL], [3, -22, DM.stem]]) dmBlade(hx * 0.15, 1, hx, hy, 1.9, c);
    dmPebble(-15, 0, 6.5, 4.4); dmPebble(-7, 2, 4, 2.7); dmPebble(14, 1, 5.2, 3.5);
  });
}
const dmSeams = (x, y, w, h, st) => { ctx.fillStyle = DM.stD; for (let q = y + st; q < y + h - 3; q += st) ctx.fillRect(x, q, w, 1); };
function dmPillar(x, y0, y1, w) { dmRect(x - w / 2, y0, w, y1 - y0, 1.5, DM.stDD); dmRect(x - w / 2, y0, w * 0.8, y1 - y0, 1.5, DM.st); dmRect(x - w / 2 + 1, y0, w * 0.2, y1 - y0, 1, DM.stL); }
function dmArch(x, y, s) {
  dmIn(x, y, s, 0, () => {
    const r = 21, t = 11, cy = -38, R = r + t;
    for (const sd of [-1, 1]) { const px = sd * (r + t / 2); dmPillar(px, cy, 0, t); dmSeams(px - t / 2, cy, t * 0.86, -cy, 10); dmRect(px - t / 2 - 3, -6, t + 6, 7, 2, DM.stDD); dmRect(px - t / 2 - 3, -7, t + 6, 5, 2, DM.st); dmRect(px - t / 2 - 2, cy - 1, t + 4, 5, 1.6, DM.stD); dmRect(px - t / 2 - 2, cy - 2, t + 4, 3.6, 1.6, DM.stL); }
    const ring = (q0, q1, c, dy) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, cy + dy, q1, Math.PI, 0); ctx.arc(0, cy + dy, q0, 0, Math.PI, true); ctx.fill(); };
    ring(r, R, DM.stDD, 0); ring(r + 2.2, R, DM.st, -0.5); ring(R - 3, R, DM.stL, -0.5); ring(r, r + 2.2, DM.stD, 0);
    ctx.strokeStyle = DM.stD; ctx.lineWidth = 1.1;
    for (let i = 1; i < 9; i++) { if (i === 4 || i === 5) continue; const a = Math.PI + (i / 9) * Math.PI; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r, cy + Math.sin(a) * r); ctx.lineTo(Math.cos(a) * R, cy + Math.sin(a) * R); ctx.stroke(); }
    dmPoly([[-6, cy - R - 3], [6, cy - R - 3], [4.4, cy - r + 1], [-4.4, cy - r + 1]], DM.stD); dmPoly([[-6, cy - R - 3], [4.6, cy - R - 3], [3.4, cy - r], [-4.4, cy - r]], DM.stL);
    // mały złoty znak dmuchawca na zworniku
    ctx.strokeStyle = DM.goldD; ctx.lineWidth = 0.9; ctx.beginPath(); for (let i = -2; i <= 2; i++) { ctx.moveTo(-0.4, cy - R + 5.5); ctx.lineTo(-0.4 + Math.sin(i * 0.6) * 4, cy - R + 5.5 - Math.cos(i * 0.6) * 4.6); } ctx.moveTo(-0.4, cy - R + 5.5); ctx.lineTo(-0.4, cy - R + 9); ctx.stroke();
    // girlanda mleczy po lewej stronie łuku i kępy u stóp
    const G = [[-37, -14, 4], [-33, -24, 5], [-36, -36, 4.6], [-32, -47, 5.6], [-26, -58, 4.8], [-17, -66, 5.4]];
    ctx.strokeStyle = DM.stemD; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-36, 0); G.forEach((g) => ctx.lineTo(g[0], g[1])); ctx.stroke();
    G.forEach(([a, b], i) => { dmLeaf(a, b, i % 2 ? -0.5 : 2.7, 9, 2.8, 1); dmLeaf(a, b, i % 2 ? 2.2 : 0.5, 8, 2.6, 1, 1); }); G.forEach(([a, b, q]) => dmGold(a, b, q, 0.9, a));
    dmGoldClump(-30, 1, 0.55); dmGoldClump(31, 1, 0.68);
  });
}
// rodzaje ozdób do pola sky.deco (t: "dm…")
Object.assign(SKY_DECO, {
  dmPampas: () => dmPampas(0, 0, 1),
  dmArch: () => dmArch(0, 0, 1),
  dmOne: () => { dmStem([0, 0, 6, -30, -2, -54], 3); dmRosette(0, 0, 0.85); dmHead(-2, -56, 21); }, // pojedynczy
});
// cień na trawie: połowa szerokości podstawy (bez wpisu – bez cienia)
const DM_SH = { dmOne: 17 }; // ozdoby oz… dopisują swoje w 28s i 28w
// Obrazek ozdoby zapamiętany raz (puch ma setki kresek – nie rysujemy ich co klatkę); draw – funkcja rysująca wokół (0,0), box – [x0, y0, x1, y1]
const DM_SPR = new Map();
function dmSprite(key, s, box, draw) {
  const k = Math.round(S * dpr * s * 100) / 100,
    id = key + "|" + k;
  let c = DM_SPR.get(id);
  if (!c) {
    if (DM_SPR.size > 40) DM_SPR.clear(); // po zmianach rozmiaru okna
    c = document.createElement("canvas");
    c.width = Math.ceil((box[2] - box[0]) * k);
    c.height = Math.ceil((box[3] - box[1]) * k);
    const main = ctx;
    ctx = c.getContext("2d");
    ctx.setTransform(k, 0, 0, k, -box[0] * k, -box[1] * k);
    try { draw(); } finally { ctx = main; }
    DM_SPR.set(id, c);
  }
  ctx.drawImage(c, box[0], box[1], c.width / k, c.height / k);
}
const dmSeedSpr = (x, y, s, a, al) => { ctx.save(); ctx.globalAlpha = al; ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s); dmSprite("seed", s, [-11, -9, 11, 17], () => dmSeed(0, 0, 1, 0)); ctx.restore(); };
// Dmuchawiec przy zwrotnicy (B): droga górą – stoi prosto i wysoko, dołem – kłania się w dół; nasionka lecą w stronę otwartej drogi
// Pola obrazka ruchomych rodzajów (28u)
const DM_BOX = { dmOne: [-34, -84, 32, 12] };
// Nasionka nad całą mapą, gęściej nad pasem wiatru (D); płyną w lewo, przy CALM stoją
function dmDrift(t) {
  const span = TD_W + 80;
  for (let i = 0; i < 9; i++) {
    const x = TD_W + 40 - (((CALM ? 0 : t * (9 + (i % 4) * 3)) + i * 137) % span);
    dmSeedSpr(x, 40 + ((i * 97) % 430) + 9 * Math.sin(0.6 * t + i), 0.4 + 0.07 * (i % 3), -0.75 + 0.25 * Math.sin(0.8 * t + i * 2), 0.8);
  }
  for (let i = 0; i < 6; i++) {
    const p = CALM ? i / 6 : (0.16 * t + i / 6) % 1;
    dmSeedSpr(562 - 130 * p, 126 + ((i * 7) % 16) + 4 * Math.sin(2 * t + i * 1.9), 0.38, -1.15, Math.min(1, 6 * p, 5 * (1 - p)));
  }
}
