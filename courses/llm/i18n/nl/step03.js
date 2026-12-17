// Nederlands: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "query-key-value": {
    "title": "Query, key, value",
    "summary": "In \"The animal didn't cross the street because it was tired\" stelt het woord \"it\" een vraag, biedt elk eerder woord een label aan, en geeft de beste match zijn betekenis door.",
    "nodes": {
      "sent": {
        "label": "De zin",
        "sub": "The animal didn't cross the street because it was tired"
      },
      "animal": {
        "label": "animal",
        "sub": "woord 2"
      },
      "street": {
        "label": "street",
        "sub": "woord 6"
      },
      "it": {
        "label": "it",
        "sub": "woord 8: welke van de twee?"
      },
      "mats": {
        "label": "Drie geleerde matrices",
        "sub": "vector × Wq → query · × Wk → key · × Wv → value"
      }
    },
    "edges": {
      "q-a": "query",
      "q-s": "query",
      "v-a": "value",
      "v-s": "value"
    },
    "steps": [
      {
        "title": "\"it\" moet weten wat het betekent",
        "text": [
          "Op zichzelf kan \"it\" het dier of de straat betekenen. Om nuttig te zijn moet zijn vector betekenis ophalen bij een eerder woord.",
          "Daarom stuurt \"it\" een <b>query</b> uit: een vector die zegt waar het naar zoekt, grofweg \"iets dat moe kan zijn\"."
        ],
        "subs": {
          "it": "query: wat was moe?"
        },
        "flows": [
          "query",
          "query"
        ]
      },
      {
        "title": "Elk eerder woord biedt een key aan",
        "text": [
          "Elk eerder woord heeft een <b>key</b>: een vector die aangeeft wat het is. Grofweg zegt \"animal\" \"een levend wezen\" en \"street\" \"een plek\".",
          "Keys zijn nog geen antwoorden, alleen labels om mee te matchen."
        ],
        "subs": {
          "animal": "key: een levend wezen",
          "street": "key: een plek"
        },
        "flows": [
          "key",
          "key"
        ]
      },
      {
        "title": "Query ontmoet key: een matchscore",
        "text": [
          "De query wordt vergeleken met elke key, wat één getal per woord geeft: de match<b>score</b>. In dit voorbeeld scoort \"animal\" 8 en \"street\" 1.",
          "Een hoge score betekent: \"dit woord heeft wat ik nodig heb\"."
        ],
        "labels": {
          "q-a": "score 8",
          "q-s": "score 1"
        },
        "metrics": [
          {
            "label": "animal",
            "value": "8"
          },
          {
            "label": "street",
            "value": "1"
          }
        ]
      },
      {
        "title": "De winnaar geeft zijn value door",
        "text": [
          "Elk woord heeft ook een <b>value</b>: de inhoud die het geeft als het gekozen wordt. \"animal\" won, dus vooral zijn value stroomt naar \"it\".",
          "Nu draagt de vector voor \"it\" de betekenis \"het dier, dat moe was\"."
        ],
        "takeaway": "Query: wat ik zoek. Key: wat ik bied. Value: wat ik geef.",
        "subs": {
          "it": "it ≈ het dier, moe"
        },
        "flows": [
          "animal"
        ]
      },
      {
        "title": "Verander één woord, verander de match",
        "text": [
          "Nu eindigt de zin met \"because it was too wide\". De query van \"it\" verandert naar \"iets dat breed kan zijn\". De keys blijven gelijk.",
          "Dit keer scoort \"street\" 7 en \"animal\" 1, dus stroomt de value van de straat binnen. Attention is <b>contextafhankelijk</b>: geen enkele woordenlijst staat vooraf vast."
        ],
        "subs": {
          "sent": "The animal didn't cross the street because it was too wide",
          "it": "it ≈ de straat, breed"
        },
        "labels": {
          "q-a": "score 1",
          "q-s": "score 7"
        },
        "metrics": [
          {
            "label": "animal",
            "value": "1"
          },
          {
            "label": "street",
            "value": "7"
          }
        ],
        "flows": [
          "street"
        ]
      },
      {
        "title": "Alle drie komen uit dezelfde vector",
        "text": [
          "Query, key en value worden nergens opgeslagen. De vector van elk token wordt vermenigvuldigd met drie geleerde matrices, elk één <b>projectie</b>, om ze ter plekke te maken.",
          "In ons 7B-model maakt elke attention head een query, key en value van 128 getallen per token."
        ],
        "takeaway": "Training leert de matrices; de queries, keys en values worden voor elke tekst opnieuw berekend.",
        "metrics": [
          {
            "label": "Per head",
            "value": "elk 128 getallen"
          },
          {
            "label": "Matrices",
            "value": "Wq · Wk · Wv"
          }
        ],
        "flows": [
          "q · k · v"
        ]
      }
    ],
    "quiz": [
      {
        "q": "In \"Ana gave Ben the book because he asked\", welk woord heeft de key die het best past bij de query van \"he\"?",
        "options": [
          "\"book\", het dichtstbijzijnde zelfstandige naamwoord",
          "\"Ben\", een eerder genoemde mannelijke persoon",
          "\"asked\", het volgende woord",
          "\"he\" kan alleen op zichzelf letten"
        ],
        "why": "\"he\" zoekt naar een mannelijke persoon; \"Ben\" biedt dat in zijn key. Attention matcht op inhoud, niet op afstand."
      },
      {
        "q": "Waar komen de query, key en value van een token vandaan?",
        "options": [
          "Ze worden opgezocht in een vaste tabel per woord",
          "De huidige vector wordt vermenigvuldigd met drie geleerde matrices",
          "De tokenizer kent ze toe",
          "Ze worden gekopieerd van het vorige token"
        ],
        "why": "Ze worden ter plekke berekend uit de vector van het token met de geleerde matrices Wq, Wk en Wv, waardoor ze afhangen van de context."
      }
    ]
  },
  "attention-weights": {
    "title": "Scores worden gewichten",
    "summary": "Vier matchscores voor \"it\" gaan door delen, softmax en een gewogen som, met elk getal erbij zodat je het zelf kunt narekenen.",
    "nodes": {
      "the": {
        "label": "The",
        "sub": "key · value"
      },
      "animal": {
        "label": "animal",
        "sub": "key · value"
      },
      "street": {
        "label": "street",
        "sub": "key · value"
      },
      "itself": {
        "label": "it",
        "sub": "key · value"
      },
      "out": {
        "label": "Nieuwe \"it\"",
        "sub": "gewogen mix van values"
      },
      "rule": {
        "label": "Attention",
        "sub": "softmax(q·k ÷ √d) × values"
      }
    },
    "edges": {
      "t-o": "1",
      "a-o": "6",
      "s-o": "2",
      "i-o": "3"
    },
    "steps": [
      {
        "title": "Inproducten geven ruwe scores",
        "text": [
          "De query van \"it\" wordt vergeleken met elke key via een <b>inproduct</b> (dot product): vermenigvuldig de twee vectoren getal voor getal en tel alles op. Vergelijkbare richtingen geven grote getallen.",
          "Voorbeeldscores met vectoren van d = 4 getallen: The 1, animal 6, street 2, it 3."
        ],
        "subs": {
          "the": "score 1",
          "animal": "score 6",
          "street": "score 2",
          "itself": "score 3"
        },
        "metrics": [
          {
            "label": "Headgrootte d",
            "value": "4 (voorbeeld)"
          }
        ],
        "callout": "q · k = q₁k₁ + q₂k₂ + q₃k₃ + q₄k₄ = 6"
      },
      {
        "title": "Deel door √d",
        "text": [
          "Deel elke score door √d = √4 = 2: 0,5, 3, 1, 1,5. Bij langere vectoren worden inproducten groter, en enorme scores maken de volgende stap alles-of-niets.",
          "Deze <b>schaling</b> houdt ze in toom. In ons 7B-model is d = 128, dus wordt gedeeld door √128 ≈ 11,3."
        ],
        "subs": {
          "the": "1 ÷ 2 = 0,5",
          "animal": "6 ÷ 2 = 3",
          "street": "2 ÷ 2 = 1",
          "itself": "3 ÷ 2 = 1,5"
        },
        "labels": {
          "t-o": "0,5",
          "a-o": "3",
          "s-o": "1",
          "i-o": "1,5"
        },
        "metrics": [
          {
            "label": "√d",
            "value": "2"
          },
          {
            "label": "Echte head: √128",
            "value": "≈ 11,3"
          }
        ]
      },
      {
        "title": "Softmax: gewichten die optellen tot 1",
        "text": [
          "<b>Softmax</b> verheft e tot elke score (1,65, 20,09, 2,72, 4,48) en deelt elk getal door hun totaal, 28,93.",
          "Gewichten: 0,057, 0,694, 0,094, 0,155. Allemaal positief, ze tellen op tot 1, en de beste match krijgt het leeuwendeel."
        ],
        "subs": {
          "the": "e^0,5 = 1,65 → 0,057",
          "animal": "e^3 = 20,09 → 0,694",
          "street": "e^1 = 2,72 → 0,094",
          "itself": "e^1,5 = 4,48 → 0,155"
        },
        "labels": {
          "t-o": "0,057",
          "a-o": "0,694",
          "s-o": "0,094",
          "i-o": "0,155"
        },
        "metrics": [
          {
            "label": "Totaal",
            "value": "28,93"
          },
          {
            "label": "Som gewichten",
            "value": "1,000"
          }
        ]
      },
      {
        "title": "Meng de values met die gewichten",
        "text": [
          "Vermenigvuldig de value-vector van elk woord met zijn gewicht en tel ze op: een <b>gewogen som</b>.",
          "De nieuwe vector voor \"it\" is 0,694 animal, 0,155 zichzelf, 0,094 street, 0,057 The. Vooral animal, met een beetje van de rest."
        ],
        "subs": {
          "out": "≈ 69% animal"
        },
        "metrics": [
          {
            "label": "Van \"animal\"",
            "value": "69%"
          }
        ],
        "flows": [
          "0,694 × v",
          "0,155 × v",
          "0,094 × v",
          "0,057 × v"
        ]
      },
      {
        "title": "Elk token, allemaal tegelijk",
        "text": [
          "Elk token doet hetzelfde met elk token dat het mag zien, allemaal in één keer: één grote tabel met scores, één softmax per rij, één gewogen som per token.",
          "Tokens die letten op dezelfde tekst waar ze uit komen heet <b>self-attention</b>. Het is alleen vermenigvuldigen, optellen en softmax, wat GPU's razendsnel doen."
        ],
        "takeaway": "Scores → ÷√d → softmax → gewichten die optellen tot 1 → gewogen som van values.",
        "metrics": [
          {
            "label": "Stappen",
            "value": "dot · ÷√d · softmax · som"
          }
        ],
        "flows": [
          "The",
          "animal",
          "street",
          "it"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Drie geschaalde scores zijn 2, 2 en 2. Welke attention-gewichten geeft softmax?",
        "options": [
          "2, 2, 2",
          "1, 0, 0",
          "Elk ongeveer 0,33",
          "0,5, 0,25, 0,25"
        ],
        "why": "Softmax zet gelijke scores om in gelijke gewichten, en gewichten tellen altijd op tot 1, dus elk krijgt 1/3."
      },
      {
        "q": "Waarom deel je de inproducten door √d vóór softmax?",
        "options": [
          "Om de gewichten te laten optellen tot 1",
          "Lange vectoren geven grote inproducten, waardoor softmax bijna al het gewicht op één token zou zetten",
          "Om geheugen te besparen",
          "Om toekomstige tokens te verbergen"
        ],
        "why": "Softmax van heel grote scores is bijna one-hot, en de gradients verdwijnen. Schalen met √d houdt de scores in een bereik waarin leren werkt."
      }
    ]
  },
  "causal-mask": {
    "title": "Niet spieken in de toekomst",
    "summary": "Eén trainingszin levert 5 next-token-tests tegelijk op, maar alleen als elke positie wordt geblokkeerd van de woorden erna.",
    "nodes": {
      "r1": {
        "label": "The",
        "sub": "raadt \" capital\""
      },
      "r2": {
        "label": "capital",
        "sub": "raadt \" of\""
      },
      "r3": {
        "label": "of",
        "sub": "raadt \" France\""
      },
      "r4": {
        "label": "France",
        "sub": "raadt \" is\""
      },
      "r5": {
        "label": "is",
        "sub": "raadt \" Paris\""
      },
      "legend": {
        "label": "Kolommen: The · capital · of · France · is",
        "sub": "■ mag kijken · □ geblokkeerd"
      },
      "rule": {
        "label": "Het masker",
        "sub": "score later token → −∞, dus softmax geeft gewicht 0"
      }
    },
    "edges": {
      "peek": "spiekt"
    },
    "steps": [
      {
        "title": "Eén zin, vijf tests",
        "text": [
          "Trainingstekst: \"The capital of France is Paris\". Elke positie is een test: na \"The\", raad \" capital\"; na \"capital\", raad \" of\"; enzovoort.",
          "Dit is <b>next-token prediction</b>, en één zin geeft 5 tests tegelijk."
        ],
        "metrics": [
          {
            "label": "Tests uit één zin",
            "value": "5"
          }
        ]
      },
      {
        "title": "Zonder regel speelt het vals",
        "text": [
          "Als \"capital\" op elk token mag letten, kan het naar het volgende token \" of\" kijken en dat kopiëren. De trainingsloss zakt naar bijna 0, en het model leert niets bruikbaars.",
          "Het antwoord zien tijdens training is een <b>lek</b>. Bij echt tekst schrijven bestaat het volgende woord nog niet."
        ],
        "subs": {
          "r1": "■ ■ ■ ■ ■",
          "r2": "■ ■ ■ ■ ■",
          "r3": "■ ■ ■ ■ ■",
          "r4": "■ ■ ■ ■ ■",
          "r5": "■ ■ ■ ■ ■"
        },
        "metrics": [
          {
            "label": "Trainingsloss",
            "value": "≈ 0"
          },
          {
            "label": "Nuttig?",
            "value": "nee"
          }
        ],
        "flows": [
          "\" of\""
        ]
      },
      {
        "title": "Blokkeer elk later token",
        "text": [
          "Zet vóór softmax de score van elk later token op −∞. e^−∞ = 0, dus die tokens krijgen gewicht 0 en hun values komen nooit binnen.",
          "Dit is het <b>causal mask</b>: elke positie ziet alleen zichzelf en eerdere posities."
        ],
        "subs": {
          "r1": "■ □ □ □ □",
          "r2": "■ ■ □ □ □",
          "r3": "■ ■ ■ □ □",
          "r4": "■ ■ ■ ■ □",
          "r5": "■ ■ ■ ■ ■"
        },
        "metrics": [
          {
            "label": "Latere scores",
            "value": "−∞ → gewicht 0"
          }
        ]
      },
      {
        "title": "Een driehoek van toegestane blikken",
        "text": [
          "Rij 1 ziet 1 token, rij 2 ziet er 2, tot rij 5 die alle 5 ziet. Dat zijn 1 + 2 + 3 + 4 + 5 = 15 van de 25 cellen.",
          "De toegestane cellen vormen een <b>onderdriehoek</b>; de andere 10 zijn geblokkeerd."
        ],
        "metrics": [
          {
            "label": "Toegestaan",
            "value": "15 van 25"
          },
          {
            "label": "Geblokkeerd",
            "value": "10"
          }
        ]
      },
      {
        "title": "Eerlijke tests, allemaal in één doorgang",
        "text": [
          "Met het masker draaien alle 5 tests <b>parallel</b> in één enkele doorgang, en geen enkele kan spieken. Training komt overeen met echt gebruik, waar alleen eerdere tokens bestaan.",
          "Bij generatie geldt dezelfde regel: \" Paris\" wordt berekend uit de 5 tokens ervoor."
        ],
        "takeaway": "Het causal mask laat één doorgang elke positie trainen zonder het antwoord te zien.",
        "subs": {
          "r5": "■ ■ ■ ■ ■ → \" Paris\""
        },
        "metrics": [
          {
            "label": "Tests per doorgang",
            "value": "5"
          },
          {
            "label": "Trainingsloss",
            "value": "eerlijk"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een trainingsreeks heeft 1.000 tokens. Hoeveel next-token-tests levert één forward pass met het causal mask op?",
        "options": [
          "1, alleen het laatste token",
          "Ongeveer 1.000, één per positie",
          "1.000.000, één per paar tokens",
          "32, één per laag"
        ],
        "why": "Elke positie voorspelt het token erna, en het masker houdt elke test eerlijk, dus één doorgang scoort ongeveer 1.000 voorspellingen."
      },
      {
        "q": "Iemand verwijdert het causal mask uit de training van een model. De trainingsloss daalt snel, maar generatie is wartaal. Waarom?",
        "options": [
          "De learning rate werd te hoog",
          "Elke positie kon het token zien dat het moest voorspellen, dus het leerde kopiëren in plaats van voorspellen",
          "Het vocabulaire werd kleiner",
          "Softmax telde niet meer op tot 1"
        ],
        "why": "Zonder het masker lekt het antwoord binnen via attention. Bij generatie is er geen toekomstig token om te kopiëren, dus faalt de geleerde binnenweg."
      }
    ]
  },
  "multi-head": {
    "title": "Veel heads, veel vragen",
    "summary": "Het 7B-model splitst attention in 32 heads van 128 getallen. Drie ervan kijken tegelijk om verschillende redenen naar \"The capital of France is\".",
    "nodes": {
      "h1": {
        "label": "Head 1",
        "sub": "het woord vlak ervoor"
      },
      "h2": {
        "label": "Head 2",
        "sub": "wat er gevraagd wordt"
      },
      "h3": {
        "label": "Head 3",
        "sub": "France → capital"
      },
      "cat": {
        "label": "\"is\", samengevoegd",
        "sub": "32 × 128 = 4.096"
      },
      "t1": {
        "label": "The"
      },
      "t2": {
        "label": "capital"
      },
      "t3": {
        "label": "of"
      },
      "t4": {
        "label": "France"
      },
      "t5": {
        "label": "is"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Eén vraag is niet genoeg",
        "text": [
          "Om te voorspellen wat na \"is\" komt, heeft het model meerdere feiten tegelijk nodig: het woord vlak ervoor, wat er gevraagd wordt, welk land.",
          "Daarom draait attention als 32 <b>heads</b>, die elk de 4.096 getallen projecteren naar 128 met eigen query-, key- en value-matrices."
        ],
        "metrics": [
          {
            "label": "Heads",
            "value": "32"
          },
          {
            "label": "Per head",
            "value": "128 getallen"
          },
          {
            "label": "Totaal",
            "value": "32 × 128 = 4.096"
          }
        ]
      },
      {
        "title": "Head 1: het woord vlak ervoor",
        "text": [
          "Head 1 zet zijn gewicht bijna altijd op het vorige token. Vanuit \"is\" kijkt hij naar \"France\".",
          "Zulke heads, een <b>previous-token head</b>, duiken in bijna elk getraind model op."
        ],
        "flows": [
          "France"
        ]
      },
      {
        "title": "Head 2: wat er gevraagd wordt",
        "text": [
          "Head 2 kijkt vanuit \"is\" drie woorden terug naar \"capital\": het soort ding dat het antwoord moet zijn.",
          "Elke head <b>specialiseert</b> zich tijdens training: niemand wijst de vragen toe, ze ontstaan omdat ze de loss verlagen."
        ],
        "flows": [
          "capital"
        ]
      },
      {
        "title": "Head 3, en nog 29, tegelijkertijd",
        "text": [
          "Bij \" France\" legt head 3 een link terug naar \"capital\": hoofdstad van Frankrijk. Alle 32 heads draaien parallel, <b>elk op zijn eigen</b> 128 getallen.",
          "Deze drie zijn vereenvoudigd; echte heads zijn rommeliger en veel doen meerdere taken."
        ],
        "flows": [
          "France",
          "capital",
          "capital"
        ]
      },
      {
        "title": "Voeg de antwoorden weer samen",
        "text": [
          "Elke head geeft 128 getallen terug. Naast elkaar geplakt (<b>concatenate</b>) vormen ze weer 32 × 128 = 4.096, en nog één geleerde matrix mengt ze.",
          "Nu draagt de vector bij \"is\" de betekenis \"een hoofdstad, van Frankrijk, komt hierna\": klaar voor \" Paris\"."
        ],
        "takeaway": "Veel kleine heads stellen parallel verschillende vragen; hun antwoorden worden samengevoegd tot één vector.",
        "metrics": [
          {
            "label": "Heads × grootte",
            "value": "32 × 128 = 4.096"
          }
        ],
        "flows": [
          "128",
          "128",
          "128"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een model heeft een hidden size van 2.048 en 16 heads. Hoeveel getallen heeft de query van elke head?",
        "options": [
          "16",
          "128",
          "2.048",
          "32.768"
        ],
        "why": "De hidden size wordt gelijk verdeeld over de heads: 2.048 ÷ 16 = 128."
      },
      {
        "q": "Waarom gebruik je 32 heads van 128 in plaats van één head van 4.096?",
        "options": [
          "Eén grote head is te traag om te berekenen",
          "Eén head geeft één set gewichten per token, dus kan maar één relatie tegelijk volgen; veel heads volgen er veel",
          "Heads zijn nodig om toekomstige tokens te blokkeren",
          "Elke head behandelt één van de 32 lagen"
        ],
        "why": "Eén softmax kan maar één aandachtspatroon verdelen. Aparte heads laten een token tegelijk kijken naar het vorige woord, het onderwerp en meer."
      }
    ]
  }
});
