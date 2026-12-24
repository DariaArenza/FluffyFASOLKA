# Little Bean Defense – mapa 3 „Wełniana Dolina” (lbd-0.9.46–0.9.62)

Przeniesione z `docs/td_podniebne_krolestwo.md` (24.12.2026). Mapa jest gotowa i widoczna dla wszystkich. Aktualne zdrowie stworów to `hpMul` 2,6 (lbd-0.9.88), liczby balansu niżej są z dawnych wersji. Wpisy są po kolei, więc obowiązuje nowszy: na mapie nie ma już kaskady, strumyka ani kładki, a adres `?mapa3` i pole `test` nie istnieją.

- **Mapa 3 – podgląd do oceny (24.12.2026; zamiast mapy nocą, bo noc nie pasuje użytkowniczce do krainy powietrza):** temat – obłoczne owieczki, nastrój bajkowy i lekki, ziemia lawendowa (`lawenda`), kręgi różowe. Obraz `docs/ref_podniebne/mapa3_podglad.png`, kod jest już w `td/js` (pliki niżej, „Mapa 3 w grze”), a dawny `mapa3_podglad_rysunek.js` usunięty – jest w historii gita.
  - **Zaakceptowane:** droga w kształcie chmury i baza w środku mapy; zestaw „owieczki” we wszystkich czterech miejscach. Odrzucone: wytwórnia chmur, sterowiec, suszarnia obłoczków.
  - Sceny: prawy dół – wielka śpiąca owca z łączką na grzbiecie (bohater); lewa góra – Domek z wełny; prawa góra – trzy owieczki za płotkiem; prawa strona nad bohaterem – jagnię przy oczku (najpierw było pośrodku).
  - Owce mają różnić się od Chmuraka (życzenie użytkowniczki): wełna w loczki-ślimaki w barwach krem–brzoskwinia–róż, kremowa buzia, zakręcone rogi, kwiaty; Chmurak jest biały, gładki, z liliową buzią.
  - **Wersja 3 podglądu – czeka na ocenę:** cała ziemia i krzewy lawendowe (wersja 2 z miętowymi łąkami odrzucona: „za dużo się dzieje”, biom ma być zawsze jednego koloru), kolory tylko w ozdobach: błękitne drzewka z loczków i dzwonki, brzoskwiniowe i błękitne grzybki, owce. Bez tęczy (użytkowniczka nie chce jej ani na niebie, ani w wodzie). Scenki: wodopój z kładką, dwie owce za dolnym płotkiem, jagnię przy oczku, śpiąca owieczka. Woda: kaskada jasnobłękitna z obłoczkami po bokach, płynnie połączona ze strumykiem (tęczowa odrzucona przez użytkowniczkę; połączenie ze strumykiem jej się podoba), oczko w barwach świtu. Do zrobienia: ruch wody i owiec.
  - **Domek z wełny** (`SKY_DECO.chata`) zamiast altanki pasterskiej (użytkowniczka: altana dziwna, może jakiś budynek) – okrągła kamienna chatka z dachem-kłębkiem i wbitymi drutami, przybudówka z lila dachem, komin z obłoczkiem; **zaakceptowany**.
  - **Nazwa: „Wełniana Dolina”** (decyzja użytkowniczki). Motyw: wełna i włóczka. Własne wersje ozdób (zgoda użytkowniczki): latarnie na pasterskiej lasce (`latarnia`), płotki z kołków oplecionych włóczką w dwóch wersjach (`plotW`), kwiaty-pompony (`pomp`), krzewy z loczków i z jagódkami (`krzL`, `krzJ`), pasąca się owca (`owPas`).
  - **Nowe odcinki drogi** (użytkowniczka: „na drodze za mało się dzieje, dodajmy coś i zmieńmy w tym momencie kafelki”) – w grze trzeba dopisać nowe rodzaje odcinka i Zasady gry:
    - **Decyzja użytkowniczki: nowe odcinki mają graczowi przeszkadzać, nie pomagać.** Wcześniejszy pomysł (stwór przysypia; stwór bez mocy i z połową pancerza) odrzucony. Działanie poniżej zaakceptowane, liczby do ustalenia symulacją:
    - senne kafelki (granatowe z księżycami, szczyt środkowego garbu): usypiają wieże – wieże na trzech kręgach obok, (480,158), (334,84) i (626,84), strzelają o 25% wolniej; kręgi trzeba oznaczyć (małe „z z z”), a spowolnienie pokazać na karcie wieży;
    - dywanik z włóczki (przed bazą): stwór wychodzi z niego w wełnianym kubraczku, który pochłania obrażenia równe 15% jego zdrowia (boss 5%); raz na stwora, kubraczek ma być widoczny.
  - **✅ Przelatujące efekty na mapach powietrznych (lbd-0.9.46, 24.12.2026, pomysł i zgoda użytkowniczki):** plik `29g_niebo_przeloty.js` – klucz jasnych ptaków z cieniem na ziemi, cień chmury, chmurka przy górnym lub dolnym brzegu. Jeden naraz, co 20–40 s (pierwszy po 8–16 s), bez dźwięku, gaśnie przy bossie, wyłączone przy `CALM`. Działają na mapach 1 i 2; mapa 3 od lbd-0.9.59 ma pole `przeloty: ["ptaki", "cien", "owieczka"]`.
    - Do zrobienia później, jeśli efekty się spodobają – własny gość każdej mapy: mapa 1 jaskółki i płatki w podmuchu, mapa 2 chmara nasionek i mały ptaszek, mapa 3 małe kłębki z komina domku.
  - **Porządki w kompozycji (24.12.2026, uwaga użytkowniczki: „owca się nie mieści”):** jagnię z oczkiem przeniesione spomiędzy drogi i zawijasa na wolne miejsce po prawej, nad wielką owcą; drzewko z prawej u góry, w innej barwie (kremowe); usunięte ciemne plamy ziemi bez ozdób; pyszczki owiec wystają nad płotki; krąg (394, 246) odsunięty od latarni. W grze (lbd-0.9.47): gęsta chmura na pionowej drodze ma kłęby po obu bokach i welon wzdłuż drogi (28t, 28d) – na mapach 1 i 2 bez zmian.
  - **✅ Mapa 3 w grze, kroki 1 i 2 (lbd-0.9.48, 24.12.2026):** ukryta, adres `td/index.html?mapa3` (pole `test`; monety na razie z mapy 1).
    - Pliki: `24f_niebo_mapa3.js` (trasa, układ `TP_M3`, kręgi), `30_welna_owce.js` (cegiełki, owce, oczko), `30b_welna_domek.js`, `30e_welna_ozdoby.js`, `30c_welna_droga.js` (ziemia, strumyk, kaskada, senne kafelki i dywanik – sam wygląd), `30d_welna_ruch.js` (ruch). Podłączenie: `TP_WLASNE.hala` i `TP_ZYWE` (28q).
    - Ruch: woda w kaskadzie i strumyku, kręgi i błyski w oczku, oddech i mruganie owiec, skubanie trawy, tulipany na wietrze, obłoczki z komina. Przy `CALM` stoi.
    - Zmiany kompozycji: w prawym górnym rogu duże oczko z trzema owcami i płotkiem (**zaakceptowane**, „super”); u góry po lewej owczarnia z niebieskim dachem z dzianiny (`30f_welna_owczarnia.js`, `SKY_DECO.owczarnia`) zamiast błękitnego drzewka z owieczką, dach lekko wystaje ponad brzeg (perspektywa); na dole za płotkiem kwiaty zamiast owiec (lbd-0.9.51, prośby użytkowniczki); domek wyżej, żeby nie nachodził na strumień (jej uwaga); latarnie parami przy bramie i bazie, dolna nie zasłania drogi; mniejsza łączka pod śpiącą owieczką. Zasady: `zasady_grafiki_map.md`, punkt 4a.
  - **✅ Mapa 3, krok 3 – działanie sennych kafelków i dywanika (lbd-0.9.53, 24.12.2026):**
    - Liczby: `TD_SEN` 0,25, `TD_KUB` 0,15, `TD_KUB_BOSS` 0,05 (24). Rysunki „z z z” i kubraczka: `30g_welna_sen.js`.
    - Senne kręgi: pole `senne` mapy (24f; każdy krąg musi być też w `pads`), `tdSen`/`tdSenK` (25). Przerwa między strzałami × 1/0,75, czyli 25% mniej strzałów. Karta wieży i pustego kręgu ma granatowy pasek „z z z”, a czas ⏱ na karcie jest już wydłużony (`m.sen` w 27, `tdSenTxt` w 26d). Wiatraczek i altana nic nie tracą, bo nie strzelają – karta mówi to wprost.
    - Kubraczek: `tdKubD` liczy koniec dywanika na trasie, `tdKubGive` daje kubraczek raz na stwora (`e.kub`; `e.kubS` – ile jeszcze pochłonie, `e.kubM` – ile na początku), `tdHit` odejmuje obrażenia najpierw od niego. Cofnięty stwór ani wracająca iskierka nie dostają drugiego. Kształt dla każdego z 13 stworów: `WE_KUB`; przy połowie zwisa spruta nitka, na końcu pruje się na kłaczki. Nowy stwór w `TD_EN` musi mieć wpis w `WE_KUB`.
    - Test w kodzie: 3 senne kręgi strzelają 0,75–0,78 razy tyle co zwykły (Kryształowa, Grom, Podmuch); mapy 1 i 2 dają identyczny przebieg i obraz jak w lbd-0.9.52. Symulacja na falach mapy 1: senne kręgi zabierają graczowi ok. 4–5 żyć, kubraczek prawie nic (od dywanika do bazy jest tylko 92 px) – do sprawdzenia w kroku 6.
    - Poprawka wody (uwaga użytkowniczki): rozlewisko i strumyk rysowane razem, bez linii w poprzek (`weStrumyk` w 30c).
    - **Bez wodospadu (lbd-0.9.54, decyzja użytkowniczki: „jest w każdej mapie, powtarzalność, niech będą po prostu fragmenty drogi”):** po lewej zwykła droga w dół, a strumyk wypływa z małego źródełka obok niej (`weZrodlo` w 30c, `WE_ZRODLO`). Wcześniejsze opisy kaskady na mapie 3 są nieaktualne; mapy 1 i 2 mają wodospad bez zmian.
    - **Bez strumyka (lbd-0.9.55, prośba użytkowniczki: „usuń wodę, domek nieco niżej”):** usunięte strumyk, źródełko i kładka (kod w historii gita), domek ze scenką 34 niżej, w wolnym miejscu kępka stokrotek. Jedyna woda na mapie 3 to oczko z owcami w prawym górnym rogu.
    - **Owieczka z kłębkiem (lbd-0.9.56, zgoda użytkowniczki):** różowa owieczka przesunięta znad bramy pod domek, przed nią kłębek (`SKY_DECO.klebek` w 30e), a nitka wije się od niego do kłębka przy progu. Usunięte dzwonki przy owczarni, usunięty krzak, który zasłaniał owcę przy oczku, myszka niżej – pod bazą, z miejscem wokół siebie (było ciasno).
    - **Tulipany na wielkiej owcy (lbd-0.9.57, uwaga użytkowniczki: „zlewają się”):** trzy większe – dwa koralowe i błękitny – z ciemnymi łodyżkami (`weOlbrzymLaka` w 30); krzak za nimi odsunięty do brzegu. Od lbd-0.9.58 bez fioletowych kępek u podstawy (to one zlewały się z ziemią) – tulipany wyrastają z wełny, a łodyżki zasłania wianek z kwiatków jak na głowie owcy.
  - **✅ Mapa 3, krok 4 – stwory, muzyka, przeloty (lbd-0.9.59, 24.12.2026):**
    - Własne fale (pola w 24f): nowy gość co kilka fal – Chmuraki 2, Iskierki 3, Ptaki 5, Ślimaki 7, Porywacze 9, Duchy 11. Iskierek i Ślimaków z czasem przybywa: `extra: { isk: [3, 3], sli: [7, 4] }` = [od której fali, co ile fal o jedną grupę więcej]; zapis z samą liczbą działa jak dawniej.
    - Fale specjalne: pole mapy `themes` (numery z `TD_THEMES`, 24b). Mapa 3: 5 „Taniec iskierek!”, 10 kryształowa, 15 „Ślimaki w mgiełce!”; w 10 i 15 leci też boss, więc napis pokazuje bossa. Mapy bez `themes` mają cztery dawne fale (`TD_THEMES0`).
    - Pole `seed` zostało z mapy 1, bo zależy od niego też rysunek tła – nie zmieniać. Boss: Kot Kłębuś (niżej).
    - Melodia `song: 3` („Skaczące krople”), `przeloty: ["ptaki", "cien", "owieczka"]`. Owieczka bez zmian w rysunku; próba z jednym przezroczystym obrazkiem wyszła gorzej (za blada).
    - Test w kodzie: fale 1–60 map 1 i 2 identyczne jak w 0.9.58; na mapie 3 mgiełka leczy, iskierka wraca, lecą wszystkie trzy przeloty.
    - Zdrowie wstępnie `hpMul: 1.6` (tylko żeby dało się grać). Symulacja, 4 losowania, obrona gk / mieszana: przy 2,0 – 0% u wszystkich; 1,6 – początkujący 0 / 0, przeciętny 100 / 75, dobry 100 / 100; 1,3 – początkujący 100 / 75, reszta 100. Punkt wyjścia do kroku 6.
  - **✅ Mapa 3, krok 5 – Zasady gry (lbd-0.9.60, 24.12.2026):**
    - Nowa strona „Wełniana Dolina” w `TD_RULES_PAGES` (28i), po stronie „Droga”: senne kafelki, wieże, które nic nie tracą, dywanik i kubraczek. Liczby ze stałych `TD_SEN`, `TD_KUB`, `TD_KUB_BOSS` (`tdPct`), więc po zmianie balansu poprawią się same. Ikonka w `rows` może być teraz funkcją `(x, y)`, która ją rysuje.
    - Strona jest widoczna tylko wtedy, gdy mapa 3 jest w `TD_LEVELS` – teraz pod `?mapa3`, a po kroku 7 pokaże się sama wszystkim (propozycja, do potwierdzenia przez użytkowniczkę).
    - Ślimak i Iskierki: w Zasadach „pokonana wraca” zamiast mylącego „trafiona”; w albumie i Dokładnych danych (wspólny tekst `TD_FOE_TXT`, 29c) dopisane, że mgiełka nie leczy bossów ani ślimaków, a monety za iskierki są dopiero za parę; w danych także, po ilu sekundach mgiełka znika i że iskierka wraca, dopóki leci siostra.
    - Test w kodzie (4 rozmiary okna): teksty mieszczą się w okienkach. Stara strona „Cel gry” jest pełna (ostatnia linijka sięga 4 px w pas przycisków) – nic do niej nie dopisywać.
  - **✅ Mapa 3, krok 6 – balans (lbd-0.9.61, 24.12.2026):**
    - Zdrowie stworów `hpMul` 1,4 (było 1,6). Wygrane w symulacji, obrony: Kryształowa + Gromu / same Gromu / same Kryształowe / mieszana:

      | Gracz | Mapa 2 ze zwrotnicą (10 losowań) | Mapa 3 (15 losowań) |
      |---|---|---|
      | początkujący | 100 / 100 / 70 / 10% | 47 / 100 / 13 / 47% |
      | przeciętny | 100 / 100 / 100 / 80%, zostaje 19–20 żyć | 100% każdą obroną, zostaje 9–16 żyć |
      | dobry | 100%, zostaje 16–20 żyć | 100%, zostaje 9–20 żyć |

      Wyjątek: mieszana obrona początkującego i przeciętnego częściej wygrywa na mapie 3 (na mapie 2 trzeba nią obsadzić dwie drogi).
    - Sprawdzone inne zdrowie: 1,6 za trudno (przeciętny samymi Kryształowymi 10%), 1,5 początkujący wygrywa tylko samymi Gromu, 1,35 Kryształowa + Gromu 67%, 1,3 za łatwo.
    - Monety na start zostają 170: przy 220 straty żyć takie same. Liczba Iskierek i Ślimaków (`extra`) bez zmian – nie było potrzeby.
    - Prawie wszystkie życia uciekają w 20. fali (bossowie); fale 1–19 automat zwykle przechodzi bez strat, na mapie 2 tak samo.
    - Senne kręgi i kubraczek – średnio stracone życia w całej grze (15 losowań, 1000 żyć), początkujący / przeciętny:

      | Ustawienie | Kryształowa + Gromu | Mieszana |
      |---|---|---|
      | obecne: kręgi 25%, kubraczek 15% (boss 5%) | 20,7 / 3,9 | 26,8 / 5,9 |
      | bez sennych kręgów | 13,5 / 0,9 | 20,7 / 1,9 |
      | bez kubraczka | 14,9 / 1,7 | 20,4 / 2,9 |
      | kręgi 20% | 20,3 / 2,9 | 26,0 / 3,1 |
      | kubraczek 20% | 22,2 / 5,3 | 27,7 / 5,5 |
      | kręgi 20%, kubraczek 20% | 21,2 / 3,3 | 27,7 / 3,4 |

      Wniosek: na nowych falach kubraczek jest już odczuwalny (2–6 żyć), a kręgi podobnie (3–7 żyć). **Propozycja: zostawić 25 / 15 / 5%. Czeka na decyzję użytkowniczki** – liczby `TD_SEN`, `TD_KUB`, `TD_KUB_BOSS` niezmienione.
    - Mapy 1 i 2: wyniki symulacji takie same jak przed zmianą (12 i 36 zestawów po 10 losowań).
    - Porządki: symulacja podzielona na `lbd_symulacja.js` (ustawienia i wyniki) i `lbd_automat.js` (gracz-automat), liczy na wszystkich rdzeniach (ok. 3 razy szybciej, te same wyniki); nowe opcje `loss`, `st`, `kubX`. Usunięte nieużywane resztki Fasolki (`HATN`, `ICO`, `ST_KW`). Pliki gry nie wymagały dzielenia.
    - **Uwaga do kroku 7:** mapa 3 ma `diff: 1` z mapy 1, więc karta pokaże ją jako łatwą. Nie zmieniać samego `diff` – od niego zależą też fale (`li` w `tdWave`) i liczba bossów w finale (`TD_BOSS_FINAL`). Dodać osobne pole tylko dla karty, np. `cardDiff: 3` (26e), a `diff` zostawić.
  - **✅ Mapa 3, krok 7 – karta i otwieranie (lbd-0.9.62, 24.12.2026):**
    - Mapa 3 jest widoczna dla wszystkich i otwiera się po wygraniu mapy 2. Usunięte: warunek `?mapa3` i pole `test` (wcześniejsze wzmianki o nich w tym dokumencie są nieaktualne).
    - Karta: „Trudna · senne kafelki i kubraczki, 20 fal”, 3 gwiazdki trudności z nowego pola `cardDiff: 3` (26e; bez tego pola karta bierze `diff`), obrazek – śpiąca owca. `diff: 1` bez zmian, bo zależą od niego fale i liczba bossów.
    - Stary zapis: `tdUnlFix()` (24b) wołane jeszcze raz w 24f po dopisaniu mapy 3 do `TD_LEVELS` – inaczej wygrana mapa 2 nie otwierałaby mapy 3. Następna mapa dopisywana poza 24b też musi to wywołać.
    - Test w kodzie: nowy gracz i wygrana tylko mapa 1 – mapa 3 zamknięta; stary zapis z wygraną mapą 2 – otwarta; wygranie mapy 2 w grze otwiera ją od razu i po odświeżeniu. Strona „Wełniana Dolina” w Zasadach jest u wszystkich, także u nowego gracza. Mapy 1 i 2: dane, fale 1–60, obraz i wyniki symulacji identyczne jak w lbd-0.9.61; fale i symulacja mapy 3 też.
  - **✅ Boss mapy 3: Kot Kłębuś (lbd-0.9.69, 24.12.2026, wybór użytkowniczki):**
    - Rysunek: wersja 1 (rudy, tułów z kłębka, groźne brwi) odrzucona – „dziwny jest”; wersja 2 (brzoskwiniowy na błękitnym kłębku) – miesza się z mapą i za mały; wersja 3 (ciemny śliwkowy na złotym kłębku, 1,5 raza większy) – **zaakceptowana** („kolory i rozmiar dobre”).
    - Ruch: kłębek toczy się dokładnie tyle, ile kot przejechał (spowolniony toczy się wolniej), kot kołysze się i macha ogonem.
    - Działanie: co 7 s rzuca kłębkiem w najdroższą wieżę w zasięgu 130; sekundę wcześniej podnosi łapkę. Oplątana wieża nie działa 6 s (altana nie wzmacnia), dotknięcie rozplątuje ją od razu, drugie otwiera menu. Bez wieży w zasięgu kot czeka z rzutem. Podpowiedź przy dwóch pierwszych oplątaniach w grze.
    - Liczby: zdrowie 640, pancerz 2, reszta jak u pozostałych bossów (`TD_EN.kot`, 24).
    - Balans (15 losowań, automat rozplątuje po 3 / 1,5 / 0,8 s): wyniki prawie takie same jak z wielorybem – początkujący 47 / 100 / 7 / 47% (z wielorybem 47 / 100 / 13 / 47%), przeciętny i dobry 100% każdą obroną.
