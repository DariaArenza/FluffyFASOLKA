// RPG „Mysia Wyprawa” – działanie umiejętności bohaterów (opisy i koszty: 00_bohaterowie.js).
// Dla każdego: p (podstawowy), 1, 2 (aktywne), s (superumiejętność lidera),
// ok1/ok2 – czy w trybie auto użycie ma teraz sens. Pasywne są w silniku (10_walka.js: wAtak, wZadaj, wUnik).
// Cel umiejętności jednocelowej: cel drużyny (dotknięty wróg), inaczej jak atak podstawowy (C6).

function wCelDowolny(B, u) {
  const wr = wWrogowie(B, u);
  if (!wr.length) return null;
  if (B.target && wr.includes(B.target)) return B.target;
  return wr.reduce((a, b) => wProc(b) < wProc(a) ? b : a);
}

const RPG_UM = {
  bruno: {
    p(B, u) { wAtak(B, u, wCel(B, u, "wrecz"), 0.8, { nazwa: "Uderzenie pokrywką", wrecz: 1, podst: 1 }); },
    1(B, u) {
      wLog(B, u.name + ": Na mnie!");
      wStatus(B, u, "prow", 2, 0, u);
      wStatus(B, u, "obr", 2, 0.5, u);
      wTarcza(B, u, u, 0.15 * u.maxHp, 2, "Na mnie!");
    },
    2(B, u) { wSojusznicy(B, u).forEach(c => wTarcza(B, u, c, 0.15 * u.maxHp, 2, "Pokrywka w górę")); },
    s(B, u) {
      wSojusznicy(B, u).forEach(c => wTarcza(B, u, c, 0.12 * u.maxHp, 2, "Mur z pokrywek"));
      wStatus(B, u, "prow", 2, 0, u);
    },
    ok1(B, u) { return !u.st.prow && wProc(u) > 0.45; }, // auto: nie prowokuje, gdy sam ledwo stoi
    ok2(B, u) { return wSojusznicy(B, u).some(c => !c.st.tarcza); }
  },

  igielka: {
    p(B, u) { wAtak(B, u, wCel(B, u, "wrecz"), 1.0, { nazwa: "Ukłucie", wrecz: 1, podst: 1, kryt: 0.25 }); },
    1(B, u) {
      const c = wCel(B, u, "wrecz");
      if (wAtak(B, u, c, 1.0, { nazwa: "Zatruta igła", wrecz: 1 }) >= 0) wStatus(B, c, "truc", 3, 0.35 * u.atk, u);
    },
    2(B, u) {
      const c = wCelDowolny(B, u);
      if (!c) return;
      const m = 3 * (wProc(c) < 0.4 ? 2 : 1);
      wAtak(B, u, c, m, { nazwa: "Skok w cień" });
      if (c.dead) { u.en = Math.min(100, u.en + 40); wLog(B, u.name + " odzyskuje energię."); }
    },
    s(B, u) {
      wWrogowie(B, u).forEach(c => {
        if (wAtak(B, u, c, 3 * (wProc(c) < 0.5 ? 2 : 1), { nazwa: "Taniec szpilek" }) >= 0 && !c.dead) wStatus(B, c, "truc", 3, 0.35 * u.atk, u);
      });
    },
    ok1(B, u) { const c = wCel(B, u, "wrecz"); return !!c && !c.st.truc; }
  },

  lukrecja: {
    p(B, u) {
      const c = wCel(B, u, "dal");
      if (wAtak(B, u, c, 1.0, { nazwa: "Kulka lukru", podst: 1 }) >= 0 && !c.dead && B.rng() < 0.3) wStatus(B, c, "lepki", 2, 0, u);
    },
    1(B, u) {
      wWrogowie(B, u).forEach(c => { if (wAtak(B, u, c, 0.6, { nazwa: "Deszcz posypki" }) >= 0 && !c.dead) wStatus(B, c, "lepki", 2, 0, u); });
    },
    2(B, u) {
      let c = wCelDowolny(B, u);
      if (c && (c.st.odp || c.st.zam)) c = wWrogowie(B, u).find(x => !x.st.odp && !x.st.zam) || c;
      if (wAtak(B, u, c, 1.2, { nazwa: "Cukrowa skorupa" }) >= 0 && !c.dead) wStatus(B, c, "zam", 1, 0, u);
    },
    s(B, u) {
      const wr = wWrogowie(B, u);
      wr.forEach(c => { if (wAtak(B, u, c, 2.5, { nazwa: "Lukrowa zamieć" }) >= 0 && !c.dead) wStatus(B, c, "lepki", 2, 0, u); });
      wWrogowie(B, u).filter(c => !c.st.odp).forEach(c => wStatus(B, c, "zam", 1, 0, u));
      wWrogowie(B, u).forEach(c => { c.en = Math.max(0, c.en - 30); });
    },
    ok1(B, u) { return wWrogowie(B, u).filter(c => !c.st.lepki).length >= 2; },
    ok2(B, u) { return wWrogowie(B, u).some(c => !c.st.odp && !c.st.zam); }
  },

  pestka: {
    p(B, u) { wAtak(B, u, wCel(B, u, "dal"), 1.0, { nazwa: "Strzał z procy", podst: 1 }); },
    1(B, u) {
      const c = wCelDowolny(B, u);
      if (wAtak(B, u, c, 1.1, { nazwa: "Namierzenie" }) >= 0 && !c.dead) wStatus(B, c, "namierz", 3, 0, u);
    },
    2(B, u) {
      let c = wCelDowolny(B, u);
      const lepszy = wWrogowie(B, u).find(x => x.st.zam || x.st.namierz);
      if (!B.target && lepszy) c = lepszy;
      for (let i = 0; i < 3 && c && !c.dead; i++) {
        const mn = (c.st.zam || c.st.namierz) ? 1.5 : 1;
        wAtak(B, u, c, 0.8, { nazwa: "Grad pestek", mn });
      }
    },
    s(B, u) {
      let c = wWrogowie(B, u).find(x => x.st.namierz) || wCelDowolny(B, u);
      if (c && !c.dead) wStatus(B, c, "namierz", 3, 0, u);
      wSojusznicy(B, u).forEach(h => { if (c && !c.dead) wAtak(B, h, c, h === u ? 5 : 2.5, { nazwa: "Salwa" }); });
      if (c && !c.dead) { c.en = Math.max(0, c.en - 40); wLog(B, c.name + " traci rytm (−40 energii)."); }
    },
    ok1(B, u) { return !wWrogowie(B, u).some(c => c.st.namierz); }
  },

  rumianka: {
    p(B, u) {
      const r = wNajranniejszy(B, u);
      if (r && wProc(r) < 0.7) wLecz(B, u, r, 0.12 * r.maxHp + 1.5 * u.atk, "Napar");
      else wAtak(B, u, wCel(B, u, "dal"), 0.8, { nazwa: "Zioło", podst: 1 });
    },
    1(B, u) {
      const r = wNajranniejszy(B, u);
      if (!r) return;
      wLecz(B, u, r, 0.3 * r.maxHp + 2 * u.atk, "Kubek rumianku");
      wOczysc(B, r, 1);
    },
    2(B, u) {
      wSojusznicy(B, u).forEach(c => { wLecz(B, u, c, 3 * u.atk, "Herbatka"); wStatus(B, c, "hot", 2, 1.5 * u.atk, u); });
    },
    s(B, u) {
      wSojusznicy(B, u).forEach(c => { wLecz(B, u, c, 0.12 * c.maxHp, "Wielki dzbanek"); wOczysc(B, c, 9); });
    },
    ok1(B, u) { const r = wNajranniejszy(B, u); return !!r && (wProc(r) < 0.7 || RPG_ZLE.some(k => r.st[k])); },
    ok2(B, u) { const s = wSojusznicy(B, u); return s.filter(c => wProc(c) < 0.75).length >= 2; }
  }
};
