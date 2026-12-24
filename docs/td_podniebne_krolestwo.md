# Little Bean Defense – Podniebne Królestwo (pierwsza lokacja)

Ustalone 6.12.2026. Zastępuje porzucone Miasto Syren (podwodny styl nie wychodził; stary kod `td/` usunięty – jest w historii gita, commit przed „usunięcie wersji podwodnej”).

## Zasada pracy (najważniejsze)
- **Silnik map kopiujemy z Podwodnej twierdzy Fasolki** (`js/24*`–`27*`, opis w `docs/mapa/podwodna.md`) – tam mapa to dane (droga, kręgi pod wieże, paleta, ozdoby, rekwizyty, widok w tle, obraz tła) na sprawdzonym rysowaniu. **Plików Fasolki nie zmieniamy** – kopiujemy potrzebne funkcje do nowego folderu `td/` i przerabiamy na nowy motyw.
- Nowa gra: osobny folder `td/` (własne `index.html`, JS, CSS, zapis) – zasady z `docs/projekt_nowy_td.md`.
- **Miniaturka mapy na karcie wyboru – zawsze ładny fragment obrazu tła tej mapy** (np. wyspa z altaną, drzewem, wodospadem; nie samo niebo) – pole `thumb` mapy (decyzja użytkowniczki 6.12.2026, dotyczy każdej nowej mapy).
- Najpierw działająca mapa na skopiowanym silniku (droga, kręgi, wieże z Fasolki tymczasowo), dopiero potem nowy wygląd krok po kroku – każdy krok do oceny, bez dokładania niezamówionych rzeczy.

## Referencja (obraz od użytkowniczki, 6.12.2026)
Plansza poziomu (mapa + mechanika + wieże + wrogowie + assety): `docs/ref_podniebne/plansza_poziomu.webp`. Sama mapa bez opisów: `docs/ref_podniebne/mapa_wzor.webp`. Przykładowe opisy przeszkód, wrogów i wież (tekst użytkowniczki): `docs/ref_podniebne/mechaniki_przyklady.txt` – **inspiracja, nie trzeba wykorzystać w 100%; teraz skupiamy się na grafice**.
Opis referencji:
- Pływające wyspy na niebie: zielona trawa na wierzchu, spód z fioletowo-lawendowej skały (stożki w dół), zwisające pnącza.
- Tło: jasnoniebieskie niebo, białe puchate chmury, u dołu morze chmur; daleko małe wysepki.
- Droga: kremowe płyty, szeroka, z łagodnymi zakrętami pod kątem prostym; na niej białe strzałki „>>>” (kierunek).
- Wejście i wyjście: kamienne łuki-portale z niebieską falującą taflą (lewy brzeg i prawy dół).
- U góry pośrodku: duży łuk z błękitnym kryształem (baza/serce), po bokach fioletowe chorągwie.
- Pola pod wieże: okrągłe fioletowo-kremowe płytki z rombem przy drodze; osobne małe wysepki z kręgiem i znakiem „+” (miejsce do budowy).
- Wodospady spadające z wysp (jasnoniebieskie z bąbelkami) między poziomami drogi.
- Ozdoby: różowe drzewa (sakura), fioletowe łubiny/lawenda, białe stokrotki, żółte wiatraczki, żółte chorągiewki, ruiny łuków, altana z kopułą, kryształy, balon na ogrzane powietrze.
- Kolorystyka: pastel – niebieski, zieleń trawy, lawenda, kremowy, akcenty żółte i różowe. Bez turkusu w ciemnych odcieniach, bez ciemnych teł.

## Z planszy poziomu (propozycje użytkowniczki, do wdrażania krok po kroku)
- **Cel:** obrona kryształowej bazy przed falami wrogów. Wejście: portal po lewej („punkt wejścia”), baza: portal z kryształem po prawej na dole.
- **Mechanika:** prądy powietrzne (przyspieszają wrogów w danym kierunku – jak pasy prądu w Twierdzy), wznoszące prądy (przenoszą wrogów na wyższy poziom), ruchome platformy (okresowo znikają i wracają – zmiana trasy), burza chmur (chwilowo mniejszy zasięg wież i widoczność).
- **Przeszkody i interakcje:** gęste chmury (mniejsza widoczność), kryształowy węzeł (wzmacnia wieże w zasięgu), punkt kontroli (opcjonalnie – chwilowe zatrzymanie fali).
- **Wieże (4):** kryształowa – obrażenia w jeden cel; wiatru – odrzucanie wrogów; gromu – obrażenia obszarowe; wsparcia (altana) – wzmocnienie wież w zasięgu.
- **Zasoby / UI:** waluta (monety za wrogów), energia (ulepszanie wież), życia (uderzenia w bazę), prądy (aktywne efekty poziomu).
- **Wrogowie (4):** latawiec (szybki, liczny), chmurak (wytrzymały), kryształowy ptak (odporny), duch chmur (elitarny, dużo HP).
- **Assety:** wyspa z trawą, mała wysepka, krąg pod wieżę z rombem, łuk ruin, kolumna, altana z kopułą, portal z kryształem, fioletowe chorągwie, żółty wiatraczek, różowe drzewo, krzak ze stokrotkami, kwiaty, chmura, balon, kryształy na wysepce.

## Stan teraz (lbd-0.9.90, 24.12.2026)
| Mapa | Otwiera się | Czym się wyróżnia | Dane |
|---|---|---|---|
| 1 „Wietrzna łąka” | od razu | zawijasy, wodospad, wiatr; boss Burzowy wieloryb | `28v` (fale, monety i życia z `24b`) |
| 2 „Ogród dmuchawców” | po wygraniu mapy 1 | zwrotnica i dwie drogi; boss Królowa dmuchawców | `24d` |
| 3 „Burzowa przełęcz” | po wygraniu mapy 2 | zmienny wiatr na płytach, pioruny; boss Burzowy wieloryb | `32` |
| dodatek „Wełniana Dolina” (Kraina Snu) | po wygraniu mapy 2 | senne kafelki, dywanik z kubraczkami; boss Kot Kłębuś | `24f` |

- Każda mapa: 20 fal (wygrana), potem wyzwanie do setnej fali z Nocnym Smokiem, potem gra bez końca; 5 wież z 4. poziomem w dwóch wersjach i poziomami 5–7 po 20. fali, łączenie wież, drzewko 24 stałych Ulepszeń za gwiazdki, karty nagród co 3 fale (jedna z trzech, działa do końca gry), wzywanie fali przed czasem, celowany „Obłok” myszki ładowany za pokonane stwory, przyspieszenie do ×6, energia ◆, gwiazdki, album stworów, muzyka i dźwięki.
- Stara mapa 1 „Podniebne wyspy” jest ukryta pod `td/index.html?stara1` – nie kasować (decyzja użytkowniczki).
- Mapa plików `td/`: `docs/mapa/lbd.md`. Zasady wyglądu map: `docs/zasady_grafiki_map.md`.
- Testy: balans – `docs/narzedzia/lbd_symulacja.js`, układ ozdób – `docs/narzedzia/lbd_kompozycja.js`.

## Jak dodać następną mapę
1. Trasa i podgląd do oceny → ozdoby scenami → ruch → nowe działanie na drodze → fale i muzyka → Zasady gry → balans symulacją → karta.
2. Dane w osobnym pliku (wzór: `24f_niebo_mapa3.js`), na końcu `TD_LEVELS.push(…)` i `tdUnlFix()` – bez tego stary zapis nie otworzy mapy.
3. Karta: `sub` („Trudność · co nowego, 20 fal”), `thumb` (wycinek mapy), `cardDiff` (gwiazdki trudności tylko na karcie; `diff` wpływa też na fale i liczbę bossów).
4. Mapa w budowie nie może być widoczna na ekranie wyboru w main.

## Do decyzji i na później
- Klimat map po uwagach testerów do lbd-0.9.90: propozycja na końcu `docs/td/dziennik_2_mapa2_interfejs.md`, czeka na decyzję. Podniebna przystań wstrzymana do końca poprawek od testerów.
- Senne kręgi 25%, kubraczek 15% (boss 5%) – propozycja, żeby tak zostawić, czeka na decyzję użytkowniczki.
- Podział na krainy, kolejność map i historia: `docs/td/swiat_i_historia.md` (zatwierdzone; ekran Krainy Wiatru jest w grze od lbd-0.9.71).
- Własny gość przelotów na każdej mapie: 1 – jaskółki i płatki, 2 – chmara nasionek i ptaszek, 3 – kłębki z komina.

## Dziennik prac (szczegóły decyzji)
| Plik | Co zawiera |
|---|---|
| `docs/td/swiat_i_historia.md` | krainy, lista map, historia |
| `docs/td/mapa3_welniana_dolina.md` | mapa 3, kroki 1–7, balans, przeloty |
| `docs/td/dziennik_2_mapa2_interfejs.md` | mapa 2 ze zwrotnicą, widok 3/4, nowa mapa 1, dźwięk, interfejs, łączenie wież, zasięgi |
| `docs/td/dziennik_1_mapa1_wieze.md` | silnik, pierwsza mapa 1, wieże, stwory, energia, telefon w pionie |

Nowe ustalenia dopisuj do pliku danej mapy, a tu zmieniaj tylko stan i listę decyzji.
