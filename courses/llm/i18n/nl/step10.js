// Nederlands: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "benchmarks-and-contamination": {
    "title": "Benchmarks, en hoe ze lekken",
    "summary": "Een nieuw model scoort 90% op een publieke wiskundebenchmark en daarna 60% op een nieuwe herschrijving van dezelfde vragen: de test was gelekt in zijn trainingsdata.",
    "nodes": {
      "bench": {
        "label": "Wiskundebenchmark",
        "sub": "1.000 vragen + antwoorden"
      },
      "web": {
        "label": "Webcrawl",
        "sub": "trainingstekst"
      },
      "model": {
        "label": "Nieuw model",
        "sub": "van het lab"
      },
      "score": {
        "label": "Score",
        "sub": "90% op de benchmark"
      },
      "fresh": {
        "label": "Nieuwe herschrijving",
        "sub": "zelfde stof, nieuwe tekst"
      }
    },
    "edges": {
      "b-m": "vragen",
      "m-s": "beoordeeld",
      "b-w": "online gezet",
      "w-m": "getraind op",
      "f-m": "nieuwe test"
    },
    "steps": [
      {
        "title": "Een vaste test met bekende antwoorden",
        "text": [
          "Een <b>benchmark</b> is een vaste set vragen met bekende antwoorden: hier 1.000 wiskundeopgaven. Elk lab draait hem en krijgt een vergelijkbaar getal.",
          "Het nieuwe model van het lab beantwoordt ze en een script controleert elk antwoord. Het scoort 90% (illustratieve getallen)."
        ],
        "metrics": [
          {
            "label": "Vragen",
            "value": "1.000"
          },
          {
            "label": "Score",
            "value": "90%"
          }
        ],
        "flows": [
          "1.000 vragen",
          "antwoorden"
        ]
      },
      {
        "title": "De test is openbaar",
        "text": [
          "De benchmark is jaren geleden gepubliceerd. De vragen, met uitgewerkte antwoorden, staan nu in papers, GitHub-repo's en forumberichten.",
          "Alles wat openbaar is belandt in de webcrawl. Dat is een <b>lek</b>: het examen ligt rond te slingeren waar studenten studeren."
        ],
        "subs": {
          "web": "bevat de test"
        },
        "metrics": [
          {
            "label": "Score",
            "value": "90%"
          }
        ],
        "flows": [
          "vraag + antwoord"
        ]
      },
      {
        "title": "Het model heeft het examen ingestudeerd",
        "text": [
          "Het lab pre-traint op die crawl, dus het model heeft veel testvragen naast hun antwoorden gelezen.",
          "Testdata in de trainingsdata heet <b>contaminatie</b>. Het model kan antwoorden opdreunen in plaats van de opgaven op te lossen, en de score vertelt niet meer welk van de twee het is."
        ],
        "subs": {
          "score": "90%, maar waarom?"
        },
        "metrics": [
          {
            "label": "Score",
            "value": "90%?"
          }
        ],
        "flows": [
          "uit het hoofd"
        ]
      },
      {
        "title": "Een nieuwe herschrijving toont de waarheid",
        "text": [
          "Herschrijf dezelfde 1.000 opgaven met nieuwe getallen en formuleringen: dezelfde vaardigheden, hetzelfde niveau, nooit online gestaan.",
          "Op deze <b>held-out</b>-versie scoort het model 60%. Dertig punten van de oude score waren geheugen, geen wiskunde."
        ],
        "takeaway": "Een grote daling op een herschrijving betekent dat het model de test al kende.",
        "subs": {
          "score": "60% op herschrijving"
        },
        "metrics": [
          {
            "label": "Gelekte set",
            "value": "90%"
          },
          {
            "label": "Nieuwe set",
            "value": "60%"
          },
          {
            "label": "Verschil",
            "value": "30 pt"
          }
        ],
        "flows": [
          "nieuwe vragen",
          "antwoorden"
        ]
      },
      {
        "title": "Houd de test uit de training",
        "text": [
          "Labs bestrijden dit met <b>decontaminatie</b>: doorzoek de trainingstekst op testvragen (lange overeenkomende woordreeksen) en verwijder ze.",
          "Evaluators houden ook privé-testsets aan en schrijven nieuwe vragen na de trainingsdatum van een model."
        ],
        "takeaway": "Een benchmark meet alleen vaardigheid zolang het model hem niet heeft gezien.",
        "subs": {
          "web": "testvragen verwijderd"
        },
        "labels": {
          "b-w": "uitgefilterd"
        },
        "metrics": [
          {
            "label": "Vertrouw score als",
            "value": "test ongezien"
          }
        ],
        "flows": [
          "schone tekst"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een model scoort 95% op een codeerbenchmark uit 2021 en 55% op een nieuwe van vorige maand op hetzelfde niveau. Wat is de waarschijnlijkste reden?",
        "options": [
          "De nieuwe benchmark is toevallig moeilijker",
          "De benchmark uit 2021 is in de trainingsdata gelekt",
          "Het model is slechter geworden sinds 2021",
          "Codeerbenchmarks zijn altijd ruisachtig"
        ],
        "why": "Zelfde vaardigheid, zelfde niveau, groot gat: de oude test stond waarschijnlijk op het web en in de trainingsdata, dus een deel van de 95% is herinnering."
      },
      {
        "q": "Je wilt weten of een score van 90% echt is. Wat is de goedkoopste sterke check?",
        "options": [
          "Dezelfde benchmark nog een keer draaien",
          "Hem scoren op een herschreven versie van de vragen die het model niet gezien kan hebben",
          "Het model vragen of het de test heeft gezien"
        ],
        "why": "Opnieuw draaien herhaalt dezelfde contaminatie, en het model kan niet betrouwbaar melden waarop het getraind is. Een verse, ongeziene versie meet de echte vaardigheid."
      }
    ]
  },
  "perplexity": {
    "title": "Perplexity: hoe verrast het model is",
    "summary": "Een basismodel leest een held-out-tekst waarop het nooit is getraind: zijn gemiddelde loss van 1,386 per token wordt een perplexity van 4, even onzeker als kiezen uit 4 gelijke opties.",
    "nodes": {
      "text": {
        "label": "Held-out-tekst",
        "sub": "nooit gezien in training"
      },
      "model": {
        "label": "Model A",
        "sub": "basismodel"
      },
      "probs": {
        "label": "p(juiste volgende token)",
        "sub": "0,5 · 0,5 · 0,125 · 0,125"
      },
      "loss": {
        "label": "Gemiddelde loss",
        "sub": "?"
      },
      "ppl": {
        "label": "Perplexity",
        "sub": "?"
      },
      "modelb": {
        "label": "Model B",
        "sub": "basismodel"
      },
      "note": {
        "label": "Geen chatscore",
        "sub": "zegt niets over behulpzaamheid"
      }
    },
    "edges": {
      "t-m": "lees",
      "m-p": "gokken",
      "p-l": "−ln, gemiddelde",
      "l-p": "e^loss",
      "t-b": "zelfde tekst",
      "b-p": "loss 1,792"
    },
    "steps": [
      {
        "title": "Scoor elke gok op ongeziene tekst",
        "text": [
          "Geef een basismodel een tekst waarop het nooit is getraind en bekijk op elke positie welke kans het gaf aan het token dat echt volgde.",
          "Hier krijgen vier posities 0,5, 0,5, 0,125 en 0,125. Een lage kans betekent dat het model verrast was: hoge <b>verrassing</b>."
        ],
        "metrics": [
          {
            "label": "Posities",
            "value": "4"
          },
          {
            "label": "Laagste p",
            "value": "0,125"
          }
        ],
        "flows": [
          "4 tokens",
          "p = 0,5, 0,125…"
        ]
      },
      {
        "title": "Maak van gokken één loss",
        "text": [
          "De loss van elke positie is −ln p, net als bij pre-training: 0,693, 0,693, 2,079 en 2,079. Samen tellen ze op tot 5,545.",
          "Gedeeld door 4 posities geeft dat een <b>gemiddelde loss</b> (cross-entropy) van 1,386 per token."
        ],
        "subs": {
          "loss": "1,386 per token"
        },
        "metrics": [
          {
            "label": "Som van losses",
            "value": "5,545"
          },
          {
            "label": "Gemiddelde",
            "value": "1,386"
          }
        ],
        "flows": [
          "5,545 / 4"
        ]
      },
      {
        "title": "Draai de log terug",
        "text": [
          "Verhef e tot de gemiddelde loss: <code>e^1.386 = 4.0</code>. Dat getal is de <b>perplexity</b>.",
          "Dezelfde informatie als de loss, op een schaal die mensen zich kunnen voorstellen."
        ],
        "subs": {
          "ppl": "4,0"
        },
        "metrics": [
          {
            "label": "Gemiddelde loss",
            "value": "1,386"
          },
          {
            "label": "Perplexity",
            "value": "4,0"
          }
        ],
        "flows": [
          "e^1,386"
        ]
      },
      {
        "title": "Wat \"4\" betekent",
        "text": [
          "Perplexity 4 betekent dat het model gemiddeld even onzeker is alsof het koos tussen 4 even waarschijnlijke tokens.",
          "Zie het als de <b>vertakkingsfactor</b> van het model. Een perfect model scoort 1; een model dat willekeurig raadt uit 32.000 tokens scoort 32.000. Lager is beter."
        ],
        "takeaway": "Perplexity = e^(gemiddelde loss): het aantal gelijke keuzes dat het model voelt te hebben.",
        "subs": {
          "ppl": "4,0: als 4 gelijke keuzes"
        },
        "metrics": [
          {
            "label": "Perfect",
            "value": "1"
          },
          {
            "label": "Dit model",
            "value": "4,0"
          },
          {
            "label": "Willekeurige gok",
            "value": "32.000"
          }
        ]
      },
      {
        "title": "Vergelijk modellen op dezelfde tekst",
        "text": [
          "Model B leest dezelfde tekst en heeft een gemiddelde loss van 1,792: perplexity <code>e^1.792 = 6.0</code>. Model A voorspelt deze tekst beter.",
          "De vergelijking is alleen eerlijk met dezelfde tekst en <b>dezelfde tokenizer</b>: een tokenizer met langere tokens heeft minder, maar moeilijkere gokken."
        ],
        "subs": {
          "ppl": "A: 4,0 · B: 6,0"
        },
        "metrics": [
          {
            "label": "Model A",
            "value": "4,0"
          },
          {
            "label": "Model B",
            "value": "6,0"
          }
        ],
        "flows": [
          "zelfde 4 tokens",
          "6,0"
        ]
      },
      {
        "title": "Wat het je niet kan vertellen",
        "text": [
          "Perplexity meet hoe goed een model tekst voorspelt. Het meet niet of chatantwoorden behulpzaam, waar of veilig zijn.",
          "Na alignment heeft een chatmodel vaak een <em>hogere</em> perplexity op webtekst terwijl het veel nuttiger is. Gebruik het voor <b>basismodellen</b>; beoordeel chatmodellen met andere tests."
        ],
        "takeaway": "Lagere perplexity = betere next-token-voorspelling, niet per se een betere assistent.",
        "metrics": [
          {
            "label": "Goed voor",
            "value": "basismodellen"
          },
          {
            "label": "Niet voor",
            "value": "chatkwaliteit"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Op dezelfde held-out-tekst met dezelfde tokenizer heeft model X perplexity 8 en model Y perplexity 5. Wat kun je zeggen?",
        "options": [
          "X is beter: een hoger getal betekent meer kennis",
          "Y voorspelt deze tekst beter",
          "Y wordt de behulpzamere chatbot",
          "Niets: perplexities zijn nooit vergelijkbaar"
        ],
        "why": "Lagere perplexity betekent minder verrassing bij de echte volgende tokens. Het zegt niets rechtstreeks over behulpzaamheid in een chat."
      },
      {
        "q": "De gemiddelde loss van een model op een tekst is ln 2 ≈ 0,693. Wat is de perplexity?",
        "options": [
          "0,693",
          "2",
          "1,386",
          "0,5"
        ],
        "why": "Perplexity is e tot de macht van de gemiddelde loss, en e^(ln 2) = 2: even onzeker als kop of munt tussen twee tokens."
      }
    ]
  },
  "arena-elo": {
    "title": "Arena: mensen stemmen, ratings volgen",
    "summary": "Ana vergelijkt twee anonieme antwoorden en kiest de underdog: Model B (1.200) verslaat Model A (1.250), en beide ratings verschuiven met 18 punten.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "vraagt, leest, stemt"
      },
      "arena": {
        "label": "Arena",
        "sub": "verbergt de namen"
      },
      "a": {
        "label": "Model A",
        "sub": "rating 1.250"
      },
      "b": {
        "label": "Model B",
        "sub": "rating 1.200"
      },
      "board": {
        "label": "Ranglijst",
        "sub": "A 1.250 · B 1.200"
      }
    },
    "edges": {
      "r-d": "stem"
    },
    "steps": [
      {
        "title": "Zelfde prompt, twee verborgen modellen",
        "text": [
          "Ana typt een prompt in de Arena. Die stuurt hem naar twee willekeurig gekozen modellen en verbergt welk model welk is.",
          "Deze <b>blinde vergelijking</b> voorkomt dat merknamen de stem beïnvloeden."
        ],
        "subs": {
          "a": "getoond als \"Assistent 1\"",
          "b": "getoond als \"Assistent 2\""
        },
        "metrics": [
          {
            "label": "Getoonde namen",
            "value": "geen"
          }
        ],
        "flows": [
          "prompt",
          "prompt",
          "prompt"
        ]
      },
      {
        "title": "Ana kiest het betere antwoord",
        "text": [
          "Beide antwoorden verschijnen naast elkaar. Ana vindt Assistent 2 beter en klikt erop.",
          "Eén <b>paarsgewijze stem</b> zegt alleen \"deze versloeg die\", wat voor iedereen makkelijk te beoordelen is."
        ],
        "flows": [
          "antwoord 1",
          "antwoord 2",
          "2 is beter"
        ],
        "callout": "Antwoord 2 is duidelijker. Stem: 2"
      },
      {
        "title": "De ratings voorspelden het omgekeerde",
        "text": [
          "Onthuld: Assistent 2 was Model B, met rating 1.200, tegen Model A op 1.250 (illustratieve ratings). Een gat van 50 punten betekende dat A naar verwachting 57% van de tijd zou winnen.",
          "Die voorspelling is de <b>verwachte score</b>: <code>1 / (1 + 10^(−50/400)) ≈ 0.57</code> voor A, 0,43 voor B."
        ],
        "subs": {
          "a": "rating 1.250",
          "b": "rating 1.200"
        },
        "metrics": [
          {
            "label": "A verwacht",
            "value": "57%"
          },
          {
            "label": "B verwacht",
            "value": "43%"
          }
        ]
      },
      {
        "title": "De stem verschuift beide ratings",
        "text": [
          "Een <b>Elo-rating</b>-update verplaatst elk model met K × (resultaat − verwacht). Met K = 32: B wint 32 × (1 − 0,43) ≈ 18, A verliest evenveel.",
          "Ranglijst: B 1.218, A 1.232 (K = 32 is illustratief). De huidige Arena herrekent alle stemmen tegelijk met een Bradley–Terry-model; zelfde schaal, zelfde logica."
        ],
        "subs": {
          "board": "A 1.232 · B 1.218",
          "a": "rating 1.232",
          "b": "rating 1.218"
        },
        "metrics": [
          {
            "label": "Model B",
            "value": "+18"
          },
          {
            "label": "Model A",
            "value": "−18"
          }
        ],
        "flows": [
          "B wint"
        ]
      },
      {
        "title": "Verrassingen tellen zwaarder",
        "text": [
          "Had A gewonnen, zoals verwacht, dan won het maar 32 × (1 − 0,57) ≈ 14. Een uitslag die de ratings al zagen aankomen leert ze weinig.",
          "Een <b>stunt</b>, waarbij het lager gerankte model wint, verschuift ratings meer. Winnen van sterke modellen levert meer op dan winnen van zwakke."
        ],
        "takeaway": "Ratingverandering = K × (werkelijk − verwacht): verrassing drijft de update.",
        "metrics": [
          {
            "label": "Stunt (B wint)",
            "value": "±18"
          },
          {
            "label": "Verwacht (A wint)",
            "value": "±14"
          }
        ]
      },
      {
        "title": "Miljoenen stemmen, één ranglijst",
        "text": [
          "Over miljoenen stemmen op echte prompts vormen de ratings een ranglijst die je moeilijk kunt winnen door een test uit het hoofd te leren.",
          "De zwakke plek is <b>stijlbias</b>: stemmers verkiezen vaak langere, zelfverzekerde, mooi opgemaakte antwoorden, zelfs als een kort antwoord juister is. De Arena biedt nu een stijl-gecorrigeerde ranglijst om daarvoor te corrigeren."
        ],
        "takeaway": "Arena rangschikt wat mensen verkiezen, wat dicht bij maar niet gelijk is aan wat juist is.",
        "metrics": [
          {
            "label": "Prompts",
            "value": "echte gebruikers"
          },
          {
            "label": "Let op",
            "value": "stijlbias"
          }
        ],
        "flows": [
          "stem",
          "update"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een model met rating 1.400 verslaat een model met rating 1.100. Hoeveel verschuiven hun ratings?",
        "options": [
          "Veel, omdat het verschil groot is",
          "Heel weinig, omdat de uitslag werd verwacht",
          "Helemaal niet: alleen stunts veranderen ratings",
          "Precies K punten elk"
        ],
        "why": "Bij een gat van 300 punten werd verwacht dat de favoriet ongeveer 85% van de tijd zou winnen, dus K × (1 − 0,85) is een kleine verandering."
      },
      {
        "q": "Waarom verbergt de Arena de modelnamen tot na het stemmen?",
        "options": [
          "Om schermruimte te besparen",
          "Zodat mensen de antwoorden beoordelen, niet het merk",
          "Omdat de modellen geen namen hebben"
        ],
        "why": "Bekende namen sturen stemmen richting beroemde modellen; blinde paren zorgen dat de stem het antwoord zelf meet."
      }
    ]
  }
});
