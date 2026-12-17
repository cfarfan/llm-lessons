// Nederlands: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "chat-template-special-tokens": {
    "title": "Hoe een chat één tekst wordt",
    "summary": "Ana's chat wordt verpakt in speciale tokens die aangeven wie er spreekt; het model ziet één tokenreeks en leert stoppen bij het end-of-turn-token.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "stelt een vraag"
      },
      "app": {
        "label": "Chat-app",
        "sub": "een lijst berichten"
      },
      "tmpl": {
        "label": "Chat template",
        "sub": "voegt speciale tokens toe"
      },
      "seq": {
        "label": "Eén reeks",
        "sub": "alle beurten op een rij"
      },
      "model": {
        "label": "Chatmodel",
        "sub": "vult de tekst aan"
      }
    },
    "edges": {
      "a-p": "typt",
      "p-t": "berichten",
      "t-s": "tokens",
      "s-m": "leest",
      "m-p": "antwoord"
    },
    "steps": [
      {
        "title": "Een chat is een lijst berichten",
        "text": [
          "Ana typt \"What is the capital of France?\". De app slaat het op als een bericht met een <b>rol</b>: system (opzet), user (Ana) of assistant (het model).",
          "Maar een model heeft geen idee wat een \"bericht\" is. Het leest alleen tokens."
        ],
        "metrics": [
          {
            "label": "Rollen",
            "value": "3"
          },
          {
            "label": "Berichten",
            "value": "1"
          }
        ],
        "flows": [
          "vraag"
        ],
        "callout": "{ role: \"user\", content: \"What is the capital of France?\" }"
      },
      {
        "title": "De template maakt er één tekst van",
        "text": [
          "Een <b>chat template</b> zet de lijst om in één tekst. Elk bericht wordt verpakt in markeringen die aangeven wie er spreekt en waar de beurt eindigt.",
          "Dit formaat (ChatML) verpakt elke beurt in &lt;|im_start|&gt; … &lt;|im_end|&gt;."
        ],
        "flows": [
          "berichten",
          "één tekst"
        ],
        "callout": "<|im_start|>user What is the capital of France?<|im_end|>"
      },
      {
        "title": "Markeringen zijn speciale tokens",
        "text": [
          "Elke markering is één <b>speciaal token</b>: een gereserveerd id in het vocabulaire dat nooit in webtekst voorkomt, zodat het niet met gewone woorden verward kan worden.",
          "Twee per beurt: één om te openen, één om te sluiten."
        ],
        "metrics": [
          {
            "label": "Speciale tokens / beurt",
            "value": "2"
          }
        ],
        "flows": [
          "<|im_start|>",
          "<|im_end|>"
        ]
      },
      {
        "title": "Open de beurt van de assistent en laat hem verder gaan",
        "text": [
          "De app eindigt de tekst met een geopende assistentbeurt: &lt;|im_start|&gt;assistant. Dit is de <b>generation prompt</b>.",
          "Het model doet wat het altijd doet: het volgende token voorspellen. Hier is een antwoord het waarschijnlijkste vervolg."
        ],
        "subs": {
          "seq": "eindigt: …assistant"
        },
        "metrics": [
          {
            "label": "Reeksen die het model ziet",
            "value": "1"
          }
        ],
        "flows": [
          "… assistant"
        ]
      },
      {
        "title": "Het stopt bij het end-of-turn-token",
        "text": [
          "Het model schrijft \"The capital of France is Paris.\" en produceert daarna &lt;|im_end|&gt;. De app let op dit <b>end-of-turn-token</b>, stopt met genereren en toont het antwoord.",
          "Daar stoppen is geleerd uit duizenden voorbeeldchats die op dezelfde manier eindigen."
        ],
        "flows": [
          "… Paris.",
          "<|im_end|>"
        ],
        "callout": "The capital of France is Paris.<|im_end|>"
      },
      {
        "title": "Verkeerde template, vreemd gedrag",
        "text": [
          "Geef je het model een ander formaat dan waarop het is getraind, dan geeft het misschien nooit zijn eindtoken, schrijft het door en verzint het zelfs Ana's volgende vraag. Dat is een <b>template mismatch</b>.",
          "Libraries lezen de juiste template uit de bestanden van het model, dus gebruik die."
        ],
        "takeaway": "Rollen worden speciale tokens; het model ziet één tekst en stopt bij zijn end-of-turn-token.",
        "subs": {
          "tmpl": "verkeerd formaat"
        },
        "flows": [
          "User: and Spain?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Na een fine-tune geeft je model een antwoord en gaat dan door: \"User: thanks! Assistant: you're welcome…\". Wat is de waarschijnlijkste oorzaak?",
        "options": [
          "Het model is te klein",
          "Inference gebruikt een andere chat template, waardoor het end-of-turn-token nooit wordt geproduceerd of niet wordt herkend",
          "De temperature is te laag"
        ],
        "why": "Het model leerde zijn beurt af te sluiten met één specifiek token in één formaat. Een ander formaat, of een stopregel op het verkeerde token, laat het doorlopen."
      },
      {
        "q": "Waarom heeft een chatmodel überhaupt speciale tokens nodig?",
        "options": [
          "Omdat het model maar één tokenreeks leest, dus rollen en beurtwisselingen moeten daarin staan",
          "Om de tekst korter te maken",
          "Omdat webtekst geen leestekens heeft"
        ],
        "why": "Er is geen aparte \"bericht\"-input. Wie er spreekt en waar een beurt eindigt moet in de reeks worden gemarkeerd, met id's die gewone tekst nooit gebruikt."
      }
    ]
  },
  "instruction-and-synthetic-data": {
    "title": "Waar gesprekken vandaan komen",
    "summary": "Ben schrijft 1.000 voorbeeldchats met de hand; een generatormodel maakt er 100.000 bij, en filters gooien de helft weg voordat er iets voor training wordt gebruikt.",
    "nodes": {
      "ben": {
        "label": "Ben",
        "sub": "schrijft met de hand"
      },
      "seed": {
        "label": "Seed-set",
        "sub": "1.000 menselijke chats"
      },
      "gen": {
        "label": "Generatormodel",
        "sub": "schrijft nieuwe chats"
      },
      "raw": {
        "label": "Synthetische chats",
        "sub": "100.000 ruw"
      },
      "filt": {
        "label": "Filters",
        "sub": "ontdubbel · judge · check"
      },
      "final": {
        "label": "Trainingsset",
        "sub": "51.000 chats"
      }
    },
    "edges": {
      "b-s": "schrijft",
      "s-g": "voorbeelden",
      "r-f": "100.000",
      "f-t": "50.000 bewaard",
      "s-t": "1.000"
    },
    "steps": [
      {
        "title": "Mensen schrijven de eerste voorbeelden",
        "text": [
          "Om een model te leren antwoorden heeft het lab <b>instructiedata</b> nodig: prompts gekoppeld aan ideale antwoorden. Ben, een labeler, schrijft ze met de hand.",
          "Illustratieve getallen: bij ongeveer 20 minuten per stuk kosten 1.000 goede voorbeelden Ben zo'n 333 uur."
        ],
        "metrics": [
          {
            "label": "Per voorbeeld",
            "value": "~20 min"
          },
          {
            "label": "1.000 voorbeelden",
            "value": "≈ 333 u"
          }
        ],
        "flows": [
          "prompt + antwoord"
        ]
      },
      {
        "title": "Een model leert het patroon van de seed",
        "text": [
          "Die 1.000 chats worden een seed. Een sterk generatormodel krijgt er een paar te zien en wordt gevraagd nieuwe te schrijven over andere onderwerpen, in dezelfde stijl.",
          "Tekst geschreven door een model om een ander model te trainen heet <b>synthetische data</b>."
        ],
        "flows": [
          "5 voorbeelden"
        ]
      },
      {
        "title": "100.000 chats in uren",
        "text": [
          "De generator schrijft 100.000 chats, 100× de seed, in uren in plaats van maanden. Hij kan prompts ook bewust moeilijker maken door stappen en beperkingen toe te voegen: <b>instruction evolution</b> (Auto-Evol doet dit automatisch)."
        ],
        "metrics": [
          {
            "label": "Ruwe chats",
            "value": "100.000"
          },
          {
            "label": "t.o.v. seed",
            "value": "100×"
          }
        ],
        "flows": [
          "nieuwe chats"
        ]
      },
      {
        "title": "Filter streng: de helft gaat weg",
        "text": [
          "Ruwe output herhaalt zichzelf en bevat fouten. Bijna-duplicaten worden verwijderd (Semhash), controleerbare antwoorden worden gecheckt (draai de code, controleer het rekenwerk) en een judge-model scoort de rest: <b>LLM-as-a-judge</b>.",
          "Hier worden 50.000 van de 100.000 weggegooid."
        ],
        "subs": {
          "filt": "50.000 verwijderd"
        },
        "metrics": [
          {
            "label": "Verwijderd",
            "value": "50.000"
          },
          {
            "label": "Bewaard",
            "value": "50.000"
          }
        ],
        "flows": [
          "100.000"
        ]
      },
      {
        "title": "De uiteindelijke mix",
        "text": [
          "De trainingsset bestaat uit de 1.000 menselijke chats plus 50.000 gefilterde synthetische: 51.000. Bens voorbeelden zetten nog steeds de norm en dienen voor steekproeven op de rest.",
          "Een model kopieert de fouten van zijn generator, dus <b>kwaliteit wint van kwantiteit</b>."
        ],
        "takeaway": "Mensen leggen de basis, modellen vermenigvuldigen, filters bepalen wat goed genoeg is om van te leren.",
        "metrics": [
          {
            "label": "Menselijk",
            "value": "1.000"
          },
          {
            "label": "Synthetisch",
            "value": "50.000"
          },
          {
            "label": "Totaal",
            "value": "51.000"
          }
        ],
        "flows": [
          "50.000",
          "1.000"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Je generator schreef 40.000 wiskundige verhaalsommen met antwoorden, en zit er ongeveer 10% van de tijd naast. Welk filter helpt het meest?",
        "options": [
          "Bijna-dubbele opgaven verwijderen",
          "Elk antwoord narekenen met een rekenmachine of solver en de afwijkende weggooien",
          "Alles bewaren: meer data helpt altijd"
        ],
        "why": "Als een antwoord mechanisch te controleren is, controleer het dan. Ontdubbelen vangt geen foute antwoorden af, en trainen op 4.000 fouten leert fouten aan."
      },
      {
        "q": "Als een model 100.000 chats in uren kan schrijven, waarom betaalt het lab nog mensen zoals Ben?",
        "options": [
          "Modellen kunnen niet in chatformaat schrijven",
          "Menselijke voorbeelden zetten de stijl en de kwaliteitslat en vangen blinde vlekken van de generator op",
          "Wetten verplichten dat trainingsdata door mensen geschreven is"
        ],
        "why": "Synthetische data erft de fouten en gewoonten van de generator. Door mensen geschreven en gecontroleerde voorbeelden verankeren hoe een goed antwoord eruitziet."
      }
    ]
  }
});
