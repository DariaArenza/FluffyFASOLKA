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
  if (id === "ekWybor") pWybor();
}

function oFront() { return RPG_BOH_LISTA.filter(id => O.linie[id] === "F").length; }

function oOsada() {
  const B = [
    { ik: "🗺️", nm: "Wyprawa", op: "Mapa okolic Osady – " + Object.keys(O.wyg).length + "/" + RPG_LOK.length + " miejsc uwolnionych", go: "ekMapa" },
    { ik: "🛡️", nm: "Sala Bohaterów", op: "Poziomy, ustawienie i lider drużyny", go: "ekSala" },
    { ik: "⚒️", nm: "Kuźnia", op: "Ulepszenia broni i strojów za monety", go: "ekKuznia" },
    { ik: "🧀", nm: "Serowa Studnia", op: "Przywoływanie nowych bohaterów – wkrótce (zbieraj kryształki)", off: 1 },
    { ik: "🎓", nm: "Mysia Szkoła", op: "Szkolenie bohaterów z rezerwy – wkrótce", off: 1 },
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
  const l = RPG_LOK[i], K = RPG_KAMP_STROJ, ok = oFront() === 2;
  $("lokTyt").textContent = l.icon + " " + l.nazwa;
  const xp = K.xpWalka * l.poz * (l.boss ? K.xpBoss : 1), mon = K.monetyWalka * l.poz * (l.boss ? K.monetyBoss : 1);
  $("lokTxt").innerHTML = `<p>${l.opis}</p><p>Poziom lokacji: <b>${l.poz}</b><br>Wrogowie: ${l.sklad.map(e => RPG_WROG[e.t].icon + " " + RPG_WROG[e.t].name).join(", ")}</p>
    <p>Nagroda: ${xp} XP dla każdego bohatera · 🪙 ${mon}${O.wyg[l.id] ? "" : " · 🧀 " + l.kr + " za pierwsze zwycięstwo"}</p>
    <p id="lokProg" class="prog">${ok ? "Prognoza: liczę…" : "Najpierw ustaw drużynę w Sali Bohaterów (2 z przodu)."}</p>`;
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
  RPG_BOH_LISTA.forEach(id => {
    const x = R.xp[id], h = O.boh[id];
    L.push((RPG_BOH[id].krotko + "          ").slice(0, 10) + ("+" + x.xp + " XP").padStart(9) + "  poz. " + h.poz +
      (x.awans ? "  ⬆ awans!" : h.poz >= RPG_KAMP_STROJ.limitPoz ? "  (limit)" : ""));
  });
  if (R.nowa) L.push("", "🗺️ Nowe miejsce na mapie: " + R.nowa.nazwa);
  if (R.pierwsza && R.boss) L.push("", "🎉 Okolice Osady uwolnione z mgły!");
  return L;
}

function oSala() {
  const el = $("sala"); el.innerHTML = "";
  RPG_BOH_LISTA.forEach(id => {
    const D = RPG_BOH[id], h = O.boh[id], m = oMn(O, id), lim = h.poz >= RPG_KAMP_STROJ.limitPoz;
    const w = document.createElement("div"); w.className = "boh";
    w.innerHTML = `<span class="ik" style="background:${D.futro}">${D.icon}</span>
      <span class="nm">${D.name} · <b>poz. ${h.poz}</b><small>${D.rola} · HP ${Math.round(D.hp * m.hp)} · Atak ${Math.round(D.atk * m.atk)} · Obr. ${Math.round(D.def * m.def)}</small>
      <span class="xp"><i style="width:${lim ? 100 : 100 * h.xp / oXpDo(h.poz)}%"></i></span><small>${lim ? "limit poziomu" : h.xp + " / " + oXpDo(h.poz) + " XP"}</small></span>
      <button class="bt lin">${O.linie[id] === "F" ? "Przód" : "Tył"}</button>
      <button class="bt lider${O.lider === id ? " on" : ""}" title="Lider">★</button>`;
    w.querySelector(".lin").onclick = () => { O.linie[id] = O.linie[id] === "F" ? "B" : "F"; oZapisz(O); oSala(); };
    w.querySelector(".lider").onclick = () => { O.lider = id; oZapisz(O); oSala(); };
    el.appendChild(w);
  });
  const f = oFront();
  $("salaUwaga").textContent = f === 2 ? "" : "Z przodu musi stać dokładnie 2 bohaterów (teraz: " + f + ").";
}

function oKuznia() {
  const el = $("kuznia"); el.innerHTML = "";
  RPG_BOH_LISTA.forEach(id => {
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

function oInit() {
  document.querySelectorAll("[data-osada]").forEach(b => b.onclick = () => oEkran("ekOsada"));
  $("btReset").onclick = () => { if (confirm("Zacząć wyprawę od nowa? Poziomy, monety i mapa wrócą do początku.")) { O = oNowy(); oZapisz(O); oEkran("ekOsada"); } };
  oEkran("ekOsada");
}
oInit();
