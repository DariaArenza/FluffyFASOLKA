// 25b_podwodna_akcje.js — Little Bean Defense, logika cz. 2: koniec gry i nagrody (tdEnd), akcje gracza (budowa, ulepszanie, sprzedaż,
// wymiana monet na energię, moc myszki), aura altany (tdAuras) i główna aktualizacja updateTD.
// Stan TD i ruch/strzały – 25_podwodna_logika.js.

// Gwiazdki za wygraną: 1 – mapa ukończona, 2 – stracone najwyżej TD_STAR2 żyć, 3 – żadne
const TD_STAR2 = 5;
const tdStars = (lost) => (lost ? (lost <= TD_STAR2 ? 2 : 1) : 3);
// Dalsza gra z tymi samymi wieżami: po 20. fali wyzwanie do setnej (kryształ odzyskuje wszystkie życia), po setnej gra bez końca
function tdInfGo() {
  const c = tdWaveBonus(TD.L, TD.wave);
  TD.inf = true;
  if (TD.wave < TD_FAR) TD.infOld = tdWyn().inf[TD.lv] || 0; // rekord sprzed tej gry
  TD.lives = Math.max(TD.lives, TD.L.lives);
  TD.res = null;
  TD.mode = "build";
  TD.joy = 1;
  tdForkTurn();
  TD.coins += c;
  tdAddEn(1);
  tdMsg(TD.wave < TD_FAR ? `Gramy do setnej fali! Życia odnowione, +${c} monet, wieże rosną do 7. poziomu` : `Gra bez końca! Życia odnowione, +${c} monet`, 5);
  tdSfx("start");
}
function tdInfSave() {
  const W = tdWyn();
  W.inf[TD.lv] = Math.max(W.inf[TD.lv] || 0, TD.wave);
  tdSave();
}
function tdInfEnd() {
  const w = TD.wave - 1,
    old = TD.infOld || 0;
  tdGraDel(); // porażka usuwa zapis trwającej gry (33e)
  TD.res = { win: false, inf: 1, cleared: w, rec: w > old, ch: 0, hats: [], perf: false, shown: false, t: 0 };
  TD.mode = "lose";
  TD.menu = TD.merge = null;
  TD.shots = [];
  TD.fear = 99;
  tdSfx(w > old ? "win" : "lose");
}
function tdEnd(win) {
  if (TD.inf) return void tdInfEnd();
  const L = TD.L,
    i = TD.lv,
    cleared = win ? L.waves : TD.wave - 1,
    perf = win && TD.lost === 0,
    cheese = cleared * L.perWave + (win ? L.winBonus : 0),
    hats = [],
    stars = win ? tdStars(TD.lost) : 0;
  // wyniki zwykłego albo trudnego poziomu (24i); wygrana na trudnym zalicza też zwykły, więc otwiera następną mapę
  for (const W of TD.tru ? (win ? [TDS.tru, TDS] : [TDS.tru]) : [TDS]) {
    W.best[i] = Math.max(W.best[i] || 0, cleared);
    if (win) W.won[i] = 1;
    if (perf) W.perf[i] = 1;
    W.stars[i] = Math.max(W.stars[i] || 0, stars);
  }
  if (win) {
    TDS.unl = Math.max(TDS.unl, Math.min(TD_LEVELS.length, i + 2));
  }
  for (const h of TD_HATS)
    if (h.lv === i && (h.k === "win" ? win : perf) && HD[h.id] && !HS.disc[h.id]) {
      giveHat(h.id);
      hats.push({ id: h.id, nw: true });
    }
  if (cheese > 0) addCheese(cheese);
  tdSave();
  rapTd("end", win);
  TD.res = { win, cleared, ch: cheese, hats, perf, stars, shown: false, t: 0 };
  TD.mode = win ? "win" : "lose";
  win ? tdGraSave(1) : tdGraDel(); // po wygranej można wrócić do wyzwania 100 fal (33e)
  TD.menu = TD.merge = null;
  TD.shots = [];
  TD.fog = [];
  TD.back = [];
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
  if (TD.coins < coins) return (void (tdMsg("Za mało monet", 1.4), tdSfx("nope")), false);
  if (TD.en < energy) return (void tdSfx("nope"), void tdMsg(`Potrzeba ${energy}◆ – kup je za monety: dotknij „+” u góry`, 3), false);
  TD.coins -= coins;
  TD.en -= energy;
  TD.menu = null;
  return true;
}
function tdBuild(x, y, k) {
  const cost = tdCena(k),
    gratis = tdGratis(k);
  if (!tdPay(cost, 0)) return;
  if (gratis) TD.gratis = (TD.gratis || "") + k;
  TD.towers.push({ k, x, y, lv: 0, rk: 0, cd: 0.2, stun: 0, aim: -1.57, anim: 0, spent: cost, fresh: cost, gr: gratis ? TD.wave + 1 : 0 });
  if (TD.msg && TD.msg.wieza) TD.drogaPo ? (tdMsg("Świetnie! Dostaw drugą wieżę i dotknij „Fala 1”", 6), (TD.msg.dol = 1)) : (TD.msg = null);
  tdFx(x, y - 6, TDC.stoneL, 8);
  tdSfx("build");
  tdSfx({ kry: "kr", grom: "st" }[k] || k); // wieża przedstawia się swoim odgłosem
  rapTd("build", k);
  tdMergeTip(tdTowerAt(x, y));
}
// b – druga droga 4. poziomu (lv 4 zamiast 3, zob. 24c)
function tdUpgrade(w, b) {
  const up = TD_TOWERS[w.k].up[w.lv];
  if (!up || !tdPay(up[0], up[1])) return;
  w.spent += up[0];
  if (TD.mode === "build") {
    w.fresh = (w.fresh || 0) + up[0];
    w.freshEn = (w.freshEn || 0) + up[1];
  }
  w.lv += b && w.lv === 2 ? 2 : 1;
  tdFx(w.x, w.y - 14, TDC.crys, 12, true);
  tdMocMsg(w);
  if (tdMaster(w)) TD.rings.push({ k: "up4", x: w.x, y: w.y, b: w.lv === 4, t: 0, max: 1.1 }); // rozbłysk mistrza (28p)
  tdSfx(tdMaster(w) ? "master" : "upg");
  rapTd("up", w.k);
  tdMergeTip(w);
}
// Zwrot przy sprzedaży: 70%, ale monety wydane w tej samej przerwie wracają w całości (cofnięcie pomyłki)
function tdRefund(w) {
  const fresh = TD.mode === "build" ? w.fresh || 0 : 0;
  return Math.round((kar("handl") ? 1 : 0.7) * (w.spent - fresh) + fresh);
}
// Energia ◆ wraca tylko wtedy, gdy wydano ją w tej samej przerwie
const tdRefundEn = (w) => (TD.mode === "build" ? w.freshEn || 0 : 0);
function tdSell(w) {
  if (w.gr && TD.mode === "build" && w.gr === TD.wave + 1) TD.gratis = (TD.gratis || "").replace(w.k, ""); // cofnięcie pomyłki oddaje też zniżkę (33d)
  const back = tdRefund(w);
  TD.coins += back;
  tdAddEn(tdRefundEn(w));
  rapTd("sell", w.k);
  TD.towers = TD.towers.filter((t) => t !== w);
  TD.menu = null;
  tdText(w.x, w.y - 20, "+" + back);
  tdFx(w.x, w.y - 6, TDC.stoneL, 8);
  tdSfx("coin");
}
// Wymiana monet na 1◆ (okienko z licznika energii w HUD); każda kolejna droższa
function tdSwapEn() {
  if (TD.en >= TD_EN_MAX) return void (tdSfx("nope"), tdMsg(`Masz już komplet diamentów (${TD_EN_MAX}◆)`, 1.6));
  const cost = tdSwapCost();
  if (!tdPay(cost, 0)) return;
  TD.swapN += 1;
  tdAddEn(1);
  tdMsg(`+1◆ za ${cost} monet · następna: ${tdSwapCost()}`, 1.8);
  tdSfx("crys");
  rapTd("swap", cost);
  tdOpen("swap", 0, 0, null); // okienko zostaje otwarte – można kupić kolejną
}
// ---------- altana (aura) ----------
// Liczy wzmocnienia każdej wieży od altan w zasięgu: bC – mnożnik czasu między strzałami, bD – obrażeń.
// Altany się nie sumują – działa najsilniejsza.
// Daleka latarnia nie przyspiesza innych latarni i nie dodaje się do altan („Razem raźniej”): inaczej kilka latarni rozpędzało się nawzajem (testerzy, 0.9.98).
// Środek koła altany leży na kręgu (y), a wież strzelających 12 px wyżej – tak samo rysuje je tdDrawRange (26c).
const tdRngY = (k, y) => (TD_TOWERS[k].aura ? y : y - 12);
// Czy altana rodzaju k z miejsca (x, y) i zasięgiem r obejmuje krąg p
const tdAuraIn = (k, x, y, r, p) => Math.hypot(x - p.x, tdRngY(k, y) - p.y) <= r;
function tdAuras() {
  const al = TD.towers.filter((s) => TD_TOWERS[s.k].haste && !(s.stun > 0) && !(s.wel > 0));
  for (const w of TD.towers) {
    let h,
      hh = [], // przyspieszenia od altan w zasięgu: [ile, wieża]
      hd = 0, // przyspieszenie od Dalekich latarni
      zh = null, // skąd przyspieszenie, obrażenia i zasięg (37)
      za = null,
      zr = null,
      zm = null, // Zimowa altana: trafienia spowalniają (24r)
      o = 0, // osłona przed grzmotem i włóczką (24g)
      a = 0,
      r = 0;
    if (!TD_TOWERS[w.k].aura)
      for (const s of al)
        if (s !== w && tdAuraIn(s.k, s.x, s.y, tdStat(s, "rng"), w)) {
          if (s.k !== "dal") hh.push([tdHaste(s), s]);
          else if (w.k !== "dal" && tdStat(s, "haste") > hd) ((hd = tdStat(s, "haste")), (zh = s));
          o = Math.max(o, tdMoc(s, "osl") || 0);
          if (s.k === "zim" && (!zm || tdStat(s, "slow") < tdStat(zm, "slow"))) zm = s;
          if (tdStat(s, "amp") > a) ((a = tdStat(s, "amp")), (za = s));
          if (tdStat(s, "reach") > r) ((r = tdStat(s, "reach")), (zr = s));
        }
    hh.sort((p, q) => q[0] - p[0]);
    h = hh.length ? hh[0][0] : 0;
    let zn = h ? hh[0][1] : null;
    // „Razem raźniej” (33d); Zimowa altana i Karuzela (pole sama, 24r) się nie dodają
    const zw = tdDrz("alt3") ? hh.filter((q) => !TD_TOWERS[q[1].k].sama) : [];
    if (zw[1] && zw[0][0] + 0.5 * zw[1][0] > h) ((h = zw[0][0] + 0.5 * zw[1][0]), (zn = zw[0][1]));
    if (h >= hd) zh = zn;
    else h = hd;
    w.bC = (1 - h) * (h && tdDrz("alt4") && TD.mode === "wave" && TD.falT < 8 ? 0.5 : 1); // „Natchnienie”
    w.bO = o;
    w.zim = zm;
    w.bD = 1 + a;
    w.bR = 1 + r;
    w.bH = h; // Wiatraczek: o tyle mocniej spowalnia (tdWiaSlow, 24c)
    w.buf = h > 0; // do rysowania poświaty
    // komu dopisać pomoc (prTraf, 37) i lista na kartę wieży
    w.zrC = zh;
    w.zrCh = 1 - w.bC;
    w.zrD = za;
    w.zrDk = w.bD;
    if (zh) (prDodaj(w, TD_TOWERS[zh.k].n, "c", w.bC), prDodaj(w, TD_TOWERS[zh.k].n, "h", 1 + h));
    if (zm) prDodaj(w, TD_TOWERS.zim.n, "s", tdStat(zm, "slow"));
    if (za) prDodaj(w, TD_TOWERS[za.k].n, "d", w.bD);
    if (zr) prDodaj(w, TD_TOWERS[zr.k].n, "r", w.bR);
  }
  kartAuras(); // karty (34b)
}
function updateTD(dt) {
  if (menuOpen || popupOpen) return;
  if (TD_PAUSE.open) return; // otwarte Menu zatrzymuje grę (29d)
  if (TD_RULES.open || TD_DRZW.open) return; // otwarty Poradnik (28i) i Ulepszenia (33d) zatrzymują grę
  // otwarte okienko opisu stworów (#bestP, `45`) zatrzymuje falę
  if (tdInfoPaused()) return;
  if (TD_KARW.open || kartCzeka()) return; // wybór karty (34b)
  if (TD_ZYW.open) return; // „Żywioły” (24j)
  if (TD_UCZW.open) return; // „Stwory się uczą” (36)
  if (TD_OBRW.open) return; // „Obrażenia wież” (37)
  if (KUP_O.open) return; // kram kupca (38c)
  if (TD_ALBUM.open) return; // karta nowego stwora albo odcinka drogi (29e)
  if (!TD.L) return;
  if (TD.bossIn && (TD.bossIn.t += dt) >= TD_BOSS_T) TD.bossIn = null; // wejście bossa (29f)
  przejTick(dt); // przejazd kamery na starcie (26h)
  przUpd(dt); // przelatujące ptaki i chmury (29g)
  tdAlbumTick();
  kupTick(dt); // wędrowny kupiec (38)
  // przyspieszenie ×2/×4/×6: kilka zwykłych kroków na klatkę (pociski nie przeskakują celów)
  oblCelTick(dt);
  uczTick(); // 36
  odkTick(); // nowe wieże w pierwszej grze (24i)
  zyZapowiedz(dt); // zapowiedź żywiołów fali (24j)
  prTick(dt); // 37
  wiTick(); // celowanie wiatrem (35b)
  TD.wstrz = Math.max(0, (TD.wstrz || 0) - dt);
  if (TD.wstrz > 0.22) dt *= 0.15; // mgnienie zatrzymania przy uderzeniu obłoku (34d)
  if (TD.cel || TD.wce)
    tdSim(OBL_WOLNO * dt); // w czasie celowania gra zwalnia
  else if (TD.mode === "wave") {
    if (TD.speed > 1) rapTd("fast", dt);
    for (let i = 0; i < TD.speed && TD.mode === "wave"; i++) tdSim(dt);
  } else if (TD.mode === "build") (tdSim(dt), tdGraTick(), tdAutoTick(dt)); // fale ruszają same (26g)
  for (const p of TD.fx) {
    p.life -= dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= 0.94;
    p.vy = p.vy * 0.94 + (p.bub ? -30 : 40) * dt;
  }
  TD.fx = TD.fx.filter((p) => p.life > 0);
  for (const t of TD.txt) {
    if (t.gold) t.age += dt;
    t.t += dt;
    t.y -= 18 * dt;
  }
  TD.txt = TD.txt.filter((t) => t.t < 1);
  for (const r of TD.rings) r.t += dt;
  TD.rings = TD.rings.filter((r) => r.t < r.max);
  if (TD.msg && (TD.msg.t -= dt) <= 0) TD.msg = null;
  TD.joy = Math.max(0, TD.joy - dt);
  TD.fear = Math.max(0, TD.fear - dt);
  TD.gateFx = Math.max(0, TD.gateFx - dt / 1.4);
  TD.hurt = Math.max(0, TD.hurt - dt / 0.8);
  TD.shine = Math.max(0, TD.shine - dt / 1.8);
  // Okienko z nowymi czapkami chwilę po wygranej.
  const R = TD.res;
  if (R) R.t += dt; // zegar idzie dalej także po pokazaniu przycisków – inaczej trzecia gwiazdka się nie zapala
  if (R && !R.shown && R.t > 1.2) {
    R.shown = true;
    if (R.hats.length) showChest(R.hats, R.hats.length > 1 ? "Dwie czapeczki z głębin!" : "Czapeczka z głębin!");
  }
}
