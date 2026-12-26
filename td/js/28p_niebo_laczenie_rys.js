// 28p_niebo_laczenie_rys.js — Little Bean Defense: rysunki połączonych wież (SKY_TW: bur, tra, lod, cyk, swi, mlo, dal – dane w 24e),
// ozdoba 4. poziomu (skyMasterGlow, skyCrown), nowe efekty na mapie (SKY_RING, woła tdDrawShots w 26c) i ikonka „Połącz” (uiMixIco).
// Każda połączona wieża ma szerszy filar w barwach obu wież, z których powstała, i czubek złożony z ich części (28h, 28j).
const SKY_MIX_P = {
  bur: { sL: "#C6B6F5", s: "#9C84E3", sD: "#7A62C4", sDD: "#5F4AA3", b: "#F4C74F", bD: "#D9A531", c: "#FF9FD0", cD: "#E76BB0", cDD: "#CC4F96", cL: "#FFE3F2" },
  tra: { sL: "#B9C2F2", s: "#8790DC", sD: "#666EBF", sDD: "#4F569F", b: "#F4C74F", bD: "#D9A531", c: "#C6F0FF", cD: "#8FCDEB", cDD: "#6BB0D6", cL: "#FFFFFF" },
  lod: { sL: "#D8F3FF", s: "#A5DCF5", sD: "#78BCE0", sDD: "#5A9DC6", b: "#FFFFFF", bD: "#DCEBF6", c: "#8FDDF9", cD: "#4FA8E6", cDD: "#2F7FC8", cL: "#F2FDFF" },
  cyk: { sL: "#A9E8CF", s: "#63CBA5", sD: "#43A783", sDD: "#318768", b: "#F4C74F", bD: "#D9A531", c: "#FFFFFF", cD: "#D6EFE6", cDD: "#A9D6C6", cL: "#FFFFFF" },
  swi: { sL: "#FFF3D6", s: "#FBDDA0", sD: "#E6BC72", sDD: "#C99A52", b: "#F4C74F", bD: "#D9A531", c: "#FFE48A", cD: "#F6B93A", cDD: "#DB9220", cL: "#FFFBE2" },
  dal: { sL: "#FFFFFF", s: "#F4EDF6", sD: "#D9CBE3", sDD: "#B9A6CB", b: "#F4C74F", bD: "#D9A531", c: "#FFE48A", cD: "#F6B93A", cDD: "#DB9220", cL: "#FFFBE2" },
  mlo: { sL: "#F5B3A0", s: "#E5836F", sD: "#C76252", sDD: "#A44B40", b: "#F4C74F", bD: "#D9A531", c: "#FFE48A", cD: "#F6B93A", cDD: "#DB9220", cL: "#FFFBE2" },
};
const SKY_MIX_PH = [13, 15, 16, 17]; // wysokość filara wg poziomu
// Wspólna podstawa: szeroka płyta ze stopniem, filar i opaski; zwraca wysokość głowicy
function skyMixBase(lv) {
  const ph = SKY_MIX_PH[lv];
  skyTwSlab(0, 1.6, 12.5, 4.6, 2);
  skyTwSlab(0, -2.6, 10, 2.4, 1.2);
  skyTwPillar(0, -4.6, 8, 5.4, ph);
  skyTwBand(0, -6.4, 7.6, 2.2);
  if (lv >= 1) skyTwBand(0, -ph * 0.55 - 3.4, 6.6, 1.8);
  if (lv >= 2) skyTwBand(0, -ph - 1.4, 5.8, 1.8);
  skyTwSlab(0, -ph - 3, 8, 3.8, 1.6);
  // dwie złote kule na płycie od 2. poziomu
  if (lv >= 1) for (const s of [-1, 1]) ((ctx.fillStyle = "#D9A531"), circ(s * 11, -3, 2.1), (ctx.fillStyle = "#FFD45E"), circ(s * 11 - 0.4, -3.5, 1.6));
  return -ph - 6.8;
}
function skyMixTw(k, top) {
  return (x0, y0, lv, anim, charge, w) => {
    const old = SKY_TWC;
    SKY_TWC = SKY_MIX_P[k];
    ctx.save();
    ctx.translate(x0, y0);
    ctx.scale(SKY_TW_K, SKY_TW_K);
    const y = skyMixBase(lv);
    top(y, lv, anim, charge, CALM ? 0 : T, x0 * 5 + y0, w || {});
    ctx.restore();
    SKY_TWC = old;
  };
}
// płatek śniegu / listek lodu jako łopatka
function skyIceBlade(l, w) {
  skyEnPoly("#4FA8E6", [0, 0, w, -l * 0.6, 0, -l]);
  skyEnPoly("#CFF2FF", [0, 0, -w, -l * 0.6, 0, -l]);
  skyEnPoly("#FFFFFF", [0, -l * 0.35, -w * 0.7, -l * 0.62, 0, -l]);
}
Object.assign(SKY_TW, {
  // kryształ z chmurą burzową nad czubkiem i piorunami po bokach
  bur: skyMixTw("bur", (y, lv, anim, charge, t, sd) => {
    const b = 0.8 * Math.sin(2 * t + sd),
      h = 17 + 1.6 * lv;
    skyTwGem(0, y - h * 0.5 - 1 + b, 7 + 0.4 * lv, h, Math.max(anim, 0.6 * charge));
    skyStormCloud(0, y - h - 5 + b, 10 + lv, Math.max(anim, charge));
    const a = 0.55 + 0.45 * Math.sin(5 * t + sd);
    if (!CALM) (skyBolt(-7, y - h - 2 + b, -8.6, y - 3, 1.1, a, 1), skyBolt(7, y - h - 2 + b, 8.6, y - 3, 1.1, 1.1 - a, 4));
  }),
  // trąba powietrzna: lejek z obręczy, w środku iskry, u góry chmurka
  tra: skyMixTw("tra", (y, lv, anim, charge, t, sd) => {
    const n = 6,
      H = 20 + 1.5 * lv;
    for (let i = 0; i < n; i++) {
      const f = i / (n - 1),
        r = 3 + (7.5 + 0.7 * lv) * f,
        x = 1.6 * Math.sin(5 * t + i * 0.9 + sd) * (1 - 0.4 * f),
        yy = y - 1 - H * f;
      skyEl(i % 2 ? "#8FB6E8" : "#6E8FD6", x, yy + 1.2, r, 2.7);
      skyEl(i % 2 ? "#E6F6FF" : "#BFE0FA", x, yy, r, 2.4);
    }
    skyBolt(-2, y - H, 2.5, y - 2, 1.4, 0.4 + 0.6 * Math.max(anim, 0.5 + 0.5 * Math.sin(7 * t)), 2);
    skyStormCloud(0, y - H - 5, 11 + lv, anim);
  }),
  // wiatrak z lodowymi łopatkami
  lod: skyMixTw("lod", (y, lv, anim, charge, t, sd) => {
    const l = 13 + 1.2 * lv,
      cy = y - l + 1,
      n = lv >= 2 ? 8 : 6;
    ctx.fillStyle = "#78BCE0";
    ctx.fillRect(-1.2, cy, 2.4, l);
    ctx.save();
    ctx.translate(0, cy);
    ctx.rotate(0.9 * t + 2 * anim);
    for (let i = 0; i < n; i++) (ctx.rotate(6.283 / n), skyIceBlade(l * (n === 8 && i % 2 ? 0.7 : 1), 3.4));
    ctx.restore();
    ctx.fillStyle = "#D9A531";
    circ(0, cy, 3.4);
    ctx.fillStyle = "#FFF3C4";
    circ(-0.6, cy - 0.7, 2.2);
  }),
  // trzy wiatraczki-obręcze jeden nad drugim, na szczycie złoty kogut wiatru
  cyk: skyMixTw("cyk", (y, lv, anim, charge, t, sd) => {
    const R = 13 + lv,
      v = 2.2 * t + 4 * anim;
    [0, 1, 2].forEach((i) => {
      const yy = y - 3 - 7.4 * i,
        r = R * (0.5 + 0.25 * i); // u dołu wąski, u góry szeroki – jak lejek wiru
      skyEl("#318768", 0, yy + 1.6, r, r * 0.34);
      for (let j = 0; j < 8; j++) {
        const a = v * (i % 2 ? -1 : 1) + (j * 6.283) / 8;
        ctx.fillStyle = j % 2 ? "#FFFFFF" : ["#63CBA5", "#FFD45E", "#7FD9A8"][i];
        ctx.beginPath();
        ctx.moveTo(0, yy);
        ctx.ellipse(0, yy, r, r * 0.34, 0, a, a + 0.8);
        ctx.fill();
      }
      ctx.fillStyle = "#D9A531";
      rr(-1.4, yy - 6, 2.8, 6, 1);
      ctx.fill();
    });
    const c = y - 24;
    skyEnPoly("#F4C74F", [-7, c - 1, 1, c - 1, 1, c - 4, 8, c, 1, c + 4, 1, c + 1, -7, c + 1]);
    ctx.fillStyle = "#FFF3C4";
    circ(0, c, 1.8);
  }),
  // altana z kryształem światła na dachu
  swi: skyMixTw("swi", (y, lv, anim, charge, t, sd) => {
    const g = 0.5 + 0.3 * Math.sin(2.4 * t + sd) + 0.4 * Math.max(anim, charge);
    // kolumienki i dach
    ctx.fillStyle = "#A44B7C";
    ctx.fillRect(-6, y - 8, 12, 8);
    skyAltBell(0, y - 8, 0.9, 0.2 * Math.sin(3 * t));
    ctx.fillStyle = "#FFF3D6";
    for (const x of [-7, -2.4, 2.4, 7]) ctx.fillRect(x - 1.1, y - 9, 2.2, 9);
    ctx.fillStyle = "#D95F98";
    ctx.beginPath();
    ctx.ellipse(0, y - 8.6, 10.5 + 0.5 * lv, 8, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = "#F58FBC";
    ctx.beginPath();
    ctx.ellipse(-2.4, y - 8.8, 7, 7, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = "#F4C74F";
    rr(-11 - 0.5 * lv, y - 9.6, 22 + lv, 2.4, 1.2);
    ctx.fill();
    // kryształ światła z promieniami
    const cy = y - 24 - 0.6 * lv;
    ctx.fillStyle = `rgba(255,240,160,${0.35 * g + 0.12})`;
    circ(0, cy, 11 + lv);
    ctx.save();
    ctx.translate(0, cy);
    ctx.rotate(0.4 * t);
    ctx.fillStyle = `rgba(255,214,94,${0.5 + 0.4 * g})`;
    for (let i = 0; i < 8; i++) (ctx.rotate(0.7854), skyEnPoly(ctx.fillStyle, [-1.3, -8, 0, -13 - lv, 1.3, -8]));
    ctx.restore();
    skyTwGem(0, cy, 4.6 + 0.3 * lv, 13 + lv, anim);
  }),
  // latarnia: biała wieżyczka w malinowe pasy, galeryjka, oszklona latarnia z kryształem i obracający się snop światła
  dal: skyMixTw("dal", (y, lv, anim, charge, t, sd) => {
    const g = 0.5 + 0.25 * Math.sin(2 * t + sd) + 0.4 * Math.max(anim, charge),
      top = y - 15, // galeryjka
      cy = top - 7.5, // światło
      c = Math.cos(0.9 * t + sd),
      wd = (yy) => 5 + (2 * (yy - top)) / 15; // połowa szerokości wieżyczki
    // snop światła w obie strony, skraca się przy obrocie
    for (const s of [-1, 1]) skyEnPoly(`rgba(255,236,150,${0.2 + 0.25 * g})`, [0, cy - 1.4, s * 27 * c, cy - 7, s * 27 * c, cy + 7, 0, cy + 1.4]);
    const seg = (a, b, col, dark) => {
      skyEnPoly(col, [-wd(a), a, wd(a), a, wd(b), b, -wd(b), b]);
      skyEnPoly(dark, [wd(a) * 0.35, a, wd(a), a, wd(b), b, wd(b) * 0.35, b]);
    };
    for (let i = 0; i < 4; i++) seg(top + 3.75 * i, top + 3.75 * (i + 1), i % 2 ? "#FFFDF8" : "#E8588F", i % 2 ? "#E9DDEB" : "#C73F76");
    ctx.fillStyle = "#5B4A9E";
    rr(-1.7, y - 5.6, 3.4, 5.6, 1.7);
    ctx.fill();
    // latarnia
    ctx.fillStyle = "#FFF6CF";
    ctx.fillRect(-5, top - 13, 10, 13);
    ctx.fillStyle = `rgba(255,214,94,${0.35 + 0.4 * g})`;
    circ(0, cy, 9 + 3 * g);
    skyTwGem(0, cy, 3.6, 10, anim);
    ctx.fillStyle = "#6E57B8";
    for (const x of [-5.4, 5.4]) ctx.fillRect(x - 0.8, top - 13, 1.6, 13);
    // galeryjka i daszek z gwiazdką
    ctx.fillStyle = "#D9A531";
    rr(-9, top - 1, 18, 3.2, 1.6);
    ctx.fill();
    ctx.fillStyle = "#FFD45E";
    rr(-9, top - 1.6, 18, 2.2, 1.1);
    ctx.fill();
    skyEnPoly("#5B4A9E", [-8.4, top - 12.5, 8.4, top - 12.5, 0, top - 23]);
    skyEnPoly("#8468D2", [-8.4, top - 12.5, 1.5, top - 12.5, 0, top - 23]);
    ctx.fillStyle = "#FFD45E";
    tdStar(0, top - 24.5, 3.4);
  }),
  // wielki złoty młot z chmurką w głowicy, przy ładowaniu się unosi, po strzale opada
  mlo: skyMixTw("mlo", (y, lv, anim, charge, t, sd) => {
    const up = 5 * charge - 5 * anim + 0.7 * Math.sin(2 * t + sd),
      cy = y - 13 - up,
      s = 1 + 0.06 * lv;
    skyEl("rgba(80,30,40,.25)", 0, y - 1, 9, 2.4);
    ctx.save();
    ctx.translate(0, cy);
    ctx.scale(s, s);
    // trzonek w górę i głowica
    ctx.fillStyle = "#8A5A3C";
    rr(-1.8, -20, 3.6, 16, 1.6);
    ctx.fill();
    ctx.fillStyle = "#B9774A";
    rr(-1.8, -20, 1.8, 16, 0.9);
    ctx.fill();
    ctx.fillStyle = "#D9A531";
    circ(0, -21, 2.8);
    ctx.fillStyle = "#D9A531";
    rr(-12, -6.4, 24, 14, 4);
    ctx.fill();
    ctx.fillStyle = "#FFD45E";
    rr(-12, -7.6, 24, 12.4, 4);
    ctx.fill();
    ctx.fillStyle = "#FFF0B8";
    rr(-10, -6.4, 20, 2.6, 1.3);
    ctx.fill();
    ctx.fillStyle = "#E5836F";
    ctx.fillRect(-9.4, -7.6, 2.6, 13.8);
    ctx.fillRect(6.8, -7.6, 2.6, 13.8);
    skyEnPoly("#6A55C0", [1.6, -4.6, -4, 1.4, -0.6, 1.4, -1.6, 5.6, 4, -0.8, 0.8, -0.8]);
    ctx.restore();
    if (!CALM && (charge > 0.3 || anim > 0)) (skyBolt(-10, cy + 4, -7, y, 1.2, Math.max(charge, anim), 1), skyBolt(10, cy + 4, 7, y, 1.2, Math.max(charge, anim), 3));
  }),
});
// ---------- 4. poziom ----------
// poświata za wieżą: jasny krąg i powoli obracające się promienie; b – druga droga (fioletowa zamiast złotej)
function skyMasterGlow(x, y, b) {
  const t = CALM ? 0 : T,
    c = b ? "190,150,255" : "255,214,94",
    cy = y - 26;
  // poświata z pamięci (gradient liczony raz)
  ctx.save();
  ctx.translate(x, cy);
  dmSprite("mistrz" + (b ? 1 : 0), 1, [-34, -34, 34, 34], () => {
    const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 34);
    g.addColorStop(0, `rgba(${c},.5)`);
    g.addColorStop(1, `rgba(${c},0)`);
    ctx.fillStyle = g;
    circ(0, 0, 34);
  });
  ctx.restore();
  ctx.fillStyle = `rgba(${c},.28)`;
  for (let i = 0; i < 6; i++) {
    const a = 0.25 * t + i * 1.047;
    ctx.beginPath();
    ctx.moveTo(x, cy);
    ctx.lineTo(x + 36 * Math.cos(a - 0.12), cy + 36 * Math.sin(a - 0.12));
    ctx.lineTo(x + 36 * Math.cos(a + 0.12), cy + 36 * Math.sin(a + 0.12));
    ctx.fill();
  }
}
// korona u podstawy: złota z rubinem albo fioletowa z turkusem, po bokach wstążeczki, dookoła migoczą gwiazdki
function skyCrown(x, y, b, w) {
  const [c, cD, cL, gem] = b ? ["#B79BF5", "#8362CE", "#E9DEFF", "#5FE0D2"] : ["#FFD45E", "#D99B26", "#FFF3C4", "#FF6F9C"];
  skyEnPoly(b ? "#6B4CB8" : "#C0568A", [x - 9, y + 4, x - 17, y + 3, x - 14, y + 6.5, x - 17, y + 10, x - 9, y + 9]);
  skyEnPoly(b ? "#6B4CB8" : "#C0568A", [x + 9, y + 4, x + 17, y + 3, x + 14, y + 6.5, x + 17, y + 10, x + 9, y + 9]);
  const p = (d) => [x - 10, y + 10 + d, x - 11, y - 1 + d, x - 5.4, y + 3 + d, x, y - 4 + d, x + 5.4, y + 3 + d, x + 11, y - 1 + d, x + 10, y + 10 + d];
  skyEnPoly(cD, p(1.4));
  skyEnPoly(c, p(0));
  ctx.fillStyle = cD;
  ctx.fillRect(x - 10, y + 7.4, 20, 1.4);
  ctx.fillStyle = cL;
  for (const [a, d] of [
    [-11, -1],
    [0, -4],
    [11, -1],
  ])
    circ(x + a, y + d, 1.6);
  ctx.fillStyle = gem;
  circ(x, y + 4, 2.1);
  ctx.fillStyle = "#fff";
  circ(x - 0.6, y + 3.4, 0.7);
  const t = CALM ? 1 : T;
  ctx.fillStyle = cL;
  for (let i = 0; i < 3; i++) {
    const f = (0.5 * t + i / 3) % 1;
    tdStar(x + [-15, 14, -4][i], y - 14 - 26 * f, 2.8 * Math.sin(Math.PI * f));
  }
}
// ---------- efekty ----------
const SKY_RING = {
  // Piecyk (28zj): przeskakująca iskra; Smoczy miech: jęzor ognia; Gejzer: słup pary
  iskra: (g) => skyIskraLot(g),
  zion: (g, p) => skyZion(g, p),
  para: (g, p) => skyPara(g, p),
  // awans na 4. poziom: słup światła, dwa pierścienie i gwiazdki
  up4(g, p) {
    const c = g.b ? "190,150,255" : "255,222,110",
      a = 1 - p,
      o = popOut(p);
    if (!CALM) {
      const gr = ctx.createLinearGradient(0, g.y - 120, 0, g.y);
      gr.addColorStop(0, `rgba(${c},0)`);
      gr.addColorStop(1, `rgba(${c},${0.75 * a})`);
      ctx.fillStyle = gr;
      ctx.beginPath();
      ctx.moveTo(g.x - 30 - 10 * o, g.y - 120);
      ctx.lineTo(g.x + 30 + 10 * o, g.y - 120);
      ctx.lineTo(g.x + 17, g.y);
      ctx.lineTo(g.x - 17, g.y);
      ctx.fill();
      for (let i = 0; i < 10; i++) {
        const b = i * 0.628;
        ctx.fillStyle = i % 2 ? `rgba(255,255,255,${a})` : `rgba(${c},${a})`;
        tdStar(g.x + (16 + 46 * o) * Math.cos(b), g.y - 26 + (14 + 40 * o) * Math.sin(b), 5 * a + 1);
      }
    }
    ctx.lineWidth = 5 * a + 0.6;
    for (const q of [1, 0.6]) {
      ctx.strokeStyle = q === 1 ? `rgba(${c},${a})` : `rgba(255,255,255,${a})`;
      ctx.beginPath();
      ctx.ellipse(g.x, g.y, 18 + 46 * o * q, (18 + 46 * o * q) * 0.62, 0, 0, 6.283);
      ctx.stroke();
    }
  },
  // łączenie: światełka przelatują ze starego kręgu, potem rozbłysk
  mix(g, p) {
    const q = Math.min(1, p / 0.45);
    if (q < 1)
      for (let i = 0; i < 7; i++) {
        const f = Math.max(0, q - i * 0.05);
        ctx.fillStyle = ["#FFD45E", "#C9A9FF", "#FFFFFF"][i % 3];
        circ(g.x0 + (g.x - g.x0) * f, g.y0 + (g.y - 20 - g.y0) * f - 30 * Math.sin(Math.PI * f) + 3 * Math.sin(i * 2), 4.2 - 0.4 * i);
      }
    else SKY_RING.up4({ x: g.x, y: g.y, b: 1 }, (p - 0.45) / 0.55);
  },
  // parasol przyjął cios
  umb(g, p) {
    ctx.strokeStyle = `rgba(210,190,255,${1 - p})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(g.x - 4, g.y, 16 + 10 * p, 12 + 8 * p, 0, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = `rgba(142,107,221,${0.9 * (1 - p)})`;
    ctx.beginPath();
    ctx.ellipse(g.x2, g.y2 - 8, 9, 7, 0, Math.PI, 0);
    ctx.fill();
  },
  // wracająca iskierka
  twin(g, p) {
    ctx.fillStyle = `rgba(255,236,150,${0.8 * (1 - p)})`;
    circ(g.x, g.y, 6 + 14 * p);
  },
  // lodowy pocisk i szron w kręgu
  ice(g, p) {
    const f = Math.min(1, p / 0.25);
    ctx.save();
    if (f < 1) {
      ctx.translate(g.x0 + (g.x - g.x0) * f, g.y0 + (g.y - g.y0) * f);
      ctx.rotate(9 * f);
      (skyIceBlade(9, 3), ctx.rotate(Math.PI), skyIceBlade(9, 3));
    } else {
      const a = 1 - (p - 0.25) / 0.75;
      ctx.translate(g.x, g.y);
      ctx.fillStyle = `rgba(200,238,255,${0.5 * a})`;
      ell(0, 2, g.r, g.r * 0.7);
      ctx.globalAlpha = a;
      ctx.scale(1, 0.75);
      for (let i = 0; i < 6; i++) (ctx.rotate(1.047), ctx.save(), ctx.translate(0, -g.r * 0.35), skyIceBlade(g.r * 0.6, 3), ctx.restore());
    }
    ctx.restore();
  },
  // podmuch Cyklonu: trzy zakręcone smugi do brzegu zasięgu
  cyk(g, p) {
    ctx.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      const a = 1.047 * i + (CALM ? 0 : 2.6 * p),
        r = g.r * (0.25 + 0.75 * popOut(p)) * (i % 2 ? 0.75 : 1);
      ctx.strokeStyle = `rgba(${i % 2 ? "255,255,255" : "120,220,185"},${0.9 * (1 - p)})`;
      ctx.lineWidth = 4 * (1 - p) + 1;
      ctx.beginPath();
      ctx.ellipse(g.x, g.y, r, r * 0.8, 0, a, a + 0.8);
      ctx.stroke();
    }
  },
  // promień światła
  ray(g, p) {
    ctx.lineCap = "round";
    for (const [c, w] of [
      ["rgba(255,205,80,", 7],
      ["rgba(255,252,225,", 3],
    ]) {
      ctx.strokeStyle = c + (1 - p) * 0.9 + ")";
      ctx.lineWidth = w * (1 - 0.6 * p);
      ctx.beginPath();
      ctx.moveTo(g.x, g.y);
      ctx.lineTo(g.x2, g.y2);
      ctx.stroke();
    }
    ctx.fillStyle = `rgba(255,244,190,${1 - p})`;
    circ(g.x2, g.y2, 6 + 3 * p);
  },
  // uderzenie młota
  slam(g, p) {
    const o = popOut(p),
      a = 1 - p;
    ctx.fillStyle = `rgba(255,226,110,${0.4 * a})`;
    ell(g.x, g.y + 2, g.r * o, g.r * o * 0.72);
    ctx.strokeStyle = `rgba(255,255,240,${a})`;
    ctx.lineWidth = 4 * a + 0.5;
    ctx.beginPath();
    ctx.ellipse(g.x, g.y + 2, g.r * o, g.r * o * 0.72, 0, 0, 6.283);
    ctx.stroke();
    if (!CALM) for (let i = 0; i < 5; i++) skyBolt(g.x, g.y, g.x + g.r * o * Math.cos(1.257 * i + 0.4), g.y + g.r * o * 0.72 * Math.sin(1.257 * i + 0.4), 1.6, a, i + 1);
  },
};
// ikonka „Połącz”: dwa kółka zachodzące na siebie z gwiazdką pośrodku
function uiMixIco() {
  ctx.fillStyle = "#FF9FC4";
  circ(-4.6, 0, 7);
  ctx.fillStyle = "#7FC4F5";
  circ(4.6, 0, 7);
  ctx.fillStyle = "#8F73D6";
  ctx.beginPath();
  ctx.ellipse(0, 0, 2.8, 5.2, 0, 0, 6.283);
  ctx.fill();
  ctx.fillStyle = "#FFE79A";
  tdStar(0, 0, 4);
}
