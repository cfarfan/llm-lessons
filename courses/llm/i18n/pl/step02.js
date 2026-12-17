// Polski: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "tokens-to-ids": {
    "title": "Tekst staje się id tokenów",
    "summary": "Prompt Any jest cięty na 5 znanych kawałków i zamieniany na 5 liczb; rzadkie słowo jest zamiast tego dzielone na mniejsze części.",
    "nodes": {
      "ana": {
        "label": "Prompt Any",
        "sub": "„The capital of France is”"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "tnie tekst na kawałki"
      },
      "pieces": {
        "label": "Tokeny",
        "sub": "The · capital · of · France · is"
      },
      "vocab": {
        "label": "Słownik",
        "sub": "każdy kawałek ma id"
      },
      "ids": {
        "label": "Id tokenów",
        "sub": "464 · 3139 · 286 · 4881 · 318"
      },
      "bpe": {
        "label": "Jak wybierane są kawałki",
        "sub": "łącz najczęstszą parę, raz za razem"
      }
    },
    "edges": {
      "a-t": "tekst",
      "t-p": "podział",
      "p-v": "wyszukaj",
      "v-i": "id"
    },
    "steps": [
      {
        "title": "Model nie potrafi czytać liter",
        "text": [
          "Model wykonuje wyłącznie arytmetykę, więc 24 znaki Any muszą najpierw stać się liczbami.",
          "Robi to <b>tokenizer</b>. Działa przed modelem i po nim, zamieniając tekst na liczby, a liczby z powrotem na tekst."
        ],
        "metrics": [
          {
            "label": "Znaki",
            "value": "24"
          }
        ],
        "flows": [
          "tekst"
        ]
      },
      {
        "title": "Podział na znane kawałki",
        "text": [
          "Tokenizer tnie tekst na kawałki, które już wcześniej widział. Każdy kawałek to <b>token</b>.",
          "Popularne słowa to po jednym tokenie, a spacja przed słowem należy do niego: \" capital\", a nie \"capital\". 24 znaki, 5 tokenów."
        ],
        "metrics": [
          {
            "label": "Tokeny",
            "value": "5"
          },
          {
            "label": "Znaków na token",
            "value": "≈ 4,8"
          }
        ],
        "flows": [
          "5 tokenów"
        ],
        "callout": "\"The\" \" capital\" \" of\" \" France\" \" is\""
      },
      {
        "title": "Każdy kawałek ma swoje id",
        "text": [
          "Stała lista wszystkich kawałków znanych tokenizerowi to jego <b>słownik</b> (vocabulary). Pozycja kawałka na liście to jego id.",
          "Na liście 50 257 tokenów GPT-2 \" France\" ma id 4881. Nasz model 7B ma własną listę 32 000 tokenów z innymi id."
        ],
        "takeaway": "Tekst → tokeny → id. Model widzi wyłącznie id.",
        "metrics": [
          {
            "label": "Słownik GPT-2",
            "value": "50 257"
          },
          {
            "label": "Model 7B",
            "value": "32 000"
          }
        ],
        "flows": [
          " France",
          "4881"
        ]
      },
      {
        "title": "Rzadkie słowo rozpada się na części",
        "text": [
          "Ana wpisuje <em>counterintuitively</em>. Nie ma go w słowniku GPT-2 jako jednego kawałka, więc zostaje pocięte na znane części: counter · intuitive · ly — 3 tokeny.",
          "Kawałki mniejsze niż słowa to <b>subwords</b>. Można z nich złożyć dowolny tekst, aż do pojedynczych bajtów, więc żadne słowo nie jest nieznane."
        ],
        "subs": {
          "ana": "\"counterintuitively\"",
          "pieces": "counter · intuitive · ly"
        },
        "metrics": [
          {
            "label": "Słowa",
            "value": "1"
          },
          {
            "label": "Tokeny",
            "value": "3"
          }
        ],
        "flows": [
          "counterintuitively",
          "3 tokeny"
        ]
      },
      {
        "title": "Kawałki zostały wyuczone z tekstu",
        "text": [
          "Nikt nie pisał słownika ręcznie. <b>Byte-pair encoding</b> zaczyna od pojedynczych bajtów i raz za razem łączy parę najczęściej występującą w dużym korpusie tekstu, aż lista się zapełni.",
          "Częste słowa trafiają tam w całości; rzadkie zostają w kawałkach. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/bpe-tokenization\">BPE krok po kroku</a>."
        ],
        "takeaway": "Pospolity tekst kosztuje mało tokenów; rzadki kosztuje dużo.",
        "subs": {
          "ana": "„The capital of France is”",
          "pieces": "The · capital · of · France · is",
          "vocab": "32 000 wyuczonych kawałków"
        },
        "flows": [
          "łączenia"
        ],
        "callout": "\"t\" + \"h\" → \"th\", potem \"th\" + \"e\" → \"the\" …"
      }
    ],
    "quiz": [
      {
        "q": "Model ma kontekst 4 096 tokenów. Mniej więcej ile angielskich słów się w nim zmieści?",
        "options": [
          "Dokładnie 4 096",
          "Około 3 000, bo częste słowa to jeden token, a rzadsze zajmują kilka",
          "Około 16 000, po jednym na znak",
          "Zależy wyłącznie od liczby zdań"
        ],
        "why": "Limity liczy się w tokenach, nie w słowach. W języku angielskim przypada średnio około 0,75 słowa na token, więc 4 096 tokenów to około 3 000 słów."
      },
      {
        "q": "Zespół przechodzi na model z innym tokenizerem i nadal wysyła id tokenów ze starego modelu. Co się dzieje?",
        "options": [
          "Nic — id są standardowe między modelami",
          "Id wskazują na inne kawałki w nowym słowniku, więc model czyta bzdury",
          "Nowy model sam je konwertuje",
          "Dotyczy to tylko rzadkich słów"
        ],
        "why": "Każdy tokenizer ma własny słownik i numerację. 4881 to \" France\" w GPT-2, a gdzie indziej coś zupełnie innego: zawsze wysyłaj tekst albo id z pasującego tokenizera."
      }
    ]
  },
  "embeddings-meaning-as-direction": {
    "title": "Każde id staje się wektorem",
    "summary": "Id tokena 4881 (\" France\" w numeracji GPT-2) wybiera wiersz 4 096 liczb. Na szkicu 2D podobne słowa leżą blisko siebie, a przesunięcie od man do woman jest takie samo jak od king do queen.",
    "nodes": {
      "id": {
        "label": "Id tokena",
        "sub": "GPT-2 id 4881 = \" France\""
      },
      "table": {
        "label": "Tabela embeddingów",
        "sub": "32 000 wierszy × 4 096"
      },
      "france": {
        "label": "France",
        "sub": "wiersz 4881"
      },
      "italy": {
        "label": "Italy",
        "sub": "blisko France"
      },
      "man": {
        "label": "man",
        "sub": "(1, 1)"
      },
      "woman": {
        "label": "woman",
        "sub": "(1, 3)"
      },
      "king": {
        "label": "king",
        "sub": "(5, 1)"
      },
      "queen": {
        "label": "queen",
        "sub": "(5, 3)"
      }
    },
    "edges": {
      "i-t": "wiersz 4881",
      "t-f": "wektor",
      "f-i": "blisko",
      "m-w": "+ (0, 2)",
      "k-q": "+ (0, 2)"
    },
    "groups": {
      "map": "Prosty szkic 2D przestrzeni wektorowej"
    },
    "steps": [
      {
        "title": "Id wybiera wiersz",
        "text": [
          "Model trzyma tabelę z jednym wierszem na token ze słownika: 32 000 wierszy po 4 096 liczb. Id 4881 (\" France\" w numeracji GPT-2, zostawione tu jako etykieta) wybiera wiersz 4881.",
          "Ten wiersz to <b>embedding</b> tokena, czyli wektor: lista liczb, którą można też odczytać jako punkt w przestrzeni."
        ],
        "metrics": [
          {
            "label": "Tabela",
            "value": "32 000 × 4 096"
          },
          {
            "label": "Liczby",
            "value": "≈ 131 milionów"
          }
        ],
        "flows": [
          "4881",
          "4 096 liczb"
        ],
        "callout": "wiersz 4881: 0,012, −0,31, 0,27, … (4 096)"
      },
      {
        "title": "Podobnie używane słowa leżą blisko",
        "text": [
          "Spłaszcz 4 096 wymiarów do szkicu 2D, a France wyląduje tuż obok Italy: oba pojawiają się w podobnych zdaniach.",
          "Bliskość mierzy się kątem między wektorami — to <b>podobieństwo cosinusowe</b> (cosine similarity). <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/embeddings-cosine-similarity\">Więcej o cosinusie</a>."
        ],
        "metrics": [
          {
            "label": "France · Italy",
            "value": "blisko"
          }
        ],
        "flows": [
          "podobne"
        ]
      },
      {
        "title": "Przesunięcie może coś znaczyć",
        "text": [
          "Na tym prostym szkicu man leży w (1, 1), a woman w (1, 3). Przesunięcie między nimi, (0, 2), to <b>kierunek</b>.",
          "Kierunki w przestrzeni mogą reprezentować pojęcia: tu z grubsza „mężczyzna → kobieta”."
        ],
        "metrics": [
          {
            "label": "man → woman",
            "value": "+ (0, 2)"
          }
        ],
        "flows": [
          "+ (0, 2)"
        ]
      },
      {
        "title": "Ten sam ruch działa gdzie indziej",
        "text": [
          "King leży w (5, 1). Dodaj to samo (0, 2), a wylądujesz w (5, 3): queen.",
          "Czyli king − man + woman ≈ queen. Ta <b>arytmetyka wektorów</b> działa w prawdziwych modelach tylko w przybliżeniu, ale pokazuje, że znaczenie jest zapisane jako geometria."
        ],
        "takeaway": "Podobne znaczenie → bliskie punkty; relacja → kierunek.",
        "flows": [
          "+ (0, 2)",
          "+ (0, 2)"
        ],
        "callout": "(5,1) − (1,1) + (1,3) = (5,3)"
      },
      {
        "title": "Nikt nie rozstawiał tych punktów",
        "text": [
          "Tabela zaczyna od losowych liczb. Trening przesuwa każdy wiersz, tak jak każdą inną wagę, aż tokeny używane w podobnych kontekstach dostaną podobne wektory.",
          "Embeddingi są więc <b>wyuczone</b>: 131 milionów z 7 miliardów parametrów naszego modelu mieszka w tej jednej tabeli."
        ],
        "takeaway": "Embedding to wyuczony wiersz liczb; jego położenie niesie znaczenie.",
        "subs": {
          "table": "wyuczona w treningu"
        },
        "metrics": [
          {
            "label": "Tabela",
            "value": "≈ 131 M parametrów"
          },
          {
            "label": "Udział w 7B",
            "value": "≈ 2%"
          }
        ],
        "flows": [
          "4881",
          "wyuczony wiersz"
        ]
      }
    ],
    "quiz": [
      {
        "q": "W przestrzeni embeddingów modelu „Monday” i „Tuesday” leżą bardzo blisko siebie. Dlaczego?",
        "options": [
          "Ktoś ręcznie pogrupował dni tygodnia",
          "Pojawiają się w bardzo podobnych kontekstach w tekście treningowym",
          "Ich id tokenów stoją obok siebie",
          "Mają tyle samo liter"
        ],
        "why": "Embeddingi są uczone ze sposobu użycia. Słowa, które zajmują te same miejsca w zdaniach, dostają zbliżone wektory."
      },
      {
        "q": "Model ma słownik 50 000 tokenów i wektory po 1 024 liczby. Jak duża jest jego tabela embeddingów?",
        "options": [
          "51 024 liczby",
          "Około 51 milionów liczb",
          "Około 1 miliarda liczb",
          "1 024 liczby"
        ],
        "why": "Jeden wiersz na token, jedna kolumna na wymiar: 50 000 × 1 024 = 51 200 000 ≈ 51 milionów liczb."
      }
    ]
  },
  "why-rnns-forget": {
    "title": "Dlaczego czytanie słowo po słowie zawiodło",
    "summary": "Starszy model czyta 20-słowowe zdanie słowo po słowie i zanim dotrze do czasownika, zapomina o podmiocie.",
    "nodes": {
      "w2": {
        "label": "Słowo 2",
        "sub": "\"keys\""
      },
      "m2": {
        "label": "Pamięć 2",
        "sub": "keys: 100%"
      },
      "m10": {
        "label": "Pamięć 10",
        "sub": "keys: ?"
      },
      "m19": {
        "label": "Pamięć 19",
        "sub": "keys: ?"
      },
      "verb": {
        "label": "Słowo 20",
        "sub": "\"are\" czy \"is\"?"
      },
      "sent": {
        "label": "Zdanie",
        "sub": "The keys that Ana left on the table by the window in her aunt's big old house last winter ___"
      }
    },
    "edges": {
      "w-m": "zapis",
      "m2-10": "8 słów",
      "m10-19": "9 słów",
      "m19-v": "strzał",
      "att": "spojrzenie wstecz"
    },
    "steps": [
      {
        "title": "Czasownik zależy od słowa 2",
        "text": [
          "Żeby poprawnie napisać słowo 20, model musi pamiętać słowo 2: \"keys\" jest w liczbie mnogiej, więc czasownik to \"are\", a nie \"is\".",
          "Powiązanie między odległymi słowami to <b>zależność dalekiego zasięgu</b> (long-range dependency). Język jest ich pełen."
        ],
        "metrics": [
          {
            "label": "Odległość",
            "value": "18 słów"
          }
        ]
      },
      {
        "title": "Jedno słowo naraz, jedna pamięć",
        "text": [
          "Sieć rekurencyjna (RNN) czyta słowo 1, potem słowo 2, potem słowo 3, aktualizując po każdym jedną pamięć stałego rozmiaru. Ta pamięć to <b>stan ukryty</b> (hidden state).",
          "\"keys\" zapisuje się mocno przy słowie 2."
        ],
        "metrics": [
          {
            "label": "\"keys\" w pamięci",
            "value": "100%"
          }
        ],
        "flows": [
          "keys",
          "pamięć"
        ]
      },
      {
        "title": "Każde nowe słowo trochę nadpisuje",
        "text": [
          "Pamięć ma ten sam rozmiar niezależnie od długości zdania, więc każde nowe słowo wypycha część starej treści. Załóżmy, że po każdym słowie zostaje 80% (liczba poglądowa): po 8 słowach z \"keys\" zostaje 0,8⁸ ≈ 17%.",
          "Wersje z bramkami zwane <b>LSTM</b> zachowują więcej, ale długie teksty i tak blakną."
        ],
        "subs": {
          "m10": "keys: 17%"
        },
        "metrics": [
          {
            "label": "\"keys\" w pamięci",
            "value": "17%"
          }
        ],
        "flows": [
          "× 0,8 na słowo"
        ]
      },
      {
        "title": "Przy słowie 20 podmiot zniknął",
        "text": [
          "Po 17 aktualizacjach zostaje już tylko 0,8¹⁷ ≈ 2%. Najbliższe rzeczowniki to \"house\" i \"winter\", więc model pisze \"is\". Błąd.",
          "Trening nie naprawi tego łatwo: wina płynąca wstecz przez 18 kroków maleje w ten sam sposób — to <b>zanikający gradient</b> (vanishing gradient)."
        ],
        "subs": {
          "m19": "keys: 2%",
          "verb": "\"is\" (błąd)"
        },
        "metrics": [
          {
            "label": "\"keys\" w pamięci",
            "value": "≈ 2%"
          }
        ],
        "flows": [
          "zanika",
          "\"is\""
        ]
      },
      {
        "title": "Do tego jest wolne",
        "text": [
          "Słowo 20 nie może zacząć, dopóki słowo 19 nie skończy. Zdanie na 20 słów to 20 kroków po kolei, a tekst na 4 096 tokenów to 4 096 kroków.",
          "Taka <b>sekwencyjna</b> praca sprawia, że GPU — zbudowane do robienia tysięcy rzeczy naraz — w większości stoi bezczynnie."
        ],
        "metrics": [
          {
            "label": "Kroków po kolei",
            "value": "20"
          },
          {
            "label": "Jednocześnie",
            "value": "1"
          }
        ],
        "flows": [
          "3…10",
          "11…19",
          "20"
        ]
      },
      {
        "title": "Rozwiązanie: spójrz wstecz bezpośrednio",
        "text": [
          "A gdyby słowo 20 mogło spojrzeć prosto na każde wcześniejsze słowo zamiast na wyblakłe streszczenie? To właśnie <b>attention</b>: \"are\" znajduje \"keys\" jednym skokiem.",
          "Każda pozycja może to robić jednocześnie, co świetnie pasuje do GPU. Następny krok kursu jest cały o tym."
        ],
        "takeaway": "Jedna bieżąca pamięć blaknie i działa po kolei; attention patrzy wstecz bezpośrednio i równolegle.",
        "subs": {
          "verb": "\"are\" (dobrze)"
        },
        "metrics": [
          {
            "label": "Skoków do słowa 2",
            "value": "1"
          },
          {
            "label": "Równolegle",
            "value": "wszystkie 20"
          }
        ],
        "flows": [
          "spójrz wstecz"
        ]
      }
    ],
    "quiz": [
      {
        "q": "RNN musi streścić umowę na 2 000 słów. W której części najpewniej się pomyli?",
        "options": [
          "W ostatnim akapicie",
          "W szczegółach z pierwszych stron, zanim dotrze do końca",
          "W żadnej: jego pamięć rośnie razem z tekstem",
          "Tylko w liczbach"
        ],
        "why": "Jego pamięć ma stały rozmiar i jest nadpisywana słowo po słowie, więc wczesne szczegóły blakną najbardziej przed końcem."
      },
      {
        "q": "Poza zapominaniem, dlaczego RNN-y trudno było trenować na ogromnych zbiorach danych?",
        "options": [
          "Potrzebują danych z etykietami",
          "Każde słowo czeka na poprzednie, więc pracy nie da się rozłożyć na wiele rdzeni GPU",
          "Nie mogą używać gradientów",
          "Działają tylko na krótkich słowach"
        ],
        "why": "Kroki sekwencyjne nie mogą działać jednocześnie. Attention przetwarza wszystkie pozycje równolegle, dlatego transformery mogły się skalować."
      }
    ]
  }
});
