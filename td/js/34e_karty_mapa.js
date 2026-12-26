// 34e_karty_mapa.js — Little Bean Defense: karty nagród (34b) widoczne na mapie i na karcie wieży (prośba użytkowniczki, 26.12.2026:
// „nie widzę wizualnie tej karty na mapie… nieinwazyjnie, ale żeby się odznaczały”). Karta, która działa w jednym miejscu, ma tam swój znak:
// miód na drodze (miodRys), chmurki nad bramą i przedmioty pod bazą (kartMapaRys), gwiazda nad wieżą (kartGwiazda), poświata złotego stwora (kartZlotyRys).
// Karta, która wzmacnia wieże, jest wpisana na karcie wieży (kartWiezyTxt i prDodaj). Nowa karta: zdecyduj, które z tych miejsc jest jej.
// Woła: tdDynamic (26c), tdEnemyMap (26b), prWiersze (37), oblBtn (34d).

// ---------- „Miodowa droga”: miód na ostatniej ćwiartce trasy ----------
let MIOD_A = 0.3; // krycie całości: miód ma być delikatny (użytkowniczka, 25.12.2026: „30%, albo 20%”; przy 20% znika na Ogrodzie, 50–60% za mocne)
const MIOD_W = 27; // szerokość miodu; droga ma ok. 40 px, brzeg z kamieni zostaje wolny
let MIOD_C = { id: "" };
// Punkt trasy R w odległości d od początku: [x, y, kąt]
function trasaPkt(R, d) {
  const P = R.pts;
  let i = 0;
  while (i < P.length - 2 && d > P[i + 1].d) i++;
  const a = P[i],
    b = P[i + 1],
    f = Math.max(0, Math.min(1, (d - a.d) / Math.max(1e-4, b.d - a.d)));
  return [a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f, Math.atan2(b.y - a.y, b.x - a.x)];
}
// Rysowany raz do pamięci jako pełny kolor, na mapę idzie przezroczysty: nakładające się plamy nie ciemnieją
function miodObraz() {
  const k = Math.min(3, S * dpr),
    id = [TD.L.id, k].join();
  if (MIOD_C.id === id) return MIOD_C;
  const c = document.createElement("canvas"),
    sav = ctx,
    r = tdRng(77),
    trasy = [TD.routeA, TD.routeB].filter(Boolean);
  c.width = Math.round(TD_W * k);
  c.height = Math.round(TD_H * k);
  ctx = c.getContext("2d");
  ctx.scale(k, k);
  ctx.lineJoin = ctx.lineCap = "round";
  // brzeg z falujących plam: te same miejsca dla ciemnego spodu i jasnego wierzchu
  const plamy = [];
  for (const R of trasy)
    for (let d = 0.75 * R.len; d < R.len; d += 13 + 9 * r()) {
      const [x, y, a] = trasaPkt(R, d);
      for (const s of [-1, 1]) {
        const o = s * (MIOD_W / 2 - 8 + 2 * r());
        plamy.push([x - o * Math.sin(a), y + o * Math.cos(a), 7.5 + 2 * r()]);
      }
    }
  const smuga = (R, w, od, do_) => {
    ctx.lineWidth = w;
    ctx.beginPath();
    for (let d = od; d <= do_; d += 5) ctx.lineTo(...trasaPkt(R, d).slice(0, 2));
    ctx.stroke();
  };
  for (const [kol, g, dy] of [
    ["#C77A12", 1.6, 1.4],
    ["#F5AE2B", 0, 0],
  ]) {
    ctx.save();
    ctx.translate(0, dy);
    ctx.fillStyle = ctx.strokeStyle = kol;
    for (const R of trasy) smuga(R, MIOD_W - 4 + 2 * g, 0.75 * R.len + 6, R.len);
    for (const [x, y, q] of plamy) circ(x, y, q + g);
    // jęzor na początku: miód rozlewa się nierówno
    for (const R of trasy)
      for (const [dd, o, q] of [
        [-9, -6, 5],
        [-15, 3, 4.2],
        [-24, -3, 2.6],
      ]) {
        const [x, y, a] = trasaPkt(R, 0.75 * R.len + dd);
        circ(x - o * Math.sin(a), y + o * Math.cos(a), q + g);
      }
    ctx.restore();
  }
  for (const R of trasy) {
    // plastry i połysk
    for (let d = 0.75 * R.len + 16; d < R.len - 20; d += 34) {
      const [x, y, a] = trasaPkt(R, d);
      ctx.strokeStyle = "#FFD66B";
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) ctx.lineTo(x + 6.5 * Math.cos(1.0472 * i), y + 6.5 * Math.sin(1.0472 * i));
      ctx.closePath();
      ctx.stroke();
      ctx.strokeStyle = "#FFF0B8";
      ctx.lineWidth = 2.4;
      const p = [10, 17, 23].map((e) => trasaPkt(R, d + e)),
        o = -7;
      ctx.beginPath();
      p.forEach(([px, py, b]) => ctx.lineTo(px - o * Math.sin(b), py + o * Math.cos(b)));
      ctx.stroke();
    }
  }
  ctx = sav;
  return (MIOD_C = { id, c });
}
function miodRys() {
  if (!kar("miod")) return;
  ctx.globalAlpha = MIOD_A;
  ctx.drawImage(miodObraz().c, 0, 0, TD_W, TD_H);
  ctx.globalAlpha = 1;
}

// ---------- chmurki nad bramą ----------
// Płaska chmurka: c – kolor, d – spód
function kartChmurka(x, y, c, d) {
  for (const [k, dy] of [
    [d, 2],
    [c, 0],
  ]) {
    ctx.fillStyle = k;
    circ(x - 8, y + dy, 6);
    circ(x, y - 4 + dy, 8);
    circ(x + 8, y - 0.5 + dy, 6.5);
    rr(x - 13, y - 1 + dy, 27, 7.5, 3.7);
    ctx.fill();
  }
}
function kartBrama() {
  const [gx, gy] = TD.L.gate,
    l = ["prysz", "umowa"].filter(kar);
  l.forEach((id, i) => {
    const x = Math.max(18, Math.min(TD_W - 18, gx + 36 * (i - (l.length - 1) / 2))),
      y = gy - 66 + (CALM ? 0 : 1.5 * Math.sin(1.6 * T + 2 * i));
    if (id === "prysz") {
      // „Zimny prysznic”: pada na pierwsze 8 stworów fali, potem chmurka blednie
      const pada = TD.mode !== "wave" || (TD.spN || 0) < 8;
      ctx.globalAlpha = pada ? 1 : 0.45;
      if (pada) {
        ctx.strokeStyle = "#5DB4F0";
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        for (let j = 0; j < 4; j++) {
          const f = CALM ? 0.3 + 0.12 * j : (1.5 * T + 0.37 * j) % 1;
          ctx.globalAlpha = 1 - f;
          ctx.beginPath();
          ctx.moveTo(x - 9 + 6 * j, y + 9 + 24 * f);
          ctx.lineTo(x - 9 + 6 * j, y + 13 + 24 * f);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
      kartChmurka(x, y, "#D9F0FF", "#8CC4EC");
    } else {
      // „Umowa z burzą”: ciemna chmurka z piorunem i monetą
      skyEnPoly("#FFC93E", [x + 1, y + 4, x - 6, y + 14, x - 1.5, y + 14, x - 4, y + 22, x + 5, y + 11, x + 0.5, y + 11, x + 4, y + 4]);
      kartChmurka(x, y, "#8E7CC9", "#5B4A9A");
      ctx.fillStyle = "#D9962A";
      circ(x + 11, y + 8, 5.2);
      ctx.fillStyle = "#FFD25E";
      circ(x + 11, y + 7.3, 4.6);
    }
    ctx.globalAlpha = 1;
  });
}

// ---------- przedmioty pod bazą ----------
const KART_BAZA = {
  // „Zła droga”: drogowskaz ze strzałką z powrotem
  powr(x, y) {
    ctx.fillStyle = "#A8703F";
    rr(x - 1.8, y - 12, 3.6, 14, 1.5);
    ctx.fill();
    ctx.fillStyle = "#8A5930";
    rr(x - 11, y - 24, 22, 15.5, 4);
    ctx.fill();
    ctx.fillStyle = "#D9A066";
    rr(x - 11, y - 25.5, 22, 15, 4);
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2.3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x + 1, y - 14.5);
    ctx.arc(x + 2.4, y - 18, 3.4, Math.PI / 2, -Math.PI / 2, true);
    ctx.lineTo(x - 3, y - 21.4);
    ctx.stroke();
    skyEnPoly("#FFFFFF", [x - 7.6, y - 21.4, x - 2.6, y - 24.8, x - 2.6, y - 18]);
  },
  // „Ciepłe mleko”: kubek z parą
  mleko(x, y) {
    ctx.strokeStyle = "rgba(255,255,255,.85)";
    ctx.lineWidth = 1.8;
    ctx.lineCap = "round";
    for (const i of [-1, 1]) {
      const s = CALM ? 0 : 1.2 * Math.sin(2.4 * T + i);
      ctx.beginPath();
      ctx.moveTo(x - 1 + 3.4 * i, y - 17);
      ctx.quadraticCurveTo(x - 3 + 3.4 * i + s, y - 21, x - 1 + 3.4 * i, y - 25);
      ctx.stroke();
    }
    ctx.strokeStyle = "#E77F9E";
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(x + 7.5, y - 6.5, 3.8, -1.4, 1.4);
    ctx.stroke();
    ctx.fillStyle = "#D9678A";
    rr(x - 9, y - 13, 17, 15, 4);
    ctx.fill();
    ctx.fillStyle = "#F797B2";
    rr(x - 9, y - 14, 17, 14.5, 4);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ell(x - 0.5, y - 13, 7.4, 2.6);
    circ(x - 0.5, y - 5.6, 2.6);
  },
  // „Wszystko na atak”: tarcza z pęknięciem, bo strata żyć jest podwójna
  krucha(x, y) {
    for (const [c, d] of [
      ["#6B4FB3", 1.6],
      ["#A78BE6", 0],
    ]) {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.moveTo(x, y - 23 + d);
      ctx.quadraticCurveTo(x + 5, y - 19.5 + d, x + 10, y - 19.5 + d);
      ctx.quadraticCurveTo(x + 10.5, y - 6 + d, x, y + d);
      ctx.quadraticCurveTo(x - 10.5, y - 6 + d, x - 10, y - 19.5 + d);
      ctx.quadraticCurveTo(x - 5, y - 19.5 + d, x, y - 23 + d);
      ctx.fill();
    }
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2;
    ctx.lineJoin = "round";
    ctx.beginPath();
    [
      [1, -21.5],
      [-3, -15.5],
      [2.6, -11.5],
      [-0.6, -5],
    ].forEach(([a, b]) => ctx.lineTo(x + a, y + b));
    ctx.stroke();
  },
};
// Przesunięcie rzędu przedmiotów w bok na mapie TD.lv, żeby nie wchodził na myszkę ani na wieżę
const KART_BAZA_X = [-16, 10, 0, 34];
// Czy karta jeszcze coś da w tej fali; zużyta blednie
const kartGotowa = (id) => TD.mode !== "wave" || (id === "powr" ? !!TD.powr : id === "mleko" ? TD.lives >= (TD.zyF || 0) : true);
function kartBazaRys() {
  const [bx, by] = TD.L.base,
    l = Object.keys(KART_BAZA).filter(kar);
  l.forEach((id, i) => {
    const x = bx + (KART_BAZA_X[TD.lv] || 0) + 24 * (i - (l.length - 1) / 2),
      y = by + 52;
    ctx.globalAlpha = kartGotowa(id) ? 1 : 0.4;
    ctx.fillStyle = "rgba(50,40,100,.2)";
    ell(x, y + 1.5, 10, 3);
    KART_BAZA[id](x, y);
  });
  ctx.globalAlpha = 1;
}
function kartMapaRys() {
  if (!TD.karty || !TD.karty.length) return;
  kartBrama();
  kartBazaRys();
}

// ---------- stwory i wieże ----------
// „Złoty stwór”: złota poświata pod nim
function kartZlotyRys(e) {
  if (!e.zl) return;
  const r = TD_EN[e.t].r * tdTopK() + 9,
    y = e.y + e.off - 5,
    p = CALM ? 0.5 : 0.5 + 0.5 * Math.sin(4 * T);
  ctx.fillStyle = `rgba(255,214,84,${0.6 + 0.2 * p})`;
  circ(e.x, y, r);
  ctx.strokeStyle = "#F5AE17";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(e.x, y, r, 0, 6.283);
  ctx.stroke();
}
// „Gwiazda drużyny”: gwiazda przy wieży, która teraz strzela dwa razy szybciej (w.gwi ustawia kartAuras)
function kartGwiazda() {
  if (!kar("gwiaz")) return;
  const w = TD.towers.find((q) => q.gwi);
  if (!w) return;
  const k = tdTopK(),
    x = w.x + 19 * k,
    y = w.y - 1;
  ctx.fillStyle = "#FFFFFF";
  circ(x, y, 9);
  ctx.fillStyle = "#F2A81D";
  circ(x, y, 7.7);
  ctx.fillStyle = "#FFFFFF";
  tdStar(x, y + 0.3, 5.4);
}
// Karty, które działają na wieżę w: l – te z liczbami (zgłoszone przez prDodaj), reszta słowami. Jeden akapit na karcie wieży (prWiersze, 37)
function kartWiezyTxt(w, l) {
  if (!TD.karty || !prStrzela(w)) return l.length ? "Z kart: " + l.join(", ") : "";
  if (kar("ogien") && drzRod(w, "grom")) l.push("pioruny podpalają");
  if (kar("szron") && drzRod(w, "kry")) l.push("spowalnia o 25%");
  if (kar("podw")) l.push("co 4. strzał podwójny");
  if (kar("wiel")) l.push("+35% na zdrowe stwory");
  if (kar("panc")) l.push("pancerz o połowę słabszy");
  if (kar("dob")) l.push("dobija poniżej 12% zdrowia");
  return l.length ? "Z kart: " + l.join(", ") : "";
}
// „Miękki obłok”: serduszko na przycisku „Obłok”, dopóki w tej fali można odzyskać życie
function kartObloczek(x, y) {
  if (!kar("serce") || TD.serF || TD.lives >= TD.L.lives) return;
  ctx.fillStyle = "#FFFFFF";
  circ(x, y, 8);
  ctx.fillStyle = "#EF6C93";
  circ(x, y, 6.8);
  tdIco("heart", x, y, 0.42);
}
