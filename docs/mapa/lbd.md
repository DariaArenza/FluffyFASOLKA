# Mapa kodu – Little Bean Defense (`td/`)

Osobna gra: strona `td/index.html`, kod `td/js/`, obrazy `td/img/`, czcionka `td/font/`. Pliki ładują się po kolei z `td/index.html`; nowy plik dopisz tam, w `FILES` w `sw.js` i tutaj. Silnik jest kopią Podwodnej twierdzy – plików Fasolki nie zmieniaj. Zapis w kluczach `lbd_…`.

**Porządek w kodzie:** jeden plik = jeden temat, najlepiej do ok. 500 linii. Zapis ujednolica Prettier: `npx prettier@3 --config td/.prettierrc.json --write "td/js/*.js"` (uruchom po większej zmianie). Nieużywane funkcje usuwaj, historia jest w gicie.

## Podstawa i start
| Plik | Co zawiera |
|---|---|
| `00_baza.js` | płótno, skalowanie i zastępniki rzeczy, których silnik TD (skopiowany z Fasolki) używał z innych plików Fasolki. |
| `01_pomocnicze.js` | funkcje skopiowane z Fasolki (bez zmian), których używa silnik TD (rng, rr, circ, ell i inne) |
| `99_start.js` | start, pętla loop(), dotyk i klawisze (jak js/99 i js/08 Fasolki, tylko tryb TD) |

## Dane: mapy, wieże, stwory, fale
| Plik | Co zawiera |
|---|---|
| `24_podwodna_dane.js` | dane cz. 1: barwy pyłu (TDC), energia ◆, wrogowie (stwory); wieże – 24c_niebo_wieze.js, mapy – 24b_podwodna_mapy.js, fale – 24h_niebo_fale.js Wymiar bieżącej mapy: pole w/h w TD_LEVELS (nowe mapy 960×540, stare z Fasolki 360×640) – ustawia tdStart. |
| `24a_niebo_trasa.js` | budowa trasy z zaokrąglonymi rogami i zawijasami (pętlami). |
| `24b_podwodna_mapy.js` | lista map (TD_LEVELS) z ukrytą starą mapą 1, czapki-nagrody (TD_HATS); dane pozostałych map: 28v, 24d, 24f, 32 |
| `24h_niebo_fale.js` | skład fal 1–20 (tdWave), żywioł mapy (pola `ile`, `obok`), fale specjalne (TD_THEMES), bossowie (tdBossCount, tdCrowdBoss), premia za falę (tdWaveBonus), generator losowy tdRng |
| `24i_niebo_postep.js` | zapis postępu (TDS, tdSave), trudny poziom (`TRU`, `TD.tru`, wyniki `tdWyn`, `tdTruHp`), odblokowywanie map (tdUnlFix, tdLvOpen), wieże dochodzące po kolei w pierwszej grze (`TD_ODK`, odkZamk, odkNowa, odkTick) |
| `24c_niebo_wieze.js` | wieże Kryształowa, Gromu, Wiatraczek, Altana, Podmuch, Piecyk; kolejność `TD_TORD`, `tdSkyFire`. Pozostałe wieże: 24k–24pb. |
| `24j_niebo_zywioly.js` | żywioły: `ZY`, `ZYS` (liczby), `ZY_W` (żywioł wieży), `ZY_S` (stały żywioł stwora, `zyStwora(t)`; nowego stwora dopisz), `zySklad(L, w)` (żywioły fali z częścią zdrowia), `zyFala` (główne), `zyOcena` (czy wieża dobra na falę), `zyNajlepsze`, `zyMoc(k, z)`, `zyNa(k, m)` (na co wieża mocna / słaba), `zyTraf` (mnożnik, woła tdHit), kruszenie `zyWiatr` (samo sprawdza, czy to stwór ziemi), ogień Piecyka (`piePal`, `pieTraf`, `zyTick`; pola stwora pal, palD, palW), zapowiedź i stan okienka, role wież `ROLE`, `rolaW` |
| `24k_niebo_ogien.js` | Soczewka `soc`, Lampiony `lam`, Smocze jajo `jaj`: dane, moce i działanie (`OGN_FIRE`, `ognStart`, `lamLot`, `jajGrzej`, `jajWykluj`, `smokTick`), lista wież ognia `TD_OGN`, opisy `OGN_TXT`. Ładuje się po 24j |
| `24l_niebo_woda.js` | Deszczowa `des`, Muszla `mus`, Akwarium `akw`, Bańki `ban`: dane, moce, działanie (`OGN_FIRE`, `akwLinia`, `banLot`, `banPeka`, `wodaTick`; stan `TD.fale`, `TD.banki`, pola stwora mok, mokF, mokW, ban), lista `TD_WOD`. `TD_STATY` – liczby nowych wież na chipy, kafelki i tabele (26d, 29c). Pociski `TD_LOT[k]` (24k) |
| `24m_niebo_ziemia.js` | Różana `roz`, Moździerz `moz`, Muchomor `muc`, Kret `kre`: dane, moce, działanie (`klebTick`, `bomLot`, `truj`, `trujPop`, `ziemiaTick`; stan `TD.klebki`), lista `TD_ZIE` |
| `24n_niebo_lod.js` | Śnieżna kula `kul`, Lodziarnia `gal`, Bałwanek `blw`: dane, moce, działanie (`lodTick`; stan `TD.plamy`, pola stwora sni, sniT; pocisk `snk`), `tdZa(e, t)` – gdzie stwór będzie za t s. Klucze mocy bez polskich liter |
| `24o_niebo_powietrze.js` | Sterowiec `ste` (statki w `w.lot`, cel `steCel`, szybkość `STE_SP`), Dzwonki `dzw`; `powTick` |
| `24p_niebo_grom.js` | Magnes `mag`, Słoik `slo` (ładunek `w.lad`, `sloLad` woła tdFire w 25, `SLO_R`), Cewki `cew` (`cewPary`, `cewOdl`); `gromTick` |
| `24pb_niebo_bijace.js` | wieże tylko do bicia: Studnia `stu` (`stuTraf`), Kogucik `kog`, Kamienny olbrzym `olb`; pocisk z własnym lotem `cios()` / `TD_LOT.cio`, `bijKrag`, `bijBlisko`. Ładuje się po 24p, listy TD_WOD, TD_ZIE i LAC_POW mają je u siebie |
| `24q_niebo_laczenie2.js` | połączenia wody i ziemi: `chb`, `fon`, `pia` (wiry `TD.wiry`, `wiryTick`), `ogr`; dopisuje się do TD_MIXORD. Ładuje się po 24p |
| `24r_niebo_laczenie3.js` | połączenia nowych wież lodu, powietrza i gromu: `law` (śnieżki `TD.lawy`), `zim` (`zimTraf` z tdMocPo, pole wieży zim z tdAuras), `bal` (balon w `w.bln`, `balCel`; najmocniejsza wieża obrony mieszanej, zob. `docs/td/balans.md`), `krz` (tłum `w.tl`, `tdHaste`), `plz` (nitki `w.nici`, `plzSila`), `ltw`; `laczTick`, listy `LAC_LOD`, `LAC_POW`, `LAC_GRO`, pole `sama`. Działanie w OGN_FIRE. Ładuje się po 24q |
| `24s_niebo_laczenie4.js` | łączenia pod obrażenia: Wulkan `wul`, Fajerwerki `faj`, Wodna armata `arm`, Meteoryt `met`; `TD_MIX4` (z jakich żywiołów), `LAC_ZYW`, `LAC_ZN` (podpisy składników). Ładuje się po 24r |
| `24d_niebo_mapa2.js` | mapa 2 „Ogród dmuchawców” (widok 3/4, mięta, zwrotnica): układ ozdób i brzegu (TP_M2), trasy, kręgi, fale. |
| `24e_niebo_laczenie.js` | łączenie wież (24.12.2026, pomysł z Podwodnej twierdzy w Fasolce). Nazwy składników: `lacNazwa`. Wieże z altany z „Dalekim wzrokiem”: `TD_FARMIX`, `tdMixRes`, pole `only4`. |
| `24f_niebo_mapa3.js` | mapa 3 „Wełniana Dolina” (widok 3/4, lawenda, owieczki i włóczka): trasa, układ ozdób (TP_M3), kręgi. |
| `24g_niebo_moce.js` | moce wież na poziomach 2–7 (`TD_MOCE`, `tdMoc(w, rodzaj)`), „Obie drogi naraz” na 7. poziomie (`tdObie`, woła tdLvV w 33), działanie (tdMocPrzed/Po/Pop – woła tdHit w 25; tdMocRyk, tdMocWia), gęsta chmura na kręgu (`L.chmura`, `TD.chm`, `tdChmGo`, `TD_CHM`). |

## Logika i sterowanie
| Plik | Co zawiera |
|---|---|
| `25_podwodna_logika.js` | stan gry (TD, `TD.mode`), trasy i zwrotnica, start mapy (tdStart) i fali (tdStartWave), napisy i pył, wieże i pociski, przebieg klatki (tdSim) |
| `25c_niebo_stwory_ruch.js` | logika stworów: tdSpawn, tdFoeChild, tdFoeNew, obrażenia tdHit, prędkość tdEnemySpeed, tdSlow, cofanie tdKnock, ruch i moce tdUpdEnemies / tdUpdMore, włóczka Kota (tdUpdWelna, tdUntie) |
| `25b_podwodna_akcje.js` | logika cz. 2: koniec gry i nagrody (tdEnd), akcje gracza (budowa, ulepszanie, sprzedaż, wymiana monet na energię), aura altany (tdAuras; wspólne z rysowaniem koła: `tdRngY`, `tdAuraIn`) i główna aktualizacja updateTD. |
| `27_podwodna_sterowanie.js` | dotyk i klawiatura (tdTap, tdKey), menu budowy w pierścieniach (`TD_KOLA`, `tdKola`; `m.kolo`) i ulepszeń (`tdArc`), opis w menu gry. Dźwięki – 29, muzyka – 29b. |

## Interfejs
| Plik | Co zawiera |
|---|---|
| `26_podwodna_wyglad.js` | silnik TD (skopiowany z Podwodnej twierdzy Fasolki), wygląd cz. 1: stałe interfejsu (TDUI, TDF, tdTf), kamera (TDcam, tdCamClamp/To/Drag, tdView), tło (tdBG → tdSkyBG w 28). Podwodny wygląd usunięty 6.12.2026 (jest w historii gita). |
| `26a_podwodna_dekoracje.js` | nieruchoma część mapy (tdStatic), brama i baza (tdGate, tdBase), myszka przy bazie (tdGuard). |
| `26b_podwodna_wieze_hud.js` | część 2: wieże (tdTower – podstawa, poziom, ogłuszenie; rysunki w 28h) i stwory (tdEnemy; rysunki w 28k), w tłumie jedna strzałka na żywioł (`stworyTlok`), pasy na drodze (`stworyBok`). Stałe wspólne (TDUI, TDF, TDui, tdTf) są w 26_podwodna_wyglad.js Wieża: cień, poświata od altany, rysunek z 28h (SKY_TW), kropki poziomu albo koronka mistrza, ogłuszenie |
| `26c_podwodna_hud.js` | część 3: zasięg wieży, pociski, przygaszone boki, pierwszy plan, prądy i bąbelki (tdDynamic), strzałki stworów poza ekranem (tdOffMarks), menu budowy (kłódki `uiKlodka`, plakietka `uiNowa`), główna funkcja drawTD (przyciski i ikony – 26f, paski i zapowiedź fali – 26g, ekrany – 26e) |
| `26d_podwodna_panel.js` | część 4: mała karta z opisem obok kręgu (tdInfoPanel, miejsce: tdPanelPos) Przesuwanie karty palcem: `laczNazwy`, `LACZ_H` – pasek „czemu nie da się połączyć”; `KARTA`, `KARTA_P`, kartaPos, kartaHit/Start/Ruch/Pusc (dotyk w 99_start). Kafelki łączenia: `tdKafle`, `KAF_H`, wybrany `TD.menu.kaf`, dane `info.lacz` z 27; strony karty: `m.more`, `m.dal`; przycisk „Ulepsz” na karcie: `ulep` |
| `26e_podwodna_ekrany.js` | obrazek mapy na karcie (tdMini, tdLevelPic; karta – 31c) i ekran końca gry (tdDrawEnd, kafelki tdEndTiles; wygrana: dwa duże przyciski i rząd małych). Woła je drawTD (26c). |
| `26f_niebo_ui.js` | wspólny wygląd interfejsu – płaskie tabliczki (uiPlaska, uiSlab), portret bossa (uiMedal), przyciski (tdBtn: kolory `UI_KOL`, opcje `q` – pasek postępu, `lewo`, `pole` – większe pole dotyku; wysoki lub szeroki przycisk rysuje się mniejszy, dotyk działa na całym), napis z monetą `¤` i diamentem `◆` (uiTekst), kółko z liczbą (uiKropka), ikony (uiIco, tdIco). Wygląd zmieniaj tutaj. |
| `26fb_niebo_ramka.js` | ozdoby okienek: kamienna rama (uiRama), bluszcz, kwiatki i tulipany (uiBluszcz, uiKwiat, uiTulipan), tabliczka z tytułem (uiRibbon), całe okienko (uiWindow; bez tytułu wygląda jak książka), czcionka tytułów TDFT |
| `26g_niebo_pasek.js` | paski w grze (tdHUD) – licznik żyć, monet i energii, pasek bossa, licznik fali z zapowiedzią (tdWaveBtn, tdWavePreview), prędkość, przycisk fali i „fale ruszają same” (TD_AUTO). Jednorazowy dymek „Diamenty kupisz za monety!” – tdSwapTip (zapis lbd_en_tip). Rząd przycisków pod licznikami: `UI_RZAD`, `uiRzadBtn`, `uiRzadKolo`, `uiRzadLb`, `uiPodRzad` (używają 28za, 34b, 36, 37, 38c). Wygląd tabliczek i przycisków – 26f, okienko Menu – 29d. |
| `26h_niebo_wejscie_mapy.js` | wejście na mapę: rysunki przygotowane w krainie i przy karcie mapy (`przygTick`, `przygMapa`, woła loop w 99_start) i przejazd kamery od bramy do bazy (`przejStart/Tick/Stop`, `PRZEJ_T`). |
| `28i_niebo_zasady.js` | Poradnik, w grze „Co i jak?” (24.12.2026) – jedno miejsce na informacje, zamiast osobnych Zasad, Albumu i Danych. Zakładki: Jak grać (`TD_RULES_PAGES`), Wieże i Stwory (obrazki → karta, 29c), Droga (29h). Ulepszenia mają osobne okienko (`tdDrzOpen`, 33d). `tdRulesOpen(zakładka)`, otwarta karta – `TD_RULES.card`. Krótkie opisy wież – `TD_TSHORT`. |
| `29c_niebo_dane_panel.js` | karty z liczbami w Poradniku: wieża z wyborem poziomu (`tdDataTower`, kafelki `TD_TILE`, zmiany poziomu `tdLvGain`), stwór w wybranej fali (`tdDataFoe`; na co wrażliwy: `tdFoeWrazl`; na co wieża jest mocna: `tdTowerZyw`; wspólny pasek `tdZywPasek`), „Jak liczą się obrażenia” (`tdDataCalc`). Opisy stworów `TD_FOE_TXT` i rady `TD_FOE_RADA`. |
| `29d_niebo_menu.js` | przycisk „Menu” w prawym górnym rogu (tdMenuBtn) i okienko menu (tdPauseDraw) z „Ustawieniami” (`TD_PAUSE.ust`; tdUstawDraw, VOL_KOL, tdVolWszystko). „Resetuj” zaczyna tę samą mapę od 1. fali (z potwierdzeniem; nagrody i rekordy zostają). |
| `29e_niebo_album.js` | okienka „Nowy stwór!” i „Nowe na drodze!” (kolejka `TD_ALBUM.q`, zatrzymują grę; stwory bez mocy, `TD_PROSTE`, dostają sam komunikat), ramka „Co robić” (`tdRada`) i lista stworów w Poradniku (`tdAlbumAll`: poznane w kolorze, reszta jako cienie; ostatnia strona „Na co wrażliwe” = `zyTabelaStw`, 28za). |
| `29h_niebo_odcinki.js` | opisy odcinków trasy `TD_DROGA` (nazwa, skrót, co robi, rada): zakładka „Droga”, okienko na starcie mapy z nowymi odcinkami (`tdDrogaMeet`, zapis `lbd_droga`; w pierwszej grze po fali 1 i 2 – `tdDrogaPo`, `TD.drogaPo`), dymek po dotknięciu drogi (`tdDrogaSay`). Nowy rodzaj odcinka dopisz w `TD_DROGA`, `tdDrogaNa`, `tdDrogaAt` i `DR_RYS`. |
| `29f_niebo_wejscie.js` | wejście bossa (24.12.2026). Przez mapę przesuwa się jego wielki cień, a na środku pojawia się wstążka z imieniem. TD.bossIn = {t, k} ustawia tdSpawn (25) dla pełnego bossa; czas liczy updateTD (25b). Przy CALM sama wstążka. |

## Rysowanie map (wspólne i mapy 1–2)
| Plik | Co zawiera |
|---|---|
| `28_niebo_tlo.js` | paleta SKY, niebo z chmurami w tle (tdSkyBG – obraz tła z paralaksą, wołane z tdBG w 26 zamiast podwodnego tła) i morze chmur u dołu mapy. |
| `28b_niebo_wyspy.js` | pływające wyspy (widok 3/4, flat-lay jak we wzorze) |
| `28c_niebo_droga.js` | warstwa stała mapy nieba (tdSkyStatic – woła ją tdDrawStatic w 26a zamiast podwodnej): morze chmur, wyspy (28b), skalne kolumny pod schodami, droga z kremowych płyt z zaokrąglonymi rogami, mostki tam, gdzie zawijas przecina drogę (późniejsza część trasy idzie górą), białe strzałki „>>>”, kręgi pod wieże. |
| `28d_niebo_obiekty.js` | rzeczy na drodze: wodospad („b”), wiatr („+”), gęsta chmura („-”) |
| `28n_niebo_brama_baza.js` | kremowy łuk (skyArch), portal wejścia (tdSkyGate), baza z kryształem (tdSkyBase) |
| `28e_niebo_ozdoby.js` | ozdoby, część 1. Same rysunki; rozstawienie w scenach – pole sky.deco mapy. |
| `28f_niebo_ozdoby_b.js` | ozdoby, część 2 (dalszy ciąg 28e): ruiny, altana, kryształy, balon oraz rozstawienie z pola sky.deco mapy. |
| `28g_niebo_zycie.js` | mapa nieba: życie na mapie i czytelność (7.12.2026) |
| `28m_niebo_ozdoby2.js` | mapa 2 „Ogród dmuchawców”: dmuchawce (paleta DM, funkcje dm…), rodzaje „dm…” w SKY_DECO (28f), obrazki zapamiętane raz (dmSprite) i nasionka płynące z wiatrem (dmDrift). |
| `28o_niebo_ozdoby3.js` | mapa 2: paleta roślin DN (barwy stylu podmienia tpUstaw, 28q) i kwiatek dnBlossom. |
| `28q_niebo_uklad3.js` | mapy w widoku 3/4: barwy stylów (TP_ST) i ustawienie bieżącej mapy (TP – układ, TS – barwy; tpUstaw, same barwy – tpBarwy). |
| `28r_niebo_zgory.js` | mapy w widoku 3/4 (wspólne dla wszystkich): teren z góry, budowle i rośliny lekko od przodu. |
| `28s_niebo_ozdoby4.js` | mapa 2: ozdoby zaprojektowane pod widok 3/4 (podstawy i dachy to elipsy, światło z lewej u góry). |
| `28t_niebo_droga3.js` | mapy w widoku 3/4: nawierzchnia drogi, która mówi, co się dzieje, i kaskada. |
| `28u_niebo_ruch3.js` | mapy w widoku 3/4: ruch wody i ozdób (woła skyTopDyn w 28r, przed stworami). |
| `28v_niebo_mapa1.js` | nowa mapa 1 „Wietrzna łąka” (stara nazywała się „Podniebne wyspy”) w widoku 3/4 (jedno duże pole, styl laka – zieleń pierwotnej mapy 1): układ, trasa, kręgi. |
| `28w_niebo_ozdoby5.js` | mapa 1, ozdoby cz. 1 (wiatrak, balon, łuk, kryształy): pod widok 3/4 (jak 28s: elipsy w podstawach, światło z lewej u góry, barwy z OZ i TS). |
| `28wb_niebo_ozdoby5b.js` | mapa 1, ozdoby cz. 2: tulipany, wiatraczki, płotek; tu ozdoby z obu części trafiają do SKY_DECO, DM_SH (cienie) i TP_RUCH (ruch). |
| `28x_niebo_zwrotnica.js` | rysunek zwrotnicy (tdDrawFork, woła tdDynamic w 26c). Obraca się sama po każdej fali – tdForkTurn w 25 (fale nieparzyste górą, parzyste dołem). |
| `28y_niebo_zwierzaki.js` | mapy 3/4: drobne życie na planszy – motyle (mapa 1) i ważka nad kaskadą (mapa 2). |

## Rysunki wież i stworów
| Plik | Co zawiera |
|---|---|
| `28h_niebo_wieze_rys.js` | rysunki wież lokacji (krok 5, część 2). Altana, Podmuch i mapa SKY_TW – 28j_niebo_wieze_rys_b.js. |
| `28j_niebo_wieze_rys_b.js` | rysunki wież cz. 2 – Altana i Podmuch, powiększenie SKY_TW_K i mapa SKY_TW (klucz wieży → rysunek). Część 1 (pomocnicze, Kryształowa, Gromu, Wiatraczek) – 28h_niebo_wieze_rys.js. |
| `28k_niebo_stwory.js` | rysunki stworów nieba (SKY_EN, wołane z tdEnemy w 26b po przesunięciu ctx do środka stwora; wszystkie patrzą w prawo) i znaki ich stanu: podmuch, spowolnienie, mgła, obłok myszki, grzmot. Dane stworów – TD_EN w 24. |
| `28l_niebo_stwory2.js` | stwory z 24.12.2026 (dopisane do SKY_EN z 28k, POP_MAX i SKY_POP z 28z) |
| `28p_niebo_laczenie_rys.js` | rysunki połączonych wież (SKY_TW: bur, tra, lod, cyk, swi, mlo, dal – dane w 24e), nowe efekty na mapie (SKY_RING, woła tdDrawShots w 26c) i ikonka „Połącz” (uiMixIco). |
| `28za_niebo_zywioly_rys.js` | rysunki żywiołów: znaczki `zyIko` (z obwódką `zyZnak`), strzałki `zyStrzalka`, znaki na stworze `zyStwor`, pierścień pod wieżą `zyPierscien`, pierścienie menu budowy `zyMenu`, znaczki ról `rolaIko` i `rolaPlak`, baner, okienko „Żywioły” (`zyOknoDraw`: koło `zyKolo`, tabela `zyTabela`, widok w `TD_ZYW.wid`, przycisk `zyKoloBtn`), encyklopedia `zyTabelaStw`, domena na karcie stwora `zyDomena`, `zyWrazlTxt` („Nowy stwór!”). Ładuje się po 28p |
| `28zj_niebo_piecyk_rys.js` | rysunki pie, mie, gej (SKY_TW), żar na mapie `skyZar`, efekty iskra, zion, para. Ładuje się zaraz po 28za |
| `28zb_niebo_ogien_rys.js` | rysunki soc, lam, jaj (SKY_TW), promień `socPromien`, lampion w locie `lamRys`, smoczek `smokRys`; pociski rysuje `TD_LOT_RYS[k]` |
| `28zc_niebo_woda_rys.js` | rysunki wież wody (SKY_TW), pędzle wspólne z ziemią (`WZ`, `wzWieza`, `WZ_PAL`), fala `falaRys`, bańka `banStwor`, krople na stworze `mokStwor`, efekty SKY_RING desz, stru, pluk, banl |
| `28zd_niebo_ziemia_rys.js` | rysunki wież ziemi, kłębki `klebRys`, bomba, trucizna `truStwor`, efekty SKY_RING kolc, bum, zaro, kret. Ładuje się po 28zc |
| `28ze_niebo_lod_rys.js` | rysunki kul, gal, blw; plamy `plamyRys`, śnieg na stworze `sniStwor`, `naMapie(w)` (czy to wieża na mapie, nie obrazek w menu); efekty zamc, bryl, sopl |
| `28zf_niebo_powietrze_grom_rys.js` | rysunki ste (statki w locie `steRys`), dzw, mag, slo, cew (łuki `cewRys`, `groLuk`); efekty piach, dzwk, magn, ladu, luk, spad |
| `28zg_niebo_laczenie2_rys.js` | rysunki chb, fon, pia, ogr, wiry `wiryRys`; efekty tryk, pnac |
| `28zh_niebo_laczenie3_rys.js` | rysunki law, zim, bal, krz, plz, ltw; na mapie śnieżki `lawRys`, balony, nitki i płatek szronu `balRys`; efekty mrozk, poryw. Ładuje się po 28zg |
| `28zi_niebo_bijace_rys.js` | rysunki stu, kog, wul, faj, arm, met; pociski `CIO_RYS`, ślady uderzeń chlu, groc, lup, lawa, isky, strz; pomocnicze `bj…`. Ładuje się po 28zh |
| `28zk_niebo_olbrzym_rys.js` | Kamienny olbrzym `olb`: barwy `GOLP`, głaz `golGlaz` (kształty `GOLF`), głaz w rękach `golRzut`, barwy `GOLK` (też pocisk w 28zi). Ładuje się po 28zi |
| `28zl_niebo_poziomy_rys.js` | po czym poznać poziom: liście, korona i gwiazdki (`pozOdznaka`, z pamięci `dmSprite`; tdTower woła dwa razy: wieniec `pozWieniec` pod wieżą, `pozKorona` nad nią), znaki dróg `ZNAKI`/`pozZnak`, cień `pozCien`, poświata `pozPoswiata` (oba pod wieżami, woła 26c; gotowy obrazek na grupę wież w `POZ_PL`, sam rysunek w `pozBlask`), iskierki. Przedrostek `wi…` jest zajęty przez wiatr |
| `28zm_niebo_podstawy_rys.js` | podstawy kry, grom, pod, moz, des, roz (`TW_BAZA[k](lv, t)`); woła 28h, 28j i `wzDol` (28zc) |
| `28zn_niebo_ruch_wiez.js` | wspólny ruch wież: `ruch(w)` (zamach, czas po strzale, kąt do celu; zegar `RCH_T` dodaje `tdSim`), pomocniki `rE`, `rBack`, `rNowy`, `rTrwa`, `rCios`, `rStr`, `rAn`, miejsce wylotu na mapie `rchPkt`/`rchPktS`/`rchMix`, przesunięcie obrazka pocisku `rchLot`, odłamek `krOdlamek`, iskierki Altany `rchAltana`; efekty alts, wirk, klab, smug, platk, chlus. Stan w `WeakMap`, nie w wieży (zapis gry) |
| `28z_niebo_znikanie.js` | jak znika pokonany stwór (rings k: "pop", dodaje tdHit w 25, rysuje tdDrawShots w 26c). |

## Kraina Wiatru – ekran wyboru map i ramka
| Plik | Co zawiera |
|---|---|
| `31_kraina_rysunek.js` | rysunki krainy cz. 1: taras (krLad), chmury (krChmura, krOblok, krZwiewna), schody, ścieżka, włóczka |
| `31e_kraina_budowle.js` | budowle ekranu krainy: pałac (krPalac), wieża burzowa (krWiezaB), latawce, domek, pomost |
| `31b_kraina_wiatru.js` | układ krainy 1920×540: punkty map `KR_M` (nowa mapa: dopisz jej `lv`), obłoczki zamkniętych map (`ch`), tarasy i ozdoby. Dwie nieruchome warstwy: krTyl i krPrzod. |
| `31c_kraina_ekran.js` | ekran (krRysuj, woła drawTD w 26c): warstwy z pamięci (krWarstwy), ruch (krRuch), punkty, karta mapy (krKarta), rozsuwanie obłoczków (`TDS.kr` – ile otwartych map gracz widział), dotyk i klawisze. Przycisk „Kraina Snu” otwiera kartę Wełnianej Doliny. |
| `31d_kraina_ramka.js` | ramka z chmur (krRamka) na ekranie krainy i dookoła map z polem `sky.ramka` = lista miejsc, gdzie ma być cieńsza (`[x, y, promień, ile razy]`). Sama omija drogę, kręgi, bramę, bazę i myszkę (krPrzeszkody). Po bokach widok sięga o `KR_RM` dalej (tdCamClamp, 26). |

## Dźwięk i przeloty
| Plik | Co zawiera |
|---|---|
| `29_niebo_dzwiek.js` | silnik dźwięku (lbdAudio, noteAt, noiseHit) i odgłosy gry (tdSfx). Cztery głośności: mus, sfx, wia (każdy szum otoczenia, `SFX_WIA`), amb (tło i nuty zjawisk, `SFX_AMB`). Każda nuta i szum są liczone raz (`LBD_BUF`, lbdBuf) i odtwarzane; nie wracaj do generatorów na żywo, bo telefon trzeszczy. Pomiar: `node docs/narzedzia/lbd_dzwiek.js`. |
| `29b_niebo_muzyka.js` | podniebna muzyka z warstwami (menu, budowa, fala, boss) – melodie w LBD_SONGS, numer melodii ma mapa w polu „song” (bez pola gra nr 0, Wiatraczkowa karuzela – wybór użytkowniczki 23.12.2026), ekran wyboru map – LBD_MENU_SONG. |
| `29g_niebo_przeloty.js` | mapy 3/4: od czasu do czasu coś przelatuje – cień chmury, klucz ptaków, chmurka przy brzegu. |

## Mapa 3 „Wełniana Dolina”
| Plik | Co zawiera |
|---|---|
| `30_welna_owce.js` | mapa 3 „Wełniana Dolina”: wspólne cegiełki (loczek, kwiatek, obłoczek), owce i oczko wodne. |
| `30b_welna_domek.js` | mapa 3 „Wełniana Dolina”: Domek z wełny (SKY_DECO.chata) i jego części: kopuła z włóczki, mur, okna, dziergany brzeg dachu. |
| `30c_welna_droga.js` | mapa 3 „Wełniana Dolina”: ziemia i nowe odcinki drogi (senne kafelki, dywanik z włóczki). |
| `30d_welna_ruch.js` | mapa 3 „Wełniana Dolina”: ruch oczka, owiec i dymu z komina (woła skyTopDyn w 28u, przed stworami). |
| `30e_welna_ozdoby.js` | mapa 3 „Wełniana Dolina”: mniejsze ozdoby (SKY_DECO): kłębek z nitką, grzybki, drzewka z loczków, dzwonki, latarnia na lasce, płotek z włóczki, kwiaty-pompony, krzewy z loczków i z jagódkami. Każda rysuje wokół (0,0) = środek podstawy. Ustawienie – TP_M3 (24f). |
| `30f_welna_owczarnia.js` | mapa 3 „Wełniana Dolina”: owczarnia u góry, obok Domku (SKY_DECO.owczarnia, ok. 132 × 122). |
| `30g_welna_sen.js` | mapa 3 „Wełniana Dolina”: rysunki działania nowych odcinków drogi – „z z z” przy sennych kręgach (weSenne, woła tdDynamic w 26c; weZzz też na karcie wieży, 26d) i kubraczek z włóczki na stworze (weKubraczek, woła tdEnemy w 26b). |
| `30h_welna_kot.js` | boss mapy 3 Kot Kłębuś: rysunek (SKY_EN.kot, weMotek – kłębek z nitek, WE_KOT_K – powiększenie), włóczka na wieży (weOplot, woła tdTower w 26b), lecące kłębki i znak dotknięcia (weWelna, woła 26c), rozplątanie (SKY_RING.wel), znikanie (SKY_POP.kot). Ładuje się po 28l. Działanie: `weln` w TD_EN (24), tdWelCel / tdUpdWelna / tdUntie (25), dotknięcie w tdTap (27); w.wel – ile s wieża jest jeszcze oplątana. |

## Mapa „Burzowa przełęcz” (mapa 3 Krainy Wiatru, numer 3 w TD_LEVELS)
| Plik | Co zawiera |
|---|---|
| `32_burza_mapa.js` | barwy (TP_ST.burzaM), układ ozdób (TP_BU), trasa (buTrasa), kręgi, fale i zmienny wiatr: `TD.wiatr`, buWiatrUpd (woła tdSim, 25), buWiatrK (prędkość na płytach „w”, tdEnemySpeed), `BU_W` do rysowania. Co ile sekund wiatr się odwraca – pole mapy `wiatr`. |
| `32b_burza_gory.js` | góry ulepione z jednej bryły (liczone raz, ok. 0,6 s na komputerze, po kawałku: buGoryKrok; buBryla kończy od razu), dalekie szczyty, potok, kałuże, snop światła, liście, zwisające pędy. |
| `32c_burza_ozdoby.js` | ozdoby cz. 1: latarnia, skalne okno z dzwonkami, łapacz piorunów, błyskawice |
| `32f_burza_ozdoby2.js` | ozdoby cz. 2: parasol, drzewo na wietrze (42 klatki korony w pamięci BU_DRZ), pień, słój, rękaw, schodki; wpis wszystkich do SKY_DECO |
| `32d_burza_ruch.js` | ruch: smugi wiatru, woda, ozdoby (TP_RUCH), deszcz, burzowe chmury nad ramką (`sky.ramkaPo`), pioruny co BU_PIO sekund w trzy cele (tylko obraz); ziemia i płyty (TP_WLASNE.burzaM, tu też nowe warstwy `powietrze` i `nad`). |
| `32e_kraina_brama.js` | brama (wir w chmurach) i baza (okruch Kryształowego Serca) wszystkich map Krainy Wiatru – wołają je tdGate i tdBase (26a), gdy mapa jest w KR_M (buKraina). Lampki na stopniu = wygrane mapy krainy (buOkruchy). Wełniana Dolina i stara mapa 1 mają nadal rysunki z 28d. |

## Fale 21–100, mroczne stwory i Ulepszenia
| Plik | Co zawiera |
|---|---|
| `33_fale100.js` | zasady wyzwania „100 fal” (ładuje się przed 25): kto i od której fali dochodzi (TD_MROK, TD_NOWE, tdRodz, tdFarFoe), skład fali (tdWaveFar), zdrowie (TD_FAR_HP, tdInfHp) i prędkość (tdSpMul), moce nowych stworów (tdFarMoce, tdTarHit, tdFaza), poziomy wież 5–7 (`w.rk` 0–3, TD_RK, TD_RK_COST, tdRkUp, tdRkBuy; liczby wieży – tdLvV), wygrana w setnej fali (tdFarWin, zapis `TDS.w100`). |
| `33b_mroczne.js` | mroczne wersje stworów: te same rysunki przebarwione na osobnym płótnie, wspólnym dla rodzaju (mrKol, mrRys). |
| `33c_nowe_stwory.js` | rysunki: kom Kometka, zol Tęczowy żółw, cma Księżycowa ćma, zuk Meteorowy żuk, smo Nocny Smok; tęczowa tarcza (skyEnTar). |
| `33d_gwiazdki.js` | drzewko stałych Ulepszeń za gwiazdki: TD_DRZ (12 gałęzi po 4 na dwóch stronach – `TD_DRZW.str`; `st: 1` = strona „Żywioły”: ogn, wod, zie, mro, pow, prd; żywioł gałęzi – `DRZ_ZYW`, `drzZywiol`; `s` – krótka nazwa kolumny, `drzRod` – czy wieża należy do gałęzi), TD_DRZ_COST, tdDrz(id) – czy kupione (np. „kry2”), okienko tdDrzDraw i zakładka Poradnika (wspólna treść tdDrzTresc; w trakcie mapy można kupować, nie oddawać). Na dole działanie: drzTraf, drzStrzal, drzWia, drzTick, drzNapiwek, tdCena/tdGratis (cena budowy), tdGromHop/tdGromJump/tdWiaLast/tdKbMax. Reszta użyć: 25 (tdStart, tdKnock, tdArmDmg, tarcza), 25b (tdBuild, tdAuras, tdMousePower), 33 (tdLvV) |
| `33e_zapis.js` | zapis trwającej gry, jeden na mapę i poziom trudności (`lbd_gra`, klucz `tdGraK`): tdGraSave, tdGraTick (woła updateTD), tdGraGo – wczytanie, tdGraDel – po porażce, tdGra(lv) – zapis mapy. Pola stanu: TD_GRA_POLA. |
| `33f_ulepszenia_ikony.js` | 48 ikonek drzewka: DRZ_IKO, drzIko(id, x, y, skala, kolor, tło) |
| `34_tempo.js` | krótsze fale: szybkość i zdrowie stworów przeliczone przy starcie (powolne przyspieszone najbardziej; **liczby w 24 i 33 to wartości sprzed przeliczenia**), tdOkno/tdScisk – kolejka ściśnięta do ok. 18–24 s i bossowie w środku fali, tdSpiesz – ostatnie stwory przyspieszają, tdWezwij – następna fala przed czasem (klawisz N), tdPoFali – premia za falę |
| `34b_karty.js` | karty nagród: TD_KART (25 stałych i 3 „od razu”), kar(id) – czy gracz ma kartę, kartNal – po których falach, kartOferta (losowanie z ziarna TD.kartS), kartBierz, działanie (kartTraf, kartPop, kartSpawn, kartFala, kartPoFali, kartBaza, kartTick, kartAuras), okienka kartDraw i kartTwojeDraw. Czekający wybór zatrzymuje grę |
| `34c_karty_ikony.js` | ikonki kart (DRZ_IKO, przedrostek `k_`) i ikonka przycisku UI_ICO.karty |
| `34d_moc_myszki.js` | „Obłok”, celowana moc myszki: TD.obl – naładowanie (1 = gotowy, zapisywane w 33e), oblNa – ile stworów na jedno uderzenie, oblLad (woła tdHit), celowanie TD.cel: oblCeluj / oblWskaz / oblPusc / oblAnuluj / oblKey, oblUderz(x, y) → TD.spad → oblTraf. Rysunki: krąg, spadający obłok, SKY_RING.obl, pasek pod myszką (oblMysz), przycisk (oblBtn). Stałe na górze: OBL_R zasięg, OBL_S / OBL_SB postój stwora / bossa, OBL_D / OBL_DB zabrane zdrowie. Dotyk – 99_start (OBL_P) |
| `34e_karty_mapa.js` | znaki kart nagród na mapie: `miodRys` (miód na ostatniej ćwiartce drogi, `MIOD_A` krycie; obrazek zapamiętany w `MIOD_C`), `kartBrama` (chmurki nad bramą: „Zimny prysznic”, „Umowa z burzą”), `kartBazaRys` (`KART_BAZA`, przesunięcie na mapie `KART_BAZA_X`), `kartZlotyRys` (złoty stwór), `kartGwiazda` (`w.gwi`), `kartObloczek` (przycisk „Obłok”), `kartWiezyTxt` – akapit „Z kart: …” na karcie wieży. Nowa mapa: dopisz `KART_BAZA_X` |
| `35_zjawiska.js` | zjawiska map (pole mapy `zjaw`: "podmuch", "puch", "sen" albo null) i tło dźwiękowe. Stałe `ZJ`, stan `TD.zja`, zegar zjTick (woła tdSim, 25), wpływ na grę: zjSpeed, zjUnies (`e.pch` – stwór niesiony puchem), zjSenK; rysunki zjZiemia (28u) i zjGora (26c), ruch ozdób zjKat, zjPuchS, zjSpi, zjWdech, zjLatarnia. Dźwięk: tło `ZJ_TLO` według stylu mapy i zjTlo (woła loop, 99), grzmot z piorunem |
| `35b_zlap_wiatr.js` | „Złap wiatr!” (próba, tylko `zjaw: "podmuch"`): stałe `WI`, celowanie `TD.wce` (wiCeluj, wiOd / wiDo / wiPusc, wiAnuluj, wiKey – klawisz W i strzałki), wiDmuchnij(k) → `TD.zja.kier`, wiRuch(e, k) – w którą stronę i jak mocno wiatr rusza stwora, wiPchaj (woła zjTick, 35), rysunki wiRysuj (26c), wiObrot, przycisk wiBtn i podpowiedź wiPodp (26g). Dotyk – 99_start (WI_P) |
| `36_uczenie.js` | „Stwory się uczą” (próba, fale 21+): `TD.ucz` – znany rodzaj wieży, `TD.szk` – obrażenia od ostatniej nauki (oba w zapisie), `TD.szkF` – z trwającej fali; uczTraf i uczLicz (woła tdHit), uczPoFali (tdPoFali), uczTick (updateTD), okienko uczOkno / uczOknoDraw (`TD_UCZW`), tabliczka uczBtn, tarcze uczWieze i uczZnak. Stałe `UCZ`, uczIle i `WI_DAL` są w 33, bo używa ich Poradnik |
| `37_premie.js` | Co wzmacnia wieżę i ile zadała obrażeń: `prDodaj` (zgłaszają tdAuras i kartAuras), `prLista` (premie na kartę), `prKafel` (liczby „8→10”), `prZnaki` (plakietki „Szybciej”, „Mocniej” na karcie), `prMapa` (liczby pod wieżami po fali), `prTraf` (woła tdHit) – `w.obrF/obrW` obrażenia w fali i w grze, `w.pomF/pomW` pomoc innym; okienko „Obrażenia wież” `TD_OBRW`, `prBtn` |
| `38_kupiec.js` | Wędrowny kupiec, działanie: liczby `KUP`, towary `KUP_T`, `kupFala` (po których falach), `kupOferta` (losowana raz, w zapisie), `kupCena`, `kupBierz(id, p)`, miejsca na mapach `KUP_M` (nowa mapa musi mieć swoje), `kupTick`. Stan `TD.kup`, kocD / kocN, bocD, mglaD, drogW / drogZ, farba w wieży `w.farZ / farD` (`zyWM(w)` – żywioły wieży razem z farbą, `kupPolacz` przy łączeniu). Wołają go 24j (żywioł fali), 25c (`kupKoc`), 25 (`kupBocian`), 36 (mgła), 34 (po fali kupca nie ma wzywania następnej przed czasem) |
| `38b_kupiec_rys.js` | rysunki kupca: jeż, kram, obłok (`kupRys`, `kupMapa`), towary `kupTowar`, bocian `bocRys` |
| `38c_kupiec_okno.js` | okienko kramu `KUP_O` (`kupOknoDraw`, `kupKartaRys`), „Co robić” za pierwszym razem (zapis `lbd_kup`), wybór wieży do farby (`kupFarbaTap`), przycisk „Kupiec” i znaczki działających towarów `kupPasek`, klawisz E, strona w Poradniku |

- Narzędzia w `docs/narzedzia/` (nie ładują się w grze): `lbd_napisy.js` (szuka napisów wystających z pól i okienek, ok. 1 min), `lbd_symulacja.js` z `lbd_automat.js` (balans; `max` – do której fali), `lbd_szkice_*.js` (szkice wież).
- Prędkość gry: TD_SPD i tdSpeedNext (26g). Fale 1–20 liczy tdWave (24h); `TD.inf` włącza zasady z 33.

- Kolejność map w krainie (i przycisk „Następna mapa” po wygranej, krNast w 31c) bierze się z KR_M, nie z numerów w TD_LEVELS; numerów nie zmieniaj, bo zapis gracza trzyma według nich wyniki.
- Prośba „Połóż telefon bokiem”: `#obroc` w `td/index.html`, lbdObroc w `99_start.js`. Dźwięk: próba od razu po wczytaniu, potem pierwsze dotknięcie; `navigator.audioSession = "playback"`, żeby iPhone z wyciszeniem też grał (29).
