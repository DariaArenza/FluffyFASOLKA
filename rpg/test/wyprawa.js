// Symulacja całej wyprawy (bez przeglądarki): gracz walczy w najwyższej odblokowanej lokacji,
// po porażce wraca do poprzedniej; monety wydaje w Kuźni (najtańsze ulepszenie).
//   node rpg/test/wyprawa.js [ile_graczy] [bez_kuzni]
const fs = require("fs"), path = require("path"), vm = require("vm");
const ctx = vm.createContext({ console, Math, Object, Map, JSON, localStorage: { getItem: () => null, setItem: () => {} } });
["00_bohaterowie.js", "01_wrogowie.js", "02_kampania.js", "03_bohaterowie_studnia.js", "10_walka.js", "12_umiejetnosci.js", "12b_umiejetnosci_studnia.js", "13_symulacja.js", "15_postep.js", "16_studnia.js"].forEach(f =>
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8"), ctx, { filename: f }));
const a = process.argv.slice(2);
if (process.env.STROJ) vm.runInContext("Object.assign(RPG_KAMP_STROJ, " + process.env.STROJ + ")", ctx);
console.log(vm.runInContext(`(() => {
  const N = ${parseInt(a[0]) || 20}, bezK = ${a[1] ? "true" : "false"}, L = RPG_LOK.length;
  const st = RPG_LOK.map(() => ({ proby: 0, wyg: 0, poz: 0 })); let walkiSum = 0, monSum = 0, ukoncz = 0;
  for (let g = 0; g < N; g++) {
    const S = oNowy(); let seed = 1 + g * 100000, cel = 0, k = 0;
    while (!S.wyg.ropucha && k++ < 400) {
      const B = wWalkaDoKonca(oCfg(S, RPG_LOK[cel], seed++, true));
      const s = st[cel]; if (!S.wyg[RPG_LOK[cel].id]) { s.proby++; s.poz += S.boh.bruno.poz; if (B.win) s.wyg++; }
      oNagroda(S, cel, B.win);
      if (!bezK) for (;;) { let best = null; RPG_BOH_LISTA.forEach(id => ["bron", "stroj"].forEach(co => { const c = oKoszt(S, id, co); if (c && (!best || c < best.c)) best = { id, co, c }; }));
        if (!best || !oUlepsz(S, best.id, best.co)) break; }
      cel = B.win ? Math.min(S.odbl - 1, L - 1) : Math.max(0, cel - 1);
    }
    if (S.wyg.ropucha) ukoncz++; walkiSum += S.walki; monSum += S.monety;
  }
  const out = ["Graczy: " + N + (bezK ? " (bez Kuźni)" : "") + " | ukończyło: " + ukoncz + " | średnio walk do pokonania bossa: " + (walkiSum / N).toFixed(0),
    "Lokacja                 poz  1. podejścia: wygrane  śr. poziom drużyny"];
  RPG_LOK.forEach((l, i) => { const s = st[i]; out.push((l.nazwa + "                        ").slice(0, 24) + String(l.poz).padStart(3) +
    String(s.proby ? Math.round(100 * s.wyg / s.proby) + "%" : "-").padStart(14) + " z " + String(s.proby).padEnd(5) + (s.proby ? (s.poz / s.proby).toFixed(1) : "").padStart(12)); });
  return out.join("\\n");
})()`, ctx));
