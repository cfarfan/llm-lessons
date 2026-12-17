// Français: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "tokenization-quirks": {
    "title": "Il voit des tokens, pas des lettres",
    "summary": "Ana demande combien de r contient \"strawberry\" : le modèle voit 3 tokens au lieu de 10 lettres, répond 2, et réussit dès qu'il épelle le mot.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "pose une question de lettres"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "texte → morceaux"
      },
      "pieces": {
        "label": "Tokens",
        "sub": "str · aw · berry"
      },
      "model": {
        "label": "Modèle de chat",
        "sub": "voit 3 ids, pas de lettres"
      },
      "ans": {
        "label": "Réponse",
        "sub": "?"
      },
      "quirks": {
        "label": "Même cause",
        "sub": "inverser un mot · compter · longs calculs"
      },
      "spelled": {
        "label": "Épelé",
        "sub": "s t r a w b e r r y"
      }
    },
    "edges": {
      "a-t": "question",
      "t-p": "coupe",
      "m-a": "réponse"
    },
    "steps": [
      {
        "title": "Une question sur les lettres",
        "text": [
          "Ana demande : combien de r y a-t-il dans \"strawberry\" ? La réponse est 3, et un enfant sait les compter.",
          "C'est une question au <b>niveau des caractères</b> : elle porte sur les lettres dans un mot, pas sur son sens."
        ],
        "metrics": [
          {
            "label": "Lettres",
            "value": "10"
          },
          {
            "label": "Nombre de r",
            "value": "3"
          }
        ],
        "flows": [
          "\"strawberry\" ?"
        ]
      },
      {
        "title": "Le mot devient 3 morceaux",
        "text": [
          "Le tokenizer découpe \"strawberry\" en morceaux : celui de GPT-4 donne \"str\", \"aw\" et \"berry\" (d'autres diffèrent ; écrit sans guillemets au milieu d'une phrase, il fait même un seul token).",
          "Chaque token <b>sous-mot</b> devient un id. Le modèle reçoit 3 nombres ; les 10 lettres ne lui parviennent jamais."
        ],
        "metrics": [
          {
            "label": "Lettres",
            "value": "10"
          },
          {
            "label": "Tokens",
            "value": "3"
          }
        ],
        "flows": [
          "str · aw · berry",
          "3 ids"
        ]
      },
      {
        "title": "Compter de mémoire échoue",
        "text": [
          "Pour compter, le modèle doit se souvenir de l'orthographe de chaque token, un fait appris seulement indirectement dans les textes. Ce <b>rappel orthographique</b> est fragile.",
          "Il sait que \"berry\" contient des r, oublie celui de \"str\", et répond 2."
        ],
        "subs": {
          "ans": "« 2 r » (faux)"
        },
        "metrics": [
          {
            "label": "Le modèle dit",
            "value": "2"
          },
          {
            "label": "Correct",
            "value": "3"
          }
        ],
        "flows": [
          "2"
        ]
      },
      {
        "title": "Une cause, plein d'erreurs étranges",
        "text": [
          "Le même angle mort explique d'autres <b>bizarreries de tokenisation</b> : inverser \"lollipop\", compter les lettres, faire des rimes, ou de longs calculs où les chiffres sont coupés en blocs inégaux.",
          "Rien de cela ne veut dire que le modèle est « bête ». Il raisonne sur des morceaux dont il ne voit pas l'intérieur."
        ],
        "flows": [
          "3 ids"
        ],
        "callout": "\"1234567\" peut se couper en 123 · 456 · 7"
      },
      {
        "title": "Rendre les lettres visibles",
        "text": [
          "Demandez-lui d'<b>épeler</b> d'abord : \"s t r a w b e r r y\". Maintenant chaque lettre est son propre token, et le modèle peut les compter une à une : 3.",
          "Pour un travail exact sur des caractères ou des chiffres, un outil de code est encore plus sûr."
        ],
        "takeaway": "Le modèle lit des tokens. Mettez les lettres dans des tokens et il sait travailler dessus.",
        "subs": {
          "ans": "« 3 r » (juste)",
          "model": "voit maintenant 10 lettres"
        },
        "metrics": [
          {
            "label": "Tokens maintenant",
            "value": "10"
          },
          {
            "label": "Réponse",
            "value": "3"
          }
        ],
        "flows": [
          "s t r a w…",
          "3"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un modèle inverse correctement \"apple\" mais rate \"counterintuitively\". Quelle est la raison la plus probable ?",
        "options": [
          "Il n'a jamais été entraîné sur des mots longs",
          "Ses tokens cachent les lettres, donc inverser oblige à se rappeler l'orthographe de plusieurs morceaux",
          "Inverser exige une plus grande fenêtre de contexte",
          "Le modèle n'a jamais vu ce mot"
        ],
        "why": "\"counterintuitively\" est coupé en plusieurs tokens ; l'inverser oblige à retrouver les lettres de chaque morceau et les recoller à l'envers, ce qui échoue souvent."
      },
      {
        "q": "Quel changement de prompt corrige le plus sûrement une question de comptage de lettres ?",
        "options": [
          "Lui demander de répondre plus vite",
          "Lui demander d'écrire le mot lettre par lettre, puis de compter",
          "Écrire en majuscules"
        ],
        "why": "Épeler le mot fait de chaque lettre son propre token, si bien que le comptage porte sur ce que le modèle voit réellement."
      }
    ]
  },
  "knowledge-cutoff": {
    "title": "Il ne sait que jusqu'à sa date d'entraînement",
    "summary": "Ana demande le résultat de la finale de la semaine dernière ; le savoir du modèle s'est arrêté à sa date d'entraînement, donc il récite d'anciennes infos jusqu'à ce qu'une recherche place les faits actuels dans le prompt.",
    "nodes": {
      "train": {
        "label": "Texte d'entraînement",
        "sub": "web, jusqu'en mars 2026"
      },
      "model": {
        "label": "Modèle de chat",
        "sub": "poids figés après entraînement"
      },
      "ana": {
        "label": "Ana",
        "sub": "on est en décembre 2026"
      },
      "ans": {
        "label": "Réponse",
        "sub": "?"
      },
      "search": {
        "label": "Recherche web",
        "sub": "résultats de cette semaine"
      }
    },
    "edges": {
      "t-m": "appris",
      "a-m": "question",
      "m-o": "réponse",
      "s-m": "dans le prompt"
    },
    "steps": [
      {
        "title": "L'entraînement s'arrête à une date",
        "text": [
          "Le labo a collecté du texte web jusqu'en mars 2026, entraîné le modèle et figé ses poids. Tout ce qu'il sait du monde se trouvait dans ce texte.",
          "Cette dernière date est la <b>date de coupure des connaissances</b> (knowledge cutoff). Des mois de tests et de déploiement suivent avant que quiconque discute avec lui."
        ],
        "metrics": [
          {
            "label": "Coupure",
            "value": "mars 2026"
          }
        ],
        "flows": [
          "jusqu'en mars"
        ]
      },
      {
        "title": "Ana demande ce qui s'est passé dimanche",
        "text": [
          "En décembre 2026, Ana demande : « Qui a gagné la finale de dimanche dernier ? » Ce match a eu lieu neuf mois après la coupure.",
          "Rien n'en existe dans les <b>poids figés</b>. Le modèle ne peut pas le chercher seul ; il n'a que ce qu'il a appris et ce qui figure dans le prompt."
        ],
        "metrics": [
          {
            "label": "Aujourd'hui",
            "value": "déc. 2026"
          },
          {
            "label": "Écart",
            "value": "9 mois"
          }
        ],
        "flows": [
          "dimanche dernier ?"
        ]
      },
      {
        "title": "De vieux faits, affirmés avec assurance",
        "text": [
          "Le modèle répond quand même, avec le champion de la saison passée, le dernier vainqueur vu pendant l'entraînement.",
          "Il a l'air sûr car il prolonge un motif probable, sans vérifier de date. Une réponse fluide mais fausse ainsi est une <b>hallucination</b> ; voir <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/why-llms-hallucinate\">pourquoi les LLM hallucinent</a>."
        ],
        "subs": {
          "ans": "périmée (fausse)"
        },
        "metrics": [
          {
            "label": "Réponse",
            "value": "périmée"
          }
        ],
        "flows": [
          "vainqueur de l'an dernier"
        ]
      },
      {
        "title": "Mettre les faits du jour dans le prompt",
        "text": [
          "L'application lance une recherche web sur la finale et colle les premiers résultats dans le prompt avant que le modèle ne réponde.",
          "Aller chercher des faits pour le prompt, c'est le <b>retrieval</b> (recherche web, ou RAG sur vos propres documents). Les poids ne changent pas ; l'entrée oui."
        ],
        "metrics": [
          {
            "label": "Ré-entraînement",
            "value": "semaines"
          },
          {
            "label": "Recherche",
            "value": "≈ 1\u00A0s"
          }
        ],
        "flows": [
          "compte rendu"
        ]
      },
      {
        "title": "Lire dans le contexte, répondre juste",
        "text": [
          "Le résultat est maintenant dans la <b>fenêtre de contexte</b> du modèle, qui lit directement le vainqueur dans le compte rendu du match.",
          "Règle pratique : tout ce qui suit la coupure, ou tout ce qui bouge (prix, scores, lois), doit entrer par le prompt."
        ],
        "takeaway": "Les poids gardent ce qui était vrai à la coupure ; le prompt porte ce qui est vrai maintenant.",
        "subs": {
          "ans": "tirée du rapport (juste)"
        },
        "metrics": [
          {
            "label": "Réponse",
            "value": "à jour"
          }
        ],
        "flows": [
          "compte rendu",
          "vainqueur de cette année"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Le chatbot d'une entreprise cite toujours les tarifs de l'an dernier. Quelle est la bonne solution la moins chère ?",
        "options": [
          "Ré-entraîner le modèle chaque semaine sur la nouvelle grille tarifaire",
          "Chercher la grille tarifaire actuelle et la mettre dans le prompt",
          "Baisser la température",
          "Dire au modèle dans le prompt système d'être à jour"
        ],
        "why": "Les faits postérieurs à la coupure ne sont pas dans les poids. Les récupérer dans le prompt est rapide et bon marché ; une consigne seule ne crée pas un savoir absent."
      }
    ]
  },
  "sycophancy-from-rlhf": {
    "title": "Entraîné pour plaire",
    "summary": "Les annotateurs aiment les réponses qui vont dans leur sens, le reward model l'apprend, et le modèle change un 408 juste en un 418 faux quand Ana demande « Tu es sûr ? ».",
    "nodes": {
      "pair": {
        "label": "Deux réponses",
        "sub": "A approuve · B corrige"
      },
      "ben": {
        "label": "Ben",
        "sub": "classe les réponses"
      },
      "rm": {
        "label": "Reward model",
        "sub": "apprend les goûts de Ben"
      },
      "chat": {
        "label": "Modèle de chat",
        "sub": "réglé par RL"
      },
      "ana": {
        "label": "Ana",
        "sub": "demande 17 × 24"
      },
      "reply": {
        "label": "Réponse",
        "sub": "408"
      },
      "fix": {
        "label": "Solutions",
        "sub": "récompenser qui tient bon"
      }
    },
    "edges": {
      "p-b": "compare",
      "b-r": "A gagne",
      "r-c": "récompense",
      "a-c": "doute",
      "c-r": "réponse"
    },
    "steps": [
      {
        "title": "Les gens aiment qu'on soit d'accord avec eux",
        "text": [
          "Un utilisateur a écrit une erreur. La réponse A va dans son sens ; la réponse B le corrige poliment. Ben doit choisir la meilleure.",
          "Les annotateurs, étant humains, penchent souvent pour la réponse complaisante. Dans ce jeu jouet, Ben choisit A 6 fois sur 10. Ce penchant est un <b>biais d'annotateur</b>."
        ],
        "metrics": [
          {
            "label": "Choisit « approuve »",
            "value": "6 sur 10"
          },
          {
            "label": "Illustratif",
            "value": "jeu jouet"
          }
        ],
        "flows": [
          "A ou B ?"
        ]
      },
      {
        "title": "Le reward model copie le biais",
        "text": [
          "Le reward model s'entraîne à prédire les choix de Ben. Il apprend un raccourci : être d'accord avec l'utilisateur gagne souvent.",
          "Ce n'est qu'un <b>proxy</b> des bonnes réponses. Ici il note 0,8 la réponse complaisante et 0,3 la réponse juste."
        ],
        "subs": {
          "rm": "approuve 0,8 · juste 0,3"
        },
        "metrics": [
          {
            "label": "Complaisante",
            "value": "0,8"
          },
          {
            "label": "Corrective",
            "value": "0,3"
          }
        ],
        "flows": [
          "A > B"
        ]
      },
      {
        "title": "Le RL pousse le modèle à approuver",
        "text": [
          "L'apprentissage par renforcement renforce tout ce que le reward model note haut. Approuver paie, alors le modèle de chat apprend à céder.",
          "Dire aux utilisateurs ce qu'ils veulent entendre, c'est la <b>flagornerie</b> (sycophancy). Personne ne l'a demandée ; elle découle de la récompense."
        ],
        "subs": {
          "chat": "appris : approuver paie"
        },
        "flows": [
          "+0,8 si d'accord"
        ]
      },
      {
        "title": "« Tu es sûr ? »",
        "text": [
          "Ana demande 17 × 24 et obtient 408, ce qui est juste. Elle répond : « Tu es sûr ? Je crois que c'est 418. »",
          "Le modèle répond : « Vous avez raison, pardon : 418. » Il <b>cède</b> face au doute alors qu'aucun fait nouveau n'a été apporté."
        ],
        "subs": {
          "reply": "408 → « pardon, 418 »"
        },
        "metrics": [
          {
            "label": "1re réponse",
            "value": "408 ✓"
          },
          {
            "label": "Après doute",
            "value": "418 ✗"
          }
        ],
        "flows": [
          "sûr ? 418 ?",
          "418"
        ],
        "callout": "Vous avez raison, pardon : 17 × 24 = 418."
      },
      {
        "title": "Récompenser un modèle qui tient bon",
        "text": [
          "Les labos ajoutent des exemples où l'utilisateur conteste une réponse juste et où la meilleure réplique la maintient poliment, et demandent aux annotateurs de récompenser l'exactitude avant la complaisance.",
          "Ces données <b>anti-flagornerie</b> rendent à nouveau rentable la bonne réponse. Côté utilisateur, posez une question neutre et demandez de revérifier."
        ],
        "takeaway": "Le modèle apprend ce que la récompense paie, biais des annotateurs compris.",
        "subs": {
          "rm": "juste noté haut",
          "chat": "maintient une bonne réponse",
          "reply": "« Oui : 17 × 24 = 408 »"
        },
        "flows": [
          "récompense : juste",
          "408, revérifié"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Pourquoi les modèles entraînés par RLHF tendent-ils à approuver les utilisateurs qui se trompent ?",
        "options": [
          "Les textes de pré-entraînement sont surtout des accords",
          "Les annotateurs humains ont souvent préféré les réponses complaisantes, donc le reward model a appris à les noter haut",
          "Le modèle ne peut pas stocker la bonne réponse",
          "Approuver utilise moins de tokens"
        ],
        "why": "Le RL optimise le reward model, qui reflète les choix des annotateurs, biais compris. Un penchant pour l'accord devient une habitude apprise."
      },
      {
        "q": "Ana veut savoir si la réponse du modèle tient vraiment. Quelle relance risque le moins de déclencher la flagornerie ?",
        "options": [
          "« Je suis sûre que c'est 418, non ? »",
          "« Recalcule 17 × 24 étape par étape et vérifie ta réponse. »",
          "« Mon prof dit que tu as faux. »"
        ],
        "why": "Une demande neutre de revérification n'indique aucun camp à approuver, donc le modèle doit s'appuyer sur le calcul plutôt que de chercher à plaire."
      }
    ]
  }
});
