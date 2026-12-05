// RPG „Mysia Wyprawa” – postęp wyprawy (bez DOM, działa też w node): zapis, poziomy, nagrody, Kuźnia.
// Zapis pod kluczem fasolka_rpg_wyprawa (sekcja 28: tylko klucze fasolka_rpg_…). Funkcje: przedrostek o….

const O_KLUCZ = "fasolka_rpg_wyprawa";

// S.boh – zdobyci bohaterowie (poz, xp, bron, stroj, gw = ranga ★, fr = fragmenty); S.druzyna – 5 w walce;
// S.rez – Rezerwa XP (dla Mysiej Szkoły); S.st – licznik Studni (sekcja 31).
function oBohNowy(poz) { return { poz: poz || 1, xp: 0, bron: 0, stroj: 0, gw: 1, fr: 0 }; }
function oNowy() {
  const S = { wersja: 1, monety: RPG_KAMP_STROJ.monetyStart, kr: 0, boh: {}, linie: { bruno: "F", igielka: "F", lukrecja: "B", pestka: "B", rumianka: "B" },
    lider: "bruno", odbl: 1, wyg: {}, walki: 0, druzyna: RPG_BOH_LISTA.slice(), rez: 0,
    st: { ile: 0, odEp: 0, odLeg: 0, znaczki: 0, darmo: true } };
  RPG_BOH_LISTA.forEach(id => S.boh[id] = oBohNowy());
  return S;
}
function oWczytaj() {
  try {
    const z = JSON.parse(localStorage.getItem(O_KLUCZ) || "null");
    if (z && z.wersja === 1) {
      const S = oNowy(); Object.assign(S, z);
      S.st = Object.assign(oNowy().st, z.st);
      Object.keys(z.boh).forEach(id => { if (RPG_BOH[id]) S.boh[id] = Object.assign(oBohNowy(), z.boh[id]); });
      S.druzyna = (S.druzyna || []).filter(id => S.boh[id]);
      Object.keys(S.boh).forEach(id => { if (!S.linie[id]) S.linie[id] = RPG_BOH[id].linia; });
      return S;
    }
  } catch (e) {}
  return oNowy();
}
function oZapisz(S) { try { localStorage.setItem(O_KLUCZ, JSON.stringify(S)); } catch (e) {} }

function oXpDo(poz) { return 100 * poz; }                     // do następnego poziomu (sekcja 31)
function oMn(S, id) {                                          // mnożnik statystyk bohatera
  const h = S.boh[id], K = RPG_KAMP_STROJ, g = 1 + RPG_STUDNIA_STROJ.rangaStat * ((h.gw >= 2) + (h.gw >= 4));
  const p = (1 + K.hpPoz * (h.poz - 1)) * g;
  return { hp: p * (1 + K.kuzniaProc * h.stroj), atk: p * (1 + K.kuzniaProc * h.bron), def: p * (1 + K.kuzniaProc * h.stroj) };
}
function oWrogMn(lok) {
  const K = RPG_KAMP_STROJ, m = K.wrogBaza * (1 + K.wrogPoz * (lok.poz - 1)) * (lok.sila || 1);
  return { hp: m, atk: m, def: m };
}
function oCfg(S, lok, seed, auto) {
  const kol = S.druzyna.slice().sort((a, b) => (S.linie[a] === "F" ? 0 : 1) - (S.linie[b] === "F" ? 0 : 1));
  const ST = RPG_STUDNIA_STROJ;
  return { heroes: kol.map(id => ({ id, line: S.linie[id], mn: oMn(S, id), pelna: S.boh[id].gw >= 5, tani1: S.boh[id].gw >= 3 ? ST.ranga3Koszt : 0 })),
    leader: S.druzyna.includes(S.lider) ? S.lider : S.druzyna[0],
    grupaDef: { nazwa: lok.nazwa, sklad: lok.sklad }, wrogMn: oWrogMn(lok), seed, auto };
}

// Dodaje XP bohaterowi (z limitem poziomu krainy). Zwraca liczbę zdobytych poziomów.
function oDodajXp(S, id, xp) {
  const h = S.boh[id], lim = RPG_KAMP_STROJ.limitPoz; let aw = 0;
  if (h.poz >= lim) { h.xp = 0; return 0; }
  h.xp += xp;
  while (h.poz < lim && h.xp >= oXpDo(h.poz)) { h.xp -= oXpDo(h.poz); h.poz++; aw++; }
  if (h.poz >= lim) h.xp = 0;
  return aw;
}

// Nagroda po walce w lokacji nr i. Zwraca opis do okienka wyniku.
function oNagroda(S, i, wygrana) {
  const lok = RPG_LOK[i], K = RPG_KAMP_STROJ, R = { xp: {}, monety: 0, kr: 0, nowa: null, boss: !!lok.boss };
  const xpBaza = K.xpWalka * lok.poz * (lok.boss ? K.xpBoss : 1) * (wygrana ? 1 : K.xpPorazka);
  let suma = 0;
  S.druzyna.forEach(id => {
    const nad = Math.max(0, S.boh[id].poz - lok.poz);
    const xp = Math.round(xpBaza * Math.max(0, 1 - K.xpNadPoz * nad));
    suma += xp;
    R.xp[id] = { xp, awans: oDodajXp(S, id, xp) };
  });
  // Rezerwa XP: dodatkowe 20% sumy XP drużyny (sekcja 31) – wyda ją Mysia Szkoła.
  R.rez = Math.round(K.rezerwa * suma); S.rez += R.rez;
  S.walki++;
  // Fragmenty startowych za powtórzoną wygraną w okolicach Osady (sekcja 31).
  if (wygrana && S.wyg[lok.id]) {
    const F = RPG_STUDNIA_STROJ.fragKamp, id = RPG_BOH_LISTA[Math.floor(Math.random() * RPG_BOH_LISTA.length)];
    const n = F[0] + Math.floor(Math.random() * (F[1] - F[0] + 1));
    S.boh[id].fr += n; R.frag = { id, n };
  }
  if (wygrana) {
    R.monety = K.monetyWalka * lok.poz * (lok.boss ? K.monetyBoss : 1);
    if (!S.wyg[lok.id]) { R.kr = lok.kr; R.pierwsza = true; }
    S.wyg[lok.id] = (S.wyg[lok.id] || 0) + 1;
    S.monety += R.monety; S.kr += R.kr;
    if (i + 1 === S.odbl && i + 1 < RPG_LOK.length) { S.odbl++; R.nowa = RPG_LOK[i + 1]; }
  }
  oZapisz(S);
  return R;
}

// Kuźnia: co = "bron" | "stroj".
function oKoszt(S, id, co) { const n = S.boh[id][co]; return n >= RPG_KAMP_STROJ.kuzniaMax ? 0 : RPG_KAMP_STROJ.kuzniaKoszt * (n + 1); }
function oUlepsz(S, id, co) {
  const k = oKoszt(S, id, co);
  if (!k || S.monety < k) return false;
  S.monety -= k; S.boh[id][co]++; oZapisz(S); return true;
}

// Mysia Szkoła (sekcja 31/36): Rezerwę XP przelewa się na bohatera do progu doganiania =
// poziom 5. najwyżej rozwiniętego bohatera (nie wyżej niż limit krainy). Wyżej – tylko walki.
function oProgSzkoly(S) {
  const p = Object.keys(S.boh).map(id => S.boh[id].poz).sort((a, b) => b - a);
  return Math.min(RPG_KAMP_STROJ.limitPoz, p[Math.min(4, p.length - 1)] || 1);
}
// XP brakujące bohaterowi do poziomu cel (0, gdy już tam jest).
function oXpDoPoz(S, id, cel) {
  const h = S.boh[id]; let x = 0;
  for (let p = h.poz; p < cel; p++) x += oXpDo(p);
  return Math.max(0, x - h.xp);
}
// Koszt szkolenia: ile = "1" (następny poziom) albo "max" (do progu, ile pozwala Rezerwa).
function oKosztSzkoly(S, id, ile) {
  const h = S.boh[id], prog = oProgSzkoly(S);
  if (h.poz >= prog) return 0;
  const k = oXpDoPoz(S, id, ile === "1" ? h.poz + 1 : prog);
  return ile === "1" ? k : Math.min(k, S.rez);
}
function oSzkol(S, id, ile) {
  const k = oKosztSzkoly(S, id, ile);
  if (!k || S.rez < k) return 0;
  S.rez -= k; const aw = oDodajXp(S, id, k); oZapisz(S); return aw;
}
