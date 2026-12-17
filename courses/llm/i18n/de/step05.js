// Deutsch: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "web-data-cleaning": {
    "title": "Vom Web zu Trainingsdaten",
    "summary": "Das Labor crawlt 100 Webseiten und behält etwa 15: Sprach-, Qualitäts- und Duplikatfilter werfen den Großteil des Webs weg, bevor ein einziges Token trainiert wird.",
    "nodes": {
      "web": {
        "label": "Web-Crawl",
        "sub": "100 Seiten"
      },
      "ext": {
        "label": "Extraktion",
        "sub": "HTML → Text"
      },
      "lang": {
        "label": "Sprache",
        "sub": "Englisch behalten"
      },
      "qual": {
        "label": "Qualität",
        "sub": "Regeln + Klassifikator"
      },
      "dedup": {
        "label": "Dedup",
        "sub": "Kopien raus"
      },
      "pii": {
        "label": "Persönliche Daten",
        "sub": "E-Mails, IPs"
      },
      "tok": {
        "label": "Tokenisieren",
        "sub": "Text → IDs"
      },
      "out": {
        "label": "Trainingsdaten",
        "sub": "15 Seiten übrig"
      },
      "bin": {
        "label": "Aussortiert",
        "sub": "0 Seiten"
      }
    },
    "edges": {
      "q-d": "30 Seiten"
    },
    "steps": [
      {
        "title": "Crawlen, dann HTML entfernen",
        "text": [
          "Das Labor startet mit einem <b>Web-Crawl</b> wie Common Crawl, Milliarden Seiten als rohes HTML. Verfolge 100 davon (Beispielzahlen).",
          "Zuerst wird der Text extrahiert: Menüs, Werbung, Skripte und Fußzeilen fliegen raus."
        ],
        "metrics": [
          {
            "label": "Seiten",
            "value": "100"
          }
        ],
        "flows": [
          "100 Seiten"
        ]
      },
      {
        "title": "Die richtigen Sprachen behalten",
        "text": [
          "Ein schneller <b>Sprachdetektor</b> markiert jede Seite. Für ein primär englisches Modell sind 45 der 100 Seiten andere Sprachen und werden aussortiert."
        ],
        "subs": {
          "lang": "55 Englisch",
          "bin": "45 Seiten"
        },
        "metrics": [
          {
            "label": "Seiten übrig",
            "value": "55"
          }
        ],
        "flows": [
          "100",
          "45 andere"
        ]
      },
      {
        "title": "Den Müll aussortieren",
        "text": [
          "Regeln und ein <b>Qualitätsklassifikator</b> entfernen Spam, Wortlisten, kaputten Text und Seiten mit fast nur Standardbausteinen. Weitere 25 Seiten fliegen raus.",
          "FineWeb zeigte, dass dieser Schritt zu den größten Hebeln für die Modellqualität zählt."
        ],
        "subs": {
          "qual": "30 gute Seiten",
          "bin": "70 Seiten"
        },
        "metrics": [
          {
            "label": "Seiten übrig",
            "value": "30"
          }
        ],
        "flows": [
          "55",
          "25 Müll"
        ]
      },
      {
        "title": "Fast-Duplikate entfernen",
        "text": [
          "Derselbe Artikel, dieselbe Lizenz oder Produktseite steht auf Tausenden Websites. <b>Near-Duplicate</b>-Erkennung (MinHash) behält eine Kopie. Hier ist die Hälfte der 30 Seiten doppelt.",
          "Wiederholter Text verschwendet Rechenzeit und wird Wort für Wort auswendig gelernt."
        ],
        "subs": {
          "dedup": "15 einmalige Seiten",
          "bin": "85 Seiten"
        },
        "metrics": [
          {
            "label": "Seiten übrig",
            "value": "15"
          },
          {
            "label": "Aussortiert",
            "value": "85"
          }
        ],
        "flows": [
          "30",
          "15 Kopien"
        ]
      },
      {
        "title": "Persönliche Daten maskieren",
        "text": [
          "Seiten können E-Mail- und IP-Adressen enthalten. Diese <b>PII</b> (personenbezogene Daten) werden durch Platzhalter ersetzt, damit das Modell sie nicht lernt und wiedergibt."
        ],
        "flows": [
          "15"
        ],
        "callout": "ana@example.com → [EMAIL]"
      },
      {
        "title": "Tokenisieren, im Web-Maßstab",
        "text": [
          "Zuletzt wird der Text zu Token-IDs. In echt ist das <b>FineWeb</b>: 96 Common-Crawl-Snapshots gefiltert auf etwa 15 Billionen Tokens – dieselbe Größenordnung wie Llama 3 mit ~15 Billionen."
        ],
        "takeaway": "Der Großteil des Webs fliegt raus. Was bleibt, ist sauberer, nicht nur kleiner.",
        "metrics": [
          {
            "label": "Behalten",
            "value": "15 von 100"
          },
          {
            "label": "FineWeb",
            "value": "~15 Bio. Tokens"
          }
        ],
        "flows": [
          "Text",
          "Token-IDs"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Kochrezept wurde auf 2.000 Websites im Crawl kopiert. Warum entfernt man alle bis auf eine Kopie?",
        "options": [
          "Rezepte sind in Trainingsdaten nicht erlaubt",
          "Das Modell würde 2.000-mal Rechenzeit darauf verwenden und es eher Wort für Wort auswendig lernen",
          "Duplikate machen den Tokenizer langsamer"
        ],
        "why": "Deduplizierung spart Rechenzeit und verringert Auswendiglernen; denselben Text einmal zu sehen lehrt fast so viel wie 2.000-mal."
      },
      {
        "q": "Labor A trainiert auf 2 Billionen ungefilterten Tokens; Labor B auf 1 Billion gut gefilterten Tokens bei gleicher Rechenzeit. Wer schneidet meist besser ab?",
        "options": [
          "Labor A: Mehr Daten gewinnen immer",
          "Labor B: Qualitätsfilterung schlägt meist rohe Größe",
          "Beide schneiden gleich ab"
        ],
        "why": "Datensätze wie FineWeb zeigen, dass sorgfältiges Filtern und Deduplizieren die Benchmark-Werte bei gleichem Trainingsbudget anheben."
      }
    ]
  },
  "next-token-loss": {
    "title": "Die einzige Aufgabe: nächstes Token raten",
    "summary": "Jedes nächste Token in \"The capital of France is Paris\" ist ein Test, bewertet mit −ln der Wahrscheinlichkeit des Modells: 4,6 bei 0,01 und 0,08 bei 0,92.",
    "nodes": {
      "text": {
        "label": "Trainingstext",
        "sub": "\"The capital of France is Paris\""
      },
      "model": {
        "label": "7B-Modell",
        "sub": "im Training"
      },
      "pred": {
        "label": "Tipp nach \" is\"",
        "sub": "p(\" Paris\") = ?"
      },
      "loss": {
        "label": "Loss",
        "sub": "−ln p(wahres Token)"
      },
      "all": {
        "label": "Ein Text, 5 Tests",
        "sub": "The→capital · capital→of · of→France · France→is · is→Paris"
      }
    },
    "edges": {
      "t-m": "liest",
      "m-p": "rät",
      "p-l": "bewerten",
      "l-m": "Gradient"
    },
    "steps": [
      {
        "title": "Nächstes Wort verdecken, dann raten",
        "text": [
          "Pre-Training hat eine einzige Aufgabe: <b>Next-Token-Vorhersage</b>. Das Modell liest \"The capital of France is\" und muss jedem der 32.000 Tokens eine Wahrscheinlichkeit geben.",
          "Der Text selbst enthält die Antwort: \" Paris\". Keine Labels nötig."
        ],
        "metrics": [
          {
            "label": "Optionen",
            "value": "32.000"
          },
          {
            "label": "Wahre Antwort",
            "value": "\" Paris\""
          }
        ],
        "flows": [
          "5 Tokens",
          "32.000 Wahrsch."
        ]
      },
      {
        "title": "Am Anfang: 0,01 für die richtige Antwort",
        "text": [
          "Früh im Training gibt das Modell \" Paris\" nur 0,01. Der <b>Loss</b> ist −ln der Wahrscheinlichkeit des wahren Tokens: −ln 0,01 ≈ 4,6.",
          "Wenig Wahrscheinlichkeit auf der richtigen Antwort heißt großer Loss."
        ],
        "subs": {
          "pred": "p(\" Paris\") = 0,01",
          "loss": "−ln 0,01 ≈ 4,6"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,01"
          },
          {
            "label": "Loss",
            "value": "4,6"
          }
        ],
        "flows": [
          "p = 0,01"
        ]
      },
      {
        "title": "Jedes Gewicht schubsen",
        "text": [
          "Backpropagation findet den <b>Gradienten</b>: wie sich jedes der 7 Milliarden Gewichte bewegen soll, damit \" Paris\" etwas wahrscheinlicher wird. Ein kleiner Schritt wird gemacht.",
          "Jedes Gewicht bewegt sich winzig; kein einzelnes Gewicht „speichert“ die Antwort."
        ],
        "subs": {
          "model": "Gewichte geschubst"
        },
        "flows": [
          "7B Gewichte schubsen"
        ]
      },
      {
        "title": "Später: 0,92 und ein kleiner Loss",
        "text": [
          "Nach vielen solchen <b>Trainingsschritten</b> auf vielen Texten gibt das Modell \" Paris\" 0,92. Jetzt ist der Loss −ln 0,92 ≈ 0,08.",
          "Der Loss erreicht nur 0, wenn das Modell sicher und richtig liegt – also drückt es weiter Richtung wahres Token."
        ],
        "subs": {
          "pred": "p(\" Paris\") = 0,92",
          "loss": "−ln 0,92 ≈ 0,08",
          "model": "im Training"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          },
          {
            "label": "Loss",
            "value": "0,08"
          }
        ],
        "flows": [
          "\" Paris\" 0,92",
          "p = 0,92"
        ]
      },
      {
        "title": "Jede Position ist ein Test",
        "text": [
          "Derselbe Durchlauf bewertet jede Position zugleich: 6 Tokens ergeben 5 Tipps, alle gleich benotet. Die kausale Maske verhindert, dass ein Tipp seine Antwort sieht.",
          "Das ist <b>Self-Supervised Learning</b>: Der Text benotet sich selbst."
        ],
        "metrics": [
          {
            "label": "Tests pro Lauf",
            "value": "5"
          }
        ],
        "flows": [
          "6 Tokens"
        ]
      },
      {
        "title": "Billionen winziger Tests",
        "text": [
          "Llama 2 7B sah 2 Billionen Tokens, also rund 2 Billionen solcher Tests. Der mittlere Loss eines Batches bildet die <b>Trainingskurve</b>, die das Labor fallen sieht."
        ],
        "takeaway": "Pre-Training ist eine einzige Frage, Billionen Mal gestellt: Was kommt als Nächstes?",
        "subs": {
          "loss": "Batch-Schnitt"
        },
        "metrics": [
          {
            "label": "Gesehene Tokens",
            "value": "2 Billionen"
          },
          {
            "label": "Aufgabe",
            "value": "nächstes Token"
          }
        ],
        "flows": [
          "Batch",
          "Update"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Das Modell gibt dem wahren nächsten Token die Wahrscheinlichkeit 0,5. Wie hoch ist der Loss an dieser Position (natürlicher Logarithmus)?",
        "options": [
          "0,5",
          "etwa 0,69",
          "1,0",
          "etwa 4,6"
        ],
        "why": "Loss = −ln p(wahr) = −ln 0,5 ≈ 0,69. Er ist nur bei p = 1 gleich 0 und steigt schnell, wenn p sinkt (4,6 bei 0,01)."
      },
      {
        "q": "Ein Trainingsdokument hat 1.000 Tokens. Wie viele Next-Token-Tipps bewertet ein Forward Pass?",
        "options": [
          "1",
          "999",
          "1.000 × 1.000"
        ],
        "why": "Jede Position außer der letzten sagt das nächste Token voraus, alle parallel dank der kausalen Maske."
      }
    ]
  },
  "scaling-laws": {
    "title": "Größer, mehr Daten, mehr Rechenleistung",
    "summary": "Der Loss sinkt vorhersagbar mit Größe, Daten und Rechenleistung: Das Labor plant einen 7B-Lauf aus kleinen Läufen und versteht, warum Llama 2 2 Billionen statt 140 Milliarden Tokens nutzte.",
    "nodes": {
      "small": {
        "label": "Kleine Läufe",
        "sub": "viel günstiger"
      },
      "law": {
        "label": "Scaling Law",
        "sub": "Loss vs. Compute"
      },
      "big": {
        "label": "Großer Lauf",
        "sub": "Loss vorhergesagt"
      },
      "n": {
        "label": "Parameter N",
        "sub": "7 Milliarden"
      },
      "d": {
        "label": "Tokens D",
        "sub": "? Tokens"
      },
      "c": {
        "label": "Compute",
        "sub": "6 × N × D FLOPs"
      },
      "rule": {
        "label": "Chinchilla-Regel",
        "sub": "~20 Tokens pro Parameter"
      }
    },
    "edges": {
      "s-l": "Kurve fitten",
      "l-b": "vorhersagen",
      "c-b": "Budget"
    },
    "steps": [
      {
        "title": "Kleine Läufe sagen den großen voraus",
        "text": [
          "Bevor es Millionen ausgibt, trainiert das Labor eine Leiter kleiner Modelle und trägt deren finalen Loss gegen die genutzte Rechenleistung auf. Die Punkte liegen auf einer glatten Kurve.",
          "Diese Kurve ist ein <b>Scaling Law</b>: Verlängere sie, und du kennst den Loss des großen Laufs, bevor er startet."
        ],
        "metrics": [
          {
            "label": "Kleine Läufe",
            "value": "viel günstiger"
          }
        ],
        "flows": [
          "Losses",
          "Prognose"
        ]
      },
      {
        "title": "Drei Regler, ein Budget",
        "text": [
          "Training kostet etwa 6 FLOPs pro Parameter pro Token: <b>Compute</b> ≈ 6 × N × D. Ein 7B-Modell auf 2 Billionen Tokens braucht 6 × 7×10⁹ × 2×10¹² = 8,4×10²² Operationen.",
          "Mehr Parameter oder mehr Tokens senken beide den Loss – und kosten beide Rechenleistung."
        ],
        "subs": {
          "d": "2 Billionen"
        },
        "metrics": [
          {
            "label": "N",
            "value": "7 Milliarden"
          },
          {
            "label": "D",
            "value": "2 Billionen"
          },
          {
            "label": "Compute",
            "value": "8,4×10²² FLOPs"
          }
        ],
        "flows": [
          "7 Mrd.",
          "2 Bio.",
          "8,4×10²² FLOPs"
        ]
      },
      {
        "title": "Die compute-optimale Balance",
        "text": [
          "Für ein festes Budget fand DeepMinds Chinchilla-Studie den tiefsten Loss bei etwa 20 Trainingstokens pro Parameter. Diese Balance heißt <b>compute-optimal</b>.",
          "Für 7 Milliarden Parameter: 7 Mrd. × 20 = 140 Milliarden Tokens."
        ],
        "subs": {
          "d": "140 Mrd., optimal"
        },
        "metrics": [
          {
            "label": "Tokens / Parameter",
            "value": "20"
          },
          {
            "label": "Optimales D",
            "value": "140 Mrd."
          }
        ],
        "callout": "7 Mrd. × 20 = 140 Mrd. Tokens"
      },
      {
        "title": "Llama 2 trainierte bewusst 14× darüber",
        "text": [
          "Llama 2 7B sah 2 Billionen Tokens, etwa 14× das 140-Milliarden-„Optimum“ (≈ 286 pro Parameter). Das Training kostet mehr, liefert aber ein besseres Modell bei gleicher kleiner Größe.",
          "Ein kleines Modell läuft günstig für Millionen Nutzer: <b>Inferenzkosten</b> wiegen schwerer als Trainingskosten."
        ],
        "subs": {
          "d": "2 Bio., 14× mehr",
          "big": "Llama 2 7B"
        },
        "metrics": [
          {
            "label": "Optimal",
            "value": "140 Mrd."
          },
          {
            "label": "Llama 2",
            "value": "2 Bio."
          },
          {
            "label": "Faktor",
            "value": "≈ 14×"
          }
        ],
        "flows": [
          "2 Bio.",
          "besseres 7B"
        ]
      },
      {
        "title": "Glatt, aber jeder Schritt kostet 10× mehr",
        "text": [
          "Die Kurve ist ein Potenzgesetz: Jede Verzehnfachung der Rechenleistung senkt den Loss um etwa denselben Bruchteil, sodass jeder Gewinn kleiner ist als der letzte und 10× mehr kostet. Das ist <b>abnehmender Grenzertrag</b> – und darum laufen Frontier-Trainings wochenlang auf Tausenden GPUs."
        ],
        "takeaway": "Der Loss ist aus N, D und Compute vorhersagbar – so planen Labore große Läufe aus kleinen.",
        "subs": {
          "law": "Potenzgesetz"
        },
        "flows": [
          "10× Compute",
          "kleinerer Gewinn"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Nach der Regel ~20 Tokens pro Parameter: Etwa wie viele Tokens sind compute-optimal für ein 70B-Modell?",
        "options": [
          "140 Milliarden",
          "1,4 Billionen",
          "14 Billionen",
          "70 Milliarden"
        ],
        "why": "70 Milliarden × 20 = 1,4 Billionen Tokens. (Chinchilla selbst war ein 70B-Modell, trainiert auf 1,4 Billionen.)"
      },
      {
        "q": "Warum trainiert ein Labor ein 7B-Modell auf 2 Billionen Tokens, weit über die compute-optimalen 140 Milliarden hinaus?",
        "options": [
          "Weil die Regel für kleine Modelle nicht gilt",
          "Um ein besseres Modell in einer Größe zu bekommen, die im Betrieb günstig bleibt",
          "Weil mehr Tokens das Training billiger machen"
        ],
        "why": "Compute-optimal minimiert nur die Trainingskosten. Nutzen Millionen das Modell, zahlt sich extra Training auf einem kleinen Modell durch günstigere Inferenz aus."
      }
    ]
  },
  "training-across-gpus": {
    "title": "Training auf GPUs aufteilen",
    "summary": "Das Training des 7B-Modells braucht 112 GB und 8,4×10²² Operationen: zu groß und zu langsam für eine GPU, also teilt das Labor Matrizen, Schichten und Daten auf 1.024 GPUs auf.",
    "nodes": {
      "batch": {
        "label": "Trainingsdaten",
        "sub": "2 Billionen Tokens"
      },
      "one": {
        "label": "Eine H100",
        "sub": "80 GB Speicher"
      },
      "s1": {
        "label": "Server 1",
        "sub": "8 GPUs teilen jede Matrix"
      },
      "s2": {
        "label": "Server 2",
        "sub": "Schichten 9–16"
      },
      "s3": {
        "label": "Server 3",
        "sub": "Schichten 17–24"
      },
      "s4": {
        "label": "Server 4",
        "sub": "Schichten 25–32"
      },
      "copies": {
        "label": "Kopien 2–32",
        "sub": "selbes Modell, andere Daten"
      },
      "ar": {
        "label": "Gradienten mitteln",
        "sub": "All-Reduce"
      }
    },
    "edges": {
      "4-a": "Gradienten",
      "c-a": "Gradienten"
    },
    "steps": [
      {
        "title": "Eine GPU: zu klein, zu langsam",
        "text": [
          "Training braucht etwa 16 Bytes pro Parameter (Gewichte, Gradienten, Optimizer-Zustand): 7 Mrd. × 16 = 112 GB. Eine H100 hat 80 GB, also <b>passt das Modell nicht</b>.",
          "Und 8,4×10²² Operationen bei angenommenen 400 Billionen pro Sekunde (etwa 40 % der ~1.000 Billionen Spitze einer H100) würden auf einer GPU rund 6,7 Jahre dauern."
        ],
        "metrics": [
          {
            "label": "Bedarf",
            "value": "112 GB"
          },
          {
            "label": "H100",
            "value": "80 GB"
          },
          {
            "label": "Eine GPU",
            "value": "≈ 6,7 Jahre"
          }
        ],
        "flows": [
          "112 GB"
        ]
      },
      {
        "title": "Jede Matrix teilen: Tensor Parallel",
        "text": [
          "<b>Tensor-Parallelismus</b> schneidet jede Gewichtsmatrix in 8 Scheiben, eine pro GPU im Server. Jede GPU rechnet ihre Scheibe, und in jeder Schicht tauschen sie Ergebnisse aus.",
          "Das braucht sehr schnelle Verbindungen und bleibt daher in einem Server. Speicher pro GPU: 112 ÷ 8 = 14 GB."
        ],
        "subs": {
          "s1": "8 GPUs · je 14 GB"
        },
        "metrics": [
          {
            "label": "GPUs",
            "value": "8"
          },
          {
            "label": "Pro GPU",
            "value": "14 GB"
          }
        ],
        "flows": [
          "Batch"
        ]
      },
      {
        "title": "Schichten teilen: Pipeline Parallel",
        "text": [
          "<b>Pipeline-Parallelismus</b> gibt jedem von 4 Servern 8 der 32 Schichten. Ein Batch wird in Mikro-Batches zerteilt, die wie am Fließband durchlaufen, damit alle 4 beschäftigt bleiben.",
          "Jede GPU hält nun 112 ÷ 32 = 3,5 GB Zustand – genug Platz für Aktivierungen."
        ],
        "subs": {
          "s1": "Schichten 1–8"
        },
        "metrics": [
          {
            "label": "GPUs",
            "value": "4 × 8 = 32"
          },
          {
            "label": "Pro GPU",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "Mikro-Batch 1",
          "Mikro-Batch 1",
          "Mikro-Batch 2",
          "Mikro-Batch 1"
        ]
      },
      {
        "title": "Alles kopieren: Data Parallel",
        "text": [
          "<b>Datenparallelismus</b> betreibt 32 Kopien dieses 32-GPU-Setups, jede auf anderen Daten. Nach jedem Schritt mitteln sie ihre Gradienten (ein All-Reduce), sodass jede Kopie dasselbe Update macht."
        ],
        "metrics": [
          {
            "label": "Kopien",
            "value": "32"
          },
          {
            "label": "Gleiches Update",
            "value": "alle Kopien"
          }
        ],
        "flows": [
          "Gradienten",
          "Gradienten"
        ]
      },
      {
        "title": "1.024 GPUs: Tage statt Jahre",
        "text": [
          "Zusammen ergibt das <b>3D-Parallelismus</b>: 8 × 4 × 32 = 1.024 GPUs. Bei idealer Skalierung: 6,7 Jahre ÷ 1.024 ≈ 2,4 Tage.",
          "Echte Läufe verlieren Zeit durch Kommunikation und ausfallende GPUs. Frontier-Modelle nutzen Tausende GPUs über Wochen."
        ],
        "takeaway": "Teile Matrizen im Server, Schichten über Server und Daten über Kopien.",
        "metrics": [
          {
            "label": "GPUs",
            "value": "1.024"
          },
          {
            "label": "Idealzeit",
            "value": "≈ 2,4 Tage"
          }
        ],
        "flows": [
          "Batch",
          "Gradienten",
          "Gradienten"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Welche Art von Parallelismus braucht die schnellsten Verbindungen und bleibt deshalb innerhalb eines Servers?",
        "options": [
          "Datenparallelismus",
          "Tensor-Parallelismus",
          "Pipeline-Parallelismus"
        ],
        "why": "Tensor-parallele GPUs tauschen Teilergebnisse in jeder Schicht aus, viele Male pro Schritt; datenparallele Kopien tauschen Gradienten nur einmal pro Schritt."
      },
      {
        "q": "Was tauschen die Kopien beim Datenparallelismus nach jedem Trainingsschritt aus?",
        "options": [
          "Ihre Trainingsdaten",
          "Ihre Gradienten, die gemittelt werden",
          "Nichts: Jede Kopie trainiert ihr eigenes Modell"
        ],
        "why": "Das Mitteln der Gradienten (All-Reduce) gibt jeder Kopie dasselbe Update, sodass sie ein identisches Modell bleiben, trainiert auf mehr Daten."
      }
    ]
  }
});
