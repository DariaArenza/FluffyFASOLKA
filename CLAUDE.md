# Fasolka – mapa kodu (CLAUDE.md)

Pionowa platformówka HTML o białej myszce w kształcie fasolki. Biomy: Lawendowa wieża (BI=0), Wiśniowy ogród (BI=1) i Podwodna twierdza (BI=2, tower defense) i Grzybna nieskończoność (BI=3, skakanie bez końca jak Icy Tower).
Ten plik czyta Claude na początku pracy. Dzięki niemu otwiera tylko potrzebne pliki zamiast całego kodu.

## Zasady pracy
- Odpowiadaj po polsku.
- Nie zmieniaj ustalonych rzeczy (wygląd, mechaniki, przezroczystości teł) bez pytania.
- Grafika: flat-lay, ostra, bez konturu na myszce, bogate mapy z wyraźną hierarchią. Dekoracje nie mogą zasłaniać ścieżki gracza.
- Po każdej zmianie podbij `VERSION` w `sw.js` (np. `fasolka-2.0.1`), żeby telefony pobrały nową wersję. Ten sam numer wpisz w `GAME_VERSION` w `js/00_podstawy.js` – pokazuje się małymi literami na dole menu.
- Nowy plik JS dopisz w trzech miejscach: `<script>` w `index.html` (we właściwej kolejności), lista `FILES` w `sw.js` i tabela poniżej.

## Jak to działa
- Zwykłe skrypty (bez modułów) ładowane po kolei z `index.html`. Wszystkie zmienne i funkcje są globalne, więc **kolejność plików ma znaczenie**: kod uruchamiany od razu może używać tylko tego, co jest w plikach wcześniejszych. Funkcje wywoływane później (rysowanie, przyciski, klawisze) mogą być w dowolnym pliku.
- Gra startuje w `js/99_start.js`, a pętla `loop()` co klatkę wywołuje `update()` z `10_logika_gry.js` i `draw()` z `13_myszka_hud_draw.js`.
- Kod powstał z wersji zminifikowanej, dlatego zmienne wewnątrz funkcji mają krótkie nazwy (t, l, e, c). Nazwy funkcji i zmiennych globalnych są czytelne.

## Pliki
| Plik | Co zawiera |
|---|---|
| `index.html` | układ menu i okien (HTML; menu ma 4 zakładki: Graj, Biomy, Tryby, Przygoda; u góry ikonki ⚙️ Ustawienia – okienko `#setP` – i 📘 Zasady gry), kolejność ładowania skryptów, mały skrypt błędów i rejestracja trybu offline |
| `style.css` | wygląd menu, okien, przycisków |
| `js/00_podstawy.js` | płótno, skalowanie ekranu, jakość grafiki, biomy (BIOMES), paleta kolorów C |
| `js/01_ksztalty_rosliny.js` | pomocnicze kształty (rr, circ, ell) i drobne rośliny: lawenda, kwiatki, paprocie, wisteria, trawa |
| `js/02_poziom_przeszkody.js` | platformy, huśtawki, kolce, trampoliny, kielichy-platformy (petals), windy, koła, liny, jeże, wiatr, mgła, wyzwanie, sery i kryształy |
| `js/03_czapki_dane.js` | lista czapek, ich kształty i zapis posiadanych czapek |
| `js/04_stan_zapis.js` | stan menu, podpowiedzi, zapis i wczytywanie postępu, reset poziomu |
| `js/05_generowanie_mapy.js` | budowanie wiśniowego ogrodu, generowanie mapy, warstwy paralaksy, motyle, ptaki, drzewa i wodospady po bokach |
| `js/06_gracz_fizyka.js` | myszka P, grawitacja, skok, prędkości, kamera camY, cząsteczki |
| `js/07_dzwieki_muzyka.js` | dźwięki (sfx), muzyka obu biomów, tło dźwiękowe, wibracje |
| `js/08_sterowanie.js` | klawiatura i dotyk |
| `js/09_menu_wyzwanie.js` | menu, zmiana biomu, strona Biomy (renderBiomes: BIO_MINI, BIO_DESC, grupy BIO_GROUPS), karta biomu na stronie Graj (#curBio), przełączniki, tryb wyzwania, szafa, kod zapisu |
| `js/10_logika_gry.js` | cząsteczki (burst), śmierć, główna aktualizacja gry update(), wygrana |
| `js/11_tlo_paralaksa.js` | niebo, pora dnia, dalekie wyspy, paralaksa, obrazki tła z referencji (drawLavRef) |
| `js/12_rysowanie_mapy.js` | rysowanie mapy, cz. 1: wyspy, dekoracje, pnącza, liny, huśtawki, ściany, kolce, dzwonek-trampolina (drawBell), kielich-platforma (drawPetal), wiatr, mgła, ser (drawCheese), kryształy, start/kapliczka |
| `js/12b_rysowanie_obiekty.js` | rysowanie mapy, cz. 2: czapka do zebrania, pnącza do wspinaczki, nisze, jeż (drawHog), elementy japońskie (torii, pagoda, latarnie), koło, winda, wahadła, dmuchawy, sprężyny |
| `js/13_myszka_hud_draw.js` | rysowanie myszki, pierwszy plan, HUD, główna funkcja draw() |
| `js/14_kolekcja_sklep_skrzynie.js` | rekordy, ulepszenia (UPGS), losowanie czapek, polaroid, album, sklep, okno skrzyni (showChest) z animacją otwierania (chestAnimFrame/drawChestAnim, poświata w kolorze najrzadszej czapki RAR_GLOW) |
| `js/15_pokoje_drzwi.js` | wchodzenie do pokoi, drzwi, szyldy, dekoracje pokoi (koi, lotos, latarnie) |
| `js/16_akcje_skrzynie.js` | przycisk akcji 'Otwórz' (getAct, doAct, drawActUI), wiewiórka, ikony, pad dotykowy, rysowanie skrzyń |
| `js/17_poziomy_sekretne_logika.js` | sekretne poziomy (SL): klucze, gwiazdki, wejście/wyjście, kamera, rzadka skrzynia |
| `js/18_poziomy_sekretne_wyglad.js` | wygląd sekretnych poziomów, cz. 1: jaskinia wrzosowa (buildHeather) i drobne rekwizyty (wazy, zwoje, bonsai, latarnie, lotos) |
| `js/18b_sekretne_komnata_koi.js` | wygląd sekretnych poziomów, cz. 2: komnata z ołtarzem (buildChamber) i ogród koi (buildKoi, mostek, kapliczka) |
| `js/18c_sekretne_jaskinie_ozdoby.js` | wygląd sekretnych poziomów, cz. 3: jaskinie, drobne ozdoby, duże dekoracje (slBig), ubieranie wysp, ściany, pierwszy plan, półki |
| `js/19_wisnia_rysunki.js` | wiśniowy ogród: pasy, wzór seigaiha, wyspy, czerwony most, wiatraczek, klify, boki |
| `js/20_sklep_mapa.js` | budynek sklepu na mapie, cz. 1: buildShop, rośliny, latarnie, szyldy, wyspa pod sklepem, drobne dekoracje |
| `js/20b_sklep_budynek.js` | budynek sklepu na mapie, cz. 2: zewnątrz (shopExt), witryna, wnętrze (shopInt), drawShop4 |
| `js/21_statystyki_skorki.js` | licznik serów i podejść, skórki myszki |
| `js/22_borsuk_handlarz.js` | borsuk-handlarz (VENDOR), cz. 1: miejsce na mapie, rysowanie borsuka, okno handlu |
| `js/22b_borsuk_plaszcz.js` | borsuk-handlarz, cz. 2: płaszcz z sakiewkami (drawCoat) |
| `js/23_piraci_pagoda.js` | poziomy: piracki i pagoda, stalaktyty, beczki, flaga, brama |
| `js/24_podwodna_dane.js` | Podwodna twierdza: paleta TDC i osobne kolory każdej mapy (TD_PALS, tdPal wołane w tdStart – skała, nalot, droga z odcinkami prądu pathP/pathM, spoiny seam, cień roadSh, ściany, woda sky1–3, tint), wieże (TD_TOWERS, 8 poziomów, TD_LVMAX, mistrz na 8. – tdMaster; perłopław `fa` i mutacje z `mut: 1`), tabela łączenia (TD_MIX, tdMixOf), wrogowie (TD_EN: pancerz, leczenie, `boss`, atrament `ink`, skorupa `shell`, szał `rush`, rozpad `split`), zdrowie stworów tdHpMul (TD_HPQ – szybszy wzrost po 9. fali), pięć map (TD_LEVELS: `mid` – bossowie w połowie, `final` – bossowie na końcu), fale (tdWave, co 5. fala specjalna TD_THEMES, `out.theme`), czapki-nagrody (TD_HATS), zapis TDS |
| `js/25_podwodna_logika.js` | Podwodna twierdza: stan TD, trasy, ruch wrogów (trucizna, leczenie konika), strzały, miny, farma energii (tdFarm), łączenie wież (tdMergeStart/tdMerge), fale, koniec gry i nagrody (updateTD) |
| `js/26_podwodna_wyglad.js` | Podwodna twierdza, część 1: stałe interfejsu (TDUI, TDF, tdTf), tło, zwierzęta w tle, wyspy w stylu lawendowej wieży (tdMakeIsle/tdIsle), scena (tdScene), ściany, dno, ścieżka |
| `js/26a_podwodna_dekoracje.js` | Podwodna twierdza, część 1b: morskie dekoracje (korale, gorgonie, ukwiały, gąbki, rurkowce, wodorosty tdFrond), tdDeco, tdStatic, brama, kryształ-baza, myszka-strażniczka |
| `js/26b_podwodna_wieze_hud.js` | Podwodna twierdza, część 2: wieże (tdTower, mutacje tdTowerMore), stworzenia (tdEnemy), algi, zator, ruiny, miny |
| `js/26c_podwodna_hud.js` | Podwodna twierdza, część 3: zasięg, pociski, prądy i bąbelki, HUD, zapowiedź fali, menu budowy, wybór mapy, ekran końca, główna funkcja drawTD |
| `js/26d_podwodna_panel.js` | Podwodna twierdza, część 4: chmurka opisu nad dolnym paskiem (tdInfoPanel) – ikonki statystyk wieży (tdChips), porównanie stara → nowa wartość przy ulepszaniu, złota wstążka ⭐ z następną umiejętnością (tdNextSkill), plakietka pokonanych przy tytule (tdSkullTag), kolor tytułu (TD_TCOL), zwinięta chmurka to tytuł + ikonki (niska, żeby nie zasłaniała mapy), rozwijanie pełnego opisu dotknięciem chmurki (m.more, tdTowerFull) |
| `js/26e_podwodna_nowe_stwory.js` | Podwodna twierdza, część 5: rysunki nowszych stworów (TD_NEW_EN – krewetka, rekin, rak pustelnik, ośmiornica, żółw, Kraken; wołane z tdEnemy w 26b) i chmury atramentu (tdDrawInks) |
| `js/27_podwodna_sterowanie.js` | Podwodna twierdza: dotyk i klawiatura (tdTap, tdKey), menu budowy, panel w menu gry, dźwięki i muzyka |
| `js/28_dzien_combo.js` | wieża dnia (DAILY, modyfikator DMOD i mnożnik dm(), złote sery, seria dni, nagrody), combo serów (CMB, comboHit/comboEnd, HUD), mimika myszki (faceMood, drawFace, faceTick – nieregularne mruganie, ziewanie, strach, drzemka, zdziwienie po dużym spadku P.wow, rumieńce po rzadkiej czapce P.blush) |
| `js/29_slady_ruchu.js` | ślady ruchu: pyłek przy biegu, odciski łapek na platformach (PAWS), smuga przy szybowaniu na listku (GLT); trailsUpdate z update(), drawPaws/drawGlideTrail z draw() |
| `js/30_grzyby_dane.js` | Grzybna nieskończoność: siły trampolin GL_TRV, serca, strefy GL_ZONES (glZone), pory dnia nieba GL_SKY (po Dniu Zmierzch, potem w kółko od Nocy) i mieszanie palety glSky, ikonki glSkyIco, zapis rekordu GLS (`fasolka_gl`) |
| `js/31_grzyby_generator.js` | Grzybna nieskończoność: stan GL, glReset, generator rzędów (glRow – typy platform i przeszkód, wymuszona nauka nowej mechaniki na starcie strefy, „duże skoki” p.big/p.bx), glGen (dokładanie i sprzątanie) |
| `js/31b_grzyby_zbiory.js` | Grzybna nieskończoność: rzeczy do zbierania i mieszkańcy – glExtras (wołane z glRow): łuki zarodników (GL.picks, GL_SPORE_CH = 10 zarodników → 1 ser), złoty grzyb (+1 serce), gwiazdka piętra co 50 (świeci tylko w combo, +5 sera), ślimak i ćma (GL.crit); polana co 100 pięter (glGladeRow, p.glade – kamera zwalnia); glExtrasUpdate (zbieranie, ruch mieszkańców); glMilestone – czapki za rekord (GL_HATS: 100/250/500). Musi być przed 32, bo glReset rusza przy wczytaniu |
| `js/31c_grzyby_wydarzenia.js` | Grzybna nieskończoność: wydarzenia na kilkanaście pięter (GL.ev: deszcz zarodników glEvG/glEvVmax, wiatr glEvWind, ciemność glEvDark), złota ćma (`gmoth` w GL.crit, glGMothUpd/glGMoth), rozwidlenia trasy (glFork, p.fork), sklepik na polanie (GL.shop, GL_SHOP, glShopMake/glShopUpd – serce, tarcza GL.shield + glShieldHit, wyższy skok GL.jb, magnes GL.mag; kupowanie złotym przyciskiem akcji: glAct wołane z getAct w 16, glShopBuy), combo zmieniające świat (GL.cg, glComboFx; glSkyNow podbija glow), wielkie punkty orientacyjne w tle (glLandmarks), dodatki stref na ścianach (glWallZone), ikonki pod sercami (glEvHud). Musi być przed 32 (glRow woła glFork/glShopMake przy wczytaniu) |
| `js/32_grzyby_logika.js` | Grzybna nieskończoność: updateGL, fizyka myszki glPlayer (kopia stałych z 06), trampoliny/sprężyna/wybuch/pożeracz, przeszkody glHazards, kule glBalls, serca glHurt, piętra i combo glLand, kamera z auto-przewijaniem i mgła, koniec glOver, ekran końca glTap/glKey, menu glMenuInfo |
| `js/33_grzyby_tlo.js` | Grzybna nieskończoność: paleta GLC, tło budowane jak w innych biomach (glBack): niebo z porą dnia, gwiazdy, księżyc/słońce, obrazek z referencji `img/tlo_grzyby.webp` przygaszony do GLBG_A=0.3 (glRefBack, zapętlony w górę, paralaksa GLBG_F), wzgórza z ruinami i kopulastymi wielkimi grzybami (glLayer), mgiełki glHaze między warstwami, ściany (glWalls z 38), świetliki glFlies |
| `js/34_grzyby_wyspy.js` | Grzybna nieskończoność: platformy to latające wyspy (glIsle → glIsleRock: jasna trawa = miejsce do stania, jasnofioletowa skała, pnącza, grzybki przy brzegach, świecące huby glHub na bokach skały), proporczyki co 10 pięter, start z łukiem i latarnią, huśtawka, chmura, znikająca platforma, pożerający grzyb |
| `js/35_grzyby_przeszkody.js` | Grzybna nieskończoność: grzyb (glShroom), trampoliny, sprężyna, trujący grzyb, kłapiąca roślina, pnącze, wybuchowy grzyb, kolczasta kula, wznosząca chmura/mgiełka/rój (glAir), mgła zarodników (glMist) |
| `js/36_grzyby_hud_dzwiek.js` | Grzybna nieskończoność: HUD, ekran końca (glEnd), główna funkcja drawGL, dźwięki glSfx, wesoła muzyka glMusicTick (C-dur, bas um-pa, pizzicato, perkusja w biegu, tempo rośnie z piętrami, dzwoneczki w dzień, błysk przy combo), nowe efekty (ten, comboUp, pop, gurgle, lift, start, over), otoczenie glAmbTick (świerszcze/ptaki) |
| `js/37_grzyby_ozdoby.js` | Grzybna nieskończoność: ozdoby wysp w 5 wariantach (glIsleTop – brzegi: mech, paprocie, kanie, purchawki, dzwonki, kryształy; glIsleUnder – stalaktyty/korzenie, świecące kuleczki), polana z grzybowym domkiem (glGlade), rysowanie zarodników/złotego grzyba/gwiazdki (glPickDraw), ślimak i ćma (glCrit), zarodniki w powietrzu (glDrift), ptaki w dzień (glBirds), pierwszy plan przy krawędziach (glFore) |
| `js/38_grzyby_sciany.js` | Grzybna nieskończoność: grube ściany po bokach (glWalls) – jasny brzeg z mchem, półki z grzybkami, kwitnące pnącza, wodospady zarodników, okienka domków, huby, latarnie, kryształy; glMixAny (miesza kolory hex i rgb) |
| `js/39_grzyby_strefy.js` | Grzybna nieskończoność: palety stref GL_ZPAL (glZPal – płynne przejście przez GL_ZBLEND pięter, glUsePal podmienia GLC na czas rysowania wyspy), kształty wysp glIsle: skała (glIsleBody z 34), kapelusz grzyba glIsleCap, pień z korzeniami glIsleRoot, kryształowa półka glIsleCrys (wagi `sh` w palecie strefy), dodatki stref na wyspach (glZoneBack, glZoneFx), glRn (rng bez pierwszego, zawsze małego wyniku) |
| `js/40_grzyby_duch_statystyki.js` | Grzybna nieskończoność: duch rekordu (glGhost – kropkowana linia, proporczyk i myszka-duch na piętrze GLS.best; GL.bestY/bestX ustawia glRow) i kafelki statystyk biegu na ekranie końca (glEndStats: czas GL.rt, combo, sery GL.chN, zarodniki, gwiazdki, złote ćmy GL.gm) |
| `js/41_instalacja.js` | okienko „Pobrać Fasolkę?” (#instBox, style na końcu `style.css`): Android/Chrome – przycisk Pobierz wywołuje systemową instalację (beforeinstallprompt), iPhone/Safari – wskazówka „Udostępnij → Do ekranu początkowego”; nie pokazuje się w zainstalowanej aplikacji, po „Nie teraz” wraca po 3 dniach (`fasolka_inst`) |
| `js/42_zadania_dnia.js` | codzienne zadania (Q_POOL, 3 dziennie: wspinaczka/grzyby/twierdza, qEvt wołane z gry: cheese, combo, win, glfloor, glcombo, spore, wave, kill; zapis `fasolka_quests`), dymek nagrody qToast (#qToast), lista na stronie Tryby (qRender, #qWrap), kropki nowości (newDots: zakładka Tryby – nieotwarta dziś, przycisk Album – nowe czapki) |
| `js/43_kolekcje_fotobudka.js` | kolekcje czapek (HSETS, setsCheck – jednorazowy ser za pełny zestaw, `fasolka_sets`; pasek #albSets i szczegóły w Albumie), fotobudka (#photoP, przycisk w Garderobie: tło biomu, poza, zapis/udostępnienie PNG) |
| `js/44_duch_wiezy.js` | duch rekordu w Lawendowej wieży i Wiśniowym ogrodzie: ghRec (z update()), ghWin (przy wygranej, tylko pełny bieg bez wieży dnia i wyzwania), ghDraw (z draw()), zapis `fasolka_ghost` + SK |
| `js/45_podwodna_stwory.js` | Podwodna twierdza: opis stworów – przycisk `#bestBtn` pod resetem i okienko `#bestP` (style na końcu sekcji #rstBtn w `style.css`); zdrowie, pancerz, szybkość, życia, nagroda i umiejętności liczone dla bieżącej/następnej fali tymi samymi wzorami co tdSpawn (tdBestStats), teksty TD_EN_INFO, ikonki rysowane przez tdEnemy (tdBestIco); odświeżanie tdBestTick co 250 ms |
| `js/99_start.js` | uruchomienie gry i pętla loop() |
| `img/tlo_lawenda.webp` | tło z referencji – lawendowy biom (30%, paralaksa) |
| `img/tlo_wisnia.webp` | tło z referencji – wiśniowy ogród (40%, paralaksa) |
| `img/kielich.png` | grafika kielicha-platformy w lawendowym biomie |
| `img/tlo_grzyby.webp` | tło z referencji – Grzybna nieskończoność (30%, zapętlone, paralaksa) |
| `img/mini_*.webp` | małe miniaturki teł (132×132) na kartach strony Biomy w menu |
| `img/tlo_podwodna.webp` | tło z referencji – Podwodna twierdza (35%, lekki ruch) |
| `icons/fasolka-*.png` | ikony aplikacji. Przy zmianie ikony nadaj plikom **nowe nazwy** (i popraw je w `manifest.webmanifest`, `index.html`, `sw.js`) – telefony z zainstalowaną grą wtedy szybciej zauważają nową ikonę |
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
- Podwodna twierdza (BI=2) to osobny tryb: `update()` i `draw()` od razu oddają sterowanie do `updateTD()` / `drawTD()`, a dotyk i klawisze do `tdTap()` / `tdKey()`. Kod platformówki w tym biomie się nie wykonuje. Mapy projektuje się w przestrzeni 360×640 (`TD_LEVELS` w `24_podwodna_dane.js`).
- Podwodna twierdza jest w widoku 3/4 (jak w referencji): różowe podesty widziane z góry z niską ścianą skały pod spodem (tdIsle z polem top), trasa z płyt leży na podestach, zejścia między piętrami to różowe rampy ze stopniami.
- Podwodna twierdza ma wyłącznie morski motyw: zamiast trawy i liści – różowy nalot (TDC.crust), pąkle, wodorosty, korale.
- Podwodna twierdza – dodatki: moc myszki (tdMousePower, dotknięcie myszki, przycisk „Bańka!” w dolnym pasku lub M, raz na falę, wrogowie w bańce na 3 s), zapowiedź fali (tdWavePreview), pełny zwrot za wieżę sprzedaną w tej samej przerwie (tdRefund), poświata wież na 3. poziomie, żółw/płaszczka w tle (TDamb.big), refleksy na podestach, rozbłysk bramy na starcie fali, pasek zdrowia bossa w HUD, kółko odliczania ogłuszenia na wieży, przygaszone boki ekranu (tdSideShade). Dźwięki: tdSfx w `27_podwodna_sterowanie.js` (m.in. power, spl, slow, ready, nope, start, fast, win, whale).
- Zasady gry (okno `#rulesP` w `index.html`) mają dwie listy: `#rulesPlat` (platformówka) i `#rulesTD` (Podwodna twierdza); przycisk „Zasady gry” pokazuje tę dla aktualnego biomu. Przy zmianie mechaniki zaktualizuj odpowiednią listę.
- Strona menu „Dodatkowe tryby” (`.mpan.mX`, zakładka „✨ Tryby”) zbiera tryby, które nie zmieniają mapy ani nie wprowadzają nowej mechaniki (wieża dnia, wyzwanie czaszki) – każdy z krótkim opisem. Nowe takie tryby dopisuj tam, nie na stronę Graj. Biomy (w tym Podwodna twierdza i Grzybna nieskończoność) są na osobnej stronie „🗺️ Biomy”, pogrupowane według rodzaju gry.
- Nowy biom w menu: miniaturka `img/mini_<nazwa>.webp` (dopisz też do `FILES` w `sw.js`), wpis w `BIO_MINI`, `BIO_DESC` i numer w odpowiedniej grupie `BIO_GROUPS` (`09_menu_wyzwanie.js`). W czasie pauzy strona Biomy pokazuje tylko napis `#bioLock`.
- Ustawienia to okienko `#setP` (jak inne `.ovl`, na liście okienek w `08` i `14`). Sterowanie dla danego urządzenia (`#mkeys`) jest na dole okna Zasady gry.
- Wieża dnia i combo: `28_dzien_combo.js`. Modyfikatory dnia działają przez `dm("g" | "wind" | "mist" | "petal" | "bounce" | "combo")` w `update()` (`10_logika_gry.js`); poza wieżą dnia zwraca 1. Mimika: `drawMouse` woła `drawFace`, a licznik bezczynności `P.idle` liczy się na końcu `update()`.
- Podwodna twierdza – role wież (2.10.2): Kryształowa = szybkostrzelna (celuje najbliżej kryształu, słaba na pancerz, `multi` 2/3 cele od 3./5. poz.), Koralowa = moździerz (celuje w najgęstszą grupę, `kslow`), Bąbelkowa = wsparcie (wybiera niespowolnione, `bspl` pękająca bańka, `weak` +25% obrażeń), Strażnica = armata (najsilniejszy stwór, zasięg na całą mapę `TD_ALL`, wybuch `blast` – połowa obrażeń obok, `pierce` od 3., `crit` na 5.; Diamentowa iglica i Latarnia morska też mają `TD_ALL`). Wybór celu i umiejętności – `tdFire` w `25`; opisy progów to pola `lv3`/`lv5`/`lv8` w `TD_TOWERS` (lista progów TD_SKILLS w `26d`; umiejętności 8. poziomu sprawdza tdMaster), pokazywane w chmurce `tdInfoPanel` (`26d`; statystyki słowami: `tdTowerStats` w `27`). Przy zmianie balansu sprawdzaj symulacją (tdStart + tdSim w pętli), bez zrzutów ekranu.
- Podwodna twierdza – energia ◆: +1 za falę i perłopławy (tdFarm, tylko w czasie fali), limit TD_EN_MAX=20 – energię dodawaj tylko przez tdAddEn (`24`); kryształów do zbierania na mapie już nie ma. Łączenie: wieża → „Połącz” → dotknięcie sąsiedniej na tym samym poziomie (TD.merge, tdMergeNear; tdMergeAround – sąsiedzi bez względu na poziom), mutacja dostaje ten sam poziom, koszt TD_MERGE=5◆, odległość TD_MERGE_D=150. Fale: 20/25/30/35/40 (pole `waves` w TD_LEVELS). Nowe stwory: krewetka (z raka), rekin, rak pustelnik, ośmiornica (atrament TD.inks – wieże nie celują w stwory w chmurze, tdInInk; wir, miny i Latarnia trafiają), żółw (skorupa), Kraken (boss). Stwory wypuszczone w czasie trafień czekają w TD.add. Wieże od 6. poziomu rosną już tylko trochę (tdTower), mistrz ma złotą koronkę zamiast kropek. Pokonane stwory liczy `w.kills` (tdHit z parametrem src), plakietka pod wieżą: tdKillBadge w `26c` (rysuje tdSkullTag z `26d`). Mutacje rysuje tdTowerMore w `26b`.
- Grzybna nieskończoność (BI=3) to osobny tryb jak Podwodna twierdza: `update()`/`draw()` oddają sterowanie do `updateGL()`/`drawGL()`, muzyka do `glMusicTick`. Ruch i skok są wspólne (K/TK z `08_sterowanie.js`), ale na ekranie końca dotyk i klawisze idą do `glTap`/`glKey`. Świat: ziemia startowa na y = 0, w górę y maleje; piętro = numer rzędu `p.n`. Ulepszenia wiewiórki tu nie działają, nie ma sekretów ani borsuka. Tło składa się jak w innych biomach: obrazek z referencji `img/tlo_grzyby.webp` tylko w 30% + rysowane warstwy i mgiełki, żeby tło nie konkurowało z platformami (pełna widoczność obrazka była zbyt inwazyjna); pory dnia zmieniają się co GL_SKYF = 50 pięter (GL_SKY, przejście przez ostatnie 10 pięter odcinka). Każda strefa ma własną paletę i kształty wysp (`39_grzyby_strefy.js`) – kolory wysp bierz z `GLC` (podmieniane na czas rysowania), nie wpisuj na sztywno. Uwaga: `rng(małe ziarno)` daje najpierw liczbę bliską 0 – do losowania wariantów używaj `glRn`. Ser z biegu trafia do plecaka w `glOver`.
- „Mniej ruchu” (Ustawienia, `CALM` z `00_podstawy.js`, `fasolka_calm`): połowa cząsteczek w burst, bez błysku bramy TD, słabszy błysk w grzybach, spokojne combo-świat, skrzynia bez animacji, mniej płatków i nieruchome promienie. Nowe efekty z błyskami/pulsowaniem też uzależniaj od `CALM`.
- Zmiana biomu (goBiome w `09`): zasłona w kolorach biomu (BIO_GRAD) i ekran ładowania w tych samych kolorach (skrypt zaraz po `#loader` w `index.html`).
- Ekran wygranej platformówki (`#ov`) ma przycisk `#winMenu`, ekran końca TD – przycisk „☰ Menu”.
- Czapki z 7. polem = 1 w `HDB` to nagrody z trybów: Podwodnej twierdzy (TD_HATS) i Grzybnej nieskończoności (`gl_…`, GL_HATS za 100/250/500 pięter) – nie wypadają ze skrzyń ani wyzwań.
- Grzybna nieskończoność – nazwy funkcji są globalne: nowa funkcja `gl…` nie może powtórzyć istniejącej (np. `glPick` to losowanie w generatorze, rysowanie zbieranych rzeczy to `glPickDraw`).
