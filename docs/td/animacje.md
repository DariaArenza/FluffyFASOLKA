# Little Bean Defense – animacje, zjawiska i płynność

Stan na lbd-0.9.143. **Opis stanu, nie historia:** zmianę wpisz w miejsce starego zapisu.

## Najważniejsza zasada: na mapie coś się wydarza
Testerzy uznali Burzową przełęcz za najciekawszą („duża immersja”). Powód: jedno zjawisko obejmuje całą mapę, zmienia się w czasie, **widać je po wielu ozdobach naraz, wpływa na stwory lub wieże i je słychać**. Osobno ruszające się ozdoby tego nie dają. Dlatego **każda mapa ma własne zjawisko** (użytkowniczka: „zjawiska mi pasują, wszystko wcielmy”), a nowa nie powtarza cudzego.

| Mapa | Zjawisko | Zapowiedź | Co się dzieje | Wpływ |
|---|---|---|---|---|
| Wietrzna łąka | wielki podmuch (`podmuch`) | wiatrak przyspiesza | fala wiatru idzie od lewej: kładzie trawę i tulipany, kręci wiatraczkami, niesie smugi, płatki i listki | stwory biegną ×1,6; gracz może wiatr złapać i skierować (niżej) |
| Ogród dmuchawców | chmara puchu (`puch`) | dmuchawce pęcznieją przez falę i drżą | 120 nasionek z cieniami wylatuje ze szklarni i dmuchawców; dmuchawce łysieją i odrastają | puch unosi do 3 stworów na parasolikach, kawałek dalej |
| Wełniana Dolina | fala snu (`sen`) | wielka owca bierze głęboki wdech | jasne pierścienie od owcy, „z z z” i obłoczki płyną przez mapę, owce zasypiają po kolei, latarnie przygasają | wieże na sennych kręgach jeszcze wolniejsze |
| Burzowa przełęcz | zmienny wiatr, pioruny, deszcz (32, 32d) | rękawy, strzałka na latarni i dzwonki pokazują kierunek | co 14 s wiatr się odwraca; co 13 s piorun na zmianę w pień, latarnię i łapacz | z wiatrem stwory biegną ×1,6; pioruny to tylko obraz |

**„Złap wiatr!” – próba na Wietrznej łące (lbd-0.9.97, 25.12.2026)**
- Powód: testerzy mówią, że gra szybko się nudzi i nie wiadomo, czemu wybrać ją zamiast Bloons. Pomysł na wyróżnik: **„pogoda jest Twoją bronią”**; użytkowniczka zgodziła się na próbę. Jeśli się spodoba, każda kraina może dostać własną moc.
- W zapowiedzi podmuchu (5 s prawdziwego czasu, także przy ×6) nad obłokiem jest przycisk „Wiatr”. Gra zwalnia jak przy obłoku, gracz ciągnie palcem po mapie i puszcza. Miętowe strzałki: stwór się cofnie, koralowe: wiatr go popchnie.
- Stwory idące pod wiatr cofają się wzdłuż drogi (do ok. 130), z wiatrem idą szybciej, na odcinkach w poprzek nic się nie dzieje. Ciężkie o połowę słabiej; bossów i stworów, których nic nie cofa, nie rusza. Kto nie zdąży, ma zwykły podmuch.
- Osobny przycisk, bo samo przeciągnięcie przesuwa mapę.

**Jak zrobić zjawisko nowej mapy**
- Pole mapy `zjaw`, stałe w `ZJ` i kod w `35_zjawiska.js` (albo `zjaw: null` i własny plik, jak burza). Mapa zbudowana na danych mapy 1 dziedziczy jej `zjaw`, więc zawsze ustaw to pole.
- Przebieg: zapowiedź 2,5 s na ozdobach mapy → 5–8 s zjawiska → ok. 24 s spokoju. Zegar chodzi tylko w czasie fali. Napis tylko przy dwóch pierwszych.
- Zjawisko ma wychodzić z motywu mapy i z jej bohatera, a reagować mają na nie co najmniej 3–4 różne ozdoby.
- Ma lekko przeszkadzać, nie rusza bossów, a gracz ma móc zareagować. Wpis w Poradniku: `TD_DROGA` i `DR_RYS` (29h).
- Rzeczy lecące mają cienie na ziemi i są na tyle duże i gęste, by było je widać na telefonie (pierwsza wersja puchu była za drobna), ale nie zakrywają stworów.
- Balans przed i po symulacją (`balans.md`).

## Ruch wież (lbd-0.9.143)
Użytkowniczka: ruch ma mieć **charakter wieży, „a nie tylko coś się kiwa”**, a atak to **zamach, strzał i powrót**; „nic nie przeskakuje, nie jest sztywne ani nudne”. Po obejrzeniu 51 wież klatka po klatce wybrała poprawę 29 oraz płynny duży lampion. Wygląd wież, liście, korony i poświata zostały.
- **Wspólny mechanizm `ruch(w)`** (28zn): czas po strzale, zamach przed strzałem, płynny obrót w stronę celu. Każda nowa wieża z niego korzysta, bez własnych skoków stanu w jednej klatce. Czas zamachu: `RCH_ZAM`.
- **Pocisk wychodzi z tego, co strzela**: z rąk olbrzyma, z wylotu lufy, z rurki akwarium, z pyska smoka. Rzecz, która odleciała, znika z wieży i odrasta (głaz, rakieta, gałka lodów, strzała, meteoryt).
- Wieża obraca się naprawdę do swojego celu. Broń celująca linią albo w grupę liczy kąt tak samo jak strzał (`RCH_KAT`), inaczej lufa patrzy gdzie indziej niż woda.
- **Rysunek nie zmienia balansu**: tor pocisku liczy się po staremu, a przesuwa się tylko obrazek (`rchLot`, pola `wyl` i `wylP`). Start żaru Piecyka przeniesiony naprawdę dawał mu do 2,7% obrażeń więcej, więc to odpadło.
- To, co leci z wieży, rysuje się nad wieżami (`lawRys(1)`, `galLot`, `klebLot` w `tdDrawShots`), inaczej chowa się za tubą albo rożkiem.
- W spoczynku wieża też żyje (kret rusza noskiem, dzwonek altany się kołysze). W menu, na kartach i przy „Mniej ruchu” stoi w pozie spoczynkowej.

## Stały ruch
- Jeden wolny wiatr (`tpWiatr`), małe wychylenia. Najwięcej ruszają się woda, stwory i bohater mapy; krzewy i piwonie stoją.
- Zwierzęta oddychają i mrugają, każde w innym rytmie. Motyle i ważka: pole `zycie` (28y).
- **Jeden ruch na jednym odcinku drogi.** Na płytach wiatru jeden równy sznur strzałek; kilka nakładających się ruchów „zacinało się”. Ruch po trasie licz między próbkami, nie zaokrąglaj do najbliższej.
- Bez nagłych błysków i rzeczy, które wyglądają jak stwór lub przeszkoda.

## Przeloty (29g)
Klucz jasnych ptaków z cieniem, cień chmury, chmurka przy brzegu; na Wełnianej Dolinie obłoczek-owieczka (pole `przeloty`). Jeden naraz, co 20–40 s, blado, bez dźwięku, nigdy przy bossie, chmurka nigdy nad drogą. Pomysły na później: jaskółki (Wietrzna łąka), mały ptaszek (Ogród), kłębki z komina (Wełniana). Kupiec przylatuje i odlatuje na obłoku (38), to nie jest przelot; przy „Mniej ruchu” od razu stoi na miejscu.

## „Mniej ruchu” (`CALM`)
Każda animacja musi je sprawdzać. Działanie gry zostaje takie samo; zamiast ruchu są nieruchome znaki i napis (np. smugi wiatru stoją, „z z z” wiszą, puch nie leci, ale uniesione stwory mają parasolik). Bez błysków i drżenia ekranu.

## Płynność
- Granica klatki to 16 ms na komputerze pomiarowym; mapy mają ok. 7–11 ms, zjawisko dodaje 2–3 ms.
- Nieruchome rzeczy rysuj raz do warstwy stałej (`skyTopStatic`), powtarzane i skomplikowane z pamięci (`dmSprite`). Włóczka Kota rysowana co klatkę kosztowała 6 ms.
- **Duże przezroczyste obrazki kosztują najwięcej, gdy się je obraca lub powiększa.** Poświata 11 wież 7. poziomu zabierała tak ok. 8 ms na klatkę, teraz ok. 1 ms: wieże dzielą się na trzy grupy, a grupa ma jeden gotowy obrazek (`pozBlask`), składany 20 razy na sekundę i kładziony równo z pikselami. Osobny obrazek dla każdej wieży nadal kosztował 4 ms. Pyłki, liście i cień są tanie.
- Rzadkie krycia grupuj (jedno `stroke` na wiele źdźbeł). Pomijanie rzeczy poza ekranem nic nie dawało.
- **Rysunki mapy powstają przed wejściem** (26h, `przygTick`; zgoda użytkowniczki 26.12.2026): nieruchoma część mapy i chmury dookoła przy otwartej karcie mapy, a góry Burzowej przełęczy (ok. 0,6 s) po 5 ms na klatkę już w krainie. Pierwsza klatka po „Graj” trwa ok. 60 ms zamiast 260–860 ms. Po „Następna mapa” z ekranu wygranej rysunki nadal powstają od razu przy wejściu. Rysunek zostawiony w pamięci trzeba od razu skopiować na inne płótno, bo przeglądarka odkłada pracę do pierwszego użycia.
- Płynność na prawdziwym telefonie sprawdzają testerzy.
