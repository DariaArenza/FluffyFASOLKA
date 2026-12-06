// 28_niebo_tlo.js — Little Bean Defense, Podniebne Królestwo (mapy z look: "sky"): paleta SKY, niebo z chmurami w tle
// (tdSkyBG – wołane z tdBG w 26 zamiast podwodnego tła, także na ekranie wyboru mapy), dalekie wysepki i morze chmur u dołu mapy.
// Płasko (flat-lay), bez konturów, pastelowo jak we wzorze docs/ref_podniebne/mapa_wzor.webp.
const SKY = {
  sky1: "#79B9EF", // niebo u góry
  sky2: "#A3D2F6",
  sky3: "#D3EBFB", // przy morzu chmur
  cloud: "#FFFFFF",
  cloudS: "#E3EFFB", // cień chmury
  cloudS2: "#CBE0F5", // dalsza warstwa morza chmur
  farRock: "rgba(150,140,222,.42)",
  farGrass: "rgba(160,214,140,.5)",
  grass: "#A3D96C",
  grassL: "#B8E486",
  grassD: "#83C15A",
  grassDD: "#6DAA4B",
  rock: "#A99CE3",
  rockL: "#BFB4EF",
  rockD: "#8E80D3",
  rockDD: "#7869C0",
  vine: "#78BC54",
  vineL: "#98D06C",
  road: "#F5EDDF",
  roadE: "#DDD0BC", // brzeg płyt
  roadL: "#FFFAF0",
  seam: "#E5D9C6",
  roadSh: "rgba(104,88,170,.32)",
  pad: "#9D90D8",
  padD: "#7C6EC2",
  padIn: "#B5AAE8",
  water: "#8FD3F6",
};
function tdSkyOn() {
  return !!(TD.L && TD.L.look === "sky");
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
// Chmury i wysepki tła: stałe miejsca (ziarno), przesuwane z kamerą wolniej niż mapa (paralaksa)
const SKY_FAR = (() => {
  const r = tdRng(77),
    clouds = [],
    isles = [];
  for (let i = 0; i < 14; i++) clouds.push({ x: i * 118 + 50 * r(), y: 20 + 300 * r(), s: 0.7 + 0.7 * r(), a: 0.55 + 0.4 * r() });
  for (let i = 0; i < 6; i++) isles.push({ x: 60 + i * 190 + 60 * r(), y: 60 + 220 * r(), w: 22 + 26 * r(), d: 20 + 20 * r() });
  return { clouds, isles, span: 14 * 118 };
})();
function tdSkyBG(f) {
  const g = ctx.createLinearGradient(0, 0, 0, VH);
  g.addColorStop(0, SKY.sky1);
  g.addColorStop(0.55, SKY.sky2);
  g.addColorStop(1, SKY.sky3);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VW, VH);
  const cx = TD.L ? TDcam.x : 0,
    cy = TD.L ? TDcam.y : 0,
    drift = CALM ? 0 : 4 * T;
  // dalekie małe wysepki (lawendowe sople, zielony wierzch)
  for (const s of SKY_FAR.isles) {
    const x = s.x - 0.5 * cx,
      y = s.y - 0.5 * cy;
    if (x < -60 || x > VW + 60) continue;
    ctx.fillStyle = SKY.farRock;
    ctx.beginPath();
    ctx.moveTo(x - s.w, y);
    ctx.lineTo(x + s.w, y);
    ctx.lineTo(x + 0.3 * s.w, y + 0.6 * s.d);
    ctx.lineTo(x, y + s.d);
    ctx.lineTo(x - 0.4 * s.w, y + 0.5 * s.d);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = SKY.farGrass;
    ell(x, y, s.w, 4);
  }
  // chmury płyną powoli w prawo i wracają z lewej
  for (const c of SKY_FAR.clouds) {
    const x = ((((c.x + drift - 0.3 * cx) % SKY_FAR.span) + SKY_FAR.span) % SKY_FAR.span) - 120,
      y = c.y - 0.3 * cy;
    if (x < -90 || x > VW + 90) continue;
    skyPuff(x, y, c.s, c.a);
  }
}
// Morze chmur u dołu mapy (warstwa stała, współrzędne mapy). back – warstwa za wyspami, inaczej przednia (zakrywa końce sopli).
function tdSkySea(back) {
  const r = tdRng(TD.L.seed + (back ? 31 : 37)),
    y0 = TD_H - (back ? 52 : 18),
    bottom = VH; // w pamięci warstwy stałej VH = wysokość pamięci (tdStatic w 26a)
  for (const layer of back ? [0, 1] : [2]) {
    const yy = y0 + layer * 16,
      col = layer === 0 ? SKY.cloudS2 : layer === 1 ? SKY.cloudS : SKY.cloud;
    ctx.fillStyle = col;
    for (let x = -140 + 30 * r(); x < TD_W + 140; x += 40 + 26 * r()) circ(x, yy + 10 * r(), 30 + 22 * r());
    ctx.fillRect(-200, yy + 12, TD_W + 400, bottom - yy);
    if (layer === 2) {
      // jasne grzbiety przedniej warstwy
      ctx.fillStyle = SKY.cloudS;
      for (let x = -120 + 40 * r(); x < TD_W + 120; x += 70 + 40 * r()) ell(x, yy + 30 + 8 * r(), 24 + 14 * r(), 5);
    }
  }
}
