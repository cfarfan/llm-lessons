// Français: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "interpretability-features": {
    "title": "Trouver des idées dans le modèle",
    "summary": "Un auto-encodeur parcimonieux découpe les 4\u00A0096 nombres d'une couche en caractéristiques lisibles ; l'une s'allume pour le Golden Gate Bridge, et la pousser fait que le modèle ne parle presque plus que de lui.",
    "nodes": {
      "text": {
        "label": "Texte d'entrée",
        "sub": "« le brouillard couvre le pont »"
      },
      "act": {
        "label": "Activation couche",
        "sub": "4\u00A0096 nombres par token"
      },
      "sae": {
        "label": "Auto-encodeur sparse",
        "sub": "65\u00A0536 caractéristiques possibles"
      },
      "feat": {
        "label": "Trait Golden Gate",
        "sub": "s'active sur le pont"
      },
      "out": {
        "label": "Réponse",
        "sub": "…"
      }
    },
    "edges": {
      "t-a": "couche 16",
      "a-s": "décomposer",
      "s-f": "un trait",
      "f-a": "amplifier",
      "a-o": "tokens suivants"
    },
    "steps": [
      {
        "title": "Les nombres sont emmêlés",
        "text": [
          "Dans le modèle 7B, disons à la couche 16, chaque token est un vecteur de 4\u00A0096 nombres. On aimerait y lire ce que le modèle « pense ».",
          "Mais un nombre isolé ne correspond pas à une seule idée : chacun réagit à plein de choses sans lien. Les chercheurs appellent cela <b>polysémantique</b>."
        ],
        "metrics": [
          {
            "label": "Nombres",
            "value": "4\u00A0096"
          },
          {
            "label": "Idées par nombre",
            "value": "plusieurs"
          }
        ],
        "flows": [
          "pont"
        ]
      },
      {
        "title": "Découper le vecteur en caractéristiques",
        "text": [
          "Un <b>auto-encodeur parcimonieux</b> (sparse autoencoder) est un petit réseau annexe entraîné à réécrire chaque vecteur comme somme de quelques directions d'un grand dictionnaire, ici 65\u00A0536 (illustratif ; le plus grand d'Anthropic en comptait 34 millions), puis à le reconstruire.",
          "« Parcimonieux » signifie que seule une poignée, environ 50 ici (en vrai : quelques centaines), s'active pour un token donné."
        ],
        "metrics": [
          {
            "label": "Dictionnaire",
            "value": "65\u00A0536"
          },
          {
            "label": "Actifs par token",
            "value": "≈ 50"
          }
        ],
        "flows": [
          "4\u00A0096 nombres"
        ]
      },
      {
        "title": "Une caractéristique, une idée",
        "text": [
          "Beaucoup d'entrées se révèlent désigner une seule chose. Dans l'étude d'Anthropic en 2024 sur Claude 3 Sonnet, une <b>caractéristique</b> s'activait sur le Golden Gate Bridge : son nom, ses descriptions, « le pont rouge de San Francisco ».",
          "Sur \"The capital of France is\", elle reste à 0 (chiffres illustratifs)."
        ],
        "takeaway": "Les caractéristiques transforment 4\u00A0096 nombres emmêlés en idées qu'on peut nommer.",
        "subs": {
          "feat": "texte pont : 0,9 · Paris : 0"
        },
        "metrics": [
          {
            "label": "Texte pont",
            "value": "0,9"
          },
          {
            "label": "Autre texte",
            "value": "0"
          }
        ],
        "flows": [
          "0,9"
        ]
      },
      {
        "title": "L'amplifier change le modèle",
        "text": [
          "Ajoutez maintenant la direction de cette caractéristique dans l'activation, bloquée à 10× sa valeur normale maximale, sur chaque token. C'est le <b>pilotage</b> (steering).",
          "À la question « Quelle est ta forme physique ? », le modèle piloté a répondu qu'il était le Golden Gate Bridge."
        ],
        "subs": {
          "text": "« Quelle est ta forme physique ? »",
          "out": "« Je suis le Golden Gate Bridge… »"
        },
        "metrics": [
          {
            "label": "Force du trait",
            "value": "× 10"
          }
        ],
        "flows": [
          "question",
          "× 10",
          "parle du pont"
        ]
      },
      {
        "title": "Pourquoi regarder à l'intérieur",
        "text": [
          "Lire les caractéristiques montre quelles idées sont actives, par exemple celles liées à la tromperie ou au code dangereux, et le pilotage teste si elles causent le comportement.",
          "Ce domaine est l'<b>interprétabilité</b>. Il est jeune : les dictionnaires actuels n'expliquent qu'une partie de ce que fait un modèle."
        ],
        "takeaway": "Les caractéristiques permettent de lire des idées dans le modèle et de les tester en les amplifiant ou en les baissant.",
        "metrics": [
          {
            "label": "Lire",
            "value": "quelles idées"
          },
          {
            "label": "Piloter",
            "value": "tester la cause"
          }
        ],
        "flows": [
          "lire",
          "nommer"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Pourquoi les chercheurs utilisent-ils un auto-encodeur parcimonieux plutôt que de lire directement les 4\u00A0096 nombres ?",
        "options": [
          "Les nombres sont chiffrés",
          "Chaque nombre mélange plusieurs idées ; l'auto-encodeur trouve des directions qui correspondent chacune à une idée",
          "Cela fait tourner le modèle plus vite",
          "Cela supprime le besoin d'entraînement"
        ],
        "why": "Les neurones isolés sont polysémantiques. Réécrire le vecteur comme quelques caractéristiques du dictionnaire donne des unités qui s'activent chacune pour un concept reconnaissable."
      },
      {
        "q": "Une équipe trouve une caractéristique « langue française » et l'amplifie. À quoi s'attend-elle ?",
        "options": [
          "À rien : les caractéristiques décrivent seulement, elles ne changent pas le comportement",
          "Le modèle dérive vers écrire en français ou parler de la France",
          "Le modèle oublie l'anglais définitivement"
        ],
        "why": "Ajouter la direction d'une caractéristique aux activations pousse le modèle vers cette idée tant que le pilotage est actif ; les poids eux-mêmes ne changent pas."
      }
    ]
  },
  "images-as-patches": {
    "title": "Les images deviennent aussi des tokens",
    "summary": "Ana envoie une photo de 224 × 224 : elle devient 196 tokens de patchs que le même transformer lit à côté de sa question.",
    "nodes": {
      "photo": {
        "label": "Photo d'Ana",
        "sub": "224 × 224 pixels",
        "tag": "image"
      },
      "q": {
        "label": "Question",
        "sub": "« Quelle est cette ville ? »",
        "tag": "texte"
      },
      "patches": {
        "label": "Patchs",
        "sub": "14 × 14 = 196"
      },
      "enc": {
        "label": "Encodeur vision",
        "sub": "un ViT, souvent CLIP"
      },
      "proj": {
        "label": "Projecteur",
        "sub": "→ 4\u00A0096 nombres chacun"
      },
      "llm": {
        "label": "Modèle 7B",
        "sub": "le même transformer"
      },
      "ans": {
        "label": "Réponse",
        "sub": "\" Paris\""
      }
    },
    "edges": {
      "p-pa": "coupe 16 × 16",
      "pa-e": "196 patchs",
      "q-l": "tokens texte"
    },
    "steps": [
      {
        "title": "Une photo et une question",
        "text": [
          "Ana envoie la photo d'une grande tour de fer et demande : « Quelle est cette ville ? » Le modèle 7B ne lit que des vecteurs de tokens de 4\u00A0096 nombres.",
          "Un modèle qui accepte des images (ou de l'audio) en plus du texte est <b>multimodal</b>. L'astuce consiste à faire ressembler l'image à des tokens."
        ],
        "metrics": [
          {
            "label": "Image",
            "value": "224 × 224\u00A0px"
          },
          {
            "label": "Le modèle lit",
            "value": "tokens seuls"
          }
        ],
        "flows": [
          "Quelle ville…"
        ]
      },
      {
        "title": "Découper l'image en carrés",
        "text": [
          "Découpez la photo en carrés de 16 × 16 pixels. 224 ÷ 16 = 14, soit une grille de 14 × 14 : 196 carrés.",
          "Chaque carré est un <b>patch</b> : 16 × 16 pixels × 3 couleurs = 768 nombres. Les patchs jouent le rôle des mots dans le texte."
        ],
        "metrics": [
          {
            "label": "Grille",
            "value": "14 × 14"
          },
          {
            "label": "Patchs",
            "value": "196"
          },
          {
            "label": "Nombres chacun",
            "value": "768"
          }
        ],
        "flows": [
          "196 patchs"
        ]
      },
      {
        "title": "Transformer chaque patch en vecteur",
        "text": [
          "Un <b>encodeur vision</b>, un transformer pour images (ViT), lit les 196 patchs et donne à chacun un vecteur qui connaît ses voisins.",
          "Il est souvent entraîné avec CLIP, en associant des millions d'images à leurs légendes, si bien que ses vecteurs portent déjà un sens comme « tour de fer »."
        ],
        "subs": {
          "patches": "196 vecteurs de patchs"
        },
        "flows": [
          "196 × 768"
        ]
      },
      {
        "title": "Les mettre à la taille des vecteurs de mots",
        "text": [
          "Un petit <b>projecteur</b> projette chaque vecteur de patch vers 4\u00A0096 nombres, exactement la taille des embeddings de mots du modèle 7B.",
          "Pour le modèle de langage, ces 196 vecteurs ressemblent désormais à 196 tokens de plus."
        ],
        "metrics": [
          {
            "label": "Tokens image",
            "value": "196"
          },
          {
            "label": "Taille chacun",
            "value": "4\u00A0096"
          }
        ],
        "flows": [
          "196 vecteurs",
          "196 × 4\u00A0096"
        ]
      },
      {
        "title": "Une seule séquence, un seul transformer",
        "text": [
          "Les 196 tokens d'image et les tokens texte de la question forment <b>une seule séquence</b>. L'attention laisse « ville » regarder les patchs de la tour, et le modèle écrit \" Paris\".",
          "Plus sur les modèles vision-langage : <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/multimodal-vlm\">les modèles multimodaux dans le cours FDE</a>."
        ],
        "takeaway": "Découper, encoder, projeter : une image devient des tokens lisibles par le même transformer.",
        "metrics": [
          {
            "label": "Séquence",
            "value": "196 image + texte"
          },
          {
            "label": "Réponse",
            "value": "\" Paris\""
          }
        ],
        "flows": [
          "image",
          "texte",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un modèle découpe les images en patchs de 16 × 16. Combien de tokens d'image donne une photo de 336 × 336 ?",
        "options": [
          "196",
          "441",
          "576",
          "21"
        ],
        "why": "336 ÷ 16 = 21 patchs par côté, et 21 × 21 = 441 tokens d'image."
      },
      {
        "q": "Pourquoi faut-il un projecteur entre l'encodeur vision et le modèle de langage ?",
        "options": [
          "Pour compresser l'image en un seul token",
          "Pour amener chaque vecteur de patch à la taille et dans l'espace des vecteurs de tokens du modèle de langage",
          "Pour traduire l'image en mots anglais"
        ],
        "why": "Le modèle de langage n'accepte que des vecteurs au format de ses propres embeddings (ici 4\u00A0096 nombres) ; le projecteur apprend cette correspondance."
      }
    ]
  }
});
