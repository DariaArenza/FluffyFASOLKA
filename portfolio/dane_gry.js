// Plik robi docs/narzedzia/portfolio_grafiki.js – nie zmieniaj ręcznie
const GRA = {
 "stwory": [
  {
   "id": "lat",
   "n": "Latawiec",
   "o": "Szybki i słaby, leci w stadzie.",
   "grupa": "zwykly",
   "dwa": false
  },
  {
   "id": "chm",
   "n": "Chmurak",
   "o": "Wolny, ale dużo wytrzyma i zasłania innych.",
   "grupa": "zwykly",
   "dwa": false
  },
  {
   "id": "kpt",
   "n": "Kryształowy ptak",
   "o": "Ma pancerz, który zmniejsza każde trafienie. Gęsta chmura go nie spowalnia.",
   "grupa": "zwykly",
   "dwa": false
  },
  {
   "id": "por",
   "n": "Porywacz",
   "o": "Podmuchem przyspiesza stwory obok siebie (oprócz bossa).",
   "grupa": "zwykly",
   "dwa": false
  },
  {
   "id": "bal",
   "n": "Balonik",
   "o": "Po pęknięciu wysypują się z niego trzy małe latawce.",
   "grupa": "zwykly",
   "dwa": false
  },
  {
   "id": "zaj",
   "n": "Zając wietrzny",
   "o": "Co kilka sekund robi długi skok nad kawałkiem drogi. W skoku nic go nie spowalnia.",
   "grupa": "zwykly",
   "dwa": false
  },
  {
   "id": "par",
   "n": "Parasolnik",
   "o": "Idzie z przodu i parasolem przyjmuje pierwsze 6 ciosów za stwory tuż za sobą.",
   "grupa": "zwykly",
   "dwa": false
  },
  {
   "id": "duch",
   "n": "Duch chmur",
   "o": "Co chwilę osłania się mgłą i wtedy dostaje mniej obrażeń.",
   "grupa": "zwykly",
   "dwa": false
  },
  {
   "id": "sli",
   "n": "Ślimak obłoczny",
   "o": "Bardzo wolny. Zostawia mgiełkę, w której leczą się inne stwory (oprócz bossów i ślimaków).",
   "grupa": "zwykly",
   "dwa": false
  },
  {
   "id": "isk",
   "n": "Bliźniaczka iskierka",
   "o": "Lecą parą. Gdy pokonasz jedną, po chwili wraca do siostry.",
   "grupa": "zwykly",
   "dwa": false
  },
  {
   "id": "pus",
   "n": "Siewka",
   "o": "Mała i szybka. Wyrasta z nasionek, które gubi Królowa dmuchawców.",
   "grupa": "zwykly",
   "dwa": false
  },
  {
   "id": "boss",
   "n": "Burzowy wieloryb",
   "o": "Boss z pancerzem. Jego grzmot na chwilę ogłusza pobliskie wieże.",
   "grupa": "boss",
   "dwa": false
  },
  {
   "id": "kro",
   "n": "Królowa dmuchawców",
   "o": "Boss. Co kilka sekund gubi nasionka, a z nich wyrastają siewki.",
   "grupa": "boss",
   "dwa": false
  },
  {
   "id": "kot",
   "n": "Kot Kłębuś",
   "o": "Boss. Jedzie na kłębku i oplątuje wieże włóczką. Oplątana wieża nie działa.",
   "grupa": "boss",
   "dwa": false
  },
  {
   "id": "mlat",
   "n": "Mroczny latawiec",
   "o": "Szybszy od zwykłego. Podmuch i Cyklon go nie cofają.",
   "grupa": "mroczny",
   "dwa": false
  },
  {
   "id": "mchm",
   "n": "Mroczny Chmurak",
   "o": "Po pokonaniu rozpada się na dwa zwykłe Chmuraki.",
   "grupa": "mroczny",
   "dwa": false
  },
  {
   "id": "mkpt",
   "n": "Mroczny ptak",
   "o": "Ma cztery razy grubszy pancerz niż Kryształowy ptak.",
   "grupa": "mroczny",
   "dwa": false
  },
  {
   "id": "mbal",
   "n": "Mroczny Balonik",
   "o": "Wysypują się z niego cztery mroczne latawce.",
   "grupa": "mroczny",
   "dwa": false
  },
  {
   "id": "mpor",
   "n": "Mroczny Porywacz",
   "o": "Jego podmuch sięga dalej, a stwory niesie szybciej i dłużej.",
   "grupa": "mroczny",
   "dwa": false
  },
  {
   "id": "mzaj",
   "n": "Mroczny zając",
   "o": "Skacze częściej i dalej niż zwykły zając.",
   "grupa": "mroczny",
   "dwa": false
  },
  {
   "id": "mpar",
   "n": "Mroczny Parasolnik",
   "o": "Jego parasol wytrzyma 12 ciosów i osłania więcej stworów.",
   "grupa": "mroczny",
   "dwa": false
  },
  {
   "id": "mduch",
   "n": "Mroczny Duch",
   "o": "Osłania się mgłą częściej, a mgła chroni go mocniej.",
   "grupa": "mroczny",
   "dwa": false
  },
  {
   "id": "misk",
   "n": "Mroczna iskierka",
   "o": "Wraca do siostry z pełnym zdrowiem.",
   "grupa": "mroczny",
   "dwa": false
  },
  {
   "id": "msli",
   "n": "Mroczny ślimak",
   "o": "Zostawia większą mgiełkę, która leczy mocniej.",
   "grupa": "mroczny",
   "dwa": false
  },
  {
   "id": "kom",
   "n": "Kometka",
   "o": "Pędzi, a spowolnienie, mróz i podmuch na nią nie działają. Zatrzyma ją tylko celny obłok myszki.",
   "grupa": "zwykly",
   "dwa": false
  },
  {
   "id": "zol",
   "n": "Tęczowy żółw",
   "o": "Co kilka sekund daje stworom obok tęczową tarczę, która zbiera obrażenia.",
   "grupa": "zwykly",
   "dwa": false
  },
  {
   "id": "cma",
   "n": "Księżycowa ćma",
   "o": "Co kilka sekund leczy wszystkie stwory obok siebie.",
   "grupa": "zwykly",
   "dwa": false
  },
  {
   "id": "zuk",
   "n": "Meteorowy żuk",
   "o": "Ma bardzo gruby pancerz. Gdy straci połowę zdrowia, pancerz pęka, a żuk otwiera skrzydła i przyspiesza.",
   "grupa": "zwykly",
   "dwa": true
  },
  {
   "id": "mboss",
   "n": "Mroczny wieloryb",
   "o": "Boss. Grzmi częściej, dalej i ogłusza wieże na dłużej.",
   "grupa": "boss",
   "dwa": false
  },
  {
   "id": "mkro",
   "n": "Mroczna Królowa",
   "o": "Boss. Gubi trzy nasionka naraz, i to częściej.",
   "grupa": "boss",
   "dwa": false
  },
  {
   "id": "mkot",
   "n": "Mroczny Kłębuś",
   "o": "Boss. Rzuca kłębkiem częściej, dalej i na dłużej.",
   "grupa": "boss",
   "dwa": false
  },
  {
   "id": "smo",
   "n": "Nocny Smok",
   "o": "Boss setnej fali. Ma trzy etapy: grzmi, potem woła pomocników i rozdaje tarcze, a na końcu się rozpędza.",
   "grupa": "boss",
   "dwa": false
  }
 ],
 "wieze": [
  {
   "id": "kry",
   "n": "Kryształowa",
   "o": "Szybkie kryształowe strzały w jednego stwora – tego, który jest najbliżej bazy. Bossów rani o 40% mocniej.",
   "z": [
    "lod"
   ],
   "l": null
  },
  {
   "id": "grom",
   "n": "Wieża gromu",
   "o": "Piorun trafia stwora i przeskakuje na kolejne obok – każdy następny dostaje mniej obrażeń.",
   "z": [
    "grom"
   ],
   "l": null
  },
  {
   "id": "wia",
   "n": "Wiatraczek",
   "o": "Kręci się i wieje pod wiatr – wszystkie stwory w zasięgu idą wolniej. Płatki lekko ranią, od 3. poziomu mocniej.",
   "z": [
    "wiatr"
   ],
   "l": null
  },
  {
   "id": "alt",
   "n": "Altana",
   "o": "Wsparcie: sama nie strzela, ale wieże w jej zasięgu strzelają szybciej. Wiatraczek w jej zasięgu mocniej spowalnia. Dwie altany się nie sumują (działa silniejsza).",
   "z": [],
   "l": null
  },
  {
   "id": "pod",
   "n": "Podmuch",
   "o": "Silny podmuch mocno rani całą grupę, a stwora najbliżej bazy cofa kawałek do tyłu. Ciężkich stworów nie przesunie – tylko je spowalnia.",
   "z": [
    "wiatr"
   ],
   "l": null
  },
  {
   "id": "pie",
   "n": "Kaflowy piecyk",
   "o": "Rzuca żarem i podpala stwora, który potem płonie przez kilka sekund. Ogień omija pancerz. Najpierw celuje w stwory, które jeszcze nie płoną.",
   "z": [
    "ogien"
   ],
   "l": null
  },
  {
   "id": "bur",
   "n": "Burzowy kryształ",
   "o": "Przebija pancerz, a przy trafieniu piorun skacze na stwory obok. Bossów rani o 40% mocniej.",
   "z": [
    "grom",
    "lod"
   ],
   "l": [
    "Wieża gromu",
    "Kryształowa"
   ]
  },
  {
   "id": "tra",
   "n": "Trąba powietrzna",
   "o": "Rani i spowalnia wszystkie stwory w zasięgu naraz. Dobra na duże stada.",
   "z": [
    "grom",
    "wiatr"
   ],
   "l": [
    "Wieża gromu",
    "Wiatraczek"
   ]
  },
  {
   "id": "lod",
   "n": "Lodowy wiatrak",
   "o": "Zamraża trafionego stwora w miejscu i rani też te obok. Bossa tylko spowalnia.",
   "z": [
    "lod",
    "wiatr"
   ],
   "l": [
    "Kryształowa",
    "Wiatraczek"
   ]
  },
  {
   "id": "cyk",
   "n": "Cyklon",
   "o": "Zdmuchuje do tyłu wszystkie stwory w zasięgu. Ciężkie cofa o połowę mniej, bossa spowalnia.",
   "z": [
    "wiatr"
   ],
   "l": [
    "Podmuch",
    "Wiatraczek"
   ]
  },
  {
   "id": "swi",
   "n": "Świetlna altana",
   "o": "Strzela promieniem światła, a wieże w jej zasięgu dalej strzelają szybciej.",
   "z": [
    "lod"
   ],
   "l": [
    "Altana",
    "Kryształowa"
   ]
  },
  {
   "id": "mlo",
   "n": "Gromowy młot",
   "o": "Rani wszystkie stwory w kręgu uderzenia i na mgnienie je zatrzymuje. Bossa tylko spowalnia.",
   "z": [
    "grom",
    "wiatr"
   ],
   "l": [
    "Wieża gromu",
    "Podmuch"
   ]
  },
  {
   "id": "mie",
   "n": "Smoczy miech",
   "o": "Zionie ogniem i podpala całą grupę stworów naraz. Ogień omija pancerz.",
   "z": [
    "ogien",
    "wiatr"
   ],
   "l": [
    "dowolna wieża ognia",
    "Wiatraczek"
   ]
  },
  {
   "id": "gej",
   "n": "Gejzer",
   "o": "Gorąca para rani wszystkich w kręgu, przechodzi przez pancerz i spowalnia.",
   "z": [
    "lod",
    "ogien"
   ],
   "l": [
    "Kryształowa",
    "dowolna wieża ognia"
   ]
  },
  {
   "id": "dal",
   "n": "Daleka latarnia",
   "o": "Strzela w najsilniejszego stwora na całej mapie. Wszystkie wieże oprócz innych latarni strzelają szybciej i o 15% dalej.",
   "z": [
    "lod"
   ],
   "l": [
    "Altana na 4. poziomie z „Dalekim wzrokiem”",
    "Kryształowa"
   ]
  },
  {
   "id": "soc",
   "n": "Słoneczna soczewka",
   "o": "Cztery promienie: główny w najsilniejszego stwora, trzy słabsze w inne. Im dłużej świeci w tego samego, tym mocniej, a rozgrzany podpala. Najlepsza na bossów.",
   "z": [
    "ogien"
   ],
   "l": null
  },
  {
   "id": "lam",
   "n": "Lampiony",
   "o": "Gdy w zasięgu nie ma stworów, zbiera zapas lampionów, a potem wypuszcza wszystkie naraz. Lecą powoli i wybuchają ogniem w środku grupy. Gdy cel zniknie, szukają następnego.",
   "z": [
    "ogien"
   ],
   "l": null
  },
  {
   "id": "jaj",
   "n": "Smocze jajo",
   "o": "Grzeje wszystkie stwory tuż obok. Każdy stwór pokonany na mapie ogrzewa najbliższe jajo, a ciepłe jajo wypuszcza smoczka: leci drogą od bazy do portalu i podpala wszystko po kolei.",
   "z": [
    "ogien"
   ],
   "l": null
  },
  {
   "id": "des",
   "n": "Deszczowa",
   "o": "Pada na wszystkie stwory w zasięgu i je moczy. Mokry stwór przez kilka sekund dostaje więcej obrażeń od wież gromu i lodu, więc stawiaj ją obok nich.",
   "z": [
    "woda"
   ],
   "l": null
  },
  {
   "id": "mus",
   "n": "Muszla",
   "o": "Co kilka sekund puszcza falę, która płynie drogą naprzeciw stworom. Rani wszystkie po kolei i zmywa z nich mgłę, tarcze i kubraczki.",
   "z": [
    "woda"
   ],
   "l": null
  },
  {
   "id": "akw",
   "n": "Akwarium",
   "o": "Rybka strzela wodą daleko i w prostej linii. Strumień przebija wszystkie stwory po drodze, a rybka sama wybiera kierunek, w którym trafi ich najwięcej.",
   "z": [
    "woda"
   ],
   "l": null
  },
  {
   "id": "ban",
   "n": "Bańki mydlane",
   "o": "Zamyka stwora w bańce i unosi na chwilę, a potem bańka pęka i rani też stwory obok. Ciężkich i bossów nie uniesie: na nich bańka pęka od razu.",
   "z": [
    "woda"
   ],
   "l": null
  },
  {
   "id": "roz",
   "n": "Różana",
   "o": "Rozkłada na drodze kolczaste kłębki. Każdy czeka na stwora, kłuje go i znika. Kłębki leżą też w przerwie, a na początku fali jest ich pełny zapas.",
   "z": [
    "ziemia"
   ],
   "l": null
  },
  {
   "id": "moz",
   "n": "Moździerz",
   "o": "Strzela rzadko, ale daleko i w całą grupę: bomba spada tam, gdzie stworów jest najwięcej. Nie sięga stworów tuż obok, więc postaw przy nim inną wieżę.",
   "z": [
    "ziemia"
   ],
   "l": null
  },
  {
   "id": "muc",
   "n": "Muchomor",
   "o": "Zatruwa stwora z największym zdrowiem. Trucizna zabiera procent zdrowia, omija pancerz i działa też za zasięgiem, więc jest najlepsza na olbrzymy. Na bossów działa słabiej.",
   "z": [
    "ziemia"
   ],
   "l": null
  },
  {
   "id": "kre",
   "n": "Kret",
   "o": "Kopie pod drogą i co kilka sekund wyskakuje pod największą grupą stworów. Podrzuca je, rani i ogłusza. Bossa tylko spowalnia.",
   "z": [
    "ziemia"
   ],
   "l": null
  },
  {
   "id": "kul",
   "n": "Śnieżna kula",
   "o": "Zbiera śnieg, a potem robi zamieć: zatrzymuje i rani wszystkie stwory w zasięgu naraz. Pełna czeka chwilę, aż zbierze się ich więcej. Bossa tylko spowalnia.",
   "z": [
    "lod"
   ],
   "l": null
  },
  {
   "id": "gal",
   "n": "Lodziarnia",
   "o": "Zrzuca na drogę gałki lodów. Każda zostawia śliską plamę, która rani i mocno spowalnia wszystkich, a stwór ślizga się jeszcze chwilę po zejściu z niej.",
   "z": [
    "lod"
   ],
   "l": null
  },
  {
   "id": "blw",
   "n": "Bałwanek",
   "o": "Rzuca śnieżkami w jednego stwora, aż go oblepi. Piąta śnieżka zmienia go w bryłę śniegu, która wybucha i rani też stwory obok. Bossa bryła tylko spowalnia.",
   "z": [
    "lod"
   ],
   "l": null
  },
  {
   "id": "ste",
   "n": "Sterowiec",
   "o": "Lata nad całą mapą i zrzuca woreczki z piaskiem tam, gdzie jest najwięcej stworów. Nie ma zasięgu, więc postaw maszt na najgorszym kręgu.",
   "z": [
    "wiatr"
   ],
   "l": null
  },
  {
   "id": "dzw",
   "n": "Dzwonki",
   "o": "Dźwięk rani wszystkie stwory w zasięgu naraz. Im większy tłum, tym mocniej: każdy kolejny stwór dodaje obrażeń. Słabe na pojedyncze stwory.",
   "z": [
    "wiatr"
   ],
   "l": null
  },
  {
   "id": "mag",
   "n": "Magnes",
   "o": "Co kilka sekund ściąga grupę stworów w jedno miejsce i zrywa z nich mgłę, tarcze i kubraczki. Stawiaj go przy wieżach, które biją całą grupę. Bossów nie ruszy.",
   "z": [
    "grom"
   ],
   "l": null
  },
  {
   "id": "slo",
   "n": "Słoik z piorunem",
   "o": "Ładuje się od strzałów sąsiednich wież. Pełny uderza jednym ogromnym piorunem w najsilniejszego stwora. Im więcej wież obok, tym częściej.",
   "z": [
    "grom"
   ],
   "l": null
  },
  {
   "id": "cew",
   "n": "Cewki",
   "o": "Dwie takie wieże łączy łuk prądu, który rani każdego, kto pod nim przejdzie. Postaw je po dwóch stronach drogi. Sama strzela tylko małą iskrą.",
   "z": [
    "grom"
   ],
   "l": null
  },
  {
   "id": "stu",
   "n": "Studnia",
   "o": "Chlusta wiadrem wody w jednego stwora, najbliżej bazy. Gdy go pokona, reszta wody leci na następnego obok, i tak dalej. Dobra na tłum słabszych stworów.",
   "z": [
    "woda"
   ],
   "l": null
  },
  {
   "id": "kog",
   "n": "Kogucik na dachu",
   "o": "Strzała wiatru przebija pancerz, a pancernego stwora rani dwa razy mocniej. Najpierw celuje w pancerne stwory, potem w te najbliżej bazy.",
   "z": [
    "wiatr"
   ],
   "l": null
  },
  {
   "id": "olb",
   "n": "Kamienny olbrzym",
   "o": "Zrzuca wielki głaz na najsilniejszego stwora blisko wieży, a stwory tuż obok dostają połowę. Ma krótki zasięg, więc postaw go przy zakręcie.",
   "z": [
    "ziemia"
   ],
   "l": null
  },
  {
   "id": "chb",
   "n": "Burzowa chmura",
   "o": "Deszcz moczy wszystkich w zasięgu, a pioruny biją w kilka mokrych stworów naraz.",
   "z": [
    "woda",
    "grom"
   ],
   "l": [
    "dowolna wieża wody",
    "Wieża gromu"
   ]
  },
  {
   "id": "fon",
   "n": "Lodowa fontanna",
   "o": "Tryska w grupę i ją moczy. Kto był już mokry, zamarza w miejscu. Bossa tylko spowalnia.",
   "z": [
    "woda",
    "lod"
   ],
   "l": [
    "dowolna wieża wody",
    "Kryształowa"
   ]
  },
  {
   "id": "pia",
   "n": "Piaskowa burza",
   "o": "Stawia na drodze wir piasku, który spowalnia i cały czas rani.",
   "z": [
    "wiatr",
    "ziemia"
   ],
   "l": [
    "Podmuch",
    "dowolna wieża ziemi"
   ]
  },
  {
   "id": "ogr",
   "n": "Zaczarowany ogród",
   "o": "Wieże obok strzelają szybciej, a pnącza łapią kilka stworów naraz.",
   "z": [
    "ziemia"
   ],
   "l": [
    "Altana",
    "dowolna wieża ziemi"
   ]
  },
  {
   "id": "law",
   "n": "Śnieżna lawina",
   "o": "Śnieżka toczy się drogą naprzeciw stworom i rośnie po każdym trafionym.",
   "z": [
    "lod",
    "wiatr"
   ],
   "l": [
    "Śnieżna kula, Lodziarnia albo Bałwanek",
    "Podmuch"
   ]
  },
  {
   "id": "zim",
   "n": "Zimowa altana",
   "o": "Wieże obok strzelają szybciej, a ich oszronione trafienia bolą bardziej i spowalniają. Lekko rani cały krąg.",
   "z": [
    "lod"
   ],
   "l": [
    "Altana",
    "Śnieżna kula, Lodziarnia albo Bałwanek"
   ]
  },
  {
   "id": "bal",
   "n": "Gwiezdny balon",
   "o": "Leci za najsilniejszym stworem po całej mapie i strzela kryształem. Bossów rani o 40% mocniej.",
   "z": [
    "lod",
    "wiatr"
   ],
   "l": [
    "Kryształowa",
    "Sterowiec, Dzwonki albo Kogucik"
   ]
  },
  {
   "id": "krz",
   "n": "Grająca karuzela",
   "o": "Wieże obok strzelają szybciej, tym bardziej, im większy tłum w kręgu. Muzyka lekko rani cały krąg.",
   "z": [
    "wiatr"
   ],
   "l": [
    "Altana",
    "Sterowiec, Dzwonki albo Kogucik"
   ]
  },
  {
   "id": "plz",
   "n": "Kula plazmowa",
   "o": "Trzyma kilka stworów na nitkach prądu. Im dłużej trzyma, tym mocniej rani, także przez pancerz.",
   "z": [
    "lod",
    "grom"
   ],
   "l": [
    "Kryształowa",
    "Magnes, Słoik z piorunem albo Cewki"
   ]
  },
  {
   "id": "ltw",
   "n": "Burzowy latawiec",
   "o": "Ściąga stwory do tyłu w jedną gromadę i uderza w nią piorunem. Bossa tylko spowalnia.",
   "z": [
    "grom",
    "wiatr"
   ],
   "l": [
    "Magnes, Słoik z piorunem albo Cewki",
    "Podmuch"
   ]
  },
  {
   "id": "wul",
   "n": "Wulkan",
   "o": "Lawa spada na największą grupę i mocno rani wszystkich w kręgu.",
   "z": [
    "ogien",
    "ziemia"
   ],
   "l": [
    "dowolna wieża ognia",
    "dowolna wieża ziemi"
   ]
  },
  {
   "id": "faj",
   "n": "Fajerwerki",
   "o": "Rakieta uderza w najsilniejszego, a iskry w stwory obok.",
   "z": [
    "grom",
    "ogien"
   ],
   "l": [
    "dowolna wieża gromu",
    "dowolna wieża ognia"
   ]
  },
  {
   "id": "arm",
   "n": "Wodna armata",
   "o": "Strzela w linii przez pół mapy i przebija pancerz.",
   "z": [
    "woda",
    "wiatr"
   ],
   "l": [
    "dowolna wieża wody",
    "dowolna wieża powietrza"
   ]
  },
  {
   "id": "met",
   "n": "Meteoryt",
   "o": "Spada na najsilniejszego stwora na całej mapie. Rzadko, ale bardzo mocno.",
   "z": [
    "grom",
    "ziemia"
   ],
   "l": [
    "dowolna wieża gromu",
    "dowolna wieża ziemi"
   ]
  }
 ],
 "mapy": [
  {
   "n": "Wietrzna łąka",
   "zyw": "wiatr",
   "plik": "mapa_laka"
  },
  {
   "n": "Ogród dmuchawców",
   "zyw": "ogien",
   "plik": "mapa_ogrod"
  },
  {
   "n": "Burzowa przełęcz",
   "zyw": "grom",
   "plik": "mapa_burza"
  },
  {
   "n": "Wełniana Dolina",
   "zyw": "lod",
   "plik": "mapa_welna"
  }
 ]
};
