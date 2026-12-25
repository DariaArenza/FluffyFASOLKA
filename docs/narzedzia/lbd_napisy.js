// Little Bean Defense: szuka napisów, które wystają ze swojego pola, z ekranu albo nachodzą na inny napis (Playwright, prawdziwe rysowanie).
// Użycie: node docs/narzedzia/lbd_napisy.js [folder na zrzuty]. Przechodzi karty wież i stworów, okienka, karty budowy, a potem klika losowo w czterech mapach.
// Wynik: rodzaj, ile px, napis, miejsce. „scisk” = napis zwężony przez maxWidth poniżej 85%. Tła map, ozdób i napisów latających nie ocenia.
const { chromium } = require("playwright"), path = require("path"), http = require("http"), fs = require("fs");
const root = path.join(__dirname, "../.."), out = process.argv[2];
const EKR = [[640, 360], [800, 360], [932, 430], [667, 375], [1024, 768]];

function wStronie() {
  window.requestAnimationFrame = () => 0;
  window.openMenu = () => {}; // „Do Fasolki” nie wychodzi ze strony
  let B = [], X = [], last = null, on = false, nr = 0;
  const C = cv.getContext("2d");
  const dev = (x, y, w, h) => {
    const m = C.getTransform(), k = S * dpr;
    return { x: (m.a * x + m.e) / k, y: (m.d * y + m.f) / k, w: (w * m.a) / k, h: (h * m.d) / k, skos: Math.abs(m.b) > 0.01 };
  };
  const rr0 = rr;
  window.rr = (x, y, w, h, r) => { rr0(x, y, w, h, r); if (on && ctx === C) last = dev(x, y, w, h); };
  // okienko: wszystko, co narysowane po nim, ma się zmieścić w ramie
  let okno = null;
  const uw = uiWindow;
  window.uiWindow = (x, y, w, h, ...a) => { uw(x, y, w, h, ...a); if (on) okno = { x, y, w, h, nr: ++nr }; };
  const bp = C.beginPath.bind(C), fill = C.fill.bind(C), ft = C.fillText.bind(C), fr = C.fillRect.bind(C);
  C.beginPath = () => { last = null; bp(); };
  C.fill = (...a) => { if (on && last && C.globalAlpha > 0.3) B.push({ ...last, nr: ++nr }); fill(...a); };
  C.fillRect = (x, y, w, h) => { if (on && w * h > 1e4) B.push({ ...dev(x, y, w, h), nr: ++nr, tlo: 1 }); fr(x, y, w, h); };
  C.fillText = (s, x, y, mw) => {
    mw === undefined ? ft(s, x, y) : ft(s, x, y, mw);
    if (!on || !/[\p{L}\d]/u.test(s) || C.globalAlpha < 0.3) return;
    const M = C.measureText(s), w0 = M.width, w = mw ? Math.min(w0, mw) : w0,
      l = C.textAlign === "center" ? x - w / 2 : C.textAlign === "right" ? x - w : x;
    X.push({ s, ...dev(l, y - M.actualBoundingBoxAscent, w, M.actualBoundingBoxAscent + M.actualBoundingBoxDescent), al: C.textAlign, q: mw ? mw / w0 : 1, nr: ++nr });
  };
  window.sprawdz = () => {
    B = []; X = []; nr = 0; okno = null; on = true;
    try { lbdDraw(); } finally { on = false; }
    const R = [], zakryty = (t, od, do_) => B.some((b) => b.nr > od && b.nr < do_ && b.x < t.x + t.w / 2 && b.x + b.w > t.x + t.w / 2 && b.y < t.y + t.h / 2 && b.y + b.h > t.y + t.h / 2);
    X = X.filter((t) => !t.skos && !zakryty(t, t.nr, 1e9));
    for (const t of X) {
      const px = t.al === "center" ? t.x + t.w / 2 : t.al === "right" ? t.x + t.w - 3 : t.x + 3, py = t.y + t.h / 2;
      const b = B.filter((b) => !b.tlo && b.nr < t.nr && px > b.x && px < b.x + b.w && py > b.y && py < b.y + b.h).pop(); // najwyżej leżące pole pod napisem
      const o = Math.max(-t.x, t.x + t.w - VW, -t.y, t.y + t.h - VH);
      if (o > 0.5 && TD.L && !/^Rozwiej/.test(t.s)) R.push(["ekran", o, t.s, t]);
      if (b) {
        const p = Math.max(b.x - t.x, t.x + t.w - b.x - b.w, b.y - t.y, t.y + t.h - b.y - b.h);
        if (p > 0.3) R.push(["pole", p, t.s, t]);
      }
      if (okno && t.nr > okno.nr && t.y > okno.y && t.y < okno.y + okno.h) {
        const p = Math.max(okno.x + 6 - t.x, t.x + t.w - okno.x - okno.w + 6, t.y + t.h - okno.y - okno.h + 3);
        if (p > 0.3) R.push(["okno", p, t.s, t]);
      }
      if (t.q < 0.85) R.push(["scisk", 100 * t.q, t.s, t]);
    }
    if (okno) for (const b of B) if (b.nr > okno.nr && b.y > okno.y && b.y < okno.y + okno.h && b.x > okno.x && b.x < okno.x + okno.w) {
      const p = Math.max(b.x + b.w - okno.x - okno.w, b.y + b.h - okno.y - okno.h);
      if (p > 0.3) R.push(["ramka", p, "pole " + Math.round(b.w) + "x" + Math.round(b.h), b]);
    }
    for (let i = 0; i < X.length; i++) for (let j = i + 1; j < X.length; j++) {
      const a = X[i], b = X[j], w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (w > 1 && h > 1.5) R.push(["nachodzi", Math.min(w, h), a.s + " | " + b.s, a]);
    }
    return R.map(([k, v, s, t]) => [k, +v.toFixed(1), s, Math.round(t.x) + "," + Math.round(t.y)]);
  };
  window.krok = (s) => { for (let i = 0; i < s * 60; i++) { T += 1 / 60; updateTD(1 / 60); } };
  window.zamknij = () => { TD_RULES.open = TD_PAUSE.open = TD_DRZW.open = TD_ZYW.open = TD_UCZW.open = TD_OBRW.open = TD_KARW.open = TD_PAUSE.ust = false; TD_PAUSE.ask = KUP_O.open = TD_ALBUM.open = ""; TD_ALBUM.q = []; TD.menu = TD.merge = null; };
  window.gra = (lv, wave, inf) => {
    zamknij(); TD_LEVELS.forEach((_, i) => (TDS.won[i] = 1)); TDS.unl = 9;
    tdStart(lv); zamknij(); TD.wave = wave; TD.inf = !!inf; TD.coins = 99999; TD.en = 99; TD.kartN = 99; TD.mode = "build";
  };
}

(async () => {
  const srv = http.createServer((q, r) => fs.readFile(path.join(root, decodeURI(q.url.split("?")[0])), (e, d) => { r.writeHead(e ? 404 : 200, { "content-type": { ".html": "text/html", ".js": "text/javascript", ".woff2": "font/woff2" }[path.extname(q.url.split("?")[0])] || "application/octet-stream" }); r.end(d); })).listen(0);
  const b = await chromium.launch(), wyn = new Map(), bledy = new Set();
  let ile = 0;
  await Promise.all(EKR.map(async ([w, h]) => {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    p.on("pageerror", (e) => bledy.add(e.message));
    await p.goto(`http://localhost:${srv.address().port}/td/index.html`);
    await p.waitForTimeout(700);
    await p.evaluate(() => document.fonts.ready);
    await p.evaluate(wStronie);
    const spr = async (gdzie, kod, arg) => {
      ile++;
      const R = await p.evaluate(([k, a]) => { try { new Function("a", k)(a); return sprawdz(); } catch (e) { return [["BLAD", 0, e.message, k]]; } }, [kod, arg]);
      for (const [k, v, s, xy] of R) {
        const id = k + "|" + s, z = wyn.get(id);
        if (z) { z.n++; if (k === "scisk" ? v < z.v : v > z.v) z.v = v; z.ek.add(w + "x" + h); continue; }
        wyn.set(id, { k, v, s, gdzie, xy, n: 1, ek: new Set([w + "x" + h]) });
        if (out && k !== "scisk") await p.screenshot({ path: path.join(out, wyn.size + ".png") });
        wyn.get(id).nr = wyn.size;
      }
    };
    const L = await p.evaluate(() => ({ tow: tdDataTow(), en: Object.keys(TD_EN), dr: Object.keys(TD_DROGA), pg: TD_RULES_PAGES.length, kup: Object.keys(KUP_T), kart: Object.keys(TD_KART) }));
    await spr("kraina", "zamknij()");
    for (let i = 0; i < 5; i++) await spr("kraina, karta " + i, "try{krOtworz(a);KR.karta=a}catch(e){} krok(1)", i);
    await p.evaluate(() => { KR.karta = -1; gra(0, 30, 1); for (const t in TD_EN) TD_ALBUM.seen[t] = 1; for (const d in TD_DROGA) TD_DR.seen[d] = 9; });
    // „Co i jak?”
    for (let i = 0; i < L.pg; i++) await spr("Jak grać " + i, "zamknij();tdRulesOpen(0);TD_RULES.p=a", i);
    for (const t of [1, 2, 3]) for (let i = 0; i < 6; i++) await spr(`Poradnik ${t}/${i}`, "zamknij();tdRulesOpen(a[0]);TD_RULES.card='';TD_RULES.p=a[1];TD_RULES.mix=a[1]%2", [t, i]);
    for (const k of L.tow) for (let lv = 0; lv < 6; lv++) await spr(`karta wieży ${k} ${lv}`, "zamknij();tdRulesOpen(1);TD_RULES.card=a[0];TD_DATA.lv=a[1]%5;TD_DATA.table=a[1]===5", [k, lv]);
    for (const k of L.en) for (const n of [0, 19, 59, 99]) await spr(`karta stwora ${k} f${n + 1}`, "zamknij();tdRulesOpen(2);TD_DATA.table=false;TD_RULES.card=a[0];TD_DATA.n=a[1]", [k, n]);
    for (const k of L.dr) await spr("droga " + k, "zamknij();tdRulesOpen(3);TD_RULES.card=a", k);
    // nowości
    for (const k of L.en) await spr("Nowy stwór " + k, "zamknij();TD_ALBUM.open='foe';TD_ALBUM.foe=a", k);
    // ulepszenia
    for (const s of [0, 1]) for (let g = 0; g < 6; g++) for (let i = 0; i < 4; i++) await spr(`Ulepszenia ${s} ${g} ${i}`, "zamknij();TD_DRZW.open=true;TD_DRZW.str=a[0];TD_DRZW.sel=[a[0]*6+a[1],a[2]]", [s, g, i]);
    // menu budowy i karta wieży na mapie, z góry i z dołu
    for (const lv of [0, 1, 2, 3]) for (const wav of [0, 7, 45]) {
      await p.evaluate(([l, f]) => gra(l, f, f > 20), [lv, wav]);
      for (const i of [0, 4]) {
        for (let j = 0; j < 25; j += lv === 0 ? 1 : 6) await spr(`budowa mapa ${lv} f${wav} ${j}`, "zamknij();const q=tdPads()[a[0]];tdOpen('pad',q.x,q.y);if(TD.menu)tdPick(a[1])", [i, j]);
      }
      if (lv === 0) for (const k of L.tow) for (const [l, rk] of [[0, 0], [2, 0], [3, 0], [4, 3]]) await spr(`na mapie ${k} ${l}`, "zamknij();TD.towers=[];const P=tdPads(),q=P[2];TD.towers=[];const n=(k,q,l,rk)=>{tdBuild(q.x,q.y,'kry');const w=TD.towers[TD.towers.length-1];w.k=k;w.lv=l;w.rk=rk;return w};const w=n(a[0],q,a[1],a[2]);tdAuras();tdOpen('tower',q.x,q.y,w)", [k, l, rk]);
    }
    // okienka w grze
    await p.evaluate(() => { gra(0, 44, 1); const K = tdDataTow(); tdPads().forEach((q, i) => { tdBuild(q.x, q.y, "kry"); const w = TD.towers[TD.towers.length - 1]; if (w) { w.k = K[(i * 5) % K.length]; w.lv = 3; w.obrF = 123456 * (i + 1); w.obrW = 9876543 * (i + 1); w.pomF = 9999; w.pomW = 99999; } }); TD.karty = Object.keys(TD_KART).filter((k) => TD_KART[k][0] !== "n"); TD.kartN = 99; TD.ucz = "roz"; tdAuras(); });
    for (const [n, k] of Object.entries({ hud: "", menu: "tdPauseOpen()", ustawienia: "tdPauseOpen();TD_PAUSE.ust=true", obrazenia: "TD_OBRW.open=true", obrazeniaCale: "TD_OBRW.open=true;TD_OBRW.cala=true", ucza: "TD_UCZW.open=true", zywioly: "zyOkno()", zywiolyWszystkie: "zyOkno('tabela')", zywiolyKolo: "zyOkno('kolo')", kupiec: "kupOtworz()", kupiecNowy: "KUP_O.open='nowy'" })) await spr(n, "zamknij();" + k);
    for (let i = 0; i < L.kart.length; i++) await spr("Twoje karty " + i, "zamknij();TD_KARW.open=true;TD_KARW.sel=a", i);
    for (let i = 0; i < 25; i++) await spr("wybór karty", "zamknij();TD.karty=[];TD.kartN=0;TD.kartS=a*977+1;TD_KARW.t=9;TD_KARW.n=-1", i);
    for (let w = 20; w < 100; w += 5) await spr("kram f" + w, "zamknij();TD.kartN=99;TD.wave=a;TD.kup=null;kupOtworz()", w);
    for (let w = 0; w < 100; w += 1) await spr("zapowiedź żywiołów f" + w, "zamknij();TD.kup=null;TD.kartN=99;TD.wave=a;TD.inf=a>19;TD.mode='build';TD.zyB=4;TD.msg=null", w);
    for (let w = 0; w < 100; w += 1) await spr("okienko Żywioły f" + w, "zamknij();TD.kup=null;TD.kartN=99;TD.wave=a;TD.inf=a>19;TD.mode='build';TD.msg=null;zyOkno()", w);
    for (let w = 0; w < 100; w += 1) await spr("zapowiedź fali f" + w, "zamknij();TD.kup=null;TD.kartN=99;TD.wave=a;TD.inf=a>19;TD.mode='build';TD.zyB=0;TD.msg=null;TD.prevOpen=true", w);
    await p.evaluate(() => (TD.prevOpen = false));
    for (const [n, k] of Object.entries({ wygrana: "gra(0,20);tdEnd(true)", przegrana: "gra(1,9);tdEnd(false)", przegrana100: "gra(2,57,1);tdEnd(false)", setna: "gra(3,100,1);TD.mode='wave';tdFarWin()" })) await spr(n, k + ";for(let i=0;i<30;i++){T+=.1;if(TD.res)TD.res.t+=.1}");
    // losowe klikanie: łapie stany, których nie ma wyżej
    for (const lv of [0, 1, 2, 3]) for (const [f, inf] of [[0, 0], [18, 0], [40, 1]]) {
      await p.evaluate(([l, f, i]) => { let s = l * 100 + f + innerWidth; window.los = () => ((s = (s * 16807) % 2147483647) / 2147483647); gra(l, f, i); TD.kartN = 0; }, [lv, f, inf]);
      for (let i = 0; i < 130; i++) await spr(`klikanie mapa ${lv} f${f}`, "if(!TD.L)gra(a[0],a[1],a[2]);if(los()<.75&&TDui.length){const b=TDui[Math.floor(los()*TDui.length)];tdTap(b.x+b.w/2,b.y+b.h/2)}else tdTap(los()*VW,los()*VH);krok(los()*2)", [lv, f, inf]);
    }
    await p.close();
  }));
  for (const z of [...wyn.values()].sort((a, b) => (a.k < b.k ? -1 : a.k > b.k ? 1 : a.k === "scisk" ? a.v - b.v : b.v - a.v))) console.log(`${z.k} ${z.v} #${z.nr} ×${z.n} [${[...z.ek].join(" ")}] ${z.gdzie} @${z.xy}: ${z.s}`);
  console.log(`sprawdzonych ekranów: ${ile}, błędy strony: ${[...bledy].join("; ") || "brak"}`);
  await b.close();
  srv.close();
})();
