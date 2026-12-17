// Français: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "memory-math": {
    "title": "Calcul mémoire : pourquoi les GPU attendent",
    "summary": "Ana discute avec un modèle 7B sur un H100 : chaque token fait défiler les 14\u00A0Go de poids depuis la mémoire, donc un utilisateur plafonne à ~240 tokens/s, et le batching partage cette lecture.",
    "nodes": {
      "hbm": {
        "label": "Mémoire GPU",
        "sub": "80\u00A0Go · 14\u00A0Go de poids",
        "tag": "HBM"
      },
      "cores": {
        "label": "Cœurs GPU",
        "sub": "font les calculs"
      },
      "ana": {
        "label": "Ana",
        "sub": "attend chaque token"
      },
      "others": {
        "label": "15 autres users",
        "sub": "discutent en même temps"
      }
    },
    "edges": {
      "h-c": "3,35\u00A0To/s",
      "c-a": "token",
      "c-o": "15 tokens"
    },
    "steps": [
      {
        "title": "Le modèle vit dans la mémoire GPU",
        "text": [
          "Ana discute avec le modèle 7B qui tourne sur un H100. Ses 7 milliards de poids, à 2 octets chacun, occupent 14\u00A0Go sur les 80\u00A0Go du GPU.",
          "Cette mémoire rapide collée à la puce est la <b>HBM</b> (high-bandwidth memory). Les cœurs ne calculent que sur ce qu'elle leur envoie."
        ],
        "metrics": [
          {
            "label": "Poids",
            "value": "14\u00A0Go"
          },
          {
            "label": "Mémoire GPU",
            "value": "80\u00A0Go"
          }
        ]
      },
      {
        "title": "Chaque token lit tous les poids",
        "text": [
          "Pour produire un token, les 32 couches tournent : chacun des 14\u00A0Go de poids doit donc voyager jusqu'aux cœurs une fois.",
          "La <b>bande passante mémoire</b> du H100 est de 3,35\u00A0To/s. 14\u00A0Go ÷ 3,35\u00A0To/s ≈ 4,2\u00A0ms, rien que pour déplacer les nombres."
        ],
        "metrics": [
          {
            "label": "Bande passante",
            "value": "3,35\u00A0To/s"
          },
          {
            "label": "Temps de lecture",
            "value": "≈ 4,2\u00A0ms"
          }
        ],
        "flows": [
          "14\u00A0Go"
        ]
      },
      {
        "title": "Le calcul est la partie rapide",
        "text": [
          "L'arithmétique représente environ 2 opérations par poids : 14 milliards par token. À environ 1\u00A0000\u00A0000 milliards d'opérations par seconde, cela prend environ 0,014\u00A0ms.",
          "Les cœurs restent donc oisifs plus de 99\u00A0% du temps, à attendre les données. La génération est <b>limitée par la mémoire</b> (memory-bound)."
        ],
        "takeaway": "Pour un seul utilisateur, déplacer les poids coûte ~300× plus de temps que le calcul.",
        "subs": {
          "cores": "oisifs, en attente"
        },
        "metrics": [
          {
            "label": "Calcul",
            "value": "≈ 0,014\u00A0ms"
          },
          {
            "label": "Mémoire",
            "value": "≈ 4,2\u00A0ms"
          }
        ],
        "flows": [
          "chargement…"
        ]
      },
      {
        "title": "Une limite de vitesse pour un utilisateur",
        "text": [
          "Un token toutes les 4,2\u00A0ms signifie au plus environ 240 tokens par seconde pour Ana, quelle que soit la vitesse des cœurs.",
          "Cette phase token par token est le <b>decode</b>. Les vrais serveurs restent sous ce plafond, fixé par bande passante ÷ taille du modèle."
        ],
        "subs": {
          "cores": "font les calculs",
          "ana": "≤ 240 tokens/s"
        },
        "metrics": [
          {
            "label": "Par token",
            "value": "≈ 4,2\u00A0ms"
          },
          {
            "label": "Vitesse max",
            "value": "≈ 240 tok/s"
          }
        ],
        "flows": [
          "14\u00A0Go",
          "1 token"
        ]
      },
      {
        "title": "Le batching partage la lecture",
        "text": [
          "Servez 16 utilisateurs ensemble : les poids sont lus une fois, puis utilisés pour 16 tokens. Le calcul monte à environ 0,22\u00A0ms, toujours loin sous 4,2\u00A0ms.",
          "Avec le <b>batching</b>, chaque utilisateur garde ~240 tokens/s et le GPU produit environ 3\u00A0800 tokens/s au total. Voir <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/kv-cache-continuous-batching\">KV cache et batching continu</a>."
        ],
        "takeaway": "Une lecture des poids, plusieurs tokens : voilà pourquoi les serveurs font du batching.",
        "subs": {
          "cores": "occupés pour 16 users"
        },
        "metrics": [
          {
            "label": "Utilisateurs",
            "value": "16"
          },
          {
            "label": "Total",
            "value": "≈ 3\u00A0800 tok/s"
          }
        ],
        "flows": [
          "14\u00A0Go, 1 fois",
          "1 token",
          "15 tokens"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Le même modèle 7B est réduit à 4 bits par poids (3,5\u00A0Go) sur le même H100. Environ combien de temps prend un token pour un seul utilisateur ?",
        "options": [
          "≈ 4,2\u00A0ms",
          "≈ 1\u00A0ms",
          "≈ 17\u00A0ms",
          "≈ 0,01\u00A0ms"
        ],
        "why": "Temps de decode ≈ octets lus ÷ bande passante : 3,5\u00A0Go ÷ 3,35\u00A0To/s ≈ 1\u00A0ms, soit jusqu'à ~950 tokens/s."
      },
      {
        "q": "Une équipe achète un GPU avec deux fois plus de calcul mais la même bande passante mémoire. Qu'arrive-t-il aux tokens/s d'un seul utilisateur ?",
        "options": [
          "Ils doublent à peu près",
          "Ils changent à peine",
          "Ils diminuent de moitié"
        ],
        "why": "Le decode mono-utilisateur est limité par la mémoire : les cœurs attendent déjà les poids, donc calculer plus vite n'aide pas."
      }
    ]
  },
  "quantization-int8-int4": {
    "title": "Moins de bits par poids",
    "summary": "Une ligne des poids du modèle 7B est arrondie à 8 puis 4 bits : le modèle rétrécit de 14\u00A0Go à 7\u00A0Go puis 3,5\u00A0Go, jusqu'à ce qu'un poids extrême casse l'arrondi.",
    "nodes": {
      "row": {
        "label": "Poids 16 bits",
        "sub": "0,12 · −0,53 · 0,98 · −0,06"
      },
      "scale": {
        "label": "Échelle",
        "sub": "0,98 ÷ 127 ≈ 0,0077"
      },
      "q8": {
        "label": "Entiers 8 bits",
        "sub": "16 · −69 · 127 · −8"
      },
      "rebuilt": {
        "label": "Poids reconstruits",
        "sub": "0,123 · −0,532 · 0,980 · −0,062"
      },
      "q4": {
        "label": "Entiers 4 bits",
        "sub": "1 · −4 · 7 · 0"
      },
      "fix": {
        "label": "Solutions",
        "sub": "petits groupes · GPTQ · AWQ"
      }
    },
    "edges": {
      "r-s": "÷ échelle",
      "s-8": "arrondir",
      "8-r": "× échelle",
      "s-4": "arrondir",
      "4-r": "× échelle"
    },
    "steps": [
      {
        "title": "Chaque poids fait 16 bits aujourd'hui",
        "text": [
          "Voici 4 des 7 milliards de poids du modèle 7B. Chacun est stocké sur 16 bits (2 octets), donc le modèle pèse 14\u00A0Go.",
          "Le nombre de bits par poids est sa <b>précision</b>. Moins de bits : un fichier plus petit, et moins d'octets à lire par token."
        ],
        "metrics": [
          {
            "label": "Bits par poids",
            "value": "16"
          },
          {
            "label": "Taille modèle",
            "value": "14\u00A0Go"
          }
        ]
      },
      {
        "title": "Les projeter sur des niveaux 8 bits",
        "text": [
          "8 bits donnent 256 niveaux ; on utilise −127 à 127. Choisissez une <b>échelle</b> pour que le plus grand poids tombe sur 127 : 0,98 ÷ 127 ≈ 0,0077.",
          "Divisez chaque poids par l'échelle et arrondissez : 16 ; −69 ; 127 ; −8. Stockez ces entiers plus cette unique échelle."
        ],
        "metrics": [
          {
            "label": "Niveaux",
            "value": "256"
          },
          {
            "label": "Échelle",
            "value": "0,0077"
          }
        ],
        "flows": [
          "0,12 ÷ 0,0077",
          "15,6 → 16"
        ]
      },
      {
        "title": "Remultiplier au moment du calcul",
        "text": [
          "À l'exécution, multipliez chaque entier par l'échelle pour <b>déquantifier</b> : 0,123 ; −0,532 ; 0,980 ; −0,062. Chaque erreur reste sous 0,004.",
          "Le modèle ne prend plus que 7\u00A0Go et répond presque exactement comme avant."
        ],
        "metrics": [
          {
            "label": "Erreur max",
            "value": "< 0,004"
          },
          {
            "label": "Taille modèle",
            "value": "7\u00A0Go"
          }
        ],
        "flows": [
          "16 × 0,0077"
        ]
      },
      {
        "title": "Descendre à 4 bits",
        "text": [
          "En <b>4 bits</b>, il n'y a que 16 niveaux (−8 à 7). Échelle = 0,98 ÷ 7 = 0,14, et la ligne devient 1 ; −4 ; 7 ; 0.",
          "Reconstruits : 0,14 ; −0,56 ; 0,98 ; 0. Les erreurs montent à 0,06, mais le modèle pèse 3,5\u00A0Go et perd en général peu en précision."
        ],
        "subs": {
          "scale": "0,98 ÷ 7 = 0,14",
          "rebuilt": "0,14 · −0,56 · 0,98 · 0"
        },
        "metrics": [
          {
            "label": "Niveaux",
            "value": "16"
          },
          {
            "label": "Erreur max",
            "value": "0,06"
          },
          {
            "label": "Taille modèle",
            "value": "3,5\u00A0Go"
          }
        ],
        "flows": [
          "÷ 0,14, arrondir",
          "× 0,14"
        ]
      },
      {
        "title": "Une valeur extrême gâche toute la ligne",
        "text": [
          "Supposons maintenant que le troisième poids vaille 9,8, dix fois plus. Les vrais modèles ont quelques <b>outliers</b> ainsi, et ils comptent.",
          "L'échelle saute à 9,8 ÷ 7 = 1,4, et 0,12 ; −0,53 et −0,06 s'arrondissent tous à 0. Trois poids disparaissent."
        ],
        "takeaway": "Un seul gros poids fixe l'échelle, et les petits s'arrondissent à zéro.",
        "subs": {
          "row": "0,12 · −0,53 · 9,8 · −0,06",
          "scale": "9,8 ÷ 7 = 1,4",
          "q4": "0 · 0 · 7 · 0",
          "rebuilt": "0 · 0 · 9,8 · 0"
        },
        "metrics": [
          {
            "label": "Échelle",
            "value": "1,4"
          },
          {
            "label": "Poids perdus",
            "value": "3 sur 4"
          }
        ],
        "flows": [
          "9,8 !",
          "0 · 0 · 7 · 0"
        ]
      },
      {
        "title": "Gérer les outliers",
        "text": [
          "Solutions : donner sa propre échelle à chaque petit groupe de poids (disons 128), pour qu'un outlier ne gâche que son groupe.",
          "Des méthodes comme <b>GPTQ</b> et AWQ vont plus loin : elles protègent les poids les plus importants et corrigent les erreurs d'arrondi au fil de l'eau. Les échelles par groupe sont la base des formats 4 bits de llama.cpp."
        ],
        "takeaway": "Deux fois moins de bits, deux fois moins de mémoire, deux fois moins de temps de lecture par token.",
        "subs": {
          "row": "0,12 · −0,53 · 0,98 · −0,06",
          "scale": "une par 128 poids",
          "q4": "1 · −4 · 7 · 0",
          "rebuilt": "0,14 · −0,56 · 0,98 · 0"
        },
        "metrics": [
          {
            "label": "16 bits",
            "value": "14\u00A0Go"
          },
          {
            "label": "8 bits",
            "value": "7\u00A0Go"
          },
          {
            "label": "4 bits",
            "value": "3,5\u00A0Go"
          }
        ],
        "flows": [
          "échelle de groupe"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un modèle 13B est stocké en 16 bits. Environ combien de mémoire ses poids demandent-ils en 4 bits ?",
        "options": [
          "26\u00A0Go",
          "13\u00A0Go",
          "6,5\u00A0Go",
          "3,25\u00A0Go"
        ],
        "why": "13 milliards × 0,5 octet = 6,5\u00A0Go. En 16 bits il pèse 26\u00A0Go, en 8 bits 13\u00A0Go."
      },
      {
        "q": "Un groupe de poids est quantifié en 4 bits et presque tous deviennent 0. Quelle est la cause la plus probable ?",
        "options": [
          "Les poids valaient déjà tous zéro",
          "Un poids très grand a fixé l'échelle, si bien que les petits se sont arrondis à zéro",
          "4 bits ne peuvent stocker que zéro et un"
        ],
        "why": "L'échelle suit la plus grande valeur absolue. Un outlier rend chaque palier si gros que les poids ordinaires s'effacent ; de plus petits groupes ou des méthodes dédiées corrigent cela."
      }
    ]
  },
  "speculative-decoding": {
    "title": "Un petit modèle brouillonne, le gros vérifie",
    "summary": "Un minuscule modèle brouillon devine 4 tokens de la réponse d'Ana ; le modèle 7B vérifie les 4 en un passage, en garde 3 et corrige le 4e : 4 tokens en 5,4\u00A0ms au lieu de 16,8\u00A0ms.",
    "nodes": {
      "draft": {
        "label": "Modèle brouillon",
        "sub": "0,5B · 0,3\u00A0ms par token"
      },
      "big": {
        "label": "Modèle 7B",
        "sub": "14\u00A0Go · 4,2\u00A0ms par passage"
      },
      "guess": {
        "label": "Brouillon",
        "sub": "Paris · . · It · has"
      },
      "check": {
        "label": "Vérification",
        "sub": "1 passage, 4 positions"
      },
      "out": {
        "label": "Réponse d'Ana",
        "sub": "…France is"
      }
    },
    "edges": {
      "b-o": "1 token",
      "g-b": "les 4 d'un coup",
      "b-c": "comparer",
      "c-o": "garder"
    },
    "steps": [
      {
        "title": "Un passage lent par token",
        "text": [
          "La réponse d'Ana est écrite par le modèle 7B. Chaque passage lit les 14\u00A0Go de poids et sort un token : environ 4,2\u00A0ms.",
          "Cette boucle un par un est le <b>décodage autorégressif</b>. Quatre tokens prennent 4 passages : 16,8\u00A0ms."
        ],
        "metrics": [
          {
            "label": "Par token",
            "value": "4,2\u00A0ms"
          },
          {
            "label": "4 tokens",
            "value": "16,8\u00A0ms"
          }
        ],
        "flows": [
          "Paris"
        ]
      },
      {
        "title": "Un minuscule modèle devine d'avance",
        "text": [
          "Un <b>modèle brouillon</b> (draft model), ici 0,5B paramètres (1\u00A0Go), prend de l'avance et devine les 4 tokens suivants : \" Paris\", \".\", \" It\", \" has\".",
          "Il est bien moins malin, mais 14 fois plus petit : 4 prédictions prennent environ 1,2\u00A0ms."
        ],
        "metrics": [
          {
            "label": "Temps brouillon",
            "value": "4 × 0,3 = 1,2\u00A0ms"
          }
        ],
        "flows": [
          "Paris . It has"
        ]
      },
      {
        "title": "Le gros modèle vérifie les 4 d'un coup",
        "text": [
          "Le modèle 7B lit les 4 propositions en un seul passage et calcule, à chaque position, le token qu'il aurait choisi.",
          "Le décodage étant limité par la mémoire, vérifier 4 positions coûte à peu près les mêmes 4,2\u00A0ms qu'en produire 1. C'est la <b>vérification</b>."
        ],
        "metrics": [
          {
            "label": "Grands passages",
            "value": "1"
          },
          {
            "label": "Temps",
            "value": "≈ 4,2\u00A0ms"
          }
        ],
        "flows": [
          "4 tokens",
          "Paris . It is"
        ]
      },
      {
        "title": "Garder ce sur quoi ils s'accordent",
        "text": [
          "Les modèles s'accordent sur \" Paris\", \".\" et \" It\". En 4e position, le modèle 7B veut \" is\", pas \" has\".",
          "On garde le <b>préfixe accepté</b> (3 tokens), on jette \" has\" et on ajoute le \" is\" du modèle 7B. Ce passage a rapporté 4 tokens."
        ],
        "subs": {
          "check": "✓ ✓ ✓ ✗ → \" is\"",
          "out": "…France is Paris. It is"
        },
        "metrics": [
          {
            "label": "Acceptés",
            "value": "3 sur 4"
          },
          {
            "label": "Tokens gagnés",
            "value": "4"
          }
        ],
        "flows": [
          "Paris . It is"
        ]
      },
      {
        "title": "Même réponse, trois fois plus vite",
        "text": [
          "4 tokens ont pris 1,2 + 4,2 = 5,4\u00A0ms au lieu de 16,8\u00A0ms, environ 3× plus vite. Chaque token gardé vient du modèle 7B, donc le texte est identique à celui sans brouillon (avec sampling : même distribution).",
          "C'est le <b>décodage spéculatif</b>. Il paie quand le brouillon devine bien ; les erreurs ne gaspillent que son petit coût."
        ],
        "takeaway": "Deviner à bas coût, vérifier en un grand passage, garder le préfixe validé.",
        "metrics": [
          {
            "label": "Avant",
            "value": "16,8\u00A0ms"
          },
          {
            "label": "Après",
            "value": "5,4\u00A0ms"
          },
          {
            "label": "Gain",
            "value": "≈ 3×"
          }
        ],
        "flows": [
          "devine",
          "vérifie",
          "compare",
          "+4 tokens"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Le modèle brouillon se trompe presque toujours dès le tout premier token. Que se passe-t-il ?",
        "options": [
          "La sortie se dégrade, car des tokens du brouillon passent",
          "La sortie reste identique, mais il y a peu ou pas d'accélération",
          "Le gros modèle est sauté pour gagner du temps"
        ],
        "why": "Seuls les tokens validés par le gros modèle sont gardés, donc la qualité ne change jamais. Avec peu de tokens acceptés, chaque grand passage ne rapporte toujours qu'un token environ, plus le coût du brouillon."
      },
      {
        "q": "Pourquoi le modèle 7B peut-il vérifier 4 tokens brouillons pour environ le prix d'en générer 1 ?",
        "options": [
          "Il saute la moitié de ses couches en vérifiant",
          "Un passage est limité par la lecture des poids, et une seule lecture sert aux 4 positions",
          "C'est le modèle brouillon qui vérifie",
          "La vérification utilise une copie réduite des poids"
        ],
        "why": "Le decode est limité par la mémoire : charger 14\u00A0Go domine. Une fois chargés, calculer 4 positions au lieu d'une ajoute très peu de temps."
      }
    ]
  }
});
