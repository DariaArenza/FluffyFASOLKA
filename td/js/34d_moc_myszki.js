// 34d_moc_myszki.js — Little Bean Defense: „Obłok”, celowana moc myszki (lbd-0.9.90; wcześniej raz na falę zatrzymywał wszystkie stwory).
// Ładuje się za pokonane stwory (oblLad, woła tdHit w 25), zostaje między falami i zapisuje się z grą (TD.obl, 33e). Gotowa: dotknięcie przycisku, myszki
// albo klawisz M zaczyna celowanie (TD.cel). Czas wtedy zwalnia, a gracz przesuwa krąg i puszcza palec. Anulowanie: przycisk, puszczenie nad przyciskiem, Esc, M.
// Dotyk: 99_start (OBL_P – palec, który celuje), klawisze: tdKey (27). Uderzenie: oblUderz(x, y) → obłok spada (TD.spad) → oblTraf.
const OBL_R = 78, // zasięg uderzenia
  OBL_S = 3, // na ile sekund zatrzymuje
  OBL_SB = 2, // bossa krócej, bo obłok może paść kilka razy w fali
  OBL_D = 0.06, // jaką część zdrowia zabiera
  OBL_DB = 0.015, // bossowi
  OBL_LOT = 0.3, // ile s spada
  OBL_WOLNO = 0.25; // tempo gry w czasie celowania
// Ile stworów trzeba pokonać na jedno uderzenie: do 20. fali stworów przybywa, dalej jest ich mniej, za to są silne
const oblNa = () => (TD.wave > 20 ? 20 : 12 + TD.wave);
const oblMax = () => (tdDrz("mysz2") ? 2 : 1); // „Drugi obłok” (33d): zapas na dwa
const oblGotowa = () => TD.obl >= 1;
const oblIle = () => Math.max(1, Math.ceil((1 - (TD.obl % 1)) * oblNa() - 1e-6)); // ilu stworów brakuje
const OBL_P = { id: null, btn: 0, x: 0, y: 0 }; // palec, który celuje; btn – zaczął na przycisku i jeszcze się nie ruszył
// Pokonany stwór ładuje moc; boss liczy się za pięć
function oblLad(e) {
  const p = TD.obl;
  TD.obl = Math.min(oblMax(), p + (TD_EN[e.t].boss ? 5 : 1) / oblNa());
  if (Math.floor(TD.obl + 1e-6) <= Math.floor(p + 1e-6)) return;
  TD.obl = Math.max(TD.obl, Math.floor(TD.obl + 1e-6)); // bez błędów zaokrąglenia
  TD.oblT = T; // błysk przycisku
  tdSfx("ready");
  if (oblRada()) tdMsg("Obłok gotowy! Dotknij „Obłok” i wskaż, gdzie ma spaść", 4);
}
// Czy pokazywać podpowiedzi o obłoku (do pierwszego uderzenia)
function oblRada() {
  try {
    return TD_TIPS && !localStorage.getItem("lbd_td_cel");
  } catch (err) {
    return false;
  }
}

// ---------- celowanie ----------
// Dotknięcie przycisku albo myszki, klawisz M
function oblCeluj() {
  if (TD.cel) return oblAnuluj();
  if (TD.mode !== "wave" || TD.spad) return;
  if (!oblGotowa()) {
    const n = oblIle();
    return void (tdSfx("nope"), tdMsg(n === 1 ? "Obłok się ładuje: pokonaj jeszcze jednego stwora" : `Obłok się ładuje: do pokonania zostało ${n}`, 1.6));
  }
  TD.menu = TD.merge = TD.wce = null;
  TD.cel = { x: 0, y: 0, sx: VW / 2, sy: VH / 2 };
  oblMiejsce();
  tdSfx("tap");
}
function oblAnuluj() {
  if (!TD.cel) return;
  TD.cel = null;
  OBL_P.id = null;
  tdSfx("tap");
}
// Cel z ekranu na mapę; krąg nie wychodzi poza mapę
function oblMiejsce() {
  const c = TD.cel,
    f = tdTf();
  c.x = Math.max(0, Math.min(TD_W, (c.sx - f.mx) / f.sc));
  c.y = Math.max(0, Math.min(TD_H, (c.sy - f.my) / f.sc));
}
function oblWskaz(sx, sy) {
  if (!TD.cel) return;
  TD.cel.sx = sx;
  TD.cel.sy = sy;
  oblMiejsce();
}
// Co klatkę (updateTD): palec przy brzegu ekranu przesuwa mapę
function oblCelTick(dt) {
  const c = TD.cel;
  if (!c) return;
  if (TD.mode !== "wave" || TD.menu) return void ((TD.cel = null), (OBL_P.id = null));
  if ((OBL_P.id !== null && !OBL_P.btn) || c.kl > 0) {
    const v = 260 * dt,
      s = (p, max, a, b) => (p < a ? v : p > max - b ? -v : 0);
    tdCamDrag(s(c.sx, VW, 44, 44), s(c.sy, VH, 48, 56));
  }
  c.kl = Math.max(0, (c.kl || 0) - dt);
  oblMiejsce();
}
// Klawisze w czasie celowania; true – klawisz zajęty
function oblKey(k) {
  const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k],
    c = TD.cel;
  if (d) {
    oblWskaz(Math.max(20, Math.min(VW - 20, c.sx + 16 * d[0])), Math.max(20, Math.min(VH - 20, c.sy + 16 * d[1])));
    c.kl = 0.15;
  } else if (k === "Enter" || k === "Space") oblUderz(c.x, c.y);
  else if (k === "Escape" || k === "KeyP" || k === "KeyM") oblAnuluj();
  else return false;
  return true;
}
// Puszczenie palca: nad przyciskami anuluje, na mapie uderza
function oblPusc(x, y) {
  if (!TD.cel) return;
  if (lbdOnUi(x, y)) return oblAnuluj();
  oblWskaz(x, y);
  oblUderz(TD.cel.x, TD.cel.y);
}

// ---------- uderzenie ----------
const oblCele = (x, y) => TD.enemies.filter((e) => e.hp > 0 && Math.hypot(e.x - x, e.y - y) <= OBL_R + 0.5 * TD_EN[e.t].r);
function oblUderz(x, y) {
  TD.cel = null;
  OBL_P.id = null;
  if (TD.mode !== "wave" || TD.spad || !oblGotowa()) return;
  TD.obl -= 1;
  TD.spad = { x, y, t: 0 };
  TD.joy = 1.5;
  try {
    localStorage.setItem("lbd_td_cel", "1");
  } catch (err) {}
  rapTd("power");
  tdSfx("power");
}
// Lot obłoku trwa tyle samo przy każdej prędkości gry (tdSim, 25)
function oblSpadTick(dt) {
  const s = TD.spad;
  if (!s || (s.t += dt / (TD.speed || 1)) < OBL_LOT) return;
  TD.spad = null;
  oblTraf(s.x, s.y);
}
function oblTraf(x, y) {
  const cele = oblCele(x, y),
    deszcz = tdDrz("mysz4"); // „Deszcz gwiazd” (33d)
  TD.rings.push({ k: "obl", x, y, r: OBL_R, gw: deszcz, t: 0, max: 0.9 });
  if (!CALM) TD.wstrz = 0.3;
  if (cele.length && kar("serce") && !TD.serF) {
    // karta „Miękki obłok” (34b): raz na falę
    TD.serF = 1;
    if (TD.lives < TD.L.lives) ((TD.lives += 1), tdText(x, y - 34, "+1 życie", "#FFC2D6"));
  }
  for (const e of cele) {
    const boss = TD_EN[e.t].boss;
    e.freeze = Math.max(e.freeze || 0, boss ? OBL_SB : OBL_S);
    TD_WTOR++;
    tdHit(e, (boss ? OBL_DB + (deszcz ? 0.04 : 0) : OBL_D + (deszcz ? 0.15 : 0)) * e.max, true);
    TD_WTOR--;
    tdFx(e.x, e.y, "#FFF0B0", CALM ? 2 : 4, true);
  }
  if (!cele.length) tdText(x, y - 14, "Pudło!", "#FFFFFF");
  else if (cele.length > 1) tdText(x, y - 56, `Trafione: ${cele.length}`, "#FFFFFF");
}

// ---------- rysunek na mapie ----------
// Krąg celowania pod stworami
function oblRysPod() {
  const c = TD.cel,
    s = TD.spad;
  if (s) {
    // cień spadającego obłoku
    const p = s.t / OBL_LOT;
    ctx.fillStyle = `rgba(58,46,110,${0.1 + 0.16 * p})`;
    ell(s.x, s.y + 4, OBL_R * (0.35 + 0.6 * p), OBL_R * (0.24 + 0.4 * p));
  }
  if (!c) return;
  const g = ctx.createRadialGradient(c.x, c.y, OBL_R * 0.25, c.x, c.y, OBL_R);
  g.addColorStop(0, "rgba(255,255,255,.12)");
  g.addColorStop(0.75, "rgba(196,176,255,.3)");
  g.addColorStop(1, "rgba(143,115,214,.5)");
  ctx.fillStyle = g;
  circ(c.x, c.y, OBL_R);
  const kolo = (r, w, col) => {
    ctx.lineWidth = w;
    ctx.strokeStyle = col;
    ctx.beginPath();
    ctx.arc(c.x, c.y, r, 0, 6.283);
    ctx.stroke();
  };
  kolo(OBL_R, 5, "rgba(95,69,166,.45)");
  kolo(OBL_R, 2.6, "#FFFFFF");
  // przeszycie, które powoli się obraca
  ctx.save();
  ctx.setLineDash([7, 6]);
  ctx.lineDashOffset = CALM ? 0 : -14 * T;
  kolo(OBL_R - 7, 1.6, "rgba(255,255,255,.8)");
  ctx.restore();
}
// Nad stworami: gwiazdki nad trafionymi i obłok w środku; potem spadający obłok
function oblRysNad() {
  const c = TD.cel,
    s = TD.spad;
  if (c) {
    for (const e of oblCele(c.x, c.y)) {
      const d = TD_EN[e.t],
        y = e.y - (d.fly || 0) - d.r - (d.top || 8) - 5;
      ctx.fillStyle = "#5F45A6";
      tdStar(e.x, y, 6.4);
      ctx.fillStyle = "#FFD95E";
      tdStar(e.x, y, 4.4);
    }
    ctx.save();
    ctx.globalAlpha = 0.9;
    skyEnPuff(c.x, c.y - 2, 13, "#FFFFFF", "#BFA9EE");
    ctx.restore();
  }
  if (s) {
    const p = s.t / OBL_LOT,
      h = CALM ? 0 : 230 * (1 - p * p);
    ctx.save();
    ctx.globalAlpha = CALM ? p : 1;
    if (!CALM) {
      // smugi pędu
      ctx.lineCap = "round";
      ctx.strokeStyle = "rgba(255,255,255,.75)";
      ctx.lineWidth = 3;
      for (const [dx, l] of [
        [-30, 46],
        [-11, 70],
        [11, 60],
        [30, 42],
      ]) {
        ctx.beginPath();
        ctx.moveTo(s.x + dx, s.y - h - 34);
        ctx.lineTo(s.x + dx, s.y - h - 34 - l * p);
        ctx.stroke();
      }
    }
    skyEnPuff(s.x, s.y - h - 8, 46, "#FFFFFF", "#C9B8F2");
    ctx.fillStyle = "#FFE27A";
    tdStar(s.x, s.y - h - 12, 11);
    ctx.restore();
  }
}
// Uderzenie: rozpłaszczony obłok, fala do brzegu zasięgu, kłębki i gwiazdki rozsypane w krąg
SKY_RING.obl = (g, p) => {
  const o = 1 - (1 - p) ** 3,
    a = 1 - p;
  ctx.save();
  if (p < 0.25 && !CALM) {
    ctx.fillStyle = `rgba(255,250,225,${0.75 * (1 - p / 0.25)})`;
    circ(g.x, g.y, g.r * (0.55 + 1.6 * p));
  }
  ctx.fillStyle = `rgba(226,214,255,${0.4 * a})`;
  circ(g.x, g.y, g.r * o);
  for (const [k, w, c] of [
    [1, 7, "255,255,255"],
    [0.72, 4, "255,226,122"],
  ]) {
    ctx.strokeStyle = `rgba(${c},${a})`;
    ctx.lineWidth = w * a + 0.5;
    ctx.beginPath();
    ctx.arc(g.x, g.y, g.r * o * k, 0, 6.283);
    ctx.stroke();
  }
  ctx.globalAlpha *= Math.min(1, 1.6 * a);
  if (!CALM)
    for (let i = 0; i < 10; i++) {
      const b = 0.628 * i + 0.2,
        r = g.r * (0.25 + 0.75 * o);
      skyEnPuff(g.x + r * Math.cos(b), g.y + r * Math.sin(b), (i % 2 ? 13 : 17) * (1 - 0.6 * p), "#FFFFFF", "#CFC0F4");
      ctx.fillStyle = i % 2 ? "#FFE27A" : "#F6B8DC";
      tdStar(g.x + 1.12 * r * Math.cos(b + 0.31), g.y + 1.12 * r * Math.sin(b + 0.31) - 26 * Math.sin(Math.PI * p), 7 * a + 1);
    }
  // „Deszcz gwiazd”: gwiazdki spadają na cały krąg
  if (g.gw)
    for (let i = 0; i < 9; i++) {
      const b = 2.4 * i,
        r = g.r * 0.92 * Math.sqrt((i + 0.5) / 9),
        q = CALM ? 1 : Math.min(1, p / (0.3 + 0.05 * i));
      ctx.fillStyle = "#FFD95E";
      tdStar(g.x + r * Math.cos(b) + 40 * (1 - q), g.y + r * Math.sin(b) - 150 * (1 - q), 8);
    }
  ctx.translate(g.x, g.y - 6);
  ctx.scale(1 + 0.5 * o, 1 - 0.4 * o);
  skyEnPuff(0, 0, 44, "#FFFFFF", "#CFC0F4");
  ctx.restore();
};
// Drżenie mapy po uderzeniu (drawTD, 26c)
const oblWstrz = () => (TD.wstrz > 0 ? 14 * TD.wstrz * Math.sin(70 * TD.wstrz) : 0);
// Pasek ładowania pod myszką i obłoczek nad głową, gdy moc jest gotowa (tdGuard, 26a)
function oblMysz(x, y) {
  const g = oblGotowa(),
    fala = TD.mode === "wave";
  if (!fala && TD.mode !== "build") return;
  if (g && fala) {
    const p = CALM ? 0.5 : 0.5 + 0.5 * Math.sin(4 * T);
    ctx.fillStyle = `rgba(255,236,160,${0.24 + 0.14 * p})`;
    circ(x, y - 10, 22 + 2 * p);
    ctx.strokeStyle = `rgba(255,255,255,${0.6 + 0.35 * p})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y - 10, 22 + 2 * p, 0, 6.283);
    ctx.stroke();
    skyEnPuff(x, y - 40 - 2 * p, 9, "#FFFFFF", "#CFC0F4");
    ctx.fillStyle = "#FFD95E";
    tdStar(x, y - 41 - 2 * p, 3.6);
  }
  const w = 38;
  ctx.fillStyle = "#5F45A6";
  rr(x - w / 2 - 2, y + 7, w + 4, 9, 4.5);
  ctx.fill();
  ctx.fillStyle = "#F3EDFD";
  rr(x - w / 2, y + 9, w, 5, 2.5);
  ctx.fill();
  const q = g ? 1 : TD.obl;
  if (q > 0.02) {
    ctx.fillStyle = g ? "#FFCB47" : "#A98BEA";
    rr(x - w / 2, y + 9, Math.max(5, w * q), 5, 2.5);
    ctx.fill();
  }
}

// ---------- przycisk w prawym dolnym rogu ----------
// Tabliczka z napisem i okrągły medalion z obłokiem; obwódka medalionu to pasek ładowania
function oblBtn(x, y, w, h) {
  const g = oblGotowa(),
    cel = !!TD.cel,
    blysk = CALM ? 0 : Math.max(0, 1 - (T - (TD.oblT || -9)) / 0.6),
    p = CALM ? 0.5 : 0.5 + 0.5 * Math.sin(4 * T),
    R = 26 + 3 * blysk,
    cx = x + w - 27,
    cy = y + h - 27,
    q = TD.obl >= oblMax() ? 1 : TD.obl % 1; // postęp do następnego
  tdBtn(x, y, w, h, "", oblCeluj, cel ? { soft: 1 } : g ? { violet: 1 } : {});
  // medalion wystaje nad tabliczkę
  TDui.push({ x: cx - R, y: cy - R, w: 2 * R, h: 2 * R, fn: oblCeluj });
  if (g && !cel) {
    ctx.fillStyle = `rgba(255,214,94,${0.3 + 0.25 * p})`;
    circ(cx, cy, R + 4 + 2 * p);
  }
  uiMedal(cx, cy, R, q, q >= 1 ? "#FFC43D" : "#9C7FE3", cel ? "#FBE3EB" : g ? "#8F73D6" : "#EDE5FA");
  if (cel) uiIco("close", cx, cy, 1, TDUI.warn);
  else {
    skyEnPuff(cx, cy + 1, 13, g ? "#FFFFFF" : "#CDBFEC", g ? "#CFC0F4" : "#B7A6DF");
    if (g) ((ctx.fillStyle = "#FFD95E"), tdStar(cx, cy, 5));
  }
  const napis = (a, b, c1, c2) => uiDwa(a, b, x, y, w, c1, c2);
  if (cel) napis("Anuluj", "obłok", TDUI.warn, TDUI.sub);
  else if (g) napis("Obłok", TD.obl >= 2 ? "gotowe 2" : "gotowy!", "#fff", "#F0E8FF");
  else napis("Obłok", `jeszcze ${oblIle()}`, TDUI.title, TDUI.sub);
}
// Podpowiedź w czasie celowania
function oblPodp() {
  if (!TD.cel) return false;
  uiDymek("Przesuń krąg i puść, aby uderzyć", VH - 44); // na dole, żeby nie zasłaniał celu
  return true;
}
