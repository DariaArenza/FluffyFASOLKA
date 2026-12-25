# Little Bean Defense – ozdoby map („biżuteria”)

Stan na lbd-0.9.118. **Opis stanu, nie historia:** zmianę wpisz w miejsce starego zapisu. Ogólne zasady (proporcje, kompozycja, budowa ozdoby) są w `docs/zasady_grafiki_map.md`; tutaj konkretne ozdoby każdej mapy i decyzje o nich.

## Co już jest – nie powtarzać bez zmian
| Mapa | Bohater | Duże sceny | Mniejsze |
|---|---|---|---|
| Wietrzna łąka | wiatrak w lewym dolnym rogu, z grządką tulipanów | balon na linach na podeście (prawy górny), sakura (lewy górny), kamienny łuk w kwiatach z kryształami (prawy dolny) | dwa wiatraczki przy płytach wiatru, płotek z girlandą, piwonie, latarenki, stokrotki |
| Ogród dmuchawców | szklarnia z wielkim dmuchawcem w środku | drzewo z puchatą różową koroną, altanka z dachem-kwiatem, fontanna-dmuchawiec | dwa dmuchawce na zewnątrz, piwonie, latarenki z puchem |
| Burzowa przełęcz | latarnia morska na półce prawej góry | dwie ulepione góry, skalne okno z dzwonkami, drzewo wygięte przez wiatr, parasol z chmurką (prawy dolny) | łapacz piorunów, rozłupany pień, rękawy wiatrowe, strumyk deszczówki, słoiki ze światłem, schodki |
| Wełniana Dolina | wielka śpiąca owca z tulipanami na grzbiecie (prawy dolny) | Domek z wełny (kamienna chatka z dachem-kłębkiem i drutami), owczarnia z niebieskim dachem z dzianiny, oczko z trzema owcami za płotkiem (prawy górny) | owieczka z kłębkiem i nitką, pasąca się owca, grzybki, kwiaty-pompony, dzwonki, latarnie na pasterskiej lasce, płotki z włóczki, krzewy z loczków i jagódek |

## Decyzje o ozdobach
**Wietrzna łąka**
- Tulipany rosną **za** wiatrakiem; wieża, śmigi i krzew częściowo je zasłaniają (perspektywa, zgoda użytkowniczki). Barwy: białe i brzoskwiniowe, bez liliowego cienia, bo mylił się z kręgami.
- Wygląd mapy uznany za skończony, **więcej ozdób nie dokładać**.

**Ogród dmuchawców**
- Szklarnia: cały dmuchawiec i krzewy przed nim są ruchome (`ozDmuch`). Łodyga podzielona na część stałą i ruchomą wyglądała na wietrze na złamaną (uwaga użytkowniczki, 25.12.2026); tak samo rób przy innych ozdobach: dziel w zawiasie albo za zasłoną, nigdy w środku widocznego kształtu. Końce żeber przykrywa dolna obręcz.
- Krzew w donicy rysuj bez cienia (`tpKrz(…, 1)`), bo cień na trawę wystaje poza misę.
- Dmuchawce są białe z lila cieniem, żółty tylko środek. Złote mlecze przy drodze odpadły: zlewały się z Latawcami.
- Budynki i drzewa w prawdziwej wielkości, na brzegach („altana za mała, to budynek – stawiaj na brzegach, wtedy niczego nie zasłoni”).
- Odrzucone: ozdoby widziane idealnie z góry (sztuczne), wystająca trawa („za dużo trawy”), wiele powtórek tej samej ozdoby.

**Burzowa przełęcz**
- Góry to jedna ulepiona bryła z czystym stokiem, nie kupka kamieni. Kałuże ledwo widoczne, przezroczyste. Parasol pulchny i miękki, wywinięty przez wiatr.
- Brama (wir w chmurach) i okruch Kryształowego Serca są powiększone (1,26 i 1,32), bo „znikają na tle innych rzeczy”.

**Wełniana Dolina**
- Owce: loczki-ślimaki w barwach krem–brzoskwinia–róż, kremowa buzia, zakręcone rogi, kwiaty; każda inna barwą, pozą i wielkością. Muszą różnić się od Chmuraka.
- Tulipany na owcy: trzy większe (dwa koralowe, błękitny) z ciemnymi łodyżkami; mniejsze „zlewały się”.
- Jedyna woda to oczko. Usunięte: kaskada (powtarzalna), strumyk i kładka („usuń wodę”). Odrzucone: altana pasterska („dziwna”), tęcza na niebie i w wodzie, wytwórnia chmur, sterowiec, suszarnia obłoczków, owce w każdym kącie („owce na dole to już za dużo”).

**Kraina Wiatru (wspólne)**
- Ta sama brama i baza na wszystkich jej mapach; na stopniu bazy 5 lampek = 5 map. Wełniana Dolina ma własną bramę.

## Pomysły odłożone (można wykorzystać)
- Style platform: rzeźbione wiatrem, murek z falą, dzwonki wiatrowe (`docs/ref_podniebne/probka_wietrzne.png`). Motywy: święto latawców.
- Podniebna przystań (propozycja): wielki żaglowiec z balonem, dom kapitana, żuraw ze skrzyniami, stragan z latawcami. Bez latarni, bo jest na Burzowej przełęczy.
- Odrzucone motywy: cukrowe obłoki, słodycze, mapa nocą w krainie powietrza, morskie i podwodne.

## Jak powstaje ozdoba
1. Rysunek w kodzie wokół (0,0) = środek podstawy, elipsy w podstawach, światło z lewej u góry; paleta mapy, nie losowe kolory.
2. Wpis w `SKY_DECO`, ustawienie w `TP_….big` pogrupowane scenami. Gdy ma się ruszać: szósty element `"r"` i funkcja w `TP_RUCH` (zob. `animacje.md`).
3. `lbd_kompozycja.js`, potem obejrzenie całej mapy i widoku telefonu z wieżami i stworami.
4. Przy kilku możliwościach pokazać użytkowniczce 2–3 wersje na jednym obrazku.
