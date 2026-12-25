# Little Bean Defense – wieże, ulepszenia, karty i obłok

Stan na lbd-0.9.92. **Opis stanu, nie historia:** zmianę wpisz w miejsce starego zapisu. Liczby każdej wieży są w `td/js/24c_niebo_wieze.js` i `24e_niebo_laczenie.js`; tutaj zasady, wygląd i decyzje.

## Pięć wież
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
- Gromu + Kryształowa = Burzowy kryształ; Gromu + Wiatraczek = Trąba powietrzna; Kryształowa + Wiatraczek = Lodowy wiatrak; Podmuch + Wiatraczek = Cyklon; Altana + Kryształowa = Świetlna altana; Gromu + Podmuch = Gromowy młot. Innych par nie ma. Na karcie wieży liliowy pasek mówi, czemu nie da się połączyć, i pokazuje obrazki pasujących wież: nic pasującego blisko, różne poziomy, brak ◆ albo wieża już połączona (`tdMergeCzemu` 24e, `tdLaczPasek` 26d).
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
24 ulepszenia w 6 gałęziach (pięć wież i myszka), kupowane po kolei za 1, 1, 2, 3 gwiazdki (całość 42; na czterech mapach można zdobyć 24). Prawie każde **zmienia działanie**; sześć dawnych kart z samymi liczbami odrzucone („mało ulepszeń i są niskiej jakości”). Kupować można też w trakcie mapy, oddawać tylko na ekranie krainy.

## Żywioły i nowe wieże – żywioły przyjęte, wieże czekają na wybór (25.12.2026)
Powód: testerzy – gra „za prosta”, wieże biją tym samym, brakuje wieżyczek. **Kodu gry jeszcze nie ma**; szkice rysuje `docs/narzedzia/lbd_szkice_wiez.js`. Kolejność prac: `uwagi_testerow.md`.
- Tabela użytkowniczki (przyjęta: „pasują mi żywioły”): ogień – słaby na lód, odporny na ogień; woda – słaba na grom, odporna na lód; ziemia – słaba na wiatr, odporna na grom; lód – słaby na ogień, odporny na wiatr. Na próbę ×1,5 i ×0,5.
- Wieże: Kryształowa = lód, Gromu = grom, Podmuch i Wiatraczek = wiatr, wieża ognia = ogień, Altana bez żywiołu.
- Wiatr na ziemię: sam mnożnik nic nie da, bo Podmuch ma na 1. poziomie ok. 4 obrażeń na sekundę (Kryształowa 16), a Wiatraczek 0. Zamiast tego stwór ziemi trafiony wiatrem kruszy się: przez 3 s dostaje +30% od wszystkich wież.
- Wieża ognia: misa z płomieniem **odrzucona** („zbyt oklepana”); nowe pomysły (`docs/narzedzia/lbd_szkice_ognia.js`, czekają na wybór): Słoneczna soczewka, Kaflowy piecyk, Lampiony, Smocze jajo. Wybrane: Deszczowa i Różana („super”), Moździerz odłożony. Kolory dobieramy sami, każda wieża ma być wyraźnie inna („mamy tyle kolorów, możemy bawić się wyglądem”). Role: Deszczowa (zmywa odporność i wzmacnia grom), Różana (kolce na drodze, zbierają się też w przerwie), Moździerz (wybuch w największą grupę, nie sięga blisko siebie).
- Menu budowy: łuk mieści dziś 5 wież; 6 zmieści się w szerszym łuku, od 7 trzeba dwóch rzędów.
