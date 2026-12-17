// Français: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "benchmarks-and-contamination": {
    "title": "Les benchmarks, et comment ils fuitent",
    "summary": "Un nouveau modèle obtient 90\u00A0% sur un benchmark de maths public, puis 60\u00A0% sur une réécriture fraîche des mêmes questions : le test avait fuité dans ses données d'entraînement.",
    "nodes": {
      "bench": {
        "label": "Benchmark maths",
        "sub": "1\u00A0000 questions + réponses"
      },
      "web": {
        "label": "Crawl web",
        "sub": "texte d'entraînement"
      },
      "model": {
        "label": "Nouveau modèle",
        "sub": "du labo"
      },
      "score": {
        "label": "Score",
        "sub": "90\u00A0% sur le benchmark"
      },
      "fresh": {
        "label": "Réécriture fraîche",
        "sub": "mêmes compétences, nouveaux mots"
      }
    },
    "edges": {
      "b-m": "questions",
      "m-s": "noté",
      "b-w": "publié en ligne",
      "w-m": "entraîné sur",
      "f-m": "nouveau test"
    },
    "steps": [
      {
        "title": "Un test fixe aux réponses connues",
        "text": [
          "Un <b>benchmark</b> est un jeu fixe de questions aux réponses connues : ici 1\u00A0000 problèmes de maths. Chaque labo le passe et obtient un nombre comparable.",
          "Le nouveau modèle du labo y répond et un script vérifie chaque réponse. Il obtient 90\u00A0% (chiffres illustratifs)."
        ],
        "metrics": [
          {
            "label": "Questions",
            "value": "1\u00A0000"
          },
          {
            "label": "Score",
            "value": "90\u00A0%"
          }
        ],
        "flows": [
          "1\u00A0000 Q",
          "réponses"
        ]
      },
      {
        "title": "Le test est public",
        "text": [
          "Le benchmark a été publié il y a des années. Ses questions, avec leurs solutions détaillées, figurent maintenant dans des articles, des dépôts GitHub et des forums.",
          "Tout ce qui est public finit dans le crawl web. C'est une <b>fuite</b> : l'examen traîne là où les élèves révisent."
        ],
        "subs": {
          "web": "contient le test"
        },
        "metrics": [
          {
            "label": "Score",
            "value": "90\u00A0%"
          }
        ],
        "flows": [
          "Q + réponse"
        ]
      },
      {
        "title": "Le modèle a révisé l'examen",
        "text": [
          "Le labo pré-entraîne sur ce crawl, donc le modèle a lu beaucoup de questions du test juste à côté de leurs réponses.",
          "Des données de test dans les données d'entraînement, c'est de la <b>contamination</b>. Le modèle peut réciter des réponses au lieu de résoudre, et le score ne dit plus lequel."
        ],
        "subs": {
          "score": "90\u00A0%, mais pourquoi ?"
        },
        "metrics": [
          {
            "label": "Score",
            "value": "90\u00A0% ?"
          }
        ],
        "flows": [
          "mémorisé"
        ]
      },
      {
        "title": "Une réécriture fraîche dit la vérité",
        "text": [
          "Réécrivez les 1\u00A0000 mêmes problèmes avec de nouveaux nombres et énoncés : mêmes compétences, même difficulté, jamais en ligne.",
          "Sur cette version <b>mise de côté</b> (held-out), le modèle obtient 60\u00A0%. Trente points de l'ancien score venaient de la mémoire, pas des maths."
        ],
        "takeaway": "Une grosse chute sur une réécriture indique que le modèle avait vu le test.",
        "subs": {
          "score": "60\u00A0% sur la réécriture"
        },
        "metrics": [
          {
            "label": "Jeu fuité",
            "value": "90\u00A0%"
          },
          {
            "label": "Jeu frais",
            "value": "60\u00A0%"
          },
          {
            "label": "Écart",
            "value": "30 pts"
          }
        ],
        "flows": [
          "nouvelles Q",
          "réponses"
        ]
      },
      {
        "title": "Garder le test hors de l'entraînement",
        "text": [
          "Les labos luttent avec la <b>décontamination</b> : chercher les questions de test dans le corpus d'entraînement (longues suites de mots identiques) et les supprimer.",
          "Les évaluateurs gardent aussi des jeux privés et rédigent de nouvelles questions après la date d'entraînement du modèle."
        ],
        "takeaway": "Un benchmark ne mesure une compétence que tant que le modèle ne l'a pas vu.",
        "subs": {
          "web": "questions de test retirées"
        },
        "labels": {
          "b-w": "filtré"
        },
        "metrics": [
          {
            "label": "Score fiable si",
            "value": "test inédit"
          }
        ],
        "flows": [
          "texte propre"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un modèle obtient 95\u00A0% sur un benchmark de code publié en 2021 et 55\u00A0% sur un nouveau écrit le mois dernier au même niveau. Quelle est la raison la plus probable ?",
        "options": [
          "Le nouveau benchmark est plus dur par hasard",
          "Le benchmark de 2021 a fuité dans les données d'entraînement",
          "Le modèle s'est dégradé depuis 2021",
          "Les benchmarks de code sont toujours bruités"
        ],
        "why": "Même compétence, même niveau, grand écart : l'ancien test était probablement sur le web et dans les données d'entraînement, donc une part des 95\u00A0% est de la mémoire."
      },
      {
        "q": "Vous voulez savoir si un score de 90\u00A0% est réel. Quelle est la vérification solide la moins chère ?",
        "options": [
          "Relancer le même benchmark",
          "L'évaluer sur une version réécrite des questions que le modèle n'a pas pu voir",
          "Demander au modèle s'il a vu le test"
        ],
        "why": "Relancer répète la même contamination, et le modèle ne sait pas rapporter de manière fiable sur quoi il a été entraîné. Une version fraîche et inédite mesure la compétence."
      }
    ]
  },
  "perplexity": {
    "title": "Perplexity : à quel point le modèle est surpris",
    "summary": "Un modèle de base lit un texte inédit : sa loss moyenne de 1,386 par token devient une perplexity de 4, aussi indécis qu'entre 4 choix égaux.",
    "nodes": {
      "text": {
        "label": "Texte inédit",
        "sub": "jamais vu à l'entraînement"
      },
      "model": {
        "label": "Modèle A",
        "sub": "modèle de base"
      },
      "probs": {
        "label": "p(vrai token suivant)",
        "sub": "0,5 · 0,5 · 0,125 · 0,125"
      },
      "loss": {
        "label": "Loss moyenne",
        "sub": "?"
      },
      "ppl": {
        "label": "Perplexity",
        "sub": "?"
      },
      "modelb": {
        "label": "Modèle B",
        "sub": "modèle de base"
      },
      "note": {
        "label": "Pas un score de chat",
        "sub": "ne dit rien sur l'utilité"
      }
    },
    "edges": {
      "t-m": "lit",
      "m-p": "prédit",
      "p-l": "−ln, moyenne",
      "l-p": "e^loss",
      "t-b": "même texte",
      "b-p": "loss 1,792"
    },
    "steps": [
      {
        "title": "Noter chaque prédiction sur du texte inédit",
        "text": [
          "Donnez à un modèle de base un texte sur lequel il ne s'est jamais entraîné et regardez, à chaque position, quelle probabilité il a donnée au token qui suivait vraiment.",
          "Ici quatre positions obtiennent 0,5 ; 0,5 ; 0,125 et 0,125. Une faible probabilité signifie que le modèle a été pris au dépourvu : forte <b>surprise</b>."
        ],
        "metrics": [
          {
            "label": "Positions",
            "value": "4"
          },
          {
            "label": "Plus bas p",
            "value": "0,125"
          }
        ],
        "flows": [
          "4 tokens",
          "p = 0,5 ; 0,125…"
        ]
      },
      {
        "title": "Transformer les prédictions en une loss",
        "text": [
          "La loss de chaque position vaut −ln p, comme au pré-entraînement : 0,693 ; 0,693 ; 2,079 et 2,079. Leur somme vaut 5,545.",
          "Divisé par 4 positions, cela donne une <b>loss moyenne</b> (entropie croisée) de 1,386 par token."
        ],
        "subs": {
          "loss": "1,386 par token"
        },
        "metrics": [
          {
            "label": "Somme des losses",
            "value": "5,545"
          },
          {
            "label": "Moyenne",
            "value": "1,386"
          }
        ],
        "flows": [
          "5,545 / 4"
        ]
      },
      {
        "title": "Inverser le logarithme",
        "text": [
          "Élevez e à la puissance de la loss moyenne : <code>e^1.386 = 4.0</code>. Ce nombre est la <b>perplexity</b>.",
          "Même information que la loss, sur une échelle plus parlante."
        ],
        "subs": {
          "ppl": "4,0"
        },
        "metrics": [
          {
            "label": "Loss moyenne",
            "value": "1,386"
          },
          {
            "label": "Perplexity",
            "value": "4,0"
          }
        ],
        "flows": [
          "e^1,386"
        ]
      },
      {
        "title": "Ce que signifie « 4 »",
        "text": [
          "Une perplexity de 4 signifie que le modèle est, en moyenne, aussi indécis que s'il choisissait entre 4 tokens également probables.",
          "Voyez-la comme son <b>facteur de branchement</b>. Un modèle parfait obtient 1 ; un modèle qui tire au hasard sur 32\u00A0000 tokens obtient 32\u00A0000. Plus c'est bas, mieux c'est."
        ],
        "takeaway": "Perplexity = e^(loss moyenne) : le nombre de choix égaux que le modèle pense avoir.",
        "subs": {
          "ppl": "4,0 : comme 4 choix égaux"
        },
        "metrics": [
          {
            "label": "Parfait",
            "value": "1"
          },
          {
            "label": "Ce modèle",
            "value": "4,0"
          },
          {
            "label": "Au hasard",
            "value": "32\u00A0000"
          }
        ]
      },
      {
        "title": "Comparer des modèles sur le même texte",
        "text": [
          "Le modèle B lit le même texte avec une loss moyenne de 1,792 : perplexity <code>e^1.792 = 6.0</code>. Le modèle A prédit mieux ce texte.",
          "La comparaison n'est juste qu'avec le même texte et le <b>même tokenizer</b> : un tokenizer aux tokens plus longs fait moins de prédictions, mais plus dures."
        ],
        "subs": {
          "ppl": "A : 4,0 · B : 6,0"
        },
        "metrics": [
          {
            "label": "Modèle A",
            "value": "4,0"
          },
          {
            "label": "Modèle B",
            "value": "6,0"
          }
        ],
        "flows": [
          "mêmes 4 tokens",
          "6,0"
        ]
      },
      {
        "title": "Ce qu'elle ne peut pas vous dire",
        "text": [
          "La perplexity mesure à quel point un modèle prédit du texte. Elle ne dit pas si ses réponses de chat sont utiles, vraies ou sûres.",
          "Après alignement, un modèle de chat a souvent une perplexity <em>plus haute</em> sur du texte web tout en étant bien plus utile. Servez-vous-en pour les <b>modèles de base</b> ; évaluez les modèles de chat autrement."
        ],
        "takeaway": "Perplexity plus basse = meilleure prédiction du token suivant, pas meilleur assistant.",
        "metrics": [
          {
            "label": "Utile pour",
            "value": "modèles de base"
          },
          {
            "label": "Pas pour",
            "value": "qualité chat"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sur le même texte inédit avec le même tokenizer, le modèle X a une perplexity de 8 et le modèle Y de 5. Que pouvez-vous dire ?",
        "options": [
          "X est meilleur : un nombre plus grand signifie plus de savoir",
          "Y prédit mieux ce texte",
          "Y sera le meilleur chatbot",
          "Rien : les perplexities ne sont jamais comparables"
        ],
        "why": "Une perplexity plus basse signifie moins de surprise face aux vrais tokens suivants. Cela ne dit rien directement sur l'utilité en chat."
      },
      {
        "q": "La loss moyenne d'un modèle sur un texte vaut ln 2 ≈ 0,693. Quelle est sa perplexity ?",
        "options": [
          "0,693",
          "2",
          "1,386",
          "0,5"
        ],
        "why": "La perplexity vaut e élevé à la loss moyenne, et e^(ln 2) = 2 : aussi indécis qu'un pile ou face entre deux tokens."
      }
    ]
  },
  "arena-elo": {
    "title": "Arena : les humains votent, les scores suivent",
    "summary": "Ana compare deux réponses anonymes et choisit l'outsider : le modèle B (1\u00A0200) bat le modèle A (1\u00A0250), et les deux scores bougent de 18 points.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "demande, lit, vote"
      },
      "arena": {
        "label": "Arena",
        "sub": "cache les noms"
      },
      "a": {
        "label": "Modèle A",
        "sub": "score 1\u00A0250"
      },
      "b": {
        "label": "Modèle B",
        "sub": "score 1\u00A0200"
      },
      "board": {
        "label": "Classement",
        "sub": "A 1\u00A0250 · B 1\u00A0200"
      }
    },
    "edges": {
      "r-d": "vote"
    },
    "steps": [
      {
        "title": "Même prompt, deux modèles cachés",
        "text": [
          "Ana tape un prompt dans l'Arena. La plateforme l'envoie à deux modèles tirés au hasard et cache qui est qui.",
          "Cette <b>comparaison à l'aveugle</b> empêche les noms de marque d'influencer le vote."
        ],
        "subs": {
          "a": "affiché « Assistant 1 »",
          "b": "affiché « Assistant 2 »"
        },
        "metrics": [
          {
            "label": "Noms affichés",
            "value": "aucun"
          }
        ],
        "flows": [
          "prompt",
          "prompt",
          "prompt"
        ]
      },
      {
        "title": "Ana choisit la meilleure réponse",
        "text": [
          "Les deux réponses s'affichent côte à côte. Ana trouve l'Assistant 2 meilleur et clique dessus.",
          "Un <b>vote par paire</b> dit seulement « celui-ci bat celui-là », ce que tout le monde juge facilement."
        ],
        "flows": [
          "réponse 1",
          "réponse 2",
          "2 est meilleur"
        ],
        "callout": "Réponse 2 plus claire. Vote : 2"
      },
      {
        "title": "Les scores prédisaient l'inverse",
        "text": [
          "Révélation : l'Assistant 2 était le modèle B, noté 1\u00A0200, face au modèle A à 1\u00A0250 (scores illustratifs). Un écart de 50 points donnait A gagnant 57\u00A0% du temps.",
          "Cette prévision est le <b>score attendu</b> : <code>1 / (1 + 10^(−50/400)) ≈ 0.57</code> pour A, 0,43 pour B."
        ],
        "subs": {
          "a": "score 1\u00A0250",
          "b": "score 1\u00A0200"
        },
        "metrics": [
          {
            "label": "A attendu",
            "value": "57\u00A0%"
          },
          {
            "label": "B attendu",
            "value": "43\u00A0%"
          }
        ]
      },
      {
        "title": "Le vote fait bouger les deux scores",
        "text": [
          "Une mise à jour de <b>score Elo</b> déplace chaque modèle de K × (résultat − attendu). Avec K = 32 : B gagne 32 × (1 − 0,43) ≈ 18, A perd autant.",
          "Classement : B 1\u00A0218, A 1\u00A0232 (K = 32 est illustratif). L'Arena actuelle ajuste plutôt tous les votes d'un coup avec un modèle de Bradley–Terry ; même échelle, même logique."
        ],
        "subs": {
          "board": "A 1\u00A0232 · B 1\u00A0218",
          "a": "score 1\u00A0232",
          "b": "score 1\u00A0218"
        },
        "metrics": [
          {
            "label": "Modèle B",
            "value": "+18"
          },
          {
            "label": "Modèle A",
            "value": "−18"
          }
        ],
        "flows": [
          "B gagne"
        ]
      },
      {
        "title": "Les surprises comptent plus",
        "text": [
          "Si A avait gagné comme prévu, il n'aurait pris que 32 × (1 − 0,57) ≈ 14. Un résultat attendu apprend peu aux scores.",
          "Une <b>surprise</b>, la victoire du moins bien classé, fait bouger davantage les scores. Battre un modèle fort rapporte plus que battre un modèle faible."
        ],
        "takeaway": "Variation = K × (réel − attendu) : c'est la surprise qui fait bouger le score.",
        "metrics": [
          {
            "label": "Surprise (B gagne)",
            "value": "±18"
          },
          {
            "label": "Attendu (A gagne)",
            "value": "±14"
          }
        ]
      },
      {
        "title": "Des millions de votes, un classement",
        "text": [
          "Sur des millions de votes sur de vrais prompts, les scores se stabilisent en un classement difficile à tricher en mémorisant un test.",
          "Son point faible est le <b>biais de style</b> : les votants préfèrent souvent des réponses longues, assurées et bien mises en forme, même quand une courte est plus juste. L'Arena propose désormais un classement corrigé du style."
        ],
        "takeaway": "L'Arena classe ce que les gens préfèrent, ce qui est proche, sans être identique, à ce qui est juste.",
        "metrics": [
          {
            "label": "Prompts",
            "value": "vrais utilisateurs"
          },
          {
            "label": "À surveiller",
            "value": "biais de style"
          }
        ],
        "flows": [
          "vote",
          "mise à jour"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un modèle classé 1\u00A0400 bat un modèle classé 1\u00A0100. De combien leurs scores bougent-ils ?",
        "options": [
          "Beaucoup, car l'écart est grand",
          "Très peu, car le résultat était attendu",
          "Pas du tout : seules les surprises changent les scores",
          "Exactement K points chacun"
        ],
        "why": "Avec 300 points d'écart, le favori était attendu gagnant environ 85\u00A0% du temps, donc K × (1 − 0,85) est une petite variation."
      },
      {
        "q": "Pourquoi l'Arena cache-t-elle le nom des modèles jusqu'après le vote ?",
        "options": [
          "Pour gagner de la place à l'écran",
          "Pour que les gens jugent les réponses, pas la marque",
          "Parce que les modèles n'ont pas de nom"
        ],
        "why": "Les noms connus biaisent les votes vers les modèles célèbres ; les paires à l'aveugle font mesurer la réponse elle-même."
      }
    ]
  }
});
