// Italiano: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "one-prompt-journey": {
    "title": "Un prompt, un token",
    "summary": "Ana scrive \"The capital of France is\" e lo segue attraverso l'intera macchina finché esce \" Paris\" e il ciclo riparte.",
    "nodes": {
      "ana": {
        "label": "Prompt di Ana",
        "sub": "\"The capital of France is\""
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "5 token → 5 id"
      },
      "emb": {
        "label": "Embedding",
        "sub": "5 × 4.096 numeri"
      },
      "layers": {
        "label": "32 layer",
        "sub": "mescolano i 5 vettori"
      },
      "scores": {
        "label": "Punteggi",
        "sub": "uno per token del voc.: 32.000"
      },
      "pick": {
        "label": "Scegli uno",
        "sub": "\" Paris\" (0,92)"
      }
    },
    "edges": {
      "a-t": "testo",
      "t-e": "id",
      "e-l": "vettori",
      "l-s": "ultimo vettore",
      "s-p": "probabilità",
      "p-a": "aggiungi"
    },
    "steps": [
      {
        "title": "Ana scrive cinque parole",
        "text": [
          "Ana scrive <em>The capital of France is</em> e preme Invio. Un large language model ci fa una sola cosa: indovina il <b>token successivo</b>, un piccolo pezzo di testo.",
          "Segui il prompt dentro la macchina, casella per casella."
        ],
        "metrics": [
          {
            "label": "Parole scritte",
            "value": "5"
          }
        ]
      },
      {
        "title": "Il testo diventa id di token",
        "text": [
          "Un modello non sa leggere lettere. Il <b>tokenizer</b> taglia il testo in pezzi che conosce e sostituisce ciascuno con un numero.",
          "Il prompt di Ana diventa 5 token: The, capital, of, France, is."
        ],
        "metrics": [
          {
            "label": "Token",
            "value": "5"
          }
        ],
        "flows": [
          "testo"
        ],
        "callout": "ID GPT-2: 464 · 3139 · 286 · 4881 · 318"
      },
      {
        "title": "Ogni id diventa una lista di numeri",
        "text": [
          "Ogni id sceglie una riga da una tabella. La riga è un <b>embedding</b>: 4.096 numeri che rappresentano il token.",
          "Ora il prompt è 5 liste di 4.096 numeri, 20.480 numeri in tutto. Da qui in poi è tutta aritmetica."
        ],
        "metrics": [
          {
            "label": "Numeri per token",
            "value": "4.096"
          },
          {
            "label": "Per 5 token",
            "value": "20.480"
          }
        ],
        "flows": [
          "5 id"
        ]
      },
      {
        "title": "32 layer mescolano i token",
        "text": [
          "I vettori passano attraverso 32 <b>layer</b>. In ciascuno, ogni token guarda i token precedenti, prende ciò che gli serve e viene rielaborato.",
          "Arrivato in cima, il vettore di <em>is</em> porta con sé \"una capitale, della Francia, viene dopo\"."
        ],
        "metrics": [
          {
            "label": "Layer",
            "value": "32"
          },
          {
            "label": "Parametri",
            "value": "7 miliardi"
          }
        ],
        "flows": [
          "5 vettori"
        ]
      },
      {
        "title": "Un punteggio per ogni token che conosce",
        "text": [
          "Si usa solo l'ultimo vettore. Viene trasformato in un punteggio per ciascuno dei 32.000 token nel vocabolario, e i punteggi in <b>probabilità</b> che sommano a 1.",
          "\" Paris\" ottiene 0,92, \" the\" 0,03, \" a\" 0,02, \" located\" 0,01 (numeri illustrativi)."
        ],
        "subs": {
          "scores": "Paris 0,92 · the 0,03 · a 0,02"
        },
        "metrics": [
          {
            "label": "Vocabolario",
            "value": "32.000"
          },
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "ultimo vettore"
        ]
      },
      {
        "title": "Scegli, aggiungi, ripeti",
        "text": [
          "Il modello sceglie \" Paris\" e lo aggiunge in coda. Ora il prompt ha 6 token e l'intero viaggio riparte per ottenere il prossimo.",
          "Un token per viaggio, fino a un token di stop o a un limite di lunghezza. Generare testo così si chiama <b>autoregressivo</b>."
        ],
        "takeaway": "Un LLM è un ciclo: testo dentro, un token fuori, aggiungi, ripeti.",
        "subs": {
          "ana": "\"The capital of France is Paris\""
        },
        "metrics": [
          {
            "label": "Token ora",
            "value": "6"
          },
          {
            "label": "Token per viaggio",
            "value": "1"
          }
        ],
        "flows": [
          "0,92",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ana chiede una risposta di 300 token. Circa quanti viaggi attraverso i 32 layer fa il modello per scriverla?",
        "options": [
          "1, l'intera risposta esce tutta insieme",
          "Circa 32, uno per layer",
          "Circa 300, uno per token",
          "Circa 32.000, uno per token del vocabolario"
        ],
        "why": "Ogni viaggio produce un token, che viene aggiunto in coda prima del viaggio successivo. Una risposta di 300 token richiede circa 300 viaggi."
      },
      {
        "q": "Dove avviene davvero la scelta di \" Paris\" da parte del modello?",
        "options": [
          "Il tokenizer la cerca in una tabella di fatti",
          "L'ultimo vettore diventa probabilità su tutti i 32.000 token e ne viene scelto uno",
          "L'embedding di \" France\" contiene già la parola \" Paris\"",
          "I 32 layer votano ciascuno per una parola"
        ],
        "why": "Solo il passo finale sceglie: i punteggi sull'intero vocabolario diventano probabilità, e il token successivo viene scelto da quelle."
      }
    ]
  },
  "what-a-model-is": {
    "title": "Un modello è solo numeri",
    "summary": "Un modello 7B è un file da 14 GB di 7 miliardi di numeri. Lo stesso codice con numeri casuali farnetica; con numeri addestrati dice \" Paris\".",
    "nodes": {
      "w": {
        "label": "File dei pesi",
        "sub": "7.000.000.000 numeri"
      },
      "code": {
        "label": "Codice del modello",
        "sub": "poche centinaia di righe"
      },
      "ana": {
        "label": "Ana",
        "sub": "\"The capital of France is\""
      },
      "out": {
        "label": "Output",
        "sub": "token successivo"
      },
      "lab": {
        "label": "Il laboratorio",
        "sub": "migliaia di GPU"
      }
    },
    "edges": {
      "a-c": "prompt",
      "w-c": "carica",
      "c-o": "token",
      "l-w": "aggiusta"
    },
    "steps": [
      {
        "title": "Scarichi un modello, ottieni un file",
        "text": [
          "Scarica un modello \"7B\" e ottieni un unico grande file. Dentro ci sono 7 miliardi di numeri chiamati <b>pesi</b> (o parametri).",
          "Nessuna parola, nessun fatto, nessuna regola scritta da qualcuno. Solo numeri."
        ],
        "metrics": [
          {
            "label": "Pesi",
            "value": "7 miliardi"
          }
        ]
      },
      {
        "title": "Ogni numero occupa 2 byte",
        "text": [
          "Ogni peso è salvato come numero a 16 bit: 2 byte. 7 miliardi × 2 byte = 14 GB, ed è per questo che i file dei modelli sono così grandi.",
          "Pensa a ogni peso come a una <b>manopola</b> su un gigantesco mixer."
        ],
        "subs": {
          "w": "7 miliardi di manopole · 14 GB"
        },
        "metrics": [
          {
            "label": "Byte ciascuno",
            "value": "2"
          },
          {
            "label": "Dimensione file",
            "value": "14 GB"
          }
        ],
        "callout": "0.0132, -0.4107, 0.2290, …"
      },
      {
        "title": "Poco codice trasforma le manopole in risposte",
        "text": [
          "Il <b>codice del modello</b> è breve: poche centinaia di righe che moltiplicano e sommano i numeri del prompt con i pesi.",
          "È lo stesso per ogni modello di questa forma. Il codice dice come calcolare; i pesi decidono cosa esce."
        ],
        "metrics": [
          {
            "label": "Codice",
            "value": "~ 300 righe"
          },
          {
            "label": "Pesi",
            "value": "14 GB"
          }
        ],
        "flows": [
          "14 GB",
          "prompt",
          "token"
        ]
      },
      {
        "title": "Manopole casuali: parole senza senso",
        "text": [
          "Imposta tutte e 7 miliardi le manopole su valori casuali ed esegui lo stesso codice. Ana riceve solo sciocchezze.",
          "È qui che parte ogni modello: <b>random initialization</b>. Il codice funziona bene; i numeri non significano ancora nulla."
        ],
        "subs": {
          "w": "valori casuali"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "≈ 1 su 32.000"
          }
        ],
        "flows": [
          "prompt",
          "zq"
        ],
        "callout": "\"…is zq lamp ownership 77\""
      },
      {
        "title": "Il training cambia solo i numeri",
        "text": [
          "Il laboratorio mostra al modello migliaia di miliardi di token di testo. Dopo ogni batch, ogni manopola viene spostata di un soffio verso risposte migliori.",
          "Questo è il <b>training</b>. Non scrive mai codice o regole; cambia solo i 7 miliardi di numeri."
        ],
        "subs": {
          "w": "addestrato su 2T token"
        },
        "metrics": [
          {
            "label": "Testo di training",
            "value": "2T token"
          },
          {
            "label": "Calcolo",
            "value": "GPU × settimane"
          }
        ],
        "flows": [
          "aggiusta"
        ]
      },
      {
        "title": "Manopole addestrate: Paris",
        "text": [
          "Stesso codice, stesso prompt, nuovi numeri. Ora l'output è \" Paris\" con probabilità 0,92.",
          "Quindi un <b>modello</b> è codice più pesi, e nei pesi vive tutto ciò che ha imparato. Cambi il file e cambi il modello."
        ],
        "takeaway": "Stesso codice, numeri diversi, modello diverso. Il training cambia solo i numeri.",
        "subs": {
          "out": "\" Paris\" (0,92)"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "14 GB",
          "prompt",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Due aziende rilasciano modelli 7B che usano esattamente lo stesso codice del modello. Perché possono comportarsi in modo completamente diverso?",
        "options": [
          "Una delle due deve aver cambiato il codice di nascosto",
          "I loro pesi differiscono, perché sono stati addestrati su dati diversi",
          "Un file è 14 GB e l'altro è 7 GB",
          "Usano tokenizer diversi; i pesi non contano"
        ],
        "why": "Il comportamento vive nei pesi. Stessa architettura con dati di training diversi dà numeri diversi, e quindi un modello diverso."
      },
      {
        "q": "Un modello da 13 miliardi di parametri è salvato con 2 byte per peso. Circa quanto è grande il file?",
        "options": [
          "13 GB",
          "26 GB",
          "6,5 GB",
          "2 GB"
        ],
        "why": "13 miliardi di pesi × 2 byte = 26 miliardi di byte ≈ 26 GB. Parametri × byte per parametro dà la dimensione."
      }
    ]
  }
});
