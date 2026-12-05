# Brief dla grafika – pierwsza kraina (RPG „Mysia Wyprawa”)

## O co chodzi
Ciąg dalszy zlecenia „Biała mysz”. Teraz cała **pierwsza kraina gry – Okolice Mysiej Osady**: bohaterowie, wrogowie z bossem, mapa z lokacjami, tła walki i sama Osada.
Technika i przygotowanie plików są **takie same jak w briefie „Biała mysz”**: SVG, części w nazwanych grupach, bez klatek animacji – ruch robimy w kodzie.

## Świat w dwóch zdaniach
Krainę zasnuwa **Szara Mgła** – odbiera zapach, smak i kolor, a stworzenia w niej robią się drażliwe. Wrogowie to **zwykłe, miejscowe stworzonka „zamglone”** – nie są złe z natury; po walce mgła z nich schodzi i wracają do siebie (humor i sympatia, nie groza).

## Styl (dla wszystkiego)
- Flat, płaskie plamy, **bez konturów**, bez gradientów, rozmytych cieni i tekstur. Cień = osobny, ciemniejszy kształt.
- Czytelne sylwetki w małym rozmiarze (postać ok. 64–128 px wysokości na telefonie).
- Uroczo, ale z charakterem. Gra jest w **pionie (9:16)**.
- W walce: **bohaterowie po lewej, patrzą w prawo; wrogowie po prawej, patrzą w lewo**.

---

## A. Bohaterowie (myszy)
Wszyscy używają **szkieletu białej myszy** z poprzedniego zlecenia. Ciało zmienia tylko kolor futra (podmienia kod) – **grafik rysuje strój i dodatki**, każdy jako osobne grupy (`czapka`, `stroj`, `bron`, `dodatek` itd.), dopasowane do części ciała myszy (czapka do `glowa`, broń do `reka-blizsza`…).
Każdego bohatera rozpoznajemy po **jednym wyraźnym elemencie na głowie albo w łapie**.

Dla każdego: **poza do walki** (3/4, patrzy w prawo, w stroju) + **portret** (głowa i ramiona, do kart i okienek).

| Bohater | Rola | Futro (propozycja) | Strój i dodatki |
|---|---|---|---|
| **Bruno Naparstek** | Obrońca, przód | brązowe `#8B5E3C` | niski i szeroki; naparstek jako hełm, pokrywka od słoika jako tarcza |
| **Igiełka** | Zabójczyni | czarne `#2E2A2B` (oko z jasnym błyskiem, żeby było widać) | smukła, pochylona; szalik zasłania pyszczek, dwie szpilki krawieckie |
| **Lukrecja** | Magini lukru, tył | szare `#A39E9A` | wysoka; spiczasty kapelusz z rękawa cukierniczego, różdżka-lizak |
| **Pestka** | Strzelczyni, tył | rude `#D9824A` | kaptur, proca z gumki recepturki, woreczek pestek |
| **Rumianka** | Uzdrowicielka, tył | łaciate biało-brązowe | kwiat rumianku jako kapelusz, torba z ziołami, kubek naparu |
| **Okruszka** | Wojowniczka, przód | płowe `#D8B98A` | krępa; fartuch piekarza, wałek |
| **Kminek** | Zwiadowca, tył | szarobure `#8E8275` | czapka z żołędzia, woreczek przypraw |
| **Guzik** | Strażnik, przód | biało-szare `#D9D6D2` | okrągły; tarcza z guzika, nitka |
| **Szałwia** | Zielarka, tył | jasnobrązowe `#B89A7A` | wianek z szałwii, moździerz |
| **Orzeszek** | Miotacz, tył | orzechowe `#9A6A3F`, piegi | proca z gałązki, torba orzechów |
| **Lawendka** | Usypiaczka, tył | srebrzystoszare `#BDB8C4` | sukienka z płatków lawendy, woreczek sennego ziela |
| **Kapitan Cynamon** | Wódz, przód | rude `#B5562E` | wąsy; kapelusz z kory cynamonu, szabla z wykałaczki |
| **Sir Parmezan** | Rycerz, przód | złocistożółte `#E5C46A` | potężny; zbroja ze skórki sera, tarka zamiast tarczy |
| **Selenka** | Księżycowa czarodziejka, tył | perłowobiałe `#F3F0F5` | płaszcz ze skórki sera w gwiazdki, laska z sierpem księżyca |

Rzadkość (Zwykły → Legendarny) widać po stroju: Zwykli – proste, domowe rzeczy; Epiccy i Legendarna – bogatsze, „odświętne” stroje.

---

## B. Wrogowie i boss

### Dwie wersje kolorów – zamglona i uwolniona
Każdego wroga rysujemy **raz**, z dwiema paletami (proszę o tabelkę kolorów dla obu):

1. **Zamglona** (w walce): przygaszone, szaro-fioletowe kolory (mniej więcej `#7C7F9E`, `#9BA7B4`, `#8C8396`, `#6F8F7A`), oczy półprzymknięte, gniewne.
2. **Uwolniona** (po walce, ekran zwycięstwa): te same kształty w żywych, naturalnych kolorach, spokojne oczy.

Do tego **osobna grupa `mgla`** – 2–3 płaskie smużki mgły wokół postaci (tylko w wersji zamglonej; w kodzie falują).

### Kogo rysujemy (wielkość względem myszy = 1)
| # | Wróg | Rola w walce | Wygląd | Wielkość |
|---|---|---|---|---|
| 1 | **Zamglony Żuk** | przód, wytrzymały, wręcz | okrągły chrząszcz, pokrywa skrzydeł jak hełm, krótkie nóżki, szarżuje głową | 1 |
| 2 | **Mglisty Komar** | tył, szybki, kłuje (trucizna) | chudy, długie nogi, duże skrzydełka, ryjek jak igła | 0,6 (w powietrzu) |
| 3 | **Ślimak Ociężały** | przód, wolny i twardy, lepki śluz | muszla jak kamyk z ogródka, czułki, krople śluzu | 0,9 |
| 4 | **Szara Ćma** | tył, sypie pyłkiem (osłabia) | puchata, szerokie skrzydła w plamki, czułki-pióra | 0,8 |
| 5 | **Mglarz-pomocnik** | tył, rozsiewa mgłę na drużynę | szczur w za dużym płaszczu z kapturem, mały miech, z którego bucha mgła; chytry, nie groźny | 1,1 |
| 6 | **Mini-boss: Mglarz Młynarz** (młyn) | szef pomocników | większy szczur w fartuchu, worek mąki-mgły na plecach, z którego się sypie | 1,4 |
| 7 | **BOSS: Zamglona Ropucha** (bagienko) | wolna, „Rechot” – fala dźwięku na wszystkich | gruba ropucha na liściu/kamieniu, wielki worek gardłowy, korona z rzęsy wodnej, z grzbietu dymi mgła – źródło mgły w okolicy | 2,5–3 |

### Części (do animacji)
- Wspólne: `cialo`, `glowa`, `oko` (+ `oko-zamkniete`), `mgla`.
- Żuk: `pokrywa`, `nogi-blizsze`, `nogi-dalsze`, `czulki`.
- Komar: `skrzydlo-blizsze`, `skrzydlo-dalsze`, `ryjek`, `nogi`.
- Ślimak: `muszla`, `czulki`, `sluz`.
- Ćma: `skrzydlo-blizsze`, `skrzydlo-dalsze`, `czulki`, `pylek`.
- Mglarz / Młynarz: `plaszcz` / `fartuch`, `reka-blizsza`, `reka-dalsza`, `miech` / `worek`, `ogon`, `chmura`.
- Ropucha: `worek-gardlowy` (zwykły i nadęty), `noga-przednia`, `noga-tylna`, `korona`, `lisc`, `pysk-otwarty`; plus **portret** do okienka przed walką.

---

## C. Mapa „Okolice Osady” i lokacje

### Mapa (pion 9:16)
Ilustrowana mapa widziana z góry, lekko z ukosa. **9 miejsc połączonych jedną krętą ścieżką** od dołu (Osada) do góry (bagienko i boss). Mgła gęstnieje im wyżej. Każde miejsce jako **osobna grupa** (kod zaznacza odblokowane/zablokowane i stawia znacznik), ścieżka osobno, tło mapy osobno.

| Poz. | Lokacja | Co ma być widać |
|---|---|---|
| 1 | **Ogródek za płotem** | grządki, płotek, pierwsze smużki mgły |
| 2 | **Ścieżka z kamyków** | kamyki prowadzące do studni, komary nad nią |
| 3 | **Stara studzienka** | kamienna cembrowina, wiadro na łańcuchu |
| 4 | **Mglista łąka** | wysoka, szara trawa, kilka zgaszonych kwiatów |
| 5 | **Most z patyczków** | mostek nad strumykiem |
| 6 | **Opuszczony młyn** | mały wiatrak/młyn wodny z łopatami, z których leci mgła (mini-boss) |
| 7 | **Szumiące trzciny** | gęste trzciny i pałki wodne |
| 8 | **Bagienko** | kałuże, liście, rój komarów |
| 10 | **Legowisko Ropuchy** (boss) | wielki liść/kamień w środku bagna, najgęstsza mgła |

Plus: znacznik „tu jesteś” (mała chorągiewka wyprawy) i znacznik „zablokowane” (kłódka/gęsta mgła).

### Tła walki (pion, dół ekranu wolny na przyciski)
Pole walki zajmuje górną część ekranu; tło bez postaci, płaskie plany (daleki – średni – bliski), spokojne kolory, żeby postacie były wyraźne. Wystarczą **4 tła** na 9 lokacji:
1. Ogródek / ścieżka / studzienka
2. Łąka / most / młyn
3. Trzciny / bagienko
4. Legowisko Ropuchy (boss – ciemniej, więcej mgły)

---

## D. Mysia Osada (baza)
Jeden ekran w pionie: przytulna wioska myszy pod korzeniami/w ogrodzie, **każdy budynek jako osobna grupa** (kod robi z nich przyciski):

| Budynek | Pomysł |
|---|---|
| **Wyprawa** | brama/drogowskaz z mapą, wyjście na ścieżkę |
| **Sala Bohaterów** | największy dom, z chorągiewkami |
| **Kuźnia** | domek z naparstkowym kominem, kowadło z guzika |
| **Poligon** | plac z kukłami ze słomy |
| **Serowa Studnia** | studnia z sera, z której świeci światło |
| **Mysia Szkoła** | domek z tablicą i dzwonkiem |
| **Kramik** | budka z koszykiem i markizą |

Osada jest wolna od mgły – ciepłe, żywe kolory (kontrast do szarej krainy).

---

## Co zamawiam (etapami)
1. **Test:** Zamglony Żuk w obu paletach, w częściach – sprawdzimy rozmiar, czytelność i pomysł z dwiema paletami.
2. Pozostali zwykli wrogowie (Komar, Ślimak, Ćma, Mglarz-pomocnik).
3. Mini-boss Mglarz Młynarz i boss Zamglona Ropucha (+ portret Ropuchy).
4. Bohaterowie startowi: Bruno, Igiełka, Lukrecja, Pestka, Rumianka (poza do walki + portret).
5. Pozostali bohaterowie (9 ze Serowej Studni).
6. Mapa Okolic Osady + 4 tła walki.
7. Mysia Osada.

## Czego nie trzeba
- Klatek animacji, ataków jako osobnych rysunków, efektów (błyski, cyfry obrażeń), napisów i przycisków – to robi kod.
- Eksportu do PNG.
