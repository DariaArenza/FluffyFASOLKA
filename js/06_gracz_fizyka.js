// 06_gracz_fizyka.js — myszka P, grawitacja, skok, prędkości, kamera camY, cząsteczki
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
const P = {
    x: 110,
    y: 2578,
    w: 24,
    h: 22,
    vx: 0,
    vy: 0,
    face: 1,
    onG: !0,
    coy: 0,
    buf: 0,
    sq: 0,
    runPh: 0,
    plat: null,
    dead: 0,
    joy: 0,
    climb: null,
    clCd: 0,
  },
  G = 1500,
  JV = -570,
  SPD = 165,
  ACC = 1500,
  FR = 1800;
let T = 0,
  camY = 2100,
  cp = { x: 110, y: 2578 },
  won = !1,
  parts = [],
  bestH = 0;
const BODY = new Path2D(
    "M62 112 C62 84 86 76 104 86 C116 92 126 84 138 92 C156 102 152 134 120 134 L84 134 C70 134 62 126 62 112 Z",
  ),
  amb = [];
{
  const t = rng(4242);
  for (let l = 0; l < 34; l++)
    amb.push({
      k: l < 14 ? "leaf" : l < 22 ? "petal" : "fly",
      x: 800 * t(),
      y: 1200 * t(),
      v: 0.5 + t(),
      ph: 6 * t(),
    });
}
