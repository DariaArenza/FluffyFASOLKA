# Little Bean Defense – Biom 1: Miasto Syren (rozpiska)

Stan na 6.12.2026. **Propozycja do uwag** – liczby są startowe, sprawdzimy je symulacją. Ogólne ustalenia gry: `docs/projekt_nowy_td.md`.

## 1. Klimat i fabuła w jednym zdaniu
Podwodne miasto z muszli, korali i pereł. Ciemna **Mętna Ławica** (kraby-rabusie, mątwy, homary) chce dostać się do **Perłowego Skarbca** pod pałacem syren. Fasolka, mysia dowódczyni w bańce-hełmie, pomaga syrenom bronić miasta.

**Wygląd (do referencji):**
- Paleta: turkus i morska zieleń (woda), perła i masa perłowa (budynki), koral i łososiowy róż (akcenty), złoto (zdobienia pałacu). Wrogowie w chłodnych, mętnych kolorach: granat, fiolet, oliwkowy – żeby od razu odróżniali się od miasta.
- Flat-lay, ostro, widok 3/4, myszka bez konturu (jak w Fasolce).
- Bogata mapa z wyraźną hierarchią: **ścieżka najjaśniejsza i czytelna**, pola pod wieże wyraźne (perłowe płytki), dekoracje (domki-muszle, latarnie, kelp) tylko poza ścieżką i nie zasłaniają wrogów.
- Inny nastrój niż obecna Podwodna twierdza: tam twierdza, tu **miasto** – ulice, place, mostki, kanały.

## 2. Plansza – założenia
- Ekran 640×360 (poziomo). **Pole = 32×32 px** → ekran ma 20×11 pól.
- Mapa ma 3–4 ekrany szerokości (60–80 pól), przesuwana palcem. U dołu pasek-minimapa, na krawędziach znaczniki wrogów poza widokiem.
- Wrogowie wchodzą z lewej (morze), baza – **Perłowy Skarbiec** – jest po prawej. Gracz ma **20 serduszek**; każdy wróg, który dojdzie, zabiera 1 (duzi 2–5).
- Waluta na mapie: **perły** (za wrogów + premia za falę). Wieżę stawia się stuknięciem w wolne perłowe pole.
- **Zwrotnice = prądy morskie.** Na rozwidleniu wir-strzałka; stuknięcie przestawia odnogę. Zmiana działa na wrogów, którzy jeszcze nie minęli zwrotnicy. Krótka przerwa 1 s między przestawieniami (żeby nie „klikać w kółko”).

## 3. Wieże (5)
Każda ma **3 poziomy** (lepsze liczby + zmiana wyglądu) i **jedną wyraźną zasadę**. Zasięg w polach.

| # | Wieża | Rola | Zasada | Koszt | Zasięg | Obrażenia / działanie |
|---|---|---|---|---|---|---|
| 1 | **Harpunnica Nautilusa** – muszla nautilusa z kuszą | pojedynczy cel | Celuje w wroga **najdalej na trasie**. Strzał przebija pancerz w połowie. | 50 | 3,5 | 14 co 1,0 s |
| 2 | **Perłowa Armatka** – ostryga, która strzela perłą | obszarowa | Perła pęka i rani wszystko w kręgu 1 pola. Wolna, nie trafi szybkich szprotek, jeśli są pojedynczo. | 80 | 3 | 18 obszarowo co 2,2 s |
| 3 | **Harfa Syren** – mała harfa z koralowym łukiem | spowalniająca | Ciągła melodia: wrogowie w kręgu idą **o 35% wolniej**. Sama nie zadaje obrażeń. | 60 | 2 | spowolnienie 35% (poz. 3: 50%) |
| 4 | **Ukwiał Parzący** – kolorowy ukwiał | specjalna: pułapka | Jedyna wieża stawiana **na ścieżce** (na specjalnych płytkach przy ulicy). Parzy każdego, kto przez nią przejdzie. Nie blokuje drogi. | 40 | 0 (na polu) | 6 co 0,5 s każdemu na polu |
| 5 | **Małżowa Ferma** – kosz z małżami i perłami | specjalna: ekonomia | Nie atakuje. Po każdej fali daje perły. Im wcześniej postawiona, tym więcej zarobi. | 70 | – | +15 pereł / falę (poz. 3: +35) |

Ulepszenie: poziom 2 = 70% ceny wieży, poziom 3 = 120%. Sprzedaż zwraca 70%.

**Rezerwa (gdyby któraś nie działała):** *Bańkownica* – zamyka wroga w bańce na 2 s, potem bańka cofa go o 1 pole (nie działa na dużych).

## 4. Reguła terenu: Koncha Pałacowa
- Na pałacu wisi wielka koncha. **Ładuje się 25 s**, potem świeci – gracz stuka w nią i rozbrzmiewa **pieśń syren**.
- Fala pieśni płynie od pałacu wzdłuż wszystkich ulic w stronę wejść. Każdy wróg, którego dotknie: **stoi 1,5 s zauroczony** (serduszka nad głową) i cofa się o 1 pole.
- Bossowie i duzi wrogowie: tylko spowolnienie o połowę na 1,5 s.
- Sens: jeden mocny „ratunek” do wyczucia chwili, łatwy do zrozumienia w pierwszym biomie. Pojawia się od mapy 2.

## 5. Wrogowie – Mętna Ławica
Każdy ma jedną zasadę. Życie i szybkość względem Krabika (= 1).

| # | Wróg | Życie | Szybkość | Zasada | Od mapy |
|---|---|---|---|---|---|
| 1 | **Krabik Zbieracz** | 1 (40) | 1 | Zwykły, idzie bokiem. | 1 |
| 2 | **Szprotki** (ławica 5 rybek) | 0,3 każda | 1,8 | Szybkie, zawsze w grupie. | 1 |
| 3 | **Jeżowiec Toczący** | 3 | 0,6 | Kolce: **odporny na spowolnienie** w połowie. | 1 |
| 4 | **Meduza Dryfka** | 1,5 | 0,8 | Po śmierci dzieli się na **2 małe meduzki**. | 2 |
| 5 | **Mątwa Atramentowa** | 1,5 | 1,1 | Trafiona pierwszy raz puszcza chmurę atramentu: wieże w kręgu 1,5 pola **nie strzelają 2 s**. | 3 |
| 6 | **Krab Pustelnik** | 2,5 | 0,7 → 1,5 | Ma muszlę: dopóki jej nie rozbijesz (pierwsze 40% życia), dostaje połowę obrażeń. Bez muszli biegnie szybko. | 3 |
| 7 | **Rozdymka** | 4 | 0,7 | Po mocnym trafieniu nadyma się na 3 s: obrażenia o połowę mniejsze, ale idzie jeszcze wolniej. | 4 |
| 8 | **Ośmiorniczka Sanitariuszka** | 1,5 | 0,9 | Co 3 s leczy wrogów obok siebie. Dobrze ją zdjąć pierwszą. | 4 |
| B | **Kapitan Homar** (boss) | 60 | 0,5 | Co 12 s **zaciska szczypce na najbliższej zwrotnicy** – nie da się jej przestawić przez 8 s. Na 50% życia wzywa ławicę szprotek. Zabiera 5 serduszek. | 5 |

Wygląd wrogów: okrągłe, „fasolkowe” sylwetki jak myszka, ale w mętnych kolorach, z drobnym atrybutem rabusia (opaska, worek, łatka).

## 6. Pięć map (szkice)
Legenda szkiców (1 znak = 2 pola w poziomie, 1 pole w pionie, 11 wierszy = wysokość ekranu):
`S` wejście wrogów · `P` Perłowy Skarbiec (baza) · `=` ulica (ścieżka) · `Z` zwrotnica-prąd · `o` perłowe pole pod wieżę · `u` płytka na ukwiał (przy ulicy) · `#` budynki i dekoracje · `~` otwarta woda

### Mapa 1 – Rynek Muszli (zwykła, nauka)
3 ekrany (60 pól). Jedna ulica z jednym rozwidleniem tuż przed placem – gracz uczy się zwrotnicy. 8 fal. Wieże: Harpunnica, Armatka, Harfa. Wrogowie: Krabik, Szprotki, Jeżowiec.
```
~~~~~~####~~~~~~~~####~~~~~~~~~~
~~oo~~####~~oo~~~~####~~oo~~~###
S=====o~~~~=====~~~~~~=====~~###
~~~~=====~~=~~=====~~~=~~~=~~###
~~oo~~~~=~~=~~~oo~=~~~=~~~=====P
~~~~~~~~=====~~~~~=====Z~~~~~~#P
~~oo~~~~~~~~~~oo~~~~~~=~~~~~~~#P
~~~~~~####~~~~~~~~####=========P
~~~~~~####~~oo~~~~####~~~~oo~###
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~###
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
```

### Mapa 2 – Ogrody Koralowe (zwykła)
3 ekrany. Ulica robi pętlę wokół koralowego ogrodu, dwie zwrotnice: krótka droga obok ogrodu albo długa wokół niego (dłuższa = więcej czasu dla wież). 10 fal. **Nowe:** Ukwiał, Koncha Pałacowa, Meduza.
```
~~~~####~~~~~~~~~~~~~~~~~~~~~###
~oo~####~~~oo~~~~~~~oo~~~~~~~###
S==========Z==========Z~~~~~~###
~~~~~u~~~~~=~~~####~~~=~~~~~~~#P
~~oo~~~~~~~=~~~####~~~=======~#P
~~~~~~~~~~~=~~~####~~~~~~~~~====P
~~~~~~oo~~~=~~~~oo~~~~~~~~~~=~#P
~~~~~~~~~~~=============u====~#P
~~~~####~~~~~~oo~~~~~~~~~oo~~###
~~~~####~~~~~~~~~~~~~~~~~~~~~###
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
```

### Mapa 3 – Kanały Pereł (zwykła)
3,5 ekranu (70 pól). **Dwa wejścia** (góra i dół), drogi łączą się na mostku, dalej znów rozwidlenie. 12 fal. **Nowe:** Małżowa Ferma, Mątwa, Krab Pustelnik.
```
S=======Z========~~~~~~####~~~~~~~
~~oo~~~~=~~~~~~=~~~oo~~####~~~~###
~~~~~~~~=~~oo~~=~~~~~~~~~~~~oo~###
~~####~~=~~~~~~=====~~~~~~~~~~~#P
~~####~~=~~~~~~~~~~=~~~~Z========P
~~~~~~~~==========u=====Z~~~~~~#P
~~oo~~~~~~~~~~~~~~~=~~~~=========P
~~~~~~~~~~~~oo~~~~~=~~~~~~~~oo~#P
~~####~~~~~~~~~~~~~=~~####~~~~~###
S===================~~####~~~~~###
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
```

### Mapa 4 – Zatopiony Amfiteatr (trudniejsza)
4 ekrany (80 pól). Dwa wejścia, trzy zwrotnice, w środku amfiteatr: krótka droga przez scenę (mało miejsca na wieże) albo długa po schodach widowni. 14 fal. **Nowe:** Rozdymka, Ośmiorniczka Sanitariuszka. Gwiazdka-wyzwanie np. „bez Konchy”.
```
S====Z===========~~~~~~~~~~~~~~~~~~~~~~~
~~oo~=~~~~~oo~~=~~~~oo~~~~~~~####~~~~###
~~~~~=~~~~~~~~~==========Z~~~~####~~~###
~~##~=~~~~####~~~~~~~~~~~=~~~~~~~~~~~~#P
~~##~=====####==u=======~=~~oo~~~~Z====P
~~~~~~~~~=~~~~~~~~~~~~~=~=~~~~~~~~=~~~#P
~~oo~~~~~=~~~oo~~~~oo~~=====~~~~~~=====P
~~~~~~~~~=~~~~~~~~~~~~~~~~=======~=~~~#P
~~##~~~~~=~~~~####~~~~~~~~~~~~~~=====###
S=========~~~~####~~~~~~~oo~~~~~~~~~~###
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
```

### Mapa 5 – Pałac Syren (boss)
4 ekrany. **Trzy wejścia** schodzą ulicami do placu przed pałacem, trzy zwrotnice. 15 fal, w ostatniej **Kapitan Homar**, który blokuje zwrotnice – trzeba z góry zaplanować obronę każdej odnogi.
```
S=======Z==============~~~~~~~~####~~~~~
~~oo~~~~=~~~~oo~~~~~~=~~~~oo~~~####~~###
~~~~~~~~=~~~~~~~~~~~~=~~~~~~~~~~~~~~~~#P
S=========u=======Z==============~~~~~#P
~~~~~####~~~~~~~~~=~~~~~~~~~~~~~=~~~~~#P
~~oo~####~~~oo~~~~=~~~~oo~~~~~~~Z=======P
~~~~~~~~~~~~~~~~~~=~~~~~~~~~~~~~=~~~~~#P
S==========Z=======~~~~~####~~~~=~~~~~#P
~~~~oo~~~~~=~~~~~~~~~~~~####~~~~=~~~~###
~~~~~~~~~~~===========================###
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
```

## 7. Kolejność nowości (bez skoków trudności)
| Mapa | Ekrany | Wejścia | Zwrotnice | Fale | Nowe wieże | Nowi wrogowie |
|---|---|---|---|---|---|---|
| 1 Rynek Muszli | 3 | 1 | 1 | 8 | Harpunnica, Armatka, Harfa | Krabik, Szprotki, Jeżowiec |
| 2 Ogrody Koralowe | 3 | 1 | 2 | 10 | Ukwiał + Koncha | Meduza |
| 3 Kanały Pereł | 3,5 | 2 | 2 | 12 | Małżowa Ferma | Mątwa, Pustelnik |
| 4 Zatopiony Amfiteatr | 4 | 2 | 3 | 14 | – | Rozdymka, Ośmiorniczka |
| 5 Pałac Syren | 4 | 3 | 3 | 15 | – | Kapitan Homar (boss) |

Przed mapą 5 gracz ma już wszystkie 5 wież biomu. Wolne miejsce na „ulubioną wieżę” z innych biomów zaczyna działać dopiero w biomie 2.

## 8. Lista grafik do referencji (dla grafika)
1. **Kafelki:** ulica (prosta, zakręt, rozwidlenie, mostek), perłowe pole pod wieżę, płytka na ukwiał, woda, krawędzie.
2. **Zwrotnica-prąd:** wir ze strzałką w dwóch położeniach + wersja „zaciśnięta przez Homara”.
3. **Perłowy Skarbiec / pałac** z Konchą (koncha: ładowanie, gotowa – świeci, fala pieśni).
4. **5 wież × 3 poziomy** (poziom widać po wyglądzie, np. więcej złota i pereł).
5. **8 wrogów + boss**, każdy z widoczną zasadą (muszla pustelnika, nadęta rozdymka, chmura atramentu, małe meduzki).
6. **Dekoracje:** domki-muszle, koralowe wieżyczki, latarnie z perłami, kelp, ławki, łuki – poza ścieżką.
7. **Fasolka-dowódczyni** w bańce-hełmie (stoi przy pałacu, w skinie i czapce gracza).
8. **Ikony HUD:** perła (waluta), serduszko, przycisk Konchy, ×2, fala.

## 9. Pytania do użytkowniczki
1. Wieże – czy któraś do wymiany (np. Ferma → Bańkownica)?
2. Koncha Pałacowa jako reguła terenu – pasuje, czy wolisz coś biernego (np. prądy, które same się zmieniają)?
3. Kto jest wrogiem – Mętna Ławica z Kapitanem Homarem może być?
4. Mapy – kształty szkiców to tylko układ; po referencji graficznej poprawię je do Twoich rysunków.
