// Deutsch: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "chat-template-special-tokens": {
    "title": "Wie ein Chat zu einem Text wird",
    "summary": "Anas Chat wird in spezielle Tokens verpackt, die markieren, wer spricht; das Modell sieht eine einzige Token-Folge und lernt, am End-of-Turn-Token zu stoppen.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "stellt eine Frage"
      },
      "app": {
        "label": "Chat-App",
        "sub": "Liste von Nachrichten"
      },
      "tmpl": {
        "label": "Chat Template",
        "sub": "fügt Spezial-Tokens ein"
      },
      "seq": {
        "label": "Eine Sequenz",
        "sub": "alle Züge in Folge"
      },
      "model": {
        "label": "Chat-Modell",
        "sub": "setzt den Text fort"
      }
    },
    "edges": {
      "a-p": "tippt",
      "p-t": "Nachrichten",
      "t-s": "Tokens",
      "s-m": "liest",
      "m-p": "Antwort"
    },
    "steps": [
      {
        "title": "Ein Chat ist eine Liste von Nachrichten",
        "text": [
          "Ana tippt „What is the capital of France?“. Die App speichert es als Nachricht mit einer <b>Rolle</b>: system (Vorgabe), user (Ana) oder assistant (das Modell).",
          "Aber ein Modell weiß nicht, was eine „Nachricht“ ist. Es liest nur Tokens."
        ],
        "metrics": [
          {
            "label": "Rollen",
            "value": "3"
          },
          {
            "label": "Nachrichten",
            "value": "1"
          }
        ],
        "flows": [
          "Frage"
        ],
        "callout": "{ role: \"user\", content: \"What is the capital of France?\" }"
      },
      {
        "title": "Das Template macht sie flach",
        "text": [
          "Ein <b>Chat Template</b> macht aus der Liste einen einzigen Text. Jede Nachricht wird in Marker gepackt, die sagen, wer spricht und wo der Beitrag endet.",
          "Dieses Format (ChatML) umschließt jeden Beitrag mit &lt;|im_start|&gt; … &lt;|im_end|&gt;."
        ],
        "flows": [
          "Nachrichten",
          "ein Text"
        ],
        "callout": "<|im_start|>user What is the capital of France?<|im_end|>"
      },
      {
        "title": "Marker sind spezielle Tokens",
        "text": [
          "Jeder Marker ist ein <b>Spezial-Token</b>: eine reservierte ID im Vokabular, die nie im Webtext vorkommt und daher nicht mit normalen Wörtern verwechselt wird.",
          "Zwei pro Beitrag: eins zum Öffnen, eins zum Schließen."
        ],
        "metrics": [
          {
            "label": "Spezial-Tokens / Zug",
            "value": "2"
          }
        ],
        "flows": [
          "<|im_start|>",
          "<|im_end|>"
        ]
      },
      {
        "title": "Den Zug des Assistenten öffnen und laufen lassen",
        "text": [
          "Die App beendet den Text mit einem geöffneten Assistenten-Zug: &lt;|im_start|&gt;assistant. Das ist der <b>Generation Prompt</b>.",
          "Das Modell tut, was es immer tut: das nächste Token vorhersagen. Hier ist die wahrscheinlichste Fortsetzung eine Antwort."
        ],
        "subs": {
          "seq": "endet: …assistant"
        },
        "metrics": [
          {
            "label": "Sequenzen fürs Modell",
            "value": "1"
          }
        ],
        "flows": [
          "… assistant"
        ]
      },
      {
        "title": "Es stoppt am End-of-Turn-Token",
        "text": [
          "Das Modell schreibt „The capital of France is Paris.“ und erzeugt dann &lt;|im_end|&gt;. Die App achtet auf dieses <b>End-of-Turn-Token</b>, stoppt die Generierung und zeigt die Antwort.",
          "Dort zu stoppen ist gelernt – aus Tausenden Beispiel-Chats, die genau so enden."
        ],
        "flows": [
          "… Paris.",
          "<|im_end|>"
        ],
        "callout": "The capital of France is Paris.<|im_end|>"
      },
      {
        "title": "Falsches Template, seltsames Verhalten",
        "text": [
          "Gibst du dem Modell ein anderes Format als im Training, erzeugt es vielleicht nie sein End-Token, schreibt weiter und erfindet sogar Anas nächste Frage. Das ist ein <b>Template Mismatch</b>.",
          "Bibliotheken lesen das richtige Template aus den Modelldateien – nutze es."
        ],
        "takeaway": "Rollen werden zu Spezial-Tokens; das Modell sieht einen Text und stoppt an seinem End-of-Turn-Token.",
        "subs": {
          "tmpl": "falsches Format"
        },
        "flows": [
          "User: and Spain?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Nach einem Fine-Tuning antwortet dein Modell und schreibt dann weiter: „User: thanks! Assistant: you're welcome…“. Was ist die wahrscheinlichste Ursache?",
        "options": [
          "Das Modell ist zu klein",
          "Die Inferenz nutzt ein anderes Chat Template, sodass das End-of-Turn-Token nie erzeugt oder nicht abgepasst wird",
          "Die Temperature ist zu niedrig"
        ],
        "why": "Das Modell hat gelernt, seinen Zug mit genau einem Token in einem Format zu schließen. Ein anderes Format oder eine Stopp-Regel auf das falsche Token lässt es weiterlaufen."
      },
      {
        "q": "Warum braucht ein Chat-Modell überhaupt Spezial-Tokens?",
        "options": [
          "Weil das Modell nur eine einzige Token-Folge liest, sodass Rollen und Zug-Enden hineingeschrieben werden müssen",
          "Um den Text kürzer zu machen",
          "Weil Webtext keine Satzzeichen hat"
        ],
        "why": "Es gibt keinen getrennten „Nachrichten“-Eingang. Wer spricht und wo ein Beitrag endet, muss in der Sequenz markiert werden – mit IDs, die normaler Text nie nutzt."
      }
    ]
  },
  "instruction-and-synthetic-data": {
    "title": "Woher Gespräche kommen",
    "summary": "Ben schreibt 1.000 Beispiel-Chats von Hand; ein Generator-Modell macht daraus 100.000 weitere, und Filter werfen die Hälfte weg, bevor überhaupt trainiert wird.",
    "nodes": {
      "ben": {
        "label": "Ben",
        "sub": "schreibt von Hand"
      },
      "seed": {
        "label": "Seed-Set",
        "sub": "1.000 echte Chats"
      },
      "gen": {
        "label": "Generator-Modell",
        "sub": "schreibt neue Chats"
      },
      "raw": {
        "label": "Synthetische Chats",
        "sub": "100.000 roh"
      },
      "filt": {
        "label": "Filter",
        "sub": "Dedup · Judge · Check"
      },
      "final": {
        "label": "Trainingsdaten",
        "sub": "51.000 Chats"
      }
    },
    "edges": {
      "b-s": "schreibt",
      "s-g": "Beispiele",
      "r-f": "100.000",
      "f-t": "50.000 behalten",
      "s-t": "1.000"
    },
    "steps": [
      {
        "title": "Menschen schreiben die ersten Beispiele",
        "text": [
          "Um einem Modell das Antworten beizubringen, braucht das Labor <b>Instruction-Daten</b>: Prompts gepaart mit idealen Antworten. Ben, ein Labeler, schreibt sie von Hand.",
          "Beispielzahlen: Bei etwa 20 Minuten pro Stück kosten 1.000 gute Beispiele Ben rund 333 Stunden."
        ],
        "metrics": [
          {
            "label": "Pro Beispiel",
            "value": "~20 min"
          },
          {
            "label": "1.000 Beispiele",
            "value": "≈ 333 h"
          }
        ],
        "flows": [
          "Prompt + Antwort"
        ]
      },
      {
        "title": "Ein Modell lernt das Muster vom Seed",
        "text": [
          "Diese 1.000 Chats werden zum Seed. Ein starkes Generator-Modell bekommt einige davon gezeigt und soll neue zu anderen Themen im selben Stil schreiben.",
          "Text, den ein Modell zum Trainieren eines anderen schreibt, sind <b>synthetische Daten</b>."
        ],
        "flows": [
          "5 Beispiele"
        ]
      },
      {
        "title": "100.000 Chats in Stunden",
        "text": [
          "Der Generator schreibt 100.000 Chats – 100× der Seed – in Stunden statt Monaten. Er kann Prompts auch gezielt schwerer machen, mit extra Schritten und Regeln: <b>Instruction Evolution</b> (Auto-Evol macht das automatisch)."
        ],
        "metrics": [
          {
            "label": "Rohe Chats",
            "value": "100.000"
          },
          {
            "label": "vs. Seed",
            "value": "100×"
          }
        ],
        "flows": [
          "neue Chats"
        ]
      },
      {
        "title": "Hart filtern: die Hälfte fliegt raus",
        "text": [
          "Rohe Ausgaben wiederholen sich und enthalten Fehler. Fast-Duplikate fliegen raus (Semhash), prüfbare Antworten werden geprüft (Code ausführen, Mathe testen), und ein Richter-Modell bewertet den Rest: <b>LLM-as-a-Judge</b>.",
          "Hier werden 50.000 von 100.000 aussortiert."
        ],
        "subs": {
          "filt": "50.000 entfernt"
        },
        "metrics": [
          {
            "label": "Entfernt",
            "value": "50.000"
          },
          {
            "label": "Behalten",
            "value": "50.000"
          }
        ],
        "flows": [
          "100.000"
        ]
      },
      {
        "title": "Der finale Mix",
        "text": [
          "Der Trainingsdatensatz besteht aus 1.000 menschlichen plus 50.000 gefilterten synthetischen Chats: 51.000. Bens Beispiele setzen weiter die Messlatte und dienen zur Stichprobenkontrolle.",
          "Ein Modell kopiert die Fehler seines Generators, also <b>schlägt Qualität die Menge</b>."
        ],
        "takeaway": "Menschen liefern den Seed, Modelle vervielfachen ihn, Filter entscheiden, was gut genug zum Lernen ist.",
        "metrics": [
          {
            "label": "Menschlich",
            "value": "1.000"
          },
          {
            "label": "Synthetisch",
            "value": "50.000"
          },
          {
            "label": "Gesamt",
            "value": "51.000"
          }
        ],
        "flows": [
          "50.000",
          "1.000"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dein Generator hat 40.000 Mathe-Textaufgaben mit Antworten geschrieben und liegt in etwa 10 % der Fälle falsch. Welcher Filter hilft am meisten?",
        "options": [
          "Fast-Duplikate entfernen",
          "Jede Antwort mit einem Rechner oder Solver nachrechnen und abweichende aussortieren",
          "Alles behalten: Mehr Daten helfen immer"
        ],
        "why": "Lässt sich eine Antwort mechanisch prüfen, prüfe sie. Deduplizierung findet keine falschen Antworten, und Training auf 4.000 Fehlern bringt Fehler bei."
      },
      {
        "q": "Wenn ein Modell 100.000 Chats in Stunden schreibt, warum bezahlt das Labor dann noch Menschen wie Ben?",
        "options": [
          "Modelle können nicht im Chat-Format schreiben",
          "Menschliche Beispiele geben den Stil vor, setzen die Messlatte und decken blinde Flecken des Generators auf",
          "Gesetze verlangen menschlich geschriebene Trainingsdaten"
        ],
        "why": "Synthetische Daten erben Fehler und Gewohnheiten des Generators. Menschlich geschriebene und geprüfte Beispiele verankern, wie eine gute Antwort aussieht."
      }
    ]
  }
});
