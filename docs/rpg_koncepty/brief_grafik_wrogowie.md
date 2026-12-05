# Brief dla grafika – wrogowie i boss pierwszej krainy (RPG „Mysia Wyprawa”)

## O co chodzi
Ciąg dalszy zlecenia „Biała mysz”. Teraz przeciwnicy z pierwszej krainy gry – **Okolic Mysiej Osady** (ogródek, ścieżka, studzienka, łąka, most z patyczków, młyn, trzciny, bagienko) – oraz jej boss.
Technika i sposób przygotowania plików są **takie same jak w briefie „Biała mysz”** (SVG, części w nazwanych grupach, bez klatek animacji – ruch robimy w kodzie).

## Świat w dwóch zdaniach
Krainę zasnuwa **Szara Mgła** – odbiera zapach, smak i kolor, a stworzenia w niej robią się drażliwe. Wrogowie to **zwykłe, miejscowe stworzonka „zamglone”** – nie są złe z natury; po walce mgła z nich schodzi i wracają do siebie (ma być miejsce na humor i sympatię, nie na grozę).

## Styl (jak u myszy)
- Flat, płaskie plamy, **bez konturów**, bez gradientów, rozmytych cieni i tekstur. Cień = osobny, ciemniejszy kształt.
- Czytelna sylwetka w małym rozmiarze (zwykły wróg ok. 64–128 px wysokości na ekranie telefonu).
- Uroczo, ale z charakterem: zmarszczone brwi, naburmuszona mina – nie straszne zęby i krew.
- Wrogowie stoją **po prawej stronie ekranu i patrzą w lewo** (na drużynę myszy).

## Dwie wersje kolorów – zamglona i uwolniona
Każdego wroga rysujemy **raz**, ale z dwiema paletami:
1. **Zamglona** (w walce): przygaszone, szaro-fioletowe kolory (mniej więcej `#7C7F9E`, `#9BA7B4`, `#8C8396`, `#6F8F7A`), oczy półprzymknięte, gniewne.
2. **Uwolniona** (po walce, krótki ekran zwycięstwa): te same kształty w żywych, naturalnych kolorach + spokojne oczy.

Proszę o tabelkę kolorów dla obu wersji (jak w briefie myszy). Do tego **osobna grupa `mgla`** – 2–3 płaskie smużki/kłaczki mgły wokół postaci (tylko w wersji zamglonej, w kodzie będą lekko falować).

## Kogo rysujemy (PROPOZYCJA – do zatwierdzenia przez autorkę gry)
Wielkość podana względem białej myszy (mysz = 1).

| # | Wróg | Rola w walce | Wygląd – pomysł | Wielkość |
|---|---|---|---|---|
| 1 | **Zamglony Żuk** | przód, wytrzymały, bije wręcz | okrągły chrząszcz z ciężką pokrywą skrzydeł jak hełm, krótkie nóżki, szarżuje głową | 1 |
| 2 | **Mglisty Komar** | tył, szybki, kłuje z daleka (trucizna) | chudy, długie nogi, duże skrzydełka, ryjek jak igła | 0,6 (unosi się w powietrzu) |
| 3 | **Ślimak Ociężały** (nowy) | przód, bardzo wolny i twardy, zostawia lepki śluz | muszla jak kamyk z ogródka, wyciągnięte czułki, krople śluzu | 0,9 |
| 4 | **Szara Ćma** (nowa) | tył, sypie pyłkiem (osłabia) | puchata, szerokie skrzydła w plamki, wielkie czułki-pióra | 0,8 |
| 5 | **Mglarz-pomocnik** | tył, rozsiewa mgłę na całą drużynę | szczur w za dużym płaszczu z kapturem, w łapach mały miech, z którego bucha mgła; chytry, nie groźny | 1,1 |
| 6 | **Mini-boss: Mglarz Młynarz** (Opuszczony młyn) | szef pomocników | większy szczur w fartuchu pełnym mąki-mgły, na plecach worek, z którego się sypie | 1,4 |
| 7 | **BOSS: Zamglona Ropucha** (Bagienko) | wielka, wolna, „Rechot” bije falą dźwięku wszystkich | gruba ropucha siedząca na liściu/kamieniu, wielki worek gardłowy (nadyma się przy ataku), na głowie korona z rzęsy wodnej, z grzbietu dymi mgła – to ona jest źródłem mgły w okolicy | 2,5–3 |

## Części do każdego wroga (do animacji w kodzie)
Nazwy grup: małe litery, bez polskich znaków (jak u myszy).
- Wspólne: `cialo`, `glowa`, `oko` (+ `oko-zamkniete`), `mgla`.
- Żuk: `pokrywa`, `nogi-blizsze`, `nogi-dalsze`, `czulki`.
- Komar: `skrzydlo-blizsze`, `skrzydlo-dalsze`, `ryjek`, `nogi`.
- Ślimak: `muszla`, `czulki`, `sluz`.
- Ćma: `skrzydlo-blizsze`, `skrzydlo-dalsze`, `czulki`, `pylek`.
- Mglarz / Młynarz: `plaszcz` / `fartuch`, `reka-blizsza`, `reka-dalsza`, `miech` / `worek`, `ogon`, `chmura` (mgła wylatująca z miecha/worka).
- Ropucha: `worek-gardlowy` (osobno, w dwóch rozmiarach: zwykły i nadęty), `noga-przednia`, `noga-tylna`, `korona`, `lisc` (podstawa), `pysk-otwarty`.

Zasady z briefu myszy obowiązują: części zachodzą na siebie, stawy zaokrąglone, jedna skala, wspólna linia ziemi, schowanych części nie rysujemy.

## Co zamawiam (etapami)
**Etap 1 – test (najpierw tylko to):** Zamglony Żuk w obu paletach, w częściach. Na nim sprawdzimy w grze rozmiar, czytelność i pomysł z dwiema paletami.
**Etap 2:** pozostali zwykli wrogowie (Komar, Ślimak, Ćma, Mglarz-pomocnik).
**Etap 3:** mini-boss Mglarz Młynarz i boss Zamglona Ropucha (+ jeden portret Ropuchy do okienka przed walką z bossem).
**Etap 4 (później, osobne zlecenie):** Mysia Osada (budynki: Wyprawa, Sala Bohaterów, Kuźnia, Poligon, Serowa Studnia, Mysia Szkoła, Kramik) i mapa Okolic Osady w pionie (9 miejsc połączonych ścieżką).

## Czego nie trzeba
- Klatek animacji, ataków jako osobnych rysunków, efektów (błyski, cyfry obrażeń) – to robi kod.
- Tła walki, eksportu do PNG.
