// Nederlands: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "web-data-cleaning": {
    "title": "Van het web naar trainingsdata",
    "summary": "Het lab crawlt 100 webpagina's en houdt er ongeveer 15 over: taal-, kwaliteits- en duplicaatfilters gooien het grootste deel van het web weg nog vóór er op één token wordt getraind.",
    "nodes": {
      "web": {
        "label": "Webcrawl",
        "sub": "100 pagina's"
      },
      "ext": {
        "label": "Extraheren",
        "sub": "HTML → tekst"
      },
      "lang": {
        "label": "Taal",
        "sub": "houd Engels"
      },
      "qual": {
        "label": "Kwaliteit",
        "sub": "regels + classifier"
      },
      "dedup": {
        "label": "Ontdubbelen",
        "sub": "bijna-kopieën eruit"
      },
      "pii": {
        "label": "Persoonsgegevens",
        "sub": "e-mails, IP's"
      },
      "tok": {
        "label": "Tokenizen",
        "sub": "tekst → id's"
      },
      "out": {
        "label": "Trainingsset",
        "sub": "15 pagina's over"
      },
      "bin": {
        "label": "Weggegooid",
        "sub": "0 pagina's"
      }
    },
    "edges": {
      "q-d": "30 pagina's"
    },
    "steps": [
      {
        "title": "Crawl, en strip daarna de HTML",
        "text": [
          "Het lab begint met een <b>webcrawl</b> zoals Common Crawl, miljarden pagina's opgeslagen als ruwe HTML. Volg er 100 (illustratieve getallen).",
          "Eerst wordt de tekst eruit gehaald: menu's, advertenties, scripts en footers worden weggesneden."
        ],
        "metrics": [
          {
            "label": "Pagina's",
            "value": "100"
          }
        ],
        "flows": [
          "100 pagina's"
        ]
      },
      {
        "title": "Houd de juiste talen over",
        "text": [
          "Een snelle <b>taalherkenner</b> labelt elke pagina. Voor een primair Engelstalig model zijn 45 van de 100 pagina's in andere talen en worden ze opzijgezet."
        ],
        "subs": {
          "lang": "55 Engels",
          "bin": "45 pagina's"
        },
        "metrics": [
          {
            "label": "Pagina's over",
            "value": "55"
          }
        ],
        "flows": [
          "100",
          "45 overig"
        ]
      },
      {
        "title": "Gooi de rommel weg",
        "text": [
          "Regels en een <b>kwaliteitsclassifier</b> verwijderen spam, woordenlijsten, kapotte tekst en pagina's die vooral uit standaardtekst bestaan. Nog eens 25 pagina's verdwijnen.",
          "FineWeb ontdekte dat deze stap een van de grootste hefbomen voor modelkwaliteit is."
        ],
        "subs": {
          "qual": "30 goede pagina's",
          "bin": "70 pagina's"
        },
        "metrics": [
          {
            "label": "Pagina's over",
            "value": "30"
          }
        ],
        "flows": [
          "55",
          "25 rommel"
        ]
      },
      {
        "title": "Verwijder de bijna-kopieën",
        "text": [
          "Hetzelfde artikel, dezelfde licentie of productpagina staat op duizenden sites. <b>Near-duplicate</b>-detectie (MinHash) bewaart één kopie. Hier is de helft van de 30 pagina's een kopie.",
          "Herhaalde tekst verspilt rekenkracht en wordt woord voor woord uit het hoofd geleerd."
        ],
        "subs": {
          "dedup": "15 unieke pagina's",
          "bin": "85 pagina's"
        },
        "metrics": [
          {
            "label": "Pagina's over",
            "value": "15"
          },
          {
            "label": "Weggegooid",
            "value": "85"
          }
        ],
        "flows": [
          "30",
          "15 kopieën"
        ]
      },
      {
        "title": "Maskeer persoonsgegevens",
        "text": [
          "Pagina's kunnen e-mail- en IP-adressen bevatten. Deze <b>PII</b> (personally identifiable information) worden vervangen door placeholders, zodat het model ze niet kan leren en herhalen."
        ],
        "flows": [
          "15"
        ],
        "callout": "ana@example.com → [EMAIL]"
      },
      {
        "title": "Tokenizen, op webschaal",
        "text": [
          "Tot slot wordt de tekst omgezet in token-id's. In het echt is dit <b>FineWeb</b>: 96 Common Crawl-snapshots gefilterd tot ongeveer 15 biljoen tokens, dezelfde orde van grootte als de ~15 biljoen van Llama 3."
        ],
        "takeaway": "Het grootste deel van het web wordt weggegooid. Wat overblijft is schoner, niet alleen kleiner.",
        "metrics": [
          {
            "label": "Bewaard",
            "value": "15 van 100"
          },
          {
            "label": "FineWeb",
            "value": "~15 T tokens"
          }
        ],
        "flows": [
          "tekst",
          "token-id's"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Eén kookrecept is in de crawl gekopieerd naar 2.000 websites. Waarom verwijder je alle kopieën op één na?",
        "options": [
          "Recepten zijn niet toegestaan in trainingsdata",
          "Het model zou er 2.000 keer rekenkracht aan besteden en het neigen woord voor woord uit het hoofd te leren",
          "Duplicaten maken de tokenizer trager"
        ],
        "why": "Ontdubbelen bespaart rekenkracht en vermindert memoriseren; dezelfde tekst één keer zien leert bijna net zoveel als 2.000 keer."
      },
      {
        "q": "Lab A traint op 2 biljoen ongefilterde tokens; lab B op 1 biljoen goed gefilterde tokens, met dezelfde rekenkracht. Welke scoort meestal beter?",
        "options": [
          "Lab A: meer data wint altijd",
          "Lab B: kwaliteitsfiltering verslaat meestal ruwe omvang",
          "Ze scoren gelijk"
        ],
        "why": "Datasets zoals FineWeb laten zien dat zorgvuldig filteren en ontdubbelen de benchmarkscores verhogen bij hetzelfde trainingsbudget."
      }
    ]
  },
  "next-token-loss": {
    "title": "De enige les: raad het volgende token",
    "summary": "Elk volgend token in \"The capital of France is Paris\" is een test, gescoord met −ln van de kans die het model eraan gaf: 4,6 bij 0,01 en 0,08 bij 0,92.",
    "nodes": {
      "text": {
        "label": "Trainingstekst",
        "sub": "\"The capital of France is Paris\""
      },
      "model": {
        "label": "7B-model",
        "sub": "in training"
      },
      "pred": {
        "label": "Zijn gok na \" is\"",
        "sub": "p(\" Paris\") = ?"
      },
      "loss": {
        "label": "Loss",
        "sub": "−ln p(juiste token)"
      },
      "all": {
        "label": "Eén tekst, 5 tests",
        "sub": "The→capital · capital→of · of→France · France→is · is→Paris"
      }
    },
    "edges": {
      "t-m": "leest",
      "m-p": "raadt",
      "p-l": "score",
      "l-m": "gradient"
    },
    "steps": [
      {
        "title": "Verberg het volgende woord, en raad",
        "text": [
          "Pre-training heeft één taak: <b>next-token prediction</b>. Het model leest \"The capital of France is\" en moet elk van de 32.000 tokens een kans geven voor wat erna komt.",
          "De tekst zelf bevat het antwoord: \" Paris\". Geen labels nodig."
        ],
        "metrics": [
          {
            "label": "Keuzes",
            "value": "32.000"
          },
          {
            "label": "Juiste antwoord",
            "value": "\" Paris\""
          }
        ],
        "flows": [
          "5 tokens",
          "32.000 kansen"
        ]
      },
      {
        "title": "In het begin: 0,01 voor het juiste antwoord",
        "text": [
          "Vroeg in de training geeft het model \" Paris\" maar 0,01. De <b>loss</b> is −ln van de kans op het juiste token: −ln 0,01 ≈ 4,6.",
          "Weinig kans op het juiste antwoord betekent een hoge loss."
        ],
        "subs": {
          "pred": "p(\" Paris\") = 0,01",
          "loss": "−ln 0,01 ≈ 4,6"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,01"
          },
          {
            "label": "Loss",
            "value": "4,6"
          }
        ],
        "flows": [
          "p = 0,01"
        ]
      },
      {
        "title": "Geef elk gewicht een zetje",
        "text": [
          "Backpropagation vindt de <b>gradient</b>: hoe elk van de 7 miljard gewichten moet bewegen om \" Paris\" iets waarschijnlijker te maken. Er wordt één kleine stap gezet.",
          "Elk gewicht beweegt een piepklein beetje; geen enkel gewicht \"bewaart\" het antwoord op zichzelf."
        ],
        "subs": {
          "model": "gewichten bijgesteld"
        },
        "flows": [
          "duw 7B gewichten"
        ]
      },
      {
        "title": "Later: 0,92, en een kleine loss",
        "text": [
          "Na veel van zulke <b>trainingsstappen</b> op veel teksten geeft het model \" Paris\" 0,92. Nu is de loss −ln 0,92 ≈ 0,08.",
          "De loss bereikt pas 0 als het model zeker en juist is, dus blijft het richting het juiste token duwen."
        ],
        "subs": {
          "pred": "p(\" Paris\") = 0,92",
          "loss": "−ln 0,92 ≈ 0,08",
          "model": "in training"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          },
          {
            "label": "Loss",
            "value": "0,08"
          }
        ],
        "flows": [
          "\" Paris\" 0,92",
          "p = 0,92"
        ]
      },
      {
        "title": "Elke positie is een test",
        "text": [
          "Dezelfde doorgang scoort elke positie tegelijk: 6 tokens leveren 5 gokken op, elk op dezelfde manier beoordeeld. Het causal mask voorkomt dat een gok zijn antwoord ziet.",
          "Dit is <b>self-supervised</b> leren: de tekst beoordeelt zichzelf."
        ],
        "metrics": [
          {
            "label": "Tests per doorgang",
            "value": "5"
          }
        ],
        "flows": [
          "6 tokens"
        ]
      },
      {
        "title": "Biljoenen kleine tests",
        "text": [
          "Het 7B-model van Llama 2 zag 2 biljoen tokens, dus grofweg 2 biljoen van zulke tests. De gemiddelde loss over een batch is de <b>trainingscurve</b> die het lab omlaag ziet gaan."
        ],
        "takeaway": "Pre-training is één vraag die biljoenen keren wordt gesteld: wat komt hierna?",
        "subs": {
          "loss": "batchgemiddelde"
        },
        "metrics": [
          {
            "label": "Geziene tokens",
            "value": "2 biljoen"
          },
          {
            "label": "Taak",
            "value": "volgend token"
          }
        ],
        "flows": [
          "batch",
          "update"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Het model geeft het juiste volgende token een kans van 0,5. Wat is de loss voor die positie (natuurlijke logaritme)?",
        "options": [
          "0,5",
          "ongeveer 0,69",
          "1,0",
          "ongeveer 4,6"
        ],
        "why": "Loss = −ln p(juist) = −ln 0,5 ≈ 0,69. Die is alleen 0 bij p = 1 en groeit snel als p daalt (4,6 bij 0,01)."
      },
      {
        "q": "Een trainingsdocument heeft 1.000 tokens. Hoeveel next-token-gokken beoordeelt één forward pass?",
        "options": [
          "1",
          "999",
          "1.000 × 1.000"
        ],
        "why": "Elke positie behalve de laatste voorspelt het token erna, allemaal parallel dankzij het causal mask."
      }
    ]
  },
  "scaling-laws": {
    "title": "Groter, meer data, meer rekenkracht",
    "summary": "De loss daalt voorspelbaar met grootte, data en rekenkracht: het lab plant een 7B-run vanuit kleine runs en ziet waarom Llama 2 op 2 biljoen tokens trainde in plaats van 140 miljard.",
    "nodes": {
      "small": {
        "label": "Kleine runs",
        "sub": "veel goedkoper"
      },
      "law": {
        "label": "Scaling law",
        "sub": "loss vs rekenkracht"
      },
      "big": {
        "label": "Grote run",
        "sub": "loss voorspeld"
      },
      "n": {
        "label": "Parameters N",
        "sub": "7 miljard"
      },
      "d": {
        "label": "Tokens D",
        "sub": "? tokens"
      },
      "c": {
        "label": "Rekenkracht",
        "sub": "6 × N × D FLOPs"
      },
      "rule": {
        "label": "Chinchilla-regel",
        "sub": "~20 tokens per parameter"
      }
    },
    "edges": {
      "s-l": "trek een lijn",
      "l-b": "voorspel",
      "c-b": "budget"
    },
    "steps": [
      {
        "title": "Kleine runs voorspellen de grote",
        "text": [
          "Voordat het miljoenen uitgeeft, traint het lab een reeks kleine modellen en zet hun eindloss uit tegen de gebruikte rekenkracht. De punten vallen op een vloeiende curve.",
          "Die curve is een <b>scaling law</b>: trek hem door, en je kent de loss van de grote run al voordat die begint."
        ],
        "metrics": [
          {
            "label": "Kosten kleine runs",
            "value": "veel lager"
          }
        ],
        "flows": [
          "losses",
          "voorspelling"
        ]
      },
      {
        "title": "Drie knoppen, één budget",
        "text": [
          "Trainen kost ongeveer 6 FLOPs per parameter per token: <b>rekenkracht</b> ≈ 6 × N × D. Een 7B-model op 2 biljoen tokens vereist 6 × 7×10⁹ × 2×10¹² = 8,4×10²² bewerkingen.",
          "Meer parameters of meer tokens verlagen beide de loss, en kosten beide rekenkracht."
        ],
        "subs": {
          "d": "2 biljoen"
        },
        "metrics": [
          {
            "label": "N",
            "value": "7 miljard"
          },
          {
            "label": "D",
            "value": "2 biljoen"
          },
          {
            "label": "Rekenkracht",
            "value": "8,4×10²² FLOPs"
          }
        ],
        "flows": [
          "7 B",
          "2 T",
          "8,4×10²² FLOPs"
        ]
      },
      {
        "title": "De compute-optimale balans",
        "text": [
          "Voor een vast budget vond DeepMinds Chinchilla-studie de laagste loss rond 20 trainingstokens per parameter. Die balans heet <b>compute-optimal</b>.",
          "Voor 7 miljard parameters: 7B × 20 = 140 miljard tokens."
        ],
        "subs": {
          "d": "140 B, optimaal"
        },
        "metrics": [
          {
            "label": "Tokens / parameter",
            "value": "20"
          },
          {
            "label": "Optimale D",
            "value": "140 B"
          }
        ],
        "callout": "7 B × 20 = 140 B tokens"
      },
      {
        "title": "Llama 2 trainde bewust 14× verder",
        "text": [
          "Llama 2 7B zag 2 biljoen tokens, ongeveer 14× het \"optimum\" van 140 miljard (≈ 286 per parameter). Trainen kost meer, maar het resultaat is een beter model bij dezelfde kleine omvang.",
          "Een klein model is goedkoop te draaien voor miljoenen gebruikers: <b>inferencekosten</b> wegen zwaarder dan trainingskosten."
        ],
        "subs": {
          "d": "2 T, 14× meer",
          "big": "Llama 2 7B"
        },
        "metrics": [
          {
            "label": "Optimaal",
            "value": "140 B"
          },
          {
            "label": "Llama 2",
            "value": "2 T"
          },
          {
            "label": "Verhouding",
            "value": "≈ 14×"
          }
        ],
        "flows": [
          "2 T",
          "betere 7B"
        ]
      },
      {
        "title": "Vloeiend, maar elke stap kost 10× meer",
        "text": [
          "De curve is een machtswet: elke 10× meer rekenkracht verlaagt de loss met ongeveer dezelfde fractie, dus elke winst is kleiner dan de vorige en kost 10× zoveel. Dat zijn <b>afnemende meeropbrengsten</b>, en daarom kosten frontier-runs duizenden GPU's wekenlang."
        ],
        "takeaway": "Loss is voorspelbaar uit N, D en rekenkracht, dus labs plannen grote runs vanuit kleine.",
        "subs": {
          "law": "machtswet"
        },
        "flows": [
          "10× rekenkracht",
          "kleinere winst"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Hoeveel tokens zijn volgens de regel van ~20 tokens per parameter ongeveer compute-optimal voor een 70B-model?",
        "options": [
          "140 miljard",
          "1,4 biljoen",
          "14 biljoen",
          "70 miljard"
        ],
        "why": "70 miljard × 20 = 1,4 biljoen tokens. (Chinchilla zelf was 70B getraind op 1,4 biljoen.)"
      },
      {
        "q": "Waarom zou een lab een 7B-model trainen op 2 biljoen tokens, ver voorbij de 140 miljard die compute-optimal is?",
        "options": [
          "Omdat de regel niet geldt voor kleine modellen",
          "Om een beter model te krijgen bij een formaat dat goedkoop te serveren blijft",
          "Omdat meer tokens trainen goedkoper maken"
        ],
        "why": "Compute-optimal minimaliseert alleen trainingskosten. Als miljoenen mensen het model gebruiken, verdient extra training op een klein model zich terug via goedkopere inference."
      }
    ]
  },
  "training-across-gpus": {
    "title": "Training verdelen over GPU's",
    "summary": "Het 7B-model trainen kost 112 GB en 8,4×10²² bewerkingen: te groot en te traag voor één GPU, dus het lab verdeelt de matrices, de lagen en de data over 1.024 GPU's.",
    "nodes": {
      "batch": {
        "label": "Trainingsdata",
        "sub": "2 biljoen tokens"
      },
      "one": {
        "label": "Eén H100",
        "sub": "80 GB geheugen"
      },
      "s1": {
        "label": "Server 1",
        "sub": "8 GPU's delen elke matrix"
      },
      "s2": {
        "label": "Server 2",
        "sub": "lagen 9–16"
      },
      "s3": {
        "label": "Server 3",
        "sub": "lagen 17–24"
      },
      "s4": {
        "label": "Server 4",
        "sub": "lagen 25–32"
      },
      "copies": {
        "label": "Kopieën 2–32",
        "sub": "zelfde model, andere data"
      },
      "ar": {
        "label": "Middel gradients",
        "sub": "all-reduce"
      }
    },
    "edges": {
      "4-a": "gradients",
      "c-a": "gradients"
    },
    "steps": [
      {
        "title": "Eén GPU: te klein, te traag",
        "text": [
          "Training kost ongeveer 16 bytes per parameter (gewichten, gradients, optimizer-state): 7B × 16 = 112 GB. Eén H100 heeft 80 GB, dus het model <b>past niet</b>.",
          "En 8,4×10²² bewerkingen tegen een aangenomen 400 biljoen per seconde (ongeveer 40% van de ~1.000 biljoen piek van de H100) zouden één GPU ongeveer 6,7 jaar kosten."
        ],
        "metrics": [
          {
            "label": "Nodig",
            "value": "112 GB"
          },
          {
            "label": "H100",
            "value": "80 GB"
          },
          {
            "label": "Eén GPU",
            "value": "≈ 6,7 jaar"
          }
        ],
        "flows": [
          "112 GB"
        ]
      },
      {
        "title": "Splits elke matrix: tensor parallel",
        "text": [
          "<b>Tensor parallelism</b> knipt elke gewichtenmatrix in 8 plakken, één per GPU in een server. Elke GPU berekent zijn plak en ze wisselen resultaten uit bij elke laag.",
          "Dat vraagt supersnelle verbindingen, dus het blijft binnen één server. Geheugen per GPU: 112 ÷ 8 = 14 GB."
        ],
        "subs": {
          "s1": "8 GPU's · 14 GB elk"
        },
        "metrics": [
          {
            "label": "GPU's",
            "value": "8"
          },
          {
            "label": "Per GPU",
            "value": "14 GB"
          }
        ],
        "flows": [
          "batch"
        ]
      },
      {
        "title": "Splits de lagen: pipeline parallel",
        "text": [
          "<b>Pipeline parallelism</b> geeft 8 van de 32 lagen aan elk van 4 servers. Een batch wordt opgeknipt in micro-batches die langs de lijn schuiven als een lopende band, zodat alle 4 bezig blijven.",
          "Elke GPU houdt nu 112 ÷ 32 = 3,5 GB aan state bij, waardoor er ruimte overblijft voor activaties."
        ],
        "subs": {
          "s1": "lagen 1–8"
        },
        "metrics": [
          {
            "label": "GPU's",
            "value": "4 × 8 = 32"
          },
          {
            "label": "Per GPU",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "micro-batch 1",
          "micro-batch 1",
          "micro-batch 2",
          "micro-batch 1"
        ]
      },
      {
        "title": "Kopieer het geheel: data parallel",
        "text": [
          "<b>Data parallelism</b> draait 32 kopieën van die 32-GPU-opstelling, elk op andere data. Na elke stap middelen ze hun gradients (een all-reduce), zodat elke kopie dezelfde update doet."
        ],
        "metrics": [
          {
            "label": "Kopieën",
            "value": "32"
          },
          {
            "label": "Zelfde update",
            "value": "alle kopieën"
          }
        ],
        "flows": [
          "gradients",
          "gradients"
        ]
      },
      {
        "title": "1.024 GPU's: dagen in plaats van jaren",
        "text": [
          "Samen is dat <b>3D parallelism</b>: 8 × 4 × 32 = 1.024 GPU's. Bij ideale schaling: 6,7 jaar ÷ 1.024 ≈ 2,4 dagen.",
          "Echte runs verliezen tijd aan communicatie en uitvallende GPU's. Frontier-modellen gebruiken duizenden GPU's wekenlang."
        ],
        "takeaway": "Splits de matrices binnen een server, de lagen over servers, en de data over kopieën.",
        "metrics": [
          {
            "label": "GPU's",
            "value": "1.024"
          },
          {
            "label": "Ideale tijd",
            "value": "≈ 2,4 dagen"
          }
        ],
        "flows": [
          "batch",
          "gradients",
          "gradients"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Welk type parallellisme heeft de snelste verbindingen nodig en blijft daarom binnen één server?",
        "options": [
          "Data parallelism",
          "Tensor parallelism",
          "Pipeline parallelism"
        ],
        "why": "Tensor-parallelle GPU's wisselen binnen elke laag deelresultaten uit, vele keren per stap; data-parallelle kopieën wisselen maar één keer per stap gradients uit."
      },
      {
        "q": "Wat wisselen de kopieën bij data parallelism na elke trainingsstap uit?",
        "options": [
          "Hun trainingsdata",
          "Hun gradients, die worden gemiddeld",
          "Niets: elke kopie traint zijn eigen model"
        ],
        "why": "Het middelen van de gradients (all-reduce) geeft elke kopie dezelfde update, zodat ze één identiek model blijven dat op meer data getraind is."
      }
    ]
  }
});
