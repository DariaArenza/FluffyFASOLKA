// 31d_kraina_ramka.js — Little Bean Defense: ramka krainy z chmur (krRamka) – na ekranie krainy (31b) i dookoła map z polem sky.ramka (krRamkaMapy, woła tdDynamic w 26c).
// Pełne chmury leżą przy samym brzegu, dwie przezroczyste warstwy wchodzą na mapę. Ramka jest nad ozdobami, a pod wieżami i stworami.
// Nigdy nie zasłania drogi, kręgów, bramy, bazy ani myszki: kłąb, który by na nie wszedł, sam się zmniejsza, a mgła znika (krPrzeszkody).
// Na mapach chmury leżą prawie całe za krawędzią: wyraźne są tylko rogi, boki są niskie, a mgła to jeden blady pasek (użytkowniczka, 24.12.2026: „za bardzo chmury nachodzą na mapy”).
// krRamka(x0, y0, x1, y1, q, o): q – wielkość kłębów; o.luz – tu ramka cieńsza [x, y, promień, ile razy]; o.bezMgly – tu bez mgły; o.wolne(x0, y0, x1, y1) – czy w prostokącie nic nie stoi;
// o.ile – wielkość kłębów [góra, dół, boki, rogi]; o.mgla – warstwy mgły [krycie, wielkość, jak daleko w głąb]
function krRamka(x0, y0, x1, y1, q, o) {
  const L = [],
    M = [1, 0.7, 1.2, 0.82, 0.6, 1.1, 0.76],
    w = x1 - x0,
    h = y1 - y0,
    luz = o.luz || [],
    bez = o.bezMgly || [],
    [kG, kD, kB, kR] = o.ile || [1, 1, 1, 1],
    wolne = o.wolne || (() => true),
    // zmniejsza kłąb, aż się zmieści; 0 – nie zmieści się wcale
    zmiesc = (r, min, box) => {
      for (let k = 1; k >= min; k -= 0.08) if (wolne(...box(r * k))) return r * k;
      return 0;
    },
    dod = (x, y, m) => {
      for (const [a, b, c, z] of luz) if (Math.hypot(x - a, y - b) < c) m *= z || 0.76;
      const r = zmiesc(m * q, 0.3, (r) => [x - 1.95 * r, y - 1.3 * r, x + 1.95 * r, y + 0.85 * r]);
      if (r) L.push([x, y, r]);
    };
  // duże, nierówne kłęby zamiast równej falbanki; największe w rogach
  for (let i = 0, n = Math.round(w / (q * 1.9)); i < n; i++) {
    const k = (i + 0.5) / n;
    dod(x0 + w * k + 10 * Math.sin(i * 2.3), y0 + q * 0.1, M[i % 7] * kG);
    dod(x0 + w * k + 14 * Math.sin(i * 1.7 + 1), y1 + q * 0.3, M[(i + 3) % 7] * 1.08 * kD);
  }
  for (let i = 0, n = Math.round(h / (q * 1.7)); i < n; i++) {
    const k = (i + 0.5) / n;
    dod(x0 - q * 0.45, y0 + h * k, M[(i + 1) % 7] * kB);
    dod(x1 + q * 0.45, y0 + h * k + 12, M[(i + 4) % 7] * kB);
  }
  for (const [x, y] of [
    [x0, y0],
    [x1, y0],
    [x0, y1],
    [x1, y1],
  ])
    dod(x, y + (y > y0 ? 6 : -4), 1.75 * kR);
  L.sort((a, b) => a[1] - b[1]);
  const doSrodka = (x, y, d) => [x + (x < x0 + 60 ? d : x > x1 - 60 ? -d : 0), y + (y < y0 + 60 ? d : y > y1 - 60 ? -d : 0)];
  for (const [al, k, d] of o.mgla || [
    [0.24, 1.3, q * 0.56],
    [0.36, 1.12, q * 0.3],
  ])
    krZwiewna(al, () => {
      ctx.fillStyle = "#FFFFFF";
      L.forEach(([x, y, r], i) => {
        if (bez.some(([a, b, c]) => Math.hypot(x - a, y - b) < c)) return;
        const [a, b] = doSrodka(x, y, d),
          g = y < y0 + 20 ? -1 : 1,
          cx = a + 12 * Math.sin(i * 1.9),
          cy = b + r * (g < 0 ? 0.25 : 0.1),
          s = zmiesc(r * k * 0.92, 0.35, (s) => [cx - 2.7 * s, cy - (g < 0 ? 0.6 : 1.2) * s, cx + 2.7 * s, cy + (g < 0 ? 1.2 : 0.6) * s]);
        if (s)
          dmIn(cx, cy, 1, 0, () => {
            ctx.scale(1, g);
            krOblok(0, 0, s);
          });
      });
    });
  for (const t of [0, 1, 2, 3])
    L.forEach(([x, y, r]) => {
      ctx.fillStyle = KR_TON[t];
      const d = t * r * 0.1,
        z = 1 - t * 0.13;
      for (const [a, b, c] of [
        [-1.5, 0.16, 0.42],
        [-0.85, -0.12, 0.62],
        [0, -0.42, 0.82],
        [0.85, -0.1, 0.64],
        [1.5, 0.18, 0.4],
        [0.35, 0.2, 0.6],
        [-0.4, 0.22, 0.58],
      ])
        circ(x + a * r - d * 0.5, y + b * r - d * 0.8, c * r * z);
    });
  ctx.fillRect(x0 - 40, y1 + 10, w + 80, 40); // bez szpar pod dolnym rzędem
}
// ---------- ramka dookoła mapy ----------
const KR_RM = 40, // ramka leży tyle poza brzegiem mapy; o tyle dalej w bok przesuwa się widok (tdCamClamp, 26)
  KR_RP = 60, // zapas obrazka ramki dookoła mapy
  // paski z ramką [x, y, szer., wys.] w jednostkach mapy – środek jest pusty, więc go nie pamiętamy ani nie kopiujemy
  KR_PASY = [
    [-60, -60, 1080, 180],
    [-60, 430, 1080, 170],
    [-60, 120, 170, 310],
    [850, 120, 170, 310],
  ],
  KR_RC = { k: "", p: [] };
// co musi zostać odsłonięte: prostokąty [x0, y0, x1, y1]
function krPrzeszkody() {
  const L = TD.L,
    P = [],
    d = TP.w / 2 + 3,
    R = [TD.routeA, TD.routeB].filter(Boolean);
  for (const r of R)
    for (let i = 1; i < r.pts.length; i++) {
      const a = r.pts[i - 1],
        b = r.pts[i],
        n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 14));
      for (let j = 0; j <= n; j++) {
        const x = a.x + ((b.x - a.x) * j) / n,
          y = a.y + ((b.y - a.y) * j) / n;
        P.push([x - d, y - d, x + d, y + d + 4]);
      }
    }
  for (const [x, y] of L.pads) P.push([x - 22, y - 28, x + 22, y + 18]);
  for (const [x, y] of [L.gate, L.base]) P.push([x - 40, y - 80, x + 40, y + 16]);
  P.push([L.mouse[0] - 20, L.mouse[1] - 30, L.mouse[0] + 22, L.mouse[1] + 5]);
  return P;
}
function krRamkaMapy() {
  if (!TD.L.sky || !TD.L.sky.ramka) return;
  const k = Math.min(S * dpr, 2.2),
    key = k + "|" + TD.lv;
  if (KR_RC.k !== key) {
    const P = krPrzeszkody(),
      main = ctx,
      c = document.createElement("canvas"),
      wolne = (x0, y0, x1, y1) => !P.some((p) => p[0] < x1 && p[2] > x0 && p[1] < y1 && p[3] > y0);
    c.width = Math.round((TD_W + 2 * KR_RP) * k);
    c.height = Math.round((TD_H + 2 * KR_RP) * k);
    try {
      ctx = c.getContext("2d");
      ctx.setTransform(k, 0, 0, k, KR_RP * k, KR_RP * k);
      krRamka(-KR_RM, -KR_RM, TD_W + KR_RM, TD_H + KR_RM, 46, { wolne, luz: TD.L.sky.ramka, ile: [0.72, 0.72, 0.6, 0.72], mgla: [[0.3, 1.1, 10]] });
      if (TD.L.sky.ramkaPo) TD.L.sky.ramkaPo(); // burzowe chmury (32d)
    } finally {
      ctx = main;
    }
    KR_RC.p = KR_PASY.map(([x, y, w, h]) => {
      const s = document.createElement("canvas"),
        X = Math.round((x + KR_RP) * k),
        Y = Math.round((y + KR_RP) * k);
      s.width = Math.round((x + w + KR_RP) * k) - X;
      s.height = Math.round((y + h + KR_RP) * k) - Y;
      s.getContext("2d").drawImage(c, -X, -Y);
      return [s, X / k - KR_RP, Y / k - KR_RP, s.width / k, s.height / k];
    });
    KR_RC.k = key;
  }
  // wyrównane do pikseli ekranu, żeby paski się nie rozchodziły
  const q = S * dpr,
    m = ctx.getTransform(),
    dx = (Math.round(m.e) - m.e) / q,
    dy = (Math.round(m.f) - m.f) / q,
    V = tdView();
  for (const [s, x, y, w, h] of KR_RC.p) if (x < V.x1 && x + w > V.x0 && y < V.y1 && y + h > V.y0) ctx.drawImage(s, x + dx, y + dy, w, h);
}
