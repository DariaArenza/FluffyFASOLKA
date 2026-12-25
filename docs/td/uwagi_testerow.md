# Little Bean Defense – uwagi testerów i plan poprawek

Tu wpisujemy uwagi testerów **na bieżąco** (prośba użytkowniczki, 25.12.2026), także z myślą o przyszłych mapach. Gdy uwaga jest załatwiona, ustalenie trafia do właściwej kartoteki, a tutaj zostaje tylko stan. **Przed nową mapą przeczytaj część „Na przyszłe mapy”.**

## Na przyszłe mapy
- **Kręgi rozstawiaj z myślą o łączeniu wież.** Tester: na pętli nie da się połączyć wież, a gdy stawia się co drugą, nie ma już czego łączyć. Każdy krąg ma mieć co najmniej 3 inne w zasięgu łączenia (`TD_MERGE_D`), także po drugiej stronie pętli.
- Gracz ma widzieć skutek tego, co robi: każda premia i każde obrażenia muszą mieć swoje miejsce na ekranie.
- Każda mapa ma wymagać różnych wież (żywioły); jedna wieża nie może wystarczyć na wszystko.

## Uwagi
| Data | Uwaga | Stan |
|---|---|---|
| 25.12.2026 | Gra „za prosta”, brak głębi, wieże biją tym samym | zrobione, lbd-0.9.104 w main: żywioły fal i wież |
| 25.12.2026 | Brakuje wieżyczek | zrobione, lbd-0.9.107: 25 wież, po cztery na każdy żywioł i Altana; od lbd-0.9.109 19 połączonych |
| 25.12.2026 | O wiele większy zasięg łączenia wież, bo na pętli i przy stawianiu co drugą nie da się łączyć | zrobione, lbd-0.9.103 w main |
| 25.12.2026 | Premie za sąsiada (obrażenia, szybkość): nie widać, co wieża dostaje i ile | zrobione, lbd-0.9.103 w main; przy okazji naprawiona karta „Dobre sąsiadki”, która na trzech mapach nie działała |
| 25.12.2026 | Po fali ma być widać, ile obrażeń zadała każda wieża | zrobione, lbd-0.9.103 w main |
| 25.12.2026 | Wiatr zagłuszał wieże; karta wieży zasłaniała mapę | zrobione, lbd-0.9.102 w main |

## Plan (25.12.2026)
1. **Zrobione: zasięg łączenia 195 → 350.** Odległości kręgów zmierzone na czterech mapach: przy 195 krąg ma średnio 3–4 sąsiadów, przy 350 7–8, a najsłabiej położony co najmniej 3. Samych kręgów nie ruszamy: przestawienie psuje balans i wygląd map. Balans się nie zmienił (`balans.md`).
2. **Zrobione: premie i obrażenia na widoku:** karta wieży – lista działających premii ze źródłem i liczbą (altana, karty, latarnia), obrażenia po premiach; znaczek premii przy wieży; po fali obrażenia każdej wieży i udział w całości, na karcie obrażenia z ostatniej fali i z całej gry.
3. **Zrobione: żywioły i Kaflowy piecyk** (lbd-0.9.104 w main).
4. **Zrobione: pozostałe wieże ognia**, menu budowy z pierścieniami, żywioł powietrza, wspólna gałąź Ulepszeń (lbd-0.9.105).
5. **Zrobione: po cztery wieże wody i ziemi**, druga słabość stworów ognia i powietrza, trzeci pierścień menu (lbd-0.9.106).
6. **Zrobione: lód, powietrze i grom do czterech wież**, łączenie wody i ziemi, druga strona Ulepszeń, odporność na wodę i ziemię (lbd-0.9.107).
7. **Zrobione: balans nowych wież** (lbd-0.9.108): słabszy Bałwanek, Lodziarnia i Sterowiec, mocniejsza Muszla, Bańki i Dzwonki. Zapytać testerów: czy obrona z nowych wież nie jest za łatwa (u bota początkujący wygrywa nią 73–100%, najłatwiej na Ogrodzie), czy Lodziarnia i Sterowiec są przydatne, czy w menu z 25 wieżami łatwo znaleźć wieżę, czy słychać wieże w tłumie.
8. **Zrobione: sześć połączeń nowych wież lodu, powietrza i gromu** (lbd-0.9.109). Teraz łączy się każda wieża. Zapytać testerów: czy widać, że Karuzela rozpędza się od tłumu, i czy Lawina oraz Latawiec są przydatne.
9. **Do zrobienia przed wejściem testerów:** osłabić obronę mieszaną z nowych i dawnych wież (początkujący 95% na łące i Ogrodzie, cel 70–85%). Monety na start sprawdzone i odrzucone (`balans.md`). Uwagi o sześciu połączeniach zbieramy dopiero z całym pakietem, za jednym razem (użytkowniczka, 25.12.2026).

Testerzy czekają na pełny pakiet nowości i wejdą, gdy użytkowniczka da znać; do main scalamy gotowe, sprawdzone kroki.
