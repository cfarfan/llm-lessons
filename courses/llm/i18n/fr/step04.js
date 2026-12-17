// Français: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "residual-stream": {
    "title": "Le flux résiduel",
    "summary": "Suivez le token \" France\" en haut d'un modèle 7B : son vecteur de 4\u00A0096 nombres est un flux continu que 32 blocs lisent et enrichissent, sans jamais le remplacer.",
    "nodes": {
      "tok": {
        "label": "\" France\"",
        "sub": "id GPT-2 4881"
      },
      "stream": {
        "label": "Flux résiduel",
        "sub": "4\u00A0096 nombres"
      },
      "attn": {
        "label": "Attention",
        "sub": "regarde les tokens précédents"
      },
      "mlp": {
        "label": "MLP",
        "sub": "réseau par token"
      },
      "top": {
        "label": "Sommet de la pile",
        "sub": "après le bloc 32"
      },
      "rule": {
        "label": "Chaque bloc",
        "sub": "x = x + Attention(x) · x = x + MLP(x)"
      }
    },
    "edges": {
      "t-s": "embed",
      "s-a": "lire",
      "a-s": "ajouter"
    },
    "groups": {
      "blk": "un bloc (répété ×32)"
    },
    "steps": [
      {
        "title": "Un vecteur par token",
        "text": [
          "Ana a tapé \"The capital of France is\". Le token \" France\" (id GPT-2 4881) devient un vecteur de 4\u00A0096 nombres.",
          "Ce vecteur est le <b>flux résiduel</b> du token : une copie continue qui traverse les 32 blocs du modèle."
        ],
        "metrics": [
          {
            "label": "Nombres par token",
            "value": "4\u00A0096"
          },
          {
            "label": "Blocs",
            "value": "32"
          }
        ]
      },
      {
        "title": "L'attention lit le flux",
        "text": [
          "La première partie d'un bloc, l'attention, <b>lit</b> le flux. Elle regarde les autres tokens et remarque que \" France\" suit \" capital of\".",
          "Lire ne modifie pas le flux : l'attention travaille sur sa propre copie."
        ],
        "flows": [
          "copie"
        ]
      },
      {
        "title": "...et y ajoute son résultat",
        "text": [
          "La sortie de l'attention, elle aussi de 4\u00A0096 nombres, est ajoutée au flux, nombre par nombre. L'ancien vecteur reste ; le contexte s'y superpose.",
          "Cet ajout est la <b>connexion résiduelle</b>."
        ],
        "subs": {
          "stream": "\" France\" + contexte"
        },
        "flows": [
          "+ contexte"
        ],
        "callout": "x = x + Attention(x)"
      },
      {
        "title": "Le MLP fait pareil",
        "text": [
          "La seconde partie du bloc, le <b>MLP</b>, lit aussi le flux et ajoute son propre résultat. La leçon suivante montre ce qu'il ajoute : des faits mémorisés.",
          "Voilà un bloc : deux lectures, deux additions."
        ],
        "subs": {
          "stream": "+ contexte + faits"
        },
        "metrics": [
          {
            "label": "Additions par bloc",
            "value": "2"
          }
        ],
        "flows": [
          "copie",
          "+ faits"
        ]
      },
      {
        "title": "32 blocs, un seul flux",
        "text": [
          "La même structure se répète 32 fois, chaque bloc avec ses propres poids. Au sommet, 64 résultats (32 attention + 32 MLP) ont été ajoutés à cet unique flux.",
          "Chaque <b>bloc</b> retouche ; aucun ne repart de zéro."
        ],
        "metrics": [
          {
            "label": "Blocs",
            "value": "32"
          },
          {
            "label": "Additions",
            "value": "64"
          }
        ],
        "flows": [
          "bloc 32 fini"
        ]
      },
      {
        "title": "Pourquoi ajouter au lieu de remplacer",
        "text": [
          "Si un bloc n'a rien d'utile à dire, il ajoute presque zéro et le flux passe intact. Le token lui-même n'est jamais perdu.",
          "À l'entraînement, le signal d'erreur descend aussi tout droit par ce <b>raccourci</b>, ce qui rend une pile de 32 blocs entraînable."
        ],
        "takeaway": "Chaque sous-couche lit le flux et y ajoute. Rien ne l'écrase.",
        "flows": [
          "\" France\"",
          "toujours là"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dans un modèle à 32 blocs, vous mettez à zéro la sortie du MLP du bloc 12. Qu'est-ce qui entre dans le bloc 13 ?",
        "options": [
          "Un vecteur de zéros, donc le reste du modèle ne reçoit rien",
          "Le flux tel qu'il était après l'attention du bloc 12 ; il ne manque que l'ajout du MLP",
          "L'embedding d'origine du token, comme si les blocs 1 à 12 n'avaient pas tourné",
          "Rien : le modèle ne peut pas tourner sans cette sortie"
        ],
        "why": "Le résultat du MLP est ajouté au flux. Ajouter zéro laisse le flux inchangé, donc tout ce que les blocs précédents ont écrit est toujours là."
      },
      {
        "q": "Pourquoi chaque bloc ajoute-t-il au flux au lieu de le remplacer ?",
        "options": [
          "Pour utiliser moins de mémoire GPU",
          "Pour que l'attention puisse voir les tokens futurs",
          "Pour que l'information précédente survive et que le signal d'entraînement descende droit dans une pile profonde"
        ],
        "why": "L'addition garde un chemin direct de bas en haut : l'information survit en montant et les gradients passent en descendant."
      }
    ]
  },
  "mlp-stores-facts": {
    "title": "Le MLP : où vivent les faits",
    "summary": "L'attention dit à \" France\" qu'il suit \"capital of\" ; le MLP travaille ensuite sur ce seul token, repère le motif et ajoute une direction « Paris » au flux.",
    "nodes": {
      "in": {
        "label": "Flux entrant",
        "sub": "\" France\" + contexte"
      },
      "up": {
        "label": "Détecteurs",
        "sub": "4\u00A0096 → 11\u00A0008"
      },
      "down": {
        "label": "Réécriture",
        "sub": "11\u00A0008 → 4\u00A0096"
      },
      "out": {
        "label": "Flux sortant",
        "sub": "mêmes 4\u00A0096 nombres"
      },
      "pred": {
        "label": "Token suivant",
        "sub": "\" Paris\" 0,92"
      }
    },
    "edges": {
      "i-u": "4\u00A0096",
      "d-o": "4\u00A0096",
      "i-o": "gardé",
      "o-p": "blocs suivants"
    },
    "steps": [
      {
        "title": "Le contexte est là, pas encore le savoir",
        "text": [
          "Dans le prompt, l'attention a déjà indiqué au token \" France\" qu'il suit \"The capital of\". Le flux dit maintenant <em>quelle</em> question est posée.",
          "Il ne contient pas encore la réponse. Vient ensuite le <b>MLP</b> du bloc, qui travaille sur chaque token séparément."
        ],
        "metrics": [
          {
            "label": "Taille du flux",
            "value": "4\u00A0096"
          }
        ],
        "callout": "sait : \" France\" suit \"The capital of\""
      },
      {
        "title": "Élargir : 11\u00A0008 détecteurs",
        "text": [
          "Le MLP multiplie d'abord les 4\u00A0096 nombres par une matrice qui les élargit à 11\u00A0008. Chacun de ces nombres est un <b>détecteur</b> : il note à quel point le flux correspond à un motif appris."
        ],
        "subs": {
          "up": "11\u00A0008 scores de motifs"
        },
        "metrics": [
          {
            "label": "Entrée",
            "value": "4\u00A0096"
          },
          {
            "label": "Détecteurs",
            "value": "11\u00A0008"
          }
        ],
        "flows": [
          "4\u00A0096 en entrée"
        ]
      },
      {
        "title": "La plupart se taisent, quelques-uns s'activent",
        "text": [
          "Une <b>activation</b> (une courbure, comme ReLU) réduit au silence les scores faibles. Pour \" France\" dans ce contexte, quelques détecteurs s'activent fort, par exemple celui réglé sur « capital of + France ».",
          "Les autres restent près de zéro et n'ajoutent rien."
        ],
        "subs": {
          "up": "quelques-uns actifs, le reste ≈ 0"
        },
        "callout": "s'active : \"capital of\" + \"France\""
      },
      {
        "title": "Réécrire : ajouter une direction « Paris »",
        "text": [
          "Une seconde matrice ramène 11\u00A0008 à 4\u00A0096. Chaque détecteur actif ajoute sa propre direction au flux ; celui-ci ajoute une direction qui signifie « Paris ».",
          "L'entrée est <b>gardée</b> sur le chemin résiduel ; le MLP ne fait qu'ajouter."
        ],
        "subs": {
          "out": "+ direction « Paris »"
        },
        "flows": [
          "actif",
          "+ \"Paris\"",
          "entrée"
        ]
      },
      {
        "title": "Une immense table de correspondance",
        "text": [
          "Lisez-le comme une <b>mémoire clé-valeur</b> : chaque détecteur est une clé (un motif), sa direction réécrite est la valeur. Le MLP à porte de Llama (SwiGLU) a 3 matrices de 4\u00A0096 × 11\u00A0008 : 135 millions de poids par bloc, 4,3 milliards sur 32 blocs.",
          "C'est environ les deux tiers de tout le modèle."
        ],
        "subs": {
          "up": "clés : 11\u00A0008 motifs",
          "down": "valeurs : quoi ajouter"
        },
        "metrics": [
          {
            "label": "Poids MLP / bloc",
            "value": "135\u00A0M"
          },
          {
            "label": "Les 32 blocs",
            "value": "4,3\u00A0Md sur ~7\u00A0Md"
          }
        ]
      },
      {
        "title": "Les blocs suivants utilisent le fait",
        "text": [
          "Plus haut, l'attention copie le signal « Paris » vers le dernier token, \" is\". Tout en haut, le modèle prédit \" Paris\" avec une probabilité de 0,92.",
          "L'attention déplace l'information <b>entre tokens</b> ; le MLP ajoute du savoir à l'intérieur d'un seul."
        ],
        "takeaway": "L'attention rassemble le contexte ; le MLP retrouve ce qu'il sait et l'ajoute.",
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "\"Paris\""
        ]
      }
    ],
    "quiz": [
      {
        "q": "Des chercheurs veulent modifier le modèle pour qu'il croie que la tour Eiffel est à Rome. Où doivent-ils chercher en premier ?",
        "options": [
          "Dans le vocabulaire du tokenizer",
          "Dans les poids MLP des blocs où ce fait est rappelé",
          "Dans le masque causal",
          "Dans le softmax final"
        ],
        "why": "Ce genre de faits est surtout stocké sous forme de motifs clé-valeur dans les poids MLP ; des méthodes d'édition comme ROME modifient quelques poids MLP pour réécrire un fait."
      },
      {
        "q": "Que fait le MLP que l'attention ne peut pas faire ?",
        "options": [
          "Regarder les tokens précédents",
          "Ajouter du savoir mémorisé au vecteur d'un seul token, sans regarder les autres tokens",
          "Choisir le token suivant"
        ],
        "why": "L'attention est la seule partie qui mélange les tokens. Le MLP travaille sur chaque token séparément et ajoute ce que ses poids ont mémorisé."
      }
    ]
  },
  "layer-norm": {
    "title": "Garder les nombres dans les bornes",
    "summary": "Une petite croissance s'accumule sur 32 couches jusqu'à faire déborder le fp16 ; une normalisation avant chaque sous-couche ramène ce qu'elle lit à une taille de 1.",
    "nodes": {
      "vin": {
        "label": "Vecteur du flux",
        "sub": "taille 1"
      },
      "stack": {
        "label": "32 couches",
        "sub": "sans norm : ×3 chacune"
      },
      "boom": {
        "label": "Taille au sommet",
        "sub": "couche 11 : 177\u00A0147"
      },
      "norm": {
        "label": "RMSNorm",
        "sub": "diviser par la taille"
      },
      "sub": {
        "label": "Attention ou MLP",
        "sub": "entrée de taille 1"
      }
    },
    "edges": {
      "v-s": "sans norm",
      "n-u": "taille 1"
    },
    "steps": [
      {
        "title": "Chaque couche peut changer l'échelle",
        "text": [
          "Mesurez un vecteur par sa <b>taille</b> : la moyenne quadratique (RMS) de ses nombres. Le vecteur d'un token entre dans la pile avec une taille de 1.",
          "Supposons maintenant que chaque couche le rende 3 fois plus grand. Peu à la fois, mais cela se cumule."
        ],
        "metrics": [
          {
            "label": "Taille initiale",
            "value": "1"
          },
          {
            "label": "Par couche",
            "value": "×3"
          }
        ],
        "flows": [
          "taille 1"
        ]
      },
      {
        "title": "La croissance cumulée explose",
        "text": [
          "Après 10 couches la taille vaut 3¹⁰ = 59\u00A0049. Après 11, elle atteint 177\u00A0147, au-delà de 65\u00A0504, le plus grand nombre que le fp16 (demi-précision) peut stocker.",
          "Les valeurs deviennent infinies et l'entraînement casse. C'est une activation qui <b>explose</b>."
        ],
        "metrics": [
          {
            "label": "Couche 11",
            "value": "177\u00A0147"
          },
          {
            "label": "Max fp16",
            "value": "65\u00A0504"
          }
        ],
        "flows": [
          "177\u00A0147"
        ]
      },
      {
        "title": "...et rétrécir s'efface jusqu'à rien",
        "text": [
          "L'inverse est tout aussi mauvais. Si chaque couche divise la taille par deux, après 32 couches elle vaut 0,5³² ≈ 0,0000000002.",
          "Le signal <b>s'évanouit</b> dans le bruit d'arrondi, et le sommet de la pile ne voit presque plus rien."
        ],
        "subs": {
          "stack": "sans norm : ×0,5 chacune",
          "boom": "couche 32 : 0,0000000002"
        },
        "metrics": [
          {
            "label": "Par couche",
            "value": "×0,5"
          },
          {
            "label": "Couche 32",
            "value": "2 × 10⁻¹⁰"
          }
        ],
        "flows": [
          "≈ 0"
        ]
      },
      {
        "title": "Normaliser avant chaque sous-couche",
        "text": [
          "La solution : avant que l'attention ou le MLP ne lise le flux, <b>normaliser</b> une copie. Llama utilise RMSNorm : diviser chaque nombre par le RMS du vecteur.",
          "Vecteur jouet [6, 12, −12, 0] : RMS = √((36 + 144 + 144 + 0) / 4) = 9."
        ],
        "subs": {
          "vin": "[6, 12, −12, 0], RMS 9"
        },
        "flows": [
          "RMS 9",
          "RMS 1"
        ],
        "callout": "÷ 9 → [0,67 ; 1,33 ; −1,33 ; 0]"
      },
      {
        "title": "N'importe quelle taille en entrée, taille 1 en sortie",
        "text": [
          "Un vecteur 3 fois plus petit, [2, 4, −4, 0] de RMS 3, donne exactement pareil : [0,67 ; 1,33 ; −1,33 ; 0]. La direction survit ; l'échelle disparaît.",
          "Puis chacun des 4\u00A0096 nombres est multiplié par un <b>gain</b> appris, pour que le modèle puisse tout de même choisir son échelle."
        ],
        "subs": {
          "vin": "[2, 4, −4, 0], RMS 3",
          "norm": "÷ RMS, puis × gain"
        },
        "metrics": [
          {
            "label": "Gains par norm",
            "value": "4\u00A0096"
          }
        ],
        "flows": [
          "RMS 3",
          "RMS 1"
        ]
      },
      {
        "title": "65 petites normes stabilisent 32 couches",
        "text": [
          "Dans Llama-2-7B, une norme précède chaque attention et chaque MLP, plus une au sommet : 32 × 2 + 1 = 65. Ce schéma <b>pre-norm</b> est celui des LLM modernes.",
          "Ensemble, elles ne contiennent que 65 × 4\u00A0096 = 266\u00A0240 poids, une poussière face à 7 milliards."
        ],
        "takeaway": "Recalez ce que lit chaque sous-couche, et une pile de 32 couches reste entraînable.",
        "subs": {
          "norm": "65 normes dans le modèle",
          "stack": "chaque sous-couche lit taille 1",
          "boom": "norme finale : taille 1 au sommet"
        },
        "labels": {
          "v-s": "avec normes"
        },
        "metrics": [
          {
            "label": "Normes",
            "value": "65"
          },
          {
            "label": "Leurs poids",
            "value": "266\u00A0240"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "RMSNorm (gain 1) reçoit [3, 6, −6, 0]. Que sort-il ?",
        "options": [
          "[3, 6, −6, 0]",
          "[0,67 ; 1,33 ; −1,33 ; 0]",
          "[0,5 ; 1 ; −1 ; 0]",
          "[0,33 ; 0,67 ; −0,67 ; 0]"
        ],
        "why": "RMS = √((9 + 36 + 36 + 0) / 4) = √20,25 = 4,5, et chaque nombre ÷ 4,5 redonne la même direction à taille 1."
      },
      {
        "q": "La loss de votre modèle à 48 couches devient NaN après quelques centaines d'étapes en fp16. Quel est le coupable le plus probable ?",
        "options": [
          "Le vocabulaire est trop petit",
          "Des activations qui grossissent couche après couche jusqu'au débordement, par ex. une normalisation absente ou mal placée",
          "Le masque causal laisse les tokens voir le futur"
        ],
        "why": "La croissance se cumule avec la profondeur ; passé 65\u00A0504, une valeur fp16 devient infinie puis NaN. Normaliser avant chaque sous-couche évite cela."
      }
    ]
  },
  "positions-rope": {
    "title": "Ordre des mots : faire tourner les positions",
    "summary": "L'attention seule ne distingue pas « le chien mord l'homme » de « l'homme mord le chien » ; RoPE tourne chaque query et key d'un angle lié à sa position, pour que les scores dépendent de la distance.",
    "nodes": {
      "sa": {
        "label": "Phrase A",
        "sub": "« chien mord homme »"
      },
      "sb": {
        "label": "Phrase B",
        "sub": "« homme mord chien »"
      },
      "att": {
        "label": "Attention",
        "sub": "sans positions"
      },
      "same": {
        "label": "Résultat",
        "sub": "même score à toute distance"
      },
      "k": {
        "label": "Key",
        "sub": "position 2"
      },
      "q": {
        "label": "Query",
        "sub": "position 7"
      },
      "rope": {
        "label": "RoPE",
        "sub": "tourne : position × 10°"
      },
      "dot": {
        "label": "Produit scalaire",
        "sub": "le score d'attention"
      }
    },
    "edges": {
      "k-r": "pos 2",
      "q-r": "pos 7",
      "r-d": "comparer"
    },
    "steps": [
      {
        "title": "L'attention seule ignore l'ordre",
        "text": [
          "« chien mord homme » et « homme mord chien » utilisent les trois mêmes vecteurs de tokens. Sans positions, le score entre deux tokens est le même qu'ils soient séparés de 1 ou 2 mots.",
          "Seule, l'attention est <b>aveugle à l'ordre</b> : elle compare les contenus, pas les places."
        ],
        "metrics": [
          {
            "label": "Sens",
            "value": "opposé"
          },
          {
            "label": "Scores",
            "value": "identiques à toute distance"
          }
        ],
        "flows": [
          "chien, mord, homme",
          "homme, mord, chien",
          "pareil"
        ]
      },
      {
        "title": "Tourner chaque vecteur selon sa position",
        "text": [
          "<b>RoPE</b> (rotary position embedding) découpe chaque query et key de 128 nombres en 64 paires et traite chaque paire comme une aiguille sur un cadran.",
          "Il tourne l'aiguille de position × un angle. Avec un angle jouet de 10° par position, la key en position 2 tourne de 20° et la query en position 7 de 70°."
        ],
        "subs": {
          "k": "position 2 : 20°",
          "q": "position 7 : 70°"
        },
        "metrics": [
          {
            "label": "Paires par head",
            "value": "64"
          },
          {
            "label": "Angle jouet",
            "value": "10° / position"
          }
        ],
        "flows": [
          "tourne 20°",
          "tourne 70°"
        ]
      },
      {
        "title": "Seul l'écart compte",
        "text": [
          "Le produit scalaire de deux aiguilles dépend de l'angle entre elles : 70° − 20° = 50°, soit (7 − 2) × 10°.",
          "Le score voit donc la <b>position relative</b>, 5 tokens en arrière, pas la position absolue."
        ],
        "subs": {
          "dot": "fixé par l'écart de 50°"
        },
        "flows": [
          "50° d'écart"
        ],
        "callout": "70° − 20° = 50° = 5 × 10°"
      },
      {
        "title": "Même distance, même score",
        "text": [
          "Décalez les deux tokens de 100 places, aux positions 102 et 107. Ils tournent de 1\u00A0020° et 1\u00A0070°, toujours à 50° d'écart, donc le score est <b>identique</b>.",
          "Un motif appris comme « regarder 5 tokens avant » marche partout dans le contexte de 4\u00A0096 tokens."
        ],
        "subs": {
          "k": "pos 102 : 1\u00A0020°",
          "q": "pos 107 : 1\u00A0070°"
        },
        "labels": {
          "k-r": "pos 102",
          "q-r": "pos 107"
        },
        "metrics": [
          {
            "label": "Écart",
            "value": "5 tokens"
          },
          {
            "label": "Score",
            "value": "inchangé"
          }
        ],
        "flows": [
          "1\u00A0020°",
          "1\u00A0070°",
          "50° d'écart"
        ]
      },
      {
        "title": "64 cadrans à 64 vitesses",
        "text": [
          "Dans le vrai modèle, chaque paire tourne à sa propre <b>fréquence</b>. La plus rapide tourne d'environ 57° par position et suit le mot voisin ; la plus lente ne tourne que d'environ 27° sur les 4\u00A0096 positions et suit les longues distances.",
          "RoPE n'ajoute aucun poids ; il tourne les queries et les keys, jamais les values."
        ],
        "takeaway": "Faites tourner queries et keys selon la position, et chaque score connaît la distance entre deux tokens.",
        "subs": {
          "rope": "64 paires, 64 vitesses"
        },
        "metrics": [
          {
            "label": "Paire la plus rapide",
            "value": "57° / position"
          },
          {
            "label": "Paire la plus lente",
            "value": "27° sur 4\u00A0096"
          },
          {
            "label": "Poids en plus",
            "value": "0"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Avec RoPE, une query en position 30 regarde une key en position 25. Plus loin, les deux mêmes tokens sont en 1\u00A0030 et 1\u00A0025. Comment se comparent les deux scores d'attention ?",
        "options": [
          "Le second est plus petit, car les positions sont plus grandes",
          "Ils sont identiques, car seul l'écart de 5 tokens compte",
          "Le second est plus grand, car il a tourné davantage",
          "RoPE ne gère pas les positions au-delà de 1\u00A0024"
        ],
        "why": "Les deux vecteurs tournent de 1\u00A0000 × angle en plus, donc l'angle entre eux, et le produit scalaire, restent identiques."
      },
      {
        "q": "Que modifie RoPE dans l'attention ?",
        "options": [
          "Il ajoute un vecteur de position appris à chaque embedding de token",
          "Il fait tourner les queries et les keys d'un angle fixé par leur position",
          "Il réordonne les tokens avant l'attention"
        ],
        "why": "RoPE fait tourner uniquement les queries et les keys ; les values et embeddings restent intacts, et il n'a aucun poids propre."
      }
    ]
  },
  "logits-to-next-token": {
    "title": "Du dernier vecteur au token suivant",
    "summary": "Le vecteur de \" is\" devient 32\u00A0000 scores, softmax les change en probabilités, \" Paris\" obtient 0,92 et est choisi, ajouté, puis la boucle recommence.",
    "nodes": {
      "last": {
        "label": "Dernier vecteur",
        "sub": "\" is\" · bloc 32"
      },
      "unemb": {
        "label": "Unembedding",
        "sub": "4\u00A0096 × 32\u00A0000"
      },
      "logits": {
        "label": "Logits",
        "sub": "32\u00A0000 scores"
      },
      "soft": {
        "label": "Softmax",
        "sub": "probabilités, somme 1"
      },
      "pick": {
        "label": "Choisir",
        "sub": "un token"
      },
      "next": {
        "label": "Token suivant",
        "sub": "\"\u00A0Paris\" · id\u00A0GPT-2\u00A06342"
      }
    },
    "edges": {
      "g-s": "exp, diviser",
      "n-l": "ajouter, relancer"
    },
    "steps": [
      {
        "title": "Seule la dernière position prédit",
        "text": [
          "Le prompt d'Ana \"The capital of France is\" compte 5 tokens, chacun avec son flux. Pour deviner la suite, le modèle utilise le flux de la <b>dernière position</b>, \" is\", après les 32 blocs."
        ],
        "metrics": [
          {
            "label": "Tokens du prompt",
            "value": "5"
          },
          {
            "label": "Vecteur",
            "value": "4\u00A0096 nombres"
          }
        ]
      },
      {
        "title": "Un score par token du vocabulaire",
        "text": [
          "Le vecteur est normalisé encore une fois, puis multiplié par la matrice d'unembedding, 4\u00A0096 × 32\u00A0000 = 131 millions de poids. Il en sort un score par token du vocabulaire : un <b>logit</b>.",
          "Un logit plus élevé signifie « convient mieux ici ». Les logits peuvent prendre n'importe quelle valeur, même négative."
        ],
        "metrics": [
          {
            "label": "Vocabulaire",
            "value": "32\u00A0000"
          },
          {
            "label": "Matrice",
            "value": "131\u00A0M poids"
          }
        ],
        "flows": [
          "4\u00A0096",
          "32\u00A0000 logits"
        ],
        "callout": "jouet : \" Paris\" 12,0 · \" the\" 8,6 · \" a\" 8,2 · \" located\" 7,5"
      },
      {
        "title": "Softmax fabrique des probabilités",
        "text": [
          "<b>Softmax</b> élève e à chaque logit et divise par le total, si bien que les 32\u00A0000 valeurs sont positives et somment à 1.",
          "Un écart de 3,4 entre \" Paris\" et \" the\" devient un rapport de e³·⁴ ≈ 30 : 0,92 contre 0,03 (arrondi)."
        ],
        "subs": {
          "soft": "\" Paris\" 0,92"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          },
          {
            "label": "Total",
            "value": "1,00"
          }
        ],
        "flows": [
          "probabilités"
        ],
        "callout": "\" Paris\" 0,92 · \" the\" 0,03 · \" a\" 0,02 · \" located\" 0,01 · reste 0,02"
      },
      {
        "title": "Choisir : prendre le premier ou lancer les dés",
        "text": [
          "Le décodage glouton (greedy) prend toujours le premier token. Le <b>sampling</b> en tire un au sort selon les probabilités : \" Paris\" 92 fois sur 100, autre chose 8 fois.",
          "Le cours FDE détaille les <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/next-token-sampling\">stratégies de sampling</a> (top-k, top-p)."
        ],
        "subs": {
          "pick": "\" Paris\" 92 sur 100"
        },
        "flows": [
          "\" Paris\"",
          "\" the\""
        ]
      },
      {
        "title": "La température remodèle les chances",
        "text": [
          "Avant softmax, les logits sont divisés par la <b>température</b> T. À T = 0,5 les écarts doublent et \" Paris\" monte à 0,998.",
          "À T = 2 les écarts diminuent de moitié : \" Paris\" baisse et les outsiders gagnent plus souvent. T bas pour les faits et le code, T plus haut pour la variété."
        ],
        "subs": {
          "soft": "T = 0,5 → 0,998",
          "pick": "\" Paris\" 998 sur 1\u00A0000"
        },
        "metrics": [
          {
            "label": "T = 1",
            "value": "0,92"
          },
          {
            "label": "T = 0,5",
            "value": "0,998"
          },
          {
            "label": "T = 2",
            "value": "plus bas"
          }
        ],
        "flows": [
          "÷ T",
          "\" Paris\""
        ]
      },
      {
        "title": "Ajouter, puis recommencer",
        "text": [
          "\" Paris\" (id GPT-2 6342) est ajouté à la suite. Le prompt compte maintenant 6 tokens, et toute la pile tourne encore pour choisir le token 7.",
          "Un token par passage complet : cette boucle est la génération <b>autorégressive</b>."
        ],
        "takeaway": "Dernier vecteur → 32\u00A0000 logits → softmax → en choisir un → ajouter → recommencer.",
        "subs": {
          "last": "6 tokens maintenant",
          "soft": "probabilités, somme 1"
        },
        "metrics": [
          {
            "label": "Tokens du prompt",
            "value": "6"
          }
        ],
        "flows": [
          "\" Paris\"",
          "6 tokens"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Le logit du token A dépasse celui du token B de 2,3 (e²·³ ≈ 10). À température 1, comment se comparent leurs probabilités ?",
        "options": [
          "A est environ 2,3 fois plus probable que B",
          "A est environ 10 fois plus probable que B",
          "La probabilité de A dépasse celle de B de 2,3 points",
          "Impossible à savoir sans les 31\u00A0998 autres logits"
        ],
        "why": "Softmax divise les deux par le même total, donc le rapport de deux probabilités vaut e élevé à leur écart de logits, quels que soient les autres logits."
      },
      {
        "q": "Un outil de complétion de code doit toujours donner la même complétion la plus probable. Quel réglage convient ?",
        "options": [
          "Température 2",
          "Température proche de 0 (ou décodage glouton)",
          "Un vocabulaire plus grand"
        ],
        "why": "Une température basse creuse les écarts jusqu'à ce que le premier token prenne presque toute la probabilité ; le décodage glouton le choisit directement."
      }
    ]
  }
});
