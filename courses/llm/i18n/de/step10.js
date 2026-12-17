// Deutsch: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "benchmarks-and-contamination": {
    "title": "Benchmarks – und wie sie leaken",
    "summary": "Ein neues Modell erzielt 90 % auf einem öffentlichen Mathe-Benchmark, dann 60 % auf einer frischen Umformulierung derselben Fragen: Der Test war in die Trainingsdaten geraten.",
    "nodes": {
      "bench": {
        "label": "Mathe-Benchmark",
        "sub": "1.000 Fragen + Antworten"
      },
      "web": {
        "label": "Web-Crawl",
        "sub": "Trainingstext"
      },
      "model": {
        "label": "Neues Modell",
        "sub": "aus dem Labor"
      },
      "score": {
        "label": "Score",
        "sub": "90 % im Benchmark"
      },
      "fresh": {
        "label": "Neufassung",
        "sub": "selbes Können, neuer Text"
      }
    },
    "edges": {
      "b-m": "Fragen",
      "m-s": "benotet",
      "b-w": "online gestellt",
      "w-m": "trainiert auf",
      "f-m": "neuer Test"
    },
    "steps": [
      {
        "title": "Ein fester Test mit bekannten Antworten",
        "text": [
          "Ein <b>Benchmark</b> ist ein fester Satz Fragen mit bekannten Antworten: hier 1.000 Matheaufgaben. Jedes Labor lässt ihn laufen und erhält eine vergleichbare Zahl.",
          "Das neue Modell des Labors beantwortet sie, und ein Skript prüft jede Antwort. Es erzielt 90 % (Beispielzahlen)."
        ],
        "metrics": [
          {
            "label": "Fragen",
            "value": "1.000"
          },
          {
            "label": "Score",
            "value": "90 %"
          }
        ],
        "flows": [
          "1.000 Fragen",
          "Antworten"
        ]
      },
      {
        "title": "Der Test ist öffentlich",
        "text": [
          "Der Benchmark wurde vor Jahren veröffentlicht. Seine Fragen samt Lösungen liegen nun in Papers, GitHub-Repos und Forenbeiträgen.",
          "Alles Öffentliche landet im Web-Crawl. Das ist ein <b>Leak</b>: Die Prüfung liegt dort herum, wo die Lernenden üben."
        ],
        "subs": {
          "web": "enthält den Test"
        },
        "metrics": [
          {
            "label": "Score",
            "value": "90 %"
          }
        ],
        "flows": [
          "Frage + Lösung"
        ]
      },
      {
        "title": "Das Modell hat die Prüfung auswendig gelernt",
        "text": [
          "Das Labor vortrainiert auf diesem Crawl, sodass das Modell viele Testfragen direkt neben ihren Antworten gelesen hat.",
          "Testdaten in den Trainingsdaten sind <b>Kontamination</b>. Das Modell kann Antworten abrufen statt Aufgaben zu lösen – und der Score zeigt nicht mehr, was davon passiert."
        ],
        "subs": {
          "score": "90 %, aber warum?"
        },
        "metrics": [
          {
            "label": "Score",
            "value": "90 %?"
          }
        ],
        "flows": [
          "auswendig"
        ]
      },
      {
        "title": "Eine Neufassung zeigt die Wahrheit",
        "text": [
          "Formuliere dieselben 1.000 Aufgaben mit neuen Zahlen und neuem Wortlaut um: gleiches Können, gleicher Schwierigkeitsgrad, nie online gewesen.",
          "Auf dieser <b>Held-out</b>-Version erzielt das Modell 60 %. Dreißig Punkte des alten Scores waren Gedächtnis, nicht Mathe."
        ],
        "takeaway": "Ein starker Einbruch bei einer Neufassung heißt: Das Modell kannte den Test.",
        "subs": {
          "score": "60 % bei Neufassung"
        },
        "metrics": [
          {
            "label": "Geleakter Test",
            "value": "90 %"
          },
          {
            "label": "Frischer Test",
            "value": "60 %"
          },
          {
            "label": "Lücke",
            "value": "30 Pkt."
          }
        ],
        "flows": [
          "neue Fragen",
          "Antworten"
        ]
      },
      {
        "title": "Den Test aus dem Training heraushalten",
        "text": [
          "Labore bekämpfen das mit <b>Dekontamination</b>: Sie durchsuchen Trainingstexte nach Testfragen (langen übereinstimmenden Wortfolgen) und löschen sie.",
          "Evaluatoren halten zudem private Testsets zurück und schreiben neue Fragen nach dem Trainingsstichtag eines Modells."
        ],
        "takeaway": "Ein Benchmark misst Können nur, solange das Modell ihn nicht gesehen hat.",
        "subs": {
          "web": "Testfragen entfernt"
        },
        "labels": {
          "b-w": "rausgefiltert"
        },
        "metrics": [
          {
            "label": "Score vertrauen",
            "value": "Test ungesehen"
          }
        ],
        "flows": [
          "sauberer Text"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Modell erzielt 95 % auf einem Coding-Benchmark von 2021 und 55 % auf einem neuen vom letzten Monat auf gleichem Niveau. Was ist der wahrscheinlichste Grund?",
        "options": [
          "Der neue Benchmark ist zufällig schwerer",
          "Der Benchmark von 2021 ist in die Trainingsdaten gelangt",
          "Das Modell wurde seit 2021 schlechter",
          "Coding-Benchmarks sind immer verrauscht"
        ],
        "why": "Gleiches Können, gleiches Niveau, große Lücke: Der alte Test stand wohl im Web und in den Trainingsdaten, sodass ein Teil der 95 % Erinnerung ist."
      },
      {
        "q": "Du willst wissen, ob ein Score von 90 % echt ist. Was ist die günstigste starke Prüfung?",
        "options": [
          "Denselben Benchmark noch einmal laufen lassen",
          "Es auf einer umformulierten Version der Fragen testen, die das Modell nicht gesehen haben kann",
          "Das Modell fragen, ob es den Test gesehen hat"
        ],
        "why": "Ein erneuter Lauf wiederholt dieselbe Kontamination, und das Modell kann nicht verlässlich angeben, worauf es trainiert wurde. Eine frische, ungesehene Version misst das Können."
      }
    ]
  },
  "perplexity": {
    "title": "Perplexity: wie überrascht das Modell ist",
    "summary": "Ein Basismodell liest einen ungesehenen Text: Sein mittlerer Loss von 1,386 pro Token wird zu einer Perplexity von 4 – so unsicher wie die Wahl zwischen 4 gleichen Optionen.",
    "nodes": {
      "text": {
        "label": "Held-out-Text",
        "sub": "nie im Training gesehen"
      },
      "model": {
        "label": "Modell A",
        "sub": "Basismodell"
      },
      "probs": {
        "label": "p(wahres nächstes Token)",
        "sub": "0,5 · 0,5 · 0,125 · 0,125"
      },
      "loss": {
        "label": "Mittlerer Loss",
        "sub": "?"
      },
      "ppl": {
        "label": "Perplexity",
        "sub": "?"
      },
      "modelb": {
        "label": "Modell B",
        "sub": "Basismodell"
      },
      "note": {
        "label": "Kein Chat-Score",
        "sub": "sagt nichts über Hilfsbereitschaft"
      }
    },
    "edges": {
      "t-m": "lesen",
      "m-p": "Tipps",
      "p-l": "−ln, Schnitt",
      "l-p": "e^Loss",
      "t-b": "selber Text",
      "b-p": "Loss 1,792"
    },
    "steps": [
      {
        "title": "Jeden Tipp auf ungesehenem Text bewerten",
        "text": [
          "Gib einem Basismodell einen Text, auf dem es nie trainiert wurde, und prüfe an jeder Position, welche Wahrscheinlichkeit es dem wirklich folgenden Token gab.",
          "Hier bekommen vier Positionen 0,5, 0,5, 0,125 und 0,125. Eine niedrige Wahrscheinlichkeit heißt, das Modell wurde kalt erwischt: hohe <b>Überraschung</b>."
        ],
        "metrics": [
          {
            "label": "Positionen",
            "value": "4"
          },
          {
            "label": "Kleinstes p",
            "value": "0,125"
          }
        ],
        "flows": [
          "4 Tokens",
          "p = 0,5, 0,125…"
        ]
      },
      {
        "title": "Tipps zu einem Loss zusammenfassen",
        "text": [
          "Der Loss jeder Position ist −ln p wie im Pre-Training: 0,693, 0,693, 2,079 und 2,079. Zusammen ergeben sie 5,545.",
          "Geteilt durch 4 Positionen ist das ein <b>mittlerer Loss</b> (Cross-Entropy) von 1,386 pro Token."
        ],
        "subs": {
          "loss": "1,386 pro Token"
        },
        "metrics": [
          {
            "label": "Loss-Summe",
            "value": "5,545"
          },
          {
            "label": "Mittelwert",
            "value": "1,386"
          }
        ],
        "flows": [
          "5,545 / 4"
        ]
      },
      {
        "title": "Den Logarithmus umkehren",
        "text": [
          "Potenziere e mit dem mittleren Loss: <code>e^1,386 = 4,0</code>. Diese Zahl ist die <b>Perplexity</b>.",
          "Dieselbe Information wie der Loss, aber auf einer Skala, die man sich vorstellen kann."
        ],
        "subs": {
          "ppl": "4,0"
        },
        "metrics": [
          {
            "label": "Mittlerer Loss",
            "value": "1,386"
          },
          {
            "label": "Perplexity",
            "value": "4,0"
          }
        ],
        "flows": [
          "e^1,386"
        ]
      },
      {
        "title": "Was „4“ bedeutet",
        "text": [
          "Perplexity 4 heißt: Das Modell ist im Schnitt so unsicher, als müsste es zwischen 4 gleich wahrscheinlichen Tokens wählen.",
          "Stell es dir als <b>Verzweigungsfaktor</b> vor. Ein perfektes Modell hat 1; zufälliges Raten über 32.000 Tokens ergibt 32.000. Niedriger ist besser."
        ],
        "takeaway": "Perplexity = e^(mittlerer Loss): die Zahl gleicher Optionen, zwischen denen das Modell schwankt.",
        "subs": {
          "ppl": "4,0: wie 4 gleiche Optionen"
        },
        "metrics": [
          {
            "label": "Perfekt",
            "value": "1"
          },
          {
            "label": "Dieses Modell",
            "value": "4,0"
          },
          {
            "label": "Zufall",
            "value": "32.000"
          }
        ]
      },
      {
        "title": "Modelle auf demselben Text vergleichen",
        "text": [
          "Modell B liest denselben Text und hat im Schnitt Loss 1,792: Perplexity <code>e^1,792 = 6,0</code>. Modell A sagt diesen Text besser voraus.",
          "Der Vergleich ist nur fair bei gleichem Text und <b>gleichem Tokenizer</b>: Ein Tokenizer mit längeren Tokens macht weniger, aber schwerere Tipps."
        ],
        "subs": {
          "ppl": "A: 4,0 · B: 6,0"
        },
        "metrics": [
          {
            "label": "Modell A",
            "value": "4,0"
          },
          {
            "label": "Modell B",
            "value": "6,0"
          }
        ],
        "flows": [
          "selbe 4 Tokens",
          "6,0"
        ]
      },
      {
        "title": "Was sie dir nicht sagen kann",
        "text": [
          "Perplexity misst, wie gut ein Modell Text vorhersagt. Sie misst nicht, ob Chat-Antworten hilfreich, wahr oder sicher sind.",
          "Nach dem Alignment hat ein Chat-Modell auf Webtext oft eine <em>höhere</em> Perplexity, ist aber viel nützlicher. Nutze sie für <b>Basismodelle</b>; prüfe Chat-Modelle mit anderen Tests."
        ],
        "takeaway": "Niedrigere Perplexity = bessere Next-Token-Vorhersage, nicht besserer Assistent.",
        "metrics": [
          {
            "label": "Gut für",
            "value": "Basismodelle"
          },
          {
            "label": "Nicht für",
            "value": "Chat-Qualität"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Auf demselben Held-out-Text mit demselben Tokenizer hat Modell X Perplexity 8 und Modell Y Perplexity 5. Was lässt sich sagen?",
        "options": [
          "X ist besser: eine höhere Zahl heißt mehr Wissen",
          "Y sagt diesen Text besser voraus",
          "Y wird der hilfreichere Chatbot sein",
          "Nichts: Perplexities sind nie vergleichbar"
        ],
        "why": "Niedrigere Perplexity bedeutet weniger Überraschung bei den wahren nächsten Tokens. Über Hilfsbereitschaft im Chat sagt sie direkt nichts."
      },
      {
        "q": "Der mittlere Loss eines Modells auf einem Text ist ln 2 ≈ 0,693. Wie hoch ist seine Perplexity?",
        "options": [
          "0,693",
          "2",
          "1,386",
          "0,5"
        ],
        "why": "Perplexity ist e hoch dem mittleren Loss, und e^(ln 2) = 2: so unsicher wie ein Münzwurf zwischen zwei Tokens."
      }
    ]
  },
  "arena-elo": {
    "title": "Arena: Menschen stimmen ab, Ratings folgen",
    "summary": "Ana vergleicht zwei anonyme Antworten und wählt den Außenseiter: Modell B (1.200) schlägt Modell A (1.250), und beide Ratings bewegen sich um 18 Punkte.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "fragt, liest, stimmt ab"
      },
      "arena": {
        "label": "Arena",
        "sub": "verbirgt die Namen"
      },
      "a": {
        "label": "Modell A",
        "sub": "Rating 1.250"
      },
      "b": {
        "label": "Modell B",
        "sub": "Rating 1.200"
      },
      "board": {
        "label": "Rangliste",
        "sub": "A 1.250 · B 1.200"
      }
    },
    "edges": {
      "r-d": "Stimme"
    },
    "steps": [
      {
        "title": "Gleicher Prompt, zwei verdeckte Modelle",
        "text": [
          "Ana tippt einen Prompt in die Arena. Diese schickt ihn an zwei zufällig gewählte Modelle und verbirgt, welches welches ist.",
          "Dieser <b>Blindvergleich</b> verhindert, dass Markennamen die Stimme beeinflussen."
        ],
        "subs": {
          "a": "gezeigt als „Assistent 1“",
          "b": "gezeigt als „Assistent 2“"
        },
        "metrics": [
          {
            "label": "Namen sichtbar",
            "value": "keine"
          }
        ],
        "flows": [
          "Prompt",
          "Prompt",
          "Prompt"
        ]
      },
      {
        "title": "Ana wählt die bessere Antwort",
        "text": [
          "Beide Antworten stehen nebeneinander. Ana findet Assistent 2 besser und klickt ihn an.",
          "Eine <b>paarweise Stimme</b> sagt nur „dieses schlug jenes“ – das kann jeder Mensch leicht beurteilen."
        ],
        "flows": [
          "Antwort 1",
          "Antwort 2",
          "2 ist besser"
        ],
        "callout": "Antwort 2 ist klarer. Stimme: 2"
      },
      {
        "title": "Die Ratings sagten das Gegenteil voraus",
        "text": [
          "Aufgedeckt: Assistent 2 war Modell B mit Rating 1.200 gegen Modell A mit 1.250 (Beispielwerte). Ein 50-Punkte-Vorsprung ließ A in 57 % der Fälle gewinnen.",
          "Diese Prognose ist der <b>Erwartungswert</b>: <code>1 / (1 + 10^(−50/400)) ≈ 0,57</code> für A, 0,43 für B."
        ],
        "subs": {
          "a": "Rating 1.250",
          "b": "Rating 1.200"
        },
        "metrics": [
          {
            "label": "A erwartet",
            "value": "57 %"
          },
          {
            "label": "B erwartet",
            "value": "43 %"
          }
        ]
      },
      {
        "title": "Die Stimme bewegt beide Ratings",
        "text": [
          "Ein <b>Elo-Rating</b>-Update verschiebt jedes Modell um K × (Ergebnis − Erwartung). Mit K = 32: B gewinnt 32 × (1 − 0,43) ≈ 18, A verliert genauso viel.",
          "Rangliste: B 1.218, A 1.232 (K = 32 als Beispiel). Die heutige Arena fittet stattdessen alle Stimmen gemeinsam per Bradley-Terry-Modell; gleiche Skala, gleiche Logik."
        ],
        "subs": {
          "board": "A 1.232 · B 1.218",
          "a": "Rating 1.232",
          "b": "Rating 1.218"
        },
        "metrics": [
          {
            "label": "Modell B",
            "value": "+18"
          },
          {
            "label": "Modell A",
            "value": "−18"
          }
        ],
        "flows": [
          "B gewinnt"
        ]
      },
      {
        "title": "Überraschungen zählen mehr",
        "text": [
          "Hätte A wie erwartet gewonnen, bekäme es nur 32 × (1 − 0,57) ≈ 14. Ein vorhersehbares Ergebnis lehrt die Ratings wenig.",
          "Ein <b>Upset</b> – das schwächer bewertete Modell gewinnt – bewegt Ratings stärker. Siege gegen starke Modelle sind mehr wert als Siege gegen schwache."
        ],
        "takeaway": "Rating-Änderung = K × (tatsächlich − erwartet): Überraschung treibt das Update.",
        "metrics": [
          {
            "label": "Upset (B siegt)",
            "value": "±18"
          },
          {
            "label": "Erwartet (A)",
            "value": "±14"
          }
        ]
      },
      {
        "title": "Millionen Stimmen, eine Rangliste",
        "text": [
          "Über Millionen Stimmen auf echten Prompts pendeln sich die Ratings zu einer Rangliste ein, die man nicht durch Auswendiglernen eines Tests gewinnt.",
          "Ihre Schwäche ist der <b>Style Bias</b>: Abstimmende bevorzugen oft längere, selbstbewusste, hübsch formatierte Antworten – selbst wenn eine kurze richtiger ist. Die Arena bietet daher inzwischen auch eine stilkontrollierte Rangliste."
        ],
        "takeaway": "Die Arena rankt, was Menschen bevorzugen – nah an, aber nicht gleichbedeutend mit richtig.",
        "metrics": [
          {
            "label": "Prompts",
            "value": "echte Nutzer"
          },
          {
            "label": "Achte auf",
            "value": "Style Bias"
          }
        ],
        "flows": [
          "Stimme",
          "Update"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Modell mit Rating 1.400 schlägt ein Modell mit Rating 1.100. Wie stark ändern sich ihre Ratings?",
        "options": [
          "Stark, weil der Abstand groß ist",
          "Sehr wenig, weil das Ergebnis erwartet war",
          "Gar nicht: nur Überraschungen ändern Ratings",
          "Um genau K Punkte pro Modell"
        ],
        "why": "Bei 300 Punkten Vorsprung war der Favorit zu etwa 85 % erwartet, also ist K × (1 − 0,85) eine kleine Änderung."
      },
      {
        "q": "Warum verbirgt die Arena die Modellnamen bis nach der Abstimmung?",
        "options": [
          "Um Platz auf dem Bildschirm zu sparen",
          "Damit Menschen die Antworten bewerten, nicht die Marke",
          "Weil die Modelle keine Namen haben"
        ],
        "why": "Bekannte Namen verzerren Stimmen Richtung berühmter Modelle; blinde Paare messen die Antwort selbst."
      }
    ]
  }
});
