// 32_grzyby_logika.js — Grzybna nieskończoność (BI=3): fizyka myszki, mechaniki grzybów, kamera z auto-przewijaniem,
// mgła zarodników, piętra, combo, serca, koniec biegu (updateGL, glTap, glKey, glMenuInfo)
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).
// ---------- pomocnicze ----------
function glCloudOn(p) {
  return (GL.t + p.ph) % 4.2 < 2.7;
}
function glSolid(p) {
  return "cloud" === p.k ? glCloudOn(p) : "eater" === p.k ? p.gulp <= 0 : !0;
}
function glCapY(o) {
  return "spring" === o.k ? o.p.y - 20 + 9 * o.ch : "boom" === o.k ? o.p.y - 17 : o.p.y - 22;
}
// czapki, na których można stać: sprężyna, eksplodujący grzyb (przed wybuchem), uśpiona trampolina
function glCapSolid(o) {
  return "spring" === o.k || ("boom" === o.k && "cd" !== o.st) || ("tramp" === o.k && !o.lit && !o.dead);
}
function glHurt(dir) {
  if (P.inv > 0 || GL.over || glShieldHit()) return;
  (GL.hearts--, (P.inv = 1.4), (P.vx = 260 * (dir || -P.face)), (P.vy = -330), (P.onG = !1), (P.plat = null), (P.stun = 0.35), (P.boost = 0));
  (burst(P.x + 12, P.y + 11, 14, "#E07AC8", 150, 260, 40), glSfx("hurt"), buzz(30), (GL.flash = CALM ? 0.1 : 0.35));
  GL.hearts <= 0 && glOver("hit");
}
function glPush(dir, vx, vy) {
  (GL.over || ((P.vx = dir * vx), (P.vy = vy), (P.onG = !1), (P.plat = null), (P.stun = 0.3), (P.boost = 0)));
}
function glComboEnd() {
  if (GL.combo >= 4) {
    const b = Math.floor(GL.combo / 4);
    ((GL.bonus += b), (GL.ch += b), ftx.push({ x: P.x + 12, y: P.y - 30, t: 0, s: `Combo ${GL.combo}! +${b} sera` }), glSfx("combo"));
  } else GL.combo >= 3 && !GL.over && glSfx("comboLost");
  ((GL.bestCombo = Math.max(GL.bestCombo, GL.combo)), (GL.combo = 0), (GL.comboT = 0));
}
function glLand(n) {
  const d = n - GL.lastN;
  (d >= 2 ? ((GL.combo += d), (GL.comboT = 3), GL.combo >= 3 && glSfx("comboUp", GL.combo)) : 0 !== d && GL.combo && glComboEnd(), (GL.lastN = n));
  GL.combo >= 3 && qEvt("glcombo", GL.combo);
  if (n > GL.fl) {
    const old = GL.fl;
    qEvt("glfloor", n);
    GL.fl = n;
    const z = glZone(n),
      b0 = GL.banner;
    z > GL.zone &&
      ((GL.zone = z), (GL.banner = { s: GL_ZONES[z].ico + " " + GL_ZONES[z].n, sub: "nowa strefa", t: 0 }), glSfx("zone"), buzz(20));
    const sk0 = Math.floor(n / GL_SKYF),
      sk = sk0 % GL_SKY.length;
    GL.banner === b0 &&
      sk0 > Math.floor(old / GL_SKYF) &&
      ((GL.banner = { s: glSkyIco(sk) + " " + GL_SKY[sk].n, sub: "piętro " + GL_SKYF * sk0, t: 0 }), glSfx("zone"));
    GL.banner === b0 && Math.floor(n / 10) > Math.floor(old / 10) && glSfx("ten");
    glMilestone(n, old);
    !GL.newBest && GLS.best > 0 && n > GLS.best && ((GL.newBest = 1), ftx.push({ x: P.x + 12, y: P.y - 30, t: 0, s: "Nowy rekord!" }), glSfx("record"));
    GL.started || n < 3 || ((GL.started = 1), glSfx("start"), tip("gl_go", "Grzybnia budzi się – ekran jedzie w górę. Nie daj się złapać mgle!"));
  }
}
function glOver(why) {
  if (GL.over) return;
  ((GL.over = 1),
    glComboEnd(),
    (GL.why = why),
    (GL.overT = 0),
    (P.dead = 1),
    burst(P.x + 12, P.y + 11, 22, "mist" === why ? "#D9C6FF" : "#B04E8A", 180, 300, 60),
    sfx("die"),
    buzz(50));
  setTimeout(() => glSfx("over"), 450);
  ((GLS.runs = (GLS.runs || 0) + 1), GL.fl > GLS.best && (GLS.best = GL.fl), (GLS.combo = Math.max(GLS.combo || 0, GL.bestCombo)), (GLS.stars = (GLS.stars || 0) + GL.stars), glSave());
  GL.ch > 0 && addCheese(GL.ch);
  rapGl(why);
}
function glRestart() {
  (glReset(), (playT = T));
}
function glToMenu() {
  (glReset(), openMenu("start"));
}

// ---------- główna aktualizacja ----------
function updateGL(t) {
  for (const l of ftx) l.t += t;
  for (; ftx.length && ftx[0].t > 1.2;) ftx.shift();
  if (menuOpen || popupOpen) return;
  ((GL.t += t), (parts = parts.filter((l) => (l.life -= t) > 0)));
  for (const l of parts) ((l.vy += l.g * t), (l.x += l.vx * t), (l.y += l.vy * t));
  (GL.flash > 0 && (GL.flash -= t), GL.banner && (GL.banner.t += t) > 3 && (GL.banner = null));
  GL.skyF += (GL.fl - GL.skyF) * Math.min(1, 1.2 * t);
  if (GL.over) return void (GL.overT += t);
  GL.started && (GL.rt += t);
  // ruch platform
  for (const p of GL.plats) {
    let nx = p.x,
      ny = p.y;
    "move" === p.k
      ? (nx = p.x0 + p.amp * Math.sin(GL.t * p.sp + p.ph))
      : "swing" === p.k &&
        ((p.a = p.am * Math.sin(GL.t * p.sp + p.ph)), (nx = p.ax + Math.sin(p.a) * p.len - p.w / 2), (ny = p.ay + Math.cos(p.a) * p.len));
    ((p.dx = nx - p.x), (p.dy = ny - p.y), (p.x = nx), (p.y = ny));
    "eater" === p.k && p.gulp > 0 && (p.gulp -= t);
    if ("cloud" === p.k) {
      const on = glCloudOn(p);
      p.on0 && !on && Math.abs(p.y - P.y) < 220 && glSfx("pop");
      p.on0 = on;
    }
  }
  for (const o of GL.objs) {
    o.sq = (o.sq || 0) * Math.max(0, 1 - 8 * t);
    if ("boom" === o.k && "idle" !== o.st && (o.tm -= t) <= 0) "fuse" === o.st ? glBoom(o) : ((o.st = "idle"), (o.tm = 0));
    "spring" === o.k && P.on !== o && ((o.ch = Math.max(0, o.ch - 3 * t)), (o.ov = 0));
  }
  glPlayer(t);
  if (GL.over) return;
  glHazards(t);
  glBalls(t);
  // ser
  const cx = P.x + P.w / 2,
    cy = P.y + P.h / 2;
  for (const c of GL.cheeses) {
    // magnes ze sklepiku przyciąga ser
    if (GL.mag && !c.got) {
      const dx = cx - c.x,
        dy = cy - c.y;
      Math.hypot(dx, dy) < GL_MAG_R && ((c.x += dx * Math.min(1, 7 * t)), (c.y += dy * Math.min(1, 7 * t)));
    }
    !c.got &&
      Math.abs(c.x - cx) < 17 &&
      Math.abs(c.y - cy) < 19 &&
      ((c.got = 1), GL.ch++, GL.chN++, burst(c.x, c.y, 10, "#FFE27A", 110, 150, 30), sfx("cheese"), buzz(10), (P.joy = 0.45));
  }
  (glExtrasUpdate(t), glShopUpd(t), glEvUpdate(t));
  // combo
  GL.comboT > 0 && (GL.comboT -= t) <= 0 && glComboEnd();
  // kamera: jedzie sama w górę (coraz szybciej), a gdy myszka jest wysoko – dogania ją
  // do ~490 piętra jak dawniej, potem dalej rośnie, ale łagodnie (pułap 140)
  GL.spd = GL.started ? Math.min(140, 22 + 0.15 * Math.min(GL.fl, 487) + 0.03 * Math.max(0, GL.fl - 487)) : 0;
  P.onG && P.plat && P.plat.glade && ((GL.spd *= 0.35), P.plat.hi || ((P.plat.hi = 1), glSfx("glade"))); // polana: chwila oddechu (i powitalny dzwonek)
  const tgt = P.y - 0.38 * VH;
  ((GL.cam -= GL.spd * t),
    tgt < GL.cam && (GL.cam += (tgt - GL.cam) * Math.min(1, 6 * t)),
    GL.started || (GL.cam = Math.min(-(VH - 110), tgt)),
    (camY = GL.cam),
    (mist.y = GL.cam + VH - 16));
  P.y + P.h > mist.y + 6 && glOver("mist");
  glGen();
  ((P.runPh += Math.abs(P.vx) * t * 0.09),
    (P.sq += (0 - P.sq) * Math.min(1, 12 * t)),
    P.joy > 0 && (P.joy = Math.max(0, P.joy - t)));
}

function glPlayer(t) {
  const e0 = (K.right || TK.right ? 1 : 0) - (K.left || TK.left ? 1 : 0),
    c = K.jump || TK.jump,
    e = P.stun > 0 ? 0 : e0;
  (P.stun > 0 && (P.stun -= t), P.inv > 0 && (P.inv -= t));
  let haze = 0,
    lift = 0;
  const pcx = P.x + P.w / 2,
    pcy = P.y + P.h / 2;
  for (const a of GL.airs)
    "haze" === a.k && Math.hypot(pcx - a.x, pcy - a.y) < a.r + 8
      ? (haze = 1)
      : "lift" === a.k && Math.abs(pcx - a.x) < a.w / 2 && P.y + P.h <= a.y0 + 2 && P.y + P.h > a.y1 && (lift = 1);
  const mx = haze ? 80 : 165;
  if (e) ((P.vx += e * ACC * t), (P.face = e));
  else {
    const l = (P.stun > 0 ? 300 : FR) * t;
    P.vx = Math.abs(P.vx) <= l ? 0 : P.vx - Math.sign(P.vx) * l;
  }
  P.vx = Math.max(-(P.stun > 0 ? 420 : mx), Math.min(P.stun > 0 ? 420 : mx, P.vx));
  P.onG && P.plat && ((P.x += P.plat.dx || 0), (P.y += P.plat.dy || 0));
  (K.jp && ((P.buf = 0.13), (K.jp = 0)), (P.buf -= t), (P.coy -= t), P.onG && (P.coy = 0.1));
  if (P.buf > 0 && P.coy > 0 && P.stun <= 0) {
    const sp = P.on && "spring" === P.on.k ? P.on : null;
    sp
      ? ((P.vy = -(600 + 540 * sp.ch)),
        (P.boost = 1),
        (sp.sq = 1),
        burst(P.x + 12, P.y + P.h, 10, "#F7A8D8", 120, 200, 10),
        glSfx("spring", sp.ch),
        (sp.ch = 0))
      : ((P.vy = JV * GL.jb), burst(P.x + 12, P.y + P.h, 6, "#F4F0E8", 60, 200, 10), sfx("jump"));
    ((P.buf = 0), (P.coy = 0), (P.onG = !1), (P.sq = -0.6), (P.on = null));
  }
  ((P.vy += G * t * (P.vy < 0 && !c && !P.boost ? 2.2 : 1) * glEvG(P.vy)), P.vy >= 0 && (P.boost = 0));
  if (lift) {
    (GL.lifting || glSfx("lift"), (P.vy -= 2700 * t), (P.vy = Math.max(P.vy, -500)), (P.boost = 1), tip("gl_lift", "Turkusowa chmura unosi w górę!"));
    Math.random() < 0.4 && parts.push({ x: pcx + 14 * (Math.random() - 0.5), y: P.y + P.h, vx: 0, vy: -80, life: 0.4, max: 0.4, c: "rgba(170,240,245,.85)", r: 2, g: 0 });
  }
  GL.lifting = lift;
  haze && (P.vy < 0 && (P.vy *= 1 - 2.6 * t), tip("gl_haze", "Szara mgiełka spowalnia – omijaj ją!"));
  ((P.vy = Math.min(P.vy, glEvVmax())), (P.x += P.vx * t + glEvWind(t)));
  const wl = 2,
    wr = W - P.w - 2;
  (P.x < wl && ((P.x = wl), (P.vx = Math.max(0, P.vx))), P.x > wr && ((P.x = wr), (P.vx = Math.min(0, P.vx))));
  const a = P.y + P.h,
    vy0 = P.vy;
  P.y += P.vy * t;
  const r = P.onG,
    x = P.plat,
    xo = P.on;
  ((P.onG = !1), (P.plat = null), (P.on = null));
  for (const p of GL.plats) {
    if (!glSolid(p) || P.vy < 0) continue;
    if (P.x + P.w <= p.x + 2 || P.x >= p.x + p.w - 2) continue;
    const top = p.y,
      eps = p === x ? 9 + Math.abs(p.dy) : 2 + Math.max(0, -p.dy);
    a <= top + eps && P.y + P.h >= top && ((P.y = top - P.h), (P.vy = 0), (P.onG = !0), (P.plat = p));
  }
  for (const o of GL.objs) {
    if (!glCapSolid(o) || P.vy < 0) continue;
    const cx = o.p.x + o.ox,
      top = glCapY(o);
    if (Math.abs(P.x + P.w / 2 - cx) > 17) continue;
    const eps = o === xo ? 10 + Math.abs(o.p.dy) : 3;
    a <= top + eps && P.y + P.h >= top - 1 && ((P.y = top - P.h), (P.vy = 0), (P.onG = !0), (P.plat = o.p), (P.on = o));
  }
  P.onG && !r && vy0 > 320 && ((P.sq = 0.5), burst(P.x + 12, P.y + P.h, 6, "#F4F0E8", 60, 200, 15), sfx("land"), buzz(8));
  if (P.onG && (!r || (x && P.plat.n !== x.n))) {
    glLand(P.plat.n);
    const p = P.plat;
    "fade" === p.k && tip("gl_fade", "Ta platforma świeci tylko przy świetlikach – zapamiętaj, gdzie jest!");
    "cloud" === p.k && tip("gl_cloud", "Chmura zarodników zaraz zniknie – skacz dalej!");
    "move" === p.k && tip("gl_move", "Wyspa płynie w bok – płyń razem z nią");
    "swing" === p.k && tip("gl_swing", "Huśtawka się kołysze – skacz w dobrym momencie");
    "eater" === p.k && tip("gl_eater", "Ten grzyb jest głodny! Nie stój na nim długo");
  }
  // trampoliny
  for (const o of GL.objs) {
    if ("tramp" !== o.k || o.dead || !o.lit || P.vy <= 0) continue;
    const cx = o.p.x + o.ox,
      cy = glCapY(o);
    if (Math.abs(P.x + P.w / 2 - cx) < 22 && a <= cy + 10 && P.y + P.h >= cy - 4) {
      ((P.vy = GL_TRV[o.str]), (P.boost = 1), (P.onG = !1), (P.plat = null), (P.on = null), (o.sq = 1), (P.sq = -0.7));
      (burst(cx, cy, 12, ["#9FE3F7", "#F7A8D8", "#FFE27A"][o.str], 130, 200, 30), glSfx("bounce", o.str), buzz(15));
      tip("gl_tramp", "Kolor grzyba to siła: błękitny słabo, różowy mocniej, złoty najwyżej!");
      "once" === o.mode && ((o.dead = 1), tip("gl_once", "Niektóre grzyby gasną po jednym skoku"));
    }
  }
  // stanie na czapkach
  const on = P.on;
  if (on && "tramp" === on.k) {
    (tip("gl_lazy", "Uśpiony grzyb – postój chwilę, a się obudzi!"), (on.arm += t));
    on.arm > 0.4 &&
      ((on.lit = 1),
      (P.vy = GL_TRV[on.str]),
      (P.boost = 1),
      (P.onG = !1),
      (P.plat = null),
      (P.on = null),
      (on.sq = 1),
      burst(on.p.x + on.ox, glCapY(on), 14, "#FFE27A", 140, 200, 30),
      glSfx("bounce", on.str));
  }
  if (on && "spring" === on.k) {
    (tip("gl_spring", "Grzyb sprężynowy: im dłużej stoisz, tym wyżej wybije – ale nie przesadź!"),
      (on.ch = Math.min(1, on.ch + t / 1.05)),
      on.ch >= 1 && (on.ov += t));
    on.ov > 0.65 &&
      ((on.ch = 0), (on.ov = 0), (on.sq = 1), glPush(Math.random() < 0.5 ? -1 : 1, 210, -430), glSfx("spring", 0.2));
  }
  if (on && "boom" === on.k && "idle" === on.st)
    ((on.st = "fuse"), (on.tm = 0.6), glSfx("fuse"), tip("gl_boom", "Wybuchowy grzyb! Zostań na nim – wyrzuci cię wysoko"));
  // pożerający grzyb
  for (const p of GL.plats)
    "eater" === p.k &&
      (P.onG && P.plat === p ? (p.st < 0.45 && p.st + t >= 0.45 && glSfx("gurgle"), (p.st += t)) : (p.st = Math.max(0, p.st - 2 * t)),
      p.st >= 1 &&
        ((p.st = 0),
        (p.gulp = 0.9),
        glSfx("chomp"),
        glHurt(0),
        GL.over || ((P.vy = -640), (P.boost = 1), (P.stun = 0.2), (P.vx = 0))));
  P.idle = P.onG && !e0 && !c ? (P.idle || 0) + t : 0;
}

function glBoom(o) {
  const cx = o.p.x + o.ox,
    cy = glCapY(o);
  ((o.st = "cd"), (o.tm = 2.6), (o.sq = 1), burst(cx, cy, 26, "#F59AD0", 220, 120, 30), burst(cx, cy, 12, "#FFF3A8", 160, 120, 30), glSfx("boom"), buzz(25));
  const dx = P.x + P.w / 2 - cx,
    dy = P.y + P.h - cy;
  P.on === o || (Math.abs(dx) < 22 && Math.abs(dy) < 12)
    ? ((P.vy = -1000), (P.boost = 1), (P.onG = !1), (P.plat = null), (P.on = null), (P.sq = -0.8))
    : Math.hypot(dx, dy) < 88 && glPush(dx < 0 ? -1 : 1, 300, -260);
}

function glHazards(t) {
  const pcx = P.x + P.w / 2,
    pcy = P.y + P.h / 2,
    feet = P.y + P.h;
  for (const o of GL.objs) {
    const cx = o.p.x + o.ox,
      y = o.p.y;
    if (Math.abs(y - pcy) > 160) continue;
    if ("poison" === o.k) {
      const c = (GL.t + o.ph) % 3.4;
      if (c > 2.55) {
        const rad = 12 + 34 * Math.min(1, (c - 2.55) / 0.3);
        (o.puffed || ((o.puffed = 1), glSfx("puff")),
          Math.hypot(pcx - cx, pcy - (y - 26)) < rad + 9 && (glHurt(pcx < cx ? -1 : 1), tip("gl_poison", "Trujący grzyb! Czerwona poświata = zaraz wypuści zarodniki")));
      } else o.puffed = 0;
    } else if ("snap" === o.k) {
      const c = (GL.t + o.ph) % 2.6;
      c > 1.85 && c < 2.35 && Math.abs(pcx - cx) < 20 && feet > y - 46 && P.y < y && (glHurt(pcx < cx ? -1 : 1), tip("gl_snap", "Kłapiąca roślina! Przebiegnij, gdy chowa głowę"));
      c > 1.85 && !o.sn && ((o.sn = 1), Math.abs(pcy - y) < 120 && glSfx("snap"));
      c < 1.85 && (o.sn = 0);
    } else if ("vine" === o.k) {
      const c = (GL.t + o.ph) % 3.6,
        p = o.p;
      if (c > 2.9) {
        const u = Math.min(1, (c - 2.9) / 0.18),
          len = (p.w * 0.85 + 10) * u,
          x0 = o.sd < 0 ? p.x - 6 : p.x + p.w + 6,
          x1 = x0 - o.sd * len;
        (o.lashed || ((o.lashed = 1), Math.abs(pcy - y) < 140 && glSfx("whip")),
          feet > y - 30 && P.y < y && pcx > Math.min(x0, x1) && pcx < Math.max(x0, x1) && (glPush(-o.sd, 330, -240), tip("gl_vine", "Pnącze błyska, zanim zaatakuje – podskocz!")));
      } else o.lashed = 0;
    }
  }
  for (const a of GL.airs)
    "swarm" === a.k &&
      ((a.x += a.vx * t),
      (a.x < 30 || a.x > W - 30) && ((a.vx *= -1), (a.x = Math.max(30, Math.min(W - 30, a.x)))),
      a.cd > 0 && (a.cd -= t),
      a.cd <= 0 &&
        Math.hypot(pcx - a.x, pcy - a.y) < 26 &&
        ((a.cd = 1), glPush(pcx < a.x ? -1 : 1, 200, -120), glSfx("buzz"), tip("gl_swarm", "Rój świetlików odpycha – ale też oświetla platformy")));
  // znikające platformy: świecą w swoim rytmie albo przy roju
  for (const p of GL.plats)
    if ("fade" === p.k) {
      let lit = Math.sin(GL.t * 1.25 + p.ph) > -0.1 ? 1 : 0;
      for (const a of GL.airs) "swarm" === a.k && Math.hypot(a.x - (p.x + p.w / 2), a.y - p.y) < 120 && (lit = 1);
      p.al += (lit - p.al) * Math.min(1, 5 * t);
    }
}

function glBalls(t) {
  // toczące się kolczaste zarodniki – od strefy „Serce grzybni”
  if (GL.fl >= GL_ZONES[4].f + 3 && (GL.ballT -= t) <= 0) {
    ((GL.ballT = glR(Math.max(2.2, 5 - GL.fl / 200), Math.max(3.5, 7.5 - GL.fl / 150))),
      GL.warns.push({ x: glR(30, W - 30), t: 0.9 }));
  }
  for (const w of GL.warns)
    (w.t -= t) <= 0 &&
      (GL.balls.push({ x: w.x, y: GL.cam - 24, vx: (Math.random() < 0.5 ? -1 : 1) * glR(60, 95), vy: 40, r: 12, rot: 0, on: 0 }),
      tip("gl_ball", "Kolczasty zarodnik spada! Czerwony znak u góry pokazuje gdzie"));
  GL.warns = GL.warns.filter((w) => w.t > 0);
  const pcx = P.x + P.w / 2,
    pcy = P.y + P.h / 2;
  for (const b of GL.balls) {
    const bot0 = b.y + b.r;
    ((b.vy += 900 * t), (b.x += b.vx * t), (b.y += b.vy * t), (b.rot += (b.vx * t) / b.r));
    (b.x < b.r || b.x > W - b.r) && ((b.vx *= -1), (b.x = Math.max(b.r, Math.min(W - b.r, b.x))));
    if (b.vy > 0)
      for (const p of GL.plats) {
        if (!glSolid(p) || b.x < p.x || b.x > p.x + p.w) continue;
        bot0 <= p.y + 3 && b.y + b.r >= p.y && ((b.y = p.y - b.r), (b.vy = 0), b.on || ((b.on = 1), glSfx("roll")));
      }
    Math.hypot(pcx - b.x, pcy - b.y) < b.r + 10 && glHurt(pcx < b.x ? -1 : 1);
  }
  GL.balls = GL.balls.filter((b) => b.y < GL.cam + VH + 80);
}

// ---------- ekran końca i menu ----------
function glTap(x, y) {
  if (GL.overT < 0.9) return;
  for (const b of GL.btns) if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) return void b.fn();
}
function glKey(e) {
  if (GL.overT < 0.9) return;
  "Enter" === e.code || "Space" === e.code
    ? (e.preventDefault(), glRestart())
    : ("Escape" !== e.code && "KeyM" !== e.code) || (e.preventDefault(), glToMenu());
}
function glMenuInfo() {
  for (const id of ["chalWrap", "rstWrap", "bMist", "modesIntro"]) $(id) && ($(id).style.display = "none");
  $("modesTD") && ($("modesTD").style.display = "");
  $("minfo").innerHTML =
    `<span class="tag">🏆 ${GLS.best} pięter</span>` +
    (GLS.combo ? `<span class="tag">🔗 combo ${GLS.combo}</span>` : "") +
    `<span class="tag">${ICO.hat}${discCount()}/${HATN}</span>`;
  // strefy w jednej kolumnie, pory dnia (co GL_SKYF pięter) w dwóch – lista mieści się bez przewijania
  menuSecSet(
    "Strefy grzybni",
    GL_ZONES.map((z) => `<div class="srow${GLS.best >= z.f && z.f > 0 ? " ok" : ""}"><span>${z.ico}</span>${z.n}<b>${z.f ? "od " + z.f : "start"}</b></div>`).join("") +
      `<div class="slbl">Pory dnia</div><div class="slist g2">` +
      GL_SKY.slice(1)
        .map((s, i) => {
          const f = GL_SKYF * (i + 1);
          return `<div class="srow${GLS.best >= f ? " ok" : ""}"><span>${glSkyIco(i + 1)}</span>${s.n}<b>${f}</b></div>`;
        })
        .join("") +
      `<div class="srow${GLS.best >= GL_SKYF * GL_SKY.length ? " ok" : ""}"><span>🔁</span>od nowa<b>${GL_SKYF * GL_SKY.length}</b></div></div>`,
  );
  menuHats([]); // czapki za rekord widać w Albumie – tu brak miejsca na trzeci rządek
  ($("mPackSub").textContent = "sera w plecaku");
}
3 === BI && glReset();
