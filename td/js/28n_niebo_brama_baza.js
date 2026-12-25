// 28n_niebo_brama_baza.js — Little Bean Defense: kremowy łuk z bloków (skyArch), portal wejścia (tdSkyGate) i baza z kryształem (tdSkyBase). Brama i baza Krainy Wiatru – 32e.
// ---------- kremowy łuk z bloków (portal i baza) ----------
// x, y – środek dołu; r – promień wewnętrzny, t – grubość, h – wysokość słupów (do środka łuku)
function skyArch(x, y, r, t, h) {
  const R = r + t,
    cy = y - h;
  // słupy
  for (const sd of [-1, 1]) {
    const px = x + sd * (r + t / 2);
    ctx.fillStyle = SKY3.archD;
    rr(px - t / 2, cy, t, h, 2);
    ctx.fill();
    ctx.fillStyle = SKY3.arch;
    rr(px - t / 2, cy, t - 2.5, h, 2);
    ctx.fill();
    ctx.fillStyle = SKY3.archL;
    ctx.fillRect(px - t / 2 + 1.5, cy + 2, 2, h - 4);
    // spoiny bloków
    ctx.fillStyle = SKY3.archD;
    for (let yy = cy + 12; yy < y - 6; yy += 12) ctx.fillRect(px - t / 2, yy, t - 2.5, 1.3);
    // podstawa
    ctx.fillStyle = SKY3.archDD;
    rr(px - t / 2 - 3, y - 6, t + 6, 8, 2.5);
    ctx.fill();
    ctx.fillStyle = SKY3.arch;
    rr(px - t / 2 - 3, y - 7, t + 6, 5, 2);
    ctx.fill();
  }
  // pierścień łuku
  ctx.fillStyle = SKY3.archD;
  ctx.beginPath();
  ctx.arc(x, cy + 1.5, R, Math.PI, 0);
  ctx.arc(x, cy + 1.5, r, 0, Math.PI, true);
  ctx.fill();
  ctx.fillStyle = SKY3.arch;
  ctx.beginPath();
  ctx.arc(x, cy, R, Math.PI, 0);
  ctx.arc(x, cy, r, 0, Math.PI, true);
  ctx.fill();
  ctx.strokeStyle = SKY3.archL;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, cy, R - 2, Math.PI + 0.15, 1.5 * Math.PI - 0.1);
  ctx.stroke();
  // spoiny pierścienia
  ctx.strokeStyle = SKY3.archD;
  ctx.lineWidth = 1.3;
  for (const a of [0.2, 0.42, 0.58, 0.8]) {
    const an = Math.PI + Math.PI * a;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(an) * r, cy + Math.sin(an) * r);
    ctx.lineTo(x + Math.cos(an) * R, cy + Math.sin(an) * R);
    ctx.stroke();
  }
  // zwornik
  ctx.fillStyle = SKY3.archD;
  rr(x - 5, cy - R - 2, 10, t + 3, 2.5);
  ctx.fill();
  ctx.fillStyle = SKY3.archL;
  rr(x - 5, cy - R - 2, 10, 3.5, 1.5);
  ctx.fill();
}
// Otwór łuku jako ścieżka (do wypełnienia i przycięcia)
function skyArchHole(x, y, r, h) {
  ctx.beginPath();
  ctx.moveTo(x - r, y);
  ctx.lineTo(x - r, y - h);
  ctx.arc(x, y - h, r, Math.PI, 0);
  ctx.lineTo(x + r, y);
  ctx.closePath();
}

// ---------- portal wejścia ----------
// Kremowy łuk z granatowo-niebieską taflą i białymi falami „≈”, które płyną w bok
function tdSkyGate(x, y) {
  // brama o 20% większa niż pierwotny rysunek (skala wokół podstawy), żeby było ją widać obok ozdób
  ctx.save();
  ctx.translate(x, y + 12);
  ctx.scale(1.2, 1.2);
  ctx.translate(-x, -(y + 12));
  skyGateDraw(x, y);
  ctx.restore();
}
function skyGateDraw(x, y) {
  const yb = y + 12,
    r = 13,
    h = 34,
    t = skyT();
  const g = ctx.createLinearGradient(0, yb - h - r, 0, yb);
  g.addColorStop(0, SKY3.gate1);
  g.addColorStop(1, SKY3.gate2);
  ctx.fillStyle = g;
  skyArchHole(x, yb, r, h);
  ctx.fill();
  ctx.save();
  skyArchHole(x, yb, r, h);
  ctx.clip();
  ctx.lineCap = "round";
  // wolno wirujące jasne łuki w tafli (przy CALM stoją)
  for (let k = 0; k < 3; k++) {
    const a0 = k * 2.1 + (k % 2 ? -1 : 1) * 1.3 * t;
    ctx.strokeStyle = `rgba(170,215,255,${0.45 - k * 0.1})`;
    ctx.lineWidth = 2.4 - k * 0.5;
    ctx.beginPath();
    ctx.arc(x, yb - h / 2 - 4, 5 + 5 * k, a0, a0 + 2.4);
    ctx.stroke();
  }
  for (let i = 0; i < 3; i++) {
    const yy = yb - h + 2 + i * 9;
    ctx.strokeStyle = `rgba(235,246,255,${0.95 - i * 0.12})`;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let k = 0; k <= 16; k++) {
      const px = x - 9 + (18 * k) / 16,
        py = yy + 2.2 * Math.sin(0.75 * k + 3 * t + i * 1.4);
      k ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();
  // błysk, gdy z portalu wychodzi stwór (przy CALM bez powiększania)
  if (TD.gateFx > 0) {
    const g = TD.gateFx;
    ctx.fillStyle = `rgba(230,246,255,${0.6 * g})`;
    circ(x, yb - h / 2 - 4, CALM ? 16 : 12 + 16 * (1 - g));
    ctx.fillStyle = `rgba(255,255,255,${0.7 * g})`;
    circ(x, yb - h / 2 - 4, CALM ? 7 : 5 + 6 * (1 - g));
  }
  skyArch(x, yb, r, 8, h);
}

// ---------- baza: łuk z kryształem i fioletowe chorągwie ----------
function skyBanner(x, y) {
  ctx.fillStyle = SKY3.pole;
  ctx.fillRect(x - 1, y - 2, 2, 46);
  ctx.fillStyle = SKY3.gold;
  ctx.beginPath();
  ctx.moveTo(x, y - 7);
  ctx.lineTo(x + 2.6, y - 2.5);
  ctx.lineTo(x, y + 1);
  ctx.lineTo(x - 2.6, y - 2.5);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(x - 6.5, y + 2, 13, 2);
  // płachta z wcięciem na dole
  ctx.fillStyle = SKY3.banD;
  ctx.beginPath();
  ctx.moveTo(x - 6, y + 4);
  ctx.lineTo(x + 6, y + 4);
  ctx.lineTo(x + 6, y + 25);
  ctx.lineTo(x, y + 21);
  ctx.lineTo(x - 6, y + 25);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = SKY3.ban;
  ctx.beginPath();
  ctx.moveTo(x - 6, y + 4);
  ctx.lineTo(x + 4, y + 4);
  ctx.lineTo(x + 4, y + 23.2);
  ctx.lineTo(x, y + 21);
  ctx.lineTo(x - 6, y + 25);
  ctx.closePath();
  ctx.fill();
  // kremowy romb
  ctx.fillStyle = SKY3.archL;
  ctx.beginPath();
  ctx.moveTo(x, y + 8);
  ctx.lineTo(x + 3, y + 12);
  ctx.lineTo(x, y + 16);
  ctx.lineTo(x - 3, y + 12);
  ctx.closePath();
  ctx.fill();
}
// Kryształ z jasną i ciemną ścianką (pęka i szarzeje, gdy ubywa żyć)
function skyCrystal(x, y, w, h, hp) {
  const ok = hp > 0.35;
  ctx.fillStyle = ok ? SKY3.crysD : "#9AA6C6";
  ctx.beginPath();
  ctx.moveTo(x, y - h);
  ctx.lineTo(x - w, y - h * 0.62);
  ctx.lineTo(x - w * 0.75, y);
  ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = ok ? SKY3.crys : "#BAC3DC";
  ctx.beginPath();
  ctx.moveTo(x, y - h);
  ctx.lineTo(x + w, y - h * 0.62);
  ctx.lineTo(x + w * 0.75, y);
  ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = ok ? SKY3.crysL : "#D6DCEB";
  ctx.beginPath();
  ctx.moveTo(x, y - h);
  ctx.lineTo(x + w * 0.45, y - h * 0.6);
  ctx.lineTo(x, y - h * 0.15);
  ctx.closePath();
  ctx.fill();
}
function tdSkyBase(x, y) {
  const hp = TD.lives / TD.L.lives,
    t = skyT(),
    s = Math.sin(2 * t),
    yb = y + 10,
    r = 17,
    h = 36,
    shake = TD.fear > 0 && TD.fear < 5 && !CALM ? 2 * Math.sin(50 * T) : 0;
  skyBanner(x - 32, yb - 50);
  skyBanner(x + 32, yb - 50);
  // tło otworu: jasne niebo
  const g = ctx.createLinearGradient(0, yb - h - r, 0, yb);
  g.addColorStop(0, SKY3.sky1);
  g.addColorStop(1, SKY3.sky2);
  ctx.fillStyle = g;
  skyArchHole(x, yb, r, h);
  ctx.fill();
  // poświata kryształu
  ctx.fillStyle = `rgba(230,248,255,${0.35 + 0.25 * hp + 0.1 * s})`;
  ell(x, yb - 24, 14, 22);
  // kępa kryształów: duży w środku, dwa mniejsze po bokach
  ctx.save();
  ctx.translate(shake, 0);
  skyCrystal(x - 9, yb - 3, 5, 18, hp);
  skyCrystal(x + 9, yb - 3, 5.5, 21, hp);
  skyCrystal(x, yb - 2 + 1.5 * s, 8, 38, hp);
  // pęknięcia: jedno od 3/4 żyć, drugie od połowy, trzecie od 1/4
  ctx.strokeStyle = "rgba(58,72,140,.75)";
  ctx.lineWidth = 1.1;
  ctx.lineCap = ctx.lineJoin = "round";
  [
    [0.75, [-2, -31, 1.5, -26, -1, -22]],
    [0.5, [4, -24, 0.5, -18, 3, -13, -1, -8]],
    [0.25, [-5, -20, -1.5, -15, -4, -10, 0, -5]],
  ].forEach(([q, p]) => {
    if (hp > q) return;
    ctx.beginPath();
    for (let i = 0; i < p.length; i += 2) ctx.lineTo(x + p[i], yb + p[i + 1]);
    ctx.stroke();
  });
  // przetrwana fala: kryształ rozbłyska (TD.shine, 25) – poświata, promienie i iskierki
  if (TD.shine > 0) {
    const q = TD.shine,
      a = Math.min(1, 2 * q),
      R = CALM ? 30 : 22 + 16 * (1 - q),
      g = ctx.createRadialGradient(x, yb - 22, 2, x, yb - 22, R);
    g.addColorStop(0, `rgba(255,255,255,${0.85 * a})`);
    g.addColorStop(0.45, `rgba(190,238,255,${0.55 * a})`);
    g.addColorStop(1, "rgba(190,238,255,0)");
    ctx.fillStyle = g;
    circ(x, yb - 22, R);
    if (!CALM)
      for (let i = 0; i < 7; i++) {
        const b = i * 0.898 + 0.4,
          d = 16 + 26 * (1 - q) + 3 * (i % 3),
          px = x + Math.cos(b) * d,
          py = yb - 22 + Math.sin(b) * d * 0.9,
          r = 3.4 * a;
        ctx.fillStyle = i % 2 ? "#FFFFFF" : "#FFE9A8";
        ctx.beginPath();
        for (let k = 0; k < 8; k++) ctx.lineTo(px + Math.cos(k * 0.785) * (k % 2 ? r * 0.3 : r), py + Math.sin(k * 0.785) * (k % 2 ? r * 0.3 : r));
        ctx.fill();
      }
  }
  // błysk kryształu przy utracie życia (TD.hurt, 28g) – różowo-biała poświata
  if (TD.hurt > 0) {
    const g = TD.hurt;
    ctx.fillStyle = `rgba(255,190,220,${0.5 * g})`;
    circ(x, yb - 20, CALM ? 22 : 18 + 12 * (1 - g));
    ctx.fillStyle = `rgba(255,255,255,${0.55 * g})`;
    circ(x, yb - 22, CALM ? 10 : 8 + 6 * (1 - g));
  }
  ctx.restore();
  // stopień pod łukiem
  ctx.fillStyle = SKY3.archDD;
  rr(x - 30, yb - 2, 60, 8, 3);
  ctx.fill();
  ctx.fillStyle = SKY3.arch;
  rr(x - 28, yb - 4, 56, 5, 2.5);
  ctx.fill();
  skyArch(x, yb, r, 9, h);
}
