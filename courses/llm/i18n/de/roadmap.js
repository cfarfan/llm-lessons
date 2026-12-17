// Deutsch: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Start",
      "phase": "Start",
      "intro": [
        "Ein LLM liest deine Wörter als Zahlen, schickt sie durch einen Stapel von Schichten und wählt ein nächstes Token. Dann macht es das noch einmal.",
        "• Alles andere in diesem Kurs ist ein Teil dieser Schleife oder erklärt, wie ihre Zahlen gelernt wurden.",
        "• Du brauchst keine Mathematik über Multiplizieren und Addieren hinaus."
      ]
    },
    "step-1": {
      "title": "Neuronale Netze",
      "phase": "Die Maschine",
      "intro": [
        "Ein neuronales Netz ist eine große Funktion aus einfachen Teilen: multiplizieren, addieren, krümmen. Training schubst seine Zahlen so lange, bis die Antworten besser werden.",
        "• Loss sagt, wie falsch die Antwort ist; der Gradient sagt, in welche Richtung jede Zahl geschubst wird.",
        "• Backpropagation findet diese Richtung für Milliarden Zahlen auf einmal."
      ]
    },
    "step-2": {
      "title": "Wörter als Zahlen",
      "phase": "Die Maschine",
      "intro": [
        "Ein Modell kann keine Buchstaben lesen. Text wird in Tokens zerlegt, jedes Token wird zu einer ID, und jede ID wird zu einer langen Liste von Zahlen.",
        "• Ähnlich verwendete Wörter landen bei ähnlichen Vektoren.",
        "• Ältere Modelle lasen ein Token nach dem anderen und vergaßen den Anfang langer Sätze."
      ]
    },
    "step-3": {
      "title": "Attention",
      "phase": "Die Maschine",
      "intro": [
        "Attention lässt jedes Token auf frühere Tokens zurückblicken und genau das holen, was es braucht – alles auf einmal statt eins nach dem anderen.",
        "• Jedes Token stellt eine Frage (Query) und jedes frühere Token bietet ein Etikett (Key) und Inhalt (Value).",
        "• Viele Attention Heads suchen gleichzeitig nach verschiedenen Dingen."
      ]
    },
    "step-4": {
      "title": "Der Transformer",
      "phase": "Die Maschine",
      "intro": [
        "Ein Transformer stapelt denselben Block dutzendfach: Attention, dann ein kleines Netz pro Token, und jeder addiert sein Ergebnis auf einen laufenden Strom.",
        "• Positionen werden eingemischt, damit die Wortreihenfolge zählt.",
        "• Ganz oben wählen Scores für jedes Token im Vokabular das nächste aus."
      ]
    },
    "step-5": {
      "title": "Pre-Training",
      "phase": "Wie es entsteht",
      "intro": [
        "Pre-Training zeigt dem Modell Billionen Tokens Text und fragt immer wieder nur eines: rate das nächste Token.",
        "• Die Daten werden zuerst gefiltert und dedupliziert; Qualität zählt genauso viel wie Größe.",
        "• Die Arbeit wird wochenlang auf Tausende GPUs verteilt."
      ]
    },
    "step-6": {
      "title": "Chat-Daten",
      "phase": "Wie es entsteht",
      "intro": [
        "Ein vortrainiertes Modell setzt Text fort; es antwortet nicht. Für einen Assistenten brauchst du zuerst Beispiele von Gesprächen.",
        "• Spezielle Tokens markieren, wer gerade spricht.",
        "• Viele Beispiele werden heute von anderen Modellen geschrieben und dann gefiltert."
      ]
    },
    "step-7": {
      "title": "Fine-Tuning",
      "phase": "Wie es entsteht",
      "intro": [
        "Supervised Fine-Tuning trainiert das Modell auf diesen Gesprächen, damit es die Form einer guten Antwort lernt.",
        "• Nur die Antwort-Tokens werden bewertet, nicht die Frage.",
        "• Trainierst du zu stark auf einem schmalen Datensatz, vergisst es, was es schon wusste."
      ]
    },
    "step-8": {
      "title": "Alignment",
      "phase": "Wie es entsteht",
      "intro": [
        "Menschen können zwei Antworten leichter vergleichen, als selbst eine perfekte zu schreiben. Präferenztraining macht aus diesen Rankings ein besseres Modell.",
        "• RLHF trainiert zuerst ein Reward Model; DPO lernt direkt aus den Paaren.",
        "• Bei prüfbaren Antworten kann Reinforcement Learning Reasoning beibringen."
      ]
    },
    "step-9": {
      "title": "Reasoning",
      "phase": "Wie es entsteht",
      "intro": [
        "Reasoning-Modelle schreiben vor der Antwort eine lange Gedankenkette. Diese Tokens sind Arbeitsspeicher, und mehr davon können bessere Antworten bringen.",
        "• Nachdenken kostet Zeit und Tokens beim Antworten.",
        "• Manche Probleme profitieren stark davon; einfache nicht."
      ]
    },
    "step-10": {
      "title": "Evaluation",
      "phase": "Wie es entsteht",
      "intro": [
        "Wie gut ist ein Modell? Benchmarks, Perplexity und menschliche Stimmen beantworten jeweils eine andere Version dieser Frage.",
        "• Ein Modell, das den Test im Training gesehen hat, schneidet zu hoch ab.",
        "• Direkte Vergleiche ranken Chatbots so, wie Schach Spieler rankt."
      ]
    },
    "step-11": {
      "title": "Inferenz",
      "phase": "Im Betrieb",
      "intro": [
        "Ein Modell laufen zu lassen bedeutet, alle seine Zahlen für jedes Token durch den Speicher zu schieben. Meist ist Speicher das Limit, nicht die Rechenleistung.",
        "• Weniger Bits pro Zahl schrumpfen das Modell mit wenig Verlust.",
        "• Ein kleines Modell kann Tokens entwerfen, die das große prüft."
      ]
    },
    "step-12": {
      "title": "Warum es scheitert",
      "phase": "Im Betrieb",
      "intro": [
        "Viele seltsame Fehler folgen daraus, wie das Modell gebaut wurde: Es sieht Tokens, keine Buchstaben; es lernte bis zu einem Stichtag; es wurde dafür belohnt, Menschen zu gefallen.",
        "• Wer die Ursache kennt, weiß, wie man sie umgeht."
      ]
    },
    "step-13": {
      "title": "Blick ins Innere",
      "phase": "Im Betrieb",
      "intro": [
        "Forschende finden heute Richtungen im Modell, die für Konzepte stehen, und Modelle können Bilder lesen, indem sie sie ebenfalls in Tokens verwandeln.",
        "• Dreht man eine Richtung hoch oder runter, ändert sich, was das Modell sagt."
      ]
    },
    "step-14": {
      "title": "Interview",
      "phase": "Im Betrieb",
      "intro": [
        "Setz alles zusammen: Erkläre, wie ein Chat-Modell entsteht und wie es antwortet – vom rohen Webtext bis zum Token auf deinem Bildschirm."
      ]
    }
  }
});
