# Little Bean Defense – Podniebne Królestwo (pierwsza lokacja)

Ustalone 6.12.2026. Zastępuje porzucone Miasto Syren (podwodny styl nie wychodził; stary kod `td/` usunięty – jest w historii gita, commit przed „usunięcie wersji podwodnej”).

## Zasada pracy (najważniejsze)
- **Silnik map kopiujemy z Podwodnej twierdzy Fasolki** (`js/24*`–`27*`, opis w `docs/mapa/podwodna.md`) – tam mapa to dane (droga, kręgi pod wieże, paleta, ozdoby, rekwizyty, widok w tle, obraz tła) na sprawdzonym rysowaniu. **Plików Fasolki nie zmieniamy** – kopiujemy potrzebne funkcje do nowego folderu `td/` i przerabiamy na nowy motyw.
- Nowa gra: osobny folder `td/` (własne `index.html`, JS, CSS, zapis) – zasady z `docs/projekt_nowy_td.md`.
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

## Kroki
1. ✅ (6.12.2026) Skopiować do `td/` silnik TD z Fasolki – gra startuje i da się zagrać falę. Na razie wszystko jak w Podwodnej twierdzy: pion 360×640, 6 map, podwodny wygląd i tła (`td/img/` – kopie, do wymiany w kroku 3).

### Pliki `td/` (stan po kroku 1)
| Plik | Co zawiera |
|---|---|
| `td/index.html` | płótno, okienko podpowiedzi `#tip`, skrypty po kolei |
| `td/js/00_baza.js` | płótno i skalowanie (resize jak w Fasolce), CALM (`lbd_calm`), zastępniki rzeczy z Fasolki: menu, nagrody, czapki (`hatShape`), ser (`drawCheese`), paleta `C` (5 kolorów), tymczasowa myszka-fasolka `drawMouse`/`sqNew`, wyłączony borsuk (`tdVend*`) i okienko stworów (`tdInfoPaused`); dźwięk wyłączony (`AC = null`) |
| `td/js/01_pomocnicze.js` | funkcje skopiowane z Fasolki bez zmian: rng, rr, circ, ell, rope, stoneL, shard, shipHull, shipLantern, barrelShape, mouseSkull, pirateFlag, glMixAny, glHex |
| `td/js/02_karty.js` | kopia `js/52_karty_etapow.js` – karty ekranu wyboru mapy |
| `td/js/24…27*.js` | kopia silnika Podwodnej twierdzy (opis plików: `docs/mapa/podwodna.md`). Zmiany względem Fasolki: zapis w `lbd_td`, `lbd_td_tip`, `lbd_td_pow` (nigdy `fasolka_…`), karty map bez czapek |
| `td/js/99_start.js` | pętla, dotyk → `tdTap`, klawisze → `tdKey` |
Nie skopiowane: `js/45` (okienko stworów), `js/56` (borsuk-nurek), dźwięki `js/07`.
2. ✅ (6.12.2026) **Ekran poziomy** (640×360, jak w `docs/projekt_nowy_td.md`) – przestawić silnik z pionu 360×640 na poziom; **mapa nieco większa niż ekran w obie strony** („nie aż tak duża jak wcześniej, ale w kwadracie” – mniejsza niż dawne 3 ekrany szerokości), przesuwana palcem w poziomie i w pionie (prośba użytkowniczki 6.12.2026). **Wymiar mapy: 960×540** (1,5 ekranu w obie strony, proporcja jak ekran) – wybrane 6.12.2026. Pierwsza mapa: nowa droga wg referencji (wejście lewy środek, wyjście prawy dół, droga wężem na 2–3 poziomach), kręgi przy drodze + 4–5 wysepek „+”.

### Co zmienił krok 2
- Ekran: przestrzeń logiczna 640×360 (`W`, `H0` w `td/js/00_baza.js`), nadmiar okna poszerza widok (VW, VH). Na pionowo trzymanym telefonie gra jest w poziomie, tylko mniejsza.
- Mapa w skali 1:1. Wymiar z pól `w`/`h` mapy w `TD_LEVELS` (domyślnie 360×640 – stare mapy z Fasolki nadal działają, wąskie, przesuwane w pionie); `TD_W`/`TD_H` (`24`) to teraz zmienne ustawiane w `tdStart`.
- Kamera `TDcam` i funkcje `tdCamClamp`, `tdCamTo`, `tdCamDrag`, `tdView` (widoczny wycinek mapy) w `26_podwodna_wyglad.js`; `tdTf()` zwraca przesunięcie kamery (sc = 1). Zapas nad/pod mapą na paski HUD: `TD_CAM_T` = 34, `TD_CAM_B` = 50. Start mapy – widok przy bramie wejścia.
- Warstwa stała (`tdStatic` w `26a`) rysowana raz dla całej mapy z zapasem `TD_ST_M` = 120 i kopiowana z przesunięciem kamery.
- Dotyk (`td/js/99_start.js`): stuknięcie = `tdTap` przy puszczeniu palca, przeciągnięcie ponad 8 px = przesuwanie mapy; przyciski HUD i otwarte menu działają od razu przy dotknięciu. Kółko myszy też przesuwa mapę.
- Menu przy kręgu (`tdArc` w `27`) mieści się w widocznym wycinku, nie w całej mapie.
- Wybór mapy w poziomie: karty w dwóch kolumnach (`stLayout` w `02_karty.js`, pole `pos(i)`); nagłówek „Podniebne Królestwo”.
- Mapa 1 „Podniebne wyspy” (`id: "niebo1"`, zastąpiła Rafę na miejscu 0; wygląd wciąż podwodny – paleta 0): wejście po lewej (26, 270) → schody w górę → górny poziom y = 130 w prawo → w dół → środkowy y = 270 w lewo → w dół → dolny y = 410 w prawo do bazy (870, 410), myszka (928, 410). 13 kręgów na wysepkach między poziomami (5 + 4 + 3 pod dolnym + 1 przy wejściu). Pas nad górnym poziomem (y < 100) zostawiony na ozdoby z kroku 4 (łuk z kryształem, balon). Trasa ok. 2250 px (Rafa ok. 1540) – balans fal do sprawdzenia symulacją przy kroku 5.

3. Wygląd nieba i ciekawsza droga – w trzech częściach (ustalone 6.12.2026: 2 zawijasy, w każdym krąg pod wieżę, mostek tam, gdzie droga przecina się sama ze sobą):
   - **A.** ✅ (6.12.2026) niebo, chmury, morze chmur, wyspy (trawa + lawendowa skała + bryły pod spodem), droga z kremowych płyt z zaokrąglonymi rogami i dwoma zawijasami, mostki, kręgi. Bez ozdób.
     Poprawki po ocenie (6.12.2026): ostre kolce → zaokrąglone skalne bryły w 3 odcieniach; zawijas to teraz krąg + dwa ukosy krzyżujące się pod kątem prostym („X” 40 px nad drogą – krótki, czytelny mostek z kamiennym brzegiem); bogatsza faktura (plamy trawy, kępki, drobinki, nierówny brzeg trawy, źdźbła, kamyczki w skale, płyty w kilku odcieniach z ukruszeniami); tło – obraz od użytkowniczki `td/img/tlo_niebo.webp` (1774×887, z paralaksą) + kilka płynących chmurek. Środkowy poziom drogi przesunięty na y = 290.
     Druga poprawka (6.12.2026, „wyspy zbyt powtarzalne”): 9 osobnych wysp różnej wielkości z garbami z przodu/z tyłu (dodatkowe elipsy), różna ściana `face` i bryły `cone`, dwa odcienie trawy (`pal: 1` – cieplejsza, kolory `grass2…` w SKY); wysepki pod kręgi różnej wielkości, część z garbem; droga nad przerwami między wyspami idzie po kamiennym przęśle (`gap` w `skyRoad`, 28c).
   - **B.** ✅ (6.12.2026) wodospad (odcinek „b”, wrogowie zjeżdżają szybko), wiatr „>>>” na drodze („+”, szybciej), gęsta chmura („-”, wolniej), portal wejścia, łuk z kryształem (baza).
     Zrobione (`td/js/28d_niebo_obiekty.js`): wodospad 36 px z jasnymi brzegami, falistą pianą i spływającymi bąbelkami (wzór od użytkowniczki), rozprysk na dolnej drodze; pas wiatru – jasnoniebieskie płyty, strzałki „>>>” jadące z wiatrem i podmuchy z zawijasem; gęsta chmura – kłęby za drogą i przed nią + półprzezroczysty welon nad stworami (`tdSkyFront`); portal wejścia – kremowy łuk z granatową taflą i falami „≈”; baza – kremowy łuk z kępą 3 kryształów (szarzeją i pękają przy małej liczbie żyć) i dwie fioletowe chorągwie. Ruch wody/wiatru/chmury stoi przy CALM.
     Na prośbę użytkowniczki przy okazji: **zygzaki** na drodze (przeskok o szerokość płyty: górny poziom przy x = 700 → y = 128, dolny przy x = 680 → y = 440; baza przesunięta na (896, 440)); **mostki** nad przerwami między wyspami (kremowy pomost z łukiem i słupkami – `skyBridge`, `skyBridgePosts` w 28c, zamiast fioletowej belki); **skała** wysp z płaskimi ściankami (jasna lewa, ciemna prawa, pęknięcia, spękania ściany – `skyLobePts`/`skyLobeFill` w 28b) i lekko przygaszony lawendowy kolor.
     Poprawki po ocenie (6.12.2026): skała „bardziej na płasko, kamienista” – bryły o połowę płytsze z płaskim spodem, ściana wysp 1,45× grubsza z szerokimi ukośnymi ściankami (jasna/ciemna) i szczelinami; skała – po drugiej ocenie (obrazki-wzory: kosmiczna wyspa i podwodne skały) **jedna wspólna miękka bryła pod całą wyspą** (`G.prof` – wierzchołki „sopli”, `skyMassPath`/`skyRockMass` w 28b): zaokrąglone sople połączone płytkimi wcięciami, jaśniejsza bryła z ciemnym brzegiem od dołu i z prawej, blask przy lewym brzegu, kratery; bez ostrych ścianek i pasków na ścianie; trzecia ocena („wygląda jak z wody”): skała **przerysowana ze skał na obrazie tła** `td/img/tlo_niebo.webp` – jedna bryła od trawy w dół **bez pasków** (użytkowniczka: „skała nie jest w paski”) – jednolity kolor, ciemny brzeg od dołu i z prawej, pojedyncze rysy przy co drugim czubku (`skyRockPath`); wg obrazków użytkowniczki (mapa Podwodnej twierdzy i platformówka z lawendą) **wtopione płaskie kamienie** – poziome zaokrąglone płytki w rzędach z przesunięciem (ciemniejsze, co któraś jaśniejsza), czubki tępe (stępione rogi, płytsze wcięcia); dół zwęża się kanciasto do czubków z krótkim płaskim spodem; czubki co ok. 62 px; kolor chłodniejszy, szaroniebieska lawenda (`skyRockPts`/`skyRockMass` w 28b, paleta `rock…` w 28); **ostatecznie (prośba użytkowniczki): styl skał skopiowany z Lawendowej wieży Fasolki** – `drawIsle` (js/12) i `prepPlat` (js/05): zębaty spód `G.bot` (wierzchołki co ~13 px na przemian głębokie i płytkie, najgłębiej pod środkiem), jasna lewa ścianka ok. 30% szerokości, ciemne szczeliny-płytki `G.cracks`; kolory `SKY.rock…` = `C.rock/rockL/rockD` Fasolki (`skyRockMass` w 28b; wcześniejsze wersje skały nieaktualne); wodospad rysowany **na wierzchu** drogi (przykrywa końce płyt); **myszka-fasolka pierwotna z Fasolki** (`drawMouse` w `td/js/00_baza.js` – kopia z js/13 + BODY z js/06, klasyczna biała skórka `MSKIN`; kształtu nie zmieniamy, bo skórki będą wspólne z Fasolką).
   - **C.** ozdoby w kompozycjach – najpierw osobny plan do akceptacji.
     **Kolory trawy i skały z referencji** (6.12.2026, prośba użytkowniczki): trawa żółtawo-oliwkowa (`#B6D277`), skała jasna niebieskawa lawenda (`#868CCC`, jasna `#9AA0DA`, ciemna `#7378BA`) – paleta `SKY` w 28; kształt skały bez zmian (styl Lawendowej wieży).
     **Plan kompozycji (6.12.2026, zaakceptowany w całości, także nowe wysepki D, E, J)** – wg `docs/ref_podniebne/mapa_wzor.webp`, miejsca oznaczone literami na `docs/ref_podniebne/plan_ozdob_3C.png`. Każda scena ręcznie (dane `sky.deco` w mapie), rama z boków + coś z przodu + wypełnione tło (kępy krzaków); losowość tylko drobna (odcień, wychylenie). Ozdoby tylko za drogą lub poniżej jej krawędzi, kręgi wolne.
     - A – brama wejścia: za łukiem ciemnozielone krzaki, z lewej kępa fioletowych łubinów, z prawej przed bramą stokrotki.
     - B – wyspa z zawijasem 1: duża różowa sakura po lewej od zawijasu, żółty wiatraczek na lewym brzegu, łubiny przy krawędzi; środek pętli wolny (krąg).
     - C – górna środkowa wyspa: ruiny dwóch kremowych łuków z kolumną za drogą, krzaki za nimi, stokrotki u stóp.
     - D – pas nieba u góry pośrodku/prawo (y < 100): mała wysepka ozdobna z altaną z kopułą i żółtą flagą (bez drogi).
     - E – lewy górny róg nieba: balon w paski lawenda/krem (wolno się kołysze, stoi przy CALM).
     - F – wyspa z wiatrem: 2 żółte wiatraczki + żółte chorągiewki za drogą – pasują do pasa wiatru; kępy trawy pod drogą.
     - G – dolna lewa wyspa (zakręt schodów): kępa łubinów i krzak przy pionowej drodze.
     - H – wyspa z zawijasem 2: mała sakura z lewej strony pętli, stokrotki pod drogą.
     - I – baza: krzaki za łukiem, po bokach małe kryształki, z prawej łubiny, z przodu stokrotki.
     - J – lewy dolny róg (pusty): wysepka ozdobna z ruinami łuków i krzakiem (jak w referencji), obok malutka wysepka z żółtą flagą.
     **Ozdoby – wersja 2 (6.12.2026, „bardziej dopracowane, skomplikowane”):** wszystkie 11 przerysowane z większą liczbą warstw (pomocnicze `skyDecIn`, `skyDecBlob` – kępa kul z cieniem i jasnymi czapami, `skyDecLeaf`, `skyDecFlower`, `skyDecGrass`): krzak z listkami na brzegu i kwiatkami (wariant 1/3), sakura z pniem z korzeniami, korą, gałęziami, kwiatkami i płatkami, łubiny z dwutonowymi kwiatkami i pąkiem (wariant 2 – różowe), stokrotki z rozetką i pąkami, wiatraczek z kropkami i tyczką w paski, flaga z kulą, fałdą i lamówką, ruiny z bębnów kolumn, klińców, ściany, mchu, bluszczu i gruzu, altana ze schodkami, fryzem, żebrowaną kopułą i latarenką, kryształy z 3 ściankami na kamieniach z iskierkami, balon z 8 klinami, falbanką, plecionym koszem i workami. Czeka na ocenę.
     **Proporcje ozdób (6.12.2026):** skala bazowa `SKY_DECO_K` w 28e (s = 1 w `sky.deco` = wielkość jak na referencji względem drogi; zmierzone na `mapa_wzor.webp`, droga tam ok. 48 px, u nas 30 px). Porównanie: ozdoby postawione obok drogi vs wycinek referencji w tej samej skali. Pole `s` w scenie służy już tylko do wariacji (np. duża sakura 1,3, mały krzak 0,7).
     **Edytor – NA RAZIE WSTRZYMANY (decyzja użytkowniczki 6.12.2026), nie scalać specjalnie dla niego.** Opis: sceny może układać sama w `td/edytor.html` (ozdoby + proste kształty) i wkleić kod z przycisku „Kod” – wtedy wklejam go w `sky.deco` mapy 1. Ruch wiatraczków, flag i balonu – jeszcze nie (ozdoby stoją w warstwie stałej).
     Kolejność kodu: (1) zestaw rysunków ozdób – jeden wycinek do oceny (zrobione 6.12.2026); (2) rozstawienie scen A, B, I (wejście, start, baza) – ocena; (3) reszta (C, F, G, H); (4) nowe wysepki D, E, J.

### Pliki mapy nieba (krok 3A)
| Plik | Co zawiera |
|---|---|
| `td/js/24a_niebo_trasa.js` | `skyPath(ops)` – trasa z danych: proste odcinki z zaokrąglonymi rogami (SKY_R = 30, przy wodospadzie 12) i zawijasy `["loop", R, k, side, kind]` (ukos 45° → krąg o promieniu R → drugi ukos krzyżujący pierwszy na wysokości k); `skyLoopHole` – środek kręgu w zawijasie (krąg pod wieżę). Wynik to zwykła lista `[x, y, rodzaj]` dla `tdBuildRoute` |
| `td/js/28_niebo_tlo.js` | paleta `SKY`, `tdSkyOn`, chmura `skyPuff`, tło `tdSkyBG` (obraz `SKY_BGI` = `td/img/tlo_niebo.webp` na cały ekran z zapasem, przesuwany z kamerą – paralaksa; 6 płynących chmurek, przy CALM stoją; także ekran wyboru map), morze chmur `tdSkySea(back)` |
| `td/js/28b_niebo_wyspy.js` | wyspy z pola `sky.isles` mapy: kształty `["r", x, y, w, h]` / `["e", x, y, rx, ry]`, `face` (ściana), `cone` (głębokość brył); `skyIsles` (wysepki pod kręgi poza wyspami dokłada sama, kolejność od tyłu; bryły `lobes`, faktura `patch`/`tuft`/`dot`, brzegi trawy `lip`/`back`, kamyczki `peb`, pnącza), `tdSkyIsle`, bryła `skyLobePath`, kępka `skyTuft`, pnącze `skyVine` |
| `td/js/28c_niebo_droga.js` | `tdSkyStatic` (woła ją `tdDrawStatic` w `26a` dla `look: "sky"`): kolumny pod schodami, droga `skyRoad` (próbki co 3 px, mostek `br` – późniejsza część trasy nad wcześniejszą), płyty `skySlabs`, strzałki `skyChevrons`, kręgi `tdSkyPad`, wodospad na razie jako niebieski pas |
| `td/js/28d_niebo_obiekty.js` | krok 3B: wodospad (`skyFallStatic`, `skyFallDyn`), wiatr (`skyWindStatic`, `skyWindDyn`), chmura (`skyCloudBack`, `tdSkyFront`), łuk z bloków `skyArch`, portal `tdSkyGate` (z `tdGate` w 26a), baza `tdSkyBase` z chorągwiami `skyBanner` i kryształami `skyCrystal` (z `tdBase` w 26a); `tdSkyDyn` woła `tdDynamic` (26c) |
| `td/js/28e_niebo_ozdoby.js` | krok 3C: rysunki ozdób (paleta `SKY4`), wszystkie `(x, y – punkt na ziemi, s – skala, v – wariacja)`: krzak `skyDecBush`, sakura `skyDecSakura`, łubiny `skyDecLupin`, stokrotki `skyDecDaisies`, wiatraczek `skyDecPinwheel` (kąt), chorągiewka `skyDecFlag` (falowanie), ruiny `skyDecRuin` (0 – dwa łuki, 1 – jeden ułamany), altana `skyDecGazebo`, kryształy `skyDecCrystals`, balon `skyDecBalloon`. Na mapie jeszcze nie stoją |
| `td/js/28e_niebo_ozdoby.js` (koniec) | elementy z edytora: `SKY_DECO` (rodzaj → rysunek), `skyShapePath`, `skyDecoItem(it)`, `skyDecoLayer(L)` – woła ją `tdSkyStatic` (28c): warstwa 0 po wyspach (za drogą), 1 po kręgach (przed drogą). Dane: pole `sky.deco` mapy w `24b` |
| `td/edytor.html`, `td/edytor.js` | **edytor ozdób** dla użytkowniczki (osobna strona, gra go nie ładuje; ładuje te same skrypty co `index.html` bez `99_start`): tło = mapa 1 bez ozdób (+ brama i baza), narzędzia: wybierz/przesuń, ozdoby z 28e, koło, prostokąt, wielokąt, linia (odręczna), przesuwanie widoku (dwa palce, kółko myszy, 🖐), warstwa za/przed drogą, rozmiar, obrót, krycie, zaokrąglenie, grubość, lustro, wariant, wyżej/niżej, kopia, usuń, cofnij; kolory z palet gry. Zapis roboczy w `localStorage` `lbd_edytor_niebo1`. Przycisk „Kod” daje blok `deco: [...]` do wklejenia w `24b` (i umie wczytać wklejony). Przy nowym pliku JS gry dopisz go też w `edytor.html` |
Podpięcie w starych plikach: `tdBG` (26) → `tdSkyBG`; `drawTD` (26c) pomija podwodne zwierzęta, promienie i boki; `tdDynamic` (26c) – podwodne prądy i wodorosty przeniesione do `tdDynSea`, na niebie pomijane razem z `tdForeground`.
Mapa 1 (`24b`): trasa ok. 2830 px (wcześniej 2250) – balans fal do sprawdzenia w kroku 5.
4. Ozdoby w kompozycjach (nie losowo): portale, łuk z kryształem, drzewa, kwiaty, wiatraczki, wodospady.
5. Dopiero potem: własne wieże lokacji (5), zwrotnice, kampania.
