// K4 (punkt 13): trzy plany jak w Podwodnej twierdzy.
// Przód – kaustyka: miękkie, falujące pierścienie światła z tafli na wolnym lądzie (jak tdPzCaustics w Fasolce),
// tylko na kamieniu: bez ulicy, pól, budynków i pałacu. Miejsca w stałej siatce, bez losowania; przy CALM nieruchome.
// Tył – głębia: ciemniejsze dno mapy daleko od lądu jest w rysujGlebiny (29b), sylwetki w rysujWidokTla (29),
// promienie w rysujLune (26); tu tylko maska i rysowanie kaustyki.

let MASKA_KAUST = null;   // płótno mapy: biały = wolny kamień (tu wolno rysować refleksy)
let _kaustV = null;
function przygotujKaustyke(M) {
  const k = document.createElement('canvas'); k.width = M.szer; k.height = M.wys;
  const c = k.getContext('2d');
  c.fillStyle = '#fff'; c.fill(LAD);
  c.globalCompositeOperation = 'destination-out';
  c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = UL_SZER + 10; c.strokeStyle = '#000';
  for (const o of Object.values(M.odc)) { c.beginPath(); o.px.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); }
  c.fillStyle = '#000';
  for (const p of M.dane.pola) { c.beginPath(); c.arc((p[0] + 0.5) * T, (p[1] + 0.5) * T, 26, 0, Math.PI * 2); c.fill(); }
  for (const o of obrysyDeko(M)) c.fillRect(o.x0 - 4, o.y0 - 4, o.x1 - o.x0 + 8, o.y1 - o.y0 + 8);
  for (const [x, y] of AKCENTY) c.fillRect(x - 30, y - 44, 60, 52);
  const sx = (M.dane.skarbiec[0] + 0.5) * T, yd = (M.dane.skarbiec[1] + 0.5) * T - 18;
  c.fillRect(sx - 140, 0, 280, yd + 40);
  MASKA_KAUST = k;
}

function rysujKaustyke(c, M, kx, ky, w, h) {
  if (!MASKA_KAUST) return;
  if (!_kaustV) { _kaustV = document.createElement('canvas'); }
  const s = 2, V = _kaustV; if (V.width !== Math.ceil(w * s) || V.height !== Math.ceil(h * s)) { V.width = Math.ceil(w * s); V.height = Math.ceil(h * s); }
  const v = V.getContext('2d'), t = CALM ? 0 : czas;
  v.setTransform(1, 0, 0, 1, 0, 0); v.clearRect(0, 0, V.width, V.height);
  v.setTransform(s, 0, 0, s, -kx * s, -ky * s);
  v.strokeStyle = 'rgba(255,248,232,0.2)'; v.lineWidth = 1.3; v.lineJoin = 'round';
  const x0 = Math.floor(kx / 36) - 1, x1 = Math.ceil((kx + w) / 36) + 1, y0 = Math.floor(ky / 24) - 1, y1 = Math.ceil((ky + h) / 24) + 1;
  for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) {
    const n = i * 7 + j * 13;
    const cx = i * 36 + (j % 2) * 18 + 5 * Math.sin(0.5 * t + n), cy = j * 24 + 2.5 * Math.sin(0.7 * t + 1.3 * n), r = 9 + 2.5 * Math.sin(0.9 * t + 2.1 * n);
    v.beginPath();
    for (let q = 0; q <= 14; q++) {
      const a = q / 14 * 6.283, rr2 = r * (0.8 + 0.22 * Math.sin(3 * a + t + n));
      v.lineTo(cx + Math.cos(a) * rr2 * 1.5, cy + Math.sin(a) * rr2 * 0.55);
    }
    v.stroke();
  }
  // tylko wolny kamień
  v.setTransform(1, 0, 0, 1, 0, 0); v.globalCompositeOperation = 'destination-in';
  v.drawImage(MASKA_KAUST, kx, ky, w, h, 0, 0, V.width, V.height);
  v.globalCompositeOperation = 'source-over';
  c.drawImage(V, kx, ky, w, h);
}
