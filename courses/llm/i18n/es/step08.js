// Español: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "reward-model-rlhf": {
    "title": "RLHF: un reward model aprende tu gusto",
    "summary": "Ben ordena dos respuestas, un reward model aprende a puntuarlas 0,8 y 0,3, y el aprendizaje por refuerzo empuja al modelo de chat hacia notas altas con correa hacia su versión anterior.",
    "nodes": {
      "pol": {
        "label": "Modelo de chat",
        "sub": "tras SFT"
      },
      "a": {
        "label": "Respuesta A",
        "sub": "analogía clara"
      },
      "b": {
        "label": "Respuesta B",
        "sub": "jerga densa"
      },
      "ben": {
        "label": "Ben",
        "sub": "compara"
      },
      "rm": {
        "label": "Reward model",
        "sub": "nota por respuesta"
      },
      "ref": {
        "label": "Copia fija",
        "sub": "el modelo SFT"
      }
    },
    "edges": {
      "n-r": "A > B",
      "r-p": "premio",
      "f-p": "correa KL"
    },
    "steps": [
      {
        "title": "Comparar es más fácil que escribir",
        "text": [
          "Ana pregunta: \"Explica un agujero negro a un niño de 10 años.\" El modelo tras SFT escribe dos respuestas. Escribir la respuesta perfecta cuesta; decir cuál de dos es mejor es rápido.",
          "Esa elección es una <b>preferencia</b>."
        ],
        "flows": [
          "respuesta A",
          "respuesta B"
        ],
        "callout": "A: \"un desagüe tan fuerte que cae hasta la luz\" · B: \"velocidad de escape > c\""
      },
      {
        "title": "Ben elige la mejor",
        "text": [
          "Ben lee ambas y marca A como mejor que B. Un prompt con una respuesta elegida y otra rechazada es un <b>par de preferencia</b>.",
          "Los laboratorios recogen cientos de miles o millones (Llama 2 usó unos 1,4 millones)."
        ],
        "subs": {
          "ben": "A > B"
        },
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Un reward model aprende a puntuar",
        "text": [
          "Un <b>reward model</b>, un modelo de lenguaje con un solo número de salida, se entrena con los pares para dar mayor nota a la elegida que a la rechazada.",
          "Tras entrenarse da 0,8 a A y 0,3 a B (notas ilustrativas), y puede puntuar respuestas que Ben nunca vio."
        ],
        "subs": {
          "rm": "A 0,8 · B 0,3"
        },
        "metrics": [
          {
            "label": "Nota A",
            "value": "0,8"
          },
          {
            "label": "Nota B",
            "value": "0,3"
          }
        ],
        "flows": [
          "pares"
        ]
      },
      {
        "title": "El aprendizaje por refuerzo persigue la nota",
        "text": [
          "Ahora el modelo de chat responde miles de prompts nuevos. El reward model puntúa cada respuesta, y <b>PPO</b>, un método de aprendizaje por refuerzo, empuja al modelo hacia lo mejor puntuado.",
          "Sin humanos en este bucle: millones de notas en horas."
        ],
        "metrics": [
          {
            "label": "Notas humanas",
            "value": "0"
          }
        ],
        "flows": [
          "nueva resp.",
          "+0,8"
        ]
      },
      {
        "title": "Mantenlo con correa",
        "text": [
          "Si solo persigue la nota, el modelo encuentra trucos que el reward model sobrevalora, como respuestas largas y aduladoras. Para frenarlo, cada paso paga una <b>penalización KL</b> por alejarse de una copia congelada del modelo SFT."
        ],
        "takeaway": "RLHF: personas ordenan, un reward model aprende ese criterio y el RL lo maximiza con correa KL.",
        "flows": [
          "premio",
          "no te alejes"
        ]
      }
    ],
    "quiz": [
      {
        "q": "¿Por qué entrenar un reward model en vez de pedir a etiquetadores que puntúen cada respuesta durante el RL?",
        "options": [
          "Los etiquetadores no pueden comparar respuestas",
          "El RL necesita millones de puntuaciones, muchas más de las que las personas pueden dar a tiempo",
          "El reward model siempre es más preciso que las personas"
        ],
        "why": "El reward model destila miles de comparaciones humanas en un evaluador que corre tantas veces como el RL necesite."
      },
      {
        "q": "Un equipo quita la penalización KL para acelerar el entrenamiento. Los premios suben, pero las respuestas se vuelven largas y empalagosas. ¿Qué es esto?",
        "options": [
          "Olvido catastrófico",
          "Reward hacking: explotar fallos del reward model",
          "Sobreajuste del tokenizer"
        ],
        "why": "El reward model es una copia imperfecta del gusto humano. Sin una correa hacia el modelo original, el RL deriva hacia lo que logra engañarlo."
      }
    ]
  },
  "dpo": {
    "title": "DPO: aprende directo de los pares",
    "summary": "Con el mismo par que ordenó Ben, DPO se salta el reward model: sube la probabilidad de la respuesta elegida y baja la de la rechazada, medidas frente a una copia congelada.",
    "nodes": {
      "pair": {
        "label": "Par preferencia",
        "sub": "A elegida · B rechazada"
      },
      "pol": {
        "label": "Modelo de chat",
        "sub": "entrenando"
      },
      "ref": {
        "label": "Referencia",
        "sub": "copia SFT fija"
      },
      "a": {
        "label": "Elegida A",
        "sub": "log p ?"
      },
      "b": {
        "label": "Rechazada B",
        "sub": "log p ?"
      },
      "rm": {
        "label": "Reward model",
        "sub": "no hace falta"
      }
    },
    "edges": {
      "m-a": "subir",
      "m-b": "bajar"
    },
    "steps": [
      {
        "title": "Sáltate el intermediario",
        "text": [
          "RLHF entrena un reward model y luego corre aprendizaje por refuerzo contra él. <b>DPO</b> (Direct Preference Optimization) logra el mismo fin solo con los pares de preferencia y una pérdida de entrenamiento normal."
        ],
        "metrics": [
          {
            "label": "Reward model",
            "value": "ninguno"
          },
          {
            "label": "Bucle RL",
            "value": "ninguno"
          }
        ],
        "flows": [
          "pares"
        ]
      },
      {
        "title": "Una copia congelada marca el punto de partida",
        "text": [
          "Toma otra vez el par de Ben: A elegida, B rechazada. Un <b>modelo de referencia</b> congelado (el modelo SFT) da una log-probabilidad a cada respuesta completa: A −40, B −38 (ilustrativos).",
          "Antes de DPO, el modelo incluso prefiere un poco a B."
        ],
        "subs": {
          "a": "ref log p −40",
          "b": "ref log p −38"
        },
        "flows": [
          "A, B",
          "−40",
          "−38"
        ]
      },
      {
        "title": "Separa el par",
        "text": [
          "Cada paso sube la log-probabilidad de la respuesta elegida y baja la de la rechazada, ambas medidas respecto a la referencia: el <b>log-ratio</b>.",
          "Tras entrenar: A −36 (+4 frente a referencia), B −45 (−7)."
        ],
        "subs": {
          "a": "−40 → −36 (+4)",
          "b": "−38 → −45 (−7)"
        },
        "metrics": [
          {
            "label": "A vs ref",
            "value": "+4"
          },
          {
            "label": "B vs ref",
            "value": "−7"
          }
        ],
        "flows": [
          "+4",
          "−7"
        ]
      },
      {
        "title": "La pérdida, con β como correa",
        "text": [
          "DPO multiplica cada cambio por <b>β</b> (aquí 0,1): A +0,4, B −0,7, un margen de 1,1. La pérdida es −ln σ(margen): 0,69 al inicio (margen 0), ≈ 0,29 ahora.",
          "β hace el papel de la penalización KL de RLHF: cuanto mayor es β, más cerca se queda el modelo de la referencia."
        ],
        "metrics": [
          {
            "label": "Margen",
            "value": "1,1"
          },
          {
            "label": "Pérdida",
            "value": "0,69 → 0,29"
          }
        ],
        "callout": "0,1 × (+4) − 0,1 × (−7) = 1,1 → −ln σ(1,1) ≈ 0,29"
      },
      {
        "title": "Más simple, por eso tan usado",
        "text": [
          "Un modelo que entrena y una copia congelada, sin reward model ni muestreo durante el entreno. Aprende de un conjunto fijo de pares, lo que lo hace <b>offline</b>: barato y estable, aunque no puede explorar respuestas nuevas como el RL."
        ],
        "takeaway": "DPO convierte pares de preferencia directo en pérdida: sube la elegida, baja la rechazada, frente a una copia fija.",
        "flows": [
          "pares",
          "subir",
          "bajar"
        ]
      }
    ],
    "quiz": [
      {
        "q": "¿Qué elimina DPO en comparación con RLHF?",
        "options": [
          "Los pares de preferencia humanos",
          "El reward model separado y el bucle de muestreo de RL",
          "El modelo preentrenado"
        ],
        "why": "DPO sigue necesitando pares de preferencia, pero los convierte directamente en una pérdida sobre el modelo de chat, junto a una sola copia congelada de referencia."
      },
      {
        "q": "Con β = 0,1, el entrenamiento mueve la respuesta elegida +2 y la rechazada −3 (log-probabilidad frente a la referencia). ¿Cuál es el margen?",
        "options": [
          "0,1",
          "0,5",
          "5",
          "−0,1"
        ],
        "why": "0,1 × (+2) − 0,1 × (−3) = 0,2 + 0,3 = 0,5. La pérdida −ln σ(margen) baja al crecer el margen."
      }
    ]
  },
  "reasoning-rl-grpo": {
    "title": "Enseñar a razonar con respuestas verificables",
    "summary": "El modelo intenta 17 × 24 ocho veces; un verificador halla 3 aciertos, y GRPO premia los intentos sobre la media; el verificador reemplaza al reward model.",
    "nodes": {
      "prob": {
        "label": "Problema",
        "sub": "17 × 24 = ?"
      },
      "pol": {
        "label": "Modelo",
        "sub": "piensa y responde"
      },
      "group": {
        "label": "Grupo de 8",
        "sub": "8 intentos"
      },
      "check": {
        "label": "Verificador",
        "sub": "¿respuesta = 408?"
      },
      "adv": {
        "label": "Ventaja",
        "sub": "vs media del grupo"
      }
    },
    "edges": {
      "p-m": "prompt",
      "m-g": "muestra ×8",
      "c-a": "premios",
      "a-m": "ajuste"
    },
    "steps": [
      {
        "title": "Una respuesta que un programa puede verificar",
        "text": [
          "\"¿Cuánto es 17 × 24?\" tiene una única respuesta correcta, 408, y un programa puede comprobarla al instante. Lo mismo hace un test unitario para código.",
          "Una nota que sale de esa comprobación es una <b>recompensa verificable</b>: sin evaluadores humanos ni reward model al que engañar."
        ],
        "metrics": [
          {
            "label": "Respuesta real",
            "value": "408"
          }
        ],
        "flows": [
          "17 × 24"
        ]
      },
      {
        "title": "Muestrea un grupo de intentos",
        "text": [
          "El modelo responde el mismo problema 8 veces, escribiendo su razonamiento cada vez. Muestrear con algo de aleatoriedad hace que los intentos varíen.",
          "Esos 8 intentos forman un <b>grupo</b>."
        ],
        "metrics": [
          {
            "label": "Intentos",
            "value": "8"
          }
        ],
        "flows": [
          "intento"
        ]
      },
      {
        "title": "Verifica cada uno",
        "text": [
          "El verificador compara cada respuesta final con 408. Tres intentos aciertan y ganan una <b>recompensa</b> de 1; los otros cinco (398, 418, 388, 418, 428) sacan 0."
        ],
        "subs": {
          "group": "3 bien · 5 mal"
        },
        "metrics": [
          {
            "label": "Bien",
            "value": "3 de 8"
          },
          {
            "label": "Mal",
            "value": "5 de 8"
          }
        ],
        "flows": [
          "408 ✓",
          "418 ✗"
        ]
      },
      {
        "title": "Compara dentro del grupo",
        "text": [
          "La recompensa media del grupo es 3/8 = 0,375. La <b>ventaja</b> de cada intento es su recompensa menos esa media, dividida por la dispersión (desv. estándar poblacional 0,484): aciertos +1,29, fallos −0,77.",
          "Lo que supera la media sube y lo que queda debajo baja; los empujes se equilibran."
        ],
        "metrics": [
          {
            "label": "Media",
            "value": "0,375"
          },
          {
            "label": "Bien",
            "value": "+1,29"
          },
          {
            "label": "Mal",
            "value": "−0,77"
          }
        ],
        "flows": [
          "1,1,1,0,0,0,0,0"
        ],
        "callout": "(1 − 0,375) / 0,484 = +1,29 · (0 − 0,375) / 0,484 = −0,77"
      },
      {
        "title": "Refuerza lo que funcionó",
        "text": [
          "Cada token de los tres aciertos, incluido el razonamiento, se vuelve más probable; los fallos, menos probables. Repetido en miles de problemas, el modelo aprende a razonar con más cuidado.",
          "Esto es <b>GRPO</b> (Group Relative Policy Optimization): la media del grupo reemplaza a un modelo crítico entrenado."
        ],
        "takeaway": "Intenta varias veces, verifica las respuestas y refuerza los intentos que superan la media del grupo.",
        "metrics": [
          {
            "label": "Reward model",
            "value": "ninguno"
          },
          {
            "label": "Modelo crítico",
            "value": "ninguno"
          }
        ],
        "flows": [
          "+1,29 / −0,77",
          "sig. intento"
        ]
      }
    ],
    "quiz": [
      {
        "q": "En un problema, los 8 intentos aciertan. ¿Qué aprende GRPO de este grupo?",
        "options": [
          "Mucho: todos los intentos reciben premio",
          "Nada: todas las ventajas son 0 porque ningún intento supera la media",
          "Hace las respuestas más cortas"
        ],
        "why": "La ventaja es la recompensa menos la media del grupo. Si todas las recompensas son iguales, cada ventaja es 0; los problemas demasiado fáciles o demasiado difíciles no enseñan nada."
      },
      {
        "q": "En este esquema, ¿por qué no hace falta ni un reward model ni un modelo crítico (de valor)?",
        "options": [
          "Un verificador da la recompensa y la media del grupo sirve de referencia base",
          "Copia respuestas de un modelo más grande",
          "Usa rankings humanos en su lugar"
        ],
        "why": "El verificador da la recompensa directamente y la media del grupo en GRPO reemplaza al crítico. (El propio GRPO también puede usar un reward model, como en DeepSeekMath.)"
      }
    ]
  }
});
