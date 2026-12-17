// Deutsch: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "interpretability-features": {
    "title": "Ideen im Inneren des Modells finden",
    "summary": "Ein Sparse Autoencoder zerlegt die 4.096 Zahlen einer Schicht in lesbare Features; eins leuchtet für die Golden Gate Bridge auf, und dreht man es hoch, redet das Modell über kaum etwas anderes.",
    "nodes": {
      "text": {
        "label": "Eingabetext",
        "sub": "„Nebel zog über die Brücke“"
      },
      "act": {
        "label": "Schicht-Aktivierung",
        "sub": "4.096 Zahlen pro Token"
      },
      "sae": {
        "label": "Sparse Autoencoder",
        "sub": "65.536 mögliche Features"
      },
      "feat": {
        "label": "Golden-Gate-Feature",
        "sub": "feuert bei der Brücke"
      },
      "out": {
        "label": "Antwort",
        "sub": "…"
      }
    },
    "edges": {
      "t-a": "Schicht 16",
      "a-s": "zerlegen",
      "s-f": "ein Feature",
      "f-a": "hochdrehen",
      "a-o": "nächste Tokens"
    },
    "steps": [
      {
        "title": "Die Zahlen sind ein Durcheinander",
        "text": [
          "Im Inneren des 7B-Modells, etwa in Schicht 16, ist jedes Token ein Vektor aus 4.096 Zahlen. Wir würden gern ablesen, was das Modell „denkt“.",
          "Aber einzelne Zahlen entsprechen keinen einzelnen Ideen: Jede reagiert auf viele unzusammenhängende Dinge. Forschende nennen das <b>polysemantisch</b>."
        ],
        "metrics": [
          {
            "label": "Zahlen",
            "value": "4.096"
          },
          {
            "label": "Ideen pro Zahl",
            "value": "viele"
          }
        ],
        "flows": [
          "Brücke"
        ]
      },
      {
        "title": "Den Vektor in Features zerlegen",
        "text": [
          "Ein <b>Sparse Autoencoder</b> ist ein kleines Zusatznetz, trainiert darauf, jeden Vektor als Summe weniger Richtungen aus einem großen Wörterbuch – hier 65.536 (Beispiel; Anthropics größtes hatte 34 Millionen) – umzuschreiben und wiederherzustellen.",
          "„Sparse“ heißt, dass für jedes einzelne Token nur eine Handvoll aktiv ist, hier etwa 50 (in echt: ein paar hundert)."
        ],
        "metrics": [
          {
            "label": "Wörterbuch",
            "value": "65.536"
          },
          {
            "label": "Aktiv pro Token",
            "value": "≈ 50"
          }
        ],
        "flows": [
          "4.096 Zahlen"
        ]
      },
      {
        "title": "Ein Feature, eine Idee",
        "text": [
          "Viele Einträge stehen tatsächlich für genau eine Sache. In Anthropics Studie von 2024 zu Claude 3 Sonnet feuerte ein <b>Feature</b> bei der Golden Gate Bridge: ihrem Namen, Beschreibungen davon, „die rote Brücke in San Francisco“.",
          "Bei \"The capital of France is\" bleibt es auf 0 (Beispielzahlen)."
        ],
        "takeaway": "Features machen aus 4.096 verknäuelten Zahlen Ideen, die man benennen kann.",
        "subs": {
          "feat": "Brückentext: 0,9 · Paris: 0"
        },
        "metrics": [
          {
            "label": "Brückentext",
            "value": "0,9"
          },
          {
            "label": "Anderer Text",
            "value": "0"
          }
        ],
        "flows": [
          "0,9"
        ]
      },
      {
        "title": "Hochdrehen, und das Modell ändert sich",
        "text": [
          "Addiere nun die Richtung dieses Features zurück in die Aktivierung, festgesetzt auf das 10-Fache seines normalen Maximums, bei jedem Token. Das ist <b>Steering</b>.",
          "Auf die Frage „Was ist deine physische Gestalt?“ antwortete das gesteuerte Modell, es sei die Golden Gate Bridge."
        ],
        "subs": {
          "text": "„Was ist deine Gestalt?“",
          "out": "„Ich bin die Golden Gate Bridge…“"
        },
        "metrics": [
          {
            "label": "Feature-Stärke",
            "value": "× 10"
          }
        ],
        "flows": [
          "Frage",
          "× 10",
          "Brückenrede"
        ]
      },
      {
        "title": "Warum hineinschauen",
        "text": [
          "Features zu lesen zeigt, welche Ideen aktiv sind – etwa solche für Täuschung oder unsicheren Code –, und Steering prüft, ob sie das Verhalten wirklich auslösen.",
          "Dieses Feld heißt <b>Interpretierbarkeit</b>. Es ist noch jung: Heutige Wörterbücher erklären nur einen Teil dessen, was ein Modell tut."
        ],
        "takeaway": "Features lassen uns Ideen im Modell lesen und testen, indem wir sie hoch- oder runterdrehen.",
        "metrics": [
          {
            "label": "Lesen",
            "value": "welche Ideen"
          },
          {
            "label": "Steuern",
            "value": "Ursache prüfen"
          }
        ],
        "flows": [
          "lesen",
          "benennen"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Warum nutzen Forschende einen Sparse Autoencoder, statt die 4.096 Zahlen direkt abzulesen?",
        "options": [
          "Die Zahlen sind verschlüsselt",
          "Jede Zahl vermischt viele Ideen; der Autoencoder findet Richtungen, die jeweils einer Idee entsprechen",
          "Er macht das Modell schneller",
          "Er macht Training überflüssig"
        ],
        "why": "Einzelne Neuronen sind polysemantisch. Den Vektor als wenige Wörterbuch-Features umzuschreiben liefert Einheiten, die je für ein erkennbares Konzept feuern."
      },
      {
        "q": "Ein Team findet ein Feature für „Französisch“ und dreht es hoch. Was erwartet es?",
        "options": [
          "Nichts: Features beschreiben nur, sie ändern kein Verhalten",
          "Das Modell neigt dazu, auf Französisch oder über Frankreich zu schreiben",
          "Das Modell vergisst Englisch dauerhaft"
        ],
        "why": "Die Richtung eines Features zu den Aktivierungen zu addieren schiebt das Modell Richtung dieser Idee, solange Steering aktiv ist; die Gewichte selbst bleiben unverändert."
      }
    ]
  },
  "images-as-patches": {
    "title": "Auch Bilder werden zu Tokens",
    "summary": "Ana schickt ein 224 × 224-Foto: Es wird zu 196 Patch-Tokens, die derselbe Transformer neben ihrer Frage liest.",
    "nodes": {
      "photo": {
        "label": "Anas Foto",
        "sub": "224 × 224 Pixel",
        "tag": "Bild"
      },
      "q": {
        "label": "Frage",
        "sub": "„Welche Stadt ist das?“",
        "tag": "Text"
      },
      "patches": {
        "label": "Patches",
        "sub": "14 × 14 = 196"
      },
      "enc": {
        "label": "Vision-Encoder",
        "sub": "ein ViT, oft CLIP"
      },
      "proj": {
        "label": "Projektor",
        "sub": "→ je 4.096 Zahlen"
      },
      "llm": {
        "label": "7B-Modell",
        "sub": "derselbe Transformer"
      },
      "ans": {
        "label": "Antwort",
        "sub": "\" Paris\""
      }
    },
    "edges": {
      "p-pa": "16 × 16 teilen",
      "pa-e": "196 Patches",
      "q-l": "Text-Tokens"
    },
    "steps": [
      {
        "title": "Ein Foto und eine Frage",
        "text": [
          "Ana schickt ein Foto eines hohen Eisenturms und fragt: „Welche Stadt ist das?“ Das 7B-Modell liest nur Token-Vektoren mit 4.096 Zahlen.",
          "Ein Modell, das neben Text auch Bilder (oder Audio) annimmt, ist <b>multimodal</b>. Der Trick ist, das Bild wie Tokens aussehen zu lassen."
        ],
        "metrics": [
          {
            "label": "Bild",
            "value": "224 × 224 px"
          },
          {
            "label": "Modell liest",
            "value": "nur Tokens"
          }
        ],
        "flows": [
          "Welche Stadt…"
        ]
      },
      {
        "title": "Das Bild in Quadrate schneiden",
        "text": [
          "Schneide das Foto in Quadrate von 16 × 16 Pixeln. 224 ÷ 16 = 14, also bekommst du ein 14 × 14-Raster: 196 Quadrate.",
          "Jedes Quadrat ist ein <b>Patch</b>: 16 × 16 Pixel × 3 Farben = 768 Zahlen. Patches spielen dieselbe Rolle wie Wörter im Text."
        ],
        "metrics": [
          {
            "label": "Raster",
            "value": "14 × 14"
          },
          {
            "label": "Patches",
            "value": "196"
          },
          {
            "label": "Zahlen je Patch",
            "value": "768"
          }
        ],
        "flows": [
          "196 Patches"
        ]
      },
      {
        "title": "Jedes Patch in einen Vektor verwandeln",
        "text": [
          "Ein <b>Vision-Encoder</b>, ein Transformer für Bilder (ViT), liest alle 196 Patches und gibt jedem einen Vektor, der seine Nachbarn kennt.",
          "Er wird oft mit CLIP trainiert, das Millionen Bilder mit ihren Bildunterschriften abgleicht, sodass seine Vektoren schon Bedeutung wie „Eisenturm“ tragen."
        ],
        "subs": {
          "patches": "196 Patch-Vektoren"
        },
        "flows": [
          "196 × 768"
        ]
      },
      {
        "title": "Auf die Größe von Wortvektoren bringen",
        "text": [
          "Ein kleiner <b>Projektor</b> bildet jeden Patch-Vektor auf 4.096 Zahlen ab – exakt die Größe der Wort-Embeddings des 7B-Modells.",
          "Für das Sprachmodell sehen diese 196 Vektoren nun aus wie 196 weitere Tokens."
        ],
        "metrics": [
          {
            "label": "Bild-Tokens",
            "value": "196"
          },
          {
            "label": "Größe je Token",
            "value": "4.096"
          }
        ],
        "flows": [
          "196 Vektoren",
          "196 × 4.096"
        ]
      },
      {
        "title": "Eine Sequenz, ein Transformer",
        "text": [
          "Die 196 Bild-Tokens und die Text-Tokens der Frage bilden <b>eine Sequenz</b>. Attention lässt „Stadt“ auf die Turm-Patches schauen, und das Modell schreibt \" Paris\".",
          "Mehr zu Vision-Language-Modellen: <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/multimodal-vlm\">multimodale Modelle im FDE-Kurs</a>."
        ],
        "takeaway": "Schneiden, encodieren, projizieren: Ein Bild wird zu Tokens, die derselbe Transformer liest.",
        "metrics": [
          {
            "label": "Sequenz",
            "value": "196 Bild + Text"
          },
          {
            "label": "Antwort",
            "value": "\" Paris\""
          }
        ],
        "flows": [
          "Bild",
          "Text",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Modell schneidet Bilder in 16 × 16-Patches. Wie viele Bild-Tokens entstehen aus einem 336 × 336-Bild?",
        "options": [
          "196",
          "441",
          "576",
          "21"
        ],
        "why": "336 ÷ 16 = 21 Patches pro Seite, und 21 × 21 = 441 Bild-Tokens."
      },
      {
        "q": "Warum braucht man den Projektor zwischen Vision-Encoder und Sprachmodell?",
        "options": [
          "Um das Bild in ein einziges Token zu komprimieren",
          "Um jeden Patch-Vektor in die Größe und den Raum der Token-Vektoren des Sprachmodells zu überführen",
          "Um das Bild in englische Wörter zu übersetzen"
        ],
        "why": "Das Sprachmodell akzeptiert nur Vektoren in der Form seiner eigenen Embeddings (hier 4.096 Zahlen); der Projektor lernt diese Abbildung."
      }
    ]
  }
});
