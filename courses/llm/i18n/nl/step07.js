// Nederlands: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "sft-loss-on-answers": {
    "title": "Fine-tuning beoordeelt alleen het antwoord",
    "summary": "Supervised fine-tuning gebruikt dezelfde next-token-loss als pre-training, maar bij een chat met template worden de 12 prompttokens gemaskeerd, zodat alleen de 8 antwoordtokens worden beoordeeld.",
    "nodes": {
      "ex": {
        "label": "Eén chatvoorbeeld",
        "sub": "20 tokens"
      },
      "prompt": {
        "label": "Prompttokens",
        "sub": "template + vraag"
      },
      "ans": {
        "label": "Antwoordtokens",
        "sub": "antwoord + eindtoken"
      },
      "loss": {
        "label": "Loss",
        "sub": "volgend token, −ln p"
      }
    },
    "edges": {
      "e-l": "alle 20",
      "e-p": "12",
      "e-a": "8",
      "p-l": "gemaskeerd",
      "a-l": "beoordeeld"
    },
    "steps": [
      {
        "title": "Dezelfde loss, nieuwe data",
        "text": [
          "<b>Supervised fine-tuning</b> (SFT) traint het vooraf getrainde model op chatvoorbeelden zoals die uit de vorige stap. Het doel blijft gelijk: voorspel elk volgend token, loss −ln p.",
          "Eén voorbeeld: Ana's vraag en het antwoord in de chat template, 20 tokens."
        ],
        "metrics": [
          {
            "label": "Tokens",
            "value": "20"
          },
          {
            "label": "Doel",
            "value": "volgend token"
          }
        ],
        "flows": [
          "20 tokens"
        ]
      },
      {
        "title": "Twee soorten tokens",
        "text": [
          "Eenvoudig geteld (regeleinden niet meegeteld) zijn 12 tokens de prompt: speciale tokens plus \"What is the capital of France?\". 8 zijn de <b>assistenttokens</b>: \"The capital of France is Paris.\" plus het end-of-turn-token.",
          "Maar één van deze twee moet het model leren schrijven."
        ],
        "metrics": [
          {
            "label": "Prompt",
            "value": "12"
          },
          {
            "label": "Antwoord",
            "value": "8"
          }
        ],
        "flows": [
          "12 prompt",
          "8 antwoord"
        ]
      },
      {
        "title": "Maskeer de prompt",
        "text": [
          "De promptposities krijgen een <b>loss-masker</b>: hun label wordt op −100 gezet, wat PyTorch's loss overslaat. Het model leest ze nog wel als context, maar wordt er nooit op beoordeeld."
        ],
        "subs": {
          "prompt": "gelezen, niet beoordeeld"
        },
        "flows": [
          "genegeerd"
        ],
        "callout": "labels: −100 × 12"
      },
      {
        "title": "Beoordeel het antwoord, inclusief het stoppen",
        "text": [
          "De loss wordt alleen gemiddeld over de 8 antwoordtokens: 8 van de 20 posities tellen mee. De laatste daarvan is het end-of-turn-token, dus het model <b>leert ook te stoppen</b>."
        ],
        "subs": {
          "loss": "gemiddelde over 8 tokens"
        },
        "metrics": [
          {
            "label": "Beoordeeld",
            "value": "8 van 20"
          },
          {
            "label": "Aandeel",
            "value": "40%"
          }
        ],
        "flows": [
          "8 beoordeeld"
        ]
      },
      {
        "title": "Waarom niet ook de vraag beoordelen?",
        "text": [
          "De prompt beoordelen zou training besteden aan <b>de gebruiker nadoen</b>: raden wat mensen vragen, niet hoe te antwoorden. Met het masker gaat elke gradient naar het gedrag van de assistent.",
          "Dezelfde next-token-loss als pre-training; alleen de beoordeelde posities zijn veranderd."
        ],
        "takeaway": "SFT = next-token-loss op chats, met de prompt gemaskeerd zodat alleen het antwoord wordt geleerd.",
        "flows": [
          "antwoord"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een trainingschat heeft 300 prompttokens en 50 antwoordtokens. Hoeveel posities dragen bij aan de loss als de prompt is gemaskeerd?",
        "options": [
          "350",
          "300",
          "50",
          "1"
        ],
        "why": "Alleen de tokens van de assistent worden beoordeeld. De 300 prompttokens worden nog wel als context gelezen, maar hun labels worden genegeerd."
      },
      {
        "q": "Je datapijplijn maskeert per ongeluk ook het end-of-turn-token samen met de prompt. Wat zie je waarschijnlijk?",
        "options": [
          "Antwoorden die niet stoppen en maar doorlopen",
          "Kortere antwoorden",
          "Helemaal geen verandering"
        ],
        "why": "Het model leert het eindtoken alleen uitstoten als die positie wordt beoordeeld. Gemaskeerd leert het nooit wanneer het moet stoppen."
      }
    ]
  },
  "catastrophic-forgetting": {
    "title": "Leer een beetje, vergeet een hoop",
    "summary": "Het lab fine-tunet zijn chatmodel hard op juridische contracten: rechtenscores schieten omhoog, programmeren stort in. Een lagere learning rate, bijgemengde algemene data en LoRA-adapters behouden beide.",
    "nodes": {
      "base": {
        "label": "Chatmodel",
        "sub": "recht 55% · code 60%"
      },
      "legal": {
        "label": "Juridische data",
        "sub": "50.000 contracten"
      },
      "ft": {
        "label": "Fine-tune",
        "sub": "hoge LR · 3 epochs"
      },
      "out": {
        "label": "Juridisch model",
        "sub": "nog niet getraind"
      },
      "mix": {
        "label": "Algemene data",
        "sub": "20% van elke batch"
      },
      "lora": {
        "label": "LoRA-adapters",
        "sub": "klein, trainbaar"
      }
    },
    "edges": {
      "b-f": "gewichten",
      "l-f": "contracten",
      "m-f": "code, chat",
      "a-o": "erbij gezet"
    },
    "steps": [
      {
        "title": "Een advocatenkantoor wil een juridisch expert",
        "text": [
          "Het lab fine-tunet zijn chatmodel op 50.000 contracten voor een advocatenkantoor. Vóór training scoort het 55% op een juridische test en 60% op een codeertest (illustratieve scores).",
          "Dit is <b>domein-fine-tuning</b>: verder trainen op een smal type tekst."
        ],
        "metrics": [
          {
            "label": "Recht",
            "value": "55%"
          },
          {
            "label": "Code",
            "value": "60%"
          }
        ],
        "flows": [
          "7B gewichten",
          "contracten"
        ]
      },
      {
        "title": "Recht omhoog, code weg",
        "text": [
          "Hard getraind (hoge learning rate, 3 doorgangen over alleen juridische tekst) schiet de rechtenscore naar 80%. De codeerscore zakt naar 25%.",
          "Oude vaardigheden verliezen terwijl je een smalle nieuwe leert heet <b>catastrophic forgetting</b>."
        ],
        "subs": {
          "out": "recht 80% · code 25%"
        },
        "metrics": [
          {
            "label": "Recht",
            "value": "55% → 80%"
          },
          {
            "label": "Code",
            "value": "60% → 25%"
          }
        ],
        "flows": [
          "nieuwe gewichten"
        ]
      },
      {
        "title": "Elke vaardigheid zit in dezelfde gewichten",
        "text": [
          "Er bestaat geen apart \"codeerdeel\". Alle vaardigheden zijn verspreid over dezelfde 7 miljard <b>gedeelde gewichten</b>. Gradients uit contracten trekken ze alleen richting contracten, en niets trekt terug richting code."
        ],
        "flows": [
          "alleen recht",
          "code overschreven"
        ]
      },
      {
        "title": "Oplossing 1 en 2: zachtere stappen, gemengde data",
        "text": [
          "Train opnieuw met een 10× lagere learning rate en één doorgang, en vul 20% van elke batch met algemene data, inclusief code. Oude soorten data terugmengen heet <b>replay</b>.",
          "Nu haalt recht 77% en blijft code op 52%."
        ],
        "subs": {
          "ft": "lage LR · 1 epoch",
          "out": "recht 77% · code 52%"
        },
        "metrics": [
          {
            "label": "Recht",
            "value": "77%"
          },
          {
            "label": "Code",
            "value": "52%"
          }
        ],
        "flows": [
          "80% recht",
          "20% algemeen",
          "in balans"
        ]
      },
      {
        "title": "Oplossing 3: bevries de basis, train een adapter",
        "text": [
          "<b>LoRA</b> bevriest alle oorspronkelijke gewichten en traint twee dunne matrices naast elke grote. Bij rank 16 krijgt een 4.096 × 4.096-matrix (16,8 mln gewichten) er 2 × 4.096 × 16 = 131.072 bij: 0,8%.",
          "Code blijft op 59%; de FDE-cursus laat <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/lora-qlora-one-gpu\">LoRA op één GPU</a> zien."
        ],
        "takeaway": "Train zachtjes, meng algemene data bij, of train alleen een adapter: nieuwe vaardigheid, oude behouden.",
        "subs": {
          "base": "bevroren",
          "out": "recht 76% · code 59%"
        },
        "metrics": [
          {
            "label": "Trainbaar",
            "value": "0,8%"
          },
          {
            "label": "Recht",
            "value": "76%"
          },
          {
            "label": "Code",
            "value": "59%"
          }
        ],
        "flows": [
          "+0,8% gewichten"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Na fine-tuning van een supportbot op 20.000 van je tickets kan hij geen simpele SQL meer schrijven die hij eerder wel kon. Wat is er gebeurd?",
        "options": [
          "Hallucinatie",
          "Catastrophic forgetting",
          "Het contextvenster liep over",
          "De tokenization veranderde"
        ],
        "why": "Smalle training schoof gedeelde gewichten weg van vaardigheden die de tickets nooit aanspraken. Algemene data bijmengen of LoRA gebruiken voorkomt dat."
      },
      {
        "q": "Welke aanpak beschermt algemene vaardigheden het best terwijl je een juridisch specialisme toevoegt?",
        "options": [
          "De learning rate verhogen zodat training sneller klaar is",
          "Meer epochs trainen op de juridische data",
          "Een LoRA-adapter trainen en wat algemene data in elke batch bijmengen"
        ],
        "why": "LoRA laat de basisgewichten ongemoeid, en bijgemengde algemene data blijft het model terugtrekken richting zijn oude vaardigheden."
      }
    ]
  }
});
