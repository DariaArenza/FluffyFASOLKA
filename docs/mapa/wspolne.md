# Mapa kodu – Platformówka (Lawendowa wieża BI=0, Wiśniowy ogród BI=1), menu, okienka i rzeczy wspólne

Część mapy kodu z `CLAUDE.md`. Otwieraj ten plik tylko przy pracy nad tym obszarem.

## Pliki
| Plik | Co zawiera |
|---|---|
| `index.html` | układ menu i okien (HTML; menu ma 5 zakładek: Graj, Biomy, Tryby, Przygoda, Beta testy; u góry ikonki ⚙️ Ustawienia – okienko `#setP` – i 📘 Zasady gry), kolejność ładowania skryptów, mały skrypt błędów i rejestracja trybu offline |
| `style.css` | wygląd menu, okien, przycisków, cz. 1 (wstążki `.ribbon` mają z-index 2 – nad przerywaną ramką okładki) |
| `style_a.css` | wygląd, cz. 1b (ładowany zaraz po `style.css`, przed `style_b.css`): polaroidy, album, sklep, ulepszenia, garderoba (`.wgrid`, `.wcell`), panele, wiersze zasad (`.rrow`), przyciski wieży dnia i wyzwania |
| `style_b.css` | wygląd, cz. 2 (ładowany zaraz po `style_a.css`): strona Tryby, krzyżyk `.cardX`, książka Zasad (`.rbook`), okienka instalacji, raportu, #bestP |
| `js/00_podstawy.js` | płótno, skalowanie ekranu, jakość grafiki, biomy (BIOMES), paleta kolorów C |
| `js/01_ksztalty_rosliny.js` | pomocnicze kształty (rr, circ, ell) i drobne rośliny: lawenda, kwiatki, paprocie, wisteria, trawa |
| `js/02_poziom_przeszkody.js` | platformy, huśtawki, kolce, trampoliny, kielichy-platformy (petals), windy, koła, liny, jeże, wiatr, mgła, wyzwanie, sery i kryształy |
| `js/03_czapki_dane.js` | lista czapek, ich kształty i zapis posiadanych czapek |
| `js/04_stan_zapis.js` | stan menu, podpowiedzi, zapis i wczytywanie postępu, reset poziomu |
| `js/05_generowanie_mapy.js` | budowanie wiśniowego ogrodu, generowanie mapy, warstwy paralaksy, motyle, ptaki, drzewa i wodospady po bokach |
| `js/06_gracz_fizyka.js` | myszka P, grawitacja, skok, prędkości, kamera camY, cząsteczki |
| `js/07_dzwieki_muzyka.js` | dźwięki (sfx), głośność kanałów (VOLS, setVol – suwaki w Ustawieniach, `fasolka_vol_<kanał>`; volUI w `09`, obsługa w `10`), muzyka obu biomów, tło dźwiękowe, wibracje; instrumenty dla muzyki trybów na końcu pliku (mF, mPluck, mLead, mMarimba, mPan – steel drum, mKalimba, mBass, mKick, mSnare, mHat, mBongo, mPhrase – fraza [krok, MIDI, długość]); audioWake – wyciszenie w tle i wznowienie dźwięku po powrocie do karty/aplikacji; na końcu uiSfx – drobne dźwięki dodatków: page (kartka w Zasadach), shutter (fotobudka), set (pełna kolekcja czapek), ghost (wyprzedzenie ducha rekordu) |
| `js/08_sterowanie.js` | klawiatura i dotyk |
| `js/09_menu_wyzwanie.js` | menu, zmiana biomu, krzyżyk ✕ w rogu okienek (`.cardX` – klika ich przycisk Zamknij, który jest schowany w `style_b.css`; nowe okienko dopisz do listy na końcu pliku i do reguły w CSS), strona Biomy (renderBiomes: BIO_MINI, BIO_DESC, grupy BIO_GROUPS), karta biomu na stronie Graj (#curBio), przycisk „Wybierz mapę / etap” w menu w czasie gry (#bMaps, refreshMapsBtn – TD i Kawa, z „Na pewno?”), zakładka Przygoda jako książka, gdy się nie mieści (`#advBox`/`#advNav`, stronicowiec `adv` w `55`, advLay po przebudowie menu i przy wejściu na zakładkę; menuSecSet – nagłówek i wiersze `#msec`, klasa `g2` = dwie kolumny; menuHats – rządek ikonek czapek biomu `#mhats`; wołane z tdMenuInfo/kwMenuInfo/glMenuInfo), przełączniki, tryb wyzwania, szafa, kod zapisu |
| `js/10_logika_gry.js` | cząsteczki (burst), śmierć, główna aktualizacja gry update(), wygrana |
| `js/11_tlo_paralaksa.js` | niebo, pora dnia, dalekie wyspy, paralaksa, obrazki tła z referencji (drawLavRef) |
| `js/12_rysowanie_mapy.js` | rysowanie mapy, cz. 1: wyspy, dekoracje, pnącza, liny, huśtawki, ściany, kolce, dzwonek-trampolina (drawBell), kielich-platforma (drawPetal), wiatr, mgła, ser (drawCheese), kryształy, start/kapliczka |
| `js/12b_rysowanie_obiekty.js` | rysowanie mapy, cz. 2: czapka do zebrania, pnącza do wspinaczki, nisze, jeż (drawHog), elementy japońskie (torii, pagoda, latarnie), koło, winda, wahadła, dmuchawy, sprężyny |
| `js/13_myszka_hud_draw.js` | rysowanie myszki, pierwszy plan, HUD, główna funkcja draw() |
| `js/14_kolekcja_sklep_skrzynie.js` | rekordy, ulepszenia (UPGS – platformówka; UPGS_B – osobne ulepszenia wiewiórki dla BI 2–5, shopUpgs wybiera listę wg biomu; efekty przez up(id) w tdStart/tdMousePower, glReset/glComboEnd-okno w `32`, kwStart, kmReset), portret wiewiórki w okienku sklepu (shopPortrait, `#shopSq`), losowanie czapek, polaroid, album, sklep, okno skrzyni (showChest) z animacją otwierania (chestAnimFrame/drawChestAnim, poświata w kolorze najrzadszej czapki RAR_GLOW) |
| `js/15_pokoje_drzwi.js` | wchodzenie do pokoi, drzwi, szyldy, dekoracje pokoi (koi, lotos, latarnie) |
| `js/16_akcje_skrzynie.js` | przycisk akcji 'Otwórz' (getAct, doAct, drawActUI), wiewiórka, wiewiórka sqNew (proste płaskie kształty, żołądź, opcja happy, opcja fit – strój biomu z SQ_FIT: 0 fartuszek i lawenda za uchem, 1 haori i kwiat wiśni, 2 marynarski kołnierz, 3 kapelusik muchomora, 4 fartuszek baristy, 5 szklany hełm; za ladą sklepu w lawendzie i wiśni – shopInt w `20b`, sklepikarka na polanie w grzybach glSquirrel w `31c`, nurek w hełmie tdDiver w `26d`, portret w okienku sklepu shopPortrait w `14`), ikony, pad dotykowy, rysowanie skrzyń |
| `js/17_poziomy_sekretne_logika.js` | sekretne poziomy (SL): klucze, gwiazdki, wejście/wyjście, kamera, rzadka skrzynia |
| `js/18_poziomy_sekretne_wyglad.js` | wygląd sekretnych poziomów, cz. 1: jaskinia wrzosowa (buildHeather) i drobne rekwizyty (wazy, zwoje, bonsai, latarnie, lotos) |
| `js/18b_sekretne_komnata_koi.js` | wygląd sekretnych poziomów, cz. 2: komnata z ołtarzem (buildChamber) i ogród koi (buildKoi, mostek, kapliczka) |
| `js/18c_sekretne_jaskinie_ozdoby.js` | wygląd sekretnych poziomów, cz. 3: jaskinie, drobne ozdoby, duże dekoracje (slBig), ubieranie wysp, ściany, pierwszy plan, półki |
| `js/19_wisnia_rysunki.js` | wiśniowy ogród: pasy, wzór seigaiha, wyspy, czerwony most, wiatraczek, klify, boki |
| `js/20_sklep_mapa.js` | budynek sklepu na mapie, cz. 1: buildShop, rośliny, latarnie, szyldy, wyspa pod sklepem, drobne dekoracje |
| `js/20b_sklep_budynek.js` | budynek sklepu na mapie, cz. 2: zewnątrz (shopExt), witryna, wnętrze (shopInt), drawShop4 |
| `js/21_statystyki_skorki.js` | licznik serów i podejść, skórki myszki (SKINS; pole `bio` = skórka tylko u borsuka w danym biomie: lawenda 0, kimono 1, Syrenia łuska `rafa` 2, kawowe `latte`/`espresso`/`cappuccino` 4, morskie `rafa`/`blazenek`/`meduza`/`koral` 2, grzybowe `muchomor`/`borowik`/`mszysta`/`huba` 3 – borsuk na polanie, `57`, kosmiczne `skafander`/`mglawica`/`serksiezyc` 5 – borsuk na przystanku, `65`); wzory skórek są w `21b`. Nowe skórki dopisuj na końcu SKINS |
| `js/21b_skorki_wzory.js` | wzory skórek myszki w skinOverlay – flaga w skórce (np. `beans`, `foam`, `melon`, `rainbow`, `bee`, `lady`, `clouds`, `ginger`, `frog`, kosmiczne `astro`, `nebula`, `cheesemoon`), rysowane w układzie myszki, przycięte do BODY i trzymane z dala od buzi (x < 118) i drawMouseSkin (myszka w wybranej skórce) |
| `js/22_borsuk_handlarz.js` | borsuk-handlarz (VENDOR), cz. 1: miejsce na mapie, rysowanie borsuka, okno handlu |
| `js/22b_borsuk_plaszcz.js` | borsuk-handlarz, cz. 2: płaszcz z sakiewkami (drawCoat) |
| `js/23_piraci_pagoda.js` | poziomy: piracki i pagoda, stalaktyty, beczki, flaga, brama |
| `js/28_dzien_combo.js` | wieża dnia (DAILY, modyfikator DMOD i mnożnik dm(), złote sery, seria dni, nagrody), combo serów (CMB, comboHit/comboEnd, HUD), mimika myszki (faceMood, drawFace, faceTick – nieregularne mruganie, ziewanie, strach, drzemka, zdziwienie po dużym spadku P.wow, rumieńce po rzadkiej czapce P.blush) |
| `js/29_slady_ruchu.js` | ślady ruchu: pyłek przy biegu, odciski łapek na platformach (PAWS), smuga przy szybowaniu na listku (GLT); trailsUpdate z update(), drawPaws/drawGlideTrail z draw() |
| `js/41_instalacja.js` | okienko „Pobrać Fasolkę?” (#instBox, style na końcu `style_b.css`): Android/Chrome – przycisk Pobierz wywołuje systemową instalację (beforeinstallprompt), iPhone/Safari – wskazówka „Udostępnij → Do ekranu początkowego”; nie pokazuje się w zainstalowanej aplikacji, po „Nie teraz” wraca po 3 dniach (`fasolka_inst`) |
| `js/42_zadania_dnia.js` | codzienne zadania (Q_POOL, 3 dziennie: wspinaczka/grzyby/inna gra – twierdza, kawa albo Serowy Księżyc (grupy t/k/m), qEvt wołane z gry: cheese, combo, win, glfloor, glcombo, spore, wave, kill, kwkill, kwwave, kmgate, kmsling, kmgraze, kmdust; zapis `fasolka_quests`), dymek nagrody qToast (#qToast), lista na stronie Tryby (qRender, #qWrap), kropki nowości (newDots: zakładka Tryby – nieotwarta dziś, przycisk Album – nowe czapki) |
| `js/43_kolekcje_fotobudka.js` | kolekcje czapek (HSETS, setsCheck – jednorazowy ser za pełny zestaw, `fasolka_sets`; pasek #albSets i szczegóły w Albumie), fotobudka (#photoP, przycisk w Garderobie: tło biomu, poza, zapis/udostępnienie PNG) |
| `js/44_duch_wiezy.js` | duch rekordu w Lawendowej wieży i Wiśniowym ogrodzie: ghRec (z update()), ghWin (przy wygranej, tylko pełny bieg bez wieży dnia i wyzwania), ghDraw (z draw()), ghPass (dzwoneczek uiSfx("ghost"), gdy myszka jest 40 px wyżej niż duch, najwyżej raz na 8 s), zapis `fasolka_ghost` + SK |
| `js/46_raport_gry.js` | raport gry bez internetu (Ustawienia → 📊 Raport gry, okienko `#rapP`): RAP w `fasolka_rap` (pomijany w saveCode), rapTd z `25`/`25b` (start, build, up, sell, merge, power, leak, fast, end, quit – bieżąca gra RAPC), rapGl z glOver, rapKm z kmOver (`60`: bramy, czas, proce, idealne, przeskoki, co zabrało serca `by`, wydany ser `$`), rapPlDie z die / rapPlWin z wygranej w `10`; rapSummary – czytelne podsumowanie, rapCode – kod `FASOLKA-RAPORT:` + base64 JSON do wklejenia Claude'owi |
| `js/51_zasady_ksiazka.js` | okno Zasady gry jako książka: rulesOpen (wołane z przycisku w `09`) dzieli wiersze `.rrow` aktualnej listy i `#rkeysBox` na strony wg wysokości kartki (rbPaginate), kartkowanie strzałkami ‹ ›, palcem i klawiszami (rbTurn); okładka i gałązki w rogach wg biomu (`.rbook[data-b]` w `style_b.css`, RB_SPRIG) |
| `js/52_karty_etapow.js` | wspólny wygląd ekranów wyboru etapu w Krainie kawy (kwDrawSelect w `49e`) i Podwodnej twierdzy (tdDrawSelect w `26c`): tabliczka z postępem (stHeader), układ kolumny od y=136 pod przyciskami menu (stLayout – przy 6+ kartach niższe karty i mniejszy odstęp), nieprzezroczysta karta (stCard – emblemat z numerem, kłódka, znaczek ✓/★/„Graj ▶”, pasek rekordu fal, pigułki nagród: ser i ikonki czapek hatShape), kolory ST_KW / ST_TD |
| `js/55_ksiazki_strony.js` | okienka jako książki ze stronami zamiast przewijania (wygląd jak Zasady gry): stronicowiec PG (pgDef – root, card, box, items, nav, avail, sig), pgLay dzieli elementy rzędami na strony mieszczące się na ekranie (lista i siatka; nagłówek .bH/.lbl nie zostaje sam na końcu strony), pgShow/pgTurn – strzałki i kropki `.rnav`, palec (`data-pgsw`), ←/→; ukrywa klasą `.pgHid`. Okienka: Garderoba (`ward`), zakładka Przygoda w menu (`adv`), sklep wiewiórki (`shop` – przy wyborze czapek kartkuje się siatka), Ustawienia (`set` – sekcje `.pgSec` w `#setBox`), `#bestP` (`best`) i `#kwiP` (`kwi`) – wołane po przebudowie z tdBestTick/kwInfoTick. showPop (14) woła pgOpenFor (okładka w kolorach biomu – rbDress). Nowe długie okienko: klasy `card wide rbook pbook`, treść w `.rpaper`, pusty `.rnav` i wpis pgDef |
| `js/58_kopia_zapisu.js` | przypomnienie o kodzie zapisu: dymek `#bkpTip` (style przy `#qToast` w `style_b.css`) „Zapisz kod” / „Później” w menu (bkpCheck z refreshMenu w `09`, bkpHide z closeMenu), gdy od ostatniej kopii przybyło BKP_HATS=5 czapek (pierwszy raz od BKP_FIRST=6), najwyżej raz na BKP_GAP=3 dni; kopia liczy się po skopiowaniu kodu (bkpDone z saveGo w `10`); zapis `fasolka_bkp` |
| `js/99_start.js` | uruchomienie gry i pętla loop(); jakość grafiki QUAL spada przy wolnych klatkach i wraca po 6 s płynnej gry (po spadku w tej sesji 15 s × liczba spadków – qDropped) |
| `img/tlo_lawenda.webp` | tło z referencji – lawendowy biom (30%, paralaksa) |
| `img/tlo_wisnia.webp` | tło z referencji – wiśniowy ogród (40%, paralaksa) |
| `img/kielich.png` | grafika kielicha-platformy w lawendowym biomie |
| `img/mini_*.webp` | małe miniaturki teł (132×132) na kartach strony Biomy w menu |
| `icons/fasolka-*.png` | ikony aplikacji. Przy zmianie ikony nadaj plikom **nowe nazwy** (i popraw je w `manifest.webmanifest`, `index.html`, `sw.js`) – telefony z zainstalowaną grą wtedy szybciej zauważają nową ikonę |
| `docs/rpg_mysz_projekt.txt` | główny dokument projektu RPG „Mysia Wyprawa” (USTALONE / PROPOZYCJA / decyzje otwarte) – czytaj przed pracą nad RPG |
| `sw.js` | działanie offline, numer wersji |
| `render.yaml` | ustawienia Render (strona statyczna) |

## Szybkie odnośniki
- Skok, grawitacja, prędkości: `06_gracz_fizyka.js` (stałe) i `update()` w `10_logika_gry.js`
- Przycisk „Otwórz” przy skrzyni (opóźnienie ACT_ARM): `16_akcje_skrzynie.js`, dotyk w `08_sterowanie.js`
- Okno skrzyni i losowanie czapek: `showChest`, `rollHat` w `14_kolekcja_sklep_skrzynie.js`. Przed siatką polaroidów leci ok. 2,9 s animacji na kanwie `#chestAnim` (dotknięcie pomija); rzadka czapka ustawia rumieńce myszki (`P.blush`).
- Tła z referencji (przezroczystość, paralaksa, pamięć podręczna BGC): `drawLavRef` w `11_tlo_paralaksa.js`
- Kielich-platforma: `drawPetal`; dzwonek-trampolina: `drawBell`; ser: `drawCheese` – wszystkie w `12_rysowanie_mapy.js`
- Pliki z literą (np. `12b`, `18c`) to dalsze części dużych plików – ładują się zaraz po pierwszej części. Pliki ponad ~1000 linii dziel tak samo, w miejscu między funkcjami.
- Układ mapy (platformy, sery, przeszkody): `02_poziom_przeszkody.js`, `05_generowanie_mapy.js`
- Zasady gry (okno `#rulesP` w `index.html`) mają listy `#rulesPlat` (platformówka), `#rulesTD`, `#rulesGL`, `#rulesKW`; przycisk „Zasady gry” pokazuje tę dla aktualnego biomu jako książkę ze stronami (`51_zasady_ksiazka.js`) – nowy wiersz `.rrow` sam trafi na stronę. Przy zmianie mechaniki zaktualizuj odpowiednią listę.
- Nowy biom w menu: miniaturka `img/mini_<nazwa>.webp` (dopisz też do `FILES` w `sw.js`), wpis w `BIO_MINI`, `BIO_DESC` i numer w odpowiedniej grupie `BIO_GROUPS` (`09_menu_wyzwanie.js`). W czasie pauzy strona Biomy pokazuje tylko napis `#bioLock`.
- Menu na telefonie: pasek zakładek `.mtabs` jest przyklejony do dołu (sticky), a karty zakładek nie mogą się przewijać – co za długie, idzie w książkę ze stronami (jak Przygoda – `adv` w `55`).
- Okienka się nie przewijają – długie są książkami ze stronami (`55_ksiazki_strony.js`). `.ovl` ma `align-items: flex-start` i `margin: auto` na karcie (`style_b.css`, koniec pliku), żeby wysokie okienko nigdy nie miało uciętej góry.
- Ustawienia to okienko `#setP` (jak inne `.ovl`, na liście okienek w `08` i `14`). Sterowanie dla danego urządzenia (`#mkeys`) jest na dole okna Zasady gry.
- Wieża dnia i combo: `28_dzien_combo.js`. Modyfikatory dnia działają przez `dm("g" | "wind" | "mist" | "petal" | "bounce" | "combo")` w `update()` (`10_logika_gry.js`); poza wieżą dnia zwraca 1. Mimika: `drawMouse` woła `drawFace`, a licznik bezczynności `P.idle` liczy się na końcu `update()`.
- Raport gry: gdy użytkowniczka wklei kod `FASOLKA-RAPORT:…`, zdekoduj base64 → JSON (td: gry w twierdzy z falą końca `w`, wynikiem `r`, wieżami `tw`, przeciekami `lk`/`lkW`; gl: biegi w grzybach; pl: porażki wg wysokości w platformówce) i na tej podstawie proponuj zmiany balansu.
- „Mniej ruchu” (Ustawienia, `CALM` z `00_podstawy.js`, `fasolka_calm`): połowa cząsteczek w burst, bez błysku bramy TD, słabszy błysk w grzybach, spokojne combo-świat, skrzynia bez animacji, mniej płatków i nieruchome promienie. Nowe efekty z błyskami/pulsowaniem też uzależniaj od `CALM`.
- Zmiana biomu (goBiome w `09`): zasłona w kolorach biomu (BIO_GRAD) i ekran ładowania w tych samych kolorach (skrypt zaraz po `#loader` w `index.html`).
- Ekran wygranej platformówki (`#ov`) ma przycisk `#winMenu`, ekran końca TD – przycisk „☰ Menu”.
- Czapki z 7. polem = 1 w `HDB` to nagrody z trybów: Podwodnej twierdzy (TD_HATS), Grzybnej nieskończoności (`gl_…`, GL_HATS za 100/250/500 pięter) i Kosmicznej orbity (`km_…`, KM_HATS za 50/150/300 bram) – nie wypadają ze skrzyń ani wyzwań.
