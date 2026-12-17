// Nederlands: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "thinking-tokens-as-scratchpad": {
    "title": "Denktokens zijn werkgeheugen",
    "summary": "Ana vraagt naar 17 × 24: in één keer eruit geflapt gaat het model de mist in, stap voor stap uitgeschreven komt het uit op 408.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "stelt een som"
      },
      "model": {
        "label": "Chatmodel",
        "sub": "32 lagen per token"
      },
      "direct": {
        "label": "Direct antwoord",
        "sub": "geen stappen opgeschreven"
      },
      "pad": {
        "label": "Kladblaadje",
        "sub": "17 × 20 = 340"
      },
      "final": {
        "label": "Eindantwoord",
        "sub": "340 + 68 = 408"
      }
    },
    "edges": {
      "a-m": "17 × 24?",
      "m-d": "flap uit",
      "m-p": "schrijf",
      "p-m": "lees terug",
      "m-f": "antwoord"
    },
    "steps": [
      {
        "title": "Evenveel werk voor elk token",
        "text": [
          "Ana vraagt het chatmodel: \"Wat is 17 × 24?\" Het model maakt één token per keer.",
          "Elk token krijgt precies één <b>forward pass</b>: dezelfde 32 lagen, dezelfde hoeveelheid rekenwerk, of het token nu \"de\" is of het lastige deel van een som."
        ],
        "metrics": [
          {
            "label": "Lagen per token",
            "value": "32"
          },
          {
            "label": "Vraag",
            "value": "17 × 24"
          }
        ],
        "flows": [
          "17 × 24?"
        ]
      },
      {
        "title": "Het antwoord eruit flappen gaat mis",
        "text": [
          "Als het direct moet antwoorden, moet het model de hele vermenigvuldiging doen binnen de doorgangen voor de eerste één of twee tokens van het antwoord.",
          "Dat <b>vaste budget</b> is hier niet genoeg: het schrijft 418, wat logisch klinkt maar fout is."
        ],
        "subs": {
          "direct": "418 (fout)"
        },
        "metrics": [
          {
            "label": "Antwoord",
            "value": "418"
          },
          {
            "label": "Juist",
            "value": "408"
          }
        ],
        "flows": [
          "418"
        ]
      },
      {
        "title": "Schrijf in plaats daarvan de stappen op",
        "text": [
          "Nu schrijft het model eerst zijn tussenstappen: \"17 × 20 = 340\". Deze uitgeschreven redenering is een <b>chain of thought</b>.",
          "Elke stap is klein genoeg om in een paar doorgangen goed te doen, en elk geschreven token koopt nog één forward pass."
        ],
        "metrics": [
          {
            "label": "Stap 1",
            "value": "340"
          }
        ],
        "flows": [
          "17 × 20 = 340"
        ]
      },
      {
        "title": "Geschreven tokens worden teruggelezen",
        "text": [
          "Elk nieuw token let op alle eerdere tokens, dus \"340\" blijft beschikbaar terwijl het model \"17 × 4 = 68\" uitrekent.",
          "De tekst die het schreef werkt als <b>werkgeheugen</b>: tussenresultaten blijven op papier staan in plaats van in één doorgang gepropt te worden."
        ],
        "takeaway": "Wat het model opschrijft, kan het bij het volgende token weer teruglezen.",
        "subs": {
          "pad": "340 en 68"
        },
        "metrics": [
          {
            "label": "Stap 1",
            "value": "340"
          },
          {
            "label": "Stap 2",
            "value": "68"
          }
        ],
        "flows": [
          "340",
          "17 × 4 = 68"
        ]
      },
      {
        "title": "Meer tokens, meer rekenwerk, juiste antwoord",
        "text": [
          "De twee bewaarde resultaten optellen, 340 + 68, geeft 408. Goed.",
          "Deze extra <b>denktokens</b> kosten tijd, maar laten het model meer rekenkracht besteden aan een moeilijke vraag en zijn tussenresultaten bewaren."
        ],
        "takeaway": "Denktokens ruilen tijd in voor rekenkracht en geheugen.",
        "metrics": [
          {
            "label": "Direct",
            "value": "418 ✗"
          },
          {
            "label": "Uitgeschreven",
            "value": "408 ✓"
          }
        ],
        "flows": [
          "340 + 68",
          "408"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een model beantwoordt \"Wat is 38 × 46?\" fout als het alleen het getal mag geven, en goed als het zijn uitwerking mag tonen. Waarom?",
        "options": [
          "Uitwerking tonen maakt de forward pass van elk token groter",
          "Elke uitgeschreven stap voegt forward passes toe en houdt tussenresultaten in de tekst die het terugleest",
          "Uitwerking tonen schakelt een ingebouwde rekenmachine in",
          "Het antwoord met alleen het getal gebruikt een kleiner model"
        ],
        "why": "De rekenkracht per token ligt vast. Meer tokens betekent meer doorgangen, en de uitgeschreven stappen blijven in de context als werkgeheugen."
      }
    ]
  },
  "test-time-compute": {
    "title": "Meer besteden tijdens het antwoorden",
    "summary": "Hetzelfde model krijgt meer denktokens of meer pogingen: een moeilijke opgave klimt van 20% naar 78% goed, een makkelijke blijft waar die was, en de rekening groeit.",
    "nodes": {
      "easy": {
        "label": "Makkelijke vraag",
        "sub": "hoofdstad Frankrijk?",
        "tag": "Ana vraagt"
      },
      "hard": {
        "label": "Moeilijke vraag",
        "sub": "olympiademeetkunde",
        "tag": "Ana vraagt"
      },
      "model": {
        "label": "Zelfde model",
        "sub": "denkt 0 tokens"
      },
      "vote": {
        "label": "Meerderheidsstem",
        "sub": "meest gekozen antwoord"
      },
      "eacc": {
        "label": "Makkelijk: goed",
        "sub": "95% van de tijd"
      },
      "hacc": {
        "label": "Moeilijk: goed",
        "sub": "20% van de tijd"
      },
      "rule": {
        "label": "Besteed waar het loont",
        "sub": "makkelijk: direct · moeilijk: denk"
      }
    },
    "edges": {
      "m-e": "antwoord",
      "m-h": "antwoord"
    },
    "steps": [
      {
        "title": "Twee vragen, niet nadenken",
        "text": [
          "Ana stelt één model twee vragen en laat het direct antwoorden. Op de makkelijke heeft het 95% van de tijd gelijk; op een moeilijke meetkundeopgave 20%.",
          "Hoeveel tokens het eerst mag nadenken is zijn <b>denkbudget</b>. Hier is dat nul. (Alle curvegetallen in deze les zijn illustratief.)"
        ],
        "metrics": [
          {
            "label": "Denktokens",
            "value": "0"
          },
          {
            "label": "Moeilijk goed",
            "value": "20%"
          }
        ],
        "flows": [
          "makkelijk",
          "moeilijk",
          "Parijs",
          "gok"
        ]
      },
      {
        "title": "Denk eerst 1.000 tokens na",
        "text": [
          "Nu mag elk antwoord volgen op 1.000 denktokens. De moeilijke vraag springt naar 45%; de makkelijke beweegt nauwelijks, van 95% naar 96%.",
          "Rekenkracht besteed tijdens het antwoorden, niet tijdens training, heet <b>test-time compute</b>."
        ],
        "subs": {
          "model": "denkt 1.000 tokens",
          "eacc": "96% van de tijd",
          "hacc": "45% van de tijd"
        },
        "metrics": [
          {
            "label": "Denktokens",
            "value": "1.000"
          },
          {
            "label": "Moeilijk goed",
            "value": "45%"
          },
          {
            "label": "Wachttijd",
            "value": "≈ 4 s"
          }
        ],
        "flows": [
          "moeilijk",
          "1.000 tokens"
        ]
      },
      {
        "title": "Tien keer meer, kleinere winst",
        "text": [
          "Bij 10.000 tokens haalt de moeilijke vraag 70%. Tien keer zoveel tokens kochten 25 procentpunt extra, waar de eerste 1.000 ook 25 procentpunt opleverden.",
          "Die afvlakkende curve zijn <b>afnemende meeropbrengsten</b>. Bij hooguit 240 tokens/s wacht Ana nu minstens 42 seconden."
        ],
        "subs": {
          "model": "denkt 10.000 tokens",
          "hacc": "70% van de tijd"
        },
        "metrics": [
          {
            "label": "Denktokens",
            "value": "10.000"
          },
          {
            "label": "Moeilijk goed",
            "value": "70%"
          },
          {
            "label": "Wachttijd",
            "value": "≈ 42 s"
          }
        ],
        "flows": [
          "moeilijk",
          "10.000 tokens"
        ]
      },
      {
        "title": "Of vraag 8 keer en stem",
        "text": [
          "Een andere manier om te besteden: sample 8 antwoorden en kies het vaakst voorkomende. Foute antwoorden waaieren uit; juiste antwoorden zijn het vaak eens.",
          "Deze <b>meerderheidsstemming</b> tilt de moeilijke vraag naar 78%, met 8 samples van elk 10.000 tokens: 8 keer zoveel tokens."
        ],
        "subs": {
          "hacc": "78% van de tijd"
        },
        "metrics": [
          {
            "label": "Samples",
            "value": "8"
          },
          {
            "label": "Moeilijk goed",
            "value": "78%"
          },
          {
            "label": "Tokens",
            "value": "8 ×"
          }
        ],
        "flows": [
          "8 antwoorden",
          "5 van 8 eens"
        ]
      },
      {
        "title": "Besteed het waar het loont",
        "text": [
          "10.000 tokens nadenken over de hoofdstad van Frankrijk geeft nog steeds 96%, tegen veel hogere kosten.",
          "Redeneermodellen gebruiken daarom een <b>adaptief budget</b>: makkelijke vragen direct beantwoorden en alleen bij moeilijke lang nadenken. Bij veel API's kun je de inspanning instellen."
        ],
        "takeaway": "Meer nadenken helpt bij moeilijke problemen, kost tijd en geld, en doet niets voor makkelijke.",
        "subs": {
          "model": "budget per vraag",
          "eacc": "95%, niet nadenken"
        },
        "metrics": [
          {
            "label": "Makkelijk, 0 tokens",
            "value": "95%"
          },
          {
            "label": "Makkelijk, 10.000",
            "value": "96%"
          }
        ],
        "flows": [
          "makkelijk",
          "Parijs, direct"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een supportbot beantwoordt \"Wat zijn jullie openingstijden?\" met de redeneerinspanning op maximaal. Wat verandert er?",
        "options": [
          "Antwoorden worden veel nauwkeuriger",
          "Weinig winst in nauwkeurigheid, maar tragere en duurdere antwoorden",
          "Het model onthoudt de tijden beter voor de volgende keer",
          "Niets: denktokens zijn gratis"
        ],
        "why": "Test-time compute loont bij moeilijke problemen. Een makkelijke opzoekvraag is toch al goed, dus extra nadenken voegt alleen latency en tokenkosten toe."
      },
      {
        "q": "Waarom verslaat het kiezen van het vaakst voorkomende antwoord uit 8 samples één enkele sample bij een moeilijke wiskundeopgave?",
        "options": [
          "De 8 samples worden gemiddeld tot één beter getal",
          "Foute antwoorden verschillen meestal van elkaar, terwijl juiste antwoorden vaak overeenkomen",
          "8 keer samplen traint het model opnieuw"
        ],
        "why": "Fouten verspreiden zich over veel verschillende foute antwoorden; juiste redeneerpaden komen uit op hetzelfde resultaat, zodat de stemming dat bevoordeelt."
      }
    ]
  }
});
