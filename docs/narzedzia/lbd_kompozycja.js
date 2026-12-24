// lbd_kompozycja.js — sprawdza układ ozdób na mapach 3/4 Little Bean Defense (zasady: docs/zasady_grafiki_map.md, punkty 4–5).
// Uruchomienie: node docs/narzedzia/lbd_kompozycja.js [parametr adresu, np. ?stara1; gdy niepotrzebny: ""] [numer mapy od 0] [plik szkicu mapy spoza gry]
// Każdą ozdobę rysuje osobno i liczy, ile jej pikseli zasłania środek drogi, kręgi, bramę i bazę oraz jaka część wystaje za obraz.
const { chromium } = require("playwright"), path = require("path");
const [, , q = "", lv = "0", szkic] = process.argv;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 960, height: 540 } });
  p.on("pageerror", (e) => console.log("BŁĄD", e.message));
  await p.goto("file://" + path.resolve(__dirname, "../../td/index.html") + q);
  if (szkic) await p.addScriptTag({ path: path.resolve(szkic) }); // mapa, której nie ma jeszcze w grze
  const L = await p.evaluate((lv) => {
    CALM = 1; T = 0;
    tdStart(lv);
    const W = 1160, H = 740, M = 100, out = [], main = ctx, zS = S, zD = dpr, c = document.createElement("canvas");
    c.width = W; c.height = H;
    const S0 = skyRoad(), pads = tdPads(), big = TP.big;
    S = 1; dpr = 1;
    ctx = c.getContext("2d", { willReadFrequently: true });
    big.forEach((it, i) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
      ctx.translate(M + it[1], M + it[2]); ctx.scale(it[3], it[3]);
      const f = TP_RUCH[it[0]];
      ctx.save();
      if (it[0] === "krz") tpKrz(it[4], i * 1.3); else if (!it[6] && !TP_ZYWE.has(it[0])) SKY_DECO[it[0]](it[4] || 0);
      ctx.restore();
      if (f && it[0] !== "krz") f(0, 0, it, i);
      const D = ctx.getImageData(0, 0, W, H).data;
      let n = 0, dr = 0, kr = 0, poza = 0;
      for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) {
        if (D[4 * (y * W + x) + 3] < 200) continue; // cienie i poświaty się nie liczą
        n++;
        const X = x - M, Y = y - M;
        if (X < 0 || X > 960 || Y < 0 || Y > 540) poza++;
        if (S0.some((s) => Math.hypot(s.x - X, s.y - Y) < TP.w / 2 - 5)) dr++;
        if (pads.some((k) => ((k.x - X) / 19) ** 2 + ((k.y - Y) / 14) ** 2 < 1)) kr++;
      }
      const u = (k) => Math.round((100 * k) / n);
      if (dr > 6 || kr || (poza && u(poza) > 25 && it[0] !== "krz")) out.push(`${it[0]} (${it[1]}, ${it[2]}): na drodze ${4 * dr} px (${u(dr)}%), na kręgu ${4 * kr} px, poza obrazem ${u(poza)}%`);
    });
    ctx = main; S = zS; dpr = zD; DM_SPR.clear();
    return { nazwa: TD.L.name, ile: big.length, out };
  }, +lv);
  console.log(`${L.nazwa}: ${L.ile} ozdób, uwag: ${L.out.length}`);
  L.out.forEach((x) => console.log(" - " + x));
  await b.close();
})();
