// Italiano: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "neuron-weighted-sum": {
    "title": "Un neurone: moltiplica, somma, piega",
    "summary": "Un neurone giocattolo con 3 input e 4 numeri propri: puoi fare ogni somma a mente e vedere cosa sono un peso e un bias.",
    "nodes": {
      "i1": {
        "label": "Input 1",
        "sub": "x₁ = 2"
      },
      "i2": {
        "label": "Input 2",
        "sub": "x₂ = 1"
      },
      "i3": {
        "label": "Input 3",
        "sub": "x₃ = 3"
      },
      "sum": {
        "label": "Somma pesata",
        "sub": "input × pesi"
      },
      "relu": {
        "label": "ReLU",
        "sub": "max(0, z)"
      },
      "out": {
        "label": "Output",
        "sub": "?"
      }
    },
    "edges": {
      "i1-s": "2",
      "i2-s": "1",
      "i3-s": "3"
    },
    "steps": [
      {
        "title": "Entrano tre numeri",
        "text": [
          "Ogni rete neurale, incluso un modello 7B, è costruita da un unico pezzo minuscolo: il <b>neurone</b>.",
          "Questo riceve tre numeri: 2, 1 e 3. Il suo compito è trasformarli in un solo numero."
        ],
        "metrics": [
          {
            "label": "Input",
            "value": "2, 1, 3"
          }
        ],
        "flows": [
          "2",
          "1",
          "3"
        ]
      },
      {
        "title": "Moltiplica ciascuno per il suo peso",
        "text": [
          "Ogni input ha un <b>peso</b> che dice quanto conta: 0,5, −1 e 0,25. Un peso negativo spinge il risultato verso il basso.",
          "2 × 0,5 = 1, 1 × −1 = −1, 3 × 0,25 = 0,75."
        ],
        "subs": {
          "sum": "1 − 1 + 0,75"
        },
        "labels": {
          "i1-s": "× 0,5",
          "i2-s": "× −1",
          "i3-s": "× 0,25"
        },
        "metrics": [
          {
            "label": "Pesi",
            "value": "0,5; −1; 0,25"
          }
        ],
        "flows": [
          "1",
          "−1",
          "0,75"
        ]
      },
      {
        "title": "Sommali, più un bias",
        "text": [
          "Somma i tre prodotti, poi aggiungi un altro numero proprio del neurone, il <b>bias</b> (qui 0,5). Sposta il risultato in su o in giù qualunque siano gli input.",
          "1 − 1 + 0,75 + 0,5 = 1,25."
        ],
        "subs": {
          "sum": "1 − 1 + 0,75 + 0,5 = 1,25"
        },
        "metrics": [
          {
            "label": "Bias",
            "value": "0,5"
          },
          {
            "label": "Somma",
            "value": "1,25"
          }
        ]
      },
      {
        "title": "Piega: i negativi diventano zero",
        "text": [
          "Infine, un'<b>attivazione</b> piega il risultato. La più comune, ReLU, mantiene i numeri positivi e trasforma quelli negativi in 0.",
          "1,25 è positivo, quindi passa. Il neurone emette 1,25: si \"attiva\"."
        ],
        "takeaway": "Un neurone: moltiplica, somma, piega.",
        "subs": {
          "out": "1,25"
        },
        "metrics": [
          {
            "label": "Output",
            "value": "1,25"
          }
        ],
        "flows": [
          "1,25",
          "1,25"
        ]
      },
      {
        "title": "Altri input: resta silenzioso",
        "text": [
          "Ora gli input sono 0, 3 e 1. 0 − 3 + 0,25 + 0,5 = −2,25. ReLU lo trasforma in 0.",
          "Il neurone resta <b>silenzioso</b>: questo pattern non è quello che cerca. Un neurone è un piccolo rilevatore."
        ],
        "subs": {
          "i1": "x₁ = 0",
          "i2": "x₂ = 3",
          "i3": "x₃ = 1",
          "sum": "0 − 3 + 0,25 + 0,5 = −2,25",
          "out": "0"
        },
        "metrics": [
          {
            "label": "Somma",
            "value": "−2,25"
          },
          {
            "label": "Output",
            "value": "0"
          }
        ],
        "flows": [
          "−3",
          "−2,25",
          "0"
        ]
      },
      {
        "title": "Imparare significa cambiare i 4 numeri",
        "text": [
          "Questo neurone possiede 4 <b>parametri</b>: 3 pesi e 1 bias. Cambiane uno e rileva qualcos'altro: imposta il peso 2 a 0 e gli input 0, 3, 1 ora danno 0,75.",
          "Il training sceglie questi numeri. Un modello 7B ne ha 7 miliardi."
        ],
        "takeaway": "Pesi e bias sono i parametri; il training cambia solo loro.",
        "subs": {
          "sum": "0 + 0 + 0,25 + 0,5 = 0,75",
          "out": "0,75"
        },
        "labels": {
          "i2-s": "× 0"
        },
        "metrics": [
          {
            "label": "Questo neurone",
            "value": "4 parametri"
          },
          {
            "label": "Un modello 7B",
            "value": "7 miliardi"
          }
        ],
        "flows": [
          "0",
          "0,75",
          "0,75"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un neurone ha pesi 1 e 2, bias −4 e ReLU. Gli input sono 1 e 1. Cosa emette?",
        "options": [
          "−1",
          "0",
          "3",
          "7"
        ],
        "why": "1 × 1 + 1 × 2 − 4 = −1. ReLU trasforma ogni somma negativa in 0, quindi il neurone emette 0."
      },
      {
        "q": "Cosa permette di fare il bias a un neurone che i pesi da soli non possono fare?",
        "options": [
          "Spostare l'output in su o in giù anche quando tutti gli input sono 0",
          "Ricordare l'input precedente",
          "Rendere l'output sempre positivo",
          "Scegliere quali input leggere"
        ],
        "why": "Con tutti gli input a 0 la somma pesata è 0 qualunque siano i pesi. Il bias sposta la soglia a cui il neurone inizia ad attivarsi."
      }
    ]
  },
  "layers-and-activations": {
    "title": "I layer impilano neuroni",
    "summary": "Una rete da 41 parametri legge brevi recensioni e impara che \"not\" ribalta \"great\" e \"bad\", cosa che nessun singolo layer di semplici somme può fare.",
    "nodes": {
      "in": {
        "label": "Recensione",
        "sub": "not=1 · great=1 · bad=0"
      },
      "l1": {
        "label": "Layer 1",
        "sub": "4 neuroni"
      },
      "l2": {
        "label": "Layer 2",
        "sub": "4 neuroni"
      },
      "out": {
        "label": "Output",
        "sub": "1 neurone"
      },
      "rule": {
        "label": "Solo somme semplici",
        "sub": "×2 poi ×3 è solo ×6: impilare non aggiunge nulla"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Neuroni affiancati formano un layer",
        "text": [
          "Una recensione diventa 3 numeri: contiene \"not\", \"great\", \"bad\"? Quattro neuroni leggono gli stessi 3 numeri, ognuno con i propri pesi.",
          "Affiancati formano un <b>layer</b>: 3 numeri in ingresso, 4 in uscita. 3 × 4 pesi + 4 bias = 16 parametri."
        ],
        "subs": {
          "l1": "4 neuroni · 16 param."
        },
        "metrics": [
          {
            "label": "Layer 1",
            "value": "16 parametri"
          }
        ],
        "flows": [
          "3 numeri"
        ],
        "callout": "\"not great\""
      },
      {
        "title": "Il layer successivo legge quello precedente",
        "text": [
          "Il layer 2 legge i 4 numeri del layer 1, non la recensione. Metti che un neurone del layer 1 si attivi su \"great\" e un altro su \"not\". Un neurone del layer 2 può attivarsi solo quando lo fanno entrambi: \"not great\".",
          "I layer tra input e output sono <b>hidden layer</b>: feature costruite da feature."
        ],
        "subs": {
          "l2": "4 neuroni · 20 param."
        },
        "metrics": [
          {
            "label": "Layer 2",
            "value": "4 × 4 + 4 = 20"
          }
        ],
        "flows": [
          "4 numeri"
        ],
        "callout": "si attiva su \"not\" E \"great\""
      },
      {
        "title": "Dall'input all'output in un passaggio",
        "text": [
          "Un neurone di output trasforma quei 4 numeri in un punteggio: 0,1, quindi \"not great\" è negativa.",
          "Layer in fila come questi formano una <b>rete</b>. La nostra ha 16 + 20 + 5 = 41 parametri."
        ],
        "subs": {
          "out": "punteggio 0,1 · neg."
        },
        "metrics": [
          {
            "label": "Parametri",
            "value": "41"
          },
          {
            "label": "\"not great\"",
            "value": "0,1"
          }
        ],
        "flows": [
          "not great",
          "4 numeri",
          "0,1"
        ]
      },
      {
        "title": "Senza la piega, i layer collassano",
        "text": [
          "Senza una piega, ogni layer è solo moltiplica e somma. Moltiplica per 2, poi per 3: è una sola moltiplicazione per 6. Qualsiasi pila di layer così equivale a un solo layer.",
          "Un singolo layer <b>lineare</b> non può imparare \"not\": \"great\" deve avere punteggio alto ma \"not great\" basso, \"bad\" basso ma \"not bad\" alto. Il peso di \"not\" dovrebbe essere negativo e positivo allo stesso tempo."
        ],
        "subs": {
          "out": "anche \"not bad\" vale 0,1"
        },
        "metrics": [
          {
            "label": "Layer senza piega",
            "value": "= 1 layer"
          }
        ]
      },
      {
        "title": "Con la piega, la profondità paga",
        "text": [
          "Metti ReLU dopo ogni neurone e ogni layer può accendere e spegnere feature, così impilarli costruisce regole vere. Ora \"not bad\" ottiene 0,9.",
          "Molti layer in fila sono il <b>deep learning</b>. Il nostro modello 7B impila 32 grandi layer."
        ],
        "takeaway": "I layer costruiscono feature da feature, ma solo con una piega tra di loro.",
        "subs": {
          "out": "\"not bad\" 0,9 · pos.",
          "rule": "con ReLU tra i layer, ognuno aggiunge nuove forme"
        },
        "metrics": [
          {
            "label": "\"not great\"",
            "value": "0,1"
          },
          {
            "label": "\"not bad\"",
            "value": "0,9"
          }
        ],
        "flows": [
          "not bad",
          "ReLU",
          "0,9"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un collega impila 10 layer ma dimentica tutte le funzioni di attivazione. Cosa ottiene?",
        "options": [
          "Una rete 10 volte più intelligente di un solo layer",
          "Qualcosa non più capace di un singolo layer",
          "Una rete impossibile da addestrare",
          "Una rete che emette solo 0"
        ],
        "why": "Moltiplica-e-somma seguito da moltiplica-e-somma resta un solo moltiplica-e-somma. Senza una piega tra loro, i layer collassano in uno solo."
      },
      {
        "q": "Un layer ha 10 input e 5 neuroni. Quanti parametri ha?",
        "options": [
          "15",
          "50",
          "55",
          "60"
        ],
        "why": "Ciascuno dei 5 neuroni ha 10 pesi e 1 bias: 5 × 10 + 5 = 55."
      }
    ]
  },
  "loss-and-gradient-descent": {
    "title": "Loss e il passo in discesa",
    "summary": "Un modello con un solo peso indovina 6 quando la risposta è 10. Misura quanto sbaglia, trova in che direzione girare il peso e fai un piccolo passo.",
    "nodes": {
      "x": {
        "label": "Input",
        "sub": "x = 2"
      },
      "m": {
        "label": "Modello",
        "sub": "stima = w × x · w = 3"
      },
      "g": {
        "label": "Stima",
        "sub": "6"
      },
      "t": {
        "label": "Risposta vera",
        "sub": "10"
      },
      "loss": {
        "label": "Loss",
        "sub": "(6 − 10)² = 16"
      },
      "grad": {
        "label": "Gradiente",
        "sub": "pendenza della loss su w"
      }
    },
    "edges": {
      "l-gr": "pendenza",
      "gr-m": "sposta w"
    },
    "steps": [
      {
        "title": "Una stima e la risposta giusta",
        "text": [
          "Il modello più piccolo possibile: un solo peso, w = 3. Moltiplica l'input per w. Per x = 2 stima 6.",
          "L'esempio di training dice che la risposta è 10. Quella risposta giusta nota è il <b>target</b>."
        ],
        "metrics": [
          {
            "label": "Stima",
            "value": "6"
          },
          {
            "label": "Target",
            "value": "10"
          }
        ],
        "flows": [
          "2",
          "6"
        ]
      },
      {
        "title": "Loss: un numero per \"quanto è sbagliato\"",
        "text": [
          "Sottrai ed eleva al quadrato: (6 − 10)² = 16. Quel numero è la <b>loss</b>. Zero significa perfetto; più grande significa peggio.",
          "Elevare al quadrato rende positivo ogni errore e punisce di più gli errori grandi."
        ],
        "metrics": [
          {
            "label": "Loss",
            "value": "16"
          }
        ],
        "flows": [
          "6",
          "10"
        ]
      },
      {
        "title": "Qual è la discesa?",
        "text": [
          "Il <b>gradiente</b> è la pendenza della loss al variare di w. Qui è −16: alzare w di poco abbassa la loss di circa 16 volte tanto.",
          "Il gradiente punta in salita, quindi facciamo un passo nella direzione opposta."
        ],
        "subs": {
          "grad": "pendenza = −16 · alza w"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16"
          },
          {
            "label": "Gradiente",
            "value": "−16"
          }
        ],
        "flows": [
          "−16"
        ],
        "callout": "pendenza = 4 × (2w − 10) = −16"
      },
      {
        "title": "Un piccolo passo in discesa",
        "text": [
          "Nuovo w = vecchio w − <b>learning rate</b> × gradiente. Con un rate di 0,1: 3 − 0,1 × (−16) = 4,6.",
          "Ora la stima è 9,2 e la loss è (9,2 − 10)² = 0,64. Un solo passo l'ha portata da 16 a 0,64."
        ],
        "takeaway": "Fai un passo contro il gradiente, un po' alla volta.",
        "subs": {
          "m": "stima = w × x · w = 4,6",
          "g": "9,2",
          "loss": "(9,2 − 10)² = 0,64"
        },
        "metrics": [
          {
            "label": "Learning rate",
            "value": "0,1"
          },
          {
            "label": "Loss",
            "value": "16 → 0,64"
          }
        ],
        "flows": [
          "w = 4,6",
          "9,2"
        ]
      },
      {
        "title": "Un passo troppo grande supera il fondo",
        "text": [
          "Torna a w = 3 e usa invece un rate di 0,3: 3 + 0,3 × 16 = 7,8. La stima salta a 15,6.",
          "La loss è (15,6 − 10)² = 31,36, peggio di dove era partita. Saltare oltre il fondo si chiama <b>overshooting</b>."
        ],
        "subs": {
          "m": "stima = w × x · w = 7,8",
          "g": "15,6",
          "loss": "(15,6 − 10)² = 31,36"
        },
        "metrics": [
          {
            "label": "Learning rate",
            "value": "0,3"
          },
          {
            "label": "Loss",
            "value": "16 → 31,36"
          }
        ],
        "flows": [
          "w = 7,8",
          "15,6"
        ]
      },
      {
        "title": "Ripeti: gradient descent",
        "text": [
          "Torna al rate di 0,1 e w = 4,6. Prossimo gradiente: −3,2, quindi w = 4,92, stima 9,84, loss 0,03. Ogni passo la riduce.",
          "Stima, misura, fai un passo, ripeti: <b>gradient descent</b>. Addestrare un modello 7B è questo ciclo, con 7 miliardi di manopole girate insieme. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/neural-net-gradient-descent\">La versione del corso FDE</a>."
        ],
        "takeaway": "Training = misura la loss, segui il gradiente in discesa, ripeti.",
        "subs": {
          "m": "stima = w × x · w = 4,92",
          "g": "9,84",
          "loss": "(9,84 − 10)² ≈ 0,03",
          "grad": "pendenza = −3,2"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16 → 0,64 → 0,03"
          }
        ],
        "flows": [
          "9,84",
          "loss",
          "−3,2",
          "w = 4,92"
        ]
      }
    ],
    "quiz": [
      {
        "q": "La loss di training salta su e giù e peggiora nel tempo invece di scendere. Qual è il primo rimedio più probabile?",
        "options": [
          "Alzare il learning rate così esce più in fretta",
          "Abbassare il learning rate",
          "Rimuovere la funzione di loss",
          "Aggiungere altri layer"
        ],
        "why": "Una loss che rimbalza e cresce è il classico schema dell'overshooting: ogni passo salta oltre il fondo. Passi più piccoli risolvono il problema."
      },
      {
        "q": "Il gradiente per un peso è +5. In quale direzione deve spostarlo il gradient descent?",
        "options": [
          "In su, seguendo il gradiente",
          "In giù, contro il gradiente",
          "Lasciarlo fermo, il gradiente è positivo quindi va bene",
          "Impostarlo a 5"
        ],
        "why": "Il gradiente punta in salita: alzare il peso alzerebbe la loss. Il gradient descent fa un passo nella direzione opposta."
      }
    ]
  },
  "backpropagation": {
    "title": "Backprop: la colpa torna indietro",
    "summary": "Una rete giocattolo a due layer emette 6 invece di 10. Un passaggio all'indietro assegna a ogni peso la sua quota di colpa, usando solo i numeri del passaggio in avanti.",
    "nodes": {
      "x": {
        "label": "Input",
        "sub": "x = 2"
      },
      "l1": {
        "label": "Layer 1",
        "sub": "h = a × x · a = 1,5"
      },
      "l2": {
        "label": "Layer 2",
        "sub": "y = b × h · b = 2"
      },
      "loss": {
        "label": "Loss",
        "sub": "(6 − 10)² = 16"
      },
      "rule": {
        "label": "Regola della catena",
        "sub": "colpa in ingresso × ciò che il peso ha toccato"
      }
    },
    "edges": {
      "x-1": "2",
      "1-2": "3",
      "2-l": "6"
    },
    "steps": [
      {
        "title": "Avanti: 2 → 3 → 6",
        "text": [
          "Due pesi, a = 1,5 e b = 2. L'input 2 diventa h = 3, poi y = 6. Il target è 10, quindi la loss è 16.",
          "Far scorrere i numeri dall'input alla loss è il <b>forward pass</b>. Tieni i suoi numeri: il ritorno ne ha bisogno."
        ],
        "metrics": [
          {
            "label": "Output",
            "value": "6"
          },
          {
            "label": "Loss",
            "value": "16"
          }
        ],
        "flows": [
          "2",
          "3",
          "6"
        ]
      },
      {
        "title": "Parti dalla loss",
        "text": [
          "Come cambia la loss se y si muove? La sua <b>derivata</b> è 2 × (6 − 10) = −8: alza y di poco e la loss scende di circa 8 volte tanto.",
          "Quel −8 è la colpa sull'output. Viaggia all'indietro lungo le frecce."
        ],
        "metrics": [
          {
            "label": "Colpa su y",
            "value": "−8"
          }
        ],
        "flows": [
          "−8"
        ],
        "callout": "dLoss/dy = 2 × (y − 10) = −8"
      },
      {
        "title": "Il layer 2 divide la colpa",
        "text": [
          "Il peso b ha moltiplicato h = 3, quindi la sua colpa è −8 × 3 = −24. La colpa passata ancora indietro a h è −8 × b = −16.",
          "Moltiplicare le colpe anello per anello è la <b>regola della catena</b> (chain rule)."
        ],
        "subs": {
          "l2": "b = 2 · colpa −8 × 3 = −24"
        },
        "metrics": [
          {
            "label": "Colpa per b",
            "value": "−24"
          },
          {
            "label": "Colpa su h",
            "value": "−16"
          }
        ],
        "flows": [
          "−16"
        ]
      },
      {
        "title": "Il layer 1 prende la sua quota",
        "text": [
          "Il peso a ha moltiplicato x = 2, quindi la sua colpa è −16 × 2 = −32.",
          "Rimandare la colpa dalla loss indietro fino al primo layer è la <b>backpropagation</b>."
        ],
        "subs": {
          "l1": "a = 1,5 · colpa −16 × 2 = −32"
        },
        "metrics": [
          {
            "label": "Colpa per a",
            "value": "−32"
          },
          {
            "label": "Colpa per b",
            "value": "−24"
          }
        ]
      },
      {
        "title": "Ogni peso fa un passo insieme",
        "text": [
          "Con un learning rate di 0,01: a = 1,5 + 0,32 = 1,82 e b = 2 + 0,24 = 2,24. Ora y = 2 × 1,82 × 2,24 ≈ 8,15 e la loss ≈ 3,41.",
          "Un <b>backward pass</b> costa circa il doppio di un forward pass e dà a tutti i 7 miliardi di pesi la loro colpa insieme."
        ],
        "takeaway": "Avanti per trovare la loss, indietro per dare la colpa a ogni peso, poi muovili tutti.",
        "subs": {
          "l1": "h = a × x · a = 1,82",
          "l2": "y = b × h · b = 2,24",
          "loss": "(8,15 − 10)² ≈ 3,41"
        },
        "labels": {
          "1-2": "3,64",
          "2-l": "8,15"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16 → 3,41"
          }
        ],
        "flows": [
          "2",
          "3,64",
          "8,15"
        ]
      }
    ],
    "quiz": [
      {
        "q": "In una catena x → (× a) → h → (× b) → y, quali numeri servono alla backprop per calcolare la colpa di a?",
        "options": [
          "Solo la loss",
          "La colpa su y, il peso b e l'input x",
          "Solo il peso a stesso",
          "La colpa per b e nient'altro"
        ],
        "why": "La regola della catena moltiplica anello per anello: colpa su y × b dà la colpa su h, e × x dà la colpa per a. Ecco perché si tengono i numeri del forward pass."
      },
      {
        "q": "Perché un passo di training costa circa tre forward pass di calcolo?",
        "options": [
          "Il modello gira tre volte per votare",
          "Un forward pass, più un backward pass che ne costa circa due",
          "Ogni layer viene calcolato tre volte per precisione",
          "L'optimizer rilegge i dati di training tre volte"
        ],
        "why": "Il backward pass fa circa il doppio del lavoro del forward pass (colpa sia per i pesi sia per gli input di ogni layer), quindi un passo vale circa 1 + 2 = 3."
      }
    ]
  }
});
