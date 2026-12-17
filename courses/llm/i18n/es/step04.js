// Español: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "residual-stream": {
    "title": "El flujo residual",
    "summary": "Sigue al token \" France\" hacia arriba en un modelo 7B: su vector de 4.096 números es un flujo continuo del que 32 bloques leen y al que suman, sin reemplazarlo nunca.",
    "nodes": {
      "tok": {
        "label": "\" France\"",
        "sub": "GPT-2 id 4881"
      },
      "stream": {
        "label": "Flujo residual",
        "sub": "4.096 números"
      },
      "attn": {
        "label": "Atención",
        "sub": "mira tokens anteriores"
      },
      "mlp": {
        "label": "MLP",
        "sub": "red por token"
      },
      "top": {
        "label": "Cima de la pila",
        "sub": "tras el bloque 32"
      },
      "rule": {
        "label": "Cada bloque",
        "sub": "x = x + Attention(x) · x = x + MLP(x)"
      }
    },
    "edges": {
      "t-s": "embed",
      "s-a": "leer",
      "a-s": "sumar"
    },
    "groups": {
      "blk": "un bloque (repetido ×32)"
    },
    "steps": [
      {
        "title": "Un vector por token",
        "text": [
          "Ana escribió \"The capital of France is\". El token \" France\" (GPT-2 id 4881) se vuelve un vector de 4.096 números.",
          "Ese vector es el <b>flujo residual</b> del token: una única copia viva que sube por los 32 bloques del modelo."
        ],
        "metrics": [
          {
            "label": "Números por token",
            "value": "4.096"
          },
          {
            "label": "Bloques",
            "value": "32"
          }
        ]
      },
      {
        "title": "La atención lee el flujo",
        "text": [
          "La primera parte de un bloque, la atención, <b>lee</b> el flujo. Mira hacia atrás a los demás tokens y nota que \" France\" va tras \" capital of\".",
          "Leer no cambia el flujo: la atención trabaja sobre su propia copia."
        ],
        "flows": [
          "copia"
        ]
      },
      {
        "title": "…y suma su resultado de vuelta",
        "text": [
          "La salida de la atención, también de 4.096 números, se suma al flujo número a número. El vector viejo se conserva; el contexto se añade encima.",
          "Esta suma de vuelta es la <b>conexión residual</b>."
        ],
        "subs": {
          "stream": "\" France\" + contexto"
        },
        "flows": [
          "+ contexto"
        ],
        "callout": "x = x + Attention(x)"
      },
      {
        "title": "El MLP hace lo mismo",
        "text": [
          "La segunda parte del bloque, el <b>MLP</b>, también lee el flujo y suma su resultado. La siguiente lección muestra qué añade: hechos guardados.",
          "Eso es un bloque: dos lecturas, dos sumas."
        ],
        "subs": {
          "stream": "+ contexto + hechos"
        },
        "metrics": [
          {
            "label": "Sumas por bloque",
            "value": "2"
          }
        ],
        "flows": [
          "copia",
          "+ hechos"
        ]
      },
      {
        "title": "32 bloques, un solo flujo",
        "text": [
          "La misma forma se repite 32 veces, cada bloque con sus propios pesos. Al llegar arriba, se han sumado 64 resultados (32 de atención + 32 de MLP) al mismo flujo.",
          "Cada <b>bloque</b> edita; ninguno empieza de cero."
        ],
        "metrics": [
          {
            "label": "Bloques",
            "value": "32"
          },
          {
            "label": "Sumas",
            "value": "64"
          }
        ],
        "flows": [
          "bloque 32 listo"
        ]
      },
      {
        "title": "Por qué sumar en vez de reemplazar",
        "text": [
          "Si un bloque no tiene nada útil que decir, suma casi cero y el flujo pasa intacto. El token original nunca se pierde.",
          "Al entrenar, la señal de error también baja directa por este <b>atajo</b>, que es lo que hace entrenable una pila de 32 bloques."
        ],
        "takeaway": "Cada subcapa lee el flujo y le suma. Nada lo sobrescribe.",
        "flows": [
          "\" France\"",
          "sigue ahí"
        ]
      }
    ],
    "quiz": [
      {
        "q": "En un modelo de 32 bloques, pones en ceros toda la salida del MLP del bloque 12. ¿Qué entra al bloque 13?",
        "options": [
          "Un vector de todos ceros, así que el resto del modelo no recibe nada",
          "El flujo tal como estaba tras la atención del bloque 12; solo falta lo que sumaba el MLP",
          "El embedding original del token, como si los bloques 1–12 nunca hubieran corrido",
          "Nada: el modelo no puede correr sin esa salida"
        ],
        "why": "El resultado del MLP se suma al flujo. Sumar cero deja el flujo tal cual estaba, así que todo lo que escribieron bloques anteriores sigue ahí."
      },
      {
        "q": "¿Por qué cada bloque suma al flujo en vez de reemplazarlo?",
        "options": [
          "Para usar menos memoria de GPU",
          "Para que la atención pueda ver tokens futuros",
          "Para que la información anterior sobreviva y la señal de entrenamiento baje directa por una pila profunda"
        ],
        "why": "Sumar de vuelta mantiene un camino directo de abajo a arriba: la información se conserva al subir y los gradientes pasan al bajar."
      }
    ]
  },
  "mlp-stores-facts": {
    "title": "El MLP: donde viven los hechos",
    "summary": "La atención le dice a \" France\" que va tras \"capital of\"; luego el MLP trabaja sobre ese único token, detecta el patrón y suma una dirección de \"Paris\" al flujo.",
    "nodes": {
      "in": {
        "label": "Flujo entrada",
        "sub": "\" France\" + contexto"
      },
      "up": {
        "label": "Detectores",
        "sub": "4.096 → 11.008"
      },
      "down": {
        "label": "Escribir",
        "sub": "11.008 → 4.096"
      },
      "out": {
        "label": "Flujo salida",
        "sub": "mismos 4.096 números"
      },
      "pred": {
        "label": "Siguiente token",
        "sub": "\" Paris\" 0,92"
      }
    },
    "edges": {
      "i-u": "4.096",
      "d-o": "4.096",
      "i-o": "intacto",
      "o-p": "bloques altos"
    },
    "steps": [
      {
        "title": "Entró el contexto, aún falta el dato",
        "text": [
          "En el prompt, la atención ya le dijo al token \" France\" que va tras \"The capital of\". El flujo ya sabe <em>qué</em> pregunta se hace.",
          "Todavía no tiene la respuesta. Ahora entra el <b>MLP</b> del bloque, que trabaja sobre cada token por separado."
        ],
        "metrics": [
          {
            "label": "Tamaño del flujo",
            "value": "4.096"
          }
        ],
        "callout": "sabe: \" France\" va tras \"The capital of\""
      },
      {
        "title": "Ensanchar: 11.008 detectores",
        "text": [
          "El MLP primero multiplica los 4.096 números por una matriz que los ensancha a 11.008. Cada uno es un <b>detector</b>: puntúa qué tan bien encaja el flujo con un patrón aprendido."
        ],
        "subs": {
          "up": "11.008 notas de patrón"
        },
        "metrics": [
          {
            "label": "Entrada",
            "value": "4.096"
          },
          {
            "label": "Detectores",
            "value": "11.008"
          }
        ],
        "flows": [
          "4.096 in"
        ]
      },
      {
        "title": "Casi todos callan, unos pocos se disparan",
        "text": [
          "Una <b>activación</b> (un doblez, como ReLU) apaga las puntuaciones flojas. Para \" France\" en este contexto, unos pocos detectores se disparan fuerte, como el afinado para \"capital of + France\".",
          "El resto queda cerca de cero, así que no suma nada."
        ],
        "subs": {
          "up": "pocos disparan, resto ≈ 0"
        },
        "callout": "dispara: \"capital of\" + \"France\""
      },
      {
        "title": "Escribir de vuelta: sumar una dirección \"Paris\"",
        "text": [
          "Una segunda matriz encoge 11.008 de vuelta a 4.096. Cada detector que se dispara suma su propia dirección al flujo; este suma una dirección que significa \"Paris\".",
          "La entrada queda <b>intacta</b> en la ruta residual; el MLP solo suma."
        ],
        "subs": {
          "out": "+ dirección \"Paris\""
        },
        "flows": [
          "disparado",
          "+ \"Paris\"",
          "entrada"
        ]
      },
      {
        "title": "Una tabla de consulta gigante",
        "text": [
          "Léelo como una <b>memoria clave-valor</b>: cada detector es una clave (un patrón) y su dirección de vuelta es el valor. El MLP con compuerta de Llama (SwiGLU) tiene 3 matrices de 4.096 × 11.008: 135 millones de pesos por bloque, 4.300 millones en 32 bloques.",
          "Eso es cerca de dos tercios de todo el modelo."
        ],
        "subs": {
          "up": "claves: 11.008 patrones",
          "down": "valores: qué sumar"
        },
        "metrics": [
          {
            "label": "Pesos MLP / bloque",
            "value": "135 M"
          },
          {
            "label": "Los 32 bloques",
            "value": "4,3 B de ~7 B"
          }
        ]
      },
      {
        "title": "Bloques más altos usan el hecho",
        "text": [
          "Más arriba, la atención copia la señal \"Paris\" al último token, \" is\". En la cima, el modelo predice \" Paris\" con probabilidad 0,92.",
          "La atención mueve información <b>entre tokens</b>; el MLP añade conocimiento dentro de uno solo."
        ],
        "takeaway": "La atención reúne contexto; el MLP consulta lo que sabe y lo suma.",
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
        "q": "Unos investigadores quieren cambiar el modelo para que crea que la Torre Eiffel está en Roma. ¿Dónde deberían mirar primero?",
        "options": [
          "El vocabulario del tokenizador",
          "Los pesos del MLP en los bloques donde se recuerda el hecho",
          "La máscara causal",
          "El softmax final"
        ],
        "why": "Hechos así se guardan sobre todo como patrones clave-valor en los pesos del MLP; métodos de edición como ROME cambian unos pocos pesos del MLP para reescribir un hecho."
      },
      {
        "q": "¿Qué hace el MLP que la atención no puede hacer?",
        "options": [
          "Mirar tokens anteriores",
          "Sumar conocimiento almacenado al vector de un token sin mirar a otros tokens",
          "Elegir el siguiente token"
        ],
        "why": "La atención es la única parte que mezcla tokens. El MLP trabaja sobre cada token por separado y suma lo que sus pesos memorizaron."
      }
    ]
  },
  "layer-norm": {
    "title": "Mantener los números en rango",
    "summary": "Un pequeño crecimiento se acumula en 32 capas hasta desbordar los números fp16; una normalización antes de cada subcapa reescala lo que lee a tamaño 1.",
    "nodes": {
      "vin": {
        "label": "Vector del flujo",
        "sub": "tamaño 1"
      },
      "stack": {
        "label": "32 capas",
        "sub": "sin norm: cada ×3"
      },
      "boom": {
        "label": "Tamaño arriba",
        "sub": "capa 11: 177.147"
      },
      "norm": {
        "label": "RMSNorm",
        "sub": "divide por el tamaño"
      },
      "sub": {
        "label": "Atención o MLP",
        "sub": "entrada de tamaño 1"
      }
    },
    "edges": {
      "v-s": "sin norm",
      "n-u": "tamaño 1"
    },
    "steps": [
      {
        "title": "Cada capa puede cambiar la escala",
        "text": [
          "Mide un vector por su <b>tamaño</b>: la raíz cuadrada de la media de sus cuadrados (RMS). El vector de un token entra en la pila con tamaño 1.",
          "Supón ahora que cada capa lo hace 3 veces más grande. Parece poco, pero se acumula."
        ],
        "metrics": [
          {
            "label": "Tamaño inicial",
            "value": "1"
          },
          {
            "label": "Por capa",
            "value": "×3"
          }
        ],
        "flows": [
          "tamaño 1"
        ]
      },
      {
        "title": "El crecimiento acumulado explota",
        "text": [
          "Tras 10 capas el tamaño es 3¹⁰ = 59.049. Tras 11 es 177.147, más allá de 65.504, el número más grande que cabe en fp16 (media precisión).",
          "Los valores se vuelven infinito y el entrenamiento se rompe. Es una activación <b>explosiva</b>."
        ],
        "metrics": [
          {
            "label": "Capa 11",
            "value": "177.147"
          },
          {
            "label": "Máx fp16",
            "value": "65.504"
          }
        ],
        "flows": [
          "177.147"
        ]
      },
      {
        "title": "…y encoger se desvanece en la nada",
        "text": [
          "Lo opuesto es igual de malo. Si cada capa reduce el tamaño a la mitad, tras 32 capas es 0,5³² ≈ 0,0000000002.",
          "La señal se <b>desvanece</b> en el ruido de redondeo y la cima de la pila casi no ve nada."
        ],
        "subs": {
          "stack": "sin norm: cada ×0,5",
          "boom": "capa 32: 0,0000000002"
        },
        "metrics": [
          {
            "label": "Por capa",
            "value": "×0,5"
          },
          {
            "label": "Capa 32",
            "value": "2 × 10⁻¹⁰"
          }
        ],
        "flows": [
          "≈ 0"
        ]
      },
      {
        "title": "Normaliza antes de cada subcapa",
        "text": [
          "La solución: antes de que la atención o el MLP lean el flujo, <b>normaliza</b> una copia. Llama usa RMSNorm: divide cada número por el RMS del vector.",
          "Vector de juguete [6, 12, −12, 0]: RMS = √((36 + 144 + 144 + 0) / 4) = 9."
        ],
        "subs": {
          "vin": "[6, 12, −12, 0], RMS 9"
        },
        "flows": [
          "RMS 9",
          "RMS 1"
        ],
        "callout": "÷ 9 → [0,67; 1,33; −1,33; 0]"
      },
      {
        "title": "Entre el tamaño que entre, sale tamaño 1",
        "text": [
          "Un vector 3 veces menor, [2, 4, −4, 0] con RMS 3, sale exactamente igual: [0,67; 1,33; −1,33; 0]. La dirección sobrevive; la escala se quita.",
          "Luego cada uno de los 4.096 números se multiplica por una <b>ganancia</b> aprendida, para que el modelo pueda elegir su propia escala."
        ],
        "subs": {
          "vin": "[2, 4, −4, 0], RMS 3",
          "norm": "÷ RMS, luego × ganancia"
        },
        "metrics": [
          {
            "label": "Ganancias / norm",
            "value": "4.096"
          }
        ],
        "flows": [
          "RMS 3",
          "RMS 1"
        ]
      },
      {
        "title": "65 pequeñas norms mantienen 32 capas estables",
        "text": [
          "En Llama-2-7B hay una norm antes de cada atención y cada MLP, más una al final: 32 × 2 + 1 = 65. Este esquema <b>pre-norm</b> es el que usan los LLMs modernos.",
          "Entre todas solo suman 65 × 4.096 = 266.240 pesos, un grano de arena frente a 7.000 millones."
        ],
        "takeaway": "Reescala lo que lee cada subcapa y una pila de 32 capas sigue siendo entrenable.",
        "subs": {
          "norm": "65 norms en el modelo",
          "stack": "cada subcapa lee tamaño 1",
          "boom": "norm final: tamaño 1 arriba"
        },
        "labels": {
          "v-s": "con norms"
        },
        "metrics": [
          {
            "label": "Norms",
            "value": "65"
          },
          {
            "label": "Sus pesos",
            "value": "266.240"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "RMSNorm (ganancia 1) recibe [3, 6, −6, 0]. ¿Qué saca?",
        "options": [
          "[3, 6, −6, 0]",
          "[0,67; 1,33; −1,33; 0]",
          "[0,5; 1; −1; 0]",
          "[0,33; 0,67; −0,67; 0]"
        ],
        "why": "RMS = √((9 + 36 + 36 + 0) / 4) = √20,25 = 4,5, y dividir cada número entre 4,5 da la misma dirección con tamaño 1."
      },
      {
        "q": "La pérdida de tu modelo de 48 capas se vuelve NaN tras unos cientos de pasos en fp16. ¿Cuál es el culpable más probable?",
        "options": [
          "El vocabulario es demasiado pequeño",
          "Activaciones que crecen capa tras capa hasta desbordarse, por ejemplo por una normalización ausente o mal colocada",
          "La máscara causal deja ver tokens futuros"
        ],
        "why": "El crecimiento se acumula con la profundidad; más allá de 65.504 un valor fp16 pasa a infinito y luego a NaN. Normalizar antes de cada subcapa lo evita."
      }
    ]
  },
  "positions-rope": {
    "title": "Orden de palabras: rotar posiciones",
    "summary": "La atención sola no distingue \"dog bites man\" de \"man bites dog\"; RoPE gira cada query y key un ángulo según su posición, así que las puntuaciones dependen de la distancia.",
    "nodes": {
      "sa": {
        "label": "Frase A",
        "sub": "\"dog bites man\""
      },
      "sb": {
        "label": "Frase B",
        "sub": "\"man bites dog\""
      },
      "att": {
        "label": "Atención",
        "sub": "sin posiciones"
      },
      "same": {
        "label": "Resultado",
        "sub": "misma nota a cualquier distancia"
      },
      "k": {
        "label": "Key",
        "sub": "posición 2"
      },
      "q": {
        "label": "Query",
        "sub": "posición 7"
      },
      "rope": {
        "label": "RoPE",
        "sub": "giro: posición × 10°"
      },
      "dot": {
        "label": "Producto escalar",
        "sub": "la nota de atención"
      }
    },
    "edges": {
      "k-r": "pos 2",
      "q-r": "pos 7",
      "r-d": "comparar"
    },
    "steps": [
      {
        "title": "La atención sola ignora el orden",
        "text": [
          "\"dog bites man\" y \"man bites dog\" usan los mismos tres vectores de tokens. Sin posiciones, la puntuación entre dos tokens es la misma estén a 1 o a 2 palabras.",
          "Por sí sola, la atención es <b>ciega al orden</b>: compara contenidos, no lugares."
        ],
        "metrics": [
          {
            "label": "Significado",
            "value": "opuesto"
          },
          {
            "label": "Puntuaciones",
            "value": "igual a cualquier distancia"
          }
        ],
        "flows": [
          "dog, bites, man",
          "man, bites, dog",
          "igual"
        ]
      },
      {
        "title": "Gira cada vector según su posición",
        "text": [
          "<b>RoPE</b> (rotary position embedding) parte cada query y key de 128 números en 64 pares y trata cada par como una flecha en un reloj.",
          "Gira la flecha según posición × un ángulo. Con 10° por posición de juguete, la key en posición 2 gira 20° y la query en posición 7 gira 70°."
        ],
        "subs": {
          "k": "posición 2: 20°",
          "q": "posición 7: 70°"
        },
        "metrics": [
          {
            "label": "Pares por head",
            "value": "64"
          },
          {
            "label": "Ángulo juguete",
            "value": "10° / posición"
          }
        ],
        "flows": [
          "gira 20°",
          "gira 70°"
        ]
      },
      {
        "title": "Solo importa la distancia",
        "text": [
          "El producto escalar de dos flechas depende del ángulo entre ellas: 70° − 20° = 50°, que es (7 − 2) × 10°.",
          "Así que la puntuación ve la <b>posición relativa</b>, 5 tokens atrás, no la absoluta."
        ],
        "subs": {
          "dot": "fijado por el salto de 50°"
        },
        "flows": [
          "50° entre sí"
        ],
        "callout": "70° − 20° = 50° = 5 × 10°"
      },
      {
        "title": "Misma distancia, misma puntuación",
        "text": [
          "Mueve ambos tokens 100 puestos más adelante, a las posiciones 102 y 107. Giran 1.020° y 1.070°, siguen a 50° entre sí, así que la puntuación es la <b>misma</b>.",
          "Un patrón aprendido como \"mira 5 atrás\" funciona en cualquier parte del contexto de 4.096 tokens."
        ],
        "subs": {
          "k": "pos 102: 1.020°",
          "q": "pos 107: 1.070°"
        },
        "labels": {
          "k-r": "pos 102",
          "q-r": "pos 107"
        },
        "metrics": [
          {
            "label": "Distancia",
            "value": "5 tokens"
          },
          {
            "label": "Puntuación",
            "value": "sin cambios"
          }
        ],
        "flows": [
          "1.020°",
          "1.070°",
          "50° entre sí"
        ]
      },
      {
        "title": "64 relojes a 64 velocidades",
        "text": [
          "En el modelo real cada par gira a su propia <b>frecuencia</b>. El más rápido gira unos 57° por posición y sigue a la palabra vecina; el más lento gira solo unos 27° en las 4.096 posiciones y sigue distancias largas.",
          "RoPE no añade pesos; gira queries y keys, nunca values."
        ],
        "takeaway": "Rota queries y keys según la posición y cada puntuación sabe cuán lejos están dos tokens.",
        "subs": {
          "rope": "64 pares, 64 velocidades"
        },
        "metrics": [
          {
            "label": "Par más rápido",
            "value": "57° / posición"
          },
          {
            "label": "Par más lento",
            "value": "27° en 4.096"
          },
          {
            "label": "Pesos extra",
            "value": "0"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Con RoPE, una query en posición 30 mira una key en posición 25. Luego los mismos dos tokens están en 1.030 y 1.025. ¿Cómo se comparan ambas puntuaciones de atención?",
        "options": [
          "La segunda es menor, porque las posiciones son más grandes",
          "Son iguales, porque solo importa la distancia de 5 tokens",
          "La segunda es mayor, porque giró más",
          "RoPE no maneja posiciones por encima de 1.024"
        ],
        "why": "Ambos vectores giran 1.000 × ángulo extra, así que el ángulo entre ellos, y el producto escalar, quedan iguales."
      },
      {
        "q": "¿Qué cambia RoPE dentro de la atención?",
        "options": [
          "Suma un vector de posición aprendido a cada embedding de token",
          "Gira las queries y keys un ángulo fijado por su posición",
          "Reordena los tokens antes de la atención"
        ],
        "why": "RoPE solo rota queries y keys; los values y los embeddings no se tocan, y no tiene pesos propios."
      }
    ]
  },
  "logits-to-next-token": {
    "title": "Del último vector al siguiente token",
    "summary": "El vector en \" is\" pasa a 32.000 puntuaciones, softmax las vuelve probabilidades, \" Paris\" saca 0,92 y se elige, se añade y el bucle corre otra vez.",
    "nodes": {
      "last": {
        "label": "Último vector",
        "sub": "\" is\" · bloque 32"
      },
      "unemb": {
        "label": "Unembedding",
        "sub": "4.096 × 32.000"
      },
      "logits": {
        "label": "Logits",
        "sub": "32.000 notas"
      },
      "soft": {
        "label": "Softmax",
        "sub": "probabilidades, suma 1"
      },
      "pick": {
        "label": "Elegir",
        "sub": "un token"
      },
      "next": {
        "label": "Siguiente token",
        "sub": "\" Paris\" · GPT-2 id 6342"
      }
    },
    "edges": {
      "g-s": "exp, dividir",
      "n-l": "añadir, repetir"
    },
    "steps": [
      {
        "title": "Solo predice la última posición",
        "text": [
          "El prompt de Ana \"The capital of France is\" tiene 5 tokens, cada uno con su flujo. Para adivinar qué sigue, el modelo usa el flujo de la <b>última posición</b>, \" is\", tras los 32 bloques."
        ],
        "metrics": [
          {
            "label": "Tokens del prompt",
            "value": "5"
          },
          {
            "label": "Vector",
            "value": "4.096 números"
          }
        ]
      },
      {
        "title": "Una puntuación por token del vocabulario",
        "text": [
          "El vector se normaliza una vez más y se multiplica por la matriz de unembedding, 4.096 × 32.000 = 131 millones de pesos. Sale una puntuación por cada token del vocabulario: un <b>logit</b>.",
          "Un logit más alto significa \"encaja mejor aquí\". Los logits pueden ser cualquier número, incluso negativos."
        ],
        "metrics": [
          {
            "label": "Vocabulario",
            "value": "32.000"
          },
          {
            "label": "Matriz",
            "value": "131 M pesos"
          }
        ],
        "flows": [
          "4.096",
          "32.000 logits"
        ],
        "callout": "juguete: \" Paris\" 12,0 · \" the\" 8,6 · \" a\" 8,2 · \" located\" 7,5"
      },
      {
        "title": "Softmax crea probabilidades",
        "text": [
          "<b>Softmax</b> eleva e a cada logit y divide por el total, así que los 32.000 valores son positivos y suman 1.",
          "Una brecha de 3,4 entre \" Paris\" y \" the\" se vuelve una razón de e^3,4 ≈ 30: 0,92 frente a 0,03 (redondeado)."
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
          "probabilidades"
        ],
        "callout": "\" Paris\" 0,92 · \" the\" 0,03 · \" a\" 0,02 · \" located\" 0,01 · resto 0,02"
      },
      {
        "title": "Elegir: tomar el primero o tirar los dados",
        "text": [
          "La decodificación voraz (greedy) siempre toma el primer token. El <b>muestreo</b> elige uno al azar según su probabilidad: \" Paris\" 92 veces de cada 100, otra cosa 8 veces.",
          "El curso FDE explica a fondo las <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/next-token-sampling\">estrategias de muestreo</a> (top-k, top-p)."
        ],
        "subs": {
          "pick": "\" Paris\" 92 de 100"
        },
        "flows": [
          "\" Paris\"",
          "\" the\""
        ]
      },
      {
        "title": "La temperature remodela las probabilidades",
        "text": [
          "Antes de softmax, los logits se dividen entre la <b>temperature</b> T. Con T = 0,5 las brechas se duplican y \" Paris\" sube a 0,998.",
          "Con T = 2 las brechas se reducen a la mitad: \" Paris\" baja y opciones raras ganan más a menudo. T baja para hechos y código, T más alta para variedad."
        ],
        "subs": {
          "soft": "T = 0,5 → 0,998",
          "pick": "\" Paris\" 998 de 1.000"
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
            "value": "menor"
          }
        ],
        "flows": [
          "÷ T",
          "\" Paris\""
        ]
      },
      {
        "title": "Añadir y volver a correr",
        "text": [
          "Se añade \" Paris\" (GPT-2 id 6342). Ahora el prompt tiene 6 tokens y toda la pila corre otra vez para elegir el token 7.",
          "Un token por pasada completa: ese bucle es la generación <b>autorregresiva</b>."
        ],
        "takeaway": "Último vector → 32.000 logits → softmax → elegir uno → añadir → repetir.",
        "subs": {
          "last": "6 tokens ahora",
          "soft": "probabilidades, suma 1"
        },
        "metrics": [
          {
            "label": "Tokens del prompt",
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
        "q": "El logit del token A es 2,3 puntos mayor que el del token B (e^2,3 ≈ 10). Con temperature 1, ¿cómo se comparan sus probabilidades?",
        "options": [
          "A es unas 2,3 veces más probable que B",
          "A es unas 10 veces más probable que B",
          "La probabilidad de A es 2,3 puntos mayor",
          "No se puede saber sin los otros 31.998 logits"
        ],
        "why": "Softmax divide ambos por el mismo total, así que la razón entre dos probabilidades es e elevado a la diferencia de sus logits, sean cuales sean los demás logits."
      },
      {
        "q": "Una herramienta de autocompletado de código debe dar siempre la misma continuación más probable. ¿Qué ajuste encaja?",
        "options": [
          "Temperature 2",
          "Temperature cercana a 0 (o decodificación voraz)",
          "Un vocabulario más grande"
        ],
        "why": "Una temperature baja agranda las brechas hasta que el primer token se lleva casi toda la probabilidad; la decodificación voraz lo toma directamente."
      }
    ]
  }
});
