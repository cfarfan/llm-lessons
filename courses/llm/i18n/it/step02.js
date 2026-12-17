// Italiano: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "tokens-to-ids": {
    "title": "Il testo diventa id di token",
    "summary": "Il prompt di Ana viene tagliato in 5 pezzi noti e scambiato con 5 numeri; una parola rara viene invece tagliata in pezzi più piccoli.",
    "nodes": {
      "ana": {
        "label": "Prompt di Ana",
        "sub": "\"The capital of France is\""
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "taglia il testo in pezzi"
      },
      "pieces": {
        "label": "Token",
        "sub": "The · capital · of · France · is"
      },
      "vocab": {
        "label": "Vocabolario",
        "sub": "ogni pezzo ha un id"
      },
      "ids": {
        "label": "Token id",
        "sub": "464 · 3139 · 286 · 4881 · 318"
      },
      "bpe": {
        "label": "Come si scelgono i pezzi",
        "sub": "unisci la coppia più frequente, ancora e ancora"
      }
    },
    "edges": {
      "a-t": "testo",
      "t-p": "dividi",
      "p-v": "cerca",
      "v-i": "id"
    },
    "steps": [
      {
        "title": "Un modello non sa leggere lettere",
        "text": [
          "Il modello fa solo aritmetica, quindi i 24 caratteri di Ana devono prima diventare numeri.",
          "Lo fa il <b>tokenizer</b>. Gira prima e dopo il modello, trasformando il testo in numeri e i numeri di nuovo in testo."
        ],
        "metrics": [
          {
            "label": "Caratteri",
            "value": "24"
          }
        ],
        "flows": [
          "testo"
        ]
      },
      {
        "title": "Taglia in pezzi noti",
        "text": [
          "Il tokenizer taglia il testo in pezzi che ha già visto. Ogni pezzo è un <b>token</b>.",
          "Le parole comuni sono un token ciascuna, e lo spazio prima di una parola le appartiene: \" capital\", non \"capital\". 24 caratteri, 5 token."
        ],
        "metrics": [
          {
            "label": "Token",
            "value": "5"
          },
          {
            "label": "Caratteri per token",
            "value": "≈ 4,8"
          }
        ],
        "flows": [
          "5 token"
        ],
        "callout": "\"The\" \" capital\" \" of\" \" France\" \" is\""
      },
      {
        "title": "Ogni pezzo ha un id",
        "text": [
          "La lista fissa di tutti i pezzi che il tokenizer conosce è il suo <b>vocabolario</b>. La posizione di ogni pezzo nella lista è il suo id.",
          "Nella lista di 50.257 di GPT-2, \" France\" è 4881. Il nostro modello 7B ha la sua lista di 32.000, con id diversi."
        ],
        "takeaway": "Testo → token → id. Il modello vede solo e soltanto gli id.",
        "metrics": [
          {
            "label": "Vocabolario GPT-2",
            "value": "50.257"
          },
          {
            "label": "Modello 7B",
            "value": "32.000"
          }
        ],
        "flows": [
          " France",
          "4881"
        ]
      },
      {
        "title": "Una parola rara si spezza in pezzi",
        "text": [
          "Ana scrive <em>counterintuitively</em>. Nel vocabolario di GPT-2 non c'è come pezzo unico, quindi viene tagliata in parti note: counter · intuitive · ly, 3 token.",
          "I pezzi più piccoli delle parole sono <b>subword</b>. Qualsiasi testo si può scrivere con essi, fino ai singoli byte, così nessuna parola è mai sconosciuta."
        ],
        "subs": {
          "ana": "\"counterintuitively\"",
          "pieces": "counter · intuitive · ly"
        },
        "metrics": [
          {
            "label": "Parole",
            "value": "1"
          },
          {
            "label": "Token",
            "value": "3"
          }
        ],
        "flows": [
          "counterintuitively",
          "3 token"
        ]
      },
      {
        "title": "I pezzi sono stati imparati dal testo",
        "text": [
          "Nessuno ha scritto il vocabolario. Il <b>byte-pair encoding</b> parte da singoli byte e continua a unire la coppia che compare più spesso in tantissimo testo, finché la lista è piena.",
          "Le parole frequenti finiscono intere; quelle rare restano a pezzi. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/bpe-tokenization\">BPE passo per passo</a>."
        ],
        "takeaway": "Il testo comune costa pochi token; il testo raro ne costa molti.",
        "subs": {
          "ana": "\"The capital of France is\"",
          "pieces": "The · capital · of · France · is",
          "vocab": "32.000 pezzi imparati"
        },
        "flows": [
          "unioni"
        ],
        "callout": "\"t\" + \"h\" → \"th\", poi \"th\" + \"e\" → \"the\" …"
      }
    ],
    "quiz": [
      {
        "q": "Un modello ha un contesto di 4.096 token. Circa quante parole inglesi ci stanno?",
        "options": [
          "Esattamente 4.096",
          "Circa 3.000, perché le parole comuni sono un token e quelle più rare ne richiedono diversi",
          "Circa 16.000, una per carattere",
          "Dipende solo dal numero di frasi"
        ],
        "why": "I limiti si contano in token, non in parole. L'inglese ha in media circa 0,75 parole per token, quindi 4.096 token sono circa 3.000 parole."
      },
      {
        "q": "Un team passa a un modello con un tokenizer diverso e continua a inviare i token id del vecchio modello. Cosa succede?",
        "options": [
          "Nulla, gli id sono standard tra tutti i modelli",
          "Gli id puntano a pezzi diversi nel nuovo vocabolario, quindi il modello legge spazzatura",
          "Il nuovo modello li converte automaticamente",
          "Solo le parole rare ne risentono"
        ],
        "why": "Ogni tokenizer ha il proprio vocabolario e la propria numerazione. 4881 è \" France\" in GPT-2 e qualcos'altro altrove: invia sempre testo, oppure id del tokenizer corrispondente."
      }
    ]
  },
  "embeddings-meaning-as-direction": {
    "title": "Ogni id diventa un vettore",
    "summary": "Il token id 4881 (\" France\" nella numerazione di GPT-2) sceglie una riga di 4.096 numeri. Disegnati su una mappa 2D, parole simili stanno vicine e il passo da man a woman è lo stesso che da king a queen.",
    "nodes": {
      "id": {
        "label": "Token id",
        "sub": "ID GPT-2 4881 = \" France\""
      },
      "table": {
        "label": "Tabella embedding",
        "sub": "32.000 righe × 4.096"
      },
      "france": {
        "label": "France",
        "sub": "riga 4881"
      },
      "italy": {
        "label": "Italy",
        "sub": "vicino a France"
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
      "i-t": "riga 4881",
      "t-f": "vettore",
      "f-i": "vicini",
      "m-w": "+ (0, 2)",
      "k-q": "+ (0, 2)"
    },
    "groups": {
      "map": "Schizzo 2D giocattolo dello spazio vettoriale"
    },
    "steps": [
      {
        "title": "Un id sceglie una riga",
        "text": [
          "Il modello tiene una tabella con una riga per token del vocabolario: 32.000 righe di 4.096 numeri. L'id 4881 (\" France\" nella numerazione di GPT-2, tenuto qui come etichetta) sceglie la riga 4881.",
          "Quella riga è l'<b>embedding</b> del token, un vettore: una lista di numeri che puoi anche leggere come un punto nello spazio."
        ],
        "metrics": [
          {
            "label": "Tabella",
            "value": "32.000 × 4.096"
          },
          {
            "label": "Numeri",
            "value": "≈ 131 milioni"
          }
        ],
        "flows": [
          "4881",
          "4.096 numeri"
        ],
        "callout": "riga 4881: 0,012; −0,31; 0,27; … (4.096)"
      },
      {
        "title": "Parole usate allo stesso modo stanno vicine",
        "text": [
          "Schiaccia 4.096 dimensioni in uno schizzo 2D e France finisce proprio accanto a Italy: entrambe compaiono negli stessi tipi di frasi.",
          "La vicinanza si misura con l'angolo tra i vettori, la <b>cosine similarity</b>. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/embeddings-cosine-similarity\">Approfondisci il coseno</a>."
        ],
        "metrics": [
          {
            "label": "France · Italy",
            "value": "vicini"
          }
        ],
        "flows": [
          "simili"
        ]
      },
      {
        "title": "Uno spostamento può avere un significato",
        "text": [
          "In questo schizzo giocattolo, man sta in (1, 1) e woman in (1, 3). Lo spostamento tra loro, (0, 2), è una <b>direzione</b>.",
          "Le direzioni nello spazio possono rappresentare concetti: qui, all'incirca \"maschio → femmina\"."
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
        "title": "Lo stesso spostamento funziona altrove",
        "text": [
          "King sta in (5, 1). Aggiungi lo stesso (0, 2) e atterri su (5, 3): queen.",
          "Quindi king − man + woman ≈ queen. Questa <b>aritmetica vettoriale</b> funziona solo in modo approssimato nei modelli reali, ma mostra che il significato è salvato come geometria."
        ],
        "takeaway": "Significato simile → punti vicini; una relazione → una direzione.",
        "flows": [
          "+ (0, 2)",
          "+ (0, 2)"
        ],
        "callout": "(5,1) − (1,1) + (1,3) = (5,3)"
      },
      {
        "title": "Nessuno ha posizionato questi punti",
        "text": [
          "La tabella parte da numeri casuali. Il training sposta ogni riga, come qualsiasi altro peso, finché i token usati in contesti simili ottengono vettori simili.",
          "Quindi gli embedding sono <b>imparati</b>: 131 milioni dei 7 miliardi di parametri del nostro modello vivono in questa sola tabella."
        ],
        "takeaway": "Un embedding è una riga di numeri imparata; la sua posizione porta significato.",
        "subs": {
          "table": "imparata nel training"
        },
        "metrics": [
          {
            "label": "Tabella",
            "value": "≈ 131 M parametri"
          },
          {
            "label": "Quota di 7B",
            "value": "≈ 2%"
          }
        ],
        "flows": [
          "4881",
          "riga imparata"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Nello spazio degli embedding di un modello, \"Monday\" e \"Tuesday\" sono molto vicini. Perché?",
        "options": [
          "Qualcuno ha raggruppato i giorni della settimana a mano",
          "Compaiono in contesti molto simili nel testo di training",
          "I loro token id sono uno accanto all'altro",
          "Hanno lo stesso numero di lettere"
        ],
        "why": "Gli embedding si imparano dall'uso. Parole che occupano gli stessi posti nelle frasi vengono spinte verso vettori simili."
      },
      {
        "q": "Un modello ha un vocabolario di 50.000 token e vettori di 1.024 numeri. Quanto è grande la sua tabella di embedding?",
        "options": [
          "51.024 numeri",
          "Circa 51 milioni di numeri",
          "Circa 1 miliardo di numeri",
          "1.024 numeri"
        ],
        "why": "Una riga per token, una colonna per dimensione: 50.000 × 1.024 = 51.200.000 ≈ 51 milioni di numeri."
      }
    ]
  },
  "why-rnns-forget": {
    "title": "Perché leggere una parola alla volta falliva",
    "summary": "Un modello più vecchio legge una frase di 20 parole una parola alla volta e ha già dimenticato il soggetto quando arriva al verbo.",
    "nodes": {
      "w2": {
        "label": "Parola 2",
        "sub": "\"keys\""
      },
      "m2": {
        "label": "Memoria 2",
        "sub": "keys: 100%"
      },
      "m10": {
        "label": "Memoria 10",
        "sub": "keys: ?"
      },
      "m19": {
        "label": "Memoria 19",
        "sub": "keys: ?"
      },
      "verb": {
        "label": "Parola 20",
        "sub": "\"are\" o \"is\"?"
      },
      "sent": {
        "label": "La frase",
        "sub": "The keys that Ana left on the table by the window in her aunt's big old house last winter ___"
      }
    },
    "edges": {
      "w-m": "scrivi",
      "m2-10": "8 parole",
      "m10-19": "9 parole",
      "m19-v": "indovina",
      "att": "guarda indietro"
    },
    "steps": [
      {
        "title": "Il verbo dipende dalla parola 2",
        "text": [
          "Per scrivere correttamente la parola 20, un modello deve ricordare la parola 2: \"keys\" è plurale, quindi il verbo è \"are\", non \"is\".",
          "Un legame tra parole lontane è una <b>dipendenza a lungo raggio</b>. Il linguaggio ne è pieno."
        ],
        "metrics": [
          {
            "label": "Distanza",
            "value": "18 parole"
          }
        ]
      },
      {
        "title": "Una parola alla volta, una sola memoria",
        "text": [
          "Una rete ricorrente (RNN) legge la parola 1, poi la 2, poi la 3, aggiornando dopo ognuna una memoria di dimensione fissa. Quella memoria è l'<b>hidden state</b>.",
          "\"keys\" viene scritto con forza alla parola 2."
        ],
        "metrics": [
          {
            "label": "\"keys\" in memoria",
            "value": "100%"
          }
        ],
        "flows": [
          "keys",
          "memoria"
        ]
      },
      {
        "title": "Ogni nuova parola sovrascrive un po'",
        "text": [
          "La memoria ha la stessa dimensione qualunque sia la lunghezza della frase, quindi ogni nuova parola spinge fuori un po' di vecchio contenuto. Metti che l'80% sopravviva a ogni parola (un numero giocattolo): dopo 8 parole resta 0,8⁸ ≈ 17% di \"keys\".",
          "Le versioni con gate chiamate <b>LSTM</b> trattengono di più, ma i testi lunghi sbiadiscono comunque."
        ],
        "subs": {
          "m10": "keys: 17%"
        },
        "metrics": [
          {
            "label": "\"keys\" in memoria",
            "value": "17%"
          }
        ],
        "flows": [
          "× 0,8 per parola"
        ]
      },
      {
        "title": "Alla parola 20, il soggetto è sparito",
        "text": [
          "Dopo 17 aggiornamenti resta solo 0,8¹⁷ ≈ 2%. I nomi più vicini sono \"house\" e \"winter\", quindi il modello scrive \"is\". Sbagliato.",
          "Il training non riesce a sistemarlo facilmente: la colpa che torna indietro di 18 passi si rimpicciolisce allo stesso modo, il <b>vanishing gradient</b>."
        ],
        "subs": {
          "m19": "keys: 2%",
          "verb": "\"is\" (errato)"
        },
        "metrics": [
          {
            "label": "\"keys\" in memoria",
            "value": "≈ 2%"
          }
        ],
        "flows": [
          "sbiadisce",
          "\"is\""
        ]
      },
      {
        "title": "Ed è lento",
        "text": [
          "La parola 20 non può iniziare finché la parola 19 non ha finito. Una frase di 20 parole sono 20 passi in fila, e un testo di 4.096 token sono 4.096 passi.",
          "Questo lavoro <b>sequenziale</b> lascia una GPU, costruita per fare migliaia di cose insieme, quasi ferma."
        ],
        "metrics": [
          {
            "label": "Passi in fila",
            "value": "20"
          },
          {
            "label": "Insieme",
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
        "title": "La soluzione: guarda indietro direttamente",
        "text": [
          "E se la parola 20 potesse guardare dritto a ogni parola precedente invece che a un riassunto sbiadito? Questa è l'<b>attention</b>: \"are\" trova \"keys\" in un solo salto.",
          "Ogni posizione può farlo nello stesso momento, il che è perfetto per le GPU. Il prossimo step del corso è tutto su questo."
        ],
        "takeaway": "Una sola memoria continua sbiadisce e gira in fila; l'attention guarda indietro direttamente e in parallelo.",
        "subs": {
          "verb": "\"are\" (giusto)"
        },
        "metrics": [
          {
            "label": "Salti a parola 2",
            "value": "1"
          },
          {
            "label": "In parallelo",
            "value": "tutte e 20"
          }
        ],
        "flows": [
          "guarda indietro"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una RNN deve riassumere un contratto di 2.000 parole. Quale parte rischia di più di sbagliare?",
        "options": [
          "L'ultimo paragrafo",
          "I dettagli delle prime pagine, quando ormai è arrivata alla fine",
          "Nulla: la sua memoria cresce con il testo",
          "Solo i numeri"
        ],
        "why": "La sua memoria ha dimensione fissa e viene sovrascritta parola per parola, quindi i dettagli iniziali sbiadiscono di più verso la fine."
      },
      {
        "q": "Oltre a dimenticare, perché le RNN erano difficili da addestrare su dataset enormi?",
        "options": [
          "Hanno bisogno di dati etichettati",
          "Ogni parola aspetta la precedente, quindi il lavoro non può essere distribuito sui tanti core di una GPU",
          "Non possono usare i gradienti",
          "Funzionano solo su parole corte"
        ],
        "why": "I passi sequenziali non possono girare nello stesso momento. L'attention elabora tutte le posizioni in parallelo, ed è per questo che i transformer sono riusciti a scalare."
      }
    ]
  }
});
