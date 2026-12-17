// Nederlands: lessons for roadmap step 14. Translated from lessons/step14.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "explain-chatgpt-end-to-end": {
    "title": "Sollicitatie: \"Hoe is ChatGPT gebouwd?\"",
    "summary": "Een interviewer vraagt hoe een chatmodel wordt gemaakt; je antwoordt in zeven fasen, van webtekst tot geserveerde tokens, met bij elke fase één veelvoorkomende valkuil.",
    "nodes": {
      "int": {
        "label": "Interviewer",
        "sub": "stelt de vraag"
      },
      "data": {
        "label": "Webdata",
        "sub": "crawl en schoonmaak"
      },
      "pre": {
        "label": "Pre-training",
        "sub": "next-token-loss"
      },
      "sft": {
        "label": "Chat-SFT",
        "sub": "chat template"
      },
      "pref": {
        "label": "Voorkeuren",
        "sub": "RLHF of DPO"
      },
      "rl": {
        "label": "Redeneer-RL",
        "sub": "check antwoorden"
      },
      "eval": {
        "label": "Evaluatie",
        "sub": "tests en stemmen"
      },
      "serve": {
        "label": "Serveren",
        "sub": "token voor token"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Antwoord in fasen",
        "text": [
          "De interviewer wil het hele verhaal, van ruwe tekst tot het antwoord op het scherm. Begin niet met attention-wiskunde.",
          "Geef een <b>gefaseerd antwoord</b>: noem eerst de zeven fasen en loop ze dan stuk voor stuk langs met één getal en één valkuil. Dat laat zien dat je het hele systeem overziet."
        ],
        "metrics": [
          {
            "label": "Fasen",
            "value": "7"
          },
          {
            "label": "Per fase",
            "value": "1 getal, 1 valkuil"
          }
        ],
        "callout": "Neem me mee in hoe ChatGPT is gebouwd."
      },
      {
        "title": "1–2. Data en pre-training",
        "text": [
          "Crawl het web, filter en ontdubbel het (Llama 3 gebruikte ~15 biljoen tokens), en train daarna wekenlang op duizenden GPU's om het volgende token te voorspellen.",
          "Het resultaat is een <b>basismodel</b>. Valkuil: het is nog geen chatbot; het vult alleen tekst aan."
        ],
        "metrics": [
          {
            "label": "Tokens",
            "value": "≈ 15T"
          },
          {
            "label": "Rekenkracht",
            "value": "duizenden GPU's"
          }
        ],
        "flows": [
          "15T tokens"
        ],
        "callout": "Valkuil: een basismodel vult tekst aan; het antwoordt niet."
      },
      {
        "title": "3. Leer het chatformaat",
        "text": [
          "Verpak menselijke en synthetische gesprekken in een chat template en fine-tune, waarbij alleen de tokens van de assistent worden beoordeeld. Dat is <b>supervised fine-tuning</b> (SFT).",
          "Valkuil: train je te hard op smalle data, dan vergeet het model algemene vaardigheden."
        ],
        "metrics": [
          {
            "label": "Loss op",
            "value": "antwoordtokens"
          }
        ],
        "flows": [
          "basis → chat"
        ],
        "callout": "Valkuil: smalle data → catastrophic forgetting."
      },
      {
        "title": "4. Leer wat mensen verkiezen",
        "text": [
          "Labelers zoals Ben rangschikken antwoordparen; RLHF (reward model + RL) of DPO beweegt het model richting de voorkeursantwoorden. Dit is <b>preference tuning</b>.",
          "Valkuil: het model leert ook de biases van beoordelaars, zoals de gebruiker gelijk geven."
        ],
        "metrics": [
          {
            "label": "Gekozen",
            "value": "0,8"
          },
          {
            "label": "Afgewezen",
            "value": "0,3"
          }
        ],
        "flows": [
          "0,8 vs 0,3"
        ],
        "callout": "Valkuil: beloont instemming → sycophancy."
      },
      {
        "title": "5. Beloon redeneringen die kloppen",
        "text": [
          "Voor wiskunde en code: sample 8 antwoorden, check welke goed zijn en beloon de bovengemiddelde pogingen (GRPO). Dat is <b>redeneer-RL</b>; modellen leren nadenken vóór ze antwoorden.",
          "Valkuil: nadenken kost tokens en tijd, en makkelijke vragen schieten er niets mee op."
        ],
        "metrics": [
          {
            "label": "Samples",
            "value": "8"
          },
          {
            "label": "Goed",
            "value": "3"
          }
        ],
        "flows": [
          "3 van 8 goed"
        ],
        "callout": "Valkuil: lang nadenken bij makkelijke vragen kost onnodig geld."
      },
      {
        "title": "6. Meet het eerlijk",
        "text": [
          "Draai benchmarks op held-out-vragen, en blinde <b>paarsgewijze stemmen</b> (een arena) voor hoe mensen de antwoorden beoordelen.",
          "Valkuil: een gelekte test blaast scores op, zoals 90% op een publieke set versus 60% op een nieuwe herschrijving."
        ],
        "metrics": [
          {
            "label": "Gelekte set",
            "value": "90%"
          },
          {
            "label": "Nieuwe set",
            "value": "60%"
          }
        ],
        "flows": [
          "test het"
        ],
        "callout": "Valkuil: contaminatie: 90% gelekt vs 60% nieuw."
      },
      {
        "title": "7. Serveer het, token voor token",
        "text": [
          "Elk antwoord: tokenize, draai 32 lagen, scoor 32.000 tokens, kies er één, voeg toe, herhaal. Dit is <b>inference</b>, en elk token leest alle gewichten.",
          "Valkuil: geheugen, niet rekenkracht, bepaalt de snelheid (~4,2 ms per token voor 14 GB op één H100); batching, kwantisatie en drafts helpen."
        ],
        "takeaway": "Data → pre-train → SFT → voorkeuren → redeneer-RL → eval → serveren, elk met één valkuil.",
        "metrics": [
          {
            "label": "Per token",
            "value": "≈ 4,2 ms"
          },
          {
            "label": "Fasen",
            "value": "7 van 7"
          }
        ],
        "flows": [
          "live"
        ],
        "callout": "Valkuil: decode is memory-bound, niet compute-bound."
      }
    ],
    "quiz": [
      {
        "q": "De interviewer vraagt: \"Waarom kun je het model na pre-training nog niet als chatbot uitbrengen?\"",
        "options": [
          "Het heeft nog niet genoeg tokens gezien",
          "Het vult alleen tekst aan; het moet het chatformaat en hoe goede antwoorden eruitzien nog leren",
          "Het kan pas op GPU's draaien na kwantisatie",
          "Het heeft nog geen vocabulaire"
        ],
        "why": "Pre-training levert kennis en vloeiendheid op. SFT leert het beurtwisselingsformaat, en preference tuning leert welke antwoorden mensen willen."
      },
      {
        "q": "Gebruikers melden dat het model juiste antwoorden laat vallen als ze tegenspreken. Naar welke fase kijk je eerst?",
        "options": [
          "Webdata opschonen",
          "Preference tuning",
          "Kwantisatie",
          "Tokenization"
        ],
        "why": "Sycophancy ontstaat door te belonen wat beoordelaars verkiezen; instemming wint vaak, dus de beloning en de bijbehorende data zijn de eerste plek om aan te passen."
      }
    ]
  }
});
