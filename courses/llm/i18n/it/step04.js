// Italiano: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "residual-stream": {
    "title": "Il residual stream",
    "summary": "Segui il token \" France\" lungo un modello 7B: il suo vettore di 4.096 numeri è un flusso continuo da cui 32 blocchi leggono e a cui aggiungono, senza mai sostituirlo.",
    "nodes": {
      "tok": {
        "label": "\" France\"",
        "sub": "ID GPT-2 4881"
      },
      "stream": {
        "label": "Residual stream",
        "sub": "4.096 numeri"
      },
      "attn": {
        "label": "Attention",
        "sub": "guarda i token precedenti"
      },
      "mlp": {
        "label": "MLP",
        "sub": "rete per singolo token"
      },
      "top": {
        "label": "Cima della pila",
        "sub": "dopo il blocco 32"
      },
      "rule": {
        "label": "Ogni blocco",
        "sub": "x = x + Attention(x) · x = x + MLP(x)"
      }
    },
    "edges": {
      "t-s": "embedding",
      "s-a": "leggi",
      "a-s": "somma"
    },
    "groups": {
      "blk": "un blocco (ripetuto ×32)"
    },
    "steps": [
      {
        "title": "Un vettore per token",
        "text": [
          "Ana ha scritto \"The capital of France is\". Il token \" France\" (ID GPT-2 4881) diventa un vettore di 4.096 numeri.",
          "Quel vettore è il <b>residual stream</b> del token: una copia continua che risale tutti i 32 blocchi del modello."
        ],
        "metrics": [
          {
            "label": "Numeri per token",
            "value": "4.096"
          },
          {
            "label": "Blocchi",
            "value": "32"
          }
        ]
      },
      {
        "title": "L'attention legge il flusso",
        "text": [
          "La prima parte di un blocco, l'attention, <b>legge</b> il flusso. Guarda indietro agli altri token e nota che \" France\" segue \" capital of\".",
          "Leggere non cambia il flusso: l'attention lavora su una propria copia."
        ],
        "flows": [
          "copia"
        ]
      },
      {
        "title": "...e somma il risultato",
        "text": [
          "L'output dell'attention, anch'esso di 4.096 numeri, viene sommato al flusso, numero per numero. Il vecchio vettore rimane; il contesto si aggiunge sopra.",
          "Questa somma all'indietro è la <b>residual connection</b>."
        ],
        "subs": {
          "stream": "\" France\" + contesto"
        },
        "flows": [
          "+ contesto"
        ],
        "callout": "x = x + Attention(x)"
      },
      {
        "title": "L'MLP fa lo stesso",
        "text": [
          "La seconda parte del blocco, l'<b>MLP</b>, legge anch'essa il flusso e somma il proprio risultato. La prossima lezione mostra cosa aggiunge: fatti memorizzati.",
          "Questo è un blocco: due letture, due somme."
        ],
        "subs": {
          "stream": "+ contesto + fatti"
        },
        "metrics": [
          {
            "label": "Somme per blocco",
            "value": "2"
          }
        ],
        "flows": [
          "copia",
          "+ fatti"
        ]
      },
      {
        "title": "32 blocchi, un solo flusso",
        "text": [
          "La stessa forma si ripete 32 volte, ogni blocco con i propri pesi. In cima, 64 risultati (32 attention + 32 MLP) sono stati sommati allo stesso flusso.",
          "Ogni <b>blocco</b> modifica; nessuno riparte da capo."
        ],
        "metrics": [
          {
            "label": "Blocchi",
            "value": "32"
          },
          {
            "label": "Somme",
            "value": "64"
          }
        ],
        "flows": [
          "blocco 32 fatto"
        ]
      },
      {
        "title": "Perché sommare invece di sostituire",
        "text": [
          "Se un blocco non ha nulla di utile da dire, somma quasi zero e il flusso passa invariato. Il token stesso non va mai perso.",
          "Nel training, il segnale di errore scorre anche dritto giù per questa <b>scorciatoia</b>, ed è ciò che rende addestrabile una pila di 32 blocchi."
        ],
        "takeaway": "Ogni sublayer legge il flusso e ci somma qualcosa. Nulla lo sovrascrive.",
        "flows": [
          "\" France\"",
          "ancora lì"
        ]
      }
    ],
    "quiz": [
      {
        "q": "In un modello a 32 blocchi, imposti l'output dell'MLP del blocco 12 a tutti zeri. Cosa entra nel blocco 13?",
        "options": [
          "Un vettore di tutti zeri, quindi il resto del modello non riceve nulla",
          "Il flusso com'era dopo l'attention del blocco 12; manca solo la somma dell'MLP",
          "L'embedding originale del token, come se i blocchi 1–12 non fossero mai girati",
          "Nulla: il modello non può girare senza quell'output"
        ],
        "why": "Il risultato dell'MLP viene sommato al flusso. Sommare zero lascia il flusso com'era, quindi tutto ciò che i blocchi precedenti hanno scritto è ancora lì."
      },
      {
        "q": "Perché ogni blocco somma al flusso invece di sostituirlo?",
        "options": [
          "Per usare meno memoria GPU",
          "Così l'attention può vedere i token futuri",
          "Così le informazioni precedenti sopravvivono e il segnale di training può scorrere dritto lungo una pila profonda"
        ],
        "why": "La somma mantiene un percorso diretto dal basso verso l'alto: le informazioni si conservano in salita e i gradienti passano in discesa."
      }
    ]
  },
  "mlp-stores-facts": {
    "title": "L'MLP: dove vivono i fatti",
    "summary": "L'attention dice a \" France\" che sta dopo \"capital of\"; l'MLP poi lavora su quel singolo token, riconosce il pattern e aggiunge una direzione \"Paris\" al flusso.",
    "nodes": {
      "in": {
        "label": "Flusso in ingresso",
        "sub": "\" France\" + contesto"
      },
      "up": {
        "label": "Rilevatori",
        "sub": "4.096 → 11.008"
      },
      "down": {
        "label": "Scrivi indietro",
        "sub": "11.008 → 4.096"
      },
      "out": {
        "label": "Flusso in uscita",
        "sub": "stessi 4.096 numeri"
      },
      "pred": {
        "label": "Token successivo",
        "sub": "\" Paris\" 0,92"
      }
    },
    "edges": {
      "i-u": "4.096",
      "d-o": "4.096",
      "i-o": "tenuto",
      "o-p": "blocchi succ."
    },
    "steps": [
      {
        "title": "Il contesto c'è, la conoscenza no",
        "text": [
          "Nel prompt in corso, l'attention ha già detto al token \" France\" che segue \"The capital of\". Ora il flusso dice <em>quale</em> domanda è stata fatta.",
          "Non contiene ancora la risposta. Dopo arriva l'<b>MLP</b> del blocco, che lavora su ciascun token da solo."
        ],
        "metrics": [
          {
            "label": "Dim. flusso",
            "value": "4.096"
          }
        ],
        "callout": "sa che: \" France\" segue \"The capital of\""
      },
      {
        "title": "Allarga: 11.008 rilevatori",
        "text": [
          "L'MLP prima moltiplica i 4.096 numeri per una matrice che li allarga a 11.008. Ciascuno di quei numeri è un <b>rilevatore</b>: valuta quanto il flusso corrisponde a un pattern imparato."
        ],
        "subs": {
          "up": "11.008 punteggi pattern"
        },
        "metrics": [
          {
            "label": "In",
            "value": "4.096"
          },
          {
            "label": "Rilevatori",
            "value": "11.008"
          }
        ],
        "flows": [
          "4.096 in"
        ]
      },
      {
        "title": "Quasi tutti tacciono, pochi si attivano",
        "text": [
          "Un'<b>attivazione</b> (una piega, come ReLU) mette a tacere i punteggi deboli. Per \" France\" in questo contesto, pochi rilevatori si attivano forte, diciamo quello tarato su \"capital of + France\".",
          "Gli altri restano vicini a zero, quindi non aggiungono nulla."
        ],
        "subs": {
          "up": "pochi attivi, quasi tutti ≈ 0"
        },
        "callout": "si attiva: \"capital of\" + \"France\""
      },
      {
        "title": "Scrivi indietro: aggiungi una direzione \"Paris\"",
        "text": [
          "Una seconda matrice riporta 11.008 a 4.096. Ogni rilevatore attivo aggiunge al flusso la propria direzione; questo aggiunge una direzione che significa \"Paris\".",
          "L'input viene <b>conservato</b> sul percorso residual; l'MLP si limita a sommare."
        ],
        "subs": {
          "out": "+ direzione \"Paris\""
        },
        "flows": [
          "attivo",
          "+ \"Paris\"",
          "input"
        ]
      },
      {
        "title": "Una gigantesca tabella di ricerca",
        "text": [
          "Leggilo come una <b>memoria key-value</b>: ogni rilevatore è una key (un pattern), la sua direzione di ritorno è il value. L'MLP con gate di Llama (SwiGLU) ha 3 matrici di 4.096 × 11.008: 135 milioni di pesi per blocco, 4,3 miliardi su 32 blocchi.",
          "È circa due terzi dell'intero modello."
        ],
        "subs": {
          "up": "key: 11.008 pattern",
          "down": "value: cosa sommare"
        },
        "metrics": [
          {
            "label": "Pesi MLP / blocco",
            "value": "135 M"
          },
          {
            "label": "Tutti i 32 blocchi",
            "value": "4,3 B su ~7 B"
          }
        ]
      },
      {
        "title": "I blocchi successivi usano il fatto",
        "text": [
          "Più in alto, l'attention copia il segnale \"Paris\" sull'ultimo token, \" is\". In cima, il modello predice \" Paris\" con probabilità 0,92.",
          "L'attention sposta informazioni <b>tra i token</b>; l'MLP aggiunge conoscenza dentro uno solo."
        ],
        "takeaway": "L'attention raccoglie il contesto; l'MLP cerca ciò che sa e lo aggiunge.",
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "\"Paris\""
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dei ricercatori vogliono cambiare il modello così che creda che la Torre Eiffel sia a Roma. Dove dovrebbero guardare per prima cosa?",
        "options": [
          "Il vocabolario del tokenizer",
          "I pesi dell'MLP nei blocchi in cui il fatto viene richiamato",
          "La causal mask",
          "Il softmax finale"
        ],
        "why": "Fatti del genere sono memorizzati per lo più come pattern key-value nei pesi dell'MLP; metodi di editing come ROME modificano pochi pesi dell'MLP per riscrivere un singolo fatto."
      },
      {
        "q": "Cosa fa l'MLP che l'attention non può fare?",
        "options": [
          "Guardare i token precedenti",
          "Aggiungere conoscenza memorizzata al vettore di un singolo token, senza guardare gli altri token",
          "Scegliere il token successivo"
        ],
        "why": "L'attention è l'unica parte che mescola i token. L'MLP lavora su ciascun token separatamente e aggiunge ciò che i suoi pesi hanno memorizzato."
      }
    ]
  },
  "layer-norm": {
    "title": "Tenere i numeri in scala",
    "summary": "Una piccola crescita si accumula su 32 layer finché i numeri fp16 vanno in overflow; una normalizzazione prima di ogni sublayer riscala ciò che legge a dimensione 1.",
    "nodes": {
      "vin": {
        "label": "Vettore del flusso",
        "sub": "ampiezza 1"
      },
      "stack": {
        "label": "32 layer",
        "sub": "senza norm: ciascuno ×3"
      },
      "boom": {
        "label": "Ampiezza in cima",
        "sub": "layer 11: 177.147"
      },
      "norm": {
        "label": "RMSNorm",
        "sub": "dividi per l'ampiezza"
      },
      "sub": {
        "label": "Attention o MLP",
        "sub": "input di ampiezza 1"
      }
    },
    "edges": {
      "v-s": "senza norm",
      "n-u": "ampiezza 1"
    },
    "steps": [
      {
        "title": "Ogni layer può cambiare la scala",
        "text": [
          "Misura un vettore con la sua <b>ampiezza</b>: la media quadratica (RMS) dei suoi numeri. Il vettore di un token entra nella pila con ampiezza 1.",
          "Ora supponi che ogni layer lo renda 3 volte più grande. Poco, ma si accumula."
        ],
        "metrics": [
          {
            "label": "Ampiezza iniziale",
            "value": "1"
          },
          {
            "label": "Per layer",
            "value": "×3"
          }
        ],
        "flows": [
          "ampiezza 1"
        ]
      },
      {
        "title": "La crescita composta esplode",
        "text": [
          "Dopo 10 layer l'ampiezza è 3¹⁰ = 59.049. Dopo 11 è 177.147, oltre 65.504, il numero più grande che fp16 (mezza precisione) può contenere.",
          "I valori diventano infinito e il training si rompe. È un'attivazione che <b>esplode</b>."
        ],
        "metrics": [
          {
            "label": "Layer 11",
            "value": "177.147"
          },
          {
            "label": "Max fp16",
            "value": "65.504"
          }
        ],
        "flows": [
          "177.147"
        ]
      },
      {
        "title": "...e rimpicciolirsi svanisce nel nulla",
        "text": [
          "L'opposto è altrettanto grave. Se ogni layer dimezza l'ampiezza, dopo 32 layer è 0,5³² ≈ 0,0000000002.",
          "Il segnale <b>svanisce</b> nel rumore di arrotondamento e la cima della pila non vede quasi nulla."
        ],
        "subs": {
          "stack": "senza norm: ciascuno ×0,5",
          "boom": "layer 32: 0,0000000002"
        },
        "metrics": [
          {
            "label": "Per layer",
            "value": "×0,5"
          },
          {
            "label": "Layer 32",
            "value": "2 × 10⁻¹⁰"
          }
        ],
        "flows": [
          "≈ 0"
        ]
      },
      {
        "title": "Normalizza prima di ogni sublayer",
        "text": [
          "Il rimedio: prima che l'attention o l'MLP legga il flusso, <b>normalizza</b> una copia. Llama usa RMSNorm: dividi ogni numero per l'RMS del vettore.",
          "Vettore giocattolo [6, 12, −12, 0]: RMS = √((36 + 144 + 144 + 0) / 4) = 9."
        ],
        "subs": {
          "vin": "[6, 12, −12, 0], RMS 9"
        },
        "flows": [
          "RMS 9",
          "RMS 1"
        ],
        "callout": "÷ 9 → [0,67; 1,33; −1,33; 0]"
      },
      {
        "title": "Qualsiasi ampiezza dentro, ampiezza 1 fuori",
        "text": [
          "Un vettore 3 volte più piccolo, [2, 4, −4, 0] con RMS 3, esce esattamente uguale: [0,67; 1,33; −1,33; 0]. La direzione sopravvive; la scala sparisce.",
          "Poi ciascuno dei 4.096 numeri viene moltiplicato per un <b>gain</b> imparato, così il modello può comunque scegliere la propria scala."
        ],
        "subs": {
          "vin": "[2, 4, −4, 0], RMS 3",
          "norm": "÷ RMS, poi × gain"
        },
        "metrics": [
          {
            "label": "Gain per norm",
            "value": "4.096"
          }
        ],
        "flows": [
          "RMS 3",
          "RMS 1"
        ]
      },
      {
        "title": "65 piccole norm tengono stabili 32 layer",
        "text": [
          "In Llama-2-7B una norm sta prima di ogni attention e di ogni MLP, più una in cima: 32 × 2 + 1 = 65. Questo schema <b>pre-norm</b> è quello usato dagli LLM moderni.",
          "Insieme contengono solo 65 × 4.096 = 266.240 pesi, un'inezia rispetto a 7 miliardi."
        ],
        "takeaway": "Riscala ciò che legge ogni sublayer, e una pila di 32 layer resta addestrabile.",
        "subs": {
          "norm": "65 norm nel modello",
          "stack": "ogni sublayer legge ampiezza 1",
          "boom": "norm finale: ampiezza 1 in cima"
        },
        "labels": {
          "v-s": "con norm"
        },
        "metrics": [
          {
            "label": "Norm",
            "value": "65"
          },
          {
            "label": "I loro pesi",
            "value": "266.240"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "RMSNorm (gain 1) riceve [3, 6, −6, 0]. Cosa emette?",
        "options": [
          "[3, 6, −6, 0]",
          "[0,67; 1,33; −1,33; 0]",
          "[0,5; 1; −1; 0]",
          "[0,33; 0,67; −0,67; 0]"
        ],
        "why": "RMS = √((9 + 36 + 36 + 0) / 4) = √20,25 = 4,5, e ogni numero ÷ 4,5 dà la stessa direzione con ampiezza 1."
      },
      {
        "q": "La loss del tuo modello a 48 layer diventa NaN dopo poche centinaia di passi in fp16. Qual è il colpevole più probabile?",
        "options": [
          "Il vocabolario è troppo piccolo",
          "Attivazioni che crescono layer dopo layer fino all'overflow, ad es. una normalizzazione mancante o fuori posto",
          "La causal mask lascia vedere i token futuri"
        ],
        "why": "La crescita si accumula con la profondità; oltre 65.504 un valore fp16 diventa infinito e poi NaN. La normalizzazione prima di ogni sublayer lo impedisce."
      }
    ]
  },
  "positions-rope": {
    "title": "Ordine delle parole: posizioni rotanti",
    "summary": "L'attention da sola non distingue \"dog bites man\" da \"man bites dog\"; RoPE ruota ogni query e key di un angolo fissato dalla sua posizione, così i punteggi dipendono dalla distanza.",
    "nodes": {
      "sa": {
        "label": "Frase A",
        "sub": "\"dog bites man\""
      },
      "sb": {
        "label": "Frase B",
        "sub": "\"man bites dog\""
      },
      "att": {
        "label": "Attention",
        "sub": "senza posizioni"
      },
      "same": {
        "label": "Risultato",
        "sub": "stesso punteggio a ogni distanza"
      },
      "k": {
        "label": "Key",
        "sub": "posizione 2"
      },
      "q": {
        "label": "Query",
        "sub": "posizione 7"
      },
      "rope": {
        "label": "RoPE",
        "sub": "ruota: posizione × 10°"
      },
      "dot": {
        "label": "Prodotto scalare",
        "sub": "il punteggio di attention"
      }
    },
    "edges": {
      "k-r": "pos 2",
      "q-r": "pos 7",
      "r-d": "confronta"
    },
    "steps": [
      {
        "title": "L'attention da sola ignora l'ordine",
        "text": [
          "\"dog bites man\" e \"man bites dog\" usano gli stessi tre vettori di token. Senza posizioni, il punteggio tra due token è uguale che siano a 1 o a 2 parole di distanza.",
          "Da sola, l'attention è <b>cieca all'ordine</b>: confronta contenuti, non posizioni."
        ],
        "metrics": [
          {
            "label": "Significato",
            "value": "opposto"
          },
          {
            "label": "Punteggi",
            "value": "uguali a ogni distanza"
          }
        ],
        "flows": [
          "dog, bites, man",
          "man, bites, dog",
          "uguale"
        ]
      },
      {
        "title": "Ruota ogni vettore in base alla posizione",
        "text": [
          "<b>RoPE</b> (rotary position embedding) divide ogni query e key da 128 numeri in 64 coppie e tratta ogni coppia come una freccia su un quadrante.",
          "Ruota la freccia di posizione × un angolo. Con un esempio di 10° per posizione, la key alla posizione 2 ruota di 20° e la query alla posizione 7 ruota di 70°."
        ],
        "subs": {
          "k": "posizione 2: 20°",
          "q": "posizione 7: 70°"
        },
        "metrics": [
          {
            "label": "Coppie per head",
            "value": "64"
          },
          {
            "label": "Angolo esempio",
            "value": "10° / posizione"
          }
        ],
        "flows": [
          "ruota 20°",
          "ruota 70°"
        ]
      },
      {
        "title": "Conta solo la distanza",
        "text": [
          "Il prodotto scalare di due frecce dipende dall'angolo tra loro: 70° − 20° = 50°, che è (7 − 2) × 10°.",
          "Quindi il punteggio vede la <b>posizione relativa</b>, 5 token indietro, non quella assoluta."
        ],
        "subs": {
          "dot": "fissato dallo scarto di 50°"
        },
        "flows": [
          "50° di scarto"
        ],
        "callout": "70° − 20° = 50° = 5 × 10°"
      },
      {
        "title": "Stessa distanza, stesso punteggio",
        "text": [
          "Sposta entrambi i token 100 posti più avanti, alle posizioni 102 e 107. Ruotano di 1.020° e 1.070°, sempre a 50° di distanza, quindi il punteggio è lo <b>stesso</b>.",
          "Un pattern imparato come \"guarda 5 indietro\" funziona ovunque nel contesto da 4.096 token."
        ],
        "subs": {
          "k": "pos 102: 1.020°",
          "q": "pos 107: 1.070°"
        },
        "labels": {
          "k-r": "pos 102",
          "q-r": "pos 107"
        },
        "metrics": [
          {
            "label": "Scarto",
            "value": "5 token"
          },
          {
            "label": "Punteggio",
            "value": "invariato"
          }
        ],
        "flows": [
          "1.020°",
          "1.070°",
          "50° di scarto"
        ]
      },
      {
        "title": "64 quadranti a 64 velocità",
        "text": [
          "Nel modello reale ogni coppia ruota alla propria <b>frequenza</b>. La più veloce ruota di circa 57° per posizione e segue la parola accanto; la più lenta ruota solo di circa 27° su tutte le 4.096 posizioni e segue le lunghe distanze.",
          "RoPE non aggiunge pesi; ruota query e key, mai i value."
        ],
        "takeaway": "Ruota query e key in base alla posizione, e ogni punteggio sa quanto sono distanti due token.",
        "subs": {
          "rope": "64 coppie, 64 velocità"
        },
        "metrics": [
          {
            "label": "Coppia più veloce",
            "value": "57° / posizione"
          },
          {
            "label": "Coppia più lenta",
            "value": "27° in 4.096"
          },
          {
            "label": "Pesi extra",
            "value": "0"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Con RoPE, una query alla posizione 30 guarda una key alla posizione 25. Gli stessi due token si trovano poi a 1.030 e 1.025. Come si confrontano i due punteggi di attention?",
        "options": [
          "Il secondo è più piccolo, perché le posizioni sono più grandi",
          "Sono uguali, perché conta solo lo scarto di 5 token",
          "Il secondo è più grande, perché ha ruotato di più",
          "RoPE non può gestire posizioni oltre 1.024"
        ],
        "why": "Entrambi i vettori ruotano di un ulteriore 1.000 × angolo, quindi l'angolo tra loro, e il prodotto scalare, resta lo stesso."
      },
      {
        "q": "Cosa cambia RoPE dentro l'attention?",
        "options": [
          "Aggiunge un vettore di posizione imparato a ogni embedding di token",
          "Ruota query e key di un angolo fissato dalla loro posizione",
          "Riordina i token prima dell'attention"
        ],
        "why": "RoPE ruota solo query e key; i value e gli embedding non vengono toccati, e non ha pesi propri."
      }
    ]
  },
  "logits-to-next-token": {
    "title": "Dall'ultimo vettore al token successivo",
    "summary": "Il vettore di \" is\" diventa 32.000 punteggi, softmax li trasforma in probabilità, \" Paris\" ottiene 0,92 e viene scelto, aggiunto in coda, e il ciclo riparte.",
    "nodes": {
      "last": {
        "label": "Ultimo vettore",
        "sub": "\" is\" · blocco 32"
      },
      "unemb": {
        "label": "Unembedding",
        "sub": "4.096 × 32.000"
      },
      "logits": {
        "label": "Logit",
        "sub": "32.000 punteggi"
      },
      "soft": {
        "label": "Softmax",
        "sub": "probabilità, somma 1"
      },
      "pick": {
        "label": "Scegli",
        "sub": "un token"
      },
      "next": {
        "label": "Token succ.",
        "sub": "\" Paris\" · ID GPT-2 6342"
      }
    },
    "edges": {
      "g-s": "exp, dividi",
      "n-l": "aggiungi, ripeti"
    },
    "steps": [
      {
        "title": "Solo l'ultima posizione predice",
        "text": [
          "Il prompt di Ana \"The capital of France is\" ha 5 token, e ciascuno ha il proprio flusso. Per indovinare cosa viene dopo, il modello usa il flusso all'<b>ultima posizione</b>, \" is\", dopo tutti i 32 blocchi."
        ],
        "metrics": [
          {
            "label": "Token del prompt",
            "value": "5"
          },
          {
            "label": "Vettore",
            "value": "4.096 numeri"
          }
        ]
      },
      {
        "title": "Un punteggio per ogni token del vocabolario",
        "text": [
          "Il vettore viene normalizzato ancora una volta, poi moltiplicato per la matrice di unembedding, 4.096 × 32.000 = 131 milioni di pesi. Ne esce un punteggio per ogni token del vocabolario: un <b>logit</b>.",
          "Un logit più alto significa \"ci sta meglio qui\". I logit possono essere qualsiasi numero, anche negativo."
        ],
        "metrics": [
          {
            "label": "Vocabolario",
            "value": "32.000"
          },
          {
            "label": "Matrice",
            "value": "131 M pesi"
          }
        ],
        "flows": [
          "4.096",
          "32.000 logit"
        ],
        "callout": "esempio: \" Paris\" 12,0 · \" the\" 8,6 · \" a\" 8,2 · \" located\" 7,5"
      },
      {
        "title": "Softmax crea probabilità",
        "text": [
          "<b>Softmax</b> eleva e a ogni logit e divide per il totale, così tutti i 32.000 valori sono positivi e sommano a 1.",
          "Uno scarto di 3,4 tra \" Paris\" e \" the\" diventa un rapporto di e³·⁴ ≈ 30: 0,92 contro 0,03 (arrotondato)."
        ],
        "subs": {
          "soft": "\" Paris\" 0,92"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          },
          {
            "label": "Totale",
            "value": "1,00"
          }
        ],
        "flows": [
          "probabilità"
        ],
        "callout": "\" Paris\" 0,92 · \" the\" 0,03 · \" a\" 0,02 · \" located\" 0,01 · resto 0,02"
      },
      {
        "title": "Scegli: prendi il primo o tira i dadi",
        "text": [
          "Il greedy decoding prende sempre il token più probabile. Il <b>sampling</b> ne estrae uno a caso secondo le probabilità: \" Paris\" 92 volte su 100, qualcos'altro 8 volte.",
          "Il corso FDE tratta le <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/next-token-sampling\">strategie di sampling</a> (top-k, top-p) in profondità."
        ],
        "subs": {
          "pick": "\" Paris\" 92 su 100"
        },
        "flows": [
          "\" Paris\"",
          "\" the\""
        ]
      },
      {
        "title": "La temperature ridisegna le probabilità",
        "text": [
          "Prima di softmax, i logit vengono divisi per la <b>temperature</b> T. A T = 0,5 gli scarti raddoppiano e \" Paris\" sale a 0,998.",
          "A T = 2 gli scarti si dimezzano: \" Paris\" scende e le scelte meno probabili vincono più spesso. T bassa per fatti e codice, T più alta per varietà."
        ],
        "subs": {
          "soft": "T = 0,5 → 0,998",
          "pick": "\" Paris\" 998 su 1.000"
        },
        "metrics": [
          {
            "label": "T = 1",
            "value": "0,92"
          },
          {
            "label": "T = 0,5",
            "value": "0,998"
          },
          {
            "label": "T = 2",
            "value": "più bassa"
          }
        ],
        "flows": [
          "÷ T",
          "\" Paris\""
        ]
      },
      {
        "title": "Aggiungi in coda e ripeti",
        "text": [
          "\" Paris\" (ID GPT-2 6342) viene aggiunto in coda. Ora il prompt ha 6 token e l'intera pila gira di nuovo per scegliere il token 7.",
          "Un token per passaggio completo: questo ciclo è la generazione <b>autoregressiva</b>."
        ],
        "takeaway": "Ultimo vettore → 32.000 logit → softmax → scegli uno → aggiungi → ripeti.",
        "subs": {
          "last": "ora 6 token",
          "soft": "probabilità, somma 1"
        },
        "metrics": [
          {
            "label": "Token del prompt",
            "value": "6"
          }
        ],
        "flows": [
          "\" Paris\"",
          "6 token"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Il logit del token A è 2,3 più alto di quello del token B (e²·³ ≈ 10). A temperature 1, come si confrontano le loro probabilità?",
        "options": [
          "A è circa 2,3 volte più probabile di B",
          "A è circa 10 volte più probabile di B",
          "La probabilità di A è più alta di 2,3 punti",
          "Non si può sapere senza gli altri 31.998 logit"
        ],
        "why": "Softmax divide entrambi per lo stesso totale, quindi il rapporto tra due probabilità è e elevato allo scarto dei loro logit, qualunque siano gli altri logit."
      },
      {
        "q": "Uno strumento di completamento del codice deve dare sempre lo stesso completamento, il più probabile. Quale impostazione è adatta?",
        "options": [
          "Temperature 2",
          "Temperature vicina a 0 (o greedy decoding)",
          "Un vocabolario più grande"
        ],
        "why": "Una temperature bassa allarga gli scarti finché il token migliore prende quasi tutta la probabilità; il greedy decoding lo sceglie direttamente."
      }
    ]
  }
});
