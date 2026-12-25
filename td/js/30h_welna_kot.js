// 30h_welna_kot.js — Little Bean Defense, mapa 3 „Wełniana Dolina”: boss Kot Kłębuś (SKY_EN.kot).
// Tu też: włóczka na wieży (weOplot, woła tdTower w 26b), lecące kłębki i znak dotknięcia (weWelna, 26c), rozplątanie i znikanie. Działanie – 25 (tdWelCel, tdUpdWelna, tdUntie).
// Ciemny śliwkowy kot jedzie w prawo na wielkim złotym kłębku (barwy, których nie ma na mapie, żeby boss się odcinał), który toczy się pod nim.
// e.welCd – sekundy do rzutu; w ostatniej sekundzie kot podnosi łapkę z małym świecącym kłębkiem i szerzej otwiera oczy.
const WE_KOT = { dd: "#2A1B3D", d: "#33224A", s: "#513A6E", p: "#7A5C9C", k: "#FFF6E8", kd: "#E3CDD6", r: "#FF8FA3", o: "#B9F2A0" }; // p – prążki, o – oczy
const WE_KOT_K = 1.5; // powiększenie bossa; kłębek zawsze stoi na y = 17
const WE_NIT = { dd: "#C4781A", d: "#E09A22", s: "#FFC93C", l: "#FFE88F" };
// kłębek: kula z trzema pasmami nitek; C – barwy {dd, d, s, l}, a – obrót. Nitki i cień to dwa zapamiętane obrazki (dmSprite, 28m),
// bo rysowanie kilkudziesięciu nitek w każdej klatce kosztowało więcej niż cały wieloryb.
function weMotek(x, y, r, C, a) {
  const m = ctx.getTransform(),
    s = Math.ceil((4 * Math.hypot(m.a, m.b)) / (S * dpr)) / 4 || 1,
    B = [-r - 1, -r - 1, r + 1, r + 1],
    id = C.s + r;
  ctx.save();
  ctx.translate(x, y);
  ctx.save();
  ctx.rotate(a);
  dmSprite("mot" + id, s, B, () => weMotekNitki(r, C));
  ctx.restore();
  dmSprite("motC" + id, s, B, () => {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, 6.283);
    ctx.clip();
    ctx.fillStyle = "rgba(150,60,20,.24)";
    ctx.beginPath();
    ctx.rect(-r, -r, 2 * r, 2 * r);
    ctx.arc(-0.14 * r, -0.2 * r, r, 0, 6.283);
    ctx.fill("evenodd");
  });
  ctx.restore();
}
function weMotekNitki(r, C) {
  const g = Math.max(3, Math.round(r / 2.1));
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, 6.283);
  ctx.clip();
  ctx.fillStyle = C.d;
  ctx.fillRect(-r, -r, 2 * r, 2 * r);
  ctx.lineCap = "round";
  // pasmo: g nitek obok siebie; u – kąt pasma, od…do – miejsce w poprzek kuli (−1…1), b – wygięcie
  const pas = (u, od, doo, b) => {
    ctx.save();
    ctx.rotate(u);
    const st = ((doo - od) * r) / g;
    for (const [c, w, o] of [
      [C.dd, st * 1.25, 0.12],
      [C.s, st * 0.8, 0],
      [C.l, st * 0.26, -0.18],
    ])
      for (let i = 0; i < g; i++) {
        const v = od * r + (i + 0.5 + o) * st;
        ozLinia(c, w, () => {
          ctx.moveTo(-1.1 * r, v - b * r);
          ctx.quadraticCurveTo(0, v + b * r, 1.1 * r, v - b * r);
        });
      }
    ctx.restore();
  };
  pas(1.25, -1.05, 1.05, 0.12);
  pas(-0.55, -0.15, 1.15, 0.3);
  pas(0.42, -1.1, -0.2, -0.22);
}
SKY_EN.kot = (e) => {
  const K = WE_KOT,
    N = WE_NIT,
    t = CALM ? 0 : T,
    ph = e.ph || 0,
    sw = Math.sin(2 * t + ph),
    bu = 0.5 * Math.sin(4 * t + ph), // kołysanie na kłębku
    go = e.welCd !== undefined && e.welCd < 1 ? 1 - Math.max(0, e.welCd) : 0,
    lin = (c, w, f) => {
      ctx.strokeStyle = c;
      ctx.lineWidth = w;
      ctx.beginPath();
      f();
      ctx.stroke();
    };
  ctx.save();
  ctx.translate(0, e.icon ? 23 : 17);
  if (!e.icon) ctx.scale(WE_KOT_K, WE_KOT_K); // na obrazkach w okienkach zwykły rozmiar
  ctx.translate(0, -17);
  ctx.lineCap = ctx.lineJoin = "round";
  // nitka ciągnie się za kłębkiem
  const nit = () => {
    ctx.moveTo(-6, 16.4);
    ctx.bezierCurveTo(-16, 18, -18, 11, -23, 12.6);
    ctx.bezierCurveTo(-28, 14.4, -24, 18.6, -31, 17 + 0.6 * sw);
  };
  lin(N.dd, 2.4, nit);
  lin(N.s, 1.4, nit);
  // puszysty ogon
  ctx.save();
  ctx.translate(-14, -11 + bu);
  ctx.rotate(0.07 * sw);
  const og = () => {
    ctx.moveTo(2, 2);
    ctx.bezierCurveTo(-14, 3, -17, -9, -10, -17);
  };
  ctx.save();
  ctx.translate(-0.6, 1.2);
  lin(K.d, 8.4, og);
  ctx.restore();
  lin(K.s, 8.2, og);
  skyEl(K.kd, -9.3, -17.4, 4.5, 6, 0.5);
  skyEl(K.k, -9, -18, 4.2, 5.6, 0.5);
  ctx.restore();
  // wielki kłębek toczy się w prawo
  weMotek(0, 2, 15, N, (e.d || 0) / (15 * WE_KOT_K * 1.15)); // tyle obrotu, ile przebytej drogi
  ctx.translate(0, bu);
  // tułów leży na kłębku
  const tul = (c, d) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(-18, -7 + d);
    ctx.bezierCurveTo(-20, -20, -10, -25, 2, -23);
    ctx.bezierCurveTo(12, -21, 15, -12, 13, -5 + d);
    ctx.bezierCurveTo(8, -8.6 + d, -8, -12 + d, -13, -3 + d);
    ctx.quadraticCurveTo(-17, -2.4 + d, -18, -7 + d);
    ctx.fill();
  };
  tul(K.d, 1.4);
  tul(K.s, 0);
  // prążki na grzbiecie
  for (const [x, y, a] of [
    [-14, -18, -0.75],
    [-8.6, -21.4, -0.4],
    [-3, -22.4, -0.15],
  ]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    skyEl(K.p, 0, 2.4, 1.3, 3);
    ctx.restore();
  }
  // łapka: zwisa z kłębka; y – koniec, a – pochylenie
  const lapa = (x, y, a) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    skyEl(K.d, 0.3, -2, 4.2, 6.6);
    skyEl(K.s, 0, -2.8, 4.1, 6.4);
    skyEl(K.kd, 0.2, 2.2, 4.1, 3.5);
    skyEl(K.k, 0, 1.7, 4, 3.3);
    for (const m of [-1.2, 1.2])
      lin(K.kd, 0.7, () => {
        ctx.moveTo(m, 2.6);
        ctx.lineTo(m, 4.4);
      });
    ctx.restore();
  };
  lapa(-13, -1, 0.35);
  lapa(3, -0.6, 0.12);
  if (!go) lapa(15, -1.6, -0.35);
  // przed rzutem: podniesiona łapka z małym kłębkiem
  if (go) {
    const q = Math.min(1, 3 * go),
      x = 16 + 12 * q,
      y = -6 - 11 * q - 9 * go;
    ctx.fillStyle = `rgba(255,250,220,${0.75 * go})`;
    circ(x + 1, y - 5, 9.6 + (CALM ? 0 : 0.6 * Math.sin(12 * T)));
    lin(K.d, 7.6, () => {
      ctx.moveTo(9, -7);
      ctx.quadraticCurveTo(17 + 12 * q, -6, x, y + 5);
    });
    lin(K.s, 6.8, () => {
      ctx.moveTo(9, -7.8);
      ctx.quadraticCurveTo(16.6 + 12 * q, -6.6, x - 0.3, y + 4.6);
    });
    weMotek(x + 1, y - 5, 6.2, N, 0.6);
    skyEl(K.kd, x, y + 2, 4.2, 3.2);
    skyEl(K.k, x - 0.2, y + 1.5, 4, 3);
  }
  // ---- głowa ----
  ctx.save();
  ctx.translate(9, -20);
  ctx.rotate(0.04 * sw);
  for (const m of [-1, 1]) {
    ctx.save();
    ctx.translate(m * 8, -6);
    ctx.scale(m, 1);
    ctx.rotate(0.2 + 0.1 * go);
    const ucho = (c, k, y) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.moveTo(-5.4 * k, y + 3 * k);
      ctx.quadraticCurveTo(-3 * k, y - 6 * k, -0.6 * k, y - 8.6 * k);
      ctx.quadraticCurveTo(0.8 * k, y - 9.8 * k, 2 * k, y - 8.4 * k);
      ctx.quadraticCurveTo(5 * k, y - 3 * k, 5 * k, y + 4 * k);
      ctx.fill();
    };
    ucho(K.s, 1, 0);
    ucho(K.r, 0.56, -0.8);
    ctx.restore();
  }
  // okrągła buzia
  skyEl(K.d, 0, 1.2, 14, 11.2);
  skyEl(K.s, 0, 0, 14, 11.2);
  // trzy prążki na czole
  for (const [x, l] of [
    [-3.4, 1.9],
    [0, 2.7],
    [3.4, 1.9],
  ])
    skyEl(K.p, x, -8.6 + 0.4 * l, 1.05, l);
  // jasny pyszczek
  skyEl(K.k, -1.4, 5, 5, 4);
  skyEl(K.k, 3.8, 5, 5, 4);
  skyEl(K.k, 1.2, 2.6, 3, 3);
  // duże oczy, rumieńce
  for (const x of [-5.4, 7.6]) {
    skyEl(K.d, x, 0.1, 4.1, 4.5);
    skyEl(K.o, x, 0.1, 3.6, 4);
    skyEl("#1E1230", x + 0.3, 0.3, 2 + 0.8 * go, 3.2 + 0.3 * go);
    ctx.fillStyle = "#fff";
    circ(x + 1.1, -1.2, 1.1);
    circ(x - 0.7, 1.7, 0.5);
  }
  skyEl(K.r, -9.4, 4.2, 2.3, 1.4);
  skyEl(K.r, 11, 4.2, 1.9, 1.4);
  // nosek, uśmiech, wąsy
  skyEl("#E5727F", 1.2, 2.5, 1.5, 1);
  lin("#A85A5A", 0.9, () => {
    ctx.moveTo(-1.6, 4.4);
    ctx.quadraticCurveTo(0, 6.4, 1.2, 4.2);
    ctx.quadraticCurveTo(2.4, 6.4, 4, 4.4);
  });
  for (const m of [-1, 1])
    for (const q of [0, 1])
      lin("#FFFFFF", 0.7, () => {
        ctx.moveTo(m * 11.6 + 0.4, 5.6 + 1.8 * q);
        ctx.lineTo(m * 16.4 + 0.4, 5 + 2.8 * q);
      });
  ctx.restore();
  ctx.restore();
};
// podniesiona łapka kota na mapie – stąd leci kłębek
function weKotLapa(e) {
  const k = tdEnK("kot") * (e.sm || 1),
    l = tdLift("kot");
  return [e.x + (e.dir < 0 ? -1 : 1) * 29 * WE_KOT_K * k, e.y + l + k * (17 + WE_KOT_K * (-31 - 17) - l)];
}
// ---------- włóczka na wieży ----------
// zwoje wokół wieży (rysowane na niej) i kółko odliczania u podstawy; na początku oplatają ją od dołu
function weOplot(w) {
  const { x, y } = w,
    N = WE_NIT,
    il = CALM ? 1 : Math.min(1, (w.welMax - w.wel) / 0.3),
    n = 7;
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.rect(-30, 6 - 50 * il, 60, 50);
  ctx.clip();
  for (let i = 0; i < n; i++) {
    const v = -1 - 5.4 * i,
      r = 11.6 - 0.5 * i + (i % 2),
      h = (i % 2 ? -1 : 1) * 3.4;
    for (const [c, l, o] of [
      [N.dd, 4.2, 0.6],
      [N.s, 3, 0],
      [N.l, 0.9, -0.6],
    ])
      ozLinia(c, l, () => {
        ctx.moveTo(-r, v - h + o);
        ctx.bezierCurveTo(-r * 0.7, v + 4.6 - h * 0.4 + o, r * 0.7, v + 4.6 + h * 0.4 + o, r, v + h + o);
      });
  }
  ctx.restore();
  // luźny koniec nitki
  for (const [c, l] of [
    [N.dd, 3],
    [N.s, 1.9],
  ])
    ozLinia(c, l, () => {
      ctx.moveTo(x + 12, y - 2);
      ctx.bezierCurveTo(x + 22, y - 4, x + 16, y + 8, x + 26, y + 6);
    });
  ozLinia("rgba(255,255,255,.6)", 3, () => ctx.arc(x, y + 6, 16, 0, 6.283));
  ozLinia(N.d, 3, () => ctx.arc(x, y + 6, 16, -1.57, -1.57 + 6.283 * Math.max(0, w.wel / w.welMax)));
}
// nad stworami i wieżami: kłębek w locie z ciągnącą się nitką oraz znak „dotknij”
function weWelna() {
  const N = WE_NIT;
  for (const q of TD.welna) {
    const x1 = q.w.x,
      y1 = q.w.y - 20 * tdTopK(),
      P = (p) => [q.x + (x1 - q.x) * p, q.y + (y1 - q.y) * p - 34 * Math.sin(Math.PI * p)],
      p = Math.min(1, q.t / q.max),
      [x, y] = P(p);
    for (const [c, l] of [
      [N.dd, 3],
      [N.s, 1.8],
    ])
      ozLinia(c, l, () => {
        for (let i = 0; i <= 8; i++) ctx.lineTo(...P(Math.max(0, p - 0.4) + (Math.min(0.4, p) * i) / 8));
      });
    weMotek(x, y, 9.5, N, 9 * p);
  }
  for (const w of TD.towers) {
    if (!(w.wel > 0)) continue;
    const b = CALM ? 0 : 2.4 * Math.abs(Math.sin(4 * T)),
      x = w.x,
      y = w.y - 50 * tdTopK() - b;
    ctx.fillStyle = "rgba(60,40,120,.28)";
    circ(x, y + 1.8, 13);
    skyEnPoly("#FFFFFF", [x - 5, y + 10, x + 5, y + 10, x, y + 17]);
    ctx.fillStyle = "#FFFFFF";
    circ(x, y, 13);
    ctx.fillStyle = "#D94F86";
    circ(x, y, 11);
    // dłoń z palcem w dół
    ctx.fillStyle = "#FFFFFF";
    rr(x - 5.2, y - 7, 10.4, 8, 3.4);
    ctx.fill();
    rr(x - 5, y - 3, 3.6, 10.6, 1.8);
    ctx.fill();
    for (const i of [0, 1]) (rr(x - 1 + 3.1 * i, y - 2, 2.9, 5.2, 1.45), ctx.fill());
  }
}
// rozplątana: zwoje rozskakują się na boki
SKY_RING.wel = (g, p) => {
  const o = popOut(p);
  ctx.save();
  ctx.translate(g.x, g.y);
  ctx.globalAlpha = Math.min(1, 2 * (1 - p));
  for (let i = 0; i < (CALM ? 0 : 6); i++) {
    const a = i * 1.047 + 0.3,
      d = 10 + 24 * o;
    ctx.save();
    ctx.translate(Math.cos(a) * d, Math.sin(a) * d * 0.8 + 10 * p * p);
    ctx.rotate(a + 3 * p);
    for (const [c, l] of [
      [WE_NIT.dd, 3],
      [WE_NIT.s, 1.9],
    ])
      ozLinia(c, l, () => {
        ctx.moveTo(-7, 0);
        ctx.quadraticCurveTo(-3, -7, 0, 0);
        ctx.quadraticCurveTo(3, 7, 7, 0);
      });
    ctx.restore();
  }
  ctx.restore();
};
// znikanie: kłębek rozwija się w długie nitki, wokół obłoczki i małe kłębki
POP_MAX.kot = 1.4;
SKY_POP.kot = (p, o, a) => {
  ctx.globalAlpha = Math.min(1, 1.6 * a);
  skyEnPuff(0, -18 - 8 * o, 26 + 10 * o, "#FFFFFF", "#D8CFF2");
  for (const m of [-1, 1]) {
    skyEnPuff(m * (22 + 12 * o), -4 - 6 * o, 14, "#FFFFFF", "#D8CFF2");
    for (const [c, l] of [
      [WE_NIT.dd, 4],
      [WE_NIT.s, 2.6],
    ])
      ozLinia(c, l, () => {
        for (let i = 0; i <= 24; i++) ctx.lineTo(m * i * 2.7 * o, 14 - 7 * Math.sin(i * 0.8 - 5 * p) * (1 - i / 34));
      });
  }
  for (let i = 0; i < 7; i++) {
    const b = -0.2 - i * 0.46,
      d = 18 + 34 * o;
    weMotek(Math.cos(b) * d, -14 + Math.sin(b) * d + 40 * p * p, 5.4 - (i % 3), WE_NIT, i + 5 * p);
  }
};
