# Nowy tower defense – ustalenia (projekt)

Stan na 6.12.2026. Nazwa gry: **do ustalenia** (szczegóły w pliku txt od użytkowniczki).

## Ustalone
- Obecna Podwodna twierdza (BI=2) zostaje bez zmian jako biom Fasolki.
- **Osobna gra – kodu Fasolki nie ruszamy.** Nowa gra ma własną stronę w osobnym folderze (np. `td/index.html`), własne pliki JS i CSS oraz własny zapis. Nie wolno zmieniać plików Fasolki ani ładować jej skryptów.
- Tak jak przy RPG „Mysia Wyprawa”: osobny folder z własnym `index.html`, a w Fasolce jedyna zmiana to karta w zakładce „🧪 Beta” (w miejsce karty „Wkrótce”). Przycisk karty ma `onclick="location.href='<folder>/index.html'"`.
- Skiny myszki: nowa gra może tylko **odczytywać** zapis Fasolki (ten sam adres = wspólny localStorage w telefonie), żeby wiedzieć, jaki skin i czapkę ma gracz. Nigdy go nie zapisuje. Rysunki skinów są skopiowane do plików nowej gry.
- Ekran poziomy (telefon trzymany poziomo). Widok 3/4 jak w obecnej Twierdzy.
- Osobny zapis postępu: stara Twierdza nie wpływa na nowy tryb. Monety i waluty osobne, nowa gra nic nie zapisuje do danych Fasolki.
- Wszystkie wieże są nowe.
- Kampania na mapie świata podzielonej na lokacje. **Każda lokacja ma własny zestaw wież** (np. w podwodnym mieście wieże podwodne, a po wielu mapach w nowej krainie nowe wieże). To ma budzić ciekawość, co będzie dalej.
- Pierwsza lokacja: podwodna, ale nowa, np. Miasto Syren, a nie obecne 6 map.

## Otwarte pytania
- Nazwa gry, szczegóły z pliku txt.
- Liczba map w lokacji i liczba lokacji.
- Fabuła i poziomy trudności: po analizie rynku.
- Czy damy radę graficznie zbudować mapę świata: do sprawdzenia.
- Wieże przy zmianie lokacji: stare znikają całkiem, czy część przechodzi dalej (np. 1–2 ulubione)?
- Stałe ulepszenia między mapami (drzewko)?

## Uwagi techniczne
- Gracze używają Androida, iPhone'a i komputera. **Wybrane rozwiązanie:** przycisk w Beta otwiera pełnoekranowe okno nowej gry, które zawsze rysuje obraz poziomo:
  - szeroki ekran (komputer, telefon obrócony przy włączonym autoobracaniu): rysujemy normalnie;
  - wąski ekran (telefon w pionie, zainstalowana gra jest zablokowana w pionie): obraz i dotyk są obrócone o 90°, z krótką podpowiedzią „obróć telefon 📱↻”. Gracz po prostu kładzie telefon bokiem.
  - Manifest Fasolki zostaje bez zmian. Nowa gra może mieć własny manifest i ikonę. Na Androidzie można dodatkowo spróbować `screen.orientation.lock("landscape")`, ale bez tego też działa.
- Obecna Twierdza ma plansze 360×640 (pion). Nowy tryb potrzebuje własnej przestrzeni, np. 640×360.
