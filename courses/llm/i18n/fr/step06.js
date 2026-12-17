// Français: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "chat-template-special-tokens": {
    "title": "Comment un chat devient un seul texte",
    "summary": "La discussion d'Ana est entourée de tokens spéciaux qui indiquent qui parle ; le modèle voit une seule suite de tokens et apprend à s'arrêter au token de fin de tour.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "pose une question"
      },
      "app": {
        "label": "App de chat",
        "sub": "une liste de messages"
      },
      "tmpl": {
        "label": "Chat template",
        "sub": "ajoute les tokens spéciaux"
      },
      "seq": {
        "label": "Une séquence",
        "sub": "tous les tours à la suite"
      },
      "model": {
        "label": "Modèle de chat",
        "sub": "poursuit le texte"
      }
    },
    "edges": {
      "a-p": "tape",
      "p-t": "messages",
      "t-s": "tokens",
      "s-m": "lit",
      "m-p": "réponse"
    },
    "steps": [
      {
        "title": "Un chat est une liste de messages",
        "text": [
          "Ana tape « Quelle est la capitale de la France ? ». L'application l'enregistre comme un message avec un <b>rôle</b> : system (réglage), user (Ana) ou assistant (le modèle).",
          "Mais un modèle ignore ce qu'est un « message ». Il ne lit que des tokens."
        ],
        "metrics": [
          {
            "label": "Rôles",
            "value": "3"
          },
          {
            "label": "Messages",
            "value": "1"
          }
        ],
        "flows": [
          "question"
        ],
        "callout": "{ role: \"user\", content: \"Quelle est la capitale de la France ?\" }"
      },
      {
        "title": "Le template aplatit le tout",
        "text": [
          "Un <b>chat template</b> transforme la liste en un seul texte. Chaque message est encadré par des marqueurs indiquant qui parle et où le tour finit.",
          "Ce format (ChatML) encadre chaque tour par &lt;|im_start|&gt; … &lt;|im_end|&gt;."
        ],
        "flows": [
          "messages",
          "un texte"
        ],
        "callout": "<|im_start|>user Quelle est la capitale de la France ?<|im_end|>"
      },
      {
        "title": "Les marqueurs sont des tokens spéciaux",
        "text": [
          "Chaque marqueur est un <b>token spécial</b> : un id réservé ajouté au vocabulaire qui n'apparaît jamais dans le texte web, impossible à confondre avec des mots ordinaires.",
          "Deux par tour : un pour l'ouvrir, un pour le fermer."
        ],
        "metrics": [
          {
            "label": "Tokens spéciaux / tour",
            "value": "2"
          }
        ],
        "flows": [
          "<|im_start|>",
          "<|im_end|>"
        ]
      },
      {
        "title": "Ouvrir le tour de l'assistant et le laisser continuer",
        "text": [
          "L'application termine le texte par un tour assistant ouvert : &lt;|im_start|&gt;assistant. C'est le <b>generation prompt</b>.",
          "Le modèle fait ce qu'il fait toujours : prédire le token suivant. Ici la suite la plus probable est une réponse."
        ],
        "subs": {
          "seq": "finit par : …assistant"
        },
        "metrics": [
          {
            "label": "Séquences vues par le modèle",
            "value": "1"
          }
        ],
        "flows": [
          "… assistant"
        ]
      },
      {
        "title": "Il s'arrête au token de fin de tour",
        "text": [
          "Le modèle écrit « La capitale de la France est Paris. » puis produit &lt;|im_end|&gt;. L'application guette ce <b>token de fin de tour</b>, arrête la génération et affiche la réponse.",
          "S'arrêter là a été appris sur des milliers d'exemples de chats qui finissent pareil."
        ],
        "flows": [
          "… Paris.",
          "<|im_end|>"
        ],
        "callout": "La capitale de la France est Paris.<|im_end|>"
      },
      {
        "title": "Mauvais template, comportement étrange",
        "text": [
          "Donnez au modèle un format différent de celui sur lequel il a été entraîné : il peut ne jamais émettre son token de fin, continuer à écrire, voire inventer la question suivante d'Ana. C'est une <b>incompatibilité de template</b>.",
          "Les bibliothèques lisent le bon template dans les fichiers du modèle : utilisez-le."
        ],
        "takeaway": "Les rôles deviennent des tokens spéciaux ; le modèle voit un seul texte et s'arrête à son token de fin de tour.",
        "subs": {
          "tmpl": "mauvais format"
        },
        "flows": [
          "User: et l'Espagne ?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Après un fine-tuning, votre modèle répond puis continue : « User: merci ! Assistant: de rien… ». Quelle est la cause la plus probable ?",
        "options": [
          "Le modèle est trop petit",
          "L'inférence utilise un autre chat template, donc le token de fin de tour n'est jamais produit ou jamais surveillé",
          "La température est trop basse"
        ],
        "why": "Le modèle a appris à fermer son tour avec un token précis dans un format précis. Un autre format, ou une règle d'arrêt sur le mauvais token, le laisse continuer."
      },
      {
        "q": "Pourquoi un modèle de chat a-t-il besoin de tokens spéciaux ?",
        "options": [
          "Parce que le modèle ne lit qu'une seule suite de tokens, donc les rôles et fins de tour doivent y être inscrits",
          "Pour raccourcir le texte",
          "Parce que le texte web n'a pas de ponctuation"
        ],
        "why": "Il n'existe pas d'entrée « message » séparée. Qui parle et où un tour finit doivent être marqués dans la séquence, avec des ids que le texte normal n'utilise jamais."
      }
    ]
  },
  "instruction-and-synthetic-data": {
    "title": "D'où viennent les conversations",
    "summary": "Ben écrit 1\u00A0000 exemples de chats à la main ; un modèle générateur en produit 100\u00A0000 de plus, et des filtres en jettent la moitié avant tout entraînement.",
    "nodes": {
      "ben": {
        "label": "Ben",
        "sub": "écrit à la main"
      },
      "seed": {
        "label": "Jeu graine",
        "sub": "1\u00A0000 chats humains"
      },
      "gen": {
        "label": "Modèle générateur",
        "sub": "écrit de nouveaux chats"
      },
      "raw": {
        "label": "Chats synthétiques",
        "sub": "100\u00A0000 bruts"
      },
      "filt": {
        "label": "Filtres",
        "sub": "dédoubl. · juge · vérif."
      },
      "final": {
        "label": "Jeu d'entraînement",
        "sub": "51\u00A0000 chats"
      }
    },
    "edges": {
      "b-s": "écrit",
      "s-g": "exemples",
      "r-f": "100\u00A0000",
      "f-t": "50\u00A0000 gardés",
      "s-t": "1\u00A0000"
    },
    "steps": [
      {
        "title": "Les humains écrivent les premiers exemples",
        "text": [
          "Pour apprendre à un modèle à répondre, le labo a besoin de <b>données d'instruction</b> : des prompts associés à des réponses idéales. Ben, annotateur, les écrit à la main.",
          "Chiffres illustratifs : à environ 20 minutes par exemple, 1\u00A0000 bons exemples prennent environ 333 heures à Ben."
        ],
        "metrics": [
          {
            "label": "Par exemple",
            "value": "~20\u00A0min"
          },
          {
            "label": "1\u00A0000 exemples",
            "value": "≈ 333\u00A0h"
          }
        ],
        "flows": [
          "prompt + réponse"
        ]
      },
      {
        "title": "Un modèle apprend le motif à partir de la graine",
        "text": [
          "Ces 1\u00A0000 chats forment une graine. On en montre quelques-uns à un modèle générateur solide et on lui demande d'en écrire sur d'autres sujets, dans le même style.",
          "Du texte écrit par un modèle pour en entraîner un autre, ce sont des <b>données synthétiques</b>."
        ],
        "flows": [
          "5 exemples"
        ]
      },
      {
        "title": "100\u00A0000 chats en quelques heures",
        "text": [
          "Le générateur écrit 100\u00A0000 chats, 100× la graine, en quelques heures au lieu de mois. Il peut aussi durcir volontairement les prompts, en ajoutant étapes et contraintes : l'<b>évolution d'instructions</b> (Auto-Evol le fait automatiquement)."
        ],
        "metrics": [
          {
            "label": "Chats bruts",
            "value": "100\u00A0000"
          },
          {
            "label": "vs graine",
            "value": "100×"
          }
        ],
        "flows": [
          "nouveaux chats"
        ]
      },
      {
        "title": "Filtrer dur : la moitié part",
        "text": [
          "La sortie brute se répète et contient des erreurs. On retire les quasi-doublons (Semhash), on vérifie les réponses vérifiables (exécuter le code, vérifier les maths), et un modèle juge note le reste : <b>LLM-as-a-judge</b>.",
          "Ici 50\u00A0000 sur 100\u00A0000 sont jetés."
        ],
        "subs": {
          "filt": "50\u00A0000 retirés"
        },
        "metrics": [
          {
            "label": "Retirés",
            "value": "50\u00A0000"
          },
          {
            "label": "Gardés",
            "value": "50\u00A0000"
          }
        ],
        "flows": [
          "100\u00A0000"
        ]
      },
      {
        "title": "Le mélange final",
        "text": [
          "Le jeu d'entraînement réunit les 1\u00A0000 chats humains et les 50\u00A0000 synthétiques filtrés : 51\u00A0000. Les exemples de Ben fixent toujours la barre et servent à contrôler le reste par sondage.",
          "Un modèle copie les erreurs de son générateur : la <b>qualité bat la quantité</b>."
        ],
        "takeaway": "Les humains amorcent, les modèles multiplient, les filtres décident ce qui vaut d'être appris.",
        "metrics": [
          {
            "label": "Humains",
            "value": "1\u00A0000"
          },
          {
            "label": "Synthétiques",
            "value": "50\u00A0000"
          },
          {
            "label": "Total",
            "value": "51\u00A0000"
          }
        ],
        "flows": [
          "50\u00A0000",
          "1\u00A0000"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Votre générateur a écrit 40\u00A0000 problèmes de maths avec réponses, et il se trompe environ 10\u00A0% du temps. Quel filtre aide le plus ?",
        "options": [
          "Retirer les problèmes quasi identiques",
          "Recalculer chaque réponse avec une calculatrice ou un solveur et écarter celles qui divergent",
          "Tout garder : plus de données aide toujours"
        ],
        "why": "Quand une réponse peut être vérifiée mécaniquement, vérifiez-la. La déduplication ne repère pas les erreurs, et s'entraîner sur 4\u00A0000 réponses fausses apprend des erreurs."
      },
      {
        "q": "Si un modèle peut écrire 100\u00A0000 chats en quelques heures, pourquoi le labo paie-t-il encore des gens comme Ben ?",
        "options": [
          "Les modèles ne savent pas écrire au format chat",
          "Les exemples humains amorcent le style, fixent la barre de qualité et repèrent les angles morts du générateur",
          "La loi exige que les données d'entraînement soient écrites par des humains"
        ],
        "why": "Les données synthétiques héritent des erreurs et tics du générateur. Les exemples écrits et vérifiés par des humains ancrent ce qu'est une bonne réponse."
      }
    ]
  }
});
