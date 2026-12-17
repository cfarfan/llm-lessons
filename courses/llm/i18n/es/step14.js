// Español: lessons for roadmap step 14. Translated from lessons/step14.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "explain-chatgpt-end-to-end": {
    "title": "Entrevista: \"¿Cómo se construyó ChatGPT?\"",
    "summary": "Un entrevistador pregunta cómo se hace un modelo de chat; respondes en siete etapas, del texto web a los tokens servidos, nombrando una trampa común en cada una.",
    "nodes": {
      "int": {
        "label": "Entrevistador",
        "sub": "hace la pregunta"
      },
      "data": {
        "label": "Datos web",
        "sub": "rastrear y limpiar"
      },
      "pre": {
        "label": "Pre-training",
        "sub": "pérdida sig. token"
      },
      "sft": {
        "label": "SFT de chat",
        "sub": "chat template"
      },
      "pref": {
        "label": "Preferencias",
        "sub": "RLHF o DPO"
      },
      "rl": {
        "label": "RL razonam.",
        "sub": "verificar resp."
      },
      "eval": {
        "label": "Evaluación",
        "sub": "tests y votos"
      },
      "serve": {
        "label": "Servicio",
        "sub": "token a token"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Responde por etapas",
        "text": [
          "El entrevistador quiere la historia completa, del texto crudo a la respuesta en pantalla. No empieces con las matemáticas de atención.",
          "Da una <b>respuesta por etapas</b>: nombra las siete etapas primero y luego recorre cada una con un número y una trampa. Muestra que ves el sistema completo."
        ],
        "metrics": [
          {
            "label": "Etapas",
            "value": "7"
          },
          {
            "label": "Por etapa",
            "value": "1 dato, 1 trampa"
          }
        ],
        "callout": "Explícame paso a paso cómo se construyó ChatGPT."
      },
      {
        "title": "1–2. Datos y pre-training",
        "text": [
          "Rastrea la web, filtra y deduplica (Llama 3 usó ~15 billones de tokens), luego entrena en miles de GPUs durante semanas para predecir el siguiente token.",
          "El resultado es un <b>modelo base</b>. Trampa: aún no es un chatbot; solo continúa texto."
        ],
        "metrics": [
          {
            "label": "Tokens",
            "value": "≈ 15 billones"
          },
          {
            "label": "Cómputo",
            "value": "miles de GPUs"
          }
        ],
        "flows": [
          "15 billones"
        ],
        "callout": "Trampa: un modelo base continúa texto; no responde."
      },
      {
        "title": "3. Enseña el formato de chat",
        "text": [
          "Envuelve conversaciones humanas y sintéticas en un chat template y haz fine-tuning, calificando solo los tokens del asistente. Eso es <b>supervised fine-tuning</b> (SFT).",
          "Trampa: entrena demasiado con datos estrechos y el modelo olvida habilidades generales."
        ],
        "metrics": [
          {
            "label": "Pérdida en",
            "value": "tokens respuesta"
          }
        ],
        "flows": [
          "base → chat"
        ],
        "callout": "Trampa: datos estrechos → olvido catastrófico."
      },
      {
        "title": "4. Aprende qué prefiere la gente",
        "text": [
          "Evaluadores como Ben ordenan pares de respuestas; RLHF (reward model + RL) o DPO mueve el modelo hacia las preferidas. Esto es <b>ajuste por preferencias</b>.",
          "Trampa: el modelo también aprende sesgos de los evaluadores, como darle la razón al usuario."
        ],
        "metrics": [
          {
            "label": "Elegida",
            "value": "0,8"
          },
          {
            "label": "Rechazada",
            "value": "0,3"
          }
        ],
        "flows": [
          "0,8 vs 0,3"
        ],
        "callout": "Trampa: premiar acuerdo → adulación."
      },
      {
        "title": "5. Premia el razonamiento verificable",
        "text": [
          "Para matemáticas y código, muestrea 8 respuestas, comprueba cuáles son correctas y premia las mejores que el promedio (GRPO). Eso es <b>RL de razonamiento</b>; el modelo aprende a pensar antes de responder.",
          "Trampa: pensar cuesta tokens y tiempo, y las preguntas fáciles no ganan nada."
        ],
        "metrics": [
          {
            "label": "Muestras",
            "value": "8"
          },
          {
            "label": "Correctas",
            "value": "3"
          }
        ],
        "flows": [
          "3 de 8 bien"
        ],
        "callout": "Trampa: pensar largo en preguntas fáciles desperdicia dinero."
      },
      {
        "title": "6. Mídelo con honestidad",
        "text": [
          "Ejecuta benchmarks con preguntas reservadas y <b>votos por pares</b> a ciegas (una arena) para saber cómo valora la gente las respuestas.",
          "Trampa: un test filtrado infla las notas, como 90% en un set público frente a 60% en una reescritura nueva."
        ],
        "metrics": [
          {
            "label": "Set filtrado",
            "value": "90%"
          },
          {
            "label": "Set nuevo",
            "value": "60%"
          }
        ],
        "flows": [
          "evaluar"
        ],
        "callout": "Trampa: contaminación: 90% filtrado vs 60% nuevo."
      },
      {
        "title": "7. Sírvelo, un token a la vez",
        "text": [
          "En cada respuesta: tokeniza, pasa por 32 capas, puntúa 32.000 tokens, elige uno, añádelo y repite. Esto es <b>inferencia</b>, y cada token lee todos los pesos.",
          "Trampa: la memoria, no las matemáticas, marca la velocidad (~4,2 ms por token para 14 GB en una H100); el batching, la cuantización y los borradores ayudan."
        ],
        "takeaway": "Datos → pre-training → SFT → preferencias → RL razonamiento → eval → servicio, con una trampa cada uno.",
        "metrics": [
          {
            "label": "Por token",
            "value": "≈ 4,2 ms"
          },
          {
            "label": "Etapas",
            "value": "7 de 7"
          }
        ],
        "flows": [
          "lanzar"
        ],
        "callout": "Trampa: el decode está limitado por memoria, no por cómputo."
      }
    ],
    "quiz": [
      {
        "q": "El entrevistador pregunta: \"Tras el pre-training, ¿por qué no puedes lanzar el modelo como chatbot?\"",
        "options": [
          "Todavía no ha visto suficientes tokens",
          "Solo continúa texto; aún debe aprender el formato de chat y cómo se ven las buenas respuestas",
          "No puede correr en GPUs hasta cuantizarse",
          "Todavía no tiene vocabulario"
        ],
        "why": "El pre-training da conocimiento y fluidez. El SFT enseña el formato por turnos, y el ajuste por preferencias enseña qué respuestas quiere la gente."
      },
      {
        "q": "Los usuarios reportan que el modelo abandona respuestas correctas cuando le insisten. ¿Qué etapa revisas primero?",
        "options": [
          "Limpieza de datos web",
          "Ajuste por preferencias",
          "Cuantización",
          "Tokenización"
        ],
        "why": "La adulación viene de premiar lo que prefieren los evaluadores; dar la razón suele ganar, así que la recompensa y sus datos son el primer lugar a corregir."
      }
    ]
  }
});
