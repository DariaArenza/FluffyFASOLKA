// 26a_podwodna_dekoracje.js — Podwodna twierdza, część 1b: morskie dekoracje (korale, gorgonie, ukwiały, gąbki, rurkowce,
// wodorosty tdFrond, kolumny, kryształy, muszle, łuki), tdDeco, statyczna warstwa (tdStatic), brama wrogów, kryształ-baza, myszka-strażniczka.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Koral rozgałęziony
function tdCoral(x, y, s, color, v) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineCap = "round";
  const r = tdRng(Math.floor(1e4 * v) + 3),
    branch = (bx, by, a, len, w, depth) => {
      const ex = bx + Math.cos(a) * len,
        ey = by + Math.sin(a) * len;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      if (depth > 0) {
        branch(ex, ey, a - 0.5 - 0.3 * r(), 0.7 * len, 0.75 * w, depth - 1);
        branch(ex, ey, a + 0.45 + 0.3 * r(), 0.65 * len, 0.75 * w, depth - 1);
      } else circ(ex, ey, 0.6 * w + 0.6);
    };
  branch(x, y, -1.57 + 0.2 * (r() - 0.5), 9 * s, 4.2 * s, 2);
}
// Gorgonia – płaski wachlarz z siateczką
function tdFan(x, y, s, color, v) {
  const r = tdRng(Math.floor(1e4 * v) + 7),
    h = 20 * s,
    w = 15 * s;
  ctx.save();
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - 1.5, y);
  ctx.quadraticCurveTo(x - w * 1.25, y - h * 0.55, x - w * 0.55, y - h);
  ctx.quadraticCurveTo(x, y - h * 1.18, x + w * 0.55, y - h);
  ctx.quadraticCurveTo(x + w * 1.25, y - h * 0.55, x + 1.5, y);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  for (let i = 0; i < 7; i++) {
    const a = -1.57 + (i - 3) * 0.26 + 0.08 * (r() - 0.5),
      len = h * (0.75 + 0.25 * Math.cos((i - 3) * 0.35));
    ctx.lineWidth = i === 3 ? 2.2 : 1.3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + Math.cos(a) * len * 0.4, y + Math.sin(a) * len * 0.5, x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
  }
  ctx.lineWidth = 1;
  for (let k = 1; k < 4; k++) {
    ctx.beginPath();
    ctx.ellipse(x, y, w * 0.32 * k, h * 0.28 * k, 0, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  }
}
// Ukwiał – krótkie, grube czułki
function tdAnemone(x, y, s, color) {
  ctx.fillStyle = TDC.rockDD;
  ell(x, y - 1, 6 * s, 2.5 * s);
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  ctx.lineWidth = 2.4 * s;
  for (let i = 0; i < 7; i++) {
    const a = -1.57 + (i - 3) * 0.32,
      len = (8 + 3 * ((i * 7) % 3)) * s,
      ex = x + Math.cos(a) * len,
      ey = y - 3 * s + Math.sin(a) * len;
    ctx.beginPath();
    ctx.moveTo(x + (i - 3) * 1.2 * s, y - 3 * s);
    ctx.quadraticCurveTo(x + (i - 3) * 2.2 * s, ey + 2, ex, ey);
    ctx.stroke();
  }
  ctx.fillStyle = "#FFE3EE";
  for (let i = 0; i < 7; i += 2) {
    const a = -1.57 + (i - 3) * 0.32,
      len = (8 + 3 * ((i * 7) % 3)) * s;
    circ(x + Math.cos(a) * len, y - 3 * s + Math.sin(a) * len, 1.1 * s);
  }
  ctx.fillStyle = color;
  ell(x, y - 2.5 * s, 5 * s, 3 * s);
}
// Gąbka rurkowa
function tdSponge(x, y, s, c) {
  const col = [TDC.coral4, "#F2C46B", TDC.coral2, TDC.coral3][c % 4],
    tubes = [
      [-5, 12, 3.6],
      [1, 17, 4],
      [6, 9, 3.2],
    ];
  for (const [dx, h, w] of tubes) {
    const tx = x + dx * s,
      th = h * s,
      tw = w * s;
    ctx.fillStyle = col;
    rr(tx - tw, y - th, 2 * tw, th, tw);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.25)";
    rr(tx - tw + 1, y - th + 2, 1.6 * s, th - 4, 0.8 * s);
    ctx.fill();
    ctx.fillStyle = "rgba(53,45,112,.55)";
    ell(tx, y - th + 1.6 * s, tw * 0.62, 1.5 * s);
  }
}
// Wstęga wodorostu: od (x, y) w kierunku kąta ang, faluje w wodzie
function tdFrond(x, y, len, ang, w, color, ph) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang + Math.PI / 2 + 0.08 * Math.sin(1.3 * T + ph));
  ctx.fillStyle = color;
  ctx.beginPath();
  const pts = [];
  for (let k = 0; k <= 8; k++) {
    const t = k / 8;
    pts.push([Math.sin(4 * t + ph + 1.5 * T) * w * 1.1 * t, -len * t, w * (1 - 0.85 * t) * (0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, t + 0.25)))]);
  }
  for (const [cx, cy, hw] of pts) ctx.lineTo(cx - hw, cy);
  for (let k = pts.length - 1; k >= 0; k--) ctx.lineTo(pts[k][0] + pts[k][2], pts[k][1]);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
// Kępka wodorostów; lean: -1 w lewo, 1 w prawo, 0 prosto
function tdFrondTuft(x, y, s, lean, c) {
  const cols = [
    [TDC.kelpD, TDC.kelp],
    ["#2E8C86", "#4FB3A5"],
    ["#B0548F", "#D77AB2"],
    ["#5B4FB0", "#7C6FD0"],
  ][(c || 0) % 4];
  for (let i = 0; i < 3; i++) tdFrond(x + (i - 1) * 3 * s, y, (16 + 6 * (i % 2)) * s, -Math.PI / 2 + (i - 1) * 0.45 + 0.5 * lean, 4.4 * s, cols[i % 2], x + 2 * i);
}
// Rurkowce: białe rurki z kolorowymi pióropuszami
function tdWorms(x, y, s, c) {
  const col = [TDC.coral1, TDC.coral4, TDC.coral3, TDC.coral2][c % 4];
  for (const [dx, h] of [
    [-3.5, 7],
    [0.5, 10],
    [4, 6],
  ]) {
    const tx = x + dx * s,
      ty = y - h * s;
    ctx.fillStyle = "#EDE3F5";
    rr(tx - 1.1 * s, ty, 2.2 * s, h * s, 1.1 * s);
    ctx.fill();
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.1 * s;
    ctx.lineCap = "round";
    for (let k = -2; k <= 2; k++) {
      const a = -Math.PI / 2 + 0.38 * k;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx + Math.cos(a) * 4 * s, ty + Math.sin(a) * 4 * s);
      ctx.stroke();
    }
  }
}
// Wodorosty (kołyszą się tylko w warstwie ruchomej – w pamięci podręcznej są nieruchome)
function tdKelp(x, y, s, v) {
  const n = 3 + Math.floor(2 * v);
  for (let i = 0; i < n; i++) {
    const bx = x + 5 * (i - (n - 1) / 2) * s,
      h = (20 + 12 * ((i * 0.37 + v) % 1)) * s;
    ctx.fillStyle = i % 2 ? TDC.kelp : TDC.kelpD;
    ctx.beginPath();
    ctx.moveTo(bx - 2.2 * s, y);
    for (let k = 0; k <= 6; k++) ctx.lineTo(bx + 3 * Math.sin(1.1 * k + 6 * v) * s - 2.2 * s * (1 - k / 7), y - (h * k) / 6);
    for (let k = 6; k >= 0; k--) ctx.lineTo(bx + 3 * Math.sin(1.1 * k + 6 * v) * s + 2.4 * s * (1 - k / 7), y - (h * k) / 6);
    ctx.closePath();
    ctx.fill();
  }
}
function tdColumn(x, y, s, v) {
  const h = (18 + 10 * v) * s,
    w = 6 * s;
  ctx.fillStyle = TDC.stoneD;
  rr(x - w - 2, y - 4, 2 * w + 4, 4, 1.5);
  ctx.fill();
  ctx.fillStyle = TDC.stone;
  ctx.fillRect(x - w, y - h, 2 * w, h - 3);
  ctx.fillStyle = TDC.stoneL;
  ctx.fillRect(x - w + 2, y - h, 2, h - 3);
  ctx.fillRect(x + 1, y - h, 1.5, h - 3);
  ctx.fillStyle = TDC.stoneD;
  if (v < 0.5) {
    // złamana kolumna
    ctx.beginPath();
    ctx.moveTo(x - w, y - h);
    ctx.lineTo(x - w + 4, y - h - 4);
    ctx.lineTo(x + 2, y - h - 1);
    ctx.lineTo(x + w, y - h - 5);
    ctx.lineTo(x + w, y - h);
    ctx.fill();
  } else {
    rr(x - w - 2, y - h - 4, 2 * w + 4, 5, 1.5);
    ctx.fill();
  }
  ctx.fillStyle = TDC.crustD;
  ell(x - 2, y - h + 2, 4, 2);
}
function tdCrysCluster(x, y, s) {
  const shard = (dx, h, w, col, rot) => {
    ctx.save();
    ctx.translate(x + dx * s, y);
    ctx.rotate(rot);
    ctx.fillStyle = TDC.crysD;
    ctx.beginPath();
    ctx.moveTo(-w * s, 0);
    ctx.lineTo(-w * s, -h * s * 0.7);
    ctx.lineTo(0, -h * s);
    ctx.lineTo(0, 0);
    ctx.fill();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -h * s);
    ctx.lineTo(w * s, -h * s * 0.7);
    ctx.lineTo(w * s, 0);
    ctx.fill();
    ctx.restore();
  };
  shard(-5, 10, 3, TDC.crys, -0.35);
  shard(5, 9, 3, TDC.crys, 0.4);
  shard(0, 15, 3.8, TDC.crysL, 0);
}
function tdShell(x, y, s, c) {
  if (c % 2) {
    // rozgwiazda
    ctx.fillStyle = "#FFB49A";
    ctx.save();
    ctx.translate(x, y - 3 * s);
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = 1.2566 * i - 1.57,
        b = a + 0.628;
      ctx.lineTo(Math.cos(a) * 5 * s, Math.sin(a) * 5 * s);
      ctx.lineTo(Math.cos(b) * 2 * s, Math.sin(b) * 2 * s);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  } else {
    // muszelka
    ctx.fillStyle = "#F9D3E4";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.arc(x, y, 5 * s, Math.PI, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = "#EBA9C6";
    for (const a of [-0.6, 0, 0.6]) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);
      ctx.fillRect(-0.5, -4.5 * s, 1, 4.5 * s);
      ctx.restore();
    }
  }
}
function tdArch(x, y, w, h, back) {
  ctx.fillStyle = back ? TDC.stoneD : TDC.stone;
  rr(x - w / 2 - 5, y - h, 10, h, 2);
  ctx.fill();
  rr(x + w / 2 - 5, y - h, 10, h, 2);
  ctx.fill();
  for (let i = 0; i < 7; i++) {
    const a0 = Math.PI + (i * Math.PI) / 6,
      a1 = Math.min(2 * Math.PI, Math.PI + ((i + 0.85) * Math.PI) / 6);
    ctx.beginPath();
    ctx.arc(x, y - h, w / 2 + 5, a0, a1);
    ctx.arc(x, y - h, w / 2 - 4, a1, a0, true);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = TDC.stoneL;
  ctx.fillRect(x - w / 2 - 3, y - h, 2, h);
  ctx.fillRect(x + w / 2 - 3, y - h, 2, h);
  ctx.fillStyle = TDC.crustD;
  ell(x - w / 2, y - h - 2, 6, 2.5);
  ell(x + 6, y - h - w / 2 - 3, 7, 2.5);
}
// Ozdoba przyklejona do ściany skały
function tdFaceDeco(d) {
  if (d.k === 0) tdShell(d.x, d.y, 0.9, 1);
  else if (d.k === 1) tdShell(d.x, d.y + 3, 0.8, 0);
  else {
    for (const [dx, dy, r] of [
      [0, 0, 2.6],
      [4.5, 1.5, 2],
      [-3.5, 2.5, 1.8],
    ]) {
      ctx.fillStyle = TDC.rockDD;
      circ(d.x + dx, d.y + dy, r);
      ctx.fillStyle = "#C9BFEA";
      circ(d.x + dx, d.y + dy - 0.4, r * 0.45);
    }
  }
}
const TD_CORALS = () => [TDC.coral1, TDC.coral2, TDC.coral3, TDC.coral4];
function tdDeco(d) {
  const { x, y, s, c, v } = d;
  switch (d.k) {
    case "coral":
      return tdCoral(x, y, s, TD_CORALS()[c], v);
    case "fan":
      return tdFan(x, y, s, [TDC.coral2, TDC.coral1, TDC.coral4, TDC.coral2][c], v);
    case "kelp":
      return tdKelp(x, y, s, v);
    case "col":
      return tdColumn(x, y, s, v);
    case "crys":
      return tdCrysCluster(x, y, 0.8 * s);
    case "anem":
      return tdAnemone(x, y, 0.8 * s, [TDC.coral1, TDC.coral4, TDC.coral2, TDC.coral3][c]);
    case "sponge":
      return tdSponge(x, y, 0.8 * s, c);
    case "sbush":
      return tdFrondTuft(x, y, 0.7 * s, 0, c);
    case "shell":
      return tdShell(x, y - 1, 0.8 * s, c);
    case "worms":
      return tdWorms(x, y, s, c);
    case "arch":
      return tdArch(x, y, 30, 26, 1);
    case "gcrys":
      return tdPzCrys(x, y, 0.75 * s);
    case "pebble":
    case "cbush":
    case "pstar":
    case "pcoin":
      return tdPzDeco(d); // ozdoby Skarbu Prozura (26h)
    default:
      if (TD_PROPS[d.k]) return TD_PROPS[d.k](d); // rekwizyty w temacie mapy (26j)
      return tdWreckDeco(d); // ozdoby wraku (26g)
  }
}
// Nieruchoma część mapy – rysowana raz do pamięci podręcznej
function tdDrawStatic(f) {
  if (TD.L.look === "sky") return tdSkyStatic(f); // Podniebne Królestwo (28c)
  const L = TD.L,
    E = tdEdges(),
    sc = tdScene(),
    pz = tdRich(), // bogaty wygląd jak w Skarbie Prozura (26h) – wszystkie mapy
    pzOnly = L.look === "pz", // pirackie dodatki tylko w Prozurze: deski, chodniki
    isle = pz ? tdPzIsle : tdIsle;
  if (!pz) tdWalls(f); // w Prozurze skały po bokach są w tle (26h)
  if (pz) tdPzFloor(f);
  else tdFloor(f);
  if (L.wreck) tdWreckBack(); // wrak w tle, maszt z flagą i dziób statku (26g)
  if (pz) tdPzFlag();
  for (const t of sc.isles) isle(t);
  // Zejścia między piętrami: różowa rampa opadająca po skale (jak w widoku 3/4 z referencji)
  for (const e of E) {
    if (e.k !== "s") continue;
    const y0 = Math.min(e.a[1], e.b[1]),
      y1 = Math.max(e.a[1], e.b[1]),
      x = e.a[0];
    if (pz) {
      tdPzRamp(x, y0, y1);
      continue;
    }
    ctx.fillStyle = TDC.rockD;
    rr(x - 17, y0, 34, y1 - y0 + 24, 8);
    ctx.fill();
    ctx.fillStyle = TDC.rock;
    rr(x - 17, y0, 29, y1 - y0 + 20, 8);
    ctx.fill();
    ctx.fillStyle = TDC.crustD;
    rr(x - 17, y0 - 6, 34, y1 - y0 + 24, 9);
    ctx.fill();
    ctx.fillStyle = TDC.crust;
    rr(x - 17, y0 - 8, 34, y1 - y0 + 23, 9);
    ctx.fill();
  }
  for (const d of sc.deco) tdDeco(d);
  for (const d of sc.face) (pz ? tdPzFace : tdFaceDeco)(d);
  for (const t of sc.islets) isle(t);
  for (const p of tdPads()) (pz ? tdPzPad : tdPadDisk)(p.x, p.y);
  // Trasa z kamiennych płyt leżąca na podestach; dolny cień daje grubość płyt. Nieaktywna trasa jest przygaszona.
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const active of [0, 1]) {
    const mine = E.filter((e) => e.k !== "b" && (tdEdgeOn(e) ? 1 : 0) === active);
    ctx.globalAlpha = active ? 1 : 0.45;
    ctx.save();
    ctx.translate(0, 3);
    for (const e of mine) tdRoad(e, TDC.roadSh, 24);
    ctx.restore();
    for (const e of mine) tdRoad(e, e.k === "+" && TDC.pathPE ? TDC.pathPE : e.k === "-" && TDC.pathME ? TDC.pathME : TDC.pathE, 24);
    for (const e of mine) {
      ctx.save();
      ctx.translate(0, -1.5);
      tdRoad(e, e.k === "+" ? TDC.pathP : e.k === "-" ? TDC.pathM : TDC.path, 20);
      ctx.restore();
    }
    for (const e of mine) {
      const dx = e.b[0] - e.a[0],
        dy = e.b[1] - e.a[1],
        len = Math.hypot(dx, dy),
        ang = Math.atan2(dy, dx);
      ctx.fillStyle = TDC.seam;
      if (dy === 0) {
        // spoiny płyt i jasny tylny brzeg (w Prozurze deski pokładu – tdPzPlanks, a odcinki „+” i „-” to chodniki – tdPzCarpet; oba w 26h)
        if (pzOnly) (e.k === "+" || e.k === "-" ? tdPzCarpet : tdPzPlanks)(e);
        else tdSlabs(e); // płyty na mijankę (26j)
        const rug = pzOnly && (e.k === "+" || e.k === "-") ? 12 : 0; // na chodniku pasek nie wchodzi na schody w rogu
        ctx.fillStyle = e.k === "+" && TDC.pathPL ? TDC.pathPL : e.k === "-" && TDC.pathML ? TDC.pathML : TDC.pathL;
        ctx.fillRect(Math.min(e.a[0], e.b[0]) + rug, e.a[1] - 11.5, Math.abs(dx) - 2 * rug, 2.5);
      } else {
        // stopnie na zejściu
        const y0 = Math.min(e.a[1], e.b[1]),
          y1 = Math.max(e.a[1], e.b[1]);
        for (let y = y0 + 12; y < y1 - 6; y += 9) {
          ctx.fillStyle = TDC.pathE;
          ctx.fillRect(e.a[0] - 10, y, 20, 2.5);
          ctx.fillStyle = TDC.pathL;
          ctx.fillRect(e.a[0] - 10, y - 1.5, 20, 1.5);
        }
      }
      if (e.k === "") for (let d = 26; d < len - 14; d += 40) tdChevron(e.a[0] + (dx * d) / len, e.a[1] - 1.5 + (dy * d) / len, ang, 0.9, TDC.arrow);
    }
  }
  ctx.globalAlpha = 1;
  // Kolumny bąbelków (szybki skrót w górę)
  for (const e of E) {
    if (e.k !== "b") continue;
    const y0 = Math.min(e.a[1], e.b[1]),
      y1 = Math.max(e.a[1], e.b[1]),
      x = e.a[0];
    ctx.globalAlpha = tdEdgeOn(e) ? 1 : 0.45;
    ctx.fillStyle = "rgba(196,242,255,.3)";
    rr(x - 13, y0, 26, y1 - y0, 12);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.28)";
    ctx.fillRect(x - 9, y0 + 8, 3, y1 - y0 - 16);
    ctx.fillStyle = "rgba(120,200,235,.25)";
    ctx.fillRect(x + 6, y0 + 8, 3, y1 - y0 - 16);
    for (const y of [y0, y1]) {
      ctx.fillStyle = TDC.stoneD;
      ell(x, y + 2, 16, 6);
      ctx.fillStyle = TDC.stone;
      ell(x, y, 16, 5.5);
      ctx.fillStyle = "#8FD8EE";
      ell(x, y, 10, 3.2);
    }
    ctx.globalAlpha = 1;
  }
}
// Nieruchoma część mapy rysowana raz do pamięci (cała mapa z zapasem TD_ST_M dookoła), potem tylko kopiowana z przesunięciem kamery.
// Na czas rysowania VW/VH udają rozmiar tej pamięci, a f – mapę przesuniętą o zapas, więc „brzegi ekranu” to brzegi zapasu.
const TD_ST_M = 120;
function tdStatic(f) {
  const M = TD_ST_M,
    cw = TD_W + 2 * M,
    ch = TD_H + 2 * M,
    k = Math.min(S * dpr, 2.2, 4096 / cw, 4096 / ch),
    W2 = Math.round(cw * k),
    H2 = Math.round(ch * k),
    key = [W2, H2, TD.lv, TD.st.ruins, TD.st.jam, TD.st.alg.join("")].join("|");
  if (TDST.k !== key) {
    TDST.cv = TDST.cv || document.createElement("canvas");
    TDST.cv.width = W2;
    TDST.cv.height = H2;
    // Na chwilę podmieniamy globalny ctx, żeby wszystkie funkcje rysowały do pamięci podręcznej.
    const main = ctx,
      vw = VW,
      vh = VH,
      f0 = { sc: 1, mx: M, my: M };
    ctx = TDST.cv.getContext("2d");
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.translate(M, M);
    VW = cw;
    VH = ch;
    try {
      tdDrawStatic(f0);
    } catch (err) {
      console.error(err);
    }
    VW = vw;
    VH = vh;
    ctx = main;
    TDST.k = key;
  }
  // kopiowanie z przesunięciem kamery, wyrównane do pikseli ekranu
  const px = Math.round((f.mx - M) * S * dpr) / dpr,
    py = Math.round((f.my - M) * S * dpr) / dpr;
  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, GX * dpr, 0);
  ctx.drawImage(TDST.cv, px, py, cw * S, ch * S);
  ctx.restore();
}

// ---------- elementy ruchome ----------
function tdGate(x, y) {
  if (tdSkyOn()) return tdSkyGate(x, y); // portal nieba (28d)
  const pulse = 0.5 + 0.5 * Math.sin(3 * T),
    g = ctx.createLinearGradient(0, y - 46, 0, y + 10);
  g.addColorStop(0, "#1A2468");
  g.addColorStop(1, "#2D57A8");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x - 16, y + 12);
  ctx.lineTo(x - 16, y - 28);
  ctx.arc(x, y - 28, 16, Math.PI, 0);
  ctx.lineTo(x + 16, y + 12);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = `rgba(127,224,245,${0.18 + 0.2 * pulse})`;
  circ(x, y - 16, 15);
  ctx.strokeStyle = `rgba(160,238,255,${0.6 + 0.4 * pulse})`;
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  // Płynne fale: gładkie linie przesuwają się w dół przez portal i znikają przy krawędziach
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - 15, y + 12);
  ctx.lineTo(x - 15, y - 28);
  ctx.arc(x, y - 28, 15, Math.PI, 0);
  ctx.lineTo(x + 15, y + 12);
  ctx.closePath();
  ctx.clip();
  const span = 48,
    top = y - 40;
  for (let i = 0; i < 4; i++) {
    const p = (0.35 * T + i / 4) % 1,
      yy = top + span * p,
      fade = Math.sin(Math.PI * p);
    ctx.strokeStyle = `rgba(170,240,255,${(0.35 + 0.5 * pulse) * fade})`;
    ctx.lineWidth = 1.6 + 1.2 * fade;
    ctx.beginPath();
    for (let k = 0; k <= 24; k++) {
      const px = x - 14 + (28 * k) / 24,
        py = yy + 2.4 * Math.sin(0.55 * k + 2.2 * T + i * 1.3);
      k ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();
  tdArch(x, y + 12, 34, 40, 0);
  if (TD.gateFx > 0 && !CALM) {
    ctx.fillStyle = `rgba(190,245,255,${0.45 * TD.gateFx})`;
    circ(x, y - 16, 18 + 14 * (1 - TD.gateFx));
  }
  ctx.fillStyle = TDC.stoneL;
  rr(x - 6, y - 50, 12, 8, 2);
  ctx.fill();
  ctx.fillStyle = "#7FE0F5";
  circ(x, y - 46, 2.4);
}
// Kryształ-serce twierdzy; pęka, gdy ubywa żyć
function tdBase(x, y) {
  if (tdSkyOn()) return tdSkyBase(x, y); // łuk z kryształem (28d)
  if (tdRich()) return tdPzBase(x, y); // kamienny łuk z latarniami i kryształem (26h; kolory mapy – tdLookPal)
  const hp = TD.lives / TD.L.lives,
    s = Math.sin(2 * T);
  ctx.fillStyle = "rgba(214,196,248,.28)";
  ctx.beginPath();
  ctx.ellipse(x, y - 8, 34, 50, 0, Math.PI, 2 * Math.PI);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.18)";
  ctx.beginPath();
  ctx.ellipse(x - 12, y - 36, 8, 18, -0.3, 0, 6.283);
  ctx.fill();
  for (const side of [-1, 1]) {
    const cx = x + 27 * side;
    ctx.fillStyle = TDC.stone;
    ctx.fillRect(cx - 5, y - 40, 10, 40);
    ctx.fillStyle = TDC.stoneL;
    ctx.fillRect(cx - 3, y - 40, 2, 40);
    ctx.fillStyle = TDC.stoneD;
    rr(cx - 7, y - 44, 14, 5, 1.5);
    ctx.fill();
    ctx.fillStyle = `rgba(255,210,122,${0.25 + 0.1 * s})`;
    circ(cx, y - 52, 9);
    ctx.fillStyle = TDC.rockDD;
    rr(cx - 4, y - 59, 8, 3, 1);
    ctx.fill();
    ctx.fillStyle = TDC.lamp;
    rr(cx - 3.2, y - 56, 6.4, 8, 2);
    ctx.fill();
    // proporczyk
    ctx.fillStyle = "#8E6CCB";
    ctx.beginPath();
    ctx.moveTo(cx - 4, y - 38);
    ctx.lineTo(cx + 4, y - 38);
    ctx.lineTo(cx + 4, y - 22);
    ctx.lineTo(cx, y - 25);
    ctx.lineTo(cx - 4, y - 22);
    ctx.fill();
  }
  ctx.fillStyle = TDC.stoneD;
  rr(x - 36, y - 6, 72, 10, 4);
  ctx.fill();
  ctx.fillStyle = TDC.stone;
  rr(x - 30, y - 12, 60, 8, 3);
  ctx.fill();
  ctx.fillStyle = TDC.stoneL;
  rr(x - 30, y - 12, 60, 2.5, 1.2);
  ctx.fill();
  const cy = y - 36 + 3 * s,
    shake = TD.fear > 0 && TD.fear < 5 ? 2 * Math.sin(50 * T) : 0;
  ctx.fillStyle = `rgba(169,230,250,${0.18 + 0.2 * hp + 0.08 * s})`;
  circ(x + shake, cy, 24);
  ctx.save();
  ctx.translate(x + shake, cy);
  ctx.fillStyle = hp > 0.35 ? TDC.crysD : "#9AA3C8";
  ctx.beginPath();
  ctx.moveTo(0, -20);
  ctx.lineTo(-11, -8);
  ctx.lineTo(-11, 8);
  ctx.lineTo(0, 20);
  ctx.fill();
  ctx.fillStyle = hp > 0.35 ? TDC.crys : "#B8C0DE";
  ctx.beginPath();
  ctx.moveTo(0, -20);
  ctx.lineTo(11, -8);
  ctx.lineTo(11, 8);
  ctx.lineTo(0, 20);
  ctx.fill();
  ctx.fillStyle = TDC.crysL;
  ctx.beginPath();
  ctx.moveTo(0, -20);
  ctx.lineTo(5, -8);
  ctx.lineTo(0, 6);
  ctx.lineTo(-4, -8);
  ctx.fill();
  if (hp < 0.5) {
    ctx.strokeStyle = "rgba(60,60,120,.6)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-3, -12);
    ctx.lineTo(2, -3);
    ctx.lineTo(-2, 4);
    ctx.lineTo(3, 12);
    ctx.stroke();
  }
  ctx.restore();
}
// Myszka-strażniczka: rysowana tą samą funkcją co w platformówce (drawMouse), z chwilowo podmienionym stanem P.
function tdGuard() {
  const [x, y] = TD.L.mouse,
    saved = { x: P.x, y: P.y, face: P.face, onG: P.onG, vx: P.vx, sq: P.sq, joy: P.joy, vy: P.vy, climb: P.climb, dead: P.dead, inv: P.inv, glide: P.glide, shield: P.shield },
    savedWon = won,
    savedMenu = menuOpen,
    scared = TD.fear > 0 && TD.mode !== "win";
  Object.assign(P, { x: -12, y: -22, face: TD.L.base[0] > x ? 1 : -1, onG: true, vx: 0, vy: 0, climb: null, dead: 0, inv: 0, glide: false, shield: false, sq: 0, joy: 0 });
  won = TD.mode === "win";
  menuOpen = false;
  if (TD.joy > 0 && !won) P.joy = 0.45 * ((1.6 * T) % 1);
  if (scared) {
    P.sq = 0.25 + 0.1 * Math.sin(30 * T);
    P.face = Math.sin(9 * T) > 0 ? 1 : -1;
  }
  // gotowa moc: pulsujący krąg i bańka nad głową
  if (TD.mode === "wave" && TD.power) {
    const p = 0.5 + 0.5 * Math.sin(4 * T);
    ctx.fillStyle = `rgba(170,240,255,${0.16 + 0.12 * p})`;
    circ(x, y - 10, 20 + 2 * p);
    ctx.strokeStyle = `rgba(220,250,255,${0.5 + 0.4 * p})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(x, y - 10, 20 + 2 * p, 0, 6.283);
    ctx.stroke();
    const by = y - 38 - 2 * p;
    ctx.fillStyle = "rgba(205,240,255,.75)";
    circ(x, by, 6);
    ctx.fillStyle = "#fff";
    circ(x - 2, by - 2, 1.6);
  }
  ctx.save();
  ctx.translate(x + (scared ? 1.5 * Math.sin(40 * T) : 0), y + 2);
  P.scared = scared;
  try {
    drawMouse();
  } catch (err) {}
  P.scared = false;
  ctx.restore();
  Object.assign(P, saved);
  won = savedWon;
  menuOpen = savedMenu;
}
