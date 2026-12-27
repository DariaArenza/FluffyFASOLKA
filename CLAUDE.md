# Fasolka – mapa kodu (CLAUDE.md)

Pionowa platformówka HTML o białej myszce w kształcie fasolki. Biomy: Lawendowa wieża (BI=0), Wiśniowy ogród (BI=1) i Podwodna twierdza (BI=2, tower defense) i Grzybna nieskończoność (BI=3, skakanie bez końca jak Icy Tower) i Kraina kawy (BI=4, pionowa strzelanka w etapach) i Serowy Księżyc (BI=5, dawniej „Kosmiczna orbita”; w kodzie pliki `kosmos`, funkcje `km…`; lot w bok bez końca – jedno dotknięcie = podskok, przytrzymanie przy planecie = orbita i proca).
Ten plik czyta Claude na początku każdej sesji, więc jest krótki. Szczegółowa mapa plików jest w `docs/mapa/` – otwieraj tylko część, której dotyczy zadanie.

## Zasady pracy
- Odpowiadaj po polsku.
- Nie zmieniaj ustalonych rzeczy (wygląd, mechaniki, przezroczystości teł) bez pytania.
- **Przy pracy nad Little Bean Defense nigdy nie ruszaj Fasolki** (użytkowniczka, 26.12.2026): żadnych zmian poza `td/` i dokumentami LBD, także porządków, dzielenia plików i usuwania martwego kodu. Wyjątek to numer wersji (`sw.js`, `js/00_podstawy.js`) i pliki `td/` na liście `FILES`.
- Grafika: flat-lay, ostra, bez konturu na myszce, bogate mapy z wyraźną hierarchią. Dekoracje nie mogą zasłaniać ścieżki gracza.
- Grafika map w Little Bean Defense (`td/`): przed pracą przeczytaj `docs/zasady_grafiki_map.md` (widok 3/4, proporcje, kompozycja, szczegółowość, nakładanie, kolory) i sprawdź wynik listą na końcu tego pliku. Nowe ustalenia użytkowniczki o wyglądzie map wpisuj tam.
- **Ustalenia o Little Bean Defense** (grafika, animacje, ozdoby, stwory, wieże, balans, dźwięk, interfejs, mapy, świat) są w kartotekach, spis: `docs/td_podniebne_krolestwo.md`. Przed zmianą przeczytaj właściwą kartotekę, a przed nową mapą wszystkie. Każde nowe ustalenie wpisz od razu **w miejsce** starego (z powodem i tym, co odrzucono), nieaktualne usuń; bez dziennika na końcu.
- Po każdej zmianie podbij `VERSION` w `sw.js` (np. `fasolka-2.0.1`), żeby telefony pobrały nową wersję. Ten sam numer wpisz w `GAME_VERSION` w `js/00_podstawy.js` – pokazuje się małymi literami na dole menu.
- **Stare czaty** (zgoda użytkowniczki 25.12.2026; powód: zalew czatów „Waiting”): na początku nowego czatu sprawdź listę sesji (`list_sessions`, `mine: true`) i sama zarchiwizuj te o tym repozytorium, których praca jest skończona. Nie pytaj o zgodę, na końcu napisz jednym zdaniem, co zarchiwizowałaś.
  - Skończone = sprawdzone, a nie zgadnięte z tytułu: zmiany są w main, a pytanie, na które czat czekał, ma odpowiedź w kartotekach, w grze albo w późniejszym czacie.
  - Przed archiwizacją przenieś do kartotek ustalenia, których w nich brakuje, a do niescalonej gałęzi dopisz odnośnik.
  - Nie ruszaj czatów, które pracują, mają niescaloną potrzebną pracę albo pytanie bez odpowiedzi. W razie wątpliwości zostaw i zapytaj. Gałęzi nie usuwaj.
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
| Little Bean Defense (osobna gra, zakładka Beta) | `td/` | `docs/mapa/lbd.md`; ustalenia: spis w `docs/td_podniebne_krolestwo.md` |

## Najważniejsze wspólne zasady
- Tryby BI=2…5 są osobne: `update()`/`draw()` oddają sterowanie do `updateTD/GL/KW/KM` i `drawTD/GL/KW/KM`; nazwy funkcji z przedrostkiem (`td…`, `gl…`, `kw…`, `km…`) są globalne – nie powtarzaj istniejących.
- Pliki z literą (np. `12b`, `18c`) to dalsze części dużych plików i ładują się zaraz po pierwszej części. Pliki ponad ~1000 linii dziel tak samo, w miejscu między funkcjami.
- Okienka się nie przewijają – długie są książkami ze stronami (`55_ksiazki_strony.js`). Menu na telefonie: zakładki `.mtabs` na dole, karty bez przewijania.
- Nowe efekty z błyskami/pulsowaniem uzależniaj od `CALM` („Mniej ruchu”).
- Przy zmianie mechaniki zaktualizuj Zasady gry (`#rulesPlat`, `#rulesTD`, `#rulesGL`, `#rulesKW`, `#rulesKM` w `index.html`).
- Balans sprawdzaj symulacją w kodzie, bez zrzutów ekranu.
- Raport gry: gdy użytkowniczka wklei kod `FASOLKA-RAPORT:…`, zdekoduj base64 → JSON i na tej podstawie proponuj zmiany balansu (szczegóły w `docs/mapa/wspolne.md`).

## Zakładka „🧪 Beta testy” i RPG w archiwum
- Zakładka Beta (`.mpan.mT`, `data-t="T"`, style `.mode.beta`/`.btn.beta` na końcu `style_c.css`) – miejsce na nowe gry w budowie; teraz karta „Little Bean Defense” z przyciskiem do `td/index.html` (osobna gra w folderze `td/`, stan i spis kartotek w `docs/td_podniebne_krolestwo.md`, kartoteki w `docs/td/`). Nowy plik w `td/` dopisz też do `FILES` w `sw.js` i do `docs/mapa/lbd.md`, a po zmianie w `td/` podbij trzy miejsca: `lbd-…` w `td/js/00_baza.js` oraz `VERSION` w `sw.js` i `GAME_VERSION` w `js/00_podstawy.js`.
- RPG „Mysia Wyprawa” zostało spakowane do `Mysia_Wyprawa_RPG.zip` (6.12.2026) i usunięte z repo. Gdy użytkowniczka wrzuci ZIP – rozpakuj, przeczytaj `CZYTAJ.txt` i przywróć kartę w Beta oraz fragment CLAUDE.md z `CLAUDE_rpg_fragment.md`. Ostatnie ustalenia o grafice (Bruno, Recraft tylko na darmowym planie) są wyłącznie na gałęzi `claude/loving-feynman-g1zqep`, commity od `125048e` do `61382a2`.

## Portfolio gry – `portfolio/`
- **UKRYTE (decyzja użytkowniczki, 24.12.2026): strona portfolio ma być niepubliczna, dopóki użytkowniczka nie powie inaczej.** Folder `portfolio/` nie może trafić do main, bo Render wystawia w internecie całe repo. Podgląd tylko jako prywatny artefakt. Repozytorium na GitHubie zostaje publiczne, pliki portfolio mogą być w nim widoczne (użytkowniczka, 27.12.2026).
- Osobna strona www (szkic, 24.12.2026, pomysł użytkowniczki): cały folder `portfolio/` można wgrać na dowolny serwer; przycisk „Zagraj” prowadzi do `../td/index.html` – przy przeniesieniu wpisz pełny adres gry.
- Dwie zakładki: Little Bean Defense i Fasolka (adres `#fasolka`). Obrazki Fasolki (krainy, skórki, czapki, stwory) robi `node docs/narzedzia/portfolio_fasolka.js`; lista czapek do pokazania – `CZAPKI` w tym pliku. Cała strona w jednym pliku do podglądu: `python3 docs/narzedzia/portfolio_jeden_plik.py wynik.html`.
- Po zmianie rysunku stwora, wieży albo mapy w `td/` uruchom `node docs/narzedzia/portfolio_grafiki.js` – obrazki, nazwy i opisy odświeżą się same (`grafiki/`, `dane_gry.js`).
- Gdy postać przechodzi kilka podejść, zachowaj obrazki kolejnych wersji jako `grafiki/proces_…webp` i dopisz etapy w `portfolio/proces.js`.
- Strona nie jest w `sw.js` i nie wymaga podbijania wersji. Ma `noindex` i miejsca „[Tu wpisz…]” do uzupełnienia przez użytkowniczkę.
