// Symulacja walk Poligonu w konsoli (bez przeglądarki):
//   node rpg/test/symulacja.js            – wszystkie grupy, 1000 walk, lider Bruno
//   node rpg/test/symulacja.js 500 boss lukrecja
//   node rpg/test/symulacja.js log patrol  – jedna walka z dziennikiem
// Wczytuje te same pliki silnika co rpg/index.html.
const fs = require("fs"), path = require("path"), vm = require("vm");
const ctx = vm.createContext({ console, Math, Object, Map });
["00_bohaterowie.js", "01_wrogowie.js", "03_bohaterowie_studnia.js", "10_walka.js", "12_umiejetnosci.js", "12b_umiejetnosci_studnia.js", "13_symulacja.js"].forEach(f =>
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8"), ctx, { filename: f }));

const a = process.argv.slice(2);
const kod = a[0] === "log"
  ? `(() => { const cfg = { heroes: [{id:"bruno",line:"F"},{id:"igielka",line:"F"},{id:"lukrecja",line:"B"},{id:"pestka",line:"B"},{id:"rumianka",line:"B"}], leader: "bruno", group: ${JSON.stringify(a[1] || "patrol")}, seed: 1 };
      const B = wWalkaDoKonca(cfg); return B.log.map(l => "R" + l.r + " " + l.txt).join("\\n"); })()`
  : `(() => { const n = ${parseInt(a[0]) || 1000}; const grupy = ${JSON.stringify(a[1] ? [a[1]] : null)} || RPG_GRUPY_LISTA;
      const out = [];
      grupy.forEach(g => { const cfg = { heroes: [{id:"bruno",line:"F"},{id:"igielka",line:"F"},{id:"lukrecja",line:"B"},{id:"pestka",line:"B"},{id:"rumianka",line:"B"}], leader: ${JSON.stringify(a[2] || "bruno")}, group: g, seed: 1 };
        out.push(wSymTekst(cfg, wSymuluj(cfg, n))); });
      return out.join("\\n\\n"); })()`;
console.log(vm.runInContext(kod, ctx));
