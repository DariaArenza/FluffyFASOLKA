// RPG „Mysia Wyprawa” – rysowanie pola walki Poligonu (canvas #pole).
// Grafika tymczasowa: fasolki w kolorze futra z ikonką roli (do podmiany na mysz z briefu).
// Drużyna po lewej (przód bliżej środka), wrogowie po prawej; u góry pasek kolejki 8 ruchów.

let pCtx = null, pW = 0, pH = 0, pDpr = 1;
const pFloat = [];   // unoszące się liczby {u, txt, kol, t}
let pLunge = null;   // {u, t} – wyskok aktora

function pRozmiar() {
  const cv = document.getElementById("pole");
  pDpr = Math.min(2, window.devicePixelRatio || 1);
  pW = cv.clientWidth; pH = cv.clientHeight;
  cv.width = Math.round(pW * pDpr); cv.height = Math.round(pH * pDpr);
  pCtx = cv.getContext("2d");
}

function pR() { return Math.max(14, Math.min(pW * 0.075, pH / 11)); }

// Pozycja jednostki na polu.
function pPoz(B, u) {
  const linia = B.units.filter(x => x.side === u.side && x.line === u.line);
  const i = linia.indexOf(u), n = linia.length;
  const top = pH * 0.24, bot = pH * 0.93;
  const y = top + (bot - top) * (i + 0.5) / n + (u.line === "B" ? pR() * 0.6 : 0);
  const fx = u.side === "H" ? (u.line === "F" ? 0.37 : 0.14) : (u.line === "F" ? 0.63 : 0.86);
  let x = fx * pW;
  if (pLunge && pLunge.u === u) x += (u.side === "H" ? 1 : -1) * Math.sin(Math.min(1, pLunge.t / 0.25) * Math.PI) * pR() * 0.8;
  return { x, y };
}

function pDodajZdarzenia(B, ev) {
  ev.forEach(e => {
    if (e.typ === "dmg") pFloat.push({ u: e.u, txt: "−" + e.v + (e.kryt ? "!" : ""), kol: e.kryt ? "#FFD25A" : "#FF8C7A", t: 0 });
    else if (e.typ === "heal") { if (e.v > 0) pFloat.push({ u: e.u, txt: "+" + e.v, kol: "#8CF08C", t: 0 }); }
    else if (e.typ === "tarcza") pFloat.push({ u: e.u, txt: "🛡" + e.v, kol: "#CFE0FF", t: 0 });
    else if (e.typ === "unik") pFloat.push({ u: e.u, txt: "unik", kol: "#FFFFFF", t: 0 });
    else if (e.typ === "status" && RPG_STATUS[e.s].ic) pFloat.push({ u: e.u, txt: RPG_STATUS[e.s].ic, kol: "#fff", t: 0 });
    else if (e.typ === "super") pFloat.push({ u: e.u, txt: "★ SUPER", kol: "#F2B84B", t: 0 });
  });
  if (B.aktor) pLunge = { u: B.aktor, t: 0 };
}

function pFasolka(c, x, y, r, kol, laty, prawo, martwy) {
  c.save();
  c.translate(x, y);
  if (martwy) { c.rotate(prawo ? -1.4 : 1.4); c.globalAlpha = 0.35; }
  if (!prawo) c.scale(-1, 1);
  // cień
  c.fillStyle = "rgba(0,0,0,.18)";
  c.beginPath(); c.ellipse(0, r * 0.95, r * 0.9, r * 0.2, 0, 0, 7); c.fill();
  // uszy
  c.fillStyle = "#C6BEB5"; c.beginPath(); c.arc(-r * 0.15, -r * 0.85, r * 0.38, 0, 7); c.fill();
  c.fillStyle = kol; c.beginPath(); c.arc(r * 0.3, -r * 0.8, r * 0.42, 0, 7); c.fill();
  c.fillStyle = "#E2B4AD"; c.beginPath(); c.arc(r * 0.3, -r * 0.8, r * 0.24, 0, 7); c.fill();
  // ciało-fasolka
  c.fillStyle = kol;
  c.beginPath(); c.ellipse(0, 0, r * 0.82, r, 0.25, 0, 7); c.fill();
  if (laty) { c.fillStyle = laty; c.beginPath(); c.ellipse(-r * 0.25, r * 0.25, r * 0.38, r * 0.3, 0.5, 0, 7); c.fill(); }
  // oko i nosek
  c.fillStyle = "#231F20"; c.beginPath(); c.arc(r * 0.4, -r * 0.25, r * 0.1, 0, 7); c.fill();
  c.fillStyle = "#E2B4AD"; c.beginPath(); c.arc(r * 0.8, -r * 0.05, r * 0.09, 0, 7); c.fill();
  c.restore();
}

function pRysuj(B, dt) {
  const c = pCtx; if (!c) return;
  c.setTransform(pDpr, 0, 0, pDpr, 0, 0);
  // tło: niebo i ziemia
  const g = c.createLinearGradient(0, 0, 0, pH);
  g.addColorStop(0, "#4A3E86"); g.addColorStop(0.55, "#6B5BA8"); g.addColorStop(0.56, "#5E8A6A"); g.addColorStop(1, "#4C7457");
  c.fillStyle = g; c.fillRect(0, 0, pW, pH);
  const r = pR();
  if (pLunge) { pLunge.t += dt; if (pLunge.t > 0.3) pLunge = null; }

  // pasek kolejki
  const kol = wPodglad(B, 8), s = Math.min(pW / 9.5, 40);
  c.font = "bold 12px sans-serif"; c.textAlign = "left"; c.textBaseline = "middle"; c.fillStyle = "#fff";
  c.fillText("Runda " + Math.min(B.round, RPG_STROJ.limitRund) + "/" + RPG_STROJ.limitRund, 8, 14);
  kol.forEach((u, i) => {
    const x = 8 + s * 0.5 + i * (s + 3), y = 28 + s * 0.5;
    c.fillStyle = u.side === "H" ? "#3B6FB0" : "#A0444A";
    if (i === 0) { c.fillStyle = "#F2B84B"; }
    c.beginPath(); c.arc(x, y, s * 0.5, 0, 7); c.fill();
    c.fillStyle = u.side === "H" ? RPG_BOH[u.typ].futro : RPG_WROG[u.typ].kolor;
    c.beginPath(); c.arc(x, y, s * 0.4, 0, 7); c.fill();
    c.font = Math.round(s * 0.45) + "px sans-serif"; c.textAlign = "center";
    c.fillText(u.side === "H" ? RPG_BOH[u.typ].icon : RPG_WROG[u.typ].icon, x, y + 1);
  });

  // jednostki
  B.units.forEach(u => {
    const p = pPoz(B, u);
    const D = u.side === "H" ? RPG_BOH[u.typ] : RPG_WROG[u.typ];
    const rr = u.boss ? r * 1.45 : r;
    if (!u.dead && B.aktor === u && !B.over) {
      c.fillStyle = "rgba(242,184,75,.35)"; c.beginPath(); c.arc(p.x, p.y, rr * 1.35, 0, 7); c.fill();
    }
    if (u.side === "H") pFasolka(c, p.x, p.y, rr, D.futro, D.laty, true, u.dead);
    else {
      c.save(); if (u.dead) c.globalAlpha = 0.3;
      c.fillStyle = D.kolor; c.beginPath(); c.ellipse(p.x, p.y, rr * 0.95, rr, 0, 0, 7); c.fill();
      c.restore();
    }
    c.save(); if (u.dead) c.globalAlpha = 0.3;
    c.font = Math.round(rr * (u.side === "H" ? 0.8 : 1.1)) + "px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText(D.icon, p.x + (u.side === "H" ? -rr * 0.1 : 0), u.side === "H" ? p.y - rr * 1.35 : p.y);
    c.restore();
    if (u.dead) return;
    if (u.st.zam) { c.fillStyle = "rgba(170,220,255,.45)"; c.fillRect(p.x - rr, p.y - rr, rr * 2, rr * 2); }
    // cel drużyny
    if (B.target === u) {
      c.strokeStyle = "#FF6B6B"; c.lineWidth = 2.5; c.setLineDash([5, 4]);
      c.beginPath(); c.arc(p.x, p.y, rr * 1.25, 0, 7); c.stroke(); c.setLineDash([]);
    }
    // pasek HP + tarcza
    const bw = rr * 2, bx = p.x - rr, by = p.y + rr * 1.1;
    c.fillStyle = "rgba(0,0,0,.45)"; c.fillRect(bx, by, bw, 5);
    c.fillStyle = u.side === "H" ? "#7BD37B" : "#F07070"; c.fillRect(bx, by, bw * wProc(u), 5);
    if (u.st.tarcza) { c.fillStyle = "rgba(200,220,255,.9)"; c.fillRect(bx, by - 3, bw * Math.min(1, u.st.tarcza.v / u.maxHp), 2.5); }
    // statusy
    const ik = Object.keys(u.st).filter(k => RPG_STATUS[k] && RPG_STATUS[k].ic && k !== "tarcza");
    c.font = "11px sans-serif"; c.textAlign = "left";
    ik.forEach((k, i) => c.fillText(RPG_STATUS[k].ic, bx + i * 12, by + 13));
    c.fillStyle = "#fff"; c.font = "10px sans-serif"; c.textAlign = "center";
    if (u.side === "E") c.fillText(u.name, p.x, p.y - rr * 1.15);
  });

  // unoszące się liczby
  c.textAlign = "center"; c.font = "bold 14px sans-serif";
  for (let i = pFloat.length - 1; i >= 0; i--) {
    const f = pFloat[i]; f.t += dt;
    if (f.t > 1.1) { pFloat.splice(i, 1); continue; }
    const p = pPoz(B, f.u), nr = pFloat.filter(x => x.u === f.u).indexOf(f);
    c.globalAlpha = Math.max(0, 1 - f.t / 1.1);
    c.fillStyle = "rgba(0,0,0,.5)"; c.fillText(f.txt, p.x + 1, p.y - r * 0.4 - f.t * 30 - nr * 14 + 1);
    c.fillStyle = f.kol; c.fillText(f.txt, p.x, p.y - r * 0.4 - f.t * 30 - nr * 14);
    c.globalAlpha = 1;
  }
}

// Dotknięcie pola: wróg pod palcem (albo null).
function pKtoPod(B, x, y) {
  let best = null, bd = 1e9;
  B.units.forEach(u => {
    if (u.dead || u.side !== "E") return;
    const p = pPoz(B, u), d = Math.hypot(p.x - x, p.y - y);
    if (d < pR() * (u.boss ? 2 : 1.5) && d < bd) { bd = d; best = u; }
  });
  return best;
}
