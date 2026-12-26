// 26c_podwodna_hud.js — Little Bean Defense, część 3: zasięg wieży, pociski, przygaszone boki, pierwszy plan, prądy i bąbelki (tdDynamic), menu budowy, główna funkcja drawTD (przyciski i ikony – 26f, paski i zapowiedź fali – 26g, ekrany – 26e)
// Zasięg wybranej wieży albo podpowiedź „tu postaw wieżę”
function tdDrawRange() {
  const m = TD.menu;
  if (m && (m.kind === "pad" || m.kind === "tower")) {
    const opt = m.pick >= 0 && m.opts[m.pick];
    let range = 0,
      k = m.kind === "tower" ? m.ref.k : opt && TD_TOWERS[opt.id] ? opt.id : null; // wieża, której koło widać
    // wieża: zasięg na bieżącym poziomie (przy wybranym ulepszeniu – na następnym)
    if (m.kind === "tower") range = (opt && opt.id === "up" ? tdLvV(k, "rng", opt.info.lv, opt.info.rk) : tdStat(m.ref, "rng")) * (m.ref.bR || 1) || 0;
    else if (k)
      range = TD_TOWERS[k].rng[0] * (TD_TOWERS[k].aura ? 1 : 1 + Math.max(0, ...TD.towers.map((s) => (TD_TOWERS[s.k].reach && tdAuraIn(s.k, s.x, s.y, tdStat(s, "rng"), m) ? tdStat(s, "reach") : 0))));
    if (range >= TD_ALL) {
      // cała mapa: lekka mgiełka na całym widoku i świecące kręgi pod wieżami, którym altana pomaga
      const V = tdView();
      ctx.fillStyle = "rgba(160,140,235,.14)";
      ctx.fillRect(V.x0, V.y0, V.x1 - V.x0, V.y1 - V.y0);
    } else if (range) {
      // miękkie koło: w środku prawie przezroczyste, gęstnieje ku brzegowi; jasna obwódka z cieniem (7.12.2026)
      const cx = m.x,
        cy = tdRngY(k, m.y),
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
    // Moździerz nie sięga blisko: przekreślony krąg w środku
    if (range && TD_TOWERS[k].rmin) {
      ctx.fillStyle = "rgba(217,79,134,.2)";
      circ(m.x, tdRngY(k, m.y), TD_TOWERS[k].rmin[0]);
      ctx.strokeStyle = "rgba(217,79,134,.75)";
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.arc(m.x, tdRngY(k, m.y), TD_TOWERS[k].rmin[0], 0, 6.283);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    // altana: świecące kręgi pod wieżami, którym pomaga
    if (range && TD_TOWERS[k].haste) {
      ctx.strokeStyle = "rgba(255,255,255,.95)";
      ctx.lineWidth = 2.5;
      for (const w of TD.towers) {
        if (w === m.ref || TD_TOWERS[w.k].aura || !tdAuraIn(k, m.x, m.y, range, w)) continue;
        ctx.beginPath();
        ctx.ellipse(w.x, w.y, 23, 17, 0, 0, 6.283);
        ctx.stroke();
      }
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
  tdDrawChm(); // krąg pod gęstą chmurą (24g)
  for (const pad of tdPads()) {
    if (tdChmPad(pad.x, pad.y) || tdTowerAt(pad.x, pad.y) || (m && m.x === pad.x && m.y === pad.y)) continue;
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
    if (s.k === "zar") {
      skyZar(s); // Piecyk (28zj)
      ctx.restore();
      continue;
    }
    if (TD_LOT_RYS[s.k]) {
      TD_LOT_RYS[s.k](s); // lampion (28zb), bańka (28zc), bomba (28zd)
      ctx.restore();
      continue;
    }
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
  stworyBok(1); // tłum na szerokości drogi (26b)
  tdDynamicRys(f);
  stworyBok(0);
}
function tdDynamicRys(f) {
  const L = TD.L;
  tdSkyDyn(); // wodospad, wiatr, ruchome ozdoby (28d)
  przZiemia(); // cień chmury i cienie ptaków (29g)
  miodRys(); // karta „Miodowa droga” (34e)
  tdGate(L.gate[0], L.gate[1]);
  tdBase(L.base[0], L.base[1]);
  krRamkaMapy(); // chmury Krainy Wiatru dookoła mapy, pod wieżami i stworami (31d)
  if (skyIsTop()) tpWlasne("nad", CALM ? 0 : T); // pioruny nad ramką (32d)
  if (L.fork) tdDrawFork(); // zwrotnica (24d)
  tdDrawRange();
  oblRysPod(); // krąg celowania myszki (34d)
  tdDrawMore(); // mgiełka ślimaka, nasionka, nitka iskierek (28l)
  tdRoutePreview(); // kropki trasy w przerwie (28g)
  for (const w of TD.towers) if (tdMaster(w)) pozPoswiata(w); // blask od 4. poziomu, pod cieniem i pierścieniem (28zl)
  for (const w of TD.towers) pozCien(w); // miękki cień pod liśćmi poziomu (28zl)
  for (const w of TD.towers) zyPierscien(w); // kolor żywiołu pod wieżą (28za)
  plamyRys(); // plamy lodów (28ze)
  wiryRys(); // wiry piasku (28zg)
  lawRys(); // śnieżki Lawiny (28zh)
  klebRys(); // kłębki Różanej na drodze (28zd)
  falaRys(); // fale Muszli (28zc)
  // wieże, stworzenia i myszka – od tyłu do przodu
  const all = [...TD.towers.map((w) => ({ y: w.y, draw: () => tdTowerMap(w) })), ...TD.enemies.map((e) => ({ y: e.y + 0.5, draw: () => tdEnemyMap(e) })), { y: L.mouse[1] + 0.2, draw: tdGuard }];
  if (TD.kupL) all.push({ y: kupMiejsce()[1] + 12, draw: kupMapa }); // wędrowny kupiec (38b)
  stworyTlok(); // w gromadzie jedna strzałka na żywioł (26b)
  all.sort((a, b) => a.y - b.y);
  for (const o of all) o.draw();
  uczWieze(); // wieże, które stwory już znają (36)
  kartGwiazda(); // karta „Gwiazda drużyny” (34e)
  kartMapaRys(); // karty przy bramie i bazie (34e)
  prMapa(); // znaczki premii, po fali obrażenia (37)
  weSenne(); // „z z z” przy sennych kręgach (30g)
  weWelna(); // lecące kłębki kota i znak dotknięcia nad oplątaną wieżą (30h)
  cewRys(); // łuki między cewkami (28zf)
  socPromien(); // promień Soczewki (28zb)
  tdDrawShots();
  smokRys(); // smoczek z jaja (28zb)
  steRys(); // sterowce (28zf)
  balRys(); // balony i nitki Kuli plazmowej (28zh)
  tdDrawMerge(); // tryb łączenia (24e)
  kupFarbaRys(); // którą wieżę pomalować (38c)
  kupBocRys(); // bocian ze stworem (38b)
  oblRysNad(); // spadający obłok (34d)
  tdSkyFront(); // welon gęstej chmury nad stworami (28d)
  skyCloudShadows(); // cienie płynących chmur (28g)
  zjGora(); // zjawisko mapy: smugi, płatki, puch, „z z z” (35)
  wiRysuj(); // strzałki przy celowaniu wiatrem (35b)
  przGora(); // klucz ptaków, chmurka przy brzegu (29g)
}
// ---------- interfejs ----------
// Przycisk w stylu okien gry: jasny, zaokrąglony, z miękkim cieniem. o: {primary, off, on, fs}
// Menu budowy wokół kręgu / wieży i panel z opisem nad dolnym paskiem
// Wieża, która dopiero dojdzie (24i): mała kłódka w jej miejscu
function uiKlodka(x, y) {
  ctx.fillStyle = "rgba(255,253,248,.72)";
  circ(x, y, 10);
  ctx.strokeStyle = ctx.fillStyle = "#8C7DB8";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(x, y - 1.6, 2.7, Math.PI, 0);
  ctx.stroke();
  rr(x - 4.2, y - 1.6, 8.4, 6.6, 1.8);
  ctx.fill();
}
// Plakietka „nowa” na wieży, która doszła po ostatniej fali
function uiNowa(x, y) {
  ctx.fillStyle = "#F7B84A";
  rr(x - 15, y - 26, 30, 12, 6);
  ctx.fill();
  tdDataText("nowa", x, y - 16.8, TDF(900, 9), "#5B3A12", "center");
}
function tdMenuDraw(f) {
  const m = TD.menu;
  if (!m) return;
  zyMenu(f, m); // kolory żywiołów pod przyciskami (28za)
  m.kind === "pad" && tdDiver(f, m); // wiewiórka-nurek pośrodku łuku z wieżami (26d)
  m.opts.forEach((o, i) => {
    o.ok = o.okf ? o.okf() : true;
    if (o.hidden) return;
    const x = f.mx + o.x * f.sc,
      y = f.my + o.y * f.sc,
      picked = i === m.pick,
      last = m.pick < 0 && i === m.def; // jej opis jest na karcie – złota obwódka
    if (o.zamk) return void (uiKlodka(x, y), TDui.push({ x: x - 21, y: y - 21, w: 42, h: 42, fn: null }));
    ctx.fillStyle = picked ? "#C9962F" : UI.drop;
    circ(x, y + 2.6, 20);
    ctx.fillStyle = picked ? "#FFD768" : o.ok ? UI.face : "#E4DEF2";
    circ(x, y, 20);
    if (last) {
      ctx.strokeStyle = "#F7B84A";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, 18.4, 0, 6.283);
      ctx.stroke();
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = o.ok ? 1 : 0.8; // za droga – lekko przygaszona, ale dobrze widoczna
    if (TD_TOWERS[o.id]) {
      ctx.scale(0.62, 0.62);
      tdTower({ k: o.id, x: 0, y: 14, lv: 0, anim: 0, cd: 1, stun: 0 });
    } else if (o.ico === "mix") uiMixIco();
    else if (o.ico === "mon")
      tdIco("coin", 0, -2, 1.25); // sprzedaż (✕ wszędzie indziej zamyka okienko)
    else if (ZNAKI[o.ico])
      (ogC(0, -1, 10.5, "#5B3FA0"), pozZnak(o.ico, 0, -1, 2, "#FFF6D2")); // droga 4. poziomu: ten sam znak co na koronie wieży (28zl)
    else {
      ctx.fillStyle = TDUI.text;
      ctx.font = TDF(800, 16);
      ctx.textAlign = "center";
      ctx.fillText(o.ico, 0, 6);
    }
    ctx.restore();
    ctx.globalAlpha = 1;
    if (m.kind === "pad" && TD_TOWERS[o.id]) (zyPrzycisk(o.id, x, y), odkNowa(o.id) && uiNowa(x, y));
    if (o.cost) {
      ctx.font = TDF(800, 10);
      // monety i diamenty w dwóch wierszach, żeby ceny sąsiednich przycisków na siebie nie wchodziły
      const cl = o.cost.split("¤+").map((s, i, l) => (i < l.length - 1 ? s + "¤" : s)),
        w = Math.max(30, ...cl.map((s) => uiTekst(s, 0, 0, 10) + 11));
      ctx.fillStyle = o.ok ? UI_KOL.violet[0] : "#B9ACD2"; // za droga – szara cena
      rr(x - w / 2, y + 13, w, 3 + 12 * cl.length, 7.5);
      ctx.fill();
      ctx.fillStyle = "#fff";
      cl.forEach((s, i) => uiTekst(s, x - uiTekst(s, 0, 0, 10) / 2, y + 20.4 + 12 * i, 10, 1));
    }
    TDui.push({ x: x - 21, y: y - 21, w: 42, h: 42, fn: () => tdPick(i) });
  });
  tdInfoPanel(m, m.opts[m.pick >= 0 ? m.pick : m.def] || null);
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
// Znaczniki stworów poza ekranem: najwyżej jeden na każdy bok widoku, z łączną liczbą stworów (różowy, gdy jest wśród nich boss).
// Stoi mniej więcej na wysokości grupy i przesuwa się płynnie (TD.mark).
function tdOffMarks(f) {
  if (TD.mode !== "wave") return void (TD.mark = null);
  // na szerokim ekranie strzałki z góry i z dołu stoją przy samej krawędzi, w przerwach między tabliczkami paska
  const sz = VW > 600,
    pas = sz && !TD.enemies.some((e) => TD_EN[e.t].boss && e.hp > 0), // u góry pośrodku bywa pasek bossa
    x0 = 20,
    x1 = VW - 20,
    y0 = pas ? 20 : 66,
    y1 = sz ? VH - 24 : VH - 68,
    cx = VW / 2,
    cy = VH / 2,
    G = [null, null, null, null], // prawo, dół, lewo, góra
    M = TD.mark || (TD.mark = []);
  for (const e of TD.enemies) {
    if (!(e.hp > 0) || e.x == null) continue;
    const sx = e.x * f.sc + f.mx,
      sy = (e.y - 8) * f.sc + f.my;
    if (sx > -6 && sx < VW + 6 && sy > 30 && sy < VH - 44) continue;
    const dx = sx - cx,
      dy = sy - cy,
      bok = Math.abs(dx) / (x1 - cx) > Math.abs(dy) / (y1 - cy),
      i = bok ? (dx > 0 ? 0 : 2) : dy > 0 ? 1 : 3,
      g = G[i] || (G[i] = { n: 0, s: 0, boss: 0 });
    g.n++;
    g.s += bok ? sy : sx;
    if (TD_EN[e.t].boss) g.boss = 1;
  }
  G.forEach((g, i) => {
    if (!g) return void (M[i] = undefined);
    const bok = i % 2 === 0,
      [lo, hi] = bok ? [92, VH - 92] : !sz ? [x0 + 40, x1 - 40] : i === 1 ? [180, VW - 250] : [270, VW - 125],
      c = Math.max(lo, Math.min(hi, g.s / g.n)),
      p = (M[i] = M[i] === undefined ? c : M[i] + (c - M[i]) * 0.08),
      x = i === 0 ? x1 : i === 2 ? x0 : p,
      y = i === 1 ? y1 : i === 3 ? y0 : p;
    ctx.save();
    ctx.translate(x, y);
    for (const [col, d] of [
      ["rgba(50,40,100,.25)", 2],
      ["#FFFFFF", 0],
      [g.boss ? "#D94F86" : TDUI.violet, 0],
    ]) {
      const r = col === "#FFFFFF" ? 14 : 12;
      ctx.fillStyle = col;
      ctx.save();
      ctx.translate(0, d);
      ctx.rotate((i * Math.PI) / 2);
      circ(0, 0, r);
      skyEnPoly(col, [r * 0.62, -r * 0.78, r + 6, 0, r * 0.62, r * 0.78]);
      ctx.restore();
    }
    ctx.fillStyle = "#fff";
    ctx.font = TDF(900, g.n > 99 ? 9 : 12);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(g.n, 0, 0.8);
    ctx.textBaseline = "alphabetic";
    ctx.restore();
  });
}
function drawTD() {
  TDui = [];
  const f = tdTf();
  if (!TD.L) return void (krRysuj(), tdMenuBtn(), krKarta(), tdPauseDraw(), tdRulesDraw(), tdDrzDraw());
  tdBG();
  tdStatic(f);
  ctx.save();
  ctx.translate(f.mx, f.my + oblWstrz());
  ctx.scale(f.sc, f.sc);
  tdDynamic(f);
  ctx.restore();
  tdBossShadow(); // cień nadlatującego bossa (29f)
  tdOffMarks(f);
  tdHurtFx(); // różowe brzegi przy utracie życia (28g)
  tdHUD();
  tdCoinFx(f); // monetki lecące do licznika (28g)
  tdBossRibbon();
  zyBaner(); // zapowiedź żywiołów fali (28za)
  tdMenuDraw(f);
  if (TD.mode === "win" || TD.mode === "lose") tdDrawEnd();
  kartDraw(); // wybór karty (34b)
  kartTwojeDraw();
  uczOknoDraw(); // „Stwory się uczą” (36)
  zyOknoDraw(); // „Żywioły” (28za)
  prOknoDraw(); // „Obrażenia wież” (37)
  kupOknoDraw(); // kram kupca (38c)
  tdPauseDraw(); // okienko Menu (29d)
  tdRulesDraw(); // Poradnik nad wszystkim (28i)
  tdDrzDraw(); // Ulepszenia (33d)
  tdAlbumDraw(); // nowy stwór albo nowe odcinki drogi (29e)
}
