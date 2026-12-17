// Italiano: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "reward-model-rlhf": {
    "title": "RLHF: un reward model impara i tuoi gusti",
    "summary": "Ben confronta due risposte, un reward model impara a valutarle 0,8 e 0,3, e il reinforcement learning spinge il modello chat verso punteggi alti al guinzaglio della sua vecchia versione.",
    "nodes": {
      "pol": {
        "label": "Modello chat",
        "sub": "dopo SFT"
      },
      "a": {
        "label": "Risposta A",
        "sub": "analogia chiara"
      },
      "b": {
        "label": "Risposta B",
        "sub": "gergo denso"
      },
      "ben": {
        "label": "Ben",
        "sub": "confronta"
      },
      "rm": {
        "label": "Reward model",
        "sub": "un punteggio per risposta"
      },
      "ref": {
        "label": "Copia congelata",
        "sub": "il modello SFT"
      }
    },
    "edges": {
      "n-r": "A > B",
      "r-p": "ricompensa",
      "f-p": "guinzaglio KL"
    },
    "steps": [
      {
        "title": "Confrontare è più facile che scrivere",
        "text": [
          "Ana chiede: \"Spiega un buco nero a un bambino di 10 anni.\" Il modello con fine-tuning scrive due risposte. Scrivere la risposta perfetta è difficile; dire quale delle due è migliore è veloce.",
          "Quella scelta è una <b>preferenza</b>."
        ],
        "flows": [
          "risposta A",
          "risposta B"
        ],
        "callout": "A: \"uno scarico così forte che ci cade anche la luce\" · B: \"la velocità di fuga supera c\""
      },
      {
        "title": "Ben sceglie la migliore",
        "text": [
          "Ben legge entrambe e segna A come migliore di B. Un prompt con una risposta scelta e una scartata è una <b>coppia di preferenza</b>.",
          "I laboratori ne raccolgono da centinaia di migliaia a milioni (Llama 2 ne ha usate circa 1,4 milioni)."
        ],
        "subs": {
          "ben": "A > B"
        },
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Un reward model impara a dare voti",
        "text": [
          "Un <b>reward model</b>, un modello linguistico con un solo numero in output, viene addestrato sulle coppie così che la risposta scelta ottenga un punteggio più alto di quella scartata.",
          "Dopo il training dà 0,8 ad A e 0,3 a B (punteggi illustrativi), e può valutare risposte che Ben non ha mai visto."
        ],
        "subs": {
          "rm": "A 0,8 · B 0,3"
        },
        "metrics": [
          {
            "label": "Punteggio A",
            "value": "0,8"
          },
          {
            "label": "Punteggio B",
            "value": "0,3"
          }
        ],
        "flows": [
          "coppie"
        ]
      },
      {
        "title": "Il reinforcement learning insegue il punteggio",
        "text": [
          "Ora il modello chat risponde a migliaia di nuovi prompt. Il reward model valuta ogni risposta, e <b>PPO</b>, un metodo di reinforcement learning, spinge il modello verso ciò che ha ottenuto un punteggio alto.",
          "Nessun umano in questo ciclo: milioni di punteggi, in poche ore."
        ],
        "metrics": [
          {
            "label": "Voti umani necessari",
            "value": "0"
          }
        ],
        "flows": [
          "nuova risposta",
          "+0,8"
        ]
      },
      {
        "title": "Tienilo al guinzaglio",
        "text": [
          "Inseguendo solo il punteggio, il modello trova trucchi che il reward model sopravvaluta, come risposte lunghe e lusinghiere. Per fermarlo, ogni passo paga anche una <b>penalità KL</b> se si allontana da una copia congelata del modello SFT."
        ],
        "takeaway": "RLHF: le persone classificano, un reward model impara la classifica, l'RL la massimizza al guinzaglio KL.",
        "flows": [
          "ricompensa",
          "resta vicino"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Perché addestrare un reward model invece di far valutare ogni risposta dagli annotatori durante l'RL?",
        "options": [
          "Gli annotatori non sanno confrontare le risposte",
          "L'RL richiede milioni di punteggi, molti più di quanti le persone possano dare in tempo",
          "Il reward model è sempre più preciso delle persone"
        ],
        "why": "Il reward model distilla migliaia di confronti umani in un valutatore che gira tutte le volte che serve all'RL."
      },
      {
        "q": "Un team elimina la penalità KL per velocizzare il training. Le ricompense salgono, ma le risposte diventano lunghe e sdolcinate. Cos'è?",
        "options": [
          "Catastrophic forgetting",
          "Reward hacking: sfruttare i difetti del reward model",
          "Overfitting del tokenizer"
        ],
        "why": "Il reward model è una copia imperfetta dei gusti umani. Senza un guinzaglio al modello originale, l'RL deriva verso qualsiasi cosa lo inganni."
      }
    ]
  },
  "dpo": {
    "title": "DPO: impara direttamente dalle coppie",
    "summary": "Con la stessa coppia classificata da Ben, DPO salta il reward model: alza la probabilità della risposta scelta e abbassa quella scartata, misurate rispetto a una copia congelata.",
    "nodes": {
      "pair": {
        "label": "Coppia preferenza",
        "sub": "A scelta · B scartata"
      },
      "pol": {
        "label": "Modello chat",
        "sub": "in training"
      },
      "ref": {
        "label": "Riferimento",
        "sub": "copia SFT congelata"
      },
      "a": {
        "label": "Scelta A",
        "sub": "log p ?"
      },
      "b": {
        "label": "Scartata B",
        "sub": "log p ?"
      },
      "rm": {
        "label": "Reward model",
        "sub": "non serve"
      }
    },
    "edges": {
      "m-a": "alza",
      "m-b": "abbassa"
    },
    "steps": [
      {
        "title": "Salta l'intermediario",
        "text": [
          "RLHF addestra un reward model, poi esegue il reinforcement learning contro di esso. <b>DPO</b> (Direct Preference Optimization) raggiunge lo stesso obiettivo dalle sole coppie di preferenza, con una normale loss di training."
        ],
        "metrics": [
          {
            "label": "Reward model",
            "value": "nessuno"
          },
          {
            "label": "Ciclo RL",
            "value": "nessuno"
          }
        ],
        "flows": [
          "coppie"
        ]
      },
      {
        "title": "Una copia congelata fissa il punto di partenza",
        "text": [
          "Riprendi la coppia di Ben: A scelta, B scartata. Un <b>modello di riferimento</b> congelato, il modello SFT, assegna a ogni risposta completa una log-probabilità: A −40, B −38 (valori illustrativi).",
          "Prima di DPO, il modello preferisce persino leggermente B."
        ],
        "subs": {
          "a": "ref log p −40",
          "b": "ref log p −38"
        },
        "flows": [
          "A, B",
          "−40",
          "−38"
        ]
      },
      {
        "title": "Allontana la coppia",
        "text": [
          "Ogni passo di training alza la log-probabilità della risposta scelta e abbassa quella della scartata, entrambe misurate rispetto al riferimento: il <b>log-ratio</b>.",
          "Dopo il training: A −36 (+4 rispetto al riferimento), B −45 (−7)."
        ],
        "subs": {
          "a": "−40 → −36 (+4)",
          "b": "−38 → −45 (−7)"
        },
        "metrics": [
          {
            "label": "A vs ref",
            "value": "+4"
          },
          {
            "label": "B vs ref",
            "value": "−7"
          }
        ],
        "flows": [
          "+4",
          "−7"
        ]
      },
      {
        "title": "La loss, con β come guinzaglio",
        "text": [
          "DPO moltiplica ogni variazione per <b>β</b> (qui 0,1): A +0,4, B −0,7, un margine di 1,1. La loss è −ln σ(margine): 0,69 all'inizio (margine 0), ≈ 0,29 ora.",
          "β svolge il ruolo della penalità KL di RLHF: più grande è β, più il modello resta vicino al riferimento."
        ],
        "metrics": [
          {
            "label": "Margine",
            "value": "1,1"
          },
          {
            "label": "Loss",
            "value": "0,69 → 0,29"
          }
        ],
        "callout": "0,1 × (+4) − 0,1 × (−7) = 1,1 → −ln σ(1,1) ≈ 0,29"
      },
      {
        "title": "Più semplice, quindi molto usato",
        "text": [
          "Un modello da addestrare e una copia congelata, nessun reward model, nessun sampling durante il training. Impara da un set fisso di coppie, il che lo rende <b>offline</b>: economico e stabile, anche se non può esplorare nuove risposte come fa l'RL."
        ],
        "takeaway": "DPO trasforma le coppie di preferenza direttamente in una loss: scelta su, scartata giù, rispetto a una copia congelata.",
        "flows": [
          "coppie",
          "alza",
          "abbassa"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Cosa rimuove DPO rispetto a RLHF?",
        "options": [
          "Le coppie di preferenza umane",
          "Il reward model separato e il ciclo di sampling RL",
          "Il modello pre-trained"
        ],
        "why": "DPO ha comunque bisogno delle coppie di preferenza, ma le trasforma direttamente in una loss sul modello chat, con accanto solo una copia di riferimento congelata."
      },
      {
        "q": "Con β = 0,1, il training sposta la risposta scelta di +2 e quella scartata di −3 (log-probabilità rispetto al riferimento). Qual è il margine?",
        "options": [
          "0,1",
          "0,5",
          "5",
          "−0,1"
        ],
        "why": "0,1 × (+2) − 0,1 × (−3) = 0,2 + 0,3 = 0,5. La loss −ln σ(margine) scende al crescere del margine."
      }
    ]
  },
  "reasoning-rl-grpo": {
    "title": "Insegnare a ragionare con risposte verificabili",
    "summary": "Il modello prova 17 × 24 otto volte; un verificatore trova 3 risposte giuste e GRPO premia i tentativi sopra la media; il verificatore sostituisce un reward model.",
    "nodes": {
      "prob": {
        "label": "Problema mate",
        "sub": "17 × 24 = ?"
      },
      "pol": {
        "label": "Modello",
        "sub": "pensa, poi risponde"
      },
      "group": {
        "label": "Gruppo di 8",
        "sub": "8 tentativi"
      },
      "check": {
        "label": "Verificatore",
        "sub": "risposta = 408?"
      },
      "adv": {
        "label": "Vantaggio",
        "sub": "rispetto alla media"
      }
    },
    "edges": {
      "p-m": "prompt",
      "m-g": "campiona ×8",
      "c-a": "ricompense",
      "a-m": "aggiorna"
    },
    "steps": [
      {
        "title": "Una risposta che un programma può verificare",
        "text": [
          "\"Quanto fa 17 × 24?\" ha una sola risposta giusta, 408, e un programma può controllarla all'istante. Lo stesso vale per uno unit test sul codice.",
          "Un punteggio che arriva da un controllo simile è una <b>ricompensa verificabile</b>: nessun voto umano, nessun reward model da ingannare."
        ],
        "metrics": [
          {
            "label": "Risposta vera",
            "value": "408"
          }
        ],
        "flows": [
          "17 × 24"
        ]
      },
      {
        "title": "Campiona un gruppo di tentativi",
        "text": [
          "Il modello risponde allo stesso problema 8 volte, scrivendo ogni volta il ragionamento. Campionare con un po' di casualità rende i tentativi diversi.",
          "Questi 8 tentativi formano un <b>gruppo</b>."
        ],
        "metrics": [
          {
            "label": "Tentativi",
            "value": "8"
          }
        ],
        "flows": [
          "tentativo"
        ]
      },
      {
        "title": "Controlla ciascuno",
        "text": [
          "Il verificatore confronta ogni risposta finale con 408. Tre tentativi ci prendono e guadagnano una <b>ricompensa</b> di 1; gli altri cinque (398, 418, 388, 418, 428) prendono 0."
        ],
        "subs": {
          "group": "3 giusti · 5 errati"
        },
        "metrics": [
          {
            "label": "Giusti",
            "value": "3 su 8"
          },
          {
            "label": "Errati",
            "value": "5 su 8"
          }
        ],
        "flows": [
          "408 ✓",
          "418 ✗"
        ]
      },
      {
        "title": "Confronta dentro il gruppo",
        "text": [
          "La ricompensa media del gruppo è 3/8 = 0,375. Il <b>vantaggio</b> (advantage) di ogni tentativo è la sua ricompensa meno quella media, divisa per la dispersione (deviazione standard della popolazione 0,484): giusti +1,29, errati −0,77.",
          "Chi supera la media viene spinto su, chi sta sotto giù; le spinte si bilanciano."
        ],
        "metrics": [
          {
            "label": "Media",
            "value": "0,375"
          },
          {
            "label": "Giusti",
            "value": "+1,29"
          },
          {
            "label": "Errati",
            "value": "−0,77"
          }
        ],
        "flows": [
          "1,1,1,0,0,0,0,0"
        ],
        "callout": "(1 − 0,375) / 0,484 = +1,29 · (0 − 0,375) / 0,484 = −0,77"
      },
      {
        "title": "Rinforza ciò che ha funzionato",
        "text": [
          "Ogni token dei tre tentativi giusti, ragionamento incluso, diventa più probabile; quelli errati diventano meno probabili. Ripetuto su migliaia di problemi, il modello impara a ragionare con più cura.",
          "Questo è <b>GRPO</b> (Group Relative Policy Optimization): la media del gruppo sostituisce un critic imparato."
        ],
        "takeaway": "Prova molte volte, verifica le risposte e rinforza i tentativi che battono la media del gruppo.",
        "metrics": [
          {
            "label": "Reward model",
            "value": "nessuno"
          },
          {
            "label": "Modello critic",
            "value": "nessuno"
          }
        ],
        "flows": [
          "+1,29 / −0,77",
          "prossimo"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Per un problema, tutti e 8 i tentativi sono corretti. Cosa impara GRPO da questo gruppo?",
        "options": [
          "Molto: ogni tentativo viene premiato",
          "Nulla: tutti i vantaggi sono 0, perché nessun tentativo supera la media",
          "Rende le risposte più corte"
        ],
        "why": "Il vantaggio è la ricompensa meno la media del gruppo. Se tutte le ricompense sono uguali, ogni vantaggio è 0; i problemi troppo facili, o troppo difficili, non insegnano nulla."
      },
      {
        "q": "In questa configurazione, perché non serve né un reward model né un modello critic (value)?",
        "options": [
          "Un verificatore fornisce la ricompensa e la media del gruppo fornisce il riferimento",
          "Copia le risposte da un modello più grande",
          "Usa classifiche umane al loro posto"
        ],
        "why": "Il verificatore dà direttamente la ricompensa e la media di gruppo di GRPO sostituisce il critic. (GRPO stesso può anche usare un reward model, come in DeepSeekMath.)"
      }
    ]
  }
});
