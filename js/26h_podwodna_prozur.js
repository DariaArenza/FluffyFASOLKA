// 26h_podwodna_prozur.js — Podwodna twierdza, część 8: wygląd mapy „Podwodny Skarb Prozura” (pole look: "pz" w TD_LEVELS).
// Płaska grafika bez cieni, wzorowana na referencji: granatowa głębia z miękkimi pasmami światła (gradienty, bez kresek),
// dalekie skały i rafy, meduza; fioletowe podesty ze złotym piaskiem, kapiącym brzegiem i wyrytymi spiralami (tdPzIsle),
// złote kręgi pod wieże (tdPzPad), złote kryształy (tdPzCrys), flaga z muszlą (tdPzFlag), łuk z latarniami i złotym kryształem
// zamiast zwykłego serca twierdzy (tdPzBase), piaszczyste dno ze szczątkami statku (tdPzFloor).
// Wołane z tdBG (26), tdDrawStatic/tdDeco/tdBase (26a) i drawTD (26c), gdy TD.L.look === "pz".
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).

const PZBG = { k: "", cv: null }; // nieruchoma część tła narysowana raz
const PZ = {
  far: "#24479C", // dalekie skały
  farL: "#2B55AC",
  mid: "#1B3683", // bliższe skały
  midL: "#22418F",
  gold: "#F0B848",
  goldL: "#FFDC86",
  goldD: "#D48E2E",
  goldDD: "#B87726",
  swirl: "#C98A3A",
};
function tdPzOn() {
  return !!(TD.L && TD.L.look === "pz");
}

// ---------- tło ----------
function tdPzBG() {
  const f = tdTf(),
    k = S * dpr,
    W2 = Math.round(VW * k),
    H2 = Math.round(VH * k),
    key = W2 + "|" + H2 + "|" + VW + "|" + VH;
  if (PZBG.k !== key) {
    PZBG.cv = PZBG.cv || document.createElement("canvas");
    PZBG.cv.width = W2;
    PZBG.cv.height = H2;
    const main = ctx;
    ctx = PZBG.cv.getContext("2d");
    ctx.setTransform(k, 0, 0, k, 0, 0);
    try {
      tdPzBack(f);
    } catch (err) {
      console.error(err);
    }
    ctx = main;
    PZBG.k = key;
  }
  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, GX * dpr, 0);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(PZBG.cv, 0, 0, W2 / dpr, H2 / dpr);
  ctx.restore();
  ctx.save();
  ctx.translate(f.mx, f.my);
  ctx.scale(f.sc, f.sc);
  tdPzRays(f);
  tdPzJelly(40, 62, 1, 0);
  tdPzJelly(318, 300, 0.7, 2.1);
  ctx.restore();
}
// Nieruchome tło: gradient głębi, poświata z powierzchni, warstwy dalekich skał z rafami, ławica ryb
function tdPzBack(f) {
  const g = ctx.createLinearGradient(0, 0, 0, VH);
  g.addColorStop(0, "#2D6FC2");
  g.addColorStop(0.3, "#2153A6");
  g.addColorStop(0.7, "#183B86");
  g.addColorStop(1, "#122A68");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VW, VH);
  ctx.translate(f.mx, f.my);
  ctx.scale(f.sc, f.sc);
  const x0 = -f.mx / f.sc - 30,
    x1 = TD_W + f.mx / f.sc + 30,
    y0 = -f.my / f.sc - 30,
    y1 = (VH - f.my) / f.sc + 30,
    r = tdRng(911);
  // poświata pod powierzchnią
  const gl = ctx.createRadialGradient(190, y0 - 20, 0, 190, y0 - 20, 300);
  gl.addColorStop(0, "rgba(150,220,255,.55)");
  gl.addColorStop(0.5, "rgba(110,190,250,.2)");
  gl.addColorStop(1, "rgba(110,190,250,0)");
  ctx.fillStyle = gl;
  ctx.fillRect(x0, y0, x1 - x0, 360);
  // daleka warstwa: łagodne wzgórza i skalne kolumny na środku (bardzo blade)
  ctx.fillStyle = "#1F4597";
  ctx.beginPath();
  ctx.moveTo(x0, y1);
  for (let x = x0; x <= x1; x += 10) ctx.lineTo(x, 470 + 26 * Math.sin(0.021 * x + 0.6) + 14 * Math.sin(0.063 * x));
  ctx.lineTo(x1, y1);
  ctx.fill();
  for (const [cx, w, top] of [
    [118, 46, 300],
    [212, 34, 360],
    [268, 52, 250],
  ]) {
    ctx.fillStyle = "#21489B";
    rr(cx - w / 2, top, w, 640 - top, 16);
    ctx.fill();
    ctx.fillStyle = "#2650A4";
    rr(cx - w / 2, top, w * 0.4, 640 - top, 14);
    ctx.fill();
  }
  // skały po bokach – dwie warstwy (dalsza jaśniejsza), na nich sylwetki raf
  for (const [col, colL, reach, step] of [
    [PZ.far, PZ.farL, 92, 70],
    [PZ.mid, PZ.midL, 52, 58],
  ]) {
    for (const side of [-1, 1]) {
      const ex = side < 0 ? x0 : x1;
      for (let y = y0 + 10 * r(); y < y1; y += step + 40 * r()) {
        const w = Math.abs(ex - (side < 0 ? 0 : TD_W)) + reach * (0.55 + 0.6 * r()),
          h = 60 + 70 * r(),
          bx = side < 0 ? ex : ex - w;
        ctx.fillStyle = col;
        rr(bx, y, w, h, 18);
        ctx.fill();
        // jaśniejszy wierzch półki
        ctx.fillStyle = colL;
        rr(bx, y, w, 9, 6);
        ctx.fill();
        // rafa na półce (sylwetka w kolorze wierzchu)
        if (r() < 0.75) {
          const cx = side < 0 ? bx + w - 14 - 20 * r() : bx + 14 + 20 * r();
          if (r() < 0.5) tdCoral(cx, y + 2, 1 + 0.6 * r(), colL, r());
          else tdFan(cx, y + 2, 0.9 + 0.5 * r(), colL, r());
        }
      }
    }
  }
  // ławica ryb w oddali, pod powierzchnią
  ctx.fillStyle = "#1D4596";
  for (let i = 0; i < 9; i++) {
    const fx = 150 + 120 * r(),
      fy = 40 + 70 * r(),
      s = 0.7 + 0.5 * r();
    ell(fx, fy, 8 * s, 3 * s);
    ctx.beginPath();
    ctx.moveTo(fx - 6 * s, fy);
    ctx.lineTo(fx - 12 * s, fy - 4 * s);
    ctx.lineTo(fx - 12 * s, fy + 4 * s);
    ctx.fill();
  }
}
// Pasma światła: szerokie, miękkie klinki od poświaty – gradient do zera, bez ostrych krawędzi
function tdPzRays(f) {
  const m = CALM ? 0 : 1,
    sx = 190,
    sy = -f.my / f.sc - 120,
    H = 470;
  for (let i = 0; i < 6; i++) {
    const ang = -0.42 + 0.17 * i + m * 0.03 * Math.sin(0.2 * T + 1.7 * i),
      wd = 0.05 + 0.03 * ((i * 7) % 3),
      a = 0.09 + 0.03 * ((i * 5) % 3) + m * 0.025 * Math.sin(0.5 * T + 2.3 * i),
      L = (H - sy) / Math.cos(ang),
      g = ctx.createLinearGradient(0, sy, 0, H);
    g.addColorStop(0, `rgba(170,228,255,${a})`);
    g.addColorStop(0.55, `rgba(150,215,255,${a * 0.45})`);
    g.addColorStop(1, "rgba(150,215,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(sx + Math.sin(ang) * 12, sy);
    ctx.lineTo(sx + Math.sin(ang - wd) * L, H);
    ctx.lineTo(sx + Math.sin(ang + wd) * L, H);
    ctx.closePath();
    ctx.fill();
  }
}
// Meduza w tle: dzwon z gradientem, miękka poświata, faliste czułki
function tdPzJelly(x, y, s, ph) {
  const m = CALM ? 0 : 1,
    bob = m * 5 * Math.sin(0.8 * T + ph),
    pulse = m * 0.06 * Math.sin(2.4 * T + ph);
  ctx.save();
  ctx.translate(x + m * 3 * Math.sin(0.3 * T + ph), y + bob);
  ctx.scale(s, s);
  const gw = ctx.createRadialGradient(0, 0, 0, 0, 0, 34);
  gw.addColorStop(0, "rgba(176,150,255,.4)");
  gw.addColorStop(1, "rgba(176,150,255,0)");
  ctx.fillStyle = gw;
  circ(0, 4, 34);
  // czułki
  ctx.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    const tx = -9 + 3.6 * i;
    ctx.strokeStyle = i % 2 ? "rgba(140,200,255,.85)" : "rgba(186,160,255,.85)";
    ctx.lineWidth = i % 2 ? 1.4 : 2;
    ctx.beginPath();
    ctx.moveTo(tx, 6);
    for (let k = 1; k <= 6; k++) ctx.lineTo(tx + 2.6 * Math.sin(0.9 * k + 2 * T * m + i + ph), 6 + 5.5 * k);
    ctx.stroke();
  }
  // dzwon
  ctx.scale(1 + pulse, 1 - pulse);
  const gb = ctx.createLinearGradient(0, -14, 0, 8);
  gb.addColorStop(0, "#D8C2FF");
  gb.addColorStop(1, "#8F6EEA");
  ctx.fillStyle = gb;
  ctx.beginPath();
  ctx.moveTo(-15, 6);
  ctx.bezierCurveTo(-16, -16, 16, -16, 15, 6);
  ctx.quadraticCurveTo(0, 2, -15, 6);
  ctx.fill();
  ctx.fillStyle = "#7A5BD8";
  ctx.beginPath();
  ctx.moveTo(-15, 6);
  ctx.quadraticCurveTo(0, 1, 15, 6);
  ctx.quadraticCurveTo(0, 10, -15, 6);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.55)";
  ell(-6, -6, 3.6, 2.2, -0.5);
  ctx.fillStyle = "rgba(255,255,255,.3)";
  ell(3, -9, 2, 1.2, -0.2);
  ctx.restore();
}

// ---------- podesty ----------
// Wyspa: fioletowa skała z jaśniejszą lewą ścianą i ciemniejszym spodem, złoty piasek na wierzchu z kapiącym brzegiem, spirale na ścianie
function tdPzIsle(t) {
  const n = t.bot.length,
    top = t.top || 0,
    lip = t.y + 5 + top,
    small = t.w < 60;
  ctx.fillStyle = TDC.rock;
  ctx.beginPath();
  ctx.moveTo(t.x + 2, t.y);
  ctx.lineTo(t.x + t.w - 2, t.y);
  for (let i = n - 1; i >= 0; i--) ctx.lineTo(t.bot[i][0], t.bot[i][1]);
  ctx.closePath();
  ctx.fill();
  // ciemniejszy pas przy poszarpanym spodzie
  ctx.fillStyle = TDC.rockD;
  ctx.beginPath();
  for (let i = 0; i < n; i++) ctx.lineTo(t.bot[i][0], t.bot[i][1]);
  for (let i = n - 1; i >= 0; i--) {
    const [bx, by] = t.bot[i];
    ctx.lineTo(bx, Math.max(lip + 6, by - (small ? 4 : 6) - (i % 2) * 2));
  }
  ctx.closePath();
  ctx.fill();
  // jaśniejsza lewa ściana
  const e = Math.max(1, Math.floor(0.22 * n));
  ctx.fillStyle = TDC.rockL;
  ctx.beginPath();
  ctx.moveTo(t.x + 2, lip);
  ctx.lineTo(t.bot[e][0], lip);
  ctx.lineTo(t.bot[e][0] - 4, t.bot[e][1] - 9);
  for (let i = e - 1; i >= 0; i--) ctx.lineTo(t.bot[i][0] + (i ? 0 : 2), t.bot[i][1] - (i ? 7 : 2));
  ctx.closePath();
  ctx.fill();
  // spirale wyryte w skale
  if (!small) {
    ctx.strokeStyle = PZ.swirl;
    ctx.lineCap = "round";
    ctx.lineWidth = 2;
    for (let x = t.x + 38; x < t.x + t.w - 24; x += 74) {
      if (x < 12 || x > TD_W - 12) continue;
      const cy = lip + 16;
      ctx.beginPath();
      for (let a = 0; a < 4.4 * Math.PI; a += 0.25) {
        const rad = 0.8 + 0.5 * a;
        ctx.lineTo(x + Math.cos(a) * rad, cy + Math.sin(a) * rad * 0.9);
      }
      ctx.stroke();
    }
  }
  // złoty piasek: ciemniejszy spód brzegu, krople, wierzch i jasna krawędź
  const drop = (col, dy) => {
    ctx.fillStyle = col;
    rr(t.x - 4, t.y - 4 + dy, t.w + 8, 9 + top, 7);
    ctx.fill();
    for (let x = t.x - 2, i = 0; x < t.x + t.w; x += 7, i++) circ(x + 3.5, lip + dy, 3.4 + (i % 3 === 0 ? 1.5 : 0));
    for (const [x, h] of t.drips) {
      rr(x, lip + dy - 2, 5.5, 0.55 * h + 4, 2.75);
      ctx.fill();
    }
  };
  drop(PZ.goldD, 2.5);
  drop(PZ.gold, 0);
  // jaśniejszy wierzch (płaszczyzna, po której idzie trasa)
  ctx.fillStyle = "#F5C45A";
  rr(t.x - 1, t.y - 2, t.w + 2, top + 1, 6);
  ctx.fill();
  ctx.fillStyle = PZ.goldL;
  rr(t.x, t.y - 4, t.w, 3.2, 1.6);
  ctx.fill();
  // ziarenka piasku
  ctx.fillStyle = PZ.goldD;
  for (const [x, h] of t.tufts) circ(x, t.y + 2 + (h * 3) % top, 0.9);
  // kępki mchu zwisające z końców skały
  if (t.ends && t.endL) tdFrondTuft(t.x + 1, t.y + 2, 0.7, -1, 1);
  if (t.ends && t.endR) tdFrondTuft(t.x + t.w - 1, t.y + 2, 0.7, 1, 1);
}
// Zejście między piętrami: skalna kolumna pod stopniami (stopnie rysuje trasa w tdDrawStatic)
function tdPzRamp(x, y0, y1) {
  ctx.fillStyle = TDC.rockD;
  rr(x - 20, y0 - 4, 40, y1 - y0 + 34, 10);
  ctx.fill();
  ctx.fillStyle = TDC.rock;
  rr(x - 20, y0 - 4, 32, y1 - y0 + 30, 10);
  ctx.fill();
  ctx.fillStyle = TDC.rockL;
  rr(x - 20, y0 - 4, 7, y1 - y0 + 28, 4);
  ctx.fill();
}
// Krąg pod wieżę: złota płyta z pierścieniem i świecącym rombem
function tdPzPad(x, y) {
  ctx.fillStyle = PZ.goldDD;
  ell(x, y + 2, 15.5, 6.8);
  ctx.fillStyle = PZ.goldD;
  ell(x, y + 0.6, 15.5, 6.4);
  ctx.fillStyle = PZ.gold;
  ell(x, y - 0.4, 13.5, 5.4);
  ctx.fillStyle = PZ.goldD;
  ell(x, y - 0.4, 10, 3.9);
  ctx.fillStyle = "#FFE7A2";
  ell(x, y - 0.6, 8.4, 3.2);
  const g = ctx.createRadialGradient(x, y - 0.6, 0, x, y - 0.6, 9);
  g.addColorStop(0, "rgba(255,255,230,.9)");
  g.addColorStop(1, "rgba(255,240,180,0)");
  ctx.fillStyle = g;
  ell(x, y - 0.6, 9, 3.6);
  ctx.fillStyle = PZ.goldD;
  ctx.beginPath();
  ctx.moveTo(x, y - 2.8);
  ctx.lineTo(x + 4.5, y - 0.6);
  ctx.lineTo(x, y + 1.6);
  ctx.lineTo(x - 4.5, y - 0.6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#FFF6D2";
  ctx.beginPath();
  ctx.moveTo(x, y - 2);
  ctx.lineTo(x + 2.6, y - 0.6);
  ctx.lineTo(x, y + 0.8);
  ctx.lineTo(x - 2.6, y - 0.6);
  ctx.closePath();
  ctx.fill();
}
// Złoty kryształ z miękką poświatą
function tdPzCrys(x, y, s) {
  const g = ctx.createRadialGradient(x, y - 9 * s, 0, x, y - 9 * s, 20 * s);
  g.addColorStop(0, "rgba(255,228,140,.5)");
  g.addColorStop(1, "rgba(255,228,140,0)");
  ctx.fillStyle = g;
  circ(x, y - 9 * s, 20 * s);
  const shard = (dx, h, w, rot, c1, c2) => {
    ctx.save();
    ctx.translate(x + dx * s, y);
    ctx.rotate(rot);
    ctx.fillStyle = c1;
    ctx.beginPath();
    ctx.moveTo(-w * s, 0);
    ctx.lineTo(-w * s, -h * s * 0.72);
    ctx.lineTo(0, -h * s);
    ctx.lineTo(0, 0);
    ctx.fill();
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -h * s);
    ctx.lineTo(w * s, -h * s * 0.72);
    ctx.lineTo(w * s, 0);
    ctx.fill();
    ctx.restore();
  };
  shard(-5, 10, 3, -0.4, PZ.goldD, PZ.gold);
  shard(5, 9, 3, 0.42, PZ.goldD, PZ.gold);
  shard(0, 16, 3.8, 0, "#F3B23E", PZ.goldL);
  ctx.fillStyle = "#FFF8DC";
  ctx.beginPath();
  ctx.moveTo(0.6 * s + x, y - 13 * s);
  ctx.lineTo(2 * s + x, y - 10 * s);
  ctx.lineTo(0.6 * s + x, y - 5 * s);
  ctx.fill();
}

// ---------- flaga z muszlą na maszcie ----------
function tdPzFlag() {
  const L = TD.L;
  if (!L.flag) return;
  const [x, y] = L.flag;
  // liny do podestu
  ctx.strokeStyle = "#7B5A48";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(x, y - 78);
  ctx.lineTo(x - 26, y - 4);
  ctx.moveTo(x, y - 78);
  ctx.lineTo(x + 18, y - 4);
  ctx.stroke();
  // maszt
  ctx.fillStyle = "#6E4632";
  rr(x - 3.5, y - 92, 7, 94, 3);
  ctx.fill();
  ctx.fillStyle = "#8E5E42";
  rr(x - 3.5, y - 92, 3, 94, 1.5);
  ctx.fill();
  ctx.fillStyle = "#5A3828";
  rr(x - 5, y - 96, 10, 6, 2);
  ctx.fill();
  // reja
  ctx.save();
  ctx.translate(x, y - 80);
  ctx.rotate(0.12);
  ctx.fillStyle = "#6E4632";
  rr(-34, -3, 66, 6, 3);
  ctx.fill();
  ctx.fillStyle = "#8E5E42";
  rr(-34, -3, 66, 2.2, 1.1);
  ctx.fill();
  // płócienna flaga z postrzępionym dołem
  const ragged = (dx, dy) => {
    ctx.beginPath();
    ctx.moveTo(-30 + dx, 2 + dy);
    ctx.lineTo(28 + dx, 2 + dy);
    ctx.lineTo(26 + dx, 36 + dy);
    ctx.lineTo(18 + dx, 30 + dy);
    ctx.lineTo(10 + dx, 40 + dy);
    ctx.lineTo(2 + dx, 32 + dy);
    ctx.lineTo(-7 + dx, 42 + dy);
    ctx.lineTo(-16 + dx, 33 + dy);
    ctx.lineTo(-24 + dx, 39 + dy);
    ctx.lineTo(-29 + dx, 30 + dy);
    ctx.closePath();
    ctx.fill();
  };
  ctx.fillStyle = "#D7C49A";
  ragged(1.5, 1.5);
  ctx.fillStyle = "#F2E4C0";
  ragged(0, 0);
  // fałda
  ctx.fillStyle = "#E3D2A8";
  ctx.beginPath();
  ctx.moveTo(12, 2);
  ctx.lineTo(28, 2);
  ctx.lineTo(26, 36);
  ctx.lineTo(18, 30);
  ctx.quadraticCurveTo(16, 14, 12, 2);
  ctx.fill();
  // muszla
  ctx.translate(-2, 19);
  ctx.fillStyle = "#D8A55C";
  ctx.beginPath();
  ctx.moveTo(0, 7);
  ctx.lineTo(-10, -2);
  ctx.quadraticCurveTo(-8, -10, 0, -10);
  ctx.quadraticCurveTo(8, -10, 10, -2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#E9C27E";
  for (const a of [-0.75, -0.25, 0.25, 0.75]) {
    ctx.save();
    ctx.rotate(a);
    rr(-1.4, -9, 2.8, 14, 1.4);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = "#C28E48";
  rr(-3.5, 5, 7, 3.5, 1.5);
  ctx.fill();
  ctx.restore();
  // stopka masztu w piasku
  ctx.fillStyle = PZ.goldD;
  ell(x, y, 9, 3);
}

// ---------- dno: piaszczyste wydmy ze szczątkami statku ----------
function tdPzFloor(f) {
  const bottom = (VH - f.my) / f.sc + 10,
    x0 = -f.mx / f.sc - 20,
    x1 = TD_W + f.mx / f.sc + 20,
    yAt = (x) => 606 + 7 * Math.sin(0.028 * x + 1) + 4 * Math.sin(0.085 * x);
  // dalsza wydma
  ctx.fillStyle = "#3B4A9A";
  ctx.beginPath();
  ctx.moveTo(x0, bottom);
  for (let x = x0; x <= x1; x += 8) ctx.lineTo(x, yAt(x + 60) - 10);
  ctx.lineTo(x1, bottom);
  ctx.fill();
  // szczątki statku: złamany kadłub po prawej, kłoda-armata po lewej
  tdPzHull(292, 612);
  tdPzCannon(112, 606);
  tdCoral(36, 608, 1.3, TDC.coral1, 0.31);
  tdCoral(342, 606, 1.1, TDC.coral4, 0.77);
  tdKelp(168, 610, 0.9, 0.4);
  tdPzCrys(206, 610, 1.1);
  tdFan(250, 612, 0.9, TDC.coral2, 0.12);
  // przednia wydma: złoty piasek
  ctx.fillStyle = PZ.goldD;
  ctx.beginPath();
  ctx.moveTo(x0, bottom);
  for (let x = x0; x <= x1; x += 8) ctx.lineTo(x, yAt(x) + 2);
  ctx.lineTo(x1, bottom);
  ctx.fill();
  ctx.fillStyle = PZ.gold;
  ctx.beginPath();
  ctx.moveTo(x0, bottom);
  for (let x = x0; x <= x1; x += 8) ctx.lineTo(x, yAt(x));
  ctx.lineTo(x1, bottom);
  ctx.fill();
  ctx.fillStyle = PZ.goldL;
  ctx.beginPath();
  for (let x = x0; x <= x1; x += 8) ctx.lineTo(x, yAt(x));
  for (let x = x1; x >= x0; x -= 8) ctx.lineTo(x, yAt(x) + 2.5);
  ctx.fill();
  // fałdy piasku
  ctx.fillStyle = PZ.goldD;
  for (let x = x0 + 18; x < x1; x += 42) {
    ell(x, yAt(x) + 12 + (x % 3) * 4, 10 + (x % 4) * 2, 1.6);
  }
}
function tdPzHull(x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.16);
  ctx.fillStyle = "#5C3626";
  ctx.beginPath();
  ctx.moveTo(-46, 6);
  ctx.lineTo(-40, -22);
  ctx.lineTo(-24, -18);
  ctx.lineTo(-16, -30);
  ctx.lineTo(-4, -24);
  ctx.lineTo(10, -34);
  ctx.lineTo(40, -26);
  ctx.quadraticCurveTo(52, -6, 44, 8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#7A4A34";
  ctx.beginPath();
  ctx.moveTo(-42, 4);
  ctx.lineTo(-38, -18);
  ctx.lineTo(-24, -14);
  ctx.lineTo(-16, -26);
  ctx.lineTo(-4, -20);
  ctx.lineTo(10, -30);
  ctx.lineTo(37, -23);
  ctx.quadraticCurveTo(47, -6, 40, 6);
  ctx.closePath();
  ctx.fill();
  // deski
  ctx.fillStyle = "#653D2B";
  for (const yy of [-12, -4, 3]) ctx.fillRect(-38, yy, 80, 2);
  // reling
  ctx.fillStyle = "#8F5C40";
  rr(8, -34, 34, 4, 2);
  ctx.fill();
  for (const xx of [12, 22, 32]) ctx.fillRect(xx, -30, 2.4, 6);
  // bulaj z mosiężną obręczą
  ctx.fillStyle = "#C9A052";
  circ(18, -12, 6);
  ctx.fillStyle = "#2A3270";
  circ(18, -12, 4);
  ctx.fillStyle = "#C9A052";
  ctx.fillRect(17.3, -16, 1.4, 8);
  ctx.fillRect(14, -12.7, 8, 1.4);
  // mech
  ctx.fillStyle = TDC.kelp;
  rr(-4, -22, 16, 3, 1.5);
  ctx.fill();
  rr(-2, -21, 3, 8, 1.5);
  ctx.fill();
  ctx.restore();
}
function tdPzCannon(x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.25);
  ctx.fillStyle = "#6B4430";
  rr(-30, -6, 42, 11, 5.5);
  ctx.fill();
  ctx.fillStyle = "#8A5A3E";
  rr(-30, -6, 42, 3.5, 2);
  ctx.fill();
  ctx.fillStyle = "#C9A052";
  rr(10, -9, 8, 17, 3);
  ctx.fill();
  ctx.fillStyle = "#3A2A30";
  ell(18, -0.5, 2.6, 6);
  ctx.restore();
}

// ---------- serce twierdzy: kamienny łuk z latarniami i złotym kryształem ----------
function tdPzBase(x, y) {
  const hp = TD.lives / TD.L.lives,
    s = Math.sin(2 * T),
    shake = TD.fear > 0 && TD.fear < 5 ? 2 * Math.sin(50 * T) : 0,
    ok = hp > 0.35,
    ay = y - 38; // środek łuku
  // wnętrze łuku
  const gi = ctx.createLinearGradient(0, ay - 24, 0, y);
  gi.addColorStop(0, "#2A3784");
  gi.addColorStop(1, "#3B4FA6");
  ctx.fillStyle = gi;
  ctx.beginPath();
  ctx.moveTo(x - 22, y - 4);
  ctx.lineTo(x - 22, ay);
  ctx.arc(x, ay, 22, Math.PI, 0);
  ctx.lineTo(x + 22, y - 4);
  ctx.closePath();
  ctx.fill();
  // poświata kryształu
  const cy = y - 26 + 2 * s;
  const g = ctx.createRadialGradient(x, cy, 0, x, cy, 34);
  g.addColorStop(0, ok ? `rgba(255,226,130,${0.6 + 0.12 * s})` : "rgba(200,205,235,.4)");
  g.addColorStop(1, "rgba(255,226,130,0)");
  ctx.fillStyle = g;
  circ(x, cy, 34);
  // kamienny łuk z bloków
  const st = TDC.stone,
    stL = TDC.stoneL,
    stD = TDC.stoneD;
  for (const side of [-1, 1]) {
    const px = x + 27 * side;
    ctx.fillStyle = stD;
    rr(px - 6, ay - 2, 12, y - ay - 2, 2);
    ctx.fill();
    for (let yy = ay; yy < y - 8; yy += 10) {
      ctx.fillStyle = st;
      rr(px - 5.5, yy, 11, 8.5, 2);
      ctx.fill();
      ctx.fillStyle = stL;
      rr(px - 5.5, yy, 11, 2.2, 1.1);
      ctx.fill();
    }
  }
  for (let i = 0; i < 7; i++) {
    const a0 = Math.PI + (i * Math.PI) / 7 + 0.02,
      a1 = Math.PI + ((i + 1) * Math.PI) / 7 - 0.02;
    ctx.fillStyle = stD;
    ctx.beginPath();
    ctx.arc(x, ay + 1.5, 33, a0, a1);
    ctx.arc(x, ay + 1.5, 21, a1, a0, true);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = i === 3 ? stL : st;
    ctx.beginPath();
    ctx.arc(x, ay, 33, a0, a1);
    ctx.arc(x, ay, 22, a1, a0, true);
    ctx.closePath();
    ctx.fill();
  }
  // złoty nalot na szczycie łuku
  ctx.fillStyle = PZ.gold;
  ell(x - 10, ay - 31, 7, 2.4, -0.3);
  ell(x + 14, ay - 29, 5, 2, 0.4);
  // latarnie na słupkach po bokach
  for (const side of [-1, 1]) {
    const lx = x + 42 * side,
      ly = y - 30;
    ctx.fillStyle = stD;
    rr(lx - 4, ly + 4, 8, y - ly - 6, 2);
    ctx.fill();
    ctx.fillStyle = st;
    rr(lx - 4, ly + 4, 4, y - ly - 6, 2);
    ctx.fill();
    const gl = ctx.createRadialGradient(lx, ly - 4, 0, lx, ly - 4, 16);
    gl.addColorStop(0, `rgba(255,214,120,${0.55 + 0.1 * s})`);
    gl.addColorStop(1, "rgba(255,214,120,0)");
    ctx.fillStyle = gl;
    circ(lx, ly - 4, 16);
    ctx.fillStyle = "#3A3050";
    rr(lx - 5.5, ly - 13, 11, 3, 1.5);
    ctx.fill();
    rr(lx - 5, ly + 2, 10, 3, 1.5);
    ctx.fill();
    ctx.fillStyle = "#FFD98A";
    rr(lx - 4, ly - 10, 8, 12, 2.5);
    ctx.fill();
    ctx.fillStyle = "#FFF3CC";
    rr(lx - 1.5, ly - 8, 3, 7, 1.5);
    ctx.fill();
    ctx.fillStyle = "#3A3050";
    ctx.beginPath();
    ctx.moveTo(lx - 4, ly - 13);
    ctx.lineTo(lx, ly - 18);
    ctx.lineTo(lx + 4, ly - 13);
    ctx.fill();
  }
  // podstawa
  ctx.fillStyle = stD;
  rr(x - 36, y - 6, 72, 9, 3);
  ctx.fill();
  ctx.fillStyle = st;
  rr(x - 34, y - 8, 68, 6, 3);
  ctx.fill();
  ctx.fillStyle = stL;
  rr(x - 34, y - 8, 68, 2, 1);
  ctx.fill();
  // złoty kryształ (pęka, gdy ubywa żyć)
  ctx.save();
  ctx.translate(x + shake, cy);
  const c1 = ok ? PZ.goldD : "#9AA3C8",
    c2 = ok ? PZ.gold : "#B8C0DE",
    c3 = ok ? PZ.goldL : "#DDE2F2";
  const shard = (dx, dy, h, w, rot, a, b) => {
    ctx.save();
    ctx.translate(dx, dy);
    ctx.rotate(rot);
    ctx.fillStyle = a;
    ctx.beginPath();
    ctx.moveTo(-w, 0);
    ctx.lineTo(-w, -0.7 * h);
    ctx.lineTo(0, -h);
    ctx.lineTo(0, 0);
    ctx.fill();
    ctx.fillStyle = b;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -h);
    ctx.lineTo(w, -0.7 * h);
    ctx.lineTo(w, 0);
    ctx.fill();
    ctx.restore();
  };
  shard(-9, 14, 18, 4.5, -0.45, c1, c2);
  shard(9, 14, 16, 4.5, 0.45, c1, c2);
  shard(0, 15, 32, 7, 0, c1, c3);
  ctx.fillStyle = "rgba(255,255,240,.85)";
  ctx.beginPath();
  ctx.moveTo(1.5, -13);
  ctx.lineTo(4, -8);
  ctx.lineTo(1.5, 6);
  ctx.fill();
  if (hp < 0.5) {
    ctx.strokeStyle = "rgba(90,60,40,.6)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-2, -8);
    ctx.lineTo(2, 0);
    ctx.lineTo(-2, 6);
    ctx.lineTo(2, 12);
    ctx.stroke();
  }
  ctx.restore();
  // iskierki
  if (!CALM && ok)
    for (let i = 0; i < 3; i++) {
      const q = (0.5 * T + i / 3) % 1;
      ctx.fillStyle = `rgba(255,240,180,${Math.sin(Math.PI * q)})`;
      tdStar(x - 12 + 12 * i, cy - 18 - 14 * q, 2);
    }
}
