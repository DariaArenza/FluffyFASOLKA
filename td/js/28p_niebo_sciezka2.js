// 28p_niebo_sciezka2.js — Little Bean Defense, mapa 2: trawa przy ścieżce i wtopienie dużych ozdób w wyspę (23.12.2026).
// Zasada kompozycji: jedna duża, własna ozdoba na wyspę (sky.deco w 24d), a drobiazgi wyłącznie wzdłuż drogi (skyVerge).
const VG = { d: "#CF6496", m: "#DD7BA8", l: "#F9C3DA", puff: "#FFFDFF", puffD: "#D9CBEF", core: "#F2B53C", stem: "#6FA58C" };
// kępa źdźbeł: k – wielkość, dir – w którą stronę się kładzie (−1…1)
function vgTuft(x, y, k, dir) {
  for (const [dx, h, lean, c] of [
    [-4.6, 6.5, -3.4, VG.d],
    [4.6, 6, 3.6, VG.d],
    [-2.4, 9.5, -2, VG.m],
    [2.6, 9, 2.4, VG.d],
    [0.2, 12, 0.6, VG.m],
    [-1.2, 6.5, -1.4, VG.l],
    [1.8, 5.6, 1.4, VG.l],
  ])
    dmBlade(x + dx * k, y, (lean + dir * 2.4) * k, -h * k, 1.15 * k, c);
}
// malutki dmuchawiec przy drodze
function vgPuff(x, y, k) {
  ctx.strokeStyle = VG.stem;
  ctx.lineWidth = 1.1 * k;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + 1.4 * k, y - 6 * k, x + 0.4 * k, y - 11 * k);
  ctx.stroke();
  ctx.fillStyle = VG.puffD;
  circ(x + 0.7 * k, y - 12.4 * k, 4 * k);
  ctx.fillStyle = VG.puff;
  circ(x + 0.1 * k, y - 13 * k, 3.6 * k);
  ctx.fillStyle = VG.core;
  circ(x + 0.4 * k, y - 12.7 * k, 1.1 * k);
}
// Trawa wystająca przy obu brzegach drogi: stały rytm – fala pięciu kęp (mała, średnia, duża, średnia, mała), oddech, znowu fala.
// Przy największej kępie co drugiej fali rosną dwa malutkie dmuchawce. Tylko na lądzie; nie przy schodach, mostkach, wietrze i kręgach.
function skyVerge() {
  const S = skyRoad(),
    I = skyIsles().filter((G) => !G.small),
    land = (x, y) => I.some((G) => G.g.some((sh) => skyInShape(sh, x, y))),
    out = [];
  for (const side of [-1, 1]) {
    let next = side < 0 ? 12 : 40, n = 0;
    for (let i = 0; i < S.length; i++) {
      const s = S[i];
      if (s.cut) next = s.d + 12;
      if (s.d < next) continue;
      const step = n++ % 7;
      next = s.d + (step === 4 ? 12 : 9);
      if (step > 4) continue; // oddech
      if (s.k || s.br || s.gap) continue;
      const nx = -Math.sin(s.ang) * side, ny = Math.cos(s.ang) * side,
        x = s.x + nx * 18, y = s.y + ny * 17 + (ny > 0.3 ? 4 : 1);
      if (!land(x, y + 2) || !land(x + nx * 3, y + 3)) continue;
      if (S.some((q) => (q.x - x) ** 2 + (q.y - y + 3) ** 2 < 210)) continue; // nie na innym kawałku drogi
      if (tdPads().some((p) => Math.abs(p.x - x) < 27 && Math.abs(p.y - y) < 18)) continue;
      out.push({ x, y, k: [0.62, 0.84, 1.08, 0.86, 0.6][step], dir: (step - 2) * 0.45, p: step === 2 && Math.floor(n / 7) % 2 === (side > 0 ? 1 : 0) });
    }
  }
  out.sort((a, b) => a.y - b.y);
  for (const o of out) {
    if (o.p) vgPuff(o.x - 4, o.y, 0.95), vgPuff(o.x + 4.5, o.y + 1, 0.7);
    vgTuft(o.x, o.y, o.k, o.dir);
  }
}
// Podstawa dużej ozdoby: łagodny wzgórek pod spodem i pierścień traw z przodu, wyższy po bokach – ozdoba wyrasta z wyspy.
function dmMound(x, w) {
  ctx.fillStyle = "rgba(190,72,132,.32)";
  ell(x + w * 0.05, 3.4, w * 1.06, w * 0.2);
  ctx.fillStyle = "#E88FB6";
  ell(x, 1.6, w, w * 0.18);
  ctx.fillStyle = "#F6B6D2";
  ell(x - w * 0.12, -0.2, w * 0.78, w * 0.12);
}
function dmSkirt(x, w) {
  for (const [u, k] of [[-0.94, 1.0], [0.95, 0.95], [-0.7, 1.35], [0.72, 1.25], [-0.42, 0.85], [0.45, 0.8]]) vgTuft(x + u * w, 4.4 - Math.abs(u) * 3.2, k, u);
}
// [środek, połowa szerokości] w jednostkach ozdoby
const DM_FOOT = { dmTree: [0, 34], dmGiant: [4, 34], dmBlown: [14, 26], dmFork: [0, 0], dmTrio: [0, 26], dmOne: [0, 18], dmBuds: [0, 24], dmPampas: [0, 26], dmBent: [2, 40], dmArch: [0, 46], dmGazebo: [0, 50], dmChime: [0, 26] };
for (const t in DM_FOOT) {
  const [x, w] = DM_FOOT[t], f = SKY_DECO[t];
  if (!w || !f) continue;
  SKY_DECO[t] = (...a) => { if (skyIsTop()) return f(...a); dmMound(x, w); f(...a); dmSkirt(x, w); };
}
