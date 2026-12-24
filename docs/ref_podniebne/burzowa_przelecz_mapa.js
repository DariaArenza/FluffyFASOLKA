// Szkic mapy „Burzowa przełęcz” (Kraina Wiatru 3). NIE jest częścią gry: wczytuje go tylko burzowa_przelecz_rysunek.js po plikach z td/js.
// Po akceptacji: układ i trasa → nowy plik danych jak 24d/24f, ozdoby → nowy plik rysunków, działanie wiatru → 25.
let BU_W = 1; // dokąd wieje wiatr: 1 w prawo, -1 w lewo
TP_ST.burzaM = Object.assign({}, TP_ST.burza, {
  near: ["#A9BEF0", "#9CB2EA"], g: "#AABFF1", gL: "218,231,255", gD: "78,94,176", rim: "#CAD8FB", bed: ["#8FA8E2", "#7C96D6"], sh: "rgba(38,44,112,.27)",
  edge: ["#4E60A8", "#677CC2"], earth: ["#625CA6", "#7C76BE", "#968FD2"], road: "#768CCD",
  leaf: ["#5C72B4", "#839BD4", "#ADC3EC", "#46589C"], stem: ["#4F66AE", "#7F98D6", "#3C4E8E"], bark: ["#77628F", "#9A84AE", "#5C4A74"], bell: ["#F7B48F", "#FDD0B0", "#E08F74"], fl: "#FFFFFF",
  pal: { sky1: "#444A98", sky2: "#7C89D2", sky3: "#B3C1F2", pad: "#E0588F", padD: "#A33468", padIn: "#F7A9C6", plus: "#D94F8C", plusD: "#9C3468" }, cl: ["#5D66B2", "#7580C8", "#98A5DF", "#C0CDF4"],
  oz: { rf: "#F4825F", rfL: "#FBA582", rfLL: "#FFD3B8", rfD: "#D9634B", rfDD: "#A8484A", piw: [["#D9634B", "#F4825F", "#FBAA88", "#FFDCC6"], ["#E3B25A", "#FBD98A", "#FFEDBE", "#FFFBEC"]] },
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
const BU_SK = ["#EFC79C", "#FBE6C8", "#F2B48E", "#FFF2DD", "#F6D3AA", "#FBDDBB"];
const buLuk = () => {
  ctx.moveTo(-66, 2); ctx.bezierCurveTo(-68, -18, -55, -28, -55, -44); ctx.bezierCurveTo(-55, -58, -70, -62, -68, -80); ctx.bezierCurveTo(-66, -100, -40, -104, -24, -116); ctx.bezierCurveTo(-4, -130, 22, -124, 36, -112); ctx.bezierCurveTo(50, -102, 74, -104, 74, -84); ctx.bezierCurveTo(74, -68, 55, -64, 54, -48); ctx.bezierCurveTo(53, -30, 68, -22, 68, 2); ctx.quadraticCurveTo(50, 9, 28, 5);
  ctx.bezierCurveTo(24, -14, 33, -30, 30, -50); ctx.bezierCurveTo(27, -72, 10, -82, -4, -80); ctx.bezierCurveTo(-24, -78, -32, -58, -30, -42); ctx.bezierCurveTo(-28, -26, -22, -16, -26, 5); ctx.quadraticCurveTo(-48, 9, -66, 2); ctx.closePath();
};
function buOkno() {
  // grubość skały widoczna w otworze
  ctx.save(); ctx.beginPath(); ctx.rect(-32, -84, 66, 92); ctx.clip(); ctx.translate(9, -4); ctx.fillStyle = "#B5757A"; ctx.beginPath(); buLuk(); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); buLuk(); ctx.clip();
  ctx.fillStyle = BU_SK[0]; ctx.fillRect(-90, -140, 180, 160);
  const H = [15, 9, 13, 7, 14, 10, 8, 12, 9, 14, 8, 12]; let y = -134;
  H.forEach((h, i) => { ctx.fillStyle = BU_SK[(i * 5 + 1) % 6]; ctx.beginPath(); const f = (x, o) => o + 3.2 * Math.sin(x * 0.055 + i * 0.9) + 1.6 * Math.sin(x * 0.13 + i); for (let x = -80; x <= 80; x += 5) ctx.lineTo(x, f(x, y)); for (let x = 80; x >= -80; x -= 5) ctx.lineTo(x, f(x, y + h)); ctx.fill(); ozLinia("rgba(186,112,98,.5)", 1.3, () => { for (let x = -80; x <= 80; x += 5) ctx.lineTo(x, f(x, y + h)); }); ozLinia("rgba(255,255,255,.55)", 1.2, () => { for (let x = -80; x <= 80; x += 5) ctx.lineTo(x, f(x, y + h) + 1.6); }); y += h; });
  // światło z lewej, cień z prawej na każdej nodze i pod sklepieniem
  for (const [x0, x1] of [[-68, -24], [26, 70]]) { const g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, "rgba(255,255,255,.42)"); g.addColorStop(0.4, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(150,72,100,.45)"); ctx.fillStyle = g; ctx.fillRect(x0 - 8, -76, x1 - x0 + 16, 90); }
  const g = ctx.createLinearGradient(-50, -120, 60, -60); g.addColorStop(0, "rgba(255,255,255,.4)"); g.addColorStop(0.45, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(150,72,100,.36)"); ctx.fillStyle = g; ctx.fillRect(-90, -140, 180, 64.5);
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
function buLapacz() {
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
// 4. Burzowa chmurka na sznurku podlewa kwiaty w skrzynce
function buChmurka() {
  // skrzynka z desek
  ctx.fillStyle = "#7E5E72"; rr(-36, -11, 74, 17, 3); ctx.fill(); ctx.fillStyle = "#4F4A7E"; ell(0, -11, 35, 6.5);
  for (const [x, h, k] of [[-27, 15, 0], [-17, 21, 1], [-7, 16, 0], [4, 22, 0], [14, 16, 1], [25, 19, 0]]) { ozLinia(TS.stem[2], 2, () => { ctx.moveTo(x, -9); ctx.quadraticCurveTo(x + 2, -9 - h / 2, x + 1, -9 - h); }); ozLisc(x - 3, -14, 3.6, x); ozLisc(x + 4, -16, 3.2, x + 2); const P = OZ.piw[k]; ctx.fillStyle = P[0]; circ(x + 1.4, -9 - h, 5.6); for (let i = 0; i < 6; i++) { ctx.fillStyle = P[i < 3 ? 1 : 2]; circ(x + 1 + Math.cos(i * 1.047 + 0.4) * 3.6, -10 - h + Math.sin(i * 1.047 + 0.4) * 3.2, 2.5); } ctx.fillStyle = DM.core; circ(x + 1, -10 - h, 1.8); }
  for (const [y, c] of [[-10, "#E3B08E"], [-2.4, "#D39C7E"]]) { ctx.fillStyle = c; rr(-36, y, 72, 7, 2); ctx.fill(); ctx.fillStyle = "rgba(255,240,220,.6)"; rr(-34, y + 0.8, 68, 1.5, 0.7); ctx.fill(); }
  for (const x of [-32, 28]) { ctx.fillStyle = "#A87060"; rr(x, -12, 5, 19, 1.5); ctx.fill(); ctx.fillStyle = "#EFC6A6"; rr(x, -12, 2.4, 19, 1.2); ctx.fill(); }
  // deszczyk
  for (const [x, y] of [[-21, -47], [-9, -43], [3, -46], [15, -42], [25, -47], [-14, -36], [9, -35], [21, -33], [-25, -36]]) ozLinia("#E4F3FF", 1.7, () => { ctx.moveTo(x, y); ctx.lineTo(x + 1.6 * BU_W, y + 5.6); });
  // sznurek i słupek
  ctx.save(); ctx.translate(48, 0); ozWalec(4, 5, 2, 14, OZ.st, OZ.stDD, OZ.stL); ctx.restore();
  ozLinia("#FFF1DC", 1.5, () => { ctx.moveTo(48, -9); ctx.bezierCurveTo(56, -24, 40, -36, 30, -54); });
  krChmura(0, -62, 21, KR_BTON);
  // śpiąca buzia
  for (const m of [-1, 1]) { ozLinia("#3E427E", 1.7, () => ctx.arc(m * 7.4 - 1, -66, 3, 0.25, Math.PI - 0.25)); ctx.fillStyle = "#F2A9C4"; ell(m * 13 - 1, -61, 3.2, 1.9); }
  ozLinia("#3E427E", 1.4, () => ctx.arc(-1, -62.6, 2, 0.3, Math.PI - 0.3));
}
// 5. Drzewo wygięte przez wiatr; v – odmiana
const BU_KOR = [[["#3FA5A8", "#63C6C1", "#A5E8DD", "#E6FCF6"], ["#E58A55", "#F9B473", "#FFD9A0", "#FFF3D6"]], [[-9, -58, 13], [31, -47, 12], [6, -68, 15], [23, -64, 14], [40, -57, 10], [14, -53, 13]]];
function buDrzewo(v) {
  ctx.fillStyle = TS.bark[2]; ctx.beginPath(); ctx.moveTo(-13, 3); ctx.quadraticCurveTo(-5, -2, -8, -20); ctx.bezierCurveTo(-11, -36, 4, -42, 12, -56); ctx.lineTo(19, -52); ctx.bezierCurveTo(10, -36, 1, -33, 2, -18); ctx.quadraticCurveTo(3, -2, 13, 4); ctx.quadraticCurveTo(0, 7, -13, 3); ctx.fill();
  ctx.fillStyle = TS.bark[1]; ctx.beginPath(); ctx.moveTo(-13, 3); ctx.quadraticCurveTo(-5, -2, -8, -20); ctx.bezierCurveTo(-11, -36, 4, -42, 12, -56); ctx.bezierCurveTo(6, -40, -5, -34, -4, -20); ctx.quadraticCurveTo(-3, -3, -13, 3); ctx.fill();
  ozLinia(TS.bark[0], 4, () => { ctx.moveTo(-2, -32); ctx.quadraticCurveTo(-8, -42, -8, -54); }); ozLinia(TS.bark[0], 3.4, () => { ctx.moveTo(6, -42); ctx.quadraticCurveTo(18, -44, 28, -48); });
  for (const [x, y, r] of BU_KOR[1]) ozPuch(x, y, r, BU_KOR[0][v || 0], x);
  for (const [x, y, a] of [[56, -48, 0.4], [64, -58, -0.3], [72, -44, 0.6]]) { ctx.fillStyle = BU_KOR[0][v || 0][2]; ell(x, y, 3.2, 1.6, a); }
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
// 8. Kałuża po burzy z papierową łódeczką
function buKaluza(v) { // v: 1 – sama kałuża z kręgami od deszczu
  const pl = (k, dy) => { ell(-14, dy, 34 * k, 11 * k); ell(20, 2 + dy, 28 * k, 9.4 * k); ell(2, -4 + dy, 26 * k, 8.6 * k); };
  ctx.fillStyle = TS.bed[1]; pl(1.09, 0.4); ctx.fillStyle = BU_TUR.dd; pl(1, 0); ctx.fillStyle = BU_TUR.c; pl(0.95, 1.5); ctx.fillStyle = BU_TUR.l; pl(0.7, 2.2);
  ctx.fillStyle = "rgba(255,255,255,.4)"; for (const [x, y, r] of [[-27, 1, 6], [-20, -1, 8], [-11, 1, 6]]) ell(x, y, r, r * 0.42);
  for (const [x, y, r] of [[30, 3, 9], [30, 3, 4.5], [-32, 5, 5]]) { ctx.strokeStyle = "rgba(240,248,255,.85)"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.38, 0, 0, 6.283); ctx.stroke(); }
  if (v) return;
  ctx.fillStyle = "rgba(50,70,150,.3)"; ell(6, 4, 14, 3); dmPoly([[-9, -5], [19, -5], [13, 3.4], [-3, 3.4]], "#D9CBD8"); dmPoly([[-9, -5], [5, -3], [5, 3.4], [-3, 3.4]], "#FFFAF0"); dmPoly([[5, -21], [-4, -4.4], [5, -3]], "#FFFFFF"); dmPoly([[5, -21], [14, -4.4], [5, -3]], "#E6DAE4"); dmPoly([[5, -21], [5, -26], [12, -23.4]], "#F4825F");
}
// 9. Niski murek z suchych kamieni; n – ile odcinków po 22
function buMurek(n) {
  const x0 = -n * 11; ctx.fillStyle = TS.sh; rr(x0 - 1, 0, n * 22 + 9, 6, 3); ctx.fill();
  ctx.fillStyle = "#B08E8E"; rr(x0, -17, n * 22 - 5, 19, 3); ctx.fill();
  for (const [y, o, h] of [[-8, 0, 10.5], [-18, 5, 9.5]]) for (let x = x0 + o * 0.6, i = 0; x < -x0 - 6; i++) { const w = Math.min([21, 15, 24, 18][(i + o) % 4], -x0 - o * 0.6 - x); ctx.fillStyle = "#D9B99C"; rr(x, y, w - 1.2, h, 2.4); ctx.fill(); ctx.fillStyle = ["#FBEBD2", "#F3D9B8", "#FFF6E6"][(i * 2 + o) % 3]; rr(x, y, w - 1.2, h - 2.2, 2.4); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.65)"; rr(x + 2, y + 1, Math.max(2, w * 0.55), 1.7, 0.8); ctx.fill(); x += w; }
  dmIn(x0 + 8, -13, 0.36, 0, () => tpKrz(2, 2)); dmIn(-x0 - 16, 2, 0.34, 0, () => tpKrz(1, 4));
}
Object.assign(SKY_DECO, { buLatarnia, buOkno, buLapacz, buChmurka, buDrzewo, buSloik, buRekaw, buKaluza, buMurek });
Object.assign(DM_SH, { buLatarnia: 52, buOkno: 44, buLapacz: 52, buChmurka: 36, buDrzewo: 15, buSloik: 8, buRekaw: 8, buKaluza: 0.01, buMurek: 0.01 });
TP_RUCH.buLatarnia = () => buStrzalka();
// ---------- ziemia, droga, wiatr ----------
const BU_WIATR = { fuga: "#3FA5A8", d: "#6CC6C4", c: ["#B4EDE3", "#CDF6EE", "#9FE3DA", "#BFF1E8"] };
const buZaw = (x, y, s, c, w) => { ctx.save(); ctx.translate(x, y); ctx.scale(s * BU_W, s); ozLinia(c, w, () => { ctx.moveTo(-60, 6); ctx.bezierCurveTo(-25, -4, 10, 12, 32, 2); ctx.bezierCurveTo(52, -8, 44, -30, 28, -26); ctx.bezierCurveTo(16, -22, 22, -8, 31, -13); ctx.moveTo(-38, 17); ctx.bezierCurveTo(-10, 10, 12, 22, 40, 15); }); ctx.restore(); };
TP_WLASNE.burzaM = {
  kaskada: () => {}, woda: () => {},
  ziemia: () => { ctx.save(); tpRim(0, 0); ctx.clip(); const z = ctx.createLinearGradient(0, 0, 0, 260); z.addColorStop(0, `rgba(${TS.cien},.4)`); z.addColorStop(1, `rgba(${TS.cien},0)`); ctx.fillStyle = z; ctx.fillRect(-80, 0, 1120, 260);
    for (const L of TP.laki) weLaka(L, 1, TS.laka);
    // cienie płynących chmur
    ctx.fillStyle = `rgba(${TS.cien},.12)`; for (const [x, y, q] of [[250, 60, 44], [640, 210, 40], [420, 500, 46], [70, 330, 48], [900, 330, 40]]) { ctx.beginPath(); for (const [a, b, c] of [[-1.5, 0.1, 0.5], [-0.8, -0.1, 0.72], [0, -0.2, 0.9], [0.85, -0.05, 0.7], [1.5, 0.14, 0.46]]) { ctx.moveTo(x + a * q + c * q, y + b * q * 0.5); ctx.ellipse(x + a * q, y + b * q * 0.5, c * q, c * q * 0.5, 0, 0, 6.284); } ctx.fill(); } ctx.strokeStyle = TS.rim; ctx.lineWidth = 5; tpRim(0, 0); ctx.stroke(); ctx.restore(); },
  droga: (S) => {
    for (const run of skyRuns(S, (s) => s.br)) { const q = run.length; tpPlac(run.reduce((a, s) => a + s.x, 0) / q, run.reduce((a, s) => a + s.y, 0) / q, 33, TP_KOST.roz, 1); }
    for (const run of skyRuns(S, (s) => s.k === "w")) {
      tpKostka(run, BU_WIATR); tpProg(run[0], BU_WIATR); tpProg(run[run.length - 1], BU_WIATR);
    }
  },
};
// znaki na płytach: strzałki i zawijasy zawsze w stronę wiatru (nie drogi)
function buWiatrNaDrodze() {
  for (const run of skyRuns(skyRoad(), (s) => s.k === "w")) {
    const n = run.length - 1, x0 = Math.min(run[0].x, run[n].x), x1 = Math.max(run[0].x, run[n].x), y = run[0].y;
    for (const u of x1 - x0 > 170 ? [0.2, 0.5, 0.8] : [0.18, 0.82]) for (const [c, d] of [[BU_TUR.dd, 1.6], ["#FFFFFF", 0]]) for (const o of [-6, 5]) ozLinia(c, 4, () => { const x = x0 + (x1 - x0) * u + o * BU_W; ctx.moveTo(x - 4 * BU_W, y - 8 + d); ctx.lineTo(x + 4 * BU_W, y + d); ctx.lineTo(x - 4 * BU_W, y + 8 + d); });
    for (const [u, o] of x1 - x0 > 170 ? [[0.35, -10], [0.65, 11]] : [[0.5, -8], [0.5, 12]]) { buZaw(x0 + (x1 - x0) * u, y + o + 3, 0.26, BU_TUR.dd, 5.4); buZaw(x0 + (x1 - x0) * u, y + o + 2.2, 0.26, "#F4FCFF", 5); }
  }
}
// ---------- nowa brama i Okruch Serca (propozycja dla wszystkich map krainy) ----------
// kamienny róg zawinięty wiatrem, jak dachy pałacu: m – strona
const buZwoj = (x, y, s, m) => { ctx.save(); ctx.translate(x, y); ctx.scale(m * s, s); for (const [c, w, d] of [[OZ_ROZ.stDD, 7, 0.8], [BU_TUR.d, 5.8, 0], [BU_TUR.l, 2, -1.2]]) ozLinia(c, w, () => { ctx.moveTo(0, 2 + d); ctx.bezierCurveTo(-1, -10 + d, 6, -18 + d, 14, -17 + d); ctx.bezierCurveTo(22, -16 + d, 22, -5 + d, 14, -5.4 + d); ctx.bezierCurveTo(9, -6 + d, 10, -12 + d, 14, -11 + d); }); ctx.restore(); };
const buKrople = (x, y, r, c) => { for (const [a, b, q] of [[-1.5, 0.2, 0.45], [-0.7, -0.05, 0.62], [0.15, -0.25, 0.72], [0.95, 0, 0.58], [1.6, 0.25, 0.4]]) { ctx.fillStyle = c; circ(x + a * r, y + b * r, q * r); } };
// Brama: rozdarcie w chmurach między dwoma kamiennymi łukami; z wiru wychodzą stwory, które ciągnie blask okrucha
function buBrama(x, y) { dmIn(x, y + 12, 1, 0, () => {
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
  // zawinięte zwieńczenie i zwornik ze znakiem wiatru
  buZwoj(-22, -57, 0.78, -1); buZwoj(22, -57, 0.78, 1);
  dmPoly([[-9, -72], [9, -72], [6.4, -53], [-6.4, -53]], "#9A87AC"); dmPoly([[-8.4, -73], [8.4, -73], [6, -55], [-6, -55]], OZ_ROZ.stL); dmPoly([[2, -73], [8.4, -73], [6, -55], [1.6, -55]], OZ_ROZ.stD);
  ozLinia(BU_TUR.d, 1.8, () => { ctx.moveTo(-4.6, -61); ctx.bezierCurveTo(0, -59, 5, -61, 4, -65.6); ctx.bezierCurveTo(3, -69, -2.6, -68.6, -1.8, -65); });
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
function buBaza(x, y, ile) { dmIn(x, y + 10, 1, 0, () => {
  ctx.fillStyle = "rgba(38,44,112,.27)"; ell(9, 5, 46, 12);
  const g = ctx.createRadialGradient(0, -36, 4, 0, -36, 48); g.addColorStop(0, "rgba(236,250,255,.95)"); g.addColorStop(0.5, "rgba(206,232,255,.5)"); g.addColorStop(1, "rgba(206,232,255,0)"); 
  ozWalec(5, 39, 13, 6, OZ_ROZ.stD, OZ_ROZ.stDD, OZ_ROZ.st); ozWalec(-2, 31, 10.4, 6, OZ_ROZ.st, OZ_ROZ.stD, OZ_ROZ.stL);
  // lampki na przednim brzegu stopnia
  for (let i = 0; i < 5; i++) { const a = Math.PI * (0.8 - i * 0.15), X = Math.cos(a) * 36, Y = 2.4 + Math.sin(a) * 12.2; ctx.fillStyle = OZ_ROZ.stDD; circ(X, Y + 0.4, 3); ctx.fillStyle = i < ile ? "#5FB4F0" : "#B7A8C2"; circ(X, Y, 2.3); if (i < ile) { ctx.fillStyle = "#EFFBFF"; circ(X - 0.6, Y - 0.7, 1); } }
  ctx.fillStyle = g; ctx.fillRect(-48, -84, 96, 96);
  // dwa zawinięte słupy po bokach
  for (const m of [-1, 1]) { ctx.save(); ctx.translate(m * 26, -5); ozWalec(1, 6.4, 2.5, 5, OZ_ROZ.st, OZ_ROZ.stDD, OZ_ROZ.stL); ozWalec(-3, 4.2, 1.7, 33, OZ_ROZ.stL, "#BBAABF", OZ_ROZ.stL); for (const h of [-14, -25]) ozLinia("#C9BAC6", 1.1, () => ctx.ellipse(0, h, 4.2, 1.6, 0, 0.1, 3)); ozWalec(-35, 5.8, 2.3, 3, BU_TUR.d, BU_TUR.dd, BU_TUR.l); ctx.restore(); buZwoj(m * 26, -43, 0.8, m); }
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
  for (const [x, y, q] of [[30, -26, 34], [190, -34, 30], [536, -34, 32], [700, -34, 28]]) krChmura(x, y, q, KR_BTON);
  buPiorun([[522, -14], [511, 8], [526, 13], [512, 36], [522, 40], [512, 66]], 5, [[[526, 13], [540, 26], [536, 38]]]);
  buSwiatlo(512, 66, 20, 0.8);
  buPiorun([[816, -6], [834, 11], [831, 19], [855, 21], [854, 30], [881, 36]], 5, [[[831, 19], [822, 31], [824, 42]]]); buSwiatlo(884, 38, 34, 0.9);
  krChmura(812, -26, 30, KR_BTON); krChmura(922, -18, 42, KR_BTON);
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
  Object.assign(BU_KOR[0][0], [w.akc.d, w.akc.c, w.akc.l, w.akc.ll]);
}
buWariant("zielen");
// ---------- układ ----------
const TP_BU = {
  rim: TP_M1.rim, kryte: [0, 100, 960, 505], w: 42, zycie: [],
  bed: [
    [[0, 30, 84], [60, 12, 62], [130, 2, 40], [-4, 120, 66]],
    [[968, 30, 84], [905, 8, 60], [842, 4, 38], [985, 130, 60]],
    [[-10, 430, 56], [-10, 510, 74], [60, 540, 50], [130, 548, 34]],
    [[985, 520, 70], [920, 542, 44], [985, 470, 30]],
  ],
  laki: [
    [[60, 176, 56], [110, 178, 48], [16, 190, 44], [86, 140, 60]], // skalne okno
    [[884, 204, 46], [928, 194, 46], [846, 214, 20], [962, 220, 28]], // latarnia
    [[84, 500, 60], [36, 486, 50], [128, 514, 38]], // łapacz
    [[872, 522, 46], [920, 524, 40], [826, 530, 26]], // chmurka
    [[452, 80, 20], [474, 80, 15], [428, 82, 14]], [[250, 58, 16], [269, 58, 12], [230, 60, 12]], // drzewa
    [[636, 288, 30], [672, 290, 22], [602, 290, 20]], // kałuża
    [[300, 526, 26], [340, 530, 24], [262, 530, 20]], [[716, 528, 24], [750, 532, 18], [686, 532, 18]], // murki
  ],
  big: [
    // 1. prawa góra: Burzowa latarnia – bohaterka mapy
    ["krz", 962, 60, 1.7, 0], ["krz", 806, 48, 0.8, 1], ["krz", 966, 128, 1.4, 0], ["krz", 848, 178, 0.6, 0], ["krz", 960, 186, 1, 0],
    ["buLatarnia", 884, 216, 0.96], ["krz", 960, 226, 0.7, 1], ["krz", 842, 230, 0.5, 2], ["ozPiwonie", 924, 236, 1, 0], ["krz", 966, 238, 0.65, 2],
    // 2. lewa góra: skalne okno z dzwonkami
    ["krz", 2, 70, 1.7, 0], ["krz", 66, 44, 1.4, 0], ["krz", 132, 40, 0.9, 1], ["krz", 2, 140, 1.4, 0], ["krz", 88, 160, 0.7, 1], ["buOkno", 84, 178, 0.98], ["krz", 12, 194, 0.9, 1], ["ozPiwonie", 40, 200, 0.95, 1], ["krz", 138, 192, 0.5, 2],
    // 3. lewy dół: łapacz piorunów
    ["krz", 0, 430, 1.3, 0], ["krz", 0, 484, 1.4, 0], ["krz", 126, 492, 0.75, 0], ["buLapacz", 80, 506, 0.98], ["krz", 24, 524, 1, 1], ["ozPiwonie", 54, 530, 1.1, 0], ["krz", 128, 530, 0.75, 2], ["krz", 172, 537, 0.5, 2],
    // 4. prawy dół: chmurka na sznurku
    ["krz", 966, 500, 1.1, 0], ["buChmurka", 904, 526, 0.84], ["krz", 964, 534, 0.9, 1], ["krz", 862, 534, 0.5, 2],
    // 5. górny brzeg: dwa różne drzewa wygięte w jedną stronę
    ["krz", 196, 42, 0.5, 1], ["buDrzewo", 246, 60, 0.84, 1], ["krz", 224, 64, 0.36, 2], ["krz", 352, 44, 0.55, 1], ["krz", 388, 46, 0.4, 2], ["buDrzewo", 446, 88, 1.12, 0], ["krz", 422, 92, 0.42, 2], ["krz", 612, 44, 0.6, 1], ["krz", 650, 46, 0.4, 2], ["krz", 742, 46, 0.55, 1],
    // 6. duża kałuża z łódeczką w prawej pętli; dolny brzeg: mała kałuża, po bokach murki
    ["krz", 254, 532, 0.6, 1], ["buMurek", 310, 534, 1, 4], ["krz", 366, 537, 0.42, 2],
    ["buKaluza", 636, 286, 0.95, 0], ["krz", 682, 296, 0.34, 2], ["buKaluza", 540, 512, 0.62, 1], ["buKaluza", 126, 372, 0.5, 1], ["buKaluza", 912, 312, 0.6, 1], ["krz", 590, 530, 0.4, 2],
    ["buMurek", 716, 536, 1, 3], ["krz", 758, 537, 0.5, 1],
    // rękawy przy płytach wiatru
    ["buRekaw", 706, 84, 0.92], ["buRekaw", 556, 318, 0.86], ["buRekaw", 626, 434, 0.92],
    // słoje parami: przy bramie i przy bazie
    ["buSloik", 860, 388, 0.95], ["buSloik", 838, 502, 0.95], ["buSloik", 384, 264, 0.8], ["buSloik", 384, 362, 0.8],
  ],
  small: [[636, 176, 9, 1], [446, 520, 7, 1], [320, 408, 7, 1]],
  stones: [[60, 340, 0.9]],
};
// Tor C „Wstęga” (wybrany przez użytkowniczkę 24.12.2026): lewa pętla, skrzyżowanie, prawa pętla, skrzyżowanie, baza w środku lewej pętli. Płyty wiatru „w”.
const buTrasa = () => {
  const L = (p, s) => skyLuki(p, s), A = [[930, 420], [850, 420, ""]];
  A.push(...L([850, 420], [[806, 420, 800, 458, 750, 458]]), [690, 458, ""], [460, 458, "w"], [330, 458, ""]);
  A.push(...L([330, 458], [[232, 458, 180, 390, 180, 285], [180, 170, 230, 104, 320, 104], [440, 104, 430, 345, 570, 345]]), [690, 345, "w"]);
  A.push(...L([690, 345], [[830, 345, 830, 112, 690, 112]]), [570, 112, "w"], ...L([570, 112], [[470, 112, 470, 290, 370, 290]]), [330, 290, ""]);
  return A;
};
TD_LEVELS.push(Object.assign({}, TD_LEVELS[0], {
  id: "burza3", name: "Burzowa przełęcz", A: buTrasa(), gate: [930, 420], base: [330, 290], mouse: [272, 296],
  pads: [[110, 290], [260, 190], [350, 180], [262, 376], [444, 402], [570, 402], [696, 402], [792, 372], [580, 226], [692, 226], [838, 304]],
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
