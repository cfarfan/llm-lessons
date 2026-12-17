// Nederlands: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "reward-model-rlhf": {
    "title": "RLHF: een reward model leert jouw smaak",
    "summary": "Ben rangschikt twee antwoorden, een reward model leert ze 0,8 en 0,3 te scoren, en reinforcement learning duwt het chatmodel naar hoge scores aan een lijn naar zijn oude zelf.",
    "nodes": {
      "pol": {
        "label": "Chatmodel",
        "sub": "na SFT"
      },
      "a": {
        "label": "Antwoord A",
        "sub": "heldere vergelijking"
      },
      "b": {
        "label": "Antwoord B",
        "sub": "dicht jargon"
      },
      "ben": {
        "label": "Ben",
        "sub": "vergelijkt"
      },
      "rm": {
        "label": "Reward model",
        "sub": "één score per antwoord"
      },
      "ref": {
        "label": "Bevroren kopie",
        "sub": "het SFT-model"
      }
    },
    "edges": {
      "n-r": "A > B",
      "r-p": "beloning",
      "f-p": "KL-lijn"
    },
    "steps": [
      {
        "title": "Vergelijken is makkelijker dan schrijven",
        "text": [
          "Ana vraagt: \"Leg een zwart gat uit aan een kind van 10.\" Het gefinetunede model schrijft twee antwoorden. Het perfecte antwoord schrijven is lastig; zeggen welke van twee beter is gaat snel.",
          "Die keuze is een <b>voorkeur</b> (preference)."
        ],
        "flows": [
          "antwoord A",
          "antwoord B"
        ],
        "callout": "A: \"een put zo sterk dat zelfs licht erin valt\" · B: \"ontsnappingssnelheid overschrijdt c\""
      },
      {
        "title": "Ben kiest de betere",
        "text": [
          "Ben leest beide en markeert A als beter dan B. Eén prompt met een gekozen en een afgewezen antwoord is een <b>preference pair</b>.",
          "Labs verzamelen er honderdduizenden tot miljoenen van (Llama 2 gebruikte er ongeveer 1,4 miljoen)."
        ],
        "subs": {
          "ben": "A > B"
        },
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Een reward model leert scoren",
        "text": [
          "Een <b>reward model</b>, een taalmodel met één enkel getal als output, wordt op de paren getraind zodat het gekozen antwoord hoger scoort dan het afgewezen antwoord.",
          "Na training geeft het A 0,8 en B 0,3 (illustratieve scores), en kan het antwoorden scoren die Ben nooit zag."
        ],
        "subs": {
          "rm": "A 0,8 · B 0,3"
        },
        "metrics": [
          {
            "label": "Score A",
            "value": "0,8"
          },
          {
            "label": "Score B",
            "value": "0,3"
          }
        ],
        "flows": [
          "paren"
        ]
      },
      {
        "title": "Reinforcement learning jaagt de score na",
        "text": [
          "Nu beantwoordt het chatmodel duizenden nieuwe prompts. Het reward model scoort elk antwoord, en <b>PPO</b>, een reinforcement-learningmethode, duwt het model richting wat hoog scoorde.",
          "Geen mens in deze lus: miljoenen scores, in uren."
        ],
        "metrics": [
          {
            "label": "Menselijke scores nodig",
            "value": "0"
          }
        ],
        "flows": [
          "nieuw antwoord",
          "+0,8"
        ]
      },
      {
        "title": "Houd het aan de lijn",
        "text": [
          "Als het alleen de score najaagt, vindt het model trucs die het reward model overschat, zoals lange, vleiende antwoorden. Om dat te stoppen betaalt elke stap ook een <b>KL-boete</b> voor het afdrijven van een bevroren kopie van het SFT-model."
        ],
        "takeaway": "RLHF: mensen rangschikken, een reward model leert die rangorde, RL maximaliseert die aan een KL-lijn.",
        "flows": [
          "beloning",
          "blijf dichtbij"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Waarom train je een reward model in plaats van labelers elk antwoord tijdens RL te laten scoren?",
        "options": [
          "Labelers kunnen antwoorden niet vergelijken",
          "RL heeft miljoenen scores nodig, veel meer dan mensen op tijd kunnen geven",
          "Het reward model is altijd nauwkeuriger dan mensen"
        ],
        "why": "Het reward model distilleert duizenden menselijke vergelijkingen tot een scorer die zo vaak draait als RL nodig heeft."
      },
      {
        "q": "Een team laat de KL-boete weg om training te versnellen. Beloningen stijgen, maar antwoorden worden lang en overdreven vleiend. Wat is dit?",
        "options": [
          "Catastrophic forgetting",
          "Reward hacking: zwakke plekken in het reward model uitbuiten",
          "Overfitting van de tokenizer"
        ],
        "why": "Het reward model is een onvolmaakte kopie van menselijke smaak. Zonder lijn naar het oorspronkelijke model drijft RL af naar wat het voor de gek houdt."
      }
    ]
  },
  "dpo": {
    "title": "DPO: rechtstreeks van paren leren",
    "summary": "Met hetzelfde paar dat Ben rangschikte slaat DPO het reward model over: het verhoogt de kans van het gekozen antwoord en verlaagt die van het afgewezen antwoord, gemeten tegen een bevroren kopie.",
    "nodes": {
      "pair": {
        "label": "Preference pair",
        "sub": "A gekozen · B afgewezen"
      },
      "pol": {
        "label": "Chatmodel",
        "sub": "in training"
      },
      "ref": {
        "label": "Referentie",
        "sub": "bevroren SFT-kopie"
      },
      "a": {
        "label": "Gekozen A",
        "sub": "log p ?"
      },
      "b": {
        "label": "Afgewezen B",
        "sub": "log p ?"
      },
      "rm": {
        "label": "Reward model",
        "sub": "niet nodig"
      }
    },
    "edges": {
      "m-a": "verhoog",
      "m-b": "verlaag"
    },
    "steps": [
      {
        "title": "Sla de tussenpersoon over",
        "text": [
          "RLHF traint eerst een reward model en draait daarna reinforcement learning ertegenaan. <b>DPO</b> (Direct Preference Optimization) bereikt hetzelfde doel met alleen de preference pairs en een gewone trainingsloss."
        ],
        "metrics": [
          {
            "label": "Reward model",
            "value": "geen"
          },
          {
            "label": "RL-lus",
            "value": "geen"
          }
        ],
        "flows": [
          "paren"
        ]
      },
      {
        "title": "Een bevroren kopie scoort het startpunt",
        "text": [
          "Neem Bens paar opnieuw: A gekozen, B afgewezen. Een bevroren <b>referentiemodel</b>, het SFT-model, geeft elk volledig antwoord een log-kans: A −40, B −38 (illustratief).",
          "Vóór DPO geeft het model zelfs licht de voorkeur aan B."
        ],
        "subs": {
          "a": "ref log p −40",
          "b": "ref log p −38"
        },
        "flows": [
          "A, B",
          "−40",
          "−38"
        ]
      },
      {
        "title": "Duw het paar uit elkaar",
        "text": [
          "Elke trainingsstap verhoogt de log-kans van het gekozen antwoord en verlaagt die van het afgewezen antwoord, beide geteld ten opzichte van de referentie: de <b>log-ratio</b>.",
          "Na training: A −36 (+4 t.o.v. referentie), B −45 (−7)."
        ],
        "subs": {
          "a": "−40 → −36 (+4)",
          "b": "−38 → −45 (−7)"
        },
        "metrics": [
          {
            "label": "A t.o.v. ref",
            "value": "+4"
          },
          {
            "label": "B t.o.v. ref",
            "value": "−7"
          }
        ],
        "flows": [
          "+4",
          "−7"
        ]
      },
      {
        "title": "De loss, met β als lijn",
        "text": [
          "DPO vermenigvuldigt elke verandering met <b>β</b> (hier 0,1): A +0,4, B −0,7, een marge van 1,1. De loss is −ln σ(marge): 0,69 aan het begin (marge 0), ≈ 0,29 nu.",
          "β speelt de rol van de KL-boete bij RLHF: hoe groter β, hoe dichter het model bij de referentie blijft."
        ],
        "metrics": [
          {
            "label": "Marge",
            "value": "1,1"
          },
          {
            "label": "Loss",
            "value": "0,69 → 0,29"
          }
        ],
        "callout": "0,1 × (+4) − 0,1 × (−7) = 1,1 → −ln σ(1,1) ≈ 0,29"
      },
      {
        "title": "Eenvoudiger, dus veelgebruikt",
        "text": [
          "Eén model om te trainen en één bevroren kopie, geen reward model, geen sampling tijdens training. Het leert van een vaste set paren, wat het <b>offline</b> maakt: goedkoop en stabiel, al kan het geen nieuwe antwoorden verkennen zoals RL dat doet."
        ],
        "takeaway": "DPO zet preference pairs direct om in een loss: gekozen omhoog, afgewezen omlaag, t.o.v. een bevroren kopie.",
        "flows": [
          "paren",
          "verhoog",
          "verlaag"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wat haalt DPO weg vergeleken met RLHF?",
        "options": [
          "De menselijke preference pairs",
          "Het aparte reward model en de RL-samplinglus",
          "Het vooraf getrainde model"
        ],
        "why": "DPO heeft nog steeds preference pairs nodig, maar zet ze rechtstreeks om in een loss op het chatmodel, met alleen een bevroren referentiekopie ernaast."
      },
      {
        "q": "Met β = 0,1 schuift training het gekozen antwoord +2 op en het afgewezen antwoord −3 (log-kans t.o.v. de referentie). Wat is de marge?",
        "options": [
          "0,1",
          "0,5",
          "5",
          "−0,1"
        ],
        "why": "0,1 × (+2) − 0,1 × (−3) = 0,2 + 0,3 = 0,5. De loss −ln σ(marge) daalt naarmate de marge groeit."
      }
    ]
  },
  "reasoning-rl-grpo": {
    "title": "Redeneren aanleren met controleerbare antwoorden",
    "summary": "Het model probeert 17 × 24 acht keer; een checker vindt 3 juiste antwoorden, en GRPO beloont de bovengemiddelde pogingen; de checker vervangt een reward model.",
    "nodes": {
      "prob": {
        "label": "Rekensom",
        "sub": "17 × 24 = ?"
      },
      "pol": {
        "label": "Model",
        "sub": "denkt na, antwoordt dan"
      },
      "group": {
        "label": "Groep van 8",
        "sub": "8 pogingen"
      },
      "check": {
        "label": "Checker",
        "sub": "antwoord = 408?"
      },
      "adv": {
        "label": "Voordeel",
        "sub": "t.o.v. groepsgemiddelde"
      }
    },
    "edges": {
      "p-m": "prompt",
      "m-g": "sample ×8",
      "c-a": "beloningen",
      "a-m": "update"
    },
    "steps": [
      {
        "title": "Een antwoord dat een programma kan checken",
        "text": [
          "\"Wat is 17 × 24?\" heeft één juist antwoord, 408, en een programma kan dat direct controleren. Net als een unittest voor code.",
          "Een score uit zo'n controle is een <b>verifieerbare beloning</b>: geen menselijke beoordeling, geen reward model om voor de gek te houden."
        ],
        "metrics": [
          {
            "label": "Juiste antwoord",
            "value": "408"
          }
        ],
        "flows": [
          "17 × 24"
        ]
      },
      {
        "title": "Sample een groep pogingen",
        "text": [
          "Het model beantwoordt dezelfde opgave 8 keer en schrijft telkens zijn redenering uit. Samplen met wat willekeur zorgt dat de pogingen verschillen.",
          "Die 8 pogingen vormen één <b>groep</b>."
        ],
        "metrics": [
          {
            "label": "Pogingen",
            "value": "8"
          }
        ],
        "flows": [
          "poging"
        ]
      },
      {
        "title": "Controleer elke poging",
        "text": [
          "De checker vergelijkt elk eindantwoord met 408. Drie pogingen hebben het goed en krijgen een <b>beloning</b> van 1; de andere vijf (398, 418, 388, 418, 428) krijgen 0."
        ],
        "subs": {
          "group": "3 goed · 5 fout"
        },
        "metrics": [
          {
            "label": "Goed",
            "value": "3 van 8"
          },
          {
            "label": "Fout",
            "value": "5 van 8"
          }
        ],
        "flows": [
          "408 ✓",
          "418 ✗"
        ]
      },
      {
        "title": "Vergelijk binnen de groep",
        "text": [
          "De gemiddelde groepsbeloning is 3/8 = 0,375. Het <b>voordeel</b> (advantage) van elke poging is zijn beloning min dat gemiddelde, gedeeld door de spreiding (populatie-std 0,484): goede +1,29, foute −0,77.",
          "Boven het gemiddelde wordt omhoog geduwd, eronder omlaag; de duwtjes heffen elkaar op."
        ],
        "metrics": [
          {
            "label": "Gemiddelde",
            "value": "0,375"
          },
          {
            "label": "Goed",
            "value": "+1,29"
          },
          {
            "label": "Fout",
            "value": "−0,77"
          }
        ],
        "flows": [
          "1,1,1,0,0,0,0,0"
        ],
        "callout": "(1 − 0,375) / 0,484 = +1,29 · (0 − 0,375) / 0,484 = −0,77"
      },
      {
        "title": "Versterk wat werkte",
        "text": [
          "Elk token van de drie goede pogingen, inclusief de redenering, wordt waarschijnlijker; de foute worden minder waarschijnlijk. Herhaald over duizenden opgaven leert het model zorgvuldiger redeneren.",
          "Dit is <b>GRPO</b> (Group Relative Policy Optimization): het groepsgemiddelde vervangt een geleerde critic."
        ],
        "takeaway": "Probeer vaak, controleer de antwoorden, en versterk de pogingen die het groepsgemiddelde verslaan.",
        "metrics": [
          {
            "label": "Reward model",
            "value": "geen"
          },
          {
            "label": "Critic-model",
            "value": "geen"
          }
        ],
        "flows": [
          "+1,29 / −0,77",
          "volgende poging"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bij één opgave zijn alle 8 pogingen goed. Wat leert GRPO van deze groep?",
        "options": [
          "Veel: elke poging wordt beloond",
          "Niets: alle voordelen zijn 0, omdat geen enkele poging het gemiddelde verslaat",
          "Het maakt de antwoorden korter"
        ],
        "why": "Voordeel is beloning min het groepsgemiddelde. Als alle beloningen gelijk zijn, is elk voordeel 0; opgaven die te makkelijk of te moeilijk zijn leren niets."
      },
      {
        "q": "Waarom is in deze opzet noch een reward model noch een critic-model (value-model) nodig?",
        "options": [
          "Een checker levert de beloning, en het groepsgemiddelde levert de baseline",
          "Het kopieert antwoorden van een groter model",
          "Het gebruikt in plaats daarvan menselijke rangschikkingen"
        ],
        "why": "De checker geeft rechtstreeks de beloning, en het groepsgemiddelde van GRPO vervangt de critic. (GRPO zelf kan ook een reward model gebruiken, zoals in DeepSeekMath.)"
      }
    ]
  }
});
