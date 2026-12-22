// 26d_podwodna_panel.js — Podwodna twierdza, część 4: chmurka z opisem nad dolnym paskiem (tdInfoPanel):
// ikonki statystyk wieży (tdChips), porównanie przy ulepszaniu (stara → nowa wartość), wstążka ⭐ z następną umiejętnością,
// plakietka pokonanych stworów przy tytule, kolor tytułu wieży (TD_TCOL) i rozwijanie pełnego opisu dotknięciem chmurki (m.more)
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
const TD_TCOL = {
  kr: "#2A93A6",
  ko: "#D2507F",
  ba: "#3E86CF",
  st: "#5E4FA0",
  fa: "#B8821A",
  dia: "#2E8FB8",
  uk: "#B9478C",
  wir: "#2A8C9E",
  lm: "#C27A12",
  lod: "#3D84C4",
  jez: "#7A5CC8",
  grad: "#2A9A8C",
  gab: "#B08A12",
  wul: "#C8502A",
  gej: "#2F86C6",
  rg: "#D8643A",
  kc: "#9C3E8E",
  kg: "#3D84C4",
  rf: "#D2507F",
  pn: "#4A8FC8",
  sg: "#B8821A",
  sy: "#B0509E",
  sk: "#A87812",
};
const tdNum = (x) => String(+(+x).toFixed(2)).replace(".", ",");
// Statystyki wieży k na poziomie lv jako ikonki: {id, i (ikonka), v (tekst)}
function tdChips(k, lv) {
  const t = TD_TOWERS[k],
    v = (key) => (t[key] ? t[key][lv] : 0),
    out = [],
    add = (id, i, txt) => out.push({ id, i, v: String(txt) }),
    pc = (f) => Math.round(100 - 100 * f);
  if (t.sky) return tdSkyChips(k, lv); // wieże Podniebnego Królestwa (24c)
  if (t.farm) {
    add("gen", "◆", "1 co " + tdNum(v("gen")) + " s");
    add("cap", "🌊", "max " + (lv >= TD_LVM - 1 ? TD_FARM_CAP_M : TD_FARM_CAP) + "◆/falę");
    add("pool", "🦪", "razem " + tdFarmPool() + "◆");
    if (lv >= TD_LVMAX - 1) add("leg", "👑", "+" + Math.round(100 * TD_LEG_D) + "% obok");
    return out;
  }
  if (t.aura) {
    // Muszla syreny: zasięg aury i to, co dostają wieże obok
    add("rng", "◎", v("rng"));
    add("haste", "⏱", "−" + Math.round(100 * v("haste")) + "% czasu");
    if (v("srng")) add("srng", "↔", "+" + Math.round(100 * v("srng")) + "%");
    if (v("amp")) add("amp", "⚔", "+" + Math.round(100 * v("amp")) + "%");
    if (lv >= TD_LVM - 1) add("pierce", "🛡", "przebijają");
    if (lv >= TD_LVMAX - 1) add("leg", "👑", "+" + Math.round(100 * TD_LEG_D) + "% obok");
    return out;
  }
  if (t.bank) {
    // Zatopiony skarbiec: wypłata po fali, złoty pył, odsetki
    add("pay", "🪙", "+" + v("pay") + "/falę");
    if (v("dust")) add("dust", "✨", "+" + v("dust") + "/stwór");
    if (v("dust")) add("rng", "◎", v("rng"));
    if (v("int")) add("int", "%", tdNum(100 * v("int")) + "% ≤" + v("imax"));
    if (lv >= TD_LVMAX - 1) add("leg", "👑", "+" + Math.round(100 * TD_LEG_D) + "% obok");
    return out;
  }
  if (k !== "ba") add("dmg", "⚔", v("dmg"));
  add("rate", "⏱", tdNum(v("rate")) + " s");
  add("rng", "◎", v("rng") >= TD_ALL ? "cała mapa" : v("rng"));
  if (v("multi") > 1) add("multi", "🎯", "×" + v("multi"));
  if (v("foc")) add("foc", "🔥", "+" + Math.round(100 * v("foc")) + "% ≤" + Math.round(100 * v("fmax")) + "%");
  if (v("chain")) add("chain", "⚡", "×" + v("chain"));
  if (v("spl")) add("spl", "💥", v("spl"));
  if (v("blast")) add("blast", "💥", v("blast"));
  if (v("bspl")) add("bspl", "💥", v("bspl"));
  if (v("poi")) add("poi", "☠", v("poi") + "/s");
  if (v("slow")) add("slow", "🐌", "−" + pc(v("slow")) + "%");
  if (v("kslow")) add("kslow", "🐌", "−" + pc(v("kslow")) + "%");
  if (v("sd")) add("sd", "⌛", tdNum(v("sd")) + " s");
  if (v("kb")) add("kb", "↩", v("kb"));
  if (v("frz")) add("frz", "❄", tdNum(v("frz")) + " s");
  if (v("weak")) add("weak", "💢", "+" + Math.round(100 * v("weak")) + "%");
  if (v("pierce") || k === "dia") add("pierce", "🛡", "przebija");
  if (v("crit")) add("crit", "✖2", "co " + v("crit") + ".");
  if (v("shred")) add("shred", "🦀", "−" + v("shred") + " pancerza");
  if (lv >= TD_LVMAX - 1) add("leg", "👑", "legenda");
  return out;
}
// Tekst wstążki: następna umiejętność (przy ulepszaniu – ta, którą się odblokuje)
// Progi umiejętności: [indeks poziomu, pole z opisem, numer poziomu]
const TD_SKILLS = [
  [2, "lv3", 3],
  [3, "lv4", 4], // wieże Podniebnego Królestwa: premia mistrza (pole lv4 w 24c)
  [4, "lv5", 5],
  [7, "lv8", 8],
  [14, "lv15", 15],
];
function tdNextSkill(k, lv, up) {
  const t = TD_TOWERS[k];
  for (const [i, key] of TD_SKILLS) if (up && lv === i && t[key]) return "Odblokujesz: " + t[key];
  for (const [i, key, n] of TD_SKILLS) if (t[key] && lv < i) return `Na ${n}. poziomie: ` + t[key];
  return "";
}
// Pełny opis wieży po rozwinięciu – akapity
function tdTowerFull(k, lv) {
  const t = TD_TOWERS[k],
    p = [t.d, tdTowerStats(k, lv) + "."];
  for (const [i, key, n] of TD_SKILLS) if (t[key]) p.push((lv >= i ? "✓ " : "⭐ ") + `Na ${n}. poziomie: ` + t[key] + ".");
  return p;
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
// Chmurka z opisem nad dolnym paskiem. info: {t, x} albo dla wieży {t, k, lv, up, kills}
function tdInfoPanel(m, opt) {
  const info = opt ? opt.info : m.info,
    tower = info.k !== undefined,
    act = opt && opt.act,
    btnW = 108,
    x = 8,
    w = VW - 16,
    x0 = 20,
    cw = w - 24 - (act ? btnW + 14 : 0),
    bottom = VH - 48 - 8;
  // --- układ treści (najpierw liczymy wysokość) ---
  let chips = [],
    rows = [],
    body = [],
    expandable = tower;
  if (tower) {
    chips = tdChips(info.k, info.lv);
    const old = info.up ? tdChips(info.k, info.lv - 1) : null;
    let row = [],
      rw = 0;
    for (const c of chips) {
      const prev = old ? old.find((o) => o.id === c.id) || null : undefined,
        cwid = tdChipW(c, prev);
      if (prev && prev.v === c.v) continue; // przy ulepszaniu tylko to, co się zmienia
      if (row.length && rw + cwid > cw) {
        rows.push(row);
        row = [];
        rw = 0;
      }
      row.push([c, prev, cwid]);
      rw += cwid + 4;
    }
    if (row.length) rows.push(row);
  }
  if (m.more) {
    ctx.font = TDF(600, 11);
    const paras = tower ? tdTowerFull(info.k, info.lv) : [info.x];
    paras.forEach((p, i) => body.push(...tdWrap(p, cw).map((l, j) => ({ l, gap: i > 0 && j === 0 }))));
  } else if (!tower) {
    ctx.font = TDF(600, 11);
    if (tdWrap(info.x, cw).length > 3) expandable = 1;
  }
  let h;
  const skill = tower ? tdNextSkill(info.k, info.lv, info.up) : "",
    tOff = skill && !m.more ? 20 : 18;
  if (tower) h = tOff + 6 + rows.length * 19 + (m.more ? body.length * 13.5 + body.filter((b) => b.gap).length * 4 + 10 : 3);
  else h = m.more ? 34 + body.length * 13 + 6 : 72;
  h = Math.max(tower ? 52 : 72, h);
  const y = bottom - h;
  // --- chmurka ---
  ctx.fillStyle = TDUI.shadow;
  rr(x, y + 3, w, h, 16);
  ctx.fill();
  ctx.fillStyle = TDUI.card;
  rr(x, y, w, h, 16);
  ctx.fill();
  // wstążka ⭐ z następną umiejętnością – na górnej krawędzi chmurki
  if (skill && !m.more) {
    const txt = tdFitLine("⭐ " + skill, w - 40, 9.5, 8, 800),
      rw = ctx.measureText(txt).width + 18,
      ry = y - 10;
    ctx.fillStyle = "#F0B341";
    rr(x + 10, ry + 1.5, rw, 15, 7.5);
    ctx.fill();
    ctx.fillStyle = "#FFE79A";
    rr(x + 10, ry, rw, 15, 7.5);
    ctx.fill();
    ctx.fillStyle = "#7A5410";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(txt, x + 19, ry + 8);
    ctx.textBaseline = "alphabetic";
  }
  // tytuł (w kolorze wieży), plakietka pokonanych, znaczek rozwijania
  const ty = y + tOff,
    hasKills = tower && info.kills !== undefined,
    killTxt = hasKills ? "" + info.kills : "",
    infoR = expandable ? 22 : 0;
  ctx.font = TDF(800, 8);
  const kw = hasKills ? (ctx.measureText(killTxt).width + 17) * 1.3 + 8 : 0;
  const title = tdFitLine(info.t, cw - kw - infoR, 13, 10.5, 800);
  ctx.textAlign = "left";
  ctx.fillStyle = tower ? TD_TCOL[info.k] || TDUI.title : TDUI.title;
  ctx.fillText(title, x0, ty);
  const tw = ctx.measureText(title).width;
  if (hasKills) tdSkullTag(x0 + tw + 8, ty - 11.5, killTxt, 1.3);
  if (expandable) {
    const ix = x0 + cw - 9,
      iy = ty - 5;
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
  let cy = ty + 6;
  for (const row of rows) {
    let cx = x0;
    for (const [c, prev] of row) cx += tdChipDraw(cx, cy, c, prev) + 5;
    cy += 19;
  }
  // opis
  ctx.textAlign = "left";
  ctx.fillStyle = TDUI.sub;
  if (m.more) {
    ctx.font = TDF(600, 11);
    let ly = (tower ? cy : ty) + 12;
    for (const b of body) {
      if (b.gap) ly += 4;
      ctx.fillText(b.l, x0, ly);
      ly += tower ? 13.5 : 13;
    }
  } else if (!tower) {
    // zwykły tekst: mniejsza czcionka, aż zmieści się w 3 liniach
    let fs = 11,
      lines;
    for (;;) {
      ctx.font = TDF(600, fs);
      lines = tdWrap(info.x, cw);
      if (lines.length <= 3 || fs <= 9) break;
      fs -= 0.5;
    }
    if (lines.length > 3) lines = [...lines.slice(0, 2), tdFitLine(lines.slice(2).join(" "), cw, fs, fs, 600)];
    lines.forEach((line, i) => ctx.fillText(line, x0, y + 39 + 13 * i));
  }
  if (act) {
    ctx.font = TDF(800, 12);
    const fs = ctx.measureText(opt.btn).width > btnW - 14 ? 10.5 : 12;
    tdBtn(VW - 16 - btnW, y + h / 2 - 18.5, btnW, 34, opt.btn, tdDoPick, opt.ok ? { primary: 1, fs } : { off: 1, fs });
  }
  // dotknięcie chmurki rozwija / zwija opis (przycisk akcji ma pierwszeństwo)
  TDui.unshift({
    x,
    y: y - (skill ? 10 : 0),
    w,
    h: h + (skill ? 10 : 0),
    fn: () => {
      if (!expandable) return;
      m.more = !m.more;
      tdSfx("tap");
    },
  });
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
