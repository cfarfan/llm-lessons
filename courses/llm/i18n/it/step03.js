// Italiano: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "query-key-value": {
    "title": "Query, key, value",
    "summary": "In \"The animal didn't cross the street because it was tired\", la parola \"it\" fa una domanda, ogni parola precedente offre un'etichetta e la migliore corrispondenza consegna il suo significato.",
    "nodes": {
      "sent": {
        "label": "La frase",
        "sub": "The animal didn't cross the street because it was tired"
      },
      "animal": {
        "label": "animal",
        "sub": "parola 2"
      },
      "street": {
        "label": "street",
        "sub": "parola 6"
      },
      "it": {
        "label": "it",
        "sub": "parola 8: quale dei due?"
      },
      "mats": {
        "label": "Tre matrici imparate",
        "sub": "vettore × Wq → query · × Wk → key · × Wv → value"
      }
    },
    "edges": {
      "q-a": "query",
      "q-s": "query",
      "v-a": "value",
      "v-s": "value"
    },
    "steps": [
      {
        "title": "\"it\" deve sapere cosa significa",
        "text": [
          "Da solo, \"it\" potrebbe significare l'animale o la strada. Per essere utile, il suo vettore deve prendere significato da una parola precedente.",
          "Così \"it\" invia una <b>query</b>: un vettore che dice cosa sta cercando, all'incirca \"qualcosa che può essere stanco\"."
        ],
        "subs": {
          "it": "query: chi era stanco?"
        },
        "flows": [
          "query",
          "query"
        ]
      },
      {
        "title": "Ogni parola precedente offre una key",
        "text": [
          "Ogni parola precedente ha una <b>key</b>: un vettore che annuncia che cos'è. All'incirca, \"animal\" dice \"un essere vivente\" e \"street\" dice \"un luogo\".",
          "Le key non sono ancora risposte, solo etichette con cui confrontarsi."
        ],
        "subs": {
          "animal": "key: un essere vivente",
          "street": "key: un luogo"
        },
        "flows": [
          "key",
          "key"
        ]
      },
      {
        "title": "La query incontra la key: un punteggio",
        "text": [
          "La query viene confrontata con ogni key, dando un numero per parola: il <b>punteggio</b> di corrispondenza. In questo esempio, \"animal\" ottiene 8 e \"street\" ottiene 1.",
          "Un punteggio alto significa \"questa parola ha ciò che mi serve\"."
        ],
        "labels": {
          "q-a": "punteggio 8",
          "q-s": "punteggio 1"
        },
        "metrics": [
          {
            "label": "animal",
            "value": "8"
          },
          {
            "label": "street",
            "value": "1"
          }
        ]
      },
      {
        "title": "Il vincitore consegna il suo value",
        "text": [
          "Ogni parola ha anche un <b>value</b>: il contenuto che fornisce quando viene scelta. Ha vinto \"animal\", quindi entra in \"it\" soprattutto il suo value.",
          "Ora il vettore di \"it\" porta \"l'animale, che era stanco\"."
        ],
        "takeaway": "Query: cosa mi serve. Key: cosa offro. Value: cosa do.",
        "subs": {
          "it": "it ≈ l'animale, stanco"
        },
        "flows": [
          "animal"
        ]
      },
      {
        "title": "Cambia una parola, cambia la corrispondenza",
        "text": [
          "Ora la frase finisce \"because it was too wide\". La query di \"it\" cambia in \"qualcosa che può essere largo\". Le key restano le stesse.",
          "Stavolta \"street\" ottiene 7 e \"animal\" 1, quindi entra il value della strada. L'attention dipende dal <b>contesto</b>: nessuna lista di parole è fissata in anticipo."
        ],
        "subs": {
          "sent": "The animal didn't cross the street because it was too wide",
          "it": "it ≈ la strada, larga"
        },
        "labels": {
          "q-a": "punteggio 1",
          "q-s": "punteggio 7"
        },
        "metrics": [
          {
            "label": "animal",
            "value": "1"
          },
          {
            "label": "street",
            "value": "7"
          }
        ],
        "flows": [
          "street"
        ]
      },
      {
        "title": "Tutti e tre vengono dallo stesso vettore",
        "text": [
          "Query, key e value non sono salvati da nessuna parte. Il vettore di ogni token viene moltiplicato per tre matrici imparate, una <b>proiezione</b> ciascuna, per crearli sul momento.",
          "Nel nostro modello 7B, ogni attention head crea una query, una key e un value di 128 numeri per token."
        ],
        "takeaway": "Il training impara le matrici; query, key e value si calcolano al volo per ogni testo.",
        "metrics": [
          {
            "label": "Per head",
            "value": "128 numeri ciascuno"
          },
          {
            "label": "Matrici",
            "value": "Wq · Wk · Wv"
          }
        ],
        "flows": [
          "q · k · v"
        ]
      }
    ],
    "quiz": [
      {
        "q": "In \"Ana gave Ben the book because he asked\", la key di quale parola dovrebbe corrispondere meglio alla query di \"he\"?",
        "options": [
          "\"book\", il sostantivo più vicino",
          "\"Ben\", una persona di sesso maschile nominata prima",
          "\"asked\", la parola successiva",
          "\"he\" può fare attention solo su se stesso"
        ],
        "why": "\"he\" cerca una persona di sesso maschile; \"Ben\" lo offre nella sua key. L'attention abbina per contenuto, non per distanza."
      },
      {
        "q": "Da dove vengono la query, la key e il value di un token?",
        "options": [
          "Vengono cercati in una tabella fissa per parola",
          "Il suo vettore attuale viene moltiplicato per tre matrici imparate",
          "Li assegna il tokenizer",
          "Vengono copiati dal token precedente"
        ],
        "why": "Vengono calcolati sul momento dal vettore del token con le matrici imparate Wq, Wk e Wv, quindi dipendono dal contesto."
      }
    ]
  },
  "attention-weights": {
    "title": "I punteggi diventano pesi",
    "summary": "Quattro punteggi di corrispondenza per \"it\" passano per divisione, softmax e somma pesata, con ogni numero mostrato così puoi controllarlo.",
    "nodes": {
      "the": {
        "label": "The",
        "sub": "key · value"
      },
      "animal": {
        "label": "animal",
        "sub": "key · value"
      },
      "street": {
        "label": "street",
        "sub": "key · value"
      },
      "itself": {
        "label": "it",
        "sub": "key · value"
      },
      "out": {
        "label": "Nuovo \"it\"",
        "sub": "mix pesato dei value"
      },
      "rule": {
        "label": "Attention",
        "sub": "softmax(q·k ÷ √d) × values"
      }
    },
    "edges": {
      "t-o": "1",
      "a-o": "6",
      "s-o": "2",
      "i-o": "3"
    },
    "steps": [
      {
        "title": "I prodotti scalari danno i punteggi grezzi",
        "text": [
          "La query di \"it\" viene confrontata con ogni key con un <b>prodotto scalare</b> (dot product): moltiplica i due vettori numero per numero e somma tutto. Direzioni simili danno numeri grandi.",
          "Punteggi giocattolo, con vettori di d = 4 numeri: The 1, animal 6, street 2, it 3."
        ],
        "subs": {
          "the": "punteggio 1",
          "animal": "punteggio 6",
          "street": "punteggio 2",
          "itself": "punteggio 3"
        },
        "metrics": [
          {
            "label": "Dim. head d",
            "value": "4 (esempio)"
          }
        ],
        "callout": "q · k = q₁k₁ + q₂k₂ + q₃k₃ + q₄k₄ = 6"
      },
      {
        "title": "Dividi per √d",
        "text": [
          "Dividi ogni punteggio per √d = √4 = 2: 0,5; 3; 1; 1,5. Con vettori più lunghi i prodotti scalari diventano più grandi, e punteggi enormi renderebbero il passo successivo tutto-o-niente.",
          "Questo <b>scaling</b> li tiene a bada. Nel nostro modello 7B d = 128, quindi si divide per √128 ≈ 11,3."
        ],
        "subs": {
          "the": "1 ÷ 2 = 0,5",
          "animal": "6 ÷ 2 = 3",
          "street": "2 ÷ 2 = 1",
          "itself": "3 ÷ 2 = 1,5"
        },
        "labels": {
          "t-o": "0,5",
          "a-o": "3",
          "s-o": "1",
          "i-o": "1,5"
        },
        "metrics": [
          {
            "label": "√d",
            "value": "2"
          },
          {
            "label": "Head reale: √128",
            "value": "≈ 11,3"
          }
        ]
      },
      {
        "title": "Softmax: pesi che sommano a 1",
        "text": [
          "<b>Softmax</b> eleva e a ogni punteggio (1,65; 20,09; 2,72; 4,48), poi divide ciascuno per il totale, 28,93.",
          "Pesi: 0,057; 0,694; 0,094; 0,155. Tutti positivi, sommano a 1 e la corrispondenza migliore prende la fetta più grande."
        ],
        "subs": {
          "the": "e^0,5 = 1,65 → 0,057",
          "animal": "e^3 = 20,09 → 0,694",
          "street": "e^1 = 2,72 → 0,094",
          "itself": "e^1,5 = 4,48 → 0,155"
        },
        "labels": {
          "t-o": "0,057",
          "a-o": "0,694",
          "s-o": "0,094",
          "i-o": "0,155"
        },
        "metrics": [
          {
            "label": "Totale",
            "value": "28,93"
          },
          {
            "label": "Somma pesi",
            "value": "1,000"
          }
        ]
      },
      {
        "title": "Mescola i value con quei pesi",
        "text": [
          "Moltiplica il vettore value di ogni parola per il suo peso e sommali: una <b>somma pesata</b>.",
          "Il nuovo vettore per \"it\" è 0,694 animal, 0,155 se stesso, 0,094 street, 0,057 The. Soprattutto animal, con un po' del resto."
        ],
        "subs": {
          "out": "≈ 69% animal"
        },
        "metrics": [
          {
            "label": "Da \"animal\"",
            "value": "69%"
          }
        ],
        "flows": [
          "0,694 × v",
          "0,155 × v",
          "0,094 × v",
          "0,057 × v"
        ]
      },
      {
        "title": "Ogni token, tutto insieme",
        "text": [
          "Ogni token fa lo stesso con ogni token che può vedere, tutto in un colpo: una grande tabella di punteggi, un softmax per riga, una somma pesata per token.",
          "I token che fanno attention sullo stesso testo da cui provengono sono la <b>self-attention</b>. È solo moltiplica, somma e softmax, che le GPU fanno in fretta."
        ],
        "takeaway": "Punteggi → ÷√d → softmax → pesi che sommano a 1 → somma pesata dei value.",
        "metrics": [
          {
            "label": "Passi",
            "value": "dot · ÷√d · softmax · somma"
          }
        ],
        "flows": [
          "The",
          "animal",
          "street",
          "it"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Tre punteggi scalati sono 2, 2 e 2. Quali pesi di attention dà softmax?",
        "options": [
          "2, 2, 2",
          "1, 0, 0",
          "Circa 0,33 ciascuno",
          "0,5; 0,25; 0,25"
        ],
        "why": "Softmax trasforma punteggi uguali in pesi uguali, e i pesi sommano sempre a 1, quindi ciascuno ottiene 1/3."
      },
      {
        "q": "Perché dividere i prodotti scalari per √d prima di softmax?",
        "options": [
          "Per far sommare i pesi a 1",
          "Vettori lunghi danno prodotti scalari grandi, che spingerebbero softmax a mettere quasi tutto il peso su un solo token",
          "Per risparmiare memoria",
          "Per nascondere i token futuri"
        ],
        "why": "Il softmax di punteggi molto grandi è quasi one-hot e i suoi gradienti svaniscono. Scalare per √d tiene i punteggi in un intervallo in cui l'apprendimento funziona."
      }
    ]
  },
  "causal-mask": {
    "title": "Vietato sbirciare il futuro",
    "summary": "Una frase di training dà 5 test di token successivo insieme, ma solo se a ogni posizione è impedito di vedere le parole dopo di sé.",
    "nodes": {
      "r1": {
        "label": "The",
        "sub": "indovina \" capital\""
      },
      "r2": {
        "label": "capital",
        "sub": "indovina \" of\""
      },
      "r3": {
        "label": "of",
        "sub": "indovina \" France\""
      },
      "r4": {
        "label": "France",
        "sub": "indovina \" is\""
      },
      "r5": {
        "label": "is",
        "sub": "indovina \" Paris\""
      },
      "legend": {
        "label": "Colonne: The · capital · of · France · is",
        "sub": "■ può guardare · □ bloccato"
      },
      "rule": {
        "label": "La maschera",
        "sub": "punteggio token futuro → −∞, così softmax dà peso 0"
      }
    },
    "edges": {
      "peek": "sbircia"
    },
    "steps": [
      {
        "title": "Una frase, cinque test",
        "text": [
          "Testo di training: \"The capital of France is Paris\". Ogni posizione è un test: dopo \"The\", indovina \" capital\"; dopo \"capital\", indovina \" of\"; e così via.",
          "Questa è la <b>predizione del token successivo</b>, e una sola frase dà 5 test insieme."
        ],
        "metrics": [
          {
            "label": "Test da una frase",
            "value": "5"
          }
        ]
      },
      {
        "title": "Senza una regola, bara",
        "text": [
          "Se \"capital\" può fare attention su ogni token, può guardare il token successivo \" of\" e copiarlo. La loss di training scende quasi a 0, e il modello non impara nulla di utile.",
          "Vedere la risposta durante il training è un <b>leak</b>. Quando scrive testo sul serio, la parola successiva non esiste ancora."
        ],
        "subs": {
          "r1": "■ ■ ■ ■ ■",
          "r2": "■ ■ ■ ■ ■",
          "r3": "■ ■ ■ ■ ■",
          "r4": "■ ■ ■ ■ ■",
          "r5": "■ ■ ■ ■ ■"
        },
        "metrics": [
          {
            "label": "Loss di training",
            "value": "≈ 0"
          },
          {
            "label": "Utile?",
            "value": "no"
          }
        ],
        "flows": [
          "\" of\""
        ]
      },
      {
        "title": "Blocca ogni token successivo",
        "text": [
          "Prima di softmax, imposta il punteggio di ogni token successivo a −∞. e^−∞ = 0, così quei token prendono peso 0 e i loro value non arrivano mai.",
          "Questa è la <b>causal mask</b>: ogni posizione vede solo se stessa e le posizioni precedenti."
        ],
        "subs": {
          "r1": "■ □ □ □ □",
          "r2": "■ ■ □ □ □",
          "r3": "■ ■ ■ □ □",
          "r4": "■ ■ ■ ■ □",
          "r5": "■ ■ ■ ■ ■"
        },
        "metrics": [
          {
            "label": "Punteggi futuri",
            "value": "−∞ → peso 0"
          }
        ]
      },
      {
        "title": "Un triangolo di sguardi consentiti",
        "text": [
          "La riga 1 vede 1 token, la riga 2 ne vede 2, fino alla riga 5 che li vede tutti e 5. Sono 1 + 2 + 3 + 4 + 5 = 15 delle 25 celle.",
          "Le celle consentite formano un <b>triangolo inferiore</b>; le altre 10 sono bloccate."
        ],
        "metrics": [
          {
            "label": "Consentite",
            "value": "15 su 25"
          },
          {
            "label": "Bloccate",
            "value": "10"
          }
        ]
      },
      {
        "title": "Test onesti, tutti in un solo passaggio",
        "text": [
          "Con la maschera, tutti e 5 i test girano <b>in parallelo</b> in un unico passaggio, e nessuno può barare. Il training rispecchia l'uso reale, dove esistono solo i token precedenti.",
          "In generazione vale la stessa regola: \" Paris\" viene calcolato dai 5 token prima di sé."
        ],
        "takeaway": "La causal mask permette a un solo passaggio di addestrare ogni posizione senza vedere la risposta.",
        "subs": {
          "r5": "■ ■ ■ ■ ■ → \" Paris\""
        },
        "metrics": [
          {
            "label": "Test per passaggio",
            "value": "5"
          },
          {
            "label": "Loss di training",
            "value": "onesta"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una sequenza di training ha 1.000 token. Con la causal mask, quanti test di token successivo fornisce un forward pass?",
        "options": [
          "1, solo l'ultimo token",
          "Circa 1.000, uno per posizione",
          "1.000.000, uno per coppia di token",
          "32, uno per layer"
        ],
        "why": "Ogni posizione predice il token successivo e la maschera rende ogni test onesto, quindi un passaggio valuta circa 1.000 predizioni."
      },
      {
        "q": "Qualcuno rimuove la causal mask dal training di un modello. La loss scende in fretta, ma la generazione è senza senso. Perché?",
        "options": [
          "Il learning rate è diventato troppo alto",
          "Ogni posizione poteva vedere il token che doveva predire, quindi ha imparato a copiare invece di predire",
          "Il vocabolario è diventato più piccolo",
          "Softmax ha smesso di sommare a 1"
        ],
        "why": "Senza maschera la risposta filtra attraverso l'attention. In generazione non c'è nessun token futuro da copiare, quindi la scorciatoia imparata fallisce."
      }
    ]
  },
  "multi-head": {
    "title": "Molte head, molte domande",
    "summary": "Il modello 7B divide l'attention in 32 head da 128 numeri. Tre di esse guardano \"The capital of France is\" per motivi diversi, nello stesso momento.",
    "nodes": {
      "h1": {
        "label": "Head 1",
        "sub": "la parola appena prima"
      },
      "h2": {
        "label": "Head 2",
        "sub": "cosa viene chiesto"
      },
      "h3": {
        "label": "Head 3",
        "sub": "France → capital"
      },
      "cat": {
        "label": "\"is\", combinato",
        "sub": "32 × 128 = 4.096"
      },
      "t1": {
        "label": "The"
      },
      "t2": {
        "label": "capital"
      },
      "t3": {
        "label": "of"
      },
      "t4": {
        "label": "France"
      },
      "t5": {
        "label": "is"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Una domanda sola non basta",
        "text": [
          "Per predire cosa viene dopo \"is\", il modello ha bisogno di più fatti insieme: la parola appena prima, cosa viene chiesto, quale paese.",
          "Così l'attention gira come 32 <b>head</b>, ciascuna delle quali proietta i 4.096 numeri in 128 con le proprie matrici query, key e value."
        ],
        "metrics": [
          {
            "label": "Head",
            "value": "32"
          },
          {
            "label": "Ciascuna",
            "value": "128 numeri"
          },
          {
            "label": "Totale",
            "value": "32 × 128 = 4.096"
          }
        ]
      },
      {
        "title": "Head 1: la parola appena prima",
        "text": [
          "La head 1 mette quasi sempre il suo peso sul token precedente. Da \"is\" guarda \"France\".",
          "Head come questa, una <b>previous-token head</b>, compaiono in quasi ogni modello addestrato."
        ],
        "flows": [
          "France"
        ]
      },
      {
        "title": "Head 2: cosa viene chiesto",
        "text": [
          "La head 2 da \"is\" guarda indietro di tre parole a \"capital\": la cosa che la risposta deve essere.",
          "Ogni head si <b>specializza</b> durante il training: nessuno assegna le domande, emergono perché abbassano la loss."
        ],
        "flows": [
          "capital"
        ]
      },
      {
        "title": "Head 3, e altre 29, nello stesso momento",
        "text": [
          "Da \" France\", la head 3 si collega indietro a \"capital\": capitale della Francia. Tutte e 32 le head girano in parallelo, <b>ciascuna sui propri</b> 128 numeri.",
          "Queste tre sono semplificate; le head reali sono più complesse e molte svolgono più compiti."
        ],
        "flows": [
          "France",
          "capital",
          "capital"
        ]
      },
      {
        "title": "Unisci di nuovo le risposte",
        "text": [
          "Ogni head restituisce 128 numeri. Affiancati, si <b>concatenano</b> tornando a 32 × 128 = 4.096, e un'altra matrice imparata li mescola.",
          "Ora il vettore su \"is\" porta \"una capitale, della Francia, viene dopo\": pronto per \" Paris\"."
        ],
        "takeaway": "Molte piccole head fanno domande diverse in parallelo; le loro risposte si uniscono in un solo vettore.",
        "metrics": [
          {
            "label": "Head × dim.",
            "value": "32 × 128 = 4.096"
          }
        ],
        "flows": [
          "128",
          "128",
          "128"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un modello ha una hidden size di 2.048 e 16 head. Quanti numeri ha la query di ogni head?",
        "options": [
          "16",
          "128",
          "2.048",
          "32.768"
        ],
        "why": "La hidden size viene divisa equamente tra le head: 2.048 ÷ 16 = 128."
      },
      {
        "q": "Perché usare 32 head da 128 invece di una sola head da 4.096?",
        "options": [
          "Una sola head grande è troppo lenta da calcolare",
          "Una sola head dà un solo set di pesi per token, quindi può seguire una sola relazione alla volta; molte head ne seguono molte",
          "Le head servono per bloccare i token futuri",
          "Ogni head gestisce uno dei 32 layer"
        ],
        "why": "Un singolo softmax può distribuire un solo pattern di attention. Head separate permettono a un token di guardare la parola precedente, il soggetto e altro ancora, tutto insieme."
      }
    ]
  }
});
