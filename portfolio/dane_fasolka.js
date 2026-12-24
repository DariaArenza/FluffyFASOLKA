// Plik robi docs/narzedzia/portfolio_fasolka.js – nie zmieniaj ręcznie
const FASOLKA = {
 "krainy": [
  {
   "plik": "f_kraina_0",
   "n": "Lawendowa wieża",
   "o": "wspinaczka przed mgłą"
  },
  {
   "plik": "f_kraina_1",
   "n": "Wiśniowy ogród",
   "o": "wspinaczka wśród chmur"
  },
  {
   "plik": "f_kraina_2",
   "n": "Podwodna twierdza",
   "o": "obrona wieżami"
  },
  {
   "plik": "f_kraina_3",
   "n": "Grzybna nieskończoność",
   "o": "skakanie bez końca"
  },
  {
   "plik": "f_kraina_4",
   "n": "Kraina kawy",
   "o": "strzelanka w chmurach pary"
  },
  {
   "plik": "f_kraina_5",
   "n": "Serowy Księżyc",
   "o": "lot między planetami"
  }
 ],
 "skorki": [
  {
   "id": "biala",
   "n": "Klasyczna biała",
   "o": "Zwykłe, mięciutkie futerko Fasolki."
  },
  {
   "id": "laciata",
   "n": "Łaciata",
   "o": "Czarne łaty jak u krówki z łąki."
  },
  {
   "id": "ruda",
   "n": "Ruda iskierka",
   "o": "Ciepłe, rude futro jak jesienne liście."
  },
  {
   "id": "szara",
   "n": "Szary pyłek",
   "o": "Klasyczna szara myszka z miasta."
  },
  {
   "id": "czeko",
   "n": "Czekoladka",
   "o": "Futerko w kolorze mlecznej czekolady."
  },
  {
   "id": "nocna",
   "n": "Nocna gwiazdka",
   "o": "Granatowe futro z błyszczącymi gwiazdkami."
  },
  {
   "id": "lawenda",
   "n": "Lawendowy puszek",
   "o": "Liliowe futerko z gałązkami lawendy. Tylko w Lawendowej wieży!"
  },
  {
   "id": "kimono",
   "n": "Wiśniowe kimono",
   "o": "Różowe kimono w kwiaty wiśni. Tylko w Wiśniowym ogrodzie!"
  },
  {
   "id": "mieta",
   "n": "Miętowa pianka",
   "o": "Chłodne, miętowe futerko jak lody pistacjowe."
  },
  {
   "id": "tygrys",
   "n": "Tygrysek",
   "o": "Pomarańczowe futro w ciemne paski. Groźna, ale tylko z wyglądu."
  },
  {
   "id": "truskawka",
   "n": "Truskaweczka",
   "o": "Czerwona jak truskawka, z pestkami i zielonym listkiem."
  },
  {
   "id": "panda",
   "n": "Panda",
   "o": "Biało-czarna jak mała panda z bambusowego lasu."
  },
  {
   "id": "zlota",
   "n": "Złota legenda",
   "o": "Najrzadsza skórka – lśni jak złoty ser!"
  },
  {
   "id": "rafa",
   "n": "Syrenia łuska",
   "o": "Turkusowe futerko w perłowe łuski i rozgwiazda na biodrze. Tylko w Podwodnej twierdzy!"
  },
  {
   "id": "latte",
   "n": "Latte z serduszkiem",
   "o": "Mleczna kawa z sercem z pianki na grzbiecie. Tylko w Krainie kawy!"
  },
  {
   "id": "espresso",
   "n": "Espresso",
   "o": "Ciemna jak mocna kawa, w ziarenka. Tylko w Krainie kawy!"
  },
  {
   "id": "cappuccino",
   "n": "Cappuccino",
   "o": "Puszysta pianka posypana kakao. Tylko w Krainie kawy!"
  },
  {
   "id": "arbuz",
   "n": "Arbuzik",
   "o": "Soczysty miąższ, czarne pestki i zielona skórka na brzuszku."
  },
  {
   "id": "tecza",
   "n": "Tęczowa",
   "o": "Biała jak obłok, z tęczą na grzbiecie."
  },
  {
   "id": "pszczolka",
   "n": "Pszczółka",
   "o": "Żółto-czarne paski i przezroczyste skrzydełka. Bzzz!"
  },
  {
   "id": "biedronka",
   "n": "Biedroneczka",
   "o": "Czerwona w czarne kropki – na szczęście!"
  },
  {
   "id": "chmurka",
   "n": "Obłoczek",
   "o": "Błękitne futerko z białymi chmurkami."
  },
  {
   "id": "piernik",
   "n": "Piernikowa",
   "o": "Pachnący piernik z lukrem i cukierkowymi guzikami."
  },
  {
   "id": "zabka",
   "n": "Żabka",
   "o": "Zielona w ciemne cętki, z jasnym brzuszkiem. Kum, kum!"
  },
  {
   "id": "muchomor",
   "n": "Muchomorek",
   "o": "Czerwona w białe kropki jak kapelusz muchomora. Tylko w Grzybnej nieskończoności!"
  },
  {
   "id": "borowik",
   "n": "Borowik",
   "o": "Lśniący brązowy kapelusz i kremowy trzonek z porami. Tylko w Grzybnej nieskończoności!"
  },
  {
   "id": "mszysta",
   "n": "Leśny mech",
   "o": "Mszyste futerko, z którego rosną malutkie grzybki. Tylko w Grzybnej nieskończoności!"
  },
  {
   "id": "huba",
   "n": "Świecąca huba",
   "o": "Granatowa, w kropki, które świecą jak huby nocą. Tylko w Grzybnej nieskończoności!"
  },
  {
   "id": "blazenek",
   "n": "Błazenek",
   "o": "Pomarańczowa w białe pasy jak rybka z ukwiału. Tylko w Podwodnej twierdzy!"
  },
  {
   "id": "meduza",
   "n": "Meduzka",
   "o": "Lśniący dzwon z różowymi podkówkami i falującymi czułkami. Tylko w Podwodnej twierdzy!"
  },
  {
   "id": "koral",
   "n": "Koralowa",
   "o": "Rafa na brzuszku: rurki, czerwony koral, koral mózgowy i wodorost. Tylko w Podwodnej twierdzy!"
  },
  {
   "id": "skafander",
   "n": "Skafander",
   "o": "Biały kombinezon z panelem guzików i naszywką z gwiazdką. Tylko na Serowym Księżycu!"
  },
  {
   "id": "mglawica",
   "n": "Mgławica",
   "o": "Granatowe futerko z różowymi obłokami i migoczącymi gwiazdkami. Tylko na Serowym Księżycu!"
  },
  {
   "id": "serksiezyc",
   "n": "Serowy księżyc",
   "o": "Żółta jak ser, w dziurki-kratery. Tylko na Serowym Księżycu!"
  }
 ],
 "czapki": [
  {
   "id": "wianek",
   "n": "Wianek"
  },
  {
   "id": "sakura",
   "n": "Kwiat wiśni"
  },
  {
   "id": "piracki",
   "n": "Piracki kapelusz"
  },
  {
   "id": "kasa",
   "n": "Kapelusz kasa"
  },
  {
   "id": "korona",
   "n": "Złota korona"
  },
  {
   "id": "czarodziej",
   "n": "Kapelusz czarodziejki"
  },
  {
   "id": "cylinder",
   "n": "Cylinder iluzjonisty"
  },
  {
   "id": "poroze",
   "n": "Poroże jelonka"
  },
  {
   "id": "chmurka",
   "n": "Deszczowa chmurka"
  },
  {
   "id": "gwiazda",
   "n": "Spadająca gwiazda"
  },
  {
   "id": "helm",
   "n": "Hełm rycerski"
  },
  {
   "id": "beret_lil",
   "n": "Liliowy beret"
  },
  {
   "id": "muchomor",
   "n": "Muchomor"
  },
  {
   "id": "truskawka",
   "n": "Truskawka"
  },
  {
   "id": "kucharz",
   "n": "Czapka kucharza"
  },
  {
   "id": "mikolaj",
   "n": "Czapka Mikołaja"
  },
  {
   "id": "dynia",
   "n": "Dynia"
  },
  {
   "id": "slomkowy",
   "n": "Słomkowy kapelusz"
  },
  {
   "id": "marynarz",
   "n": "Czapka marynarza"
  },
  {
   "id": "stokrotka",
   "n": "Stokrotka"
  },
  {
   "id": "meduzka",
   "n": "Kapelusz-meduza"
  },
  {
   "id": "nurek",
   "n": "Hełm nurka"
  },
  {
   "id": "td_kraken",
   "n": "Korona krakena"
  },
  {
   "id": "gl_korona",
   "n": "Korona grzybni"
  },
  {
   "id": "kw_filizanka",
   "n": "Filiżankowy kapelusik"
  },
  {
   "id": "kw_smietanka",
   "n": "Bita śmietanka"
  },
  {
   "id": "km_antenka",
   "n": "Antenka z kulkami"
  },
  {
   "id": "km_gogle",
   "n": "Czapka pilota z goglami"
  }
 ],
 "morze": [
  {
   "id": "fish",
   "n": "Ławica"
  },
  {
   "id": "shrimp",
   "n": "Krewetka"
  },
  {
   "id": "puff",
   "n": "Rozdymka"
  },
  {
   "id": "jelly",
   "n": "Meduza"
  },
  {
   "id": "eel",
   "n": "Węgorz"
  },
  {
   "id": "shark",
   "n": "Rekin"
  },
  {
   "id": "crab",
   "n": "Krab pancerny"
  },
  {
   "id": "hermit",
   "n": "Rak pustelnik"
  },
  {
   "id": "octo",
   "n": "Ośmiornica"
  },
  {
   "id": "turtle",
   "n": "Żółw"
  },
  {
   "id": "horse",
   "n": "Konik morski"
  },
  {
   "id": "ray",
   "n": "Płaszczka"
  },
  {
   "id": "boss",
   "n": "Wielka płaszczka"
  },
  {
   "id": "kraken",
   "n": "Kraken"
  }
 ],
 "kawa": [
  {
   "id": "ziarno",
   "n": "Skrzydlate ziarno"
  },
  {
   "id": "babeczka",
   "n": "Latająca babeczka"
  },
  {
   "id": "filizanka",
   "n": "Wroga filiżanka"
  },
  {
   "id": "slajm",
   "n": "Kawowy slajm"
  },
  {
   "id": "paczek",
   "n": "Pączek"
  },
  {
   "id": "cukier",
   "n": "Kostka cukru"
  },
  {
   "id": "motyl",
   "n": "Kawowy motyl"
  },
  {
   "id": "anyz",
   "n": "Gwiazdka anyżu"
  },
  {
   "id": "duch",
   "n": "Duszek pianki"
  }
 ]
};
