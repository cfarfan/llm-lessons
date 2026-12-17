// Italiano: lessons for roadmap step 14. Translated from lessons/step14.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "explain-chatgpt-end-to-end": {
    "title": "Colloquio: \"Com'è stato costruito ChatGPT?\"",
    "summary": "Un selezionatore chiede come nasce un modello chat; rispondi in sette fasi, dal testo del web ai token serviti, nominando una trappola comune per ciascuna.",
    "nodes": {
      "int": {
        "label": "Selezionatore",
        "sub": "fa la domanda"
      },
      "data": {
        "label": "Dati web",
        "sub": "crawl e pulizia"
      },
      "pre": {
        "label": "Pre-training",
        "sub": "loss token succ."
      },
      "sft": {
        "label": "SFT chat",
        "sub": "chat template"
      },
      "pref": {
        "label": "Preferenze",
        "sub": "RLHF o DPO"
      },
      "rl": {
        "label": "RL ragionamento",
        "sub": "verifica risposte"
      },
      "eval": {
        "label": "Valutazione",
        "sub": "test e voti"
      },
      "serve": {
        "label": "Serving",
        "sub": "token per token"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Rispondi per fasi",
        "text": [
          "Il selezionatore vuole l'intera storia, dal testo grezzo alla risposta sullo schermo. Non iniziare dalla matematica dell'attention.",
          "Dai una <b>risposta per fasi</b>: nomina prima le sette fasi, poi percorri ciascuna con un numero e una trappola. Mostra che vedi l'intero sistema."
        ],
        "metrics": [
          {
            "label": "Fasi",
            "value": "7"
          },
          {
            "label": "Per fase",
            "value": "1 numero, 1 trappola"
          }
        ],
        "callout": "Spiegami passo per passo com'è stato costruito ChatGPT."
      },
      {
        "title": "1–2. Dati e pre-training",
        "text": [
          "Scarica il web, filtralo e deduplicane le pagine (Llama 3 ha usato ~15T token), poi addestra su migliaia di GPU per settimane a predire il token successivo.",
          "Il risultato è un <b>base model</b>. Trappola: non è ancora un chatbot; continua soltanto il testo."
        ],
        "metrics": [
          {
            "label": "Token",
            "value": "≈ 15T"
          },
          {
            "label": "Calcolo",
            "value": "migliaia di GPU"
          }
        ],
        "flows": [
          "15T token"
        ],
        "callout": "Trappola: un base model continua il testo; non risponde."
      },
      {
        "title": "3. Insegna il formato chat",
        "text": [
          "Avvolgi conversazioni umane e sintetiche in un chat template e fai fine-tuning, valutando solo i token dell'assistente. Questo è il <b>supervised fine-tuning</b> (SFT).",
          "Trappola: addestra troppo forte su dati ristretti e il modello dimentica le abilità generali."
        ],
        "metrics": [
          {
            "label": "Loss su",
            "value": "token risposta"
          }
        ],
        "flows": [
          "base → chat"
        ],
        "callout": "Trappola: dati ristretti → catastrophic forgetting."
      },
      {
        "title": "4. Impara ciò che le persone preferiscono",
        "text": [
          "Annotatori come Ben classificano coppie di risposte; RLHF (reward model + RL) o DPO spinge il modello verso quelle preferite. Questo è il <b>preference tuning</b>.",
          "Trappola: il modello impara anche i bias dei valutatori, come dare ragione all'utente."
        ],
        "metrics": [
          {
            "label": "Scelta",
            "value": "0,8"
          },
          {
            "label": "Scartata",
            "value": "0,3"
          }
        ],
        "flows": [
          "0,8 vs 0,3"
        ],
        "callout": "Trappola: premia l'accordo → sycophancy."
      },
      {
        "title": "5. Premia il ragionamento che torna",
        "text": [
          "Per matematica e codice, campiona 8 risposte, controlla quali sono giuste e premia quelle sopra la media (GRPO). Questo è il <b>reasoning RL</b>; i modelli imparano a pensare prima di rispondere.",
          "Trappola: pensare costa token e tempo, e le domande facili non ci guadagnano nulla."
        ],
        "metrics": [
          {
            "label": "Campioni",
            "value": "8"
          },
          {
            "label": "Giuste",
            "value": "3"
          }
        ],
        "flows": [
          "3 su 8 giuste"
        ],
        "callout": "Trappola: pensare a lungo su domande facili spreca denaro."
      },
      {
        "title": "6. Misuralo onestamente",
        "text": [
          "Esegui benchmark su domande held-out e <b>voti a coppie</b> alla cieca (un'arena) per capire come le persone giudicano le risposte.",
          "Trappola: un test trapelato gonfia i punteggi, come il 90% su un set pubblico contro il 60% su una riscrittura inedita."
        ],
        "metrics": [
          {
            "label": "Set trapelato",
            "value": "90%"
          },
          {
            "label": "Set nuovo",
            "value": "60%"
          }
        ],
        "flows": [
          "testalo"
        ],
        "callout": "Trappola: contaminazione: 90% trapelato vs 60% nuovo."
      },
      {
        "title": "7. Servilo, un token alla volta",
        "text": [
          "Ogni risposta: tokenizza, esegui 32 layer, valuta 32.000 token, scegline uno, aggiungilo in coda, ripeti. Questa è l'<b>inferenza</b>, e ogni token legge tutti i pesi.",
          "Trappola: è la memoria, non i calcoli, a fissare la velocità (~4,2 ms per token per 14 GB su una H100); batching, quantizzazione e draft aiutano."
        ],
        "takeaway": "Dati → pre-train → SFT → preferenze → RL ragionamento → eval → serving, con una trappola ciascuna.",
        "metrics": [
          {
            "label": "Per token",
            "value": "≈ 4,2 ms"
          },
          {
            "label": "Fasi",
            "value": "7 su 7"
          }
        ],
        "flows": [
          "rilascia"
        ],
        "callout": "Trappola: il decode è memory-bound, non compute-bound."
      }
    ],
    "quiz": [
      {
        "q": "Il selezionatore chiede: \"Dopo il pre-training, perché non puoi rilasciare il modello come chatbot?\"",
        "options": [
          "Non ha ancora visto abbastanza token",
          "Continua soltanto il testo; deve ancora imparare il formato chat e com'è fatta una buona risposta",
          "Non può girare su GPU finché non è quantizzato",
          "Non ha ancora un vocabolario"
        ],
        "why": "Il pre-training dà conoscenza e fluidità. L'SFT insegna il formato a turni, e il preference tuning insegna quali risposte vogliono le persone."
      },
      {
        "q": "Gli utenti segnalano che il modello abbandona risposte giuste quando lo contestano. Quale fase guardi per prima?",
        "options": [
          "Pulizia dei dati web",
          "Preference tuning",
          "Quantizzazione",
          "Tokenizzazione"
        ],
        "why": "La sycophancy nasce dal premiare ciò che preferiscono i valutatori; dare ragione spesso vince, quindi la ricompensa e i suoi dati sono il primo posto dove intervenire."
      }
    ]
  }
});
