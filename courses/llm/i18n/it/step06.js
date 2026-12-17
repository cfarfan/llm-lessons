// Italiano: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "chat-template-special-tokens": {
    "title": "Come una chat diventa un solo testo",
    "summary": "La chat di Ana viene avvolta in token speciali che indicano chi parla; il modello vede una sola sequenza di token e impara a fermarsi al token di fine turno.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "fa una domanda"
      },
      "app": {
        "label": "App di chat",
        "sub": "una lista di messaggi"
      },
      "tmpl": {
        "label": "Chat template",
        "sub": "aggiunge token speciali"
      },
      "seq": {
        "label": "Una sequenza",
        "sub": "tutti i turni in fila"
      },
      "model": {
        "label": "Modello chat",
        "sub": "continua il testo"
      }
    },
    "edges": {
      "a-p": "scrive",
      "p-t": "messaggi",
      "t-s": "token",
      "s-m": "legge",
      "m-p": "risposta"
    },
    "steps": [
      {
        "title": "Una chat è una lista di messaggi",
        "text": [
          "Ana scrive \"What is the capital of France?\". L'app lo salva come messaggio con un <b>ruolo</b>: system (impostazione), user (Ana) o assistant (il modello).",
          "Ma un modello non ha idea di cosa sia un \"messaggio\". Legge solo token."
        ],
        "metrics": [
          {
            "label": "Ruoli",
            "value": "3"
          },
          {
            "label": "Messaggi",
            "value": "1"
          }
        ],
        "flows": [
          "domanda"
        ],
        "callout": "{ role: \"user\", content: \"What is the capital of France?\" }"
      },
      {
        "title": "Il template la appiattisce",
        "text": [
          "Un <b>chat template</b> trasforma la lista in un solo testo. Ogni messaggio è avvolto in marcatori che dicono chi sta parlando e dove finisce il turno.",
          "Questo formato (ChatML) avvolge ogni turno in &lt;|im_start|&gt; … &lt;|im_end|&gt;."
        ],
        "flows": [
          "messaggi",
          "un testo"
        ],
        "callout": "<|im_start|>user What is the capital of France?<|im_end|>"
      },
      {
        "title": "I marcatori sono token speciali",
        "text": [
          "Ogni marcatore è un <b>token speciale</b>: un id riservato aggiunto al vocabolario che non compare mai nel testo del web, così non può confondersi con le parole normali.",
          "Due per turno: uno per aprirlo, uno per chiuderlo."
        ],
        "metrics": [
          {
            "label": "Token speciali / turno",
            "value": "2"
          }
        ],
        "flows": [
          "<|im_start|>",
          "<|im_end|>"
        ]
      },
      {
        "title": "Apri il turno dell'assistente e lascialo continuare",
        "text": [
          "L'app chiude il testo con un turno assistant aperto: &lt;|im_start|&gt;assistant. Questo è il <b>generation prompt</b>.",
          "Il modello fa ciò che fa sempre: predice il token successivo. Qui la continuazione più probabile è una risposta."
        ],
        "subs": {
          "seq": "finisce: …assistant"
        },
        "metrics": [
          {
            "label": "Sequenze viste dal modello",
            "value": "1"
          }
        ],
        "flows": [
          "… assistant"
        ]
      },
      {
        "title": "Si ferma al token di fine turno",
        "text": [
          "Il modello scrive \"The capital of France is Paris.\" e poi emette &lt;|im_end|&gt;. L'app aspetta questo <b>token di fine turno</b>, ferma la generazione e mostra la risposta.",
          "Fermarsi lì è stato imparato, da migliaia di chat di esempio che finiscono allo stesso modo."
        ],
        "flows": [
          "… Paris.",
          "<|im_end|>"
        ],
        "callout": "The capital of France is Paris.<|im_end|>"
      },
      {
        "title": "Template sbagliato, comportamento strano",
        "text": [
          "Dai al modello un formato diverso da quello su cui è stato addestrato e potrebbe non emettere mai il suo token di fine, continuare a scrivere, persino inventare la prossima domanda di Ana. È un <b>template mismatch</b>.",
          "Le librerie leggono il template giusto dai file del modello, quindi usa quello."
        ],
        "takeaway": "I ruoli diventano token speciali; il modello vede un solo testo e si ferma al token di fine turno.",
        "subs": {
          "tmpl": "formato errato"
        },
        "flows": [
          "User: and Spain?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dopo un fine-tune, il tuo modello risponde e poi continua: \"User: thanks! Assistant: you're welcome…\". Qual è la causa più probabile?",
        "options": [
          "Il modello è troppo piccolo",
          "L'inferenza usa un chat template diverso, quindi il token di fine turno non viene mai prodotto o mai intercettato",
          "La temperature è troppo bassa"
        ],
        "why": "Il modello ha imparato a chiudere il turno con un token specifico in un formato specifico. Un formato diverso, o una regola di stop sul token sbagliato, lo lascia andare avanti."
      },
      {
        "q": "Perché un modello chat ha bisogno dei token speciali?",
        "options": [
          "Perché il modello legge solo una sequenza di token, quindi ruoli e fine turno vanno scritti dentro",
          "Per accorciare il testo",
          "Perché il testo del web non ha punteggiatura"
        ],
        "why": "Non esiste un input separato per i \"messaggi\". Chi parla e dove finisce un turno devono essere segnati dentro la sequenza, con id che il testo comune non usa mai."
      }
    ]
  },
  "instruction-and-synthetic-data": {
    "title": "Da dove vengono le conversazioni",
    "summary": "Ben scrive a mano 1.000 chat di esempio; un modello generatore le trasforma in altre 100.000, e i filtri ne scartano metà prima che qualsiasi dato venga usato per il training.",
    "nodes": {
      "ben": {
        "label": "Ben",
        "sub": "scrive a mano"
      },
      "seed": {
        "label": "Set seed",
        "sub": "1.000 chat umane"
      },
      "gen": {
        "label": "Modello generatore",
        "sub": "scrive nuove chat"
      },
      "raw": {
        "label": "Chat sintetiche",
        "sub": "100.000 grezze"
      },
      "filt": {
        "label": "Filtri",
        "sub": "dedup · giudice · verifica"
      },
      "final": {
        "label": "Set di training",
        "sub": "51.000 chat"
      }
    },
    "edges": {
      "b-s": "scrive",
      "s-g": "esempi",
      "r-f": "100.000",
      "f-t": "50.000 tenute",
      "s-t": "1.000"
    },
    "steps": [
      {
        "title": "Gli umani scrivono i primi esempi",
        "text": [
          "Per insegnare a un modello a rispondere, al laboratorio servono <b>instruction data</b>: prompt abbinati a risposte ideali. Ben, un annotatore, li scrive a mano.",
          "Numeri illustrativi: a circa 20 minuti ciascuno, 1.000 buoni esempi richiedono a Ben circa 333 ore."
        ],
        "metrics": [
          {
            "label": "Per esempio",
            "value": "~20 min"
          },
          {
            "label": "1.000 esempi",
            "value": "≈ 333 h"
          }
        ],
        "flows": [
          "prompt + risposta"
        ]
      },
      {
        "title": "Un modello impara lo schema dal seed",
        "text": [
          "Quelle 1.000 chat diventano un seed. A un forte modello generatore ne vengono mostrate alcune e gli si chiede di scriverne di nuove su altri temi, nello stesso stile.",
          "Il testo scritto da un modello per addestrarne un altro sono <b>dati sintetici</b>."
        ],
        "flows": [
          "5 esempi"
        ]
      },
      {
        "title": "100.000 chat in poche ore",
        "text": [
          "Il generatore scrive 100.000 chat, 100× il seed, in ore invece che in mesi. Può anche rendere i prompt più difficili apposta, aggiungendo passaggi e vincoli: <b>instruction evolution</b> (Auto-Evol lo fa in automatico)."
        ],
        "metrics": [
          {
            "label": "Chat grezze",
            "value": "100.000"
          },
          {
            "label": "rispetto al seed",
            "value": "100×"
          }
        ],
        "flows": [
          "nuove chat"
        ]
      },
      {
        "title": "Filtra duro: metà va via",
        "text": [
          "L'output grezzo si ripete e contiene errori. I quasi-duplicati vengono rimossi (Semhash), le risposte verificabili vengono controllate (esegui il codice, verifica i calcoli) e un modello giudice valuta il resto: <b>LLM-as-a-judge</b>.",
          "Qui 50.000 su 100.000 vengono scartate."
        ],
        "subs": {
          "filt": "50.000 rimosse"
        },
        "metrics": [
          {
            "label": "Rimosse",
            "value": "50.000"
          },
          {
            "label": "Tenute",
            "value": "50.000"
          }
        ],
        "flows": [
          "100.000"
        ]
      },
      {
        "title": "Il mix finale",
        "text": [
          "Il set di training sono le 1.000 chat umane più le 50.000 sintetiche filtrate: 51.000. Gli esempi di Ben fissano ancora l'asticella e servono a controllare a campione il resto.",
          "Un modello copia gli errori del suo generatore, quindi la <b>qualità batte la quantità</b>."
        ],
        "takeaway": "Gli umani danno il seme, i modelli moltiplicano, i filtri decidono cosa è abbastanza buono da imparare.",
        "metrics": [
          {
            "label": "Umane",
            "value": "1.000"
          },
          {
            "label": "Sintetiche",
            "value": "50.000"
          },
          {
            "label": "Totale",
            "value": "51.000"
          }
        ],
        "flows": [
          "50.000",
          "1.000"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Il tuo generatore ha scritto 40.000 problemi di matematica con risposta, e sbaglia circa il 10% delle volte. Quale filtro aiuta di più?",
        "options": [
          "Rimuovere i problemi quasi-duplicati",
          "Ricalcolare ogni risposta con una calcolatrice o un risolutore e scartare quelle in disaccordo",
          "Tenere tutto: più dati aiutano sempre"
        ],
        "why": "Quando una risposta si può verificare meccanicamente, verificala. La deduplicazione non trova le risposte sbagliate, e addestrare su 4.000 errori insegna errori."
      },
      {
        "q": "Se un modello può scrivere 100.000 chat in poche ore, perché il laboratorio paga ancora persone come Ben?",
        "options": [
          "I modelli non sanno scrivere in formato chat",
          "Gli esempi umani danno lo stile iniziale, fissano il livello di qualità e colgono i punti ciechi del generatore",
          "La legge impone che i dati di training siano scritti da umani"
        ],
        "why": "I dati sintetici ereditano errori e abitudini del generatore. Esempi scritti e controllati da umani ancorano com'è fatta una buona risposta."
      }
    ]
  }
});
