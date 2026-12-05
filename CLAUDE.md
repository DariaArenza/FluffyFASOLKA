# Fasolka – mapa kodu (CLAUDE.md)

Pionowa platformówka HTML o białej myszce w kształcie fasolki. Biomy: Lawendowa wieża (BI=0), Wiśniowy ogród (BI=1) i Podwodna twierdza (BI=2, tower defense) i Grzybna nieskończoność (BI=3, skakanie bez końca jak Icy Tower) i Kraina kawy (BI=4, pionowa strzelanka w etapach) i Serowy Księżyc (BI=5, dawniej „Kosmiczna orbita”; w kodzie pliki `kosmos`, funkcje `km…`; lot w bok bez końca – jedno dotknięcie = podskok, przytrzymanie przy planecie = orbita i proca).
Ten plik czyta Claude na początku każdej sesji, więc jest krótki. Szczegółowa mapa plików jest w `docs/mapa/` – otwieraj tylko część, której dotyczy zadanie.

## Zasady pracy
- Odpowiadaj po polsku.
- Nie zmieniaj ustalonych rzeczy (wygląd, mechaniki, przezroczystości teł) bez pytania.
- Grafika: flat-lay, ostra, bez konturu na myszce, bogate mapy z wyraźną hierarchią. Dekoracje nie mogą zasłaniać ścieżki gracza.
- Po każdej zmianie podbij `VERSION` w `sw.js` (np. `fasolka-2.0.1`), żeby telefony pobrały nową wersję. Ten sam numer wpisz w `GAME_VERSION` w `js/00_podstawy.js` – pokazuje się małymi literami na dole menu.
- Nowy plik JS dopisz w trzech miejscach: `<script>` w `index.html` (we właściwej kolejności), lista `FILES` w `sw.js` i tabela w odpowiednim pliku `docs/mapa/`.

## Jak to działa
- Zwykłe skrypty (bez modułów) ładowane po kolei z `index.html`. Wszystkie zmienne i funkcje są globalne, więc **kolejność plików ma znaczenie**: kod uruchamiany od razu może używać tylko tego, co jest w plikach wcześniejszych. Funkcje wywoływane później (rysowanie, przyciski, klawisze) mogą być w dowolnym pliku.
- Gra startuje w `js/99_start.js`, a pętla `loop()` co klatkę wywołuje `update()` z `10_logika_gry.js` i `draw()` z `13_myszka_hud_draw.js`.
- Kod powstał z wersji zminifikowanej, dlatego zmienne wewnątrz funkcji mają krótkie nazwy (t, l, e, c). Nazwy funkcji i zmiennych globalnych są czytelne.

## Szczegółowa mapa kodu – `docs/mapa/`
Każdy plik ma tabelę „plik → co zawiera” i szybkie odnośniki (nazwy funkcji, stałe, pułapki). Przy zmianie kodu aktualizuj właściwy plik mapy.

| Obszar | Pliki kodu | Mapa |
|---|---|---|
| Platformówka (BI=0 Lawendowa wieża, BI=1 Wiśniowy ogród), menu, okienka-książki, sklep, czapki, skórki, borsuk, zadania dnia, raport, zapis, dźwięki, sterowanie, tła | `index.html`, `style*.css`, `js/00`–`23`, `28`, `29`, `41`–`44`, `46`, `51`, `52`, `55`, `58`, `99`, `img/`, `icons/`, `sw.js`, `render.yaml` | `docs/mapa/wspolne.md` |
| Podwodna twierdza (BI=2, tower defense) | `js/24`–`27` (z literami), `45`, `56` | `docs/mapa/podwodna.md` |
| Grzybna nieskończoność (BI=3) | `js/30`–`40`, `57` | `docs/mapa/grzyby.md` |
| Kraina kawy (BI=4) | `js/47`–`50`, `53`, `54` | `docs/mapa/kawa.md` |
| Serowy Księżyc (BI=5) | `js/59`–`66` | `docs/mapa/kosmos.md` |
| RPG „Mysia Wyprawa” (beta) | `rpg/`, projekt: `docs/rpg_mysz_projekt.txt` | `docs/mapa/rpg.md` |

## Najważniejsze wspólne zasady
- Tryby BI=2…5 są osobne: `update()`/`draw()` oddają sterowanie do `updateTD/GL/KW/KM` i `drawTD/GL/KW/KM`; nazwy funkcji z przedrostkiem (`td…`, `gl…`, `kw…`, `km…`) są globalne – nie powtarzaj istniejących.
- Pliki z literą (np. `12b`, `18c`) to dalsze części dużych plików i ładują się zaraz po pierwszej części. Pliki ponad ~1000 linii dziel tak samo, w miejscu między funkcjami.
- Okienka się nie przewijają – długie są książkami ze stronami (`55_ksiazki_strony.js`). Menu na telefonie: zakładki `.mtabs` na dole, karty bez przewijania.
- Nowe efekty z błyskami/pulsowaniem uzależniaj od `CALM` („Mniej ruchu”).
- Przy zmianie mechaniki zaktualizuj Zasady gry (`#rulesPlat`, `#rulesTD`, `#rulesGL`, `#rulesKW`, `#rulesKM` w `index.html`).
- Balans sprawdzaj symulacją w kodzie, bez zrzutów ekranu.
- Raport gry: gdy użytkowniczka wklei kod `FASOLKA-RAPORT:…`, zdekoduj base64 → JSON i na tej podstawie proponuj zmiany balansu (szczegóły w `docs/mapa/wspolne.md`).

## RPG „Mysia Wyprawa”
- Zakładka „🧪 Beta testy” (`.mpan.mT`, `data-t="T"`, w `.mcolR` pod Trybami; style `.mode.beta`/`.btn.beta` na końcu `style_b.css`) – nowe gry w budowie. Pierwsza: RPG „Mysia Wyprawa” (kolekcja mysich bohaterów, drużyna 5 postaci, walka turowa mieszana, mapa świata). Projekt w `docs/rpg_mysz_projekt.txt`; kolejność: świat i fabuła → bohaterowie → silnik walki. Przycisk karty „Poligon walki” otwiera `rpg/index.html` (start w Mysiej Osadzie: mapa, Sala Bohaterów, Kuźnia, Poligon – sekcja 34; symulacje: `node rpg/test/symulacja.js`, `node rpg/test/wyprawa.js`).
- RPG = folder `rpg/` (własna strona `rpg/index.html`, ten sam adres i zapis). Zasady bezpieczeństwa (sekcja 28 w `docs/rpg_mysz_projekt.txt`): Fasolka nie wczytuje plików z `rpg/`; RPG zapisuje tylko klucze `fasolka_rpg_…`; pliki RPG **nie** idą do `FILES` w `sw.js` w czasie bety; RPG nie zmienia plików Fasolki na swoje potrzeby; przed wysłaniem sprawdź, że Fasolka startuje bez błędów.
