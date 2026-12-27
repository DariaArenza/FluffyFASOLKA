# Little Bean Defense – stwory i bossowie

Stan na lbd-0.9.123. Na co jest wrażliwy każdy żywioł: `wieze.md`, „Żywioły”. **Opis stanu, nie historia:** zmianę wpisz w miejsce starego zapisu. Dane w `TD_EN` (24) i `TD_MROK` / `TD_NOWE` (33). Uwaga: `34_tempo.js` przy starcie gry przelicza szybkość i zdrowie, więc liczby w 24 i 33 są sprzed przeliczenia; niżej podane są te, które działają w grze (bez mnożnika fali i mapy).

## Zwykłe stwory
| Stwór | Zdrowie | Szybkość | Życia | Co robi | Wygląd | Żywioł |
|---|---|---|---|---|---|---|
| Latawiec `lat` | 8 | 63 | 1 | stado, szybki | żółty ptaszek, koralowe płócienne skrzydła, ogonek z kokardek | powietrze |
| Chmurak `chm` | 33 | 38 | 2 | wytrzymały | gładka, biała owieczka z chmurki, liliowa buzia | ziemia |
| Kryształowy ptak `kpt` | 28 | 49 | 2 | pancerz 4; gęsta chmura go nie spowalnia | błękitny kryształ | lód |
| Porywacz `por` | 20 | 46 | 1 | co 5 s przyspiesza stwory obok ×1,5 na 2 s | miętowy duszek na wirującym lejku | powietrze |
| Duch chmur `duch` | 79 | 36 | 4 | co 10 s mgła na 3 s: 40% mniej obrażeń | fioletowy, kapie z niego deszcz | woda |
| Balonik `bal` | 27 | 41 | 2 | po pęknięciu 3 Latawce | różowy balon z koszem | powietrze |
| Parasolnik `par` | 37 | 40 | 2 | parasol przyjmuje 6 ciosów za stwory do 75 za nim | parasol | woda |
| Zając wietrzny `zaj` | 24 | 43 | 1 | co 5 s skok o 85 | zając | ziemia |
| Ślimak obłoczny `sli` | 71 | 31 | 3 | mgiełka leczy 5% na sekundę (nie bossów, nie ślimaki) | różowy ślimak z obłoczkiem | woda |
| Bliźniaczka iskierka `isk` | 19 | 49 | 1 | pokonana wraca po 2,5 s, dopóki żyje siostra; monety za parę | różowa i żółta gwiazdka | ogień |
| Siewka `pus` | 10 | 52 | 1 | tylko z nasionek Królowej | nasionko | ziemia |

3 i więcej żyć = „ciężki”: Podmuch go nie cofa.

## Bossowie
| Boss | Mapa | Moc | Żywioł |
|---|---|---|---|
| Burzowy wieloryb `boss` | Wietrzna łąka i Burzowa przełęcz | pancerz 3; co 6 s grzmot ogłusza wieże; chmura na grzbiecie świeci sekundę wcześniej | woda |
| Królowa dmuchawców `kro` | Ogród dmuchawców | pancerz 2; co 5 s 2 nasionka, z których wyrastają Siewki | ziemia |
| Kot Kłębuś `kot` | Wełniana Dolina | pancerz 2; co 7 s rzuca kłębkiem w najdroższą wieżę w zasięgu 130: nie działa 6 s, dotknięcie rozplątuje ją od razu | ogień |
| Nocny Smok `smo` | setna fala każdej mapy | pancerz 20, trzy etapy | brak |

- Wieloryb jest na dwóch mapach świadomie („w sumie wieloryb mi pasuje”); nowego bossa łąki nie robimy.
- Boss zapowiada moc sekundę wcześniej widocznym gestem. Wchodzi z cieniem sunącym przez mapę i wstążką z imieniem (29f). Leci w środku fali, nie na końcu.
- Zjawiska map (podmuch, puch) bossów nie ruszają.

## Od kiedy na której mapie
| Mapa | Chmurak, ptak, Porywacz, Duch (`first`) | Dodatkowe (`extra`) |
|---|---|---|
| Wietrzna łąka | 2, 4, 6, 9 | Balonik 7, Zając 6 |
| Ogród dmuchawców | 4, 2, 6, 9 | Parasolnik 5, Balonik 8, Zając 10 |
| Burzowa przełęcz | 2, 5, 3, 10 | Iskierki 6, Parasolnik 8, Zając 12 |
| Wełniana Dolina | 2, 5, 9, 11 | Iskierki od 3 (co 3 fale o grupę więcej), Ślimaki od 7 (co 4) |

Fale specjalne co 5 (`themes`): Stado latawców, Kryształowa, Porywisty wiatr, Mgła, Taniec iskierek, Ślimaki w mgiełce, Zajęcze harce. Każda mapa ma przewagę stworów jednego żywiołu (`mapy.md`). Nowa mapa wprowadza **jednego nowego gościa co kilka fal** i ma własny zestaw.

## Fale 21–100
- Mroczne wersje (te same rysunki przebarwione, 33b), po kolei: Latawiec 21, Chmurak 23, ptak 25, Balonik 27, Porywacz 29, Zając 31, Parasolnik 33, Duch 37, iskierka 39, Ślimak 42, bossowie 50. Mają mocniejszą wersję tej samej mocy.
- Nowe: **Kometka** 36 (nic jej nie cofa ani nie spowalnia, oprócz „Silnego ciągu” Wiatraczka i obłoku myszki), **Tęczowy żółw** 46 (tarcza dla sąsiadów), **Księżycowa ćma** 56 (leczy), **Meteorowy żuk** 66 (pancerz 60; po stracie połowy zdrowia pęka i żuk przyspiesza).

## Stwory się uczą (próba, lbd-0.9.99, plik 36)
- Powód: testerzy – jedna wieża wszystko niszczy, a od połowy gry nie ma co robić i na co wydać monet. Użytkowniczka nie chce ograniczać liczby wież.
- Po 30. fali i potem co 10 fal mroczne i nowe stwory (pole `far`) uodparniają się na rodzaj wieży, który przez ostatnie 10 fal zadał najwięcej obrażeń: −20%, po każdej następnej nauce o 7 punktów więcej, najwyżej −60% (`UCZ`, 33). Nowa nauka zastępuje starą. Połączona wieża to osobny rodzaj.
- Widać to wcześniej: tabliczka „Uczą się / Znają” pod kartami, komunikat 3 fale przed, okienko z udziałem wież w obrażeniach, tarcza przy znanej wieży i na trafionym stworze.
- „Mgła zapomnienia” kupca kasuje znaną wieżę i przez 5 fal wstrzymuje naukę (`kupiec.md`).
- Odrzucone: stałe −50% od początku (za trudne dla gracza, który nic nie zmienia).

## Zasady wyglądu
- **Tłum idzie całą szerokością drogi** (zgoda użytkowniczki 26.12.2026; dawniej stwory zlewały się w jeden pas): każdy ma swój pas, do 10 px od środka, trochę inną wielkość i cień na ziemi, a Latawce trzy odcienie (`stworyBok`, 26b; `LAT_OD`, 28k). To tylko rysunek: logika, celowanie i balans liczą środek drogi. Bossowie idą środkiem.
- Miękko, uroczo, bez konturu, światło z lewej, stwór patrzy w prawo. Od razu widać, kim jest i co robi; stan (kubraczek, mgła, tarcza, parasol) jest widoczny na stworze.
- **Stwór nie może się mylić z ozdobą ani innym stworem.** Owce Wełnianej Doliny mają loczki i barwy krem–brzoskwinia–róż, bo Chmurak jest gładki i biały.
- **Boss odcina się od mapy i jest wyraźnie większy:** barwy, których na mapie nie ma, mocny kontrast jasności.
- Na mapach 3/4 stwory są rysowane większe o 15–38% (`TD_TOP_EN`, tylko rysunek).
- Każdy znika po swojemu (`SKY_POP`, 28z) i ma własny dźwięk (`x_…`). Pasek zdrowia zwykłego stwora widać tylko 1,3 s po trafieniu, bossa stale.
- Rysunek nowego stwora idzie do oceny użytkowniczki przed scaleniem.

**Decyzje przy rysunkach**
- **Kot Kłębuś:** ciemny śliwkowy na złotym kłębku, 1,5 raza większy („kolory i rozmiar dobre”). Odrzucone: rudy z tułowiem z kłębka („dziwny jest”), brzoskwiniowy na błękitnym (miesza się z mapą, za mały). Kłębek toczy się dokładnie tyle, ile kot przejechał.
- **Meteorowy żuk:** gładkie pokrywy, rozwidlony róg, sześć nóżek; po pęknięciu pancerza otwiera pokrywy i wystawia skrzydełka („idea otwartych skrzydeł jest fajna”). Odrzucone: głaz na grzbiecie, okrągłe kratery („krosty”), gwiazdki z paskiem („dziwne”), pomarańczowy odwłok.
- **Nocny Smok (33c), wybrany przez użytkowniczkę:** smoczek z boku leży na sierpie księżyca i na nim leci; duża głowa z rogami do tyłu, małe skrzydło nietoperza, **ogon spiczasty** (bez gwiazdy). Księżyc rozbłyska przed grzmotem i zmienia barwę w etapach (żółty, pomarańczowy, różowy). Odrzucone: wielki smok-jaszczurka z długim pyskiem („mega dziwny”), smoczek przodem („frontem stoi, a wszystko jest bokiem”), jasne okrągłe skrzydła („jak motyl”), długi smok chmurkowy, pulchny z latarenką na ogonie. Wniosek: stwór idzie bokiem, prosty pulchny kształt, duża głowa, mało drobnych części.

## Nowy stwór – co dopisać
`TD_EN` + `TD_EORD` (24) albo 33; rysunek `SKY_EN`; znikanie `SKY_POP` / `POP_MAX`; `WE_KUB` (30g, kubraczek na Wełnianej Dolinie; mroczny bierze go ze zwykłej wersji); `TD_TOP_EN`; dźwięk `x_…`; opis `TD_FOE_TXT` i rada `TD_FOE_RADA` (29c); żywioł `ZY_S` (24j); pole `extra` lub `first` mapy.
Pułapka: stwór, który wraca po pokonaniu, musi przejąć licznik cofania (`kbSum`), inaczej fala może się nigdy nie skończyć.
