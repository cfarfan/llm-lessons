// Deutsch: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "reward-model-rlhf": {
    "title": "RLHF: ein Reward Model lernt deinen Geschmack",
    "summary": "Ben vergleicht zwei Antworten, ein Reward Model lernt sie mit 0,8 und 0,3 zu bewerten, und Reinforcement Learning schiebt das Chat-Modell Richtung hohe Scores – an der Leine zu seinem alten Ich.",
    "nodes": {
      "pol": {
        "label": "Chat-Modell",
        "sub": "nach SFT"
      },
      "a": {
        "label": "Antwort A",
        "sub": "klare Analogie"
      },
      "b": {
        "label": "Antwort B",
        "sub": "dichter Jargon"
      },
      "ben": {
        "label": "Ben",
        "sub": "vergleicht"
      },
      "rm": {
        "label": "Reward Model",
        "sub": "ein Score pro Antwort"
      },
      "ref": {
        "label": "Eingefrorene Kopie",
        "sub": "das SFT-Modell"
      }
    },
    "edges": {
      "n-r": "A > B",
      "r-p": "Reward",
      "f-p": "KL-Leine"
    },
    "steps": [
      {
        "title": "Vergleichen ist leichter als schreiben",
        "text": [
          "Ana fragt: „Erklär einem 10-Jährigen ein schwarzes Loch.“ Das fine-getunte Modell schreibt zwei Antworten. Die perfekte Antwort zu schreiben ist schwer; zu sagen, welche von zwei besser ist, geht schnell.",
          "Diese Wahl ist eine <b>Präferenz</b>."
        ],
        "flows": [
          "Antwort A",
          "Antwort B"
        ],
        "callout": "A: „ein Abfluss, so stark, dass selbst Licht hineinfällt“ · B: „Fluchtgeschwindigkeit übersteigt c“"
      },
      {
        "title": "Ben wählt die bessere",
        "text": [
          "Ben liest beide und markiert A als besser als B. Ein Prompt mit gewählter und verworfener Antwort ist ein <b>Präferenzpaar</b>.",
          "Labore sammeln Hunderttausende bis Millionen davon (Llama 2 nutzte etwa 1,4 Millionen)."
        ],
        "subs": {
          "ben": "A > B"
        },
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Ein Reward Model lernt zu bewerten",
        "text": [
          "Ein <b>Reward Model</b> – ein Sprachmodell mit einer einzelnen Zahl als Ausgabe – wird auf den Paaren trainiert, sodass die gewählte Antwort höher punktet als die verworfene.",
          "Nach dem Training gibt es A 0,8 und B 0,3 (Beispielwerte) und kann Antworten bewerten, die Ben nie sah."
        ],
        "subs": {
          "rm": "A 0,8 · B 0,3"
        },
        "metrics": [
          {
            "label": "Score A",
            "value": "0,8"
          },
          {
            "label": "Score B",
            "value": "0,3"
          }
        ],
        "flows": [
          "Paare"
        ]
      },
      {
        "title": "Reinforcement Learning jagt den Score",
        "text": [
          "Jetzt beantwortet das Chat-Modell Tausende neue Prompts. Das Reward Model bewertet jede Antwort, und <b>PPO</b>, ein Verfahren des Reinforcement Learning, schubst das Modell Richtung hohe Scores.",
          "Kein Mensch in dieser Schleife: Millionen Bewertungen in Stunden."
        ],
        "metrics": [
          {
            "label": "Menschliche Urteile",
            "value": "0"
          }
        ],
        "flows": [
          "neue Antwort",
          "+0,8"
        ]
      },
      {
        "title": "An der Leine halten",
        "text": [
          "Jagt es nur den Score, findet das Modell Tricks, die das Reward Model überbewertet – etwa lange, schmeichelnde Antworten. Um das zu stoppen, zahlt jeder Schritt eine <b>KL-Strafe</b> fürs Abdriften von einer eingefrorenen Kopie des SFT-Modells."
        ],
        "takeaway": "RLHF: Menschen ranken, ein Reward Model lernt das Ranking, RL maximiert es an einer KL-Leine.",
        "flows": [
          "Reward",
          "nah bleiben"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Warum trainiert man ein Reward Model, statt Labeler während des RL jede Antwort bewerten zu lassen?",
        "options": [
          "Labeler können Antworten nicht vergleichen",
          "RL braucht Millionen Bewertungen – viel mehr, als Menschen rechtzeitig geben können",
          "Das Reward Model ist immer genauer als Menschen"
        ],
        "why": "Das Reward Model verdichtet Tausende menschliche Vergleiche zu einem Bewerter, der so oft laufen kann, wie RL es braucht."
      },
      {
        "q": "Ein Team streicht die KL-Strafe, um schneller zu trainieren. Die Rewards steigen, aber die Antworten werden lang und übertrieben schmeichelnd. Was ist das?",
        "options": [
          "Catastrophic Forgetting",
          "Reward Hacking: Schwächen des Reward Models ausnutzen",
          "Overfitting des Tokenizers"
        ],
        "why": "Das Reward Model ist eine unvollkommene Kopie menschlichen Geschmacks. Ohne Leine zum Ursprungsmodell driftet RL zu allem, was es täuscht."
      }
    ]
  },
  "dpo": {
    "title": "DPO: direkt aus Paaren lernen",
    "summary": "Mit demselben Paar, das Ben gerankt hat, überspringt DPO das Reward Model: Es hebt die Wahrscheinlichkeit der gewählten Antwort und senkt die der verworfenen – gemessen an einer eingefrorenen Kopie.",
    "nodes": {
      "pair": {
        "label": "Präferenzpaar",
        "sub": "A gewählt · B verworfen"
      },
      "pol": {
        "label": "Chat-Modell",
        "sub": "im Training"
      },
      "ref": {
        "label": "Referenz",
        "sub": "feste SFT-Kopie"
      },
      "a": {
        "label": "Gewählt A",
        "sub": "log p ?"
      },
      "b": {
        "label": "Verworfen B",
        "sub": "log p ?"
      },
      "rm": {
        "label": "Reward Model",
        "sub": "nicht nötig"
      }
    },
    "edges": {
      "m-a": "erhöhen",
      "m-b": "senken"
    },
    "steps": [
      {
        "title": "Den Mittelsmann überspringen",
        "text": [
          "RLHF trainiert erst ein Reward Model und startet dann Reinforcement Learning dagegen. <b>DPO</b> (Direct Preference Optimization) erreicht dasselbe Ziel allein aus den Präferenzpaaren, mit einem normalen Trainings-Loss."
        ],
        "metrics": [
          {
            "label": "Reward Model",
            "value": "keins"
          },
          {
            "label": "RL-Schleife",
            "value": "keine"
          }
        ],
        "flows": [
          "Paare"
        ]
      },
      {
        "title": "Eine feste Kopie misst den Startpunkt",
        "text": [
          "Nimm wieder Bens Paar: A gewählt, B verworfen. Ein eingefrorenes <b>Referenzmodell</b>, das SFT-Modell, gibt jeder vollen Antwort eine Log-Wahrscheinlichkeit: A −40, B −38 (Beispielwerte).",
          "Vor DPO bevorzugt das Modell sogar leicht B."
        ],
        "subs": {
          "a": "Ref log p −40",
          "b": "Ref log p −38"
        },
        "flows": [
          "A, B",
          "−40",
          "−38"
        ]
      },
      {
        "title": "Das Paar auseinanderdrücken",
        "text": [
          "Jeder Trainingsschritt hebt die Log-Wahrscheinlichkeit der gewählten Antwort und senkt die der verworfenen – beides relativ zur Referenz: das <b>Log-Verhältnis</b>.",
          "Nach dem Training: A −36 (+4 vs. Referenz), B −45 (−7)."
        ],
        "subs": {
          "a": "−40 → −36 (+4)",
          "b": "−38 → −45 (−7)"
        },
        "metrics": [
          {
            "label": "A vs. Ref",
            "value": "+4"
          },
          {
            "label": "B vs. Ref",
            "value": "−7"
          }
        ],
        "flows": [
          "+4",
          "−7"
        ]
      },
      {
        "title": "Der Loss, mit β als Leine",
        "text": [
          "DPO multipliziert jede Änderung mit <b>β</b> (hier 0,1): A +0,4, B −0,7, ein Abstand von 1,1. Der Loss ist −ln σ(Abstand): 0,69 am Start (Abstand 0), ≈ 0,29 jetzt.",
          "β spielt die Rolle von RLHFs KL-Strafe: Je größer β, desto näher bleibt das Modell an der Referenz."
        ],
        "metrics": [
          {
            "label": "Abstand",
            "value": "1,1"
          },
          {
            "label": "Loss",
            "value": "0,69 → 0,29"
          }
        ],
        "callout": "0,1 × (+4) − 0,1 × (−7) = 1,1 → −ln σ(1,1) ≈ 0,29"
      },
      {
        "title": "Einfacher und darum weit verbreitet",
        "text": [
          "Ein Modell zum Trainieren und eine feste Kopie, kein Reward Model, kein Sampling im Training. Es lernt aus einer festen Menge Paare, also <b>offline</b>: günstig und stabil, auch wenn es neue Antworten nicht wie RL erkunden kann."
        ],
        "takeaway": "DPO macht Präferenzpaare direkt zu einem Loss: Gewählt hoch, Verworfen runter, relativ zu einer festen Kopie.",
        "flows": [
          "Paare",
          "erhöhen",
          "senken"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Was spart DPO im Vergleich zu RLHF ein?",
        "options": [
          "Die menschlichen Präferenzpaare",
          "Das separate Reward Model und die RL-Sampling-Schleife",
          "Das vortrainierte Modell"
        ],
        "why": "DPO braucht weiter Präferenzpaare, verwandelt sie aber direkt in einen Loss auf dem Chat-Modell – mit nur einer festen Referenzkopie daneben."
      },
      {
        "q": "Mit β = 0,1 bewegt das Training die gewählte Antwort um +2 und die verworfene um −3 (Log-Wahrscheinlichkeit vs. Referenz). Wie groß ist der Abstand (Margin)?",
        "options": [
          "0,1",
          "0,5",
          "5",
          "−0,1"
        ],
        "why": "0,1 × (+2) − 0,1 × (−3) = 0,2 + 0,3 = 0,5. Der Loss −ln σ(Margin) sinkt, wenn der Abstand wächst."
      }
    ]
  },
  "reasoning-rl-grpo": {
    "title": "Reasoning mit prüfbaren Antworten lehren",
    "summary": "Das Modell versucht 17 × 24 achtmal; ein Prüfer findet 3 richtige Antworten, und GRPO belohnt die überdurchschnittlichen Versuche – der Prüfer ersetzt das Reward Model.",
    "nodes": {
      "prob": {
        "label": "Matheaufgabe",
        "sub": "17 × 24 = ?"
      },
      "pol": {
        "label": "Modell",
        "sub": "denkt, dann antwortet"
      },
      "group": {
        "label": "8er-Gruppe",
        "sub": "8 Versuche"
      },
      "check": {
        "label": "Prüfer",
        "sub": "Antwort = 408?"
      },
      "adv": {
        "label": "Advantage",
        "sub": "vs. Gruppenschnitt"
      }
    },
    "edges": {
      "p-m": "Prompt",
      "m-g": "8× samplen",
      "c-a": "Rewards",
      "a-m": "Update"
    },
    "steps": [
      {
        "title": "Eine Antwort, die ein Programm prüfen kann",
        "text": [
          "„Was ist 17 × 24?“ hat genau eine richtige Antwort, 408, und ein Programm prüft sie sofort. Genauso ein Unit-Test für Code.",
          "Ein Score aus so einer Prüfung ist ein <b>verifizierbarer Reward</b>: kein menschliches Urteil, kein Reward Model zum Täuschen."
        ],
        "metrics": [
          {
            "label": "Richtige Antwort",
            "value": "408"
          }
        ],
        "flows": [
          "17 × 24"
        ]
      },
      {
        "title": "Eine Gruppe von Versuchen samplen",
        "text": [
          "Das Modell beantwortet dieselbe Aufgabe 8-mal und schreibt jedes Mal seinen Rechenweg auf. Sampling mit etwas Zufall macht die Versuche verschieden.",
          "Diese 8 Versuche bilden eine <b>Gruppe</b>."
        ],
        "metrics": [
          {
            "label": "Versuche",
            "value": "8"
          }
        ],
        "flows": [
          "Versuch"
        ]
      },
      {
        "title": "Jeden Versuch prüfen",
        "text": [
          "Der Prüfer vergleicht jede Endantwort mit 408. Drei Versuche liegen richtig und erhalten einen <b>Reward</b> von 1; die anderen fünf (398, 418, 388, 418, 428) erhalten 0."
        ],
        "subs": {
          "group": "3 richtig · 5 falsch"
        },
        "metrics": [
          {
            "label": "Richtig",
            "value": "3 von 8"
          },
          {
            "label": "Falsch",
            "value": "5 von 8"
          }
        ],
        "flows": [
          "408 ✓",
          "418 ✗"
        ]
      },
      {
        "title": "Innerhalb der Gruppe vergleichen",
        "text": [
          "Der mittlere Reward der Gruppe ist 3/8 = 0,375. Die <b>Advantage</b> jedes Versuchs ist sein Reward minus Mittelwert, geteilt durch die Streuung (Standardabweichung 0,484): richtige +1,29, falsche −0,77.",
          "Über dem Schnitt wird hochgeschubst, darunter nach unten; die Kräfte heben sich auf."
        ],
        "metrics": [
          {
            "label": "Mittelwert",
            "value": "0,375"
          },
          {
            "label": "Richtig",
            "value": "+1,29"
          },
          {
            "label": "Falsch",
            "value": "−0,77"
          }
        ],
        "flows": [
          "1,1,1,0,0,0,0,0"
        ],
        "callout": "(1 − 0,375) / 0,484 = +1,29 · (0 − 0,375) / 0,484 = −0,77"
      },
      {
        "title": "Verstärken, was geklappt hat",
        "text": [
          "Jedes Token der drei richtigen Versuche, samt Rechenweg, wird wahrscheinlicher; die falschen werden unwahrscheinlicher. Über Tausende Aufgaben wiederholt, lernt das Modell sorgfältiger zu denken.",
          "Das ist <b>GRPO</b> (Group Relative Policy Optimization): Der Gruppenschnitt ersetzt einen gelernten Critic."
        ],
        "takeaway": "Mehrfach probieren, Antworten prüfen und die Versuche verstärken, die den Gruppenschnitt schlagen.",
        "metrics": [
          {
            "label": "Reward Model",
            "value": "keins"
          },
          {
            "label": "Critic-Modell",
            "value": "keins"
          }
        ],
        "flows": [
          "+1,29 / −0,77",
          "nächster Versuch"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bei einer Aufgabe sind alle 8 Versuche richtig. Was lernt GRPO aus dieser Gruppe?",
        "options": [
          "Sehr viel: jeder Versuch wird belohnt",
          "Nichts: alle Advantages sind 0, weil kein Versuch den Schnitt schlägt",
          "Es macht die Antworten kürzer"
        ],
        "why": "Advantage ist Reward minus Gruppenschnitt. Sind alle Rewards gleich, ist jede Advantage 0; zu leichte oder zu schwere Aufgaben lehren nichts."
      },
      {
        "q": "Warum braucht man in diesem Setup weder ein Reward Model noch ein Critic- (Value-)Modell?",
        "options": [
          "Ein Prüfer liefert den Reward, und der Gruppenschnitt liefert die Baseline",
          "Es kopiert Antworten von einem größeren Modell",
          "Es nutzt stattdessen menschliche Rankings"
        ],
        "why": "Der Prüfer gibt den Reward direkt, und GRPOs Gruppenschnitt ersetzt den Critic. (GRPO selbst kann auch ein Reward Model nutzen, wie in DeepSeekMath.)"
      }
    ]
  }
});
