// Polski: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "benchmarks-and-contamination": {
    "title": "Benchmarki i jak dochodzi do wycieku",
    "summary": "Nowy model zdobywa 90% w publicznym benchmarku z matematyki, a potem 60% na świeżo przepisanych tych samych pytaniach: test wyciekł do jego danych treningowych.",
    "nodes": {
      "bench": {
        "label": "Benchmark mat.",
        "sub": "1 000 pytań + odpowiedzi"
      },
      "web": {
        "label": "Zrzut sieci",
        "sub": "tekst treningowy"
      },
      "model": {
        "label": "Nowy model",
        "sub": "z laboratorium"
      },
      "score": {
        "label": "Wynik",
        "sub": "90% na benchmarku"
      },
      "fresh": {
        "label": "Świeże przepisanie",
        "sub": "te same umiejętności, nowe słowa"
      }
    },
    "edges": {
      "b-m": "pytania",
      "m-s": "ocenione",
      "b-w": "wrzucone w sieć",
      "w-m": "trenowany na",
      "f-m": "nowy test"
    },
    "steps": [
      {
        "title": "Stały test ze znanymi odpowiedziami",
        "text": [
          "<b>Benchmark</b> to stały zestaw pytań ze znanymi odpowiedziami: tutaj 1 000 zadań z matematyki. Każde laboratorium go uruchamia i dostaje porównywalną liczbę.",
          "Nowy model laboratorium odpowiada na nie, a skrypt sprawdza każdą odpowiedź. Zdobywa 90% (liczby poglądowe)."
        ],
        "metrics": [
          {
            "label": "Pytania",
            "value": "1 000"
          },
          {
            "label": "Wynik",
            "value": "90%"
          }
        ],
        "flows": [
          "1 000 pytań",
          "odpowiedzi"
        ]
      },
      {
        "title": "Test jest publiczny",
        "text": [
          "Benchmark opublikowano lata temu. Jego pytania wraz z rozwiązaniami leżą teraz w artykułach, repozytoriach GitHub i na forach.",
          "Wszystko, co publiczne, trafia do zrzutu sieci. To <b>wyciek</b>: egzamin leży tam, skąd uczą się studenci."
        ],
        "subs": {
          "web": "zawiera test"
        },
        "metrics": [
          {
            "label": "Wynik",
            "value": "90%"
          }
        ],
        "flows": [
          "pytanie + odp."
        ]
      },
      {
        "title": "Model nauczył się egzaminu",
        "text": [
          "Laboratorium robi pre-training na tym zrzucie, więc model przeczytał wiele pytań testowych tuż obok ich odpowiedzi.",
          "Dane testowe wewnątrz danych treningowych to <b>zanieczyszczenie</b> (contamination). Model może odtwarzać odpowiedzi zamiast rozwiązywać zadania, a wynik nie mówi już, co zrobił."
        ],
        "subs": {
          "score": "90%, ale czemu?"
        },
        "metrics": [
          {
            "label": "Wynik",
            "value": "90%?"
          }
        ],
        "flows": [
          "zapamiętane"
        ]
      },
      {
        "title": "Świeże przepisanie mówi prawdę",
        "text": [
          "Przepisz te same 1 000 zadań z nowymi liczbami i słowami: te same umiejętności, ta sama trudność, nigdy niepublikowane online.",
          "Na tej wersji <b>held-out</b> model zdobywa 60%. Trzydzieści punktów ze starego wyniku to była pamięć, nie matematyka."
        ],
        "takeaway": "Duży spadek na przepisanym teście oznacza, że model widział egzamin.",
        "subs": {
          "score": "60% na przepisanym"
        },
        "metrics": [
          {
            "label": "Wyciekły zbiór",
            "value": "90%"
          },
          {
            "label": "Świeży zbiór",
            "value": "60%"
          },
          {
            "label": "Różnica",
            "value": "30 pkt"
          }
        ],
        "flows": [
          "nowe pytania",
          "odpowiedzi"
        ]
      },
      {
        "title": "Trzymaj test z dala od treningu",
        "text": [
          "Laboratoria walczą z tym przez <b>dekontaminację</b>: przeszukują tekst treningowy pod kątem pytań testowych (długich pasujących ciągów słów) i je usuwają.",
          "Ewaluatorzy utrzymują też prywatne zbiory testowe i piszą nowe pytania po dacie treningu modelu."
        ],
        "takeaway": "Benchmark mierzy umiejętności tylko dopóty, dopóki model go nie widział.",
        "subs": {
          "web": "pytania testowe usunięte"
        },
        "labels": {
          "b-w": "odfiltrowane"
        },
        "metrics": [
          {
            "label": "Ufaj wynikowi, gdy",
            "value": "test niewidziany"
          }
        ],
        "flows": [
          "czysty tekst"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model zdobywa 95% na benchmarku programistycznym z 2021 roku i 55% na nowym, napisanym w zeszłym miesiącu na tym samym poziomie. Jaka jest najbardziej prawdopodobna przyczyna?",
        "options": [
          "Nowy benchmark przypadkiem jest trudniejszy",
          "Benchmark z 2021 roku wyciekł do danych treningowych",
          "Model pogorszył się od 2021 roku",
          "Benchmarki programistyczne zawsze są zaszumione"
        ],
        "why": "Ta sama umiejętność, ten sam poziom, ogromna różnica: stary test prawdopodobnie leżał w sieci i trafił do danych treningowych, więc część z 95% to odtwarzanie z pamięci."
      },
      {
        "q": "Chcesz sprawdzić, czy wynik 90% jest prawdziwy. Jakie jest najtańsze solidne sprawdzenie?",
        "options": [
          "Uruchomić ten sam benchmark ponownie",
          "Ocenić model na przepisanej wersji pytań, której nie mógł widzieć",
          "Zapytać model, czy widział ten test"
        ],
        "why": "Ponowne uruchomienie powtarza to samo zanieczyszczenie, a model nie potrafi wiarygodnie powiedzieć, na czym był trenowany. Świeża, niewidziana wersja mierzy realną umiejętność."
      }
    ]
  },
  "perplexity": {
    "title": "Perplexity: jak bardzo model jest zaskoczony",
    "summary": "Model bazowy czyta niewidziany wcześniej tekst: jego średnia strata 1,386 na token zamienia się w perplexity 4 — taką niepewność jak wybór spośród 4 równych opcji.",
    "nodes": {
      "text": {
        "label": "Niewidziany tekst",
        "sub": "nigdy w treningu"
      },
      "model": {
        "label": "Model A",
        "sub": "model bazowy"
      },
      "probs": {
        "label": "p(prawdziwy token)",
        "sub": "0,5 · 0,5 · 0,125 · 0,125"
      },
      "loss": {
        "label": "Średnia strata",
        "sub": "?"
      },
      "ppl": {
        "label": "Perplexity",
        "sub": "?"
      },
      "modelb": {
        "label": "Model B",
        "sub": "model bazowy"
      },
      "note": {
        "label": "To nie ocena czatu",
        "sub": "nic nie mówi o pomocności"
      }
    },
    "edges": {
      "t-m": "czyta",
      "m-p": "strzały",
      "p-l": "−ln, średnia",
      "l-p": "e^strata",
      "t-b": "ten sam tekst",
      "b-p": "strata 1,792"
    },
    "steps": [
      {
        "title": "Oceń każdy strzał na niewidzianym tekście",
        "text": [
          "Daj modelowi bazowemu tekst, na którym nigdy nie trenował, i sprawdź na każdej pozycji, jakie prawdopodobieństwo przypisał tokenowi, który naprawdę nastąpił.",
          "Tu cztery pozycje dostają 0,5, 0,5, 0,125 i 0,125. Niskie prawdopodobieństwo oznacza, że model był zaskoczony: duże <b>zaskoczenie</b>."
        ],
        "metrics": [
          {
            "label": "Pozycje",
            "value": "4"
          },
          {
            "label": "Najniższe p",
            "value": "0,125"
          }
        ],
        "flows": [
          "4 tokeny",
          "p = 0,5, 0,125…"
        ]
      },
      {
        "title": "Zamień strzały w jedną stratę",
        "text": [
          "Strata na każdej pozycji to −ln p, jak w pre-trainingu: 0,693, 0,693, 2,079 i 2,079. Sumują się do 5,545.",
          "Podzielone przez 4 pozycje dają <b>średnią stratę</b> (cross-entropy) równą 1,386 na token."
        ],
        "subs": {
          "loss": "1,386 na token"
        },
        "metrics": [
          {
            "label": "Suma strat",
            "value": "5,545"
          },
          {
            "label": "Średnia",
            "value": "1,386"
          }
        ],
        "flows": [
          "5,545 / 4"
        ]
      },
      {
        "title": "Odwróć logarytm",
        "text": [
          "Podnieś e do potęgi średniej straty: <code>e^1,386 = 4,0</code>. Ta liczba to <b>perplexity</b>.",
          "Ta sama informacja co strata, ale w skali, którą łatwo sobie wyobrazić."
        ],
        "subs": {
          "ppl": "4,0"
        },
        "metrics": [
          {
            "label": "Średnia strata",
            "value": "1,386"
          },
          {
            "label": "Perplexity",
            "value": "4,0"
          }
        ],
        "flows": [
          "e^1,386"
        ]
      },
      {
        "title": "Co oznacza „4”",
        "text": [
          "Perplexity 4 oznacza, że model jest średnio tak niepewny, jakby wybierał spośród 4 równie prawdopodobnych tokenów.",
          "Myśl o tym jak o <b>współczynniku rozgałęzienia</b> modelu. Idealny model dostaje 1; model strzelający losowo z 32 000 tokenów dostaje 32 000. Im mniej, tym lepiej."
        ],
        "takeaway": "Perplexity = e^(średnia strata): liczba równych opcji, między którymi model się waha.",
        "subs": {
          "ppl": "4,0: jak 4 równe opcje"
        },
        "metrics": [
          {
            "label": "Ideał",
            "value": "1"
          },
          {
            "label": "Ten model",
            "value": "4,0"
          },
          {
            "label": "Losowy strzał",
            "value": "32 000"
          }
        ]
      },
      {
        "title": "Porównuj modele na tym samym tekście",
        "text": [
          "Model B czyta ten sam tekst i ma średnią stratę 1,792: perplexity <code>e^1,792 = 6,0</code>. Model A przewiduje ten tekst lepiej.",
          "Porównanie jest uczciwe tylko na tym samym tekście i z <b>tym samym tokenizerem</b>: tokenizer z dłuższymi tokenami ma mniej strzałów, ale trudniejszych."
        ],
        "subs": {
          "ppl": "A: 4,0 · B: 6,0"
        },
        "metrics": [
          {
            "label": "Model A",
            "value": "4,0"
          },
          {
            "label": "Model B",
            "value": "6,0"
          }
        ],
        "flows": [
          "te same 4 tokeny",
          "6,0"
        ]
      },
      {
        "title": "Czego ci nie powie",
        "text": [
          "Perplexity mierzy, jak dobrze model przewiduje tekst. Nie mierzy, czy odpowiedzi na czacie są pomocne, prawdziwe albo bezpieczne.",
          "Po alignmencie model czatowy ma często <em>wyższe</em> perplexity na tekście z sieci, a jest dużo bardziej użyteczny. Używaj go dla <b>modeli bazowych</b>; modele czatowe oceniaj innymi testami."
        ],
        "takeaway": "Niższe perplexity = lepsze przewidywanie kolejnego tokena, nie lepszy asystent.",
        "metrics": [
          {
            "label": "Dobre dla",
            "value": "modeli bazowych"
          },
          {
            "label": "Nie dla",
            "value": "jakości czatu"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Na tym samym niewidzianym tekście z tym samym tokenizerem model X ma perplexity 8, a model Y ma perplexity 5. Co możesz stwierdzić?",
        "options": [
          "X jest lepszy: wyższa liczba oznacza więcej wiedzy",
          "Y lepiej przewiduje ten tekst",
          "Y będzie bardziej pomocnym chatbotem",
          "Nic: perplexity nigdy nie da się porównywać"
        ],
        "why": "Niższe perplexity oznacza mniejsze zaskoczenie prawdziwymi kolejnymi tokenami. Nie mówi nic bezpośrednio o pomocności na czacie."
      },
      {
        "q": "Średnia strata modelu na tekście to ln 2 ≈ 0,693. Ile wynosi jego perplexity?",
        "options": [
          "0,693",
          "2",
          "1,386",
          "0,5"
        ],
        "why": "Perplexity to e do potęgi średniej straty, a e^(ln 2) = 2: niepewność jak przy rzucie monetą między dwoma tokenami."
      }
    ]
  },
  "arena-elo": {
    "title": "Arena: ludzie głosują, rankingi się ruszają",
    "summary": "Ana porównuje dwie anonimowe odpowiedzi i wybiera słabszego na papierze: Model B (1 200) pokonuje Model A (1 250), a oba rankingi przesuwają się o 18 punktów.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "pyta, czyta, głosuje"
      },
      "arena": {
        "label": "Arena",
        "sub": "ukrywa nazwy"
      },
      "a": {
        "label": "Model A",
        "sub": "ranking 1 250"
      },
      "b": {
        "label": "Model B",
        "sub": "ranking 1 200"
      },
      "board": {
        "label": "Tabela wyników",
        "sub": "A 1 250 · B 1 200"
      }
    },
    "edges": {
      "r-d": "głos"
    },
    "steps": [
      {
        "title": "Ten sam prompt, dwa ukryte modele",
        "text": [
          "Ana wpisuje prompt na Arenie. Ta wysyła go do dwóch losowo wybranych modeli i ukrywa, który jest który.",
          "To <b>ślepe porównanie</b> (blind comparison) sprawia, że znane marki nie wpływają na głos."
        ],
        "subs": {
          "a": "jako „Asystent 1”",
          "b": "jako „Asystent 2”"
        },
        "metrics": [
          {
            "label": "Widoczne nazwy",
            "value": "brak"
          }
        ],
        "flows": [
          "prompt",
          "prompt",
          "prompt"
        ]
      },
      {
        "title": "Ana wybiera lepszą odpowiedź",
        "text": [
          "Obie odpowiedzi pojawiają się obok siebie. Ana uważa, że Asystent 2 jest lepszy, i klika go.",
          "Jeden <b>głos w parze</b> (pairwise vote) mówi tylko „ten pokonał tamtego”, co łatwo ocenić każdemu człowiekowi."
        ],
        "flows": [
          "odp. 1",
          "odp. 2",
          "2 jest lepsza"
        ],
        "callout": "Odpowiedź 2 jest jaśniejsza. Głos: 2"
      },
      {
        "title": "Ranking przewidywał odwrotnie",
        "text": [
          "Odsłonięcie: Asystent 2 to Model B z rankingiem 1 200, przeciwko Modelowi A z 1 250 (poglądowe rankingi). Różnica 50 punktów oznaczała, że A powinien wygrać w 57% przypadków.",
          "Ta prognoza to <b>oczekiwany wynik</b>: <code>1 / (1 + 10^(−50/400)) ≈ 0,57</code> dla A, 0,43 dla B."
        ],
        "subs": {
          "a": "ranking 1 250",
          "b": "ranking 1 200"
        },
        "metrics": [
          {
            "label": "Oczekiwane A",
            "value": "57%"
          },
          {
            "label": "Oczekiwane B",
            "value": "43%"
          }
        ]
      },
      {
        "title": "Głos przesuwa oba rankingi",
        "text": [
          "Aktualizacja <b>rankingu Elo</b> przesuwa każdy model o K × (wynik − oczekiwany). Przy K = 32: B zyskuje 32 × (1 − 0,43) ≈ 18, a A tyle samo traci.",
          "Tabela: B 1 218, A 1 232 (K = 32 jest poglądowe). Dzisiejsza Arena zamiast tego dopasowuje wszystkie głosy naraz modelem Bradleya–Terry’ego; ta sama skala, ta sama logika."
        ],
        "subs": {
          "board": "A 1 232 · B 1 218",
          "a": "ranking 1 232",
          "b": "ranking 1 218"
        },
        "metrics": [
          {
            "label": "Model B",
            "value": "+18"
          },
          {
            "label": "Model A",
            "value": "−18"
          }
        ],
        "flows": [
          "B wygrywa"
        ]
      },
      {
        "title": "Niespodzianki liczą się bardziej",
        "text": [
          "Gdyby wygrał A, jak oczekiwano, zyskałby tylko 32 × (1 − 0,57) ≈ 14. Wynik, który rankingi przewidziały, niewiele je uczy.",
          "<b>Niespodzianka</b> — wygrana słabszego modelu — przesuwa rankingi mocniej. Wygrane z silnymi modelami są warte więcej niż wygrane ze słabymi."
        ],
        "takeaway": "Zmiana rankingu = K × (wynik − oczekiwany): aktualizację napędza zaskoczenie.",
        "metrics": [
          {
            "label": "Niespodzianka (B)",
            "value": "±18"
          },
          {
            "label": "Oczekiwane (A)",
            "value": "±14"
          }
        ]
      },
      {
        "title": "Miliony głosów, jeden ranking",
        "text": [
          "Po milionach głosów na prawdziwych promptach rankingi układają się w tabelę wyników, której trudno wygrać przez wykucie testu.",
          "Jej słabym punktem jest <b>skrzywienie stylistyczne</b> (style bias): głosujący często wolą dłuższe, pewne siebie, ładnie sformatowane odpowiedzi, nawet gdy krótka jest poprawniejsza. Arena oferuje teraz ranking z kontrolą stylu, by to korygować."
        ],
        "takeaway": "Arena rankuje to, co ludzie wolą — co jest bliskie poprawności, ale nie jest z nią tożsame.",
        "metrics": [
          {
            "label": "Prompty",
            "value": "prawdziwi ludzie"
          },
          {
            "label": "Uważaj na",
            "value": "style bias"
          }
        ],
        "flows": [
          "głos",
          "aktualizacja"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model z rankingiem 1 400 pokonuje model z rankingiem 1 100. O ile przesuną się ich rankingi?",
        "options": [
          "Dużo, bo różnica jest wielka",
          "Bardzo niewiele, bo wynik był oczekiwany",
          "Wcale: tylko niespodzianki zmieniają rankingi",
          "Dokładnie o K punktów każdy"
        ],
        "why": "Przy różnicy 300 punktów faworyt miał wygrać w około 85% przypadków, więc K × (1 − 0,85) to mała zmiana."
      },
      {
        "q": "Dlaczego Arena ukrywa nazwy modeli do momentu oddania głosu?",
        "options": [
          "Żeby zaoszczędzić miejsce na ekranie",
          "Żeby ludzie oceniali odpowiedzi, a nie markę",
          "Bo modele nie mają nazw"
        ],
        "why": "Znane nazwy skrzywiają głosy w stronę słynnych modeli; ślepe pary sprawiają, że głos mierzy samą odpowiedź."
      }
    ]
  }
});
