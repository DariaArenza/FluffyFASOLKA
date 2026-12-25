# Little Bean Defense – wędrowny kupiec

Stan 25.12.2026: w grze od lbd-0.9.112 (pliki 38, 38b, 38c, opis w `docs/mapa/lbd.md`). Projekt i szkic przyjęte przez użytkowniczkę (`docs/ref_podniebne/kupiec.webp`, na mapach `kupiec_mapy.webp`).

## Po co
Testerzy: od połowy gry nic się nie dzieje i nie ma na co wydać monet. Najwyższy poziom wszystkich wież wypada ok. 80.–90. fali, potem zostaje 15–27 tys. monet (`balans.md`). W falach 21–80 kupiec daje wybór „ulepszam wieżę czy kupuję”, w 80–100 sens nadwyżce. Wież nie ograniczamy.

## Zasady
- Jeż z kramem na obłoku. Przylatuje w przerwie po fali 23, 28, 33 i dalej co 5 (karty są po 25., 30., 35.), także po setnej. Fale 1–20 się nie zmieniają. Odlatuje, gdy zaczyna się fala.
- Fali, po której przylatuje, nie da się zakończyć wezwaniem następnej przed czasem, bo gracz by go nie zobaczył. Przy „Fale ruszają same” przerwa trwa wtedy 20 s zamiast 8.
- Stoi przy górnym brzegu, nie zasłania drogi ani kręgów (skala 0,7, miejsca `KUP_M`; **nowa mapa potrzebuje swojego miejsca**).
- Otwiera go dotknięcie kramu, przycisk „Kupiec” albo klawisz E. Za pierwszym razem okienko „Co robić”. Komunikat mówi „Dotknij kramu”, a gdy kram jest poza ekranem, „Dotknij „Kupiec” po lewej” (`kupWidac`).
- 3 losowe towary, **kupuje się jeden na wizytę** (inaczej nie ma wyboru).
- Oferta i trwające działania zapisują się z grą: wczytanie niczego nie losuje od nowa.
- Towar, który nic by nie dał, nie trafia do oferty (mgła bez nadchodzącej nauki, farba bez pasującej wieży, paczka bez wolnych kart).

| Towar | Co robi | Cena |
|---|---|---|
| Fałszywy drogowskaz | gracz wybiera żywioł następnej fali z dwóch; wszystkie stwory tej fali mają wtedy ten żywioł zamiast własnego | mała |
| Mgła zapomnienia | stwory zapominają znaną wieżę i przez 5 fal nie uczą się nowej | mała |
| Miękki koc | przez 5 fal pierwsze 3 stwory, które dojdą do bazy, nie zabierają żyć (oprócz bossa) | średnia |
| Bocian | przez 5 fal raz na falę odnosi stwora spod bazy (od 85% drogi) na początek (oprócz bossa) | średnia |
| Farba żywiołów | wybrana wieża przez 5 fal bije też drugim żywiołem; kolor farby losowy, przy łączeniu wież farba zostaje | średnia |
| Tajemnicza paczka | losowa karta do końca gry | duża |

- Prawie wszystko działa krótko, żeby gra nie robiła się łatwiejsza na stałe.
- **Ceny:** średnia = 50 × (numer ostatniej fali − 15), czyli 400 po 23., 1900 po 53., 3400 po 83. fali (ok. połowa zarobku z 5 fal); mała połowa tego, duża dwa razy tyle. Liczby: `KUP` i `KUP_T` w pliku 38.

## Wygląd
- Kram stoi na mapie razem z wieżami i stworami. Nad nim dymek z zaproszeniem, zapowiedź żywiołu fali schodzi wtedy pod kram.
- Okienko: trzy karty obok siebie (rysunek, nazwa, krótki opis, cena), każdy towar ma swój kolor. Opis mówi, co da **teraz** (np. nazwa zapominanej wieży, na kogo mocna jest farba).
- Działające towary to znaczki z liczbą fal; pomalowana wieża ma plamkę farby i wiersz „Farba…” na karcie.
- „Mniej ruchu”: kupiec nie lata i się nie kołysze, od razu stoi na miejscu.

## Balans
Cel: kupiec podnosi odsetek gier, które dochodzą do setnej fali, najwyżej o ok. 10 punktów. Gdy więcej, najpierw podnieść ceny.

Pomiar 25.12.2026 (40 gier na komórkę, przeciętny gracz, z łączeniem, bez drzewka i przebudowy). Odsetek gier, które dochodzą do setnej fali: bez kupca → kupuje przed ulepszaniem wież / z reszty monet. `gk` wszędzie 0%.

| Obrona | Wietrzna łąka | Ogród | Wełniana Dolina | Burzowa |
|---|---|---|---|---|
| `nm` | 5 → 0 / 0 | 13 → 10 / 20 | 10 → 15 / 13 | 3 → 8 / 13 |
| `mix` | 15 → 10 / 10 | 38 → 30 / 33 | 33 → 25 / 38 | 28 → 18 / 28 |
| `sup` | 15 → 13 / 10 | 15 → 23 / 23 | 13 → 10 / 13 | 18 → 10 / 20 |

- Największy wzrost 10 punktów, więc ceny zostają (zgoda użytkowniczki). Przy 40 grach kilka punktów to przypadek.
- Kupowanie zamiast ulepszania częściej szkodzi niż pomaga: wybór ma sens. Bot kupuje bez namysłu, dobry gracz skorzysta więcej; o tym powiedzą testerzy.
- Fale 1–20: wyniki przed i po identyczne.

Nie proponować: dodatkowych obłoków za ◆ (odrzucone, `wieze.md`).
