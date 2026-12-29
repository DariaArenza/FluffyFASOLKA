# Osada (nazwa robocza) – stelaż gry

Do tego pliku zawsze wracamy. ✅ = ustalone z użytkowniczką, nie zmieniać bez pytania. 💬 = propozycja Claude, jeszcze do akceptu.
Stan: 29.12.2026. Gra jest osobna, nie będzie na Fasolce, bez PR-ów. Folder `osada/` przeniesie się w całości na serwer, który użytkowniczka założy później.

## 1. Gra w jednym zdaniu
> **Ludzie uznali tę planetę za pustą. Zbuduj miasto i daj imiona tym, których nikt nie zauważył.**

✅ Spokojny city builder 3D na komputer. Najbardziej wyjątkowi mają być **mieszkańcy**.
✅ Gracz ma w nim: układać i upiększać osadę, patrzeć na życie, rozwijać i odkrywać, radzić sobie z kłopotami, **nadawać imiona**.

## 2. Fabuła
- ✅ Człowiek odkrył planetę i chce ją eksploatować. **Ludzie nie wiedzą, że ktoś tu mieszka**: stworki mają 25 cm, a w raporcie stoi „niezamieszkana, drobna fauna”.
- ✅ **Obrona sprytem, a nie walką.** Bez wojska i podboju.
- ✅ Odwrócenie ról: to ludzie są kosmitami, którzy przylecieli.
- 💬 Ludzie nie są źli, tylko nie patrzą pod nogi. Chcą świecących kryształów, które grzeją dolinę w Porze Cienia: dla nich to paliwo, dla ludów życie.
- 💬 Człowieka prawie nigdy nie widać w całości: światła na horyzoncie, drżenie ziemi, odcisk buta, sonda, tyczka z numerem na rynku. Napięcie rośnie stopniowo.
- 💬 **Imię kontra numer:** badacz widzi „Okaz 214”, gracz zna go z imienia. Imię dowodzi, że to ktoś, a nie coś.
- 💬 Spryt w praktyce: przestawianie tyczek, usypianie maszyn, odbijanie porwanych, maskowanie i przenoszenie domów. Nikt nie ginie, porwanego można odzyskać.
- 💬 Zakończenia: ludzie odlatują przepędzeni albo wreszcie zauważają ludy i skreślają w raporcie słowo „niezamieszkana”.
- Czego pilnować: nie kopiować Avatara. Różni nas skala, to że ludzie nie wiedzą, imiona i brak wojny.

## 3. Trzy ludy i ich królowie
✅ Trzy postacie flagowe są **zablokowane** i są „królami królestwa”. Mają najpiękniejsze stroje, a ich wygląd się nie losuje.
✅ **Najpierw gra się jednym ludem, później następnym.**
✅ Zaczynamy bursztynowym. 💬 Dalej: mędrzec → różowofioletowa → wspólny finał wszystkich trzech. Spory: bursztynowy chce zejść głębiej, mędrzec porozmawiać z ludźmi, różowofioletowa psuć maszyny.

| | Bursztynowy ✅ | Mędrzec ✅ | Różowofioletowa ✅ |
|---|---|---|---|
| Charakter | ciepła kluska | mądry, poważny, nonszalancka grzywka | łagodna, nocna |
| Znak rozpoznawczy | troje oczu, grzebień, ogon | długa szyja, wąsy, płetwa zamiast włosów | wielkie czarne oczy, świecące czułki, skrzela |
| Skóra | bursztynowa, jasny brzuszek, zielone oczy | niebieskozielona, żółte oczy | fioletowa, jasny pyszczek, różowe skrzela |
| Strój | dziergany morski komin ze spinką, szelki, bordowe spodnie, sakiewka | kremowa szata, pomarańczowy płaszcz ze złotą lamówką, szal, zwój, księga | jasna tunika, granatowa pelerynka w złote gwiazdki |
| Gdzie mieszka | 💬 kanion z gorącymi źródłami | ✅ tarasowe rozlewiska | ✅ wysokie skały i korony drzew |
| Zajęcia 💬 | kopanie, kuchnia, ciepło | woda, uprawy, księgi | światło, gwiazdy, nocna praca |
| Dom | do uzgodnienia, bez hobbitów | ✅ smukły, na palach, dach z gontu jak łuski, turkus i rdza, wygięty w płetwę | ✅ wieżyczka, granatowy dach ze złotymi gwiazdkami, zakończony lampami na czułkach |
| Imię króla, nazwa ludu | do ustalenia | do ustalenia | do ustalenia |

## 4. Zablokowane proporcje ✅
Wzór: `modele/podglad/karta.jpg`. Kod: `modele/kod/kosmici.py` (`c`, `b`), `modele/kod/wasacze.py` (`d`). Jednostka modelu 1 = 10 cm. Wymiary zmierzone na gotowych modelach.

| Wymiar (cm) | Bursztynowy `c` | Mędrzec `d` | Różowofioletowa `b` |
|---|---|---|---|
| Wysokość całkowita | 21,4 | 29,6 (z płetwą), 23,4 bez | 23,9 (z czułkami) |
| Szerokość całkowita | 20,3 (z łokciami) | 16,1 (z płaszczem) | 19,6 (ze skrzelami) |
| Głębokość | 21,6 (z ogonem) | 14,2 | 11,7 |
| Średnica oka | boczne 2,7, środkowe 2,9 | 3,0 | 4,3 |
| Oczy na wysokości | 15,3–19,9 | 19,5–22,5 | 14,3–18,5 |
| Sylwetka | najniższy i najszerszy | najwyższy i smukły, długa szyja | ogromna głowa, drobne ciało |

Zasada: z samej sylwetki, z daleka i od góry, ma być widać, który to lud.

## 5. Zwykli mieszkańcy
✅ Generują się **losowo, ale zgodnie z głównymi cechami swojego ludu**. Różnią się niuansami, jak w Alien Nations. Są prostsi niż królowie.
✅ Gracz może każdemu **nadać imię**.

| | 💬 Zawsze takie samo | 💬 Losowane w wąskich granicach |
|---|---|---|
| Wszyscy | liczba oczu, brak ust, budowa ciała, styl | wzrost ±8%, tusza ±10%, odcień skóry, układ plamek, opadnięcie powiek, kolor i zużycie ubrania, drobny dodatek |
| Bursztynowy | troje oczu, grzebień, ogon | wielkość grzebienia, wzór komina, spodnie, długość ogona |
| Mędrzec | długa szyja, wąsy, płetwa | kształt i zawinięcie płetwy, długość wąsów, szal |
| Różowofioletowa | czarne oczy, czułki, skrzela | kształt czułków, liczba i układ skrzeli, wzór pelerynki |

- 💬 Złota lamówka, klejnoty i gwiazdki są tylko dla królów.
- 💬 Każdy mieszkaniec ma też wylosowany charakter, talent i marzenie. Poznaje się je, obserwując go.
- 💬 Po nadaniu imienia dostaje własny drobiazg i chce domu, który do niego pasuje. Gra zapamiętuje „ziarno” losowania, więc zawsze wygląda tak samo.

## 6. Świat
- ✅ Nowa planeta z własną roślinnością i stworami. Tego w city builderach prawie nie ma: znane kosmiczne to metalowe bazy.
- ✅ Domki dopracowane i inne dla każdego ludu. **Nie mogą być hobbitowe** (użytkowniczka, 29.12.2026, o concept arcie bursztynowych: okrągłe drzwi, trawiaste dachy, pękate kamienne kominy). Baśniowa wioska z gontem i belkami sama ciągnie w tę stronę, więc styl budowli jest do ponownego uzgodnienia: ma wyrastać z budowy ciała ludu i z tej planety.
- 💬 Wielki pierścień na niebie. **Pora Cienia** zamiast zimy: pierścień zasłania słońce, jest zimno i ciemno, trzeba mieć zapasy. Bywa trudno, ale to nie kończy gry.
- 💬 Miodowe światło, trawa od szałwii po miedź, drzewa jak wachlarze i spirale, wielkie strąki, świecące latarniowce. Zwierzęta: wełniak, dryfiki, pancerniczek wodny.
- ✅ Bez podatków, taśmociągów i podboju, nie w stylu Anno. Nie może przypominać żadnej istniejącej gry.

- ✅ **Zaakceptowane concept arty (29.12.2026)**, wzór dla modeli: `koncepty/medrzec_rozlewiska.jpg` (dzień, pierścień i dwa księżyce, tarasy z wodą, pomosty, koła wodne, zwinięte pędy, lilie, żółwie zwierzęta w pancerzach, kryształy pod wodą) i `koncepty/rozowofioletowa_skaly.jpg` (**tak wygląda Pora Cienia**: ciemny pierścień ze złotą krawędzią, wiszące mosty z lampionami, lunety, drzewa z wachlarzy, rośliny-lampiony, unoszące się dmuchawce, jasne kryształy).
- ✅ Dlaczego działają: **dach domu powtarza głowę swojego ludu**. Tę zasadę stosujemy też u bursztynowych.
- 💬 Bursztynowi: ciepły kanion z parującymi źródłami i tarasami zamiast zielonego zbocza; domy jak wypalone z gliny piece, z grzebieniem z ceramicznych płytek na grzbiecie, trzema okrągłymi oknami i dzierganym wzorem pod dachem.

## 7. Styl grafiki
- ✅ **Środek między surowym a przesłodzonym:** ani zimny realizm, ani cukierkowa bajka. Uroczo, ale poważnie.
- ✅ Stworki: okrągłe, gładkie i matowe, wielkie błyszczące oczy, **bez ust**, bez futra (wyjątek: dziergany komin). Oko wychodzi gładko z główki, bez zapadnięcia i obrączki.
- ✅ Ziemiste, ciepłe kolory, bez neonów. Bez konturów.
- ✅ Otoczenie dopracowane i bogate: gęsta trawa, gont, belki, skały, ciepłe światło. Bez dużych gładkich powierzchni.
- ✅ **Fizyka ubrań:** nic nie przechodzi przez ciało ani przez inną tkaninę, nic nie znika w ciele. Test: `sprawdz.py`.
- ✅ Wzorem jakości, uroku i proporcji są stworki z Alien Nations, ale ich nie kopiujemy.

## 8. Jak pracujemy ✅
1. **Pomysł** opisany krótko → akcept.
2. **Grafika** z kilku stron i w zbliżeniu, po jednej rzeczy → akcept. Claude najpierw sam ogląda i poprawia błędy.
3. Dopiero zaakceptowana rzecz trafia **do gry**.
4. Kod w krótkich plikach **do 1000 linii**, z mapą plików jak w Fasolce, żeby czat czytał tylko to, co potrzebne.
5. **Kod porządkujemy na bieżąco**, a nie „kiedyś”: przy każdej zmianie usuwamy zbędne linijki, martwy kod, nieużywane pliki i odrzucone warianty. To, co usunięte, i tak zostaje w historii gita. Po porządkach sprawdzamy, czy wszystko nadal działa.
6. Każde ustalenie od razu tutaj, w miejsce starego.

💬 Pliki dzielić według tematów: `dane/` (liczby i nazwy), `swiat/`, `mieszkancy/`, `budynki/`, `ludzie/`, `interfejs/`, `zapis/`. Liczby balansu trzymać tylko w `dane/`. Duże modele i tekstury osobno od kodu.

## 9. Kolejność prac 💬
1. Świat i dom bursztynowych: uzgodnić opis, potem concept art (dwa pozostałe światy są zaakceptowane). Recraft: darmowe kredyty wyczerpane 29.12.2026 (obrazek = 10 kredytów, model `gpt_image_2p5_sunburst`); bez kupowania.
2. Kilku losowych mieszkańców każdego ludu, do akceptu.
3. Kawałek planety: ziemia, trawa, drzewo, niebo z pierścieniem.
4. Pierwszy domek bursztynowego, potem po jednym domku pozostałych ludów.
5. Pierwszy ślad człowieka: tyczka, sonda, odcisk buta.
6. Próba w silniku: jeden mieszkaniec chodzi, jeden dom da się postawić, kamera, imię.
7. Pierwsza grywalna godzina ludem bursztynowym, potem następne ludy.

## 10. Do uzgodnienia
- Tytuł gry, nazwy ludów, imiona trzech królów.
- Silnik: Claude poleca Godot 4 (darmowy, pliki tekstowe wygodne dla czatu).
- To, czy po przejściu na następny zostaje poprzednie miasto.
- Czy oprócz fabuły ma być tryb swobodny, bez ludzi.
- Czego gracz potrzebuje na co dzień: jakie surowce i ile (💬 mało: jedzenie, drewno, kamień, światło).
- Co widać po porażce i czy w ogóle można przegrać (💬 nie, najwyżej traci się kawałek osady).
- Muzyka i głosy: stworki nie mają ust, więc może pomruki i dźwięki. Języki: polski i angielski, mało tekstu.
- Kamera (💬 swobodna, z obrotem i dużym zbliżeniem na mieszkańca) i minimalny komputer.
- Sprawdzić, czy ktoś nie zrobił już gry na takim pomyśle.

## 11. Odrzucone (nie wracać)
- **Postacie:** realistyczny jeż („łysy, jak z horroru”), kret, pójdźka, ludzik Bulwiak (za ludzki), krępy zielony z oczami na szypułkach, z jednym okiem lub szeroką głową, trąbka, mech z grzybkami, płetewki po bokach głowy, usta i uśmiech.
- **Stroje:** kamizelka, naramienniki i łańcuszek bursztynowego (zabierały charakter kluski), stare ubranie różowofioletowej („jak ze śmietnika”), jej skośne powieki (wściekła). Niski, równy grzebień mędrca.
- **Budowle:** hobbitowe norki z okrągłymi drzwiami i trawą na dachu.
- **Świat:** ogród i dom po ludziach, but, filiżanka i zegar jako domy (wyglądałyby okropnie).
- **Pomysły na grę:** wyścig trzech osad; ktoś z góry patrzy, a osada się ukrywa (Ogrodnicy, planeta na sprzedaż, muzeum, mapa); trzy ludy na trzy zmiany; planeta, która naśladuje; miasto goniące zachód; „Głos”, czyli słowa lub znaki zamiast budowania; wspomnienia; gotowe miasto; Liczmistrz (zastąpił go człowiek).

## 12. Kod modeli (`modele/kod/`)
Blender w Pythonie (`pip install bpy==5.3.1 scikit-image scipy pillow`, Python 3.13). Przód postaci = -Y. To modele poglądowe; lżejsze wersje ze szkieletem do animacji powstaną po wyborze silnika.
- `karta.py wynik.png 1800 24 [obrót]` – trzej królowie na jasnoszarym tle.
- `podglad.py kosmici:c wynik.png 12,60,150 480 8 1.2 2.75 8` – jedna postać (plik, kąty, szerokość, próbki, wysokość celu, kadr, kamera w górę).
- `sprawdz.py kosmici:c` – test przenikania ubrań, ma być „RAZEM ZLE: 0”.
- `lib.py` narzędzia, `swiatlo.py` światło. Odrzucone modele usunięte 29.12.2026, są w historii gita (przed tym commitem).
- Uruchamiać najwyżej dwa zadania naraz (`OMP_NUM_THREADS=2`), bo inaczej się blokują.
