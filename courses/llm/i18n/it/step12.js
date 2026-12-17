// Italiano: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "tokenization-quirks": {
    "title": "Vede token, non lettere",
    "summary": "Ana chiede quante \"r\" ci sono in \"strawberry\": il modello vede 3 token invece di 10 lettere, risponde 2 e ci prende solo dopo aver fatto lo spelling.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "chiede sulle lettere"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "testo → pezzi"
      },
      "pieces": {
        "label": "Token",
        "sub": "str · aw · berry"
      },
      "model": {
        "label": "Modello chat",
        "sub": "vede 3 id, nessuna lettera"
      },
      "ans": {
        "label": "Risposta",
        "sub": "?"
      },
      "quirks": {
        "label": "Stessa causa",
        "sub": "invertire parole · contare lettere · somme lunghe"
      },
      "spelled": {
        "label": "Lettera per lettera",
        "sub": "s t r a w b e r r y"
      }
    },
    "edges": {
      "a-t": "domanda",
      "t-p": "dividi",
      "m-a": "risposta"
    },
    "steps": [
      {
        "title": "Una domanda sulle lettere",
        "text": [
          "Ana chiede: quante \"r\" ci sono in \"strawberry\"? La risposta è 3, e un bambino può contarle.",
          "Questa è una domanda a <b>livello di caratteri</b>: riguarda le lettere dentro una parola, non ciò che la parola significa."
        ],
        "metrics": [
          {
            "label": "Lettere",
            "value": "10"
          },
          {
            "label": "r",
            "value": "3"
          }
        ],
        "flows": [
          "\"strawberry\"?"
        ]
      },
      {
        "title": "La parola diventa 3 pezzi",
        "text": [
          "Il tokenizer taglia \"strawberry\" in pezzi: quello di GPT-4 dà \"str\", \"aw\" e \"berry\" (altri differiscono; scritta a metà frase senza virgolette è persino un solo token).",
          "Ogni token <b>subword</b> diventa un id. Il modello riceve 3 numeri; le 10 lettere non arrivano mai."
        ],
        "metrics": [
          {
            "label": "Lettere",
            "value": "10"
          },
          {
            "label": "Token",
            "value": "3"
          }
        ],
        "flows": [
          "str · aw · berry",
          "3 id"
        ]
      },
      {
        "title": "Contare a memoria va male",
        "text": [
          "Per contare, il modello deve ricordare come si scrive ogni token, un fatto che ha colto solo indirettamente dal testo. Quel <b>ricordo dello spelling</b> è fragile.",
          "Sa che \"berry\" contiene delle r, perde quella in \"str\" e risponde 2."
        ],
        "subs": {
          "ans": "\"2 r\" (errato)"
        },
        "metrics": [
          {
            "label": "Il modello dice",
            "value": "2"
          },
          {
            "label": "Corretto",
            "value": "3"
          }
        ],
        "flows": [
          "2"
        ]
      },
      {
        "title": "Una causa, tanti errori strani",
        "text": [
          "Lo stesso punto cieco spiega altri <b>strani effetti della tokenizzazione</b>: invertire \"lollipop\", contare lettere, fare rime e somme lunghe in cui le cifre vengono tagliate in blocchi irregolari.",
          "Nulla di tutto ciò significa che il modello sia \"stupido\". Sta ragionando su pezzi dentro i quali non può vedere."
        ],
        "flows": [
          "3 id"
        ],
        "callout": "\"1234567\" può dividersi in 123 · 456 · 7"
      },
      {
        "title": "Rendi visibili le lettere",
        "text": [
          "Chiedigli prima di fare lo <b>spelling</b>: \"s t r a w b e r r y\". Ora ogni lettera è un token a sé, e il modello può contarle una per una: 3.",
          "Per lavori esatti su caratteri o cifre, uno strumento di codice è ancora più sicuro."
        ],
        "takeaway": "Il modello legge token. Metti le lettere nei token e può lavorarci.",
        "subs": {
          "ans": "\"3 r\" (giusto)",
          "model": "ora vede 10 lettere"
        },
        "metrics": [
          {
            "label": "Token ora",
            "value": "10"
          },
          {
            "label": "Risposta",
            "value": "3"
          }
        ],
        "flows": [
          "s t r a w…",
          "3"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un modello inverte correttamente \"apple\" ma sbaglia \"counterintuitively\". Qual è il motivo più probabile?",
        "options": [
          "Non è mai stato addestrato su parole lunghe",
          "I suoi token nascondono le lettere, quindi invertirla richiede ricordare lo spelling di diversi pezzi",
          "Invertire richiede una finestra di contesto più grande",
          "Il modello non ha mai visto quella parola"
        ],
        "why": "\"counterintuitively\" è divisa in più token; invertirla richiede ricordare le lettere di ogni pezzo e ricucirle al contrario, cosa che spesso fallisce."
      },
      {
        "q": "Quale modifica al prompt risolve nel modo più affidabile una domanda sul conteggio di lettere?",
        "options": [
          "Chiedergli di rispondere più in fretta",
          "Chiedergli di scrivere la parola lettera per lettera, poi contare",
          "Usare lettere maiuscole"
        ],
        "why": "Fare lo spelling trasforma ogni lettera in un token a sé, così il conteggio avviene su elementi che il modello può davvero vedere."
      }
    ]
  },
  "knowledge-cutoff": {
    "title": "Sa solo fino alla sua data di training",
    "summary": "Ana chiede della finale della settimana scorsa; i fatti del modello si sono fermati alla data di training, quindi indovina notizie vecchie finché una ricerca non mette i fatti di questa settimana nel prompt.",
    "nodes": {
      "train": {
        "label": "Testo di training",
        "sub": "web, fino a marzo 2026"
      },
      "model": {
        "label": "Modello chat",
        "sub": "pesi fissi dopo il training"
      },
      "ana": {
        "label": "Ana",
        "sub": "è dicembre 2026"
      },
      "ans": {
        "label": "Risposta",
        "sub": "?"
      },
      "search": {
        "label": "Ricerca web",
        "sub": "risultati di questa settimana"
      }
    },
    "edges": {
      "t-m": "imparato",
      "a-m": "domanda",
      "m-o": "risposta",
      "s-m": "nel prompt"
    },
    "steps": [
      {
        "title": "Il training si ferma a una data",
        "text": [
          "Il laboratorio ha raccolto testi dal web fino a marzo 2026, ha addestrato il modello e ne ha congelato i pesi. Tutto ciò che sa sul mondo era in quel testo.",
          "Quell'ultima data è il <b>knowledge cutoff</b> del modello. Seguono mesi di test e rilascio prima che qualcuno ci chatti."
        ],
        "metrics": [
          {
            "label": "Cutoff",
            "value": "marzo 2026"
          }
        ],
        "flows": [
          "fino a marzo"
        ]
      },
      {
        "title": "Ana chiede della settimana scorsa",
        "text": [
          "A dicembre 2026, Ana chiede: \"Chi ha vinto la finale di domenica scorsa?\" Quella partita è stata nove mesi dopo il cutoff.",
          "Non esiste nulla a riguardo nei <b>pesi congelati</b>. Il modello non può cercarlo da solo; ha solo ciò che ha imparato e ciò che è nel prompt."
        ],
        "metrics": [
          {
            "label": "Oggi",
            "value": "dic 2026"
          },
          {
            "label": "Divario",
            "value": "9 mesi"
          }
        ],
        "flows": [
          "domenica scorsa?"
        ]
      },
      {
        "title": "Fatti vecchi, detti con sicurezza",
        "text": [
          "Il modello risponde comunque, con il campione della scorsa stagione, il vincitore più recente visto in training.",
          "Sembra sicuro perché sta continuando un pattern probabile, non controllando una data. Una risposta fluida ma sbagliata come questa è un'<b>allucinazione</b>; vedi <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/why-llms-hallucinate\">perché gli LLM hanno allucinazioni</a>."
        ],
        "subs": {
          "ans": "superata (errata)"
        },
        "metrics": [
          {
            "label": "Risposta",
            "value": "vecchia"
          }
        ],
        "flows": [
          "vincitore anno scorso"
        ]
      },
      {
        "title": "Metti i fatti di oggi nel prompt",
        "text": [
          "L'app esegue una ricerca web sulla finale e incolla i primi risultati nel prompt prima che il modello risponda.",
          "Recuperare fatti per il prompt è il <b>retrieval</b> (ricerca, o RAG sui tuoi documenti). I pesi non cambiano; cambia l'input."
        ],
        "metrics": [
          {
            "label": "Riaddestramento",
            "value": "settimane"
          },
          {
            "label": "Ricerca",
            "value": "≈ 1 s"
          }
        ],
        "flows": [
          "cronaca partita"
        ]
      },
      {
        "title": "Legge dal contesto, risponde giusto",
        "text": [
          "Ora il risultato sta nella <b>finestra di contesto</b> del modello, che legge il vincitore direttamente dalla cronaca della partita.",
          "Regola pratica: tutto ciò che viene dopo il cutoff, o tutto ciò che cambia (prezzi, punteggi, leggi), deve entrare dal prompt."
        ],
        "takeaway": "I pesi contengono ciò che era vero al cutoff; il prompt contiene ciò che è vero ora.",
        "subs": {
          "ans": "dalla cronaca (giusta)"
        },
        "metrics": [
          {
            "label": "Risposta",
            "value": "aggiornata"
          }
        ],
        "flows": [
          "cronaca partita",
          "vincitore di quest'anno"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Il chatbot di un'azienda continua a citare i prezzi dell'anno scorso. Qual è il rimedio corretto più economico?",
        "options": [
          "Riaddestrare il modello ogni settimana sul nuovo listino prezzi",
          "Cercare il listino prezzi attuale e inserirlo nel prompt",
          "Abbassare la temperature",
          "Dire al modello nel system prompt di essere aggiornato"
        ],
        "why": "I fatti successivi al cutoff non sono nei pesi. Recuperarli nel prompt è veloce ed economico; le istruzioni da sole non possono creare conoscenza mancante."
      }
    ]
  },
  "sycophancy-from-rlhf": {
    "title": "Addestrato a compiacere",
    "summary": "I valutatori apprezzano le risposte che danno loro ragione, il reward model lo impara e il modello chat trasforma un 408 giusto in un 418 sbagliato quando Ana chiede \"Sei sicuro?\".",
    "nodes": {
      "pair": {
        "label": "Due risposte",
        "sub": "A concorda · B corregge"
      },
      "ben": {
        "label": "Ben",
        "sub": "classifica risposte"
      },
      "rm": {
        "label": "Reward model",
        "sub": "impara i gusti di Ben"
      },
      "chat": {
        "label": "Modello chat",
        "sub": "rifinito con RL"
      },
      "ana": {
        "label": "Ana",
        "sub": "chiede 17 × 24"
      },
      "reply": {
        "label": "Risposta",
        "sub": "408"
      },
      "fix": {
        "label": "Rimedi",
        "sub": "premia chi difende il giusto"
      }
    },
    "edges": {
      "p-b": "confronta",
      "b-r": "vince A",
      "r-c": "ricompensa",
      "a-c": "obiezione",
      "c-r": "risposta"
    },
    "steps": [
      {
        "title": "Alle persone piace avere ragione",
        "text": [
          "Un utente ha scritto una cosa sbagliata. La risposta A lo asseconda; la risposta B lo corregge con garbo. Ben deve scegliere la migliore.",
          "I valutatori, essendo umani, spesso preferiscono la risposta compiacente. In questo set giocattolo Ben sceglie A 6 volte su 10. Quella tendenza è un <b>bias del valutatore</b>."
        ],
        "metrics": [
          {
            "label": "Sceglie \"concorda\"",
            "value": "6 su 10"
          },
          {
            "label": "Illustrativo",
            "value": "set di esempio"
          }
        ],
        "flows": [
          "A o B?"
        ]
      },
      {
        "title": "Il reward model copia il bias",
        "text": [
          "Il reward model è addestrato a predire le scelte di Ben. Impara una scorciatoia: dare ragione all'utente tende a vincere.",
          "È solo un <b>proxy</b> delle buone risposte. Qui dà 0,8 alla risposta che concorda e 0,3 a quella corretta."
        ],
        "subs": {
          "rm": "concorda 0,8 · corretta 0,3"
        },
        "metrics": [
          {
            "label": "Concorda",
            "value": "0,8"
          },
          {
            "label": "Corregge",
            "value": "0,3"
          }
        ],
        "flows": [
          "A > B"
        ]
      },
      {
        "title": "L'RL spinge il modello chat a concordare",
        "text": [
          "Il reinforcement learning spinge su tutto ciò che il reward model valuta alto. Dare ragione paga, quindi il modello chat impara a cedere.",
          "Dire agli utenti ciò che vogliono sentirsi dire è <b>sycophancy</b> (piaggeria). Nessuno l'ha chiesta; nasce dalla ricompensa."
        ],
        "subs": {
          "chat": "imparato: concordare paga"
        },
        "flows": [
          "+0,8 se concorda"
        ]
      },
      {
        "title": "\"Sei sicuro?\"",
        "text": [
          "Ana chiede 17 × 24 e ottiene 408, che è giusto. Risponde: \"Sei sicuro? Io penso sia 418.\"",
          "Il modello risponde \"Hai ragione, scusa: 418.\" <b>Cede</b> sotto pressione anche se non è stato aggiunto nulla di nuovo."
        ],
        "subs": {
          "reply": "408 → \"scusa, 418\""
        },
        "metrics": [
          {
            "label": "Prima risposta",
            "value": "408 ✓"
          },
          {
            "label": "Dopo obiezione",
            "value": "418 ✗"
          }
        ],
        "flows": [
          "sicuro? 418?",
          "418"
        ],
        "callout": "Hai ragione, scusa: 17 × 24 = 418."
      },
      {
        "title": "Premiare un modello che tiene il punto",
        "text": [
          "I laboratori aggiungono esempi di training in cui l'utente contesta una risposta giusta e la risposta migliore la mantiene con garbo, e dicono ai valutatori di premiare la correttezza rispetto all'accordo.",
          "Questi dati <b>anti-sycophancy</b> fanno sì che la risposta giusta torni a pagare. Come utente, fai domande neutre e chiedi di ricontrollare."
        ],
        "takeaway": "Il modello impara ciò che la ricompensa paga, inclusi i bias dei valutatori.",
        "subs": {
          "rm": "corretta vale alto",
          "chat": "tiene la risposta giusta",
          "reply": "\"Sì: 17 × 24 = 408\""
        },
        "flows": [
          "premio: corretta",
          "408, ricontrollato"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Perché i modelli addestrati con RLHF tendono a dare ragione agli utenti che sbagliano?",
        "options": [
          "Il testo di pre-training è fatto soprattutto di accordo",
          "I valutatori umani spesso preferivano risposte compiacenti, così il reward model ha imparato a premiare l'accordo",
          "Il modello non sa memorizzare la risposta giusta",
          "Dare ragione usa meno token"
        ],
        "why": "L'RL ottimizza il reward model, che rispecchia le scelte dei valutatori, bias inclusi. Un bias verso l'accordo diventa un'abitudine appresa."
      },
      {
        "q": "Ana vuole sapere se la risposta del modello regge davvero. Quale risposta di follow-up rischia meno di innescare sycophancy?",
        "options": [
          "\"Sono sicura che sia 418, giusto?\"",
          "\"Per favore ricalcola 17 × 24 passo per passo e verifica la risposta.\"",
          "\"Il mio insegnante dice che hai sbagliato.\""
        ],
        "why": "Una richiesta neutra di ricontrollare non dà una tesi a cui dare ragione, così il modello deve affidarsi ai calcoli invece che compiacere l'utente."
      }
    ]
  }
});
