// RPG „Mysia Wyprawa” – symulacja wielu walk bez rysowania (strojenie liczb, sekcja 29).
// Używana na Poligonie (przycisk „Symulacja”) i w konsoli: node rpg/test/symulacja.js

function wWalkaDoKonca(cfg) {
  const B = wStworz(cfg);
  let k = 0;
  while (!B.over && k++ < 5000) wKrok(B);
  return B;
}

// Zwraca podsumowanie n walk z kolejnymi ziarnami.
function wSymuluj(cfg, n) {
  const W = { n, wygrane: 0, rundy: 0, rundyWyg: 0, powody: {}, boh: {}, superUzyte: 0, ocaleni: 0 };
  for (let i = 0; i < n; i++) {
    const B = wWalkaDoKonca(Object.assign({}, cfg, { seed: (cfg.seed || 1) + i * 7919, cicho: true, auto: true }));
    if (B.win) { W.wygrane++; W.rundyWyg += B.round; W.ocaleni += wZywi(B, "H").length; }
    W.rundy += B.round;
    W.powody[B.powod] = (W.powody[B.powod] || 0) + 1;
    B.units.filter(u => u.side === "H").forEach(u => {
      const s = W.boh[u.typ] || (W.boh[u.typ] = { dmg: 0, heal: 0, tarcza: 0, taken: 0, um: 0, super: 0, zginal: 0, akcje: 0 });
      for (const k in s) if (k !== "zginal") s[k] += u.stats[k] || 0;
      if (u.dead) s.zginal++;
    });
  }
  return W;
}

// Tabela tekstowa (konsola i okienko Poligonu).
function wSymTekst(cfg, W) {
  const p = x => Math.round(x);
  const L = [];
  L.push("Grupa: " + (cfg.grupaDef || RPG_GRUPY[cfg.group]).nazwa + " | lider: " + RPG_BOH[cfg.leader].krotko + " | walk: " + W.n);
  L.push("Wygrane: " + p(100 * W.wygrane / W.n) + "%  | średnio rund: " + (W.rundy / W.n).toFixed(1) +
    (W.wygrane ? "  | w wygranych: " + (W.rundyWyg / W.wygrane).toFixed(1) + ", żywych po walce: " + (W.ocaleni / W.wygrane).toFixed(1) : ""));
  L.push("Koniec: " + Object.keys(W.powody).map(k => k + " " + W.powody[k]).join(", "));
  L.push("Bohater      obraż.  leczenie tarcze  przyjęte  umiej.  super  akcje  ginie");
  for (const id in W.boh) {
    const s = W.boh[id], n = W.n;
    L.push((RPG_BOH[id].krotko + "            ").slice(0, 12) +
      [s.dmg, s.heal, s.tarcza, s.taken].map(x => String(p(x / n)).padStart(8)).join("") +
      [s.um, s.super, s.akcje].map(x => (x / n).toFixed(1).padStart(7)).join("") +
      (p(100 * s.zginal / n) + "%").padStart(7));
  }
  return L.join("\n");
}

// Prognoza przed walką: % wygranych w n walkach auto i krótki werdykt.
function wPrognoza(cfg, n) {
  const W = wSymuluj(Object.assign({}, cfg, { seed: 1 }), n || 200);
  const proc = Math.round(100 * W.wygrane / W.n);
  const werdykt = proc >= 90 ? "Łatwa wygrana" : proc >= 65 ? "Raczej wygrasz" : proc >= 35 ? "Wyrównana walka – zależy od Ciebie"
    : proc >= 10 ? "Trudno – zmień skład albo lidera" : "Za słaba drużyna na tę grupę";
  return { proc, werdykt };
}
