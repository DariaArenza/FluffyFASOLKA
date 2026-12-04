// 49_kawa_tlo.js — Kraina kawy: tło przewijane w dół (lot w górę) – niebo etapu, gwiazdy nocą, obrazek z referencji
// img/tlo_kawa_<etap>.webp przygaszony do KWBG_A (zapętlony z miękkim przejściem), dalekie wysepki, chmury pary,
// spokojniejszy środek ekranu (pociski muszą być czytelne) i bogate wyspy przy bokach (kwSides – ozdoby z 49a).
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Warstwy są „bez stanu”: każda rzecz ma stałe miejsce w okresie Pd, a numer okrążenia losuje jej wygląd od nowa.
const KWBG = { scroll: 0, si: 0 },
  KWBG_A = 0.32, // przezroczystość obrazka z referencji
  KWBG_F = 0.2, // paralaksa obrazka
  KWBG_OV = 0.14, // zakładka przy zapętleniu
  KWBGI = {},
  KWBGC = {};
// kolory wysp przy bokach w kolejnych etapach (skała, trawa, krem/polewa, wafel)
const KW_SIDE = [
  { rock: "#7E4C3E", rockD: "#5E3530", rockL: "#9D6852", grass: "#9CC44E", grassL: "#C4E07C", cream: "#FFF1DE", creamD: "#EED6B8", fog: "#C9A2C2", props: ["bush", "sack", "grinder", "lantern", "cup", "cheese", "bush", "banner"] },
  { rock: "#8A5446", rockD: "#6A3C35", rockL: "#A8705C", grass: "#9CC44E", grassL: "#C4E07C", cream: "#FFF3F6", creamD: "#F5D2DE", fog: "#E0AFCB", waffle: 1, props: ["cup", "wafers", "bush", "sugar", "banner", "cheese", "lantern"] },
  { rock: "#7A4A3A", rockD: "#5A332C", rockL: "#9A654E", grass: "#A2C651", grassL: "#C9E384", cream: "#F6C77E", creamD: "#E2A55A", fog: "#D9A9B4", props: ["bush", "moka", "cup", "lantern", "sack", "cheese", "banner"] },
  { rock: "#6F4A4E", rockD: "#523238", rockL: "#8C6266", grass: "#98BE52", grassL: "#BFDB7E", cream: "#F7EEFF", creamD: "#DDCDF2", fog: "#B6A2D8", props: ["grinder", "moka", "gear", "lantern", "cup", "crystal", "banner"] },
  { rock: "#5C3E58", rockD: "#40283F", rockL: "#7A5674", grass: "#7FAF62", grassL: "#A7D088", cream: "#F2EAFF", creamD: "#CFC2EE", fog: "#6E5AA6", props: ["crystal", "lantern", "cup", "bush", "crystal", "cheese", "banner"] },
];
function kwBgLoad(i) {
  KWBG.si = i;
  if (!KWBGI[i]) {
    const im = new Image();
    im.src = "img/tlo_kawa_" + KW_STAGES[i].img + ".webp";
    KWBGI[i] = im;
  }
}
function kwSideReset() {
  KWBG.scroll = 0;
}
function kwSideUpd(dt) {
  KWBG.scroll += dt * ("play" === KW.mode ? 46 : 22);
}
// ---------- niebo ----------
function kwSky() {
  const st = KW_STAGES[KWBG.si],
    g = ctx.createLinearGradient(0, 0, 0, VH);
  (g.addColorStop(0, st.sky[0]), g.addColorStop(0.55, st.sky[1]), g.addColorStop(1, st.sky[2]));
  ((ctx.fillStyle = g), ctx.fillRect(0, 0, VW, VH));
  if ("noc" === st.img) {
    // gwiazdy i migotanie (przy „Mniej ruchu” nieruchome)
    const r = rng(77);
    for (let i = 0; i < 46; i++) {
      const x = r() * VW,
        y = (r() * VH * 1.2 + KWBG.scroll * 0.05) % (VH * 1.1),
        tw = CALM ? 0.7 : 0.5 + 0.5 * Math.sin(T * (1 + 2 * r()) + 9 * r());
      ((ctx.fillStyle = `rgba(255,246,220,${0.25 + 0.6 * tw})`), circ(x, y, 0.8 + 1.2 * r()));
      i % 9 == 0 && kwSpark(x, y, 4 + 3 * tw, `rgba(255,240,200,${0.5 * tw})`);
    }
  }
}
function kwSpark(x, y, s, c) {
  ((ctx.fillStyle = c), ctx.beginPath());
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4,
      r = i % 2 ? s * 0.28 : s;
    ctx.lineTo(x + Math.cos(a - Math.PI / 2) * r, y + Math.sin(a - Math.PI / 2) * r);
  }
  (ctx.closePath(), ctx.fill());
}
// ---------- obrazek z referencji ----------
function kwRefBack() {
  const B = KWBGI[KWBG.si];
  if (!B || !B.complete || !B.naturalWidth) return;
  const k = S * dpr,
    sc = VW / B.naturalWidth,
    Hs = B.naturalHeight * sc,
    W2 = Math.round(VW * k),
    H2 = Math.round(Hs * k),
    key = KWBG.si + "|" + W2 + "|" + H2;
  if (KWBGC.k !== key) {
    const c = document.createElement("canvas");
    ((c.width = W2), (c.height = H2));
    const g = c.getContext("2d");
    ((g.imageSmoothingEnabled = !0), (g.imageSmoothingQuality = "high"), g.drawImage(B, 0, 0, W2, H2));
    // dół wygaszony – płynnie przechodzi w kolejną kopię pod spodem
    const ov = H2 * KWBG_OV,
      gr = g.createLinearGradient(0, H2 - ov, 0, H2);
    (gr.addColorStop(0, "rgba(0,0,0,0)"), gr.addColorStop(1, "rgba(0,0,0,1)"), (g.globalCompositeOperation = "destination-out"), (g.fillStyle = gr), g.fillRect(0, H2 - ov, W2, ov));
    ((KWBGC.c = c), (KWBGC.k = key));
  }
  const P0 = Hs * (1 - KWBG_OV),
    off = (KWBG.scroll * KWBG_F) % P0,
    y0 = VH - Hs + off + P0;
  (ctx.save(), (ctx.globalAlpha = KWBG_A));
  for (let j = 0; j < 5; j++) {
    const y = y0 - j * P0;
    if (y > VH) continue;
    if (y + Hs < 0) break;
    ctx.drawImage(KWBGC.c, 0, Math.round(y * k) / k, W2 / k, H2 / k);
  }
  ctx.restore();
}
// ---------- warstwy ----------
// pozycja rzeczy w warstwie: zwraca [y na ekranie, numer okrążenia]
function kwLay(y0, f, Pd, mg) {
  const v = y0 + KWBG.scroll * f + mg,
    n = Math.floor(v / Pd);
  return [v - n * Pd - mg, n];
}
// dalekie wysepki w kolorze mgły
function kwFarIsles() {
  const sp = KW_SIDE[KWBG.si];
  for (let i = 0; i < 6; i++) {
    const [y, n] = kwLay(i * 240, 0.32, 1440, 80),
      r = rng(31 * i + 7 * n + 3),
      x = VW * (0.12 + 0.76 * r()),
      w = 34 + 34 * r();
    if (y < -60 || y > VH + 60) continue;
    ctx.globalAlpha = 0.5;
    kwIsleShape(x, y, w, 0.9 + 0.3 * r(), glMixAny(sp.rock, sp.fog, 0.62), glMixAny(sp.cream, sp.fog, 0.45), glMixAny(sp.rockD, sp.fog, 0.6), r);
    ctx.globalAlpha = 1;
  }
}
// wysepka unosząca się w powietrzu: wierzch z polewą i skała zwężająca się w dół
function kwIsleShape(x, y, w, d, rock, top, rockD, r) {
  ((ctx.fillStyle = rock), ctx.beginPath(), ctx.moveTo(x - w / 2, y));
  ctx.lineTo(x + w / 2, y);
  ctx.lineTo(x + w * 0.28, y + w * 0.38 * d);
  ctx.lineTo(x + w * 0.06, y + w * 0.75 * d);
  ctx.lineTo(x - w * 0.18, y + w * 0.42 * d);
  (ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = rockD), ctx.beginPath(), ctx.moveTo(x + w * 0.06, y + 2), ctx.lineTo(x + w / 2, y), ctx.lineTo(x + w * 0.28, y + w * 0.38 * d), ctx.lineTo(x + w * 0.06, y + w * 0.75 * d), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = top), rr(x - w / 2 - 2, y - 4, w + 4, 8, 4), ctx.fill());
  for (let i = 0; i < 3; i++) {
    const dx = x - w * 0.35 + w * 0.32 * i + 4 * r();
    (rr(dx, y, 4, 4 + 8 * r(), 2), ctx.fill());
  }
}
// chmury pary – miękkie kłęby po bokach, przesuwają się wolniej od wysp
function kwSteamClouds(front) {
  const sp = KW_SIDE[KWBG.si],
    night = "noc" === KW_STAGES[KWBG.si].img;
  for (let i = 0; i < 5; i++) {
    const [y, n] = kwLay(i * 300 + (front ? 150 : 0), front ? 0.75 : 0.5, 1500, 120),
      r = rng(53 * i + 11 * n + (front ? 900 : 1)),
      side = (i + n) % 2 ? 1 : -1,
      x = side < 0 ? -20 + 50 * r() : VW + 20 - 50 * r(),
      w = (front ? 60 : 90) + 50 * r();
    if (y < -90 || y > VH + 90) continue;
    const c = night ? glMixAny(sp.cream, sp.fog, 0.5) : sp.cream;
    ctx.globalAlpha = front ? 0.5 : 0.42;
    kwCloud(x, y, w, c, glMixAny(c, sp.fog, 0.3));
    ctx.globalAlpha = 1;
  }
}
function kwCloud(x, y, w, c, cD) {
  ((ctx.fillStyle = cD), rr(x - w / 2, y - w * 0.12, w, w * 0.3, w * 0.15), ctx.fill());
  ctx.fillStyle = c;
  (circ(x - w * 0.26, y - w * 0.08, w * 0.2), circ(x, y - w * 0.2, w * 0.26), circ(x + w * 0.27, y - w * 0.06, w * 0.18));
  (rr(x - w / 2, y - w * 0.12, w, w * 0.22, w * 0.11), ctx.fill());
  // zawijas pary jak w referencji
  ((ctx.strokeStyle = cD), (ctx.lineWidth = 2), ctx.beginPath(), ctx.arc(x - w * 0.02, y - w * 0.18, w * 0.08, 0.4, 4.4), ctx.stroke());
}
// spokojny środek: lekko przyciemniony pas tam, gdzie lecą pociski
function kwCalmCenter() {
  const st = KW_STAGES[KWBG.si],
    g = ctx.createLinearGradient(0, 0, VW, 0);
  (g.addColorStop(0, glA(st.sky[0], 0)), g.addColorStop(0.3, glA(st.sky[0], 0.26)), g.addColorStop(0.7, glA(st.sky[0], 0.26)), g.addColorStop(1, glA(st.sky[0], 0)));
  ((ctx.fillStyle = g), ctx.fillRect(0, 0, VW, VH));
}

// ---------- wyspy przy bokach ----------
// Na każdy bok 6 miejsc w okresie 1560 px; numer okrążenia losuje szerokość, wierzch, wodospad i rekwizyty.
function kwSides() {
  const sp = KW_SIDE[KWBG.si];
  for (const side of [-1, 1])
    for (let i = 0; i < 6; i++) {
      const [y, n] = kwLay(i * 260 + (side > 0 ? 130 : 0), 1, 1560, 200);
      if (y < -40 || y > VH + 200) continue;
      const r = rng(1000 + 97 * i + 389 * n + (side > 0 ? 50 : 0));
      kwLedge(side, y, r, sp);
    }
}
function kwLedge(side, y, r, sp) {
  const w = 52 + 40 * r(),
    dep = 54 + 46 * r(),
    cream = sp.waffle || r() < 0.45,
    fall = r() < 0.22,
    nP = 1 + Math.floor(2.2 * r()),
    props = [];
  for (let k = 0; k < nP; k++) props.push(sp.props[Math.floor(r() * sp.props.length)]);
  ctx.save();
  // rysujemy zawsze lewą wyspę; prawa to odbicie lustrzane
  side > 0 && (ctx.translate(VW, 0), ctx.scale(-1, 1));
  // wodospad kawy z krawędzi (pod wyspą)
  fall && kwFall(w - 16, y + 4, dep + 120 + 60 * r(), sp);
  // skała: kilka ścianek z cieniem po stronie odległej od światła
  const tip = w * (0.35 + 0.2 * r());
  ((ctx.fillStyle = sp.rock), ctx.beginPath(), ctx.moveTo(-10, y), ctx.lineTo(w, y), ctx.lineTo(w - 8, y + dep * 0.35), ctx.lineTo(tip + 10, y + dep * 0.7), ctx.lineTo(tip, y + dep), ctx.lineTo(tip - 12, y + dep * 0.72), ctx.lineTo(-10, y + dep * 0.55), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = sp.rockD), ctx.beginPath(), ctx.moveTo(w * 0.55, y + 6), ctx.lineTo(w, y), ctx.lineTo(w - 8, y + dep * 0.35), ctx.lineTo(tip + 10, y + dep * 0.7), ctx.lineTo(tip, y + dep), ctx.lineTo(tip + 2, y + dep * 0.55), ctx.closePath(), ctx.fill());
  ((ctx.fillStyle = sp.rockL), ctx.beginPath(), ctx.moveTo(-10, y + 8), ctx.lineTo(w * 0.35, y + 8), ctx.lineTo(tip - 12, y + dep * 0.6), ctx.lineTo(-10, y + dep * 0.45), ctx.closePath(), ctx.fill());
  // ziarna kawy wtopione w skałę (motyw z referencji)
  r() < 0.6 && kwBean(w * 0.3, y + dep * 0.35, 0.55, 0.5, glMixAny(sp.rockD, "#000000", 0.1), sp.rock);
  // pnącza pod wyspą
  for (let k = 0; k < 2; k++) {
    const vx = w * (0.15 + 0.5 * r()),
      vl = 18 + 30 * r();
    ((ctx.strokeStyle = KWC.leafD), (ctx.lineWidth = 1.6), ctx.beginPath(), ctx.moveTo(vx, y + 6), ctx.quadraticCurveTo(vx + 6, y + vl * 0.6, vx - 2, y + vl), ctx.stroke());
    for (let j = 0; j < 3; j++) kwLeaf(vx + (j % 2 ? 3 : -3), y + 12 + j * (vl / 3), 5, j % 2 ? 0.6 : 2.5, KWC.leaf);
  }
  // wierzch: wafel, krem z kroplami albo trawa
  if (sp.waffle) {
    ((ctx.fillStyle = "#E8B265"), rr(-12, y - 10, w + 14, 14, 6), ctx.fill());
    ((ctx.strokeStyle = "#C98E46"), (ctx.lineWidth = 1.4), ctx.beginPath());
    for (let gx = -6; gx < w; gx += 9) (ctx.moveTo(gx, y - 9), ctx.lineTo(gx + 5, y + 3));
    for (let gx = 0; gx < w + 6; gx += 9) (ctx.moveTo(gx, y - 9), ctx.lineTo(gx - 5, y + 3));
    ctx.stroke();
  }
  if (cream) {
    ((ctx.fillStyle = sp.creamD), rr(-12, y - (sp.waffle ? 15 : 8), w + 16, 11, 6), ctx.fill());
    ((ctx.fillStyle = sp.cream), rr(-12, y - (sp.waffle ? 17 : 10), w + 14, 10, 5), ctx.fill());
    for (let k = 0; k < 4; k++) {
      const dx = 4 + (w - 10) * (k / 3.2) + 4 * r(),
        dl = 6 + 14 * r();
      ((ctx.fillStyle = k % 2 ? sp.creamD : sp.cream), rr(dx, y - 4, 6, dl, 3), ctx.fill(), circ(dx + 3, y - 4 + dl, 3.4));
    }
  } else {
    ((ctx.fillStyle = glMixAny(sp.grass, "#000000", 0.15)), rr(-12, y - 7, w + 14, 12, 6), ctx.fill());
    ((ctx.fillStyle = sp.grass), rr(-12, y - 9, w + 13, 10, 5), ctx.fill());
    // kępki trawy zwisające z brzegu
    for (let k = 0; k < 5; k++) {
      const dx = w * (k / 4.6) + 2 * r();
      (circ(dx, y + 1, 3.6), circ(dx + 3, y + 3 + 3 * r(), 2.4));
    }
    ((ctx.fillStyle = sp.grassL), rr(-12, y - 9, w + 6, 3.5, 2), ctx.fill());
  }
  // rekwizyty na wierzchu (lewa wyspa: od krawędzi ekranu do środka)
  const top = y - (sp.waffle ? 17 : 9);
  props.forEach((p, k) => kwProp(p, 10 + ((w - 20) * (k + 0.5)) / nP, top, r, side));
  ctx.restore();
}
function kwFall(x, y, h, sp) {
  const night = "noc" === KW_STAGES[KWBG.si].img,
    c = "#9C6238",
    g = ctx.createLinearGradient(0, y, 0, y + h);
  (g.addColorStop(0, glA(c, 0.95)), g.addColorStop(0.75, glA(c, 0.7)), g.addColorStop(1, glA(c, 0)));
  ((ctx.fillStyle = g), rr(x - 9, y, 18, h, 8), ctx.fill());
  // jaśniejsze smugi płynące w dół
  const m = CALM ? 0 : (T * 60) % 24;
  ctx.fillStyle = glA(night ? "#E9C38E" : "#D9A066", 0.7);
  for (let yy = y + m - 24; yy < y + h * 0.8; yy += 24) yy > y && (rr(x - 5, yy, 3, 12, 1.5), ctx.fill(), rr(x + 2, yy + 9, 2.4, 9, 1.2), ctx.fill());
  // piana u góry
  ((ctx.fillStyle = sp.cream), circ(x - 6, y + 2, 5), circ(x + 4, y + 1, 6));
}
