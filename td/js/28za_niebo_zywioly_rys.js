// 28za_niebo_zywioly_rys.js — Little Bean Defense: rysunki żywiołów (24j) i Piecyka: znaczki (zyIko), znaki na stworach, pierścienie pod wieżami,
// pola żywiołów w menu budowy, zapowiedź fali, okienko „Żywioły”, wieża pie (SKY_TW), płomyki i wieże z niej połączone (mie, gej).
// ---------- znaczki: każdy żywioł ma inny kształt, nie tylko kolor ----------
function zyPlomien(x, y, h, c) {
  const w = h * 0.36;
  ctx.fillStyle = c;
  ctx.beginPath();
  ctx.moveTo(x + h * 0.06, y - h);
  ctx.bezierCurveTo(x + w * 0.5, y - h * 0.7, x + w * 1.35, y - h * 0.42, x + w * 0.85, y - h * 0.13);
  ctx.quadraticCurveTo(x, y + h * 0.12, x - w * 0.95, y - h * 0.17);
  ctx.bezierCurveTo(x - w * 1.25, y - h * 0.5, x - w * 0.1, y - h * 0.6, x + h * 0.06, y - h);
  ctx.fill();
}
const ZY_IKO = {
  // trójkąt z płomieniem
  ogien(r) {
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.95);
    ctx.lineTo(r * 0.95, r * 0.75);
    ctx.lineTo(-r * 0.95, r * 0.75);
    ctx.closePath();
    ctx.lineWidth = r * 0.45;
    ctx.stroke();
    ctx.fill();
    zyPlomien(0, r * 0.72, r * 1.45, "#FFC23E");
    zyPlomien(0, r * 0.72, r * 0.8, "#FFF6CF");
  },
  // kropla
  woda(r) {
    ctx.beginPath();
    ctx.moveTo(0, -r * 1.3);
    ctx.bezierCurveTo(r * 0.5, -r * 0.5, r * 1.05, -r * 0.05, r, r * 0.35);
    ctx.arc(0, r * 0.25, r, 0.1, Math.PI - 0.1);
    ctx.bezierCurveTo(-r * 1.05, -r * 0.05, -r * 0.5, -r * 0.5, 0, -r * 1.3);
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = r * 0.24;
    ctx.beginPath();
    ctx.moveTo(-r * 0.58, r * 0.35);
    ctx.quadraticCurveTo(-r * 0.3, r * 0.02, 0, r * 0.35);
    ctx.quadraticCurveTo(r * 0.3, r * 0.68, r * 0.58, r * 0.35);
    ctx.stroke();
  },
  // kwadrat z górą
  ziemia(r) {
    rr(-r, -r, 2 * r, 2 * r, r * 0.35);
    ctx.fill();
    skyEnPoly("#FFE7C4", [-r * 0.8, r * 0.62, -r * 0.15, -r * 0.65, r * 0.25, 0, r * 0.42, -r * 0.2, r * 0.82, r * 0.62]);
  },
  // sześciokąt ze śnieżynką
  lod(r) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) ctx.lineTo(r * 1.18 * Math.cos(i * 1.0472 + 0.5236), r * 1.18 * Math.sin(i * 1.0472 + 0.5236));
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = r * 0.24;
    ctx.beginPath();
    for (let i = 0; i < 3; i++)
      (ctx.moveTo(r * 0.8 * Math.cos(i * 1.0472 + 0.5236), r * 0.8 * Math.sin(i * 1.0472 + 0.5236)), ctx.lineTo(-r * 0.8 * Math.cos(i * 1.0472 + 0.5236), -r * 0.8 * Math.sin(i * 1.0472 + 0.5236)));
    ctx.stroke();
  },
  // romb z piorunem
  grom(r) {
    skyEnPoly(ctx.fillStyle, [0, -r * 1.3, r * 1.2, 0, 0, r * 1.3, -r * 1.2, 0]);
    skyEnPoly("#FFFFFF", [r * 0.2, -r * 0.85, -r * 0.55, r * 0.15, -r * 0.05, r * 0.15, -r * 0.2, r * 0.85, r * 0.55, -r * 0.2, r * 0.05, -r * 0.2]);
  },
  // koło z podmuchem
  wiatr(r) {
    circ(0, 0, r * 1.05);
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = r * 0.24;
    ctx.beginPath();
    ctx.moveTo(-r * 0.7, -r * 0.12);
    ctx.lineTo(r * 0.25, -r * 0.12);
    ctx.arc(r * 0.25, -r * 0.4, r * 0.28, Math.PI / 2, -Math.PI, true);
    ctx.moveTo(-r * 0.5, r * 0.32);
    ctx.lineTo(r * 0.4, r * 0.32);
    ctx.stroke();
  },
};
function zyIko(z, x, y, r) {
  ctx.save();
  ctx.translate(x, y);
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.fillStyle = "rgba(255,255,255,.95)";
  circ(0, 0, r * 1.5);
  ctx.fillStyle = ctx.strokeStyle = ZY[z].c;
  ZY_IKO[z](r);
  ctx.restore();
}
// strzałka oceny: 1 – zielona w górę, -1 – różowa w dół
function zyStrzalka(m, x, y, r) {
  ctx.fillStyle = "#FFFFFF";
  circ(x, y, r + 1.4);
  ctx.fillStyle = m > 0 ? "#2E9E63" : "#D94F86";
  circ(x, y, r);
  const q = r * 0.62 * m;
  skyEnPoly("#FFFFFF", [x, y - q * 1.05, x + q, y + q * 0.05, x + q * 0.38, y + q * 0.05, x + q * 0.38, y + q, x - q * 0.38, y + q, x - q * 0.38, y + q * 0.05, x - q, y + q * 0.05]);
}

// ---------- na mapie ----------
// Stwór: płomyki i chwilę po ciosie strzałka (mocny / słaby). Znaczka żywiołu na drodze nie ma (użytkowniczka, 26.12.2026): jest przy liczniku fali
function zyStwor(e, x, y, r) {
  if (e.pal > 0)
    for (let i = 0; i < 3; i++) {
      const f = CALM ? 0 : Math.sin(9 * T + e.ph + i * 2);
      zyPlomien(x + (i - 1) * r * 0.55, y + r * 0.55, r * (i === 1 ? 0.95 : 0.7) + f, "rgba(249,122,50,.9)");
      zyPlomien(x + (i - 1) * r * 0.55, y + r * 0.55, r * 0.45 + 0.6 * f, "rgba(255,224,120,.95)");
    }
  if (e.kruT > 0) for (let i = 0; i < 3; i++) ((ctx.fillStyle = i % 2 ? "#8F6242" : "#C79A6C"), circ(x + r * (0.7 * i - 0.7), y + r * 0.8 + (CALM ? 0 : 1.5 * Math.sin(6 * T + i * 2)), 1.7));
  if (!e.zy || e.tlZ) return; // tlZ – w gromadzie strzałkę pokazuje ktoś obok (26b)
  const b = TD_EN[e.t].boss,
    a = 1 - (T - (e.zyT === undefined ? -9 : e.zyT)) / 0.5;
  if (a <= 0) return;
  ctx.globalAlpha = Math.min(1, 2 * a);
  zyStrzalka(e.zyZ, x - r * 0.85, y - r * 0.85 - (CALM ? 0 : 4 * (1 - a)), b ? 6.5 : 4.6);
  ctx.globalAlpha = 1;
}
// Pod wieżą: półprzezroczysty pierścień w kolorze żywiołu, połączona wieża ma dwa – jeden za drugim (prośba użytkowniczki, 25.12.2026)
function zyPierscien(w) {
  const k = tdTopK();
  zyWM(w).forEach((z, i) => {
    ctx.globalAlpha = 0.6;
    ctx.strokeStyle = ZY[z].c;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(w.x, w.y + 1, (15.5 + 4 * i) * k, (7.6 + 3.2 * i) * k, 0, 0, 6.283);
    ctx.stroke();
  });
  ctx.globalAlpha = 1;
}

// ---------- menu budowy ----------
// Pod przyciskami: półprzezroczyste pierścienie (układ: tdKola, 27), w każdym pola w kolorach żywiołów
function zyMenu(f, m) {
  const K = m.kolo;
  if (!K) return;
  const x = f.mx + K.x,
    y = f.my + K.y;
  // krąg, na którym stanie wieża; gdy pierścienie musiały się odsunąć – z nitką od ich środka
  const px = f.mx + m.x,
    py = f.my + m.y;
  if (Math.hypot(px - x, py - 10 - y) > 24) {
    ctx.strokeStyle = "rgba(255,255,255,.85)";
    ctx.lineWidth = 2.4;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(px, py);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.strokeStyle = "#FFD45E";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(px, py, 20, 14, 0, 0, 6.283);
  ctx.stroke();
  for (const { r, pola } of K.kola)
    for (const { z, a, b } of pola) {
      const caly = pola.length === 1,
        q = caly ? 0 : 1.3 / r; // przerwa między polami
      ctx.beginPath();
      ctx.arc(x, y, r + TD_KOLA_G, a + q, b - q);
      ctx.arc(x, y, r - TD_KOLA_G, b - q, a + q, true);
      ctx.closePath();
      ctx.globalAlpha = z ? 0.5 : 0.42;
      ctx.fillStyle = z ? ZY[z].c : "#FFFFFF";
      ctx.fill();
    }
  ctx.globalAlpha = 1;
}
// Na przycisku wieży: znaczek żywiołu i strzałka na najbliższą falę
function zyPrzycisk(id, x, y) {
  const m = zyOcena(zyW(id), zyTeraz());
  if (ZY_W[id]) zyIko(ZY_W[id], x - 15, y - 14, 4.6);
  if (m) zyStrzalka(m, x + 15, y - 14, 6.4);
  rolaIko(id, x + 18, y + 3, 5.4);
}

// ---------- role wież (ROLE, 24j) ----------
// Kółko w kolorze roli: miecz – bije, ślimak – spowalnia, serce – wspiera; r – promień
function rolaIko(k, x, y, r) {
  const q = rolaW(k);
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#FFFFFF";
  circ(0, 0, r * 1.2);
  ctx.fillStyle = ROLE[q][1];
  circ(0, 0, r);
  ctx.scale(r / 6, r / 6);
  ctx.strokeStyle = ctx.fillStyle = "#FFFFFF";
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.beginPath();
  if (q === "bije") {
    // prosty miecz ostrzem do góry; ukośny w czerwonym kółku wyglądał jak znak zakazu
    skyEnPoly("#FFFFFF", [0, -5, 1.5, -3.2, 1.5, 1.2, -1.5, 1.2, -1.5, -3.2]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    (ctx.moveTo(-3, 1.9), ctx.lineTo(3, 1.9), ctx.moveTo(0, 2), ctx.lineTo(0, 4.3));
    ctx.stroke();
  } else if (q === "spow") {
    ctx.lineWidth = 1.4;
    (ctx.moveTo(-3.6, 2.7), ctx.lineTo(2.4, 2.7), ctx.quadraticCurveTo(3.7, 2.4, 3.3, -1.4));
    ctx.stroke();
    circ(-0.7, -0.3, 2.5);
    ctx.strokeStyle = ROLE[q][1];
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(-0.7, -0.3, 1.1, 0.4, 5);
    ctx.stroke();
  } else {
    (ctx.moveTo(0, 3.3), ctx.bezierCurveTo(-5.4, -0.4, -2.6, -4.6, 0, -1.7), ctx.bezierCurveTo(2.6, -4.6, 5.4, -0.4, 0, 3.3));
    ctx.fill();
  }
  ctx.restore();
}
// Plakietka z podpisem na karcie wieży; zwraca szerokość. mier – tylko szerokość, bez rysowania
function rolaPlak(k, x, y, mier) {
  const [n, c] = ROLE[rolaW(k)];
  ctx.font = TDF(800, 10);
  const w = ctx.measureText(n).width + 24;
  if (mier) return w;
  ctx.fillStyle = c;
  rr(x, y, w, 15, 7.5);
  ctx.fill();
  rolaIko(k, x + 8.5, y + 7.5, 5.2);
  tdDataText(n, x + 17, y + 11, TDF(800, 10), "#FFFFFF");
  return w;
}

// ---------- karta wieży ----------
// Pasek „na tę falę”: [tekst, 1 / 0 / -1] albo null. Stwory fali mają różne żywioły, więc liczy się średnia
// w – wieża na mapie (z farbą kupca) albo null
function zyPasekTxt(k, w) {
  const l = w ? zyWM(w) : zyW(k),
    skl = zyTeraz(),
    m = zyOcena(l, skl);
  if (!m) {
    // na tę falę zwyczajna: na co jest mocna w ogóle
    const na = ZY_ST.filter((z) => zyMocL(l, z) > 0).map((z) => ZY[z].d);
    return na.length ? ["Mocna na stwory " + zyLaczZ(na), 0] : null;
  }
  const naj = skl.filter(([z]) => zyMocL(l, z) === m).map(([z]) => ZY[z].b);
  return [`Fala ${zyNr()}: ${m > 0 ? "mocna" : "słaba"} na ${zyLaczZ(naj.slice(0, 2))}`, m];
}
function zyPasek(p, x, y, w) {
  ctx.fillStyle = p[1] > 0 ? "#DDF4E6" : p[1] ? "#FDE3EC" : TDUI.soft || "#EFE8FA";
  rr(x, y + 1, w, 17, 7);
  ctx.fill();
  if (p[1]) zyStrzalka(p[1], x + 10, y + 9.5, 5.4);
  tdDataText(p[0], x + (p[1] ? 20 : 8), y + 13, TDF(800, 9.5), p[1] > 0 ? "#1F7A4B" : p[1] ? "#B83468" : TDUI.title, "left", w - (p[1] ? 26 : 16));
}

// ---------- fala ----------
// Znaczki głównych żywiołów przy liczniku fali: sam obrazek. Okienko otwiera podpisany przycisk „Żywioły” w zapowiedzi fali (26g)
function zyPrzyFali(x, y) {
  const l = zyGlowne(zyTeraz());
  l.forEach((z, i) => zyIko(z, x - 15 * (l.length - 1 - i), y, 5.2));
}
function zyBaner() {
  if (TD.mode !== "build" || !(TD.zyB > 0) || TD.msg || TD.menu || TD.merge || TD.swTip > 0 || kartCzeka()) return;
  const skl = zyTeraz(),
    l = zyGlowne(skl);
  if (!l.length) return;
  const naj = zyNajlepsze(skl),
    t1 = `Fala ${zyNr()}: ${l.length > 1 ? "głównie stwory" : "stwory"} ${zyLaczZ(l.map((z) => ZY[z].d))}`,
    t2 = naj.length ? `Najmocniej biją: wieże ${zyLaczZ(naj.map((z) => ZY[z].d))}` : "Żaden żywioł nie jest wyraźnie najlepszy",
    a = Math.min(1, (8 - TD.zyB) / 0.3, TD.zyB / 0.5);
  ctx.save();
  ctx.globalAlpha = Math.max(0, a);
  ctx.font = TDF(900, 14.5);
  const w1 = ctx.measureText(t1).width;
  ctx.font = TDF(700, 11.5);
  const w = Math.max(w1, ctx.measureText(t2).width) + 44 + 24 * l.length + 62, // 62 – napis „Więcej”
    x = VW / 2 - w / 2,
    y = uiPodRzad(x, kupDymekY()),
    tx = x + 24 + 24 * l.length;
  uiSlab(x, y, w, 44, 16);
  ctx.fillStyle = ZY[l[0]].cl;
  rr(x + 5, y + 5, tx - x - 12, 34, 12);
  ctx.fill();
  l.forEach((z, i) => zyIko(z, x + 21 + 24 * i, y + 22, 8.5));
  tdDataText(t1, tx, y + 19, TDF(900, 14.5), TDUI.title);
  tdDataText(t2, tx, y + 35, TDF(700, 11.5), TDUI.text);
  tdBtn(x + w - 66, y + 10, 56, 24, "Więcej", () => zyOkno(), { fs: 11 }); // widać, że napis można dotknąć
  ctx.restore();
  TDui.push({ x, y, w, h: 44, fn: () => zyOkno() });
}
// Okienko „Żywioły” ma dwa widoki: „Co bije co” (zyKolo) i „Tabela” (zyTabela); „Ta fala” usunięta na prośbę użytkowniczki 26.12.2026. Wszędzie ten sam układ: znaczek z nazwą żywiołu, bez obrazków wież
// Żywioły wież zz ze znaczkiem i nazwą; dwa – jeden pod drugim, trzeci obok (wys – odstęp wierszy, 0 – wszystko w jednym rzędzie)
function zyNazwy(zz, x, cy, wys, c) {
  let px = x;
  zz.forEach((z, i) => {
    const kx = wys ? x + (i > 1 ? 66 : 0) : px,
      ky = wys && zz.length > 1 ? cy + wys * ((i % 2) - 0.5) : cy;
    zyIko(z, kx + 7, ky, 5);
    tdDataText(ZY[z].N, kx + 18, ky + 4, TDF(800, 11.5), c);
    px += 28 + ctx.measureText(ZY[z].N).width;
  });
}
function zyNaglowki(xn, xm, xs, y, l, o = "") {
  tdDataText(l, xn, y, TDF(800, 11), TDUI.sub);
  tdDataText(`Podatne na (${zyPct(1)}${o})`, xm, y, TDF(800, 11), "#1F7A4B");
  tdDataText(`Odporne na (${zyPct(-1)}${o})`, xs, y, TDF(800, 11), "#B83468");
}
// Koło „co bije co” (strona w „Jak grać” i okienko „Żywioły”, pomysł użytkowniczki 26.12.2026). Strzałki biorą się z ZY[…].slab: od żywiołu wieży
// do żywiołu stwora, kolor przechodzi z jednego w drugi; gdy dwa żywioły biją się nawzajem, strzałka ma dwa groty.
// ZY_KOLO – miejsca dobrane tak, żeby strzałki szły tylko między sąsiadami
const ZY_KOLO = { woda: [-0.5, -1], grom: [0.5, -1], wiatr: [1, 0], ziemia: [0.5, 1], lod: [-0.5, 1], ogien: [-1, 0] };
function zyKolo(x, y, w, bot) {
  const cx = x + w / 2,
    cy = (y + bot) / 2 - 5,
    kx = Math.min(196, w / 2 - 42),
    ky = (bot - y) / 2 - 29,
    P = (z) => [cx + ZY_KOLO[z][0] * kx, cy + ZY_KOLO[z][1] * ky],
    grot = (px, py, a, c) => {
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(a);
      ctx.fillStyle = ctx.strokeStyle = c;
      ctx.lineWidth = 3;
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(-1.5, 0);
      ctx.lineTo(-12, -7);
      ctx.lineTo(-12, 7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };
  // jasna plama pod kołem
  ctx.fillStyle = "#F4EFFC";
  ctx.beginPath();
  Object.values(ZY_KOLO).forEach(([a, b]) => ctx.lineTo(cx + a * kx, cy + b * ky));
  ctx.closePath();
  ctx.fill();
  ZY_ST.forEach((z) =>
    ZY[z].slab.forEach((q) => {
      const obie = !!ZY[q].slab && ZY[q].slab.includes(z);
      if (obie && q > z) return; // parę rysuje się raz
      const [ax, ay] = P(q),
        [bx, by] = P(z),
        a = Math.atan2(by - ay, bx - ax),
        c = Math.cos(a),
        d = Math.sin(a),
        oa = 29 + (q === "wiatr" ? 26 : 11) * Math.max(0, d), // pod znaczkiem jest nazwa, więc strzałka w dół zaczyna się dalej
        ob = 29 + (z === "wiatr" ? 26 : 11) * Math.max(0, -d), // „Powietrze” to najdłuższa nazwa
        x1 = ax + oa * c,
        y1 = ay + oa * d,
        x2 = bx - ob * c,
        y2 = by - ob * d,
        g = ctx.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0, ZY[q].c);
      g.addColorStop(1, ZY[z].c);
      ctx.strokeStyle = g;
      ctx.lineWidth = 6;
      ctx.lineCap = obie ? "butt" : "round";
      ctx.beginPath();
      ctx.moveTo(x1 + (obie ? 11 * c : 0), y1 + (obie ? 11 * d : 0));
      ctx.lineTo(x2 - 11 * c, y2 - 11 * d);
      ctx.stroke();
      grot(x2, y2, a, ZY[z].c);
      if (obie) grot(x1, y1, a + Math.PI, ZY[q].c);
    }),
  );
  for (const z in ZY_KOLO) {
    const [px, py] = P(z);
    ctx.fillStyle = UI.edge;
    circ(px, py + 2.6, 23);
    ctx.fillStyle = ZY[z].c;
    circ(px, py, 23);
    ctx.fillStyle = ZY[z].cl;
    circ(px, py, 19.5);
    zyIko(z, px, py - 2.5, 10.5);
    // nazwa na tabliczce, która zachodzi na znaczek
    ctx.font = TDF(900, 11.5);
    const tw = ctx.measureText(ZY[z].N).width + 16;
    uiPlaska(px - tw / 2, py + 15, tw, 17, 8.5, "#FFFFFF", UI.edge, 1.6);
    tdDataText(ZY[z].N, px, py + 27.5, TDF(900, 11.5), TDUI.title, "center");
  }
  tdDataText("wieża → stwór podatny na nią", cx, cy + 0, TDF(800, 12), TDUI.title, "center", 2 * kx - 70);
  const o = `${zyPct(1)} obrażeń`;
  ctx.font = TDF(900, 13);
  const ow = ctx.measureText(o).width + 22;
  ctx.fillStyle = "#DDF4E6";
  rr(cx - ow / 2, cy + 8, ow, 20, 10);
  ctx.fill();
  tdDataText(o, cx, cy + 22.5, TDF(900, 13), "#1F7A4B", "center");
}
// Wszystkie żywioły (w encyklopedii jest zyTabelaStw)
function zyTabela(x, y, w) {
  zyNaglowki(x + 24, x + 130, x + 292, y + 54, "Stwory", " obrażeń");
  ZY_ST.forEach((z, i) => {
    const by = y + 60 + 38 * i;
    ctx.fillStyle = ZY[z].cl;
    rr(x + 14, by, w - 28, 34, 11);
    ctx.fill();
    zyIko(z, x + 34, by + 17, 7.5);
    tdDataText(ZY[z].N, x + 50, by + 21.5, TDF(900, 13), TDUI.title);
    zyNazwy(ZY[z].slab, x + 130, by + 17, 0, "#1F7A4B");
    zyNazwy(ZY[z].odp, x + 292, by + 17, 0, "#B83468");
  });
}
// Encyklopedia: przy każdym żywiole wszystkie jego stwory (niepoznane jako cienie) oraz mocne i słabe wieże („Co i jak?” → Stwory → „Na co podatne”)
function zyTabelaStw(x, y, w) {
  const xm = x + w - 232,
    xs = x + w - 112;
  tdDataText("Stwory", x + 104, y + 12, TDF(800, 11), TDUI.sub);
  tdDataText(`Podatne na (${zyPct(1)})`, xm, y + 12, TDF(800, 11), "#1F7A4B");
  tdDataText(`Odporne na (${zyPct(-1)})`, xs, y + 12, TDF(800, 11), "#B83468");
  ZY_ST.forEach((z, i) => {
    const by = y + 18 + 41 * i,
      cy = by + 19,
      l = Object.keys(ZY_S).filter((t) => ZY_S[t] === z),
      krok = Math.min(40, (xm - x - 112) / l.length);
    ctx.fillStyle = ZY[z].cl;
    rr(x, by, w, 38, 11);
    ctx.fill();
    zyIko(z, x + 20, cy, 8);
    tdDataText(ZY[z].N, x + 38, cy + 4.5, TDF(900, 12.5), TDUI.title);
    l.forEach((t, j) => {
      const px = x + 104 + krok * (j + 0.5),
        b = TD_EN[t].boss;
      if (TD_ALBUM.seen[t]) {
        tdFoeIcon(t, px, cy + (b ? 6 : { par: 7, bal: 4 }[t] || 3), b ? 0.45 : tdFarFoe(t) ? 0.72 : t === "par" ? 0.8 : 0.92);
        TDui.push({ x: px - krok / 2, y: by, w: krok, h: 38, fn: () => tdRulesCard(t) });
      } else ctx.drawImage(tdSil(t, "rgba(120,108,160,.45)"), px - 29, cy + 3 - 58 * 0.575, 58, 58);
    });
    const wie = (q, wx, c) =>
      q.forEach((k, j) => {
        // dwa w kolumnie, trzeci obok
        const kx = wx + (j > 1 ? 54 : 0),
          ky = cy + (q.length > 1 ? 17 * (j % 2) - 8.5 : 0);
        zyIko(k, kx + 7, ky, 4.8);
        tdDataText(ZY[k].N, kx + 18, ky + 4, TDF(800, 11), c);
      });
    wie(ZY[z].slab, xm, "#1F7A4B");
    wie(ZY[z].odp, xs, "#B83468");
  });
}
// Na dole karty na liście stworów (29e): domena stwora, czyli jego żywioł – znaczek z nazwą w kolorze żywiołu (pomysł użytkowniczki, 25.12.2026).
// Odrzucone: rząd małych znaczków ze strzałkami („nie widać, gdzie co jest i dlaczego są”). Na co stwór jest podatny, mówi jego karta i strona „Na co podatne”
const ZY_DOM = 23; // wysokość pola
function zyDomena(t, x, y, w) {
  const z = zyStwora(t);
  ctx.fillStyle = z ? ZY[z].cl : "#EFEAF6";
  rr(x, y, w, ZY_DOM, 9);
  ctx.fill();
  if (!z) return tdDataText("bez żywiołu", x + w / 2, y + 15, TDF(800, 10), TDUI.sub, "center", w - 6);
  ctx.font = TDF(900, 10);
  const x0 = x + (w - ctx.measureText(ZY[z].N).width - 15) / 2; // „Powietrze” musi się zmieścić w najwęższej karcie
  zyIko(z, x0 + 5, y + ZY_DOM / 2, 4.6);
  tdDataText(ZY[z].N, x0 + 15, y + 15, TDF(900, 10), TDUI.title);
}
// W okienku „Nowy stwór!” (29e): dwa wiersze słowami
function zyWrazlTxt(t, x, y, w) {
  const z = ZY[zyStwora(t)];
  if (!z) return;
  const nazwy = (l) => l.map((q) => ZY[q].b).join(", ");
  zyStrzalka(1, x + 6, y - 3.5, 4.6);
  tdDataText("Podatny na: " + nazwy(z.slab), x + 15, y, TDF(800, 10), "#1F7A4B", "left", w - 15);
  zyStrzalka(-1, x + 6, y + 11.5, 4.6);
  tdDataText("Odporny na: " + nazwy(z.odp), x + 15, y + 15, TDF(800, 9), "#B83468", "left", w - 15);
}
function zyOknoDraw() {
  if (!TD_ZYW.open) return;
  if (!TD.L) return void (TD_ZYW.open = false);
  TDui = [];
  const v = TD_ZYW.wid,
    tr = 252, // gdzie kończy się treść
    w = Math.min(VW - 24, 500),
    h = tr + 56,
    x = (VW - w) / 2,
    y = (VH - h) / 2 + 8;
  ctx.fillStyle = "rgba(46,42,85,.45)";
  ctx.fillRect(0, 0, VW, VH);
  TDui.push({ x: 0, y: 0, w: VW, h: VH, fn: zyZamknij }, { x, y, w, h, fn: null });
  uiWindow(x, y, w, h, "Żywioły", "", zyZamknij);
  if (v === "kolo") zyKolo(x + 14, y + 36, w - 28, y + tr + 2);
  else zyTabela(x, y, w);
  const bw = (w - 28 - 6) / 2;
  [
    ["kolo", "Co bije co"],
    ["tabela", "Tabela"],
  ].forEach(([k, n], i) => tdBtn(x + 14 + (bw + 6) * i, y + tr + 12, bw, 28, n, () => ((TD_ZYW.wid = k), tdSfx("tap")), { violet: k === v, soft: 1, fs: 12 }));
}
// „Co bije co”: stały przycisk pod rzędem „Obrażenia” (prośba użytkowniczki, 26.12.2026: „żeby pod ręką było”); po 20. fali sama ikona
UI_ICO.kolo = () => {
  ctx.save();
  ctx.strokeStyle = ctx.fillStyle;
  ctx.lineWidth = 2.6;
  ctx.lineCap = "butt";
  for (let i = 0; i < 2; i++) {
    ctx.beginPath();
    ctx.arc(0, 0, 5.4, 0.35, 2.5);
    ctx.stroke();
    skyEnPoly(ctx.fillStyle, [-7.9, 1.2, -1.6, 3.4, -6.6, 7.2]);
    ctx.rotate(Math.PI);
  }
  ctx.restore();
};
// Gdy na mapie tuż pod nim jest kamienny krąg (Burzowa), przycisk staje jako pierwszy w rzędzie, żeby nie zakrywać „+”. Woła tdHUD przed resztą rzędu
let ZY_KOLO_R = ["", false]; // [mapa i ekran, czy w rzędzie]
function zyKoloBtn() {
  const R = UI_RZAD;
  R.kolo = 0;
  if ((TD.mode !== "build" && TD.mode !== "wave") || TD.menu || TD.merge) return;
  const id = [TD.L.id, VW, VH, TD.inf].join();
  if (ZY_KOLO_R[0] !== id) {
    const f = tdTf(),
      pr = TD.inf ? 50 : 126;
    ZY_KOLO_R = [id, tdPads().some((q) => Math.abs(f.my + q.y * f.sc - 92) < 26 && f.mx + q.x * f.sc > -20 && f.mx + q.x * f.sc < pr)];
  }
  if (ZY_KOLO_R[1]) return uiRzadBtn("kolo", "Co bije co", () => zyOkno("kolo"));
  const x = R.x;
  R.y += 31;
  uiRzadBtn("kolo", "Co bije co", () => zyOkno("kolo"));
  R.kolo = R.x;
  R.x = x;
  R.y -= 31;
}

// ---------- Piecyk ----------
const SKY_PIE_C = { l: "#C9F5E6", s: "#86DDC4", d: "#4FB398", dd: "#36917A", g: "#F4C74F", gD: "#D9A531" };
const SKY_PIE_H = [18, 20, 22, 23], // wysokość pieca
  SKY_PIE_K = [9, 11, 12, 13]; // wysokość komina
const skyPieWylot = (lv) => SKY_TW_K * (-3 - SKY_PIE_H[lv] - 2 - SKY_PIE_K[lv]); // skąd wylatuje żar
function skyPieKwiat(x, y, s) {
  ctx.fillStyle = "#FFFFFF";
  for (const [a, b] of [
    [1.1, 0],
    [-1.1, 0],
    [0, 1.1],
    [0, -1.1],
  ])
    circ(x + a * s, y + b * s, 0.85 * s);
  ctx.fillStyle = "#F4C74F";
  circ(x, y, 0.7 * s);
}
function skyIskra(x, y, s) {
  ctx.fillStyle = "#FFB23E";
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 ? s * 0.38 : s,
      a = (i * Math.PI) / 4;
    ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a));
  }
  ctx.fill();
  ctx.fillStyle = "#FFF6CF";
  circ(x, y, s * 0.3);
}
// Okrągłe drzwiczki z żarem; g – jak mocno się żarzy 0…1
function skyPieOkno(x, y, r, g, t) {
  const C = SKY_PIE_C;
  ctx.fillStyle = C.gD;
  circ(x, y, r + 1.6);
  ctx.fillStyle = C.g;
  circ(x - 0.3, y - 0.3, r + 1.1);
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 6.283);
  ctx.fillStyle = "#8E2F2A";
  ctx.fill();
  ctx.clip();
  ctx.fillStyle = g > 0.4 ? "#FF7A3E" : "#E8562F";
  circ(x, y + r * 0.15, r * 0.86);
  const f = 0.5 * Math.sin(7 * t);
  zyPlomien(x - r * 0.4, y + r, r * (1.35 + 0.5 * g) + f, "#FF9A3C");
  zyPlomien(x + r * 0.45, y + r, r * (1.2 + 0.5 * g) - f, "#FF9A3C");
  zyPlomien(x, y + r, r * (1.05 + 0.6 * g) + f, "#FFDC66");
  ctx.restore();
  ctx.strokeStyle = C.gD;
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(x - r, y);
  ctx.lineTo(x + r, y);
  ctx.moveTo(x, y - r);
  ctx.lineTo(x, y + r);
  ctx.stroke();
}
// Zakręcony komin od (x, y) w górę o h; zwraca [x, y] wylotu
function skyPieKomin(x, y, h, w) {
  const C = SKY_PIE_C,
    x2 = x + 8 * (w / 5);
  ctx.lineCap = "round";
  for (const [c, lw, dx] of [
    [C.dd, w, 0],
    [C.s, w * 0.62, -w * 0.12],
    [C.l, w * 0.22, -w * 0.24],
  ]) {
    ctx.strokeStyle = c;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(x + dx, y);
    ctx.bezierCurveTo(x + dx, y - h * 0.75, x2 + dx, y - h * 0.3, x2 + dx, y - h);
    ctx.stroke();
  }
  ctx.lineCap = "butt";
  ctx.fillStyle = C.g;
  rr(x2 - w * 0.8, y - h - 2.6, w * 1.6, 3, 1.2);
  ctx.fill();
  ctx.fillStyle = C.gD;
  rr(x2 + w * 0.15, y - h - 2.6, w * 0.65, 3, 1.2);
  ctx.fill();
  return [x2, y - h - 2.4];
}
// Piecyk: miętowe kafle w białe kwiatki, żar za okrągłym okienkiem, zakręcony komin pluje iskrami.
// Poziomy: 1 – niski; 2 – wyższy, złota opaska i drewienka; 3 – większe okienko i drugi komin; 4 – złota obręcz z iskrami. Ładowanie: żar jaśnieje.
SKY_TW.pie = (x0, y0, lv, anim, charge) => {
  const C = SKY_PIE_C,
    t = CALM ? 0 : T + (x0 % 7),
    H = SKY_PIE_H[lv],
    g = Math.max(anim, charge),
    W = 10 + 0.4 * lv;
  ctx.save();
  ctx.translate(x0, y0);
  ctx.scale(SKY_TW_K, SKY_TW_K);
  for (const s of [-1, 1]) {
    ctx.fillStyle = s < 0 ? C.g : C.gD;
    rr(s * 6.8 - 1.6, -3, 3.2, 4, 1.2);
    ctx.fill();
  }
  if (lv >= 2) skyPieKomin(-7, -2 - H, SKY_PIE_K[lv] * 0.45, 3);
  const [kx, ky] = skyPieKomin(-2.5, -2 - H, SKY_PIE_K[lv], 5);
  // kafle: ciemny bok, środek, jasny lewy brzeg
  ctx.fillStyle = C.d;
  rr(-W, -2 - H, 2 * W, H, 3.6);
  ctx.fill();
  ctx.fillStyle = C.s;
  rr(-W, -2 - H, 1.45 * W, H, 3.6);
  ctx.fill();
  ctx.fillStyle = C.l;
  rr(-W, -2 - H, 0.42 * W, H, 2.4);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.6)";
  for (const q of [0.33, 0.67]) ctx.fillRect(-W + 0.6, -2 - H * q, 2 * W - 1.2, 0.7);
  for (const s of [-1, 1]) (skyPieKwiat(s * (W - 2.7), -5.2, 1), skyPieKwiat(s * (W - 2.7), -H + 1, 1));
  for (const [q, on] of [
    [-2 - H, 1],
    [-3.6, lv >= 1],
  ]) {
    if (!on) continue;
    ctx.fillStyle = C.g;
    rr(-W - 1.2, q - 1.6, 2 * W + 2.4, 2.8, 1.3);
    ctx.fill();
    ctx.fillStyle = C.gD;
    rr(W * 0.45, q - 1.6, W * 0.55 + 1.2, 2.8, 1.3);
    ctx.fill();
  }
  skyPieOkno(0, -2.5 - H * 0.5, [5, 5.4, 6.4, 6.6][lv], g, t);
  // drewienka przy piecu
  if (lv >= 1)
    for (const [x, y] of [[-13, 0], [-13, -3.4], ...(lv >= 2 ? [[-13, -6.8]] : [])]) {
      ctx.fillStyle = "#8A5A3C";
      rr(x - 3.4, y - 3, 6.8, 3, 1.4);
      ctx.fill();
      ctx.fillStyle = "#E8C08E";
      ell(x + 2.6, y - 1.5, 1.2, 1.4);
    }
  // ogień z komina i iskry
  zyPlomien(kx, ky + 1, 5 + 0.7 * lv + 6 * anim + 0.6 * Math.sin(8 * t), "#FF8F36");
  zyPlomien(kx, ky + 1, 3 + 3 * anim, "#FFE07A");
  const ry = -H - 4,
    isk = (przod) => {
      for (let i = 0; i < 3; i++) {
        const a = 1.4 * t + (i * 6.283) / 3;
        if (Math.sin(a) >= 0 === przod) skyIskra(16 * Math.cos(a), ry + 5 * Math.sin(a), 2.4);
      }
    };
  if (lv >= 3) {
    isk(false);
    for (const [c, a, b] of [
      [C.g, Math.PI * 0.78, Math.PI * 1.02],
      [C.gD, -0.02 * Math.PI, Math.PI * 0.22],
    ]) {
      ctx.strokeStyle = c;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, ry, 16, 5, 0, a, b);
      ctx.stroke();
    }
    isk(true);
  } else if (!CALM)
    for (let i = 0; i < 2; i++) {
      const p = (0.6 * t + i * 0.5) % 1;
      ctx.globalAlpha = 1 - p;
      skyIskra(kx + 5 * Math.sin(3 * p + i * 3), ky - 6 - 10 * p, 1.5);
      ctx.globalAlpha = 1;
    }
  ctx.restore();
};
SKY_MIX_P.mie = { sL: "#FFC2A6", s: "#F58A5E", sD: "#D3653F", sDD: "#A94A2C", b: "#F4C74F", bD: "#D9A531", c: "#FFE48A", cD: "#F6B93A", cDD: "#DB9220", cL: "#FFFBE2" };
SKY_MIX_P.gej = { sL: "#CDEBFA", s: "#6FB7E6", sD: "#4A90C8", sDD: "#356F9F", b: "#FFFFFF", bD: "#DCEBF6", c: "#8FDDF9", cD: "#4FA8E6", cDD: "#2F7FC8", cL: "#F2FDFF" };
// Smoczy miech: skórzany miech z rogiem jak smocza paszcza, z której bucha płomień
SKY_TW.mie = skyMixTw("mie", (y, lv, anim, charge, t, sd, w) => {
  const s = Math.cos(w.aim || 0) < 0 ? -1 : 1,
    q = 1 + 0.12 * (charge - anim);
  ctx.save();
  ctx.scale(s, 1);
  ctx.translate(-2, y - 9);
  for (let i = 0; i < 4; i++) skyEl(i % 2 ? "#36917A" : "#86DDC4", -6 + 3.4 * i * q, 0, 3.2, 8.4 - i * 0.9);
  skyEl("#D9A531", -9.4, 0, 2, 9);
  skyEl("#F4C74F", -9.8, 0, 1.5, 8.6);
  // głowa smoka: pysk, rogi, oko
  skyEnPoly("#F4C74F", [6, -5, 3, -12, 9, -6.5]);
  skyEnPoly("#D9A531", [9, -5.4, 8, -11.5, 12, -6]);
  ctx.fillStyle = "#4FB398";
  rr(4.6, -6.6, 14, 12.4, 5);
  ctx.fill();
  ctx.fillStyle = "#86DDC4";
  rr(4.6, -6.6, 13, 8, 4);
  ctx.fill();
  ctx.fillStyle = "#8E2F2A";
  rr(12.6, 0.2, 6.6, 3.4, 1.6);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  circ(10.4, -3, 1.9);
  ctx.fillStyle = "#3B3550";
  circ(10.9, -2.9, 1);
  ctx.translate(18.5, 2.2);
  ctx.rotate(Math.PI / 2);
  const f = 5 + 0.8 * lv + 11 * anim + 0.8 * Math.sin(9 * t + sd);
  zyPlomien(0, 0, f, "#FF8F36");
  zyPlomien(0, 0, f * 0.6, "#FFE07A");
  ctx.restore();
});
// Gejzer: kamienna misa z gorącą wodą, słup pary, w środku lodowy kryształ
SKY_TW.gej = skyMixTw("gej", (y, lv, anim, charge, t, sd) => {
  const h = 13 + 1.5 * lv + 9 * anim;
  skyEl("#4A6E8F", 0, y - 0.5, 11, 4.6);
  skyEl("#86A9C6", -0.6, y - 1.6, 10.6, 4.2);
  skyEl("#FF9A4D", 0, y - 1.8, 8.6, 3);
  skyEl("#8FDDF9", 0, y - 2.2, 7.4, 2.4);
  ctx.fillStyle = "rgba(143,221,249,.95)";
  ctx.beginPath();
  ctx.moveTo(-4, y - 2);
  ctx.quadraticCurveTo(-1.6, y - h * 0.6, -3.4, y - h);
  ctx.lineTo(3.4, y - h);
  ctx.quadraticCurveTo(1.6, y - h * 0.6, 4, y - 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.75)";
  rr(-1.4, y - h, 1.6, h - 3, 0.8);
  ctx.fill();
  for (const [dx, dy, r] of [
    [-5.6, 0, 4.2],
    [5.4, 0.6, 4],
    [0, -3, 5.6],
    [-2.6, -7.4, 3.4],
    [3.4, -8, 2.8],
  ])
    skyEl(dy < -5 ? "#FFFFFF" : "#EAF8FF", dx, y - h + dy + (CALM ? 0 : 0.8 * Math.sin(2.4 * t + dx + sd)), r, r * 0.92);
  for (const s of [-1, 1]) (ctx.save(), ctx.translate(s * 9.4, y - 1), ctx.rotate(s * 0.3), (SKY_TWC = SKY_MIX_P.gej), skyTwShard(0, 0, 0.9 + 0.1 * lv, 0), ctx.restore());
});
// Żar w locie (tdDrawShots, 26c)
function skyZar(s) {
  ctx.fillStyle = "rgba(255,160,70,.35)";
  circ(0, 0, 6.5);
  ctx.fillStyle = "#F9743C";
  circ(0, 0, 3.8);
  ctx.fillStyle = "#FFDC66";
  circ(-0.6, -0.6, 2);
}
// iskra przeskakująca z (x, y) do (x2, y2)
function skyIskraLot(g) {
  const p = g.t / g.max;
  skyIskra(g.x + (g.x2 - g.x) * p, g.y + (g.y2 - g.y) * p - 14 * Math.sin(Math.PI * p), 4.5);
}
// Smoczy miech: jęzor ognia od pyska do celu
function skyZion(g, p) {
  const q = Math.min(1, p * 2.2),
    a = 1 - p;
  for (let i = 1; i <= 6; i++) {
    const f = (i / 6) * q,
      r = 3 + g.r * 0.62 * f;
    ctx.fillStyle = `rgba(${i % 2 ? "255,143,54" : "255,208,96"},${0.55 * a})`;
    circ(g.x + (g.x2 - g.x) * f, g.y + (g.y2 - g.y) * f, r);
  }
}
// Gejzer: słup pary i kłęby u góry
function skyPara(g, p) {
  const h = 52 * Math.sin(Math.PI * Math.min(1, p * 1.3)),
    a = 1 - p;
  ctx.fillStyle = `rgba(214,242,255,${0.45 * a})`;
  ell(g.x, g.y + 3, g.r * (0.6 + 0.4 * p), g.r * (0.6 + 0.4 * p) * 0.45);
  ctx.fillStyle = `rgba(143,221,249,${0.75 * a})`;
  ctx.beginPath();
  ctx.moveTo(g.x - 9, g.y + 4);
  ctx.quadraticCurveTo(g.x - 3, g.y - h / 2, g.x - 6, g.y - h);
  ctx.lineTo(g.x + 6, g.y - h);
  ctx.quadraticCurveTo(g.x + 3, g.y - h / 2, g.x + 9, g.y + 4);
  ctx.fill();
  ctx.fillStyle = `rgba(255,255,255,${0.85 * a})`;
  for (const [dx, dy, r] of [
    [-7, 2, 6],
    [7, 1, 6],
    [0, -5, 8],
  ])
    circ(g.x + dx * (1 + 0.5 * p), g.y - h + dy, r);
}
