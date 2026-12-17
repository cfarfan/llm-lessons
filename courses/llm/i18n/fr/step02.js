// Français: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "tokens-to-ids": {
    "title": "Le texte devient des ids de tokens",
    "summary": "Le prompt d'Ana est découpé en 5 morceaux connus puis remplacé par 5 nombres ; un mot rare est découpé en morceaux plus petits.",
    "nodes": {
      "ana": {
        "label": "Prompt d'Ana",
        "sub": "\"The capital of France is\""
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "découpe le texte en morceaux"
      },
      "pieces": {
        "label": "Tokens",
        "sub": "The · capital · of · France · is"
      },
      "vocab": {
        "label": "Vocabulaire",
        "sub": "chaque morceau a un id"
      },
      "ids": {
        "label": "Ids de tokens",
        "sub": "464 · 3139 · 286 · 4881 · 318"
      },
      "bpe": {
        "label": "Choix des morceaux",
        "sub": "fusionner la paire la plus fréquente, encore et encore"
      }
    },
    "edges": {
      "a-t": "texte",
      "t-p": "couper",
      "p-v": "chercher",
      "v-i": "ids"
    },
    "steps": [
      {
        "title": "Un modèle ne peut pas lire des lettres",
        "text": [
          "Le modèle ne fait que du calcul : les 24 caractères d'Ana doivent d'abord devenir des nombres.",
          "C'est le rôle du <b>tokenizer</b>. Il tourne avant et après le modèle, transformant le texte en nombres et les nombres en texte."
        ],
        "metrics": [
          {
            "label": "Caractères",
            "value": "24"
          }
        ],
        "flows": [
          "texte"
        ]
      },
      {
        "title": "Découper en morceaux connus",
        "text": [
          "Le tokenizer découpe le texte en morceaux déjà vus. Chaque morceau est un <b>token</b>.",
          "Les mots courants font un seul token, et l'espace devant le mot en fait partie : \" capital\", pas \"capital\". 24 caractères, 5 tokens."
        ],
        "metrics": [
          {
            "label": "Tokens",
            "value": "5"
          },
          {
            "label": "Caractères par token",
            "value": "≈ 4,8"
          }
        ],
        "flows": [
          "5 tokens"
        ],
        "callout": "\"The\" \" capital\" \" of\" \" France\" \" is\""
      },
      {
        "title": "Chaque morceau a un id",
        "text": [
          "La liste fixe de tous les morceaux connus par le tokenizer est son <b>vocabulaire</b>. La position de chaque morceau dans la liste est son id.",
          "Dans la liste de 50\u00A0257 de GPT-2, \" France\" est 4881. Notre modèle 7B a sa propre liste de 32\u00A0000, avec d'autres ids."
        ],
        "takeaway": "Texte → tokens → ids. Le modèle ne voit jamais que les ids.",
        "metrics": [
          {
            "label": "Vocabulaire GPT-2",
            "value": "50\u00A0257"
          },
          {
            "label": "Modèle 7B",
            "value": "32\u00A0000"
          }
        ],
        "flows": [
          " France",
          "4881"
        ]
      },
      {
        "title": "Un mot rare se coupe en morceaux",
        "text": [
          "Ana tape <em>counterintuitively</em>. Il n'existe pas d'un seul bloc dans le vocabulaire de GPT-2, alors il est coupé en morceaux connus : counter · intuitive · ly, 3 tokens.",
          "Les morceaux plus petits qu'un mot sont des <b>sous-mots</b>. Tout texte peut s'écrire avec eux, jusqu'à l'octet, donc aucun mot n'est jamais inconnu."
        ],
        "subs": {
          "ana": "\"counterintuitively\"",
          "pieces": "counter · intuitive · ly"
        },
        "metrics": [
          {
            "label": "Mots",
            "value": "1"
          },
          {
            "label": "Tokens",
            "value": "3"
          }
        ],
        "flows": [
          "counterintuitively",
          "3 tokens"
        ]
      },
      {
        "title": "Les morceaux ont été appris sur du texte",
        "text": [
          "Personne n'a écrit le vocabulaire. Le <b>byte-pair encoding</b> part des octets isolés et fusionne sans cesse la paire la plus fréquente dans un grand corpus, jusqu'à remplir la liste.",
          "Les mots fréquents finissent entiers ; les rares restent en morceaux. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/bpe-tokenization\">BPE étape par étape</a>."
        ],
        "takeaway": "Le texte courant coûte peu de tokens ; le texte rare en coûte beaucoup.",
        "subs": {
          "ana": "\"The capital of France is\"",
          "pieces": "The · capital · of · France · is",
          "vocab": "32\u00A0000 morceaux appris"
        },
        "flows": [
          "fusions"
        ],
        "callout": "\"t\" + \"h\" → \"th\", puis \"th\" + \"e\" → \"the\" …"
      }
    ],
    "quiz": [
      {
        "q": "Un modèle a un contexte de 4\u00A0096 tokens. Environ combien de mots anglais y tiennent ?",
        "options": [
          "Exactement 4\u00A0096",
          "Environ 3\u00A0000, car les mots courants prennent un token et les rares plusieurs",
          "Environ 16\u00A0000, un par caractère",
          "Cela dépend uniquement du nombre de phrases"
        ],
        "why": "Les limites se comptent en tokens, pas en mots. En anglais, on compte environ 0,75 mot par token, soit environ 3\u00A0000 mots pour 4\u00A0096 tokens."
      },
      {
        "q": "Une équipe passe à un modèle avec un autre tokenizer mais continue d'envoyer les ids de tokens de l'ancien modèle. Que se passe-t-il ?",
        "options": [
          "Rien, les ids sont standardisés entre modèles",
          "Les ids pointent vers d'autres morceaux dans le nouveau vocabulaire, donc le modèle lit du charabia",
          "Le nouveau modèle les convertit automatiquement",
          "Seuls les mots rares sont touchés"
        ],
        "why": "Chaque tokenizer a son propre vocabulaire et sa propre numérotation. 4881 est \" France\" dans GPT-2 et autre chose ailleurs : envoyez toujours du texte, ou les ids du bon tokenizer."
      }
    ]
  },
  "embeddings-meaning-as-direction": {
    "title": "Chaque id devient un vecteur",
    "summary": "L'id de token 4881 (\" France\" dans GPT-2) choisit une ligne de 4\u00A0096 nombres. Sur un croquis 2D, les mots proches se voisinent et le pas d'homme à femme égale celui de roi à reine.",
    "nodes": {
      "id": {
        "label": "Id de token",
        "sub": "id GPT-2 4881 =\u00A0\"\u00A0France\""
      },
      "table": {
        "label": "Table d'embeddings",
        "sub": "32\u00A0000 lignes × 4\u00A0096"
      },
      "france": {
        "label": "France",
        "sub": "ligne 4881"
      },
      "italy": {
        "label": "Italie",
        "sub": "proche de France"
      },
      "man": {
        "label": "homme",
        "sub": "(1, 1)"
      },
      "woman": {
        "label": "femme",
        "sub": "(1, 3)"
      },
      "king": {
        "label": "roi",
        "sub": "(5, 1)"
      },
      "queen": {
        "label": "reine",
        "sub": "(5, 3)"
      }
    },
    "edges": {
      "i-t": "ligne 4881",
      "t-f": "vecteur",
      "f-i": "proche",
      "m-w": "+ (0, 2)",
      "k-q": "+ (0, 2)"
    },
    "groups": {
      "map": "Croquis 2D jouet de l'espace vectoriel"
    },
    "steps": [
      {
        "title": "Un id choisit une ligne",
        "text": [
          "Le modèle garde une table avec une ligne par token du vocabulaire : 32\u00A0000 lignes de 4\u00A0096 nombres. L'id 4881 (\" France\" dans GPT-2, gardé ici comme étiquette) choisit la ligne 4881.",
          "Cette ligne est l'<b>embedding</b> du token, un vecteur : une liste de nombres qu'on peut aussi lire comme un point dans l'espace."
        ],
        "metrics": [
          {
            "label": "Table",
            "value": "32\u00A0000 × 4\u00A0096"
          },
          {
            "label": "Nombres",
            "value": "≈ 131 millions"
          }
        ],
        "flows": [
          "4881",
          "4\u00A0096 nombres"
        ],
        "callout": "ligne 4881 : 0,012 ; −0,31 ; 0,27 ; … (4\u00A0096)"
      },
      {
        "title": "Les mots employés pareil sont proches",
        "text": [
          "Aplatissez 4\u00A0096 dimensions en un croquis 2D et France atterrit juste à côté d'Italie : les deux apparaissent dans les mêmes types de phrases.",
          "La proximité se mesure par l'angle entre vecteurs, la <b>similarité cosinus</b>. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/embeddings-cosine-similarity\">En savoir plus sur le cosinus</a>."
        ],
        "metrics": [
          {
            "label": "France · Italie",
            "value": "proches"
          }
        ],
        "flows": [
          "similaire"
        ]
      },
      {
        "title": "Un déplacement peut avoir un sens",
        "text": [
          "Dans ce croquis jouet, homme est en (1, 1) et femme en (1, 3). Le déplacement entre eux, (0, 2), est une <b>direction</b>.",
          "Les directions dans l'espace peuvent représenter des idées : ici, en gros, « masculin → féminin »."
        ],
        "metrics": [
          {
            "label": "homme → femme",
            "value": "+ (0, 2)"
          }
        ],
        "flows": [
          "+ (0, 2)"
        ]
      },
      {
        "title": "Le même déplacement marche ailleurs",
        "text": [
          "Roi est en (5, 1). Ajoutez le même (0, 2) et vous tombez sur (5, 3) : reine.",
          "Ainsi roi − homme + femme ≈ reine. Cette <b>arithmétique vectorielle</b> ne marche qu'approximativement en vrai, mais elle montre que le sens est stocké en géométrie."
        ],
        "takeaway": "Sens proche → points voisins ; relation → direction.",
        "flows": [
          "+ (0, 2)",
          "+ (0, 2)"
        ],
        "callout": "(5,1) − (1,1) + (1,3) = (5,3)"
      },
      {
        "title": "Personne n'a placé ces points",
        "text": [
          "La table commence avec des nombres aléatoires. L'entraînement ajuste chaque ligne, comme n'importe quel poids, jusqu'à ce que les tokens utilisés dans des contextes proches aient des vecteurs proches.",
          "Les embeddings sont donc <b>appris</b> : 131 millions des 7 milliards de paramètres de notre modèle vivent dans cette seule table."
        ],
        "takeaway": "Un embedding est une ligne de nombres apprise ; sa position porte du sens.",
        "subs": {
          "table": "apprise à l'entraînement"
        },
        "metrics": [
          {
            "label": "Table",
            "value": "≈ 131\u00A0M paramètres"
          },
          {
            "label": "Part des 7B",
            "value": "≈ 2\u00A0%"
          }
        ],
        "flows": [
          "4881",
          "ligne apprise"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dans l'espace d'embeddings d'un modèle, « lundi » et « mardi » sont très proches. Pourquoi ?",
        "options": [
          "Quelqu'un a regroupé les jours de la semaine à la main",
          "Ils apparaissent dans des contextes très similaires dans les textes d'entraînement",
          "Leurs ids de tokens se suivent",
          "Ils ont le même nombre de lettres"
        ],
        "why": "Les embeddings s'apprennent par l'usage. Les mots qui occupent les mêmes places dans les phrases sont poussés vers des vecteurs proches."
      },
      {
        "q": "Un modèle a un vocabulaire de 50\u00A0000 tokens et des vecteurs de 1\u00A0024 nombres. Quelle est la taille de sa table d'embeddings ?",
        "options": [
          "51\u00A0024 nombres",
          "Environ 51 millions de nombres",
          "Environ 1 milliard de nombres",
          "1\u00A0024 nombres"
        ],
        "why": "Une ligne par token, une colonne par dimension : 50\u00A0000 × 1\u00A0024 = 51\u00A0200\u00A0000 ≈ 51 millions de nombres."
      }
    ]
  },
  "why-rnns-forget": {
    "title": "Pourquoi lire un mot à la fois a échoué",
    "summary": "Un ancien modèle lit une phrase de 20 mots un par un et a oublié le sujet quand il arrive au verbe.",
    "nodes": {
      "w2": {
        "label": "Mot 2",
        "sub": "« clés »"
      },
      "m2": {
        "label": "Mémoire 2",
        "sub": "clés : 100\u00A0%"
      },
      "m10": {
        "label": "Mémoire 10",
        "sub": "clés : ?"
      },
      "m19": {
        "label": "Mémoire 19",
        "sub": "clés : ?"
      },
      "verb": {
        "label": "Mot 20",
        "sub": "« sont » ou « est » ?"
      },
      "sent": {
        "label": "La phrase",
        "sub": "Les clés qu'Ana a laissées sur la grande table près de la fenêtre dans cette vieille maison l'hiver dernier ___"
      }
    },
    "edges": {
      "w-m": "écrire",
      "m2-10": "8 mots",
      "m10-19": "9 mots",
      "m19-v": "deviner",
      "att": "regarder en arrière"
    },
    "steps": [
      {
        "title": "Le verbe dépend du mot 2",
        "text": [
          "Pour bien écrire le mot 20, un modèle doit se souvenir du mot 2 : « clés » est au pluriel, donc le verbe est « sont », pas « est ».",
          "Un lien entre mots éloignés est une <b>dépendance longue distance</b>. Le langage en est plein."
        ],
        "metrics": [
          {
            "label": "Distance",
            "value": "18 mots"
          }
        ]
      },
      {
        "title": "Un mot à la fois, une seule mémoire",
        "text": [
          "Un réseau récurrent (RNN) lit le mot 1, puis le mot 2, puis le mot 3, en mettant à jour une mémoire de taille fixe après chacun. Cette mémoire est l'<b>état caché</b>.",
          "« clés » y est fortement inscrit au mot 2."
        ],
        "metrics": [
          {
            "label": "« clés » en mémoire",
            "value": "100\u00A0%"
          }
        ],
        "flows": [
          "clés",
          "mémoire"
        ]
      },
      {
        "title": "Chaque nouveau mot écrase un peu",
        "text": [
          "La mémoire garde la même taille quelle que soit la phrase, donc chaque nouveau mot chasse un peu l'ancien contenu. Supposons que 80\u00A0% survive à chaque mot (nombre jouet) : après 8 mots, il reste 0,8⁸ ≈ 17\u00A0% de « clés ».",
          "Les versions à portes appelées <b>LSTM</b> gardent plus, mais les longs textes s'effacent quand même."
        ],
        "subs": {
          "m10": "clés : 17\u00A0%"
        },
        "metrics": [
          {
            "label": "« clés » en mémoire",
            "value": "17\u00A0%"
          }
        ],
        "flows": [
          "× 0,8 par mot"
        ]
      },
      {
        "title": "Au mot 20, le sujet a disparu",
        "text": [
          "Après 17 mises à jour il ne reste que 0,8¹⁷ ≈ 2\u00A0%. Les noms les plus proches sont « maison » et « hiver », alors le modèle écrit « est ». Faux.",
          "L'entraînement peine à corriger cela : la faute qui remonte 18 étapes rétrécit pareillement, c'est le <b>gradient évanescent</b> (vanishing gradient)."
        ],
        "subs": {
          "m19": "clés : 2\u00A0%",
          "verb": "« est » (faux)"
        },
        "metrics": [
          {
            "label": "« clés » en mémoire",
            "value": "≈ 2\u00A0%"
          }
        ],
        "flows": [
          "s'efface",
          "« est »"
        ]
      },
      {
        "title": "Et c'est lent",
        "text": [
          "Le mot 20 ne peut pas commencer avant la fin du mot 19. Une phrase de 20 mots demande 20 étapes à la file, et un texte de 4\u00A0096 tokens, 4\u00A0096 étapes.",
          "Ce travail <b>séquentiel</b> laisse un GPU, fait pour exécuter des milliers d'opérations à la fois, presque oisif."
        ],
        "metrics": [
          {
            "label": "Étapes à la file",
            "value": "20"
          },
          {
            "label": "En même temps",
            "value": "1"
          }
        ],
        "flows": [
          "3…10",
          "11…19",
          "20"
        ]
      },
      {
        "title": "La solution : regarder en arrière directement",
        "text": [
          "Et si le mot 20 pouvait regarder directement chaque mot précédent au lieu d'un résumé effacé ? C'est l'<b>attention</b> : « sont » retrouve « clés » en un saut.",
          "Chaque position peut le faire en même temps, ce qui convient aux GPU. Toute l'étape suivante y est consacrée."
        ],
        "takeaway": "Une mémoire unique s'efface et avance en file ; l'attention regarde en arrière directement et en parallèle.",
        "subs": {
          "verb": "« sont » (juste)"
        },
        "metrics": [
          {
            "label": "Sauts vers le mot 2",
            "value": "1"
          },
          {
            "label": "En parallèle",
            "value": "les 20"
          }
        ],
        "flows": [
          "regarder en arrière"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un RNN doit résumer un contrat de 2\u00A0000 mots. Quelle partie risque-t-il le plus de rater ?",
        "options": [
          "Le dernier paragraphe",
          "Les détails des premières pages, le temps d'arriver à la fin",
          "Rien : sa mémoire grandit avec le texte",
          "Uniquement les nombres"
        ],
        "why": "Sa mémoire a une taille fixe et est écrasée mot après mot, si bien que les détails du début s'effacent le plus à la fin."
      },
      {
        "q": "Outre l'oubli, pourquoi les RNN étaient-ils difficiles à entraîner sur d'immenses corpus ?",
        "options": [
          "Ils exigent des données étiquetées",
          "Chaque mot attend le précédent, donc le calcul ne peut pas se répartir sur les nombreux cœurs d'un GPU",
          "Ils ne peuvent pas utiliser de gradients",
          "Ils ne marchent que sur des mots courts"
        ],
        "why": "Les étapes séquentielles ne peuvent pas tourner en même temps. L'attention traite toutes les positions en parallèle, ce qui a permis aux transformers de passer à l'échelle."
      }
    ]
  }
});
