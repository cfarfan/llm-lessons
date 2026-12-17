// Français: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Démarrer",
      "phase": "Démarrer",
      "intro": [
        "Un LLM lit vos mots sous forme de nombres, les fait passer dans une pile de couches et choisit un token suivant. Puis il recommence.",
        "• Tout le reste de ce cours est une pièce de cette boucle, ou la façon dont ses nombres ont été appris.",
        "• Aucune mathématique au-delà de la multiplication et de l'addition n'est nécessaire."
      ]
    },
    "step-1": {
      "title": "Réseaux de neurones",
      "phase": "La machine",
      "intro": [
        "Un réseau de neurones est une grande fonction faite de pièces simples : multiplier, additionner, courber. L'entraînement ajuste ses nombres jusqu'à ce que ses réponses s'améliorent.",
        "• La loss dit à quel point la réponse est fausse ; le gradient dit dans quel sens ajuster chaque nombre.",
        "• La rétropropagation trouve cette direction pour des milliards de nombres à la fois."
      ]
    },
    "step-2": {
      "title": "Les mots en nombres",
      "phase": "La machine",
      "intro": [
        "Un modèle ne peut pas lire des lettres. Le texte est découpé en tokens, chaque token devient un id, et chaque id devient une longue liste de nombres.",
        "• Les mots utilisés de façon similaire finissent avec des vecteurs proches.",
        "• Les anciens modèles lisaient un token à la fois et oubliaient le début des longues phrases."
      ]
    },
    "step-3": {
      "title": "Attention",
      "phase": "La machine",
      "intro": [
        "L'attention permet à chaque token de regarder les tokens précédents et d'en tirer ce dont il a besoin, d'un seul coup au lieu d'un par un.",
        "• Chaque token pose une question (query) et chaque token précédent offre une étiquette (key) et un contenu (value).",
        "• Plusieurs attention heads cherchent des choses différentes en même temps."
      ]
    },
    "step-4": {
      "title": "Le transformer",
      "phase": "La machine",
      "intro": [
        "Un transformer empile le même bloc des dizaines de fois : l'attention, puis un petit réseau par token, chacun ajoutant son résultat à un flux continu.",
        "• Les positions sont mélangées pour que l'ordre des mots compte.",
        "• Tout en haut, des scores pour chaque token du vocabulaire choisissent le suivant."
      ]
    },
    "step-5": {
      "title": "Pré-entraînement",
      "phase": "Comment il est fabriqué",
      "intro": [
        "Le pré-entraînement montre au modèle des milliers de milliards de tokens de texte et lui demande encore et encore une seule chose : deviner le token suivant.",
        "• Les données sont d'abord filtrées et dédupliquées ; la qualité compte autant que la taille.",
        "• Le travail est réparti sur des milliers de GPU pendant des semaines."
      ]
    },
    "step-6": {
      "title": "Données de chat",
      "phase": "Comment il est fabriqué",
      "intro": [
        "Un modèle pré-entraîné prolonge du texte ; il ne répond pas. Pour en faire un assistant, il faut d'abord des exemples de conversations.",
        "• Des tokens spéciaux indiquent qui parle.",
        "• Beaucoup d'exemples sont aujourd'hui écrits par d'autres modèles, puis filtrés."
      ]
    },
    "step-7": {
      "title": "Fine-tuning",
      "phase": "Comment il est fabriqué",
      "intro": [
        "Le fine-tuning supervisé entraîne le modèle sur ces conversations pour qu'il apprenne la forme d'une bonne réponse.",
        "• Seuls les tokens de la réponse sont notés, pas la question.",
        "• Entraînez trop fort sur un jeu étroit et il oublie ce qu'il savait."
      ]
    },
    "step-8": {
      "title": "Alignement",
      "phase": "Comment il est fabriqué",
      "intro": [
        "Il est plus facile pour des humains de classer deux réponses que d'en écrire une parfaite. L'entraînement par préférences transforme ces classements en un meilleur modèle.",
        "• RLHF entraîne d'abord un reward model ; DPO apprend directement à partir des paires.",
        "• Quand la réponse est vérifiable, l'apprentissage par renforcement peut enseigner le raisonnement."
      ]
    },
    "step-9": {
      "title": "Raisonnement",
      "phase": "Comment il est fabriqué",
      "intro": [
        "Les modèles de raisonnement écrivent une longue chaîne de pensée avant la réponse. Ces tokens servent de mémoire de travail, et en produire davantage peut améliorer la réponse.",
        "• Réfléchir coûte du temps et des tokens au moment de répondre.",
        "• Certains problèmes y gagnent beaucoup ; les simples non."
      ]
    },
    "step-10": {
      "title": "Évaluation",
      "phase": "Comment il est fabriqué",
      "intro": [
        "Un modèle est-il bon ? Les benchmarks, la perplexity et les votes humains répondent chacun à une version différente de cette question.",
        "• Un modèle qui a vu le test pendant l'entraînement obtient un score artificiellement haut.",
        "• Les duels classent les chatbots comme les échecs classent les joueurs."
      ]
    },
    "step-11": {
      "title": "Inférence",
      "phase": "L'exécuter",
      "intro": [
        "Exécuter un modèle consiste à faire passer tous ses nombres par la mémoire à chaque token. C'est la mémoire, pas le calcul, qui limite en général.",
        "• Moins de bits par nombre réduisent le modèle avec peu de perte.",
        "• Un petit modèle peut brouillonner des tokens que le gros vérifie."
      ]
    },
    "step-12": {
      "title": "Pourquoi il échoue",
      "phase": "L'exécuter",
      "intro": [
        "Beaucoup d'erreurs étranges découlent de la façon dont le modèle est construit : il voit des tokens, pas des lettres ; il a appris jusqu'à une date ; il a été récompensé pour plaire.",
        "• Connaître la cause vous indique comment la contourner."
      ]
    },
    "step-13": {
      "title": "Regarder dedans",
      "phase": "L'exécuter",
      "intro": [
        "Les chercheurs savent désormais repérer dans le modèle des directions qui représentent des idées, et les modèles lisent aussi les images en les transformant en tokens.",
        "• Pousser une direction vers le haut ou le bas change ce que dit le modèle."
      ]
    },
    "step-14": {
      "title": "Entretien",
      "phase": "L'exécuter",
      "intro": [
        "Rassemblez tout : expliquez comment un modèle de chat est construit et comment il répond, du texte web brut jusqu'au token sur votre écran."
      ]
    }
  }
});
