// Deutsch: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "memory-math": {
    "title": "Speicher-Mathe: warum GPUs warten",
    "summary": "Ana chattet mit einem 7B-Modell auf einer H100: Jedes Token streamt alle 14 GB Gewichte aus dem Speicher, sodass eine Nutzerin maximal ~240 Tokens/s bekommt – und Batching diesen Lesevorgang teilt.",
    "nodes": {
      "hbm": {
        "label": "GPU-Speicher",
        "sub": "80 GB · 14 GB Gewichte",
        "tag": "HBM"
      },
      "cores": {
        "label": "GPU-Kerne",
        "sub": "rechnen"
      },
      "ana": {
        "label": "Ana",
        "sub": "wartet auf jedes Token"
      },
      "others": {
        "label": "15 weitere Nutzer",
        "sub": "chatten gleichzeitig"
      }
    },
    "edges": {
      "h-c": "3,35 TB/s",
      "c-a": "Token",
      "c-o": "15 Tokens"
    },
    "steps": [
      {
        "title": "Das Modell lebt im GPU-Speicher",
        "text": [
          "Ana chattet mit dem 7B-Modell auf einer H100. Seine 7 Milliarden Gewichte, je 2 Bytes, füllen 14 GB der 80 GB der GPU.",
          "Dieser schnelle Speicher neben dem Chip ist <b>HBM</b> (High-Bandwidth Memory). Die Kerne können nur rechnen, was er ihnen schickt."
        ],
        "metrics": [
          {
            "label": "Gewichte",
            "value": "14 GB"
          },
          {
            "label": "GPU-Speicher",
            "value": "80 GB"
          }
        ]
      },
      {
        "title": "Jedes Token liest jedes Gewicht",
        "text": [
          "Für ein Token laufen alle 32 Schichten, also müssen alle 14 GB Gewichte einmal zu den Kernen wandern.",
          "Die <b>Speicherbandbreite</b> der H100 liegt bei 3,35 TB/s. 14 GB ÷ 3,35 TB/s ≈ 4,2 ms – allein fürs Bewegen der Zahlen."
        ],
        "metrics": [
          {
            "label": "Bandbreite",
            "value": "3,35 TB/s"
          },
          {
            "label": "Lesezeit",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "14 GB"
        ]
      },
      {
        "title": "Das Rechnen ist der schnelle Teil",
        "text": [
          "Die Arithmetik braucht etwa 2 Operationen pro Gewicht: 14 Milliarden pro Token. Bei rund 1.000 Billionen Operationen pro Sekunde dauert das etwa 0,014 ms.",
          "Die Kerne warten also über 99 % der Zeit auf Daten. Generierung ist <b>speicherbegrenzt</b> (memory-bound)."
        ],
        "takeaway": "Für eine Nutzerin kostet das Bewegen der Gewichte ~300× mehr Zeit als das Rechnen.",
        "subs": {
          "cores": "Leerlauf, wartet"
        },
        "metrics": [
          {
            "label": "Rechnen",
            "value": "≈ 0,014 ms"
          },
          {
            "label": "Speicher",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "lädt noch…"
        ]
      },
      {
        "title": "Ein Tempolimit für eine Nutzerin",
        "text": [
          "Ein Token alle 4,2 ms heißt höchstens etwa 240 Tokens pro Sekunde für Ana, egal wie schnell die Kerne sind.",
          "Diese Token-für-Token-Phase heißt <b>Decode</b>. Echte Server bleiben unter dem Limit, aber das Limit setzt Bandbreite ÷ Modellgröße."
        ],
        "subs": {
          "cores": "rechnen",
          "ana": "≤ 240 Tokens/s"
        },
        "metrics": [
          {
            "label": "Pro Token",
            "value": "≈ 4,2 ms"
          },
          {
            "label": "Max. Tempo",
            "value": "≈ 240 Tok/s"
          }
        ],
        "flows": [
          "14 GB",
          "1 Token"
        ]
      },
      {
        "title": "Batching teilt den Lesevorgang",
        "text": [
          "Bediene 16 Nutzer zugleich: Die Gewichte werden einmal gelesen und für 16 Tokens genutzt. Das Rechnen steigt auf etwa 0,22 ms, noch weit unter 4,2 ms.",
          "Mit <b>Batching</b> behält jeder Nutzer ~240 Tokens/s, und die GPU schafft insgesamt etwa 3.800 Tokens/s. Siehe <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/kv-cache-continuous-batching\">KV-Cache und Continuous Batching</a>."
        ],
        "takeaway": "Einmal Gewichte lesen, viele Tokens: Darum bündeln Server Anfragen in Batches.",
        "subs": {
          "cores": "aktiv für 16 Nutzer"
        },
        "metrics": [
          {
            "label": "Nutzer",
            "value": "16"
          },
          {
            "label": "Gesamt",
            "value": "≈ 3.800 Tok/s"
          }
        ],
        "flows": [
          "14 GB, einmal",
          "1 Token",
          "15 Tokens"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dasselbe 7B-Modell wird auf 4 Bit pro Gewicht geschrumpft (3,5 GB) auf derselben H100. Ungefähr wie lange dauert ein Token für eine einzelne Nutzerin?",
        "options": [
          "≈ 4,2 ms",
          "≈ 1 ms",
          "≈ 17 ms",
          "≈ 0,01 ms"
        ],
        "why": "Decode-Zeit ≈ gelesene Bytes ÷ Bandbreite: 3,5 GB ÷ 3,35 TB/s ≈ 1 ms, also bis zu ~950 Tokens/s."
      },
      {
        "q": "Ein Team kauft eine GPU mit doppelter Rechenleistung, aber gleicher Speicherbandbreite. Was passiert mit den Tokens pro Sekunde eines einzelnen Nutzers?",
        "options": [
          "Sie verdoppeln sich ungefähr",
          "Sie ändern sich kaum",
          "Sie halbieren sich"
        ],
        "why": "Single-User-Decode ist speicherbegrenzt: Die Kerne warten ohnehin auf Gewichte, sodass schnelleres Rechnen nicht hilft."
      }
    ]
  },
  "quantization-int8-int4": {
    "title": "Weniger Bits pro Gewicht",
    "summary": "Eine Zeile der 7B-Gewichte wird auf 8 und dann 4 Bit gerundet: Das Modell schrumpft von 14 GB auf 7 GB auf 3,5 GB – bis ein Ausreißer-Gewicht die Rundung sprengt.",
    "nodes": {
      "row": {
        "label": "16-Bit-Gewichte",
        "sub": "0,12 · −0,53 · 0,98 · −0,06"
      },
      "scale": {
        "label": "Skala",
        "sub": "0,98 ÷ 127 ≈ 0,0077"
      },
      "q8": {
        "label": "8-Bit-Ganzzahlen",
        "sub": "16 · −69 · 127 · −8"
      },
      "rebuilt": {
        "label": "Rekonstruiert",
        "sub": "0,123 · −0,532 · 0,980 · −0,062"
      },
      "q4": {
        "label": "4-Bit-Ganzzahlen",
        "sub": "1 · −4 · 7 · 0"
      },
      "fix": {
        "label": "Lösungen",
        "sub": "kleine Gruppen · GPTQ · AWQ"
      }
    },
    "edges": {
      "r-s": "÷ Skala",
      "s-8": "runden",
      "8-r": "× Skala",
      "s-4": "runden",
      "4-r": "× Skala"
    },
    "steps": [
      {
        "title": "Jedes Gewicht hat heute 16 Bit",
        "text": [
          "Hier sind 4 der 7 Milliarden Gewichte des 7B-Modells. Jedes liegt in 16 Bit (2 Bytes), also ist das Modell 14 GB groß.",
          "Die Bitzahl pro Gewicht ist seine <b>Präzision</b>. Weniger Bits: kleinere Datei und weniger Bytes pro Token zu lesen."
        ],
        "metrics": [
          {
            "label": "Bits / Gewicht",
            "value": "16"
          },
          {
            "label": "Modellgröße",
            "value": "14 GB"
          }
        ]
      },
      {
        "title": "Auf 8-Bit-Stufen abbilden",
        "text": [
          "8 Bit geben 256 Stufen; wir nutzen −127 bis 127. Wähle eine <b>Skala</b>, sodass das größte Gewicht auf 127 landet: 0,98 ÷ 127 ≈ 0,0077.",
          "Teile jedes Gewicht durch die Skala und runde: 16, −69, 127, −8. Speichere diese Ganzzahlen plus die eine Skala."
        ],
        "metrics": [
          {
            "label": "Stufen",
            "value": "256"
          },
          {
            "label": "Skala",
            "value": "0,0077"
          }
        ],
        "flows": [
          "0,12 ÷ 0,0077",
          "15,6 → 16"
        ]
      },
      {
        "title": "Beim Rechnen zurückmultiplizieren",
        "text": [
          "Zur Laufzeit multipliziere jede Ganzzahl mit der Skala, um zu <b>dequantisieren</b>: 0,123, −0,532, 0,980, −0,062. Jeder Fehler liegt unter 0,004.",
          "Das Modell braucht nun 7 GB und antwortet fast exakt wie zuvor."
        ],
        "metrics": [
          {
            "label": "Max. Fehler",
            "value": "< 0,004"
          },
          {
            "label": "Modellgröße",
            "value": "7 GB"
          }
        ],
        "flows": [
          "16 × 0,0077"
        ]
      },
      {
        "title": "Runter auf 4 Bit",
        "text": [
          "<b>4-Bit</b> hat nur 16 Stufen (−8 bis 7). Skala = 0,98 ÷ 7 = 0,14, und die Zeile wird zu 1, −4, 7, 0.",
          "Rekonstruiert: 0,14, −0,56, 0,98, 0. Fehler steigen auf 0,06, aber das Modell hat 3,5 GB und verliert meist nur wenig Genauigkeit."
        ],
        "subs": {
          "scale": "0,98 ÷ 7 = 0,14",
          "rebuilt": "0,14 · −0,56 · 0,98 · 0"
        },
        "metrics": [
          {
            "label": "Stufen",
            "value": "16"
          },
          {
            "label": "Max. Fehler",
            "value": "0,06"
          },
          {
            "label": "Modellgröße",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "÷ 0,14, runden",
          "× 0,14"
        ]
      },
      {
        "title": "Ein Ausreißer ruiniert die Zeile",
        "text": [
          "Angenommen, das dritte Gewicht ist 9,8 – zehnmal so groß. Echte Modelle haben wenige solche <b>Ausreißer</b>, und sie sind wichtig.",
          "Die Skala springt auf 9,8 ÷ 7 = 1,4, und 0,12, −0,53 und −0,06 runden alle auf 0. Drei Gewichte sind einfach weg."
        ],
        "takeaway": "Ein einziges großes Gewicht bestimmt die Skala, und kleine Gewichte runden auf null.",
        "subs": {
          "row": "0,12 · −0,53 · 9,8 · −0,06",
          "scale": "9,8 ÷ 7 = 1,4",
          "q4": "0 · 0 · 7 · 0",
          "rebuilt": "0 · 0 · 9,8 · 0"
        },
        "metrics": [
          {
            "label": "Skala",
            "value": "1,4"
          },
          {
            "label": "Verloren",
            "value": "3 von 4"
          }
        ],
        "flows": [
          "9,8!",
          "0 · 0 · 7 · 0"
        ]
      },
      {
        "title": "Ausreißer in den Griff bekommen",
        "text": [
          "Lösung: Gib jeder kleinen Gruppe von Gewichten (etwa 128) eine eigene Skala, sodass ein Ausreißer nur seine Gruppe verdirbt.",
          "Methoden wie <b>GPTQ</b> und AWQ gehen weiter: Sie schützen die wichtigsten Gewichte und korrigieren Rundungsfehler unterwegs. Gruppenskalen stecken hinter den 4-Bit-Formaten von llama.cpp."
        ],
        "takeaway": "Halbe Bits, halber Speicher, halbe Lesezeit pro Token.",
        "subs": {
          "row": "0,12 · −0,53 · 0,98 · −0,06",
          "scale": "eine pro 128 Gewichte",
          "q4": "1 · −4 · 7 · 0",
          "rebuilt": "0,14 · −0,56 · 0,98 · 0"
        },
        "metrics": [
          {
            "label": "16-Bit",
            "value": "14 GB"
          },
          {
            "label": "8-Bit",
            "value": "7 GB"
          },
          {
            "label": "4-Bit",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "Gruppenskala"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein 13B-Modell ist in 16 Bit gespeichert. Etwa wie viel Speicher brauchen seine Gewichte bei 4 Bit?",
        "options": [
          "26 GB",
          "13 GB",
          "6,5 GB",
          "3,25 GB"
        ],
        "why": "13 Milliarden × 0,5 Bytes = 6,5 GB. Bei 16 Bit wären es 26 GB, bei 8 Bit 13 GB."
      },
      {
        "q": "Eine Gruppe Gewichte wird auf 4 Bit quantisiert und fast alle werden zu 0. Was ist die wahrscheinlichste Ursache?",
        "options": [
          "Die Gewichte waren schon vorher alle null",
          "Ein sehr großes Gewicht bestimmte die Skala, sodass die kleinen auf null rundeten",
          "4 Bit können nur null und eins speichern"
        ],
        "why": "Die Skala richtet sich nach dem größten Betrag. Ein Ausreißer macht jede Stufe so grob, dass normale Gewichte verschwinden; kleinere Gruppen oder ausreißerbewusste Methoden beheben das."
      }
    ]
  },
  "speculative-decoding": {
    "title": "Ein kleines Modell entwirft, das große prüft",
    "summary": "Ein winziges Draft-Modell rät 4 Tokens von Anas Antwort; das 7B-Modell prüft alle 4 in einem Lauf, behält 3 und korrigiert das 4.: 4 Tokens in 5,4 ms statt 16,8 ms.",
    "nodes": {
      "draft": {
        "label": "Draft-Modell",
        "sub": "0,5B · 0,3 ms / Token"
      },
      "big": {
        "label": "7B-Modell",
        "sub": "14 GB · 4,2 ms / Lauf"
      },
      "guess": {
        "label": "Entwurf",
        "sub": "Paris · . · It · has"
      },
      "check": {
        "label": "Prüfung",
        "sub": "ein Lauf, 4 Positionen"
      },
      "out": {
        "label": "Anas Antwort",
        "sub": "…France is"
      }
    },
    "edges": {
      "b-o": "1 Token",
      "g-b": "alle 4 zugleich",
      "b-c": "vergleichen",
      "c-o": "behalten"
    },
    "steps": [
      {
        "title": "Ein langsamer Durchlauf pro Token",
        "text": [
          "Anas Antwort wird vom 7B-Modell geschrieben. Jeder Durchlauf liest alle 14 GB Gewichte und liefert ein Token: etwa 4,2 ms.",
          "Diese Eins-nach-dem-anderen-Schleife ist <b>autoregressives Decoding</b>. Vier Tokens brauchen 4 Durchläufe: 16,8 ms."
        ],
        "metrics": [
          {
            "label": "Pro Token",
            "value": "4,2 ms"
          },
          {
            "label": "4 Tokens",
            "value": "16,8 ms"
          }
        ],
        "flows": [
          "Paris"
        ]
      },
      {
        "title": "Ein winziges Modell rät voraus",
        "text": [
          "Ein <b>Draft-Modell</b>, hier 0,5B Parameter (1 GB), eilt voraus und rät die nächsten 4 Tokens: \" Paris\", \".\", \" It\", \" has\".",
          "Es ist viel weniger klug, aber 14-mal kleiner: 4 Tipps dauern etwa 1,2 ms."
        ],
        "metrics": [
          {
            "label": "Entwurfszeit",
            "value": "4 × 0,3 = 1,2 ms"
          }
        ],
        "flows": [
          "Paris . It has"
        ]
      },
      {
        "title": "Das große Modell prüft alle 4 auf einmal",
        "text": [
          "Das 7B-Modell liest die 4 Tipps in einem einzigen Lauf und berechnet an jeder Position das Token, das es selbst gewählt hätte.",
          "Decoding ist speicherbegrenzt, also kostet das Prüfen von 4 Positionen etwa dieselben 4,2 ms wie das Erzeugen von 1. Das ist <b>Verifikation</b>."
        ],
        "metrics": [
          {
            "label": "Große Läufe",
            "value": "1"
          },
          {
            "label": "Zeit",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "4 Tokens",
          "Paris . It is"
        ]
      },
      {
        "title": "Behalten, worüber sich beide einig sind",
        "text": [
          "Beide Modelle sind sich bei \" Paris\", \".\" und \" It\" einig. An der 4. Position will das 7B-Modell \" is\", nicht \" has\".",
          "Behalte das <b>akzeptierte Präfix</b> (3 Tokens), verwirf \" has\" und hänge das eigene \" is\" des 7B-Modells an. Dieser Lauf lieferte 4 Tokens."
        ],
        "subs": {
          "check": "✓ ✓ ✓ ✗ → \" is\"",
          "out": "…France is Paris. It is"
        },
        "metrics": [
          {
            "label": "Akzeptiert",
            "value": "3 von 4"
          },
          {
            "label": "Gewonnene Tokens",
            "value": "4"
          }
        ],
        "flows": [
          "Paris . It is"
        ]
      },
      {
        "title": "Gleiche Antwort, dreimal schneller",
        "text": [
          "4 Tokens dauerten 1,2 + 4,2 = 5,4 ms statt 16,8 ms, etwa 3× schneller. Jedes behaltene Token wählte das 7B-Modell, also ist der Text derselbe wie ohne Entwurf (bei Sampling: dieselbe Verteilung).",
          "Das ist <b>Speculative Decoding</b>. Es lohnt sich, wenn der Entwurf gut rät; falsche Tipps kosten nur den kleinen Preis des Entwurfs."
        ],
        "takeaway": "Billig raten, in einem großen Lauf prüfen, das übereinstimmende Präfix behalten.",
        "metrics": [
          {
            "label": "Vorher",
            "value": "16,8 ms"
          },
          {
            "label": "Nachher",
            "value": "5,4 ms"
          },
          {
            "label": "Tempo",
            "value": "≈ 3×"
          }
        ],
        "flows": [
          "raten",
          "prüfen",
          "vergleichen",
          "+4 Tokens"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Das Draft-Modell liegt fast jedes Mal schon beim allerersten Token falsch. Was passiert?",
        "options": [
          "Die Ausgabe wird schlechter, weil Draft-Tokens durchrutschen",
          "Die Ausgabe bleibt gleich, aber es gibt kaum oder keinen Geschwindigkeitsgewinn",
          "Das große Modell wird übersprungen, um Zeit zu sparen"
        ],
        "why": "Nur Tokens, denen das große Modell zustimmt, werden behalten – die Qualität ändert sich nie. Bei wenigen Treffern liefert jeder große Lauf weiter etwa ein Token plus Draft-Kosten."
      },
      {
        "q": "Warum kann das 7B-Modell 4 Draft-Tokens zum ungefähren Preis von 1 generierten Token prüfen?",
        "options": [
          "Es überspringt beim Prüfen die Hälfte seiner Schichten",
          "Ein Lauf wird vom Lesen der Gewichte begrenzt, und ein Lesevorgang bedient alle 4 Positionen",
          "Das Draft-Modell übernimmt die Prüfung",
          "Das Prüfen nutzt eine kleinere Kopie der Gewichte"
        ],
        "why": "Decode ist speicherbegrenzt: Das Laden von 14 GB dominiert. Einmal geladen, kosten 4 Positionen statt 1 kaum extra Zeit."
      }
    ]
  }
});
