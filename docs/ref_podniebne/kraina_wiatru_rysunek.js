// Szkic ekranu Krainy Wiatru (nie jest częścią gry): panorama 1920×540 z rysunków gry (td/js) i trzech nowych budowli.
// Uruchomienie: node docs/ref_podniebne/kraina_wiatru_rysunek.js → kraina_wiatru.webp (całość) i kraina_wiatru_telefon.webp (widok z telefonu)
const { chromium } = require("playwright"), path = require("path"), fs = require("fs");
function rysuj(odkryta) { // odkryta: wszystkie mapy otwarte
  CALM = 1; T = 0.6;
  const W = 1920, H = 540, K = 2, C = document.createElement("canvas");
  tdStart(0);
  C.width = W * K; C.height = H * K;
  S = K; dpr = 1; ctx = C.getContext("2d"); ctx.scale(K, K);
  const styl = (n, oz) => { TD.L = TD_LEVELS[n]; tpUstaw(TD.L); if (oz) Object.assign(OZ, oz); },
    BLEKIT = { rf: "#86B4F2", rfL: "#AFD0FA", rfLL: "#DCEBFF", rfD: "#6A93DE", rfDD: "#5570BC", puch: ["#7FA6E6", "#A9C8F6", "#CFE2FD", "#F2F8FF"] },
    BURZA = { rf: "#7C86D8", rfL: "#A3ABEC", rfLL: "#D5D9FB", rfD: "#626BBE", rfDD: "#4A5098" };
  const krzywa = (P, dy) => { const n = P.length; ctx.beginPath(); for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n], z = P[(i + n - 1) % n]; if (!i) ctx.moveTo((z[0] + a[0]) / 2, (z[1] + a[1]) / 2 + dy); ctx.quadraticCurveTo(a[0], a[1] + dy, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + dy); } ctx.closePath(); };
  const lad = (P, sc, barwy, plamy) => {
    // ściana tarasu: brzeg trawy, trzy warstwy fioletowej skały
    const x0 = Math.min(...P.map((p) => p[0])), x1 = Math.max(...P.map((p) => p[0]));
    for (const [c, dy] of [["rgba(80,76,160,.3)", sc + 9], ["#6A65B0", sc], ["#8480C6", sc * 0.8], ["#9C98D8", sc * 0.52], [barwy.e0, 8], [barwy.e1, 5]]) { ctx.fillStyle = c; krzywa(P, dy); ctx.fill(); }
    ctx.save(); krzywa(P, sc); ctx.clip(); // załamania skały i zwisające kępki
    const dol = []; for (let x = x0 + 30, i = 0; x < x1 - 20; x += 34 + 16 * Math.sin(i * 2.3), i++) { let y = 0; for (let k = 250; k < 540; k += 2) if (ctx.isPointInPath(x * K, k * K)) y = k; dol.push([x, y, i]); }
    for (const [x, y, i] of dol) { const h = sc * (0.5 + 0.22 * Math.sin(i * 1.7)), w = 9 + 4 * Math.sin(i * 2.9); dmPoly([[x - w, y - h], [x + w * 0.2, y - h - 3], [x + w * 0.1, y + 2], [x - w * 0.6, y + 2]], "rgba(214,210,246,.34)"); dmPoly([[x + w * 0.2, y - h - 3], [x + w, y - h + 2], [x + w * 0.7, y + 2], [x + w * 0.1, y + 2]], "rgba(70,62,150,.24)"); }
    ctx.restore();
    const g = ctx.createLinearGradient(x0, 0, x1, 0); barwy.g.forEach(([k, c]) => g.addColorStop(k, c));
    ctx.fillStyle = g; krzywa(P, 0); ctx.fill();
    ctx.save(); krzywa(P, 0); ctx.clip();
    for (const [x, y, r, c] of plamy) { const q = ctx.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, c); q.addColorStop(1, c.replace(/[\d.]+\)$/, "0)")); ctx.fillStyle = q; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
    ctx.strokeStyle = "rgba(255,255,255,.42)"; ctx.lineWidth = 5; krzywa(P, 0); ctx.stroke();
    ctx.restore();
  };
  const rabata = (c, L) => { ctx.fillStyle = c; for (const [x, y, r] of L) { ell(x, y, r, r * 0.55); for (let i = 0; i < 14; i++) circ(x + Math.cos(i * 0.449) * r * 0.95, y + Math.sin(i * 0.449) * r * 0.52, r * 0.1 + 2.5); } };
  const deco = (L) => L.forEach(([t, x, y, s, v], i) => {
    if (t !== "krz") { ctx.fillStyle = TS.sh; const q = (DM_SH[t] || 26) * s; ctx.save(); ctx.translate(x + q * 0.45, y + q * 0.12); ctx.rotate(0.16); ell(0, 0, q * 1.35, q * 0.34); ctx.restore(); }
    dmIn(x, y, s, 0, t === "krz" ? () => tpKrz(v, i * 1.3) : () => SKY_DECO[t](v || 0));
    const f = TP_RUCH[t]; if (f && t !== "krz") dmIn(x, y, s, 0, () => f(T, 0, [t, x, y, s, v], i));
  });
  // ---- chmury ----
  const TON = ["#A5D3F6", "#C4E3FA", "#E0F1FD", "#FFFFFF"], BTON = ["#565C9E", "#6B72B6", "#878ECE", "#A9B0E4"];
  const chmura = (x, y, r, P, k0 = 0) => { for (let k = k0; k < 4; k++) { ctx.fillStyle = P[k]; const q = 1 - (k - k0) * 0.13, d = (k - k0) * r * 0.1; for (const [a, b, s] of [[-1.5, 0.16, 0.42], [-0.85, -0.12, 0.62], [0, -0.42, 0.82], [0.85, -0.1, 0.64], [1.5, 0.18, 0.4], [0.35, 0.2, 0.6], [-0.4, 0.22, 0.58]]) circ(x + a * r * (0.94 + 0.06 * q) - d * 0.5, y + b * r - d, s * r * q); } };
  // zawijas wiatru: znak krainy
  const wiatr = (x, y, s, m = 1, c = "rgba(255,255,255,.9)") => { ctx.save(); ctx.translate(x, y); ctx.scale(s * m, s); ozLinia(c, 4, () => { ctx.moveTo(-60, 6); ctx.bezierCurveTo(-25, -4, 10, 12, 32, 2); ctx.bezierCurveTo(52, -8, 44, -30, 28, -26); ctx.bezierCurveTo(16, -22, 22, -8, 31, -13); }); ozLinia(c, 3, () => { ctx.moveTo(-38, 17); ctx.bezierCurveTo(-10, 10, 12, 22, 40, 15); }); ctx.restore(); };
  // ramka krainy: kłęby wzdłuż całego brzegu obrazu, najgrubsze w rogach; od środka błękitne, na zewnątrz białe
  // półprzezroczysty obłok: rysowany osobno w całości, dopiero potem nakładany, żeby koła nie robiły ciemniejszych plam
  const zwiewna = (al, f) => { const c = document.createElement("canvas"), m = ctx; c.width = m.canvas.width; c.height = m.canvas.height; ctx = c.getContext("2d"); ctx.scale(K, K); f(); ctx = m; ctx.save(); ctx.globalAlpha = al; ctx.drawImage(c, 0, 0, c.width / K, c.height / K); ctx.restore(); };
  const oblok = (x, y, r) => { for (const [a, b, s] of [[-2.3, 0.2, 0.34], [-1.5, 0.05, 0.56], [-0.6, -0.2, 0.78], [0.4, -0.3, 0.88], [1.3, -0.02, 0.62], [2.1, 0.18, 0.38]]) circ(x + a * r, y + b * r, s * r); rr(x - 2.6 * r, y, 5.1 * r, 0.52 * r, 0.26 * r); ctx.fill(); };
  const ramka = (x0, y0, x1, y1, q, luz = [], bezMgly = []) => {
    // duże, nierówne kłęby zamiast równej falbanki; największe w rogach. luz – miejsca, gdzie ramka ma być cieńsza [x, y, promień]
    const L = [], M = [1, 0.7, 1.2, 0.82, 0.6, 1.1, 0.76], w = x1 - x0, h = y1 - y0;
    const dod = (x, y, m) => { for (const [a, b, c] of luz) if (Math.hypot(x - a, y - b) < c) m *= 0.76; L.push([x, y, m * q]); };
    for (let i = 0, n = Math.round(w / (q * 1.9)); i < n; i++) { const k = (i + 0.5) / n; dod(x0 + w * k + 10 * Math.sin(i * 2.3), y0 + q * 0.1, M[i % 7]); dod(x0 + w * k + 14 * Math.sin(i * 1.7 + 1), y1 + q * 0.3, M[(i + 3) % 7] * 1.08); }
    for (let i = 0, n = Math.round(h / (q * 1.7)); i < n; i++) { const k = (i + 0.5) / n; dod(x0 - q * 0.45, y0 + h * k, M[(i + 1) % 7]); dod(x1 + q * 0.45, y0 + h * k + 12, M[(i + 4) % 7]); }
    for (const [x, y] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1]]) dod(x, y + (y > y0 ? 6 : -4), 1.75);
    L.sort((a, b) => a[1] - b[1]);
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, sr = (x, y, o) => [x + (x < x0 + 60 ? o : x > x1 - 60 ? -o : 0), y + (y < y0 + 60 ? o : y > y1 - 60 ? -o : 0)];
    // dwie przezroczyste warstwy wchodzą na mapę, potem pełna chmura przy samym brzegu
    for (const [al, k, o] of [[0.24, 1.3, q * 0.56], [0.36, 1.12, q * 0.3]]) zwiewna(al, () => { ctx.fillStyle = "#FFFFFF"; L.forEach(([x, y, r], i) => { if (bezMgly.some(([a, b, c]) => Math.hypot(x - a, y - b) < c)) return; const [a, b] = sr(x, y, o); const g = y < y0 + 20 ? -1 : 1; ctx.save(); ctx.translate(a + 12 * Math.sin(i * 1.9), b + r * (g < 0 ? 0.25 : 0.1)); ctx.scale(1, g); oblok(0, 0, r * k * 0.92); ctx.restore(); }); });
    for (const t of [0, 1, 2, 3]) L.forEach(([x, y, r]) => { ctx.fillStyle = TON[t]; const d = t * r * 0.1, z = 1 - t * 0.13; for (const [a, b, c] of [[-1.5, 0.16, 0.42], [-0.85, -0.12, 0.62], [0, -0.42, 0.82], [0.85, -0.1, 0.64], [1.5, 0.18, 0.4], [0.35, 0.2, 0.6], [-0.4, 0.22, 0.58]]) circ(x + a * r - d * 0.5, y + b * r - d * 0.8, c * r * z); });
  };
  const piorun = (x, y, s, m = 1) => dmIn(x, y, s, 0, () => { ctx.scale(m, 1); dmPoly([[4, 0], [-11, 28], [-2, 27], [-12, 58], [13, 20], [4, 21], [14, 0]], "#F0B545"); dmPoly([[5, 1], [-7, 25], [2, 24], [-7, 47], [9, 18], [0, 19], [9, 1]], "#FFE79A"); });
  // ---- budowle ----
  const czapka = (x, y, r, h, wyg) => { // spiczasty dach wygięty przez wiatr, z zawiniętym czubkiem (bez kopuł – mają nie przypominać znanych budowli)
    const os = (t) => [x + wyg * t ** 2.1, y - h * (t - 0.16 * t ** 4)], sz = (t) => r * ((1 - t) ** 0.86 * 0.93 + 0.07 * (1 - t)), P = (u, t) => { const [a, b] = os(t); return [a + u * sz(t), b + (1 - t) * r * 0.32 * Math.sqrt(Math.max(0, 1 - u * u))]; }, n = 30;
    ctx.fillStyle = OZ.rfDD; ell(x, y + 2, r, r * 0.34);
    [OZ.rfL, OZ.rfLL, OZ.rfL, OZ.rf, OZ.rfD, OZ.rfDD].forEach((c, i) => { const a = -1 + i / 3, b = a + 1 / 3 + (i < 5 ? 0.02 : 0); ctx.fillStyle = c; ctx.beginPath(); for (let k = 0; k <= n; k++) ctx.lineTo(...P(a, k / n)); for (let k = n; k >= 0; k--) ctx.lineTo(...P(b, k / n)); ctx.fill(); });
    for (const t of [0.2, 0.4, 0.58]) for (let i = 0; i < 5; i++) { const a = -0.86 + i * 0.36, m = [a, a + 0.17, a + 0.34]; ozLinia("rgba(74,96,176,.4)", 1.5, () => { ctx.moveTo(...P(m[0], t)); ctx.quadraticCurveTo(...P(m[1], t - 0.09), ...P(m[2], t)); }); }
    const [tx, ty] = os(0.93), q = r * 0.3; // zawijas na czubku
    for (const [c, w, d] of [[OZ.rfD, q * 0.62, 0], [OZ.rfL, q * 0.3, -0.7]]) ozLinia(c, w, () => { ctx.moveTo(tx - q * 0.3, ty + q * 0.4 + d); ctx.bezierCurveTo(tx + q * 0.6, ty - q * 0.9 + d, tx + q * 2.7, ty - q * 0.9 + d, tx + q * 2.5, ty + q * 0.6 + d); ctx.bezierCurveTo(tx + q * 2.3, ty + q * 1.7 + d, tx + q * 1, ty + q * 1.3 + d, tx + q * 1.4, ty + q * 0.45 + d); });
  };
  const mur = (x, y, r, h, okna) => dmIn(x, y, 1, 0, () => { // okrągła wieża pałacu
    const ry = r * 0.34; ozWalec(3, r + 4, ry + 2, 7, OZ.st, OZ.stDD, OZ.stL);
    ozWalec(-3, r, ry, h, OZ.st, OZ.stD, OZ.stL); const g = ctx.createLinearGradient(-r, 0, r, 0); g.addColorStop(0, "#FFFDF6"); g.addColorStop(0.4, OZ.st); g.addColorStop(1, "#C4B4C6"); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, -3, r, ry, 0, 0, Math.PI); ctx.lineTo(-r, -h); ctx.lineTo(r, -h); ctx.fill();
    ozCegly(-3, -h, r, r, ry);
    for (const [ox, oy, s] of okna) ozOkno(ox, oy, s);
    ozWalec(-h + 3, r + 5, ry + 1.6, 7, OZ.rfD, OZ.rfDD, OZ.rfL); ozLinia(OZ.stL, 2, () => ctx.ellipse(0, -h - 1, r + 4.4, ry + 1.4, 0, 0.1, 3.04));
  });
  const flaga = (x, y, m = 1) => { ozLinia(OZ.stDD, 1.6, () => { ctx.moveTo(x, y); ctx.lineTo(x, y - 20); }); ctx.fillStyle = "#F7B48F"; ctx.beginPath(); ctx.moveTo(x, y - 20); ctx.quadraticCurveTo(x + 9 * m, y - 24, x + 20 * m, y - 15); ctx.quadraticCurveTo(x + 9 * m, y - 15, x, y - 9); ctx.fill(); };
  const wstega = (x, y, l, c, d) => { ctx.fillStyle = d; ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + l * 0.3, y - 9, x + l * 0.6, y + 9, x + l, y - 3); ctx.lineTo(x + l * 0.9, y + 3); ctx.lineTo(x + l * 0.98, y + 8); ctx.bezierCurveTo(x + l * 0.6, y + 18, x + l * 0.3, y, x, y + 9); ctx.fill(); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + l * 0.3, y - 9, x + l * 0.6, y + 9, x + l, y - 3); ctx.lineTo(x + l * 0.9, y + 3); ctx.bezierCurveTo(x + l * 0.6, y + 13, x + l * 0.3, y - 5, x, y + 5); ctx.fill(); };
  const palac = (x, y, s) => dmIn(x, y, s, 0, () => { // Pałac Wiatrów: każda wieża inna, dachy wygięte wiatrem, stoi na obłoku
    ctx.fillStyle = "rgba(48,60,120,.22)"; ell(16, 12, 122, 24);
    mur(50, -20, 21, 112, [[-3, -88, 0.95], [5, -56, 0.8]]); czapka(50, -138, 28, 58, 22);
    // mostek między wieżami
    ctx.fillStyle = OZ.stDD; rr(4, -86, 36, 12, 3); ctx.fill(); ctx.fillStyle = OZ.stL; rr(4, -88, 36, 9, 3); ctx.fill(); for (const q of [12, 20, 28]) ozLinia(OZ.stL, 2, () => { ctx.moveTo(q, -88); ctx.lineTo(q, -97); }); ozLinia(OZ.stL, 2.6, () => { ctx.moveTo(6, -98); ctx.lineTo(34, -98); });
    mur(-22, -10, 32, 142, [[14, -40, 0.9]]); czapka(-22, -156, 41, 74, 34); wstega(12, -140, 46, "#FDD0B0", "#F0A080");
    mur(-82, 0, 21, 60, [[-4, -34, 1]]); czapka(-82, -64, 29, 46, 18);
    // niska sala z arkadami i falistym daszkiem
    ctx.fillStyle = OZ.st; rr(10, -44, 82, 48, 3); ctx.fill(); ctx.fillStyle = "#CFC0CB"; ctx.fillRect(74, -42, 18, 46); ctx.fillStyle = OZ.stL; ctx.fillRect(10, -42, 6, 46);
    for (const a of [28, 50, 72]) { ctx.fillStyle = OZ.stDD; ctx.beginPath(); ctx.moveTo(a - 8.6, 2); ctx.lineTo(a - 8.6, -19); ctx.arc(a, -19, 8.6, Math.PI, 0); ctx.lineTo(a + 8.6, 2); ctx.fill(); ctx.fillStyle = "#7F9BE6"; ctx.beginPath(); ctx.moveTo(a - 6.6, 2); ctx.lineTo(a - 6.6, -18); ctx.arc(a, -18, 6.6, Math.PI, 0); ctx.lineTo(a + 6.6, 2); ctx.fill(); ctx.fillStyle = "#B9CDFA"; ctx.beginPath(); ctx.moveTo(a - 6.6, -4); ctx.lineTo(a - 6.6, -18); ctx.arc(a, -18, 6.6, Math.PI, -0.8); ctx.fill(); }
    ctx.fillStyle = OZ.rfDD; rr(4, -47, 94, 9, 3); ctx.fill(); dmPoly([[4, -40], [20, -64], [84, -64], [98, -40]], OZ.rf); dmPoly([[4, -40], [20, -64], [44, -64], [34, -40]], OZ.rfL); for (let i = 0; i < 8; i++) { ctx.fillStyle = i < 3 ? OZ.rfLL : i < 6 ? OZ.rfL : OZ.rf; ctx.beginPath(); ctx.arc(10 + i * 11.7, -41, 5.9, 0, Math.PI); ctx.fill(); }
    mur(102, 4, 14, 40, [[-2, -20, 0.8]]); czapka(102, -40, 20, 32, 12);
    // wielki wiatraczek na głównej wieży
    ctx.fillStyle = "rgba(70,60,130,.25)"; circ(-18, -98, 33);
    for (let i = 0; i < 8; i++) dmIn(-22, -102, 1, i * 0.7854 + 0.2, () => { ctx.fillStyle = i % 2 ? "#E8D9CC" : "#E08F74"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-4, -14, -2, -30, 6, -37); ctx.bezierCurveTo(20, -30, 16, -12, 0, 0); ctx.fill(); ctx.fillStyle = i % 2 ? "#FFFAF0" : "#F7B48F"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-4, -14, -2, -30, 6, -37); ctx.bezierCurveTo(8, -24, 6, -12, 0, 0); ctx.fill(); });
    ctx.fillStyle = DM.coreD; circ(-21.4, -101, 6); ctx.fillStyle = DM.core; circ(-22, -102, 5.4); ctx.fillStyle = DM.coreL; circ(-23.4, -103.6, 2.2);
    // drzwi, nad nimi zawijas wiatru
    dmIn(-22, 4, 1, 0, () => { for (const [w, yy] of [[30, 12], [24, 7]]) ozWalec(yy, w, w * 0.32, 5, OZ.stD, OZ.stDD, OZ.stL);
      ctx.fillStyle = OZ.stDD; ctx.beginPath(); ctx.moveTo(-17, 3); ctx.lineTo(-17, -25); ctx.arc(0, -25, 17, Math.PI, 0); ctx.lineTo(17, 3); ctx.fill(); ctx.fillStyle = OZ.stL; ctx.beginPath(); ctx.moveTo(-16, 3); ctx.lineTo(-16, -25); ctx.arc(-0.6, -25, 15.5, Math.PI, 0); ctx.lineTo(15, 3); ctx.fill();
      ctx.fillStyle = "#E08F74"; ctx.beginPath(); ctx.moveTo(-12, 3); ctx.lineTo(-12, -25); ctx.arc(0, -25, 12, Math.PI, 0); ctx.lineTo(12, 3); ctx.fill(); ctx.fillStyle = "#F7B48F"; ctx.beginPath(); ctx.moveTo(-10.4, 3); ctx.lineTo(-10.4, -25); ctx.arc(-0.5, -25, 10, Math.PI, -1.57); ctx.lineTo(-0.8, 3); ctx.fill(); ctx.fillRect(1.2, -34, 7, 37); ctx.fillStyle = DM.core; circ(4, -13, 1.6); circ(-3.6, -13, 1.6); });
    // obłok u podstawy
    for (const [a, b, q] of [[-104, 12, 13], [-66, 16, 12], [66, 15, 13], [112, 14, 13]]) chmura(a, b, q, ["#A9CBEE", "#CDE3F8", "#E6F2FD", "#FFFFFF"]);
  });
  const wiezaB = (x, y, s) => dmIn(x, y, s, 0, () => { // wieża burzowa: latarnia z piorunochronem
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
  const pret = (x, y, s) => dmIn(x, y, s, 0, () => { ctx.fillStyle = "rgba(40,48,110,.25)"; ell(5, 2, 14, 4); ozWalec(2, 9, 3.6, 5, OZ.st, OZ.stDD, OZ.stL); ozLinia("#6C5AA0", 3.4, () => { ctx.moveTo(0, -4); ctx.lineTo(0, -42); }); ozLinia("#A08FD0", 1.4, () => { ctx.moveTo(-0.7, -4); ctx.lineTo(-0.7, -42); }); for (const q of [-16, -25]) ozLinia(OZ.stL, 3, () => { ctx.moveTo(-3, q); ctx.lineTo(3, q); }); ctx.fillStyle = DM.core; circ(0, -44, 4.4); ctx.fillStyle = DM.coreL; circ(-1.2, -45.4, 1.7); });
  const latawiec = (x, y, s, a, c, X, Y) => { ozLinia("rgba(255,255,255,.85)", 1.3, () => { ctx.moveTo(X, Y); ctx.quadraticCurveTo((x + X) / 2 + 18, (y + Y) / 2 + 24, x, y); }); dmIn(x, y, s, a, () => { ozLinia(c[2], 1.8, () => { ctx.moveTo(0, 22); ctx.bezierCurveTo(-12, 32, 10, 40, -4, 54); }); for (const [q, w] of [[-3, 32], [3, 41], [-3, 52]]) { ctx.fillStyle = c[0]; ell(q - 3, w, 4, 2.2, 0.5); ell(q + 3, w, 4, 2.2, -0.5); } dmPoly([[0, -20], [-16, -2], [0, 24], [16, -2]], c[1]); dmPoly([[0, -20], [-16, -2], [0, -2]], c[3]); dmPoly([[0, 24], [0, -2], [16, -2]], c[2]); dmPoly([[0, -20], [0, -2], [16, -2]], c[0]); ozLinia("#FFFAF0", 1.4, () => { ctx.moveTo(0, -20); ctx.lineTo(0, 24); ctx.moveTo(-16, -2); ctx.lineTo(16, -2); }); }); };
  const domek = (x, y, s) => dmIn(x, y, s, 0, () => { // dom kapitana przystani z rękawem wiatru
    ctx.fillStyle = "rgba(48,60,120,.24)"; ell(16, 4, 50, 13); ozWalec(5, 42, 14, 6, OZ.stD, OZ.stDD, OZ.st);
    ozWalec(-2, 31, 11, 40, OZ.st, "#CBBBCB", OZ.stL); ozCegly(-2, -42, 31, 31, 11);
    ctx.fillStyle = OZ.stDD; ctx.beginPath(); ctx.moveTo(-10, 8); ctx.lineTo(-10, -12); ctx.arc(0, -12, 10, Math.PI, 0); ctx.lineTo(10, 8); ctx.fill(); ctx.fillStyle = "#E08F74"; ctx.beginPath(); ctx.moveTo(-8, 8.4); ctx.lineTo(-8, -12); ctx.arc(0, -12, 8, Math.PI, 0); ctx.lineTo(8, 8.4); ctx.fill(); ctx.fillStyle = "#F7B48F"; ctx.fillRect(-6, -17, 4.5, 25); ctx.fillRect(0, -19, 4.5, 27); ctx.fillStyle = DM.core; circ(5, -4, 1.4);
    ozOkno(-20, -14, 0.8); ozOkno(20, -14, 0.8);
    ctx.fillStyle = OZ.rfDD; ell(0, -42, 38, 13.6); ozPlatki(-43, 37.5, 13.4, 34, 14); ctx.fillStyle = DM.core; circ(0, -80, 3.4); ctx.fillStyle = DM.coreL; circ(-1, -81, 1.3);
    ozLinia(OZ.stDD, 2.6, () => { ctx.moveTo(38, 4); ctx.lineTo(38, -74); }); // rękaw wiatru
    for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? "#FFF6EA" : ["#F7B48F", "", "#EFA17E", "", "#E08F74"][i]; const a = 9 - i * 1.1, b = 9 - (i + 1) * 1.1, q = 38 + i * 9, w = -70 + i * 1.5; ctx.beginPath(); ctx.moveTo(q, w - a); ctx.lineTo(q + 9.5, w + 1.5 - b); ctx.lineTo(q + 9.5, w + 1.5 + b); ctx.lineTo(q, w + a); ctx.fill(); }
  });
  const pomost = () => { // drewniany pomost wychodzący w chmury
    const de = (x, y, w, h, n) => { ctx.fillStyle = "#8C5C58"; rr(x - 2, y + 6, w + 4, h + 4, 3); ctx.fill(); ctx.fillStyle = "#A87060"; rr(x, y, w, h + 3, 3); ctx.fill(); for (let i = 0; i < n; i++) { ctx.fillStyle = ["#DDB08C", "#E8BF9C", "#D3A27E", "#E3B793"][(i * 3) % 4]; rr(x + 1, y + (i * h) / n + 0.8, w - 2, h / n - 1.8, 1.6); ctx.fill(); } };
    for (const [x, y] of [[1423, 400], [1477, 400], [1374, 446], [1450, 450], [1568, 446]]) { ctx.fillStyle = "#7A4F55"; rr(x - 4, y, 8, 46, 3); ctx.fill(); ctx.fillStyle = "#A87060"; rr(x - 4, y, 3.4, 46, 2); ctx.fill(); }
    de(1424, 346, 52, 74, 8); de(1356, 414, 232, 32, 4);
    for (const [x, y] of [[1423, 372], [1477, 372], [1423, 404], [1477, 404], [1359, 418], [1585, 418]]) dmIn(x, y, 1, 0, () => { ozWalec(2, 4, 1.8, 15, "#C99474", "#8C5C58", "#F0CDA8"); });
    for (const x of [1423, 1477]) ozLinia("#FFF1DC", 2, () => { ctx.moveTo(x, 362); ctx.quadraticCurveTo(x, 386, x, 392); });
  };
  // schody z przodu: szersze u dołu, każdy stopień ma jasny wierzch i ciemny front, po bokach murki ze słupkami
  const slupki = (x, y0, y1, w0, w1) => { for (const m of [-1, 1]) { const xa = x + m * (w1 / 2), xb = x + m * (w0 / 2), b = 7;
      for (const [px, py, k] of [[xa + (m * b) / 2, y1 + 1, 0.86], [xb + (m * b) / 2, y0 + 5, 1]]) dmIn(px, py, k, 0, () => { ozWalec(0, 6, 2.4, 17, "#F6EEDF", "#B9A8BC", "#FFFAF0"); ozWalec(-15, 7.4, 2.9, 3.4, "#F1E7D8", "#B9A8BC", "#FFFCF5"); ctx.fillStyle = "#6556B0"; circ(0.5, -22, 4.4); ctx.fillStyle = "#9A86E2"; circ(0, -22.6, 4.1); ctx.fillStyle = "#DDD5FA"; circ(-1.3, -24, 1.5); }); } };
  const schody = (x, y0, y1, w0, w1, n) => {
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
  const linia = (P) => { const Q = []; for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; for (let t = 0; t < 1; t += 0.02) { const f = (j) => 0.5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t * t * t); Q.push([f(0), f(1)]); } } Q.push(P[P.length - 1]); return Q; };
  const sciezka = (P) => {
    const Q = linia(P), kr = (c, w, dy) => ozLinia(c, w, () => Q.forEach(([x, y]) => ctx.lineTo(x, y + dy)));
    kr("rgba(60,80,110,.13)", 42, 2); kr("rgba(60,60,120,.2)", 31, 6); kr("#9C88AE", 29, 4); kr("#C8B9B3", 29, 0);
    let d = 13, nr = 0; for (let i = 1; i < Q.length; i++) { d += Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]); if (d < 12.6) continue; d = 0; nr++; const a = Math.atan2(Q[i][1] - Q[i - 1][1], Q[i][0] - Q[i - 1][0]), z = [1, -1.6, 2, -0.6][nr % 4]; dmIn(Q[i][0], Q[i][1], 1, a, () => { for (const [y, h, c] of [[-13, 12 + z, 0], [z, 12.4 - z, 2]]) { ctx.fillStyle = "#DACCB8"; rr(-5.6, y + 1, 11.2, h, 3); ctx.fill(); ctx.fillStyle = ["#F3EADB", "#F8F1E4", "#EEE4D3", "#F5EDDF"][(nr + c) % 4]; rr(-5.6, y, 11, h - 0.6, 3); ctx.fill(); } }); }
    return Q;
  };
  const wloczka = (Q, i0, i1) => { const f = () => { for (let i = i0; i < i1; i++) { const a = Q[i], b = Q[Math.min(Q.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = 4.6 * Math.sin(i * 0.17) + 2 * Math.sin(i * 0.41); ctx.lineTo(a[0] - ((b[1] - a[1]) / l) * w, a[1] + ((b[0] - a[0]) / l) * w); } }; ctx.save(); ctx.translate(0.8, 2); ozLinia("rgba(110,60,70,.35)", 5, f); ctx.restore(); ozLinia("#C95F66", 4.8, f); ozLinia("#F08F8A", 3, f); ctx.save(); ctx.setLineDash([2, 5]); ozLinia("#FFC9BC", 1.6, f); ctx.restore(); };
  const klebek = (x, y, r) => { ctx.fillStyle = "rgba(60,50,110,.28)"; ell(x + 5, y + r * 0.92, r * 1.1, r * 0.36); ctx.save(); ctx.translate(x, y); weMotekNitki(r, { d: "#C95F66", dd: "#A94A58", s: "#F08F8A", l: "#FFC9BC" }); ctx.restore(); };
  // ---- punkty map ----
  const gwiazda = (x, y, r, on) => { for (const [c, k, dy] of on ? [["#C98A2C", 1.18, 1.4], ["#FFC94A", 1, 0], ["#FFE69A", 0.55, -0.8]] : [["#8A7FB0", 1.18, 1.4], ["#CFC8E6", 1, 0]]) { ctx.fillStyle = ctx.strokeStyle = c; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -1.5708 + i * 0.6283, q = (i % 2 ? 0.5 : 1) * r * k; ctx.lineTo(x + Math.cos(a) * q, y + dy + Math.sin(a) * q); } ctx.closePath(); ctx.fill(); if (k > 0.6) ctx.stroke(); } };
  const punkt = (x, y, nr, nazwa, st, gw) => {
    const z = st === "z", R = st === "t" ? 27 : 23, c = z ? ["#8C86AE", "#C2BDD8", "#DDD9EC"] : st === "t" ? ["#C97A2E", "#FFC65C", "#FFE3A0"] : ["#6556B0", "#9A86E2", "#C9BEF5"];
    ctx.fillStyle = "rgba(60,50,110,.28)"; ell(x + 4, y + 9, R + 4, R * 0.7); ctx.fillStyle = "#FFFAF0"; ell(x, y + 3, R + 5, (R + 5) * 0.7); ctx.fillStyle = c[0]; ell(x, y + 5, R, R * 0.7); ctx.fillStyle = c[1]; ell(x, y, R, R * 0.7); ctx.fillStyle = c[2]; ell(x, y - 0.5, R * 0.78, R * 0.53); ctx.fillStyle = c[1]; ell(x, y + 0.8, R * 0.76, R * 0.5);
    if (z) { ozLinia("#FFFFFF", 2.6, () => ctx.arc(x, y - 3.5, 4.4, Math.PI, 0)); ctx.fillStyle = "#FFFFFF"; rr(x - 6.5, y - 3.5, 13, 10, 2.6); ctx.fill(); }
    else { ctx.fillStyle = st === "t" ? "#7A4A1E" : "#FFFFFF"; ctx.font = TDF(900, 19); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(nr, x, y + 1); }
    if (gw !== undefined) [-1, 0, 1].forEach((i) => gwiazda(x + i * 17, y - 27 - (i ? 0 : 5), i ? 7.4 : 8.6, i + 1 < gw));
    ctx.font = TDF(800, 12.5); ctx.textAlign = "center"; ctx.textBaseline = "middle"; const w = ctx.measureText(nazwa).width + 20; ctx.fillStyle = "rgba(80,66,140,.3)"; rr(x - w / 2, y + 26, w, 20, 10); ctx.fill(); ctx.fillStyle = z ? "rgba(240,238,250,.95)" : "#FFFDF8"; rr(x - w / 2, y + 24, w, 20, 10); ctx.fill(); ctx.fillStyle = z ? "#8A7FB0" : "#4B3F78"; ctx.fillText(nazwa, x, y + 34.5);
  };

  // ================= OBRAZ =================
  styl(0);
  const n = ctx.createLinearGradient(0, 0, 0, H); n.addColorStop(0, "#6DB8F2"); n.addColorStop(0.55, "#8CCBF7"); n.addColorStop(1, "#B4DFFB"); ctx.fillStyle = n; ctx.fillRect(0, 0, W, H);
  const nb = ctx.createLinearGradient(780, 0, 1400, 0); nb.addColorStop(0, "rgba(92,104,190,0)"); nb.addColorStop(0.5, "rgba(92,104,190,.6)"); nb.addColorStop(1, "rgba(92,104,190,0)"); ctx.fillStyle = nb; ctx.fillRect(780, 0, 620, H);
  for (const [x, y, r] of [[500, 112, 40], [1370, 100, 30]]) chmura(x, y, r, TON, 1);
  // zorza za pałacem: zapowiedź następnej krainy
  for (const [x0, y0, dl, fz, c] of [[1500, 128, 400, 0.4, "120,240,200"], [1570, 100, 330, 2.1, "250,170,215"], [1540, 150, 370, 3.6, "150,225,240"]]) for (let i = 0; i < dl; i += 2) { const k = i / dl, a = 0.62 * Math.sin(Math.PI * k) ** 0.8 * (0.72 + 0.28 * Math.sin(i * 0.11 + fz)), y = y0 + 16 * Math.sin(i * 0.021 + fz), h = 84 + 18 * Math.sin(i * 0.05 + fz), q = ctx.createLinearGradient(0, y - h, 0, y + 14); q.addColorStop(0, `rgba(${c},0)`); q.addColorStop(0.75, `rgba(${c},${a})`); q.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = q; ctx.fillRect(x0 + i, y - h, 2.1, h + 14); }
  // morze chmur pod tarasami
  for (const [x, y, r] of [[120, 470, 60], [330, 492, 56], [560, 486, 60], [800, 490, 62], [1010, 478, 66], [1250, 470, 70], [1420, 500, 60], [1650, 440, 74], [1800, 420, 74], [1540, 505, 70], [1860, 380, 60]]) chmura(x, y, r, TON);
  const TR1 = [[64, 250], [104, 186], [200, 160], [330, 170], [460, 152], [600, 140], [740, 152], [860, 150], [1000, 170], [1040, 300], [1030, 476], [880, 488], [700, 456], [540, 464], [380, 456], [220, 466], [100, 446], [58, 360]],
    TR2 = [[846, 262], [868, 214], [846, 176], [890, 134], [960, 138], [1040, 112], [1160, 110], [1290, 112], [1390, 160], [1420, 290], [1410, 424], [1290, 442], [1200, 392], [1110, 408], [1020, 384], [950, 396], [876, 366], [884, 316]],
    TR3 = [[1282, 226], [1306, 192], [1300, 160], [1354, 138], [1440, 146], [1530, 140], [1630, 158], [1760, 160], [1856, 190], [1876, 280], [1826, 360], [1730, 388], [1640, 376], [1550, 378], [1450, 346], [1370, 354], [1300, 322], [1314, 270]];
  // taras 1: łąka i ogród (zieleń przechodzi w miętę)
  lad(TR1, 34, { e0: "#5F9358", e1: "#7DB46C", g: [[0, "#AED07B"], [0.38, "#ABD28A"], [0.62, "#A4D8B4"], [1, "#A5DAC3"]] }, [[330, 300, 190, "rgba(222,240,176,.6)"], [620, 300, 180, "rgba(214,245,226,.55)"], [90, 400, 130, "rgba(106,154,62,.25)"]]);
  rabata("#8DB752", [[120, 200, 62], [200, 190, 40], [90, 300, 34], [160, 326, 84], [262, 338, 42]]);
  rabata("#83C6AE", [[560, 190, 60], [650, 186, 60], [745, 190, 52], [690, 274, 88], [600, 292, 34], [806, 352, 40]]);
  styl(0);
  deco([["krz", 110, 206, 1.2, 0], ["krz", 178, 190, 1, 0], ["krz", 238, 186, 0.7, 1], ["krz", 90, 262, 1, 0], ["ozTulipany", 250, 310, 0.92], ["krz", 96, 300, 1.15, 0], ["ozWiatrak", 172, 336, 1.36], ["krz", 112, 346, 0.95, 1], ["krz", 232, 352, 0.8, 1], ["ozPiwonie", 126, 362, 1.1, 1], ["krz", 90, 368, 0.7, 2], ["ozPiwonie", 214, 364, 1.05, 0], ["krz", 262, 358, 0.55, 2], ["ozDrzewo", 396, 218, 0.95], ["krz", 436, 222, 0.6, 2], ["krz", 350, 188, 0.7, 0]]);
  ctx.fillStyle = TS.fl; for (const [x, y, k] of [[400, 290, 1], [470, 326, 1]]) for (const [a, b, r] of [[0, 0, 3.4], [10, -5, 2.6], [-9, 5, 2.8], [6, 8, 2.2], [18, 3, 2]]) dnBlossom(x + a * k, y + b, r, TS.fl, DM.core);
  styl(1);
  deco([["krz", 560, 184, 1.1, 0], ["krz", 632, 176, 1.25, 0], ["krz", 716, 182, 1.1, 0], ["krz", 786, 196, 0.8, 1], ["krz", 776, 246, 0.95, 0], ["krz", 612, 254, 0.95, 0], ["ozSzklarnia", 694, 284, 1.36], ["krz", 768, 298, 0.8, 1], ["ozPiwonie", 632, 304, 1.1, 0], ["krz", 598, 304, 0.6, 2], ["ozPiwonie", 750, 308, 1.05, 1], ["krz", 842, 340, 0.6, 1], ["ozFontanna", 806, 352, 0.86], ["krz", 772, 362, 0.45, 2], ["dmOne", 540, 268, 1.02], ["dmOne", 568, 282, 0.74], ["dmOne", 512, 284, 0.62], ["krz", 546, 288, 0.5, 2]]);
  // taras 2: burza
  lad(TR2, 44, { e0: "#5D78B8", e1: "#7C98D2", g: [[0, "#9FC4DE"], [0.5, "#93AFE0"], [1, "#9CBCE8"]] }, [[1130, 280, 200, "rgba(196,212,250,.5)"], [1000, 160, 150, "rgba(78,92,170,.4)"], [1290, 180, 130, "rgba(78,92,170,.3)"]]);
  TP_ST.burza = Object.assign({}, TP_ST.mieta, { sh: "rgba(40,48,110,.27)", fol: [["#46589C", "#5265A8", "#6075B6", "#7087C4"], ["#5C72B4", "#6C84C4", "#839BD4", "#9CB3E2"], ["#7A93CE", "#92ABDE", "#ADC3EC", "#CBDCF7"]], fl: "#FFFFFF" });
  TP_ST.pogodne = Object.assign({}, TP_ST.mieta, { sh: "rgba(48,80,130,.24)", fol: [["#4F8FB4", "#5C9DC0", "#6DADCC", "#80BDD8"], ["#66A9C8", "#7BBAD5", "#94CCE0", "#AFDDEB"], ["#88C6DC", "#A2D6E6", "#BEE5F0", "#DCF4F9"]] });
  styl(1, BURZA); TS = TP_ST.burza;
  rabata("#7C95CC", [[1030, 262, 78], [930, 196, 54]]);
  chmura(930, 118, 44, BTON); chmura(1185, 104, 52, BTON); chmura(1062, 92, 50, BTON); 
  piorun(948, 138, 0.95); piorun(1158, 128, 1, -1);
  deco([["krz", 918, 210, 1.05, 0], ["krz", 966, 232, 0.9, 0], ["krz", 1110, 250, 0.9, 0]]);
  wiezaB(1036, 274, 1.02);
  deco([["krz", 982, 280, 0.8, 1], ["krz", 1084, 288, 0.55, 2], ["ozKrysztaly", 940, 300, 0.8], ["krz", 966, 304, 0.45, 2]]);
  pret(884, 268, 1.1);
  for (const [x, y, q] of [[1330, 236, 9], [1346, 243, 6], [1196, 300, 8], [1209, 306, 5], [1262, 288, 7]]) { ctx.fillStyle = TS.sh; ell(x + 3, y + 4, q * 1.2, q * 0.5); dmPebble(x, y, q, q * 0.72); }
  // taras 3: przystań i pałac
  lad(TR3, 48, { e0: "#6FA6CC", e1: "#93C6E4", g: [[0, "#A9CFEF"], [0.4, "#B5DFF2"], [1, "#C6EAF3"]] }, [[1500, 260, 190, "rgba(238,250,255,.6)"], [1720, 340, 170, "rgba(240,252,255,.7)"], [1800, 130, 130, "rgba(120,180,220,.3)"]]);
  styl(1, BLEKIT); TS = TP_ST.pogodne;
  rabata("#93CBE0", [[1398, 190, 60], [1606, 192, 40], [1716, 262, 122], [1822, 206, 34]]);
  latawiec(1512, 94, 0.95, 0.35, ["#F7B48F", "#F09C7C", "#E08F74", "#FDD0B0"], 1476, 208); latawiec(1560, 134, 0.68, -0.25, ["#F9B7C5", "#F095AC", "#D9738F", "#FFD9DF"], 1484, 210);
  deco([["krz", 1338, 178, 0.9, 0], ["krz", 1350, 206, 0.75, 1], ["krz", 1462, 168, 0.7, 0], ["krz", 1586, 180, 0.95, 0], ["krz", 1638, 176, 0.9, 0], ["krz", 1770, 180, 1, 0], ["krz", 1828, 206, 1.05, 0], ["krz", 1552, 192, 0.6, 1]]);
  pret(1480, 228, 0.8); domek(1402, 208, 0.98);
  deco([["krz", 1356, 218, 0.5, 2], ["krz", 1446, 218, 0.5, 2], ["krz", 1574, 258, 0.85, 0], ["krz", 1850, 250, 0.8, 0]]);
  pomost();
  styl(0); const bal = (x, y, s) => dmIn(x, y, s, 0, ozBalonGora); bal(1400, 436, 0.56); Object.assign(OZ, BLEKIT); bal(1556, 436, 0.7);
  // ścieżka: łąka → ogród → schody → burza → schody → przystań → pałac
  const D = [sciezka([[70, 430], [150, 424], [240, 422], [322, 392], [410, 372], [500, 402], [588, 398], [680, 384], [770, 404], [840, 428], [896, 450], [930, 450], [935, 432]]), null, null];
  D[1] = sciezka([[934, 356], [946, 336], [986, 328], [1060, 338], [1130, 326], [1200, 328], [1258, 366], [1304, 406], [1336, 411], [1341, 394]]);
  D[2] = sciezka([[1340, 322], [1390, 292], [1450, 296], [1540, 318], [1620, 342], [1684, 348]]);
  schody(934, 430, 358, 44, 34, 7);  schody(1340, 392, 320, 42, 33, 7);
  { const sch = (x, a, b) => Array.from({ length: 28 }, (_, i) => [x, a + ((b - a) * i) / 28]), N = [...D[0].slice(12), ...sch(934, 432, 356), ...(odkryta ? [...D[1], ...sch(1340, 394, 322), ...D[2]] : D[1].slice(0, 170))],
      R = N.reduce((a, q) => { let p = a[a.length - 1]; for (let d; (d = Math.hypot(q[0] - p[0], q[1] - p[1])) >= 2; ) { p = [p[0] + ((q[0] - p[0]) * 2) / d, p[1] + ((q[1] - p[1]) * 2) / d]; a.push(p); } return a; }, [N[0]]), // punkty co 2 jednostki, żeby fala nitki była wszędzie taka sama
      G = R.map((_, i) => { let a = 0, b = 0, n = 0; for (let k = Math.max(0, i - 7); k <= Math.min(R.length - 1, i + 7); k++) { a += R[k][0]; b += R[k][1]; n++; } return [a / n, b / n]; });
    wloczka(G, 0, G.length); slupki(934, 430, 358, 44, 34); slupki(1340, 392, 320, 42, 33); }
  for (const [x, y, q] of [[1392, 500, 30], [1470, 510, 34], [1556, 500, 32]]) chmura(x, y, q, TON);
  // plan pierwszy: niska zieleń przy przednim brzegu tarasów
  styl(0); deco([["krz", 150, 454, 0.6, 1], ["krz", 190, 459, 0.55, 2], ["ozPiwonie", 222, 460, 1, 0], ["krz", 420, 456, 0.7, 1], ["ozPiwonie", 454, 459, 1, 1]]);
  styl(1); deco([["krz", 690, 456, 0.8, 1], ["krz", 730, 459, 0.6, 2], ["ozPiwonie", 762, 461, 1, 0], ["krz", 994, 456, 0.6, 1]]);
  styl(1, BURZA); TS = TP_ST.burza; deco([["krz", 1012, 381, 0.62, 1], ["krz", 1044, 385, 0.42, 2], ["krz", 1212, 386, 0.5, 2]]);
  // wieloryb krąży nad przełęczą
  ctx.fillStyle = "rgba(40,48,110,.2)"; ell(1240, 288, 56, 10);
  dmIn(1228, 214, 1.6, -0.08, () => SKY_EN.boss({ k: "boss", t: 1, id: 1, hp: 1, max: 1, ph: 0 }, 0));
  zwiewna(0.5, () => { ctx.fillStyle = "#FFFFFF"; [[1076, 448, 28], [1250, 432, 32], [1660, 408, 30], [70, 330, 24]].forEach(([x, y, r]) => oblok(x, y, r)); });
  ramka(0, 0, W, H, 50, [[1700, 0, 200], [1460, 540, 130], [1920, 200, 130]], [[1070, 0, 270], [1700, 0, 260], [1920, 200, 190]]);
  // pałac stoi przed górną ramką, więc jego dachy wystają ponad chmury
  styl(1, BLEKIT); TS = TP_ST.pogodne;
  palac(1712, 278, 1.12);
  deco([["krz", 1592, 292, 0.75, 1], ["krz", 1842, 296, 0.75, 1], ["ozPiwonie", 1626, 304, 1, 1], ["ozPiwonie", 1796, 308, 1.05, 1], ["krz", 1760, 312, 0.45, 2], ["krz", 1828, 312, 0.5, 2]]);
  for (const [x, y, k] of [[1512, 262, 1], [1780, 344, -1]]) for (const [a, b, q] of [[0, 0, 3.2], [10, -4, 2.5], [-9, 4, 2.7], [5, 7, 2.1], [17, 3, 2]]) dnBlossom(x + a * k, y + b, q, "#FFFFFF", DM.core);
  styl(0);
  if (!odkryta) { // zamknięte mapy: obłoki zasłaniają dół, widać zarys i czubki wież
    zwiewna(0.5, () => { ctx.fillStyle = "#FFFFFF"; [[1400, 182, 34], [1490, 170, 30], [1640, 206, 38], [1750, 198, 44], [1830, 222, 30], [1400, 392, 26], [1560, 398, 28]].forEach(([x, y, q]) => oblok(x, y, q)); });
    zwiewna(0.93, () => { for (const [x, y, q] of [[1362, 230, 28], [1500, 236, 30], [1428, 240, 36], [1572, 272, 30], [1640, 284, 36], [1840, 286, 30], [1766, 294, 42], [1700, 300, 32]]) chmura(x, y, q, TON); });
  }
  punkt(322, 390, 1, "Wietrzna łąka", "o", 3); punkt(560, 402, 2, "Ogród dmuchawców", "o", 2); punkt(1130, 328, 3, "Burzowa przełęcz", odkryta ? "o" : "t", odkryta ? 3 : 0);
  if (odkryta) { punkt(1450, 298, 4, "Podniebna przystań", "o", 2); punkt(1684, 354, 5, "Pałac Wiatrów", "t", 0); klebek(1640, 341, 13); }
  else { punkt(1450, 298, 4, "Podniebna przystań", "z"); punkt(1684, 354, 5, "Pałac Wiatrów", "z"); klebek(1084, 326, 13); }
  { const L = TD.L, m = L.mouse, b = L.base; L.mouse = odkryta ? [1740, 356] : [1186, 336]; L.base = [0, 0]; tdGuard(); L.mouse = m; L.base = b; }
  for (const [x, y, z, m] of [[330, 116, 0.62, 1], [740, 108, 0.6, -1]]) wiatr(x, y, z, m, "rgba(255,255,255,.95)");
  const pelny = C.toDataURL("image/webp", 0.93);
  // widok z telefonu: lewa połowa z przyciskami
  const F = document.createElement("canvas"); F.width = 1920; F.height = 1080; const cc = (x0) => { ctx = F.getContext("2d"); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(C, -x0 * 2, 0); ctx.scale(2, 2); };
  cc(700);
  const pl = (x, y, w, h, c, d) => { ctx.fillStyle = d; rr(x, y + 3, w, h, h / 2); ctx.fill(); ctx.fillStyle = c; rr(x, y, w, h, h / 2); ctx.fill(); };
  pl(370, 12, 220, 40, "#FFFDF8", "#C9BEF5"); ctx.fillStyle = "#4B3F78"; ctx.font = TDF(900, 19); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("Kraina Wiatru", 458, 33); gwiazda(543, 32, 7.5, 1); ctx.fillStyle = "#4B3F78"; ctx.font = TDF(800, 13); ctx.fillText("5/15", 570, 33);
  pl(14, 12, 96, 38, "#8F73D6", "#6556B0"); ctx.fillStyle = "#FFF"; ctx.font = TDF(800, 15); ctx.fillText("‹  Wróć", 60, 32);
  for (const [x, m] of [[40, -1], [920, 1]]) { ctx.fillStyle = "#6556B0"; circ(x, 505, 19); ctx.fillStyle = "#8F73D6"; circ(x, 502, 19); ozLinia("#FFF", 4.4, () => { ctx.moveTo(x - 3.5 * m, 494); ctx.lineTo(x + 4.5 * m, 502); ctx.lineTo(x - 3.5 * m, 510); }); }
  // ta sama ramka na zwykłej mapie (Wietrzna łąka)
  const G = document.createElement("canvas"); G.width = 2080; G.height = 1240; ctx = G.getContext("2d"); ctx.scale(2, 2);
  styl(0); Object.assign(OZ, OZ_ROZ, TS.oz); ctx.fillStyle = "#8CCBF7"; ctx.fillRect(0, 0, 1040, 620); ctx.save(); ctx.translate(40, 40);
  skyTopStatic(); TP.big.forEach((it, i) => { const f = TP_RUCH[it[0]]; if (f && it[0] !== "krz") dmIn(it[1], it[2], it[3], 0, () => f(T, 0, it, i)); });
  skyTopDyn && skyTopDyn(); tdGate(...TD.L.gate); tdBase(...TD.L.base); ctx.restore();
  ramka(0, 0, 1040, 620, 46, [[40, 310, 90], [1000, 430, 90], [40, 170, 90], [1000, 170, 90]]); ctx.translate(40, 40); tdGuard();
  return [pelny, F.toDataURL("image/webp", 0.93), G.toDataURL("image/webp", 0.93)];
}
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 960, height: 540 } });
  p.on("pageerror", (e) => console.log("BŁĄD", e.message));
  await p.goto("file://" + path.resolve(__dirname, "../../td/index.html")); await p.waitForTimeout(500);
  const o = await p.evaluate(rysuj, false); o.push((await p.evaluate(rysuj, true))[0]);
  ["kraina_wiatru.webp", "kraina_wiatru_telefon.webp", "kraina_wiatru_ramka_mapy.webp", "kraina_wiatru_odkryta.webp"].forEach((n, i) => fs.writeFileSync(path.join(__dirname, n), Buffer.from(o[i].split(",")[1], "base64")));
  await b.close();
})();
