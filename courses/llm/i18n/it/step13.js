// Italiano: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "interpretability-features": {
    "title": "Trovare idee dentro il modello",
    "summary": "Uno sparse autoencoder divide i 4.096 numeri di un layer in feature leggibili; una si accende per il Golden Gate Bridge e alzarla fa parlare il modello quasi solo di quello.",
    "nodes": {
      "text": {
        "label": "Testo in ingresso",
        "sub": "\"la nebbia avvolgeva il ponte\""
      },
      "act": {
        "label": "Attivazione layer",
        "sub": "4.096 numeri per token"
      },
      "sae": {
        "label": "Sparse autoencoder",
        "sub": "65.536 feature possibili"
      },
      "feat": {
        "label": "Feature Golden Gate",
        "sub": "si attiva sul ponte"
      },
      "out": {
        "label": "Risposta",
        "sub": "…"
      }
    },
    "edges": {
      "t-a": "layer 16",
      "a-s": "dividi",
      "s-f": "una feature",
      "f-a": "alza",
      "a-o": "token succ."
    },
    "steps": [
      {
        "title": "I numeri sono un groviglio",
        "text": [
          "Dentro il modello 7B, diciamo al layer 16, ogni token è un vettore di 4.096 numeri. Vorremmo leggere cosa sta \"pensando\" il modello.",
          "Ma singoli numeri non corrispondono a singole idee: ciascuno reagisce a molte cose scollegate. I ricercatori lo chiamano <b>polisemantico</b>."
        ],
        "metrics": [
          {
            "label": "Numeri",
            "value": "4.096"
          },
          {
            "label": "Idee per numero",
            "value": "molte"
          }
        ],
        "flows": [
          "ponte"
        ]
      },
      {
        "title": "Dividi il vettore in feature",
        "text": [
          "Uno <b>sparse autoencoder</b> è una piccola rete extra addestrata a riscrivere ogni vettore come somma di poche direzioni prese da un grande dizionario, qui 65.536 (illustrativo; il più grande di Anthropic ne aveva 34 milioni), e a ricostruirlo.",
          "\"Sparse\" significa che solo una manciata, circa 50 qui (in quelli reali: qualche centinaio), è attiva per un singolo token."
        ],
        "metrics": [
          {
            "label": "Dizionario",
            "value": "65.536"
          },
          {
            "label": "Attive per token",
            "value": "≈ 50"
          }
        ],
        "flows": [
          "4.096 numeri"
        ]
      },
      {
        "title": "Una feature, un'idea",
        "text": [
          "Molte voci risultano significare una cosa sola. Nello studio di Anthropic del 2024 su Claude 3 Sonnet, una <b>feature</b> si attivava sul Golden Gate Bridge: il suo nome, descrizioni di esso, \"il ponte rosso a San Francisco\".",
          "Su \"The capital of France is\" resta a 0 (numeri illustrativi)."
        ],
        "takeaway": "Le feature trasformano 4.096 numeri aggrovigliati in idee a cui puoi dare un nome.",
        "subs": {
          "feat": "testo ponte: 0,9 · Parigi: 0"
        },
        "metrics": [
          {
            "label": "Testo ponte",
            "value": "0,9"
          },
          {
            "label": "Altro testo",
            "value": "0"
          }
        ],
        "flows": [
          "0,9"
        ]
      },
      {
        "title": "Alzala e il modello cambia",
        "text": [
          "Ora aggiungi la direzione di quella feature nell'attivazione, fissata a 10× il suo valore normale massimo, su ogni token. Questo è lo <b>steering</b>.",
          "Alla domanda \"Qual è la tua forma fisica?\", il modello guidato ha risposto di essere il Golden Gate Bridge."
        ],
        "subs": {
          "text": "\"Qual è la tua forma fisica?\"",
          "out": "\"Sono il Golden Gate Bridge…\""
        },
        "metrics": [
          {
            "label": "Forza feature",
            "value": "× 10"
          }
        ],
        "flows": [
          "domanda",
          "× 10",
          "parla del ponte"
        ]
      },
      {
        "title": "Perché guardare dentro",
        "text": [
          "Leggere le feature mostra quali idee sono attive, per esempio quelle legate all'inganno o al codice insicuro, e lo steering testa se causano quel comportamento.",
          "Questo campo è l'<b>interpretabilità</b>. È giovane: i dizionari di oggi spiegano solo una parte di ciò che fa un modello."
        ],
        "takeaway": "Le feature ci permettono di leggere idee nel modello e testarle alzandole o abbassandole.",
        "metrics": [
          {
            "label": "Leggi",
            "value": "quali idee"
          },
          {
            "label": "Guida",
            "value": "testa la causa"
          }
        ],
        "flows": [
          "leggi",
          "nomina"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Perché i ricercatori usano uno sparse autoencoder invece di leggere direttamente i 4.096 numeri?",
        "options": [
          "I numeri sono cifrati",
          "Ogni numero mescola molte idee; l'autoencoder trova direzioni che corrispondono ciascuna a una sola idea",
          "Fa girare il modello più velocemente",
          "Elimina la necessità del training"
        ],
        "why": "I singoli neuroni sono polisemantici. Riscrivere il vettore come poche feature di un dizionario produce unità che si attivano ciascuna per un concetto riconoscibile."
      },
      {
        "q": "Un team trova una feature \"lingua francese\" e la alza. Cosa si aspetta?",
        "options": [
          "Nulla: le feature descrivono soltanto, non cambiano il comportamento",
          "Il modello tende a scrivere in francese o a parlare della Francia",
          "Il modello dimentica l'inglese per sempre"
        ],
        "why": "Aggiungere la direzione di una feature alle attivazioni spinge il modello verso quell'idea finché lo steering è attivo; i pesi stessi restano invariati."
      }
    ]
  },
  "images-as-patches": {
    "title": "Anche le immagini diventano token",
    "summary": "Ana invia una foto 224 × 224: diventa 196 token patch che lo stesso transformer legge accanto alla sua domanda.",
    "nodes": {
      "photo": {
        "label": "Foto di Ana",
        "sub": "224 × 224 pixel",
        "tag": "immagine"
      },
      "q": {
        "label": "Domanda",
        "sub": "\"Che città è questa?\"",
        "tag": "testo"
      },
      "patches": {
        "label": "Patch",
        "sub": "14 × 14 = 196"
      },
      "enc": {
        "label": "Vision encoder",
        "sub": "un ViT, spesso CLIP"
      },
      "proj": {
        "label": "Proiettore",
        "sub": "→ 4.096 numeri ciascuno"
      },
      "llm": {
        "label": "Modello 7B",
        "sub": "lo stesso transformer"
      },
      "ans": {
        "label": "Risposta",
        "sub": "\" Paris\""
      }
    },
    "edges": {
      "p-pa": "taglia 16 × 16",
      "pa-e": "196 patch",
      "q-l": "token di testo"
    },
    "steps": [
      {
        "title": "Una foto e una domanda",
        "text": [
          "Ana invia una foto di un'alta torre di ferro e chiede: \"Che città è questa?\" Il modello 7B legge solo vettori di token da 4.096 numeri.",
          "Un modello che accetta immagini (o audio) oltre al testo è <b>multimodale</b>. Il trucco è far sembrare l'immagine dei token."
        ],
        "metrics": [
          {
            "label": "Immagine",
            "value": "224 × 224 px"
          },
          {
            "label": "Il modello legge",
            "value": "solo token"
          }
        ],
        "flows": [
          "Che città…"
        ]
      },
      {
        "title": "Taglia l'immagine in quadrati",
        "text": [
          "Affetta la foto in quadrati da 16 × 16 pixel. 224 ÷ 16 = 14, quindi ottieni una griglia 14 × 14: 196 quadrati.",
          "Ogni quadrato è una <b>patch</b>: 16 × 16 pixel × 3 colori = 768 numeri. Le patch hanno il ruolo che hanno le parole nel testo."
        ],
        "metrics": [
          {
            "label": "Griglia",
            "value": "14 × 14"
          },
          {
            "label": "Patch",
            "value": "196"
          },
          {
            "label": "Numeri ciascuna",
            "value": "768"
          }
        ],
        "flows": [
          "196 patch"
        ]
      },
      {
        "title": "Trasforma ogni patch in un vettore",
        "text": [
          "Un <b>vision encoder</b>, un transformer per immagini (ViT), legge tutte le 196 patch e dà a ciascuna un vettore che conosce le sue vicine.",
          "Spesso è addestrato con CLIP, abbinando milioni di immagini alle loro didascalie, così i suoi vettori portano già significati come \"torre di ferro\"."
        ],
        "subs": {
          "patches": "196 vettori patch"
        },
        "flows": [
          "196 × 768"
        ]
      },
      {
        "title": "Portali alla taglia dei vettori di parole",
        "text": [
          "Un piccolo <b>proiettore</b> mappa ogni vettore patch in 4.096 numeri, esattamente la dimensione degli embedding di parole del modello 7B.",
          "Per il modello linguistico, questi 196 vettori ora sembrano altri 196 token."
        ],
        "metrics": [
          {
            "label": "Token immagine",
            "value": "196"
          },
          {
            "label": "Dim. ciascuno",
            "value": "4.096"
          }
        ],
        "flows": [
          "196 vettori",
          "196 × 4.096"
        ]
      },
      {
        "title": "Una sequenza, un transformer",
        "text": [
          "I 196 token immagine e i token di testo della domanda formano <b>una sola sequenza</b>. L'attention lascia che \"città\" guardi le patch della torre, e il modello scrive \" Paris\".",
          "Approfondisci i vision-language model: <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/multimodal-vlm\">modelli multimodali nel corso FDE</a>."
        ],
        "takeaway": "Taglia, codifica, proietta: un'immagine diventa token che lo stesso transformer può leggere.",
        "metrics": [
          {
            "label": "Sequenza",
            "value": "196 imm. + testo"
          },
          {
            "label": "Risposta",
            "value": "\" Paris\""
          }
        ],
        "flows": [
          "immagine",
          "testo",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un modello taglia le immagini in patch da 16 × 16. Quanti token immagine diventa una foto 336 × 336?",
        "options": [
          "196",
          "441",
          "576",
          "21"
        ],
        "why": "336 ÷ 16 = 21 patch per lato, e 21 × 21 = 441 token immagine."
      },
      {
        "q": "Perché serve il proiettore tra il vision encoder e il modello linguistico?",
        "options": [
          "Per comprimere l'immagine in un solo token",
          "Per trasformare ogni vettore patch nella dimensione e nello spazio usati dai vettori di token del modello linguistico",
          "Per tradurre l'immagine in parole inglesi"
        ],
        "why": "Il modello linguistico accetta solo vettori con la forma dei propri embedding (qui 4.096 numeri); il proiettore impara quella mappatura."
      }
    ]
  }
});
