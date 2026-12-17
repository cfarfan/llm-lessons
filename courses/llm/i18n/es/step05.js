// Español: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "web-data-cleaning": {
    "title": "De la web a los datos de entrenamiento",
    "summary": "El laboratorio rastrea 100 páginas web y se queda con unas 15: los filtros de idioma, calidad y duplicados descartan casi toda la web antes de entrenar un solo token.",
    "nodes": {
      "web": {
        "label": "Rastreo web",
        "sub": "100 páginas"
      },
      "ext": {
        "label": "Extraer",
        "sub": "HTML → texto"
      },
      "lang": {
        "label": "Idioma",
        "sub": "solo inglés"
      },
      "qual": {
        "label": "Calidad",
        "sub": "reglas + filtro"
      },
      "dedup": {
        "label": "Sin copias",
        "sub": "quitar casi-copias"
      },
      "pii": {
        "label": "Datos privados",
        "sub": "correos, IPs"
      },
      "tok": {
        "label": "Tokenizar",
        "sub": "texto → ids"
      },
      "out": {
        "label": "Dataset final",
        "sub": "quedan 15 pág."
      },
      "bin": {
        "label": "Descartadas",
        "sub": "0 páginas"
      }
    },
    "edges": {
      "q-d": "30 páginas"
    },
    "steps": [
      {
        "title": "Rastrea y limpia el HTML",
        "text": [
          "El laboratorio parte de un <b>rastreo web</b> como Common Crawl: miles de millones de páginas guardadas como HTML crudo. Sigue 100 de ellas (números ilustrativos).",
          "Primero se extrae el texto: se quitan menús, anuncios, scripts y pies de página."
        ],
        "metrics": [
          {
            "label": "Páginas",
            "value": "100"
          }
        ],
        "flows": [
          "100 páginas"
        ]
      },
      {
        "title": "Quédate con los idiomas adecuados",
        "text": [
          "Un <b>identificador de idioma</b> rápido etiqueta cada página. Para un modelo centrado en inglés, 45 de las 100 páginas están en otros idiomas y se apartan."
        ],
        "subs": {
          "lang": "55 inglés",
          "bin": "45 páginas"
        },
        "metrics": [
          {
            "label": "Quedan",
            "value": "55"
          }
        ],
        "flows": [
          "100",
          "45 otros"
        ]
      },
      {
        "title": "Descarta la basura",
        "text": [
          "Unas reglas y un <b>clasificador de calidad</b> eliminan spam, listas sueltas de palabras, texto roto y páginas llenas de texto genérico. Se van otras 25 páginas.",
          "FineWeb demostró que este paso es una de las mayores palancas para la calidad del modelo."
        ],
        "subs": {
          "qual": "30 buenas",
          "bin": "70 páginas"
        },
        "metrics": [
          {
            "label": "Quedan",
            "value": "30"
          }
        ],
        "flows": [
          "55",
          "25 basura"
        ]
      },
      {
        "title": "Quita las casi-copias",
        "text": [
          "El mismo artículo, licencia o ficha de producto aparece en miles de sitios. La detección de <b>casi-duplicados</b> (MinHash) deja una sola copia. Aquí la mitad de las 30 páginas son copias.",
          "El texto repetido gasta cómputo y el modelo acaba memorizándolo palabra por palabra."
        ],
        "subs": {
          "dedup": "15 únicas",
          "bin": "85 páginas"
        },
        "metrics": [
          {
            "label": "Quedan",
            "value": "15"
          },
          {
            "label": "Descartadas",
            "value": "85"
          }
        ],
        "flows": [
          "30",
          "15 copias"
        ]
      },
      {
        "title": "Oculta datos personales",
        "text": [
          "Las páginas pueden incluir correos electrónicos y direcciones IP. Esa <b>PII</b> (información personal identificable) se reemplaza por marcadores para que el modelo no pueda aprenderla ni repetirla."
        ],
        "flows": [
          "15"
        ],
        "callout": "ana@example.com → [EMAIL]"
      },
      {
        "title": "Tokeniza a escala web",
        "text": [
          "Por último, el texto pasa a ids de tokens. Hecho a escala real, esto es <b>FineWeb</b>: 96 capturas de Common Crawl filtradas hasta unos 15 billones de tokens, del mismo orden que los ~15 billones de Llama 3."
        ],
        "takeaway": "Casi toda la web se descarta. Lo que queda es más limpio, no solo más pequeño.",
        "metrics": [
          {
            "label": "Conservadas",
            "value": "15 de 100"
          },
          {
            "label": "FineWeb",
            "value": "~15 bill. tokens"
          }
        ],
        "flows": [
          "texto",
          "ids de token"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una receta de cocina apareció copiada en 2.000 webs del rastreo. ¿Por qué quitar todas las copias menos una?",
        "options": [
          "Las recetas no están permitidas en los datos de entrenamiento",
          "El modelo gastaría cómputo en ella 2.000 veces y tendería a memorizarla palabra por palabra",
          "Los duplicados hacen más lento el tokenizer"
        ],
        "why": "Deduplicar ahorra cómputo y reduce la memorización; ver el mismo texto una vez enseña casi lo mismo que verlo 2.000 veces."
      },
      {
        "q": "El laboratorio A entrena con 2 billones de tokens sin filtrar; el B, con 1 billón bien filtrado y el mismo cómputo. ¿Cuál suele rendir mejor?",
        "options": [
          "Laboratorio A: más datos siempre ganan",
          "Laboratorio B: filtrar por calidad suele vencer al tamaño bruto",
          "Sacan la misma puntuación"
        ],
        "why": "Datasets como FineWeb muestran que filtrar y deduplicar bien sube los resultados en benchmarks con el mismo presupuesto de entrenamiento."
      }
    ]
  },
  "next-token-loss": {
    "title": "La única lección: adivina el siguiente token",
    "summary": "Cada siguiente token en \"The capital of France is Paris\" es una prueba, puntuada con −ln de la probabilidad que le dio el modelo: 4,6 en 0,01; 0,08 en 0,92.",
    "nodes": {
      "text": {
        "label": "Texto de entreno",
        "sub": "\"The capital of France is Paris\""
      },
      "model": {
        "label": "Modelo 7B",
        "sub": "entrenando"
      },
      "pred": {
        "label": "Su apuesta tras \" is\"",
        "sub": "p(\" Paris\") = ?"
      },
      "loss": {
        "label": "Pérdida",
        "sub": "−ln p(token real)"
      },
      "all": {
        "label": "Un texto, 5 pruebas",
        "sub": "The→capital · capital→of · of→France · France→is · is→Paris"
      }
    },
    "edges": {
      "t-m": "lee",
      "m-p": "predice",
      "p-l": "nota",
      "l-m": "gradiente"
    },
    "steps": [
      {
        "title": "Tapa la siguiente palabra y adivina",
        "text": [
          "El pre-training tiene una sola tarea: <b>predecir el siguiente token</b>. El modelo lee \"The capital of France is\" y debe asignar una probabilidad a cada uno de los 32.000 tokens posibles.",
          "El propio texto trae la respuesta: \" Paris\". No hacen falta etiquetas."
        ],
        "metrics": [
          {
            "label": "Opciones",
            "value": "32.000"
          },
          {
            "label": "Respuesta real",
            "value": "\" Paris\""
          }
        ],
        "flows": [
          "5 tokens",
          "32.000 probs"
        ]
      },
      {
        "title": "Al inicio: 0,01 para la respuesta correcta",
        "text": [
          "Al principio del entrenamiento el modelo da solo 0,01 a \" Paris\". La <b>pérdida</b> es −ln de la probabilidad asignada al token real: −ln 0,01 ≈ 4,6.",
          "Poca probabilidad en la respuesta correcta significa una pérdida grande."
        ],
        "subs": {
          "pred": "p(\" Paris\") = 0,01",
          "loss": "−ln 0,01 ≈ 4,6"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,01"
          },
          {
            "label": "Pérdida",
            "value": "4,6"
          }
        ],
        "flows": [
          "p = 0,01"
        ]
      },
      {
        "title": "Empuja cada peso un poco",
        "text": [
          "La retropropagación calcula el <b>gradiente</b>: cómo debe moverse cada uno de los 7.000 millones de pesos para hacer \" Paris\" un poco más probable. Se da un pequeño paso.",
          "Cada peso se mueve un poco; ningún peso por sí solo \"guarda\" la respuesta."
        ],
        "subs": {
          "model": "pesos ajustados"
        },
        "flows": [
          "ajusta 7B pesos"
        ]
      },
      {
        "title": "Después: 0,92 y una pérdida pequeña",
        "text": [
          "Tras muchos <b>pasos de entrenamiento</b> sobre muchos textos, el modelo da 0,92 a \" Paris\". Ahora la pérdida es −ln 0,92 ≈ 0,08.",
          "La pérdida solo llega a 0 si el modelo acierta con certeza total, así que sigue empujando hacia el token real."
        ],
        "subs": {
          "pred": "p(\" Paris\") = 0,92",
          "loss": "−ln 0,92 ≈ 0,08",
          "model": "entrenando"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          },
          {
            "label": "Pérdida",
            "value": "0,08"
          }
        ],
        "flows": [
          "\" Paris\" 0,92",
          "p = 0,92"
        ]
      },
      {
        "title": "Cada posición es una prueba",
        "text": [
          "Una misma pasada evalúa todas las posiciones a la vez: 6 tokens dan 5 predicciones, cada una calificada igual. La máscara causal impide que cada predicción vea su respuesta.",
          "Esto es aprendizaje <b>autosupervisado</b>: el propio texto se corrige a sí mismo."
        ],
        "metrics": [
          {
            "label": "Pruebas por pasada",
            "value": "5"
          }
        ],
        "flows": [
          "6 tokens"
        ]
      },
      {
        "title": "Billones de pruebas diminutas",
        "text": [
          "El modelo Llama 2 de 7B vio 2 billones de tokens, es decir, unos 2 billones de estas pruebas. La pérdida media en un lote forma la <b>curva de entrenamiento</b> que el laboratorio vigila bajar."
        ],
        "takeaway": "El pre-training es una sola pregunta repetida billones de veces: ¿qué viene ahora?",
        "subs": {
          "loss": "media del lote"
        },
        "metrics": [
          {
            "label": "Tokens vistos",
            "value": "2 billones"
          },
          {
            "label": "Tarea",
            "value": "siguiente token"
          }
        ],
        "flows": [
          "lote",
          "ajuste"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El modelo asigna una probabilidad de 0,5 al siguiente token real. ¿Cuál es la pérdida en esa posición (logaritmo natural)?",
        "options": [
          "0,5",
          "aprox. 0,69",
          "1,0",
          "aprox. 4,6"
        ],
        "why": "Pérdida = −ln p(real) = −ln 0,5 ≈ 0,69. Solo es 0 en p = 1 y crece rápido cuando p baja (4,6 en 0,01)."
      },
      {
        "q": "Un documento de entrenamiento tiene 1.000 tokens. ¿Cuántas predicciones del siguiente token califica una sola pasada hacia adelante?",
        "options": [
          "1",
          "999",
          "1.000 × 1.000"
        ],
        "why": "Todas las posiciones menos la última predicen el token siguiente, todas en paralelo gracias a la máscara causal."
      }
    ]
  },
  "scaling-laws": {
    "title": "Más grande, más datos, más cómputo",
    "summary": "La pérdida baja de forma predecible con tamaño, datos y cómputo: el laboratorio planea un entreno 7B desde pruebas pequeñas y entiende por qué Llama 2 usó 2 billones de tokens y no 140.000 millones.",
    "nodes": {
      "small": {
        "label": "Pruebas chicas",
        "sub": "mucho más baratas"
      },
      "law": {
        "label": "Ley de escala",
        "sub": "pérdida vs cómputo"
      },
      "big": {
        "label": "Gran entreno",
        "sub": "pérdida prevista"
      },
      "n": {
        "label": "Parámetros N",
        "sub": "7.000 millones"
      },
      "d": {
        "label": "Tokens D",
        "sub": "? tokens"
      },
      "c": {
        "label": "Cómputo",
        "sub": "6 × N × D FLOPs"
      },
      "rule": {
        "label": "Regla Chinchilla",
        "sub": "~20 tokens por parámetro"
      }
    },
    "edges": {
      "s-l": "ajustar curva",
      "l-b": "predecir",
      "c-b": "presupuesto"
    },
    "steps": [
      {
        "title": "Las pruebas pequeñas predicen la grande",
        "text": [
          "Antes de gastar millones, el laboratorio entrena una escalera de modelos pequeños y grafica su pérdida final frente al cómputo usado. Los puntos caen sobre una curva suave.",
          "Esa curva es una <b>ley de escala</b>: extiéndela y sabrás la pérdida del entrenamiento grande antes de empezarlo."
        ],
        "metrics": [
          {
            "label": "Coste pruebas chicas",
            "value": "mucho menor"
          }
        ],
        "flows": [
          "pérdidas",
          "pronóstico"
        ]
      },
      {
        "title": "Tres perillas, un presupuesto",
        "text": [
          "Entrenar cuesta unos 6 FLOPs por parámetro y token: <b>cómputo</b> ≈ 6 × N × D. Un modelo 7B con 2 billones de tokens necesita 6 × 7×10⁹ × 2×10¹² = 8,4×10²² operaciones.",
          "Más parámetros o más tokens bajan la pérdida, y ambos cuestan cómputo."
        ],
        "subs": {
          "d": "2 billones"
        },
        "metrics": [
          {
            "label": "N",
            "value": "7.000 millones"
          },
          {
            "label": "D",
            "value": "2 billones"
          },
          {
            "label": "Cómputo",
            "value": "8,4×10²² FLOPs"
          }
        ],
        "flows": [
          "7 B",
          "2 bill.",
          "8,4×10²² FLOPs"
        ]
      },
      {
        "title": "El equilibrio óptimo en cómputo",
        "text": [
          "Para un presupuesto fijo, el estudio Chinchilla de DeepMind halló la menor pérdida con unos 20 tokens de entrenamiento por parámetro. Ese equilibrio se llama <b>óptimo en cómputo</b>.",
          "Para 7.000 millones de parámetros: 7.000 M × 20 = 140.000 millones de tokens."
        ],
        "subs": {
          "d": "140 mil M, óptimo"
        },
        "metrics": [
          {
            "label": "Tokens / parámetro",
            "value": "20"
          },
          {
            "label": "D óptimo",
            "value": "140 mil M"
          }
        ],
        "callout": "7 mil M × 20 = 140 mil M tokens"
      },
      {
        "title": "Llama 2 entrenó 14× más allá, a propósito",
        "text": [
          "Llama 2 7B vio 2 billones de tokens, unas 14× por encima del \"óptimo\" de 140.000 millones (≈ 286 por parámetro). Entrenar cuesta más, pero el resultado es un modelo mejor con el mismo tamaño pequeño.",
          "Un modelo pequeño es barato de ejecutar para millones de usuarios: el <b>coste de inferencia</b> pesa más que el de entrenamiento."
        ],
        "subs": {
          "d": "2 bill., 14× más",
          "big": "Llama 2 7B"
        },
        "metrics": [
          {
            "label": "Óptimo",
            "value": "140 mil M"
          },
          {
            "label": "Llama 2",
            "value": "2 bill."
          },
          {
            "label": "Relación",
            "value": "≈ 14×"
          }
        ],
        "flows": [
          "2 bill.",
          "mejor 7B"
        ]
      },
      {
        "title": "Suave, pero cada paso cuesta 10× más",
        "text": [
          "La curva es una ley de potencias: cada 10× más de cómputo recorta la pérdida en una fracción similar, así que cada mejora es menor que la anterior y cuesta 10× más. Eso son <b>rendimientos decrecientes</b>, y explica por qué los modelos frontera usan miles de GPUs durante semanas."
        ],
        "takeaway": "La pérdida es predecible a partir de N, D y cómputo, así que los laboratorios planean entrenos grandes desde pequeños.",
        "subs": {
          "law": "ley potencial"
        },
        "flows": [
          "10× cómputo",
          "menor mejora"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Con la regla de ~20 tokens por parámetro, ¿cuántos tokens son óptimos en cómputo para un modelo de 70B?",
        "options": [
          "140.000 millones",
          "1,4 billones",
          "14 billones",
          "70.000 millones"
        ],
        "why": "70.000 millones × 20 = 1,4 billones de tokens. (El propio Chinchilla tenía 70B entrenado con 1,4 billones.)"
      },
      {
        "q": "¿Por qué un laboratorio entrenaría un modelo 7B con 2 billones de tokens, muy por encima de los 140.000 millones óptimos en cómputo?",
        "options": [
          "Porque la regla no aplica a modelos pequeños",
          "Para lograr un modelo mejor en un tamaño que siga siendo barato de servir",
          "Porque más tokens abaratan el entrenamiento"
        ],
        "why": "El óptimo en cómputo solo minimiza el coste de entrenamiento. Si millones de personas lo van a usar, entrenar más un modelo pequeño se amortiza con inferencia más barata."
      }
    ]
  },
  "training-across-gpus": {
    "title": "Repartir el entrenamiento entre GPUs",
    "summary": "Entrenar el modelo 7B pide 112 GB y 8,4×10²² operaciones: demasiado grande y lento para una GPU, así que el laboratorio reparte matrices, capas y datos entre 1.024 GPUs.",
    "nodes": {
      "batch": {
        "label": "Datos de entreno",
        "sub": "2 billones de tokens"
      },
      "one": {
        "label": "Una H100",
        "sub": "80 GB de memoria"
      },
      "s1": {
        "label": "Servidor 1",
        "sub": "8 GPUs por matriz"
      },
      "s2": {
        "label": "Servidor 2",
        "sub": "capas 9–16"
      },
      "s3": {
        "label": "Servidor 3",
        "sub": "capas 17–24"
      },
      "s4": {
        "label": "Servidor 4",
        "sub": "capas 25–32"
      },
      "copies": {
        "label": "Copias 2–32",
        "sub": "mismo modelo, otros datos"
      },
      "ar": {
        "label": "Promediar grad.",
        "sub": "all-reduce"
      }
    },
    "edges": {
      "4-a": "gradientes",
      "c-a": "gradientes"
    },
    "steps": [
      {
        "title": "Una GPU: muy pequeña, muy lenta",
        "text": [
          "Entrenar requiere unos 16 bytes por parámetro (pesos, gradientes y estado del optimizador): 7B × 16 = 112 GB. Una H100 tiene 80 GB, así que el modelo <b>no cabe</b>.",
          "Además, 8,4×10²² operaciones a unos supuestos 400 billones por segundo (cerca del 40% del pico de ~1.000 billones de la H100) le llevarían a una sola GPU unos 6,7 años."
        ],
        "metrics": [
          {
            "label": "Necesario",
            "value": "112 GB"
          },
          {
            "label": "H100",
            "value": "80 GB"
          },
          {
            "label": "Una GPU",
            "value": "≈ 6,7 años"
          }
        ],
        "flows": [
          "112 GB"
        ]
      },
      {
        "title": "Parte cada matriz: paralelismo de tensor",
        "text": [
          "El <b>paralelismo de tensor</b> corta cada matriz de pesos en 8 porciones, una por GPU dentro de un servidor. Cada GPU calcula su parte e intercambian resultados en cada capa.",
          "Eso exige enlaces rapidísimos, así que se queda dentro de un servidor. Memoria por GPU: 112 ÷ 8 = 14 GB."
        ],
        "subs": {
          "s1": "8 GPUs · 14 GB c/u"
        },
        "metrics": [
          {
            "label": "GPUs",
            "value": "8"
          },
          {
            "label": "Por GPU",
            "value": "14 GB"
          }
        ],
        "flows": [
          "lote"
        ]
      },
      {
        "title": "Parte las capas: paralelismo de pipeline",
        "text": [
          "El <b>paralelismo de pipeline</b> da 8 de las 32 capas a cada uno de 4 servidores. Un lote se corta en microlotes que avanzan como en una cadena de montaje para mantener a los 4 ocupados.",
          "Cada GPU guarda ahora 112 ÷ 32 = 3,5 GB de estado, dejando espacio para las activaciones."
        ],
        "subs": {
          "s1": "capas 1–8"
        },
        "metrics": [
          {
            "label": "GPUs",
            "value": "4 × 8 = 32"
          },
          {
            "label": "Por GPU",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "microlote 1",
          "microlote 1",
          "microlote 2",
          "microlote 1"
        ]
      },
      {
        "title": "Copia todo: paralelismo de datos",
        "text": [
          "El <b>paralelismo de datos</b> ejecuta 32 copias de ese montaje de 32 GPUs, cada una con datos distintos. Tras cada paso promedian sus gradientes (un all-reduce), de modo que todas hacen la misma actualización."
        ],
        "metrics": [
          {
            "label": "Copias",
            "value": "32"
          },
          {
            "label": "Mismo ajuste",
            "value": "todas"
          }
        ],
        "flows": [
          "gradientes",
          "gradientes"
        ]
      },
      {
        "title": "1.024 GPUs: días en vez de años",
        "text": [
          "Todo junto es <b>paralelismo 3D</b>: 8 × 4 × 32 = 1.024 GPUs. Con escalado ideal, 6,7 años ÷ 1.024 ≈ 2,4 días.",
          "Los entrenos reales pierden tiempo en comunicaciones y GPUs que fallan. Los modelos frontera usan miles de GPUs durante semanas."
        ],
        "takeaway": "Parte las matrices dentro de un servidor, las capas entre servidores y los datos entre copias.",
        "metrics": [
          {
            "label": "GPUs",
            "value": "1.024"
          },
          {
            "label": "Tiempo ideal",
            "value": "≈ 2,4 días"
          }
        ],
        "flows": [
          "lote",
          "gradientes",
          "gradientes"
        ]
      }
    ],
    "quiz": [
      {
        "q": "¿Qué tipo de paralelismo necesita los enlaces más rápidos y por eso se mantiene dentro de un mismo servidor?",
        "options": [
          "Paralelismo de datos",
          "Paralelismo de tensor",
          "Paralelismo de pipeline"
        ],
        "why": "Las GPUs con paralelismo de tensor intercambian resultados parciales dentro de cada capa, muchas veces por paso; las copias de datos solo intercambian gradientes una vez por paso."
      },
      {
        "q": "En el paralelismo de datos, ¿qué intercambian las copias tras cada paso de entrenamiento?",
        "options": [
          "Sus datos de entrenamiento",
          "Sus gradientes, que se promedian",
          "Nada: cada copia entrena su propio modelo"
        ],
        "why": "Promediar los gradientes (all-reduce) da a cada copia la misma actualización, así que siguen siendo un mismo modelo entrenado con más datos."
      }
    ]
  }
});
