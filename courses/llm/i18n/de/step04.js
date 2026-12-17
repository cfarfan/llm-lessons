// Deutsch: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "residual-stream": {
    "title": "Der Residual Stream",
    "summary": "Verfolge das Token \" France\" durch ein 7B-Modell: Sein Vektor aus 4.096 Zahlen ist ein laufender Strom, aus dem 32 Blöcke lesen und zu dem sie addieren, ohne ihn je zu ersetzen.",
    "nodes": {
      "tok": {
        "label": "\" France\"",
        "sub": "GPT-2-ID 4881"
      },
      "stream": {
        "label": "Residual Stream",
        "sub": "4.096 Zahlen"
      },
      "attn": {
        "label": "Attention",
        "sub": "schaut auf frühere Tokens"
      },
      "mlp": {
        "label": "MLP",
        "sub": "Netz pro Token"
      },
      "top": {
        "label": "Oben am Stapel",
        "sub": "nach Block 32"
      },
      "rule": {
        "label": "Jeder Block",
        "sub": "x = x + Attention(x) · x = x + MLP(x)"
      }
    },
    "edges": {
      "t-s": "embedden",
      "s-a": "lesen",
      "a-s": "addieren"
    },
    "groups": {
      "blk": "ein Block (×32 wiederholt)"
    },
    "steps": [
      {
        "title": "Ein Vektor pro Token",
        "text": [
          "Ana tippte \"The capital of France is\". Das Token \" France\" (GPT-2-ID 4881) wird zu einem Vektor aus 4.096 Zahlen.",
          "Dieser Vektor ist der <b>Residual Stream</b> des Tokens: eine laufende Kopie, die alle 32 Blöcke des Modells hochwandert."
        ],
        "metrics": [
          {
            "label": "Zahlen pro Token",
            "value": "4.096"
          },
          {
            "label": "Blöcke",
            "value": "32"
          }
        ]
      },
      {
        "title": "Attention liest den Strom",
        "text": [
          "Der erste Teil eines Blocks, Attention, <b>liest</b> den Strom. Er schaut zurück auf andere Tokens und merkt, dass \" France\" auf \" capital of\" folgt.",
          "Lesen verändert den Strom nicht: Attention arbeitet auf seiner eigenen Kopie."
        ],
        "flows": [
          "Kopie"
        ]
      },
      {
        "title": "… und addiert sein Ergebnis zurück",
        "text": [
          "Die Ausgabe der Attention, ebenfalls 4.096 Zahlen, wird Zahl für Zahl auf den Strom addiert. Der alte Vektor bleibt erhalten; der Kontext legt sich darüber.",
          "Dieses Zurückaddieren ist die <b>Residual Connection</b>."
        ],
        "subs": {
          "stream": "\" France\" + Kontext"
        },
        "flows": [
          "+ Kontext"
        ],
        "callout": "x = x + Attention(x)"
      },
      {
        "title": "Das MLP macht dasselbe",
        "text": [
          "Der zweite Teil des Blocks, das <b>MLP</b>, liest ebenfalls den Strom und addiert sein Ergebnis. Die nächste Lektion zeigt, was es hinzufügt: gespeicherte Fakten.",
          "Das ist ein Block: zweimal lesen, zweimal addieren."
        ],
        "subs": {
          "stream": "+ Kontext + Fakten"
        },
        "metrics": [
          {
            "label": "Additionen / Block",
            "value": "2"
          }
        ],
        "flows": [
          "Kopie",
          "+ Fakten"
        ]
      },
      {
        "title": "32 Blöcke, ein Strom",
        "text": [
          "Dieselbe Form wiederholt sich 32-mal, jeder Block mit eigenen Gewichten. Oben angekommen wurden 64 Ergebnisse (32 Attention + 32 MLP) auf den einen Strom addiert.",
          "Jeder <b>Block</b> ergänzt; keiner fängt neu an."
        ],
        "metrics": [
          {
            "label": "Blöcke",
            "value": "32"
          },
          {
            "label": "Additionen",
            "value": "64"
          }
        ],
        "flows": [
          "Block 32 fertig"
        ]
      },
      {
        "title": "Warum addieren statt ersetzen",
        "text": [
          "Hat ein Block nichts Nützliches beizutragen, addiert er fast null, und der Strom zieht unverändert durch. Das Token selbst geht nie verloren.",
          "Im Training fließt das Fehlersignal zudem direkt über diese <b>Abkürzung</b> nach unten – erst das macht 32 Blöcke trainierbar."
        ],
        "takeaway": "Jede Teilschicht liest den Strom und addiert dazu. Nichts überschreibt ihn.",
        "flows": [
          "\" France\"",
          "noch da"
        ]
      }
    ],
    "quiz": [
      {
        "q": "In einem 32-Block-Modell setzt du die MLP-Ausgabe von Block 12 auf lauter Nullen. Was gelangt in Block 13?",
        "options": [
          "Ein Vektor aus Nullen, sodass der Rest des Modells nichts bekommt",
          "Der Strom wie nach Block 12s Attention; nur die MLP-Addition fehlt",
          "Das ursprüngliche Token-Embedding, als wären Blöcke 1–12 nie gelaufen",
          "Nichts: Das Modell kann ohne diese Ausgabe nicht laufen"
        ],
        "why": "Das MLP-Ergebnis wird zum Strom addiert. Null zu addieren lässt den Strom unverändert, sodass alles aus früheren Blöcken erhalten bleibt."
      },
      {
        "q": "Warum addiert jeder Block zum Strom, statt ihn zu ersetzen?",
        "options": [
          "Um weniger GPU-Speicher zu brauchen",
          "Damit Attention künftige Tokens sehen kann",
          "Damit frühere Infos überleben und das Trainingssignal direkt durch einen tiefen Stapel fließen kann"
        ],
        "why": "Das Zurückaddieren hält einen direkten Pfad von unten nach oben offen: Information bleibt aufwärts erhalten, Gradienten fließen abwärts durch."
      }
    ]
  },
  "mlp-stores-facts": {
    "title": "Das MLP: wo Fakten leben",
    "summary": "Attention sagt \" France\", dass es nach \"capital of\" steht; das MLP arbeitet dann an diesem einen Token, erkennt das Muster und addiert eine „Paris“-Richtung zum Strom.",
    "nodes": {
      "in": {
        "label": "Strom rein",
        "sub": "\" France\" + Kontext"
      },
      "up": {
        "label": "Detektoren",
        "sub": "4.096 → 11.008"
      },
      "down": {
        "label": "Zurückschreiben",
        "sub": "11.008 → 4.096"
      },
      "out": {
        "label": "Strom raus",
        "sub": "selbe 4.096 Zahlen"
      },
      "pred": {
        "label": "Nächstes Token",
        "sub": "\" Paris\" 0,92"
      }
    },
    "edges": {
      "i-u": "4.096",
      "d-o": "4.096",
      "i-o": "behalten",
      "o-p": "spätere Blöcke"
    },
    "steps": [
      {
        "title": "Kontext ist drin, Wissen noch nicht",
        "text": [
          "Im laufenden Prompt hat Attention dem Token \" France\" bereits mitgeteilt, dass es auf \"The capital of\" folgt. Der Strom weiß nun, <em>welche</em> Frage gestellt wird.",
          "Die Antwort enthält er noch nicht. Als Nächstes kommt das <b>MLP</b> des Blocks, das jedes Token für sich bearbeitet."
        ],
        "metrics": [
          {
            "label": "Stromgröße",
            "value": "4.096"
          }
        ],
        "callout": "weiß: \" France\" folgt auf \"The capital of\""
      },
      {
        "title": "Aufweiten: 11.008 Detektoren",
        "text": [
          "Das MLP multipliziert die 4.096 Zahlen zuerst mit einer Matrix, die sie auf 11.008 aufweitet. Jede dieser Zahlen ist ein <b>Detektor</b>: Sie misst, wie gut der Strom zu einem gelernten Muster passt."
        ],
        "subs": {
          "up": "11.008 Muster-Scores"
        },
        "metrics": [
          {
            "label": "Rein",
            "value": "4.096"
          },
          {
            "label": "Detektoren",
            "value": "11.008"
          }
        ],
        "flows": [
          "4.096 rein"
        ]
      },
      {
        "title": "Die meisten schweigen, wenige feuern",
        "text": [
          "Eine <b>Aktivierung</b> (eine Krümmung, wie ReLU) schaltet schwache Scores stumm. Für \" France\" in diesem Kontext feuern wenige Detektoren stark, etwa der für „capital of + France“.",
          "Der Rest bleibt nahe null und trägt nichts bei."
        ],
        "subs": {
          "up": "wenige feuern, Rest ≈ 0"
        },
        "callout": "feuert: \"capital of\" + \"France\""
      },
      {
        "title": "Zurückschreiben: eine „Paris“-Richtung addieren",
        "text": [
          "Eine zweite Matrix schrumpft 11.008 zurück auf 4.096. Jeder feuernde Detektor addiert seine eigene Richtung auf den Strom; dieser hier addiert eine Richtung für „Paris“.",
          "Der Eingang bleibt auf dem Residual-Pfad <b>erhalten</b>; das MLP addiert nur."
        ],
        "subs": {
          "out": "+ \"Paris\"-Richtung"
        },
        "flows": [
          "gefeuert",
          "+ \"Paris\"",
          "Eingang"
        ]
      },
      {
        "title": "Eine riesige Nachschlagetabelle",
        "text": [
          "Lies es als <b>Key-Value-Speicher</b>: Jeder Detektor ist ein Key (ein Muster), seine Rückschreib-Richtung der Value. Llamas Gated MLP (SwiGLU) hat 3 Matrizen à 4.096 × 11.008: 135 Millionen Gewichte pro Block, 4,3 Milliarden über 32 Blöcke.",
          "Das sind etwa zwei Drittel des gesamten Modells."
        ],
        "subs": {
          "up": "Keys: 11.008 Muster",
          "down": "Values: was addiert wird"
        },
        "metrics": [
          {
            "label": "MLP-Gewichte/Block",
            "value": "135 Mio."
          },
          {
            "label": "Alle 32 Blöcke",
            "value": "4,3 Mrd. von ~7 Mrd."
          }
        ]
      },
      {
        "title": "Spätere Blöcke nutzen den Fakt",
        "text": [
          "Weiter oben kopiert Attention das „Paris“-Signal auf das letzte Token \" is\". Ganz oben sagt das Modell \" Paris\" mit Wahrscheinlichkeit 0,92 voraus.",
          "Attention bewegt Information <b>zwischen Tokens</b>; das MLP fügt Wissen innerhalb eines Tokens hinzu."
        ],
        "takeaway": "Attention sammelt Kontext; das MLP schlägt Gelerntes nach und addiert es.",
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "\"Paris\""
        ]
      }
    ],
    "quiz": [
      {
        "q": "Forschende wollen ein Modell so ändern, dass es glaubt, der Eiffelturm stehe in Rom. Wo sollten sie zuerst suchen?",
        "options": [
          "Im Vokabular des Tokenizers",
          "In den MLP-Gewichten der Blöcke, in denen der Fakt abgerufen wird",
          "In der kausalen Maske",
          "Im finalen Softmax"
        ],
        "why": "Solche Fakten liegen meist als Key-Value-Muster in MLP-Gewichten; Verfahren wie ROME ändern wenige MLP-Gewichte, um einen Fakt umzuschreiben."
      },
      {
        "q": "Was leistet das MLP, was Attention nicht kann?",
        "options": [
          "Auf frühere Tokens schauen",
          "Gespeichertes Wissen zum Vektor eines Tokens addieren, ohne andere Tokens anzusehen",
          "Das nächste Token wählen"
        ],
        "why": "Nur Attention mischt Tokens. Das MLP arbeitet auf jedem Token separat und fügt hinzu, was seine Gewichte gespeichert haben."
      }
    ]
  },
  "layer-norm": {
    "title": "Zahlen im Rahmen halten",
    "summary": "Kleines Wachstum schaukelt sich über 32 Schichten auf, bis fp16-Zahlen überlaufen; eine Normalisierung vor jeder Teilschicht skaliert ihre Eingabe zurück auf Größe 1.",
    "nodes": {
      "vin": {
        "label": "Strom-Vektor",
        "sub": "Größe 1"
      },
      "stack": {
        "label": "32 Schichten",
        "sub": "ohne Norm: jede ×3"
      },
      "boom": {
        "label": "Größe oben",
        "sub": "Schicht 11: 177.147"
      },
      "norm": {
        "label": "RMSNorm",
        "sub": "durch die Größe teilen"
      },
      "sub": {
        "label": "Attention oder MLP",
        "sub": "Eingabe der Größe 1"
      }
    },
    "edges": {
      "v-s": "ohne Norm",
      "n-u": "Größe 1"
    },
    "steps": [
      {
        "title": "Jede Schicht kann die Skala ändern",
        "text": [
          "Miss einen Vektor an seiner <b>Größe</b>: dem quadratischen Mittelwert (RMS) seiner Zahlen. Ein Token-Vektor betritt den Stapel mit Größe 1.",
          "Angenommen, jede Schicht macht ihn zufällig 3-mal größer. Klingt harmlos, aber es potenziert sich."
        ],
        "metrics": [
          {
            "label": "Startgröße",
            "value": "1"
          },
          {
            "label": "Pro Schicht",
            "value": "×3"
          }
        ],
        "flows": [
          "Größe 1"
        ]
      },
      {
        "title": "Potenziertes Wachstum explodiert",
        "text": [
          "Nach 10 Schichten ist die Größe 3¹⁰ = 59.049. Nach 11 ist sie 177.147 – über 65.504, der größten Zahl, die fp16 (halbe Genauigkeit) fassen kann.",
          "Die Werte werden unendlich und das Training bricht ab. Das ist eine <b>explodierende</b> Aktivierung."
        ],
        "metrics": [
          {
            "label": "Schicht 11",
            "value": "177.147"
          },
          {
            "label": "fp16-Max",
            "value": "65.504"
          }
        ],
        "flows": [
          "177.147"
        ]
      },
      {
        "title": "… und Schrumpfen verblasst ins Nichts",
        "text": [
          "Das Gegenteil ist genauso schlimm. Halbiert jede Schicht die Größe, liegt sie nach 32 Schichten bei 0,5³² ≈ 0,0000000002.",
          "Das Signal <b>verschwindet</b> im Rundungsrauschen, und oben kommt fast nichts an."
        ],
        "subs": {
          "stack": "ohne Norm: jede ×0,5",
          "boom": "Schicht 32: 0,0000000002"
        },
        "metrics": [
          {
            "label": "Pro Schicht",
            "value": "×0,5"
          },
          {
            "label": "Schicht 32",
            "value": "2 × 10⁻¹⁰"
          }
        ],
        "flows": [
          "≈ 0"
        ]
      },
      {
        "title": "Vor jeder Teilschicht normalisieren",
        "text": [
          "Die Lösung: Bevor Attention oder MLP den Strom lesen, <b>normalisiere</b> eine Kopie. Llama nutzt RMSNorm: teile jede Zahl durch den RMS des Vektors.",
          "Beispielvektor [6, 12, −12, 0]: RMS = √((36 + 144 + 144 + 0) / 4) = 9."
        ],
        "subs": {
          "vin": "[6, 12, −12, 0], RMS 9"
        },
        "flows": [
          "RMS 9",
          "RMS 1"
        ],
        "callout": "÷ 9 → [0,67, 1,33, −1,33, 0]"
      },
      {
        "title": "Beliebige Größe rein, Größe 1 raus",
        "text": [
          "Ein 3-mal kleinerer Vektor, [2, 4, −4, 0] mit RMS 3, kommt exakt gleich heraus: [0,67, 1,33, −1,33, 0]. Die Richtung überlebt; die Skala verschwindet.",
          "Danach wird jede der 4.096 Zahlen mit einem gelernten <b>Gain</b> multipliziert, damit das Modell seine Skala weiter wählen kann."
        ],
        "subs": {
          "vin": "[2, 4, −4, 0], RMS 3",
          "norm": "÷ RMS, dann × Gain"
        },
        "metrics": [
          {
            "label": "Gains pro Norm",
            "value": "4.096"
          }
        ],
        "flows": [
          "RMS 3",
          "RMS 1"
        ]
      },
      {
        "title": "65 kleine Norms halten 32 Schichten stabil",
        "text": [
          "In Llama-2-7B sitzt eine Norm vor jeder Attention und jedem MLP plus eine ganz oben: 32 × 2 + 1 = 65. Dieses <b>Pre-Norm</b>-Layout nutzen moderne LLMs.",
          "Zusammen enthalten sie nur 65 × 4.096 = 266.240 Gewichte – ein Rundungsfehler neben 7 Milliarden."
        ],
        "takeaway": "Skaliere neu, was jede Teilschicht liest, und ein 32-Schichten-Stapel bleibt trainierbar.",
        "subs": {
          "norm": "65 Norms im Modell",
          "stack": "jede Teilschicht liest Größe 1",
          "boom": "letzte Norm: Größe 1 oben"
        },
        "labels": {
          "v-s": "mit Norms"
        },
        "metrics": [
          {
            "label": "Norms",
            "value": "65"
          },
          {
            "label": "Ihre Gewichte",
            "value": "266.240"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "RMSNorm (Gain 1) erhält [3, 6, −6, 0]. Was gibt es aus?",
        "options": [
          "[3, 6, −6, 0]",
          "[0,67, 1,33, −1,33, 0]",
          "[0,5, 1, −1, 0]",
          "[0,33, 0,67, −0,67, 0]"
        ],
        "why": "RMS = √((9 + 36 + 36 + 0) / 4) = √20,25 = 4,5, und jede Zahl ÷ 4,5 ergibt dieselbe Richtung bei Größe 1."
      },
      {
        "q": "Der Loss deines 48-Schichten-Modells wird nach ein paar hundert Schritten in fp16 zu NaN. Was ist die wahrscheinlichste Ursache?",
        "options": [
          "Das Vokabular ist zu klein",
          "Aktivierungen wachsen Schicht für Schicht bis zum Überlauf, z. B. wegen fehlender oder falsch platzierter Normalisierung",
          "Die kausale Maske lässt Tokens die Zukunft sehen"
        ],
        "why": "Wachstum potenziert sich über die Tiefe; über 65.504 wird ein fp16-Wert unendlich und dann NaN. Normalisierung vor jeder Teilschicht verhindert das."
      }
    ]
  },
  "positions-rope": {
    "title": "Wortreihenfolge: Positionen drehen",
    "summary": "Attention allein kann \"dog bites man\" nicht von \"man bites dog\" unterscheiden; RoPE dreht jede Query und jeden Key um einen Positionswinkel, sodass Scores vom Abstand abhängen.",
    "nodes": {
      "sa": {
        "label": "Satz A",
        "sub": "\"dog bites man\""
      },
      "sb": {
        "label": "Satz B",
        "sub": "\"man bites dog\""
      },
      "att": {
        "label": "Attention",
        "sub": "ohne Positionen"
      },
      "same": {
        "label": "Ergebnis",
        "sub": "gleicher Score bei jedem Abstand"
      },
      "k": {
        "label": "Key",
        "sub": "Position 2"
      },
      "q": {
        "label": "Query",
        "sub": "Position 7"
      },
      "rope": {
        "label": "RoPE",
        "sub": "Drehung: Position × 10°"
      },
      "dot": {
        "label": "Skalarprodukt",
        "sub": "der Attention-Score"
      }
    },
    "edges": {
      "k-r": "Pos. 2",
      "q-r": "Pos. 7",
      "r-d": "vergleichen"
    },
    "steps": [
      {
        "title": "Attention allein ignoriert Reihenfolge",
        "text": [
          "\"dog bites man\" und \"man bites dog\" nutzen dieselben drei Token-Vektoren. Ohne Positionen ist der Score zwischen zwei Tokens gleich, ob sie 1 oder 2 Wörter auseinanderliegen.",
          "Für sich allein ist Attention <b>reihenfolgeblind</b>: Sie vergleicht Inhalte, keine Plätze."
        ],
        "metrics": [
          {
            "label": "Bedeutung",
            "value": "gegenteilig"
          },
          {
            "label": "Scores",
            "value": "gleich bei jedem Abstand"
          }
        ],
        "flows": [
          "dog, bites, man",
          "man, bites, dog",
          "gleich"
        ]
      },
      {
        "title": "Jeden Vektor nach seiner Position drehen",
        "text": [
          "<b>RoPE</b> (Rotary Position Embedding) teilt jede 128-Zahlen-Query und jeden Key in 64 Paare und behandelt jedes Paar wie einen Zeiger auf einem Zifferblatt.",
          "Es dreht den Zeiger um Position × Winkel. Bei 10° pro Position im Beispiel dreht der Key an Position 2 um 20° und die Query an Position 7 um 70°."
        ],
        "subs": {
          "k": "Position 2: 20°",
          "q": "Position 7: 70°"
        },
        "metrics": [
          {
            "label": "Paare pro Head",
            "value": "64"
          },
          {
            "label": "Beispielwinkel",
            "value": "10° / Position"
          }
        ],
        "flows": [
          "20° drehen",
          "70° drehen"
        ]
      },
      {
        "title": "Nur der Abstand zählt",
        "text": [
          "Das Skalarprodukt zweier Zeiger hängt vom Winkel dazwischen ab: 70° − 20° = 50°, also (7 − 2) × 10°.",
          "Der Score sieht also die <b>relative Position</b> – 5 Tokens zurück –, nicht die absolute."
        ],
        "subs": {
          "dot": "bestimmt vom 50°-Abstand"
        },
        "flows": [
          "50° Abstand"
        ],
        "callout": "70° − 20° = 50° = 5 × 10°"
      },
      {
        "title": "Gleicher Abstand, gleicher Score",
        "text": [
          "Verschiebe beide Tokens um 100 Plätze nach hinten, auf Position 102 und 107. Sie drehen um 1.020° und 1.070°, weiter 50° auseinander, also bleibt der Score <b>gleich</b>.",
          "Ein gelerntes Muster wie „schau 5 zurück“ funktioniert überall im 4.096-Token-Kontext."
        ],
        "subs": {
          "k": "Pos. 102: 1.020°",
          "q": "Pos. 107: 1.070°"
        },
        "labels": {
          "k-r": "Pos. 102",
          "q-r": "Pos. 107"
        },
        "metrics": [
          {
            "label": "Abstand",
            "value": "5 Tokens"
          },
          {
            "label": "Score",
            "value": "unverändert"
          }
        ],
        "flows": [
          "1.020°",
          "1.070°",
          "50° Abstand"
        ]
      },
      {
        "title": "64 Zifferblätter mit 64 Geschwindigkeiten",
        "text": [
          "Im echten Modell dreht jedes Paar mit eigener <b>Frequenz</b>. Das schnellste dreht etwa 57° pro Position und verfolgt das Nachbarwort; das langsamste dreht nur etwa 27° über alle 4.096 Positionen und verfolgt große Abstände.",
          "RoPE fügt keine Gewichte hinzu; es dreht Queries und Keys, nie Values."
        ],
        "takeaway": "Drehe Queries und Keys nach Position, und jeder Score kennt den Abstand zweier Tokens.",
        "subs": {
          "rope": "64 Paare, 64 Tempi"
        },
        "metrics": [
          {
            "label": "Schnellstes Paar",
            "value": "57° / Position"
          },
          {
            "label": "Langsamstes Paar",
            "value": "27° auf 4.096"
          },
          {
            "label": "Extra-Gewichte",
            "value": "0"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mit RoPE schaut eine Query an Position 30 auf einen Key an Position 25. Später stehen dieselben Tokens an 1.030 und 1.025. Wie verhalten sich beide Attention-Scores?",
        "options": [
          "Der spätere ist kleiner, weil die Positionen größer sind",
          "Sie sind gleich, weil nur der Abstand von 5 Tokens zählt",
          "Der spätere ist größer, weil er weiter gedreht wurde",
          "RoPE kann Positionen über 1.024 nicht verarbeiten"
        ],
        "why": "Beide Vektoren drehen sich um zusätzliche 1.000 × Winkel, sodass der Winkel dazwischen und das Skalarprodukt gleich bleiben."
      },
      {
        "q": "Was ändert RoPE innerhalb der Attention?",
        "options": [
          "Es addiert einen gelernten Positionsvektor zu jedem Token-Embedding",
          "Es dreht Queries und Keys um einen Winkel, der von ihrer Position abhängt",
          "Es sortiert die Tokens vor der Attention um"
        ],
        "why": "RoPE rotiert nur Queries und Keys; Values und Embeddings bleiben unberührt, und es hat keine eigenen Gewichte."
      }
    ]
  },
  "logits-to-next-token": {
    "title": "Vom letzten Vektor zum nächsten Token",
    "summary": "Der Vektor bei \" is\" wird zu 32.000 Scores, Softmax macht daraus Wahrscheinlichkeiten, \" Paris\" bekommt 0,92, wird gewählt, angehängt, und die Schleife startet neu.",
    "nodes": {
      "last": {
        "label": "Letzter Vektor",
        "sub": "\" is\" · Block 32"
      },
      "unemb": {
        "label": "Unembedding",
        "sub": "4.096 × 32.000"
      },
      "logits": {
        "label": "Logits",
        "sub": "32.000 Scores"
      },
      "soft": {
        "label": "Softmax",
        "sub": "Wahrscheinl., Summe 1"
      },
      "pick": {
        "label": "Auswahl",
        "sub": "ein Token"
      },
      "next": {
        "label": "Nächstes Token",
        "sub": "\" Paris\" · GPT-2-ID 6342"
      }
    },
    "edges": {
      "g-s": "exp, teilen",
      "n-l": "anhängen, neu starten"
    },
    "steps": [
      {
        "title": "Nur die letzte Position sagt voraus",
        "text": [
          "Anas Prompt \"The capital of France is\" hat 5 Tokens, jedes mit eigenem Strom. Um das nächste Wort zu raten, nutzt das Modell den Strom an der <b>letzten Position</b>, \" is\", nach allen 32 Blöcken."
        ],
        "metrics": [
          {
            "label": "Prompt-Tokens",
            "value": "5"
          },
          {
            "label": "Vektor",
            "value": "4.096 Zahlen"
          }
        ]
      },
      {
        "title": "Ein Score pro Vokabular-Token",
        "text": [
          "Der Vektor wird noch einmal normalisiert und dann mit der Unembedding-Matrix multipliziert, 4.096 × 32.000 = 131 Millionen Gewichte. Heraus kommt ein Score pro Token im Vokabular: ein <b>Logit</b>.",
          "Ein höherer Logit heißt „passt hier besser“. Logits können jede Zahl sein, auch negativ."
        ],
        "metrics": [
          {
            "label": "Vokabular",
            "value": "32.000"
          },
          {
            "label": "Matrix",
            "value": "131 Mio. Gewichte"
          }
        ],
        "flows": [
          "4.096",
          "32.000 Logits"
        ],
        "callout": "Beispiel: \" Paris\" 12,0 · \" the\" 8,6 · \" a\" 8,2 · \" located\" 7,5"
      },
      {
        "title": "Softmax macht Wahrscheinlichkeiten",
        "text": [
          "<b>Softmax</b> potenziert e mit jedem Logit und teilt durch die Summe, sodass alle 32.000 Werte positiv sind und sich zu 1 addieren.",
          "Ein Abstand von 3,4 zwischen \" Paris\" und \" the\" wird zu einem Verhältnis von e³·⁴ ≈ 30: 0,92 gegen 0,03 (gerundet)."
        ],
        "subs": {
          "soft": "\" Paris\" 0,92"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          },
          {
            "label": "Summe",
            "value": "1,00"
          }
        ],
        "flows": [
          "Wahrscheinl."
        ],
        "callout": "\" Paris\" 0,92 · \" the\" 0,03 · \" a\" 0,02 · \" located\" 0,01 · Rest 0,02"
      },
      {
        "title": "Wählen: Spitze nehmen oder würfeln",
        "text": [
          "Greedy Decoding nimmt immer das Top-Token. <b>Sampling</b> zieht zufällig nach Wahrscheinlichkeit: \" Paris\" in 92 von 100 Fällen, etwas anderes in 8.",
          "Der FDE-Kurs erklärt die <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/next-token-sampling\">Sampling-Strategien</a> (Top-k, Top-p) im Detail."
        ],
        "subs": {
          "pick": "\" Paris\" 92 von 100"
        },
        "flows": [
          "\" Paris\"",
          "\" the\""
        ]
      },
      {
        "title": "Temperature formt die Chancen um",
        "text": [
          "Vor Softmax werden die Logits durch die <b>Temperature</b> T geteilt. Bei T = 0,5 verdoppeln sich die Abstände und \" Paris\" steigt auf 0,998.",
          "Bei T = 2 halbieren sich die Abstände: \" Paris\" sinkt und Außenseiter gewinnen öfter. Niedriges T für Fakten und Code, höheres T für Vielfalt."
        ],
        "subs": {
          "soft": "T = 0,5 → 0,998",
          "pick": "\" Paris\" 998 von 1.000"
        },
        "metrics": [
          {
            "label": "T = 1",
            "value": "0,92"
          },
          {
            "label": "T = 0,5",
            "value": "0,998"
          },
          {
            "label": "T = 2",
            "value": "niedriger"
          }
        ],
        "flows": [
          "÷ T",
          "\" Paris\""
        ]
      },
      {
        "title": "Anhängen und neu starten",
        "text": [
          "\" Paris\" (GPT-2-ID 6342) wird angehängt. Der Prompt hat nun 6 Tokens, und der ganze Stapel läuft erneut für Token 7.",
          "Ein Token pro vollem Durchlauf: Diese Schleife ist <b>autoregressive</b> Generierung."
        ],
        "takeaway": "Letzter Vektor → 32.000 Logits → Softmax → eins wählen → anhängen → wiederholen.",
        "subs": {
          "last": "jetzt 6 Tokens",
          "soft": "Wahrscheinl., Summe 1"
        },
        "metrics": [
          {
            "label": "Prompt-Tokens",
            "value": "6"
          }
        ],
        "flows": [
          "\" Paris\"",
          "6 Tokens"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Token As Logit ist um 2,3 höher als der von Token B (e²·³ ≈ 10). Wie verhalten sich ihre Wahrscheinlichkeiten bei Temperature 1?",
        "options": [
          "A ist etwa 2,3-mal so wahrscheinlich wie B",
          "A ist etwa 10-mal so wahrscheinlich wie B",
          "As Wahrscheinlichkeit ist um 2,3 Punkte höher",
          "Das lässt sich ohne die anderen 31.998 Logits nicht sagen"
        ],
        "why": "Softmax teilt beide durch dieselbe Summe, also ist das Verhältnis zweier Wahrscheinlichkeiten immer e hoch ihren Logit-Abstand, unabhängig von den übrigen Logits."
      },
      {
        "q": "Ein Code-Completion-Tool soll jedes Mal dieselbe, wahrscheinlichste Ergänzung liefern. Welche Einstellung passt?",
        "options": [
          "Temperature 2",
          "Temperature nahe 0 (oder Greedy Decoding)",
          "Ein größeres Vokabular"
        ],
        "why": "Niedrige Temperature vergrößert die Abstände, bis das Top-Token fast alle Wahrscheinlichkeit bekommt; Greedy Decoding wählt es direkt."
      }
    ]
  }
});
