// Français: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "neuron-weighted-sum": {
    "title": "Un neurone : multiplier, additionner, courber",
    "summary": "Un neurone jouet avec 3 entrées et 4 nombres à lui : vous pouvez faire chaque calcul de tête et voir ce que sont un poids et un biais.",
    "nodes": {
      "i1": {
        "label": "Entrée 1",
        "sub": "x₁ = 2"
      },
      "i2": {
        "label": "Entrée 2",
        "sub": "x₂ = 1"
      },
      "i3": {
        "label": "Entrée 3",
        "sub": "x₃ = 3"
      },
      "sum": {
        "label": "Somme pondérée",
        "sub": "entrées × poids"
      },
      "relu": {
        "label": "ReLU",
        "sub": "max(0, z)"
      },
      "out": {
        "label": "Sortie",
        "sub": "?"
      }
    },
    "edges": {
      "i1-s": "2",
      "i2-s": "1",
      "i3-s": "3"
    },
    "steps": [
      {
        "title": "Trois nombres arrivent",
        "text": [
          "Tout réseau de neurones, y compris un modèle 7B, est fait d'une minuscule brique : le <b>neurone</b>.",
          "Celui-ci reçoit trois nombres : 2, 1 et 3. Son rôle est d'en faire un seul nombre."
        ],
        "metrics": [
          {
            "label": "Entrées",
            "value": "2, 1, 3"
          }
        ],
        "flows": [
          "2",
          "1",
          "3"
        ]
      },
      {
        "title": "Multiplier chacun par son poids",
        "text": [
          "Chaque entrée a un <b>poids</b> qui dit combien elle compte : 0,5, −1 et 0,25. Un poids négatif tire le résultat vers le bas.",
          "2 × 0,5 = 1, 1 × −1 = −1, 3 × 0,25 = 0,75."
        ],
        "subs": {
          "sum": "1 − 1 + 0,75"
        },
        "labels": {
          "i1-s": "× 0,5",
          "i2-s": "× −1",
          "i3-s": "× 0,25"
        },
        "metrics": [
          {
            "label": "Poids",
            "value": "0,5 ; −1 ; 0,25"
          }
        ],
        "flows": [
          "1",
          "−1",
          "0,75"
        ]
      },
      {
        "title": "Les additionner, plus un biais",
        "text": [
          "Additionnez les trois produits, puis ajoutez un nombre propre au neurone, le <b>biais</b> (ici 0,5). Il décale le résultat vers le haut ou le bas quelles que soient les entrées.",
          "1 − 1 + 0,75 + 0,5 = 1,25."
        ],
        "subs": {
          "sum": "1 − 1 + 0,75 + 0,5 = 1,25"
        },
        "metrics": [
          {
            "label": "Biais",
            "value": "0,5"
          },
          {
            "label": "Somme",
            "value": "1,25"
          }
        ]
      },
      {
        "title": "Courber : les négatifs deviennent zéro",
        "text": [
          "Enfin, une <b>activation</b> courbe le résultat. La plus courante, ReLU, garde les nombres positifs et ramène les négatifs à 0.",
          "1,25 est positif, donc il passe. Le neurone sort 1,25 : il « s'active »."
        ],
        "takeaway": "Un neurone : multiplier, additionner, courber.",
        "subs": {
          "out": "1,25"
        },
        "metrics": [
          {
            "label": "Sortie",
            "value": "1,25"
          }
        ],
        "flows": [
          "1,25",
          "1,25"
        ]
      },
      {
        "title": "Autres entrées : il reste silencieux",
        "text": [
          "Maintenant les entrées sont 0, 3 et 1. 0 − 3 + 0,25 + 0,5 = −2,25. ReLU le transforme en 0.",
          "Le neurone reste <b>silencieux</b> : ce motif n'est pas celui qu'il cherche. Un neurone est un minuscule détecteur."
        ],
        "subs": {
          "i1": "x₁ = 0",
          "i2": "x₂ = 3",
          "i3": "x₃ = 1",
          "sum": "0 − 3 + 0,25 + 0,5 = −2,25",
          "out": "0"
        },
        "metrics": [
          {
            "label": "Somme",
            "value": "−2,25"
          },
          {
            "label": "Sortie",
            "value": "0"
          }
        ],
        "flows": [
          "−3",
          "−2,25",
          "0"
        ]
      },
      {
        "title": "Apprendre, c'est changer les 4 nombres",
        "text": [
          "Ce neurone possède 4 <b>paramètres</b> : 3 poids et 1 biais. Changez-en un et il détecte autre chose : mettez le poids 2 à 0 et les entrées 0, 3, 1 donnent maintenant 0,75.",
          "L'entraînement choisit ces nombres. Un modèle 7B en compte 7 milliards."
        ],
        "takeaway": "Poids et biais sont les paramètres ; l'entraînement ne change qu'eux.",
        "subs": {
          "sum": "0 + 0 + 0,25 + 0,5 = 0,75",
          "out": "0,75"
        },
        "labels": {
          "i2-s": "× 0"
        },
        "metrics": [
          {
            "label": "Ce neurone",
            "value": "4 paramètres"
          },
          {
            "label": "Un modèle 7B",
            "value": "7 milliards"
          }
        ],
        "flows": [
          "0",
          "0,75",
          "0,75"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un neurone a pour poids 1 et 2, pour biais −4, et ReLU. Les entrées sont 1 et 1. Que sort-il ?",
        "options": [
          "−1",
          "0",
          "3",
          "7"
        ],
        "why": "1 × 1 + 1 × 2 − 4 = −1. ReLU transforme toute somme négative en 0, donc le neurone sort 0."
      },
      {
        "q": "Que permet le biais au neurone que les poids seuls ne peuvent pas faire ?",
        "options": [
          "Décaler sa sortie vers le haut ou le bas même quand toutes les entrées valent 0",
          "Mémoriser l'entrée précédente",
          "Rendre sa sortie toujours positive",
          "Choisir quelles entrées lire"
        ],
        "why": "Avec toutes les entrées à 0, la somme pondérée vaut 0 quels que soient les poids. Le biais déplace le seuil à partir duquel le neurone s'active."
      }
    ]
  },
  "layers-and-activations": {
    "title": "Les couches empilent des neurones",
    "summary": "Un réseau de 41 paramètres lit de courts avis et apprend que « pas » inverse « génial » et « mauvais », ce qu'aucune couche de simples sommes ne peut faire.",
    "nodes": {
      "in": {
        "label": "Avis",
        "sub": "pas=1 · génial=1 · mauvais=0"
      },
      "l1": {
        "label": "Couche 1",
        "sub": "4 neurones"
      },
      "l2": {
        "label": "Couche 2",
        "sub": "4 neurones"
      },
      "out": {
        "label": "Sortie",
        "sub": "1 neurone"
      },
      "rule": {
        "label": "Simples sommes",
        "sub": "×2 puis ×3 = ×6 : empiler n'ajoute rien"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Des neurones côte à côte font une couche",
        "text": [
          "Un avis devient 3 nombres : contient-il « pas », « génial », « mauvais » ? Quatre neurones lisent ces 3 mêmes nombres, chacun avec ses propres poids.",
          "Côte à côte, ils forment une <b>couche</b> : 3 nombres en entrée, 4 en sortie. 3 × 4 poids + 4 biais = 16 paramètres."
        ],
        "subs": {
          "l1": "4 neurones · 16 param."
        },
        "metrics": [
          {
            "label": "Couche 1",
            "value": "16 paramètres"
          }
        ],
        "flows": [
          "3 nombres"
        ],
        "callout": "« pas génial »"
      },
      {
        "title": "La couche suivante lit la précédente",
        "text": [
          "La couche 2 lit les 4 nombres de la couche 1, pas l'avis. Disons qu'un neurone de couche 1 s'active sur « génial » et un autre sur « pas ». Un neurone de couche 2 peut ne s'activer que quand les deux le font : « pas génial ».",
          "Les couches entre l'entrée et la sortie sont des <b>couches cachées</b> : des caractéristiques construites à partir de caractéristiques."
        ],
        "subs": {
          "l2": "4 neurones · 20 param."
        },
        "metrics": [
          {
            "label": "Couche 2",
            "value": "4 × 4 + 4 = 20"
          }
        ],
        "flows": [
          "4 nombres"
        ],
        "callout": "s'active sur « pas » ET « génial »"
      },
      {
        "title": "De l'entrée à la sortie en un passage",
        "text": [
          "Un neurone de sortie transforme ces 4 nombres en un score : 0,1, donc « pas génial » est négatif.",
          "Des couches à la suite ainsi forment un <b>réseau</b>. Le nôtre a 16 + 20 + 5 = 41 paramètres."
        ],
        "subs": {
          "out": "score 0,1 · négatif"
        },
        "metrics": [
          {
            "label": "Paramètres",
            "value": "41"
          },
          {
            "label": "« pas génial »",
            "value": "0,1"
          }
        ],
        "flows": [
          "pas génial",
          "4 nombres",
          "0,1"
        ]
      },
      {
        "title": "Sans la courbure, les couches s'effondrent",
        "text": [
          "Sans courbure, chaque couche ne fait que multiplier et additionner. Multiplier par 2, puis par 3 : c'est une seule multiplication par 6. Toute pile de telles couches équivaut à une seule couche.",
          "Une seule couche <b>linéaire</b> ne peut pas apprendre « pas » : « génial » doit avoir un score haut mais « pas génial » bas, « mauvais » bas mais « pas mauvais » haut. Le poids de « pas » devrait être négatif et positif à la fois."
        ],
        "subs": {
          "out": "« pas mauvais » vaut 0,1 aussi"
        },
        "metrics": [
          {
            "label": "Couches, sans courbure",
            "value": "= 1 couche"
          }
        ]
      },
      {
        "title": "Avec la courbure, la profondeur paie",
        "text": [
          "Mettez ReLU après chaque neurone et chaque couche peut allumer ou éteindre des caractéristiques, si bien qu'empiler construit de vraies règles. « pas mauvais » obtient maintenant 0,9.",
          "Beaucoup de couches à la suite, c'est le <b>deep learning</b>. Notre modèle 7B empile 32 grandes couches."
        ],
        "takeaway": "Les couches construisent des motifs à partir de motifs, mais seulement avec une courbure entre elles.",
        "subs": {
          "out": "« pas mauvais » 0,9 · positif",
          "rule": "avec ReLU entre couches, chacune ajoute des formes"
        },
        "metrics": [
          {
            "label": "« pas génial »",
            "value": "0,1"
          },
          {
            "label": "« pas mauvais »",
            "value": "0,9"
          }
        ],
        "flows": [
          "pas mauvais",
          "ReLU",
          "0,9"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un collègue empile 10 couches mais oublie toutes les fonctions d'activation. Qu'obtient-il ?",
        "options": [
          "Un réseau 10 fois plus malin qu'une seule couche",
          "Quelque chose qui n'est pas plus capable qu'une seule couche",
          "Un réseau impossible à entraîner",
          "Un réseau qui ne sort que 0"
        ],
        "why": "Multiplier-et-additionner suivi de multiplier-et-additionner reste une seule opération linéaire. Sans courbure entre elles, les couches s'effondrent en une seule."
      },
      {
        "q": "Une couche a 10 entrées et 5 neurones. Combien a-t-elle de paramètres ?",
        "options": [
          "15",
          "50",
          "55",
          "60"
        ],
        "why": "Chacun des 5 neurones a 10 poids et 1 biais : 5 × 10 + 5 = 55."
      }
    ]
  },
  "loss-and-gradient-descent": {
    "title": "La loss et le pas en descente",
    "summary": "Un modèle à un seul poids devine 6 quand la réponse est 10. Mesurez son erreur, trouvez dans quel sens tourner le poids et faites un petit pas.",
    "nodes": {
      "x": {
        "label": "Entrée",
        "sub": "x = 2"
      },
      "m": {
        "label": "Modèle",
        "sub": "prédiction = w × x · w = 3"
      },
      "g": {
        "label": "Prédiction",
        "sub": "6"
      },
      "t": {
        "label": "Vraie réponse",
        "sub": "10"
      },
      "loss": {
        "label": "Loss",
        "sub": "(6 − 10)² = 16"
      },
      "grad": {
        "label": "Gradient",
        "sub": "pente de la loss selon w"
      }
    },
    "edges": {
      "l-gr": "pente",
      "gr-m": "ajuster w"
    },
    "steps": [
      {
        "title": "Une prédiction et la bonne réponse",
        "text": [
          "Le plus petit modèle possible : un seul poids, w = 3. Il multiplie l'entrée par w. Pour x = 2, il prédit 6.",
          "L'exemple d'entraînement dit que la réponse est 10. Cette bonne réponse connue est la <b>cible</b>."
        ],
        "metrics": [
          {
            "label": "Prédiction",
            "value": "6"
          },
          {
            "label": "Cible",
            "value": "10"
          }
        ],
        "flows": [
          "2",
          "6"
        ]
      },
      {
        "title": "Loss : un nombre pour « à quel point c'est faux »",
        "text": [
          "Soustrayez et élevez au carré : (6 − 10)² = 16. Ce nombre est la <b>loss</b>. Zéro signifie parfait ; plus grand signifie pire.",
          "Mettre au carré rend chaque erreur positive et punit davantage les grosses erreurs."
        ],
        "metrics": [
          {
            "label": "Loss",
            "value": "16"
          }
        ],
        "flows": [
          "6",
          "10"
        ]
      },
      {
        "title": "Dans quel sens ça descend ?",
        "text": [
          "Le <b>gradient</b> est la pente de la loss quand w bouge. Ici il vaut −16 : augmenter un peu w fait baisser la loss environ 16 fois plus vite.",
          "Le gradient pointe vers la montée, donc on avance dans l'autre sens."
        ],
        "subs": {
          "grad": "pente = −16 · augmenter w"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16"
          },
          {
            "label": "Gradient",
            "value": "−16"
          }
        ],
        "flows": [
          "−16"
        ],
        "callout": "pente = 4 × (2w − 10) = −16"
      },
      {
        "title": "Un petit pas vers le bas",
        "text": [
          "Nouveau w = ancien w − <b>taux d'apprentissage</b> × gradient. Avec un taux de 0,1 : 3 − 0,1 × (−16) = 4,6.",
          "La prédiction devient 9,2 et la loss vaut (9,2 − 10)² = 0,64. Un seul pas l'a fait passer de 16 à 0,64."
        ],
        "takeaway": "Avancez à l'opposé du gradient, petit à petit.",
        "subs": {
          "m": "prédiction = w × x · w = 4,6",
          "g": "9,2",
          "loss": "(9,2 − 10)² = 0,64"
        },
        "metrics": [
          {
            "label": "Taux d'apprentissage",
            "value": "0,1"
          },
          {
            "label": "Loss",
            "value": "16 → 0,64"
          }
        ],
        "flows": [
          "w = 4,6",
          "9,2"
        ]
      },
      {
        "title": "Un pas trop grand dépasse le creux",
        "text": [
          "Revenez à w = 3 et prenez un taux de 0,3 : 3 + 0,3 × 16 = 7,8. La prédiction saute à 15,6.",
          "La loss vaut (15,6 − 10)² = 31,36, pire qu'au départ. Sauter au-delà du creux, c'est le <b>dépassement</b> (overshooting)."
        ],
        "subs": {
          "m": "prédiction = w × x · w = 7,8",
          "g": "15,6",
          "loss": "(15,6 − 10)² = 31,36"
        },
        "metrics": [
          {
            "label": "Taux d'apprentissage",
            "value": "0,3"
          },
          {
            "label": "Loss",
            "value": "16 → 31,36"
          }
        ],
        "flows": [
          "w = 7,8",
          "15,6"
        ]
      },
      {
        "title": "Répéter : la descente de gradient",
        "text": [
          "Retour au taux de 0,1 et à w = 4,6. Gradient suivant : −3,2, donc w = 4,92, prédiction 9,84, loss 0,03. Chaque pas la réduit.",
          "Deviner, mesurer, ajuster, recommencer : la <b>descente de gradient</b>. Entraîner un modèle 7B, c'est cette boucle avec 7 milliards de boutons tournés à la fois. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/neural-net-gradient-descent\">La version du cours FDE</a>."
        ],
        "takeaway": "Entraîner = mesurer la loss, descendre le gradient, recommencer.",
        "subs": {
          "m": "prédiction = w × x · w = 4,92",
          "g": "9,84",
          "loss": "(9,84 − 10)² ≈ 0,03",
          "grad": "pente = −3,2"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16 → 0,64 → 0,03"
          }
        ],
        "flows": [
          "9,84",
          "loss",
          "−3,2",
          "w = 4,92"
        ]
      }
    ],
    "quiz": [
      {
        "q": "La loss d'entraînement oscille et empire au lieu de baisser. Quel est le premier réflexe le plus probable ?",
        "options": [
          "Monter le taux d'apprentissage pour qu'elle s'échappe plus vite",
          "Baisser le taux d'apprentissage",
          "Retirer la fonction de loss",
          "Ajouter des couches"
        ],
        "why": "Une loss qui rebondit et monte signe un dépassement : chaque pas saute par-dessus le creux. Des pas plus petits corrigent cela."
      },
      {
        "q": "Le gradient d'un poids vaut +5. Dans quel sens la descente de gradient doit-elle bouger ce poids ?",
        "options": [
          "Vers le haut, en suivant le gradient",
          "Vers le bas, à l'opposé du gradient",
          "Ne pas y toucher, le gradient est positif donc tout va bien",
          "Le fixer à 5"
        ],
        "why": "Le gradient pointe vers la montée : augmenter le poids ferait monter la loss. La descente de gradient va dans le sens opposé."
      }
    ]
  },
  "backpropagation": {
    "title": "Backprop : la faute remonte en arrière",
    "summary": "Un réseau jouet à deux couches sort 6 au lieu de 10. Un seul passage arrière attribue à chaque poids sa part de faute, à partir des seuls nombres du passage avant.",
    "nodes": {
      "x": {
        "label": "Entrée",
        "sub": "x = 2"
      },
      "l1": {
        "label": "Couche 1",
        "sub": "h = a × x · a = 1,5"
      },
      "l2": {
        "label": "Couche 2",
        "sub": "y = b × h · b = 2"
      },
      "loss": {
        "label": "Loss",
        "sub": "(6 − 10)² = 16"
      },
      "rule": {
        "label": "Règle de la chaîne",
        "sub": "faute reçue × ce que le poids touchait"
      }
    },
    "edges": {
      "x-1": "2",
      "1-2": "3",
      "2-l": "6"
    },
    "steps": [
      {
        "title": "Passage avant : 2 → 3 → 6",
        "text": [
          "Deux poids, a = 1,5 et b = 2. L'entrée 2 devient h = 3, puis y = 6. La cible est 10, donc la loss vaut 16.",
          "Faire passer les nombres de l'entrée à la loss est le <b>forward pass</b>. Gardez ces nombres : le retour en a besoin."
        ],
        "metrics": [
          {
            "label": "Sortie",
            "value": "6"
          },
          {
            "label": "Loss",
            "value": "16"
          }
        ],
        "flows": [
          "2",
          "3",
          "6"
        ]
      },
      {
        "title": "Partir de la loss",
        "text": [
          "Comment change la loss si y bouge ? Sa <b>dérivée</b> vaut 2 × (6 − 10) = −8 : augmentez un peu y et la loss baisse environ 8 fois plus vite.",
          "Ce −8 est la faute en sortie. Elle remonte le long des flèches."
        ],
        "metrics": [
          {
            "label": "Faute en y",
            "value": "−8"
          }
        ],
        "flows": [
          "−8"
        ],
        "callout": "dLoss/dy = 2 × (y − 10) = −8"
      },
      {
        "title": "La couche 2 partage la faute",
        "text": [
          "Le poids b a multiplié h = 3, donc sa faute vaut −8 × 3 = −24. La faute renvoyée plus loin vers h vaut −8 × b = −16.",
          "Multiplier les fautes maillon par maillon, c'est la <b>règle de la chaîne</b>."
        ],
        "subs": {
          "l2": "b = 2 · faute −8 × 3 = −24"
        },
        "metrics": [
          {
            "label": "Faute pour b",
            "value": "−24"
          },
          {
            "label": "Faute en h",
            "value": "−16"
          }
        ],
        "flows": [
          "−16"
        ]
      },
      {
        "title": "La couche 1 reçoit sa part",
        "text": [
          "Le poids a a multiplié x = 2, donc sa faute vaut −16 × 2 = −32.",
          "Faire remonter la faute de la loss jusqu'à la première couche, c'est la <b>rétropropagation</b> (backpropagation)."
        ],
        "subs": {
          "l1": "a = 1,5 · faute −16 × 2 = −32"
        },
        "metrics": [
          {
            "label": "Faute pour a",
            "value": "−32"
          },
          {
            "label": "Faute pour b",
            "value": "−24"
          }
        ]
      },
      {
        "title": "Tous les poids avancent d'un coup",
        "text": [
          "Avec un taux d'apprentissage de 0,01 : a = 1,5 + 0,32 = 1,82 et b = 2 + 0,24 = 2,24. Maintenant y = 2 × 1,82 × 2,24 ≈ 8,15 et la loss ≈ 3,41.",
          "Un <b>backward pass</b> coûte environ deux forward passes et donne sa faute à chacun des 7 milliards de poids ensemble."
        ],
        "takeaway": "Avant pour obtenir la loss, arrière pour attribuer la faute à chaque poids, puis tous les ajuster.",
        "subs": {
          "l1": "h = a × x · a = 1,82",
          "l2": "y = b × h · b = 2,24",
          "loss": "(8,15 − 10)² ≈ 3,41"
        },
        "labels": {
          "1-2": "3,64",
          "2-l": "8,15"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16 → 3,41"
          }
        ],
        "flows": [
          "2",
          "3,64",
          "8,15"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dans une chaîne x → (× a) → h → (× b) → y, de quels nombres la backprop a-t-elle besoin pour calculer la faute de a ?",
        "options": [
          "Seulement de la loss",
          "De la faute en y, du poids b et de l'entrée x",
          "Seulement du poids a lui-même",
          "De la faute de b et rien d'autre"
        ],
        "why": "La règle de la chaîne multiplie maillon par maillon : faute en y × b donne la faute en h, et × x donne la faute de a. C'est pourquoi les nombres du forward pass sont gardés."
      },
      {
        "q": "Pourquoi un pas d'entraînement coûte-t-il environ trois forward passes de calcul ?",
        "options": [
          "Le modèle tourne trois fois pour voter",
          "Un forward pass, plus un backward pass qui en coûte environ deux",
          "Chaque couche est calculée trois fois par précision",
          "L'optimiseur relit les données trois fois"
        ],
        "why": "Le backward pass fait environ le double du travail du forward pass (faute pour les poids et pour les entrées de chaque couche), soit environ 1 + 2 = 3."
      }
    ]
  }
});
