// edytor.js – edytor ozdób mapy nieba (Little Bean Defense). Otwierany jako td/edytor.html, gra go nie ładuje.
// Rozstawianie ozdób z 28e i rysowanie prostych kształtów; wynik to kod pola sky.deco mapy (przycisk „Kod”).
// Elementy rysuje ta sama funkcja co gra (skyDecoItem w 28e), więc w grze wyglądają identycznie.
(() => {
  const LV = 0, // mapa 1 „Podniebne wyspy”
    KEY = "lbd_edytor_niebo1",
    MW = 960,
    MH = 540,
    PAD = 60; // zapas wokół mapy w edytorze
  const E = $("ed"),
    ex = E.getContext("2d");
  const NAMES = {
    bush: "Krzak",
    sakura: "Sakura",
    lupin: "Łubiny",
    daisies: "Stokrotki",
    pinwheel: "Wiatraczek",
    flag: "Flaga",
    ruin0: "Ruiny – 2 łuki",
    ruin1: "Ruina – 1 łuk",
    gazebo: "Altana",
    crystals: "Kryształy",
    balloon: "Balon",
    ell: "Koło",
    rect: "Prostokąt",
    poly: "Wielokąt",
    line: "Linia",
  };
  // przybliżone ramki ozdób do zaznaczania: [x, y, szer, wys] w skali 1, punkt (0,0) = podstawa
  const BOX = {
    bush: [-20, -24, 40, 27],
    sakura: [-30, -60, 60, 63],
    lupin: [-12, -37, 24, 39],
    daisies: [-14, -12, 28, 13],
    pinwheel: [-15, -48, 30, 50],
    flag: [-4, -32, 24, 34],
    ruin0: [-34, -56, 72, 58],
    ruin1: [-18, -42, 46, 44],
    gazebo: [-32, -92, 64, 94],
    crystals: [-12, -22, 24, 24],
    balloon: [-25, -46, 50, 67],
  };
  const COLORS = [
    "#B6D277", "#A8C76B", "#86A852", "#7DB255", "#649A45",
    "#868CCC", "#9AA0DA", "#7378BA",
    "#F3B2DC", "#E393C8", "#A98DE3", "#C8B4F2",
    "#F3EBDD", "#D9CCB6", "#FFFFFF",
    "#F7D45C", "#E6B53A", "#A6E1FA", "#73C0EF", "#7C6672",
  ];

  // ---------- stan ----------
  let items = [],
    sel = -1,
    tool = "select",
    decoKind = "bush",
    color = "#7DB255",
    layerNew = 0,
    undo = [],
    draft = null, // kształt w trakcie rysowania
    z = 1,
    ox = 0,
    oy = 0;
  function load() {
    try {
      const s = localStorage.getItem(KEY);
      if (s) return JSON.parse(s);
    } catch (e) {}
    return JSON.parse(JSON.stringify(TD_LEVELS[LV].sky.deco || []));
  }
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch (e) {}
  }
  function snap() {
    undo.push(JSON.stringify(items));
    if (undo.length > 60) undo.shift();
  }
  items = load();

  // ---------- tło: mapa z gry bez ozdób ----------
  let bg = null;
  function buildBg() {
    const deco = TD_LEVELS[LV].sky.deco;
    TD_LEVELS[LV].sky.deco = [];
    tdStart(LV);
    S = 2; // ostrzejsza warstwa mapy przy przybliżaniu
    dpr = 1;
    TDST.k = null;
    tdStatic({ sc: 1 });
    TD_LEVELS[LV].sky.deco = deco;
    const M = TD_ST_M,
      src = TDST.cv,
      k = src.width / (MW + 2 * M),
      c = document.createElement("canvas");
    c.width = Math.round((MW + 2 * PAD) * k);
    c.height = Math.round((MH + 2 * PAD) * k);
    const g = c.getContext("2d");
    g.fillStyle = "#A9D6F7";
    g.fillRect(0, 0, c.width, c.height);
    if (SKY_BGI && SKY_BGI.complete && SKY_BGI.naturalWidth) g.drawImage(SKY_BGI, 0, 0, c.width, c.height);
    g.drawImage(src, (M - PAD) * k, (M - PAD) * k, c.width, c.height, 0, 0, c.width, c.height);
    // brama i baza (w grze rysowane co klatkę)
    const main = ctx;
    ctx = g;
    ctx.save();
    ctx.scale(k, k);
    ctx.translate(PAD, PAD);
    try {
      const L = TD.L;
      tdSkyGate(L.gate[0], L.gate[1]);
      tdSkyBase(L.base[0], L.base[1]);
    } catch (e) {}
    ctx.restore();
    ctx = main;
    bg = { c, k };
    draw();
  }

  // ---------- widok ----------
  function fit() {
    const w = E.clientWidth,
      h = E.clientHeight;
    z = Math.min(w / (MW + 2 * PAD), h / (MH + 2 * PAD));
    ox = (w - (MW + 2 * PAD) * z) / 2 + PAD * z;
    oy = (h - (MH + 2 * PAD) * z) / 2 + PAD * z;
  }
  function sizeCanvas() {
    const d = Math.min(2, devicePixelRatio || 1);
    E.width = Math.round(E.clientWidth * d);
    E.height = Math.round(E.clientHeight * d);
    draw();
  }
  const toMap = (px, py) => [(px - ox) / z, (py - oy) / z];
  function zoomAt(px, py, f) {
    const [mx, my] = toMap(px, py);
    z = Math.max(0.3, Math.min(8, z * f));
    ox = px - mx * z;
    oy = py - my * z;
    draw();
  }

  // ---------- rysowanie ----------
  function withMap(fn) {
    const d = E.width / E.clientWidth,
      main = ctx;
    ctx = ex;
    ex.save();
    ex.setTransform(d * z, 0, 0, d * z, d * ox, d * oy);
    try {
      fn();
    } finally {
      ex.restore();
      ctx = main;
    }
  }
  function localTf(it) {
    ctx.translate(it.x, it.y);
    if (it.r) ctx.rotate((it.r * Math.PI) / 180);
    const s = (it.s || 1) * (SKY_DECO_K[it.t] || 1);
    ctx.scale(it.m ? -s : s, s);
  }
  function draw() {
    ex.setTransform(1, 0, 0, 1, 0, 0);
    ex.fillStyle = "#4A4570";
    ex.fillRect(0, 0, E.width, E.height);
    withMap(() => {
      if (bg) ctx.drawImage(bg.c, -PAD, -PAD, MW + 2 * PAD, MH + 2 * PAD);
      ctx.strokeStyle = "rgba(255,255,255,.5)";
      ctx.lineWidth = 1 / z;
      ctx.strokeRect(0, 0, MW, MH);
      // warstwa „za drogą” jest na mapie pod drogą – w edytorze półprzezroczysta ramka podpowiada warstwę
      for (const it of items) skyDecoItem(it);
      if (draft) skyDecoItem(draft);
      if (draft && draft.t === "poly" && draft.p.length) {
        ctx.fillStyle = "#fff";
        for (const q of draft.p) {
          ctx.beginPath();
          ctx.arc(draft.x + q[0], draft.y + q[1], 3 / z, 0, 7);
          ctx.fill();
        }
      }
      if (sel >= 0 && items[sel]) {
        const it = items[sel];
        ctx.save();
        localTf(it);
        const b = bounds(it),
          s = (it.s || 1) * (SKY_DECO_K[it.t] || 1);
        ctx.setLineDash([4 / z / s, 3 / z / s]);
        ctx.strokeStyle = it.L ? "#FF5FA2" : "#3B6BFF";
        ctx.lineWidth = 1.6 / z / s;
        ctx.strokeRect(b[0] - 2, b[1] - 2, b[2] + 4, b[3] + 4);
        ctx.restore();
      }
    });
    $("info").textContent =
      sel >= 0 && items[sel] ? NAMES[items[sel].t] + (items[sel].L ? " · przed drogą" : " · za drogą") : items.length + " elem.";
  }
  function bounds(it) {
    if (BOX[it.t]) return BOX[it.t];
    if (it.t === "ell") return [-it.rx, -it.ry, 2 * it.rx, 2 * it.ry];
    if (it.t === "rect") return [-it.w / 2, -it.h / 2, it.w, it.h];
    let a = 1e9,
      b = 1e9,
      c = -1e9,
      d = -1e9;
    for (const [x, y] of it.p) (a = Math.min(a, x)), (b = Math.min(b, y)), (c = Math.max(c, x)), (d = Math.max(d, y));
    const w = it.t === "line" ? (it.w || 3) / 2 : 0;
    return [a - w, b - w, c - a + 2 * w, d - b + 2 * w];
  }
  // trafienie: kształty dokładnie (ścieżka), ozdoby ramką
  function hit(px, py) {
    const d = E.width / E.clientWidth;
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      let ok = false;
      withMap(() => {
        localTf(it);
        if (BOX[it.t]) {
          const b = BOX[it.t];
          ctx.beginPath();
          ctx.rect(b[0], b[1], b[2], b[3]);
          ok = ctx.isPointInPath(px * d, py * d);
        } else {
          skyShapePath(it);
          if (it.t === "line") {
            ctx.lineWidth = (it.w || 3) + 8 / z / (it.s || 1);
            ok = ctx.isPointInStroke(px * d, py * d);
          } else ok = ctx.isPointInPath(px * d, py * d);
        }
      });
      if (ok) return i;
    }
    return -1;
  }

  // ---------- zmiany ----------
  function change(fn) {
    snap();
    fn();
    save();
    panel();
    draw();
  }
  const r1 = (v) => Math.round(v * 10) / 10;
  function centerShape(it) {
    // punkty względem środka ramki (żeby obrót i skala szły wokół środka)
    let a = 1e9,
      b = 1e9,
      c = -1e9,
      d = -1e9;
    for (const [x, y] of it.p) (a = Math.min(a, x)), (b = Math.min(b, y)), (c = Math.max(c, x)), (d = Math.max(d, y));
    const cx = (a + c) / 2,
      cy = (b + d) / 2;
    it.p = it.p.map(([x, y]) => [r1(x - cx), r1(y - cy)]);
    it.x = r1(it.x + cx);
    it.y = r1(it.y + cy);
  }
  function finishPoly() {
    if (draft && draft.t === "poly" && draft.p.length >= 3) {
      const it = draft;
      draft = null;
      centerShape(it);
      change(() => {
        items.push(it);
        sel = items.length - 1;
      });
    } else draft = null;
    $("done").style.display = "none";
    draw();
  }

  // ---------- dotyk / mysz ----------
  const P = new Map();
  let act = null; // {k: "move"|"pan"|"shape"|"pinch", ...}
  E.addEventListener("pointerdown", (e) => {
    E.setPointerCapture(e.pointerId);
    P.set(e.pointerId, [e.offsetX, e.offsetY]);
    if (P.size === 2) {
      // dwa palce: przesuwanie i przybliżanie widoku; przerywa bieżącą czynność
      if (act && act.k === "shape") draft = null;
      if (act && act.k === "move" && act.moved) {
        items[sel].x = act.x0;
        items[sel].y = act.y0;
        undo.pop();
      }
      const [a, b] = [...P.values()];
      act = { k: "pinch", d: Math.hypot(a[0] - b[0], a[1] - b[1]), c: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] };
      draw();
      return;
    }
    if (P.size > 2) return;
    const [px, py] = [e.offsetX, e.offsetY],
      [mx, my] = toMap(px, py);
    if (tool === "pan" || e.button === 1 || e.button === 2) {
      act = { k: "pan", p: [px, py] };
      return;
    }
    if (tool === "select") {
      const i = hit(px, py);
      sel = i;
      panel();
      if (i >= 0) {
        snap();
        act = { k: "move", p: [mx, my], x0: items[i].x, y0: items[i].y, moved: false };
      } else act = { k: "pan", p: [px, py] };
      draw();
      return;
    }
    if (tool === "deco") {
      change(() => {
        items.push({ t: decoKind, x: r1(mx), y: r1(my), s: 1, L: layerNew });
        sel = items.length - 1;
      });
      act = { k: "move", p: [mx, my], x0: r1(mx), y0: r1(my), moved: false };
      snap();
      return;
    }
    if (tool === "poly") {
      if (!draft) {
        draft = { t: "poly", x: 0, y: 0, p: [], c: color, a: 1, s: 1, L: layerNew };
        $("done").style.display = "";
      }
      const f = draft.p[0];
      if (draft.p.length >= 3 && Math.hypot(mx - f[0], my - f[1]) < 10 / z) return finishPoly();
      draft.p.push([r1(mx), r1(my)]);
      draw();
      return;
    }
    // koło, prostokąt, linia – rysowane przeciągnięciem
    act = { k: "shape", p: [mx, my] };
    if (tool === "ell") draft = { t: "ell", x: mx, y: my, rx: 0.5, ry: 0.5, c: color, a: 1, s: 1, L: layerNew };
    if (tool === "rect") draft = { t: "rect", x: mx, y: my, w: 1, h: 1, rad: 4, c: color, a: 1, s: 1, L: layerNew };
    if (tool === "line") draft = { t: "line", x: 0, y: 0, p: [[mx, my]], w: +$("lw").value, c: color, a: 1, s: 1, L: layerNew };
  });
  E.addEventListener("pointermove", (e) => {
    if (!P.has(e.pointerId)) return;
    P.set(e.pointerId, [e.offsetX, e.offsetY]);
    if (!act) return;
    const [px, py] = [e.offsetX, e.offsetY],
      [mx, my] = toMap(px, py);
    if (act.k === "pinch" && P.size >= 2) {
      const [a, b] = [...P.values()],
        d = Math.hypot(a[0] - b[0], a[1] - b[1]),
        c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      ox += c[0] - act.c[0];
      oy += c[1] - act.c[1];
      zoomAt(c[0], c[1], d / Math.max(1, act.d));
      act.d = d;
      act.c = c;
    } else if (act.k === "pan") {
      ox += px - act.p[0];
      oy += py - act.p[1];
      act.p = [px, py];
      draw();
    } else if (act.k === "move" && sel >= 0) {
      const it = items[sel];
      it.x = r1(act.x0 + mx - act.p[0]);
      it.y = r1(act.y0 + my - act.p[1]);
      act.moved = true;
      draw();
    } else if (act.k === "shape" && draft) {
      const [x0, y0] = act.p;
      if (draft.t === "line") {
        const l = draft.p[draft.p.length - 1];
        if (Math.hypot(mx - l[0], my - l[1]) > 2.5 / Math.min(z, 2)) draft.p.push([r1(mx), r1(my)]);
      } else {
        draft.x = (x0 + mx) / 2;
        draft.y = (y0 + my) / 2;
        if (draft.t === "ell") (draft.rx = Math.abs(mx - x0) / 2), (draft.ry = Math.abs(my - y0) / 2);
        else (draft.w = Math.abs(mx - x0)), (draft.h = Math.abs(my - y0));
      }
      draw();
    }
  });
  function up(e) {
    if (!P.has(e.pointerId)) return;
    P.delete(e.pointerId);
    if (act && act.k === "pinch") {
      if (P.size === 0) act = null;
      return;
    }
    if (act && act.k === "move") {
      if (!act.moved) undo.pop();
      else save();
    }
    if (act && act.k === "shape" && draft) {
      const it = draft;
      draft = null;
      let ok;
      if (it.t === "line") {
        ok = it.p.length >= 2;
        if (ok) centerShape(it);
      } else if (it.t === "ell") {
        ok = it.rx >= 1.5 && it.ry >= 1.5;
        Object.assign(it, { x: r1(it.x), y: r1(it.y), rx: r1(it.rx), ry: r1(it.ry) });
      } else {
        ok = it.w >= 3 && it.h >= 3;
        Object.assign(it, { x: r1(it.x), y: r1(it.y), w: r1(it.w), h: r1(it.h) });
      }
      if (ok)
        change(() => {
          items.push(it);
          sel = items.length - 1;
        });
      else draw();
    }
    act = null;
  }
  E.addEventListener("pointerup", up);
  E.addEventListener("pointercancel", up);
  E.addEventListener("contextmenu", (e) => e.preventDefault());
  E.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      zoomAt(e.offsetX, e.offsetY, e.deltaY < 0 ? 1.15 : 1 / 1.15);
    },
    { passive: false },
  );
  addEventListener("keydown", (e) => {
    if (e.target.tagName === "TEXTAREA" || e.target.tagName === "INPUT") return;
    if ((e.key === "Delete" || e.key === "Backspace") && sel >= 0) $("del").click();
    if (e.key === "z" && (e.ctrlKey || e.metaKey)) $("undo").click();
    if (e.key === "Enter") finishPoly();
    if (e.key === "Escape") (draft = null), ($("done").style.display = "none"), draw();
  });

  // ---------- przyciski ----------
  function tools() {
    document.querySelectorAll("[data-tool]").forEach((b) => b.classList.toggle("on", b.dataset.tool === tool));
    $("decoMenu").style.display = tool === "deco" ? "" : "none";
    $("lwBox").style.display = tool === "line" ? "" : "none";
    if (tool !== "poly" && draft) finishPoly();
  }
  document.querySelectorAll("[data-tool]").forEach(
    (b) =>
      (b.onclick = () => {
        tool = b.dataset.tool;
        if (tool !== "select") sel = -1;
        tools();
        panel();
        draw();
      }),
  );
  for (const k of Object.keys(BOX)) {
    const b = document.createElement("button");
    b.textContent = NAMES[k];
    b.dataset.k = k;
    b.onclick = () => {
      decoKind = k;
      document.querySelectorAll("#decoMenu button").forEach((x) => x.classList.toggle("on", x.dataset.k === k));
    };
    if (k === decoKind) b.classList.add("on");
    $("decoMenu").appendChild(b);
  }
  for (const c of COLORS) {
    const b = document.createElement("button");
    b.className = "sw";
    b.style.background = c;
    b.onclick = () => setColor(c);
    $("pal").appendChild(b);
  }
  function setColor(c) {
    color = c;
    $("cpick").value = c;
    $("cur").style.background = c;
    const it = items[sel];
    if (it && !BOX[it.t]) change(() => (it.c = c));
  }
  $("cpick").oninput = (e) => setColor(e.target.value);
  $("layNew").onclick = () => {
    layerNew = 1 - layerNew;
    $("layNew").textContent = layerNew ? "Nowe: przed drogą" : "Nowe: za drogą";
  };
  $("done").onclick = finishPoly;
  $("undo").onclick = () => {
    if (!undo.length) return;
    items = JSON.parse(undo.pop());
    sel = Math.min(sel, items.length - 1);
    save();
    panel();
    draw();
  };
  $("zin").onclick = () => zoomAt(E.clientWidth / 2, E.clientHeight / 2, 1.3);
  $("zout").onclick = () => zoomAt(E.clientWidth / 2, E.clientHeight / 2, 1 / 1.3);
  $("zfit").onclick = () => (fit(), draw());

  // panel właściwości zaznaczonego elementu
  function panel() {
    const it = items[sel],
      pn = $("props");
    pn.style.display = it ? "" : "none";
    if (!it) return;
    const sh = !BOX[it.t];
    $("pS").value = it.s || 1;
    $("pR").value = it.r || 0;
    $("pA").value = it.a == null ? 1 : it.a;
    $("pRad").value = it.rad || 0;
    $("pW").value = it.w || 3;
    $("rowA").style.display = sh ? "" : "none";
    $("rowRad").style.display = it.t === "rect" ? "" : "none";
    $("rowW").style.display = it.t === "line" ? "" : "none";
    $("pV").style.display = sh ? "none" : "";
    $("pL").textContent = it.L ? "Przed drogą" : "Za drogą";
    if (sh) $("cur").style.background = it.c;
  }
  const slider = (id, key, num) => {
    $(id).onpointerdown = () => snap();
    $(id).oninput = (e) => {
      const it = items[sel];
      if (!it) return;
      it[key] = +e.target.value;
      draw();
    };
    $(id).onchange = save;
  };
  slider("pS", "s");
  slider("pR", "r");
  slider("pA", "a");
  slider("pRad", "rad");
  slider("pW", "w");
  const act1 = (id, fn) => ($(id).onclick = () => items[sel] && change(() => fn(items[sel])));
  act1("pM", (it) => (it.m = it.m ? 0 : 1));
  act1("pV", (it) => (it.v = ((it.v || 0) + 1) % 4));
  act1("pL", (it) => (it.L = it.L ? 0 : 1));
  act1("up", () => {
    if (sel < items.length - 1) [items[sel], items[sel + 1]] = [items[sel + 1], items[sel]], sel++;
  });
  act1("down", () => {
    if (sel > 0) [items[sel], items[sel - 1]] = [items[sel - 1], items[sel]], sel--;
  });
  act1("dup", (it) => {
    const c = JSON.parse(JSON.stringify(it));
    c.x += 12;
    c.y += 6;
    items.push(c);
    sel = items.length - 1;
  });
  act1("del", () => {
    items.splice(sel, 1);
    sel = -1;
  });

  // ---------- kod do gry ----------
  function code() {
    const f = (it) => {
      const o = {};
      for (const [k, v] of Object.entries(it)) {
        if (v === 0 && k !== "x" && k !== "y") continue; // zera pomijamy (domyślne)
        if (k === "s" && v === 1) continue;
        if (k === "a" && v === 1) continue;
        o[k] = typeof v === "number" ? Math.round(v * 100) / 100 : v;
      }
      return "        " + JSON.stringify(o).replace(/"(\w+)":/g, "$1: ").replace(/,(?=\w+: )/g, ", ");
    };
    return "deco: [\n" + items.map(f).join(",\n") + (items.length ? ",\n" : "") + "      ],";
  }
  $("codeBtn").onclick = () => {
    $("codeTa").value = code();
    $("codeBox").style.display = "";
  };
  $("codeClose").onclick = () => ($("codeBox").style.display = "none");
  $("codeCopy").onclick = () => {
    const ta = $("codeTa");
    ta.select();
    try {
      navigator.clipboard.writeText(ta.value);
    } catch (e) {
      document.execCommand("copy");
    }
    $("codeCopy").textContent = "Skopiowane ✓";
    setTimeout(() => ($("codeCopy").textContent = "Kopiuj"), 1500);
  };
  $("codeLoad").onclick = () => {
    const t = $("codeTa")
      .value.replace(/^\s*deco:\s*/, "")
      .replace(/,\s*$/, "")
      .replace(/(\w+):/g, '"$1":')
      .replace(/,\s*\]/g, "]");
    try {
      const a = JSON.parse(t);
      if (!Array.isArray(a)) throw 0;
      change(() => {
        items = a;
        sel = -1;
      });
      $("codeBox").style.display = "none";
    } catch (e) {
      alert("Nie umiem odczytać tego kodu – wklej cały blok zaczynający się od „deco: [”.");
    }
  };
  $("clearAll").onclick = () => {
    if (confirm("Usunąć wszystkie ozdoby i kształty? (Cofnij przywróci)")) change(() => ((items = []), (sel = -1)));
  };

  addEventListener("resize", () => {
    fit();
    sizeCanvas();
  });
  fit();
  sizeCanvas();
  tools();
  panel();
  setColor(color);
  // tło dopiero gdy obraz nieba się wczyta (albo od razu, jeśli go nie ma)
  if (SKY_BGI && !SKY_BGI.complete) SKY_BGI.addEventListener("load", buildBg), SKY_BGI.addEventListener("error", buildBg);
  else buildBg();
})();
