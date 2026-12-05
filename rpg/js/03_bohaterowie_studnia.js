// RPG „Mysia Wyprawa” – bohaterowie z Serowej Studni (PROPOZYCJA, czat 10; sekcja 35 dokumentu).
// Same dane (jak 00_bohaterowie.js); działanie umiejętności: 12b_umiejetnosci_studnia.js.
// rz = rzadkość: Z Zwykły, N Niezwykły, R Rzadki, E Epicki, L Legendarny (sekcja 13 i 31).

const RPG_RZ = {
  Z: { nazwa: "Zwykły", kolor: "#C9C3D6", szansa: 0.50 },
  N: { nazwa: "Niezwykły", kolor: "#7FD08A", szansa: 0.30 },
  R: { nazwa: "Rzadki", kolor: "#6FB6FF", szansa: 0.14 },
  E: { nazwa: "Epicki", kolor: "#C68BFF", szansa: 0.05 },
  L: { nazwa: "Legendarny", kolor: "#FFC94D", szansa: 0.01 }
};
const RPG_RZ_LISTA = ["Z", "N", "R", "E", "L"];

// Startowi: rzadkość Zwykły, tylko z kampanii (nie wypadają ze Studni).
RPG_BOH_LISTA.forEach(id => { RPG_BOH[id].rz = "Z"; RPG_BOH[id].kamp = 1; });

Object.assign(RPG_BOH, {
  okruszka: {
    id: "okruszka", name: "Okruszka", krotko: "Okruszka", rola: "Wojowniczka", icon: "🥖", rz: "Z",
    wyglad: "Płowa, krępa; fartuch piekarza, wałek do ciasta.",
    futro: "#D8B98A", linia: "F", kind: "wrecz",
    hp: 1100, atk: 120, def: 55, spd: 100, en: 15,
    um: {
      p: { nazwa: "Zamach wałkiem", opis: "1 cel wręcz." },
      1: { nazwa: "Rozwałkowanie", koszt: 45, opis: "Cała przednia linia wrogów (×1,6)." },
      2: { nazwa: "Drugie śniadanie", koszt: 75, opis: "Leczy się o 25% max HP; Atak +30% na 2 tury." },
      pas: { nazwa: "Twarde ciasto", opis: "+15% obrażeń przeciw wrogom z przedniej linii (z tyłu +8%)." },
      s: { nazwa: "Wielki wypiek", opis: "Wszyscy wrogowie ×2; drużyna Atak +20% na 2 tury." }
    }
  },
  kminek: {
    id: "kminek", name: "Kminek", krotko: "Kminek", rola: "Zwiadowca", icon: "🌰", rz: "Z",
    wyglad: "Szarobury, chudy; czapka z łupinki żołędzia, woreczek przypraw.",
    futro: "#8C8578", linia: "B", kind: "dal",
    hp: 720, atk: 110, def: 30, spd: 120, en: 20,
    um: {
      p: { nazwa: "Szczypta kminku", opis: "1 cel, sięga tylnej linii." },
      1: { nazwa: "Pieprz w oczy", koszt: 40, opis: "Cios ×1,3 + cel traci 35 energii (wolniej użyje umiejętności)." },
      2: { nazwa: "Mieszanka przypraw", koszt: 80, opis: "Reszta drużyny +20 energii." },
      pas: { nazwa: "Czujny nos", opis: "10% uniku (z przodu 5%)." },
      s: { nazwa: "Przyprawowa burza", opis: "Wszyscy wrogowie ×1,5 i −40 energii; drużyna +15 energii." }
    }
  },
  guzik: {
    id: "guzik", name: "Guzik", krotko: "Guzik", rola: "Strażnik", icon: "🔘", rz: "N",
    wyglad: "Biało-szary, okrągły; tarcza z dużego guzika, nitka przez ramię.",
    futro: "#D9D6DD", linia: "F", kind: "wrecz",
    hp: 1450, atk: 70, def: 85, spd: 95, en: 25,
    um: {
      p: { nazwa: "Pchnięcie guzikiem", opis: "1 cel wręcz, małe obrażenia." },
      1: { nazwa: "Przyszyta tarcza", koszt: 40, opis: "Prowokuje wrogów na 2 tury; najbardziej ranny sojusznik dostaje tarczę 20% max HP Guzika." },
      2: { nazwa: "Nić ratunku", koszt: 75, opis: "Leczy najbardziej rannego o 20% jego max HP; Guzik: tarcza 15% max HP i Obrona +30% na 2 tury." },
      pas: { nazwa: "Mocny szew", opis: "Z tarczą: Obrona +30% (z tyłu +15%)." },
      s: { nazwa: "Pikowana kołdra", opis: "Drużyna: tarcza 18% max HP Guzika (2 tury) i leczenie 8% max HP." }
    }
  },
  szalwia: {
    id: "szalwia", name: "Szałwia", krotko: "Szałwia", rola: "Zielarka", icon: "🌿", rz: "R",
    wyglad: "Popielata z oliwkowym odcieniem; wianek z szałwii, moździerz.",
    futro: "#9FA58E", linia: "B", kind: "dal",
    hp: 820, atk: 110, def: 35, spd: 105, en: 25,
    um: {
      p: { nazwa: "Gorzki liść", opis: "1 cel, 25% szansy na truciznę (2 tury)." },
      1: { nazwa: "Kolczasty pnącz", koszt: 50, opis: "Wszyscy wrogowie: małe obrażenia + trucizna 2 tury." },
      2: { nazwa: "Ożywcza rosa", koszt: 75, opis: "Drużyna: leczenie od razu i w czasie (3 tury), każdy traci 1 zły efekt." },
      pas: { nazwa: "Zielona łapka", opis: "Jej trucizny i leczenie w czasie +25% (z przodu +12%)." },
      s: { nazwa: "Ogród ziół", opis: "Wszyscy wrogowie ×1,5 + silna trucizna 3 tury; drużyna: leczenie w czasie 2 tury." }
    }
  },
  cynamon: {
    id: "cynamon", name: "Kapitan Cynamon", krotko: "Cynamon", rola: "Wódz", icon: "⚔️", rz: "E",
    wyglad: "Rudobrązowy, z wąsami; kapelusz z kory cynamonu, szabla z wykałaczki.",
    futro: "#A8643A", linia: "F", kind: "wrecz",
    hp: 1200, atk: 135, def: 60, spd: 110, en: 20,
    um: {
      p: { nazwa: "Cięcie wykałaczką", opis: "1 cel wręcz." },
      1: { nazwa: "Do boju!", koszt: 50, opis: "Drużyna: Atak +30% na 2 tury." },
      2: { nazwa: "Szarża", koszt: 85, opis: "Cios ×3 w najsilniejszego wroga z przodu (w bossa ×6) i ×1 w pozostałych wrogów z przedniej linii." },
      pas: { nazwa: "Dowódca", opis: "Drużyna zaczyna walkę z +10 energii (z tyłu +5)." },
      s: { nazwa: "Wielka parada", opis: "Drużyna: Atak +30% na 3 tury, +25 energii, tarcza 10% własnego max HP." }
    }
  },
  selenka: {
    id: "selenka", name: "Selenka", krotko: "Selenka", rola: "Księżycowa czarodziejka", icon: "🌙", rz: "L",
    wyglad: "Perłowobiała ze srebrnym połyskiem; płaszcz ze skórki sera w dziurki-gwiazdy, laska z sierpem księżyca.",
    futro: "#ECE8F4", linia: "B", kind: "dal",
    hp: 850, atk: 135, def: 40, spd: 115, en: 30,
    um: {
      p: { nazwa: "Księżycowy pył", opis: "1 cel, 20% szansy na Lepki." },
      1: { nazwa: "Promień pełni", koszt: 45, opis: "Cios ×2 w cel + Namierzony 2 tury." },
      2: { nazwa: "Zaćmienie", koszt: 90, opis: "Wszyscy wrogowie ×1,2 + Zamrożeni na 1 turę (boss: −50% szybkości)." },
      pas: { nazwa: "Blask Księżyca", opis: "Po każdej jej umiejętności sojusznik z najmniejszą energią +15 (z przodu +8)." },
      s: { nazwa: "Serowa pełnia", opis: "Wszyscy wrogowie ×3; drużyna leczona o 10% max HP i +20 energii." }
    }
  },
  // Czat 12 (sekcja 37, PROPOZYCJA): trzech kolejnych bohaterów do puli Studni.
  orzeszek: {
    id: "orzeszek", name: "Orzeszek", krotko: "Orzeszek", rola: "Miotacz", icon: "🥜", rz: "N",
    wyglad: "Orzechowobrązowy, piegowaty; proca z gałązki, torba pełna laskowych orzechów.",
    futro: "#B07A4A", linia: "B", kind: "dal",
    hp: 760, atk: 118, def: 32, spd: 108, en: 20,
    um: {
      p: { nazwa: "Rzut orzeszkiem", opis: "1 cel, sięga tylnej linii." },
      1: { nazwa: "Grad orzechów", koszt: 45, opis: "Cała tylna linia wrogów ×1,4 (gdy jej nie ma – wszyscy ×1)." },
      2: { nazwa: "Kokos", koszt: 80, opis: "Cios ×2,4 w jeden cel (najchętniej z tylnej linii)." },
      pas: { nazwa: "Celne oko", opis: "+20% obrażeń przeciw wrogom z tylnej linii (z przodu +10%)." },
      s: { nazwa: "Orzechowa lawina", opis: "Wszyscy wrogowie ×2,2." }
    }
  },
  lawendka: {
    id: "lawendka", name: "Lawendka", krotko: "Lawendka", rola: "Usypiaczka", icon: "💜", rz: "R",
    wyglad: "Srebrzystoszara z fioletowym odcieniem; sukienka z płatków lawendy, woreczek z sennym ziołem.",
    futro: "#B9AECB", linia: "B", kind: "dal",
    hp: 800, atk: 105, def: 35, spd: 112, en: 25,
    um: {
      p: { nazwa: "Lawendowy pyłek", opis: "1 cel, sięga tylnej linii." },
      1: { nazwa: "Senny zapach", koszt: 50, opis: "Wszyscy wrogowie ×0,6 + Lepki 2 tury." },
      2: { nazwa: "Kołysanka", koszt: 85, opis: "Cios ×1,5 w cel + Zamrożony 1 turę (boss: −50% szybkości)." },
      pas: { nazwa: "Ukojenie", opis: "Po każdej jej umiejętności najbardziej ranny sojusznik +6% max HP (z przodu +3%)." },
      s: { nazwa: "Lawendowe pole", opis: "Wszyscy wrogowie ×2 + Lepki 2 tury; drużyna: leczenie w czasie 2 tury." }
    }
  },
  parmezan: {
    id: "parmezan", name: "Sir Parmezan", krotko: "Parmezan", rola: "Rycerz", icon: "🤺", rz: "E",
    wyglad: "Złocistożółty, potężny; zbroja z twardej skórki sera, tarka zamiast tarczy.",
    futro: "#E3C565", linia: "F", kind: "wrecz",
    hp: 1600, atk: 130, def: 90, spd: 95, en: 25,
    um: {
      p: { nazwa: "Cios tarką", opis: "1 cel wręcz." },
      1: { nazwa: "Twarda skórka", koszt: 45, opis: "Prowokuje wrogów na 2 tury + tarcza 20% własnego max HP." },
      2: { nazwa: "Tarka", koszt: 80, opis: "Przednia linia wrogów ×1,3 + Namierzony 2 tury." },
      pas: { nazwa: "Dojrzały ser", opis: "Poniżej 50% HP: +30% obrażeń (z tyłu +15%)." },
      s: { nazwa: "Serowa lawina", opis: "Wszyscy wrogowie ×2,5; drużyna: tarcza 12% max HP Parmezana (2 tury) i leczenie 10% max HP." }
    }
  }
});

// Pula Serowej Studni wg rzadkości (rośnie z kampanią – sekcja 31).
const RPG_STUDNIA_PULA = { Z: ["okruszka", "kminek"], N: ["guzik", "orzeszek"], R: ["szalwia", "lawendka"], E: ["cynamon", "parmezan"], L: ["selenka"] };
const RPG_STUDNIA_LISTA = ["okruszka", "kminek", "guzik", "szalwia", "cynamon", "selenka", "orzeszek", "lawendka", "parmezan"];
const RPG_WSZYSCY = RPG_BOH_LISTA.concat(RPG_STUDNIA_LISTA);

// Nowy status: Atak+ (Drugie śniadanie, Do boju!, Wielki wypiek).
RPG_STATUS.sila = { nazwa: "Atak+", ic: "💪" };

// Liczby Studni i rang (sekcja 31; do strojenia).
const RPG_STUDNIA_STROJ = {
  cena1: 100, cena10: 900,   // Serowe kryształki
  gwarEp: 40, gwarLeg: 100,  // najpóźniej co 40 Epicki lub lepszy, co 100 Legendarny
  znaczki: 100,              // 100 Znaczków = wybrany bohater z puli
  duplikat: 10,              // duplikat = 10 fragmentów
  rangi: [0, 0, 10, 20, 30, 50], // koszt ★2…★5 w fragmentach
  rangaStat: 0.05,           // ★2 i ★4: +5% statystyk
  ranga3Koszt: 10,           // PROPOZYCJA ★3 „ulepszona umiejętność 1” = tańsza o 10 energii
  fragKamp: [1, 3],          // startowi: 1–3 fragmenty za powtórzoną wygraną w okolicach Osady
  kramikZa: 2,               // Kramik (sekcja 37): 2 nadmiarowe fragmenty → 1 fragment startowego bohatera
  kramikMonety: 10           // … albo → 10 monet
};
