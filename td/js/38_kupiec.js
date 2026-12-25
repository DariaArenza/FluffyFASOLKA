// 38_kupiec.js — Little Bean Defense: wędrowny kupiec, działanie (projekt i liczby: docs/td/kupiec.md). Rysunki – 38b, okienko i przycisk – 38c.
// Jeż z kramem przylatuje w przerwie po fali 23, 28, 33 i dalej co 5, odlatuje, gdy rusza fala. Ma 3 losowe towary, kupuje się jeden na wizytę.
// Stan (zapis 33e): TD.kup = { w: po której fali wizyta, l: towary, zz: żywioły drogowskazu, fz: kolor farby, b: co kupiono } – zawsze podmieniany
// w całości, bo stary obiekt może być w zapisie; działania to liczby „do której fali włącznie”: TD.kocD i kocN (ile jeszcze stworów), TD.bocD, TD.mglaD;
// TD.drogW i drogZ – fala z wybranym żywiołem; farba siedzi w wieży: w.farZ, w.farD. Niezapisywane: TD.kupL (przylot), TD.bocL (bocian w locie), TD.farP.
let KUP = {
  od: 23,
  co: 5,
  ile: 5, // tyle fal działają towary
  cena: 50, // średnia cena = cena × (fala − cenaOd)
  cenaOd: 15,
  koc: 3, // ile stworów przyjmie koc
  boc: 0.85, // od tej części drogi bocian zabiera stwora
  bocT: 1.5, // ile s go niesie
};
// Towary: n – nazwa, k – ile razy średnia cena, c / cl – kolor i tło karty, ok – kiedy może być w ofercie, op – opis
const KUP_T = {
  drog: { n: "Fałszywy drogowskaz", k: 0.5, c: "#4C9A72", cl: "#DFF3E4", op: () => "Zmyli stwory: w następnej fali wszystkie mają żywioł, który wybierzesz." },
  mgla: {
    n: "Mgła zapomnienia",
    k: 0.5,
    c: "#7E62C4",
    cl: "#EAE3FA",
    ok: () => !!TD.ucz || kupNauka(TD.wave + KUP.ile) > kupNauka(TD.wave),
    op: () => (TD.ucz ? `Stwory zapomną wieżę, którą znają (${TD_TOWERS[TD.ucz].n}). ` : "") + `Przez ${KUP.ile} fal nie nauczą się żadnej nowej.`,
  },
  koc: { n: "Miękki koc", k: 1, c: "#3F87C4", cl: "#DDEEFB", op: () => `Przez ${KUP.ile} fal pierwsze ${KUP.koc} stwory, które dojdą do bazy, nie zabiorą żyć. Nie działa na bossa.` },
  boc: { n: "Bocian", k: 1, c: "#D9603F", cl: "#FDE7DC", op: () => `Przez ${KUP.ile} fal raz w każdej fali odniesie stwora spod bazy na początek drogi. Bossa nie uniesie.` },
  far: {
    n: "Farba żywiołów",
    k: 1,
    c: "#DE8F2C",
    cl: "#FDEED6",
    ok: () => TD.towers.some(kupMaluj),
    op: () => `Farba ${ZY[TD.kup.fz].d}: wybrana wieża przez ${KUP.ile} fal bije też tym żywiołem.${kupMocna(TD.kup.fz)}`,
  },
  pac: { n: "Tajemnicza paczka", k: 2, c: "#B4763F", cl: "#F6E7D3", ok: () => kupKarty().length > 0, op: () => "W środku jest karta nagrody. Nie wiadomo która, ale działa do końca gry." },
};
const kupFala = (w) => w >= KUP.od && (w - KUP.od) % KUP.co === 0;
const kupWizyta = () => !!TD.L && !!TD.inf && TD.mode === "build" && kupFala(TD.wave); // kupiec jest na mapie
const kupKupione = () => !!TD.kup && TD.kup.w === TD.wave && !!TD.kup.b;
const kupCena = (id) => Math.round((KUP_T[id].k * KUP.cena * (TD.wave - KUP.cenaOd)) / 5) * 5;
// Czy działanie „do fali d” trwa: w fali, a w przerwie – czy obejmie następną
const kupTrwa = (d) => d >= (TD.mode === "wave" ? TD.wave : TD.wave + 1);
const kupZostalo = (d) => d - (TD.mode === "wave" ? TD.wave - 1 : TD.wave);
// Ile było nauk stworów do fali w włącznie (36)
const kupNauka = (w) => (w < UCZ.od ? 0 : 1 + Math.floor((w - UCZ.od) / UCZ.co));
const kupKarty = () => Object.keys(TD_KART).filter((id) => TD_KART[id][0] !== "n" && !kar(id) && (!TD_KART[id][3] || TD_KART[id][3]()));
// Na które stwory jest mocny żywioł z
const kupMocna = (z) => {
  const l = ZY_ST.filter((q) => ZY[q].slab.includes(z)).map((q) => ZY[q].d);
  return l.length ? ` Mocna na stwory ${zyLaczZ(l)}.` : "";
};
function kupLos(n) {
  const r = tdRng((TD.kartS || 1) + 7717 * TD.wave + 40503 * n);
  for (let i = 0; i < 4; i++) r(); // pierwsze losy z podobnych ziaren są prawie takie same
  return r;
}
// Oferta tej wizyty: losowana raz i zapisana z grą, więc wczytanie jej nie zmienia
function kupOferta() {
  if (TD.kup && TD.kup.w === TD.wave) return TD.kup;
  const r = kupLos(1),
    los = (l) => l.splice(Math.floor(r() * l.length), 1)[0],
    zy = ZY_ST.filter((z) => z !== zyFala(TD.L, TD.wave + 1)[0]), // bez żywiołu, którego i tak jest najwięcej
    farby = Object.keys(ZY),
    l = [];
  TD.kup = { w: TD.wave, zz: [los(zy), los(zy)], fz: los(farby), l };
  const ok = Object.keys(KUP_T).filter((id) => !KUP_T[id].ok || KUP_T[id].ok());
  while (l.length < 3 && ok.length) l.push(los(ok));
  return TD.kup;
}
// Kupno: p – żywioł drogowskazu albo wieża do pomalowania; false – za mało monet
function kupBierz(id, p) {
  if (!kupWizyta() || kupKupione() || !kupOferta().l.includes(id) || !tdPay(kupCena(id), 0)) return false;
  const d = TD.wave + KUP.ile;
  TD.kup = Object.assign({}, TD.kup, { b: id });
  TD.farP = 0;
  if (id === "drog") ((TD.drogW = TD.wave + 1), (TD.drogZ = p), (TD.zyB = 8), tdMsg(`Drogowskaz obrócony! Następna fala: ${ZY[p].n}`, 2.6));
  else if (id === "mgla") ((TD.ucz = null), (TD.szk = {}), (TD.mglaD = d), tdMsg(`Stwory wszystko zapomniały! Spokój do ${d}. fali`, 3));
  else if (id === "koc") ((TD.kocD = d), (TD.kocN = KUP.koc), tdMsg(`Miękki koc leży pod kryształem do ${d}. fali`, 3));
  else if (id === "boc") ((TD.bocD = d), tdMsg(`Bocian pomaga do ${d}. fali`, 3));
  else if (id === "far") {
    p.farZ = TD.kup.fz;
    p.farD = d;
    tdFx(p.x, p.y - 14, ZY[p.farZ].c, 16, true);
    tdMsg(`${TD_TOWERS[p.k].n} bije też żywiołem ${ZY[p.farZ].d} do ${d}. fali`, 3);
  } else {
    const l = kupKarty(),
      k = l[Math.floor(kupLos(2)() * l.length)];
    TD.karty = (TD.karty || []).concat(k);
    tdMsg("W paczce była karta: " + TD_KART[k][1], 3);
    TD_KARW.sel = TD.karty.length - 1;
    TD_KARW.open = !kupBot;
  }
  tdSfx("kupk");
  tdGraSave();
  return true;
}
let kupBot = false; // gracz-automat (symulacja) nie otwiera okienek

// ---------- farba ----------
// Żywioły wieży na mapie razem z farbą
const zyWM = (w) => (w.farZ && kupTrwa(w.farD) && !zyW(w.k).includes(w.farZ) ? zyW(w.k).concat(w.farZ) : zyW(w.k));
const kupMaluj = (w) => prStrzela(w) && !zyW(w.k).includes(TD.kup.fz);
const kupMalujTu = (mx, my) => TD.towers.find((w) => kupMaluj(w) && Math.abs(mx - w.x) < 22 * tdTopK() && my > w.y - 52 * tdTopK() && my < w.y + 10);
// Łączenie wież: farba przechodzi na nową (tdMerge, 24e)
function kupPolacz(a, b) {
  if (b.farZ && b.farD > (a.farD || 0)) ((a.farZ = b.farZ), (a.farD = b.farD));
}

// ---------- koc i bocian ----------
const kupStart = () => ((TD.bocF = 0), (TD.farP = 0)); // początek fali (tdStartWave, 25)
// Stwór doszedł do bazy: true – koc przyjął go za darmo (tdUpdEnemies, 25c)
function kupKoc(e) {
  if (!(TD.kocN > 0) || !kupTrwa(TD.kocD) || TD_EN[e.t].boss) return false;
  TD.kocN -= 1;
  TD.rings.push({ k: "tarcza", x: TD.L.base[0], y: TD.L.base[1] - 24, r: 46, t: 0, max: 0.8 });
  tdMsg(TD.kocN ? `Miękki koc! Przyjmie jeszcze ${TD.kocN}` : "Miękki koc! To był ostatni raz", 1.8);
  tdSfx("koc");
  return true;
}
// Raz w fali: stwór, który pierwszy dojdzie prawie do bazy, wraca na początek (tdSim, 25)
function kupBocian(dt) {
  const b = TD.bocL;
  if (b) {
    if ((b.t += dt) < b.max) return;
    TD.bocL = null;
    const e = b.e;
    if (e.hp <= 0) return; // wieże dobiły go w locie
    e.d = e.seg = 0;
    e.route = tdCurRoute();
    tdPosAt(e);
    tdFx(e.x, e.y, "#FFFFFF", 8, true);
    TD.enemies.push(e);
    return;
  }
  if (TD.bocF || !(TD.bocD >= TD.wave)) return;
  let e = null;
  for (const q of TD.enemies) if (q.hp > 0 && !TD_EN[q.t].boss && !(q.jmp > 0) && !(q.pch > 0) && q.d / q.route.len > (e ? e.d / e.route.len : KUP.boc)) e = q;
  if (!e) return;
  TD.bocF = 1;
  TD.enemies = TD.enemies.filter((q) => q !== e);
  TD.bocL = { e, x0: e.x, y0: e.y, x1: TD.L.gate[0], y1: TD.L.gate[1], t: 0, max: KUP.bocT };
  tdSfx("boc");
}

// ---------- przylot i odlot ----------
// Gdzie staje na mapie (numer w TD_LEVELS): przy górnym brzegu, z dala od drogi i kręgów
const KUP_M = [
  [490, 50],
  [600, 60],
  [480, 50],
  [545, 74],
];
const kupMiejsce = () => KUP_M[TD.lv] || [TD_W / 2, 60];
const KUP_LOT = 1.8; // s
// co klatkę prawdziwego czasu (updateTD, 25b)
function kupTick(dt) {
  if (TD.kupL) TD.kupL.t += dt;
  if (kupWizyta()) {
    kupOferta();
    if (!TD.kupL || TD.kupL.od) {
      TD.kupL = { t: 0, od: 0 };
      TD.kupM = !kupKupione();
      tdSfx("kup");
    }
    // zaprasza, gdy już wylądował i nic innego nie jest na ekranie; pierwszym razem okienkiem „Co robić”
    if (TD.kupM && TD.kupL.t > KUP_LOT && !TD.msg && !TD.menu && !TD.merge) {
      TD.kupM = false;
      try {
        if (TD_TIPS && !localStorage.getItem("lbd_kup")) return kupPoznaj();
      } catch (err) {}
      tdMsg("Przyleciał wędrowny kupiec! " + (kupWidac() ? "Dotknij kramu" : "Dotknij „Kupiec” po lewej"), 3);
    }
  } else if (TD.kupL) {
    if (!TD.kupL.od) ((TD.kupL = { t: 0, od: 1 }), tdSfx("kupo"));
    if (TD.kupL.t > KUP_LOT) TD.kupL = null;
  }
}
