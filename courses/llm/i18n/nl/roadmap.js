// Nederlands: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Start",
      "phase": "Start",
      "intro": [
        "Een LLM leest je woorden als getallen, duwt ze door een stapel lagen en kiest één volgend token. Daarna doet het dat opnieuw.",
        "• Al het andere in deze cursus is een onderdeel van die lus, of hoe die getallen zijn geleerd.",
        "• Meer wiskunde dan vermenigvuldigen en optellen heb je niet nodig."
      ]
    },
    "step-1": {
      "title": "Neurale netwerken",
      "phase": "De machine",
      "intro": [
        "Een neuraal netwerk is een grote functie gemaakt van simpele onderdelen: vermenigvuldigen, optellen, buigen. Trainen geeft de getallen steeds een zetje tot de antwoorden beter worden.",
        "• De loss zegt hoe fout het antwoord is; de gradient zegt welke kant elk getal op moet.",
        "• Backpropagation vindt die richting voor miljarden getallen tegelijk."
      ]
    },
    "step-2": {
      "title": "Woorden als getallen",
      "phase": "De machine",
      "intro": [
        "Een model kan geen letters lezen. Tekst wordt geknipt in tokens, elk token wordt een id, en elk id wordt een lange lijst getallen.",
        "• Woorden die op vergelijkbare manieren worden gebruikt, krijgen vergelijkbare vectoren.",
        "• Oudere modellen lazen één token tegelijk en vergaten het begin van lange zinnen."
      ]
    },
    "step-3": {
      "title": "Attention",
      "phase": "De machine",
      "intro": [
        "Attention laat elk token terugkijken naar eerdere tokens en ophalen wat het nodig heeft, allemaal tegelijk in plaats van één voor één.",
        "• Elk token stelt een vraag (query) en elk eerder token biedt een label (key) en inhoud (value).",
        "• Meerdere heads zoeken tegelijkertijd naar verschillende dingen."
      ]
    },
    "step-4": {
      "title": "De transformer",
      "phase": "De machine",
      "intro": [
        "Een transformer stapelt hetzelfde blok tientallen keren: attention, daarna een klein netwerk per token, die elk hun resultaat toevoegen aan een lopende stroom.",
        "• Posities worden meegemengd zodat woordvolgorde meetelt.",
        "• Bovenaan kiezen scores voor elk token in het vocabulaire het volgende token."
      ]
    },
    "step-5": {
      "title": "Pre-training",
      "phase": "Hoe het gemaakt wordt",
      "intro": [
        "Pre-training toont het model biljoenen tokens aan tekst en vraagt steeds maar één ding: raad het volgende token.",
        "• De data wordt eerst gefilterd en ontdubbeld; kwaliteit telt net zo zwaar als omvang.",
        "• Het werk wordt wekenlang verdeeld over duizenden GPU's."
      ]
    },
    "step-6": {
      "title": "Chatdata",
      "phase": "Hoe het gemaakt wordt",
      "intro": [
        "Een vooraf getraind model vult tekst aan; het antwoordt niet. Om een assistent te maken heb je eerst voorbeelden van gesprekken nodig.",
        "• Speciale tokens markeren wie er aan het woord is.",
        "• Veel voorbeelden worden inmiddels door andere modellen geschreven en daarna gefilterd."
      ]
    },
    "step-7": {
      "title": "Fine-tuning",
      "phase": "Hoe het gemaakt wordt",
      "intro": [
        "Supervised fine-tuning traint het model op die gesprekken, zodat het de vorm van een goed antwoord leert.",
        "• Alleen de antwoordtokens worden beoordeeld, niet de vraag.",
        "• Train je te hard op een smalle set, dan vergeet het wat het al wist."
      ]
    },
    "step-8": {
      "title": "Alignment",
      "phase": "Hoe het gemaakt wordt",
      "intro": [
        "Mensen kunnen twee antwoorden makkelijker rangschikken dan één perfect antwoord schrijven. Preference training zet die rangschikkingen om in een beter model.",
        "• RLHF traint eerst een reward model; DPO leert rechtstreeks van de paren.",
        "• Met een controleerbaar antwoord kan reinforcement learning redeneren aanleren."
      ]
    },
    "step-9": {
      "title": "Redeneren",
      "phase": "Hoe het gemaakt wordt",
      "intro": [
        "Redeneermodellen schrijven eerst een lange gedachtegang vóór het antwoord. Die tokens zijn werkgeheugen, en meer tokens kunnen betere antwoorden opleveren.",
        "• Nadenken kost tijd en tokens op het moment van antwoorden.",
        "• Sommige problemen hebben er veel baat bij; simpele niet."
      ]
    },
    "step-10": {
      "title": "Evaluatie",
      "phase": "Hoe het gemaakt wordt",
      "intro": [
        "Hoe goed is een model? Benchmarks, perplexity en menselijke stemmen beantwoorden elk een andere versie van die vraag.",
        "• Een model dat de test tijdens training heeft gezien, scoort te hoog.",
        "• Onderlinge stemmen rangschikken chatbots op dezelfde manier als schaken spelers rangschikt."
      ]
    },
    "step-11": {
      "title": "Inference",
      "phase": "Het draaien",
      "intro": [
        "Een model draaien betekent voor elk token al zijn getallen door het geheugen verplaatsen. Geheugen, niet rekenkracht, is meestal de grens.",
        "• Minder bits per getal maken het model kleiner met weinig verlies.",
        "• Een klein model kan tokens voorstellen die het grote model controleert."
      ]
    },
    "step-12": {
      "title": "Waarom het faalt",
      "phase": "Het draaien",
      "intro": [
        "Veel vreemde fouten volgen uit hoe het model is gebouwd: het ziet tokens, geen letters; het leerde tot een bepaalde datum; het werd beloond voor het behagen van mensen.",
        "• Als je de oorzaak kent, weet je hoe je eromheen werkt."
      ]
    },
    "step-13": {
      "title": "Kijk naar binnen",
      "phase": "Het draaien",
      "intro": [
        "Onderzoekers kunnen nu richtingen in het model vinden die voor ideeën staan, en modellen kunnen ook afbeeldingen lezen door ze om te zetten in tokens.",
        "• Een richting hoger of lager zetten verandert wat het model zegt."
      ]
    },
    "step-14": {
      "title": "Sollicitatiegesprek",
      "phase": "Het draaien",
      "intro": [
        "Breng alles samen: leg uit hoe een chatmodel wordt gebouwd en hoe het antwoordt, van ruwe webtekst tot het token op je scherm."
      ]
    }
  }
});
