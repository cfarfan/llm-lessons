// Deutsch: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "thinking-tokens-as-scratchpad": {
    "title": "Denk-Tokens sind Arbeitsspeicher",
    "summary": "Ana fragt nach 17 × 24: sofort herausgeplatzt liegt das Modell falsch, Schritt für Schritt aufgeschrieben kommt es auf 408.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "stellt eine Rechenfrage"
      },
      "model": {
        "label": "Chat-Modell",
        "sub": "32 Schichten pro Token"
      },
      "direct": {
        "label": "Direkte Antwort",
        "sub": "keine Schritte notiert"
      },
      "pad": {
        "label": "Schmierzettel",
        "sub": "17 × 20 = 340"
      },
      "final": {
        "label": "Endantwort",
        "sub": "340 + 68 = 408"
      }
    },
    "edges": {
      "a-m": "17 × 24?",
      "m-d": "sofort",
      "m-p": "schreiben",
      "p-m": "nachlesen",
      "m-f": "Antwort"
    },
    "steps": [
      {
        "title": "Gleiche Arbeit für jedes Token",
        "text": [
          "Ana fragt das Chat-Modell: „Was ist 17 × 24?“ Das Modell erzeugt ein Token nach dem anderen.",
          "Jedes Token bekommt genau einen <b>Forward Pass</b>: dieselben 32 Schichten, gleich viel Rechnen – egal ob das Token \"the\" ist oder der schwere Teil einer Rechnung."
        ],
        "metrics": [
          {
            "label": "Schichten / Token",
            "value": "32"
          },
          {
            "label": "Frage",
            "value": "17 × 24"
          }
        ],
        "flows": [
          "17 × 24?"
        ]
      },
      {
        "title": "Sofort antworten geht schief",
        "text": [
          "Soll es sofort antworten, muss das Modell die ganze Multiplikation in den Durchläufen der ersten ein, zwei Antwort-Tokens schaffen.",
          "Dieses <b>feste Budget</b> reicht hier nicht: Es schreibt 418 – sieht plausibel aus und ist falsch."
        ],
        "subs": {
          "direct": "418 (falsch)"
        },
        "metrics": [
          {
            "label": "Antwort",
            "value": "418"
          },
          {
            "label": "Richtig",
            "value": "408"
          }
        ],
        "flows": [
          "418"
        ]
      },
      {
        "title": "Stattdessen die Schritte aufschreiben",
        "text": [
          "Jetzt schreibt das Modell erst den Rechenweg: „17 × 20 = 340“. Dieses aufgeschriebene Überlegen ist eine <b>Chain of Thought</b> (Gedankenkette).",
          "Jeder Schritt ist klein genug, um in wenigen Durchläufen zu klappen, und jedes geschriebene Token kauft einen weiteren Forward Pass."
        ],
        "metrics": [
          {
            "label": "Schritt 1",
            "value": "340"
          }
        ],
        "flows": [
          "17 × 20 = 340"
        ]
      },
      {
        "title": "Geschriebene Tokens werden wieder gelesen",
        "text": [
          "Jedes neue Token achtet auf alle früheren, also bleibt „340“ verfügbar, während das Modell „17 × 4 = 68“ ausrechnet.",
          "Der geschriebene Text dient als <b>Arbeitsspeicher</b>: Zwischenergebnisse bleiben auf dem Blatt, statt in einen Lauf gequetscht zu werden."
        ],
        "takeaway": "Was das Modell schreibt, kann es beim nächsten Token wieder lesen.",
        "subs": {
          "pad": "340 und 68"
        },
        "metrics": [
          {
            "label": "Schritt 1",
            "value": "340"
          },
          {
            "label": "Schritt 2",
            "value": "68"
          }
        ],
        "flows": [
          "340",
          "17 × 4 = 68"
        ]
      },
      {
        "title": "Mehr Tokens, mehr Rechenleistung, richtige Antwort",
        "text": [
          "Die beiden gespeicherten Ergebnisse addiert – 340 + 68 – ergeben 408. Richtig.",
          "Diese extra <b>Denk-Tokens</b> kosten Zeit, lassen das Modell aber mehr Rechenleistung für eine schwere Frage aufwenden und Zwischenergebnisse festhalten."
        ],
        "takeaway": "Denk-Tokens tauschen Zeit gegen Rechenleistung und Speicher.",
        "metrics": [
          {
            "label": "Direkt",
            "value": "418 ✗"
          },
          {
            "label": "Aufgeschrieben",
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
        "q": "Ein Modell beantwortet „Was ist 38 × 46?“ falsch, wenn es nur die Zahl nennen darf, und richtig, wenn es seinen Rechenweg zeigen darf. Warum?",
        "options": [
          "Der Rechenweg macht den Forward Pass jedes Tokens größer",
          "Jeder geschriebene Schritt fügt Forward Passes hinzu und hält Zwischenergebnisse im Text, den es wieder liest",
          "Der Rechenweg schaltet einen eingebauten Taschenrechner ein",
          "Die reine Zahl-Antwort nutzt ein kleineres Modell"
        ],
        "why": "Die Rechenleistung pro Token ist fest. Mehr Tokens bedeuten mehr Durchläufe, und die geschriebenen Schritte bleiben als Arbeitsspeicher im Kontext."
      }
    ]
  },
  "test-time-compute": {
    "title": "Mehr Aufwand beim Antworten",
    "summary": "Dasselbe Modell bekommt mehr Denk-Tokens oder mehr Versuche: eine schwere Aufgabe steigt von 20 % auf 78 % richtig, eine leichte bleibt gleich, und die Rechnung wächst.",
    "nodes": {
      "easy": {
        "label": "Leichte Frage",
        "sub": "Hauptstadt Frankreichs?",
        "tag": "Ana fragt"
      },
      "hard": {
        "label": "Schwere Frage",
        "sub": "Olympiade-Geometrie",
        "tag": "Ana fragt"
      },
      "model": {
        "label": "Selbes Modell",
        "sub": "denkt 0 Tokens"
      },
      "vote": {
        "label": "Mehrheitswahl",
        "sub": "häufigste Antwort"
      },
      "eacc": {
        "label": "Leicht: richtig",
        "sub": "in 95 % der Fälle"
      },
      "hacc": {
        "label": "Schwer: richtig",
        "sub": "in 20 % der Fälle"
      },
      "rule": {
        "label": "Gezielt einsetzen",
        "sub": "leicht: sofort · schwer: denken"
      }
    },
    "edges": {
      "m-e": "Antwort",
      "m-h": "Antwort"
    },
    "steps": [
      {
        "title": "Zwei Fragen, kein Nachdenken",
        "text": [
          "Ana stellt einem Modell zwei Fragen und lässt es sofort antworten. Bei der leichten liegt es in 95 % der Fälle richtig; bei einer schweren Geometrieaufgabe in 20 %.",
          "Wie viele Tokens es vorab denken darf, ist sein <b>Denkbudget</b>. Hier ist es null. (Alle Kurvenwerte in dieser Lektion sind Beispielwerte.)"
        ],
        "metrics": [
          {
            "label": "Denk-Tokens",
            "value": "0"
          },
          {
            "label": "Schwer richtig",
            "value": "20 %"
          }
        ],
        "flows": [
          "leicht",
          "schwer",
          "Paris",
          "geraten"
        ]
      },
      {
        "title": "Erst 1.000 Tokens denken",
        "text": [
          "Jetzt darf jede Antwort auf 1.000 Denk-Tokens folgen. Die schwere Frage springt auf 45 %; die leichte bewegt sich kaum, von 95 % auf 96 %.",
          "Rechenleistung beim Antworten statt beim Trainieren heißt <b>Test-Time Compute</b>."
        ],
        "subs": {
          "model": "denkt 1.000 Tokens",
          "eacc": "in 96 % der Fälle",
          "hacc": "in 45 % der Fälle"
        },
        "metrics": [
          {
            "label": "Denk-Tokens",
            "value": "1.000"
          },
          {
            "label": "Schwer richtig",
            "value": "45 %"
          },
          {
            "label": "Wartezeit",
            "value": "≈ 4 s"
          }
        ],
        "flows": [
          "schwer",
          "1.000 Tokens"
        ]
      },
      {
        "title": "Zehnmal mehr, kleinerer Gewinn",
        "text": [
          "Bei 10.000 Tokens erreicht die schwere Frage 70 %. Zehnmal so viele Tokens brachten 25 weitere Punkte – genauso viel wie die ersten 1.000.",
          "Diese abflachende Kurve ist <b>abnehmender Grenzertrag</b>. Bei bestenfalls 240 Tokens/s wartet Ana nun mindestens 42 Sekunden."
        ],
        "subs": {
          "model": "denkt 10.000 Tokens",
          "hacc": "in 70 % der Fälle"
        },
        "metrics": [
          {
            "label": "Denk-Tokens",
            "value": "10.000"
          },
          {
            "label": "Schwer richtig",
            "value": "70 %"
          },
          {
            "label": "Wartezeit",
            "value": "≈ 42 s"
          }
        ],
        "flows": [
          "schwer",
          "10.000 Tokens"
        ]
      },
      {
        "title": "Oder 8-mal fragen und abstimmen",
        "text": [
          "Eine andere Art zu investieren: 8 Antworten samplen und die häufigste nehmen. Falsche Antworten streuen; richtige stimmen meist überein.",
          "Dieses <b>Majority Voting</b> hebt die schwere Frage auf 78 %, mit 8 Samples à 10.000 Tokens: 8-mal so viele Tokens."
        ],
        "subs": {
          "hacc": "in 78 % der Fälle"
        },
        "metrics": [
          {
            "label": "Samples",
            "value": "8"
          },
          {
            "label": "Schwer richtig",
            "value": "78 %"
          },
          {
            "label": "Tokens",
            "value": "8 ×"
          }
        ],
        "flows": [
          "8 Antworten",
          "5 von 8 einig"
        ]
      },
      {
        "title": "Dort einsetzen, wo es sich lohnt",
        "text": [
          "10.000 Tokens über die Hauptstadt Frankreichs nachzudenken ergibt weiter 96 %, zu viel höheren Kosten.",
          "Daher nutzen Reasoning-Modelle ein <b>adaptives Budget</b>: leichte Fragen sofort beantworten und nur bei schweren lange denken. Viele APIs lassen dich den Aufwand wählen."
        ],
        "takeaway": "Mehr Denken hilft schweren Aufgaben, kostet Zeit und Geld und bringt leichten nichts.",
        "subs": {
          "model": "Budget pro Frage",
          "eacc": "95 %, ohne Denken"
        },
        "metrics": [
          {
            "label": "Leicht, 0 Tokens",
            "value": "95 %"
          },
          {
            "label": "Leicht, 10.000",
            "value": "96 %"
          }
        ],
        "flows": [
          "leicht",
          "Paris, sofort"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Support-Bot beantwortet „Wann haben Sie geöffnet?“ mit maximalem Reasoning-Aufwand. Was ändert sich?",
        "options": [
          "Die Antworten werden viel genauer",
          "Kaum Genauigkeitsgewinn, aber langsamere und teurere Antworten",
          "Das Modell merkt sich die Zeiten besser fürs nächste Mal",
          "Nichts: Denk-Tokens sind kostenlos"
        ],
        "why": "Test-Time Compute lohnt sich bei schweren Aufgaben. Ein simples Nachschlagen stimmt schon, sodass extra Denken nur Latenz und Token-Kosten erhöht."
      },
      {
        "q": "Warum schlägt die häufigste aus 8 gesampelten Antworten bei einer schweren Matheaufgabe ein einzelnes Sample?",
        "options": [
          "Die 8 Samples werden zu einer besseren Zahl gemittelt",
          "Falsche Antworten weichen meist voneinander ab, während richtige meist übereinstimmen",
          "8-mal samplen trainiert das Modell nach"
        ],
        "why": "Fehler streuen über viele falsche Antworten; richtige Rechenwege konvergieren zum selben Ergebnis, sodass die Abstimmung es bevorzugt."
      }
    ]
  }
});
