// Italiano: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "web-data-cleaning": {
    "title": "Dal web ai dati di training",
    "summary": "Il laboratorio scarica 100 pagine web e ne tiene circa 15: filtri di lingua, qualità e duplicati buttano via gran parte del web prima di addestrare su un solo token.",
    "nodes": {
      "web": {
        "label": "Web crawl",
        "sub": "100 pagine"
      },
      "ext": {
        "label": "Estrai",
        "sub": "HTML → testo"
      },
      "lang": {
        "label": "Lingua",
        "sub": "tieni inglese"
      },
      "qual": {
        "label": "Qualità",
        "sub": "regole + classificatore"
      },
      "dedup": {
        "label": "Dedup",
        "sub": "via i quasi-duplicati"
      },
      "pii": {
        "label": "Dati personali",
        "sub": "email, IP"
      },
      "tok": {
        "label": "Tokenizza",
        "sub": "testo → id"
      },
      "out": {
        "label": "Set di training",
        "sub": "15 pagine rimaste"
      },
      "bin": {
        "label": "Scartate",
        "sub": "0 pagine"
      }
    },
    "edges": {
      "q-d": "30 pagine"
    },
    "steps": [
      {
        "title": "Scarica, poi ripulisci dall'HTML",
        "text": [
          "Il laboratorio parte da un <b>web crawl</b> come Common Crawl, miliardi di pagine salvate come HTML grezzo. Seguine 100 (numeri illustrativi).",
          "Prima si estrae il testo: menu, pubblicità, script e footer vengono tagliati via."
        ],
        "metrics": [
          {
            "label": "Pagine",
            "value": "100"
          }
        ],
        "flows": [
          "100 pagine"
        ]
      },
      {
        "title": "Tieni le lingue giuste",
        "text": [
          "Un veloce <b>identificatore di lingua</b> etichetta ogni pagina. Per un modello principalmente in inglese, 45 delle 100 pagine sono in altre lingue e vengono messe da parte."
        ],
        "subs": {
          "lang": "55 inglese",
          "bin": "45 pagine"
        },
        "metrics": [
          {
            "label": "Pagine rimaste",
            "value": "55"
          }
        ],
        "flows": [
          "100",
          "45 altre"
        ]
      },
      {
        "title": "Scarta la spazzatura",
        "text": [
          "Regole e un <b>classificatore di qualità</b> rimuovono spam, liste di parole, testo rotto e pagine fatte quasi solo di testo standard. Se ne vanno altre 25 pagine.",
          "FineWeb ha scoperto che questo passo è una delle leve più forti sulla qualità del modello."
        ],
        "subs": {
          "qual": "30 pagine buone",
          "bin": "70 pagine"
        },
        "metrics": [
          {
            "label": "Pagine rimaste",
            "value": "30"
          }
        ],
        "flows": [
          "55",
          "25 scarti"
        ]
      },
      {
        "title": "Rimuovi i quasi-duplicati",
        "text": [
          "Lo stesso articolo, licenza o scheda prodotto compare su migliaia di siti. Il rilevamento di <b>quasi-duplicati</b> (MinHash) tiene una sola copia. Qui metà delle 30 pagine sono copie.",
          "Il testo ripetuto spreca calcolo e viene memorizzato parola per parola."
        ],
        "subs": {
          "dedup": "15 pagine uniche",
          "bin": "85 pagine"
        },
        "metrics": [
          {
            "label": "Pagine rimaste",
            "value": "15"
          },
          {
            "label": "Scartate",
            "value": "85"
          }
        ],
        "flows": [
          "30",
          "15 copie"
        ]
      },
      {
        "title": "Maschera i dati personali",
        "text": [
          "Le pagine possono contenere email e indirizzi IP. Questi <b>PII</b> (personally identifiable information) vengono sostituiti con segnaposto, così il modello non può impararli e ripeterli."
        ],
        "flows": [
          "15"
        ],
        "callout": "ana@example.com → [EMAIL]"
      },
      {
        "title": "Tokenizza, su scala web",
        "text": [
          "Infine il testo diventa token id. Fatto sul serio, questo è <b>FineWeb</b>: 96 snapshot di Common Crawl filtrati in circa 15.000 miliardi di token, lo stesso ordine dei ~15.000 miliardi di Llama 3."
        ],
        "takeaway": "Gran parte del web viene buttata via. Ciò che resta è più pulito, non solo più piccolo.",
        "metrics": [
          {
            "label": "Tenute",
            "value": "15 su 100"
          },
          {
            "label": "FineWeb",
            "value": "~15 T token"
          }
        ],
        "flows": [
          "testo",
          "token id"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una ricetta di cucina è stata copiata su 2.000 siti web nel crawl. Perché rimuovere tutte le copie tranne una?",
        "options": [
          "Le ricette non sono ammesse nei dati di training",
          "Il modello spenderebbe calcolo su di essa 2.000 volte e tenderebbe a memorizzarla parola per parola",
          "I duplicati rallentano il tokenizer"
        ],
        "why": "La deduplicazione risparmia calcolo e riduce la memorizzazione; vedere lo stesso testo una volta insegna quasi quanto vederlo 2.000 volte."
      },
      {
        "q": "Il lab A addestra su 2.000 miliardi di token non filtrati; il lab B su 1.000 miliardi ben filtrati, con lo stesso calcolo. Chi ottiene di solito punteggi migliori?",
        "options": [
          "Lab A: più dati vincono sempre",
          "Lab B: il filtro di qualità di solito batte la dimensione grezza",
          "Ottengono lo stesso punteggio"
        ],
        "why": "Dataset come FineWeb mostrano che filtraggio accurato e deduplicazione alzano i punteggi sui benchmark a parità di budget di training."
      }
    ]
  },
  "next-token-loss": {
    "title": "L'unica lezione: indovina il token successivo",
    "summary": "Ogni token successivo in \"The capital of France is Paris\" è un test, valutato con −ln della probabilità data dal modello: 4,6 a 0,01, 0,08 a 0,92.",
    "nodes": {
      "text": {
        "label": "Testo di training",
        "sub": "\"The capital of France is Paris\""
      },
      "model": {
        "label": "Modello 7B",
        "sub": "in training"
      },
      "pred": {
        "label": "Stima dopo \" is\"",
        "sub": "p(\" Paris\") = ?"
      },
      "loss": {
        "label": "Loss",
        "sub": "−ln p(token vero)"
      },
      "all": {
        "label": "Un testo, 5 test",
        "sub": "The→capital · capital→of · of→France · France→is · is→Paris"
      }
    },
    "edges": {
      "t-m": "legge",
      "m-p": "indovina",
      "p-l": "punteggio",
      "l-m": "gradiente"
    },
    "steps": [
      {
        "title": "Nascondi la parola dopo, poi indovina",
        "text": [
          "Il pre-training ha un solo compito: <b>predire il token successivo</b>. Il modello legge \"The capital of France is\" e deve dare una probabilità a ciascuno dei 32.000 token per ciò che viene dopo.",
          "Il testo stesso contiene la risposta: \" Paris\". Non servono etichette."
        ],
        "metrics": [
          {
            "label": "Scelte",
            "value": "32.000"
          },
          {
            "label": "Risposta vera",
            "value": "\" Paris\""
          }
        ],
        "flows": [
          "5 token",
          "32.000 prob."
        ]
      },
      {
        "title": "All'inizio: 0,01 per la risposta giusta",
        "text": [
          "All'inizio del training il modello dà a \" Paris\" solo 0,01. La <b>loss</b> è −ln della probabilità data al token vero: −ln 0,01 ≈ 4,6.",
          "Poca probabilità sulla risposta giusta significa una loss grande."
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
        "title": "Sposta ogni peso",
        "text": [
          "La backpropagation trova il <b>gradiente</b>: come ciascuno dei 7 miliardi di pesi dovrebbe muoversi per rendere \" Paris\" un po' più probabile. Si fa un piccolo passo.",
          "Ogni peso si muove di un soffio; nessun singolo peso \"memorizza\" la risposta."
        ],
        "subs": {
          "model": "pesi spostati"
        },
        "flows": [
          "sposta 7B pesi"
        ]
      },
      {
        "title": "Più tardi: 0,92 e una loss piccola",
        "text": [
          "Dopo molti <b>passi di training</b> su molti testi, il modello dà a \" Paris\" 0,92. Ora la loss è −ln 0,92 ≈ 0,08.",
          "La loss arriva a 0 solo se il modello è certo e ha ragione, quindi continua a spingere verso il token vero."
        ],
        "subs": {
          "pred": "p(\" Paris\") = 0,92",
          "loss": "−ln 0,92 ≈ 0,08",
          "model": "in training"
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
        "title": "Ogni posizione è un test",
        "text": [
          "Lo stesso passaggio valuta ogni posizione insieme: 6 token danno 5 stime, ciascuna valutata allo stesso modo. La causal mask impedisce a ogni stima di vedere la sua risposta.",
          "Questo è apprendimento <b>self-supervised</b>: il testo si corregge da solo."
        ],
        "metrics": [
          {
            "label": "Test per passaggio",
            "value": "5"
          }
        ],
        "flows": [
          "6 token"
        ]
      },
      {
        "title": "Migliaia di miliardi di piccoli test",
        "text": [
          "Il modello 7B di Llama 2 ha visto 2.000 miliardi di token, quindi circa 2.000 miliardi di test del genere. La loss media su un batch è la <b>curva di training</b> che il laboratorio guarda scendere."
        ],
        "takeaway": "Il pre-training è una sola domanda fatta migliaia di miliardi di volte: cosa viene dopo?",
        "subs": {
          "loss": "media del batch"
        },
        "metrics": [
          {
            "label": "Token visti",
            "value": "2T"
          },
          {
            "label": "Compito",
            "value": "token successivo"
          }
        ],
        "flows": [
          "batch",
          "aggiorna"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Il modello dà al vero token successivo una probabilità di 0,5. Qual è la loss per quella posizione (logaritmo naturale)?",
        "options": [
          "0,5",
          "circa 0,69",
          "1,0",
          "circa 4,6"
        ],
        "why": "Loss = −ln p(vero) = −ln 0,5 ≈ 0,69. È 0 solo a p = 1 e cresce rapidamente al calare di p (4,6 a 0,01)."
      },
      {
        "q": "Un documento di training ha 1.000 token. Quante stime del token successivo valuta un forward pass?",
        "options": [
          "1",
          "999",
          "1.000 × 1.000"
        ],
        "why": "Ogni posizione tranne l'ultima predice il token successivo, tutte in parallelo grazie alla causal mask."
      }
    ]
  },
  "scaling-laws": {
    "title": "Più grande, più dati, più calcolo",
    "summary": "La loss scende in modo prevedibile con dimensione, dati e calcolo: il laboratorio pianifica un run 7B da run piccoli e capisce perché Llama 2 ha usato 2T token, non 140B.",
    "nodes": {
      "small": {
        "label": "Run piccoli",
        "sub": "molto più economici"
      },
      "law": {
        "label": "Scaling law",
        "sub": "loss vs calcolo"
      },
      "big": {
        "label": "Run grande",
        "sub": "loss prevista"
      },
      "n": {
        "label": "Parametri N",
        "sub": "7 miliardi"
      },
      "d": {
        "label": "Token D",
        "sub": "? token"
      },
      "c": {
        "label": "Calcolo",
        "sub": "6 × N × D FLOP"
      },
      "rule": {
        "label": "Regola Chinchilla",
        "sub": "~20 token per parametro"
      }
    },
    "edges": {
      "s-l": "traccia curva",
      "l-b": "prevedi",
      "c-b": "budget"
    },
    "steps": [
      {
        "title": "I run piccoli prevedono quello grande",
        "text": [
          "Prima di spendere milioni, il laboratorio addestra una scala di modelli piccoli e mette in grafico la loro loss finale contro il calcolo usato. I punti cadono su una curva regolare.",
          "Quella curva è una <b>scaling law</b>: prolungala, e sai la loss del run grande prima che inizi."
        ],
        "metrics": [
          {
            "label": "Costo run piccoli",
            "value": "molto meno"
          }
        ],
        "flows": [
          "loss",
          "previsione"
        ]
      },
      {
        "title": "Tre manopole, un solo budget",
        "text": [
          "Il training costa circa 6 FLOP per parametro per token: <b>calcolo</b> ≈ 6 × N × D. Un modello 7B su 2.000 miliardi di token richiede 6 × 7×10⁹ × 2×10¹² = 8,4×10²² operazioni.",
          "Più parametri o più token abbassano entrambi la loss, ed entrambi costano calcolo."
        ],
        "subs": {
          "d": "2T"
        },
        "metrics": [
          {
            "label": "N",
            "value": "7 miliardi"
          },
          {
            "label": "D",
            "value": "2T"
          },
          {
            "label": "Calcolo",
            "value": "8,4×10²² FLOP"
          }
        ],
        "flows": [
          "7 B",
          "2 T",
          "8,4×10²² FLOP"
        ]
      },
      {
        "title": "L'equilibrio compute-optimal",
        "text": [
          "A budget fisso, lo studio Chinchilla di DeepMind ha trovato la loss più bassa a circa 20 token di training per parametro. Quell'equilibrio è detto <b>compute-optimal</b>.",
          "Per 7 miliardi di parametri: 7B × 20 = 140 miliardi di token."
        ],
        "subs": {
          "d": "140 B, ottimale"
        },
        "metrics": [
          {
            "label": "Token / parametro",
            "value": "20"
          },
          {
            "label": "D ottimale",
            "value": "140 B"
          }
        ],
        "callout": "7 B × 20 = 140 B token"
      },
      {
        "title": "Llama 2 si è spinto 14× oltre, apposta",
        "text": [
          "Llama 2 7B ha visto 2.000 miliardi di token, circa 14× l'\"ottimo\" di 140 miliardi (≈ 286 per parametro). Il training costa di più, ma il risultato è un modello migliore alla stessa taglia piccola.",
          "Un modello piccolo costa poco da far girare per milioni di utenti: il <b>costo di inferenza</b> conta più del costo di training."
        ],
        "subs": {
          "d": "2 T, 14× in più",
          "big": "Llama 2 7B"
        },
        "metrics": [
          {
            "label": "Ottimale",
            "value": "140 B"
          },
          {
            "label": "Llama 2",
            "value": "2 T"
          },
          {
            "label": "Rapporto",
            "value": "≈ 14×"
          }
        ],
        "flows": [
          "2 T",
          "7B migliore"
        ]
      },
      {
        "title": "Regolare, ma ogni passo costa 10× di più",
        "text": [
          "La curva è una legge di potenza: ogni 10× di calcolo in più riduce la loss circa della stessa frazione, quindi ogni guadagno è minore del precedente e costa 10× di più. Sono i <b>rendimenti decrescenti</b>, ed è il motivo per cui i run di frontiera richiedono migliaia di GPU per settimane."
        ],
        "takeaway": "La loss è prevedibile da N, D e calcolo, così i laboratori pianificano i run grandi da quelli piccoli.",
        "subs": {
          "law": "legge di potenza"
        },
        "flows": [
          "10× calcolo",
          "guadagno minore"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Usando la regola dei ~20 token per parametro, circa quanti token sono compute-optimal per un modello 70B?",
        "options": [
          "140 miliardi",
          "1,4 trilioni (1.400 miliardi)",
          "14 trilioni",
          "70 miliardi"
        ],
        "why": "70 miliardi × 20 = 1.400 miliardi (1,4T) di token. (Chinchilla stesso era un 70B addestrato su 1,4T.)"
      },
      {
        "q": "Perché un laboratorio addestrerebbe un modello 7B su 2.000 miliardi di token, ben oltre i 140 miliardi compute-optimal?",
        "options": [
          "Perché la regola non vale per i modelli piccoli",
          "Per ottenere un modello migliore a una taglia che resta economica da servire",
          "Perché più token rendono il training più economico"
        ],
        "why": "Compute-optimal minimizza solo il costo di training. Se milioni di persone useranno il modello, il training extra su un modello piccolo si ripaga con un'inferenza più economica."
      }
    ]
  },
  "training-across-gpus": {
    "title": "Dividere il training tra più GPU",
    "summary": "Addestrare il modello 7B richiede 112 GB e 8,4×10²² operazioni: troppo grande e troppo lento per una GPU, quindi il laboratorio divide matrici, layer e dati su 1.024 GPU.",
    "nodes": {
      "batch": {
        "label": "Dati di training",
        "sub": "2T token"
      },
      "one": {
        "label": "Una H100",
        "sub": "80 GB di memoria"
      },
      "s1": {
        "label": "Server 1",
        "sub": "8 GPU condividono ogni matrice"
      },
      "s2": {
        "label": "Server 2",
        "sub": "layer 9–16"
      },
      "s3": {
        "label": "Server 3",
        "sub": "layer 17–24"
      },
      "s4": {
        "label": "Server 4",
        "sub": "layer 25–32"
      },
      "copies": {
        "label": "Copie 2–32",
        "sub": "stesso modello, altri dati"
      },
      "ar": {
        "label": "Media gradienti",
        "sub": "all-reduce"
      }
    },
    "edges": {
      "4-a": "gradienti",
      "c-a": "gradienti"
    },
    "steps": [
      {
        "title": "Una GPU: troppo piccola, troppo lenta",
        "text": [
          "Il training richiede circa 16 byte per parametro (pesi, gradienti, stato dell'optimizer): 7B × 16 = 112 GB. Una H100 ha 80 GB, quindi il modello <b>non ci sta</b>.",
          "E 8,4×10²² operazioni a 400 trilioni al secondo stimati (circa il 40% del picco di ~1.000 trilioni della H100) richiederebbero circa 6,7 anni a una sola GPU."
        ],
        "metrics": [
          {
            "label": "Necessari",
            "value": "112 GB"
          },
          {
            "label": "H100",
            "value": "80 GB"
          },
          {
            "label": "Una GPU",
            "value": "≈ 6,7 anni"
          }
        ],
        "flows": [
          "112 GB"
        ]
      },
      {
        "title": "Dividi ogni matrice: tensor parallel",
        "text": [
          "Il <b>tensor parallelism</b> taglia ogni matrice di pesi in 8 fette, una per GPU in un server. Ogni GPU calcola la sua fetta e si scambiano i risultati a ogni layer.",
          "Serve una connessione velocissima, quindi resta dentro un singolo server. Memoria per GPU: 112 ÷ 8 = 14 GB."
        ],
        "subs": {
          "s1": "8 GPU · 14 GB ciascuna"
        },
        "metrics": [
          {
            "label": "GPU",
            "value": "8"
          },
          {
            "label": "Per GPU",
            "value": "14 GB"
          }
        ],
        "flows": [
          "batch"
        ]
      },
      {
        "title": "Dividi i layer: pipeline parallel",
        "text": [
          "Il <b>pipeline parallelism</b> assegna 8 dei 32 layer a ciascuno di 4 server. Un batch viene diviso in micro-batch che scorrono lungo la linea come una catena di montaggio, così tutti e 4 restano occupati.",
          "Ogni GPU ora tiene 112 ÷ 32 = 3,5 GB di stato, lasciando spazio per le attivazioni."
        ],
        "subs": {
          "s1": "layer 1–8"
        },
        "metrics": [
          {
            "label": "GPU",
            "value": "4 × 8 = 32"
          },
          {
            "label": "Per GPU",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "micro-batch 1",
          "micro-batch 1",
          "micro-batch 2",
          "micro-batch 1"
        ]
      },
      {
        "title": "Copia tutto: data parallel",
        "text": [
          "Il <b>data parallelism</b> fa girare 32 copie di quella configurazione da 32 GPU, ciascuna su dati diversi. Dopo ogni passo fanno la media dei gradienti (un all-reduce), così ogni copia fa lo stesso aggiornamento."
        ],
        "metrics": [
          {
            "label": "Copie",
            "value": "32"
          },
          {
            "label": "Stesso update",
            "value": "tutte le copie"
          }
        ],
        "flows": [
          "gradienti",
          "gradienti"
        ]
      },
      {
        "title": "1.024 GPU: giorni invece di anni",
        "text": [
          "Insieme è il <b>parallelismo 3D</b>: 8 × 4 × 32 = 1.024 GPU. Con uno scaling ideale, 6,7 anni ÷ 1.024 ≈ 2,4 giorni.",
          "I run reali perdono tempo per comunicazioni e GPU guaste. I modelli di frontiera usano migliaia di GPU per settimane."
        ],
        "takeaway": "Dividi le matrici dentro un server, i layer tra server e i dati tra copie.",
        "metrics": [
          {
            "label": "GPU",
            "value": "1.024"
          },
          {
            "label": "Tempo ideale",
            "value": "≈ 2,4 giorni"
          }
        ],
        "flows": [
          "batch",
          "gradienti",
          "gradienti"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Quale tipo di parallelismo ha bisogno dei collegamenti più veloci e viene quindi tenuto dentro un singolo server?",
        "options": [
          "Data parallelism",
          "Tensor parallelism",
          "Pipeline parallelism"
        ],
        "why": "Le GPU in tensor parallel si scambiano risultati parziali dentro ogni layer, molte volte per passo; le copie in data parallel scambiano i gradienti una sola volta per passo."
      },
      {
        "q": "Nel data parallelism, cosa si scambiano le copie dopo ogni passo di training?",
        "options": [
          "I propri dati di training",
          "I propri gradienti, di cui viene fatta la media",
          "Nulla: ogni copia addestra il proprio modello"
        ],
        "why": "Fare la media dei gradienti (all-reduce) dà a ogni copia lo stesso aggiornamento, così restano un unico modello identico addestrato su più dati."
      }
    ]
  }
});
