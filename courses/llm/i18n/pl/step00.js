// Polski: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "one-prompt-journey": {
    "title": "Jeden prompt, jeden token",
    "summary": "Ana wpisuje „The capital of France is” i śledzi ten tekst przez całą maszynę, aż pojawi się \" Paris\" i pętla ruszy od nowa.",
    "nodes": {
      "ana": {
        "label": "Prompt Any",
        "sub": "„The capital of France is”"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "5 tokenów → 5 id"
      },
      "emb": {
        "label": "Embeddingi",
        "sub": "5 × 4 096 liczb"
      },
      "layers": {
        "label": "32 warstwy",
        "sub": "mieszają 5 wektorów"
      },
      "scores": {
        "label": "Wyniki",
        "sub": "po jednym na token: 32 000"
      },
      "pick": {
        "label": "Wybór",
        "sub": "\" Paris\" (0,92)"
      }
    },
    "edges": {
      "a-t": "tekst",
      "t-e": "id",
      "e-l": "wektory",
      "l-s": "ostatni wektor",
      "s-p": "prawdopodobieństwa",
      "p-a": "dopisz"
    },
    "steps": [
      {
        "title": "Ana wpisuje pięć słów",
        "text": [
          "Ana wpisuje <em>The capital of France is</em> i wciska Enter. Duży model językowy robi z tym jedną rzecz: zgaduje <b>następny token</b>, czyli mały kawałek tekstu.",
          "Prześledź prompt przez maszynę, blok po bloku."
        ],
        "metrics": [
          {
            "label": "Wpisane słowa",
            "value": "5"
          }
        ]
      },
      {
        "title": "Tekst staje się identyfikatorami tokenów",
        "text": [
          "Model nie potrafi czytać liter. <b>Tokenizer</b> tnie tekst na kawałki, które zna, i zamienia każdy z nich na liczbę.",
          "Prompt Any staje się 5 tokenami: The, capital, of, France, is."
        ],
        "metrics": [
          {
            "label": "Tokeny",
            "value": "5"
          }
        ],
        "flows": [
          "tekst"
        ],
        "callout": "GPT-2 id: 464 · 3139 · 286 · 4881 · 318"
      },
      {
        "title": "Każde id staje się listą liczb",
        "text": [
          "Każde id wybiera wiersz z tabeli. Ten wiersz to <b>embedding</b>: 4 096 liczb reprezentujących dany token.",
          "Teraz prompt to 5 list po 4 096 liczb — razem 20 480 liczb. Od tego miejsca to już sama arytmetyka."
        ],
        "metrics": [
          {
            "label": "Liczb na token",
            "value": "4 096"
          },
          {
            "label": "Dla 5 tokenów",
            "value": "20 480"
          }
        ],
        "flows": [
          "5 id"
        ]
      },
      {
        "title": "32 warstwy mieszają tokeny",
        "text": [
          "Wektory przechodzą przez 32 <b>warstwy</b>. W każdej z nich każdy token patrzy na wcześniejsze tokeny, pobiera to, czego potrzebuje, i zostaje przetworzony.",
          "Na samej górze wektor przy <em>is</em> niesie informację: „następna będzie stolica Francji”."
        ],
        "metrics": [
          {
            "label": "Warstwy",
            "value": "32"
          },
          {
            "label": "Parametry",
            "value": "7 miliardów"
          }
        ],
        "flows": [
          "5 wektorów"
        ]
      },
      {
        "title": "Po jednym wyniku dla każdego znanego tokena",
        "text": [
          "Używany jest tylko ostatni wektor. Zamienia się go na jeden wynik dla każdego z 32 000 tokenów w słowniku, a wyniki na <b>prawdopodobieństwa</b> sumujące się do 1.",
          "\" Paris\" dostaje 0,92, \" the\" 0,03, \" a\" 0,02, \" located\" 0,01 (liczby poglądowe)."
        ],
        "subs": {
          "scores": "Paris 0,92 · the 0,03 · a 0,02"
        },
        "metrics": [
          {
            "label": "Słownik",
            "value": "32 000"
          },
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "ostatni wektor"
        ]
      },
      {
        "title": "Wybierz, dopisz, powtórz",
        "text": [
          "Model wybiera \" Paris\" i dopisuje ten token. Prompt ma teraz 6 tokenów i cały przebieg rusza od nowa, żeby wyznaczyć kolejny.",
          "Jeden token na przebieg, aż do tokena stopu lub limitu długości. Taki sposób generowania tekstu nazywa się <b>autoregresyjnym</b>."
        ],
        "takeaway": "LLM to pętla: tekst na wejściu, jeden token na wyjściu, dopisz, powtórz.",
        "subs": {
          "ana": "„The capital of France is Paris”"
        },
        "metrics": [
          {
            "label": "Tokenów teraz",
            "value": "6"
          },
          {
            "label": "Tokenów na przebieg",
            "value": "1"
          }
        ],
        "flows": [
          "0,92",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ana prosi o odpowiedź długości 300 tokenów. Mniej więcej ile przejść przez 32 warstwy wykona model, żeby ją napisać?",
        "options": [
          "1 — cała odpowiedź powstaje naraz",
          "Około 32 — po jednym na warstwę",
          "Około 300 — po jednym na token",
          "Około 32 000 — po jednym na token ze słownika"
        ],
        "why": "Każdy przebieg wytwarza jeden token, który jest dopisywany przed kolejnym przebiegiem. Odpowiedź na 300 tokenów wymaga około 300 przebiegów."
      },
      {
        "q": "Gdzie dokładnie zapada decyzja o wyborze \" Paris\"?",
        "options": [
          "Tokenizer wyszukuje to w tabeli faktów",
          "Ostatni wektor zamienia się w prawdopodobieństwa dla wszystkich 32 000 tokenów i jeden z nich zostaje wybrany",
          "Embedding słowa \" France\" już zawiera słowo \" Paris\"",
          "32 warstwy głosują po kolei na jedno słowo"
        ],
        "why": "Wybiera dopiero ostatni krok: wyniki dla całego słownika stają się prawdopodobieństwami i na ich podstawie wybierany jest następny token."
      }
    ]
  },
  "what-a-model-is": {
    "title": "Model to tylko liczby",
    "summary": "Model 7B to plik o rozmiarze 14 GB zawierający 7 miliardów liczb. Ten sam kod z losowymi liczbami bełkocze; z wytrenowanymi mówi \" Paris\".",
    "nodes": {
      "w": {
        "label": "Plik wag",
        "sub": "7 000 000 000 liczb"
      },
      "code": {
        "label": "Kod modelu",
        "sub": "kilkaset linii"
      },
      "ana": {
        "label": "Ana",
        "sub": "„The capital of France is”"
      },
      "out": {
        "label": "Wyjście",
        "sub": "następny token"
      },
      "lab": {
        "label": "Laboratorium",
        "sub": "tysiące GPU"
      }
    },
    "edges": {
      "a-c": "prompt",
      "w-c": "ładuje",
      "c-o": "token",
      "l-w": "koryguje"
    },
    "steps": [
      {
        "title": "Pobierasz model, dostajesz plik",
        "text": [
          "Pobierasz model „7B” i dostajesz jeden duży plik. W środku jest 7 miliardów liczb zwanych <b>wagami</b> (lub parametrami).",
          "Żadnych słów, faktów ani reguł napisanych przez człowieka. Tylko liczby."
        ],
        "metrics": [
          {
            "label": "Wagi",
            "value": "7 miliardów"
          }
        ]
      },
      {
        "title": "Każda liczba zajmuje 2 bajty",
        "text": [
          "Każda waga jest zapisana jako liczba 16-bitowa: 2 bajty. 7 miliardów × 2 bajty = 14 GB — dlatego pliki modeli są tak duże.",
          "Myśl o każdej wadze jak o jednym <b>pokrętle</b> na gigantycznej konsoli mikserskiej."
        ],
        "subs": {
          "w": "7 mld pokręteł · 14 GB"
        },
        "metrics": [
          {
            "label": "Bajtów na wagę",
            "value": "2"
          },
          {
            "label": "Rozmiar pliku",
            "value": "14 GB"
          }
        ],
        "callout": "0,0132, -0,4107, 0,2290, …"
      },
      {
        "title": "Krótki kod zamienia pokrętła w odpowiedzi",
        "text": [
          "<b>Kod modelu</b> jest krótki: kilkaset linii, które mnożą i dodają liczby z promptu razem z wagami.",
          "Jest taki sam dla każdego modelu o tej architekturze. Kod mówi, jak liczyć; wagi decydują, co wyjdzie."
        ],
        "metrics": [
          {
            "label": "Kod",
            "value": "~ 300 linii"
          },
          {
            "label": "Wagi",
            "value": "14 GB"
          }
        ],
        "flows": [
          "14 GB",
          "prompt",
          "token"
        ]
      },
      {
        "title": "Losowe pokrętła: bełkot",
        "text": [
          "Ustaw wszystkie 7 miliardów pokręteł losowo i uruchom ten sam kod. Ana dostaje bzdury.",
          "Od tego zaczyna każdy model: <b>losowa inicjalizacja</b>. Kod jest w porządku, ale liczby jeszcze nic nie znaczą."
        ],
        "subs": {
          "w": "losowe wartości"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "≈ 1 na 32 000"
          }
        ],
        "flows": [
          "prompt",
          "zq"
        ],
        "callout": "\"…is zq lamp ownership 77\""
      },
      {
        "title": "Trening zmienia wyłącznie liczby",
        "text": [
          "Laboratorium pokazuje modelowi biliony tokenów tekstu. Po każdej partii każde pokrętło jest lekko przekręcane w stronę lepszych strzałów.",
          "To właśnie <b>trening</b>. Nigdy nie pisze kodu ani reguł — zmienia tylko 7 miliardów liczb."
        ],
        "subs": {
          "w": "wytrenowany na 2 bln tokenów"
        },
        "metrics": [
          {
            "label": "Tekst treningowy",
            "value": "2 biliony tokenów"
          },
          {
            "label": "Moc obliczeniowa",
            "value": "GPU × tygodnie"
          }
        ],
        "flows": [
          "korekta"
        ]
      },
      {
        "title": "Wytrenowane pokrętła: Paris",
        "text": [
          "Ten sam kod, ten sam prompt, nowe liczby. Teraz na wyjściu pojawia się \" Paris\" z prawdopodobieństwem 0,92.",
          "<b>Model</b> to więc kod plus wagi, a w wagach mieszka wszystko, czego się nauczył. Podmieniasz plik — podmieniasz model."
        ],
        "takeaway": "Ten sam kod, inne liczby, inny model. Trening zmienia wyłącznie liczby.",
        "subs": {
          "out": "\" Paris\" (0,92)"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "14 GB",
          "prompt",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dwie firmy wypuszczają modele 7B z dokładnie takim samym kodem modelu. Dlaczego mogą zachowywać się zupełnie inaczej?",
        "options": [
          "Jedna z nich musiała po cichu zmienić kod",
          "Mają różne wagi, bo trenowano je na innych danych",
          "Jeden plik ma 14 GB, a drugi 7 GB",
          "Używają różnych tokenizerów; wagi nie mają znaczenia"
        ],
        "why": "Zachowanie mieszka w wagach. Ta sama architektura z innymi danymi treningowymi daje inne liczby, a więc inny model."
      },
      {
        "q": "Model z 13 miliardami parametrów jest zapisany po 2 bajty na wagę. Mniej więcej jak duży jest plik?",
        "options": [
          "13 GB",
          "26 GB",
          "6,5 GB",
          "2 GB"
        ],
        "why": "13 miliardów wag × 2 bajty = 26 miliardów bajtów ≈ 26 GB. Parametry × bajty na parametr dają rozmiar pliku."
      }
    ]
  }
});
