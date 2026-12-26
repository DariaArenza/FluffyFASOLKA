# Little Bean Defense – uwagi testerów i plan poprawek

Tu wpisujemy uwagi testerów **na bieżąco** (prośba użytkowniczki, 25.12.2026), także z myślą o przyszłych mapach. Gdy uwaga jest załatwiona, ustalenie trafia do właściwej kartoteki, a tutaj zostaje tylko stan. **Przed nową mapą przeczytaj część „Na przyszłe mapy”.**

## Na przyszłe mapy
- **Kręgi rozstawiaj z myślą o łączeniu wież.** Tester: na pętli nie da się połączyć wież, a gdy stawia się co drugą, nie ma już czego łączyć. Każdy krąg ma mieć co najmniej 3 inne w zasięgu łączenia (`tdMergeBlisko`; teraz tylko jeden krąg w rogu Wietrznej łąki ma 2), także po drugiej stronie pętli.
- Gracz ma widzieć skutek tego, co robi: każda premia i każde obrażenia muszą mieć swoje miejsce na ekranie.
- Każda mapa ma wymagać różnych wież (żywioły); jedna wieża nie może wystarczyć na wszystko.

## Uwagi
| Data | Uwaga | Stan |
|---|---|---|
| 25.12.2026 | Gra „za prosta”, brak głębi, wieże biją tym samym | zrobione, lbd-0.9.104 w main: żywioły wież i stworów (od lbd-0.9.122 każdy stwór ma stały) |
| 25.12.2026 | Brakuje wieżyczek | zrobione, lbd-0.9.107: 25 wież, po cztery na każdy żywioł i Altana; od lbd-0.9.133 jest ich 28 i 23 połączone |
| 25.12.2026 | O wiele większy zasięg łączenia wież, bo na pętli i przy stawianiu co drugą nie da się łączyć | zrobione, lbd-0.9.103 w main |
| 25.12.2026 | Premie za sąsiada (obrażenia, szybkość): nie widać, co wieża dostaje i ile | zrobione, lbd-0.9.103 w main; przy okazji naprawiona karta „Dobre sąsiadki”, która na trzech mapach nie działała |
| 25.12.2026 | Po fali ma być widać, ile obrażeń zadała każda wieża | zrobione, lbd-0.9.103 w main |
| 25.12.2026 | Wiatr zagłuszał wieże; karta wieży zasłaniała mapę | zrobione, lbd-0.9.102 w main |
| 25.12.2026 | Wybranej karty nie widać na mapie (np. lepka droga) | zrobione, lbd-0.9.129: miód na drodze, znaki przy bramie i bazie, „Z kart: …” na karcie wieży |
| 25.12.2026 | Mało wież bijących, dużo wspierających | zrobione w lbd-0.9.131: `wieze.md`, „Role wież”; pomiar w `balans.md` |
| 26.12.2026 | „Pomylone nazwy – szukane było co z czym połączyć i nazwy są niewłaściwe” | potwierdzone, czeka na wybór użytkowniczki. „Wieża wody / ognia / ziemi” znaczy w przepisach dowolną wieżę żywiołu, a „Wieża gromu” tylko tę jedną (Burzowy kryształ, Trąba, Młot, Burzowa chmura), choć dowolna gromu też bywa („Dowolna gromu”). Zimowa altana i Śnieżna lawina podają „Kula / Lodziarnia / Bałwan”, a takich nazw wieże nie mają. Rada przy Królowej: „Dzwonki wietrzne” zamiast „Dzwonki”. Pasek „Nie ma z czym połączyć” nie mówi, co powstanie. Same łączenia działają zgodnie z tabelą |
| 26.12.2026 | „Jest za łatwo” (zrzut: Wietrzna łąka, fala 107, 20 żyć, 35 851 monet, 20/20◆, 22 karty) | odtworzone, czeka na wybór użytkowniczki; pomiar w `balans.md`, „Fale 21–100” |
| 26.12.2026 | „Może przygotować mapy stricte pod same żywioły” | pomysł, decyduje użytkowniczka. Po 20. fali skład żywiołów jest na wszystkich mapach prawie taki sam (ziemia 35–37%, woda 19–21%, powietrze 19%, lód 13–14%, ogień 12–13%) |

## Plan (25.12.2026)
1. **Zrobione: zasięg łączenia 195 → 350, potem zasada „sąsiednie albo przez jedno miejsce”** (`wieze.md`). Odległości kręgów zmierzone na czterech mapach: przy 195 krąg ma średnio 3–4 sąsiadów, przy 350 7–8, a najsłabiej położony co najmniej 3. Samych kręgów nie ruszamy: przestawienie psuje balans i wygląd map. Balans się nie zmienił (`balans.md`).
2. **Zrobione: premie i obrażenia na widoku:** karta wieży – lista działających premii ze źródłem i liczbą (altana, karty, latarnia), obrażenia po premiach; znaczek premii przy wieży; po fali obrażenia każdej wieży i udział w całości, na karcie obrażenia z ostatniej fali i z całej gry.
3. **Zrobione: żywioły i Kaflowy piecyk** (lbd-0.9.104 w main).
4. **Zrobione: pozostałe wieże ognia**, menu budowy z pierścieniami, żywioł powietrza, wspólna gałąź Ulepszeń (lbd-0.9.105).
5. **Zrobione: po cztery wieże wody i ziemi**, druga słabość stworów ognia i powietrza, trzeci pierścień menu (lbd-0.9.106).
6. **Zrobione: lód, powietrze i grom do czterech wież**, łączenie wody i ziemi, druga strona Ulepszeń, odporność na wodę i ziemię (lbd-0.9.107).
7. **Zrobione: balans nowych wież** (lbd-0.9.108): słabszy Bałwanek, Lodziarnia i Sterowiec, mocniejsza Muszla, Bańki i Dzwonki.
8. **Zrobione: sześć połączeń nowych wież lodu, powietrza i gromu** (lbd-0.9.109). Teraz łączy się każda wieża.
9. **Zrobione: słabsza obrona mieszana z nowych i dawnych wież** (lbd-0.9.111): słabszy Gwiezdny balon i Zimowa altana, początkujący wygrywa 80% na łące, 83% w Wełnianej, 78% na Burzowej. Ogród (93%) zostaje bez zmian. Monety na start sprawdzone i odrzucone (`balans.md`).
10. **Zrobione: sprawdzenie gry przed wejściem testerów** (lbd-0.9.111, 25.12.2026), bez błędów. Cztery mapy, wszystkie 44 wieże na każdym poziomie z rysowaniem i kartami, wybrane fale od 2. do 105., losowe dotknięcia, zapis i wczytanie, wyjście w środku fali. Niesprawdzone, bo wymagają prawdziwego telefonu: dźwięk, płynność, wygoda palca.
11. **Zrobione: wędrowny kupiec** po 23. fali i dalej co 5 (lbd-0.9.112, `kupiec.md`), odpowiedź na pustą drugą połowę gry.
12. **Zrobione: przegląd przed testerami** (lbd-0.9.115): zbędna chmurka na Burzowej przełęczy, napis na starcie, myszka zasłonięta wieżą, mniej znaczków w tłumie, wieże po kolei w pierwszej grze, mniej okienek.
13. **Zrobione: stały żywioł każdego stwora**, encyklopedia stworów z domeną i odświeżone opisy wież i rady (lbd-0.9.122–0.9.123).
14. **Teraz: testerzy** (wejdą na znak użytkowniczki), pytania niżej. Co dalej z falami 21–100 (Dalekie latarnie, 50 zamiast 100 fal), zdecydujemy po odpowiedziach.

Testerzy czekają na pełny pakiet nowości i wejdą, gdy użytkowniczka da znać; do main scalamy gotowe, sprawdzone kroki.

## Pytania do testerów (jedyna lista; nowe pytania dopisuj tutaj)
**Najważniejsze**
1. Na jakim telefonie grasz? Czy gra się zacina, a muzyka trzeszczy?
2. Na której mapie i w której fali przegrywasz? Czy było za łatwo, w sam raz czy za trudno?
3. W którym momencie zaczęło Ci się nudzić? Dlaczego?
4. Czy grasz dalej po 20. fali? Do której dochodzisz i czy wolisz wyzwanie na 50 czy na 100 fal?

**Wieże**

5. Których wież używasz najczęściej, a których wcale? Czy Lodziarnia i Sterowiec się przydają?
6. Czy w menu z 28 wieżami łatwo znaleźć tę, której szukasz?
7. Czy łączysz wieże? Które połączenie jest najlepsze, a które słabe (np. Śnieżna lawina, Burzowy latawiec, Gwiezdny balon)?
8. Czy widać, że Grająca karuzela rozpędza się, gdy obok jest dużo stworów?
9. Czy stawiasz kilka Dalekich latarni? Czy gra jest wtedy nadal ciekawa?

**Nowości na mapach**

10. Każdy stwór ma swój żywioł. Czy wiesz, na co jest wrażliwy i jaka wieża jest dobra na nadchodzącą falę? Czy pierwsze fale nie są przez to za trudne?
11. Czy podobają Ci się zjawiska na mapach (podmuch, puch, zmienny wiatr, fala snu)? Czy Wietrzna łąka nie jest przez nie za trudna?
12. Czy „Złap wiatr!” na Wietrznej łące jest fajne? Czy zdążasz i rozumiesz strzałki?
13. Czy wygodnie celuje się obłokiem? Czy ładuje się za wolno, za szybko czy w sam raz?
14. Po 20. fali stwory uczą się Twojej najmocniejszej wieży (ikona wieży z książką pod licznikami, w okienku „Znają”). Czy to ciekawe, czy denerwuje?
15. Czy kupujesz u wędrownego kupca? Co najczęściej, a co jest niepotrzebne? Czy ceny są w porządku?

**Na koniec**

16. Czy w tłumie słychać Twoje wieże?
17. Czy w późnych falach (po 40.) widać, co się dzieje na drodze?
18. Czy w pierwszej grze nowe wieże dochodzą w dobrym tempie?
19. Co było najfajniejsze, a co byś zmienił(a)?
