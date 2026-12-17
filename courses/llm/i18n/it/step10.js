// Italiano: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "benchmarks-and-contamination": {
    "title": "Benchmark e come trapelano",
    "summary": "Un nuovo modello ottiene il 90% su un benchmark pubblico di matematica, poi il 60% su una riscrittura inedita delle stesse domande: il test era finito nei suoi dati di training.",
    "nodes": {
      "bench": {
        "label": "Benchmark mate",
        "sub": "1.000 domande + risposte"
      },
      "web": {
        "label": "Web crawl",
        "sub": "testo di training"
      },
      "model": {
        "label": "Nuovo modello",
        "sub": "dal laboratorio"
      },
      "score": {
        "label": "Punteggio",
        "sub": "90% sul benchmark"
      },
      "fresh": {
        "label": "Riscrittura nuova",
        "sub": "stesse abilità, testo nuovo"
      }
    },
    "edges": {
      "b-m": "domande",
      "m-s": "valutato",
      "b-w": "online",
      "w-m": "addestrato su",
      "f-m": "nuovo test"
    },
    "steps": [
      {
        "title": "Un test fisso con risposte note",
        "text": [
          "Un <b>benchmark</b> è un set fisso di domande con risposte note: qui 1.000 problemi di matematica. Ogni laboratorio lo esegue e ottiene un numero confrontabile.",
          "Il nuovo modello del laboratorio risponde e uno script controlla ogni risposta. Ottiene il 90% (numeri illustrativi)."
        ],
        "metrics": [
          {
            "label": "Domande",
            "value": "1.000"
          },
          {
            "label": "Punteggio",
            "value": "90%"
          }
        ],
        "flows": [
          "1.000 dom.",
          "risposte"
        ]
      },
      {
        "title": "Il test è pubblico",
        "text": [
          "Il benchmark è stato pubblicato anni fa. Le sue domande, con le risposte svolte, ora stanno in paper, repo GitHub e post sui forum.",
          "Tutto ciò che è pubblico finisce nel web crawl. Questo è un <b>leak</b>: l'esame è in giro dove studiano gli studenti."
        ],
        "subs": {
          "web": "contiene il test"
        },
        "metrics": [
          {
            "label": "Punteggio",
            "value": "90%"
          }
        ],
        "flows": [
          "D + risposta"
        ]
      },
      {
        "title": "Il modello ha studiato l'esame",
        "text": [
          "Il laboratorio fa pre-training su quel crawl, quindi il modello ha letto molte domande del test accanto alle loro risposte.",
          "Dati del test dentro i dati di training sono <b>contaminazione</b>. Il modello può ricordare risposte invece di risolvere i problemi, e il punteggio non dice più quale delle due cose sia."
        ],
        "subs": {
          "score": "90%, ma perché?"
        },
        "metrics": [
          {
            "label": "Punteggio",
            "value": "90%?"
          }
        ],
        "flows": [
          "memorizzato"
        ]
      },
      {
        "title": "Una riscrittura inedita dice la verità",
        "text": [
          "Riscrivi gli stessi 1.000 problemi con numeri e formulazioni nuove: stesse abilità, stessa difficoltà, mai stati online.",
          "Su questa versione <b>held-out</b> il modello ottiene il 60%. Trenta punti del vecchio punteggio erano memoria, non matematica."
        ],
        "takeaway": "Un grosso calo su una riscrittura significa che il modello aveva visto il test.",
        "subs": {
          "score": "60% sulla riscrittura"
        },
        "metrics": [
          {
            "label": "Set trapelato",
            "value": "90%"
          },
          {
            "label": "Set nuovo",
            "value": "60%"
          },
          {
            "label": "Divario",
            "value": "30 pt"
          }
        ],
        "flows": [
          "nuove dom.",
          "risposte"
        ]
      },
      {
        "title": "Tieni il test fuori dal training",
        "text": [
          "I laboratori combattono il problema con la <b>decontaminazione</b>: cercano nel testo di training le domande del test (lunghe sequenze di parole uguali) e le eliminano.",
          "I valutatori tengono anche set di test privati e scrivono nuove domande dopo la data di training del modello."
        ],
        "takeaway": "Un benchmark misura una capacità solo finché il modello non l'ha mai visto.",
        "subs": {
          "web": "domande test rimosse"
        },
        "labels": {
          "b-w": "filtrato via"
        },
        "metrics": [
          {
            "label": "Fidati del voto se",
            "value": "test mai visto"
          }
        ],
        "flows": [
          "testo pulito"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un modello ottiene il 95% su un benchmark di codice pubblicato nel 2021 e il 55% su uno nuovo scritto il mese scorso allo stesso livello. Qual è il motivo più probabile?",
        "options": [
          "Il nuovo benchmark è più difficile per caso",
          "Il benchmark del 2021 è trapelato nei dati di training",
          "Il modello è peggiorato dal 2021",
          "I benchmark di codice sono sempre rumorosi"
        ],
        "why": "Stessa abilità, stesso livello, grande divario: il vecchio test era probabilmente sul web e nei dati di training, quindi parte del 95% è memoria."
      },
      {
        "q": "Vuoi sapere se un punteggio del 90% è reale. Qual è il controllo efficace più economico?",
        "options": [
          "Eseguire di nuovo lo stesso benchmark",
          "Valutarlo su una versione riscritta delle domande che il modello non può aver visto",
          "Chiedere al modello se ha visto il test"
        ],
        "why": "Rieseguirlo ripete la stessa contaminazione, e il modello non sa riferire in modo affidabile su cosa è stato addestrato. Una versione inedita misura la vera abilità."
      }
    ]
  },
  "perplexity": {
    "title": "Perplexity: quanto è sorpreso il modello",
    "summary": "Un base model legge un testo held-out su cui non è mai stato addestrato: la sua loss media di 1,386 per token diventa una perplexity di 4, incerto come scegliere tra 4 opzioni uguali.",
    "nodes": {
      "text": {
        "label": "Testo held-out",
        "sub": "mai visto in training"
      },
      "model": {
        "label": "Modello A",
        "sub": "base model"
      },
      "probs": {
        "label": "p(token vero succ.)",
        "sub": "0,5 · 0,5 · 0,125 · 0,125"
      },
      "loss": {
        "label": "Loss media",
        "sub": "?"
      },
      "ppl": {
        "label": "Perplexity",
        "sub": "?"
      },
      "modelb": {
        "label": "Modello B",
        "sub": "base model"
      },
      "note": {
        "label": "Non è un voto chat",
        "sub": "non dice se è utile"
      }
    },
    "edges": {
      "t-m": "leggi",
      "m-p": "stime",
      "p-l": "−ln, media",
      "l-p": "e^loss",
      "t-b": "stesso testo",
      "b-p": "loss 1,792"
    },
    "steps": [
      {
        "title": "Valuta ogni stima su testo mai visto",
        "text": [
          "Dai a un base model un testo su cui non è mai stato addestrato e controlla, a ogni posizione, quale probabilità ha dato al token che veniva davvero dopo.",
          "Qui quattro posizioni ottengono 0,5; 0,5; 0,125 e 0,125. Una probabilità bassa significa che il modello è stato colto di sorpresa: alta <b>sorpresa</b>."
        ],
        "metrics": [
          {
            "label": "Posizioni",
            "value": "4"
          },
          {
            "label": "p più bassa",
            "value": "0,125"
          }
        ],
        "flows": [
          "4 token",
          "p = 0,5; 0,125…"
        ]
      },
      {
        "title": "Trasforma le stime in una sola loss",
        "text": [
          "La loss di ogni posizione è −ln p, come nel pre-training: 0,693; 0,693; 2,079 e 2,079. Insieme sommano a 5,545.",
          "Diviso per 4 posizioni, fa una <b>loss media</b> (cross-entropy) di 1,386 per token."
        ],
        "subs": {
          "loss": "1,386 per token"
        },
        "metrics": [
          {
            "label": "Somma delle loss",
            "value": "5,545"
          },
          {
            "label": "Media",
            "value": "1,386"
          }
        ],
        "flows": [
          "5,545 / 4"
        ]
      },
      {
        "title": "Inverti il logaritmo",
        "text": [
          "Eleva e alla loss media: <code>e^1.386 = 4.0</code>. Quel numero è la <b>perplexity</b>.",
          "Stessa informazione della loss, su una scala che si può immaginare."
        ],
        "subs": {
          "ppl": "4,0"
        },
        "metrics": [
          {
            "label": "Loss media",
            "value": "1,386"
          },
          {
            "label": "Perplexity",
            "value": "4,0"
          }
        ],
        "flows": [
          "e^1,386"
        ]
      },
      {
        "title": "Cosa significa \"4\"",
        "text": [
          "Perplexity 4 significa che il modello è, in media, incerto come se stesse scegliendo tra 4 token ugualmente probabili.",
          "Pensala come il <b>fattore di ramificazione</b> del modello. Un modello perfetto vale 1; uno che tira a caso su 32.000 token vale 32.000. Più bassa è meglio."
        ],
        "takeaway": "Perplexity = e^(loss media): il numero di scelte uguali tra cui il modello si sente indeciso.",
        "subs": {
          "ppl": "4,0: come 4 scelte uguali"
        },
        "metrics": [
          {
            "label": "Perfetto",
            "value": "1"
          },
          {
            "label": "Questo modello",
            "value": "4,0"
          },
          {
            "label": "A caso",
            "value": "32.000"
          }
        ]
      },
      {
        "title": "Confronta modelli sullo stesso testo",
        "text": [
          "Il modello B legge lo stesso testo e ha una loss media di 1,792: perplexity <code>e^1.792 = 6.0</code>. Il modello A predice meglio questo testo.",
          "Il confronto è equo solo con lo stesso testo e lo <b>stesso tokenizer</b>: un tokenizer con token più lunghi fa meno stime, ma più difficili."
        ],
        "subs": {
          "ppl": "A: 4,0 · B: 6,0"
        },
        "metrics": [
          {
            "label": "Modello A",
            "value": "4,0"
          },
          {
            "label": "Modello B",
            "value": "6,0"
          }
        ],
        "flows": [
          "stessi 4 token",
          "6,0"
        ]
      },
      {
        "title": "Cosa non può dirti",
        "text": [
          "La perplexity misura quanto bene un modello predice testo. Non misura se le risposte in chat sono utili, vere o sicure.",
          "Dopo l'allineamento, un modello chat ha spesso perplexity <em>più alta</em> sul testo web ma è molto più utile. Usala per i <b>base model</b>; giudica i modelli chat con altri test."
        ],
        "takeaway": "Perplexity più bassa = migliore predizione del token successivo, non miglior assistente.",
        "metrics": [
          {
            "label": "Utile per",
            "value": "base model"
          },
          {
            "label": "Non per",
            "value": "qualità chat"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sullo stesso testo held-out con lo stesso tokenizer, il modello X ha perplexity 8 e il modello Y ha perplexity 5. Cosa puoi dire?",
        "options": [
          "X è migliore: un numero più alto significa più conoscenza",
          "Y predice meglio questo testo",
          "Y sarà il chatbot più utile",
          "Nulla: le perplexity non sono mai confrontabili"
        ],
        "why": "Perplexity più bassa significa meno sorpresa davanti ai veri token successivi. Non dice nulla di diretto sull'utilità in chat."
      },
      {
        "q": "La loss media di un modello su un testo è ln 2 ≈ 0,693. Qual è la sua perplexity?",
        "options": [
          "0,693",
          "2",
          "1,386",
          "0,5"
        ],
        "why": "La perplexity è e elevato alla loss media, ed e^(ln 2) = 2: incerto come il lancio di una moneta tra due token."
      }
    ]
  },
  "arena-elo": {
    "title": "Arena: le persone votano, i rating seguono",
    "summary": "Ana confronta due risposte anonime e sceglie lo sfavorito: il Modello B (1.200) batte il Modello A (1.250), ed entrambi i rating si spostano di 18 punti.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "chiede, legge, vota"
      },
      "arena": {
        "label": "Arena",
        "sub": "nasconde i nomi"
      },
      "a": {
        "label": "Modello A",
        "sub": "rating 1.250"
      },
      "b": {
        "label": "Modello B",
        "sub": "rating 1.200"
      },
      "board": {
        "label": "Classifica",
        "sub": "A 1.250 · B 1.200"
      }
    },
    "edges": {
      "r-d": "voto"
    },
    "steps": [
      {
        "title": "Stesso prompt, due modelli nascosti",
        "text": [
          "Ana scrive un prompt nell'Arena. Il sistema lo invia a due modelli scelti a caso e nasconde quale sia quale.",
          "Questo <b>confronto alla cieca</b> impedisce ai nomi noti di influenzare il voto."
        ],
        "subs": {
          "a": "mostrato come \"Assistente 1\"",
          "b": "mostrato come \"Assistente 2\""
        },
        "metrics": [
          {
            "label": "Nomi mostrati",
            "value": "nessuno"
          }
        ],
        "flows": [
          "prompt",
          "prompt",
          "prompt"
        ]
      },
      {
        "title": "Ana sceglie la risposta migliore",
        "text": [
          "Entrambe le risposte compaiono affiancate. Ana pensa che l'Assistente 2 sia migliore e lo clicca.",
          "Un <b>voto a coppie</b> dice solo \"questo ha battuto quello\", che è facile da giudicare per chiunque."
        ],
        "flows": [
          "risposta 1",
          "risposta 2",
          "2 è migliore"
        ],
        "callout": "La risposta 2 è più chiara. Voto: 2"
      },
      {
        "title": "I rating prevedevano l'opposto",
        "text": [
          "Svelati i nomi: l'Assistente 2 era il Modello B, rating 1.200, contro il Modello A a 1.250 (rating illustrativi). Un divario di 50 punti significava che A era atteso vincente il 57% delle volte.",
          "Quella previsione è il <b>punteggio atteso</b>: <code>1 / (1 + 10^(−50/400)) ≈ 0.57</code> per A, 0,43 per B."
        ],
        "subs": {
          "a": "rating 1.250",
          "b": "rating 1.200"
        },
        "metrics": [
          {
            "label": "A atteso",
            "value": "57%"
          },
          {
            "label": "B atteso",
            "value": "43%"
          }
        ]
      },
      {
        "title": "Il voto sposta entrambi i rating",
        "text": [
          "Un aggiornamento di <b>rating Elo</b> sposta ogni modello di K × (risultato − atteso). Con K = 32: B guadagna 32 × (1 − 0,43) ≈ 18, A perde lo stesso.",
          "Classifica: B 1.218, A 1.232 (K = 32 è illustrativo). Oggi l'Arena ricalcola invece tutti i voti insieme con un modello Bradley–Terry; stessa scala, stessa logica."
        ],
        "subs": {
          "board": "A 1.232 · B 1.218",
          "a": "rating 1.232",
          "b": "rating 1.218"
        },
        "metrics": [
          {
            "label": "Modello B",
            "value": "+18"
          },
          {
            "label": "Modello A",
            "value": "−18"
          }
        ],
        "flows": [
          "vince B"
        ]
      },
      {
        "title": "Le sorprese contano di più",
        "text": [
          "Se avesse vinto A, come previsto, avrebbe guadagnato solo 32 × (1 − 0,57) ≈ 14. Un risultato che i rating avevano previsto insegna poco.",
          "Un <b>upset</b>, la vittoria del modello con rating più basso, sposta i rating di più. Vincere contro modelli forti vale più che vincere contro modelli deboli."
        ],
        "takeaway": "Variazione rating = K × (reale − atteso): la sorpresa guida l'aggiornamento.",
        "metrics": [
          {
            "label": "Upset (vince B)",
            "value": "±18"
          },
          {
            "label": "Atteso (vince A)",
            "value": "±14"
          }
        ]
      },
      {
        "title": "Milioni di voti, una classifica",
        "text": [
          "Dopo milioni di voti su prompt reali, i rating si stabilizzano in una classifica difficile da vincere memorizzando un test.",
          "Il suo punto debole è lo <b>style bias</b>: chi vota tende a preferire risposte più lunghe, sicure e ben formattate, anche quando una risposta breve è più corretta. Oggi l'Arena offre una classifica controllata per stile per correggerlo."
        ],
        "takeaway": "L'Arena classifica ciò che piace alle persone, che è vicino, ma non uguale, a ciò che è corretto.",
        "metrics": [
          {
            "label": "Prompt",
            "value": "utenti reali"
          },
          {
            "label": "Attenzione a",
            "value": "style bias"
          }
        ],
        "flows": [
          "voto",
          "aggiorna"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un modello con rating 1.400 batte un modello con rating 1.100. Di quanto si spostano i loro rating?",
        "options": [
          "Molto, perché il divario è grande",
          "Molto poco, perché il risultato era atteso",
          "Per nulla: solo gli upset cambiano i rating",
          "Esattamente K punti ciascuno"
        ],
        "why": "Con un divario di 300 punti il favorito era atteso vincente circa l'85% delle volte, quindi K × (1 − 0,85) è una variazione piccola."
      },
      {
        "q": "Perché l'Arena nasconde i nomi dei modelli fino a dopo il voto?",
        "options": [
          "Per risparmiare spazio sullo schermo",
          "Così le persone giudicano le risposte, non il marchio",
          "Perché i modelli non hanno nomi"
        ],
        "why": "I nomi noti orientano i voti verso modelli famosi; le coppie alla cieca fanno sì che il voto misuri la risposta stessa."
      }
    ]
  }
});
