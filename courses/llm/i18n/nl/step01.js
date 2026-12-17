// Nederlands: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "neuron-weighted-sum": {
    "title": "Eén neuron: vermenigvuldigen, optellen, buigen",
    "summary": "Een speelgoedneuron met 3 inputs en 4 eigen getallen: je kunt elke som uit je hoofd doen en zien wat een gewicht en een bias zijn.",
    "nodes": {
      "i1": {
        "label": "Input 1",
        "sub": "x₁ = 2"
      },
      "i2": {
        "label": "Input 2",
        "sub": "x₂ = 1"
      },
      "i3": {
        "label": "Input 3",
        "sub": "x₃ = 3"
      },
      "sum": {
        "label": "Gewogen som",
        "sub": "inputs × gewichten"
      },
      "relu": {
        "label": "ReLU",
        "sub": "max(0, z)"
      },
      "out": {
        "label": "Output",
        "sub": "?"
      }
    },
    "edges": {
      "i1-s": "2",
      "i2-s": "1",
      "i3-s": "3"
    },
    "steps": [
      {
        "title": "Er komen drie getallen binnen",
        "text": [
          "Elk neuraal netwerk, ook een 7B-model, is opgebouwd uit één piepklein onderdeel: het <b>neuron</b>.",
          "Dit neuron ontvangt drie getallen: 2, 1 en 3. Zijn taak is om daar één getal van te maken."
        ],
        "metrics": [
          {
            "label": "Inputs",
            "value": "2, 1, 3"
          }
        ],
        "flows": [
          "2",
          "1",
          "3"
        ]
      },
      {
        "title": "Vermenigvuldig elk getal met zijn gewicht",
        "text": [
          "Elke input heeft een <b>gewicht</b> dat bepaalt hoe zwaar hij meetelt: 0,5, −1 en 0,25. Een negatief gewicht duwt het resultaat omlaag.",
          "2 × 0,5 = 1, 1 × −1 = −1, 3 × 0,25 = 0,75."
        ],
        "subs": {
          "sum": "1 − 1 + 0,75"
        },
        "labels": {
          "i1-s": "× 0,5",
          "i2-s": "× −1",
          "i3-s": "× 0,25"
        },
        "metrics": [
          {
            "label": "Gewichten",
            "value": "0,5, −1, 0,25"
          }
        ],
        "flows": [
          "1",
          "−1",
          "0,75"
        ]
      },
      {
        "title": "Tel ze op, plus een bias",
        "text": [
          "Tel de drie producten op en voeg nog één eigen getal van het neuron toe, de <b>bias</b> (hier 0,5). Die verschuift het resultaat omhoog of omlaag, wat de inputs ook zijn.",
          "1 − 1 + 0,75 + 0,5 = 1,25."
        ],
        "subs": {
          "sum": "1 − 1 + 0,75 + 0,5 = 1,25"
        },
        "metrics": [
          {
            "label": "Bias",
            "value": "0,5"
          },
          {
            "label": "Som",
            "value": "1,25"
          }
        ]
      },
      {
        "title": "Buigen: negatieve getallen worden nul",
        "text": [
          "Tot slot buigt een <b>activatiefunctie</b> het resultaat. De bekendste, ReLU, behoudt positieve getallen en maakt negatieve getallen 0.",
          "1,25 is positief, dus het mag door. Het neuron geeft 1,25 terug: het \"vuurt\"."
        ],
        "takeaway": "Een neuron: vermenigvuldigen, optellen, buigen.",
        "subs": {
          "out": "1,25"
        },
        "metrics": [
          {
            "label": "Output",
            "value": "1,25"
          }
        ],
        "flows": [
          "1,25",
          "1,25"
        ]
      },
      {
        "title": "Andere inputs: het blijft stil",
        "text": [
          "Nu zijn de inputs 0, 3 en 1. 0 − 3 + 0,25 + 0,5 = −2,25. ReLU maakt er 0 van.",
          "Het neuron blijft <b>stil</b>: dit is niet het patroon waar het naar zoekt. Een neuron is een kleine detector."
        ],
        "subs": {
          "i1": "x₁ = 0",
          "i2": "x₂ = 3",
          "i3": "x₃ = 1",
          "sum": "0 − 3 + 0,25 + 0,5 = −2,25",
          "out": "0"
        },
        "metrics": [
          {
            "label": "Som",
            "value": "−2,25"
          },
          {
            "label": "Output",
            "value": "0"
          }
        ],
        "flows": [
          "−3",
          "−2,25",
          "0"
        ]
      },
      {
        "title": "Leren betekent de 4 getallen veranderen",
        "text": [
          "Dit neuron bezit 4 <b>parameters</b>: 3 gewichten en 1 bias. Verander er één en het detecteert iets anders: zet gewicht 2 op 0 en de inputs 0, 3, 1 geven nu 0,75.",
          "Training kiest deze getallen. Een 7B-model bestaat uit 7 miljard van deze getallen."
        ],
        "takeaway": "Gewichten en biases zijn de parameters; training verandert alleen die.",
        "subs": {
          "sum": "0 + 0 + 0,25 + 0,5 = 0,75",
          "out": "0,75"
        },
        "labels": {
          "i2-s": "× 0"
        },
        "metrics": [
          {
            "label": "Dit neuron",
            "value": "4 parameters"
          },
          {
            "label": "Een 7B-model",
            "value": "7 miljard"
          }
        ],
        "flows": [
          "0",
          "0,75",
          "0,75"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een neuron heeft gewichten 1 en 2, bias −4 en ReLU. De inputs zijn 1 en 1. Wat is de output?",
        "options": [
          "−1",
          "0",
          "3",
          "7"
        ],
        "why": "1 × 1 + 1 × 2 − 4 = −1. ReLU maakt elke negatieve som 0, dus het neuron geeft 0 terug."
      },
      {
        "q": "Wat kan een neuron dankzij de bias doen wat met alleen gewichten niet kan?",
        "options": [
          "Zijn output omhoog of omlaag schuiven, zelfs als elke input 0 is",
          "De vorige input onthouden",
          "Zijn output altijd positief maken",
          "Kiezen welke inputs het leest"
        ],
        "why": "Als alle inputs 0 zijn, is de gewogen som altijd 0 ongeacht de gewichten. De bias verschuift de drempel waarop het neuron gaat vuren."
      }
    ]
  },
  "layers-and-activations": {
    "title": "Lagen stapelen neuronen",
    "summary": "Een netwerk met 41 parameters leest korte reviews en leert dat \"not\" de betekenis van \"great\" en \"bad\" omkeert, iets wat één laag gewone sommen niet kan.",
    "nodes": {
      "in": {
        "label": "Review",
        "sub": "not=1 · great=1 · bad=0"
      },
      "l1": {
        "label": "Laag 1",
        "sub": "4 neuronen"
      },
      "l2": {
        "label": "Laag 2",
        "sub": "4 neuronen"
      },
      "out": {
        "label": "Output",
        "sub": "1 neuron"
      },
      "rule": {
        "label": "Alleen gewone sommen",
        "sub": "×2 en dan ×3 is gewoon ×6: stapelen voegt niets toe"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Neuronen naast elkaar vormen een laag",
        "text": [
          "Een review wordt omgezet in 3 getallen: bevat hij \"not\", \"great\", \"bad\"? Vier neuronen lezen dezelfde 3 getallen, elk met eigen gewichten.",
          "Naast elkaar vormen ze een <b>laag</b>: 3 getallen erin, 4 eruit. 3 × 4 gewichten + 4 biases = 16 parameters."
        ],
        "subs": {
          "l1": "4 neuronen · 16 params"
        },
        "metrics": [
          {
            "label": "Laag 1",
            "value": "16 parameters"
          }
        ],
        "flows": [
          "3 getallen"
        ],
        "callout": "\"not great\""
      },
      {
        "title": "De volgende laag leest de vorige",
        "text": [
          "Laag 2 leest de 4 getallen van laag 1, niet de review. Stel dat één neuron in laag 1 vuurt op \"great\" en een ander op \"not\". Dan kan een neuron in laag 2 alleen vuren als beide vuren: \"not great\".",
          "Lagen tussen input en output zijn <b>verborgen lagen</b>: kenmerken gebouwd uit kenmerken."
        ],
        "subs": {
          "l2": "4 neuronen · 20 params"
        },
        "metrics": [
          {
            "label": "Laag 2",
            "value": "4 × 4 + 4 = 20"
          }
        ],
        "flows": [
          "4 getallen"
        ],
        "callout": "vuurt op \"not\" EN \"great\""
      },
      {
        "title": "Van input naar output in één doorgang",
        "text": [
          "Eén outputneuron zet die 4 getallen om in een score: 0,1, dus \"not great\" is negatief.",
          "Lagen op een rij vormen een <b>netwerk</b>. Het onze heeft 16 + 20 + 5 = 41 parameters."
        ],
        "subs": {
          "out": "score 0,1 · negatief"
        },
        "metrics": [
          {
            "label": "Parameters",
            "value": "41"
          },
          {
            "label": "\"not great\"",
            "value": "0,1"
          }
        ],
        "flows": [
          "not great",
          "4 getallen",
          "0,1"
        ]
      },
      {
        "title": "Zonder de buiging klappen lagen in elkaar",
        "text": [
          "Zonder buiging is elke laag alleen vermenigvuldigen en optellen. Vermenigvuldig met 2 en daarna met 3: dat is één keer vermenigvuldigen met 6. Elke stapel van zulke lagen is gelijk aan één laag.",
          "Eén <b>lineaire</b> laag kan \"not\" niet leren: \"great\" moet hoog scoren maar \"not great\" laag, \"bad\" laag maar \"not bad\" hoog. Het gewicht op \"not\" zou tegelijk negatief en positief moeten zijn."
        ],
        "subs": {
          "out": "\"not bad\" scoorde ook 0,1"
        },
        "metrics": [
          {
            "label": "Lagen, geen buiging",
            "value": "= 1 laag"
          }
        ]
      },
      {
        "title": "Met de buiging loont diepte",
        "text": [
          "Zet ReLU achter elk neuron en elke laag kan kenmerken aan- en uitzetten, zodat stapelen echte regels bouwt. \"not bad\" scoort nu 0,9.",
          "Veel lagen achter elkaar is <b>deep learning</b>. Ons 7B-model stapelt 32 grote lagen."
        ],
        "takeaway": "Lagen bouwen kenmerken uit kenmerken, maar alleen met een buiging ertussen.",
        "subs": {
          "out": "\"not bad\" 0,9 · positief",
          "rule": "met ReLU ertussen voegt elke laag nieuwe vormen toe"
        },
        "metrics": [
          {
            "label": "\"not great\"",
            "value": "0,1"
          },
          {
            "label": "\"not bad\"",
            "value": "0,9"
          }
        ],
        "flows": [
          "not bad",
          "ReLU",
          "0,9"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een teamgenoot stapelt 10 lagen maar vergeet elke activatiefunctie. Wat krijgt die?",
        "options": [
          "Een netwerk dat 10 keer zo slim is als één laag",
          "Iets dat niet meer kan dan één enkele laag",
          "Een netwerk dat helemaal niet te trainen is",
          "Een netwerk dat alleen maar 0 teruggeeft"
        ],
        "why": "Vermenigvuldigen-en-optellen gevolgd door vermenigvuldigen-en-optellen blijft één keer vermenigvuldigen-en-optellen. Zonder buiging ertussen klappen de lagen in elkaar tot één laag."
      },
      {
        "q": "Een laag heeft 10 inputs en 5 neuronen. Hoeveel parameters heeft die laag?",
        "options": [
          "15",
          "50",
          "55",
          "60"
        ],
        "why": "Elk van de 5 neuronen heeft 10 gewichten en 1 bias: 5 × 10 + 5 = 55."
      }
    ]
  },
  "loss-and-gradient-descent": {
    "title": "Loss en de stap bergafwaarts",
    "summary": "Een model met één gewicht raadt 6 terwijl het antwoord 10 is. Meet hoe fout het zit, bepaal welke kant het gewicht op moet en zet een kleine stap.",
    "nodes": {
      "x": {
        "label": "Input",
        "sub": "x = 2"
      },
      "m": {
        "label": "Model",
        "sub": "gok = w × x · w = 3"
      },
      "g": {
        "label": "Gok",
        "sub": "6"
      },
      "t": {
        "label": "Juiste antwoord",
        "sub": "10"
      },
      "loss": {
        "label": "Loss",
        "sub": "(6 − 10)² = 16"
      },
      "grad": {
        "label": "Gradient",
        "sub": "helling van loss t.o.v. w"
      }
    },
    "edges": {
      "l-gr": "helling",
      "gr-m": "duw w"
    },
    "steps": [
      {
        "title": "Een gok en het juiste antwoord",
        "text": [
          "Het kleinst mogelijke model: één gewicht, w = 3. Het vermenigvuldigt de input met w. Voor x = 2 raadt het 6.",
          "Het trainingsvoorbeeld zegt dat het antwoord 10 is. Dat bekende juiste antwoord is het <b>doel</b> (target)."
        ],
        "metrics": [
          {
            "label": "Gok",
            "value": "6"
          },
          {
            "label": "Doel",
            "value": "10"
          }
        ],
        "flows": [
          "2",
          "6"
        ]
      },
      {
        "title": "Loss: één getal voor \"hoe fout\"",
        "text": [
          "Trek af en kwadrateer: (6 − 10)² = 16. Dat getal is de <b>loss</b>. Nul betekent perfect; groter betekent slechter.",
          "Kwadrateren maakt elke misser positief en bestraft grote missers zwaarder."
        ],
        "metrics": [
          {
            "label": "Loss",
            "value": "16"
          }
        ],
        "flows": [
          "6",
          "10"
        ]
      },
      {
        "title": "Welke kant is bergafwaarts?",
        "text": [
          "De <b>gradient</b> is de helling van de loss als w verandert. Hier is die −16: w een beetje verhogen verlaagt de loss ongeveer 16 keer zo veel.",
          "De gradient wijst bergopwaarts, dus we stappen de andere kant op."
        ],
        "subs": {
          "grad": "helling = −16 · verhoog w"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16"
          },
          {
            "label": "Gradient",
            "value": "−16"
          }
        ],
        "flows": [
          "−16"
        ],
        "callout": "helling = 4 × (2w − 10) = −16"
      },
      {
        "title": "Een kleine stap bergafwaarts",
        "text": [
          "Nieuwe w = oude w − <b>learning rate</b> × gradient. Met een rate van 0,1: 3 − 0,1 × (−16) = 4,6.",
          "Nu is de gok 9,2 en de loss (9,2 − 10)² = 0,64. Eén stap bracht hem van 16 naar 0,64."
        ],
        "takeaway": "Stap tegen de gradient in, beetje bij beetje.",
        "subs": {
          "m": "gok = w × x · w = 4,6",
          "g": "9,2",
          "loss": "(9,2 − 10)² = 0,64"
        },
        "metrics": [
          {
            "label": "Learning rate",
            "value": "0,1"
          },
          {
            "label": "Loss",
            "value": "16 → 0,64"
          }
        ],
        "flows": [
          "w = 4,6",
          "9,2"
        ]
      },
      {
        "title": "Een te grote stap schiet voorbij",
        "text": [
          "Ga terug naar w = 3 en gebruik een rate van 0,3: 3 + 0,3 × 16 = 7,8. De gok springt naar 15,6.",
          "De loss is (15,6 − 10)² = 31,36, slechter dan waar hij begon. Voorbij het dal stappen heet <b>overshooting</b>."
        ],
        "subs": {
          "m": "gok = w × x · w = 7,8",
          "g": "15,6",
          "loss": "(15,6 − 10)² = 31,36"
        },
        "metrics": [
          {
            "label": "Learning rate",
            "value": "0,3"
          },
          {
            "label": "Loss",
            "value": "16 → 31,36"
          }
        ],
        "flows": [
          "w = 7,8",
          "15,6"
        ]
      },
      {
        "title": "Herhaal: gradient descent",
        "text": [
          "Terug naar een rate van 0,1 en w = 4,6. Volgende gradient: −3,2, dus w = 4,92, gok 9,84, loss 0,03. Elke stap verkleint hem.",
          "Raden, meten, stappen, herhalen: <b>gradient descent</b>. Een 7B-model trainen is deze lus, met 7 miljard knoppen tegelijk. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/neural-net-gradient-descent\">De uitleg uit de FDE-cursus</a>."
        ],
        "takeaway": "Trainen = meet de loss, volg de gradient omlaag, herhaal.",
        "subs": {
          "m": "gok = w × x · w = 4,92",
          "g": "9,84",
          "loss": "(9,84 − 10)² ≈ 0,03",
          "grad": "helling = −3,2"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16 → 0,64 → 0,03"
          }
        ],
        "flows": [
          "9,84",
          "loss",
          "−3,2",
          "w = 4,92"
        ]
      }
    ],
    "quiz": [
      {
        "q": "De trainingsloss springt op en neer en wordt steeds slechter in plaats van te dalen. Wat is de meest waarschijnlijke eerste fix?",
        "options": [
          "De learning rate verhogen zodat hij sneller ontsnapt",
          "De learning rate verlagen",
          "De lossfunctie verwijderen",
          "Meer lagen toevoegen"
        ],
        "why": "Een loss die stuitert en groeit is het overshooting-patroon: elke stap springt voorbij het dal. Kleinere stappen lossen het op."
      },
      {
        "q": "De gradient voor een gewicht is +5. Welke kant moet gradient descent dat gewicht op bewegen?",
        "options": [
          "Omhoog, met de gradient mee",
          "Omlaag, tegen de gradient in",
          "Laten staan, de gradient is positief dus het zit goed",
          "Op 5 zetten"
        ],
        "why": "De gradient wijst bergopwaarts: het gewicht verhogen zou de loss verhogen. Gradient descent stapt de tegenovergestelde kant op."
      }
    ]
  },
  "backpropagation": {
    "title": "Backprop: schuld stroomt terug",
    "summary": "Een speelgoednetwerk met twee lagen geeft 6 in plaats van 10. Eén terugwaartse doorgang geeft elk gewicht zijn deel van de schuld, met alleen de getallen uit de voorwaartse doorgang.",
    "nodes": {
      "x": {
        "label": "Input",
        "sub": "x = 2"
      },
      "l1": {
        "label": "Laag 1",
        "sub": "h = a × x · a = 1,5"
      },
      "l2": {
        "label": "Laag 2",
        "sub": "y = b × h · b = 2"
      },
      "loss": {
        "label": "Loss",
        "sub": "(6 − 10)² = 16"
      },
      "rule": {
        "label": "Kettingregel",
        "sub": "schuld in × wat het gewicht raakte"
      }
    },
    "edges": {
      "x-1": "2",
      "1-2": "3",
      "2-l": "6"
    },
    "steps": [
      {
        "title": "Voorwaarts: 2 → 3 → 6",
        "text": [
          "Twee gewichten, a = 1,5 en b = 2. Input 2 wordt h = 3, dan y = 6. Het doel is 10, dus de loss is 16.",
          "De getallen van input naar loss doorrekenen is de <b>forward pass</b>. Bewaar de getallen: de terugweg heeft ze nodig."
        ],
        "metrics": [
          {
            "label": "Output",
            "value": "6"
          },
          {
            "label": "Loss",
            "value": "16"
          }
        ],
        "flows": [
          "2",
          "3",
          "6"
        ]
      },
      {
        "title": "Begin bij de loss",
        "text": [
          "Hoe verandert de loss als y beweegt? De <b>afgeleide</b> is 2 × (6 − 10) = −8: verhoog y een beetje en de loss daalt ongeveer 8 keer zo veel.",
          "Die −8 is de schuld bij de output. Die reist terug langs de pijlen."
        ],
        "metrics": [
          {
            "label": "Schuld bij y",
            "value": "−8"
          }
        ],
        "flows": [
          "−8"
        ],
        "callout": "dLoss/dy = 2 × (y − 10) = −8"
      },
      {
        "title": "Laag 2 verdeelt de schuld",
        "text": [
          "Gewicht b vermenigvuldigde h = 3, dus zijn schuld is −8 × 3 = −24. De schuld die verder teruggaat naar h is −8 × b = −16.",
          "Schulden schakel voor schakel vermenigvuldigen is de <b>kettingregel</b>."
        ],
        "subs": {
          "l2": "b = 2 · schuld −8 × 3 = −24"
        },
        "metrics": [
          {
            "label": "Schuld voor b",
            "value": "−24"
          },
          {
            "label": "Schuld bij h",
            "value": "−16"
          }
        ],
        "flows": [
          "−16"
        ]
      },
      {
        "title": "Laag 1 krijgt zijn deel",
        "text": [
          "Gewicht a vermenigvuldigde x = 2, dus zijn schuld is −16 × 2 = −32.",
          "Schuld van de loss terugsturen naar de eerste laag heet <b>backpropagation</b>."
        ],
        "subs": {
          "l1": "a = 1,5 · schuld −16 × 2 = −32"
        },
        "metrics": [
          {
            "label": "Schuld voor a",
            "value": "−32"
          },
          {
            "label": "Schuld voor b",
            "value": "−24"
          }
        ]
      },
      {
        "title": "Elk gewicht stapt tegelijk",
        "text": [
          "Met een learning rate van 0,01: a = 1,5 + 0,32 = 1,82 en b = 2 + 0,24 = 2,24. Nu is y = 2 × 1,82 × 2,24 ≈ 8,15 en de loss ≈ 3,41.",
          "Eén <b>backward pass</b> kost ongeveer twee keer een forward pass en geeft alle 7 miljard gewichten tegelijk hun schuld."
        ],
        "takeaway": "Voorwaarts voor de loss, terugwaarts om elk gewicht de schuld te geven, dan allemaal een stap.",
        "subs": {
          "l1": "h = a × x · a = 1,82",
          "l2": "y = b × h · b = 2,24",
          "loss": "(8,15 − 10)² ≈ 3,41"
        },
        "labels": {
          "1-2": "3,64",
          "2-l": "8,15"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16 → 3,41"
          }
        ],
        "flows": [
          "2",
          "3,64",
          "8,15"
        ]
      }
    ],
    "quiz": [
      {
        "q": "In een keten x → (× a) → h → (× b) → y, welke getallen heeft backprop nodig om de schuld voor a te berekenen?",
        "options": [
          "Alleen de loss",
          "De schuld bij y, het gewicht b en de input x",
          "Alleen het gewicht a zelf",
          "De schuld voor b en verder niets"
        ],
        "why": "De kettingregel vermenigvuldigt schakel voor schakel: schuld bij y × b geeft de schuld bij h, en × x geeft de schuld voor a. Daarom worden de getallen uit de forward pass bewaard."
      },
      {
        "q": "Waarom kost één trainingsstap ongeveer drie forward passes aan rekenkracht?",
        "options": [
          "Het model draait drie keer om te stemmen",
          "Eén forward pass, plus een backward pass die ongeveer twee keer zoveel kost",
          "Elke laag wordt drie keer berekend voor nauwkeurigheid",
          "De optimizer leest de trainingsdata drie keer opnieuw"
        ],
        "why": "De backward pass doet ongeveer twee keer het werk van de forward pass (schuld voor zowel de gewichten als de inputs van elke laag), dus één stap is ongeveer 1 + 2 = 3."
      }
    ]
  }
});
