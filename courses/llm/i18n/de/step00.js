// Deutsch: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "one-prompt-journey": {
    "title": "Ein Prompt, ein Token",
    "summary": "Ana tippt \"The capital of France is\" und verfolgt es durch die ganze Maschine, bis \" Paris\" herauskommt und die Schleife neu startet.",
    "nodes": {
      "ana": {
        "label": "Anas Prompt",
        "sub": "\"The capital of France is\""
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "5 Tokens → 5 IDs"
      },
      "emb": {
        "label": "Embeddings",
        "sub": "5 × 4.096 Zahlen"
      },
      "layers": {
        "label": "32 Schichten",
        "sub": "mischen die 5 Vektoren"
      },
      "scores": {
        "label": "Scores",
        "sub": "einer pro Token: 32.000"
      },
      "pick": {
        "label": "Auswahl",
        "sub": "\" Paris\" (0,92)"
      }
    },
    "edges": {
      "a-t": "Text",
      "t-e": "IDs",
      "e-l": "Vektoren",
      "l-s": "letzter Vektor",
      "s-p": "Wahrscheinl.",
      "p-a": "anhängen"
    },
    "steps": [
      {
        "title": "Ana tippt fünf Wörter",
        "text": [
          "Ana tippt <em>The capital of France is</em> und drückt Enter. Ein großes Sprachmodell macht damit genau eines: Es rät das <b>nächste Token</b>, ein kleines Stück Text.",
          "Verfolge den Prompt durch die Maschine, Box für Box."
        ],
        "metrics": [
          {
            "label": "Getippte Wörter",
            "value": "5"
          }
        ]
      },
      {
        "title": "Text wird zu Token-IDs",
        "text": [
          "Ein Modell kann keine Buchstaben lesen. Der <b>Tokenizer</b> zerlegt den Text in bekannte Stücke und ersetzt jedes durch eine Zahl.",
          "Anas Prompt wird zu 5 Tokens: The, capital, of, France, is."
        ],
        "metrics": [
          {
            "label": "Tokens",
            "value": "5"
          }
        ],
        "flows": [
          "Text"
        ],
        "callout": "GPT-2-IDs: 464 · 3139 · 286 · 4881 · 318"
      },
      {
        "title": "Jede ID wird zu einer Liste von Zahlen",
        "text": [
          "Jede ID wählt eine Zeile aus einer Tabelle. Diese Zeile ist ein <b>Embedding</b>: 4.096 Zahlen, die für das Token stehen.",
          "Jetzt ist der Prompt 5 Listen mit je 4.096 Zahlen, insgesamt 20.480 Zahlen. Ab hier ist alles nur noch Rechnen."
        ],
        "metrics": [
          {
            "label": "Zahlen pro Token",
            "value": "4.096"
          },
          {
            "label": "Für 5 Tokens",
            "value": "20.480"
          }
        ],
        "flows": [
          "5 IDs"
        ]
      },
      {
        "title": "32 Schichten mischen die Tokens",
        "text": [
          "Die Vektoren durchlaufen 32 <b>Schichten</b>. In jeder schaut jedes Token auf frühere Tokens, zieht sich das Nötige heran und wird umgeformt.",
          "Ganz oben trägt der Vektor bei <em>is</em> die Bedeutung „eine Hauptstadt, von Frankreich, kommt als Nächstes“."
        ],
        "metrics": [
          {
            "label": "Schichten",
            "value": "32"
          },
          {
            "label": "Parameter",
            "value": "7 Milliarden"
          }
        ],
        "flows": [
          "5 Vektoren"
        ]
      },
      {
        "title": "Ein Score für jedes bekannte Token",
        "text": [
          "Nur der letzte Vektor wird genutzt. Er wird in einen Score für jedes der 32.000 Tokens im Vokabular umgerechnet, und die Scores in <b>Wahrscheinlichkeiten</b> mit Summe 1.",
          "\" Paris\" bekommt 0,92, \" the\" 0,03, \" a\" 0,02, \" located\" 0,01 (Beispielwerte)."
        ],
        "subs": {
          "scores": "Paris 0,92 · the 0,03 · a 0,02"
        },
        "metrics": [
          {
            "label": "Vokabular",
            "value": "32.000"
          },
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "letzter Vektor"
        ]
      },
      {
        "title": "Wählen, anhängen, wiederholen",
        "text": [
          "Das Modell wählt \" Paris\" und hängt es an. Der Prompt hat nun 6 Tokens, und der ganze Durchlauf startet erneut für das nächste Token.",
          "Ein Token pro Durchlauf, bis zu einem Stop-Token oder dem Längenlimit. Text so zu erzeugen nennt man <b>autoregressiv</b>."
        ],
        "takeaway": "Ein LLM ist eine Schleife: Text rein, ein Token raus, anhängen, wiederholen.",
        "subs": {
          "ana": "\"The capital of France is Paris\""
        },
        "metrics": [
          {
            "label": "Tokens jetzt",
            "value": "6"
          },
          {
            "label": "Tokens/Durchlauf",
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
        "q": "Ana bittet um eine Antwort mit 300 Tokens. Ungefähr wie viele Durchläufe durch die 32 Schichten braucht das Modell dafür?",
        "options": [
          "1, die ganze Antwort kommt auf einmal heraus",
          "Etwa 32, einen pro Schicht",
          "Etwa 300, einen pro Token",
          "Etwa 32.000, einen pro Vokabular-Token"
        ],
        "why": "Jeder Durchlauf erzeugt ein Token, das vor dem nächsten Durchlauf angehängt wird. Eine Antwort mit 300 Tokens braucht etwa 300 Durchläufe."
      },
      {
        "q": "Wo genau fällt die Wahl des Modells auf \" Paris\"?",
        "options": [
          "Der Tokenizer schlägt es in einer Faktentabelle nach",
          "Der letzte Vektor wird zu Wahrscheinlichkeiten über alle 32.000 Tokens, und eins wird gewählt",
          "Das Embedding von \" France\" enthält das Wort \" Paris\" bereits",
          "Die 32 Schichten stimmen jeweils für ein Wort ab"
        ],
        "why": "Erst der letzte Schritt wählt: Scores für das gesamte Vokabular werden zu Wahrscheinlichkeiten, und daraus wird das nächste Token gewählt."
      }
    ]
  },
  "what-a-model-is": {
    "title": "Ein Modell sind nur Zahlen",
    "summary": "Ein 7B-Modell ist eine 14-GB-Datei aus 7 Milliarden Zahlen. Derselbe Code mit Zufallszahlen plappert Unsinn; mit trainierten Zahlen sagt er \" Paris\".",
    "nodes": {
      "w": {
        "label": "Gewichtsdatei",
        "sub": "7.000.000.000 Zahlen"
      },
      "code": {
        "label": "Modell-Code",
        "sub": "ein paar hundert Zeilen"
      },
      "ana": {
        "label": "Ana",
        "sub": "\"The capital of France is\""
      },
      "out": {
        "label": "Ausgabe",
        "sub": "nächstes Token"
      },
      "lab": {
        "label": "Das Labor",
        "sub": "Tausende GPUs"
      }
    },
    "edges": {
      "a-c": "Prompt",
      "w-c": "lädt",
      "c-o": "Token",
      "l-w": "schubst"
    },
    "steps": [
      {
        "title": "Modell laden, Datei bekommen",
        "text": [
          "Lädst du ein „7B“-Modell herunter, bekommst du eine große Datei. Darin stecken 7 Milliarden Zahlen, genannt <b>Gewichte</b> (oder Parameter).",
          "Keine Wörter, keine Fakten, keine von Hand geschriebenen Regeln. Nur Zahlen."
        ],
        "metrics": [
          {
            "label": "Gewichte",
            "value": "7 Milliarden"
          }
        ]
      },
      {
        "title": "Jede Zahl braucht 2 Bytes",
        "text": [
          "Jedes Gewicht wird als 16-Bit-Zahl gespeichert: 2 Bytes. 7 Milliarden × 2 Bytes = 14 GB – darum sind Modelldateien so groß.",
          "Stell dir jedes Gewicht als einen <b>Regler</b> an einem riesigen Mischpult vor."
        ],
        "subs": {
          "w": "7 Mrd. Regler · 14 GB"
        },
        "metrics": [
          {
            "label": "Bytes pro Zahl",
            "value": "2"
          },
          {
            "label": "Dateigröße",
            "value": "14 GB"
          }
        ],
        "callout": "0,0132, -0,4107, 0,2290, …"
      },
      {
        "title": "Kurzer Code macht Regler zu Antworten",
        "text": [
          "Der <b>Modell-Code</b> ist kurz: ein paar hundert Zeilen, die die Zahlen des Prompts mit den Gewichten multiplizieren und addieren.",
          "Er ist für jedes Modell dieser Bauform gleich. Der Code sagt, wie gerechnet wird; die Gewichte entscheiden, was herauskommt."
        ],
        "metrics": [
          {
            "label": "Code",
            "value": "~ 300 Zeilen"
          },
          {
            "label": "Gewichte",
            "value": "14 GB"
          }
        ],
        "flows": [
          "14 GB",
          "Prompt",
          "Token"
        ]
      },
      {
        "title": "Zufällige Regler: Kauderwelsch",
        "text": [
          "Stell alle 7 Milliarden Regler auf Zufallswerte und starte denselben Code. Ana bekommt Unsinn zurück.",
          "Genau hier startet jedes Modell: <b>Zufallsinitialisierung</b>. Der Code stimmt; die Zahlen bedeuten nur noch nichts."
        ],
        "subs": {
          "w": "Zufallswerte"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "≈ 1 zu 32.000"
          }
        ],
        "flows": [
          "Prompt",
          "zq"
        ],
        "callout": "\"…is zq lamp ownership 77\""
      },
      {
        "title": "Training ändert nur die Zahlen",
        "text": [
          "Das Labor zeigt dem Modell Billionen Tokens Text. Nach jedem Batch wird jeder Regler winzig in Richtung besserer Vorhersagen geschubst.",
          "Das ist <b>Training</b>. Es schreibt nie Code oder Regeln; es ändert nur die 7 Milliarden Zahlen."
        ],
        "subs": {
          "w": "trainiert auf 2 Bio. Tokens"
        },
        "metrics": [
          {
            "label": "Trainingstext",
            "value": "2 Billionen Tokens"
          },
          {
            "label": "Rechenzeit",
            "value": "GPUs × Wochen"
          }
        ],
        "flows": [
          "Schubs"
        ]
      },
      {
        "title": "Trainierte Regler: Paris",
        "text": [
          "Gleicher Code, gleicher Prompt, neue Zahlen. Jetzt ist die Ausgabe \" Paris\" mit Wahrscheinlichkeit 0,92.",
          "Ein <b>Modell</b> ist also Code plus Gewichte, und in den Gewichten steckt alles Gelernte. Tauschst du die Datei, tauschst du das Modell."
        ],
        "takeaway": "Gleicher Code, andere Zahlen, anderes Modell. Training ändert nur die Zahlen.",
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
          "14 GB",
          "Prompt",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Zwei Firmen veröffentlichen 7B-Modelle mit exakt demselben Modell-Code. Warum können sie sich völlig verschieden verhalten?",
        "options": [
          "Eine davon muss den Code heimlich geändert haben",
          "Ihre Gewichte unterscheiden sich, weil sie auf anderen Daten trainiert wurden",
          "Eine Datei hat 14 GB und die andere 7 GB",
          "Sie nutzen verschiedene Tokenizer; die Gewichte spielen keine Rolle"
        ],
        "why": "Das Verhalten steckt in den Gewichten. Gleiche Architektur mit anderen Trainingsdaten ergibt andere Zahlen und damit ein anderes Modell."
      },
      {
        "q": "Ein Modell mit 13 Milliarden Parametern wird mit 2 Bytes pro Gewicht gespeichert. Wie groß ist die Datei ungefähr?",
        "options": [
          "13 GB",
          "26 GB",
          "6,5 GB",
          "2 GB"
        ],
        "why": "13 Milliarden Gewichte × 2 Bytes = 26 Milliarden Bytes ≈ 26 GB. Parameter × Bytes pro Parameter ergibt die Größe."
      }
    ]
  }
});
