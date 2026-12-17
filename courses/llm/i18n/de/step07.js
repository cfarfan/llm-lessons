// Deutsch: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "sft-loss-on-answers": {
    "title": "Fine-Tuning benotet nur die Antwort",
    "summary": "Supervised Fine-Tuning nutzt denselben Next-Token-Loss wie Pre-Training, aber bei einem Chat mit Template werden die 12 Prompt-Tokens maskiert, sodass nur die 8 Antwort-Tokens benotet werden.",
    "nodes": {
      "ex": {
        "label": "Ein Chat-Beispiel",
        "sub": "20 Tokens"
      },
      "prompt": {
        "label": "Prompt-Tokens",
        "sub": "Template + Frage"
      },
      "ans": {
        "label": "Antwort-Tokens",
        "sub": "Antwort + End-Token"
      },
      "loss": {
        "label": "Loss",
        "sub": "Next-Token, −ln p"
      }
    },
    "edges": {
      "e-l": "alle 20",
      "e-p": "12",
      "e-a": "8",
      "p-l": "maskiert",
      "a-l": "benotet"
    },
    "steps": [
      {
        "title": "Gleicher Loss, neue Daten",
        "text": [
          "<b>Supervised Fine-Tuning</b> (SFT) trainiert das vortrainierte Modell auf Chat-Beispielen wie denen aus dem letzten Schritt. Das Ziel bleibt gleich: jedes nächste Token raten, Loss −ln p.",
          "Ein Beispiel: Anas Frage und ihre Antwort im Chat Template, 20 Tokens."
        ],
        "metrics": [
          {
            "label": "Tokens",
            "value": "20"
          },
          {
            "label": "Ziel",
            "value": "nächstes Token"
          }
        ],
        "flows": [
          "20 Tokens"
        ]
      },
      {
        "title": "Zwei Arten von Tokens",
        "text": [
          "Einfach gezählt (Zeilenumbrüche ignoriert) sind 12 Tokens der Prompt: Spezial-Tokens plus „What is the capital of France?“. 8 sind die <b>Assistenten-Tokens</b>: „The capital of France is Paris.“ plus das End-of-Turn-Token.",
          "Nur eins davon soll das Modell zu schreiben lernen."
        ],
        "metrics": [
          {
            "label": "Prompt",
            "value": "12"
          },
          {
            "label": "Antwort",
            "value": "8"
          }
        ],
        "flows": [
          "12 Prompt",
          "8 Antwort"
        ]
      },
      {
        "title": "Den Prompt maskieren",
        "text": [
          "Die Prompt-Positionen bekommen eine <b>Loss-Maske</b>: Ihr Label wird auf −100 gesetzt, was PyTorchs Loss überspringt. Das Modell liest sie weiter als Kontext, wird aber nie darauf benotet."
        ],
        "subs": {
          "prompt": "gelesen, nicht benotet"
        },
        "flows": [
          "ignoriert"
        ],
        "callout": "Labels: −100 × 12"
      },
      {
        "title": "Die Antwort benoten, samt Stopp",
        "text": [
          "Der Loss wird nur über die 8 Antwort-Tokens gemittelt: 8 von 20 Positionen zählen. Die letzte davon ist das End-of-Turn-Token, sodass das Modell auch <b>zu stoppen lernt</b>."
        ],
        "subs": {
          "loss": "Schnitt über 8 Tokens"
        },
        "metrics": [
          {
            "label": "Benotet",
            "value": "8 von 20"
          },
          {
            "label": "Anteil",
            "value": "40 %"
          }
        ],
        "flows": [
          "8 benotet"
        ]
      },
      {
        "title": "Warum nicht auch die Frage benoten?",
        "text": [
          "Den Prompt zu benoten würde Training darauf verschwenden, <b>den Nutzer nachzuahmen</b>: raten, was Menschen fragen, statt wie man antwortet. Mit der Maske fließt jeder Gradient ins Verhalten des Assistenten.",
          "Derselbe Next-Token-Loss wie im Pre-Training; nur die benoteten Positionen änderten sich."
        ],
        "takeaway": "SFT = Next-Token-Loss auf Chats, mit maskiertem Prompt, damit nur die Antwort gelernt wird.",
        "flows": [
          "Antwort"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Trainings-Chat hat 300 Prompt-Tokens und 50 Antwort-Tokens. Wie viele Positionen tragen mit maskiertem Prompt zum Loss bei?",
        "options": [
          "350",
          "300",
          "50",
          "1"
        ],
        "why": "Nur die Tokens des Assistenten werden benotet. Die 300 Prompt-Tokens werden weiter als Kontext gelesen, aber ihre Labels werden ignoriert."
      },
      {
        "q": "Deine Daten-Pipeline maskiert versehentlich das End-of-Turn-Token zusammen mit dem Prompt. Was siehst du wahrscheinlich?",
        "options": [
          "Antworten, die nicht aufhören und weiterlaufen",
          "Kürzere Antworten",
          "Gar keine Änderung"
        ],
        "why": "Das Modell lernt nur, das End-Token auszugeben, wenn diese Position benotet wird. Maskiert lernt es nie, wann es stoppen soll."
      }
    ]
  },
  "catastrophic-forgetting": {
    "title": "Ein wenig lernen, viel vergessen",
    "summary": "Das Labor fine-tunt sein Chat-Modell hart auf Rechtsverträge: Jura-Werte springen hoch, Coding bricht ein. Kleinere Lernrate, beigemischte allgemeine Daten und LoRA-Adapter halten beides.",
    "nodes": {
      "base": {
        "label": "Chat-Modell",
        "sub": "Jura 55 % · Code 60 %"
      },
      "legal": {
        "label": "Jura-Daten",
        "sub": "50.000 Verträge"
      },
      "ft": {
        "label": "Fine-Tuning",
        "sub": "hohe LR · 3 Epochen"
      },
      "out": {
        "label": "Jura-Modell",
        "sub": "noch nicht trainiert"
      },
      "mix": {
        "label": "Allg. Daten",
        "sub": "20 % jedes Batches"
      },
      "lora": {
        "label": "LoRA-Adapter",
        "sub": "klein, trainierbar"
      }
    },
    "edges": {
      "b-f": "Gewichte",
      "l-f": "Verträge",
      "m-f": "Code, Chat",
      "a-o": "angehängt"
    },
    "steps": [
      {
        "title": "Eine Kanzlei will einen Rechtsexperten",
        "text": [
          "Das Labor fine-tunt sein Chat-Modell auf 50.000 Verträge für eine Kanzlei. Vor dem Training erzielt es 55 % in einem Jura-Test und 60 % in einem Coding-Test (Beispielwerte).",
          "Das ist <b>Domain-Fine-Tuning</b>: weiteres Training auf einer engen Textart."
        ],
        "metrics": [
          {
            "label": "Jura",
            "value": "55 %"
          },
          {
            "label": "Code",
            "value": "60 %"
          }
        ],
        "flows": [
          "7B Gewichte",
          "Verträge"
        ]
      },
      {
        "title": "Jura hoch, Code weg",
        "text": [
          "Hart trainiert (hohe Lernrate, 3 Durchgänge nur über Rechtstexte) springt der Jura-Wert auf 80 %. Der Coding-Wert stürzt auf 25 %.",
          "Alte Fähigkeiten beim Lernen einer engen neuen zu verlieren heißt <b>Catastrophic Forgetting</b>."
        ],
        "subs": {
          "out": "Jura 80 % · Code 25 %"
        },
        "metrics": [
          {
            "label": "Jura",
            "value": "55 % → 80 %"
          },
          {
            "label": "Code",
            "value": "60 % → 25 %"
          }
        ],
        "flows": [
          "neue Gewichte"
        ]
      },
      {
        "title": "Jede Fähigkeit lebt in denselben Gewichten",
        "text": [
          "Es gibt keinen getrennten „Coding-Teil“. Alle Fähigkeiten verteilen sich auf dieselben 7 Milliarden <b>geteilten Gewichte</b>. Gradienten aus Verträgen ziehen sie nur Richtung Verträge, und nichts zieht zurück Richtung Code."
        ],
        "flows": [
          "nur Jura",
          "Code überschrieben"
        ]
      },
      {
        "title": "Lösung 1 und 2: sanftere Schritte, gemischte Daten",
        "text": [
          "Trainiere erneut mit 10× kleinerer Lernrate und einem Durchgang, und fülle 20 % jedes Batches mit allgemeinen Daten, samt Code. Alte Datenarten wieder beizumischen heißt <b>Replay</b>.",
          "Jetzt erreicht Jura 77 % und Code hält sich bei 52 %."
        ],
        "subs": {
          "ft": "niedr. LR · 1 Epoche",
          "out": "Jura 77 % · Code 52 %"
        },
        "metrics": [
          {
            "label": "Jura",
            "value": "77 %"
          },
          {
            "label": "Code",
            "value": "52 %"
          }
        ],
        "flows": [
          "80 % Jura",
          "20 % allg.",
          "ausgewogen"
        ]
      },
      {
        "title": "Lösung 3: Basis einfrieren, Adapter trainieren",
        "text": [
          "<b>LoRA</b> friert alle Originalgewichte ein und trainiert zwei schmale Matrizen neben jeder großen. Bei Rang 16 bekommt eine 4.096 × 4.096-Matrix (16,8 Mio. Gewichte) 2 × 4.096 × 16 = 131.072 neue: 0,8 %.",
          "Code bleibt bei 59 %; der FDE-Kurs zeigt <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/lora-qlora-one-gpu\">LoRA auf einer GPU</a>."
        ],
        "takeaway": "Sanft trainieren, allgemeine Daten beimischen oder nur einen Adapter trainieren: neues Können, altes erhalten.",
        "subs": {
          "base": "eingefroren",
          "out": "Jura 76 % · Code 59 %"
        },
        "metrics": [
          {
            "label": "Trainierbar",
            "value": "0,8 %"
          },
          {
            "label": "Jura",
            "value": "76 %"
          },
          {
            "label": "Code",
            "value": "59 %"
          }
        ],
        "flows": [
          "+0,8 % Gewichte"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Nach dem Fine-Tuning eines Support-Bots auf 20.000 deiner Tickets kann er kein einfaches SQL mehr schreiben, das vorher klappte. Was ist passiert?",
        "options": [
          "Halluzination",
          "Catastrophic Forgetting",
          "Das Kontextfenster lief über",
          "Die Tokenisierung änderte sich"
        ],
        "why": "Enges Training zog geteilte Gewichte weg von Fähigkeiten, die in den Tickets nie vorkamen. Allgemeine Daten beizumischen oder LoRA zu nutzen verhindert das."
      },
      {
        "q": "Welche Änderung schützt allgemeine Fähigkeiten am besten, während eine Jura-Spezialisierung dazukommt?",
        "options": [
          "Die Lernrate erhöhen, damit das Training schneller endet",
          "Mehr Epochen auf den Jura-Daten trainieren",
          "Einen LoRA-Adapter trainieren und jedem Batch etwas allgemeine Daten beimischen"
        ],
        "why": "LoRA lässt die Basisgewichte unberührt, und beigemischte allgemeine Daten ziehen das Modell immer wieder zurück zu seinen alten Fähigkeiten."
      }
    ]
  }
});
