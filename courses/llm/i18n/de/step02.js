// Deutsch: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "tokens-to-ids": {
    "title": "Text wird zu Token-IDs",
    "summary": "Anas Prompt wird in 5 bekannte Stücke geschnitten und gegen 5 Zahlen getauscht; ein seltenes Wort wird stattdessen in kleinere Stücke zerlegt.",
    "nodes": {
      "ana": {
        "label": "Anas Prompt",
        "sub": "\"The capital of France is\""
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "teilt Text in Stücke"
      },
      "pieces": {
        "label": "Tokens",
        "sub": "The · capital · of · France · is"
      },
      "vocab": {
        "label": "Vokabular",
        "sub": "jedes Stück hat eine ID"
      },
      "ids": {
        "label": "Token-IDs",
        "sub": "464 · 3139 · 286 · 4881 · 318"
      },
      "bpe": {
        "label": "Wahl der Stücke",
        "sub": "häufigstes Paar immer wieder vereinen"
      }
    },
    "edges": {
      "a-t": "Text",
      "t-p": "teilen",
      "p-v": "nachschlagen",
      "v-i": "IDs"
    },
    "steps": [
      {
        "title": "Ein Modell kann keine Buchstaben lesen",
        "text": [
          "Das Modell rechnet nur, also müssen Anas 24 Zeichen zuerst zu Zahlen werden.",
          "Das erledigt der <b>Tokenizer</b>. Er läuft vor und nach dem Modell und verwandelt Text in Zahlen und Zahlen wieder in Text."
        ],
        "metrics": [
          {
            "label": "Zeichen",
            "value": "24"
          }
        ],
        "flows": [
          "Text"
        ]
      },
      {
        "title": "In bekannte Stücke schneiden",
        "text": [
          "Der Tokenizer schneidet den Text in Stücke, die er schon kennt. Jedes Stück ist ein <b>Token</b>.",
          "Häufige Wörter sind je ein Token, und das Leerzeichen davor gehört dazu: \" capital\", nicht \"capital\". 24 Zeichen, 5 Tokens."
        ],
        "metrics": [
          {
            "label": "Tokens",
            "value": "5"
          },
          {
            "label": "Zeichen pro Token",
            "value": "≈ 4,8"
          }
        ],
        "flows": [
          "5 Tokens"
        ],
        "callout": "\"The\" \" capital\" \" of\" \" France\" \" is\""
      },
      {
        "title": "Jedes Stück hat eine ID",
        "text": [
          "Eine feste Liste aller Stücke, die der Tokenizer kennt, ist sein <b>Vokabular</b>. Die Position jedes Stücks in der Liste ist seine ID.",
          "In GPT-2s Liste aus 50.257 Einträgen ist \" France\" die 4881. Unser 7B-Modell hat eine eigene Liste mit 32.000 Einträgen und anderen IDs."
        ],
        "takeaway": "Text → Tokens → IDs. Das Modell sieht immer nur die IDs.",
        "metrics": [
          {
            "label": "GPT-2-Vokabular",
            "value": "50.257"
          },
          {
            "label": "7B-Modell",
            "value": "32.000"
          }
        ],
        "flows": [
          " France",
          "4881"
        ]
      },
      {
        "title": "Ein seltenes Wort zerfällt in Stücke",
        "text": [
          "Ana tippt <em>counterintuitively</em>. Es steht nicht als Ganzes in GPT-2s Vokabular, also wird es in bekannte Teile zerlegt: counter · intuitive · ly, 3 Tokens.",
          "Stücke kleiner als Wörter heißen <b>Subwords</b>. Jeder Text lässt sich damit schreiben, bis hinab zu einzelnen Bytes – kein Wort ist je unbekannt."
        ],
        "subs": {
          "ana": "\"counterintuitively\"",
          "pieces": "counter · intuitive · ly"
        },
        "metrics": [
          {
            "label": "Wörter",
            "value": "1"
          },
          {
            "label": "Tokens",
            "value": "3"
          }
        ],
        "flows": [
          "counterintuitively",
          "3 Tokens"
        ]
      },
      {
        "title": "Die Stücke wurden aus Text gelernt",
        "text": [
          "Niemand hat das Vokabular von Hand geschrieben. <b>Byte-Pair Encoding</b> startet bei einzelnen Bytes und fasst immer wieder das häufigste Paar in großen Textmengen zusammen, bis die Liste voll ist.",
          "Häufige Wörter bleiben ganz; seltene bleiben in Stücken. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/bpe-tokenization\">BPE Schritt für Schritt</a>."
        ],
        "takeaway": "Häufiger Text kostet wenige Tokens; seltener Text kostet viele.",
        "subs": {
          "ana": "\"The capital of France is\"",
          "pieces": "The · capital · of · France · is",
          "vocab": "32.000 gelernte Stücke"
        },
        "flows": [
          "Merges"
        ],
        "callout": "\"t\" + \"h\" → \"th\", dann \"th\" + \"e\" → \"the\" …"
      }
    ],
    "quiz": [
      {
        "q": "Ein Modell hat einen Kontext von 4.096 Tokens. Etwa wie viele englische Wörter passen hinein?",
        "options": [
          "Genau 4.096",
          "Etwa 3.000, da häufige Wörter ein Token sind und seltenere mehrere brauchen",
          "Etwa 16.000, eins pro Zeichen",
          "Das hängt nur von der Zahl der Sätze ab"
        ],
        "why": "Limits werden in Tokens gezählt, nicht in Wörtern. Englisch liegt im Schnitt bei etwa 0,75 Wörtern pro Token, also sind 4.096 Tokens etwa 3.000 Wörter."
      },
      {
        "q": "Ein Team wechselt zu einem Modell mit anderem Tokenizer und schickt weiter die Token-IDs des alten Modells. Was passiert?",
        "options": [
          "Nichts, IDs sind modellübergreifend genormt",
          "Die IDs zeigen auf andere Stücke im neuen Vokabular, sodass das Modell Unsinn liest",
          "Das neue Modell rechnet sie automatisch um",
          "Nur seltene Wörter sind betroffen"
        ],
        "why": "Jeder Tokenizer hat sein eigenes Vokabular und seine eigene Nummerierung. 4881 ist in GPT-2 \" France\" und anderswo etwas anderes: Schick immer Text oder IDs vom passenden Tokenizer."
      }
    ]
  },
  "embeddings-meaning-as-direction": {
    "title": "Jede ID wird zu einem Vektor",
    "summary": "Token-ID 4881 (\" France\" in GPT-2s Zählung) wählt eine Zeile aus 4.096 Zahlen. In einer 2D-Skizze liegen ähnliche Wörter nah beieinander, und der Schritt von Mann zu Frau ist derselbe wie von König zu Königin.",
    "nodes": {
      "id": {
        "label": "Token-ID",
        "sub": "GPT-2-ID 4881 = \" France\""
      },
      "table": {
        "label": "Embedding-Tabelle",
        "sub": "32.000 Zeilen × 4.096"
      },
      "france": {
        "label": "France",
        "sub": "Zeile 4881"
      },
      "italy": {
        "label": "Italy",
        "sub": "nah an France"
      },
      "man": {
        "label": "man",
        "sub": "(1, 1)"
      },
      "woman": {
        "label": "woman",
        "sub": "(1, 3)"
      },
      "king": {
        "label": "king",
        "sub": "(5, 1)"
      },
      "queen": {
        "label": "queen",
        "sub": "(5, 3)"
      }
    },
    "edges": {
      "i-t": "Zeile 4881",
      "t-f": "Vektor",
      "f-i": "nah",
      "m-w": "+ (0, 2)",
      "k-q": "+ (0, 2)"
    },
    "groups": {
      "map": "2D-Skizze des Vektorraums"
    },
    "steps": [
      {
        "title": "Eine ID wählt eine Zeile",
        "text": [
          "Das Modell hält eine Tabelle mit einer Zeile pro Vokabular-Token: 32.000 Zeilen mit je 4.096 Zahlen. ID 4881 (\" France\" in GPT-2s Zählung, hier als Etikett behalten) wählt Zeile 4881.",
          "Diese Zeile ist das <b>Embedding</b> des Tokens, ein Vektor: eine Liste von Zahlen, die man auch als Punkt im Raum lesen kann."
        ],
        "metrics": [
          {
            "label": "Tabelle",
            "value": "32.000 × 4.096"
          },
          {
            "label": "Zahlen",
            "value": "≈ 131 Millionen"
          }
        ],
        "flows": [
          "4881",
          "4.096 Zahlen"
        ],
        "callout": "Zeile 4881: 0,012, −0,31, 0,27, … (4.096)"
      },
      {
        "title": "Ähnlich genutzte Wörter liegen nah",
        "text": [
          "Presst man 4.096 Dimensionen in eine 2D-Skizze, landet France direkt neben Italy: Beide stehen in denselben Arten von Sätzen.",
          "Nähe wird über den Winkel zwischen Vektoren gemessen, die <b>Kosinus-Ähnlichkeit</b>. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/embeddings-cosine-similarity\">Mehr zu Kosinus</a>."
        ],
        "metrics": [
          {
            "label": "France · Italy",
            "value": "nah"
          }
        ],
        "flows": [
          "ähnlich"
        ]
      },
      {
        "title": "Eine Bewegung kann etwas bedeuten",
        "text": [
          "In dieser Skizze liegt man bei (1, 1) und woman bei (1, 3). Der Schritt dazwischen, (0, 2), ist eine <b>Richtung</b>.",
          "Richtungen im Raum können für Konzepte stehen: hier grob „männlich → weiblich“."
        ],
        "metrics": [
          {
            "label": "man → woman",
            "value": "+ (0, 2)"
          }
        ],
        "flows": [
          "+ (0, 2)"
        ]
      },
      {
        "title": "Derselbe Schritt wirkt auch woanders",
        "text": [
          "King liegt bei (5, 1). Addiere dasselbe (0, 2), und du landest bei (5, 3): queen.",
          "Also king − man + woman ≈ queen. Diese <b>Vektorarithmetik</b> klappt in echten Modellen nur grob, zeigt aber, dass Bedeutung als Geometrie gespeichert ist."
        ],
        "takeaway": "Ähnliche Bedeutung → nahe Punkte; eine Beziehung → eine Richtung.",
        "flows": [
          "+ (0, 2)",
          "+ (0, 2)"
        ],
        "callout": "(5,1) − (1,1) + (1,3) = (5,3)"
      },
      {
        "title": "Niemand hat diese Punkte platziert",
        "text": [
          "Die Tabelle startet mit Zufallszahlen. Training schubst jede Zeile wie jedes andere Gewicht, bis Tokens aus ähnlichen Kontexten ähnliche Vektoren haben.",
          "Embeddings sind also <b>gelernt</b>: 131 Millionen der 7 Milliarden Parameter unseres Modells stecken in dieser einen Tabelle."
        ],
        "takeaway": "Ein Embedding ist eine gelernte Zahlenzeile; ihre Position trägt Bedeutung.",
        "subs": {
          "table": "im Training gelernt"
        },
        "metrics": [
          {
            "label": "Tabelle",
            "value": "≈ 131 Mio. Param."
          },
          {
            "label": "Anteil an 7B",
            "value": "≈ 2 %"
          }
        ],
        "flows": [
          "4881",
          "gelernte Zeile"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Im Embedding-Raum eines Modells liegen \"Monday\" und \"Tuesday\" sehr nah beieinander. Warum?",
        "options": [
          "Jemand hat die Wochentage von Hand gruppiert",
          "Sie tauchen in sehr ähnlichen Kontexten im Trainingstext auf",
          "Ihre Token-IDs liegen nebeneinander",
          "Sie haben gleich viele Buchstaben"
        ],
        "why": "Embeddings werden aus der Verwendung gelernt. Wörter, die dieselben Plätze in Sätzen füllen, werden zu ähnlichen Vektoren geschubst."
      },
      {
        "q": "Ein Modell hat ein Vokabular von 50.000 Tokens und Vektoren mit 1.024 Zahlen. Wie groß ist seine Embedding-Tabelle?",
        "options": [
          "51.024 Zahlen",
          "Etwa 51 Millionen Zahlen",
          "Etwa 1 Milliarde Zahlen",
          "1.024 Zahlen"
        ],
        "why": "Eine Zeile pro Token, eine Spalte pro Dimension: 50.000 × 1.024 = 51.200.000 ≈ 51 Millionen Zahlen."
      }
    ]
  },
  "why-rnns-forget": {
    "title": "Warum Wort-für-Wort-Lesen scheiterte",
    "summary": "Ein älteres Modell liest einen 20-Wort-Satz Wort für Wort und hat das Subjekt vergessen, bis es beim Verb ankommt.",
    "nodes": {
      "w2": {
        "label": "Wort 2",
        "sub": "\"keys\""
      },
      "m2": {
        "label": "Speicher 2",
        "sub": "keys: 100 %"
      },
      "m10": {
        "label": "Speicher 10",
        "sub": "keys: ?"
      },
      "m19": {
        "label": "Speicher 19",
        "sub": "keys: ?"
      },
      "verb": {
        "label": "Wort 20",
        "sub": "\"are\" oder \"is\"?"
      },
      "sent": {
        "label": "Der Satz",
        "sub": "The keys that Ana left on the table by the window in her aunt's big old house last winter ___"
      }
    },
    "edges": {
      "w-m": "schreiben",
      "m2-10": "8 Wörter",
      "m10-19": "9 Wörter",
      "m19-v": "raten",
      "att": "zurückblicken"
    },
    "steps": [
      {
        "title": "Das Verb hängt von Wort 2 ab",
        "text": [
          "Um Wort 20 richtig zu schreiben, muss ein Modell sich Wort 2 merken: \"keys\" ist Plural, also lautet das Verb \"are\", nicht \"is\".",
          "Eine Verbindung zwischen weit entfernten Wörtern ist eine <b>Langstrecken-Abhängigkeit</b>. Sprache ist voll davon."
        ],
        "metrics": [
          {
            "label": "Abstand",
            "value": "18 Wörter"
          }
        ]
      },
      {
        "title": "Ein Wort nach dem anderen, ein Speicher",
        "text": [
          "Ein rekurrentes Netz (RNN) liest Wort 1, dann Wort 2, dann Wort 3 und aktualisiert nach jedem einen festen Speicher. Dieser Speicher ist der <b>Hidden State</b>.",
          "Bei Wort 2 wird \"keys\" stark hineingeschrieben."
        ],
        "metrics": [
          {
            "label": "\"keys\" im Speicher",
            "value": "100 %"
          }
        ],
        "flows": [
          "keys",
          "Speicher"
        ]
      },
      {
        "title": "Jedes neue Wort überschreibt etwas",
        "text": [
          "Der Speicher bleibt unabhängig von der Satzlänge gleich groß, also verdrängt jedes neue Wort alten Inhalt. Angenommen 80 % überleben jedes Wort (Spielzeugzahl): Nach 8 Wörtern sind 0,8⁸ ≈ 17 % von \"keys\" übrig.",
          "Versionen mit Toren, sogenannte <b>LSTMs</b>, behalten mehr, doch lange Texte verblassen trotzdem."
        ],
        "subs": {
          "m10": "keys: 17 %"
        },
        "metrics": [
          {
            "label": "\"keys\" im Speicher",
            "value": "17 %"
          }
        ],
        "flows": [
          "× 0,8 pro Wort"
        ]
      },
      {
        "title": "Bei Wort 20 ist das Subjekt weg",
        "text": [
          "Nach 17 Updates sind nur 0,8¹⁷ ≈ 2 % übrig. Die nächsten Substantive sind \"house\" und \"winter\", also schreibt das Modell \"is\". Falsch.",
          "Training behebt das kaum: Die Schuld, die 18 Schritte zurückfließt, schrumpft genauso – der <b>Vanishing Gradient</b>."
        ],
        "subs": {
          "m19": "keys: 2 %",
          "verb": "\"is\" (falsch)"
        },
        "metrics": [
          {
            "label": "\"keys\" im Speicher",
            "value": "≈ 2 %"
          }
        ],
        "flows": [
          "verblasst",
          "\"is\""
        ]
      },
      {
        "title": "Und es ist langsam",
        "text": [
          "Wort 20 kann erst starten, wenn Wort 19 fertig ist. Ein 20-Wort-Satz sind 20 Schritte hintereinander, ein 4.096-Token-Text 4.096 Schritte.",
          "Diese <b>sequentielle</b> Arbeit lässt eine GPU, gebaut für Tausende Aufgaben zugleich, meist im Leerlauf."
        ],
        "metrics": [
          {
            "label": "Schritte in Folge",
            "value": "20"
          },
          {
            "label": "Gleichzeitig",
            "value": "1"
          }
        ],
        "flows": [
          "3…10",
          "11…19",
          "20"
        ]
      },
      {
        "title": "Die Lösung: direkt zurückblicken",
        "text": [
          "Was, wenn Wort 20 direkt auf jedes frühere Wort schauen könnte statt auf eine verblasste Zusammenfassung? Das ist <b>Attention</b>: \"are\" findet \"keys\" in einem Sprung.",
          "Jede Position kann das gleichzeitig tun, was ideal zu GPUs passt. Darum geht es im nächsten Schritt des Kurses."
        ],
        "takeaway": "Ein laufender Speicher verblasst und läuft nacheinander; Attention blickt direkt und parallel zurück.",
        "subs": {
          "verb": "\"are\" (richtig)"
        },
        "metrics": [
          {
            "label": "Sprünge zu Wort 2",
            "value": "1"
          },
          {
            "label": "Parallel",
            "value": "alle 20"
          }
        ],
        "flows": [
          "zurückblicken"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein RNN soll einen 2.000-Wort-Vertrag zusammenfassen. Welchen Teil macht es am ehesten falsch?",
        "options": [
          "Den letzten Absatz",
          "Details von den ersten Seiten, bis es am Ende ankommt",
          "Nichts: Sein Speicher wächst mit dem Text",
          "Nur die Zahlen"
        ],
        "why": "Sein Speicher hat eine feste Größe und wird Wort für Wort überschrieben, sodass frühe Details bis zum Ende am stärksten verblassen."
      },
      {
        "q": "Warum waren RNNs neben dem Vergessen schwer auf riesigen Datensätzen zu trainieren?",
        "options": [
          "Sie brauchen gelabelte Daten",
          "Jedes Wort wartet auf das vorige, sodass die Arbeit nicht auf viele GPU-Kerne verteilt werden kann",
          "Sie können keine Gradienten nutzen",
          "Sie funktionieren nur bei kurzen Wörtern"
        ],
        "why": "Sequentielle Schritte können nicht gleichzeitig laufen. Attention verarbeitet alle Positionen parallel – darum konnten Transformer skalieren."
      }
    ]
  }
});
