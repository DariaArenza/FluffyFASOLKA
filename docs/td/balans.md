# Little Bean Defense – balans

Stan na lbd-0.9.106. **Opis stanu, nie historia:** nowy pomiar wpisz w miejsce starego.

## Cel trudności
Przeciętny gracz zwykle wygrywa 20 fal mieszaną obroną, początkujący nie zawsze. Jedna obrona nie może być jedyną dobrą. Gra ma stawiać opór: gdy przeciętny gracz przechodzi mapę bez straty życia, jest nudno (uwaga: „ładna gra, ale nudna, szybko się nudzi”).

## Liczby map
| Mapa | `hpMul` | `hpq` | Monety | Droga (px) |
|---|---|---|---|---|
| Wietrzna łąka | 3,1 | 0,045 | 170 | 2938 |
| Ogród dmuchawców | 2,3 | 0,035 | 310 | góra 1657, dół 1811 |
| Burzowa przełęcz | 3,3 | 0,045 | 170 | 2394 |
| Wełniana Dolina | 2,6 | 0,045 | 170 | 2450 |

- Ogród ma mniej zdrowia stworów i więcej monet, bo trzeba obsadzić dwie drogi.
- Wspólne: `TD_MOC_OD` [0,4; 12] – pierwsze fale łagodniejsze, pełne zdrowie od 12. fali; `TD_FAR_HP` [0,08; 0,006] – wzrost po 20. fali; boss ×0,6 (`bossMul`).
- Odcinki: wiatr ×1,6, wodospad ×2, gęsta chmura ×0,6 (zasłania krąg, rozwianie 25 monet), senne kręgi −25%, kubraczek 15% (boss 5%).
- Zjawiska (`ZJ`, 35): pierwsze po 14 s fali, potem co 24 s, zapowiedź 2,5 s (podmuch: po 12 s, co 22 s, zapowiedź 5 s). Podmuch: stwory biegną ×1,6, w jednym miejscu ok. 3 s. Puch: unosi 1–3 najdalsze stwory o 70 dalej. Fala snu: 8 s, wieże na sennych kręgach jeszcze o 35% wolniej.

## Ostatni pomiar: zjawiska (24.12.2026)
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

## Zasięg łączenia 195 → 350 i sąsiad 85 → 145 (25.12.2026, przeciętny gracz, z łączeniem, 20 gier)
| Mapa | Kryształowa + Gromu | Mieszana | Ze wsparciem |
|---|---|---|---|
| Wietrzna łąka | 90 → 85% | 100 → 100% | 65 → 70% |
| Ogród dmuchawców | 85 → 95% | 95 → 100% | 95 → 90% |
| Wełniana Dolina | 70 → 70% | 95 → 95% | 75 → 75% |
| Burzowa przełęcz | 65 → 75% | 90 → 95% | 75 → 90% |

Różnice mieszczą się w przypadku. Bot sam stawia wieże blisko, więc zysk gracza na pętli może być większy. Większy promień sąsiada też nic nie zmienił (mieszana 95–100 → 90–100%).

## Żywioły i wieże ognia, wody i ziemi (25.12.2026, z łączeniem, 20 gier na komórkę)
Przeciętny gracz. „→” to zmiana lbd-0.9.105 → 0.9.106.

| Obrona | Wietrzna łąka | Ogród | Wełniana Dolina | Burzowa przełęcz |
|---|---|---|---|---|
| Mieszana (bez ognia, wody i ziemi) | 100 → 100% | 95 → 95% | 100 → 100% | 100 → 100% |
| Wszystkie sześć żywiołów | 95% | 95% | 100% | 100% |
| Tylko ogień (cztery wieże) | 90 → 90% | 100 → 90% | 5 → 5% | 70 → 55% |
| Tylko woda (cztery wieże) | 55% | 75% | 85% | 50% |
| Tylko ziemia (cztery wieże) | 75% | 90% | 80% | 100% |
| Same Lampiony | 0 → 0% | **90 → 35%** | 0 → 0% | 20 → 10% |
| Same Jaja | 45 → 10% | **85 → 40%** | 10 → 0% | 0 → 0% |
| Same Deszczowe | 0% | 5% | 0% | 0% |
| Same Muszle | 25% | 65% | 70% | 60% |
| Same Akwaria | 20% | 70% | 60% | 0% |
| Same Bańki | 35% | 45% | 55% | 45% |
| Same Różane | 80% | 5% | 20% | 80% |
| Same Moździerze | 25% | 80% | 30% | 15% |
| Same Muchomory | 35% | 0% | 40% | 70% |
| Same Krety | 5% | 40% | 35% | 5% |

- Początkujący: wszystkie sześć żywiołów 85 / 75 / 70 / 95% (łąka, Ogród, Wełniana, Burzowa); mieszana 55 / 35 / 55 / 80%. Nowe wieże pomagają początkującym.
- Żadna wieża sama nie wygrywa wszędzie; najwyżej 80% na jednej mapie. Deszczowa celowo jest słaba sama, bo pomaga gromowi i lodowi.
- **Ogród:** pomogło zmniejszenie `dmg` Lampionów (10 → 9 na 1. poziomie) i grzania obok Jaja (`dmg` 3 → 2), bo to ono wygrywało na krótkich drogach. Osłabianie smoczka (`smd`, `ogp`, `cie`) nic nie dawało (75–90%), więc zostało tylko lekkie `smd`.
- Tylko ogień i tylko ziemia dalej wygrywają na Ogrodzie w 90%, ale to już cztery różne wieże. Na wodę i ziemię nie ma odpornych stworów; dodanie ich to najlepszy następny krok (czeka na zgodę). `hpMul` 2,5 na Ogrodzie odrzucone: początkujący z mieszaną spadał do 27%.
- Do setnej fali (4 gry, dobry gracz, łąka): wszystkie żywioły 3 z 4, sama woda i sama ziemia 0 z 4 (przegrywają ok. 17. i 71. fali), więc w wyzwaniu jeden żywioł nie wystarcza.

## Fale 21–100: druga połowa jest pusta (testerzy, 25.12.2026)
- Zrzut testera: setna fala, 20 żyć, 27 806 monet, 20/20◆, 21 kart, kilka Dalekich latarni; „od połowy gry” nic się nie działo.
- Pomiar: ok. 60.–70. fali wszystkie wieże mają 7. poziom, a w jednej sprawdzonej grze w setnej fali leżało 45 tys. monet. W 60. fali stwory dochodzą średnio do 30–53% drogi bez kart, a z 12 kartami do 13–24%. Z pięcioma latarniami i 12 kartami do 4–22%. Bez drzewka Ulepszeń.
- **Pięć latarni, pełne drzewko (Kryształowa, Grom, Altana) i karty (lbd-0.9.98):** odtworzona sytuacja ze zrzutu, stwory ginęły po 1% drogi w 60. fali. Przyczyna: premie mnożyły się, a latarnie przyspieszały siebie nawzajem. Średni odcinek drogi przed → po naprawie (`tdAuras`), w nawiasie obrona mieszana: 60. fala 1–2 → 2–6% (5–17%), 80. fala 3–14 → 5–22% (15–43%), 100. fala 15–28 → 26–40% (38–49%).
- Nie działa: promień słabnący z odległością (różnica 1–3 punkty). Zdrowie późnych fal ×2 naprawia latarnie, ale obronie mieszanej zabiera w setnej fali 54–100 żyć, więc odrzucone.
- **Stwory się uczą (lbd-0.9.99):** średni odcinek drogi, gdy znają najmocniejszą wieżę, przed → po. Pięć latarni: 60. fala 2–6 → 3–13%, 80. fala 5–21 → 9–38%, 100. fala 23–39 → 30–50%. Obrona mieszana traci w setnej fali 19–75 żyć zamiast 0–17, jeśli gracz nic nie przebuduje. Bot bez drzewka, który się nie przebudowuje, dochodzi do setnej fali w 12 z 60 gier zamiast 20 z 60 (mało prób). Gdy testerzy uznają to za za trudne, zmniejszyć najpierw `UCZ.kr`.
- Fale 21–60 dalej są łatwe dla gracza z drzewkiem i kartami; nauka zmienia tam niewiele.
- Ograniczenie Dalekiej latarni do jednej: użytkowniczka uważa, że ograniczanie to nie jest dobre wyjście; pyta testerów. Skrócenie wyzwania do 50 fal: bez decyzji.
- Fale u konkurencji: Bloons TD 6 – 40 / 60 / 80 / 100 zależnie od trudności; Kingdom Rush – średnio ok. 15 na mapę (od 7 do 19 w sprawdzonych).

## Tempo
Późna fala 45–60 s, mapa ok. 11–16 min przy ×1. Wszystkie stwory wychodzą w 18–24 s, bossowie w środku fali, ostatnie stwory po 6 s przyspieszają. Następną falę można wezwać przed czasem (premia 10 + 2 za stwora, najwyżej 40), gdy poprzednia cała wyszła i nie ma w niej bossa. Prędkość ×1, ×2, ×4, ×6.

## Gwiazdki
1 za wygraną, 2 za najwyżej 5 straconych żyć, 3 za żadne; pierwsze pokonanie setnej fali na mapie daje jeszcze 3. Wygrana zostaje po 20. fali, dalej jest wyzwanie do setnej, potem gra bez końca (decyzja użytkowniczki).

## Jak mierzyć
- `node docs/narzedzia/lbd_symulacja.js '<json>'` (opis w pliku, gracz-automat w `lbd_automat.js`). Plany: `gk`, `g`, `k`, `mix`, `sup`, `roz`, ogień `o`, `os`, `ol`, `oj`, `og`, wszystkie żywioły z nim `now`; gracze 0 początkujący, 1 przeciętny, 2 dobry. Pole `mods` podmienia pola mapy albo przyjmuje `js`.
- Porównuj **przed i po w tym samym uruchomieniu**, co najmniej 20 losowań. 18 zestawów po 20 gier trwa ok. 3 min.
- Bot stawia wsparcie bez wybierania miejsca, więc zaniża obronę z altaną.
- `diff` mapy wpływa na skład fal i liczbę bossów: do gwiazdek trudności na karcie służy `cardDiff`. Pola `seed` nie zmieniać (zależą od niego fale i rysunek).

## Wnioski, do których nie trzeba wracać
- Trudność skupia się w 20. fali (bossowie).
- Monety na start prawie nie wpływają na wynik mapy z jedną drogą (170 i 220 tak samo).
- Zbyt słaba wieża gromu (15 obrażeń) psuje obronę mieszaną; zostało 16/24/35/50.
- Senne kręgi kosztują gracza ok. 3–7 żyć, kubraczek 2–6; kręgi 20% albo kubraczek 20% prawie nic nie zmieniały, stąd 25 / 15 / 5%.
- Kręgi po zewnętrznej stronie drogi i daleko od siebie psują balans bardziej niż liczby.

## Niesprawdzone
Fale 21–100 z drzewkiem Ulepszeń; trudność na prawdziwych graczach.
