// 03_czapki_dane.js — lista czapek, ich kształty i zapis posiadanych czapek
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
const HATN = HDB.length;
function hatShape(t) {
  const l = HD[t];
  if (!l) return;
  const [e, c, o] = l.c,
    i = (t, l, e, c) => {
      ((ctx.fillStyle = c),
        ctx.beginPath(),
        ctx.ellipse(0, e, t, l, 0, Math.PI, 6.283),
        ctx.closePath(),
        ctx.fill());
    };
  switch (l.t) {
    case "pin":
      ((ctx.strokeStyle = "#6A3F55"),
        (ctx.lineWidth = 4),
        (ctx.lineCap = "round"),
        ctx.beginPath(),
        ctx.moveTo(-24, 14),
        ctx.lineTo(18, -6),
        ctx.stroke(),
        blossom(4, -4, 16, e, o),
        blossom(-16, 6, 10, c, "#F38DB5"),
        (ctx.fillStyle = "#F7C844"),
        circ(18, -6, 4));
      break;
    case "wreath": {
      ctx.fillStyle = "#6DBB55";
      for (let t = 0; t < 7; t++) {
        const l = Math.PI * (1.05 + 0.15 * t);
        ell(34 * Math.cos(l), 10 + 12 * Math.sin(l), 8, 4, l + 1.57);
      }
      const t = [e, c, o];
      for (let l = 0; l < 6; l++) {
        const e = Math.PI * (1.12 + 0.152 * l),
          c = 34 * Math.cos(e),
          o = 10 + 12 * Math.sin(e);
        ctx.fillStyle = t[l % 3];
        for (let t = 0; t < 5; t++) {
          const l = 1.2566 * t;
          circ(c + 5 * Math.cos(l), o + 5 * Math.sin(l), 4.2);
        }
        ((ctx.fillStyle = "#F7C844"), circ(c, o, 3.4));
      }
      break;
    }
    case "bow":
      ((ctx.fillStyle = e),
        ell(-14, 0, 14, 10, 0.25),
        ell(14, 0, 14, 10, -0.25),
        (ctx.fillStyle = c),
        ell(-6, 12, 5, 10, 0.5),
        ell(6, 12, 5, 10, -0.5),
        circ(0, 0, 7),
        (ctx.fillStyle = o),
        ell(-16, -3, 5, 3, 0.25));
      break;
    case "acorn":
      ((ctx.fillStyle = "#6E4434"),
        rr(-3, -24, 6, 12, 3),
        ctx.fill(),
        i(27, 19, 4, e),
        (ctx.fillStyle = o),
        rr(-28, 1, 56, 7, 3.5),
        ctx.fill(),
        (ctx.fillStyle = c));
      for (let t = 0; t < 5; t++) circ(7 * t - 14, (t % 2) * 4 - 6, 2);
      break;
    case "beanie":
      (i(28, 26, 2, e), (ctx.strokeStyle = c), (ctx.lineWidth = 2));
      for (let t = -2; t <= 2; t++)
        (ctx.beginPath(), ctx.moveTo(9 * t, 0), ctx.quadraticCurveTo(7 * t, -12, 4 * t, -22), ctx.stroke());
      ((ctx.fillStyle = c), rr(-30, -3, 60, 11, 5.5), ctx.fill(), (ctx.fillStyle = o), circ(0, -27, 8));
      break;
    case "cap":
      (i(26, 22, 2, e),
        (ctx.fillStyle = c),
        ell(26, 1, 18, 5),
        circ(0, -20, 3),
        (ctx.fillStyle = o),
        ell(-8, -12, 6, 3, -0.4));
      break;
    case "flower":
      ((ctx.fillStyle = o), ell(-12, 2, 10, 4, -0.4));
      for (let t = 0; t < 5; t++) {
        const l = 1.2566 * t - 1.57;
        ((ctx.fillStyle = e), ell(4 + 10 * Math.cos(l), 10 * Math.sin(l) - 8, 8, 6, l));
      }
      ((ctx.fillStyle = c), circ(4, -8, 5));
      break;
    case "band":
      (ctx.save(),
        ctx.beginPath(),
        ctx.ellipse(0, 6, 32, 12, 0, Math.PI, 6.283),
        (ctx.lineWidth = 8),
        (ctx.strokeStyle = e),
        ctx.stroke(),
        ctx.setLineDash([6, 6]),
        (ctx.strokeStyle = c),
        ctx.stroke(),
        ctx.setLineDash([3, 9]),
        (ctx.strokeStyle = o),
        ctx.stroke(),
        ctx.restore());
      break;
    case "leaf":
      ((ctx.fillStyle = e),
        ctx.beginPath(),
        ctx.moveTo(-22, 6),
        ctx.quadraticCurveTo(-18, -30, 26, -26),
        ctx.quadraticCurveTo(14, 8, -22, 6),
        ctx.fill(),
        (ctx.strokeStyle = c),
        (ctx.lineWidth = 2.4),
        ctx.beginPath(),
        ctx.moveTo(-24, 8),
        ctx.quadraticCurveTo(0, -8, 24, -24),
        ctx.stroke(),
        (ctx.strokeStyle = o),
        (ctx.lineWidth = 3),
        ctx.beginPath(),
        ctx.moveTo(-24, 8),
        ctx.lineTo(-30, 14),
        ctx.stroke());
      break;
    case "clover":
      ((ctx.strokeStyle = o),
        (ctx.lineWidth = 3),
        ctx.beginPath(),
        ctx.moveTo(0, 6),
        ctx.quadraticCurveTo(-4, -6, 2, -14),
        ctx.stroke(),
        (ctx.fillStyle = e));
      for (let t = 0; t < 3; t++) {
        const l = 1.2 * (t - 1) - 1.57;
        circ(2 + 9 * Math.cos(l), 9 * Math.sin(l) - 18, 8);
      }
      ((ctx.fillStyle = c), circ(2, -18, 3));
      break;
    case "beret":
      ((ctx.fillStyle = e),
        ell(-2, -6, 32, 13, -0.15),
        (ctx.fillStyle = c),
        ell(-2, -1, 30, 6, -0.15),
        (ctx.fillStyle = e),
        circ(-4, -19, 3.5));
      break;
    case "mushroom":
      ((ctx.fillStyle = o),
        rr(-24, -4, 48, 8, 4),
        ctx.fill(),
        i(32, 28, -2, e),
        (ctx.fillStyle = c),
        circ(-12, -14, 5),
        circ(6, -22, 4),
        circ(16, -10, 4.5),
        circ(-2, -6, 3));
      break;
    case "strawberry":
      ((ctx.fillStyle = e),
        ctx.beginPath(),
        ctx.moveTo(-22, -6),
        ctx.quadraticCurveTo(-20, -34, 0, -36),
        ctx.quadraticCurveTo(20, -34, 22, -6),
        ctx.quadraticCurveTo(0, 6, -22, -6),
        ctx.fill(),
        (ctx.fillStyle = o));
      for (let t = 0; t < 7; t++) ell((t % 4) * 8 - 12 + (t > 3 ? 4 : 0), (t > 3 ? 10 : 0) - 24, 1.5, 2.2);
      ctx.fillStyle = c;
      for (let t = 0; t < 4; t++) ell(6 * t - 9, -35, 6, 3, 0.5 * (t - 1.5));
      break;
    case "cherry":
      ((ctx.strokeStyle = c),
        (ctx.lineWidth = 2.4),
        ctx.beginPath(),
        ctx.moveTo(-10, -2),
        ctx.quadraticCurveTo(-6, -26, 6, -30),
        ctx.moveTo(12, 2),
        ctx.quadraticCurveTo(10, -20, 6, -30),
        ctx.stroke(),
        (ctx.fillStyle = o),
        ell(14, -30, 9, 4, -0.4),
        (ctx.fillStyle = e),
        circ(-10, 0, 9),
        circ(12, 4, 9),
        (ctx.fillStyle = "rgba(255,255,255,.6)"),
        circ(-13, -3, 2.4),
        circ(9, 1, 2.4));
      break;
    case "chef":
      ((ctx.fillStyle = e),
        circ(-14, -22, 12),
        circ(0, -30, 14),
        circ(14, -22, 12),
        rr(-20, -16, 40, 18, 4),
        ctx.fill(),
        (ctx.strokeStyle = c),
        (ctx.lineWidth = 2),
        ctx.beginPath(),
        ctx.moveTo(-20, -4),
        ctx.lineTo(20, -4),
        ctx.stroke(),
        (ctx.fillStyle = o),
        circ(14, -8, 2.4));
      break;
    case "santa":
      ((ctx.fillStyle = e),
        ctx.beginPath(),
        ctx.moveTo(-24, 0),
        ctx.lineTo(24, 0),
        ctx.quadraticCurveTo(20, -30, 4, -34),
        ctx.quadraticCurveTo(26, -34, 32, -18),
        ctx.lineTo(28, -16),
        ctx.quadraticCurveTo(14, -28, -4, -24),
        ctx.closePath(),
        ctx.fill(),
        (ctx.fillStyle = c),
        rr(-28, -6, 56, 10, 5),
        ctx.fill(),
        circ(31, -17, 6));
      break;
    case "pumpkin":
      ((ctx.fillStyle = e),
        ell(-9, -12, 12, 16),
        ell(9, -12, 12, 16),
        ell(0, -12, 12, 17),
        (ctx.strokeStyle = o),
        (ctx.lineWidth = 1.6),
        ctx.beginPath(),
        ctx.moveTo(-6, -26),
        ctx.lineTo(-6, 2),
        ctx.moveTo(6, -26),
        ctx.lineTo(6, 2),
        ctx.stroke(),
        (ctx.fillStyle = c),
        rr(-2, -34, 5, 9, 2),
        ctx.fill(),
        ell(8, -31, 6, 3, -0.3));
      break;
    case "heart":
      ((ctx.fillStyle = e),
        ctx.beginPath(),
        ctx.moveTo(0, 4),
        ctx.bezierCurveTo(-30, -12, -18, -36, 0, -22),
        ctx.bezierCurveTo(18, -36, 30, -12, 0, 4),
        ctx.fill(),
        (ctx.fillStyle = c),
        ell(-10, -20, 5, 3, -0.6));
      break;
    case "party":
      ((ctx.fillStyle = e),
        ctx.beginPath(),
        ctx.moveTo(-18, 2),
        ctx.lineTo(18, 2),
        ctx.lineTo(0, -40),
        ctx.closePath(),
        ctx.fill(),
        ctx.save(),
        ctx.clip(),
        (ctx.fillStyle = c));
      for (let t = -3; t < 3; t++)
        (ctx.beginPath(),
          ctx.moveTo(-30, 14 * -t),
          ctx.lineTo(30, 14 * -t - 18),
          ctx.lineTo(30, 14 * -t - 12),
          ctx.lineTo(-30, 14 * -t + 6),
          ctx.fill());
      (ctx.restore(), (ctx.fillStyle = o), circ(0, -41, 6));
      break;
    case "straw":
      ((ctx.fillStyle = e),
        ell(0, 0, 40, 8),
        rr(-19, -20, 38, 22, 9),
        ctx.fill(),
        (ctx.fillStyle = c),
        rr(-19, -7, 38, 6, 2),
        ctx.fill(),
        (ctx.strokeStyle = o),
        (ctx.lineWidth = 1));
      for (let t = -3; t <= 3; t++)
        (ctx.beginPath(), ctx.moveTo(11 * t, -2), ctx.lineTo(12 * t, 3), ctx.stroke());
      break;
    case "sailor":
      ((ctx.fillStyle = e),
        rr(-22, -16, 44, 18, 8),
        ctx.fill(),
        ell(0, -16, 24, 6),
        (ctx.fillStyle = c),
        rr(-22, -4, 44, 7, 3),
        ctx.fill(),
        ell(18, 3, 14, 4),
        (ctx.fillStyle = o),
        circ(0, -10, 3));
      break;
    case "lemon":
      ((ctx.fillStyle = c),
        circ(0, -14, 20),
        (ctx.fillStyle = o),
        circ(0, -14, 17),
        (ctx.fillStyle = e),
        circ(0, -14, 15),
        (ctx.strokeStyle = o),
        (ctx.lineWidth = 2));
      for (let t = 0; t < 8; t++) {
        const l = 0.785 * t;
        (ctx.beginPath(),
          ctx.moveTo(0, -14),
          ctx.lineTo(14 * Math.cos(l), 14 * Math.sin(l) - 14),
          ctx.stroke());
      }
      break;
    case "crown":
      ((ctx.fillStyle = e),
        ctx.beginPath(),
        ctx.moveTo(-26, 2),
        ctx.lineTo(-26, -20),
        ctx.lineTo(-14, -8),
        ctx.lineTo(0, -28),
        ctx.lineTo(14, -8),
        ctx.lineTo(26, -20),
        ctx.lineTo(26, 2),
        ctx.closePath(),
        ctx.fill(),
        (ctx.fillStyle = "#E3A52C"),
        rr(-26, -4, 52, 7, 2),
        ctx.fill(),
        (ctx.fillStyle = c),
        circ(0, -1, 3.4),
        circ(-15, -1, 2.6),
        circ(15, -1, 2.6),
        (ctx.fillStyle = o),
        circ(0, -28, 3.2),
        circ(-26, -20, 2.6),
        circ(26, -20, 2.6));
      break;
    case "halo":
      ((ctx.fillStyle = "rgba(255,236,150,.35)"),
        ell(0, -32, 32, 11),
        (ctx.strokeStyle = e),
        (ctx.lineWidth = 6),
        ctx.beginPath(),
        ctx.ellipse(0, -32, 26, 8, 0, 0, 6.283),
        ctx.stroke(),
        (ctx.strokeStyle = o),
        (ctx.lineWidth = 2),
        ctx.beginPath(),
        ctx.ellipse(-4, -34, 18, 5, 0, 3.6, 5.2),
        ctx.stroke());
      break;
    case "witch":
      ((ctx.fillStyle = e),
        ell(0, 0, 38, 7),
        ctx.beginPath(),
        ctx.moveTo(-18, -2),
        ctx.lineTo(18, -2),
        ctx.quadraticCurveTo(10, -26, 16, -34),
        ctx.quadraticCurveTo(30, -40, 34, -50),
        ctx.quadraticCurveTo(10, -46, 0, -30),
        ctx.quadraticCurveTo(-8, -16, -18, -2),
        ctx.fill(),
        (ctx.fillStyle = c),
        rr(-18, -9, 36, 6, 2),
        ctx.fill(),
        (ctx.fillStyle = o),
        ctx.beginPath());
      for (let t = 0; t < 10; t++) {
        const l = t % 2 ? 2.6 : 6,
          e = 0.628 * t - 1.57;
        ctx.lineTo(Math.cos(e) * l - 6, Math.sin(e) * l - 22);
      }
      (ctx.closePath(), ctx.fill());
      break;
    case "top":
      ((ctx.fillStyle = e),
        ell(0, 0, 30, 6),
        rr(-18, -38, 36, 38, 4),
        ctx.fill(),
        (ctx.fillStyle = c),
        rr(-18, -12, 36, 7, 1),
        ctx.fill(),
        (ctx.fillStyle = "rgba(255,255,255,.16)"),
        rr(-14, -34, 6, 20, 3),
        ctx.fill(),
        (ctx.fillStyle = o),
        circ(12, -9, 2.2));
      break;
    case "antlers":
      ((ctx.strokeStyle = e), (ctx.lineWidth = 5), (ctx.lineCap = "round"));
      for (const t of [-1, 1])
        (ctx.beginPath(),
          ctx.moveTo(8 * t, 2),
          ctx.quadraticCurveTo(18 * t, -14, 24 * t, -36),
          ctx.moveTo(16 * t, -14),
          ctx.lineTo(30 * t, -20),
          ctx.moveTo(21 * t, -26),
          ctx.lineTo(12 * t, -38),
          ctx.stroke());
      ((ctx.fillStyle = o), ell(-26, -36, 6, 3, -0.6), blossom(26, -38, 5, "#FFFFFF", "#F7C844"));
      break;
    case "cloud":
      ctx.fillStyle = c;
      for (let t = 0; t < 4; t++) ell(12 * t - 18, ((7 * t) % 10) - 6, 1.8, 3.2);
      ((ctx.fillStyle = o),
        circ(-14, -22, 11),
        circ(14, -22, 11),
        (ctx.fillStyle = e),
        circ(-12, -26, 12),
        circ(4, -32, 15),
        circ(18, -24, 10),
        rr(-24, -26, 48, 12, 6),
        ctx.fill());
      break;
    case "star":
      ((ctx.fillStyle = "rgba(255,236,150,.4)"), circ(4, -18, 22), (ctx.fillStyle = e), ctx.beginPath());
      for (let t = 0; t < 10; t++) {
        const l = t % 2 ? 8 : 18,
          e = 0.628 * t - 1.57;
        ctx.lineTo(4 + Math.cos(e) * l, Math.sin(e) * l - 18);
      }
      (ctx.closePath(), ctx.fill(), (ctx.fillStyle = o), ctx.beginPath(), ctx.moveTo(4, -18));
      for (let t = 0; t < 5; t++) {
        const l = t % 2 ? 8 : 18,
          e = 0.628 * t - 1.57;
        ctx.lineTo(4 + Math.cos(e) * l, Math.sin(e) * l - 18);
      }
      (ctx.closePath(), ctx.fill(), (ctx.fillStyle = c), circ(-1, -23, 2.6));
      break;
    case "tricorn":
      ((ctx.fillStyle = e),
        ctx.beginPath(),
        ctx.moveTo(-36, 2),
        ctx.quadraticCurveTo(-30, -30, 0, -26),
        ctx.quadraticCurveTo(30, -30, 36, 2),
        ctx.quadraticCurveTo(0, -8, -36, 2),
        ctx.fill(),
        (ctx.strokeStyle = c),
        (ctx.lineWidth = 2.4),
        ctx.beginPath(),
        ctx.moveTo(-34, 0),
        ctx.quadraticCurveTo(0, -10, 34, 0),
        ctx.stroke(),
        mouseSkull(0, -16, 0.55));
      break;
    case "patch":
      ((ctx.strokeStyle = e),
        (ctx.lineWidth = 3),
        ctx.beginPath(),
        ctx.moveTo(-24, -4),
        ctx.quadraticCurveTo(4, 0, 24, 22),
        ctx.stroke(),
        (ctx.fillStyle = e),
        ell(22, 25, 8, 7, 0.3),
        (ctx.fillStyle = c),
        ell(20, 23, 3, 2, 0.3));
      break;
    case "bandana":
      (i(28, 22, 4, e), (ctx.fillStyle = c));
      for (let t = 0; t < 6; t++) circ(7 * t - 18, (t % 2) * 6 - 8, 2.4);
      ((ctx.fillStyle = o),
        rr(-29, 0, 58, 7, 3.5),
        ctx.fill(),
        (ctx.fillStyle = e),
        ell(-30, 8, 8, 5, 0.6),
        ell(-34, 14, 6, 4, 1.1));
      break;
    case "kasa":
      ((ctx.fillStyle = e),
        ctx.beginPath(),
        ctx.moveTo(-40, 4),
        ctx.lineTo(0, -30),
        ctx.lineTo(40, 4),
        ctx.quadraticCurveTo(0, -2, -40, 4),
        ctx.fill(),
        (ctx.strokeStyle = c),
        (ctx.lineWidth = 1.2));
      for (let t = -3; t <= 3; t++)
        (ctx.beginPath(), ctx.moveTo(0, -30), ctx.lineTo(12 * t, 0), ctx.stroke());
      ((ctx.fillStyle = o), rr(-14, -8, 28, 4, 2), ctx.fill(), blossom(16, -10, 5, "#F7B6CF", "#E86E9C"));
      break;
    case "helmet":
      (i(28, 28, 2, e),
        (ctx.fillStyle = "#C9CEDC"),
        ell(-8, -14, 7, 10, -0.3),
        (ctx.fillStyle = c),
        rr(4, -14, 24, 5, 2.5),
        ctx.fill(),
        (ctx.fillStyle = o),
        ctx.beginPath(),
        ctx.moveTo(-4, -26),
        ctx.quadraticCurveTo(-22, -46, -34, -30),
        ctx.quadraticCurveTo(-18, -36, -4, -26),
        ctx.fill());
      break;
    // Czapki z Podwodnej twierdzy
    case "shellcrown": {
      ((ctx.fillStyle = c), rr(-26, -4, 52, 8, 3), ctx.fill());
      const t = (t, l, r) => {
        ((ctx.fillStyle = e),
          ctx.beginPath(),
          ctx.moveTo(t, l + 0.35 * r),
          ctx.arc(t, l, r, 1.05 * Math.PI, 1.95 * Math.PI),
          ctx.closePath(),
          ctx.fill(),
          (ctx.fillStyle = o));
        for (let e = -2; e <= 2; e++)
          (ctx.save(), ctx.translate(t, l + 0.35 * r), ctx.rotate(0.32 * e), ctx.fillRect(-0.9, -1.1 * r, 1.8, 0.85 * r), ctx.restore());
        ((ctx.fillStyle = c), ell(t, l + 0.35 * r, 0.3 * r, 0.2 * r));
      };
      (t(-17, -5, 10), t(17, -5, 10), t(0, -11, 14), (ctx.fillStyle = o), circ(0, 0, 3.4), circ(-14, 0, 2.6), circ(14, 0, 2.6));
      break;
    }
    case "jelly":
      ((ctx.strokeStyle = c), (ctx.lineWidth = 3), (ctx.lineCap = "round"));
      for (const t of [-22, -12, 12, 22]) {
        (ctx.beginPath(), ctx.moveTo(t, 2));
        for (let l = 1; l <= 4; l++) ctx.lineTo(t + 2.5 * Math.sin(1.7 * l + t), 2 + 5 * l);
        ctx.stroke();
      }
      (i(28, 24, 2, e),
        (ctx.fillStyle = c),
        ell(0, 2, 28, 4),
        (ctx.fillStyle = o),
        ell(-10, -12, 6, 4),
        circ(6, -16, 2.6),
        circ(14, -8, 2));
      break;
    case "diver":
      (i(26, 30, 2, e),
        (ctx.fillStyle = o),
        rr(-27, -2, 54, 6, 3),
        ctx.fill(),
        rr(-4, -34, 8, 7, 2),
        ctx.fill(),
        circ(-16, -8, 2.2),
        circ(-21, -1, 2),
        circ(10, -12, 9.5),
        (ctx.fillStyle = c),
        circ(10, -12, 6.8),
        (ctx.fillStyle = "rgba(255,255,255,.8)"),
        circ(7.5, -14.5, 2.2),
        (ctx.fillStyle = "#F6CB7A"),
        ell(-10, -18, 5, 7, -0.4));
      break;
    case "starfish": {
      // rozgwiazda przypięta z boku jak spinka, z perełką w środku
      const st = (x, y, R, rot, col) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        for (let k = 0; k < 10; k++) {
          const a = rot + (Math.PI * k) / 5,
            rr2 = k % 2 ? R * 0.45 : R;
          ctx.lineTo(x + rr2 * Math.cos(a), y + rr2 * Math.sin(a));
        }
        ctx.closePath();
        ctx.fill();
      };
      st(4, -4, 17, -1.2, e);
      ctx.fillStyle = o;
      for (let k = 0; k < 5; k++) {
        const a = -1.2 + (2 * Math.PI * k) / 5;
        circ(4 + 8 * Math.cos(a), -4 + 8 * Math.sin(a), 1.6);
      }
      st(-15, 7, 8, -0.9, c);
      ctx.fillStyle = "#fff";
      circ(4, -4, 3.2);
      ctx.fillStyle = "#F7D6E6";
      circ(5, -3, 1.4);
      break;
    }
    case "hub": {
      // trzy świecące huby przyczepione z boku jak spinka, z kropelką zarodników
      ((ctx.fillStyle = "rgba(168,238,255,.25)"), circ(4, -6, 24));
      const hb = [[e, 18, 0], [c, 13, -12], [o, 9, 10]];
      for (const [col, rw, yy] of hb)
        ((ctx.fillStyle = col), ctx.beginPath(), ctx.ellipse(4 + rw * 0.2, yy - 6, rw, rw * 0.42, -0.15, Math.PI, 0), ctx.fill(), (ctx.fillStyle = "rgba(255,255,255,.55)"), ell(rw * 0.1, yy - 6 - rw * 0.22, rw * 0.5, 1.6));
      ((ctx.fillStyle = "#fff"), circ(-14, -20, 2.4), circ(22, -18, 1.8));
      break;
    }
    case "sporecrown": {
      // obręcz z mchu, trzy grzybki i kryształ pośrodku
      ((ctx.fillStyle = "#6DB43C"), rr(-26, -6, 52, 8, 4), ctx.fill(), (ctx.fillStyle = "#8FD448"), rr(-24, -7, 48, 4, 2), ctx.fill());
      ((ctx.fillStyle = "rgba(140,240,250,.3)"), circ(0, -22, 16));
      ((ctx.fillStyle = c), ctx.beginPath(), ctx.moveTo(-6, -6), ctx.lineTo(-2, -32), ctx.lineTo(3, -36), ctx.lineTo(7, -6), ctx.closePath(), ctx.fill());
      ((ctx.fillStyle = "#fff"), ctx.beginPath(), ctx.moveTo(0, -10), ctx.lineTo(1, -32), ctx.lineTo(2.6, -10), ctx.fill());
      for (const [x, s2] of [[-17, 1], [17, 1], [-8, 0.7], [10, 0.7]]) {
        ((ctx.fillStyle = "#F3E6F2"), rr(x - 2 * s2, -16 * s2 - 4, 4 * s2, 12 * s2, 2), ctx.fill());
        ((ctx.fillStyle = e), ctx.beginPath(), ctx.ellipse(x, -16 * s2 - 4, 9 * s2, 7 * s2, 0, Math.PI, 0), ctx.fill());
        ((ctx.fillStyle = "#fff"), circ(x - 3 * s2, -20 * s2 - 4, 1.4), circ(x + 2.5 * s2, -21 * s2 - 4, 1.1));
      }
      ((ctx.fillStyle = o), circ(-22, -2, 2.4), circ(22, -2, 2.4), circ(0, -2, 2.6));
      break;
    }
    case "cupcap": {
      // filiżanka na spodku z sercem latte i parą
      ((ctx.fillStyle = "#E9D6CA"), ell(0, -1, 26, 6), (ctx.fillStyle = e), ell(0, -3, 24, 5));
      ((ctx.fillStyle = "#F1E2D8"), ctx.beginPath(), ctx.moveTo(-15, -28), ctx.lineTo(15, -28), ctx.quadraticCurveTo(14, -5, 0, -5), ctx.quadraticCurveTo(-14, -5, -15, -28), ctx.fill());
      ((ctx.fillStyle = e), ctx.beginPath(), ctx.moveTo(-15, -28), ctx.lineTo(3, -28), ctx.quadraticCurveTo(2, -6, -2, -5.4), ctx.quadraticCurveTo(-14, -6, -15, -28), ctx.fill());
      ((ctx.fillStyle = c), rr(-14.6, -20, 29.2, 4, 2), ctx.fill());
      ((ctx.strokeStyle = "#F1E2D8"), (ctx.lineWidth = 3.4), ctx.beginPath(), ctx.arc(16, -19, 5, -1.3, 1.5), ctx.stroke());
      ((ctx.fillStyle = o), ell(0, -28, 14.6, 3.6));
      ((ctx.fillStyle = "#F7E7D4"), ctx.beginPath(), ctx.moveTo(0, -26), ctx.bezierCurveTo(-6, -29, -3, -32, 0, -30), ctx.bezierCurveTo(3, -32, 6, -29, 0, -26), ctx.fill());
      ((ctx.strokeStyle = "rgba(255,255,255,.75)"), (ctx.lineWidth = 2.2), (ctx.lineCap = "round"), ctx.beginPath(), ctx.moveTo(-4, -34), ctx.quadraticCurveTo(-8, -39, -3, -43), ctx.moveTo(4, -35), ctx.quadraticCurveTo(0, -40, 5, -45), ctx.stroke());
      break;
    }
    case "cream": {
      // trzy zawoje bitej śmietany, wisienka i wiórki czekolady
      ((ctx.fillStyle = c), ell(0, -3, 24, 7), (ctx.fillStyle = e), ell(0, -6, 23, 7), ell(-1, -15, 17, 6.5), ell(0, -23, 11, 5.4), ell(1, -29, 5, 3.6));
      ((ctx.fillStyle = c), ell(6, -11, 9, 2.2, 0.1), ell(-4, -20, 7, 1.8, -0.1));
      ((ctx.fillStyle = "#6B3F2C"), rr(-13, -10, 4, 1.6, 0.8), ctx.fill(), rr(10, -16, 4, 1.6, 0.8), ctx.fill(), rr(-6, -25, 3.4, 1.4, 0.7), ctx.fill());
      ((ctx.fillStyle = o), circ(2, -35, 5.4), (ctx.fillStyle = "rgba(255,255,255,.6)"), circ(0, -37, 1.6));
      ((ctx.strokeStyle = "#5A9A45"), (ctx.lineWidth = 1.6), ctx.beginPath(), ctx.moveTo(3, -40), ctx.quadraticCurveTo(6, -45, 10, -46), ctx.stroke());
      break;
    }
    case "antenna": {
      // opaska z dwiema sprężynkami-antenkami i świecącymi kulkami
      ((ctx.fillStyle = e), rr(-24, -5, 48, 8, 4), ctx.fill(), (ctx.fillStyle = "rgba(255,255,255,.3)"), rr(-22, -5, 44, 3, 1.5), ctx.fill());
      ((ctx.strokeStyle = e), (ctx.lineWidth = 2.4), (ctx.lineCap = "round"));
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(10 * s, -4);
        for (let k = 1; k <= 6; k++) ctx.lineTo(10 * s + 2.6 * s * k + (k % 2 ? 3 : -3), -4 - 4.4 * k);
        ctx.stroke();
        ((ctx.fillStyle = o), (ctx.globalAlpha = 0.35), circ(10 * s + 16 * s, -34, 9), (ctx.globalAlpha = 1));
        ((ctx.fillStyle = c), circ(10 * s + 16 * s, -34, 6), (ctx.fillStyle = "#FFFFFF"), circ(10 * s + 14 * s, -36, 1.8));
      }
      break;
    }
    case "goggles": {
      // skórzana czapka pilota z nausznikami i goglami na czole
      (i(25, 24, 2, e), (ctx.fillStyle = "#6E4530"), ell(-22, 4, 7, 11), ell(22, 4, 7, 11));
      ((ctx.fillStyle = "#A6755A"), ctx.beginPath(), ctx.ellipse(-6, -10, 10, 9, -0.3, Math.PI, 0), ctx.fill());
      ((ctx.fillStyle = "#3A2A2A"), rr(-24, -12, 48, 6, 3), ctx.fill());
      for (const x of [-10, 10]) ((ctx.fillStyle = o), circ(x, -10, 9), (ctx.fillStyle = c), circ(x, -10, 6.4), (ctx.fillStyle = "rgba(255,255,255,.8)"), ell(x - 2, -12.5, 2.6, 1.6, -0.5));
      ((ctx.fillStyle = o), rr(-2, -12, 4, 4, 1.5), ctx.fill());
      break;
    }
    case "galaxy": {
      // granatowa korona z gwiazdkami i planetą z pierścieniem nad środkiem
      ((ctx.fillStyle = e), ctx.beginPath(), ctx.moveTo(-23, -1), ctx.lineTo(-25, -22), ctx.lineTo(-13, -12), ctx.lineTo(0, -26), ctx.lineTo(13, -12), ctx.lineTo(25, -22), ctx.lineTo(23, -1), ctx.closePath(), ctx.fill());
      ((ctx.fillStyle = c), rr(-25, -6, 50, 8, 4), ctx.fill(), circ(-25, -22, 3), circ(25, -22, 3));
      ((ctx.fillStyle = "#FFFFFF"), circ(-14, -18, 1.2), circ(8, -16, 1), circ(16, -9, 1.3), circ(-6, -10, 0.9));
      ((ctx.strokeStyle = o), (ctx.lineWidth = 2.4), ctx.beginPath(), ctx.ellipse(0, -36, 15, 4, -0.25, Math.PI, 2 * Math.PI), ctx.stroke());
      ((ctx.fillStyle = c), circ(0, -36, 8), (ctx.fillStyle = "#D9952E"), ctx.beginPath(), ctx.arc(0, -36, 8, -1.2, 1.9), ctx.fill(), (ctx.fillStyle = "#FFFFFF"), circ(-3, -39, 1.6));
      ((ctx.strokeStyle = o), ctx.beginPath(), ctx.ellipse(0, -36, 15, 4, -0.25, 0, Math.PI), ctx.stroke());
      break;
    }
    case "capcrown": {
      // złota korona z pianką na obręczy i ziarnem kawy jak klejnot
      ((ctx.fillStyle = c), ctx.beginPath(), ctx.moveTo(-22, -2), ctx.lineTo(-24, -26), ctx.lineTo(-12, -14), ctx.lineTo(0, -32), ctx.lineTo(12, -14), ctx.lineTo(24, -26), ctx.lineTo(22, -2), ctx.closePath(), ctx.fill());
      ((ctx.fillStyle = e), ctx.beginPath(), ctx.moveTo(-22, -2), ctx.lineTo(-24, -26), ctx.lineTo(-12, -14), ctx.lineTo(0, -32), ctx.lineTo(-1, -2), ctx.closePath(), ctx.fill());
      ((ctx.fillStyle = o), rr(-25, -6, 50, 9, 4.5), ctx.fill(), circ(-16, -6, 5), circ(-4, -7, 5.4), circ(9, -6, 5), circ(19, -5, 4.4));
      ((ctx.fillStyle = "#FFFFFF"), circ(-6, -9, 2));
      ((ctx.fillStyle = "#E8455A"), circ(-24, -27, 3), circ(24, -27, 3), (ctx.fillStyle = "#8FD9F0"), circ(0, -33, 3.2));
      (ctx.save(), ctx.translate(0, -17), ctx.rotate(0.4), (ctx.fillStyle = "#8C5638"), ell(0, 0, 4, 5.6), (ctx.strokeStyle = "#5A3020"), (ctx.lineWidth = 1.4), ctx.beginPath(), ctx.moveTo(0, -4.4), ctx.quadraticCurveTo(2, 0, 0, 4.4), ctx.stroke(), ctx.restore());
      break;
    }
    case "pearl":
      for (let t = 0; t <= 8; t++) {
        const l = Math.PI * (1.1 + 0.1 * t);
        ((ctx.fillStyle = e), circ(26 * Math.cos(l), 8 + 22 * Math.sin(l), 3.3), (ctx.fillStyle = "#fff"), circ(26 * Math.cos(l) - 1, 7 + 22 * Math.sin(l), 1));
      }
      ((ctx.fillStyle = c), ctx.beginPath(), ctx.moveTo(0, -8), ctx.arc(0, -16, 11, 1.05 * Math.PI, 1.95 * Math.PI), ctx.closePath(), ctx.fill(), (ctx.fillStyle = e), circ(0, -18, 6), (ctx.fillStyle = o), circ(0, -18, 2.4), (ctx.fillStyle = "#fff"), circ(-2, -20, 1.4));
  }
}
function hatPos(t) {
  const l = HD[t] && HD[t].t;
  return "wreath" === l
    ? [110, 76]
    : "bow" === l || "pin" === l || "starfish" === l || "hub" === l || "flower" === l || "band" === l || "heart" === l || "clover" === l
      ? [114, 72]
      : [112, 80];
}
const HATS = {};
HDB.forEach((t) => (HATS[t[0]] = t[1]));
const hatItems = [
  { id: "wianek", x: 12, y: 748, got: !1 },
  { id: "kokardka", x: 348, y: 1468, got: !1 },
  { id: "zoladz", x: 150, y: 640, got: !1 },
];
let owned = [],
  wearing = null;
try {
  ((owned = JSON.parse(localStorage.getItem("fasolka_hats") || "[]")),
    (wearing = localStorage.getItem("fasolka_hat") || null));
} catch (t) {}
function saveHats() {
  try {
    (localStorage.setItem("fasolka_hats", JSON.stringify(owned)),
      localStorage.setItem("fasolka_hat", wearing || ""));
  } catch (t) {}
}
