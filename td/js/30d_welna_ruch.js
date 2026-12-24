// 30d_welna_ruch.js — Little Bean Defense, mapa 3 „Wełniana Dolina”: ruch wody, owiec i dymu z komina (woła skyTopDyn w 28u, przed stworami).
// Owce oddychają i mrugają, każda w innym rytmie (faza z numeru ozdoby). Części są obrazkami zapamiętanymi raz (dmSprite). Przy CALM czas stoi (t = 0) i wszystko jest nieruchome.
// Ozdoby stojące przed owcami (płotki, krzewy, pompony) mają w układzie "r", bo muszą być narysowane po nich.
["owca", "owPas", ...Object.keys(WE_OWCE)].forEach((k) => TP_ZYWE.add(k));

// ---------- owce ----------
// oddech 0…1: spokojny, śpiące oddychają wolniej
const weOddech = (t, f, spi) => 0.5 + 0.5 * Math.sin((spi ? 1.15 : 1.7) * t + f);
// mrugnięcie: krótko, co kilka sekund
const weMruga = (t, f) => t > 0 && (t + f * 1.9) % (4.2 + (f % 3) * 0.7) < 0.14;
function weOwcaRuch(t, w, it, i) {
  const o = WE_OWCE[it[0]], b = weOddech(t, i, o.spi), [hx, hy] = weGlowaXY(o);
  weCien(4, 25);
  if (o.lustro) ctx.scale(-1, 1);
  ctx.save();
  ctx.scale(1 + 0.008 * b, 1 + 0.028 * b);
  dmSprite("weT" + it[0], it[3], [-26, -44, 32, 6], () => weTulow(o));
  ctx.restore();
  const spi = o.spi || weMruga(t, i);
  ctx.save();
  ctx.translate(hx, hy - 0.9 * b);
  ctx.rotate(o.spi ? 0.02 * b : 0.05 * Math.sin(0.55 * t + i)); // te, które nie śpią, powoli się rozglądają
  dmSprite(spi ? "weGs" : "weGo", it[3], [-24, -26, 24, 18], () => weGlowa(spi));
  ctx.restore();
}
Object.keys(WE_OWCE).forEach((k) => (TP_RUCH[k] = weOwcaRuch));
const weObrazek = (box) => (t, w, it, i) => { if (it[6]) dmSprite("we" + it[0] + i, it[3], box, () => SKY_DECO[it[0]](it[4] || 0)); };
Object.assign(TP_RUCH, {
  // wielka owca: tułów oddycha, łączka z tulipanami unosi się z nim i kołysze na wietrze, głowa leży na nóżkach
  owca: (t, w, it, i) => {
    const b = weOddech(t, i, 1);
    ctx.save();
    ctx.scale(1 + 0.007 * b, 1 + 0.02 * b);
    dmSprite("weOt", it[3], [-78, -108, 98, 20], weOlbrzymTulow);
    ctx.translate(0, -92);
    ctx.transform(1, 0, w * 0.035, 1, 0, 0);
    ctx.translate(0, 92);
    dmSprite("weOl", it[3], [-32, -152, 58, -76], weOlbrzymLaka);
    ctx.restore();
    ctx.translate(0, -1.1 * b);
    dmSprite("weOg", it[3], [-106, -72, 96, 18], weOlbrzymGlowa);
  },
  owPas: (t, w, it, i) => {
    const b = weOddech(t, i, 0), gryzie = t > 0 && t % 7 > 4.6 ? Math.abs(Math.sin(5 * t)) : 0; // skubie, potem chwilę odpoczywa
    weCien(2, 27);
    ctx.save();
    ctx.scale(1, 1 + 0.024 * b);
    dmSprite("wePt", it[3], [-20, -42, 34, 4], wePasieTulow);
    ctx.restore();
    ctx.save();
    ctx.translate(-20, -8 - 1.6 * gryzie);
    ctx.rotate(-0.32 + 0.05 * gryzie);
    dmSprite("wePg", it[3], [-22, -24, 22, 16], wePasieGlowa);
    ctx.restore();
    for (const [x, h] of [[-37, 8], [-34, 6], [-6, 6]]) ozLinia("#7466C2", 1.8, () => { ctx.moveTo(x, 3); ctx.quadraticCurveTo(x, -h * 0.5, x - 2, 3 - h); });
  },
  // oczko: rozchodzące się kręgi i migające błyski, owce stoją obok (osobne ozdoby)
  oczko: (t) => {
    for (let k = 0; k < 2; k++) {
      const p = (0.16 * t + 0.35 + k / 2) % 1;
      ctx.strokeStyle = `rgba(255,246,234,${0.95 * (1 - p)})`; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(12, 3, 3 + 13 * p, 0.8 + 3.4 * p, 0, 0, 6.283); ctx.stroke();
    }
    [[-12, 3.6, 1.6], [24, 1.4, 1.3], [-23, 0.6, 1.5]].forEach(([x, y, r], k) => {
      ctx.globalAlpha = 0.55 + 0.45 * Math.sin(1.6 * t + k * 2.1 + 1);
      weGwiazdka(x, y, r * 1.7, "#FFFFFF");
    });
    ctx.globalAlpha = 1;
  },
  // obłoczki z komina: rosną, płyną w prawo i znikają
  chata: (t) => {
    for (let k = 0; k < 4; k++) {
      const p = (0.085 * t + 0.12 + k / 4) % 1;
      ctx.globalAlpha = Math.min(1, 7 * p, 2.6 * (1 - p));
      ctx.save();
      ctx.translate(-29 + 17 * p + 2.5 * Math.sin(5 * p + k), -129 - 27 * p);
      const s = 0.24 + 0.2 * p;
      ctx.scale(s, s);
      dmSprite("weDym", 0.5, [-34, -22, 36, 14], () => weObloczek(0, 0, 1, ["#CDBDEB", "#F1EAFF", "#FFFFFF"]));
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  },
  plotW: weObrazek([-72, -36, 78, 8]),
  krzL: weObrazek([-40, -44, 46, 14]),
  pomp: weObrazek([-32, -38, 34, 12]),
  dzwonki: (t, w, it, i) => tpKolysz(w, 0.03, () => weObrazek([-20, -34, 24, 6])(t, w, it, i)),
});

// ---------- woda ----------
// Bieg wody: z ostatniego stopnia przez rozlewisko i strumyk do brzegu, próbki co 5 (ten sam łuk co w weZiemia, 30c)
const WE_NURT = [[178, 258], [170, 262], [161, 265], ...skyLuki([152, 266], [[100, 264, 96, 302, 56, 300], [20, 298, 10, 318, -90, 314]])];
const WE_KLADKA = [22, 62]; // tu woda płynie pod kładką
function weWodaRuch(t) {
  ctx.lineCap = "round";
  // kaskada: błyski spływają wstążkami, na ściankach stopni wydłużają się
  for (const all of skyKind("b")) {
    const run = all.filter((s) => s.y > TP.kask[0] && s.y < TP.kask[1]), n = run.length - 1;
    if (n < 5) continue;
    for (let i = 0; i < 14; i++) {
      const p = (0.62 * t + i * 0.381) % 1, s = run[Math.round(n * p)], x = s.x - 25 + (i % 7) * 7.14 + 3.6,
        spada = TP_STOP.some(([u, h]) => s.y >= run[Math.round(n * u)].y && s.y < run[Math.round(n * u)].y + h);
      ctx.strokeStyle = `rgba(255,255,255,${0.9 * Math.sin(Math.PI * p)})`;
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(x, s.y); ctx.lineTo(x, s.y + (spada ? 8 : 3)); ctx.stroke();
    }
    // piana pod stopniami faluje
    ctx.fillStyle = "#FFFFFF";
    TP_STOP.forEach(([u, h], j) => {
      const s = run[Math.round(n * u)];
      for (let i = 0; i < 6; i++) circ(s.x - 17.5 + i * 7, s.y + h + 3.4 - Math.abs(i - 2.5) * 0.9 + 0.8 * Math.sin(3.8 * t + i * 1.9 + j), 2.6 + 0.8 * Math.sin(3.2 * t + i * 2.3 + j));
    });
  }
  // strumyk: jasne wstążki prądu płyną z rozlewiska do brzegu i chowają się pod kładką
  const N = WE_NURT.length - 1, ile = 9;
  for (let i = 0; i < ile; i++) {
    const p = (0.075 * t + i / ile) % 1, a = Math.floor(p * (N - 4)), o = [-5, 4, -1, 6, -4, 2, -6, 5, 0][i], x = WE_NURT[a + 2][0],
      kl = Math.min(1, Math.max(0, Math.max(x - WE_KLADKA[1], WE_KLADKA[0] - x) / 8)), al = kl * Math.min(1, 8 * p, 8 * (1 - p));
    if (al <= 0) continue;
    ctx.strokeStyle = `rgba(232,250,255,${0.95 * al})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let k = 0; k <= 3 + (i % 2); k++) ctx.lineTo(WE_NURT[a + k][0], WE_NURT[a + k][1] + o + 0.5 * Math.sin(2 * t + k + i));
    ctx.stroke();
  }
}
TP_WLASNE.hala = { ziemia: weZiemia, droga: weDroga, kaskada: weKaskada, woda: weWodaRuch };
