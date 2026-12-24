// 26d_podwodna_panel.js — Little Bean Defense, część 4: mała karta z opisem obok kręgu (tdInfoPanel, miejsce: tdPanelPos):
// ikonki statystyk wieży (tdChips), porównanie przy ulepszaniu (stara → nowa wartość), złota ramka ⭐ z następną umiejętnością,
// plakietka pokonanych stworów przy tytule i rozwijanie pełnego opisu dotknięciem chmurki (m.more)
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
const tdNum = (x) => String(+(+x).toFixed(2)).replace(".", ",");
// Statystyki wieży k na poziomie lv jako ikonki: {id, i (ikonka), v (tekst)} – tdSkyChips w 24c
function tdChips(k, lv, sen) {
  return tdSkyChips(k, lv, sen);
}
// Tekst złotej ramki: premia 4. poziomu – przy ulepszaniu ta, którą się odblokuje, wcześniej obie drogi (24c)
const tdLv4Txt = (t) => (t.lv4b ? `${t.lv4} albo ${t.lv4b}` : t.lv4);
function tdNextSkill(k, lv, up) {
  const t = TD_TOWERS[k];
  if (up && lv >= 3) return "Odblokujesz: " + (lv === 4 ? t.lv4b : t.lv4);
  return lv < 3 ? "Na 4. poziomie: " + tdLv4Txt(t) : "";
}
// Pełny opis wieży po rozwinięciu – akapity
function tdTowerFull(k, lv, sen) {
  const t = TD_TOWERS[k],
    p = [t.d, tdTowerStats(k, lv, sen) + "."];
  p.push(lv >= 3 ? `✓ ${lv === 4 ? t.lv4b : t.lv4}.` : `⭐ Na 4. poziomie: ${tdLv4Txt(t)}.`);
  return p;
}
// Zdanie o sennym kręgu na karcie wieży k (bez k – karta pustego kręgu); Wiatraczek i altana nie strzelają, więc nic nie tracą
function tdSenTxt(k) {
  if (!k) return `Senny krąg: wieże strzelają tu o ${Math.round(100 * TD_SEN)}% wolniej.`;
  return k === "wia" || TD_TOWERS[k].aura ? "Senny krąg nie osłabia tej wieży." : `Senny krąg: strzela o ${Math.round(100 * TD_SEN)}% wolniej.`;
}
// Czaszka z liczbą (jak plakietka pod wieżą), s – skala; zwraca szerokość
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
// Jedna ikonka; prev – ta sama statystyka przed ulepszeniem (null = nowa umiejętność, undefined = bez porównania)
function tdChipW(c, prev) {
  ctx.font = TDF(800, 9.5);
  let w = 19 + ctx.measureText(c.v).width;
  if (prev && prev.v !== c.v) w += ctx.measureText(prev.v + "→").width;
  return w;
}
function tdChipDraw(x, y, c, prev) {
  const w = tdChipW(c, prev),
    isNew = prev === null,
    changed = isNew || (prev && prev.v !== c.v);
  ctx.fillStyle = isNew ? "rgba(70,190,120,.18)" : "rgba(143,115,214,.13)";
  rr(x, y, w, 16, 8);
  ctx.fill();
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.font = TDF(800, 9);
  ctx.fillStyle = TDUI.text;
  ctx.fillText(c.i, x + 4, y + 8.5);
  ctx.font = TDF(800, 9.5);
  let tx = x + 16;
  if (prev && prev.v !== c.v) {
    ctx.fillStyle = TDUI.sub;
    const a = prev.v + "→";
    ctx.fillText(a, tx, y + 8.5);
    tx += ctx.measureText(a).width;
  }
  ctx.fillStyle = changed ? "#2E9F6B" : TDUI.text;
  ctx.fillText(c.v, tx, y + 8.5);
  ctx.textBaseline = "alphabetic";
  return w;
}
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
    clampY = (y) => Math.max(top, Math.min(bot - h, y));
  if (m.kind === "swap") return [UI_BAR.en - 14, top + 2]; // wymiana ◆: pod licznikiem energii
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
// Mała karta z opisem obok kręgu (23.12.2026, wcześniej pasek na całą szerokość zasłaniał mapę).
// info: {t, x} albo dla wieży {t, k, lv, up, kills}
function tdInfoPanel(m, opt) {
  const info = opt ? opt.info : m.info,
    tower = info.k !== undefined,
    act = opt && opt.act,
    hint = !tower && !act, // sama podpowiedź – węższa
    w = tower && m.more && VW > 740 ? 256 : hint ? 164 : 206,
    pad = 11,
    cw = w - 2 * pad;
  // --- układ treści (najpierw liczymy wysokość) ---
  const rows = [];
  // wąski ekran, pełny opis: bez ikonek (te same liczby są w tekście), żeby karta zmieściła się nad dolnym paskiem
  if (tower && !(m.more && VW <= 740)) {
    const old = info.up ? tdChips(info.k, Math.min(2, info.lv - 1), m.sen) : null;
    let row = [],
      rw = 0;
    for (const c of tdChips(info.k, info.lv, m.sen)) {
      const prev = old ? old.find((o) => o.id === c.id) || null : undefined,
        cwid = tdChipW(c, prev);
      if (prev && prev.v === c.v) continue; // przy ulepszaniu tylko to, co się zmienia
      if (row.length && rw + cwid > cw) {
        rows.push(row);
        row = [];
        rw = 0;
      }
      row.push([c, prev]);
      rw += cwid + 4;
    }
    if (row.length) rows.push(row);
  }
  const body = [];
  ctx.font = TDF(600, 10.5);
  if (!tower || m.more) (tower ? tdTowerFull(info.k, info.lv, m.sen) : [info.x]).forEach((p, i) => body.push(...tdWrap(p, cw).map((l, j) => ({ l, gap: i > 0 && j === 0 }))));
  const skill = tower && !m.more ? tdNextSkill(info.k, info.lv, info.up) : "";
  ctx.font = TDF(700, 9.5);
  const senT = m.sen && (tower || !act) ? tdSenTxt(info.k) : "", // senny krąg (mapa 3): granatowy pasek „z z z”
    senL = senT ? tdWrap(senT, cw - 38) : [],
    senH = senT ? senL.length * 12 + 10 : 0;
  const skillL = skill ? tdWrap("⭐ " + skill, cw - 12) : [],
    bodyH = body.length ? body.length * 13 + body.filter((b) => b.gap).length * 4 + 4 : 0,
    h = 24 + rows.length * 19 + bodyH + (skill ? skillL.length * 12 + 10 : 0) + senH + (act ? 36 : 0) + 7,
    [x, y] = tdPanelPos(m, w, h),
    x0 = x + pad,
    ty = y + 18;
  // --- karta ---
  uiSlab(x, y, w, h, 14);
  // dotknięcie karty rozwija / zwija opis wieży (przycisk akcji, dodany niżej, ma pierwszeństwo)
  TDui.push({
    x,
    y,
    w,
    h,
    fn: () => {
      if (!tower) return;
      m.more = !m.more;
      tdSfx("tap");
    },
  });
  // tytuł, plakietka pokonanych, znaczek rozwijania
  const hasKills = tower && info.kills !== undefined,
    killTxt = hasKills ? "" + info.kills : "";
  ctx.font = TDF(800, 8);
  const kw = hasKills ? (ctx.measureText(killTxt).width + 17) * 1.3 + 8 : 0;
  const title = tdFitLine(info.t, cw - kw - (tower ? 22 : 0), 13, 10, 800);
  ctx.textAlign = "left";
  ctx.fillStyle = TDUI.title;
  ctx.fillText(title, x0, ty);
  const tw = ctx.measureText(title).width;
  if (hasKills) tdSkullTag(x0 + tw + 8, ty - 11.5, killTxt, 1.3);
  if (tower) {
    const ix = x0 + cw - 9,
      iy = ty - 4;
    ctx.fillStyle = m.more ? TDUI.violet : "rgba(143,115,214,.16)";
    circ(ix, iy, 9);
    ctx.fillStyle = m.more ? "#fff" : TDUI.violetD;
    ctx.font = TDF(900, 11);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(m.more ? "–" : "i", ix, iy + 0.5);
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";
  }
  // ikonki statystyk
  let cy = y + 25;
  for (const row of rows) {
    let cx = x0;
    for (const [c, prev] of row) cx += tdChipDraw(cx, cy, c, prev) + 4;
    cy += 19;
  }
  // opis
  ctx.textAlign = "left";
  ctx.fillStyle = TDUI.sub;
  ctx.font = TDF(600, 10.5);
  let ly = cy + 9;
  for (const b of body) {
    if (b.gap) ly += 4;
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
  // następna umiejętność – złota ramka
  if (skill) {
    ctx.fillStyle = "#FFE79A";
    rr(x0, cy + 2, cw, skillL.length * 12 + 5, 7);
    ctx.fill();
    ctx.fillStyle = "#7A5410";
    ctx.font = TDF(700, 9.5);
    skillL.forEach((l, i) => ctx.fillText(l, x0 + 6, cy + 13 + 12 * i));
  }
  if (act) {
    ctx.font = TDF(800, 12);
    const fs = ctx.measureText(opt.btn).width > cw - 14 ? 10.5 : 12;
    tdBtn(x0, y + h - 39, cw, 30, opt.btn, tdDoPick, opt.ok ? { primary: 1, fs } : { off: 1, fs });
  }
}

// Wiewiórka-nurek w szklanym hełmie: wyskakuje pośrodku łuku z wieżami, gdy budujesz na pustym kręgu.
// Tylko ozdoba – nie zmienia gry. Na powitanie uśmiecha się, potem patrzy na wybraną wieżę.
function tdDiver(f, m) {
  if (m.t0 === undefined) m.t0 = T;
  const a = Math.min(1, (T - m.t0) / 0.25),
    pop = 1 - Math.pow(1 - a, 3),
    o = m.pick >= 0 ? m.opts[m.pick] : null,
    flip = !!o && o.x > m.x,
    s = 0.78 * f.sc * pop;
  if (s <= 0) return;
  ctx.save();
  ctx.translate(f.mx + m.x * f.sc, f.my + (m.y + 4) * f.sc);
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
