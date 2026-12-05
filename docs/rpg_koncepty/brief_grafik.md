# Brief dla grafika – „Biała mysz” (RPG „Mysia Wyprawa”)

## O co chodzi
Postać do gry przeglądarkowej (RPG, walka turowa, mapa świata). Biała myszka-poszukiwaczka przygód.
Potrzebuję **grafiki wektorowej w częściach** – animację robimy w kodzie, więc **nie trzeba rysować klatek animacji**.
Wzór obecnego wyglądu: ostatnia strona tego PDF – proporcje i charakter zostają, chodzi o dopracowanie rysunku.

## Styl
- Flat, płaskie wypełnienia, **bez konturów**, bez gradientów, cieni rozmytych, filtrów i tekstur.
- Cień = osobny kształt w ciemniejszym odcieniu (nie przezroczystość).
- Ostre, czyste kształty; czytelna sylwetka także w małym rozmiarze (ok. 64–128 px wysokości).
- Bez wąsów. Oko w kształcie migdała (spokojne, nie złe).

## Paleta (proszę się jej trzymać)
| Kolor | Do czego |
|---|---|
| `#F4EFEA` | futro |
| `#DBD4CC` | cień futra |
| `#E2B4AD` | róż: wnętrze ucha, łapki, ogon, nos |
| `#D39E96` | cień różu |
| `#C6BEB5` | dalsze ucho |
| `#EFEAE4` | obwódka ucha |
| `#231F20` | oko |
| `#7D4135` / `#5C2E25` | płaszcz / jego cień |
| `#5E4E3D` / `#786550` | skóra (pasy, sakwa) / jasna skóra |
| `#D6AE4F` | złoto (klamra, zapięcie) |
| `#A3947C` / `#8C7E68` | koc / jego cień |

## Jak przygotować plik (najważniejsze)
1. Program wektorowy (np. Inkscape, Illustrator, Affinity). Zapis: **zwykły SVG** (Inkscape: „Zwykły SVG”), bez osadzonych obrazków.
2. **Każda poza w osobnej grupie** z nazwą, np. `poza-glowna`, `przod`, `profil`, `trzy-czwarte`, `tyl`.
3. **Każda część ciała w osobnej grupie / warstwie** z nazwą (małe litery, bez polskich znaków):
   `glowa`, `ucho-blizsze`, `ucho-dalsze`, `oko`, `nos`, `tulow`, `reka-blizsza`, `reka-dalsza`, `noga-blizsza`, `noga-dalsza`, `ogon`, strój osobno: `plaszcz`, `pas`, `sakwa`, `koc`.
4. Części **zachodzą na siebie** w miejscu łączenia (np. ramię wchodzi pod tułów / płaszcz), żeby przy ruchu nie było dziur.
5. Ręka, noga, ucho, ogon – w miejscu „stawu” zaokrąglone, bo będą się obracać.
6. Każda poza w **tej samej skali**; postać stoi na wspólnej linii ziemi.
7. Rzeczy schowane za ciałem (np. dalsza łapka, gdy postać stoi bokiem) – **nie rysować**.

## Eksport z Illustratora (okno „Opcje SVG”)
| Opcja | Ustawienie |
|---|---|
| Styl | **Atrybuty prezentacji** (nie „Wewnętrzny CSS”) |
| Czcionka | **Konwertuj na obrysy** |
| Obrazy | bez znaczenia – w pliku nie ma być żadnych obrazków (bitmap) |
| Identyfikatory obiektów | **Nazwy warstw** (najważniejsze – nazwy grup trafiają do pliku) |
| Dziesiętny | **2** |
| Zminimalizuj | odznaczone |
| Responsywny | **odznaczone** (plik zachowa rozmiar) |

- Nazwy warstw i grup: małe litery, bez polskich znaków, **bez powtórzeń** (przy powtórce Illustrator dopisuje np. `glowa_1_`).
- Sprawdzenie: przycisk „Pokaż kod” – powinno być widać np. `id="glowa"` i `fill="#F4EFEA"`.

## Co zamawiam (etapami)
**Etap 1 – test (najpierw tylko to):** głowa z profilu w częściach (`glowa`, `ucho-blizsze`, `ucho-dalsze`, `oko`, `nos`) + wersje oka: migdał, okrągłe, zamknięte (łuk); osobno otwarty pyszczek.
**Etap 2:** pozy na dwóch łapach – poza główna (w stroju), przód, profil, 3/4, tył.
**Etap 3:** na czterech łapach – bieg (2–3 kluczowe pozy), skok, czajenie.
**Etap 4:** mimika do portretów (spokojna, czujna, wesoła, krzyk, zła).

## Czego nie trzeba
- Klatek animacji, eksportu do PNG, tła, efektów świetlnych.
