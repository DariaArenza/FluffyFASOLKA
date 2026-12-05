// 46_raport_gry.js — raport gry (bez internetu): gra po cichu notuje, jak przebiegają rozgrywki,
// a w Ustawieniach → „📊 Raport gry” można zobaczyć podsumowanie i skopiować kod raportu.
// Nic nie jest nigdzie wysyłane – kod trzeba samemu przekazać (np. wkleić Claude'owi do analizy).
// Zapis: localStorage `fasolka_rap` (nie wchodzi do kodu zapisu gry – saveCode w 09).
// Wołane z gry: rapTd(...) z 25/25b (Podwodna twierdza), rapGl z glOver (32), rapPlDie z die / rapPlWin z wygranej (10),
// rapKw z 48 (Kraina kawy: start, win, lose, quit), rapKm z kmOver (60 – Serowy Księżyc).
// Część gry Fasolka. Pliki ładują się po kolei (zob. index.html i CLAUDE.md).

const RAP_KEY = "fasolka_rap",
  RAP_MAX = 60; // tyle ostatnich gier każdego trybu trzymamy
let RAP = { v: 1, od: 0, td: [], gl: [], pl: {}, kw: [], km: [] },
  RAPC = null; // bieżąca gra w Podwodnej twierdzy
try {
  const t = JSON.parse(localStorage.getItem(RAP_KEY) || "null");
  t && t.v === 1 && (RAP = Object.assign(RAP, t));
} catch (t) {}
RAP.od || (RAP.od = rapDay());
function rapDay() {
  return new Date().toISOString().slice(0, 10);
}
function rapSave() {
  try {
    localStorage.setItem(RAP_KEY, JSON.stringify(RAP));
  } catch (t) {}
}
function rapPush(list, item) {
  list.push(item);
  while (list.length > RAP_MAX) list.shift();
}

// ---------- Podwodna twierdza ----------
// ev: start | build k | up k | sell k | merge k(mutacja) | power | leak typ | fast dt | end win | quit
function rapTd(ev, a) {
  try {
    if (ev === "start") {
      RAPC = { m: TD.lv, d: rapDay(), t0: Date.now(), b: {}, u: {}, s: 0, mg: [], pw: 0, pwW: [], lk: {}, lkW: {}, fast: 0 };
      return;
    }
    const c = RAPC;
    if (!c) return;
    if (ev === "build") c.b[a] = (c.b[a] || 0) + 1;
    else if (ev === "up") c.u[a] = (c.u[a] || 0) + 1;
    else if (ev === "sell") c.s++;
    else if (ev === "merge") c.mg.push(a);
    else if (ev === "power") c.pw++, c.pwW.push(TD.wave);
    else if (ev === "leak") (c.lk[a] = (c.lk[a] || 0) + 1), (c.lkW[TD.wave] = (c.lkW[TD.wave] || 0) + 1);
    else if (ev === "fast") c.fast += a;
    else if (ev === "swap") c.sw = (c.sw || 0) + 1;
    else if (ev === "end" || ev === "quit") rapTdDone(ev === "end" ? (a ? "win" : "lose") : "quit");
  } catch (t) {}
}
function rapTdDone(res) {
  const c = RAPC;
  RAPC = null;
  // wyjście przed pierwszą falą to tylko oglądanie mapy – nie liczymy
  if (!c || (res === "quit" && TD.wave < 1)) return;
  rapPush(RAP.td, {
    m: c.m,
    d: c.d,
    r: res, // win / lose / quit
    w: TD.wave, // fala, na której gra się skończyła
    of: TD.L.waves,
    hp: TD.lives, // życia na końcu
    hp0: TD.L.lives,
    min: Math.round((Date.now() - c.t0) / 6e3) / 10, // minuty
    fast: Math.round(c.fast), // sekundy z przyspieszeniem
    tw: TD.towers.map((w) => w.k + (w.lv + 1)), // wieże na końcu: rodzaj + poziom
    b: c.b,
    u: c.u,
    s: c.s,
    mg: c.mg,
    pw: c.pw,
    pwW: c.pwW,
    sw: c.sw || 0, // wymiany monet na energię
    lk: c.lk, // które stwory dopłynęły do kryształu
    lkW: c.lkW, // na których falach
    $: TD.coins,
    en: TD.en,
  });
  rapSave();
}

// ---------- Grzybna nieskończoność ----------
function rapGl(why) {
  try {
    rapPush(RAP.gl, { d: rapDay(), f: GL.fl || 0, why: why || "", s: Math.round(GL.rt || 0), cb: GL.bestCombo || 0 });
    rapSave();
  } catch (t) {}
}

// ---------- Kraina kawy ----------
// m – etap, w – fala końca, r – wynik (win/lose/quit), lost – stracone serca, lv – poziom broni, s – czas (s), k – pokonane
function rapKw(ev) {
  try {
    if (ev === "start") return void (KW.rapOn = 1);
    if (!KW.rapOn || (ev === "quit" && KW.wave < 1)) return;
    KW.rapOn = 0;
    RAP.kw || (RAP.kw = []);
    rapPush(RAP.kw, { d: rapDay(), m: KW.lv, w: KW.wave, r: ev, lost: KW.lost, lv: KW.pl.lv, s: Math.round(KW.rt || 0), k: KW.kills, pw: (KW.pow0 || KW_POW0) - KW.pow });
    rapSave();
  } catch (t) {}
}

// ---------- Serowy Księżyc ----------
// g – bramy, why – koniec (hit), s – czas (s), cb – najlepsze combo, sl – proce, pf – idealne proce, gz – o włos,
// hp – przeskoki, by – co zabrało serca (gate, laser, junk, planet, hole, comet, floor, swarm, cat), $ – wydany ser w sklepiku
function rapKm(why) {
  try {
    if (!KM.started || KM.rt < 2) return;
    RAP.km || (RAP.km = []);
    rapPush(RAP.km, { d: rapDay(), g: KM.g, why: why || "", s: Math.round(KM.rt), cb: KM.bestCombo, sl: KM.slings, pf: KM.perf, gz: KM.grazes, hp: KM.hops, by: KM.hitBy, $: KM.spent });
    rapSave();
  } catch (t) {}
}

// ---------- platformówka (Lawendowa wieża, Wiśniowy ogród) ----------
// Na jakiej wysokości (w dziesiątkach procent drogi do mety) myszka ginie (kolce, mgła).
function rapPlB() {
  const k = "b" + BI;
  return RAP.pl[k] || (RAP.pl[k] = { die: {}, h: Array(10).fill(0), win: 0, wt: [] });
}
function rapPlDie(cause) {
  try {
    if (BI > 1) return;
    const b = rapPlB(),
      h = Math.max(0, Math.min(9, Math.floor((10 * (START.y - P.y)) / (START.y - goal.y))));
    b.die[cause || "?"] = (b.die[cause || "?"] || 0) + 1;
    b.h[h]++;
    rapSave();
  } catch (t) {}
}
function rapPlWin(sec) {
  try {
    if (BI > 1) return;
    const b = rapPlB();
    b.win++;
    rapPush(b.wt, Math.round(sec || 0));
    rapSave();
  } catch (t) {}
}

// ---------- okno raportu ----------
function rapCode() {
  return "FASOLKA-RAPORT:" + btoa(unescape(encodeURIComponent(JSON.stringify(RAP))));
}
const rapPct = (a, b) => (b ? Math.round((100 * a) / b) + "%" : "–");
// Czytelne podsumowanie dla właścicielki gry (pełne dane są w kodzie)
function rapSummary() {
  const out = [];
  out.push("Dane od " + RAP.od + ".");
  // Podwodna twierdza
  const td = RAP.td;
  out.push("", "🌊 PODWODNA TWIERDZA – gier: " + td.length);
  TD_LEVELS.forEach((L, i) => {
    const g = td.filter((x) => x.m === i);
    if (!g.length) return;
    const win = g.filter((x) => x.r === "win").length,
      lose = g.filter((x) => x.r === "lose"),
      quit = g.filter((x) => x.r === "quit"),
      waves = lose.map((x) => x.w).sort((a, b) => a - b);
    out.push(`• ${L.name}: ${g.length} gier, wygrane ${win} (${rapPct(win, g.length)})`);
    waves.length && out.push(`   przegrane na falach: ${waves.join(", ")}`);
    quit.length && out.push(`   porzucone na falach: ${quit.map((x) => x.w).join(", ")}`);
  });
  if (td.length) {
    const built = {},
      leak = {};
    let mg = 0,
      pw = 0,
      fast = 0;
    for (const g of td) {
      for (const k in g.b) built[k] = (built[k] || 0) + g.b[k];
      for (const k in g.lk) leak[k] = (leak[k] || 0) + g.lk[k];
      mg += g.mg.length;
      pw += g.pw;
      fast += g.fast > 0 ? 1 : 0;
    }
    const nm = (k) => (TD_TOWERS[k] ? TD_TOWERS[k].n : k),
      en = (k) => (TD_EN[k] ? TD_EN[k].n : k),
      top = (o, f) =>
        Object.keys(o)
          .sort((a, b) => o[b] - o[a])
          .map((k) => f(k) + " " + o[k])
          .join(", ");
    out.push("Stawiane wieże: " + (top(built, nm) || "–"));
    out.push("Kto przepływa do kryształu: " + (top(leak, en) || "nikt"));
    out.push(`Połączeń wież: ${mg} · bańka myszki: ${pw} · gry z przyspieszeniem: ${fast}/${td.length}`);
  }
  // Grzybna nieskończoność
  const gl = RAP.gl;
  out.push("", "🍄 GRZYBNA NIESKOŃCZONOŚĆ – biegów: " + gl.length);
  if (gl.length) {
    const fl = gl.map((x) => x.f).sort((a, b) => a - b),
      why = {};
    for (const g of gl) why[g.why] = (why[g.why] || 0) + 1;
    out.push(`Piętra: najmniej ${fl[0]}, połowa biegów do ${fl[fl.length >> 1]}, najwięcej ${fl[fl.length - 1]}`);
    out.push(
      "Koniec przez: " +
        Object.keys(why)
          .map((k) => ({ hit: "utrata serc", mist: "mgła" }[k] || k || "?") + " " + why[k])
          .join(", "),
    );
  }
  // Kraina kawy
  const kw = RAP.kw || [];
  out.push("", "☕ KRAINA KAWY – gier: " + kw.length);
  KW_STAGES.forEach((L, i) => {
    const g = kw.filter((x) => x.m === i);
    if (!g.length) return;
    const win = g.filter((x) => x.r === "win").length,
      lose = g.filter((x) => x.r === "lose").map((x) => x.w).sort((a, b) => a - b);
    out.push(`• ${L.name}: ${g.length} gier, ukończone ${win} (${rapPct(win, g.length)})`);
    lose.length && out.push(`   przegrane na falach: ${lose.join(", ")}`);
  });
  // Serowy Księżyc
  const km = RAP.km || [];
  out.push("", "🌙 SEROWY KSIĘŻYC – lotów: " + km.length);
  if (km.length) {
    const g = km.map((x) => x.g).sort((a, b) => a - b),
      by = {};
    for (const r of km) for (const k in r.by || {}) by[k] = (by[k] || 0) + r.by[k];
    const nm = { gate: "filary", laser: "laser", junk: "satelita", planet: "planeta", hole: "czarna dziura", comet: "kometa", floor: "chmury", swarm: "rój", cat: "kot" };
    out.push(`Bramy: najmniej ${g[0]}, połowa lotów do ${g[g.length >> 1]}, najwięcej ${g[g.length - 1]}`);
    out.push(
      "Serca zabrały: " +
        (Object.keys(by)
          .sort((a, b) => by[b] - by[a])
          .map((k) => (nm[k] || k) + " " + by[k])
          .join(", ") || "nic"),
    );
  }
  // platformówka
  [
    [0, "💜 LAWENDOWA WIEŻA"],
    [1, "🌸 WIŚNIOWY OGRÓD"],
  ].forEach(([i, n]) => {
    const b = RAP.pl["b" + i];
    if (!b) return;
    const deaths = b.h.reduce((a, c) => a + c, 0);
    out.push("", `${n} – wygrane: ${b.win}, porażki: ${deaths} (kolce ${b.die.spike || 0}, mgła ${b.die.mist || 0})`);
    deaths && out.push("Porażki wg wysokości (0–100% drogi do mety): " + b.h.map((c, j) => j * 10 + "%:" + c).join(" "));
    b.wt.length && out.push("Czasy wygranych (s): " + b.wt.slice(-10).join(", "));
  });
  return out.join("\n");
}
function rapOpen() {
  $("rapSum").textContent = rapSummary();
  $("rapTx").value = rapCode();
  $("rapMsg").textContent = "";
  $("rapClr").querySelector("span").textContent = "Wyczyść";
  rapArm = 0;
  hidePop("setP");
  showPop("rapP");
}
let rapArm = 0;
function rapCopy() {
  const t = $("rapTx");
  t.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch (e) {}
  navigator.clipboard && navigator.clipboard.writeText(t.value).then(() => ($("rapMsg").textContent = "✓ Skopiowano!"), () => {});
  $("rapMsg").textContent = ok ? "✓ Skopiowano!" : "Zaznaczone – skopiuj ręcznie";
}
function rapShare() {
  if (!navigator.share) return rapCopy();
  navigator.share({ title: "Raport gry Fasolka", text: rapCode() }).catch(() => {});
}
function rapClear() {
  if (!rapArm) return void ((rapArm = 1), ($("rapClr").querySelector("span").textContent = "Na pewno?"));
  RAP = { v: 1, od: rapDay(), td: [], gl: [], pl: {}, kw: [], km: [] };
  rapSave();
  rapOpen();
  $("rapMsg").textContent = "Raport wyczyszczony";
}
$("bRap").onclick = rapOpen;
$("rapCopy").onclick = rapCopy;
$("rapShare").onclick = rapShare;
$("rapShare").style.display = navigator.share ? "" : "none";
$("rapClr").onclick = rapClear;
$("rapClose").onclick = () => (hidePop("rapP"), showPop("setP"));
