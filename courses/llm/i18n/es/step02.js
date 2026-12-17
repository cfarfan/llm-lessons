// Español: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "tokens-to-ids": {
    "title": "El texto se vuelve ids de tokens",
    "summary": "El prompt de Ana se corta en 5 trozos conocidos y se cambia por 5 números; una palabra rara se corta en trozos más pequeños.",
    "nodes": {
      "ana": {
        "label": "Prompt de Ana",
        "sub": "\"The capital of France is\""
      },
      "tok": {
        "label": "Tokenizador",
        "sub": "corta texto en trozos"
      },
      "pieces": {
        "label": "Tokens",
        "sub": "The · capital · of · France · is"
      },
      "vocab": {
        "label": "Vocabulario",
        "sub": "cada trozo tiene un id"
      },
      "ids": {
        "label": "Ids de tokens",
        "sub": "464 · 3139 · 286 · 4881 · 318"
      },
      "bpe": {
        "label": "Cómo se eligen",
        "sub": "unir el par más frecuente, una y otra vez"
      }
    },
    "edges": {
      "a-t": "texto",
      "t-p": "cortar",
      "p-v": "buscar",
      "v-i": "ids"
    },
    "steps": [
      {
        "title": "Un modelo no sabe leer letras",
        "text": [
          "El modelo solo hace aritmética, así que los 24 caracteres de Ana deben convertirse primero en números.",
          "De eso se encarga el <b>tokenizador</b>. Corre antes y después del modelo, pasando texto a números y números de vuelta a texto."
        ],
        "metrics": [
          {
            "label": "Caracteres",
            "value": "24"
          }
        ],
        "flows": [
          "texto"
        ]
      },
      {
        "title": "Cortar en trozos conocidos",
        "text": [
          "El tokenizador corta el texto en trozos que ya conoce. Cada trozo es un <b>token</b>.",
          "Las palabras comunes son un token cada una, y el espacio antes de una palabra va con ella: \" capital\", no \"capital\". 24 caracteres, 5 tokens."
        ],
        "metrics": [
          {
            "label": "Tokens",
            "value": "5"
          },
          {
            "label": "Caracteres por token",
            "value": "≈ 4,8"
          }
        ],
        "flows": [
          "5 tokens"
        ],
        "callout": "\"The\" \" capital\" \" of\" \" France\" \" is\""
      },
      {
        "title": "Cada trozo tiene un id",
        "text": [
          "La lista fija de todos los trozos que conoce el tokenizador es su <b>vocabulario</b>. La posición de cada trozo en la lista es su id.",
          "En la lista de 50.257 de GPT-2, \" France\" es 4881. Nuestro modelo 7B tiene su propia lista de 32.000, con otros ids."
        ],
        "takeaway": "Texto → tokens → ids. El modelo solo ve los ids.",
        "metrics": [
          {
            "label": "Vocabulario GPT-2",
            "value": "50.257"
          },
          {
            "label": "Modelo 7B",
            "value": "32.000"
          }
        ],
        "flows": [
          " France",
          "4881"
        ]
      },
      {
        "title": "Una palabra rara se parte en trozos",
        "text": [
          "Ana escribe <em>counterintuitively</em>. No está como una sola pieza en el vocabulario de GPT-2, así que se corta en partes conocidas: counter · intuitive · ly, 3 tokens.",
          "Los trozos más pequeños que una palabra son <b>subpalabras</b>. Cualquier texto se puede escribir con ellos, hasta llegar a bytes sueltos, así que ninguna palabra es desconocida."
        ],
        "subs": {
          "ana": "\"counterintuitively\"",
          "pieces": "counter · intuitive · ly"
        },
        "metrics": [
          {
            "label": "Palabras",
            "value": "1"
          },
          {
            "label": "Tokens",
            "value": "3"
          }
        ],
        "flows": [
          "counterintuitively",
          "3 tokens"
        ]
      },
      {
        "title": "Los trozos se aprendieron del texto",
        "text": [
          "Nadie escribió el vocabulario a mano. La <b>codificación por pares de bytes</b> (BPE) empieza con bytes sueltos y va uniendo el par que más se repite en montones de texto hasta llenar la lista.",
          "Las palabras frecuentes quedan enteras; las raras, en trozos. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/bpe-tokenization\">BPE paso a paso</a>."
        ],
        "takeaway": "El texto común cuesta pocos tokens; el texto raro cuesta muchos.",
        "subs": {
          "ana": "\"The capital of France is\"",
          "pieces": "The · capital · of · France · is",
          "vocab": "32.000 trozos aprendidos"
        },
        "flows": [
          "uniones"
        ],
        "callout": "\"t\" + \"h\" → \"th\", luego \"th\" + \"e\" → \"the\" …"
      }
    ],
    "quiz": [
      {
        "q": "Un modelo tiene un contexto de 4.096 tokens. ¿Más o menos cuántas palabras en inglés caben?",
        "options": [
          "Exactamente 4.096",
          "Unas 3.000, porque las palabras comunes son un token y las más raras llevan varios",
          "Unas 16.000, una por carácter",
          "Solo depende del número de frases"
        ],
        "why": "Los límites se miden en tokens, no en palabras. El inglés promedia unas 0,75 palabras por token, así que 4.096 tokens son unas 3.000 palabras."
      },
      {
        "q": "Un equipo cambia a un modelo con otro tokenizador y sigue enviando los ids de tokens del modelo anterior. ¿Qué pasa?",
        "options": [
          "Nada, los ids son estándar entre modelos",
          "Los ids apuntan a otros trozos en el nuevo vocabulario, así que el modelo lee basura",
          "El nuevo modelo los convierte automáticamente",
          "Solo se ven afectadas las palabras raras"
        ],
        "why": "Cada tokenizador tiene su propio vocabulario y numeración. 4881 es \" France\" en GPT-2 y otra cosa en otro sitio: envía siempre texto o ids del tokenizador correspondiente."
      }
    ]
  },
  "embeddings-meaning-as-direction": {
    "title": "Cada id se vuelve un vector",
    "summary": "El token id 4881 (\" France\" en la numeración de GPT-2) elige una fila de 4.096 números. En un boceto 2-D, palabras parecidas quedan cerca y el paso de hombre a mujer es el mismo que de rey a reina.",
    "nodes": {
      "id": {
        "label": "Token id",
        "sub": "GPT-2 id 4881 = \" France\""
      },
      "table": {
        "label": "Tabla embeddings",
        "sub": "32.000 filas × 4.096"
      },
      "france": {
        "label": "Francia",
        "sub": "fila 4881"
      },
      "italy": {
        "label": "Italia",
        "sub": "cerca de Francia"
      },
      "man": {
        "label": "hombre",
        "sub": "(1, 1)"
      },
      "woman": {
        "label": "mujer",
        "sub": "(1, 3)"
      },
      "king": {
        "label": "rey",
        "sub": "(5, 1)"
      },
      "queen": {
        "label": "reina",
        "sub": "(5, 3)"
      }
    },
    "edges": {
      "i-t": "fila 4881",
      "t-f": "vector",
      "f-i": "cerca",
      "m-w": "+ (0, 2)",
      "k-q": "+ (0, 2)"
    },
    "groups": {
      "map": "Boceto 2-D de juguete del espacio vectorial"
    },
    "steps": [
      {
        "title": "Un id elige una fila",
        "text": [
          "El modelo guarda una tabla con una fila por cada token del vocabulario: 32.000 filas de 4.096 números. El id 4881 (\" France\" en GPT-2, usado aquí como etiqueta) elige la fila 4881.",
          "Esa fila es el <b>embedding</b> del token, un vector: una lista de números que también puedes ver como un punto en el espacio."
        ],
        "metrics": [
          {
            "label": "Tabla",
            "value": "32.000 × 4.096"
          },
          {
            "label": "Números",
            "value": "≈ 131 millones"
          }
        ],
        "flows": [
          "4881",
          "4.096 números"
        ],
        "callout": "fila 4881: 0,012; −0,31; 0,27; … (4.096)"
      },
      {
        "title": "Palabras que se usan igual quedan cerca",
        "text": [
          "Aplasta 4.096 dimensiones en un boceto 2-D y Francia cae justo al lado de Italia: ambas aparecen en el mismo tipo de frases.",
          "La cercanía se mide por el ángulo entre vectores, la <b>similitud del coseno</b>. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/embeddings-cosine-similarity\">Más sobre coseno</a>."
        ],
        "metrics": [
          {
            "label": "Francia · Italia",
            "value": "cerca"
          }
        ],
        "flows": [
          "similares"
        ]
      },
      {
        "title": "Un salto puede significar algo",
        "text": [
          "En este boceto de juguete, hombre está en (1, 1) y mujer en (1, 3). El salto entre ambos, (0, 2), es una <b>dirección</b>.",
          "Las direcciones en este espacio pueden representar ideas: aquí, más o menos \"masculino → femenino\"."
        ],
        "metrics": [
          {
            "label": "hombre → mujer",
            "value": "+ (0, 2)"
          }
        ],
        "flows": [
          "+ (0, 2)"
        ]
      },
      {
        "title": "El mismo salto funciona en otro sitio",
        "text": [
          "Rey está en (5, 1). Suma el mismo (0, 2) y caes en (5, 3): reina.",
          "Así que rey − hombre + mujer ≈ reina. Esta <b>aritmética vectorial</b> solo funciona de forma aproximada en modelos reales, pero muestra que el significado se guarda como geometría."
        ],
        "takeaway": "Significado parecido → puntos cercanos; una relación → una dirección.",
        "flows": [
          "+ (0, 2)",
          "+ (0, 2)"
        ],
        "callout": "(5,1) − (1,1) + (1,3) = (5,3)"
      },
      {
        "title": "Nadie colocó estos puntos",
        "text": [
          "La tabla empieza con números aleatorios. El entrenamiento ajusta cada fila, como cualquier otro peso, hasta que tokens usados en contextos parecidos reciben vectores parecidos.",
          "Así que los embeddings son <b>aprendidos</b>: 131 millones de los 7.000 millones de parámetros del modelo viven en esta sola tabla."
        ],
        "takeaway": "Un embedding es una fila aprendida de números; su posición lleva significado.",
        "subs": {
          "table": "aprendida al entrenar"
        },
        "metrics": [
          {
            "label": "Tabla",
            "value": "≈ 131 M parámetros"
          },
          {
            "label": "Parte del 7B",
            "value": "≈ 2%"
          }
        ],
        "flows": [
          "4881",
          "fila aprendida"
        ]
      }
    ],
    "quiz": [
      {
        "q": "En el espacio de embeddings de un modelo, \"Lunes\" y \"Martes\" están muy cerca. ¿Por qué?",
        "options": [
          "Alguien agrupó los días de la semana a mano",
          "Aparecen en contextos muy parecidos en el texto de entrenamiento",
          "Sus ids de tokens están uno al lado del otro",
          "Tienen el mismo número de letras"
        ],
        "why": "Los embeddings se aprenden del uso. Las palabras que ocupan los mismos huecos en las frases acaban empujadas hacia vectores parecidos."
      },
      {
        "q": "Un modelo tiene un vocabulario de 50.000 tokens y vectores de 1.024 números. ¿Qué tamaño tiene su tabla de embeddings?",
        "options": [
          "51.024 números",
          "Unos 51 millones de números",
          "Unos 1.000 millones de números",
          "1.024 números"
        ],
        "why": "Una fila por token, una columna por dimensión: 50.000 × 1.024 = 51.200.000 ≈ 51 millones de números."
      }
    ]
  },
  "why-rnns-forget": {
    "title": "Por qué leer palabra a palabra falló",
    "summary": "Un modelo antiguo lee una frase de 20 palabras una por una y ya olvidó el sujeto cuando llega al verbo.",
    "nodes": {
      "w2": {
        "label": "Palabra 2",
        "sub": "\"keys\""
      },
      "m2": {
        "label": "Memoria 2",
        "sub": "keys: 100%"
      },
      "m10": {
        "label": "Memoria 10",
        "sub": "keys: ?"
      },
      "m19": {
        "label": "Memoria 19",
        "sub": "keys: ?"
      },
      "verb": {
        "label": "Palabra 20",
        "sub": "¿\"are\" o \"is\"?"
      },
      "sent": {
        "label": "La frase",
        "sub": "The keys that Ana left on the table by the window in her aunt's big old house last winter ___"
      }
    },
    "edges": {
      "w-m": "escribir",
      "m2-10": "8 palabras",
      "m10-19": "9 palabras",
      "m19-v": "predecir",
      "att": "mirar atrás"
    },
    "steps": [
      {
        "title": "El verbo depende de la palabra 2",
        "text": [
          "Para escribir bien la palabra 20, el modelo debe recordar la palabra 2: \"keys\" es plural, así que el verbo es \"are\", no \"is\".",
          "Un vínculo entre palabras lejanas es una <b>dependencia a largo plazo</b>. El lenguaje está lleno de ellas."
        ],
        "metrics": [
          {
            "label": "Distancia",
            "value": "18 palabras"
          }
        ]
      },
      {
        "title": "Una palabra cada vez, una sola memoria",
        "text": [
          "Una red recurrente (RNN) lee la palabra 1, luego la 2, luego la 3, actualizando una única memoria de tamaño fijo tras cada una. Esa memoria es el <b>estado oculto</b>.",
          "\"keys\" se graba con fuerza en la palabra 2."
        ],
        "metrics": [
          {
            "label": "\"keys\" en memoria",
            "value": "100%"
          }
        ],
        "flows": [
          "keys",
          "memoria"
        ]
      },
      {
        "title": "Cada nueva palabra sobrescribe un poco",
        "text": [
          "La memoria mide siempre lo mismo sin importar lo larga que sea la frase, así que cada palabra nueva empuja fuera parte de lo viejo. Supón que sobrevive un 80% cada palabra (número de juguete): tras 8 palabras, queda 0,8⁸ ≈ 17% de \"keys\".",
          "Versiones con compuertas llamadas <b>LSTM</b> retienen más, pero los textos largos siguen borrándose."
        ],
        "subs": {
          "m10": "keys: 17%"
        },
        "metrics": [
          {
            "label": "\"keys\" en memoria",
            "value": "17%"
          }
        ],
        "flows": [
          "× 0,8 por palabra"
        ]
      },
      {
        "title": "En la palabra 20, el sujeto desapareció",
        "text": [
          "Tras 17 actualizaciones solo queda 0,8¹⁷ ≈ 2%. Los sustantivos más cercanos son \"house\" y \"winter\", así que el modelo escribe \"is\". Error.",
          "El entrenamiento tampoco lo arregla fácil: la culpa que vuelve 18 pasos atrás se encoge igual, el <b>desvanecimiento del gradiente</b>."
        ],
        "subs": {
          "m19": "keys: 2%",
          "verb": "\"is\" (mal)"
        },
        "metrics": [
          {
            "label": "\"keys\" en memoria",
            "value": "≈ 2%"
          }
        ],
        "flows": [
          "se borra",
          "\"is\""
        ]
      },
      {
        "title": "Y además es lento",
        "text": [
          "La palabra 20 no puede empezar hasta que termine la 19. Una frase de 20 palabras son 20 pasos en fila, y un texto de 4.096 tokens son 4.096 pasos.",
          "Este trabajo <b>secuencial</b> deja casi ociosa a una GPU, hecha para hacer miles de cosas a la vez."
        ],
        "metrics": [
          {
            "label": "Pasos en fila",
            "value": "20"
          },
          {
            "label": "A la vez",
            "value": "1"
          }
        ],
        "flows": [
          "3…10",
          "11…19",
          "20"
        ]
      },
      {
        "title": "La solución: mirar atrás directamente",
        "text": [
          "¿Y si la palabra 20 pudiera mirar directo a cada palabra anterior en vez de a un resumen borroso? Eso es la <b>atención</b>: \"are\" encuentra \"keys\" en un solo salto.",
          "Todas las posiciones pueden hacerlo a la vez, ideal para GPUs. El siguiente paso del curso va todo de esto."
        ],
        "takeaway": "Una memoria única se borra y corre en fila; la atención mira atrás directo y en paralelo.",
        "subs": {
          "verb": "\"are\" (bien)"
        },
        "metrics": [
          {
            "label": "Saltos a palabra 2",
            "value": "1"
          },
          {
            "label": "En paralelo",
            "value": "las 20"
          }
        ],
        "flows": [
          "mirar atrás"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una RNN debe resumir un contrato de 2.000 palabras. ¿Qué parte tiene más probabilidades de fallar?",
        "options": [
          "El último párrafo",
          "Detalles de las primeras páginas, cuando ya llegó al final",
          "Nada: su memoria crece con el texto",
          "Solo los números"
        ],
        "why": "Su memoria tiene tamaño fijo y se sobrescribe palabra por palabra, así que los detalles iniciales son los que más se borran al final."
      },
      {
        "q": "Además de olvidar, ¿por qué costaba entrenar RNNs con conjuntos de datos enormes?",
        "options": [
          "Necesitan datos etiquetados",
          "Cada palabra espera a la anterior, así que el trabajo no se puede repartir entre los muchos núcleos de una GPU",
          "No pueden usar gradientes",
          "Solo funcionan con palabras cortas"
        ],
        "why": "Los pasos secuenciales no pueden correr a la vez. La atención procesa todas las posiciones en paralelo, y por eso los transformers pudieron escalar."
      }
    ]
  }
});
