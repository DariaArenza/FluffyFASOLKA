# Zasady grafiki map – Little Bean Defense

Ustalone z użytkowniczką na czterech gotowych mapach. Konkretne ozdoby i odrzucone pomysły: `docs/td/ozdoby.md`, ruch i zjawiska: `docs/td/animacje.md`, mapy: `docs/td/mapy.md`. Nowe ustalenie wpisz **w miejsce** starego. **Przeczytaj przed każdą zmianą wyglądu mapy albo nową mapą i sprawdź wynik listą na końcu** – użytkowniczka nie powinna musieć tego powtarzać.

## 0. Kolejność pracy nad nową mapą
1. **Najpierw sam tor do akceptacji** (24.12.2026, użytkowniczka: „pamiętaj, żeby dawać mi tor do akceptacji”): obrazek z drogą, bramą, bazą, kręgami i tym, co dzieje się na drodze, bez ozdób.
2. Po akceptacji toru – szkic z ozdobami. 3. Po akceptacji szkicu – wstawienie do gry.

**Odcinki drogi mają przeszkadzać graczowi, a nie pomagać** (24.12.2026, testerzy i użytkowniczka). Wyjątek: coś, co pomaga, ale zabiera coś w zamian, jak trawa w Fasolce i gęsta chmura tutaj: spowalnia stwory, lecz zasłania krąg, a po usunięciu za monety znika z kręgu i z drogi (`L.chmura`, 24g).

## 1. Widok i plansza
- Widok 3/4: ziemia i droga z góry, budowle, rośliny i postacie lekko od przodu. Podstawy, dachy, misy i podesty to elipsy (wysokość ok. 0,37 szerokości), a bok przedmiotu widać pod wierzchem.
- **Perspektywa przy górnym brzegu** (24.12.2026, użytkowniczka przy owczarni na mapie 3: „może wystawać poza mapę delikatnie, bo perspektywa”): liczy się miejsce podstawy, nie czubka. Podstawa zawsze stoi na ziemi, a dach, korona drzewa czy komin mogą delikatnie wystawać ponad górny brzeg na tle nieba – to daje głębię.
  - Wystaje najwyżej ok. jedna czwarta–jedna trzecia wysokości, nigdy drzwi ani podest; czubek nie może być ucięty ekranem (najwyżej ok. 25 ponad y = 0).
  - Dlatego wysokie budowle przy górnym brzegu przesuwaj w górę, zamiast wciskać je tuż nad drogę: między podestem a drogą ma zostać widoczny pas ziemi.
  - Na dole za brzeg mogą wystawać tylko krzewy i zwisające pędy, po bokach tylko krzewy.
  - Dalej (wyżej na mapie) = odrobinę mniejsze, bliżej (niżej) = większe; bliższe zasłania dalsze.
- **Jedno duże pole** na chmurach, z grubym brzegiem widocznym od dołu. Bez osobnych wysp, schodów i mostków. Niebo tylko wąskim pasem wokół, malowane jedynie tam, gdzie je widać (`TP.kryte`). Na mapie jeden styl ziemi (trzy rodzaje wysp naraz: „źle wygląda”).
- **Brzeg i skała:** brzeg gładki i spokojny; odrzucone widoczne koła („mało naturalne”) i mocne falowanie („poszarpane”). Pod spodem ciemna, ciągła, miękka bryła ziemi, nie cienki dysk i nie długie sople („za długa w dół”). Na skale nic zielonego (mech i pnącza dawały oczopląs).
- Światło z lewej u góry, wszystkie cienie w prawo i lekko w dół, miękkie, w ciemnym odcieniu barwy ziemi (`TS.sh`).
- Nic nie lewituje: każda rzecz ma podstawę, cień i stoi na platformie. Balon stoi na podeście i ma liny.

## 2. Hierarchia (co widać najpierw)
1. droga i stwory, 2. kręgi i wieże, 3. **jeden bohater mapy** (największa ozdoba), 4. trzy–cztery mniejsze sceny, 5. krzewy i kwiatki, 6. ziemia i niebo.
Droga jest najjaśniejsza, ziemia w średnim nasyconym tonie, spód ciemny, tło ma mało kontrastu, a obłoki nie są białe i nie zlewają się z chmurami w tle. **Sprawdź mapę w szarości obok Wietrznej łąki.** Środek planszy jest spokojny i jaśniejszy, rogi ciemniejsze i gęstsze. Gdy coś walczy o uwagę z drogą – zmniejsz to albo przygaś.

## 3. Proporcje (mapa 960×540)
| Rzecz | Rozmiar | Skala w `big` |
|---|---|---|
| droga | 42 szerokości (`TP.w`) – miara wszystkiego | – |
| krąg pod wieżę | 38 × 28 | – |
| odstęp między drogami | tyle, żeby zmieścił się krąg z odrobiną luzu (ok. 60–110) | – |
| bohater mapy | ok. 150–190 wysokości = 3,5–4,5 drogi | 1,3–1,5 |
| duża ozdoba (drzewo, altanka, balon) | 110–165 = 2,5–4 drogi | 1,1–1,45 |
| średnia (fontanna, łuk) | 80–100 = ok. 2 drogi | 1,1–1,35 |
| latarenka | ok. 45, wyższa od myszki | 0,9–1 |
| piwonie | 25–45 szerokości, z przodu większe | 0,95–1,4 |
| krzew | 30–110 szerokości | tył 1,2–1,9, środek 0,9–1,5, przód 0,5–1,1 |
| kwiatek w trawie | 2–3 promienia, po 3–5 sztuk | – |
Budynek musi wyglądać na budynek (drzwi wyższe od stwora), kwiat na kwiat. Ozdoby nie są malutkie: **mniej, ale większe i konkretniejsze**.

## 4. Kompozycja
- Zaplanowana, nigdy losowa. Rama z zieleni wzdłuż brzegów, najwyższa w rogach, coraz niższa ku środkowi.
- Duże sceny w różnych rogach tworzą trójkąt albo czworokąt i mają różną wielkość; dwie duże nie stoją obok siebie.
- W środku tylko jedna–dwie małe sceny, będące echem dużej (np. dmuchawce, kryształy), i pojedyncze kwiatki. Puste miejsce też jest potrzebne – inaczej jest oczopląs.
- Każda mapa ma motyw przewodni powtórzony w kilku ozdobach (mapa 1 – wiatr: wiatrak, tulipany, wiatraczki, balon; mapa 2 – dmuchawce). Stokrotki w kilku większych kępkach, nie równo rozsypane.
- Każda scena ma wokół siebie luz: nie wciskaj jej między dwa odcinki drogi. Gdy się nie mieści, przenieś ją w wolne miejsce, a tam zostaw kilka kwiatków. Ciemniejsza plama ziemi tylko pod ozdobą, a płotek nie zasłania pyszczków.
- Latarenki parami przy bramie i przy bazie. Trasa ma zawijasy i zakręty, bywa „zwariowana”.

## 4a. Porządek na mapie: gdzie co stoi (24.12.2026, prośba użytkowniczki przy mapie 3)
**Miejsca – każde ma jedno zadanie:**
| Miejsce | Co tam stoi |
|---|---|
| rogi | duże sceny: bohater mapy w jednym rogu, w pozostałych po jednej scenie o różnej wielkości |
| górny brzeg | średnie ozdoby (drzewka) mniej więcej symetrycznie po bokach drogi |
| dolny brzeg | tylko niskie rzeczy (płotek, grzybki, krzewy), bo wysokie zasłaniałyby drogę |
| boki między rogami | przerwa: krzewy przy samym brzegu, kwiatki, woda. Dwie sceny nie stoją jedna tuż nad drugą |
| środek | droga, kręgi, baza; najwyżej jedna mała scena i kwiatki |

**Jedna scena = jedna opowieść w jednym miejscu.** Rzeczy, które do siebie należą, stoją razem (owce piją przy oczku, kładka prowadzi do pasącej się owcy, dym leci z komina). Lepsza jedna większa scena niż dwie małe obok siebie z tym samym motywem.

**Motyw nie w każdym kącie:** te same postacie najwyżej w trzech–czterech miejscach mapy, nie dwa razy przy tym samym brzegu. Pozostałe sceny niosą motyw inaczej – budynkiem, kwiatami, wzorem (uwaga użytkowniczki do mapy 3: „owce na dole to już za dużo”).

**Budowa sceny:** jeden główny element (największy albo najjaśniejszy), dwa–trzy towarzyszące, wyraźnie mniejsze, i drobiazgi z przodu. Układ w trójkąt, nie w rządek. Postacie patrzą do środka sceny lub mapy. Ciemniejsza łączka obejmuje całą scenę i kończy się tuż za nią – nigdy nie jest większą, pustą plamą.

**Odstępy:**
- budowla od wody i drogi: widoczny pas ziemi (co najmniej 15–20 jednostek od podestu), zwłaszcza między budowlą a strumieniem;
- między sąsiednimi scenami: co najmniej jedna szerokość drogi (42) wolnego miejsca;
- ozdoby jednej sceny mogą się nakładać, ale brzegiem: zasłonięta najwyżej jedna trzecia ważnej ozdoby, nigdy pyszczek, drzwi ani środek wody. Rogi dwóch owiec się nie stykają.

**Czytelność:**
- ozdoba stojąca pod drogą ma podstawę tak nisko, żeby jej czubek nie wchodził na kamienie (latarnia: ok. 50 poniżej dolnego brzegu drogi);
- **gdzie stawiać kręgi** (24.12.2026, uwaga testerów: „źle ustawione, niepraktyczne”): środek kręgu 44–75 px od środka drogi; wieża na 1. poziomie (zasięg 110) łapie co najmniej ok. 230 px drogi – najlepiej w zakolach, zawijasach i między dwoma odcinkami, nie po zewnętrznej stronie drogi; kręgi co 85–130 px w grupach, żeby altana (zasięg 165) sięgała z większości z nich do 2–4 sąsiadów;
- krąg i znak „+” nad nim zostają wolne; kółko z „+” ma barwę wyraźnie inną niż ziemia (`plus`, `plusD` w stylu mapy: na lawendzie malinowe, na zieleni i mięcie fioletowe);
- latarnie stoją parami: przy bramie nad i pod drogą, przy bazie po obu stronach;
- jasne i ciepłe barwy tylko w scenach i na drodze; krzewy ramy są ciemniejsze i spokojne. Znaki na ziemi (blade zawijasy) z dala od kwiatków i drogi, najwyżej 2–3;
- ważna ozdoba nie jest ucięta krawędzią mapy; uciąć można tylko krzewy ramy.

**W kodzie:** w `TP_….big` ozdoby są pogrupowane scenami z komentarzem (numer, miejsce, co to za scena), w scenie od tyłu do przodu; każda łączka w `laki` jest podpisana sceną. Po zmianie uruchom `node docs/narzedzia/lbd_kompozycja.js "?mapa3" 2` – pokaże ozdoby, które wchodzą na drogę lub krąg albo są ucięte.

## 5. Nakładanie i głębia
- Scena ma trzy plany: ciemne wysokie krzewy z tyłu → budowla → jaśniejsze niskie krzewy i piwonie z przodu, **zachodzące na jej podstawę**. Podstawa nie może być cała odsłonięta ani cała zasłonięta.
- Kolejność rysowania = od tyłu do przodu (mniejsze y wcześniej). Rośliny rosną z ciemniejszych rabat (`TP.bed`) o falistym brzegu, nie z gołej ziemi.
- Ozdoba może odrobinę zajść na brzeg drogi, nigdy na jej środek, krąg, bramę, bazę ani inną ważną część ozdoby (drzwi, śmigi).
- Trawa rzadko i delikatnie zachodzi na brzeg kamieni.
- Duża budowla może częściowo zasłaniać niskie rośliny za sobą (np. tulipany za wiatrakiem) – to daje głębię.

- **Woda jest jednym kształtem** (24.12.2026, użytkowniczka przy mapie 3: „wkradła się linia, powinno być połączone”): kaskada, rozlewisko i strumyk łączą się bez linii brzegu i szwów w poprzek. W kodzie rysuj je razem, barwa po barwie (najpierw brzeg wszystkich części, potem ciemna krawędź, woda, jasny nurt).

## 6. Szczegółowość ozdób
- Każda duża ozdoba jest **wieloelementowa**: podest (2 stopnie), bryła, dach lub zwieńczenie, oraz co najmniej 3–4 detale (okna, drzwi, balustrada, pnącze, girlanda, misa z kwiatami, cegły).
- Każda bryła ma 3–4 tony: jasny bok z lewej, środek, cień z prawej, jasna krawędź u góry. Bez konturów, ostre kształty.
- Bogactwo z warstw i drobnych elementów, a nie z wielu różnych kolorów. Bez kolczastych sylwetek, kulek zamiast liści i idealnie równych rządków; wielkości powtarzanych elementów się zmieniają.

- **Schody są przestrzenne** (24.12.2026, użytkowniczka: „płaskie, wygląda jak coś z kreskami”): każdy stopień ma jasny wierzch i ciemniejszy front, całość rozszerza się ku dołowi, po bokach murki ze słupkami i cień. Ścieżka dochodzi do nich od przodu, nie z boku.
- **Budowle nie przypominają znanych miejsc na świecie** (24.12.2026, użytkowniczka o pałacu z cebulastymi kopułami: „wygląda jak Tadż Mahal, nie chcę podobieństw”). Kształt wymyślamy z motywu krainy, np. dachy wygięte przez wiatr; bez cebulastych kopuł i pełnej symetrii.
- **Ramka krainy:** każda mapa ma dookoła ramkę swojej krainy (Kraina Wiatru – chmury, które półprzezroczyście wchodzą na mapę). Ramka leży prawie cała za krawędzią mapy: wyraźna tylko w rogach, po bokach niska, a mgła to jeden blady, wąski pasek. Nie bieli krzewów i nie zasłania ozdób (24.12.2026, użytkowniczka: „za bardzo chmury nachodzą na mapy, zrównoważmy to”). Lista: `docs/td/swiat_i_historia.md`.

## 6a. Różnorodność (24.12.2026, słowa użytkowniczki: „nie chcę, żeby zawsze wszystko było takie samo”)
- Ozdoby mają być dobrze zrobione, skomplikowane, dopracowane i proporcjonalne (rozmiary – punkt 3, budowa – punkt 6).
- Nowa mapa nie powtarza ozdób z poprzednich bez zmian. Wspólne rzeczy (kaskada, drzewo, płotek, latarenki, krzewy) dostają na niej własną wersję pasującą do tematu.
- Wodospad na drodze mają mapy 1 i 2; z mapy 3 został usunięty jako powtarzalny (24.12.2026, użytkowniczka). Na nowej mapie nie dawaj go z przyzwyczajenia.
- Na jednej mapie też nic nie jest wszędzie takie samo: woda w różnych miejscach ma inny kolor i charakter, a powtarzane postacie różnią się barwą, pozą i wielkością.
- Paleta: **ziemia, trawa i krzewy na mapie są zawsze w jednym kolorze** (decyzja użytkowniczki; miętowe łąki na lawendzie odrzucone: „za dużo się dzieje”). Różne kolory mają tylko elementy ozdobne: budowle, zwierzęta, drzewka, kwiaty, woda.
- Bez zmian zostaje to, co gracz musi rozpoznać: kremowa droga, kształt kręgów i znaczenie nawierzchni (punkt 8).

## 7. Kolor
- Ziemia i rośliny z jednej rodziny barw. Każda mapa ma swój styl w `TP_ST`: 1 – ciepła zieleń pierwotnej mapy 1 z błękitnym niebem i fioletową skałą (`laka`), 2 – mięta z niebieskofioletowym (`mietaM`, o ton ciemniejsza od `mieta`, z której biorą barwy Kraina Wiatru i Burzowa przełęcz; zgoda użytkowniczki 26.12.2026: na jasnej trawie jasna droga ginęła, kontrast 1,19 → 1,45). **Droga i ziemia mają mieć kontrast co najmniej 1,4.** Wełniana Dolina – lawenda, Burzowa przełęcz – ciemna leśna zieleń (`burzaM`). Gdy mapa ma starszą wersję, nowa zachowuje jej barwy trawy i nieba.
- Budowle kremowe jak droga, dachy i kwiaty w jednym kolorze akcentu (mapa 1 – brzoskwinia, mapa 2 – róż).
- **Kolor kręgów jest zarezerwowany:** żadna ozdoba stojąca na trawie go nie ma, także w cieniach białych kwiatów (mapy 1 i 2 – fioletowe; Wełniana Dolina i Burzowa przełęcz – różowe).
- **Paleta mapy to ok. pięć wyraźnie różnych kolorów** (24.12.2026, użytkowniczka przy Burzowej przełęczy: „kolorystyka zlewa się, nie chcę wszystkiego w jednym kolorze, miejmy 5-kolorową paletę”): ziemia z krzewami to jeden z nich, pozostałe mają swoje role w budowlach, drodze, świetle i kwiatach. Kolor kręgów jest poza paletą.
- Żółty tylko w drobnych środkach kwiatów, gałkach i strzałce zwrotnicy.

- **Drobna ozdoba ma inne barwy niż to, na czym stoi** (24.12.2026, użytkowniczka: „tulipany na grzbiecie owcy się zlewają”): kwiaty nie powtarzają kolorów budowli czy zwierzęcia pod nimi, a łodyżki są wyraźnie ciemniejsze od ziemi i krzewów. Lepiej trzy większe niż cztery małe.

- **Boss odcina się od mapy i jest wyraźnie większy od stworów** (24.12.2026, użytkowniczka przy Kocie Kłębusiu): barwy, których na tej mapie nie ma, i mocny kontrast jasności z drogą i ziemią.

## 8. Droga mówi, co się dzieje (`TP_KOST`, 28t)
Zwykła – kremowe kamienie; wiatr – błękitne płyty z zawijasami (na Burzowej przełęczy białe smugi w stronę, w którą akurat wieje); senne kafelki – granatowe z księżycami; dywanik – pasy z włóczki; gęsta chmura – białe kamienie z kłębami po bokach; skrzyżowanie i złączenie – różowa mozaika; zwrotnica – lila placyk; brama – lila; baza – lodowa; wodospad – kaskada trzech stopni z rozlewiskiem. Zmianę zaczyna i kończy próg z małych kamieni. Okrągłe placyki to niskie podesty: cień na drodze i gruby przedni brzeg w dwóch tonach (`tpPlac`; zgoda użytkowniczki 26.12.2026, wcześniej wyglądały jak naklejki).

## 9. Ruch
Każda mapa ma **własne zjawisko**, które widać po wielu ozdobach naraz, słychać i czuć w grze. Poza tym jeden wolny wiatr i małe wychylenia; najwięcej rusza się woda, stwory i bohater mapy. Przy „Mniej ruchu” (`CALM`) wszystko stoi. Szczegóły: `docs/td/animacje.md`.

## 10. Sprawdź przed pokazaniem
- [ ] obejrzana cała mapa i widok z telefonu z wieżami i stworami
- [ ] po zmrużeniu oczu widać najpierw drogę, potem kręgi, potem jednego bohatera
- [ ] za brzeg wystają tylko czubki u góry oraz krzewy i pędy (punkt 1), nie wisi, nie wchodzi na drogę ani krąg
- [ ] każda scena ma swoje miejsce, jeden główny element i wolny pas wokół; budowle nie dotykają wody (punkt 4a)
- [ ] `lbd_kompozycja.js` nie pokazuje ozdób na drodze ani na kręgach
- [ ] duże ozdoby mają trzy plany i zasłoniętą część podstawy
- [ ] kolor kręgów nie powtarza się na trawie
- [ ] żadna duża ozdoba ani woda nie jest kopią z innej mapy; na tej mapie nic nie powtarza się identycznie
- [ ] fale działają na każdej trasie, inne mapy bez zmian, płynność w normie
- [ ] mapa ma własne zjawisko, zapowiedziane przez ozdoby, i własne tło dźwiękowe
- [ ] nic nie powtarza ozdób ani odrzuconych pomysłów z `docs/td/ozdoby.md`

## Góry i skały (ustalenia z Burzowej przełęczy, 24.12.2026)
- Jedna duża, miękko „ulepiona” góra zamiast kilku małych. Odrzucone: równe słupy („jak z Minecrafta”) i płaskie plamy koloru („jak tektura”).
- Bryła powstaje z policzonej wysokości i światła z lewej (`buBryla` w `td/js/32b_burza_gory.js`), trawa wchodzi na podnóże, szczyt zostaje skalny.
- Brama i kryształ bez niebieskich zawijasów.
- Drzewo wygięte wiatrem („boskie, daje świetną immersję”) zostaje bez zmian i ma się ruszać na wietrze.
- Przestrzeń w planach: dalekie jasne szczyty za horyzontem → góry → ozdoby przy drodze → duże krzewy i głazy na dole. Ta sama ozdoba w głębi jest mniejsza (ok. 0,75), z przodu większa (ok. 1).
- Ozdoby mogą wystawać poza brzeg mapy (u góry szczyty i korony, u dołu krzewy i zwisające pędy) i lekko wchodzić na brzeg drogi (zgoda użytkowniczki 24.12.2026), ale nigdy na kręgi ani na środek drogi.
- Krzewy na dole w 2–3 dużych kępach, nie w równym rządku.
- Kałuże mają być **ledwo widoczne** (krycie ok. 0,2–0,25, bez ciemnego brzegu): sam połysk i kręgi od kropel. Wyraźne odrzucone 24.12.2026.
- Woda ma mieć źródło w głębi: cienka w oddali, szersza z przodu, wtopiona w zbocze (pasek „naklejony” na skale odrzucony).
- Nowe ozdoby rysuj w stylu reszty mapy: pulchny kształt, miękkie światło z lewej, kolory z palety; bez ciemnych drutów i kantów (pierwszy parasol był „jakby z innej beczki”; kształt wywinięty przez wiatr zostaje, bo „był super”).
