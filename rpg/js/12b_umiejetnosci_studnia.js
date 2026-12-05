// RPG „Mysia Wyprawa” – działanie umiejętności bohaterów ze Studni (dane: 03_bohaterowie_studnia.js).
// Ten sam układ co 12_umiejetnosci.js. Pasywne z liczbami są w silniku (10_walka.js: wAtak, wUnik, wStworz, wTuraBohatera).

// Przednia linia wrogów (gdy pusta – wszyscy).
function wPrzodWrogow(B, u) {
  const wr = wWrogowie(B, u), f = wr.filter(c => c.line === "F");
  return f.length ? f : wr;
}
function wDodajEn(c, ile) { if (!c.dead) c.en = Math.min(100, c.en + ile); }
// Zielona łapka Szałwii: jej trucizny i leczenie w czasie silniejsze.
function wZiel(u) { return u.typ === "szalwia" ? 1 + 0.25 * wPas(u) : 1; }

Object.assign(RPG_UM, {
  okruszka: {
    p(B, u) { wAtak(B, u, wCel(B, u, "wrecz"), 1.0, { nazwa: "Zamach wałkiem", wrecz: 1, podst: 1 }); },
    1(B, u) { wPrzodWrogow(B, u).forEach(c => wAtak(B, u, c, 1.6, { nazwa: "Rozwałkowanie", wrecz: 1 })); },
    2(B, u) { wLecz(B, u, u, 0.25 * u.maxHp, "Drugie śniadanie"); wStatus(B, u, "sila", 2, 0.3, u); },
    s(B, u) {
      wWrogowie(B, u).forEach(c => wAtak(B, u, c, 2, { nazwa: "Wielki wypiek" }));
      wSojusznicy(B, u).forEach(c => wStatus(B, c, "sila", 2, 0.2, u));
    },
    ok1(B, u) { return wPrzodWrogow(B, u).length >= 2; },
    ok2(B, u) { return wProc(u) < 0.75 || !u.st.sila; }
  },

  kminek: {
    p(B, u) { wAtak(B, u, wCel(B, u, "dal"), 1.0, { nazwa: "Szczypta kminku", podst: 1 }); },
    1(B, u) {
      const wr = wWrogowie(B, u);
      const c = B.target && wr.includes(B.target) ? B.target : wr.reduce((a, b) => b.en > a.en ? b : a, wr[0]);
      if (wAtak(B, u, c, 1.3, { nazwa: "Pieprz w oczy" }) >= 0 && !c.dead) { c.en = Math.max(0, c.en - 35); wLog(B, c.name + " traci 35 energii."); }
    },
    2(B, u) { wSojusznicy(B, u).filter(c => c !== u).forEach(c => wDodajEn(c, 20)); wLog(B, u.name + ": drużyna +20 energii."); },
    s(B, u) {
      wWrogowie(B, u).forEach(c => { if (wAtak(B, u, c, 1.5, { nazwa: "Przyprawowa burza" }) >= 0 && !c.dead) c.en = Math.max(0, c.en - 40); });
      wSojusznicy(B, u).forEach(c => wDodajEn(c, 15));
    },
    ok1(B, u) { return wWrogowie(B, u).some(c => c.en >= 30); }
  },

  guzik: {
    p(B, u) { wAtak(B, u, wCel(B, u, "wrecz"), 0.8, { nazwa: "Pchnięcie guzikiem", wrecz: 1, podst: 1 }); },
    1(B, u) {
      wStatus(B, u, "prow", 2, 0, u);
      const r = wNajranniejszy(B, u); if (r) wTarcza(B, u, r, 0.2 * u.maxHp, 2, "Przyszyta tarcza");
    },
    2(B, u) {
      const r = wNajranniejszy(B, u);
      if (r) wLecz(B, u, r, 0.2 * r.maxHp, "Nić ratunku");
      wTarcza(B, u, u, 0.15 * u.maxHp, 2, "Nić ratunku");
      wStatus(B, u, "obr", 2, 0.3, u);
    },
    s(B, u) {
      wSojusznicy(B, u).forEach(c => { wTarcza(B, u, c, 0.18 * u.maxHp, 2, "Pikowana kołdra"); wLecz(B, u, c, 0.08 * c.maxHp, "Pikowana kołdra"); });
    },
    ok1(B, u) { return !u.st.prow && wProc(u) > 0.4; },
    ok2(B, u) { const r = wNajranniejszy(B, u); return !!r && wProc(r) < 0.75; }
  },

  szalwia: {
    p(B, u) {
      const c = wCel(B, u, "dal");
      if (wAtak(B, u, c, 1.0, { nazwa: "Gorzki liść", podst: 1 }) >= 0 && !c.dead && B.rng() < 0.25) wStatus(B, c, "truc", 2, 0.3 * u.atk * wZiel(u), u);
    },
    1(B, u) {
      wWrogowie(B, u).forEach(c => { if (wAtak(B, u, c, 0.5, { nazwa: "Kolczasty pnącz" }) >= 0 && !c.dead) wStatus(B, c, "truc", 2, 0.35 * u.atk * wZiel(u), u); });
    },
    2(B, u) {
      wSojusznicy(B, u).forEach(c => { wLecz(B, u, c, 2 * u.atk * wZiel(u), "Ożywcza rosa"); wStatus(B, c, "hot", 3, 2 * u.atk * wZiel(u), u); wOczysc(B, c, 1); });
    },
    s(B, u) {
      wWrogowie(B, u).forEach(c => { if (wAtak(B, u, c, 1.5, { nazwa: "Ogród ziół" }) >= 0 && !c.dead) wStatus(B, c, "truc", 3, 0.6 * u.atk * wZiel(u), u); });
      wSojusznicy(B, u).forEach(c => wStatus(B, c, "hot", 2, 1.6 * u.atk * wZiel(u), u));
    },
    ok1(B, u) { return wWrogowie(B, u).filter(c => !c.st.truc).length >= 2; },
    ok2(B, u) { return wSojusznicy(B, u).filter(c => wProc(c) < 0.8).length >= 2; }
  },

  cynamon: {
    p(B, u) { wAtak(B, u, wCel(B, u, "wrecz"), 1.0, { nazwa: "Cięcie wykałaczką", wrecz: 1, podst: 1 }); },
    1(B, u) { wSojusznicy(B, u).forEach(c => wStatus(B, c, "sila", 2, 0.3, u)); },
    2(B, u) {
      const pr = wPrzodWrogow(B, u);   // Szarża w najsilniejszego z przodu (cel drużyny ma pierwszeństwo)
      const c = B.target && pr.includes(B.target) ? B.target : pr.reduce((a, b) => b.hp > a.hp ? b : a, pr[0]);
      wAtak(B, u, c, c && c.boss ? 6 : 3, { nazwa: "Szarża", wrecz: 1 });
      wPrzodWrogow(B, u).filter(x => x !== c).forEach(x => wAtak(B, u, x, 1.0, { nazwa: "Szarża", wrecz: 1 }));
    },
    s(B, u) {
      wSojusznicy(B, u).forEach(c => { wStatus(B, c, "sila", 3, 0.3, u); wDodajEn(c, 25); wTarcza(B, u, c, 0.1 * c.maxHp, 2, "Wielka parada"); });
    },
    ok1(B, u) { return wSojusznicy(B, u).some(c => !c.st.sila); }
  },

  selenka: {
    p(B, u) {
      const c = wCel(B, u, "dal");
      if (wAtak(B, u, c, 1.0, { nazwa: "Księżycowy pył", podst: 1 }) >= 0 && !c.dead && B.rng() < 0.2) wStatus(B, c, "lepki", 2, 0, u);
    },
    1(B, u) {
      const c = wCelDowolny(B, u);
      if (wAtak(B, u, c, 2.0, { nazwa: "Promień pełni" }) >= 0 && !c.dead) wStatus(B, c, "namierz", 2, 0, u);
    },
    2(B, u) {
      wWrogowie(B, u).forEach(c => wAtak(B, u, c, 1.2, { nazwa: "Zaćmienie" }));
      wWrogowie(B, u).filter(c => !c.st.odp).forEach(c => wStatus(B, c, "zam", 1, 0, u));
    },
    s(B, u) {
      wWrogowie(B, u).forEach(c => wAtak(B, u, c, 3, { nazwa: "Serowa pełnia" }));
      wSojusznicy(B, u).forEach(c => { wLecz(B, u, c, 0.1 * c.maxHp, "Serowa pełnia"); wDodajEn(c, 20); });
    },
    ok2(B, u) { return wWrogowie(B, u).some(c => !c.st.odp && !c.st.zam); }
  }
});
