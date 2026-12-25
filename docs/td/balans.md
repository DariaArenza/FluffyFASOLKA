# Little Bean Defense – balans

Stan na lbd-0.9.92. **Opis stanu, nie historia:** nowy pomiar wpisz w miejsce starego.

## Cel trudności
Przeciętny gracz zwykle wygrywa 20 fal mieszaną obroną, początkujący nie zawsze. Jedna obrona nie może być jedyną dobrą. Gra ma stawiać opór: gdy przeciętny gracz przechodzi mapę bez straty życia, jest nudno (uwaga: „ładna gra, ale nudna, szybko się nudzi”).

## Liczby map
| Mapa | `hpMul` | `hpq` | Monety | Droga (px) |
|---|---|---|---|---|
| Wietrzna łąka | 3,1 | 0,045 | 170 | 2938 |
| Ogród dmuchawców | 2,0 | 0,035 | 310 | góra 1657, dół 1811 |
| Burzowa przełęcz | 3,3 | 0,045 | 170 | 2394 |
| Wełniana Dolina | 2,6 | 0,045 | 170 | 2450 |

- Ogród ma mniej zdrowia stworów i więcej monet, bo trzeba obsadzić dwie drogi.
- Wspólne: `TD_MOC_OD` [0,4; 12] – pierwsze fale łagodniejsze, pełne zdrowie od 12. fali; `TD_FAR_HP` [0,08; 0,006] – wzrost po 20. fali; boss ×0,6 (`bossMul`).
- Odcinki: wiatr ×1,6, wodospad ×2, gęsta chmura ×0,6 (zasłania krąg, rozwianie 25 monet), senne kręgi −25%, kubraczek 15% (boss 5%).
- Zjawiska (`ZJ`, 35): pierwsze po 14 s fali, potem co 24 s, zapowiedź 2,5 s. Podmuch: stwory biegną ×1,6, w jednym miejscu ok. 3 s. Puch: unosi 1–3 najdalsze stwory o 70 dalej. Fala snu: 8 s, wieże na sennych kręgach jeszcze o 35% wolniej.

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

## Tempo
Późna fala 45–60 s, mapa ok. 11–16 min przy ×1. Wszystkie stwory wychodzą w 18–24 s, bossowie w środku fali, ostatnie stwory po 6 s przyspieszają. Następną falę można wezwać przed czasem (premia 10 + 2 za stwora, najwyżej 40), gdy poprzednia cała wyszła i nie ma w niej bossa. Prędkość ×1, ×2, ×4, ×6.

## Gwiazdki
1 za wygraną, 2 za najwyżej 5 straconych żyć, 3 za żadne; pierwsze pokonanie setnej fali na mapie daje jeszcze 3. Wygrana zostaje po 20. fali, dalej jest wyzwanie do setnej, potem gra bez końca (decyzja użytkowniczki).

## Jak mierzyć
- `node docs/narzedzia/lbd_symulacja.js '<json>'` (opis w pliku, gracz-automat w `lbd_automat.js`). Plany: `gk`, `g`, `k`, `mix`, `sup`; gracze 0 początkujący, 1 przeciętny, 2 dobry. Pole `mods` podmienia pola mapy albo przyjmuje `js`.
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
