# Little Bean Defense – Podniebne Królestwo (pierwsza lokacja)

Ustalone 6.12.2026. Zastępuje porzucone Miasto Syren (podwodny styl nie wychodził; stary kod `td/` usunięty – jest w historii gita, commit przed „usunięcie wersji podwodnej”).

## Zasada pracy (najważniejsze)
- **Silnik map kopiujemy z Podwodnej twierdzy Fasolki** (`js/24*`–`27*`, opis w `docs/mapa/podwodna.md`) – tam mapa to dane (droga, kręgi pod wieże, paleta, ozdoby, rekwizyty, widok w tle, obraz tła) na sprawdzonym rysowaniu. **Plików Fasolki nie zmieniamy** – kopiujemy potrzebne funkcje do nowego folderu `td/` i przerabiamy na nowy motyw.
- Nowa gra: osobny folder `td/` (własne `index.html`, JS, CSS, zapis) – zasady z `docs/projekt_nowy_td.md`.
- Najpierw działająca mapa na skopiowanym silniku (droga, kręgi, wieże z Fasolki tymczasowo), dopiero potem nowy wygląd krok po kroku – każdy krok do oceny, bez dokładania niezamówionych rzeczy.

## Referencja (obraz od użytkowniczki, 6.12.2026)
Obraz trzeba wrzucić ponownie w nowym czacie i zapisać jako `docs/ref_podniebne/mapa_wzor.webp` (w tej sesji nie dało się go zapisać).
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

## Kroki
1. Skopiować do `td/` minimum silnika TD z Fasolki (mapa, trasa, kręgi, wieże, fale, rysowanie wysp/podestów/ścieżki) – gra startuje i da się zagrać falę.
2. Pierwsza mapa: nowa droga wg referencji (wejście lewy środek, wyjście prawy dół, droga wężem na 2–3 poziomach), kręgi przy drodze + 4–5 wysepek „+”.
3. Wygląd nieba: paleta, wyspy trawa/lawenda, chmury w tle, morze chmur u dołu.
4. Ozdoby w kompozycjach (nie losowo): portale, łuk z kryształem, drzewa, kwiaty, wiatraczki, wodospady.
5. Dopiero potem: własne wieże lokacji (5), zwrotnice, kampania.
