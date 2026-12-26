// 26d_podwodna_panel.js — Little Bean Defense, część 4: mała karta z opisem obok kręgu (tdInfoPanel, miejsce: tdPanelPos):
// plakietka „Poziom 3 z 4” z kropkami, podpisane kafelki statystyk (tdChips, TD_CHIP), krótki opis (tdShort), porównanie przy ulepszaniu (stara → nowa wartość), złota ramka ⭐ z następną umiejętnością,
// plakietka pokonanych stworów przy tytule i rozwijanie pełnego opisu dotknięciem chmurki (m.more)
// Statystyki wieży k na poziomie lv jako ikonki: {id, i (ikonka), v (tekst)} – tdSkyChips w 24c
function tdChips(k, lv, sen, rk) {
  return tdSkyChips(k, lv, sen, rk);
}
// Tekst złotej ramki: premia 4. poziomu – przy ulepszaniu ta, którą się odblokuje, wcześniej obie drogi (24c)
const tdLv4Txt = (t) => (t.lv4b ? `${t.lv4} albo ${t.lv4b}` : t.lv4);
function tdNextSkill(k, lv, up, rk) {
  const t = TD_TOWERS[k];
  const n = Math.min(3, lv) + 1 + (rk || 0), // poziom 1–7
    moc = tdMocTxt(k, up ? n : n + 1, lv); // moce poziomów 2, 3 i 5–7 (24g)
  if (up && moc) return "Nowa moc! " + moc;
  if (!up && lv >= 3) return TD.inf && moc ? `Na ${n + 1}. poziomie: ${moc}` : "";
  if (!up && lv < 2 && moc) return `Na ${n + 1}. poziomie: ${moc}`;
  if (up && lv >= 3) return "Odblokujesz: " + (lv === 4 ? t.lv4b : t.lv4);
  return lv < 3 ? "Na 4. poziomie: " + tdLv4Txt(t) : "";
}
// Pełny opis wieży po rozwinięciu – akapity
function tdTowerFull(k, lv, sen, rk) {
  const t = TD_TOWERS[k],
    p = rk ? [] : [t.d, tdTowerStats(k, lv, sen, rk) + "."]; // poziomy 5–7: same moce (liczby są w kafelkach), inaczej karta nie mieści się na telefonie
  for (let i = 2; i <= Math.min(3, lv) + 1 + (rk || 0); i++) if (tdMocLv(k, i)) p.push(`✓ ${tdMocTxt(k, i, lv)}.`); // zdobyte moce (24g)
  const dalej = !rk && lv < 2 && tdMocTxt(k, lv + 2, lv); // następna moc
  if (dalej) p.push(`⭐ Na ${lv + 2}. poziomie: ${dalej}.`);
  p.push(lv >= 3 ? `✓ ${lv === 4 ? t.lv4b : t.lv4}.` : `⭐ Na 4. poziomie: ${tdLv4Txt(t)}.`);
  return p;
}
// Zdanie o sennym kręgu na karcie wieży k (bez k – karta pustego kręgu); Wiatraczek i altana nie strzelają, więc nic nie tracą
function tdSenTxt(k) {
  if (!k) return `Senny krąg: wieże strzelają tu o ${Math.round(100 * TD_SEN)}% wolniej.`;
  return k === "wia" || TD_TOWERS[k].aura ? "Senny krąg nie osłabia tej wieży." : `Senny krąg: strzela o ${Math.round(100 * TD_SEN)}% wolniej.`;
}
// Czaszka z liczbą pokonanych stworów na karcie wieży, s – skala; zwraca szerokość
function tdSkullTag(x, y, txt, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.font = TDF(800, 8);
  const bw = ctx.measureText(txt).width + 17;
  ctx.fillStyle = "rgba(40,30,90,.55)";
  rr(0, 0, bw, 11, 5.5);
  ctx.fill();
  ctx.fillStyle = "#FFF7EA";
  circ(6, 4.8, 3);
  ctx.fillRect(4.4, 6.4, 3.2, 2.4);
  ctx.fillStyle = "rgba(40,30,90,.9)";
  circ(4.9, 4.8, 0.85);
  circ(7.1, 4.8, 0.85);
  ctx.fillStyle = "#FFF7EA";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(txt, 11, 6);
  ctx.textBaseline = "alphabetic";
  ctx.restore();
  return bw * s;
}
// Kafelki na karcie wieży (układ z Fasolki, jak w Dokładnych danych – 29c): id z tdSkyChips → [podpis, tło]
const TD_CHIP = {
  dmg: ["obrażenia", "#FFE3EA"],
  rate: ["strzał co", "#DDF3F6"],
  rng: ["zasięg", "#E3F5E1"],
  multi: ["cele naraz", "#E4E6FA"],
  slow: ["szybkość", "#DDF3F6"],
  pla: ["obrażenia", "#FFE3EA"],
  last: ["po wyjściu", "#E4E6FA"],
  weak: ["obrażenia wież", "#FFE3EA"],
  haste: ["przerwa wież", "#DDF3F6"],
  reach: ["zasięg wież", "#E3F5E1"],
  amp: ["obrażenia wież", "#FFE3EA"],
  chain: ["trafia stworów", "#E4E6FA"],
  kb: ["cofa o", "#E4E6FA"],
  hslow: ["ciężkie", "#FFE9DC"],
  heavy: ["cofa ciężkie", "#FFE9DC"],
  area: ["krąg rażenia", "#E4E6FA"],
  stop: ["zatrzymuje na", "#FFE9DC"],
  near: ["cofa też obok", "#FFE9DC"],
  pierce: ["przebija pancerz", "#E4E6FA"],
  ogp: ["obrażeń od ognia", "#FFE9DC"],
  ogs: ["płonie przez", "#FFE9DC"],
  skok: ["podpala obok", "#FFE3EA"],
  naj: ["po rozgrzaniu", "#FFF1C2"],
  grz: ["rozgrzewa się", "#DDF3F6"],
  pry: ["boczne promienie", "#E4E6FA"],
  zap: ["zapas", "#FFF1C2"],
  rob: ["zapala naraz", "#E4E6FA"],
  cie: ["do smoczka", "#FFF1C2"],
  smd: ["smoczek bije", "#FFE3EA"],
};
for (const s of TD_STATY) TD_CHIP[s.k] = [s.l, s.c]; // woda i ziemia (24l)
// Sama wartość, bez słów, które są już w podpisie
const tdChipVal = (c) => (/^(heavy|near|pierce)$/.test(c.id) ? "tak" : c.v.replace(/^(wieże|przerwa|zasięg|krąg|ciężkie) | cele$/g, ""));
// Kafelek w×31; prev – ta sama statystyka przed ulepszeniem (null = nowa umiejętność, undefined = bez porównania)
function tdChipDraw(x, y, w, c, prev) {
  const [lbl, col] = TD_CHIP[c.id] || [c.id, "#EFE8FA"],
    v = tdChipVal(c);
  ctx.fillStyle = col;
  rr(x, y, w, 31, 8);
  ctx.fill();
  ctx.textAlign = "center";
  ctx.fillStyle = prev === undefined ? TDUI.title : "#23855A";
  ctx.fillText(tdFitLine(prev && v !== "cała mapa" ? tdChipVal(prev).replace(/( s|%)$/, "") + "→" + v : c.i + " " + v, w - 4, 11.5, 7.5, 900), x + w / 2, y + 14.5);
  ctx.fillStyle = TDUI.text;
  ctx.fillText(tdFitLine(lbl, w - 4, 8.5, 6.5, 700), x + w / 2, y + 25.5);
  ctx.textAlign = "left";
}
// Krótki opis wieży na kartę: połączone mają go w polu s (24e), pozostałe – w TD_TSHORT (28i)
const tdShort = (k) => TD_TOWERS[k].s || TD_TSHORT[k];
// Tekst w jednej linii: zmniejsza czcionkę od fs do min, a potem ucina wielokropkiem
function tdFitLine(text, maxW, fs, min, weight) {
  for (; fs > min; fs -= 0.5) {
    ctx.font = TDF(weight, fs);
    if (ctx.measureText(text).width <= maxW) return text;
  }
  ctx.font = TDF(weight, min);
  if (ctx.measureText(text).width <= maxW) return text;
  while (text.length > 1 && ctx.measureText(text + "…").width > maxW) text = text.slice(0, -1);
  return text.trimEnd() + "…";
}
// Miejsce na kartę w×h: obok menu (kręgu z przyciskami), po stronie z większą ilością wolnego miejsca – nigdy na wieżach do wyboru.
function tdPanelPos(m, w, h) {
  const top = 48,
    bot = VH - 50,
    clampY = (y) => (h > bot - top ? Math.max(4, Math.min(top, VH - 8 - h)) : Math.max(top, Math.min(bot - h, y))); // za wysoka na środek: sięga na dolny pasek
  if (m.kind === "swap") return [UI_BAR.en - 14, top + 2]; // wymiana ◆: pod licznikiem energii
  if (m.kolo) {
    // obok pierścieni, po stronie, gdzie jest więcej miejsca
    const q = tdTf(),
      sx = q.mx + m.kolo.x,
      R = m.kolo.R + 8,
      prawo = VW - 8 - sx - R >= sx - R - 8;
    return [Math.max(8, Math.min(VW - 8 - w, prawo ? sx + R : sx - R - w)), clampY(q.my + m.kolo.y - h / 2)];
  }
  const f = tdTf(),
    X = [f.mx + m.x * f.sc - 30, f.mx + m.x * f.sc + 30],
    Y = [f.my + m.y * f.sc - 50, f.my + m.y * f.sc + 16];
  for (const o of m.opts) {
    if (o.hidden) continue;
    const x = f.mx + o.x * f.sc,
      y = f.my + o.y * f.sc;
    X.push(x - 23, x + 23);
    Y.push(y - 21, y + 28);
  }
  const x0 = Math.min(...X) - 8,
    x1 = Math.max(...X) + 8,
    right = VW - 8 - x1 >= x0 - 8;
  return [Math.max(8, Math.min(VW - 8 - w, right ? x1 : x0 - w)), clampY((Math.min(...Y) + Math.max(...Y)) / 2 - h / 2)];
}
// Karta przesunięta palcem (99_start): KARTA – gdzie stoi i czyja jest. Zostaje w tym miejscu, dopóki jest otwarta;
// po zamknięciu albo przy innej wieży karta wraca na zwykłe miejsce. KARTA_P – palec, który ją ciągnie.
const KARTA = { id: "", x: 0, y: 0, t: 0, w: 0, h: 0 },
  KARTA_P = { id: null, moved: false };
const kartaId = (m) => m.kind + m.x + "," + m.y;
function kartaPos(m, w, h) {
  const id = kartaId(m);
  if (KARTA.id !== id || T - KARTA.t > 0.4) KARTA.id = "";
  const p = KARTA.id ? [KARTA.x, KARTA.y] : tdPanelPos(m, w, h),
    q = KARTA.id ? [Math.max(4, Math.min(VW - 4 - w, p[0])), Math.max(4, Math.min(VH - 8 - h, p[1]))] : p;
  Object.assign(KARTA, { t: T, w, h, px: q[0], py: q[1] });
  return q;
}
// Czy palec trafił w kartę (a nie w przycisk na niej)
function kartaHit(x, y) {
  if (!TD.menu) return null;
  const b = [...TDui].reverse().find((q) => x >= q.x && x <= q.x + q.w && y >= q.y && y <= q.y + q.h);
  return b && b.karta ? b : null;
}
function kartaStart(pid, x, y, b) {
  Object.assign(KARTA_P, { id: pid, sx: x, sy: y, dx: x - KARTA.px, dy: y - KARTA.py, moved: false, m: TD.menu, fn: b.fn });
}
function kartaRuch(x, y) {
  const P = KARTA_P;
  if (TD.menu !== P.m) return;
  if (!P.moved && Math.hypot(x - P.sx, y - P.sy) < 8) return;
  P.moved = true;
  Object.assign(KARTA, {
    id: kartaId(P.m),
    x: Math.max(4, Math.min(VW - 4 - KARTA.w, x - P.dx)),
    y: Math.max(4, Math.min(VH - 8 - KARTA.h, y - P.dy)),
  });
}
// Puszczenie bez przesunięcia to zwykłe dotknięcie: rozwija albo zwija opis
function kartaPusc(cancel) {
  const P = KARTA_P;
  P.id = null;
  if (!cancel && !P.moved && TD.menu === P.m) P.fn();
}
// Mała karta z opisem obok kręgu (23.12.2026, wcześniej pasek na całą szerokość zasłaniał mapę).
// info: {t, x} albo dla wieży {t, k, lv, up, kills}
function tdInfoPanel(m, opt) {
  const info = opt ? opt.info : m.info,
    tower = info.k !== undefined,
    act = opt && opt.act,
    kaf = (!tower && info.lacz && info.lacz.length && info.lacz) || null, // kafelki „Połącz”
    kafN = kaf ? (kaf.length > 4 ? 3 : 2) : 0, // ile w rzędzie
    w = kaf ? 22 + 104 * kafN - 4 : tower && m.more && VW > 740 ? (info.rk || info.lv > 0 ? 330 : 256) : 206,
    pad = 11,
    cw = w - 2 * pad;
  // --- układ treści (najpierw liczymy wysokość) ---
  const rows = [],
    wz = tower && m.kind === "tower" && !info.up && !act && TD.towers.includes(m.ref) ? m.ref : null, // stojąca wieża: liczby po premiach i obrażenia (37)
    wiecej = tower ? +(m.more || 0) : 0; // 0 – krótka karta: liczby, jedno zdanie, przyciski; 1 – pełny opis pod „i”; 2 – druga strona: premie i łączenie, gdy nie mieszczą się pod opisem
  let prem = wz ? prWiersze(wz, cw - 12, !wiecej) : [];
  // wąski ekran, pełny opis: bez ikonek (te same liczby są w tekście), żeby karta zmieściła się nad dolnym paskiem
  if (tower && !(wiecej === 1 && VW <= 740) && !(wiecej === 2 && m.dal)) {
    // po trzy kafelki w rzędzie; przy ulepszaniu tylko to, co się zmienia
    const old = info.up ? (info.rk ? tdChips(info.k, info.lv, m.sen, info.rk - 1) : tdChips(info.k, Math.min(2, info.lv - 1), m.sen)) : null,
      list = tdChips(info.k, info.lv, m.sen, info.rk)
        .filter((c) => c.id !== "leg")
        .map((c) => (wz ? prKafel(c, wz, m.sen) : [c, old ? old.find((o) => o.id === c.id) || null : undefined]))
        .filter(([c, prev]) => !prev || prev.v !== c.v);
    for (let i = 0; i < list.length; i += 3) rows.push(list.slice(i, i + 3));
  }
  const body = [];
  ctx.font = TDF(800, 10.5);
  if (tower && TD.inf && TD.ucz === info.k) body.push(...tdWrap(`Stwory ją znają: mroczne i nowe dostają o ${tdPct(uczTeraz())} mniej obrażeń.`, cw).map((l) => ({ l }))); // 36
  ctx.font = TDF(600, 10.5);
  if (tower && !m.more && !info.up) {
    const dwie = wz && m.opts.filter((o) => o.id === "up").length > 1; // 4. poziom: drogi wybiera się przy wieży, karta tego nie powtarza
    body.push(...tdWrap(dwie ? "Wybierz przy wieży jedną z dwóch dróg na 4. poziom." : tdShort(info.k), cw).map((l) => ({ l, op: 1 })));
  }
  if (!tower || wiecej === 1)
    (tower ? tdTowerFull(info.k, info.lv, m.sen, info.rk).filter((p) => !rows.length || p !== tdTowerStats(info.k, info.lv, m.sen, info.rk) + ".") : [info.x]).forEach((p, i) =>
      body.push(...tdWrap(p, cw).map((l, j) => ({ l, gap: i > 0 && j === 0 }))),
    );
  const kafS = kaf ? Math.min(m.kaf || 0, kaf.length - 1) : 0;
  if (kaf) tdWrap(`${TD_TOWERS[kaf[kafS].na].n}: ${kaf[kafS].s}`, cw).forEach((l, j) => body.push({ l, gap: j === 0, moc: 1 }));
  // stojąca wieża, nic nie wybrane: ulepszenie od razu na karcie; przy dwóch drogach 4. poziomu tylko przyciski przy wieży
  let ulep = wz ? m.opts.filter((o) => o.id === "up") : [];
  if (ulep.length > 1) ulep = [];
  const skill = tower && !m.more && info.up ? tdNextSkill(info.k, info.lv, info.up, info.rk) : "";
  ctx.font = TDF(700, 9.5);
  const senT = m.sen && (tower || !act) ? tdSenTxt(info.k) : "", // senny krąg (mapa 3): granatowy pasek „z z z”
    senL = senT ? tdWrap(senT, cw - 38) : [],
    senH = senT ? senL.length * 12 + 10 : 0;
  const skillL = skill ? tdWrap("⭐ " + skill, cw - 12) : [],
    bodyM = () => (body.length ? body.length * 13 + body.filter((b) => b.gap).length * 4 + 4 : 0),
    rolaO = tower && !info.up && (info.kills !== undefined || TD.inf), // rola wieży (24j): obok poziomu, a gdy tam ciasno – w osobnym rzędzie
    lvH = tower ? (rolaO ? 38 : 20) : 0, // rząd z poziomem
    zyP0 = tower && !info.up ? zyPasekTxt(info.k, m.kind === "tower" ? m.ref : null) : null; // „Na falę ognia: bije ×1,5” (28za)
  let bodyH = bodyM(),
    zyP = zyP0;
  let lacz = tower && wiecej && !info.up && !act && m.kind === "tower" ? tdMergeCzemu(m.ref) : null; // czemu nie da się połączyć (24e)
  const maxH = VH - 12 - (lacz ? 50 : 0);
  const h0M = () =>
    24 +
    lvH +
    (zyP ? 21 : 0) +
    rows.length * 34 +
    bodyH +
    (skill ? skillL.length * 12 + 10 : 0) +
    senH +
    prPasekH(prem) +
    (act || ulep.length ? 31 : 0) +
    (kaf ? KAF_H * Math.ceil(kaf.length / kafN) + 3 : 0) +
    7;
  // premie i łączenie nie mieszczą się pod pełnym opisem: idą na drugą stronę
  // (łączenie także wtedy, gdy nie zmieściłyby się obrazki z wynikami); m.dal zostaje, póki druga strona jest otwarta: nie powtarza kafelków z liczbami
  if (wiecej < 2) m.dal = wiecej === 1 && (((prem.length || lacz) && h0M() > maxH) || (lacz && lacz.l.length && h0M() + laczM(lacz.l.length) > VH - 24)) ? 1 : 0;
  if (m.dal && wiecej === 1) ((prem = []), (lacz = null));
  if (wiecej === 1 && h0M() > VH - 12) zyP = null; // najdłuższe opisy: pasek żywiołu jest na krótkiej karcie
  // karta wyższa niż ekran: najpierw znika opis (jest pod „i”), potem przycisk ulepszenia (jest przy kręgu)
  if (h0M() > maxH && !m.more) {
    body.splice(0, body.length, ...body.filter((b) => !b.op));
    bodyH = bodyM();
  }
  // druga strona: miejsce jest dla łączenia (Kryształowa ma siedem wyników), pasek żywiołu i ulepszenie są na pierwszej
  if (wiecej === 2 && m.dal) {
    zyP = null;
    if (lacz && h0M() + laczM(lacz.l.length) > VH - 24) ulep = [];
  }
  if (h0M() > maxH) ulep = [];
  const h0 = h0M(),
    laczO = !!lacz && lacz.l.length > 0 && h0 + laczM(lacz.l.length) <= VH - (lacz.l.length > 4 ? 24 : 60), // obrazki pasujących wież, gdy jest miejsce
    laczT = lacz && !laczO ? laczNazwy(lacz, cw - 38, h0 + 50 <= VH - 24 ? 2 : 1) : [], // bez obrazków: nazwy słowami
    laczH = lacz ? (laczO ? laczM(lacz.l.length) : 26 + 12 * laczT.length) : 0,
    h = h0 + laczH,
    [x, y] = kartaPos(m, w, h),
    x0 = x + pad,
    ty = y + 18;
  // --- karta ---
  uiSlab(x, y, w, h, 14, { rama: 1 });
  ctx.fillStyle = "#D3C6EE"; // uchwyt: kartę można przesunąć palcem
  rr(x + w / 2 - 13, y + 3.5, 26, 3, 1.5);
  ctx.fill();
  // dotknięcie karty rozwija / zwija opis wieży (przycisk akcji, dodany niżej, ma pierwszeństwo)
  TDui.push({
    x,
    y,
    w,
    h,
    karta: 1,
    fn: () => {
      if (!tower) return;
      m.more = m.more ? (m.dal && m.more < 2 ? 2 : 0) : 1;
      tdSfx("tap");
    },
  });
  // tytuł, plakietka pokonanych, znaczek rozwijania
  const hasKills = tower && info.kills !== undefined,
    killTxt = hasKills ? "" + info.kills : "";
  const zyT = tower ? zyW(info.k) : [], // znaczki żywiołu obok nazwy; połączona może mieć dwa
    title = tdFitLine(info.t, cw - (tower ? 22 : 0) - 18 * zyT.length, 13, 10, 800);
  ctx.textAlign = "left";
  ctx.fillStyle = TDUI.title;
  ctx.fillText(title, x0, ty);
  const zyX = x0 + ctx.measureText(title).width + 13;
  zyT.forEach((z, i) => zyZnak(z, zyX + 18 * i, ty - 4.5, 5));
  if (tower) {
    // poziom: fioletowa plakietka i kropki (złote – zdobyte), po prawej pokonane stwory
    const n = Math.min(3, info.lv) + 1 + (info.rk || 0),
      max = TD_TOWERS[info.k].lvMax + (TD.inf ? TD_RKM : 0), // po 20. fali 7 poziomów (33)
      dk = max > 4 ? 7.5 : rolaO || info.up ? 10 : 7, // obok roli kropki stoją ciaśniej
      txt = info.up ? `Poziom ${n - 1} → ${n}` : `Poziom ${n} z ${max}`;
    ctx.font = TDF(800, 10);
    const lw = ctx.measureText(txt).width + 14;
    ctx.fillStyle = TDUI.violet;
    rr(x0, y + 25, lw, 15, 7.5);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.fillText(txt, x0 + 7, y + 36);
    for (let i = 0; i < max; i++) {
      ctx.fillStyle = i < n ? "#F0B341" : "#DCD3EE";
      circ(x0 + lw + 10 + dk * i, y + 32.5, dk < 10 ? 2.8 : 3.4);
    }
    if (rolaO)
      prZnaki(wz, x0 + rolaPlak(info.k, x0, y + 43) + 5, y + 43); // „Bije”, a obok „Szybciej” i „Mocniej” (37)
    else if (!info.up) rolaPlak(info.k, x0 + cw - rolaPlak(info.k, 0, 0, 1), y + 25);
    if (hasKills) tdSkullTag(x0 + lw + (max > 4 ? 61 : 50), y + 25, killTxt, 1.3);
  }
  if (tower) {
    const ix = x0 + cw - 9,
      iy = ty - 4;
    ctx.fillStyle = m.more ? TDUI.violet : "rgba(143,115,214,.16)";
    circ(ix, iy, 9);
    ctx.fillStyle = m.more ? "#fff" : TDUI.violetD;
    ctx.font = TDF(900, 11);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(m.dal && m.more < 2 ? "›" : m.more ? "–" : "i", ix, iy + 0.5);
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";
  }
  // ikonki statystyk
  let cy = y + 25 + lvH;
  if (zyP) (zyPasek(zyP, x0, cy - 1, cw), (cy += 21));
  for (const row of rows) {
    const tw = (cw - 8) / 3;
    row.forEach(([c, prev], i) => tdChipDraw(x0 + i * (tw + 4), cy, tw, c, prev));
    cy += 34;
  }
  prPasek(prem, x0, cy, cw); // premie i obrażenia (37)
  cy += prPasekH(prem);
  // opis
  ctx.textAlign = "left";
  ctx.fillStyle = TDUI.sub;
  ctx.font = TDF(600, 10.5);
  if (kaf) (tdKafle(kaf, kafS, kafN, x0, cy + 2, (i) => ((m.kaf = i), tdSfx("tap"))), (cy += KAF_H * Math.ceil(kaf.length / kafN) + 3));
  ctx.textAlign = "left";
  ctx.fillStyle = TDUI.sub;
  ctx.font = TDF(600, 10.5);
  let ly = cy + 9;
  for (const b of body) {
    if (b.gap) ly += 4;
    if (b.moc) ((ctx.fillStyle = TDUI.title), (ctx.font = TDF(800, 10.5)));
    ctx.fillText(b.l, x0, ly);
    ly += 13;
  }
  cy += bodyH;
  // senny krąg: granatowy pasek z małym „z z z” (30g)
  if (senT) {
    ctx.fillStyle = "#5A5BB0";
    rr(x0, cy + 2, cw, senL.length * 12 + 5, 7);
    ctx.fill();
    weZzz(x0 + 7, cy + senH / 2 + 4, 0, 0.72);
    ctx.fillStyle = "#FFF6E8";
    ctx.font = TDF(700, 9.5);
    ctx.textAlign = "left";
    senL.forEach((l, i) => ctx.fillText(l, x0 + 32, cy + 13 + 12 * i));
    cy += senH;
  }
  if (lacz) (tdLaczPasek(lacz, laczO, laczT, x0, cy + 2, cw, laczH - 5), (cy += laczH));
  // następna umiejętność – złota ramka
  if (skill) {
    ctx.fillStyle = "#FFE79A";
    rr(x0, cy + 2, cw, skillL.length * 12 + 5, 7);
    ctx.fill();
    ctx.fillStyle = "#7A5410";
    ctx.font = TDF(700, 9.5);
    ctx.textAlign = "left";
    skillL.forEach((l, i) => ctx.fillText(l, x0 + 6, cy + 13 + 12 * i));
  }
  if (act) {
    ctx.font = TDF(800, 12);
    const fs = 12; // za długi napis zmniejsza sam przycisk (26f)
    tdBtn(x0, y + h - 34, cw, 25, opt.btn, () => ((m.pick = m.opts.indexOf(opt)), tdDoPick()), opt.ok ? { primary: 1, fs } : { off: 1, fs });
  }
  for (const o of ulep) tdBtn(x0, y + h - 34, cw, 25, o.btn, () => ((m.pick = m.opts.indexOf(o)), tdDoPick()), o.ok ? { primary: 1, fs: 12 } : { off: 1, fs: 12 });
}
// Kafelki „Połącz”: z czym → co powstanie; wybrany (s) ma złotą obwódkę, a jego liczby są pod spodem. n – ile w rzędzie
const KAF_H = 54;
function tdKafle(l, s, n, x, y, fn) {
  l.forEach((q, i) => {
    const kx = x + 104 * (i % n),
      ky = y + KAF_H * Math.floor(i / n);
    ctx.fillStyle = i === s ? "#FFF1C2" : "#EFE7FB";
    rr(kx, ky, 100, KAF_H - 5, 9);
    ctx.fill();
    if (i === s) {
      ctx.strokeStyle = "#F0B341";
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
    for (const [k, px] of [
      [q.z, 26],
      [q.na, 74],
    ]) {
      ctx.save();
      ctx.translate(kx + px, ky + 19);
      ctx.scale(0.4, 0.4);
      tdTower({ k, x: 0, y: 14, lv: 0, anim: 0, cd: 1, stun: 0 });
      ctx.restore();
    }
    uiIco("play", kx + 50, ky + 17, 0.55, TDUI.violet);
    tdDataText(TD_TOWERS[q.na].n, kx + 50, ky + 43, TDF(800, 10), TDUI.title, "center", 94);
    TDui.push({ x: kx, y: ky, w: 100, h: KAF_H - 5, fn: () => fn(i) });
  });
}

// Pasek „czemu nie da się połączyć” na karcie wieży: ikonka łączenia, powód, rada i obrazki pasujących wież (obr)
// Jeden wiersz na wynik: obrazek i nazwa pasującej wieży, pod nią „→ co powstanie · poziom” i obrazek wyniku (uwaga testera, 26.12.2026: szukał, co z czym połączyć).
// Odrzucone: kafelki po cztery w rzędzie i dwie kolumny bez wyniku (nazwy ściśnięte, a wynik trzeba było zgadywać)
const LACZ_H = 26,
  laczM = (n) => 38 + LACZ_H * n;
// „Pasuje: …” w najwyżej ile wierszach: tyle nazw, ile się zmieści; bez pasujących wież sama rada
function laczNazwy(c, w, ile) {
  if (!c.l.length) return [c.co];
  ctx.font = TDF(700, 9.5);
  let L;
  for (let n = c.l.length; n; n--) {
    L = tdWrap(
      "Pasuje: " +
        c.l
          .slice(0, n)
          .map((q) => `${q[3]} → ${TD_TOWERS[q[4]].n}`)
          .join(", ") +
        (c.l.length > n ? " i inne" : ""),
      w,
    );
    if (L.length <= ile) return L;
  }
  return [L.join(" ")];
}
function tdLaczPasek(c, obr, txt, x, y, w, h) {
  ctx.fillStyle = "#EFE7FB";
  rr(x, y, w, h, 9);
  ctx.fill();
  ctx.fillStyle = TDUI.violet;
  circ(x + 16, y + 16.5, 11);
  ctx.save();
  ctx.translate(x + 16, y + 16.5);
  ctx.scale(0.62, 0.62);
  uiMixIco();
  ctx.restore();
  tdDataText(c.t, x + 32, y + 14, TDF(900, 11), TDUI.title, "left", w - 38);
  (obr ? [c.co] : txt).forEach((l, i) => tdDataText(l, x + 32, y + 26.5 + 12 * i, TDF(700, 9.5), TDUI.text, "left", w - 38));
  if (!obr) return;
  c.l.forEach(([k, s, stan, nazwa, m], i) => {
    const kx = x + 5,
      kw = w - 10,
      ky = y + 33 + LACZ_H * i,
      ico = (q, px) => {
        ctx.save();
        ctx.translate(px, ky + 12.5);
        ctx.scale(0.31, 0.31);
        tdTower({ k: q, x: 0, y: 14, lv: 0, anim: 0, cd: 1, stun: 0 });
        ctx.restore();
      };
    ctx.fillStyle = "#FFFDF8";
    rr(kx, ky, kw, LACZ_H - 3, 7);
    ctx.fill();
    ico(k, kx + 12);
    ico(m, kx + kw - 12);
    tdDataText(nazwa, kx + 24, ky + 10, TDF(700, 9), TDUI.text, "left", kw - 48);
    const wyn = "→ " + TD_TOWERS[m].n;
    tdDataText(wyn, kx + 24, ky + 20, TDF(900, 9.5), TDUI.title, "left", kw - 48);
    if (s) {
      const ww = ctx.measureText(wyn).width;
      tdDataText("· " + s, kx + 28 + ww, ky + 20, TDF(800, 8.5), stan ? TDUI.sub : "#C2476B", "left", kw - 52 - ww);
    }
  });
}

// Wiewiórka-nurek w szklanym hełmie: wyskakuje pośrodku łuku z wieżami, gdy budujesz na pustym kręgu.
// Tylko ozdoba – nie zmienia gry. Na powitanie uśmiecha się, potem patrzy na wybraną wieżę.
function tdDiver(f, m) {
  if (m.t0 === undefined) m.t0 = T;
  const a = Math.min(1, (T - m.t0) / 0.25),
    pop = 1 - Math.pow(1 - a, 3),
    o = m.pick >= 0 ? m.opts[m.pick] : null,
    flip = !!o && o.x > (m.kolo ? m.kolo.x : m.x),
    s = 0.78 * f.sc * pop;
  if (s <= 0) return;
  ctx.save();
  ctx.translate(f.mx + (m.kolo ? m.kolo.x : m.x) * f.sc, f.my + (m.kolo ? m.kolo.y + 14 : m.y + 4) * f.sc);
  ctx.scale(flip ? -s : s, s);
  sqNew(0, 0, 1, { happy: T - m.t0 < 0.7 });
  if (TD.L && TD.L.look === "sky") return void ctx.restore(); // na niebie sama myszka – bez hełmu nurka i bąbelków
  const hx = -6,
    hy = -27;
  // szklana kula hełmu
  ctx.fillStyle = "rgba(205,242,255,.3)";
  circ(hx, hy, 16.5);
  ctx.strokeStyle = "rgba(255,255,255,.75)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(hx, hy, 16.5, 0, 6.283);
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,.85)";
  ell(hx - 7, hy - 8, 4.6, 2.2, -0.6);
  circ(hx + 8, hy + 5, 1.3);
  // mosiężny kołnierz z nitami
  ctx.fillStyle = "#B9832E";
  rr(hx - 11, hy + 13.5, 22, 5, 2.5);
  ctx.fill();
  ctx.fillStyle = "#E0AE4A";
  rr(hx - 11, hy + 12.5, 22, 3.5, 1.8);
  ctx.fill();
  ctx.fillStyle = "#FFE08A";
  for (const k of [-7, 0, 7]) circ(hx + k, hy + 14.5, 0.9);
  // bąbelki z hełmu
  for (let k = 0; k < 3; k++) {
    const u = (0.6 * T + k / 3) % 1;
    ctx.fillStyle = `rgba(255,255,255,${0.65 * (1 - u)})`;
    circ(hx + 4 + 3 * Math.sin(8 * u + k), hy - 18 - 22 * u, 1.2 + 1.4 * u);
  }
  ctx.restore();
}
