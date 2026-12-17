// Polski: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "web-data-cleaning": {
    "title": "Z sieci do danych treningowych",
    "summary": "Laboratorium pobiera 100 stron z sieci i zostawia około 15: filtry języka, jakości i duplikatów wyrzucają większość internetu, zanim model zobaczy choć jeden token.",
    "nodes": {
      "web": {
        "label": "Zrzut sieci",
        "sub": "100 stron"
      },
      "ext": {
        "label": "Ekstrakcja",
        "sub": "HTML → tekst"
      },
      "lang": {
        "label": "Język",
        "sub": "zostaw angielski"
      },
      "qual": {
        "label": "Jakość",
        "sub": "reguły + klasyfikator"
      },
      "dedup": {
        "label": "Deduplikacja",
        "sub": "prawie-kopie out"
      },
      "pii": {
        "label": "Dane osobowe",
        "sub": "e-maile, IP"
      },
      "tok": {
        "label": "Tokenizacja",
        "sub": "tekst → id"
      },
      "out": {
        "label": "Zbiór treningowy",
        "sub": "zostało 15 stron"
      },
      "bin": {
        "label": "Odrzucone",
        "sub": "0 stron"
      }
    },
    "edges": {
      "q-d": "30 stron"
    },
    "steps": [
      {
        "title": "Pobierz, potem usuń HTML",
        "text": [
          "Laboratorium zaczyna od <b>zrzutu sieci</b> (web crawl), takiego jak Common Crawl: miliardów stron zapisanych jako surowy HTML. Prześledź 100 z nich (liczby poglądowe).",
          "Najpierw wyciąga się tekst: menu, reklamy, skrypty i stopki są wycinane."
        ],
        "metrics": [
          {
            "label": "Strony",
            "value": "100"
          }
        ],
        "flows": [
          "100 stron"
        ]
      },
      {
        "title": "Zostaw właściwe języki",
        "text": [
          "Szybki <b>identyfikator języka</b> oznacza każdą stronę. Dla modelu skupionego na angielskim 45 ze 100 stron to inne języki i trafiają na bok."
        ],
        "subs": {
          "lang": "55 angielskich",
          "bin": "45 stron"
        },
        "metrics": [
          {
            "label": "Pozostało stron",
            "value": "55"
          }
        ],
        "flows": [
          "100",
          "45 inne"
        ]
      },
      {
        "title": "Wyrzuć śmieci",
        "text": [
          "Reguły i <b>klasyfikator jakości</b> usuwają spam, listy słów, popsuty tekst i strony będące głównie szablonem. Odpada kolejne 25 stron.",
          "FineWeb pokazał, że ten krok to jedna z największych dźwigni jakości modelu."
        ],
        "subs": {
          "qual": "30 dobrych stron",
          "bin": "70 stron"
        },
        "metrics": [
          {
            "label": "Pozostało stron",
            "value": "30"
          }
        ],
        "flows": [
          "55",
          "25 śmieci"
        ]
      },
      {
        "title": "Usuń niemal identyczne kopie",
        "text": [
          "Ten sam artykuł, licencja czy strona produktu pojawia się na tysiącach witryn. Wykrywanie <b>niemal-duplikatów</b> (MinHash) zostawia jedną kopię. Tutaj połowa z 30 stron to kopie.",
          "Powtarzany tekst marnuje moc obliczeniową i zostaje zapamiętany słowo w słowo."
        ],
        "subs": {
          "dedup": "15 unikalnych stron",
          "bin": "85 stron"
        },
        "metrics": [
          {
            "label": "Pozostało stron",
            "value": "15"
          },
          {
            "label": "Odrzucone",
            "value": "85"
          }
        ],
        "flows": [
          "30",
          "15 kopii"
        ]
      },
      {
        "title": "Zamaskuj dane osobowe",
        "text": [
          "Strony mogą zawierać adresy e-mail i IP. Takie <b>PII</b> (dane osobowe) są zastępowane symbolami zastępczymi, żeby model nie mógł się ich nauczyć i powtarzać."
        ],
        "flows": [
          "15"
        ],
        "callout": "ana@example.com → [EMAIL]"
      },
      {
        "title": "Tokenizacja w skali sieci",
        "text": [
          "Na koniec tekst staje się identyfikatorami tokenów. Na prawdziwą skalę to <b>FineWeb</b>: 96 migawek Common Crawl odfiltrowanych do około 15 bilionów tokenów — tego samego rzędu co ~15 bilionów dla Llama 3."
        ],
        "takeaway": "Większość sieci ląduje w koszu. To, co zostaje, jest czystsze, a nie tylko mniejsze.",
        "metrics": [
          {
            "label": "Zachowano",
            "value": "15 ze 100"
          },
          {
            "label": "FineWeb",
            "value": "~15 bln tokenów"
          }
        ],
        "flows": [
          "tekst",
          "id tokenów"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Jeden przepis kulinarny skopiowano na 2 000 stron w zrzucie sieci. Dlaczego usunąć wszystko poza jedną kopią?",
        "options": [
          "Przepisy są zabronione w danych treningowych",
          "Model zużyłby na niego moc obliczeniową 2 000 razy i miałby skłonność zapamiętać go słowo w słowo",
          "Duplikaty spowalniają tokenizer"
        ],
        "why": "Deduplikacja oszczędza obliczenia i ogranicza zapamiętywanie; zobaczenie tego samego tekstu raz uczy niemal tyle samo, co zobaczenie go 2 000 razy."
      },
      {
        "q": "Laboratorium A trenuje na 2 bilionach niefiltrowanych tokenów, a laboratorium B na 1 bilionie dobrze odfiltrowanych, z tą samą mocą obliczeniową. Które zwykle wypada lepiej?",
        "options": [
          "Laboratorium A: więcej danych zawsze wygrywa",
          "Laboratorium B: filtrowanie jakości zwykle bije surowy rozmiar",
          "Oba osiągają ten sam wynik"
        ],
        "why": "Zbiory takie jak FineWeb pokazują, że staranne filtrowanie i deduplikacja podnoszą wyniki w benchmarkach przy tym samym budżecie treningowym."
      }
    ]
  },
  "next-token-loss": {
    "title": "Jedyna lekcja: zgadnij następny token",
    "summary": "Każdy kolejny token w „The capital of France is Paris” to test oceniany przez −ln prawdopodobieństwa danego mu przez model: 4,6 przy 0,01 i 0,08 przy 0,92.",
    "nodes": {
      "text": {
        "label": "Tekst treningowy",
        "sub": "„The capital of France is Paris”"
      },
      "model": {
        "label": "Model 7B",
        "sub": "w treningu"
      },
      "pred": {
        "label": "Strzał po \" is\"",
        "sub": "p(\" Paris\") = ?"
      },
      "loss": {
        "label": "Strata",
        "sub": "−ln p(prawdziwy token)"
      },
      "all": {
        "label": "Jeden tekst, 5 testów",
        "sub": "The→capital · capital→of · of→France · France→is · is→Paris"
      }
    },
    "edges": {
      "t-m": "czyta",
      "m-p": "zgaduje",
      "p-l": "ocena",
      "l-m": "gradient"
    },
    "steps": [
      {
        "title": "Ukryj następne słowo, potem zgadnij",
        "text": [
          "Pre-training ma jedno zadanie: <b>przewidywanie następnego tokena</b> (next-token prediction). Model czyta „The capital of France is” i musi przypisać prawdopodobieństwo każdemu z 32 000 tokenów na to, co będzie dalej.",
          "Sam tekst zawiera odpowiedź: \" Paris\". Etykiety nie są potrzebne."
        ],
        "metrics": [
          {
            "label": "Opcje",
            "value": "32 000"
          },
          {
            "label": "Prawdziwa odp.",
            "value": "\" Paris\""
          }
        ],
        "flows": [
          "5 tokenów",
          "32 000 prawd."
        ]
      },
      {
        "title": "Na początku: 0,01 dla właściwej odpowiedzi",
        "text": [
          "Na wczesnym etapie treningu model daje \" Paris\" tylko 0,01. <b>Strata</b> to −ln prawdopodobieństwa przypisanego prawdziwemu tokenowi: −ln 0,01 ≈ 4,6.",
          "Małe prawdopodobieństwo dla właściwej odpowiedzi oznacza dużą stratę."
        ],
        "subs": {
          "pred": "p(\" Paris\") = 0,01",
          "loss": "−ln 0,01 ≈ 4,6"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,01"
          },
          {
            "label": "Strata",
            "value": "4,6"
          }
        ],
        "flows": [
          "p = 0,01"
        ]
      },
      {
        "title": "Przesuń każdą wagę",
        "text": [
          "Backpropagation wyznacza <b>gradient</b>: w którą stronę powinna ruszyć każda z 7 miliardów wag, żeby \" Paris\" stało się odrobinę bardziej prawdopodobne. Wykonywany jest jeden mały krok.",
          "Każda waga przesuwa się minimalnie; żadna pojedyncza waga nie „przechowuje” odpowiedzi."
        ],
        "subs": {
          "model": "wagi skorygowane"
        },
        "flows": [
          "korekta 7B wag"
        ]
      },
      {
        "title": "Później: 0,92 i mała strata",
        "text": [
          "Po wielu takich <b>krokach treningu</b> na wielu tekstach model daje \" Paris\" 0,92. Teraz strata wynosi −ln 0,92 ≈ 0,08.",
          "Strata sięga 0 tylko wtedy, gdy model jest pewien i ma rację, więc ciągle popycha w stronę prawdziwego tokena."
        ],
        "subs": {
          "pred": "p(\" Paris\") = 0,92",
          "loss": "−ln 0,92 ≈ 0,08",
          "model": "w treningu"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          },
          {
            "label": "Strata",
            "value": "0,08"
          }
        ],
        "flows": [
          "\" Paris\" 0,92",
          "p = 0,92"
        ]
      },
      {
        "title": "Każda pozycja to test",
        "text": [
          "To samo przejście ocenia wszystkie pozycje naraz: 6 tokenów daje 5 strzałów, każdy oceniany tak samo. Maska przyczynowa pilnuje, by żaden strzał nie widział odpowiedzi.",
          "To uczenie <b>samonadzorowane</b> (self-supervised): tekst sam siebie ocenia."
        ],
        "metrics": [
          {
            "label": "Testów na przejście",
            "value": "5"
          }
        ],
        "flows": [
          "6 tokenów"
        ]
      },
      {
        "title": "Biliony drobnych testów",
        "text": [
          "Model Llama 2 7B zobaczył 2 biliony tokenów, czyli z grubsza 2 biliony takich testów. Średnia strata w partii (batchu) tworzy <b>krzywą treningu</b>, której spadek obserwuje laboratorium."
        ],
        "takeaway": "Pre-training to jedno pytanie zadawane biliony razy: co będzie dalej?",
        "subs": {
          "loss": "średnia z batcha"
        },
        "metrics": [
          {
            "label": "Obejrzane tokeny",
            "value": "2 biliony"
          },
          {
            "label": "Zadanie",
            "value": "następny token"
          }
        ],
        "flows": [
          "batch",
          "aktualizacja"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model daje prawdziwemu kolejnemu tokenowi prawdopodobieństwo 0,5. Ile wynosi strata dla tej pozycji (logarytm naturalny)?",
        "options": [
          "0,5",
          "około 0,69",
          "1,0",
          "około 4,6"
        ],
        "why": "Strata = −ln p(prawdziwy) = −ln 0,5 ≈ 0,69. Wynosi 0 tylko przy p = 1 i szybko rośnie, gdy p spada (4,6 przy 0,01)."
      },
      {
        "q": "Dokument treningowy ma 1 000 tokenów. Ile przewidywań następnego tokena ocenia jeden forward pass?",
        "options": [
          "1",
          "999",
          "1 000 × 1 000"
        ],
        "why": "Każda pozycja poza ostatnią przewiduje token po sobie — wszystko równolegle dzięki masce przyczynowej."
      }
    ]
  },
  "scaling-laws": {
    "title": "Większy model, więcej danych, więcej obliczeń",
    "summary": "Strata spada przewidywalnie wraz z rozmiarem, danymi i mocą obliczeniową: laboratorium planuje uruchomienie 7B na podstawie małych i dowiaduje się, czemu Llama 2 użyła 2 bilionów tokenów zamiast 140 miliardów.",
    "nodes": {
      "small": {
        "label": "Małe uruchomienia",
        "sub": "znacznie tańsze"
      },
      "law": {
        "label": "Prawo skalowania",
        "sub": "strata vs obliczenia"
      },
      "big": {
        "label": "Duży trening",
        "sub": "przewidziana strata"
      },
      "n": {
        "label": "Parametry N",
        "sub": "7 miliardów"
      },
      "d": {
        "label": "Tokeny D",
        "sub": "? tokenów"
      },
      "c": {
        "label": "Obliczenia",
        "sub": "6 × N × D FLOP-ów"
      },
      "rule": {
        "label": "Reguła Chinchilla",
        "sub": "~20 tokenów na parametr"
      }
    },
    "edges": {
      "s-l": "dopasuj krzywą",
      "l-b": "przewiduj",
      "c-b": "budżet"
    },
    "steps": [
      {
        "title": "Małe uruchomienia przewidują duże",
        "text": [
          "Zanim wyda miliony, laboratorium trenuje drabinkę małych modeli i nanosi ich końcową stratę względem zużytych obliczeń. Punkty układają się w gładką krzywą.",
          "Ta krzywa to <b>prawo skalowania</b> (scaling law): przedłuż ją, a poznasz stratę dużego treningu, zanim jeszcze ruszy."
        ],
        "metrics": [
          {
            "label": "Koszt małych",
            "value": "znacznie niższy"
          }
        ],
        "flows": [
          "straty",
          "prognoza"
        ]
      },
      {
        "title": "Trzy pokrętła, jeden budżet",
        "text": [
          "Trening kosztuje około 6 FLOP-ów na parametr na token: <b>obliczenia</b> ≈ 6 × N × D. Model 7B na 2 bilionach tokenów potrzebuje 6 × 7×10⁹ × 2×10¹² = 8,4×10²² operacji.",
          "Więcej parametrów i więcej tokenów obniża stratę — i jedno, i drugie kosztuje moc obliczeniową."
        ],
        "subs": {
          "d": "2 biliony"
        },
        "metrics": [
          {
            "label": "N",
            "value": "7 miliardów"
          },
          {
            "label": "D",
            "value": "2 biliony"
          },
          {
            "label": "Obliczenia",
            "value": "8,4×10²² FLOP"
          }
        ],
        "flows": [
          "7 B",
          "2 T",
          "8,4×10²² FLOP"
        ]
      },
      {
        "title": "Optimum obliczeniowe",
        "text": [
          "Dla ustalonego budżetu badanie Chinchilla z DeepMind znalazło najniższą stratę przy około 20 tokenach treningowych na parametr. Taka równowaga nazywa się <b>compute-optimal</b>.",
          "Dla 7 miliardów parametrów: 7B × 20 = 140 miliardów tokenów."
        ],
        "subs": {
          "d": "140 mld, optimum"
        },
        "metrics": [
          {
            "label": "Tokeny / parametr",
            "value": "20"
          },
          {
            "label": "Optymalne D",
            "value": "140 mld"
          }
        ],
        "callout": "7 mld × 20 = 140 mld tokenów"
      },
      {
        "title": "Llama 2 trenowała 14× dalej — celowo",
        "text": [
          "Llama 2 7B zobaczyła 2 biliony tokenów — około 14× więcej niż „optimum” 140 miliardów (≈ 286 na parametr). Trening kosztuje więcej, ale w efekcie powstaje lepszy model w tym samym małym rozmiarze.",
          "Mały model jest tani w obsłudze dla milionów użytkowników: <b>koszt inferencji</b> liczy się bardziej niż koszt treningu."
        ],
        "subs": {
          "d": "2 bln, 14× więcej",
          "big": "Llama 2 7B"
        },
        "metrics": [
          {
            "label": "Optimum",
            "value": "140 mld"
          },
          {
            "label": "Llama 2",
            "value": "2 bln"
          },
          {
            "label": "Stosunek",
            "value": "≈ 14×"
          }
        ],
        "flows": [
          "2 bln",
          "lepszy 7B"
        ]
      },
      {
        "title": "Gładko, ale każdy krok kosztuje 10× więcej",
        "text": [
          "Ta krzywa to prawo potęgowe: każde 10× więcej obliczeń zmniejsza stratę mniej więcej o ten sam ułamek, więc każdy kolejny zysk jest mniejszy od poprzedniego i kosztuje 10× więcej. To <b>malejące przychody</b> — i powód, dla którego czołowe treningi zajmują tysiącom GPU całe tygodnie."
        ],
        "takeaway": "Strata jest przewidywalna na podstawie N, D i obliczeń, więc laboratoria planują duże treningi na bazie małych.",
        "subs": {
          "law": "prawo potęgowe"
        },
        "flows": [
          "10× obliczeń",
          "mniejszy zysk"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Według reguły ~20 tokenów na parametr, mniej więcej ile tokenów to optimum obliczeniowe dla modelu 70B?",
        "options": [
          "140 miliardów",
          "1,4 biliona",
          "14 bilionów",
          "70 miliardów"
        ],
        "why": "70 miliardów × 20 = 1,4 biliona tokenów. (Sama Chinchilla miała 70B trenowane na 1,4 biliona.)"
      },
      {
        "q": "Dlaczego laboratorium trenuje model 7B na 2 bilionach tokenów, daleko poza optimum 140 miliardów?",
        "options": [
          "Bo ta reguła nie dotyczy małych modeli",
          "Żeby uzyskać lepszy model w rozmiarze, który pozostaje tani w serwowaniu",
          "Bo więcej tokenów obniża koszt treningu"
        ],
        "why": "Optimum obliczeniowe minimalizuje tylko koszt treningu. Jeśli z modelu skorzystają miliony osób, dodatkowy trening małego modelu zwraca się w tańszej inferencji."
      }
    ]
  },
  "training-across-gpus": {
    "title": "Dzielenie treningu na wiele GPU",
    "summary": "Trening modelu 7B wymaga 112 GB pamięci i 8,4×10²² operacji: za dużo i za wolno dla jednego GPU, więc laboratorium dzieli macierze, warstwy i dane na 1 024 GPU.",
    "nodes": {
      "batch": {
        "label": "Dane treningowe",
        "sub": "2 biliony tokenów"
      },
      "one": {
        "label": "Jedno H100",
        "sub": "80 GB pamięci"
      },
      "s1": {
        "label": "Serwer 1",
        "sub": "8 GPU dzieli każdą macierz"
      },
      "s2": {
        "label": "Serwer 2",
        "sub": "warstwy 9–16"
      },
      "s3": {
        "label": "Serwer 3",
        "sub": "warstwy 17–24"
      },
      "s4": {
        "label": "Serwer 4",
        "sub": "warstwy 25–32"
      },
      "copies": {
        "label": "Kopie 2–32",
        "sub": "ten sam model, inne dane"
      },
      "ar": {
        "label": "Uśrednij gradienty",
        "sub": "all-reduce"
      }
    },
    "edges": {
      "4-a": "gradienty",
      "c-a": "gradienty"
    },
    "steps": [
      {
        "title": "Jedno GPU: za małe, za wolne",
        "text": [
          "Trening wymaga około 16 bajtów na parametr (wagi, gradienty, stan optymalizatora): 7B × 16 = 112 GB. Jedno H100 ma 80 GB, więc model <b>się nie mieści</b>.",
          "A 8,4×10²² operacji przy założonych 400 bilionach na sekundę (około 40% szczytowego ~1 000 bilionów H100) zajęłoby jednemu GPU około 6,7 roku."
        ],
        "metrics": [
          {
            "label": "Potrzeba",
            "value": "112 GB"
          },
          {
            "label": "H100",
            "value": "80 GB"
          },
          {
            "label": "Jedno GPU",
            "value": "≈ 6,7 roku"
          }
        ],
        "flows": [
          "112 GB"
        ]
      },
      {
        "title": "Podziel każdą macierz: tensor parallel",
        "text": [
          "<b>Tensor parallelism</b> tnie każdą macierz wag na 8 plastrów, po jednym na GPU w serwerze. Każde GPU liczy swój plaster i wymieniają wyniki na każdej warstwie.",
          "Wymaga to bardzo szybkich łączy, więc zostaje wewnątrz jednego serwera. Pamięć na GPU: 112 ÷ 8 = 14 GB."
        ],
        "subs": {
          "s1": "8 GPU · po 14 GB"
        },
        "metrics": [
          {
            "label": "GPU",
            "value": "8"
          },
          {
            "label": "Na GPU",
            "value": "14 GB"
          }
        ],
        "flows": [
          "batch"
        ]
      },
      {
        "title": "Podziel warstwy: pipeline parallel",
        "text": [
          "<b>Pipeline parallelism</b> daje po 8 z 32 warstw każdemu z 4 serwerów. Batch jest cięty na micro-batche przesuwające się wzdłuż linii jak na taśmie montażowej, więc wszystkie 4 pracują.",
          "Każde GPU trzyma teraz 112 ÷ 32 = 3,5 GB stanu, zostawiając miejsce na aktywacje."
        ],
        "subs": {
          "s1": "warstwy 1–8"
        },
        "metrics": [
          {
            "label": "GPU",
            "value": "4 × 8 = 32"
          },
          {
            "label": "Na GPU",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "micro-batch 1",
          "micro-batch 1",
          "micro-batch 2",
          "micro-batch 1"
        ]
      },
      {
        "title": "Skopiuj całość: data parallel",
        "text": [
          "<b>Data parallelism</b> uruchamia 32 kopie tego 32-GPU układu, każdą na innych danych. Po każdym kroku uśredniają swoje gradienty (all-reduce), więc każda kopia robi taką samą aktualizację."
        ],
        "metrics": [
          {
            "label": "Kopie",
            "value": "32"
          },
          {
            "label": "Ta sama aktualizacja",
            "value": "wszystkie kopie"
          }
        ],
        "flows": [
          "gradienty",
          "gradienty"
        ]
      },
      {
        "title": "1 024 GPU: dni zamiast lat",
        "text": [
          "Razem daje to <b>równoległość 3D</b> (3D parallelism): 8 × 4 × 32 = 1 024 GPU. Przy idealnym skalowaniu 6,7 roku ÷ 1 024 ≈ 2,4 dnia.",
          "Prawdziwe treningi tracą czas na komunikację i awarie GPU. Czołowe modele używają tysięcy GPU przez tygodnie."
        ],
        "takeaway": "Podziel macierze wewnątrz serwera, warstwy między serwerami, a dane między kopiami.",
        "metrics": [
          {
            "label": "GPU",
            "value": "1 024"
          },
          {
            "label": "Idealny czas",
            "value": "≈ 2,4 dnia"
          }
        ],
        "flows": [
          "batch",
          "gradienty",
          "gradienty"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Który rodzaj równoległości wymaga najszybszych łączy i dlatego pozostaje wewnątrz jednego serwera?",
        "options": [
          "Data parallelism",
          "Tensor parallelism",
          "Pipeline parallelism"
        ],
        "why": "GPU w tensor parallelism wymieniają wyniki cząstkowe wewnątrz każdej warstwy, wiele razy na krok; kopie data-parallel wymieniają gradienty tylko raz na krok."
      },
      {
        "q": "Czym wymieniają się kopie w data parallelism po każdym kroku treningu?",
        "options": [
          "Swoimi danymi treningowymi",
          "Swoimi gradientami, które są uśredniane",
          "Niczym: każda kopia trenuje własny model"
        ],
        "why": "Uśrednienie gradientów (all-reduce) daje każdej kopii tę samą aktualizację, więc pozostają jednym identycznym modelem trenowanym na większej ilości danych."
      }
    ]
  }
});
