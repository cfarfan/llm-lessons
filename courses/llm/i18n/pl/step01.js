// Polski: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "neuron-weighted-sum": {
    "title": "Jeden neuron: mnóż, dodaj, zegnij",
    "summary": "Prosty neuron z 3 wejściami i 4 własnymi liczbami: policzysz każdą sumę w pamięci i zobaczysz, czym są waga i bias.",
    "nodes": {
      "i1": {
        "label": "Wejście 1",
        "sub": "x₁ = 2"
      },
      "i2": {
        "label": "Wejście 2",
        "sub": "x₂ = 1"
      },
      "i3": {
        "label": "Wejście 3",
        "sub": "x₃ = 3"
      },
      "sum": {
        "label": "Suma ważona",
        "sub": "wejścia × wagi"
      },
      "relu": {
        "label": "ReLU",
        "sub": "max(0, z)"
      },
      "out": {
        "label": "Wyjście",
        "sub": "?"
      }
    },
    "edges": {
      "i1-s": "2",
      "i2-s": "1",
      "i3-s": "3"
    },
    "steps": [
      {
        "title": "Wchodzą trzy liczby",
        "text": [
          "Każda sieć neuronowa, w tym model 7B, jest zbudowana z jednej małej części: <b>neuronu</b>.",
          "Ten dostaje trzy liczby: 2, 1 i 3. Jego zadanie to zamienić je w jedną liczbę."
        ],
        "metrics": [
          {
            "label": "Wejścia",
            "value": "2, 1, 3"
          }
        ],
        "flows": [
          "2",
          "1",
          "3"
        ]
      },
      {
        "title": "Pomnóż każdą przez jej wagę",
        "text": [
          "Każde wejście ma <b>wagę</b> określającą, jak bardzo się liczy: 0,5, −1 i 0,25. Ujemna waga ciągnie wynik w dół.",
          "2 × 0,5 = 1, 1 × −1 = −1, 3 × 0,25 = 0,75."
        ],
        "subs": {
          "sum": "1 − 1 + 0,75"
        },
        "labels": {
          "i1-s": "× 0,5",
          "i2-s": "× −1",
          "i3-s": "× 0,25"
        },
        "metrics": [
          {
            "label": "Wagi",
            "value": "0,5, −1, 0,25"
          }
        ],
        "flows": [
          "1",
          "−1",
          "0,75"
        ]
      },
      {
        "title": "Dodaj je oraz bias",
        "text": [
          "Dodaj trzy iloczyny, a potem jeszcze jedną własną liczbę neuronu — <b>bias</b> (tu 0,5). Przesuwa on wynik w górę lub w dół niezależnie od wejść.",
          "1 − 1 + 0,75 + 0,5 = 1,25."
        ],
        "subs": {
          "sum": "1 − 1 + 0,75 + 0,5 = 1,25"
        },
        "metrics": [
          {
            "label": "Bias",
            "value": "0,5"
          },
          {
            "label": "Suma",
            "value": "1,25"
          }
        ]
      },
      {
        "title": "Zegnij: ujemne stają się zerem",
        "text": [
          "Na koniec <b>aktywacja</b> zgina wynik. Najpopularniejsza, ReLU, przepuszcza liczby dodatnie, a ujemne zamienia na 0.",
          "1,25 jest dodatnie, więc przechodzi. Neuron zwraca 1,25: „odpala”."
        ],
        "takeaway": "Neuron: pomnóż, dodaj, zegnij.",
        "subs": {
          "out": "1,25"
        },
        "metrics": [
          {
            "label": "Wyjście",
            "value": "1,25"
          }
        ],
        "flows": [
          "1,25",
          "1,25"
        ]
      },
      {
        "title": "Inne wejścia: neuron milczy",
        "text": [
          "Teraz wejścia to 0, 3 i 1. 0 − 3 + 0,25 + 0,5 = −2,25. ReLU zamienia to na 0.",
          "Neuron pozostaje <b>cichy</b>: to nie jest wzorzec, którego szuka. Neuron to malutki detektor."
        ],
        "subs": {
          "i1": "x₁ = 0",
          "i2": "x₂ = 3",
          "i3": "x₃ = 1",
          "sum": "0 − 3 + 0,25 + 0,5 = −2,25",
          "out": "0"
        },
        "metrics": [
          {
            "label": "Suma",
            "value": "−2,25"
          },
          {
            "label": "Wyjście",
            "value": "0"
          }
        ],
        "flows": [
          "−3",
          "−2,25",
          "0"
        ]
      },
      {
        "title": "Uczenie oznacza zmianę tych 4 liczb",
        "text": [
          "Ten neuron ma 4 <b>parametry</b>: 3 wagi i 1 bias. Zmień jeden, a zacznie wykrywać coś innego: ustaw wagę 2 na 0, a wejścia 0, 3, 1 dadzą teraz 0,75.",
          "Trening dobiera te liczby. Model 7B ma ich 7 miliardów."
        ],
        "takeaway": "Wagi i biasy to parametry; trening zmienia tylko je.",
        "subs": {
          "sum": "0 + 0 + 0,25 + 0,5 = 0,75",
          "out": "0,75"
        },
        "labels": {
          "i2-s": "× 0"
        },
        "metrics": [
          {
            "label": "Ten neuron",
            "value": "4 parametry"
          },
          {
            "label": "Model 7B",
            "value": "7 miliardów"
          }
        ],
        "flows": [
          "0",
          "0,75",
          "0,75"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Neuron ma wagi 1 i 2, bias −4 oraz ReLU. Wejścia to 1 i 1. Co zwróci?",
        "options": [
          "−1",
          "0",
          "3",
          "7"
        ],
        "why": "1 × 1 + 1 × 2 − 4 = −1. ReLU zamienia każdą ujemną sumę na 0, więc neuron zwraca 0."
      },
      {
        "q": "Na co bias pozwala neuronowi, czego same wagi nie potrafią?",
        "options": [
          "Przesunąć wyjście w górę lub w dół nawet wtedy, gdy każde wejście wynosi 0",
          "Zapamiętać poprzednie wejście",
          "Sprawić, by wyjście było zawsze dodatnie",
          "Wybrać, które wejścia odczytać"
        ],
        "why": "Gdy wszystkie wejścia to 0, suma ważona wynosi 0 niezależnie od wag. Bias przesuwa próg, od którego neuron zaczyna odpalać."
      }
    ]
  },
  "layers-and-activations": {
    "title": "Warstwy układają neurony",
    "summary": "Sieć o 41 parametrach czyta krótkie recenzje i uczy się, że „not” odwraca „great” i „bad” — czego nie potrafi żadna pojedyncza warstwa zwykłych sum.",
    "nodes": {
      "in": {
        "label": "Recenzja",
        "sub": "not=1 · great=1 · bad=0"
      },
      "l1": {
        "label": "Warstwa 1",
        "sub": "4 neurony"
      },
      "l2": {
        "label": "Warstwa 2",
        "sub": "4 neurony"
      },
      "out": {
        "label": "Wyjście",
        "sub": "1 neuron"
      },
      "rule": {
        "label": "Same zwykłe sumy",
        "sub": "×2 potem ×3 to ×6: stos nic nie daje"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Neurony obok siebie tworzą warstwę",
        "text": [
          "Recenzja zamienia się w 3 liczby: czy zawiera „not”, „great”, „bad”? Cztery neurony czytają te same 3 liczby, każdy z własnymi wagami.",
          "Obok siebie tworzą <b>warstwę</b>: 3 liczby na wejściu, 4 na wyjściu. 3 × 4 wagi + 4 biasy = 16 parametrów."
        ],
        "subs": {
          "l1": "4 neurony · 16 param."
        },
        "metrics": [
          {
            "label": "Warstwa 1",
            "value": "16 parametrów"
          }
        ],
        "flows": [
          "3 liczby"
        ],
        "callout": "\"not great\""
      },
      {
        "title": "Następna warstwa czyta poprzednią",
        "text": [
          "Warstwa 2 czyta 4 liczby z warstwy 1, a nie samą recenzję. Załóżmy, że jeden neuron warstwy 1 odpala na „great”, a drugi na „not”. Neuron warstwy 2 może odpalać tylko wtedy, gdy oba się włączą: „not great”.",
          "Warstwy między wejściem a wyjściem to <b>warstwy ukryte</b>: cechy zbudowane z cech."
        ],
        "subs": {
          "l2": "4 neurony · 20 param."
        },
        "metrics": [
          {
            "label": "Warstwa 2",
            "value": "4 × 4 + 4 = 20"
          }
        ],
        "flows": [
          "4 liczby"
        ],
        "callout": "odpala na \"not\" ORAZ \"great\""
      },
      {
        "title": "Od wejścia do wyjścia w jednym przejściu",
        "text": [
          "Jeden neuron wyjściowy zamienia te 4 liczby na wynik: 0,1, więc „not great” jest negatywne.",
          "Takie warstwy ustawione jedna za drugą tworzą <b>sieć</b>. Nasza ma 16 + 20 + 5 = 41 parametrów."
        ],
        "subs": {
          "out": "wynik 0,1 · negatywna"
        },
        "metrics": [
          {
            "label": "Parametry",
            "value": "41"
          },
          {
            "label": "\"not great\"",
            "value": "0,1"
          }
        ],
        "flows": [
          "not great",
          "4 liczby",
          "0,1"
        ]
      },
      {
        "title": "Bez nieliniowości warstwy się zapadają",
        "text": [
          "Bez zgięcia każda warstwa to tylko mnożenie i dodawanie. Pomnóż przez 2, potem przez 3: to jedno mnożenie przez 6. Dowolny stos takich warstw równa się jednej warstwie.",
          "Jedna warstwa <b>liniowa</b> nie nauczy się „not”: „great” musi mieć wysoki wynik, ale „not great” niski; „bad” niski, ale „not bad” wysoki. Waga dla „not” musiałaby być ujemna i dodatnia naraz."
        ],
        "subs": {
          "out": "\"not bad\" też dało 0,1"
        },
        "metrics": [
          {
            "label": "Warstwy bez ReLU",
            "value": "= 1 warstwa"
          }
        ]
      },
      {
        "title": "Z nieliniowością głębia się opłaca",
        "text": [
          "Wstaw ReLU po każdym neuronie, a każda warstwa może włączać i wyłączać cechy, więc układanie ich buduje prawdziwe reguły. „not bad” dostaje teraz 0,9.",
          "Wiele warstw jedna za drugą to <b>deep learning</b>. Nasz model 7B układa 32 wielkie warstwy."
        ],
        "takeaway": "Warstwy budują cechy z cech, ale tylko z nieliniowością pomiędzy nimi.",
        "subs": {
          "out": "\"not bad\" 0,9 · pozytywna",
          "rule": "z ReLU między warstwami każda dodaje nowe kształty"
        },
        "metrics": [
          {
            "label": "\"not great\"",
            "value": "0,1"
          },
          {
            "label": "\"not bad\"",
            "value": "0,9"
          }
        ],
        "flows": [
          "not bad",
          "ReLU",
          "0,9"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ktoś z zespołu układa 10 warstw, ale zapomina o każdej funkcji aktywacji. Co dostaje?",
        "options": [
          "Sieć 10 razy mądrzejszą niż jedna warstwa",
          "Coś o możliwościach nie większych niż pojedyncza warstwa",
          "Sieć, której w ogóle nie da się trenować",
          "Sieć, która zwraca tylko 0"
        ],
        "why": "Mnożenie i dodawanie po mnożeniu i dodawaniu to wciąż jedno mnożenie i dodawanie. Bez zgięcia między nimi warstwy zapadają się w jedną."
      },
      {
        "q": "Warstwa ma 10 wejść i 5 neuronów. Ile ma parametrów?",
        "options": [
          "15",
          "50",
          "55",
          "60"
        ],
        "why": "Każdy z 5 neuronów ma 10 wag i 1 bias: 5 × 10 + 5 = 55."
      }
    ]
  },
  "loss-and-gradient-descent": {
    "title": "Strata i krok w dół",
    "summary": "Model z jedną wagą zgaduje 6, gdy odpowiedź to 10. Zmierz, jak bardzo się myli, sprawdź kierunek obrotu wagi i zrób mały krok.",
    "nodes": {
      "x": {
        "label": "Wejście",
        "sub": "x = 2"
      },
      "m": {
        "label": "Model",
        "sub": "strzał = w × x · w = 3"
      },
      "g": {
        "label": "Strzał",
        "sub": "6"
      },
      "t": {
        "label": "Prawdziwa odp.",
        "sub": "10"
      },
      "loss": {
        "label": "Strata",
        "sub": "(6 − 10)² = 16"
      },
      "grad": {
        "label": "Gradient",
        "sub": "nachylenie straty wzgl. w"
      }
    },
    "edges": {
      "l-gr": "nachylenie",
      "gr-m": "koryguj w"
    },
    "steps": [
      {
        "title": "Strzał i poprawna odpowiedź",
        "text": [
          "Najmniejszy możliwy model: jedna waga, w = 3. Mnoży wejście przez w. Dla x = 2 zgaduje 6.",
          "Przykład treningowy mówi, że odpowiedź to 10. Ta znana poprawna odpowiedź to <b>cel</b> (target)."
        ],
        "metrics": [
          {
            "label": "Strzał",
            "value": "6"
          },
          {
            "label": "Cel",
            "value": "10"
          }
        ],
        "flows": [
          "2",
          "6"
        ]
      },
      {
        "title": "Strata: jedna liczba mówiąca „jak bardzo źle”",
        "text": [
          "Odejmij i podnieś do kwadratu: (6 − 10)² = 16. Ta liczba to <b>strata</b> (loss). Zero oznacza ideał; im więcej, tym gorzej.",
          "Kwadrat sprawia, że każda pomyłka jest dodatnia, a duże pomyłki są karane mocniej."
        ],
        "metrics": [
          {
            "label": "Strata",
            "value": "16"
          }
        ],
        "flows": [
          "6",
          "10"
        ]
      },
      {
        "title": "Którędy w dół?",
        "text": [
          "<b>Gradient</b> to nachylenie straty przy zmianie w. Tutaj wynosi −16: lekkie zwiększenie w zmniejsza stratę około 16 razy bardziej.",
          "Gradient wskazuje pod górę, więc robimy krok w przeciwną stronę."
        ],
        "subs": {
          "grad": "nachylenie = −16 · zwiększ w"
        },
        "metrics": [
          {
            "label": "Strata",
            "value": "16"
          },
          {
            "label": "Gradient",
            "value": "−16"
          }
        ],
        "flows": [
          "−16"
        ],
        "callout": "nachylenie = 4 × (2w − 10) = −16"
      },
      {
        "title": "Mały krok w dół",
        "text": [
          "Nowe w = stare w − <b>learning rate</b> × gradient. Przy współczynniku 0,1: 3 − 0,1 × (−16) = 4,6.",
          "Teraz strzał to 9,2, a strata to (9,2 − 10)² = 0,64. Jeden krok obniżył ją z 16 do 0,64."
        ],
        "takeaway": "Krocz przeciwnie do gradientu, po troszku.",
        "subs": {
          "m": "strzał = w × x · w = 4,6",
          "g": "9,2",
          "loss": "(9,2 − 10)² = 0,64"
        },
        "metrics": [
          {
            "label": "Learning rate",
            "value": "0,1"
          },
          {
            "label": "Strata",
            "value": "16 → 0,64"
          }
        ],
        "flows": [
          "w = 4,6",
          "9,2"
        ]
      },
      {
        "title": "Zbyt duży krok przestrzela",
        "text": [
          "Wróć do w = 3 i użyj współczynnika 0,3: 3 + 0,3 × 16 = 7,8. Strzał skacze do 15,6.",
          "Strata to (15,6 − 10)² = 31,36 — gorzej niż na starcie. Przeskoczenie dna to <b>przestrzelenie</b> (overshooting)."
        ],
        "subs": {
          "m": "strzał = w × x · w = 7,8",
          "g": "15,6",
          "loss": "(15,6 − 10)² = 31,36"
        },
        "metrics": [
          {
            "label": "Learning rate",
            "value": "0,3"
          },
          {
            "label": "Strata",
            "value": "16 → 31,36"
          }
        ],
        "flows": [
          "w = 7,8",
          "15,6"
        ]
      },
      {
        "title": "Powtórz: gradient descent",
        "text": [
          "Wróćmy do współczynnika 0,1 i w = 4,6. Kolejny gradient: −3,2, więc w = 4,92, strzał 9,84, strata 0,03. Każdy krok ją zmniejsza.",
          "Zgadnij, zmierz, zrób krok, powtórz: <b>gradient descent</b>. Trening modelu 7B to ta sama pętla z 7 miliardami pokręteł kręconych naraz. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/neural-net-gradient-descent\">Ujęcie z kursu FDE</a>."
        ],
        "takeaway": "Trening = zmierz stratę, idź w dół gradientu, powtórz.",
        "subs": {
          "m": "strzał = w × x · w = 4,92",
          "g": "9,84",
          "loss": "(9,84 − 10)² ≈ 0,03",
          "grad": "nachylenie = −3,2"
        },
        "metrics": [
          {
            "label": "Strata",
            "value": "16 → 0,64 → 0,03"
          }
        ],
        "flows": [
          "9,84",
          "strata",
          "−3,2",
          "w = 4,92"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Strata treningowa skacze w górę i w dół oraz rośnie zamiast spadać. Co jest najbardziej prawdopodobną pierwszą poprawką?",
        "options": [
          "Zwiększyć learning rate, żeby szybciej uciec",
          "Zmniejszyć learning rate",
          "Usunąć funkcję straty",
          "Dodać więcej warstw"
        ],
        "why": "Skacząca i rosnąca strata to klasyczne przestrzelenie: każdy krok przeskakuje dno. Mniejsze kroki to naprawiają."
      },
      {
        "q": "Gradient dla wagi wynosi +5. W którą stronę gradient descent powinien ją przesunąć?",
        "options": [
          "W górę, zgodnie z gradientem",
          "W dół, przeciwnie do gradientu",
          "Zostawić ją, bo gradient jest dodatni",
          "Ustawić ją na 5"
        ],
        "why": "Gradient wskazuje pod górę: zwiększenie wagi zwiększyłoby stratę. Gradient descent robi krok w przeciwną stronę."
      }
    ]
  },
  "backpropagation": {
    "title": "Backprop: wina płynie wstecz",
    "summary": "Prosta dwuwarstwowa sieć zwraca 6 zamiast 10. Jedno przejście wstecz przydziela każdej wadze jej udział w winie, używając tylko liczb z przejścia w przód.",
    "nodes": {
      "x": {
        "label": "Wejście",
        "sub": "x = 2"
      },
      "l1": {
        "label": "Warstwa 1",
        "sub": "h = a × x · a = 1,5"
      },
      "l2": {
        "label": "Warstwa 2",
        "sub": "y = b × h · b = 2"
      },
      "loss": {
        "label": "Strata",
        "sub": "(6 − 10)² = 16"
      },
      "rule": {
        "label": "Reguła łańcuchowa",
        "sub": "wina na wejściu × to, czego waga dotknęła"
      }
    },
    "edges": {
      "x-1": "2",
      "1-2": "3",
      "2-l": "6"
    },
    "steps": [
      {
        "title": "W przód: 2 → 3 → 6",
        "text": [
          "Dwie wagi, a = 1,5 i b = 2. Wejście 2 staje się h = 3, a potem y = 6. Cel to 10, więc strata wynosi 16.",
          "Przepuszczenie liczb od wejścia do straty to <b>forward pass</b>. Zachowaj jego liczby: droga powrotna będzie ich potrzebować."
        ],
        "metrics": [
          {
            "label": "Wyjście",
            "value": "6"
          },
          {
            "label": "Strata",
            "value": "16"
          }
        ],
        "flows": [
          "2",
          "3",
          "6"
        ]
      },
      {
        "title": "Zacznij od straty",
        "text": [
          "Jak zmienia się strata, gdy przesunie się y? Jej <b>pochodna</b> to 2 × (6 − 10) = −8: zwiększ lekko y, a strata spadnie około 8 razy bardziej.",
          "To −8 to wina na wyjściu. Wędruje z powrotem wzdłuż strzałek."
        ],
        "metrics": [
          {
            "label": "Wina w y",
            "value": "−8"
          }
        ],
        "flows": [
          "−8"
        ],
        "callout": "dLoss/dy = 2 × (y − 10) = −8"
      },
      {
        "title": "Warstwa 2 dzieli winę",
        "text": [
          "Waga b mnożyła h = 3, więc jej wina to −8 × 3 = −24. Wina przekazana dalej wstecz do h to −8 × b = −16.",
          "Mnożenie win ogniwo po ogniwie to <b>reguła łańcuchowa</b> (chain rule)."
        ],
        "subs": {
          "l2": "b = 2 · wina −8 × 3 = −24"
        },
        "metrics": [
          {
            "label": "Wina dla b",
            "value": "−24"
          },
          {
            "label": "Wina w h",
            "value": "−16"
          }
        ],
        "flows": [
          "−16"
        ]
      },
      {
        "title": "Warstwa 1 dostaje swoją część",
        "text": [
          "Waga a mnożyła x = 2, więc jej wina to −16 × 2 = −32.",
          "Przesyłanie winy od straty z powrotem do pierwszej warstwy to <b>backpropagation</b>."
        ],
        "subs": {
          "l1": "a = 1,5 · wina −16 × 2 = −32"
        },
        "metrics": [
          {
            "label": "Wina dla a",
            "value": "−32"
          },
          {
            "label": "Wina dla b",
            "value": "−24"
          }
        ]
      },
      {
        "title": "Każda waga robi krok naraz",
        "text": [
          "Przy learning rate 0,01: a = 1,5 + 0,32 = 1,82 oraz b = 2 + 0,24 = 2,24. Teraz y = 2 × 1,82 × 2,24 ≈ 8,15, a strata ≈ 3,41.",
          "Jeden <b>backward pass</b> kosztuje około dwa razy tyle co forward pass i naraz wyznacza winę wszystkich 7 miliardów wag."
        ],
        "takeaway": "W przód po stratę, wstecz po winę każdej wagi, a potem krok wszystkimi naraz.",
        "subs": {
          "l1": "h = a × x · a = 1,82",
          "l2": "y = b × h · b = 2,24",
          "loss": "(8,15 − 10)² ≈ 3,41"
        },
        "labels": {
          "1-2": "3,64",
          "2-l": "8,15"
        },
        "metrics": [
          {
            "label": "Strata",
            "value": "16 → 3,41"
          }
        ],
        "flows": [
          "2",
          "3,64",
          "8,15"
        ]
      }
    ],
    "quiz": [
      {
        "q": "W łańcuchu x → (× a) → h → (× b) → y, jakich liczb potrzebuje backprop, by policzyć winę dla a?",
        "options": [
          "Tylko straty",
          "Winy w y, wagi b oraz wejścia x",
          "Tylko samej wagi a",
          "Winy dla b i niczego więcej"
        ],
        "why": "Reguła łańcuchowa mnoży ogniwo po ogniwie: wina w y × b daje winę w h, a × x daje winę dla a. Dlatego zachowuje się liczby z forward passu."
      },
      {
        "q": "Dlaczego jeden krok treningu kosztuje z grubsza tyle obliczeń co trzy przejścia w przód?",
        "options": [
          "Model uruchamia się trzy razy, żeby głosować",
          "Jedno przejście w przód plus przejście wstecz kosztujące około dwóch",
          "Każda warstwa jest liczona trzy razy dla dokładności",
          "Optymalizator czyta dane treningowe trzy razy"
        ],
        "why": "Backward pass wykonuje około dwa razy więcej pracy niż forward pass (wina zarówno dla wag, jak i wejść każdej warstwy), więc krok to około 1 + 2 = 3."
      }
    ]
  }
});
