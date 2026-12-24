// portfolio_fasolka.js — obrazki do zakładki „Fasolka” w portfolio, prosto z gry: kadry z sześciu krain, myszka w skórkach i czapkach, stwory.
// Uruchomienie: node docs/narzedzia/portfolio_fasolka.js   (część Little Bean Defense robi portfolio_grafiki.js)
// Wynik: portfolio/grafiki/f_*.webp i portfolio/dane_fasolka.js
const { chromium } = require("playwright"), path = require("path"), fs = require("fs"), http = require("http");
const R = path.resolve(__dirname, "../.."), OUT = path.join(R, "portfolio/grafiki/");
const zapisz = (n, url) => fs.writeFileSync(OUT + n + ".webp", Buffer.from(url.split(",")[1], "base64"));
const MIME = { js: "text/javascript", css: "text/css", html: "text/html", webp: "image/webp", png: "image/png", woff2: "font/woff2" };
// wybór czapek do pokazania (wszystkie: HD w grze)
const CZAPKI = "wianek sakura piracki kasa korona czarodziej cylinder poroze chmurka gwiazda helm beret_lil muchomor truskawka kucharz mikolaj dynia slomkowy marynarz stokrotka meduzka nurek td_kraken gl_korona kw_filizanka kw_smietanka km_antenka km_gogle".split(" ");
(async () => {
  // mały serwer: obrazki tła wczytane z pliku blokowałyby zapis płótna
  const srv = http.createServer((q, o) => {
    const f = path.join(R, decodeURIComponent(q.url.split("?")[0]));
    if (!f.startsWith(R) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return void (o.writeHead(404), o.end());
    o.writeHead(200, { "content-type": MIME[f.split(".").pop()] || "application/octet-stream" });
    fs.createReadStream(f).pipe(o);
  }).listen(0, "127.0.0.1");
  await new Promise((r) => srv.on("listening", r));
  const url = `http://127.0.0.1:${srv.address().port}/index.html`, b = await chromium.launch();
  const otworz = async (bi) => {
    const c = await b.newContext({ viewport: { width: 400, height: 800 }, deviceScaleFactor: 2, serviceWorkers: "block" }), p = await c.newPage();
    p.on("pageerror", (e) => console.log("BŁĄD", bi, e.message));
    await p.addInitScript((bi) => localStorage.setItem("fasolka_biome", bi), bi);
    await p.goto(url);
    await p.waitForTimeout(1500);
    return p;
  };
  // kadry z krain
  const kadr = async (bi) => {
    const p = await otworz(bi);
    await p.evaluate((bi) => {
      closeMenu();
      playT = -99; // bez podpowiedzi sterowania
      if (bi === 2) {
        tdStart(0);
        TD.coins = 9999;
        const k = Object.keys(TD_TOWERS).slice(0, 5);
        tdPads().forEach((q, i) => (tdBuild(q.x, q.y, k[i % k.length]), TD.towers[i] && (TD.towers[i].lv = 2)));
        TD.fx = []; TD.txt = [];
        TD.wave = 9;
        tdStartWave();
      }
      if (bi === 4) kwStart(0);
    }, bi);
    await p.waitForTimeout([1200, 1200, 7000, 1500, 6000, 1500][bi]);
    const w = await p.evaluate(() => {
      if (BI === 5) (KM.started = 1), (KM.rt = 6), draw();
      return { n: BIOMES[BI].name, o: BIO_DESC[BI], u: cv.toDataURL("image/webp", 0.86) };
    });
    zapisz("f_kraina_" + bi, w.u);
    await p.context().close();
    return { plik: "f_kraina_" + bi, n: w.n, o: w.o };
  };
  const krainy = [];
  for (const t of [[0, 1, 2], [3, 4, 5]]) krainy.push(...(await Promise.all(t.map(kadr))));
  // postacie na przezroczystym tle
  const p = await otworz(0);
  await p.evaluate(() => { window.requestAnimationFrame = () => 0; });
  await p.waitForTimeout(100);
  const d = await p.evaluate((CZAPKI) => {
    const M = 900, c = document.createElement("canvas"), obr = {};
    c.width = c.height = M;
    ctx = c.getContext("2d", { willReadFrequently: true });
    T = 2.3;
    const wez = (nazwa, k, f) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, M, M);
      ctx.setTransform(k, 0, 0, k, M / 2, M * 0.6);
      ctx.save(); f(); ctx.restore();
      const D = ctx.getImageData(0, 0, M, M).data;
      let a = M, b = M, x1 = 0, y1 = 0;
      for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) if (D[4 * (y * M + x) + 3] > 12) (a = Math.min(a, x)), (b = Math.min(b, y)), (x1 = Math.max(x1, x)), (y1 = Math.max(y1, y));
      if (x1 <= a) return console.log("pusty", nazwa);
      const o = document.createElement("canvas");
      o.width = x1 - a + 1; o.height = y1 - b + 1;
      o.getContext("2d").drawImage(c, -a, -b);
      obr[nazwa] = o.toDataURL("image/webp", 0.9);
    };
    const skorki = SKINS.map((s) => (wez("f_mysz_" + s.id, 9, () => drawMouseSkin(0, 0, 1, s.id, null)), { id: s.id, n: s.n, o: s.d }));
    const czapki = CZAPKI.map((h) => (wez("f_czapka_" + h, 9, () => drawMouseSkin(0, 0, 1, "biala", h)), { id: h, n: HD[h].n }));
    const morze = Object.keys(TD_EN).map((t) => (wez("f_morze_" + t, TD_EN[t].boss ? 9 : 17, () => tdEnemy({ t, x: 0, y: 0, off: 0, dir: 1, ph: 0, k: "", hp: 1, max: 1, slow: 0, hit: 0, r: TD_EN[t].r })), { id: t, n: TD_EN[t].n }));
    KW.pal = KW.pal || KW_PAL.kawa;
    const kawa = Object.keys(KW_EN).filter((t) => !["slajmik", "kostka", "zlote"].includes(t)).map((k) => (wez("f_kawa_" + k, 13, () => kwEnemy({ k, x: 0, y: 0, ph: 0, al: 1, hit: 0, v: "kawa", t: 0 })), { id: k, n: KW_EN[k].n }));
    return { obr, skorki, czapki, morze, kawa };
  }, CZAPKI);
  for (const n in d.obr) zapisz(n, d.obr[n]);
  const ma = (pre) => (x) => d.obr[pre + x.id];
  fs.writeFileSync(R + "/portfolio/dane_fasolka.js", "// Plik robi docs/narzedzia/portfolio_fasolka.js – nie zmieniaj ręcznie\nconst FASOLKA = " + JSON.stringify({ krainy, skorki: d.skorki.filter(ma("f_mysz_")), czapki: d.czapki.filter(ma("f_czapka_")), morze: d.morze.filter(ma("f_morze_")), kawa: d.kawa.filter(ma("f_kawa_")) }, null, 1) + ";\n");
  console.log(krainy.length, "krain,", d.skorki.length, "skórek,", d.czapki.length, "czapek,", d.morze.length, "morskich,", d.kawa.length, "kawowych");
  await b.close();
  srv.close();
})();
