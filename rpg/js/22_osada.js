// RPG „Mysia Wyprawa” – ekrany wyprawy: Mysia Osada (baza), mapa lokacji, Sala Bohaterów, Kuźnia.
// Postęp i nagrody: 15_postep.js (stan O); walka: 20_poligon.js (P.lok = nr lokacji).

let O = oWczytaj();

function oEkran(id) {
  document.querySelectorAll(".ekran").forEach(e => e.hidden = e.id !== id);
  document.querySelectorAll(".portfel").forEach(e => e.innerHTML = "🪙 <b>" + O.monety + "</b> monet · 🧀 <b>" + O.kr + "</b> Serowych kryształków");
  if (id === "ekOsada") oOsada();
  if (id === "ekMapa") oMapa();
  if (id === "ekSala") oSala();
  if (id === "ekKuznia") oKuznia();
  if (id === "ekSzkola") oSzkola();
  if (id === "ekKramik") oKramik();
  if (id === "ekStudnia") sEkran();
  if (id === "ekWybor") pWybor();
}

function oFront() { return O.druzyna.filter(id => O.linie[id] === "F").length; }
function oDruzynaOk() { return O.druzyna.length === 5 && oFront() === 2; }
function oGwiazdki(g) { return "★".repeat(g) + "☆".repeat(5 - g); }

function oOsada() {
  const B = [
    { ik: "🗺️", nm: "Wyprawa", op: "Mapa okolic Osady – " + Object.keys(O.wyg).length + "/" + RPG_LOK.length + " miejsc uwolnionych", go: "ekMapa" },
    { ik: "🛡️", nm: "Sala Bohaterów", op: "Poziomy, ustawienie i lider drużyny", go: "ekSala" },
    { ik: "⚒️", nm: "Kuźnia", op: "Ulepszenia broni i strojów za monety", go: "ekKuznia" },
    { ik: "🧀", nm: "Serowa Studnia", op: "Przywoływanie nowych bohaterów" + (O.st.darmo ? " – pierwsze za darmo!" : " · " + Object.keys(O.boh).length + " w kolekcji"), go: "ekStudnia" },
    { ik: "🧺", nm: "Kramik", op: (() => { const n = RPG_WSZYSCY.reduce((a, id) => a + sNadmiar(O, id), 0); return n ? "Nadmiar fragmentów: " + n + " 🧩 do wymiany" : "Wymiana nadmiaru fragmentów (ponad ★5)"; })(), go: "ekKramik" },
    { ik: "🎓", nm: "Mysia Szkoła", op: "Rezerwa XP: " + O.rez + " – szkolenie do poz. " + oProgSzkoly(O), go: "ekSzkola" },
    { ik: "🧪", nm: "Poligon", op: "Walki testowe bez nagród", go: "ekWybor" }
  ];
  const el = $("budynki"); el.innerHTML = "";
  B.forEach(b => {
    const d = document.createElement("button"); d.className = "bud" + (b.off ? " off" : "");
    d.innerHTML = `<span class="ik">${b.ik}</span><b>${b.nm}</b><small>${b.op}</small>`;
    if (!b.off) d.onclick = () => { if (b.go === "ekWybor") P.lok = null; oEkran(b.go); };
    el.appendChild(d);
  });
}

function oMapa() {
  const el = $("mapa"); el.innerHTML = "";
  RPG_LOK.forEach((l, i) => {
    const otw = i < O.odbl, ile = O.wyg[l.id] || 0;
    const d = document.createElement("button");
    d.className = "lok" + (otw ? "" : " zamk") + (l.boss ? " boss" : "") + (otw && !ile ? " nowa" : "");
    const wrogi = l.sklad.map(e => RPG_WROG[e.t].icon).join("");
    d.innerHTML = `<span class="ik">${otw ? l.icon : "🔒"}</span><span class="nm">${l.nazwa}<small>poz. ${l.poz} · ${wrogi}</small></span>
      <span class="st">${!otw ? "" : ile ? "✔ " + ile + "×" : "NOWE"}</span>`;
    if (otw) d.onclick = () => oLokacja(i);
    el.appendChild(d);
  });
}

// Okienko lokacji: opis, wrogowie, nagrody, prognoza, Walcz.
function oLokacja(i) {
  const l = RPG_LOK[i], K = RPG_KAMP_STROJ, ok = oDruzynaOk();
  $("lokTyt").textContent = l.icon + " " + l.nazwa;
  const xp = K.xpWalka * l.poz * (l.boss ? K.xpBoss : 1), mon = K.monetyWalka * l.poz * (l.boss ? K.monetyBoss : 1);
  $("lokTxt").innerHTML = `<p>${l.opis}</p><p>Poziom lokacji: <b>${l.poz}</b><br>Wrogowie: ${l.sklad.map(e => RPG_WROG[e.t].icon + " " + RPG_WROG[e.t].name).join(", ")}</p>
    <p>Nagroda: ${xp} XP dla każdego bohatera · 🪙 ${mon}${O.wyg[l.id] ? "" : " · 🧀 " + l.kr + " za pierwsze zwycięstwo"}</p>
    <p id="lokProg" class="prog">${ok ? "Prognoza: liczę…" : "Najpierw ustaw drużynę w Sali Bohaterów (5 bohaterów, 2 z przodu)."}</p>`;
  $("btLokWalcz").disabled = !ok;
  $("btLokWalcz").onclick = () => { $("okLok").hidden = true; P.lok = i; pStart(); };
  $("okLok").hidden = false;
  P.prog = null;
  if (ok) setTimeout(() => {
    P.prog = wPrognoza(oCfg(O, l, 1, true), 150);
    $("lokProg").innerHTML = "Prognoza: <b>" + P.prog.proc + "% wygranych</b> – " + P.prog.werdykt;
  }, 60);
}

function oNagrodaTekst(R) {
  const L = [];
  if (R.monety || R.kr) L.push("Nagroda: 🪙 +" + R.monety + (R.kr ? "  🧀 +" + R.kr + " (pierwsze zwycięstwo!)" : ""));
  else L.push("Bez monet – ale drużyna trochę się nauczyła.");
  Object.keys(R.xp).forEach(id => {
    const x = R.xp[id], h = O.boh[id];
    L.push((RPG_BOH[id].krotko + "          ").slice(0, 10) + ("+" + x.xp + " XP").padStart(9) + "  poz. " + h.poz +
      (x.awans ? "  ⬆ awans!" : h.poz >= RPG_KAMP_STROJ.limitPoz ? "  (limit)" : ""));
  });
  if (R.rez) L.push("🎓 Rezerwa XP +" + R.rez + " (dla Mysiej Szkoły)");
  if (R.frag) L.push("🧩 " + RPG_BOH[R.frag.id].krotko + ": +" + R.frag.n + " fragm.");
  if (R.nowa) L.push("", "🗺️ Nowe miejsce na mapie: " + R.nowa.nazwa);
  if (R.pierwsza && R.boss) L.push("", "🎉 Okolice Osady uwolnione z mgły!");
  return L;
}

// Sala: drużyna (5) na górze, reszta kolekcji niżej; linia, lider, ranga za fragmenty.
function oSala() {
  const el = $("sala"); el.innerHTML = "";
  const wszy = RPG_WSZYSCY.filter(id => O.boh[id]);
  const kol = O.druzyna.concat(wszy.filter(id => !O.druzyna.includes(id)));
  kol.forEach((id, n) => {
    const D = RPG_BOH[id], h = O.boh[id], m = oMn(O, id), lim = h.poz >= RPG_KAMP_STROJ.limitPoz, wD = O.druzyna.includes(id);
    if (n === O.druzyna.length && n < kol.length) { const t = document.createElement("h2"); t.textContent = "Rezerwa"; el.appendChild(t); }
    const kR = sKosztRangi(O, id), Rz = RPG_RZ[D.rz];
    const w = document.createElement("div"); w.className = "boh" + (wD ? "" : " rez");
    w.innerHTML = `<span class="ik" style="background:${D.futro};box-shadow:0 0 0 2px ${Rz.kolor}">${D.icon}</span>
      <span class="nm">${D.name} · <b>poz. ${h.poz}</b> <span class="gw">${oGwiazdki(h.gw)}</span><small>${D.rola} · <span style="color:${Rz.kolor}">${Rz.nazwa}</span> · HP ${Math.round(D.hp * m.hp)} · Atak ${Math.round(D.atk * m.atk)} · Obr. ${Math.round(D.def * m.def)}</small>
      <span class="xp"><i style="width:${lim ? 100 : 100 * h.xp / oXpDo(h.poz)}%"></i></span><small>${lim ? "limit poziomu" : h.xp + " / " + oXpDo(h.poz) + " XP"} · 🧩 ${h.fr}${kR ? "/" + kR : ""}</small></span>
      ${kR && h.fr >= kR ? '<button class="bt mal ranga" title="Awans rangi">★+</button>' : ""}
      <button class="bt mal dru">${wD ? "−" : "+"}</button>
      ${wD ? `<button class="bt lin">${O.linie[id] === "F" ? "Przód" : "Tył"}</button><button class="bt lider${O.lider === id ? " on" : ""}" title="Lider">★</button>` : ""}`;
    w.querySelector(".nm").onclick = () => oKarta(id);
    const rg = w.querySelector(".ranga");
    if (rg) rg.onclick = () => { const g = O.boh[id].gw + 1; if (sAwansRangi(O, id)) { alert(D.krotko + ": ranga " + oGwiazdki(g) + " – " + sNagrodaRangi(g)); oSala(); } };
    w.querySelector(".dru").onclick = () => {
      if (wD) O.druzyna = O.druzyna.filter(x => x !== id);
      else if (O.druzyna.length < 5) O.druzyna.push(id);
      else { alert("W drużynie jest już 5 bohaterów – najpierw kogoś zdejmij (−)."); return; }
      if (!O.druzyna.includes(O.lider) && O.druzyna.length) O.lider = O.druzyna[0];
      oZapisz(O); oSala();
    };
    if (wD) {
      w.querySelector(".lin").onclick = () => { O.linie[id] = O.linie[id] === "F" ? "B" : "F"; oZapisz(O); oSala(); };
      w.querySelector(".lider").onclick = () => { O.lider = id; oZapisz(O); oSala(); };
    }
    el.appendChild(w);
  });
  const f = oFront(), n = O.druzyna.length;
  $("salaUwaga").textContent = n !== 5 ? "W drużynie musi być 5 bohaterów (teraz: " + n + ")." : f === 2 ? "" : "Z przodu musi stać dokładnie 2 bohaterów (teraz: " + f + ").";
}

// Karta bohatera (dotknięcie imienia): wygląd, umiejętności, rangi.
function oKarta(id) {
  const D = RPG_BOH[id], h = O.boh[id], Rz = RPG_RZ[D.rz];
  $("kartaTyt").textContent = D.icon + " " + D.name;
  const um = ["p", 1, 2, "pas", "s"].map(k => `<p><b>${{ p: "Podstawowy", 1: "Umiejętność 1", 2: "Umiejętność 2", pas: "Pasywna", s: "★ Super (lider)" }[k]}: ${D.um[k].nazwa}</b>${D.um[k].koszt ? " (" + D.um[k].koszt + ")" : ""} – ${D.um[k].opis}</p>`).join("");
  const rangi = [2, 3, 4, 5].map(g => `<li${h && h.gw >= g ? ' class="ma"' : ""}>${oGwiazdki(g)} (${RPG_STUDNIA_STROJ.rangi[g]} 🧩): ${sNagrodaRangi(g)}</li>`).join("");
  $("kartaTxt").innerHTML = `<p><span style="color:${Rz.kolor}">${Rz.nazwa}</span> · ${D.rola} · ${D.linia === "F" ? "przód" : "tył"} · ${D.kind === "wrecz" ? "wręcz" : "z dystansu"}${D.kamp ? " · tylko z kampanii" : ""}</p>
    ${D.wyglad ? "<p><i>" + D.wyglad + "</i></p>" : ""}<p>HP ${D.hp} · Atak ${D.atk} · Obrona ${D.def} · Szybkość ${D.spd} · Energia ${D.en}</p>${um}<p><b>Rangi</b></p><ul class="rangi">${rangi}</ul>`;
  $("okKarta").hidden = false;
}

function oKuznia() {
  const el = $("kuznia"); el.innerHTML = "";
  O.druzyna.concat(RPG_WSZYSCY.filter(id => O.boh[id] && !O.druzyna.includes(id))).forEach(id => {
    const D = RPG_BOH[id], h = O.boh[id];
    const w = document.createElement("div"); w.className = "boh";
    w.innerHTML = `<span class="ik" style="background:${D.futro}">${D.icon}</span><span class="nm">${D.krotko}<small>${D.rola}</small></span>`;
    ["bron", "stroj"].forEach(co => {
      const k = oKoszt(O, id, co), b = document.createElement("button");
      b.className = "bt kuz";
      b.innerHTML = RPG_KUZNIA[co].icon + " " + h[co] + "/" + RPG_KAMP_STROJ.kuzniaMax + "<small>" + (k ? "🪙 " + k : "maks.") + "</small>";
      b.disabled = !k || O.monety < k;
      b.onclick = () => { if (oUlepsz(O, id, co)) oEkran("ekKuznia"); };
      w.appendChild(b);
    });
    el.appendChild(w);
  });
}

// Mysia Szkoła: bohaterowie poniżej progu (najpierw najniżsi), +1 poziom albo do progu.
function oSzkola() {
  const prog = oProgSzkoly(O), el = $("szkola"); el.innerHTML = "";
  $("szkRez").innerHTML = "🎓 Rezerwa XP: <b>" + O.rez + "</b> · próg szkolenia: <b>poz. " + prog + "</b>";
  const kol = RPG_WSZYSCY.filter(id => O.boh[id] && O.boh[id].poz < prog).sort((a, b) => O.boh[a].poz - O.boh[b].poz);
  if (!kol.length) { el.innerHTML = '<p class="opis">Wszyscy bohaterowie są na progu albo wyżej – nikogo nie trzeba doganiać. Rezerwa poczeka na nowych bohaterów.</p>'; return; }
  kol.forEach(id => {
    const D = RPG_BOH[id], h = O.boh[id], wD = O.druzyna.includes(id);
    const w = document.createElement("div"); w.className = "boh" + (wD ? "" : " rez");
    w.innerHTML = `<span class="ik" style="background:${D.futro}">${D.icon}</span><span class="nm">${D.krotko} · <b>poz. ${h.poz}</b><small>${wD ? "w drużynie" : "w rezerwie"} · do progu ${oXpDoPoz(O, id, prog)} XP</small>
      <span class="xp"><i style="width:${100 * h.xp / oXpDo(h.poz)}%"></i></span></span>`;
    [["1", "+1 poz."], ["max", "Do progu"]].forEach(([ile, nm]) => {
      const k = oKosztSzkoly(O, id, ile), b = document.createElement("button");
      b.className = "bt kuz"; b.innerHTML = nm + "<small>" + (k ? "🎓 " + k : "brak XP") + "</small>";
      b.disabled = !k || O.rez < k;
      b.onclick = () => { oSzkol(O, id, ile); oSzkola(); };
      w.appendChild(b);
    });
    el.appendChild(w);
  });
}

// Kramik: nadmiar fragmentów (ponad ★5) → fragmenty wybranego startowego albo monety (16_studnia.js: sKramik).
let oKramCel = null;
function oKramik() {
  const ST = RPG_STUDNIA_STROJ, cele = sKramikCele(O);
  if (!cele.includes(oKramCel)) oKramCel = cele[0] || null;
  const ce = $("kramCele"); ce.innerHTML = "";
  if (!cele.length) ce.innerHTML = '<p class="opis mal">Wszyscy startowi mają już fragmenty do ★5 – zostają monety.</p>';
  cele.forEach(id => {
    const D = RPG_BOH[id], b = document.createElement("button");
    b.className = "bt mal" + (id === oKramCel ? " on" : ""); b.textContent = D.icon + " " + D.krotko + " " + O.boh[id].fr + "/" + sDoPiatej(O, id);
    b.onclick = () => { oKramCel = id; oKramik(); };
    ce.appendChild(b);
  });
  const el = $("kramik"); el.innerHTML = "";
  const kol = RPG_WSZYSCY.filter(id => sNadmiar(O, id) > 0);
  if (!kol.length) { el.innerHTML = '<p class="opis">Nikt nie ma nadmiaru fragmentów. Nadmiar pojawia się, gdy bohater ma więcej 🧩, niż potrzebuje do ★5.</p>'; return; }
  kol.forEach(id => {
    const D = RPG_BOH[id], h = O.boh[id], n = sNadmiar(O, id), par = Math.floor(n / ST.kramikZa);
    const w = document.createElement("div"); w.className = "boh";
    w.innerHTML = `<span class="ik" style="background:${D.futro}">${D.icon}</span><span class="nm">${D.krotko} <span class="gw">${oGwiazdki(h.gw)}</span><small>nadmiar ${n} 🧩 (z ${h.fr})</small></span>`;
    const cel = oKramCel && oKramCel !== id ? oKramCel : null, ileFr = cel ? Math.min(par, sDoPiatej(O, cel) - O.boh[cel].fr) : 0;
    const b1 = document.createElement("button"); b1.className = "bt kuz";
    b1.innerHTML = (cel ? RPG_BOH[cel].icon + " +" + ileFr + " 🧩" : "🧩 –") + "<small>za " + ileFr * ST.kramikZa + "</small>";
    b1.disabled = !ileFr; b1.onclick = () => { sKramik(O, id, cel); oEkran("ekKramik"); };
    const b2 = document.createElement("button"); b2.className = "bt kuz";
    b2.innerHTML = "🪙 +" + par * ST.kramikMonety + "<small>za " + par * ST.kramikZa + "</small>";
    b2.disabled = !par; b2.onclick = () => { sKramik(O, id, "monety"); oEkran("ekKramik"); };
    w.appendChild(b1); w.appendChild(b2); el.appendChild(w);
  });
}

function oInit() {
  document.querySelectorAll("[data-osada]").forEach(b => b.onclick = () => oEkran("ekOsada"));
  $("btReset").onclick = () => { if (confirm("Zacząć wyprawę od nowa? Poziomy, monety i mapa wrócą do początku.")) { O = oNowy(); oZapisz(O); oEkran("ekOsada"); } };
  oEkran("ekOsada");
}
oInit();
