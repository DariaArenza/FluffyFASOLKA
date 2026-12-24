# Little Bean Defense – świat, krainy i historia

Ustalenia z 24.12.2026. Świat → kraina (biom) → 5 map. Każda kraina: jeden temat, jedna rodzina kolorów, jedna zasada wracająca na wszystkich mapach.

## Krainy (zatwierdzone 24.12.2026)
| | Kraina | Zasada na drodze | Ramka dookoła mapy |
|---|---|---|---|
| 1 | Kraina Wiatru | wiatr popycha | chmury, zawijasy wiatru (w grze) |
| 2 | Kraina Zorzy | lód, stwory się ślizgają | śnieżne zaspy, sople (propozycja) |
| 3 | Kraina Gwiazd | grawitacja zakręca i zwalnia | gwiezdny pył, mgławica (propozycja) |
| 4 | Kraina Wodospadów | nurt przenosi na inną drogę | spadająca woda, piana i mgiełka (propozycja) |
| ★ | Kraina Snu (dodatek) | sen spowalnia wieże | poduszki i wełna (propozycja) |

- **Ramka (decyzja użytkowniczki):** każda mapa ma dookoła ramkę swojej krainy, żeby od razu było wiadomo, gdzie jesteśmy. W Krainie Wiatru chmury mają być dobrze widoczne i delikatnie, półprzezroczyście wchodzić na mapę. Mgła nie zasłania drogi, kręgów, bramy, bazy ani myszki.
- **Historia:** Kot Kłębuś strąca Kryształowe Serce nieba (myślał, że to kłębek), które pęka na cztery części. Little Bean zbiera je, idąc za nitką włóczki. Mapa = okruch, kraina = część serca. Stwory nie są złe, ciągnie je blask; boss połknął okruch i po wygranej się uspokaja. Finał: we śnie nitka prowadzi do Kota Kłębusia w Wełnianej Dolinie.
- **Opowiadanie:** jeden obrazek i 1–2 zdania na początku i końcu krainy.
- **Kraina Wiatru, 5 map:** Wietrzna łąka ✅, Ogród dmuchawców ✅, Burzowa przełęcz ✅, Podniebna przystań, Pałac Wiatrów.
- **Kraina Snu:** otwiera się po przejściu wszystkich krain, które są w danej chwili w grze; kto już otworzył Wełnianą Dolinę, nie traci jej.
- Burzowy wieloryb jest bossem Wietrznej łąki i Burzowej przełęczy (użytkowniczka, 24.12.2026: „w sumie wieloryb mi pasuje”). Nowego bossa łąki nie robimy.
- Obecne wieże zostają na razie we wszystkich krainach; do osobnych zestawów wracamy po skończeniu Krainy Wiatru.

## Ekran krainy ✅ w grze od lbd-0.9.71 (24.12.2026)
- Pliki w `docs/ref_podniebne/`: `kraina_wiatru.webp` (całość 1920×540), `kraina_wiatru_telefon.webp` (widok na telefonie), `kraina_wiatru_ramka_mapy.webp` (ramka na Wietrznej łące), rysunek: `kraina_wiatru_rysunek.js`.
- Trzy tarasy, coraz wyżej: łąka z ogrodem, przełęcz, przystań z pałacem. Włóczka leży na przebytej drodze, kłębek przy następnej mapie.
- **Budowle nie mogą przypominać znanych miejsc** (użytkowniczka o pierwszej wersji pałacu: „wygląda jak Tadż Mahal, nie chcę podobieństw”). Bez cebulastych kopuł i pełnej symetrii. Pałac: dachy wygięte przez wiatr z zawiniętym czubkiem, każda wieża inna, wielki wiatraczek, obłoki u podstawy.
- **Wersja 2 (24.12.2026):** pałac zaakceptowany („super, śliczne”) i powiększony; `kraina_wiatru.webp` pokazuje zamknięte mapy za chmurami, a `kraina_wiatru_odkryta.webp` całą krainę po rozsunięciu chmur. Strzałki na telefonie małe, w dolnych rogach. Za pałacem poświata zorzy, zapowiedź Krainy Zorzy.
- **Perspektywa (użytkowniczka):** wysokie budowle stoją przy tylnym brzegu tarasu, a ich dachy wystają na tle nieba; pałac nawet ponad górną ramkę. Za budowlą rosną krzewy, żeby tył nie był pusty. Schody są przestrzenne, z murkami i słupkami. Każdy taras ma trzy plany: ciemne krzewy i dachy z tyłu, budowle w środku, niska zieleń przy przednim brzegu; ściany skał mają załamania.
- **Zamknięte mapy mają być widoczne** (użytkowniczka, 24.12.2026: „zbyt zasłonięte chmurami, wolę jednak, żeby były widoczne”): tylko 3–4 małe obłoczki przy ziemi, po bokach budowli; zamknięcie pokazuje kłódka na punkcie. To zmienia wersję 2 szkicu.
- W grze (pliki `31`–`31d`, mapa kodu `docs/mapa/lbd.md`): karta po dotknięciu punktu, obłoczki rozsuwają się po wygranej, ruch stoi przy `CALM`. Mapy 3–5 mają kartę „Mapa w budowie”.
- Wełniana Dolina należy do Krainy Snu, więc nie ma jej na ścieżce: otwiera ją przycisk „Kraina Snu” na dole ekranu. Warunek otwarcia bez zmian (wygrana mapa 2).
- Ramka z chmur jest na mapach 1 i 2 (`sky.ramka`); przy drzewie i altance na mapie 2 cieńsza, żeby nie zasłaniać ozdób.
- **Następny krok:** Podniebna przystań (mapa 4 krainy); po dodaniu wpisz jej `lv` w `KR_M` (31b).

## Burzowa przełęcz ✅ w grze od lbd-0.9.74 (zaakceptowana 24.12.2026)
- **Tor zatwierdzony: C „Wstęga”** (dwie pętle ze skrzyżowaniem, brama z prawej na dole, baza w lewej pętli). Porównanie torów: `docs/ref_podniebne/burzowa_przelecz_tory.webp`.
- **Zatwierdzone (24.12.2026):** ziemia zielona (niebieska „zbyt zlewa się z tłem”), zasada wiatru, nowa brama i okruch serca na wszystkich mapach krainy (powiększone, bo „znikają na tle innych rzeczy”: skala 1,26 i 1,32), wymiana ozdób na burzowe.
- **Wiatr:** jeden na całą mapę, co kilkanaście sekund zmienia kierunek (prawo/lewo). Na płytach wiatru stwory idące z wiatrem biegną (× 1,6), pod wiatr zwalniają (× 0,6). Na płytach białe smugi, nie strzałki (strzałki pokazują tylko drogę). Kierunek widać też po rękawach, strzałce na latarni, dzwonkach i deszczu.
- **Sceny:** dwie duże ulepione góry, latarnia na półce prawej góry (bohaterka), skalne okno z dzwonkami, strumyk deszczówki, drzewo wygięte przez wiatr, łapacz piorunów, rozłupany pień na przełęczy trafiany piorunem, snop światła z latarni, pulchny, wywinięty przez wiatr parasol z chmurką w prawym dolnym rogu.
- **Pioruny (pomysł użytkowniczki 24.12.2026):** trzy cele – pień, czubek latarni i kulka łapacza piorunów; ten do łapacza leci lewym brzegiem przez całą wysokość mapy. W grze uderzają na zmianę, co kilkanaście sekund, krótko; to tylko efekt, bez obrażeń. Przy „Mniej ruchu” bez błysków.
- **Paleta:** morska zieleń – ziemia, granat – skały i chmury, krem – droga i mury, koral – latarnia, rękawy, parasol, złoto – światło i pioruny.
- **Brama i baza:** brama – wir w chmurach; baza – okruch Kryształowego Serca z nitką włóczki, 5 lampek na stopniu = 5 map krainy.
- Pliki gry: `td/js/32`–`32e` (mapa kodu `docs/mapa/lbd.md`). Szkic, z którego powstała: `docs/ref_podniebne/burzowa_przelecz*.webp`. Dwa kręgi w prawej pętli przesunięte bliżej drogi, bo wieże na 1. poziomie jej nie sięgały.
- Ekran krainy, lbd-0.9.73: pomost przystani i balony odsunięte od schodów (użytkowniczka: „tu jest ciasno”).

## Podniebna przystań (mapa 4) – w trakcie, czeka na wybór toru (24.12.2026)
- Trzy tory do wyboru: `docs/ref_podniebne/podniebna_przystan_tory.webp` (rysunek: `podniebna_przystan_tory.js`, dokładany do strony gry spoza niej). A – jeden kurs promu, B – dwa kursy, C – laguna z długim rejsem.
- **Propozycja, niezatwierdzona:** prom z żaglem. Stwory zbierają się na pomoście, prom zabiera grupę (do 6 albo po 5 s) i wiatr szybko przenosi ją przez zatokę chmur; wieże mogą strzelać przez cały czas, boss płynie sam.
- **Propozycja palety:** jasna słoneczna zieleń – ziemia, miodowe drewno – pomosty i łodzie, krem – droga i mury, błękit – żagle i dachy, koral – balony i chorągiewki; kręgi fioletowe.
- **Propozycja scen:** bohater – wielki żaglowiec z balonem przy nabrzeżu; dom kapitana, żuraw ze skrzyniami, stragan z latawcami. Bez latarni (jest na mapie 3).
