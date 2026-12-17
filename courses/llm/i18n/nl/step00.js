// Nederlands: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "one-prompt-journey": {
    "title": "Eén prompt, één token",
    "summary": "Ana typt \"The capital of France is\" en volgt de prompt door de hele machine tot \" Paris\" eruit komt en de lus opnieuw begint.",
    "nodes": {
      "ana": {
        "label": "Ana's prompt",
        "sub": "\"The capital of France is\""
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "5 tokens → 5 id's"
      },
      "emb": {
        "label": "Embeddings",
        "sub": "5 × 4.096 getallen"
      },
      "layers": {
        "label": "32 lagen",
        "sub": "mengen de 5 vectoren"
      },
      "scores": {
        "label": "Scores",
        "sub": "één per vocab-token: 32.000"
      },
      "pick": {
        "label": "Kies er één",
        "sub": "\" Paris\" (0,92)"
      }
    },
    "edges": {
      "a-t": "tekst",
      "t-e": "id's",
      "e-l": "vectoren",
      "l-s": "laatste vector",
      "s-p": "kansen",
      "p-a": "voeg toe"
    },
    "steps": [
      {
        "title": "Ana typt vijf woorden",
        "text": [
          "Ana typt <em>The capital of France is</em> en drukt op Enter. Een groot taalmodel doet er één ding mee: het raadt het <b>volgende token</b>, een klein stukje tekst.",
          "Volg de prompt door de machine, vak voor vak."
        ],
        "metrics": [
          {
            "label": "Getypte woorden",
            "value": "5"
          }
        ]
      },
      {
        "title": "Tekst wordt token-id's",
        "text": [
          "Een model kan geen letters lezen. De <b>tokenizer</b> knipt de tekst in stukjes die hij kent en vervangt elk stukje door een getal.",
          "Ana's prompt wordt 5 tokens: The, capital, of, France, is."
        ],
        "metrics": [
          {
            "label": "Tokens",
            "value": "5"
          }
        ],
        "flows": [
          "tekst"
        ],
        "callout": "GPT-2-id's: 464 · 3139 · 286 · 4881 · 318"
      },
      {
        "title": "Elk id wordt een lijst getallen",
        "text": [
          "Elk id kiest een rij uit een tabel. Die rij is een <b>embedding</b>: 4.096 getallen die voor het token staan.",
          "Nu is de prompt 5 lijsten van 4.096 getallen, 20.480 getallen in totaal. Vanaf hier is alles rekenwerk."
        ],
        "metrics": [
          {
            "label": "Getallen per token",
            "value": "4.096"
          },
          {
            "label": "Voor 5 tokens",
            "value": "20.480"
          }
        ],
        "flows": [
          "5 id's"
        ]
      },
      {
        "title": "32 lagen mengen de tokens",
        "text": [
          "De vectoren gaan door 32 <b>lagen</b>. In elke laag kijkt elk token naar de eerdere tokens, haalt op wat het nodig heeft en wordt daarna bewerkt.",
          "Bovenaan draagt de vector bij <em>is</em> de betekenis \"een hoofdstad, van Frankrijk, komt hierna\"."
        ],
        "metrics": [
          {
            "label": "Lagen",
            "value": "32"
          },
          {
            "label": "Parameters",
            "value": "7 miljard"
          }
        ],
        "flows": [
          "5 vectoren"
        ]
      },
      {
        "title": "Eén score voor elk token dat het kent",
        "text": [
          "Alleen de laatste vector wordt gebruikt. Die wordt omgezet in één score voor elk van de 32.000 tokens in het vocabulaire, en die scores in <b>kansen</b> die optellen tot 1.",
          "\" Paris\" krijgt 0,92, \" the\" 0,03, \" a\" 0,02, \" located\" 0,01 (illustratieve getallen)."
        ],
        "subs": {
          "scores": "Paris 0,92 · the 0,03 · a 0,02"
        },
        "metrics": [
          {
            "label": "Vocabulaire",
            "value": "32.000"
          },
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "laatste vector"
        ]
      },
      {
        "title": "Kies, voeg toe, herhaal",
        "text": [
          "Het model kiest \" Paris\" en voegt het toe. De prompt is nu 6 tokens lang, en de hele rit draait opnieuw voor het volgende token.",
          "Eén token per rit, tot een stoptoken of een lengtelimiet. Tekst op deze manier genereren heet <b>autoregressief</b>."
        ],
        "takeaway": "Een LLM is een lus: tekst erin, één token eruit, toevoegen, herhalen.",
        "subs": {
          "ana": "\"The capital of France is Paris\""
        },
        "metrics": [
          {
            "label": "Tokens nu",
            "value": "6"
          },
          {
            "label": "Tokens per rit",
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
        "q": "Ana vraagt om een antwoord van 300 tokens. Hoeveel ritten door de 32 lagen maakt het model ongeveer om dat te schrijven?",
        "options": [
          "1, het hele antwoord komt er in één keer uit",
          "Ongeveer 32, één per laag",
          "Ongeveer 300, één per token",
          "Ongeveer 32.000, één per vocabulairetoken"
        ],
        "why": "Elke rit levert één token op, dat vóór de volgende rit wordt toegevoegd. Een antwoord van 300 tokens kost dus ongeveer 300 ritten."
      },
      {
        "q": "Waar gebeurt de keuze van het model voor \" Paris\" eigenlijk?",
        "options": [
          "De tokenizer zoekt het op in een feitentabel",
          "De laatste vector wordt omgezet in kansen over alle 32.000 tokens en er wordt er één gekozen",
          "De embedding van \" France\" bevat al het woord \" Paris\"",
          "De 32 lagen stemmen elk voor één woord"
        ],
        "why": "Alleen de laatste stap kiest: scores voor het hele vocabulaire worden kansen, en daaruit wordt het volgende token gekozen."
      }
    ]
  },
  "what-a-model-is": {
    "title": "Een model is alleen maar getallen",
    "summary": "Een 7B-model is een bestand van 14 GB met 7 miljard getallen. Dezelfde code met willekeurige getallen brabbelt; met getrainde getallen zegt het \" Paris\".",
    "nodes": {
      "w": {
        "label": "Gewichtenbestand",
        "sub": "7.000.000.000 getallen"
      },
      "code": {
        "label": "Modelcode",
        "sub": "een paar honderd regels"
      },
      "ana": {
        "label": "Ana",
        "sub": "\"The capital of France is\""
      },
      "out": {
        "label": "Output",
        "sub": "volgend token"
      },
      "lab": {
        "label": "Het lab",
        "sub": "duizenden GPU's"
      }
    },
    "edges": {
      "a-c": "prompt",
      "w-c": "laadt",
      "c-o": "token",
      "l-w": "zetjes"
    },
    "steps": [
      {
        "title": "Download een model, krijg een bestand",
        "text": [
          "Download een \"7B\"-model en je krijgt één groot bestand. Erin zitten 7 miljard getallen die <b>gewichten</b> (of parameters) heten.",
          "Geen woorden, geen feiten, geen regels die iemand heeft opgeschreven. Alleen getallen."
        ],
        "metrics": [
          {
            "label": "Gewichten",
            "value": "7 miljard"
          }
        ]
      },
      {
        "title": "Elk getal kost 2 bytes",
        "text": [
          "Elk gewicht wordt opgeslagen als een 16-bits getal: 2 bytes. 7 miljard × 2 bytes = 14 GB, en daarom zijn modelbestanden zo groot.",
          "Zie elk gewicht als één <b>draaiknop</b> op een gigantisch mengpaneel."
        ],
        "subs": {
          "w": "7 miljard knoppen · 14 GB"
        },
        "metrics": [
          {
            "label": "Bytes per stuk",
            "value": "2"
          },
          {
            "label": "Bestandsgrootte",
            "value": "14 GB"
          }
        ],
        "callout": "0.0132, -0.4107, 0.2290, …"
      },
      {
        "title": "Kleine code maakt antwoorden van de knoppen",
        "text": [
          "De <b>modelcode</b> is kort: een paar honderd regels die de getallen van de prompt vermenigvuldigen met en optellen bij de gewichten.",
          "Die code is voor elk model met deze vorm gelijk. De code bepaalt hoe er gerekend wordt; de gewichten bepalen wat eruit komt."
        ],
        "metrics": [
          {
            "label": "Code",
            "value": "~ 300 regels"
          },
          {
            "label": "Gewichten",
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
        "title": "Willekeurige knoppen: wartaal",
        "text": [
          "Zet alle 7 miljard knoppen op willekeurige waarden en draai dezelfde code. Ana krijgt onzin terug.",
          "Hier begint elk model: <b>random initialization</b>. De code is prima; de getallen betekenen nog niets."
        ],
        "subs": {
          "w": "willekeurige waarden"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "≈ 1 op 32.000"
          }
        ],
        "flows": [
          "prompt",
          "zq"
        ],
        "callout": "\"…is zq lamp ownership 77\""
      },
      {
        "title": "Trainen verandert alleen de getallen",
        "text": [
          "Het lab toont het model biljoenen tokens aan tekst. Na elke batch krijgt elke knop een piepklein zetje richting betere gokken.",
          "Dat is <b>training</b>. Het schrijft nooit code of regels; het verandert alleen de 7 miljard getallen."
        ],
        "subs": {
          "w": "getraind op 2 biljoen tokens"
        },
        "metrics": [
          {
            "label": "Trainingstekst",
            "value": "2 biljoen tokens"
          },
          {
            "label": "Rekenkracht",
            "value": "GPU's × weken"
          }
        ],
        "flows": [
          "zetje"
        ]
      },
      {
        "title": "Getrainde knoppen: Paris",
        "text": [
          "Dezelfde code, dezelfde prompt, nieuwe getallen. Nu is de output \" Paris\" met kans 0,92.",
          "Een <b>model</b> is dus code plus gewichten, en in de gewichten zit alles wat het heeft geleerd. Vervang het bestand en je vervangt het model."
        ],
        "takeaway": "Dezelfde code, andere getallen, ander model. Trainen verandert alleen de getallen.",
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
        "q": "Twee bedrijven brengen 7B-modellen uit die exact dezelfde modelcode gebruiken. Waarom kunnen ze zich compleet anders gedragen?",
        "options": [
          "Een van de twee moet de code stiekem hebben veranderd",
          "Hun gewichten verschillen, omdat ze op andere data zijn getraind",
          "Het ene bestand is 14 GB en het andere 7 GB",
          "Ze gebruiken andere tokenizers; de gewichten maken niet uit"
        ],
        "why": "Gedrag zit in de gewichten. Dezelfde architectuur met andere trainingsdata levert andere getallen op, en dus een ander model."
      },
      {
        "q": "Een model met 13 miljard parameters wordt opgeslagen met 2 bytes per gewicht. Hoe groot is het bestand ongeveer?",
        "options": [
          "13 GB",
          "26 GB",
          "6,5 GB",
          "2 GB"
        ],
        "why": "13 miljard gewichten × 2 bytes = 26 miljard bytes ≈ 26 GB. Parameters × bytes per parameter geeft de grootte."
      }
    ]
  }
});
