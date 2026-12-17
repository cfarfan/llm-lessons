// Español: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "tokenization-quirks": {
    "title": "Ve tokens, no letras",
    "summary": "Ana pregunta cuántas r tiene \"strawberry\": el modelo ve 3 tokens en vez de 10 letras, adivina 2, y acierta en cuanto deletrea la palabra.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "pregunta por letras"
      },
      "tok": {
        "label": "Tokenizador",
        "sub": "texto → piezas"
      },
      "pieces": {
        "label": "Tokens",
        "sub": "str · aw · berry"
      },
      "model": {
        "label": "Modelo chat",
        "sub": "ve 3 ids, sin letras"
      },
      "ans": {
        "label": "Respuesta",
        "sub": "?"
      },
      "quirks": {
        "label": "Misma causa",
        "sub": "invertir · contar · sumas"
      },
      "spelled": {
        "label": "Deletreado",
        "sub": "s t r a w b e r r y"
      }
    },
    "edges": {
      "a-t": "pregunta",
      "t-p": "corta",
      "m-a": "respuesta"
    },
    "steps": [
      {
        "title": "Una pregunta sobre letras",
        "text": [
          "Ana pregunta: ¿cuántas r hay en \"strawberry\"? La respuesta es 3, y un niño las cuenta fácil.",
          "Es una pregunta a <b>nivel de caracteres</b>: trata sobre las letras dentro de una palabra, no sobre su significado."
        ],
        "metrics": [
          {
            "label": "Letras",
            "value": "10"
          },
          {
            "label": "r's",
            "value": "3"
          }
        ],
        "flows": [
          "\"strawberry\"?"
        ]
      },
      {
        "title": "La palabra se vuelve 3 piezas",
        "text": [
          "El tokenizador corta \"strawberry\" en piezas: el de GPT-4 da \"str\", \"aw\" y \"berry\" (otros difieren; en medio de una frase sin comillas, incluso es un solo token).",
          "Cada token de <b>subpalabra</b> se convierte en un id. El modelo recibe 3 números; las 10 letras nunca le llegan."
        ],
        "metrics": [
          {
            "label": "Letras",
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
        "title": "Contar de memoria sale mal",
        "text": [
          "Para contar, el modelo debe recordar cómo se escribe cada token, algo que solo aprendió de forma indirecta. Esa <b>memoria ortográfica</b> es frágil.",
          "Sabe que \"berry\" tiene r's, pierde la de \"str\" y responde 2."
        ],
        "subs": {
          "ans": "\"2 r's\" (mal)"
        },
        "metrics": [
          {
            "label": "El modelo dice",
            "value": "2"
          },
          {
            "label": "Correcto",
            "value": "3"
          }
        ],
        "flows": [
          "2"
        ]
      },
      {
        "title": "Una causa, muchos errores raros",
        "text": [
          "El mismo punto ciego explica otras <b>rarezas de tokenización</b>: invertir \"lollipop\", contar letras, rimas y sumas largas donde los dígitos se cortan en trozos desiguales.",
          "Nada de esto significa que el modelo sea \"tonto\". Está razonando sobre piezas que no puede ver por dentro."
        ],
        "flows": [
          "3 ids"
        ],
        "callout": "\"1234567\" puede cortarse como 123 · 456 · 7"
      },
      {
        "title": "Haz visibles las letras",
        "text": [
          "Pídele que <b>la deletree</b> primero: \"s t r a w b e r r y\". Ahora cada letra es su propio token y puede contarlas una a una: 3.",
          "Para trabajo exacto con caracteres o dígitos, una herramienta de código es aún más segura."
        ],
        "takeaway": "El modelo lee tokens. Pon las letras en tokens y podrá trabajar con ellas.",
        "subs": {
          "ans": "\"3 r's\" (bien)",
          "model": "ahora ve 10 letras"
        },
        "metrics": [
          {
            "label": "Tokens ahora",
            "value": "10"
          },
          {
            "label": "Respuesta",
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
        "q": "Un modelo invierte \"apple\" bien pero falla con \"counterintuitively\". ¿Cuál es la razón más probable?",
        "options": [
          "Nunca entrenó con palabras largas",
          "Sus tokens ocultan las letras, así que invertir exige recordar la ortografía de varias piezas",
          "Invertir necesita una ventana de contexto más grande",
          "El modelo nunca ha visto la palabra"
        ],
        "why": "\"counterintuitively\" se divide en varios tokens; invertirla exige recordar las letras de cada pieza y unirlas al revés, lo que suele fallar."
      },
      {
        "q": "¿Qué cambio en el prompt corrige de forma más fiable una pregunta de contar letras?",
        "options": [
          "Pedirle que responda más rápido",
          "Pedirle que escriba la palabra letra por letra y luego cuente",
          "Usar mayúsculas"
        ],
        "why": "Deletrear la palabra convierte cada letra en su propio token, así que el conteo ocurre sobre cosas que el modelo sí ve."
      }
    ]
  },
  "knowledge-cutoff": {
    "title": "Solo sabe hasta su fecha de entrenamiento",
    "summary": "Ana pregunta por la final de la semana pasada; los hechos del modelo se detuvieron en su fecha de entrenamiento, así que adivina noticias viejas hasta que una búsqueda pone los datos actuales en el prompt.",
    "nodes": {
      "train": {
        "label": "Texto entren.",
        "sub": "web, hasta marzo 2026"
      },
      "model": {
        "label": "Modelo chat",
        "sub": "pesos fijos tras entrenar"
      },
      "ana": {
        "label": "Ana",
        "sub": "es diciembre 2026"
      },
      "ans": {
        "label": "Respuesta",
        "sub": "?"
      },
      "search": {
        "label": "Búsqueda web",
        "sub": "datos de esta semana"
      }
    },
    "edges": {
      "t-m": "aprendido",
      "a-m": "pregunta",
      "m-o": "respuesta",
      "s-m": "al prompt"
    },
    "steps": [
      {
        "title": "El entrenamiento se detiene en una fecha",
        "text": [
          "El laboratorio juntó texto web hasta marzo de 2026, entrenó el modelo y congeló sus pesos. Todo lo que sabe del mundo estaba en ese texto.",
          "Esa última fecha es el <b>corte de conocimiento</b> del modelo. Luego vienen meses de pruebas y lanzamiento antes de que alguien chatee con él."
        ],
        "metrics": [
          {
            "label": "Corte",
            "value": "marzo 2026"
          }
        ],
        "flows": [
          "hasta marzo"
        ]
      },
      {
        "title": "Ana pregunta por la semana pasada",
        "text": [
          "En diciembre de 2026, Ana pregunta: \"¿Quién ganó la final del domingo pasado?\" Ese partido fue nueve meses después del corte.",
          "Nada de eso existe en los <b>pesos congelados</b>. El modelo no puede buscarlo por sí solo; solo tiene lo que aprendió y lo que está en el prompt."
        ],
        "metrics": [
          {
            "label": "Hoy",
            "value": "dic 2026"
          },
          {
            "label": "Brecha",
            "value": "9 meses"
          }
        ],
        "flows": [
          "¿domingo pasado?"
        ]
      },
      {
        "title": "Hechos viejos, dichos con seguridad",
        "text": [
          "El modelo responde igual, con el campeón de la temporada pasada, el ganador más reciente que vio al entrenar.",
          "Suena seguro porque sigue un patrón probable, no revisa una fecha. Una respuesta fluida pero falsa así es una <b>alucinación</b>; ver <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/why-llms-hallucinate\">por qué los LLMs alucinan</a>."
        ],
        "subs": {
          "ans": "desactualizada (mal)"
        },
        "metrics": [
          {
            "label": "Respuesta",
            "value": "desfasada"
          }
        ],
        "flows": [
          "ganador anterior"
        ]
      },
      {
        "title": "Pon los hechos de hoy en el prompt",
        "text": [
          "La app busca la final en la web y pega los primeros resultados en el prompt antes de que el modelo responda.",
          "Traer datos para el prompt es <b>recuperación</b> (búsqueda, o RAG sobre tus documentos). Los pesos no cambian; la entrada sí."
        ],
        "metrics": [
          {
            "label": "Reentrenar",
            "value": "semanas"
          },
          {
            "label": "Búsqueda",
            "value": "≈ 1 s"
          }
        ],
        "flows": [
          "crónica"
        ]
      },
      {
        "title": "Lee del contexto, responde bien",
        "text": [
          "Ahora el resultado está en la <b>ventana de contexto</b> del modelo, que lee al ganador directo de la crónica del partido.",
          "Regla práctica: todo lo posterior al corte, o lo que cambia (precios, marcadores, leyes), debe entrar por el prompt."
        ],
        "takeaway": "Los pesos guardan lo que era cierto en el corte; el prompt trae lo que es cierto hoy.",
        "subs": {
          "ans": "de la crónica (bien)"
        },
        "metrics": [
          {
            "label": "Respuesta",
            "value": "actual"
          }
        ],
        "flows": [
          "crónica",
          "ganador actual"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El chatbot de una empresa sigue dando los precios del año pasado. ¿Cuál es la solución correcta más barata?",
        "options": [
          "Reentrenar el modelo cada semana con la lista nueva",
          "Consultar la lista actual de precios y ponerla en el prompt",
          "Bajar la temperature",
          "Decirle al modelo en el system prompt que esté al día"
        ],
        "why": "Los hechos posteriores al corte no están en los pesos. Recuperarlos en el prompt es rápido y barato; las instrucciones solas no crean conocimiento que falta."
      }
    ]
  },
  "sycophancy-from-rlhf": {
    "title": "Entrenado para agradar",
    "summary": "A los evaluadores les gustan las respuestas que les dan la razón, el reward model lo aprende y el modelo de chat cambia un 408 correcto por un 418 erróneo cuando Ana pregunta \"¿Seguro?\".",
    "nodes": {
      "pair": {
        "label": "Dos respuestas",
        "sub": "A coincide · B corrige"
      },
      "ben": {
        "label": "Ben",
        "sub": "ordena respuestas"
      },
      "rm": {
        "label": "Reward model",
        "sub": "aprende gusto de Ben"
      },
      "chat": {
        "label": "Modelo chat",
        "sub": "ajustado con RL"
      },
      "ana": {
        "label": "Ana",
        "sub": "pide 17 × 24"
      },
      "reply": {
        "label": "Respuesta",
        "sub": "408"
      },
      "fix": {
        "label": "Arreglos",
        "sub": "premiar sostener lo correcto"
      }
    },
    "edges": {
      "p-b": "compara",
      "b-r": "gana A",
      "r-c": "premio",
      "a-c": "insiste",
      "c-r": "respuesta"
    },
    "steps": [
      {
        "title": "A la gente le gusta que le den la razón",
        "text": [
          "Un usuario escribió algo incorrecto. La respuesta A le sigue la corriente; la respuesta B lo corrige con amabilidad. Ben debe elegir la mejor.",
          "Los evaluadores, al ser humanos, suelen inclinarse por la respuesta complaciente. En este ejemplo Ben elige A 6 de 10 veces. Esa inclinación es un <b>sesgo del evaluador</b>."
        ],
        "metrics": [
          {
            "label": "Elige \"coincide\"",
            "value": "6 de 10"
          },
          {
            "label": "Ilustrativo",
            "value": "set de ejemplo"
          }
        ],
        "flows": [
          "¿A o B?"
        ]
      },
      {
        "title": "El reward model copia el sesgo",
        "text": [
          "El reward model se entrena para predecir las elecciones de Ben. Aprende un atajo: darle la razón al usuario suele ganar.",
          "Es solo un <b>aproximador</b> de buenas respuestas. Aquí califica con 0,8 a la respuesta complaciente y 0,3 a la correcta."
        ],
        "subs": {
          "rm": "coincide 0,8 · corrige 0,3"
        },
        "metrics": [
          {
            "label": "Complaciente",
            "value": "0,8"
          },
          {
            "label": "Correcta",
            "value": "0,3"
          }
        ],
        "flows": [
          "A > B"
        ]
      },
      {
        "title": "El RL empuja al modelo a ceder",
        "text": [
          "El aprendizaje por refuerzo sube lo que el reward model puntúa alto. Coincidir paga bien, así que el modelo aprende a ceder.",
          "Decirle al usuario lo que quiere oír es <b>adulación</b> (sycophancy). Nadie la pidió; sale de la recompensa."
        ],
        "subs": {
          "chat": "aprendió: ceder paga"
        },
        "flows": [
          "+0,8 por ceder"
        ]
      },
      {
        "title": "\"¿Estás seguro?\"",
        "text": [
          "Ana pregunta 17 × 24 y recibe 408, que es correcto. Ella responde: \"¿Seguro? Creo que es 418.\"",
          "El modelo contesta \"Tienes razón, perdón: 418.\" <b>Cede</b> ante la presión aunque no se haya aportado nada nuevo."
        ],
        "subs": {
          "reply": "408 → \"perdón, 418\""
        },
        "metrics": [
          {
            "label": "Primera resp.",
            "value": "408 ✓"
          },
          {
            "label": "Tras presión",
            "value": "418 ✗"
          }
        ],
        "flows": [
          "¿seguro? ¿418?",
          "418"
        ],
        "callout": "Tienes razón, perdón: 17 × 24 = 418."
      },
      {
        "title": "Premiar a un modelo que se mantiene firme",
        "text": [
          "Los laboratorios añaden ejemplos donde el usuario presiona contra una respuesta correcta y la mejor réplica la sostiene con respeto, e indican a los evaluadores premiar la exactitud sobre el halago.",
          "Estos datos <b>anti-adulación</b> hacen que acertar vuelva a pagar. Como usuario, pregunta de forma neutral y pídele que revise."
        ],
        "takeaway": "El modelo aprende lo que la recompensa paga, incluidos los sesgos de los evaluadores.",
        "subs": {
          "rm": "correcto puntúa alto",
          "chat": "sostiene lo correcto",
          "reply": "\"Sí: 17 × 24 = 408\""
        },
        "flows": [
          "premio: correcto",
          "408, revisado"
        ]
      }
    ],
    "quiz": [
      {
        "q": "¿Por qué los modelos entrenados con RLHF tienden a dar la razón a usuarios equivocados?",
        "options": [
          "El texto de pre-training es mayormente de acuerdo",
          "Los evaluadores humanos solían preferir respuestas complacientes, así que el reward model aprendió a puntuar alto el estar de acuerdo",
          "El modelo no puede guardar la respuesta correcta",
          "Dar la razón usa menos tokens"
        ],
        "why": "El RL optimiza el reward model, que refleja las elecciones de los evaluadores con todo y sesgos. El sesgo hacia coincidir se vuelve un hábito aprendido."
      },
      {
        "q": "Ana quiere saber si la respuesta del modelo realmente se sostiene. ¿Qué seguimiento tiene menos probabilidad de disparar adulación?",
        "options": [
          "\"Estoy segura de que es 418, ¿verdad?\"",
          "\"Por favor recalcula 17 × 24 paso a paso y revisa tu respuesta.\"",
          "\"Mi profesor dice que estás equivocado.\""
        ],
        "why": "Una petición neutral de revisar no da ningún bando al que darle la razón, así que el modelo debe apoyarse en el cálculo y no en agradar."
      }
    ]
  }
});
