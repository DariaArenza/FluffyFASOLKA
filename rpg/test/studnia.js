// Test Serowej Studni i nowych bohaterów (bez przeglądarki):
//   node rpg/test/studnia.js [kuźnia 0–5]  – szanse i gwarancje (100 000 przywołań) + porównanie drużyn
// Drużyny walczą w lokacjach wyprawy na poziomie lokacji (bez Kuźni), 300 walk na lokację.
const fs = require("fs"), path = require("path"), vm = require("vm");
const ctx = vm.createContext({ console, Math, Object, Map, JSON, localStorage: { getItem: () => null, setItem: () => {} } });
["00_bohaterowie.js", "01_wrogowie.js", "02_kampania.js", "03_bohaterowie_studnia.js", "10_walka.js", "12_umiejetnosci.js", "12b_umiejetnosci_studnia.js", "13_symulacja.js", "15_postep.js", "16_studnia.js"].forEach(f =>
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8"), ctx, { filename: f }));
vm.runInContext("var process_kuz = " + (parseInt(process.argv[2]) || 0), ctx);
console.log(vm.runInContext(`(() => {
  const out = [];
  // 1. Szanse i gwarancje
  let a = 1; const rng = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
  const S = oNowy(); S.kr = 1e9; const ile = {}; let maxEp = 0, maxLeg = 0, odE = 0, odL = 0, dz = 0, dzBezR = 0;
  out.push("Pierwsze (darmowe): " + sPrzywolaj(S, 1, rng)[0].rz);
  for (let i = 0; i < 10000; i++) { const W = sPrzywolaj(S, 10, rng); dz++; if (!W.some(w => sNr(w.rz) >= 2)) dzBezR++;
    W.forEach(w => { ile[w.rz] = (ile[w.rz] || 0) + 1; odE++; odL++; if (sNr(w.rz) >= 3) { maxEp = Math.max(maxEp, odE); odE = 0; } if (w.rz === "L") { maxLeg = Math.max(maxLeg, odL); odL = 0; } }); }
  out.push("100 000 przywołań (dziesiątki): " + RPG_RZ_LISTA.map(k => RPG_RZ[k].nazwa + " " + (100 * (ile[k] || 0) / 1e5).toFixed(1) + "%").join(", "));
  out.push("Najdłużej bez Epickiego+: " + maxEp + ", bez Legendarnego: " + maxLeg + ", dziesiątek bez Rzadkiego+: " + dzBezR);
  // 2. Drużyny
  const D = {
    "Startowa": ["bruno", "igielka", "lukrecja", "pestka", "rumianka"],
    "+ Okruszka za Igiełkę": ["bruno", "okruszka", "lukrecja", "pestka", "rumianka"],
    "+ Kminek za Pestkę": ["bruno", "igielka", "lukrecja", "kminek", "rumianka"],
    "+ Guzik za Bruna": ["guzik", "igielka", "lukrecja", "pestka", "rumianka"],
    "+ Szałwia za Rumiankę": ["bruno", "igielka", "lukrecja", "pestka", "szalwia"],
    "+ Cynamon za Igiełkę": ["bruno", "cynamon", "lukrecja", "pestka", "rumianka"],
    "+ Selenka za Lukrecję": ["bruno", "igielka", "selenka", "pestka", "rumianka"],
    "+ Orzeszek za Pestkę": ["bruno", "igielka", "lukrecja", "orzeszek", "rumianka"],
    "+ Lawendka za Lukrecję": ["bruno", "igielka", "lawendka", "pestka", "rumianka"],
    "+ Parmezan za Bruna": ["parmezan", "igielka", "lukrecja", "pestka", "rumianka"],
    "+ Orzeszek, Okruszka": ["bruno", "okruszka", "lukrecja", "orzeszek", "rumianka"],
    "Same Studnia": ["guzik", "okruszka", "kminek", "szalwia", "selenka"]
  };
  const lok = [3, 6, 7, 8], KUZ = +(process_kuz || 0);
  out.push("", "Drużyna (lider = 1.)          " + lok.map(i => RPG_LOK[i].nazwa.slice(0, 10).padStart(11)).join(""));
  for (const nm in D) {
    const S2 = oNowy(); S2.druzyna = D[nm]; S2.lider = D[nm][0];
    D[nm].forEach(id => { S2.boh[id] = oBohNowy(); S2.linie[id] = RPG_BOH[id].linia; });
    const f = D[nm].filter(id => S2.linie[id] === "F"); if (f.length !== 2) { const z = D[nm].find(id => S2.linie[id] === "B" && RPG_BOH[id].kind === "wrecz") || D[nm][1]; S2.linie[z] = "F"; }
    out.push(nm.padEnd(30) + lok.map(i => { const l = RPG_LOK[i]; D[nm].forEach(id => Object.assign(S2.boh[id], { poz: Math.min(10, l.poz), bron: KUZ, stroj: KUZ }));
      return (wPrognoza(oCfg(S2, l, 1, true), 300).proc + "%").padStart(11); }).join(""));
  }
  return out.join("\\n");
})()`, ctx));
