# Biała mysz – analiza arkusza (5.12.2026, czat 3)

Plik: `biala_mysz_arkusz.html` (799 linii). Oryginał zostaje bez zmian do czasu decyzji.

## Jak zbudowany jest kod
- Strona = pasek narzędzi (Tailwind z CDN – potrzebuje internetu) + jeden SVG 1536×1024 + skrypt przybliżania/pobierania PNG/SVG (~170 linii).
- 13 grup `<g id="pose-…">`, ~175 ścieżek, same płaskie plamy (bez konturów) – dobrze.
- Bałagan:
  - Poza główna ma współrzędne bezwzględne (cały arkusz), pozostałe pozy `translate(...)` z różnymi punktami zerowymi → części nie da się wprost przenieść do gry.
  - Brak wspólnych nazw części (głowa, ucho, oko, tułów, łapka, stopa, ogon) – tylko `hero-head`, `hero-cloak` itd. w pozie 1.
  - Kolory wpisane w każdą ścieżkę osobno (te same ~10 kolorów), zamiast jednej palety.
  - Filtr `paper-texture` zdefiniowany, ale nieużywany. Literówki w komentarzach („EKWIPIUNKIEM”).

## Co nie gra w wyglądzie (od najważniejszego)
1. **Dwie różne myszy.** Poza 1 i portrety: duża głowa, długi pyszczek, wielkie uszy, postawa na dwóch łapach. Pozy 6–8: realistyczna mysz na czterech łapach, mała głowa, małe uszy. W grze trzeba wybrać jedną (walka z boku → raczej dwie łapy).
2. **Proporcje głowy się zmieniają.** Głowa ≈ 1/3,3 wysokości w pozie 1, ≈ 1/2,4 w profilu (3), ≈ 1/3 z przodu (2), a w pozach 6–8 dużo mniej.
3. **Wąsy raz są, raz nie.** Są w widoku z przodu (2) i 3/4 (4); brak w pozie 1, profilu, pozach 6–8 i portretach.
4. **Oko ma różne kształty.** Z przodu pionowe owale; z boku migdał pochylony ~19°.
5. **Poza 1 – nogi.** Bliższa stopa wskazuje w lewo/w dół (do tyłu), dalsza w prawo, choć mysz patrzy w prawo. Bliższa noga to rurka bez uda.
6. **Poza 1 – bliższa łapka.** Cienki biały „hak” nad pasem, słabo czytelny; nie wiadomo, czy trzyma sakwę.
7. **Widok 3/4 (4) jest mylący.** Opisany jako „od tyłu w prawo”, ale wąsy wystają w lewo, a różowe (bliższe) ucho jest po prawej – kierunek głowy nie do odczytania.
8. **Portrety (9–13).** Szyja ucięta poszarpanym „zygzakiem” futra; szare dalsze ucho wygląda jak czapka na czubku głowy.
9. **Pozy 7–8 – łapy jak kreski.** Cienkie różowe paski bez stawów, odklejone od tułowia.

## Plan porządkowania (po decyzjach)
1. Ustalić kanon: postawa, proporcje (np. głowa = 1/3 wysokości), wąsy tak/nie, kształt oka.
2. Nowy czysty plik `biala_mysz.svg`: jedna paleta (zmienne CSS), każda poza z punktem zerowym między stopami, części z tymi samymi nazwami (`ogon`, `noga-dalsza`, `tulow`, `cien-tulowia`, `lapka-dalsza`, `lapka-blizsza`, `ucho-dalsze`, `glowa`, `ucho-blizsze`, `oko`, `nos`, `wasy`, strój osobno).
3. Poprawić punkty 1–9 według decyzji; porównać obok starej wersji.
4. Dopiero potem eksport części do Path2D dla gry.

## Decyzje (5.12.2026)
- Poza główna i obroty na dwóch łapach; na czterech łapach tylko bieg po mapie.
- Głowa jak w pozie głównej, wszędzie ta sama (jeden kształt w generatorze).
- Bez wąsów. Oko: migdał; do mimiki oko okrągłe.
- Od razu czysty plik z poprawkami.

## Wersja 2 (zrobione)
- `biala_mysz_gen.py` – generator (źródło; zmiany tylko tu), `biala_mysz.html` – wynik (sam SVG, bez internetu), `biala_mysz_v2.png` – podgląd.
- Jedna paleta (klasy CSS), każda poza ma zero na ziemi pod środkiem, wspólne „jednostki bohatera”.
- Poprawione: 1 (głowa z pozy głównej także na czterech łapach), 2, 3, 4, 5 (obie stopy do przodu, noga z udem), 6 (łapka oparta o pas), 7 (3/4 z przodu: widać oba oczy i uszy), 8 (popiersie bez zygzaku, mniejsze dalsze ucho), 9 (łapy na czterech: proste plamki wystające spod brzuszka, jak na 1. arkuszu – decyzja 5.12).
- Nowy tułów z profilu (pod płaszczem też ten sam). Ekwipunek pozy głównej bez zmian.
- Do oceny: kształt tyłu, oczy z przodu, tułów z profilu.

## Podział pracy nad grafiką (ustalone 5.12.2026, na próbę)
- Wygląd rysuje użytkowniczka w programie wektorowym (np. Inkscape) i wrzuca plik SVG do `docs/rpg_koncepty/`.
- Claude: porządkuje plik (nazwy części, paleta, punkty zerowe), sprawdza spójność, dzieli na części do gry; drobne poprawki kształtów.
- Wskazówki do pliku: płaskie wypełnienia bez konturów i efektów, każda część osobno (warstwa/grupa z nazwą: glowa, ucho-blizsze, oko, tulow, ogon…), każda poza w osobnej grupie, zapis jako „Zwykły SVG”.
- Najpierw test: sama głowa → sprawdzamy, czy obieg działa.
