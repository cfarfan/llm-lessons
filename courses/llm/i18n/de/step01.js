// Deutsch: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "neuron-weighted-sum": {
    "title": "Ein Neuron: multiplizieren, addieren, krümmen",
    "summary": "Ein Spielzeug-Neuron mit 3 Eingängen und 4 eigenen Zahlen: Du kannst jede Rechnung im Kopf machen und siehst, was Gewicht und Bias sind.",
    "nodes": {
      "i1": {
        "label": "Eingang 1",
        "sub": "x₁ = 2"
      },
      "i2": {
        "label": "Eingang 2",
        "sub": "x₂ = 1"
      },
      "i3": {
        "label": "Eingang 3",
        "sub": "x₃ = 3"
      },
      "sum": {
        "label": "Gewichtete Summe",
        "sub": "Eingänge × Gewichte"
      },
      "relu": {
        "label": "ReLU",
        "sub": "max(0, z)"
      },
      "out": {
        "label": "Ausgabe",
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
        "title": "Drei Zahlen kommen rein",
        "text": [
          "Jedes neuronale Netz, auch ein 7B-Modell, besteht aus einem winzigen Bauteil: dem <b>Neuron</b>.",
          "Dieses erhält drei Zahlen: 2, 1 und 3. Seine Aufgabe ist, daraus eine Zahl zu machen."
        ],
        "metrics": [
          {
            "label": "Eingänge",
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
        "title": "Jede mit ihrem Gewicht multiplizieren",
        "text": [
          "Jeder Eingang hat ein <b>Gewicht</b>, das angibt, wie stark er zählt: 0,5, −1 und 0,25. Ein negatives Gewicht drückt das Ergebnis nach unten.",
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
            "label": "Gewichte",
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
        "title": "Addieren, plus ein Bias",
        "text": [
          "Addiere die drei Produkte und noch eine eigene Zahl des Neurons, den <b>Bias</b> (hier 0,5). Er verschiebt das Ergebnis nach oben oder unten, egal wie die Eingänge sind.",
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
            "label": "Summe",
            "value": "1,25"
          }
        ]
      },
      {
        "title": "Krümmen: Negatives wird null",
        "text": [
          "Zuletzt krümmt eine <b>Aktivierung</b> das Ergebnis. Die häufigste, ReLU, behält positive Zahlen und macht negative zu 0.",
          "1,25 ist positiv und kommt durch. Das Neuron gibt 1,25 aus: Es „feuert“."
        ],
        "takeaway": "Ein Neuron: multiplizieren, addieren, krümmen.",
        "subs": {
          "out": "1,25"
        },
        "metrics": [
          {
            "label": "Ausgabe",
            "value": "1,25"
          }
        ],
        "flows": [
          "1,25",
          "1,25"
        ]
      },
      {
        "title": "Andere Eingänge: es bleibt stumm",
        "text": [
          "Jetzt sind die Eingänge 0, 3 und 1. 0 − 3 + 0,25 + 0,5 = −2,25. ReLU macht daraus 0.",
          "Das Neuron bleibt <b>stumm</b>: Dieses Muster sucht es nicht. Ein Neuron ist ein winziger Detektor."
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
            "label": "Summe",
            "value": "−2,25"
          },
          {
            "label": "Ausgabe",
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
        "title": "Lernen heißt, die 4 Zahlen zu ändern",
        "text": [
          "Dieses Neuron besitzt 4 <b>Parameter</b>: 3 Gewichte und 1 Bias. Ändere einen, und es erkennt etwas anderes: Setz Gewicht 2 auf 0, und die Eingänge 0, 3, 1 ergeben 0,75.",
          "Training wählt diese Zahlen. Ein 7B-Modell hat 7 Milliarden davon."
        ],
        "takeaway": "Gewichte und Biases sind die Parameter; Training ändert nur sie.",
        "subs": {
          "sum": "0 + 0 + 0,25 + 0,5 = 0,75",
          "out": "0,75"
        },
        "labels": {
          "i2-s": "× 0"
        },
        "metrics": [
          {
            "label": "Dieses Neuron",
            "value": "4 Parameter"
          },
          {
            "label": "Ein 7B-Modell",
            "value": "7 Milliarden"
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
        "q": "Ein Neuron hat die Gewichte 1 und 2, Bias −4 und ReLU. Die Eingänge sind 1 und 1. Was gibt es aus?",
        "options": [
          "−1",
          "0",
          "3",
          "7"
        ],
        "why": "1 × 1 + 1 × 2 − 4 = −1. ReLU macht jede negative Summe zu 0, also gibt das Neuron 0 aus."
      },
      {
        "q": "Was ermöglicht der Bias einem Neuron, das die Gewichte allein nicht können?",
        "options": [
          "Seine Ausgabe nach oben oder unten verschieben, selbst wenn alle Eingänge 0 sind",
          "Sich den vorherigen Eingang merken",
          "Seine Ausgabe immer positiv machen",
          "Auswählen, welche Eingänge gelesen werden"
        ],
        "why": "Sind alle Eingänge 0, ist die gewichtete Summe unabhängig von den Gewichten 0. Der Bias verschiebt die Schwelle, ab der das Neuron feuert."
      }
    ]
  },
  "layers-and-activations": {
    "title": "Schichten stapeln Neuronen",
    "summary": "Ein Netz mit 41 Parametern liest kurze Bewertungen und lernt, dass \"not\" die Wörter \"great\" und \"bad\" umkehrt – etwas, das keine einzelne Schicht aus reinen Summen schafft.",
    "nodes": {
      "in": {
        "label": "Bewertung",
        "sub": "not=1 · great=1 · bad=0"
      },
      "l1": {
        "label": "Schicht 1",
        "sub": "4 Neuronen"
      },
      "l2": {
        "label": "Schicht 2",
        "sub": "4 Neuronen"
      },
      "out": {
        "label": "Ausgabe",
        "sub": "1 Neuron"
      },
      "rule": {
        "label": "Nur reine Summen",
        "sub": "×2 dann ×3 ist nur ×6: Stapeln bringt nichts"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Neuronen nebeneinander bilden eine Schicht",
        "text": [
          "Eine Bewertung wird zu 3 Zahlen: Kommt \"not\", \"great\" oder \"bad\" vor? Vier Neuronen lesen dieselben 3 Zahlen, jedes mit eigenen Gewichten.",
          "Nebeneinander bilden sie eine <b>Schicht</b>: 3 Zahlen rein, 4 raus. 3 × 4 Gewichte + 4 Biases = 16 Parameter."
        ],
        "subs": {
          "l1": "4 Neuronen · 16 Param."
        },
        "metrics": [
          {
            "label": "Schicht 1",
            "value": "16 Parameter"
          }
        ],
        "flows": [
          "3 Zahlen"
        ],
        "callout": "\"not great\""
      },
      {
        "title": "Die nächste Schicht liest die vorige",
        "text": [
          "Schicht 2 liest die 4 Zahlen von Schicht 1, nicht die Bewertung. Feuern in Schicht 1 ein Neuron auf \"great\" und ein anderes auf \"not\", kann ein Neuron in Schicht 2 nur feuern, wenn beide aktiv sind: \"not great\".",
          "Schichten zwischen Eingang und Ausgabe sind <b>Hidden Layers</b>: Merkmale aus Merkmalen."
        ],
        "subs": {
          "l2": "4 Neuronen · 20 Param."
        },
        "metrics": [
          {
            "label": "Schicht 2",
            "value": "4 × 4 + 4 = 20"
          }
        ],
        "flows": [
          "4 Zahlen"
        ],
        "callout": "feuert bei \"not\" UND \"great\""
      },
      {
        "title": "Vom Eingang zur Ausgabe in einem Lauf",
        "text": [
          "Ein Ausgabe-Neuron macht aus den 4 Zahlen einen Score: 0,1, also ist \"not great\" negativ.",
          "Schichten hintereinander ergeben ein <b>Netzwerk</b>. Unseres hat 16 + 20 + 5 = 41 Parameter."
        ],
        "subs": {
          "out": "Score 0,1 · negativ"
        },
        "metrics": [
          {
            "label": "Parameter",
            "value": "41"
          },
          {
            "label": "\"not great\"",
            "value": "0,1"
          }
        ],
        "flows": [
          "not great",
          "4 Zahlen",
          "0,1"
        ]
      },
      {
        "title": "Ohne Krümmung fallen Schichten zusammen",
        "text": [
          "Ohne Krümmung ist jede Schicht nur Multiplizieren und Addieren. Erst × 2, dann × 3: Das ist einmal × 6. Jeder Stapel solcher Schichten entspricht einer einzigen Schicht.",
          "Eine <b>lineare</b> Schicht kann \"not\" nicht lernen: \"great\" muss hoch punkten, \"not great\" niedrig, \"bad\" niedrig, aber \"not bad\" hoch. Das Gewicht auf \"not\" müsste zugleich negativ und positiv sein."
        ],
        "subs": {
          "out": "\"not bad\" auch 0,1"
        },
        "metrics": [
          {
            "label": "Ohne Krümmung",
            "value": "= 1 Schicht"
          }
        ]
      },
      {
        "title": "Mit Krümmung lohnt sich Tiefe",
        "text": [
          "Setzt du ReLU hinter jedes Neuron, kann jede Schicht Merkmale ein- und ausschalten, sodass Stapeln echte Regeln baut. \"not bad\" bekommt jetzt 0,9.",
          "Viele Schichten hintereinander sind <b>Deep Learning</b>. Unser 7B-Modell stapelt 32 große Schichten."
        ],
        "takeaway": "Schichten bauen Merkmale aus Merkmalen – aber nur mit einer Krümmung dazwischen.",
        "subs": {
          "out": "\"not bad\" 0,9 · positiv",
          "rule": "mit ReLU zwischen Schichten entstehen neue Formen"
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
        "q": "Ein Kollege stapelt 10 Schichten, vergisst aber jede Aktivierungsfunktion. Was erhält er?",
        "options": [
          "Ein Netz, das 10-mal so klug ist wie eine Schicht",
          "Etwas, das nicht mehr kann als eine einzige Schicht",
          "Ein Netz, das gar nicht trainiert werden kann",
          "Ein Netz, das nur 0 ausgibt"
        ],
        "why": "Multiplizieren-und-Addieren nach Multiplizieren-und-Addieren bleibt ein einziges Multiplizieren-und-Addieren. Ohne Krümmung dazwischen fallen alle Schichten zu einer zusammen."
      },
      {
        "q": "Eine Schicht hat 10 Eingänge und 5 Neuronen. Wie viele Parameter hat sie?",
        "options": [
          "15",
          "50",
          "55",
          "60"
        ],
        "why": "Jedes der 5 Neuronen hat 10 Gewichte und 1 Bias: 5 × 10 + 5 = 55."
      }
    ]
  },
  "loss-and-gradient-descent": {
    "title": "Loss und der Schritt bergab",
    "summary": "Ein Modell mit einem Gewicht rät 6, obwohl die Antwort 10 ist. Miss, wie falsch es liegt, finde die richtige Drehrichtung und mach einen kleinen Schritt.",
    "nodes": {
      "x": {
        "label": "Eingang",
        "sub": "x = 2"
      },
      "m": {
        "label": "Modell",
        "sub": "Tipp = w × x · w = 3"
      },
      "g": {
        "label": "Tipp",
        "sub": "6"
      },
      "t": {
        "label": "Richtige Antwort",
        "sub": "10"
      },
      "loss": {
        "label": "Loss",
        "sub": "(6 − 10)² = 16"
      },
      "grad": {
        "label": "Gradient",
        "sub": "Steigung von Loss über w"
      }
    },
    "edges": {
      "l-gr": "Steigung",
      "gr-m": "w schubsen"
    },
    "steps": [
      {
        "title": "Ein Tipp und die richtige Antwort",
        "text": [
          "Das kleinstmögliche Modell: ein Gewicht, w = 3. Es multipliziert den Eingang mit w. Für x = 2 rät es 6.",
          "Das Trainingsbeispiel sagt, die Antwort ist 10. Diese bekannte richtige Antwort ist das <b>Ziel</b> (Target)."
        ],
        "metrics": [
          {
            "label": "Tipp",
            "value": "6"
          },
          {
            "label": "Ziel",
            "value": "10"
          }
        ],
        "flows": [
          "2",
          "6"
        ]
      },
      {
        "title": "Loss: eine Zahl für „wie falsch“",
        "text": [
          "Abziehen und quadrieren: (6 − 10)² = 16. Diese Zahl ist der <b>Loss</b>. Null heißt perfekt; größer heißt schlechter.",
          "Das Quadrieren macht jeden Fehler positiv und bestraft große Fehler stärker."
        ],
        "metrics": [
          {
            "label": "Loss",
            "value": "16"
          }
        ],
        "flows": [
          "6",
          "10"
        ]
      },
      {
        "title": "Wo geht es bergab?",
        "text": [
          "Der <b>Gradient</b> ist die Steigung des Loss, wenn sich w ändert. Hier ist er −16: Erhöhst du w ein wenig, sinkt der Loss etwa 16-mal so stark.",
          "Der Gradient zeigt bergauf, also gehen wir in die Gegenrichtung."
        ],
        "subs": {
          "grad": "Steigung = −16 · w erhöhen"
        },
        "metrics": [
          {
            "label": "Loss",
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
        "callout": "Steigung = 4 × (2w − 10) = −16"
      },
      {
        "title": "Ein kleiner Schritt bergab",
        "text": [
          "Neues w = altes w − <b>Lernrate</b> × Gradient. Bei Lernrate 0,1: 3 − 0,1 × (−16) = 4,6.",
          "Jetzt ist der Tipp 9,2 und der Loss (9,2 − 10)² = 0,64. Ein Schritt senkte ihn von 16 auf 0,64."
        ],
        "takeaway": "Geh entgegen dem Gradienten, Schritt für Schritt.",
        "subs": {
          "m": "Tipp = w × x · w = 4,6",
          "g": "9,2",
          "loss": "(9,2 − 10)² = 0,64"
        },
        "metrics": [
          {
            "label": "Lernrate",
            "value": "0,1"
          },
          {
            "label": "Loss",
            "value": "16 → 0,64"
          }
        ],
        "flows": [
          "w = 4,6",
          "9,2"
        ]
      },
      {
        "title": "Ein zu großer Schritt schießt über das Ziel",
        "text": [
          "Zurück zu w = 3, diesmal mit Lernrate 0,3: 3 + 0,3 × 16 = 7,8. Der Tipp springt auf 15,6.",
          "Der Loss ist (15,6 − 10)² = 31,36 – schlechter als am Start. Über das Tal hinauszuspringen heißt <b>Overshooting</b>."
        ],
        "subs": {
          "m": "Tipp = w × x · w = 7,8",
          "g": "15,6",
          "loss": "(15,6 − 10)² = 31,36"
        },
        "metrics": [
          {
            "label": "Lernrate",
            "value": "0,3"
          },
          {
            "label": "Loss",
            "value": "16 → 31,36"
          }
        ],
        "flows": [
          "w = 7,8",
          "15,6"
        ]
      },
      {
        "title": "Wiederholen: Gradient Descent",
        "text": [
          "Zurück zu Lernrate 0,1 und w = 4,6. Nächster Gradient: −3,2, also w = 4,92, Tipp 9,84, Loss 0,03. Jeder Schritt verkleinert ihn.",
          "Raten, messen, schubsen, wiederholen: <b>Gradient Descent</b>. Ein 7B-Modell zu trainieren ist genau diese Schleife mit 7 Milliarden Reglern zugleich. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/neural-net-gradient-descent\">Die Version im FDE-Kurs</a>."
        ],
        "takeaway": "Training = Loss messen, dem Gradienten bergab folgen, wiederholen.",
        "subs": {
          "m": "Tipp = w × x · w = 4,92",
          "g": "9,84",
          "loss": "(9,84 − 10)² ≈ 0,03",
          "grad": "Steigung = −3,2"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16 → 0,64 → 0,03"
          }
        ],
        "flows": [
          "9,84",
          "Loss",
          "−3,2",
          "w = 4,92"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Der Trainings-Loss springt auf und ab und wird immer schlechter statt kleiner. Was probierst du zuerst?",
        "options": [
          "Die Lernrate erhöhen, damit er schneller entkommt",
          "Die Lernrate senken",
          "Die Loss-Funktion entfernen",
          "Mehr Schichten hinzufügen"
        ],
        "why": "Ein springender, wachsender Loss ist typisches Overshooting: Jeder Schritt springt über das Minimum hinaus. Kleinere Schritte beheben das."
      },
      {
        "q": "Der Gradient für ein Gewicht ist +5. In welche Richtung sollte Gradient Descent dieses Gewicht bewegen?",
        "options": [
          "Nach oben, mit dem Gradienten",
          "Nach unten, gegen den Gradienten",
          "So lassen, der Gradient ist positiv, also passt es",
          "Auf 5 setzen"
        ],
        "why": "Der Gradient zeigt bergauf: Das Gewicht zu erhöhen würde den Loss erhöhen. Gradient Descent geht in die Gegenrichtung."
      }
    ]
  },
  "backpropagation": {
    "title": "Backprop: Schuld fließt rückwärts",
    "summary": "Ein zweischichtiges Spielzeug-Netz gibt 6 statt 10 aus. Ein Rückwärtsdurchlauf teilt jedem Gewicht seinen Schuldanteil zu – nur mit den Zahlen aus dem Vorwärtsdurchlauf.",
    "nodes": {
      "x": {
        "label": "Eingang",
        "sub": "x = 2"
      },
      "l1": {
        "label": "Schicht 1",
        "sub": "h = a × x · a = 1,5"
      },
      "l2": {
        "label": "Schicht 2",
        "sub": "y = b × h · b = 2"
      },
      "loss": {
        "label": "Loss",
        "sub": "(6 − 10)² = 16"
      },
      "rule": {
        "label": "Kettenregel",
        "sub": "Schuld rein × Wert am Gewicht"
      }
    },
    "edges": {
      "x-1": "2",
      "1-2": "3",
      "2-l": "6"
    },
    "steps": [
      {
        "title": "Vorwärts: 2 → 3 → 6",
        "text": [
          "Zwei Gewichte, a = 1,5 und b = 2. Aus Eingang 2 wird h = 3, dann y = 6. Das Ziel ist 10, also ist der Loss 16.",
          "Die Zahlen vom Eingang zum Loss zu rechnen ist der <b>Forward Pass</b>. Merk dir seine Zahlen: Der Rückweg braucht sie."
        ],
        "metrics": [
          {
            "label": "Ausgabe",
            "value": "6"
          },
          {
            "label": "Loss",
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
        "title": "Beim Loss starten",
        "text": [
          "Wie ändert sich der Loss, wenn y sich bewegt? Seine <b>Ableitung</b> ist 2 × (6 − 10) = −8: Erhöhst du y ein wenig, sinkt der Loss etwa 8-mal so stark.",
          "Diese −8 ist die Schuld an der Ausgabe. Sie wandert entlang der Pfeile rückwärts."
        ],
        "metrics": [
          {
            "label": "Schuld bei y",
            "value": "−8"
          }
        ],
        "flows": [
          "−8"
        ],
        "callout": "dLoss/dy = 2 × (y − 10) = −8"
      },
      {
        "title": "Schicht 2 teilt die Schuld auf",
        "text": [
          "Gewicht b hat mit h = 3 multipliziert, also ist seine Schuld −8 × 3 = −24. Die weiter nach hinten an h gereichte Schuld ist −8 × b = −16.",
          "Schuld Glied für Glied zu multiplizieren ist die <b>Kettenregel</b>."
        ],
        "subs": {
          "l2": "b = 2 · Schuld −8 × 3 = −24"
        },
        "metrics": [
          {
            "label": "Schuld für b",
            "value": "−24"
          },
          {
            "label": "Schuld bei h",
            "value": "−16"
          }
        ],
        "flows": [
          "−16"
        ]
      },
      {
        "title": "Schicht 1 bekommt ihren Anteil",
        "text": [
          "Gewicht a hat mit x = 2 multipliziert, also ist seine Schuld −16 × 2 = −32.",
          "Die Schuld vom Loss zurück bis zur ersten Schicht zu schicken ist <b>Backpropagation</b>."
        ],
        "subs": {
          "l1": "a = 1,5 · Schuld −16 × 2 = −32"
        },
        "metrics": [
          {
            "label": "Schuld für a",
            "value": "−32"
          },
          {
            "label": "Schuld für b",
            "value": "−24"
          }
        ]
      },
      {
        "title": "Jedes Gewicht macht zugleich einen Schritt",
        "text": [
          "Mit Lernrate 0,01: a = 1,5 + 0,32 = 1,82 und b = 2 + 0,24 = 2,24. Jetzt ist y = 2 × 1,82 × 2,24 ≈ 8,15 und der Loss ≈ 3,41.",
          "Ein <b>Backward Pass</b> kostet etwa doppelt so viel wie ein Forward Pass und liefert allen 7 Milliarden Gewichten zugleich ihre Schuld."
        ],
        "takeaway": "Vorwärts für den Loss, rückwärts für die Schuld jedes Gewichts, dann alle zugleich anpassen.",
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
            "label": "Loss",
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
        "q": "In einer Kette x → (× a) → h → (× b) → y: Welche Zahlen braucht Backprop, um die Schuld für a zu berechnen?",
        "options": [
          "Nur den Loss",
          "Die Schuld bei y, das Gewicht b und den Eingang x",
          "Nur das Gewicht a selbst",
          "Die Schuld für b und sonst nichts"
        ],
        "why": "Die Kettenregel multipliziert Glied für Glied: Schuld bei y × b ergibt die Schuld bei h, und × x ergibt die Schuld für a. Darum werden die Zahlen aus dem Forward Pass gespeichert."
      },
      {
        "q": "Warum kostet ein Trainingsschritt ungefähr drei Forward Passes an Rechenleistung?",
        "options": [
          "Das Modell läuft dreimal, um abzustimmen",
          "Ein Forward Pass plus ein Backward Pass, der etwa zwei kostet",
          "Jede Schicht wird für mehr Genauigkeit dreimal berechnet",
          "Der Optimizer liest die Trainingsdaten dreimal neu ein"
        ],
        "why": "Der Backward Pass leistet etwa die doppelte Arbeit des Forward Pass (Schuld für Gewichte und Eingänge jeder Schicht), also etwa 1 + 2 = 3."
      }
    ]
  }
});
