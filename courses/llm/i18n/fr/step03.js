// Français: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "query-key-value": {
    "title": "Query, key, value",
    "summary": "Dans « Un animal évite le grand boulevard car il est fatigué », le mot « il » pose une question, chaque mot précédent offre une étiquette, et le meilleur cède son sens.",
    "nodes": {
      "sent": {
        "label": "La phrase",
        "sub": "Un animal évite le grand boulevard car il est fatigué"
      },
      "animal": {
        "label": "animal",
        "sub": "mot 2"
      },
      "street": {
        "label": "boulevard",
        "sub": "mot 6"
      },
      "it": {
        "label": "il",
        "sub": "mot 8 : lequel ?"
      },
      "mats": {
        "label": "Trois matrices apprises",
        "sub": "vecteur × Wq → query · × Wk → key · × Wv → value"
      }
    },
    "edges": {
      "q-a": "query",
      "q-s": "query",
      "v-a": "value",
      "v-s": "value"
    },
    "steps": [
      {
        "title": "« il » doit savoir ce qu'il désigne",
        "text": [
          "Pris seul, « il » peut désigner l'animal ou le boulevard. Pour être utile, son vecteur doit importer du sens d'un mot précédent.",
          "Alors « il » envoie une <b>query</b> : un vecteur qui dit ce qu'il cherche, en gros « quelque chose qui peut être fatigué »."
        ],
        "subs": {
          "it": "query : qui est fatigué ?"
        },
        "flows": [
          "query",
          "query"
        ]
      },
      {
        "title": "Chaque mot précédent offre une key",
        "text": [
          "Chaque mot précédent a une <b>key</b> : un vecteur qui annonce ce qu'il est. En gros, « animal » dit « un être vivant » et « boulevard » dit « un lieu ».",
          "Les keys ne sont pas encore des réponses, juste des étiquettes à comparer."
        ],
        "subs": {
          "animal": "key : être vivant",
          "street": "key : un lieu"
        },
        "flows": [
          "key",
          "key"
        ]
      },
      {
        "title": "La query rencontre la key : un score",
        "text": [
          "La query est comparée à chaque key, donnant un nombre par mot : le <b>score</b> de correspondance. Dans ce modèle jouet, « animal » obtient 8 et « boulevard » obtient 1.",
          "Un score élevé signifie « ce mot a ce qu'il me faut »."
        ],
        "labels": {
          "q-a": "score 8",
          "q-s": "score 1"
        },
        "metrics": [
          {
            "label": "animal",
            "value": "8"
          },
          {
            "label": "boulevard",
            "value": "1"
          }
        ]
      },
      {
        "title": "Le gagnant cède sa value",
        "text": [
          "Chaque mot a aussi une <b>value</b> : le contenu qu'il donne quand il est choisi. « animal » gagne, donc c'est surtout sa value qui entre dans « il ».",
          "Désormais le vecteur de « il » porte « l'animal, qui est fatigué »."
        ],
        "takeaway": "Query : ce dont j'ai besoin. Key : ce que j'offre. Value : ce que je donne.",
        "subs": {
          "it": "il ≈ l'animal, fatigué"
        },
        "flows": [
          "animal"
        ]
      },
      {
        "title": "Changez un mot, changez la correspondance",
        "text": [
          "La phrase finit maintenant par « car il est trop large ». La query de « il » change en « quelque chose qui peut être large ». Les keys ne bougent pas.",
          "Cette fois « boulevard » obtient 7 et « animal » 1, donc la value du boulevard entre. L'attention <b>dépend du contexte</b> : aucune liste de mots n'est figée d'avance."
        ],
        "subs": {
          "sent": "Un animal évite le grand boulevard car il est trop large",
          "it": "il ≈ le boulevard, large"
        },
        "labels": {
          "q-a": "score 1",
          "q-s": "score 7"
        },
        "metrics": [
          {
            "label": "animal",
            "value": "1"
          },
          {
            "label": "boulevard",
            "value": "7"
          }
        ],
        "flows": [
          "boulevard"
        ]
      },
      {
        "title": "Les trois viennent du même vecteur",
        "text": [
          "Query, key et value ne sont stockées nulle part. Le vecteur de chaque token est multiplié par trois matrices apprises, une <b>projection</b> chacune, pour les créer sur place.",
          "Dans notre modèle 7B, chaque attention head fabrique une query, une key et une value de 128 nombres par token."
        ],
        "takeaway": "L'entraînement apprend les matrices ; queries, keys et values sont recalculées pour chaque texte.",
        "metrics": [
          {
            "label": "Par head",
            "value": "128 nombres chacun"
          },
          {
            "label": "Matrices",
            "value": "Wq · Wk · Wv"
          }
        ],
        "flows": [
          "q · k · v"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dans « Ana a donné le livre à Ben parce qu'il l'a demandé », quelle key doit le mieux correspondre à la query de « il » ?",
        "options": [
          "« livre », le nom le plus proche",
          "« Ben », une personne masculine citée plus tôt",
          "« demandé », le mot suivant",
          "« il » ne peut regarder que lui-même"
        ],
        "why": "« il » cherche une personne masculine ; « Ben » l'annonce dans sa key. L'attention relie par le contenu, pas par la distance."
      },
      {
        "q": "D'où viennent la query, la key et la value d'un token ?",
        "options": [
          "Elles sont lues dans une table fixe par mot",
          "Son vecteur courant est multiplié par trois matrices apprises",
          "Le tokenizer les attribue",
          "Elles sont copiées du token précédent"
        ],
        "why": "Elles sont calculées à la volée à partir du vecteur du token avec les matrices apprises Wq, Wk et Wv, donc elles dépendent du contexte."
      }
    ]
  },
  "attention-weights": {
    "title": "Les scores deviennent des poids",
    "summary": "Quatre scores de correspondance pour « il » passent par division, softmax et somme pondérée, avec tous les nombres affichés pour vérifier.",
    "nodes": {
      "the": {
        "label": "Un",
        "sub": "key · value"
      },
      "animal": {
        "label": "animal",
        "sub": "key · value"
      },
      "street": {
        "label": "boulevard",
        "sub": "key · value"
      },
      "itself": {
        "label": "il",
        "sub": "key · value"
      },
      "out": {
        "label": "Nouveau « il »",
        "sub": "mélange pondéré des values"
      },
      "rule": {
        "label": "Attention",
        "sub": "softmax(q·k ÷ √d) × values"
      }
    },
    "edges": {
      "t-o": "1",
      "a-o": "6",
      "s-o": "2",
      "i-o": "3"
    },
    "steps": [
      {
        "title": "Les produits scalaires donnent des scores bruts",
        "text": [
          "La query de « il » est comparée à chaque key par un <b>produit scalaire</b> : multiplier les deux vecteurs nombre par nombre et tout additionner. Des directions proches donnent de grands nombres.",
          "Scores jouets, avec des vecteurs de d = 4 nombres : Un 1, animal 6, boulevard 2, il 3."
        ],
        "subs": {
          "the": "score 1",
          "animal": "score 6",
          "street": "score 2",
          "itself": "score 3"
        },
        "metrics": [
          {
            "label": "Taille de head d",
            "value": "4 (jouet)"
          }
        ],
        "callout": "q · k = q₁k₁ + q₂k₂ + q₃k₃ + q₄k₄ = 6"
      },
      {
        "title": "Diviser par √d",
        "text": [
          "Divisez chaque score par √d = √4 = 2 : 0,5 ; 3 ; 1 ; 1,5. Avec des vecteurs plus longs, les produits scalaires grandissent et des scores énormes rendraient l'étape suivante tout-ou-rien.",
          "Cette <b>mise à l'échelle</b> les garde sages. Dans notre modèle 7B, d = 128, donc on divise par √128 ≈ 11,3."
        ],
        "subs": {
          "the": "1 ÷ 2 = 0,5",
          "animal": "6 ÷ 2 = 3",
          "street": "2 ÷ 2 = 1",
          "itself": "3 ÷ 2 = 1,5"
        },
        "labels": {
          "t-o": "0,5",
          "a-o": "3",
          "s-o": "1",
          "i-o": "1,5"
        },
        "metrics": [
          {
            "label": "√d",
            "value": "2"
          },
          {
            "label": "Vraie head : √128",
            "value": "≈ 11,3"
          }
        ]
      },
      {
        "title": "Softmax : des poids dont la somme vaut 1",
        "text": [
          "<b>Softmax</b> élève e à chaque score (1,65 ; 20,09 ; 2,72 ; 4,48), puis divise chacun par leur total, 28,93.",
          "Poids : 0,057 ; 0,694 ; 0,094 ; 0,155. Tous positifs, leur somme vaut 1, et le meilleur obtient la plus grande part."
        ],
        "subs": {
          "the": "e^0,5 = 1,65 → 0,057",
          "animal": "e^3 = 20,09 → 0,694",
          "street": "e^1 = 2,72 → 0,094",
          "itself": "e^1,5 = 4,48 → 0,155"
        },
        "labels": {
          "t-o": "0,057",
          "a-o": "0,694",
          "s-o": "0,094",
          "i-o": "0,155"
        },
        "metrics": [
          {
            "label": "Total",
            "value": "28,93"
          },
          {
            "label": "Somme des poids",
            "value": "1,000"
          }
        ]
      },
      {
        "title": "Mélanger les values avec ces poids",
        "text": [
          "Multipliez le vecteur value de chaque mot par son poids et additionnez le tout : une <b>somme pondérée</b>.",
          "Le nouveau vecteur de « il » vaut 0,694 animal, 0,155 lui-même, 0,094 boulevard, 0,057 Un. Surtout animal, avec un peu du reste."
        ],
        "subs": {
          "out": "≈ 69\u00A0% animal"
        },
        "metrics": [
          {
            "label": "D'« animal »",
            "value": "69\u00A0%"
          }
        ],
        "flows": [
          "0,694 × v",
          "0,155 × v",
          "0,094 × v",
          "0,057 × v"
        ]
      },
      {
        "title": "Chaque token, tout en même temps",
        "text": [
          "Chaque token fait pareil avec chaque token qu'il a le droit de voir, d'un seul coup : une grande table de scores, un softmax par ligne, une somme pondérée par token.",
          "Des tokens qui regardent le même texte d'où ils viennent, c'est la <b>self-attention</b>. Ce ne sont que multiplications, additions et softmax, que les GPU exécutent vite."
        ],
        "takeaway": "Scores → ÷√d → softmax → poids de somme 1 → somme pondérée des values.",
        "metrics": [
          {
            "label": "Étapes",
            "value": "dot · ÷√d · softmax · somme"
          }
        ],
        "flows": [
          "Un",
          "animal",
          "boulevard",
          "il"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Trois scores mis à l'échelle valent 2, 2 et 2. Quels poids d'attention donne softmax ?",
        "options": [
          "2, 2, 2",
          "1, 0, 0",
          "Environ 0,33 chacun",
          "0,5 ; 0,25 ; 0,25"
        ],
        "why": "Softmax transforme des scores égaux en poids égaux, et la somme vaut toujours 1, donc chacun reçoit 1/3."
      },
      {
        "q": "Pourquoi diviser les produits scalaires par √d avant softmax ?",
        "options": [
          "Pour que la somme des poids vaille 1",
          "De longs vecteurs donnent de grands produits scalaires, qui pousseraient softmax à mettre presque tout le poids sur un seul token",
          "Pour économiser de la mémoire",
          "Pour cacher les tokens futurs"
        ],
        "why": "Le softmax de très grands scores est presque tout-ou-rien, et ses gradients s'évanouissent. Diviser par √d garde les scores dans une plage où l'apprentissage fonctionne."
      }
    ]
  },
  "causal-mask": {
    "title": "Interdit de regarder le futur",
    "summary": "Une phrase d'entraînement fournit 5 tests du token suivant d'un coup, mais seulement si chaque position ne peut pas voir les mots d'après.",
    "nodes": {
      "r1": {
        "label": "The",
        "sub": "devine \" capital\""
      },
      "r2": {
        "label": "capital",
        "sub": "devine \" of\""
      },
      "r3": {
        "label": "of",
        "sub": "devine \" France\""
      },
      "r4": {
        "label": "France",
        "sub": "devine \" is\""
      },
      "r5": {
        "label": "is",
        "sub": "devine \" Paris\""
      },
      "legend": {
        "label": "Colonnes : The · capital · of · France · is",
        "sub": "■ autorisé · □ bloqué"
      },
      "rule": {
        "label": "Le masque",
        "sub": "score d'un token futur → −∞, donc softmax donne 0"
      }
    },
    "edges": {
      "peek": "triche"
    },
    "steps": [
      {
        "title": "Une phrase, cinq tests",
        "text": [
          "Texte d'entraînement : \"The capital of France is Paris\". Chaque position est un test : après \"The\", deviner \" capital\" ; après \"capital\", deviner \" of\" ; et ainsi de suite.",
          "C'est la <b>prédiction du token suivant</b>, et une seule phrase donne 5 tests d'un coup."
        ],
        "metrics": [
          {
            "label": "Tests par phrase",
            "value": "5"
          }
        ]
      },
      {
        "title": "Sans règle, il triche",
        "text": [
          "Si \"capital\" peut regarder chaque token, il jette un œil au token suivant \" of\" et le copie. La loss d'entraînement chute presque à 0, et le modèle n'apprend rien d'utile.",
          "Voir la réponse pendant l'entraînement est une <b>fuite</b>. Quand on génère pour de vrai, le mot suivant n'existe pas encore."
        ],
        "subs": {
          "r1": "■ ■ ■ ■ ■",
          "r2": "■ ■ ■ ■ ■",
          "r3": "■ ■ ■ ■ ■",
          "r4": "■ ■ ■ ■ ■",
          "r5": "■ ■ ■ ■ ■"
        },
        "metrics": [
          {
            "label": "Loss d'entraînement",
            "value": "≈ 0"
          },
          {
            "label": "Utile ?",
            "value": "non"
          }
        ],
        "flows": [
          "\" of\""
        ]
      },
      {
        "title": "Bloquer chaque token ultérieur",
        "text": [
          "Avant softmax, mettez le score de tout token ultérieur à −∞. e^−∞ = 0, donc ces tokens reçoivent le poids 0 et leurs values n'arrivent jamais.",
          "C'est le <b>masque causal</b> : chaque position ne voit qu'elle-même et les positions précédentes."
        ],
        "subs": {
          "r1": "■ □ □ □ □",
          "r2": "■ ■ □ □ □",
          "r3": "■ ■ ■ □ □",
          "r4": "■ ■ ■ ■ □",
          "r5": "■ ■ ■ ■ ■"
        },
        "metrics": [
          {
            "label": "Scores futurs",
            "value": "−∞ → poids 0"
          }
        ]
      },
      {
        "title": "Un triangle de regards autorisés",
        "text": [
          "La ligne 1 voit 1 token, la ligne 2 en voit 2, jusqu'à la ligne 5 qui voit les 5. Cela fait 1 + 2 + 3 + 4 + 5 = 15 des 25 cases.",
          "Les cases autorisées forment un <b>triangle inférieur</b> ; les 10 autres sont bloquées."
        ],
        "metrics": [
          {
            "label": "Autorisées",
            "value": "15 sur 25"
          },
          {
            "label": "Bloquées",
            "value": "10"
          }
        ]
      },
      {
        "title": "Des tests honnêtes, en un seul passage",
        "text": [
          "Avec le masque, les 5 tests tournent <b>en parallèle</b> en un seul passage, et aucun ne peut tricher. L'entraînement correspond à l'usage réel, où seuls les tokens précédents existent.",
          "À la génération la même règle s'applique : \" Paris\" est calculé à partir des 5 tokens précédents."
        ],
        "takeaway": "Le masque causal permet d'entraîner toutes les positions en un passage sans voir la réponse.",
        "subs": {
          "r5": "■ ■ ■ ■ ■ → \" Paris\""
        },
        "metrics": [
          {
            "label": "Tests par passage",
            "value": "5"
          },
          {
            "label": "Loss d'entraînement",
            "value": "honnête"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Une séquence d'entraînement compte 1\u00A0000 tokens. Avec le masque causal, combien de tests du token suivant un forward pass donne-t-il ?",
        "options": [
          "1, seulement le dernier token",
          "Environ 1\u00A0000, un par position",
          "1\u00A0000\u00A0000, un par paire de tokens",
          "32, un par couche"
        ],
        "why": "Chaque position prédit le token suivant, et le masque garde chaque test honnête : un seul passage note environ 1\u00A0000 prédictions."
      },
      {
        "q": "Quelqu'un retire le masque causal de l'entraînement. La loss chute vite, mais la génération est du charabia. Pourquoi ?",
        "options": [
          "Le taux d'apprentissage est devenu trop élevé",
          "Chaque position voyait le token à prédire et a appris à copier au lieu de prédire",
          "Le vocabulaire a rétréci",
          "La somme du softmax ne vaut plus 1"
        ],
        "why": "Sans masque, la réponse fuit par l'attention. À la génération il n'y a pas de token futur à copier, donc le raccourci appris échoue."
      }
    ]
  },
  "multi-head": {
    "title": "Plusieurs heads, plusieurs questions",
    "summary": "Le modèle 7B découpe l'attention en 32 heads de 128 nombres. Trois d'entre elles regardent \"The capital of France is\" pour des raisons différentes, en même temps.",
    "nodes": {
      "h1": {
        "label": "Head 1",
        "sub": "le mot juste avant"
      },
      "h2": {
        "label": "Head 2",
        "sub": "ce qui est demandé"
      },
      "h3": {
        "label": "Head 3",
        "sub": "France → capital"
      },
      "cat": {
        "label": "\"is\", combiné",
        "sub": "32 × 128 = 4\u00A0096"
      },
      "t1": {
        "label": "The"
      },
      "t2": {
        "label": "capital"
      },
      "t3": {
        "label": "of"
      },
      "t4": {
        "label": "France"
      },
      "t5": {
        "label": "is"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Une seule question ne suffit pas",
        "text": [
          "Pour prédire ce qui suit \"is\", le modèle a besoin de plusieurs indices à la fois : le mot juste avant, ce qui est demandé, quel pays.",
          "L'attention tourne donc en 32 <b>heads</b>, chacune projetant les 4\u00A0096 nombres sur 128 avec ses propres matrices query, key et value."
        ],
        "metrics": [
          {
            "label": "Heads",
            "value": "32"
          },
          {
            "label": "Chacune",
            "value": "128 nombres"
          },
          {
            "label": "Total",
            "value": "32 × 128 = 4\u00A0096"
          }
        ]
      },
      {
        "title": "Head 1 : le mot juste avant",
        "text": [
          "La head 1 met presque toujours son poids sur le token précédent. Depuis \"is\", elle regarde \"France\".",
          "Ce genre de head, une <b>previous-token head</b>, apparaît dans presque tous les modèles entraînés."
        ],
        "flows": [
          "France"
        ]
      },
      {
        "title": "Head 2 : ce qui est demandé",
        "text": [
          "La head 2 part de \"is\" et remonte trois mots vers \"capital\" : la nature de la réponse attendue.",
          "Chaque head se <b>spécialise</b> pendant l'entraînement : personne n'assigne les questions, elles émergent parce qu'elles baissent la loss."
        ],
        "flows": [
          "capital"
        ]
      },
      {
        "title": "Head 3, et 29 autres, en même temps",
        "text": [
          "Sur \" France\", la head 3 relie à \"capital\" : capitale de la France. Les 32 heads tournent en parallèle, <b>chacune sur ses propres</b> 128 nombres.",
          "Ces trois-là sont simplifiées ; les vraies heads sont moins nettes et beaucoup cumulent plusieurs rôles."
        ],
        "flows": [
          "France",
          "capital",
          "capital"
        ]
      },
      {
        "title": "Réunir les réponses ensemble",
        "text": [
          "Chaque head renvoie 128 nombres. Placés côte à côte, ils se <b>concatènent</b> en 32 × 128 = 4\u00A0096, puis une matrice apprise les mélange.",
          "Désormais le vecteur de \"is\" porte « une capitale, celle de la France, vient ensuite » : prêt pour \" Paris\"."
        ],
        "takeaway": "Plusieurs petites heads posent des questions différentes en parallèle ; leurs réponses se rejoignent en un seul vecteur.",
        "metrics": [
          {
            "label": "Heads × taille",
            "value": "32 × 128 = 4\u00A0096"
          }
        ],
        "flows": [
          "128",
          "128",
          "128"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un modèle a une taille cachée de 2\u00A0048 et 16 heads. Combien de nombres compte la query de chaque head ?",
        "options": [
          "16",
          "128",
          "2\u00A0048",
          "32\u00A0768"
        ],
        "why": "La taille cachée est répartie également entre les heads : 2\u00A0048 ÷ 16 = 128."
      },
      {
        "q": "Pourquoi utiliser 32 heads de 128 plutôt qu'une seule head de 4\u00A0096 ?",
        "options": [
          "Une grosse head est trop lente à calculer",
          "Une seule head donne un seul jeu de poids par token, donc une seule relation à la fois ; plusieurs heads en suivent plusieurs",
          "Les heads servent à bloquer les tokens futurs",
          "Chaque head gère l'une des 32 couches"
        ],
        "why": "Un seul softmax ne peut diffuser qu'un seul motif d'attention. Des heads séparées laissent un token regarder le mot précédent, le sujet et davantage, tout à la fois."
      }
    ]
  }
});
