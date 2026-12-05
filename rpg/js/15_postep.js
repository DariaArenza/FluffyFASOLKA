// RPG „Mysia Wyprawa” – postęp wyprawy (bez DOM, działa też w node): zapis, poziomy, nagrody, Kuźnia.
// Zapis pod kluczem fasolka_rpg_wyprawa (sekcja 28: tylko klucze fasolka_rpg_…). Funkcje: przedrostek o….

const O_KLUCZ = "fasolka_rpg_wyprawa";

function oNowy() {
  const S = { wersja: 1, monety: RPG_KAMP_STROJ.monetyStart, kr: 0, boh: {}, linie: { bruno: "F", igielka: "F", lukrecja: "B", pestka: "B", rumianka: "B" },
    lider: "bruno", odbl: 1, wyg: {}, walki: 0 };
  RPG_BOH_LISTA.forEach(id => S.boh[id] = { poz: 1, xp: 0, bron: 0, stroj: 0 });
  return S;
}
function oWczytaj() {
  try {
    const z = JSON.parse(localStorage.getItem(O_KLUCZ) || "null");
    if (z && z.wersja === 1) { const S = oNowy(); Object.assign(S, z); RPG_BOH_LISTA.forEach(id => S.boh[id] = Object.assign({ poz: 1, xp: 0, bron: 0, stroj: 0 }, z.boh[id])); return S; }
  } catch (e) {}
  return oNowy();
}
function oZapisz(S) { try { localStorage.setItem(O_KLUCZ, JSON.stringify(S)); } catch (e) {} }

function oXpDo(poz) { return 100 * poz; }                     // do następnego poziomu (sekcja 31)
function oMn(S, id) {                                          // mnożnik statystyk bohatera
  const h = S.boh[id], K = RPG_KAMP_STROJ, p = 1 + K.hpPoz * (h.poz - 1);
  return { hp: p * (1 + K.kuzniaProc * h.stroj), atk: p * (1 + K.kuzniaProc * h.bron), def: p * (1 + K.kuzniaProc * h.stroj) };
}
function oWrogMn(lok) {
  const K = RPG_KAMP_STROJ, m = K.wrogBaza * (1 + K.wrogPoz * (lok.poz - 1)) * (lok.sila || 1);
  return { hp: m, atk: m, def: m };
}
function oCfg(S, lok, seed, auto) {
  const kol = RPG_BOH_LISTA.slice().sort((a, b) => (S.linie[a] === "F" ? 0 : 1) - (S.linie[b] === "F" ? 0 : 1));
  return { heroes: kol.map(id => ({ id, line: S.linie[id], mn: oMn(S, id) })), leader: S.lider,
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
  RPG_BOH_LISTA.forEach(id => {
    const nad = Math.max(0, S.boh[id].poz - lok.poz);
    const xp = Math.round(xpBaza * Math.max(0, 1 - K.xpNadPoz * nad));
    R.xp[id] = { xp, awans: oDodajXp(S, id, xp) };
  });
  S.walki++;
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
