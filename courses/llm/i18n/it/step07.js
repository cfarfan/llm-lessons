// Italiano: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "sft-loss-on-answers": {
    "title": "Il fine-tuning valuta solo la risposta",
    "summary": "Il supervised fine-tuning usa la stessa loss del token successivo del pre-training, ma su una chat formattata i 12 token del prompt sono mascherati, quindi solo gli 8 token della risposta vengono valutati.",
    "nodes": {
      "ex": {
        "label": "Una chat di esempio",
        "sub": "20 token"
      },
      "prompt": {
        "label": "Token del prompt",
        "sub": "template + domanda"
      },
      "ans": {
        "label": "Token risposta",
        "sub": "risposta + token di fine"
      },
      "loss": {
        "label": "Loss",
        "sub": "token succ., −ln p"
      }
    },
    "edges": {
      "e-l": "tutti e 20",
      "e-p": "12",
      "e-a": "8",
      "p-l": "mascherati",
      "a-l": "valutati"
    },
    "steps": [
      {
        "title": "Stessa loss, nuovi dati",
        "text": [
          "Il <b>supervised fine-tuning</b> (SFT) addestra il modello pre-trained su esempi di chat come quelli dello step precedente. L'obiettivo non cambia: predire ogni token successivo, loss −ln p.",
          "Un esempio: la domanda di Ana e la sua risposta nel chat template, 20 token."
        ],
        "metrics": [
          {
            "label": "Token",
            "value": "20"
          },
          {
            "label": "Obiettivo",
            "value": "token successivo"
          }
        ],
        "flows": [
          "20 token"
        ]
      },
      {
        "title": "Due tipi di token",
        "text": [
          "Contando in modo semplice (ignorando gli a capo), 12 token sono il prompt: token speciali più \"What is the capital of France?\". 8 sono i <b>token dell'assistente</b>: \"The capital of France is Paris.\" più il token di fine turno.",
          "Solo uno di questi due è ciò che il modello deve imparare a scrivere."
        ],
        "metrics": [
          {
            "label": "Prompt",
            "value": "12"
          },
          {
            "label": "Risposta",
            "value": "8"
          }
        ],
        "flows": [
          "12 prompt",
          "8 risposta"
        ]
      },
      {
        "title": "Maschera il prompt",
        "text": [
          "Alle posizioni del prompt viene applicata una <b>loss mask</b>: la loro etichetta è impostata a −100, che la loss di PyTorch salta. Il modello li legge comunque come contesto, ma non viene mai valutato su di essi."
        ],
        "subs": {
          "prompt": "letti, non valutati"
        },
        "flows": [
          "ignorati"
        ],
        "callout": "etichette: −100 × 12"
      },
      {
        "title": "Valuta la risposta, incluso lo stop",
        "text": [
          "La loss viene mediata solo sugli 8 token della risposta: contano 8 posizioni su 20. L'ultima è il token di fine turno, così il modello <b>impara anche a fermarsi</b>."
        ],
        "subs": {
          "loss": "media su 8 token"
        },
        "metrics": [
          {
            "label": "Valutati",
            "value": "8 su 20"
          },
          {
            "label": "Quota",
            "value": "40%"
          }
        ],
        "flows": [
          "8 valutati"
        ]
      },
      {
        "title": "Perché non valutare anche la domanda?",
        "text": [
          "Valutare il prompt spenderebbe training per <b>imitare l'utente</b>: indovinare cosa chiedono le persone, non come rispondere. Con la maschera, ogni gradiente va nel comportamento dell'assistente.",
          "Stessa loss del token successivo del pre-training; sono cambiate solo le posizioni valutate."
        ],
        "takeaway": "SFT = loss del token successivo sulle chat, con il prompt mascherato così impara solo la risposta.",
        "flows": [
          "risposta"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una chat di training ha 300 token di prompt e 50 token di risposta. Con il prompt mascherato, quante posizioni contribuiscono alla loss?",
        "options": [
          "350",
          "300",
          "50",
          "1"
        ],
        "why": "Vengono valutati solo i token dell'assistente. I 300 token del prompt vengono letti come contesto, ma le loro etichette vengono ignorate."
      },
      {
        "q": "La tua pipeline di dati maschera per errore anche il token di fine turno insieme al prompt. Cosa vedrai probabilmente?",
        "options": [
          "Risposte che non si fermano e vanno avanti",
          "Risposte più corte",
          "Nessun cambiamento"
        ],
        "why": "Il modello impara a emettere il token di fine solo se quella posizione viene valutata. Se è mascherata, non impara mai quando fermarsi."
      }
    ]
  },
  "catastrophic-forgetting": {
    "title": "Impara poco, dimentica molto",
    "summary": "Il laboratorio fa fine-tuning spinto del modello chat su contratti legali: i punteggi di diritto salgono, il codice crolla. Un learning rate più basso, dati generali mescolati e adapter LoRA salvano entrambi.",
    "nodes": {
      "base": {
        "label": "Modello chat",
        "sub": "diritto 55% · codice 60%"
      },
      "legal": {
        "label": "Dati legali",
        "sub": "50.000 contratti"
      },
      "ft": {
        "label": "Fine-tune",
        "sub": "LR alto · 3 epoche"
      },
      "out": {
        "label": "Modello legale",
        "sub": "non ancora addestrato"
      },
      "mix": {
        "label": "Dati generali",
        "sub": "20% di ogni batch"
      },
      "lora": {
        "label": "Adapter LoRA",
        "sub": "piccoli, addestrabili"
      }
    },
    "edges": {
      "b-f": "pesi",
      "l-f": "contratti",
      "m-f": "codice, chat",
      "a-o": "aggiunti"
    },
    "steps": [
      {
        "title": "Uno studio legale vuole un esperto di diritto",
        "text": [
          "Il laboratorio fa fine-tuning del suo modello chat su 50.000 contratti per uno studio legale. Prima del training, ottiene 55% su un test legale e 60% su un test di codice (punteggi illustrativi).",
          "Questo è il <b>domain fine-tuning</b>: altro training, su un tipo ristretto di testo."
        ],
        "metrics": [
          {
            "label": "Diritto",
            "value": "55%"
          },
          {
            "label": "Codice",
            "value": "60%"
          }
        ],
        "flows": [
          "7B pesi",
          "contratti"
        ]
      },
      {
        "title": "Diritto su, codice sparito",
        "text": [
          "Addestrato forte (learning rate alto, 3 passaggi solo su testo legale), il punteggio di diritto sale all'80%. Quello di codice crolla al 25%.",
          "Perdere vecchie capacità mentre se ne impara una nuova e ristretta è il <b>catastrophic forgetting</b>."
        ],
        "subs": {
          "out": "diritto 80% · codice 25%"
        },
        "metrics": [
          {
            "label": "Diritto",
            "value": "55% → 80%"
          },
          {
            "label": "Codice",
            "value": "60% → 25%"
          }
        ],
        "flows": [
          "nuovi pesi"
        ]
      },
      {
        "title": "Ogni capacità vive negli stessi pesi",
        "text": [
          "Non c'è una \"parte del codice\" separata. Tutte le capacità sono sparse sugli stessi 7 miliardi di <b>pesi condivisi</b>. I gradienti dei contratti li tirano solo verso i contratti, e nulla tira indietro verso il codice."
        ],
        "flows": [
          "solo diritto",
          "codice sovrascritto"
        ]
      },
      {
        "title": "Rimedio 1 e 2: passi più dolci, dati misti",
        "text": [
          "Addestra di nuovo con un learning rate 10× più basso e un solo passaggio, e riempi il 20% di ogni batch con dati generali, codice incluso. Rimescolare dentro vecchi tipi di dati si chiama <b>replay</b>.",
          "Ora il diritto arriva al 77% e il codice regge al 52%."
        ],
        "subs": {
          "ft": "LR basso · 1 epoca",
          "out": "diritto 77% · codice 52%"
        },
        "metrics": [
          {
            "label": "Diritto",
            "value": "77%"
          },
          {
            "label": "Codice",
            "value": "52%"
          }
        ],
        "flows": [
          "80% diritto",
          "20% generali",
          "bilanciato"
        ]
      },
      {
        "title": "Rimedio 3: congela la base, addestra un adapter",
        "text": [
          "<b>LoRA</b> congela tutti i pesi originali e addestra due matrici sottili accanto a ogni matrice grande. A rank 16, una matrice 4.096 × 4.096 (16,8 M pesi) ne riceve 2 × 4.096 × 16 = 131.072 nuovi: 0,8%.",
          "Il codice resta al 59%; il corso FDE mostra <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/lora-qlora-one-gpu\">LoRA su una GPU</a>."
        ],
        "takeaway": "Addestra piano, mescola dati generali o addestra solo un adapter: nuova abilità, vecchie abilità salve.",
        "subs": {
          "base": "congelato",
          "out": "diritto 76% · codice 59%"
        },
        "metrics": [
          {
            "label": "Addestrabili",
            "value": "0,8%"
          },
          {
            "label": "Diritto",
            "value": "76%"
          },
          {
            "label": "Codice",
            "value": "59%"
          }
        ],
        "flows": [
          "+0,8% pesi"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dopo il fine-tuning di un bot di supporto su 20.000 tuoi ticket, non riesce più a scrivere semplice SQL che prima gestiva. Cos'è successo?",
        "options": [
          "Allucinazione",
          "Catastrophic forgetting",
          "La finestra di contesto è andata in overflow",
          "È cambiata la tokenizzazione"
        ],
        "why": "Il training ristretto ha spostato i pesi condivisi lontano dalle abilità che i ticket non esercitavano mai. Mescolare dati generali o usare LoRA lo evita."
      },
      {
        "q": "Quale modifica protegge meglio le abilità generali mentre si aggiunge una specialità legale?",
        "options": [
          "Alzare il learning rate così il training finisce prima",
          "Addestrare per più epoche sui dati legali",
          "Addestrare un adapter LoRA e mescolare dati generali in ogni batch"
        ],
        "why": "LoRA lascia intatti i pesi base, e i dati generali in replay continuano a tirare il modello verso le sue vecchie abilità."
      }
    ]
  }
});
