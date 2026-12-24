// Szkic mapy „Burzowa przełęcz” (Kraina Wiatru 3). NIE jest częścią gry: wczytuje go tylko burzowa_przelecz_rysunek.js po plikach z td/js.
// Po akceptacji: układ i trasa → nowy plik danych jak 24d/24f, ozdoby → nowy plik rysunków, działanie wiatru → 25.
let BU_W = 1; // dokąd wieje wiatr: 1 w prawo, -1 w lewo
TP_ST.burzaM = Object.assign({}, TP_ST.burza, {
  near: ["#A9BEF0", "#9CB2EA"], g: "#AABFF1", gL: "218,231,255", gD: "78,94,176", rim: "#CAD8FB", bed: ["#8FA8E2", "#7C96D6"], sh: "rgba(38,44,112,.27)",
  edge: ["#4E60A8", "#677CC2"], earth: ["#625CA6", "#7C76BE", "#968FD2"], road: "#768CCD",
  leaf: ["#5C72B4", "#839BD4", "#ADC3EC", "#46589C"], stem: ["#4F66AE", "#7F98D6", "#3C4E8E"], bark: ["#77628F", "#9A84AE", "#5C4A74"], bell: ["#F7B48F", "#FDD0B0", "#E08F74"], fl: "#FFFFFF",
  pal: { sky1: "#444A98", sky2: "#7C89D2", sky3: "#B3C1F2", pad: "#E0588F", padD: "#A33468", padIn: "#F7A9C6", plus: "#D94F8C", plusD: "#9C3468" }, cl: ["#5D66B2", "#7580C8", "#98A5DF", "#C0CDF4"],
  oz: { rf: "#F4825F", rfL: "#FBA582", rfLL: "#FFD3B8", rfD: "#D9634B", rfDD: "#A8484A", piw: [["#CDBEDC", "#EADFF0", "#FBF6FC", "#FFFFFF"], ["#D9CBB8", "#F4E9D8", "#FFF9EE", "#FFFFFF"]] },
});
// Paleta mapy (użytkowniczka, 24.12.2026: „nie chcę wszystkiego w jednym kolorze, miejmy 5-kolorową paletę”): 1 błękit – ziemia i krzewy, 2 krem – droga i mury,
// 3 koral – dachy, rękawy, kwiaty, 4 turkus – wiatr, woda, drzewo, 5 miód – światło i drewno. Poza nią: malinowe kręgi (tylko „tu stawiasz wieżę”) i granatowe burzowe chmury.
const BU_TUR = { dd: "#2F8E96", d: "#3FA5A8", c: "#63C6C1", l: "#A5E8DD", ll: "#DDFAF2" };
// ---------- ozdoby ----------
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
  // dzwonki wiatrowe
  ctx.save(); ctx.translate(1, -80); ctx.rotate(-0.1 * BU_W);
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
  ozWalec(-8, 17, 6.2, 8, OZ.rf, OZ.rfDD, OZ.rfL); ozWalec(-16, 12.5, 4.6, 21, BU_TUR.c, BU_TUR.dd, BU_TUR.l);
  for (const y of [-19, -33]) ozLinia(BU_TUR.l, 1.8, () => ctx.ellipse(0, y, 12.5, 4.6, 0, 0.1, 3.04));
  ctx.fillStyle = BU_TUR.dd; circ(0, -21.4, 5.6); ctx.fillStyle = "#FFFAF0"; circ(-0.3, -21.8, 4.6); ozLinia(OZ.rfD, 1.4, () => { ctx.moveTo(-0.3, -21); ctx.lineTo(2.2, -24.4); });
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
function buParasol() {
  ctx.fillStyle = TS.sh; ell(4, 4, 44, 9);
  const trzon = () => { ctx.moveTo(8, 0); ctx.quadraticCurveTo(7, -26, 14, -50); }; ozLinia("#6C4C68", 5, trzon); ctx.save(); ctx.translate(-1, 0); ozLinia("#A9839B", 2, trzon); ctx.restore();
  ctx.save(); ctx.translate(14, -48); ctx.rotate(0.3);
  const n = 6, S = -36, R = (k, t) => { const a = Math.PI * (1 - k / n); return [47 * Math.cos(a), S + t * 11 * Math.sin(a) - 3 * Math.abs(Math.cos(a))]; },
    C = [["#FFB394", "#F7845F"], ["#FFFDF6", "#EFE3D3"], ["#FF9C78", "#EC7352"], ["#FFF8EC", "#E6D6C6"], ["#F98C68", "#D9634B"], ["#EFE0D2", "#CDB9BC"]], I = ["#C85A50", "#DCC6C2", "#B94F4C", "#D2BABB", "#A8484A", "#C2A9B0"];
  // wnętrze kielicha: tylne kliny w cieniu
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
  // chmurka tuli się do trzonka
  krChmura(-14, -9, 21, KR_BTON);
  for (const m of [-1, 1]) { ozLinia("#3E427E", 1.8, () => ctx.arc(m * 7 - 14, -13, 3, 0.25, Math.PI - 0.25)); ctx.fillStyle = "#F2A9C4"; ell(m * 12.4 - 14, -8, 3.2, 2); }
  ozLinia("#3E427E", 1.5, () => ctx.arc(-14, -7.6, 2.1, Math.PI + 0.3, -0.3));
}
// 5. Wielkie drzewo wygięte przez wiatr: korona ułożona w pasma jak chorągiew
// Ruch na wietrze: BU_R.t – czas, BU_R.s – siła (0 = stoi, także przy CALM). Pętla co 4,2 s: pień ugina się, przez koronę biegnie fala, liście odlatują
const BU_R = { t: 0, s: 0 }, BU_OB = 6.2832 / 4.2, buFala = (n, f) => BU_R.s * Math.sin(n * BU_OB * BU_R.t + f);
const buPasmo = (x, y, l, h, c, sd) => { for (const [k, m, d] of [[0, 1, 0], [1, 0.84, -2], [2, 0.56, -4.4], [3, 0.24, -6.4]]) { ctx.fillStyle = c[k]; for (let i = 0; i < 9; i++) { const u = i / 8, q = h * (0.62 + 0.5 * Math.sin(Math.PI * Math.min(1, u * 1.25 + 0.12))) * (1 - 0.55 * u) * m, X = x + l * u + 2.6 * u * buFala(1, sd), Y = y - 7 * Math.sin(u * 2.6) + d + 1.8 * Math.sin(i * 2.3 + sd) + 4.2 * u * buFala(2, sd - 3.4 * u); ell(X, Y, q * 1.25, q * 0.82, -0.1); if (k < 3) for (const a of [-0.55, 0.15, 0.7]) { ctx.save(); ctx.translate(X + q * 0.9, Y + a * q * 0.8); ctx.rotate(a * 0.35 + 0.2 * u * buFala(3, sd - 4 * u + a)); ctx.beginPath(); ctx.moveTo(-4, -2.4); ctx.quadraticCurveTo(5, -2.4, 10 * m + 3, 0.4); ctx.quadraticCurveTo(4, 2.8, -4, 2.4); ctx.fill(); ctx.restore(); } } } };
function buDrzewo() {
  const K = ["#2C7D6E", "#4FAE90", "#8AD7B2", "#D2F6DF"], D = ["#1F6260", "#358A7A", "#5DB595", "#97DDB9"];
  ctx.save(); ctx.transform(1, 0, -0.045 * (buFala(1, 0) + 0.35 * buFala(2, 1)), 1, 0, 0);
  buPasmo(-2, -57, 62, 14, D, 1); buPasmo(14, -36, 44, 9, D, 4);
  // pień i korzenie
  for (const [c, o, w] of [[TS.bark[2], 0, 1], [TS.bark[0], -1.6, 0.68], [TS.bark[1], -3, 0.3]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-8 * w + o - (w > 0.9 ? 9 : 0), 3); ctx.bezierCurveTo(-8 * w + o, -4, -13 * w + o, -16, -11 * w + o, -28); ctx.bezierCurveTo(-9 * w + o, -44, 2, -52, 15, -62); ctx.lineTo(18, -57); ctx.bezierCurveTo(8 * w, -47, 3 * w + o, -38, 4 * w + o, -26); ctx.bezierCurveTo(5 * w + o, -12, 8 * w + o, -4, 10 * w + o + (w > 0.9 ? 10 : 0), 4); ctx.quadraticCurveTo(0, 7, -8 * w + o, 3); ctx.fill(); }
  for (const P of [[0, -36, 14, -36, 30, -38], [-6, -30, -12, -46, -4, -60], [6, -49, 22, -55, 36, -58]]) { dmLine(P, TS.bark[2], 4.4); dmLine(P.map((v, i) => (i % 2 ? v - 0.8 : v - 0.5)), TS.bark[1], 1.5); }
  ctx.fillStyle = "#4C3650"; ell(-3, -21, 2.6, 4.2); 
  buPasmo(-8, -73, 58, 15, K, 2); buPasmo(8, -52, 46, 9, K, 6);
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
// 5c. Góry ulepione z jednej bryły (słupy „jak z Minecrafta” i płaskie góry „jak tektura” odrzucone 24.12.2026):
// wysokość h(x, z) → rzut 3/4 (ekran y = z − h) → światło z lewej policzone z nachylenia, zagłębienia ciemniejsze, trawa na łagodnych stokach
const buSmax = (a, b, k) => { const t = Math.max(0, Math.min(1, 0.5 + (0.5 * (a - b)) / k)); return b + (a - b) * t + k * t * (1 - t); };
// kopa: środek, promienie, wysokość, ziarno fałd; f – siła fałd
const buKopa = (x, z, cx, cz, rx, rz, H, sd, f = 1) => {
  const dx = (x - cx) / rx, dz = (z - cz) / rz, r = Math.sqrt(dx * dx + dz * dz + 0.006); if (r > 2.4) return -90;
  const a = Math.atan2(dz, dx) + 0.34 * Math.sin(r * 4.2 + sd), m = Math.min(1, r * 2.2),
    p = 1 - r * (1 + f * m * (0.12 * Math.sin(3 * a + sd) + 0.09 * Math.sin(5 * a + sd * 2.3) + 0.055 * Math.sin(9 * a + sd * 1.7)));
  return p <= 0 ? 70 * p : H * (0.45 * p * p * (3 - 2 * p) + 0.55 * Math.pow(p, 1.4));
};
// górski potok: koryto w układzie ziemi (x zależnie od z), wypływa zza przełęczy między szczytami i rozszerza się ku widzowi; zwraca [odległość od środka, pół szerokości]
const buPotok = (x, z) => { const t = Math.max(0, Math.min(1, (z - 84) / 88)); return [x - (70 - 40 * Math.pow(t, 0.9) + 5.4 * Math.sin(t * 9.4) * (0.45 + 0.55 * t)), 1.5 + 4.6 * t]; };
const BU_BRYLY = [
  { x0: -42, x1: 350, z0: 20, z1: 222, h: (x, z) => { // lewa góra: szczyt, ramię w prawo, koryto potoku
    let h = buKopa(x, z, 140, 84, 142, 46, 106, 0.6); h = buSmax(h, buKopa(x, z, 6, 112, 100, 58, 66, 2.1), 16); const [d, w] = buPotok(x, z); const t = Math.max(0, Math.min(1, (z - 84) / 82)), T = 50 * Math.pow(1 - t, 1.15), m = z < 84 ? 0 : Math.exp(-((d / (w * 1.5 + 5)) ** 2)); return h + (T - h) * m; }, woda: buPotok },
  { x0: 632, x1: 1002, z0: 16, z1: 268, h: (x, z) => { // prawa góra, z niej wyrasta półka latarni
    let h = buKopa(x, z, 934, 104, 150, 62, 112, 3.3); h = buSmax(h, buKopa(x, z, 772, 66, 110, 30, 50, 1.2, 0.7), 14);
    const kr = 246 - 0.0052 * (x - 888) ** 2 + 2.4 * Math.sin(x * 0.09) + 1.4 * Math.sin(x * 0.21), b = Math.min(kr - z, (x - 822 - Math.max(0, 176 - z) * 0.9 - 2 * Math.sin(z * 0.12)) * 1.1, z - 84), t = Math.max(0, Math.min(1, b / 13)); // odległość od brzegu półki
    return buSmax(h, b < 0 ? 5 * b : 32 * t * t * (3 - 2 * t), 6); } },
];
const buHex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
// barwa z listy: łagodne pasma (glina), nie ciągły gradient
const buTon = (P, v) => { const n = P.length - 1, u = Math.max(0, Math.min(0.9999, v)) * n, i = Math.floor(u), f = u - i, w = 0.45 * f + 0.55 * Math.max(0, Math.min(1, (f - 0.3) / 0.4)); return P[i].map((a, k) => a + (P[i + 1][k] - a) * w); };
const BU_BRC = {};
function buBryla(n) {
  const B = BU_BRYLY[n], key = n + TS.g; if (BU_BRC[key]) return BU_BRC[key];
  const G = 2, K = 4, w = (B.x1 - B.x0) * G + 1, d = (B.z1 - B.z0) * G + 1, A = new Float32Array(w * d);
  for (let j = 0; j < d; j++) for (let i = 0; i < w; i++) A[j * w + i] = B.h(B.x0 + i / G, B.z0 + j / G);
  const at = (gx, gz) => { gx = Math.max(0, Math.min(w - 1.001, gx)); gz = Math.max(0, Math.min(d - 1.001, gz)); const i = gx | 0, j = gz | 0, u = gx - i, v = gz - j, o = j * w + i; return (A[o] * (1 - u) + A[o + 1] * u) * (1 - v) + (A[o + w] * (1 - u) + A[o + w + 1] * u) * v; };
  const Y0 = -40, H = (B.z1 - Y0) * K, W = (B.x1 - B.x0) * K, C = document.createElement("canvas"); C.width = W; C.height = H;
  const cx = C.getContext("2d"), I = cx.createImageData(W, H), D = I.data,
    R = ["#3F4785", "#525B9C", "#6A74B4", "#8791CC", "#A5AEE0", "#C6CDF2"].map(buHex), Z = [TS.edge[0], TS.edge[1], TS.laka, TS.g, TS.near[0]].map(buHex);
  for (let px = 0; px < W; px++) {
    let top = H; const gx = (px / K) * G, X = B.x0 + px / K;
    for (let q = (B.z1 - B.z0) * K * 2 - 1; q >= 0; q--) {
      const gz = (q / (K * 2)) * G, h = at(gx, gz), z = B.z0 + gz / G; if (h < 0.4) { top = Math.min(top, Math.round((z - Y0) * K)); continue; }
      const y = Math.round((z - h - Y0) * K); if (y >= top || y < 0) continue;
      const hx = (at(gx + 2, gz) - at(gx - 2, gz)) / 2, hz = (at(gx, gz + 2) - at(gx, gz - 2)) / 2, l = Math.sqrt(hx * hx + hz * hz + 1), nz = 1 / l;
      const ao = (at(gx + 12, gz) + at(gx - 12, gz) + at(gx, gz + 12) + at(gx, gz - 12)) / 4 - h; // > 0 zagłębienie, < 0 grzbiet
      const s = (0.6 * hx - 0.3 * hz + 0.62) / l, fa = 2.2 * Math.sin(X * 0.09 + 1) + 1.2 * Math.sin(X * 0.23), v = 0.06 + 0.78 * s - 0.05 * Math.max(-3, Math.min(5, ao));
      const tr = hz < 0.3 && (!n || z > 72) && ((n && X > 818 && nz > 0.8 && h < 44) || h + fa < 7), c = tr ? buTon(Z, 0.3 + 0.62 * s - 0.03 * Math.max(-2, Math.min(5, ao))) : buTon(R, v);
      if (!n && X < 66 && z < 92 && h < 9) continue; // trawa z tyłu góry nie wychodzi na niebo
      if (B.woda) { // woda wtopiona w zbocze: ciemny brzeg, błękit, smugi i piana wzdłuż nurtu
        const [d0, w0] = B.woda(X, z), u = d0 / w0;
        if (Math.abs(u) < 1.35 && z > 87) { const f = z - h, m = Math.sin(u * 6 + 0.7 * Math.sin(f * 0.11)) + 0.7 * Math.sin(f * 0.23 + u * 3), k = Math.abs(u) > 1 ? buHex("#454D92") : Math.abs(u) > 0.78 ? buHex(BU_NIEB.d) : m > 1.05 ? [255, 255, 255] : m > 0.35 ? buHex(BU_NIEB.l) : buHex(BU_NIEB.c); for (let q2 = 0; q2 < 3; q2++) c[q2] = k[q2]; }
      }
      const a = Math.min(1, h / 2.2) * 255, dol = y < top - 1 ? top : y + 1;
      for (let Y = y; Y < dol; Y++) { const o = (Y * W + px) * 4; D[o] = c[0]; D[o + 1] = c[1]; D[o + 2] = c[2]; D[o + 3] = a; }
      top = y;
    }
  }
  cx.putImageData(I, 0, 0); return (BU_BRC[key] = { C, x: B.x0, y: Y0, w: B.x1 - B.x0, h: H / K });
}
const buBrylaRys = (n) => { const b = buBryla(n); ctx.drawImage(b.C, b.x, b.y, b.w, b.h); };
// zaokrąglony kamień w barwie gór
const buKamien = (x, y, q) => { ctx.fillStyle = TS.sh; ell(x + q * 0.35, y + q * 0.45, q * 1.25, q * 0.55); ctx.fillStyle = "#5D66A6"; ctx.beginPath(); ctx.moveTo(x - q, y + q * 0.35); ctx.bezierCurveTo(x - q * 1.05, y - q * 0.4, x - q * 0.4, y - q * 0.85, x + q * 0.15, y - q * 0.75); ctx.bezierCurveTo(x + q * 0.85, y - q * 0.62, x + q * 1.1, y, x + q * 0.95, y + q * 0.38); ctx.quadraticCurveTo(x, y + q * 0.75, x - q, y + q * 0.35); ctx.fill(); ctx.fillStyle = "#838CC6"; ctx.beginPath(); ctx.moveTo(x - q * 0.92, y + q * 0.2); ctx.bezierCurveTo(x - q * 0.95, y - q * 0.4, x - q * 0.35, y - q * 0.8, x + q * 0.15, y - q * 0.72); ctx.quadraticCurveTo(x + q * 0.1, y - q * 0.1, x - q * 0.15, y + q * 0.45); ctx.quadraticCurveTo(x - q * 0.6, y + q * 0.45, x - q * 0.92, y + q * 0.2); ctx.fill(); ctx.fillStyle = "#AEB6E2"; ell(x - q * 0.32, y - q * 0.42, q * 0.34, q * 0.17, -0.4); };
// dalekie szczyty za horyzontem: im dalej, tym jaśniejsze i niższe, u dołu giną we mgle
function buDal() {
  // widać je tylko nad linią horyzontu
  ctx.save(); ctx.beginPath(); ctx.moveTo(165, -60); ctx.lineTo(165, 13); for (const [x, y] of [[300, 7.6], [340, 7.2], [400, 8.2], [460, 10], [560, 12], [660, 12], [760, 11], [840, 11]]) ctx.lineTo(x, y); ctx.lineTo(840, -60); ctx.clip();
  for (const [c, m, P] of [["150,162,224", "188,200,244", [[318, -14, 70], [404, -24, 76], [206, -20, 84], [684, -27, 92], [770, -12, 60]]], ["118,130,200", "170,184,236", [[320, -7, 54], [448, -10, 60], [630, -9, 62], [728, -12, 60]]]]) for (const [x, y, w] of P) {
    const kszt = (a) => { ctx.beginPath(); ctx.moveTo(x - w, 20); ctx.bezierCurveTo(x - w * 0.55, 16, x - w * 0.34, y + 6, x - w * 0.08, y); ctx.quadraticCurveTo(x, y - 3, x + w * 0.1, y + 2); if (a) { ctx.bezierCurveTo(x + w * 0.02, y + 16, x + w * 0.16, y + 20, x + w * 0.02, 20); } else { ctx.bezierCurveTo(x + w * 0.36, y + 10, x + w * 0.5, 15, x + w, 20); } ctx.closePath(); };
    for (const [a, k] of [[0, c]]) { const g = ctx.createLinearGradient(0, y, 0, 18); g.addColorStop(0, `rgba(${k},${a ? 0.75 : 1})`); g.addColorStop(0.55, `rgba(${k},0.9)`); g.addColorStop(1, `rgba(${m},0.9)`); ctx.fillStyle = g; kszt(a); ctx.fill(); }
  }
  ctx.restore();
}
// burzowe światło: chłodny cień chmur od góry i w dolnych rogach, środek zostaje jasny
function buCien() {
  const g = ctx.createLinearGradient(0, 10, 0, 190); g.addColorStop(0, "rgba(44,52,132,0)"); g.addColorStop(0.14, "rgba(44,52,132,.3)"); g.addColorStop(1, "rgba(44,52,132,0)"); ctx.fillStyle = g; ctx.fillRect(-60, 10, 1080, 180);
  for (const [x, y, q, a] of [[0, 540, 250, 0.3], [960, 540, 230, 0.3], [480, 590, 230, 0.2]]) { const k = ctx.createRadialGradient(x, y, 10, x, y, q); k.addColorStop(0, `rgba(44,52,132,${a})`); k.addColorStop(1, "rgba(44,52,132,0)"); ctx.fillStyle = k; ctx.fillRect(-60, y - q, 1080, 2 * q); }
}
// snop światła latarni: szeroki i miękki, w stronę przełęczy
function buSnop() {
  for (const [a, b, al] of [[-34, 62, 0.3], [-14, 40, 0.34]]) { const g = ctx.createLinearGradient(880, 0, 560, 0); g.addColorStop(0, `rgba(255,236,170,${al * 1.7})`); g.addColorStop(0.45, `rgba(255,236,170,${al * 0.7})`); g.addColorStop(1, "rgba(255,236,170,0)"); dmPoly([[876, 74], [560, a], [560, b], [876, 88]], g); }
}
// liście gnane wiatrem nad trawą (tylko tam, gdzie wolno: poza drogą i kręgami)
function buLiscie() { for (const [x, y, a] of [[572, 24, 0.2], [642, 40, -0.3], [536, 160, 0.4], [560, 176, -0.2], [606, 160, 0.2], [668, 178, -0.4], [735, 262, 0.3], [474, 330, -0.2], [500, 346, 0.4], [540, 366, 0.1], [330, 420, 0.3], [352, 402, -0.3], [860, 350, 0.3], [884, 330, -0.2], [640, 372, 0.2], [664, 362, -0.3], [470, 400, 0.2], [520, 384, -0.3], [430, 506, 0.3], [470, 514, -0.2], [640, 512, 0.2]]) { if (!tpFree(x, y) || !tpFree(x, y - 9) || !tpFree(x, y + 9)) continue; ctx.fillStyle = TS.sh; ell(x + 1.5, y + 4, 3.6, 1.3, a); ctx.fillStyle = TS.fol[1][1]; ell(x, y, 4.2, 1.9, a); ctx.fillStyle = TS.fol[2][2]; ell(x - 0.4, y - 0.6, 3.2, 0.9, a); } }
// pędy zwisające z dolnego brzegu mapy przed chmurami
function buZwis() {
  for (const [x, y, l, m] of [[-26, -2, 20, -1], [-15, 1, 31, 1], [-3, 0, 24, -1], [9, 1, 36, 1], [20, 0, 22, -1], [30, -1, 15, 1]]) {
    const X = (u) => x + m * 3.4 * Math.sin(u * 4), Y = (u) => y + l * u; ozLinia(TS.fol[0][1], 1.6, () => { ctx.moveTo(X(0), Y(0)); for (let u = 0.2; u <= 1.01; u += 0.2) ctx.lineTo(X(u), Y(u)); });
    for (let i = 0, n = Math.round(l / 4.4); i <= n; i++) { const u = i / n, k = i % 2 ? 1 : -1, q = 3.9 - 1.5 * u; ctx.fillStyle = TS.fol[1][i % 3 ? 1 : 2]; ell(X(u) + k * 2.7, Y(u) + 1, q, q * 0.56, k * 0.6); ctx.fillStyle = TS.fol[2][1]; ell(X(u) + k * 2.9, Y(u) + 0.3, q * 0.6, q * 0.24, k * 0.6); }
  }
}
// przezroczyste kałuże: spod wody widać trawę i kamienie, na wierzchu odbicie nieba, ledwo widoczny połysk i kręgi od kropel; n – kształt, d – 1 na drodze (delikatniejsza), zl – odblask pobliskiego światła
function buKaluza(x, y, q, n, d, zl) {
  const obrys = (k, oy) => { ctx.beginPath(); const P = []; for (let i = 0; i < 10; i++) { const a = i * 0.6283, m = q * k * (1 + 0.17 * Math.sin(2 * a + n * 1.9) + 0.1 * Math.sin(3 * a + n * 3.1)); P.push([x + m * Math.cos(a), y + oy + 0.42 * m * Math.sin(a)]); } const M = (i) => [(P[i % 10][0] + P[(i + 1) % 10][0]) / 2, (P[i % 10][1] + P[(i + 1) % 10][1]) / 2]; ctx.moveTo(...M(0)); for (let i = 1; i <= 10; i++) ctx.quadraticCurveTo(...P[i % 10], ...M(i)); ctx.closePath(); };
  const g = ctx.createLinearGradient(0, y - q * 0.45, 0, y + q * 0.45); g.addColorStop(0, d ? "rgba(112,136,214,.2)" : "rgba(84,136,232,.2)"); g.addColorStop(1, d ? "rgba(190,212,250,.24)" : "rgba(196,226,255,.26)"); ctx.fillStyle = g; obrys(1, 0); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.fillStyle = "rgba(232,240,255,.13)"; for (const [a, b, k] of [[-0.42, 0.1, 0.3], [-0.12, 0.02, 0.36], [0.2, 0.12, 0.26]]) ell(x + a * q, y + b * q, k * q, k * q * 0.36); // odbita chmura
  if (zl) { ctx.fillStyle = "rgba(255,222,130,.3)"; ell(x + 0.42 * q, y - 0.08 * q, q * 0.2, q * 0.12); ctx.fillStyle = "rgba(255,246,206,.45)"; ell(x + 0.42 * q, y - 0.08 * q, q * 0.09, q * 0.05); }
  ctx.restore();
  for (const [a, b, k] of n % 2 ? [[0.3, 0.12, 0.26]] : [[-0.36, -0.06, 0.24], [0.38, 0.12, 0.17]]) for (const z of [1, 0.5]) { ctx.strokeStyle = `rgba(255,255,255,${z === 1 ? 0.2 : 0.36})`; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.ellipse(x + a * q, y + b * q, k * q * z, k * q * z * 0.4, 0, 0, 6.284); ctx.stroke(); }
}
const BU_GORY = [
  () => { buCien(); buDal(); ctx.fillStyle = TS.sh; ctx.beginPath(); ctx.ellipse(136, 124, 80, 8, -0.04, 0, 7); ctx.fill(); buBrylaRys(0); for (const a of [[196, 128, 7], [209, 122, 4.6]]) buKamien(...a); },
  () => { ctx.fillStyle = TS.sh; ctx.beginPath(); ctx.ellipse(760, 90, 50, 5, 0.1, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(906, 240, 92, 20, 0.05, 0, 7); ctx.fill(); buBrylaRys(1); for (const a of [[690, 84, 5], [806, 142, 6.4], [817, 148, 4.4], [832, 236, 6.4], [843, 243, 5], [946, 246, 6]]) buKamien(...a); buSnop();
    for (const a of [[372, 78, 20, 1], [120, 240, 27, 2], [384, 416, 24, 3, 0, 1], [738, 256, 17, 4], [504, 512, 36, 5], [636, 506, 22, 6]]) buKaluza(...a); // na trawie
    for (const a of [[181, 330, 14, 2, 1], [298, 111, 15, 5, 1], [388, 459, 18, 4, 1], [797, 232, 14, 1, 1], [512, 322, 13, 6, 1]]) buKaluza(...a); // na drodze
    buLiscie(); },
  () => { for (const a of [[-30, -10, 13], [22, -8, 15], [-6, -2, 20], [-26, 7, 9], [20, 8, 10], [42, 4, 7]]) buKamien(...a); }, // głazy na dole
  () => buZwis(),
  () => { for (const a of [[-9, 0, 9], [7, -4, 12], [18, 5, 6]]) buKamien(...a); }, // kamienie wchodzące na brzeg drogi
  () => { for (const a of [[-9, 1, 9], [11, 0, 12], [2, 6, 7], [-20, 7, 5.4], [25, 7, 5]]) buKamien(...a); }, // głazy na pierwszym planie, prawy dół
];
function buGory(v) { BU_GORY[v](); }
// strumyk deszczówki: spada ze skał, biegnie przy brzegu i wpada do kałuży – jeden kształt, barwa po barwie
function buStrumyk() {
  const B = () => { ctx.moveTo(40, 146); ctx.bezierCurveTo(38, 178, 12, 200, 24, 236); ctx.bezierCurveTo(31, 262, 44, 270, 38, 296); ctx.bezierCurveTo(33, 318, 34, 334, 58, 352); }, P = (k, d) => { ell(74, 362 + d, 46 * k, 17 * k); ell(104, 368 + d, 32 * k, 12 * k); ell(48, 356 + d, 30 * k, 12 * k); };
  ctx.save(); ctx.beginPath(); ctx.rect(-60, 155, 300, 300); ctx.clip();
  for (const [c, w, k, d] of [[TS.bed[1], 21, 1.07, 1], [BU_NIEB.dd, 16, 1, 0], [BU_NIEB.c, 12.5, 0.93, 1.2], [BU_NIEB.l, 4.5, 0.62, 2]]) { ozLinia(c, w, B); ctx.fillStyle = c; P(k, d); }
  ctx.restore();
  for (const [x, y, w, h] of [[39.5, 155, 7.6, 2.8], [42, 159, 4.6, 1.9], [36, 165, 5, 1.6]]) { ctx.fillStyle = "rgba(255,255,255,.8)"; ell(x, y, w, h); } // piana u stóp góry
  for (const [x, y, l] of [[25, 202, 9], [25, 236, 8], [39, 286, 9], [37, 322, 8]]) ozLinia("rgba(255,255,255,.75)", 1.3, () => { ctx.moveTo(x, y); ctx.quadraticCurveTo(x - 1.6, y + l / 2, x + 0.6, y + l); });
  for (const [x, y, q] of [[62, 360, 11], [98, 367, 8], [82, 371, 6]]) for (const z of [1, 0.5]) { ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.ellipse(x, y, q * z, q * z * 0.38, 0, 0, 6.284); ctx.stroke(); }
  for (const [x, y, q] of [[27, 159, 5.4], [51, 161, 4], [11, 226, 6], [52, 266, 5], [22, 300, 5.4], [54, 318, 5], [22, 340, 7], [124, 380, 6.4], [116, 354, 5], [44, 378, 5.4]]) { ctx.fillStyle = TS.sh; ell(x + 2, y + 3, q * 1.2, q * 0.6); buKamien(x, y, q); }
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
function buRekaw() {
  ozWalec(1, 7, 2.8, 3.6, OZ.st, OZ.stD, OZ.stL); ozLinia("#6C4C68", 3.2, () => { ctx.moveTo(0, -2); ctx.lineTo(0, -50); }); ozLinia("#A9839B", 1.3, () => { ctx.moveTo(-0.7, -2); ctx.lineTo(-0.7, -50); });
  ctx.save(); ctx.translate(0, -46); ctx.scale(BU_W, 1);
  for (let i = 0; i < 5; i++) { const a = 7.4 - i * 0.95, b = 7.4 - (i + 1) * 0.95, q = 1 + i * 8, w = 1.7 * Math.sin(i * 1.1), w2 = 1.7 * Math.sin((i + 1) * 1.1); dmPoly([[q, w - a], [q + 8.4, w2 - b], [q + 8.4, w2 + b], [q, w + a]], i % 2 ? "#E6D6D2" : "#D9634B"); dmPoly([[q, w - a], [q + 8.4, w2 - b], [q + 8.4, w2 + b * 0.3], [q, w + a * 0.3]], i % 2 ? "#FFF8EE" : "#F98F6B"); }
  ctx.fillStyle = "#B96C68"; ell(1.4, 0, 2.3, 7.4); ctx.restore();
  ctx.fillStyle = DM.core; circ(0, -53, 3); ctx.fillStyle = DM.coreL; circ(-0.9, -54, 1.2);
}
// schody na urwisko
function buSchodki() { krSchody(884, 250, 212, 36, 29, 5); krSlupki(884, 250, 212, 36, 29); }
Object.assign(SKY_DECO, { buLatarnia, buOkno, buLapacz, buParasol, buDrzewo, buPien, buSloik, buRekaw, buGory, buStrumyk, buSchodki });
Object.assign(DM_SH, { buLatarnia: 52, buOkno: 44, buLapacz: 52, buParasol: 10, buDrzewo: 20, buPien: 20, buGory: 0.01, buStrumyk: 0.01, buSchodki: 0.01, buSloik: 8, buRekaw: 8 });
TP_RUCH.buLatarnia = () => buStrzalka();
// ---------- ziemia, droga, wiatr ----------
const BU_WIATR = { fuga: "#3FA5A8", d: "#6CC6C4", c: ["#B4EDE3", "#CDF6EE", "#9FE3DA", "#BFF1E8"] };
const buZaw = (x, y, s, c, w) => { ctx.save(); ctx.translate(x, y); ctx.scale(s * BU_W, s); ozLinia(c, w, () => { ctx.moveTo(-60, 6); ctx.bezierCurveTo(-25, -4, 10, 12, 32, 2); ctx.bezierCurveTo(52, -8, 44, -30, 28, -26); ctx.bezierCurveTo(16, -22, 22, -8, 31, -13); ctx.moveTo(-38, 17); ctx.bezierCurveTo(-10, 10, 12, 22, 40, 15); }); ctx.restore(); };
TP_WLASNE.burzaM = {
  kaskada: () => {}, woda: () => {},
  ziemia: () => { ctx.save(); tpRim(0, 0); ctx.clip(); const z = ctx.createLinearGradient(0, 0, 0, 260); z.addColorStop(0, `rgba(${TS.cien},.4)`); z.addColorStop(1, `rgba(${TS.cien},0)`); ctx.fillStyle = z; ctx.fillRect(-80, 0, 1120, 260);
    for (const L of TP.laki) weLaka(L, 1, TS.laka);
    // cienie płynących chmur
    ctx.fillStyle = `rgba(${TS.cien},.12)`; for (const [x, y, q] of [[250, 60, 44], [640, 210, 40], [420, 500, 46], [900, 330, 36]]) { ctx.beginPath(); for (const [a, b, c] of [[-1.5, 0.1, 0.5], [-0.8, -0.1, 0.72], [0, -0.2, 0.9], [0.85, -0.05, 0.7], [1.5, 0.14, 0.46]]) { ctx.moveTo(x + a * q + c * q, y + b * q * 0.5); ctx.ellipse(x + a * q, y + b * q * 0.5, c * q, c * q * 0.5, 0, 0, 6.284); } ctx.fill(); } ctx.strokeStyle = TS.rim; ctx.lineWidth = 5; tpRim(0, 0); ctx.stroke(); ctx.restore(); },
  droga: (S) => {
    for (const run of skyRuns(S, (s) => s.br)) { const q = run.length; tpPlac(run.reduce((a, s) => a + s.x, 0) / q, run.reduce((a, s) => a + s.y, 0) / q, 33, TP_KOST.roz, 1); }
    for (const run of skyRuns(S, (s) => s.k === "w")) {
      tpKostka(run, BU_WIATR); tpProg(run[0], BU_WIATR); tpProg(run[run.length - 1], BU_WIATR);
    }
  },
};
// znaki na płytach: białe smugi z zawijasem zawsze w stronę wiatru; strzałki zostają tylko dla kierunku drogi
function buWiatrNaDrodze() {
  for (const run of skyRuns(skyRoad(), (s) => s.k === "w")) {
    const n = run.length - 1, x0 = Math.min(run[0].x, run[n].x), x1 = Math.max(run[0].x, run[n].x), y = run[0].y;
    ctx.save(); ctx.beginPath(); ctx.rect(x0 + 7, y - TP.w / 2, x1 - x0 - 14, TP.w); ctx.clip();
    // smuga: cienki ogon, szeroka głowa zakończona zawijasem
    const dl = x1 - x0 > 170 ? [[0.36, -10, 62, 1], [0.86, -7, 66, 1], [0.62, 8, 74, -1], [0.17, 11, 34, -1]] : [[0.5, -9, 46, 1], [0.9, 8, 62, -1]];
    for (const [u, o, l, m] of dl) for (const [c, d] of [["rgba(62,96,176,.55)", 1.7], ["#FFFFFF", 0]]) {
      const hx = BU_W > 0 ? x0 + (x1 - x0) * u : x1 - (x1 - x0) * u, Y = y + o + d, W = BU_W; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(hx - l * W, Y); ctx.quadraticCurveTo(hx - l * 0.4 * W, Y - 2.6, hx, Y - 1.5); ctx.lineTo(hx, Y + 1.5); ctx.quadraticCurveTo(hx - l * 0.4 * W, Y + 1.4, hx - l * W, Y); ctx.fill();
      ozLinia(c, 3, () => { ctx.moveTo(hx, Y); ctx.bezierCurveTo(hx + 9 * W, Y, hx + 10 * W, Y - 9 * m, hx + 3 * W, Y - 9 * m); ctx.bezierCurveTo(hx - 1.5 * W, Y - 9 * m, hx - 1 * W, Y - 4 * m, hx + 2.4 * W, Y - 4.6 * m); });
    }
    ctx.restore();
  }
}
// ---------- nowa brama i Okruch Serca (propozycja dla wszystkich map krainy) ----------
// kamienny róg zawinięty wiatrem, jak dachy pałacu: m – strona
const buKrople = (x, y, r, c) => { for (const [a, b, q] of [[-1.5, 0.2, 0.45], [-0.7, -0.05, 0.62], [0.15, -0.25, 0.72], [0.95, 0, 0.58], [1.6, 0.25, 0.4]]) { ctx.fillStyle = c; circ(x + a * r, y + b * r, q * r); } };
// Brama: rozdarcie w chmurach między dwoma kamiennymi łukami; z wiru wychodzą stwory, które ciągnie blask okrucha
function buBrama(x, y) { dmIn(x, y + 13, 1.26, 0, () => {
  ctx.fillStyle = "rgba(38,44,112,.27)"; ell(8, 3, 42, 9);
  const otw = () => { ctx.moveTo(-20, 0); ctx.lineTo(-20, -36); ctx.bezierCurveTo(-20, -62, 20, -62, 20, -36); ctx.lineTo(20, 0); ctx.closePath(); };
  ctx.save(); ctx.beginPath(); otw(); ctx.clip();
  const g = ctx.createRadialGradient(0, -29, 2, 0, -29, 34); g.addColorStop(0, "#F3EEFF"); g.addColorStop(0.22, "#B9B0F2"); g.addColorStop(0.6, "#6A63C4"); g.addColorStop(1, "#3D3F90"); ctx.fillStyle = g; ctx.fillRect(-24, -66, 48, 70);
  // wir: cztery ramiona chmur zwężające się do środka
  for (let k = 0; k < 4; k++) for (const [c, w, o] of [["rgba(52,50,130,.55)", 6, 0.22], ["#A79FE6", 4.6, 0], ["#E2DCFC", 1.9, -0.12]]) for (let i = 0; i < 16; i++) { const u = i / 16, a = k * 1.571 + o + u * 3.3, q = 5 + 33 * u; ctx.fillStyle = c; ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * u; circ(Math.cos(a) * q * 0.78, -29 + Math.sin(a) * q, w * (0.25 + 0.75 * u)); ctx.restore(); }
  ctx.fillStyle = "#FFFFFF"; circ(0, -29, 3.6);
  for (const [a, b, q] of [[-10, -46, 1.3], [11, -40, 1.1], [-13, -20, 1], [9, -14, 1.4]]) { ctx.fillStyle = "#FFF3C2"; circ(a, b, q); }
  ctx.restore();
  // łuk z klinów: ciemna spoina, jasne kamienie
  for (const [c, w, d] of [["#9A87AC", 13, 1.2], [OZ_ROZ.st, 11, 0]]) { ctx.lineJoin = "round"; ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = "butt"; ctx.beginPath(); ctx.moveTo(-25, 0); ctx.lineTo(-25, -36 + d); ctx.bezierCurveTo(-25, -69 + d, 25, -69 + d, 25, -36 + d); ctx.lineTo(25, 0); ctx.stroke(); }
  ctx.strokeStyle = "rgba(150,130,165,.45)"; ctx.lineWidth = 4.6; ctx.beginPath(); ctx.moveTo(27.8, 0); ctx.lineTo(27.8, -36); ctx.bezierCurveTo(27.8, -52, 18, -61, 4, -63); ctx.stroke();
  ctx.strokeStyle = OZ_ROZ.stL; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-28, 0); ctx.lineTo(-28, -36); ctx.bezierCurveTo(-28, -55, -14, -64, 0, -64.6); ctx.stroke();
  for (const m of [-1, 1]) { for (const h of [-11, -23, -35]) ozLinia("#AD9BB6", 1.3, () => { ctx.moveTo(m * 19.8, h); ctx.lineTo(m * 30.4, h); }); for (const [a, b, c, d] of [[18.6, -46.5, 25.4, -51.5], [10, -54.5, 13.2, -61.5]]) ozLinia("#AD9BB6", 1.3, () => { ctx.moveTo(m * a, b); ctx.lineTo(m * c, d); }); }
  // gładki zwornik (zawijasy usunięte na prośbę użytkowniczki 24.12.2026)
  dmPoly([[-9, -72], [9, -72], [6.4, -53], [-6.4, -53]], "#9A87AC"); dmPoly([[-8.4, -73], [8.4, -73], [6, -55], [-6, -55]], OZ_ROZ.stL); dmPoly([[2, -73], [8.4, -73], [6, -55], [1.6, -55]], OZ_ROZ.stD);
  // cokoły, bluszcz, obłok wylewający się na drogę
  for (const m of [-1, 1]) { ctx.save(); ctx.translate(m * 25, 0); ozWalec(2, 10, 3.8, 5, OZ_ROZ.st, OZ_ROZ.stDD, OZ_ROZ.stL); ctx.restore(); }
  for (const [a, b, q] of [[-31, -8, 4], [-28, -16, 3.6], [-32, -24, 3.6], [-28, -32, 3.2], [-30, -41, 3], [31, -50, 3.2], [29, -42, 3], [32, -34, 2.8]]) ozLisc(a, b, q, b);
  dnBlossom(-31, -20, 3, "#FFFFFF", DM.core); dnBlossom(-29, -37, 2.6, "#FFFFFF", DM.core); dnBlossom(31, -45, 2.6, "#FFFFFF", DM.core);
  buKrople(0, 1, 9.6, "#B9B2EA"); buKrople(-0.6, -0.6, 8.8, "#EEEBFE"); 
}); }
// Baza: okruch Kryształowego Serca nieba w złotym uchwycie, opleciony nitką włóczki; na stopniu 5 lampek = 5 map krainy (ile – ile okruchów już mamy)
const BU_SERCE = { obr: [[0, -13], [-14, -27], [-19, -39], [-16.5, -49], [-9, -53.5], [-1.5, -50], [2.5, -44], [7, -49], [13, -47], [10.5, -41], [16.5, -36.5], [11, -31], [13, -26.5]], sr: [-3, -36] };
function buOkruch(hp) {
  const O = BU_SERCE.obr, [cx, cy] = BU_SERCE.sr, T0 = ["#4F8FDE", "#5FA3E8", "#8FCDF6", "#C6ECFD", "#F2FCFF", "#D8F3FE", "#A8DCFA", "#E6C8F6", "#F4B9DE", "#B48BE0", "#8E8AE4", "#6F86DE", "#5A86DA"];
  dmPoly(O.map(([a, b]) => [a + 0.9, b + 1.2]), "#3F62B4");
  O.forEach((p, i) => { const q = O[(i + 1) % O.length]; dmPoly([p, q, [cx, cy]], T0[i]); ozLinia(T0[i], 0.5, () => { ctx.moveTo(cx, cy); ctx.lineTo(...p); }); });
  // wewnętrzny szlif: jasne pole i odblask
  dmPoly([[-11, -41], [-7.5, -46.5], [-1.4, -42.5], [2.2, -36.5], [-1.5, -26], [-8.6, -31.5]], "rgba(255,255,255,.5)"); dmPoly([[-11, -41], [-7.5, -46.5], [-4, -40], [-8.6, -31.5]], "rgba(255,255,255,.65)");
  ozLinia("rgba(255,255,255,.95)", 1.2, () => { ctx.moveTo(-18, -39); ctx.lineTo(-16, -48.4); ctx.lineTo(-9, -52.6); ctx.lineTo(-2, -49.4); });
  ozLinia("#FFD9F0", 1.3, () => O.slice(6).forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p)))); // świecący brzeg pęknięcia
}
function buBaza(x, y, ile) { dmIn(x, y + 13, 1.32, 0, () => {
  ctx.fillStyle = "rgba(38,44,112,.27)"; ell(9, 5, 46, 12);
  const g = ctx.createRadialGradient(0, -36, 4, 0, -36, 48); g.addColorStop(0, "rgba(236,250,255,.95)"); g.addColorStop(0.5, "rgba(206,232,255,.5)"); g.addColorStop(1, "rgba(206,232,255,0)"); 
  ozWalec(5, 39, 13, 6, OZ_ROZ.stD, OZ_ROZ.stDD, OZ_ROZ.st); ozWalec(-2, 31, 10.4, 6, OZ_ROZ.st, OZ_ROZ.stD, OZ_ROZ.stL);
  // lampki na przednim brzegu stopnia
  for (let i = 0; i < 5; i++) { const a = Math.PI * (0.8 - i * 0.15), X = Math.cos(a) * 36, Y = 2.4 + Math.sin(a) * 12.2; ctx.fillStyle = OZ_ROZ.stDD; circ(X, Y + 0.4, 3); ctx.fillStyle = i < ile ? "#5FB4F0" : "#B7A8C2"; circ(X, Y, 2.3); if (i < ile) { ctx.fillStyle = "#EFFBFF"; circ(X - 0.6, Y - 0.7, 1); } }
  ctx.fillStyle = g; ctx.fillRect(-48, -84, 96, 96);
  // dwa gładkie słupy po bokach
  for (const m of [-1, 1]) { ctx.save(); ctx.translate(m * 26, -5); ozWalec(1, 6.4, 2.5, 5, OZ_ROZ.st, OZ_ROZ.stDD, OZ_ROZ.stL); ozWalec(-3, 4.2, 1.7, 33, OZ_ROZ.stL, "#BBAABF", OZ_ROZ.stL); for (const h of [-14, -25]) ozLinia("#C9BAC6", 1.1, () => ctx.ellipse(0, h, 4.2, 1.6, 0, 0.1, 3)); ozWalec(-35, 5.8, 2.3, 3, BU_TUR.d, BU_TUR.dd, BU_TUR.l); ctx.restore(); }
  // złoty uchwyt
  ozWalec(-8, 12, 4.4, 4, "#EDB95A", "#B97F3E", "#FFE09A"); ozWalec(-12, 6, 2.3, 3, "#EDB95A", "#B97F3E", "#FFE09A");
  dmIn(0, -13, 1.14, 0, () => { ctx.translate(0, 13); buOkruch(1); });
  for (const m of [-1, 1]) { ozLinia("#B97F3E", 3.4, () => { ctx.moveTo(m * 4, -13); ctx.quadraticCurveTo(m * 13, -15, m * 12, -26); }); ozLinia("#FFD67E", 1.8, () => { ctx.moveTo(m * 4 - 0.4, -13.6); ctx.quadraticCurveTo(m * 12.4, -15.4, m * 11.4, -26); }); }
  // nitka włóczki: od kłębka, raz wokół okrucha
  const N = () => { ctx.moveTo(-25, 6); ctx.bezierCurveTo(-14, 10, -8, 2, -14, -10); ctx.bezierCurveTo(-18, -20, -4, -20, 12, -29); };
  ctx.save(); ctx.translate(0.5, 1.3); ozLinia("rgba(90,50,90,.35)", 2.6, N); ctx.restore(); ozLinia("#C95F66", 2.5, N); ozLinia("#F7A49C", 1.2, N);
  krKlebek(-29, 1, 6.6);
  for (const [a, b, q] of [[-27, -66, 3.2], [22, -66, 2.4], [1, -70, 2.8], [16, -22, 2]]) { ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); for (let k = 0; k < 8; k++) ctx.lineTo(a + Math.cos(k * 0.785) * (k % 2 ? q * 0.3 : q), b + Math.sin(k * 0.785) * (k % 2 ? q * 0.3 : q)); ctx.fill(); }
}); }
// deszcz: ukośne kreski tylko nad trawą przy brzegach, nigdy na drodze ani kręgach
function buDeszcz() { for (let i = 1; i < 420; i++) { const x = ((i * 0.7548777) % 1) * 960, y = 16 + ((i * 0.5698403) % 1) * 506, brzeg = x < 170 || x > 790 || y < 80 || y > 484; if (!brzeg || !tpFree(x, y) || !tpFree(x - 4 * BU_W, y - 14)) continue; ozLinia(i % 3 ? "rgba(236,246,255,.62)" : "rgba(255,255,255,.85)", i % 3 ? 1.1 : 1.5, () => { ctx.moveTo(x - 4.4 * BU_W, y - 13); ctx.lineTo(x, y); }); } }
// czarne chmury nad całym górnym brzegiem i pioruny
function buBurza() {
  krZwiewna(0.34, () => { ctx.fillStyle = "#C9D0F4"; for (const [x, y, q] of [[66, 26, 22], [212, 30, 20], [800, 16, 20]]) krOblok(x, y, q); }); // strzępy chmur na szczytach
  for (const [x, y, q] of [[8, -30, 34], [262, -36, 26], [350, -34, 30], [600, -34, 32], [752, -36, 32], [990, -30, 34]]) krChmura(x, y, q, KR_BTON);
  buPiorun([[628, -20], [608, -4], [626, 2], [604, 18], [618, 22], [611, 44]], 6.5, [[[626, 2], [644, 12], [640, 24]], [[608, -4], [590, 4], [587, 15]]]); buSwiatlo(611, 46, 28, 0.9);
  // najdłuższy piorun: z chmur lewym brzegiem mapy prosto w kulkę łapacza (omija krąg i drogę)
  buPiorun([[46, -44], [10, 34], [27, 42], [2, 98], [20, 105], [-4, 164], [13, 171], [-6, 236], [14, 243], [2, 300], [24, 306], [20, 344], [50, 350], [46, 374], [78, 393]], 6.6, [[[27, 42], [46, 66], [42, 84]], [[20, 105], [36, 124], [33, 140]], [[-4, 164], [-20, 186]], [[14, 243], [30, 262], [27, 280]], [[24, 306], [42, 318], [41, 330]]]);
  buSwiatlo(78, 393, 36, 0.95);
  buPiorun([[790, -18], [818, -8], [812, 3], [848, -6], [845, 6], [882, 0]], 6, [[[812, 3], [800, 13], [805, 24]]]); buSwiatlo(884, 0, 26, 0.95);
}
// ---------- kolor ziemi: warianty (niebieska ziemia odrzucona 24.12.2026: „mapa zbyt zlewa się z tłem”) ----------
const BU_NIEB = { dd: "#3E68BC", d: "#5284D8", c: "#7DAEF0", l: "#BCD9FC", ll: "#E6F2FF" }, BU_TUR0 = Object.assign({}, BU_TUR),
  BU_PL_N = { fuga: "#6C93D6", d: "#8FB2EA", c: ["#C6DEFB", "#DAEAFD", "#B6D2F8", "#CFE3FC"] }, BU_PL_T = Object.assign({}, BU_WIATR);
const BU_WAR = {
  // burzowa zieleń: akcent wiatru i wody błękitny
  zielen: { akc: BU_NIEB, plyty: BU_PL_N, laka: "#66B49A", cien: "16,62,92", near: ["#86CDB1", "#78C2A6"], g: "#80C9AE", gL: "190,236,212", gD: "26,102,104", rim: "#CDF5E2", bed: ["#55A48F", "#428F80"], sh: "rgba(12,62,72,.3)", edge: ["#2B716C", "#429285"], road: "#52A08D",
    fol: [["#1E5A63", "#26696D", "#317A78", "#408E86"], ["#2E7D72", "#3D9180", "#55A991", "#75C3A6"], ["#4FA388", "#6ABB9A", "#8DD2B0", "#BAEBCE"]], leaf: ["#2E7D72", "#55A991", "#8DD2B0", "#1E5A63"], stem: ["#2E7D72", "#6ABB9A", "#1E5A63"] },
  // wrzosowisko: kręgi granatowe, bo malinowe zginęłyby na różu
  wrzos: { akc: BU_TUR0, plyty: BU_PL_T, laka: "#CE93B8", cien: "92,38,116", near: ["#E4B2CF", "#DBA5C5"], g: "#E0ADCB", gL: "250,218,234", gD: "150,70,140", rim: "#FBDDED", bed: ["#BE7FAA", "#A96A9A"], sh: "rgba(96,30,96,.27)", edge: ["#8C4A84", "#A9669C"], road: "#B9799F",
    fol: [["#6E3C78", "#7E4886", "#8F5695", "#A267A5"], ["#8F5290", "#A263A0", "#B77BB2", "#CC97C6"], ["#A8689F", "#BD80B2", "#D29DC6", "#E8C0DC"]], leaf: ["#8F5290", "#B77BB2", "#D29DC6", "#6E3C78"], stem: ["#8F5290", "#B77BB2", "#6E3C78"], pad: ["#6A66CC", "#45429A", "#B3B0F0"] },
  // sucha trawa w świetle przed burzą
  miod: { akc: BU_TUR0, plyty: BU_PL_T, laka: "#D6A35C", cien: "120,58,70", near: ["#E9BF78", "#E0B36A"], g: "#E6BA70", gL: "252,226,166", gD: "168,98,44", rim: "#FBE6B4", bed: ["#C48D48", "#AE7839"], sh: "rgba(108,54,36,.28)", edge: ["#96603A", "#B47C48"], road: "#C08B4C",
    fol: [["#7E4A3A", "#905A40", "#A46C48", "#B88152"], ["#9A6638", "#AF7B42", "#C69450", "#DDB066"], ["#B98444", "#CF9C54", "#E3B76C", "#F6D798"]], leaf: ["#9A6638", "#C69450", "#E3B76C", "#7E4A3A"], stem: ["#9A6638", "#C69450", "#7E4A3A"] },
};
function buWariant(n) {
  const w = BU_WAR[n], st = TP_ST.burzaM, [a, b, c] = w.pad || ["#E0588F", "#A33468", "#F7A9C6"];
  Object.assign(st, w, { pal: Object.assign({}, st.pal, { pad: a, padD: b, padIn: c }) });
  Object.assign(BU_TUR, w.akc); Object.assign(BU_WIATR, w.plyty); 
}
buWariant("zielen");
// ---------- układ ----------
const TP_BU = {
  rim: TP_M1.rim, kryte: [0, 100, 960, 505], w: 42, zycie: [],
  bed: [
    [[-10, 440, 56], [-10, 510, 74], [60, 540, 50]],
    [[985, 520, 70], [920, 545, 40]],
  ],
  laki: [
    [[84, 180, 34], [126, 182, 32], [108, 164, 40]], // skalne okno
    [[80, 504, 56], [36, 490, 46], [130, 516, 40], [170, 526, 40]], // łapacz piorunów i pień
    [[880, 526, 42], [924, 526, 40], [838, 532, 24]], // parasol
    [[462, 92, 26], [490, 90, 18], [434, 94, 16]], // drzewo
    [[634, 292, 26], [660, 294, 18], [608, 295, 16]], // parasol
  ],
  big: [
    // 1. góra: dwie skalne granie, między nimi przełęcz z widokiem na burzę
    ["buGory", 0, 0, 1, 0], ["buGory", 0, 0, 1, 1],
    // 2. prawa góra: Burzowa latarnia na urwisku – bohaterka mapy
    ["krz", 960, 172, 0.8, 0], ["krz", 838, 186, 0.45, 1], ["buLatarnia", 884, 198, 1.1], ["krz", 948, 214, 0.62, 1], ["ozPiwonie", 926, 219, 0.85, 1], ["krz", 842, 211, 0.36, 2], ["buSchodki", 0, 0, 1],
    ["krz", 842, 250, 0.5, 1], ["krz", 934, 256, 0.66, 0], ["krz", 962, 262, 0.7, 2], ["krz", 914, 262, 0.36, 2],
    // 3. lewa góra: skalne okno z dzwonkami, z boku strumyk deszczówki spływa do kałuży
    ["buOkno", 109, 180, 0.8], ["buStrumyk", 0, 0, 1], ["krz", 148, 189, 0.4, 2], ["krz", 118, 392, 0.4, 2], ["krz", 14, 376, 0.7, 1],
    // 4. lewy dół: łapacz piorunów i rozłupany pień
    ["krz", 0, 434, 1.2, 0], ["krz", 0, 486, 1.4, 0], ["buLapacz", 78, 506, 1.04], ["krz", 22, 524, 1, 1], ["krz", 54, 533, 0.55, 2], ["buGory", 158, 530, 0.9, 2], ["krz", 126, 537, 0.62, 2], ["krz", 204, 541, 0.85, 1],
    // 5. prawy dół: parasol z chmurką, głazy i krzewy na pierwszym planie
    ["krz", 974, 506, 1.3, 0], ["buGory", 938, 520, 0.9, 2], ["buParasol", 880, 538, 0.84], ["krz", 962, 548, 1.25, 1], ["krz", 908, 548, 0.5, 2],
    // 6. przełęcz: wielkie drzewo wygięte przez wiatr
    ["krz", 366, 52, 0.55, 0], ["krz", 398, 56, 0.4, 1], ["buDrzewo", 456, 96, 1.3], ["krz", 432, 101, 0.4, 2],
    // pień, w który trafia piorun
    ["krz", 638, 74, 0.52, 0], ["buPien", 610, 84, 0.74], ["krz", 588, 87, 0.34, 1],
    // 7. środek: niskie kamienie; dół: niska zieleń
    ["buGory", 632, 300, 0.95, 5], ["krz", 656, 308, 0.4, 2], ["krz", 594, 306, 0.34, 1],
// dół: dwie duże kępy zamiast równego rządka, wystają poza brzeg
    ["krz", 330, 541, 1.3, 0], ["krz", 288, 549, 0.9, 1], ["krz", 378, 550, 0.95, 2], ["buGory", 338, 546, 1, 3],
    ["krz", 772, 542, 1.2, 0], ["buGory", 736, 546, 0.9, 4], ["krz", 812, 550, 1, 1], ["buGory", 782, 547, 1, 3], ["buGory", 566, 543, 0.8, 3],
    // rzeczy lekko wchodzące na brzeg drogi
    ["krz", 160, 252, 0.5, 1], ["buGory", 176, 402, 0.8, 4], ["buGory", 262, 484, 0.72, 4], ["krz", 806, 160, 0.52, 1], ["buGory", 768, 347, 0.7, 4],
    // rękawy przy płytach wiatru, słoje przy bazie
    ["buRekaw", 706, 84, 0.76], ["buRekaw", 556, 318, 0.88], ["buRekaw", 690, 538, 1.02],
    ["buSloik", 394, 250, 0.7], ["buSloik", 402, 366, 0.86],
  ],
  small: [[640, 178, 7, 1], [450, 520, 7, 1], [330, 410, 7, 1]],
  stones: [],
};
// Tor C „Wstęga” (wybrany przez użytkowniczkę 24.12.2026): lewa pętla, skrzyżowanie, prawa pętla, skrzyżowanie, baza w środku lewej pętli. Płyty wiatru „w”.
const buTrasa = () => {
  const L = (p, s) => skyLuki(p, s), A = [[914, 420], [850, 420, ""]];
  A.push(...L([850, 420], [[806, 420, 800, 458, 750, 458]]), [690, 458, ""], [460, 458, "w"], [330, 458, ""]);
  A.push(...L([330, 458], [[232, 458, 180, 390, 180, 285], [180, 170, 230, 104, 320, 104], [440, 104, 430, 345, 570, 345]]), [690, 345, "w"]);
  A.push(...L([690, 345], [[830, 345, 830, 112, 690, 112]]), [570, 112, "w"], ...L([570, 112], [[470, 112, 470, 290, 370, 290]]), [330, 290, ""]);
  return A;
};
TD_LEVELS.push(Object.assign({}, TD_LEVELS[0], {
  id: "burza3", name: "Burzowa przełęcz", A: buTrasa(), gate: [914, 420], base: [330, 290], mouse: [250, 302],
  pads: [[112, 292], [252, 200], [352, 166], [262, 380], [444, 402], [570, 402], [696, 402], [792, 372], [580, 226], [692, 226], [836, 306]],
  sky: { top: 1, ramka: [[1010, 160, 110, 0.6], [-40, 150, 90, 0.65], [-30, 480, 80, 0.7]], deco: [], tp: TP_BU, styl: "burzaM", pal: {}, isles: [], small: [] },
}));
// ramka krainy: u góry chmury ciemnieją jak przed burzą, po bokach i na dole zostają jasne
const buRamka0 = krRamka;
krRamka = function (...a) {
  buRamka0(...a);
  if (!TD.L || TD.L.id !== "burza3") return;
  const c = ctx.canvas, m = document.createElement("canvas"); m.width = c.width; m.height = c.height; m.getContext("2d").drawImage(c, 0, 0);
  ctx.save(); const g = ctx.createLinearGradient(0, -60, 0, 330); g.addColorStop(0, "#5A60AE"); g.addColorStop(0.22, "#6F77C2"); g.addColorStop(0.45, "#B4BBE8"); g.addColorStop(1, "#EEF1FF");
  ctx.globalCompositeOperation = "multiply"; ctx.fillStyle = g; ctx.fillRect(-60, -60, 1080, 660);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = "destination-in"; ctx.drawImage(m, 0, 0); ctx.restore();
};
