// 25b_podwodna_akcje.js — Podwodna twierdza, logika cz. 2: koniec gry i nagrody (tdEnd), akcje gracza (budowa, ulepszanie, sprzedaż, algi, zator, ruiny,
// skrzynie, wymiana monet na energię, miny, moc myszki), farma energii, łączenie wież, aury, skarbiec, zwierzęta w tle i główna aktualizacja updateTD.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md). Stan TD i ruch/strzały – 25_podwodna_logika.js.

function tdEnd(win) {
  const L = TD.L,
    i = TD.lv,
    cleared = win ? L.waves : TD.wave - 1,
    perf = win && TD.lost === 0,
    cheese = cleared * L.perWave + (win ? L.winBonus : 0),
    hats = [];
  TDS.best[i] = Math.max(TDS.best[i] || 0, cleared);
  if (win) {
    TDS.won[i] = 1;
    TDS.unl = Math.max(TDS.unl, Math.min(TD_LEVELS.length, i + 2));
  }
  if (perf) TDS.perf[i] = 1;
  for (const h of TD_HATS)
    if (h.lv === i && (h.k === "win" ? win : perf) && HD[h.id] && !HS.disc[h.id]) {
      giveHat(h.id);
      hats.push({ id: h.id, nw: true });
    }
  if (cheese > 0) addCheese(cheese);
  tdSave();
  rapTd("end", win);
  TD.res = { win, cleared, ch: cheese, hats, perf, shown: false, t: 0 };
  TD.mode = win ? "win" : "lose";
  TD.menu = null;
  TD.shots = [];
  if (win) {
    TD.joy = 99;
    tdSfx("win");
  } else {
    TD.fear = 99;
    tdSfx("lose");
  }
}

// ---------- akcje gracza ----------
function tdPay(coins, energy) {
  if (TD.coins < coins) return void (tdMsg("Za mało monet", 1.4), tdSfx("nope")), false;
  if (TD.en < energy) return void tdSfx("nope"), void tdMsg(`Potrzeba ${energy}◆ – dokup energię: dotknij licznika ◆`, 2.4), false;
  TD.coins -= coins;
  TD.en -= energy;
  TD.menu = null;
  return true;
}
function tdBuild(x, y, k) {
  const cost = TD_TOWERS[k].cost;
  if (k === "sk" && tdBankCount() >= TD_SK_MAX) return void (tdSfx("nope"), tdMsg(`Najwyżej ${TD_SK_MAX} skarbce na mapie`, 1.8));
  if (!tdPay(cost, 0)) return;
  TD.towers.push({ k, x, y, lv: 0, cd: 0.2, stun: 0, aim: -1.57, anim: 0, spent: cost, fresh: cost, gen: TD_TOWERS[k].gen ? TD_TOWERS[k].gen[0] : 0 });
  tdFx(x, y - 6, TDC.stoneL, 8);
  tdSfx("build");
  rapTd("build", k);
}
function tdUpgrade(w) {
  const up = TD_TOWERS[w.k].up[w.lv];
  if (!up || !tdPay(up[0], up[1])) return;
  w.spent += up[0];
  if (TD.mode === "build") w.fresh = (w.fresh || 0) + up[0];
  w.lv += 1;
  tdFx(w.x, w.y - 14, TDC.crys, 12, true);
  tdSfx(tdLegend(w) || w.lv === TD_LVM - 1 ? "master" : "upg");
  if (tdLegend(w)) (TD.rings.push({ k: "power", x: w.x, y: w.y - 14, r: TD_LEG_R, t: 0, max: 0.9 }), tdMsg(TD_TOWERS[w.k].n + " – Legenda!", 2.2), (TD.joy = 1.5));
  rapTd("up", w.k);
}
// Zwrot przy sprzedaży: 70%, ale monety wydane w tej samej przerwie wracają w całości (cofnięcie pomyłki)
function tdRefund(w) {
  const fresh = TD.mode === "build" ? w.fresh || 0 : 0;
  return Math.round(0.7 * (w.spent - fresh) + fresh);
}
function tdSell(w) {
  const back = tdRefund(w);
  TD.coins += back;
  rapTd("sell", w.k);
  TD.towers = TD.towers.filter((t) => t !== w);
  TD.menu = null;
  tdText(w.x, w.y - 20, "+" + back);
  tdFx(w.x, w.y - 6, TDC.stoneL, 8);
  tdSfx("coin");
}
function tdCutAlgae(i) {
  if (!tdPay(TD_ALG.cost, 0)) return;
  TD.st.alg[i] = 0;
  const a = TD.L.algae[i];
  tdFx(a.x, a.y, TDC.kelp, 12);
  tdFx(a.pad[0], a.pad[1], TDC.kelp, 10);
  tdMsg("Algi wycięte – nowy krąg!", 2);
  tdSfx("cut");
}
function tdBreakJam() {
  if (!tdPay(0, TD_JAM)) return;
  TD.st.jam = 1;
  tdFx(TD.L.jam.x, TD.L.jam.y, C.rockL, 18);
  tdMsg("Zator rozbity – nowy krąg!", 2);
  tdSfx("boom");
  buzz(30);
}
function tdOpenRuins() {
  if (TD.st.ruins || !tdPay(0, TD_RUIN)) return;
  TD.st.ruins = 1;
  tdFx(TD.L.ruins.x, TD.L.ruins.y - 20, TDC.crys, 16, true);
  tdMsg("Ruiny otwarte – wrogowie płyną dłuższą drogą!", 2.6);
  tdSfx("upg");
}
// Skrzynia kapitana Prozura (mapa wraku): otwierana za darmo, w środku TD_CHEST◆ energii (nadmiar ponad TD_EN_MAX przepada)
function tdOpenChest(i) {
  if (TD.st.chests[i]) return;
  if (TD.en >= TD_EN_MAX) return void (tdSfx("nope"), tdMsg(`Energia pełna (${TD_EN_MAX}◆) – najpierw ją wydaj`, 1.8));
  const [x, y] = TD.L.chests[i],
    got = tdAddEn(TD_CHEST);
  TD.st.chests[i] = 1;
  TD.menu = null;
  tdText(x, y - 30, "+" + got + "◆", TDC.crys);
  tdFx(x, y - 14, "#FFD45E", 16);
  tdFx(x, y - 10, TDC.crys, 10, true);
  tdMsg("Skarb Prozura! +" + got + "◆ energii", 2.2);
  // kryształki lecą łukiem do licznika energii (rysuje tdPzCoinFly w 26h); przy „Mniej ruchu” bez animacji
  if (!CALM) for (let k = 0; k < 2 * got; k++) (TD.cfly = TD.cfly || []).push({ x: x + 8 * Math.sin(k * 2.3), y: y - 16, t0: T, d: 0.08 * k, k: 40 * Math.sin(k * 1.7) });
  TD.joy = 1.5;
  tdSfx("crys");
  tdSfx("upg");
}
// Wymiana monet na 1◆ (okienko z licznika energii w HUD); każda kolejna droższa
function tdSwapEn() {
  if (TD.en >= TD_EN_MAX) return void (tdSfx("nope"), tdMsg(`Energia pełna (${TD_EN_MAX}◆)`, 1.6));
  const cost = tdSwapCost();
  if (!tdPay(cost, 0)) return;
  TD.swapN += 1;
  tdAddEn(1);
  tdMsg(`+1◆ za ${cost} monet · następna: ${tdSwapCost()}`, 1.8);
  tdSfx("crys");
  rapTd("swap", cost);
  tdOpen("swap", 0, 0, null); // okienko zostaje otwarte – można kupić kolejną
}
// Koszt k kolejnych wymian monet na ◆ (każda o TD_SWAP_UP droższa)
function tdSwapCostN(k) {
  let s = 0;
  for (let i = 0; i < k; i++) s += TD_SWAP + TD_SWAP_UP * ((TD.swapN || 0) + i);
  return s;
}
// Dokupuje brakującą energię (do need◆), gdy po zakupie zostanie jeszcze keep monet – przycisk „Dokup ◆ i ulepsz” w menu wieży
function tdBuyEnFor(need, keep) {
  const k = Math.max(0, Math.min(need, TD_EN_MAX) - TD.en);
  if (!k) return true;
  const all = tdSwapCostN(k);
  if (TD.coins < all + keep) return false;
  for (let i = 0; i < k; i++) {
    const c = tdSwapCost();
    TD.coins -= c;
    TD.swapN += 1;
    tdAddEn(1);
    rapTd("swap", c);
  }
  tdMsg(`+${k}◆ za ${all} monet`, 1.8);
  tdSfx("crys");
  return true;
}
function tdBuyMine(i) {
  if (TD.st.mines[i] || !tdPay(TD_MINE.cost, 0)) return;
  TD.st.mines[i] = 1;
  tdSfx("build");
}
// Moc myszki-strażniczki: wszyscy wrogowie na 3 s zamknięci w bańkach
function tdMousePower() {
  if (TD.mode !== "wave" || !TD.power) return;
  TD.power = 0;
  TD.joy = 1.5;
  const [x, y] = TD.L.mouse;
  TD.rings.push({ k: "power", x, y: y - 12, r: 420, t: 0, max: 0.8 });
  for (const e of TD.enemies) if (e.hp > 0) {
    e.freeze = up("td_bub") ? 4.5 : 3; // ulepszenie wiewiórki (14)
    tdFx(e.x, e.y, "#DFF6FF", 5, true);
  }
  try {
    localStorage.setItem("fasolka_td_pow", "1");
  } catch (err) {}
  tdMsg("Bańka ochronna!", 1.4);
  rapTd("power");
  tdSfx("power");
}
// Perłopław: w czasie fali co gen s wyhodowuje kryształek energii
function tdFarm(w, dt) {
  const pool = tdFarmPool() - (TD.fpool || 0), // wspólny limit wszystkich perłopławów na falę
    cap = Math.min(tdFarmCap(w), (w.fn || 0) + pool),
    got = w.fn || 0;
  w.gen = Math.min(w.gen, tdStat(w, "gen")); // po ulepszeniu odliczanie nie może być dłuższe niż nowy czas
  if (got >= cap || (w.gen -= dt) > 0) return;
  w.gen = tdStat(w, "gen");
  w.anim = 1;
  const n = tdAddEn(Math.min(tdMaster(w) ? 2 : 1, cap - got));
  w.fn = got + n;
  TD.fpool = (TD.fpool || 0) + n;
  if (!n) return void tdText(w.x, w.y - 30, "max ◆", "#BDEFFF");
  tdText(w.x, w.y - 30, "+" + n + "◆", "#BDEFFF");
  // otwarte menu wieży pokazuje cenę „Dokup ◆ i ulepsz” z chwili otwarcia – po nowym ◆ odśwież je (ten sam wybór)
  const m = TD.menu;
  if (m && m.kind === "tower") (tdOpen("tower", m.x, m.y, m.ref, 1), (TD.menu.pick = m.pick));
  tdFx(w.x, w.y - 14, TDC.crys, 8, true);
  tdSfx("crys");
}
// ---------- łączenie wież (mutacje) ----------
function tdCanMerge(w) {
  return !!w && !TD_TOWERS[w.k].mut && !TD_TOWERS[w.k].nomix && !tdPassive(w.k);
}
// Sąsiednie wieże, z którymi można połączyć wieżę w
function tdMergeNear(w) {
  if (!tdCanMerge(w)) return [];
  return tdMergeAround(w).filter((o) => o.lv === w.lv);
}
// Sąsiednie wieże do łączenia bez względu na poziom (do podpowiedzi)
function tdMergeAround(w) {
  if (!tdCanMerge(w)) return [];
  return TD.towers.filter((o) => o !== w && tdCanMerge(o) && Math.hypot(o.x - w.x, o.y - w.y) <= TD_MERGE_D);
}
function tdMergeStart(w) {
  TD.menu = null;
  if (TD.en < TD_MERGE) return void (tdSfx("nope"), tdMsg(`Łączenie kosztuje ${TD_MERGE}◆ energii – zbuduj perłopław`, 2.2));
  if (!tdMergeNear(w).length)
    return void (tdSfx("nope"), tdMsg(tdMergeAround(w).length ? `Połączyć można tylko wieże na tym samym poziomie (${w.lv + 1})` : "Obok nie stoi żadna wieża do połączenia", 2.2));
  TD.merge = w;
  tdMsg("Dotknij sąsiedniej wieży, żeby je połączyć", 3);
  tdSfx("tap");
}
function tdMerge(a, b) {
  const m = tdMixOf(a.k, b.k);
  TD.merge = null;
  if (!m || a.lv !== b.lv || !tdPay(0, TD_MERGE)) return;
  a.k = m;
  // mutacja zostaje na tym samym poziomie co łączone wieże
  a.spent += b.spent;
  a.kills = (a.kills || 0) + (b.kills || 0);
  a.fresh = 0;
  a.cd = 0.4;
  a.stun = 0;
  a.anim = 1;
  TD.towers = TD.towers.filter((t) => t !== b);
  TD.rings.push({ k: "power", x: a.x, y: a.y - 14, r: 50, t: 0, max: 0.7 });
  tdFx(b.x, b.y - 10, TDC.crys, 10, true);
  tdFx(a.x, a.y - 14, "#F7C6E6", 16, true);
  tdMsg("Mutacja! Powstał(a): " + TD_TOWERS[m].n, 2.6);
  rapTd("merge", m);
  TD.joy = 1.5;
  tdSfx("mutate");
}
// ---------- aury i skarbiec (nowe wieże) ----------
// Liczy wzmocnienia każdej wieży: bC – mnożnik czasu między strzałami, bR – zasięgu, bD – obrażeń, bP – przebija pancerz.
// Syrena: najsilniejsza w zasięgu (się nie sumują). Legenda (15. poziom): +TD_LEG_D obrażeń wieżom w promieniu TD_LEG_R.
function tdAuras() {
  const sy = TD.towers.filter((s) => TD_TOWERS[s.k].aura),
    leg = TD.towers.filter(tdLegend);
  for (const w of TD.towers) {
    let h = 0,
      r = 0,
      a = 0,
      pc = 0,
      l = 0;
    if (!tdPassive(w.k)) {
      for (const s of sy)
        if (s.stun > 0 ? false : Math.hypot(s.x - w.x, s.y - w.y) <= tdStat(s, "rng")) {
          h = Math.max(h, tdStat(s, "haste"));
          r = Math.max(r, tdStat(s, "srng"));
          a = Math.max(a, tdStat(s, "amp"));
          if (tdMaster(s)) pc = 1;
        }
    }
    for (const g of leg) if (g !== w && Math.hypot(g.x - w.x, g.y - w.y) <= TD_LEG_R) l = TD_LEG_D;
    w.bC = 1 - h;
    w.bR = 1 + r;
    w.bD = 1 + a + l;
    w.bP = pc;
    w.buf = h > 0 || l > 0; // do rysowania nutek / poświaty
  }
}
function tdBankCount() {
  return TD.towers.filter((w) => TD_TOWERS[w.k].bank).length;
}
// Złoty pył: stwór pokonany w zasięgu skarbca (od 3. poziomu) daje dodatkowe monety – liczy się najlepszy skarbiec
function tdDust(e) {
  let d = 0;
  for (const w of TD.towers) if (TD_TOWERS[w.k].bank && Math.hypot(w.x - e.x, w.y - 12 - e.y) <= tdStat(w, "rng")) d = Math.max(d, tdStat(w, "dust"));
  return d;
}
// Wypłata skarbców po fali: każdy płaci swoje, a odsetki (najlepszy skarbiec) liczą się od monet przed wypłatą
function tdBankPay() {
  let sum = 0,
    rate = 0,
    cap = 0;
  for (const w of TD.towers) {
    if (!TD_TOWERS[w.k].bank) continue;
    const pay = tdStat(w, "pay");
    sum += pay;
    if (tdStat(w, "int") > rate) (rate = tdStat(w, "int")), (cap = tdStat(w, "imax"));
    tdText(w.x, w.y - 34, "+" + pay, "#FFD24A");
    tdFx(w.x, w.y - 16, "#FFD45E", 8);
    w.anim = 1;
  }
  const inter = Math.min(cap, Math.floor(TD.coins * rate));
  if (inter > 0) sum += inter;
  TD.coins += sum;
  if (sum) tdSfx("coin");
  return sum;
}
// ---------- pętla ----------
// Tło: bąbelki, rybki i świecący plankton (niezależne od mapy).
function tdAmbUpd(dt) {
  const A = TDamb;
  if (!A.ready) {
    A.ready = true;
    for (let i = 0; i < 26; i++) A.bubbles.push({ x: Math.random() * TD_W, y: Math.random() * TD_H, r: 1 + 2.6 * Math.random(), v: 12 + 20 * Math.random(), ph: 6 * Math.random() });
    for (let i = 0; i < 7; i++) A.fish.push({ x: Math.random() * TD_W, y: 60 + 420 * Math.random(), v: (8 + 10 * Math.random()) * (Math.random() < 0.5 ? -1 : 1), s: 0.6 + 0.6 * Math.random() });
    for (let i = 0; i < 14; i++) A.motes.push({ x: Math.random() * TD_W, y: Math.random() * TD_H, ph: 6 * Math.random(), v: 3 + 5 * Math.random() });
  }
  for (const b of A.bubbles) if ((b.y -= b.v * dt) < -10) Object.assign(b, { y: TD_H + 10, x: Math.random() * TD_W });
  for (const f of A.fish) {
    f.x += f.v * dt;
    if (f.x > TD_W + 30) f.x = -30;
    else if (f.x < -30) f.x = TD_W + 30;
  }
  for (const m of A.motes) if ((m.y -= m.v * dt) < -10) m.y = TD_H + 10;
  // Rzadki gość w tle: żółw albo płaszczka-olbrzym powoli przepływa przez wodę
  if (!A.big && (A.bigT -= dt) <= 0) {
    const dir = Math.random() < 0.5 ? 1 : -1;
    tdSfx("whale");
    A.big = { x: dir > 0 ? -70 : TD_W + 70, y: 80 + 440 * Math.random(), v: dir * (9 + 5 * Math.random()), k: Math.random() < 0.6 ? "turtle" : "manta", s: 0.9 + 0.4 * Math.random() };
  }
  if (A.big) {
    A.big.x += A.big.v * dt;
    if (A.big.x < -90 || A.big.x > TD_W + 90) {
      A.big = null;
      A.bigT = 35 + 35 * Math.random();
    }
  }
}
function updateTD(dt) {
  if (menuOpen || popupOpen) return;
  // otwarte okienko opisu stworów (#bestP, `45`) zatrzymuje falę
  if (tdInfoPaused()) return;
  tdAmbUpd(dt);
  if (!TD.L) return;
  tdVendUpd(dt); // borsuk-nurek (56)
  // przyspieszenie ×2/×4: kilka zwykłych kroków na klatkę (pociski nie przeskakują celów)
  if (TD.mode === "wave") {
    if (TD.speed > 1) rapTd("fast", dt);
    for (let i = 0; i < TD.speed && TD.mode === "wave"; i++) tdSim(dt);
  }
  else if (TD.mode === "build") tdSim(dt);
  for (const p of TD.fx) {
    p.life -= dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= 0.94;
    p.vy = p.vy * 0.94 + (p.bub ? -30 : 40) * dt;
  }
  TD.fx = TD.fx.filter((p) => p.life > 0);
  for (const t of TD.txt) {
    t.t += dt;
    t.y -= 18 * dt;
  }
  TD.txt = TD.txt.filter((t) => t.t < 1);
  for (const r of TD.rings) r.t += dt;
  TD.rings = TD.rings.filter((r) => r.t < r.max);
  if (TD.msg && (TD.msg.t -= dt) <= 0) TD.msg = null;
  TD.joy = Math.max(0, TD.joy - dt);
  TD.fear = Math.max(0, TD.fear - dt);
  TD.back = Math.max(0, TD.back - dt);
  TD.gateFx = Math.max(0, TD.gateFx - dt / 1.4);
  // Okienko z nowymi czapkami chwilę po wygranej.
  const R = TD.res;
  if (R && !R.shown && (R.t += dt) > 1.2) {
    R.shown = true;
    if (R.hats.length) showChest(R.hats, R.hats.length > 1 ? "Dwie czapeczki z głębin!" : "Czapeczka z głębin!");
  }
}
