// RPG „Mysia Wyprawa” – silnik walki (sekcja 32). Nic nie rysuje: ta sama walka działa
// na ekranie Poligonu (20, 21) i w symulacji bez rysowania (13, rpg/test/symulacja.js).
// Stan walki = obiekt B. Jednostka = obiekt u (side "H" bohater, "E" wróg; line "F"/"B").

// Losowanie z ziarnem – ta sama walka z tym samym ziarnem przebiega tak samo.
function wRng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0; let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function wJednostka(d, side, line, idx) {
  return {
    id: side + idx, side, idx, typ: d.id, name: d.krotko || d.name, line, kind: d.kind, boss: !!d.boss,
    maxHp: d.hp, hp: d.hp, atk: d.atk, def: d.def, spd: d.spd, en: d.en || 0,
    st: {}, t: 0, dead: false, queued: null, aim: 1, first: true, hurt: false, ciosAkcja: -1,
    stats: { dmg: 0, heal: 0, tarcza: 0, taken: 0, akcje: 0, um: 0, super: 0, zabite: 0 }
  };
}

// cfg: { heroes: [{id, line, mn}], leader: id, group: id, seed, auto }
// Wyprawa (15_postep.js): h.mn = {hp, atk, def} – mnożnik z poziomu i ulepszeń;
// cfg.grupaDef = {nazwa, sklad} zamiast RPG_GRUPY[group]; cfg.wrogMn = {hp, atk, def} – siła wrogów lokacji.
function wMnoz(u, mn) {
  if (!mn) return;
  u.maxHp = u.hp = Math.round(u.maxHp * (mn.hp || 1));
  u.atk = Math.round(u.atk * (mn.atk || 1));
  u.def = Math.round(u.def * (mn.def || 1));
}
function wStworz(cfg) {
  const B = {
    rng: wRng(cfg.seed || 1), time: 0, units: [], log: [], ev: [], over: false, win: false, powod: "",
    superBar: 0, superQ: false, auto: cfg.auto !== false, target: null, leader: null,
    akcja: 0, round: 1, rumPas: false, aktor: null, cicho: !!cfg.cicho
  };
  cfg.heroes.forEach((h, i) => {
    const u = wJednostka(RPG_BOH[h.id], "H", h.line, i);
    wMnoz(u, h.mn);
    u.pelna = !!h.pelna;        // ★5: pasywna w pełni w obu liniach
    u.tani1 = h.tani1 || 0;     // ★3: umiejętność 1 tańsza
    B.units.push(u);
    if (h.id === cfg.leader) B.leader = u;
  });
  const ile = {};
  const sklad = (cfg.grupaDef || RPG_GRUPY[cfg.group]).sklad;
  sklad.forEach(e => ile[e.t] = (ile[e.t] || 0) + 1);
  const nr = {};
  sklad.forEach((e, i) => {
    const d = RPG_WROG[e.t];
    const u = wJednostka(d, "E", e.l, i);
    u.maxHp = u.hp = Math.round(d.hp * RPG_STROJ.wrogHp);
    u.atk = Math.round(d.atk * RPG_STROJ.wrogAtk);
    wMnoz(u, cfg.wrogMn);
    nr[e.t] = (nr[e.t] || 0) + 1;
    if (ile[e.t] > 1) u.name = d.name + " " + nr[e.t];
    B.units.push(u);
  });
  // Dowódca (Kapitan Cynamon): drużyna zaczyna z większą energią.
  B.units.filter(u => u.typ === "cynamon" && u.side === "H").forEach(c =>
    wZywi(B, "H").forEach(x => x.en = Math.min(100, x.en + Math.round(10 * wPas(c)))));
  // Runda = czas ruchu najwolniejszej jednostki (C8).
  B.roundLen = 1000 / Math.min(...B.units.map(u => u.spd));
  B.maxTime = RPG_STROJ.limitRund * B.roundLen;
  B.units.forEach(u => u.t = wInterwal(u));
  return B;
}

function wSzybkosc(u) {
  let s = u.spd;
  if (u.st.lepki) s *= RPG_STROJ.lepki;
  if (u.boss && u.st.zam) s *= RPG_STROJ.bossZam;
  return s;
}
function wInterwal(u) { return 1000 / wSzybkosc(u); }

function wZywi(B, side) { return B.units.filter(x => !x.dead && x.side === side); }
function wWrogowie(B, u) { return wZywi(B, u.side === "H" ? "E" : "H"); }
function wSojusznicy(B, u) { return wZywi(B, u.side); }
function wProc(u) { return u.hp / u.maxHp; }

// Kto działa następny: najmniejszy czas, remis – wyższa szybkość, potem drużyna gracza (C1).
function wPorownaj(a, b, ta, tb) {
  if (ta !== tb) return ta - tb;
  if (a.spd !== b.spd) return b.spd - a.spd;
  return (a.side === "H" ? 0 : 1) - (b.side === "H" ? 0 : 1);
}
function wKolejny(B) {
  let best = null;
  for (const u of B.units) if (!u.dead && (!best || wPorownaj(u, best, u.t, best.t) < 0)) best = u;
  return best;
}
// Pasek kolejki: n najbliższych ruchów (przy obecnych statusach).
function wPodglad(B, n) {
  const ts = new Map(); const out = [];
  B.units.forEach(u => { if (!u.dead) ts.set(u, u.t); });
  for (let i = 0; i < n && ts.size; i++) {
    let best = null;
    for (const [u, t] of ts) if (!best || wPorownaj(u, best, t, ts.get(best)) < 0) best = u;
    out.push(best);
    ts.set(best, ts.get(best) + wInterwal(best));
  }
  return out;
}

function wLog(B, txt) { if (!B.cicho) B.log.push({ r: B.round, txt }); }
function wEv(B, e) { if (!B.cicho) B.ev.push(e); }

// Osiągalni wrogowie: wręcz – tylko przód, póki ktoś w nim stoi; "dal" i "skok" – wszyscy (D3).
function wOsiagalni(B, u, zasieg) {
  const wr = wWrogowie(B, u);
  if (zasieg !== "wrecz") return wr;
  const przod = wr.filter(x => x.line === "F");
  return przod.length ? przod : wr;
}
// Cel ataku (C6): Prowokacja → cel drużyny → najmniejszy % HP. Wrogowie: losowo, przód 2× częściej.
function wCel(B, u, zasieg) {
  const os = wOsiagalni(B, u, zasieg);
  if (!os.length) return null;
  const prow = os.filter(x => x.st.prow);
  if (prow.length) return prow[0];
  if (u.side === "H") {
    if (B.target && os.includes(B.target)) return B.target;
    return os.reduce((a, b) => wProc(b) < wProc(a) ? b : a);
  }
  let sum = 0; os.forEach(x => sum += x.line === "F" ? 2 : 1);
  let r = B.rng() * sum;
  for (const x of os) { r -= x.line === "F" ? 2 : 1; if (r < 0) return x; }
  return os[os.length - 1];
}
function wNajranniejszy(B, u) {
  const s = wSojusznicy(B, u);
  return s.length ? s.reduce((a, b) => wProc(b) < wProc(a) ? b : a) : null;
}

// Pasywna działa w pełni w swojej linii, w drugiej za połowę (sekcja 30); ★5 później.
function wPas(u) { return u.pelna || u.line === RPG_BOH[u.typ].linia ? 1 : 0.5; }
function wKoszt(u, k) { return RPG_BOH[u.typ].um[k].koszt - (k == 1 ? u.tani1 || 0 : 0); }

function wUnik(u) {
  if (u.typ === "igielka") return 0.15 + (u.line === "B" ? 0.10 : 0);
  if (u.typ === "kminek") return 0.10 * wPas(u);
  return 0;
}

// Atak: zwraca zadane obrażenia albo −1 (unik / brak celu).
// o: { nazwa, wrecz (cios w zwarciu – kontra Bruna), podst (atak podstawowy), kryt (szansa), mn (dodatkowy mnożnik), kontra }
function wAtak(B, u, c, mult, o) {
  o = o || {};
  if (!c || c.dead) return -1;
  if (B.rng() < wUnik(c)) {
    wLog(B, u.name + ": " + o.nazwa + " → " + c.name + " – unik!");
    wEv(B, { typ: "unik", u: c });
    return -1;
  }
  let m = mult * (o.mn || 1);
  if (o.podst && u.kind === "wrecz" && u.line === "B") m *= RPG_STROJ.wreczZTylu;
  if (u.typ === "lukrecja" && (c.st.lepki || c.st.zam)) m *= 1 + 0.2 * wPas(u);
  if (u.typ === "pestka" && !u.hurt) m *= 1 + 0.25 * wPas(u);
  if (c.st.namierz) m *= 1 + RPG_STROJ.namierz;
  if (u.st.sila) m *= 1 + u.st.sila.v;
  if (u.typ === "okruszka" && c.line === "F") m *= 1 + 0.15 * wPas(u);
  if (u.typ === "orzeszek" && c.line === "B") m *= 1 + 0.2 * wPas(u);
  if (u.typ === "parmezan" && wProc(u) < 0.5) m *= 1 + 0.3 * wPas(u);
  let kryt = o.kryt || 0;
  if (u.typ === "igielka" && u.line === "F") kryt += 0.10;
  const czyKryt = (u.typ === "igielka" && u.first) || B.rng() < kryt;
  if (czyKryt) m *= RPG_STROJ.kryt;
  let obrona = c.def * (c.st.obr ? 1 + c.st.obr.v : 1);
  if (c.typ === "guzik" && c.st.tarcza) obrona *= 1 + 0.3 * wPas(c);
  const los = 1 - RPG_STROJ.los + B.rng() * 2 * RPG_STROJ.los;
  const dmg = Math.max(1, Math.round(u.atk * m * 100 / (100 + obrona) * los));
  u.first = false;
  wZadaj(B, u, c, dmg, { nazwa: o.nazwa, kryt: czyKryt });
  // Kontratak Bruna (Twardy naparstek) – tylko na ciosy w zwarciu.
  if (c.typ === "bruno" && !c.dead && !u.dead && o.wrecz && !o.kontra && B.rng() < 0.2 * wPas(c)) {
    wLog(B, c.name + " kontratakuje!");
    wAtak(B, c, u, 0.8, { nazwa: "Kontra", wrecz: 1, kontra: 1 });
  }
  return dmg;
}

// Zadanie obrażeń (już po obronie). Tarcza przyjmuje pierwsza.
function wZadaj(B, src, c, dmg, info) {
  info = info || {};
  let reszta = dmg;
  if (c.st.tarcza) {
    const t = c.st.tarcza;
    const z = Math.min(t.v, reszta);
    t.v -= z; reszta -= z;
    if (t.v <= 0) delete c.st.tarcza;
  }
  c.hp = Math.max(0, c.hp - reszta);
  c.hurt = true;
  c.stats.taken += dmg;
  if (src) src.stats.dmg += dmg;
  // Energia za otrzymany cios – raz na akcję wroga, także gdy przyjęła go tarcza (C3).
  if (src && src.side !== c.side && c.ciosAkcja !== B.akcja) {
    c.ciosAkcja = B.akcja;
    c.en = Math.min(100, c.en + RPG_STROJ.energiaCios);
  }
  wLog(B, (src ? src.name + ": " + (info.nazwa || "") + " → " : "") + c.name + " −" + dmg + (info.kryt ? " (krytyk!)" : "") + (reszta < dmg ? " [tarcza " + (dmg - reszta) + "]" : ""));
  wEv(B, { typ: "dmg", u: c, v: dmg, kryt: info.kryt });
  if (c.hp <= 0) {
    c.dead = true; c.st = {};
    wLog(B, "✖ " + c.name + " pokonany.");
    wEv(B, { typ: "smierc", u: c });
    if (c.side === "E") {
      B.superBar = Math.min(100, B.superBar + RPG_STROJ.superKill);
      if (src) src.stats.zabite++;
    }
    if (B.target === c) B.target = null;
    return;
  }
  // Troskliwa łapka Rumianki – raz na walkę.
  if (c.side === "H" && !B.rumPas && wProc(c) < 0.3) {
    const r = B.units.find(x => x.typ === "rumianka" && x.side === "H" && !x.dead);
    if (r) {
      B.rumPas = true;
      wTarcza(B, r, c, 0.2 * c.maxHp * wPas(r), 2, "Troskliwa łapka");
    }
  }
}

function wLecz(B, src, c, ile, nazwa) {
  if (c.dead) return 0;
  const v = Math.min(Math.round(ile), c.maxHp - c.hp);
  c.hp += v;
  if (src) src.stats.heal += v;
  wLog(B, (src ? src.name + ": " + nazwa + " → " : "") + c.name + " +" + v + " HP");
  wEv(B, { typ: "heal", u: c, v });
  return v;
}
function wTarcza(B, src, c, ile, tury, nazwa) {
  ile = Math.round(ile);
  const t = c.st.tarcza;
  if (!t || t.v < ile) c.st.tarcza = { d: tury, v: ile };
  else t.d = Math.max(t.d, tury);
  if (src) src.stats.tarcza += ile;
  wLog(B, (src ? src.name + ": " + nazwa + " → " : "") + c.name + " tarcza " + ile);
  wEv(B, { typ: "tarcza", u: c, v: ile });
}

// Status (C7): ten sam się nie sumuje – odświeża czas, zostaje silniejsza wersja.
function wStatus(B, c, nazwa, tury, v, src) {
  if (!c || c.dead) return false;
  if (nazwa === "zam" && c.st.odp) { wLog(B, c.name + " jest odporny na zamrożenie."); return false; }
  const s = c.st[nazwa];
  // Spowolnienie działa od razu: przelicz czas oczekiwania na ruch.
  const wolniej = !s && (nazwa === "lepki" || (nazwa === "zam" && c.boss));
  const przed = wolniej ? wSzybkosc(c) : 0;
  if (s) { s.d = Math.max(s.d, tury); s.v = Math.max(s.v || 0, v || 0); if (src) s.src = src; }
  else c.st[nazwa] = { d: tury, v: v || 0, src };
  if (wolniej && c.t > B.time) c.t = B.time + (c.t - B.time) * przed / wSzybkosc(c);
  wLog(B, c.name + ": " + RPG_STATUS[nazwa].nazwa + " (" + tury + ")");
  wEv(B, { typ: "status", u: c, s: nazwa });
  return true;
}
function wOczysc(B, c, ile) {
  let n = 0;
  for (const k of RPG_ZLE) if (c.st[k] && n < ile) { delete c.st[k]; n++; wLog(B, c.name + ": zdjęto " + RPG_STATUS[k].nazwa); }
  return n;
}

// Jeden krok walki = jedna akcja (albo superumiejętność). Zwraca zdarzenia do pokazania.
function wKrok(B) {
  if (B.over) return [];
  B.ev = [];
  B.akcja++;
  if (wSuperGotowa(B) && (B.superQ || B.auto)) {
    B.superQ = false;
    wSuper(B);
    wKoniec(B);
    return B.ev;
  }
  B.superQ = false;
  const u = wKolejny(B);
  B.time = u.t;
  if (B.time > B.maxTime) { B.over = true; B.win = false; B.powod = "Limit " + RPG_STROJ.limitRund + " rund"; wLog(B, "Koniec: limit rund – przegrana."); return B.ev; }
  B.round = Math.floor(B.time / B.roundLen) + 1;
  B.aktor = u;
  wTura(B, u);
  if (!u.dead) u.t += wInterwal(u);
  wKoniec(B);
  return B.ev;
}

function wTura(B, u) {
  const st = u.st;
  // Początek tury: trucizna (omija Obronę, nie tarczę), leczenie w czasie, odliczanie statusów.
  if (st.truc) {
    const v = Math.max(1, Math.round(st.truc.v)), src = st.truc.src;
    wZadaj(B, null, u, v, { nazwa: "Trucizna" });
    if (src) { src.stats.dmg += v; if (u.dead && u.side === "E") src.stats.zabite++; }
  }
  if (u.dead) return;
  if (st.hot) wLecz(B, st.hot.src, u, st.hot.v, "Leczenie w czasie");
  const zamrozony = !!st.zam && !u.boss;
  for (const k in st) { st[k].d--; if (st[k].d <= 0) delete st[k]; }
  if (zamrozony) {
    u.st.odp = { d: 2, v: 0 };
    wLog(B, u.name + " jest zamrożony – traci turę.");
    wEv(B, { typ: "status", u, s: "zam" });
    return;
  }
  u.stats.akcje++;
  if (u.side === "H") wTuraBohatera(B, u); else wTuraWroga(B, u);
  u.hurt = false;
}

function wTuraBohatera(B, u) {
  const D = RPG_BOH[u.typ], U = RPG_UM[u.typ];
  let k = null;
  // Umiejętność z kolejki – gdy brak energii, czeka dalej (nie znika po cichu).
  if (u.queued && u.en >= wKoszt(u, u.queued)) { k = u.queued; u.queued = null; }
  else if (!u.queued && B.auto) k = wAutoUm(B, u);
  if (k) {
    u.en -= wKoszt(u, k);
    u.stats.um++;
    U[k](B, u);
    // Blask Księżyca (Selenka): sojusznik z najmniejszą energią dostaje energię.
    if (u.typ === "selenka") { const s = wSojusznicy(B, u); if (s.length) { const c = s.reduce((a, b) => b.en < a.en ? b : a); c.en = Math.min(100, c.en + Math.round(15 * wPas(u))); } }
    B.superBar = Math.min(100, B.superBar + RPG_STROJ.superUm);
    u.aim = k === 1 ? 2 : 1;
  } else {
    U.p(B, u);
    u.en = Math.min(100, u.en + RPG_STROJ.energiaAtak);
  }
}

// Tryb auto: na zmianę umiejętność 1 i 2; czeka na energię do "zamierzonej", chyba że ta jest teraz bez sensu.
function wAutoUm(B, u) {
  const D = RPG_BOH[u.typ], U = RPG_UM[u.typ];
  const ok = k => !U["ok" + k] || U["ok" + k](B, u);
  const stac = k => u.en >= wKoszt(u, k);
  const a = u.aim, b = a === 1 ? 2 : 1;
  if (ok(a)) return stac(a) ? a : null;
  if (ok(b) && stac(b)) return b;
  return null;
}

function wTuraWroga(B, u) {
  const D = RPG_WROG[u.typ];
  if (D.um && u.en >= D.um.koszt) {
    u.en -= D.um.koszt;
    u.stats.um++;
    wLog(B, u.name + " używa: " + D.um.nazwa);
    D.um.fn(B, u);
  } else {
    const c = wCel(B, u, u.kind);
    wAtak(B, u, c, 1.0, { nazwa: "Atak", wrecz: u.kind === "wrecz", podst: 1 });
    u.en = Math.min(100, u.en + RPG_STROJ.energiaAtak);
  }
}

// Superumiejętność należy do lidera (C5).
function wSuperGotowa(B) { return B.superBar >= 100 && B.leader && !B.leader.dead; }
function wSuper(B) {
  const L = B.leader;
  B.superBar = 0;
  L.stats.super++;
  B.aktor = L;
  wLog(B, "★ " + L.name + ": " + RPG_BOH[L.typ].um.s.nazwa + "!");
  wEv(B, { typ: "super", u: L });
  RPG_UM[L.typ].s(B, L);
}

function wKoniec(B) {
  if (B.over) return;
  if (!wZywi(B, "E").length) { B.over = true; B.win = true; B.powod = "Wszyscy wrogowie pokonani"; wLog(B, "Zwycięstwo!"); }
  else if (!wZywi(B, "H").length) { B.over = true; B.win = false; B.powod = "Drużyna pokonana"; wLog(B, "Przegrana."); }
}

// Sterowanie z ekranu.
function wUstawCel(B, c) { B.target = c && !c.dead && c.side === "E" ? (B.target === c ? null : c) : null; }
function wZakolejkuj(B, u, k) { if (!u.dead) u.queued = u.queued === k ? null : k; }
