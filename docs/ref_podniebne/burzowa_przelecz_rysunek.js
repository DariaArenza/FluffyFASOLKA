// Szkic mapy „Burzowa przełęcz” (nie jest częścią gry). Uruchomienie: node docs/ref_podniebne/burzowa_przelecz_rysunek.js [folder wyniku] [folder klatek drzewa]
// Wynik: burzowa_przelecz.webp (mapa) burzowa_przelecz_gra.webp (z wieżami, wiatr w lewo), brama_i_okruch.webp
const { chromium } = require("playwright"), path = require("path"), fs = require("fs");
function rysuj({ wiatr, gra, war, ruch }) {
  buWariant(war || "zielen");
  CALM = 1; T = 0.6; BU_W = wiatr; BU_R.s = ruch === undefined ? 0 : 1; BU_R.t = ruch || 0;
  tdStart(TD_LEVELS.length - 1);
  const M = 40, K = 2, C = document.createElement("canvas");
  C.width = (960 + 2 * M) * K; C.height = (540 + 2 * M) * K;
  S = K; dpr = 1; ctx = C.getContext("2d"); ctx.setTransform(K, 0, 0, K, M * K, M * K);
  const g = ctx.createLinearGradient(0, -M, 0, 580); g.addColorStop(0, SKY.sky1); g.addColorStop(0.55, SKY.sky2); g.addColorStop(1, SKY.sky3); ctx.fillStyle = g; ctx.fillRect(-M, -M, 1040, 620);
  skyTopStatic(); 
  TP.big.forEach((it, i) => { const f = TP_RUCH[it[0]]; if (f && it[0] !== "krz") dmIn(it[1], it[2], it[3], 0, () => f(0, 0, it, i)); });
  buWiatrNaDrodze();
  const [gx, gy] = TD.L.gate, [bx, by] = TD.L.base; buBrama(gx, gy); buBaza(bx, by, 3); tdGuard(); 
  for (const [x, y, s] of [[560, 200, 0.36]]) buZaw(x, y, s, "rgba(255,255,255,.75)", 4);
  if (!BU_R.s) buDeszcz();
  krRamkaMapy();
  buBurza();
  if (gra) { // wieże i stwory, żeby sprawdzić czytelność
    [["kry", 1], ["gro", 4], ["wia", 7], ["alt", 9]].forEach(([k, p]) => tdTowerMap({ k: Object.keys(TD_TOWERS).find((z) => z.startsWith(k)) || Object.keys(TD_TOWERS)[p % 5], x: TD.L.pads[p][0], y: TD.L.pads[p][1], lv: 1, cd: 0, stun: 0, aim: -1.57, anim: 0, spent: 0, fresh: 0 }));
  }
  if (BU_R.s) { const D = document.createElement("canvas"); D.width = 480; D.height = 360; D.getContext("2d").drawImage(C, 860, 20, 480, 360, 0, 0, 480, 360); return D.toDataURL(); }
  return C.toDataURL("image/webp", 0.92);
}
// obok siebie: obecna brama i baza oraz nowe
function porownaj() {
  CALM = 1; T = 0.6; tdStart(TD_LEVELS.length - 1);
  const K = 6, C = document.createElement("canvas"); C.width = 440 * K; C.height = 130 * K; S = K; dpr = 1; ctx = C.getContext("2d"); ctx.scale(K, K);
  ctx.fillStyle = TS.g; ctx.fillRect(0, 0, 440, 130); ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(219, 12, 2, 106);
  tdSkyGate(56, 88); tdSkyBase(160, 90); buBrama(278, 88); buBaza(384, 90, 3);
  ctx.fillStyle = "#3E427E"; ctx.font = "800 9px Nunito, sans-serif"; ctx.textAlign = "center"; ctx.fillText("teraz", 108, 122); ctx.fillText("propozycja", 331, 122);
  return C.toDataURL("image/webp", 0.92);
}
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 960, height: 540 } }), out = process.argv[2] || __dirname;
  p.on("pageerror", (e) => console.log("BŁĄD", e.message)); p.on("console", (m) => console.log(m.text()));
  await p.goto("file://" + path.resolve(__dirname, "../../td/index.html"));
  await p.addScriptTag({ path: path.join(__dirname, "burzowa_przelecz_mapa.js") });
  await p.waitForTimeout(400);
  for (const [n, o] of [["burzowa_przelecz", { wiatr: 1 }], ["burzowa_przelecz_gra", { wiatr: -1, gra: 1 }]]) fs.writeFileSync(path.join(out, n + ".webp"), Buffer.from((await p.evaluate(rysuj, o)).split(",")[1], "base64"));
  fs.writeFileSync(path.join(out, "brama_i_okruch.webp"), Buffer.from((await p.evaluate(porownaj)).split(",")[1], "base64"));
  // klatki ruchu drzewa: trzeci argument = folder na 60 klatek PNG (pętla 4,2 s)
  if (process.argv[3]) for (let i = 0; i < 60; i++) fs.writeFileSync(path.join(process.argv[3], String(i).padStart(2, "0") + ".png"), Buffer.from((await p.evaluate(rysuj, { wiatr: 1, ruch: i * 0.07 })).split(",")[1], "base64"));
  await p.evaluate(() => { BU_R.s = 0; buWariant("zielen"); });
  await b.close();
})();
