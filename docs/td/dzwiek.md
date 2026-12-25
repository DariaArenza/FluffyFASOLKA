# Little Bean Defense – muzyka i dźwięki

Stan na lbd-0.9.92. **Opis stanu, nie historia:** zmianę wpisz w miejsce starego zapisu. Kod: `29`, `29b`, `35`.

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

Każda mapa ma mieć własne tło: jedna zapętlona próbka (jedno źródło dźwięku), dużo cichsza od odgłosów. Zjawisko ma dźwięk zapowiedzi `z0_…` i dźwięk główny `z_…`. Tło wycisza się razem z dźwiękami.

## Odgłosy
Każda wieża i każdy znikający stwór ma własny (`SFX`, `tdSfx`). Strzały Kryształowej grają dźwięki bieżącego akordu.

## Technika – telefon trzeszczał
- Przyczyną nie była głośność, tylko za dużo źródeł naraz. Każdą nutę i szum licz raz do bufora (`noteAt`, `noiseHit`); **nie wracaj do generatorów na żywo**. Najwyżej 16 odgłosów naraz.
- Pomiar: `node docs/narzedzia/lbd_dzwiek.js`. Teraz: muzyka 4–5% rdzenia, walka 12%, szczyt 0,22 (musi być < 1).
- Przeglądarka blokuje dźwięk do pierwszego dotknięcia. `audioSession = "playback"`, żeby iPhone z wyciszeniem też grał. Oba nie są potwierdzone na prawdziwym iPhonie; pytać testerów także o trzeszczenie.
- W Menu osobne suwaki muzyki i dźwięków; 70% to głośność wzorcowa.
