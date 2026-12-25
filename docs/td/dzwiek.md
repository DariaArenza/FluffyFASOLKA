# Little Bean Defense – muzyka i dźwięki

Stan na lbd-0.9.110. **Opis stanu, nie historia:** zmianę wpisz w miejsce starego zapisu. Kod: `29`, `29b`, `35`.

## Muzyka
| Gdzie | Melodia | `song` |
|---|---|---|
| Wietrzna łąka | Wiatraczkowa karuzela (wybór użytkowniczki) | brak pola = 0 |
| Ogród dmuchawców | Taniec dmuchawców | 1 |
| Burzowa przełęcz | wspólna z ekranem krainy: Nasionka na wietrze | 2 |
| Wełniana Dolina | Skaczące krople | 3 |

- Ma być **pozytywna, żywa, bez rzeczy, które ranią uszy**: bez niskich basów i kotłów (filtr od ok. 150 Hz), bez szumu, bez szybko rozkładanych akordów („prrrt”), bez ostrych ataków („jakby ktoś pluł do mikrofonu”).
- Zaczyna się po 0,6 s i narasta 2,5 s, bo początek „wybuchał”. Warstwy: menu, budowa, fala, boss.
- Odrzucone: Kołysanka obłoków, Kryształowe niebo (za smutne i za niskie).

## Dźwięki otoczenia (35, `ZJ_TLO`, klucz = styl mapy)
| Mapa | Tło | Co kilka sekund |
|---|---|---|
| Wietrzna łąka | falujący wiatr | ptaszek, dzwonek |
| Ogród dmuchawców | cichy szelest i woda | kropla, ptaszek |
| Burzowa przełęcz | deszcz | kropla; grzmot razem z piorunem |
| Wełniana Dolina | miękki wiatr | dzwonek, owca |

Każda mapa ma mieć własne tło: jedna zapętlona próbka (jedno źródło dźwięku), **cichsza od strzałów wież** (tło ok. −43 dB, strzały −37…−48 dB). Do lbd-0.9.100 tło było o ok. 13 dB głośniejsze i je zagłuszało (uwaga użytkowniczki). Zjawisko ma dźwięk zapowiedzi `z0_…` i dźwięk główny `z_…`. Wiatr, tło i zjawiska mają w Menu osobny suwak „Wiatr i tło” (`lbd_amb`), niezależny od dźwięków wież.

## Odgłosy
Każda wieża i każdy znikający stwór ma własny (`SFX`, `tdSfx`). Strzały Kryształowej i brzęczenie Soczewki grają dźwięki bieżącego akordu. Lampiony: szelest i miękkie „pach”; Jajo: trzask, a smoczek pisk i długi płomień. Woda: Deszczowa krople, Muszla szum fali, Akwarium plusk, Bańki dmuchnięcie i pyknięcie. Ziemia: Różana szelest i ukłucie, Moździerz głuchy strzał i wybuch, Muchomor puch zarodników, Kret dudnienie. Lód: Śnieżna kula szum zamieci, Lodziarnia mokre plaśnięcie, Bałwanek śnieżka i trzask bryły. Powietrze: Sterowiec cichy zrzut i worek z piaskiem, Dzwonki rurki w dźwiękach akordu. Grom: Magnes brzęk, Słoik mocne uderzenie, Cewki krótki trzask prądu. Połączenia z 24r: Lawina szum toczenia i chrupnięcie śniegu, Zimowa altana tchnienie z dzwoneczkami, Balon szklane „ting”, Karuzela cztery nuty pozytywki w akordzie z tła (najwyżej co 3 s), Kula plazmowa ciche buczenie, Latawiec łopot, świst i piorun. Kupiec: dzwoneczki i pogwizdywany motyw przy przylocie, ten sam motyw w dół przy odlocie, monety na ladzie przy zakupie; bocian klekot i szum skrzydeł, koc miękkie „puf”.

## Technika – telefon trzeszczał
- Przyczyną nie była głośność, tylko za dużo źródeł naraz. Każdą nutę i szum licz raz do bufora (`noteAt`, `noiseHit`); **nie wracaj do generatorów na żywo**. Najwyżej 16 odgłosów naraz.
- Pomiar: `node docs/narzedzia/lbd_dzwiek.js`. Teraz: muzyka 5–6% rdzenia, walka 15%, szczyt 0,22 (musi być < 1).
- Przeglądarka blokuje dźwięk do pierwszego dotknięcia. `audioSession = "playback"`, żeby iPhone z wyciszeniem też grał. Oba nie są potwierdzone na prawdziwym iPhonie; pytać testerów także o trzeszczenie.
- W Menu osobne suwaki muzyki, dźwięków oraz wiatru i tła; 70% to głośność wzorcowa.
