// RPG „Mysia Wyprawa” – TYMCZASOWI wrogowie testowi Poligonu (nie są projektem krain).
// Każdy wróg: atak podstawowy + 1 umiejętność (używa jej, gdy ma energię). Model energii jak u bohaterów.
// boss: Zamrożenie go nie zatrzymuje, tylko spowalnia (sekcja 30).

const RPG_WROG = {
  zuk: {
    id: "zuk", name: "Zamglony Żuk", icon: "🪲", kolor: "#7C7F9E", kind: "wrecz",
    hp: 1500, atk: 90, def: 70, spd: 80, en: 0,
    um: { nazwa: "Szarża", koszt: 60, opis: "Mocny cios wręcz (×1,7).",
      fn: function (B, u) { const c = wCel(B, u, "wrecz"); if (c) wAtak(B, u, c, 1.7, { wrecz: 1, nazwa: "Szarża" }); } }
  },
  komar: {
    id: "komar", name: "Mglisty Komar", icon: "🦟", kolor: "#9BA7B4", kind: "dal",
    hp: 600, atk: 105, def: 20, spd: 130, en: 0,
    um: { nazwa: "Ukąszenie", koszt: 40, opis: "Strzał + trucizna na 3 tury.",
      fn: function (B, u) { const c = wCel(B, u, "dal"); if (c && wAtak(B, u, c, 1.0, { nazwa: "Ukąszenie" }) >= 0) wStatus(B, c, "truc", 3, 0.3 * u.atk, u); } }
  },
  mglarz: {
    id: "mglarz", name: "Mglarz-pomocnik", icon: "🐀", kolor: "#8C8396", kind: "dal",
    hp: 800, atk: 85, def: 30, spd: 100, en: 0,
    um: { nazwa: "Gęsta mgła", koszt: 50, opis: "Wszyscy bohaterowie: słabe obrażenia + Lepki na 2 tury.",
      fn: function (B, u) { wWrogowie(B, u).forEach(c => { if (wAtak(B, u, c, 0.5, { nazwa: "Gęsta mgła" }) >= 0) wStatus(B, c, "lepki", 2, 0, u); }); } }
  },
  ropucha: {
    id: "ropucha", name: "Zamglona Ropucha", icon: "🐸", kolor: "#6F8F7A", kind: "wrecz", boss: 1,
    hp: 7200, atk: 145, def: 60, spd: 90, en: 0,
    um: { nazwa: "Rechot", koszt: 60, opis: "Fala dźwięku: wszyscy bohaterowie (×0,9).",
      fn: function (B, u) { wWrogowie(B, u).forEach(c => wAtak(B, u, c, 0.9, { nazwa: "Rechot" })); } }
  }
};

// Grupy wrogów do wyboru na Poligonie. line: "F" przód, "B" tył.
const RPG_GRUPY = {
  latwa: { nazwa: "Mały patrol (łatwa)", sklad: [{ t: "zuk", l: "F" }, { t: "komar", l: "B" }, { t: "komar", l: "B" }] },
  patrol: { nazwa: "Patrol mgły", sklad: [{ t: "zuk", l: "F" }, { t: "zuk", l: "F" }, { t: "komar", l: "B" }, { t: "komar", l: "B" }, { t: "mglarz", l: "B" }] },
  roj: { nazwa: "Rój komarów", sklad: [{ t: "zuk", l: "F" }, { t: "komar", l: "F" }, { t: "komar", l: "B" }, { t: "komar", l: "B" }, { t: "komar", l: "B" }] },
  boss: { nazwa: "Boss: Zamglona Ropucha", sklad: [{ t: "ropucha", l: "F" }, { t: "zuk", l: "F" }, { t: "mglarz", l: "B" }] }
};
const RPG_GRUPY_LISTA = ["latwa", "patrol", "roj", "boss"];
