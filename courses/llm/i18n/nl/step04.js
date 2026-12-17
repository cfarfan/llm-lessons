// Nederlands: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "residual-stream": {
    "title": "De residual stream",
    "summary": "Volg het token \" France\" omhoog door een 7B-model: zijn vector van 4.096 getallen is een lopende stroom waaruit 32 blokken lezen en waaraan ze toevoegen, nooit overschrijven.",
    "nodes": {
      "tok": {
        "label": "\" France\"",
        "sub": "GPT-2-id 4881"
      },
      "stream": {
        "label": "Residual stream",
        "sub": "4.096 getallen"
      },
      "attn": {
        "label": "Attention",
        "sub": "kijkt naar eerdere tokens"
      },
      "mlp": {
        "label": "MLP",
        "sub": "netwerk per token"
      },
      "top": {
        "label": "Top van stapel",
        "sub": "na blok 32"
      },
      "rule": {
        "label": "Elk blok",
        "sub": "x = x + Attention(x) · x = x + MLP(x)"
      }
    },
    "edges": {
      "t-s": "embed",
      "s-a": "lees",
      "a-s": "tel op"
    },
    "groups": {
      "blk": "één blok (herhaald ×32)"
    },
    "steps": [
      {
        "title": "Eén vector per token",
        "text": [
          "Ana typte \"The capital of France is\". Het token \" France\" (GPT-2-id 4881) wordt een vector van 4.096 getallen.",
          "Die vector is de <b>residual stream</b> van het token: één doorlopende kopie die door alle 32 blokken van het model omhoog reist."
        ],
        "metrics": [
          {
            "label": "Getallen per token",
            "value": "4.096"
          },
          {
            "label": "Blokken",
            "value": "32"
          }
        ]
      },
      {
        "title": "Attention leest de stroom",
        "text": [
          "Het eerste deel van een blok, attention, <b>leest</b> de stroom. Het kijkt terug naar de andere tokens en merkt op dat \" France\" volgt op \" capital of\".",
          "Lezen verandert de stroom niet: attention werkt op zijn eigen kopie."
        ],
        "flows": [
          "kopie"
        ]
      },
      {
        "title": "...en telt zijn resultaat erbij op",
        "text": [
          "De output van attention, ook 4.096 getallen, wordt getal voor getal bij de stroom opgeteld. De oude vector blijft behouden; de context komt er bovenop.",
          "Dit terug-optellen is de <b>residual connection</b>."
        ],
        "subs": {
          "stream": "\" France\" + context"
        },
        "flows": [
          "+ context"
        ],
        "callout": "x = x + Attention(x)"
      },
      {
        "title": "Het MLP doet hetzelfde",
        "text": [
          "Het tweede deel van het blok, het <b>MLP</b>, leest ook de stroom en telt zijn eigen resultaat erbij op. De volgende les laat zien wat het toevoegt: opgeslagen feiten.",
          "Dat is één blok: twee keer lezen, twee keer optellen."
        ],
        "subs": {
          "stream": "+ context + feiten"
        },
        "metrics": [
          {
            "label": "Optellingen per blok",
            "value": "2"
          }
        ],
        "flows": [
          "kopie",
          "+ feiten"
        ]
      },
      {
        "title": "32 blokken, één stroom",
        "text": [
          "Dezelfde vorm herhaalt zich 32 keer, elk blok met zijn eigen gewichten. Bovenaan zijn 64 resultaten (32 attention + 32 MLP) bij die ene stroom opgeteld.",
          "Elk <b>blok</b> bewerkt; geen enkel begint opnieuw."
        ],
        "metrics": [
          {
            "label": "Blokken",
            "value": "32"
          },
          {
            "label": "Optellingen",
            "value": "64"
          }
        ],
        "flows": [
          "blok 32 klaar"
        ]
      },
      {
        "title": "Waarom optellen in plaats van vervangen",
        "text": [
          "Als een blok niets nuttigs te zeggen heeft, telt het bijna nul op en gaat de stroom onveranderd door. Het token zelf raakt nooit kwijt.",
          "Tijdens training stroomt het foutsignaal ook rechtstreeks omlaag via deze <b>snelkoppeling</b>, waardoor een stapel van 32 blokken trainbaar blijft."
        ],
        "takeaway": "Elke sublaag leest de stroom en telt erbij op. Niets overschrijft hem.",
        "flows": [
          "\" France\"",
          "nog steeds daar"
        ]
      }
    ],
    "quiz": [
      {
        "q": "In een model met 32 blokken zet je de MLP-output van blok 12 op allemaal nullen. Wat komt er blok 13 binnen?",
        "options": [
          "Een vector met alleen nullen, zodat de rest van het model niets krijgt",
          "De stroom zoals die was na de attention van blok 12; alleen de toevoeging van het MLP ontbreekt",
          "De oorspronkelijke token-embedding, alsof blok 1–12 nooit draaiden",
          "Niets: het model kan niet draaien zonder die output"
        ],
        "why": "Het resultaat van het MLP wordt bij de stroom opgeteld. Nul optellen laat de stroom zoals hij was, dus alles wat eerdere blokken schreven staat er nog."
      },
      {
        "q": "Waarom telt elk blok op bij de stroom in plaats van hem te vervangen?",
        "options": [
          "Om minder GPU-geheugen te gebruiken",
          "Zodat attention toekomstige tokens kan zien",
          "Zodat eerdere informatie behouden blijft en het trainingssignaal rechtstreeks door een diepe stapel omlaag kan stromen"
        ],
        "why": "Het optellen houdt een direct pad open van onder naar boven: informatie blijft bewaard op weg omhoog, en gradients stromen door op weg omlaag."
      }
    ]
  },
  "mlp-stores-facts": {
    "title": "Het MLP: waar feiten wonen",
    "summary": "Attention vertelt \" France\" dat het achter \"capital of\" staat; het MLP werkt daarna op dat ene token, herkent het patroon en voegt een \"Paris\"-richting toe aan de stroom.",
    "nodes": {
      "in": {
        "label": "Stroom in",
        "sub": "\" France\" + context"
      },
      "up": {
        "label": "Detectoren",
        "sub": "4.096 → 11.008"
      },
      "down": {
        "label": "Terugschrijven",
        "sub": "11.008 → 4.096"
      },
      "out": {
        "label": "Stroom uit",
        "sub": "zelfde 4.096 getallen"
      },
      "pred": {
        "label": "Volgend token",
        "sub": "\" Paris\" 0,92"
      }
    },
    "edges": {
      "i-u": "4.096",
      "d-o": "4.096",
      "i-o": "bewaard",
      "o-p": "latere blokken"
    },
    "steps": [
      {
        "title": "Context zit erin, kennis nog niet",
        "text": [
          "In de lopende prompt heeft attention het token \" France\" al verteld dat het volgt op \"The capital of\". De stroom zegt nu <em>welke</em> vraag er gesteld wordt.",
          "Het antwoord zit er nog niet in. Daarna komt het <b>MLP</b> van het blok, dat op elk token afzonderlijk werkt."
        ],
        "metrics": [
          {
            "label": "Stroomgrootte",
            "value": "4.096"
          }
        ],
        "callout": "weet: \" France\" volgt op \"The capital of\""
      },
      {
        "title": "Verbreden: 11.008 detectoren",
        "text": [
          "Het MLP vermenigvuldigt de 4.096 getallen eerst met een matrix die ze verbreedt naar 11.008. Elk van die getallen is een <b>detector</b>: het scoort hoe goed de stroom past bij één geleerd patroon."
        ],
        "subs": {
          "up": "11.008 patroonscores"
        },
        "metrics": [
          {
            "label": "In",
            "value": "4.096"
          },
          {
            "label": "Detectoren",
            "value": "11.008"
          }
        ],
        "flows": [
          "4.096 in"
        ]
      },
      {
        "title": "De meeste blijven stil, enkele vuren",
        "text": [
          "Een <b>activatiefunctie</b> (een buiging, zoals ReLU) legt zwakke scores stil. Voor \" France\" in deze context vuren een paar detectoren sterk, bijvoorbeeld die voor \"capital of + France\".",
          "De rest blijft rond nul en voegt niets toe."
        ],
        "subs": {
          "up": "enkele vuren, rest ≈ 0"
        },
        "callout": "vuurt: \"capital of\" + \"France\""
      },
      {
        "title": "Terugschrijven: voeg een \"Paris\"-richting toe",
        "text": [
          "Een tweede matrix krimpt 11.008 terug naar 4.096. Elke vurende detector voegt zijn eigen richting toe aan de stroom; deze voegt een richting toe die \"Paris\" betekent.",
          "De input blijft <b>bewaard</b> op het residual-pad; het MLP telt alleen op."
        ],
        "subs": {
          "out": "+ \"Paris\"-richting"
        },
        "flows": [
          "vuurde",
          "+ \"Paris\"",
          "input"
        ]
      },
      {
        "title": "Een gigantische opzoektabel",
        "text": [
          "Lees het als een <b>key-value-geheugen</b>: elke detector is een key (een patroon), de teruggeschreven richting is de value. Llama's gated MLP (SwiGLU) heeft 3 matrices van 4.096 × 11.008: 135 miljoen gewichten per blok, 4,3 miljard over 32 blokken.",
          "Dat is ongeveer twee derde van het hele model."
        ],
        "subs": {
          "up": "keys: 11.008 patronen",
          "down": "values: wat toe te voegen"
        },
        "metrics": [
          {
            "label": "MLP-gewichten / blok",
            "value": "135 mln"
          },
          {
            "label": "Alle 32 blokken",
            "value": "4,3 mld van ~7 mld"
          }
        ]
      },
      {
        "title": "Latere blokken gebruiken het feit",
        "text": [
          "Hogerop kopieert attention het \"Paris\"-signaal naar het laatste token, \" is\". Bovenaan voorspelt het model \" Paris\" met kans 0,92.",
          "Attention verplaatst informatie <b>tussen tokens</b>; het MLP voegt kennis toe binnen één token."
        ],
        "takeaway": "Attention verzamelt context; het MLP zoekt op wat het weet en voegt dat toe.",
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "\"Paris\""
        ]
      }
    ],
    "quiz": [
      {
        "q": "Onderzoekers willen het model zo aanpassen dat het gelooft dat de Eiffeltoren in Rome staat. Waar moeten ze eerst kijken?",
        "options": [
          "Het vocabulaire van de tokenizer",
          "De MLP-gewichten in de blokken waar het feit wordt opgehaald",
          "Het causal mask",
          "De laatste softmax"
        ],
        "why": "Zulke feiten zitten vooral als key-value-patronen in MLP-gewichten; bewerkingsmethoden zoals ROME passen enkele MLP-gewichten aan om één feit te herschrijven."
      },
      {
        "q": "Wat doet het MLP wat attention niet kan?",
        "options": [
          "Naar eerdere tokens kijken",
          "Opgeslagen kennis toevoegen aan de vector van één token, zonder naar andere tokens te kijken",
          "Het volgende token kiezen"
        ],
        "why": "Attention is het enige deel dat tokens mengt. Het MLP werkt op elk token apart en voegt toe wat zijn gewichten hebben onthouden."
      }
    ]
  },
  "layer-norm": {
    "title": "Getallen binnen bereik houden",
    "summary": "Kleine groei stapelt zich op over 32 lagen tot fp16-getallen overlopen; een normalisatie vóór elke sublaag schaalt wat ze leest terug naar grootte 1.",
    "nodes": {
      "vin": {
        "label": "Stroomvector",
        "sub": "grootte 1"
      },
      "stack": {
        "label": "32 lagen",
        "sub": "geen norm: elke ×3"
      },
      "boom": {
        "label": "Grootte bovenaan",
        "sub": "laag 11: 177.147"
      },
      "norm": {
        "label": "RMSNorm",
        "sub": "deel door de grootte"
      },
      "sub": {
        "label": "Attention of MLP",
        "sub": "input van grootte 1"
      }
    },
    "edges": {
      "v-s": "geen norm",
      "n-u": "grootte 1"
    },
    "steps": [
      {
        "title": "Elke laag kan de schaal veranderen",
        "text": [
          "Meet een vector aan zijn <b>grootte</b>: de root mean square (RMS) van zijn getallen. De vector van een token gaat de stapel in met grootte 1.",
          "Stel nu dat elke laag hem toevallig 3 keer zo groot maakt. Klein, maar het stapelt zich op."
        ],
        "metrics": [
          {
            "label": "Startgrootte",
            "value": "1"
          },
          {
            "label": "Per laag",
            "value": "×3"
          }
        ],
        "flows": [
          "grootte 1"
        ]
      },
      {
        "title": "Groei die zich opstapelt explodeert",
        "text": [
          "Na 10 lagen is de grootte 3¹⁰ = 59.049. Na 11 is het 177.147, voorbij 65.504, het grootste getal dat fp16 (half precision) aankan.",
          "De waarden worden oneindig en training breekt af. Dit is een <b>exploderende</b> activatie."
        ],
        "metrics": [
          {
            "label": "Laag 11",
            "value": "177.147"
          },
          {
            "label": "fp16-max",
            "value": "65.504"
          }
        ],
        "flows": [
          "177.147"
        ]
      },
      {
        "title": "...en krimpen vervaagt tot niets",
        "text": [
          "Het omgekeerde is net zo erg. Als elke laag de grootte halveert, is die na 32 lagen 0,5³² ≈ 0,0000000002.",
          "Het signaal <b>verdwijnt</b> in afrondingsruis en de top van de stapel ziet bijna niets meer."
        ],
        "subs": {
          "stack": "geen norm: elke ×0,5",
          "boom": "laag 32: 0,0000000002"
        },
        "metrics": [
          {
            "label": "Per laag",
            "value": "×0,5"
          },
          {
            "label": "Laag 32",
            "value": "2 × 10⁻¹⁰"
          }
        ],
        "flows": [
          "≈ 0"
        ]
      },
      {
        "title": "Normaliseer vóór elke sublaag",
        "text": [
          "De oplossing: voordat attention of het MLP de stroom leest, <b>normaliseer</b> je een kopie. Llama gebruikt RMSNorm: deel elk getal door de RMS van de vector.",
          "Voorbeeldvector [6, 12, −12, 0]: RMS = √((36 + 144 + 144 + 0) / 4) = 9."
        ],
        "subs": {
          "vin": "[6, 12, −12, 0], RMS 9"
        },
        "flows": [
          "RMS 9",
          "RMS 1"
        ],
        "callout": "÷ 9 → [0,67, 1,33, −1,33, 0]"
      },
      {
        "title": "Elke grootte erin, grootte 1 eruit",
        "text": [
          "Een vector die 3 keer kleiner is, [2, 4, −4, 0] met RMS 3, komt er exact hetzelfde uit: [0,67, 1,33, −1,33, 0]. De richting overleeft; de schaal is weg.",
          "Daarna wordt elk van de 4.096 getallen vermenigvuldigd met een geleerde <b>gain</b>, zodat het model toch zijn eigen schaal kan kiezen."
        ],
        "subs": {
          "vin": "[2, 4, −4, 0], RMS 3",
          "norm": "÷ RMS, dan × gain"
        },
        "metrics": [
          {
            "label": "Gains per norm",
            "value": "4.096"
          }
        ],
        "flows": [
          "RMS 3",
          "RMS 1"
        ]
      },
      {
        "title": "65 kleine norms houden 32 lagen stabiel",
        "text": [
          "In Llama-2-7B staat er een norm vóór elke attention en elk MLP, plus één bovenaan: 32 × 2 + 1 = 65. Deze <b>pre-norm</b>-indeling is wat moderne LLM's gebruiken.",
          "Samen bevatten ze maar 65 × 4.096 = 266.240 gewichten, een afrondingsfout vergeleken met 7 miljard."
        ],
        "takeaway": "Herschaal wat elke sublaag leest, en een stapel van 32 lagen blijft trainbaar.",
        "subs": {
          "norm": "65 norms in het model",
          "stack": "elke sublaag leest grootte 1",
          "boom": "eindnorm: grootte 1 bovenaan"
        },
        "labels": {
          "v-s": "met norms"
        },
        "metrics": [
          {
            "label": "Norms",
            "value": "65"
          },
          {
            "label": "Hun gewichten",
            "value": "266.240"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "RMSNorm (gain 1) ontvangt [3, 6, −6, 0]. Wat is de output?",
        "options": [
          "[3, 6, −6, 0]",
          "[0,67, 1,33, −1,33, 0]",
          "[0,5, 1, −1, 0]",
          "[0,33, 0,67, −0,67, 0]"
        ],
        "why": "RMS = √((9 + 36 + 36 + 0) / 4) = √20,25 = 4,5, en elk getal ÷ 4,5 geeft dezelfde richting op grootte 1."
      },
      {
        "q": "De loss van je model met 48 lagen verandert na een paar honderd stappen in fp16 in NaN. Wat is de waarschijnlijkste oorzaak?",
        "options": [
          "Het vocabulaire is te klein",
          "Activaties die laag na laag groeien tot ze overlopen, bijv. een ontbrekende of verkeerd geplaatste normalisatie",
          "Het causal mask laat tokens de toekomst zien"
        ],
        "why": "Groei stapelt zich op met de diepte; voorbij 65.504 wordt een fp16-waarde oneindig en daarna NaN. Normalisatie vóór elke sublaag voorkomt dat."
      }
    ]
  },
  "positions-rope": {
    "title": "Woordvolgorde: posities roteren",
    "summary": "Attention alleen kan \"dog bites man\" niet onderscheiden van \"man bites dog\"; RoPE draait elke query en key over een hoek bepaald door zijn positie, zodat scores afhangen van afstand.",
    "nodes": {
      "sa": {
        "label": "Zin A",
        "sub": "\"dog bites man\""
      },
      "sb": {
        "label": "Zin B",
        "sub": "\"man bites dog\""
      },
      "att": {
        "label": "Attention",
        "sub": "geen posities"
      },
      "same": {
        "label": "Resultaat",
        "sub": "zelfde score op elke afstand"
      },
      "k": {
        "label": "Key",
        "sub": "positie 2"
      },
      "q": {
        "label": "Query",
        "sub": "positie 7"
      },
      "rope": {
        "label": "RoPE",
        "sub": "draai: positie × 10°"
      },
      "dot": {
        "label": "Inproduct",
        "sub": "de attentionscore"
      }
    },
    "edges": {
      "k-r": "pos 2",
      "q-r": "pos 7",
      "r-d": "vergelijk"
    },
    "steps": [
      {
        "title": "Attention alleen negeert volgorde",
        "text": [
          "\"dog bites man\" en \"man bites dog\" gebruiken dezelfde drie tokenvectoren. Zonder posities is de score tussen twee tokens gelijk, of ze nu 1 of 2 woorden uit elkaar staan.",
          "Op zichzelf is attention <b>blind voor volgorde</b>: het vergelijkt inhoud, geen posities."
        ],
        "metrics": [
          {
            "label": "Betekenis",
            "value": "tegengesteld"
          },
          {
            "label": "Scores",
            "value": "gelijk op elke afstand"
          }
        ],
        "flows": [
          "dog, bites, man",
          "man, bites, dog",
          "zelfde"
        ]
      },
      {
        "title": "Draai elke vector op basis van zijn positie",
        "text": [
          "<b>RoPE</b> (rotary position embedding) splitst elke query en key van 128 getallen in 64 paren en behandelt elk paar als een pijl op een wijzerplaat.",
          "Het draait de pijl over positie × een hoek. Met een voorbeeldhoek van 10° per positie draait de key op positie 2 met 20° en de query op positie 7 met 70°."
        ],
        "subs": {
          "k": "positie 2: 20°",
          "q": "positie 7: 70°"
        },
        "metrics": [
          {
            "label": "Paren per head",
            "value": "64"
          },
          {
            "label": "Voorbeeldhoek",
            "value": "10° / positie"
          }
        ],
        "flows": [
          "draai 20°",
          "draai 70°"
        ]
      },
      {
        "title": "Alleen het verschil telt",
        "text": [
          "Het inproduct van twee pijlen hangt af van de hoek ertussen: 70° − 20° = 50°, oftewel (7 − 2) × 10°.",
          "De score ziet dus de <b>relatieve positie</b>, 5 tokens terug, niet de absolute."
        ],
        "subs": {
          "dot": "bepaald door 50°-verschil"
        },
        "flows": [
          "50° ertussen"
        ],
        "callout": "70° − 20° = 50° = 5 × 10°"
      },
      {
        "title": "Zelfde afstand, zelfde score",
        "text": [
          "Schuif beide tokens 100 plekken op, naar posities 102 en 107. Ze draaien 1.020° en 1.070°, nog steeds 50° uit elkaar, dus de score blijft <b>gelijk</b>.",
          "Een patroon geleerd als \"kijk 5 terug\" werkt overal in de context van 4.096 tokens."
        ],
        "subs": {
          "k": "pos 102: 1.020°",
          "q": "pos 107: 1.070°"
        },
        "labels": {
          "k-r": "pos 102",
          "q-r": "pos 107"
        },
        "metrics": [
          {
            "label": "Afstand",
            "value": "5 tokens"
          },
          {
            "label": "Score",
            "value": "onveranderd"
          }
        ],
        "flows": [
          "1.020°",
          "1.070°",
          "50° ertussen"
        ]
      },
      {
        "title": "64 wijzers op 64 snelheden",
        "text": [
          "In het echte model draait elk paar op zijn eigen <b>frequentie</b>. De snelste draait ongeveer 57° per positie en volgt het buurwoord; de traagste draait maar ongeveer 27° over alle 4.096 posities en volgt grote afstanden.",
          "RoPE voegt geen gewichten toe; het draait queries en keys, nooit values."
        ],
        "takeaway": "Roteer queries en keys op positie, en elke score weet hoe ver twee tokens uit elkaar staan.",
        "subs": {
          "rope": "64 paren, 64 snelheden"
        },
        "metrics": [
          {
            "label": "Snelste paar",
            "value": "57° / positie"
          },
          {
            "label": "Traagste paar",
            "value": "27° in 4.096"
          },
          {
            "label": "Extra gewichten",
            "value": "0"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Met RoPE kijkt een query op positie 30 naar een key op positie 25. Dezelfde twee tokens staan later op 1.030 en 1.025. Hoe verhouden de twee attentionscores zich?",
        "options": [
          "De latere is kleiner, omdat de posities groter zijn",
          "Ze zijn gelijk, omdat alleen de afstand van 5 tokens telt",
          "De latere is groter, omdat hij verder is gedraaid",
          "RoPE kan geen posities boven 1.024 aan"
        ],
        "why": "Beide vectoren draaien 1.000 × hoek extra, dus de hoek ertussen, en daarmee het inproduct, blijft gelijk."
      },
      {
        "q": "Wat verandert RoPE binnen attention?",
        "options": [
          "Het telt een geleerde positievector op bij elke token-embedding",
          "Het draait de queries en keys over een hoek bepaald door hun positie",
          "Het herschikt de tokens vóór attention"
        ],
        "why": "RoPE roteert alleen queries en keys; de values en embeddings blijven onaangeroerd, en het heeft zelf geen gewichten."
      }
    ]
  },
  "logits-to-next-token": {
    "title": "Van de laatste vector naar het volgende token",
    "summary": "De vector bij \" is\" wordt 32.000 scores, softmax maakt er kansen van, \" Paris\" krijgt 0,92 en wordt gekozen, toegevoegd, en de lus draait opnieuw.",
    "nodes": {
      "last": {
        "label": "Laatste vector",
        "sub": "\" is\" · blok 32"
      },
      "unemb": {
        "label": "Unembedding",
        "sub": "4.096 × 32.000"
      },
      "logits": {
        "label": "Logits",
        "sub": "32.000 scores"
      },
      "soft": {
        "label": "Softmax",
        "sub": "kansen, som 1"
      },
      "pick": {
        "label": "Kies",
        "sub": "één token"
      },
      "next": {
        "label": "Volgend token",
        "sub": "\" Paris\" · GPT-2-id 6342"
      }
    },
    "edges": {
      "g-s": "exp, deel",
      "n-l": "voeg toe, opnieuw"
    },
    "steps": [
      {
        "title": "Alleen de laatste positie voorspelt",
        "text": [
          "Ana's prompt \"The capital of France is\" heeft 5 tokens, en elk heeft een eigen stroom. Om te raden wat erna komt, gebruikt het model de stroom op de <b>laatste positie</b>, \" is\", na alle 32 blokken."
        ],
        "metrics": [
          {
            "label": "Prompttokens",
            "value": "5"
          },
          {
            "label": "Vector",
            "value": "4.096 getallen"
          }
        ]
      },
      {
        "title": "Eén score per vocabulairetoken",
        "text": [
          "De vector wordt nog één keer genormaliseerd en dan vermenigvuldigd met de unembedding-matrix, 4.096 × 32.000 = 131 miljoen gewichten. Eruit komt één score per token in het vocabulaire: een <b>logit</b>.",
          "Een hogere logit betekent \"past hier beter\". Logits kunnen elk getal zijn, ook negatief."
        ],
        "metrics": [
          {
            "label": "Vocabulaire",
            "value": "32.000"
          },
          {
            "label": "Matrix",
            "value": "131 mln gewichten"
          }
        ],
        "flows": [
          "4.096",
          "32.000 logits"
        ],
        "callout": "voorbeeld: \" Paris\" 12,0 · \" the\" 8,6 · \" a\" 8,2 · \" located\" 7,5"
      },
      {
        "title": "Softmax maakt kansen",
        "text": [
          "<b>Softmax</b> verheft e tot elke logit en deelt door het totaal, zodat alle 32.000 waarden positief zijn en optellen tot 1.",
          "Een verschil van 3,4 tussen \" Paris\" en \" the\" wordt een verhouding van e³·⁴ ≈ 30: 0,92 tegen 0,03 (afgerond)."
        ],
        "subs": {
          "soft": "\" Paris\" 0,92"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          },
          {
            "label": "Totaal",
            "value": "1,00"
          }
        ],
        "flows": [
          "kansen"
        ],
        "callout": "\" Paris\" 0,92 · \" the\" 0,03 · \" a\" 0,02 · \" located\" 0,01 · rest 0,02"
      },
      {
        "title": "Kies: neem de hoogste, of gooi de dobbelsteen",
        "text": [
          "Greedy decoding neemt altijd het hoogste token. <b>Sampling</b> trekt er willekeurig één op basis van kans: \" Paris\" 92 van de 100 keer, iets anders 8 keer.",
          "De FDE-cursus behandelt de <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/next-token-sampling\">samplingstrategieën</a> (top-k, top-p) uitgebreid."
        ],
        "subs": {
          "pick": "\" Paris\" 92 op 100"
        },
        "flows": [
          "\" Paris\"",
          "\" the\""
        ]
      },
      {
        "title": "Temperature vervormt de kansen",
        "text": [
          "Vóór softmax worden de logits gedeeld door de <b>temperature</b> T. Bij T = 0,5 verdubbelen de verschillen en stijgt \" Paris\" naar 0,998.",
          "Bij T = 2 halveren de verschillen: \" Paris\" daalt en buitenkansen winnen vaker. Lage T voor feiten en code, hogere T voor variatie."
        ],
        "subs": {
          "soft": "T = 0,5 → 0,998",
          "pick": "\" Paris\" 998 op 1.000"
        },
        "metrics": [
          {
            "label": "T = 1",
            "value": "0,92"
          },
          {
            "label": "T = 0,5",
            "value": "0,998"
          },
          {
            "label": "T = 2",
            "value": "lager"
          }
        ],
        "flows": [
          "÷ T",
          "\" Paris\""
        ]
      },
      {
        "title": "Voeg toe en draai opnieuw",
        "text": [
          "\" Paris\" (GPT-2-id 6342) wordt toegevoegd. De prompt is nu 6 tokens lang, en de hele stapel draait opnieuw om token 7 te kiezen.",
          "Eén token per volledige doorgang: die lus is <b>autoregressieve</b> generatie."
        ],
        "takeaway": "Laatste vector → 32.000 logits → softmax → kies er één → voeg toe → herhaal.",
        "subs": {
          "last": "nu 6 tokens",
          "soft": "kansen, som 1"
        },
        "metrics": [
          {
            "label": "Prompttokens",
            "value": "6"
          }
        ],
        "flows": [
          "\" Paris\"",
          "6 tokens"
        ]
      }
    ],
    "quiz": [
      {
        "q": "De logit van token A is 2,3 hoger dan die van token B (e²·³ ≈ 10). Hoe verhouden hun kansen zich bij temperature 1?",
        "options": [
          "A is ongeveer 2,3 keer zo waarschijnlijk als B",
          "A is ongeveer 10 keer zo waarschijnlijk als B",
          "De kans van A is 2,3 procentpunt hoger",
          "Dat valt niet te weten zonder de andere 31.998 logits"
        ],
        "why": "Softmax deelt beide door hetzelfde totaal, dus de verhouding van twee kansen is e verheven tot hun logitverschil, ongeacht de overige logits."
      },
      {
        "q": "Een code-aanvultool moet elke keer dezelfde, meest waarschijnlijke aanvulling geven. Welke instelling past?",
        "options": [
          "Temperature 2",
          "Temperature dicht bij 0 (of greedy decoding)",
          "Een groter vocabulaire"
        ],
        "why": "Lage temperature vergroot de verschillen tot het hoogste token vrijwel alle kans pakt; greedy decoding kiest het rechtstreeks."
      }
    ]
  }
});
