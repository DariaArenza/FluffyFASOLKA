// 26c_podwodna_hud.js — Podwodna twierdza, część 3: zasięg wieży, pociski, przygaszone boki, pierwszy plan, prądy i bąbelki (tdDynamic), przyciski i ikonki, HUD, zapowiedź fali, menu budowy, wybór mapy, ekran końca, główna funkcja drawTD
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Zasięg wybranej wieży albo podpowiedź „tu postaw wieżę”
function tdDrawRange() {
  const m = TD.menu;
  if (m && (m.kind === "pad" || m.kind === "tower")) {
    const opt = m.pick >= 0 && m.opts[m.pick];
    let range = 0;
    // wieża: zasięg z wzmocnieniem syreny (bR); skarbiec pokazuje zasięg złotego pyłu, syrena – zasięg pieśni
    if (m.kind === "tower") range = (TD_TOWERS[m.ref.k].rng[m.ref.lv + (opt && opt.id === "up" ? 1 : 0)] || 0) * (TD_TOWERS[m.ref.k].aura || TD_TOWERS[m.ref.k].bank ? 1 : m.ref.bR || 1);
    else if (opt && TD_TOWERS[opt.id]) range = TD_TOWERS[opt.id].rng[0];
    if (range >= TD_ALL) {
      // zasięg na całą mapę: zamiast koła lekka poświata całej planszy
      ctx.fillStyle = "rgba(200,240,255,.08)";
      ctx.fillRect(0, 0, TD_W, TD_H);
    } else if (range) {
      ctx.fillStyle = "rgba(200,240,255,.14)";
      circ(m.x, m.y - 12, range);
      ctx.strokeStyle = "rgba(220,248,255,.6)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(m.x, m.y - 12, range, 0, 6.283);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(255,255,255,.85)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(m.x, m.y, 18, 8, 0, 0, 6.283);
    ctx.stroke();
  }
  // Wolne kręgi: świecący pierścień i „+”, żeby było widać, gdzie można budować
  const p = 0.5 + 0.5 * Math.sin(4 * T),
    strong = TD.mode === "build";
  for (const pad of tdPads()) {
    if (tdTowerAt(pad.x, pad.y) || (m && m.x === pad.x && m.y === pad.y)) continue;
    ctx.strokeStyle = `rgba(150,240,255,${(strong ? 0.45 : 0.25) + 0.35 * p})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(pad.x, pad.y, 17 + 1.5 * p, 7.5 + 0.7 * p, 0, 0, 6.283);
    ctx.stroke();
    const by = pad.y - 16 - 2 * p;
    ctx.globalAlpha = strong ? 1 : 0.6;
    ctx.fillStyle = "rgba(255,253,248,.92)";
    circ(pad.x, by, 6.5);
    ctx.fillStyle = TDUI.acc;
    ctx.fillRect(pad.x - 3.5, by - 1, 7, 2);
    ctx.fillRect(pad.x - 1, by - 3.5, 2, 7);
    ctx.globalAlpha = 1;
  }
  // tryb łączenia: złoty krąg pod wybraną wieżą, pulsujące kręgi i nazwy mutacji nad sąsiadami
  const a = TD.merge;
  if (a && TD.towers.includes(a)) {
    ctx.strokeStyle = "#FFD27A";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(a.x, a.y, 19, 8.5, 0, 0, 6.283);
    ctx.stroke();
    ctx.font = TDF(800, 9);
    ctx.textAlign = "center";
    for (const b of tdMergeNear(a)) {
      ctx.strokeStyle = `rgba(233,184,255,${0.5 + 0.5 * p})`;
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y - 8);
      ctx.lineTo(b.x, b.y - 8);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(b.x, b.y, 18 + 2 * p, 8 + p, 0, 0, 6.283);
      ctx.stroke();
      const name = TD_TOWERS[tdMixOf(a.k, b.k)].n,
        tw = ctx.measureText(name).width + 10;
      ctx.fillStyle = "rgba(255,253,248,.92)";
      rr(b.x - tw / 2, b.y + 9, tw, 13, 6.5);
      ctx.fill();
      ctx.fillStyle = TDUI.violetD;
      ctx.fillText(name, b.x, b.y + 18.5);
    }
  }
}
function tdDrawShots() {
  for (const s of TD.shots) {
    if (tdGwShot(s)) continue; // pociski mutacji Rozgwiazdy (26i)
    if (s.k === "rg") {
      // wirująca rozgwiazda z lekką smugą
      ctx.fillStyle = "rgba(255,190,150,.35)";
      circ(s.x - s.vx * 6 * (s.back ? -1 : 1), s.y - s.vy * 6 * (s.back ? -1 : 1), 5);
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(10 * T);
      ctx.fillStyle = "#F2874E";
      tdStar(0, 0, 7);
      ctx.fillStyle = "#FFC08F";
      tdStar(0, 0, 4);
      ctx.fillStyle = "#FFF0DC";
      circ(0, 0, 1.4);
      ctx.restore();
    } else if (s.k === "dia") {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(Math.atan2(s.tgt.y - s.y, s.tgt.x - s.x));
      ctx.fillStyle = "rgba(214,200,255,.5)";
      ell(-6, 0, 9, 2.4);
      ctx.fillStyle = "#F1ECFF";
      ctx.beginPath();
      ctx.moveTo(6, 0);
      ctx.lineTo(0, -3);
      ctx.lineTo(-5, 0);
      ctx.lineTo(0, 3);
      ctx.fill();
      ctx.restore();
    } else if (s.k === "lod") {
      ctx.fillStyle = "rgba(214,246,255,.6)";
      circ(s.x, s.y, 5);
      ctx.fillStyle = "#E6F9FF";
      tdStar(s.x, s.y, 4);
    } else if (s.k === "uk") {
      ctx.fillStyle = "#8BCB5E";
      tdStar(s.x, s.y, 4.5);
      ctx.fillStyle = "#E86E9C";
      circ(s.x, s.y, 1.8);
    } else if (s.k === "kr" || s.k === "jez") {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(8 * T);
      ctx.fillStyle = s.k === "jez" ? "#D9C9FF" : TDC.crysL;
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.lineTo(2.5, 0);
      ctx.lineTo(0, 4);
      ctx.lineTo(-2.5, 0);
      ctx.fill();
      ctx.restore();
    } else if (s.k === "grad") {
      ctx.fillStyle = "#7FD6C8";
      ell(s.x, s.y, 4.2, 3.4);
      ctx.fillStyle = "#E8FFFB";
      ell(s.x - 0.8, s.y - 0.8, 1.8, 1.3);
    } else if (s.k === "gab") {
      ctx.fillStyle = "rgba(242,211,107,.55)";
      circ(s.x, s.y, 6);
      ctx.fillStyle = "#F2C94C";
      circ(s.x, s.y, 4);
      ctx.fillStyle = "#FFF4C2";
      circ(s.x - 1.2, s.y - 1.2, 1.3);
    } else if (s.k === "wul") {
      ctx.fillStyle = "rgba(255,150,80,.4)";
      circ(s.x, s.y, 8);
      ctx.fillStyle = "#E8572E";
      circ(s.x, s.y, 5);
      ctx.fillStyle = "#FFC46B";
      circ(s.x - 1, s.y - 1, 2.4);
    } else if (s.k === "ko") {
      ctx.fillStyle = "#E86E9C";
      tdStar(s.x, s.y, 4.5);
      ctx.fillStyle = "#FFC3DA";
      circ(s.x, s.y, 1.6);
    } else {
      ctx.fillStyle = "rgba(205,240,255,.7)";
      circ(s.x, s.y, 4);
      ctx.fillStyle = "#fff";
      circ(s.x - 1.3, s.y - 1.3, 1.2);
    }
  }
  for (const g of TD.rings) {
    const p = g.t / g.max;
    if (g.k === "beam") {
      ctx.strokeStyle = g.c ? `rgba(255,190,225,${1 - p})` : `rgba(255,236,170,${1 - p})`;
      ctx.lineWidth = 3.5 * (1 - p) + 1;
      ctx.beginPath();
      ctx.moveTo(g.x, g.y);
      ctx.lineTo(g.x2, g.y2);
      ctx.stroke();
      ctx.fillStyle = `rgba(255,246,210,${0.8 * (1 - p)})`;
      circ(g.x2, g.y2, 5);
    } else if (g.k === "spl") {
      ctx.fillStyle = g.c === "poi" ? `rgba(170,220,110,${0.4 * (1 - p)})` : g.c === "bub" ? `rgba(190,235,255,${0.4 * (1 - p)})` : g.c === "boom" ? `rgba(255,226,150,${0.5 * (1 - p)})` : g.c === "goo" ? `rgba(242,211,107,${0.45 * (1 - p)})` : g.c ? `rgba(197,155,242,${0.4 * (1 - p)})` : `rgba(247,168,201,${0.35 * (1 - p)})`;
      circ(g.x, g.y, g.r * (0.5 + 0.5 * p));
    } else if (g.k === "power") {
      ctx.strokeStyle = `rgba(200,245,255,${0.7 * (1 - p)})`;
      ctx.lineWidth = 6 * (1 - p) + 1;
      ctx.beginPath();
      ctx.arc(g.x, g.y, 20 + g.r * p, 0, 6.283);
      ctx.stroke();
    } else if (g.k === "gej") {
      // Gejzer: słup wody wybija spod stwora
      const hh = 46 * Math.sin(Math.PI * Math.min(1, p * 1.4)),
        a = 1 - p;
      ctx.fillStyle = `rgba(190,236,255,${0.55 * a})`;
      ctx.beginPath();
      ctx.moveTo(g.x - 7, g.y + 4);
      ctx.quadraticCurveTo(g.x - 3, g.y - hh / 2, g.x - 4, g.y - hh);
      ctx.lineTo(g.x + 4, g.y - hh);
      ctx.quadraticCurveTo(g.x + 3, g.y - hh / 2, g.x + 7, g.y + 4);
      ctx.fill();
      ctx.strokeStyle = `rgba(230,250,255,${0.7 * a})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(g.x, g.y + 3, g.r * (0.6 + 0.6 * p), g.r * (0.6 + 0.6 * p) * 0.4, 0, 0, 6.283);
      ctx.stroke();
    } else if (g.k === "wir") {
      ctx.strokeStyle = `rgba(200,240,255,${0.55 * (1 - p)})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(g.x, g.y, g.r * (0.3 + 0.7 * p), g.r * (0.3 + 0.7 * p) * 0.8, 0, 0, 6.283);
      ctx.stroke();
      ctx.fillStyle = `rgba(150,210,245,${0.14 * (1 - p)})`;
      circ(g.x, g.y, g.r * (0.3 + 0.7 * p));
    } else if (g.k === "heal") {
      ctx.strokeStyle = `rgba(140,230,160,${0.6 * (1 - p)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(g.x, g.y, g.r * (0.4 + 0.6 * p), 0, 6.283);
      ctx.stroke();
    } else if (g.k === "stun") {
      ctx.strokeStyle = `rgba(200,170,255,${0.8 * (1 - p)})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(g.x, g.y, g.r * p, 0, 6.283);
      ctx.stroke();
    } else {
      ctx.fillStyle = `rgba(255,140,170,${0.4 * (1 - p)})`;
      circ(g.x, g.y, g.r * (0.6 + 0.4 * p));
    }
  }
  for (const p of TD.fx) {
    ctx.globalAlpha = Math.max(0, p.life / p.max);
    ctx.fillStyle = p.c;
    circ(p.x, p.y, p.r);
    if (p.bub) {
      ctx.fillStyle = "#fff";
      circ(p.x - 0.4 * p.r, p.y - 0.4 * p.r, 0.35 * p.r);
    }
  }
  ctx.globalAlpha = 1;
  ctx.font = TDF(800, 10);
  ctx.textAlign = "center";
  for (const t of TD.txt) {
    ctx.globalAlpha = 1 - t.t;
    ctx.fillStyle = "rgba(30,30,80,.5)";
    ctx.fillText(t.s, t.x + 0.8, t.y + 0.8);
    ctx.fillStyle = t.c;
    ctx.fillText(t.s, t.x, t.y);
  }
  ctx.globalAlpha = 1;
}
// Lekkie przygaszenie ozdób przy bokach ekranu, żeby stworzenia na trasie bardziej się wyróżniały
// (kryształy energii i wszystko, co ruchome, rysuje się później – zostają jasne)
function tdSideShade(f) {
  const w = (f.mx + 46 * f.sc) | 0;
  if (w <= 0) return;
  for (const left of [true, false]) {
    const x0 = left ? 0 : VW,
      g = ctx.createLinearGradient(x0, 0, left ? w : VW - w, 0);
    g.addColorStop(0, "rgba(29,44,120,.24)");
    g.addColorStop(1, "rgba(29,44,120,0)");
    ctx.fillStyle = g;
    ctx.fillRect(left ? 0 : VW - w, 0, w, VH);
  }
}
// Liście przy krawędziach ekranu (pierwszy plan, jak w lawendowej wieży)
function tdForeground(f) {
  const sc = tdScene();
  for (const p of sc.fg) {
    const left = p.side === "L",
      x = left ? -f.mx / f.sc - 8 : TD_W + f.mx / f.sc + 8,
      dir = left ? 1 : -1;
    // duże liście kelpu wychodzące zza krawędzi ekranu
    for (let i = 0; i < 4; i++) tdFrond(x, p.y + 4 * i, (30 + 8 * (i % 2)) * p.s, (left ? -0.35 : Math.PI + 0.35) + (i - 1.5) * 0.32 * dir, 5 * p.s, i % 2 ? "#2E6E74" : "#2A5F6A", p.y + i);
    if (p.wis) tdVine({ x: x + 10 * dir, y: p.y + 8, l: 34 * p.s, ph: p.y });
  }
}
// Zwisający wodorost z pęcherzykami powietrza
function tdVine(v) {
  tdFrond(v.x, v.y, v.l, Math.PI / 2, 2.8, TDC.kelpD, v.ph);
  const sw = 2.5 * Math.sin(1.4 * T + v.ph);
  ctx.fillStyle = TDC.kelp;
  for (let d = 9; d < v.l - 2; d += 9) circ(v.x + (sw * d) / v.l + (d % 18 ? 2.2 : -2.2), v.y + d, 1.8);
}
function tdDynamic(f) {
  const L = TD.L,
    st = TD.st,
    sky = L.look === "sky",
    sc = sky ? null : tdScene(); // mapa nieba nie ma podwodnej sceny (28)
  if (!sky) tdDynSea();
  if (L.ruins) tdDrawRuinsDoor();
  if (L.jam && !st.jam) tdDrawJam();
  L.algae.forEach((a, i) => {
    if (!st.alg[i]) return;
    tdAlgae(a.x, a.y, 1, 0.92);
    tdAlgae(a.pad[0], a.pad[1] - 2, 0.8, 0.95);
  });
  if (sky) tdSkyDyn(); // wodospad i wiatr (28d)
  tdGate(L.gate[0], L.gate[1]);
  tdBase(L.base[0], L.base[1]);
  L.mines.forEach(([x, y], i) => tdDrawMine(x, y, st.mines[i]));
  (L.chests || []).forEach(([x, y], i) => (tdDrawChest(x, y, st.chests[i]), st.chests[i] || tdPzGlint(x, y))); // skrzynie Prozura (26g) i błysk (26h)
  tdDrawRange();
  // wieże, stworzenia i myszka – od tyłu do przodu
  const all = [...TD.towers.map((w) => ({ y: w.y, draw: () => tdTower(w) })), ...TD.enemies.map((e) => ({ y: e.y + 0.5, draw: () => tdEnemy(e) })), { y: L.mouse[1] + 0.2, draw: tdGuard }];
  if (TD.vd) all.push({ y: TD.vd.y + 16.3, draw: tdVendDiver }); // borsuk-nurek (56)
  all.sort((a, b) => a.y - b.y);
  for (const o of all) o.draw();
  tdDrawInks();
  tdDrawShots();
  for (const w of TD.towers) tdKillBadge(w);
  if (!sky) tdForeground(f);
  else tdSkyFront(); // welon gęstej chmury nad stworami (28d)
}
// Podwodne mapy: wodorosty, refleksy i prądy na trasie (z tdDynamic)
function tdDynSea() {
  const sc = tdScene();
  for (const v of sc.vines) tdVine(v);
  // refleksy światła (kaustyka) na wierzchu podestów, bez trasy – na każdej mapie w jej kolorze (tdPzCaustics w 26h, TDC.caus)
  tdPzCaustics(sc);
  // prądy i bąbelki na aktywnej trasie
  const pz = TD.L.look === "pz";
  for (const e of tdEdges()) {
    if (!tdEdgeOn(e)) continue;
    if (e.k === "b") {
      const y0 = Math.min(e.a[1], e.b[1]),
        y1 = Math.max(e.a[1], e.b[1]);
      for (let i = 0; i < 9; i++) {
        const p = (0.7 * T + i / 9) % 1;
        ctx.fillStyle = `rgba(240,252,255,${0.75 * Math.sin(Math.PI * p)})`;
        circ(e.a[0] + 5 * Math.sin(3 * p * 6.28 + i), y1 - 6 - (y1 - y0 - 12) * p, 1.6 + (i % 3));
      }
    } else if (e.k === "+" || e.k === "-") {
      const dx = e.b[0] - e.a[0],
        dy = e.b[1] - e.a[1],
        len = Math.hypot(dx, dy),
        fast = e.k === "+",
        ang = Math.atan2(dy, dx) + (fast ? 0 : Math.PI),
        shift = ((T * (fast ? 46 : 22)) % 30) * (fast ? 1 : -1);
      for (let s = 10; s < len - 6; s += 30) {
        const p = (s + shift + len) % len;
        if (p < 8 || p > len - 8) continue;
        const x = e.a[0] + (dx * p) / len,
          y = e.a[1] + (dy * p) / len - 1;
        if (pz) tdPzFlow(x, y, ang, fast); // Prozur: inne znaki niż strzałki zwykłej drogi (26h)
        else tdChevron(x, y, ang, 1.2, fast ? "rgba(235,252,255,.85)" : "rgba(214,205,255,.8)");
      }
    }
  }
}
// Mała plakietka pod wieżą: czaszka i liczba pokonanych stworów
function tdKillBadge(w) {
  const n = w.kills || 0;
  if (!n || tdPassive(w.k)) return;
  ctx.font = TDF(800, 8);
  tdSkullTag(w.x - (ctx.measureText("" + n).width + 17) / 2, w.y + 7, "" + n, 1);
}

// ---------- interfejs ----------
// Przycisk w stylu okien gry: jasny, zaokrąglony, z miękkim cieniem. o: {primary, off, on, fs}
function tdBtn(x, y, w, h, label, fn, o) {
  o = o || {};
  const rad = Math.min(h / 2, 16),
    fill = o.off ? "rgba(255,253,248,.55)" : o.primary ? TDUI.acc : o.violet ? TDUI.violet : o.on ? "#FFF1C2" : TDUI.card,
    edge = o.off ? "rgba(67,63,122,.12)" : o.primary ? TDUI.accD : o.violet ? TDUI.violetD : TDUI.shadow;
  ctx.fillStyle = edge;
  rr(x, y + 2.5, w, h, rad);
  ctx.fill();
  ctx.fillStyle = fill;
  rr(x, y, w, h, rad);
  ctx.fill();
  ctx.fillStyle = o.off ? TDUI.sub : o.primary || o.violet ? "#fff" : TDUI.text;
  ctx.font = TDF(800, o.fs || 13);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x + w / 2, y + h / 2 + 0.5);
  ctx.textBaseline = "alphabetic";
  if (!o.off && fn) TDui.push({ x, y, w, h, fn });
}
function tdIco(kind, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  if (kind === "heart") {
    ctx.fillStyle = "#FF8FB0";
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.bezierCurveTo(-9, -1, -5, -8, 0, -3);
    ctx.bezierCurveTo(5, -8, 9, -1, 0, 6);
    ctx.fill();
  } else if (kind === "coin") {
    ctx.fillStyle = "#E3A52C";
    circ(0, 0.8, 6.5);
    ctx.fillStyle = TDC.gold;
    circ(0, 0, 6.5);
    ctx.fillStyle = "#FFE38A";
    circ(0, 0, 3.6);
    ctx.fillStyle = TDC.gold;
    ctx.fillRect(-0.8, -2.5, 1.6, 5);
  } else if (kind === "en") {
    ctx.fillStyle = TDC.crysD;
    ctx.beginPath();
    ctx.moveTo(0, -7);
    ctx.lineTo(-5, -1);
    ctx.lineTo(0, 7);
    ctx.fill();
    ctx.fillStyle = TDC.crys;
    ctx.beginPath();
    ctx.moveTo(0, -7);
    ctx.lineTo(5, -1);
    ctx.lineTo(0, 7);
    ctx.fill();
  } else if (kind === "wave") {
    ctx.strokeStyle = TDUI.acc;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    for (const yy of [-3, 2]) {
      ctx.beginPath();
      ctx.moveTo(-6, yy);
      ctx.quadraticCurveTo(-3, yy - 3, 0, yy);
      ctx.quadraticCurveTo(3, yy + 3, 6, yy);
      ctx.stroke();
    }
  }
  ctx.restore();
}
// Licznik jak w HUD platformówki: jasna pigułka, ikona i ciemny tekst
function tdChip(x, y, w, ico, txt) {
  ctx.fillStyle = TDUI.chip;
  rr(x, y, w, 30, 15);
  ctx.fill();
  tdIco(ico, x + 16, y + 15, 1);
  ctx.fillStyle = C.ink;
  ctx.font = TDF(700, 14);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(txt, x + 29, y + 16);
  ctx.textBaseline = "alphabetic";
}
function tdHUD() {
  tdChip(10, 10, 62, "heart", String(TD.lives));
  tdChip(78, 10, 76, "coin", String(TD.coins));
  // licznik energii jest przyciskiem: „+” otwiera wymianę monet na ◆ (tdSwapEn w 25b)
  tdChip(160, 10, 100, "en", TD.en + "/" + TD_EN_MAX);
  if (TD.mode === "build" || TD.mode === "wave") {
    const can = TD.en < TD_EN_MAX && TD.coins >= tdSwapCost();
    // mało ◆, a monet dużo – „+” delikatnie świeci, żeby było widać wymianę (przy „Mniej ruchu” bez pulsowania)
    if (can && TD.en < 8 && TD.coins >= tdSwapCost() + 300) {
      ctx.fillStyle = "rgba(190,160,255,.45)";
      circ(244, 25, CALM ? 14 : 13 + 2.5 * Math.sin(T * 4));
    }
    ctx.fillStyle = can ? TDUI.violet : "rgba(120,110,160,.35)";
    circ(244, 25, 10);
    ctx.fillStyle = "#fff";
    ctx.fillRect(239, 23.6, 10, 2.8);
    ctx.fillRect(242.6, 20, 2.8, 10);
    TDui.push({ x: 160, y: 6, w: 104, h: 38, fn: () => (TD.menu && TD.menu.kind === "swap" ? (TD.menu = null) : tdOpen("swap", 0, 0, null)) });
  }
  // pasek zdrowia bossa (Wielka płaszczka, Kraken), gdy jest na mapie
  const boss = TD.enemies.find((e) => TD_EN[e.t].boss && e.hp > 0);
  if (boss) {
    const bx = 10,
      bw = VW - 20,
      by = 46;
    ctx.fillStyle = TDUI.chip;
    rr(bx, by, bw, 22, 11);
    ctx.fill();
    ctx.fillStyle = TDUI.text;
    ctx.font = TDF(800, 11);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(TD_EN[boss.t].n, bx + 10, by + 11.5, 100);
    const tx = bx + 112,
      tw = bw - 122;
    ctx.fillStyle = "rgba(30,30,80,.25)";
    rr(tx, by + 7, tw, 8, 4);
    ctx.fill();
    ctx.fillStyle = boss.hp / boss.max > 0.35 ? TDUI.violet : TDUI.warn;
    rr(tx, by + 7, Math.max(8, (tw * boss.hp) / boss.max), 8, 4);
    ctx.fill();
    ctx.textBaseline = "alphabetic";
  }
  // dolny pasek
  const y = VH - 48;
  tdBtn(8, y, 62, 36, TD.back > 0 ? "Na pewno?" : "Mapy", () => (TD.back > 0 ? tdToSelect() : (TD.back = 2.5)), { fs: TD.back > 0 ? 11 : 13 });
  ctx.fillStyle = TDUI.chip;
  rr(76, y, VW - 76 - 176, 36, 16);
  ctx.fill();
  tdIco("wave", 92, y + 18, 1);
  ctx.textAlign = "left";
  ctx.fillStyle = C.ink;
  ctx.font = TDF(700, 13);
  ctx.fillText(`Fala ${TD.wave}/${TD.L.waves}`, 104, y + 16);
  ctx.fillStyle = TDUI.sub;
  ctx.font = TDF(600, 10);
  ctx.fillText(TD.mode === "wave" ? `wrogów: ${TD.enemies.length + TD.queue.length}` : "przerwa", 104, y + 29);
  tdBtn(VW - 166, y, 44, 36, "x" + TD.speed, () => ((TD.speed = TD.speed === 1 ? 2 : TD.speed === 2 ? 4 : 1), tdSfx("fast")), { on: TD.speed > 1 });
  if (TD.mode === "build") tdBtn(VW - 116, y - 1 + Math.sin(5 * T), 108, 37, "▶ Fala " + (TD.wave + 1), tdStartWave, { primary: 1 });
  // w czasie fali: moc myszki (bańka dla wszystkich wrogów, raz na falę)
  else if (TD.mode === "wave" && TD.power) tdBtn(VW - 116, y - 1 + 0.8 * Math.sin(4 * T), 108, 37, "Bańka!", tdMousePower, { violet: 1 });
  else tdBtn(VW - 116, y, 108, 36, TD.mode === "wave" ? "Bańka użyta" : "Trwa fala…", null, { off: 1, fs: 12 });
  // zapowiedź następnej fali schowana pod okrągłym przyciskiem z lunetą (TD.prevOpen)
  if (TD.mode === "build" && !TD.menu && TD.wave < TD.L.waves) tdWavePreviewBtn(y);
  // komunikat w dymku, jak podpowiedzi w pozostałych biomach
  if (TD.msg) {
    const m = TD.msg;
    ctx.globalAlpha = Math.max(0, Math.min(1, m.t / 0.3, (m.max - m.t) / 0.2 + 0.2));
    ctx.font = TDF(700, 13);
    // dymek omija kolumnę okrągłych przycisków po prawej (menu, pauza, restart, stwory)
    const room = VW - 66,
      w = Math.min(room, ctx.measureText(m.s).width + 32),
      mx = 8 + (room - w) / 2;
    ctx.fillStyle = TDUI.card;
    const my = boss ? 74 : 48; // pod paskiem bossa
    rr(mx, my, w, 30, 15);
    ctx.fill();
    ctx.fillStyle = TDUI.title;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(m.s, mx + w / 2, my + 15.5, w - 22);
    ctx.textBaseline = "alphabetic";
    ctx.globalAlpha = 1;
  }
}
function tdPreviewCalc() {
  if (!TD.preview || TD.preview.w !== TD.wave) {
    const n = {};
    const wv = tdWave(TD.L, TD.wave);
    for (const [t] of wv) n[t] = (n[t] || 0) + 1;
    TD.preview = { w: TD.wave, th: wv.theme, n: wv.length, list: TD_EORD.filter((t) => n[t]).map((t) => [t, n[t]]) };
  }
}
// Okrągły przycisk z lunetą nad przyciskiem „Mapy”: dotknięcie pokazuje / chowa zapowiedź następnej fali.
// Plakietka = ile stworów nadpłynie; czerwony „!” przy fali specjalnej albo bossie.
function tdWavePreviewBtn(barY) {
  tdPreviewCalc();
  const r = 20,
    cx = 8 + r,
    cy = barY - 10 - r,
    open = !!TD.prevOpen,
    th = TD.preview.th;
  ctx.fillStyle = TDUI.shadow;
  circ(cx, cy + 2.5, r);
  ctx.fillStyle = open ? TDUI.violet : TDUI.card;
  circ(cx, cy, r);
  // luneta
  const ink = open ? "#fff" : TDUI.violetD;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.5);
  ctx.fillStyle = ink;
  rr(-11, -4.5, 13, 9, 3);
  ctx.fill();
  rr(1, -6, 9, 12, 3);
  ctx.fill();
  ctx.fillStyle = open ? TDUI.violet : TDUI.card;
  ell(10, 0, 1.8, 4);
  ctx.restore();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(cx - 2, cy + 4);
  ctx.lineTo(cx - 6, cy + 12);
  ctx.moveTo(cx - 2, cy + 4);
  ctx.lineTo(cx + 2, cy + 12);
  ctx.stroke();
  // plakietka z liczbą stworów
  ctx.font = TDF(800, 10);
  const s = String(TD.preview.n),
    bw = Math.max(18, ctx.measureText(s).width + 10);
  ctx.fillStyle = th ? "#FF6F8E" : TDUI.acc;
  rr(cx + r - bw + 6, cy - r - 4, bw, 16, 8);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(th ? "!" + s : s, cx + r - bw / 2 + 6, cy - r + 4.5);
  ctx.textBaseline = "alphabetic";
  TDui.push({ x: cx - r - 4, y: cy - r - 6, w: 2 * r + 8, h: 2 * r + 10, fn: () => ((TD.prevOpen = !TD.prevOpen), tdSfx("ready")) });
  if (open) tdWavePreview(cy - r - 44);
}
// Zapowiedź następnej fali: małe stworzenia i ich liczba (dotknięcie chowa)
function tdWavePreview(y) {
  tdPreviewCalc();
  // przy wielu rodzajach stworów zapowiedź ma dwa rzędy
  const list = TD.preview.list,
    per = Math.max(1, Math.floor((VW - 104) / 36)),
    rows = Math.ceil(list.length / per),
    inRow = Math.ceil(list.length / rows),
    step = Math.max(34, Math.min(46, (VW - 104) / Math.max(1, inRow)));
  y -= 28 * (rows - 1);
  ctx.font = TDF(700, 12);
  const w = 80 + inRow * step;
  ctx.fillStyle = TDUI.chip;
  rr(8, y, w, 32 + 28 * (rows - 1), 16);
  ctx.fill();
  ctx.fillStyle = TDUI.sub;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("Nadpływa:", 18, y + 16.5);
  const th = TD.preview.th;
  if (th) {
    // fala specjalna albo boss – nazwa nad zapowiedzią
    ctx.font = TDF(800, 11);
    const tw = ctx.measureText(th).width + 20;
    ctx.fillStyle = TDUI.card;
    rr(8, y - 24, tw, 20, 10);
    ctx.fill();
    ctx.fillStyle = TDUI.violetD;
    ctx.fillText(th, 18, y - 13.5);
    ctx.font = TDF(700, 12);
  }
  list.forEach(([t, c], i) => {
    const x = 92 + (i % inRow) * step,
      ry = y + 28 * Math.floor(i / inRow),
      sc = TD_EN[t].boss ? 0.42 : 0.72;
    ctx.save();
    ctx.translate(x, ry + 16);
    ctx.scale(sc, sc);
    tdEnemy({ t, x: 0, y: t === "jelly" ? 8 : 0, off: 0, dir: 1, ph: 0, k: "b", hp: 1, max: 1, slow: 0, hit: 0 });
    ctx.restore();
    ctx.fillStyle = C.ink;
    ctx.fillText("×" + c, x + 10, ry + 16.5);
  });
  ctx.textBaseline = "alphabetic";
  TDui.push({ x: 8, y: y - (th ? 24 : 0), w, h: 32 + 28 * (rows - 1) + (th ? 24 : 0), fn: () => (TD.prevOpen = false) });
}
// Menu budowy wokół kręgu / wieży i panel z opisem nad dolnym paskiem
function tdMenuDraw(f) {
  const m = TD.menu;
  if (!m) return;
  m.kind === "pad" && tdDiver(f, m); // wiewiórka-nurek pośrodku łuku z wieżami (26d)
  m.opts.forEach((o, i) => {
    o.ok = o.okf ? o.okf() : true;
    if (o.hidden) return;
    const x = f.mx + o.x * f.sc,
      y = f.my + o.y * f.sc,
      picked = i === m.pick;
    ctx.fillStyle = TDUI.shadow;
    circ(x, y + 2.5, 19);
    ctx.fillStyle = picked ? "#FFE79A" : o.ok ? TDUI.card : "#E4DEF2";
    circ(x, y, 19);
    if (picked) {
      ctx.strokeStyle = "#F7B84A";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, 19, 0, 6.283);
      ctx.stroke();
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = o.ok ? 1 : 0.5;
    if (TD_TOWERS[o.id]) {
      ctx.scale(0.62, 0.62);
      tdTower({ k: o.id, x: 0, y: 14, lv: 0, anim: 0, cd: 1, stun: 0 });
    } else {
      ctx.fillStyle = TDUI.text;
      ctx.font = TDF(800, 16);
      ctx.textAlign = "center";
      ctx.fillText(o.ico, 0, 6);
    }
    ctx.restore();
    ctx.globalAlpha = 1;
    if (o.cost) {
      ctx.font = TDF(800, 10);
      ctx.textAlign = "center";
      const w = Math.max(30, ctx.measureText(o.cost).width + 12);
      ctx.fillStyle = TDUI.card;
      rr(x - w / 2, y + 13, w, 14, 7);
      ctx.fill();
      ctx.fillStyle = o.ok ? TDUI.text : TDUI.warn;
      ctx.fillText(o.cost, x, y + 23.5);
    }
    TDui.push({ x: x - 21, y: y - 21, w: 42, h: 42, fn: () => tdPick(i) });
  });
  tdInfoPanel(m, m.pick >= 0 ? m.opts[m.pick] : null);
}
function tdWrap(text, maxW) {
  const lines = [];
  let line = "";
  for (const word of text.split(" ")) {
    const test = line ? line + " " + word : word;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = word;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}
// ---------- ekran wyboru mapy ----------
function tdLevelEmblem(i, x, y) {
  ctx.fillStyle = ["#7FD6E8", "#A99CE0", "#5A6FD0", "#5FB89A", "#3B3D8F", "#3E8FA8"][i] || "#5A6FD0";
  circ(x, y, 30);
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, 30, 0, 6.283);
  ctx.clip();
  ctx.fillStyle = "rgba(255,255,255,.22)";
  circ(x - 10, y - 12, 9);
  ctx.fillStyle = TDC.rock;
  ell(x, y + 32, 40, 12);
  ctx.fillStyle = TDC.crust;
  ell(x, y + 21, 40, 3);
  if (i === 0) {
    tdCoral(x - 10, y + 22, 1.5, TDC.coral1, 0.3);
    tdFan(x + 6, y + 22, 1, TDC.coral2, 0.6);
    tdAnemone(x + 18, y + 22, 0.8, TDC.coral4);
  } else if (i === 1) {
    tdArch(x + 2, y + 22, 24, 22, 0);
    tdColumn(x - 20, y + 22, 1, 0.3);
    ctx.fillStyle = "rgba(196,242,255,.4)";
    rr(x + 17, y - 30, 10, 52, 5);
    ctx.fill();
  } else if (i === 3) {
    // Las wodorostów: gęste wstęgi i żółw
    for (let k = 0; k < 6; k++) tdFrond(x - 25 + 10 * k, y + 24, 34 + 8 * (k % 2), -Math.PI / 2 + 0.1 * (k - 2.5), 4, k % 2 ? TDC.kelp : TDC.kelpD, k * 1.3);
    tdEnemy({ t: "turtle", x: x + 2, y: y + 4, off: 0, dir: 1, ph: 0, k: "b", hp: 1, max: 1, slow: 0, hit: 0 });
  } else if (i === 5) {
    tdWreckEmblem(x, y); // wrak statku Prozura (26g)
  } else if (i === 4) {
    ctx.fillStyle = "rgba(20,30,90,.35)";
    ctx.fillRect(x - 30, y - 30, 60, 60);
    ctx.save();
    ctx.translate(x, y + 2);
    ctx.scale(0.75, 0.75);
    tdEnemy({ t: "kraken", x: 0, y: 0, off: 0, dir: 1, ph: 0, k: "b", hp: 1, max: 1, slow: 0, hit: 0 });
    ctx.restore();
  } else {
    ctx.fillStyle = "rgba(20,30,90,.35)";
    ctx.fillRect(x - 30, y - 30, 60, 60);
    tdEnemy({ t: "boss", x, y: y + 2, off: 0, dir: 1, ph: 0, k: "", hp: 1, max: 1, slow: 0, hit: 0 });
  }
  ctx.restore();
}
function tdDrawSelect() {
  // wygląd kart wspólny z Krainą kawy: stHeader/stCard w 52_karty_etapow.js
  const n = TD_LEVELS.length,
    done = TD_LEVELS.filter((_, i) => TDS.won[i]).length,
    nextI = TD_LEVELS.findIndex((_, i) => tdLvOpen(i) && !TDS.won[i]);
  stHeader("Podniebne Królestwo", `Fasolka strzeże kryształu · wygrane ${done}/${n}`, ST_TD, TDF);
  const Ly = stLayout(n);
  TD_LEVELS.forEach((L, i) => {
    const [x, y] = Ly.pos(i),
      open = tdLvOpen(i);
    stCard({
      x, y, w: Ly.w, h: Ly.h, i, th: ST_TD, F: TDF,
      name: L.name, sub: L.sub, diff: L.diff, best: TDS.best[i] || 0, total: L.waves,
      lock: !open, won: !!TDS.won[i], perf: !!TDS.perf[i], next: i === nextI,
      cheese: L.waves * L.perWave + L.winBonus,
      hats: [], // czapki Fasolki – nie w tej grze
      lockTxt: L.req !== undefined ? `Wygraj mapę ${TD_LEVELS[L.req].name}` : "Wygraj poprzednią mapę",
      // emblemat rysowany w rozmiarze 30 i skalowany do kółka karty
      emblem: (ex, ey, er) => {
        ctx.save();
        ctx.translate(ex, ey);
        ctx.scale(er / 30, er / 30);
        tdLevelEmblem(i, 0, 0);
        ctx.restore();
      },
    });
    if (open)
      TDui.push({
        x,
        y,
        w: Ly.w,
        h: Ly.h,
        fn: () => {
          tdStart(i);
          tdSfx("build");
        },
      });
  });
}
// ---------- ekran końca ----------
function tdDrawEnd() {
  const R = TD.res;
  if (!R) return;
  ctx.fillStyle = `rgba(30,36,96,${0.4 * Math.min(1, R.t / 0.6)})`;
  ctx.fillRect(0, 0, VW, VH);
  if (R.t < 0.6) return;
  const w = Math.min(VW - 32, 300),
    h = 280,
    x = (VW - w) / 2,
    y = Math.max(80, (VH - h) / 2 - 20);
  ctx.fillStyle = TDUI.shadow;
  rr(x, y + 4, w, h, 20);
  ctx.fill();
  ctx.fillStyle = TDUI.card;
  rr(x, y, w, h, 20);
  ctx.fill();
  ctx.textAlign = "center";
  ctx.fillStyle = R.win ? TDUI.accD : TDUI.warn;
  ctx.font = TDF(900, 20);
  ctx.fillText(R.win ? "Kryształ obroniony!" : "Kryształ pękł…", VW / 2, y + 36);
  ctx.fillStyle = TDUI.text;
  ctx.font = TDF(700, 13);
  ctx.fillText(`${TD.L.name} · fale: ${R.cleared}/${TD.L.waves}`, VW / 2, y + 60);
  drawCheese(VW / 2 - 30, y + 86, 1.2);
  ctx.fillStyle = TDUI.title;
  ctx.font = TDF(900, 18);
  ctx.textAlign = "left";
  ctx.fillText("+" + R.ch, VW / 2 - 14, y + 93);
  ctx.textAlign = "center";
  ctx.font = TDF(600, 11);
  ctx.fillStyle = TDUI.sub;
  ctx.fillText("sera do plecaka – wydasz je w sklepie", VW / 2, y + 114);
  let ly = y + 136;
  if (R.perf) {
    ctx.fillStyle = "#E3A52C";
    ctx.font = TDF(800, 12);
    ctx.fillText("★ Bez utraty życia!", VW / 2, ly);
    ly += 18;
  }
  if (R.hats.length) {
    ctx.fillStyle = TDUI.violetD;
    ctx.font = TDF(800, 12);
    ctx.fillText("Nowa czapka: " + R.hats.map((t) => HD[t.id].n).join(", "), VW / 2, ly, w - 20);
  }
  if (!R.win) {
    const tip = [
      "Rada: perłopław da energię na ulepszenia i łączenie wież.",
      "Rada: połącz dwie wieże w mutację – kraby nie lubią diamentów.",
      "Rada: miny przebijają pancerz, a wir rani też meduzy.",
      "Rada: wytnij algi – odsłonią nowe kręgi pod wieże.",
      "Rada: Latarnia morska i wir trafiają stwory schowane w atramencie.",
    ][TD.lv] || "";
    ctx.fillStyle = TDUI.text;
    ctx.font = TDF(700, 11);
    ctx.fillText(tip, VW / 2, ly + 4, w - 20);
  }
  const by = y + h - 98,
    next = R.win && TD.lv + 1 < TD_LEVELS.length,
    n = next ? 3 : 2,
    bw = (w - 24 - 8 * (n - 1)) / n;
  let bx = x + 12;
  tdBtn(bx, by, bw, 38, "Jeszcze raz", () => tdStart(TD.lv), { violet: 1, fs: 12 });
  bx += bw + 8;
  tdBtn(bx, by, bw, 38, "Mapy", tdToSelect, { fs: 12 });
  bx += bw + 8;
  if (next) tdBtn(bx, by, bw, 38, "Dalej ▶", () => tdStart(TD.lv + 1), { primary: 1, fs: 12 });
  // powrót do menu gry
  tdBtn(x + 12, by + 46, w - 24, 36, "☰ Menu", () => (tdToSelect(), openMenu("start")), { fs: 13 });
}
// promienie światła przez wodę: wachlarz smug spod powierzchni, który powoli się kołysze,
// a każda smuga „oddycha” (jasność i szerokość falują jak światło przez fale). Przy CALM – nieruchome.
function tdRays() {
  const H = VH * 0.95,
    m = CALM ? 0 : 1,
    sx = VW * 0.4 + m * VW * 0.1 * Math.sin(0.07 * T),
    sy = -VH * 0.3,
    tilt = m * 0.06 * Math.sin(0.11 * T);
  ctx.save();
  // poświata tuż pod powierzchnią
  const gl = ctx.createRadialGradient(sx, 0, 0, sx, 0, VW * 0.9),
    ga = 0.3 + m * 0.08 * Math.sin(0.4 * T);
  gl.addColorStop(0, `rgba(230,250,255,${ga})`);
  gl.addColorStop(1, "rgba(230,250,255,0)");
  ctx.fillStyle = gl;
  ctx.fillRect(0, 0, VW, VH * 0.5);
  for (let k = 0; k < 8; k++) {
    const base = -0.55 + 0.16 * k + 0.03 * Math.sin(k * 5.3),
      ang = base + tilt + m * 0.035 * Math.sin(0.23 * T + 1.3 * k),
      wide = 0.036 + 0.024 * ((k * 5) % 3) / 2 + m * 0.012 * Math.sin(0.37 * T + 2.1 * k),
      fl = m ? (0.5 + 0.5 * Math.sin(0.55 * T + 1.9 * k)) * (0.65 + 0.35 * Math.sin(1.7 * T + 3.1 * k)) : 0.5,
      a = 0.16 + 0.26 * fl,
      L = (H - sy) / Math.cos(ang),
      x1 = sx + Math.sin(ang - wide) * L,
      x2 = sx + Math.sin(ang + wide) * L,
      yTop = 0,
      t0 = (yTop - sy) / (H - sy),
      g = ctx.createLinearGradient(0, yTop, 0, H);
    g.addColorStop(0, `rgba(235,252,255,${a})`);
    g.addColorStop(0.45, `rgba(235,252,255,${a * 0.55})`);
    g.addColorStop(1, "rgba(235,252,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(sx + (x1 - sx) * t0, yTop);
    ctx.lineTo(sx + (x2 - sx) * t0, yTop);
    ctx.lineTo(x2, H);
    ctx.lineTo(x1, H);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}
function drawTD() {
  TDui = [];
  const f = tdTf();
  tdBG();
  ctx.save();
  ctx.translate(f.mx, f.my);
  ctx.scale(f.sc, f.sc);
  if (!tdSkyOn()) tdAmbDraw(); // podwodne zwierzęta w tle – nie na niebie
  ctx.restore();
  if (!TD.L) return void tdDrawSelect();
  tdStatic(f);
  if (!tdSkyOn()) {
    tdRays(); // promienie z góry nad mapą – na podwodnych mapach, także w Prozurze
    tdSideShade(f);
  }
  ctx.save();
  ctx.translate(f.mx, f.my);
  ctx.scale(f.sc, f.sc);
  tdDynamic(f);
  ctx.restore();
  tdHUD();
  tdPzCoinFly(f); // monety lecące ze skrzyni do licznika (26h)
  tdVendUI(); // dymek i przycisk „Dobij targu” (56)
  tdMenuDraw(f);
  if (TD.mode === "win" || TD.mode === "lose") tdDrawEnd();
}
