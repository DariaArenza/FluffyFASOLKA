// RPG „Mysia Wyprawa” – ekran Poligonu: wybór składu, przebieg walki, przyciski, dziennik, wynik.
// Silnik: 10_walka.js; rysowanie: 21_rysowanie.js. Ustawienia składu zapisywane pod fasolka_rpg_poligon.

const P_KLUCZ = "fasolka_rpg_poligon";
const P_KROK = 0.75;          // sekundy na jedną akcję przy tempie ×1
const P_TEMPA = [1, 2, 4];
const P = {
  linie: { bruno: "F", igielka: "F", lukrecja: "B", pestka: "B", rumianka: "B" },
  lider: "bruno", grupa: "patrol", tempoI: 0, auto: true, pauza: false,
  B: null, acc: 0, ost: 0, seed: 1, karty: {},
  lok: null                   // nr lokacji wyprawy (22_osada.js) albo null = Poligon
};

function $(id) { return document.getElementById(id); }

function pWczytaj() {
  try { const z = JSON.parse(localStorage.getItem(P_KLUCZ) || "null"); if (z) Object.assign(P, { linie: z.linie || P.linie, lider: z.lider || P.lider, grupa: z.grupa || P.grupa, auto: z.auto !== false, tempoI: z.tempoI || 0 }); } catch (e) {}
}
function pZapisz() {
  try { localStorage.setItem(P_KLUCZ, JSON.stringify({ linie: P.linie, lider: P.lider, grupa: P.grupa, auto: P.auto, tempoI: P.tempoI })); } catch (e) {}
}

function pCfg(seed) {
  const kol = RPG_BOH_LISTA.slice().sort((a, b) => (P.linie[a] === "F" ? 0 : 1) - (P.linie[b] === "F" ? 0 : 1));
  return { heroes: kol.map(id => ({ id, line: P.linie[id] })), leader: P.lider, group: P.grupa, seed, auto: P.auto };
}

// ---------- ekran wyboru ----------
function pWybor() {
  const lb = $("listaBoh"); lb.innerHTML = "";
  RPG_BOH_LISTA.forEach(id => {
    const D = RPG_BOH[id];
    const w = document.createElement("div"); w.className = "boh";
    w.innerHTML = `<span class="ik" style="background:${D.futro}">${D.icon}</span>
      <span class="nm">${D.name}<small>${D.rola} · HP ${D.hp} · Atak ${D.atk} · Obr. ${D.def} · Szyb. ${D.spd}</small></span>
      <button class="bt lin">${P.linie[id] === "F" ? "Przód" : "Tył"}</button>
      <button class="bt lider${P.lider === id ? " on" : ""}" title="Lider">★</button>`;
    w.querySelector(".lin").onclick = () => { P.linie[id] = P.linie[id] === "F" ? "B" : "F"; pZapisz(); pWybor(); };
    w.querySelector(".lider").onclick = () => { P.lider = id; pZapisz(); pWybor(); };
    lb.appendChild(w);
  });
  const ileP = RPG_BOH_LISTA.filter(id => P.linie[id] === "F").length;
  $("uwagaLinie").textContent = ileP === 2 ? "" : "Z przodu musi stać dokładnie 2 bohaterów (teraz: " + ileP + ").";
  $("btWalcz").disabled = $("btSym").disabled = ileP !== 2;
  pPrognoza(ileP === 2);
  const lg = $("listaGrup"); lg.innerHTML = "";
  RPG_GRUPY_LISTA.forEach(g => {
    const b = document.createElement("button");
    b.className = "bt" + (P.grupa === g ? " on" : "");
    b.textContent = RPG_GRUPY[g].nazwa;
    b.onclick = () => { P.grupa = g; pZapisz(); pWybor(); };
    lg.appendChild(b);
  });
}

// Prognoza: 200 walk auto tym składem; liczona z opóźnieniem, żeby klikanie składu nie zacinało ekranu.
let pProgT = 0;
function pPrognoza(ok) {
  clearTimeout(pProgT);
  if (!ok) { P.prog = null; $("prognoza").textContent = ""; return; }
  const klucz = JSON.stringify(pCfg(1));
  if (P.prog && P.prog.klucz === klucz) return pProgPokaz();
  $("prognoza").textContent = "Prognoza: liczę…";
  pProgT = setTimeout(() => { P.prog = Object.assign({ klucz }, wPrognoza(pCfg(1), 200)); pProgPokaz(); }, 250);
}
function pProgPokaz() {
  if (!P.prog) return;
  $("prognoza").innerHTML = "Prognoza: <b>" + P.prog.proc + "% wygranych</b> – " + P.prog.werdykt + ' <small style="opacity:.6">(przy grze auto)</small>';
}

function pSymulacja() {
  const cfg = pCfg(1 + Math.floor(Math.random() * 1e6));
  $("symWynik").textContent = "Liczę…";
  setTimeout(() => { $("symWynik").textContent = wSymTekst(cfg, wSymuluj(cfg, 1000)); }, 30);
}

// ---------- walka ----------
function pStart(nowySeed) {
  if (nowySeed !== false) P.seed = 1 + Math.floor(Math.random() * 1e6);
  P.B = wStworz(P.lok !== null ? oCfg(O, RPG_LOK[P.lok], P.seed, P.auto) : pCfg(P.seed));
  P.acc = 0; pFloat.length = 0;
  document.querySelectorAll(".ekran").forEach(e => e.hidden = e.id !== "ekWalka");
  $("okWynik").hidden = true; $("okLog").hidden = true;
  P.pauza = false; P.wynikPokazany = false;
  pKarty(); pRozmiar(); pPrzyciski();
}

function pKarty() {
  const k = $("karty"); k.innerHTML = ""; P.karty = {};
  P.B.units.filter(u => u.side === "H").forEach(u => {
    const D = RPG_BOH[u.typ];
    const el = document.createElement("div"); el.className = "karta";
    el.innerHTML = `<div class="gl"><b>${D.icon}</b>${D.krotko}${P.B.leader === u ? " ★" : ""}</div>
      <div class="pas"><i class="hp"></i><i class="ta"></i></div><div class="pas"><i class="en"></i></div>
      <button class="um" data-k="1">${D.um[1].nazwa}<br>${D.um[1].koszt}</button>
      <button class="um" data-k="2">${D.um[2].nazwa}<br>${D.um[2].koszt}</button>`;
    el.querySelectorAll(".um").forEach(b => b.onclick = () => { wZakolejkuj(P.B, u, +b.dataset.k); pKartyOdswiez(); });
    k.appendChild(el);
    P.karty[u.id] = { el, hp: el.querySelector(".hp"), ta: el.querySelector(".ta"), en: el.querySelector(".en"), um: el.querySelectorAll(".um"), u };
  });
}

function pKartyOdswiez() {
  const B = P.B;
  for (const id in P.karty) {
    const K = P.karty[id], u = K.u, D = RPG_BOH[u.typ];
    K.el.classList.toggle("martwy", u.dead);
    K.el.classList.toggle("akt", B.aktor === u && !B.over);
    K.hp.style.width = (100 * wProc(u)) + "%";
    K.ta.style.width = u.st.tarcza ? Math.min(100, 100 * u.st.tarcza.v / u.maxHp) + "%" : "0";
    K.ta.style.height = "2px";
    K.en.style.width = u.en + "%";
    K.um.forEach(b => {
      const k = +b.dataset.k, got = u.en >= D.um[k].koszt;
      // Bez energii nie da się wybrać (świeci tylko gotowa – C2); wybraną można odwołać.
      b.disabled = u.dead || B.over || (!got && u.queued !== k);
      b.classList.toggle("gotowa", got && u.queued !== k);
      b.classList.toggle("kolejka", u.queued === k);
    });
  }
  const sb = $("btSuper"), got = wSuperGotowa(B);
  $("superPas").style.width = B.superBar + "%";
  sb.classList.toggle("gotowa", got);
  $("superTxt").textContent = B.superQ ? "★ za chwilę…" : "★ " + (B.leader ? RPG_BOH[B.leader.typ].um.s.nazwa : "Super") + (got ? "!" : " " + Math.floor(B.superBar) + "%");
}

function pPrzyciski() {
  $("btPauza").textContent = P.pauza ? "▶" : "⏸";
  $("btAuto").classList.toggle("on", P.auto);
  $("btAuto").textContent = P.auto ? "Auto ✓" : "Ręcznie";
  const pr = P.prog ? "Prognoza " + P.prog.proc + "% · " : "";
  $("progWalka").textContent = pr + (P.auto ? "Auto: bohaterowie sami używają umiejętności i ★"
    : "Ręcznie: bohaterowie sami robią tylko zwykły atak – umiejętności i ★ wybierasz Ty");
  $("btTempo").textContent = "×" + P_TEMPA[P.tempoI];
  if (P.B) P.B.auto = P.auto;
}

function pWynik() {
  const B = P.B;
  P.wynikPokazany = true;
  $("wynTyt").textContent = B.win ? "🎉 Zwycięstwo!" : "💤 Przegrana";
  const L = [B.powod + " · runda " + Math.min(B.round, RPG_STROJ.limitRund), "", "Bohater      obraż. leczenie tarcze umiej."];
  B.units.filter(u => u.side === "H").forEach(u => {
    L.push((u.name + (u.dead ? " ✖" : "") + "            ").slice(0, 12) + [u.stats.dmg, u.stats.heal, u.stats.tarcza].map(x => String(x).padStart(8)).join("") + String(u.stats.um).padStart(7));
  });
  if (P.lok !== null) L.push("", ...oNagrodaTekst(oNagroda(O, P.lok, B.win)));
  $("btSklad").textContent = P.lok !== null ? "🗺️ Mapa" : "Zmień skład";
  $("wynTxt").textContent = L.join("\n");
  $("okWynik").hidden = false;
}

function pPokazLog() {
  $("logTxt").textContent = P.B.log.map(l => "R" + l.r + "  " + l.txt).join("\n");
  $("okLog").hidden = false;
  const pre = $("logTxt"); pre.scrollTop = pre.scrollHeight;
}

function pPetla(ts) {
  const dt = Math.min(0.1, P.ost ? (ts - P.ost) / 1000 : 0); P.ost = ts;
  const B = P.B;
  if (B && !$("ekWalka").hidden) {
    if (!P.pauza && !B.over && $("okLog").hidden) {
      P.acc += dt * P_TEMPA[P.tempoI];
      if (P.acc >= P_KROK) { P.acc -= P_KROK; pDodajZdarzenia(B, wKrok(B)); }
    }
    if (B.over && !P.wynikPokazany) { P.acc += dt; if (P.acc > 1.2) pWynik(); }
    pKartyOdswiez();
    pRysuj(B, dt);
  }
  requestAnimationFrame(pPetla);
}

function pInit() {
  pWczytaj(); pWybor();
  $("btWalcz").onclick = () => pStart();
  $("btSym").onclick = pSymulacja;
  $("btPauza").onclick = () => { P.pauza = !P.pauza; pPrzyciski(); };
  $("btAuto").onclick = () => { P.auto = !P.auto; pZapisz(); pPrzyciski(); };
  $("btTempo").onclick = () => { P.tempoI = (P.tempoI + 1) % P_TEMPA.length; pZapisz(); pPrzyciski(); };
  $("btLog").onclick = pPokazLog;
  $("btRestart").onclick = () => pStart(false);
  $("btWyjdz").onclick = () => { P.B = null; P.lok !== null ? oEkran("ekMapa") : oEkran("ekWybor"); };
  $("btPomin").onclick = () => { const B = P.B; if (!B || B.over) return; let k = 0; while (!B.over && k++ < 5000) wKrok(B); P.acc = 1.2; };
  $("btSuper").onclick = () => { if (P.B && wSuperGotowa(P.B)) P.B.superQ = true; };
  $("btZnowu").onclick = () => pStart();
  $("btSklad").onclick = () => { $("okWynik").hidden = true; $("btWyjdz").onclick(); };
  $("btWynLog").onclick = () => { $("okWynik").hidden = true; pPokazLog(); };
  document.querySelectorAll("[data-zamknij]").forEach(b => b.onclick = () => {
    b.closest(".okno").hidden = true;
    if (P.B && P.B.over) $("okWynik").hidden = false;
  });
  $("pole").addEventListener("pointerdown", e => {
    if (!P.B) return;
    const r = e.target.getBoundingClientRect();
    wUstawCel(P.B, pKtoPod(P.B, e.clientX - r.left, e.clientY - r.top));
  });
  window.addEventListener("resize", () => { if (P.B) pRozmiar(); });
  requestAnimationFrame(pPetla);
}
pInit();
