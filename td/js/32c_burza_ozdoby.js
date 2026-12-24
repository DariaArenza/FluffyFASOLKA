// 32c_burza_ozdoby.js — Little Bean Defense, mapa „Burzowa przełęcz”: ozdoby (SKY_DECO): latarnia, skalne okno z dzwonkami, łapacz piorunów, parasol z chmurką, drzewo na wietrze, rozłupany pień, słój, rękaw, schodki.
// Każda rysuje wokół (0,0) = środek podstawy. Ustawienie – TP_BU (32), części ruchome – 32d. BU_W – dokąd wieje wiatr (32).
const BU_Z = { d: "#E0A040", c: "#FFD766", l: "#FFF3C2" }; // światło błyskawic
const buBlysk = (x, y, s, a) => dmIn(x, y, s, a || 0, () => { dmPoly([[3.4, -13], [-6, 2], [-0.6, 2], [-3.4, 14], [7, -3], [1.4, -3], [7, -13]], BU_Z.d); dmPoly([[2.4, -13], [-6.6, 1.2], [-1.2, 1.2], [-4, 13], [6, -3.6], [0.6, -3.6], [5.6, -13]], BU_Z.c); dmPoly([[2.4, -13], [-6.6, 1.2], [-3.6, 1.2], [4.2, -13]], BU_Z.l); });
const buSwiatlo = (x, y, r, a) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,232,150,${a})`); g.addColorStop(1, "rgba(255,232,150,0)"); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); };
// 1. Burzowa latarnia: wieża z ekranu krainy, domek latarnika, schodki, chorągiewka wiatrowa
function buLatarnia() {
  buSwiatlo(0, -112, 74, 0.6);
  // domek latarnika z prawej, za wieżą
  dmIn(47, -6, 1, 0, () => {
    ozWalec(5, 31, 11, 5, OZ.stD, OZ.stDD, OZ.st);
    ozWalec(0, 24, 8.6, 33, OZ.st, "#B5A6C4", OZ.stL); ozCegly(-2, -32, 24, 24, 9);
    ctx.fillStyle = OZ.rfDD; ell(0, -33, 30, 10.6);
    ozPlatki(-34, 29, 10, 25, 12);
    ozWalec(-56, 4.4, 1.8, 6, OZ.st, OZ.stDD, OZ.stL); // kominek
    for (const [x, y, q] of [[3, -67, 3.6], [8, -73, 4.6], [16, -78, 3.8]]) { ctx.fillStyle = "rgba(236,240,255,.8)"; circ(x, y, q); }
    // okrągłe okno ze światłem
    ctx.fillStyle = OZ.stDD; circ(6, -13, 8.2); ctx.fillStyle = OZ.stL; circ(5.4, -13.6, 7.6); ctx.fillStyle = BU_Z.d; circ(5.6, -13.4, 5.8); ctx.fillStyle = BU_Z.c; circ(5.2, -13.8, 5.2); ctx.fillStyle = BU_Z.l; ell(3.4, -15.6, 2.4, 1.7, -0.6);
    ozLinia(OZ.stL, 1.5, () => { ctx.moveTo(5.4, -19.4); ctx.lineTo(5.4, -7.8); ctx.moveTo(-0.4, -13.6); ctx.lineTo(11.2, -13.6); });
  });
  krWiezaB(0, 0, 1);
  // stopnie przed drzwiami: jasny wierzch, ciemny front
  for (const [y, w] of [[5, 13], [10, 16.5], [15.5, 20]]) { ctx.fillStyle = "#A99BC0"; rr(-w, y + 1.5, 2 * w, 5, 1.6); ctx.fill(); ctx.fillStyle = OZ.stL; rr(-w, y - 1, 2 * w, 3.8, 1.6); ctx.fill(); }
  // liny z lampkami od galeryjki do słupka
  ozLinia("#6C4C68", 3, () => { ctx.moveTo(-51, 6); ctx.lineTo(-51, -30); }); ctx.fillStyle = DM.core; circ(-51, -32, 2.8);
  ozLinia("#6C4C68", 1.1, () => { ctx.moveTo(-26, -104); ctx.quadraticCurveTo(-34, -46, -51, -30); });
  for (const u of [0.24, 0.45, 0.65, 0.84]) { const v = 1 - u, x = v * v * -26 + 2 * v * u * -34 + u * u * -51, y = v * v * -104 + 2 * v * u * -46 + u * u * -30; ctx.fillStyle = BU_Z.d; ell(x + 0.4, y + 4, 2.7, 3.4); ctx.fillStyle = BU_Z.c; ell(x, y + 3.6, 2.3, 3); ctx.fillStyle = BU_Z.l; circ(x - 0.6, y + 2.6, 0.9); }
}
// strzałka na piorunochronie pokazuje, dokąd wieje
const buStrzalka = () => { ctx.save(); ctx.translate(0, -164); ctx.scale(BU_W, 1); ozLinia("#8A6480", 2.4, () => { ctx.moveTo(-14, 0); ctx.lineTo(13, 0); }); dmPoly([[21, 0], [11, -6], [11, 6]], DM.core); dmPoly([[-20, -6], [-11, -6], [-7, 0], [-11, 6], [-20, 6], [-15, 0]], "#F7B48F"); ctx.restore(); };
// 2. Skalne okno: łuk wyrzeźbiony przez wiatr, warstwy skały, dzwonki wiatrowe w środku
const BU_SK = ["#E6D6C2", "#F9F0E0", "#DCCAB9", "#FFF9EE", "#EEE1CF", "#F4E9D8"];
const buLuk = () => {
  ctx.moveTo(-66, 2); ctx.bezierCurveTo(-68, -18, -55, -28, -55, -44); ctx.bezierCurveTo(-55, -58, -70, -62, -68, -80); ctx.bezierCurveTo(-66, -100, -40, -104, -24, -116); ctx.bezierCurveTo(-4, -130, 22, -124, 36, -112); ctx.bezierCurveTo(50, -102, 74, -104, 74, -84); ctx.bezierCurveTo(74, -68, 55, -64, 54, -48); ctx.bezierCurveTo(53, -30, 68, -22, 68, 2); ctx.quadraticCurveTo(50, 9, 28, 5);
  ctx.bezierCurveTo(24, -14, 33, -30, 30, -50); ctx.bezierCurveTo(27, -72, 10, -82, -4, -80); ctx.bezierCurveTo(-24, -78, -32, -58, -30, -42); ctx.bezierCurveTo(-28, -26, -22, -16, -26, 5); ctx.quadraticCurveTo(-48, 9, -66, 2); ctx.closePath();
};
function buOkno() {
  // grubość skały widoczna w otworze
  ctx.save(); ctx.beginPath(); ctx.rect(-32, -84, 66, 92); ctx.clip(); ctx.translate(9, -4); ctx.fillStyle = "#7C709E"; ctx.beginPath(); buLuk(); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); buLuk(); ctx.clip();
  ctx.fillStyle = BU_SK[0]; ctx.fillRect(-90, -140, 180, 160);
  const H = [15, 9, 13, 7, 14, 10, 8, 12, 9, 14, 8, 12]; let y = -134;
  H.forEach((h, i) => { ctx.fillStyle = BU_SK[(i * 5 + 1) % 6]; ctx.beginPath(); const f = (x, o) => o + 3.2 * Math.sin(x * 0.055 + i * 0.9) + 1.6 * Math.sin(x * 0.13 + i); for (let x = -80; x <= 80; x += 5) ctx.lineTo(x, f(x, y)); for (let x = 80; x >= -80; x -= 5) ctx.lineTo(x, f(x, y + h)); ctx.fill(); ozLinia("rgba(142,118,150,.5)", 1.3, () => { for (let x = -80; x <= 80; x += 5) ctx.lineTo(x, f(x, y + h)); }); ozLinia("rgba(255,255,255,.55)", 1.2, () => { for (let x = -80; x <= 80; x += 5) ctx.lineTo(x, f(x, y + h) + 1.6); }); y += h; });
  // światło z lewej, cień z prawej na każdej nodze i pod sklepieniem
  for (const [x0, x1] of [[-68, -24], [26, 70]]) { const g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, "rgba(255,255,255,.42)"); g.addColorStop(0.4, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(84,70,140,.5)"); ctx.fillStyle = g; ctx.fillRect(x0 - 8, -76, x1 - x0 + 16, 90); }
  const g = ctx.createLinearGradient(-50, -120, 60, -60); g.addColorStop(0, "rgba(255,255,255,.4)"); g.addColorStop(0.45, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(84,70,140,.42)"); ctx.fillStyle = g; ctx.fillRect(-90, -140, 180, 64.5);
  ctx.restore();
  // mech na półkach i porosty
  for (const [x, y, q, t] of [[-24, -112, 0.5, 1], [2, -119, 0.34, 2], [38, -108, 0.38, 1], [-58, -88, 0.3, 2], [62, -94, 0.3, 2]]) dmIn(x, y, q, 0, () => { const z = TS.sh; TS.sh = "rgba(60,52,130,.3)"; tpKrz(t, x); TS.sh = z; });
  // głazy u podnóża
  for (const [x, y, q] of [[-62, 4, 9], [-46, 8, 6.4], [62, 5, 10], [45, 9, 6], [30, 6, 4.6]]) { ctx.fillStyle = TS.sh; ell(x + 3, y + q * 0.6, q * 1.25, q * 0.5); dmPebble(x, y, q, q * 0.74); }
}
// dzwonki wiatrowe w oknie: osobno, bo wychylają się z wiatrem (w – kołysanie)
function buDzwonki(w) {
  ctx.save(); ctx.translate(1, -80); ctx.rotate(-0.1 * BU_W + 0.05 * w);
  ozLinia("#5C4A74", 1.6, () => { ctx.moveTo(0, -2); ctx.lineTo(0, 10); }); ozWalec(13, 14, 4.4, 3.4, "#E8B48C", "#B97F6C", "#FBD6B4");
  [[-10, 20], [-5, 27], [0, 23], [5, 29], [10, 18]].forEach(([x, l], i) => { ozLinia("#7D6A98", 0.9, () => { ctx.moveTo(x, 13); ctx.lineTo(x, 18); }); ctx.fillStyle = "#C88A4E"; rr(x - 1.7, 18, 3.9, l, 1.6); ctx.fill(); ctx.fillStyle = i % 2 ? "#FFE3A6" : "#FFD27E"; rr(x - 1.7, 18, 2.6, l, 1.3); ctx.fill(); });
  ctx.restore();
}
// zygzak błyskawicy z rozgałęzieniami: P – punkty, w – grubość na początku
const buPiorun = (P, w, G = []) => { const D = (Q, z, c, k) => { for (let i = 1; i < Q.length; i++) ozLinia(c, Math.max(0.8, z * k * (1 - (0.6 * i) / Q.length)), () => { ctx.moveTo(...Q[i - 1]); ctx.lineTo(...Q[i]); }); }; for (const [c, k] of [["rgba(255,226,130,.35)", 3], [BU_Z.d, 1.5], [BU_Z.c, 1.15], ["#FFFDF0", 0.5]]) { ctx.lineJoin = "round"; D(P, w, c, k); G.forEach((g) => D(g, w * 0.55, c, k)); } };
// 3. Łapacz piorunów: szklana kula z uwięzioną błyskawicą między dwiema cewkami
function buLapacz() { const oz = Object.assign({}, OZ); Object.assign(OZ, { rf: "#5F69B8", rfL: "#8F99DC", rfD: "#4B5299", rfDD: "#383D7D" }); buLapaczR(); Object.assign(OZ, oz); }
function buLapaczR() {
  buSwiatlo(0, -62, 78, 0.6);
  ozWalec(5, 52, 18, 6, OZ.stD, OZ.stDD, OZ.st); ozWalec(-2, 43, 14.6, 6, OZ.st, OZ.stD, OZ.stL);
  // cewki: słup z miodowym drutem, koralowy talerz, złota gałka
  for (const [x, h] of [[-32, 54], [32, 54]]) { ctx.save(); ctx.translate(x, -7); ozWalec(1, 8.6, 3.3, 6, "#6C4C68", "#4C3650", "#A9839B"); ozWalec(-4, 5.4, 2.1, h - 14, "#E0A04E", "#A86A3C", "#FFD98A"); for (let k = 0; k < 9; k++) { ozLinia("#9A5C38", 1.3, () => ctx.ellipse(0, -7 - k * 4, 5.6, 2.1, 0, 0.05, 3.09)); ozLinia("#FFE3A0", 0.9, () => ctx.ellipse(0, -8.2 - k * 4, 5.4, 2, 0, 1.7, 2.9)); } ozWalec(-h + 9, 9.4, 3.6, 3.4, OZ.rf, OZ.rfDD, OZ.rfL); ozWalec(-h + 4, 4, 1.6, 4, "#A9839B", "#6C4C68", "#CDB0BE"); ctx.fillStyle = BU_Z.d; circ(0.6, -h - 4, 5.4); ctx.fillStyle = BU_Z.c; circ(0, -h - 4.6, 5); ctx.fillStyle = BU_Z.l; circ(-1.5, -h - 6.2, 2.1); ctx.restore(); }
  // turkusowa kolumna z obręczami i oknem wskaźnika
  ozWalec(-8, 17, 6.2, 8, OZ.rf, OZ.rfDD, OZ.rfL); ozWalec(-16, 12.5, 4.6, 21, BU_NIEB.c, BU_NIEB.dd, BU_NIEB.l);
  for (const y of [-19, -33]) ozLinia(BU_NIEB.l, 1.8, () => ctx.ellipse(0, y, 12.5, 4.6, 0, 0.1, 3.04));
  ctx.fillStyle = BU_NIEB.dd; circ(0, -21.4, 5.6); ctx.fillStyle = "#FFFAF0"; circ(-0.3, -21.8, 4.6); ozLinia(OZ.rfD, 1.4, () => { ctx.moveTo(-0.3, -21); ctx.lineTo(2.2, -24.4); });
  ozWalec(-36, 17, 6, 4, OZ.st, OZ.stD, OZ.stL);
  // kula: granat burzy, w środku błyskawica i wir chmur
  const y = -62, R = 25, g = ctx.createRadialGradient(-5, y - 6, 2, 0, y, R); g.addColorStop(0, "#FFF6D2"); g.addColorStop(0.3, "#B9A9EC"); g.addColorStop(0.7, "#5F5DB4"); g.addColorStop(1, "#3B3E8A"); ctx.fillStyle = g; circ(0, y, R);
  ctx.save(); ctx.beginPath(); ctx.arc(0, y, R, 0, 7); ctx.clip(); krChmura(-5, y + 21, 12, ["#484B96", "#6268B2", "#8087CC", "#A6ADE6"]); krChmura(9, y - 19, 11, ["#363978", "#484B96", "#5C61AE", "#7880C8"]); buPiorun([[4, y - 15], [-4, y - 6], [3, y - 2], [-6, y + 11], [-3, y + 17]], 3, [[[3, y - 2], [11, y + 3], [9, y + 9]], [[-4, y - 6], [-13, y - 3]]]); ctx.restore();
  ozLinia("rgba(255,255,255,.55)", 1.6, () => ctx.arc(0, y, R - 0.6, 0, 6.283)); ctx.fillStyle = "rgba(255,255,255,.75)"; ell(-12, y - 13, 7, 3.6, -0.8); ctx.fillStyle = "rgba(255,255,255,.4)"; ell(13, y + 13, 4, 2, -0.8);
  ozWalec(-85, 7, 2.6, 4, OZ.rf, OZ.rfDD, OZ.rfL); ozLinia("#6C4C68", 2.6, () => { ctx.moveTo(0, -89); ctx.lineTo(0, -106); }); ctx.fillStyle = BU_Z.d; circ(0.5, -107.4, 4); ctx.fillStyle = BU_Z.c; circ(0, -108, 3.6);
  // iskry przeskakują z cewek na kulę
  buPiorun([[-31, -66], [-27, -72], [-25, -67], [-19, -72]], 2.2); buPiorun([[32, -66], [27, -60], [29, -56], [22, -54]], 2.2);
}
// 4. Parasol wywinięty przez wiatr, pod nim skulona chmurka. Kształt kielicha (ulubiony użytkowniczki), ale miękki jak dach latarni:
// pulchne kliny, falbanka, światło z lewej – bez ciemnych drutów i kantów (te były „jakby z innej beczki”)
function buParasolP() {
  const trzon = () => { ctx.moveTo(8, 0); ctx.quadraticCurveTo(7, -26, 14, -50); }; ozLinia("#6C4C68", 5, trzon); ctx.save(); ctx.translate(-1, 0); ozLinia("#A9839B", 2, trzon); ctx.restore();
  ctx.save(); ctx.translate(14, -48); ctx.rotate(0.3);
  const n = 6, S = -36, R = (k, t) => { const a = Math.PI * (1 - k / n); return [47 * Math.cos(a), S + t * 11 * Math.sin(a) - 3 * Math.abs(Math.cos(a))]; },
    C = [["#FFB394", "#F7845F"], ["#FFFDF6", "#EFE3D3"], ["#FF9C78", "#EC7352"], ["#FFF8EC", "#E6D6C6"], ["#F98C68", "#D9634B"], ["#EFE0D2", "#CDB9BC"]], I = ["#C85A50", "#DCC6C2", "#B94F4C", "#D2BABB", "#A8484A", "#C2A9B0"];
  // wnętrze kielicha: tylne kliny w cieniu
  // najpierw pełne tło wnętrza aż do falbanki – bez niego przy bokach prześwitywała trawa
  for (const [k0, c] of [[0, I[0]], [n / 2, I[n - 1]]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(...R(k0, 1)); for (let k = k0; k < k0 + n / 2; k++) { const a = R(k, 1), b = R(k + 1, 1); ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 6.5, ...b); } ctx.closePath(); ctx.fill(); }
  for (let k = 0; k < n; k++) { const a = R(k, -1), b = R(k + 1, -1); ctx.fillStyle = I[k]; ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(...a); ctx.quadraticCurveTo((a[0] + b[0]) / 2 * 1.04, (a[1] + b[1]) / 2 - 5, ...b); ctx.closePath(); ctx.fill(); ozLinia(I[k], 0.6, () => { ctx.moveTo(0, -14); ctx.lineTo(...b); }); }
  // przednie kliny: brzuszek przy trzonku, brzeg odgięty na zewnątrz
  const bok = ([x, y], w) => (w ? ctx.bezierCurveTo(x * 0.7, -20 + (y - S) * 0.6, x * 0.74, 0, 0, 2) : ctx.bezierCurveTo(x * 0.74, 0, x * 0.7, -20 + (y - S) * 0.6, x, y));
  const obrys = () => { ctx.moveTo(0, 2); bok(R(0, 1)); for (let k = 0; k < n; k++) { const a = R(k, 1), b = R(k + 1, 1); ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 6.5, ...b); } bok(R(n, 1), 1); };
  for (let k = 0; k < n; k++) { const a = R(k, 1), b = R(k + 1, 1), g = ctx.createLinearGradient(0, S, 0, 4); g.addColorStop(0, C[k][0]); g.addColorStop(1, C[k][1]); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 2); bok(a); ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 6.5, ...b); bok(b, 1); ctx.fill(); }
  for (let k = 1; k < n; k++) ozLinia("rgba(150,60,80,.22)", 1.2, () => { ctx.moveTo(0, 2); bok(R(k, 1)); });
  ctx.save(); ctx.beginPath(); obrys(); ctx.clip();
  const g = ctx.createLinearGradient(0, -20, 44, -6); g.addColorStop(0, "rgba(120,50,96,0)"); g.addColorStop(1, "rgba(120,50,96,.32)"); ctx.fillStyle = g; ctx.fillRect(0, -60, 52, 70);
  ctx.fillStyle = "rgba(255,255,255,.5)"; ell(-28, -19, 3.2, 8.4, -0.42); ell(-20, -7, 2.1, 3.4, -0.8); ctx.restore();
  // jasna falbanka na brzegu i miękkie zakończenia klinów
  ozLinia("rgba(255,250,240,.85)", 1.8, () => { ctx.moveTo(...R(0, 1)); for (let k = 0; k < n; k++) { const a = R(k, 1), b = R(k + 1, 1); ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 6.5, ...b); } });
  for (let k = 0; k <= n; k++) { const [x, y] = R(k, 1); ctx.fillStyle = BU_Z.d; circ(x + 0.3, y - 0.2, 2.5); ctx.fillStyle = BU_Z.c; circ(x, y - 0.6, 2.2); ctx.fillStyle = BU_Z.l; circ(x - 0.7, y - 1.3, 0.8); }
  ozWalec(1, 5.4, 2.2, 4.4, "#F7845F", "#B94F4C", "#FFB394");
  ctx.restore();
}
// chmurka tuli się do trzonka
function buParasolCh() {
  krChmura(-14, -9, 21, KR_BTON);
  for (const m of [-1, 1]) { ozLinia("#3E427E", 1.8, () => ctx.arc(m * 7 - 14, -13, 3, 0.25, Math.PI - 0.25)); ctx.fillStyle = "#F2A9C4"; ell(m * 12.4 - 14, -8, 3.2, 2); }
  ozLinia("#3E427E", 1.5, () => ctx.arc(-14, -7.6, 2.1, Math.PI + 0.3, -0.3));
}
// 5. Wielkie drzewo wygięte przez wiatr: korona ułożona w pasma jak chorągiew
// Ruch na wietrze: BU_R.t – czas, BU_R.s – siła (0 = stoi, także przy CALM). Pętla co 4,2 s: pień ugina się, przez koronę biegnie fala, liście odlatują
const BU_R = { t: 0, s: 0 }, BU_OB = 6.2832 / 4.2, buFala = (n, f) => BU_R.s * Math.sin(n * BU_OB * BU_R.t + f);
const buPasmo = (x, y, l, h, c, sd) => { for (const [k, m, d] of [[0, 1, 0], [1, 0.84, -2], [2, 0.56, -4.4], [3, 0.24, -6.4]]) { ctx.fillStyle = c[k]; for (let i = 0; i < 9; i++) { const u = i / 8, q = h * (0.62 + 0.5 * Math.sin(Math.PI * Math.min(1, u * 1.25 + 0.12))) * (1 - 0.55 * u) * m, X = x + l * u + 2.6 * u * buFala(1, sd), Y = y - 7 * Math.sin(u * 2.6) + d + 1.8 * Math.sin(i * 2.3 + sd) + 4.2 * u * buFala(2, sd - 3.4 * u); ell(X, Y, q * 1.25, q * 0.82, -0.1); if (k < 3) for (const a of [-0.55, 0.15, 0.7]) { ctx.save(); ctx.translate(X + q * 0.9, Y + a * q * 0.8); ctx.rotate(a * 0.35 + 0.2 * u * buFala(3, sd - 4 * u + a)); ctx.beginPath(); ctx.moveTo(-4, -2.4); ctx.quadraticCurveTo(5, -2.4, 10 * m + 3, 0.4); ctx.quadraticCurveTo(4, 2.8, -4, 2.4); ctx.fill(); ctx.restore(); } } } };
const BU_DRZ_K = ["#2B6447", "#478A5C", "#74B27A", "#B9DDA6"];
// pień i korona w chwili BU_R.t
function buDrzewoKor() {
  const K = BU_DRZ_K, D = ["#1B4838", "#347050", "#559867", "#86BF86"];
  buPasmo(-2, -57, 62, 14, D, 1); buPasmo(14, -36, 44, 9, D, 4);
  // pień i korzenie
  for (const [c, o, w] of [[TS.bark[2], 0, 1], [TS.bark[0], -1.6, 0.68], [TS.bark[1], -3, 0.3]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-8 * w + o - (w > 0.9 ? 9 : 0), 3); ctx.bezierCurveTo(-8 * w + o, -4, -13 * w + o, -16, -11 * w + o, -28); ctx.bezierCurveTo(-9 * w + o, -44, 2, -52, 15, -62); ctx.lineTo(18, -57); ctx.bezierCurveTo(8 * w, -47, 3 * w + o, -38, 4 * w + o, -26); ctx.bezierCurveTo(5 * w + o, -12, 8 * w + o, -4, 10 * w + o + (w > 0.9 ? 10 : 0), 4); ctx.quadraticCurveTo(0, 7, -8 * w + o, 3); ctx.fill(); }
  for (const P of [[0, -36, 14, -36, 30, -38], [-6, -30, -12, -46, -4, -60], [6, -49, 22, -55, 36, -58]]) { dmLine(P, TS.bark[2], 4.4); dmLine(P.map((v, i) => (i % 2 ? v - 0.8 : v - 0.5)), TS.bark[1], 1.5); }
  ctx.fillStyle = "#4C3650"; ell(-3, -21, 2.6, 4.2); 
  buPasmo(-8, -73, 58, 15, K, 2); buPasmo(8, -52, 46, 9, K, 6);
}
// Koronę rysujemy do pamięci w 42 klatkach pętli (każdą raz, po kolei), bo kilkaset listków w każdej klatce to za dużo dla telefonu; pochylenie i lecące liście są płynne
const BU_DRZ = { k: "", kl: [] }, BU_DRZ_N = 42, BU_DRZ_P = [-36, -106, 128, 12];
function buDrzewoKlatka(sk) {
  const k = Math.round(S * dpr * sk * 100) / 100, [x0, y0, x1, y1] = BU_DRZ_P, n = BU_R.s ? Math.floor((BU_R.t / 4.2) * BU_DRZ_N) % BU_DRZ_N : BU_DRZ_N;
  if (BU_DRZ.k !== k) (BU_DRZ.k = k), (BU_DRZ.kl = []);
  let c = BU_DRZ.kl[n];
  if (!c) {
    c = BU_DRZ.kl[n] = document.createElement("canvas"); c.width = Math.ceil((x1 - x0) * k); c.height = Math.ceil((y1 - y0) * k);
    const main = ctx, t = BU_R.t; ctx = c.getContext("2d"); ctx.setTransform(k, 0, 0, k, -x0 * k, -y0 * k); BU_R.t = (4.2 * n) / BU_DRZ_N;
    try { buDrzewoKor(); } finally { ctx = main; BU_R.t = t; }
  }
  ctx.drawImage(c, x0, y0, c.width / k, c.height / k);
}
function buDrzewo(v, sk = 1.3) {
  const K = BU_DRZ_K;
  ctx.save(); ctx.transform(1, 0, -0.045 * (buFala(1, 0) + 0.35 * buFala(2, 1)), 1, 0, 0);
  buDrzewoKlatka(sk);
  for (const [x, y, a] of [[84, -72, 0.3], [96, -58, -0.2], [78, -46, 0.5], [106, -74, 0.1], [92, -40, -0.3]]) {
    if (!BU_R.s) { ctx.fillStyle = K[2]; ell(x, y, 3.6, 1.6, a); continue; }
    const f = (BU_R.t / 4.2 * 2 + x * 0.137 + y * 0.071 + 9) % 1; ctx.save(); ctx.globalAlpha = Math.min(1, 6 * f, 3 * (1 - f)); ctx.fillStyle = K[2]; ell(x - 22 + 62 * f, y + 5 * Math.sin(6.2832 * f + x) + 10 * f, 3.6, 1.6, a + 4 * f); ctx.restore(); // liść leci z wiatrem
  }
  ctx.restore();
}
// 5b. Pień rozłupany piorunem, w szczelinie jeszcze żar
function buPien() {
  buSwiatlo(1, -22, 34, 0.7);
  const pol = (m) => { ctx.moveTo(m * 1.5, 2); ctx.bezierCurveTo(m * 4, -14, m * 3, -22, m * 8, -34); ctx.lineTo(m * 11, -52 - (m > 0 ? 7 : 0)); ctx.lineTo(m * 15, -44); ctx.lineTo(m * 19, -50); ctx.lineTo(m * 20, -34); ctx.bezierCurveTo(m * 17, -20, m * 15, -10, m * 25, 3); ctx.quadraticCurveTo(m * 12, 8, m * 1.5, 5); ctx.closePath(); };
  dmPoly([[-9, -36], [9, -36], [6, 5], [-6, 5]], "#4C3650"); dmPoly([[-6, -33], [0, -24], [6, -35], [3.4, -8], [3, 4], [-3, 4], [-3, -10]], BU_Z.d); dmPoly([[-3.6, -28], [0, -20], [3.8, -29], [1.8, -8], [1, 2], [-1.6, 2], [-1.6, -10]], BU_Z.l);
  for (const m of [-1, 1]) { ctx.fillStyle = m < 0 ? "#A9839B" : "#7A5874"; ctx.beginPath(); pol(m); ctx.fill(); ctx.save(); ctx.clip(); for (const [a, c] of [[m < 0 ? -21 : 17, m < 0 ? "#C9A9BC" : "#5C4058"], [m < 0 ? -7 : 5, m < 0 ? "#8A6480" : "#94708C"]]) ozLinia(c, 4.4, () => { ctx.moveTo(a - m * 0, -54); ctx.quadraticCurveTo(a - m * 4, -20, a + m * 2, 8); }); for (const [a, b] of [[12, -36], [10, -22], [13, -9]]) ozLinia("rgba(60,38,66,.5)", 1.1, () => { ctx.moveTo(m * a, b); ctx.quadraticCurveTo(m * (a + 2), b + 5, m * (a - 1), b + 10); }); ctx.restore(); }
  for (const [x, y, q] of [[4, -66, 3.4], [9, -74, 4.4], [17, -80, 3.6]]) { ctx.fillStyle = "rgba(214,218,240,.7)"; circ(x, y, q); }
  for (const [x, y] of [[-3, -44], [7, -54], [-8, -56], [3, -39]]) { ctx.fillStyle = BU_Z.c; circ(x, y, 1.2); }
  dmPoly([[26, 4], [47, -3], [49, 1], [30, 8]], "#6C4C68"); dmPoly([[26, 4], [47, -3], [47.6, -1], [28, 6]], "#A9839B"); // odłamek
}
// 6. Słój z błyskawicą – latarnia
function buSloik() {
  buSwiatlo(0, -39, 27, 0.75);
  ozWalec(1, 8, 3.2, 4, OZ.st, OZ.stD, OZ.stL); ctx.fillStyle = "#6C4C68"; ctx.fillRect(-1.9, -26, 3.8, 24); ctx.fillStyle = "#A9839B"; ctx.fillRect(-1.9, -26, 1.6, 24);
  ozWalec(-25, 7, 2.6, 2.4, "#A9839B", "#6C4C68", "#CDB0BE");
  ctx.fillStyle = "rgba(226,240,255,.88)"; rr(-8.4, -46, 16.8, 19, 6); ctx.fill(); ctx.fillStyle = "rgba(255,236,166,.85)"; rr(-6.6, -44, 13.2, 15.4, 5); ctx.fill(); buBlysk(0, -36.4, 0.56, 0);
  ctx.fillStyle = "rgba(255,255,255,.9)"; rr(-6.6, -43.6, 2.2, 10, 1.1); ctx.fill();
  ozWalec(-45, 6.6, 2.4, 3.6, "#E8B48C", "#B97F6C", "#FBD6B4"); ozLinia("#A9839B", 1.5, () => ctx.arc(0, -50, 4.6, Math.PI, 0));
}
// 7. Rękaw wiatrowy przy płytach wiatru: pokazuje kierunek
function buRekaw(t = 0) {
  ozWalec(1, 7, 2.8, 3.6, OZ.st, OZ.stD, OZ.stL); ozLinia("#6C4C68", 3.2, () => { ctx.moveTo(0, -2); ctx.lineTo(0, -50); }); ozLinia("#A9839B", 1.3, () => { ctx.moveTo(-0.7, -2); ctx.lineTo(-0.7, -50); });
  ctx.save(); ctx.translate(0, -46); ctx.scale(BU_W, 1); ctx.rotate(0.9 * (1 - Math.abs(BU_W)));
  for (let i = 0; i < 5; i++) { const a = 7.4 - i * 0.95, b = 7.4 - (i + 1) * 0.95, q = 1 + i * 8, w = 1.7 * Math.sin(i * 1.1 - 5 * t), w2 = 1.7 * Math.sin((i + 1) * 1.1 - 5 * t); dmPoly([[q, w - a], [q + 8.4, w2 - b], [q + 8.4, w2 + b], [q, w + a]], i % 2 ? "#E6D6D2" : "#D9634B"); dmPoly([[q, w - a], [q + 8.4, w2 - b], [q + 8.4, w2 + b * 0.3], [q, w + a * 0.3]], i % 2 ? "#FFF8EE" : "#F98F6B"); }
  ctx.fillStyle = "#B96C68"; ell(1.4, 0, 2.3, 7.4); ctx.restore();
  ctx.fillStyle = DM.core; circ(0, -53, 3); ctx.fillStyle = DM.coreL; circ(-0.9, -54, 1.2);
}
// schody na urwisko
function buSchodki() { krSchody(884, 250, 212, 36, 29, 5); krSlupki(884, 250, 212, 36, 29); }
const buParasol = () => { buParasolP(); buParasolCh(); };
Object.assign(SKY_DECO, { buLatarnia, buOkno, buLapacz, buParasol, buDrzewo, buPien, buSloik, buRekaw, buSchodki });
Object.assign(DM_SH, { buLatarnia: 52, buOkno: 44, buLapacz: 52, buParasol: 34, buDrzewo: 20, buPien: 20, buSchodki: 0.01, buSloik: 8, buRekaw: 8 });
