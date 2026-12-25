# Little Bean Defense – uwagi testerów i plan poprawek

Tu wpisujemy uwagi testerów **na bieżąco** (prośba użytkowniczki, 25.12.2026), także z myślą o przyszłych mapach. Gdy uwaga jest załatwiona, ustalenie trafia do właściwej kartoteki, a tutaj zostaje tylko stan. **Przed nową mapą przeczytaj część „Na przyszłe mapy”.**

## Na przyszłe mapy
- **Kręgi rozstawiaj z myślą o łączeniu wież.** Tester: na pętli nie da się połączyć wież, a gdy stawia się co drugą, nie ma już czego łączyć. Każdy krąg ma mieć co najmniej 3 inne w zasięgu łączenia (`TD_MERGE_D`), także po drugiej stronie pętli.
- Gracz ma widzieć skutek tego, co robi: każda premia i każde obrażenia muszą mieć swoje miejsce na ekranie.
- Każda mapa ma wymagać różnych wież (żywioły); jedna wieża nie może wystarczyć na wszystko.

## Uwagi
| Data | Uwaga | Stan |
|---|---|---|
| 25.12.2026 | Gra „za prosta”, brak głębi, wieże biją tym samym | zrobione, lbd-0.9.104 (gałąź): żywioły fal i wież |
| 25.12.2026 | Brakuje wieżyczek | Piecyk, Smoczy miech i Gejzer w lbd-0.9.104 (gałąź); docelowo po 4 wieże na żywioł |
| 25.12.2026 | O wiele większy zasięg łączenia wież, bo na pętli i przy stawianiu co drugą nie da się łączyć | zrobione, lbd-0.9.103 w main |
| 25.12.2026 | Premie za sąsiada (obrażenia, szybkość): nie widać, co wieża dostaje i ile | zrobione, lbd-0.9.103 w main; przy okazji naprawiona karta „Dobre sąsiadki”, która na trzech mapach nie działała |
| 25.12.2026 | Po fali ma być widać, ile obrażeń zadała każda wieża | zrobione, lbd-0.9.103 w main |
| 25.12.2026 | Wiatr zagłuszał wieże; karta wieży zasłaniała mapę | zrobione, lbd-0.9.102 w main |

## Plan (25.12.2026)
1. **Zrobione: zasięg łączenia 195 → 350.** Odległości kręgów zmierzone na czterech mapach: przy 195 krąg ma średnio 3–4 sąsiadów, przy 350 7–8, a najsłabiej położony co najmniej 3. Samych kręgów nie ruszamy: przestawienie psuje balans i wygląd map. Balans się nie zmienił (`balans.md`).
2. **Zrobione: premie i obrażenia na widoku:** karta wieży – lista działających premii ze źródłem i liczbą (altana, karty, latarnia), obrażenia po premiach; znaczek premii przy wieży; po fali obrażenia każdej wieży i udział w całości, na karcie obrażenia z ostatniej fali i z całej gry.
3. **Zrobione: żywioły i Kaflowy piecyk** (lbd-0.9.104 na gałęzi, jeszcze nie w main).
4. Pozostałe wieże ognia: Słoneczna soczewka, Lampiony, Smocze jajo (rysunki przyjęte) i menu budowy z pierścieniami w kolorach żywiołów.
5. Po cztery wieże na każdy następny żywioł, także Deszczowa i Różana. Najpierw lista z rolami i szkice do akceptacji. Szczegóły: `wieze.md`.

Kroki 1–2 to jedna wersja dla testerów, krok 3 osobna, każda następna wieża osobna.
