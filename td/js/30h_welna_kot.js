// 30h_welna_kot.js — Little Bean Defense, mapa 3 „Wełniana Dolina”: rysunek bossa Kot Kłębuś (SKY_EN.kot).
// PROPOZYCJA DO OCENY – plik nie jest jeszcze podłączony w index.html ani w sw.js.
// Ciemny śliwkowy kot jedzie w prawo na wielkim złotym kłębku (barwy, których nie ma na mapie, żeby boss się odcinał), który toczy się pod nim.
// e.welCd – sekundy do rzutu; w ostatniej sekundzie kot podnosi łapkę z małym świecącym kłębkiem i szerzej otwiera oczy.
const WE_KOT = { dd: "#2A1B3D", d: "#33224A", s: "#513A6E", p: "#7A5C9C", k: "#FFF6E8", kd: "#E3CDD6", r: "#FF8FA3", o: "#B9F2A0" }; // p – prążki, o – oczy
const WE_KOT_K = 1.5; // powiększenie bossa; kłębek zawsze stoi na y = 17
const WE_NIT = { dd: "#C4781A", d: "#E09A22", s: "#FFC93C", l: "#FFE88F" };
// kłębek: kula z trzema pasmami nitek; C – barwy {dd, d, s, l}
function weMotek(x, y, r, C, a) {
  const g = Math.max(3, Math.round(r / 2.1));
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, 6.283);
  ctx.clip();
  ctx.fillStyle = C.d;
  ctx.fillRect(-r, -r, 2 * r, 2 * r);
  ctx.lineCap = "round";
  // pasmo: g nitek obok siebie; u – kąt pasma, od…do – miejsce w poprzek kuli (−1…1), b – wygięcie
  const pas = (u, od, doo, b) => {
    ctx.save();
    ctx.rotate(u + a);
    const st = ((doo - od) * r) / g;
    for (const [c, w, o] of [[C.dd, st * 1.25, 0.12], [C.s, st * 0.8, 0], [C.l, st * 0.26, -0.18]]) {
      ctx.strokeStyle = c;
      ctx.lineWidth = w;
      for (let i = 0; i < g; i++) {
        const v = od * r + (i + 0.5 + o) * st;
        ctx.beginPath();
        ctx.moveTo(-1.1 * r, v - b * r);
        ctx.quadraticCurveTo(0, v + b * r, 1.1 * r, v - b * r);
        ctx.stroke();
      }
    }
    ctx.restore();
  };
  pas(1.25, -1.05, 1.05, 0.12);
  pas(-0.55, -0.15, 1.15, 0.3);
  pas(0.42, -1.1, -0.2, -0.22);
  // cień od spodu
  ctx.fillStyle = "rgba(150,60,20,.24)";
  ctx.beginPath();
  ctx.rect(-r, -r, 2 * r, 2 * r);
  ctx.arc(-0.14 * r, -0.2 * r, r, 0, 6.283);
  ctx.fill("evenodd");
  ctx.restore();
}
SKY_EN.kot = (e) => {
  const K = WE_KOT, N = WE_NIT, t = CALM ? 0 : T, ph = e.ph || 0,
    sw = Math.sin(2 * t + ph),
    bu = 0.5 * Math.sin(4 * t + ph), // kołysanie na kłębku
    go = e.welCd !== undefined && e.welCd < 1 ? 1 - Math.max(0, e.welCd) : 0,
    lin = (c, w, f) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); f(); ctx.stroke(); };
  ctx.save();
  ctx.translate(0, 17);
  ctx.scale(WE_KOT_K, WE_KOT_K);
  ctx.translate(0, -17);
  ctx.lineCap = ctx.lineJoin = "round";
  // nitka ciągnie się za kłębkiem
  const nit = () => { ctx.moveTo(-6, 16.4); ctx.bezierCurveTo(-16, 18, -18, 11, -23, 12.6); ctx.bezierCurveTo(-28, 14.4, -24, 18.6, -31, 17 + 0.6 * sw); };
  lin(N.dd, 2.4, nit);
  lin(N.s, 1.4, nit);
  // puszysty ogon
  ctx.save();
  ctx.translate(-14, -11 + bu);
  ctx.rotate(0.07 * sw);
  const og = () => { ctx.moveTo(2, 2); ctx.bezierCurveTo(-14, 3, -17, -9, -10, -17); };
  ctx.save();
  ctx.translate(-0.6, 1.2);
  lin(K.d, 8.4, og);
  ctx.restore();
  lin(K.s, 8.2, og);
  skyEl(K.kd, -9.3, -17.4, 4.5, 6, 0.5);
  skyEl(K.k, -9, -18, 4.2, 5.6, 0.5);
  ctx.restore();
  // wielki kłębek toczy się w prawo
  weMotek(0, 2, 15, N, 0.8 * t);
  ctx.translate(0, bu);
  // tułów leży na kłębku
  const tul = (c, d) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(-18, -7 + d);
    ctx.bezierCurveTo(-20, -20, -10, -25, 2, -23);
    ctx.bezierCurveTo(12, -21, 15, -12, 13, -5 + d);
    ctx.bezierCurveTo(8, -8.6 + d, -8, -12 + d, -13, -3 + d);
    ctx.quadraticCurveTo(-17, -2.4 + d, -18, -7 + d);
    ctx.fill();
  };
  tul(K.d, 1.4);
  tul(K.s, 0);
  // prążki na grzbiecie
  for (const [x, y, a] of [[-14, -18, -0.75], [-8.6, -21.4, -0.4], [-3, -22.4, -0.15]]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    skyEl(K.p, 0, 2.4, 1.3, 3);
    ctx.restore();
  }
  // łapka: zwisa z kłębka; y – koniec, a – pochylenie
  const lapa = (x, y, a) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    skyEl(K.d, 0.3, -2, 4.2, 6.6);
    skyEl(K.s, 0, -2.8, 4.1, 6.4);
    skyEl(K.kd, 0.2, 2.2, 4.1, 3.5);
    skyEl(K.k, 0, 1.7, 4, 3.3);
    for (const m of [-1.2, 1.2]) lin(K.kd, 0.7, () => { ctx.moveTo(m, 2.6); ctx.lineTo(m, 4.4); });
    ctx.restore();
  };
  lapa(-13, -1, 0.35);
  lapa(3, -0.6, 0.12);
  if (!go) lapa(15, -1.6, -0.35);
  // przed rzutem: podniesiona łapka z małym kłębkiem
  if (go) {
    const x = 28, y = -17 - 9 * go;
    ctx.fillStyle = `rgba(255,250,220,${0.75 * go})`;
    circ(x + 1, y - 5, 9.6 + (CALM ? 0 : 0.6 * Math.sin(12 * T)));
    lin(K.d, 7.6, () => { ctx.moveTo(9, -7); ctx.quadraticCurveTo(29, -6, x, y + 5); });
    lin(K.s, 6.8, () => { ctx.moveTo(9, -7.8); ctx.quadraticCurveTo(28.6, -6.6, x - 0.3, y + 4.6); });
    weMotek(x + 1, y - 5, 6.2, N, 0.6);
    skyEl(K.kd, x, y + 2, 4.2, 3.2);
    skyEl(K.k, x - 0.2, y + 1.5, 4, 3);
  }
  // ---- głowa ----
  ctx.save();
  ctx.translate(9, -20);
  ctx.rotate(0.04 * sw);
  for (const m of [-1, 1]) {
    ctx.save();
    ctx.translate(m * 8, -6);
    ctx.scale(m, 1);
    ctx.rotate(0.2 + 0.1 * go);
    const ucho = (c, k, y) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.moveTo(-5.4 * k, y + 3 * k);
      ctx.quadraticCurveTo(-3 * k, y - 6 * k, -0.6 * k, y - 8.6 * k);
      ctx.quadraticCurveTo(0.8 * k, y - 9.8 * k, 2 * k, y - 8.4 * k);
      ctx.quadraticCurveTo(5 * k, y - 3 * k, 5 * k, y + 4 * k);
      ctx.fill();
    };
    ucho(K.s, 1, 0);
    ucho(K.r, 0.56, -0.8);
    ctx.restore();
  }
  // okrągła buzia
  skyEl(K.d, 0, 1.2, 14, 11.2);
  skyEl(K.s, 0, 0, 14, 11.2);
  // trzy prążki na czole
  for (const [x, l] of [[-3.4, 1.9], [0, 2.7], [3.4, 1.9]]) skyEl(K.p, x, -8.6 + 0.4 * l, 1.05, l);
  // jasny pyszczek
  skyEl(K.k, -1.4, 5, 5, 4);
  skyEl(K.k, 3.8, 5, 5, 4);
  skyEl(K.k, 1.2, 2.6, 3, 3);
  // duże oczy, rumieńce
  for (const x of [-5.4, 7.6]) {
    skyEl(K.d, x, 0.1, 4.1, 4.5);
    skyEl(K.o, x, 0.1, 3.6, 4);
    skyEl("#1E1230", x + 0.3, 0.3, 2 + 0.8 * go, 3.2 + 0.3 * go);
    ctx.fillStyle = "#fff";
    circ(x + 1.1, -1.2, 1.1);
    circ(x - 0.7, 1.7, 0.5);
  }
  skyEl(K.r, -9.4, 4.2, 2.3, 1.4);
  skyEl(K.r, 11, 4.2, 1.9, 1.4);
  // nosek, uśmiech, wąsy
  skyEl("#E5727F", 1.2, 2.5, 1.5, 1);
  lin("#A85A5A", 0.9, () => { ctx.moveTo(-1.6, 4.4); ctx.quadraticCurveTo(0, 6.4, 1.2, 4.2); ctx.quadraticCurveTo(2.4, 6.4, 4, 4.4); });
  for (const m of [-1, 1]) for (const q of [0, 1]) lin("#FFFFFF", 0.7, () => { ctx.moveTo(m * 11.6 + 0.4, 5.6 + 1.8 * q); ctx.lineTo(m * 16.4 + 0.4, 5 + 2.8 * q); });
  ctx.restore();
  ctx.restore();
};
