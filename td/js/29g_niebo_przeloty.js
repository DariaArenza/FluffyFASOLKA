// 29g_niebo_przeloty.js — Little Bean Defense, mapy 3/4: od czasu do czasu coś przelatuje – cień chmury, klucz ptaków, chmurka przy brzegu.
// Zasady (24.12.2026): najwyżej jeden przelot naraz, co 20–40 s, blade barwy, bez dźwięku; nie podczas bossa i nie przy „Mniej ruchu” (CALM).
// Ptaki to jasne sylwetki widziane z góry, żeby nikt nie wziął ich za Latawca; chmurka płynie poza drogą, przy górnym lub dolnym brzegu.
// Pole mapy przeloty – lista rodzajów (domyślnie PRZ_ZWYKLE); na mapie 3 (24f) zamiast chmurki jest „owieczka”.
// Stan w TD.prz: w – ile sekund do następnego, k – co leci, t – od ilu sekund, z – gaśnięcie, gdy nadlatuje boss.
const PRZ_ZWYKLE = ["ptaki", "cien", "chmurka"];
const PRZ_CZAS = { ptaki: 17, cien: 26, chmurka: 44, owieczka: 44 }; // czas przelotu w sekundach
const przOdstep = () => 20 + 20 * Math.random();

const przBoss = () => !!TD.bossIn || TD.enemies.some((e) => TD_EN[e.t].boss);
// woła updateTD (25b) – otwarte okienka zatrzymują przeloty razem z grą
function przUpd(dt) {
  if (!skyIsTop()) return;
  const p = TD.prz || (TD.prz = { w: 8 + 8 * Math.random(), i: Math.floor(3 * Math.random()), k: null });
  if (CALM) return void (p.k = null);
  const boss = przBoss();
  if (p.k) {
    p.t += dt;
    p.z = Math.max(0, Math.min(1, p.z + (boss ? -dt : dt)));
    if (p.t >= PRZ_CZAS[p.k] || (boss && !p.z)) ((p.k = null), (p.w = przOdstep()));
    return;
  }
  if (boss || (p.w -= dt) > 0) return;
  const L = TD.L.przeloty || PRZ_ZWYKLE;
  p.k = L[p.i++ % L.length];
  p.t = 0;
  p.z = 1;
  p.m = Math.random() < 0.5 ? -1 : 1; // kierunek lotu
  p.g = Math.random() < 0.5; // chmurka: przy górnym czy dolnym brzegu
  p.n = 3 + Math.floor(3 * Math.random()); // liczba ptaków
  p.y = 90 + 160 * Math.random();
}
// miejsce ptaka nr j w kluczu
function przPtak(p, j) {
  const u = p.t / PRZ_CZAS.ptaki,
    r = Math.ceil(j / 2),
    s = j % 2 ? -1 : 1;
  return [480 - p.m * (640 - 1280 * u) - p.m * r * 31, p.y + 210 * u + s * r * 20 + 4 * Math.sin(1.3 * p.t + j * 1.7)];
}
// sylwetka ptaka z góry, lecącego w prawo; f – wychylenie skrzydeł
function przSylwetka(f) {
  ctx.beginPath();
  ctx.moveTo(10, 0);
  ctx.quadraticCurveTo(6, -2.6, 2.5, -2.4);
  ctx.quadraticCurveTo(1, -9 * f, -6, -14 * f);
  ctx.quadraticCurveTo(-4, -7 * f, -4, -1.9);
  ctx.lineTo(-12, -3.4);
  ctx.lineTo(-9.5, 0);
  ctx.lineTo(-12, 3.4);
  ctx.lineTo(-4, 1.9);
  ctx.quadraticCurveTo(-4, 7 * f, -6, 14 * f);
  ctx.quadraticCurveTo(1, 9 * f, 2.5, 2.4);
  ctx.quadraticCurveTo(6, 2.6, 10, 0);
  ctx.fill();
}
// kilka machnięć, potem szybowanie
const przSkrzydla = (t, j) => 0.86 + 0.26 * Math.sin(9 * t + j * 1.3) * Math.max(0, Math.sin(0.9 * t + j * 0.5));
const przKat = (p) => Math.atan2(210, 1280 * p.m);

// na ziemi, pod wieżami i stworami (woła tdDynamic, 26c)
function przZiemia() {
  const p = TD.prz;
  if (!p || !p.k || CALM || !skyIsTop()) return;
  ctx.save();
  if (p.k === "cien") {
    const u = p.t / PRZ_CZAS.cien,
      x = 480 - p.m * (760 - 1520 * u),
      y = 230 + 70 * Math.sin(p.y) + 60 * u;
    ctx.globalAlpha = p.z;
    // miękkie plamy zlewają się w jeden cień chmury
    for (const [a, b, r] of [
      [-105, 14, 95],
      [-20, -22, 135],
      [85, 6, 110],
      [20, 40, 110],
    ]) {
      ctx.save();
      ctx.translate(x + a, y + b);
      ctx.scale(1, 0.62);
      const g = ctx.createRadialGradient(0, 0, r * 0.25, 0, 0, r);
      g.addColorStop(0, "rgba(62,52,140,.1)");
      g.addColorStop(0.65, "rgba(62,52,140,.06)");
      g.addColorStop(1, "rgba(62,52,140,0)");
      ctx.fillStyle = g;
      circ(0, 0, r);
      ctx.restore();
    }
  } else if (p.k === "ptaki") {
    ctx.globalAlpha = 0.6 * p.z;
    ctx.fillStyle = TS.sh;
    for (let j = 0; j < p.n; j++) {
      const [x, y] = przPtak(p, j);
      ctx.save();
      ctx.translate(x + 34, y + 62);
      ctx.rotate(przKat(p));
      ctx.scale(1.05, 0.9);
      przSylwetka(przSkrzydla(p.t, j));
      ctx.restore();
    }
  }
  ctx.restore();
}
// chmurka; owca – obłok, który przypomina śpiącą owieczkę (cały w barwach chmury, żeby różnił się od Chmuraka)
const PRZ_KLEBY = [
  [-34, 4, 15],
  [-16, -8, 20],
  [8, -12, 22],
  [30, -2, 17],
  [46, 7, 11],
  [0, 7, 20],
  [-46, 9, 9],
];
function przChmurka(owca) {
  for (const [c, dy, k, o] of [
    ["#C9C4EE", 3, 1, 0],
    ["#EFEDFC", 0, 0.96, 0],
    ["#FFFFFF", -3, 0.68, 0.16],
  ]) {
    ctx.fillStyle = c;
    for (const [x, y, r] of PRZ_KLEBY) circ(x - o * r, y + dy - o * r, r * k);
    if (owca) {
      circ(-50 - o * 13, -7 + dy, 13 * k);
      ell(-66 - o * 5, -11 + dy, 7 * k, 3.4 * k, 0.5);
      ell(-37 - o * 5, -15 + dy, 7 * k, 3.4 * k, -0.5);
      for (const x of [-26, -8, 14, 30]) ell(x, 21 + dy, 4.4 * k, 7 * k);
    }
  }
  if (!owca) return;
  ctx.strokeStyle = "#A9A2DC";
  ctx.lineWidth = 1.5;
  ctx.lineCap = "round";
  for (const x of [-57, -47]) {
    ctx.beginPath();
    ctx.arc(x, -7, 2.8, 0.3, 2.84);
    ctx.stroke();
  }
}
// wysoko, nad wszystkim (woła tdDynamic, 26c)
function przGora() {
  const p = TD.prz;
  if (!p || !p.k || CALM || !skyIsTop()) return;
  ctx.save();
  if (p.k === "ptaki") {
    ctx.globalAlpha = 0.92 * p.z;
    for (let j = 0; j < p.n; j++) {
      const [x, y] = przPtak(p, j),
        f = przSkrzydla(p.t, j);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(przKat(p));
      ctx.scale(1.25, 1.25);
      ctx.fillStyle = "#8E88CC";
      ctx.save();
      ctx.translate(-0.6, 1.3);
      przSylwetka(f);
      ctx.restore();
      ctx.fillStyle = "#FFFFFF";
      przSylwetka(f);
      ctx.restore();
    }
  } else if (p.k !== "cien") {
    const u = p.t / PRZ_CZAS[p.k];
    ctx.globalAlpha = 0.86 * p.z;
    ctx.translate(480 - p.m * (590 - 1180 * u), (p.g ? 20 : 540) + 3 * Math.sin(0.7 * p.t));
    ctx.scale(p.k === "owieczka" && p.m > 0 ? -0.8 : 0.8, 0.8); // owieczka patrzy tam, dokąd płynie
    przChmurka(p.k === "owieczka");
  }
  ctx.restore();
}
