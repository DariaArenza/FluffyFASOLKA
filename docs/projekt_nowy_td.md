# Nowy tower defense – ustalenia (projekt)

Stan na 6.12.2026. Nazwa robocza: **Little Bean Defense** (do sprawdzenia, czy nie jest zajęta w sklepach).
Plik txt użytkowniczki („Nowy świat TD – kampania i biomy”) to **inspiracja, nie lista do wykonania** – wybrane pomysły są w sekcji „Z pliku txt” niżej.

## Ustalone
- Obecna Podwodna twierdza (BI=2) zostaje bez zmian jako biom Fasolki.
- **Osobna gra – kodu Fasolki nie ruszamy.** Nowa gra ma własną stronę w osobnym folderze (np. `td/index.html`), własne pliki JS i CSS oraz własny zapis. Nie wolno zmieniać plików Fasolki ani ładować jej skryptów.
- Tak jak przy RPG „Mysia Wyprawa”: osobny folder z własnym `index.html`, a w Fasolce jedyna zmiana to karta w zakładce „🧪 Beta” (w miejsce karty „Wkrótce”). Przycisk karty ma `onclick="location.href='<folder>/index.html'"`.
- Skiny myszki: nowa gra może tylko **odczytywać** zapis Fasolki (ten sam adres = wspólny localStorage w telefonie), żeby wiedzieć, jaki skin i czapkę ma gracz. Nigdy go nie zapisuje. Rysunki skinów są skopiowane do plików nowej gry.
- Ekran poziomy (telefon trzymany poziomo). Widok 3/4 jak w obecnej Twierdzy.
- Osobny zapis postępu: stara Twierdza nie wpływa na nowy tryb. Monety i waluty osobne, nowa gra nic nie zapisuje do danych Fasolki.
- Wszystkie wieże są nowe.
- Kampania na mapie świata podzielonej na lokacje. **Każda lokacja ma własny zestaw wież** (np. w podwodnym mieście wieże podwodne, a po wielu mapach w nowej krainie nowe wieże). To ma budzić ciekawość, co będzie dalej.
- ~~Pierwsza lokacja: podwodna (Miasto Syren)~~ – **porzucone 6.12.2026** (styl podwodny nie wychodził; kod `td/` i rozpiska usunięte, są w historii gita). **Pierwsza lokacja: Podniebne Królestwo** – plan w `docs/td_podniebne_krolestwo.md`.

## Z pliku txt – co bierzemy (propozycja, do potwierdzenia)
- **Szeroka mapa przesuwana palcem.** Ekran 640×360, a mapa ma zawsze 60×16 pól (3 ekrany szerokości), przesuwana w poziomie i w pionie; tła zawsze 2720×920. Wieże stawia się stuknięciem w wolne pole. Na krawędziach ekranu znaczniki wrogów poza widokiem, u dołu pasek-minimapa (stuknięcie = skok). Widok 3/4 zostaje.
- **Zwrotnice** (własna mechanika): na rozwidleniach gracz jednym stuknięciem przestawia, w którą odnogę idą wrogowie. W pierwszym biomie to „prądy morskie”.
- **Sąsiedztwo** (opcjonalnie, później): wieże stojące obok siebie dają sobie małą premię.
- **Kampania:** 5 map na biom (3 zwykłe, 1 trudniejsza, 1 z bossem), mapy coraz dłuższe i z większą liczbą rozwidleń, bez skoków trudności. Na start 3 podwodne biomy = 15 map, kolejne biomy jako aktualizacje.
- **Wieże w biomie:** 5 nowych wież na biom, ale zawsze z tymi samymi rolami: 1 na pojedynczy cel, 1 obszarowa, 1 spowalniająca + 2 specjalne. Do tego 1 reguła terenu biomu. Mało wież, każda z jedną wyraźną zasadą (bez 15 poziomów i mutacji jak w Twierdzy).
- **Długa gra:** gwiazdki za wyzwania (bez straty życia, bez jednej wieży…), 3 poziomy trudności na tych samych mapach, potem tryb nieskończony z rekordem fali. Przyspieszanie ×2.
- **Zazębienie z Fasolką tylko przez odczyt:** skin i czapka myszki z zapisu Fasolki (np. czapka = mała zdolność myszki-dowódcy). Własna waluta i własny wędrowny kupiec. Pomysły z txt o wspólnym serze i wspólnym zapisie **odpadają** – kłócą się z zasadą „nic nie zapisujemy do Fasolki”.
- **Bez słodyczy** w motywach.

### Biomy podwodne – propozycje z txt (nazwy robocze)
1. **Zatoka Świetlików** – płytka rafa, świecący plankton, jasna woda. Reguła: prądy morskie = zwrotnice. Biom nauki.
2. **Las Wodorostów** – gęste kelpy, bursztynowo-zielone światło. Reguła: wodorosty skracają zasięg wież; można je przycinać (zmienia trasę).
3. **Kominy Hydrotermalne** – rozżarzone skały, stworzenia głębin. Reguła: gejzery co kilka sekund odpychają i parzą wrogów, ale zakłócają wieże.
~~Pierwszy biom Miasto Syren~~ – porzucony, zob. Podniebne Królestwo. Pomysły z listy mogą wejść do kolejnych podwodnych biomów albo jako regiony map.

Dalsze biomy (później): Wielka Spiżarnia, Stary Młyn, Kolej Podziemna, Zimowy Szlak, Dachy Miasteczka, Burzowa Szklarnia; zapasowe: Biblioteka, Warsztat Zegarmistrza.

### Ustalone 6.12.2026
- **Bez drzewka stałych ulepszeń** – nagrody za gwiazdki i wyzwania tylko kosmetyczne.
- Grafika jak przy Twierdzy w Fasolce: użytkowniczka robi referencje, my rysujemy w kodzie, malowane tło pod spód (wymiary w rozpisce biomu).
- Szeroka mapa przesuwana palcem i zwrotnice – **tak**.
- **Wieże między biomami – gracz sam wybiera.** Przed mapą gracz układa zestaw: 5 wież bieżącego biomu + 1 wolne miejsce na ulubioną wieżę z wcześniejszych biomów (później 2 miejsca, np. od 3. biomu). Nowe wieże zawsze są w centrum, a ulubione dają ciągłość.

## Otwarte pytania
- Fabuła i poziomy trudności: po analizie rynku.
- Czy damy radę graficznie zbudować mapę świata: do sprawdzenia.
- Pierwszy biom: Podniebne Królestwo – `docs/td_podniebne_krolestwo.md` (Miasto Syren porzucone). Wersja 2 zawiera sugestie: kombinacje wież, 3 pieśni syren, pasy prądu, drobne zdarzenia, nagrody tylko kosmetyczne. Zasada: każdy biom zmienia sposób grania (np. pustynia – zasypywanie tras, powietrze – ruchome wyspy), ale bez nadmiaru mechanik. Grafikę robimy sami w kodzie według referencji (jak w Podwodnej twierdzy), bez grafika i bez PDF-ów.

## Uwagi techniczne
- Gracze używają Androida, iPhone'a i komputera. **Wybrane rozwiązanie:** przycisk w Beta otwiera pełnoekranowe okno nowej gry, które zawsze rysuje obraz poziomo:
  - szeroki ekran (komputer, telefon obrócony przy włączonym autoobracaniu): rysujemy normalnie;
  - wąski ekran (telefon w pionie, zainstalowana gra jest zablokowana w pionie): obraz i dotyk są obrócone o 90°, z krótką podpowiedzią „obróć telefon 📱↻”. Gracz po prostu kładzie telefon bokiem.
  - Manifest Fasolki zostaje bez zmian. Nowa gra może mieć własny manifest i ikonę. Na Androidzie można dodatkowo spróbować `screen.orientation.lock("landscape")`, ale bez tego też działa.
- Obecna Twierdza ma plansze 360×640 (pion). Nowy tryb potrzebuje własnej przestrzeni, np. 640×360.
