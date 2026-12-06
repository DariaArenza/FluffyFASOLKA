# Nowy tower defense – ustalenia (projekt)

Stan na 6.12.2026. Nazwa gry: **do ustalenia** (szczegóły w pliku txt od użytkowniczki).

## Ustalone
- Obecna Podwodna twierdza (BI=2) zostaje bez zmian jako biom Fasolki.
- Nowa gra jest osobnym trybem w tej samej grze (`index.html`), żeby zostały skiny, czapki, monety i sklep myszki. To ma być wyróżnik: TD, które ma też „wszystko inne”.
- Wejście z zakładki „🧪 Beta”. Karta otwiera pełnoekranowe, własne menu gry (kampania, mapa świata).
- Ekran poziomy (telefon trzymany poziomo). Widok 3/4 jak w obecnej Twierdzy.
- Osobny zapis postępu: stara Twierdza nie wpływa na nowy tryb. Wspólne są tylko skiny, czapki i monety (do potwierdzenia).
- Wszystkie wieże są nowe.
- Kampania na mapie świata podzielonej na lokacje. **Każda lokacja ma własny zestaw wież** (np. w podwodnym mieście wieże podwodne, a po wielu mapach w nowej krainie nowe wieże). To ma budzić ciekawość, co będzie dalej.
- Pierwsza lokacja: podwodna, ale nowa, np. Miasto Syren, a nie obecne 6 map.
- Kod w nowych plikach z własnym przedrostkiem funkcji. Później można go wydzielić na osobną stronę pod tym samym adresem, bo zapis w telefonie jest wspólny.

## Otwarte pytania
- Nazwa gry, szczegóły z pliku txt.
- Liczba map w lokacji i liczba lokacji.
- Fabuła i poziomy trudności: po analizie rynku.
- Czy damy radę graficznie zbudować mapę świata: do sprawdzenia.
- Wieże przy zmianie lokacji: stare znikają całkiem, czy część przechodzi dalej (np. 1–2 ulubione)?
- Stałe ulepszenia między mapami (drzewko)?

## Uwagi techniczne
- `manifest.webmanifest` ma `"orientation": "portrait"`, więc zainstalowana gra na telefonie się nie obraca. Do wyboru:
  1. zmienić na `"any"`; wtedy reszta Fasolki musi w poziomie pokazywać prośbę „obróć telefon”;
  2. w nowym trybie przejść na pełny ekran i wywołać `screen.orientation.lock("landscape")`. Działa na Androidzie, ale nie na iPhonie.
- Obecna Twierdza ma plansze 360×640 (pion). Nowy tryb potrzebuje własnej przestrzeni, np. 640×360.
