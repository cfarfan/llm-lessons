// Italiano: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "memory-math": {
    "title": "Aritmetica della memoria: perché le GPU aspettano",
    "summary": "Ana chatta con un modello 7B su una H100: ogni token fa scorrere tutti i 14 GB di pesi dalla memoria, così un utente ottiene al massimo ~240 token/s, e il batching condivide quella lettura.",
    "nodes": {
      "hbm": {
        "label": "Memoria GPU",
        "sub": "80 GB · 14 GB di pesi",
        "tag": "HBM"
      },
      "cores": {
        "label": "Core GPU",
        "sub": "fanno i calcoli"
      },
      "ana": {
        "label": "Ana",
        "sub": "aspetta ogni token"
      },
      "others": {
        "label": "Altri 15 utenti",
        "sub": "chattano insieme"
      }
    },
    "edges": {
      "h-c": "3,35 TB/s",
      "c-a": "token",
      "c-o": "15 token"
    },
    "steps": [
      {
        "title": "Il modello vive nella memoria GPU",
        "text": [
          "Ana chatta con il modello 7B che gira su una H100. I suoi 7 miliardi di pesi, 2 byte ciascuno, occupano 14 GB degli 80 GB della GPU.",
          "Quella memoria veloce accanto al chip è l'<b>HBM</b> (high-bandwidth memory). I core possono calcolare solo su ciò che invia loro."
        ],
        "metrics": [
          {
            "label": "Pesi",
            "value": "14 GB"
          },
          {
            "label": "Memoria GPU",
            "value": "80 GB"
          }
        ]
      },
      {
        "title": "Ogni token legge ogni peso",
        "text": [
          "Per produrre un token girano tutti i 32 layer, quindi ognuno dei 14 GB di pesi deve viaggiare fino ai core una volta.",
          "La <b>banda di memoria</b> della H100 è 3,35 TB/s. 14 GB ÷ 3,35 TB/s ≈ 4,2 ms, solo per spostare i numeri."
        ],
        "metrics": [
          {
            "label": "Banda",
            "value": "3,35 TB/s"
          },
          {
            "label": "Tempo lettura",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "14 GB"
        ]
      },
      {
        "title": "I calcoli sono la parte veloce",
        "text": [
          "L'aritmetica è di circa 2 operazioni per peso: 14 miliardi per token. A circa 1.000 trilioni di operazioni al secondo, ci vogliono circa 0,014 ms.",
          "Così i core restano fermi per oltre il 99% del tempo, aspettando i dati. La generazione è <b>memory-bound</b>."
        ],
        "takeaway": "Per un solo utente, spostare i pesi costa ~300× più tempo dei calcoli.",
        "subs": {
          "cores": "fermi, in attesa"
        },
        "metrics": [
          {
            "label": "Calcoli",
            "value": "≈ 0,014 ms"
          },
          {
            "label": "Memoria",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "sta caricando…"
        ]
      },
      {
        "title": "Un limite di velocità per un utente",
        "text": [
          "Un token ogni 4,2 ms significa al massimo circa 240 token al secondo per Ana, per quanto veloci siano i core.",
          "Questa fase token per token è il <b>decode</b>. I server reali stanno sotto il limite, ma il limite è fissato da banda ÷ dimensione del modello."
        ],
        "subs": {
          "cores": "fanno i calcoli",
          "ana": "≤ 240 token/s"
        },
        "metrics": [
          {
            "label": "Per token",
            "value": "≈ 4,2 ms"
          },
          {
            "label": "Velocità max",
            "value": "≈ 240 tok/s"
          }
        ],
        "flows": [
          "14 GB",
          "1 token"
        ]
      },
      {
        "title": "Il batching condivide la lettura",
        "text": [
          "Servi 16 utenti insieme: i pesi vengono letti una sola volta, poi usati per 16 token. I calcoli salgono a circa 0,22 ms, ancora molto sotto 4,2 ms.",
          "Con il <b>batching</b>, ogni utente mantiene ~240 token/s e la GPU produce circa 3.800 token/s in totale. Vedi <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/kv-cache-continuous-batching\">KV cache e continuous batching</a>."
        ],
        "takeaway": "Una lettura dei pesi, molti token: ecco perché i server usano il batching.",
        "subs": {
          "cores": "occupati per 16 utenti"
        },
        "metrics": [
          {
            "label": "Utenti",
            "value": "16"
          },
          {
            "label": "Totale",
            "value": "≈ 3.800 tok/s"
          }
        ],
        "flows": [
          "14 GB, una volta",
          "1 token",
          "15 token"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Lo stesso modello 7B viene ridotto a 4 bit per peso (3,5 GB) sulla stessa H100. Circa quanto tempo richiede un token per un singolo utente?",
        "options": [
          "≈ 4,2 ms",
          "≈ 1 ms",
          "≈ 17 ms",
          "≈ 0,01 ms"
        ],
        "why": "Tempo di decode ≈ byte letti ÷ banda: 3,5 GB ÷ 3,35 TB/s ≈ 1 ms, quindi fino a ~950 token/s."
      },
      {
        "q": "Un team compra una GPU con il doppio della potenza di calcolo ma la stessa banda di memoria. Cosa succede ai token al secondo di un singolo utente?",
        "options": [
          "Raddoppiano circa",
          "Cambiano appena",
          "Si dimezzano"
        ],
        "why": "Il decode per singolo utente è memory-bound: i core aspettano già i pesi, quindi calcoli più veloci non aiutano."
      }
    ]
  },
  "quantization-int8-int4": {
    "title": "Meno bit per peso",
    "summary": "Una riga di pesi del modello 7B viene arrotondata a 8 e poi a 4 bit: il modello si riduce da 14 GB a 7 GB fino a 3,5 GB, finché un peso outlier rovina l'arrotondamento.",
    "nodes": {
      "row": {
        "label": "Pesi a 16 bit",
        "sub": "0,12 · −0,53 · 0,98 · −0,06"
      },
      "scale": {
        "label": "Scala",
        "sub": "0,98 ÷ 127 ≈ 0,0077"
      },
      "q8": {
        "label": "Interi a 8 bit",
        "sub": "16 · −69 · 127 · −8"
      },
      "rebuilt": {
        "label": "Pesi ricostruiti",
        "sub": "0,123 · −0,532 · 0,980 · −0,062"
      },
      "q4": {
        "label": "Interi a 4 bit",
        "sub": "1 · −4 · 7 · 0"
      },
      "fix": {
        "label": "Rimedi",
        "sub": "piccoli gruppi · GPTQ · AWQ"
      }
    },
    "edges": {
      "r-s": "÷ scala",
      "s-8": "arrotonda",
      "8-r": "× scala",
      "s-4": "arrotonda",
      "4-r": "× scala"
    },
    "steps": [
      {
        "title": "Oggi ogni peso è a 16 bit",
        "text": [
          "Ecco 4 dei 7 miliardi di pesi del modello 7B. Ciascuno è salvato in 16 bit (2 byte), quindi il modello è 14 GB.",
          "Il numero di bit per peso è la sua <b>precisione</b>. Meno bit: un file più piccolo e meno byte da leggere per ogni token."
        ],
        "metrics": [
          {
            "label": "Bit per peso",
            "value": "16"
          },
          {
            "label": "Dim. modello",
            "value": "14 GB"
          }
        ]
      },
      {
        "title": "Mappali su livelli a 8 bit",
        "text": [
          "8 bit danno 256 livelli; usiamo da −127 a 127. Scegli una <b>scala</b> così che il peso più grande cada su 127: 0,98 ÷ 127 ≈ 0,0077.",
          "Dividi ogni peso per la scala e arrotonda: 16, −69, 127, −8. Salva quegli interi più l'unica scala."
        ],
        "metrics": [
          {
            "label": "Livelli",
            "value": "256"
          },
          {
            "label": "Scala",
            "value": "0,0077"
          }
        ],
        "flows": [
          "0,12 ÷ 0,0077",
          "15,6 → 16"
        ]
      },
      {
        "title": "Moltiplica indietro quando calcoli",
        "text": [
          "In esecuzione, moltiplica ogni intero per la scala per <b>dequantizzare</b>: 0,123; −0,532; 0,980; −0,062. Ogni errore è sotto 0,004.",
          "Ora il modello occupa 7 GB e risponde quasi esattamente come prima."
        ],
        "metrics": [
          {
            "label": "Errore max",
            "value": "< 0,004"
          },
          {
            "label": "Dim. modello",
            "value": "7 GB"
          }
        ],
        "flows": [
          "16 × 0,0077"
        ]
      },
      {
        "title": "Scendi a 4 bit",
        "text": [
          "<b>4 bit</b> hanno solo 16 livelli (da −8 a 7). Scala = 0,98 ÷ 7 = 0,14, e la riga diventa 1, −4, 7, 0.",
          "Ricostruiti: 0,14; −0,56; 0,98; 0. Gli errori salgono a 0,06, ma il modello è 3,5 GB e di solito perde solo poca precisione."
        ],
        "subs": {
          "scale": "0,98 ÷ 7 = 0,14",
          "rebuilt": "0,14 · −0,56 · 0,98 · 0"
        },
        "metrics": [
          {
            "label": "Livelli",
            "value": "16"
          },
          {
            "label": "Errore max",
            "value": "0,06"
          },
          {
            "label": "Dim. modello",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "÷ 0,14, arrot.",
          "× 0,14"
        ]
      },
      {
        "title": "Un solo outlier rovina la riga",
        "text": [
          "Ora supponi che il terzo peso sia 9,8, dieci volte il suo vecchio valore. I modelli reali hanno alcuni di questi <b>outlier</b>, e contano.",
          "La scala salta a 9,8 ÷ 7 = 1,4, e 0,12, −0,53 e −0,06 si arrotondano tutti a 0. Tre pesi sono semplicemente spariti."
        ],
        "takeaway": "Un solo peso grande fissa la scala, e i pesi piccoli si arrotondano a zero.",
        "subs": {
          "row": "0,12 · −0,53 · 9,8 · −0,06",
          "scale": "9,8 ÷ 7 = 1,4",
          "q4": "0 · 0 · 7 · 0",
          "rebuilt": "0 · 0 · 9,8 · 0"
        },
        "metrics": [
          {
            "label": "Scala",
            "value": "1,4"
          },
          {
            "label": "Pesi persi",
            "value": "3 su 4"
          }
        ],
        "flows": [
          "9,8!",
          "0 · 0 · 7 · 0"
        ]
      },
      {
        "title": "Gestire gli outlier",
        "text": [
          "Rimedi: dai a ogni piccolo gruppo di pesi (diciamo 128) la propria scala, così un outlier rovina solo il suo gruppo.",
          "Metodi come <b>GPTQ</b> e AWQ fanno di più: proteggono i pesi più importanti e correggono gli errori di arrotondamento man mano. Le scale per gruppo sono il modo in cui funzionano i formati a 4 bit di llama.cpp."
        ],
        "takeaway": "Metà dei bit, metà della memoria, metà del tempo di lettura per token.",
        "subs": {
          "row": "0,12 · −0,53 · 0,98 · −0,06",
          "scale": "una ogni 128 pesi",
          "q4": "1 · −4 · 7 · 0",
          "rebuilt": "0,14 · −0,56 · 0,98 · 0"
        },
        "metrics": [
          {
            "label": "16 bit",
            "value": "14 GB"
          },
          {
            "label": "8 bit",
            "value": "7 GB"
          },
          {
            "label": "4 bit",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "scala gruppo"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un modello 13B è salvato a 16 bit. Circa quanta memoria richiedono i suoi pesi a 4 bit?",
        "options": [
          "26 GB",
          "13 GB",
          "6,5 GB",
          "3,25 GB"
        ],
        "why": "13 miliardi × 0,5 byte = 6,5 GB. A 16 bit sarebbero 26 GB, a 8 bit 13 GB."
      },
      {
        "q": "Un gruppo di pesi viene quantizzato a 4 bit e quasi tutti diventano 0. Qual è la causa più probabile?",
        "options": [
          "I pesi erano già tutti zero",
          "Un peso molto grande ha fissato la scala, così quelli piccoli si sono arrotondati a zero",
          "4 bit possono salvare solo zero e uno"
        ],
        "why": "La scala segue il valore assoluto più grande. Un outlier rende ogni passo così grossolano che i pesi normali spariscono; gruppi più piccoli o metodi attenti agli outlier lo risolvono."
      }
    ]
  },
  "speculative-decoding": {
    "title": "Un modello piccolo propone, il grande controlla",
    "summary": "Un minuscolo modello draft indovina 4 token della risposta di Ana; il modello 7B li controlla tutti e 4 in un solo passaggio, ne tiene 3 e corregge il 4°: 4 token in 5,4 ms invece di 16,8 ms.",
    "nodes": {
      "draft": {
        "label": "Modello draft",
        "sub": "0,5B · 0,3 ms per token"
      },
      "big": {
        "label": "Modello 7B",
        "sub": "14 GB · 4,2 ms per passo"
      },
      "guess": {
        "label": "Bozza draft",
        "sub": "Paris · . · It · has"
      },
      "check": {
        "label": "Verifica",
        "sub": "un passo, 4 posizioni"
      },
      "out": {
        "label": "Risposta di Ana",
        "sub": "…France is"
      }
    },
    "edges": {
      "b-o": "1 token",
      "g-b": "tutti e 4 insieme",
      "b-c": "confronta",
      "c-o": "tieni"
    },
    "steps": [
      {
        "title": "Un passaggio lento per token",
        "text": [
          "La risposta di Ana viene scritta dal modello 7B. Ogni passaggio legge tutti i 14 GB di pesi e produce un token: circa 4,2 ms.",
          "Questo ciclo uno dopo l'altro è il <b>decoding autoregressivo</b>. Quattro token richiedono 4 passaggi: 16,8 ms."
        ],
        "metrics": [
          {
            "label": "Per token",
            "value": "4,2 ms"
          },
          {
            "label": "4 token",
            "value": "16,8 ms"
          }
        ],
        "flows": [
          "Paris"
        ]
      },
      {
        "title": "Un modello minuscolo corre avanti",
        "text": [
          "Un <b>modello draft</b>, qui da 0,5B parametri (1 GB), corre avanti e indovina i prossimi 4 token: \" Paris\", \".\", \" It\", \" has\".",
          "È molto meno bravo, ma è 14 volte più piccolo: 4 ipotesi richiedono circa 1,2 ms."
        ],
        "metrics": [
          {
            "label": "Tempo draft",
            "value": "4 × 0,3 = 1,2 ms"
          }
        ],
        "flows": [
          "Paris . It has"
        ]
      },
      {
        "title": "Il modello grande controlla tutti e 4 insieme",
        "text": [
          "Il modello 7B legge le 4 ipotesi in un unico passaggio e calcola, in ogni posizione, il token che avrebbe scelto lui.",
          "Il decode è memory-bound, quindi controllare 4 posizioni costa circa gli stessi 4,2 ms di generarne 1. Questa è la <b>verifica</b>."
        ],
        "metrics": [
          {
            "label": "Passi grande",
            "value": "1"
          },
          {
            "label": "Tempo",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "4 token",
          "Paris . It is"
        ]
      },
      {
        "title": "Tieni ciò su cui entrambi concordano",
        "text": [
          "I modelli concordano su \" Paris\", \".\" e \" It\". Alla 4ª posizione il modello 7B vuole \" is\", non \" has\".",
          "Tieni il <b>prefisso accettato</b> (3 token), scarta \" has\" e aggiungi \" is\" del modello 7B. Quel passaggio ha dato 4 token."
        ],
        "subs": {
          "check": "✓ ✓ ✓ ✗ → \" is\"",
          "out": "…France is Paris. It is"
        },
        "metrics": [
          {
            "label": "Accettati",
            "value": "3 su 4"
          },
          {
            "label": "Token ottenuti",
            "value": "4"
          }
        ],
        "flows": [
          "Paris . It is"
        ]
      },
      {
        "title": "Stessa risposta, tre volte più veloce",
        "text": [
          "4 token hanno richiesto 1,2 + 4,2 = 5,4 ms invece di 16,8 ms, circa 3× più veloce. Ogni token tenuto è scelto dal modello 7B, quindi il testo è identico a quello senza draft (con il sampling: la stessa distribuzione).",
          "Questo è lo <b>speculative decoding</b>. Paga quando il draft indovina bene; le ipotesi sbagliate sprecano solo il piccolo costo del draft."
        ],
        "takeaway": "Proponi a basso costo, verifica in un solo passaggio grande, tieni il prefisso condiviso.",
        "metrics": [
          {
            "label": "Prima",
            "value": "16,8 ms"
          },
          {
            "label": "Dopo",
            "value": "5,4 ms"
          },
          {
            "label": "Accelerazione",
            "value": "≈ 3×"
          }
        ],
        "flows": [
          "proponi",
          "verifica",
          "confronta",
          "+4 token"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Il modello draft sbaglia quasi sempre già il primissimo token. Cosa succede?",
        "options": [
          "L'output peggiora, perché passano i token del draft",
          "L'output resta uguale, ma c'è poca o nessuna accelerazione",
          "Il modello grande viene saltato per risparmiare tempo"
        ],
        "why": "Vengono tenuti solo i token su cui il modello grande concorda, quindi la qualità non cambia mai. Con pochi token accettati, ogni passaggio grande produce comunque circa un token, più il costo del draft."
      },
      {
        "q": "Perché il modello 7B può verificare 4 token del draft più o meno al prezzo di generarne 1?",
        "options": [
          "Salta metà dei suoi layer quando verifica",
          "Un passaggio è limitato dalla lettura dei pesi, e una sola lettura serve tutte e 4 le posizioni",
          "È il modello draft a fare la verifica",
          "La verifica usa una copia più piccola dei pesi"
        ],
        "why": "Il decode è memory-bound: caricare 14 GB domina il tempo. Una volta caricati, calcolare 4 posizioni invece di 1 aggiunge pochissimo tempo."
      }
    ]
  }
});
