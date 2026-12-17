// Español: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "one-prompt-journey": {
    "title": "Un prompt, un token",
    "summary": "Ana escribe \"The capital of France is\" y lo sigue por toda la máquina hasta que sale \" Paris\" y el bucle empieza otra vez.",
    "nodes": {
      "ana": {
        "label": "Prompt de Ana",
        "sub": "\"The capital of France is\""
      },
      "tok": {
        "label": "Tokenizador",
        "sub": "5 tokens → 5 ids"
      },
      "emb": {
        "label": "Embeddings",
        "sub": "5 × 4.096 números"
      },
      "layers": {
        "label": "32 capas",
        "sub": "mezclan los 5 vectores"
      },
      "scores": {
        "label": "Puntuaciones",
        "sub": "una por token: 32.000"
      },
      "pick": {
        "label": "Elegir uno",
        "sub": "\" Paris\" (0,92)"
      }
    },
    "edges": {
      "a-t": "texto",
      "t-e": "ids",
      "e-l": "vectores",
      "l-s": "último vector",
      "s-p": "probabilidades",
      "p-a": "añadir"
    },
    "steps": [
      {
        "title": "Ana escribe cinco palabras",
        "text": [
          "Ana escribe <em>The capital of France is</em> y pulsa Intro. Un modelo grande de lenguaje hace una sola cosa con eso: adivinar el <b>siguiente token</b>, un pequeño trozo de texto.",
          "Sigue el prompt por la máquina, caja a caja."
        ],
        "metrics": [
          {
            "label": "Palabras escritas",
            "value": "5"
          }
        ]
      },
      {
        "title": "El texto se vuelve ids de tokens",
        "text": [
          "Un modelo no sabe leer letras. El <b>tokenizador</b> corta el texto en trozos que conoce y cambia cada uno por un número.",
          "El prompt de Ana pasa a ser 5 tokens: The, capital, of, France, is."
        ],
        "metrics": [
          {
            "label": "Tokens",
            "value": "5"
          }
        ],
        "flows": [
          "texto"
        ],
        "callout": "GPT-2 ids: 464 · 3139 · 286 · 4881 · 318"
      },
      {
        "title": "Cada id se vuelve una lista de números",
        "text": [
          "Cada id elige una fila de una tabla. Esa fila es un <b>embedding</b>: 4.096 números que representan al token.",
          "Ahora el prompt son 5 listas de 4.096 números, 20.480 números en total. A partir de aquí, todo es aritmética."
        ],
        "metrics": [
          {
            "label": "Números por token",
            "value": "4.096"
          },
          {
            "label": "Para 5 tokens",
            "value": "20.480"
          }
        ],
        "flows": [
          "5 ids"
        ]
      },
      {
        "title": "32 capas mezclan los tokens",
        "text": [
          "Los vectores pasan por 32 <b>capas</b>. En cada una, cada token mira a los tokens anteriores, toma lo que necesita y se reelabora.",
          "Al llegar arriba, el vector de <em>is</em> lleva \"viene una capital, de Francia\"."
        ],
        "metrics": [
          {
            "label": "Capas",
            "value": "32"
          },
          {
            "label": "Parámetros",
            "value": "7.000 millones"
          }
        ],
        "flows": [
          "5 vectores"
        ]
      },
      {
        "title": "Una puntuación para cada token que conoce",
        "text": [
          "Solo se usa el último vector. Se convierte en una puntuación para cada uno de los 32.000 tokens del vocabulario, y las puntuaciones pasan a ser <b>probabilidades</b> que suman 1.",
          "\" Paris\" recibe 0,92, \" the\" 0,03, \" a\" 0,02, \" located\" 0,01 (números ilustrativos)."
        ],
        "subs": {
          "scores": "Paris 0,92 · the 0,03 · a 0,02"
        },
        "metrics": [
          {
            "label": "Vocabulario",
            "value": "32.000"
          },
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "último vector"
        ]
      },
      {
        "title": "Elegir, añadir, repetir",
        "text": [
          "El modelo elige \" Paris\" y lo añade al final. Ahora el prompt tiene 6 tokens y todo el recorrido se repite para sacar el siguiente.",
          "Un token por vuelta, hasta un token de parada o un límite de longitud. Generar texto así se llama <b>autorregresivo</b>."
        ],
        "takeaway": "Un LLM es un bucle: entra texto, sale un token, se añade y se repite.",
        "subs": {
          "ana": "\"The capital of France is Paris\""
        },
        "metrics": [
          {
            "label": "Tokens ahora",
            "value": "6"
          },
          {
            "label": "Tokens por vuelta",
            "value": "1"
          }
        ],
        "flows": [
          "0,92",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ana pide una respuesta de 300 tokens. ¿Más o menos cuántas vueltas por las 32 capas da el modelo para escribirla?",
        "options": [
          "1, toda la respuesta sale de golpe",
          "Unas 32, una por capa",
          "Unas 300, una por token",
          "Unas 32.000, una por token del vocabulario"
        ],
        "why": "Cada vuelta produce un token, que se añade antes de la siguiente vuelta. Una respuesta de 300 tokens necesita unas 300 vueltas."
      },
      {
        "q": "¿Dónde ocurre realmente la elección de \" Paris\" por parte del modelo?",
        "options": [
          "El tokenizador lo busca en una tabla de hechos",
          "El último vector se convierte en probabilidades sobre los 32.000 tokens y se elige uno",
          "El embedding de \" France\" ya contiene la palabra \" Paris\"",
          "Cada una de las 32 capas vota por una palabra"
        ],
        "why": "Solo el paso final elige: las puntuaciones de todo el vocabulario pasan a probabilidades y de ahí se escoge el siguiente token."
      }
    ]
  },
  "what-a-model-is": {
    "title": "Un modelo son solo números",
    "summary": "Un modelo 7B es un archivo de 14 GB con 7.000 millones de números. El mismo código con números al azar balbucea; con números entrenados dice \" Paris\".",
    "nodes": {
      "w": {
        "label": "Archivo de pesos",
        "sub": "7.000.000.000 números"
      },
      "code": {
        "label": "Código del modelo",
        "sub": "unos cientos de líneas"
      },
      "ana": {
        "label": "Ana",
        "sub": "\"The capital of France is\""
      },
      "out": {
        "label": "Salida",
        "sub": "siguiente token"
      },
      "lab": {
        "label": "El laboratorio",
        "sub": "miles de GPUs"
      }
    },
    "edges": {
      "a-c": "prompt",
      "w-c": "carga",
      "c-o": "token",
      "l-w": "ajusta"
    },
    "steps": [
      {
        "title": "Descargas un modelo, obtienes un archivo",
        "text": [
          "Si descargas un modelo \"7B\", obtienes un gran archivo. Dentro hay 7.000 millones de números llamados <b>pesos</b> (o parámetros).",
          "Sin palabras, sin hechos, sin reglas escritas por nadie. Solo números."
        ],
        "metrics": [
          {
            "label": "Pesos",
            "value": "7.000 millones"
          }
        ]
      },
      {
        "title": "Cada número ocupa 2 bytes",
        "text": [
          "Cada peso se guarda como un número de 16 bits: 2 bytes. 7.000 millones × 2 bytes = 14 GB, por eso los archivos de modelos son tan grandes.",
          "Piensa en cada peso como una <b>perilla</b> en una mesa de mezclas gigante."
        ],
        "subs": {
          "w": "7.000 M perillas · 14 GB"
        },
        "metrics": [
          {
            "label": "Bytes cada uno",
            "value": "2"
          },
          {
            "label": "Tamaño",
            "value": "14 GB"
          }
        ],
        "callout": "0,0132; -0,4107; 0,2290; …"
      },
      {
        "title": "Poco código convierte las perillas en respuestas",
        "text": [
          "El <b>código del modelo</b> es corto: unos cientos de líneas que multiplican y suman los números del prompt con los pesos.",
          "Es el mismo para cualquier modelo con esta forma. El código dice cómo calcular; los pesos deciden qué sale."
        ],
        "metrics": [
          {
            "label": "Código",
            "value": "~ 300 líneas"
          },
          {
            "label": "Pesos",
            "value": "14 GB"
          }
        ],
        "flows": [
          "14 GB",
          "prompt",
          "token"
        ]
      },
      {
        "title": "Perillas al azar: galimatías",
        "text": [
          "Pon las 7.000 millones de perillas en valores aleatorios y ejecuta el mismo código. Ana recibe sinsentidos.",
          "Así empieza todo modelo: <b>inicialización aleatoria</b>. El código está bien; los números todavía no significan nada."
        ],
        "subs": {
          "w": "valores aleatorios"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "≈ 1 en 32.000"
          }
        ],
        "flows": [
          "prompt",
          "zq"
        ],
        "callout": "\"…is zq lamp ownership 77\""
      },
      {
        "title": "Entrenar solo cambia los números",
        "text": [
          "El laboratorio muestra al modelo billones de tokens de texto. Tras cada lote, cada perilla se ajusta un poco hacia mejores aciertos.",
          "Eso es el <b>entrenamiento</b>. Nunca escribe código ni reglas; solo cambia los 7.000 millones de números."
        ],
        "subs": {
          "w": "entrenado con 2 billones"
        },
        "metrics": [
          {
            "label": "Texto de entreno",
            "value": "2 billones de tokens"
          },
          {
            "label": "Cómputo",
            "value": "GPUs × semanas"
          }
        ],
        "flows": [
          "ajuste"
        ]
      },
      {
        "title": "Perillas entrenadas: Paris",
        "text": [
          "Mismo código, mismo prompt, números nuevos. Ahora la salida es \" Paris\" con probabilidad 0,92.",
          "Así que un <b>modelo</b> es código más pesos, y en los pesos vive todo lo que aprendió. Cambias el archivo y cambias el modelo."
        ],
        "takeaway": "Mismo código, distintos números, distinto modelo. Entrenar solo cambia los números.",
        "subs": {
          "out": "\" Paris\" (0,92)"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "14 GB",
          "prompt",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dos empresas publican modelos 7B que usan exactamente el mismo código. ¿Por qué pueden comportarse de forma totalmente distinta?",
        "options": [
          "Una de ellas tuvo que cambiar el código en secreto",
          "Sus pesos son distintos porque se entrenaron con datos distintos",
          "Un archivo pesa 14 GB y el otro 7 GB",
          "Usan tokenizadores distintos; los pesos no importan"
        ],
        "why": "El comportamiento vive en los pesos. La misma arquitectura con datos de entrenamiento distintos produce números distintos y, por tanto, un modelo distinto."
      },
      {
        "q": "Un modelo de 13.000 millones de parámetros se guarda con 2 bytes por peso. ¿Cuánto ocupa aproximadamente el archivo?",
        "options": [
          "13 GB",
          "26 GB",
          "6,5 GB",
          "2 GB"
        ],
        "why": "13.000 millones de pesos × 2 bytes = 26.000 millones de bytes ≈ 26 GB. Parámetros × bytes por parámetro da el tamaño."
      }
    ]
  }
});
