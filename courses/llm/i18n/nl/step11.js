// Nederlands: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "memory-math": {
    "title": "Geheugenrekenen: waarom GPU's wachten",
    "summary": "Ana chat met een 7B-model op één H100: elk token leest alle 14 GB aan gewichten uit het geheugen, dus één gebruiker krijgt hooguit ~240 tokens/s, en gebruikers batchen deelt die leesactie.",
    "nodes": {
      "hbm": {
        "label": "GPU-geheugen",
        "sub": "80 GB · 14 GB gewichten",
        "tag": "HBM"
      },
      "cores": {
        "label": "GPU-kernen",
        "sub": "doen het rekenwerk"
      },
      "ana": {
        "label": "Ana",
        "sub": "wacht op elk token"
      },
      "others": {
        "label": "15 extra gebruikers",
        "sub": "chatten tegelijk"
      }
    },
    "edges": {
      "h-c": "3,35 TB/s",
      "c-a": "token",
      "c-o": "15 tokens"
    },
    "steps": [
      {
        "title": "Het model woont in het GPU-geheugen",
        "text": [
          "Ana chat met het 7B-model dat op één H100 draait. De 7 miljard gewichten, elk 2 bytes, vullen 14 GB van de 80 GB van de GPU.",
          "Dat snelle geheugen naast de chip is <b>HBM</b> (high-bandwidth memory). De kernen kunnen alleen rekenen op wat HBM ze toestuurt."
        ],
        "metrics": [
          {
            "label": "Gewichten",
            "value": "14 GB"
          },
          {
            "label": "GPU-geheugen",
            "value": "80 GB"
          }
        ]
      },
      {
        "title": "Elk token leest elk gewicht",
        "text": [
          "Om één token te produceren draaien alle 32 lagen, dus alle 14 GB aan gewichten moeten één keer naar de kernen reizen.",
          "De <b>geheugenbandbreedte</b> van de H100 is 3,35 TB/s. 14 GB ÷ 3,35 TB/s ≈ 4,2 ms, alleen al om de getallen te verplaatsen."
        ],
        "metrics": [
          {
            "label": "Bandbreedte",
            "value": "3,35 TB/s"
          },
          {
            "label": "Leestijd",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "14 GB"
        ]
      },
      {
        "title": "Het rekenwerk is het snelle deel",
        "text": [
          "Het rekenwerk is ongeveer 2 bewerkingen per gewicht: 14 miljard per token. Bij grofweg 1.000 biljoen bewerkingen per seconde duurt dat ongeveer 0,014 ms.",
          "De kernen zitten dus meer dan 99% van de tijd te wachten op data. Generatie is <b>memory-bound</b>."
        ],
        "takeaway": "Voor één gebruiker kost gewichten verplaatsen ~300× meer tijd dan het rekenwerk.",
        "subs": {
          "cores": "wachtend, inactief"
        },
        "metrics": [
          {
            "label": "Rekenwerk",
            "value": "≈ 0,014 ms"
          },
          {
            "label": "Geheugen",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "nog aan het laden…"
        ]
      },
      {
        "title": "Een snelheidslimiet voor één gebruiker",
        "text": [
          "Eén token per 4,2 ms betekent hooguit ongeveer 240 tokens per seconde voor Ana, hoe snel de kernen ook zijn.",
          "Deze fase token voor token heet <b>decode</b>. Echte servers zitten onder die limiet, maar de limiet wordt bepaald door bandbreedte ÷ modelgrootte."
        ],
        "subs": {
          "cores": "doen het rekenwerk",
          "ana": "≤ 240 tokens/s"
        },
        "metrics": [
          {
            "label": "Per token",
            "value": "≈ 4,2 ms"
          },
          {
            "label": "Max snelheid",
            "value": "≈ 240 tok/s"
          }
        ],
        "flows": [
          "14 GB",
          "1 token"
        ]
      },
      {
        "title": "Batching deelt de leesactie",
        "text": [
          "Bedien 16 gebruikers tegelijk: de gewichten worden één keer gelezen en dan gebruikt voor 16 tokens. Het rekenwerk groeit naar ongeveer 0,22 ms, nog steeds ver onder 4,2 ms.",
          "Met <b>batching</b> houdt elke gebruiker ~240 tokens/s en maakt de GPU samen ongeveer 3.800 tokens/s. Zie <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/kv-cache-continuous-batching\">KV-cache en continuous batching</a>."
        ],
        "takeaway": "Eén keer gewichten lezen, veel tokens: daarom batchen servers.",
        "subs": {
          "cores": "bezig voor 16 gebruikers"
        },
        "metrics": [
          {
            "label": "Gebruikers",
            "value": "16"
          },
          {
            "label": "Totaal",
            "value": "≈ 3.800 tok/s"
          }
        ],
        "flows": [
          "14 GB, één keer",
          "1 token",
          "15 tokens"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Hetzelfde 7B-model wordt verkleind naar 4 bits per gewicht (3,5 GB) op dezelfde H100. Hoe lang duurt één token ongeveer voor één gebruiker?",
        "options": [
          "≈ 4,2 ms",
          "≈ 1 ms",
          "≈ 17 ms",
          "≈ 0,01 ms"
        ],
        "why": "Decodetijd ≈ gelezen bytes ÷ bandbreedte: 3,5 GB ÷ 3,35 TB/s ≈ 1 ms, dus tot ~950 tokens/s."
      },
      {
        "q": "Een team koopt een GPU met dubbele rekenkracht maar dezelfde geheugenbandbreedte. Wat gebeurt er met de tokens per seconde van één gebruiker?",
        "options": [
          "Het verdubbelt ongeveer",
          "Het verandert nauwelijks",
          "Het halveert"
        ],
        "why": "Decode voor één gebruiker is memory-bound: de kernen wachten al op gewichten, dus sneller rekenen helpt niet."
      }
    ]
  },
  "quantization-int8-int4": {
    "title": "Minder bits per gewicht",
    "summary": "Eén rij gewichten van het 7B-model wordt afgerond naar 8 en dan 4 bits: het model krimpt van 14 GB naar 7 GB naar 3,5 GB, tot één uitschieter de afronding verpest.",
    "nodes": {
      "row": {
        "label": "16-bits gewichten",
        "sub": "0,12 · −0,53 · 0,98 · −0,06"
      },
      "scale": {
        "label": "Schaal",
        "sub": "0,98 ÷ 127 ≈ 0,0077"
      },
      "q8": {
        "label": "8-bits integers",
        "sub": "16 · −69 · 127 · −8"
      },
      "rebuilt": {
        "label": "Herstelde gewichten",
        "sub": "0,123 · −0,532 · 0,980 · −0,062"
      },
      "q4": {
        "label": "4-bits integers",
        "sub": "1 · −4 · 7 · 0"
      },
      "fix": {
        "label": "Oplossingen",
        "sub": "kleine groepen · GPTQ · AWQ"
      }
    },
    "edges": {
      "r-s": "÷ schaal",
      "s-8": "rond af",
      "8-r": "× schaal",
      "s-4": "rond af",
      "4-r": "× schaal"
    },
    "steps": [
      {
        "title": "Elk gewicht is nu 16 bits",
        "text": [
          "Hier zijn 4 van de 7 miljard gewichten in het 7B-model. Elk wordt opgeslagen in 16 bits (2 bytes), dus het model is 14 GB.",
          "Het aantal bits per gewicht is de <b>precisie</b>. Minder bits: een kleiner bestand, en minder bytes om per token te lezen."
        ],
        "metrics": [
          {
            "label": "Bits per gewicht",
            "value": "16"
          },
          {
            "label": "Modelgrootte",
            "value": "14 GB"
          }
        ]
      },
      {
        "title": "Zet ze op 8-bits niveaus",
        "text": [
          "8 bits geven 256 niveaus; we gebruiken −127 tot 127. Kies een <b>schaal</b> zodat het grootste gewicht op 127 landt: 0,98 ÷ 127 ≈ 0,0077.",
          "Deel elk gewicht door de schaal en rond af: 16, −69, 127, −8. Sla die gehele getallen plus die ene schaal op."
        ],
        "metrics": [
          {
            "label": "Niveaus",
            "value": "256"
          },
          {
            "label": "Schaal",
            "value": "0,0077"
          }
        ],
        "flows": [
          "0,12 ÷ 0,0077",
          "15,6 → 16"
        ]
      },
      {
        "title": "Vermenigvuldig terug tijdens het rekenen",
        "text": [
          "Tijdens het draaien vermenigvuldig je elk geheel getal weer met de schaal om te <b>dekwantiseren</b>: 0,123, −0,532, 0,980, −0,062. Elke fout is kleiner dan 0,004.",
          "Het model neemt nu 7 GB in en antwoordt vrijwel precies zoals eerst."
        ],
        "metrics": [
          {
            "label": "Max fout",
            "value": "< 0,004"
          },
          {
            "label": "Modelgrootte",
            "value": "7 GB"
          }
        ],
        "flows": [
          "16 × 0,0077"
        ]
      },
      {
        "title": "Omlaag naar 4 bits",
        "text": [
          "<b>4-bit</b> heeft maar 16 niveaus (−8 tot 7). Schaal = 0,98 ÷ 7 = 0,14, en de rij wordt 1, −4, 7, 0.",
          "Hersteld: 0,14, −0,56, 0,98, 0. Fouten groeien tot 0,06, maar het model is 3,5 GB en verliest meestal maar weinig nauwkeurigheid."
        ],
        "subs": {
          "scale": "0,98 ÷ 7 = 0,14",
          "rebuilt": "0,14 · −0,56 · 0,98 · 0"
        },
        "metrics": [
          {
            "label": "Niveaus",
            "value": "16"
          },
          {
            "label": "Max fout",
            "value": "0,06"
          },
          {
            "label": "Modelgrootte",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "÷ 0,14, rond af",
          "× 0,14"
        ]
      },
      {
        "title": "Eén uitschieter verpest de rij",
        "text": [
          "Stel nu dat het derde gewicht 9,8 is, tien keer zo groot als eerst. Echte modellen hebben een paar van zulke <b>uitschieters</b> (outliers), en die doen ertoe.",
          "De schaal springt naar 9,8 ÷ 7 = 1,4, en 0,12, −0,53 en −0,06 ronden allemaal af naar 0. Drie gewichten zijn simpelweg verdwenen."
        ],
        "takeaway": "Eén groot gewicht bepaalt de schaal, en kleine gewichten ronden af naar nul.",
        "subs": {
          "row": "0,12 · −0,53 · 9,8 · −0,06",
          "scale": "9,8 ÷ 7 = 1,4",
          "q4": "0 · 0 · 7 · 0",
          "rebuilt": "0 · 0 · 9,8 · 0"
        },
        "metrics": [
          {
            "label": "Schaal",
            "value": "1,4"
          },
          {
            "label": "Gewichten kwijt",
            "value": "3 van 4"
          }
        ],
        "flows": [
          "9,8!",
          "0 · 0 · 7 · 0"
        ]
      },
      {
        "title": "Omgaan met uitschieters",
        "text": [
          "Oplossingen: geef elke kleine groep gewichten (zeg 128) een eigen schaal, zodat een uitschieter alleen zijn eigen groep aantast.",
          "Methoden zoals <b>GPTQ</b> en AWQ gaan verder: ze beschermen de belangrijkste gewichten en corrigeren afrondfouten onderweg. Schalen per groep zijn hoe de 4-bits formaten van llama.cpp werken."
        ],
        "takeaway": "Halve bits, half geheugen, halve leestijd per token.",
        "subs": {
          "row": "0,12 · −0,53 · 0,98 · −0,06",
          "scale": "één per 128 gewichten",
          "q4": "1 · −4 · 7 · 0",
          "rebuilt": "0,14 · −0,56 · 0,98 · 0"
        },
        "metrics": [
          {
            "label": "16-bit",
            "value": "14 GB"
          },
          {
            "label": "8-bit",
            "value": "7 GB"
          },
          {
            "label": "4-bit",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "groepsschaal"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een 13B-model wordt opgeslagen in 16 bits. Hoeveel geheugen hebben de gewichten ongeveer nodig bij 4 bits?",
        "options": [
          "26 GB",
          "13 GB",
          "6,5 GB",
          "3,25 GB"
        ],
        "why": "13 miljard × 0,5 bytes = 6,5 GB. Bij 16 bits is het 26 GB, bij 8 bits 13 GB."
      },
      {
        "q": "Een groep gewichten wordt gekwantiseerd naar 4 bits en bijna allemaal worden ze 0. Wat is de waarschijnlijkste oorzaak?",
        "options": [
          "De gewichten waren al allemaal nul",
          "Eén heel groot gewicht bepaalde de schaal, zodat de kleine naar nul afrondden",
          "4 bits kunnen alleen nul en één opslaan"
        ],
        "why": "De schaal volgt de grootste absolute waarde. Een uitschieter maakt elke stap zo grof dat gewone gewichten verdwijnen; kleinere groepen of outlier-bewuste methoden lossen dat op."
      }
    ]
  },
  "speculative-decoding": {
    "title": "Een klein model schetst, het grote controleert",
    "summary": "Een piepklein draftmodel raadt 4 tokens van Ana's antwoord; het 7B-model checkt alle 4 in één doorgang, houdt er 3 en verbetert de 4e: 4 tokens in 5,4 ms in plaats van 16,8 ms.",
    "nodes": {
      "draft": {
        "label": "Draftmodel",
        "sub": "0,5B · 0,3 ms per token"
      },
      "big": {
        "label": "7B-model",
        "sub": "14 GB · 4,2 ms per pass"
      },
      "guess": {
        "label": "Draftgok",
        "sub": "Paris · . · It · has"
      },
      "check": {
        "label": "Check",
        "sub": "één pass, 4 posities"
      },
      "out": {
        "label": "Ana's antwoord",
        "sub": "…France is"
      }
    },
    "edges": {
      "b-o": "1 token",
      "g-b": "alle 4 tegelijk",
      "b-c": "vergelijk",
      "c-o": "bewaar"
    },
    "steps": [
      {
        "title": "Eén trage doorgang per token",
        "text": [
          "Ana's antwoord wordt geschreven door het 7B-model. Elke doorgang leest alle 14 GB aan gewichten en levert één token op: ongeveer 4,2 ms.",
          "Deze lus token na token is <b>autoregressieve decoding</b>. Vier tokens kosten 4 doorgangen: 16,8 ms."
        ],
        "metrics": [
          {
            "label": "Per token",
            "value": "4,2 ms"
          },
          {
            "label": "4 tokens",
            "value": "16,8 ms"
          }
        ],
        "flows": [
          "Paris"
        ]
      },
      {
        "title": "Een piepklein model raadt vooruit",
        "text": [
          "Een <b>draftmodel</b>, hier 0,5B parameters (1 GB), rent vooruit en raadt de volgende 4 tokens: \" Paris\", \".\", \" It\", \" has\".",
          "Het is veel minder slim, maar 14 keer kleiner: 4 gokken kosten ongeveer 1,2 ms."
        ],
        "metrics": [
          {
            "label": "Drafttijd",
            "value": "4 × 0,3 = 1,2 ms"
          }
        ],
        "flows": [
          "Paris . It has"
        ]
      },
      {
        "title": "Het grote model checkt alle 4 tegelijk",
        "text": [
          "Het 7B-model leest de 4 gokken in één enkele doorgang en berekent op elke positie welk token het zelf gekozen zou hebben.",
          "Decoding is memory-bound, dus 4 posities checken kost ongeveer dezelfde 4,2 ms als 1 maken. Dit is <b>verificatie</b>."
        ],
        "metrics": [
          {
            "label": "Grote passes",
            "value": "1"
          },
          {
            "label": "Tijd",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "4 tokens",
          "Paris . It is"
        ]
      },
      {
        "title": "Bewaar waar beide het over eens zijn",
        "text": [
          "De modellen zijn het eens over \" Paris\", \".\" en \" It\". Op de 4e positie wil het 7B-model \" is\", niet \" has\".",
          "Bewaar het <b>geaccepteerde voorvoegsel</b> (3 tokens), gooi \" has\" weg en voeg het eigen \" is\" van het 7B-model toe. Die doorgang leverde 4 tokens op."
        ],
        "subs": {
          "check": "✓ ✓ ✓ ✗ → \" is\"",
          "out": "…France is Paris. It is"
        },
        "metrics": [
          {
            "label": "Geaccepteerd",
            "value": "3 van 4"
          },
          {
            "label": "Gewonnen tokens",
            "value": "4"
          }
        ],
        "flows": [
          "Paris . It is"
        ]
      },
      {
        "title": "Zelfde antwoord, drie keer sneller",
        "text": [
          "4 tokens kostten 1,2 + 4,2 = 5,4 ms in plaats van 16,8 ms, ongeveer 3× sneller. Elk bewaard token is er één dat het 7B-model koos, dus de tekst is gelijk aan zonder draft (bij sampling: dezelfde kansverdeling).",
          "Dit is <b>speculative decoding</b>. Het loont als de draft goed raadt; foute gokken verspillen alleen de kleine kosten van de draft."
        ],
        "takeaway": "Raad goedkoop, verifieer in één grote doorgang, bewaar het gedeelte waarover ze het eens zijn.",
        "metrics": [
          {
            "label": "Voorheen",
            "value": "16,8 ms"
          },
          {
            "label": "Daarna",
            "value": "5,4 ms"
          },
          {
            "label": "Versnelling",
            "value": "≈ 3×"
          }
        ],
        "flows": [
          "raad",
          "check",
          "vergelijk",
          "+4 tokens"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Het draftmodel zit er bijna elke keer al bij het allereerste token naast. Wat gebeurt er?",
        "options": [
          "De output wordt slechter, omdat drafttokens erdoor glippen",
          "De output blijft gelijk, maar er is weinig of geen versnelling",
          "Het grote model wordt overgeslagen om tijd te besparen"
        ],
        "why": "Alleen tokens waar het grote model mee instemt worden bewaard, dus de kwaliteit verandert nooit. Met weinig geaccepteerde tokens levert elke grote pass nog steeds ongeveer één token op, plus de kosten van de draft."
      },
      {
        "q": "Waarom kan het 7B-model 4 drafttokens controleren voor ongeveer de prijs van 1 genereren?",
        "options": [
          "Het slaat bij het controleren de helft van zijn lagen over",
          "Een doorgang wordt begrensd door het lezen van de gewichten, en één leesactie bedient alle 4 posities",
          "Het draftmodel doet de controle",
          "Controleren gebruikt een kleinere kopie van de gewichten"
        ],
        "why": "Decode is memory-bound: het laden van 14 GB overheerst. Eenmaal geladen voegt 4 posities uitrekenen in plaats van 1 weinig tijd toe."
      }
    ]
  }
});
