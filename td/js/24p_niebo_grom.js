// 24p_niebo_grom.js — Little Bean Defense: trzy nowe wieże gromu (mag Magnes, slo Słoik z piorunem, cew Cewki): dane, moce i działanie. Wieża gromu – 24c.
// Role zaakceptowane 25.12.2026 (docs/td/wieze.md):
//   mag – ściąga stwory w jedną gromadę (cofa te z przodu, tdKnock) i zrywa im osłony,
//   slo – ładuje się (w.lad) od strzałów sąsiednich wież, a pełny uderza raz, za to ogromnie,
//   cew – dwie cewki łączy łuk prądu, który rani każdego, kto pod nim przejdzie.
// Woła: tdSkyFire (24c) – OGN_FIRE, tdFire (25) – sloLad, tdSim (25) – gromTick. Rysunki: 28zf.
Object.assign(TD_TOWERS, {
  mag: {
    n: "Magnes",
    d: "Co kilka sekund ściąga grupę stworów w jedno miejsce i zrywa z nich mgłę, tarcze i kubraczki. Stawiaj go przy wieżach, które biją całą grupę. Bossów nie ruszy.",
    lvMax: 4,
    cost: 85,
    up: [
      [60, 0],
      [100, 0],
      [150, TD_MASTER_EN],
    ],
    dmg: [13, 19, 28, 38, 38],
    rng: [116, 121, 126, 133, 133],
    rate: [3.4, 3.3, 3.2, 3, 3],
    area: [70, 74, 78, 110, 80], // z jak daleka ściąga
    kb: [55, 60, 65, 95, 68], // o ile najwyżej
    stop: [0, 0, 0, 0, 0.8],
    lv4: "ściąga z większego kręgu i dużo dalej",
    lv4b: "ściągnięte stwory stoją jeszcze 0,8 s",
    way: ["Wielki magnes", "Elektromagnes"],
    wayI: ["🧲", "❄"],
  },
  slo: {
    n: "Słoik z piorunem",
    d: "Ładuje się od strzałów sąsiednich wież. Pełny uderza jednym ogromnym piorunem w najsilniejszego stwora. Im więcej wież obok, tym częściej.",
    lvMax: 4,
    cost: 90,
    up: [
      [65, 0],
      [110, 0],
      [160, TD_MASTER_EN],
    ],
    dmg: [120, 180, 265, 330, 480],
    rng: [140, 146, 152, 160, 160],
    rate: [3, 3, 3, 3, 3], // najszybciej co tyle s
    lad: [16, 15, 14, 13, 13], // ile ładunku mieści: sąsiadka daje 1 na sekundę strzelania
    cel: [1, 1, 1, 3, 1],
    lv4: "piorun uderza w trzy stwory naraz",
    lv4b: "jeden piorun, za to prawie dwa razy mocniejszy",
    way: ["Rozgałęzienie", "Wielki słoik"],
    wayI: ["×3", "⚡"],
  },
  cew: {
    n: "Cewki",
    d: "Dwie takie wieże łączy łuk prądu, który rani każdego, kto pod nim przejdzie. Postaw je po dwóch stronach drogi. Sama strzela tylko małą iskrą.",
    lvMax: 4,
    cost: 80,
    up: [
      [60, 0],
      [100, 0],
      [150, TD_MASTER_EN],
    ],
    dmg: [12, 18, 26, 38, 27],
    rng: [105, 110, 115, 122, 122],
    rate: [0.6, 0.58, 0.55, 0.5, 0.5],
    luk: [240, 250, 260, 280, 280], // jak daleko sięga łuk
    lin: [1, 1, 1, 1, 3], // z iloma cewkami się łączy
    gru: [20, 20, 20, 32, 20], // pół szerokości łuku
    lv4: "gruby łuk rani mocniej i szerzej",
    lv4b: "łączy się łukami z trzema cewkami",
    way: ["Gruby łuk", "Sieć"],
    wayI: ["⚡", "×3"],
  },
});
Object.assign(TD_MOCE, {
  mag: {
    2: mocChl(0.7, "Opiłki"),
    3: mocZnak(0.15, "Namagnesowanie"),
    5: mocWyb(),
    6: ["lam", 1, "Przebicie", "Trafienie omija pancerz"],
    7: mocObie(),
  },
  slo: {
    2: ["res", 0.3, "Resztka prądu", "Po uderzeniu w słoiku zostaje 30% ładunku"],
    3: ["por", [1, 0.6], "Porażenie", "Trafiony stwór stoi 0,6 s (bossa tylko spowalnia)"],
    5: mocWyb(),
    6: mocLam(),
    7: mocObie(),
  },
  cew: {
    2: mocZnak(0.1),
    3: ["kop", 0.5, "Kopnięcie", "Stwór, który pierwszy raz wejdzie pod łuk, staje na 0,5 s"],
    5: mocWyb(),
    6: mocLam(),
    7: mocObie(),
  },
});
Object.assign(TD_OBIE, { kb: 1, luk: 1, lin: 1, gru: 1, cel: 1 });
const TD_GRO = ["grom", "mag", "slo", "cew"]; // wieże gromu
const SLO_R = 165, // z jak daleka strzały ładują słoik
  SLO_SAM = 0.5, // tyle ładunku na sekundę zbiera sam
  SLO_OBOK = 0.25; // mały rozprysk obok trafionego
const sloPelny = (w) => Math.min(1, (w.lad || 0) / tdStat(w, "lad"));
// Strzał wieży w ładuje słoiki obok: tyle, ile s zajmuje jej jeden strzał
function sloLad(w) {
  if (w.k === "slo") return;
  for (const s of TD.towers)
    if (s.k === "slo" && Math.hypot(s.x - w.x, s.y - w.y) <= SLO_R) {
      if (sloPelny(s) < 1 && tdStat(w, "rate") > 0.4) TD.rings.push({ k: "ladu", x: w.x, y: w.y - 26, x2: s.x, y2: s.y - 26, t: 0, max: 0.3 });
      s.lad = Math.min(tdStat(s, "lad"), (s.lad || 0) + Math.min(4, tdStat(w, "rate")));
    }
}
function gromTick(dt) {
  if (TD.mode !== "wave" || !TD.enemies.length) return;
  for (const s of TD.towers) if (s.k === "slo" && !(s.stun > 0)) s.lad = Math.min(tdStat(s, "lad"), (s.lad || 0) + SLO_SAM * dt);
}
// Cewki połączone z w: najbliższe, najwyżej lin
const cewPary = (w) =>
  TD.towers
    .filter((o) => o !== w && o.k === "cew" && Math.hypot(o.x - w.x, o.y - w.y) <= tdStat(w, "luk"))
    .sort((a, b) => Math.hypot(a.x - w.x, a.y - w.y) - Math.hypot(b.x - w.x, b.y - w.y))
    .slice(0, tdStat(w, "lin"));
// Odległość stwora od odcinka między wieżami
function cewOdl(e, a, b) {
  const dx = b.x - a.x,
    dy = b.y - a.y,
    f = Math.max(0, Math.min(1, ((e.x - a.x) * dx + (e.y - a.y) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(e.x - a.x - f * dx, e.y - a.y - f * dy);
}
Object.assign(OGN_FIRE, {
  mag(w, inR) {
    const list = TD.enemies.filter(inR),
      r = tdStat(w, "area"),
      c = list.length && zieGrupa(list, r);
    if (!c) return false;
    const gr = tdNear(c.x, c.y, r),
      kb = tdStat(w, "kb"),
      st = tdStat(w, "stop");
    // wszyscy z tej samej drogi wracają do ostatniego w gromadzie
    for (const e of gr) {
      const tyl = Math.min(...gr.filter((o) => o.route === e.route).map((o) => o.d));
      tdZdarcie(e);
      tdHit(e, tdStat(w, "dmg"), false, false, w);
      if (e.hp <= 0 || TD_EN[e.t].boss) continue;
      const cof = Math.min(e.d - tyl, kb) * (tdHeavy(e) ? 0.5 : 1);
      if (cof > 4) tdKnock(e, cof, w);
      if (st) (tdStop(e, st), (e.ice = 0));
    }
    TD.rings.push({ k: "magn", x: w.x, y: w.y - 42 * tdTopK(), x2: c.x, y2: c.y, r, t: 0, max: 0.6 });
    w.aim = Math.atan2(c.y - w.y, c.x - w.x);
    w.anim = 1;
    tdSfx("mag");
    return true;
  },
  slo(w, inR, tx) {
    if (sloPelny(w) < 1) return false;
    const list = TD.enemies.filter(inR).sort((a, b) => b.hp - a.hp);
    if (!list.length) return false;
    const d = tdStat(w, "dmg"),
      por = tdMoc(w, "por");
    for (const e of list.slice(0, tdStat(w, "cel"))) {
      const { x, y } = e;
      TD.rings.push({ k: "beam", x: tx, y: w.y - 40 * tdTopK(), x2: x, y2: y, t: 0, max: 0.4, c: "grom" }, { k: "slam", x, y, r: 34, t: 0, max: 0.5 });
      tdHit(e, d, false, false, w);
      if (por && e.hp > 0) (tdStop(e, por[1]), (e.ice = 0));
      for (const o of tdNear(x, y, 34)) if (o !== e) tdWtor(o, SLO_OBOK * d, w);
    }
    w.lad = (tdMoc(w, "res") || 0) * tdStat(w, "lad");
    w.anim = 1.5;
    tdSfx("slo");
    return true;
  },
  cew(w, inR, tx) {
    const d = tdStat(w, "dmg"),
      kop = tdMoc(w, "kop"),
      byly = new Set(),
      y0 = w.y - 32 * tdTopK();
    for (const o of cewPary(w)) {
      const l = TD.enemies.filter((e) => e.hp > 0 && !byly.has(e) && cewOdl(e, w, o) <= tdStat(w, "gru") + 4);
      if (!l.length) continue;
      for (const e of l) {
        byly.add(e);
        tdHit(e, d, false, true, w);
        if (kop && !e.kopn && e.hp > 0) ((e.kopn = 1), tdStop(e, kop), (e.ice = 0));
        TD.rings.push({ k: "spad", x: e.x, y: e.y - 6, t: 0, max: 0.25 });
      }
      TD.rings.push({ k: "luk", x: tx, y: y0, x2: o.x, y2: o.y - 32 * tdTopK(), g: tdStat(w, "gru") > 25 ? 1 : 0, t: 0, max: 0.3 });
    }
    if (!byly.size) {
      // nikogo pod łukiem: iskra w najbliższego bazy
      const e = wodKolej(TD.enemies.filter(inR))[0];
      if (!e) return false;
      TD.rings.push({ k: "beam", x: tx, y: y0, x2: e.x, y2: e.y, t: 0, max: 0.2, c: "grom" });
      tdHit(e, d, false, false, w);
    }
    w.anim = 1;
    tdSfx("cew");
    return true;
  },
});
// ---------- opisy ----------
Object.assign(OGN_TXT, {
  mag: (v) =>
    `Co ${tdNum(v("rate"))} s ściąga stwory z kręgu ${v("area")} w jedno miejsce (najwyżej o ${v("kb")}), zrywa osłony i zadaje ${v("dmg")} obrażeń` +
    (v("stop") ? ` · trzyma je ${tdNum(v("stop"))} s` : "") +
    ` · zasięg ${v("rng")}`,
  slo: (v) =>
    `Piorun ${v("dmg")} obrażeń w ${v("cel") > 1 ? "trzy najsilniejsze stwory" : "najsilniejszego stwora"} · pełny po ${v("lad")} s strzelania jednej wieży obok, dwie ładują dwa razy szybciej · zasięg ${v("rng")}`,
  cew: (v) =>
    `Łuk do ${v("lin") > 1 ? v("lin") + " cewek" : "cewki"} najwyżej ${v("luk")} dalej: ${v("dmg")} obrażeń każdemu pod nim co ${tdNum(v("rate"))} s · bez łuku iskra w jednego stwora, zasięg ${v("rng")}`,
});
TD_STATY.push(
  { k: "lad", i: "⚡", f: String, n: "Pełny po", l: "ładunków do pełna", c: "#FFF1C2" },
  { k: "cel", i: "➶", f: String, n: "Uderza w stworów", l: "uderza w stworów", c: "#E4E6FA" },
  { k: "luk", i: "⌒", f: String, n: "Łuk sięga", l: "łuk sięga", c: "#FFF1C2" },
  { k: "lin", i: "✚", f: String, n: "Łączy się z", l: "cewek w łuku", c: "#E4E6FA" },
  { k: "gru", i: "↔", f: String, n: "Szerokość łuku", l: "szerokość łuku", c: "#FFE9DC" },
);
