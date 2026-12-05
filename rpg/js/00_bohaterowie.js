// RPG „Mysia Wyprawa” – bohaterowie startowi (docs/rpg_mysz_projekt.txt, sekcja 30 i 32 C5).
// Tu tylko dane: statystyki, nazwy, koszty, opisy. Działanie umiejętności: 12_umiejetnosci.js.
// kind: "wrecz" (trafia tylko przednią linię, póki ktoś w niej stoi), "dal" (strzał/magia – obie linie).
// linia: "F" = przód, "B" = tył (linia, w której pasywna działa w pełni).

// Liczby do strojenia na Poligonie (sekcja 30–32).
const RPG_STROJ = {
  energiaAtak: 20,     // +20 za atak podstawowy (C3)
  energiaCios: 10,     // +10 za otrzymany cios, raz na akcję wroga (C3)
  superUm: 8,          // pasek drużyny: +8 za użytą umiejętność (C5)
  superKill: 15,       // +15 za pokonanie wroga (C5)
  limitRund: 30,       // C8
  kryt: 1.5,           // C7
  los: 0.05,           // losowość obrażeń ±5% (C7)
  namierz: 0.2,        // Namierzony: +20% otrzymanych obrażeń
  lepki: 0.8,          // Lepki: −20% szybkości
  bossZam: 0.5,        // boss Zamrożony: −50% szybkości zamiast utraty tury
  wreczZTylu: 0.75,    // bohater walczący wręcz z tyłu: −25% ataku podstawowego (D3)
  wrogHp: 1.4, wrogAtk: 2.2 // mnożniki siły wrogów testowych (strojenie trudności)
};

const RPG_BOH = {
  bruno: {
    id: "bruno", name: "Bruno Naparstek", krotko: "Bruno", rola: "Obrońca", icon: "🛡️",
    futro: "#9A6B4B", linia: "F", kind: "wrecz",
    hp: 1400, atk: 60, def: 80, spd: 85, en: 20,
    um: {
      p: { nazwa: "Uderzenie pokrywką", opis: "1 cel wręcz, małe obrażenia." },
      1: { nazwa: "Na mnie!", koszt: 40, opis: "Prowokuje wszystkich wrogów na 2 tury: Obrona +50% i tarcza 15% jego max HP." },
      2: { nazwa: "Pokrywka w górę", koszt: 80, opis: "Tarcza dla drużyny = 15% jego max HP, 2 tury." },
      pas: { nazwa: "Twardy naparstek", opis: "Trafiony w zwarciu: 20% szansy na kontratak (z tyłu 10%)." },
      s: { nazwa: "Mur z pokrywek", opis: "Tarcza 12% jego max HP dla drużyny, 2 tury + prowokacja." }
    }
  },
  igielka: {
    id: "igielka", name: "Igiełka", krotko: "Igiełka", rola: "Zabójczyni", icon: "🗡️",
    futro: "#3A3436", linia: "F", kind: "wrecz",
    hp: 750, atk: 130, def: 25, spd: 125, en: 10,
    um: {
      p: { nazwa: "Ukłucie", opis: "1 cel wręcz, 25% szansy na krytyk." },
      1: { nazwa: "Zatruta igła", koszt: 40, opis: "Cios + trucizna na 3 tury." },
      2: { nazwa: "Skok w cień", koszt: 80, opis: "Dowolny cel: ×3 obrażenia, ×2 więcej przy celu poniżej 40% HP. Zabicie = zwrot połowy energii." },
      pas: { nazwa: "Zwinność", opis: "15% uniku; pierwszy atak w walce krytyczny. Z przodu +10% krytyka, z tyłu +10% uniku." },
      s: { nazwa: "Taniec szpilek", opis: "Trafia wszystkich wrogów (×3, w rannych poniżej 50% HP ×6) + trucizna na 3 tury." }
    }
  },
  lukrecja: {
    id: "lukrecja", name: "Lukrecja", krotko: "Lukrecja", rola: "Magini", icon: "🍭",
    futro: "#A9A4A8", linia: "B", kind: "dal",
    hp: 700, atk: 110, def: 25, spd: 100, en: 20,
    um: {
      p: { nazwa: "Kulka lukru", opis: "1 cel, 30% szansy na Lepki." },
      1: { nazwa: "Deszcz posypki", koszt: 50, opis: "Wszyscy wrogowie: średnie obrażenia + Lepki." },
      2: { nazwa: "Cukrowa skorupa", koszt: 90, opis: "1 cel Zamrożony na 1 turę (boss: −50% szybkości)." },
      pas: { nazwa: "Klejąca słodycz", opis: "+20% obrażeń przeciw Lepkim i Zamrożonym (z przodu +10%)." },
      s: { nazwa: "Lukrowa zamieć", opis: "Wszyscy wrogowie ranni (×2,5), Lepcy i Zamrożeni na 1 turę; tracą 30 energii." }
    }
  },
  pestka: {
    id: "pestka", name: "Pestka", krotko: "Pestka", rola: "Strzelczyni", icon: "🎯",
    futro: "#D98A4E", linia: "B", kind: "dal",
    hp: 750, atk: 120, def: 30, spd: 110, en: 10,
    um: {
      p: { nazwa: "Strzał z procy", opis: "1 cel, sięga tylnej linii." },
      1: { nazwa: "Namierzenie", koszt: 40, opis: "Strzał + cel Namierzony na 3 tury (+20% obrażeń od wszystkich)." },
      2: { nazwa: "Grad pestek", koszt: 80, opis: "3 strzały w cel, +50% przeciw Zamrożonym i Namierzonym." },
      pas: { nazwa: "Cierpliwość", opis: "Bez obrażeń od poprzedniej tury: +25% obrażeń (z przodu +12%)." },
      s: { nazwa: "Salwa", opis: "Namierza cel; cała drużyna od razu strzela (×2,5, Pestka ×5), cel traci 40 energii." }
    }
  },
  rumianka: {
    id: "rumianka", name: "Rumianka", krotko: "Rumianka", rola: "Uzdrowicielka", icon: "🌼",
    futro: "#F4EFEA", laty: "#B07A55", linia: "B", kind: "dal",
    hp: 850, atk: 60, def: 40, spd: 105, en: 30,
    um: {
      p: { nazwa: "Napar / zioło", opis: "Ktoś poniżej 70% HP: leczy najbardziej rannego (12% jego max HP + trochę); inaczej rzuca ziołem." },
      1: { nazwa: "Kubek rumianku", koszt: 40, opis: "Leczy najbardziej rannego o 30% jego max HP (+ trochę) i zdejmuje 1 zły efekt." },
      2: { nazwa: "Herbatka dla wszystkich", koszt: 90, opis: "Leczy całą drużynę + leczenie w czasie na 2 tury." },
      pas: { nazwa: "Troskliwa łapka", opis: "Raz na walkę sojusznik poniżej 30% HP dostaje tarczę (z przodu słabszą)." },
      s: { nazwa: "Wielki dzbanek", opis: "Leczy wszystkich o 12% max HP i zdejmuje wszystkie złe efekty." }
    }
  }
};
const RPG_BOH_LISTA = ["bruno", "igielka", "lukrecja", "pestka", "rumianka"];

// Nazwy statusów do dziennika i ikonki na polu walki.
const RPG_STATUS = {
  prow: { nazwa: "Prowokacja", ic: "😤" },
  obr: { nazwa: "Obrona+", ic: "🔰" },
  tarcza: { nazwa: "Tarcza", ic: "🛡" },
  truc: { nazwa: "Trucizna", ic: "☠" , zly: 1 },
  lepki: { nazwa: "Lepki", ic: "🍯", zly: 1 },
  zam: { nazwa: "Zamrożony", ic: "🧊", zly: 1 },
  namierz: { nazwa: "Namierzony", ic: "🎯", zly: 1 },
  hot: { nazwa: "Leczenie w czasie", ic: "🍵" },
  odp: { nazwa: "Odporność na zamrożenie", ic: "" }
};
// Kolejność zdejmowania złych efektów (najgorszy pierwszy).
const RPG_ZLE = ["zam", "truc", "lepki", "namierz"];
