// 26fb_niebo_ramka.js — Little Bean Defense: ozdobna część okienek – kamienna rama z bloczków (uiRama), bluszcz i kwiatki (uiBluszcz, uiKwiat),
// tabliczka z tytułem i tulipanami (uiRibbon), całe okienko (uiWindow). Proste tabliczki, przyciski i ikony – 26f.
const UI_KAM = ["#F8F1E6", "#F1E7DA", "#E9DDD2", "#F5EDE4", "#EDE2DE"]; // odcienie bloczków, jak na drodze
const TDFT = (size) => `800 ${size}px "Baloo 2",Nunito,sans-serif`; // tytuły okienek
// Rama z kamiennych bloczków, w środku kremowa kartka: b – grubość ramy, th – liliowy bok pod spodem
function uiRama(x, y, w, h, r, b, th) {
  ctx.fillStyle = "rgba(58,46,110,.24)";
  rr(x - 1.5, y + th + 2, w + 3, h + 2, r + 1);
  ctx.fill();
  ctx.fillStyle = "#A696CC";
  rr(x, y + th, w, h, r);
  ctx.fill();
  ctx.save();
  rr(x, y, w, h, r);
  ctx.clip();
  ctx.fillStyle = "#CDBCC0"; // spoiny
  ctx.fillRect(x, y, w, h);
  let n = Math.round(w);
  const blok = (bx, by, bw, bh) => {
    n = (n * 7 + 3) % 101; // stały, ale nieregularny układ odcieni
    ctx.fillStyle = UI_KAM[n % 5];
    rr(bx + 0.7, by + 0.7, bw - 1.4, bh - 1.4, 2.6);
    ctx.fill();
  };
  const c = Math.max(r, b + 6), // narożniki
    nx = Math.max(2, Math.round((w - 2 * c) / (b * 3.4))),
    ny = Math.max(2, Math.round((h - 2 * c) / (b * 2.8))),
    sx = (w - 2 * c + 4) / nx,
    sy = (h - 2 * c + 4) / ny;
  for (const bx of [x - 2, x + w - c + 2]) for (const by of [y - 2, y + h - c + 2]) blok(bx, by, c, c);
  for (let i = 0; i < nx; i++) for (const by of [y, y + h - b]) blok(x + c - 2 + i * sx, by, sx, b);
  for (let i = 0; i < ny; i++) for (const bx of [x, x + w - b]) blok(bx, y + c - 2 + i * sy, b, sy);
  ctx.restore();
  const ri = Math.max(5, r - b * 0.7);
  ctx.fillStyle = "#C9B9D6";
  rr(x + b - 1, y + b - 1, w - 2 * b + 2, h - 2 * b + 2, ri + 1);
  ctx.fill();
  ctx.fillStyle = "#FFFCF5";
  rr(x + b, y + b + 1, w - 2 * b, h - 2 * b - 1, ri);
  ctx.fill();
}
function uiKwiat(x, y, r, c) {
  ctx.fillStyle = c;
  for (let i = 0; i < 5; i++) circ(x + r * 0.8 * Math.cos(1.257 * i - 1.57), y + r * 0.8 * Math.sin(1.257 * i - 1.57), r * 0.62);
  ctx.fillStyle = "#F7C04A";
  circ(x, y, r * 0.45);
}
// Gałązka bluszczu wzdłuż punktów p; s – wielkość listków
function uiBluszcz(p, s) {
  ctx.save();
  ctx.strokeStyle = "#4F9468";
  ctx.lineWidth = 1.8;
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.beginPath();
  p.forEach(([x, y]) => ctx.lineTo(x, y));
  ctx.stroke();
  let n = 0;
  for (let i = 1; i < p.length; i++) {
    const [a, b] = p[i - 1],
      [c, d] = p[i],
      k = Math.max(1, Math.round(Math.hypot(c - a, d - b) / 9)),
      kat = Math.atan2(d - b, c - a) + 1.571;
    for (let j = 0; j < k; j++) {
      n++;
      const u = (j + 0.5) / k,
        l = (8 + ((n * 5) % 4)) * s;
      ctx.save();
      ctx.translate(a + (c - a) * u, b + (d - b) * u);
      ctx.rotate(kat + (n % 2 ? 1 : -1) * (1 + 0.1 * (n % 4)));
      ctx.fillStyle = ["#5FA878", "#7CC092", "#4F9468"][n % 3];
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-l * 0.62, -l * 0.25, -l * 0.4, -l * 0.85, 0, -l);
      ctx.bezierCurveTo(l * 0.4, -l * 0.85, l * 0.62, -l * 0.25, 0, 0);
      ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();
}
function uiTulipan(x, y, kat, l, c1, c2) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(kat);
  ctx.strokeStyle = "#5FA878";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -l);
  ctx.stroke();
  ctx.translate(0, -l);
  ctx.fillStyle = c2; // boczne płatki, potem środkowy
  ctx.beginPath();
  ctx.moveTo(0, 1.5);
  ctx.bezierCurveTo(-7, 1, -6.5, -6, -5, -11);
  ctx.quadraticCurveTo(-1.5, -8.5, 0, -5);
  ctx.quadraticCurveTo(1.5, -8.5, 5, -11);
  ctx.bezierCurveTo(6.5, -6, 7, 1, 0, 1.5);
  ctx.fill();
  ctx.fillStyle = c1;
  ctx.beginPath();
  ctx.moveTo(0, 1.5);
  ctx.bezierCurveTo(-5.5, 0, -4, -7.5, 0, -11.5);
  ctx.bezierCurveTo(4, -7.5, 5.5, 0, 0, 1.5);
  ctx.fill();
  ctx.restore();
}
// Tabliczka z tytułem i tulipanami po bokach: cx – środek, y – góra; sub – mniejszy napis pod spodem.
// o: head / deep – kolor tabliczki i jej boku (boss jest różowy), fs – wielkość napisu
function uiRibbon(cx, y, w, h, title, sub, o) {
  o = o || {};
  const fs = o.fs || 19;
  ctx.font = TDFT(fs);
  w = Math.max(w, ctx.measureText(title).width + 44);
  const x = cx - w / 2,
    ty = y + h * 0.55;
  for (const d of [-1, 1]) {
    const e = d < 0 ? x : x + w;
    uiBluszcz(
      [
        [e + d * 26, ty + 6],
        [e + d * 10, ty],
        [e - d * 6, ty + 3],
      ],
      1.05,
    );
    uiTulipan(e + d * 9, ty + 2, d * 0.62, 15, "#F9A3BC", "#E57C9E");
    uiTulipan(e + d * 3, ty + 1, d * 0.15, 18, "#FFB59A", "#F2937F");
  }
  uiPlaska(x, y, w, h, 10, o.head || "#FFF8EC", o.deep || "#A696CC");
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = TDFT(fs);
  ctx.fillStyle = o.head ? "#fff" : "#5F48AC";
  ctx.fillText(title, cx, y + h / 2 + (sub ? -7 : 2), w - 16);
  if (sub) {
    ctx.fillStyle = o.head ? "#FFE9F1" : TDUI.sub;
    ctx.font = TDF(700, 11.5);
    ctx.fillText(sub, cx, y + h / 2 + 14, w - 16);
  }
  ctx.textBaseline = "alphabetic";
}
// Okienko: kamienna rama z bluszczem i tabliczka z tytułem u góry; sub – mały napis pod tytułem, close – co robi krzyżyk.
// Rama wystaje 5 px, a tabliczka 13 px (tulipany ok. 25 px) poza okienko; treść zaczyna się od ok. y + 50.
// Bez tytułu (Poradnik z zakładkami) wygląda jak książka: po prawej widać brzegi następnych kartek.
function uiWindow(x, y, w, h, title, sub, close, o) {
  uiRama(x - 5, y - 3, w + 10, h + 8, 20, 10, 5);
  const d = y + h;
  uiBluszcz(
    [
      [x - 1, d - Math.min(110, h * 0.5)],
      [x + 1, d - Math.min(66, h * 0.32)],
      [x - 1, d - 30],
      [x + 3, d],
      [x + 26, d + 2],
      [x + 44, d],
    ],
    0.9,
  );
  uiKwiat(x + 2, d - 3, 4.4, "#FFFFFF");
  uiKwiat(x + 21, d + 2, 3.6, "#F9A3BC");
  if (title) {
    uiBluszcz(
      [
        [x + w + 1, d - Math.min(66, h * 0.32)],
        [x + w - 1, d - 32],
        [x + w - 2, d],
        [x + w - 24, d + 2],
      ],
      0.85,
    );
    uiKwiat(x + w - 1, d - 2, 4.1, "#FFD9C8");
    uiRibbon(x + w / 2, y - 13, 116, 33, title, "", o);
    if (sub) {
      ctx.fillStyle = TDUI.sub;
      ctx.font = TDF(700, 11);
      ctx.fillText(sub, x + w / 2, y + 40, w - 120);
    }
  } else {
    ctx.lineWidth = 1.2;
    ["#D9CBE6", "#E4D9EC", "#EEE6F2"].forEach((c, i) => {
      const kx = x + w - 6.5 - 2.6 * i,
        ky = d - 7 - 2.6 * i;
      ctx.strokeStyle = c;
      ctx.beginPath();
      ctx.moveTo(kx, y + 46);
      ctx.lineTo(kx, ky - 12);
      ctx.quadraticCurveTo(kx, ky, kx - 12, ky);
      ctx.stroke();
    });
  }
  ctx.textAlign = "left";
  if (close) tdBtn(x + w - 39, y + 14, 24, 23, "", close, { ico: "close", pole: 6 });
}
