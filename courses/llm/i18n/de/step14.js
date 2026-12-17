// Deutsch: lessons for roadmap step 14. Translated from lessons/step14.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "explain-chatgpt-end-to-end": {
    "title": "Interview: „Wie wurde ChatGPT gebaut?“",
    "summary": "Ein Interviewer fragt, wie ein Chat-Modell entsteht; du antwortest in sieben Stufen, vom Webtext bis zu den ausgelieferten Tokens, und nennst je eine typische Falle.",
    "nodes": {
      "int": {
        "label": "Interviewer",
        "sub": "stellt die Frage"
      },
      "data": {
        "label": "Webdaten",
        "sub": "crawlen und säubern"
      },
      "pre": {
        "label": "Pre-Training",
        "sub": "Next-Token-Loss"
      },
      "sft": {
        "label": "Chat-SFT",
        "sub": "Chat Template"
      },
      "pref": {
        "label": "Präferenzen",
        "sub": "RLHF oder DPO"
      },
      "rl": {
        "label": "Reasoning-RL",
        "sub": "Antworten prüfen"
      },
      "eval": {
        "label": "Evaluation",
        "sub": "Tests und Stimmen"
      },
      "serve": {
        "label": "Serving",
        "sub": "Token für Token"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "In Stufen antworten",
        "text": [
          "Der Interviewer will die ganze Geschichte, vom Rohtext bis zur Antwort am Bildschirm. Fang nicht mit Attention-Mathematik an.",
          "Gib eine <b>gestufte Antwort</b>: Nenne erst die sieben Stufen, dann geh jede mit einer Zahl und einer Falle durch. Das zeigt, dass du das Gesamtsystem siehst."
        ],
        "metrics": [
          {
            "label": "Stufen",
            "value": "7"
          },
          {
            "label": "Pro Stufe",
            "value": "1 Zahl, 1 Falle"
          }
        ],
        "callout": "Erklär mir Schritt für Schritt, wie ChatGPT gebaut wurde."
      },
      {
        "title": "1–2. Daten und Pre-Training",
        "text": [
          "Das Web crawlen, filtern und deduplizieren (Llama 3 nutzte ~15 Billionen Tokens), dann wochenlang auf Tausenden GPUs aufs nächste Token trainieren.",
          "Das Ergebnis ist ein <b>Basismodell</b>. Falle: Es ist noch kein Chatbot; es setzt einfach Text fort."
        ],
        "metrics": [
          {
            "label": "Tokens",
            "value": "≈ 15 Bio."
          },
          {
            "label": "Rechenleistung",
            "value": "Tausende GPUs"
          }
        ],
        "flows": [
          "15 Bio. Tokens"
        ],
        "callout": "Falle: Ein Basismodell setzt Text fort; es antwortet nicht."
      },
      {
        "title": "3. Das Chat-Format beibringen",
        "text": [
          "Menschliche und synthetische Gespräche in ein Chat Template packen und fine-tunen, wobei nur die Assistenten-Tokens benotet werden. Das ist <b>Supervised Fine-Tuning</b> (SFT).",
          "Falle: Trainiert man zu hart auf engen Daten, vergisst das Modell allgemeine Fähigkeiten."
        ],
        "metrics": [
          {
            "label": "Loss auf",
            "value": "Antwort-Tokens"
          }
        ],
        "flows": [
          "Basis → Chat"
        ],
        "callout": "Falle: enge Daten → Catastrophic Forgetting."
      },
      {
        "title": "4. Lernen, was Menschen bevorzugen",
        "text": [
          "Labeler wie Ben ranken Antwortpaare; RLHF (Reward Model + RL) oder DPO schiebt das Modell Richtung bevorzugter Antworten. Das ist <b>Präferenz-Tuning</b>.",
          "Falle: Das Modell lernt auch die Verzerrungen der Bewerter, etwa dem Nutzer zuzustimmen."
        ],
        "metrics": [
          {
            "label": "Gewählt",
            "value": "0,8"
          },
          {
            "label": "Verworfen",
            "value": "0,3"
          }
        ],
        "flows": [
          "0,8 vs. 0,3"
        ],
        "callout": "Falle: belohnt Zustimmung → Sycophancy."
      },
      {
        "title": "5. Prüfbare Denkschritte belohnen",
        "text": [
          "Für Mathe und Code: 8 Antworten samplen, prüfen welche stimmen, und die überdurchschnittlichen belohnen (GRPO). Das ist <b>Reasoning-RL</b>; Modelle lernen, vor der Antwort nachzudenken.",
          "Falle: Nachdenken kostet Tokens und Zeit, und leichte Fragen gewinnen nichts."
        ],
        "metrics": [
          {
            "label": "Samples",
            "value": "8"
          },
          {
            "label": "Richtig",
            "value": "3"
          }
        ],
        "flows": [
          "3 von 8 richtig"
        ],
        "callout": "Falle: langes Denken bei leichten Fragen kostet Geld."
      },
      {
        "title": "6. Ehrlich messen",
        "text": [
          "Benchmarks auf ungesehenen Fragen laufen lassen und blinde <b>paarweise Stimmen</b> (eine Arena) dafür, wie Menschen Antworten bewerten.",
          "Falle: Ein geleakter Test bläht Scores auf, wie 90 % auf einem öffentlichen Set gegen 60 % auf einer frischen Neufassung."
        ],
        "metrics": [
          {
            "label": "Geleakter Test",
            "value": "90 %"
          },
          {
            "label": "Frischer Test",
            "value": "60 %"
          }
        ],
        "flows": [
          "testen"
        ],
        "callout": "Falle: Kontamination: 90 % geleakt vs. 60 % frisch."
      },
      {
        "title": "7. Ausliefern, Token für Token",
        "text": [
          "Jede Antwort: tokenisieren, 32 Schichten durchlaufen, 32.000 Tokens bewerten, eins wählen, anhängen, wiederholen. Das ist <b>Inferenz</b>, und jedes Token liest alle Gewichte.",
          "Falle: Speicher, nicht Rechnen, bestimmt das Tempo (~4,2 ms pro Token für 14 GB auf einer H100); Batching, Quantisierung und Draft-Modelle helfen."
        ],
        "takeaway": "Daten → Pre-Training → SFT → Präferenzen → Reasoning-RL → Eval → Serving, mit je einer Falle.",
        "metrics": [
          {
            "label": "Pro Token",
            "value": "≈ 4,2 ms"
          },
          {
            "label": "Stufen",
            "value": "7 von 7"
          }
        ],
        "flows": [
          "ausliefern"
        ],
        "callout": "Falle: Decode ist speicherbegrenzt, nicht rechenbegrenzt."
      }
    ],
    "quiz": [
      {
        "q": "Der Interviewer fragt: „Warum kannst du das Modell nach dem Pre-Training nicht direkt als Chatbot ausliefern?“",
        "options": [
          "Es hat noch nicht genug Tokens gesehen",
          "Es setzt nur Text fort; es muss erst das Chat-Format und gute Antworten lernen",
          "Es läuft erst nach Quantisierung auf GPUs",
          "Es hat noch kein Vokabular"
        ],
        "why": "Pre-Training liefert Wissen und Sprachfluss. SFT lehrt den Gesprächswechsel, und Präferenz-Tuning lehrt, welche Antworten Menschen wollen."
      },
      {
        "q": "Nutzer melden, dass das Modell richtige Antworten bei Widerspruch aufgibt. Welche Stufe schaust du zuerst an?",
        "options": [
          "Webdaten-Bereinigung",
          "Präferenz-Tuning",
          "Quantisierung",
          "Tokenisierung"
        ],
        "why": "Sycophancy entsteht durch das Belohnen von Bewerter-Vorlieben; Zustimmung gewinnt oft, also sind Reward und Präferenzdaten der erste Ansatzpunkt."
      }
    ]
  }
});
