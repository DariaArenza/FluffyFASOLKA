// 28_niebo_tlo.js — Little Bean Defense, Podniebne Królestwo (mapy z look: "sky"): paleta SKY, niebo z chmurami w tle
// (tdSkyBG – obraz tła z paralaksą, wołane z tdBG w 26 zamiast podwodnego tła, także na ekranie wyboru mapy) i morze chmur u dołu mapy.
// Płasko (flat-lay), bez konturów, pastelowo jak we wzorze docs/ref_podniebne/mapa_wzor.webp.
const SKY = {
  sky1: "#79B9EF", // niebo u góry
  sky2: "#A3D2F6",
  sky3: "#D3EBFB", // przy morzu chmur
  cloud: "#FFFFFF",
  cloudS: "#E3EFFB", // cień chmury
  cloudS2: "#CBE0F5", // dalsza warstwa morza chmur
  grass: "#B6D277",
  grassL: "#C8E283", // jaśniejsze plamy trawy
  grassM: "#A8C76B", // ciemniejsze plamy i kępki
  grassS: "#DDEDB0", // drobinki
  // cieplejsza trawa (wyspy z pal: 1 i co druga wysepka) – te same nazwy z końcówką 2
  grass2: "#BCD27A",
  grassL2: "#CCE186",
  grassM2: "#ADC76C",
  grassD2: "#9BB862",
  grassD: "#9BBC63",
  grassDD: "#86A852",
  rock: "#868CCC", // skała i trawa – kolory z referencji mapa_wzor.webp (6.12.2026)
  rockL: "#9AA0DA",
  rockD: "#7378BA",
  rockDD: "#6468A8",
  bgA: 0.7, // krycie obrazu tła (zastąpiło mgiełkę)
  // wysepki pod kręgi (G.small) – delikatnie ciemniejsze, żeby nie zlewały się ze skałą dużych wysp za nimi (6.12.2026)
  rockT: "#777CBE",
  rockLT: "#8A90D0",
  rockDT: "#6569AC",
  grassT: "#ABC96C",
  grassLT: "#BDD979",
  grassMT: "#9DBD60",
  grassDT: "#8FAF58",
  grass2T: "#B1C96F",
  grassL2T: "#C1D87B",
  grassM2T: "#A2BD62",
  grassD2T: "#90AC57",
  vine: "#8FBE5E",
  clod: "rgba(196,202,246,.42)", // grudki ziemi w skale (28b)
  drip: "#8FD3F6", // strużki wody
  wet: "rgba(80,70,160,.22)", // mokry ślad na skale
  vineL: "#ACD27A",
  road: "#F5EDDF",
  roadE: "#DDD0BC", // brzeg płyt
  roadL: "#FFFAF0",
  roadT: ["#F1E8D7", "#F8F2E6", "#F2EADB"], // odcienie płyt
  chip: "#E2D5C0", // ukruszenia płyt
  moss: "#A9C873", // mech w spoinach drogi
  mossL: "#C6DE8E",
  stone: "#D3C6B0", // kamienny brzeg mostka
  stoneD: "#BCAE97",
  seam: "#E5D9C6",
  roadSh: "rgba(104,88,170,.32)",
  pad: "#9D90D8",
  padD: "#7C6EC2",
  padIn: "#B5AAE8",
  plus: "", // znak „+” nad wolnym kręgiem: [barwa plus, cień plusD]; puste = fiolet interfejsu
  plusD: "",
  water: "#8FD3F6",
  seaEdge: "", // złota krawędź morza chmur (mapa 2, zachód słońca)
};
// Barwy mapy: pole sky.pal podmienia wybrane kolory SKY (bez pola – kolory mapy 1); woła tdStart i tdToSelect (25)
const SKY0 = Object.assign({}, SKY);
function skyPal(L) {
  Object.assign(SKY, SKY0, (L && L.sky && L.sky.pal) || {});
  tpUstaw(L); // mapy w widoku 3/4: układ i barwy (28q)
}
// Puszysta chmura: kilka kół na płaskim spodzie, jaśniejszy wierzch i cień od spodu (dwa odcienie, bez konturu)
function skyPuff(x, y, s, a) {
  ctx.globalAlpha = a == null ? 1 : a;
  ctx.fillStyle = SKY.cloudS;
  ell(x, y + 2 * s, 34 * s, 9 * s);
  circ(x - 18 * s, y - 2 * s, 13 * s);
  circ(x + 2 * s, y - 9 * s, 19 * s);
  circ(x + 21 * s, y - 1 * s, 12 * s);
  ctx.fillStyle = SKY.cloud;
  circ(x - 18 * s, y - 5 * s, 12 * s);
  circ(x + 1 * s, y - 12 * s, 17.5 * s);
  circ(x + 20 * s, y - 4 * s, 11 * s);
  ell(x + 1, y - 2 * s, 30 * s, 7 * s);
  ctx.globalAlpha = 1;
}
// Obraz tła od użytkowniczki (td/img/tlo_niebo.webp, 1774×887 – wyspy z altanami po bokach, pusty środek), ładowany raz.
// Rysowany na cały ekran z zapasem i przesuwany z kamerą wolniej niż mapa (paralaksa); przed wczytaniem – sam gradient.
const SKY_BGI = new Image();
SKY_BGI.src = "img/tlo_niebo.webp";
// Kilka chmurek płynących przed obrazem (żeby niebo żyło); przy CALM stoją
const SKY_FAR = (() => {
  const r = tdRng(77),
    clouds = [];
  for (let i = 0; i < 6; i++) clouds.push({ x: i * 260 + 90 * r(), y: 30 + 260 * r(), s: 0.6 + 0.5 * r(), a: 0.45 + 0.3 * r() });
  return { clouds, span: 6 * 260 };
})();
// Tło przeskalowane raz do rozmiaru ekranu – skalowanie dużego obrazu co klatkę było najdroższą częścią rysowania
const SKY_BGC = { k: "", im: null, cv: null };
function skyBgScaled(im, w, h) {
  const W = Math.round(w * S * dpr), H = Math.round(h * S * dpr), k = W + "|" + H;
  if (SKY_BGC.k !== k || SKY_BGC.im !== im) {
    SKY_BGC.cv = SKY_BGC.cv || document.createElement("canvas");
    SKY_BGC.cv.width = W;
    SKY_BGC.cv.height = H;
    SKY_BGC.cv.getContext("2d").drawImage(im, 0, 0, W, H);
    SKY_BGC.k = k;
    SKY_BGC.im = im;
  }
  return SKY_BGC.cv;
}
// obraz tła starej mapy 1 albo null, gdy jeszcze się nie wczytał
const skyBgImg = () => (SKY_BGI.complete && SKY_BGI.naturalWidth ? SKY_BGI : null);
// Tło ekranu wyboru map: samo niebo i obłoki w barwach map 3/4 – kłęby wyższe po bokach, spokojny środek pod kartami.
// Warstwy od najdalszej: [barwa, jasna krawędź, wysokość na środku, o ile wyżej po bokach, wielkość kłębów, kołysanie]
const SKY_SEL = [
  ["#A9D6F7", "#BCE0FA", 58, 92, 30, 1.5],
  ["#C3E2FA", "#D6ECFC", 34, 66, 34, 2.4],
  ["#DDEFFD", "#F0F8FF", 8, 44, 38, 3.4],
];
// jeden obłok z kłębów [x, y, r] jako jeden kształt (bez prześwitujących zakładek)
function skyPuffs(P, c, dx, dy, k) {
  ctx.fillStyle = c;
  ctx.beginPath();
  for (const [x, y, r] of P) ctx.moveTo(x + dx + r * k, y + dy), ctx.arc(x + dx, y + dy, r * k, 0, 6.283);
  ctx.fill();
}
const SKY_SEL_OB = [[-30, 2, 11], [-15, -7, 15], [4, -13, 19], [23, -5, 14], [37, 3, 9]];
function skySelectBG() {
  const g = ctx.createLinearGradient(0, 0, 0, VH), t = CALM ? 0 : T;
  g.addColorStop(0, "#6DB8F2");
  g.addColorStop(0.6, "#9AD2F8");
  g.addColorStop(1, "#CBE9FC");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VW, VH);
  // obłoki płynące wysoko: im mniejszy, tym dalszy – bledszy i wolniejszy; płaski spód
  for (const [x, y, s, c, l, v] of [[330, 62, 0.55, "#8FCBF6", "#A3D5F9", 2], [120, 150, 0.6, "#92CDF7", "#A7D7F9", 2.4], [60, 84, 1, "#BFE1FB", "#E3F3FE", 4.5], [610, 128, 0.85, "#B5DCFA", "#D5ECFD", 3.6]]) {
    ctx.save();
    ctx.translate(((x + v * t) % (VW + 160)) - 80, y);
    ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-60, -50, 120, 57); ctx.clip();
    skyPuffs(SKY_SEL_OB, l, 0, 0, 1);
    skyPuffs(SKY_SEL_OB, c, 2, 4, 0.94);
    ctx.restore();
  }
  skyBirds(0, 0); // ptaszki (28g)
  SKY_SEL.forEach(([c, l, h0, h1, R, sw], i) => {
    const o = CALM ? 0 : sw * Math.sin(0.25 * T + i), P = [];
    // duże i małe kłęby na przemian, wzdłuż łuku wyższego po bokach
    for (let x = -30, n = i * 2; x < VW + 40; n++) {
      const u = Math.abs(x / VW - 0.5) * 2, k = [1, 0.62, 0.84, 0.5, 0.94, 0.7, 0.56][n % 7], r = R * k * (0.8 + 0.45 * u);
      P.push([x, VH - h0 - h1 * Math.pow(u, 2.2) + (1 - k) * 16, r]);
      x += r * 1.02;
    }
    skyPuffs(P, l, o, 0, 1);
    skyPuffs(P, c, o + 1.5, 4.5, 0.97);
    ctx.fillStyle = c;
    for (const [x, y, r] of P) ctx.fillRect(x + o - r * 0.9, y + 5, r * 1.8, VH - y);
  });
}
function tdSkyBG(f) {
  if (skyIsTop()) return void skyTopBG(TDcam.x, TDcam.y); // widok 3/4 (28r)
  if (!TD.L) return void skySelectBG();
  const g = ctx.createLinearGradient(0, 0, 0, VH);
  g.addColorStop(0, SKY.sky1);
  g.addColorStop(0.55, SKY.sky2);
  g.addColorStop(1, SKY.sky3);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VW, VH);
  const on = !!TD.L,
    cx = on ? TDcam.x : 0,
    cy = on ? TDcam.y : 0,
    // położenie kamery 0…1 w poziomie i pionie
    px = on && TD_W > VW ? Math.max(0, Math.min(1, cx / (TD_W - VW))) : 0.5,
    py = on ? Math.max(0, Math.min(1, (cy + TD_CAM_T) / Math.max(1, TD_H + TD_CAM_T + TD_CAM_B - VH))) : 0.5;
  const im = skyBgImg();
  if (im) {
    const iw = im.naturalWidth || im.width,
      ih = im.naturalHeight || im.height,
      k = Math.max((VW * 1.18) / iw, (VH * 1.12) / ih), // zapas na paralaksę
      w = iw * k,
      h = ih * k;
    // obraz tła na 70% krycia (7.12.2026, wybór użytkowniczki) – przez niebo prześwituje, tło cofa się, a mapa wychodzi do przodu
    ctx.globalAlpha = SKY.bgA;
    const q = S * dpr, bg = skyBgScaled(im, w, h); // piksel w piksel, więc obraz zostaje ostry
    ctx.drawImage(bg, -Math.round((w - VW) * px * q) / q, -Math.round((h - VH) * py * q) / q, bg.width / q, bg.height / q);
    ctx.globalAlpha = 1;
  }
  const drift = CALM ? 0 : 5 * T;
  for (const c of SKY_FAR.clouds) {
    const x = ((((c.x + drift - 0.3 * cx) % SKY_FAR.span) + SKY_FAR.span) % SKY_FAR.span) - 140,
      y = c.y - 0.3 * cy;
    if (x < -90 || x > VW + 90) continue;
    skyPuff(x, y, c.s, c.a);
  }
  skyBirds(cx, cy); // ptaszki w tle (28g)
}
// Morze chmur u dołu mapy (warstwa stała, współrzędne mapy). back – warstwa za wyspami, inaczej przednia (zakrywa końce sopli).
function tdSkySea(back) {
  const r = tdRng(TD.L.seed + (back ? 31 : 37)),
    y0 = TD_H - (back ? 52 : 18),
    bottom = VH; // w pamięci warstwy stałej VH = wysokość pamięci (tdStatic w 26a)
  for (const layer of back ? [0, 1] : [2]) {
    const yy = y0 + layer * 16,
      col = layer === 0 ? SKY.cloudS2 : layer === 1 ? SKY.cloudS : SKY.cloud;
    const P = [];
    for (let x = -140 + 30 * r(); x < TD_W + 140; x += 40 + 26 * r()) P.push([x, yy + 10 * r(), 30 + 22 * r()]);
    if (SKY.seaEdge) {
      ctx.fillStyle = SKY.seaEdge;
      ctx.globalAlpha = layer === 2 ? 1 : 0.55;
      for (const [x, y, q] of P) circ(x, y - 2.4, q);
      ctx.globalAlpha = 1;
    }
    ctx.fillStyle = col;
    for (const [x, y, q] of P) circ(x, y, q);
    ctx.fillRect(-200, yy + 12, TD_W + 400, bottom - yy);
    if (layer === 2) {
      // jasne grzbiety przedniej warstwy
      ctx.fillStyle = SKY.cloudS;
      for (let x = -120 + 40 * r(); x < TD_W + 120; x += 70 + 40 * r()) ell(x, yy + 30 + 8 * r(), 24 + 14 * r(), 5);
    }
  }
}
