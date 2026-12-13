/* =========================================================
   BAZA PYTAŃ – „Jak dobrze znasz Kamila?”
   Każde pytanie:
     q        – treść pytania
     a        – odpowiedzi (2 albo 4)
     correct  – POPRAWNA odpowiedź, wpisana dokładnie tak jak w a
     img      – (opcjonalnie) zdjęcie, np. "img/zjarus.jpg"
     wrongMsg – (opcjonalnie) śmieszny komunikat po złej odpowiedzi
     rightMsg – (opcjonalnie) komunikat po dobrej odpowiedzi
     correct: "*" – każda odpowiedź jest dobra
     runaway  – (opcjonalnie) odpowiedź, której przycisk ucieka przed
                kursorem / palcem, np. runaway: "Nie"
     final: true – pytanie z bloku finałowego: zawsze na końcu,
                   dokładnie w kolejności z tego pliku
   Kolejność pytań i odpowiedzi jest losowana w grze.
   Czytelna lista z zaznaczonymi poprawnymi odpowiedziami: PYTANIA.md
   ========================================================= */
const QUESTIONS = [
  { q: "Jak brzmi pełne imię i nazwisko Kamila?",
    a: ["Kamil Banasiewicz-Banaszewski", "Kamil Banaszewski", "Kamil Banaszkiewicz", "Kamil Banaszkiewicz-Banaszewski"],
    correct: "Kamil Banasiewicz-Banaszewski" },

  { q: "Jak ma na imię pies Kamila?",
    a: ["Kira", "Lira", "Kora", "Nela"],
    correct: "Kira" },

  { q: "Jaki jest ulubiony sport Kamila?",
    a: ["Siatkówka", "Koszykówka", "Piłka nożna", "Pływanie"],
    correct: "Siatkówka" },

  { q: "Gdyby nie w Polsce, to w jakim kraju Kamil chciałby mieszkać?",
    a: ["Chorwacja", "Francja", "Anglia", "Niemcy"],
    correct: "Chorwacja" },

  { q: "Jak nazywa się ten pluszak?",
    img: "img/zjarus.jpg",
    a: ["Zjaruś", "Bobby", "Marlay", "Zielarz"],
    correct: "Zjaruś" },

  { q: "Jaki jest ulubiony tasiemiec, który Kamil oglądał?",
    a: ["One Piece", "Naruto", "Dragon Ball", "Attack on Titan"],
    correct: "Naruto" },

  { q: "Na jakiej dzielnicy mieszka Kamil?",
    a: ["Rembertów", "Wesoła", "Ochota", "Bielany"],
    correct: "Rembertów" },

  { q: "Jakiego koloru oczy ma Kamil?",
    a: ["Czarne", "Brązowe", "Szare", "Niebieskie"],
    correct: "Brązowe" },

  { q: "Czy Kamil kiedyś miał kota?",
    a: ["Tak", "Nie"],
    correct: "Nie" },

  { q: "Czy Kamil miał kiedyś farbowane włosy?",
    a: ["Tak", "Nie"],
    correct: "Nie" },

  { q: "Jakie jest ulubione zwierzę Kamila?",
    a: ["Szop", "Małpa", "Ryba", "Pies"],
    correct: "Szop" },

  { q: "Co Kamil by wybrał?",
    a: ["Oceanarium", "Zoo"],
    correct: "Oceanarium" },

  { q: "Co Kamil by wybrał?",
    a: ["Herbata", "Kawa"],
    correct: "Herbata" },

  { q: "Którego alkoholu Kamil nie trawi?",
    a: ["Whisky", "Piwo", "Wódka", "Wino"],
    correct: "Wódka" },

  { q: "Jaka jest ulubiona nowa bajka Disneya Kamila?",
    a: ["Między nami żywiołami", "Encanto", "Życzenie", "Vaiana 2"],
    correct: "Między nami żywiołami" },

  { q: "Wysłałaś Kamilowi quiz z Percy'ego Jacksona. Kto wyszedł jego patronem?",
    a: ["Atena", "Posejdon", "Apollo", "Hermes"],
    correct: "Atena" },

  { q: "Ile tatuaży ma Kamil?",
    a: ["3", "4", "5", "6"],
    correct: "6" },

  { q: "Jaka jest ulubiona książka Kamila?",
    a: ["Mały Książę", "Hobbit", "Harry Potter i Kamień Filozoficzny", "Wiedźmin: Ostatnie życzenie"],
    correct: "Mały Książę" },

  { q: "Jaka jest ulubiona piosenka Kamila?",
    a: ["Falling in Love with You", "Perfect", "Someone Like You", "All of Me"],
    correct: "Falling in Love with You" },

  { q: "Co Kamil zrobiłby z milionem złotych?",
    a: ["Kupiłby szopa na własność", "Zbudowałby basen olimpijski", "Kupiłby zapas herbaty na 100 lat", "Kupiłby serwerownię"],
    correct: "Kupiłby szopa na własność" },

  { q: "Które auto wybrałby Kamil?",
    a: ["Chevrolet Camaro", "Ford Mustang", "Dodge Challenger", "Nissan Skyline GT-R"],
    correct: "Chevrolet Camaro" },

  { q: "Jaki jest najgorszy tekst na podryw, jakiego użyłby Kamil?",
    a: ["„Jesteś jak moja sunia, nie mogę przestać o Tobie myśleć”", "„Czy umiesz pływać? Bo ja jestem ratownikiem”", "„Masz Wi-Fi? Bo czuję połączenie”", "„Słuchaj, jestem ratownikiem, masz mokro? Zadzwoń 601 100 100”"],
    correct: "„Jesteś jak moja sunia, nie mogę przestać o Tobie myśleć”" },

  { q: "Gdyby Kamil był zwierzęciem, to jakim?",
    a: ["Szopem", "Leniwcem", "Delfinem", "Chomikiem w kołowrotku"],
    correct: "Szopem" },

  { q: "Czy Kamil śpiewa pod prysznicem?",
    a: ["Nie", "Tak"],
    correct: "Nie",
    wrongMsg: "Pod prysznicem? Przecież każdy wie, że Kamil ma wannę! 🛁" },

  { q: "Czy Kamil kiedyś zasnął na zajęciach?",
    a: ["Tak", "Nie"],
    correct: "Tak" },

  { q: "Co Kamil najczęściej krzyczy na basenie?",
    a: ["„Zejdź z murka!”", "„Nie biegamy!”", "„Głowa nad wodą!”", "„Czepek!”"],
    correct: "„Zejdź z murka!”" },

  { q: "Co Kamil zrobi, gdy dziecko na lekcji pływania boi się wody?",
    a: ["Powie, że lepiej, żeby bało się jego niż wody", "Wskoczy pierwszy, żeby pokazać", "Przekupi je naklejką", "Da makaron i powie „dasz radę”"],
    correct: "Powie, że lepiej, żeby bało się jego niż wody" },

  { q: "Jakie emoji Kamil wysyła najczęściej?",
    a: ["☺️", "🥰", "🤗", "😁"],
    correct: "☺️" },

  { q: "Gdyby Kamil był kobietą na 1 dzień, czego obawiałby się najbardziej?",
    a: ["Tworzenia niepotrzebnej gównoburzy", "Braku ptaszka", "Okresu", "Noszenia stanika z miseczką A albo bycia płaską"],
    correct: "Tworzenia niepotrzebnej gównoburzy" },

  { q: "Jaką rolę miałby Kamil w horrorze?",
    a: ["To on okazuje się mordercą", "Ten, co ginie pierwszy", "Ten, co przeżywa", "Ten, co mówi „rozdzielmy się”"],
    correct: "To on okazuje się mordercą" },

  { q: "Czy Kamil kiedyś przegrał w grze z dzieckiem?",
    a: ["Tak", "Nie"],
    correct: "Tak" },

  { q: "Czy Kamil kiedyś udawał chorobę, żeby gdzieś nie iść?",
    a: ["Tak", "Nie"],
    correct: "Tak" },

  { q: "Co Kamil zrobiłby, gdyby gęś ukradła mu kanapkę?",
    a: ["Gonił ją przez cały park", "Negocjował", "Oddał jej też picie ze strachu", "Napisał skargę do ratusza"],
    correct: "Gonił ją przez cały park" },

  { q: "Gdyby Kamil był kotem, co zrzucałby ze stołu?",
    a: ["Wszystko, patrząc Ci w oczy", "Szklanki", "Długopisy", "Twój telefon"],
    correct: "Wszystko, patrząc Ci w oczy" },

  { q: "Czy Kamil kiedyś przegrał kłótnię z drzwiami „pchać/ciągnąć”?",
    a: ["Tak", "Nie"],
    correct: "Tak" },

  { q: "Czy Kamil kiedyś śmiał się z własnego żartu, zanim go skończył?",
    a: ["Tak", "Nie"],
    correct: "Tak" },

  { q: "Ile spółgłosek jest w nazwisku „Banasiewicz-Banaszewski”?",
    a: ["13", "11", "12", "14"],
    correct: "13" },

  { q: "Kto jest ulubionym aktorem Kamila?",
    a: ["Adam Sandler", "Jim Carrey", "Ryan Reynolds", "Kevin Hart"],
    correct: "Adam Sandler" },

  { q: "Który film z Adamem Sandlerem Kamil obejrzałby po raz dziesiąty?",
    a: ["50 pierwszych randek", "Duże dzieci", "Klik: I robisz, co chcesz", "Happy Gilmore"],
    correct: "50 pierwszych randek" },

  { q: "Kto jest ulubionym bohaterem Marvela Kamila?",
    a: ["Deadpool", "Spider-Man", "Iron Man", "Thor"],
    correct: "Deadpool" }
  ,

  { q: "Jak nazywa się samica konia?",
    a: ["Krowa", "Klacz", "Koniczka", "Kobyłka"],
    correct: "Klacz" },

  { q: "Ile stopni ma suma kątów w trójkącie?",
    a: ["90", "180", "360", "Zależy od trójkąta"],
    correct: "180" },

  /* =================== BLOK FINAŁOWY (zawsze na końcu, w tej kolejności) =================== */

  { final: true,
    q: "Ankieta: Jak rozpoznać alkoholika? Udzielenie 3 odpowiedzi twierdzących oznacza, że masz problem z alkoholem. Jesteś gotowa?",
    a: ["Tak", "Nie"],
    correct: "Tak",
    runaway: "Nie",
    rightMsg: "To była pierwsza odpowiedź twierdząca 😏" },

  { final: true,
    q: "Czy Kamil chciałby, żebyś zdobyła komplet punktów?",
    a: ["Tak", "Nie"],
    correct: "Tak",
    rightMsg: "Druga odpowiedź twierdząca… 🍷" },

  { final: true,
    q: "Czy Kamil zrobił ten quiz tylko po to, żeby zobaczyć, jak dobrze go znasz?",
    a: ["Tak", "Nie"],
    correct: "Tak",
    rightMsg: "Trzecia odpowiedź twierdząca. No to mamy problem 🍻😂" },

  { final: true,
    q: "Czy Kamil wkurzy się, gdy nie zdobędziesz maksa?",
    a: ["Tak", "Nie"],
    correct: "Tak" },

  { final: true,
    q: "Czy Kamil i tak Ci wybaczy?",
    a: ["Tak", "Nie"],
    correct: "Tak" },

  { final: true,
    q: "Czy następne pytanie będzie najważniejsze w całym quizie?",
    a: ["Tak", "Nie"],
    correct: "Tak" },

  { final: true,
    q: "Ile wynosi 0! (zero silnia)?",
    a: ["0", "1", "Nieskończoność", "Nie istnieje"],
    correct: "1" },

  { final: true,
    q: "Skoro jesteśmy przy 1… Ile spotkań z Kamilem chciałabyś na początek?",
    a: ["Ta jedna wystarczy", "Nie dam mu wyjść z dzisiejszego spotkania", "Więcej niż raz", "1, ale trwające 3 dni"],
    correct: "*" },

  { final: true,
    q: "Czy uśmiechnęłaś się chociaż raz podczas tego quizu?",
    a: ["Tak", "Jeszcze jak", "Zdecydowanie", "Oczywiście"],
    correct: "*",
    rightMsg: "Tak też myślałem 😏" }
];

/* =========================================================
   CENNIK WYBACZEŃ – pokazuje się na końcu, gdy ktoś zdobędzie
   mniej niż 50% punktów. [pozycja, cena]
   ========================================================= */
const CENNIK = [
  ["Zwykłe wybaczenie", "zapraszasz na kebab 🌯"],
  ["Wybacz i zapomnij", "list z przeprosinami napisany ręcznie ✍️"],
  ["Nie blokuj", "herbata zrobiona przez Ciebie i podana z uśmiechem 🍵"],
  ["Odblokuj", "buziak w policzek + czekolada + „już nigdy” (do następnego razu) 🍫"],
  ["Nie patrz na mnie z pogardą", "szop pracz 🦝"],
  ["Całkowite przebaczenie", "5 000 zł + wycieczka do Chorwacji na min. 7 dni all excuse me 🏖️"],
];
