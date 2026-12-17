// Español: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "query-key-value": {
    "title": "Query, key, value",
    "summary": "En \"The animal didn't cross the street because it was tired\", la palabra \"it\" hace una pregunta, cada palabra anterior ofrece una etiqueta y la mejor coincidencia entrega su significado.",
    "nodes": {
      "sent": {
        "label": "La frase",
        "sub": "The animal didn't cross the street because it was tired"
      },
      "animal": {
        "label": "animal",
        "sub": "palabra 2"
      },
      "street": {
        "label": "street",
        "sub": "palabra 6"
      },
      "it": {
        "label": "it",
        "sub": "palabra 8: ¿cuál?"
      },
      "mats": {
        "label": "Tres matrices aprendidas",
        "sub": "vector × Wq → query · × Wk → key · × Wv → value"
      }
    },
    "edges": {
      "q-a": "query",
      "q-s": "query",
      "v-a": "value",
      "v-s": "value"
    },
    "steps": [
      {
        "title": "\"it\" necesita saber qué significa",
        "text": [
          "Por sí sola, \"it\" podría ser el animal o la calle. Para servir de algo, su vector debe traer significado de una palabra anterior.",
          "Así que \"it\" lanza una <b>query</b>: un vector que dice qué busca, más o menos \"algo que puede estar cansado\"."
        ],
        "subs": {
          "it": "query: ¿qué estaba cansado?"
        },
        "flows": [
          "query",
          "query"
        ]
      },
      {
        "title": "Cada palabra anterior ofrece una key",
        "text": [
          "Cada palabra anterior tiene una <b>key</b>: un vector que anuncia qué es. Más o menos, \"animal\" dice \"un ser vivo\" y \"street\" dice \"un lugar\".",
          "Las keys aún no son respuestas, solo etiquetas con las que comparar."
        ],
        "subs": {
          "animal": "key: un ser vivo",
          "street": "key: un lugar"
        },
        "flows": [
          "key",
          "key"
        ]
      },
      {
        "title": "Query contra key: una puntuación",
        "text": [
          "La query se compara con cada key y da un número por palabra: la <b>puntuación</b> de coincidencia. En este ejemplo, \"animal\" saca 8 y \"street\" saca 1.",
          "Una puntuación alta dice \"esta palabra tiene lo que necesito\"."
        ],
        "labels": {
          "q-a": "nota 8",
          "q-s": "nota 1"
        },
        "metrics": [
          {
            "label": "animal",
            "value": "8"
          },
          {
            "label": "street",
            "value": "1"
          }
        ]
      },
      {
        "title": "La ganadora entrega su value",
        "text": [
          "Cada palabra también tiene un <b>value</b>: el contenido que da cuando la eligen. Ganó \"animal\", así que sobre todo su value fluye hacia \"it\".",
          "Ahora el vector de \"it\" lleva \"el animal, que estaba cansado\"."
        ],
        "takeaway": "Query: qué necesito. Key: qué ofrezco. Value: qué entrego.",
        "subs": {
          "it": "it ≈ el animal, cansado"
        },
        "flows": [
          "animal"
        ]
      },
      {
        "title": "Cambia una palabra, cambia el emparejamiento",
        "text": [
          "Ahora la frase termina \"because it was too wide\". La query de \"it\" cambia a \"algo que puede ser ancho\". Las keys siguen igual.",
          "Esta vez \"street\" saca 7 y \"animal\" 1, así que entra el value de la calle. La atención <b>depende del contexto</b>: ninguna lista viene fija de antemano."
        ],
        "subs": {
          "sent": "The animal didn't cross the street because it was too wide",
          "it": "it ≈ la calle, ancha"
        },
        "labels": {
          "q-a": "nota 1",
          "q-s": "nota 7"
        },
        "metrics": [
          {
            "label": "animal",
            "value": "1"
          },
          {
            "label": "street",
            "value": "7"
          }
        ],
        "flows": [
          "street"
        ]
      },
      {
        "title": "Los tres salen del mismo vector",
        "text": [
          "Query, key y value no están guardados en ningún sitio. El vector de cada token se multiplica por tres matrices aprendidas, una <b>proyección</b> cada una, para crearlos al momento.",
          "En nuestro modelo 7B, cada attention head crea una query, una key y un value de 128 números por token."
        ],
        "takeaway": "El entrenamiento aprende las matrices; queries, keys y values se calculan al vuelo para cada texto.",
        "metrics": [
          {
            "label": "Por head",
            "value": "128 números c/u"
          },
          {
            "label": "Matrices",
            "value": "Wq · Wk · Wv"
          }
        ],
        "flows": [
          "q · k · v"
        ]
      }
    ],
    "quiz": [
      {
        "q": "En \"Ana le dio el libro a Ben porque él lo pidió\", ¿la key de qué palabra debería encajar mejor con la query de \"él\"?",
        "options": [
          "\"libro\", el sustantivo más cercano",
          "\"Ben\", un hombre mencionado antes",
          "\"pidió\", la palabra siguiente",
          "\"él\" solo puede atenderse a sí mismo"
        ],
        "why": "\"él\" busca en su query a una persona masculina; \"Ben\" ofrece eso en su key. La atención empareja por contenido, no por distancia."
      },
      {
        "q": "¿De dónde salen la query, la key y el value de un token?",
        "options": [
          "Se buscan en una tabla fija por palabra",
          "Su vector actual se multiplica por tres matrices aprendidas",
          "Los asigna el tokenizador",
          "Se copian del token anterior"
        ],
        "why": "Se calculan al vuelo a partir del vector del token con las matrices aprendidas Wq, Wk y Wv, así que dependen del contexto."
      }
    ]
  },
  "attention-weights": {
    "title": "Las puntuaciones pasan a pesos",
    "summary": "Cuatro puntuaciones para \"it\" pasan por dividir, softmax y suma ponderada, con cada número a la vista para que puedas comprobarlo.",
    "nodes": {
      "the": {
        "label": "The",
        "sub": "key · value"
      },
      "animal": {
        "label": "animal",
        "sub": "key · value"
      },
      "street": {
        "label": "street",
        "sub": "key · value"
      },
      "itself": {
        "label": "it",
        "sub": "key · value"
      },
      "out": {
        "label": "Nuevo \"it\"",
        "sub": "mezcla ponderada"
      },
      "rule": {
        "label": "Atención",
        "sub": "softmax(q·k ÷ √d) × values"
      }
    },
    "edges": {
      "t-o": "1",
      "a-o": "6",
      "s-o": "2",
      "i-o": "3"
    },
    "steps": [
      {
        "title": "Productos escalares dan puntuaciones crudas",
        "text": [
          "La query de \"it\" se compara con cada key con un <b>producto escalar</b>: multiplica ambos vectores número a número y súmalo todo. Direcciones parecidas dan números grandes.",
          "Puntuaciones de juguete, con vectores de d = 4 números: The 1, animal 6, street 2, it 3."
        ],
        "subs": {
          "the": "nota 1",
          "animal": "nota 6",
          "street": "nota 2",
          "itself": "nota 3"
        },
        "metrics": [
          {
            "label": "Tamaño head d",
            "value": "4 (juguete)"
          }
        ],
        "callout": "q · k = q₁k₁ + q₂k₂ + q₃k₃ + q₄k₄ = 6"
      },
      {
        "title": "Divide entre √d",
        "text": [
          "Divide cada puntuación entre √d = √4 = 2: 0,5; 3; 1; 1,5. Con vectores largos los productos escalares crecen mucho, y puntuaciones enormes harían el paso siguiente todo o nada.",
          "Este <b>escalado</b> las mantiene bajo control. En nuestro modelo 7B d = 128, así que divide entre √128 ≈ 11,3."
        ],
        "subs": {
          "the": "1 ÷ 2 = 0,5",
          "animal": "6 ÷ 2 = 3",
          "street": "2 ÷ 2 = 1",
          "itself": "3 ÷ 2 = 1,5"
        },
        "labels": {
          "t-o": "0,5",
          "a-o": "3",
          "s-o": "1",
          "i-o": "1,5"
        },
        "metrics": [
          {
            "label": "√d",
            "value": "2"
          },
          {
            "label": "Head real: √128",
            "value": "≈ 11,3"
          }
        ]
      },
      {
        "title": "Softmax: pesos que suman 1",
        "text": [
          "<b>Softmax</b> eleva e a cada puntuación (1,65; 20,09; 2,72; 4,48) y divide cada resultado entre su total, 28,93.",
          "Pesos: 0,057; 0,694; 0,094; 0,155. Todos positivos, suman 1, y la mejor coincidencia se lleva la mayoría."
        ],
        "subs": {
          "the": "e^0,5 = 1,65 → 0,057",
          "animal": "e^3 = 20,09 → 0,694",
          "street": "e^1 = 2,72 → 0,094",
          "itself": "e^1,5 = 4,48 → 0,155"
        },
        "labels": {
          "t-o": "0,057",
          "a-o": "0,694",
          "s-o": "0,094",
          "i-o": "0,155"
        },
        "metrics": [
          {
            "label": "Total",
            "value": "28,93"
          },
          {
            "label": "Suma de pesos",
            "value": "1,000"
          }
        ]
      },
      {
        "title": "Mezcla los values con esos pesos",
        "text": [
          "Multiplica el vector value de cada palabra por su peso y súmalos: una <b>suma ponderada</b>.",
          "El nuevo vector de \"it\" es 0,694 animal, 0,155 él mismo, 0,094 street, 0,057 The. Casi todo animal, con un poco del resto."
        ],
        "subs": {
          "out": "≈ 69% animal"
        },
        "metrics": [
          {
            "label": "De \"animal\"",
            "value": "69%"
          }
        ],
        "flows": [
          "0,694 × v",
          "0,155 × v",
          "0,094 × v",
          "0,057 × v"
        ]
      },
      {
        "title": "Todos los tokens, de una vez",
        "text": [
          "Cada token hace lo mismo con cada token que puede ver, todo a la vez: una gran tabla de puntuaciones, un softmax por fila, una suma ponderada por token.",
          "Que los tokens atiendan al mismo texto del que salen es <b>autoatención</b> (self-attention). Es solo multiplicar, sumar y softmax, algo que las GPUs hacen rapidísimo."
        ],
        "takeaway": "Puntuaciones → ÷√d → softmax → pesos que suman 1 → suma ponderada de values.",
        "metrics": [
          {
            "label": "Pasos",
            "value": "dot · ÷√d · softmax · suma"
          }
        ],
        "flows": [
          "The",
          "animal",
          "street",
          "it"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Tres puntuaciones escaladas son 2, 2 y 2. ¿Qué pesos de atención da softmax?",
        "options": [
          "2, 2, 2",
          "1, 0, 0",
          "Unos 0,33 cada uno",
          "0,5; 0,25; 0,25"
        ],
        "why": "Softmax convierte puntuaciones iguales en pesos iguales, y los pesos siempre suman 1, así que cada uno recibe 1/3."
      },
      {
        "q": "¿Por qué se dividen los productos escalares entre √d antes de softmax?",
        "options": [
          "Para que los pesos sumen 1",
          "Vectores largos dan productos escalares grandes, lo que haría que softmax ponga casi todo el peso en un solo token",
          "Para ahorrar memoria",
          "Para ocultar tokens futuros"
        ],
        "why": "El softmax de puntuaciones muy grandes es casi todo-o-nada y sus gradientes desaparecen. Escalar por √d mantiene las puntuaciones en un rango donde aprender funciona."
      }
    ]
  },
  "causal-mask": {
    "title": "Prohibido espiar el futuro",
    "summary": "Una sola frase de entrenamiento da 5 pruebas de siguiente token a la vez, pero solo si cada posición tiene bloqueado ver las palabras que vienen después.",
    "nodes": {
      "r1": {
        "label": "The",
        "sub": "predice \" capital\""
      },
      "r2": {
        "label": "capital",
        "sub": "predice \" of\""
      },
      "r3": {
        "label": "of",
        "sub": "predice \" France\""
      },
      "r4": {
        "label": "France",
        "sub": "predice \" is\""
      },
      "r5": {
        "label": "is",
        "sub": "predice \" Paris\""
      },
      "legend": {
        "label": "Columnas: The · capital · of · France · is",
        "sub": "■ puede mirar · □ bloqueado"
      },
      "rule": {
        "label": "La máscara",
        "sub": "nota de token futuro → −∞, softmax le da peso 0"
      }
    },
    "edges": {
      "peek": "espía"
    },
    "steps": [
      {
        "title": "Una frase, cinco pruebas",
        "text": [
          "Texto de entrenamiento: \"The capital of France is Paris\". Cada posición es una prueba: tras \"The\", adivina \" capital\"; tras \"capital\", adivina \" of\"; y así.",
          "Esto es <b>predicción del siguiente token</b>, y una frase da 5 pruebas a la vez."
        ],
        "metrics": [
          {
            "label": "Pruebas por frase",
            "value": "5"
          }
        ]
      },
      {
        "title": "Sin regla, hace trampa",
        "text": [
          "Si \"capital\" pudiera atender a todos los tokens, miraría el siguiente token \" of\" y lo copiaría. La pérdida de entrenamiento cae casi a 0 y el modelo no aprende nada útil.",
          "Ver la respuesta durante el entrenamiento es una <b>fuga</b>. Al escribir texto de verdad, la siguiente palabra aún no existe."
        ],
        "subs": {
          "r1": "■ ■ ■ ■ ■",
          "r2": "■ ■ ■ ■ ■",
          "r3": "■ ■ ■ ■ ■",
          "r4": "■ ■ ■ ■ ■",
          "r5": "■ ■ ■ ■ ■"
        },
        "metrics": [
          {
            "label": "Pérdida entreno",
            "value": "≈ 0"
          },
          {
            "label": "¿Útil?",
            "value": "no"
          }
        ],
        "flows": [
          "\" of\""
        ]
      },
      {
        "title": "Bloquea cada token posterior",
        "text": [
          "Antes de softmax, pon la puntuación de cada token posterior en −∞. e^−∞ = 0, así que esos tokens reciben peso 0 y sus values nunca llegan.",
          "Esta es la <b>máscara causal</b>: cada posición solo se ve a sí misma y a las anteriores."
        ],
        "subs": {
          "r1": "■ □ □ □ □",
          "r2": "■ ■ □ □ □",
          "r3": "■ ■ ■ □ □",
          "r4": "■ ■ ■ ■ □",
          "r5": "■ ■ ■ ■ ■"
        },
        "metrics": [
          {
            "label": "Notas futuras",
            "value": "−∞ → peso 0"
          }
        ]
      },
      {
        "title": "Un triángulo de miradas permitidas",
        "text": [
          "La fila 1 ve 1 token, la fila 2 ve 2, hasta la fila 5 que ve los 5. Son 1 + 2 + 3 + 4 + 5 = 15 de las 25 celdas.",
          "Las celdas permitidas forman un <b>triángulo inferior</b>; las otras 10 quedan bloqueadas."
        ],
        "metrics": [
          {
            "label": "Permitidas",
            "value": "15 de 25"
          },
          {
            "label": "Bloqueadas",
            "value": "10"
          }
        ]
      },
      {
        "title": "Pruebas honestas, todo en una pasada",
        "text": [
          "Con la máscara, las 5 pruebas corren <b>en paralelo</b> en una sola pasada y ninguna hace trampa. Entrenar coincide con el uso real, donde solo existen tokens anteriores.",
          "Al generar vale la misma regla: \" Paris\" se calcula a partir de los 5 tokens previos."
        ],
        "takeaway": "La máscara causal permite entrenar cada posición en una pasada sin ver la respuesta.",
        "subs": {
          "r5": "■ ■ ■ ■ ■ → \" Paris\""
        },
        "metrics": [
          {
            "label": "Pruebas por pasada",
            "value": "5"
          },
          {
            "label": "Pérdida entreno",
            "value": "honesta"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una secuencia de entrenamiento tiene 1.000 tokens. Con la máscara causal, ¿cuántas pruebas de siguiente token da una sola pasada hacia delante?",
        "options": [
          "1, solo el último token",
          "Unas 1.000, una por posición",
          "1.000.000, una por par de tokens",
          "32, una por capa"
        ],
        "why": "Cada posición predice el token siguiente y la máscara mantiene honesta cada prueba, así que una pasada evalúa unas 1.000 predicciones."
      },
      {
        "q": "Alguien quita la máscara causal del entrenamiento de un modelo. La pérdida baja rápido, pero al generar escribe galimatías. ¿Por qué?",
        "options": [
          "La tasa de aprendizaje subió demasiado",
          "Cada posición veía el token que debía predecir, así que aprendió a copiar en vez de predecir",
          "El vocabulario se hizo más pequeño",
          "Softmax dejó de sumar 1"
        ],
        "why": "Sin la máscara, la respuesta se filtra por la atención. Al generar no hay token futuro que copiar, así que el atajo aprendido falla."
      }
    ]
  },
  "multi-head": {
    "title": "Muchas heads, muchas preguntas",
    "summary": "El modelo 7B divide la atención en 32 heads de 128 números. Tres de ellas miran \"The capital of France is\" por motivos distintos, a la vez.",
    "nodes": {
      "h1": {
        "label": "Head 1",
        "sub": "la palabra justo antes"
      },
      "h2": {
        "label": "Head 2",
        "sub": "qué se pregunta"
      },
      "h3": {
        "label": "Head 3",
        "sub": "France → capital"
      },
      "cat": {
        "label": "\"is\", combinado",
        "sub": "32 × 128 = 4.096"
      },
      "t1": {
        "label": "The"
      },
      "t2": {
        "label": "capital"
      },
      "t3": {
        "label": "of"
      },
      "t4": {
        "label": "France"
      },
      "t5": {
        "label": "is"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Una sola pregunta no basta",
        "text": [
          "Para predecir qué viene tras \"is\", el modelo necesita varios datos a la vez: la palabra anterior, qué se pregunta, qué país.",
          "Por eso la atención corre como 32 <b>heads</b>, cada una proyectando los 4.096 números a 128 con sus propias matrices de query, key y value."
        ],
        "metrics": [
          {
            "label": "Heads",
            "value": "32"
          },
          {
            "label": "Cada una",
            "value": "128 números"
          },
          {
            "label": "Total",
            "value": "32 × 128 = 4.096"
          }
        ]
      },
      {
        "title": "Head 1: la palabra justo antes",
        "text": [
          "La head 1 casi siempre pone su peso en el token anterior. Desde \"is\" mira a \"France\".",
          "Heads así, una <b>previous-token head</b>, aparecen en casi todo modelo entrenado."
        ],
        "flows": [
          "France"
        ]
      },
      {
        "title": "Head 2: qué se pregunta",
        "text": [
          "La head 2 desde \"is\" mira tres palabras atrás hacia \"capital\": el tipo de cosa que debe ser la respuesta.",
          "Cada head se <b>especializa</b> al entrenar: nadie les asigna preguntas, surgen porque bajan la pérdida."
        ],
        "flows": [
          "capital"
        ]
      },
      {
        "title": "Head 3, y 29 más, a la vez",
        "text": [
          "En \" France\", la head 3 enlaza hacia atrás con \"capital\": capital de Francia. Las 32 heads corren en paralelo, <b>cada una en sus propios</b> 128 números.",
          "Estas tres son simplificadas; las heads reales son más enredadas y muchas hacen varios trabajos."
        ],
        "flows": [
          "France",
          "capital",
          "capital"
        ]
      },
      {
        "title": "Volver a juntar las respuestas",
        "text": [
          "Cada head devuelve 128 números. Puestos uno tras otro, se <b>concatenan</b> de nuevo en 32 × 128 = 4.096, y una matriz aprendida más los mezcla.",
          "Ahora el vector en \"is\" lleva \"viene una capital, de Francia\": listo para \" Paris\"."
        ],
        "takeaway": "Muchas heads pequeñas hacen preguntas distintas en paralelo; sus respuestas se unen en un solo vector.",
        "metrics": [
          {
            "label": "Heads × tamaño",
            "value": "32 × 128 = 4.096"
          }
        ],
        "flows": [
          "128",
          "128",
          "128"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un modelo tiene un tamaño oculto de 2.048 y 16 heads. ¿Cuántos números tiene la query de cada head?",
        "options": [
          "16",
          "128",
          "2.048",
          "32.768"
        ],
        "why": "El tamaño oculto se reparte por igual entre las heads: 2.048 ÷ 16 = 128."
      },
      {
        "q": "¿Por qué usar 32 heads de 128 en vez de una sola head de 4.096?",
        "options": [
          "Una head grande es demasiado lenta de calcular",
          "Una head da un solo juego de pesos por token, así que solo sigue una relación a la vez; muchas heads siguen muchas",
          "Hacen falta heads para bloquear tokens futuros",
          "Cada head maneja una de las 32 capas"
        ],
        "why": "Un solo softmax solo puede repartir un patrón de atención. Heads separadas dejan que un token mire la palabra anterior, el sujeto y más, todo a la vez."
      }
    ]
  }
});
