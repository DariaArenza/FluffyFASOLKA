# Little Bean Defense – wieże, ulepszenia, karty i obłok

Stan na lbd-0.9.146. **Opis stanu, nie historia:** zmianę wpisz w miejsce starego zapisu. Liczby każdej wieży są w `td/js/24c_niebo_wieze.js`, `24k_niebo_ogien.js`, `24l_niebo_woda.js`, `24m_niebo_ziemia.js`, `24n_niebo_lod.js`, `24o_niebo_powietrze.js`, `24p_niebo_grom.js`, `24pb_niebo_bijace.js`, `24e_niebo_laczenie.js`, `24q_niebo_laczenie2.js`, `24r_niebo_laczenie3.js` i `24s_niebo_laczenie4.js`; tutaj zasady, wygląd i decyzje.

## Wieże do budowania (pozostałe wieże: niżej, każdy żywioł osobno)
| Wieża | Rola | Wygląd (zaakceptowany) | Poziom 4: jedna z dwóch dróg |
|---|---|---|---|
| Kryształowa `kry` (50) | szybkie strzały w jeden cel najbliżej bazy; bossy ×1,4 (`TD_KRY_BOSS`) | skała **terakota**, z której wyrastają kryształy, nad nią unosi się błękitny kryształ | Przebicie pancerza / Podwójny strzał |
| Gromu `grom` (85) | piorun skacze na 3 stwory, każdy następny 70% (`TD_GROM_JUMP`) | budka burzowa **malina** z zegarem pogody, złoty piorunochron, ciemna burzowa chmurka, żółty zygzak | Długi piorun (4 cele) / Ciężki piorun (2 cele, mocniej) |
| Wiatraczek `wia` (65) | spowalnia wszystkie w zasięgu, trzyma jeszcze 1,5 s; lekko rani (3 / 5 / 8 na sekundę) | filar **turkus**, papierowy wiatraczek żółto-różowy w białe kropki | Osłabienie (+15% obrażeń) / Wichura (najmocniejsze spowolnienie) |
| Altana `alt` (80) | wieże w zasięgu strzelają 20–30% szybciej, bez sumowania; wzmacnia też Wiatraczek (najniżej do 30% szybkości, `TD_WIA_MIN`) | kolumny **morela**, białe opaski, błękitna kopuła, złoty dzwonek | Siła (+25% obrażeń) / Daleki wzrok (cała mapa, zasięg wież +15%) |
| Podmuch `pod` (75) | mocno rani całą grupę wokół celu, a cel cofa o 60–90 (łącznie najwyżej 160, `TD_KB_MAX`); ciężkie tylko spowalnia | miech **szmaragd** między deskami, brzoskwiniowy bęben, złota tuba | Szeroki / Wielki podmuch (cofa też ciężkie, o połowę mniej) |

**Zasady rysunku wież**
- Światło z lewej, trzy ścianki. Wyższy poziom = wyższa wieża, więcej złota i towarzyszy przy podstawie.
- **Każda wieża ma własną podstawę** (wybór użytkowniczki 26.12.2026). Kryształowa, Gromu, Podmuch, Moździerz, Deszczowa i Różana stały na jednakowym słupku na płycie i wyglądały jak pionki z szachów (`TW_BAZA`, 28zm). Słupek mają jeszcze Wiatraczek i część wież połączonych.
- **Poziom widać po złotych liściach laurowych** (28zl; użytkowniczka 26.12.2026: sam kolor diamentu nic nie mówił, „im wyższy poziom tym więcej liści”): tyle par liści po stronie, jaki poziom (1–4), od 4. mała korona, na 5–7 jedna, dwie, trzy gwiazdki. Dawna duża korona zasłaniała dół wieży, a kropek na 1. poziomie nie było wcale. Odrzucone: liście brązowe i srebrne, zielone (giną na trawie), jeden sznur liści bez odstępów.
- **Wieniec leży pod wieżą, wszystkie części wieży są nad liśćmi** (użytkowniczka 26.12.2026: „wszystko powinno być nad tym wieńcem laurowym”); nad wieżą rysuje się tylko korona ze znakiem drogi i gwiazdki, żeby były czytelne.
- **Części wieży mają się trzymać razem w każdym kierunku i także tuż po strzale**, inaczej wieża wygląda na nieprzemyślaną. Śnieżna lawina ma róg osadzony w śnieżnym szczycie, a śnieżkę w wylocie (odrzucone: tuba obok góry, bo wisiała w powietrzu). Armata pochyla lufę w dół najwyżej skosem (odrzucone: lufa prosto w dół i skrócona, bo chowała się za kołem). Smoczy miech ma złoty uchwyt na filarze, rurka Lodziarni tkwi w gałce, poświata Meteorytu gaśnie, gdy meteoryt odleci, a chmurka burzowa rozjaśnia się własnymi barwami (żółte koło na fiolecie było szare).
- **Znak drogi na koronie** (`ZNAKI`, `wayI`), ten sam w menu ulepszania i w Danych: dwie albo trzy kropki = tyle strzałów lub celów, błysk = mocniej, kółka = dalej albo szerzej, strzałki w lewo = cofa, w górę = częściej, zegar = dłużej, pauza = zatrzymuje lub spowalnia, strzałka w dół = osłabia, klejnot = wieża połączona. Jedna strzałka w górę odpadła, bo wyglądała jak „można ulepszyć”.
- **Miękki cień pod wieżą mnoży kolor podłoża** (`pozCien`; wybór użytkowniczki): na trawie ciemna zieleń. Odrzucone: czarny (za ostry), fioletowy (szarzał na trawie), ciemny krąg bez cienia.
- **Poświata od 4. poziomu rośnie** (`pozPoswiata`; użytkowniczka: „żeby była zauważalna na niektórych etapach”): 4 – ciepły blask, 5 – większy, 6 i 7 – także miękkie, wolno obracające się promienie, a na 7. drobne złote pyłki jak kurz w świetle (`pozPylki`). Zawsze złota: fioletowe promienie drugiej drogi wyglądały na trawie jak szare smugi. Złotej obręczy wokół wieży nie ma, bo zza szerokich wież wystawały „haczyki”; drobiazgi krążą bez niej.
- Każda wieża ma jeden mocny kolor, inny niż pozostałe. **Bez fioletu** (zlewa się ze skałą i kręgami; dlatego odpadł szafir) i **bez biało-fioletowych, „szablonowych”** barw. Nie mogą znikać na tle: wieże na mapach 3/4 są większe o 25% (`TD_TOP_K`, tylko rysunek).
- Wolne palety w kodzie na nowe wieże: szafir, malina (`SKY_TWP`), mięta i miód (`SKY_WIA_P`), mięta, miód, koral, szmaragd, kobalt (`SKY_ALT_P`), mięta, kobalt, fuksja (`SKY_POD_P`).
- Nową wieżę pokazujemy do oceny w 3–4 wariantach koloru.

## Role wież: bije / spowalnia / wspiera (26.12.2026)
Prośba użytkowniczki: „za mało wież bijących, za dużo wspierających, mało która robi porządne obrażenia”. Bijących było dość (16 z 25), ale biły słabiej niż spowalniające: Lodziarnia zabierała tłumowi prawie trzy razy więcej niż Piecyk.
- **Bije (20):** Kryształowa, Gromu, Piecyk, Soczewka, Lampiony, Smocze jajo, Muszla, Akwarium, Różana, Moździerz, Muchomor, Sterowiec, Dzwonki, Bałwanek, Słoik, Cewki, Studnia, Kogucik, Olbrzym i **Podmuch** (przedtem wspierał). **Spowalnia (6):** Wiatraczek, Śnieżna kula, Lodziarnia, Magnes, Kret, Bańki. **Wspiera (2):** Altana, Deszczowa.
- Wzmocnione za zgodą użytkowniczki (lbd-0.9.131): Podmuch ×2 i rani wszystkich w kręgu 42 od celu (cofa dalej tylko cel), Piecyk i jego ogień +50%, Bałwanek +40%, Gromu +30%, Lampiony i ich ogień +30%, Różana +25%, Soczewka ma cztery promienie od 1. poziomu, „bo to słońce” (użytkowniczka; główny bez zmian i trzy boczne po 20%, Pryzmat: po 40%; odrzucone: główny +20% i boczne po 30%, bo wtedy same soczewki wygrywały 80–100% gier), Kryształowa +15%, Słoik ładuje się o ok. 20% szybciej, Wiatraczek rani od 1. poziomu (3 / 5 / 8 na sekundę). Stwory dostały za to 12% zdrowia. Pomiary: `balans.md`.
- **Wież nie usuwamy ani nie osłabiamy, raczej dodajemy** (użytkowniczka, 26.12.2026). Wyjątek: Studnia (lbd-0.9.135), bo użytkowniczka sama wskazała jej 62 obrażenia przy ok. 15 u innych i poprosiła o poprawę balansu. Bije teraz częściej i słabiej (28 co 1,2 s zamiast 62 co 2,2 s), razem o ok. 17% mniej na sekundę. **Nowa wieża nie może mieć na 1. poziomie obrażeń dużo większych od innych**, chyba że to jej sens (Słoik, Olbrzym). Wzmocnione wtedy: Kogucik, Akwarium i Smocze jajo. Menu budowy i Poradnik (3 rzędy po 9) są pełne: następna wieża wymaga nowego układu.
- **Trzy nowe wieże tylko do bicia (24pb, w grze od lbd-0.9.133)**, wybór i zgoda użytkowniczki 26.12.2026. Bez spowalniania i wspierania, każda bije inaczej. Odrzucone: Ośmiornica, Kaczuszka w wannie, Bumerang, Papierowe samoloty, Kaktus, Słonecznik.

| Wieża | Co robi | Wygląd | Poziom 4 | Moce 2 / 3 / 5 / 6 / 7 |
|---|---|---|---|---|
| Studnia `stu` (woda, 90) | chlusta w stwora najbliżej bazy, a reszta wody leci na następnego (do 8) | kamienna studnia, terakotowy daszek, przechylone wiadro | Dwa wiadra / Wielkie wiadro | Rozchlapanie / Do dna / Dobicie / Łamacz osłon / obie drogi |
| Kogucik na dachu `kog` (powietrze, 95) | strzała przez pancerz, pancernego rani ×2 i celuje w niego najpierw; najlepszy na bossy | biała wieżyczka, morski daszek, miedziany kogucik ze strzałą obraca się do celu | Dwie strzały / Diamentowy grot (pancernego ×3) | Zdarcie osłon / Na wylot / Dobicie / Pogromca bossów / obie drogi |
| Kamienny olbrzym `olb` (ziemia, 100) | zrzuca głaz na najsilniejszego blisko, obok połowa; najkrótszy zasięg | szary granit: osobne głazy z ostrymi ściankami, pęknięcia, mech i kwiatek na głowie, bursztynowe oczy w wykutej szczelinie; oburącz trzyma piaskowy głaz z mchem, a po rzucie ma puste ręce (28zk). Bez ciemnego obrysu. Stoi prosto na kręgu, bez trawy i bez obręczy na 4. poziomie (użytkowniczka: „bez okręgu na dole”). Złoto (bransolety, opaska z klejnotem) ma ścianki jak kamień; odrzucone płaskie paski („niedopracowane”). Odrzucone: brązowe drobne bryłki („golem jest brzydki”) i gładkie, okrągłe ciało („nie wygląda jak kamień”), podniesiona pięść („ręka w górze dziwnie wygląda, niech trzyma kamień”) i ciemny obrys głazów, użytkowniczka, 26.12.2026 | Dwa głazy / Głaz jak góra | Mocny cios / Trzęsienie / Wybuch / Łamacz osłon / obie drogi |

- **Cztery łączenia pod obrażenia (24s)**, użytkowniczka, 26.12.2026: „Więcej można dodać łączenia wież typowo pod DMG”, „narysuj wszystkie cztery łączenia”. Dowolna wieża żywiołu z dowolną: ogień + ziemia = **Wulkan** `wul` (lawa w największą grupę), ogień + grom = **Fajerwerki** `faj` (rakieta w najsilniejszego, iskry 40% obok), woda + powietrze = **Wodna armata** `arm` (linia przez pół mapy, przez pancerz), ziemia + grom = **Meteoryt** `met` (rzadko, cała mapa). Nowe trzy wieże pasują też do dawnych łączeń swojego żywiołu.
- Szkice przyjęte: `docs/narzedzia/lbd_szkice_bijace.js`, `lbd_szkice_bijace2.js`. Liczby w grze są inne niż na szkicach: łączenia o ok. 15% słabiej (żeby początkującym nie było za łatwo). Pomiary: `balans.md`.
- Znaczek roli (`ROLE`, `rolaW` 24j; `rolaIko`, `rolaPlak` 28za): w menu budowy kółko po prawej stronie wieży, na karcie i w Poradniku plakietka z podpisem, a wyjaśnienie w „Jak grać” → „Cel gry”. Pomarańczowy miecz, niebieski ślimak, zielone serce. Odrzucone: ukośny miecz na czerwonym tle, bo wyglądał jak znak zakazu.

## Poziomy
- 1–3 za monety; 4. (mistrz) za monety i 3◆ (`TD_MASTER_EN`), z wyborem drogi.
- 5–7 dopiero po 20. fali, tylko dla mistrzów i wież połączonych: 400 monet + 1◆, 800 + 2◆, 1500 + 3◆; połączone ×1,5 (`TD_RK_COST`, `TD_RK_MIX`). Obrażenia ×1,7 / 2,7 / 4,2.
- **Każdy poziom zmienia zachowanie wieży, nie tylko liczby** (uwaga testerów; wzór: Bloons TD 6, Kingdom Rush). Dane: `TD_MOCE` (24g).

| Wieża | 2 | 3 | 5 | 6 | 7 |
|---|---|---|---|---|---|
| Kryształowa | Mocny strzał (co 4. ×2,5) | Rykoszet (50%) | Dobicie (<10% zdrowia) | Łamacz osłon | obie drogi naraz |
| Gromu | Naelektryzowanie (+10% od wszystkich) | Porażenie (co 4. na 0,5 s) | Wybuch (50%) | Łamacz osłon | obie drogi naraz |
| Wiatraczek | Pod wiatr (nic nie przyspiesza) | Ostre płatki (8/s) | Silny ciąg (także Kometka) | Zamieć (co 6 s na 0,6 s) | obie drogi naraz |
| Altana | Skarbonka (8 monet) | Osłona (grzmot i włóczka o połowę krócej) | Skarbiec (40 monet) | Pełna osłona | obie drogi naraz |
| Podmuch | Zdarcie osłon | Przelot (rani mijanych) | Dobicie | Zadyszka (−40% na 1,5 s) | obie drogi naraz |

## Łączenie wież (24e)
- **Zasięg – zasada użytkowniczki (26.12.2026): łączą się wieże sąsiednie albo takie, które mają na linii między sobą jedno miejsce na wieżę** (`tdMergeBlisko`: do 240 zawsze, dalej, do 300, tylko z tym jednym miejscem; przykład wskazany przez nią na Wełnianej Dolinie ma 117, 137 i przez jedno miejsce 227). Odrzucone: sama odległość – 195 za mało (tester, 25.12.2026), 350–420 za dużo, bo wieże łączyły się przez pół mapy. Po „Połącz” widok sam przesuwa się tak, żeby drugą wieżę było widać (`tdMergeWidok`), bo na telefonie bywała poza ekranem.
- Dwie wieże na tym samym poziomie za 4◆ → jedna nowa na tym poziomie, drugi krąg wolny.
- Gromu + Kryształowa = Burzowy kryształ; Gromu + Wiatraczek = Trąba powietrzna; Kryształowa + Wiatraczek = Lodowy wiatrak; Podmuch + Wiatraczek = Cyklon; Altana + Kryształowa = Świetlna altana; Gromu + Podmuch = Gromowy młot; każda wieża ognia + Wiatraczek = Smoczy miech (podpala całą grupę); każda wieża ognia + Kryształowa = Gejzer (para rani w kręgu, przez pancerz, i spowalnia). Dalsze pary są poniżej, innych nie ma.
- **Woda i ziemia (24q, zgoda użytkowniczki 25.12.2026):** każda wieża wody albo ziemi, tak jak ognia. Woda + Gromu = **Burzowa chmura** (trzy pioruny, deszcz moczy i rani resztę); woda + Kryształowa = **Lodowa fontanna** (tryska i moczy, a mokrych już zatrzymuje); ziemia + Podmuch = **Piaskowa burza** (wir stoi na drodze, rani i spowalnia); ziemia + Altana = **Zaczarowany ogród** (przyspiesza wieże obok, a pnącza łapią stwory).
- **Nowe wieże lodu, powietrza i gromu (24r, zgoda użytkowniczki na wszystkie sześć, 25.12.2026).** Rysunki w grze są ze szkiców: `docs/narzedzia/lbd_szkice_laczenia3.js`.

| Składniki | Wynik | Co robi | 4. poziom |
|---|---|---|---|
| Śnieżna kula / Lodziarnia / Bałwanek + Podmuch | Śnieżna lawina `law` | śnieżka toczy się drogą naprzeciw stworom, po każdym trafionym rośnie i bije mocniej (do 8 razy) | toczy się dalej, szybciej rośnie |
| Śnieżna kula / Lodziarnia / Bałwanek + Altana | Zimowa altana `zim` | wieże obok strzelają szybciej, a ich trafienia bolą o 5–10% bardziej i spowalniają; lekko rani cały krąg | dużo mocniejszy szron |
| Sterowiec / Dzwonki / Kogucik + Kryształowa | Gwiezdny balon `bal` | leci za najsilniejszym stworem po całej mapie i strzela kryształem; bossy ×1,4 | przebija pancerz |
| Sterowiec / Dzwonki / Kogucik + Altana | Grająca karuzela `krz` | przyspiesza wieże obok, za każdego stwora w kręgu mocniej (do 10, boss za trzy, razem do 50%); muzyka lekko rani cały krąg | tłum rozpędza ją mocniej |
| Magnes / Słoik / Cewki + Kryształowa | Kula plazmowa `plz` | trzyma 2–4 stwory na nitkach prądu; przez 4 s siła rośnie do ×2,5–3; omija pancerz | jedna nitka więcej |
| Magnes / Słoik / Cewki + Podmuch | Burzowy latawiec `ltw` | ściąga stwory do tyłu w jedną gromadę i uderza w nią piorunem; ciężkie o połowę słabiej, bossa spowalnia | większa gromada, dalej |

| Wieża | 2 | 3 | 5 | 6 | 7 |
|---|---|---|---|---|---|
| Śnieżna lawina | Zimny śnieg (spowalnia) | Zaspa (na końcu rozpada się, rani i zatrzymuje obok) | Dobicie | Łamacz osłon | Odpryski śniegu (wybuch) |
| Zimowa altana | Zaspy wokół (osłona o połowę) | Kruchy szron (+10% od wszystkich) | Mroźny dotyk (co 12. trafienie wież obok zatrzymuje) | Pełna osłona | Wielki mróz (co 6.) |
| Gwiezdny balon | Mocny strzał | Gwiezdny pył (+12% od wszystkich) | Pogromca bossów (+35%) | Łamacz osłon | Mocny strzał co 3. |
| Grająca karuzela | Bilety (12 monet) | Zawroty głowy (−12% szybkości) | Bis (pęd trwa 3 s dłużej) | Złote bilety (45 monet) | Wielki finał (do 15 stworów) |
| Kula plazmowa | Naelektryzowanie | Lepkie nitki (spowalnia) | Wybuch | Łamacz osłon | Mocna nić (przeskakuje bez utraty siły) |
| Burzowy latawiec | Zdarcie osłon | Naelektryzowanie | Wybuch | Łamacz osłon | Mocny strzał co 3. |

- **Lekkie obrażenia Zimowej altany i Karuzeli** nie były w szkicach. Same przyspieszające przegrywały z dwiema wieżami przed połączeniem (Karuzela 25% wygranych zamiast 67%), a połączenie ma się opłacać.
- Zimowa altana i Karuzela nie sumują się z inną altaną, także przy „Razem raźniej” (pole `sama`). Altana z „Dalekim wzrokiem” dalej łączy się tylko z Kryształową.
- **Osłabione w lbd-0.9.111** (zgoda użytkowniczki 25.12.2026): Gwiezdny balon −25% obrażeń (34/51/73/104), Zimowa altana: przyspieszenie 15–23% zamiast 20–30%, szron 5–10% zamiast 10–20%. Powód i odrzucone warianty: `balans.md`, „Osłabienie Balonu i Zimowej altany”.
- Na mapie balon lata, a na kręgu zostaje przystań z gwiazdą (jak maszt Sterowca). Karuzela kręci się i świeci tym mocniej, im większy tłum.

Na karcie wieży, pod „i”, liliowy pasek mówi, czemu nie da się połączyć (nic pasującego blisko, różne poziomy, brak ◆ albo wieża już połączona), i pokazuje **co z czym daje co**: jeden wiersz na wynik, np. „Podmuch → Burzowy latawiec”, z obrazkami składnika i wyniku. Gdy nie mieści się pod opisem, jest na drugiej stronie karty (`tdMergeCzemu` 24e, `tdLaczPasek` 26d). Odrzucone: same pasujące wieże bez wyniku (tester szukał, co powstanie).
- **Nazwy składników (zgoda użytkowniczki 26.12.2026, jedno źródło: `lacNazwa`, 24e):** pasuje każda wieża żywiołu → „dowolna wieża ognia / wody / ziemi / powietrza / gromu”; pasuje kilka → wszystkie po nazwie („Śnieżna kula, Lodziarnia albo Bałwanek”); jedna → jej pełna nazwa. „Wieża gromu” wielką literą to zawsze ta jedna wieża, także w radach i Ulepszeniach. W Poradniku przepis stoi w osobnym wierszu „Powstaje z: …”.
- **Daleka latarnia:** altana z „Dalekim wzrokiem” + Kryształowa, obie na 4. poziomie. Sięga całej mapy (95 obrażeń co 1,2 s w najsilniejszego), wszystkie wieże oprócz innych latarni strzelają 30% szybciej i 15% dalej. **Latarnie nie rozpędzają się nawzajem** i nie dodają się do altan przy „Razem raźniej” (lbd-0.9.98), bo kilka latarni niszczyło wszystko przy bramie. Liczby latarni nie ograniczamy (użytkowniczka: „ograniczanie nie jest dobrym wyjściem”). Altana z „Dalekim wzrokiem” łączy się **tylko** z Kryształową; kolejnych takich wież nie dodajemy, byłyby za silne (decyzja użytkowniczki).
- Każda połączona wieża ma opis i liczby w Poradniku i na karcie „Połącz” (uwaga: „brakuje mi opisu, co robią, ile mają DMG”).

## Zasięgi
- Strzelające wieże mają na 1. poziomie 108–115, altana 165 / 175 / 185 / 197, Świetlna altana 155–186.
- Wieża na 1. poziomie ma łapać co najmniej ok. 230 px drogi, a altana sięgać do 2–4 innych kręgów. To zależy głównie od kręgów, zob. `docs/zasady_grafiki_map.md`, punkt 4a.
- Rysowane koło musi się zgadzać z działaniem (`tdRngY`). Przy altanie świecą się kręgi wież, którym pomoże.

## Energia ◆
2◆ na start, +1 za falę, limit 20. Kupuje się ją za monety: 150, każda następna o 50 droższa (`TD_SWAP`, `TD_SWAP_UP`). Po 20. fali 2◆ za falę, co piątą 4◆. Służy do 4. poziomu, łączenia, poziomów 5–7 i losowania innych kart. Testerzy nie wiedzieli, że ◆ kupuje się za monety, stąd jednorazowy dymek. Odrzucone: dodatkowe obłoki za ◆, usunięcie energii. Sprzedaż w tej samej przerwie oddaje też ◆.

## Obłok myszki (34d)
- Ładuje się za pokonane stwory: 12 + numer fali (po 20. fali 20), boss liczy się za pięć; ładunek przechodzi na następną falę i zapisuje się.
- Gracz wskazuje kręgiem, gdzie spadnie; gra zwalnia wtedy do ×0,25. Zasięg 78, stwory stoją 3 s, bossowie 2 s, zabiera 6% zdrowia, bossom 1,5%. Zatrzymuje też Kometkę.
- Powód: w czasie fali gracz tylko patrzył. Celowanie palcem na prawdziwym telefonie **niesprawdzone**, pytać testerów.

## Premie i obrażenia na widoku (37, 25.12.2026)
Powód: tester nie widział, co wieża dostaje od sąsiadek i kart ani ile bije.
- Karta wieży: liczby po premiach („8→14,6”) a pod „i” lista: źródło i premia („Altana: przerwa −20%”). Układ karty: `interfejs.md`.
- Plakietki „Szybciej” (niebieska) i „Mocniej” (różowa) są na karcie wieży obok roli (`prZnaki`). Odrzucone: znaczki przy wieży na mapie, bo przeszkadzały i ją zasłaniały (użytkowniczka, 26.12.2026: „w karcie wystarczy”).
- Po fali przez 8 s liczba pod każdą wieżą; w przerwie przycisk „Obrażenia” (w rzędzie pod licznikami, po 20. fali sama ikona) z okienkiem: fala albo cała gra.
- Altana nie bije, a Wiatraczek rani lekko, więc mają zieloną „pomoc” (`prPom`): Altana – dodatkowe obrażenia innych wież, Wiatraczek – obrażenia innych wież zadane stworom, które spowalnia.
- Nowa premia musi zgłosić się przez `prDodaj`.

## Karty nagród (34b)
Co 3. falę jedna z trzech, po 20. co 5 fal; działają do końca gry; inne trzy kosztują 1◆. 28 kart: atak, monety, obrona, ryzyko, od razu. Losowanie zapisuje się z grą, więc wczytanie nie zmienia kart. „Pobliski krąg” dla „Dobrych sąsiadek” i „Samotniczek” to 145 (`KART_SASIAD`; przy 85 na trzech mapach żaden krąg nie miał sąsiada i karta nic nie dawała). Lista i opisy: `TD_KART`.

**Wybrana karta ma być widoczna** (użytkowniczka, 25.12.2026: „nie widzę wizualnie tej karty na mapie”), nieinwazyjnie, ale żeby się odznaczała. Kod: `34e_karty_mapa.js`.
- Lepka droga: przezroczysty miód na ostatniej ćwiartce drogi, krycie 30% (prośba: „30%, albo 20%”). Przy 20% znika na Ogrodzie, 50–60% było za mocne.
- Karty działające przy wejściu: chmurka nad bramą, która blednie, gdy karta swoje zrobiła. Karty bazy: mały przedmiot pod bazą (drogowskaz, kubek, pęknięta tarcza), zużyty blednie. Złoty stwór ma złotą poświatę, „Gwiazda drużyny” gwiazdę przy wieży, „Miękki obłok” serduszko na przycisku.
- Karty wzmacniające wieże: jeden akapit „Z kart: …” na karcie wieży, najwyżej pięć wierszy (osobny wiersz na kartę nie mieścił się na telefonie).
- Nowa karta musi dostać znak na mapie albo wpis w `kartWiezyTxt` / `prDodaj`.

## Drzewko Ulepszeń za gwiazdki (33d)
- **Dwie strony** (zgoda użytkowniczki 25.12.2026), bo 6–7 kolumn to pełna szerokość okienka: „Wieże i myszka” (Kryształowa, Gromu, Wiatraczek, Altana, Podmuch, myszka) i „Żywioły” (ogień, woda, ziemia, lód, powietrze, grom). Gałąź żywiołu działa na wszystkie jego wieże, także na dawną (np. lód także na Kryształową) i na połączone z tego żywiołu.
- 48 ulepszeń w 12 gałęziach, kupowane po kolei za 1, 1, 2, 3 gwiazdki. Całość 84. Na czterech mapach można zdobyć 48: 24 na zwykłym i 24 na trudnym poziomie (`balans.md`), więc gracz wybiera; kolejne mapy dołożą gwiazdek.
- Prawie każde **zmienia działanie**; sześć dawnych kart z samymi liczbami odrzucone („mało ulepszeń i są niskiej jakości”). Ostatnie w każdej gałęzi żywiołu działa na całą mapę (np. Wielka fala, Trzęsienie, Śnieżyca), ale tylko gdy stoi wieża tego żywiołu.
- Kupować można też w trakcie mapy, oddawać tylko na ekranie krainy. Dawne ulepszenia Piecyka przechodzą same na wieże ognia.

## Żywioły (24j, rysunki 28za)
Powód: testerzy – gra „za prosta”, wieże biją tym samym. Pięć żywiołów stworów; powietrze dodane 25.12.2026 („zapomnieliśmy o tym żywiole”), słabość i odporność powietrza to propozycja, można zmienić. Żywioł stworów: niżej.

| Stwór | Słaby na (×1,5) | Odporny na (×0,5) |
|---|---|---|
| ogień | wieże lodu i wody | wieże ognia |
| woda | wieże gromu | wieże ognia i wody |
| ziemia | wieże powietrza | wieże ognia, gromu i ziemi |
| lód | wieże ognia | wieże powietrza |
| powietrze | wieże gromu i ziemi | wieże powietrza |

- Stwór może mieć kilka słabości i odporności (`slab` i `odp` w `ZY` to listy). Odporność wody na wodę i ziemi na ziemię: zgoda użytkowniczki 25.12.2026, bo same wieże wody albo ziemi wygrywały zbyt często. Skutek w `balans.md`.
- Liczby w `ZYS`, żywioł wieży w `ZY_W`. Altana nie ma żywiołu. Połączona wieża ma oba żywioły składników i liczy się lepszy (`zyMoc`). Farba kupca dodaje wieży na 5 fal jeszcze jeden żywioł (`zyWM`, `kupiec.md`).
- **Wiatr kruszy ziemię** (tylko stwory ziemi; warunek jest w jednym miejscu, `zyWiatr`; do lbd-0.9.109 Piaskowa burza kruszyła przez pomyłkę też stwory powietrza)**:** stwór przez 3 s dostaje +30% od wszystkich wież, bo sam mnożnik nic nie dawał (Podmuch i Wiatraczek biły wtedy bardzo słabo). Na lodzie i na stworach powietrza wiatr spowalnia i cofa o połowę słabiej.
- **Każdy stwór ma stały żywioł** (`ZY_S`, 24j; prośby użytkowniczki 25.12.2026: „lepiej żeby każdy stwór był na co innego wrażliwy”, „możemy zrobić encyklopedię stworów”). Działa od 1. fali, także na bossów. Mroczne mają żywioł zwykłej wersji, Nocny Smok nie ma żadnego:
  - ogień: Bliźniaczka iskierka, Kometka, Kot Kłębuś;
  - woda: Parasolnik, Ślimak obłoczny, Duch chmur, Tęczowy żółw, Burzowy wieloryb;
  - ziemia: Chmurak, Zając wietrzny, Meteorowy żuk, Królowa dmuchawców, Siewka;
  - lód: Kryształowy ptak, Księżycowa ćma;
  - powietrze: Latawiec, Porywacz, Balonik.
- Trzy najliczniejsze stwory (Latawiec, Chmurak, Kryształowy ptak) muszą mieć trzy różne żywioły, w których ten sam rodzaj wież nie jest dwa razy dobry. **Odrzucone: Chmurak z wody** (pierwsza propozycja) – grom byłby średnio ×1,3 na prawie każdą falę, a powietrze ×0,7. Przy nowym stworze sprawdź średnie `zySred`.
- **Woda i ziemia są odporne też na ogień** (lbd-0.9.122; woda za to nie jest już odporna na lód): bez tego sam ogień wygrywał 80–100% gier na każdej mapie. Pomiary i odrzucone warianty: `balans.md`.
- Odrzucone: żywioł całej fali (do lbd-0.9.121) – ten sam stwór raz był z lodu, raz z ognia, więc nie dało się go nauczyć.
- Odporność nauczona (36) i żywiołowa się nie mnożą: działa mocniejsza, żeby wieża nie biła prawie zera.
- **Encyklopedia stworów** = „Co i jak?” → Stwory: na dole karty każdego stwora jest jego **domena**, czyli znaczek z nazwą żywiołu w jego kolorze (`zyDomena`, 28za; pomysł użytkowniczki 25.12.2026). Odrzucone: rząd małych znaczków ze strzałkami („nie widać, gdzie co jest i dlaczego są”). Na co stwór jest wrażliwy: po dotknięciu na karcie (`tdFoeWrazl`, 29c; „Ile trafień” liczy żywioł), na stronie „Na co podatne” (`zyTabelaStw`) i słowami w okienku „Nowy stwór!” (`zyWrazlTxt`).
- **Karta wieży w „Co i jak?”** ma pasek „Grom · mocna na stwory: … · słaba na: …” (`tdTowerZyw`, 29c), a karta przy budowie, gdy wieża jest na najbliższą falę zwyczajna, pokazuje „Mocna na stwory …” (`zyPasekTxt`).
- Rady przy stworach i po przegranej nazywają właściwe żywioły (`TD_FOE_RADA`, 29c; `tips`, 26e). Po zmianie tabeli żywiołów sprawdź je oraz `TD_PROSTE` (29e).
- Fala ma różne żywioły, więc liczy się **średnia** (`zySklad` – jaką część zdrowia ma każdy żywioł, `zyOcena`): od ×1,12 zielona strzałka przy budowie, do ×0,92 różowa (`ZYS.warto`).
- Gracz widzi: baner od 4. fali („Fala 8: głównie stwory powietrza i ziemi. Najmocniej biją: …”), znaczki do trzech głównych żywiołów przy liczniku fali, znaczek w zapowiedzi fali (na stworach idących drogą znaczków nie ma: użytkowniczka, 26.12.2026, „wystarczy w rogu”, „za dużo wtedy na torze elementów”), strzałkę przy mocnym i słabym ciosie, zielone i różowe strzałki w menu budowy, pasek na karcie wieży, pierścień w kolorze żywiołu pod wieżą, okienko „Żywioły” (pierwszy raz samo, potem przyciskiem „Żywioły” w zapowiedzi fali albo „Więcej” na banerze). Każdy żywioł ma własny **kształt**, nie tylko kolor.

## Wieże ognia (24j, 24k, rysunki 28zj, 28zb)
„Wykorzystajmy wszystkie, ale niech każda robi coś innego” (użytkowniczka, 25.12.2026). Szkice: `docs/narzedzia/lbd_szkice_ognia.js`.

| Wieża | Rola | Wygląd | Poziom 4: drogi |
|---|---|---|---|
| Kaflowy piecyk `pie` (70) | podpala po kolei stwory, które jeszcze nie płoną; ogień omija pancerz | miętowe kafle w białe kwiatki (turkusowe myliły się z Wiatraczkiem), okrągłe drzwiczki z żarem, zakręcony komin, złote nóżki | Iskry (2 stwory obok) / Wielki żar |
| Słoneczna soczewka `soc` (90) | ciągły promień w najsilniejszego stwora (najpierw boss); im dłużej świeci w tego samego, tym mocniej: do ×3–4 po 3–4 s, potem podpala. Trzy boczne promienie (po 20%) świecą w inne stwory. Pogromczyni bossów | szkic A | Pamięć ciepła (nie stygnie przy zmianie celu) / Pryzmat (boczne promienie po 40%) |
| Lampiony `lam` (80) | gdy nie ma stworów, zbiera zapas (widać go na wieży), potem wypuszcza wszystkie; lecą powoli i wybuchają w grupie | szkic C | Wielki zapas (12) / Ogniste lampiony |
| Smocze jajo `jaj` (85) | grzeje stwory tuż obok; każdy pokonany na mapie ogrzewa najbliższe jajo, po 13–18 wylatuje smoczek i leci od bazy do portalu, podpalając wszystko | szkic D, pasek ciepła pod jajem | Bliźnięta / Wielki smok |

| Wieża | 2 | 3 | 5 | 6 | 7 |
|---|---|---|---|---|---|
| Soczewka | Topienie pancerza | Szlif (na bossach grzeje 2× szybciej) | Olśnienie | Łamacz osłon | obie drogi naraz |
| Lampiony | Pełny blask (+50% z pełnego zapasu) | Świetliki (3 iskry obok) | Fajerwerk | Łamacz osłon | obie drogi naraz |
| Smocze jajo | Ciepłe gniazdo (zostaje 1/3 ciepła) | Duszny żar (spowalnia) | Dobicie | Łamacz osłon | obie drogi naraz |

- Stwory pokonane przez samego smoczka nie grzeją jaja, inaczej smoki latałyby bez przerwy.
- Łączenie jest wspólne dla wszystkich wież ognia: z Wiatraczkiem Smoczy miech, z Kryształową Gejzer. Pasek „czemu nie da się połączyć” pokazuje jedną wieżę na wynik, inaczej obrazki się nie mieszczą.
- Odrzucone: misa z płomieniem („zbyt oklepana”).

## Wieże wody (24l, rysunki 28zc)
Szkice: `docs/narzedzia/lbd_szkice_zywiolow.js`. Żywioł mocny na stwory ognia.

| Wieża | Rola | Wygląd | Poziom 4: drogi |
|---|---|---|---|
| Deszczowa `des` (75) | pada na cały krąg i moczy; mokry stwór przez 3 s dostaje 20–35% więcej od wież gromu i lodu. Sama bije słabo, ma stać obok nich | kobaltowy stolik ogrodowy z doniczkami, konewka, krople | Ulewa (prawie dwa razy częściej) / Do suchej nitki (+60%) |
| Muszla `mus` (95) | co 4–4,6 s fala płynie drogą naprzeciw stworom, rani po kolei, zmywa mgłę, tarcze i kubraczki | koralowa muszla z perłą na fali | Długa fala / Przypływ (spycha lekkie stwory) |
| Akwarium `akw` (80) | strumień w prostej linii tam, gdzie trafi najwięcej stworów; daleki zasięg | kula z wodą i złotą rybką, szklana rurka | Długi strumień / Dwie rybki (dwa strumienie) |
| Bańki mydlane `ban` (85) | bańka unosi stwora (nie idzie, ale można go bić), pęka i rani obok; ciężkiego uniesie tylko wielka, bossa żadna | morski kociołek z pianą i różowym kółkiem | Wielka bańka / Dwie bańki |

| Wieża | 2 | 3 | 5 | 6 | 7 |
|---|---|---|---|---|---|
| Deszczowa | Kałuże (mokre 2 s dłużej) | Zimny deszcz (spowalnia) | Przemoczenie (+12% od wszystkich) | Łamacz osłon | obie drogi naraz |
| Muszla | Mokry piasek (spowalnia) | Perła (pierwszy trafiony ×3) | Dobicie | Łamacz osłon | obie drogi naraz |
| Akwarium | Mocny strzał (co 4. ×2,5) | Rozpęd (+15% za każdego następnego, do 60%) | Dobicie | Łamacz osłon | obie drogi naraz |
| Bańki mydlane | Śliskie mydło (spowalnia) | Drobne bańki (3 małe po 40%) | Mydło w oczach (+15% od wszystkich) | Łamacz osłon | obie drogi naraz |

## Wieże ziemi (24m, rysunki 28zd)
Żywioł mocny na stwory powietrza.

| Wieża | Rola | Wygląd | Poziom 4: drogi |
|---|---|---|---|
| Różana `roz` (70) | rozkłada na drodze kolczaste kłębki; w przerwie zbiera zapas, więc dobrze postawić ją wcześnie | złota waza z uchwytami i pasem kwiatów, krzak róż | Gęsty krzew (dwa razy więcej kłębków) / Twarde kolce |
| Moździerz `moz` (100) | rzadko, daleko, w największą grupę; nie sięga blisko (75, różowy krąg na mapie) | limonkowa lufa z bombą na drewnianej lawecie z kołami | Wielka bomba / Trzy bomby |
| Muchomor `muc` (85) | trucizna zabiera 3–5% pełnego zdrowia na sekundę przez 5 s, omija pancerz i działa za zasięgiem; na bossa ×0,35. Najwyżej 60% zdrowia stwora, bossowi 25% (`TRU_MAX`) | czerwony kapelusz w kropki, mali towarzysze | Zarodniki (trzy naraz) / Mocny jad (8%) |
| Kret `kre` (95) | kopie pod drogą, wyskakuje pod największą grupą, podrzuca, rani i ogłusza 0,7–1,3 s; bossa tylko spowalnia | kopiec, kret w kasku z lampką | Wielki kopiec / Dwa krety |

| Wieża | 2 | 3 | 5 | 6 | 7 |
|---|---|---|---|---|---|
| Różana | Zadrapanie (spowalnia) | Pękające kłębki (40% obok) | Dobicie | Łamacz osłon | obie drogi naraz |
| Moździerz | Wstrząs (spowalnia) | Odłamki (40% dalej) | Huk (+15% od wszystkich) | Łamacz osłon | obie drogi naraz |
| Muchomor | Rozsiewanie (trucizna przechodzi dalej) | Mdłości (spowalnia) | Dobicie | Łamacz osłon | obie drogi naraz |
| Kret | Zdarcie osłon | Piach w oczach (+12% od wszystkich) | Znaleziony skarb (25 monet za falę) | Łamacz osłon | obie drogi naraz |

- Liczby na kartach i w Poradniku biorą się z listy `TD_STATY`; nowa wieża dopisuje tam swoje.

## Wieże lodu (24n, rysunki 28ze)
Oprócz Kryształowej. Role i rysunki wszystkich wież poniżej zaakceptowane 25.12.2026, szkice: `docs/narzedzia/lbd_szkice_zywiolow.js`.

| Wieża | Rola | Wygląd | Poziom 4: drogi |
|---|---|---|---|
| Śnieżna kula `kul` (90) | zbiera śnieg, potem zamieć rani i zatrzymuje cały krąg (bossa tylko spowalnia). Pełna czeka do 2 s na trzy stwory albo ciężkiego | szklana kula z domkiem i choinkami, czerwona podstawa | Zamieć trzyma dużo dłużej / Prawie dwa razy częściej |
| Lodziarnia `gal` (70) | gałki zostawiają na drodze śliskie plamy: ranią przy wejściu i mocno spowalniają (o 32–35%, „Lodowisko” o 50%), także chwilę po zejściu | wafel z trzema gałkami, plama obok | Po dwie gałki, dwa razy więcej plam / Dużo mocniejsze spowolnienie |
| Bałwanek `blw` (80) | szybkie śnieżki w jednego stwora; piąta robi z niego bryłę, która pęka i zatrzymuje wszystkich obok | bałwanek w cylindrze, zielony szalik | Wielka bryła / Bryła już po trzech śnieżkach |

| Wieża | 2 | 3 | 5 | 6 | 7 |
|---|---|---|---|---|---|
| Śnieżna kula | Kruchy lód (+12% od wszystkich) | Szron (spowalnia po zamieci) | Dobicie | Łamacz osłon | obie drogi naraz |
| Lodziarnia | Ostra posypka (plama rani co sekundę) | Poślizg (pierwsze wejście: stoi 0,4 s) | Dobicie | Łamacz osłon | obie drogi naraz |
| Bałwanek | Zimno w łapki (spowalnia) | Sople (4 z bryły) | Dobicie | Łamacz osłon | obie drogi naraz |

## Wieże powietrza (24o, rysunki 28zf)
Oprócz Wiatraczka i Podmuchu.

| Wieża | Rola | Wygląd | Poziom 4: drogi |
|---|---|---|---|
| Sterowiec `ste` (110) | lata nad **całą mapą** (bez zasięgu) i zrzuca woreczki na największy tłum; bliższą grupę woli od dalekiej (`steCel`, `STE_DAL`) | żółto-czerwony balon; na kręgu zostaje maszt z chorągiewką i woreczkami | Ciężkie worki / Dwa sterowce |
| Dzwonki `dzw` (80) | dźwięk rani cały krąg, tym mocniej, im większy tłum (najwyżej 10 stworów) | kolorowe rurki w morskiej obręczy ze złotymi dzwonkami | Tłum wzmacnia dwa razy bardziej / Kołysanka (−30% szybkości) |

| Wieża | 2 | 3 | 5 | 6 | 7 |
|---|---|---|---|---|---|
| Sterowiec | Piasek w butach (spowalnia) | Rozsypany piasek (40% dalej) | Piasek w oczach (+12% od wszystkich) | Łamacz osłon | obie drogi naraz |
| Dzwonki | Gong (co 4. ×2) | Dzwoni w uszach (+12% od wszystkich) | Dobicie | Łamacz osłon | obie drogi naraz |

## Wieże gromu (24p, rysunki 28zf)
Oprócz Wieży gromu.

| Wieża | Rola | Wygląd | Poziom 4: drogi |
|---|---|---|---|
| Magnes `mag` (85) | ściąga stwory z kręgu do ostatniego w gromadzie, zrywa osłony, rani trochę. Ma stać przy wieży, która bije w grupę | czerwona podkowa z jasnymi końcami, śrubki | Ściąga z większego kręgu i dalej / Ściągnięte stoją 0,8 s |
| Słoik z piorunem `slo` (90) | ładuje się od strzałów sąsiadek (do 165), potem jedno ogromne uderzenie w najsilniejszego. **Sam nie działa** | słoik z chmurką, **niebieski** ładunek rośnie w środku (złoty zlewał się z piorunem) | Trzy pioruny naraz / Jeden, prawie dwa razy mocniejszy |
| Cewki `cew` (80) | dwie takie wieże (do 240–280 od siebie) łączy łuk, który rani każdego pod nim; sama daje tylko małą iskrę | miedziana cewka z kulą, obok mała | Gruby łuk / Łuki do trzech cewek |

| Wieża | 2 | 3 | 5 | 6 | 7 |
|---|---|---|---|---|---|
| Magnes | Opiłki (spowalnia) | Namagnesowanie (+15% od wszystkich) | Wybuch | Przebicie (omija pancerz) | obie drogi naraz |
| Słoik | Resztka prądu (zostaje 30%) | Porażenie (0,6 s) | Wybuch | Łamacz osłon | obie drogi naraz |
| Cewki | Naelektryzowanie (+10% od wszystkich) | Kopnięcie (pierwsze wejście pod łuk: 0,5 s) | Wybuch | Łamacz osłon | obie drogi naraz |

## Menu budowy: pierścienie żywiołów (27 `TD_KOLA`, rysunek `zyMenu` w 28za)
- Prośba użytkowniczki: półprzezroczyste pierścienie w kolorach żywiołów. Pola są nasycone (`ZY_POLE`, 28za) i rozdzielone białą krawędzią, a **woda jest granatowa** (użytkowniczka, 26.12.2026: „miesza się z innymi żywiołami”; wcześniej błękit przy lodzie i morskim powietrzu wyglądał tak samo). Ten sam granat ma znaczek wody w całej grze (`ZY.woda.c`). Odrzucone: sam granat przy dawnej przezroczystości, bo na trawie wychodził szary. Wewnętrzny (promień 50): ogień. Środkowy (101): lód, powietrze i Altana bez żywiołu (10 miejsc). Zewnętrzny (152): woda, grom, ziemia (14 miejsc). Razem 28 wież.
- Mieści się na telefonie (667×375 i 844×390); karta wieży stoi obok pierścieni. Większego pierścienia nie będzie, bo zajmuje całą wysokość ekranu. Środkowy i zewnętrzny są pełne, wolne jest tylko jedno miejsce przy ogniu; na kolejne wieże trzeba innego układu.
- W pierwszej grze wieże dochodzą po kolei (`interfejs.md`); nową wieżę dopisz do `TD_ODK` (24i).
- Ogień, lód i grom mają po cztery wieże, a woda, powietrze i ziemia po pięć (Studnia, Kogucik i Olbrzym, od lbd-0.9.133).
