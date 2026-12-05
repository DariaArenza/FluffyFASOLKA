# Brief dla grafika – pierwsza kraina (RPG „Mysia Wyprawa”)

*Wersja 2 – uzupełniona o odpowiedzi na pytania grafika (artboardy, punkty obrotu, podmiana kolorów, portrety, ścieżka mapy).*

Ten brief jest **kompletny** – nie trzeba zaglądać do wcześniejszego briefu „Biała mysz”. Wzór ciała myszy jest w załączonym pliku **`biala_mysz_wzor.svg`** (wszystkie pozy i miny; to wzór proporcji i budowy – rysunek można dopracować). Jeśli coś nie jest tu napisane wprost – proszę zapytać, zanim zaczniesz rysować.

## 1. O co chodzi
Gra przeglądarkowa na telefon (RPG, walka turowa, mapa świata), ekran w **pionie 9:16**. Zamawiam grafikę całej **pierwszej krainy – Okolic Mysiej Osady**: bohaterów, wrogów z bossem, mapę, tła walki i Osadę.
Wszystko jako **wektor SVG w nazwanych częściach**. Animację (oddech, ruch skrzydeł, ataki, trafienia) robi kod – **nie rysujemy klatek animacji**.

**Świat w dwóch zdaniach:** krainę zasnuwa **Szara Mgła** – odbiera zapach, smak i kolor, a stworzenia w niej robią się drażliwe. Wrogowie to **zwykłe, miejscowe stworzonka „zamglone”** – nie są złe z natury; po walce mgła schodzi i wracają do siebie (humor i sympatia, nie groza).

## 2. Styl – obowiązuje wszystko
- Flat: **płaskie, pełne kolory**. **Bez konturów.**
- **Zakazane:** gradienty, przezroczystość (krycie poniżej 100%, tryby mieszania), rozmyte cienie, filtry, tekstury, szum, bitmapy.
- Cień, połysk, „półprzezroczyste” skrzydło = **osobny kształt w pełnym kolorze** (ciemniejszym lub jaśniejszym).
- Ostre, czyste kształty; sylwetka czytelna w małym rozmiarze (postać ok. 64–128 px wysokości na telefonie).
- Uroczo, ale z charakterem. Wrogowie naburmuszeni – bez zębisk, krwi, grozy.
- **Bez napisów** w grafice (nazwy, cyfry, przyciski robi kod).

## 3. Jak przygotować pliki (dla wszystkich etapów)
1. Program wektorowy (Illustrator, Inkscape, Affinity). Zapis: **zwykły SVG**, bez osadzonych obrazków.
2. **Jeden plik = jedna rzecz** (postać, portret, mapa, tło, Osada). Nazwy plików podane przy każdym etapie. Portret to **osobny plik** z końcówką `-portret`.
3. **Każda część w osobnej, nazwanej grupie.** Nazwy: małe litery, bez polskich znaków, łącznik zamiast spacji, **bez powtórzeń w obrębie pliku** (jeśli coś występuje dwa razy, dodaj przedrostek, np. `portret-glowa`).
4. Części **zachodzą na siebie** w miejscu łączenia (noga wchodzi pod ciało), żeby przy ruchu nie było dziur.
5. Ręce, nogi, uszy, ogony, skrzydła, czułki – w miejscu „stawu” **zaokrąglone**, bo kod będzie je obracał.
6. Wszystko w **tej samej skali**: mysz ma **200 px wysokości** (od ziemi do czubka uszu, bez ogona). Postacie stoją na **wspólnej linii ziemi**.
7. Rzeczy całkowicie schowane za ciałem – **nie rysować**.
8. **Obszar roboczy (artboard) postaci – stały, kwadratowy:**

   | Plik | Artboard | Linia ziemi (od góry) | Postać |
   |---|---|---|---|
   | wrogowie, Mglarz Młynarz, bohaterowie | **400 × 400 px** | **y = 360 px** | wyśrodkowana w poziomie (środek stóp/ciała na x = 200) |
   | Zamglona Ropucha | **800 × 800 px** | **y = 720 px** | wyśrodkowana (x = 400) |
   | portrety (`…-portret.svg`) | **256 × 256 px** | – | głowa i ramiona, wypełniają kadr, dół ramion przycięty krawędzią |

   Nic nie wystaje poza artboard (ogon, mgła, broń – zmieścić).
9. **Kolejność warstw = kolejność rysowania:** pierwsza grupa w pliku jest na samym dole. Dalsze części (dalsze ucho, dalsza noga, dalsze skrzydło) **pod** ciałem, bliższe **nad**.
10. **Punkt obrotu każdej ruchomej części** zaznacz kółkiem **r = 3 px, kolor `#FF00FF`**, umieszczonym **w środku grupy tej części**, z nazwą `os-<nazwa części>` (np. w grupie `noga-blizsza-1` kółko `os-noga-blizsza-1`) – w miejscu stawu (bark, biodro, nasada skrzydła, czułka, ogona). Kod je odczyta i usunie.
11. **Cienie i połyski części** to zwykłe kształty (`<path>`, bez nazwy) **wewnątrz grupy tej części** – ruszają się razem z nią.

**Eksport z Illustratora (okno „Opcje SVG”):**

| Opcja | Ustawienie |
|---|---|
| Styl | **Atrybuty prezentacji** (nie „Wewnętrzny CSS”) |
| Czcionka | **Konwertuj na obrysy** |
| Identyfikatory obiektów | **Nazwy warstw** (najważniejsze – nazwy grup trafiają do pliku) |
| Dziesiętny | **2** |
| Zminimalizuj | odznaczone |
| Responsywny | **odznaczone** |

Sprawdzenie: „Pokaż kod” – musi być widać np. `id="glowa"` i `fill="#F4EFEA"`, a **nie** może być `opacity`, `gradient`, `filter`, `<image>`.

**Kolejność pracy w każdym etapie:** najpierw **podgląd JPG/PNG** do akceptacji → po akceptacji **SVG w częściach**. Poprawki na etapie podglądu.

---

## 4. Wrogowie i boss

### 4.1 Co ma być na arkuszu jednego wroga (DOKŁADNIE to, nic więcej)
1. **Jedna poza walki**: z boku lub 3/4, **patrzy w LEWO** – przodem do bohaterów, którzy stoją po lewej stronie ekranu. Dotyczy **wszystkich** wrogów, także Żuka w teście. (Nie trzeba widoku z przodu, z tyłu ani innych kątów.)
2. Narysowana w wersji **uwolnionej** (naturalne kolory) – to jest plik SVG.
3. **Tabelka kolorów**: każdy kolor wersji uwolnionej (hex) → jego odpowiednik w wersji **zamglonej** (hex). Zamglone = przygaszone, szaro-fioletowe (mniej więcej `#7C7F9E`, `#9BA7B4`, `#8C8396`, `#6F8F7A`). **Kod podmienia kolory w całym pliku naraz** (nie osobno dla części): jeden kolor uwolniony = zawsze jeden kolor zamglony. Jeśli dwie części w tym samym kolorze mają się zamglić różnie – daj im w wersji uwolnionej minimalnie różne odcienie.
   **Bez podmiany** (rysuj od razu w docelowych kolorach): `mgla` (szaro-fioletowa), `oko-zle` (wersja zamglona), `cien`, `skala-mysz`. Kod pokazuje `mgla` i `oko-zle` tylko w walce, a po zwycięstwie je ukrywa.
4. Na podglądzie JPG pokazać **obie wersje obok siebie** (zamgloną i uwolnioną).
5. **Oczy w 4 wersjach** jako osobne grupy w tym samym miejscu: `oko-zle` (wersja zamglona, w walce), `oko-spokojne` (uwolniona), `oko-zaskoczone` (trafienie), `oko-spiace` (uśpienie/zamrożenie).
6. Grupa **`mgla`**: 2–3 płaskie smużki mgły wokół postaci, pełny kolor, bez przezroczystości.
7. Grupa **`cien`**: płaska elipsa na linii ziemi pod postacią.
8. Grupa **`skala-mysz`**: szara sylwetka myszy (200 px) obok wroga – tylko do porównania wielkości, kod ją usuwa.
9. **Stworzenia latające** (Komar, Ćma): unoszą się w powietrzu – **nie stoją na nogach**. Dół ciała ok. 60 px nad linią ziemi, nogi zwisają swobodnie; `cien` na ziemi mniejszy niż postać.
10. **Części parami**: wszystko, co ma stronę bliższą i dalszą, osobno (`noga-blizsza-1`, `noga-blizsza-2`, … `noga-dalsza-1` …, `skrzydlo-blizsze`, `skrzydlo-dalsze`). Dalsze części – ciemniejszym kolorem, za ciałem.

### 4.2 Lista wrogów (wysokość względem myszy 200 px)

| # | Plik | Wróg | Rola w walce | Wygląd | Wysokość |
|---|---|---|---|---|---|
| 1 | `wrog-zuk.svg` | **Zamglony Żuk** | przód, wytrzymały, wręcz | okrągły chrząszcz, pokrywa skrzydeł jak hełm, krótkie nóżki, szarżuje głową | ok. 200 px |
| 2 | `wrog-komar.svg` | **Mglisty Komar** | tył, szybki, kłuje (trucizna) | chudy, długie nogi, duże skrzydełka, ryjek jak igła; **lata** | ok. 120 px |
| 3 | `wrog-slimak.svg` | **Ślimak Ociężały** | przód, bardzo wolny i twardy, lepki śluz | muszla jak kamyk z ogródka, czułki, krople śluzu | ok. 180 px |
| 4 | `wrog-cma.svg` | **Szara Ćma** | tył, sypie pyłkiem (osłabia) | puchata, szerokie skrzydła w plamki, czułki-pióra; **lata** | ok. 160 px |
| 5 | `wrog-mglarz.svg` | **Mglarz-pomocnik** | tył, rozsiewa mgłę na drużynę | szczur w za dużym płaszczu z kapturem, mały miech, z którego bucha mgła; chytry, nie groźny | ok. 220 px |
| 6 | `wrog-mlynarz.svg` | **Mini-boss: Mglarz Młynarz** (Opuszczony młyn) | szef pomocników | większy szczur w fartuchu, worek mąki-mgły na plecach, z którego się sypie | ok. 280 px |
| 7 | `wrog-ropucha.svg` | **BOSS: Zamglona Ropucha** (bagienko) | wolna, „Rechot” – fala dźwięku na wszystkich | gruba ropucha na liściu/kamieniu, wielki worek gardłowy, korona z rzęsy wodnej, z grzbietu dymi mgła – źródło mgły w okolicy | ok. 500–600 px |

### 4.3 Nazwy części
- Wszyscy: `cialo`, `glowa`, `oko-zle`, `oko-spokojne`, `oko-zaskoczone`, `oko-spiace`, `mgla`, `cien`, `skala-mysz`.
- Żuk: `pokrywa`, `noga-blizsza-1…3`, `noga-dalsza-1…3`, `czulek-blizszy`, `czulek-dalszy`.
- Komar: `skrzydlo-blizsze`, `skrzydlo-dalsze`, `odwlok`, `ryjek`, `noga-blizsza-1…3`, `noga-dalsza-1…3`, `czulek-blizszy`, `czulek-dalszy`.
- Ślimak: `muszla`, `czulek-blizszy`, `czulek-dalszy`, `sluz`.
- Ćma: `skrzydlo-blizsze`, `skrzydlo-dalsze`, `odwlok`, `czulek-blizszy`, `czulek-dalszy`, `pylek`, nogi jak u Komara.
- Mglarz / Młynarz: `plaszcz` / `fartuch`, `reka-blizsza`, `reka-dalsza`, `noga-blizsza`, `noga-dalsza`, `ucho-blizsze`, `ucho-dalsze`, `ogon`, `miech` / `worek`, `chmura` (mgła wylatująca z miecha/worka).
- Ropucha: `worek-gardlowy` i `worek-gardlowy-nadety` (dwa rozmiary w tym samym miejscu), `pysk-otwarty`, `noga-przednia`, `noga-tylna`, `korona`, `lisc`. Dodatkowo **portret** `wrog-ropucha-portret.svg` (256 × 256 px, głowa, patrzy w lewo, wersja zamglona w docelowych kolorach) – do okienka przed walką.

---

## 5. Bohaterowie (myszy)

### 5.1 Co ma być na arkuszu jednego bohatera (DOKŁADNIE to)
1. **Ciało = biała mysz** z pliku `biala_mysz_wzor.svg`, **poza `poza-glowna`** (patrzy w prawo) **bez jej stroju podróżnika** (płaszcz, koc, pas, sakwa – pomijamy). Ta sama budowa i nazwy części (`glowa`, `ucho-blizsze`, `ucho-dalsze`, `oko`, `nos`, `tulow`, `reka-blizsza`, `reka-dalsza`, `noga-blizsza`, `noga-dalsza`, `ogon`). Ciało w **kolorach białej myszy** (tabela niżej) – kod podmienia je na futro bohatera. Na podglądzie JPG pokaż już w docelowym futrze.
2. **Grafik rysuje strój i dodatki** – każdy jako osobna grupa: `czapka`, `stroj`, `bron`, `tarcza`, `torba`, `dodatek-1`, `dodatek-2`… Dopasowane do części ciała (czapka do głowy, broń w `reka-blizsza`).
3. **Poza walki**: 3/4, **patrzy w PRAWO**, w stroju, broń w łapie.
4. **Portret**: osobny plik `bohater-<imię>-portret.svg` (256 × 256 px), głowa i ramiona, patrzy w prawo; nazwy części jak w postaci (w osobnym pliku nie ma powtórzeń).
5. Rozpoznawalność: **jeden wyraźny element na głowie albo w łapie** (podany w tabeli jako pierwszy).
6. Rzadkość widać po stroju: Zwykli – proste, domowe rzeczy; Niezwykli i Rzadcy – staranniejsze; Epiccy i Legendarna – bogate, „odświętne”.
7. Bez widoków z przodu/z tyłu/z profilu.

**Kolory białej myszy (ciało w pliku):**

| Kolor | Do czego |
|---|---|
| `#F4EFEA` | futro |
| `#DBD4CC` | cień futra |
| `#E2B4AD` / `#D39E96` | róż: ucho, łapki, ogon, nos / cień różu |
| `#C6BEB5` | dalsze ucho |
| `#231F20` | oko |

### 5.2 Lista bohaterów

| Plik | Bohater | Rzadkość | Rola | Futro (zamiast `#F4EFEA`) | Strój i dodatki |
|---|---|---|---|---|---|
| `bohater-bruno.svg` | **Bruno Naparstek** | Zwykły | Obrońca, przód | brązowe `#8B5E3C` | niski i szeroki; **naparstek jako hełm**, pokrywka od słoika jako tarcza |
| `bohater-igielka.svg` | **Igiełka** | Zwykła | Zabójczyni | czarne `#2E2A2B` – oko z jasnym błyskiem, żeby było widać | smukła, pochylona; **szalik zasłania pyszczek**, dwie szpilki krawieckie |
| `bohater-lukrecja.svg` | **Lukrecja** | Zwykła | Magini lukru, tył | szare `#A39E9A` | wysoka; **spiczasty kapelusz z rękawa cukierniczego**, różdżka-lizak |
| `bohater-pestka.svg` | **Pestka** | Zwykła | Strzelczyni, tył | rude `#D9824A` | **kaptur**, proca z gumki recepturki, woreczek pestek |
| `bohater-rumianka.svg` | **Rumianka** | Zwykła | Uzdrowicielka, tył | łaciate biało-brązowe (łaty jako osobne kształty `laty`) | **kwiat rumianku jako kapelusz**, torba z ziołami, kubek naparu |
| `bohater-okruszka.svg` | **Okruszka** | Zwykła | Wojowniczka, przód | płowe `#D8B98A` | krępa; fartuch piekarza, **wałek** |
| `bohater-kminek.svg` | **Kminek** | Zwykły | Zwiadowca, tył | szarobure `#8E8275` | **czapka z żołędzia**, woreczek przypraw |
| `bohater-guzik.svg` | **Guzik** | Niezwykły | Strażnik, przód | biało-szare `#D9D6D2` | okrągły; **tarcza z guzika**, nitka |
| `bohater-orzeszek.svg` | **Orzeszek** | Niezwykły | Miotacz, tył | orzechowe `#9A6A3F`, piegi (`piegi`) | **proca z gałązki**, torba orzechów |
| `bohater-szalwia.svg` | **Szałwia** | Rzadka | Zielarka, tył | jasnobrązowe `#B89A7A` | **wianek z szałwii**, moździerz |
| `bohater-lawendka.svg` | **Lawendka** | Rzadka | Usypiaczka, tył | srebrzystoszare `#BDB8C4` | **sukienka z płatków lawendy**, woreczek sennego ziela |
| `bohater-cynamon.svg` | **Kapitan Cynamon** | Epicki | Wódz, przód | rude `#B5562E` | wąsy (wyjątek – tylko on); **kapelusz z kory cynamonu**, szabla z wykałaczki |
| `bohater-parmezan.svg` | **Sir Parmezan** | Epicki | Rycerz, przód | złocistożółte `#E5C46A` | potężny; **zbroja ze skórki sera**, tarka zamiast tarczy |
| `bohater-selenka.svg` | **Selenka** | Legendarna | Księżycowa czarodziejka, tył | perłowobiałe `#F3F0F5` | **płaszcz ze skórki sera w gwiazdki**, laska z sierpem księżyca |

Kolory futer to propozycja – grafik może je dostroić; prosimy wtedy o nowe kody hex w tabelce.

---

## 6. Mapa „Okolice Osady” – plik `mapa-okolice.svg`
- Rozmiar **1080 × 1920 px** (pion), widok z góry, lekko z ukosa.
- **9 miejsc połączonych jedną krętą ścieżką** od dołu (Osada, poza mapą) do góry (legowisko bossa). Mgła gęstnieje im wyżej.
- **Ścieżka w odcinkach** (kod odkrywa je po kolei): `sciezka-0-1` (od dolnej krawędzi do miejsca 1), `sciezka-1-2`, `sciezka-2-3`, … `sciezka-8-9`. Odcinki stykają się końcami, razem tworzą jedną ciągłą drogę.
- Grupy: `tlo`, odcinki ścieżki, `mgla`, każde miejsce osobno: `lok-1-ogrodek`, `lok-2-kamyki`, `lok-3-studzienka`, `lok-4-laka`, `lok-5-most`, `lok-6-mlyn`, `lok-7-trzciny`, `lok-8-bagienko`, `lok-9-ropucha`.
- Każde miejsce to mała ilustracja ok. **200 × 200 px**, od siebie wyraźnie oddzielone (kod kładzie na nich znaczniki i robi z nich przyciski).
- Osobno: `znacznik-tu` (chorągiewka wyprawy, ok. 80 px) i `znacznik-zablokowane` (kłębek gęstej mgły z kłódką, ok. 120 px).
- Bez napisów.

| Grupa | Lokacja | Co ma być widać |
|---|---|---|
| `lok-1-ogrodek` | Ogródek za płotem | grządki, płotek, pierwsze smużki mgły |
| `lok-2-kamyki` | Ścieżka z kamyków | kamyki prowadzące do studni |
| `lok-3-studzienka` | Stara studzienka | kamienna cembrowina, wiadro na łańcuchu |
| `lok-4-laka` | Mglista łąka | wysoka, szara trawa, zgaszone kwiaty |
| `lok-5-most` | Most z patyczków | mostek nad strumykiem |
| `lok-6-mlyn` | Opuszczony młyn | mały młyn z łopatami, z których leci mgła |
| `lok-7-trzciny` | Szumiące trzciny | gęste trzciny i pałki wodne |
| `lok-8-bagienko` | Bagienko | kałuże, liście, rój komarów w oddali |
| `lok-9-ropucha` | Legowisko Ropuchy (boss) | wielki liść/kamień w środku bagna, najgęstsza mgła |

## 7. Tła walki – pliki `tlo-1-ogrodek.svg` … `tlo-4-ropucha.svg`
- Rozmiar **1080 × 1080 px** (górna część ekranu; dół ekranu zajmują przyciski – tła nie rysujemy).
- **Linia ziemi** (na niej stoją postacie): na wysokości **ok. 800 px** od góry, w poprzek całego obrazka, płaska.
- **Bez postaci.** Trzy plany jako grupy: `plan-daleki`, `plan-sredni`, `plan-bliski` + `mgla`. Spokojne, przygaszone kolory, żeby postacie były wyraźniejsze od tła. Nic nie może wchodzić na środek pola walki (pas 200–800 px wysokości poza `plan-daleki`).

| Plik | Do lokacji |
|---|---|
| `tlo-1-ogrodek.svg` | ogródek, ścieżka z kamyków, studzienka |
| `tlo-2-laka.svg` | łąka, most, młyn |
| `tlo-3-bagno.svg` | trzciny, bagienko |
| `tlo-4-ropucha.svg` | boss – ciemniej, dużo mgły |

## 8. Mysia Osada – plik `osada.svg`
- Rozmiar **1080 × 1920 px** (pion), przytulna wioska myszy pod korzeniami w ogrodzie. **Bez mgły** – ciepłe, żywe kolory (kontrast do szarej krainy).
- Grupy: `tlo` + każdy budynek osobno (kod robi z nich przyciski), każdy ok. **250–350 px** szerokości, wyraźnie oddzielone, bez napisów:

| Grupa | Budynek | Pomysł |
|---|---|---|
| `bud-wyprawa` | Wyprawa | brama / drogowskaz z mapą, wyjście na ścieżkę |
| `bud-sala` | Sala Bohaterów | największy dom, z chorągiewkami |
| `bud-kuznia` | Kuźnia | domek z naparstkowym kominem, kowadło z guzika |
| `bud-poligon` | Poligon | plac z kukłami ze słomy |
| `bud-studnia` | Serowa Studnia | studnia z sera, z której świeci światło: **płaskie, ostre promienie/snop w jednolitym jasnym kolorze, 100% krycia**, jako osobna grupa `swiatlo` (kod może je lekko pulsować) |
| `bud-szkola` | Mysia Szkoła | domek z tablicą i dzwonkiem |
| `bud-kramik` | Kramik | budka z koszykiem i markizą |

---

## 9. Etapy zamówienia
1. **Test: `wrog-zuk.svg`** – wg punktu 4.1. Na nim sprawdzamy w grze rozmiar, części i podmianę palet. Dalej dopiero po akceptacji.
2. Komar, Ślimak, Ćma, Mglarz-pomocnik.
3. Mglarz Młynarz i Zamglona Ropucha (+ portret Ropuchy).
4. Bohaterowie startowi: Bruno, Igiełka, Lukrecja, Pestka, Rumianka.
5. Pozostali bohaterowie (9).
6. Mapa Okolic Osady + 4 tła walki.
7. Mysia Osada.

## 10. Czego NIE robimy
- Klatek animacji, ataków jako osobnych rysunków, efektów (błyski, cyfry obrażeń, poświaty).
- Innych widoków postaci niż podane (przód, tył, profil, obrót).
- Wersji zamglonej jako osobnego pliku SVG (wystarczy tabelka kolorów + podgląd JPG).
- Napisów, przycisków, ramek interfejsu.
- Eksportu PNG (poza podglądem do akceptacji).

## 11. Lista kontrolna przed wysłaniem SVG
- [ ] Jeden plik = jedna rzecz, nazwa pliku jak w briefie; portret osobno.
- [ ] Artboard i linia ziemi wg tabeli z punktu 3.8.
- [ ] Kolejność warstw: dalsze części pod ciałem; punkty obrotu `os-…` (`#FF00FF`) w każdej ruchomej części.
- [ ] Każda część w nazwanej grupie, nazwy jak w briefie, bez powtórzeń.
- [ ] Brak `opacity`, gradientów, filtrów, obrazków i konturów (sprawdź „Pokaż kod”).
- [ ] Skala: mysz 200 px, wspólna linia ziemi; jest `skala-mysz` (wrogowie).
- [ ] Wrogowie patrzą w lewo, bohaterowie w prawo.
- [ ] Latające stworzenia w powietrzu, nie na nogach.
- [ ] Bliższe i dalsze części osobno; stawy zaokrąglone; części zachodzą na siebie.
- [ ] Wrogowie: 4 wersje oczu, `mgla`, `cien`, tabelka kolorów uwolniona → zamglona.
