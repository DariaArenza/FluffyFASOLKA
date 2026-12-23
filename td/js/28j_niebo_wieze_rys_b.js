// 28j_niebo_wieze_rys_b.js — Little Bean Defense, Podniebne Królestwo: rysunki wież cz. 2 – Altana i Podmuch, powiększenie SKY_TW_K i mapa SKY_TW (klucz wieży → rysunek). Część 1 (pomocnicze, Kryształowa, Gromu, Wiatraczek) – 28h_niebo_wieze_rys.js.
// Ładuje się zaraz po 28h.
// ---------- Altana ----------
// Palety Altany (6 wariantów do wyboru): s* – kolumny i płyty, b* – opaski, d* – kopuła
const SKY_ALT_P = {
  mieta: { sL: "#B4EBD3", s: "#7FD3B2", sD: "#5BB896", sDD: "#46997C", b: "#F4C74F", bD: "#D9A531", dL: "#FFC2B5", d: "#FF8F7A", dD: "#E56A5A", dDD: "#C9524A" },
  miod: { sL: "#FBE3A0", s: "#F2C766", sD: "#DBA646", sDD: "#BF8A34", b: "#FFFFFF", bD: "#E9DCCB", dL: "#B4EBD3", d: "#7FD3B2", dD: "#5BB896", dDD: "#46997C" },
  koral: { sL: "#FFC6B8", s: "#FF9E8A", sD: "#E57C6B", sDD: "#C66255", b: "#F4C74F", bD: "#D9A531", dL: "#FFFFFF", d: "#FFF4E6", dD: "#EEDCC8", dDD: "#D9C2AA" },
  szmaragd: { sL: "#7FD9A8", s: "#3FB37A", sD: "#2A945F", sDD: "#1F774B", b: "#F4C74F", bD: "#D9A531", dL: "#FFF3C4", d: "#F4C74F", dD: "#D9A531", dDD: "#B88A22" },
  morela: { sL: "#FFD2A1", s: "#FFAE5C", sD: "#EB8F3C", sDD: "#C9722A", b: "#FFFFFF", bD: "#F2E4D4", dL: "#E2F6FF", d: "#8FD0F5", dD: "#5FAEE6", dDD: "#3E8FCC" },
  kobalt: { sL: "#8DB8F5", s: "#4F8FE0", sD: "#3A74C4", sDD: "#2C5CA3", b: "#F4C74F", bD: "#D9A531", dL: "#FFE0D0", d: "#FFB89A", dD: "#F2967A", dDD: "#D9785F" },
};
let SKY_ALT_PAL = "morela";
// Wymiary wg poziomu: wysokość kolumn, promień kopuły
const SKY_ALT_CH = [10, 13, 15, 16],
  SKY_ALT_R = [8, 9, 10, 10.5];
// Latarenka na słupku przy płycie (x, y – podstawa, s – skala, gl – świecenie 0…1)
function skyAltLamp(x, y, s, gl) {
  const P = SKY_TWC,
    hy = y - 8 * s;
  ctx.fillStyle = P.sDD;
  ctx.fillRect(x - 0.5 * s, hy, 1.1 * s, 8 * s);
  if (gl > 0) {
    ctx.fillStyle = `rgba(255,226,120,${0.35 * gl})`;
    circ(x, hy - 2 * s, 4.2 * s);
  }
  ctx.fillStyle = "#D9A531";
  rr(x - 2 * s, hy - 4.2 * s, 4 * s, 4.4 * s, 0.8 * s);
  ctx.fill();
  ctx.fillStyle = gl > 0 ? "#FFF3B0" : "#FFE48A";
  ctx.fillRect(x - 1.2 * s, hy - 3.4 * s, 2.4 * s, 2.8 * s);
  ctx.fillStyle = "#F4C74F";
  ctx.beginPath();
  ctx.moveTo(x - 2.6 * s, hy - 4 * s);
  ctx.lineTo(x, hy - 6.2 * s);
  ctx.lineTo(x + 2.6 * s, hy - 4 * s);
  ctx.closePath();
  ctx.fill();
}
// Złoty dzwonek (x, y – zaczep, s – wielkość, a – wychylenie)
function skyAltBell(x, y, s, a) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.fillStyle = "#D9A531";
  ctx.fillRect(-0.4, 0, 0.8, 2);
  ctx.beginPath();
  ctx.moveTo(-0.9 * s, 2);
  ctx.quadraticCurveTo(-1.2 * s, 2 + 2.6 * s, -1.8 * s, 2 + 3.4 * s);
  ctx.lineTo(1.8 * s, 2 + 3.4 * s);
  ctx.quadraticCurveTo(1.2 * s, 2 + 2.6 * s, 0.9 * s, 2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#F4C74F";
  ctx.beginPath();
  ctx.moveTo(-0.9 * s, 2);
  ctx.quadraticCurveTo(-1.2 * s, 2 + 2.6 * s, -1.8 * s, 2 + 3.4 * s);
  ctx.lineTo(0.2 * s, 2 + 3.4 * s);
  ctx.quadraticCurveTo(0, 2 + 2 * s, 0, 2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#B88A22";
  circ(0, 2 + 3.6 * s, 0.6 * s);
  ctx.restore();
}
// Złota gwiazdka (mistrz)
function skyAltStar(x, y, r, a) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.fillStyle = "#F4C74F";
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rr2 = i % 2 ? 0.38 * r : r,
      b = (i * Math.PI) / 4;
    ctx.lineTo(rr2 * Math.cos(b), rr2 * Math.sin(b));
  }
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#FFF6CF";
  circ(0, 0, 0.3 * r);
  ctx.restore();
}
// Altana: płyta, schodek, cztery kolumny (dwie przednie, dwie tylne w cieniu), fryz, kopuła z kulą; w środku złoty dzwonek.
// W czasie fali dzwonek się kołysze, a od podstawy co chwilę rozchodzi się złoty krąg (przy CALM – nic się nie rusza).
// Poziomy: 1 – niska, gładka kopuła; 2 – wyższa, złota opaska na fryzie, dwie latarenki przy płycie, żebra kopuły;
// 3 – jeszcze wyższa, żebra złote, latarenka na szczycie kopuły, większy dzwonek, trzecia latarenka z tyłu; 4 (mistrz) – złota obręcz i trzy krążące gwiazdki.
function skyTwAlt(x0, y0, lv, anim, charge) {
  const old = SKY_TWC;
  SKY_TWC = SKY_ALT_P[SKY_ALT_PAL];
  ctx.save();
  ctx.translate(x0, y0);
  ctx.scale(SKY_TW_K, SKY_TW_K);
  skyTwAltIn(0, 0, lv, x0 * 3 + y0);
  ctx.restore();
  SKY_TWC = old;
}
function skyTwAltIn(x, y, lv, seed) {
  const P = SKY_TWC,
    wave = !CALM && typeof TD !== "undefined" && TD.mode === "wave",
    t = CALM ? 0 : T,
    ch = SKY_ALT_CH[lv],
    R = SKY_ALT_R[lv],
    fl = y - 5, // podłoga
    fy = fl - ch, // spód fryzu
    ftop = fy - 3.5, // wierzch fryzu
    cx = 6.3, // przednie kolumny
    gl = wave ? 0.6 + 0.4 * Math.sin(3 * t + seed) : 0;
  // złoty krąg od podstawy (w czasie fali)
  if (wave) {
    const p = (0.6 * t + (seed % 1)) % 1;
    ctx.strokeStyle = `rgba(244,199,79,${0.55 * (1 - p)})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(x, y - 1, 11 + 14 * p, (11 + 14 * p) * 0.4, 0, 0, 6.283);
    ctx.stroke();
  }
  skyTwSlab(x, y + 1, 11, 4, 1.8);
  if (lv >= 2) skyAltLamp(x + 5, y - 3, 0.8, gl); // trzecia latarenka za altaną
  skyTwSlab(x, y - 3, 9, 2, 1.1); // schodek
  // wnętrze w cieniu
  ctx.fillStyle = P.sDD;
  ctx.fillRect(x - cx, fy, 2 * cx, ch);
  ctx.fillStyle = "rgba(0,0,0,.12)";
  ctx.fillRect(x - cx, fy, 2 * cx, 2.5);
  // tylne kolumny
  ctx.fillStyle = P.sD;
  for (const d of [-2.8, 2.8]) ctx.fillRect(x + d - 1, fy, 2, ch);
  // dzwonek
  const sw = wave ? 0.35 * Math.sin(4 * t + seed) : 0;
  skyAltBell(x, fy, lv >= 2 ? 1.35 : 1.1, sw);
  // przednie kolumny z głowicą i bazą
  for (const d of [-cx, cx]) {
    ctx.fillStyle = P.s;
    ctx.fillRect(x + d - 1.6, fy, 3.2, ch);
    ctx.fillStyle = P.sL;
    ctx.fillRect(x + d - 1.6, fy, 1.1, ch);
    ctx.fillStyle = P.sD;
    ctx.fillRect(x + d + 0.8, fy, 0.8, ch);
    ctx.fillStyle = P.sDD;
    ctx.fillRect(x + d - 2.2, fl - 1.6, 4.4, 1.6);
    ctx.fillRect(x + d - 2.2, fy, 4.4, 1.4);
  }
  // fryz
  ctx.fillStyle = P.sD;
  rr(x - 9, ftop, 18, 3.5, 1);
  ctx.fill();
  ctx.fillStyle = P.sL;
  rr(x - 9, ftop, 18, 1.4, 0.7);
  ctx.fill();
  ctx.fillStyle = P.sDD;
  for (let xx = -7.5; xx < 7.5; xx += 3) ctx.fillRect(x + xx, ftop + 2.2, 1.4, 1);
  if (lv >= 1) {
    ctx.fillStyle = P.b;
    ctx.fillRect(x - 9, ftop + 1.4, 18, 0.9);
    ctx.fillStyle = P.bD;
    ctx.fillRect(x + 3, ftop + 1.4, 6, 0.9);
  }
  // przednie latarenki przy płycie
  if (lv >= 1) {
    const k = lv >= 2 ? 1.05 : 0.8;
    skyAltLamp(x - 10, y - 0.5, k, gl);
    skyAltLamp(x + 10, y - 0.5, k * 0.9, gl);
  }
  // mistrz: tylna połowa obręczy i gwiazdki
  const ringR = R + 5,
    ringY = ftop - 0.4 * R,
    stars = (front) => {
      for (let i = 0; i < 3; i++) {
        const b = 1.4 * t + 0.5 + (i * 6.283) / 3;
        if (Math.sin(b) >= 0 === front) skyAltStar(x + ringR * Math.cos(b), ringY + ringR * 0.32 * Math.sin(b), 2.4, 2 * t + i);
      }
    };
  if (lv >= 3) {
    ctx.strokeStyle = "#F4C74F";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, ringY, ringR, ringR * 0.32, 0, Math.PI, 0);
    ctx.stroke();
    stars(false);
  }
  // kopuła
  const Ry = 0.85 * R,
    dome = () => {
      ctx.beginPath();
      ctx.ellipse(x, ftop, R, Ry, 0, Math.PI, 0);
      ctx.closePath();
    };
  ctx.fillStyle = P.d;
  dome();
  ctx.fill();
  ctx.save();
  dome();
  ctx.clip();
  ctx.fillStyle = P.dD;
  ctx.beginPath();
  ctx.ellipse(x + 0.45 * R, ftop, 0.75 * R, Ry + 1, 0, 0, 6.283);
  ctx.fill();
  ctx.fillStyle = P.dL;
  ctx.beginPath();
  ctx.ellipse(x - 0.5 * R, ftop - 0.25 * Ry, 0.22 * R, 0.55 * Ry, 0.35, 0, 6.283);
  ctx.fill();
  if (lv >= 1) {
    // żebra
    ctx.strokeStyle = lv >= 2 ? "#F4C74F" : P.dDD;
    ctx.lineWidth = 0.9;
    for (const k of [-0.55, 0, 0.55]) {
      ctx.beginPath();
      ctx.ellipse(x, ftop, Math.abs(k) * R + 0.01, Ry, 0, k < 0 ? Math.PI : 1.5 * Math.PI, k < 0 ? 1.5 * Math.PI : 2 * Math.PI);
      ctx.stroke();
    }
  }
  ctx.restore();
  ctx.fillStyle = P.dDD;
  ctx.fillRect(x - R, ftop - 0.8, 2 * R, 0.8);
  // szczyt: latarenka (od 3. poziomu) i złota kula
  let ty = ftop - Ry;
  if (lv >= 2) {
    ctx.fillStyle = P.sD;
    ctx.fillRect(x - 2.4, ty - 4, 4.8, 4.4);
    ctx.fillStyle = P.sL;
    ctx.fillRect(x - 2.4, ty - 4, 1.4, 4.4);
    ctx.fillStyle = gl > 0 ? "#FFF3B0" : "#FFE48A";
    ctx.fillRect(x - 0.7, ty - 3.2, 1.6, 2.6);
    ctx.fillStyle = P.dD;
    ctx.beginPath();
    ctx.ellipse(x, ty - 4, 3, 2.2, 0, Math.PI, 0);
    ctx.fill();
    ty -= 6;
  }
  ctx.fillStyle = "#D9A531";
  ctx.fillRect(x - 0.4, ty - 2.5, 0.9, 2.5);
  ctx.fillStyle = "#D9A531";
  circ(x, ty - 3.2, 1.6);
  ctx.fillStyle = "#F4C74F";
  circ(x - 0.3, ty - 3.5, 1.2);
  ctx.fillStyle = "#FFF3C4";
  circ(x - 0.7, ty - 3.9, 0.45);
  if (lv >= 3) {
    ctx.strokeStyle = "#D9A531";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, ringY, ringR, ringR * 0.32, 0, 0, Math.PI);
    ctx.stroke();
    ctx.fillStyle = "#FFE9A8";
    circ(x - ringR * 0.55, ringY + ringR * 0.26, 1.1);
    stars(true);
  }
}
// ---------- Podmuch ----------
// Palety Podmuchu (4 warianty do wyboru): s* – filar i płyty, b* – opaski, d* – bęben na głowicy; tuba zawsze złota
const SKY_POD_P = {
  mieta: { sL: "#B4EBD3", s: "#7FD3B2", sD: "#5BB896", sDD: "#46997C", b: "#F4C74F", bD: "#D9A531", dL: "#FFFFFF", d: "#FFF4E6", dD: "#EEDCC8" },
  szmaragd: { sL: "#7FD9A8", s: "#3FB37A", sD: "#2A945F", sDD: "#1F774B", b: "#FFFFFF", bD: "#E2EDE6", dL: "#FFE0D0", d: "#FFB89A", dD: "#F2967A" },
  kobalt: { sL: "#8DB8F5", s: "#4F8FE0", sD: "#3A74C4", sDD: "#2C5CA3", b: "#F4C74F", bD: "#D9A531", dL: "#FFFFFF", d: "#E2F6FF", dD: "#B9DDF2" },
  fuksja: { sL: "#F59AD8", s: "#E45BBE", sD: "#C7409F", sDD: "#A33083", b: "#F4C74F", bD: "#D9A531", dL: "#FFFFFF", d: "#FFF4E6", dD: "#EEDCC8" },
};
let SKY_POD_PAL = "szmaragd";
// Wymiary wg poziomu: wysokość filara, długość tuby, pół wysokości wylotu tuby
const SKY_POD_PH = [9, 12, 15, 16],
  SKY_POD_L = [11, 12, 14, 15],
  SKY_POD_B = [4, 4.5, 5.5, 6];
// Puszysty obłoczek (x, y – dół, s – skala)
function skyPodPuff(x, y, s) {
  ctx.fillStyle = "#DCE6FA";
  ell(x + 0.6 * s, y - 2 * s, 4.4 * s, 2.2 * s);
  ctx.fillStyle = "#FFFFFF";
  circ(x - 1.8 * s, y - 2.4 * s, 2 * s);
  circ(x + 0.6 * s, y - 3.4 * s, 2.5 * s);
  circ(x + 2.8 * s, y - 2.2 * s, 1.7 * s);
  ctx.fillStyle = "#DCE6FA";
  ctx.fillRect(x - 3.4 * s, y - 1.2 * s, 7.6 * s, 1.2 * s);
}
// Piórko niesione wiatrem (mistrz)
function skyPodFeather(x, y, a) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.fillStyle = "#FFFFFF";
  ell(0, 0, 3, 1.2);
  ctx.fillStyle = "#C9D8F5";
  ell(0.4, 0.45, 2.4, 0.55);
  ctx.fillStyle = "#D9A531";
  ctx.fillRect(-3.6, -0.25, 3.4, 0.5);
  ctx.restore();
}
// Złota tuba (róg wiatru) wychodząca w prawo z bębna: x, cy – środek bębna, L – długość, hb – pół wysokości wylotu
function skyPodHorn(x, cy, L, hb) {
  const x1 = x + 2,
    x2 = x + L,
    y2 = cy - 1.5;
  ctx.fillStyle = "#D9A531";
  ctx.beginPath();
  ctx.moveTo(x1, cy - 1.7);
  ctx.quadraticCurveTo(x + 0.6 * L, cy - 1.6, x2, y2 - hb);
  ctx.lineTo(x2, y2 + hb);
  ctx.quadraticCurveTo(x + 0.6 * L, cy + 1.6, x1, cy + 1.7);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#F4C74F";
  ctx.beginPath();
  ctx.moveTo(x1, cy - 1.7);
  ctx.quadraticCurveTo(x + 0.6 * L, cy - 1.6, x2, y2 - hb);
  ctx.lineTo(x2, y2 - 0.2 * hb);
  ctx.quadraticCurveTo(x + 0.6 * L, cy - 0.2, x1, cy + 0.2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#FFF3C4";
  ctx.fillRect(x + 0.35 * L, cy - 1.3, 0.3 * L, 0.6);
  // złote okucie i wylot (ciemne wnętrze)
  ctx.fillStyle = "#B88A22";
  ell(x2, y2, 1.9, hb + 0.6);
  ctx.fillStyle = "#6E5418";
  ell(x2 + 0.4, y2, 1.1, hb - 0.6);
}
// Podmuch: szmaragdowy filar (paleta SKY_POD_PAL), na głowicy jasny bęben ze złotą tubą zwróconą w stronę ostatniego celu.
// Ładowanie – bęben się nadyma; strzał – tuba odskakuje, z wylotu wylatuje obłoczek i białe łuki wiatru.
// Poziomy: 1 – niski filar, krótka tuba; 2 – wyższy, złota opaska, dwa obłoczki przy płycie; 3 – jeszcze wyższy,
// druga opaska, dłuższa tuba z szerszym wylotem, trzeci obłoczek z tyłu; 4 (mistrz) – złota obręcz i trzy krążące piórka.
function skyTwPod(x0, y0, lv, anim, charge, w) {
  const old = SKY_TWC;
  SKY_TWC = SKY_POD_P[SKY_POD_PAL];
  ctx.save();
  ctx.translate(x0, y0);
  ctx.scale(SKY_TW_K, SKY_TW_K);
  skyTwPodIn(0, 0, lv, anim, charge, w && w.aim != null ? w.aim : 0, x0 * 5 + y0);
  ctx.restore();
  SKY_TWC = old;
}
function skyTwPodIn(x, y, lv, anim, charge, aim, seed) {
  const P = SKY_TWC,
    t = CALM ? 0 : T,
    ph = SKY_POD_PH[lv],
    rb = 6.5,
    rt = 4.5,
    base = y - 3,
    top = base - ph - 3,
    dR = 5.4 * (1 + 0.1 * charge), // bęben nadyma się przy ładowaniu
    cy = top - 5,
    dir = Math.cos(aim) < 0 ? -1 : 1,
    tilt = Math.max(-0.35, Math.min(0.35, Math.sin(aim) * 0.5)),
    L = SKY_POD_L[lv] - 1.5 * anim, // odrzut tuby przy strzale
    hb = SKY_POD_B[lv],
    bob = (i) => (CALM ? 0 : 0.6 * Math.sin(1.5 * t + i * 2 + seed));
  skyTwSlab(x, y + 1, 10, 4, 1.8);
  if (lv >= 2) skyPodPuff(x + 4.5, y - 4 + bob(2), 0.75); // trzeci obłoczek za filarem
  skyTwPillar(x, base, rb, rt, ph);
  if (lv >= 1) skyTwBand(x, base - 2, rb - 0.4, 2);
  if (lv >= 2) skyTwBand(x, base - ph + 3, rt + 0.6, 1.6);
  skyTwSlab(x, base - ph + 0.5, 6.5, 3.5, 1.5);
  if (lv >= 1) {
    const k = lv >= 2 ? 1 : 0.8;
    skyPodPuff(x - 9, y + 0.5 + bob(0), k);
    skyPodPuff(x + 9.5, y + 0.5 + bob(1), k * 0.85);
  }
  // mistrz: tylna połowa obręczy i piórka
  const ringR = 14,
    ringY = cy + 2,
    feathers = (front) => {
      for (let i = 0; i < 3; i++) {
        const b = 1.4 * t + 0.5 + (i * 6.283) / 3;
        if (Math.sin(b) >= 0 === front) skyPodFeather(x + ringR * Math.cos(b), ringY + ringR * 0.32 * Math.sin(b), b + 1.6 + 0.4 * Math.sin(3 * t + i));
      }
    };
  if (lv >= 3) {
    ctx.strokeStyle = "#F4C74F";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, ringY, ringR, ringR * 0.32, 0, Math.PI, 0);
    ctx.stroke();
    feathers(false);
  }
  // złota podpórka bębna
  ctx.fillStyle = "#D9A531";
  ctx.fillRect(x - 2.2, top - 1, 4.4, 2);
  ctx.fillStyle = "#F4C74F";
  ctx.fillRect(x - 2.2, top - 1, 2, 2);
  // tuba i bęben (obrócone w stronę celu)
  ctx.save();
  ctx.translate(x, cy);
  ctx.scale(dir, 1);
  ctx.rotate(dir * tilt);
  skyPodHorn(0, 0, L, hb);
  // wiatr z wylotu po strzale
  if (anim > 0 && !CALM) {
    const p = 1 - anim,
      mx = L + 1.5;
    ctx.strokeStyle = `rgba(255,255,255,${0.9 * anim})`;
    ctx.lineWidth = 1.4;
    ctx.lineCap = "round";
    for (let i = 0; i < 3; i++) {
      const r = hb + 4 * p + 2 * i;
      ctx.beginPath();
      ctx.ellipse(mx + 2.5 * i + 4 * p - 3, -1.5, r * 0.45, r, 0, -1.1, 1.1);
      ctx.stroke();
    }
    ctx.lineCap = "butt";
    ctx.fillStyle = `rgba(255,255,255,${0.85 * anim})`;
    circ(mx + 1 + 5 * p, -1.5, 2 + 1.5 * p);
    circ(mx + 3 + 7 * p, -3.5, 1.4 + 1.2 * p);
  }
  ctx.restore();
  // bęben
  ctx.fillStyle = P.dD;
  circ(x, cy, dR);
  ctx.fillStyle = P.d;
  circ(x - 0.5, cy - 0.5, dR - 0.8);
  ctx.fillStyle = P.dL;
  ell(x - 1.6, cy - 1.7, 1.5, 1);
  // złota obręcz bębna i nit
  ctx.fillStyle = "#D9A531";
  ctx.fillRect(x - dR, cy + 0.6, 2 * dR, 1.1);
  ctx.fillStyle = "#F4C74F";
  ctx.fillRect(x - dR, cy + 0.6, dR, 1.1);
  ctx.fillStyle = "#F4C74F";
  circ(x, cy - dR - 0.6, 1.1);
  // wciągane powietrze przy ładowaniu
  if (charge > 0 && !CALM) {
    ctx.strokeStyle = `rgba(255,255,255,${0.7 * charge})`;
    ctx.lineWidth = 1.1;
    for (let i = 0; i < 2; i++) {
      const r = dR + 5 - 4 * charge + i * 2;
      ctx.beginPath();
      ctx.arc(x, cy, r, 3.6 + i * 1.6, 4.4 + i * 1.6);
      ctx.stroke();
    }
  }
  if (lv >= 3) {
    ctx.strokeStyle = "#D9A531";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, ringY, ringR, ringR * 0.32, 0, 0, Math.PI);
    ctx.stroke();
    ctx.fillStyle = "#FFE9A8";
    circ(x - ringR * 0.55, ringY + ringR * 0.26, 1.1);
    feathers(true);
  }
}
// Rysunki wież (klucz wieży → funkcja), woła je tdTower w 26b
const SKY_TW_K = 1.25; // powiększenie wież lokacji
const SKY_TW = { kry: skyTwKry, grom: skyTwGrom, wia: skyTwWia, alt: skyTwAlt, pod: skyTwPod };
