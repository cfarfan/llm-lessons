// Polski: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "thinking-tokens-as-scratchpad": {
    "title": "Tokeny myślenia to pamięć robocza",
    "summary": "Ana pyta o 17 × 24: rzucone od razu daje błędny wynik, a rozpisane krok po kroku prowadzi do 408.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "zadaje rachunek"
      },
      "model": {
        "label": "Model czatowy",
        "sub": "32 warstwy na token"
      },
      "direct": {
        "label": "Odpowiedź wprost",
        "sub": "bez zapisanych kroków"
      },
      "pad": {
        "label": "Brudnopis",
        "sub": "17 × 20 = 340"
      },
      "final": {
        "label": "Końcowa odp.",
        "sub": "340 + 68 = 408"
      }
    },
    "edges": {
      "a-m": "17 × 24?",
      "m-d": "od razu",
      "m-p": "zapisz",
      "p-m": "odczytaj",
      "m-f": "odpowiedź"
    },
    "steps": [
      {
        "title": "Tyle samo pracy dla każdego tokena",
        "text": [
          "Ana pyta model czatowy: „Ile to 17 × 24?”. Model tworzy po jednym tokenie naraz.",
          "Każdy token dostaje dokładnie jeden <b>forward pass</b>: te same 32 warstwy, tyle samo obliczeń, niezależnie od tego, czy tokenem jest \"the\", czy trudna część rachunku."
        ],
        "metrics": [
          {
            "label": "Warstwy na token",
            "value": "32"
          },
          {
            "label": "Pytanie",
            "value": "17 × 24"
          }
        ],
        "flows": [
          "17 × 24?"
        ]
      },
      {
        "title": "Odpowiedź rzucona od razu bywa błędna",
        "text": [
          "Poproszony o natychmiastową odpowiedź, model musi wykonać całe mnożenie w przejściach dla pierwszego jednego lub dwóch tokenów odpowiedzi.",
          "Ten <b>stały budżet</b> tu nie wystarcza: pisze 418, co wygląda dobrze, ale jest błędne."
        ],
        "subs": {
          "direct": "418 (błąd)"
        },
        "metrics": [
          {
            "label": "Odpowiedź",
            "value": "418"
          },
          {
            "label": "Poprawna",
            "value": "408"
          }
        ],
        "flows": [
          "418"
        ]
      },
      {
        "title": "Zamiast tego zapisz kroki",
        "text": [
          "Teraz model najpierw zapisuje obliczenia: „17 × 20 = 340”. To zapisane rozumowanie to <b>łańcuch myśli</b> (chain of thought).",
          "Każdy krok jest na tyle mały, by policzyć go poprawnie w kilku przejściach, a każdy napisany token kupuje kolejny forward pass."
        ],
        "metrics": [
          {
            "label": "Krok 1",
            "value": "340"
          }
        ],
        "flows": [
          "17 × 20 = 340"
        ]
      },
      {
        "title": "Zapisane tokeny są czytane z powrotem",
        "text": [
          "Każdy nowy token patrzy przez attention na wszystkie wcześniejsze, więc „340” zostaje dostępne, gdy model liczy „17 × 4 = 68”.",
          "Napisany przez niego tekst działa jak <b>pamięć robocza</b>: wyniki cząstkowe zostają na kartce, a nie ściśnięte w jednym przejściu."
        ],
        "takeaway": "To, co model napisze, może przeczytać ponownie przy kolejnym tokenie.",
        "subs": {
          "pad": "340 oraz 68"
        },
        "metrics": [
          {
            "label": "Krok 1",
            "value": "340"
          },
          {
            "label": "Krok 2",
            "value": "68"
          }
        ],
        "flows": [
          "340",
          "17 × 4 = 68"
        ]
      },
      {
        "title": "Więcej tokenów, więcej obliczeń, dobra odpowiedź",
        "text": [
          "Dodanie dwóch zachowanych wyników, 340 + 68, daje 408. Poprawnie.",
          "Te dodatkowe <b>tokeny myślenia</b> (thinking tokens) kosztują czas, ale pozwalają modelowi poświęcić więcej obliczeń na trudne pytanie i utrzymać wyniki cząstkowe."
        ],
        "takeaway": "Tokeny myślenia wymieniają czas na obliczenia i pamięć.",
        "metrics": [
          {
            "label": "Wprost",
            "value": "418 ✗"
          },
          {
            "label": "Rozpisane",
            "value": "408 ✓"
          }
        ],
        "flows": [
          "340 + 68",
          "408"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model odpowiada błędnie na „Ile to 38 × 46?”, gdy ma podać samą liczbę, a poprawnie, gdy może pokazać obliczenia. Dlaczego?",
        "options": [
          "Pokazywanie obliczeń powiększa forward pass każdego tokena",
          "Każdy zapisany krok dodaje kolejne forward passy i trzyma wyniki cząstkowe w tekście, który model czyta z powrotem",
          "Pokazywanie obliczeń włącza wbudowany kalkulator",
          "Odpowiedź z samą liczbą używa mniejszego modelu"
        ],
        "why": "Obliczenia na token są stałe. Więcej tokenów oznacza więcej przejść, a zapisane kroki zostają w kontekście jako pamięć robocza."
      }
    ]
  },
  "test-time-compute": {
    "title": "Wydaj więcej w czasie odpowiedzi",
    "summary": "Ten sam model dostaje więcej tokenów myślenia lub więcej prób: trudne zadanie rośnie z 20% do 78% trafień, łatwe stoi w miejscu, a rachunek rośnie.",
    "nodes": {
      "easy": {
        "label": "Łatwe pytanie",
        "sub": "stolica Francji?",
        "tag": "pyta Ana"
      },
      "hard": {
        "label": "Trudne pytanie",
        "sub": "geometria olimpijska",
        "tag": "pyta Ana"
      },
      "model": {
        "label": "Ten sam model",
        "sub": "myśli 0 tokenów"
      },
      "vote": {
        "label": "Głosowanie większościowe",
        "sub": "najczęstsza odpowiedź"
      },
      "eacc": {
        "label": "Łatwe: trafia",
        "sub": "95% przypadków"
      },
      "hacc": {
        "label": "Trudne: trafia",
        "sub": "20% przypadków"
      },
      "rule": {
        "label": "Wydawaj tam, gdzie warto",
        "sub": "łatwe: od razu · trudne: myśl"
      }
    },
    "edges": {
      "m-e": "odpowiedź",
      "m-h": "odpowiedź"
    },
    "steps": [
      {
        "title": "Dwa pytania, zero myślenia",
        "text": [
          "Ana zadaje jednemu modelowi dwa pytania i pozwala mu odpowiedzieć od razu. Na łatwym trafia w 95% przypadków; na trudnym zadaniu z geometrii — w 20%.",
          "Liczba tokenów, przez które może najpierw pomyśleć, to jego <b>budżet myślenia</b> (thinking budget). Tutaj wynosi zero. (Wszystkie liczby krzywej w tej lekcji są poglądowe.)"
        ],
        "metrics": [
          {
            "label": "Tokeny myślenia",
            "value": "0"
          },
          {
            "label": "Trudne trafione",
            "value": "20%"
          }
        ],
        "flows": [
          "łatwe",
          "trudne",
          "Paris",
          "strzał"
        ]
      },
      {
        "title": "Najpierw pomyśl przez 1 000 tokenów",
        "text": [
          "Teraz każdą odpowiedź może poprzedzić 1 000 tokenów myślenia. Trudne pytanie skacze do 45%; łatwe ledwo drgnęło, z 95% na 96%.",
          "Obliczenia wydane podczas odpowiadania, a nie podczas treningu, nazywają się <b>test-time compute</b>."
        ],
        "subs": {
          "model": "myśli 1 000 tokenów",
          "eacc": "96% przypadków",
          "hacc": "45% przypadków"
        },
        "metrics": [
          {
            "label": "Tokeny myślenia",
            "value": "1 000"
          },
          {
            "label": "Trudne trafione",
            "value": "45%"
          },
          {
            "label": "Czekanie",
            "value": "≈ 4 s"
          }
        ],
        "flows": [
          "trudne",
          "1 000 tokenów"
        ]
      },
      {
        "title": "Dziesięć razy więcej, mniejszy zysk",
        "text": [
          "Przy 10 000 tokenów trudne pytanie dochodzi do 70%. Dziesięć razy więcej tokenów kupiło 25 kolejnych punktów — tyle samo, co pierwszy tysiąc.",
          "Ta spłaszczająca się krzywa to <b>malejące przychody</b>. Przy najwyżej 240 tokenach/s Ana czeka teraz co najmniej 42 sekundy."
        ],
        "subs": {
          "model": "myśli 10 000 tokenów",
          "hacc": "70% przypadków"
        },
        "metrics": [
          {
            "label": "Tokeny myślenia",
            "value": "10 000"
          },
          {
            "label": "Trudne trafione",
            "value": "70%"
          },
          {
            "label": "Czekanie",
            "value": "≈ 42 s"
          }
        ],
        "flows": [
          "trudne",
          "10 000 tokenów"
        ]
      },
      {
        "title": "Albo zapytaj 8 razy i zagłosuj",
        "text": [
          "Inny sposób wydania budżetu: wylosuj 8 odpowiedzi i zachowaj najczęstszą. Błędne odpowiedzi się rozpraszają; poprawne zwykle się zgadzają.",
          "To <b>głosowanie większościowe</b> (majority voting) podnosi trudne pytanie do 78%, przy 8 próbach po 10 000 tokenów każda: 8 razy więcej tokenów."
        ],
        "subs": {
          "hacc": "78% przypadków"
        },
        "metrics": [
          {
            "label": "Próby",
            "value": "8"
          },
          {
            "label": "Trudne trafione",
            "value": "78%"
          },
          {
            "label": "Tokeny",
            "value": "8 ×"
          }
        ],
        "flows": [
          "8 odpowiedzi",
          "5 z 8 zgodnych"
        ]
      },
      {
        "title": "Wydawaj tam, gdzie się opłaca",
        "text": [
          "Myślenie przez 10 000 tokenów nad stolicą Francji wciąż daje 96%, przy znacznie wyższym koszcie.",
          "Dlatego modele rozumujące używają <b>adaptacyjnego budżetu</b>: na łatwe pytania odpowiadają od razu, a długo myślą tylko nad trudnymi. Wiele API pozwala ustawić ten wysiłek."
        ],
        "takeaway": "Więcej myślenia pomaga w trudnych zadaniach, kosztuje czas i pieniądze, a w łatwych nic nie daje.",
        "subs": {
          "model": "budżet per pytanie",
          "eacc": "95%, bez myślenia"
        },
        "metrics": [
          {
            "label": "Łatwe, 0 tokenów",
            "value": "95%"
          },
          {
            "label": "Łatwe, 10 000",
            "value": "96%"
          }
        ],
        "flows": [
          "łatwe",
          "Paris, od razu"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bot supportowy odpowiada na „Jakie macie godziny otwarcia?” z wysiłkiem rozumowania ustawionym na maksimum. Co się zmienia?",
        "options": [
          "Odpowiedzi stają się znacznie dokładniejsze",
          "Niewielki zysk dokładności, ale wolniejsze i droższe odpowiedzi",
          "Model lepiej zapamiętuje godziny na następny raz",
          "Nic: tokeny myślenia są darmowe"
        ],
        "why": "Test-time compute opłaca się przy trudnych zadaniach. Proste sprawdzenie faktu jest już poprawne, więc dodatkowe myślenie dokłada tylko opóźnienie i koszt tokenów."
      },
      {
        "q": "Dlaczego wybranie najczęstszej z 8 wylosowanych odpowiedzi bije pojedynczą próbę w trudnym zadaniu z matematyki?",
        "options": [
          "8 prób jest uśrednianych w jedną lepszą liczbę",
          "Błędne odpowiedzi zwykle się od siebie różnią, a poprawne zwykle się zgadzają",
          "Losowanie 8 razy ponownie trenuje model"
        ],
        "why": "Błędy rozpraszają się na wiele złych odpowiedzi; poprawne ścieżki rozumowania zbiegają się do tego samego wyniku, więc głosowanie mu sprzyja."
      }
    ]
  }
});
