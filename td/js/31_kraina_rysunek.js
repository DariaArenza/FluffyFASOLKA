// 31_kraina_rysunek.js — Little Bean Defense: rysunki ekranu Krainy Wiatru (zatwierdzony szkic 24.12.2026, docs/ref_podniebne/kraina_wiatru_rysunek.js):
// taras (krLad), chmury (krChmura, krOblok), Pałac Wiatrów (krPalac), wieża burzowa (krWiezaB), domek i pomost przystani, latawce, schody, ścieżka, włóczka.
// Układ krainy – 31b, ruch i dotyk – 31c, ramka krainy na mapach – 31d.
const KR_TON = ["#A5D3F6", "#C4E3FA", "#E0F1FD", "#FFFFFF"], KR_BTON = ["#565C9E", "#6B72B6", "#878ECE", "#A9B0E4"];
const krKrzywa = (P, dy) => { const n = P.length; ctx.beginPath(); for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n], z = P[(i + n - 1) % n]; if (!i) ctx.moveTo((z[0] + a[0]) / 2, (z[1] + a[1]) / 2 + dy); ctx.quadraticCurveTo(a[0], a[1] + dy, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + dy); } ctx.closePath(); };
const krLad = (P, sc, barwy, plamy) => {
  // ściana tarasu: brzeg trawy, trzy warstwy fioletowej skały
  const x0 = Math.min(...P.map((p) => p[0])), x1 = Math.max(...P.map((p) => p[0]));
  for (const [c, dy] of [["rgba(80,76,160,.3)", sc + 9], ["#6A65B0", sc], ["#8480C6", sc * 0.8], ["#9C98D8", sc * 0.52], [barwy.e0, 8], [barwy.e1, 5]]) { ctx.fillStyle = c; krKrzywa(P, dy); ctx.fill(); }
  ctx.save(); krKrzywa(P, sc); ctx.clip(); // załamania skały i zwisające kępki
  const dol = [], m = ctx.getTransform(); for (let x = x0 + 30, i = 0; x < x1 - 20; x += 34 + 16 * Math.sin(i * 2.3), i++) { let y = 0; for (let k = 250; k < 540; k += 2) if (ctx.isPointInPath(x * m.a + m.e, k * m.d + m.f)) y = k; dol.push([x, y, i]); }
  for (const [x, y, i] of dol) { const h = sc * (0.5 + 0.22 * Math.sin(i * 1.7)), w = 9 + 4 * Math.sin(i * 2.9); dmPoly([[x - w, y - h], [x + w * 0.2, y - h - 3], [x + w * 0.1, y + 2], [x - w * 0.6, y + 2]], "rgba(214,210,246,.34)"); dmPoly([[x + w * 0.2, y - h - 3], [x + w, y - h + 2], [x + w * 0.7, y + 2], [x + w * 0.1, y + 2]], "rgba(70,62,150,.24)"); }
  ctx.restore();
  const g = ctx.createLinearGradient(x0, 0, x1, 0); barwy.g.forEach(([k, c]) => g.addColorStop(k, c));
  ctx.fillStyle = g; krKrzywa(P, 0); ctx.fill();
  ctx.save(); krKrzywa(P, 0); ctx.clip();
  for (const [x, y, r, c] of plamy) { const q = ctx.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, c); q.addColorStop(1, c.replace(/[\d.]+\)$/, "0)")); ctx.fillStyle = q; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
  ctx.strokeStyle = "rgba(255,255,255,.42)"; ctx.lineWidth = 5; krKrzywa(P, 0); ctx.stroke();
  ctx.restore();
};
const krRabata = (c, L) => { ctx.fillStyle = c; for (const [x, y, r] of L) { ell(x, y, r, r * 0.55); for (let i = 0; i < 14; i++) circ(x + Math.cos(i * 0.449) * r * 0.95, y + Math.sin(i * 0.449) * r * 0.52, r * 0.1 + 2.5); } };
const krDeco = (L) => L.forEach(([t, x, y, s, v], i) => {
  if (TP_ZYWE.has(t)) return; // całe rysuje warstwa ruchoma
  if (t !== "krz") { ctx.fillStyle = TS.sh; const q = (DM_SH[t] || 26) * s; ctx.save(); ctx.translate(x + q * 0.45, y + q * 0.12); ctx.rotate(0.16); ell(0, 0, q * 1.35, q * 0.34); ctx.restore(); }
  dmIn(x, y, s, 0, t === "krz" ? () => tpKrz(v, i * 1.3) : () => SKY_DECO[t](v || 0));
});
// ---- chmury ----
const krChmura = (x, y, r, P, k0 = 0) => { for (let k = k0; k < 4; k++) { ctx.fillStyle = P[k]; const q = 1 - (k - k0) * 0.13, d = (k - k0) * r * 0.1; for (const [a, b, s] of [[-1.5, 0.16, 0.42], [-0.85, -0.12, 0.62], [0, -0.42, 0.82], [0.85, -0.1, 0.64], [1.5, 0.18, 0.4], [0.35, 0.2, 0.6], [-0.4, 0.22, 0.58]]) circ(x + a * r * (0.94 + 0.06 * q) - d * 0.5, y + b * r - d, s * r * q); } };
// zawijas wiatru: znak krainy
const krWiatr = (x, y, s, m = 1, c = "rgba(255,255,255,.9)") => { ctx.save(); ctx.translate(x, y); ctx.scale(s * m, s); ozLinia(c, 4, () => { ctx.moveTo(-60, 6); ctx.bezierCurveTo(-25, -4, 10, 12, 32, 2); ctx.bezierCurveTo(52, -8, 44, -30, 28, -26); ctx.bezierCurveTo(16, -22, 22, -8, 31, -13); }); ozLinia(c, 3, () => { ctx.moveTo(-38, 17); ctx.bezierCurveTo(-10, 10, 12, 22, 40, 15); }); ctx.restore(); };
// półprzezroczysty obłok: rysowany osobno w całości, dopiero potem nakładany, żeby koła nie robiły ciemniejszych plam
const krZwiewna = (al, f) => {
  const c = document.createElement("canvas"), m = ctx;
  c.width = m.canvas.width; c.height = m.canvas.height;
  ctx = c.getContext("2d"); ctx.setTransform(m.getTransform());
  try { f(); } finally { ctx = m; }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = al; ctx.drawImage(c, 0, 0); ctx.restore();
};
const krOblok = (x, y, r) => { for (const [a, b, s] of [[-2.3, 0.2, 0.34], [-1.5, 0.05, 0.56], [-0.6, -0.2, 0.78], [0.4, -0.3, 0.88], [1.3, -0.02, 0.62], [2.1, 0.18, 0.38]]) circ(x + a * r, y + b * r, s * r); rr(x - 2.6 * r, y, 5.1 * r, 0.52 * r, 0.26 * r); ctx.fill(); };
const krPiorun = (x, y, s, m = 1) => dmIn(x, y, s, 0, () => { ctx.scale(m, 1); dmPoly([[4, 0], [-11, 28], [-2, 27], [-12, 58], [13, 20], [4, 21], [14, 0]], "#F0B545"); dmPoly([[5, 1], [-7, 25], [2, 24], [-7, 47], [9, 18], [0, 19], [9, 1]], "#FFE79A"); });
// ---- budowle ----
const krCzapka = (x, y, r, h, wyg) => { // spiczasty dach wygięty przez wiatr, z zawiniętym czubkiem (bez kopuł – mają nie przypominać znanych budowli)
  const os = (t) => [x + wyg * t ** 2.1, y - h * (t - 0.16 * t ** 4)], sz = (t) => r * ((1 - t) ** 0.86 * 0.93 + 0.07 * (1 - t)), P = (u, t) => { const [a, b] = os(t); return [a + u * sz(t), b + (1 - t) * r * 0.32 * Math.sqrt(Math.max(0, 1 - u * u))]; }, n = 30;
  ctx.fillStyle = OZ.rfDD; ell(x, y + 2, r, r * 0.34);
  [OZ.rfL, OZ.rfLL, OZ.rfL, OZ.rf, OZ.rfD, OZ.rfDD].forEach((c, i) => { const a = -1 + i / 3, b = a + 1 / 3 + (i < 5 ? 0.02 : 0); ctx.fillStyle = c; ctx.beginPath(); for (let k = 0; k <= n; k++) ctx.lineTo(...P(a, k / n)); for (let k = n; k >= 0; k--) ctx.lineTo(...P(b, k / n)); ctx.fill(); });
  for (const t of [0.2, 0.4, 0.58]) for (let i = 0; i < 5; i++) { const a = -0.86 + i * 0.36, m = [a, a + 0.17, a + 0.34]; ozLinia("rgba(74,96,176,.4)", 1.5, () => { ctx.moveTo(...P(m[0], t)); ctx.quadraticCurveTo(...P(m[1], t - 0.09), ...P(m[2], t)); }); }
  const [tx, ty] = os(0.93), q = r * 0.3; // zawijas na czubku
  for (const [c, w, d] of [[OZ.rfD, q * 0.62, 0], [OZ.rfL, q * 0.3, -0.7]]) ozLinia(c, w, () => { ctx.moveTo(tx - q * 0.3, ty + q * 0.4 + d); ctx.bezierCurveTo(tx + q * 0.6, ty - q * 0.9 + d, tx + q * 2.7, ty - q * 0.9 + d, tx + q * 2.5, ty + q * 0.6 + d); ctx.bezierCurveTo(tx + q * 2.3, ty + q * 1.7 + d, tx + q * 1, ty + q * 1.3 + d, tx + q * 1.4, ty + q * 0.45 + d); });
};
const krMur = (x, y, r, h, okna) => dmIn(x, y, 1, 0, () => { // okrągła wieża pałacu
  const ry = r * 0.34; ozWalec(3, r + 4, ry + 2, 7, OZ.st, OZ.stDD, OZ.stL);
  ozWalec(-3, r, ry, h, OZ.st, OZ.stD, OZ.stL); const g = ctx.createLinearGradient(-r, 0, r, 0); g.addColorStop(0, "#FFFDF6"); g.addColorStop(0.4, OZ.st); g.addColorStop(1, "#C4B4C6"); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, -3, r, ry, 0, 0, Math.PI); ctx.lineTo(-r, -h); ctx.lineTo(r, -h); ctx.fill();
  ozCegly(-3, -h, r, r, ry);
  for (const [ox, oy, s] of okna) ozOkno(ox, oy, s);
  ozWalec(-h + 3, r + 5, ry + 1.6, 7, OZ.rfD, OZ.rfDD, OZ.rfL); ozLinia(OZ.stL, 2, () => ctx.ellipse(0, -h - 1, r + 4.4, ry + 1.4, 0, 0.1, 3.04));
});
const krWstega = (x, y, l, c, d) => { ctx.fillStyle = d; ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + l * 0.3, y - 9, x + l * 0.6, y + 9, x + l, y - 3); ctx.lineTo(x + l * 0.9, y + 3); ctx.lineTo(x + l * 0.98, y + 8); ctx.bezierCurveTo(x + l * 0.6, y + 18, x + l * 0.3, y, x, y + 9); ctx.fill(); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + l * 0.3, y - 9, x + l * 0.6, y + 9, x + l, y - 3); ctx.lineTo(x + l * 0.9, y + 3); ctx.bezierCurveTo(x + l * 0.6, y + 13, x + l * 0.3, y - 5, x, y + 5); ctx.fill(); };
const krPalac = (x, y, s) => dmIn(x, y, s, 0, () => { // Pałac Wiatrów: każda wieża inna, dachy wygięte wiatrem, stoi na obłoku
  ctx.fillStyle = "rgba(48,60,120,.22)"; ell(16, 12, 122, 24);
  krMur(50, -20, 21, 112, [[-3, -88, 0.95], [5, -56, 0.8]]); krCzapka(50, -138, 28, 58, 22);
  // mostek między wieżami
  ctx.fillStyle = OZ.stDD; rr(4, -86, 36, 12, 3); ctx.fill(); ctx.fillStyle = OZ.stL; rr(4, -88, 36, 9, 3); ctx.fill(); for (const q of [12, 20, 28]) ozLinia(OZ.stL, 2, () => { ctx.moveTo(q, -88); ctx.lineTo(q, -97); }); ozLinia(OZ.stL, 2.6, () => { ctx.moveTo(6, -98); ctx.lineTo(34, -98); });
  krMur(-22, -10, 32, 142, [[14, -40, 0.9]]); krCzapka(-22, -156, 41, 74, 34); krWstega(12, -140, 46, "#FDD0B0", "#F0A080");
  krMur(-82, 0, 21, 60, [[-4, -34, 1]]); krCzapka(-82, -64, 29, 46, 18);
  // niska sala z arkadami i falistym daszkiem
  ctx.fillStyle = OZ.st; rr(10, -44, 82, 48, 3); ctx.fill(); ctx.fillStyle = "#CFC0CB"; ctx.fillRect(74, -42, 18, 46); ctx.fillStyle = OZ.stL; ctx.fillRect(10, -42, 6, 46);
  for (const a of [28, 50, 72]) { ctx.fillStyle = OZ.stDD; ctx.beginPath(); ctx.moveTo(a - 8.6, 2); ctx.lineTo(a - 8.6, -19); ctx.arc(a, -19, 8.6, Math.PI, 0); ctx.lineTo(a + 8.6, 2); ctx.fill(); ctx.fillStyle = "#7F9BE6"; ctx.beginPath(); ctx.moveTo(a - 6.6, 2); ctx.lineTo(a - 6.6, -18); ctx.arc(a, -18, 6.6, Math.PI, 0); ctx.lineTo(a + 6.6, 2); ctx.fill(); ctx.fillStyle = "#B9CDFA"; ctx.beginPath(); ctx.moveTo(a - 6.6, -4); ctx.lineTo(a - 6.6, -18); ctx.arc(a, -18, 6.6, Math.PI, -0.8); ctx.fill(); }
  ctx.fillStyle = OZ.rfDD; rr(4, -47, 94, 9, 3); ctx.fill(); dmPoly([[4, -40], [20, -64], [84, -64], [98, -40]], OZ.rf); dmPoly([[4, -40], [20, -64], [44, -64], [34, -40]], OZ.rfL); for (let i = 0; i < 8; i++) { ctx.fillStyle = i < 3 ? OZ.rfLL : i < 6 ? OZ.rfL : OZ.rf; ctx.beginPath(); ctx.arc(10 + i * 11.7, -41, 5.9, 0, Math.PI); ctx.fill(); }
  krMur(102, 4, 14, 40, [[-2, -20, 0.8]]); krCzapka(102, -40, 20, 32, 12);
  // wielki wiatraczek na głównej wieży
  ctx.fillStyle = "rgba(70,60,130,.25)"; circ(-18, -98, 33);
  // drzwi, nad nimi zawijas wiatru
  dmIn(-22, 4, 1, 0, () => { for (const [w, yy] of [[30, 12], [24, 7]]) ozWalec(yy, w, w * 0.32, 5, OZ.stD, OZ.stDD, OZ.stL);
    ctx.fillStyle = OZ.stDD; ctx.beginPath(); ctx.moveTo(-17, 3); ctx.lineTo(-17, -25); ctx.arc(0, -25, 17, Math.PI, 0); ctx.lineTo(17, 3); ctx.fill(); ctx.fillStyle = OZ.stL; ctx.beginPath(); ctx.moveTo(-16, 3); ctx.lineTo(-16, -25); ctx.arc(-0.6, -25, 15.5, Math.PI, 0); ctx.lineTo(15, 3); ctx.fill();
    ctx.fillStyle = "#E08F74"; ctx.beginPath(); ctx.moveTo(-12, 3); ctx.lineTo(-12, -25); ctx.arc(0, -25, 12, Math.PI, 0); ctx.lineTo(12, 3); ctx.fill(); ctx.fillStyle = "#F7B48F"; ctx.beginPath(); ctx.moveTo(-10.4, 3); ctx.lineTo(-10.4, -25); ctx.arc(-0.5, -25, 10, Math.PI, -1.57); ctx.lineTo(-0.8, 3); ctx.fill(); ctx.fillRect(1.2, -34, 7, 37); ctx.fillStyle = DM.core; circ(4, -13, 1.6); circ(-3.6, -13, 1.6); });
  // obłok u podstawy
  for (const [a, b, q] of [[-104, 12, 13], [-66, 16, 12], [66, 15, 13], [112, 14, 13]]) krChmura(a, b, q, ["#A9CBEE", "#CDE3F8", "#E6F2FD", "#FFFFFF"]);
});
// wielki wiatraczek na głównej wieży pałacu, wokół (0, 0) – kręci się (31c)
function krWiatraczek() {
  for (let i = 0; i < 8; i++) dmIn(0, 0, 1, i * 0.7854, () => { ctx.fillStyle = i % 2 ? "#E8D9CC" : "#E08F74"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-4, -14, -2, -30, 6, -37); ctx.bezierCurveTo(20, -30, 16, -12, 0, 0); ctx.fill(); ctx.fillStyle = i % 2 ? "#FFFAF0" : "#F7B48F"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-4, -14, -2, -30, 6, -37); ctx.bezierCurveTo(8, -24, 6, -12, 0, 0); ctx.fill(); });
  ctx.fillStyle = DM.coreD; circ(0.6, 1, 6); ctx.fillStyle = DM.core; circ(0, 0, 5.4); ctx.fillStyle = DM.coreL; circ(-1.4, -1.6, 2.2);
}
const krWiezaB = (x, y, s) => dmIn(x, y, s, 0, () => { // wieża burzowa: latarnia z piorunochronem
  ctx.fillStyle = "rgba(40,48,110,.28)"; ell(22, 6, 58, 15);
  ozWalec(5, 48, 17, 7, OZ.stD, OZ.stDD, OZ.st); ozWalec(-2, 39, 13.5, 6, OZ.st, OZ.stD, OZ.stL);
  const g = ctx.createLinearGradient(-28, 0, 28, 0); g.addColorStop(0, OZ.stL); g.addColorStop(0.45, OZ.st); g.addColorStop(1, "#B5A6C4");
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, -8, 28, 10, 0, 0, Math.PI); ctx.lineTo(-18, -98); ctx.lineTo(18, -98); ctx.lineTo(28, -8); ctx.fill();
  for (const [a, b, r0, r1] of [[-32, -46, 25.4, 23.9], [-70, -82, 21.2, 19.8]]) { ctx.fillStyle = OZ.rf; ctx.beginPath(); ctx.ellipse(0, a, r0, 8, 0, Math.PI, 0, true); ctx.lineTo(r1, b); ctx.ellipse(0, b, r1, 7, 0, 0, Math.PI); ctx.fill(); ctx.fillStyle = "rgba(60,62,140,.25)"; ctx.beginPath(); ctx.moveTo(r0 * 0.35, a + 7.5); ctx.lineTo(r0, a); ctx.lineTo(r1, b); ctx.lineTo(r1 * 0.35, b + 6.7); ctx.fill(); }
  ozCegly(-8, -98, 28, 18, 10);
  ctx.fillStyle = OZ.stDD; ctx.beginPath(); ctx.moveTo(-10, 2); ctx.lineTo(-10, -14); ctx.arc(0, -14, 10, Math.PI, 0); ctx.lineTo(10, 2); ctx.fill(); ctx.fillStyle = OZ.rfD; ctx.beginPath(); ctx.moveTo(-8, 2); ctx.lineTo(-8, -14); ctx.arc(0, -14, 8, Math.PI, 0); ctx.lineTo(8, 2); ctx.fill(); ctx.fillStyle = OZ.rf; ctx.fillRect(-6, -17, 4, 19); ctx.fillRect(0, -19, 4, 21); ctx.fillStyle = DM.core; circ(5, -7, 1.3);
  ozOkno(-5, -52, 0.85);
  ozWalec(-94, 28, 9.5, 5, OZ.rfD, OZ.rfDD, OZ.rfL); // galeryjka i przeszklona latarnia
  ctx.fillStyle = "#F4C356"; ctx.fillRect(-14, -124, 28, 24); ell(0, -100, 14, 4.8); ctx.fillStyle = "#FFE9A6"; ctx.fillRect(-14, -124, 13, 23); for (const q of [-14, -5, 5, 14]) ozLinia(OZ.stL, 2.4, () => { ctx.moveTo(q, -124); ctx.lineTo(q, -99 + (Math.abs(q) < 9 ? 3 : 0)); });
  for (let i = 0; i <= 7; i++) { const a = 0.05 + (i / 7) * 3.04, q = Math.cos(a) * 27, w = -99 + Math.sin(a) * 9; ozLinia(OZ.stL, 1.7, () => { ctx.moveTo(q, w); ctx.lineTo(q, w - 9); }); } ozLinia(OZ.stL, 2.3, () => ctx.ellipse(0, -108.5, 27, 9, 0, 0, Math.PI));
  ozPlatki(-125, 18.5, 6.4, 26, 12); ozLinia("#8A6FB4", 3, () => { ctx.moveTo(0, -150); ctx.lineTo(0, -178); }); ctx.fillStyle = DM.coreD; circ(0.8, -179, 6); ctx.fillStyle = DM.core; circ(0, -180, 5.6); ctx.fillStyle = DM.coreL; circ(-1.6, -182, 2.2);
});
const krPret = (x, y, s) => dmIn(x, y, s, 0, () => { ctx.fillStyle = "rgba(40,48,110,.25)"; ell(5, 2, 14, 4); ozWalec(2, 9, 3.6, 5, OZ.st, OZ.stDD, OZ.stL); ozLinia("#6C5AA0", 3.4, () => { ctx.moveTo(0, -4); ctx.lineTo(0, -42); }); ozLinia("#A08FD0", 1.4, () => { ctx.moveTo(-0.7, -4); ctx.lineTo(-0.7, -42); }); for (const q of [-16, -25]) ozLinia(OZ.stL, 3, () => { ctx.moveTo(-3, q); ctx.lineTo(3, q); }); ctx.fillStyle = DM.core; circ(0, -44, 4.4); ctx.fillStyle = DM.coreL; circ(-1.2, -45.4, 1.7); });
const krLatawiec = (x, y, s, a, c, X, Y) => { ozLinia("rgba(255,255,255,.85)", 1.3, () => { ctx.moveTo(X, Y); ctx.quadraticCurveTo((x + X) / 2 + 18, (y + Y) / 2 + 24, x, y); }); dmIn(x, y, s, a, () => { ozLinia(c[2], 1.8, () => { ctx.moveTo(0, 22); ctx.bezierCurveTo(-12, 32, 10, 40, -4, 54); }); for (const [q, w] of [[-3, 32], [3, 41], [-3, 52]]) { ctx.fillStyle = c[0]; ell(q - 3, w, 4, 2.2, 0.5); ell(q + 3, w, 4, 2.2, -0.5); } dmPoly([[0, -20], [-16, -2], [0, 24], [16, -2]], c[1]); dmPoly([[0, -20], [-16, -2], [0, -2]], c[3]); dmPoly([[0, 24], [0, -2], [16, -2]], c[2]); dmPoly([[0, -20], [0, -2], [16, -2]], c[0]); ozLinia("#FFFAF0", 1.4, () => { ctx.moveTo(0, -20); ctx.lineTo(0, 24); ctx.moveTo(-16, -2); ctx.lineTo(16, -2); }); }); };
const krDomek = (x, y, s) => dmIn(x, y, s, 0, () => { // dom kapitana przystani z rękawem wiatru
  ctx.fillStyle = "rgba(48,60,120,.24)"; ell(16, 4, 50, 13); ozWalec(5, 42, 14, 6, OZ.stD, OZ.stDD, OZ.st);
  ozWalec(-2, 31, 11, 40, OZ.st, "#CBBBCB", OZ.stL); ozCegly(-2, -42, 31, 31, 11);
  ctx.fillStyle = OZ.stDD; ctx.beginPath(); ctx.moveTo(-10, 8); ctx.lineTo(-10, -12); ctx.arc(0, -12, 10, Math.PI, 0); ctx.lineTo(10, 8); ctx.fill(); ctx.fillStyle = "#E08F74"; ctx.beginPath(); ctx.moveTo(-8, 8.4); ctx.lineTo(-8, -12); ctx.arc(0, -12, 8, Math.PI, 0); ctx.lineTo(8, 8.4); ctx.fill(); ctx.fillStyle = "#F7B48F"; ctx.fillRect(-6, -17, 4.5, 25); ctx.fillRect(0, -19, 4.5, 27); ctx.fillStyle = DM.core; circ(5, -4, 1.4);
  ozOkno(-20, -14, 0.8); ozOkno(20, -14, 0.8);
  ctx.fillStyle = OZ.rfDD; ell(0, -42, 38, 13.6); ozPlatki(-43, 37.5, 13.4, 34, 14); ctx.fillStyle = DM.core; circ(0, -80, 3.4); ctx.fillStyle = DM.coreL; circ(-1, -81, 1.3);
  ozLinia(OZ.stDD, 2.6, () => { ctx.moveTo(38, 4); ctx.lineTo(38, -74); }); // rękaw wiatru
  for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? "#FFF6EA" : ["#F7B48F", "", "#EFA17E", "", "#E08F74"][i]; const a = 9 - i * 1.1, b = 9 - (i + 1) * 1.1, q = 38 + i * 9, w = -70 + i * 1.5; ctx.beginPath(); ctx.moveTo(q, w - a); ctx.lineTo(q + 9.5, w + 1.5 - b); ctx.lineTo(q + 9.5, w + 1.5 + b); ctx.lineTo(q, w + a); ctx.fill(); }
});
const krPomost = () => { // drewniany pomost wychodzący w chmury; odsunięty od schodów, między nimi zostaje pas ziemi (użytkowniczka, 24.12.2026: „tu jest ciasno”)
  const de = (x, y, w, h, n) => { ctx.fillStyle = "#8C5C58"; rr(x - 2, y + 6, w + 4, h + 4, 3); ctx.fill(); ctx.fillStyle = "#A87060"; rr(x, y, w, h + 3, 3); ctx.fill(); for (let i = 0; i < n; i++) { ctx.fillStyle = ["#DDB08C", "#E8BF9C", "#D3A27E", "#E3B793"][(i * 3) % 4]; rr(x + 1, y + (i * h) / n + 0.8, w - 2, h / n - 1.8, 1.6); ctx.fill(); } };
  for (const [x, y] of [[1481, 400], [1535, 400], [1430, 446], [1508, 450], [1616, 446]]) { ctx.fillStyle = "#7A4F55"; rr(x - 4, y, 8, 46, 3); ctx.fill(); ctx.fillStyle = "#A87060"; rr(x - 4, y, 3.4, 46, 2); ctx.fill(); }
  de(1482, 352, 52, 68, 8); de(1412, 414, 222, 32, 4);
  for (const [x, y] of [[1481, 376], [1535, 376], [1481, 404], [1535, 404], [1415, 418], [1631, 418]]) dmIn(x, y, 1, 0, () => { ozWalec(2, 4, 1.8, 15, "#C99474", "#8C5C58", "#F0CDA8"); });
  for (const x of [1481, 1535]) ozLinia("#FFF1DC", 2, () => { ctx.moveTo(x, 366); ctx.quadraticCurveTo(x, 388, x, 392); });
};
// schody z przodu: szersze u dołu, każdy stopień ma jasny wierzch i ciemny front, po bokach murki ze słupkami
const krSlupki = (x, y0, y1, w0, w1) => { for (const m of [-1, 1]) { const xa = x + m * (w1 / 2), xb = x + m * (w0 / 2), b = 7;
    for (const [px, py, k] of [[xa + (m * b) / 2, y1 + 1, 0.86], [xb + (m * b) / 2, y0 + 5, 1]]) dmIn(px, py, k, 0, () => { ozWalec(0, 6, 2.4, 17, "#F6EEDF", "#B9A8BC", "#FFFAF0"); ozWalec(-15, 7.4, 2.9, 3.4, "#F1E7D8", "#B9A8BC", "#FFFCF5"); ctx.fillStyle = "#6556B0"; circ(0.5, -22, 4.4); ctx.fillStyle = "#9A86E2"; circ(0, -22.6, 4.1); ctx.fillStyle = "#DDD5FA"; circ(-1.3, -24, 1.5); }); } };
const krSchody = (x, y0, y1, w0, w1, n) => {
  const h = (y0 - y1) / n, W = (k) => w1 + (w0 - w1) * k, b = 7;
  dmPoly([[x + w1 / 2 + b, y1 + 8], [x + w1 / 2 + b + 3, y1 + 14], [x + w0 / 2 + b + 11, y0 + 8], [x - w0 / 2 - b + 6, y0 + 10]], "rgba(46,44,110,.28)");
  for (let i = 0; i < n; i++) {
    const y = y1 + i * h, a = W(i / n), c = W((i + 1) / n), t = h * 0.52, g = ctx.createLinearGradient(x - c / 2, 0, x + c / 2, 0), f = ctx.createLinearGradient(0, y + t, 0, y + h + 1);
    g.addColorStop(0, "#FFFCF5"); g.addColorStop(0.6, "#F7EFE1"); g.addColorStop(1, "#E9DDCB"); f.addColorStop(0, "#A08CAF"); f.addColorStop(0.35, "#BCA9BC"); f.addColorStop(1, "#CFBFC4");
    dmPoly([[x - c / 2, y + t], [x + c / 2, y + t], [x + c / 2, y + h + 1], [x - c / 2, y + h + 1]], f); // front stopnia, u góry w cieniu krawędzi
    dmPoly([[x - a / 2, y], [x + a / 2, y], [x + c / 2, y + t], [x - c / 2, y + t]], g); // wierzch
    dmPoly([[x - a / 2, y], [x + a / 2, y], [x + a / 2, y + 1.5], [x - a / 2, y + 1.5]], "rgba(120,100,140,.22)");
    ozLinia("#FFFFFF", 1.3, () => { ctx.moveTo(x - c / 2 + 1, y + t); ctx.lineTo(x + c / 2 - 1, y + t); });
    const q = x + c * [-0.18, 0.16, -0.06, 0.24, -0.26][i % 5]; ozLinia("rgba(150,130,150,.45)", 1, () => { ctx.moveTo(q * 0.985 + x * 0.015, y + 1); ctx.lineTo(q, y + t - 1); ctx.moveTo(q, y + t + 1.5); ctx.lineTo(q, y + h); });
  }
  for (const m of [-1, 1]) { // murki: skośny jasny wierzch, bok i front
    const xa = x + m * (w1 / 2), xb = x + m * (w0 / 2), z = 9;
    dmPoly([[xa, y1 - z + 2], [xa + m * b, y1 - z + 2], [xb + m * b, y0 - z + 3], [xb + m * b, y0 + 4], [xb, y0 + 4], [xa, y1 + 4]], m < 0 ? "#D9CBD0" : "#A896B4");
    dmPoly([[xa, y1 - z], [xa + m * b, y1 - z], [xb + m * b, y0 - z], [xb, y0 - z]], m < 0 ? "#FFFCF5" : "#F1E7D8");
    if (m < 0) dmPoly([[xa, y1 - z], [xb, y0 - z], [xb, y0 + 4], [xb + 1.5, y0 + 2], [xa + 2, y1 + 3]], "#BBA9BE");
  }
};
// ---- ścieżka i włóczka ----
const krLinia = (P) => { const Q = []; for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; for (let t = 0; t < 1; t += 0.02) { const f = (j) => 0.5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t * t * t); Q.push([f(0), f(1)]); } } Q.push(P[P.length - 1]); return Q; };
const krSciezka = (P) => {
  const Q = krLinia(P), kr = (c, w, dy) => ozLinia(c, w, () => Q.forEach(([x, y]) => ctx.lineTo(x, y + dy)));
  kr("rgba(60,80,110,.13)", 42, 2); kr("rgba(60,60,120,.2)", 31, 6); kr("#9C88AE", 29, 4); kr("#C8B9B3", 29, 0);
  let d = 13, nr = 0; for (let i = 1; i < Q.length; i++) { d += Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]); if (d < 12.6) continue; d = 0; nr++; const a = Math.atan2(Q[i][1] - Q[i - 1][1], Q[i][0] - Q[i - 1][0]), z = [1, -1.6, 2, -0.6][nr % 4]; dmIn(Q[i][0], Q[i][1], 1, a, () => { for (const [y, h, c] of [[-13, 12 + z, 0], [z, 12.4 - z, 2]]) { ctx.fillStyle = "#DACCB8"; rr(-5.6, y + 1, 11.2, h, 3); ctx.fill(); ctx.fillStyle = ["#F3EADB", "#F8F1E4", "#EEE4D3", "#F5EDDF"][(nr + c) % 4]; rr(-5.6, y, 11, h - 0.6, 3); ctx.fill(); } }); }
  return Q;
};
const krWloczka = (Q, i0, i1) => { const f = () => { for (let i = i0; i < i1; i++) { const a = Q[i], b = Q[Math.min(Q.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = 4.6 * Math.sin(i * 0.17) + 2 * Math.sin(i * 0.41); ctx.lineTo(a[0] - ((b[1] - a[1]) / l) * w, a[1] + ((b[0] - a[0]) / l) * w); } }; ctx.save(); ctx.translate(0.8, 2); ozLinia("rgba(110,60,70,.35)", 5, f); ctx.restore(); ozLinia("#C95F66", 4.8, f); ozLinia("#F08F8A", 3, f); ctx.save(); ctx.setLineDash([2, 5]); ozLinia("#FFC9BC", 1.6, f); ctx.restore(); };
const krKlebek = (x, y, r) => { ctx.fillStyle = "rgba(60,50,110,.28)"; ell(x + 5, y + r * 0.92, r * 1.1, r * 0.36); ctx.save(); ctx.translate(x, y); weMotekNitki(r, { d: "#C95F66", dd: "#A94A58", s: "#F08F8A", l: "#FFC9BC" }); ctx.restore(); };
// ---- punkty map: gwiazdka ----
const krGwiazda = (x, y, r, on) => { for (const [c, k, dy] of on ? [["#C98A2C", 1.18, 1.4], ["#FFC94A", 1, 0], ["#FFE69A", 0.55, -0.8]] : [["#8A7FB0", 1.18, 1.4], ["#CFC8E6", 1, 0]]) { ctx.fillStyle = ctx.strokeStyle = c; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -1.5708 + i * 0.6283, q = (i % 2 ? 0.5 : 1) * r * k; ctx.lineTo(x + Math.cos(a) * q, y + dy + Math.sin(a) * q); } ctx.closePath(); ctx.fill(); if (k > 0.6) ctx.stroke(); } };
