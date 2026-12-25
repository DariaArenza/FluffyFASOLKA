# Little Bean Defense – wieże, ulepszenia, karty i obłok

Stan na lbd-0.9.92. **Opis stanu, nie historia:** zmianę wpisz w miejsce starego zapisu. Liczby każdej wieży są w `td/js/24c_niebo_wieze.js` i `24e_niebo_laczenie.js`; tutaj zasady, wygląd i decyzje.

## Wieże do budowania (Piecyk: niżej, „Wieże ognia”)
| Wieża | Rola | Wygląd (zaakceptowany) | Poziom 4: jedna z dwóch dróg |
|---|---|---|---|
| Kryształowa `kry` (50) | szybkie strzały w jeden cel najbliżej bazy; bossy ×1,4 (`TD_KRY_BOSS`) | filar **terakota**, złote opaski, nad głowicą unosi się błękitny kryształ | Przebicie pancerza / Podwójny strzał |
| Gromu `grom` (85) | piorun skacze na 3 stwory, każdy następny 70% (`TD_GROM_JUMP`) | filar **malina**, złoty piorunochron, ciemna burzowa chmurka, żółty zygzak | Długi piorun (4 cele) / Ciężki piorun (2 cele, mocniej) |
| Wiatraczek `wia` (65) | spowalnia wszystkie w zasięgu, trzyma jeszcze 1,5 s; nie rani | filar **turkus**, papierowy wiatraczek żółto-różowy w białe kropki | Osłabienie (+15% obrażeń) / Wichura (najmocniejsze spowolnienie) |
| Altana `alt` (80) | wieże w zasięgu strzelają 20–30% szybciej, bez sumowania; wzmacnia też Wiatraczek (najniżej do 30% szybkości, `TD_WIA_MIN`) | kolumny **morela**, białe opaski, błękitna kopuła, złoty dzwonek | Siła (+25% obrażeń) / Daleki wzrok (cała mapa, zasięg wież +15%) |
| Podmuch `pod` (75) | cofa stwora o 60–90 (łącznie najwyżej 160, `TD_KB_MAX`); ciężkie tylko spowalnia | filar **szmaragd**, białe opaski, brzoskwiniowy bęben, złota tuba | Szeroki / Wielki podmuch (cofa też ciężkie, o połowę mniej) |

**Zasady rysunku wież**
- Filar z trzema ściankami na płycie, światło z lewej. Wyższy poziom = wyższy filar, więcej złotych opasek i towarzyszy przy płycie. Poziom 4: korona złota albo fioletowa (zależnie od drogi), poświata, złota obręcz z krążącymi drobiazgami.
- Każda wieża ma jeden mocny kolor, inny niż pozostałe. **Bez fioletu** (zlewa się ze skałą i kręgami; dlatego odpadł szafir) i **bez biało-fioletowych, „szablonowych”** barw. Nie mogą znikać na tle: wieże na mapach 3/4 są większe o 25% (`TD_TOP_K`, tylko rysunek).
- Wolne palety w kodzie na nowe wieże: szafir, malina (`SKY_TWP`), mięta i miód (`SKY_WIA_P`), mięta, miód, koral, szmaragd, kobalt (`SKY_ALT_P`), mięta, kobalt, fuksja (`SKY_POD_P`).
- Poziomy 5–7: wstęga z gwiazdkami pod wieżą (`skyRanga`).
- Nową wieżę pokazujemy do oceny w 3–4 wariantach koloru.

## Poziomy
- 1–3 za monety; 4. (mistrz) za monety i 3◆ (`TD_MASTER_EN`), z wyborem drogi.
- 5–7 dopiero po 20. fali, tylko dla mistrzów i wież połączonych: 400 monet + 1◆, 800 + 2◆, 1500 + 3◆; połączone ×1,5 (`TD_RK_COST`, `TD_RK_MIX`). Obrażenia ×1,7 / 2,7 / 4,2.
- **Każdy poziom zmienia zachowanie wieży, nie tylko liczby** (uwaga testerów; wzór: Bloons TD 6, Kingdom Rush). Dane: `TD_MOCE` (24g).

| Wieża | 2 | 3 | 5 | 6 | 7 |
|---|---|---|---|---|---|
| Kryształowa | Mocny strzał (co 4. ×2,5) | Rykoszet (50%) | Dobicie (<10% zdrowia) | Łamacz osłon | obie drogi naraz |
| Gromu | Naelektryzowanie (+10% od wszystkich) | Porażenie (co 4. na 0,5 s) | Wybuch (50%) | Łamacz osłon | obie drogi naraz |
| Wiatraczek | Pod wiatr (nic nie przyspiesza) | Ostre płatki (5/s) | Silny ciąg (także Kometka) | Zamieć (co 6 s na 0,6 s) | obie drogi naraz |
| Altana | Skarbonka (8 monet) | Osłona (grzmot i włóczka o połowę krócej) | Skarbiec (40 monet) | Pełna osłona | obie drogi naraz |
| Podmuch | Zdarcie osłon | Przelot (rani mijanych) | Dobicie | Zadyszka (−40% na 1,5 s) | obie drogi naraz |

## Łączenie wież (24e)
- Dwie wieże na tym samym poziomie, najwyżej 350 od siebie (`TD_MERGE_D`; przy 195 na pętli i przy stawianiu co drugą nie było czego łączyć – tester, 25.12.2026), za 4◆ → jedna nowa na tym poziomie, drugi krąg wolny.
- Gromu + Kryształowa = Burzowy kryształ; Gromu + Wiatraczek = Trąba powietrzna; Kryształowa + Wiatraczek = Lodowy wiatrak; Podmuch + Wiatraczek = Cyklon; Altana + Kryształowa = Świetlna altana; Gromu + Podmuch = Gromowy młot; Piecyk + Wiatraczek = Smoczy miech (podpala całą grupę); Piecyk + Kryształowa = Gejzer (para rani w kręgu, przez pancerz, i spowalnia). Innych par nie ma. Na karcie wieży liliowy pasek mówi, czemu nie da się połączyć, i pokazuje obrazki pasujących wież: nic pasującego blisko, różne poziomy, brak ◆ albo wieża już połączona (`tdMergeCzemu` 24e, `tdLaczPasek` 26d).
- **Daleka latarnia:** altana z „Dalekim wzrokiem” + Kryształowa, obie na 4. poziomie. Sięga całej mapy (95 obrażeń co 1,2 s w najsilniejszego), wszystkie wieże oprócz innych latarni strzelają 30% szybciej i 15% dalej. **Latarnie nie rozpędzają się nawzajem** i nie dodają się do altan przy „Razem raźniej” (lbd-0.9.98), bo kilka latarni niszczyło wszystko przy bramie. Liczby latarni nie ograniczamy (użytkowniczka: „ograniczanie nie jest dobrym wyjściem”). Altana z „Dalekim wzrokiem” łączy się **tylko** z Kryształową; kolejnych takich wież nie dodajemy, byłyby za silne (decyzja użytkowniczki).
- Każda połączona wieża ma opis i liczby w Poradniku i na karcie „Połącz” (uwaga: „brakuje mi opisu, co robią, ile mają DMG”).

## Zasięgi
- Strzelające wieże mają na 1. poziomie 108–115, altana 165 / 175 / 185 / 197, Świetlna altana 155–186.
- Wieża na 1. poziomie ma łapać co najmniej ok. 230 px drogi, a altana sięgać do 2–4 innych kręgów. To zależy głównie od kręgów, zob. `docs/zasady_grafiki_map.md`, punkt 4a.
- Rysowane koło musi się zgadzać z działaniem (`tdRngY`). Przy altanie świecą się kręgi wież, którym pomoże.

## Energia ◆
2◆ na start, +1 za falę, limit 20. Kupuje się ją za monety: 150, każda następna o 50 droższa (`TD_SWAP`, `TD_SWAP_UP`). Po 20. fali 2◆ za falę, co piątą 4◆. Służy do 4. poziomu, łączenia, poziomów 5–7 i losowania innych kart. Testerzy nie wiedzieli, że ◆ kupuje się za monety, stąd jednorazowy dymek. Odrzucone: dodatkowe obłoki za ◆, usunięcie energii. Sprzedaż w tej samej przerwie oddaje też ◆.

## Obłok myszki (34d)
- Ładuje się za pokonane stwory: 12 + numer fali (po 20. fali 20), boss liczy się za pięć; ładunek przechodzi na następną falę i zapisuje się.
- Gracz wskazuje kręgiem, gdzie spadnie; gra zwalnia wtedy do ×0,25. Zasięg 78, stwory stoją 3 s, bossowie 2 s, zabiera 6% zdrowia, bossom 1,5%. Zatrzymuje też Kometkę.
- Powód: w czasie fali gracz tylko patrzył. Celowanie palcem na prawdziwym telefonie **niesprawdzone**, pytać testerów.

## Premie i obrażenia na widoku (37, 25.12.2026)
Powód: tester nie widział, co wieża dostaje od sąsiadek i kart ani ile bije.
- Karta wieży: liczby po premiach („8→14,6”) i lista: źródło i premia („Altana: przerwa −20%”). Przy czterech i więcej wierszach krótki opis znika (jest pod „i”).
- Znaczek przy wieży na mapie: niebieski – strzela szybciej, różowy – bije mocniej.
- Po fali przez 8 s liczba pod każdą wieżą; w przerwie przycisk „Obrażenia” z okienkiem: fala albo cała gra.
- Altana i Wiatraczek nie biją, więc zielona „pomoc”: Altana – dodatkowe obrażenia innych wież, Wiatraczek – obrażenia innych wież zadane stworom, które spowalnia.
- Nowa premia musi zgłosić się przez `prDodaj`.

## Karty nagród (34b)
Co 3. falę jedna z trzech, po 20. co 5 fal; działają do końca gry; inne trzy kosztują 1◆. 28 kart: atak, monety, obrona, ryzyko, od razu. Losowanie zapisuje się z grą, więc wczytanie nie zmienia kart. „Pobliski krąg” dla „Dobrych sąsiadek” i „Samotniczek” to 145 (`KART_SASIAD`; przy 85 na trzech mapach żaden krąg nie miał sąsiada i karta nic nie dawała). Lista i opisy: `TD_KART`.

## Drzewko Ulepszeń za gwiazdki (33d)
28 ulepszeń w 7 gałęziach (sześć wież i myszka), kupowane po kolei za 1, 1, 2, 3 gwiazdki (całość 49; na czterech mapach można zdobyć 24). Prawie każde **zmienia działanie**; sześć dawnych kart z samymi liczbami odrzucone („mało ulepszeń i są niskiej jakości”). Kupować można też w trakcie mapy, oddawać tylko na ekranie krainy.

## Żywioły (24j, rysunki 28za, lbd-0.9.104)
Powód: testerzy – gra „za prosta”, wieże biją tym samym. Tabela użytkowniczki, przyjęta:

| Stwór | Słaby na (×1,5) | Odporny na (×0,5) |
|---|---|---|
| ogień | lód: Kryształowa | ogień: Piecyk |
| woda | grom: Gromu | lód: Kryształowa |
| ziemia | wiatr: Podmuch, Wiatraczek | grom: Gromu |
| lód | ogień: Piecyk | wiatr: Podmuch, Wiatraczek |

- Liczby w `ZYS`, żywioł wieży w `ZY_W`. Altana nie ma żywiołu. Połączona wieża ma oba żywioły składników i liczy się lepszy (`zyMoc`).
- **Wiatr kruszy ziemię:** stwór przez 3 s dostaje +30% od wszystkich wież, bo sam mnożnik nic nie dawał (Podmuch bije słabo, Wiatraczek wcale). Na lodzie wiatr spowalnia i cofa o połowę słabiej.
- Które fale: od 4. co druga, po 20. każda, od 41. dwa żywioły naraz (`zyFala`). Wynika z numeru mapy i fali, wczytanie gry tego nie zmienia; każda czwórka takich fal ma wszystkie cztery żywioły. Bossowie do 20. fali i Nocny Smok bez żywiołu.
- Odporność nauczona (36) i żywiołowa się nie mnożą: działa mocniejsza, żeby wieża nie biła prawie zera.
- Gracz widzi: baner „Przygotuj się: idzie fala ognia!”, znaczek przy liczniku fali, znaczek na stworze, strzałkę przy mocnym i słabym ciosie, zielone i różowe strzałki w menu budowy, pasek na karcie wieży, pierścień w kolorze żywiołu pod wieżą, okienko „Żywioły” (pierwszy raz samo, potem po dotknięciu znaczka). Każdy żywioł ma własny **kształt**, nie tylko kolor.

## Wieże ognia i plan: po cztery na żywioł (użytkowniczka, 25.12.2026)
„Wykorzystajmy wszystkie, ale niech każda robi coś innego”. **Do gry wchodzą wszystkie cztery wieże ognia**, a potem „tyle samo wież dodamy do ziemi, wody, powietrza itd.”. Szkice: `docs/narzedzia/lbd_szkice_ognia.js` (A, B, C, D), `lbd_szkice_wiez.js` (Deszczowa, Różana, Moździerz – też wchodzą).
- **Kaflowy piecyk `pie` (70) – jest w grze.** Podpala po kolei te stwory, które jeszcze nie płoną; ogień omija pancerz. Drogi: Iskry (2 stwory obok) / Wielki żar (prawie 2× mocniej i dłużej). Miętowe kafle w białe kwiatki (turkusowe myliły się z Wiatraczkiem), okrągłe drzwiczki z żarem, zakręcony komin, złote nóżki.
- **Słoneczna soczewka – do zrobienia (propozycja roli):** ciągły promień w najsilniejszego stwora w zasięgu; im dłużej świeci w tego samego, tym mocniej bije. Pogromczyni bossów.
- **Lampiony – do zrobienia (propozycja roli):** gdy nie ma stworów, wieża zbiera zapas lampionów, a potem wypuszcza wszystkie naraz; powoli lecą i wybuchają ogniem w grupie.
- **Smocze jajo – do zrobienia (propozycja roli):** grzeje stwory tuż obok, a pokonane stwory ogrzewają jajo; po kilkunastu wykluwa się smoczek, który przelatuje wzdłuż drogi od bazy do portalu i podpala wszystko.
- Łączenie nowych wież ognia: z Wiatraczkiem Smoczy miech, z Kryształową Gejzer (jak Piecyk). W pasku „czemu nie da się połączyć” pokazywać jedną wieżę na wynik, inaczej obrazki się nie zmieszczą.
- Drzewko Ulepszeń: jedna gałąź na żywioł, a nie na wieżę (7 kolumn to już pełna szerokość); gałąź Piecyka zmienić na „Wieże ognia”.
- **Menu budowy (prośba użytkowniczki): pierścienie w kolorach żywiołów**, półprzezroczyste: ogień czerwono-różowy, następny pierścień np. niebieski dla wody itd. Teraz jest jeden łuk na 6 wież z kolorowymi wycinkami (`zyMenu`, `tdArc`). Plan: pierścień 1 (promień ok. 56) – 4 wieże ognia, pierścień 2 (ok. 104) – do 7 wież, pierścień 3 (ok. 152) – do 10; dalej już się nie zmieści na telefonie (375 px wysokości).
- Odrzucone: misa z płomieniem („zbyt oklepana”). Kolory dobieramy sami, każda wieża ma być wyraźnie inna („mamy tyle kolorów, możemy bawić się wyglądem”).
