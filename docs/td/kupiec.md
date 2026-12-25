# Little Bean Defense – wędrowny kupiec

Stan 25.12.2026: **projekt przyjęty przez użytkowniczkę, w grze jeszcze go nie ma.** Szkic postaci też przyjęty (`docs/ref_podniebne/kupiec.webp`, na mapach `kupiec_mapy.webp`, rysunek: `docs/narzedzia/lbd_szkic_kupca.js`). Miejsca na mapach: `MIEJSCA` w tym pliku, skala 0,7. Następny krok: kod.

## Po co
Testerzy: od połowy gry nic się nie dzieje i nie ma na co wydać monet. Pomiar (6 gier na obronę, dwie mapy): najwyższy poziom wszystkich wież wypada ok. 80.–90. fali, potem zostaje 15–27 tys. monet. W falach 21–80 kupiec ma dawać wybór „ulepszam wieżę czy kupuję”, w 80–100 sens nadwyżce. Wież nie ograniczamy.

## Zasady
- Jeż z kramem na obłoku. Przylatuje w przerwie po fali 23, 28, 33 i dalej co 5 (karty są po 25., 30., 35.), więc fale 1–20 się nie zmieniają. Odlatuje, gdy zaczyna się fala.
- Staje przy górnym brzegu, nie zasłania drogi ani kręgów. Kram otwiera dotknięcie. Pierwszy raz okienko „Co robić”.
- 3 losowe towary, **kupuje się jeden na wizytę** (inaczej nie ma wyboru).
- Oferta zapisuje się z grą: wczytanie jej nie zmienia (jak karty). Trwające działania też zapisać (`TD_GRA_POLA`).

| Towar | Co robi | Cena |
|---|---|---|
| Fałszywy drogowskaz | gracz wybiera żywioł następnej fali z dwóch | mała |
| Mgła zapomnienia | stwory zapominają znaną wieżę i przez 5 fal nie uczą się nowej (36) | mała |
| Miękki koc | przez 5 fal pierwsze 3 stwory, które dojdą do bazy, nie zabierają żyć (oprócz bossa) | średnia |
| Bocian | przez 5 fal raz na falę odnosi najdalszego stwora na początek drogi (oprócz bossa) | średnia |
| Farba żywiołów | wybrana wieża przez 5 fal bije też drugim żywiołem | średnia |
| Tajemnicza paczka | losowa karta do końca gry | duża |

- Prawie wszystko działa krótko, żeby gra nie robiła się łatwiejsza na stałe.
- **Ceny (propozycja, do sprawdzenia pomiarem):** średnia = 50 × (numer ostatniej fali − 15), czyli 400 po 23., 1900 po 53., 3400 po 83. fali (ok. połowa zarobku z 5 fal); mała połowa tego, duża dwa razy tyle.

## Balans
Kupiec może podnieść odsetek gier, które dochodzą do setnej fali, najwyżej o ok. 10 punktów (dziś przeciętny bot 17–67%, mała próba). Gdy więcej, najpierw podnieść ceny. Zmierzyć na 40 grach i pokazać liczby użytkowniczce przed scaleniem.

## Kolejność
1. Szkic: zrobione. 2. Okienko i towary, rysunek w grze, Poradnik, dźwięk, „Mniej ruchu”, zapis. 3. Pomiar. 4. Zgoda na liczby, wersja, main.

Nie proponować: dodatkowych obłoków za ◆ (odrzucone, `wieze.md`).
