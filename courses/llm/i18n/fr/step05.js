// Français: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "web-data-cleaning": {
    "title": "Du web aux données d'entraînement",
    "summary": "Le labo aspire 100 pages web et n'en garde qu'environ 15 : les filtres de langue, qualité et doublons jettent l'essentiel du web avant le moindre token d'entraînement.",
    "nodes": {
      "web": {
        "label": "Crawl web",
        "sub": "100 pages"
      },
      "ext": {
        "label": "Extraire",
        "sub": "HTML → texte"
      },
      "lang": {
        "label": "Langue",
        "sub": "garder l'anglais"
      },
      "qual": {
        "label": "Qualité",
        "sub": "règles + classifieur"
      },
      "dedup": {
        "label": "Dédoublonner",
        "sub": "quasi-copies dehors"
      },
      "pii": {
        "label": "Données perso",
        "sub": "e-mails, IP"
      },
      "tok": {
        "label": "Tokeniser",
        "sub": "texte → ids"
      },
      "out": {
        "label": "Jeu d'entraînement",
        "sub": "15 pages gardées"
      },
      "bin": {
        "label": "Jeté",
        "sub": "0 page"
      }
    },
    "edges": {
      "q-d": "30 pages"
    },
    "steps": [
      {
        "title": "Aspirer le web, puis retirer le HTML",
        "text": [
          "Le labo part d'un <b>crawl web</b> comme Common Crawl, des milliards de pages enregistrées en HTML brut. Suivez 100 d'entre elles (chiffres illustratifs).",
          "On extrait d'abord le texte : menus, pubs, scripts et pieds de page sont coupés."
        ],
        "metrics": [
          {
            "label": "Pages",
            "value": "100"
          }
        ],
        "flows": [
          "100 pages"
        ]
      },
      {
        "title": "Garder les bonnes langues",
        "text": [
          "Un <b>détecteur de langue</b> rapide étiquette chaque page. Pour un modèle centré sur l'anglais, 45 des 100 pages sont dans d'autres langues et sont écartées."
        ],
        "subs": {
          "lang": "55 en anglais",
          "bin": "45 pages"
        },
        "metrics": [
          {
            "label": "Pages restantes",
            "value": "55"
          }
        ],
        "flows": [
          "100",
          "45 autres"
        ]
      },
      {
        "title": "Écarter le bruit",
        "text": [
          "Des règles et un <b>classifieur de qualité</b> retirent le spam, les listes de mots, les textes cassés et les pages presque vides. 25 pages de plus partent.",
          "FineWeb a montré que cette étape compte parmi les plus grands leviers sur la qualité du modèle."
        ],
        "subs": {
          "qual": "30 bonnes pages",
          "bin": "70 pages"
        },
        "metrics": [
          {
            "label": "Pages restantes",
            "value": "30"
          }
        ],
        "flows": [
          "55",
          "25 bruit"
        ]
      },
      {
        "title": "Retirer les quasi-copies",
        "text": [
          "Le même article, la même licence ou fiche produit figure sur des milliers de sites. La détection de <b>quasi-doublons</b> (MinHash) n'en garde qu'une copie. Ici, la moitié des 30 pages sont des copies.",
          "Le texte répété gaspille du calcul et finit mémorisé mot pour mot."
        ],
        "subs": {
          "dedup": "15 pages uniques",
          "bin": "85 pages"
        },
        "metrics": [
          {
            "label": "Pages restantes",
            "value": "15"
          },
          {
            "label": "Jetées",
            "value": "85"
          }
        ],
        "flows": [
          "30",
          "15 copies"
        ]
      },
      {
        "title": "Masquer les données personnelles",
        "text": [
          "Les pages peuvent contenir des e-mails et des adresses IP. Ces <b>PII</b> (données personnelles) sont remplacées par des balises pour que le modèle ne puisse ni les apprendre ni les répéter."
        ],
        "flows": [
          "15"
        ],
        "callout": "ana@example.com → [EMAIL]"
      },
      {
        "title": "Tokeniser, à l'échelle du web",
        "text": [
          "Enfin le texte devient des ids de tokens. Fait en vrai, cela donne <b>FineWeb</b> : 96 archives Common Crawl filtrées en environ 15\u00A0000 milliards de tokens, du même ordre que les ~15\u00A0000 milliards de Llama 3."
        ],
        "takeaway": "L'essentiel du web est jeté. Ce qui reste est plus propre, pas seulement plus petit.",
        "metrics": [
          {
            "label": "Gardées",
            "value": "15 sur 100"
          },
          {
            "label": "FineWeb",
            "value": "~15\u00A0T tokens"
          }
        ],
        "flows": [
          "texte",
          "ids de tokens"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Une même recette de cuisine a été copiée sur 2\u00A0000 sites du crawl. Pourquoi ne garder qu'une copie ?",
        "options": [
          "Les recettes sont interdites dans les données d'entraînement",
          "Le modèle dépenserait du calcul 2\u00A0000 fois dessus et tendrait à la mémoriser mot pour mot",
          "Les doublons ralentissent le tokenizer"
        ],
        "why": "La déduplication économise du calcul et réduit la mémorisation ; voir un texte une fois apprend presque autant que le voir 2\u00A0000 fois."
      },
      {
        "q": "Le labo A entraîne sur 2\u00A0000 milliards de tokens non filtrés ; le labo B sur 1\u00A0000 milliard bien filtrés, à calcul égal. Lequel obtient en général un meilleur score ?",
        "options": [
          "Le labo A : plus de données gagne toujours",
          "Le labo B : le filtrage de qualité bat en général le volume brut",
          "Ils obtiennent le même score"
        ],
        "why": "Des jeux comme FineWeb montrent qu'un filtrage et une déduplication soignés montent les scores sur les benchmarks à budget d'entraînement égal."
      }
    ]
  },
  "next-token-loss": {
    "title": "L'unique leçon : deviner le token suivant",
    "summary": "Chaque token suivant de \"The capital of France is Paris\" est un test, noté par −ln de la probabilité que le modèle lui a donnée : 4,6 à 0,01, 0,08 à 0,92.",
    "nodes": {
      "text": {
        "label": "Texte d'entraînement",
        "sub": "\"The capital of France is Paris\""
      },
      "model": {
        "label": "Modèle 7B",
        "sub": "en entraînement"
      },
      "pred": {
        "label": "Sa prédiction après \" is\"",
        "sub": "p(\" Paris\") = ?"
      },
      "loss": {
        "label": "Loss",
        "sub": "−ln p(vrai token)"
      },
      "all": {
        "label": "Un texte, 5 tests",
        "sub": "The→capital · capital→of · of→France · France→is · is→Paris"
      }
    },
    "edges": {
      "t-m": "lit",
      "m-p": "prédit",
      "p-l": "note",
      "l-m": "gradient"
    },
    "steps": [
      {
        "title": "Cacher le mot suivant, puis deviner",
        "text": [
          "Le pré-entraînement n'a qu'une tâche : la <b>prédiction du token suivant</b>. Le modèle lit \"The capital of France is\" et doit donner une probabilité à chacun des 32\u00A0000 tokens pour la suite.",
          "Le texte lui-même contient la réponse : \" Paris\". Aucune étiquette n'est nécessaire."
        ],
        "metrics": [
          {
            "label": "Choix",
            "value": "32\u00A0000"
          },
          {
            "label": "Vraie réponse",
            "value": "\" Paris\""
          }
        ],
        "flows": [
          "5 tokens",
          "32\u00A0000 probas"
        ]
      },
      {
        "title": "Au début : 0,01 pour la bonne réponse",
        "text": [
          "Au début de l'entraînement, le modèle ne donne que 0,01 à \" Paris\". La <b>loss</b> vaut −ln de la probabilité donnée au vrai token : −ln 0,01 ≈ 4,6.",
          "Peu de probabilité sur la bonne réponse signifie une grosse loss."
        ],
        "subs": {
          "pred": "p(\" Paris\") = 0,01",
          "loss": "−ln 0,01 ≈ 4,6"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,01"
          },
          {
            "label": "Loss",
            "value": "4,6"
          }
        ],
        "flows": [
          "p = 0,01"
        ]
      },
      {
        "title": "Ajuster chaque poids",
        "text": [
          "La rétropropagation trouve le <b>gradient</b> : dans quel sens bouger chacun des 7 milliards de poids pour rendre \" Paris\" un peu plus probable. Un petit pas est fait.",
          "Chaque poids bouge d'un rien ; aucun poids isolé ne « stocke » la réponse."
        ],
        "subs": {
          "model": "poids ajustés"
        },
        "flows": [
          "ajuste 7\u00A0Md poids"
        ]
      },
      {
        "title": "Plus tard : 0,92, et une petite loss",
        "text": [
          "Après beaucoup d'<b>étapes d'entraînement</b> sur beaucoup de textes, le modèle donne 0,92 à \" Paris\". La loss vaut alors −ln 0,92 ≈ 0,08.",
          "La loss n'atteint 0 que si le modèle est sûr et juste, donc elle pousse toujours vers le vrai token."
        ],
        "subs": {
          "pred": "p(\" Paris\") = 0,92",
          "loss": "−ln 0,92 ≈ 0,08",
          "model": "en entraînement"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          },
          {
            "label": "Loss",
            "value": "0,08"
          }
        ],
        "flows": [
          "\" Paris\" 0,92",
          "p = 0,92"
        ]
      },
      {
        "title": "Chaque position est un test",
        "text": [
          "Le même passage note toutes les positions à la fois : 6 tokens donnent 5 prédictions, notées pareil. Le masque causal empêche chacune de voir sa réponse.",
          "C'est l'apprentissage <b>auto-supervisé</b> : le texte se note lui-même."
        ],
        "metrics": [
          {
            "label": "Tests par passage",
            "value": "5"
          }
        ],
        "flows": [
          "6 tokens"
        ]
      },
      {
        "title": "Des milliers de milliards de petits tests",
        "text": [
          "Le modèle Llama 2 7B a vu 2\u00A0000 milliards de tokens, soit environ 2\u00A0000 milliards de tels tests. La loss moyenne d'un lot forme la <b>courbe d'entraînement</b> que le labo regarde descendre."
        ],
        "takeaway": "Le pré-entraînement, c'est une seule question posée des milliers de milliards de fois : qu'est-ce qui vient ensuite ?",
        "subs": {
          "loss": "moyenne du lot"
        },
        "metrics": [
          {
            "label": "Tokens vus",
            "value": "2\u00A0000\u00A0Md"
          },
          {
            "label": "Tâche",
            "value": "token suivant"
          }
        ],
        "flows": [
          "lot",
          "mise à jour"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Le modèle donne au vrai token suivant une probabilité de 0,5. Quelle est la loss pour cette position (logarithme naturel) ?",
        "options": [
          "0,5",
          "environ 0,69",
          "1,0",
          "environ 4,6"
        ],
        "why": "Loss = −ln p(vrai) = −ln 0,5 ≈ 0,69. Elle ne vaut 0 qu'à p = 1 et grimpe vite quand p baisse (4,6 à 0,01)."
      },
      {
        "q": "Un document d'entraînement contient 1\u00A0000 tokens. Combien de prédictions du token suivant un forward pass note-t-il ?",
        "options": [
          "1",
          "999",
          "1\u00A0000 × 1\u00A0000"
        ],
        "why": "Chaque position sauf la dernière prédit le token suivant, toutes en parallèle grâce au masque causal."
      }
    ]
  },
  "scaling-laws": {
    "title": "Plus gros, plus de données, plus de calcul",
    "summary": "La loss baisse de façon prévisible avec la taille, les données et le calcul : le labo planifie un run 7B à partir de petits runs, et comprend pourquoi Llama 2 a utilisé 2\u00A0000\u00A0Md de tokens, pas 140\u00A0Md.",
    "nodes": {
      "small": {
        "label": "Petits runs",
        "sub": "bien moins chers"
      },
      "law": {
        "label": "Loi d'échelle",
        "sub": "loss vs calcul"
      },
      "big": {
        "label": "Gros run",
        "sub": "loss prédite"
      },
      "n": {
        "label": "Paramètres N",
        "sub": "7 milliards"
      },
      "d": {
        "label": "Tokens D",
        "sub": "? tokens"
      },
      "c": {
        "label": "Calcul",
        "sub": "6 × N × D FLOPs"
      },
      "rule": {
        "label": "Règle Chinchilla",
        "sub": "~20 tokens par paramètre"
      }
    },
    "edges": {
      "s-l": "ajuster la courbe",
      "l-b": "prédire",
      "c-b": "budget"
    },
    "steps": [
      {
        "title": "Les petits runs prédisent le gros",
        "text": [
          "Avant de dépenser des millions, le labo entraîne une série de petits modèles et trace leur loss finale en fonction du calcul dépensé. Les points tombent sur une courbe lisse.",
          "Cette courbe est une <b>loi d'échelle</b> (scaling law) : prolongez-la et vous connaissez la loss du gros run avant qu'il ne démarre."
        ],
        "metrics": [
          {
            "label": "Coût des petits runs",
            "value": "bien moindre"
          }
        ],
        "flows": [
          "losses",
          "prévision"
        ]
      },
      {
        "title": "Trois leviers, un seul budget",
        "text": [
          "L'entraînement coûte environ 6 FLOPs par paramètre et par token : <b>calcul</b> ≈ 6 × N × D. Un modèle 7B sur 2\u00A0000\u00A0Md de tokens demande 6 × 7×10⁹ × 2×10¹² = 8,4×10²² opérations.",
          "Plus de paramètres ou plus de tokens abaissent tous deux la loss, et tous deux coûtent du calcul."
        ],
        "subs": {
          "d": "2\u00A0000\u00A0Md"
        },
        "metrics": [
          {
            "label": "N",
            "value": "7 milliards"
          },
          {
            "label": "D",
            "value": "2\u00A0000\u00A0Md"
          },
          {
            "label": "Calcul",
            "value": "8,4×10²² FLOPs"
          }
        ],
        "flows": [
          "7\u00A0Md",
          "2\u00A0T",
          "8,4×10²² FLOPs"
        ]
      },
      {
        "title": "L'équilibre optimal en calcul",
        "text": [
          "À budget fixe, l'étude Chinchilla de DeepMind a trouvé la loss minimale autour de 20 tokens d'entraînement par paramètre. Cet équilibre est dit <b>compute-optimal</b>.",
          "Pour 7 milliards de paramètres : 7\u00A0Md × 20 = 140 milliards de tokens."
        ],
        "subs": {
          "d": "140\u00A0Md, optimal"
        },
        "metrics": [
          {
            "label": "Tokens / paramètre",
            "value": "20"
          },
          {
            "label": "D optimal",
            "value": "140\u00A0Md"
          }
        ],
        "callout": "7\u00A0Md × 20 = 140\u00A0Md tokens"
      },
      {
        "title": "Llama 2 a entraîné 14× au-delà, exprès",
        "text": [
          "Llama 2 7B a vu 2\u00A0000\u00A0Md de tokens, environ 14× l'« optimum » de 140 milliards (≈ 286 par paramètre). L'entraînement coûte plus cher, mais donne un meilleur modèle à taille réduite.",
          "Un petit modèle coûte peu à servir à des millions d'utilisateurs : le <b>coût d'inférence</b> pèse plus que celui de l'entraînement."
        ],
        "subs": {
          "d": "2\u00A0T, 14× plus",
          "big": "Llama 2 7B"
        },
        "metrics": [
          {
            "label": "Optimal",
            "value": "140\u00A0Md"
          },
          {
            "label": "Llama 2",
            "value": "2\u00A0T"
          },
          {
            "label": "Ratio",
            "value": "≈ 14×"
          }
        ],
        "flows": [
          "2\u00A0T",
          "meilleur 7B"
        ]
      },
      {
        "title": "Lisse, mais chaque palier coûte 10× plus",
        "text": [
          "La courbe est une loi de puissance : chaque 10× de calcul en plus réduit la loss à peu près de la même fraction, donc chaque gain est plus petit que le précédent et coûte 10× plus cher. Ce sont les <b>rendements décroissants</b>, et la raison pour laquelle les modèles de pointe mobilisent des milliers de GPU pendant des semaines."
        ],
        "takeaway": "La loss se prédit à partir de N, D et du calcul : les labos planifient les gros runs grâce aux petits.",
        "subs": {
          "law": "loi de puissance"
        },
        "flows": [
          "10× calcul",
          "gain plus petit"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Avec la règle des ~20 tokens par paramètre, environ combien de tokens est compute-optimal pour un modèle 70B ?",
        "options": [
          "140 milliards",
          "1\u00A0400 milliards",
          "14\u00A0000 milliards",
          "70 milliards"
        ],
        "why": "70 milliards × 20 = 1\u00A0400 milliards de tokens. (Chinchilla lui-même faisait 70B entraîné sur 1\u00A0400 milliards.)"
      },
      {
        "q": "Pourquoi un labo entraîne-t-il un modèle 7B sur 2\u00A0000 milliards de tokens, bien au-delà des 140 milliards compute-optimal ?",
        "options": [
          "Parce que la règle ne s'applique pas aux petits modèles",
          "Pour obtenir un meilleur modèle à une taille qui reste peu chère à servir",
          "Parce que plus de tokens rendent l'entraînement moins cher"
        ],
        "why": "Le compute-optimal ne minimise que le coût d'entraînement. Si des millions d'utilisateurs s'en servent, surentraîner un petit modèle se rentabilise par une inférence moins chère."
      }
    ]
  },
  "training-across-gpus": {
    "title": "Répartir l'entraînement sur des GPU",
    "summary": "Entraîner le modèle 7B demande 112\u00A0Go et 8,4×10²² opérations : trop gros et trop lent pour un GPU, alors le labo découpe matrices, couches et données sur 1\u00A0024 GPU.",
    "nodes": {
      "batch": {
        "label": "Données",
        "sub": "2\u00A0000\u00A0Md tokens"
      },
      "one": {
        "label": "Un H100",
        "sub": "80\u00A0Go mémoire"
      },
      "s1": {
        "label": "Serveur 1",
        "sub": "8 GPU partagent chaque matrice"
      },
      "s2": {
        "label": "Serveur 2",
        "sub": "couches 9–16"
      },
      "s3": {
        "label": "Serveur 3",
        "sub": "couches 17–24"
      },
      "s4": {
        "label": "Serveur 4",
        "sub": "couches 25–32"
      },
      "copies": {
        "label": "Copies 2–32",
        "sub": "même modèle, autres données"
      },
      "ar": {
        "label": "Moyenner gradients",
        "sub": "all-reduce"
      }
    },
    "edges": {
      "4-a": "gradients",
      "c-a": "gradients"
    },
    "steps": [
      {
        "title": "Un GPU : trop petit, trop lent",
        "text": [
          "L'entraînement demande environ 16 octets par paramètre (poids, gradients, état de l'optimiseur) : 7\u00A0Md × 16 = 112\u00A0Go. Un H100 a 80\u00A0Go, donc le modèle <b>ne tient pas</b>.",
          "Et 8,4×10²² opérations à 400\u00A0000 milliards par seconde (environ 40\u00A0% du pic d'environ 1\u00A0000\u00A0000 milliards du H100) prendraient environ 6,7 ans sur un seul GPU."
        ],
        "metrics": [
          {
            "label": "Nécessaire",
            "value": "112\u00A0Go"
          },
          {
            "label": "H100",
            "value": "80\u00A0Go"
          },
          {
            "label": "Un GPU",
            "value": "≈ 6,7 ans"
          }
        ],
        "flows": [
          "112\u00A0Go"
        ]
      },
      {
        "title": "Couper chaque matrice : tensor parallel",
        "text": [
          "Le <b>parallélisme de tenseurs</b> coupe chaque matrice de poids en 8 tranches, une par GPU d'un serveur. Chaque GPU calcule sa tranche et ils échangent les résultats à chaque couche.",
          "Cela exige des liens très rapides, donc cela reste dans un seul serveur. Mémoire par GPU : 112 ÷ 8 = 14\u00A0Go."
        ],
        "subs": {
          "s1": "8 GPU · 14\u00A0Go chacun"
        },
        "metrics": [
          {
            "label": "GPU",
            "value": "8"
          },
          {
            "label": "Par GPU",
            "value": "14\u00A0Go"
          }
        ],
        "flows": [
          "lot"
        ]
      },
      {
        "title": "Couper les couches : pipeline parallel",
        "text": [
          "Le <b>parallélisme de pipeline</b> confie 8 des 32 couches à chacun de 4 serveurs. Un lot est découpé en micro-lots qui avancent à la chaîne, pour que les 4 restent occupés.",
          "Chaque GPU ne garde plus que 112 ÷ 32 = 3,5\u00A0Go d'état, laissant la place aux activations."
        ],
        "subs": {
          "s1": "couches 1–8"
        },
        "metrics": [
          {
            "label": "GPU",
            "value": "4 × 8 = 32"
          },
          {
            "label": "Par GPU",
            "value": "3,5\u00A0Go"
          }
        ],
        "flows": [
          "micro-lot 1",
          "micro-lot 1",
          "micro-lot 2",
          "micro-lot 1"
        ]
      },
      {
        "title": "Tout dupliquer : data parallel",
        "text": [
          "Le <b>parallélisme de données</b> fait tourner 32 copies de cet ensemble de 32 GPU, chacune sur des données différentes. Après chaque étape, elles moyennent leurs gradients (un all-reduce) pour faire la même mise à jour."
        ],
        "metrics": [
          {
            "label": "Copies",
            "value": "32"
          },
          {
            "label": "Même mise à jour",
            "value": "toutes copies"
          }
        ],
        "flows": [
          "gradients",
          "gradients"
        ]
      },
      {
        "title": "1\u00A0024 GPU : des jours au lieu d'années",
        "text": [
          "Ensemble, c'est le <b>parallélisme 3D</b> : 8 × 4 × 32 = 1\u00A0024 GPU. En mise à l'échelle idéale, 6,7 ans ÷ 1\u00A0024 ≈ 2,4 jours.",
          "Les vrais runs perdent du temps en communications et en pannes de GPU. Les modèles de pointe utilisent des milliers de GPU pendant des semaines."
        ],
        "takeaway": "Coupez les matrices dans un serveur, les couches entre serveurs, et les données entre copies.",
        "metrics": [
          {
            "label": "GPU",
            "value": "1\u00A0024"
          },
          {
            "label": "Temps idéal",
            "value": "≈ 2,4 jours"
          }
        ],
        "flows": [
          "lot",
          "gradients",
          "gradients"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Quel type de parallélisme demande les liens les plus rapides et reste donc dans un même serveur ?",
        "options": [
          "Le parallélisme de données",
          "Le parallélisme de tenseurs",
          "Le parallélisme de pipeline"
        ],
        "why": "Les GPU en parallélisme de tenseurs échangent des résultats partiels dans chaque couche, plusieurs fois par étape ; les copies de données n'échangent les gradients qu'une fois par étape."
      },
      {
        "q": "En parallélisme de données, qu'échangent les copies après chaque étape d'entraînement ?",
        "options": [
          "Leurs données d'entraînement",
          "Leurs gradients, qui sont moyennés",
          "Rien : chaque copie entraîne son propre modèle"
        ],
        "why": "Moyenner les gradients (all-reduce) donne la même mise à jour à chaque copie, si bien qu'elles restent un seul modèle identique entraîné sur plus de données."
      }
    ]
  }
});
