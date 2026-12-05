# Mapa kodu – RPG „Mysia Wyprawa” (beta, folder `rpg/`)

Część mapy kodu z `CLAUDE.md`. Projekt gry: `docs/rpg_mysz_projekt.txt` (zasady bezpieczeństwa – sekcja 28, model walki – 32, Poligon v1 – 33).
RPG to osobna strona `rpg/index.html` – startuje w Mysiej Osadzie (baza), z niej: mapa wyprawy, Sala Bohaterów, Kuźnia, Poligon (sekcja 34). Studnia i nowi bohaterowie – sekcja 35, Mysia Szkoła – 36, Kramik i bohaterowie Orzeszek/Lawendka/Parmezan – 37. Fasolka nie wczytuje jej plików, a jedynym połączeniem jest przycisk „Poligon walki” w zakładce Beta (`index.html`). Pliki RPG **nie** trafiają do `FILES` w `sw.js`.

## Pliki
| Plik | Co zawiera |
|---|---|
| `rpg/index.html` | Ekrany wyprawy: `#ekOsada` (budynki `#budynki`), `#ekMapa` (`#mapa`), `#ekSala`, `#ekKuznia`, `#ekSzkola` (Mysia Szkoła), `#ekKramik` (Kramik), okienko lokacji `#okLok`, karta bohatera `#okKarta`, TYMCZASOWE zasady dla testerów `#okZasady` (statyczny tekst – aktualizuj przy zmianie mechaniki); Poligon: ekran wyboru `#ekWybor` (linie, lider ★, grupa wrogów, symulacja), ekran walki `#ekWalka` (canvas `#pole`, karty drużyny `#karty`, przyciski `.ster`), okienka `#okLog` (dziennik), `#okWynik` |
| `rpg/rpg.css` | Własne style RPG (niezależne od Fasolki) |
| `rpg/js/00_bohaterowie.js` | RPG_STROJ (liczby do strojenia: energia, pasek super, limit rund, krytyk, Lepki, mnożniki wrogów `wrogHp`/`wrogAtk`), RPG_BOH (5 startowych: statystyki, futro, linia, `kind` wrecz/dal, umiejętności p/1/2/pas/s z kosztami i opisami), RPG_BOH_LISTA, RPG_STATUS (nazwy i ikonki), RPG_ZLE (kolejność oczyszczania) |
| `rpg/js/01_wrogowie.js` | TYMCZASOWI wrogowie testowi RPG_WROG (Żuk, Komar, Mglarz-pomocnik, boss Ropucha; każdy: atak + 1 umiejętność `um.fn`) i grupy RPG_GRUPY / RPG_GRUPY_LISTA |
| `rpg/js/02_kampania.js` | RPG_KAMP_STROJ (liczby wyprawy: XP, monety, siła wrogów `wrogBaza`/`wrogPoz`, Kuźnia), RPG_KUZNIA (broń, strój), RPG_LOK – 9 lokacji okolic Osady (poz, sila, kr, sklad; ostatnia = boss) |
| `rpg/js/03_bohaterowie_studnia.js` | RPG_RZ (rzadkości i szanse), 9 bohaterów ze Studni w RPG_BOH (okruszka, kminek, guzik, szalwia, cynamon, selenka, orzeszek, lawendka, parmezan; `rz`, `wyglad`), startowi dostają `rz: "Z"`, `kamp: 1`; RPG_STUDNIA_PULA (wg rzadkości), RPG_STUDNIA_LISTA, RPG_WSZYSCY, status `sila` (Atak+), RPG_STUDNIA_STROJ (ceny, gwarancje, Znaczki, koszty rang, fragmenty, Kramik `kramikZa`/`kramikMonety`) |
| `rpg/js/10_walka.js` | Silnik walki bez rysowania: wRng (ziarno), wStworz(cfg) → stan B (h.mn, cfg.grupaDef, cfg.wrogMn – wMnoz), oś czasu wKolejny/wPodglad/wInterwal/wSzybkosc, cele wOsiagalni/wCel (C6, D3), wAtak (unik, krytyk, pasywne, kontra Bruna), wZadaj (tarcza, energia za cios raz na akcję, śmierć, Troskliwa łapka), wLecz, wTarcza, wStatus (bez sumowania, spowolnienie przelicza czas), wOczysc, wKrok (1 akcja albo super), wTura (trucizna, leczenie w czasie, odliczanie, zamrożenie + odporność), wTuraBohatera, wAutoUm (auto: na zmianę um. 1 i 2), wTuraWroga, wSuperGotowa/wSuper, wKoniec, wUstawCel, wZakolejkuj |
| `rpg/js/12_umiejetnosci.js` | RPG_UM: działanie umiejętności każdego bohatera (p, 1, 2, s) i warunki trybu auto ok1/ok2; wCelDowolny |
| `rpg/js/12b_umiejetnosci_studnia.js` | RPG_UM dla bohaterów ze Studni (Object.assign), wPrzodWrogow, wTylWrogow, wUkojenie (pasywna Lawendki), wDodajEn, wZiel (pasywna Szałwii) |
| `rpg/js/13_symulacja.js` | wWalkaDoKonca, wSymuluj(cfg, n) – n walk bez rysowania, wSymTekst – tabela wyników, wPrognoza(cfg, n) – % wygranych + werdykt (prognoza na Poligonie) |
| `rpg/js/15_postep.js` | Postęp wyprawy bez DOM (stan O, klucz `fasolka_rpg_wyprawa`): oNowy/oWczytaj/oZapisz, oXpDo, oMn (poziom + Kuźnia), oWrogMn, oCfg(S, lok) → cfg walki, oDodajXp (limit poziomu), oNagroda (XP, monety, kryształki za 1. zwycięstwo, odblokowanie), oKoszt/oUlepsz. S.druzyna (5 id), S.boh[id] {poz, xp, bron, stroj, gw ★, fr fragmenty}, S.rez (Rezerwa XP), S.st (licznik Studni); oBohNowy; Mysia Szkoła: oProgSzkoly (poz. 5. najlepszego), oXpDoPoz, oKosztSzkoly(S, id, "1"/"max"), oSzkol; oMn liczy rangę, oCfg daje `pelna` (★5) i `tani1` (★3) |
| `rpg/js/16_studnia.js` | Studnia bez DOM: sRzLos, sPula, sJedno (gwarancje), sDodaj (nowy / 10 fragmentów), sPrzywolaj(S, 1/10, rng), sZnaczki, sKosztRangi/sAwansRangi/sNagrodaRangi; Kramik: sDoPiatej, sNadmiar (ponad koszt do ★5), sKramikCele, sKramik(S, id, cel/"monety") |
| `rpg/js/21_rysowanie.js` | Canvas: pRozmiar, pPoz (pozycje: drużyna z lewej, wrogowie z prawej), pRysuj (pasek kolejki 8 ruchów, fasolki-zastępniki pFasolka, paski HP/tarczy, statusy, cel drużyny, unoszące się liczby pFloat), pDodajZdarzenia, pKtoPod (dotknięcie wroga) |
| `rpg/js/20_poligon.js` | Stan ekranu P, zapis ustawień `fasolka_rpg_poligon`, pWybor, pPrognoza/pProgPokaz (200 walk auto, z opóźnieniem 250 ms), pSymulacja, pStart, karty bohaterów pKarty/pKartyOdswiez, pWynik, pPokazLog, pętla pPetla (P_KROK s na akcję × tempo), ⏭ btPomin (wynik od razu), pInit. `P.lok` = nr lokacji wyprawy (null = Poligon) – wtedy pStart bierze oCfg, a pWynik dolicza nagrodę |
| `rpg/js/22_osada.js` | Ekrany wyprawy: oEkran(id) (przełącza `.ekran`, portfel), oOsada, oMapa, oLokacja (okienko z prognozą, Walcz → P.lok), oNagrodaTekst (do okienka wyniku), oSala (drużyna +/−, Rezerwa, ★+), oKarta (okienko `#okKarta`), oKuznia, oSzkola (Rezerwa XP → bohaterowie poniżej progu), oKramik (nadmiar fragmentów, cel `oKramCel`), oInit |
| `rpg/js/23_studnia.js` | Ekran `#ekStudnia`: sEkran (szanse, liczniki, przyciski, pula ze Znaczkami), sPokaz (wyniki przywołania + podpowiedź `.studRada` przy nowym bohaterze) |
| `rpg/test/wyprawa.js` | Symulacja całej wyprawy: `node rpg/test/wyprawa.js [graczy] [x = bez Kuźni]`; strojenie: `STROJ='{wrogPoz:0.12}' node …` |
| `rpg/test/studnia.js` | `node rpg/test/studnia.js [kuźnia 0–5]` – szanse i gwarancje Studni + porównanie drużyn z nowymi bohaterami |
| `rpg/test/symulacja.js` | Symulacja w konsoli: `node rpg/test/symulacja.js [n] [grupa] [lider]`, `node rpg/test/symulacja.js log [grupa]` – jedna walka z dziennikiem |

## Szybkie odnośniki
- Kolejność skryptów: 00, 01, 02, 03, 10, 12, 12b, 13, 15, 16, 21, 20, 23, 22 (20 uruchamia pInit, 22 – oInit i ekran Osady). Silnik (00–13) nie dotyka DOM – działa też w node (`rpg/test/symulacja.js` wczytuje te same pliki).
- Nowy bohater: startowy – RPG_BOH + RPG_BOH_LISTA; ze Studni – wpis w 03 (`rz`) + RPG_STUDNIA_PULA/LISTA, działanie w 12b; koszt umiejętności zawsze przez wKoszt(u, k) (★3); pasywne z liczbami są w silniku (wAtak, wZadaj, wUnik) – szukaj po `u.typ ===`.
- Nowy wróg: wpis w RPG_WROG (um.fn używa wCel/wAtak/wStatus) i grupa w RPG_GRUPY.
- Nowa lokacja: wpis w RPG_LOK (kolejność = kolejność odblokowania); strojenie `sila` + `node rpg/test/wyprawa.js`.
- Funkcje silnika mają przedrostek `w…`, ekranu walki `p…`, wyprawy `o…`; dane `RPG_…`. Zapis tylko pod kluczami `fasolka_rpg_…`.
- Balans: najpierw `node rpg/test/symulacja.js`, potem gra na Poligonie.
