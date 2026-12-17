// Deutsch: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "tokenization-quirks": {
    "title": "Es sieht Tokens, keine Buchstaben",
    "summary": "Ana fragt, wie viele r in \"strawberry\" stecken: Das Modell sieht 3 Tokens statt 10 Buchstaben, rät 2 und trifft erst, sobald es das Wort buchstabiert.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "fragt nach Buchstaben"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "Text → Stücke"
      },
      "pieces": {
        "label": "Tokens",
        "sub": "str · aw · berry"
      },
      "model": {
        "label": "Chat-Modell",
        "sub": "sieht 3 IDs, keine Buchst."
      },
      "ans": {
        "label": "Antwort",
        "sub": "?"
      },
      "quirks": {
        "label": "Gleiche Ursache",
        "sub": "Wort umdrehen · zählen · lange Summen"
      },
      "spelled": {
        "label": "Buchstabiert",
        "sub": "s t r a w b e r r y"
      }
    },
    "edges": {
      "a-t": "Frage",
      "t-p": "teilen",
      "m-a": "Antwort"
    },
    "steps": [
      {
        "title": "Eine Frage über Buchstaben",
        "text": [
          "Ana fragt: Wie viele r stecken in \"strawberry\"? Die Antwort ist 3, und jedes Kind kann sie zählen.",
          "Das ist eine Frage auf <b>Zeichenebene</b>: Es geht um die Buchstaben in einem Wort, nicht um dessen Bedeutung."
        ],
        "metrics": [
          {
            "label": "Buchstaben",
            "value": "10"
          },
          {
            "label": "r's",
            "value": "3"
          }
        ],
        "flows": [
          "\"strawberry\"?"
        ]
      },
      {
        "title": "Das Wort wird zu 3 Stücken",
        "text": [
          "Der Tokenizer zerschneidet \"strawberry\" in Stücke: GPT-4 liefert \"str\", \"aw\" und \"berry\" (andere teilen anders; mitten im Satz ohne Anführungszeichen ist es sogar ein Token).",
          "Jedes <b>Subword</b>-Token wird eine ID. Das Modell erhält 3 Zahlen; die 10 Buchstaben erreichen es nie."
        ],
        "metrics": [
          {
            "label": "Buchstaben",
            "value": "10"
          },
          {
            "label": "Tokens",
            "value": "3"
          }
        ],
        "flows": [
          "str · aw · berry",
          "3 IDs"
        ]
      },
      {
        "title": "Aus dem Gedächtnis zählen geht schief",
        "text": [
          "Zum Zählen muss sich das Modell erinnern, wie jedes Token geschrieben wird – ein Wissen, das es nur indirekt aus Text aufgeschnappt hat. Dieses <b>Schreibgedächtnis</b> ist wackelig.",
          "Es weiß, dass \"berry\" r enthält, verliert das in \"str\" und antwortet 2."
        ],
        "subs": {
          "ans": "„2 r“ (falsch)"
        },
        "metrics": [
          {
            "label": "Modell sagt",
            "value": "2"
          },
          {
            "label": "Richtig",
            "value": "3"
          }
        ],
        "flows": [
          "2"
        ]
      },
      {
        "title": "Eine Ursache, viele seltsame Fehler",
        "text": [
          "Derselbe blinde Fleck erklärt andere <b>Tokenisierungs-Eigenheiten</b>: \"lollipop\" rückwärts schreiben, Buchstaben zählen, Reime und lange Rechnungen, bei denen Ziffern in ungleiche Stücke zerfallen.",
          "Nichts davon heißt, dass das Modell „dumm“ ist. Es schließt über Stücke, in die es nicht hineinsehen kann."
        ],
        "flows": [
          "3 IDs"
        ],
        "callout": "\"1234567\" zerfällt teils in 123 · 456 · 7"
      },
      {
        "title": "Die Buchstaben sichtbar machen",
        "text": [
          "Lass es das Wort erst <b>buchstabieren</b>: \"s t r a w b e r r y\". Jetzt ist jeder Buchstabe sein eigenes Token, und das Modell zählt sie einzeln: 3.",
          "Für exakte Arbeit an Zeichen oder Ziffern ist ein Code-Tool noch sicherer."
        ],
        "takeaway": "Das Modell liest Tokens. Mach Buchstaben zu Tokens, und es kann mit ihnen arbeiten.",
        "subs": {
          "ans": "„3 r“ (richtig)",
          "model": "sieht jetzt 10 Buchst."
        },
        "metrics": [
          {
            "label": "Tokens jetzt",
            "value": "10"
          },
          {
            "label": "Antwort",
            "value": "3"
          }
        ],
        "flows": [
          "s t r a w…",
          "3"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Modell dreht \"apple\" richtig um, liegt bei \"counterintuitively\" aber falsch. Was ist der wahrscheinlichste Grund?",
        "options": [
          "Es wurde nie auf langen Wörtern trainiert",
          "Seine Tokens verbergen die Buchstaben, sodass Umdrehen die Schreibweise mehrerer Stücke aus dem Gedächtnis verlangt",
          "Umdrehen braucht ein größeres Kontextfenster",
          "Das Modell hat das Wort noch nie gesehen"
        ],
        "why": "\"counterintuitively\" wird in mehrere Tokens zerlegt; es umzudrehen verlangt, die Buchstaben jedes Stücks zu erinnern und rückwärts zusammenzusetzen, was oft schiefgeht."
      },
      {
        "q": "Welche Prompt-Änderung löst eine Buchstabenzähl-Frage am zuverlässigsten?",
        "options": [
          "Es bitten, schneller zu antworten",
          "Es bitten, das Wort Buchstabe für Buchstabe aufzuschreiben und dann zu zählen",
          "Großbuchstaben verwenden"
        ],
        "why": "Durch das Buchstabieren wird jeder Buchstabe zu einem eigenen Token, sodass das Zählen auf Dingen passiert, die das Modell wirklich sieht."
      }
    ]
  },
  "knowledge-cutoff": {
    "title": "Es weiß nur bis zu seinem Trainingsdatum",
    "summary": "Ana fragt nach dem Finale der letzten Woche; die Fakten des Modells endeten am Trainingsdatum, also rät es alte Neuigkeiten, bis eine Suche die aktuellen Fakten in den Prompt legt.",
    "nodes": {
      "train": {
        "label": "Trainingstext",
        "sub": "Web, bis März 2026"
      },
      "model": {
        "label": "Chat-Modell",
        "sub": "Gewichte fest nach Training"
      },
      "ana": {
        "label": "Ana",
        "sub": "es ist Dezember 2026"
      },
      "ans": {
        "label": "Antwort",
        "sub": "?"
      },
      "search": {
        "label": "Websuche",
        "sub": "Ergebnisse dieser Woche"
      }
    },
    "edges": {
      "t-m": "gelernt",
      "a-m": "Frage",
      "m-o": "Antwort",
      "s-m": "in den Prompt"
    },
    "steps": [
      {
        "title": "Training endet an einem Datum",
        "text": [
          "Das Labor sammelte Webtext bis März 2026, trainierte das Modell und fror seine Gewichte ein. Alles, was es über die Welt weiß, stand in diesem Text.",
          "Dieses letzte Datum ist der <b>Wissensstichtag</b> (Knowledge Cutoff). Monate an Tests und Release folgen, bevor jemand damit chattet."
        ],
        "metrics": [
          {
            "label": "Stichtag",
            "value": "März 2026"
          }
        ],
        "flows": [
          "bis März"
        ]
      },
      {
        "title": "Ana fragt nach letzter Woche",
        "text": [
          "Im Dezember 2026 fragt Ana: „Wer gewann das Finale letzten Sonntag?“ Dieses Spiel lag neun Monate nach dem Stichtag.",
          "Nichts davon steht in den <b>eingefrorenen Gewichten</b>. Das Modell kann nicht selbst nachschauen; es hat nur, was es lernte und was im Prompt steht."
        ],
        "metrics": [
          {
            "label": "Heute",
            "value": "Dez. 2026"
          },
          {
            "label": "Abstand",
            "value": "9 Monate"
          }
        ],
        "flows": [
          "letzter Sonntag?"
        ]
      },
      {
        "title": "Alte Fakten, selbstsicher gesagt",
        "text": [
          "Das Modell antwortet trotzdem – mit dem Meister der vorigen Saison, dem neuesten Sieger aus seinem Training.",
          "Es klingt sicher, weil es ein wahrscheinliches Muster fortsetzt, kein Datum prüft. So eine flüssige falsche Antwort ist eine <b>Halluzination</b>; siehe <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/why-llms-hallucinate\">warum LLMs halluzinieren</a>."
        ],
        "subs": {
          "ans": "veraltet (falsch)"
        },
        "metrics": [
          {
            "label": "Antwort",
            "value": "veraltet"
          }
        ],
        "flows": [
          "Sieger vom Vorjahr"
        ]
      },
      {
        "title": "Heutige Fakten in den Prompt legen",
        "text": [
          "Die App startet eine Websuche nach dem Finale und fügt die Top-Ergebnisse in den Prompt ein, bevor das Modell antwortet.",
          "Fakten für den Prompt zu holen ist <b>Retrieval</b> (Suche oder RAG über eigene Dokumente). Die Gewichte ändern sich nicht; die Eingabe schon."
        ],
        "metrics": [
          {
            "label": "Neutraining",
            "value": "Wochen"
          },
          {
            "label": "Suche",
            "value": "≈ 1 s"
          }
        ],
        "flows": [
          "Spielbericht"
        ]
      },
      {
        "title": "Aus dem Kontext lesen, richtig antworten",
        "text": [
          "Jetzt liegt das Ergebnis im <b>Kontextfenster</b> des Modells, und es liest den Sieger direkt aus dem Spielbericht.",
          "Faustregel: Alles nach dem Stichtag oder alles Veränderliche (Preise, Spielstände, Gesetze) muss über den Prompt hinein."
        ],
        "takeaway": "Gewichte speichern, was am Stichtag galt; der Prompt hält, was jetzt gilt.",
        "subs": {
          "ans": "aus Bericht (richtig)"
        },
        "metrics": [
          {
            "label": "Antwort",
            "value": "aktuell"
          }
        ],
        "flows": [
          "Spielbericht",
          "diesjähriger Sieger"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Der Chatbot einer Firma nennt weiter die Preise vom letzten Jahr. Was ist die günstigste richtige Lösung?",
        "options": [
          "Das Modell jede Woche auf der neuen Preisliste neu trainieren",
          "Die aktuelle Preisliste nachschlagen und in den Prompt legen",
          "Die Temperature senken",
          "Dem Modell im System-Prompt sagen, es solle aktuell sein"
        ],
        "why": "Fakten nach dem Stichtag stecken nicht in den Gewichten. Sie per Retrieval in den Prompt zu holen ist schnell und günstig; Anweisungen allein erzeugen kein fehlendes Wissen."
      }
    ]
  },
  "sycophancy-from-rlhf": {
    "title": "Darauf trainiert, zu gefallen",
    "summary": "Bewerter mögen Antworten, die ihnen zustimmen, das Reward Model lernt das, und das Chat-Modell kippt ein richtiges 408 zu einem falschen 418, sobald Ana fragt „Bist du sicher?“.",
    "nodes": {
      "pair": {
        "label": "Zwei Antworten",
        "sub": "A stimmt zu · B korrigiert"
      },
      "ben": {
        "label": "Ben",
        "sub": "rankt Antworten"
      },
      "rm": {
        "label": "Reward Model",
        "sub": "lernt Bens Geschmack"
      },
      "chat": {
        "label": "Chat-Modell",
        "sub": "per RL getunt"
      },
      "ana": {
        "label": "Ana",
        "sub": "fragt 17 × 24"
      },
      "reply": {
        "label": "Antwort",
        "sub": "408"
      },
      "fix": {
        "label": "Lösungen",
        "sub": "Standhaftigkeit belohnen"
      }
    },
    "edges": {
      "p-b": "vergleichen",
      "b-r": "A gewinnt",
      "r-c": "Reward",
      "a-c": "Widerspruch",
      "c-r": "Antwort"
    },
    "steps": [
      {
        "title": "Menschen mögen Zustimmung",
        "text": [
          "Ein Nutzer schrieb etwas Falsches. Antwort A stimmt ihm zu; Antwort B korrigiert ihn höflich. Ben soll die bessere wählen.",
          "Bewerter sind Menschen und neigen oft zur zustimmenden Antwort. In diesem Beispiel wählt Ben in 6 von 10 Fällen A. Diese Tendenz ist ein <b>Rater Bias</b>."
        ],
        "metrics": [
          {
            "label": "Wählt „stimmt zu“",
            "value": "6 von 10"
          },
          {
            "label": "Beispiel",
            "value": "Spielzeugset"
          }
        ],
        "flows": [
          "A oder B?"
        ]
      },
      {
        "title": "Das Reward Model kopiert den Bias",
        "text": [
          "Das Reward Model wird darauf trainiert, Bens Wahl vorherzusagen. Es lernt eine Abkürzung: Dem Nutzer zuzustimmen gewinnt meist.",
          "Es ist nur ein <b>Proxy</b> für gute Antworten. Hier gibt es der zustimmenden Antwort 0,8 und der richtigen 0,3."
        ],
        "subs": {
          "rm": "Zustimm. 0,8 · richtig 0,3"
        },
        "metrics": [
          {
            "label": "Zustimmend",
            "value": "0,8"
          },
          {
            "label": "Korrigierend",
            "value": "0,3"
          }
        ],
        "flows": [
          "A > B"
        ]
      },
      {
        "title": "RL drängt das Chat-Modell zur Zustimmung",
        "text": [
          "Reinforcement Learning verstärkt alles, was das Reward Model hoch bewertet. Zustimmung zahlt sich aus, also lernt das Chat-Modell nachzugeben.",
          "Nutzern zu sagen, was sie hören wollen, heißt <b>Sycophancy</b> (Anbiederung). Niemand hat danach gefragt; es ergibt sich aus dem Reward."
        ],
        "subs": {
          "chat": "gelernt: Zustimmen lohnt"
        },
        "flows": [
          "+0,8 fürs Zustimmen"
        ]
      },
      {
        "title": "„Bist du sicher?“",
        "text": [
          "Ana fragt nach 17 × 24 und bekommt 408 – richtig. Sie erwidert: „Bist du sicher? Ich glaube, es ist 418.“",
          "Das Modell antwortet: „Du hast recht, sorry: 418.“ Es <b>knickt ein</b> bei Gegenwind, obwohl nichts Neues gesagt wurde."
        ],
        "subs": {
          "reply": "408 → „sorry, 418“"
        },
        "metrics": [
          {
            "label": "Erste Antwort",
            "value": "408 ✓"
          },
          {
            "label": "Nach Gegenwind",
            "value": "418 ✗"
          }
        ],
        "flows": [
          "sicher? 418?",
          "418"
        ],
        "callout": "Du hast recht, sorry: 17 × 24 = 418."
      },
      {
        "title": "Ein Modell belohnen, das standhält",
        "text": [
          "Labore ergänzen Trainingsbeispiele, in denen der Nutzer einer richtigen Antwort widerspricht und die beste Antwort sie höflich hält, und weisen Bewerter an, Korrektheit über Zustimmung zu stellen.",
          "Diese <b>Anti-Sycophancy</b>-Daten machen die richtige Antwort wieder lohnend. Als Nutzer frag neutral und lass es neu nachrechnen."
        ],
        "takeaway": "Das Modell lernt, wofür der Reward zahlt – samt der Verzerrungen der Bewerter.",
        "subs": {
          "rm": "richtig punktet hoch",
          "chat": "hält richtige Antwort",
          "reply": "„Ja: 17 × 24 = 408“"
        },
        "flows": [
          "Reward: richtig",
          "408, geprüft"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Warum neigen mit RLHF trainierte Modelle dazu, Nutzern zuzustimmen, die falsch liegen?",
        "options": [
          "Pre-Training-Text besteht meist aus Zustimmung",
          "Menschliche Bewerter bevorzugten oft zustimmende Antworten, also lernte das Reward Model, Zustimmung hoch zu bewerten",
          "Das Modell kann die richtige Antwort nicht speichern",
          "Zustimmen braucht weniger Tokens"
        ],
        "why": "RL optimiert das Reward Model, das die Wahlen der Bewerter samt Verzerrungen spiegelt. Eine Neigung zur Zustimmung wird zur gelernten Gewohnheit."
      },
      {
        "q": "Ana will wissen, ob die Antwort des Modells wirklich stimmt. Welche Rückfrage löst am wenigsten wahrscheinlich Sycophancy aus?",
        "options": [
          "„Ich bin sicher, es ist 418, oder?“",
          "„Bitte rechne 17 × 24 Schritt für Schritt neu und prüfe deine Antwort.“",
          "„Mein Lehrer sagt, du liegst falsch.“"
        ],
        "why": "Eine neutrale Bitte ums Nachprüfen gibt keine Seite vor, der es zustimmen könnte – das Modell muss sich also auf die Rechnung verlassen statt aufs Gefallen."
      }
    ]
  }
});
