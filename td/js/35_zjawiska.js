// 35_zjawiska.js — Little Bean Defense: zjawiska map (uwaga testerów, 24.12.2026: burzowa mapa wciąga najbardziej, bo coś się na niej wydarza).
// Pole mapy zjaw: "podmuch" (Wietrzna łąka), "puch" (Ogród dmuchawców), "sen" (Wełniana Dolina). Burzowa przełęcz ma własny zmienny wiatr (32) i pioruny (32d).
// Zegar chodzi tylko w czasie fali i przechodzi na następną falę; zaczęte zjawisko kończy się też w przerwie. Woła go tdSim (25).
// TD.zja = { c – ile s do zapowiedzi, p – ile s trwa (od -zap do trw) albo null, n – ile już było, kat – dodatkowy obrót wiatraka }.
// Wpływ na grę: podmuch – zjSpeed (tdEnemySpeed), puch – zjPuchTick i e.pch, sen – zjSenK (tdSim). Bossów zjawiska nie ruszają.
// Podmuch można złapać i skierować (35b): zapowiedź mierzy wtedy prawdziwy czas i stoi w czasie celowania, TD.zja.kier – kierunek złapanego wiatru.
// Przy CALM działają tak samo, ale bez lecących rzeczy: zostaje napis i nieruchome znaki.
const ZJ = {
  podmuch: { n: "Nadchodzi podmuch! Dotknij „Wiatr” i pokaż, dokąd ma wiać", od: 12, co: 22, zap: 5, trw: 6, k: 1.6 }, // k – ile razy szybciej idą stwory
  puch: { n: "Dmuchawce zaraz się rozsypią!", od: 14, co: 24, zap: 2.5, trw: 5, ile: 3, dal: 70, lot: 1.6 }, // ile – najwięcej uniesionych stworów, dal – o ile dalej wylądują, lot – ile s lecą
  sen: { n: "Wielka owca wzdycha przez sen…", od: 14, co: 24, zap: 2.5, trw: 8, k: 0.35 }, // k – o tyle jeszcze wolniej strzelają wieże na sennych kręgach
};
const zjD = () => (TD.L && ZJ[TD.L.zjaw]) || null;
const zjS = () => TD.zja || (TD.zja = { c: zjD().od, p: null, n: 0, kat: 0 });
const zjJest = (k) => !!TD.zja && TD.zja.p !== null && !!TD.L && TD.L.zjaw === k;
const zjGl = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u)); // płynne przejście 0…1

// ---------- działanie ----------
function zjTick(dt) {
  const d = zjD();
  if (!d) return;
  const z = zjS();
  if (z.p === null) {
    if (TD.mode !== "wave" || (z.c -= dt) > 0) return;
    z.p = -d.zap;
    z.uni = 0;
    if (z.n++ < 2 || CALM) tdMsg(d.n, 2.2);
    return void tdSfx("z0_" + TD.L.zjaw);
  }
  const bylo = z.p,
    pod = TD.L.zjaw === "podmuch";
  if (pod && z.p < 0) {
    if (TD.mode !== "wave") return void ((z.p = null), (z.c = 6)); // fala się skończyła: wiatr wróci w następnej
    if (!TD.wce) z.p += dt / (TD.speed || 1);
  } else z.p += dt;
  if (pod && z.kier) {
    wiPchaj(dt);
    if (z.p >= WI.trw) {
      if (z.ile) tdMsg(`Wiatr cofnął stwory: ${z.ile}`, 1.6);
      z.p = z.kier = null;
      z.c = d.co;
    }
    return;
  }
  if (bylo < 0 && z.p >= 0) tdSfx("z_" + TD.L.zjaw);
  if (TD.L.zjaw === "podmuch") z.kat += dt * 3.4 * zjGl((z.p + d.zap) / d.zap) * zjGl((d.trw - z.p) / 1.6);
  if (TD.L.zjaw === "puch" && z.p > 0.8 && !z.uni) ((z.uni = 1), zjUnies(d));
  if (z.p >= d.trw) ((z.p = null), (z.c = d.co));
}
// Podmuch idzie przez mapę od lewej: czoło 520 jednostek na sekundę, w każdym miejscu wieje ok. 3 s. Siła 0…1 w miejscu x
function zjWiatr(x, y) {
  if (!zjJest("podmuch")) return 0;
  if (TD.zja.kier) return wiMoc(x, y === undefined ? 270 : y);
  const p = TD.zja.p - (x + 60) / 520;
  return zjGl(p / 0.45) * zjGl((3 - p) / 0.8);
}
// To samo ze znakiem: w prawo dodatnie, w lewo ujemne (tpWiatr, 28u)
const zjWiatrX = (x) => zjWiatr(x) * (wiKier() ? wiKier()[0] : 1);
function zjSpeed(e) {
  if (wiKier()) return wiChod(e);
  return TD_EN[e.t].boss || e.cis > 0 ? 1 : 1 + (ZJ.podmuch.k - 1) * zjWiatr(e.x);
}
// Puch unosi najdalej idące stwory ze środka trasy: nie bossów, nie w skoku i nie tuż przy bazie
function zjUnies(d) {
  const L = TD.enemies.filter((e) => e.hp > 0 && !TD_EN[e.t].boss && !(e.jmp > 0) && !(e.freeze > 0) && e.k !== "b" && e.d > 40 && e.route.len - e.d > d.dal + 90);
  L.sort((a, b) => b.d - a.d);
  for (const e of L.slice(0, Math.min(d.ile, 1 + Math.floor(TD.wave / 6)))) ((e.pch = d.lot), (e.seg = 0));
}
const zjSenK = (w) => (zjJest("sen") && TD.zja.p > 0 && tdSen(w.x, w.y) ? 1 / (1 - ZJ.sen.k) : 1);
// Wysokość lotu z puchem (tdEnemy, 26b)
const zjLot = (e) => (CALM ? 10 : 26 * Math.sin(Math.PI * Math.min(1, Math.max(0, e.pch / ZJ.puch.lot))));

// ---------- rysunek ----------
// smuga wiatru zakończona zawijasem, (x, y) = głowa
function zjSmuga(x, y, l, m, a, w) {
  for (const [c, d] of [
    ["rgba(70,120,110,.35)", 1.6],
    ["#FFFFFF", 0],
  ]) {
    ctx.globalAlpha = a;
    ozLinia(c, w, () => {
      ctx.moveTo(x - l, y + d + 5 * m);
      ctx.bezierCurveTo(x - l * 0.6, y + d - 4 * m, x - l * 0.3, y + d + 3 * m, x, y + d);
      ctx.bezierCurveTo(x + 17, y + d - 3 * m, x + 17, y + d - 19 * m, x + 5, y + d - 18 * m);
      ctx.bezierCurveTo(x - 4, y + d - 17 * m, x - 3, y + d - 7 * m, x + 4, y + d - 9 * m);
    });
  }
  ctx.globalAlpha = 1;
}
const ZJ_RC = { L: null, traw: null };
// źdźbła, które kładzie podmuch: tylko na wolnej ziemi, policzone raz na mapę
function zjTrawa() {
  if (ZJ_RC.L === TD.L) return ZJ_RC.traw;
  ZJ_RC.L = TD.L;
  ZJ_RC.traw = [];
  for (let i = 1; i < 330; i++) {
    const x = 10 + ((i * 0.7548777) % 1) * 950,
      y = 24 + ((i * 0.5698403) % 1) * 490;
    if (tpFree(x, y)) ZJ_RC.traw.push([x, y, 7 + (i % 4) * 1.6]);
  }
  return ZJ_RC.traw;
}
// na ziemi, pod ozdobami i stworami (skyTopDyn, 28u)
function zjZiemia() {
  if (!TD.zja || TD.zja.p === null) return;
  const p = TD.zja.p;
  if (zjJest("podmuch")) {
    const [wx, wy] = wiKier() || [1, 0];
    for (const [k, c] of [
      [0, TS.fol[1][1]],
      [1, "rgba(246,255,214,.95)"],
    ]) {
      ctx.strokeStyle = c;
      ctx.lineCap = "round";
      ctx.lineWidth = k ? 1.5 : 2.2;
      for (const q of [0.35, 0.8]) {
        // dwie grupy krycia zamiast osobnego na każde źdźbło
        ctx.globalAlpha = q;
        ctx.beginPath();
        for (const [x, y, h] of zjTrawa()) {
          const s = zjWiatr(x, y);
          if (s < 0.05 || s > 0.6 !== q > 0.5) continue;
          const g = CALM ? 0.7 : s * (0.8 + 0.2 * Math.sin(9 * T + x * 0.05));
          for (const o of [-3, 0, 3]) {
            ctx.moveTo(x + o - k, y - k);
            ctx.quadraticCurveTo(x + o + 2 * g * wx, y - h * 0.7, x + o + h * g * wx, y - h * (1 - 0.45 * g * (1 + wy)));
          }
        }
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }
  if (zjJest("sen")) {
    // fala snu: miękki pierścień rozchodzi się od wielkiej owcy, za nim zostaje jasna mgiełka
    const a = zjGl(p / 0.8) * zjGl((ZJ.sen.trw - p) / 1.8),
      [ox, oy] = [800, 480];
    if (a <= 0) return;
    ctx.save();
    ctx.beginPath();
    tpRim(0, 0);
    ctx.clip();
    ctx.globalAlpha = 0.2 * a;
    ctx.fillStyle = "#FFF3FA";
    ctx.fillRect(-80, -20, 1120, 600);
    if (!CALM)
      for (let i = 0; i < 3; i++) {
        const r = 260 * (p - 0.7 * i);
        if (r < 5) continue;
        ctx.globalAlpha = 0.5 * a * Math.max(0, 1 - r / 1000);
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 20 - 4 * i;
        ctx.beginPath();
        ctx.ellipse(ox, oy, r, 0.62 * r, 0, 0, 6.2832);
        ctx.stroke();
      }
    ctx.restore();
  }
}
const ZJ_PLAT = ["#FBD3DF", "#FFF1F4", "#F2B3C8", "#CFE59A"]; // płatki sakury i listki
const ZJ_ZR = [
  [104, 90],
  [104, 80],
  [312, 55],
  [342, 84],
]; // skąd wylatuje puch: szklarnia i dwa dmuchawce (układ mapy 2, 24d)
// nad stworami (tdDynamic, 26c)
function zjGora() {
  if (!TD.zja || TD.zja.p === null) return;
  const k = wiKier(),
    p = TD.zja.p * (k ? 1.7 : 1),
    d = zjD();
  if (k && !TD.zja.rys) {
    // złapany wiatr: ten sam rysunek obrócony w jego stronę
    TD.zja.rys = 1;
    ctx.save();
    wiObrot(k);
    zjGora();
    ctx.restore();
    TD.zja.rys = 0;
    return;
  }
  if (zjJest("podmuch")) {
    if (CALM) {
      if (p < 0) return;
      for (const [x, y] of [
        [250, 210],
        [560, 330],
        [860, 130],
      ])
        zjSmuga(x, y, 90, 1, 0.8, 4);
      return;
    }
    if (p < 0) return;
    for (let i = 0; i < 9; i++) {
      const x = -150 + (p - (i % 5) * 0.42) * (470 + (i % 3) * 60),
        y = 46 + ((i * 197) % 450),
        a = Math.min(1, (x + 150) / 160, (1120 - x) / 160);
      if (a > 0) zjSmuga(x, y + 9 * Math.sin(2.2 * p + i), 105 + (i % 3) * 34, i % 2 ? 1 : -1, 0.85 * a, 3 + (i % 2));
    }
    for (let i = 0; i < 46; i++) {
      const x = -40 + (p - ((i * 0.618) % 1) * 2.6) * (330 + (i % 5) * 34);
      if (x < -30 || x > 1040) continue;
      const y = 20 + ((i * 113) % 500) + 20 * Math.sin(2.4 * p + i * 1.7) + 0.03 * x;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(4 * p + i);
      ctx.scale(1, 0.45 + 0.4 * Math.abs(Math.sin(5 * p + i)));
      ctx.fillStyle = "rgba(90,110,80,.3)";
      ell(1, 1.6, 5, 3);
      ctx.fillStyle = ZJ_PLAT[i % 4];
      ell(0, 0, 5, 3);
      ctx.restore();
    }
  }
  if (zjJest("puch") && p >= 0 && !CALM) {
    // chmara nasionek wylatuje ze szklarni i z dmuchawców, rozsypuje się po całej mapie
    for (let i = 0; i < 120; i++) {
      const q = (p - ((i * 0.618) % 1) * 1.6) / 3.2;
      if (q <= 0 || q >= 1) continue;
      const [x0, y0] = ZJ_ZR[i % 4],
        x = x0 + (120 + ((i * 131) % 900)) * zjGl(0.25 + 0.75 * q) - 18,
        y = y0 + (((i * 89) % 520) - 70) * zjGl(1.5 * q) - 40 * Math.sin(Math.PI * q) + 7 * Math.sin(3 * p + i),
        s = 0.85 + 0.2 * (i % 5),
        o = 0.5 + 0.3 * Math.sin(2 * p + i),
        a = Math.min(1, 8 * q, 4 * (1 - q));
      if (i % 5 > 2) {
        ctx.fillStyle = `rgba(40,110,110,${0.16 * a})`;
        ell(x + 14, y + 30, 9 * s, 4 * s);
      } // cień na ziemi pod większymi
      dmSeedSpr(x, y, s, o, a);
    }
  }
  if (zjJest("sen")) {
    const a = zjGl((p + 1) / 1.2) * zjGl((d.trw - p) / 1.6);
    // „z z z” płyną od owcy przez mapę, między nimi senne obłoczki
    for (let i = 0; i < 14; i++) {
      const q = CALM ? 0.1 + 0.06 * i : (0.125 * (p + 2) + i / 14) % 1,
        x = 790 - 780 * q + 14 * Math.sin(5 * q + i),
        y = 410 - ((i * 83) % 330) * zjGl(1.6 * q) - 26 * q;
      ctx.globalAlpha = a * Math.min(1, 7 * q, 5 * (1 - q)) * 0.92;
      if (i % 3 === 1) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(0.55, 0.55);
        dmSprite("zjOb", 0.6, [-34, -22, 36, 14], () => weObloczek(0, 0, 1, ["#CDBDEB", "#F1EAFF", "#FFFFFF"]));
        ctx.restore();
      } else weZet(x, y, 9 + (i % 4) * 2.2, -0.15 + 0.12 * Math.sin(2 * p + i));
    }
    ctx.globalAlpha = 1;
  }
}
// parasolik z puchu nad uniesionym stworem (tdEnemy, 26b)
function zjParasol(x, y, r) {
  ctx.save();
  ctx.translate(x, y - r - 11);
  ctx.rotate(CALM ? 0 : 0.14 * Math.sin(5 * T + x * 0.02));
  dmSprite("seed", 1.9, [-11, -9, 11, 17], () => dmSeed(0, 0, 1, 0));
  ctx.restore();
}
// Ruch ozdób (28u, 28w, 30d)
const zjKat = () => (TD.zja && TD.L && TD.L.zjaw === "podmuch" && !CALM ? TD.zja.kat : 0); // o ile dalej obrócił się wiatrak
// dmuchawce rosną przez całe odliczanie, tuż przed wybuchem najmocniej, potem łysieją i odrastają
function zjPuchS() {
  if (!TD.L || TD.L.zjaw !== "puch" || !TD.zja || CALM) return 1;
  const z = TD.zja,
    d = ZJ.puch;
  if (z.p === null) return 1 + 0.1 * (1 - Math.max(0, z.c) / d.co);
  return z.p < 0 ? 1.1 + 0.16 * zjGl((z.p + d.zap) / d.zap) + 0.012 * Math.sin(26 * T) : 1.26 - 0.44 * zjGl(z.p / 0.5) + 0.18 * zjGl((z.p - 2.5) / 2.5);
}
// owce zasypiają po kolei, od wielkiej owcy w lewo; x – miejsce owcy
const zjSpi = (x) => zjJest("sen") && TD.zja.p > (866 - x) / 400;
// wielka owca: głęboki wdech w zapowiedzi, długi wydech na początku fali snu
const zjWdech = () => (!zjJest("sen") || CALM ? 0 : TD.zja.p < 0 ? zjGl((TD.zja.p + 2.5) / 2.2) : 1 - zjGl(TD.zja.p / 1.6));
// latarnie na mapie 3 przygasają na czas snu: (0,0) = środek podstawy
function zjLatarnia() {
  if (!zjJest("sen")) return;
  ctx.globalAlpha = 0.42 * zjGl(TD.zja.p / 1.2) * zjGl((ZJ.sen.trw - TD.zja.p) / 1.8);
  ctx.fillStyle = "#6F62B8";
  ell(10, -31, 6.5, 8.5);
  ctx.globalAlpha = 1;
}

// ---------- dźwięk ----------
Object.assign(SFX, {
  z0_podmuch: (n, z) => (z(1.6, 500, 0.02, 1100, 0, 0.7), n(330, 1.2, 0.012, "sine", 440, 0.3, 0.4)),
  z_podmuch: (n, z) => (z(3.6, 420, 0.03, 1500, 0, 1.1), z(2, 1500, 0.008, 700, 1, 0.6)),
  z0_puch: (n) => [659, 784, 988].forEach((f, i) => n(f, 0.5, 0.014, "sine", 0, 0.28 * i, 0.05)),
  z_puch: (n, z) => (z(1.8, 1600, 0.022, 3400, 0, 0.5), [1319, 1568, 1976, 2349].forEach((f, i) => n(f, 0.4, 0.011, "sine", 0, 0.12 + 0.13 * i))),
  z0_sen: (n, z) => (z(1.6, 420, 0.035, 760, 0, 0.8), n(262, 1.2, 0.02, "sine", 311, 0.2, 0.3)),
  z_sen: (n, z) => (z(2.2, 700, 0.025, 300, 0, 0.5), [784, 659, 523, 392].forEach((f, i) => n(f, 0.9, 0.02, "sine", 0, 0.4 * i, 0.04))),
  grzmot: (n, z) => (z(0.12, 2600, 0.025, 900), z(2.2, 330, 0.1, 160, 0.12, 0.05), n(190, 0.9, 0.03, "triangle", 150, 0.1, 0.05)),
  t_ptak: (n) => {
    const f = 1900 + 500 * Math.random();
    [0, 0.11, 0.2].forEach((a, i) => n(100 * Math.round((f + 180 * i) / 100), 0.08, 0.006, "sine", 100 * Math.round((f + 420) / 100), a));
  },
  t_kropla: (n) => n(880 + 110 * Math.floor(4 * Math.random()), 0.12, 0.008, "sine", 1480),
  t_owca: (n) => [0, 0.09, 0.18, 0.27].forEach((a, i) => n(i % 2 ? 370 : 392, 0.12, 0.007, "triangle", i % 2 ? 349 : 370, a, 0.03)),
  t_dzwonek: (n) => (n(1568, 0.7, 0.006), n(2349, 0.5, 0.003, "sine", 0, 0.02)),
});
// Tło mapy: jedna zapętlona próbka szumu (jedno źródło dźwięku, więc nie obciąża telefonu) i co kilka sekund cichy odgłos.
// f – barwa szumu (Hz), v – głośność (ciszej niż strzały wież: gra bez przerwy, więc inaczej je zagłusza), fal – jak mocno faluje, od – odgłosy. Klucz: styl mapy
const ZJ_TLO = {
  laka: { f: 520, v: 0.0018, fal: 0.6, od: ["t_ptak", "t_ptak", "t_dzwonek"] },
  mietaM: { f: 1500, v: 0.0019, fal: 0.25, od: ["t_kropla", "t_ptak", "t_kropla"] },
  hala: { f: 420, v: 0.0018, fal: 0.5, od: ["t_dzwonek", "t_owca", "t_dzwonek"] },
  burzaM: { f: 2600, v: 0.0017, fal: 0.12, od: ["t_kropla"] },
};
const ZJ_GRA = { k: "", g: null, s: null, n: 0, i: 0, pio: -1 };
function zjSzum(o) {
  const sr = AC.sampleRate,
    n = Math.floor(6 * sr),
    m = Math.floor(0.6 * sr),
    b = AC.createBuffer(1, n, sr),
    x = b.getChannelData(0),
    y = new Float32Array(n + m),
    al = 1 - Math.exp((-6.2832 * o.f) / sr);
  let a = 0,
    c = 0,
    e = 0;
  for (let i = 0; i < n + m; i++) {
    a += al * (2 * Math.random() - 1 - a);
    c += al * (a - c);
    e += 0.02 * (c - e);
    y[i] = (c - e) * (1 - o.fal * (0.5 + 0.5 * Math.cos((6.2832 * i) / n)));
  }
  let r = 0;
  for (let i = 0; i < n; i++) {
    const u = i < m ? i / m : 1;
    x[i] = y[i] * Math.sqrt(u) + (i < m ? y[n + i] * Math.sqrt(1 - u) : 0);
    r += x[i] * x[i];
  } // koniec przechodzi w początek
  r = 1 / Math.sqrt(r / n);
  for (let i = 0; i < n; i++) x[i] *= r * o.v;
  return b;
}
// woła loop (99_start) co klatkę
function zjTlo() {
  if (!AC || AC.state !== "running") return;
  const k = !(ambOff && wiaOff) && TD.L && skyIsTop() && ZJ_TLO[TD.L.sky.styl] ? TD.L.sky.styl : "",
    G = ZJ_GRA,
    t = AC.currentTime;
  if (k !== G.k) {
    if (G.s) (G.g.gain.setTargetAtTime(0, t, 0.3), G.s.stop(t + 1.5));
    G.k = k;
    G.s = null;
    G.n = t + 4;
    if (k) {
      G.s = AC.createBufferSource();
      G.g = AC.createGain();
      G.s.buffer = zjSzum(ZJ_TLO[k]);
      G.s.loop = true;
      G.g.gain.value = 0;
      G.g.gain.setTargetAtTime(1, t, 0.8);
      G.s.connect(G.g);
      G.g.connect(wiaBus);
      G.s.start(t);
    }
  }
  if (!k) return;
  if (t > G.n) ((G.n = t + 5 + 7 * Math.random()), tdSfx(ZJ_TLO[k].od[G.i++ % ZJ_TLO[k].od.length]));
  // grzmot razem z piorunem (32d)
  if (k === "burzaM" && !CALM) {
    const b = Math.floor(T / BU_PIO);
    if (b !== G.pio) {
      if (G.pio >= 0 && T % BU_PIO < 0.3) tdSfx("grzmot");
      G.pio = b;
    }
  }
}

// ---------- Poradnik (29h) ----------
Object.assign(DR_RYS, {
  podmuch() {
    for (const [x, y, l, m] of [
      [24, -10, 62, 1],
      [38, 12, 70, -1],
      [-14, 26, 36, 1],
    ])
      zjSmuga(x, y, l, m, 1, 4);
    for (const [x, y, i] of [
      [-34, -20, 0],
      [6, 27, 2],
      [44, -24, 1],
      [-40, 6, 3],
    ]) {
      ctx.fillStyle = ZJ_PLAT[i];
      ell(x, y, 4.4, 2.7);
    }
  },
  puch() {
    for (const [x, y, s, a] of [
      [0, -9, 2, 0.1],
      [-34, -16, 1.2, -0.4],
      [34, -6, 1.3, 0.45],
      [-20, 14, 0.8, 0.3],
      [24, 20, 0.8, -0.2],
    ])
      dmSeed(x, y, s, a);
  },
  falasnu() {
    ctx.fillStyle = "rgba(255,243,250,.45)";
    ctx.fillRect(-60, -38, 120, 78);
    weObloczek(-26, 12, 0.8, ["#CDBDEB", "#F1EAFF", "#FFFFFF"]);
    weZzz(-4, 10, 0, 1.7);
  },
});
