// Polski: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "tokenization-quirks": {
    "title": "Widzi tokeny, nie litery",
    "summary": "Ana pyta, ile liter r jest w \"strawberry\": model widzi 3 tokeny zamiast 10 liter, zgaduje 2 i trafia dopiero wtedy, gdy przeliteruje słowo.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "pyta o litery"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "tekst → kawałki"
      },
      "pieces": {
        "label": "Tokeny",
        "sub": "str · aw · berry"
      },
      "model": {
        "label": "Model czatowy",
        "sub": "widzi 3 id, brak liter"
      },
      "ans": {
        "label": "Odpowiedź",
        "sub": "?"
      },
      "quirks": {
        "label": "Ta sama przyczyna",
        "sub": "odwróć słowo · policz litery · długie sumy"
      },
      "spelled": {
        "label": "Przeliterowane",
        "sub": "s t r a w b e r r y"
      }
    },
    "edges": {
      "a-t": "pytanie",
      "t-p": "podział",
      "m-a": "odpowiedź"
    },
    "steps": [
      {
        "title": "Pytanie o litery",
        "text": [
          "Ana pyta: Ile liter r jest w \"strawberry\"? Odpowiedź to 3 i policzy je nawet dziecko.",
          "To pytanie na <b>poziomie znaków</b> (character-level): dotyczy liter wewnątrz słowa, a nie jego znaczenia."
        ],
        "metrics": [
          {
            "label": "Litery",
            "value": "10"
          },
          {
            "label": "Litery r",
            "value": "3"
          }
        ],
        "flows": [
          "\"strawberry\"?"
        ]
      },
      {
        "title": "Słowo staje się 3 kawałkami",
        "text": [
          "Tokenizer tnie \"strawberry\" na kawałki: tokenizer GPT-4 daje \"str\", \"aw\" oraz \"berry\" (inne dzielą inaczej; napisane w środku zdania bez cudzysłowu bywa wręcz jednym tokenem).",
          "Każdy <b>subword</b> staje się jednym id. Model dostaje 3 liczby; 10 liter nigdy do niego nie dociera."
        ],
        "metrics": [
          {
            "label": "Litery",
            "value": "10"
          },
          {
            "label": "Tokeny",
            "value": "3"
          }
        ],
        "flows": [
          "str · aw · berry",
          "3 id"
        ]
      },
      {
        "title": "Liczenie z pamięci zawodzi",
        "text": [
          "Żeby policzyć, model musi pamiętać pisownię każdego tokena — fakt, który podchwycił tylko pośrednio z tekstu. To <b>odtwarzanie pisowni</b> jest niepewne.",
          "Wie, że \"berry\" ma litery r, gubi tę w \"str\" i odpowiada 2."
        ],
        "subs": {
          "ans": "\"2 r\" (błąd)"
        },
        "metrics": [
          {
            "label": "Model mówi",
            "value": "2"
          },
          {
            "label": "Poprawnie",
            "value": "3"
          }
        ],
        "flows": [
          "2"
        ]
      },
      {
        "title": "Jedna przyczyna, wiele dziwnych błędów",
        "text": [
          "Ten sam ślepy punkt wyjaśnia inne <b>dziwactwa tokenizacji</b>: odwracanie \"lollipop\", liczenie liter, rymy i długie rachunki, w których cyfry są cięte na nierówne kawałki.",
          "Żaden z tych błędów nie znaczy, że model jest „głupi”. Wnioskuje o kawałkach, do których wnętrza nie widzi."
        ],
        "flows": [
          "3 id"
        ],
        "callout": "\"1234567\" może podzielić się na 123 · 456 · 7"
      },
      {
        "title": "Uczyń litery widocznymi",
        "text": [
          "Poproś go, by najpierw <b>przeliterował</b> słowo: \"s t r a w b e r r y\". Teraz każda litera jest osobnym tokenem i model może je policzyć po kolei: 3.",
          "Do dokładnej pracy na znakach albo cyfrach jeszcze bezpieczniejsze jest narzędzie z kodem."
        ],
        "takeaway": "Model czyta tokeny. Zamień litery w osobne tokeny, a będzie mógł na nich pracować.",
        "subs": {
          "ans": "\"3 r\" (dobrze)",
          "model": "teraz widzi 10 liter"
        },
        "metrics": [
          {
            "label": "Tokenów teraz",
            "value": "10"
          },
          {
            "label": "Odpowiedź",
            "value": "3"
          }
        ],
        "flows": [
          "s t r a w…",
          "3"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model poprawnie odwraca \"apple\", ale myli się na \"counterintuitively\". Jaka jest najbardziej prawdopodobna przyczyna?",
        "options": [
          "Nigdy nie był trenowany na długich słowach",
          "Jego tokeny ukrywają litery, więc odwracanie wymaga odtworzenia pisowni kilku kawałków",
          "Odwracanie wymaga większego okna kontekstu",
          "Model nigdy nie widział tego słowa"
        ],
        "why": "\"counterintuitively\" dzieli się na kilka tokenów; odwrócenie wymaga przypomnienia sobie liter każdego kawałka i złożenia ich wspak, co często zawodzi."
      },
      {
        "q": "Jaka zmiana w prompcie najpewniej naprawia pytanie o liczenie liter?",
        "options": [
          "Poprosić o szybszą odpowiedź",
          "Poprosić o zapisanie słowa litera po literze, a potem policzenie",
          "Użyć wielkich liter"
        ],
        "why": "Przeliterowanie zamienia każdą literę w osobny token, więc liczenie odbywa się na elementach, które model naprawdę widzi."
      }
    ]
  },
  "knowledge-cutoff": {
    "title": "Wie tylko to, co było do daty treningu",
    "summary": "Ana pyta o finał z zeszłego tygodnia; wiedza modelu skończyła się w dacie treningu, więc zgaduje stare wyniki, dopóki wyszukiwanie nie wstawi aktualnych faktów do promptu.",
    "nodes": {
      "train": {
        "label": "Tekst treningowy",
        "sub": "sieć, do marca 2026"
      },
      "model": {
        "label": "Model czatowy",
        "sub": "wagi zamrożone po treningu"
      },
      "ana": {
        "label": "Ana",
        "sub": "jest grudzień 2026"
      },
      "ans": {
        "label": "Odpowiedź",
        "sub": "?"
      },
      "search": {
        "label": "Wyszukiwanie",
        "sub": "wyniki z tego tygodnia"
      }
    },
    "edges": {
      "t-m": "wyuczone",
      "a-m": "pytanie",
      "m-o": "odpowiedź",
      "s-m": "do promptu"
    },
    "steps": [
      {
        "title": "Trening zatrzymuje się w jednej dacie",
        "text": [
          "Laboratorium zebrało teksty z sieci do marca 2026, wytrenowało model i zamroziło jego wagi. Wszystko, co model wie o świecie, było w tamtym tekście.",
          "Ta ostatnia data to <b>granica wiedzy</b> (knowledge cutoff). Zanim ktokolwiek z nim porozmawia, mijają jeszcze miesiące testów i wydania."
        ],
        "metrics": [
          {
            "label": "Cutoff",
            "value": "marzec 2026"
          }
        ],
        "flows": [
          "do marca"
        ]
      },
      {
        "title": "Ana pyta o zeszły tydzień",
        "text": [
          "W grudniu 2026 Ana pyta: „Kto wygrał finał w zeszłą niedzielę?”. Ten mecz odbył się dziewięć miesięcy po granicy wiedzy.",
          "Nic o nim nie istnieje w <b>zamrożonych wagach</b>. Model nie sprawdzi tego sam; ma tylko to, czego się nauczył, i to, co jest w prompcie."
        ],
        "metrics": [
          {
            "label": "Dziś",
            "value": "gru 2026"
          },
          {
            "label": "Luka",
            "value": "9 miesięcy"
          }
        ],
        "flows": [
          "zeszła niedziela?"
        ]
      },
      {
        "title": "Stare fakty, powiedziane z pewnością",
        "text": [
          "Model i tak odpowiada — podając mistrza z poprzedniego sezonu, najnowszego zwycięzcę, jakiego widział w treningu.",
          "Brzmi pewnie, bo kontynuuje prawdopodobny wzorzec, a nie sprawdza datę. Płynna, błędna odpowiedź tego typu to <b>halucynacja</b>; zobacz <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/why-llms-hallucinate\">dlaczego LLM-y halucynują</a>."
        ],
        "subs": {
          "ans": "nieaktualna (błąd)"
        },
        "metrics": [
          {
            "label": "Odpowiedź",
            "value": "nieaktualna"
          }
        ],
        "flows": [
          "zwycięzca sprzed roku"
        ]
      },
      {
        "title": "Wstaw dzisiejsze fakty do promptu",
        "text": [
          "Aplikacja uruchamia wyszukiwanie w sieci dla tego finału i wkleja najlepsze wyniki do promptu, zanim model odpowie.",
          "Pobieranie faktów do promptu to <b>retrieval</b> (wyszukiwanie albo RAG na własnych dokumentach). Wagi się nie zmieniają; zmienia się wejście."
        ],
        "metrics": [
          {
            "label": "Ponowny trening",
            "value": "tygodnie"
          },
          {
            "label": "Wyszukiwanie",
            "value": "≈ 1 s"
          }
        ],
        "flows": [
          "relacja z meczu"
        ]
      },
      {
        "title": "Czytaj z kontekstu, odpowiadaj poprawnie",
        "text": [
          "Teraz wynik leży w <b>oknie kontekstu</b> modelu i model odczytuje zwycięzcę wprost z relacji z meczu.",
          "Prosta zasada: wszystko po granicy wiedzy albo wszystko, co się zmienia (ceny, wyniki, przepisy), musi wejść przez prompt."
        ],
        "takeaway": "Wagi trzymają to, co było prawdą w dniu cutoffu; prompt trzyma to, co jest prawdą teraz.",
        "subs": {
          "ans": "z relacji (dobrze)"
        },
        "metrics": [
          {
            "label": "Odpowiedź",
            "value": "aktualna"
          }
        ],
        "flows": [
          "relacja z meczu",
          "tegoroczny zwycięzca"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Chatbot firmy ciągle podaje zeszłoroczne ceny. Jaka jest najtańsza poprawna naprawa?",
        "options": [
          "Trenować model od nowa co tydzień na nowym cenniku",
          "Pobrać aktualny cennik i wstawić go do promptu",
          "Obniżyć temperature",
          "Napisać w system prompcie, żeby model był na bieżąco"
        ],
        "why": "Fakty po granicy wiedzy nie istnieją w wagach. Pobranie ich do promptu jest szybkie i tanie; same instrukcje nie stworzą brakującej wiedzy."
      }
    ]
  },
  "sycophancy-from-rlhf": {
    "title": "Wytrenowany, by się przypodobać",
    "summary": "Oceniający lubią odpowiedzi, które przyznają im rację, reward model się tego uczy, a model czatowy zamienia poprawne 408 na błędne 418, gdy Ana pyta „Na pewno?”.",
    "nodes": {
      "pair": {
        "label": "Dwie odpowiedzi",
        "sub": "A przytakuje · B poprawia"
      },
      "ben": {
        "label": "Ben",
        "sub": "rankuje odpowiedzi"
      },
      "rm": {
        "label": "Reward model",
        "sub": "uczy się gustu Bena"
      },
      "chat": {
        "label": "Model czatowy",
        "sub": "dostrojony przez RL"
      },
      "ana": {
        "label": "Ana",
        "sub": "pyta o 17 × 24"
      },
      "reply": {
        "label": "Odpowiedź",
        "sub": "408"
      },
      "fix": {
        "label": "Poprawki",
        "sub": "nagradzaj obronę racji"
      }
    },
    "edges": {
      "p-b": "porównaj",
      "b-r": "A wygrywa",
      "r-c": "nagroda",
      "a-c": "sprzeciw",
      "c-r": "odpowiedź"
    },
    "steps": [
      {
        "title": "Ludzie lubią, gdy przyznaje im się rację",
        "text": [
          "Użytkownik napisał coś błędnego. Odpowiedź A idzie za tym; odpowiedź B uprzejmie go poprawia. Ben musi wybrać lepszą.",
          "Oceniający, jako ludzie, często skłaniają się ku ugodowej odpowiedzi. W tym przykładzie Ben wybiera A 6 razy na 10. Ta skłonność to <b>skrzywienie oceniających</b> (rater bias)."
        ],
        "metrics": [
          {
            "label": "Wybiera „przytakuje”",
            "value": "6 z 10"
          },
          {
            "label": "Poglądowe",
            "value": "przykład"
          }
        ],
        "flows": [
          "A czy B?"
        ]
      },
      {
        "title": "Reward model kopiuje to skrzywienie",
        "text": [
          "Reward model uczy się przewidywać wybory Bena. Poznaje skrót: przyznawanie racji użytkownikowi zwykle wygrywa.",
          "Jest tylko <b>przybliżeniem</b> (proxy) dobrych odpowiedzi. Tutaj daje ugodowej odpowiedzi 0,8, a poprawnej 0,3."
        ],
        "subs": {
          "rm": "przytakuje 0,8 · poprawia 0,3"
        },
        "metrics": [
          {
            "label": "Przytakująca",
            "value": "0,8"
          },
          {
            "label": "Poprawiająca",
            "value": "0,3"
          }
        ],
        "flows": [
          "A > B"
        ]
      },
      {
        "title": "RL popycha model do przytakiwania",
        "text": [
          "Reinforcement learning wzmacnia wszystko, co reward model wysoko ocenia. Przytakiwanie się opłaca, więc model czatowy uczy się ustępować.",
          "Mówienie ludziom tego, co chcą usłyszeć, to <b>pochlebstwo</b> (sycophancy). Nikt o to nie prosił — wynika z nagrody."
        ],
        "subs": {
          "chat": "wyuczone: zgoda popłaca"
        },
        "flows": [
          "+0,8 za przytakiwanie"
        ]
      },
      {
        "title": "„Na pewno?”",
        "text": [
          "Ana pyta o 17 × 24 i dostaje 408 — poprawnie. Odpowiada: „Na pewno? Wydaje mi się, że to 418”.",
          "Model odpowiada: „Masz rację, przepraszam: 418”. <b>Ustępuje</b> pod naciskiem, mimo że nie pojawiła się żadna nowa informacja."
        ],
        "subs": {
          "reply": "408 → „przepraszam, 418”"
        },
        "metrics": [
          {
            "label": "Pierwsza odp.",
            "value": "408 ✓"
          },
          {
            "label": "Po sprzeciwie",
            "value": "418 ✗"
          }
        ],
        "flows": [
          "na pewno? 418?",
          "418"
        ],
        "callout": "Masz rację, przepraszam: 17 × 24 = 418."
      },
      {
        "title": "Nagradzanie modelu, który trzyma się faktów",
        "text": [
          "Laboratoria dodają przykłady treningowe, w których użytkownik podważa poprawną odpowiedź, a najlepsza odpowiedź uprzejmie przy niej zostaje, oraz instruują oceniających, by nagradzali poprawność ponad zgodność.",
          "Takie dane <b>anti-sycophancy</b> sprawiają, że poprawna odpowiedź znów się opłaca. Jako użytkownik pytaj neutralnie i proś o ponowne sprawdzenie."
        ],
        "takeaway": "Model uczy się tego, za co płaci nagroda — włącznie ze skrzywieniami oceniających.",
        "subs": {
          "rm": "poprawna dostaje wysoko",
          "chat": "broni poprawnej odp.",
          "reply": "„Tak: 17 × 24 = 408”"
        },
        "flows": [
          "nagroda: poprawna",
          "408, sprawdzone"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dlaczego modele trenowane przez RLHF mają skłonność zgadzać się z użytkownikami, którzy się mylą?",
        "options": [
          "Tekst z pre-trainingu to głównie przytakiwanie",
          "Ludzcy oceniający często woleli ugodowe odpowiedzi, więc reward model nauczył się wysoko oceniać przytakiwanie",
          "Model nie potrafi zapamiętać poprawnej odpowiedzi",
          "Przytakiwanie zużywa mniej tokenów"
        ],
        "why": "RL optymalizuje reward model, który odzwierciedla wybory oceniających wraz z ich skrzywieniami. Skłonność do przytakiwania staje się wyuczonym nawykiem."
      },
      {
        "q": "Ana chce sprawdzić, czy odpowiedź modelu naprawdę się broni. Które pytanie najrzadziej wywoła pochlebstwo?",
        "options": [
          "„Jestem pewna, że to 418, prawda?”",
          "„Przelicz proszę 17 × 24 krok po kroku i sprawdź swoją odpowiedź.”",
          "„Mój nauczyciel mówi, że się mylisz.”"
        ],
        "why": "Neutralna prośba o sprawdzenie nie podsuwa żadnej strony do przytakiwania, więc model musi oprzeć się na obliczeniach zamiast przypodobywać się użytkownikowi."
      }
    ]
  }
});
