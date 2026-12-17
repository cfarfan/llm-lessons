// Polski: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "query-key-value": {
    "title": "Query, key, value",
    "summary": "W zdaniu „The animal didn't cross the street because it was tired” słowo \"it\" zadaje pytanie, każde wcześniejsze słowo wystawia etykietę, a najlepsze dopasowanie oddaje swoje znaczenie.",
    "nodes": {
      "sent": {
        "label": "Zdanie",
        "sub": "The animal didn't cross the street because it was tired"
      },
      "animal": {
        "label": "animal",
        "sub": "słowo 2"
      },
      "street": {
        "label": "street",
        "sub": "słowo 6"
      },
      "it": {
        "label": "it",
        "sub": "słowo 8: które z nich?"
      },
      "mats": {
        "label": "Trzy wyuczone macierze",
        "sub": "wektor × Wq → query · × Wk → key · × Wv → value"
      }
    },
    "edges": {
      "q-a": "query",
      "q-s": "query",
      "v-a": "value",
      "v-s": "value"
    },
    "steps": [
      {
        "title": "\"it\" musi wiedzieć, co oznacza",
        "text": [
          "Samo \"it\" może oznaczać zwierzę albo ulicę. Żeby było użyteczne, jego wektor musi pobrać znaczenie z wcześniejszego słowa.",
          "Dlatego \"it\" wysyła <b>query</b>: wektor mówiący, czego szuka — z grubsza „coś, co może być zmęczone”."
        ],
        "subs": {
          "it": "query: co było zmęczone?"
        },
        "flows": [
          "query",
          "query"
        ]
      },
      {
        "title": "Każde wcześniejsze słowo oferuje key",
        "text": [
          "Każde wcześniejsze słowo ma <b>key</b>: wektor ogłaszający, czym jest. Z grubsza \"animal\" mówi „istota żywa”, a \"street\" mówi „miejsce”.",
          "Klucze to jeszcze nie odpowiedzi — to tylko etykiety do dopasowania."
        ],
        "subs": {
          "animal": "key: istota żywa",
          "street": "key: miejsce"
        },
        "flows": [
          "key",
          "key"
        ]
      },
      {
        "title": "Query spotyka key: wynik dopasowania",
        "text": [
          "Query porównuje się z każdym kluczem, co daje jedną liczbę na słowo: <b>wynik</b> dopasowania. W tym przykładzie \"animal\" dostaje 8, a \"street\" dostaje 1.",
          "Wysoki wynik oznacza „to słowo ma to, czego potrzebuję”."
        ],
        "labels": {
          "q-a": "wynik 8",
          "q-s": "wynik 1"
        },
        "metrics": [
          {
            "label": "animal",
            "value": "8"
          },
          {
            "label": "street",
            "value": "1"
          }
        ]
      },
      {
        "title": "Zwycięzca oddaje swoje value",
        "text": [
          "Każde słowo ma też <b>value</b>: treść, którą przekazuje po wybraniu. Wygrało \"animal\", więc do \"it\" wpływa głównie jego value.",
          "Teraz wektor dla \"it\" niesie znaczenie „zwierzę, które było zmęczone”."
        ],
        "takeaway": "Query: czego potrzebuję. Key: co oferuję. Value: co przekazuję.",
        "subs": {
          "it": "it ≈ zwierzę, zmęczone"
        },
        "flows": [
          "animal"
        ]
      },
      {
        "title": "Zmień jedno słowo — zmienia się dopasowanie",
        "text": [
          "Teraz zdanie kończy się „because it was too wide”. Query z \"it\" zmienia się na „coś, co może być szerokie”. Klucze zostają te same.",
          "Tym razem \"street\" dostaje 7, a \"animal\" 1, więc wpływa value ulicy. Attention jest <b>zależne od kontekstu</b>: żadna lista słów nie jest ustalona z góry."
        ],
        "subs": {
          "sent": "The animal didn't cross the street because it was too wide",
          "it": "it ≈ ulica, szeroka"
        },
        "labels": {
          "q-a": "wynik 1",
          "q-s": "wynik 7"
        },
        "metrics": [
          {
            "label": "animal",
            "value": "1"
          },
          {
            "label": "street",
            "value": "7"
          }
        ],
        "flows": [
          "street"
        ]
      },
      {
        "title": "Wszystkie trzy pochodzą z tego samego wektora",
        "text": [
          "Query, key i value nie są nigdzie zapisane na stałe. Wektor każdego tokena mnoży się przez trzy wyuczone macierze — po jednej <b>projekcji</b> na każde — żeby wyliczyć je na bieżąco.",
          "W naszym modelu 7B każda głowa attention tworzy dla tokena query, key i value po 128 liczb."
        ],
        "takeaway": "Trening uczy macierzy; query, key i value są liczone na świeżo dla każdego tekstu.",
        "metrics": [
          {
            "label": "Na głowę",
            "value": "po 128 liczb"
          },
          {
            "label": "Macierze",
            "value": "Wq · Wk · Wv"
          }
        ],
        "flows": [
          "q · k · v"
        ]
      }
    ],
    "quiz": [
      {
        "q": "W zdaniu „Ana gave Ben the book because he asked”, key którego słowa powinno najlepiej pasować do query z \"he\"?",
        "options": [
          "\"book\", najbliższy rzeczownik",
          "\"Ben\", wspomniany wcześniej mężczyzna",
          "\"asked\", następne słowo",
          "\"he\" może patrzeć tylko na siebie"
        ],
        "why": "\"he\" wysyła query o mężczyznę; \"Ben\" oferuje to w swoim key. Attention dopasowuje po treści, nie po odległości."
      },
      {
        "q": "Skąd biorą się query, key i value tokena?",
        "options": [
          "Są odczytywane ze stałej tabeli dla każdego słowa",
          "Jego bieżący wektor jest mnożony przez trzy wyuczone macierze",
          "Przydziela je tokenizer",
          "Są kopiowane z poprzedniego tokena"
        ],
        "why": "Są liczone na bieżąco z wektora tokena za pomocą wyuczonych macierzy Wq, Wk i Wv, więc zależą od kontekstu."
      }
    ]
  },
  "attention-weights": {
    "title": "Wyniki stają się wagami",
    "summary": "Cztery wyniki dopasowania dla \"it\" przechodzą przez dzielenie, softmax i sumę ważoną — każda liczba jest pokazana, więc możesz ją sprawdzić.",
    "nodes": {
      "the": {
        "label": "The",
        "sub": "key · value"
      },
      "animal": {
        "label": "animal",
        "sub": "key · value"
      },
      "street": {
        "label": "street",
        "sub": "key · value"
      },
      "itself": {
        "label": "it",
        "sub": "key · value"
      },
      "out": {
        "label": "Nowe \"it\"",
        "sub": "ważona mieszanka value"
      },
      "rule": {
        "label": "Attention",
        "sub": "softmax(q·k ÷ √d) × value"
      }
    },
    "edges": {
      "t-o": "1",
      "a-o": "6",
      "s-o": "2",
      "i-o": "3"
    },
    "steps": [
      {
        "title": "Iloczyny skalarne dają surowe wyniki",
        "text": [
          "Query z \"it\" porównuje się z każdym kluczem przez <b>iloczyn skalarny</b> (dot product): pomnóż oba wektory liczba po liczbie i zsumuj. Podobne kierunki dają duże liczby.",
          "Przykładowe wyniki dla wektorów o d = 4 liczbach: The 1, animal 6, street 2, it 3."
        ],
        "subs": {
          "the": "wynik 1",
          "animal": "wynik 6",
          "street": "wynik 2",
          "itself": "wynik 3"
        },
        "metrics": [
          {
            "label": "Rozmiar głowy d",
            "value": "4 (przykład)"
          }
        ],
        "callout": "q · k = q₁k₁ + q₂k₂ + q₃k₃ + q₄k₄ = 6"
      },
      {
        "title": "Podziel przez √d",
        "text": [
          "Podziel każdy wynik przez √d = √4 = 2: 0,5, 3, 1, 1,5. Przy dłuższych wektorach iloczyny skalarne rosną, a ogromne wyniki sprawiłyby, że kolejny krok zadziałałby w trybie wszystko albo nic.",
          "To <b>skalowanie</b> trzyma je w ryzach. W naszym modelu 7B d = 128, więc dzieli się przez √128 ≈ 11,3."
        ],
        "subs": {
          "the": "1 ÷ 2 = 0,5",
          "animal": "6 ÷ 2 = 3",
          "street": "2 ÷ 2 = 1",
          "itself": "3 ÷ 2 = 1,5"
        },
        "labels": {
          "t-o": "0,5",
          "a-o": "3",
          "s-o": "1",
          "i-o": "1,5"
        },
        "metrics": [
          {
            "label": "√d",
            "value": "2"
          },
          {
            "label": "Prawdziwa głowa: √128",
            "value": "≈ 11,3"
          }
        ]
      },
      {
        "title": "Softmax: wagi sumujące się do 1",
        "text": [
          "<b>Softmax</b> podnosi e do potęgi każdego wyniku (1,65, 20,09, 2,72, 4,48), a potem dzieli każdy przez ich sumę, 28,93.",
          "Wagi: 0,057, 0,694, 0,094, 0,155. Wszystkie są dodatnie, sumują się do 1, a najlepsze dopasowanie zgarnia większość."
        ],
        "subs": {
          "the": "e^0,5 = 1,65 → 0,057",
          "animal": "e^3 = 20,09 → 0,694",
          "street": "e^1 = 2,72 → 0,094",
          "itself": "e^1,5 = 4,48 → 0,155"
        },
        "labels": {
          "t-o": "0,057",
          "a-o": "0,694",
          "s-o": "0,094",
          "i-o": "0,155"
        },
        "metrics": [
          {
            "label": "Suma",
            "value": "28,93"
          },
          {
            "label": "Suma wag",
            "value": "1,000"
          }
        ]
      },
      {
        "title": "Wymieszaj value według tych wag",
        "text": [
          "Pomnóż wektor value każdego słowa przez jego wagę i dodaj je do siebie: to <b>suma ważona</b>.",
          "Nowy wektor dla \"it\" to 0,694 animal, 0,155 samego siebie, 0,094 street, 0,057 The. Głównie animal, z odrobiną reszty."
        ],
        "subs": {
          "out": "≈ 69% animal"
        },
        "metrics": [
          {
            "label": "Z \"animal\"",
            "value": "69%"
          }
        ],
        "flows": [
          "0,694 × v",
          "0,155 × v",
          "0,094 × v",
          "0,057 × v"
        ]
      },
      {
        "title": "Każdy token, wszystko naraz",
        "text": [
          "Każdy token robi to samo z każdym tokenem, który wolno mu widzieć, za jednym zamachem: jedna duża tabela wyników, jeden softmax na wiersz, jedna suma ważona na token.",
          "Gdy tokeny patrzą na ten sam tekst, z którego pochodzą, to <b>self-attention</b>. To tylko mnożenie, dodawanie i softmax — coś, co GPU robią błyskawicznie."
        ],
        "takeaway": "Wyniki → ÷√d → softmax → wagi sumujące się do 1 → suma ważona value.",
        "metrics": [
          {
            "label": "Kroki",
            "value": "dot · ÷√d · softmax · suma"
          }
        ],
        "flows": [
          "The",
          "animal",
          "street",
          "it"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Trzy przeskalowane wyniki to 2, 2 i 2. Jakie wagi attention da softmax?",
        "options": [
          "2, 2, 2",
          "1, 0, 0",
          "Po około 0,33 każdy",
          "0,5, 0,25, 0,25"
        ],
        "why": "Softmax zamienia równe wyniki w równe wagi, a wagi zawsze sumują się do 1, więc każdy dostaje 1/3."
      },
      {
        "q": "Dlaczego dzieli się iloczyny skalarne przez √d przed softmaxem?",
        "options": [
          "Żeby wagi sumowały się do 1",
          "Długie wektory dają duże iloczyny skalarne, przez co softmax położyłby prawie całą wagę na jednym tokenie",
          "Żeby oszczędzić pamięć",
          "Żeby ukryć przyszłe tokeny"
        ],
        "why": "Softmax dla bardzo dużych wyników jest niemal zero-jedynkowy, a jego gradienty zanikają. Skalowanie przez √d utrzymuje wyniki w zakresie, w którym uczenie działa."
      }
    ]
  },
  "causal-mask": {
    "title": "Zakaz podglądania przyszłości",
    "summary": "Jedno zdanie treningowe daje 5 testów kolejnego tokena naraz, ale tylko wtedy, gdy każda pozycja ma zablokowany widok na słowa po niej.",
    "nodes": {
      "r1": {
        "label": "The",
        "sub": "zgaduje \" capital\""
      },
      "r2": {
        "label": "capital",
        "sub": "zgaduje \" of\""
      },
      "r3": {
        "label": "of",
        "sub": "zgaduje \" France\""
      },
      "r4": {
        "label": "France",
        "sub": "zgaduje \" is\""
      },
      "r5": {
        "label": "is",
        "sub": "zgaduje \" Paris\""
      },
      "legend": {
        "label": "Kolumny: The · capital · of · France · is",
        "sub": "■ może patrzeć · □ zablokowane"
      },
      "rule": {
        "label": "Maska",
        "sub": "wynik późniejszego tokena → −∞, więc softmax daje wagę 0"
      }
    },
    "edges": {
      "peek": "podgląda"
    },
    "steps": [
      {
        "title": "Jedno zdanie, pięć testów",
        "text": [
          "Tekst treningowy: „The capital of France is Paris”. Każda pozycja to test: po \"The\" zgadnij \" capital\"; po \"capital\" zgadnij \" of\"; i tak dalej.",
          "To <b>przewidywanie następnego tokena</b> (next-token prediction), a jedno zdanie daje 5 testów naraz."
        ],
        "metrics": [
          {
            "label": "Testów z jednego zdania",
            "value": "5"
          }
        ]
      },
      {
        "title": "Bez reguły model oszukuje",
        "text": [
          "Jeśli \"capital\" może patrzeć na każdy token, może zerknąć na następny token \" of\" i go skopiować. Strata treningowa spada niemal do 0, a model nie uczy się niczego przydatnego.",
          "Widzenie odpowiedzi podczas treningu to <b>wyciek</b> (leak). Gdy model pisze tekst naprawdę, następne słowo jeszcze nie istnieje."
        ],
        "subs": {
          "r1": "■ ■ ■ ■ ■",
          "r2": "■ ■ ■ ■ ■",
          "r3": "■ ■ ■ ■ ■",
          "r4": "■ ■ ■ ■ ■",
          "r5": "■ ■ ■ ■ ■"
        },
        "metrics": [
          {
            "label": "Strata treningowa",
            "value": "≈ 0"
          },
          {
            "label": "Przydatny?",
            "value": "nie"
          }
        ],
        "flows": [
          "\" of\""
        ]
      },
      {
        "title": "Zablokuj każdy późniejszy token",
        "text": [
          "Przed softmaxem ustaw wynik każdego późniejszego tokena na −∞. e^−∞ = 0, więc te tokeny dostają wagę 0 i ich value nigdy nie dociera.",
          "To <b>maska przyczynowa</b> (causal mask): każda pozycja widzi wyłącznie siebie i wcześniejsze pozycje."
        ],
        "subs": {
          "r1": "■ □ □ □ □",
          "r2": "■ ■ □ □ □",
          "r3": "■ ■ ■ □ □",
          "r4": "■ ■ ■ ■ □",
          "r5": "■ ■ ■ ■ ■"
        },
        "metrics": [
          {
            "label": "Późniejsze wyniki",
            "value": "−∞ → waga 0"
          }
        ]
      },
      {
        "title": "Trójkąt dozwolonych spojrzeń",
        "text": [
          "Wiersz 1 widzi 1 token, wiersz 2 widzi 2, aż do wiersza 5, który widzi wszystkie 5. To 1 + 2 + 3 + 4 + 5 = 15 z 25 komórek.",
          "Dozwolone komórki tworzą <b>dolny trójkąt</b>; pozostałe 10 jest zablokowane."
        ],
        "metrics": [
          {
            "label": "Dozwolone",
            "value": "15 z 25"
          },
          {
            "label": "Zablokowane",
            "value": "10"
          }
        ]
      },
      {
        "title": "Uczciwe testy w jednym przejściu",
        "text": [
          "Z maską wszystkie 5 testów działa <b>równolegle</b> w jednym przejściu i żaden nie może oszukiwać. Trening odpowiada prawdziwemu użyciu, gdzie istnieją tylko wcześniejsze tokeny.",
          "Podczas generowania obowiązuje ta sama zasada: \" Paris\" jest liczone z 5 tokenów przed nim."
        ],
        "takeaway": "Maska przyczynowa pozwala jednym przejściem trenować każdą pozycję bez podglądania odpowiedzi.",
        "subs": {
          "r5": "■ ■ ■ ■ ■ → \" Paris\""
        },
        "metrics": [
          {
            "label": "Testów na przejście",
            "value": "5"
          },
          {
            "label": "Strata treningowa",
            "value": "uczciwa"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sekwencja treningowa ma 1 000 tokenów. Ile testów kolejnego tokena daje jeden forward pass z maską przyczynową?",
        "options": [
          "1 — tylko ostatni token",
          "Około 1 000 — po jednym na pozycję",
          "1 000 000 — po jednym na parę tokenów",
          "32 — po jednym na warstwę"
        ],
        "why": "Każda pozycja przewiduje token po sobie, a maska pilnuje uczciwości każdego testu, więc jedno przejście ocenia około 1 000 przewidywań."
      },
      {
        "q": "Ktoś usuwa maskę przyczynową z treningu modelu. Strata treningowa szybko spada, ale generowany tekst to bełkot. Dlaczego?",
        "options": [
          "Learning rate stał się zbyt wysoki",
          "Każda pozycja widziała token, który miała przewidzieć, więc nauczyła się kopiować zamiast przewidywać",
          "Słownik się zmniejszył",
          "Softmax przestał sumować się do 1"
        ],
        "why": "Bez maski odpowiedź wycieka przez attention. Podczas generowania nie ma przyszłego tokena do skopiowania, więc wyuczony skrót zawodzi."
      }
    ]
  },
  "multi-head": {
    "title": "Wiele głów, wiele pytań",
    "summary": "Model 7B dzieli attention na 32 głowy po 128 liczb. Trzy z nich patrzą na „The capital of France is” z różnych powodów, w tym samym czasie.",
    "nodes": {
      "h1": {
        "label": "Głowa 1",
        "sub": "słowo tuż przed"
      },
      "h2": {
        "label": "Głowa 2",
        "sub": "o co pytamy"
      },
      "h3": {
        "label": "Głowa 3",
        "sub": "France → capital"
      },
      "cat": {
        "label": "\"is\", połączone",
        "sub": "32 × 128 = 4 096"
      },
      "t1": {
        "label": "The"
      },
      "t2": {
        "label": "capital"
      },
      "t3": {
        "label": "of"
      },
      "t4": {
        "label": "France"
      },
      "t5": {
        "label": "is"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Jedno pytanie to za mało",
        "text": [
          "Żeby przewidzieć, co idzie po \"is\", model potrzebuje kilku faktów naraz: słowa tuż przed, o co toczy się pytanie i o jaki kraj chodzi.",
          "Dlatego attention działa jako 32 <b>głowy</b> (attention heads) — każda rzutuje 4 096 liczb na 128 za pomocą własnych macierzy query, key i value."
        ],
        "metrics": [
          {
            "label": "Głowy",
            "value": "32"
          },
          {
            "label": "Każda",
            "value": "128 liczb"
          },
          {
            "label": "Razem",
            "value": "32 × 128 = 4 096"
          }
        ]
      },
      {
        "title": "Głowa 1: słowo tuż przed",
        "text": [
          "Głowa 1 prawie zawsze kładzie swoją wagę na poprzedni token. Z \"is\" patrzy na \"France\".",
          "Takie głowy — <b>previous-token head</b> — pojawiają się niemal w każdym wytrenowanym modelu."
        ],
        "flows": [
          "France"
        ]
      },
      {
        "title": "Głowa 2: o co pytamy",
        "text": [
          "Głowa 2 z \"is\" sięga trzy słowa wstecz do \"capital\": tym właśnie musi być odpowiedź.",
          "Każda głowa <b>specjalizuje się</b> podczas treningu: nikt nie przydziela pytań, pojawiają się same, bo obniżają stratę."
        ],
        "flows": [
          "capital"
        ]
      },
      {
        "title": "Głowa 3 i 29 kolejnych w tym samym czasie",
        "text": [
          "Przy \" France\" głowa 3 łączy się wstecz z \"capital\": stolica Francji. Wszystkie 32 głowy działają równolegle, <b>każda na własnych</b> 128 liczbach.",
          "Te trzy przykłady są uproszczone; prawdziwe głowy są bardziej złożone i wiele z nich pełni po kilka ról."
        ],
        "flows": [
          "France",
          "capital",
          "capital"
        ]
      },
      {
        "title": "Połącz odpowiedzi z powrotem",
        "text": [
          "Każda głowa zwraca 128 liczb. Postawione obok siebie <b>łączą się</b> (concatenate) z powrotem w 32 × 128 = 4 096, a jeszcze jedna wyuczona macierz je miesza.",
          "Teraz wektor przy \"is\" niesie znaczenie „stolica Francji, zaraz po tym”: gotowe na \" Paris\"."
        ],
        "takeaway": "Wiele małych głów zadaje różne pytania równolegle; ich odpowiedzi łączą się w jeden wektor.",
        "metrics": [
          {
            "label": "Głowy × rozmiar",
            "value": "32 × 128 = 4 096"
          }
        ],
        "flows": [
          "128",
          "128",
          "128"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model ma rozmiar ukryty 2 048 i 16 głów. Ile liczb ma query każdej głowy?",
        "options": [
          "16",
          "128",
          "2 048",
          "32 768"
        ],
        "why": "Rozmiar ukryty dzieli się równo między głowy: 2 048 ÷ 16 = 128."
      },
      {
        "q": "Dlaczego używa się 32 głów po 128 zamiast jednej głowy o rozmiarze 4 096?",
        "options": [
          "Jedna duża głowa liczy się zbyt wolno",
          "Jedna głowa daje jeden zestaw wag na token, więc może śledzić tylko jedną relację naraz; wiele głów śledzi wiele",
          "Głowy są potrzebne do blokowania przyszłych tokenów",
          "Każda głowa obsługuje jedną z 32 warstw"
        ],
        "why": "Pojedynczy softmax może rozłożyć tylko jeden wzorzec uwagi. Osobne głowy pozwalają tokenowi patrzeć naraz na poprzednie słowo, podmiot i inne elementy."
      }
    ]
  }
});
