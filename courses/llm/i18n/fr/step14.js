// Français: lessons for roadmap step 14. Translated from lessons/step14.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "explain-chatgpt-end-to-end": {
    "title": "Entretien : « Comment ChatGPT a-t-il été construit ? »",
    "summary": "Un recruteur demande comment un modèle de chat est fabriqué ; vous répondez en sept étapes, du texte web aux tokens servis, en nommant un piège courant à chacune.",
    "nodes": {
      "int": {
        "label": "Recruteur",
        "sub": "pose la question"
      },
      "data": {
        "label": "Données web",
        "sub": "aspirer et nettoyer"
      },
      "pre": {
        "label": "Pré-entraînement",
        "sub": "loss token suivant"
      },
      "sft": {
        "label": "SFT chat",
        "sub": "chat template"
      },
      "pref": {
        "label": "Préférences",
        "sub": "RLHF ou DPO"
      },
      "rl": {
        "label": "RL raisonnement",
        "sub": "vérifier les réponses"
      },
      "eval": {
        "label": "Évaluation",
        "sub": "tests et votes"
      },
      "serve": {
        "label": "Inférence",
        "sub": "token par token"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Répondre par étapes",
        "text": [
          "Le recruteur veut toute l'histoire, du texte brut à la réponse à l'écran. Ne commencez pas par les maths de l'attention.",
          "Faites une <b>réponse structurée</b> : nommez d'abord les sept étapes, puis parcourez chacune avec un chiffre et un piège. Cela montre que vous voyez tout le système."
        ],
        "metrics": [
          {
            "label": "Étapes",
            "value": "7"
          },
          {
            "label": "Par étape",
            "value": "1 chiffre, 1 piège"
          }
        ],
        "callout": "Expliquez-moi comment ChatGPT a été construit."
      },
      {
        "title": "1–2. Données et pré-entraînement",
        "text": [
          "Aspirez le web, filtrez et dédoublonnez (Llama 3 a utilisé ~15\u00A0000\u00A0Md de tokens), puis entraînez sur des milliers de GPU pendant des semaines à prédire le token suivant.",
          "Le résultat est un <b>modèle de base</b>. Piège : ce n'est pas encore un chatbot ; il ne fait que poursuivre du texte."
        ],
        "metrics": [
          {
            "label": "Tokens",
            "value": "≈ 15\u00A0T"
          },
          {
            "label": "Calcul",
            "value": "milliers de GPU"
          }
        ],
        "flows": [
          "15\u00A0T tokens"
        ],
        "callout": "Piège : un modèle de base prolonge du texte, il ne répond pas."
      },
      {
        "title": "3. Enseigner le format chat",
        "text": [
          "Encadrez des conversations humaines et synthétiques dans un chat template et fine-tunez, en ne notant que les tokens de l'assistant. C'est le <b>fine-tuning supervisé</b> (SFT).",
          "Piège : entraînez trop fort sur des données étroites et le modèle oublie ses compétences générales."
        ],
        "metrics": [
          {
            "label": "Loss sur",
            "value": "tokens réponse"
          }
        ],
        "flows": [
          "base → chat"
        ],
        "callout": "Piège : données étroites → oubli catastrophique."
      },
      {
        "title": "4. Apprendre ce que les gens préfèrent",
        "text": [
          "Des annotateurs comme Ben classent des paires de réponses ; RLHF (reward model + RL) ou DPO pousse le modèle vers les réponses préférées. C'est le <b>réglage par préférences</b>.",
          "Piège : le modèle apprend aussi les biais des annotateurs, comme approuver l'utilisateur."
        ],
        "metrics": [
          {
            "label": "Choisie",
            "value": "0,8"
          },
          {
            "label": "Rejetée",
            "value": "0,3"
          }
        ],
        "flows": [
          "0,8 vs 0,3"
        ],
        "callout": "Piège : récompense l'accord → flagornerie."
      },
      {
        "title": "5. Récompenser le raisonnement vérifiable",
        "text": [
          "En maths et en code, tirez 8 réponses, vérifiez lesquelles sont justes et récompensez celles au-dessus de la moyenne (GRPO). C'est le <b>RL de raisonnement</b> ; les modèles apprennent à réfléchir avant de répondre.",
          "Piège : réfléchir coûte des tokens et du temps, et les questions faciles n'y gagnent rien."
        ],
        "metrics": [
          {
            "label": "Échantillons",
            "value": "8"
          },
          {
            "label": "Justes",
            "value": "3"
          }
        ],
        "flows": [
          "3 sur 8 justes"
        ],
        "callout": "Piège : trop réfléchir sur du facile gaspille de l'argent."
      },
      {
        "title": "6. Mesurer honnêtement",
        "text": [
          "Lancez des benchmarks sur des questions mises de côté, et des <b>votes par paires</b> à l'aveugle (une arène) pour voir comment les humains jugent les réponses.",
          "Piège : un test fuité gonfle les scores, comme 90\u00A0% sur un jeu public contre 60\u00A0% sur une réécriture fraîche."
        ],
        "metrics": [
          {
            "label": "Jeu fuité",
            "value": "90\u00A0%"
          },
          {
            "label": "Jeu frais",
            "value": "60\u00A0%"
          }
        ],
        "flows": [
          "tester"
        ],
        "callout": "Piège : contamination : 90\u00A0% fuité vs 60\u00A0% frais."
      },
      {
        "title": "7. Servir, un token à la fois",
        "text": [
          "Chaque réponse : tokeniser, traverser 32 couches, noter 32\u00A0000 tokens, en choisir un, ajouter, recommencer. C'est l'<b>inférence</b>, et chaque token lit tous les poids.",
          "Piège : la mémoire, pas le calcul, fixe la vitesse (~4,2\u00A0ms par token pour 14\u00A0Go sur un H100) ; batching, quantification et brouillons aident."
        ],
        "takeaway": "Données → pré-entraînement → SFT → préférences → RL raisonnement → éval → inférence, avec un piège chacun.",
        "metrics": [
          {
            "label": "Par token",
            "value": "≈ 4,2\u00A0ms"
          },
          {
            "label": "Étapes",
            "value": "7 sur 7"
          }
        ],
        "flows": [
          "livrer"
        ],
        "callout": "Piège : le decode est limité par la mémoire, pas par le calcul."
      }
    ],
    "quiz": [
      {
        "q": "Le recruteur demande : « Après le pré-entraînement, pourquoi ne pas livrer le modèle tel quel comme chatbot ? »",
        "options": [
          "Il n'a pas encore vu assez de tokens",
          "Il ne fait que poursuivre du texte ; il doit encore apprendre le format chat et ce qu'est une bonne réponse",
          "Il ne peut pas tourner sur GPU avant quantification",
          "Il n'a pas encore de vocabulaire"
        ],
        "why": "Le pré-entraînement donne le savoir et la fluidité. Le SFT enseigne le tour de parole, et le réglage par préférences enseigne quelles réponses les gens veulent."
      },
      {
        "q": "Des utilisateurs signalent que le modèle abandonne ses bonnes réponses dès qu'on le contredit. Quelle étape regardez-vous en premier ?",
        "options": [
          "Le nettoyage des données web",
          "Le réglage par préférences",
          "La quantification",
          "La tokenisation"
        ],
        "why": "La flagornerie vient de ce qu'on récompense ce que préfèrent les annotateurs ; l'accord gagne souvent, donc la récompense et ses données sont le premier endroit à corriger."
      }
    ]
  }
});
