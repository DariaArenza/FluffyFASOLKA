# Little Bean Defense – stan i spis ustaleń

Osobna gra w folderze `td/`, otwierana z zakładki Beta Fasolki. Wersja: w main lbd-0.9.103 (dalsze łączenie, premie i obrażenia wież); na gałęzi `claude/youthful-gauss-olruta` lbd-0.9.104 (żywioły i Kaflowy piecyk); z próbami „Złap wiatr!” (Wietrzna łąka) i „Stwory się uczą” (fale 21+).

## Kartoteki ustaleń
| Plik | Temat |
|---|---|
| `docs/zasady_grafiki_map.md` | wygląd map: widok, hierarchia, proporcje, kompozycja, kolory, lista kontrolna |
| `docs/td/mapy.md` | cztery mapy, decyzje, następna mapa, **jak dodać mapę** |
| `docs/td/ozdoby.md` | ozdoby każdej mapy, co odrzucone, pomysły odłożone |
| `docs/td/animacje.md` | zjawiska map, ruch, przeloty, „Mniej ruchu”, płynność |
| `docs/td/stwory.md` | stwory i bossowie: liczby, moce, wygląd |
| `docs/td/wieze.md` | wieże, poziomy, łączenie, energia, obłok, karty, drzewko Ulepszeń |
| `docs/td/balans.md` | trudność, liczby map, pomiary, jak mierzyć |
| `docs/td/dzwiek.md` | muzyka, dźwięki otoczenia, technika |
| `docs/td/interfejs.md` | wygląd okienek, zasady tekstów, telefon, zapis |
| `docs/td/swiat_i_historia.md` | krainy, fabuła, ekran krainy |
| `docs/td/uwagi_testerow.md` | **uwagi testerów na bieżąco**, wnioski na przyszłe mapy, plan poprawek |
| `docs/mapa/lbd.md` | który plik kodu co robi |

**Jak je prowadzić (prośba użytkowniczki, 24.12.2026):** kartoteka mówi, jak jest **teraz**. Nowe ustalenie wpisz od razu we właściwe miejsce, a stare, nieaktualne zdanie usuń. Nie dopisuj dziennika na końcu; historia jest w gicie. Zapisuj też **powód** i to, co **odrzucono**, żeby nie dochodzić do tego samego od nowa. Jedna rzecz w jednym miejscu, w innych plikach tylko odnośnik. Liczby sprawdzaj w kodzie.

## Podstawy gry
- Osobna gra: nie zmienia plików Fasolki i nic nie zapisuje do jej danych. Może tylko odczytać skórkę i czapkę myszki. Kształtu myszki nie zmieniamy, bo skórki mają być wspólne.
- Świat → krainy → 5 map. Każda kraina zmienia sposób grania, ale bez nadmiaru zasad.
- 20 fal do wygranej, potem wyzwanie do setnej, potem gra bez końca.
- Obecne wieże zostają we wszystkich krainach; do osobnych zestawów wieży na krainę wracamy po skończeniu Krainy Wiatru.
- Motywy: pastelowe, bajkowe, podniebne; bez słodyczy i bez ciemnych, ponurych teł.
- Grafikę rysujemy w kodzie według referencji użytkowniczki (`docs/ref_podniebne/`: `plansza_poziomu.webp`, `mapa_wzor.webp`, `mechaniki_przyklady.txt` – inspiracja, nie lista do wykonania).
- Wzory: Bloons TD 6, Kingdom Rush.

## Zasady pracy
- Krok po kroku, każdy większy krok do oceny; nie dokładać niezamówionych rzeczy.
- Do main scalać tylko, gdy użytkowniczka powie, że można: main widzą testerzy.
- Po zmianie w `td/` podbić wersję w trzech miejscach (zob. `CLAUDE.md`).

## Do decyzji i na później
- Mapa 4 „Podniebna przystań”: po poprawkach od testerów.
- Pomysły na później: osobne wieże krain, wędrowny kupiec, wyzwania na mapach (np. bez jednej wieży), sąsiedztwo wież poza kartami.
- **Pytać testerów (0.9.99):** czy uczenie się stworów zmusza do przebudowy i czy to ciekawe, czy tylko denerwuje; czy rozumieją tabliczkę „Znają”.
- **Pytać testerów (0.9.97):** czy łapanie wiatru na Wietrznej łące jest fajne, czy zdążają i rozumieją strzałki; czy zostawić kilka Dalekich latarni; od której fali wyzwanie się nudzi (`docs/td/balans.md`).
- **Pytać testerów (0.9.92):** czy zjawiska map się podobają i czy Wietrzna łąka nie jest za trudna, czy wygodnie celuje się obłokiem palcem, czy ładuje się w dobrym tempie, czy muzyka trzeszczy i na jakim telefonie, czy gra jest płynna podczas zjawisk, na której mapie i fali przegrywają.
