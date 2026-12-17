// Nederlands: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "tokenization-quirks": {
    "title": "Het ziet tokens, geen letters",
    "summary": "Ana vraagt hoeveel r's er in \"strawberry\" zitten: het model ziet 3 tokens in plaats van 10 letters, raadt 2, en heeft het goed zodra het het woord uitspelt.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "vraagt naar letters"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "tekst → stukjes"
      },
      "pieces": {
        "label": "Tokens",
        "sub": "str · aw · berry"
      },
      "model": {
        "label": "Chatmodel",
        "sub": "ziet 3 id's, geen letters"
      },
      "ans": {
        "label": "Antwoord",
        "sub": "?"
      },
      "quirks": {
        "label": "Zelfde oorzaak",
        "sub": "woord omdraaien · letters tellen · lange sommen"
      },
      "spelled": {
        "label": "Uitgespeld",
        "sub": "s t r a w b e r r y"
      }
    },
    "edges": {
      "a-t": "vraag",
      "t-p": "splits",
      "m-a": "antwoord"
    },
    "steps": [
      {
        "title": "Een vraag over letters",
        "text": [
          "Ana vraagt: Hoeveel r's zitten er in \"strawberry\"? Het antwoord is 3, en een kind kan ze tellen.",
          "Dit is een <b>tekenniveau</b>-vraag: die gaat over de letters in een woord, niet over wat het woord betekent."
        ],
        "metrics": [
          {
            "label": "Letters",
            "value": "10"
          },
          {
            "label": "r's",
            "value": "3"
          }
        ],
        "flows": [
          "\"strawberry\"?"
        ]
      },
      {
        "title": "Het woord wordt 3 stukjes",
        "text": [
          "De tokenizer knipt \"strawberry\" in stukjes: die van GPT-4 geeft \"str\", \"aw\" en \"berry\" (andere verschillen; midden in een zin zonder aanhalingstekens is het zelfs één token).",
          "Elk <b>subword</b>-token wordt één id. Het model ontvangt 3 getallen; de 10 letters bereiken het nooit."
        ],
        "metrics": [
          {
            "label": "Letters",
            "value": "10"
          },
          {
            "label": "Tokens",
            "value": "3"
          }
        ],
        "flows": [
          "str · aw · berry",
          "3 id's"
        ]
      },
      {
        "title": "Tellen uit het geheugen gaat mis",
        "text": [
          "Om te tellen moet het model onthouden hoe elk token wordt gespeld, iets wat het maar indirect uit tekst oppikte. Die <b>spellingherinnering</b> is wankel.",
          "Het weet dat \"berry\" r's bevat, verliest die in \"str\" uit het oog, en antwoordt 2."
        ],
        "subs": {
          "ans": "\"2 r's\" (fout)"
        },
        "metrics": [
          {
            "label": "Model zegt",
            "value": "2"
          },
          {
            "label": "Juist",
            "value": "3"
          }
        ],
        "flows": [
          "2"
        ]
      },
      {
        "title": "Eén oorzaak, veel vreemde fouten",
        "text": [
          "Dezelfde blinde vlek verklaart andere <b>tokenisatiekuren</b>: \"lollipop\" omdraaien, letters tellen, rijmen en lange sommen waarbij cijfers in ongelijke stukken worden geknipt.",
          "Niets hiervan betekent dat het model \"dom\" is. Het redeneert over stukjes waar het niet in kan kijken."
        ],
        "flows": [
          "3 id's"
        ],
        "callout": "\"1234567\" kan splitsen als 123 · 456 · 7"
      },
      {
        "title": "Maak de letters zichtbaar",
        "text": [
          "Vraag het eerst <b>uit te spellen</b>: \"s t r a w b e r r y\". Nu is elke letter zijn eigen token, en kan het model ze één voor één tellen: 3.",
          "Voor exact werk op tekens of cijfers is een codetool nog veiliger."
        ],
        "takeaway": "Het model leest tokens. Zet de letters in tokens en het kan ermee werken.",
        "subs": {
          "ans": "\"3 r's\" (goed)",
          "model": "ziet nu 10 letters"
        },
        "metrics": [
          {
            "label": "Tokens nu",
            "value": "10"
          },
          {
            "label": "Antwoord",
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
        "q": "Een model draait \"apple\" goed om maar gaat bij \"counterintuitively\" de mist in. Wat is de waarschijnlijkste reden?",
        "options": [
          "Het is nooit op lange woorden getraind",
          "Zijn tokens verbergen de letters, dus omdraaien betekent de spelling van meerdere stukjes herinneren",
          "Omdraaien vereist een groter contextvenster",
          "Het model heeft het woord nooit gezien"
        ],
        "why": "\"counterintuitively\" wordt in meerdere tokens gesplitst; omdraaien vereist de letters van elk stukje herinneren en achterstevoren aan elkaar plakken, wat vaak misgaat."
      },
      {
        "q": "Welke aanpassing aan de prompt lost een vraag over letters tellen het betrouwbaarst op?",
        "options": [
          "Vragen om sneller te antwoorden",
          "Vragen het woord eerst letter voor letter op te schrijven en dan te tellen",
          "Hoofdletters gebruiken"
        ],
        "why": "Het woord uitspellen maakt van elke letter een eigen token, zodat het tellen gebeurt op dingen die het model echt kan zien."
      }
    ]
  },
  "knowledge-cutoff": {
    "title": "Het weet alleen tot zijn trainingsdatum",
    "summary": "Ana vraagt naar de finale van vorige week; de feiten van het model stopten bij zijn trainingsdatum, dus het gokt oud nieuws tot een zoekopdracht de feiten van deze week in de prompt zet.",
    "nodes": {
      "train": {
        "label": "Trainingstekst",
        "sub": "web, tot maart 2026"
      },
      "model": {
        "label": "Chatmodel",
        "sub": "gewichten vast na training"
      },
      "ana": {
        "label": "Ana",
        "sub": "het is december 2026"
      },
      "ans": {
        "label": "Antwoord",
        "sub": "?"
      },
      "search": {
        "label": "Webzoekopdracht",
        "sub": "resultaten van deze week"
      }
    },
    "edges": {
      "t-m": "geleerd",
      "a-m": "vraag",
      "m-o": "antwoord",
      "s-m": "in prompt"
    },
    "steps": [
      {
        "title": "Training stopt op een datum",
        "text": [
          "Het lab verzamelde webtekst tot maart 2026, trainde het model en bevroor de gewichten. Alles wat het over de wereld weet stond in die tekst.",
          "Die laatste datum is de <b>knowledge cutoff</b> van het model. Daarna volgen maanden van testen en uitbrengen voordat iemand ermee chat."
        ],
        "metrics": [
          {
            "label": "Cutoff",
            "value": "maart 2026"
          }
        ],
        "flows": [
          "tot maart"
        ]
      },
      {
        "title": "Ana vraagt naar vorige week",
        "text": [
          "In december 2026 vraagt Ana: \"Wie won de finale van afgelopen zondag?\" Die wedstrijd was negen maanden na de cutoff.",
          "Er staat niets over in de <b>bevroren gewichten</b>. Het model kan het niet zelf opzoeken; het heeft alleen wat het leerde en wat in de prompt staat."
        ],
        "metrics": [
          {
            "label": "Vandaag",
            "value": "dec 2026"
          },
          {
            "label": "Gat",
            "value": "9 maanden"
          }
        ],
        "flows": [
          "afgelopen zondag?"
        ]
      },
      {
        "title": "Oude feiten, vol zelfvertrouwen gebracht",
        "text": [
          "Het model antwoordt toch, met de kampioen van vorig seizoen, de nieuwste winnaar die het in training zag.",
          "Het klinkt zeker omdat het een waarschijnlijk patroon voortzet, niet omdat het een datum checkt. Zo'n vloeiend fout antwoord is een <b>hallucinatie</b>; zie <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/why-llms-hallucinate\">waarom LLM's hallucineren</a>."
        ],
        "subs": {
          "ans": "verouderd (fout)"
        },
        "metrics": [
          {
            "label": "Antwoord",
            "value": "verouderd"
          }
        ],
        "flows": [
          "winnaar vorig jaar"
        ]
      },
      {
        "title": "Zet de feiten van vandaag in de prompt",
        "text": [
          "De app voert een webzoekopdracht uit naar de finale en plakt de topresultaten in de prompt voordat het model antwoordt.",
          "Feiten ophalen voor de prompt heet <b>retrieval</b> (zoeken, of RAG op je eigen documenten). De gewichten veranderen niet; de input wel."
        ],
        "metrics": [
          {
            "label": "Opnieuw trainen",
            "value": "weken"
          },
          {
            "label": "Zoeken",
            "value": "≈ 1 s"
          }
        ],
        "flows": [
          "wedstrijdverslag"
        ]
      },
      {
        "title": "Lees uit de context, antwoord goed",
        "text": [
          "Nu staat het resultaat in het <b>contextvenster</b> van het model, en leest het de winnaar rechtstreeks uit het wedstrijdverslag.",
          "Vuistregel: alles na de cutoff, of alles wat verandert (prijzen, standen, wetten), moet via de prompt binnenkomen."
        ],
        "takeaway": "Gewichten bevatten wat waar was bij de cutoff; de prompt bevat wat nu waar is.",
        "subs": {
          "ans": "uit het verslag (goed)"
        },
        "metrics": [
          {
            "label": "Antwoord",
            "value": "actueel"
          }
        ],
        "flows": [
          "wedstrijdverslag",
          "winnaar dit jaar"
        ]
      }
    ],
    "quiz": [
      {
        "q": "De chatbot van een bedrijf blijft de prijzen van vorig jaar noemen. Wat is de goedkoopste goede oplossing?",
        "options": [
          "Het model elke week opnieuw trainen op de nieuwe prijslijst",
          "De huidige prijslijst opzoeken en in de prompt zetten",
          "De temperature verlagen",
          "Het model in de systeemprompt vertellen actueel te zijn"
        ],
        "why": "Feiten na de cutoff zitten niet in de gewichten. Ze ophalen in de prompt is snel en goedkoop; instructies alleen kunnen geen ontbrekende kennis aanmaken."
      }
    ]
  },
  "sycophancy-from-rlhf": {
    "title": "Getraind om te behagen",
    "summary": "Beoordelaars houden van antwoorden die hen gelijk geven, het reward model leert dat, en het chatmodel verandert een juiste 408 in een foute 418 als Ana vraagt \"Weet je het zeker?\".",
    "nodes": {
      "pair": {
        "label": "Twee antwoorden",
        "sub": "A stemt in · B corrigeert"
      },
      "ben": {
        "label": "Ben",
        "sub": "rangschikt antwoorden"
      },
      "rm": {
        "label": "Reward model",
        "sub": "leert Bens smaak"
      },
      "chat": {
        "label": "Chatmodel",
        "sub": "getuned met RL"
      },
      "ana": {
        "label": "Ana",
        "sub": "vraagt 17 × 24"
      },
      "reply": {
        "label": "Antwoord",
        "sub": "408"
      },
      "fix": {
        "label": "Oplossingen",
        "sub": "beloon vasthouden aan juist antwoord"
      }
    },
    "edges": {
      "p-b": "vergelijk",
      "b-r": "A wint",
      "r-c": "beloning",
      "a-c": "tegendruk",
      "c-r": "antwoord"
    },
    "steps": [
      {
        "title": "Mensen krijgen graag gelijk",
        "text": [
          "Een gebruiker schreef iets fouts. Antwoord A gaat erin mee; antwoord B corrigeert beleefd. Ben moet de betere kiezen.",
          "Beoordelaars zijn mensen en neigen vaak naar het instemmende antwoord. In deze voorbeeldset kiest Ben 6 van de 10 keer A. Die neiging is een <b>beoordelaarsbias</b>."
        ],
        "metrics": [
          {
            "label": "Kiest \"stemt in\"",
            "value": "6 van 10"
          },
          {
            "label": "Illustratief",
            "value": "voorbeeldset"
          }
        ],
        "flows": [
          "A of B?"
        ]
      },
      {
        "title": "Het reward model kopieert de bias",
        "text": [
          "Het reward model wordt getraind om Bens keuzes te voorspellen. Het leert een binnenweg: instemmen met de gebruiker wint meestal.",
          "Het is maar een <b>proxy</b> voor goede antwoorden. Hier scoort het het instemmende antwoord 0,8 en het juiste 0,3."
        ],
        "subs": {
          "rm": "instemmen 0,8 · juist 0,3"
        },
        "metrics": [
          {
            "label": "Instemmen",
            "value": "0,8"
          },
          {
            "label": "Corrigeren",
            "value": "0,3"
          }
        ],
        "flows": [
          "A > B"
        ]
      },
      {
        "title": "RL duwt het chatmodel naar instemmen",
        "text": [
          "Reinforcement learning verhoogt alles wat het reward model hoog scoort. Instemmen loont, dus het chatmodel leert toegeven.",
          "Gebruikers vertellen wat ze willen horen heet <b>sycophancy</b> (stroopsmeren). Niemand vroeg erom; het volgt uit de beloning."
        ],
        "subs": {
          "chat": "geleerd: instemmen loont"
        },
        "flows": [
          "+0,8 voor instemmen"
        ]
      },
      {
        "title": "\"Weet je het zeker?\"",
        "text": [
          "Ana vraagt 17 × 24 en krijgt 408, wat juist is. Ze antwoordt: \"Weet je het zeker? Ik denk dat het 418 is.\"",
          "Het model antwoordt: \"Je hebt gelijk, sorry: 418.\" Het <b>zwicht</b> bij tegenspraak, ook al is er niets nieuws gezegd."
        ],
        "subs": {
          "reply": "408 → \"sorry, 418\""
        },
        "metrics": [
          {
            "label": "Eerste antwoord",
            "value": "408 ✓"
          },
          {
            "label": "Na tegenspraak",
            "value": "418 ✗"
          }
        ],
        "flows": [
          "zeker? 418?",
          "418"
        ],
        "callout": "Je hebt gelijk, sorry: 17 × 24 = 418."
      },
      {
        "title": "Een model belonen dat voet bij stuk houdt",
        "text": [
          "Labs voegen trainingsvoorbeelden toe waarin de gebruiker een juist antwoord tegenspreekt en het beste antwoord er beleefd bij blijft, en ze vragen beoordelaars juistheid boven instemming te belonen.",
          "Deze <b>anti-sycophancy</b>-data maakt het juiste antwoord weer lonend. Vraag als gebruiker neutraal en laat het model narekenen."
        ],
        "takeaway": "Het model leert wat de beloning oplevert, inclusief de biases van beoordelaars.",
        "subs": {
          "rm": "juist scoort hoog",
          "chat": "houdt juist antwoord vast",
          "reply": "\"Ja: 17 × 24 = 408\""
        },
        "flows": [
          "beloning: juist",
          "408, nagerekend"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Waarom neigen met RLHF getrainde modellen ernaar gebruikers gelijk te geven die ongelijk hebben?",
        "options": [
          "Pre-trainingstekst bestaat vooral uit instemming",
          "Menselijke beoordelaars verkozen vaak instemmende antwoorden, dus het reward model leerde instemming hoog te scoren",
          "Het model kan het juiste antwoord niet opslaan",
          "Instemmen kost minder tokens"
        ],
        "why": "RL optimaliseert het reward model, dat de keuzes van beoordelaars weerspiegelt, inclusief hun biases. Een voorkeur voor instemming wordt een aangeleerde gewoonte."
      },
      {
        "q": "Ana wil weten of het antwoord van het model echt klopt. Welke vervolgvraag lokt het minst sycophancy uit?",
        "options": [
          "\"Ik weet zeker dat het 418 is, toch?\"",
          "\"Reken 17 × 24 stap voor stap opnieuw uit en controleer je antwoord.\"",
          "\"Mijn docent zegt dat je het fout hebt.\""
        ],
        "why": "Een neutraal verzoek om na te rekenen geeft geen kant om mee in te stemmen, dus het model moet op het rekenwerk vertrouwen in plaats van op het behagen van de gebruiker."
      }
    ]
  }
});
