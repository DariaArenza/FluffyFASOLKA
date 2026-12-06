// Syreny i ozdoby wg docs/ref_miasto_syren/dekoracje_2.webp: syrena z włosami (3 warianty), sztandary
// (trójząb / muszla), latarnia wisząca, fontanna z muszlą, cokoły z muszlą i z perłą, waza z koralami.
// Płasko, bez konturów, twarze bez rysów (jak na referencji).

// Warianty syren: 0 – srebrno-lawendowe włosy, korona, turkusowy ogon, pas z pereł;
// 1 – ciemnozielone włosy, różowy koral we włosach, fioletowy ogon; 2 – różowe włosy, kwiat, miętowy ogon.
const SYRENY = [
  { wl: '#C9CCF2', wlC: '#9EA4E0', og: '#5A4FCF', ogJ: '#968FE2', pl: '#827ADC', gora: '#ECEBFC', ozd: 'korona' },
  { wl: '#2F7189', wlC: '#1C4A63', og: '#8F6BD6', ogJ: '#BFA2F2', pl: '#B28EEE', gora: '#A77FE0', ozd: 'koral' },
  { wl: '#EC8DB4', wlC: '#C9628F', og: '#867FD5', ogJ: '#C1BDEF', pl: '#ABA6E6', gora: '#DCDDF6', ozd: 'kwiat' },
  // 3 – kamienny posąg (dekoracje_3.webp): cały w bieli i lawendzie
  { wl: '#E6E2F8', wlC: '#BDB5E8', og: '#D6D0F3', ogJ: '#F1EEFD', pl: '#CBC4EF', gora: '#E6E2F8', ozd: 'brak',
    skora: '#ECE8FB', skoraC: '#C9C2EE', pas: '#D6D0F3' }
];
const SKORA = '#F8DCCB', SKORA_C = '#EBC1AB';

// pasek o zmiennej grubości wzdłuż krzywej Béziera (ogon, pasma włosów)
function pasekB(c, p, w0, w1, kolor) {
  const pt = t => { const u = 1 - t; return [u * u * u * p[0] + 3 * u * u * t * p[2] + 3 * u * t * t * p[4] + t * t * t * p[6],
    u * u * u * p[1] + 3 * u * u * t * p[3] + 3 * u * t * t * p[5] + t * t * t * p[7]]; };
  const L = [], R = [], N = 18;
  for (let i = 0; i <= N; i++) {
    const t = i / N, a = pt(Math.max(0, t - 0.02)), b = pt(Math.min(1, t + 0.02)), q = pt(t);
    let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const d = Math.hypot(nx, ny) || 1; nx /= d; ny /= d;
    const w = lerp(w0, w1, t) / 2; L.push([q[0] + nx * w, q[1] + ny * w]); R.push([q[0] - nx * w, q[1] - ny * w]);
  }
  c.fillStyle = kolor; c.beginPath(); c.moveTo(L[0][0], L[0][1]);
  for (const q of L) c.lineTo(q[0], q[1]);
  for (let i = R.length - 1; i >= 0; i--) c.lineTo(R[i][0], R[i][1]);
  c.closePath(); c.fill();
}

// Syrena (ok. 60 px wysokości przy s=1), punkt (x, y) – dół płetwy, patrzy w prawo.
function syrena(c, x, y, s, wariant, rekwizyt) {
  const V = SYRENY[wariant === 3 ? 3 : (wariant || 0) % 3], SK = V.skora || SKORA, SKC = V.skoraC || SKORA_C;
  c.save(); c.translate(x, y); c.scale(s, s);
  // tylne włosy – długie fale za plecami
  c.fillStyle = V.wlC; c.beginPath();
  c.moveTo(5, -58); c.quadraticCurveTo(-6, -62, -9, -53); c.quadraticCurveTo(-16, -48, -12, -42);
  c.quadraticCurveTo(-18, -36, -13, -30); c.quadraticCurveTo(-17, -23, -10, -21); c.quadraticCurveTo(-13, -25, -8, -28);
  c.quadraticCurveTo(-9, -34, -5, -37); c.quadraticCurveTo(-7, -44, -1, -47); c.closePath(); c.fill();
  c.fillStyle = V.wl; c.beginPath();
  c.moveTo(4, -58); c.quadraticCurveTo(-5, -60, -7, -52); c.quadraticCurveTo(-13, -47, -9, -41);
  c.quadraticCurveTo(-14, -35, -9, -30); c.quadraticCurveTo(-6, -36, -4, -39); c.quadraticCurveTo(-5, -45, 0, -47); c.closePath(); c.fill();
  // ogon: od bioder w dół i łukiem w lewo, jaśniejszy pas z przodu
  pasekB(c, [1, -28, 9, -20, 6, -10, -6, -5], 11, 3, V.og);
  pasekB(c, [4, -26, 9.5, -19, 6, -11, -3, -6.5], 3.2, 1, V.ogJ);
  // płetwa w dwóch płatach
  c.fillStyle = V.pl; c.beginPath();
  c.moveTo(-5, -6); c.quadraticCurveTo(-13, -11, -21, -4); c.quadraticCurveTo(-14, -3, -9, 1);
  c.quadraticCurveTo(-3, 3, 3, 1); c.quadraticCurveTo(-1, -3, -5, -6); c.fill();
  c.fillStyle = V.ogJ; c.beginPath(); c.moveTo(-6, -5); c.quadraticCurveTo(-12, -6, -16, -3.5); c.quadraticCurveTo(-11, -4, -6, -3); c.fill();
  c.beginPath(); c.moveTo(-5, -4); c.quadraticCurveTo(-2, -1, 1, 0.5); c.quadraticCurveTo(-3, -1, -5, -4); c.fill();
  // ramię z tyłu
  c.strokeStyle = SKC; c.lineWidth = 2.4; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-1.5, -43); c.quadraticCurveTo(-5, -37, -2.5, -31); c.stroke();
  // tułów
  c.fillStyle = SK; c.beginPath();
  c.moveTo(-3, -44.5); c.lineTo(5, -44.5); c.quadraticCurveTo(8.5, -41, 7, -36); c.quadraticCurveTo(4.5, -33, 5.5, -27);
  c.lineTo(-4, -27); c.quadraticCurveTo(-2.5, -32, -4.5, -38); c.quadraticCurveTo(-5, -42, -3, -44.5); c.fill();
  c.fillRect(1.8, -48, 3.4, 4.5);
  // stanik z muszelek i złoty pas
  elipsa(c, 4.6, -38.6, 3.1, 2.3, V.gora); elipsa(c, -1.2, -38.9, 2.6, 2.2, V.gora);
  c.fillStyle = 'rgba(255,255,255,0.45)'; c.beginPath(); c.ellipse(4, -39.4, 1.4, 0.8, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = V.pas || KOL.zloto; c.beginPath();
  c.moveTo(-4.6, -28.5); c.lineTo(6.6, -28.5); c.lineTo(5.2, -25.6); c.lineTo(1.2, -22.5); c.lineTo(-3.2, -25.6); c.fill();
  if (V.ozd === 'korona') for (let k = 0; k < 5; k++) perla(c, -4 + k * 2.3, -24.6 + Math.abs(k - 2) * -0.4, 1.15);
  // ręka z przodu
  c.strokeStyle = SK; c.lineWidth = 2.2;
  if (rekwizyt === 'trojzab') {   // ręka uniesiona, trzyma trójząb
    c.strokeStyle = V.wlC; c.lineWidth = 1.4; c.beginPath(); c.moveTo(12, -12); c.lineTo(12, -64); c.stroke();
    c.beginPath(); c.moveTo(8.5, -66); c.lineTo(8.5, -61); c.quadraticCurveTo(12, -57, 15.5, -61); c.lineTo(15.5, -66); c.moveTo(12, -61); c.lineTo(12, -68); c.stroke();
    c.strokeStyle = SK; c.lineWidth = 2.2; c.beginPath(); c.moveTo(5.5, -42.5); c.quadraticCurveTo(9, -46, 11.5, -50); c.stroke();
  } else if (rekwizyt === 'perla') {   // obie dłonie unoszą perłę
    c.beginPath(); c.moveTo(5.5, -42.5); c.quadraticCurveTo(9, -45, 11, -48); c.stroke();
    perla(c, 12, -51.5, 4.2);
  } else { c.beginPath(); c.moveTo(5.5, -42.5); c.quadraticCurveTo(10, -38, 11.5, -33); c.stroke(); }
  // głowa (bez rysów twarzy), włosy na czubku, grzywka, spiczaste ucho
  c.fillStyle = SK; c.beginPath(); c.ellipse(4.2, -52.5, 4.7, 5.6, 0.15, 0, Math.PI * 2); c.fill();
  c.fillStyle = V.wl; c.beginPath(); c.ellipse(1.4, -55, 5.4, 4.6, -0.25, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.moveTo(3, -58.5); c.quadraticCurveTo(9, -58.5, 8.8, -53.5); c.quadraticCurveTo(6.5, -57, 2, -55.5); c.fill();
  // pasmo włosów na ramieniu
  pasekB(c, [0.5, -51, -3, -47, 0, -42, -4, -35], 3.6, 1, V.wl);
  if (V.ozd === 'kwiat') {   // różowa płetwa-ucho
    c.fillStyle = '#F7A8C8'; c.beginPath(); c.moveTo(2.5, -51.5); c.lineTo(-3.5, -57); c.lineTo(-2, -53); c.lineTo(-4.5, -51); c.closePath(); c.fill();
  } else {
    c.fillStyle = SK; c.beginPath(); c.moveTo(3, -50.5); c.lineTo(-1.5, -54.5); c.lineTo(3.8, -53); c.fill();
  }
  if (V.ozd === 'korona') {
    c.fillStyle = KOL.zloto; c.beginPath();
    c.moveTo(-2.2, -58.2); c.lineTo(-2.6, -63); c.lineTo(0, -60.4); c.lineTo(1.8, -64.4); c.lineTo(3.2, -60.2);
    c.lineTo(6, -62.6); c.lineTo(5.6, -57.8); c.closePath(); c.fill();
  } else if (V.ozd === 'koral') {
    c.strokeStyle = '#F58CA8'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(-2, -57); c.lineTo(-4, -62); c.moveTo(-3, -59.5); c.lineTo(-7, -61); c.moveTo(-2.5, -58); c.lineTo(0.5, -62.5);
    c.moveTo(-4, -62); c.lineTo(-5.5, -64); c.moveTo(-4, -62); c.lineTo(-2.5, -64.5); c.stroke();
  } else if (V.ozd === 'kwiat') {
    for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; elipsa(c, -0.5 + Math.cos(a) * 1.9, -58.5 + Math.sin(a) * 1.9, 1.6, 1.6, '#FFFFFF'); }
    kolo(c, -0.5, -58.5, 1.1, '#FFD45E');
  }
  c.restore();
}

// godła na sztandarach
function trojzab(c, x, y, s, kol) {
  c.strokeStyle = kol; c.lineWidth = 2 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y - 9 * s); c.lineTo(x, y + 9 * s);
  c.moveTo(x - 6 * s, y - 7 * s); c.lineTo(x - 6 * s, y - 2 * s); c.quadraticCurveTo(x, y + 4 * s, x + 6 * s, y - 2 * s); c.lineTo(x + 6 * s, y - 7 * s);
  c.moveTo(x - 3 * s, y + 6 * s); c.lineTo(x + 3 * s, y + 6 * s); c.stroke();
  c.fillStyle = kol;
  for (const k of [-6, 0, 6]) { c.beginPath(); c.moveTo(x + k * s - 2.2 * s, y - (k ? 6.5 : 8.5) * s); c.lineTo(x + k * s, y - (k ? 10 : 12) * s); c.lineTo(x + k * s + 2.2 * s, y - (k ? 6.5 : 8.5) * s); c.fill(); }
}
function muszlaGodlo(c, x, y, s, kol, kolC) {
  const r = 9 * s;
  c.fillStyle = kol; c.beginPath(); c.moveTo(x, y + r * 0.55);
  for (let i = 0; i <= 7; i++) {
    const a = Math.PI * 1.05 + i / 7 * Math.PI * 0.9, am = a + Math.PI * 0.9 / 14;
    c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    if (i < 7) c.quadraticCurveTo(x + Math.cos(am) * r * 1.16, y + Math.sin(am) * r * 1.16, x + Math.cos(a + Math.PI * 0.9 / 7) * r, y + Math.sin(a + Math.PI * 0.9 / 7) * r);
  }
  c.closePath(); c.fill();
  c.strokeStyle = kolC; c.lineWidth = 0.9 * s;
  for (let i = 1; i < 7; i++) { const a = Math.PI * 1.05 + i / 7 * Math.PI * 0.9; c.beginPath(); c.moveTo(x, y + r * 0.45); c.lineTo(x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9); c.stroke(); }
  c.fillStyle = kol; rr(c, x - 3.5 * s, y + r * 0.3, 7 * s, 3 * s, 1.5 * s); c.fill();
}

// Sztandar wiszący na złotym drążku z gałkami: złota obwódka, wcięcie w jaskółczy ogon, godło.
function sztandarWiszacy(c, x, yTop, w, h, godlo) {
  const muszla = godlo === 'muszla', kolA = muszla ? '#A04FA8' : '#5E45B3', kolB = muszla ? '#C46FC0' : '#7D62D2';
  const v = h * 0.2, ksztalt = (d) => {
    c.beginPath(); c.moveTo(x - w / 2 + d, yTop + 2); c.lineTo(x + w / 2 - d, yTop + 2); c.lineTo(x + w / 2 - d, yTop + h - d * 0.6);
    c.lineTo(x, yTop + h - v + d * 0.4); c.lineTo(x - w / 2 + d, yTop + h - d * 0.6); c.closePath();
  };
  c.fillStyle = KOL.zloto; ksztalt(0); c.fill();
  const g = c.createLinearGradient(0, yTop, 0, yTop + h); g.addColorStop(0, kolB); g.addColorStop(0.3, kolA); g.addColorStop(1, kolA);
  c.fillStyle = g; ksztalt(w * 0.13); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(x - w / 2 + w * 0.13, yTop + 2, w * 0.18, h * 0.6);
  if (muszla) muszlaGodlo(c, x, yTop + h * 0.46, w / 26, KOL.zloto, '#C98A26');
  else trojzab(c, x, yTop + h * 0.44, w / 26, KOL.zloto);
  c.fillStyle = KOL.zloto; rr(c, x - w / 2 - 4, yTop - 1.5, w + 8, 4, 2); c.fill();
  kolo(c, x - w / 2 - 4, yTop + 0.5, 3, KOL.zloto); kolo(c, x + w / 2 + 4, yTop + 0.5, 3, KOL.zloto);
  kolo(c, x - w / 2 - 4.6, yTop - 0.2, 1, '#FFF2C4'); kolo(c, x + w / 2 + 3.4, yTop - 0.2, 1, '#FFF2C4');
}

// latarnia: kołpak, szkło z prętami, stożek z kolcem (x – środek, y – góra uchwytu)
function latarniaWisz(c, x, y) {
  c.strokeStyle = KOL.zlotoCiemne; c.lineWidth = 1.6; c.beginPath(); c.arc(x, y + 2, 2.5, 0, Math.PI * 2); c.stroke();
  c.fillStyle = KOL.zloto; c.beginPath(); c.moveTo(x - 4, y + 5); c.lineTo(x + 4, y + 5); c.lineTo(x + 9, y + 11); c.lineTo(x - 9, y + 11); c.fill();
  rr(c, x - 10, y + 10, 20, 3.5, 1.5); c.fill();
  const g = c.createLinearGradient(0, y + 13, 0, y + 33); g.addColorStop(0, '#FFF9DA'); g.addColorStop(1, '#FFE38A');
  c.fillStyle = g; c.beginPath(); c.moveTo(x - 8, y + 13); c.lineTo(x + 8, y + 13); c.lineTo(x + 6, y + 32); c.lineTo(x - 6, y + 32); c.fill();
  c.fillStyle = KOL.zloto; for (const k of [-1, 1]) { c.beginPath(); c.moveTo(x + k * 8, y + 13); c.lineTo(x + k * 9.5, y + 13); c.lineTo(x + k * 7.5, y + 32); c.lineTo(x + k * 6, y + 32); c.fill(); }
  c.fillRect(x - 0.8, y + 13, 1.6, 19);
  kolo(c, x - 3, y + 21, 2.2, '#FFFFFF');
  c.fillStyle = KOL.zloto; rr(c, x - 8, y + 31, 16, 3.5, 1.5); c.fill();
  c.beginPath(); c.moveTo(x - 6, y + 34); c.lineTo(x + 6, y + 34); c.lineTo(x, y + 43); c.fill();
  kolo(c, x, y + 44, 1.6, KOL.zloto);
}

Object.assign(DEKO, {
  // posąg syreny na cokole z muszlą; wariant w 4. polu wpisu (0–2)
  posag(c, x, y, n, opt) {
    cien(c, x, y, 16);
    c.fillStyle = ARCH.cokolCien; rr(c, x - 14, y - 6, 28, 6, 2); c.fill();
    c.fillStyle = '#C9C1F0'; rr(c, x - 11, y - 18, 22, 13, 2); c.fill();
    c.fillStyle = '#B2A8E6'; c.fillRect(x + 6, y - 18, 5, 13);
    muszlaGodlo(c, x - 1, y - 11, 0.42, KOL.zloto, '#C98A26');
    c.fillStyle = ARCH.sciana; rr(c, x - 14, y - 21, 28, 4, 2); c.fill();
    c.fillStyle = KOL.zloto; c.fillRect(x - 11, y - 17, 22, 1.4);
    syrena(c, x + 5, y - 20, 1.15, opt == null ? n : opt);
  },
  // sztandar na złotym maszcie; opt: 'muszla' albo 'trojzab'
  sztandar(c, x, y, n, opt) {
    cien(c, x, y, 9);
    c.fillStyle = KOL.zlotoCiemne; rr(c, x - 5, y - 5, 10, 5, 2); c.fill();
    c.fillRect(x - 1.8, y - 84, 3.6, 80); c.fillStyle = KOL.zloto; c.fillRect(x - 0.6, y - 84, 1.4, 80);
    kolo(c, x, y - 87, 3.4, KOL.zloto); kolo(c, x - 1, y - 88, 1.1, '#FFF2C4');
    sztandarWiszacy(c, x, y - 78, 24, 46, opt || 'trojzab');
  },
  // latarnia wisząca na wygiętym maszcie
  latarniaW(c, x, y) {
    cien(c, x - 6, y, 9);
    c.fillStyle = ARCH.cokolCien; rr(c, x - 12, y - 6, 12, 6, 2); c.fill();
    c.fillStyle = KOL.zlotoCiemne; c.fillRect(x - 7.5, y - 86, 3, 82);
    c.strokeStyle = KOL.zlotoCiemne; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 6, y - 84); c.quadraticCurveTo(x - 2, y - 92, x + 8, y - 86); c.stroke();
    c.lineWidth = 1.6; c.beginPath(); c.arc(x - 9, y - 80, 3, -Math.PI / 2, Math.PI * 0.9); c.stroke();
    kolo(c, x - 6, y - 89, 2.6, KOL.zloto);
    c.strokeStyle = KOL.zloto; c.lineWidth = 1; c.beginPath(); c.moveTo(x + 8, y - 86); c.lineTo(x + 8, y - 80); c.stroke();
    latarniaWisz(c, x + 8, y - 80);
  },
  // fontanna: dwie misy, różowa muszla z perłą na szczycie, strugi wody
  fontanna(c, x, y) {
    cien(c, x, y, 50);
    c.fillStyle = ARCH.cokolCien; rr(c, x - 46, y - 8, 92, 8, 3); c.fill();
    elipsa(c, x, y - 24, 45, 10, '#E6E0FB');
    elipsa(c, x, y - 24, 40, 7, '#6EC3EE');
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.ellipse(x - 14, y - 25, 12, 2, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#C9C1F0'; c.fillRect(x - 6, y - 50, 12, 28); c.fillStyle = '#B2A8E6'; c.fillRect(x + 2, y - 50, 4, 28);
    c.fillStyle = KOL.zloto; c.fillRect(x - 7, y - 36, 14, 2.5);
    // górna misa
    c.fillStyle = '#C9C1F0'; c.beginPath(); c.ellipse(x, y - 52, 20, 9, 0, 0, Math.PI); c.fill();
    elipsa(c, x, y - 52, 21, 5, '#E6E0FB'); elipsa(c, x, y - 52, 17.5, 3.2, '#7CCBF0');
    // strugi z górnej misy do dolnej
    c.strokeStyle = 'rgba(160,225,250,0.9)'; c.lineWidth = 4; c.lineCap = 'round';
    for (const k of [-1, 1]) { c.beginPath(); c.moveTo(x + k * 18, y - 51); c.quadraticCurveTo(x + k * 27, y - 48, x + k * 29, y - 26); c.stroke(); }
    c.strokeStyle = 'rgba(220,245,255,0.9)'; c.lineWidth = 1.4;
    for (const k of [-1, 1]) { c.beginPath(); c.moveTo(x + k * 18, y - 51.5); c.quadraticCurveTo(x + k * 26, y - 48, x + k * 28, y - 27); c.stroke(); }
    // muszla z perłą i strużka z perły
    muszlaWachlarz(c, x, y - 54, 15, [ARCH.roz, ARCH.rozJasny]);
    c.fillStyle = ARCH.rozCien; rr(c, x - 5, y - 56, 10, 4, 2); c.fill();
    perla(c, x, y - 61, 4.2);
    c.strokeStyle = 'rgba(200,240,255,0.85)'; c.lineWidth = 2;
    for (const k of [-1, 1]) { c.beginPath(); c.moveTo(x, y - 66); c.quadraticCurveTo(x + k * 8, y - 76, x + k * 13, y - 57); c.stroke(); }
    // przednia ściana dolnej misy
    c.fillStyle = '#C9C1F0'; c.beginPath(); c.moveTo(x - 45, y - 24); c.lineTo(x - 42, y - 8); c.lineTo(x + 42, y - 8); c.lineTo(x + 45, y - 24);
    c.ellipse(x, y - 24, 45, 10, 0, 0, Math.PI); c.fill();
    c.fillStyle = '#B2A8E6'; c.fillRect(x - 43, y - 13, 86, 5);
    c.fillStyle = KOL.zloto; c.fillRect(x - 44, y - 17, 88, 1.8);
    for (const k of [-24, 0, 24]) muszlaGodlo(c, x + k, y - 20, 0.3, KOL.zloto, '#C98A26');
  },
  // cokół z płycinami i złotą muszlą na szczycie
  cokolMuszla(c, x, y) {
    cien(c, x, y, 15);
    c.fillStyle = ARCH.cokolCien; rr(c, x - 13, y - 6, 26, 6, 2); c.fill();
    c.fillStyle = '#C9C1F0'; c.fillRect(x - 10, y - 32, 20, 27); c.fillStyle = '#B2A8E6'; c.fillRect(x + 5, y - 32, 5, 27);
    c.fillStyle = '#A39AE0'; rr(c, x - 7, y - 27, 14, 17, 2); c.fill();
    muszlaGodlo(c, x, y - 19, 0.5, KOL.zloto, '#C98A26');
    c.fillStyle = ARCH.sciana; rr(c, x - 13, y - 36, 26, 5, 2); c.fill();
    c.fillStyle = KOL.zloto; c.fillRect(x - 10, y - 31, 20, 1.4);
    muszlaWachlarz(c, x, y - 37, 11, ['#E9A93A', '#F7CF5E']);
    c.fillStyle = '#E9A93A'; rr(c, x - 4, y - 39, 8, 3.5, 1.5); c.fill();
  },
  // smukły słupek z perłą w złotej czarce
  cokolPerla(c, x, y) {
    cien(c, x, y, 12);
    c.fillStyle = ARCH.cokolCien; rr(c, x - 10, y - 6, 20, 6, 2); c.fill();
    c.fillStyle = ARCH.sciana; rr(c, x - 9, y - 9, 18, 4, 2); c.fill();
    c.fillStyle = '#C9C1F0'; c.fillRect(x - 6, y - 40, 12, 32); c.fillStyle = '#B2A8E6'; c.fillRect(x + 2, y - 40, 4, 32);
    c.fillStyle = KOL.zloto; c.fillRect(x - 7, y - 36, 14, 3);
    c.fillStyle = ARCH.sciana; rr(c, x - 9, y - 44, 18, 5, 2); c.fill();
    c.fillStyle = KOL.zloto; c.beginPath(); c.ellipse(x, y - 46, 7, 4, 0, 0, Math.PI); c.fill(); c.fillRect(x - 2, y - 45, 4, 2);
    perla(c, x, y - 51, 6.5);
  },
  // waza na nóżce z koralami i wodorostem
  waza(c, x, y, n) {
    cien(c, x, y, 15);
    rysujKoral(c, x - 6, y - 26, n, 1.05, ['#F37DB5', '#FFB3D6']);
    rysujKoral(c, x + 7, y - 25, n + 1, 0.85, ['#9A72E0', '#C8A8FA']);
    c.fillStyle = '#483FAE';
    for (const [dx, a, h] of [[1, -0.25, 15], [4, 0.3, 12], [-2, -0.6, 10]]) {
      c.save(); c.translate(x + dx, y - 26); c.rotate(a); c.beginPath(); c.ellipse(0, -h / 2, 2.6, h / 2, 0, 0, Math.PI * 2); c.fill(); c.restore();
    }
    c.fillStyle = ARCH.cokolCien; rr(c, x - 10, y - 5, 20, 5, 2); c.fill();
    c.fillStyle = '#B2A8E6'; c.fillRect(x - 3.5, y - 12, 7, 8);
    c.fillStyle = '#C9C1F0'; c.beginPath(); c.moveTo(x - 15, y - 27); c.quadraticCurveTo(x - 14, y - 12, x, y - 11); c.quadraticCurveTo(x + 14, y - 12, x + 15, y - 27); c.fill();
    c.fillStyle = '#B2A8E6'; c.beginPath(); c.moveTo(x + 6, y - 27); c.lineTo(x + 15, y - 27); c.quadraticCurveTo(x + 14, y - 13, x + 4, y - 11.3); c.fill();
    c.fillStyle = ARCH.sciana; rr(c, x - 17, y - 30, 34, 4.5, 2); c.fill();
    c.fillStyle = KOL.zloto; c.fillRect(x - 13, y - 22, 26, 1.6);
  }
});
