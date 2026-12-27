// portfolio_grafiki.js — robi obrazki do strony portfolio prosto z gry (postacie, wieże, mapy), więc po zmianie rysunku wystarczy uruchomić ponownie.
// Uruchomienie: node docs/narzedzia/portfolio_grafiki.js
// Wynik: portfolio/grafiki/*.webp i portfolio/dane_gry.js (nazwy i opisy z gry). Teksty strony są w portfolio/index.html, etapy pracy w portfolio/proces.js.
const { chromium } = require("playwright"), path = require("path"), fs = require("fs");
const R = path.resolve(__dirname, "../.."), OUT = path.join(R, "portfolio/grafiki/");
const zapisz = (n, url) => fs.writeFileSync(OUT + n + ".webp", Buffer.from(url.split(",")[1], "base64"));
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 });
  p.on("pageerror", (e) => console.log("BŁĄD", e.message));
  await p.goto("file://" + R + "/td/index.html");
  await p.waitForTimeout(800);
  await p.evaluate(() => { window.requestAnimationFrame = () => 0; TD_TIPS = 0; });
  await p.waitForTimeout(100);
  // postacie i wieże: przezroczyste tło, przycięte do rysunku
  const dane = await p.evaluate(() => {
    const M = 1100, c = document.createElement("canvas"), main = ctx, zS = S, zD = dpr, obr = {};
    c.width = c.height = M;
    ctx = c.getContext("2d", { willReadFrequently: true });
    S = 1; dpr = 1; T = 2.3;
    const wez = (nazwa, k, f) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, M, M);
      ctx.setTransform(k, 0, 0, k, M / 2, M * (k === 9 ? 0.86 : 0.62));
      ctx.save(); f(); ctx.restore();
      const D = ctx.getImageData(0, 0, M, M).data;
      let a = M, b = M, d = 0, e = 0;
      for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) if (D[4 * (y * M + x) + 3] > 12) (a = Math.min(a, x)), (b = Math.min(b, y)), (d = Math.max(d, x)), (e = Math.max(e, y));
      const o = document.createElement("canvas");
      o.width = d - a + 1; o.height = e - b + 1;
      o.getContext("2d").drawImage(c, -a, -b);
      obr[nazwa] = o.toDataURL("image/webp", 0.9);
    };
    const stwory = TD_EORD.map((t) => {
      const rys = (o) => () => SKY_EN[tdRodz(t)] && !TD_MROK[t] ? SKY_EN[t](Object.assign({ t, ph: 0, x: 0, y: 0, dir: 1, hp: 1, max: 1, umb: 3, icon: 1 }, o)) : tdEnemy(Object.assign({ t, x: 0, y: 0, off: 0, dir: 1, ph: 0, k: "", hp: 1, max: 1, slow: 0, hit: 0, icon: 1, umb: 3 }, o));
      wez("stwor_" + t, TD_EN[t].boss ? 7 : 11, rys());
      if (TD_EN[t].pek) wez("stwor_" + t + "_2", 11, rys({ pek: 1 }));
      return { id: t, n: TD_EN[t].n, o: TD_FOE_TXT[t] || "", grupa: TD_EN[t].boss ? "boss" : TD_MROK[t] ? "mroczny" : "zwykly", dwa: !!TD_EN[t].pek };
    });
    const wieze = Object.keys(TD_TOWERS).filter((k) => TD_TOWERS[k].d && TD_TOWERS[k].rng).map((k) => {
      wez("wieza_" + k, 9, () => tdTower({ k, x: 0, y: 0, lv: 3, rk: 0, anim: 0, cd: 1, stun: 0, aim: -1.57 }));
      // l – z czego powstaje (tylko połączone), z – żywioły
      const l = TD_MIXORD.includes(k) ? tdMixFrom(k) : null;
      return { id: k, n: TD_TOWERS[k].n, o: TD_TOWERS[k].s || TD_TOWERS[k].d, z: zyWM({ k }), l: l && l.map((q) => (k === "dal" && q === "alt" ? "Altana na 4. poziomie z „Dalekim wzrokiem”" : lacNazwa(q, k))) };
    });
    ctx = main; S = zS; dpr = zD;
    return { obr, stwory, wieze };
  });
  for (const n in dane.obr) zapisz(n, dane.obr[n]);
  // mapy: kadr z gry bez przycisków, z kilkoma wieżami i stworami
  const mapy = [];
  for (const [lv, plik] of [[0, "laka"], [1, "ogrod"], [3, "burza"], [2, "welna"]]) {
    mapy.push(await p.evaluate((lv) => {
      tdStart(lv);
      // wieże pasujące do żywiołu mapy; kartN – bez okienka wyboru karty na obrazku
      const WZ = { wiatr: ["wia", "ste", "dzw", "alt", "kog"], ogien: ["lam", "soc", "alt", "pie", "jaj"], grom: ["grom", "mag", "cew", "alt", "slo"], lod: ["blw", "akw", "gal", "alt", "ban"] }[TD.L.zyw];
      TD.kartN = 99; TD.kup = null;
      TD.msg = null; TD.coins = 9e4; TD_ALBUM.q = []; TD_ALBUM.open = "";
      tdPads().forEach((q, i) => i % 2 || (tdBuild(q.x, q.y, WZ[(i / 2) % WZ.length]), (TD.towers[TD.towers.length - 1].lv = 3)));
      TD.fx = []; TD.txt = []; TD.rings = []; TD.wave = 12; TD.mode = "wave"; TD.menu = null;
      ["lat", "chm", "kpt", "zaj", "par", "bal"].forEach((t, i) => { const e = tdFoeNew(t); e.d = 130 + i * 95; tdPosAt(e); TD.enemies.push(e); });
      TD_ALBUM.q = []; TD_ALBUM.open = "";
      return { n: TD_LEVELS[lv].name, zyw: TD_LEVELS[lv].zyw };
    }, lv));
    // cała mapa naraz: 960×540 zamiast widoku z telefonu
    zapisz("mapa_" + plik, await p.evaluate(() => {
      tdHUD = tdDrawChm = () => {}; // bez pasków i napisów „Rozwiej”
      cv.width = 1600; cv.height = 900;
      VW = TD_W; VH = TD_H; GX = 0; dpr = 1; S = 1600 / TD_W;
      TDST.k = "";
      tdCamTo(TD_W / 2, TD_H / 2);
      for (let i = 0; i < 4; i++) (T += 0.05), lbdDraw();
      return cv.toDataURL("image/webp", 0.86);
    }));
    mapy[mapy.length - 1].plik = "mapa_" + plik;
  }
  fs.writeFileSync(R + "/portfolio/dane_gry.js", "// Plik robi docs/narzedzia/portfolio_grafiki.js – nie zmieniaj ręcznie\nconst GRA = " + JSON.stringify({ stwory: dane.stwory, wieze: dane.wieze, mapy }, null, 1) + ";\n");
  console.log(dane.stwory.length + " stworów, " + dane.wieze.length + " wież, " + mapy.length + " mapy");
  await b.close();
})();
