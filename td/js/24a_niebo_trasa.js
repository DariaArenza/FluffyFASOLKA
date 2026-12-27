// 24a_niebo_trasa.js — Little Bean Defense, Podniebne Królestwo: budowa trasy z zaokrąglonymi rogami i zawijasami (pętlami).
// Ładuje się przed 24b (mapy używają skyPath). Wynik to zwykła lista punktów [x, y, rodzaj] jak w TD_LEVELS.A,
// więc ruch wrogów (tdBuildRoute, tdPosAt w 25) działa bez zmian – łuk to po prostu wiele krótkich odcinków.
//
// ops – kolejne kroki trasy:
//   [x, y]                    start
//   [x, y, k]                 prosto do punktu; k – rodzaj odcinka ("" droga, "s" schody, "b" wodospad, "+" z wiatrem, "-" chmura)
//   ["loop", R, k, side, kind] zawijas w miejscu, gdzie kończy się poprzedni prosty odcinek: droga skręca o 45° w ukos,
//                             okrąża krąg o promieniu R i wraca drugim ukosem, krzyżując pierwszy pod kątem prostym („X” na wysokości k
//                             nad drogą – tam mostek, rysuje 28c), potem wraca na kierunek jazdy 2k dalej.
//                             side 1 = nad drogą (po lewej ręce idącego w prawo), -1 = pod
// R – promień zaokrąglenia rogów (przy wodospadzie mniejszy)
const SKY_R = 30,
  SKY_R_FALL = 12;

function skyPath(ops, R) {
  R = R || SKY_R;
  const out = [];
  let chain = [];
  const flush = () => {
    const V = chain,
      n = V.length;
    if (!n) return;
    if (!out.length) out.push([V[0][0], V[0][1]]);
    for (let i = 1; i < n; i++) {
      const k = V[i][2] || "";
      if (i === n - 1) {
        out.push([V[i][0], V[i][1], k]);
        break;
      }
      const k2 = V[i + 1][2] || "",
        l1 = Math.hypot(V[i][0] - V[i - 1][0], V[i][1] - V[i - 1][1]),
        l2 = Math.hypot(V[i + 1][0] - V[i][0], V[i + 1][1] - V[i][1]),
        d1 = [(V[i][0] - V[i - 1][0]) / l1, (V[i][1] - V[i - 1][1]) / l1],
        d2 = [(V[i + 1][0] - V[i][0]) / l2, (V[i + 1][1] - V[i][1]) / l2],
        cr = d1[0] * d2[1] - d1[1] * d2[0],
        dot = d1[0] * d2[0] + d1[1] * d2[1];
      if (Math.abs(cr) < 1e-6 && dot > 0) {
        out.push([V[i][0], V[i][1], k]); // prosto dalej – bez łuku
        continue;
      }
      const th = Math.acos(Math.max(-1, Math.min(1, dot))), // kąt skrętu
        r0 = k === "b" || k2 === "b" ? SKY_R_FALL : R,
        r = Math.min(r0, (0.5 * Math.min(l1, l2)) / Math.tan(th / 2)),
        t = r * Math.tan(th / 2),
        A = [V[i][0] - d1[0] * t, V[i][1] - d1[1] * t],
        B = [V[i][0] + d2[0] * t, V[i][1] + d2[1] * t],
        pp = cr > 0 ? [-d1[1], d1[0]] : [d1[1], -d1[0]], // prostopadła w stronę skrętu
        c = [A[0] + pp[0] * r, A[1] + pp[1] * r],
        a0 = Math.atan2(A[1] - c[1], A[0] - c[0]);
      let da = Math.atan2(B[1] - c[1], B[0] - c[0]) - a0;
      while (da > Math.PI) da -= 2 * Math.PI;
      while (da < -Math.PI) da += 2 * Math.PI;
      const kArc = k === k2 ? k : k === "b" || k2 === "b" ? "b" : "",
        steps = Math.max(2, Math.ceil((Math.abs(da) * r) / 5));
      out.push([A[0], A[1], k]);
      for (let s = 1; s <= steps; s++) out.push([c[0] + r * Math.cos(a0 + (da * s) / steps), c[1] + r * Math.sin(a0 + (da * s) / steps), kArc]);
    }
    chain = [];
  };
  for (const op of ops) {
    if (op[0] === "loop") {
      const [, R, k, side, kind] = op,
        n = chain.length,
        P = chain[n - 1],
        Q = chain[n - 2],
        L = Math.hypot(P[0] - Q[0], P[1] - Q[1]),
        h = [(P[0] - Q[0]) / L, (P[1] - Q[1]) / L],
        nn = [h[1] * side, -h[0] * side], // normalna: side 1 = w górę przy jeździe w prawo
        at = (u, v) => [P[0] + u * h[0] + v * nn[0], P[1] + u * h[1] + v * nn[1]],
        q = R / Math.SQRT2,
        cu = k,
        cv = k + R * Math.SQRT2; // środek kręgu
      chain.push([...at(k + q, k + q), kind || ""]); // pierwszy ukos aż do styku z kręgiem
      flush();
      const N = Math.max(30, Math.round((1.5 * Math.PI * R) / 5));
      for (let s = 1; s <= N; s++) {
        const th = -Math.PI / 4 + (1.5 * Math.PI * s) / N;
        out.push([...at(cu + R * Math.cos(th), cv + R * Math.sin(th)), kind || ""]);
      }
      const T2 = at(k - q, k + q);
      chain = [T2, [...at(2 * k, 0), kind || ""]]; // drugi ukos przez „X” z powrotem na drogę
      continue;
    }
    chain.push(op);
  }
  flush();
  // zaokrąglenie do 0,1 px – krótsze dane, bez różnic w ruchu
  return out.map(([x, y, k], i) => (i ? [Math.round(10 * x) / 10, Math.round(10 * y) / 10, k] : [Math.round(10 * x) / 10, Math.round(10 * y) / 10]));
}
// Środek kręgu w zawijasie (miejsce na krąg pod wieżę) – te same parametry co w ["loop", R, k, side]
// P – punkt startu pętli, h – kierunek jazdy [hx, hy]
function skyLoopHole(P, h, R, k, side) {
  const nn = [h[1] * side, -h[0] * side],
    u = k,
    v = k + R * Math.SQRT2;
  return [Math.round(P[0] + u * h[0] + v * nn[0]), Math.round(P[1] + u * h[1] + v * nn[1])];
}
// Swobodna droga z krzywych Béziera: P – punkt startu, segs – [[x1, y1, x2, y2, x, y], …]; zwraca punkty co 5 jednostek (bez startu)
function skyLuki(P, segs) {
  const out = [];
  let [x0, y0] = P,
    d = 0,
    px = x0,
    py = y0;
  for (const [x1, y1, x2, y2, x3, y3] of segs) {
    for (let i = 1; i <= 400; i++) {
      const u = i / 400,
        v = 1 - u,
        x = v * v * v * x0 + 3 * v * v * u * x1 + 3 * v * u * u * x2 + u * u * u * x3,
        y = v * v * v * y0 + 3 * v * v * u * y1 + 3 * v * u * u * y2 + u * u * u * y3;
      d += Math.hypot(x - px, y - py);
      if (d >= 5) ((d -= 5), out.push([Math.round(10 * x) / 10, Math.round(10 * y) / 10, ""]));
      px = x;
      py = y;
    }
    x0 = x3;
    y0 = y3;
  }
  return out;
}
// potok: zamiast prostego odcinka łagodny łuk w lewo i w prawo (prawie ta sama długość)
function tpWygnij(P) {
  const i = P.findIndex((p, n) => n && p[2] === "b" && Math.abs(p[1] - P[n - 1][1]) > 60),
    [x0, y0] = P[i - 1],
    y1 = P[i][1],
    Q = [];
  for (let n = 1; n < 24; n++) {
    const u = n / 24;
    Q.push([Math.round(10 * (x0 - 11 * Math.sin(2 * Math.PI * u) * Math.sin(Math.PI * u))) / 10, Math.round(10 * (y0 + (y1 - y0) * u)) / 10, "b"]);
  }
  P.splice(i, 0, ...Q);
  return P;
}
