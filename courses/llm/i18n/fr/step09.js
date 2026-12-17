// Français: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "thinking-tokens-as-scratchpad": {
    "title": "Les tokens de réflexion sont une mémoire de travail",
    "summary": "Ana demande 17 × 24 : lâchée d'un coup, la réponse est fausse ; posée étape par étape, le modèle arrive à 408.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "pose un calcul"
      },
      "model": {
        "label": "Modèle de chat",
        "sub": "32 couches par token"
      },
      "direct": {
        "label": "Réponse directe",
        "sub": "aucune étape écrite"
      },
      "pad": {
        "label": "Brouillon",
        "sub": "17 × 20 = 340"
      },
      "final": {
        "label": "Réponse finale",
        "sub": "340 + 68 = 408"
      }
    },
    "edges": {
      "a-m": "17 × 24 ?",
      "m-d": "d'un coup",
      "m-p": "écrit",
      "p-m": "relit",
      "m-f": "réponse"
    },
    "steps": [
      {
        "title": "Même travail pour chaque token",
        "text": [
          "Ana demande au modèle de chat : « Combien font 17 × 24 ? » Le modèle produit un token à la fois.",
          "Chaque token reçoit exactement un <b>forward pass</b> : les mêmes 32 couches, la même quantité de calcul, qu'il s'agisse de « le » ou du cœur d'une multiplication."
        ],
        "metrics": [
          {
            "label": "Couches par token",
            "value": "32"
          },
          {
            "label": "Question",
            "value": "17 × 24"
          }
        ],
        "flows": [
          "17 × 24 ?"
        ]
      },
      {
        "title": "Répondre d'un coup échoue",
        "text": [
          "Obligé de répondre tout de suite, le modèle doit faire toute la multiplication dans les passages des un ou deux premiers tokens de la réponse.",
          "Ce <b>budget fixe</b> ne suffit pas ici : il écrit 418, qui a l'air juste mais est faux."
        ],
        "subs": {
          "direct": "418 (faux)"
        },
        "metrics": [
          {
            "label": "Réponse",
            "value": "418"
          },
          {
            "label": "Correct",
            "value": "408"
          }
        ],
        "flows": [
          "418"
        ]
      },
      {
        "title": "Écrire les étapes à la place",
        "text": [
          "Cette fois le modèle pose son calcul : « 17 × 20 = 340 ». Ce raisonnement écrit est une <b>chaîne de pensée</b> (chain of thought).",
          "Chaque étape est assez petite pour réussir en quelques passages, et chaque token écrit achète un forward pass de plus."
        ],
        "metrics": [
          {
            "label": "Étape 1",
            "value": "340"
          }
        ],
        "flows": [
          "17 × 20 = 340"
        ]
      },
      {
        "title": "Les tokens écrits sont relus",
        "text": [
          "Chaque nouveau token regarde tous les précédents, donc « 340 » reste disponible pendant que le modèle calcule « 17 × 4 = 68 ».",
          "Le texte qu'il écrit sert de <b>mémoire de travail</b> : les résultats partiels restent sur la page au lieu d'être écrasés dans un seul passage."
        ],
        "takeaway": "Ce que le modèle écrit, il peut le relire au token suivant.",
        "subs": {
          "pad": "340 et 68"
        },
        "metrics": [
          {
            "label": "Étape 1",
            "value": "340"
          },
          {
            "label": "Étape 2",
            "value": "68"
          }
        ],
        "flows": [
          "340",
          "17 × 4 = 68"
        ]
      },
      {
        "title": "Plus de tokens, plus de calcul, bonne réponse",
        "text": [
          "Additionner les deux résultats gardés, 340 + 68, donne 408. Juste.",
          "Ces <b>tokens de réflexion</b> en plus prennent du temps, mais laissent le modèle dépenser plus de calcul sur une question dure et garder ses résultats intermédiaires."
        ],
        "takeaway": "Les tokens de réflexion échangent du temps contre du calcul et de la mémoire.",
        "metrics": [
          {
            "label": "Direct",
            "value": "418 ✗"
          },
          {
            "label": "Posé",
            "value": "408 ✓"
          }
        ],
        "flows": [
          "340 + 68",
          "408"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un modèle rate « Combien font 38 × 46 ? » quand on exige le nombre seul, et réussit quand on le laisse poser son calcul. Pourquoi ?",
        "options": [
          "Poser son calcul agrandit le forward pass de chaque token",
          "Chaque étape écrite ajoute des forward passes et garde les résultats partiels dans le texte qu'il relit",
          "Poser son calcul active une calculatrice intégrée",
          "La réponse directe utilise un plus petit modèle"
        ],
        "why": "Le calcul par token est fixe. Plus de tokens signifie plus de passages, et les étapes écrites restent dans le contexte comme mémoire de travail."
      }
    ]
  },
  "test-time-compute": {
    "title": "Dépenser plus au moment de répondre",
    "summary": "Le même modèle reçoit plus de tokens de réflexion ou plus d'essais : un problème dur monte de 20\u00A0% à 78\u00A0% de réussite, un facile ne bouge pas, et la facture grimpe.",
    "nodes": {
      "easy": {
        "label": "Question facile",
        "sub": "capitale de la France ?",
        "tag": "Ana demande"
      },
      "hard": {
        "label": "Question dure",
        "sub": "géométrie d'olympiade",
        "tag": "Ana demande"
      },
      "model": {
        "label": "Même modèle",
        "sub": "réfléchit 0 token"
      },
      "vote": {
        "label": "Vote majoritaire",
        "sub": "réponse la plus fréquente"
      },
      "eacc": {
        "label": "Facile : juste",
        "sub": "95\u00A0% du temps"
      },
      "hacc": {
        "label": "Dure : juste",
        "sub": "20\u00A0% du temps"
      },
      "rule": {
        "label": "Dépenser où ça paie",
        "sub": "facile : direct · dure : réfléchir"
      }
    },
    "edges": {
      "m-e": "réponse",
      "m-h": "réponse"
    },
    "steps": [
      {
        "title": "Deux questions, aucune réflexion",
        "text": [
          "Ana pose deux questions à un même modèle et le laisse répondre tout de suite. Sur la facile, il réussit 95\u00A0% du temps ; sur un dur problème de géométrie, 20\u00A0%.",
          "Le nombre de tokens qu'il peut réfléchir avant est son <b>budget de réflexion</b>. Ici, zéro. (Tous les chiffres de courbe de cette leçon sont illustratifs.)"
        ],
        "metrics": [
          {
            "label": "Tokens de réflexion",
            "value": "0"
          },
          {
            "label": "Dure réussie",
            "value": "20\u00A0%"
          }
        ],
        "flows": [
          "facile",
          "dure",
          "Paris",
          "au hasard"
        ]
      },
      {
        "title": "Réfléchir 1\u00A0000 tokens d'abord",
        "text": [
          "Maintenant chaque réponse peut suivre 1\u00A0000 tokens de réflexion. La question dure saute à 45\u00A0% ; la facile bouge à peine, de 95\u00A0% à 96\u00A0%.",
          "Le calcul dépensé pendant la réponse, et non à l'entraînement, s'appelle le <b>test-time compute</b>."
        ],
        "subs": {
          "model": "réfléchit 1\u00A0000 tokens",
          "eacc": "96\u00A0% du temps",
          "hacc": "45\u00A0% du temps"
        },
        "metrics": [
          {
            "label": "Tokens de réflexion",
            "value": "1\u00A0000"
          },
          {
            "label": "Dure réussie",
            "value": "45\u00A0%"
          },
          {
            "label": "Attente",
            "value": "≈ 4\u00A0s"
          }
        ],
        "flows": [
          "dure",
          "1\u00A0000 tokens"
        ]
      },
      {
        "title": "Dix fois plus, gain plus petit",
        "text": [
          "À 10\u00A0000 tokens, la question dure atteint 70\u00A0%. Dix fois plus de tokens ont acheté 25 points de plus, comme les 1\u00A0000 premiers.",
          "Cette courbe qui s'aplatit, ce sont les <b>rendements décroissants</b>. À au mieux 240 tokens/s, Ana attend maintenant au moins 42 secondes."
        ],
        "subs": {
          "model": "réfléchit 10\u00A0000 tokens",
          "hacc": "70\u00A0% du temps"
        },
        "metrics": [
          {
            "label": "Tokens de réflexion",
            "value": "10\u00A0000"
          },
          {
            "label": "Dure réussie",
            "value": "70\u00A0%"
          },
          {
            "label": "Attente",
            "value": "≈ 42\u00A0s"
          }
        ],
        "flows": [
          "dure",
          "10\u00A0000 tokens"
        ]
      },
      {
        "title": "Ou demander 8 fois et voter",
        "text": [
          "Autre façon de dépenser : tirer 8 réponses et garder la plus fréquente. Les réponses fausses s'éparpillent ; les justes tendent à s'accorder.",
          "Ce <b>vote majoritaire</b> hisse la question dure à 78\u00A0%, avec 8 échantillons de 10\u00A0000 tokens chacun : 8 fois plus de tokens."
        ],
        "subs": {
          "hacc": "78\u00A0% du temps"
        },
        "metrics": [
          {
            "label": "Échantillons",
            "value": "8"
          },
          {
            "label": "Dure réussie",
            "value": "78\u00A0%"
          },
          {
            "label": "Tokens",
            "value": "8 ×"
          }
        ],
        "flows": [
          "8 réponses",
          "5 sur 8 d'accord"
        ]
      },
      {
        "title": "Dépenser là où ça paie",
        "text": [
          "Réfléchir 10\u00A0000 tokens sur la capitale de la France donne toujours 96\u00A0%, pour un coût bien plus élevé.",
          "Les modèles de raisonnement utilisent donc un <b>budget adaptatif</b> : répondre vite aux questions faciles et ne réfléchir longuement que sur les dures. Beaucoup d'API laissent régler cet effort."
        ],
        "takeaway": "Plus de réflexion aide les problèmes durs, coûte du temps et de l'argent, et n'apporte rien aux faciles.",
        "subs": {
          "model": "budget par question",
          "eacc": "95\u00A0%, sans réfléchir"
        },
        "metrics": [
          {
            "label": "Facile, 0 token",
            "value": "95\u00A0%"
          },
          {
            "label": "Facile, 10\u00A0000",
            "value": "96\u00A0%"
          }
        ],
        "flows": [
          "facile",
          "Paris, direct"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un bot support répond à « Quels sont vos horaires d'ouverture ? » avec l'effort de raisonnement au maximum. Qu'est-ce qui change ?",
        "options": [
          "Les réponses deviennent bien plus précises",
          "Peu de gain de précision, mais des réponses plus lentes et plus chères",
          "Le modèle retient mieux les horaires pour la prochaine fois",
          "Rien : les tokens de réflexion sont gratuits"
        ],
        "why": "Le test-time compute paie sur les problèmes durs. Une simple recherche est déjà juste, donc réfléchir plus n'ajoute que latence et coût en tokens."
      },
      {
        "q": "Pourquoi choisir la réponse la plus fréquente parmi 8 essais bat-il un seul essai sur un problème de maths difficile ?",
        "options": [
          "Les 8 essais sont moyennés en un meilleur nombre",
          "Les réponses fausses tendent à différer entre elles, tandis que les justes tendent à concorder",
          "Tirer 8 essais ré-entraîne le modèle"
        ],
        "why": "Les erreurs se dispersent sur plein de mauvais résultats ; les raisonnements corrects convergent vers la même réponse, que le vote favorise."
      }
    ]
  }
});
