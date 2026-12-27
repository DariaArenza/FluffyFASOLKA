# Little Bean Defense – mapy

Stan na lbd-0.9.123. **Opis stanu, nie historia:** zmianę wpisz w miejsce starego zapisu. Ozdoby: `ozdoby.md`, ruch i zjawiska: `animacje.md`, liczby: `balans.md`, dźwięk: `dzwiek.md`, ogólny wygląd: `docs/zasady_grafiki_map.md`.

| | Wietrzna łąka | Ogród dmuchawców | Burzowa przełęcz | Wełniana Dolina |
|---|---|---|---|---|
| Miejsce | Kraina Wiatru 1 | Kraina Wiatru 2 | Kraina Wiatru 3 | Kraina Snu |
| Numer w `TD_LEVELS` | 0 | 1 | 3 | 2 |
| Dane | `28v` (monety i pola z `24b`) | `24d` | `32` | `24f` |
| Otwiera się | od razu | po łące | po ogrodzie | po ogrodzie |
| Styl (`TP_ST`) | `laka` | `mietaM` | `burzaM` | `hala` |
| Ziemia | ciepła zieleń | mięta | ciemna leśna zieleń, ku dołowi cieplejsza | lawenda |
| Skała i niebo | fiolet, błękit | fiolet, niebieskofioletowe | fiolet, granatowe chmury | śliwkowa, brzoskwiniowe |
| Akcent | brzoskwinia | róż | koral i złoto | brzoskwinia i błękit |
| Kręgi | fioletowe | fioletowe | różowe | różowe |
| Zjawisko | wielki podmuch | chmara puchu | zmienny wiatr, pioruny | fala snu |
| Droga | dwa zawijasy, wodospad, wiatr, gęsta chmura | zwrotnica, dwie drogi, wodospad, wiatr | „Wstęga”: dwie pętle, płyty zmiennego wiatru | kształt chmury, senne kafelki, dywanik, wiatr, gęsta chmura, baza w środku mapy |
| Boss | Burzowy wieloryb | Królowa dmuchawców | Burzowy wieloryb | Kot Kłębuś |
| **Mocne wieże** (`zyw`) | powietrza | ognia | gromu | lodu i wody |
| Przeważają stwory | ziemi: Chmuraki, Zające | lodu: Kryształowe ptaki | wody i powietrza: Parasolniki, Duchy, Latawce | ognia: Iskierki |

Wszystkie: 960×540, widok 3/4, 11 kręgów, 20 fal, potem wyzwanie do setnej. Mapy Krainy Wiatru mają ramkę z chmur, wspólną bramę i bazę.
Stara mapa 1 „Podniebne wyspy” (widok z boku) jest ukryta pod `td/index.html?stara1`; **nie kasować** (decyzja użytkowniczki). Używa plików 28b–28g i danych w `24b`.

## Każda mapa ma swój żywioł
Użytkowniczka, 26.12.2026: „A na każdej mapie? Dopasować np burzowa będzie na elektryczność, 1 z wiatrakiem na powietrze, miętowa na coś tam”.
- „Mapa na żywioł” = **wieże** tego żywiołu biją tam najmocniej (stworów gromu nie ma). Przeważające stwory to ok. 45–65% zdrowia fal 1–20 i 45–60% dalej; reszta jest mieszana, a boss bywa odporny (Królowa jest z ziemi, więc na ogień), żeby jeden żywioł nie wystarczał.
- Miętowa (Ogród) dostała ogień i stwory lodu; wybór Claude'a, bo użytkowniczka zostawiła go otwarty. Odrzucone: stwory powietrza i wieże ziemi, bo grom bije powietrze tak samo mocno i wyszłaby druga Burzowa przełęcz. Wełniana: lód i woda, bo jej stworami od początku są Iskierki i Kot Kłębuś.
- Kod: pola mapy `zyw` (napis „Mocne wieże” na karcie mapy), `ile` (razy ile grup danego rodzaju, fale 1–100) i `obok` (kto idzie zamiast Chmuraka przy Parasolniku, Porywaczu, Ślimaku i Duchu). Skład liczy `tdWave` (24h) i `tdWaveFar` (33). Nowa mapa powinna mieć te pola.
- Każda mapa, także nowa, ma od razu dwa poziomy: prostszy zwykły i trudny „dla tych hardkorów” (użytkowniczka, 27.12.2026). Trudny działa sam na każdej mapie z `TD_LEVELS` (`TRU`, 24i); dla nowej mapy zmierz oba.

## Wietrzna łąka
Łatwa, pierwsza mapa, uczy drogi. Barwy pierwotnej mapy 1 (lawenda odrzucona po obejrzeniu). Trawa jasna i spokojna, sakura w ciepłym różu.

## Ogród dmuchawców
- **Zwrotnica obraca się sama po każdej fali:** nieparzyste górą, parzyste dołem; komunikat mówi, którędy pójdzie następna. Gracz jej nie przestawia, dotknięcie tylko wyjaśnia. Stwory za rozwidleniem idą dalej swoją drogą.
- Zostaje kręta, „zwariowana” trasa („mapa była ciekawsza”), układ z prostych pasów odpadł.
- Odrzucone wyglądy: trzy rodzaje wysp na jednej mapie („źle wygląda”), wyspy na obłokach z różową trawą („ciężkie i toporne”, „jak dyski”), za dużo różu w tle, zielone łączki na innej barwie platformy.

## Burzowa przełęcz
- Tor „Wstęga” wybrany z trzech (`docs/ref_podniebne/burzowa_przelecz_tory.webp`).
- Wiatr jest jeden na całą mapę i co 14 s fali się odwraca. Stwory idące z wiatrem biegną ×1,6, pod wiatr idą zwykle (nie wolniej, bo odcinki mają przeszkadzać). Na płytach białe smugi, a nie strzałki, bo strzałki pokazują drogę.
- Pioruny (pomysł użytkowniczki) biją na zmianę w pień, czubek latarni i kulkę łapacza; ten do łapacza leci lewym brzegiem przez całą wysokość mapy. Bez obrażeń.
- Dane mapy powstają z kopii mapy 1, więc pola, których tu nie ma, trzeba wyzerować (`zjaw`, `chmura`). Zostawiona `chmura` dawała „Rozwiej 25” obok kręgu, które nic nie robiło.
- Myszka stoi między kryształem a lewą drogą (226, 254); wcześniej zasłaniała ją wieża. Na nowych mapach sprawdź, czy nie stoi za kręgiem.
- Trawa: miętowa była za podobna do ogrodu; niebieska „zlewa się z tłem”; złota i oliwkowa odrzucone. Droga zostaje kremowa („droga jest ok”); własny kolor drogi mapy to pole `kost` w stylu.
- Paleta z pięciu wyraźnych kolorów: ciemna zieleń, granat, krem, koral, złoto.

## Wełniana Dolina
- Motyw: wełna i włóczka, nastrój bajkowy i lekki. **Bez nocy:** mapa nocą odrzucona, bo nie pasuje do krainy powietrza; dlatego zjawiskiem jest fala snu w dzień.
- Ziemia i krzewy w jednym kolorze (miętowe łąki na lawendzie: „za dużo się dzieje”).
- Senne kafelki usypiają wieże na trzech oznaczonych kręgach (−25%), dywanik daje stworom kubraczek (15% zdrowia, boss 5%). **Liczby zatwierdzone przez użytkowniczkę, zostają.** Wiatraczek i altana na sennych kręgach nic nie tracą, bo nie strzelają. Odrzucone: wersja, w której przysypiały stwory (pomagała graczowi).
- Myszka stoi na prawo od bazy (549, 308); wcześniej zasłaniała ją wieża.
- Pole `senne`: każdy taki krąg musi być też w `pads`. Karta ma `cardDiff: 3`, a `diff` zostaje 1.

## Następna: Podniebna przystań (Kraina Wiatru 4) – wstrzymana do końca poprawek od testerów
- Do wymyślenia: atrakcja drogi kojarząca się z przystanią (balony, wiatr), własne zjawisko, 3 nowe tory do wyboru.
- **Prom odrzucony na tej mapie** („kojarzy mi się bardziej z wodospadami”). Przechodzi do Krainy Wodospadów: stwory zbierają się na pomoście i płyną grupą, wieże strzelają cały czas. Tory: `docs/ref_podniebne/podniebna_przystan_tory.webp`.
- Barwy i sceny (propozycja, niezatwierdzona): jasna słoneczna zieleń, miodowe drewno, krem, błękit, koral; ozdoby w `ozdoby.md`.

## Jak dodać mapę
1. Przeczytaj kartoteki z tabeli w `docs/td_podniebne_krolestwo.md` i `docs/zasady_grafiki_map.md`. **Nie proponuj rzeczy z list „odrzucone”.**
2. Motyw i zjawisko mapy (inne niż dotąd) → 3 tory do wyboru, bez ozdób → szkic z ozdobami → dopiero potem gra. Po każdym kroku zgoda użytkowniczki.
3. Dane w osobnym pliku (wzór `24f_niebo_mapa3.js`): trasa, układ `TP_…`, kręgi, styl w `TP_ST`, fale (`first`, `extra`, `themes`, `boss`), `song`, `przeloty`, `zycie`, `zjaw`. Na końcu `TD_LEVELS.push(…)` i `tdUnlFix()`, inaczej stary zapis nie otworzy mapy. Dopisuj na końcu, nie zmieniaj numerów.
4. Mapa krainy: dopisz `lv` w `KR_M` (31b), `sky.ramka`.
5. Nowe odcinki i zjawisko w Poradniku (29h), tło dźwiękowe w `ZJ_TLO` (35).
6. Balans symulacją. Karta: `sub`, `thumb` (ładny wycinek mapy, nie samo niebo), `cardDiff`.
7. Mapa w budowie nie może być widoczna w main.
8. Uzupełnij kartoteki.
