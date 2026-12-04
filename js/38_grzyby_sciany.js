// 38_grzyby_sciany.js — Grzybna nieskończoność (BI=3): grube, porośnięte ściany po bokach jak w lawendowej wieży (glWalls):
// skalne półki z mchem, półki hub z grzybkami, zwisające kwitnące pnącza, wodospady świecących zarodników, okienka grzybowych domków,
// paprocie, latarnie i kryształy. Prawa ściana to lustrzane odbicie lewej (inne losowanie). Rysowane w tle – za wyspami i myszką.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// Styl: płasko, ostro, bez konturów – poświaty to półprzezroczyste koła.
// mieszanie kolorów w formacie "#rrggbb" albo "rgb(r,g,b)" (paleta nieba glSky zwraca rgb)
function glMixAny(a, b, u) {
  const P2 = (c) => ("#" === c[0] ? glHex(c) : c.slice(c.indexOf("(") + 1, -1).split(",").map(Number)),
    x = P2(a),
    y = P2(b);
  return "rgb(" + x.slice(0, 3).map((v, i) => Math.round(v + (y[i] - v) * u)).join(",") + ")";
}
function glWallEdge(y, off, lw, ph) {
  return lw + 7 * Math.sin((y - off) * 0.018 + ph) + 5 * Math.sin((y - off) * 0.047 + 2 * ph);
}
function glWalls(s) {
  const f = 0.8,
    off = -camY * f,
    th = 300,
    lw = OX + 22,
    g = s.glow,
    rockM = glMixAny(s.near, s.mid, 0.55),
    wall = glMixAny(s.near, "#0E0A26", 0.25 * g),
    rockL = glMixAny(s.near, s.hill, 0.6),
    zp = glZPal(GL.fl),
    moss = glMixAny(zp.wm, s.near, 0.35),
    mossL = glMixAny(zp.wmL, s.near, 0.3);
  for (const side of [-1, 1]) {
    const ph = side > 0 ? 2 : 0;
    (ctx.save(), side > 0 && (ctx.translate(VW, 0), ctx.scale(-1, 1)));
    // ściana
    ((ctx.fillStyle = wall), ctx.beginPath(), ctx.moveTo(0, -10));
    for (let y = -10; y <= VH + 20; y += 16) ctx.lineTo(glWallEdge(y, off, lw, ph), y);
    (ctx.lineTo(0, VH + 20), ctx.closePath(), ctx.fill());
    // jasny brzeg skały i mech na krawędzi – ściana odcina się od tła także nocą
    ((ctx.strokeStyle = rockL), (ctx.lineWidth = 3), ctx.beginPath());
    for (let y = -10; y <= VH + 20; y += 16) (y === -10 ? ctx.moveTo : ctx.lineTo).call(ctx, glWallEdge(y, off, lw, ph) - 1, y);
    ctx.stroke();
    ctx.fillStyle = moss;
    for (let k = Math.floor((-off - 40) / 46); k <= Math.floor((-off + VH + 40) / 46); k++) {
      const yy = off + 46 * k + 14 * Math.sin(k * 2.3);
      rng(500 + k)() < 0.55 && ell(glWallEdge(yy, off, lw, ph) - 3, yy, 4 + 2 * Math.sin(k), 9 + 4 * Math.cos(k), 0.15);
    }
    // jaśniejsze pasy skały wewnątrz (głębia)
    ((ctx.fillStyle = glA(rockM, 0.5)), ctx.beginPath(), ctx.moveTo(0, -10));
    for (let y = -10; y <= VH + 20; y += 16) ctx.lineTo(glWallEdge(y, off, lw, ph) - 12 - 4 * Math.sin((y - off) * 0.03), y);
    (ctx.lineTo(0, VH + 20), ctx.closePath(), ctx.fill());
    const i0 = Math.floor((-off - th) / th),
      i1 = Math.floor((-off + VH + th) / th);
    for (let i = i0; i <= i1; i++) {
      const r = rng(9100 + 23 * i + (side > 0 ? 7 : 0)),
        y = off + i * th + th * r(),
        ex = glWallEdge(y, off, lw, ph);
      // wodospad świecących zarodników z pęknięcia
      if (r() < 0.35) {
        const wx = ex - 8,
          y0 = y + 30,
          len = 110 + 60 * r();
        ((ctx.fillStyle = glA("#A8EEFF", 0.12 + 0.12 * g)), rr(wx - 5, y0, 10, len, 5), ctx.fill());
        ((ctx.fillStyle = glA("#C9F6FF", 0.35 + 0.3 * g)), rr(wx - 2, y0, 4, len, 2), ctx.fill());
        ctx.fillStyle = glA("#FFFFFF", 0.5 + 0.3 * g);
        for (let k = 0; k < 5; k++) {
          const u = (T * 0.7 + k / 5 + r()) % 1;
          rr(wx - 1, y0 + u * (len - 10), 2, 8, 1);
          ctx.fill();
        }
        ((ctx.fillStyle = glA("#C9F6FF", 0.3 + 0.2 * g)), ell(wx, y0 + len, 9 + Math.sin(5 * T + i), 3));
        ((ctx.fillStyle = wall), ell(wx, y0 - 2, 6, 4));
      }
      // okienko grzybowego domku w ścianie
      if (r() < 0.4) {
        const wx = ex - 14,
          wy = y + 150 + 40 * r(),
          fl = 0.9 + 0.1 * Math.sin(7 * T + i);
        ((ctx.fillStyle = `rgba(255,200,110,${(0.12 + 0.2 * g) * fl})`), circ(wx, wy, 16));
        ((ctx.fillStyle = GLC.woodD), circ(wx, wy, 8), (ctx.fillStyle = `rgba(255,210,122,${0.75 + 0.25 * g})`), circ(wx, wy, 6.2));
        ((ctx.fillStyle = GLC.woodD), ctx.fillRect(wx - 6.2, wy - 0.6, 12.4, 1.2), ctx.fillRect(wx - 0.6, wy - 6.2, 1.2, 12.4));
        ((ctx.fillStyle = glMixAny("#E0679F", s.near, 0.35)), ctx.beginPath(), ctx.ellipse(wx, wy - 9, 12, 5, 0, Math.PI, 0), ctx.fill());
      }
      // skalna półka z mchem
      const lx = ex - 3,
        lr = 9 + 5 * r(),
        ly = y;
      ((ctx.fillStyle = rockM), ell(lx - 4, ly + 6, lr, 9));
      ((ctx.fillStyle = rockL), ell(lx - 7, ly + 3, lr * 0.75, 5));
      ((ctx.fillStyle = moss), ell(lx - 3, ly - 1, lr + 1, 3.6));
      ((ctx.fillStyle = mossL), ell(lx - 6, ly - 2.4, lr * 0.5, 1.6));
      // na półce: grzybki albo paproć
      r() < 0.55
        ? (glTiny(lx - 2, ly - 3, GL_KC[Math.floor(4 * r())], 1), glTiny(lx + 6, ly - 3, GL_KC[Math.floor(4 * r())], 0.7))
        : fern(lx - 4, ly - 3, 18, -0.9 + 0.05 * Math.sin(T + i), moss);
      // kwitnące pnącze zwisające z półki
      if (r() < 0.6) {
        const vx = lx - 2 - 6 * r(),
          len = 26 + 22 * r();
        ((ctx.strokeStyle = moss), (ctx.lineWidth = 1.6), ctx.beginPath(), ctx.moveTo(vx, ly + 4), ctx.quadraticCurveTo(vx + 3 * Math.sin(1.2 * T + i), ly + len / 2, vx + 2, ly + len), ctx.stroke());
        wisteria(vx + 2, ly + len - 4, 16, glMixAny("#F7A8D8", s.near, 0.2), glMixAny("#C9A2F0", s.near, 0.2));
      }
      // półki hub na ścianie (świecą nocą)
      if (r() < 0.7) {
        const hx = glWallEdge(y + 90, off, lw, ph) - 2,
          hy = y + 90,
          c = GL_HUB[Math.floor(3 * r())];
        g > 0.1 && ((ctx.fillStyle = glA(c, 0.12 * g)), circ(hx + 4, hy + 6, 18));
        for (let k = 0; k < 3; k++) {
          const rw = 9 - 2.5 * k,
            yy = hy + 7 * k;
          ((ctx.fillStyle = c), ctx.beginPath(), ctx.ellipse(hx + rw * 0.35, yy, rw, 4, 0, Math.PI, 0), ctx.fill());
          ((ctx.fillStyle = "rgba(255,255,255,.5)"), ell(hx + rw * 0.25, yy - 2, rw * 0.5, 1));
        }
      }
      // paproć wystająca ze ściany
      r() < 0.5 && fern(glWallEdge(y + 210, off, lw, ph) - 4, y + 210, 22, -0.3 + 0.6 * r(), moss);
      // latarnia na wsporniku
      if (r() < 0.4) {
        const bx = glWallEdge(y + 60, off, lw, ph),
          lx2 = bx + 8,
          ly2 = y + 84;
        ((ctx.strokeStyle = GLC.woodD), (ctx.lineWidth = 3), ctx.beginPath(), ctx.moveTo(bx - 6, y + 58), ctx.lineTo(lx2 + 2, y + 58), ctx.stroke());
        ((ctx.strokeStyle = "#2C2154"), (ctx.lineWidth = 1.2), ctx.beginPath(), ctx.moveTo(lx2, y + 58), ctx.lineTo(lx2, ly2 - 9), ctx.stroke());
        const a = 0.25 + 0.75 * g,
          fl = 0.9 + 0.1 * Math.sin(9 * T + i);
        ((ctx.fillStyle = `rgba(255,190,90,${0.16 * a * fl})`), circ(lx2, ly2, 20), (ctx.fillStyle = `rgba(255,200,110,${0.22 * a})`), circ(lx2, ly2, 12));
        ((ctx.fillStyle = "#5B3A2E"), rr(lx2 - 5, ly2 - 9, 10, 3, 1.5), ctx.fill(), rr(lx2 - 4, ly2 + 6, 8, 3, 1.5), ctx.fill());
        ((ctx.fillStyle = "#FFC567"), rr(lx2 - 4, ly2 - 6, 8, 12, 3), ctx.fill(), (ctx.fillStyle = "#FFF1C2"), rr(lx2 - 1.8, ly2 - 3.5, 3.6, 7, 1.8), ctx.fill());
      }
      // kryształy w szczelinie
      r() < 0.35 && glCrystal(glWallEdge(y + 250, off, lw, ph) - 8, y + 250, 0.75, g);
    }
    ctx.restore();
  }
}
