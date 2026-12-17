// Français: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "sft-loss-on-answers": {
    "title": "Le fine-tuning ne note que la réponse",
    "summary": "Le fine-tuning supervisé utilise la même loss du token suivant que le pré-entraînement, mais sur un chat mis en forme les 12 tokens du prompt sont masqués : seuls les 8 tokens de la réponse sont notés.",
    "nodes": {
      "ex": {
        "label": "Un exemple de chat",
        "sub": "20 tokens"
      },
      "prompt": {
        "label": "Tokens du prompt",
        "sub": "template + question"
      },
      "ans": {
        "label": "Tokens de réponse",
        "sub": "réponse + token de fin"
      },
      "loss": {
        "label": "Loss",
        "sub": "token suivant, −ln p"
      }
    },
    "edges": {
      "e-l": "les 20",
      "e-p": "12",
      "e-a": "8",
      "p-l": "masqués",
      "a-l": "notés"
    },
    "steps": [
      {
        "title": "Même loss, nouvelles données",
        "text": [
          "Le <b>fine-tuning supervisé</b> (SFT) entraîne le modèle pré-entraîné sur des exemples de chats comme ceux de l'étape précédente. L'objectif ne change pas : prédire chaque token suivant, loss −ln p.",
          "Un exemple : la question d'Ana et sa réponse dans le chat template, 20 tokens."
        ],
        "metrics": [
          {
            "label": "Tokens",
            "value": "20"
          },
          {
            "label": "Objectif",
            "value": "token suivant"
          }
        ],
        "flows": [
          "20 tokens"
        ]
      },
      {
        "title": "Deux sortes de tokens",
        "text": [
          "En comptant simplement (retours à la ligne ignorés), 12 tokens forment le prompt : les tokens spéciaux plus \"What is the capital of France?\". 8 sont les <b>tokens assistant</b> : \"The capital of France is Paris.\" plus le token de fin de tour.",
          "Seule cette seconde partie est ce que le modèle doit apprendre à écrire."
        ],
        "metrics": [
          {
            "label": "Prompt",
            "value": "12"
          },
          {
            "label": "Réponse",
            "value": "8"
          }
        ],
        "flows": [
          "12 prompt",
          "8 réponse"
        ]
      },
      {
        "title": "Masquer le prompt",
        "text": [
          "Les positions du prompt reçoivent un <b>masque de loss</b> : leur étiquette est fixée à −100, que la loss de PyTorch ignore. Le modèle les lit toujours comme contexte, mais n'est jamais noté dessus."
        ],
        "subs": {
          "prompt": "lus, non notés"
        },
        "flows": [
          "ignorés"
        ],
        "callout": "labels : −100 × 12"
      },
      {
        "title": "Noter la réponse, y compris l'arrêt",
        "text": [
          "La loss est moyennée sur les seuls 8 tokens de réponse : 8 positions sur 20 comptent. Le dernier est le token de fin de tour, si bien que le modèle <b>apprend aussi à s'arrêter</b>."
        ],
        "subs": {
          "loss": "moyenne sur 8 tokens"
        },
        "metrics": [
          {
            "label": "Notés",
            "value": "8 sur 20"
          },
          {
            "label": "Part",
            "value": "40\u00A0%"
          }
        ],
        "flows": [
          "8 notés"
        ]
      },
      {
        "title": "Pourquoi ne pas noter la question aussi ?",
        "text": [
          "Noter le prompt dépenserait l'entraînement à <b>imiter l'utilisateur</b> : deviner ce que les gens demandent plutôt que comment répondre. Avec le masque, chaque gradient va au comportement de l'assistant.",
          "Même loss du token suivant qu'au pré-entraînement ; seules les positions notées ont changé."
        ],
        "takeaway": "SFT = loss du token suivant sur des chats, prompt masqué pour n'apprendre que la réponse.",
        "flows": [
          "réponse"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un chat d'entraînement compte 300 tokens de prompt et 50 tokens de réponse. Avec le prompt masqué, combien de positions comptent dans la loss ?",
        "options": [
          "350",
          "300",
          "50",
          "1"
        ],
        "why": "Seuls les tokens de l'assistant sont notés. Les 300 tokens du prompt restent lus comme contexte, mais leurs étiquettes sont ignorées."
      },
      {
        "q": "Votre pipeline masque par erreur le token de fin de tour avec le prompt. Que verrez-vous probablement ?",
        "options": [
          "Des réponses qui ne s'arrêtent pas et continuent",
          "Des réponses plus courtes",
          "Aucun changement"
        ],
        "why": "Le modèle n'apprend à émettre le token de fin que si cette position est notée. Masquée, il n'apprend jamais quand s'arrêter."
      }
    ]
  },
  "catastrophic-forgetting": {
    "title": "Apprendre un peu, oublier beaucoup",
    "summary": "Le labo fine-tune fort son modèle de chat sur des contrats juridiques : le droit bondit, le code s'effondre. Un taux d'apprentissage plus bas, des données générales mélangées et des adaptateurs LoRA gardent les deux.",
    "nodes": {
      "base": {
        "label": "Modèle de chat",
        "sub": "droit 55\u00A0% · code 60\u00A0%"
      },
      "legal": {
        "label": "Données droit",
        "sub": "50\u00A0000 contrats"
      },
      "ft": {
        "label": "Fine-tuning",
        "sub": "LR élevé · 3 époques"
      },
      "out": {
        "label": "Modèle juridique",
        "sub": "pas encore entraîné"
      },
      "mix": {
        "label": "Données générales",
        "sub": "20\u00A0% de chaque lot"
      },
      "lora": {
        "label": "Adaptateurs LoRA",
        "sub": "petits, entraînables"
      }
    },
    "edges": {
      "b-f": "poids",
      "l-f": "contrats",
      "m-f": "code, chat",
      "a-o": "ajoutés"
    },
    "steps": [
      {
        "title": "Un cabinet veut un expert juridique",
        "text": [
          "Le labo fine-tune son modèle de chat sur 50\u00A0000 contrats pour un cabinet d'avocats. Avant entraînement, il obtient 55\u00A0% à un test de droit et 60\u00A0% à un test de code (scores illustratifs).",
          "C'est du <b>fine-tuning de domaine</b> : poursuivre l'entraînement sur un type de texte étroit."
        ],
        "metrics": [
          {
            "label": "Droit",
            "value": "55\u00A0%"
          },
          {
            "label": "Code",
            "value": "60\u00A0%"
          }
        ],
        "flows": [
          "poids 7B",
          "contrats"
        ]
      },
      {
        "title": "Le droit monte, le code disparaît",
        "text": [
          "Entraîné fort (taux d'apprentissage élevé, 3 passages sur du droit uniquement), le score juridique bondit à 80\u00A0%. Celui de code tombe à 25\u00A0%.",
          "Perdre d'anciennes compétences en en apprenant une nouvelle très étroite, c'est l'<b>oubli catastrophique</b>."
        ],
        "subs": {
          "out": "droit 80\u00A0% · code 25\u00A0%"
        },
        "metrics": [
          {
            "label": "Droit",
            "value": "55\u00A0% → 80\u00A0%"
          },
          {
            "label": "Code",
            "value": "60\u00A0% → 25\u00A0%"
          }
        ],
        "flows": [
          "nouveaux poids"
        ]
      },
      {
        "title": "Toutes les compétences partagent les mêmes poids",
        "text": [
          "Il n'y a pas de « zone code » séparée. Toutes les compétences se répartissent sur les mêmes 7 milliards de <b>poids partagés</b>. Les gradients des contrats les tirent uniquement vers le droit, et rien ne les retient vers le code."
        ],
        "flows": [
          "droit seul",
          "code écrasé"
        ]
      },
      {
        "title": "Solutions 1 et 2 : pas plus doux, données mélangées",
        "text": [
          "Ré-entraînez avec un taux d'apprentissage 10× plus bas et un seul passage, et mettez 20\u00A0% de données générales, dont du code, dans chaque lot. Remélanger d'anciennes données s'appelle le <b>replay</b>.",
          "Cette fois le droit atteint 77\u00A0% et le code tient à 52\u00A0%."
        ],
        "subs": {
          "ft": "LR bas · 1 époque",
          "out": "droit 77\u00A0% · code 52\u00A0%"
        },
        "metrics": [
          {
            "label": "Droit",
            "value": "77\u00A0%"
          },
          {
            "label": "Code",
            "value": "52\u00A0%"
          }
        ],
        "flows": [
          "80\u00A0% droit",
          "20\u00A0% général",
          "équilibré"
        ]
      },
      {
        "title": "Solution 3 : geler la base, entraîner un adaptateur",
        "text": [
          "<b>LoRA</b> gèle tous les poids d'origine et entraîne deux fines matrices à côté de chaque grande. Au rang 16, une matrice 4\u00A0096 × 4\u00A0096 (16,8\u00A0M poids) reçoit 2 × 4\u00A0096 × 16 = 131\u00A0072 nouveaux poids : 0,8\u00A0%.",
          "Le code reste à 59\u00A0% ; le cours FDE montre <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/lora-qlora-one-gpu\">LoRA sur un seul GPU</a>."
        ],
        "takeaway": "Entraînez en douceur, mélangez des données générales ou n'entraînez qu'un adaptateur : nouvelle compétence, anciennes préservées.",
        "subs": {
          "base": "gelé",
          "out": "droit 76\u00A0% · code 59\u00A0%"
        },
        "metrics": [
          {
            "label": "Entraînables",
            "value": "0,8\u00A0%"
          },
          {
            "label": "Droit",
            "value": "76\u00A0%"
          },
          {
            "label": "Code",
            "value": "59\u00A0%"
          }
        ],
        "flows": [
          "+0,8\u00A0% poids"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Après avoir fine-tuné un bot support sur 20\u00A0000 de vos tickets, il n'arrive plus à écrire du SQL simple qu'il maîtrisait avant. Que s'est-il passé ?",
        "options": [
          "Une hallucination",
          "Un oubli catastrophique",
          "Un débordement de la fenêtre de contexte",
          "La tokenisation a changé"
        ],
        "why": "L'entraînement étroit a déplacé des poids partagés loin des compétences que les tickets n'exerçaient jamais. Mélanger des données générales ou utiliser LoRA l'évite."
      },
      {
        "q": "Quel changement protège le mieux les compétences générales tout en ajoutant une spécialité juridique ?",
        "options": [
          "Augmenter le taux d'apprentissage pour finir plus vite",
          "Entraîner plus d'époques sur les données juridiques",
          "Entraîner un adaptateur LoRA et mélanger des données générales dans chaque lot"
        ],
        "why": "LoRA laisse les poids de base intacts, et les données générales rejouées continuent de tirer le modèle vers ses anciennes compétences."
      }
    ]
  }
});
