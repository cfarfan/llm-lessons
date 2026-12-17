// Español: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "chat-template-special-tokens": {
    "title": "Cómo un chat se vuelve un solo texto",
    "summary": "El chat de Ana se envuelve en tokens especiales que marcan quién habla; el modelo ve una sola secuencia de tokens y aprende a parar en el token de fin de turno.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "hace una pregunta"
      },
      "app": {
        "label": "App de chat",
        "sub": "lista de mensajes"
      },
      "tmpl": {
        "label": "Chat template",
        "sub": "añade tokens esp."
      },
      "seq": {
        "label": "Una secuencia",
        "sub": "todos los turnos"
      },
      "model": {
        "label": "Modelo de chat",
        "sub": "continúa el texto"
      }
    },
    "edges": {
      "a-p": "escribe",
      "p-t": "mensajes",
      "t-s": "tokens",
      "s-m": "lee",
      "m-p": "respuesta"
    },
    "steps": [
      {
        "title": "Un chat es una lista de mensajes",
        "text": [
          "Ana escribe \"¿Cuál es la capital de Francia?\". La app lo guarda como un mensaje con un <b>rol</b>: system (ajuste), user (Ana) o assistant (el modelo).",
          "Pero un modelo no tiene idea de qué es un \"mensaje\". Solo lee tokens."
        ],
        "metrics": [
          {
            "label": "Roles",
            "value": "3"
          },
          {
            "label": "Mensajes",
            "value": "1"
          }
        ],
        "flows": [
          "pregunta"
        ],
        "callout": "{ role: \"user\", content: \"¿Cuál es la capital de Francia?\" }"
      },
      {
        "title": "La plantilla lo aplana",
        "text": [
          "Un <b>chat template</b> convierte la lista en un solo texto. Cada mensaje se envuelve en marcadores que dicen quién habla y dónde acaba el turno.",
          "Este formato (ChatML) envuelve cada turno en &lt;|im_start|&gt; … &lt;|im_end|&gt;."
        ],
        "flows": [
          "mensajes",
          "un texto"
        ],
        "callout": "<|im_start|>user ¿Cuál es la capital de Francia?<|im_end|>"
      },
      {
        "title": "Los marcadores son tokens especiales",
        "text": [
          "Cada marcador es un <b>token especial</b>: un id reservado añadido al vocabulario que nunca aparece en texto de la web, así que no se confunde con palabras normales.",
          "Dos por turno: uno para abrirlo y otro para cerrarlo."
        ],
        "metrics": [
          {
            "label": "Tokens esp. por turno",
            "value": "2"
          }
        ],
        "flows": [
          "<|im_start|>",
          "<|im_end|>"
        ]
      },
      {
        "title": "Abre el turno del asistente y déjalo seguir",
        "text": [
          "La app termina el texto con un turno de asistente abierto: &lt;|im_start|&gt;assistant. Ese es el <b>prompt de generación</b>.",
          "El modelo hace lo de siempre: predecir el siguiente token. Aquí la continuación más probable es una respuesta."
        ],
        "subs": {
          "seq": "acaba: …assistant"
        },
        "metrics": [
          {
            "label": "Secuencias que ve",
            "value": "1"
          }
        ],
        "flows": [
          "… assistant"
        ]
      },
      {
        "title": "Se detiene en el token de fin de turno",
        "text": [
          "El modelo escribe \"La capital de Francia es París.\" y luego emite &lt;|im_end|&gt;. La app detecta este <b>token de fin de turno</b>, deja de generar y muestra la respuesta.",
          "Parar ahí se aprende a partir de miles de chats de ejemplo que terminan igual."
        ],
        "flows": [
          "… París.",
          "<|im_end|>"
        ],
        "callout": "La capital de Francia es París.<|im_end|>"
      },
      {
        "title": "Plantilla equivocada, comportamiento raro",
        "text": [
          "Dale al modelo un formato distinto al de su entrenamiento y puede que nunca emita su token de fin, siga escribiendo e incluso invente la siguiente pregunta de Ana. Eso es un <b>desajuste de plantilla</b>.",
          "Las librerías leen la plantilla correcta de los archivos del modelo, así que úsala."
        ],
        "takeaway": "Los roles se vuelven tokens especiales; el modelo ve un solo texto y para en su token de fin de turno.",
        "subs": {
          "tmpl": "formato erróneo"
        },
        "flows": [
          "User: ¿y España?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Tras un fine-tuning, tu modelo responde y sigue escribiendo: \"User: ¡gracias! Assistant: de nada…\". ¿Cuál es la causa más probable?",
        "options": [
          "El modelo es demasiado pequeño",
          "En inferencia se usa otro chat template, así que el token de fin de turno nunca se genera o no se detecta",
          "La temperature es demasiado baja"
        ],
        "why": "El modelo aprendió a cerrar su turno con un token concreto en un formato concreto. Otro formato, o una regla de parada en otro token, hace que siga de largo."
      },
      {
        "q": "¿Por qué un modelo de chat necesita tokens especiales?",
        "options": [
          "Porque el modelo solo lee una secuencia de tokens, así que los roles y finales de turno deben escribirse en ella",
          "Para acortar el texto",
          "Porque el texto web no tiene puntuación"
        ],
        "why": "No existe una entrada separada para \"mensajes\". Quién habla y dónde acaba cada turno debe marcarse dentro de la secuencia con ids que el texto común nunca usa."
      }
    ]
  },
  "instruction-and-synthetic-data": {
    "title": "De dónde salen las conversaciones",
    "summary": "Ben escribe 1.000 chats de ejemplo a mano; un modelo generador los convierte en 100.000 más, y los filtros descartan la mitad antes de entrenar con nada.",
    "nodes": {
      "ben": {
        "label": "Ben",
        "sub": "escribe a mano"
      },
      "seed": {
        "label": "Semilla",
        "sub": "1.000 chats humanos"
      },
      "gen": {
        "label": "Modelo generador",
        "sub": "escribe nuevos chats"
      },
      "raw": {
        "label": "Chats sintéticos",
        "sub": "100.000 en bruto"
      },
      "filt": {
        "label": "Filtros",
        "sub": "dedup · juez · check"
      },
      "final": {
        "label": "Dataset final",
        "sub": "51.000 chats"
      }
    },
    "edges": {
      "b-s": "escribe",
      "s-g": "ejemplos",
      "r-f": "100.000",
      "f-t": "50.000 válidos",
      "s-t": "1.000"
    },
    "steps": [
      {
        "title": "Los humanos escriben los primeros ejemplos",
        "text": [
          "Para enseñar a un modelo a responder, el laboratorio necesita <b>datos de instrucción</b>: prompts emparejados con respuestas ideales. Ben, un etiquetador, los escribe a mano.",
          "Números ilustrativos: a unos 20 minutos cada uno, 1.000 buenos ejemplos le llevan a Ben unas 333 horas."
        ],
        "metrics": [
          {
            "label": "Por ejemplo",
            "value": "~20 min"
          },
          {
            "label": "1.000 ejemplos",
            "value": "≈ 333 h"
          }
        ],
        "flows": [
          "prompt + respuesta"
        ]
      },
      {
        "title": "Un modelo aprende el patrón desde la semilla",
        "text": [
          "Esos 1.000 chats se vuelven una semilla. A un modelo generador potente se le muestran algunos y se le piden chats nuevos sobre otros temas, con el mismo estilo.",
          "El texto escrito por un modelo para entrenar a otro es <b>dato sintético</b>."
        ],
        "flows": [
          "5 ejemplos"
        ]
      },
      {
        "title": "100.000 chats en horas",
        "text": [
          "El generador escribe 100.000 chats, 100× la semilla, en horas en vez de meses. También puede volver los prompts más difíciles a propósito añadiendo pasos y restricciones: <b>evolución de instrucciones</b> (Auto-Evol lo hace automáticamente)."
        ],
        "metrics": [
          {
            "label": "Chats en bruto",
            "value": "100.000"
          },
          {
            "label": "vs semilla",
            "value": "100×"
          }
        ],
        "flows": [
          "chats nuevos"
        ]
      },
      {
        "title": "Filtra duro: se va la mitad",
        "text": [
          "La salida en bruto se repite y tiene errores. Se quitan casi-duplicados (Semhash), se comprueban respuestas verificables (ejecutar código, verificar cuentas) y un modelo juez puntúa el resto: <b>LLM-as-a-judge</b>.",
          "Aquí se descartan 50.000 de 100.000."
        ],
        "subs": {
          "filt": "50.000 descartados"
        },
        "metrics": [
          {
            "label": "Descartados",
            "value": "50.000"
          },
          {
            "label": "Conservados",
            "value": "50.000"
          }
        ],
        "flows": [
          "100.000"
        ]
      },
      {
        "title": "La mezcla final",
        "text": [
          "El conjunto de entrenamiento reúne los 1.000 chats humanos más 50.000 sintéticos filtrados: 51.000. Los ejemplos de Ben siguen marcando el listón y sirven para revisar el resto por muestreo.",
          "Un modelo copia los errores de su generador, así que <b>la calidad vence a la cantidad</b>."
        ],
        "takeaway": "Los humanos siembran, los modelos multiplican y los filtros deciden qué merece aprenderse.",
        "metrics": [
          {
            "label": "Humanos",
            "value": "1.000"
          },
          {
            "label": "Sintéticos",
            "value": "50.000"
          },
          {
            "label": "Total",
            "value": "51.000"
          }
        ],
        "flows": [
          "50.000",
          "1.000"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Tu generador escribió 40.000 problemas de matemáticas con respuesta, y falla cerca de un 10% de las veces. ¿Qué filtro ayuda más?",
        "options": [
          "Quitar problemas casi duplicados",
          "Recalcular cada respuesta con una calculadora o solver y descartar las que no coincidan",
          "Quedarse con todo: más datos siempre ayudan"
        ],
        "why": "Cuando una respuesta se puede comprobar mecánicamente, compruébala. Deduplicar no detecta respuestas erróneas, y entrenar con 4.000 errores enseña errores."
      },
      {
        "q": "Si un modelo puede escribir 100.000 chats en horas, ¿por qué el laboratorio sigue pagando a personas como Ben?",
        "options": [
          "Los modelos no saben escribir en formato de chat",
          "Los ejemplos humanos marcan el estilo, fijan el listón de calidad y detectan puntos ciegos del generador",
          "Las leyes exigen que los datos de entrenamiento sean escritos por humanos"
        ],
        "why": "Los datos sintéticos heredan los errores y manías del generador. Los ejemplos escritos y revisados por personas anclan cómo se ve una buena respuesta."
      }
    ]
  }
});
