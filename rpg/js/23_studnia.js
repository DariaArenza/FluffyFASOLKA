// RPG „Mysia Wyprawa” – ekran Serowej Studni (przywoływanie, liczniki gwarancji, Znaczki, pula).
// Logika bez DOM: 16_studnia.js; karta bohatera: oKarta (22_osada.js).

function sEkran(W) {
  const st = O.st, ST = RPG_STUDNIA_STROJ;
  $("studSzanse").innerHTML = "Szanse: " + RPG_RZ_LISTA.map(k => `<span style="color:${RPG_RZ[k].kolor}">${RPG_RZ[k].nazwa} ${Math.round(RPG_RZ[k].szansa * 100)}%</span>`).join(" · ");
  $("studLicz").innerHTML = `Pewny Epicki lub lepszy za najwyżej <b>${ST.gwarEp - st.odEp}</b> · pewny Legendarny za najwyżej <b>${ST.gwarLeg - st.odLeg}</b><br>
    Dziesiątka ma zawsze min. 1 Rzadkiego · ✉️ Znaczki: <b>${st.znaczki}/${ST.znaczki}</b> (za ${ST.znaczki} – wybrany bohater)`;
  const b1 = $("btStud1"), b10 = $("btStud10");
  b1.innerHTML = st.darmo ? "🎁 Przywołaj ×1<small>za darmo – pewny Rzadki!</small>" : "🧀 Przywołaj ×1<small>" + ST.cena1 + " kryształków</small>";
  b10.innerHTML = "🧀 Przywołaj ×10<small>" + ST.cena10 + " kryształków</small>";
  b1.disabled = !st.darmo && O.kr < ST.cena1;
  b10.disabled = O.kr < ST.cena10;
  b1.onclick = () => sPokaz(sPrzywolaj(O, 1));
  b10.onclick = () => sPokaz(sPrzywolaj(O, 10));
  // Pula
  const el = $("studPula"); el.innerHTML = "";
  RPG_RZ_LISTA.slice().reverse().forEach(rz => (RPG_STUDNIA_PULA[rz] || []).forEach(id => {
    const D = RPG_BOH[id], h = O.boh[id], Rz = RPG_RZ[rz];
    const w = document.createElement("div"); w.className = "boh";
    w.innerHTML = `<span class="ik" style="background:${D.futro};box-shadow:0 0 0 2px ${Rz.kolor}">${D.icon}</span>
      <span class="nm">${D.name}<small><span style="color:${Rz.kolor}">${Rz.nazwa}</span> · ${D.rola}${h ? " · masz ✔ " + oGwiazdki(h.gw) : ""}</small></span>
      ${st.znaczki >= ST.znaczki ? '<button class="bt mal zn">✉️ ' + ST.znaczki + '</button>' : ""}`;
    w.querySelector(".nm").onclick = () => oKarta(id);
    const z = w.querySelector(".zn");
    if (z) z.onclick = () => { if (confirm("Wymienić " + ST.znaczki + " Znaczków na: " + D.name + "?")) sPokaz([sZnaczki(O, id)]); };
    el.appendChild(w);
  }));
}

// Wyniki przywołania – od najrzadszego.
function sPokaz(W) {
  if (!W || !W[0]) return;
  const el = $("studWynik"); el.innerHTML = "";
  W.slice().sort((a, b) => sNr(b.rz) - sNr(a.rz)).forEach(w => {
    const D = RPG_BOH[w.id], Rz = RPG_RZ[w.rz];
    const d = document.createElement("div"); d.className = "los" + (w.nowy ? " nowy" : "");
    d.style.borderColor = Rz.kolor;
    d.innerHTML = `<span class="ik" style="background:${D.futro}">${D.icon}</span><b>${D.krotko}</b><small style="color:${Rz.kolor}">${Rz.nazwa}</small><small>${w.nowy ? "NOWY!" : "+" + w.fr + " 🧩"}</small>`;
    d.onclick = () => oKarta(w.id);
    el.appendChild(d);
  });
  if (W.some(w => w.nowy)) {
    const p = document.createElement("p"); p.className = "opis mal studRada";
    p.textContent = "Nowy bohater zaczyna od poz. " + RPG_KAMP_STROJ.pozStart + " i czeka w Rezerwie – dodaj go do drużyny w Sali Bohaterów (+), a doszkol w Mysiej Szkole.";
    el.appendChild(p);
  }
  oEkran("ekStudnia");
}
