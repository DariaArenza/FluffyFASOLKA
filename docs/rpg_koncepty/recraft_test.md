# Grafika postaci RPG – test Recrafta (6.12.2026)

## Wnioski
- Grafika robiona kodem (generator `biala_mysz_gen.py`) jest za prosta – użytkowniczka odrzuciła tę drogę.
- `biala_mysz_v2.png` jest STARY (sprzed poprawek łapek) – aktualny wzór to `biala_mysz.html` z generatora.
- Recraft V4.1 w trybie **Vector** daje jakość, z którą projekt ma sens.
- Zwykły prompt (bez stylu) daje czarne kontury. Działa dopiero **własny styl** zrobiony z dobrego obrazka.

## Styl w Recrafcie
- Nazwa: **„No outline”**, id `2c40966d-43af-45f2-a739-dadd737808f7`, recraftv4_1_vector.
- Zrobiony z 2 obrazków białej myszy (płaskie, bez konturu, cienie w kolorze). Obrazki użytkowniczka ma w projekcie Recrafta.
- Styl jest publiczny – prywatnego nie da się zrobić na planie darmowym (próba przez API odrzucona).
- Prawa do obrazków z planu darmowego – sprawdzić w regulaminie Recrafta przed wydaniem gry.

## Koszty (plan Free: 30 kredytów dziennie)
- 1 obrazek = ok. 2 kredyty (raster) / 4 kredyty (wektor, także ze stylem).
- Eksport (pobranie) obrazka w aplikacji też zużywa kredyty.
- Basic: 1000 kredytów/mies. za 12 USD.

## Wyniki
- Bruno Naparstek ze stylem „No outline” – styl spójny z białą myszą. Do poprawy:
  pokrywka wyszła jak mała kulka (ma być duża tarcza trzymana z boku), naparstek wygląda jak kapelusz z rondem.
- Oko w stylu wychodzi okrągłe z błyskiem (nie migdał z briefu) – do decyzji, czy zostaje.

## Prompt (Bruno, do poprawionej wersji)
Cute anthropomorphic brown mouse defender standing on two legs, full body, side 3/4 view facing right.
Warm brown fur, pink ears, nose, paws and long tail, calm almond-shaped black eye, no whiskers.
Wears a silver sewing thimble as a helmet (tall dome, no brim), green scarf, leather belt with gold buckle,
holds a large round silver pot lid as a shield at his side, as big as his torso, knob facing out.
Brave but sweet, cozy fantasy RPG game character, plain light background.

## Dopracowanie Bruna (6.12, 2 próby po 4 kredyty)
- v2 (prompt z sekcji wyżej): tarcza dobra (duża pokrywka), ale na głowie czapka z daszkiem zamiast naparstka.
- v3: prawdziwy naparstek z dołkami – działa dopisek: „a tall rounded metal cylinder covered with rows of small round dimples, straight bottom edge, no brim, no visor, ears stick out beside it”. Tarcza OK, szalik powiewa.
- Najlepsza: v3. Do poprawy ewentualnie: naparstek mógłby być trochę mniejszy/niżej na głowie.

- Poprawka v3 (za darmo, w kodzie): szara obręcz naparstka wchodziła na ucho – zamaskowana kształtem ucha. Plik: `bruno_v3.svg`.
- Pobieranie: środowisko ma dopuszczone img.recraft.ai i mcp.recraft.ai, więc SVG można ściągać bez eksportu w aplikacji (eksport kosztuje kredyty).

- Ręczna łatka ucha w SVG wyszła źle (widoczne szwy) – NIE poprawiać gotowych obrazków ręcznie, tylko generować od nowa.
- Uwagi użytkowniczki do v3: (1) ucho – naparstek na nie zachodzi, (2) ręka trzymająca tarczę zlewa się z ciałem (ten sam brąz).

## Prompt na jutro (Bruno v4, 2–3 warianty)
Cute anthropomorphic brown mouse defender standing on two legs, full body, side 3/4 view facing right.
Warm brown fur, pink ears, nose, paws and long tail, calm black eye, no whiskers.
Both big round ears fully visible and in front, nothing overlapping them. A small silver sewing thimble
sits on top of the head between the ears as a helmet: rounded metal cylinder with rows of small dimples, no brim.
Green scarf, leather belt with gold buckle. His arm holding a large round silver pot lid shield is clearly
separated from the body: the arm is held away from the torso with a visible gap and a darker brown shade,
so its silhouette reads clearly. Brave but sweet, cozy fantasy RPG game character, plain light background.

## Ustalenie: tylko plan darmowy
Użytkowniczka (6.12): nic nie kupujemy w Recrafcie, działamy na free do odwołania.

## Następny krok
1. Poprawiony Bruno (styl „No outline”).
2. Jeśli dobry – kolejni bohaterowie z `rpg/js/00_bohaterowie.js` (Igiełka, Lukrecja, Pestka, Rumianka).
