# Little Bean Defense – interfejs i teksty

Stan na lbd-0.9.125. **Opis stanu, nie historia:** zmianę wpisz w miejsce starego zapisu.

## Wygląd
- **Prosty przycisk** (wybór użytkowniczki, 25.12.2026, wersja „A fiolet”): jeden płaski kolor, jedna ikona, jeden napis i cienki bok pod spodem. Ma się wyraźnie odcinać od mapy i być mały. Kolory mają stałe znaczenie: turkus – najważniejszy, fiolet – pozostałe i wybrana zakładka, złoto – włączone (prędkość, zapowiedź, kupiec), jasny liliowy – spokojne w okienkach i ładujący się obłok. **Białe tabliczki tylko pokazują** (liczniki, dymki, ceny na mapie).
- Odrzucone przyciski: kremowy kamień (zlewał się z drogą), ametyst z jasną obwódką, ciemną krawędzią i połyskiem („za dużo tego w jednym przycisku”), białe (zlewają się z chmurami i licznikami), wielkie na całą szerokość okienka, okrągłe medaliony z dopiskami na dolnym pasku.
- **Okienka i karta wieży:** rama z kamiennych bloczków jak droga, w okienkach bluszcz i kwiatki na dole, tytuł na kremowej tabliczce z tulipanami (czcionka Baloo 2; reszta tekstów Nunito). Poradnik ma po prawej brzegi następnych kartek. **Nowe okienka i przyciski rób tylko z funkcji w `26f_niebo_ui.js` i `26fb_niebo_ramka.js`.**
- Dmuchawiec w nagłówku odrzucony („wygląda jak wirus”).
- Okrągły portret z obwódką postępu ma tylko boss.

## Zasady
- Po każdej zmianie działania popraw **wszystkie opisy i liczby** (prośba użytkowniczki, 25.12.2026): Poradnik (28i, 29c, 29h, 38c), karty wież i stworów, okienka, ulepszenia.
- **Interfejs nie zasłania mapy.** Okienka w grze są małe, dopasowane do treści, obok kręgu; nigdy na całą szerokość. Środek mapy wolny.
- **Kartkowanie zamiast przewijania** (prośba użytkowniczki, 25.12.2026): długie treści to książka ze stronami (strzałki i kropki na dole), także po zmianie wyglądu. Odrzucone przewijanie: jest mniej wygodne i się psuje.
- Jeden przycisk „Menu” w prawym górnym rogu, w nim tylko: „Graj dalej”, „Co i jak?”, Ulepszenia, „Ustawienia”, Resetuj, wybór mapy, wyjście (z potwierdzeniem). **Ustawienia** (prośba użytkowniczki, 25.12.2026: „dużo w tym menu wszystkiego”): podpowiedzi, „fale ruszają same” i cały dźwięk. Nowe przełączniki dodawaj do Ustawień, nie do Menu. Odrzucone: zakładki „Gra | Dźwięk” w Menu.
- **Jedno miejsce na informacje: Poradnik, w grze przycisk „Co i jak?”** (nazwa wybrana przez użytkowniczkę, 25.12.2026, bo są tam też wieże i stwory; odrzucone „Poradnik”, „Encyklopedia” – za długa – i „Księga”; w kodzie i kartotekach zostaje „Poradnik”) (Jak grać – w nim strona „Obłok, wiatr i sprytne stwory”, Wieże, Stwory, Droga; strona „Wędrowny kupiec”). Ulepszenia za gwiazdki **nie** są w Poradniku, tylko w osobnym okienku (Menu, ekran krainy, wygrana): to nie porada, więc nazwa myliła (uwaga użytkowniczki, 25.12.2026). Testerzy nie wiedzieli, gdzie szukać obrażeń, gdy były trzy osobne okna.
- **Każda nowość** (stwór, odcinek drogi, zjawisko, mechanika) ma okienko: co to jest i „Co robić”. Na raz najwyżej trzy. Wyjątek: Latawiec i Chmurak nie mają mocy, więc dostają krótki komunikat (`TD_PROSTE`, 29e), żeby pierwsza gra nie stawała tak często.
- Każdą podpowiedź uzależniaj od `TD_TIPS` (gracz może je wyłączyć).
- Liczby w tekstach bierz ze stałych (`tdPct`), żeby zgadzały się po zmianie balansu. Zmienione działanie odcinka: podbij `w` w `TD_DROGA`, okienko pokaże się jeszcze raz.
- Poradnik „Wieże”: 25 wież na jednej stronie bez przewijania (trzy rzędy po osiem w kolorach żywiołów, Altana wysoka z boku), 19 połączonych na drugiej (trzy rzędy po siedem; obrażenia dopiero po dotknięciu). Więcej niż 8 w rzędzie jest na telefonie nieczytelne.
- **Znaczek zawsze z podpisem** (uwaga użytkowniczki, 25.12.2026: przy małych ikonkach „nie widać, gdzie co jest i dlaczego są”): tam, gdzie jest miejsce, obok znaczka żywiołu stoi jego nazwa. Lista stworów pokazuje tylko domenę, reszta jest po dotknięciu (`wieze.md`, „Żywioły”).
- **Nic nie wystaje z ramki** (uwaga użytkowniczki, 25.12.2026: pasek żywiołu na karcie stwora wychodził poza okienko): po zmianie tekstów uruchom `node docs/narzedzia/lbd_napisy.js`. Pasek żywiołu sam się zmniejsza, gdy treść jest za długa.
- **Liter nie ściskaj** (zgoda użytkowniczki, 25.12.2026): za długi napis `tdDataText` rysuje mniejszą czcionką (najwyżej o 35%), a dłuższe teksty skróć albo złam. Pasek na falę na karcie wieży jest krótki: „Fala 46: mocna na wodę i powietrze”. Wieże do połączenia stoją na karcie w dwóch kolumnach, obrazek obok nazwy, a gdy na ekranie brakuje miejsca, są same nazwy w dwóch wierszach; odrzucone wąskie kafelki po cztery w rzędzie, bo nazwy były nieczytelne.
- **„Wybierz kartę”** (po „Pokaż mapę”) znika, gdy otwarte jest menu budowy albo karta wieży, bo zasłaniał „Zbuduj”; wraca po ich zamknięciu.
- **Okienko „Żywioły” ma być proste** (uwaga użytkowniczki, 26.12.2026: „nie wiem, o co chodzi, musimy to zrobić prosto”): najpierw tylko najbliższa fala – u góry gotowa odpowiedź („Na falę 2 najlepsze są wieże: Grom”), niżej stwory tej fali i kolumny „Biją je mocno” / „Biją je słabo”. Wszystkie żywioły są pod przyciskiem. Wszędzie ten sam układ: znaczek z nazwą żywiołu. Odrzucone: obrazki wież w jednych wierszach, a nazwy w innych (wyglądało na przypadek), pięć żywiołów naraz, mnożniki w nagłówkach i zdanie o połączonych wieżach (jest w „Co i jak?”).
- Strzałki stworów poza ekranem: najwyżej jedna na bok, z łączną liczbą, różowa przy bossie.
- Menu budowy to trzy półprzezroczyste pierścienie w kolorach żywiołów (`wieze.md`, „Menu budowy”); dotknięta wieża od razu pokazuje kartę z „Zbuduj”, przy otwarciu jest to ostatnio budowana. Karta wieży: nazwa, „Poziom 3 z 4”, podpisane kafelki z ikonami, krótki opis. Kartę (też przy budowie) można **przesuwać palcem** (prośba użytkowniczki; liliowy uchwyt u góry); zostaje na miejscu do zamknięcia, przy innej wieży wraca obok niej. Krótkie dotknięcie rozwija opis.
- **Pierwsza gra** (zgoda użytkowniczki 25.12.2026): zaczyna się od „Dotknij kamiennego kręgu” (napis stoi na dole między przyciskami, na wąskim ekranie tuż nad nimi, `TD.msg.dol`, bo u góry leżał na kręgach), a okienka „Nowe na drodze!” przychodzą po 1. i 2. fali, najwyżej jedno na przerwę. Odrzucone: okienko z trzema przeszkodami na sam start, zanim gracz postawi wieżę.
- **Wieże dochodzą po kolei** (zgoda użytkowniczki 25.12.2026; powód: 25 wież naraz na starcie to za dużo): dopóki gracz nie wygrał żadnej mapy, na pierwszej ma 6 wież, po jednej z żywiołu, a po falach 1–6 dochodzą następne (`TD_ODK`, 24i). Miejsca w pierścieniach się nie zmieniają, brakujące to małe kłódki, świeże mają plakietkę „nowa”. Raz odkryte zostają po przegranej.
- **Tłok w późnych falach** (zgoda użytkowniczki 25.12.2026): w gromadzie znaczek żywiołu, strzałkę i tarczę nauki pokazuje jeden stwór na 46 px, a paski zdrowia nie leżą jeden na drugim (`stworyTlok`, 26b). Bossowie mają swoje zawsze.
- **Rząd ikon pod licznikami** (Karty, Znają, Obrażenia, Kupiec, znaczki towarów): do 20. fali przyciski z napisami, potem okrągłe ikony w jednym rzędzie; tylko „Kupiec” zachowuje napis. Komunikaty rysują się pod rzędem. Nowy przycisk rób z `uiRzadBtn`. Odrzucona kolumna tabliczek: zasłaniała portal i drogę na telefonie.
- **Karta wieży ma przycisk „Ulepsz · cena”** od razu; przy 4. poziomie dwa przyciski, po jednym na drogę (podgląd). Sprzedaż to moneta z kwotą; ✕ odrzucony, bo wyglądał jak zamknięcie. Gdy karta nie mieści się na ekranie, znika najpierw opis z mocami, potem przycisk (ulepszyć można strzałką przy wieży).
- **Łączenie pokazuje kafelki** „druga wieża ▶ wynik”; dotknięty kafelek podaje liczby pod spodem. Odrzucony długi opis tekstem.
- **Wygrana:** dwa duże przyciski „Następna mapa” i „Graj do 100. fali” („Graj bez końca” po setnej), pod nimi mniejsze: Jeszcze raz, Mapy, Ulepszenia, Do Fasolki. Odrzucone sześć równych przycisków.
- **Cena zawsze z walutą** (uwaga użytkowniczki, 25.12.2026): przy liczbie stoi rysowana moneta albo diament; przy samym „Rozwiej 25” nie było wiadomo, czym się płaci. W napisach przycisków i cen znak `¤` rysuje monetę, a `◆` diament (`uiTekst`, 26f). Monety i diamenty przy kręgu są w dwóch wierszach.
- W tekstach mów „diamenty”, nie „energia”, i nazywaj przycisk tak, jak jest podpisany („Obłok”, „Kupiec”, „Zbuduj”, „Ulepsz”). Długi opis łam na wiersze, nie ściskaj.
- Kram kupca: dotknięcie kramu, przycisk „Kupiec” albo klawisz E. Działające towary to małe znaczki z liczbą fal; szczegóły w `kupiec.md`.
- „Fale ruszają same”: następna fala po 8 s, a gdy stoi kupiec i nic jeszcze nie kupiono, po 20 s.
- Napisy „+monety” blisko siebie sumują się w jeden.
- Zapowiedź fali: korona = boss, gwiazdka = fala specjalna. Trudność mapy pokazują chmurki, żółte gwiazdki są tylko nagrodą.

## Telefon
- Gra jest pozioma (640×360 logicznie). Telefon w pionie: obraz i dotyk obrócone o 90°, prośba „Połóż telefon bokiem”.
- Mapa 960×540, przesuwana palcem; przeciągnięcie ponad 8 px to przesuwanie, krótsze to dotknięcie.

## Zapis
Klucze `lbd_…`, nigdy `fasolka_…`. Trwająca gra zapisuje się w przerwie między falami (`lbd_gra`, jeden zapis na mapę); wyjście w środku fali wraca do przerwy przed nią, porażka usuwa zapis. Nowe pole stanu dopisz do `TD_GRA_POLA`. Numerów map w `TD_LEVELS` nie zmieniaj, zapis trzyma według nich wyniki.
