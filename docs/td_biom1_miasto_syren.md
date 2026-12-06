# Little Bean Defense – Biom 1: Miasto Syren (rozpiska)

Stan na 6.12.2026 (wersja 2: po referencjach graficznych i sugestiach). **Propozycja do uwag** – liczby są startowe, sprawdzimy je symulacją. Ogólne ustalenia gry: `docs/projekt_nowy_td.md`.

## 1. Klimat i fabuła w jednym zdaniu
Podwodne miasto z muszli, korali i pereł. Ciemna **Mętna Ławica** (kraby-rabusie, mątwy, homary) chce dostać się do **Perłowego Skarbca** pod pałacem syren. Fasolka, mysia dowódczyni w bańce-hełmie, pomaga syrenom bronić miasta.

**Wygląd – według referencji użytkowniczki (6.12.2026), robimy jak najbliżej nich.** Pliki: `docs/ref_miasto_syren/`.

| Plik | Co pokazuje |
|---|---|
| `mapa_szkic_granat.webp` | układ mapy: ulica, zwrotnica-wir, mostki, perłowe pola, pałac |
| `mapa_z_wiezami_granat.webp` | **główny wzór**: mapa z wieżami, wrogami i Fasolką |
| `mapa_z_wiezami_turkus.webp` | ten sam układ w jaśniejszej, turkusowej palecie |
| `wieze.webp` | 5 wież na postumentach (poziom 1) |
| `dekoracje_i_wrogowie.webp` | dekoracje (górny rząd) i wrogowie (dolny rząd) |
| `dekoracje_2.webp` | syreny z włosami (3 warianty), sztandary z trójzębem i muszlą, latarnia wisząca, fontanna, cokoły, waza z koralami |
| `dekoracje_3.webp` | brama-pergola z muszlą i perłami, łuki z bluszczem, kamienne posągi syren (z perłą, z trójzębem), latarnie (wysięgnik, girlanda, kula), małże na cokołach, donice, fontanna |
| `dekoracje_4.webp` | (6.12.2026) zestaw budynków i drobiazgów: altany z syrenami, kopuła-szklarnia z koralami, latarnia-wieża, brama z muszlą i sztandarami, wodospad w ramie, stragan ze skrzynią pereł, ławka-muszla, kryształy, misy z koralem, kelp |
| `architektura_2.webp` | pałac z Konchą, altany z kopułami, akwedukty, łuki, schody, kolumny |

Co wynika z referencji:
- **Paleta: bez sztywnych ograniczeń, byle był podwodny klimat** – woda, światło z góry, głębia. Na start według referencji: granat i fiolet albo turkus (woda, skały), lawenda i masa perłowa (budynki), róż i fiolet (korale), złoto (zdobienia, latarnie). Każda mapa może mieć trochę inny nastrój.
- **Ulica kremowa** z obwódką (złotą albo niebieską), zawsze najjaśniejsza rzecz na mapie. Wrogowie idą po niej, więc są dobrze widoczni.
- **Pola pod wieże:** okrągłe perłowe krążki na skalnych słupach. Postawiona wieża stoi na **złoto-lawendowym postumencie**.
- **Zwrotnica:** niebieski wir na skrzyżowaniu ze strzałkami pokazującymi kierunek.
- **Pałac:** po prawej, z ogromną muszlą i perłą nad wejściem – to **Koncha Pałacowa**. Obok posągi syren i schody.
- **Fasolka:** ta sama biała myszka co w grze Fasolka – **wyglądu nie zmieniamy** (ustalone 6.12.2026), stoi przy pałacu.
- Dekoracje: domki z kopułami, mostki nad przepaściami, wodospady, targ z perłami, latarnie z perłą, sztandary z trójzębem, łuki, beczki, kelp, ławice rybek w tle. Wszystko poza ulicą.
- Flat-lay, ostro, widok 3/4, miękkie kształty bez grubych konturów.
- **Technicznie – jak w Podwodnej twierdzy w Fasolce:** bez grafika. Użytkowniczka robi referencje, my się nimi inspirujemy i **rysujemy w kodzie** mapy, wieże, wrogów, wir i Konchę (płasko). Pod spód idzie malowane tło (wymiary: punkt 1a). Trasę i pola ustawiamy w kodzie.

### 1a. Tła map – wymiary
- Tło to **sama sceneria bez ulicy i perłowych pól** (budynki w tle, skały, korale, wodospady, światło z góry) – ulicę, pola i wieże rysuje kod na wierzchu. Środek wysokości, gdzie biegną ulice, spokojniejszy.
- Tło leży pod spodem w ok. 35% krycia i przesuwa się **o połowę wolniej niż mapa** (paralaksa – daje głębię), w poziomie i w pionie, więc jest mniejsze niż mapa.
- **Wszystkie mapy mają ten sam rozmiar: 40×24 pola = 1280×768 px** (zmiana 6.12.2026: bardziej „w kwadracie”, poziomo, ale idzie też do góry; wcześniej 60×16). Przesuwa się je palcem w obu kierunkach. Na telefonie każda mapa wygląda tak samo – ta sama wielkość pól i ten sam kawałek mapy na ekranie (wysokość widoku zawsze 360 px, szerokość zależy tylko od kształtu telefonu). Trudniejsze mapy różnią się układem ulic, a nie rozmiarem – 40×24 to i tak więcej pól niż dawne 80×11.
- **Mapy 40×24 pól (1280×768 px logicznie) – tło 2080×1128 px** (proporcje ok. 1,84 : 1; podwójna rozdzielczość). Wyliczenie: wysokość 360 + (768 − 360) × 0,5 = 564 → ×2 = 1128; szerokość dla najszerszego telefonu (widok 800) 800 + (1280 − 800) × 0,5 = 1040 → ×2 = 2080. Na zwykłych ekranach boki tła są lekko przycięte – ważne rzeczy trzymaj w środkowych ~1700 px szerokości. (Stare tła 2000×676 były do map 60×16.)
- Obecne tła 2000×563 też zadziałają: gra je powiększy i przytnie boki, będą tylko trochę mniej ostre.
- WebP, jakość 60–70, bez przezroczystości, bez ziarna i drobnego szumu (źle się kompresuje); cel ok. 100–200 KB na plik. Lewa i prawa krawędź nie muszą do siebie pasować (tło się nie zapętla).
- Nazwy: `td/img/tlo_syreny_1.webp` … `tlo_syreny_5.webp`.

## 2. Plansza – założenia
- Ekran 640×360 (poziomo). **Pole = 32×32 px** → ekran ma 20×11 pól, a mapa 40×24 (ok. 2 ekrany w bok i 2 w górę).
- Mapa ma zawsze 40×24 pola, przesuwana palcem w poziomie i w pionie. W prawym dolnym rogu mała minimapa, na krawędziach znaczniki wrogów poza widokiem.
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

Ukwiał na referencji stoi na postumencie tuż przy ulicy – tak zostaje: **płytka ukwiału dotyka ulicy**, a ukwiał parzy wrogów na sąsiednim odcinku ulicy.

### Kombinacje wież (z sugestii użytkowniczki)
Kombinacje działają **przez stan wroga**, a nie przez stawianie wież obok siebie – dzięki temu łatwo je zrozumieć: wróg ma ikonkę stanu, a inna wieża zadaje mu więcej.

| Kombinacja | Działanie |
|---|---|
| Harfa → Armatka | wróg **zauroczony** melodią (nutka nad głową) dostaje +30% od wybuchów perły |
| Ukwiał → Harpunnica | wróg **oparzony** (różowa iskra, 2 s) dostaje +30% od harpuna |
| Harfa + Harfa | melodie się nakładają: spowolnienie do 55% (zwykle liczy się tylko najsilniejsza) |
| Ferma + dowolna wieża | wróg pokonany w zasięgu Fermy daje +1 perłę |

Kombinacje pokazujemy w opisie wieży i w krótkiej podpowiedzi, gdy pierwszy raz zadziałają.

**Rezerwa (gdyby któraś nie działała):** *Bańkownica* – zamyka wroga w bańce na 2 s, potem bańka cofa go o 1 pole (nie działa na dużych).

## 4. Mechaniki terenu: prądy i pieśni syren
Tożsamość biomu: **gracz nie tylko stawia wieże, ale kieruje trasą wrogów (prądy) i wybiera moment pieśni (Koncha).** Więcej mechanik w tym biomie nie dodajemy.

### 4a. Prądy morskie
- **Zwrotnice** (wir ze strzałkami) – jak w punkcie 2.
- **Pasy prądu** (od mapy 3): odcinki ulicy z widocznymi smugami wody i strzałkami. Prąd „z drogą” przyspiesza wrogów o 40%, prąd „pod drogę” na zakręcie spowalnia o 30%. Zwrotnicą wybierasz, czy wrogowie pójdą szybką krótką drogą, czy wolną.
- Duzi wrogowie mogą zablokować zwrotnicę (Kapitan Homar).
- Wróg płynący pod prąd – zostawiamy na następne podwodne biomy.

### 4b. Koncha Pałacowa i trzy pieśni
- Wielka muszla nad wejściem do pałacu **ładuje się 25 s**, potem świeci. Stuknięcie = pieśń.
- **Wybór w trakcie gry:** gdy Koncha świeci, stuknięcie rozkłada wachlarz z odblokowanymi pieśniami (1–3 muszelki), drugie stuknięcie wybiera pieśń. Po pieśni Koncha ładuje się od nowa.

| Pieśń | Działanie | Odblokowanie |
|---|---|---|
| **Pieśń Przypływu** | fala płynie od pałacu ulicami: każdy wróg stoi 1,5 s zauroczony i cofa się o 1 pole; duzi tylko zwalniają | mapa 2 |
| **Pieśń Ukojenia** | wszyscy wrogowie na ekranie idą o połowę wolniej przez 5 s (i są „zauroczeni” – kombinacja z Armatką) | mapa 3 |
| **Pieśń Rozbicia** | gracz stuka w miejsce na ulicy: perłowy wybuch zadaje duże obrażenia na odcinku 3 pól | po pokonaniu Homara (do gry na nowo i na trudniejszych poziomach) |

### 4c. Drobne zdarzenia podczas fal (z sugestii)
- **Zagubiona perła** (od mapy 1): niektóre Krabiki niosą worek (jak na referencji). Pokonany przed połową trasy upuszcza 10 pereł; jeśli dojdzie dalej, worek przepada.
- **Niespodziewany przypływ** (od mapy 4): na kilka sekund jeden odcinek ulicy staje się pasem prądu – mapa ostrzega 3 s wcześniej.
- **Kwitnący koral** – odkładamy na później (wymaga, żeby wrogowie coś niszczyli, a tego w biomie nie ma).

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

Wygląd wrogów – według `dekoracje_i_wrogowie.webp` i mapy z wieżami: krągłe sylwetki, głównie fioletowe, z groźnymi żółtymi oczami; rabusie mają czarną opaskę na oczach.

| Wróg | Referencja |
|---|---|
| Krabik Zbieracz | pomarańczowy krab w opasce z workiem (mapa z wieżami) |
| Szprotki | niebieskie rybki – pojedyncza i ławica |
| Jeżowiec Toczący | fioletowy jeżowiec |
| Meduza Dryfka | różowa meduza (do dorysowania: 2 małe meduzki) |
| Mątwa Atramentowa | fioletowa kałamarnica (do dorysowania: chmura atramentu) |
| Krab Pustelnik | pomarańczowy krab w opasce w muszli (do dorysowania: bez muszli) |
| Kapitan Homar | fioletowy homar w koronie z rozgwiazdy |
| Rozdymka, Ośmiorniczka | **brak referencji** – do narysowania |

## 6. Pięć map (szkice)
Legenda szkiców (1 znak = 2 pola w poziomie, 1 pole w pionie). **Szkice mają jeszcze 11 rzędów – w kodzie przerabiamy je na 40×24 pola (mapa 1 już przerobiona: wejście z lewego dołu, pałac w prawym górnym rogu).**
`S` wejście wrogów · `P` Perłowy Skarbiec (baza) · `=` ulica (ścieżka) · `Z` zwrotnica-prąd · `o` perłowe pole pod wieżę · `u` płytka na ukwiał (przy ulicy) · `#` budynki i dekoracje · `~` otwarta woda

### Mapa 1 – Rynek Muszli (zwykła, nauka)
Jedna ulica z jednym rozwidleniem tuż przed placem – gracz uczy się zwrotnicy. 8 fal. Wieże: Harpunnica, Armatka, Harfa. Wrogowie: Krabik, Szprotki, Jeżowiec.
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
Ulica robi pętlę wokół koralowego ogrodu, dwie zwrotnice: krótka droga obok ogrodu albo długa wokół niego (dłuższa = więcej czasu dla wież). 10 fal. **Nowe:** Ukwiał, Koncha Pałacowa, Meduza.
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
**Dwa wejścia** (góra i dół), drogi łączą się na mostku, dalej znów rozwidlenie. 12 fal. **Nowe:** Małżowa Ferma, Mątwa, Krab Pustelnik.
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
Dwa wejścia, trzy zwrotnice, w środku amfiteatr: krótka droga przez scenę (mało miejsca na wieże) albo długa po schodach widowni. 14 fal. **Nowe:** Rozdymka, Ośmiorniczka Sanitariuszka. Gwiazdka-wyzwanie np. „bez Konchy”.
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
**Trzy wejścia** schodzą ulicami do placu przed pałacem, trzy zwrotnice. 15 fal, w ostatniej **Kapitan Homar**, który blokuje zwrotnice – trzeba z góry zaplanować obronę każdej odnogi.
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
| Mapa | Wejścia | Zwrotnice | Fale | Nowe wieże i pieśni | Nowi wrogowie i zdarzenia |
|---|---|---|---|---|---|
| 1 Rynek Muszli | 1 | 1 | 8 | Harpunnica, Armatka, Harfa | Krabik (worek z perłą), Szprotki, Jeżowiec |
| 2 Ogrody Koralowe | 1 | 2 | 10 | Ukwiał, Koncha + Pieśń Przypływu | Meduza |
| 3 Kanały Pereł | 2 | 2 | 12 | Małżowa Ferma, Pieśń Ukojenia, pasy prądu | Mątwa, Pustelnik |
| 4 Zatopiony Amfiteatr | 2 | 3 | 14 | – | Rozdymka, Ośmiorniczka, Niespodziewany przypływ |
| 5 Pałac Syren | 3 | 3 | 15 | – (po wygranej: Pieśń Rozbicia) | Kapitan Homar (boss) |

Przed mapą 5 gracz ma już wszystkie 5 wież biomu. Wolne miejsce na „ulubioną wieżę” z innych biomów zaczyna działać dopiero w biomie 2.

## 8. Postęp gracza (z sugestii – propozycja)
- **3 gwiazdki na mapę:** 1 za wygraną, 1 za wygraną bez utraty serduszek, 1 za wyzwanie mapy (np. „bez Konchy”, „najwyżej 4 rodzaje wież”, „zbierz wszystkie worki z perłami”).
- **Sekretne zadanie** na każdej mapie (np. stuknij 3 ukryte rozgwiazdy w dekoracjach) – nagroda kosmetyczna.
- **Nagrody tylko kosmetyczne:** peleryny i bańki-hełmy dla Fasolki-dowódczyni, wygląd postumentów wież, dekoracje. Zapisane w zapisie nowej gry (Fasolki nie ruszamy).
- **Bez stałych ulepszeń mocy** (bez drzewka), żeby wcześniejsze mapy nie robiły się za łatwe. Ustalone 6.12.2026.
- Warianty wież (np. inny wygląd i drobna zmiana działania) – później, po pierwszych 3 biomach.

## 9. Grafika – co jest, co rysujemy w kodzie
**Jest (referencje):** styl mapy, ulica, perłowe pola, wir-zwrotnica, pałac z Konchą, Fasolka-dowódczyni, 5 wież (poziom 1), dekoracje, 7 wrogów + boss.

**Do narysowania w kodzie (bez referencji, wymyślamy w tym stylu):**
1. **Wieże poziom 2 i 3** (np. więcej złota, większa perła, dodatkowe struny harfy).
2. **Rozdymka** (zwykła i nadęta) i **Ośmiorniczka Sanitariuszka** (z apteczką albo plasterkiem).
3. Stany wrogów: Pustelnik bez muszli, 2 małe meduzki, chmura atramentu; ikonki stanów nad głową: nutka (zauroczony), różowa iskra (oparzony).
4. **Wir-zwrotnica** w dwóch kierunkach i wersja zaciśnięta szczypcami Homara.
5. **Koncha:** ładowanie / gotowa (świeci) + fala pieśni; ikonki 3 pieśni (Przypływ, Ukojenie, Rozbicie).
6. **Pas prądu** na ulicy (smugi i strzałki), ostrzeżenie przed przypływem.
7. **Ikony HUD:** perła, serduszko, fala, ×2, gwiazdka, worek z perłami.
8. **Mapy 2–5** w tym stylu, według szkiców z punktu 6 (każda 40×24 pola); tła z referencji można dorobić później.

## 10. Ustalenia z 6.12.2026
- Paleta bez sztywnych ograniczeń, ważny podwodny klimat.
- Fioletowy krab z referencji nie wchodzi (to była tylko propozycja).
- Pieśń wybierana w trakcie gry (wachlarz przy Konsze).
- Nagrody tylko kosmetyczne, bez drzewka ulepszeń mocy.
- Grafika: referencje użytkowniczki → rysujemy w kodzie, tło pod spodem (punkt 1a). Bez grafika i bez PDF-ów.

## Podgląd referencji
![Mapa z wieżami – główny wzór](ref_miasto_syren/mapa_z_wiezami_granat.webp)
![Wieże](ref_miasto_syren/wieze.webp)
![Dekoracje i wrogowie](ref_miasto_syren/dekoracje_i_wrogowie.webp)
![Szkic mapy](ref_miasto_syren/mapa_szkic_granat.webp)
![Wariant turkusowy](ref_miasto_syren/mapa_z_wiezami_turkus.webp)

## 11. Kod – folder `td/` (stan 6.12.2026)
Osobna gra, zwykłe skrypty ładowane po kolei z `td/index.html` (jak w Fasolce).

| Plik | Co zawiera |
|---|---|
| `js/00_podstawy.js` | płótno, `T=32`, `VH=360`, `TLO_KRYCIE` (0,35), `TLO_PARALAKSA` (0,5), kolory `KOL`, pomocnicze (`rr`, `perla`, `poswiata`, `losZ`) |
| `js/10_mapa1.js` | `MAPA1` – Rynek Muszli 40×24 wg wzoru wysp: odcinki trasy (wejście z bramy w lewym dole → rozwidlenie (13,14): krótka górą, długa dołem → pałac), zwrotnica, 2 mosty nad szczelinami, 14 perłowych pól, `wyspy` = 5 dzielnic (krople `k: [cx, cy, rx, ry]` w polach zlewane w jedną plamę, opcjonalne zatoczki `z`, wysokość urwiska `h` ok. 24–26 px), wodospady, ~33 dekoracje (duże budynki na osobnych wyspach, wokół nich mniejsze ozdoby); `DEKO_ROZMIAR` (widoczny rozmiar); `wygladz` (łagodne zakręty), `zbudujMape`, `aktualnaTrasa`, `punktNaTrasie` |
| `js/20_rysuj_mapa.js` | stała warstwa (`przygotujWarstwe`): wyspy i akcenty (26), brama, mosty z łukami, złoto-miodowa ulica z gwiazdkami (`rysujUlice`), perłowe pola, dekoracje; drobne ozdoby (`mozaika`, `trawaMorska`, `muszlaZPerla`, `krysztal`, `misaKoral`, `lawkaMuszla`); co klatkę: głębia (świecąca turkusowa woda przy dole, promienie, ryby, meduzy, bąbelki), woda w wodospadach, strzałki trasy, wir-zwrotnica |
| `js/21_rysuj_dekoracje.js` | dekoracje `DEKO.*` (targ, latarnia, korale – `rysujKoral` z opcjonalną paletą, kelp, małż, rozgwiazda, beczka, kosz, skrzynia), brama wejścia, ciemny pierwszy plan, **Fasolka – ta sama myszka co w grze Fasolka (nie zmieniamy jej wyglądu)**, poświaty |
| `js/22_architektura.js` | wspólne elementy budynków (`oknoL`, `kolumna`, `gzyms`, `balustradka`, `iglica`, `kopulaC` – kopuła cebulasta nieb/roz/law, `daszek`, `wiezyczka`, `muszlaWachlarz`) i z nich: `DEKO.dom` (kamienica z balkonem, kopułą i wieżyczką), `DEKO.altana`, `DEKO.luk` (ruina akweduktu), `rysujPalac` (4 wieże, różowa Koncha-portal, perła w koronie, syreny w niszach, schody z latarniami) |
| `js/23_syreny_ozdoby.js` | wg `dekoracje_2.webp`: `syrena(c, x, y, s, wariant, rekwizyt)` – syrena z włosami, warianty 0 korona/turkus, 1 ciemne włosy/koral/fiolet, 2 różowe/kwiat/mięta, 3 kamienny posąg (`SYRENY`); rekwizyt `perla`/`trojzab`; `sztandarWiszacy` (godło `trojzab`/`muszla`); `DEKO.posag` (syrena na cokole, 4. pole wpisu = wariant), `DEKO.sztandar` (4. pole = godło), `latarniaW` (wisząca), `fontanna`, `cokolMuszla`, `cokolPerla`, `waza` |
| `js/24_ozdoby_perlowe.js` | wg `dekoracje_3.webp`: `DEKO.bramaPerel` (skala 0,75), `lukBluszcz`, `posagKamien` (4. pole: `perla`/`trojzab`), `latarniaWys`, `girlanda`, `latarniaKula`, `malzCokol`, `donica`, `kamienKoral`, `slupekPerla`; pomocnicze `bluszcz`, `slup`, `malzPerla`, `latarenka`; `SWIATLA_DEKO` – gdzie świecą latarnie (czyta `rysujSwiatla`) |
| `js/25_wieze.js` | wg `wieze.webp`: `WIEZE_DANE` (nazwa, koszt, zasięg, opis), `KOSZT_ULEPSZ`, `ZWROT_SPRZEDAZ`, `postument` (złoto-lawendowy, poz. 2–3 więcej złota), `rysujWieze(c, typ, x, y, poz, kat, skala)`, `WIEZA_RYS.harpun/armatka/harfa/ukwial/ferma` |
| `js/26_wyspy.js` | dzielnice: `poleDzielnicy` + `obrysDzielnicy` (pole sił z kropli → poziomica marching squares → wygładzenie Chaikina → Path2D), `zbudujLad` (WYSPY z `x0, x1, gora, dol` + LAD = suma), `owalSkalny` (tylko skały tła), `rysujWyspy` (najpierw `rysujPlycizne` wszystkich, potem od tyłu do przodu; wodospady zaraz po swojej wyspie), `rysujWyspe` (niskie urwisko przechodzące u dołu w turkus, cienkie warstwy skały, jasny brzeg, jednolity fiolet), `rysujAkcenty` (korale, kryształy, muszle, głazy na brzegach – nie na ulicy, polach, budynkach), `naLadzieXY` (maska co 8 px); co klatkę `rysujLune`, `rysujRefleksy` (na wodzie) |
| `js/27_budynki_wysp.js` | wg `dekoracje_4.webp` + własne: `swiatynia`, `swiatyniaSyren`, `galeria`, `kaplica`, `domek`, `kamienica`, `szklarnia`, `latarniaMorska`, `rotunda`, `kaskada`, `bramaMuszli`, `szyld`, `lawka`, `misa`, `sadzawka`, `pomost`, `lodka` (łódka-muszla); światła dopisane do `SWIATLA_DEKO` |
| `js/28_wzor_wysp.js` | ozdoby z wzoru wysp: `drzewoKoral`, `ruiny`, `kramik` (żagiel-markiza), `obserwatorium` (globus), `schodySkalne`, `glaz`, `krysztalD`; światła do `SWIATLA_DEKO` |
| `js/29_glebia_wysp.js` | głębia mapy: dalekie sylwetki we mgle (`rysujWidokTla`), niskie skały w wodzie (`rysujSkalyTla`, `SKALY_TLA`), oczka i piana pod wodospadami (`rysujOczkoWodospadu`), mech i glony na brzegach wysp (`rysujMech`), zwisające wodorosty (`rysujZwisy`), ciemna ramka z sylwetek (`RAMKA1`, `rysujRamke`), `DEKO.skalaKrysztaly` |
| `js/29b_ozywienie_mapy.js` | ożywienie mapy (12c): `rysujFakture` (plamy i kamyki na wierzchu wysp, kępki kwiatów), `rysujGlebiny` (ciemne głębiny z dala od lądu, miejsca `KELP_WODY`), `rysujPiasekPlycizny` (piasek, kamyki, muszelki na płyciźnie), `rysujPlacyki` (placyki pod budynkami z `PLACYK`, ścieżka z płyt do ulicy, rabaty `RABATY`), `AKCENT_DZIELNICY` (kolor akcentu dzielnicy), `rysujKregiSwiatla` (ciepłe kręgi pod latarniami); co klatkę `rysujWodorostyWody`, `rysujOzywienie` (plamy światła na lądzie, kolorowe rybki `RYBKI`, bąbelki z kryształów) – ruch wyłączony przy `CALM` |
| `js/29c_ruch_ozdob.js` | sztandary i wiszące latarnie w ruchu (12d): przy pieczeniu warstwy (`zacznijZapisRuchu`/`skonczZapisRuchu` w `przygotujWarstwe`) `sztandarWiszacy` i `latarniaWisz` zapisują się jako obrazki do `RUCHOME` zamiast do warstwy; `rysujRuchomeOzdoby` co klatkę – sztandar faluje paskami, latarnia kołysze się na haku; przy `CALM` stoją |
| `js/29d_mieszkancy_meta.js` | mieszkańcy (12e, Q): `przygotujMieszkancow` szuka miejsc (`wolnyLadXY`, `naRysunkuXY` – z dala od ulicy, pól, obrysów budynków, pałacu i ozdób), `MIESZKANCY` = 4 kraby (`krab`, chodzą bokiem) i 3 koniki morskie (`konik`, w wodzie przy środku mapy); `rysujMieszkancow` co klatkę. Start i meta (12e, T): `rysujStartMete` – ciemny prąd wpływający na ulicę, linia startu z płytek (`liniaTrasy`), złota linia mety przed schodami pałacu, serduszko (`serce`) nad Fasolką. Przy `CALM` bez ruchu |
| `js/29e_kaustyka.js` | K4: refleksy z tafli (miękkie falujące pierścienie, stała siatka) tylko na wolnym kamieniu – `przygotujKaustyke` robi maskę (ląd bez ulicy, pól, budynków, kęp i pałacu), `rysujKaustyke` co klatkę w widoku kamery. Przy `CALM` nieruchome |
| `sprawdz_uklad.js` | skrypt sprawdzający układ: `node td/sprawdz_uklad.js` – dekoracje i pola na kamieniu, dekoracje nie nachodzą na siebie ani drobne ozdoby brzegu na nie (prawdziwe piksele rysunku: `obrysyDeko` w `21_rysuj_dekoracje.js`), nic na ulicy, ulica na lądzie/moście, pod mostami woda, skały tła w wodzie, ramka nic nie zasłania |
| `js/30_kamera_hud.js` | kamera (przesuwanie w obu kierunkach, bezwładność), stuknięcia (zwrotnica, pole), mała minimapa w prawym dolnym rogu, HUD |
| `js/31_budowanie.js` | `perly` (start 120), lista `wieze`, menu nad polem (`otworzMenu`, `stuknijMenu`, `rysujMenuBud`): budowa z wież mapy (`MAPA1.wieze`), ulepsz, sprzedaj (70%), zasięg wybranej wieży; `rysujWieze_wszystkie` (skala 1,25) |
| `js/99_start.js` | start, dopasowanie ekranu (wysokość widoku zawsze 360), tło z paralaksą, pętla |

Tła (2000×1085, od użytkowniczki 6.12.2026, druga wersja): 1 Rynek (plac z mozaiką muszli i straganami), 2 Ogrody (baseny, wodospady, korale), 3 Kanały (most z muszlą), 4 Amfiteatr (ruiny, posąg syreny z trójzębem), 5 Pałac (Koncha, syreny w niszach).
Wieże: stawianie, ulepszanie i sprzedaż działają (bez strzelania – wrogów jeszcze nie ma).

**Zmiany 6.12.2026 (czat o wieżach):** perłowe pola jaśniejsze (kremowy krążek, złoty brzeg, poświata, pulsujący pierścień i iskierka na wolnych polach) – po ulicy najjaśniejsze na mapie; ulica szersza (`UL_SZER` 42); strefy kolorów skał (`przebarwStrefy`: turkus, róż, błękit, brzoskwinia, część lawendowa); płaskie plamy na ziemi (mozaika, piasek, trawa morska) i nowe drobiazgi (`muszlaZPerla`, `krysztal`, `misaKoral`, `lawkaMuszla`); targ z równymi rzędami pereł; wodospady kończą się na niższej skale i nie spadają na dekoracje.

**Zmiany 6.12.2026 (czat o wyspach) – zwarte miasto zamiast pływających wysp:** jedno dno pod całą mapą, woda tylko w 3 kanałach (pod mostami ulicy y=11 i y=20, między tarasami po lewej i po prawej) i w zatoce u góry (przystań, łódka). Na dnie 11 tarasów z murem, każdy z motywem: Plac Fontanny (rozeta z mozaiki), Ogród Koralowy, Kaplica Muszli, Podwórze przy Bramie, Uliczka Targowa, Skwer z Sadzawką, Szklarnia, Przystań z Latarnią, Świątynia Syren, Ogród Posągów, Taras Pałacu. Budynki z `dekoracje_4` i własne, bez powtórek obok siebie; tylne brzegi tarasów gęsto ozdobione, przednie z balustradą i schodami do ulicy. Usunięty most y=2 (pod nim nie było wody). Po uwadze „oczopląs”: dno ciemniejsze, strefy kolorów i drobnica słabsze, wzory tarasów przygaszone, ulica z ciemną obwódką – najjaśniejsza na mapie. Perłowe pola bez zmian (te same miejsca).
Sprawdzanie układu: każda dekoracja poza ulicą, polami i miejscem wieży nad polem, bez nakładania się; wysokie ozdoby nie stoją tuż pod ulicą (czubek wchodziłby na ulicę).

## 12. NOWY WZÓR MAPY – „dokładnie to chcę widzieć jako gracz” (6.12.2026, wieczór)
Tarasy z punktu 11 (prostokątne podesty z murem, zwarte dno) **odrzucone**: „nie podobają mi się te podesty, mapa nie wygląda jak mapa”. Wzór to obrazek wklejony przez użytkowniczkę do czatu – **do wrzucenia jako `docs/ref_miasto_syren/mapa_wzor_wyspy.webp`** – i trzeba go oddać jak najwierniej, w tych proporcjach.

Co widać na wzorze:
- **Głębia:** ciemna, turkusowo-granatowa woda wokół; przy dole świecąca turkusowa woda z falkami; jasnoturkusowe wodospady spadające z wysp do wody; promienie światła z góry; meduzy i rybki w tle; ciemne sylwetki korali i wodorostów w rogach (ramka).
- **Ląd = organiczne skalne wyspy** (zaokrąglone, nieregularne, jak klocki skały), fioletowe. Wierzch **jednolity fiolet** (bez wzorów, bez kolorowych stref), tylko delikatnie jaśniejsze plamy. **Wysokie urwiska** (ok. 1,5–2 pola), ciemniejszy fiolet, faktura pionowych bloków/słupów skalnych. Wyspy na **różnych wysokościach** (schodkowo), między nimi szczeliny z wodą. Kamienne schody między poziomami.
- **Ulica złoto-żółta** (miodowa, jaśniejszy środek, ciemniejszy złoty brzeg, drobne gwiazdki/kropki), szeroka ok. 1,2 pola, płynne łuki (wąż), biegnie po wyspach; nad szczelinami **mosty z balustradą i łukami**.
- **Budynki: mało (ok. 12) i duże** (3–5 pól szerokości), każdy na własnym kawałku skały, wokół dużo pustego fioletu – mapa jest czytelna. Na wzorze (od lewej, od góry): szklarnia pod różowym drzewem koralowym; latarnia-wieża ze sztandarem; brama wejścia z wielką muszlą i dwoma sztandarami (lewy dół, start); akwedukt z bluszczem; pawilon z kopułą; środek: fontanna z muszlą i perłą między dwoma łukami z bluszczem; stragan z perłami; ruiny kolumn; kramik z żaglem-markizą; rotunda ze świecącą perłą; wieżyczka z globusem (obserwatorium); **pałac z Konchą, syrenami i schodami** (prawy górny róg – koniec trasy).
- **Akcenty:** korale (róż, turkus, pomarańcz, złoto) na brzegach wysp, kryształy (turkus, róż), złote świecące latarnie, sztandary z trójzębem, głazy, rozgwiazdy. Żadnej drobnicy na środku wierzchu.
- Perłowych pól na wzorze nie ma – zostają nasze kręgi przy ulicy, na skale.

**Zrobione 6.12.2026 (czat o wzorze wysp):** wzór zapisany jako `ref_miasto_syren/mapa_wzor_wyspy.webp`; tarasy, kanały i strefy kolorów usunięte; 16 wysp na różnych wysokościach, złota ulica, 2 mosty, ciemniejsza turkusowa woda ze świecącym dołem, nowa brama z muszlą; zostały nasze szczegółowe ozdobniki (na brzegach wysp). Rozwidlenie przeniesione na środek mapy (13,14). Układ sprawdzony skryptem (budynki i pola na lądzie z zapasem – podstawa całą szerokością i 8 px przed nią na kamieniu, nic nie wystaje poza wyspę, nic na ulicy, ulica na lądzie albo moście, pod mostami woda).

Plan techniczny (wykonany):
1. `zbudujLad` (`td/js/26_tarasy.js`): zamiast zwartego dna – wyspy z sumy kół/owali (pas wzdłuż ulicy podzielony na kilka wysp + wyspy pod budynki), szczeliny z wodą tam, gdzie ulica idzie mostem. Wyspy mają poziom (wysokość urwiska) – niższe rysowane wcześniej.
2. Wyrzucić tarasy (`rysujTarasy`, `MOTYWY`, balustrady, schody tarasów); zostawić łunę (`rysujLune`), refleksy przenieść na wodę.
3. Urwiska wyższe i ciemniejsze, wierzch jednolity fiolet; strefy kolorów (`przebarwStrefy`) wyłączyć; tło ciemniej-turkusowe + świecąca woda przy dole.
4. Ulica złoto-żółta (`rysujUlice`), mosty z łukami nad szczelinami.
5. Dekoracje: ok. 12 dużych budynków wg listy wyżej (większość jest w `22`–`24`, `27`; dopisać: drzewo koralowe, ruiny kolumn, kramik z żaglem, wieżyczka z globusem, schody skalne), korale/kryształy/latarnie na brzegach wysp.
6. Sprawdzić skrypt układu (dekoracje poza ulicą i polami) i jeden zrzut całej mapy do porównania ze wzorem.

### 12a. Dopracowanie grafiki mapy 1 (6.12.2026, czat o głębi)
Wzór głębi: Podwodna twierdza w Fasolce (warstwy we mgle, roślinność na brzegach). Zrobione: urwiska z dużych zaokrąglonych bloków, ale **przygaszone** („skały zbyt intensywne – odwracają uwagę”); wierzch odrobinę ciemniejszy; **mech i glony** na brzegach i rogach wysp, spływające po urwisku („żeby nie była ciągle goła skała”); zwisające wodorosty; dalekie sylwetki (wieże, łuki, wodorosty) we mgle; niskie skały w wodzie; oczka świecącej wody z pianą pod wodospadami; żywsze korale (róż, turkus, pomarańcz, złoto, czerwień); 2 głazy z kryształami przy ulicy; ciemna ramka z wodorostów i korali na brzegach. Kilka wysp lekko powiększonych, żeby dekoracje stały całą szerokością na kamieniu. Układ: `node td/sprawdz_uklad.js`.
**Zrobione (6.12.2026, decyzja: docelowo biom podwodny, więc wysp mniej, wody więcej):** wyspy pod ulicą to wąskie pasy skały wzdłuż trasy (`wzdluz()` w `10_mapa1.js`) z wypustkami pod perłowe pola; wyspy z budynkami przycięte do budynków (plac fontanny podzielony, osobna mała wyspa pod polem przy fontannie) – między wyspami otwarta woda i skały tła.
**Hierarchia grafiki** (od najjaśniejszego): budynki → ulica → wierzch wysp → urwiska → woda. Ulica już nie „odstaje”: zamiast ciemnej obwódki i cienia pod spodem jest wpuszczona w skałę – rowek w kolorze skały, cienki złoty brzeg, kremowa nawierzchnia z cieniem przy górnej krawędzi, przygaszone gwiazdki. Wierzch wysp o ton ciemniejszy (#8A7BD2).
**Proporcje wysp z budynkami** (uwaga użytkowniczki: „wszystko na brzegu, coś na froncie i kupa skały za tym”): budynek stoi na **środku** swojej wyspy, wyspa tylko trochę większa od niego – wąski pas z przodu i z tyłu, bez pustej skały za budynkiem. Dekoracje jednej wyspy stoją w jednym rzędzie (wyspa niska: środek owalu tuż nad podstawą budynków, promień w pionie ok. 1,15 pola).
**Uspokojenie mapy (6.12.2026):** skały w wodzie rzadko (ok. 13, co najmniej 175 px od siebie), niższe i przykryte mgłą w kolorze wody – dalszy plan; mech tylko na rogach, na wyspach pod ulicą tylko miejscami (`WYSPY_DROGI` w `29_glebia_wysp.js`), mniej zwisów; woda stopniowana – u góry jasna mgła, na dole ciemniejsza głębia; drobne ozdoby na brzegach w kępach (najwyżej 3 kępy na wyspę po 4 ozdoby) zamiast „konfetti”; wierzch wysp z jasnym brzegiem od góry i lekkim połyskiem (światło z tafli); przy długiej prostej ulicy po prawej latarnia i małż na cokole.
**Mniej pionowych kresek, więcej przestrzeni (6.12.2026):** faktura urwisk to poziome warstwy szerokich głazów (bez szczelin przez całą wysokość); dalekie tło bez wysokich wodorostów – niskie wzgórza i krótsze wieże; malowane tło rozmyte raz po wczytaniu (`tloRozmyte` w `99_start.js`); zwisy rzadziej; mgła na wyspach zależna od położenia (`mglaWyspy` w `26_wyspy.js` – wyżej na mapie = dalej = bardziej we mgle); wyspa pałacu przycięta do zamku (bez pustej skały z lewej i z tyłu).

### 12b. Analiza grafiki i plan „elegancko, fachowo” (6.12.2026)
Cel użytkowniczki: elegancko, ładnie, fachowo. Porównanie z mapami Podwodnej twierdzy (Fasolka) i zasadami z gier konkurencji (Kingdom Rush, Bloons TD 6 itp.).
**Co działa w starych TD:** jedna rodzina kolorów na mapę (róż / turkus / złoto); poziome tarasy = spokojny rytm; droga z płyt w tonie podestu (nie krzyczy); ozdoby w pasie na tylnym brzegu, środek podestów czysty; kręgi jednakowe.
**Co nie gra na mapie 1:** (1) za dużo kolorów naraz – fiolet, krem, zieleń mchu, 6 kolorów korali, róż, złoto, turkus = „konfetti”; (2) ulica kremowa, szeroka i najjaśniejsza – dominuje nad budynkami; (3) 17 podobnych wysepek równo rozsypanych – brak dużych mas i spokojnych pól wody; (4) dużo pionów (8 latarni, sztandary, kolumny, wodospady); (5) brak jednego źródła światła i cieni rzucanych; (6) skala: zamek ogromny, reszta budynków równa.
**Zasady z konkurencji:** paleta 60/30/10 (woda / skała / akcent); droga przygaszona i wtopiona w teren, czytelna kształtem, nie jasnością; kilka dużych grup terenu + 2–3 punkty orientacyjne; ozdoby w kępach przy brzegach i w rogach, środek pusty; ciemniejsze rogi (winieta), jaśniej przy ścieżce; jedno światło, cień kontaktowy pod każdym obiektem.
**Plan (kolejność):** A paleta i akcenty (korale 2 kolory, mech przygaszony, mniej latarni); B ulica – płyty perłowo-lawendowe zamiast kremu, złoty brzeg zostaje; C światło – cienie pod budynkami w jednym kierunku + winieta; D (większa zmiana) wyspy jako 4–5 dużych „dzielnic” zamiast drobnych wysepek.
**Zrobione A+B+C (6.12.2026):** A – korale tylko róż + turkus (`PAL_KORALI` w `26_wyspy.js`, używa jej też `rysujKoral` i `kamienKoral`); mech szaro-turkusowy (`MECH_KOL`); latarnie 4 zamiast 8 (morska, przy świątyni, przy obserwatorium, przy pałacu). B – ulica z płyt perłowo-lawendowych (#C9BFE8) w dwóch przesuniętych rzędach, fugi, co kilka płyta z połyskiem; rowek i złoty brzeg bez zmian; `KOL.ulica` (minimapa) lawendowa. C – cienie rzucane w prawo i lekko w dół spod budynków i ozdób od 2 pól wysokości, przycięte do lądu (`rysujCienieRzucane` w `21_rysuj_dekoracje.js`, pałac też); `cien()` przesunięty w prawo; winieta – ciemniejsze rogi ekranu (`rysujWinieta` w `20_rysuj_mapa.js`, wołana w `rysuj()`).
**Poprawka:** ozdoby brzegu omijają prawdziwy obrys budynków (`obrysyDeko`), koral przy szklarni mniejszy.
**Zrobione D (6.12.2026):** zamiast 17 wysepek 5 dzielnic o miękkich brzegach: Ogród (szklarnia), Zachód (latarnia, brama, świątynia – kształt C z zatoką od wschodu i od zachodu), Środek (plac z fontanną + pętla między mostami, mała laguna przy ulicy), Wschód (prosta ulica, obserwatorium, rotunda, posąg – zatoka od wschodu), Góra (akwedukt, kaplica, pałac). Brzeg liczony z pola sił kropli (`obrysDzielnicy` w `26_wyspy.js`), nie z sumy owali. Urwiska o połowę niższe (24–26 px), u dołu przechodzą w kolor płycizny i są rozmyte; jasna turkusowa płycizna wokół brzegów (`rysujPlycizne`); faktura urwisk to cienkie linie warstw zamiast głazów. Mech rzadziej (i tylko na prawdziwym brzegu). Budynki, pola, ulica i mosty bez zmian; `node td/sprawdz_uklad.js` – OK.

### 12c. Ożywienie mapy 1 – „wygląda nudno” (6.12.2026)
Diagnoza: wszystko w jednym tonie (lawendowa ulica na lawendowej wyspie), gładki fiolet wierzchu, jednolita woda, budynki „na pustym stole”, mało ciepłych kolorów. Zrobione wszystkie punkty (plik `js/29b_ozywienie_mapy.js`):
- **E** ulica z płyt piaskowo-perłowych (#D9C3B3, ciepłe fugi i połysk, piasek wysypany wzdłuż), złoty brzeg i rowek bez zmian; `KOL.ulica` (minimapa) taka sama.
- **F** faktura wierzchu: rozmyte plamy jaśniejszego/ciemniejszego fioletu, grupki kamyków.
- **G** placyki pod budynkami (płyty w kręgach, obwódka w kolorze dzielnicy), ścieżka z płyt do najbliższej ulicy (omija perłowe pola), rabaty z kwiatami po bokach.
- **H** ciemniejsze głębiny z dala od lądu, piasek, kamyki i muszelki na płyciznach, wodorosty w wodzie przy brzegach.
- **I** kolor akcentu dzielnicy: Ogród róż, Zachód złoto, Środek turkus, Wschód brzoskwinia, Góra perła – tylko w obwódkach placyków i kwiatach.
- **J** ciepłe kręgi światła na ziemi pod latarniami, oknami i przed pałacem; delikatne wędrujące plamy światła z tafli na lądzie.
- **K** kołyszące się wodorosty, 4 kolorowe rybki nad mapą, bąbelki z kryształów. `CALM` („Mniej ruchu”, `fasolka_calm`) wyłącza ruch.
`node td/sprawdz_uklad.js` – OK.

### 12d. Rafy, placyki z muszlą, strzałki, ruch (6.12.2026)
Z listy pomysłów L–T wybrane L, N, S, P (reszta – M puste środki wysp, O mniej szumu na dole, Q mieszkańcy, R wodospady, T start i meta – czeka):
- **L** skały w wodzie zamienione na płaskie sylwetki raf (`sylwetkaRafy` w `29_glebia_wysp.js`): kopczyk z wachlarzami i rozgałęzionymi koralami w jednym chłodnym kolorze wody, jaśniejszy brzeg od lewej-góry. Miejsca jak dotąd (`SKALY_TLA`), sprawdzane też 30 px w górę (korale).
- **N** placyki jaśniejsze (#CFC6F4, mocniejszy połysk), a przed budynkiem mozaika z perłową muszlą na krążku w kolorze dzielnicy (`rysujMuszlePlacykow` w `29b` – rysowana po budynkach, tuż pod ich obrysem, żeby cień budynku jej nie gasił; pomijana, gdy zachodzi na inny rysunek, ulicę albo pole).
- **S** strzałki trasy większe, kremowe ze złotym brzegiem i cieniem, co 58 px, gasną przy początku i końcu trasy (`rysujStrzalkiTrasy`).
- **P** sztandary falują, wiszące latarnie kołyszą się (`29c_ruch_ozdob.js`); latarnie na mapie migoczą nieregularnie (`migot` w `21_rysuj_dekoracje.js`). Przy `CALM` bez ruchu.
`node td/sprawdz_uklad.js` – OK.

### 12e. Mniej poświaty, puste środki, spokojny dół, mieszkańcy, wodospady, start i meta (6.12.2026)
Zrobione M, O, Q, R, T z listy pomysłów + „zmniejszyć glow – za mocno się świeci”:
- **Glow:** płycizna wokół wysp ok. 3× słabsza i węższa, dół urwiska ciemniejszy (mniej jaskrawy turkus), mgiełka i piana na styku z wodą słabsze; poświaty latarni, okien i pałacu ok. 40% słabsze; poświata pól, oczek pod wodospadami, kręgi światła na ziemi i świecący dół mapy słabsze.
- **M** puste środki wysp: kamyki i kępki kwiatów (`rysujFakture` w `29b`) tylko przy brzegu kropli (0,72–0,92 promienia), środek wyspy czysty.
- **O** mniej szumu na dole: pierwszy plan (`rysujPierwszyPlan`) to kilka niskich, szerokich wzgórków bez gałązek; bez wodorostów w wodzie, kamyków płycizny i zwisów przy dolnej krawędzi; w ramce mniej kelpu i mniejsze korale w dolnych rogach.
- **Q** mieszkańcy (`29d_mieszkancy_meta.js`): 4 kraby chodzące bokiem po pustych kawałkach wysp, 3 koniki morskie kołyszące się w wodzie.
- **R** wodospady (`rysujWodospad`, `ksztaltWodospadu`, `rysujWodospadyRuch` w `20_rysuj_mapa.js`): zaokrąglona krawędź u góry, kurtyna lekko rozszerzająca się w dół, ciemniejsze boki i jaśniejszy środek, kończy się na tafli; spływające pasma, kłęby piany i krople mgiełki.
- **T** start i meta (`rysujStartMete`): ciemny prąd wpływa na ulicę przy bramie, linia startu z płytek (granat-perła), złoto-kremowa linia mety przed schodami pałacu, różowe serduszko nad Fasolką.
`node td/sprawdz_uklad.js` – OK.

### 12f. Porządki (6.12.2026)
Usunięte: sylwetki raf, ławice rybek w tle i refleksy na wodzie (wyglądały jak trójkąty/strzałki). Poświata przygaszona drugi raz.

## 13. NOWA KOMPOZYCJA MAPY 1 – plan do akceptacji (6.12.2026)
Uwagi użytkowniczki: „nie ma kompozycji ozdób – wszystko wygląda jakby było losowo rzucone, są gołe placki, brak przemyślenia, za dużo randomizacji”; „to miało być tak bogate jak Podwodna twierdza w Fasolce”. Zostaje obecny styl (wyspy, pozioma mapa 40×24), ale układ jak w Fasolce:
- **3 plany:** (1) z przodu refleksy świetlne – miękkie plamy i pasma światła z tafli (jak kaustyka `tdPzCaustics` w Fasolce, nie trójkąty); (2) w środku ścieżka i ląd; (3) z tyłu głębia – ciemniejsze tło, dalekie sylwetki, promienie.
- **Ścieżka wypełnia planszę:** trasa dłuższa, wężem przez całą mapę (kilka przejść na całą szerokość), ląd to pasy wzdłuż trasy + podesty pól; woda tylko w wąskich szczelinach między pasami – bez gołych placków lądu i bez pustych jezior.
- **Zero losowania ozdób:** każda ozdoba ma swoje miejsce w danych mapy. Budynek = scena: rama (dwie rośliny/latarnie po bokach), przód (drobiazg, ścieżka), tło (wysoka roślina, sztandar). Drobne ozdoby w rytmie wzdłuż ścieżki (latarnie co kilka pól, donice parami przy mostach), kępy roślin w ustalonych miejscach brzegów. Wyrzucamy losowe `AKCENTY`, rabaty, kamyki, plamy (`rysujFakture`).
- **Budynki większe (ok. 1,3–1,6×)** jako punkty orientacyjne w zakrętach trasy; można grać proporcjami i kadrem (np. pałac częściowo poza krawędzią mapy).
**Kroki (każdy kończy się wycinkiem do oceny, nic ponad krok):**
- K1 szkic nowej trasy i lądu (schemat na kratce) → akceptacja → wdrożenie (trasa, pola, wyspy).
- K2 budynki w zakrętach, większe, każdy jako scena.
- K3 ozdoby ułożone ręcznie, usunięcie losowania.
- K4 refleksy świetlne z przodu i głębia z tyłu.

### 13a. K1 – szkic trasy wężem (6.12.2026, zaakceptowany i wdrożony)
Obrazek: `docs/td_mapa1_k1_szkic.png` (1 kratka = 1 pole). Trasa: wejście w lewym dole → 3 przejścia przez całą szerokość (dół w prawo y=19, środek w lewo y=13, góra w prawo y=7) → pałac w prawym górnym rogu.
- `wejscie: [0,19]→[35,19]→[35,13]→[4,13]→[4,7]→[18,7]`; zwrotnica [18,7] tuż przed placem: `krotka [18,7]→[29,7]` pod fontanną, `dluga [18,7]→[18,3]→[29,3]→[29,7]` wokół fontanny; `koniec [29,7]→[36,7]`. Długość 110 / 118 pól (było 48 / 58).
- Ląd = pasy po 2 pola z każdej strony ulicy; woda tylko w szczelinach (rzędy 10 i 16, rząd 4 po lewej) – w szczelinach podesty z polami, 2 mosty na zakrętach (x=35 i x=4). Dół (rzędy 22–23) = pierwszy plan z refleksami.
- 14 pól; budynki w zakrętach: brama (start), latarnia (prawy zakręt), świątynia (lewy zakręt, częściowo za krawędzią), obserwatorium, fontanna w pętli zwrotnicy, pałac w prawym górnym rogu; w środku pasów rotunda, stragan, ruiny; u góry szklarnia i akwedukt.
- Do sprawdzenia przy wdrożeniu: trasa 2× dłuższa – balans fal (symulacja).

### 13b. Wdrożenie K1–K4 (6.12.2026)
- **K1:** trasa wężem jak w szkicu. Zmiana względem szkicu: na zakrętach zamiast mostów zwykły ląd (mosty tylko na prostych). Na prośbę „niech wyspy czasem się kończą” pasy podzielone kanałami na 9 wysp różnej długości – 7 mostów (dół x=11, 18, 31; środek x=8, 22, 32; góra x=12). Krople pasów liczy `pasKropli` w `10_mapa1.js` (bez losowania). Podesty pól to osobne kamienie w szczelinach.
- **K2:** budynki większe – `SKALA_DEKO` (1,2–1,5×), `rozmiarDeko`, `kotwicaDeko`, `skalaDeko` w `10_mapa1.js`; każdy budynek ze swoją ramą (beczka+kosz przy straganie, małż+waza przy rotundzie, kamień koralowy przy ruinach i latarni morskiej). Latarnie tylko parami przy dwóch mostach. Ogród, świątynia, obserwatorium i pałac częściowo za krawędzią (kadr).
- **K3:** bez losowania – `MAPA1.kepy` (20 kęp: korale / kryształy / muszle, rytm co 5–6 pól na przednich brzegach, pary przy mostach); `rysujAkcenty` rysuje tylko je. Usunięte: losowe akcenty, faktura (plamy, kamyki, kwiaty), rabaty, zwisy, mech. Wodospady tylko 2 (pod ogrodem i z przodu).
- **K4:** kaustyka z przodu (`29e_kaustyka.js`); tył bez zmian (głębiny, sylwetki, promienie). Ramka: zostały korale w dolnych rogach (wodorosty zasłaniały świątynię i obserwatorium).
`node td/sprawdz_uklad.js` – OK.

### 13c. Poprawki po K1–K4 (6.12.2026)
- Małe wyspy (podesty pól i krótka wyspa na dole x=13–16) różnią się delikatnie odcieniem: pole `odc` (przesunięcie RGB) w danych wyspy, `ODC_ROZ` / `ODC_BLEKIT` w `10_mapa1.js` – podesty w szachownicę róż/błękit, mała wyspa lekko turkusowa. Rysuje `rysujWyspe` (`26_wyspy.js`).
- Trzy mosty dłuższe: dół x=29–32, środek x=6–9 (po 4 pola, dwa łuki i filar pośrodku – `rysujMostSpod`), góra x=10–12 (3 pola). Pozostałe 4 krótkie.
- Więcej kęp, ułożonych parami przy mostach (symetrycznie, ten sam rodzaj); gdzie z przodu stoi budynek – para na tylnym brzegu albo latarnie.
- Budynki ogrodu schodkowo, nie w linii: szklarnia y=2, akwedukt y=4 (na wysunięciu lądu), kaplica y=3.
- Tło (malowany obraz) – najpierw omyłkowo krycie 20%, poprawione niżej.
- Tło ostatecznie: spód jednolity ciemny granat `#0A1838` (bez gradientu wody i welonu), malowany obraz na 20% krycia (`TLO_KRYCIE = 0.2`), bez jasnej mgły u góry głębi (`rysujGlebie`).
- Tło ostre (bez rozmycia `tloRozmyte`) i bez skośnych promieni w `rysujGlebie` – rozmyte kolumny placu i promienie wyglądały jak szare słupy.
- Wyłączone warstwy nad tłem: sylwetki wież i akweduktów (`rysujWidokTla`) i ciemne głębiny (`rysujGlebiny(c, M, true)` liczy już tylko miejsca na wodorosty) – nakładały się na malowany plac i dawały szare kolumny.
- Nowe tło od użytkowniczki: `td/img/tlo_podwodne_ruiny.webp` (ruiny pod wodą), krycie 80% = 20% przezroczystości, pod spodem granat. W tle tylko ten obraz – wyłączona też łuna i pasma światła (`rysujLune`).
- Dopasowanie tła do wysp: `TLO_FILTR` w `99_start.js` (obraz przefarbowany raz po wczytaniu, `przygotujTlo`) – wariant A `hue-rotate(28deg) saturate(0.85)`. Poświata wokół wysp (płycizny) i mgła na dalszych wyspach wyłączone: `BEZ_GLOW` w `26_wyspy.js`.
- Próba (do akceptacji): turkus zamieniony na niebieskofiolet (odcień 245°) we wszystkich `td/js/2*.js` – 77 kolorów. Gdy się nie spodoba: `git revert` tego commita.
