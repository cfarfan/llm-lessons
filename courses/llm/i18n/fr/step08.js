// Français: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "reward-model-rlhf": {
    "title": "RLHF : un reward model apprend vos goûts",
    "summary": "Ben classe deux réponses, un reward model apprend à les noter 0,8 et 0,3, et l'apprentissage par renforcement pousse le modèle de chat vers de hauts scores, tenu en laisse par son ancienne version.",
    "nodes": {
      "pol": {
        "label": "Modèle de chat",
        "sub": "après SFT"
      },
      "a": {
        "label": "Réponse A",
        "sub": "analogie claire"
      },
      "b": {
        "label": "Réponse B",
        "sub": "jargon dense"
      },
      "ben": {
        "label": "Ben",
        "sub": "compare"
      },
      "rm": {
        "label": "Reward model",
        "sub": "un score par réponse"
      },
      "ref": {
        "label": "Copie gelée",
        "sub": "le modèle SFT"
      }
    },
    "edges": {
      "n-r": "A > B",
      "r-p": "récompense",
      "f-p": "laisse KL"
    },
    "steps": [
      {
        "title": "Comparer est plus facile qu'écrire",
        "text": [
          "Ana demande : « Explique un trou noir à un enfant de 10 ans. » Le modèle fine-tuné écrit deux réponses. Écrire la réponse parfaite est difficile ; dire laquelle des deux est meilleure est rapide.",
          "Ce choix est une <b>préférence</b>."
        ],
        "flows": [
          "réponse A",
          "réponse B"
        ],
        "callout": "A : « un siphon si fort que même la lumière y tombe » · B : « la vitesse de libération dépasse c »"
      },
      {
        "title": "Ben choisit la meilleure",
        "text": [
          "Ben lit les deux et note A meilleure que B. Un prompt avec une réponse choisie et une rejetée forme une <b>paire de préférence</b>.",
          "Les labos en collectent des centaines de milliers à des millions (Llama 2 en a utilisé environ 1,4 million)."
        ],
        "subs": {
          "ben": "A > B"
        },
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Un reward model apprend à noter",
        "text": [
          "Un <b>reward model</b>, un modèle de langage qui sort un seul nombre, est entraîné sur ces paires pour que la réponse choisie reçoive un score plus haut que la rejetée.",
          "Après entraînement, il donne 0,8 à A et 0,3 à B (scores illustratifs), et peut noter des réponses que Ben n'a jamais vues."
        ],
        "subs": {
          "rm": "A 0,8 · B 0,3"
        },
        "metrics": [
          {
            "label": "Score A",
            "value": "0,8"
          },
          {
            "label": "Score B",
            "value": "0,3"
          }
        ],
        "flows": [
          "paires"
        ]
      },
      {
        "title": "L'apprentissage par renforcement chasse le score",
        "text": [
          "Le modèle de chat répond maintenant à des milliers de nouveaux prompts. Le reward model note chaque réponse, et <b>PPO</b>, une méthode d'apprentissage par renforcement, pousse le modèle vers ce qui obtient un haut score.",
          "Aucun humain dans cette boucle : des millions de notes, en quelques heures."
        ],
        "metrics": [
          {
            "label": "Notes humaines requises",
            "value": "0"
          }
        ],
        "flows": [
          "nouvelle réponse",
          "+0,8"
        ]
      },
      {
        "title": "Le tenir en laisse",
        "text": [
          "À chasser seul le score, le modèle trouve des astuces que le reward model surnote, comme des réponses longues et flatteuses. Pour l'en empêcher, chaque étape paie aussi une <b>pénalité KL</b> s'il s'éloigne d'une copie gelée du modèle SFT."
        ],
        "takeaway": "RLHF : des humains classent, un reward model apprend le classement, le RL le maximise sous laisse KL.",
        "flows": [
          "récompense",
          "rester proche"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Pourquoi entraîner un reward model plutôt que de faire noter chaque réponse par des humains pendant le RL ?",
        "options": [
          "Les annotateurs ne savent pas comparer des réponses",
          "Le RL demande des millions de notes, bien plus que des humains ne peuvent en fournir à temps",
          "Le reward model est toujours plus précis que les humains"
        ],
        "why": "Le reward model distille des milliers de comparaisons humaines en un noteur qui tourne autant que le RL l'exige."
      },
      {
        "q": "Une équipe retire la pénalité KL pour accélérer l'entraînement. Les récompenses grimpent, mais les réponses deviennent longues et obséquieuses. Qu'est-ce ?",
        "options": [
          "De l'oubli catastrophique",
          "Du reward hacking : exploiter les failles du reward model",
          "Un surapprentissage du tokenizer"
        ],
        "why": "Le reward model est une copie imparfaite des goûts humains. Sans laisse vers le modèle d'origine, le RL dérive vers tout ce qui le trompe."
      }
    ]
  },
  "dpo": {
    "title": "DPO : apprendre directement des paires",
    "summary": "Avec la même paire classée par Ben, DPO se passe du reward model : il monte la probabilité de la réponse choisie et baisse celle de la rejetée, mesurées face à une copie gelée.",
    "nodes": {
      "pair": {
        "label": "Paire de préférence",
        "sub": "A choisie · B rejetée"
      },
      "pol": {
        "label": "Modèle de chat",
        "sub": "en entraînement"
      },
      "ref": {
        "label": "Référence",
        "sub": "copie SFT gelée"
      },
      "a": {
        "label": "Choisie A",
        "sub": "log p ?"
      },
      "b": {
        "label": "Rejetée B",
        "sub": "log p ?"
      },
      "rm": {
        "label": "Reward model",
        "sub": "inutile"
      }
    },
    "edges": {
      "m-a": "monter",
      "m-b": "baisser"
    },
    "steps": [
      {
        "title": "Supprimer l'intermédiaire",
        "text": [
          "RLHF entraîne un reward model, puis fait tourner du RL contre lui. <b>DPO</b> (Direct Preference Optimization) vise le même objectif à partir des seules paires de préférence, avec une loss d'entraînement ordinaire."
        ],
        "metrics": [
          {
            "label": "Reward model",
            "value": "aucun"
          },
          {
            "label": "Boucle RL",
            "value": "aucune"
          }
        ],
        "flows": [
          "paires"
        ]
      },
      {
        "title": "Une copie gelée note le point de départ",
        "text": [
          "Reprenez la paire de Ben : A choisie, B rejetée. Un <b>modèle de référence</b> gelé, le modèle SFT, attribue une log-probabilité à chaque réponse complète : A −40, B −38 (illustratif).",
          "Avant DPO, le modèle préfère même légèrement B."
        ],
        "subs": {
          "a": "réf log p −40",
          "b": "réf log p −38"
        },
        "flows": [
          "A, B",
          "−40",
          "−38"
        ]
      },
      {
        "title": "Écarter la paire",
        "text": [
          "Chaque étape monte la log-probabilité de la réponse choisie et baisse celle de la rejetée, toutes deux comptées par rapport à la référence : le <b>log-ratio</b>.",
          "Après entraînement : A −36 (+4 vs référence), B −45 (−7)."
        ],
        "subs": {
          "a": "−40 → −36 (+4)",
          "b": "−38 → −45 (−7)"
        },
        "metrics": [
          {
            "label": "A vs réf",
            "value": "+4"
          },
          {
            "label": "B vs réf",
            "value": "−7"
          }
        ],
        "flows": [
          "+4",
          "−7"
        ]
      },
      {
        "title": "La loss, avec β comme laisse",
        "text": [
          "DPO multiplie chaque écart par <b>β</b> (ici 0,1) : A +0,4, B −0,7, soit une marge de 1,1. La loss vaut −ln σ(marge) : 0,69 au départ (marge 0), ≈ 0,29 maintenant.",
          "β joue le rôle de la pénalité KL de RLHF : plus β est grand, plus le modèle reste proche de la référence."
        ],
        "metrics": [
          {
            "label": "Marge",
            "value": "1,1"
          },
          {
            "label": "Loss",
            "value": "0,69 → 0,29"
          }
        ],
        "callout": "0,1 × (+4) − 0,1 × (−7) = 1,1 → −ln σ(1,1) ≈ 0,29"
      },
      {
        "title": "Plus simple, donc très utilisé",
        "text": [
          "Un modèle à entraîner et une copie gelée, pas de reward model, pas de sampling pendant l'entraînement. Il apprend sur un jeu fixe de paires, ce qui le rend <b>hors ligne</b> : bon marché et stable, même s'il ne peut pas explorer de nouvelles réponses comme le RL."
        ],
        "takeaway": "DPO transforme directement les paires de préférence en loss : choisie en haut, rejetée en bas, face à une copie gelée.",
        "flows": [
          "paires",
          "monter",
          "baisser"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Que supprime DPO par rapport à RLHF ?",
        "options": [
          "Les paires de préférence humaines",
          "Le reward model séparé et la boucle d'échantillonnage RL",
          "Le modèle pré-entraîné"
        ],
        "why": "DPO a toujours besoin de paires de préférence, mais il les transforme directement en loss sur le modèle de chat, avec seulement une copie de référence gelée à côté."
      },
      {
        "q": "Avec β = 0,1, l'entraînement déplace la réponse choisie de +2 et la rejetée de −3 (log-probabilité vs référence). Quelle est la marge ?",
        "options": [
          "0,1",
          "0,5",
          "5",
          "−0,1"
        ],
        "why": "0,1 × (+2) − 0,1 × (−3) = 0,2 + 0,3 = 0,5. La loss −ln σ(marge) baisse quand la marge grandit."
      }
    ]
  },
  "reasoning-rl-grpo": {
    "title": "Enseigner le raisonnement par réponses vérifiables",
    "summary": "Le modèle tente 17 × 24 huit fois ; un vérificateur trouve 3 bonnes réponses, et GRPO récompense les essais au-dessus de la moyenne ; le vérificateur remplace un reward model.",
    "nodes": {
      "prob": {
        "label": "Problème de maths",
        "sub": "17 × 24 = ?"
      },
      "pol": {
        "label": "Modèle",
        "sub": "réfléchit, puis répond"
      },
      "group": {
        "label": "Groupe de 8",
        "sub": "8 essais"
      },
      "check": {
        "label": "Vérificateur",
        "sub": "réponse = 408 ?"
      },
      "adv": {
        "label": "Avantage",
        "sub": "vs moyenne du groupe"
      }
    },
    "edges": {
      "p-m": "prompt",
      "m-g": "tirer ×8",
      "c-a": "récompenses",
      "a-m": "mise à jour"
    },
    "steps": [
      {
        "title": "Une réponse qu'un programme peut vérifier",
        "text": [
          "« Combien font 17 × 24 ? » a une seule bonne réponse, 408, qu'un programme vérifie instantanément. Un test unitaire fait pareil pour du code.",
          "Un score issu d'une telle vérification est une <b>récompense vérifiable</b> : ni note humaine, ni reward model à tromper."
        ],
        "metrics": [
          {
            "label": "Vraie réponse",
            "value": "408"
          }
        ],
        "flows": [
          "17 × 24"
        ]
      },
      {
        "title": "Tirer un groupe d'essais",
        "text": [
          "Le modèle répond 8 fois au même problème, en écrivant son raisonnement chaque fois. Un peu d'aléatoire dans le sampling fait varier les essais.",
          "Ces 8 essais forment un <b>groupe</b>."
        ],
        "metrics": [
          {
            "label": "Essais",
            "value": "8"
          }
        ],
        "flows": [
          "essai"
        ]
      },
      {
        "title": "Vérifier chacun",
        "text": [
          "Le vérificateur compare chaque réponse finale à 408. Trois essais tombent juste et gagnent une <b>récompense</b> de 1 ; les cinq autres (398, 418, 388, 418, 428) obtiennent 0."
        ],
        "subs": {
          "group": "3 justes · 5 faux"
        },
        "metrics": [
          {
            "label": "Justes",
            "value": "3 sur 8"
          },
          {
            "label": "Faux",
            "value": "5 sur 8"
          }
        ],
        "flows": [
          "408 ✓",
          "418 ✗"
        ]
      },
      {
        "title": "Comparer au sein du groupe",
        "text": [
          "La récompense moyenne du groupe vaut 3/8 = 0,375. L'<b>avantage</b> de chaque essai est sa récompense moins cette moyenne, divisée par la dispersion (écart-type 0,484) : +1,29 pour les justes, −0,77 pour les faux.",
          "Au-dessus de la moyenne on pousse vers le haut, en dessous vers le bas ; les poussées s'équilibrent."
        ],
        "metrics": [
          {
            "label": "Moyenne",
            "value": "0,375"
          },
          {
            "label": "Justes",
            "value": "+1,29"
          },
          {
            "label": "Faux",
            "value": "−0,77"
          }
        ],
        "flows": [
          "1,1,1,0,0,0,0,0"
        ],
        "callout": "(1 − 0,375) / 0,484 = +1,29 · (0 − 0,375) / 0,484 = −0,77"
      },
      {
        "title": "Renforcer ce qui a marché",
        "text": [
          "Chaque token des trois essais justes, raisonnement compris, devient plus probable ; ceux des faux le deviennent moins. Répété sur des milliers de problèmes, le modèle apprend à raisonner plus soigneusement.",
          "C'est <b>GRPO</b> (Group Relative Policy Optimization) : la moyenne du groupe remplace un critique appris."
        ],
        "takeaway": "Essayez plusieurs fois, vérifiez les réponses, et renforcez les essais au-dessus de la moyenne du groupe.",
        "metrics": [
          {
            "label": "Reward model",
            "value": "aucun"
          },
          {
            "label": "Modèle critique",
            "value": "aucun"
          }
        ],
        "flows": [
          "+1,29 / −0,77",
          "essai suivant"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sur un problème, les 8 essais sont tous justes. Qu'apprend GRPO de ce groupe ?",
        "options": [
          "Beaucoup : chaque essai est récompensé",
          "Rien : tous les avantages valent 0, car aucun essai ne bat la moyenne",
          "Il raccourcit les réponses"
        ],
        "why": "L'avantage vaut récompense moins moyenne du groupe. Si toutes les récompenses sont égales, chaque avantage vaut 0 ; les problèmes trop faciles, ou trop durs, n'apprennent rien."
      },
      {
        "q": "Dans ce montage, pourquoi n'a-t-on besoin ni d'un reward model ni d'un modèle critique (value) ?",
        "options": [
          "Un vérificateur fournit la récompense, et la moyenne du groupe fournit la référence",
          "Il copie les réponses d'un plus gros modèle",
          "Il utilise des classements humains à la place"
        ],
        "why": "Le vérificateur donne directement la récompense, et la moyenne du groupe de GRPO remplace le critique. (GRPO peut aussi utiliser un reward model, comme dans DeepSeekMath.)"
      }
    ]
  }
});
