// RPG „Mysia Wyprawa” – Serowa Studnia i rangi (bez DOM, działa też w node). Zasady: sekcja 31.
// Szanse: RPG_RZ; liczby: RPG_STUDNIA_STROJ (03_bohaterowie_studnia.js). Stan w S.st (15_postep.js).

// Losuje rzadkość z szans (rng = funkcja 0–1).
function sRzLos(rng) {
  let r = rng();
  for (const k of RPG_RZ_LISTA.slice().reverse()) { r -= RPG_RZ[k].szansa; if (r < 0) return k; }
  return "Z";
}
function sNr(k) { return RPG_RZ_LISTA.indexOf(k); }
// Rzadkość z pustą pulą → najbliższa niższa z bohaterami.
function sPula(k) {
  for (let i = sNr(k); i >= 0; i--) { const p = RPG_STUDNIA_PULA[RPG_RZ_LISTA[i]]; if (p && p.length) return p; }
  return RPG_STUDNIA_LISTA;
}

// Jedno przywołanie. min = najniższa pewna rzadkość (gwarancje). Zwraca { id, rz, nowy, fr }.
function sJedno(S, rng, min, dokl) {
  const st = S.st, ST = RPG_STUDNIA_STROJ;
  st.ile++; st.odEp++; st.odLeg++; st.znaczki++;
  let rz = sRzLos(rng);
  if (min && sNr(rz) < sNr(min)) rz = min;
  if (dokl) rz = dokl;
  if (st.odEp >= ST.gwarEp && sNr(rz) < sNr("E")) rz = "E";
  if (st.odLeg >= ST.gwarLeg) rz = "L";
  if (sNr(rz) >= sNr("E")) st.odEp = 0;
  if (rz === "L") st.odLeg = 0;
  const pula = sPula(rz), id = pula[Math.floor(rng() * pula.length)];
  return sDodaj(S, id, rz);
}
// Dodaje bohatera do kolekcji albo daje fragmenty za duplikat.
function sDodaj(S, id, rz) {
  if (!S.boh[id]) {
    S.boh[id] = oBohNowy(RPG_KAMP_STROJ.pozStart);
    S.linie[id] = RPG_BOH[id].linia;
    return { id, rz: rz || RPG_BOH[id].rz, nowy: true, fr: 0 };
  }
  const fr = RPG_STUDNIA_STROJ.duplikat;
  S.boh[id].fr += fr;
  return { id, rz: rz || RPG_BOH[id].rz, nowy: false, fr };
}

// Przywołanie n = 1 albo 10. Zwraca listę wyników albo null (brak kryształków).
function sPrzywolaj(S, n, rng) {
  rng = rng || Math.random;
  const ST = RPG_STUDNIA_STROJ, darmo = n === 1 && S.st.darmo;
  const cena = darmo ? 0 : n === 10 ? ST.cena10 : ST.cena1 * n;
  if (S.kr < cena) return null;
  S.kr -= cena;
  const W = [];
  if (darmo) { S.st.darmo = false; W.push(sJedno(S, rng, null, "R")); }   // samouczek: pewny Rzadki
  else for (let i = 0; i < n; i++) {
    const brak = n === 10 && i === 9 && !W.some(w => sNr(w.rz) >= sNr("R"));
    W.push(sJedno(S, rng, brak ? "R" : null));                     // dziesiątka: min. 1 Rzadki
  }
  oZapisz(S);
  return W;
}

// 100 Znaczków = wybrany bohater z puli (także Legendarny).
function sZnaczki(S, id) {
  if (S.st.znaczki < RPG_STUDNIA_STROJ.znaczki || !RPG_STUDNIA_LISTA.includes(id)) return null;
  S.st.znaczki -= RPG_STUDNIA_STROJ.znaczki;
  const w = sDodaj(S, id); oZapisz(S); return w;
}

// Rangi ★1–★5 za fragmenty.
function sKosztRangi(S, id) { const g = S.boh[id].gw; return g >= 5 ? 0 : RPG_STUDNIA_STROJ.rangi[g + 1]; }
function sAwansRangi(S, id) {
  const h = S.boh[id], k = sKosztRangi(S, id);
  if (!k || h.fr < k) return false;
  h.fr -= k; h.gw++; oZapisz(S); return true;
}
function sNagrodaRangi(g) {
  return ["", "", "+5% statystyk", "umiejętność 1 tańsza o " + RPG_STUDNIA_STROJ.ranga3Koszt + " energii", "+5% statystyk", "pasywna w pełni w obu liniach"][g] || "";
}

// Kramik (sekcja 31/37): nadmiar fragmentów = to, czego bohater nie zużyje do ★5.
// Wymiana 2:1 na fragmenty wybranego startowego bohatera (tylko z kampanii) albo na monety.
function sDoPiatej(S, id) { let k = 0; for (let g = S.boh[id].gw + 1; g <= 5; g++) k += RPG_STUDNIA_STROJ.rangi[g]; return k; }
function sNadmiar(S, id) { const h = S.boh[id]; return h ? Math.max(0, h.fr - sDoPiatej(S, id)) : 0; }
// Startowi, którym fragmenty jeszcze się przydadzą (brakuje im do ★5).
function sKramikCele(S) { return RPG_BOH_LISTA.filter(id => S.boh[id] && S.boh[id].fr < sDoPiatej(S, id)); }
// Wymienia nadmiar bohatera id (całe pary): na = id startowego albo "monety". Zwraca, ile dostał gracz (0 = nic).
function sKramik(S, id, na) {
  const ST = RPG_STUDNIA_STROJ, par = Math.floor(sNadmiar(S, id) / ST.kramikZa);
  if (!par) return 0;
  if (na === "monety") { S.boh[id].fr -= par * ST.kramikZa; S.monety += par * ST.kramikMonety; oZapisz(S); return par * ST.kramikMonety; }
  if (!sKramikCele(S).includes(na) || na === id) return 0;
  const n = Math.min(par, sDoPiatej(S, na) - S.boh[na].fr);   // nie więcej, niż celowi brakuje do ★5
  S.boh[id].fr -= n * ST.kramikZa; S.boh[na].fr += n; oZapisz(S); return n;
}
