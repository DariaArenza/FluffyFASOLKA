// RPG „Mysia Wyprawa” – kampania: lokacje pierwszej krainy (okolice Mysiej Osady), nagrody, Kuźnia.
// Same dane. Logika postępu: 15_postep.js; ekrany: 22_osada.js. Liczby do strojenia (sekcja 34 dokumentu).
// Wrogowie na razie testowi (01_wrogowie.js) – lokacje różnią się składem grup i poziomem.

const RPG_KAMP_STROJ = {
  limitPoz: 10,          // limit poziomu w Mysiej Osadzie (sekcja 31)
  hpPoz: 0.04,           // +4% HP/Ataku/Obrony za poziom bohatera (sekcja 31)
  xpWalka: 25,           // 25 × poziom lokacji XP dla każdego bohatera (sekcja 31)
  xpBoss: 4,             // boss ×4
  xpNadPoz: 0.25,        // −25% XP za każdy poziom bohatera ponad poziom lokacji
  xpPorazka: 0.2,
  rezerwa: 0.2,          // Rezerwa XP: +20% sumy XP drużyny po walce (sekcja 31)
  pozStart: 1,           // poziom nowego bohatera w Mysiej Osadzie (sekcja 31: start bieżącej krainy)        // PROPOZYCJA: po przegranej 20% XP (bez monet), żeby porażka nie była pusta
  monetyWalka: 12,       // monety: 12 × poziom lokacji (boss ×3)
  monetyBoss: 3,
  monetyStart: 100,      // na start, żeby od razu spróbować Kuźni (ustawione w oNowy)
  wrogBaza: 0.8,         // siła wrogów lokacji poziomu 1 względem Poligonu
  wrogPoz: 0.075,        // +7,5% siły wrogów za poziom lokacji (bohater: +4% + Kuźnia)
  kuzniaMax: 5,          // poziom ulepszeń w Mysiej Osadzie
  kuzniaProc: 0.06,      // +6% za poziom ulepszenia
  kuzniaKoszt: 40        // koszt kolejnego poziomu: 40 × (poziom + 1)
};

// Kuźnia (PROPOZYCJA – prosty pierwszy ekwipunek): każdy bohater ma broń i strój.
const RPG_KUZNIA = {
  bron: { nazwa: "Broń", icon: "🗡️", opis: "+6% Ataku za poziom" },
  stroj: { nazwa: "Strój", icon: "🧥", opis: "+6% HP i Obrony za poziom" }
};

// Lokacje: poz = poziom lokacji, sila = ręczna poprawka siły wrogów (strojenie), sklad jak w RPG_GRUPY, kr = Serowe kryształki za pierwsze zwycięstwo.
const RPG_LOK = [
  { id: "ogrodek", nazwa: "Ogródek za płotem", icon: "🌱", poz: 1, kr: 30, opis: "Mgła dopiero wpełza między grządki.",
    sklad: [{ t: "zuk", l: "F" }, { t: "komar", l: "B" }] },
  { id: "kamyki", sila: 1.1, nazwa: "Ścieżka z kamyków", icon: "🪨", poz: 2, kr: 30, opis: "Komary krążą nad ścieżką do studni.",
    sklad: [{ t: "zuk", l: "F" }, { t: "komar", l: "B" }, { t: "komar", l: "B" }] },
  { id: "studzienka", sila: 1.2, nazwa: "Stara studzienka", icon: "🪣", poz: 3, kr: 40, opis: "Z cembrowiny wychodzą zamglone żuki.",
    sklad: [{ t: "zuk", l: "F" }, { t: "zuk", l: "F" }, { t: "komar", l: "B" }] },
  { id: "laka", sila: 1.15, nazwa: "Mglista łąka", icon: "🌾", poz: 4, kr: 40, opis: "Trawa jest szara i pachnie niczym.",
    sklad: [{ t: "zuk", l: "F" }, { t: "komar", l: "F" }, { t: "komar", l: "B" }, { t: "komar", l: "B" }] },
  { id: "most", sila: 1.2, nazwa: "Most z patyczków", icon: "🌉", poz: 5, kr: 50, opis: "Pierwszy Mglarz-pomocnik pilnuje przejścia.",
    sklad: [{ t: "zuk", l: "F" }, { t: "zuk", l: "F" }, { t: "komar", l: "B" }, { t: "mglarz", l: "B" }] },
  { id: "mlyn", sila: 1.2, nazwa: "Opuszczony młyn", icon: "🏚️", poz: 6, kr: 50, opis: "Mglarze rozsiewają mgłę z łopat młyna.",
    sklad: [{ t: "zuk", l: "F" }, { t: "zuk", l: "F" }, { t: "mglarz", l: "B" }, { t: "mglarz", l: "B" }] },
  { id: "trzciny", sila: 1.05, nazwa: "Szumiące trzciny", icon: "🎋", poz: 7, kr: 60, opis: "Pełny patrol mgły w drodze na bagienko.",
    sklad: [{ t: "zuk", l: "F" }, { t: "zuk", l: "F" }, { t: "komar", l: "B" }, { t: "komar", l: "B" }, { t: "mglarz", l: "B" }] },
  { id: "bagienko", sila: 1.05, nazwa: "Bagienko", icon: "🦟", poz: 8, kr: 60, opis: "Rój komarów – szybki i jadowity.",
    sklad: [{ t: "zuk", l: "F" }, { t: "komar", l: "F" }, { t: "komar", l: "B" }, { t: "komar", l: "B" }, { t: "komar", l: "B" }] },
  { id: "ropucha", sila: 1.05, nazwa: "Boss: Zamglona Ropucha", icon: "🐸", poz: 10, kr: 150, boss: 1, opis: "Źródło mgły w okolicy Osady.",
    sklad: [{ t: "ropucha", l: "F" }, { t: "zuk", l: "F" }, { t: "mglarz", l: "B" }] }
];
