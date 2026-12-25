// 28u_niebo_ruch3.js — Little Bean Defense, mapy w widoku 3/4: ruch wody i ozdób (woła skyTopDyn w 28r, przed stworami).
// Wszystko kołysze się na jednym, wolnym wietrze (tpWiatr) i mało – najwięcej ruchu ma woda i stwory. Przy CALM wszystko stoi.
// Części ruchome nie są w warstwie stałej: dmuchawce i krzew z "r" (skyTopStatic je pomija), korona drzewa, puch altanki i szklarni.
const tpWiatr = (t, x) => Math.sin(0.9 * t - x * 0.006) + 0.35 * Math.sin(2.1 * t - x * 0.01) + zjWiatrX(x) * (4.6 + 0.7 * Math.sin(7 * t + x * 0.02)); // wielki podmuch (35)
function skyTopDyn() {
  const t = CALM ? 0 : T;
  tpWlasne("woda", t) || tpKaskadaDyn(t);
  zjZiemia(); // trawa w podmuchu, fala snu (35)
  TP.big.forEach((it, i) => {
    const f = it[0] === "krz" && it[6] !== "r" ? null : TP_RUCH[it[0]];
    if (!f) return;
    ctx.save();
    ctx.translate(it[1], it[2]);
    ctx.scale(it[3], it[3]);
    f(t, CALM ? 0 : tpWiatr(t, it[1]), it, i);
    ctx.restore();
  });
  tpWlasne("powietrze", t); // deszcz (32d)
  skyZycie(t); // motyle i ważka (28y)
}
// pochylenie od podstawy: korzeń stoi, czubek się kołysze
const tpKolysz = (w, k, draw) => {
  ctx.save();
  ctx.transform(1, 0, w * k, 1, 0, 0);
  draw();
  ctx.restore();
};
const TP_RUCH = {
  dmOne: (t, w, it) => {
    const q = zjPuchS();
    ctx.scale(q, q);
    tpKolysz(w, 0.045, () => dmSprite("dmOne", it[3], DM_BOX.dmOne, SKY_DECO.dmOne));
  }, // rośnie przed „puchem” (35)
  krz: (t, w, it, i) => tpKolysz(w, 0.02, () => dmSprite("krz" + i, it[3], [-42, -44, 48, 16], () => tpKrz(it[4], i * 1.3))),
  // olbrzymi dmuchawiec kłania się w szklarni; żebra rysujemy z powrotem na wierzchu
  ozSzklarnia: (t, w, it) => {
    ctx.save();
    ctx.beginPath();
    ctx.rect(-32, -78, 64, 54);
    ctx.clip();
    const q = zjPuchS();
    ctx.translate(0, -6);
    ctx.transform(q, 0, w * 0.05, q, 0, 0);
    ctx.translate(0, 6);
    dmSprite("ozDmuch", it[3], [-30, -78, 30, -5], ozDmuch);
    ctx.restore();
    ctx.save();
    ctx.beginPath();
    ctx.rect(-34, -80, 68, 58);
    ctx.clip();
    ozZebra();
    ctx.restore();
  },
  ozAltanka: (t, w, it) => {
    ctx.translate(0, -72);
    tpKolysz(w, 0.08, () => dmSprite("ozPuchA", it[3], [-14, -24, 14, 4], () => dmHead(0, -10, 10)));
  },
  // korona: każda kula puchu z odrobinę innym opóźnieniem; pod nią lecą płatki
  ozDrzewo: (t, w, it) => {
    OZ_KORONA.forEach(([x, y, r], j) => {
      const q = CALM ? 0 : 1.1 * tpWiatr(t - j * 0.25, it[1]);
      ctx.save();
      ctx.translate(x + q * (-y / 60), y + 0.35 * q);
      dmSprite("ozPuch" + j, it[3], [-r * 1.2, -r * 1.2, r * 1.2, r * 1.2], () => ozPuch(0, 0, r, OZ.puch, x));
      ctx.restore();
    });
    if (CALM) return;
    for (let i = 0; i < 9; i++) {
      const p = (t * 0.09 + i / 9 + ((i * 0.37) % 0.1)) % 1,
        x = -44 + ((i * 37) % 80) - 26 * p + 5 * Math.sin(1.7 * t + i * 2),
        y = -44 + 52 * p;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(1.3 * t + i);
      ctx.globalAlpha = Math.min(1, 6 * p, 4 * (1 - p));
      ctx.fillStyle = OZ.puch[1 + (i % 2)];
      ell(0, 0, 2.3, 1.3);
      ctx.restore();
    }
  },
  // fontanna: krople lecą łukiem z kuli do misy, na wodzie rozchodzą się kręgi
  ozFontanna: (t) => {
    if (CALM) return;
    const n = 12;
    for (let i = 0; i < n; i++) {
      const q = t * 0.55 + i / n,
        p = q % 1,
        a = i * 2.39996,
        ex = Math.cos(a) * 23,
        ey = -8.4 + Math.sin(a) * 6.5;
      if (p < 0.72) {
        const u = p / 0.72,
          x = Math.cos(a) * 13 + (ex - Math.cos(a) * 13) * u,
          y0 = -42 + Math.sin(a) * 9,
          y = y0 + (ey - y0) * u * u - 9 * Math.sin(Math.PI * u);
        ctx.fillStyle = i % 3 ? "#FFFFFF" : OZ.waL;
        ell(x, y, 1.25, 1.25 + 1.3 * u);
      } else {
        const u = (p - 0.72) / 0.28;
        ctx.strokeStyle = `rgba(255,255,255,${0.75 * (1 - u)})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.ellipse(ex, ey, 1 + 5 * u, 0.4 + 1.8 * u, 0, 0, 6.2832);
        ctx.stroke();
      }
    }
  },
};
// Kaskada: pasma spadają po ściankach, piana pod stopniem pulsuje, między stopniami płyną smugi, w rozlewisku kręgi
function tpKaskadaDyn(t) {
  if (CALM) return;
  ctx.lineCap = "round";
  for (const all of skyKind("b")) {
    const run = all.filter((s) => s.y > TP.kask[0] && s.y < TP.kask[1]),
      n = run.length - 1;
    if (n < 5) continue;
    for (let j = 0; j < TP_STOP.length; j++) {
      const [u, h] = TP_STOP[j],
        s = run[Math.round(n * u)],
        e = run[Math.round(n * (TP_STOP[j + 1] || [0.98])[0])],
        y1 = s.y + h + 5;
      for (let i = 0; i < 7; i++) {
        const p = (t * 1.5 + i * 0.381 + j * 0.2) % 1,
          x = s.x - 18 + i * 6;
        ctx.strokeStyle = `rgba(255,255,255,${0.9 * Math.sin(Math.PI * p)})`;
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(x, s.y + 3 + (h - 5) * p);
        ctx.lineTo(x, s.y + 6 + (h - 5) * p);
        ctx.stroke();
      }
      ctx.fillStyle = "#FFFFFF";
      for (let i = 0; i < 6; i++) circ(s.x - 17.5 + i * 7, s.y + h + 2.2 - Math.abs(i - 2.5) * 0.4 + 0.9 * Math.sin(4.2 * t + i * 1.9 + j), 2.7 + 0.9 * Math.sin(3.6 * t + i * 2.3 + j));
      for (let i = 0; i < 4; i++) {
        const p = (t * 0.6 + i * 0.27 + j * 0.13) % 1,
          y = y1 + (e.y - 4 - y1) * p,
          x = s.x + (e.x - s.x) * p + [-13, 5, -4, 13][i];
        if (e.y - 6 < y1) continue;
        ctx.strokeStyle = `rgba(233,246,255,${0.85 * Math.sin(Math.PI * p)})`;
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + (e.x - s.x) * 0.12, y + 4.5);
        ctx.stroke();
      }
    }
  }
  const [, , px, py] = TP.kask;
  for (let i = 0; i < 2; i++) {
    const p = (t * 0.28 + i / 2) % 1;
    ctx.strokeStyle = `rgba(217,238,254,${0.7 * Math.sin(Math.PI * p)})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(px + 14, py - 2, 2 + 9 * p, 1 + 4.5 * p, 0, 0, 6.2832);
    ctx.stroke();
  }
}
