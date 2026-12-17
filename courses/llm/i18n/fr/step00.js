// Français: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "one-prompt-journey": {
    "title": "Un prompt, un token",
    "summary": "Ana tape \"The capital of France is\" et suit sa phrase dans toute la machine jusqu'à ce que \" Paris\" sorte et que la boucle recommence.",
    "nodes": {
      "ana": {
        "label": "Prompt d'Ana",
        "sub": "\"The capital of France is\""
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "5 tokens → 5 ids"
      },
      "emb": {
        "label": "Embeddings",
        "sub": "5 × 4\u00A0096 nombres"
      },
      "layers": {
        "label": "32 couches",
        "sub": "mélangent les 5 vecteurs"
      },
      "scores": {
        "label": "Scores",
        "sub": "1 par token : 32\u00A0000"
      },
      "pick": {
        "label": "Choisir",
        "sub": "\" Paris\" (0,92)"
      }
    },
    "edges": {
      "a-t": "texte",
      "t-e": "ids",
      "e-l": "vecteurs",
      "l-s": "dernier vecteur",
      "s-p": "probabilités",
      "p-a": "ajouter"
    },
    "steps": [
      {
        "title": "Ana tape cinq mots",
        "text": [
          "Ana tape <em>The capital of France is</em> et appuie sur Entrée. Un grand modèle de langage fait une seule chose avec cela : il devine le <b>token suivant</b>, un petit morceau de texte.",
          "Suivez le prompt dans la machine, boîte par boîte."
        ],
        "metrics": [
          {
            "label": "Mots tapés",
            "value": "5"
          }
        ]
      },
      {
        "title": "Le texte devient des ids de tokens",
        "text": [
          "Un modèle ne peut pas lire des lettres. Le <b>tokenizer</b> découpe le texte en morceaux qu'il connaît et remplace chacun par un nombre.",
          "Le prompt d'Ana devient 5 tokens : The, capital, of, France, is."
        ],
        "metrics": [
          {
            "label": "Tokens",
            "value": "5"
          }
        ],
        "flows": [
          "texte"
        ],
        "callout": "Ids GPT-2 : 464 · 3139 · 286 · 4881 · 318"
      },
      {
        "title": "Chaque id devient une liste de nombres",
        "text": [
          "Chaque id choisit une ligne dans une table. Cette ligne est un <b>embedding</b> : 4\u00A0096 nombres qui représentent le token.",
          "Le prompt est maintenant 5 listes de 4\u00A0096 nombres, soit 20\u00A0480 nombres en tout. À partir d'ici, tout n'est que calcul."
        ],
        "metrics": [
          {
            "label": "Nombres par token",
            "value": "4\u00A0096"
          },
          {
            "label": "Pour 5 tokens",
            "value": "20\u00A0480"
          }
        ],
        "flows": [
          "5 ids"
        ]
      },
      {
        "title": "32 couches mélangent les tokens",
        "text": [
          "Les vecteurs traversent 32 <b>couches</b>. Dans chacune, chaque token regarde les tokens précédents, en tire ce dont il a besoin, puis est retravaillé.",
          "Tout en haut, le vecteur de <em>is</em> porte l'idée « une capitale, celle de la France, arrive ensuite »."
        ],
        "metrics": [
          {
            "label": "Couches",
            "value": "32"
          },
          {
            "label": "Paramètres",
            "value": "7 milliards"
          }
        ],
        "flows": [
          "5 vecteurs"
        ]
      },
      {
        "title": "Un score pour chaque token connu",
        "text": [
          "Seul le dernier vecteur sert. Il est transformé en un score pour chacun des 32\u00A0000 tokens du vocabulaire, puis en <b>probabilités</b> dont la somme vaut 1.",
          "\" Paris\" obtient 0,92, \" the\" 0,03, \" a\" 0,02, \" located\" 0,01 (valeurs illustratives)."
        ],
        "subs": {
          "scores": "Paris 0,92 · the 0,03 · a 0,02"
        },
        "metrics": [
          {
            "label": "Vocabulaire",
            "value": "32\u00A0000"
          },
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "dernier vecteur"
        ]
      },
      {
        "title": "Choisir, ajouter, recommencer",
        "text": [
          "Le modèle choisit \" Paris\" et l'ajoute à la suite. Le prompt compte maintenant 6 tokens, et tout le trajet recommence pour trouver le suivant.",
          "Un token par passage, jusqu'à un token d'arrêt ou une limite de longueur. Générer du texte ainsi s'appelle <b>autorégressif</b>."
        ],
        "takeaway": "Un LLM est une boucle : texte en entrée, un token en sortie, on ajoute, on recommence.",
        "subs": {
          "ana": "\"The capital of France is Paris\""
        },
        "metrics": [
          {
            "label": "Tokens maintenant",
            "value": "6"
          },
          {
            "label": "Tokens par passage",
            "value": "1"
          }
        ],
        "flows": [
          "0,92",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ana demande une réponse de 300 tokens. Environ combien de passages dans les 32 couches le modèle fait-il pour l'écrire ?",
        "options": [
          "1, toute la réponse sort d'un coup",
          "Environ 32, un par couche",
          "Environ 300, un par token",
          "Environ 32\u00A0000, un par token du vocabulaire"
        ],
        "why": "Chaque passage produit un token, qui est ajouté avant le passage suivant. Une réponse de 300 tokens demande environ 300 passages."
      },
      {
        "q": "Où le choix de \" Paris\" par le modèle a-t-il réellement lieu ?",
        "options": [
          "Le tokenizer le cherche dans une table de faits",
          "Le dernier vecteur devient des probabilités sur les 32\u00A0000 tokens et l'un d'eux est choisi",
          "L'embedding de \" France\" contient déjà le mot \" Paris\"",
          "Les 32 couches votent chacune pour un mot"
        ],
        "why": "Seule l'étape finale choisit : les scores sur tout le vocabulaire deviennent des probabilités, et le token suivant y est tiré."
      }
    ]
  },
  "what-a-model-is": {
    "title": "Un modèle n'est que des nombres",
    "summary": "Un modèle 7B est un fichier de 14\u00A0Go contenant 7 milliards de nombres. Le même code avec des nombres aléatoires babille ; avec des nombres entraînés, il dit \" Paris\".",
    "nodes": {
      "w": {
        "label": "Fichier de poids",
        "sub": "7\u00A0000\u00A0000\u00A0000 nombres"
      },
      "code": {
        "label": "Code du modèle",
        "sub": "quelques centaines de lignes"
      },
      "ana": {
        "label": "Ana",
        "sub": "\"The capital of France is\""
      },
      "out": {
        "label": "Sortie",
        "sub": "token suivant"
      },
      "lab": {
        "label": "Le labo",
        "sub": "des milliers de GPU"
      }
    },
    "edges": {
      "a-c": "prompt",
      "w-c": "charge",
      "c-o": "token",
      "l-w": "ajuste"
    },
    "steps": [
      {
        "title": "Téléchargez un modèle, obtenez un fichier",
        "text": [
          "Téléchargez un modèle « 7B » et vous obtenez un gros fichier. À l'intérieur se trouvent 7 milliards de nombres appelés <b>poids</b> (ou paramètres).",
          "Aucun mot, aucun fait, aucune règle écrite par quiconque. Juste des nombres."
        ],
        "metrics": [
          {
            "label": "Poids",
            "value": "7 milliards"
          }
        ]
      },
      {
        "title": "Chaque nombre prend 2 octets",
        "text": [
          "Chaque poids est stocké sur 16 bits : 2 octets. 7 milliards × 2 octets = 14\u00A0Go, d'où la taille énorme des fichiers de modèles.",
          "Voyez chaque poids comme un <b>bouton</b> sur une immense table de mixage."
        ],
        "subs": {
          "w": "7 milliards de boutons · 14\u00A0Go"
        },
        "metrics": [
          {
            "label": "Octets chacun",
            "value": "2"
          },
          {
            "label": "Taille fichier",
            "value": "14\u00A0Go"
          }
        ],
        "callout": "0.0132, -0.4107, 0.2290, …"
      },
      {
        "title": "Un petit code transforme les boutons en réponses",
        "text": [
          "Le <b>code du modèle</b> est court : quelques centaines de lignes qui multiplient et additionnent les nombres du prompt avec les poids.",
          "C'est le même pour tous les modèles de cette forme. Le code dit comment calculer ; les poids décident de ce qui sort."
        ],
        "metrics": [
          {
            "label": "Code",
            "value": "~ 300 lignes"
          },
          {
            "label": "Poids",
            "value": "14\u00A0Go"
          }
        ],
        "flows": [
          "14\u00A0Go",
          "prompt",
          "token"
        ]
      },
      {
        "title": "Boutons aléatoires : du charabia",
        "text": [
          "Réglez les 7 milliards de boutons au hasard et exécutez le même code. Ana reçoit n'importe quoi.",
          "Tout modèle commence là : l'<b>initialisation aléatoire</b>. Le code va bien ; les nombres ne veulent encore rien dire."
        ],
        "subs": {
          "w": "valeurs aléatoires"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "≈ 1 sur 32\u00A0000"
          }
        ],
        "flows": [
          "prompt",
          "zq"
        ],
        "callout": "\"…is zq lamp ownership 77\""
      },
      {
        "title": "L'entraînement ne change que les nombres",
        "text": [
          "Le labo montre au modèle des milliers de milliards de tokens de texte. Après chaque lot, chaque bouton est ajusté d'un rien vers de meilleures prédictions.",
          "C'est cela l'<b>entraînement</b>. Il n'écrit jamais de code ni de règles ; il ne change que les 7 milliards de nombres."
        ],
        "subs": {
          "w": "entraîné sur 2\u00A0000\u00A0Md tokens"
        },
        "metrics": [
          {
            "label": "Texte d'entraînement",
            "value": "2\u00A0000\u00A0Md tokens"
          },
          {
            "label": "Calcul",
            "value": "GPU × semaines"
          }
        ],
        "flows": [
          "ajuste"
        ]
      },
      {
        "title": "Boutons entraînés : Paris",
        "text": [
          "Même code, même prompt, nouveaux nombres. Cette fois, la sortie est \" Paris\" avec une probabilité de 0,92.",
          "Un <b>modèle</b>, c'est donc du code plus des poids, et tout ce qu'il a appris vit dans les poids. Changez le fichier et vous changez de modèle."
        ],
        "takeaway": "Même code, autres nombres, autre modèle. L'entraînement ne change que les nombres.",
        "subs": {
          "out": "\" Paris\" (0,92)"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "14\u00A0Go",
          "prompt",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Deux entreprises publient des modèles 7B utilisant exactement le même code. Pourquoi peuvent-ils se comporter de manière totalement différente ?",
        "options": [
          "L'une d'elles a forcément modifié le code en secret",
          "Leurs poids diffèrent, car ils ont été entraînés sur des données différentes",
          "Un fichier fait 14\u00A0Go et l'autre 7\u00A0Go",
          "Ils utilisent des tokenizers différents ; les poids n'importent pas"
        ],
        "why": "Le comportement réside dans les poids. Une même architecture entraînée sur d'autres données produit d'autres nombres, donc un autre modèle."
      },
      {
        "q": "Un modèle de 13 milliards de paramètres est stocké avec 2 octets par poids. Quelle est la taille approximative du fichier ?",
        "options": [
          "13\u00A0Go",
          "26\u00A0Go",
          "6,5\u00A0Go",
          "2\u00A0Go"
        ],
        "why": "13 milliards de poids × 2 octets = 26 milliards d'octets ≈ 26\u00A0Go. Paramètres × octets par paramètre donne la taille."
      }
    ]
  }
});
