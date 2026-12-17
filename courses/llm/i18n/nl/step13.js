// Nederlands: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "interpretability-features": {
    "title": "Ideeën vinden in het model",
    "summary": "Een sparse autoencoder splitst de 4.096 getallen van één laag in leesbare features; één licht op voor de Golden Gate Bridge, en die opschroeven laat het model bijna nergens anders over praten.",
    "nodes": {
      "text": {
        "label": "Inputtekst",
        "sub": "\"mist rolde over de brug\""
      },
      "act": {
        "label": "Laagactivatie",
        "sub": "4.096 getallen per token"
      },
      "sae": {
        "label": "Sparse autoencoder",
        "sub": "65.536 mogelijke features"
      },
      "feat": {
        "label": "Golden Gate-feature",
        "sub": "vuurt op de brug"
      },
      "out": {
        "label": "Antwoord",
        "sub": "…"
      }
    },
    "edges": {
      "t-a": "laag 16",
      "a-s": "splits",
      "s-f": "één feature",
      "f-a": "zet hoger",
      "a-o": "volgende tokens"
    },
    "steps": [
      {
        "title": "De getallen zijn een wirwar",
        "text": [
          "Binnenin het 7B-model, op zeg laag 16, is elk token een vector van 4.096 getallen. We zouden willen aflezen wat het model \"denkt\".",
          "Maar losse getallen horen niet bij losse ideeën: elk getal reageert op veel ongerelateerde dingen. Onderzoekers noemen dat <b>polysemantisch</b>."
        ],
        "metrics": [
          {
            "label": "Getallen",
            "value": "4.096"
          },
          {
            "label": "Ideeën per getal",
            "value": "veel"
          }
        ],
        "flows": [
          "bridge"
        ]
      },
      {
        "title": "Splits de vector in features",
        "text": [
          "Een <b>sparse autoencoder</b> is een klein extra netwerk dat getraind wordt om elke vector te herschrijven als een som van enkele richtingen uit een groot woordenboek, hier 65.536 (illustratief; het grootste van Anthropic had 34 miljoen), en hem weer op te bouwen.",
          "\"Sparse\" betekent dat maar een handvol, hier ongeveer 50 (in het echt een paar honderd), voor één token actief is."
        ],
        "metrics": [
          {
            "label": "Woordenboek",
            "value": "65.536"
          },
          {
            "label": "Actief per token",
            "value": "≈ 50"
          }
        ],
        "flows": [
          "4.096 getallen"
        ]
      },
      {
        "title": "Eén feature, één idee",
        "text": [
          "Veel ingangen blijken één ding te betekenen. In Anthropics studie uit 2024 naar Claude 3 Sonnet vuurde één <b>feature</b> op de Golden Gate Bridge: zijn naam, beschrijvingen ervan, \"de rode brug in San Francisco\".",
          "Bij \"The capital of France is\" blijft hij op 0 (illustratieve getallen)."
        ],
        "takeaway": "Features veranderen 4.096 verwarde getallen in ideeën die je kunt benoemen.",
        "subs": {
          "feat": "brugtekst: 0,9 · Paris: 0"
        },
        "metrics": [
          {
            "label": "Brugtekst",
            "value": "0,9"
          },
          {
            "label": "Andere tekst",
            "value": "0"
          }
        ],
        "flows": [
          "0,9"
        ]
      },
      {
        "title": "Zet hem hoger en het model verandert",
        "text": [
          "Voeg nu de richting van die feature terug toe aan de activatie, vastgezet op 10× zijn hoogste normale waarde, bij elk token. Dit heet <b>steering</b>.",
          "Op de vraag \"Wat is je fysieke vorm?\" antwoordde het gestuurde model dat het de Golden Gate Bridge was."
        ],
        "subs": {
          "text": "\"Wat is je fysieke vorm?\"",
          "out": "\"Ik ben de Golden Gate Bridge…\""
        },
        "metrics": [
          {
            "label": "Feature-sterkte",
            "value": "× 10"
          }
        ],
        "flows": [
          "vraag",
          "× 10",
          "brugpraat"
        ]
      },
      {
        "title": "Waarom naar binnen kijken",
        "text": [
          "Features lezen laat zien welke ideeën actief zijn, bijvoorbeeld ideeën rond misleiding of onveilige code, en steering test of ze het gedrag veroorzaken.",
          "Dit vakgebied heet <b>interpretability</b>. Het is jong: de woordenboeken van vandaag verklaren nog maar een deel van wat een model doet."
        ],
        "takeaway": "Features laten ons ideeën in het model lezen en testen door ze hoger of lager te zetten.",
        "metrics": [
          {
            "label": "Lezen",
            "value": "welke ideeën"
          },
          {
            "label": "Sturen",
            "value": "test oorzaak"
          }
        ],
        "flows": [
          "lees",
          "benoem"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Waarom gebruiken onderzoekers een sparse autoencoder in plaats van de 4.096 getallen rechtstreeks af te lezen?",
        "options": [
          "De getallen zijn versleuteld",
          "Elk getal mengt veel ideeën; de autoencoder vindt richtingen die elk bij één idee passen",
          "Het laat het model sneller draaien",
          "Het maakt training overbodig"
        ],
        "why": "Losse neuronen zijn polysemantisch. De vector herschrijven als een paar woordenboek-features levert eenheden op die elk voor één herkenbaar begrip vuren."
      },
      {
        "q": "Een team vindt een \"Franse taal\"-feature en zet die hoger. Wat verwachten ze?",
        "options": [
          "Niets: features beschrijven alleen, ze veranderen geen gedrag",
          "Het model neigt ernaar Frans te schrijven of over Frankrijk te praten",
          "Het model vergeet permanent Engels"
        ],
        "why": "De richting van een feature toevoegen aan de activaties duwt het model richting dat idee zolang steering aan staat; de gewichten zelf blijven onveranderd."
      }
    ]
  },
  "images-as-patches": {
    "title": "Afbeeldingen worden ook tokens",
    "summary": "Ana stuurt een foto van 224 × 224: die wordt 196 patchtokens die dezelfde transformer naast haar vraag leest.",
    "nodes": {
      "photo": {
        "label": "Ana's foto",
        "sub": "224 × 224 pixels",
        "tag": "beeld"
      },
      "q": {
        "label": "Vraag",
        "sub": "\"Welke stad is dit?\"",
        "tag": "tekst"
      },
      "patches": {
        "label": "Patches",
        "sub": "14 × 14 = 196"
      },
      "enc": {
        "label": "Vision encoder",
        "sub": "een ViT, vaak CLIP"
      },
      "proj": {
        "label": "Projector",
        "sub": "→ 4.096 getallen elk"
      },
      "llm": {
        "label": "7B-model",
        "sub": "dezelfde transformer"
      },
      "ans": {
        "label": "Antwoord",
        "sub": "\" Paris\""
      }
    },
    "edges": {
      "p-pa": "knip 16 × 16",
      "pa-e": "196 patches",
      "q-l": "teksttokens"
    },
    "steps": [
      {
        "title": "Een foto en een vraag",
        "text": [
          "Ana stuurt een foto van een hoge ijzeren toren en vraagt: \"Welke stad is dit?\" Het 7B-model leest alleen tokenvectoren van 4.096 getallen.",
          "Een model dat naast tekst ook beelden (of audio) aanneemt is <b>multimodaal</b>. De truc is om het beeld op tokens te laten lijken."
        ],
        "metrics": [
          {
            "label": "Afbeelding",
            "value": "224 × 224 px"
          },
          {
            "label": "Model leest",
            "value": "alleen tokens"
          }
        ],
        "flows": [
          "Welke stad…"
        ]
      },
      {
        "title": "Knip de afbeelding in vierkantjes",
        "text": [
          "Snijd de foto in vierkantjes van 16 × 16 pixels. 224 ÷ 16 = 14, dus je krijgt een raster van 14 × 14: 196 vierkantjes.",
          "Elk vierkantje is een <b>patch</b>: 16 × 16 pixels × 3 kleuren = 768 getallen. Patches spelen de rol die woorden in tekst spelen."
        ],
        "metrics": [
          {
            "label": "Raster",
            "value": "14 × 14"
          },
          {
            "label": "Patches",
            "value": "196"
          },
          {
            "label": "Getallen elk",
            "value": "768"
          }
        ],
        "flows": [
          "196 patches"
        ]
      },
      {
        "title": "Maak van elke patch een vector",
        "text": [
          "Een <b>vision encoder</b>, een transformer voor beelden (ViT), leest alle 196 patches en geeft elke patch een vector die iets weet over zijn buren.",
          "Die is vaak getraind met CLIP, door miljoenen beelden te koppelen aan hun bijschriften, zodat zijn vectoren al betekenis dragen zoals \"ijzeren toren\"."
        ],
        "subs": {
          "patches": "196 patchvectoren"
        },
        "flows": [
          "196 × 768"
        ]
      },
      {
        "title": "Geef ze de grootte van woordvectoren",
        "text": [
          "Een kleine <b>projector</b> zet elke patchvector om naar 4.096 getallen, precies de grootte van de woord-embeddings van het 7B-model.",
          "Voor het taalmodel zien deze 196 vectoren er nu uit als 196 extra tokens."
        ],
        "metrics": [
          {
            "label": "Beeldtokens",
            "value": "196"
          },
          {
            "label": "Grootte elk",
            "value": "4.096"
          }
        ],
        "flows": [
          "196 vectoren",
          "196 × 4.096"
        ]
      },
      {
        "title": "Eén reeks, één transformer",
        "text": [
          "De 196 beeldtokens en de teksttokens van de vraag vormen <b>één reeks</b>. Attention laat \"stad\" kijken naar de patches van de toren, en het model schrijft \" Paris\".",
          "Meer over vision-language-modellen: <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/multimodal-vlm\">multimodale modellen in de FDE-cursus</a>."
        ],
        "takeaway": "Knip, codeer, projecteer: een afbeelding wordt tokens die dezelfde transformer kan lezen.",
        "metrics": [
          {
            "label": "Reeks",
            "value": "196 beeld + tekst"
          },
          {
            "label": "Antwoord",
            "value": "\" Paris\""
          }
        ],
        "flows": [
          "beeld",
          "tekst",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een model knipt afbeeldingen in patches van 16 × 16. Hoeveel beeldtokens wordt een afbeelding van 336 × 336?",
        "options": [
          "196",
          "441",
          "576",
          "21"
        ],
        "why": "336 ÷ 16 = 21 patches per zijde, en 21 × 21 = 441 beeldtokens."
      },
      {
        "q": "Waarom is de projector nodig tussen de vision encoder en het taalmodel?",
        "options": [
          "Om de afbeelding te comprimeren tot één token",
          "Om elke patchvector om te zetten naar de grootte en ruimte die de tokenvectoren van het taalmodel gebruiken",
          "Om de afbeelding te vertalen naar Engelse woorden"
        ],
        "why": "Het taalmodel accepteert alleen vectoren met de vorm van zijn eigen embeddings (hier 4.096 getallen); de projector leert die omzetting."
      }
    ]
  }
});
