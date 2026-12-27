# Little Bean Defense – balans

Stan na lbd-0.9.147. **Opis stanu, nie historia:** nowy pomiar wpisz w miejsce starego.

## Cel trudności
Przeciętny gracz zwykle wygrywa 20 fal mieszaną obroną, początkujący nie zawsze. Jedna obrona nie może być jedyną dobrą. Gra ma stawiać opór: gdy przeciętny gracz przechodzi mapę bez straty życia, jest nudno (uwaga: „ładna gra, ale nudna, szybko się nudzi”).

## Liczby map
| Mapa | `hpMul` | `hpq` | Monety | Droga (px) |
|---|---|---|---|---|
| Wietrzna łąka | 3,47 | 0,08 | 170 | 2938 |
| Ogród dmuchawców | 2,4 | 0,055 | 310 | góra 1657, dół 1811 |
| Burzowa przełęcz | 3,7 | 0,085 | 170 | 2394 |
| Wełniana Dolina | 2,91 | 0,07 | 170 | 2450 |

- **Wieże dochodzące po kolei** (pierwsza gra, lbd-0.9.115) nie zmieniają trudności łąki. Początkujący: mieszana z nowych 90 → 90% (20 gier), mieszana z dawnych 60 → 55% (40 gier, w granicach przypadku). Opcja `odk:1` w `lbd_symulacja.js`.
- Do lbd-0.9.114 bot nie rozwiewał gęstej chmury (stawiał wieżę na zasłoniętym kręgu za darmo, a chmura dalej spowalniała stwory), więc starsze pomiary Wietrznej łąki i Wełnianej Doliny mogą być trochę zawyżone.
- Ogród ma mniej zdrowia stworów i więcej monet, bo trzeba obsadzić dwie drogi.
- Wspólne: `TD_MOC_OD` [0,4; 12] – pierwsze fale łagodniejsze, pełne zdrowie od 12. fali; `TD_FAR_HP` [0,08; 0,006] – wzrost po 20. fali; boss ×0,6 (`bossMul`).
- Odcinki: wiatr ×1,6, wodospad ×2, gęsta chmura ×0,6 (zasłania krąg, rozwianie 25 monet), senne kręgi −25%, kubraczek 15% (boss 5%).
- Zjawiska (`ZJ`, 35): pierwsze po 14 s fali, potem co 24 s, zapowiedź 2,5 s (podmuch: po 12 s, co 22 s, zapowiedź 5 s). Podmuch: stwory biegną ×1,6, w jednym miejscu ok. 3 s. Puch: unosi 1–3 najdalsze stwory o 70 dalej. Fala snu: 8 s, wieże na sennych kręgach jeszcze o 35% wolniej.

## Żywioły map, trudniejsze fale 1–20 i trudny poziom (lbd-0.9.147, 26.12.2026)
Użytkowniczka: „pierwsze 20 fal też było za łatwe”, „robimy trudniejszy poziom”. Bot z łączeniem, bez Ulepszeń, 20 gier. Wygrane przed (0.9.146) → po, kolejno obrony `nm`, `m5`, `wsz`, `mix`:

| Mapa | początkujący | średnio | przeciętny | średnio |
|---|---|---|---|---|
| Wietrzna łąka | 75/95/100/95 → 60/55/60/65 | 91 → 60% | 90/100/100/100 → 100/90/100/90 | 98 → 95% |
| Ogród | 95/90/80/55 → 45/60/60/25 | 80 → 48% | 100 → 85/95/95/90 | 100 → 91% |
| Wełniana | 80/60/85/65 → 75/45/70/35 | 73 → 56% | 100/100/95/90 → 100/100/85/95 | 96 → 95% |
| Burzowa | 55/85/80/80 → 35/35/50/30 | 75 → 38% | 90/95/100/100 → 90/100/100/95 | 96 → 96% |

- **Zwykły poziom zostaje, jak jest** (użytkowniczka, 27.12.2026: „jak na łatwym będą płakać, to się cofniemy, jeśli do 20 fali dają radę, to zostaw”). Złagodzić dopiero, gdy testerzy nie będą dochodzić do 20. fali: zmniejszyć `hpq` mapy, zaczynając od Burzowej i Ogrodu. Odrzucone na teraz: łagodniejszy zwykły poziom oraz trudny z większą liczbą bossów i wcześniejszymi mrocznymi stworami.
- Trudniej jest od ok. 12. fali (`hpq`), nie na początku. Przeciętny gracz dalej zwykle wygrywa, dla niego oporem jest trudny poziom.
- **Sprawdzone i odrzucone:** `hpq` 0,1 na wszystkich mapach (początkujący 30–45%) i 0,15 (0–20%, przeciętny ok. 60%).
- Z jednego żywiołu, przeciętny, 10 gier (ogień / woda / ziemia / lód / powietrze / grom): łąka 50/50/0/60/**60**/0, Ogród **100**/50/50/70/60/40, Wełniana 0/20/70/**90**/80/90, Burzowa 0/0/90/10/20/**90**%. Żywioł mapy wygrywa najczęściej albo na równi z najlepszym; samo powietrze na łące wygrywało przedtem 0–10%.
- **Trudny poziom** (`TRU`, 24i): zdrowie stworów rośnie do +30% w 10. fali i tak zostaje, karty co 5 fal zamiast co 3 (po 20. fali co 8 zamiast co 5), osobne gwiazdki (3 za wygraną, 3 za setną falę), osobny zapis. Dostępny od razu na każdej otwartej mapie, a wygrana zalicza też zwykły poziom i otwiera następną mapę (użytkowniczka, 27.12.2026: „niech przycisk pokazuje się od razu”; odrzucone: dopiero po wygranej). Wygrane bez Ulepszeń, 10 gier, średnio z czterech obron (łąka / Ogród / Wełniana / Burzowa): przeciętny 30 / 50 / 50 / 38%, dobry 53 / 43 / 75 / 43%. Odrzucone: +50% od pierwszej fali (dobry gracz ok. 28%, dużo porażek w 4.–7. fali).
- Obrona ze zrzutu testera (fala 107) na trudnym poziomie z 14 kartami, bo tyle ich tam jest: 90. fala −5…−12 żyć, 99. −19…−26, 107. −79…−180. Na zwykłym w 107. 0–31.

## Pomiar zjawisk (24.12.2026)
Sprzed żywiołów, nowych wież i większego zasięgu łączenia: pokazuje tylko, ile zmienia zjawisko. Aktualne wygrane: niżej, „Stały żywioł każdego stwora”.

Wygrane z 20 gier, bot bez Ulepszeń za gwiazdki, karty na chybił trafił. W komórce: bez zjawiska → ze zjawiskiem.

| Mapa | Kryształowa + Gromu | Mieszana | Ze wsparciem |
|---|---|---|---|
| Wietrzna łąka, początkujący | 20 → 20% | 30 → 40% | 35 → 35% |
| Wietrzna łąka, przeciętny | 60 → 45% | 95 → 75% | 50 → 45% |
| Ogród dmuchawców, początkujący | 10 → 10% | 20 → 20% | 30 → 30% |
| Ogród dmuchawców, przeciętny | 45 → 70% | 70 → 90% | 70 → 70% |
| Wełniana Dolina, początkujący | 5 → 5% | 10 → 10% | 20 → 20% |
| Wełniana Dolina, przeciętny | 25 → 25% | 75 → 70% | 45 → 50% |

Przy 20 grach różnice do ok. 25 punktów mogą być przypadkiem, więc `hpMul` zostało bez zmian. Wietrzna łąka mogła zrobić się odrobinę trudniejsza; jeśli testerzy to potwierdzą, zmniejszyć najpierw `ZJ.podmuch.k`.
Burzowa przełęcz (bez nowego zjawiska): przeciętny, mieszana 60%. Do setnej fali bot dochodzi w ok. 25–60% gier (mało prób).

## Złapany wiatr (25.12.2026, Wietrzna łąka, 20 gier na komórkę)
| Gracz | Obrona | lbd-0.9.96 | nowa, bez łapania | z łapaniem |
|---|---|---|---|---|
| przeciętny | Kryształowa + Gromu / mieszana / ze wsparciem | 45 / 75 / 45% | 55 / 80 / 55% | 55 / 90 / 50% |
| dobry | te same | 60 / 100 / 90% | 75 / 95 / 80% | 65 / 100 / 85% |

Różnice mieszczą się w przypadku: wiatr niczego nie psuje, ale też wyraźnie nie pomaga. Gdy testerzy uznają go za za słaby, podnieść `WI.dal`.

## Zasięg łączenia 195 → 350 (od 0.9.131 zasada „przez jedno miejsce”, `wieze.md`) i sąsiad 85 → 145 (25.12.2026, przeciętny gracz, z łączeniem, 20 gier)
| Mapa | Kryształowa + Gromu | Mieszana | Ze wsparciem |
|---|---|---|---|
| Wietrzna łąka | 90 → 85% | 100 → 100% | 65 → 70% |
| Ogród dmuchawców | 85 → 95% | 95 → 100% | 95 → 90% |
| Wełniana Dolina | 70 → 70% | 95 → 95% | 75 → 75% |
| Burzowa przełęcz | 65 → 75% | 90 → 95% | 75 → 90% |

Różnice mieszczą się w przypadku. Bot sam stawia wieże blisko, więc zysk gracza na pętli może być większy. Większy promień sąsiada też nic nie zmienił (mieszana 95–100 → 90–100%).

## Stały żywioł każdego stwora (lbd-0.9.122, 25.12.2026, z łączeniem)
Wygrane przeciętnego gracza, żywioł fali (0.9.121) → żywioł stwora (0.9.122). Mieszane po 20 gier; z jednego żywiołu przed 20, po 10 (różnice do ok. 30 punktów mogą być przypadkiem).

| Obrona | Wietrzna łąka | Ogród | Wełniana Dolina | Burzowa przełęcz |
|---|---|---|---|---|
| Mieszana z dawnych (`mix`) | 90 → 100% | 85 → 95% | 95 → 90% | 100 → 100% |
| Różnorodna (`roz`) | 95 → 100% | 90 → 85% | 95 → 85% | 95 → 100% |
| Wszystkie żywioły (`wsz`) | 95 → 100% | 100 → 95% | 100 → 90% | 100 → 100% |
| Nowe z dawnymi (`nm`) | 100 → 85% | 100 → 100% | 100 → 100% | 95 → 95% |
| Tylko ogień | 60 → 70% | 60 → 70% | 0 → 20% | 55 → 50% |
| Tylko woda | 20 → 0% | 60 → 20% | 20 → 20% | 30 → 0% |
| Tylko ziemia | 10 → 40% | 70 → 10% | 45 → 40% | 35 → 80% |
| Tylko lód | 75 → 70% | 65 → 80% | 90 → 80% | 40 → 80% |
| Tylko powietrze | 20 → 10% | 85 → 0% | 60 → 0% | 15 → 0% |
| Tylko grom | 35 → 70% | 70 → 60% | 85 → 80% | 75 → 90% |

- Początkujący po zmianie (20 gier; łąka, Ogród, Wełniana, Burzowa): `mix` 75 / 45 / 55 / 85%, `wsz` 95 / 70 / 65 / 80%, `nm` 75 / 90 / 80 / 55%.
- O obronie z jednego żywiołu rozstrzyga **Kryształowy ptak**: ma pancerz 4, więc połowa obrażeń prawie nic mu nie robi. Dlatego samo powietrze przegrywa.
- Odrzucone: odporność ×0,65 (sam ogień 100% na każdej mapie, inne też mocniejsze), ×0,6 z mocniejszymi ×1,35 (to samo), lód odporny na lód zamiast na powietrze (samo powietrze 80–100%, sam lód 0–40%).
- Tabele niżej pochodzą sprzed tej zmiany.

## Żywioły i wieże (25.12.2026, z łączeniem, 20 gier na komórkę)
Przeciętny gracz, wygrane. „→” to zmiana lbd-0.9.107 → 0.9.108 (tylko te obrony zawierają zmienione wieże; reszta z lbd-0.9.107).

| Obrona | Wietrzna łąka | Ogród | Wełniana Dolina | Burzowa przełęcz |
|---|---|---|---|---|
| Mieszana z pięciu dawnych wież | 100% | 85% | 100% | 100% |
| Wszystkie sześć żywiołów | 100% | 100% | 100% | 100% |
| Mieszana z nowych wież (przed ostatnią drobną podwyżką) | 100% | 100% | 100% | 95% |
| Tylko ogień | 90% | 60% | 5% | 55% |
| Tylko woda | 45 → 40% | 25 → 60% | 30 → 60% | 15 → 30% |
| Tylko ziemia | 25% | 70% | 75% | 35% |
| Tylko lód | 95 → 75% | 75 → 65% | 95 → 70% | 75 → 40% |
| Tylko powietrze | 35 → 20% | 85 → 85% | 55 → 55% | 20 → 15% |
| Tylko grom | 30% | 70% | 85% | 75% |

Jedna wieża na wszystkich kręgach (Lodziarnia, Bałwanek, Sterowiec, Dzwonki, Muszla i Bańki: lbd-0.9.108, reszta z lbd-0.9.107):

| Wieża | Wietrzna łąka | Ogród | Wełniana Dolina | Burzowa przełęcz |
|---|---|---|---|---|
| Śnieżna kula | 10% | 0% | 30% | 0% |
| Lodziarnia | 0% | 5% | 0% | 0% |
| Bałwanek | 25% | 0% | 60% | 20% |
| Sterowiec | 0% | 5% | 0% | 0% |
| Dzwonki | 35% | 65% | 50% | 0% |
| Muszla | 30% | 55% | 45% | 55% |
| Bańki mydlane | 40% | 15% | 60% | 40% |
| Magnes | 30% | 85% | 55% | 15% |
| Słoik (co trzecia, reszta Gromu) | 10% | 15% | 45% | 55% |
| Cewki | 5% | 15% | 25% | 5% |

Wieże ognia, wody i ziemi pojedynczo mierzone przed odpornościami (lbd-0.9.106): najwyżej 80%, każda tylko na jednej–dwóch mapach.

- Początkujący (łąka, Ogród, Wełniana, Burzowa): mieszana z dawnych 55 / 40 / 55 / 80%, wszystkie żywioły 100 / 75 / 70 / 95%, **mieszana z nowych 98 / 100 / 93 / 90 → 93 / 100 / 88 / 73%** (40 gier na mapę, lbd-0.9.107 → 0.9.108). Cel 70–85% osiągnięty tylko na Burzowej.
- **Czemu mieszana z nowych jest łatwa:** Sterowiec zadawał 37–46% wszystkich obrażeń (nie ma zasięgu, więc złe miejsce mu nie szkodzi), Bałwanek tylko 3–7%, a reszta trzyma tłum razem. Osłabione: Bałwanek, Lodziarnia i Sterowiec, najwięcej na 3. i 4. poziomie. Dalej nie warto: Burzowa spada poniżej 70% (przegrywa się tam wcześnie, w 8.–15. fali), zanim łąka i Ogród (przegrywa się w 20.) drgną.
- Sprawdzone i odrzucone: słabsze działanie na bossy (bez skutku), Słoik −35% (prawie bez skutku), mocniejsze cięcia Bałwanka i Lodziarni (Burzowa 56–64%). Potrzeba by ok. 30% więcej zdrowia stworów, a to zabrałoby wygrane dawnym obronom. Obniżenie monet na Ogrodzie też nie działa (niżej: „Ogród: monety na start”).
- **Ogród:** żywioł 20. fali (bossowie) decyduje o wyniku. Do lbd-0.9.121 pilnowała tego ustalona kolejność żywiołów fal, teraz decyduje żywioł Królowej dmuchawców (ziemia). Ziemię obniżyła odporność. Osłabianie smoczka i `hpMul` 2,5 odrzucone (to drugie zabierało początkującym: 27%).
- Obrona z jednego żywiołu ma być ryzykowna (cel). **Woda była za słaba** (przegrywała w 8.–10. fali): Muszla i Bańki dostały ok. +10–15%. Samo powietrze na Burzowej (15%) zostaje słabe: jego wieże spowalniają i cofają, a nie ranią. Podniesienie Dzwonków do 7–8 dawało samym Dzwonkom 65% na łące i 90% na Ogrodzie, więc zostało 6; mocniejszy Podmuch nic nie dał.
- Do obserwacji: Magnes na Ogrodzie (85%) za mocny; Lodziarnia i Sterowiec same prawie nie wygrywają (0–5%), mają stać z innymi. Jeśli testerzy uznają je za bezużyteczne, oddać siłę najpierw Lodziarni.
- Sterowiec wybierał z początku największą grupę na całej mapie i ciągle był w drodze (0% wygranych). Pomogło ważenie odległości i szybkość 95 → 125.
- **Fale 21–60 z drzewkiem „Żywioły”** (przeciętny gracz, 10 gier; ile gier dotrwało do 60. fali: bez drzewka → 23 gwiazdki: ogień, grom, lód i dwa z powietrza → cała strona za 42, dziś nie do zdobycia, bo gwiazdek jest 24):

| Obrona | Wietrzna łąka | Burzowa przełęcz |
|---|---|---|
| Wszystkie sześć żywiołów | 70 → 100 → 100% | 70 → 80 → 100% |
| Mieszana z nowych wież | 0 → 20 → 30% | 10 → 20 → 40% |

- Drzewko działa i nie psuje gry. Z wszystkimi żywiołami zostaje 22–23 z 24 żyć, więc te fale są łatwe (zgodnie z uwagą testerów). Mieszana z nowych pada ok. 43. fali. Przyczyna potwierdzona: jej wieże się nie łączą, a po dodaniu połączeń (niżej) obrona z nowych wież przeżywa te fale dużo częściej. Liczb późnych fal na razie nie zmieniać.

## Sześć nowych połączeń (lbd-0.9.108 → 0.9.109, 25.12.2026, z łączeniem)
Śnieżna lawina, Zimowa altana, Gwiezdny balon, Grająca karuzela, Kula plazmowa, Burzowy latawiec. Wygrane.

| Obrona, gracz | Wietrzna łąka | Ogród | Wełniana Dolina | Burzowa przełęcz |
|---|---|---|---|---|
| Nowe wieże z partnerami do łączenia (`nl`), początkujący, 40 gier | 45 → 83% | 65 → 73% | 55 → 70% | 13 → 60% |
| to samo, przeciętny, 40 gier | 83 → 83% | 93 → 93% | 98 → 95% | 80 → 73% |
| Mieszana z nowych i kilku dawnych (`nm`), początkujący, 40 gier (Ogród i Burzowa „przed”: 20) | 80 → 95% | 95 → 95% | 78 → 88% | 70 → 80% |
| Mieszana z pięciu dawnych (`mix`, bez nowych połączeń), początkujący, 40 gier | 63 → 63% | 45% | 58 → 58% | – |
| to samo, przeciętny, 20 gier | 95 → 100% | 100 → 100% | 100 → 100% | 100 → 100% |

- **Mieszana z samych nowych (`nw`) się nie zmienia:** każde połączenie potrzebuje jednej dawnej wieży. **Ogród nie zrobił się łatwiejszy**, ale mieszana z nowych i dawnych była tam za łatwa już wcześniej (95%, cel 70–85%). Na łące i w Wełnianej `nm` jest łatwiejsza (po ok. 10–15 punktów, obie mapy w tę samą stronę; pojedynczo to granica przypadku). Łąkę i Wełnianą sprowadziło do celu osłabienie z lbd-0.9.111 (niżej). Dawne obrony bez zmian. Poprawka kruszenia w Piaskowej burzy (lbd-0.9.110) nie zmieniła tych wyników.
- Fale 21–60, `nl`, przeciętny, 10 gier, ile dotrwało do 60. fali:

| Drzewko | Wietrzna łąka | Ogród | Burzowa przełęcz |
|---|---|---|---|
| bez | 10 → 20% | 50 → 60% | 0 → 20% |
| 23 gwiazdki w „Żywiołach” (jak wyżej) | 40 → 80% | 70 → 90% | 10 → 70% |

- Jedna para na całej mapie, przeciętny, przed → po (kolejność map jak w tabeli). 20 gier: lawina 0/0/5/0 → 40/65/80/60%, plazma 75/50/90/35 → 85/90/90/60%, latawiec 35/40/35/0 → 35/55/60/35%. 12 → 16 gier: Zimowa altana 67/83/83/50 → 81/81/81/63%, balon 92/100/100/50 → 94/94/88/38%, karuzela 67/67/100/67 → 44/81/81/56%.
- Zimowa altana i karuzela **bez własnych obrażeń** przegrywały z wieżami przed połączeniem (karuzela 25% zamiast 67%), bo znikała jedna wieża, która bije. Dlatego ranią lekko wszystkich w kręgu. Gdy karuzela dalej będzie za słaba na łące, podnieść najpierw `haste`.

## Osłabienie Balonu i Zimowej altany (lbd-0.9.111, 25.12.2026, z łączeniem)
Najwięcej w obronie `nm` zadawał Gwiezdny balon: 22–27% obrażeń (na Burzowej 17%, tam pierwsza jest Śnieżna lawina 19%). Zimowa altana sama ok. 5%, ale dokładała 9–14% innym wieżom. Wygrane `nm`, początkujący, 40 gier:

| Wariant | Łąka | Ogród | Wełniana | Burzowa |
|---|---|---|---|---|
| lbd-0.9.110 | 95% | 95% | 88% | 80% |
| **W grze: Balon −25%, altana 15–23% / 5–10%** | **80%** | **93%** | **83%** | **78%** |
| Tylko altana | 95% | 95% | 88% | 80% |
| Tylko Balon −25% | 90% | 95% | 88% | 78% |
| Tylko Balon −50% | 83% | 93% | 78% | 80% |
| Balon −12% i altana | 88% | 95% | 88% | 78% |
| Balon −35% i altana | 83% | 93% | 83% | 78% |
| Balon −50% i altana | 75% | 93% | 78% | 75% |
| Balon −25%, Sterowiec −15% | 93% | 95% | 88% | 73% |
| Jak w grze, do tego Akwarium i Moździerz ok. −20% | 83% | 95% | 78% | 75% |

- Dawne obrony bez zmian, wyniki identyczne (początkujący, 40 gier; łąka / Ogród / Wełniana / Burzowa): `mix` 63 / 45 / 58 / 73%, `gk` 53 / 45 / 48 / 55%, `sup` 33 / 38 / 35 / 35%.
- **Ogród zostaje za łatwy (93%)**: cięcie wież go nie rusza, monety też nie (niżej).
- **Koszt:** obrona z samych balonów (`pb`, przeciętny, 20 gier) spada 90 / 95 / 85 / 35 → 70 / 95 / 75 / 5%. Bez łączenia ta sama obrona wygrywa 83 / 100 / 98 / 45% (40 gier), więc łączenie samych balonów się nie opłaca. Gdy testerzy uznają Balon za za słaby, wrócić do −12% (`pb` 80 / 100 / 78 / 18%, 40 gier; `nm` w tabeli).
- Sama Zimowa altana (`pz`, przeciętny, 20 gier): 75 / 80 / 85 / 50 → 60 / 75 / 80 / 45%.
- Przeciętny gracz dalej wygrywa `nm` w 95–100% (20 gier).

## Ogród: monety na start (lbd-0.9.110, 25.12.2026, z łączeniem)
Początkujący, 40 gier; w nawiasie średnia fala porażki. `coins` w grze **zostaje 310**.

| Obrona | 310 | 270 | 230 | 190 | 170 | 150 |
|---|---|---|---|---|---|---|
| Mieszana z nowych i dawnych (`nm`) | 95% (19) | 98% (18) | 98% (18) | 90% (7) | 90% (12) | 63% (6) |
| Mieszana z dawnych (`mix`) | 45% (12) | 48% (13) | 45% (11) | 40% (8) | 35% (9) | 38% (8) |
| Kryształowa + Gromu (`gk`) | 45% (17) | – | – | – | 40% (14) | – |
| Ze wsparciem (`sup`) | 38% (8) | – | – | – | 8% (6) | – |

- Przeciętny, 20 gier, 310 → 170: `nm` 100 → 100%, `mix` 85 → 80%.
- **Odrzucone:** do 230 monet nic się nie zmienia; niżej gracz przegrywa już w 6.–9. fali, a obrona ze wsparciem prawie znika.
- Odrzucone też słabsze stwory na początku i mocniejsze pod koniec: `hpMul` 2,0 i `hpq` 0,055 / 0,07 daje `nm` 95 / 93%, `mix` 43 / 35%.
- Wniosek: `nm` jest za mocna sama w sobie (łąka też 95%), a osłabienie Balonu i Zimowej altany (wyżej) pomogło wszędzie oprócz Ogrodu. Tam szukać przyczyny w samej mapie: drogi, kręgi, skład fal.

## Fale 21–100: druga połowa jest pusta (testerzy, 25.12.2026)
- Zrzut testera: setna fala, 20 żyć, 27 806 monet, 20/20◆, 21 kart, kilka Dalekich latarni; „od połowy gry” nic się nie działo.
- Pomiar: wszystkie wieże mają 7. poziom ok. 80.–90. fali, a w setnej leży 15–27 tys. monet (lbd-0.9.111, przeciętny, z łączeniem, po 6 gier; wcześniej w jednej grze 45 tys.). W 60. fali stwory dochodzą średnio do 30–53% drogi bez kart, a z 12 kartami do 13–24%. Z pięcioma latarniami i 12 kartami do 4–22%. Bez drzewka Ulepszeń.
- **Pięć latarni, pełne drzewko (Kryształowa, Grom, Altana) i karty (lbd-0.9.98):** odtworzona sytuacja ze zrzutu, stwory ginęły po 1% drogi w 60. fali. Przyczyna: premie mnożyły się, a latarnie przyspieszały siebie nawzajem. Średni odcinek drogi przed → po naprawie (`tdAuras`), w nawiasie obrona mieszana: 60. fala 1–2 → 2–6% (5–17%), 80. fala 3–14 → 5–22% (15–43%), 100. fala 15–28 → 26–40% (38–49%).
- Nie działa: promień słabnący z odległością (różnica 1–3 punkty). Zdrowie późnych fal ×2 naprawia latarnie, ale obronie mieszanej zabiera w setnej fali 54–100 żyć, więc odrzucone.
- **Stwory się uczą (lbd-0.9.99):** średni odcinek drogi, gdy znają najmocniejszą wieżę, przed → po. Pięć latarni: 60. fala 2–6 → 3–13%, 80. fala 5–21 → 9–38%, 100. fala 23–39 → 30–50%. Obrona mieszana traci w setnej fali 19–75 żyć zamiast 0–17, jeśli gracz nic nie przebuduje. Bot bez drzewka, który się nie przebudowuje, dochodzi do setnej fali w 12 z 60 gier zamiast 20 z 60 (mało prób). Gdy testerzy uznają to za za trudne, zmniejszyć najpierw `UCZ.kr`.
- Fale 21–60 dalej są łatwe dla gracza z drzewkiem i kartami; nauka zmienia tam niewiele.
- **Zrzut z fali 107 (lbd-0.9.146, 26.12.2026):** odtworzone 11 wież na 7. poziomie, 22 losowe karty, 3 gałęzie Ulepszeń (wybór kart i Ulepszeń zgadywany; obrażenia wież podobne jak na zrzucie). Bez strat do ok. 104. fali, w 107. zwykle 0, w 120. 0–96 żyć, w 130. 20–184. **Siłę dają karty razem:** ta sama obrona bez kart traci w 99. fali ok. 85–88 żyć, pojedyncza karta zmienia mało. Sama „Gwiazda drużyny” nie jest przyczyną.
- Zdrowie stworów ×1,5 od 21. fali: ta obrona dalej prawie nic nie traci do 99. fali (0–10 żyć), a zwykła obrona bota (`wsz`, przeciętny, 10 gier) przegrywa wcześniej, średnio w 42. zamiast 50. fali. Podniesienie zdrowia wszystkim trafia więc głównie w słabszych graczy.
- Ograniczenie Dalekiej latarni do jednej: użytkowniczka uważa, że ograniczanie to nie jest dobre wyjście; pyta testerów. Skrócenie wyzwania do 50 fal: bez decyzji.
- Fale u konkurencji: Bloons TD 6 – 40 / 60 / 80 / 100 zależnie od trudności; Kingdom Rush – średnio ok. 15 na mapę (od 7 do 19 w sprawdzonych).
- Wędrowny kupiec (lbd-0.9.112) daje wydatek od 23. fali; nie podnosi trudności ani jej nie obniża ponad 10 punktów, pomiar w `kupiec.md`.

## Tempo
Późna fala 45–60 s, mapa ok. 11–16 min przy ×1. Wszystkie stwory wychodzą w 18–24 s, bossowie w środku fali, ostatnie stwory po 6 s przyspieszają. Następną falę można wezwać przed czasem (premia 10 + 2 za stwora, najwyżej 40), gdy poprzednia cała wyszła i nie ma w niej bossa. Prędkość ×1, ×2, ×4, ×6.

## Gwiazdki
1 za wygraną, 2 za najwyżej 5 straconych żyć, 3 za żadne; pierwsze pokonanie setnej fali na mapie daje jeszcze 3. Wygrana zostaje po 20. fali, dalej jest wyzwanie do setnej, potem gra bez końca (decyzja użytkowniczki).

## Jak mierzyć
- `node docs/narzedzia/lbd_symulacja.js '<json>'` (opis w pliku, gracz-automat w `lbd_automat.js`). Plany: `gk` (Gromu i Kryształowa), `g`, `k`, `mix`, `sup`, `roz`, ogień `o`, `os`, `ol`, `oj`, `og`, wszystkie żywioły `wsz`, sam żywioł `og`, `wo`, `zi`, `ld`, `pw`, `gr`, mieszana z nowych `nw`, nowe z partnerami do łączenia `nl`, nowe z kilkoma dawnymi `nm`, pojedyncze wieże w opisie pliku; gracze 0 początkujący, 1 przeciętny, 2 dobry. Pole `mods` podmienia pola mapy albo przyjmuje `js`. Kupiec: `kup` 0 – bot nie kupuje, 1 – kupuje przed ulepszaniem wież, 2 – z tego, co zostanie; `kupT` – tylko jeden towar.
- `node docs/narzedzia/lbd_start.js '<json>'` (opis w pliku): siła jednej wieży na 1. poziomie w falach 1–8. Sprawdź nią każdą nową wieżę.
- `node docs/narzedzia/lbd_ile_bije.js '<json>'` (opis w pliku): ile bije każda wieża sama, ile zabiera bossom i ile daje zespołowi. Wszystkie 28 wież przy `N` 4 trwa ok. 3 min, kilka wybranych (`k`, `bezZesp`) poniżej minuty.
- Porównuj **przed i po w tym samym uruchomieniu**, co najmniej 20 losowań. Osiem planów na dwóch mapach po 20 gier trwa ok. 1 min; mapy można liczyć równolegle (`W`: 2 na proces).
- Bot stawia wsparcie bez wybierania miejsca, więc zaniża obronę z altaną.
- `diff` mapy wpływa na skład fal i liczbę bossów: do gwiazdek trudności na karcie służy `cardDiff`. Pola `seed` nie zmieniać (zależą od niego fale i rysunek).

## Wnioski, do których nie trzeba wracać
- Trudność skupia się w 20. fali (bossowie).
- Monety na start prawie nie wpływają na wynik mapy z jedną drogą (170 i 220 tak samo).
- Zbyt słaba wieża gromu (15 obrażeń) psuje obronę mieszaną; zostało 16/24/35/50.
- Senne kręgi kosztują gracza ok. 3–7 żyć, kubraczek 2–6; kręgi 20% albo kubraczek 20% prawie nic nie zmieniały, stąd 25 / 15 / 5%.
- Kręgi po zewnętrznej stronie drogi i daleko od siebie psują balans bardziej niż liczby.

## Niesprawdzone
Fale 61–100 z drzewkiem „Żywioły”; Wełniana Dolina po 20. fali z drzewkiem; trudność na prawdziwych graczach.

## Trzy wieże bijące i cztery łączenia (lbd-0.9.133, 26.12.2026, z łączeniem, 20 gier; łąka / Ogród / Wełniana / Burzowa)
Cel użytkowniczki: sama woda, powietrze i ziemia mają być mocniejsze niż dotąd, ale nie lepsze od mieszanej, a gra nie może się zrobić za łatwa.

| Obrona | Przedtem | Teraz |
|---|---|---|
| Sama woda (`w5`), przeciętny | średnio 5% | 20 / 70 / 65 / 10%, średnio 41% (lbd-0.9.135) |
| Samo powietrze (`p5`), przeciętny | 3% | 45 / 95 / 60 / 45%, 61% (lbd-0.9.135) |
| Sama ziemia (`z5`), przeciętny | 33% | 70 / 30 / 55 / 80%, 59% |
| Mieszane (`m5`, `d5`, `wsz`), przeciętny, 5 gier | 90–100% | 100%, tylko `m5` na łące 80% |
| Mieszana `wsz`, początkujący | 100 / 85 / 60 / 60% | 100 / 90 / 80 / 85% (lbd-0.9.135) |
| Mieszana `nm`, początkujący | 70 / 95 / 75 / 50% | 80 / 95 / 80 / 50% |
| Z nowymi wieżami `m5` / `d5`, początkujący | – | 90 / 85 / 65 / 85% i 95 / 85 / 50 / 65% (lbd-0.9.135) |

- Pierwsza gra z wieżami po kolei (`odk`, początkujący, łąka): bez zmian, 100% i 90%. Do setnej fali (`nm`, 4 gry): bez wyraźnej zmiany, najwyżej jedna wygrana na cztery.
- „Ile bije” (fala 14 / 18 / boss, poziom 3): Studnia 62 / 37 / 32 i Kogucik 47 / 26 / 98 (lbd-0.9.135), Olbrzym 75 / 53 / 52, Wulkan 97 / 79 / 59, Fajerwerki 103 / 82 / 85, Wodna armata 103 / 87 / 88, Meteoryt 79 / 71 / 98; dla porównania Gromowy młot 103 / 91 / 83, Burzowy kryształ 101 / 77 / 91.
- „Mocny strzał” liczy się już w `tdStat` (`krM`): w działaniu wieży nie mnóż przez `tdKrytTeraz` drugi raz.

## Siła na starcie (lbd-0.9.135, 26.12.2026)
Jedna wieża na 1. poziomie, fale 1–8, średnio z czterech map: ile procent zdrowia stworów zabrała (w nawiasie na 100 monet). „→” to zmiana w lbd-0.9.135.
- Lodziarnia 72 (102), **Studnia 62 → 56 (62)**, Sterowiec 59 (53), Gromu 57 (67), Dzwonki 57 (71), Muszla 55 (58), Magnes 53 (62), Moździerz 50 (50), Soczewka 49 (55), Cewki 49 (61), Deszczowa 49 (65), Różana 48 (69), Olbrzym 46 (46), Kryształowa 44 (88), Podmuch 44 (58), Kret 44 (46), Piecyk 43 (62), Lampiony 43 (54), **Kogucik 37 → 43 (45)**, **Smocze jajo 33 → 43 (51)**, Bańki 42 (49), **Akwarium 33 → 42 (52)**, Muchomor 41 (49), Śnieżna kula 41 (45), Bałwanek 38 (48), Wiatraczek 33 (50), Słoik 9 (sam nie działa), Altana 0.
- Studnia sama na wszystkich kręgach (przeciętny, 20 gier): 35 / 75 / 75 / 40 → 25 / 55 / 20 / 15%; dla porównania sama Kryształowa 60 / 5 / 20 / 25%.
- Obrony mieszane (`m5`, `d5`, `wsz`, `nm`, `mix`, obaj gracze, 20 gier) bez wyraźnej zmiany. `nm` i `mix` oraz przeciętny gracz liczone na wariancie próbnym, minimalnie innym od gry.
- Odrzucone: Studnia 32 co 1,2 s (dalej za mocna na starcie), Kogucik co 1,3 s (samo powietrze 76%), Akwarium 8 (sama woda 29%).
- Lodziarnia jest najmocniejsza na starcie, a kosztuje tylko 70 monet. **Na razie zostaje bez zmian** (użytkowniczka, 26.12.2026); najpierw odpowiedzi testerów.

## Ile bije każda wieża (lbd-0.9.131, 26.12.2026)
Pięć takich samych wież, bez ulepszeń za gwiazdki i kart; cztery mapy, po trzy ustawienia. Ile procent zdrowia zabrały: tłumowi (średnia z fal 11, 14 i 18; poziomy 2–3) i bossowi (fale 19–20, poziom 3). „→” to zmiana z 0.9.130 przy zdrowiu stworów większym o 12%. Narzędzie: `lbd_ile_bije.js`.

| Wieża | tłum | boss |
|---|---|---|
| Lodziarnia | 85% | 32% |
| Dzwonki | 77% | 57% |
| Muszla | 67% | 26% |
| Śnieżna kula | 67% | 33% |
| Sterowiec | 66% | 50% |
| Smocze jajo (0.9.135) | 69% | 17% |
| Magnes | 63% | 25% |
| Wiatraczek | 28 → 58% | 20 → 34% |
| Deszczowa | 57% | 16% |
| Moździerz | 53% | 17% |
| Akwarium (0.9.135) | 62% | 25% |
| Bańki mydlane | 51% | 17% |
| Kret | 50% | 17% |
| Podmuch | 11 → 50% | 13 → 36% |
| Lampiony | 43 → 50% | 10 → 13% |
| Cewki | 49% | 44% |
| Muchomor | 48% | 46% |
| Kryształowa | 46 → 48% | 64 → 67% |
| Gromu | 41 → 46% | 36 → 41% |
| Różana | 41 → 44% | 26 → 30% |
| Piecyk | 31 → 40% | 20 → 28% |
| Bałwanek | 33 → 39% | 33 → 42% |
| Soczewka | 26 → 36% | 86 → 83% |
| Słoik z piorunem | 14 → 17% | 28 → 32% |
| Altana | 0% | 0% |

Role wież i co wzmocniono: `wieze.md`.

### Całe gry po wzmocnieniu wież (lbd-0.9.131, z łączeniem, 20 gier; łąka / Ogród / Wełniana / Burzowa)
| Obrona | początkujący | przeciętny |
|---|---|---|
| Mieszana z dawnych (`mix`) | 85 / 55 / 65 / 80% | 100 / 95 / 90 / 100% |
| Nowe z dawnymi (`nm`) | 70 / 95 / 75 / 50% | 90 / 100 / 95 / 95% |
| Wszystkie żywioły (`wsz`) | 100 / 85 / 60 / 60% | 100 / 100 / 90 / 95% |
| Kryształowa + Gromu (`gk`) | 50 / 25 / 20 / 20% | 95 / 85 / 85 / 75% |
| Tylko ogień | – | 90 / 90 / 45 / 80% |

- Z jednego żywiołu, przeciętny, po 10 gier: lód 90 / 90 / 80 / 90, grom 70 / 60 / 100 / 70, ziemia 40 / 20 / 20 / 60, powietrze 10 / 0 / 0 / 0, woda 0 / 10 / 10 / 0%. Woda i powietrze dalej za słabe same.
- **Na czym przegrywa obrona z jednego żywiołu** (26.12.2026, przeciętny, z łączeniem, 4 mapy po 10 gier; część straconych żyć). Najczęściej koniec jest już w falach 5–11, więc pomóc musi wieża mocna od 1. poziomu:
  - powietrze (wygrywa 1 z 40): Kryształowy ptak 86% (pancerz 4 i odporność lodu na powietrze: samo omijanie pancerza nie wystarczy), Latawiec 11%;
  - woda (2 z 40): Kryształowy ptak 31%, Duch chmur 28%, Chmurak 11%, Burzowy wieloryb 10%, Ślimak 8% (Duch, wieloryb i Ślimak są z wody, więc odporne na wodę);
  - ziemia (13 z 40): Chmurak 60% (z ziemi, odporny na ziemię), Kryształowy ptak 21%, Królowa 7%.
- Bez dodatkowych 12% zdrowia początkujący wygrywał średnio 83–90%, za łatwo.
- Do 70. fali (przeciętny, `mix` i `wsz` razem, po 5 gier): 62% dawniej, 55% teraz, w granicach przypadku.
- **Soczewka jest czuła na siłę bocznych promieni:** same soczewki przy bocznych po 30% i głównym +20% wygrywały 80–100%, przy bocznych po 20% i dawnym głównym 5–20%.
