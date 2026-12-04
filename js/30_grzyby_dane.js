// 30_grzyby_dane.js — Grzybna nieskończoność (BI=3): stałe, strefy trudności, pory dnia nieba (GL_SKY), zapis rekordu
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Tryb bez końca (jak Icy Tower): kamera sama jedzie w górę, od dołu goni mgła zarodników.
// Wynik = piętro (numer rzędu platformy). Ulepszenia z wiewiórki tu nie działają („na czysto”).

// siła grzybów-trampolin: słaby (błękitny), średni (różowy), mocny (złoty)
const GL_TRV = [-720, -880, -1060];
const GL_HEARTS = 3;

// Strefy (od którego piętra) – kolejne mechaniki z dokumentu biomu
const GL_ZONES = [
  { f: 0, n: "Polana trampolin", ico: "🍄" },
  { f: 40, n: "Trujące grzyby", ico: "☠️" },
  { f: 100, n: "Huśtawki i pnącza", ico: "🪢" },
  { f: 170, n: "Chmury i świetliki", ico: "☁️" },
  { f: 250, n: "Serce grzybni", ico: "💜" },
];
function glZone(n) {
  let z = 0;
  for (let i = 0; i < GL_ZONES.length; i++) n >= GL_ZONES[i].f && (z = i);
  return z;
}

// Pory dnia: co GL_SKYF pięter kolejna pora (przejście przez ostatnie 20% każdego odcinka).
// Po dniu przychodzi zmierzch, a potem znów noc – pory kręcą się w kółko, więc wysoko też jest co oglądać.
const GL_SKYF = 50;
// top/bot – niebo, far/mid/near – warstwy tła, glow – siła świecenia grzybów, star/moon/sun/fly – widoczność
const GL_SKY = [
  { n: "Noc", top: "#15123F", bot: "#352A86", far: "#2A2670", mid: "#3A3391", near: "#2B2366", hill: "#4337A0", fog: "#6C5CCB", glow: 1, star: 1, moon: 1, sun: 0, fly: 1 },
  { n: "Głęboka noc", top: "#1C1550", bot: "#4A3299", far: "#352B80", mid: "#47399F", near: "#332570", hill: "#5140AE", fog: "#8064D2", glow: 1, star: 0.9, moon: 0.85, sun: 0, fly: 1 },
  { n: "Przedświt", top: "#2A2668", bot: "#8C5DB6", far: "#4B3C93", mid: "#5D48A6", near: "#3F2F7E", hill: "#6A52B4", fog: "#A57AD0", glow: 0.8, star: 0.55, moon: 0.55, sun: 0.15, fly: 0.75 },
  { n: "Świt", top: "#5458AE", bot: "#F2A6BF", far: "#7660AE", mid: "#8A6DBE", near: "#5A4592", hill: "#9877C6", fog: "#E8A9CF", glow: 0.55, star: 0.2, moon: 0.25, sun: 0.6, fly: 0.45 },
  { n: "Poranek", top: "#82B9EE", bot: "#FFD9BE", far: "#A69ED8", mid: "#B6A6DE", near: "#7E69B4", hill: "#C2B0E4", fog: "#F6D2E2", glow: 0.3, star: 0, moon: 0, sun: 1, fly: 0.2 },
  { n: "Dzień", top: "#6FB8F2", bot: "#DDF2FF", far: "#A9B9E6", mid: "#BBC2EA", near: "#8577BE", hill: "#C9D0F0", fog: "#F2E8F6", glow: 0.15, star: 0, moon: 0, sun: 1, fly: 0.1 },
  { n: "Zmierzch", top: "#3E3486", bot: "#F0A3B4", far: "#6A4F9E", mid: "#7C5DAE", near: "#4E3A86", hill: "#8A68B8", fog: "#E49AC0", glow: 0.6, star: 0.3, moon: 0.3, sun: 0.45, fly: 0.6 },
];
// ikonka pory dnia (i – indeks w GL_SKY)
function glSkyIco(i) {
  return i < 3 ? "🌙" : i < 4 ? "🌅" : i < 6 ? "☀️" : "🌇";
}
function glHex(c) {
  return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
}
function glMixC(a, b, u) {
  const x = glHex(a),
    y = glHex(b);
  return "rgb(" + x.map((v, i) => Math.round(v + (y[i] - v) * u)).join(",") + ")";
}
// paleta nieba dla (ułamkowego) piętra f
function glSky(f) {
  const s = Math.max(0, f) / GL_SKYF,
    L = GL_SKY.length,
    i = Math.floor(s) % L,
    u0 = s - Math.floor(s),
    u = Math.max(0, Math.min(1, (u0 - 0.8) / 0.2)),
    k = u * u * (3 - 2 * u),
    A = GL_SKY[i],
    B = GL_SKY[(i + 1) % L],
    o = { n: k > 0.5 ? B.n : A.n, st: i + k };
  for (const key in A)
    "n" !== key && (o[key] = "number" == typeof A[key] ? A[key] + (B[key] - A[key]) * k : glMixC(A[key], B[key], k));
  return o;
}

// zapis: rekord pięter, najlepsze combo
const GLS = { best: 0, combo: 0, runs: 0 };
try {
  const t = JSON.parse(localStorage.getItem("fasolka_gl") || "{}");
  Object.assign(GLS, t);
} catch (t) {}
function glSave() {
  try {
    localStorage.setItem("fasolka_gl", JSON.stringify(GLS));
  } catch (t) {}
}
