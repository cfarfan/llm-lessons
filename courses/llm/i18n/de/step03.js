// Deutsch: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "query-key-value": {
    "title": "Query, Key, Value",
    "summary": "In \"The animal didn't cross the street because it was tired\" stellt das Wort \"it\" eine Frage, jedes frühere Wort bietet ein Etikett, und der beste Treffer gibt seine Bedeutung weiter.",
    "nodes": {
      "sent": {
        "label": "Der Satz",
        "sub": "The animal didn't cross the street because it was tired"
      },
      "animal": {
        "label": "animal",
        "sub": "Wort 2"
      },
      "street": {
        "label": "street",
        "sub": "Wort 6"
      },
      "it": {
        "label": "it",
        "sub": "Wort 8: welches?"
      },
      "mats": {
        "label": "Drei gelernte Matrizen",
        "sub": "Vektor × Wq → Query · × Wk → Key · × Wv → Value"
      }
    },
    "edges": {
      "q-a": "Query",
      "q-s": "Query",
      "v-a": "Value",
      "v-s": "Value"
    },
    "steps": [
      {
        "title": "\"it\" muss wissen, was es bedeutet",
        "text": [
          "Für sich allein könnte \"it\" das Tier oder die Straße meinen. Um nützlich zu sein, muss sein Vektor Bedeutung von einem früheren Wort heranziehen.",
          "Also schickt \"it\" eine <b>Query</b> aus: einen Vektor, der sagt, wonach es sucht – grob „etwas, das müde sein kann“."
        ],
        "subs": {
          "it": "Query: was war müde?"
        },
        "flows": [
          "Query",
          "Query"
        ]
      },
      {
        "title": "Jedes frühere Wort bietet einen Key",
        "text": [
          "Jedes frühere Wort hat einen <b>Key</b>: einen Vektor, der beschreibt, was es ist. Grob sagt \"animal\" „ein Lebewesen“ und \"street\" „ein Ort“.",
          "Keys sind noch keine Antworten, sondern Etiketten zum Abgleichen."
        ],
        "subs": {
          "animal": "Key: ein Lebewesen",
          "street": "Key: ein Ort"
        },
        "flows": [
          "Key",
          "Key"
        ]
      },
      {
        "title": "Query trifft Key: ein Match-Score",
        "text": [
          "Die Query wird mit jedem Key verglichen und ergibt eine Zahl pro Wort: den Match-<b>Score</b>. In diesem Beispiel erzielt \"animal\" 8 und \"street\" 1.",
          "Ein hoher Score heißt: „Dieses Wort hat, was ich brauche.“"
        ],
        "labels": {
          "q-a": "Score 8",
          "q-s": "Score 1"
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
        "title": "Der Gewinner übergibt seinen Value",
        "text": [
          "Jedes Wort hat außerdem einen <b>Value</b>: den Inhalt, den es abgibt, wenn es gewählt wird. \"animal\" gewann, also fließt vor allem sein Value in \"it\".",
          "Jetzt trägt der Vektor für \"it\" die Bedeutung „das Tier, das müde war“."
        ],
        "takeaway": "Query: was ich brauche. Key: was ich biete. Value: was ich abgebe.",
        "subs": {
          "it": "it ≈ das Tier, müde"
        },
        "flows": [
          "animal"
        ]
      },
      {
        "title": "Ein Wort ändern, Treffer ändern",
        "text": [
          "Nun endet der Satz auf \"because it was too wide\". Die Query von \"it\" ändert sich zu „etwas, das breit sein kann“. Die Keys bleiben gleich.",
          "Diesmal erzielt \"street\" 7 und \"animal\" 1, also fließt der Value von \"street\" ein. Attention ist <b>kontextabhängig</b>: keine Wortliste steht vorab fest."
        ],
        "subs": {
          "sent": "The animal didn't cross the street because it was too wide",
          "it": "it ≈ die Straße, breit"
        },
        "labels": {
          "q-a": "Score 1",
          "q-s": "Score 7"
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
        "title": "Alle drei stammen aus demselben Vektor",
        "text": [
          "Query, Key und Value sind nirgends gespeichert. Der Vektor jedes Tokens wird mit drei gelernten Matrizen multipliziert – je eine <b>Projektion</b> –, um sie live zu erzeugen.",
          "In unserem 7B-Modell erzeugt jeder Attention Head pro Token Query, Key und Value mit je 128 Zahlen."
        ],
        "takeaway": "Training lernt die Matrizen; Queries, Keys und Values werden für jeden Text neu berechnet.",
        "metrics": [
          {
            "label": "Pro Head",
            "value": "je 128 Zahlen"
          },
          {
            "label": "Matrizen",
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
        "q": "In \"Ana gave Ben the book because he asked\": Wessen Key sollte am besten zur Query von \"he\" passen?",
        "options": [
          "\"book\", das nächste Substantiv",
          "\"Ben\", eine zuvor erwähnte männliche Person",
          "\"asked\", das nächste Wort",
          "\"he\" kann nur auf sich selbst achten"
        ],
        "why": "\"he\" sucht per Query nach einer männlichen Person; \"Ben\" bietet das in seinem Key. Attention gleicht nach Inhalt ab, nicht nach Abstand."
      },
      {
        "q": "Woher kommen Query, Key und Value eines Tokens?",
        "options": [
          "Sie werden in einer festen Tabelle pro Wort nachgeschlagen",
          "Sein aktueller Vektor wird mit drei gelernten Matrizen multipliziert",
          "Der Tokenizer weist sie zu",
          "Sie werden vom vorherigen Token kopiert"
        ],
        "why": "Sie werden live aus dem Vektor des Tokens mit den gelernten Matrizen Wq, Wk und Wv berechnet und hängen daher vom Kontext ab."
      }
    ]
  },
  "attention-weights": {
    "title": "Scores werden zu Gewichten",
    "summary": "Vier Match-Scores für \"it\" durchlaufen Division, Softmax und gewichtete Summe – mit jeder Zahl zum Nachrechnen.",
    "nodes": {
      "the": {
        "label": "The",
        "sub": "Key · Value"
      },
      "animal": {
        "label": "animal",
        "sub": "Key · Value"
      },
      "street": {
        "label": "street",
        "sub": "Key · Value"
      },
      "itself": {
        "label": "it",
        "sub": "Key · Value"
      },
      "out": {
        "label": "Neues \"it\"",
        "sub": "gewichteter Mix"
      },
      "rule": {
        "label": "Attention",
        "sub": "softmax(q·k ÷ √d) × Values"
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
        "title": "Skalarprodukte liefern Roh-Scores",
        "text": [
          "Die Query von \"it\" wird per <b>Skalarprodukt</b> mit jedem Key verglichen: beide Vektoren Zahl für Zahl multiplizieren und alles addieren. Ähnliche Richtungen geben große Zahlen.",
          "Spielzeug-Scores bei Vektoren der Länge d = 4: The 1, animal 6, street 2, it 3."
        ],
        "subs": {
          "the": "Score 1",
          "animal": "Score 6",
          "street": "Score 2",
          "itself": "Score 3"
        },
        "metrics": [
          {
            "label": "Head-Größe d",
            "value": "4 (Beispiel)"
          }
        ],
        "callout": "q · k = q₁k₁ + q₂k₂ + q₃k₃ + q₄k₄ = 6"
      },
      {
        "title": "Durch √d teilen",
        "text": [
          "Teile jeden Score durch √d = √4 = 2: 0,5, 3, 1, 1,5. Bei längeren Vektoren werden Skalarprodukte größer, und riesige Scores würden den nächsten Schritt zu Alles-oder-nichts machen.",
          "Diese <b>Skalierung</b> hält sie zahm. In unserem 7B-Modell ist d = 128, also wird durch √128 ≈ 11,3 geteilt."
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
            "label": "Echter Head: √128",
            "value": "≈ 11,3"
          }
        ]
      },
      {
        "title": "Softmax: Gewichte mit Summe 1",
        "text": [
          "<b>Softmax</b> potenziert e mit jedem Score (1,65, 20,09, 2,72, 4,48) und teilt jeden Wert durch die Summe 28,93.",
          "Gewichte: 0,057, 0,694, 0,094, 0,155. Alle positiv, Summe 1, und der beste Treffer bekommt den größten Teil."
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
            "label": "Summe",
            "value": "28,93"
          },
          {
            "label": "Gewichtssumme",
            "value": "1,000"
          }
        ]
      },
      {
        "title": "Values nach Gewichten mischen",
        "text": [
          "Multipliziere den Value-Vektor jedes Wortes mit seinem Gewicht und addiere alles: eine <b>gewichtete Summe</b>.",
          "Der neue Vektor für \"it\" ist 0,694 animal, 0,155 it, 0,094 street, 0,057 The. Größtenteils animal, mit ein wenig vom Rest."
        ],
        "subs": {
          "out": "≈ 69 % animal"
        },
        "metrics": [
          {
            "label": "Von \"animal\"",
            "value": "69 %"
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
        "title": "Jedes Token, alle auf einmal",
        "text": [
          "Jedes Token macht dasselbe mit jedem sichtbaren Token in einem Rutsch: eine große Score-Tabelle, ein Softmax pro Zeile, eine gewichtete Summe pro Token.",
          "Wenn Tokens auf den Text achten, aus dem sie selbst stammen, heißt das <b>Self-Attention</b>. Es ist nur Multiplizieren, Addieren und Softmax – perfekt für GPUs."
        ],
        "takeaway": "Scores → ÷√d → Softmax → Gewichte mit Summe 1 → gewichtete Summe der Values.",
        "metrics": [
          {
            "label": "Schritte",
            "value": "dot · ÷√d · Softmax · Summe"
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
        "q": "Drei skalierte Scores sind 2, 2 und 2. Welche Attention-Gewichte liefert Softmax?",
        "options": [
          "2, 2, 2",
          "1, 0, 0",
          "Je etwa 0,33",
          "0,5, 0,25, 0,25"
        ],
        "why": "Softmax macht gleiche Scores zu gleichen Gewichten, und die Gewichte summieren sich immer zu 1 – also je 1/3."
      },
      {
        "q": "Warum teilt man die Skalarprodukte vor Softmax durch √d?",
        "options": [
          "Damit die Gewichte sich zu 1 addieren",
          "Lange Vektoren liefern große Skalarprodukte, wodurch Softmax fast alles Gewicht auf ein Token legen würde",
          "Um Speicher zu sparen",
          "Um zukünftige Tokens zu verstecken"
        ],
        "why": "Softmax sehr großer Scores ist fast One-Hot, und die Gradienten verschwinden. Teilen durch √d hält die Scores im lernfähigen Bereich."
      }
    ]
  },
  "causal-mask": {
    "title": "Kein Spicken in die Zukunft",
    "summary": "Ein Trainingssatz liefert 5 Next-Token-Tests auf einmal – aber nur, wenn jede Position die Wörter danach nicht sehen darf.",
    "nodes": {
      "r1": {
        "label": "The",
        "sub": "rät \" capital\""
      },
      "r2": {
        "label": "capital",
        "sub": "rät \" of\""
      },
      "r3": {
        "label": "of",
        "sub": "rät \" France\""
      },
      "r4": {
        "label": "France",
        "sub": "rät \" is\""
      },
      "r5": {
        "label": "is",
        "sub": "rät \" Paris\""
      },
      "legend": {
        "label": "Spalten: The · capital · of · France · is",
        "sub": "■ darf sehen · □ gesperrt"
      },
      "rule": {
        "label": "Die Maske",
        "sub": "Score späterer Tokens → −∞, Softmax-Gewicht 0"
      }
    },
    "edges": {
      "peek": "spickt"
    },
    "steps": [
      {
        "title": "Ein Satz, fünf Tests",
        "text": [
          "Trainingstext: \"The capital of France is Paris\". Jede Position ist ein Test: Nach \"The\" rate \" capital\"; nach \"capital\" rate \" of\"; und so weiter.",
          "Das ist <b>Next-Token-Vorhersage</b>, und ein Satz liefert 5 Tests auf einmal."
        ],
        "metrics": [
          {
            "label": "Tests pro Satz",
            "value": "5"
          }
        ]
      },
      {
        "title": "Ohne Regel schummelt es",
        "text": [
          "Darf \"capital\" auf jedes Token achten, schaut es einfach auf das nächste Token \" of\" und kopiert es. Der Trainings-Loss fällt fast auf 0, und das Modell lernt nichts Brauchbares.",
          "Die Antwort im Training zu sehen ist ein <b>Leak</b>. Beim echten Textschreiben existiert das nächste Wort noch nicht."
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
            "label": "Trainings-Loss",
            "value": "≈ 0"
          },
          {
            "label": "Nützlich?",
            "value": "nein"
          }
        ],
        "flows": [
          "\" of\""
        ]
      },
      {
        "title": "Jedes spätere Token sperren",
        "text": [
          "Setze vor Softmax den Score jedes späteren Tokens auf −∞. e^−∞ = 0, also erhalten diese Tokens Gewicht 0 und ihre Values kommen nie an.",
          "Das ist die <b>kausale Maske</b> (Causal Mask): Jede Position sieht nur sich selbst und frühere Positionen."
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
            "label": "Spätere Scores",
            "value": "−∞ → Gewicht 0"
          }
        ]
      },
      {
        "title": "Ein Dreieck erlaubter Blicke",
        "text": [
          "Zeile 1 sieht 1 Token, Zeile 2 sieht 2, bis Zeile 5 alle 5 sieht. Das sind 1 + 2 + 3 + 4 + 5 = 15 von 25 Feldern.",
          "Die erlaubten Felder bilden ein <b>unteres Dreieck</b>; die anderen 10 sind gesperrt."
        ],
        "metrics": [
          {
            "label": "Erlaubt",
            "value": "15 von 25"
          },
          {
            "label": "Gesperrt",
            "value": "10"
          }
        ]
      },
      {
        "title": "Ehrliche Tests, alle in einem Lauf",
        "text": [
          "Mit der Maske laufen alle 5 Tests <b>parallel</b> in einem Durchlauf, und keiner kann schummeln. Training entspricht der echten Nutzung, wo nur frühere Tokens existieren.",
          "Beim Generieren gilt dieselbe Regel: \" Paris\" wird aus den 5 Tokens davor berechnet."
        ],
        "takeaway": "Die kausale Maske lässt einen Durchlauf jede Position trainieren, ohne die Antwort zu sehen.",
        "subs": {
          "r5": "■ ■ ■ ■ ■ → \" Paris\""
        },
        "metrics": [
          {
            "label": "Tests pro Lauf",
            "value": "5"
          },
          {
            "label": "Trainings-Loss",
            "value": "ehrlich"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Eine Trainingssequenz hat 1.000 Tokens. Wie viele Next-Token-Tests liefert ein Forward Pass mit kausaler Maske?",
        "options": [
          "1, nur das letzte Token",
          "Etwa 1.000, einen pro Position",
          "1.000.000, einen pro Token-Paar",
          "32, einen pro Schicht"
        ],
        "why": "Jede Position sagt das nächste Token voraus, und die Maske hält jeden Test ehrlich – ein Durchlauf bewertet also etwa 1.000 Vorhersagen."
      },
      {
        "q": "Jemand entfernt die kausale Maske im Training. Der Trainings-Loss fällt rasch, aber die Generierung ist Unsinn. Warum?",
        "options": [
          "Die Lernrate wurde zu hoch",
          "Jede Position konnte das zu ratende Token sehen und lernte zu kopieren statt vorherzusagen",
          "Das Vokabular wurde kleiner",
          "Softmax summierte sich nicht mehr zu 1"
        ],
        "why": "Ohne Maske sickert die Antwort über Attention durch. Beim Generieren gibt es kein künftiges Token zum Kopieren, also scheitert die Abkürzung."
      }
    ]
  },
  "multi-head": {
    "title": "Viele Heads, viele Fragen",
    "summary": "Das 7B-Modell teilt Attention in 32 Heads mit je 128 Zahlen. Drei davon schauen gleichzeitig aus verschiedenen Gründen auf \"The capital of France is\".",
    "nodes": {
      "h1": {
        "label": "Head 1",
        "sub": "Wort direkt davor"
      },
      "h2": {
        "label": "Head 2",
        "sub": "wonach gefragt wird"
      },
      "h3": {
        "label": "Head 3",
        "sub": "France → capital"
      },
      "cat": {
        "label": "\"is\", vereint",
        "sub": "32 × 128 = 4.096"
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
        "title": "Eine Frage reicht nicht",
        "text": [
          "Um vorherzusagen, was nach \"is\" kommt, braucht das Modell mehrere Fakten zugleich: das Wort direkt davor, wonach gefragt wird, welches Land.",
          "Also läuft Attention als 32 <b>Heads</b>, die je die 4.096 Zahlen mit eigenen Query-, Key- und Value-Matrizen auf 128 projizieren."
        ],
        "metrics": [
          {
            "label": "Heads",
            "value": "32"
          },
          {
            "label": "Jeweils",
            "value": "128 Zahlen"
          },
          {
            "label": "Gesamt",
            "value": "32 × 128 = 4.096"
          }
        ]
      },
      {
        "title": "Head 1: das Wort direkt davor",
        "text": [
          "Head 1 legt sein Gewicht fast immer auf das vorherige Token. Von \"is\" aus schaut er auf \"France\".",
          "Solche Heads, ein <b>Previous-Token Head</b>, tauchen in fast jedem trainierten Modell auf."
        ],
        "flows": [
          "France"
        ]
      },
      {
        "title": "Head 2: wonach gefragt wird",
        "text": [
          "Head 2 blickt von \"is\" drei Wörter zurück auf \"capital\": das, was die Antwort sein muss.",
          "Jeder Head <b>spezialisiert</b> sich im Training: Niemand weist die Fragen zu, sie entstehen, weil sie den Loss senken."
        ],
        "flows": [
          "capital"
        ]
      },
      {
        "title": "Head 3 und 29 weitere zugleich",
        "text": [
          "Bei \" France\" verknüpft Head 3 zurück zu \"capital\": Hauptstadt von Frankreich. Alle 32 Heads laufen parallel, <b>jeder auf seinen eigenen</b> 128 Zahlen.",
          "Diese drei sind vereinfacht; echte Heads sind unordentlicher und viele erfüllen mehrere Aufgaben."
        ],
        "flows": [
          "France",
          "capital",
          "capital"
        ]
      },
      {
        "title": "Die Antworten wieder zusammenfügen",
        "text": [
          "Jeder Head liefert 128 Zahlen. Nebeneinander gesetzt <b>konkatenieren</b> sie zurück zu 32 × 128 = 4.096, und eine weitere gelernte Matrix mischt sie.",
          "Jetzt trägt der Vektor bei \"is\" die Info „eine Hauptstadt, von Frankreich, kommt als Nächstes“: bereit für \" Paris\"."
        ],
        "takeaway": "Viele kleine Heads stellen parallel verschiedene Fragen; ihre Antworten werden zu einem Vektor vereint.",
        "metrics": [
          {
            "label": "Heads × Größe",
            "value": "32 × 128 = 4.096"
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
        "q": "Ein Modell hat eine Hidden Size von 2.048 und 16 Heads. Wie viele Zahlen hat die Query jedes Heads?",
        "options": [
          "16",
          "128",
          "2.048",
          "32.768"
        ],
        "why": "Die Hidden Size wird gleichmäßig auf die Heads aufgeteilt: 2.048 ÷ 16 = 128."
      },
      {
        "q": "Warum 32 Heads mit 128 Zahlen statt eines Heads mit 4.096?",
        "options": [
          "Ein großer Head ist zu langsam zu berechnen",
          "Ein Head gibt nur einen Satz Gewichte pro Token und folgt nur einer Beziehung zugleich; viele Heads folgen vielen",
          "Heads werden gebraucht, um künftige Tokens zu sperren",
          "Jeder Head übernimmt eine der 32 Schichten"
        ],
        "why": "Ein einzelnes Softmax verteilt nur ein Attention-Muster. Getrennte Heads lassen ein Token gleichzeitig auf das vorige Wort, das Subjekt und mehr schauen."
      }
    ]
  }
});
