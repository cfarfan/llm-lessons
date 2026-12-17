// Polski: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "chat-template-special-tokens": {
    "title": "Jak czat staje się jednym tekstem",
    "summary": "Czat Any zostaje owinięty w tokeny specjalne oznaczające, kto mówi; model widzi jedną sekwencję tokenów i uczy się zatrzymywać na tokenie końca tury.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "zadaje pytanie"
      },
      "app": {
        "label": "Aplikacja czatu",
        "sub": "lista wiadomości"
      },
      "tmpl": {
        "label": "Chat template",
        "sub": "dodaje tokeny specjalne"
      },
      "seq": {
        "label": "Jedna sekwencja",
        "sub": "wszystkie tury po kolei"
      },
      "model": {
        "label": "Model czatowy",
        "sub": "kontynuuje tekst"
      }
    },
    "edges": {
      "a-p": "pisze",
      "p-t": "wiadomości",
      "t-s": "tokeny",
      "s-m": "czyta",
      "m-p": "odpowiedź"
    },
    "steps": [
      {
        "title": "Czat to lista wiadomości",
        "text": [
          "Ana wpisuje „What is the capital of France?”. Aplikacja zapisuje to jako wiadomość z <b>rolą</b>: system (ustawienia), user (Ana) albo assistant (model).",
          "Ale model nie ma pojęcia, czym jest „wiadomość”. Czyta tylko tokeny."
        ],
        "metrics": [
          {
            "label": "Role",
            "value": "3"
          },
          {
            "label": "Wiadomości",
            "value": "1"
          }
        ],
        "flows": [
          "pytanie"
        ],
        "callout": "{ role: \"user\", content: \"What is the capital of France?\" }"
      },
      {
        "title": "Szablon spłaszcza ją w jeden tekst",
        "text": [
          "<b>Chat template</b> zamienia listę w jeden tekst. Każda wiadomość jest owinięta znacznikami mówiącymi, kto mówi i gdzie kończy się tura.",
          "Ten format (ChatML) owija każdą turę w &lt;|im_start|&gt; … &lt;|im_end|&gt;."
        ],
        "flows": [
          "wiadomości",
          "jeden tekst"
        ],
        "callout": "<|im_start|>user What is the capital of France?<|im_end|>"
      },
      {
        "title": "Znaczniki to tokeny specjalne",
        "text": [
          "Każdy znacznik to jeden <b>token specjalny</b>: zarezerwowane id dodane do słownika, które nigdy nie pojawia się w tekście z sieci, więc nie da się go pomylić ze zwykłymi słowami.",
          "Dwa na turę: jeden ją otwiera, drugi zamyka."
        ],
        "metrics": [
          {
            "label": "Tokeny spec. na turę",
            "value": "2"
          }
        ],
        "flows": [
          "<|im_start|>",
          "<|im_end|>"
        ]
      },
      {
        "title": "Otwórz turę asystenta i pozwól mu kontynuować",
        "text": [
          "Aplikacja kończy tekst otwartą turą asystenta: &lt;|im_start|&gt;assistant. To <b>prompt generowania</b> (generation prompt).",
          "Model robi to, co zawsze: przewiduje następny token. Tutaj najbardziej prawdopodobną kontynuacją jest odpowiedź."
        ],
        "subs": {
          "seq": "kończy się: …assistant"
        },
        "metrics": [
          {
            "label": "Sekwencje widziane",
            "value": "1"
          }
        ],
        "flows": [
          "… assistant"
        ]
      },
      {
        "title": "Zatrzymuje się na tokenie końca tury",
        "text": [
          "Model pisze „The capital of France is Paris.”, a potem generuje &lt;|im_end|&gt;. Aplikacja wypatruje tego <b>tokena końca tury</b>, kończy generowanie i pokazuje odpowiedź.",
          "Zatrzymywanie się w tym miejscu jest wyuczone z tysięcy przykładowych rozmów zakończonych w ten sam sposób."
        ],
        "flows": [
          "… Paris.",
          "<|im_end|>"
        ],
        "callout": "The capital of France is Paris.<|im_end|>"
      },
      {
        "title": "Zły szablon, dziwne zachowanie",
        "text": [
          "Podaj modelowi inny format niż ten, na którym był trenowany, a może nigdy nie wygenerować tokena końca, pisać dalej, a nawet wymyślić kolejne pytanie Any. To <b>niezgodność szablonu</b> (template mismatch).",
          "Biblioteki czytają właściwy chat template z plików modelu — więc z niego korzystaj."
        ],
        "takeaway": "Role stają się tokenami specjalnymi; model widzi jeden tekst i zatrzymuje się na tokenie końca tury.",
        "subs": {
          "tmpl": "zły format"
        },
        "flows": [
          "User: and Spain?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Po fine-tuningu twój model odpowiada, a potem pisze dalej: „User: thanks! Assistant: you're welcome…”. Jaka jest najbardziej prawdopodobna przyczyna?",
        "options": [
          "Model jest za mały",
          "Inferencja używa innego chat template, więc token końca tury nigdy się nie pojawia albo nie jest wykrywany",
          "Temperature jest zbyt niskie"
        ],
        "why": "Model nauczył się zamykać turę jednym konkretnym tokenem w jednym formacie. Inny format albo reguła stopu na złym tokenie pozwala mu pisać bez końca."
      },
      {
        "q": "Dlaczego model czatowy w ogóle potrzebuje tokenów specjalnych?",
        "options": [
          "Bo model czyta tylko jedną sekwencję tokenów, więc role i końce tur muszą być w niej zapisane",
          "Żeby tekst był krótszy",
          "Bo tekst z sieci nie ma interpunkcji"
        ],
        "why": "Nie ma osobnego wejścia „wiadomość”. Kto mówi i gdzie kończy się tura musi być zaznaczone wewnątrz sekwencji za pomocą id, których zwykły tekst nigdy nie używa."
      }
    ]
  },
  "instruction-and-synthetic-data": {
    "title": "Skąd biorą się rozmowy",
    "summary": "Ben pisze ręcznie 1 000 przykładowych rozmów; model-generator zamienia je w 100 000 kolejnych, a filtry wyrzucają połowę, zanim cokolwiek trafi do treningu.",
    "nodes": {
      "ben": {
        "label": "Ben",
        "sub": "pisze ręcznie"
      },
      "seed": {
        "label": "Zbiór zalążkowy",
        "sub": "1 000 czatów ludzi"
      },
      "gen": {
        "label": "Model-generator",
        "sub": "pisze nowe czaty"
      },
      "raw": {
        "label": "Syntetyczne czaty",
        "sub": "100 000 surowych"
      },
      "filt": {
        "label": "Filtry",
        "sub": "dedup · sędzia · test"
      },
      "final": {
        "label": "Zbiór treningowy",
        "sub": "51 000 czatów"
      }
    },
    "edges": {
      "b-s": "pisze",
      "s-g": "przykłady",
      "r-f": "100 000",
      "f-t": "50 000 zostaje",
      "s-t": "1 000"
    },
    "steps": [
      {
        "title": "Ludzie piszą pierwsze przykłady",
        "text": [
          "Żeby nauczyć model odpowiadać, laboratorium potrzebuje <b>danych instrukcyjnych</b> (instruction data): promptów połączonych z idealnymi odpowiedziami. Ben, anotator, pisze je ręcznie.",
          "Liczby poglądowe: przy około 20 minutach na przykład 1 000 dobrych przykładów zajmuje Benowi jakieś 333 godziny."
        ],
        "metrics": [
          {
            "label": "Na przykład",
            "value": "~20 min"
          },
          {
            "label": "1 000 przykładów",
            "value": "≈ 333 h"
          }
        ],
        "flows": [
          "prompt + odpowiedź"
        ]
      },
      {
        "title": "Model uczy się wzorca z zalążka",
        "text": [
          "Te 1 000 rozmów staje się zalążkiem (seed). Silnemu modelowi-generatorowi pokazuje się kilka z nich i prosi o nowe na inne tematy, w tym samym stylu.",
          "Tekst napisany przez jeden model do trenowania innego to <b>dane syntetyczne</b>."
        ],
        "flows": [
          "5 przykładów"
        ]
      },
      {
        "title": "100 000 rozmów w kilka godzin",
        "text": [
          "Generator pisze 100 000 rozmów — 100× więcej niż zalążek — w godziny zamiast miesięcy. Może też celowo utrudniać prompty, dodając kroki i ograniczenia: to <b>ewolucja instrukcji</b> (Auto-Evol robi to automatycznie)."
        ],
        "metrics": [
          {
            "label": "Surowe czaty",
            "value": "100 000"
          },
          {
            "label": "vs zalążek",
            "value": "100×"
          }
        ],
        "flows": [
          "nowe czaty"
        ]
      },
      {
        "title": "Ostre filtrowanie: połowa odpada",
        "text": [
          "Surowe wyjście powtarza się i zawiera błędy. Usuwa się niemal-duplikaty (Semhash), sprawdzalne odpowiedzi się weryfikuje (uruchom kod, sprawdź rachunki), a resztę ocenia model-sędzia: <b>LLM-as-a-judge</b>.",
          "Tutaj 50 000 ze 100 000 trafia do kosza."
        ],
        "subs": {
          "filt": "50 000 usuniętych"
        },
        "metrics": [
          {
            "label": "Usunięto",
            "value": "50 000"
          },
          {
            "label": "Zachowano",
            "value": "50 000"
          }
        ],
        "flows": [
          "100 000"
        ]
      },
      {
        "title": "Końcowa mieszanka",
        "text": [
          "Zbiór treningowy to 1 000 rozmów od ludzi plus 50 000 odfiltrowanych syntetycznych: 51 000. Przykłady Bena nadal wyznaczają poprzeczkę i służą do wyrywkowej kontroli reszty.",
          "Model kopiuje błędy swojego generatora, więc <b>jakość bije ilość</b>."
        ],
        "takeaway": "Ludzie dają zalążek, modele mnożą skalę, a filtry decydują, co jest dość dobre do nauki.",
        "metrics": [
          {
            "label": "Ludzie",
            "value": "1 000"
          },
          {
            "label": "Syntetyczne",
            "value": "50 000"
          },
          {
            "label": "Razem",
            "value": "51 000"
          }
        ],
        "flows": [
          "50 000",
          "1 000"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Twój generator napisał 40 000 zadań tekstowych z matematyki z odpowiedziami i myli się w około 10% przypadków. Który filtr pomoże najbardziej?",
        "options": [
          "Usunięcie niemal identycznych zadań",
          "Przeliczenie każdej odpowiedzi kalkulatorem lub solverem i odrzucenie niezgodnych",
          "Zachowanie wszystkiego: więcej danych zawsze pomaga"
        ],
        "why": "Gdy odpowiedź da się sprawdzić mechanicznie, sprawdź ją. Deduplikacja nie wyłapie błędów, a trening na 4 000 złych odpowiedzi uczy błędów."
      },
      {
        "q": "Skoro model może napisać 100 000 rozmów w kilka godzin, po co laboratorium nadal płaci ludziom takim jak Ben?",
        "options": [
          "Modele nie potrafią pisać w formacie czatu",
          "Przykłady od ludzi nadają styl, wyznaczają poprzeczkę jakości i wyłapują ślepe punkty generatora",
          "Prawo wymaga, by dane treningowe pisali ludzie"
        ],
        "why": "Dane syntetyczne dziedziczą błędy i nawyki generatora. Przykłady pisane i sprawdzane przez ludzi zakotwiczają to, jak wygląda dobra odpowiedź."
      }
    ]
  }
});
