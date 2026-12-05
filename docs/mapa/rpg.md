# Mapa kodu – RPG „Mysia Wyprawa” (beta, folder `rpg/`)

Część mapy kodu z `CLAUDE.md`. Projekt gry: `docs/rpg_mysz_projekt.txt` (zasady bezpieczeństwa – sekcja 28, model walki – 32, Poligon v1 – 33).
RPG to osobna strona `rpg/index.html`. Fasolka nie wczytuje jej plików, a jedynym połączeniem jest przycisk „Poligon walki” w zakładce Beta (`index.html`). Pliki RPG **nie** trafiają do `FILES` w `sw.js`.

## Pliki
| Plik | Co zawiera |
|---|---|
| `rpg/index.html` | Poligon: ekran wyboru `#ekWybor` (linie, lider ★, grupa wrogów, symulacja), ekran walki `#ekWalka` (canvas `#pole`, karty drużyny `#karty`, przyciski `.ster`), okienka `#okLog` (dziennik), `#okWynik` |
| `rpg/rpg.css` | Własne style RPG (niezależne od Fasolki) |
| `rpg/js/00_bohaterowie.js` | RPG_STROJ (liczby do strojenia: energia, pasek super, limit rund, krytyk, Lepki, mnożniki wrogów `wrogHp`/`wrogAtk`), RPG_BOH (5 startowych: statystyki, futro, linia, `kind` wrecz/dal, umiejętności p/1/2/pas/s z kosztami i opisami), RPG_BOH_LISTA, RPG_STATUS (nazwy i ikonki), RPG_ZLE (kolejność oczyszczania) |
| `rpg/js/01_wrogowie.js` | TYMCZASOWI wrogowie testowi RPG_WROG (Żuk, Komar, Mglarz-pomocnik, boss Ropucha; każdy: atak + 1 umiejętność `um.fn`) i grupy RPG_GRUPY / RPG_GRUPY_LISTA |
| `rpg/js/10_walka.js` | Silnik walki bez rysowania: wRng (ziarno), wStworz(cfg) → stan B, oś czasu wKolejny/wPodglad/wInterwal/wSzybkosc, cele wOsiagalni/wCel (C6, D3), wAtak (unik, krytyk, pasywne, kontra Bruna), wZadaj (tarcza, energia za cios raz na akcję, śmierć, Troskliwa łapka), wLecz, wTarcza, wStatus (bez sumowania, spowolnienie przelicza czas), wOczysc, wKrok (1 akcja albo super), wTura (trucizna, leczenie w czasie, odliczanie, zamrożenie + odporność), wTuraBohatera, wAutoUm (auto: na zmianę um. 1 i 2), wTuraWroga, wSuperGotowa/wSuper, wKoniec, wUstawCel, wZakolejkuj |
| `rpg/js/12_umiejetnosci.js` | RPG_UM: działanie umiejętności każdego bohatera (p, 1, 2, s) i warunki trybu auto ok1/ok2; wCelDowolny |
| `rpg/js/13_symulacja.js` | wWalkaDoKonca, wSymuluj(cfg, n) – n walk bez rysowania, wSymTekst – tabela wyników, wPrognoza(cfg, n) – % wygranych + werdykt (prognoza na Poligonie) |
| `rpg/js/21_rysowanie.js` | Canvas: pRozmiar, pPoz (pozycje: drużyna z lewej, wrogowie z prawej), pRysuj (pasek kolejki 8 ruchów, fasolki-zastępniki pFasolka, paski HP/tarczy, statusy, cel drużyny, unoszące się liczby pFloat), pDodajZdarzenia, pKtoPod (dotknięcie wroga) |
| `rpg/js/20_poligon.js` | Stan ekranu P, zapis ustawień `fasolka_rpg_poligon`, pWybor, pPrognoza/pProgPokaz (200 walk auto, z opóźnieniem 250 ms), pSymulacja, pStart, karty bohaterów pKarty/pKartyOdswiez, pWynik, pPokazLog, pętla pPetla (P_KROK s na akcję × tempo), pInit |
| `rpg/test/symulacja.js` | Symulacja w konsoli: `node rpg/test/symulacja.js [n] [grupa] [lider]`, `node rpg/test/symulacja.js log [grupa]` – jedna walka z dziennikiem |

## Szybkie odnośniki
- Kolejność skryptów: 00, 01, 10, 12, 13, 21, 20 (20 uruchamia pInit). Silnik (00–13) nie dotyka DOM – działa też w node (`rpg/test/symulacja.js` wczytuje te same pliki).
- Nowy bohater: wpis w RPG_BOH + RPG_BOH_LISTA, działanie w RPG_UM; pasywne z liczbami są w silniku (wAtak, wZadaj, wUnik) – szukaj po `u.typ ===`.
- Nowy wróg: wpis w RPG_WROG (um.fn używa wCel/wAtak/wStatus) i grupa w RPG_GRUPY.
- Funkcje silnika mają przedrostek `w…`, ekranu `p…`; dane `RPG_…`. Zapis tylko pod kluczami `fasolka_rpg_…`.
- Balans: najpierw `node rpg/test/symulacja.js`, potem gra na Poligonie.
