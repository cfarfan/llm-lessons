// Italiano: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "thinking-tokens-as-scratchpad": {
    "title": "I thinking token sono memoria di lavoro",
    "summary": "Ana chiede 17 × 24: sparato di getto il modello sbaglia, scritto passo per passo arriva a 408.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "chiede un calcolo"
      },
      "model": {
        "label": "Modello chat",
        "sub": "32 layer per token"
      },
      "direct": {
        "label": "Risposta diretta",
        "sub": "nessun passaggio scritto"
      },
      "pad": {
        "label": "Blocco appunti",
        "sub": "17 × 20 = 340"
      },
      "final": {
        "label": "Risposta finale",
        "sub": "340 + 68 = 408"
      }
    },
    "edges": {
      "a-m": "17 × 24?",
      "m-d": "di getto",
      "m-p": "scrivi",
      "p-m": "rileggi",
      "m-f": "risposta"
    },
    "steps": [
      {
        "title": "Stesso lavoro per ogni token",
        "text": [
          "Ana chiede al modello chat: \"Quanto fa 17 × 24?\" Il modello produce un token alla volta.",
          "Ogni token riceve esattamente un <b>forward pass</b>: gli stessi 32 layer, la stessa quantità di calcoli, che il token sia \"il\" o la parte difficile di una moltiplicazione."
        ],
        "metrics": [
          {
            "label": "Layer per token",
            "value": "32"
          },
          {
            "label": "Domanda",
            "value": "17 × 24"
          }
        ],
        "flows": [
          "17 × 24?"
        ]
      },
      {
        "title": "Sparare la risposta di getto va male",
        "text": [
          "Se deve rispondere subito, il modello deve fare l'intera moltiplicazione dentro i passaggi del primo o dei primi due token della risposta.",
          "Quel <b>budget fisso</b> qui non basta: scrive 418, che sembra giusto ed è sbagliato."
        ],
        "subs": {
          "direct": "418 (errato)"
        },
        "metrics": [
          {
            "label": "Risposta",
            "value": "418"
          },
          {
            "label": "Corretta",
            "value": "408"
          }
        ],
        "flows": [
          "418"
        ]
      },
      {
        "title": "Scrivi invece i passaggi",
        "text": [
          "Ora il modello scrive prima i suoi conti: \"17 × 20 = 340\". Questo ragionamento scritto è una <b>chain of thought</b>.",
          "Ogni passaggio è abbastanza piccolo da riuscire in pochi passaggi in avanti, e ogni token scritto compra un altro forward pass."
        ],
        "metrics": [
          {
            "label": "Passo 1",
            "value": "340"
          }
        ],
        "flows": [
          "17 × 20 = 340"
        ]
      },
      {
        "title": "I token scritti vengono riletti",
        "text": [
          "Ogni nuovo token fa attention su tutti quelli precedenti, così \"340\" resta disponibile mentre il modello calcola \"17 × 4 = 68\".",
          "Il testo che ha scritto funge da <b>memoria di lavoro</b>: i risultati parziali restano sulla pagina, non compressi in un solo passaggio."
        ],
        "takeaway": "Ciò che il modello scrive, può rileggerlo al token successivo.",
        "subs": {
          "pad": "340 e 68"
        },
        "metrics": [
          {
            "label": "Passo 1",
            "value": "340"
          },
          {
            "label": "Passo 2",
            "value": "68"
          }
        ],
        "flows": [
          "340",
          "17 × 4 = 68"
        ]
      },
      {
        "title": "Più token, più calcolo, risposta giusta",
        "text": [
          "Sommando i due risultati tenuti da parte, 340 + 68, si ottiene 408. Corretto.",
          "Questi <b>thinking token</b> extra costano tempo, ma permettono al modello di spendere più calcolo su una domanda difficile e conservare i risultati parziali."
        ],
        "takeaway": "I thinking token scambiano tempo con calcolo e memoria.",
        "metrics": [
          {
            "label": "Diretta",
            "value": "418 ✗"
          },
          {
            "label": "Scritta",
            "value": "408 ✓"
          }
        ],
        "flows": [
          "340 + 68",
          "408"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un modello sbaglia \"Quanto fa 38 × 46?\" quando gli si dice di rispondere solo col numero, e ci prende quando può mostrare i passaggi. Perché?",
        "options": [
          "Mostrare i passaggi ingrandisce il forward pass di ogni token",
          "Ogni passaggio scritto aggiunge forward pass e mantiene i risultati parziali nel testo che rilegge",
          "Mostrare i passaggi attiva una calcolatrice integrata",
          "La risposta solo numerica usa un modello più piccolo"
        ],
        "why": "Il calcolo per token è fisso. Più token significano più passaggi, e i passi scritti restano nel contesto come memoria di lavoro."
      }
    ]
  },
  "test-time-compute": {
    "title": "Spendi di più al momento della risposta",
    "summary": "Lo stesso modello riceve più thinking token o più tentativi: un problema difficile sale dal 20% al 78% di risposte giuste, uno facile resta dov'era, e il conto cresce.",
    "nodes": {
      "easy": {
        "label": "Domanda facile",
        "sub": "capitale della Francia?",
        "tag": "Ana chiede"
      },
      "hard": {
        "label": "Domanda difficile",
        "sub": "geometria da olimpiadi",
        "tag": "Ana chiede"
      },
      "model": {
        "label": "Stesso modello",
        "sub": "pensa 0 token"
      },
      "vote": {
        "label": "Voto a maggioranza",
        "sub": "risposta più comune"
      },
      "eacc": {
        "label": "Facile: giusta",
        "sub": "95% delle volte"
      },
      "hacc": {
        "label": "Difficile: giusta",
        "sub": "20% delle volte"
      },
      "rule": {
        "label": "Spendi dove paga",
        "sub": "facile: rispondi subito · difficile: pensa"
      }
    },
    "edges": {
      "m-e": "risposta",
      "m-h": "risposta"
    },
    "steps": [
      {
        "title": "Due domande, nessun ragionamento",
        "text": [
          "Ana fa due domande allo stesso modello e lo lascia rispondere subito. Su quella facile ci prende il 95% delle volte; su un problema difficile di geometria, il 20%.",
          "Quanti token può pensare prima è il suo <b>thinking budget</b>. Qui è zero. (Tutti i numeri della curva in questa lezione sono illustrativi.)"
        ],
        "metrics": [
          {
            "label": "Thinking token",
            "value": "0"
          },
          {
            "label": "Difficile giusta",
            "value": "20%"
          }
        ],
        "flows": [
          "facile",
          "difficile",
          "Parigi",
          "tentativo"
        ]
      },
      {
        "title": "Pensa 1.000 token prima",
        "text": [
          "Ora ogni risposta può seguire 1.000 thinking token. La domanda difficile salta al 45%; quella facile si muove appena, dal 95% al 96%.",
          "Il calcolo speso mentre risponde, non mentre si addestra, si chiama <b>test-time compute</b>."
        ],
        "subs": {
          "model": "pensa 1.000 token",
          "eacc": "96% delle volte",
          "hacc": "45% delle volte"
        },
        "metrics": [
          {
            "label": "Thinking token",
            "value": "1.000"
          },
          {
            "label": "Difficile giusta",
            "value": "45%"
          },
          {
            "label": "Attesa",
            "value": "≈ 4 s"
          }
        ],
        "flows": [
          "difficile",
          "1.000 token"
        ]
      },
      {
        "title": "Dieci volte tanto, guadagno minore",
        "text": [
          "A 10.000 token la domanda difficile arriva al 70%. Dieci volte i token hanno comprato altri 25 punti, quando i primi 1.000 ne avevano già comprati 25.",
          "Quella curva che si appiattisce sono i <b>rendimenti decrescenti</b>. Al massimo a 240 token/s, Ana ora aspetta almeno 42 secondi."
        ],
        "subs": {
          "model": "pensa 10.000 token",
          "hacc": "70% delle volte"
        },
        "metrics": [
          {
            "label": "Thinking token",
            "value": "10.000"
          },
          {
            "label": "Difficile giusta",
            "value": "70%"
          },
          {
            "label": "Attesa",
            "value": "≈ 42 s"
          }
        ],
        "flows": [
          "difficile",
          "10.000 token"
        ]
      },
      {
        "title": "Oppure chiedi 8 volte e vota",
        "text": [
          "Un altro modo di spendere: campiona 8 risposte e tieni la più frequente. Le risposte sbagliate si disperdono; quelle giuste tendono a coincidere.",
          "Questo <b>voto a maggioranza</b> porta la domanda difficile al 78%, con 8 campioni da 10.000 token ciascuno: 8 volte i token."
        ],
        "subs": {
          "hacc": "78% delle volte"
        },
        "metrics": [
          {
            "label": "Campioni",
            "value": "8"
          },
          {
            "label": "Difficile giusta",
            "value": "78%"
          },
          {
            "label": "Token",
            "value": "8 ×"
          }
        ],
        "flows": [
          "8 risposte",
          "5 su 8 uguali"
        ]
      },
      {
        "title": "Spendilo dove paga",
        "text": [
          "Pensare 10.000 token sulla capitale della Francia dà comunque il 96%, a un costo molto più alto.",
          "Per questo i modelli di ragionamento usano un <b>budget adattivo</b>: rispondono subito alle domande facili e pensano a lungo solo su quelle difficili. Molte API ti lasciano impostare lo sforzo."
        ],
        "takeaway": "Pensare di più aiuta sui problemi difficili, costa tempo e denaro, e non fa nulla su quelli facili.",
        "subs": {
          "model": "budget per domanda",
          "eacc": "95%, senza pensare"
        },
        "metrics": [
          {
            "label": "Facile, 0 token",
            "value": "95%"
          },
          {
            "label": "Facile, 10.000",
            "value": "96%"
          }
        ],
        "flows": [
          "facile",
          "Parigi, subito"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un bot di supporto risponde a \"Quali sono gli orari di apertura?\" con lo sforzo di ragionamento al massimo. Cosa cambia?",
        "options": [
          "Le risposte diventano molto più precise",
          "Poco guadagno di precisione, ma risposte più lente e costose",
          "Il modello impara meglio gli orari per la volta dopo",
          "Nulla: i thinking token sono gratis"
        ],
        "why": "Il test-time compute paga sui problemi difficili. Una ricerca semplice è già giusta, quindi pensare di più aggiunge solo latenza e costo in token."
      },
      {
        "q": "Perché scegliere la più comune tra 8 risposte campionate batte un singolo campione su un problema difficile di matematica?",
        "options": [
          "Gli 8 campioni vengono mediati in un numero migliore",
          "Le risposte sbagliate tendono a differire tra loro, mentre quelle giuste tendono a coincidere",
          "Campionare 8 volte riaddestra il modello"
        ],
        "why": "Gli errori si disperdono su molte risposte sbagliate; i ragionamenti corretti convergono sullo stesso risultato, quindi il voto lo favorisce."
      }
    ]
  }
});
