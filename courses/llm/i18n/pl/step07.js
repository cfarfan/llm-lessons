// Polski: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "sft-loss-on-answers": {
    "title": "Fine-tuning ocenia tylko odpowiedź",
    "summary": "Supervised fine-tuning używa tej samej straty następnego tokena co pre-training, ale w rozmowie w szablonie 12 tokenów promptu jest zamaskowanych, więc ocenianych jest tylko 8 tokenów odpowiedzi.",
    "nodes": {
      "ex": {
        "label": "Jeden przykład czatu",
        "sub": "20 tokenów"
      },
      "prompt": {
        "label": "Tokeny promptu",
        "sub": "szablon + pytanie"
      },
      "ans": {
        "label": "Tokeny odpowiedzi",
        "sub": "odpowiedź + token końca"
      },
      "loss": {
        "label": "Strata",
        "sub": "następny token, −ln p"
      }
    },
    "edges": {
      "e-l": "wszystkie 20",
      "e-p": "12",
      "e-a": "8",
      "p-l": "zamaskowane",
      "a-l": "oceniane"
    },
    "steps": [
      {
        "title": "Ta sama strata, nowe dane",
        "text": [
          "<b>Supervised fine-tuning</b> (SFT) trenuje model po pre-trainingu na przykładach rozmów takich jak z poprzedniego kroku. Cel się nie zmienia: przewiduj każdy następny token, strata −ln p.",
          "Jeden przykład: pytanie Any i odpowiedź w chat template, 20 tokenów."
        ],
        "metrics": [
          {
            "label": "Tokeny",
            "value": "20"
          },
          {
            "label": "Cel",
            "value": "następny token"
          }
        ],
        "flows": [
          "20 tokenów"
        ]
      },
      {
        "title": "Dwa rodzaje tokenów",
        "text": [
          "Licząc prosto (bez znaków nowej linii), 12 tokenów to prompt: tokeny specjalne plus „What is the capital of France?”. 8 to <b>tokeny asystenta</b>: „The capital of France is Paris.” plus token końca tury.",
          "Tylko jedną z tych części model ma się nauczyć pisać."
        ],
        "metrics": [
          {
            "label": "Prompt",
            "value": "12"
          },
          {
            "label": "Odpowiedź",
            "value": "8"
          }
        ],
        "flows": [
          "12 prompt",
          "8 odpowiedź"
        ]
      },
      {
        "title": "Zamaskuj prompt",
        "text": [
          "Pozycje promptu dostają <b>maskę straty</b> (loss mask): ich etykieta to −100, którą funkcja straty w PyTorchu pomija. Model wciąż czyta je jako kontekst, ale nigdy nie jest z nich oceniany."
        ],
        "subs": {
          "prompt": "czytane, nieoceniane"
        },
        "flows": [
          "pominięte"
        ],
        "callout": "etykiety: −100 × 12"
      },
      {
        "title": "Oceń odpowiedź, łącznie ze stopem",
        "text": [
          "Strata jest uśredniana wyłącznie po 8 tokenach odpowiedzi: liczy się 8 z 20 pozycji. Ostatnią z nich jest token końca tury, więc model <b>uczy się też zatrzymywać</b>."
        ],
        "subs": {
          "loss": "średnia z 8 tokenów"
        },
        "metrics": [
          {
            "label": "Oceniane",
            "value": "8 z 20"
          },
          {
            "label": "Udział",
            "value": "40%"
          }
        ],
        "flows": [
          "8 ocenianych"
        ]
      },
      {
        "title": "Dlaczego nie oceniać też pytania?",
        "text": [
          "Ocenianie promptu marnowałoby trening na <b>naśladowanie użytkownika</b>: zgadywanie, o co ludzie pytają, zamiast jak odpowiadać. Dzięki masce każdy gradient idzie w zachowanie asystenta.",
          "Ta sama strata następnego tokena co w pre-trainingu; zmieniły się tylko oceniane pozycje."
        ],
        "takeaway": "SFT = strata następnego tokena na czatach z zamaskowanym promptem, żeby uczyć tylko odpowiedzi.",
        "flows": [
          "odpowiedź"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Rozmowa treningowa ma 300 tokenów promptu i 50 tokenów odpowiedzi. Ile pozycji wlicza się do straty przy zamaskowanym prompcie?",
        "options": [
          "350",
          "300",
          "50",
          "1"
        ],
        "why": "Oceniane są wyłącznie tokeny asystenta. 300 tokenów promptu nadal służy jako kontekst, ale ich etykiety są ignorowane."
      },
      {
        "q": "Twój pipeline danych przypadkiem maskuje token końca tury razem z promptem. Co najpewniej zobaczysz?",
        "options": [
          "Odpowiedzi, które się nie zatrzymują i ciągną dalej",
          "Krótsze odpowiedzi",
          "Żadnej zmiany"
        ],
        "why": "Model uczy się generować token końca tylko wtedy, gdy ta pozycja jest oceniana. Zamaskowany nie nauczy się, kiedy przestać."
      }
    ]
  },
  "catastrophic-forgetting": {
    "title": "Naucz się trochę, zapomnij dużo",
    "summary": "Laboratorium ostro robi fine-tuning modelu czatowego na umowach prawnych: wyniki z prawa rosną, kodowanie się sypie. Niższy learning rate, domieszka danych ogólnych i adaptery LoRA ratują oba.",
    "nodes": {
      "base": {
        "label": "Model czatowy",
        "sub": "prawo 55% · kod 60%"
      },
      "legal": {
        "label": "Dane prawne",
        "sub": "50 000 umów"
      },
      "ft": {
        "label": "Fine-tuning",
        "sub": "wysoki LR · 3 epoki"
      },
      "out": {
        "label": "Model prawny",
        "sub": "jeszcze nietrenowany"
      },
      "mix": {
        "label": "Dane ogólne",
        "sub": "20% każdego batcha"
      },
      "lora": {
        "label": "Adaptery LoRA",
        "sub": "małe, trenowalne"
      }
    },
    "edges": {
      "b-f": "wagi",
      "l-f": "umowy",
      "m-f": "kod, czat",
      "a-o": "dołożone"
    },
    "steps": [
      {
        "title": "Kancelaria chce eksperta od prawa",
        "text": [
          "Laboratorium robi fine-tuning modelu czatowego na 50 000 umów dla kancelarii. Przed treningiem model osiąga 55% na teście prawniczym i 60% na teście kodowania (wyniki poglądowe).",
          "To <b>domain fine-tuning</b>: dalszy trening na wąskim rodzaju tekstu."
        ],
        "metrics": [
          {
            "label": "Prawo",
            "value": "55%"
          },
          {
            "label": "Kod",
            "value": "60%"
          }
        ],
        "flows": [
          "wagi 7B",
          "umowy"
        ]
      },
      {
        "title": "Prawo w górę, kod zniknął",
        "text": [
          "Po ostrym treningu (wysoki learning rate, 3 przejścia wyłącznie po tekstach prawnych) wynik z prawa skacze do 80%. Wynik z kodowania spada do 25%.",
          "Utrata starych umiejętności podczas nauki wąskiej nowej to <b>katastroficzne zapominanie</b> (catastrophic forgetting)."
        ],
        "subs": {
          "out": "prawo 80% · kod 25%"
        },
        "metrics": [
          {
            "label": "Prawo",
            "value": "55% → 80%"
          },
          {
            "label": "Kod",
            "value": "60% → 25%"
          }
        ],
        "flows": [
          "nowe wagi"
        ]
      },
      {
        "title": "Każda umiejętność żyje w tych samych wagach",
        "text": [
          "Nie ma osobnej „części od kodu”. Wszystkie umiejętności są rozłożone na tych samych 7 miliardach <b>wspólnych wag</b>. Gradienty z umów ciągną je wyłącznie w stronę umów i nic nie ciągnie z powrotem ku kodowi."
        ],
        "flows": [
          "tylko prawo",
          "kod nadpisany"
        ]
      },
      {
        "title": "Poprawka 1 i 2: łagodniejsze kroki, mieszane dane",
        "text": [
          "Trenuj ponownie z 10× niższym learning rate i jednym przejściem, a 20% każdego batcha wypełnij danymi ogólnymi, w tym kodem. Domieszanie starych typów danych nazywa się <b>replay</b>.",
          "Teraz prawo sięga 77%, a kod trzyma się na 52%."
        ],
        "subs": {
          "ft": "niski LR · 1 epoka",
          "out": "prawo 77% · kod 52%"
        },
        "metrics": [
          {
            "label": "Prawo",
            "value": "77%"
          },
          {
            "label": "Kod",
            "value": "52%"
          }
        ],
        "flows": [
          "80% prawo",
          "20% ogólne",
          "równowaga"
        ]
      },
      {
        "title": "Poprawka 3: zamroź bazę, trenuj adapter",
        "text": [
          "<b>LoRA</b> zamraża wszystkie oryginalne wagi i trenuje dwie cienkie macierze obok każdej dużej. Przy rzędzie 16 macierz 4 096 × 4 096 (16,8 M wag) dostaje 2 × 4 096 × 16 = 131 072 nowych: 0,8%.",
          "Kod zostaje na 59%; kurs FDE pokazuje <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/lora-qlora-one-gpu\">LoRA na jednym GPU</a>."
        ],
        "takeaway": "Trenuj delikatnie, domieszaj dane ogólne albo trenuj sam adapter: nowa umiejętność przy zachowaniu starych.",
        "subs": {
          "base": "zamrożony",
          "out": "prawo 76% · kod 59%"
        },
        "metrics": [
          {
            "label": "Trenowalne",
            "value": "0,8%"
          },
          {
            "label": "Prawo",
            "value": "76%"
          },
          {
            "label": "Kod",
            "value": "59%"
          }
        ],
        "flows": [
          "+0,8% wag"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Po fine-tuningu bota supportowego na 20 000 waszych zgłoszeń nie potrafi już pisać prostego SQL, z którym wcześniej sobie radził. Co się stało?",
        "options": [
          "Halucynacja",
          "Katastroficzne zapominanie",
          "Przepełnienie okna kontekstu",
          "Zmieniła się tokenizacja"
        ],
        "why": "Wąski trening przesunął wspólne wagi z dala od umiejętności, których zgłoszenia nigdy nie ćwiczyły. Domieszanie danych ogólnych albo użycie LoRA temu zapobiega."
      },
      {
        "q": "Która zmiana najlepiej chroni umiejętności ogólne podczas dodawania specjalizacji prawnej?",
        "options": [
          "Podniesienie learning rate, żeby trening skończył się szybciej",
          "Trenowanie przez więcej epok na danych prawnych",
          "Trenowanie adaptera LoRA i domieszanie danych ogólnych do każdego batcha"
        ],
        "why": "LoRA zostawia bazowe wagi nietknięte, a domieszane dane ogólne ciągną model z powrotem w stronę dawnych umiejętności."
      }
    ]
  }
});
