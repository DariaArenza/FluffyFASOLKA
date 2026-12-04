// 31b_grzyby_zbiory.js — Grzybna nieskończoność (BI=3): rzeczy do zbierania i mieszkańcy wysp.
// Zarodniki w łukach między wyspami (GL_SPORE_CH = 1 ser), złoty grzyb (+1 serce), gwiazdka piętra co 50 pięter (świeci tylko w combo),
// ślimaki i ćmy (GL.crit), polana-przystanek co 100 pięter (p.glade, wolniejsza kamera), czapki za rekord pięter (GL_HATS).
// Musi być przed 32_grzyby_logika.js, bo glReset() startuje od razu przy wczytaniu i woła glExtras z generatora.
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
const GL_SPORE_CH = 10;
const GL_HATS = [
  { f: 100, id: "gl_kapelusik" },
  { f: 250, id: "gl_huba" },
  { f: 500, id: "gl_korona" },
];

// ---------- generowanie (wołane z glRow) ----------
function glExtras(p, pv, k, n, hz) {
  // łuk zarodników po trasie skoku z poprzedniej (nieruchomej) wyspy – podpowiada, gdzie skakać
  if ("isle" === p.k && !pv.big && n > 2 && ("isle" === pv.k || "ground" === pv.k) && Math.random() < 0.38) {
    const x0 = Math.max(pv.x + 14, Math.min(pv.x + pv.w - 14, p.x + p.w / 2)),
      x1 = Math.max(p.x + 14, Math.min(p.x + p.w - 14, x0)),
      y0 = pv.y,
      y1 = p.y;
    for (const u of [0.22, 0.4, 0.58, 0.76])
      GL.picks.push({ k: "spore", x: x0 + (x1 - x0) * u, y: y0 + (y1 - y0) * u - 16 - 30 * Math.sin(Math.PI * u), got: 0, ph: 6 * Math.random() });
  }
  // złoty grzyb: rzadki, leczy
  if ("isle" === k && n > 15 && Math.random() < 0.04) {
    let ox = glR(16, p.w - 16);
    hz >= 0 && Math.abs(ox - hz) < 30 && (ox = hz < p.w / 2 ? p.w - 16 : 16);
    GL.picks.push({ k: "gold", p, ox, got: 0, ph: 6 * Math.random() });
  }
  // gwiazdka piętra co 50 pięter
  n % 50 == 0 && GL.picks.push({ k: "star", x: p.x + p.w / 2, y: p.y - 50, got: 0, ph: 0 });
  // mieszkańcy: ślimak (szerokie, spokojne wyspy) i ćma
  if ("isle" === k && hz < 0 && p.w >= 96 && n > 5 && Math.random() < 0.14) {
    const d = Math.random() < 0.5 ? -1 : 1;
    GL.crit.push({ k: "snail", p, ox: glR(20, p.w - 20), d, hid: 0, ph: 6 * Math.random() });
  } else if (("isle" === k || "tramp" === k) && n > 3 && Math.random() < 0.15) {
    let ox = Math.random() < 0.5 ? glR(10, p.w * 0.3) : glR(p.w * 0.7, p.w - 10);
    GL.crit.push({ k: "moth", p, ox, fly: 0, x: 0, y: 0, vx: 0, ph: 6 * Math.random(), c: Math.floor(3 * Math.random()) });
  }
}
// polana co 100 pięter – szeroka, spokojna wyspa z grzybowym domkiem
function glGladeRow(n, y) {
  const w = 236,
    x = Math.max(10, Math.min(W - 10 - w, (W - w) / 2 + glR(-40, 40)));
  return glPlat("isle", x, y, w, n, { glade: 1, house: Math.random() < 0.5 ? -1 : 1 });
}

// ---------- aktualizacja (wołana z updateGL) ----------
function glExtrasUpdate(t) {
  const pcx = P.x + P.w / 2,
    pcy = P.y + P.h / 2;
  for (const c of GL.picks) {
    if (c.got) continue;
    // magnes ze sklepiku przyciąga zarodniki
    if (GL.mag && "spore" === c.k) {
      const dx = pcx - c.x,
        dy = pcy - c.y;
      Math.hypot(dx, dy) < GL_MAG_R && ((c.x += dx * Math.min(1, 7 * t)), (c.y += dy * Math.min(1, 7 * t)));
    }
    const x = c.p ? c.p.x + c.ox : c.x,
      y = c.p ? c.p.y - 10 : c.y;
    if ("star" === c.k) {
      c.lit = GL.combo >= 2;
      Math.abs(pcy - y) < 120 && tip("gl_star", "Gwiazdka piętra świeci tylko w combo – przeskocz kilka pięter naraz i złap ją!");
      if (!c.lit) continue;
    }
    if (Math.abs(x - pcx) > 17 || Math.abs(y - pcy) > 19) continue;
    c.got = 1;
    if ("spore" === c.k) {
      GL.sp++;
      qEvt("spore", 1);
      burst(x, y, 6, "#A8EEFF", 80, 100, 20);
      glSfx("spore", GL.sp % GL_SPORE_CH);
      GL.sp % GL_SPORE_CH == 0 && (GL.ch++, ftx.push({ x: pcx, y: P.y - 30, t: 0, s: GL_SPORE_CH + " zarodników = +1 ser" }), sfx("cheese"));
      tip("gl_spore", "Świecące zarodniki pokazują trasę skoku. Co " + GL_SPORE_CH + " = +1 ser!");
    } else if ("gold" === c.k) {
      GL.gold++;
      GL.hearts < GL_HEARTS
        ? (GL.hearts++, ftx.push({ x: pcx, y: P.y - 30, t: 0, s: "+1 serce" }))
        : ((GL.ch += 3), ftx.push({ x: pcx, y: P.y - 30, t: 0, s: "+3 sera" }));
      (burst(x, y, 16, "#FFD45E", 140, 160, 30), glSfx("gold"), buzz(15), (P.joy = 0.8));
      tip("gl_gold", "Złoty grzyb leczy jedno serce (przy pełnych – daje ser)");
    } else {
      ((GL.stars++), (GL.ch += 5), ftx.push({ x: pcx, y: P.y - 30, t: 0, s: "Gwiazdka! +5 sera" }));
      (burst(x, y, 22, "#FFE27A", 180, 160, 40), glSfx("star"), buzz(20), (P.joy = 1));
    }
  }
  // mieszkańcy
  for (const c of GL.crit) {
    const p = c.p;
    if ("gmoth" === c.k) glGMothUpd(c, t);
    else if ("snail" === c.k) {
      if (c.hid > 0) {
        c.hid -= t;
        continue;
      }
      ((c.ox += c.d * 5 * t), (c.ox < 14 || c.ox > p.w - 14) && ((c.d *= -1), (c.ox = Math.max(14, Math.min(p.w - 14, c.ox)))));
      // myszka wpada na ślimaka: chowa się w skorupce i lekko ją odpycha
      P.onG && P.plat === p && Math.abs(pcx - (p.x + c.ox)) < 13 &&
        ((c.hid = 2.4), (P.vx = (pcx < p.x + c.ox ? -1 : 1) * 150), glSfx("pop"), tip("gl_snail", "Ślimak chowa się w skorupce i lekko odpycha – nic się nie stało!"));
    } else if (c.fly) {
      ((c.vx += 60 * Math.sin(3 * GL.t + c.ph) * t), (c.x += c.vx * t), (c.y -= 55 * t), (c.fly += t));
    } else {
      const mx = p.x + c.ox,
        my = p.y - 4;
      Math.abs(pcx - mx) < 50 && Math.abs(pcy - my) < 40 &&
        ((c.fly = 0.01), (c.x = mx), (c.y = my), (c.vx = (mx < pcx ? -1 : 1) * 45), glSfx("flutter"));
    }
  }
  GL.crit = GL.crit.filter((c) => !c.got && (c.fly ? c.y > GL.cam - 60 && c.fly < 8 : GL.plats.includes(c.p)));
}
// kamienie milowe pięter: czapki za rekord
function glMilestone(n, old) {
  for (const h of GL_HATS)
    if (old < h.f && n >= h.f && HD[h.id] && !HS.disc[h.id]) {
      (giveHat(h.id), GL.hats.push(h.id), (P.blush = 3), (P.blushK = 0.7));
      ((GL.banner = { s: "🎩 " + HD[h.id].n, sub: "nowa czapka za " + h.f + " pięter!", t: 0 }), glSfx("record"), buzz(30));
    }
}
