// Español: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "neuron-weighted-sum": {
    "title": "Una neurona: multiplicar, sumar, doblar",
    "summary": "Una neurona de juguete con 3 entradas y 4 números propios: puedes hacer cada cuenta de cabeza y ver qué son un peso y un sesgo.",
    "nodes": {
      "i1": {
        "label": "Entrada 1",
        "sub": "x₁ = 2"
      },
      "i2": {
        "label": "Entrada 2",
        "sub": "x₂ = 1"
      },
      "i3": {
        "label": "Entrada 3",
        "sub": "x₃ = 3"
      },
      "sum": {
        "label": "Suma ponderada",
        "sub": "entradas × pesos"
      },
      "relu": {
        "label": "ReLU",
        "sub": "max(0, z)"
      },
      "out": {
        "label": "Salida",
        "sub": "?"
      }
    },
    "edges": {
      "i1-s": "2",
      "i2-s": "1",
      "i3-s": "3"
    },
    "steps": [
      {
        "title": "Entran tres números",
        "text": [
          "Toda red neuronal, incluido un modelo 7B, está hecha de una pieza diminuta: la <b>neurona</b>.",
          "Esta recibe tres números: 2, 1 y 3. Su trabajo es convertirlos en un solo número."
        ],
        "metrics": [
          {
            "label": "Entradas",
            "value": "2, 1, 3"
          }
        ],
        "flows": [
          "2",
          "1",
          "3"
        ]
      },
      {
        "title": "Multiplica cada uno por su peso",
        "text": [
          "Cada entrada tiene un <b>peso</b> que dice cuánto cuenta: 0,5; −1 y 0,25. Un peso negativo empuja el resultado hacia abajo.",
          "2 × 0,5 = 1, 1 × −1 = −1, 3 × 0,25 = 0,75."
        ],
        "subs": {
          "sum": "1 − 1 + 0,75"
        },
        "labels": {
          "i1-s": "× 0,5",
          "i2-s": "× −1",
          "i3-s": "× 0,25"
        },
        "metrics": [
          {
            "label": "Pesos",
            "value": "0,5; −1; 0,25"
          }
        ],
        "flows": [
          "1",
          "−1",
          "0,75"
        ]
      },
      {
        "title": "Súmalos, más un sesgo",
        "text": [
          "Suma los tres productos y añade un número propio de la neurona, el <b>sesgo</b> (aquí 0,5). Desplaza el resultado arriba o abajo sean cuales sean las entradas.",
          "1 − 1 + 0,75 + 0,5 = 1,25."
        ],
        "subs": {
          "sum": "1 − 1 + 0,75 + 0,5 = 1,25"
        },
        "metrics": [
          {
            "label": "Sesgo",
            "value": "0,5"
          },
          {
            "label": "Suma",
            "value": "1,25"
          }
        ]
      },
      {
        "title": "Doblar: los negativos pasan a cero",
        "text": [
          "Por último, una <b>activación</b> dobla el resultado. La más común, ReLU, deja pasar los positivos y convierte los negativos en 0.",
          "1,25 es positivo, así que pasa. La neurona saca 1,25: se \"dispara\"."
        ],
        "takeaway": "Una neurona: multiplicar, sumar, doblar.",
        "subs": {
          "out": "1,25"
        },
        "metrics": [
          {
            "label": "Salida",
            "value": "1,25"
          }
        ],
        "flows": [
          "1,25",
          "1,25"
        ]
      },
      {
        "title": "Otras entradas: se queda callada",
        "text": [
          "Ahora las entradas son 0, 3 y 1. 0 − 3 + 0,25 + 0,5 = −2,25. ReLU lo convierte en 0.",
          "La neurona queda en <b>silencio</b>: este patrón no es el que busca. Una neurona es un diminuto detector."
        ],
        "subs": {
          "i1": "x₁ = 0",
          "i2": "x₂ = 3",
          "i3": "x₃ = 1",
          "sum": "0 − 3 + 0,25 + 0,5 = −2,25",
          "out": "0"
        },
        "metrics": [
          {
            "label": "Suma",
            "value": "−2,25"
          },
          {
            "label": "Salida",
            "value": "0"
          }
        ],
        "flows": [
          "−3",
          "−2,25",
          "0"
        ]
      },
      {
        "title": "Aprender es cambiar los 4 números",
        "text": [
          "Esta neurona tiene 4 <b>parámetros</b>: 3 pesos y 1 sesgo. Cambia uno y detecta otra cosa: pon el peso 2 en 0 y las entradas 0, 3, 1 ahora dan 0,75.",
          "El entrenamiento elige estos números. Un modelo 7B son 7.000 millones de ellos."
        ],
        "takeaway": "Pesos y sesgos son los parámetros; entrenar solo los cambia a ellos.",
        "subs": {
          "sum": "0 + 0 + 0,25 + 0,5 = 0,75",
          "out": "0,75"
        },
        "labels": {
          "i2-s": "× 0"
        },
        "metrics": [
          {
            "label": "Esta neurona",
            "value": "4 parámetros"
          },
          {
            "label": "Un modelo 7B",
            "value": "7.000 millones"
          }
        ],
        "flows": [
          "0",
          "0,75",
          "0,75"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una neurona tiene pesos 1 y 2, sesgo −4 y ReLU. Las entradas son 1 y 1. ¿Qué saca?",
        "options": [
          "−1",
          "0",
          "3",
          "7"
        ],
        "why": "1 × 1 + 1 × 2 − 4 = −1. ReLU convierte cualquier suma negativa en 0, así que la neurona saca 0."
      },
      {
        "q": "¿Qué permite hacer el sesgo a una neurona que los pesos solos no pueden?",
        "options": [
          "Desplazar su salida arriba o abajo aunque todas las entradas sean 0",
          "Recordar la entrada anterior",
          "Hacer que su salida sea siempre positiva",
          "Elegir qué entradas leer"
        ],
        "why": "Con todas las entradas en 0, la suma ponderada es 0 sean cuales sean los pesos. El sesgo mueve el umbral a partir del cual la neurona se dispara."
      }
    ]
  },
  "layers-and-activations": {
    "title": "Las capas apilan neuronas",
    "summary": "Una red de 41 parámetros lee reseñas cortas y aprende que \"no\" invierte \"bueno\" y \"malo\", algo que ninguna sola capa de sumas simples puede hacer.",
    "nodes": {
      "in": {
        "label": "Reseña",
        "sub": "no=1 · bueno=1 · malo=0"
      },
      "l1": {
        "label": "Capa 1",
        "sub": "4 neuronas"
      },
      "l2": {
        "label": "Capa 2",
        "sub": "4 neuronas"
      },
      "out": {
        "label": "Salida",
        "sub": "1 neurona"
      },
      "rule": {
        "label": "Solo sumas simples",
        "sub": "×2 luego ×3 es ×6: apilar no añade nada"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Neuronas en paralelo forman una capa",
        "text": [
          "Una reseña se convierte en 3 números: ¿contiene \"no\", \"bueno\", \"malo\"? Cuatro neuronas leen los mismos 3 números, cada una con sus propios pesos.",
          "Una al lado de otra forman una <b>capa</b>: entran 3 números, salen 4. 3 × 4 pesos + 4 sesgos = 16 parámetros."
        ],
        "subs": {
          "l1": "4 neuronas · 16 params"
        },
        "metrics": [
          {
            "label": "Capa 1",
            "value": "16 parámetros"
          }
        ],
        "flows": [
          "3 números"
        ],
        "callout": "\"no bueno\""
      },
      {
        "title": "La siguiente capa lee a la anterior",
        "text": [
          "La capa 2 lee los 4 números de la capa 1, no la reseña. Si una neurona de la capa 1 se dispara con \"bueno\" y otra con \"no\", una neurona de la capa 2 puede dispararse solo cuando ambas lo hacen: \"no bueno\".",
          "Las capas entre la entrada y la salida son <b>capas ocultas</b>: rasgos construidos a partir de rasgos."
        ],
        "subs": {
          "l2": "4 neuronas · 20 params"
        },
        "metrics": [
          {
            "label": "Capa 2",
            "value": "4 × 4 + 4 = 20"
          }
        ],
        "flows": [
          "4 números"
        ],
        "callout": "se dispara con \"no\" Y \"bueno\""
      },
      {
        "title": "De entrada a salida en una pasada",
        "text": [
          "Una neurona de salida convierte esos 4 números en una puntuación: 0,1, así que \"no bueno\" es negativo.",
          "Capas en fila así forman una <b>red</b>. La nuestra tiene 16 + 20 + 5 = 41 parámetros."
        ],
        "subs": {
          "out": "nota 0,1 · negativa"
        },
        "metrics": [
          {
            "label": "Parámetros",
            "value": "41"
          },
          {
            "label": "\"no bueno\"",
            "value": "0,1"
          }
        ],
        "flows": [
          "no bueno",
          "4 números",
          "0,1"
        ]
      },
      {
        "title": "Sin el doblez, las capas colapsan",
        "text": [
          "Sin un doblez, cada capa es solo multiplicar y sumar. Multiplica por 2 y luego por 3: es una sola multiplicación por 6. Cualquier pila así equivale a una sola capa.",
          "Una sola capa <b>lineal</b> no puede aprender \"no\": \"bueno\" debe puntuar alto y \"no bueno\" bajo; \"malo\" bajo y \"no malo\" alto. El peso de \"no\" tendría que ser negativo y positivo a la vez."
        ],
        "subs": {
          "out": "\"no malo\" dio 0,1 igual"
        },
        "metrics": [
          {
            "label": "Capas sin doblez",
            "value": "= 1 capa"
          }
        ]
      },
      {
        "title": "Con el doblez, la profundidad funciona",
        "text": [
          "Pon ReLU tras cada neurona y cada capa puede encender y apagar rasgos, así que apilar construye reglas reales. \"no malo\" ahora puntúa 0,9.",
          "Muchas capas seguidas es <b>aprendizaje profundo</b>. Nuestro modelo 7B apila 32 capas grandes."
        ],
        "takeaway": "Las capas crean rasgos a partir de rasgos, pero solo con un doblez entre ellas.",
        "subs": {
          "out": "\"no malo\" 0,9 · positiva",
          "rule": "con ReLU entre capas, cada una añade nuevas formas"
        },
        "metrics": [
          {
            "label": "\"no bueno\"",
            "value": "0,1"
          },
          {
            "label": "\"no malo\"",
            "value": "0,9"
          }
        ],
        "flows": [
          "no malo",
          "ReLU",
          "0,9"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un compañero apila 10 capas pero olvida todas las funciones de activación. ¿Qué obtiene?",
        "options": [
          "Una red 10 veces más lista que una sola capa",
          "Algo no más capaz que una sola capa",
          "Una red que no se puede entrenar en absoluto",
          "Una red que solo saca 0"
        ],
        "why": "Multiplicar y sumar seguido de multiplicar y sumar sigue siendo un solo multiplicar y sumar. Sin un doblez entre ellas, las capas colapsan en una."
      },
      {
        "q": "Una capa tiene 10 entradas y 5 neuronas. ¿Cuántos parámetros tiene?",
        "options": [
          "15",
          "50",
          "55",
          "60"
        ],
        "why": "Cada una de las 5 neuronas tiene 10 pesos y 1 sesgo: 5 × 10 + 5 = 55."
      }
    ]
  },
  "loss-and-gradient-descent": {
    "title": "Pérdida y el paso cuesta abajo",
    "summary": "Un modelo de un solo peso predice 6 cuando la respuesta es 10. Mide cuánto falló, busca hacia dónde girar el peso y da un paso pequeño.",
    "nodes": {
      "x": {
        "label": "Entrada",
        "sub": "x = 2"
      },
      "m": {
        "label": "Modelo",
        "sub": "pred = w × x · w = 3"
      },
      "g": {
        "label": "Predicción",
        "sub": "6"
      },
      "t": {
        "label": "Respuesta real",
        "sub": "10"
      },
      "loss": {
        "label": "Pérdida",
        "sub": "(6 − 10)² = 16"
      },
      "grad": {
        "label": "Gradiente",
        "sub": "pendiente pérdida vs w"
      }
    },
    "edges": {
      "l-gr": "pendiente",
      "gr-m": "ajustar w"
    },
    "steps": [
      {
        "title": "Una predicción y la respuesta correcta",
        "text": [
          "El modelo más pequeño posible: un peso, w = 3. Multiplica la entrada por w. Para x = 2 predice 6.",
          "El ejemplo de entrenamiento dice que la respuesta es 10. Esa respuesta correcta conocida es el <b>objetivo</b>."
        ],
        "metrics": [
          {
            "label": "Predicción",
            "value": "6"
          },
          {
            "label": "Objetivo",
            "value": "10"
          }
        ],
        "flows": [
          "2",
          "6"
        ]
      },
      {
        "title": "Pérdida: un número para \"cuánto falló\"",
        "text": [
          "Resta y eleva al cuadrado: (6 − 10)² = 16. Ese número es la <b>pérdida</b>. Cero es perfecto; más grande es peor.",
          "Elevar al cuadrado hace positivo cada fallo y castiga más los fallos grandes."
        ],
        "metrics": [
          {
            "label": "Pérdida",
            "value": "16"
          }
        ],
        "flows": [
          "6",
          "10"
        ]
      },
      {
        "title": "¿Hacia dónde está la bajada?",
        "text": [
          "El <b>gradiente</b> es la pendiente de la pérdida al cambiar w. Aquí es −16: subir w un poco baja la pérdida unas 16 veces más.",
          "El gradiente apunta cuesta arriba, así que damos el paso en sentido contrario."
        ],
        "subs": {
          "grad": "pendiente = −16 · subir w"
        },
        "metrics": [
          {
            "label": "Pérdida",
            "value": "16"
          },
          {
            "label": "Gradiente",
            "value": "−16"
          }
        ],
        "flows": [
          "−16"
        ],
        "callout": "pendiente = 4 × (2w − 10) = −16"
      },
      {
        "title": "Un pequeño paso cuesta abajo",
        "text": [
          "Nuevo w = viejo w − <b>tasa de aprendizaje</b> × gradiente. Con una tasa de 0,1: 3 − 0,1 × (−16) = 4,6.",
          "Ahora la predicción es 9,2 y la pérdida es (9,2 − 10)² = 0,64. Un solo paso la bajó de 16 a 0,64."
        ],
        "takeaway": "Da pasos en contra del gradiente, poco a poco.",
        "subs": {
          "m": "pred = w × x · w = 4,6",
          "g": "9,2",
          "loss": "(9,2 − 10)² = 0,64"
        },
        "metrics": [
          {
            "label": "Tasa aprendizaje",
            "value": "0,1"
          },
          {
            "label": "Pérdida",
            "value": "16 → 0,64"
          }
        ],
        "flows": [
          "w = 4,6",
          "9,2"
        ]
      },
      {
        "title": "Un paso muy grande se pasa de largo",
        "text": [
          "Vuelve a w = 3 y usa una tasa de 0,3: 3 + 0,3 × 16 = 7,8. La predicción salta a 15,6.",
          "La pérdida es (15,6 − 10)² = 31,36, peor que al empezar. Saltar más allá del fondo es <b>pasarse de largo</b> (overshooting)."
        ],
        "subs": {
          "m": "pred = w × x · w = 7,8",
          "g": "15,6",
          "loss": "(15,6 − 10)² = 31,36"
        },
        "metrics": [
          {
            "label": "Tasa aprendizaje",
            "value": "0,3"
          },
          {
            "label": "Pérdida",
            "value": "16 → 31,36"
          }
        ],
        "flows": [
          "w = 7,8",
          "15,6"
        ]
      },
      {
        "title": "Repetir: descenso por gradiente",
        "text": [
          "De vuelta a la tasa de 0,1 y w = 4,6. Siguiente gradiente: −3,2, así que w = 4,92, predicción 9,84, pérdida 0,03. Cada paso la encoge.",
          "Predecir, medir, ajustar, repetir: <b>descenso por gradiente</b>. Entrenar un modelo 7B es este bucle, moviendo 7.000 millones de perillas a la vez. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/neural-net-gradient-descent\">La versión del curso FDE</a>."
        ],
        "takeaway": "Entrenar = medir la pérdida, bajar por el gradiente, repetir.",
        "subs": {
          "m": "pred = w × x · w = 4,92",
          "g": "9,84",
          "loss": "(9,84 − 10)² ≈ 0,03",
          "grad": "pendiente = −3,2"
        },
        "metrics": [
          {
            "label": "Pérdida",
            "value": "16 → 0,64 → 0,03"
          }
        ],
        "flows": [
          "9,84",
          "pérdida",
          "−3,2",
          "w = 4,92"
        ]
      }
    ],
    "quiz": [
      {
        "q": "La pérdida de entrenamiento sube y baja y empeora con el tiempo en lugar de bajar. ¿Cuál es el primer arreglo más probable?",
        "options": [
          "Subir la tasa de aprendizaje para que escape más rápido",
          "Bajar la tasa de aprendizaje",
          "Quitar la función de pérdida",
          "Añadir más capas"
        ],
        "why": "Una pérdida que rebota y crece es señal de pasarse de largo: cada paso salta al otro lado del fondo. Pasos más pequeños lo arreglan."
      },
      {
        "q": "El gradiente de un peso es +5. ¿Hacia dónde debe mover ese peso el descenso por gradiente?",
        "options": [
          "Hacia arriba, siguiendo el gradiente",
          "Hacia abajo, en contra del gradiente",
          "Dejarlo igual, el gradiente es positivo así que está bien",
          "Ponerlo en 5"
        ],
        "why": "El gradiente apunta cuesta arriba: subir el peso subiría la pérdida. El descenso por gradiente avanza en sentido contrario."
      }
    ]
  },
  "backpropagation": {
    "title": "Backprop: la culpa viaja hacia atrás",
    "summary": "Una red de juguete de dos capas saca 6 en vez de 10. Una pasada hacia atrás reparte a cada peso su parte de culpa usando solo los números de la ida.",
    "nodes": {
      "x": {
        "label": "Entrada",
        "sub": "x = 2"
      },
      "l1": {
        "label": "Capa 1",
        "sub": "h = a × x · a = 1,5"
      },
      "l2": {
        "label": "Capa 2",
        "sub": "y = b × h · b = 2"
      },
      "loss": {
        "label": "Pérdida",
        "sub": "(6 − 10)² = 16"
      },
      "rule": {
        "label": "Regla de la cadena",
        "sub": "culpa entrante × lo que tocó el peso"
      }
    },
    "edges": {
      "x-1": "2",
      "1-2": "3",
      "2-l": "6"
    },
    "steps": [
      {
        "title": "Ida: 2 → 3 → 6",
        "text": [
          "Dos pesos, a = 1,5 y b = 2. La entrada 2 pasa a h = 3 y luego a y = 6. El objetivo es 10, así que la pérdida es 16.",
          "Llevar los números de la entrada a la pérdida es la <b>pasada hacia delante</b> (forward pass). Guarda sus números: la vuelta los necesita."
        ],
        "metrics": [
          {
            "label": "Salida",
            "value": "6"
          },
          {
            "label": "Pérdida",
            "value": "16"
          }
        ],
        "flows": [
          "2",
          "3",
          "6"
        ]
      },
      {
        "title": "Empieza en la pérdida",
        "text": [
          "¿Cómo cambia la pérdida si se mueve y? Su <b>derivada</b> es 2 × (6 − 10) = −8: sube y un poco y la pérdida baja unas 8 veces más.",
          "Ese −8 es la culpa en la salida. Viaja hacia atrás por las flechas."
        ],
        "metrics": [
          {
            "label": "Culpa en y",
            "value": "−8"
          }
        ],
        "flows": [
          "−8"
        ],
        "callout": "dLoss/dy = 2 × (y − 10) = −8"
      },
      {
        "title": "La capa 2 reparte la culpa",
        "text": [
          "El peso b multiplicó a h = 3, así que su culpa es −8 × 3 = −24. La culpa que sigue hacia atrás hasta h es −8 × b = −16.",
          "Multiplicar culpas eslabón por eslabón es la <b>regla de la cadena</b>."
        ],
        "subs": {
          "l2": "b = 2 · culpa −8 × 3 = −24"
        },
        "metrics": [
          {
            "label": "Culpa para b",
            "value": "−24"
          },
          {
            "label": "Culpa en h",
            "value": "−16"
          }
        ],
        "flows": [
          "−16"
        ]
      },
      {
        "title": "La capa 1 recibe su parte",
        "text": [
          "El peso a multiplicó a x = 2, así que su culpa es −16 × 2 = −32.",
          "Enviar la culpa desde la pérdida de vuelta hasta la primera capa es la <b>retropropagación</b> (backpropagation)."
        ],
        "subs": {
          "l1": "a = 1,5 · culpa −16 × 2 = −32"
        },
        "metrics": [
          {
            "label": "Culpa para a",
            "value": "−32"
          },
          {
            "label": "Culpa para b",
            "value": "−24"
          }
        ]
      },
      {
        "title": "Todos los pesos se ajustan a la vez",
        "text": [
          "Con una tasa de aprendizaje de 0,01: a = 1,5 + 0,32 = 1,82 y b = 2 + 0,24 = 2,24. Ahora y = 2 × 1,82 × 2,24 ≈ 8,15 y la pérdida ≈ 3,41.",
          "Una <b>pasada hacia atrás</b> cuesta casi el doble que la de ida y le da su culpa a los 7.000 millones de pesos a la vez."
        ],
        "takeaway": "Hacia delante para medir la pérdida, hacia atrás para repartir la culpa, y luego ajustar todos los pesos.",
        "subs": {
          "l1": "h = a × x · a = 1,82",
          "l2": "y = b × h · b = 2,24",
          "loss": "(8,15 − 10)² ≈ 3,41"
        },
        "labels": {
          "1-2": "3,64",
          "2-l": "8,15"
        },
        "metrics": [
          {
            "label": "Pérdida",
            "value": "16 → 3,41"
          }
        ],
        "flows": [
          "2",
          "3,64",
          "8,15"
        ]
      }
    ],
    "quiz": [
      {
        "q": "En una cadena x → (× a) → h → (× b) → y, ¿qué números necesita backprop para calcular la culpa de a?",
        "options": [
          "Solo la pérdida",
          "La culpa en y, el peso b y la entrada x",
          "Solo el propio peso a",
          "La culpa de b y nada más"
        ],
        "why": "La regla de la cadena multiplica eslabón por eslabón: culpa en y × b da la culpa en h, y × x da la culpa de a. Por eso se guardan los números de la pasada de ida."
      },
      {
        "q": "¿Por qué un paso de entrenamiento cuesta unas tres pasadas hacia delante de cómputo?",
        "options": [
          "El modelo corre tres veces para votar",
          "Una pasada hacia delante, más una hacia atrás que cuesta unas dos",
          "Cada capa se calcula tres veces por precisión",
          "El optimizador relee los datos tres veces"
        ],
        "why": "La pasada hacia atrás hace cerca del doble de trabajo que la de ida (culpa tanto para los pesos como para las entradas de cada capa), así que un paso suma 1 + 2 = 3."
      }
    ]
  }
});
