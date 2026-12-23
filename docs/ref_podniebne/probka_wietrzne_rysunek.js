// Szkic (nie jest częścią gry): propozycje jednego stylu platform dla mapy 2 – wołane w przeglądarce na stronie td/index.html?mapa2.
const WV = {
  a: { g: "#A9D68C", gL: "#C2E6A2", gM: "#98C87C", gD: "#7FB36B" },
  b: { g: "#A6DB8E", gL: "#C3EBAA", gM: "#94CD7E", gD: "#79B86E" },
  c: { g: "#B4D67E", gL: "#CBE697", gM: "#A4C96F", gD: "#8CB45F" },
  d: { g: "#93D3A6", gL: "#B2E5BF", gM: "#82C597", gD: "#69AE85" },
};
const wvD = (G, x, dep) => dep * Math.pow(Math.max(0, Math.sin((Math.PI * (x - G.x0)) / (G.x1 - G.x0))), 0.6);
// pas pod trawą między dwiema głębokościami (funkcje x → px od brzegu trawy)
function wvStrip(G, f0, f1, col, pad) {
  ctx.fillStyle = col;
  ctx.beginPath();
  const a = Math.ceil(G.x0) + (pad || 1), b = Math.floor(G.x1) - (pad || 1);
  for (let x = a; x <= b; x += 2) ctx.lineTo(x, skyBot(G, x) + f0(x));
  for (let x = b; x >= a; x -= 2) ctx.lineTo(x, skyBot(G, x) + f1(x));
  ctx.closePath();
  ctx.fill();
}
// zawijas wiatru: spirala z ogonem
function wvCurl(x, y, r, dir, col, w) {
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(x - dir * r * 3.4, y + r * 1.0);
  ctx.quadraticCurveTo(x - dir * r * 1.6, y + r * 1.25, x, y + r);
  for (let i = 0; i <= 26; i++) { const t = i / 26, a = Math.PI / 2 - t * 5.2, q = r * (1 - 0.72 * t); ctx.lineTo(x + dir * q * Math.cos(a), y + q * Math.sin(a)); }
  ctx.stroke();
}
function wvRock(G) {
  const s = G.small, w = G.x1 - G.x0, st = G.st;
  if (st === "a") { // skała wyrzeźbiona wiatrem: płynne warstwy
    const dep = s ? 20 : 40, cols = ["#7F7FC4", "#9A8FD2", "#B9A0DA", "#D8B1D8", "#EFC4CC"], n = cols.length;
    const f = (k) => (x) => (k ? 5 : 0) + (wvD(G, x, dep) * k) / n + (k && k < n ? (s ? 0.8 : 1.8) * Math.sin(x * 0.06 + k * 1.3) * Math.min(1, wvD(G, x, dep) / 14) : 0);
    for (let k = n; k > 0; k--) wvStrip(G, () => 0, f(k), cols[n - k]);
    if (!s) for (const [q, k, d] of [[0.33, 1, 1], [0.68, 0.8, -1]]) { const x = G.x0 + w * q; wvCurl(x, skyBot(G, x) + 19, 5.5 * k, d, "rgba(255,246,238,.75)", 1.8); }
  } else if (st === "b") { // wyspa na obłoku
    const row = (step, r, dy, col, ph) => { ctx.fillStyle = col; for (let x = G.x0 + r * 0.7; x <= G.x1 - r * 0.6; x += step) { const k = 0.62 + 0.38 * Math.sin((Math.PI * (x - G.x0)) / w); circ(x, skyBot(G, x) + dy * k, r * k * (0.86 + 0.16 * Math.sin(x * 0.9 + ph))); } };
    const z = s ? 0.55 : 1;
    row(15 * z, 16 * z, 21 * z, "#C9BCEB", 1); row(17 * z, 15 * z, 16 * z, "#E3D3F3", 3); row(18 * z, 13 * z, 10 * z, "#FFF3F1", 5);
    if (!s) for (const [q, d] of [[0.3, 1], [0.7, -1]]) { const x = G.x0 + w * q; wvCurl(x, skyBot(G, x) + 15, 4.6, d, "#CDBFEA", 1.8); }
  } else if (st === "c") { // kremowy kamienny murek z falą wiatru
    const dep = s ? 14 : 32, h = s ? 9 : 14;
    wvStrip(G, () => 0, (x) => h + wvD(G, x, dep), "#8C86CC", 2);
    ctx.save(); ctx.clip(); ctx.fillStyle = "#A29CDC"; ctx.fillRect(G.x0, G.y0, w * 0.3, 400); ctx.fillStyle = "#7871BA"; ctx.beginPath(); ctx.moveTo(G.x0 + w * 0.72, G.y0); ctx.lineTo(G.x1, G.y0); ctx.lineTo(G.x1, G.front + 60); ctx.lineTo(G.x0 + w * 0.6, G.front + 60); ctx.fill(); ctx.restore();
    wvStrip(G, () => h, () => h + 3, "#C4B59C"); wvStrip(G, () => 0, () => h, "#F3EBDD");
    ctx.save(); ctx.clip();
    const st2 = s ? 11 : 15, r = s ? 2.2 : 3.2;
    for (let x = G.x0 + st2 * 0.7; x < G.x1; x += st2) wvCurl(x, skyBot(G, x) + h * 0.62, r, 1, "#B7A3DC", s ? 1.2 : 1.7);
    ctx.restore();
  } else { // dzwonki wiatrowe pod wyspą
    const dep = s ? 13 : 24;
    const n = s ? 3 : Math.round(w / 34);
    for (let i = 1; i <= n; i++) {
      const x = G.x0 + (w * i) / (n + 1), y = skyBot(G, x) + 4 + wvD(G, x, dep) * 0.8, l = (s ? 4 : 7) + (i % 3) * (s ? 2 : 4), k = s ? 0.62 : 1, c = [["#A9DDF8", "#E4F6FF", "#7DC3EC"], ["#F6C1DC", "#FFE6F2", "#E59CC4"]][i % 2];
      ctx.strokeStyle = "#E9C46A"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + l + 2); ctx.stroke();
      ctx.fillStyle = "#F4C74F"; circ(x, y + l + 2, 1.8 * k);
      const Y = y + l + 3, H = 15 * k, W = 4.4 * k;
      for (const [col, p] of [[c[0], [[0, 0], [W, H * 0.35], [0, H], [-W, H * 0.35]]], [c[1], [[0, 0], [-W, H * 0.35], [-W * 0.15, H * 0.42]]], [c[2], [[W, H * 0.35], [0, H], [-W * 0.15, H * 0.42]]]]) { ctx.fillStyle = col; ctx.beginPath(); for (const q of p) ctx.lineTo(x + q[0], Y + q[1]); ctx.closePath(); ctx.fill(); }
    }
    wvStrip(G, () => 0, (x) => 5 + wvD(G, x, dep), "#7F86CC", 2);
    ctx.save(); ctx.clip(); ctx.fillStyle = "#979EDD"; ctx.fillRect(G.x0, G.y0, w * 0.3, 400); ctx.fillStyle = "#6D73B8"; ctx.fillRect(G.x0 + w * 0.74, G.y0, w, 400); ctx.restore();
  }
}
tdSkyIsle2 = function (G) {
  const c = WV[G.st];
  wvRock(G);
  // trawa: gładki brzeg z miękką falbanką
  ctx.fillStyle = c.gD; skyGroupPath(G, 3); ctx.fill();
  for (let x = G.x0 + 7; x < G.x1 - 5; x += 9) circ(x, skyBot(G, x) + 1.6, 3.6 + 1.1 * Math.sin(x * 0.7));
  ctx.fillStyle = c.g; skyGroupPath(G, 0); ctx.fill();
  ctx.save(); skyGroupPath(G, 0); ctx.clip();
  for (const p of G.patch) { ctx.fillStyle = p.c ? c.gL : c.gM; ell(p.x, p.y, p.rx * 1.1, p.ry); }
  G.tuft.forEach((t, i) => i % 2 || skyTuft(t.x, t.y, t.s, t.c ? c.gD : c.gM));
  ctx.fillStyle = c.gL; for (const q of G.dot) circ(q.x, q.y, 0.9);
  ctx.restore();
};
function wvProbka() {
  const E = (...a) => ["e", ...a], out = document.createElement("canvas"); out.width = 1920; out.height = 1200;
  const o = out.getContext("2d"), g = o.createLinearGradient(0, 0, 0, 1200); g.addColorStop(0, "#B9B4EA"); g.addColorStop(0.55, "#F3CBD9"); g.addColorStop(1, "#FFE3C2"); o.fillStyle = g; o.fillRect(0, 0, 1920, 1200);
  tdSkySea = () => {}; skyDecoLayer = () => {};
  ["a", "b", "c", "d"].forEach((st, i) => {
    Object.assign(TD_LEVELS[1], { B: null, fork: null, w: 480, h: 290, A: skyPath([[60, 165], [170, 165, ""], [235, 115, ""], [520, 115, ""]]), pads: [[150, 105], [350, 225]],
      sky: { blob: 1, padSt: [null, st], isles: [{ st, g: [E(160, 150, 116, 50), E(224, 118, 72, 44), E(110, 122, 66, 42)] }, { st, g: [E(420, 118, 62, 36), E(480, 112, 60, 40)] }] } });
    tdStart(1); const c = document.createElement("canvas"); c.width = 960; c.height = 600; ctx = c.getContext("2d"); ctx.scale(2, 2); tdSkyStatic();
    ctx.textAlign = "left"; ctx.font = "700 14px DejaVu Sans"; const t = ["A. Rzeźbione wiatrem", "B. Na obłokach", "C. Kamienny murek z falą", "D. Dzwonki wiatrowe"][i], w = ctx.measureText(t).width + 22;
    ctx.fillStyle = "#fff"; rr(20, 16, w, 24, 12); ctx.fill(); ctx.fillStyle = "#4B3F78"; ctx.fillText(t, 31, 33);
    o.drawImage(c, (i % 2) * 960, i > 1 ? 600 : 0);
  });
  return out.toDataURL();
}
