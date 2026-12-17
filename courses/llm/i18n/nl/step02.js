// Nederlands: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "tokens-to-ids": {
    "title": "Tekst wordt token-id's",
    "summary": "Ana's prompt wordt geknipt in 5 bekende stukjes en omgeruild voor 5 getallen; een zeldzaam woord wordt juist in kleinere stukjes geknipt.",
    "nodes": {
      "ana": {
        "label": "Ana's prompt",
        "sub": "\"The capital of France is\""
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "knipt tekst in stukjes"
      },
      "pieces": {
        "label": "Tokens",
        "sub": "The · capital · of · France · is"
      },
      "vocab": {
        "label": "Vocabulaire",
        "sub": "elk stukje heeft een id"
      },
      "ids": {
        "label": "Token-id's",
        "sub": "464 · 3139 · 286 · 4881 · 318"
      },
      "bpe": {
        "label": "Hoe stukjes gekozen worden",
        "sub": "voeg steeds het vaakst voorkomende paar samen"
      }
    },
    "edges": {
      "a-t": "tekst",
      "t-p": "splits",
      "p-v": "zoek op",
      "v-i": "id's"
    },
    "steps": [
      {
        "title": "Een model kan geen letters lezen",
        "text": [
          "Het model doet alleen rekenwerk, dus Ana's 24 tekens moeten eerst getallen worden.",
          "De <b>tokenizer</b> doet dat. Die draait vóór en na het model, en zet tekst om in getallen en getallen weer terug in tekst."
        ],
        "metrics": [
          {
            "label": "Tekens",
            "value": "24"
          }
        ],
        "flows": [
          "tekst"
        ]
      },
      {
        "title": "Knippen in bekende stukjes",
        "text": [
          "De tokenizer knipt de tekst in stukjes die hij eerder heeft gezien. Elk stukje is een <b>token</b>.",
          "Veelvoorkomende woorden zijn één token, en de spatie vóór een woord hoort erbij: \" capital\", niet \"capital\". 24 tekens, 5 tokens."
        ],
        "metrics": [
          {
            "label": "Tokens",
            "value": "5"
          },
          {
            "label": "Tekens per token",
            "value": "≈ 4,8"
          }
        ],
        "flows": [
          "5 tokens"
        ],
        "callout": "\"The\" \" capital\" \" of\" \" France\" \" is\""
      },
      {
        "title": "Elk stukje heeft een id",
        "text": [
          "Een vaste lijst van elk stukje dat de tokenizer kent is het <b>vocabulaire</b>. De plek van elk stukje in die lijst is zijn id.",
          "In de lijst van 50.257 stukjes van GPT-2 is \" France\" nummer 4881. Ons 7B-model heeft een eigen lijst van 32.000, met andere id's."
        ],
        "takeaway": "Tekst → tokens → id's. Het model ziet alleen de id's.",
        "metrics": [
          {
            "label": "GPT-2-vocabulaire",
            "value": "50.257"
          },
          {
            "label": "7B-model",
            "value": "32.000"
          }
        ],
        "flows": [
          " France",
          "4881"
        ]
      },
      {
        "title": "Een zeldzaam woord splitst in stukjes",
        "text": [
          "Ana typt <em>counterintuitively</em>. Dat staat niet als één stukje in het vocabulaire van GPT-2, dus wordt het geknipt in bekende delen: counter · intuitive · ly, 3 tokens.",
          "Stukjes kleiner dan woorden zijn <b>subwords</b>. Elke tekst valt ermee te spellen, tot op losse bytes, dus geen enkel woord is ooit onbekend."
        ],
        "subs": {
          "ana": "\"counterintuitively\"",
          "pieces": "counter · intuitive · ly"
        },
        "metrics": [
          {
            "label": "Woorden",
            "value": "1"
          },
          {
            "label": "Tokens",
            "value": "3"
          }
        ],
        "flows": [
          "counterintuitively",
          "3 tokens"
        ]
      },
      {
        "title": "De stukjes zijn uit tekst geleerd",
        "text": [
          "Niemand heeft het vocabulaire geschreven. <b>Byte-pair encoding</b> begint bij losse bytes en voegt steeds het paar samen dat het vaakst voorkomt in grote hoeveelheden tekst, tot de lijst vol is.",
          "Veelvoorkomende woorden blijven heel; zeldzame blijven in stukjes. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/bpe-tokenization\">BPE stap voor stap</a>."
        ],
        "takeaway": "Veelvoorkomende tekst kost weinig tokens; zeldzame tekst kost er veel.",
        "subs": {
          "ana": "\"The capital of France is\"",
          "pieces": "The · capital · of · France · is",
          "vocab": "32.000 geleerde stukjes"
        },
        "flows": [
          "merges"
        ],
        "callout": "\"t\" + \"h\" → \"th\", dan \"th\" + \"e\" → \"the\" …"
      }
    ],
    "quiz": [
      {
        "q": "Een model heeft een context van 4.096 tokens. Hoeveel Engelse woorden passen daar ongeveer in?",
        "options": [
          "Precies 4.096",
          "Ongeveer 3.000, omdat gewone woorden één token zijn en zeldzamere meerdere tokens kosten",
          "Ongeveer 16.000, één per teken",
          "Dat hangt alleen af van het aantal zinnen"
        ],
        "why": "Limieten worden geteld in tokens, niet in woorden. Engels zit gemiddeld rond 0,75 woorden per token, dus 4.096 tokens is ongeveer 3.000 woorden."
      },
      {
        "q": "Een team stapt over op een model met een andere tokenizer en blijft de token-id's van het oude model sturen. Wat gebeurt er?",
        "options": [
          "Niets, id's zijn gestandaardiseerd tussen modellen",
          "De id's wijzen naar andere stukjes in het nieuwe vocabulaire, dus het model leest onzin",
          "Het nieuwe model zet ze automatisch om",
          "Alleen zeldzame woorden raken in de war"
        ],
        "why": "Elke tokenizer heeft zijn eigen vocabulaire en nummering. 4881 is \" France\" in GPT-2 en iets anders elders: stuur altijd tekst, of id's van de bijbehorende tokenizer."
      }
    ]
  },
  "embeddings-meaning-as-direction": {
    "title": "Elk id wordt een vector",
    "summary": "Token-id 4881 (\" France\" in de nummering van GPT-2) kiest één rij van 4.096 getallen. Op een 2D-schets liggen vergelijkbare woorden dicht bij elkaar en is de stap van man naar woman gelijk aan die van king naar queen.",
    "nodes": {
      "id": {
        "label": "Token-id",
        "sub": "GPT-2-id 4881 = \" France\""
      },
      "table": {
        "label": "Embeddingtabel",
        "sub": "32.000 rijen × 4.096"
      },
      "france": {
        "label": "France",
        "sub": "rij 4881"
      },
      "italy": {
        "label": "Italy",
        "sub": "dicht bij France"
      },
      "man": {
        "label": "man",
        "sub": "(1, 1)"
      },
      "woman": {
        "label": "woman",
        "sub": "(1, 3)"
      },
      "king": {
        "label": "king",
        "sub": "(5, 1)"
      },
      "queen": {
        "label": "queen",
        "sub": "(5, 3)"
      }
    },
    "edges": {
      "i-t": "rij 4881",
      "t-f": "vector",
      "f-i": "dichtbij",
      "m-w": "+ (0, 2)",
      "k-q": "+ (0, 2)"
    },
    "groups": {
      "map": "2D-schets van de vectorruimte"
    },
    "steps": [
      {
        "title": "Een id kiest een rij",
        "text": [
          "Het model houdt een tabel bij met één rij per vocabulairetoken: 32.000 rijen van 4.096 getallen. Id 4881 (\" France\" in de nummering van GPT-2, hier als label gebruikt) kiest rij 4881.",
          "Die rij is de <b>embedding</b> van het token, een vector: een lijst getallen die je ook als een punt in de ruimte kunt zien."
        ],
        "metrics": [
          {
            "label": "Tabel",
            "value": "32.000 × 4.096"
          },
          {
            "label": "Getallen",
            "value": "≈ 131 miljoen"
          }
        ],
        "flows": [
          "4881",
          "4.096 getallen"
        ],
        "callout": "rij 4881: 0,012, −0,31, 0,27, … (4.096)"
      },
      {
        "title": "Woorden met vergelijkbaar gebruik liggen dichtbij",
        "text": [
          "Druk 4.096 dimensies plat tot een 2D-schets en France landt pal naast Italy: beide komen in dezelfde soort zinnen voor.",
          "Nabijheid wordt gemeten met de hoek tussen vectoren, <b>cosine similarity</b>. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/embeddings-cosine-similarity\">Meer over cosinus</a>."
        ],
        "metrics": [
          {
            "label": "France · Italy",
            "value": "dichtbij"
          }
        ],
        "flows": [
          "vergelijkbaar"
        ]
      },
      {
        "title": "Een verplaatsing kan iets betekenen",
        "text": [
          "In deze schets ligt man op (1, 1) en woman op (1, 3). De stap ertussen, (0, 2), is een <b>richting</b>.",
          "Richtingen in de ruimte kunnen voor ideeën staan: hier grofweg \"mannelijk → vrouwelijk\"."
        ],
        "metrics": [
          {
            "label": "man → woman",
            "value": "+ (0, 2)"
          }
        ],
        "flows": [
          "+ (0, 2)"
        ]
      },
      {
        "title": "Dezelfde stap werkt ook elders",
        "text": [
          "King ligt op (5, 1). Tel dezelfde (0, 2) erbij op en je landt op (5, 3): queen.",
          "Dus king − man + woman ≈ queen. Deze <b>vectorrekening</b> werkt in echte modellen maar grofweg, maar laat zien dat betekenis als geometrie wordt opgeslagen."
        ],
        "takeaway": "Vergelijkbare betekenis → nabije punten; een relatie → een richting.",
        "flows": [
          "+ (0, 2)",
          "+ (0, 2)"
        ],
        "callout": "(5,1) − (1,1) + (1,3) = (5,3)"
      },
      {
        "title": "Niemand heeft deze punten neergezet",
        "text": [
          "De tabel begint met willekeurige getallen. Training geeft elke rij zetjes, net als elk ander gewicht, tot tokens uit vergelijkbare contexten vergelijkbare vectoren krijgen.",
          "Embeddings worden dus <b>geleerd</b>: 131 miljoen van de 7 miljard parameters van ons model leven in deze ene tabel."
        ],
        "takeaway": "Een embedding is een geleerde rij getallen; de positie draagt betekenis.",
        "subs": {
          "table": "geleerd tijdens training"
        },
        "metrics": [
          {
            "label": "Tabel",
            "value": "≈ 131 mln parameters"
          },
          {
            "label": "Deel van 7B",
            "value": "≈ 2%"
          }
        ],
        "flows": [
          "4881",
          "geleerde rij"
        ]
      }
    ],
    "quiz": [
      {
        "q": "In de embeddingruimte van een model liggen \"Monday\" en \"Tuesday\" heel dicht bij elkaar. Waarom?",
        "options": [
          "Iemand heeft de dagen van de week met de hand gegroepeerd",
          "Ze komen in heel vergelijkbare contexten voor in de trainingstekst",
          "Hun token-id's liggen naast elkaar",
          "Ze hebben evenveel letters"
        ],
        "why": "Embeddings worden geleerd uit gebruik. Woorden die dezelfde plekken in zinnen invullen, worden naar vergelijkbare vectoren geduwd."
      },
      {
        "q": "Een model heeft een vocabulaire van 50.000 tokens en vectoren van 1.024 getallen. Hoe groot is de embeddingtabel?",
        "options": [
          "51.024 getallen",
          "Ongeveer 51 miljoen getallen",
          "Ongeveer 1 miljard getallen",
          "1.024 getallen"
        ],
        "why": "Eén rij per token, één kolom per dimensie: 50.000 × 1.024 = 51.200.000 ≈ 51 miljoen getallen."
      }
    ]
  },
  "why-rnns-forget": {
    "title": "Waarom één woord per keer lezen faalde",
    "summary": "Een ouder model leest een zin van 20 woorden woord voor woord en is het onderwerp vergeten tegen de tijd dat het bij het werkwoord komt.",
    "nodes": {
      "w2": {
        "label": "Woord 2",
        "sub": "\"keys\""
      },
      "m2": {
        "label": "Geheugen 2",
        "sub": "keys: 100%"
      },
      "m10": {
        "label": "Geheugen 10",
        "sub": "keys: ?"
      },
      "m19": {
        "label": "Geheugen 19",
        "sub": "keys: ?"
      },
      "verb": {
        "label": "Woord 20",
        "sub": "\"are\" of \"is\"?"
      },
      "sent": {
        "label": "De zin",
        "sub": "The keys that Ana left on the table by the window in her aunt's big old house last winter ___"
      }
    },
    "edges": {
      "w-m": "schrijf",
      "m2-10": "8 woorden",
      "m10-19": "9 woorden",
      "m19-v": "raad",
      "att": "kijk terug"
    },
    "steps": [
      {
        "title": "Het werkwoord hangt af van woord 2",
        "text": [
          "Om woord 20 goed te schrijven, moet een model woord 2 onthouden: \"keys\" is meervoud, dus het werkwoord is \"are\", niet \"is\".",
          "Een verband tussen woorden ver uit elkaar is een <b>long-range dependency</b>. Taal zit er vol mee."
        ],
        "metrics": [
          {
            "label": "Afstand",
            "value": "18 woorden"
          }
        ]
      },
      {
        "title": "Eén woord tegelijk, één geheugen",
        "text": [
          "Een recurrent netwerk (RNN) leest woord 1, dan woord 2, dan woord 3, en werkt na elk woord één geheugen van vaste grootte bij. Dat geheugen is de <b>hidden state</b>.",
          "\"keys\" wordt bij woord 2 sterk opgeslagen."
        ],
        "metrics": [
          {
            "label": "\"keys\" in geheugen",
            "value": "100%"
          }
        ],
        "flows": [
          "keys",
          "geheugen"
        ]
      },
      {
        "title": "Elk nieuw woord overschrijft een beetje",
        "text": [
          "Het geheugen blijft even groot ongeacht de zinslengte, dus elk nieuw woord verdringt oude inhoud. Stel dat 80% elk woord overleeft (een voorbeeldgetal): na 8 woorden is nog 0,8⁸ ≈ 17% van \"keys\" over.",
          "Varianten met poorten, <b>LSTM's</b>, bewaren meer, maar lange teksten vervagen nog steeds."
        ],
        "subs": {
          "m10": "keys: 17%"
        },
        "metrics": [
          {
            "label": "\"keys\" in geheugen",
            "value": "17%"
          }
        ],
        "flows": [
          "× 0,8 per woord"
        ]
      },
      {
        "title": "Bij woord 20 is het onderwerp weg",
        "text": [
          "Na 17 updates is nog maar 0,8¹⁷ ≈ 2% over. De dichtstbijzijnde zelfstandige naamwoorden zijn \"house\" en \"winter\", dus het model schrijft \"is\". Fout.",
          "Trainen lost dit moeilijk op: de schuld die 18 stappen terugstroomt krimpt op dezelfde manier, de <b>vanishing gradient</b>."
        ],
        "subs": {
          "m19": "keys: 2%",
          "verb": "\"is\" (fout)"
        },
        "metrics": [
          {
            "label": "\"keys\" in geheugen",
            "value": "≈ 2%"
          }
        ],
        "flows": [
          "vervaagt",
          "\"is\""
        ]
      },
      {
        "title": "En het is traag",
        "text": [
          "Woord 20 kan pas beginnen als woord 19 klaar is. Een zin van 20 woorden betekent 20 stappen na elkaar, en een tekst van 4.096 tokens betekent 4.096 stappen.",
          "Dit <b>sequentiële</b> werk laat een GPU, gebouwd om duizenden dingen tegelijk te doen, grotendeels stilzitten."
        ],
        "metrics": [
          {
            "label": "Stappen op een rij",
            "value": "20"
          },
          {
            "label": "Tegelijkertijd",
            "value": "1"
          }
        ],
        "flows": [
          "3…10",
          "11…19",
          "20"
        ]
      },
      {
        "title": "De oplossing: kijk direct terug",
        "text": [
          "Wat als woord 20 rechtstreeks naar elk eerder woord kon kijken in plaats van naar een vervaagde samenvatting? Dat is <b>attention</b>: \"are\" vindt \"keys\" in één sprong.",
          "Elke positie kan dat tegelijk doen, wat perfect past bij GPU's. De volgende stap van de cursus gaat er helemaal over."
        ],
        "takeaway": "Eén doorlopend geheugen vervaagt en werkt op een rij; attention kijkt direct en parallel terug.",
        "subs": {
          "verb": "\"are\" (goed)"
        },
        "metrics": [
          {
            "label": "Sprongen naar woord 2",
            "value": "1"
          },
          {
            "label": "Parallel",
            "value": "alle 20"
          }
        ],
        "flows": [
          "kijk terug"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een RNN moet een contract van 2.000 woorden samenvatten. Welk deel gaat het waarschijnlijk het snelst fout doen?",
        "options": [
          "De laatste alinea",
          "Details van de eerste pagina's, tegen de tijd dat het bij het einde is",
          "Niets: het geheugen groeit mee met de tekst",
          "Alleen de getallen"
        ],
        "why": "Het geheugen heeft een vaste grootte en wordt woord voor woord overschreven, waardoor vroege details tegen het einde het sterkst vervagen."
      },
      {
        "q": "Waarom waren RNN's naast het vergeten ook moeilijk te trainen op enorme datasets?",
        "options": [
          "Ze hebben gelabelde data nodig",
          "Elk woord wacht op het vorige, dus het werk kan niet over de vele kernen van een GPU worden verdeeld",
          "Ze kunnen geen gradients gebruiken",
          "Ze werken alleen op korte woorden"
        ],
        "why": "Sequentiële stappen kunnen niet tegelijk draaien. Attention verwerkt alle posities parallel, en daarom konden transformers schalen."
      }
    ]
  }
});
