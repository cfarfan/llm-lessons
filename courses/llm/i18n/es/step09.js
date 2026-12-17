// Español: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "thinking-tokens-as-scratchpad": {
    "title": "Los tokens de pensamiento son memoria de trabajo",
    "summary": "Ana pregunta 17 × 24: soltándolo de golpe el modelo falla; escribiendo paso a paso llega a 408.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "pide una cuenta"
      },
      "model": {
        "label": "Modelo de chat",
        "sub": "32 capas por token"
      },
      "direct": {
        "label": "Respuesta directa",
        "sub": "sin pasos escritos"
      },
      "pad": {
        "label": "Borrador",
        "sub": "17 × 20 = 340"
      },
      "final": {
        "label": "Respuesta final",
        "sub": "340 + 68 = 408"
      }
    },
    "edges": {
      "a-m": "¿17 × 24?",
      "m-d": "de golpe",
      "m-p": "escribe",
      "p-m": "relee",
      "m-f": "responde"
    },
    "steps": [
      {
        "title": "El mismo trabajo para cada token",
        "text": [
          "Ana pregunta al modelo de chat: \"¿Cuánto es 17 × 24?\" El modelo genera un token cada vez.",
          "Cada token recibe exactamente una <b>pasada hacia adelante</b>: las mismas 32 capas y la misma cantidad de cálculo, ya sea el token \"el\" o la parte difícil de una cuenta."
        ],
        "metrics": [
          {
            "label": "Capas por token",
            "value": "32"
          },
          {
            "label": "Pregunta",
            "value": "17 × 24"
          }
        ],
        "flows": [
          "¿17 × 24?"
        ]
      },
      {
        "title": "Soltar la respuesta de golpe sale mal",
        "text": [
          "Si le pides responder de inmediato, el modelo tiene que hacer toda la multiplicación en las pasadas del primer o segundo token de la respuesta.",
          "Ese <b>presupuesto fijo</b> no alcanza aquí: escribe 418, que parece correcto pero está mal."
        ],
        "subs": {
          "direct": "418 (mal)"
        },
        "metrics": [
          {
            "label": "Respuesta",
            "value": "418"
          },
          {
            "label": "Correcta",
            "value": "408"
          }
        ],
        "flows": [
          "418"
        ]
      },
      {
        "title": "Escribe los pasos en su lugar",
        "text": [
          "Ahora el modelo escribe primero su desarrollo: \"17 × 20 = 340\". Ese razonamiento escrito es una <b>cadena de pensamiento</b>.",
          "Cada paso es lo bastante pequeño para acertarlo en pocas pasadas, y cada token escrito compra una pasada adicional."
        ],
        "metrics": [
          {
            "label": "Paso 1",
            "value": "340"
          }
        ],
        "flows": [
          "17 × 20 = 340"
        ]
      },
      {
        "title": "Los tokens escritos se vuelven a leer",
        "text": [
          "Cada nuevo token presta atención a todos los anteriores, así que \"340\" sigue disponible mientras el modelo calcula \"17 × 4 = 68\".",
          "El texto que escribió actúa como <b>memoria de trabajo</b>: los resultados parciales quedan en la página, no apretados en una sola pasada."
        ],
        "takeaway": "Lo que el modelo escribe puede volver a leerlo en el siguiente token.",
        "subs": {
          "pad": "340 y 68"
        },
        "metrics": [
          {
            "label": "Paso 1",
            "value": "340"
          },
          {
            "label": "Paso 2",
            "value": "68"
          }
        ],
        "flows": [
          "340",
          "17 × 4 = 68"
        ]
      },
      {
        "title": "Más tokens, más cómputo, respuesta correcta",
        "text": [
          "Sumar los dos resultados guardados, 340 + 68, da 408. Correcto.",
          "Estos <b>tokens de pensamiento</b> extra cuestan tiempo, pero permiten gastar más cómputo en una pregunta difícil y conservar resultados parciales."
        ],
        "takeaway": "Los tokens de pensamiento cambian tiempo por cómputo y memoria.",
        "metrics": [
          {
            "label": "Directa",
            "value": "418 ✗"
          },
          {
            "label": "Paso a paso",
            "value": "408 ✓"
          }
        ],
        "flows": [
          "340 + 68",
          "408"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un modelo falla \"¿Cuánto es 38 × 46?\" si le pides solo el número, y acierta cuando le dejas mostrar los pasos. ¿Por qué?",
        "options": [
          "Mostrar pasos hace más grande la pasada hacia adelante de cada token",
          "Cada paso escrito añade pasadas y guarda resultados parciales en el texto que relee",
          "Mostrar pasos activa una calculadora integrada",
          "La respuesta con solo el número usa un modelo más pequeño"
        ],
        "why": "El cómputo por token es fijo. Más tokens significan más pasadas, y los pasos escritos quedan en el contexto como memoria de trabajo."
      }
    ]
  },
  "test-time-compute": {
    "title": "Gasta más al responder",
    "summary": "El mismo modelo recibe más tokens de pensamiento o más intentos: un problema difícil sube del 20% al 78% de aciertos, uno fácil sigue igual y la factura crece.",
    "nodes": {
      "easy": {
        "label": "Pregunta fácil",
        "sub": "¿capital de Francia?",
        "tag": "Ana pregunta"
      },
      "hard": {
        "label": "Pregunta difícil",
        "sub": "geometría olimpiada",
        "tag": "Ana pregunta"
      },
      "model": {
        "label": "Mismo modelo",
        "sub": "piensa 0 tokens"
      },
      "vote": {
        "label": "Voto mayoritario",
        "sub": "respuesta más común"
      },
      "eacc": {
        "label": "Fácil: acierta",
        "sub": "95% de las veces"
      },
      "hacc": {
        "label": "Difícil: acierta",
        "sub": "20% de las veces"
      },
      "rule": {
        "label": "Gasta donde rinda",
        "sub": "fácil: ya · difícil: piensa"
      }
    },
    "edges": {
      "m-e": "responde",
      "m-h": "responde"
    },
    "steps": [
      {
        "title": "Dos preguntas, sin pensar",
        "text": [
          "Ana hace dos preguntas a un mismo modelo y le pide responder al instante. En la fácil acierta el 95% de las veces; en un problema difícil de geometría, el 20%.",
          "Cuántos tokens puede pensar antes es su <b>presupuesto de pensamiento</b>. Aquí es cero. (Todos los datos de la curva son ilustrativos.)"
        ],
        "metrics": [
          {
            "label": "Tokens de pensamiento",
            "value": "0"
          },
          {
            "label": "Difícil bien",
            "value": "20%"
          }
        ],
        "flows": [
          "fácil",
          "difícil",
          "París",
          "al azar"
        ]
      },
      {
        "title": "Piensa 1.000 tokens primero",
        "text": [
          "Ahora cada respuesta puede ir tras 1.000 tokens de pensamiento. La difícil salta al 45%; la fácil apenas se mueve, de 95% a 96%.",
          "El cómputo gastado al responder, no al entrenar, se llama <b>cómputo en tiempo de prueba</b> (test-time compute)."
        ],
        "subs": {
          "model": "piensa 1.000 tokens",
          "eacc": "96% de las veces",
          "hacc": "45% de las veces"
        },
        "metrics": [
          {
            "label": "Tokens de pensamiento",
            "value": "1.000"
          },
          {
            "label": "Difícil bien",
            "value": "45%"
          },
          {
            "label": "Espera",
            "value": "≈ 4 s"
          }
        ],
        "flows": [
          "difícil",
          "1.000 tokens"
        ]
      },
      {
        "title": "Diez veces más, menor ganancia",
        "text": [
          "Con 10.000 tokens la pregunta difícil llega al 70%. Diez veces más tokens compraron 25 puntos extra, lo mismo que los primeros 1.000.",
          "Esa curva que se aplana son <b>rendimientos decrecientes</b>. A lo sumo a 240 tokens/s, Ana espera ahora al menos 42 segundos."
        ],
        "subs": {
          "model": "piensa 10.000 tokens",
          "hacc": "70% de las veces"
        },
        "metrics": [
          {
            "label": "Tokens de pensamiento",
            "value": "10.000"
          },
          {
            "label": "Difícil bien",
            "value": "70%"
          },
          {
            "label": "Espera",
            "value": "≈ 42 s"
          }
        ],
        "flows": [
          "difícil",
          "10.000 tokens"
        ]
      },
      {
        "title": "O pregunta 8 veces y vota",
        "text": [
          "Otra forma de gastar: muestrea 8 respuestas y quédate con la más común. Las respuestas erróneas se dispersan; las correctas suelen coincidir.",
          "Este <b>voto mayoritario</b> sube la pregunta difícil al 78%, con 8 muestras de 10.000 tokens cada una: 8 veces los tokens."
        ],
        "subs": {
          "hacc": "78% de las veces"
        },
        "metrics": [
          {
            "label": "Muestras",
            "value": "8"
          },
          {
            "label": "Difícil bien",
            "value": "78%"
          },
          {
            "label": "Tokens",
            "value": "8 ×"
          }
        ],
        "flows": [
          "8 respuestas",
          "5 de 8 coinciden"
        ]
      },
      {
        "title": "Gástalo donde rinde",
        "text": [
          "Pensar 10.000 tokens sobre la capital de Francia sigue dando 96%, a un coste mucho mayor.",
          "Por eso los modelos de razonamiento usan un <b>presupuesto adaptativo</b>: responden rápido a lo fácil y piensan largo solo en lo difícil. Muchas APIs te dejan ajustar el esfuerzo."
        ],
        "takeaway": "Pensar más ayuda en problemas difíciles, cuesta tiempo y dinero, y no aporta nada en los fáciles.",
        "subs": {
          "model": "presup. por pregunta",
          "eacc": "95%, sin pensar"
        },
        "metrics": [
          {
            "label": "Fácil, 0 tokens",
            "value": "95%"
          },
          {
            "label": "Fácil, 10.000",
            "value": "96%"
          }
        ],
        "flows": [
          "fácil",
          "París, ya"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un bot de soporte responde \"¿Cuál es su horario de atención?\" con el esfuerzo de razonamiento al máximo. ¿Qué cambia?",
        "options": [
          "Las respuestas son mucho más precisas",
          "Poca ganancia en precisión, pero respuestas más lentas y caras",
          "El modelo aprende mejor el horario para la próxima vez",
          "Nada: los tokens de pensamiento son gratis"
        ],
        "why": "El cómputo en tiempo de prueba rinde en problemas difíciles. Una consulta fácil ya acierta, así que pensar de más solo añade latencia y coste en tokens."
      },
      {
        "q": "¿Por qué elegir la más común entre 8 respuestas muestreadas supera a una sola muestra en un problema difícil de matemáticas?",
        "options": [
          "Las 8 muestras se promedian en un número mejor",
          "Las respuestas erróneas suelen diferir entre sí, mientras las correctas tienden a coincidir",
          "Muestrear 8 veces reentrena el modelo"
        ],
        "why": "Los errores se reparten en muchos valores distintos; los caminos de razonamiento correctos convergen en el mismo resultado, así que el voto lo favorece."
      }
    ]
  }
});
