// 43_kolekcje_fotobudka.js — kolekcje czapek (zestawy z jednorazową nagrodą w serze, widok w Albumie)
// i fotobudka (#photoP: zdjęcie myszki w czapce i futerku na tle biomu, zapis/udostępnienie obrazka).
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).

// ---------- Kolekcje czapek ----------
// Zestaw jest pełny, gdy każda czapka była kiedyś odkryta (HS.disc), także oddana wiewiórce.
const HSETS = [
  { id: "laka", i: "🌼", n: "Łąka", h: ["wianek", "stokrotka", "bratek", "mak", "niezap", "koniczyna", "listek"], r: 15 },
  { id: "kok", i: "🎀", n: "Kokardki", h: ["kokardka", "k_mieta", "k_zolta", "k_nieb", "k_fiolet"], r: 10 },
  { id: "dasz", i: "🧢", n: "Daszki", h: ["d_czerw", "d_nieb", "d_ziel", "d_zolty", "d_lawenda"], r: 10 },
  { id: "cieple", i: "🧶", n: "Ciepłe czapki", h: ["cz_mieta", "cz_roz", "cz_sliw", "cz_slon", "cz_morze", "cz_kakao"], r: 10 },
  { id: "opaski", i: "🌈", n: "Opaski", h: ["op_tecza", "op_roz", "op_mieta"], r: 6 },
  { id: "owoce", i: "🍓", n: "Owocowy targ", h: ["truskawka", "wisienki", "cytryna", "dynia", "zoladz"], r: 12 },
  { id: "piraci", i: "🏴‍☠️", n: "Piraci", h: ["piracki", "opaska", "bandana", "marynarz"], r: 15 },
  { id: "swieta", i: "🎉", n: "Święta i zabawa", h: ["urodziny", "mikolaj", "serce", "kucharz", "slomkowy"], r: 12 },
  { id: "magia", i: "✨", n: "Magia", h: ["czarodziej", "cylinder", "gwiazda", "aureola", "chmurka"], r: 20 },
  { id: "krol", i: "👑", n: "Dwór", h: ["korona", "helm", "poroze", "beret_mal", "beret_lil"], r: 20 },
  { id: "morze", i: "🐚", n: "Głębiny", h: ["rozgwiazda", "muszla", "meduzka", "nurek", "perla"], r: 25 },
  { id: "grzyb", i: "🍄", n: "Grzybnia", h: ["muchomor", "gl_kapelusik", "gl_huba", "gl_korona"], r: 25 },
].map((s) => ((s.h = s.h.filter((h) => HD[h])), s));
let SETDONE = {};
try {
  SETDONE = JSON.parse(localStorage.getItem("fasolka_sets") || "{}") || {};
} catch (t) {}
function setHave(s) {
  return s.h.filter((h) => HS.disc[h]).length;
}
// sprawdza pełne zestawy i wypłaca nagrody (wołane po zdobyciu czapki i przy otwarciu Albumu)
function setsCheck() {
  let d = 0;
  for (const s of HSETS)
    if (!SETDONE[s.id] && s.h.length && setHave(s) === s.h.length) {
      SETDONE[s.id] = 1;
      addCheese(s.r);
      setTimeout(() => (qToast(`${s.i} Pełna kolekcja: ${s.n}!`, `+${s.r} sera do plecaka`), uiSfx("set")), 400 + 2800 * d++);
    }
  if (d)
    try {
      localStorage.setItem("fasolka_sets", JSON.stringify(SETDONE));
    } catch (t) {}
}
// pasek kolekcji w Albumie (pod licznikiem odkrytych)
function setsBar() {
  let b = $("albSets");
  b || ((b = document.createElement("div")), (b.id = "albSets"), $("albCount").after(b));
  b.innerHTML = HSETS.map(
    (s) =>
      `<button class="setc${SETDONE[s.id] ? " ok" : ""}${albSel === "set:" + s.id ? " sel" : ""}" data-s="${s.id}">${s.i}<b>${setHave(s)}/${s.h.length}</b></button>`,
  ).join("");
  b.querySelectorAll("button").forEach(
    (e) =>
      (e.onclick = () => {
        ((albSel = "set:" + e.dataset.s), renderAlbum());
      }),
  );
}
function setDetHtml(id) {
  const s = HSETS.find((t) => t.id === id);
  if (!s) return "";
  const l = s.h.map((h) => `<span class="sh${HS.disc[h] ? " ok" : ""}">${HS.disc[h] ? HD[h].n : "???"}</span>`).join("");
  return `<div><b>${s.i} Kolekcja: ${s.n}</b><div class="ds">${
    SETDONE[s.id] ? `✓ Kompletna – nagroda odebrana (+${s.r} sera)` : `Zbierz wszystkie ${s.h.length}, a dostaniesz +${s.r} sera`
  }</div><div class="shl">${l}</div></div>`;
}
setTimeout(() => {
  try {
    setsCheck();
  } catch (t) {}
}, 3000);

// ---------- Fotobudka ----------
// Zdjęcie 600×760 w stylu polaroidu: tło biomu z referencji, Fasolka w futerku i czapce, podpis.
const PH_BG = [
  { img: "img/tlo_lawenda.webp", n: "Lawendowa wieża", top: "#B9A6EC", bot: "#F3E6FA" },
  { img: "img/tlo_wisnia.webp", n: "Wiśniowy ogród", top: "#F6B9D0", bot: "#FFF0E8" },
  { img: "img/tlo_podwodna.webp", n: "Podwodna twierdza", top: "#5FB7D6", bot: "#CDEFF5" },
  { img: "img/tlo_grzyby.webp", n: "Grzybna nieskończoność", top: "#7E6AC2", bot: "#F0D8F0" },
];
let PH = { bg: 0, pose: 0, imgs: [] };
function phImg(i) {
  if (!PH.imgs[i]) {
    const m = new Image();
    m.onload = () => $("photoP") && "flex" === $("photoP").style.display && phDraw();
    m.src = PH_BG[i].img;
    PH.imgs[i] = m;
  }
  return PH.imgs[i];
}
function phDraw() {
  const cv = $("phCv");
  if (!cv) return;
  const W = 600,
    H = 760,
    c = cv.getContext("2d"),
    B = PH_BG[PH.bg],
    px = 36, // ramka polaroidu
    pw = W - 2 * px,
    ph = 560;
  (c.setTransform(1, 0, 0, 1, 0, 0), (c.fillStyle = "#FFFDF7"), c.fillRect(0, 0, W, H));
  // zdjęcie: gradient + obrazek tła (przygaszony jak w grze) + miękkie światło
  (c.save(), c.beginPath(), c.rect(px, px, pw, ph), c.clip());
  const g = c.createLinearGradient(0, px, 0, px + ph);
  (g.addColorStop(0, B.top), g.addColorStop(1, B.bot), (c.fillStyle = g), c.fillRect(px, px, pw, ph));
  const im = phImg(PH.bg);
  if (im.complete && im.naturalWidth) {
    const s = Math.max(pw / im.naturalWidth, ph / im.naturalHeight);
    ((c.globalAlpha = 0.55),
      c.drawImage(im, px + (pw - im.naturalWidth * s) / 2, px + (ph - im.naturalHeight * s) / 2, im.naturalWidth * s, im.naturalHeight * s),
      (c.globalAlpha = 1));
  }
  const lg = c.createRadialGradient(W / 2, px + 330, 20, W / 2, px + 330, 300);
  (lg.addColorStop(0, "rgba(255,250,235,.75)"), lg.addColorStop(1, "rgba(255,250,235,0)"), (c.fillStyle = lg), c.fillRect(px, px, pw, ph));
  // podest-wysepka pod myszką
  ((c.fillStyle = "rgba(60,40,90,.16)"), c.beginPath(), c.ellipse(W / 2, px + 478, 135, 20, 0, 0, 6.283), c.fill());
  withCtx(c, () => {
    const sc = 5.4,
      bob = [0, -6, 4][PH.pose] || 0;
    (c.save(), c.translate(W / 2, px + 478 + bob), PH.pose === 2 && c.scale(-1, 1), drawMouseSkin(0, 0, sc, SKIN, wearing), c.restore());
  });
  c.restore();
  // podpis
  ((c.fillStyle = "#5B4A8E"),
    (c.font = "800 34px -apple-system,Roboto,Arial,sans-serif"),
    (c.textAlign = "center"),
    (c.textBaseline = "middle"),
    c.fillText("Fasolka" + (wearing && HD[wearing] ? " · " + HD[wearing].n : ""), W / 2, px + ph + 62));
  const d = new Date();
  ((c.fillStyle = "#9A90B8"),
    (c.font = "600 22px -apple-system,Roboto,Arial,sans-serif"),
    c.fillText(`${B.n} · ${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`, W / 2, px + ph + 108),
    (c.textAlign = "left"));
}
function openPhoto() {
  ((PH.bg = Math.min(3, Math.max(0, BI))), phDraw(), showPop("photoP"));
}
function phSave() {
  const cv = $("phCv");
  uiSfx("shutter");
  cv.toBlob((b) => {
    if (!b) return;
    const f = "fasolka.png";
    try {
      const file = new File([b], f, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] }))
        return void navigator.share({ files: [file], title: "Fasolka" }).catch(() => {});
    } catch (t) {}
    const a = document.createElement("a");
    ((a.href = URL.createObjectURL(b)), (a.download = f), document.body.appendChild(a), a.click(), a.remove());
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }, "image/png");
}
$("bPhoto") && ($("bPhoto").onclick = () => (sfx("crystal"), openPhoto()));
$("phBg").onclick = () => ((PH.bg = (PH.bg + 1) % PH_BG.length), phDraw());
$("phPose").onclick = () => ((PH.pose = (PH.pose + 1) % 3), phDraw());
$("phSave").onclick = () => phSave();
$("phClose").onclick = () => hidePop("photoP");
