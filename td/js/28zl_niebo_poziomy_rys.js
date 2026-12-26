// 28zl_niebo_poziomy_rys.js — Little Bean Defense: po czym poznać poziom wieży (wybór użytkowniczki 26.12.2026): złote liście, korona ze znakiem drogi, gwiazdki, miękki cień i poświata.
// Tyle par liści po każdej stronie, jaki poziom (1–4); od 4. korona ze znakiem wybranej drogi (wayI, 24c), na 5–7 jedna, dwie, trzy gwiazdki. Woła tdTower (26b).
const POZ_K = 1.15, // powiększenie liści
  POZ_ZL = ["#FFF0B0", "#F7CB4D", "#CF941F"]; // złoto: jasne, środek, ciemne
// ---------- znaki dróg: te same na wieży, w menu ulepszania i w Danych; x, y – środek, k – skala, c – barwa ----------
const ZNAKI = {
  // dwa / trzy strzały albo cele
  dwa: (c) => (ogC(-1.75, 0, 1.6, c), ogC(1.75, 0, 1.6, c)),
  trzy: (c) => (ogC(0, -1.6, 1.45, c), ogC(-1.8, 1.4, 1.45, c), ogC(1.8, 1.4, 1.45, c)),
  // błysk uderzenia: mocniej
  moc(c) {
    ctx.fillStyle = c;
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = i * 0.3927 - 1.571,
        r = i % 2 ? 1.7 : 3.8;
      ctx.lineTo(r * Math.cos(a), r * Math.sin(a));
    }
    ctx.fill();
  },
  // kółka: dalej albo szerzej
  sze: (c) => (ogC(0, 0, 1.1, c), ogL(c, 1, () => ctx.arc(0, 0, 2.8, 0, 6.283))),
  // dwie strzałki w lewo: cofa stwory
  cof(c) {
    for (const d of [-1.4, 1.5]) ogL(c, 1.25, () => (ctx.moveTo(d + 1, -2.3), ctx.lineTo(d - 1, 0), ctx.lineTo(d + 1, 2.3)));
  },
  // zegar: działa dłużej
  czas: (c) => (ogL(c, 1, () => ctx.arc(0, 0, 2.8, 0, 6.283)), ogL(c, 1, () => (ctx.moveTo(0, -1.7), ctx.lineTo(0, 0), ctx.lineTo(1.3, 0.6)))),
  // dwie strzałki w górę: częściej
  szyb(c) {
    for (const d of [-1.4, 1.5]) ogL(c, 1.25, () => (ctx.moveTo(-2.3, d + 1), ctx.lineTo(0, d - 1), ctx.lineTo(2.3, d + 1)));
  },
  // pauza: zatrzymuje albo mocno spowalnia
  wol: (c) => (ogR(-2.5, -2.6, 1.8, 5.2, 0.7, c), ogR(0.7, -2.6, 1.8, 5.2, 0.7, c)),
  // strzałka w dół: osłabia stwory
  osl: (c) => skyEnPoly(c, [0, 3.4, 3, 0, 1.2, 0, 1.2, -2.8, -1.2, -2.8, -1.2, 0, -3, 0]),
  // klejnot: wieża połączona (nie ma dróg)
  mix: (c) => (skyEnPoly(c, [0, -3.4, 2.9, 0, 0, 3.4, -2.9, 0]), skyEnPoly("rgba(91,63,160,.45)", [0, -3.4, 2.9, 0, 0, 3.4])),
};
function pozZnak(id, x, y, k, c) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k, k);
  ZNAKI[id](c);
  ctx.restore();
}
const pozDroga = (w) => (TD_TOWERS[w.k].wayI ? TD_TOWERS[w.k].wayI[w.lv === 4 ? 1 : 0] : "mix");
// ---------- liście ----------
// listek z jaśniejszą i ciemniejszą połową; a – kierunek, L – długość, W – szerokość, s – strona (-1 lewa, od światła)
function pozLisc(x, y, a, L, W, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  for (const [k, c] of s < 0
    ? [
        [2, POZ_ZL[0]],
        [-2, POZ_ZL[1]],
      ]
    : [
        [-2, POZ_ZL[1]],
        [2, POZ_ZL[2]],
      ]) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(L * 0.45, -W * k, L, 0);
    ctx.quadraticCurveTo(L * 0.45, 0, 0, 0);
    ctx.fill();
  }
  ctx.restore();
}
const POZ_Y = 11.6; // środek guzika i korony
// wieniec: gałązki z n parami liści wokół przodu kręgu, poniżej 4. poziomu ze złotym guzikiem
function pozWieniec(n) {
  const m = n >= 4,
    Y = POZ_Y;
  for (const s of [-1, 1]) {
    const pt = (i) => {
      const a = 1.571 - s * ((m ? 0.52 : 0.42) + i * (m ? 0.4 : 0.42));
      return [17 * Math.cos(a), 1 + 10.6 * Math.sin(a)];
    };
    ogL(POZ_ZL[2], 1.1, () => {
      for (let i = 0; i <= n; i++) ctx.lineTo(...pt(i - 0.3));
    });
    for (let i = 0; i < n; i++) {
      const [x, y] = pt(i),
        [q, r] = pt(i + 1),
        a = Math.atan2(r - y, q - x);
      pozLisc(x, y, a + s * 0.95, 7.4, 2.3, s);
      pozLisc(x, y, a - s * 0.5, 5.4, 1.7, s);
    }
  }
  if (!m) (ogC(0, Y + 0.5, 2.7, POZ_ZL[2]), ogC(0, Y, 2.6, POZ_ZL[1]), ogC(-0.6, Y - 0.6, 1.1, POZ_ZL[0]));
}
// od 4. poziomu korona z pustym medalionem; gw – gwiazdki
function pozKorona(gw) {
  const Y = POZ_Y,
    p = (d) => [-5.6, Y - 2 + d, -6.6, Y - 8 + d, -3.1, Y - 5.6 + d, 0, Y - 9.8 + d, 3.1, Y - 5.6 + d, 6.6, Y - 8 + d, 5.6, Y - 2 + d];
  skyEnPoly("#C98F22", p(1));
  skyEnPoly(POZ_ZL[1], p(0));
  skyEnPoly("#FFE796", [-5.6, Y - 2, -6.6, Y - 8, -3.1, Y - 5.6, -2, Y - 2]);
  for (const [x, y] of [
    [-6.6, -8.2],
    [0, -10],
    [6.6, -8.2],
  ])
    ogC(x, Y + y, 1.1, "#FFF4C9");
  ogC(0, Y + 1.1, 5.5, "#B97F1C");
  ogC(0, Y + 0.2, 5.3, POZ_ZL[1]);
  ogC(0, Y + 0.2, 4.4, "#5B3FA0");
  for (let i = 0; i < gw; i++) {
    const x = 8.4 * (i - (gw - 1) / 2),
      y = Y + (gw === 3 && i !== 1 ? 7.4 : 9);
    ctx.fillStyle = "#B97F1C";
    tdStar(x, y + 0.7, 4.6);
    ctx.fillStyle = "#FFD95C";
    tdStar(x, y, 4.5);
  }
}
// Odznaka poziomu wieży w, na dwa razy (tdTower, 26b): najpierw wieniec, żeby wieża stała nad liśćmi, a po wieży korona (przod).
// Gotowy obrazek z pamięci z małym cieniem pod całością (cień pod każdym listkiem osobno brudził złoto)
function pozOdznaka(w, przod) {
  const n = Math.min(3, w.lv) + 1,
    gw = w.rk || 0,
    id = przod ? "k" + gw : "w" + n,
    box = [-28, -14, 28, 27],
    q = POZ_K * tdTopK() * (dpr < 1.5 ? 2 : 1); // na zwykłym monitorze podwójna rozdzielczość, inaczej cień szarzy brzegi listków
  if (przod && n < 4) return;
  ctx.save();
  ctx.translate(w.x, w.y);
  ctx.scale(POZ_K, POZ_K);
  dmSprite("pozC" + id, q, box, () => {
    const k = ctx.getTransform().a;
    ctx.shadowColor = "rgba(30,50,40,.45)";
    ctx.shadowBlur = 0.9 * k;
    ctx.shadowOffsetY = 1.1 * k;
    dmSprite("poz" + id, q, box, () => (przod ? pozKorona(gw) : pozWieniec(n)));
  });
  if (przod) pozZnak(pozDroga(w), 0, 11.8, 1, "#FFF6D2");
  ctx.restore();
}
// Miękki cień pod wieżą na mapie: mnoży barwy podłoża (na trawie ciemna zieleń, na drodze brąz). Czarny był za ostry, fioletowy szarzał na trawie.
// Rysowany przed pierścieniem żywiołu (tdDynamicRys, 26c), żeby go nie przyciemniał.
function pozCien(w) {
  const n = Math.min(3, w.lv) + 1,
    k = tdTopK() * POZ_K;
  ctx.save();
  ctx.translate(w.x, w.y + (w.rk ? 12 : 10) * tdTopK());
  ctx.scale([0, 25, 30, 33, 34][n] * k, (w.rk ? 19 : 16) * k);
  ctx.globalCompositeOperation = "multiply";
  dmSprite("pozCien", 34 * k, [-1, -1, 1, 1], () => {
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    for (let i = 0; i <= 10; i++) g.addColorStop(i / 10, `rgba(96,122,112,${0.92 * Math.cos(i * 0.1571) ** 2})`);
    ctx.fillStyle = g;
    circ(0, 0, 1);
  });
  ctx.restore();
}
// ---------- poświata od 4. poziomu: rośnie z poziomem; na 6. i 7. miękkie promienie (woła tdDynamicRys, 26c) ----------
// Blask i promienie to dwa duże, przezroczyste obrazki; obracane i powiększane przy każdej wieży co klatkę zabierały przy 11 wieżach 7. poziomu ok. 8 ms.
// Dlatego wieże dzielą się na trzy grupy, które oddychają nierówno. Grupa ma jeden gotowy obrazek, składany 20 razy na sekundę (ruch między
// odświeżeniami to mniej niż piksel), więc koszt prawie nie zależy od liczby wież.
const POZ_PL = {}, // „poziom, grupa” → { c: płótno, id: z czego złożone }
  POZ_HZ = 20;
function pozPoswiata(w) {
  const rk = w.rk || 0,
    gr = Math.abs(Math.round(w.x + w.y)) % 3,
    t = CALM ? 0 : T + 2.3 * gr,
    k = tdTopK(),
    r = [35, 39, 42, 46][rk],
    R = rk > 1 ? 56 : r * 1.04, // pół boku obrazka
    q = S * dpr * k,
    n = Math.ceil(2 * R * q),
    id = [q, MR_ON, CALM ? 0 : Math.floor(POZ_HZ * T + gr / 3)].join("|"), // każda grupa odświeża się w innej klatce
    p = POZ_PL[rk + "," + gr] || (POZ_PL[rk + "," + gr] = { c: document.createElement("canvas") });
  if (p.id !== id) {
    p.id = id;
    if (p.c.width !== n) p.c.width = p.c.height = n;
    const main = ctx;
    ctx = p.c.getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, n, n);
    ctx.setTransform(q, 0, 0, q, n / 2, n / 2);
    try {
      pozBlask(rk, r, t);
    } finally {
      ctx = main;
    }
  }
  // równo z pikselami ekranu: szybciej i bez rozmycia
  const M = ctx.getTransform(),
    y = w.y - 26 * k,
    b = (n / (S * dpr)) * M.a;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(p.c, Math.round(M.a * w.x + M.e - b / 2), Math.round(M.d * y + M.f - b / 2), Math.round(b), Math.round(b));
  ctx.restore();
  if (rk === 3) {
    ctx.save();
    ctx.translate(w.x, w.y);
    ctx.scale(k, k);
    ctx.translate(-w.x, -w.y);
    pozPylki(w.x, w.y - 26, 0, 24);
    ctx.restore();
  }
}
// Promienie i blask wokół punktu 0, 0
function pozBlask(rk, r, t) {
  if (rk > 1) {
    // promienie z pamięci, obracają się powoli
    ctx.save();
    ctx.rotate(0.16 * t);
    dmSprite("pozProm" + rk, tdTopK(), [-56, -56, 56, 56], () => {
      const L = rk > 2 ? 55 : 48,
        N = rk > 2 ? 10 : 7,
        g = ctx.createRadialGradient(0, 0, 8, 0, 0, L);
      g.addColorStop(0, "rgba(255,240,170,.85)");
      g.addColorStop(0.6, "rgba(255,226,120,.5)");
      g.addColorStop(1, "rgba(255,220,100,0)");
      ctx.fillStyle = g;
      for (let i = 0; i < N; i++) {
        const a = (i * 6.283) / N;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(L * Math.cos(a - 0.13), L * Math.sin(a - 0.13));
        ctx.lineTo(L * Math.cos(a + 0.13), L * Math.sin(a + 0.13));
        ctx.fill();
      }
    });
    ctx.restore();
  }
  const s = CALM ? 1 : 1 + 0.035 * Math.sin(1.8 * t); // spokojny oddech
  ctx.scale(s, s);
  dmSprite("pozPos" + rk, tdTopK(), [-r, -r, r, r], () => {
    const g = ctx.createRadialGradient(0, 0, 3, 0, 0, r),
      a = 0.8 + 0.06 * rk;
    g.addColorStop(0, `rgba(255,250,214,${a})`);
    g.addColorStop(0.45, `rgba(255,232,130,${a * 0.75})`);
    g.addColorStop(0.75, `rgba(255,212,84,${a * 0.32})`);
    g.addColorStop(1, "rgba(255,205,70,0)");
    ctx.fillStyle = g;
    circ(0, 0, r);
  });
}
// Złote pyłki w świetle 7. poziomu, jak kurz w promieniu słońca (życzenie użytkowniczki 26.12.2026): płyną powoli w górę, kołyszą się i migocą.
// x, y – środek poświaty, od–ile – które pyłki (część leci za wieżą, kilka przed nią)
function pozPylki(x, y, od, ile) {
  const t = CALM ? 3 : T + (x % 7);
  ctx.save();
  for (let i = od; i < od + ile; i++) {
    const a = i * 1.7 + i * i * 0.83, // nierówno, żeby nie układały się w sznureczki
      f = (i * 0.618 + t * (0.035 + 0.012 * (i % 4))) % 1, // droga z dołu do góry
      R = 41 * Math.sqrt(1 - (2 * f - 1) ** 2), // pół szerokości światła na tej wysokości
      px = x + R * Math.sin(a) + 3 * Math.sin(0.7 * t + a),
      py = y + 38 - 80 * f,
      r = [0.75, 1.05, 1.4][i % 3];
    ctx.globalAlpha = Math.min(1, 5 * f, 5 * (1 - f)) * (0.72 + 0.28 * Math.sin(1.9 * t + a * 3));
    ogC(px, py, r, i % 4 ? "#E9A51F" : "#FFFBE2");
    if (i % 4) ogC(px - r * 0.3, py - r * 0.3, r * 0.45, "#FFF0AE");
  }
  ctx.restore();
}
// iskierki unoszące się przed wieżą od 4. poziomu; na 7. także kilka pyłków
function pozIskierki(w) {
  if (w.rk === 3) pozPylki(w.x, w.y - 26, 24, 7);
  const t = CALM ? 1 : T;
  ctx.fillStyle = "#FFF6CF";
  for (let i = 0; i < 3; i++) {
    const f = (0.5 * t + i / 3) % 1;
    tdStar(w.x + [-15, 14, -4][i], w.y - 14 - 26 * f, 2.8 * Math.sin(Math.PI * f));
  }
}
