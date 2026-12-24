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
   "o": "Pędzi, a spowolnienie, mróz i podmuch na nią nie działają. Zatrzyma ją tylko obłok myszki.",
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
   "o": "Szybkie kryształowe strzały w jednego stwora – tego, który jest najbliżej bazy. Bossy rani o 40% mocniej."
  },
  {
   "id": "grom",
   "n": "Wieża gromu",
   "o": "Piorun trafia stwora i przeskakuje na kolejne obok – każdy następny dostaje 70% obrażeń poprzedniego."
  },
  {
   "id": "wia",
   "n": "Wiatraczek",
   "o": "Kręci się i wieje pod wiatr – wszystkie stwory w zasięgu idą wolniej. Sam nie rani, pomaga innym wieżom."
  },
  {
   "id": "alt",
   "n": "Altana",
   "o": "Wsparcie: sama nie strzela, ale wieże w jej zasięgu strzelają szybciej. Wiatraczek w jej zasięgu mocniej spowalnia. Dwie altany się nie sumują (działa silniejsza)."
  },
  {
   "id": "pod",
   "n": "Podmuch",
   "o": "Silny podmuch cofa stwora najbliżej bazy kawałek do tyłu. Ciężkich stworów nie przesunie – tylko je spowalnia."
  },
  {
   "id": "bur",
   "n": "Burzowy kryształ",
   "o": "Przebija pancerz, a przy trafieniu piorun skacze na stwory obok. Bossy rani o 40% mocniej."
  },
  {
   "id": "tra",
   "n": "Trąba powietrzna",
   "o": "Rani i spowalnia wszystkie stwory w zasięgu naraz. Dobra na duże stada."
  },
  {
   "id": "lod",
   "n": "Lodowy wiatrak",
   "o": "Zamraża trafionego stwora w miejscu i rani też te obok. Bossa tylko spowalnia."
  },
  {
   "id": "cyk",
   "n": "Cyklon",
   "o": "Zdmuchuje do tyłu wszystkie stwory w zasięgu. Ciężkie cofa o połowę mniej, bossa spowalnia."
  },
  {
   "id": "swi",
   "n": "Świetlna altana",
   "o": "Strzela promieniem światła, a wieże w jej zasięgu dalej strzelają szybciej."
  },
  {
   "id": "mlo",
   "n": "Gromowy młot",
   "o": "Rani wszystkie stwory w kręgu uderzenia i na mgnienie je zatrzymuje. Bossa tylko spowalnia."
  },
  {
   "id": "dal",
   "n": "Daleka latarnia",
   "o": "Strzela w najsilniejszego stwora na całej mapie. Wszystkie wieże strzelają szybciej i o 15% dalej."
  }
 ],
 "mapy": [
  {
   "n": "Wietrzna łąka",
   "plik": "mapa_laka"
  },
  {
   "n": "Ogród dmuchawców",
   "plik": "mapa_ogrod"
  },
  {
   "n": "Burzowa przełęcz",
   "plik": "mapa_burza"
  },
  {
   "n": "Wełniana Dolina",
   "plik": "mapa_welna"
  }
 ]
};
