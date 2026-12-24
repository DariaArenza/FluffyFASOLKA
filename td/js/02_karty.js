// 02_karty.js — kopia js/52_karty_etapow.js z Fasolki (ekran wyboru mapy: stHeader, stCard, stLayout, ST_TD)
// skraca napis z „…”, żeby zmieścił się w szerokości
function stEllip(s, w) {
  if (ctx.measureText(s).width <= w) return s;
  while (s.length > 1 && ctx.measureText(s + "…").width > w) s = s.slice(0, -1);
  return s.trimEnd() + "…";
}
function stStar(x, y, r) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -1.57 + (i * Math.PI) / 5,
      d = i % 2 ? 0.45 * r : r;
    ctx.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
  }
  ctx.closePath();
  ctx.fill();
}
// tabliczka tytułu; th – kolory (card, sh, title, sub, acc), F – czcionka (waga, rozmiar)
// zwraca dolną krawędź tabliczki
function stHeader(title, sub, th, F) {
  const maxW = VW - 108; // po prawej są okrągłe przyciski menu/pauzy
  ctx.font = F(900, 22);
  const t1 = ctx.measureText(title).width;
  ctx.font = F(700, 11.5);
  const t2 = ctx.measureText(sub).width,
    w = Math.min(maxW, Math.max(t1, t2) + 44),
    x = (VW - w) / 2,
    y = 30;
  return uiRibbon(VW / 2, y, w, 54, title, sub, { fs: 22, s: 1.25 }), y + 58; // wstążka jak w okienkach (26f)
}
// mała pigułka z ikonką; zwraca jej szerokość
function stChip(x, cy, txt, th, F, ico, icoW, maxW, faded) {
  ctx.font = F(800, 10);
  const tw = txt ? Math.min(ctx.measureText(txt).width, maxW - icoW - 14) : 0,
    w = Math.max(20, icoW + tw + (txt ? 14 : 8));
  ctx.fillStyle = faded ? th.chipL : th.chip;
  rr(x, cy - 9, w, 18, 9);
  ctx.fill();
  ico && (ctx.save(), ctx.translate(x + 4 + icoW / 2, cy), ico(), ctx.restore());
  if (txt) {
    ctx.fillStyle = th.text;
    ctx.textAlign = "left";
    ctx.fillText(stEllip(txt, tw + 1), x + 6 + icoW, cy + 3.5);
  }
  return w;
}
// o: x, y, w, h, i (numer), name, sub, diff (1–5), best, total, lock, won, perf, next (zaproszenie „Graj”),
// cheese (nagroda), hats [{id, got, perf}], lockTxt, emblem(cx, cy, r), th – kolory, F – czcionka
function stCard(o) {
  const { x, y, w, h, th, F } = o,
    lock = o.lock,
    r = Math.min(34, h / 2 - 10),
    ex = x + 14 + r,
    ey = y + h / 2,
    tx = ex + r + 14,
    tw = x + w - 12 - tx,
    compact = h < 92;
  // karta
  uiSlab(x, y, w, h, 18, { th: 4, fill: lock ? th.cardL : th.card, line: lock ? "#D9D1EC" : UI.line });
  if (o.next) {
    const p = CALM ? 0.6 : 0.5 + 0.5 * Math.sin(T * 3);
    ctx.strokeStyle = th.acc;
    ctx.globalAlpha = 0.55 + 0.45 * p;
    ctx.lineWidth = 2.5;
    rr(x + 1.25, y + 1.25, w - 2.5, h - 2.5, 17);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  // emblemat
  ctx.save();
  ctx.beginPath();
  ctx.arc(ex, ey, r, 0, 6.283);
  ctx.clip();
  o.emblem(ex, ey, r);
  if (lock) {
    ctx.fillStyle = th.lockVeil;
    ctx.fillRect(ex - r, ey - r, 2 * r, 2 * r);
  }
  ctx.restore();
  ctx.strokeStyle = lock ? th.cardL : th.card;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(ex, ey, r, 0, 6.283);
  ctx.stroke();
  if (lock) {
    // kłódka na środku emblematu
    ctx.fillStyle = th.card;
    circ(ex, ey, 13);
    ctx.strokeStyle = th.sub;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(ex, ey - 2, 4.2, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = th.sub;
    rr(ex - 6, ey - 2, 12, 9, 2.5);
    ctx.fill();
    ctx.fillStyle = th.card;
    circ(ex, ey + 2.2, 1.5);
  }
  // numer etapu
  const nx = ex - r * 0.74,
    ny = ey - r * 0.74;
  ctx.fillStyle = lock ? th.sub : th.acc;
  circ(nx, ny, 10);
  ctx.strokeStyle = lock ? th.cardL : th.card;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(nx, ny, 10, 0, 6.283);
  ctx.stroke();
  ctx.fillStyle = "#fff";
  ctx.font = F(900, 11);
  ctx.textAlign = "center";
  ctx.fillText(String(o.i + 1), nx, ny + 4);
  // znaczek stanu w prawym górnym rogu
  let badgeW = 0;
  const by = y + 18;
  if (o.stars) {
    // trzy gwiazdki za mapę (Little Bean Defense)
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i < o.stars ? th.gold : th.track;
      stStar(x + w - 20 - 19 * (2 - i), by, 9);
    }
    badgeW = 66;
  } else if (o.won) {
    const bx = x + w - 20;
    ctx.fillStyle = o.perf ? th.gold : th.ok;
    circ(bx, by, 10);
    ctx.fillStyle = "#fff";
    if (o.perf) stStar(bx, by + 0.5, 6.5);
    else {
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2.4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(bx - 4.5, by);
      ctx.lineTo(bx - 1.2, by + 3.5);
      ctx.lineTo(bx + 4.5, by - 3.5);
      ctx.stroke();
    }
    badgeW = 28;
  } else if (o.next) {
    ctx.font = F(900, 10.5);
    const pw = ctx.measureText("Graj").width + 32;
    ctx.fillStyle = th.acc;
    rr(x + w - 10 - pw, by - 10, pw, 20, 10);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.fillText("Graj", x + w - 17 - pw / 2, by + 4);
    uiIco("play", x + w - 22, by, 0.55, "#fff");
    badgeW = pw + 6;
  }
  // nazwa i opis
  ctx.textAlign = "left";
  ctx.fillStyle = lock ? th.sub : th.title;
  // długa nazwa: najpierw mniejsze litery, dopiero potem „…”
  for (let fs = 15; fs >= 12; fs -= 0.5) {
    ctx.font = F(900, fs);
    if (ctx.measureText(o.name).width <= tw - badgeW) break;
  }
  ctx.fillText(stEllip(o.name, tw - badgeW), tx, y + 24);
  let ry = y + 24;
  if (!compact) {
    ctx.fillStyle = th.sub;
    ctx.font = F(600, 10.5);
    ctx.fillText(stEllip(o.sub, tw), tx, y + 40);
    ry = y + 40;
  }
  // trudność + pasek rekordu albo informacja o blokadzie
  const r3 = ry + 16;
  for (let s = 0; s < 5; s++) {
    // chmurki, nie gwiazdki – gwiazdki są nagrodą za wygraną
    uiIco("cloud", tx + 5 + 11 * s, r3 - 1, 0.58, s < o.diff ? (lock ? th.sub : TDUI.violet) : th.track);
  }
  const px = tx + 62;
  if (lock) {
    ctx.fillStyle = th.sub;
    ctx.font = F(700, 10.5);
    ctx.fillText(stEllip(o.lockTxt, x + w - 12 - px), px, r3 + 3);
  } else {
    ctx.font = F(800, 10);
    const lab = o.inf ? `bez końca: ${o.inf}` : `${o.best}/${o.total} fal`,
      lw = ctx.measureText(lab).width,
      bw = Math.max(30, x + w - 14 - px - lw - 8),
      f = Math.max(0, Math.min(1, o.best / o.total));
    ctx.fillStyle = th.track;
    rr(px, r3 - 4, bw, 7, 3.5);
    ctx.fill();
    if (f > 0) {
      ctx.fillStyle = o.won ? th.ok : th.acc;
      rr(px, r3 - 4, Math.max(7, bw * f), 7, 3.5);
      ctx.fill();
    }
    ctx.fillStyle = th.text;
    ctx.fillText(lab, px + bw + 7, r3 + 3);
  }
  // nagrody: ser i czapki
  const cy = Math.min(y + h - 15, r3 + 22);
  let cx = tx;
  const right = x + w - 12;
  if (o.cheese)
    cx +=
    stChip(cx, cy, o.cheese ? (o.won ? "+" : "do ") + o.cheese : "", th, F, () => (ctx.scale(0.62, 0.62), drawCheese(0, 0, 1)), 13, 70, lock) + 5;
  const hats = o.hats || [];
  hats.forEach((hd, k) => {
    const left = right - cx - (hats.length - 1 - k) * 33;
    if (left < 22) return;
    const nm = HD[hd.id] ? HD[hd.id].n : hd.id,
      ico = () => {
        ctx.save();
        ctx.translate(0, 4);
        ctx.scale(0.3, 0.3);
        hatShape(hd.id);
        ctx.restore();
        // czapka za wygraną bez strat: złota gwiazdka
        if (hd.perf) {
          ctx.fillStyle = th.gold;
          stStar(-7, -5, 4.2);
        }
        if (hd.got) {
          ctx.fillStyle = th.ok;
          circ(6, -5, 4);
          ctx.strokeStyle = "#fff";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(4.2, -5);
          ctx.lineTo(5.6, -3.6);
          ctx.lineTo(8, -6.4);
          ctx.stroke();
        }
      };
    // przy kilku czapkach nazwę ma tylko ostatnia, jeśli starczy miejsca
    const showName = k === hats.length - 1 && left > 60;
    cx += stChip(cx, cy, showName ? nm : "", th, F, ico, 20, left, lock) + 5;
  });
}
// Karta pionowa: obrazek mapy u góry z numerem i gwiazdkami za wygraną, pod nim nazwa, opis, trudność w chmurkach i postęp.
// Te same pola co stCard; pic(x, y, w, h) – rysuje obrazek
function stCardV(o) {
  const { x, y, w, h, th, F, lock } = o, ph = Math.round(h - 116), pad = 12;
  uiSlab(x, y, w, h, 18, { th: 4, fill: lock ? th.cardL : th.card, line: lock ? "#D9D1EC" : UI.line });
  ctx.save();
  rr(x + 6, y + 6, w - 12, ph, 13);
  ctx.clip();
  o.pic(x + 6, y + 6, w - 12, ph);
  if (lock) (ctx.fillStyle = th.lockVeil), ctx.fillRect(x, y, w, h);
  ctx.restore();
  if (o.next) {
    ctx.strokeStyle = th.acc;
    ctx.globalAlpha = CALM ? 0.8 : 0.75 + 0.25 * Math.sin(T * 3);
    ctx.lineWidth = 2.5;
    rr(x + 1.25, y + 1.25, w - 2.5, h - 2.5, 17);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  // numer
  ctx.fillStyle = lock ? th.cardL : th.card;
  circ(x + 21, y + 21, 13);
  ctx.fillStyle = lock ? th.sub : th.acc;
  circ(x + 21, y + 21, 11);
  ctx.fillStyle = "#fff";
  ctx.font = F(900, 12.5);
  ctx.textAlign = "center";
  ctx.fillText(String(o.i + 1), x + 21, y + 25.4);
  const cx = x + w / 2, by = y + 6 + ph;
  if (lock) {
    // kłódka na środku obrazka
    const ey = y + 6 + ph / 2;
    ctx.fillStyle = th.card;
    circ(cx, ey, 19);
    ctx.strokeStyle = th.sub;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(cx, ey - 3, 5.8, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = th.sub;
    rr(cx - 8.5, ey - 3, 17, 12.5, 3.5);
    ctx.fill();
  } else {
    // trzy miejsca na gwiazdki na dolnym brzegu obrazka
    ctx.fillStyle = th.card;
    rr(cx - 37, by - 13, 74, 26, 13);
    ctx.fill();
    for (let i = 0; i < 3; i++) (ctx.fillStyle = i < o.stars ? th.gold : th.track), stStar(cx + 21 * (i - 1), by + 0.6, 9.4);
  }
  // nazwa i opis
  const tw = w - 2 * pad;
  ctx.fillStyle = lock ? th.sub : th.title;
  ctx.fillText(tdFitLine(o.name, tw, 15.5, 11, 900), cx, by + 30);
  ctx.fillStyle = th.sub;
  ctx.font = F(600, 10.5);
  const L = tdWrap(lock ? o.lockTxt : o.sub.replace(/, \d+ fal$/, ""), tw).slice(0, 2);
  L.forEach((l, i) => ctx.fillText(l, cx, by + (L.length > 1 ? 45 : 51) + 12.5 * i));
  // trudność
  for (let s = 0; s < 5; s++) uiIco("cloud", cx + 17 * (s - 2), by + 72, 0.86, s < o.diff ? (lock ? th.sub : TDUI.violet) : th.track);
  if (lock) return;
  if (o.next && !o.best) {
    // zaproszenie do gry
    ctx.fillStyle = th.acc;
    rr(x + pad, by + 83, tw, 20, 10);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.font = F(900, 12.5);
    ctx.fillText("Graj", cx + 7, by + 97.4);
    uiIco("play", cx - 16, by + 93, 0.65, "#fff");
    return;
  }
  ctx.font = F(800, 10.5);
  const lab = o.inf ? `bez końca: ${o.inf}` : `${o.best}/${o.total} fal`, lw = ctx.measureText(lab).width, bw = tw - lw - 8;
  ctx.fillStyle = th.track;
  rr(x + pad, by + 89, bw, 8, 4);
  ctx.fill();
  if (o.best) {
    ctx.fillStyle = o.won ? th.ok : th.acc;
    rr(x + pad, by + 89, Math.max(8, bw * Math.min(1, o.best / o.total)), 8, 4);
    ctx.fill();
  }
  ctx.fillStyle = th.text;
  ctx.textAlign = "left";
  ctx.fillText(lab, x + pad + bw + 8, by + 97);
}
// kolory kart
const ST_TD = {
  card: "#FFFDF8",
  cardL: "#E6E2F2",
  sh: "rgba(50,46,110,.28)",
  title: "#4B3F78",
  text: "#5B4A8E",
  sub: "#8A7FB0",
  acc: "#2EA9BB",
  gold: "#F2AE3D",
  goldL: "#D9C49C",
  ok: "#4FAF7E",
  track: "#E2DCF2",
  chip: "#EEEAF8",
  chipL: "#D9D3EA",
  lockVeil: "rgba(70,66,120,.5)",
};
// układ kart w kolumnie pod tabliczką (od y=136 – wyżej po prawej są okrągłe przyciski menu/pauzy); zwraca { x, w, h, gap, top }
function stLayout(n) {
  // ekran poziomy (Little Bean Defense): karty w jednym rzędzie pod nagłówkiem
  if (VW > VH * 1.2) {
    // wszystkie mapy obok siebie, wysokie karty z dużym obrazkiem (stCardV); przy 5 mapach karty są węższe
    const gap = n > 4 ? 8 : 14,
      w = Math.min((VW - 24 - gap * (n - 1)) / n, 236),
      t0 = 96,
      avail = VH - t0 - 24,
      h = Math.min(avail, 262),
      x0 = (VW - n * w - gap * (n - 1)) / 2,
      top = t0 + (avail - h) / 2;
    return { v: 1, x: x0, w, h, gap, top, pos: (i) => [x0 + i * (w + gap), top] };
  }
  const w = Math.min(VW - 24, 340),
    gap = n > 5 ? 6 : 9,
    t0 = 136,
    avail = VH - t0 - 14,
    // przy 6 i więcej kartach (Podwodna twierdza) karty mogą być niższe, żeby zmieściły się na małym telefonie
    h = Math.max(n > 5 ? 74 : 84, Math.min(112, (avail - (n - 1) * gap) / n)),
    total = n * h + (n - 1) * gap,
    x = (VW - w) / 2,
    top = t0 + Math.max(0, (avail - total) / 2);
  return { x, w, h, gap, top, pos: (i) => [x, top + i * (h + gap)] };
}
