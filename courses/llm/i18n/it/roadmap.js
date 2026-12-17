// Italiano: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Inizio",
      "phase": "Inizio",
      "intro": [
        "Un LLM legge le tue parole come numeri, le spinge attraverso una pila di layer e sceglie un token successivo. Poi lo rifà.",
        "• Tutto il resto di questo corso è una parte di quel ciclo, oppure come quei numeri sono stati imparati.",
        "• Non serve nessuna matematica oltre a moltiplicare e sommare."
      ]
    },
    "step-1": {
      "title": "Reti neurali",
      "phase": "La macchina",
      "intro": [
        "Una rete neurale è una grande funzione fatta di parti semplici: moltiplica, somma, piega. Il training sposta i suoi numeri finché le risposte non migliorano.",
        "• La loss dice quanto è sbagliata la risposta; il gradiente dice in quale direzione spostare ogni numero.",
        "• La backpropagation trova quella direzione per miliardi di numeri in una volta sola."
      ]
    },
    "step-2": {
      "title": "Parole come numeri",
      "phase": "La macchina",
      "intro": [
        "Un modello non sa leggere lettere. Il testo viene tagliato in token, ogni token diventa un id e ogni id diventa una lunga lista di numeri.",
        "• Parole usate in modi simili finiscono con vettori simili.",
        "• I modelli più vecchi leggevano un token alla volta e dimenticavano l'inizio delle frasi lunghe."
      ]
    },
    "step-3": {
      "title": "Attention",
      "phase": "La macchina",
      "intro": [
        "L'attention permette a ogni token di guardare indietro ai token precedenti e prendere ciò che gli serve, tutto insieme invece che uno per uno.",
        "• Ogni token fa una domanda (query) e ogni token precedente offre un'etichetta (key) e un contenuto (value).",
        "• Molte head cercano cose diverse nello stesso momento."
      ]
    },
    "step-4": {
      "title": "Il transformer",
      "phase": "La macchina",
      "intro": [
        "Un transformer impila lo stesso blocco decine di volte: attention, poi una piccola rete per token, ciascuna che aggiunge il suo risultato a un flusso continuo.",
        "• Le posizioni vengono mescolate dentro così l'ordine delle parole conta.",
        "• In cima, i punteggi per ogni token del vocabolario scelgono il successivo."
      ]
    },
    "step-5": {
      "title": "Pre-training",
      "phase": "Come nasce",
      "intro": [
        "Il pre-training mostra al modello migliaia di miliardi di token di testo e chiede una sola cosa, ancora e ancora: indovina il token successivo.",
        "• I dati vengono prima filtrati e deduplicati; la qualità conta quanto la dimensione.",
        "• Il lavoro è diviso su migliaia di GPU per settimane."
      ]
    },
    "step-6": {
      "title": "Dati chat",
      "phase": "Come nasce",
      "intro": [
        "Un modello pre-trained continua il testo; non risponde. Per fare un assistente, servono prima esempi di conversazioni.",
        "• Token speciali indicano chi sta parlando.",
        "• Oggi molti esempi sono scritti da altri modelli e poi filtrati."
      ]
    },
    "step-7": {
      "title": "Fine-tuning",
      "phase": "Come nasce",
      "intro": [
        "Il supervised fine-tuning addestra il modello su quelle conversazioni, così impara la forma di una buona risposta.",
        "• Vengono valutati solo i token della risposta, non la domanda.",
        "• Se lo addestri troppo su un set ristretto, dimentica ciò che sapeva."
      ]
    },
    "step-8": {
      "title": "Allineamento",
      "phase": "Come nasce",
      "intro": [
        "Per le persone è più facile classificare due risposte che scriverne una perfetta. Il preference training trasforma quelle classifiche in un modello migliore.",
        "• RLHF addestra prima un reward model; DPO impara direttamente dalle coppie.",
        "• Con una risposta verificabile, il reinforcement learning può insegnare il ragionamento."
      ]
    },
    "step-9": {
      "title": "Ragionamento",
      "phase": "Come nasce",
      "intro": [
        "I modelli di ragionamento scrivono una lunga chain of thought prima della risposta. Quei token sono memoria di lavoro, e averne di più può portare a risposte migliori.",
        "• Pensare costa tempo e token al momento della risposta.",
        "• Alcuni problemi ci guadagnano molto; quelli semplici no."
      ]
    },
    "step-10": {
      "title": "Valutazione",
      "phase": "Come nasce",
      "intro": [
        "Quanto è bravo un modello? Benchmark, perplexity e voti umani rispondono ciascuno a una versione diversa di quella domanda.",
        "• Un modello che ha visto il test durante il training ottiene un punteggio troppo alto.",
        "• I voti testa a testa classificano i chatbot come gli scacchi classificano i giocatori."
      ]
    },
    "step-11": {
      "title": "Inferenza",
      "phase": "Farlo girare",
      "intro": [
        "Far girare un modello significa spostare tutti i suoi numeri attraverso la memoria per ogni token. Di solito il limite è la memoria, non i calcoli.",
        "• Meno bit per numero rimpiccioliscono il modello con poca perdita.",
        "• Un modello piccolo può proporre token in bozza che quello grande controlla."
      ]
    },
    "step-12": {
      "title": "Perché sbaglia",
      "phase": "Farlo girare",
      "intro": [
        "Molti errori strani derivano da come il modello è stato costruito: vede token, non lettere; ha imparato fino a una certa data; è stato premiato per compiacere le persone.",
        "• Conoscere la causa ti dice come aggirarla."
      ]
    },
    "step-13": {
      "title": "Guardare dentro",
      "phase": "Farlo girare",
      "intro": [
        "Oggi i ricercatori riescono a trovare direzioni dentro il modello che rappresentano concetti, e i modelli possono leggere immagini trasformandole anch'esse in token.",
        "• Alzare o abbassare una direzione cambia ciò che dice il modello."
      ]
    },
    "step-14": {
      "title": "Colloquio",
      "phase": "Farlo girare",
      "intro": [
        "Metti tutto insieme: spiega come viene costruito un modello chat e come risponde, dal testo grezzo del web al token sul tuo schermo."
      ]
    }
  }
});
