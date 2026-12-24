// 26c_podwodna_hud.js — Little Bean Defense, część 3: zasięg wieży, pociski, przygaszone boki, pierwszy plan, prądy i bąbelki (tdDynamic), menu budowy, główna funkcja drawTD (przyciski i ikony – 26f, paski i zapowiedź fali – 26g, ekrany – 26e)
// Zasięg wybranej wieży albo podpowiedź „tu postaw wieżę”
function tdDrawRange() {
  const m = TD.menu;
  if (m && (m.kind === "pad" || m.kind === "tower")) {
    const opt = m.pick >= 0 && m.opts[m.pick];
    let range = 0;
    // wieża: zasięg na bieżącym poziomie (przy wybranym ulepszeniu – na następnym)
    if (m.kind === "tower") range = TD_TOWERS[m.ref.k].rng[opt && opt.id === "up" ? opt.info.lv : m.ref.lv] * (m.ref.bR || 1) || 0;
    else if (opt && TD_TOWERS[opt.id]) range = TD_TOWERS[opt.id].rng[0];
    if (range >= TD_ALL) {
      // cała mapa: lekka mgiełka na całym widoku i świecące kręgi pod wieżami, którym altana pomaga
      const V = tdView();
      ctx.fillStyle = "rgba(160,140,235,.14)";
      ctx.fillRect(V.x0, V.y0, V.x1 - V.x0, V.y1 - V.y0);
      ctx.strokeStyle = "rgba(255,255,255,.95)";
      ctx.lineWidth = 2.5;
      for (const w of TD.towers) {
        if (w === m.ref || TD_TOWERS[w.k].aura) continue;
        ctx.beginPath();
        ctx.ellipse(w.x, w.y, 23, 17, 0, 0, 6.283);
        ctx.stroke();
      }
    } else if (range) {
      // miękkie koło: w środku prawie przezroczyste, gęstnieje ku brzegowi; jasna obwódka z cieniem (7.12.2026)
      const cx = m.x,
        cy = m.y - 12,
        g = ctx.createRadialGradient(cx, cy, range * 0.3, cx, cy, range);
      g.addColorStop(0, "rgba(160,140,235,.06)");
      g.addColorStop(0.8, "rgba(160,140,235,.16)");
      g.addColorStop(1, "rgba(160,140,235,.3)");
      ctx.fillStyle = g;
      circ(cx, cy, range);
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(90,70,170,.28)";
      ctx.beginPath();
      ctx.arc(cx, cy + 1, range, 0, 6.283);
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.95)";
      ctx.beginPath();
      ctx.arc(cx, cy, range, 0, 6.283);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(255,255,255,.85)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(m.x, m.y, 18, skyIsTop() ? 13.5 : 8, 0, 0, 6.283);
    ctx.stroke();
  }
  // Wolne kręgi: świecący pierścień i duży „+” na kółku, delikatnie pulsuje (przy CALM stoi) – 7.12.2026.
  // Kółko jest fioletowe, a na fioletowej ziemi (lawenda, mapa 3) malinowe: SKY.plus
  const p = CALM ? 0.5 : 0.5 + 0.5 * Math.sin(4 * T),
    strong = TD.mode === "build";
  for (const pad of tdPads()) {
    if (tdTowerAt(pad.x, pad.y) || (m && m.x === pad.x && m.y === pad.y)) continue;
    ctx.strokeStyle = `rgba(255,255,255,${(strong ? 0.5 : 0.3) + 0.35 * p})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(pad.x, pad.y, 17 + 1.5 * p, skyIsTop() ? 12.6 + 1.1 * p : 7.5 + 0.7 * p, 0, 0, 6.283);
    ctx.stroke();
    const by = pad.y - 19 - 2 * p,
      pr = 8.5 + (strong ? 0.8 * p : 0);
    ctx.globalAlpha = strong ? 1 : SKY.plus ? 0.85 : 0.65;
    ctx.fillStyle = SKY.plusD || TDUI.violetD;
    circ(pad.x, by + 1.6, pr);
    ctx.fillStyle = "#fff";
    circ(pad.x, by, pr + 1.5);
    ctx.fillStyle = SKY.plus || TDUI.violet;
    circ(pad.x, by, pr);
    ctx.fillStyle = "#fff";
    rr(pad.x - 4.5, by - 1.3, 9, 2.6, 1.3);
    ctx.fill();
    rr(pad.x - 1.3, by - 4.5, 2.6, 9, 1.3);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}
function tdDrawShots() {
  for (const s of TD.shots) {
    // kryształek Kryształowej wieży
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(8 * T);
    if (s.big) ctx.scale(1.7, 1.7);
    ctx.fillStyle = TDC.crysL;
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.lineTo(2.5, 0);
    ctx.lineTo(0, 4);
    ctx.lineTo(-2.5, 0);
    ctx.fill();
    ctx.restore();
  }
  for (const g of TD.rings) {
    const p = g.t / g.max;
    if (g.k === "beam" && g.c === "grom") {
      // Piorun Wieży gromu: żółty zygzak (skyBolt w 28h), kształt stały przez cały błysk
      skyBolt(g.x, g.y, g.x2, g.y2, 2.6 * (1 - p) + 1, 1 - p, g.x2 * 0.13);
      ctx.fillStyle = `rgba(255,246,190,${0.8 * (1 - p)})`;
      circ(g.x2, g.y2, 5);
    } else if (g.k === "power") {
      ctx.strokeStyle = `rgba(200,245,255,${0.7 * (1 - p)})`;
      ctx.lineWidth = 6 * (1 - p) + 1;
      ctx.beginPath();
      ctx.arc(g.x, g.y, 20 + g.r * p, 0, 6.283);
      ctx.stroke();
    } else if (g.k === "gej") {
      // Podmuch: słup powietrza spod stwora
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
    } else if (g.k === "pop") {
      skyPop(g, p); // znikanie pokonanego stwora (28z)
    } else if (g.k === "gust") {
      skyEnGustRing(g, p); // podmuch Porywacza (28k)
    } else if (SKY_RING[g.k]) {
      SKY_RING[g.k](g, p); // nowe efekty (28p)
    } else if (g.k === "stun") {
      skyEnThunder(g, p); // grzmot Burzowego wieloryba (28k)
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
  ctx.textAlign = "center";
  for (const t of TD.txt) {
    ctx.font = TDF(800, t.gold ? Math.min(15, 10 + t.gold / 12) : 10); // duża suma – większy napis
    ctx.globalAlpha = 1 - t.t;
    ctx.fillStyle = "rgba(30,30,80,.5)";
    ctx.fillText(t.s, t.x + 0.8, t.y + 0.8);
    ctx.fillStyle = t.c;
    ctx.fillText(t.s, t.x, t.y);
  }
  ctx.globalAlpha = 1;
}
function tdDynamic(f) {
  const L = TD.L;
  tdSkyDyn(); // wodospad, wiatr, ruchome ozdoby (28d)
  przZiemia(); // cień chmury i cienie ptaków (29g)
  tdGate(L.gate[0], L.gate[1]);
  tdBase(L.base[0], L.base[1]);
  if (L.fork) tdDrawFork(); // zwrotnica (24d)
  tdDrawRange();
  tdDrawMore(); // mgiełka ślimaka, nasionka, nitka iskierek (28l)
  tdRoutePreview(); // kropki trasy w przerwie (28g)
  // wieże, stworzenia i myszka – od tyłu do przodu
  const all = [...TD.towers.map((w) => ({ y: w.y, draw: () => tdTowerMap(w) })), ...TD.enemies.map((e) => ({ y: e.y + 0.5, draw: () => tdEnemyMap(e) })), { y: L.mouse[1] + 0.2, draw: tdGuard }];
  if (TD.vd) all.push({ y: TD.vd.y + 16.3, draw: tdVendDiver }); // borsuk-nurek (56)
  all.sort((a, b) => a.y - b.y);
  for (const o of all) o.draw();
  weSenne(); // „z z z” przy sennych kręgach (30g)
  weWelna(); // lecące kłębki kota i znak dotknięcia nad oplątaną wieżą (30h)
  tdDrawShots();
  tdDrawMerge(); // tryb łączenia (24e)
  for (const w of TD.towers) tdKillBadge(w);
  tdSkyFront(); // welon gęstej chmury nad stworami (28d)
  skyCloudShadows(); // cienie płynących chmur (28g)
  przGora(); // klucz ptaków, chmurka przy brzegu (29g)
}
// Mała plakietka pod wieżą: czaszka i liczba pokonanych stworów
function tdKillBadge(w) {
  const n = w.kills || 0;
  if (!n || TD_TOWERS[w.k].aura) return;
  ctx.font = TDF(800, 8);
  tdSkullTag(w.x - (ctx.measureText("" + n).width + 17) / 2, w.y + (skyIsTop() ? 12 : 7), "" + n, 1);
}

// ---------- interfejs ----------
// Przycisk w stylu okien gry: jasny, zaokrąglony, z miękkim cieniem. o: {primary, off, on, fs}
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
    ctx.fillStyle = UI.drop;
    circ(x, y + 5, 20.5);
    ctx.fillStyle = picked ? "#D9962E" : UI.edge;
    circ(x, y + 3, 20);
    ctx.fillStyle = picked ? "#FFE79A" : o.ok ? UI.face : "#E4DEF2";
    circ(x, y, 20);
    ctx.strokeStyle = picked ? "#F7B84A" : UI.line;
    ctx.lineWidth = picked ? 2 : 1.4;
    ctx.beginPath();
    ctx.arc(x, y, 17.6, 0, 6.283);
    ctx.stroke();
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = o.ok ? 1 : 0.8; // za droga – lekko przygaszona, ale dobrze widoczna
    if (TD_TOWERS[o.id]) {
      ctx.scale(0.62, 0.62);
      tdTower({ k: o.id, x: 0, y: 14, lv: 0, anim: 0, cd: 1, stun: 0 });
    } else if (o.ico === "mix") uiMixIco();
    else if (o.ico === "✕") uiIco("close", 0, 0, 1, TDUI.text);
    else {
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
      const w = Math.max(30, ctx.measureText(o.cost).width + 14);
      ctx.fillStyle = o.ok ? TDUI.violet : "#B9ACD2"; // za droga – szara cena
      rr(x - w / 2, y + 13, w, 15, 7.5);
      ctx.fill();
      ctx.fillStyle = "#fff";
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
// Znaczniki stworów poza ekranem: fioletowa kropla z białą strzałką na krawędzi widoku, wskazuje kierunek (7.12.2026)
function tdOffMarks(f) {
  if (TD.mode !== "wave") return;
  const x0 = 14,
    x1 = VW - 14,
    y0 = 52,
    y1 = VH - 56,
    cx = VW / 2,
    cy = (y0 + y1) / 2,
    marks = [];
  for (const e of TD.enemies) {
    if (!(e.hp > 0) || e.x == null) continue;
    const sx = e.x * f.sc + f.mx,
      sy = (e.y - 8) * f.sc + f.my;
    if (sx > -6 && sx < VW + 6 && sy > 30 && sy < VH - 44) continue;
    const dx = sx - cx,
      dy = sy - cy,
      k = Math.min((dx > 0 ? x1 - cx : x0 - cx) / (dx || 1e-6), (dy > 0 ? y1 - cy : y0 - cy) / (dy || 1e-6)),
      mx = cx + dx * k,
      my = cy + dy * k,
      a = Math.atan2(dy, dx);
    // bliskie znaczniki łączą się w jeden z liczbą stworów
    const near = marks.find((q) => Math.hypot(q.x - mx, q.y - my) < 22);
    if (near) near.n++;
    else marks.push({ x: mx, y: my, a, n: 1 });
  }
  for (const { x: mx, y: my, a, n } of marks) {
    ctx.save();
    ctx.translate(mx, my);
    ctx.rotate(a);
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = TDUI.violetD;
    ctx.beginPath();
    ctx.moveTo(11, 1.5);
    ctx.lineTo(-3, -6.5);
    ctx.lineTo(-3, 9.5);
    ctx.fill();
    ctx.fillStyle = TDUI.violet;
    ctx.beginPath();
    ctx.moveTo(11, 0);
    ctx.lineTo(-3, -8);
    ctx.lineTo(-3, 8);
    ctx.fill();
    ctx.fillStyle = "#fff";
    circ(1, 0, 2.6);
    ctx.restore();
    if (n > 1) {
      const tx = mx - Math.cos(a) * 14,
        ty = my - Math.sin(a) * 14;
      ctx.fillStyle = "#fff";
      circ(tx, ty, 7);
      ctx.fillStyle = TDUI.violetD;
      ctx.font = TDF(800, 9);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(n, tx, ty + 0.5);
      ctx.textBaseline = "alphabetic";
    }
  }
}
function drawTD() {
  TDui = [];
  const f = tdTf();
  tdBG();
  if (!TD.L) return void (tdDrawSelect(), tdMenuBtn(), tdPauseDraw(), tdRulesDraw(), tdDataDraw(), tdAlbumDraw());
  tdStatic(f);
  ctx.save();
  ctx.translate(f.mx, f.my);
  ctx.scale(f.sc, f.sc);
  tdDynamic(f);
  ctx.restore();
  tdBossShadow(); // cień nadlatującego bossa (29f)
  tdOffMarks(f);
  tdHurtFx(); // różowe brzegi przy utracie życia (28g)
  tdHUD();
  tdCoinFx(f); // monetki lecące do licznika (28g)
  tdVendUI(); // dymek i przycisk „Dobij targu” (56)
  tdBossRibbon();
  tdMenuDraw(f);
  if (TD.mode === "win" || TD.mode === "lose") tdDrawEnd();
  tdPauseDraw(); // okienko Menu (29d)
  tdRulesDraw(); // Zasady gry nad wszystkim (28i)
  tdDataDraw(); // Dokładne dane (29c)
  tdAlbumDraw(); // album stworów (29e)
}
